"use client";

/** A rect in CSS pixels. Layer-local for placement; client for measurement. */
export interface LocalRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface VisualViewportLike {
  offsetLeft: number;
  offsetTop: number;
  width: number;
  height: number;
  scale: number;
}

export interface VisibleViewportInput {
  vv: VisualViewportLike | null;
  innerWidth: number;
  innerHeight: number;
  /** Client position of a `position:fixed;left:0;top:0` 0x0 probe. */
  fixedOrigin: { x: number; y: number };
  /** Client size of a `position:fixed;inset:0` hidden probe. */
  fixedInsetSize: { width: number; height: number };
}

export interface FloatingSpace {
  layer: HTMLElement;
  origin: { x: number; y: number };
  scale: { x: number; y: number };
  /** Visible visual viewport in layer-local CSS pixels. */
  viewport: LocalRect;
}

export type ClientRectLike =
  | { left: number; top: number; width: number; height: number }
  | LocalRect;

const PROBE_SIZE = 100;
const EPSILON = 1;
const PROBE_STYLE =
  'position:absolute;left:0;top:0;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;';

function approximately(a: number, b: number): boolean {
  return Math.abs(a - b) <= EPSILON;
}

/**
 * Pure viewport-model truth table. `getBoundingClientRect` coordinates are
 * client coordinates; this maps them to the visible visual viewport in client
 * coordinates without user-agent sniffing.
 */
export function visibleViewportClientRect(input: VisibleViewportInput): LocalRect {
  const { vv, innerWidth, innerHeight, fixedOrigin, fixedInsetSize } = input;
  if (!vv) {
    return { x: 0, y: 0, width: innerWidth, height: innerHeight };
  }

  const hasOffset = vv.offsetLeft !== 0 || vv.offsetTop !== 0;
  if (
    hasOffset
    && approximately(fixedOrigin.x, -vv.offsetLeft)
    && approximately(fixedOrigin.y, -vv.offsetTop)
  ) {
    // WebKit main model: BCR is visual-relative, fixed is layout-relative.
    return { x: 0, y: 0, width: vv.width, height: vv.height };
  }

  const zoomedOrPanned = vv.scale > 1 || hasOffset;
  if (
    zoomedOrPanned
    && approximately(fixedInsetSize.width, vv.width)
    && approximately(fixedInsetSize.height, vv.height)
  ) {
    // New Safari live zoom: fixed follows the visual viewport.
    return { x: 0, y: 0, width: vv.width, height: vv.height };
  }

  // Chromium/Firefox layout coordinates, zero-offset WebKit and quirk domains.
  return { x: vv.offsetLeft, y: vv.offsetTop, width: vv.width, height: vv.height };
}

function safeScale(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 1;
}

/** Translate a client-coordinate rect into a layer's local CSS-pixel rect. */
export function clientRectToLocal(
  rect: ClientRectLike,
  origin: { x: number; y: number },
  scale: { x: number; y: number },
): LocalRect {
  const left = 'left' in rect ? rect.left : rect.x;
  const top = 'top' in rect ? rect.top : rect.y;
  const sx = safeScale(scale.x);
  const sy = safeScale(scale.y);
  return {
    x: (left - origin.x) / sx,
    y: (top - origin.y) / sy,
    width: rect.width / sx,
    height: rect.height / sy,
  };
}

function appendProbe(
  doc: Document,
  host: Element,
  styles: string,
  name: string,
): HTMLElement {
  const probe = doc.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.setAttribute('data-floating-probe', name);
  probe.style.cssText = `${PROBE_STYLE}${styles}`;
  host.appendChild(probe);
  return probe;
}

function rectOf(el: Element): DOMRect {
  return el.getBoundingClientRect();
}

function visualViewportOf(win: Window | null): VisualViewportLike | null {
  const vv = win?.visualViewport;
  if (!vv) return null;
  return {
    offsetLeft: vv.offsetLeft,
    offsetTop: vv.offsetTop,
    width: vv.width,
    height: vv.height,
    scale: vv.scale,
  };
}

/**
 * Measure a floating layer's local CSS space plus the visible viewport in that
 * space. Probes are appended and removed synchronously and never left in the
 * DOM.
 */
export function measureFloatingSpace(layer: HTMLElement): FloatingSpace {
  const doc = layer.ownerDocument;
  const win = doc?.defaultView ?? null;
  const fallbackViewport: LocalRect = {
    x: 0,
    y: 0,
    width: win?.innerWidth ?? 0,
    height: win?.innerHeight ?? 0,
  };
  const host = doc?.body ?? doc?.documentElement ?? null;
  if (!doc || !host) {
    return { layer, origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, viewport: fallbackViewport };
  }

  const probes: HTMLElement[] = [];
  try {
    const fixedOriginProbe = appendProbe(
      doc,
      host,
      'position:fixed;left:0;top:0;width:0;height:0;',
      'fixed-origin',
    );
    probes.push(fixedOriginProbe);
    const fixedInsetProbe = appendProbe(
      doc,
      host,
      'position:fixed;left:0;top:0;right:0;bottom:0;width:auto;height:auto;',
      'fixed-inset',
    );
    probes.push(fixedInsetProbe);

    let origin = { x: 0, y: 0 };
    let scale = { x: 1, y: 1 };
    if (layer.isConnected) {
      const layerProbe = appendProbe(
        doc,
        layer,
        `position:absolute;left:0;top:0;width:${PROBE_SIZE}px;height:${PROBE_SIZE}px;`,
        'layer-scale',
      );
      probes.push(layerProbe);
      const layerRect = rectOf(layerProbe);
      origin = { x: layerRect.left, y: layerRect.top };
      scale = {
        x: safeScale(layerRect.width / PROBE_SIZE),
        y: safeScale(layerRect.height / PROBE_SIZE),
      };
    }

    const fixedOriginRect = rectOf(fixedOriginProbe);
    const fixedInsetRect = rectOf(fixedInsetProbe);
    const clientViewport = visibleViewportClientRect({
      vv: visualViewportOf(win),
      innerWidth: win?.innerWidth ?? 0,
      innerHeight: win?.innerHeight ?? 0,
      fixedOrigin: { x: fixedOriginRect.left, y: fixedOriginRect.top },
      fixedInsetSize: { width: fixedInsetRect.width, height: fixedInsetRect.height },
    });
    const viewport = clientRectToLocal(
      { left: clientViewport.x, top: clientViewport.y, width: clientViewport.width, height: clientViewport.height },
      origin,
      scale,
    );
    return { layer, origin, scale, viewport };
  } catch {
    return { layer, origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, viewport: fallbackViewport };
  } finally {
    for (const probe of probes) {
      if (probe.parentNode) probe.parentNode.removeChild(probe);
    }
  }
}
