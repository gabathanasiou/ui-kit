import React, { useRef, useState, useCallback, useEffect, useLayoutEffect } from 'react';
import * as RadixDialog from '@radix-ui/react-dialog';
import { X, RotateCcw } from 'lucide-react';
import { IS_COARSE } from './device';
import { useCoarseTokens } from './coarseTokens';
import { usePortalTarget, useCurrentWindow, useCurrentDocument } from './popout';
import { useKitTheme, resolveKitTheme, ResolvedThemeProvider } from './ThemeScope';
import { MORPH_MS, MORPH_EASE, rectMap, playRectMorph } from './overlayMorph';
import { captureModalFocus, restoreModalFocus, isHtmlElementNode, isUsableFocusTarget, type ModalFocusSession } from './modalFocus';
import { observeFrame, readFrame } from './frameMetrics';
import { useFloatingEngineMode } from './floating/engine';
import { getFloatingLayer } from './floating/layer';
import type { LocalRect } from './floating/space';
import {
  useModalFloating,
  retainModalLayerStacking,
  playLayerRectMorph,
  localRectInLayer,
  layerLocalRect,
  measureFixedLocalViewport,
  centeredModalPosition,
  clampedModalPosition,
  isZoomScale,
  shouldRecenterOnModalViewportChange,
  lockDocumentScroll,
  localRectToModalFrame,
  untransformModalBox,
  keyboardModalFrame,
  baseModalFrame,
  interpolateModalFrame,
  sameModalFrame,
  KEYBOARD_FRAME_TWEEN_MS,
  type ModalFrame,
  type ModalKeyboardBase,
} from './ModalFloating';
import { clientRectToLocal } from './floating/space';

const MAX_EDGE = 8;
/* Keyboard viewport settle read schedule and reveal geometry constants. */
const VIEWPORT_SETTLE_READS_MS = [120, 350, 650] as const;
const KEYBOARD_SHRINK_THRESHOLD = 40;
const REVEAL_MARGIN = 8;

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
/* Backdrop taps dismiss; a finger that travels further is a swipe/scroll. */
const BACKDROP_TAP_SLOP = 14;
/* Header drags start only after real finger/pointer movement: a tap on the
   title (to dismiss the keyboard) must never mark the modal as dragged. */
const HEADER_DRAG_SLOP = 4;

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
      className="ui-focus-fill cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] focus-visible:text-[color:var(--ui-modal-title)] transition-colors"
    >
      <X aria-hidden="true" style={{ width: iconSize, height: iconSize }} />
    </RadixDialog.Close>
  );
}

function reduceMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isEditableElementTarget(target: EventTarget | null): target is HTMLElement {
  const el = target as (HTMLElement & { nodeType?: number; closest?: (s: string) => Element | null }) | null;
  if (!el || el.nodeType !== 1 || typeof el.closest !== 'function') return false;
  return !!el.closest(
    'textarea, [contenteditable="true"], [contenteditable=""], '
    + 'input:not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"])'
    + ':not([type="reset"]):not([type="file"]):not([type="image"]):not([type="range"])'
    + ':not([type="color"]):not([type="hidden"])',
  );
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
function zoomIn(token: { current: number }, el: HTMLElement, onDone: () => void, winOverride?: Window | null) {
  const my = ++token.current;
  const win = winOverride ?? (typeof window !== 'undefined' ? window : null);
  const requestFrame = (cb: FrameRequestCallback): number => {
    if (win && typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(cb);
    return requestAnimationFrame(cb);
  };
  const setTimer = (cb: () => void, ms: number) => {
    if (win && typeof win.setTimeout === 'function') win.setTimeout(cb, ms);
    else window.setTimeout(cb, ms);
  };
  el.style.transition = 'none';
  el.style.transformOrigin = 'center';
  el.style.transform = `scale(${ZOOM_FROM})`;
  void el.getBoundingClientRect();
  requestFrame(() => {
    requestFrame(() => {
      if (token.current !== my) return;
      el.style.transition = `transform ${MORPH_MS}ms ${MORPH_EASE}`;
      el.style.transform = 'none';
      setTimer(() => {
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
function zoomOut(
  token: { current: number },
  el: HTMLElement,
  onDone: () => void,
  measureRect?: (el: HTMLElement) => LocalRect | null,
  winOverride?: Window | null,
) {
  const my = ++token.current;
  const win = winOverride ?? (typeof window !== 'undefined' ? window : null);
  const requestFrame = (cb: FrameRequestCallback): number => {
    if (win && typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(cb);
    return requestAnimationFrame(cb);
  };
  const setTimer = (cb: () => void, ms: number) => {
    if (win && typeof win.setTimeout === 'function') win.setTimeout(cb, ms);
    else window.setTimeout(cb, ms);
  };
  const local = measureRect ? measureRect(el) : null;
  const r = local
    ? { left: local.x, top: local.y, width: local.width, height: local.height }
    : el.getBoundingClientRect();
  const inset = 1 - ZOOM_FROM;
  const t = { left: r.left + r.width * inset / 2, top: r.top + r.height * inset / 2, width: r.width * ZOOM_FROM, height: r.height * ZOOM_FROM };
  el.style.transition = `transform ${MORPH_MS}ms ${MORPH_EASE}, opacity 170ms ease`;
  el.style.transformOrigin = '0 0';
  el.style.transform = rectMap(r, t);
  el.style.opacity = '0';
  setTimer(() => {
    if (token.current !== my) return;
    el.style.visibility = 'hidden';
    onDone();
    requestFrame(() => {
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
    .filter((n): n is HTMLElement => isHtmlElementNode(n) && n !== el && n.matches(STACK_SELECTOR) && (n.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0)
    .filter(n => n.getAttribute('data-state') === 'open');
}

/** Open [data-modal-stack] content siblings of `el` that follow it (its
 *  stack children). */
function stackChildren(el: HTMLElement): HTMLElement[] {
  const parent = el.parentNode;
  if (!parent) return [];
  return Array.from(parent.children)
    .filter((n): n is HTMLElement => isHtmlElementNode(n) && n !== el && n.matches(STACK_SELECTOR) && (n.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING) !== 0)
    .filter(n => n.getAttribute('data-state') === 'open');
}

/* Close hand-off dim: the live Radix overlay unmounts with the modal at close
   start, so the clone's zoom-out carries a non-interactive copy of the same
   overlay through the existing `.ui-modal-overlay-closing` CSS fade. One per
   document — a new hand-off or a reopened modal clears the previous one so two
   dims never stack. */
interface ClosingDim {
  el: HTMLElement;
  cancel: () => void;
}
const closingDims = new WeakMap<Document, ClosingDim>();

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
  /** Fit the card inside the shared visible frame (roadmap 452): clamp height
     to `readFrame().usable` even while the iOS keyboard is up, keep the body
     scrollable with a reachable footer, and let the whole card scroll when
     header + footer alone cannot fit. Defaults to legacy behaviour. */
  fit?: 'visible-if-needed';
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
  fit,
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
  const floatingEngine = useFloatingEngineMode();
  const nextFloating = floatingEngine === 'next';
  const currentDocument = useCurrentDocument();
  const floating = useModalFloating(nextFloating, open, currentDocument);
  const nextViewport = floating.viewport;
  /* Next engine: remembered unfocused viewport held while a keyboard session
     owns the modal, so stale/shrunk visualViewport values cannot leak into
     base CSS once the keyboard closes. */
  const [nextKbViewport, setNextKbViewport] = useState<LocalRect | null>(null);
  /* JS-tweened keyboard frame (local px). Null = normal modal sizing. */
  const [kbFrame, setKbFrame] = useState<ModalFrame | null>(null);
  const nextViewportLayout = nextKbViewport ?? nextViewport;
  const nextPinKey = nextFloating
    ? `${nextViewportLayout.x}|${nextViewportLayout.y}|${nextViewportLayout.width}|${nextViewportLayout.height}`
    : '';
  const nextFloatingRef = useRef(nextFloating);
  nextFloatingRef.current = nextFloating;
  const floatingMeasureRef = useRef(floating.measure);
  floatingMeasureRef.current = floating.measure;
  const floatingLocalRectRef = useRef(floating.localRect);
  floatingLocalRectRef.current = floating.localRect;
  const floatingLayerRef = useRef<HTMLElement | null>(floating.layer);
  if (floating.layer) floatingLayerRef.current = floating.layer;
  const contentRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  /* Proportional touch chrome from the canonical modal + touch-target tokens
     (inline styles, Tailwind can't JIT runtime classes). */
  const tokens = useCoarseTokens();
  const { modal: m, iconButton } = tokens;
  const touchTarget = tokens.menu.touchTarget;
  const headPadX = m.headerPx, headPadY = m.headerPy, headFs = m.headerFs;
  const flatFs = m.flatFs;
  const flatPadX = m.flatPx, flatTopY = m.flatPy, flatBottomY = m.flatPy, flatGap = m.flatGap;
  const closeDim = iconButton.icon, flatCloseDim = iconButton.icon;
  /* Close is an icon-only button: its real hit box uses the canonical touch
     target (24px desktop → 44px full coarse) via negative margins so the
     header band height and the glyph's visual position do not move. */
  const closeHit = touchTarget;
  const standardCloseMarginY = -(closeHit - Math.round(headFs * 1.42)) / 2;
  const flatCloseMarginY = -(closeHit - Math.round(flatFs * 1.42)) / 2;
  const standardCloseMarginRight = -(closeHit - closeDim) / 2;
  const flatCloseMarginRight = -(closeHit - flatCloseDim) / 2;
  const resetFs = m.resetFs, resetDim = m.resetGlyph;
  const resetPx = m.resetPx, resetPy = m.resetPy;
  const HEADER_STYLE = { padding: `${headPadY}px ${headPadX}px` };
  const HEADER_TITLE_STYLE = { fontSize: headFs };
  const FLAT_HEADER_STYLE = { padding: `${flatTopY}px ${flatPadX}px ${flatGap}px ${flatPadX}px` };
  const FLAT_TITLE_STYLE = { fontSize: flatFs };
  const FLAT_BODY_STYLE = { padding: `0 ${flatPadX}px ${flatGap}px` };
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
  const restoreTargetRef = useRef<ModalFocusSession | null>(null);
  const wasOpenRef = useRef(false);
  const [dragPos, setDragPos] = useState<{ left: number; top: number } | null>(null);
  const dragPosRef = useRef<{ left: number; top: number } | null>(dragPos);
  dragPosRef.current = dragPos;
  const dragRef = useRef<{ startX: number; startY: number; posX: number; posY: number; active?: boolean; scaleX?: number; scaleY?: number } | null>(null);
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
  /* Next engine: visualViewport.scale tracking. A pinch zoom shrinks
     visualViewport.height just like a keyboard, so it must not latch the
     keyboard freeze — zoom transitions always re-centre the visible frame. */
  const lastVisualScaleRef = useRef(1);
  const lastSettledScaleRef = useRef(1);
  const prevSettledViewportRef = useRef<LocalRect | null>(null);
  const clearNextKbRef = useRef<() => void>(() => {});
  const nextKbViewportRef = useRef<LocalRect | null>(nextKbViewport);
  nextKbViewportRef.current = nextKbViewport;
  const kbFrameRef = useRef<ModalFrame | null>(kbFrame);
  kbFrameRef.current = kbFrame;
  const kbRevealTargetRef = useRef<HTMLElement | null>(null);
  const initRef = useRef(false);
  const [morphing, setMorphing] = useState(false);
  const animToken = useRef(0);
  const closingRef = useRef(false);
  /* Mirrored closing state drives pointer-events on the overlay/content
     while a close handoff is in flight. */
  const [closing, setClosing] = useState(false);
  const morphRef = useRef(morph);
  morphRef.current = morph;
  /* Set when doClose already animated the close (X/Esc/outside/touch) — the
     unmount clone must not double-play. */
  const exitedRef = useRef(false);
  /* Cancel handle for the close hand-off clone + dim spawned by doClose. */
  const closeHandoffCancelRef = useRef<(() => void) | null>(null);
  /* Latest overlay box/positioning so the close hand-off dim matches the live
     overlay in both engines (Next: layer-local viewport; legacy: fixed). */
  const overlayStyleRef = useRef<React.CSSProperties>({ touchAction: 'manipulation' });
  /* Backdrop touch gesture: remember where the finger landed so only a TAP
     (not a swipe) dismisses; a swipe also vetoes Radix's deferred outside
     click for the same gesture. */
  const backdropTouchRef = useRef<{ x: number; y: number } | null>(null);
  const backdropSwipedRef = useRef(false);
  /* Imperative mirror of `morphing` for the ResizeObserver callback (refs are
     read outside React renders). */
  const anyAnimRef = useRef(false);
  /* Entrance focus timing: Radix early autofocus is suppressed while the
     scale transform sits on the dialog; endAnim focuses the intended target
     with preventScroll once the transform is cleared. An editable field that
     takes focus during the entrance finishes the entrance immediately so the
     focused caret never sits on a scaled ancestor. */
  const openFocusPendingRef = useRef(false);
  const focusOpenTarget = () => {
    const content = contentRef.current;
    if (!content || !content.isConnected) return;
    const autofocus = content.querySelector<HTMLElement>('[autofocus]');
    const editable = content.querySelector<HTMLElement>(
      'textarea:not(:disabled), [contenteditable="true"]:not([contenteditable="false"]), '
      + 'input:not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"])'
      + ':not([type="reset"]):not([type="file"]):not([type="image"]):not([type="range"])'
      + ':not([type="color"]):not([type="hidden"]):not(:disabled)',
    );
    const focusable = content.querySelector<HTMLElement>(
      'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), '
      + 'textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]',
    );
    const target = [autofocus, editable, focusable].find((el): el is HTMLElement => !!el && el.isConnected && isUsableFocusTarget(el));
    try {
      (target ?? content).focus({ preventScroll: true });
    } catch {
      try { (target ?? content).focus(); } catch { /* detached in the meantime */ }
    }
  };
  const beginAnim = () => { anyAnimRef.current = true; setMorphing(true); };
  const endAnim = () => {
    anyAnimRef.current = false;
    setMorphing(false);
    if (openFocusPendingRef.current) {
      openFocusPendingRef.current = false;
      const doc = contentRef.current?.ownerDocument;
      const active = doc?.activeElement as HTMLElement | null;
      const content = contentRef.current;
      const alreadyOwned = !!active && (
        (active !== content && !!content?.contains(active))
        || !!active.closest?.('[role="menu"], [data-radix-popper-content-wrapper]')
      );
      if (!alreadyOwned) focusOpenTarget();
    }
  };

  useEffect(() => {
    if (!open) {
      setDragPos(null); initRef.current = false; draggedRef.current = false;
      openFocusPendingRef.current = false;
      kbRevealTargetRef.current = null;
      setKbFrame(null);
      anyAnimRef.current = false;
      setMorphing(false);
      closingRef.current = false;
      setClosing(false);
      if (nextFloatingRef.current) {
        nextKbViewportRef.current = null;
        setNextKbViewport(null);
      }
    } else {
      exitedRef.current = false;
      closingRef.current = false;
      setClosing(false);
    }
  }, [open]);

  /* Save the document scroll before the modal stack opens and restore the
     exact position once the last modal closes (all focus calls use
     preventScroll, so nothing legitimately changes document scroll). */
  useLayoutEffect(() => {
    if (!open) return undefined;
    const doc = currentDocument ?? currentWindowRef.current?.document ?? null;
    if (!doc) return undefined;
    return lockDocumentScroll(doc);
  }, [open, currentDocument]);

  /* Next engine: keep body-portaled menus/tooltips above the modal layer
     while the modal is open (restores the layer's high z-index on close). */
  useEffect(() => {
    if (!nextFloating || !open || !floating.layer) return undefined;
    return retainModalLayerStacking(floating.layer);
  }, [nextFloating, open, floating.layer]);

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
        restoreTargetRef.current = captureModalFocus(doc, contentRef.current);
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
    restoreModalFocus(target, el);
  }, []);

  useLayoutEffect(() => {
    if (!open || initRef.current || !contentReady || !contentRef.current) return;
    if (nextFloating) {
      /* Next engine: centre inside the measured visible viewport in the
         floating layer's local CSS px (probe-based, so CSS zoom and
         pinch/pan panes cancel through geometry). */
      const el = contentRef.current;
      const space = floatingMeasureRef.current();
      if (!space || space.viewport.width <= 0 || space.viewport.height <= 0) return;
      const local = floatingLocalRectRef.current(el);
      if (!local) return;
      initRef.current = true;
      const vp = space.viewport;
      const left = Math.max(vp.x + MAX_EDGE, Math.min(vp.x + (vp.width - local.width) / 2, vp.x + vp.width - local.width - MAX_EDGE));
      const top = Math.max(vp.y + MAX_EDGE, Math.min(vp.y + (vp.height - local.height) / 2, vp.y + vp.height - local.height - MAX_EDGE));
      /* Commit the position on the node before the enter-morph effect in the
         same commit measures it; React then owns it through dragPos. */
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      setDragPos({ left, top });
      return;
    }
    /* Legacy mode stays byte-for-byte its old geometry at 100%, but if the
       modal opens while already pinch-zoomed, centre it in the measured fixed
       containing block so the zoom-out/pan transitions start from the right
       local position. */
    if (isZoomScale(currentDocument?.defaultView?.visualViewport?.scale ?? 1)) {
      const el = contentRef.current;
      const fixed = measureFixedLocalViewport(el.ownerDocument);
      if (fixed) {
        initRef.current = true;
        const local = layerLocalRect(el, fixed);
        const pos = centeredModalPosition(fixed.viewport, local, MAX_EDGE);
        el.style.left = `${pos.left}px`;
        el.style.top = `${pos.top}px`;
        setDragPos(pos);
        return;
      }
    }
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
  }, [open, contentReady, nextPinKey]);

  /* Next engine: when the measured visible viewport settles after a pinch
     zoom (including the trailing visualViewport settle frame), re-centre the
     un-dragged modal onto the final local frame. The rAF vv handler above can
     run on an intermediate frame; this layout effect reacts to the settled
     viewport state so zoom-out can never leave the modal at the zoomed
     position. Non-zoom viewport changes keep the existing keyboard/resize
     rules. */
  useLayoutEffect(() => {
    if (!nextFloating) return;
    const scaleNow = currentDocument?.defaultView?.visualViewport?.scale ?? 1;
    if (!open || !contentReady || !initRef.current || !nextEffectiveViewport) {
      prevSettledViewportRef.current = null;
      lastSettledScaleRef.current = scaleNow;
      return;
    }
    const vp = nextEffectiveViewport;
    const prevVp = prevSettledViewportRef.current;
    const prevScale = lastSettledScaleRef.current;
    prevSettledViewportRef.current = { x: vp.x, y: vp.y, width: vp.width, height: vp.height };
    lastSettledScaleRef.current = scaleNow;
    if (!prevVp) return;
    if (!shouldRecenterOnModalViewportChange(prevVp, vp, prevScale, scaleNow)) return;
    if (closingRef.current || dragRef.current || !contentRef.current) return;
    const local = floatingLocalRectRef.current(contentRef.current);
    if (!local) return;
    if (draggedRef.current) {
      const clamped = clampedModalPosition(vp, local, local.x, local.y, MAX_EDGE);
      if (Math.abs(clamped.left - local.x) > 0.5 || Math.abs(clamped.top - local.y) > 0.5) {
        setDragPos(clamped);
      }
      return;
    }
    if (kbActiveRef.current && Math.abs(scaleNow - prevScale) <= 0.001) return;
    const centered = centeredModalPosition(vp, local, MAX_EDGE);
    if (Math.abs(centered.left - local.x) > 0.5 || Math.abs(centered.top - local.y) > 0.5) {
      setDragPos(centered);
    }
  }, [nextFloating, open, contentReady, nextPinKey]);

  /* Enter animation: stacked modals grow out of the box beneath them; the
     first modal of a stack (or any standalone modal) zooms in from 94%.
     Runs pre-paint; the transform composes with the centering translate
     classes (measured rects are box-accurate regardless). */
  useLayoutEffect(() => {
    if (!open || !contentReady || !morph || reduceMotion() || !contentRef.current) return;
    if (nextFloating && dragPos === null) return;
    const el = contentRef.current;
    const parents = stackParents(el);
    const parent = parents[parents.length - 1];
    /* Both engines: Radix autofocus is deferred until endAnim clears the
       transform; an editable field focused before then finishes the entrance
       immediately without making the dialog inert (taps must still reach its
       buttons). */
    openFocusPendingRef.current = true;
    beginAnim();
    if (parent) {
      if (nextFloating) {
        const from = floatingLocalRectRef.current(parent);
        if (from) playLayerRectMorph(animToken, el, from, floatingMeasureRef.current, endAnim);
        else endAnim();
      } else {
        playRectMorph(animToken, el, parent.getBoundingClientRect(), endAnim);
      }
    } else {
      zoomIn(animToken, el, endAnim, nextFloating ? el.ownerDocument.defaultView : null);
    }
  }, [open, contentReady, nextFloating ? (dragPos === null ? 'pending' : 'ready') : '']);

  /* Spawn the pointer-transparent visual clone that plays the zoom-out while
     the live Radix modal is free to unmount, together with the non-interactive
     dim copy that fades out through the existing closing CSS for the clone's
     whole lifetime. The clone is a11y-hidden and stripped of stack/radix
     attributes so it never intercepts pointers or participates in stack CSS.
     Returns a cancel handle for a rejected close (removes clone + dim, drops
     the extra scroller lock and stacking hold). */
  const spawnCloseClone = useCallback((el: HTMLElement) => {
    const doc = el.ownerDocument;
    closingDims.get(doc)?.cancel();
    const clone = el.cloneNode(true) as HTMLElement;
    clone.removeAttribute('data-modal-stack');
    clone.removeAttribute('data-state');
    clone.removeAttribute('role');
    clone.removeAttribute('data-aria-hidden');
    clone.removeAttribute('tabindex');
    clone.removeAttribute('id');
    clone.removeAttribute('autofocus');
    for (const node of Array.from(clone.querySelectorAll('[id], [autofocus]'))) {
      node.removeAttribute('id');
      node.removeAttribute('autofocus');
    }
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('inert', '');
    clone.style.pointerEvents = 'none';
    const dim = doc.createElement('div');
    dim.className = 'ui-modal-overlay fixed inset-0 z-[9999]';
    dim.setAttribute('aria-hidden', 'true');
    Object.assign(dim.style, overlayStyleRef.current, { pointerEvents: 'none' });
    /* Keep the root scroller locked for the clone's whole zoom-out: the live
       modal releases its own lock as soon as onClose unmounts it. */
    const releaseScroll = lockDocumentScroll(doc);
    const token = { current: 0 };
    let cleaned = false;
    let releaseStack: (() => void) | null = null;
    let cancel = () => {};
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      if (clone.isConnected) clone.remove();
      if (dim.isConnected) dim.remove();
      releaseStack?.();
      releaseStack = null;
      releaseScroll();
      if (closingDims.get(doc)?.el === dim) closingDims.delete(doc);
      if (closeHandoffCancelRef.current === cancel) closeHandoffCancelRef.current = null;
    };
    cancel = () => {
      token.current += 1;
      cleanup();
    };
    closingDims.set(doc, { el: dim, cancel });
    const nextFloating = nextFloatingRef.current;
    let container: HTMLElement;
    if (nextFloating) {
      const layer = floatingLayerRef.current && floatingLayerRef.current.ownerDocument === doc
        ? floatingLayerRef.current
        : getFloatingLayer(doc);
      clone.style.position = 'absolute';
      releaseStack = retainModalLayerStacking(layer);
      container = layer;
    } else {
      container = doc.body;
    }
    container.appendChild(dim);
    container.appendChild(clone);
    /* cloneNode drops the live scroll offsets of nested scrollers (the modal
       body, lists): copy them onto the (now laid out) clone before it paints. */
    const liveNodes = [el, ...Array.from(el.querySelectorAll('*'))];
    const cloneNodes = [clone, ...Array.from(clone.querySelectorAll('*'))];
    const count = Math.min(liveNodes.length, cloneNodes.length);
    for (let i = 0; i < count; i += 1) {
      const src = liveNodes[i] as HTMLElement;
      const dst = cloneNodes[i] as HTMLElement;
      if (typeof src.scrollTop !== 'number') continue;
      if (src.scrollTop !== 0) dst.scrollTop = src.scrollTop;
      if (src.scrollLeft !== 0) dst.scrollLeft = src.scrollLeft;
    }
    /* Commit the opaque `.ui-modal-overlay` paint, then flip the existing
       closing class so the CSS transition fades it with the clone. */
    void dim.offsetWidth;
    dim.classList.add('ui-modal-overlay-closing');
    if (nextFloating) {
      const layer = container;
      const measureRect = (target: HTMLElement): LocalRect => localRectInLayer(target, layer);
      zoomOut(token, clone, cleanup, measureRect, doc.defaultView);
    } else {
      zoomOut(token, clone, cleanup);
    }
    return cancel;
  }, []);

  /* Close: the Modal owns its dismissal paths (X, Esc, outside-click, overlay
     touch). Standalone modals hand the zoom-out to a pointer-transparent
     clone and call onClose immediately, releasing Radix's focus/scroll/
     pointer locks right away so a rapid reopen tap is never swallowed or
     unmounted by a stale delayed onClose. Stacked children skip the self-zoom
     (the survivor's morph-back is the close effect). */
  const doClose = useCallback(() => {
    if (!closable || closingRef.current) return;
    const el = contentRef.current;
    const stacked = !!el && stackParents(el).length > 0;
    if (!el || !morph || reduceMotion() || stacked) { onClose(); return; }
    closingRef.current = true;
    setClosing(true);
    exitedRef.current = true;
    beginAnim();
    closeHandoffCancelRef.current = spawnCloseClone(el);
    onClose();
  }, [morph, onClose, closable, spawnCloseClone]);

  /* Unmount-driven / open-flip closes (action buttons — Save/Confirm/select
     call the caller's onClose directly, or an ALWAYS-MOUNTED Modal (the
     DialogProvider pattern) just flips `open`). In both cases the component
     doesn't play doClose, so clone the content box and zoom it out. Stacked
     children skip (the survivor's morph-back is the close effect);
     doClose-animated paths skip (exitedRef). */
  const cloneClose = useCallback(() => {
    const el = contentRef.current;
    if (!el || exitedRef.current) return null;
    if (!morphRef.current || reduceMotion() || stackParents(el).length > 0) return null;
    exitedRef.current = true;
    return spawnCloseClone(el);
  }, [spawnCloseClone]);

  /* StrictMode replays mount effects (cleanup → setup synchronously before
     paint). A hand-off spawned by that simulated unmount must not survive as
     a ghost zoom-out clone/dim: the replay cancels it and clears the exit
     flag so a REAL close later still hands off. */
  const unmountHandoffRef = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    const replayCancel = unmountHandoffRef.current;
    if (replayCancel) {
      unmountHandoffRef.current = null;
      replayCancel();
      exitedRef.current = false;
    }
    return () => {
      const cancel = cloneClose();
      unmountHandoffRef.current = cancel;
    };
  }, [cloneClose]);

  /* A modal opening during another modal's close hand-off takes over the dim
     (the live overlay is the one dim now): drop the fading copy before paint
     so two dims never stack. */
  useLayoutEffect(() => {
    if (!open) return;
    const doc = contentRef.current?.ownerDocument ?? currentDocument;
    if (!doc) return;
    const closingDim = closingDims.get(doc);
    if (closingDim?.el.isConnected) closingDim.el.remove();
  }, [open, contentReady, currentDocument]);

  /* If a caller's onClose decides NOT to close (a guard/confirmation), the
     live modal must not stay click-through after the close handoff. Once the
     parent had its chance to apply the close (next frame), cancel the clone +
     dim and release the guard when the content is still mounted. */
  useEffect(() => {
    if (!closing) return undefined;
    const win = contentRef.current?.ownerDocument.defaultView ?? (typeof window !== 'undefined' ? window : null);
    if (!win) return undefined;
    const id = win.requestAnimationFrame(() => {
      if (!closingRef.current || !contentRef.current?.isConnected) return;
      closeHandoffCancelRef.current?.();
      closeHandoffCancelRef.current = null;
      closingRef.current = false;
      exitedRef.current = false;
      setClosing(false);
    });
    return () => win.cancelAnimationFrame(id);
  }, [closing]);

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
    let lastChildRect: DOMRect | LocalRect | null = null;
    let hadOpenChild = false;
    const poll = () => {
      raf = 0;
      const children = stackChildren(el);
      if (children.length > 0) {
        /* A new child is stacking — release any fade-recovery override so the
           CSS `:has` stack fade can hide this modal again (roadmap 71). */
        el.style.opacity = '';
        el.style.pointerEvents = '';
        const lastChild = children[children.length - 1];
        lastChildRect = nextFloating
          ? (floatingLocalRectRef.current(lastChild) ?? lastChild.getBoundingClientRect())
          : lastChild.getBoundingClientRect();
        hadOpenChild = true;
        raf = requestAnimationFrame(poll);
      } else if (hadOpenChild) {
        hadOpenChild = false;
        if (lastChildRect && !reduceMotion()) {
          beginAnim();
          if (nextFloating) {
            playLayerRectMorph(animToken, el, lastChildRect as LocalRect, floatingMeasureRef.current, endAnim);
          } else {
            playRectMorph(animToken, el, lastChildRect as DOMRect, endAnim);
          }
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
  }, [open, contentReady, nextFloating]);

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
    const measureHeight = () => {
      if (nextFloating) {
        const local = floatingLocalRectRef.current(el);
        if (local) return Math.round(local.height);
      }
      return Math.round(el.getBoundingClientRect().height);
    };
    let lastH = measureHeight();
    let seen = false;
    const ro = new ResizeObserver(() => {
      if (!el.isConnected) return; // closing/unmounting — never animate
      if (!nextFloating && isZoomScale(el.ownerDocument.defaultView?.visualViewport?.scale ?? 1)) return;
      const h = measureHeight();
      if (!seen) { seen = true; lastH = h; return; }
      if (Math.abs(h - lastH) < 1) return;
      if (dragRef.current || closingRef.current || stackChildren(el).length > 0) { lastH = h; return; }
      if (anyAnimRef.current) return; // mid-morph: don't re-anchor; the finishing fire re-animates
      if (kbFrameRef.current || (!nextFloating && kbActiveRef.current) || (nextFloating && nextKbViewportRef.current)) {
        /* Keyboard-driven resize: never start the 220ms height/top CSS
           transition (no geometry transition around a focused caret). */
        lastH = h;
        return;
      }
      const from = lastH;
      lastH = h;
      if (nextFloating) {
        const space = floatingMeasureRef.current();
        const local = floatingLocalRectRef.current(el);
        if (!space || !local) return;
        const vp = space.viewport;
        const centerLock = !draggedRef.current && !kbActiveRef.current;
        const topPin = centerLock ? vp.y + (vp.height - from) / 2 : local.y;
        const topEnd = centerLock ? vp.y + (vp.height - h) / 2 : local.y;
        beginAnim();
        el.style.transition = 'none';
        el.style.height = `${from}px`;
        if (centerLock) el.style.top = `${topPin}px`;
        if (bodyRef.current) bodyRef.current.style.overflow = 'hidden';
        void el.getBoundingClientRect(); // commit the pin before paint
        const ownWin = el.ownerDocument.defaultView ?? window;
        const requestFrame = (cb: FrameRequestCallback): number => {
          if (typeof ownWin.requestAnimationFrame === 'function') return ownWin.requestAnimationFrame(cb);
          return ownWin.setTimeout(() => cb(Date.now()), 16) as unknown as number;
        };
        requestFrame(() => {
          requestFrame(() => {
            if (el.style.height !== `${from}px`) return;
            el.style.transition = `height ${MORPH_MS}ms ${MORPH_EASE}${centerLock ? `, top ${MORPH_MS}ms ${MORPH_EASE}` : ''}`;
            el.style.height = `${h}px`;
            if (centerLock) el.style.top = `${topEnd}px`;
            ownWin.setTimeout(() => {
              if (el.style.height !== `${h}px`) return;
              el.style.transition = '';
              el.style.height = '';
              if (bodyRef.current) bodyRef.current.style.overflow = '';
              if (centerLock) setDragPos({ left: local.x, top: topEnd });
              endAnim();
            }, MORPH_MS + 60);
          });
        });
        return;
      }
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
  }, [contentReady, nextFloating]);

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
      if (kbFrameRef.current || (nextFloating && nextKbViewportRef.current)) return;
      if (stackChildren(el).length > 0) return;
      if (!nextFloating && isZoomScale(el.ownerDocument.defaultView?.visualViewport?.scale ?? 1)) return;
      if (nextFloating) {
        const space = floatingMeasureRef.current();
        const local = floatingLocalRectRef.current(el);
        if (!space || !local) return;
        const vp = space.viewport;
        const top = Math.max(vp.y + MAX_EDGE, Math.min(local.y, vp.y + vp.height - local.height - MAX_EDGE));
        const left = Math.max(vp.x + MAX_EDGE, Math.min(local.x, vp.x + vp.width - local.width - MAX_EDGE));
        if (Math.abs(top - local.y) > 0.5 || Math.abs(left - local.x) > 0.5) {
          setDragPos({ left, top });
        }
        return;
      }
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
  }, [contentReady, morph, nextFloating]);

  // NOTE: the Radix dialog stays modal (default) — portaled overlays shown
  // above it (e.g. DurationKeypad) set their own pointer-events: auto.

  const captureRect = useCallback((): { left: number; top: number; width: number; height: number } | null => {
    const el = contentRef.current;
    if (!el) return null;
    if (nextFloating) {
      const local = floatingLocalRectRef.current(el);
      return local
        ? { left: local.x, top: local.y, width: local.width, height: local.height }
        : null;
    }
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }, [nextFloating]);

  const clampPos = useCallback((left: number, top: number) => {
    if (nextFloating) {
      const space = floatingMeasureRef.current();
      const r = captureRect();
      if (!space) return { left, top };
      const vp = space.viewport;
      const w = r ? r.width : Math.min(Math.max(0, vp.width - MAX_EDGE * 2), 576);
      const h = r ? r.height : Math.min(Math.max(0, vp.height - MAX_EDGE * 2), 400);
      return {
        left: Math.max(vp.x + MAX_EDGE, Math.min(left, vp.x + vp.width - w - MAX_EDGE)),
        top: Math.max(vp.y + MAX_EDGE, Math.min(top, vp.y + vp.height - h - MAX_EDGE)),
      };
    }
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
  }, [captureRect, nextFloating]);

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
    lastVisualScaleRef.current = win.visualViewport?.scale ?? 1;
    /* rAF-coalesce the vv resize/scroll burst (keyboard animation, Safari's
       pan-to-reveal-input): handle at most once per frame. */
    let raf = 0;
    let zoomSettleTimers: number[] = [];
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
      const vvScaleNow = win?.visualViewport?.scale ?? 1;
      const zoomedNow = isZoomScale(vvScaleNow);
      const zoomScaleChanged = Math.abs(vvScaleNow - lastVisualScaleRef.current) > 0.001;
      const visualShrank = !zoomedNow && vbNow.height < ih - KEYBOARD_GAP;
      const layoutShrank = !zoomedNow
        && ih < lastLayoutRef.current.h - KEYBOARD_GAP
        && iw === lastLayoutRef.current.w;
      if (nextFloating) {
        if (zoomedNow || zoomScaleChanged) {
          kbActiveRef.current = false;
          if (kbClearTimerRef.current) { clearTimeout(kbClearTimerRef.current); kbClearTimerRef.current = 0; }
          clearNextKbRef.current();
        }
      } else {
        if (zoomedNow || zoomScaleChanged) {
          /* Pinch/magnify is not a software keyboard: clear any latched
             keyboard freeze so the zoom-out settles to the new visible frame. */
          kbActiveRef.current = false;
          if (kbClearTimerRef.current) { clearTimeout(kbClearTimerRef.current); kbClearTimerRef.current = 0; }
        } else if (visualShrank || layoutShrank) {
          kbActiveRef.current = true;
          if (kbClearTimerRef.current) { clearTimeout(kbClearTimerRef.current); kbClearTimerRef.current = 0; }
        } else if (!kbClearTimerRef.current) {
          kbClearTimerRef.current = win?.setTimeout(() => {
            kbActiveRef.current = false;
            kbClearTimerRef.current = 0;
          }, 600) ?? 0;
        }
      }
      if (!nextFloating && (zoomedNow || zoomScaleChanged)) {
        /* Legacy fixed-mode zoom: re-read the fixed containing block after
           the pinch burst settles (same local geometry as next mode, without
           touching normal-zoom legacy behaviour). */
        for (const id of zoomSettleTimers) win?.clearTimeout(id);
        zoomSettleTimers = VIEWPORT_SETTLE_READS_MS.map(ms => win?.setTimeout(() => {
          if (closingRef.current || dragRef.current) return;
          const el = contentRef.current;
          if (!el) return;
          const fixed = measureFixedLocalViewport(el.ownerDocument);
          if (!fixed) return;
          const local = layerLocalRect(el, fixed);
          const pos = draggedRef.current
            ? clampedModalPosition(fixed.viewport, local, local.x, local.y, MAX_EDGE)
            : centeredModalPosition(fixed.viewport, local, MAX_EDGE);
          if (draggedRef.current || Math.abs(pos.left - local.x) > 0.5 || Math.abs(pos.top - local.y) > 0.5) {
            setDragPos(pos);
          }
        }, ms) ?? 0);
      }
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = contentRef.current;
        if (!el) return;
        const scaleAtFrame = win?.visualViewport?.scale ?? 1;
        const zoomingFrame = Math.abs(scaleAtFrame - lastVisualScaleRef.current) > 0.001
          || isZoomScale(scaleAtFrame);
        lastVisualScaleRef.current = scaleAtFrame;
        if (zoomingFrame) {
          if (nextFloating) {
            const space = floatingMeasureRef.current();
            const local = floatingLocalRectRef.current(el);
            if (!space || !local) return;
            setDragPos(draggedRef.current
              ? clampPos(local.x, local.y)
              : centeredModalPosition(space.viewport, local, MAX_EDGE));
          } else {
            const fixed = measureFixedLocalViewport(el.ownerDocument);
            if (fixed) {
              const local = layerLocalRect(el, fixed);
              const pos = draggedRef.current
                ? clampedModalPosition(fixed.viewport, local, local.x, local.y, MAX_EDGE)
                : centeredModalPosition(fixed.viewport, local, MAX_EDGE);
              if (draggedRef.current || Math.abs(pos.left - local.x) > 0.5 || Math.abs(pos.top - local.y) > 0.5) {
                setDragPos(pos);
              }
            }
          }
          return;
        }
        if (nextFloating) {
          if (nextKbViewportRef.current) return;
          const space = floatingMeasureRef.current();
          const local = floatingLocalRectRef.current(el);
          if (!space || !local) return;
          const vp = space.viewport;
          const vbBox = viewportBox(win);
          const ihNow = win?.innerHeight ?? 0;
          const kbNow = vbBox.height < ihNow - KEYBOARD_GAP
            || (ihNow < lastLayoutRef.current.h - KEYBOARD_GAP && win?.innerWidth === lastLayoutRef.current.w);
          lastLayoutRef.current = { w: win?.innerWidth ?? 0, h: ihNow };
          const fits = local.y >= vp.y + MAX_EDGE
            && local.y + local.height <= vp.y + vp.height - MAX_EDGE
            && local.x >= vp.x + MAX_EDGE
            && local.x + local.width <= vp.x + vp.width - MAX_EDGE;
          const reposition = () => {
            setDragPos({
              left: Math.max(vp.x + MAX_EDGE, Math.min(vp.x + (vp.width - local.width) / 2, vp.x + vp.width - local.width - MAX_EDGE)),
              top: Math.max(vp.y + MAX_EDGE, Math.min(vp.y + (vp.height - local.height) / 2, vp.y + vp.height - local.height - MAX_EDGE)),
            });
          };
          if (kbNow && !IS_COARSE) {
            if (draggedRef.current) { if (!fits) setDragPos(clampPos(local.x, local.y)); return; }
            if (fits) return;
            reposition();
            return;
          }
          if (kbActiveRef.current) return;
          if (draggedRef.current) { if (!fits) setDragPos(clampPos(local.x, local.y)); return; }
          if (fits) return;
          reposition();
          return;
        }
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
          /* Hold the base viewport position while the keyboard is up (the
             keyboard simply covers the bottom; body/field scrolls). Chasing
             partial visualViewport frames here caused abrupt jumps; hovering
             at the base frame is the same behaviour touch already had. */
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
        if (nextFloating) {
          if (nextKbViewportRef.current) return;
          const space = floatingMeasureRef.current();
          const local = floatingLocalRectRef.current(el);
          if (!space || !local) return;
          const vp = space.viewport;
          if (draggedRef.current) { setDragPos(clampedModalPosition(vp, local, local.x, local.y, MAX_EDGE)); return; }
          setDragPos(centeredModalPosition(vp, local, MAX_EDGE));
          return;
        }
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
      for (const id of zoomSettleTimers) win?.clearTimeout(id);
      if (kbClearTimerRef.current) clearTimeout(kbClearTimerRef.current);
    };
  }, [open, clampPos]);

  const revealFocusedInModal = useCallback(() => {
    const content = contentRef.current;
    const body = bodyRef.current;
    const target = kbRevealTargetRef.current;
    if (!content || !body || !target || !content.contains(target) || !body.contains(target)) return;
    const space = nextFloatingRef.current
      ? floatingMeasureRef.current()
      : measureFixedLocalViewport(content.ownerDocument);
    if (!space) return;
    const vp = space.viewport;
    const bodyRect = layerLocalRect(body, space);
    const targetRect = layerLocalRect(target, space);
    const visibleTop = Math.max(bodyRect.y, vp.y) + REVEAL_MARGIN;
    const visibleBottom = Math.min(bodyRect.y + bodyRect.height, vp.y + vp.height) - REVEAL_MARGIN;
    if (visibleBottom <= visibleTop) return;
    let delta = 0;
    if (targetRect.y < visibleTop) {
      delta = targetRect.y - visibleTop;
    } else if (targetRect.y + targetRect.height > visibleBottom) {
      const desiredTop = Math.max(visibleTop, visibleBottom - targetRect.height);
      delta = targetRect.y - desiredTop;
    }
    if (Math.abs(delta) < 0.5) return;
    const maxScroll = Math.max(0, body.scrollHeight - body.clientHeight);
    const nextScroll = Math.max(0, Math.min(maxScroll, body.scrollTop + delta));
    if (Math.abs(nextScroll - body.scrollTop) >= 0.5) body.scrollTop = nextScroll;
  }, []);

  /* Keyboard frame controller (both engines): measured visible viewport →
     fitted frame; JS rAF tween (no geometry CSS transition); smooth close
     back to the remembered base frame; single reveal after frame layout. */
  useEffect(() => {
    if (!open) return undefined;
    const doc = currentDocument;
    const win = doc?.defaultView;
    if (!doc || !win) return undefined;
    const vv = win.visualViewport;

    let tweenRaf = 0;
    let revealRaf = 0;
    let settleTimers: number[] = [];
    let burstStart = 0;
    let dismissCheck = 0;
    let tweenFrom: ModalFrame | null = null;
    let tweenTo: ModalFrame | null = null;
    let tweenMode: 'keyboard' | 'base' = 'keyboard';
    let tweenStart = 0;
    let displayed: ModalFrame | null = kbFrameRef.current;
    let session: ModalKeyboardBase | null = null;
    let unfocused: LocalRect | null = null;
    let dismissing = false;

    const requestFrame = (cb: FrameRequestCallback): number => {
      if (typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(cb);
      return win.setTimeout(() => cb(Date.now()), 16) as unknown as number;
    };
    const cancelFrame = (id: number) => {
      if (typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(id);
      else win.clearTimeout(id);
    };
    const nowMs = () => (typeof win.performance?.now === 'function' ? win.performance.now() : Date.now());
    const prefersReduced = () => typeof win.matchMedia === 'function'
      && win.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const editableInside = () => {
      const active = doc.activeElement;
      return !!(active && contentRef.current?.contains(active) && isEditableElementTarget(active));
    };
    const measureSpace = () => (
      nextFloatingRef.current
        ? floatingMeasureRef.current()
        : (contentRef.current ? measureFixedLocalViewport(contentRef.current.ownerDocument) : null)
    );
    const localFrameOf = (el: Element, space: NonNullable<ReturnType<typeof measureSpace>>): ModalFrame => {
      if (!isHtmlElementNode(el)) return localRectToModalFrame(layerLocalRect(el, space));
      const r = el.getBoundingClientRect();
      const cs = el.ownerDocument.defaultView?.getComputedStyle(el) ?? getComputedStyle(el);
      /* LAYOUT box, not the painted one: an editable focus that lands mid
         entrance (e.g. a prompt's delayed autofocus) latches the keyboard
         session while the zoom-in transform is still scaling the content. */
      const box = untransformModalBox(
        { left: r.left, top: r.top, width: r.width, height: r.height },
        { transform: cs.transform, transformOrigin: cs.transformOrigin },
      );
      const local = clientRectToLocal(box, space.origin, space.scale);
      return { left: local.x, top: local.y, width: local.width, height: local.height };
    };
    unfocused = measureSpace()?.viewport ?? null;
    const clearSettle = () => {
      for (const id of settleTimers) win.clearTimeout(id);
      settleTimers = [];
      burstStart = 0;
    };
    const clearReveal = () => {
      if (revealRaf) {
        cancelFrame(revealRaf);
        revealRaf = 0;
      }
    };
    const stopTween = () => {
      if (tweenRaf) {
        cancelFrame(tweenRaf);
        tweenRaf = 0;
      }
    };
    const scheduleReveal = () => {
      if (revealRaf) return;
      revealRaf = requestFrame(() => {
        revealRaf = 0;
        revealFocusedInModal();
      });
    };
    const finishBaseFrame = (frame: ModalFrame) => {
      displayed = null;
      setKbFrame(null);
      setDragPos({ left: frame.left, top: frame.top });
      if (nextFloatingRef.current && unfocused) {
        nextKbViewportRef.current = unfocused;
        setNextKbViewport(unfocused);
      }
      if (!editableInside()) {
        session = null;
        kbRevealTargetRef.current = null;
      }
      const body = bodyRef.current;
      if (body) {
        const maxScroll = Math.max(0, body.scrollHeight - body.clientHeight);
        if (body.scrollTop > maxScroll) body.scrollTop = maxScroll;
      }
    };
    const tweenFrame = (target: ModalFrame, mode: 'keyboard' | 'base') => {
      if (mode === 'base' && !kbFrameRef.current && !displayed) return;
      if (tweenTo && tweenMode === mode && sameModalFrame(tweenTo, target)) return;
      if (tweenRaf && tweenMode === mode) {
        /* Retarget the in-flight tween without restarting its curve. */
        tweenTo = target;
        return;
      }
      const current = displayed ?? (() => {
        const content = contentRef.current;
        const space = measureSpace();
        return content && space ? localFrameOf(content, space) : null;
      })();
      if (!current) return;
      if (mode === 'keyboard' && sameModalFrame(current, target) && !kbFrameRef.current && !tweenRaf) return;
      if (mode === 'base' && sameModalFrame(current, target)) {
        stopTween();
        tweenFrom = null;
        tweenTo = null;
        finishBaseFrame(target);
        return;
      }
      if (prefersReduced()) {
        stopTween();
        tweenFrom = null;
        tweenTo = null;
        if (mode === 'base') {
          finishBaseFrame(target);
        } else {
          displayed = target;
          setKbFrame(target);
        }
        return;
      }
      tweenFrom = current;
      tweenTo = target;
      tweenMode = mode;
      tweenStart = nowMs();
      const tick = (timestamp: number) => {
        tweenRaf = 0;
        if (!tweenFrom || !tweenTo) return;
        const elapsed = timestamp - tweenStart;
        const t = Math.max(0, Math.min(1, elapsed / KEYBOARD_FRAME_TWEEN_MS));
        const frame = interpolateModalFrame(tweenFrom, tweenTo, t);
        if (t >= 1) {
          const targetFrame = tweenTo;
          const targetMode = tweenMode;
          tweenFrom = null;
          tweenTo = null;
          if (targetMode === 'base') {
            finishBaseFrame(targetFrame);
          } else {
            displayed = targetFrame;
            setKbFrame(targetFrame);
          }
          return;
        }
        displayed = frame;
        setKbFrame(frame);
        tweenRaf = requestFrame(tick);
      };
      tweenRaf = requestFrame(tick);
    };
    const retargetKeyboard = () => {
      if (!session || dismissing) return;
      const space = measureSpace();
      if (!space) return;
      const vp = space.viewport;
      const cover = Math.max(0, session.viewport.y + session.viewport.height - (vp.y + vp.height));
      const shrink = Math.max(0, session.viewport.height - vp.height);
      if (Math.max(cover, shrink) <= KEYBOARD_SHRINK_THRESHOLD) {
        tweenFrame(baseModalFrame(session, MAX_EDGE), 'base');
        return;
      }
      const target = keyboardModalFrame(session, vp, MAX_EDGE);
      tweenFrame(target, 'keyboard');
    };
    const closeKeyboard = () => {
      if (!session) return;
      dismissing = true;
      tweenFrame(baseModalFrame(session, MAX_EDGE), 'base');
    };
    const scheduleSettleReads = () => {
      if (burstStart) return;
      burstStart = Date.now();
      settleTimers = VIEWPORT_SETTLE_READS_MS.map(ms => win.setTimeout(() => {
        if (doc.visibilityState === 'hidden' || !session) return;
        retargetKeyboard();
        if (ms === VIEWPORT_SETTLE_READS_MS[VIEWPORT_SETTLE_READS_MS.length - 1]) {
          burstStart = 0;
          settleTimers = [];
        }
      }, ms));
    };
    const scheduleDismissCheck = () => {
      if (dismissCheck) cancelFrame(dismissCheck);
      dismissCheck = requestFrame(() => {
        dismissCheck = 0;
        if (editableInside()) return;
        closeKeyboard();
      });
    };
    const onFocusIn = (e: FocusEvent) => {
      if (doc.visibilityState === 'hidden') return;
      const content = contentRef.current;
      const target = e.target;
      if (!content || !isEditableElementTarget(target) || !content.contains(target)) return;
      if (dismissCheck) {
        cancelFrame(dismissCheck);
        dismissCheck = 0;
      }
      dismissing = false;
      const space = measureSpace();
      if (!space) return;
      /* The session records the pre-keyboard (base) frame. Create it on the
         first editable focus, and refresh it while no keyboard frame is
         active: an entrance autofocus latches it before the user drags or
         resizes the window, so a later real keyboard open must start from
         the modal's CURRENT base frame (dragged or not). */
      if (!session || (!displayed && !tweenRaf && !dismissing)) {
        const viewport = unfocused ?? space.viewport;
        const rect = localFrameOf(content, space);
        /* Use the modal's canonical base position (the CSS left/top we set)
           as the base frame: re-measuring the painted rect through the fixed
           probe space after a fractional visual-viewport pan (iOS keyboard)
           reads 0.5px off and drifts the base on every keyboard cycle. */
        const basePos = dragPosRef.current;
        session = {
          viewport: { x: viewport.x, y: viewport.y, width: viewport.width, height: viewport.height },
          left: basePos ? basePos.left : rect.left,
          top: basePos ? basePos.top : rect.top,
          width: rect.width,
          height: rect.height,
          dragged: draggedRef.current,
        };
        unfocused = session.viewport;
        if (nextFloatingRef.current) {
          const latched = nextKbViewportRef.current;
          if (!latched
            || latched.x !== session.viewport.x || latched.y !== session.viewport.y
            || latched.width !== session.viewport.width || latched.height !== session.viewport.height) {
            nextKbViewportRef.current = session.viewport;
            setNextKbViewport(session.viewport);
          }
        }
      }
      kbRevealTargetRef.current = target;
      retargetKeyboard();
      if (kbFrameRef.current) revealFocusedInModal();
      scheduleReveal();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (doc.visibilityState === 'hidden') return;
      const content = contentRef.current;
      if (!content || !isEditableElementTarget(e.target) || !content.contains(e.target)) return;
      const related = e.relatedTarget;
      if (related && isEditableElementTarget(related) && content.contains(related)) return;
      scheduleDismissCheck();
    };
    const onViewportChange = () => {
      if (doc.visibilityState === 'hidden' || !session) return;
      if (dismissing) return;
      retargetKeyboard();
      scheduleSettleReads();
    };
    const onRealViewport = () => {
      if (doc.visibilityState === 'hidden') return;
      if (session && !dismissing) {
        retargetKeyboard();
        return;
      }
      if (kbFrameRef.current) return;
      const space = measureSpace();
      unfocused = space?.viewport ?? null;
      if (nextFloatingRef.current) {
        nextKbViewportRef.current = null;
        setNextKbViewport(null);
      }
    };
    const onVisibility = () => {
      if (doc.visibilityState === 'hidden') return;
      onRealViewport();
    };

    clearNextKbRef.current = () => {
      stopTween();
      clearSettle();
      clearReveal();
      if (dismissCheck) cancelFrame(dismissCheck);
      dismissCheck = 0;
      session = null;
      dismissing = false;
      displayed = null;
      kbRevealTargetRef.current = null;
      setKbFrame(null);
      nextKbViewportRef.current = null;
      setNextKbViewport(null);
      unfocused = null;
    };

    vv?.addEventListener('resize', onViewportChange);
    vv?.addEventListener('scroll', onViewportChange);
    win.addEventListener('resize', onRealViewport);
    win.addEventListener('orientationchange', onRealViewport);
    win.addEventListener('pageshow', onRealViewport);
    doc.addEventListener('visibilitychange', onVisibility);
    doc.addEventListener('focusin', onFocusIn, true);
    doc.addEventListener('focusout', onFocusOut, true);

    return () => {
      vv?.removeEventListener('resize', onViewportChange);
      vv?.removeEventListener('scroll', onViewportChange);
      win.removeEventListener('resize', onRealViewport);
      win.removeEventListener('orientationchange', onRealViewport);
      win.removeEventListener('pageshow', onRealViewport);
      doc.removeEventListener('visibilitychange', onVisibility);
      doc.removeEventListener('focusin', onFocusIn, true);
      doc.removeEventListener('focusout', onFocusOut, true);
      stopTween();
      clearSettle();
      clearReveal();
      if (dismissCheck) cancelFrame(dismissCheck);
      clearNextKbRef.current = () => {};
    };
  }, [open, currentDocument, revealFocusedInModal]);

  useLayoutEffect(() => {
    if (!open) return;
    if (kbFrame) {
      revealFocusedInModal();
      return;
    }
    const body = bodyRef.current;
    if (body) {
      const maxScroll = Math.max(0, body.scrollHeight - body.clientHeight);
      if (body.scrollTop > maxScroll) body.scrollTop = maxScroll;
    }
  }, [open, kbFrame, revealFocusedInModal]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const r = captureRect(); if (!r) return;
    /* Record the gesture only — no drag, no position change, no `dragged`
       mark until the pointer actually travels (a title TAP keeps the base
       frame centered and untouched). */
    if (nextFloating) {
      const space = floatingMeasureRef.current();
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        posX: r.left,
        posY: r.top,
        active: false,
        scaleX: space?.scale.x ?? 1,
        scaleY: space?.scale.y ?? 1,
      };
    } else {
      dragRef.current = { startX: e.clientX, startY: e.clientY, posX: r.left, posY: r.top, active: false };
    }
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [captureRect, nextFloating]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    if (!d.active) {
      if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) <= HEADER_DRAG_SLOP) return;
      d.active = true;
      draggedRef.current = true;
    }
    e.preventDefault();
    if (nextFloating) {
      const sx = d.scaleX ?? 1;
      const sy = d.scaleY ?? 1;
      setDragPos(clampPos(d.posX + (e.clientX - d.startX) / sx, d.posY + (e.clientY - d.startY) / sy));
      return;
    }
    setDragPos(clampPos(d.posX + e.clientX - d.startX, d.posY + e.clientY - d.startY));
  }, [clampPos, nextFloating]);

  const onPointerUp = useCallback(() => { dragRef.current = null; }, []);

  const isDragging = dragRef.current !== null;

  /* Double-click / double-tap the HEADER to re-centre the modal (e.g. after
     dragging it off-centre, or the keyboard nudged it). Time-windowed clicks
     (300ms) so it works for mouse AND touch (iOS doesn't reliably fire
     dblclick). Resets the dragged flag so future content-height changes
     re-centre again. */
  const recenter = useCallback(() => {
    draggedRef.current = false;
    if (nextFloating) {
      const space = floatingMeasureRef.current();
      const el = contentRef.current;
      if (!space) return;
      const local = el ? floatingLocalRectRef.current(el) : null;
      const w = local?.width ?? 0;
      const h = local?.height ?? 0;
      const vp = space.viewport;
      setDragPos({
        left: Math.max(vp.x + MAX_EDGE, Math.min(vp.x + (vp.width - w) / 2, vp.x + vp.width - w - MAX_EDGE)),
        top: Math.max(vp.y + MAX_EDGE, Math.min(vp.y + (vp.height - h) / 2, vp.y + vp.height - h - MAX_EDGE)),
      });
      return;
    }
    const win = currentWindowRef.current ?? null;
    const vb = viewportBox(win);
    const vw = win?.innerWidth ?? 0;
    const el = contentRef.current;
    const r = el ? el.getBoundingClientRect() : { width: 0, height: 0 };
    setDragPos({
      left: Math.max(MAX_EDGE, Math.min((vw - r.width) / 2, vw - r.width - MAX_EDGE)),
      top: Math.max(vb.top + MAX_EDGE, Math.min(vb.top + (vb.height - r.height) / 2, vb.bottom - r.height - MAX_EDGE)),
    });
  }, [nextFloating]);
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
  const nextEffectiveViewport = nextFloating
    ? (nextViewportLayout.width > 0 && nextViewportLayout.height > 0
        ? nextViewportLayout
        : (floating.measure()?.viewport ?? nextViewportLayout))
    : null;

  const posClasses = nextFloating
    ? ''
    : (hasExplicit ? '' : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2');
  const sizeClasses = `${width ? `${width} w-full` : 'max-w-xl w-full'}`;

  /* Visible-frame fit (RM-452): track the shared usable box even while the
     iOS keyboard is up, so tall modals cap their height and keep the body
     scrollable/actions reachable instead of growing under the keyboard. */
  const [fitMaxH, setFitMaxH] = useState<number | null>(null);
  useEffect(() => {
    if (!open || fit !== 'visible-if-needed') {
      setFitMaxH(null);
      return undefined;
    }
    if (nextFloating) return undefined;
    const win = currentWindowRef.current ?? null;
    if (!win) return undefined;
    return observeFrame(win, frame => {
      setFitMaxH(prev => {
        const next = Math.max(0, Math.floor(frame.usable.height - MAX_EDGE * 2));
        return prev === next ? prev : next;
      });
    });
  }, [open, fit, nextFloating]);

  /* Height stays clamped to the LAYOUT viewport only (100vh — never shrunk by
     the on-screen keyboard, which resizes the visual viewport). With the
     keyboard up the modal keeps its natural size; the covered bottom simply
     sits under it and the body scrolls — squishing the box to the visual
     viewport makes tall modals unusably short. `fit="visible-if-needed"`
     opts into the shared visible-frame cap instead. */
  const fitMode = fit === 'visible-if-needed';
  const fitCap = fitMode
    ? (nextFloating
        ? Math.max(0, Math.floor((nextEffectiveViewport?.height ?? 0) - MAX_EDGE * 2))
        : (fitMaxH ?? (() => {
            const win = currentWindowRef.current ?? null;
            return win ? Math.max(0, Math.floor(readFrame(win).usable.height - MAX_EDGE * 2)) : 0;
          })()))
    : null;
  const keyboardFrameStyle: React.CSSProperties | null = kbFrame
    ? {
        left: kbFrame.left,
        top: kbFrame.top,
        width: `${kbFrame.width}px`,
        height: `${kbFrame.height}px`,
        maxHeight: `${kbFrame.height}px`,
      }
    : null;
  const combinedStyle: React.CSSProperties = nextFloating
    ? {
        position: 'absolute',
        ...(keyboardFrameStyle ?? {
          ...(hasExplicit ? { left: dragPos!.left, top: dragPos!.top } : {}),
          width: `${Math.max(0, (nextEffectiveViewport?.width ?? 0) - MAX_EDGE * 2)}px`,
          maxHeight: `${fitCap ?? Math.max(0, Math.floor((nextEffectiveViewport?.height ?? 0) - MAX_EDGE * 2))}px`,
        }),
        ...(fitMode ? { overflowY: 'auto' as const } : {}),
      }
    : (keyboardFrameStyle ?? {
        ...(hasExplicit ? { left: dragPos!.left, top: dragPos!.top } : {}),
        width: `min(100%, calc(100dvw - ${MAX_EDGE * 2}px))`,
        /* Hold the same max-height through keyboard transitions (no abrupt
           inline clamp toggle / content height jump); fit opt-ins still cap
           to the shared usable frame. */
        ...(fitMode
          ? { maxHeight: `${fitCap}px`, overflowY: 'auto' as const }
          : { maxHeight: `calc(100dvh - ${MAX_EDGE * 2}px)` }),
      });
  const bodyStyle: React.CSSProperties | undefined = kbFrame
    ? { ...(flat ? FLAT_BODY_STYLE : {}), scrollPaddingBottom: `${REVEAL_MARGIN}px`, overscrollBehavior: 'contain' }
    : (flat ? FLAT_BODY_STYLE : undefined);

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
  const handleContentFocusCapture = useCallback((event: React.FocusEvent<HTMLDivElement>) => {
    /* An editable field taking focus during the entrance finish the entrance
       immediately: the caret never sits on a scaled ancestor and the field
       keeps focus (blurring here would fight FocusScope/auto-open fields).
       Non-editable controls respond without touching the animation. */
    if (!openFocusPendingRef.current) return;
    if (!isEditableElementTarget(event.target)) return;
    const el = contentRef.current;
    animToken.current += 1;
    if (el) {
      el.style.transition = '';
      el.style.transform = '';
      el.style.transformOrigin = '';
    }
    openFocusPendingRef.current = false;
    anyAnimRef.current = false;
    setMorphing(false);
  }, []);

  const handleOpenAutoFocus = useCallback((event: Event) => {
    if (!morph || reduceMotion()) return;
    /* Radix early autofocus is deferred until endAnim clears the entrance
       transform; focus is restored explicitly with preventScroll. */
    event.preventDefault();
  }, [morph]);

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== 'Enter' || e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement;
    const footer = footerRef.current;
    const chromeFocused =
      !!t.closest('[data-modal-close]') ||
      (!!footer && footer.contains(t) && !!t.closest('button, a, [role="button"]'));
    if (!chromeFocused && t.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]')) return;
    const activeDocument = nextFloating ? (contentRef.current?.ownerDocument ?? document) : document;
    if (activeDocument.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]')) return;
    if (!footer) return;
    const marked = Array.from(footer.querySelectorAll<HTMLButtonElement>('button[data-modal-confirm]'));
    const buttons = marked.length > 0 ? marked : Array.from(footer.querySelectorAll<HTMLButtonElement>('button'));
    const confirm = buttons[buttons.length - 1];
    if (!confirm || confirm.disabled) return;
    e.preventDefault();
    confirm.click();
  }, [nextFloating]);

  const portalContainer = nextFloating ? (floating.layer ?? undefined) : (portalTarget ?? undefined);
  const overlayStyle: React.CSSProperties = nextFloating
    ? {
        touchAction: 'manipulation',
        position: 'absolute',
        left: nextEffectiveViewport?.x ?? 0,
        top: nextEffectiveViewport?.y ?? 0,
        width: nextEffectiveViewport?.width ?? 0,
        height: nextEffectiveViewport?.height ?? 0,
        right: 'auto',
        bottom: 'auto',
      }
    : { touchAction: 'manipulation' };
  overlayStyleRef.current = overlayStyle;

  return (
    <ResolvedThemeProvider theme={resolved}>
      <RadixDialog.Root open={open} onOpenChange={(o) => { if (!o) doClose(); }}>
      <RadixDialog.Portal container={portalContainer}>
        {open && (
          <div
            data-state="open"
            className={`ui-modal-overlay fixed inset-0 z-[9999]${closing ? ' ui-modal-overlay-closing' : ''}`}
            style={{ ...overlayStyle, pointerEvents: closing ? 'none' : 'auto' }}
            onTouchStart={(e) => {
              backdropSwipedRef.current = false;
              const touch = e.touches.length === 1 ? e.touches[0] : null;
              backdropTouchRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchCancel={() => {
              backdropTouchRef.current = null;
            }}
            onTouchEnd={(e) => {
              const start = backdropTouchRef.current;
              backdropTouchRef.current = null;
              const touch = e.changedTouches[0];
              if (start && touch && Math.hypot(touch.clientX - start.x, touch.clientY - start.y) > BACKDROP_TAP_SLOP) {
                backdropSwipedRef.current = true;
                return;
              }
              if (closingRef.current) return;
              const touchDocument = nextFloating ? (currentDocument ?? document) : document;
              if (touchDocument.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]')) return;
              e.preventDefault();
              if (dismissOnBackdrop) doClose();
            }}
          />
        )}
        <RadixDialog.Content
          ref={setContentRef}
          aria-modal="true"
          onFocusCapture={handleContentFocusCapture}
          onOpenAutoFocus={handleOpenAutoFocus}
          onCloseAutoFocus={handleCloseAutoFocus}
          onKeyDown={onKeyDown}
          onInteractOutside={(e) => {
            if (!dismissOnBackdrop) { e.preventDefault(); return; }
            /* A backdrop swipe never dismisses — even when the browser still
               synthesises the deferred outside click Radix listens for. */
            if (backdropSwipedRef.current) {
              backdropSwipedRef.current = false;
              e.preventDefault();
            }
          }}
          data-modal-stack
          data-fit={fitMode ? 'visible-if-needed' : undefined}
          data-mode={theme}
          data-accent={accent}
          data-surface={surface}
          className={`ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${posClasses} ${sizeClasses}`}
          style={{ touchAction: 'manipulation', colorScheme: theme, ...(closing ? { pointerEvents: 'none' as const } : {}), ...(Object.keys(combinedStyle).length > 0 ? combinedStyle : {}) }}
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
              {icon && (
                <span
                  className="text-[color:var(--ui-modal-icon)] shrink-0 inline-flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                  style={{ width: iconButton.icon, height: iconButton.icon }}
                >
                  {icon}
                </span>
              )}
              <RadixDialog.Title style={HEADER_TITLE_STYLE} className="font-bold text-[color:var(--ui-modal-title)] truncate">
                {title}
              </RadixDialog.Title>
            </div>
            <div className="flex items-center gap-2">
              {onReset && (
                <button onClick={onReset} style={RESET_STYLE} className="ui-focus-fill cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] focus-visible:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] focus-visible:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0">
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

          <div ref={bodyRef} data-testid="modal-body" style={bodyStyle} className="overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]">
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
  const { modal: m } = useCoarseTokens();
  const footerPadX = m.footerPx, footerPadY = m.footerPy;
  return (
    <div className="flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]" style={{ padding: `${footerPadY}px ${footerPadX}px` }}>
      {children}
    </div>
  );
}
