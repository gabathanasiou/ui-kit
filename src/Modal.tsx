import React, { useRef, useState, useCallback, useEffect, useLayoutEffect } from 'react';
import * as RadixDialog from '@radix-ui/react-dialog';
import { X, RotateCcw } from 'lucide-react';
import { IS_COARSE, useCoarseScale, coarsePx } from './device';
import { usePortalTarget, useCurrentWindow } from './popout';
import { useKitTheme, resolveKitTheme, ResolvedThemeProvider } from './ThemeScope';
import { MORPH_MS, MORPH_EASE, rectMap, playRectMorph } from './overlayMorph';

const MAX_EDGE = 8;

/* Modal stack + transitions:
   - STACKED (a modal spawns another, e.g. Day Events → Rule Editor): the
     child grows OUT of the parent's box (FLIP: measure both rects,
     start-transform the child onto the parent's box, rAF to identity) and the
     SURVIVOR shrinks back from the closing child's box while the CSS fade
     (tokens.css [data-modal-stack]) brings it back.
   - STANDALONE: zoom in from 94% on open, zoom out on close (the Modal owns
     its dismissal paths — X, Esc, outside-click, overlay touch — and plays
     the zoom-out BEFORE calling onClose; footer buttons that call onClose
     directly snap closed; stacked children skip the self-zoom since the
     survivor's morph-back is the close effect).
   - SIZE CHANGES (tab switches, async loads): FLIP the box height with a
     ResizeObserver — un-dragged modals stay centered on the viewport
     (height + top interpolate linearly together → center constant); dragged
     ones keep their top edge. The pin happens INSIDE the RO delivery (same
     frame as the layout change, pre-paint) so the new size never paints
     first.
   Dialogs portal as siblings into the window body, so DOM order = stack
   order and rects are measured per window (popout windows work
   automatically). Transforms live on the CONTENT box itself (a wrapper would
   crop inside its overflow-hidden) and never touch pointer-events. The
   morphing flag can be switched off per-instance (morph={false}).
   prefers-reduced-motion skips all of it. */
const STACK_SELECTOR = '[data-modal-stack]';
const ZOOM_FROM = 0.94;

/* ── Focus restoration (roadmap 389) ──────────────────────────────────────
   Radix restores focus on close only to a `Dialog.Trigger`; the kit renders
   `<Root open onOpenChange>` with no Trigger, so Radix's modal Content
   prevents FocusScope's fallback and focus lands on `document.body`. Capture
   the invoker when a modal opens and return to it after Radix's close
   cleanup; if it was removed, land on the next logical control instead. */
const INVOKER_SELECTOR = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]';
const FOCUSABLE_SELECTOR = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

type InvokerTracker = {
  installed: boolean;
  seq: number;
  pointer: { el: HTMLElement; seq: number } | null;
  focused: { el: HTMLElement; seq: number } | null;
};
const invokerTrackers = new WeakMap<Document, InvokerTracker>();

function getInvokerTracker(doc: Document): InvokerTracker {
  let tracker = invokerTrackers.get(doc);
  if (!tracker) {
    tracker = { installed: false, seq: 0, pointer: null, focused: null };
    invokerTrackers.set(doc, tracker);
  }
  return tracker;
}

/** Track the last pointer/focus invoker per document so touch taps (which
 *  do not always focus a button on iOS) still have a real opener to return
 *  to when the dialog closes. Sequence numbers let a tap win over an older
 *  focused element, while a keyboard open still wins over an old click. */
function trackInvokers(doc: Document): InvokerTracker {
  const tracker = getInvokerTracker(doc);
  if (typeof window === 'undefined' || !doc || tracker.installed) return tracker;
  tracker.installed = true;
  const invokerOf = (target: EventTarget | null): HTMLElement | null => {
    if (!(target instanceof Element)) return null;
    const hit = target.closest(INVOKER_SELECTOR);
    if (hit instanceof HTMLElement) return hit;
    return target instanceof HTMLElement ? target : null;
  };
  const recordPointer = (e: Event) => {
    const el = invokerOf(e.target);
    tracker.pointer = el ? { el, seq: ++tracker.seq } : null;
  };
  doc.addEventListener('pointerdown', recordPointer, true);
  doc.addEventListener('click', recordPointer, true);
  doc.addEventListener('focusin', (e) => {
    if (e.target instanceof HTMLElement && e.target !== doc.body) {
      tracker.focused = { el: e.target, seq: ++tracker.seq };
    }
  }, true);
  return tracker;
}
if (typeof document !== 'undefined') trackInvokers(document);

function isUsableFocusTarget(el: HTMLElement | null): el is HTMLElement {
  if (!el || !el.isConnected) return false;
  const doc = el.ownerDocument;
  if (el === doc.body || el === doc.documentElement) return false;
  if (el.matches(':disabled')) return false;
  if (el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
  if (typeof el.focus !== 'function') return false;
  const cs = doc.defaultView?.getComputedStyle(el);
  if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
  return el.getClientRects().length > 0;
}

function tryFocus(el: HTMLElement | null, doc: Document): boolean {
  if (!isUsableFocusTarget(el)) return false;
  try { el.focus(); } catch { return false; }
  return doc.activeElement === el;
}

/** Logical neighbours of the opener, captured before the dialog opens: the
 *  next/previous tabbable control in DOM order (so a deleted trigger lands on
 *  the next usable control, not the document body). */
function collectFocusFallbacks(opener: HTMLElement | null): { next: HTMLElement | null; prev: HTMLElement | null } {
  if (!opener) return { next: null, prev: null };
  const doc = opener.ownerDocument;
  const candidates = Array.from(doc.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
    .filter(el => el !== opener && !opener.contains(el) && isUsableFocusTarget(el));
  const next = candidates.find(el => (opener.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0) ?? null;
  let prev: HTMLElement | null = null;
  for (let i = candidates.length - 1; i >= 0; i--) {
    if ((opener.compareDocumentPosition(candidates[i]) & Node.DOCUMENT_POSITION_PRECEDING) !== 0) {
      prev = candidates[i];
      break;
    }
  }
  return { next, prev };
}

function captureModalInvoker(doc: Document, contentEl: HTMLElement | null): {
  opener: HTMLElement | null;
  next: HTMLElement | null;
  prev: HTMLElement | null;
} {
  const tracker = trackInvokers(doc);
  const insideOwnContent = (el: unknown) => el instanceof HTMLElement && !!contentEl && contentEl.contains(el);
  const pick = (el: unknown): HTMLElement | null => {
    if (!(el instanceof HTMLElement) || insideOwnContent(el)) return null;
    return isUsableFocusTarget(el) ? el : null;
  };
  const active = pick(doc.activeElement);
  const activeSeq = active
    ? (tracker.focused?.el === active ? tracker.focused.seq : tracker.pointer?.el === active ? tracker.pointer.seq : 0)
    : 0;
  const latest = [tracker.pointer, tracker.focused]
    .filter((v): v is { el: HTMLElement; seq: number } => !!v)
    .sort((a, b) => b.seq - a.seq)[0];
  const latestEl = pick(latest?.el);
  /* A touch tap may not focus the button (so activeElement is still the
     previous control): the newer pointer invoker wins. Keyboard opens have a
     newer focusin/active element, so an old click never overrides them. */
  const opener = latestEl && latest && latest.seq > activeSeq ? latestEl : (active ?? latestEl);
  return { opener, ...collectFocusFallbacks(opener) };
}

/** Return focus to the opener; if it is gone/unusable, try the opener's
 *  neighbours, then the surviving stacked dialog, then the page's main
 *  landmark (programmatically focusable without joining the tab order). */
function restoreModalFocus(
  doc: Document,
  opener: HTMLElement | null,
  next: HTMLElement | null,
  prev: HTMLElement | null,
): void {
  if (tryFocus(opener, doc) || tryFocus(next, doc) || tryFocus(prev, doc)) return;

  const openDialogs = Array.from(doc.querySelectorAll<HTMLElement>(`${STACK_SELECTOR}[data-state="open"]`))
    .filter(d => d.isConnected);
  const survivor = openDialogs[openDialogs.length - 1];
  if (survivor) {
    const first = Array.from(survivor.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).find(isUsableFocusTarget) ?? null;
    if (tryFocus(first, doc)) return;
    if (survivor.hasAttribute('tabindex') || survivor.tabIndex >= 0) {
      survivor.focus();
      if (doc.activeElement === survivor) return;
    }
  }

  const main = doc.querySelector<HTMLElement>('main, [role="main"]');
  if (main) {
    if (tryFocus(main, doc)) return;
    const hadTabindex = main.hasAttribute('tabindex');
    if (!hadTabindex) main.setAttribute('tabindex', '-1');
    try { main.focus(); } catch { /* ignore */ }
    if (doc.activeElement === main) {
      if (!hadTabindex) main.addEventListener('blur', () => main.removeAttribute('tabindex'), { once: true });
      return;
    }
  }

  const firstControl = Array.from(doc.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).find(isUsableFocusTarget) ?? null;
  tryFocus(firstControl, doc);
}

function ModalCloseButton({
  iconSize, boxSize, marginY, marginRight,
}: {
  iconSize: number;
  boxSize: number;
  marginY: number;
  marginRight: number;
}) {
  return (
    <RadixDialog.Close
      data-modal-close
      aria-label="Close"
      title="Close"
      style={{ width: boxSize, height: boxSize, marginTop: marginY, marginBottom: marginY, marginRight }}
      className="cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors"
    >
      <X aria-hidden="true" style={{ width: iconSize, height: iconSize }} />
    </RadixDialog.Close>
  );
}

function reduceMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** The visible viewport box. On iPad the software keyboard + Safari chrome
 *  live in the VISUAL viewport: `window.innerHeight` is the full layout
 *  viewport, so a modal centred against it lands under the keyboard / off
 *  centre. `visualViewport.height`/`offsetTop` are the real visible bounds. */
function viewportBox(win: Window | null): { top: number; height: number; bottom: number } {
  if (!win) return { top: 0, height: 0, bottom: 0 };
  const vv = win.visualViewport;
  const top = vv ? vv.offsetTop : 0;
  const height = vv ? vv.height : win.innerHeight;
  return { top, height, bottom: top + height };
}

/* The FLIP itself (`rectMap` + `playRectMorph`) lives in overlayMorph.ts —
   the SAME routine the nested dropdown replace morph uses. */

/** Standalone-open zoom: grow the content box from ZOOM_FROM to full. */
function zoomIn(token: { current: number }, el: HTMLElement, onDone: () => void) {
  const my = ++token.current;
  el.style.transition = 'none';
  el.style.transformOrigin = 'center';
  el.style.transform = `scale(${ZOOM_FROM})`;
  void el.getBoundingClientRect();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (token.current !== my) return;
      el.style.transition = `transform ${MORPH_MS}ms ${MORPH_EASE}`;
      el.style.transform = 'none';
      window.setTimeout(() => {
        if (token.current !== my) return;
        el.style.transition = '';
        el.style.transform = '';
        el.style.transformOrigin = '';
        onDone();
      }, MORPH_MS + 60);
    });
  });
}

/** Standalone-close zoom: shrink the content box to ZOOM_FROM (center-anchored,
 *  so the offset target keeps the center fixed) while fading out. The closing
 *  styles are NEVER cleared while the content is still mounted: clearing
 *  `opacity` there paints one last full-opacity frame if the caller's unmount
 *  render is deferred (the classic close-flash). The box is pinned invisible,
 *  onClose unmounts it, and the styles are only restored once it is detached. */
function zoomOut(token: { current: number }, el: HTMLElement, onDone: () => void) {
  const my = ++token.current;
  const r = el.getBoundingClientRect();
  const inset = 1 - ZOOM_FROM;
  const t = { left: r.left + r.width * inset / 2, top: r.top + r.height * inset / 2, width: r.width * ZOOM_FROM, height: r.height * ZOOM_FROM };
  el.style.transition = `transform ${MORPH_MS}ms ${MORPH_EASE}, opacity 170ms ease`;
  el.style.transformOrigin = '0 0';
  el.style.transform = rectMap(r, t);
  el.style.opacity = '0';
  window.setTimeout(() => {
    if (token.current !== my) return;
    el.style.visibility = 'hidden';
    onDone();
    requestAnimationFrame(() => {
      if (token.current !== my || el.isConnected) return;
      el.style.transition = '';
      el.style.transform = '';
      el.style.transformOrigin = '';
      el.style.opacity = '';
      el.style.visibility = '';
    });
  }, MORPH_MS + 60);
}

/** Open [data-modal-stack] content siblings of `el` that precede it (its
 *  stack parents — DOM order = stack order). */
function stackParents(el: HTMLElement): HTMLElement[] {
  const parent = el.parentNode;
  if (!parent) return [];
  return Array.from(parent.children)
    .filter((n): n is HTMLElement => n instanceof HTMLElement && n !== el && n.matches(STACK_SELECTOR) && (n.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0)
    .filter(n => n.getAttribute('data-state') === 'open');
}

/** Open [data-modal-stack] content siblings of `el` that follow it (its
 *  stack children). */
function stackChildren(el: HTMLElement): HTMLElement[] {
  const parent = el.parentNode;
  if (!parent) return [];
  return Array.from(parent.children)
    .filter((n): n is HTMLElement => n instanceof HTMLElement && n !== el && n.matches(STACK_SELECTOR) && (n.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING) !== 0)
    .filter(n => n.getAttribute('data-state') === 'open');
}

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: React.ReactNode;
  width?: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
  onReset?: () => void;
  /** Stack/zoom/size transitions on this instance (default true). */
  morph?: boolean;
  /** Surface mode (roadmap 302). Defaults to the ambient ThemeScope's mode,
     then to `dark` — the app's overlay language. `light` renders a white
     shell; every child that reads kit tokens follows. */
  theme?: 'light' | 'dark';
  /** Header-band treatment: `neutral` (default) keeps the standard light/dark
     modal and SUPPRESSES the accent inside (the normal checkbox/menu/date
     states go neutral); `accent` uses the project surface ladder — strong
     accent-950 header (the app-header look), pale accent body, accent-100
     wells/footer — and keeps selection/hover/checked on the accent. */
  surface?: 'neutral' | 'accent';
  /** Project identity for the accent ladder + interaction accent. Defaults to
     the ambient ThemeScope's accent; otherwise the neutral zinc seed. A
     neutral surface maps this to zinc for its whole subtree, except a nested
     accent-only ThemeProvider/ThemeScope (a manual Lego override). */
  accent?: 'zinc' | 'blue' | 'emerald';
  /** Lock the modal open (default true): Esc/backdrop/overlay-touch/X are
     no-ops and the X button is hidden — the caller decides when it closes
     (e.g. the Project Manager when no project is open). */
  closable?: boolean;
  /** Block BACKDROP dismissal only (default true) — a click/tap outside the
     modal is a no-op, while Esc, the X and the caller's buttons still work.
     Dialogs use it so every type "needs attention": pick an explicit action,
     the backdrop never dismisses. */
  dismissOnBackdrop?: boolean;
  /** Flat "dialog" chrome: no header bar or footer bar (no borders/bands) —
     the title row and the footer row sit on the same surface as the body.
     The Dialog (confirm/prompt/alert) renders through this mode. Same
     animations, drag and Enter-confirm as the regular chrome. */
  flat?: boolean;
}

export default function Modal({
  open,
  onClose,
  title,
  icon,
  width,
  footer,
  children,
  onReset,
  morph = true,
  flat = false,
  closable = true,
  dismissOnBackdrop = true,
  theme: themeProp,
  surface: surfaceProp,
  accent: accentProp,
}: ModalProps) {
  const kit = useKitTheme();
  /* A modal is a SURFACE: size is inherited, but a neutral surface suppresses
     the accent. Only an explicit `surface="accent"` (or a chrome parent) keeps
     the project colour inside; manual Lego scopes re-enable it locally. */
  const resolved = resolveKitTheme(
    { mode: themeProp, accent: accentProp, surface: surfaceProp, context: 'surface' },
    kit,
  );
  const theme = resolved.mode;
  const surface = resolved.surface;
  const accent = resolved.accent;
  const contentRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  /* Proportional touch chrome (coarse devices; interpolates by the global
     coarseScale — inline styles, Tailwind can't JIT runtime classes). */
  const scale = useCoarseScale();
  const headPadX = coarsePx(20, 24, scale), headPadY = coarsePx(10, 12, scale), headFs = coarsePx(12, 14, scale);
  const flatFs = coarsePx(14, 16, scale);
  const flatPadX = coarsePx(20, 24, scale), flatTopY = coarsePx(20, 24, scale), flatBottomY = coarsePx(20, 24, scale);
  const closeDim = coarsePx(14, 16, scale), flatCloseDim = coarsePx(16, 20, scale);
  /* Close is an icon-only button: its glyph stays small, but the real hit
     box grows to a 36px desktop / 44px full-coarse square (40px at the
     default 0.5 coarse scale) via negative margins so the header band height
     and the glyph's visual position do not move. */
  const closeHit = coarsePx(36, 44, scale);
  const standardCloseMarginY = -(closeHit - Math.round(headFs * 1.42)) / 2;
  const flatCloseMarginY = -(closeHit - Math.round(flatFs * 1.42)) / 2;
  const standardCloseMarginRight = -(closeHit - closeDim) / 2;
  const flatCloseMarginRight = -(closeHit - flatCloseDim) / 2;
  const resetFs = coarsePx(10, 12, scale), resetDim = coarsePx(12, 14, scale);
  const resetPx = coarsePx(8, 10, scale), resetPy = coarsePx(4, 6, scale);
  const footerPadX = coarsePx(20, 24, scale), footerPadY = coarsePx(8, 12, scale);
  const HEADER_STYLE = { padding: `${headPadY}px ${headPadX}px` };
  const HEADER_TITLE_STYLE = { fontSize: headFs };
  const FLAT_HEADER_STYLE = { padding: `${flatTopY}px ${flatPadX}px 16px ${flatPadX}px` };
  const FLAT_TITLE_STYLE = { fontSize: flatFs };
  const FLAT_BODY_STYLE = { padding: `0 ${flatPadX}px 16px` };
  const FLAT_FOOTER_STYLE = { padding: `${flatBottomY}px ${flatPadX}px` };
  const RESET_STYLE = { fontSize: resetFs, padding: `${resetPy}px ${resetPx}px` };
  const [contentReady, setContentReady] = useState(false);
  /* Radix mounts the Portal content in a LATER commit than the Modal's own
     layout effects (ref is null + content absent when [open] effects run, and
     they never re-run since `open` doesn't change). A ref callback that flips
     contentReady makes every effect react to the content actually mounting. */
  const lastContentElRef = useRef<HTMLDivElement | null>(null);
  const setContentRef = useCallback((node: HTMLDivElement | null) => {
    contentRef.current = node;
    if (node) lastContentElRef.current = node;
    setContentReady(node !== null);
  }, []);
  const portalTarget = usePortalTarget();
  const currentWindow = useCurrentWindow();
  const currentWindowRef = useRef(currentWindow);
  currentWindowRef.current = currentWindow;
  /* Focus restoration state (roadmap 389): captured when `open` flips true
     (or a conditional `<Modal open>` mounts), consumed by Radix's
     onCloseAutoFocus after the content has actually detached. */
  const restoreTargetRef = useRef<{
    opener: HTMLElement | null;
    next: HTMLElement | null;
    prev: HTMLElement | null;
    doc: Document;
  } | null>(null);
  const wasOpenRef = useRef(false);
  const [dragPos, setDragPos] = useState<{ left: number; top: number } | null>(null);
  const dragRef = useRef<{ startX: number; startY: number; posX: number; posY: number } | null>(null);
  /* True once the user drags the modal — content-driven size changes then
     keep the top edge fixed instead of re-centering. Reset on close. */
  const draggedRef = useRef(false);
  /* Keyboard presence. Two signals, both handled: the software keyboard either
     shrinks the VISUAL viewport (visualViewport.height << innerHeight) or —
     iPad's classic behaviour — resizes the LAYOUT viewport itself (innerHeight
     drops while innerWidth stays put). Either counts as a keyboard transition.
     `kbActiveRef` latches true and only clears after a settle window, so the
     ResizeObserver's per-frame deliveries during the dismissal never re-centre
     the modal ("pushed down after the keyboard closes"). */
  const kbActiveRef = useRef(false);
  const kbClearTimerRef = useRef<number>(0);
  const lastLayoutRef = useRef({ w: 0, h: 0 });
  const initRef = useRef(false);
  const [morphing, setMorphing] = useState(false);
  /* Mirrored keyboard state (render needs it for the maxHeight clamp below;
     kbActiveRef is the imperative copy read outside renders). */
  const [kbOpen, setKbOpen] = useState(false);
  const animToken = useRef(0);
  const closingRef = useRef(false);
  /* Mirrored state for the overlay: the dim fades out the moment the close
     morph STARTS (Radix's data-state only flips "closed" after the caller
     unmounts — too late for a fade). */
  const [closing, setClosing] = useState(false);
  const morphRef = useRef(morph);
  morphRef.current = morph;
  /* Set when doClose already animated the close (X/Esc/outside/touch) — the
     unmount clone must not double-play. */
  const exitedRef = useRef(false);
  /* Imperative mirror of `morphing` for the ResizeObserver callback (refs are
     read outside React renders). */
  const anyAnimRef = useRef(false);
  const beginAnim = () => { anyAnimRef.current = true; setMorphing(true); };
  const endAnim = () => { anyAnimRef.current = false; setMorphing(false); };

  useEffect(() => {
    if (!open) { setDragPos(null); initRef.current = false; draggedRef.current = false; setKbOpen(false); }
  }, [open]);

  /* Capture the invoker before Radix's FocusScope moves focus into the
     dialog. Runs for conditional mounts (`<Modal open>` mounted on click) and
     controlled open-flips alike; layout effects run before Radix's passive
     autofocus effect. */
  useLayoutEffect(() => {
    if (open && !wasOpenRef.current) {
      const win = currentWindowRef.current ?? (typeof window !== 'undefined' ? window : null);
      const doc = win?.document ?? (typeof document !== 'undefined' ? document : null);
      if (doc) {
        lastContentElRef.current = null;
        const captured = captureModalInvoker(doc, contentRef.current);
        restoreTargetRef.current = { ...captured, doc };
      }
    }
    wasOpenRef.current = open;
  }, [open]);

  /* Radix's Dialog.ContentModal prevents FocusScope's default restore and
     only focuses its own Trigger — which the kit never renders. Focus the
     captured opener (or a logical fallback) once the content has actually
     detached. Radix dispatches this from a setTimeout after unmount; ignore
     StrictMode's double-invoked cleanup while the content is still mounted. */
  const handleCloseAutoFocus = useCallback((event: Event) => {
    event.preventDefault();
    const target = restoreTargetRef.current;
    if (!target) return;
    const el = lastContentElRef.current;
    if (!el) return;
    if (el.isConnected) return;
    restoreTargetRef.current = null;
    restoreModalFocus(target.doc, target.opener, target.next, target.prev);
  }, []);

  useLayoutEffect(() => {
    if (!open || initRef.current || !contentReady || !contentRef.current) return;
    initRef.current = true;
    /* Pin the CENTERED position as an explicit left/top (the drag/RO math
       works on plain pixels, so the centering translate classes are dropped
       once dragPos is set). Compute it from the viewport + measured size —
       NEVER from the element's rect: measured while the enter morph is
       running (or under Tailwind v4's `translate` property) it reads the
       transformed, off-center box and the modal would stick there. The
       viewport-center invariant is the same one the size-change animation
       uses. */
    const r = contentRef.current.getBoundingClientRect();
    const win = currentWindowRef.current ?? null;
    const vw = win?.innerWidth ?? 0;
    const vb = viewportBox(win);
    setDragPos({
      left: Math.max(MAX_EDGE, Math.min((vw - r.width) / 2, vw - r.width - MAX_EDGE)),
      top: Math.max(vb.top + MAX_EDGE, Math.min(vb.top + (vb.height - r.height) / 2, vb.bottom - r.height - MAX_EDGE)),
    });
  }, [open, contentReady]);

  /* Enter animation: stacked modals grow out of the box beneath them; the
     first modal of a stack (or any standalone modal) zooms in from 94%.
     Runs pre-paint; the transform composes with the centering translate
     classes (measured rects are box-accurate regardless). */
  useLayoutEffect(() => {
    if (!open || !contentReady || !morph || reduceMotion() || !contentRef.current) return;
    const el = contentRef.current;
    const parents = stackParents(el);
    const parent = parents[parents.length - 1];
    beginAnim();
    if (parent) {
      playRectMorph(animToken, el, parent.getBoundingClientRect(), endAnim);
    } else {
      zoomIn(animToken, el, endAnim);
    }
  }, [open, contentReady]);

  /* Close: the Modal owns its dismissal paths (X, Esc, outside-click, overlay
     touch) — intercept them to play the zoom-out FIRST, then call onClose so
     the caller's unmount happens after the animation. Stacked children skip
     the self-zoom (the survivor's morph-back is the close effect). */
  const doClose = useCallback(() => {
    if (!closable || closingRef.current) return;
    const el = contentRef.current;
    const stacked = !!el && stackParents(el).length > 0;
    if (!el || !morph || reduceMotion() || stacked) { onClose(); return; }
    closingRef.current = true;
    setClosing(true);
    exitedRef.current = true;
    beginAnim();
    zoomOut(animToken, el, () => {
      closingRef.current = false;
      setClosing(false);
      endAnim();
      onClose();
    });
  }, [morph, onClose, closable]);

  /* Unmount-driven / open-flip closes (action buttons — Save/Confirm/select
     call the caller's onClose directly, or an ALWAYS-MOUNTED Modal (the
     DialogProvider pattern) just flips `open`). In both cases the component
     doesn't play doClose, so CLONE the content box, swap in the clone (an
     exact visual copy of the last rendered state) and zoom it out. The clone
     is a11y-hidden + pointer-transparent so it never intercepts anything; it
     is stripped of the stack/radix attributes so it can't participate in the
     stack CSS. Stacked children skip (the survivor's morph-back is the close
     effect); doClose-animated paths skip (exitedRef). */
  const cloneClose = useCallback(() => {
    const el = contentRef.current;
    if (!el || exitedRef.current) return;
    if (!morphRef.current || reduceMotion() || stackParents(el).length > 0) return;
    const doc = el.ownerDocument;
    const clone = el.cloneNode(true) as HTMLElement;
    clone.removeAttribute('data-modal-stack');
    clone.removeAttribute('data-state');
    clone.removeAttribute('role');
    clone.removeAttribute('data-aria-hidden');
    clone.removeAttribute('tabindex');
    clone.setAttribute('aria-hidden', 'true');
    clone.style.pointerEvents = 'none';
    doc.body.appendChild(clone);
    zoomOut({ current: 0 }, clone, () => { if (clone.isConnected) clone.remove(); });
  }, []);

  useLayoutEffect(() => {
    return () => cloneClose();
  }, [cloneClose]);

  /* Always-mounted Modals (DialogProvider renders <Modal open={...}>) close by
     flipping `open` — the component never unmounts, so the unmount-clone above
     never fires and dialogs/alerts would snap away with no fade. Clone + morph
     on the open→closed transition too. */
  const prevOpenRef = useRef(open);
  useLayoutEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;
    if (wasOpen && !open) cloneClose();
  }, [open, contentReady, cloneClose]);

  /* Exit morph: while an open stack-child exists, track its box each frame;
     when it disappears, shrink back from its last box (the CSS fade restores
     visibility in parallel). The MutationObserver arms the poll only when a
     child actually mounts. */
  useEffect(() => {
    if (!open || !contentReady || !morph || !contentRef.current) return;
    const el = contentRef.current;
    const container = el.parentNode as ParentNode | null;
    if (!container) return;
    let raf = 0;
    let lastChildRect: DOMRect | null = null;
    let hadOpenChild = false;
    const poll = () => {
      raf = 0;
      const children = stackChildren(el);
      if (children.length > 0) {
        /* A new child is stacking — release any fade-recovery override so the
           CSS `:has` stack fade can hide this modal again (roadmap 71). */
        el.style.opacity = '';
        el.style.pointerEvents = '';
        lastChildRect = children[children.length - 1].getBoundingClientRect();
        hadOpenChild = true;
        raf = requestAnimationFrame(poll);
      } else if (hadOpenChild) {
        hadOpenChild = false;
        if (lastChildRect && !reduceMotion()) {
          beginAnim();
          playRectMorph(animToken, el, lastChildRect, endAnim);
        }
        lastChildRect = null;
        /* Stack-fade recovery (roadmap 71): the tokens.css `:has` fade should
           bring the survivor back to opacity 1, but iOS Safari can leave its
           composited layer stuck at opacity 0 after a stacked child unmounts —
           the reported "previous modal invisible but still there" freeze.
           Watchdog: once the 180ms fade window has passed, if the survivor is
           still faded, pin it back INLINE (inline wins over the :has rule);
           the next stack-open releases the override so future fades work. */
        const win = currentWindowRef.current ?? null;
        win?.setTimeout(() => {
          if (!el || !el.isConnected) return;
          if (getComputedStyle(el).opacity === '1') return;
          el.style.opacity = '1';
          el.style.pointerEvents = '';
        }, 240);
      }
    };
    const obs = new MutationObserver(() => {
      if (!raf && stackChildren(el).length > 0) raf = requestAnimationFrame(poll);
    });
    obs.observe(container, { childList: true });
    return () => { obs.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [open, contentReady]);

  /* Content-driven size changes (tab switches, async loads — e.g. Project
     Manager Local↔Cloud): FLIP the box HEIGHT — pin the old height, then
     transition to the new px height, then release to auto (no jump, since
     auto == the new height by then). The PIN must happen INSIDE the RO
     delivery (same frame as the layout change, pre-paint) — deferring it to
     rAF lets the new size paint for a frame first and reads as jumpy.
     Un-dragged modals stay centered while animating (height + top interpolate
     linearly together → the center is constant); dragged ones keep their top
     edge. Fires during an animation are skipped (re-anchored after). */
  useEffect(() => {
    if (!contentReady || !morph || reduceMotion() || !contentRef.current) return;
    const el = contentRef.current;
    let lastH = Math.round(el.getBoundingClientRect().height);
    let seen = false;
    const ro = new ResizeObserver(() => {
      if (!el.isConnected) return; // closing/unmounting — never animate
      const h = Math.round(el.getBoundingClientRect().height);
      if (!seen) { seen = true; lastH = h; return; }
      if (Math.abs(h - lastH) < 1) return;
      if (dragRef.current || closingRef.current || stackChildren(el).length > 0) { lastH = h; return; }
      if (anyAnimRef.current) return; // mid-morph: don't re-anchor; the finishing fire re-animates
      const from = lastH;
      lastH = h;
      beginAnim();
      const r = el.getBoundingClientRect();
      const vb = viewportBox(currentWindowRef.current ?? null);
      /* Keep un-dragged modals centered on the VISIBLE viewport (center =
         offsetTop + vh/2 is the invariant — not the previous state, so chained
         animations over transient sizes never drift). Pin the box at the old
         height with the top already at its centered position, then animate
         height + top together (both interpolate linearly → center is constant).
         EXCEPT during a keyboard transition (open or dismissal): the height
         change is the keyboard resizing the viewport, so keep the top edge
         fixed and grow/shrink from it — re-centring there is the "pushed down
         after the keyboard closes" jump. */
      const centerLock = !draggedRef.current && !kbActiveRef.current;
      const topPin = centerLock ? vb.top + (vb.height - from) / 2 : r.top;
      const topEnd = centerLock ? vb.top + (vb.height - h) / 2 : r.top;
      el.style.transition = 'none';
      el.style.height = `${from}px`;
      if (centerLock) el.style.top = `${topPin}px`;
      /* The body is overflow-y-auto — while the box is pinned smaller than
         the content, a scrollbar would appear and take layout width (shift).
         Hide it for the duration of the animation. */
      if (bodyRef.current) bodyRef.current.style.overflow = 'hidden';
      void el.getBoundingClientRect(); // commit the pin before paint
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (el.style.height !== `${from}px`) return;
          el.style.transition = `height ${MORPH_MS}ms ${MORPH_EASE}${centerLock ? `, top ${MORPH_MS}ms ${MORPH_EASE}` : ''}`;
          el.style.height = `${h}px`;
          if (centerLock) el.style.top = `${topEnd}px`;
          window.setTimeout(() => {
            if (el.style.height !== `${h}px`) return;
            el.style.transition = '';
            el.style.height = '';
            if (bodyRef.current) bodyRef.current.style.overflow = '';
            /* Commit the new centered top through React (dragPos owns left/top
               in the style prop) — clearing the inline top would leave the
               stale pre-growth top, and React only rewrites on prop change. */
            if (centerLock) setDragPos({ left: r.left, top: topEnd });
            endAnim();
          }, MORPH_MS + 60);
        });
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [contentReady]);

  /* Reduced motion / morph off: content growth still has to re-clamp the box.
     Without this, a modal positioned while small (top ≈ 86 for a 548px box)
     grows past the viewport bottom with no animation to re-anchor it, pushing
     its footer off-screen — the FLIP effect above returns early on
     `reduceMotion()`. Re-clamp top/left to the visible viewport on resize
     (no FLIP, no height pin). Position-only writes never resize the box, so
     the ResizeObserver can't loop. */
  useEffect(() => {
    if (!contentReady || !contentRef.current) return;
    if (morph && !reduceMotion()) return; // the FLIP effect re-centres
    const el = contentRef.current;
    const ro = new ResizeObserver(() => {
      if (!el.isConnected || dragRef.current || closingRef.current || kbActiveRef.current) return;
      if (stackChildren(el).length > 0) return;
      const win = currentWindowRef.current ?? null;
      const vb = viewportBox(win);
      const vw = win?.innerWidth ?? 0;
      const r = el.getBoundingClientRect();
      const top = Math.max(vb.top + MAX_EDGE, Math.min(r.top, vb.bottom - r.height - MAX_EDGE));
      const left = Math.max(MAX_EDGE, Math.min(r.left, vw - r.width - MAX_EDGE));
      if (Math.abs(top - r.top) > 0.5 || Math.abs(left - r.left) > 0.5) {
        setDragPos({ left, top });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [contentReady, morph]);

  // NOTE: the Radix dialog stays modal (default) — portaled overlays shown
  // above it (e.g. DurationKeypad) set their own pointer-events: auto.

  const captureRect = useCallback((): { left: number; top: number; width: number; height: number } | null => {
    const el = contentRef.current;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }, []);

  const clampPos = useCallback((left: number, top: number) => {
    const win = currentWindowRef.current ?? null;
    const vw = win?.innerWidth ?? 0;
    const vb = viewportBox(win);
    const r = captureRect();
    const w = r ? r.width : Math.min(vw - MAX_EDGE * 2, 576);
    const h = r ? r.height : Math.min(vb.height - MAX_EDGE * 2, 400);
    return {
      left: Math.max(MAX_EDGE, Math.min(left, vw - w - MAX_EDGE)),
      top: Math.max(vb.top + MAX_EDGE, Math.min(top, vb.bottom - h - MAX_EDGE)),
    };
  }, [captureRect]);

  /* Keyboard / Safari-chrome re-centre: the software keyboard lives in the
     VISUAL viewport — opening/closing it fires resize/scroll on
     `window.visualViewport`, never on `window`, so no size change reaches the
     RO above. When the visible area shrinks (keyboard up) the modal must
     re-centre into it and re-clamp (never end up under the keyboard); when it
     grows back it must follow. Un-dragged modals re-centre, dragged ones
     keep their top edge and just re-clamp. */
  useEffect(() => {
    if (!open) return;
    const win = currentWindowRef.current ?? null;
    const vv = win?.visualViewport ?? null;
    if (!win || !vv) return;
    /* The Safari toolbar eats ~60px of the visible height; the keyboard
       ~300px+. Above that gap it's a keyboard transition, below it's just
       the toolbar / a plain window resize. */
    const KEYBOARD_GAP = 120;
    kbActiveRef.current = false;
    lastLayoutRef.current = { w: win.innerWidth, h: win.innerHeight };
    /* rAF-coalesce the vv resize/scroll burst (keyboard animation, Safari's
       pan-to-reveal-input): handle at most once per frame. */
    let raf = 0;
    const onVvChange = () => {
      if (closingRef.current || dragRef.current) return;
      /* Keyboard detection — run SYNCHRONOUSLY so the ResizeObserver
         (delivered after the layout change) already sees the latched flag:
         either the visual viewport shrank below the layout height, or the
         layout viewport itself shrunk height-only (iPad's classic keyboard
         resize). Latched + settle timer → stays "active" through the
         dismissal so nothing re-centres mid-transition. */
      const ih = win?.innerHeight ?? 0;
      const iw = win?.innerWidth ?? 0;
      const vbNow = viewportBox(win);
      const visualShrank = vbNow.height < ih - KEYBOARD_GAP;
      const layoutShrank = ih < lastLayoutRef.current.h - KEYBOARD_GAP && iw === lastLayoutRef.current.w;
      if (visualShrank || layoutShrank) {
        kbActiveRef.current = true;
        if (kbClearTimerRef.current) { clearTimeout(kbClearTimerRef.current); kbClearTimerRef.current = 0; }
      } else if (!kbClearTimerRef.current) {
        kbClearTimerRef.current = win?.setTimeout(() => {
          kbActiveRef.current = false;
          kbClearTimerRef.current = 0;
          setKbOpen(false);
        }, 600) ?? 0;
      }
      setKbOpen(kbActiveRef.current);
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = contentRef.current;
        if (!el) return;
        const vb = viewportBox(currentWindowRef.current ?? null);
        const r = el.getBoundingClientRect();
        const vw = currentWindowRef.current?.innerWidth ?? 0;
        /* Raw "keyboard actually present right now", against the PREVIOUS
           layout (so it turns false the moment the keyboard starts dismissing
           instead of chasing intermediate values). */
        const ihNow = win?.innerHeight ?? 0;
        const kbNow = vb.height < ihNow - KEYBOARD_GAP
          || (ihNow < lastLayoutRef.current.h - KEYBOARD_GAP && win?.innerWidth === lastLayoutRef.current.w);
        lastLayoutRef.current = { w: win?.innerWidth ?? 0, h: ihNow };
        const fits = r.top >= vb.top + MAX_EDGE && r.bottom <= vb.bottom - MAX_EDGE;
        const reposition = () => {
          /* Header stays reachable (top clamped to the visible viewport); a
             taller-than-visible modal keeps its natural size and overflows
             under the keyboard — the body scrolls. */
          setDragPos({
            left: Math.max(MAX_EDGE, Math.min((vw - r.width) / 2, vw - r.width - MAX_EDGE)),
            top: Math.max(vb.top + MAX_EDGE, Math.min(vb.top + (vb.height - r.height) / 2, vb.bottom - r.height - MAX_EDGE)),
          });
        };
        if (kbNow && !IS_COARSE) {
          /* Keyboard genuinely up (desktop/coarse with a keyboard — but on
             touch the modal stays put: the keyboard simply covers the bottom,
             never pushes it). Move only when it actually covers the modal
             (bottom past the visible viewport) or a Safari pan pushed the top
             off-screen. Never push an uncovered modal around. */
          if (draggedRef.current) { if (!fits) setDragPos(clampPos(r.left, r.top)); return; }
          if (fits) return;
          reposition();
          return;
        }
        if (kbActiveRef.current) {
          /* Keyboard dismissing but not yet settled — freeze. Safari's closing
             animation fires intermediate values (offsetTop mid-pan) and
             re-centring against them is what made the modal visibly drop
             after the keyboard closed. It stays where the keyboard left it. */
          return;
        }
        /* Keyboard gone AND settled — plain viewport change (window resize,
           orientation change): keep un-dragged modals centred / on-screen. */
        if (draggedRef.current) { if (!fits) setDragPos(clampPos(r.left, r.top)); return; }
        if (fits) return;
        reposition();
      });
    };
    vv.addEventListener('resize', onVvChange);
    vv.addEventListener('scroll', onVvChange);
    /* Orientation: ALWAYS re-centre un-dragged modals (not just when they
       don't fit) — after a rotate the old centre is the wrong spot. Runs in
       the shared rAF so it coalesces with a same-frame vv resize. */
    const onOrientation = () => {
      if (closingRef.current || dragRef.current) return;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = contentRef.current;
        if (!el) return;
        const win2 = currentWindowRef.current ?? null;
        const vb = viewportBox(win2);
        const vw = win2?.innerWidth ?? 0;
        const r = el.getBoundingClientRect();
        if (draggedRef.current) { setDragPos(clampPos(r.left, r.top)); return; }
        setDragPos({
          left: Math.max(MAX_EDGE, Math.min((vw - r.width) / 2, vw - r.width - MAX_EDGE)),
          top: Math.max(vb.top + MAX_EDGE, Math.min(vb.top + (vb.height - r.height) / 2, vb.bottom - r.height - MAX_EDGE)),
        });
      });
    };
    win.addEventListener('orientationchange', onOrientation);
    return () => {
      vv.removeEventListener('resize', onVvChange);
      vv.removeEventListener('scroll', onVvChange);
      win.removeEventListener('orientationchange', onOrientation);
      if (raf) cancelAnimationFrame(raf);
      if (kbClearTimerRef.current) clearTimeout(kbClearTimerRef.current);
    };
  }, [open, clampPos]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    draggedRef.current = true;
    const r = captureRect(); if (!r) return;
    setDragPos(clampPos(r.left, r.top));
    dragRef.current = { startX: e.clientX, startY: e.clientY, posX: r.left, posY: r.top };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [captureRect, clampPos]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    e.preventDefault();
    setDragPos(clampPos(d.posX + e.clientX - d.startX, d.posY + e.clientY - d.startY));
  }, [clampPos]);

  const onPointerUp = useCallback(() => { dragRef.current = null; }, []);

  const isDragging = dragRef.current !== null;

  /* Double-click / double-tap the HEADER to re-centre the modal (e.g. after
     dragging it off-centre, or the keyboard nudged it). Time-windowed clicks
     (300ms) so it works for mouse AND touch (iOS doesn't reliably fire
     dblclick). Resets the dragged flag so future content-height changes
     re-centre again. */
  const recenter = useCallback(() => {
    draggedRef.current = false;
    const win = currentWindowRef.current ?? null;
    const vb = viewportBox(win);
    const vw = win?.innerWidth ?? 0;
    const el = contentRef.current;
    const r = el ? el.getBoundingClientRect() : { width: 0, height: 0 };
    setDragPos({
      left: Math.max(MAX_EDGE, Math.min((vw - r.width) / 2, vw - r.width - MAX_EDGE)),
      top: Math.max(vb.top + MAX_EDGE, Math.min(vb.top + (vb.height - r.height) / 2, vb.bottom - r.height - MAX_EDGE)),
    });
  }, []);
  const lastHeaderTapRef = useRef(0);
  const onHeaderClick = useCallback(() => {
    const now = Date.now();
    if (now - lastHeaderTapRef.current < 300) {
      lastHeaderTapRef.current = 0;
      recenter();
    } else {
      lastHeaderTapRef.current = now;
    }
  }, [recenter]);

  const hasExplicit = dragPos !== null;

  const posClasses = hasExplicit ? '' : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2';
  const sizeClasses = `${width ? `${width} w-full` : 'max-w-xl w-full'}`;

  /* Height stays clamped to the LAYOUT viewport only (100vh — never shrunk by
     the on-screen keyboard, which resizes the visual viewport). With the
     keyboard up the modal keeps its natural size; the covered bottom simply
     sits under it and the body scrolls — squishing the box to the visual
     viewport makes tall modals unusably short. */
  const combinedStyle: React.CSSProperties = {
    ...(hasExplicit ? { left: dragPos!.left, top: dragPos!.top } : {}),
    width: `min(100%, calc(100dvw - ${MAX_EDGE * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...(kbOpen ? {} : { maxHeight: `calc(100dvh - ${MAX_EDGE * 2}px)` }),
  };

  /* Enter confirms: when nothing interactive is focused (no input/textarea/
     button/dropdown), Enter clicks the footer's primary action — the LAST
     footer button by convention (Cancel first, action last; danger buttons
     sit first with mr-auto). An explicit `data-modal-confirm` marker on a
     footer button wins over the heuristic. A disabled last button is a
     no-op (the form must be fixed first, never fall back to Cancel).
     EXCEPTION: the modal CHROME buttons (the X close button, or a footer
     button that Radix focused on open) still redirect Enter to the primary
     action — Enter on a dialog means "the main option" (Save/OK/Confirm),
     not a native click on whichever chrome button has focus. Body buttons
     keep their native Enter. */
  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== 'Enter' || e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement;
    const footer = footerRef.current;
    const chromeFocused =
      !!t.closest('[data-modal-close]') ||
      (!!footer && footer.contains(t) && !!t.closest('button, a, [role="button"]'));
    if (!chromeFocused && t.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]')) return;
    if (document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]')) return;
    if (!footer) return;
    const marked = Array.from(footer.querySelectorAll<HTMLButtonElement>('button[data-modal-confirm]'));
    const buttons = marked.length > 0 ? marked : Array.from(footer.querySelectorAll<HTMLButtonElement>('button'));
    const confirm = buttons[buttons.length - 1];
    if (!confirm || confirm.disabled) return;
    e.preventDefault();
    confirm.click();
  }, []);

  return (
    <ResolvedThemeProvider theme={resolved}>
      <RadixDialog.Root open={open} onOpenChange={(o) => { if (!o) doClose(); }}>
      <RadixDialog.Portal container={portalTarget ?? undefined}>
        <RadixDialog.Overlay
          className={`ui-modal-overlay fixed inset-0 z-[9999]${closing ? ' ui-modal-overlay-closing' : ''}`}
          style={{ touchAction: 'manipulation' }}
          onTouchEnd={(e) => {
            if (document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]')) return;
            e.preventDefault();
            if (dismissOnBackdrop) doClose();
          }}
        />
        <RadixDialog.Content
          ref={setContentRef}
          onCloseAutoFocus={handleCloseAutoFocus}
          onKeyDown={onKeyDown}
          onInteractOutside={(e) => { if (!dismissOnBackdrop) e.preventDefault(); }}
          data-modal-stack
          data-mode={theme}
          data-accent={accent}
          data-surface={surface}
          className={`ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${posClasses} ${sizeClasses}`}
          style={{ touchAction: 'manipulation', colorScheme: theme, ...(Object.keys(combinedStyle).length > 0 ? combinedStyle : {}) }}
        >
          {flat ? (
            <div
              style={FLAT_HEADER_STYLE} className={`flex items-center justify-between ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
              data-testid="modal-header"
              onPointerDown={(e) => { if (!morphing) onPointerDown(e); }}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onClick={onHeaderClick}
            >
              <RadixDialog.Title style={FLAT_TITLE_STYLE} className="font-bold text-[color:var(--ui-modal-title)] truncate">
                {title}
              </RadixDialog.Title>
              {closable && (
                <ModalCloseButton
                  iconSize={flatCloseDim}
                  boxSize={closeHit}
                  marginY={flatCloseMarginY}
                  marginRight={flatCloseMarginRight}
                />
              )}
            </div>
          ) : (
          <div
            style={HEADER_STYLE} className={`ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            data-testid="modal-header"
            onPointerDown={(e) => { if (!morphing) onPointerDown(e); }}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onClick={onHeaderClick}
          >
            <div className="flex items-center gap-2 min-w-0">
              {icon && <span className="text-[color:var(--ui-modal-icon)] shrink-0">{icon}</span>}
              <RadixDialog.Title style={HEADER_TITLE_STYLE} className="font-bold text-[color:var(--ui-modal-title)] truncate">
                {title}
              </RadixDialog.Title>
            </div>
            <div className="flex items-center gap-2">
              {onReset && (
                <button onClick={onReset} style={RESET_STYLE} className="cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0">
                  <RotateCcw style={{ width: resetDim, height: resetDim }} />
                  Reset
                </button>
              )}
              {closable && (
                <ModalCloseButton
                  iconSize={closeDim}
                  boxSize={closeHit}
                  marginY={standardCloseMarginY}
                  marginRight={standardCloseMarginRight}
                />
              )}
            </div>
          </div>
          )}

          <div ref={bodyRef} data-testid="modal-body" style={flat ? FLAT_BODY_STYLE : undefined} className="overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]">
            {children}
          </div>

          {footer && (
            <div ref={footerRef} style={flat ? FLAT_FOOTER_STYLE : undefined} className={flat ? '' : 'shrink-0'}>
              {flat ? (
                <div className="flex items-center justify-end gap-2">{footer}</div>
              ) : footer}
            </div>
          )}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
    </ResolvedThemeProvider>
  );
}

export function ModalFooter({ children }: { children: React.ReactNode }) {
  const scale = useCoarseScale();
  const footerPadX = coarsePx(20, 24, scale), footerPadY = coarsePx(8, 12, scale);
  return (
    <div className="flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]" style={{ padding: `${footerPadY}px ${footerPadX}px` }}>
      {children}
    </div>
  );
}
