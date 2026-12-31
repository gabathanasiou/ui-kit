"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { localOverlayPoint, readOverlaySpace } from './overlayGeometry';

/* Overlay morph — the motion language shared by every floating surface
   (menus, submenus, context menus, entity-dropdown panels). This is the
   modal FLIP system's zoom, replicated — never re-derived:

   - Open: the panel grows out of its ANCHOR (the trigger's nearest corner /
     edge, a press point, or a submenu's entry edge) — scale from ZOOM_FROM +
     fade in, 220ms cubic-bezier(0.32,0.72,0,1) (the modal's exact easing).
   - Close: the same reverse morph (shrink back to the anchor + fade), played
     on the still-mounted panel before the caller unmounts it (the modal's
     zoom-out) — or on a clone when the close is unmount-driven (the modal's
     clone pattern).
   - prefers-reduced-motion skips all of it. The app's opt-out key
     (lemon_schedule_modal_morph === '0') also gates it via the `morph` prop
     (app shims inject it; the kit stays key-agnostic like the kit Modal).
   - Hand-rolled, no animation lib; transforms/opacity only (never layout);
     an animation token cancels stale rAF/timeouts on rapid open/close.
   - Feedback, not chrome: no slides/overshoot/springs on functional menus.

   The anchor math is rect-based so it works for every positioning scheme:
   Radix poppers, fixed coordinate panels, absolute cell editors. Rects are
   measured at rAF time — after Radix/floating-ui positioning settles (and
   after the app panel's positioning rAF flips it visible). */

export const MORPH_MS = 220;
export const MORPH_EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';
export const MORPH_OPACITY_MS = 170;
export const ZOOM_FROM = 0.94;

export type OverlayRect = { left: number; top: number; width: number; height: number };

/** Last painted state of an overlay about to be torn down by its host. The
 *  clone replays the close from this snapshot instead of re-measuring a
 *  detached/removed node: exact layout box, painted transform/opacity, scroll
 *  offsets, field values, theme/row-metric ancestor state and the original
 *  anchor rect (point anchors included). */
export interface OverlayCloseSnapshot {
  /** Untransformed layout box (CSS px, viewport space). */
  rect: OverlayRect;
  /** Computed transform at the last painted frame ('none' or a matrix). */
  transform: string;
  opacity: number;
  /** Computed transform-origin in px relative to the border box. */
  transformOrigin: string;
  /** Last valid anchor rect. Zero-size rects are legitimate point anchors. */
  anchor: OverlayRect | null;
  /** Immediate parent classes (e.g. app state classes that restyle rows). */
  ancestorClass: string;
  /** Nearest theme axes from ancestors for panels without their own attr. */
  ancestorAttrs: Record<string, string>;
  fields: { index: number; value: string; checked?: boolean }[];
  scroll: { index: number; top: number; left: number }[];
}

const ANCESTOR_THEME_ATTRS = ['data-theme', 'data-mode', 'data-accent', 'data-surface', 'data-context'] as const;

type MatrixParts = [number, number, number, number, number, number];

function parseMatrix(transform: string): MatrixParts {
  if (!transform || transform === 'none') return [1, 0, 0, 1, 0, 0];
  const m = transform.match(/^matrix\(([^)]+)\)$/);
  if (!m) return [1, 0, 0, 1, 0, 0];
  const parts = m[1].split(',').map(Number);
  if (parts.length !== 6 || parts.some(n => !Number.isFinite(n))) return [1, 0, 0, 1, 0, 0];
  return parts as MatrixParts;
}

function isIdentityTransform(transform: string): boolean {
  if (!transform || transform === 'none') return true;
  const [a, b, c, d, e, f] = parseMatrix(transform);
  return Math.abs(a - 1) < 0.0005 && Math.abs(b) < 0.0005 && Math.abs(c) < 0.0005
    && Math.abs(d - 1) < 0.0005 && Math.abs(e) < 0.0005 && Math.abs(f) < 0.0005;
}

function readAnchorRect(getAnchor: (() => OverlayRect | null) | null): OverlayRect | null {
  if (!getAnchor) return null;
  try {
    const a = getAnchor();
    if (!a) return null;
    return { left: a.left, top: a.top, width: a.width, height: a.height };
  } catch {
    return null;
  }
}

/** Layout box (untransformed) from the live painted box + computed matrix.
 *  Panels are position:fixed/absolute; the painted rect includes the scale
 *  around transform-origin, so invert that mapping to recover layout left/top. */
function readLayoutRect(el: HTMLElement): OverlayRect | null {
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  if (width <= 0 && height <= 0) return null;
  const cs = getComputedStyle(el);
  if (cs.visibility === 'hidden') return null;
  const painted = el.getBoundingClientRect();
  if (painted.width <= 0 && painted.height <= 0) return null;
  const [a, b, c, d, e, f] = parseMatrix(cs.transform);
  const origin = cs.transformOrigin.split(' ').map(parseFloat);
  const ox = Number.isFinite(origin[0]) ? origin[0] : 0;
  const oy = Number.isFinite(origin[1]) ? origin[1] : 0;
  // painted top-left = layout + origin + M * (-origin)
  const dx = ox - (a * ox + c * oy) + e;
  const dy = oy - (b * ox + d * oy) + f;
  return {
    left: painted.left - dx,
    top: painted.top - dy,
    width,
    height,
  };
}

function readAncestorState(el: HTMLElement): { ancestorClass: string; ancestorAttrs: Record<string, string> } {
  const parent = el.parentElement;
  const ancestorAttrs: Record<string, string> = {};
  let node: HTMLElement | null = parent;
  while (node && node !== el.ownerDocument.documentElement) {
    for (const name of ANCESTOR_THEME_ATTRS) {
      if (!(name in ancestorAttrs) && node.hasAttribute(name)) ancestorAttrs[name] = node.getAttribute(name) ?? '';
    }
    node = node.parentElement;
  }
  return {
    ancestorClass: parent?.getAttribute('class') ?? '',
    ancestorAttrs,
  };
}

function captureCloseSnapshot(el: HTMLElement, anchor: OverlayRect | null): OverlayCloseSnapshot | null {
  if (!el.isConnected) return null;
  const rect = readLayoutRect(el);
  if (!rect) return null;
  const cs = getComputedStyle(el);
  const opacity = parseFloat(cs.opacity);
  const fields = Array.from(el.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')).map((node, index) => {
    const input = node as HTMLInputElement;
    const check = node.tagName === 'INPUT' && (input.type === 'checkbox' || input.type === 'radio');
    return {
      index,
      value: node.value,
      ...(check ? { checked: input.checked } : {}),
    };
  });
  const ancestor = readAncestorState(el);
  return {
    rect,
    transform: cs.transform || 'none',
    opacity: Number.isFinite(opacity) ? opacity : 1,
    transformOrigin: cs.transformOrigin,
    anchor,
    ancestorClass: ancestor.ancestorClass,
    ancestorAttrs: ancestor.ancestorAttrs,
    fields,
    scroll: [],
  };
}

function withScrollSnapshot(
  el: HTMLElement,
  snapshot: OverlayCloseSnapshot,
  scrollMap: Map<Element, { top: number; left: number }>,
): OverlayCloseSnapshot {
  if (scrollMap.size === 0) return snapshot;
  const children = Array.from(el.querySelectorAll('*'));
  const scroll: OverlayCloseSnapshot['scroll'] = [];
  for (const [node, pos] of scrollMap) {
    if (!pos.top && !pos.left) continue;
    const index = node === el ? -1 : children.indexOf(node);
    if (index >= 0 || node === el) scroll.push({ index, top: pos.top, left: pos.left });
  }
  return scroll.length ? { ...snapshot, scroll } : snapshot;
}

/** The FLIP transform that paints a box currently at `to` as if it were at
 *  `from` (translate + scale, origin top-left). Shared by the Modal's stack
 *  morph and the nested dropdown replace morph — ONE implementation. */
export function rectMap(
  from: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>,
  to: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>,
) {
  return `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})`;
}

export function overlayMorphEnabled(morph?: boolean): boolean {
  if (morph === false) return false;
  if (typeof window === 'undefined') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** FLIP morph: pin `el` visually onto `from` (no transition), then animate to
 *  its true box. This is the Modal's stacked open/close language; nested
 *  dropdown cards use the SAME routine (parent card → child card and back).
 *  The transition also carries opacity so a survivor's CSS fade keeps running
 *  underneath it. */
export function playRectMorph(
  token: { current: number },
  el: HTMLElement,
  from: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>,
  onDone?: () => void,
) {
  const my = ++token.current;
  const to = el.getBoundingClientRect();
  el.style.transition = 'none';
  el.style.transform = rectMap(to, from);
  el.style.transformOrigin = '0 0';
  void el.getBoundingClientRect(); // force reflow so the start state is committed
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (token.current !== my) return;
      el.style.transition = `transform ${MORPH_MS}ms ${MORPH_EASE}, opacity 180ms ease`;
      el.style.transform = 'none';
      window.setTimeout(() => {
        if (token.current !== my) return;
        el.style.transition = '';
        el.style.transform = '';
        el.style.transformOrigin = '';
        onDone?.();
      }, MORPH_MS + 80);
    });
  });
}

/** Fraction (0..1, 0..1) of the panel box to anchor the scale morph at: the
 *  corner/edge nearest to the center of `anchor`. A point anchor (press
 *  point: zero-size rect) yields the nearest corner; a trigger rect yields
 *  the edge facing it (centered along the overlap axis). */
export function nearestOverlayOrigin(panel: OverlayRect, anchor: OverlayRect): { x: number; y: number } {
  const ax = anchor.left + anchor.width / 2;
  const ay = anchor.top + anchor.height / 2;
  return {
    x: ax < panel.left ? 0 : ax > panel.left + panel.width ? 1 : 0.5,
    y: ay < panel.top ? 0 : ay > panel.top + panel.height ? 1 : 0.5,
  };
}

type Token = { current: number };

function anchorOf(el: HTMLElement, getAnchor: (() => OverlayRect | null) | null) {
  const a = getAnchor?.() ?? null;
  if (!a) return { x: 0.5, y: 0.5 };
  const r = el.getBoundingClientRect();
  return nearestOverlayOrigin({ left: r.left, top: r.top, width: r.width, height: r.height }, a);
}

/** Open morph: pin the panel at ZOOM_FROM + fade (invisible until the
 *  transition starts), then double-rAF to identity (the modal's zoom-in).
 *  The anchor/origin is measured at the SECOND rAF — positioning (Radix
 *  popper passes, the app panel's positioning rAF) has settled by then, and
 *  the pinned start frame is invisible anyway (opacity 0), so the origin is
 *  correct from the very first visible frame. */
export function playOverlayOpen(token: Token, el: HTMLElement, getAnchor: (() => OverlayRect | null) | null, onDone?: () => void) {
  const my = ++token.current;
  /* A REOPEN can land while the close morph has pinned the element
     `visibility:hidden`, `pointer-events:none`, `opacity:0` and a scale
     transform. An OPEN surface is visible and interactive by definition —
     clear every close leftover rather than snapshotting it: restoring a stale
     `opacity:0` when this open finished left the menu mounted, "open", and
     permanently invisible (the tap-again bug). The OPEN end state is the
     element's natural state; there is nothing to restore. */
  el.style.visibility = '';
  el.style.pointerEvents = '';
  el.style.transition = 'none';
  el.style.transformOrigin = '50% 50%';
  el.style.transform = `scale(${ZOOM_FROM})`;
  el.style.opacity = '0';
  void el.getBoundingClientRect();
  requestAnimationFrame(() => {
    if (token.current !== my) return;
    requestAnimationFrame(() => {
      if (token.current !== my) return;
      const o = anchorOf(el, getAnchor);
      el.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`;
      el.style.transition = `transform ${MORPH_MS}ms ${MORPH_EASE}, opacity ${MORPH_OPACITY_MS}ms ease`;
      el.style.transform = 'none';
      el.style.opacity = '';
      window.setTimeout(() => {
        if (token.current !== my) return;
        el.style.transition = '';
        el.style.transform = '';
        el.style.transformOrigin = '';
        el.style.opacity = '';
        onDone?.();
      }, MORPH_MS + 60);
    });
  });
}

/** Close morph on the live node: shrink back to the anchor + fade (the
 *  modal's zoom-out). The panel goes pointer-transparent for the duration so
 *  the still-mounted content can't intercept clicks. The closing styles are
 *  NEVER cleared while the node is still mounted: clearing `opacity` there
 *  paints one last full-opacity frame if the consumer's unmount render is
 *  deferred (the classic close-flash). Instead the box is pinned invisible
 *  (`visibility: hidden`), the consumer unmounts it, and the styles are only
 *  restored once the node is actually detached. */
export function playOverlayClose(token: Token, el: HTMLElement, getAnchor: (() => OverlayRect | null) | null, onDone?: () => void) {
  const my = ++token.current;
  const prev = { transition: el.style.transition, transform: el.style.transform, transformOrigin: el.style.transformOrigin, opacity: el.style.opacity, pointerEvents: el.style.pointerEvents, visibility: el.style.visibility };
  const cs = getComputedStyle(el);
  const currentOpacity = parseFloat(cs.opacity);
  const midFlight = !isIdentityTransform(cs.transform) || (Number.isFinite(currentOpacity) && currentOpacity < 0.999);
  const o = anchorOf(el, getAnchor);
  el.style.transition = `transform ${MORPH_MS}ms ${MORPH_EASE}, opacity ${MORPH_OPACITY_MS}ms ease`;
  /* Interrupted opening (or a close restart) reverses from the currently
     painted transform/opacity around the origin it is already using — never
     snapping to the settled size or switching origin mid-flight. A settled
     panel keeps the anchor-facing origin. */
  if (!midFlight) el.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`;
  el.style.transform = midFlight ? `matrix(${ZOOM_FROM}, 0, 0, ${ZOOM_FROM}, 0, 0)` : `scale(${ZOOM_FROM})`;
  el.style.opacity = '0';
  el.style.pointerEvents = 'none';
  window.setTimeout(() => {
    if (token.current !== my) return;
    el.style.visibility = 'hidden';
    onDone?.();
    requestAnimationFrame(() => {
      if (token.current !== my || el.isConnected) return;
      el.style.transition = prev.transition;
      el.style.transform = prev.transform;
      el.style.transformOrigin = prev.transformOrigin;
      el.style.opacity = prev.opacity;
      el.style.pointerEvents = prev.pointerEvents;
      el.style.visibility = prev.visibility;
    });
  }, MORPH_MS + 60);
}

/** Unmount-driven close (the modal's clone pattern): the parent removes the
 *  panel to close it, so pin a clone exactly where the panel was (panels may
 *  be position:absolute in a cell — the clone is hard-pinned fixed at the
 *  live rect, body-level) and zoom the clone out. `fallbackRect` covers the
 *  case where the live node is already detached when the ref fires (its own
 *  rect reads all zeros) — the hook caches the last known rect. The shrink
 *  ORIGIN is computed from the PINNED rect (`r`), never the live node's: by
 *  the time the close signal runs the node is usually detached, and a
 *  zero-size rect makes nearestOverlayOrigin pick the far corner — the clone
 *  would shrink toward its bottom-right, visibly sliding right as it fades
 *  instead of collapsing to the anchor. */
export function cloneOverlayClose(
  el: HTMLElement,
  getAnchor: (() => OverlayRect | null) | null,
  fallbackRect?: OverlayRect | null,
  snapshot?: OverlayCloseSnapshot | null,
) {
  const clone = el.cloneNode(true) as HTMLElement;
  const live = el.getBoundingClientRect();
  const snap = snapshot ?? null;
  const base = snap
    ? snap.rect
    : ((live.width > 0 || live.height > 0) ? live : (fallbackRect ?? live));
  const r: OverlayRect = { left: base.left, top: base.top, width: base.width, height: base.height };
  let a = snap?.anchor ?? null;
  /* A zero-size rect is a legitimate point anchor (press point): keep the
     cached anchor whenever one exists; only ask the live supplier when the
     element is still attached. */
  if (!a && (!snap || el.isConnected)) a = readAnchorRect(getAnchor);
  const o = a
    ? nearestOverlayOrigin({ left: r.left, top: r.top, width: r.width, height: r.height }, a)
    : { x: 0.5, y: 0.5 };
  const currentOpacity = snap ? snap.opacity : 1;
  const midFlight = snap
    ? (!isIdentityTransform(snap.transform) || (Number.isFinite(currentOpacity) && currentOpacity < 0.999))
    : false;

  clone.setAttribute('data-morph-clone', '');
  clone.setAttribute('aria-hidden', 'true');
  clone.style.pointerEvents = 'none';
  clone.style.position = 'fixed';
  clone.style.margin = '0';
  clone.style.visibility = 'visible';
  clone.style.transition = 'none';
  if (snap) {
    clone.style.width = `${r.width}px`;
    clone.style.height = `${r.height}px`;
    clone.style.boxSizing = 'border-box';
  }
  if (snap && midFlight) {
    /* Continue the reversal from the exact painted size/opacity around the
       origin the live panel was using (e.g. interrupted opening). */
    clone.style.transformOrigin = snap.transformOrigin;
    clone.style.transform = snap.transform;
    clone.style.opacity = String(Number.isFinite(currentOpacity) ? currentOpacity : 1);
  } else {
    clone.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`;
    clone.style.transform = 'none';
    clone.style.opacity = snap ? String(Number.isFinite(currentOpacity) ? currentOpacity : 1) : '';
  }

  const doc = el.ownerDocument;
  const shell = doc.createElement('div');
  shell.setAttribute('data-morph-clone-shell', '');
  shell.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;margin:0;border:0;padding:0;pointer-events:none;';
  if (snap?.ancestorClass) shell.setAttribute('class', snap.ancestorClass);
  if (snap?.ancestorAttrs) {
    for (const [name, value] of Object.entries(snap.ancestorAttrs)) shell.setAttribute(name, value);
  }
  shell.appendChild(clone);
  doc.body.appendChild(shell);
  /* Measure the body-level shell's fixed local space (origin + CSS scale) so
     the clone pins at the live painted rect under WebKit pinch/pan, CSS zoom
     and transformed ancestors. Sizes are stored in that same local space. */
  const space = readOverlaySpace(shell.parentElement, doc);
  if (snap) {
    clone.style.width = `${r.width / (space.scale.x || 1)}px`;
    clone.style.height = `${r.height / (space.scale.y || 1)}px`;
  }
  const pinned = localOverlayPoint({ x: r.left, y: r.top }, space.origin, space.scale);
  clone.style.left = `${pinned.x}px`;
  clone.style.top = `${pinned.y}px`;

  if (snap) {
    /* Restore scrolled lists and edited fields on the already-mounted clone
       before its first painted frame (cloneNode resets scrollTop to 0). */
    const nodes = Array.from(clone.querySelectorAll('*'));
    for (const entry of snap.scroll) {
      const target = entry.index === -1 ? clone : (nodes[entry.index] as HTMLElement | undefined);
      if (!target) continue;
      target.scrollTop = entry.top;
      target.scrollLeft = entry.left;
    }
    const fields = clone.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea');
    for (const field of snap.fields) {
      const node = fields[field.index];
      if (!node) continue;
      if (field.checked !== undefined) (node as HTMLInputElement).checked = field.checked;
      else node.value = field.value;
    }
  }

  void clone.getBoundingClientRect();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (!clone.isConnected) return;
      clone.style.transition = `transform ${MORPH_MS}ms ${MORPH_EASE}, opacity ${MORPH_OPACITY_MS}ms ease`;
      clone.style.transform = midFlight
        ? `matrix(${ZOOM_FROM}, 0, 0, ${ZOOM_FROM}, 0, 0)`
        : `scale(${ZOOM_FROM})`;
      clone.style.opacity = '0';
      window.setTimeout(() => {
        if (clone.isConnected) clone.remove();
        if (shell.isConnected) shell.remove();
      }, MORPH_MS + 60);
    });
  });
}

/** The overlay-morph controller. Returns a callback ref for the panel/content
 *  element (compose it with your own ref — e.g. Radix content refs, the app
 *  panel's positioning ref). The OPEN morph fires when the element mounts
 *  while `visible`; the CLOSE morph fires when `visible` flips false while
 *  the element is still mounted (keep it mounted until `onClosed` fires —
 *  the modal owns its dismissal the same way), or on unmount when
 *  `cloneOnUnmount` is set (the element itself is removed to close). */
export function useOverlayMorph<T extends HTMLElement>(opts: {
  visible: boolean;
  morph?: boolean;
  /** Supplier of the anchor rect (trigger box, press point, submenu entry
   *  edge). Null = center-anchored (the standalone modal zoom). */
  anchor?: () => OverlayRect | null;
  /** External ref that also receives the element (positioning refs etc.). */
  ref?: React.RefObject<T | null>;
  /** The element is unmounted to close — play the close morph on a clone. */
  cloneOnUnmount?: boolean;
  /** Fired when a close morph finishes (or immediately when motion is off) —
   *  unmount the Radix side / drop the "closing" render here. */
  onClosed?: () => void;
}): (node: T | null) => void {
  const elRef = useRef<T | null>(null);
  const [ready, setReady] = useState(false);
  /* Last known rect of the element (cached while attached). The ref callback
     fires with null when the panel leaves the DOM; if it is already detached
     by then its own rect reads all zeros — the clone pins this cached rect
     instead. */
  const lastRectRef = useRef<OverlayRect | null>(null);
  /* Last painted visual snapshot + original anchor. These keep the close
     clone faithful even when the host removes the trigger/editor or the
     portal host class before the panel's ref detaches. */
  const lastVisualRef = useRef<OverlayCloseSnapshot | null>(null);
  const lastAnchorRef = useRef<OverlayRect | null>(null);
  const scrollMapRef = useRef(new Map<Element, { top: number; left: number }>());
  /** A close morph is running on the live node; if the host unmounts it
   *  before `onClosed`, the clone must continue from the last painted frame
   *  even though `visible` has already flipped false. */
  const closingRef = useRef(false);
  /* The ref callback fires with null whenever the panel element leaves the
     DOM — both when the whole component unmounts AND when a conditional
     panel is removed while its host stays mounted (SelectDropdown closes by
     dropping `{open && <panel/>}`). That detach is the unmount-driven close
     signal — play the clone morph there, not in a component-unmount
     cleanup (which only fires for the first case). */
  const nullTaskRef = useRef(0);
  const setContentRef = useCallback((node: T | null) => {
    if (opts.ref) opts.ref.current = node;
    if (node) {
      nullTaskRef.current = 0;
      elRef.current = node;
      closingRef.current = false;
      lastVisualRef.current = null;
      scrollMapRef.current.clear();
      const liveAnchor = readAnchorRect(anchorRef.current);
      if (liveAnchor) lastAnchorRef.current = liveAnchor;
      const r = node.getBoundingClientRect();
      if (r.width > 0 || r.height > 0) {
        lastRectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
      }
      const snap = captureCloseSnapshot(node, lastAnchorRef.current);
      if (snap) lastVisualRef.current = snap;
      setReady(true);
      return;
    }
    const el = elRef.current;
    const task = ++nullTaskRef.current;
    /* React's dev StrictMode remounts every mount (ref: node → null → node
       in one commit). The spurious null must not play the close clone for a
       panel that is actually OPENING — defer the close signal one microtask:
       a StrictMode remount has re-attached the element by then (elRef re-set
       by the second node call), a real unmount has not. */
    queueMicrotask(() => {
      if (task !== nullTaskRef.current) return; // superseded by a newer ref event
      if (elRef.current !== el) return; // re-attached — StrictMode remount, not a close
      elRef.current = null;
      setReady(false);
      if (!el || !opts.cloneOnUnmount) return;
      if (el.style.visibility === 'hidden') return; // already hidden by a completed close
      if (!overlayMorphEnabled(morphRef.current)) return;
      /* visibleRef is false during a live-close teardown: closingRef carries
         that state so the clone still replays from the current frame. */
      if (!visibleRef.current && !closingRef.current) return;
      const snapshot = lastVisualRef.current;
      closingRef.current = false;
      if (!snapshot) return;
      cloneOverlayClose(
        el,
        anchorRef.current,
        lastRectRef.current,
        withScrollSnapshot(el, snapshot, scrollMapRef.current),
      );
    });
  }, []);
  /* Per-frame snapshot of the panel while attached: the exact painted box
     (including an in-flight open/close transform), painted opacity, layout
     rect, ancestor state and anchor. Unlike the old settled-only rect cache,
     this records interrupted openings too — the clone reverses from the last
     painted size/opacity rather than snapping or finishing the open first.
     One overlay is open at a time; the loop costs one style+layout read per
     frame. */
  const refreshSnapshot = useCallback(() => {
    const el = elRef.current;
    if (!el || !el.isConnected) return;
    const liveAnchor = readAnchorRect(anchorRef.current);
    if (liveAnchor) lastAnchorRef.current = liveAnchor;
    const snap = captureCloseSnapshot(el, lastAnchorRef.current);
    if (snap) lastVisualRef.current = snap;
    const cs = getComputedStyle(el);
    if (cs.transform === 'none') {
      const r = el.getBoundingClientRect();
      if (r.width > 0 || r.height > 0) {
        lastRectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
      }
    }
  }, []);
  const visibleRef = useRef(opts.visible);
  visibleRef.current = opts.visible;
  const prevVisibleRef = useRef(opts.visible);
  const anchorRef = useRef<(() => OverlayRect | null) | null>(opts.anchor ?? null);
  anchorRef.current = opts.anchor ?? null;
  const onClosedRef = useRef(opts.onClosed);
  onClosedRef.current = opts.onClosed;
  const morphRef = useRef(opts.morph !== false);
  morphRef.current = opts.morph !== false;
  const token = useRef(0);

  // Open morph — runs when the element actually mounts (content mounted
  // later than this component, e.g. a Radix portal) while visible.
  useLayoutEffect(() => {
    if (!ready || !visibleRef.current || !overlayMorphEnabled(morphRef.current)) return;
    const el = elRef.current;
    if (!el) return;
    closingRef.current = false;
    playOverlayOpen(token, el, anchorRef.current);
  }, [ready, opts.visible]);

  // Per-frame snapshot poll (see refreshSnapshot above). It keeps running
  // through a live close so an unmount mid-close still has the current frame.
  useEffect(() => {
    if (!ready) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      refreshSnapshot();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { if (raf) cancelAnimationFrame(raf); };
  }, [ready, refreshSnapshot]);

  // Scroll positions of list scrollers (scroll events do not bubble; capture
  // catches every descendant scroller) for the close clone.
  useEffect(() => {
    if (!ready) return;
    const el = elRef.current;
    if (!el) return;
    const onScroll = (event: Event) => {
      const target = event.target as Element | null;
      if (!target || target.nodeType !== 1) return;
      const scroller = target as HTMLElement;
      scrollMapRef.current.set(scroller, { top: scroller.scrollTop, left: scroller.scrollLeft });
    };
    el.addEventListener('scroll', onScroll, true);
    return () => el.removeEventListener('scroll', onScroll, true);
  }, [ready]);

  // Close morph — visible flipped false while the element is still mounted.
  useLayoutEffect(() => {
    const wasVisible = prevVisibleRef.current;
    prevVisibleRef.current = opts.visible;
    if (opts.visible || !wasVisible) return;
    const el = elRef.current;
    if (!el || !overlayMorphEnabled(morphRef.current)) {
      closingRef.current = false;
      onClosedRef.current?.();
      return;
    }
    closingRef.current = true;
    const liveAnchor = readAnchorRect(anchorRef.current);
    if (liveAnchor) lastAnchorRef.current = liveAnchor;
    const snap = captureCloseSnapshot(el, lastAnchorRef.current);
    if (snap) lastVisualRef.current = snap;
    const closeAnchor = () => lastAnchorRef.current ?? readAnchorRect(anchorRef.current);
    playOverlayClose(token, el, closeAnchor, () => {
      closingRef.current = false;
      onClosedRef.current?.();
    });
  }, [opts.visible]);

  /* Wheel interceptor: an open Modal's scroll lock (Radix Dialog →
     react-remove-scroll) preventDefaults every wheel whose target is outside
     the dialog content — and portaled menus/panels live outside it, so their
     lists could never be scrolled by wheel inside a modal. Intercept wheels
     that land inside this overlay at DOCUMENT CAPTURE and stop propagation
     BEFORE the lock's bubble listener sees them: stopping propagation never
     cancels the native default action, so the overlay's own scroll still
     happens; wheels outside the overlay stay locked as intended. */
  useEffect(() => {
    if (!ready || !visibleRef.current) return;
    const onWheel = (e: WheelEvent) => {
      const el = elRef.current;
      if (el && el.contains(e.target as Node)) e.stopImmediatePropagation();
    };
    document.addEventListener('wheel', onWheel, { capture: true });
    return () => document.removeEventListener('wheel', onWheel, { capture: true });
  }, [ready]);

  /* Touch-scroll twin of the wheel interceptor: the same react-remove-scroll
     lock (Radix Dialog) ALSO cancels touch scrolling — its non-passive
     document touchmove listener preventDefaults every touchmove whose target
     is outside the dialog content, and portaled overlays live outside it. On
     iPad (no wheel) a dropdown inside a modal was therefore completely
     unscrollable by finger. Stop propagation at document capture BEFORE the
     lock's bubble listener sees the event — stopping propagation never
     cancels the native default action, so the overlay's own scroll proceeds. */
  useEffect(() => {
    if (!ready || !visibleRef.current) return;
    const onTouchMove = (e: TouchEvent) => {
      const el = elRef.current;
      if (el && el.contains(e.target as Node)) e.stopImmediatePropagation();
    };
    document.addEventListener('touchmove', onTouchMove, { capture: true });
    return () => document.removeEventListener('touchmove', onTouchMove, { capture: true });
  }, [ready]);

  // Unmount-driven close is handled in the ref callback above: the panel
  // element leaving the DOM (conditional panel or whole-component unmount)
  // fires setContentRef(null) — the clone morph plays there.

  return setContentRef;
}
