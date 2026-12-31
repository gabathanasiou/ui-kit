"use client";

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { getFloatingLayer } from './floating/layer';
import { observeFloatingViewport } from './floating/observe';
import {
  clientRectToLocal,
  measureFloatingSpace,
  visibleViewportClientRect,
  type FloatingSpace,
  type LocalRect,
} from './floating/space';
import { MORPH_EASE, MORPH_MS, rectMap } from './overlayMorph';

/* Modal support for the layer-local floating engine (FloatingEngineProvider
   mode="next" / localStorage `ui-kit:floating-engine = next`). Legacy mode
   never calls any of this: the hook stays inert and creates no layer. */

const EMPTY_VIEWPORT: LocalRect = { x: 0, y: 0, width: 0, height: 0 };

function sameViewport(a: LocalRect, b: LocalRect): boolean {
  return Math.abs(a.x - b.x) < 0.01
    && Math.abs(a.y - b.y) < 0.01
    && Math.abs(a.width - b.width) < 0.01
    && Math.abs(a.height - b.height) < 0.01;
}

export interface ModalFloating {
  enabled: boolean;
  /** Owner document's floating layer (null in legacy mode / before first open). */
  layer: HTMLElement | null;
  /** Visible visual viewport in layer-local CSS px, reactive to viewport events. */
  viewport: LocalRect;
  /** Measure the layer's current local space synchronously (probe-based). */
  measure: () => FloatingSpace | null;
  /** A connected element's layout rect converted into layer-local CSS px. */
  localRect: (el: Element) => LocalRect | null;
  /** Convert a client rect to layer-local CSS px using a fresh measurement. */
  localRectOf: (rect: { left: number; top: number; width: number; height: number }) => LocalRect | null;
}

export type LocalSpace = Pick<FloatingSpace, 'origin' | 'scale'>;

export function layerLocalRect(el: Element, space: LocalSpace): LocalRect {
  const r = el.getBoundingClientRect();
  return clientRectToLocal(
    { left: r.left, top: r.top, width: r.width, height: r.height },
    space.origin,
    space.scale,
  );
}

export function localRectInLayer(el: Element, layer: HTMLElement): LocalRect {
  return layerLocalRect(el, measureFloatingSpace(layer));
}

/** Local visible viewport + coordinate space of a fixed containing block. */
export interface FixedLocalSpace extends LocalSpace {
  viewport: LocalRect;
}

function fixedProbe(doc: Document, host: Element, styles: string): HTMLElement {
  const probe = doc.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = `position:fixed;left:0;top:0;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;${styles}`;
  host.appendChild(probe);
  return probe;
}

/**
 * Measure the visible visual viewport in the local CSS coordinates of a
 * legacy `position:fixed` modal's containing block (the body). Uses 0×0 +
 * 100×100 + inset fixed probes in that block, so WebKit pinch/pan (where
 * getBoundingClientRect is visual-relative and fixed is layout-relative),
 * live-zoom Safari and CSS zoom/popout documents all resolve through the same
 * geometry. Probes are removed synchronously.
 */
export function measureFixedLocalViewport(doc: Document, host?: Element | null): FixedLocalSpace | null {
  const win = doc.defaultView;
  const root = host ?? doc.body ?? doc.documentElement;
  if (!win || !root) return null;
  const probes: HTMLElement[] = [];
  try {
    const originProbe = fixedProbe(doc, root, 'width:0;height:0;');
    probes.push(originProbe);
    const insetProbe = fixedProbe(doc, root, 'right:0;bottom:0;width:auto;height:auto;');
    probes.push(insetProbe);
    const scaleProbe = fixedProbe(doc, root, 'width:100px;height:100px;');
    probes.push(scaleProbe);

    const originRect = originProbe.getBoundingClientRect();
    const insetRect = insetProbe.getBoundingClientRect();
    const scaleRect = scaleProbe.getBoundingClientRect();
    const vv = win.visualViewport;
    const clientViewport = visibleViewportClientRect({
      vv: vv ? {
        offsetLeft: vv.offsetLeft,
        offsetTop: vv.offsetTop,
        width: vv.width,
        height: vv.height,
        scale: vv.scale,
      } : null,
      innerWidth: win.innerWidth ?? 0,
      innerHeight: win.innerHeight ?? 0,
      fixedOrigin: { x: originRect.left, y: originRect.top },
      fixedInsetSize: { width: insetRect.width, height: insetRect.height },
    });
    const scale = {
      x: scaleRect.width > 0 && Number.isFinite(scaleRect.width / 100) ? scaleRect.width / 100 : 1,
      y: scaleRect.height > 0 && Number.isFinite(scaleRect.height / 100) ? scaleRect.height / 100 : 1,
    };
    const origin = { x: scaleRect.left, y: scaleRect.top };
    const viewport = clientRectToLocal(
      { left: clientViewport.x, top: clientViewport.y, width: clientViewport.width, height: clientViewport.height },
      origin,
      scale,
    );
    return { origin, scale, viewport };
  } catch {
    return null;
  } finally {
    for (const probe of probes) {
      if (probe.parentNode) probe.parentNode.removeChild(probe);
    }
  }
}

export function centeredModalPosition(
  viewport: LocalRect,
  rect: { width: number; height: number },
  edge = 8,
): { left: number; top: number } {
  return {
    left: Math.max(viewport.x + edge, Math.min(viewport.x + (viewport.width - rect.width) / 2, viewport.x + viewport.width - rect.width - edge)),
    top: Math.max(viewport.y + edge, Math.min(viewport.y + (viewport.height - rect.height) / 2, viewport.y + viewport.height - rect.height - edge)),
  };
}

export function clampedModalPosition(
  viewport: LocalRect,
  rect: { width: number; height: number },
  left: number,
  top: number,
  edge = 8,
): { left: number; top: number } {
  return {
    left: Math.max(viewport.x + edge, Math.min(left, viewport.x + viewport.width - rect.width - edge)),
    top: Math.max(viewport.y + edge, Math.min(top, viewport.y + viewport.height - rect.height - edge)),
  };
}

export interface ModalFrame {
  left: number;
  top: number;
  width: number;
  height: number;
}

export const KEYBOARD_FRAME_TWEEN_MS = 180;

export function easeModalFrameTween(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 0.5 - Math.cos(Math.PI * clamped) / 2;
}

export function interpolateModalFrame(from: ModalFrame, to: ModalFrame, t: number): ModalFrame {
  const k = easeModalFrameTween(t);
  return {
    left: from.left + (to.left - from.left) * k,
    top: from.top + (to.top - from.top) * k,
    width: from.width + (to.width - from.width) * k,
    height: from.height + (to.height - from.height) * k,
  };
}

export interface ModalKeyboardBase {
  viewport: LocalRect;
  left: number;
  top: number;
  width: number;
  height: number;
  dragged: boolean;
}

function clamp(value: number, min: number, max: number): number {
  if (max < min) return min;
  return Math.max(min, Math.min(value, max));
}

/** Keyboard-open frame: fit inside the measured visible viewport. Natural-size
 *  modals stay vertically centered; oversized modals fill the available height
 *  and scroll their body. */
export function keyboardModalFrame(base: ModalKeyboardBase, visible: LocalRect, edge = 8): ModalFrame {
  const width = Math.min(base.width, Math.max(0, visible.width - edge * 2));
  const height = Math.min(base.height, Math.max(0, visible.height - edge * 2));
  const pos = base.dragged
    ? clampedModalPosition(visible, { width, height }, base.left, base.top, edge)
    : centeredModalPosition(visible, { width, height }, edge);
  return { left: pos.left, top: pos.top, width, height };
}

export function sameModalFrame(a: ModalFrame, b: ModalFrame, tolerance = 0.5): boolean {
  return Math.abs(a.left - b.left) <= tolerance
    && Math.abs(a.top - b.top) <= tolerance
    && Math.abs(a.width - b.width) <= tolerance
    && Math.abs(a.height - b.height) <= tolerance;
}

/** Pre-keyboard frame restored after the keyboard closes. */
export function baseModalFrame(base: ModalKeyboardBase, edge = 8): ModalFrame {
  const centered = centeredModalPosition(base.viewport, { width: base.width, height: base.height }, edge);
  const left = base.dragged ? clamp(base.left, base.viewport.x + edge, base.viewport.x + base.viewport.width - base.width - edge) : centered.left;
  const top = base.dragged ? clamp(base.top, base.viewport.y + edge, base.viewport.y + base.viewport.height - base.height - edge) : centered.top;
  return { left, top, width: base.width, height: base.height };
}

export function localRectToModalFrame(rect: LocalRect): ModalFrame {
  return { left: rect.x, top: rect.y, width: rect.width, height: rect.height };
}

export interface ModalClientBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface ModalComputedTransform {
  transform: string;
  transformOrigin: string;
}

/** Undo the content's own CSS transform for measurement. The entrance zoom
 *  (scale 0.94 → 1, origin center) and the stack FLIP (translate + scale,
 *  origin 0 0) shrink the painted rect; a keyboard session latched while one
 *  is in flight must capture the LAYOUT box or the base frame stays scaled. */
export function untransformModalBox(rect: ModalClientBox, style: ModalComputedTransform): ModalClientBox {
  const t = style.transform;
  if (!t || t === 'none') return { ...rect };
  const m = t.match(/^matrix\(([^)]+)\)$/);
  if (!m) return { ...rect };
  const parts = m[1].split(',').map(Number);
  if (parts.length !== 6 || parts.some(n => !Number.isFinite(n))) return { ...rect };
  const [a, b, c, d, e, f] = parts;
  if (Math.abs(a) < 1e-6 || Math.abs(d) < 1e-6) return { ...rect };
  const origin = style.transformOrigin.split(' ').map(parseFloat);
  const ox = Number.isFinite(origin[0]) ? origin[0] : 0;
  const oy = Number.isFinite(origin[1]) ? origin[1] : 0;
  return {
    left: rect.left - ox * (1 - a) + c * oy - e,
    top: rect.top - oy * (1 - d) + b * ox - f,
    width: rect.width / a,
    height: rect.height / d,
  };
}

interface DocumentScrollLock {
  generation: number;
  count: number;
  scrollX: number;
  scrollY: number;
  htmlOverflow: string;
  htmlOverscrollBehavior: string;
  onTouchMove: (event: TouchEvent) => void;
  onScroll: (event: Event) => void;
}

const documentScrollLocks = new WeakMap<Document, DocumentScrollLock>();
const scrollLockGenerations = new WeakMap<Document, number>();

const TOUCH_MOVE_ALLOW_SELECTOR = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]';

function findVerticalScroller(target: EventTarget | null, doc: Document, win: Window): Element | null {
  let el = target as Element | null;
  while (el && el !== doc.body && el !== doc.documentElement) {
    const style = win.getComputedStyle(el);
    const overflowY = style.overflowY;
    const scrollable = overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay';
    if (scrollable && el.scrollHeight > el.clientHeight + 1) return el;
    el = el.parentElement;
  }
  return null;
}

/** Restore the exact saved root offset without redundant writes (redundant
    writes would re-fire scroll events and could oscillate). */
function restoreDocumentScroll(doc: Document, scroll: Pick<DocumentScrollLock, 'scrollX' | 'scrollY'>): void {
  const win = doc.defaultView;
  const el = doc.scrollingElement ?? doc.documentElement;
  if (!win || !el) return;
  if (el.scrollLeft !== scroll.scrollX) el.scrollLeft = scroll.scrollX;
  if (el.scrollTop !== scroll.scrollY) el.scrollTop = scroll.scrollY;
  if (win.scrollX !== scroll.scrollX || win.scrollY !== scroll.scrollY) {
    try {
      win.scrollTo({ left: scroll.scrollX, top: scroll.scrollY, behavior: 'instant' as ScrollBehavior });
    } catch {
      win.scrollTo(scroll.scrollX, scroll.scrollY);
    }
  }
}

/**
 * Shared per-document modal scroll lock: freezes the real document scroller
 * without moving/sticky-breaking body styles, records the exact saved scroll
 * when the modal stack goes 0 → 1, holds that position on actual document
 * scroll events, and restores it when the last modal closes. A non-passive
 * touchmove guard stops single-finger Safari background panning that did not
 * start inside a vertical scroller (pinch/range/selection text fields stay
 * allowed). Pinch zoom and visual-viewport panning are never touched.
 */
export function lockDocumentScroll(doc: Document): () => void {
  const win = doc.defaultView;
  const html = doc.documentElement;
  const scrolling = doc.scrollingElement ?? html;
  if (!win || !html || !scrolling) return () => {};

  let lock = documentScrollLocks.get(doc);
  if (!lock) {
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      const target = event.target;
      if (target instanceof Element && target.closest(TOUCH_MOVE_ALLOW_SELECTOR)) return;
      if (findVerticalScroller(target, doc, win)) return;
      event.preventDefault();
    };
    const generation = (scrollLockGenerations.get(doc) ?? 0) + 1;
    scrollLockGenerations.set(doc, generation);
    const created: DocumentScrollLock = {
      generation,
      count: 0,
      scrollX: scrolling.scrollLeft,
      scrollY: scrolling.scrollTop,
      htmlOverflow: html.style.overflow,
      htmlOverscrollBehavior: html.style.overscrollBehavior,
      onTouchMove,
      onScroll: () => {},
    };
    created.onScroll = (event: Event) => {
      /* Root only: a child scroller's scroll event must never be rewritten. */
      if (event.target !== doc && event.target !== scrolling && event.target !== html) return;
      if (documentScrollLocks.get(doc) !== created || scrollLockGenerations.get(doc) !== created.generation) return;
      /* Visual pan / pinch owns the layout↔visual relationship; leave it alone. */
      if (isZoomScale(win.visualViewport?.scale ?? 1)) return;
      restoreDocumentScroll(doc, created);
    };
    lock = created;
    documentScrollLocks.set(doc, lock);
  }
  const owned = lock;
  owned.count += 1;
  if (owned.count === 1) {
    /* Only the root scroller: setting overflow:hidden on BOTH html and body
       breaks position:sticky descendants in WebKit. */
    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    doc.addEventListener('touchmove', owned.onTouchMove, { passive: false });
    doc.addEventListener('scroll', owned.onScroll, { passive: true, capture: true });
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;
    /* A stale holder never decrements a newer owner's lock. */
    if (documentScrollLocks.get(doc) !== owned || scrollLockGenerations.get(doc) !== owned.generation) return;
    owned.count -= 1;
    if (owned.count > 0) return;
    documentScrollLocks.delete(doc);
    doc.removeEventListener('touchmove', owned.onTouchMove);
    doc.removeEventListener('scroll', owned.onScroll, true);
    html.style.overflow = owned.htmlOverflow;
    html.style.overscrollBehavior = owned.htmlOverscrollBehavior;
    const restore = () => {
      /* A new lock owns the scroll now (or the document was reopened and
         closed since): never let this stale restore overwrite it. */
      if (documentScrollLocks.has(doc) || scrollLockGenerations.get(doc) !== owned.generation) return;
      restoreDocumentScroll(doc, owned);
    };
    restore();
    win.queueMicrotask(restore);
  };
}

export function clientRectInLayer(
  rect: { left: number; top: number; width: number; height: number },
  space: FloatingSpace,
): LocalRect {
  return clientRectToLocal(rect, space.origin, space.scale);
}

export function isZoomScale(scale: number): boolean {
  return Number.isFinite(scale) && Math.abs(scale - 1) > 0.01;
}

/**
 * Whether a settled visible-viewport update came from a pinch/magnifier zoom
 * (or pan while zoomed) and must re-centre an un-dragged modal even if the
 * old position still happens to fit. Plain keyboard/resize viewport changes
 * (scale stays 1) keep the existing keyboard rules. This is the zoom-out
 * regression guard: 1.25 -> 1 is a zoom transition even though it shrinks
 * nothing.
 */
export function shouldRecenterOnModalViewportChange(
  prevViewport: LocalRect | null,
  nextViewport: LocalRect,
  prevScale: number,
  nextScale: number,
): boolean {
  if (!prevViewport) return false;
  const viewportChanged = Math.abs(nextViewport.x - prevViewport.x) > 0.01
    || Math.abs(nextViewport.y - prevViewport.y) > 0.01
    || Math.abs(nextViewport.width - prevViewport.width) > 0.01
    || Math.abs(nextViewport.height - prevViewport.height) > 0.01;
  const scaleChanged = Math.abs(nextScale - prevScale) > 0.001;
  if (!viewportChanged && !scaleChanged) return false;
  return scaleChanged || isZoomScale(nextScale) || isZoomScale(prevScale);
}

/**
 * Reactive layer + visible-viewport state for the Modal shell. Does nothing in
 * legacy mode (no floating layer is created, no listeners run), so the legacy
 * DOM stays byte-for-byte the same.
 */
export function useModalFloating(
  enabled: boolean,
  open: boolean,
  doc: Document | null,
): ModalFloating {
  const layerRef = useRef<HTMLElement | null>(null);
  let layer: HTMLElement | null = null;
  if (enabled && doc && (open || layerRef.current)) {
    layer = getFloatingLayer(doc);
    layerRef.current = layer;
  }

  const [viewport, setViewport] = useState<LocalRect>(EMPTY_VIEWPORT);
  const activeLayer = enabled && open && layer ? layer : null;
  const activeRef = useRef<HTMLElement | null>(null);
  /* First render after opening (or after the owner document changes): measure
     synchronously before commit so the very first painted frame is already
     positioned in local coordinates. A render-phase state adjustment keeps
     the initial render free of a zero-size flash. */
  if (activeLayer && activeRef.current !== activeLayer) {
    activeRef.current = activeLayer;
    const measured = measureFloatingSpace(activeLayer).viewport;
    if (!sameViewport(viewport, measured)) setViewport(measured);
  } else if (!activeLayer) {
    activeRef.current = null;
  }

  useLayoutEffect(() => {
    if (!activeLayer) return;
    const ownerDoc = activeLayer.ownerDocument;
    const win = ownerDoc?.defaultView;
    if (!ownerDoc || !win) return;

    let raf = 0;
    let cancelled = false;
    const requestFrame = (cb: FrameRequestCallback): number => {
      if (typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(cb);
      return win.setTimeout(() => cb(Date.now()), 16) as unknown as number;
    };
    const cancelFrame = (id: number) => {
      if (typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(id);
      else win.clearTimeout(id);
    };
    const update = () => {
      raf = 0;
      if (cancelled) return;
      if (ownerDoc.visibilityState === 'hidden') return;
      const next = measureFloatingSpace(activeLayer).viewport;
      setViewport(prev => (sameViewport(prev, next) ? prev : next));
    };
    const schedule = () => {
      if (cancelled || raf) return;
      raf = requestFrame(update);
    };
    const onVisibility = () => {
      if (ownerDoc.visibilityState !== 'hidden') schedule();
    };

    update();
    const stop = observeFloatingViewport(win, ownerDoc, { onChange: schedule });
    win.addEventListener('orientationchange', schedule);
    win.addEventListener('pageshow', schedule);
    ownerDoc.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelled = true;
      if (raf) cancelFrame(raf);
      stop();
      win.removeEventListener('orientationchange', schedule);
      win.removeEventListener('pageshow', schedule);
      ownerDoc.removeEventListener('visibilitychange', onVisibility);
    };
  }, [activeLayer]);

  const measure = useCallback((): FloatingSpace | null => {
    const current = layerRef.current;
    if (!current || !current.isConnected) return null;
    return measureFloatingSpace(current);
  }, []);

  const localRect = useCallback((el: Element): LocalRect | null => {
    const space = measure();
    if (!space) return null;
    return layerLocalRect(el, space);
  }, [measure]);

  const localRectOf = useCallback((rect: { left: number; top: number; width: number; height: number }): LocalRect | null => {
    const space = measure();
    if (!space) return null;
    return clientRectInLayer(rect, space);
  }, [measure]);

  return {
    enabled,
    layer: enabled ? layerRef.current : null,
    viewport,
    measure,
    localRect,
    localRectOf,
  };
}

/**
 * Stacking compatibility while body-portaled surfaces (menus, tooltips,
 * context menus, rich-text popups) are not yet migrated into the floating
 * layer: the layer's default 2147483000 z-index would paint it above every
 * document.body portal. Lowering the layer's own stacking level to the legacy
 * modal band keeps those portals above the modal (z 10001 / 99999) exactly as
 * they were above legacy z-10000 modals. Restores the layer's style when the
 * last holding modal closes.
 */
const layerStacking = new WeakMap<HTMLElement, { count: number; originalZ: string }>();

export function retainModalLayerStacking(layer: HTMLElement): () => void {
  let entry = layerStacking.get(layer);
  if (!entry) {
    entry = { count: 0, originalZ: layer.style.zIndex };
    layerStacking.set(layer, entry);
  }
  entry.count += 1;
  if (entry.count === 1) layer.style.zIndex = '9998';

  let released = false;
  return () => {
    if (released) return;
    released = true;
    const current = layerStacking.get(layer);
    if (!current) return;
    current.count -= 1;
    if (current.count <= 0) {
      layer.style.zIndex = current.originalZ;
      layerStacking.delete(layer);
    }
  };
}

/**
 * Layer-local twin of overlayMorph.playRectMorph: the FLIP rects are measured
 * and applied in the floating layer's local CSS pixels, so the motion is
 * correct under Layer scale (CSS zoom / transformed layer) too. Token,
 * timing, easing and cleanup mirror playRectMorph exactly.
 */
export function playLayerRectMorph(
  token: { current: number },
  el: HTMLElement,
  from: LocalRect,
  measure: () => FloatingSpace | null,
  onDone?: () => void,
): void {
  const my = ++token.current;
  const space = measure();
  const win = el.ownerDocument.defaultView
    ?? (typeof window !== 'undefined' ? window : null);
  if (!space || !win) {
    onDone?.();
    return;
  }
  const toLocal = layerLocalRect(el, space);
  const toRect = {
    left: toLocal.x,
    top: toLocal.y,
    width: toLocal.width,
    height: toLocal.height,
  };
  const fromRect = {
    left: from.x,
    top: from.y,
    width: from.width,
    height: from.height,
  };
  const requestFrame = (cb: FrameRequestCallback): number => {
    if (typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(cb);
    return win.setTimeout(() => cb(Date.now()), 16) as unknown as number;
  };

  el.style.transition = 'none';
  el.style.transform = rectMap(toRect, fromRect);
  el.style.transformOrigin = '0 0';
  void el.getBoundingClientRect(); // commit the start frame
  requestFrame(() => {
    requestFrame(() => {
      if (token.current !== my) return;
      el.style.transition = `transform ${MORPH_MS}ms ${MORPH_EASE}, opacity 180ms ease`;
      el.style.transform = 'none';
      win.setTimeout(() => {
        if (token.current !== my) return;
        el.style.transition = '';
        el.style.transform = '';
        el.style.transformOrigin = '';
        onDone?.();
      }, MORPH_MS + 80);
    });
  });
}
