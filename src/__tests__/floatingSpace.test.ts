// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import {
  clientRectToLocal,
  measureFloatingSpace,
  visibleViewportClientRect,
  type VisualViewportLike,
} from '../floating/space';
import { getFloatingLayer, useFloatingLayer } from '../floating/layer';
import { createLocalPlatform } from '../floating/useFloatingSurface';
import { PopoutWindowContext } from '../popout';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function vv(overrides: Partial<VisualViewportLike> = {}): VisualViewportLike {
  return { offsetLeft: 0, offsetTop: 0, width: 390, height: 844, scale: 1, ...overrides };
}

function domRect(left: number, top: number, width = 0, height = 0): DOMRect {
  return {
    left, top, width, height,
    right: left + width, bottom: top + height,
    x: left, y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

describe('visibleViewportClientRect — client-coordinate truth table', () => {
  it('Chromium/Firefox: layout coordinates use the visual viewport offsets', () => {
    expect(visibleViewportClientRect({
      vv: vv({ offsetLeft: 180, offsetTop: 40, width: 1152, height: 720, scale: 1.25 }),
      innerWidth: 1440,
      innerHeight: 900,
      fixedOrigin: { x: 0, y: 0 },
      fixedInsetSize: { width: 1440, height: 900 },
    })).toEqual({ x: 180, y: 40, width: 1152, height: 720 });
  });

  it('WebKit main model: fixed-origin probe at −offset means BCR is visual-relative', () => {
    expect(visibleViewportClientRect({
      vv: vv({ offsetLeft: 180, offsetTop: 40, width: 1152, height: 720, scale: 1.25 }),
      innerWidth: 1440,
      innerHeight: 900,
      fixedOrigin: { x: -180, y: -40 },
      fixedInsetSize: { width: 1440, height: 900 },
    })).toEqual({ x: 0, y: 0, width: 1152, height: 720 });
  });

  it('WebKit main model tolerates sub-pixel probe rounding', () => {
    expect(visibleViewportClientRect({
      vv: vv({ offsetLeft: 180, offsetTop: 40, width: 1000, height: 700, scale: 1.25 }),
      innerWidth: 1440,
      innerHeight: 900,
      fixedOrigin: { x: -180.4, y: -39.7 },
      fixedInsetSize: { width: 1440, height: 900 },
    })).toEqual({ x: 0, y: 0, width: 1000, height: 700 });
  });

  it('Safari live zoom: fixed inset probe matching vv means fixed follows the visual viewport', () => {
    const zoom = vv({ offsetLeft: 0, offsetTop: 179.41, width: 312, height: 600, scale: 1.25 });
    expect(visibleViewportClientRect({
      vv: zoom,
      innerWidth: 390,
      innerHeight: 900,
      fixedOrigin: { x: 0, y: 0 },
      fixedInsetSize: { width: 312, height: 600 },
    })).toEqual({ x: 0, y: 0, width: 312, height: 600 });

    // Offset-only pan (scale 1) with fixed inset matching vv also takes this branch.
    expect(visibleViewportClientRect({
      vv: vv({ offsetLeft: 120, offsetTop: 50, width: 300, height: 500, scale: 1 }),
      innerWidth: 390,
      innerHeight: 844,
      fixedOrigin: { x: 0, y: 0 },
      fixedInsetSize: { width: 300, height: 500 },
    })).toEqual({ x: 0, y: 0, width: 300, height: 500 });
  });

  it('WebKit main with zero offset falls through to the vv box (same visible rect)', () => {
    expect(visibleViewportClientRect({
      vv: vv({ width: 390, height: 844, scale: 1.5 }),
      innerWidth: 390,
      innerHeight: 844,
      fixedOrigin: { x: 0, y: 0 },
      fixedInsetSize: { width: 390, height: 844 },
    })).toEqual({ x: 0, y: 0, width: 390, height: 844 });
  });

  it('no visualViewport: falls back to innerWidth × innerHeight', () => {
    expect(visibleViewportClientRect({
      vv: null,
      innerWidth: 1024,
      innerHeight: 768,
      fixedOrigin: { x: -50, y: -20 },
      fixedInsetSize: { width: 1024, height: 768 },
    })).toEqual({ x: 0, y: 0, width: 1024, height: 768 });
  });

  it('visualViewport scale alone does not make layout-coordinate browsers visual-relative', () => {
    expect(visibleViewportClientRect({
      vv: vv({ offsetLeft: 30, offsetTop: 10, width: 260, height: 560, scale: 1.5 }),
      innerWidth: 390,
      innerHeight: 844,
      fixedOrigin: { x: 0, y: 0 },
      fixedInsetSize: { width: 390, height: 844 },
    })).toEqual({ x: 30, y: 10, width: 260, height: 560 });
  });
});

describe('layer-local conversion — WKWebView magnification cases', () => {
  const page = { innerWidth: 390, innerHeight: 900 };

  it('1.25x: boundary starts at local offsetTop and yields maxH 332 (not the old 152)', () => {
    const zoom = vv({ offsetLeft: 0, offsetTop: 179.41, width: 312, height: 600, scale: 1.25 });
    const visible = visibleViewportClientRect({
      vv: zoom,
      ...page,
      fixedOrigin: { x: 0, y: -179.41 },
      fixedInsetSize: { width: 390, height: 900 },
    });
    expect(visible).toEqual({ x: 0, y: 0, width: 312, height: 600 });

    // WebKit main: layer origin p = fixed origin probe (−offsetLeft, −offsetTop),
    // scale 1 (magnification lives in vv, not in the layer probe).
    const origin = { x: 0, y: -179.41 };
    const scale = { x: 1, y: 1 };
    const boundary = clientRectToLocal(
      { left: visible.x, top: visible.y, width: visible.width, height: visible.height },
      origin,
      scale,
    );
    expect(boundary).toEqual({ x: 0, y: 179.41, width: 312, height: 600 });

    const anchor = { x: 16, y: 405.4, width: 120, height: 30 };
    const gap = 4;
    const padding = 8;
    const availableHeight = boundary.y + boundary.height - (anchor.y + anchor.height) - gap - padding;
    expect(Math.floor(availableHeight)).toBe(332);

    // Old clipped boundary (y 0..600) lost the 179.41px offset and capped at 152.
    const oldBoundaryBottom = 600;
    const oldAvailableHeight = oldBoundaryBottom - (anchor.y + anchor.height) - gap - padding;
    expect(Math.floor(oldAvailableHeight)).toBe(152);
  });

  it('1.5x: local boundary flips a 146px menu above the anchor at top 616, not 432', () => {
    const zoom = vv({ offsetLeft: 0, offsetTop: 179.41, width: 260, height: 600, scale: 1.5 });
    const visible = visibleViewportClientRect({
      vv: zoom,
      ...page,
      fixedOrigin: { x: 0, y: -179.41 },
      fixedInsetSize: { width: 390, height: 900 },
    });
    expect(visible).toEqual({ x: 0, y: 0, width: 260, height: 600 });

    const boundary = clientRectToLocal(
      { left: visible.x, top: visible.y, width: visible.width, height: visible.height },
      { x: 0, y: -179.41 },
      { x: 1, y: 1 },
    );
    expect(boundary).toEqual({ x: 0, y: 179.41, width: 260, height: 600 });

    const anchor = { x: 20, y: 766, width: 120, height: 10 };
    const menuHeight = 146;
    const gap = 4;
    const padding = 8;
    const boundaryBottom = boundary.y + boundary.height;

    // Below the anchor there is no room; above it fits with the local boundary.
    const belowTop = anchor.y + anchor.height + gap;
    const belowSpace = boundaryBottom - (belowTop + menuHeight) - padding;
    const aboveTop = anchor.y - gap - menuHeight;
    const aboveSpace = (anchor.y - gap) - boundary.y - padding;

    expect(belowSpace).toBeLessThan(0);
    expect(aboveSpace).toBeGreaterThanOrEqual(menuHeight);
    expect(aboveTop).toBe(616);
    expect(aboveTop + menuHeight).toBeLessThanOrEqual(boundaryBottom - padding);
    expect(aboveTop).not.toBe(432);
  });
});

describe('clientRectToLocal', () => {
  it('is the identity at 100% with zero origin and unit scale (DOMRect left/top form)', () => {
    expect(clientRectToLocal(
      { left: 120, top: 80, width: 200, height: 40 },
      { x: 0, y: 0 },
      { x: 1, y: 1 },
    )).toEqual({ x: 120, y: 80, width: 200, height: 40 });
  });

  it('maps client rects through negative origins and scale for x/y rects', () => {
    expect(clientRectToLocal(
      { x: 250, y: 120, width: 150, height: 90 },
      { x: -65, y: -5 },
      { x: 1.25, y: 1.25 },
    )).toEqual({ x: 252, y: 100, width: 120, height: 72 });
  });

  it('maps a visual-relative client rect into a shifted layer local space', () => {
    // WebKit main: layer origin = (-offsetLeft, -offsetTop); visible client
    // [0..vv] becomes [offset..offset+vv] locally.
    const boundary = clientRectToLocal(
      { left: 0, top: 0, width: 1152, height: 720 },
      { x: -180, y: -40 },
      { x: 1, y: 1 },
    );
    expect(boundary).toEqual({ x: 180, y: 40, width: 1152, height: 720 });

    // Anchor at layout (563, 224) reports client (383, 184); converting it
    // against the same layer origin returns the layer-local (563, 224).
    expect(clientRectToLocal(
      { left: 383, top: 184, width: 80, height: 24 },
      { x: -180, y: -40 },
      { x: 1, y: 1 },
    )).toEqual({ x: 563, y: 224, width: 80, height: 24 });
  });

  it('treats non-positive/invalid scale components as 1', () => {
    expect(clientRectToLocal(
      { left: 10, top: 20, width: 30, height: 40 },
      { x: 0, y: 0 },
      { x: 0, y: Number.NaN },
    )).toEqual({ x: 10, y: 20, width: 30, height: 40 });
  });
});

describe('getFloatingLayer + measureFloatingSpace (jsdom probes)', () => {
  const originalRect = HTMLElement.prototype.getBoundingClientRect;
  const originalVv = Object.getOwnPropertyDescriptor(window, 'visualViewport');
  const originalInnerWidth = Object.getOwnPropertyDescriptor(window, 'innerWidth');
  const originalInnerHeight = Object.getOwnPropertyDescriptor(window, 'innerHeight');

  afterEach(() => {
    HTMLElement.prototype.getBoundingClientRect = originalRect;
    if (originalVv) Object.defineProperty(window, 'visualViewport', originalVv);
    else delete (window as unknown as { visualViewport?: unknown }).visualViewport;
    if (originalInnerWidth) Object.defineProperty(window, 'innerWidth', originalInnerWidth);
    if (originalInnerHeight) Object.defineProperty(window, 'innerHeight', originalInnerHeight);
    document.body.innerHTML = '';
  });

  it('creates one fixed, pointer-transparent layer per document', () => {
    const layer = getFloatingLayer();
    expect(layer.parentElement).toBe(document.body);
    expect(getFloatingLayer()).toBe(layer);
    expect(layer.hasAttribute('data-floating-layer')).toBe(true);
    expect(layer.style.position).toBe('fixed');
    expect(layer.style.left).toBe('0px');
    expect(layer.style.top).toBe('0px');
    expect(layer.style.width).toBe('0px');
    expect(layer.style.height).toBe('0px');
    expect(layer.style.overflow).toBe('visible');
    expect(layer.style.pointerEvents).toBe('none');
    expect(layer.style.zIndex).toBe('2147483000');
    expect(layer.style.transform).toBe('');
    expect(layer.style.filter).toBe('');
    expect(layer.style.contain).toBe('');

    layer.remove();
    const next = getFloatingLayer();
    expect(next).not.toBe(layer);
    expect(next.parentElement).toBe(document.body);
  });

  it('measures the WKWebView 1.25x case inside the layer and removes every probe', () => {
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: { offsetLeft: 0, offsetTop: 179.41, width: 312, height: 600, scale: 1.25 },
    });
    const layer = getFloatingLayer();
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      const probe = this.getAttribute('data-floating-probe');
      if (probe === 'fixed-origin') return domRect(0, -179.41);
      if (probe === 'fixed-inset') return domRect(0, 0, 390, 900);
      if (probe === 'layer-scale') {
        expect(this.parentElement).toBe(layer);
        return domRect(0, -179.41, 100, 100);
      }
      return originalRect.call(this);
    };

    const space = measureFloatingSpace(layer);
    expect(space.layer).toBe(layer);
    expect(space.origin).toEqual({ x: 0, y: -179.41 });
    expect(space.scale).toEqual({ x: 1, y: 1 });
    expect(space.viewport).toEqual({ x: 0, y: 179.41, width: 312, height: 600 });
    expect(document.querySelectorAll('[data-floating-probe]')).toHaveLength(0);
    expect(layer.children).toHaveLength(0);

    // Disconnected layers fall back to origin 0 / scale 1, still cleaning probes.
    layer.remove();
    const fallback = measureFloatingSpace(layer);
    expect(fallback.origin).toEqual({ x: 0, y: 0 });
    expect(fallback.scale).toEqual({ x: 1, y: 1 });
    expect(fallback.viewport).toEqual({ x: 0, y: 0, width: 312, height: 600 });
    expect(document.querySelectorAll('[data-floating-probe]')).toHaveLength(0);
  });

  it('divides by the layer probe scale for CSS zoom/layer transforms', () => {
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: undefined });
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1000 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 });
    const layer = getFloatingLayer();
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      const probe = this.getAttribute('data-floating-probe');
      if (probe === 'fixed-origin') return domRect(0, 0);
      if (probe === 'fixed-inset') return domRect(0, 0, 1000, 800);
      if (probe === 'layer-scale') return domRect(10, 20, 125, 125);
      return originalRect.call(this);
    };
    const space = measureFloatingSpace(layer);
    expect(space.origin).toEqual({ x: 10, y: 20 });
    expect(space.scale).toEqual({ x: 1.25, y: 1.25 });
    expect(space.viewport).toEqual({ x: -8, y: -16, width: 800, height: 640 });
  });

  it('createLocalPlatform serves every Floating UI rect from layer-local data', async () => {
    const layer = getFloatingLayer();
    const viewport = { x: 10, y: 20, width: 300, height: 400 };
    const space = { layer, origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, viewport };
    const referenceLocal = { x: 30, y: 40, width: 80, height: 24 };
    const reference = document.createElement('button');
    const floating = document.createElement('div');
    Object.defineProperty(floating, 'offsetWidth', { configurable: true, value: 220 });
    Object.defineProperty(floating, 'offsetHeight', { configurable: true, value: 100 });

    const platform = createLocalPlatform(space, referenceLocal);
    expect(await platform.getElementRects({ reference, floating, strategy: 'absolute' })).toEqual({
      reference: referenceLocal,
      floating: { x: 0, y: 0, width: 220, height: 100 },
    });
    expect(await platform.getClippingRect({
      element: floating, boundary: 'clippingAncestors', rootBoundary: 'viewport', strategy: 'absolute',
    })).toEqual(viewport);
    expect(await platform.getDimensions(floating)).toEqual({ width: 220, height: 100 });
    expect(await platform.getDimensions(reference)).toEqual({ width: 80, height: 24 });
    expect(await platform.getOffsetParent(floating)).toBeNull();
    expect(await platform.isElement(floating)).toBe(false);
    expect(await platform.getDocumentElement(floating)).toBe(document.documentElement);
    expect(await platform.isRTL(floating)).toBe(false);
    expect(await platform.getScale(floating)).toEqual({ x: 1, y: 1 });
    expect(await platform.getClientRects(floating)).toEqual([
      { x: 0, y: 0, left: 0, top: 0, right: 220, bottom: 100, width: 220, height: 100 },
    ]);
    expect(await platform.getClientRects(reference)).toEqual([
      { x: 30, y: 40, left: 30, top: 40, right: 110, bottom: 64, width: 80, height: 24 },
    ]);
    const rect = { x: 1, y: 2, width: 3, height: 4 };
    expect(platform.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements: { reference, floating },
      rect,
      offsetParent: floating,
      strategy: 'absolute',
    })).toEqual(rect);
  });

  it('createLocalPlatform keeps Floating UI fractional CSS dimensions when they round to offsets', async () => {
    const layer = getFloatingLayer();
    const space = {
      layer,
      origin: { x: 0, y: 0 },
      scale: { x: 1, y: 1 },
      viewport: { x: 0, y: 0, width: 300, height: 400 },
    };
    const referenceLocal = { x: 10, y: 20, width: 40, height: 12 };
    const reference = document.createElement('button');
    const floating = document.createElement('div');
    floating.style.width = '220.25px';
    floating.style.height = '100.4px';
    Object.defineProperty(floating, 'offsetWidth', { configurable: true, value: 220 });
    Object.defineProperty(floating, 'offsetHeight', { configurable: true, value: 100 });

    const platform = createLocalPlatform(space, referenceLocal);
    expect(await platform.getDimensions(floating)).toEqual({ width: 220.25, height: 100.4 });
    expect(await platform.getElementRects({ reference, floating, strategy: 'absolute' })).toEqual({
      reference: referenceLocal,
      floating: { x: 0, y: 0, width: 220.25, height: 100.4 },
    });
    expect(await platform.getClientRects(floating)).toEqual([
      { x: 0, y: 0, left: 0, top: 0, right: 220.25, bottom: 100.4, width: 220.25, height: 100.4 },
    ]);

    // Fractional computed dimensions only win while they round to the offset size.
    const mismatched = document.createElement('div');
    mismatched.style.width = '220.6px';
    mismatched.style.height = '100px';
    Object.defineProperty(mismatched, 'offsetWidth', { configurable: true, value: 220 });
    Object.defineProperty(mismatched, 'offsetHeight', { configurable: true, value: 100 });
    expect(await platform.getDimensions(mismatched)).toEqual({ width: 220, height: 100 });
  });
});

describe('useFloatingLayer', () => {
  const roots: Root[] = [];
  const originalRect = HTMLElement.prototype.getBoundingClientRect;

  afterEach(async () => {
    for (const root of roots.splice(0)) {
      await act(async () => { root.unmount(); });
    }
    HTMLElement.prototype.getBoundingClientRect = originalRect;
    document.body.innerHTML = '';
  });

  it('defaults to the popout-aware current document', async () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const popDoc = frame.contentDocument!;
    const popWin = frame.contentWindow as Window & typeof globalThis;
    let latest: HTMLElement | null = null;
    function Probe() {
      latest = useFloatingLayer();
      return null;
    }
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    roots.push(root);
    await act(async () => {
      root.render(React.createElement(Probe));
    });
    expect(latest).toBe(getFloatingLayer(document));
    expect((latest as unknown as HTMLElement).parentElement).toBe(document.body);

    await act(async () => {
      root.render(React.createElement(
        PopoutWindowContext.Provider,
        { value: popWin },
        React.createElement(Probe),
      ));
    });
    expect(latest).toBe(getFloatingLayer(popDoc));
    expect((latest as unknown as HTMLElement).parentElement).toBe(popDoc.body);
    expect((latest as unknown as HTMLElement).parentElement).not.toBe(document.body);
    frame.remove();
  });

  it('preserves an explicit null document without creating a layer', async () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const popDoc = frame.contentDocument!;
    const popWin = frame.contentWindow as Window & typeof globalThis;
    let latest: HTMLElement | null = getFloatingLayer(document);
    function Probe() {
      latest = useFloatingLayer(null);
      return null;
    }
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    roots.push(root);
    await act(async () => {
      root.render(React.createElement(
        PopoutWindowContext.Provider,
        { value: popWin },
        React.createElement(Probe),
      ));
    });
    expect(latest).toBeNull();
    expect(popDoc.querySelector('[data-floating-layer]')).toBeNull();
    frame.remove();
  });
});
