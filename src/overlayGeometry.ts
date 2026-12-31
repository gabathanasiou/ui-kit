"use client";

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { observeFloatingViewport } from './floating/observe';

/** A viewport or overlay-local point in CSS pixels. */
export type OverlayPoint = { x: number; y: number };
/** Origin of an overlay's containing block in viewport coordinates. */
export type OverlayOrigin = OverlayPoint;
/** A border-box viewport rect's left/top. */
export type OverlayOriginRect = { left: number; top: number };
/** Local CSS pixel scale of an overlay layer (CSS zoom / transforms). */
export type OverlayScale = { x: number; y: number };
/** Mapping between client (viewport) pixels and an overlay layer's local CSS
 *  pixels: `client = origin + local * scale`. */
export type OverlaySpace = { origin: OverlayOrigin; scale: OverlayScale };
/** A layout-space rect used for viewport bounds (`x/y/width/height`). */
export type OverlayBox = { x: number; y: number; width: number; height: number };

/**
 * Shared raw-overlay geometry (WebKit zoom/pinch-safe, no UA sniffing).
 *
 * Raw `position: fixed` overlays are authored in client coordinates, but
 * their CSS `left`/`top` resolve against the containing block's local CSS
 * space. That space can be shifted (WebKit pinch zoom / transformed portal)
 * AND scaled (CSS `zoom` on html/body, transformed ancestors). Measure it
 * with a probe in the overlay's own parent instead of assuming `(0, 0)`/1×.
 */

/** Probe box (CSS px) used to measure an overlay space's origin and scale. */
export const OVERLAY_PROBE_SIZE = 100;

/** Padding-box origin: border-box viewport rect + the element's client border. */
export function overlayOriginFromRect(
  rect: OverlayOriginRect,
  clientLeft = 0,
  clientTop = 0,
): OverlayOrigin {
  return { x: rect.left + clientLeft, y: rect.top + clientTop };
}

/** Translate a client-space target point into overlay-local coordinates. */
export function localOverlayPoint(
  target: OverlayPoint,
  origin: OverlayOrigin,
  scale: OverlayScale = { x: 1, y: 1 },
): OverlayOrigin {
  return {
    x: (target.x - origin.x) / (scale.x || 1),
    y: (target.y - origin.y) / (scale.y || 1),
  };
}

/** Inverse of `localOverlayPoint`: local CSS coords → client coords. */
export function overlayViewportPoint(
  local: OverlayPoint,
  origin: OverlayOrigin,
  scale: OverlayScale = { x: 1, y: 1 },
): OverlayOrigin {
  return {
    x: origin.x + local.x * (scale.x || 1),
    y: origin.y + local.y * (scale.y || 1),
  };
}

/** Build an overlay space from a measured probe rect (origin + CSS scale). */
export function overlaySpaceFromRect(
  rect: OverlayOriginRect & { width: number; height: number },
  probeSize = OVERLAY_PROBE_SIZE,
  clientLeft = 0,
  clientTop = 0,
): OverlaySpace {
  const size = probeSize > 0 ? probeSize : OVERLAY_PROBE_SIZE;
  const sx = rect.width > 0 && Number.isFinite(rect.width / size) ? rect.width / size : 1;
  const sy = rect.height > 0 && Number.isFinite(rect.height / size) ? rect.height / size : 1;
  return {
    origin: overlayOriginFromRect(rect, clientLeft, clientTop),
    scale: { x: sx || 1, y: sy || 1 },
  };
}

function establishesContainingBlock(element: Element, win: Window | null): boolean {
  const style = win?.getComputedStyle?.(element);
  if (!style) return false;
  const position = style.position || 'static';
  const transform = style.transform || 'none';
  return position !== 'static'
    || transform !== 'none'
    || (!!style.filter && style.filter !== 'none')
    || (!!style.perspective && style.perspective !== 'none')
    || (!!style.contain && /paint|layout|strict|content/.test(style.contain));
}

function containingBlockOrigin(portal: Element, win: Window | null): OverlayOrigin | null {
  if (!establishesContainingBlock(portal, win)) return null;
  return overlayOriginFromRect(portal.getBoundingClientRect(), portal.clientLeft, portal.clientTop);
}

type ProbePosition = 'fixed' | 'absolute';

function probeStyle(position: ProbePosition, size: number): string {
  return `position:${position};left:0;top:0;width:${size}px;height:${size}px;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;`;
}

function appendProbe(host: Element | null | undefined, doc: Document | null, position: ProbePosition, size: number): HTMLElement | null {
  const body = doc?.body;
  if (!doc || !body || typeof doc.createElement !== 'function') return null;
  const parent = host && host.isConnected && host !== doc.documentElement ? host : body;
  const probe = doc.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.setAttribute('data-overlay-origin-probe', '');
  probe.style.cssText = probeStyle(position, size);
  parent.appendChild(probe);
  return probe;
}

/** A per-document fixed 0×0 probe measures where CSS `left:0;top:0` actually
 *  paints in the current zoom/pan state. Appended and removed synchronously;
 *  never touches any other app DOM. */
function fixedOriginProbe(doc: Document | null): OverlayOrigin {
  const probe = appendProbe(null, doc, 'fixed', 0);
  if (!probe) return { x: 0, y: 0 };
  try {
    return overlayOriginFromRect(probe.getBoundingClientRect(), probe.clientLeft, probe.clientTop);
  } finally {
    probe.remove();
  }
}

function spaceFromProbe(doc: Document | null, host: Element | null | undefined, position: ProbePosition): OverlaySpace {
  const probe = appendProbe(host, doc, position, OVERLAY_PROBE_SIZE);
  if (!probe) return { origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } };
  try {
    return overlaySpaceFromRect(probe.getBoundingClientRect(), OVERLAY_PROBE_SIZE, probe.clientLeft, probe.clientTop);
  } finally {
    probe.remove();
  }
}

function resolveDocument(portal?: Element | null, doc?: Document | null): Document | null {
  return portal?.ownerDocument ?? doc ?? (typeof document !== 'undefined' ? document : null);
}

function readOrigin(portal?: Element | null, doc?: Document | null): OverlayOrigin {
  const targetDoc = resolveDocument(portal, doc);
  if (portal) {
    const explicit = containingBlockOrigin(portal, targetDoc?.defaultView ?? null);
    if (explicit) return explicit;
    // Static portal: probe inside it so a transformed ancestor's containing
    // block is honoured instead of the document-level fixed origin.
    return readOverlaySpace(portal, targetDoc, 'fixed').origin;
  }
  return fixedOriginProbe(targetDoc);
}

/**
 * Measure the overlay containing-block origin for `portal` (an explicit
 * positioned/fixed layer such as `#portal` or `data-glide-overlay-layer`),
 * or the fixed origin probe in that portal's owner document — so iframe and
 * popout documents measure their own window, never the opener's.
 */
export function readOverlayOrigin(portal?: Element | null): OverlayOrigin {
  return readOrigin(portal, null);
}

/** Where a `position: fixed; left:0; top:0` box actually paints in `doc`'s
 *  client coordinates (the reference frame of `getBoundingClientRect`).
 *  Called synchronously; the probe is invisible and removed in the same task. */
export function readFixedOrigin(doc?: Document | null): OverlayOrigin {
  return fixedOriginProbe(resolveDocument(null, doc));
}

/** Convenience: translate a viewport point using `readOverlayOrigin(portal)`. */
export function overlayLocalPoint(target: OverlayPoint, portal?: Element | null): OverlayOrigin {
  return localOverlayPoint(target, readOverlayOrigin(portal));
}

/**
 * Measure the local CSS space an overlay child of `host` paints in:
 * origin (where local `left:0;top:0` lands in client coordinates) and scale
 * (how many client pixels one local CSS pixel covers — CSS zoom, ancestor
 * transforms). The probe is appended INSIDE `host` so it shares the overlay's
 * containing block; it is removed synchronously.
 */
export function readOverlaySpace(
  host?: Element | null,
  doc?: Document | null,
  position: ProbePosition = 'fixed',
): OverlaySpace {
  const targetDoc = resolveDocument(host, doc);
  const parent = host && host.isConnected ? host : null;
  return spaceFromProbe(targetDoc, parent, position);
}

/**
 * True when WebKit pinch zoom reports `getBoundingClientRect` relative to the
 * VISUAL viewport (client coords = layout coords - visualViewport offset).
 * Detected from the root element's rect (html sits at -scrollX/Y in layout
 * coords, so visual-relative reports `-scrollX/Y - offsetLeft/Top`) — works
 * whether fixed layers are anchored to the layout viewport (probe `-offset`)
 * or follow the zoom (probe `0`, new macOS Safari). Only runs while an offset
 * is present, so CSS zoom / normal desktop skip it untouched.
 */
export function clientRectsAreVisualRelative(doc: Document, win: Window): boolean {
  const vv = win.visualViewport;
  if (!vv || (!vv.offsetLeft && !vv.offsetTop)) return false;
  const html = doc.documentElement;
  if (!html || typeof html.getBoundingClientRect !== 'function') return false;
  const r = html.getBoundingClientRect();
  const dx = r.left + (win.scrollX || 0);
  const dy = r.top + (win.scrollY || 0);
  return Math.abs(dx + vv.offsetLeft) <= 1 && Math.abs(dy + vv.offsetTop) <= 1;
}

/**
 * Translate a layout-space visible viewport box (`readFrame().usable`) into
 * the overlay's local CSS space. Normal desktop (0 offset), CSS zoom and
 * layout-relative client rects pass through `usable`; WebKit visual-relative
 * client rects first shift the box by `-offsetLeft/Top` into client space,
 * then map it through the overlay space (origin + scale). This keeps
 * flip/shift/size (available height, max height, width clamps) in the SAME
 * coordinate space as the anchor and the fixed panel.
 */
export function localOverlayViewportBox(
  space: OverlaySpace,
  usable: OverlayBox,
  doc: Document | null,
  win: Window | null,
): OverlayBox {
  let client = usable;
  if (doc && win && clientRectsAreVisualRelative(doc, win)) {
    const vv = win.visualViewport!;
    client = { ...usable, x: usable.x - vv.offsetLeft, y: usable.y - vv.offsetTop };
  }
  const ox = space.origin.x;
  const oy = space.origin.y;
  const sx = space.scale.x || 1;
  const sy = space.scale.y || 1;
  return {
    x: (client.x - ox) / sx,
    y: (client.y - oy) / sy,
    width: client.width / sx,
    height: client.height / sy,
  };
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function resizeObservationTargets(
  element: Element | null | undefined,
  doc: Document | null,
  win: Window | null,
): Element[] {
  const targets = new Set<Element>();
  if (element && element.isConnected) targets.add(element);
  let current = element && element.isConnected ? element.parentElement : null;
  while (current) {
    if (establishesContainingBlock(current, win)) targets.add(current);
    current = current.parentElement;
  }
  const body = doc?.body;
  const root = doc?.documentElement;
  if (body) targets.add(body);
  if (root) targets.add(root);
  return [...targets];
}

function observeResize(
  element: Element | null | undefined,
  doc: Document | null,
  win: Window | null,
  onChange: () => void,
): ResizeObserver | null {
  if (!doc) return null;
  const ResizeObserverCtor =
    (win as unknown as { ResizeObserver?: typeof ResizeObserver } | null)?.ResizeObserver
    ?? (typeof ResizeObserver !== 'undefined' ? ResizeObserver : undefined);
  if (!ResizeObserverCtor) return null;
  const targets = resizeObservationTargets(element, doc, win);
  if (targets.length === 0) return null;
  const observer = new ResizeObserverCtor(() => onChange());
  for (const target of targets) observer.observe(target);
  return observer;
}

/**
 * Reactive overlay origin: re-measures on the shared viewport observer
 * (window/visualViewport resize, scroll, visibility, trailing settles) and
 * when the portal or its containing block resizes. Returns the same object
 * when coordinates are unchanged. SSR-safe: no window/document access during
 * render and all listeners are removed on cleanup.
 */
export function useOverlayOrigin(portal?: Element | null, doc?: Document | null): OverlayOrigin {
  const [origin, setOrigin] = useState<OverlayOrigin>(() => ({ x: 0, y: 0 }));
  const latestRef = useRef(origin);
  useIsomorphicLayoutEffect(() => {
    const targetDoc = resolveDocument(portal, doc);
    const win = targetDoc?.defaultView ?? null;
    const measure = () => {
      const next = readOrigin(portal, doc);
      const prev = latestRef.current;
      if (prev.x === next.x && prev.y === next.y) return;
      latestRef.current = next;
      setOrigin(next);
    };
    measure();
    if (!targetDoc) return;
    const stopViewport = win
      ? observeFloatingViewport(win, targetDoc, { onChange: measure })
      : null;
    const observer = observeResize(portal, targetDoc, win, measure);
    return () => {
      stopViewport?.();
      observer?.disconnect();
    };
  }, [portal, doc]);
  return origin;
}

/** Reactive version of `readOverlaySpace` for layers that stay mounted while
 *  zoom/pan changes (e.g. an open ContextMenu). Uses the same shared viewport
 *  observer and containing-block resize tracking as `useOverlayOrigin`. */
export function useOverlaySpace(
  host?: Element | null,
  doc?: Document | null,
  position: ProbePosition = 'fixed',
): OverlaySpace {
  const [space, setSpace] = useState<OverlaySpace>(() => ({ origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } }));
  const latestRef = useRef(space);
  useIsomorphicLayoutEffect(() => {
    const targetDoc = resolveDocument(host, doc);
    const win = targetDoc?.defaultView ?? null;
    const measure = () => {
      const next = readOverlaySpace(host, doc, position);
      const prev = latestRef.current;
      if (prev.origin.x === next.origin.x && prev.origin.y === next.origin.y
        && prev.scale.x === next.scale.x && prev.scale.y === next.scale.y) return;
      latestRef.current = next;
      setSpace(next);
    };
    measure();
    if (!targetDoc) return;
    const stopViewport = win
      ? observeFloatingViewport(win, targetDoc, { onChange: measure })
      : null;
    const observer = observeResize(host, targetDoc, win, measure);
    return () => {
      stopViewport?.();
      observer?.disconnect();
    };
  }, [host, doc, position]);
  return space;
}
