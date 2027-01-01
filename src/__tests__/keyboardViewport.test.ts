// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { getFloatingLayer } from '../floating/layer';
import { FLOATING_SETTLE_MS } from '../floating/observe';
import {
  createKeyboardViewportSource,
  isEditableElement,
  measureKeyboardViewport,
  revealElementInViewport,
  useKeyboardReveal,
  useKeyboardViewport,
  type KeyboardReveal,
} from '../floating/useKeyboardViewport';

class FakeVisualViewport extends EventTarget {
  offsetLeft = 0;
  offsetTop = 0;
  width = 390;
  height = 844;
  scale = 1;
  adds = 0;
  removes = 0;

  addEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject | null,
    options?: boolean | AddEventListenerOptions,
  ): void {
    this.adds += 1;
    super.addEventListener(type, listener, options);
  }

  removeEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject | null,
    options?: boolean | EventListenerOptions,
  ): void {
    this.removes += 1;
    super.removeEventListener(type, listener, options);
  }
}

interface Geometry {
  innerWidth: number;
  innerHeight: number;
  vv: { offsetLeft: number; offsetTop: number; width: number; height: number; scale: number } | null;
  fixedOrigin: { x: number; y: number };
  fixedInset: { width: number; height: number };
  layerOrigin: { x: number; y: number };
  layerScale?: number;
}

const originalRect = HTMLElement.prototype.getBoundingClientRect;
const originalVv = Object.getOwnPropertyDescriptor(window, 'visualViewport');
const originalInnerWidth = Object.getOwnPropertyDescriptor(window, 'innerWidth');
const originalInnerHeight = Object.getOwnPropertyDescriptor(window, 'innerHeight');
const originalRaf = window.requestAnimationFrame;
const originalCancelRaf = window.cancelAnimationFrame;

let geometry: Geometry;
let vv: FakeVisualViewport | null;
let rafQueue: FrameRequestCallback[] = [];

function domRect(left: number, top: number, width = 0, height = 0): DOMRect {
  return {
    left, top, width, height,
    right: left + width, bottom: top + height,
    x: left, y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

function installGeometry(next: Geometry): void {
  geometry = next;
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: next.innerWidth });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: next.innerHeight });
  if (next.vv) {
    if (!vv) vv = new FakeVisualViewport();
    Object.assign(vv, next.vv);
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: vv });
  } else {
    vv = null;
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: undefined });
  }
}

function flushRaf(): void {
  const queued = rafQueue;
  rafQueue = [];
  for (const cb of queued) cb(0);
}

function listenerCount(queue: FrameRequestCallback[]): number {
  return queue.length;
}

/** Chrome/Android layout coordinates: fixed probes live in layout space. */
function chromeGeometry(vvBox: NonNullable<Geometry['vv']>, innerHeight = 844): Geometry {
  return {
    innerWidth: 390,
    innerHeight,
    vv: vvBox,
    fixedOrigin: { x: 0, y: 0 },
    fixedInset: { width: 390, height: innerHeight },
    layerOrigin: { x: 0, y: 0 },
    layerScale: 1,
  };
}

/** WebKit main model: fixed is layout-relative, BCR is visual-relative. */
function webkitGeometry(vvBox: NonNullable<Geometry['vv']>, innerHeight = 844): Geometry {
  const fixedOrigin = { x: -vvBox.offsetLeft, y: -vvBox.offsetTop };
  return {
    innerWidth: 390,
    innerHeight,
    vv: vvBox,
    fixedOrigin,
    fixedInset: { width: 390, height: innerHeight },
    layerOrigin: fixedOrigin,
    layerScale: 1,
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  rafQueue = [];
  window.requestAnimationFrame = ((cb: FrameRequestCallback) => {
    rafQueue.push(cb);
    return rafQueue.length;
  }) as typeof window.requestAnimationFrame;
  window.cancelAnimationFrame = ((id: number) => {
    const cb = rafQueue[id - 1];
    if (cb) rafQueue = rafQueue.filter(item => item !== cb);
  }) as typeof window.cancelAnimationFrame;
  vv = null;
  HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
    const probe = this.getAttribute('data-floating-probe');
    if (probe === 'fixed-origin') return domRect(geometry.fixedOrigin.x, geometry.fixedOrigin.y);
    if (probe === 'fixed-inset') return domRect(0, 0, geometry.fixedInset.width, geometry.fixedInset.height);
    if (probe === 'layer-scale') {
      const scale = geometry.layerScale ?? 1;
      return domRect(geometry.layerOrigin.x, geometry.layerOrigin.y, 100 * scale, 100 * scale);
    }
    return originalRect.call(this);
  };
  installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 844, scale: 1 }));
});

afterEach(() => {
  vi.useRealTimers();
  HTMLElement.prototype.getBoundingClientRect = originalRect;
  window.requestAnimationFrame = originalRaf;
  window.cancelAnimationFrame = originalCancelRaf;
  if (originalVv) Object.defineProperty(window, 'visualViewport', originalVv);
  else delete (window as unknown as { visualViewport?: unknown }).visualViewport;
  if (originalInnerWidth) Object.defineProperty(window, 'innerWidth', originalInnerWidth);
  if (originalInnerHeight) Object.defineProperty(window, 'innerHeight', originalInnerHeight);
  document.body.innerHTML = '';
  document.activeElement && (document.activeElement as HTMLElement).blur?.();
});

describe('measureKeyboardViewport — client-space viewport across engines', () => {
  it('Chrome keyboard: visible viewport shrinks above the keyboard in layout coordinates', () => {
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 500, scale: 1 }));
    const layer = getFloatingLayer();
    expect(measureKeyboardViewport(layer)).toEqual({
      viewport: { x: 0, y: 0, width: 390, height: 500 },
      keyboardInset: 344,
      editableActive: false,
    });
  });

  it('Chrome keyboard with visual viewport offset keeps the offset and measures the same inset', () => {
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 20, width: 390, height: 500, scale: 1 }));
    const layer = getFloatingLayer();
    expect(measureKeyboardViewport(layer)).toEqual({
      viewport: { x: 0, y: 20, width: 390, height: 500 },
      keyboardInset: 344,
      editableActive: false,
    });
  });

  it('WebKit panned keyboard: BCR is visual-relative, so the visible rect starts at 0 and the inset still matches', () => {
    installGeometry(webkitGeometry({ offsetLeft: 0, offsetTop: 100, width: 390, height: 500, scale: 1 }));
    const layer = getFloatingLayer();
    expect(measureKeyboardViewport(layer)).toEqual({
      viewport: { x: 0, y: 0, width: 390, height: 500 },
      keyboardInset: 344,
      editableActive: false,
    });
  });

  it('pinch scale is not mistaken for a keyboard (scale vs keyboard)', () => {
    installGeometry(chromeGeometry({ offsetLeft: 20, offsetTop: 100, width: 260, height: 844 / 1.5, scale: 1.5 }));
    const layer = getFloatingLayer();
    expect(measureKeyboardViewport(layer)).toEqual({
      viewport: { x: 20, y: 100, width: 260, height: 844 / 1.5 },
      keyboardInset: 0,
      editableActive: false,
    });
  });

  it.each([chromeGeometry, webkitGeometry])('counts only keyboard loss during a panned pinch', geometry => {
    installGeometry(geometry({ offsetLeft: 20, offsetTop: 100, width: 195, height: 250, scale: 2 }));
    expect(measureKeyboardViewport(getFloatingLayer()).keyboardInset).toBe(172);
  });

  it('a layout-resizing keyboard (innerHeight matches the visual viewport) reports no overlay inset', () => {
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 500, scale: 1 }, 500));
    const layer = getFloatingLayer();
    expect(measureKeyboardViewport(layer)).toEqual({
      viewport: { x: 0, y: 0, width: 390, height: 500 },
      keyboardInset: 0,
      editableActive: false,
    });
  });

  it('CSS zoom / layer scale maps the measured viewport back into client pixels', () => {
    installGeometry({
      innerWidth: 488,
      innerHeight: 1055,
      vv: { offsetLeft: 0, offsetTop: 0, width: 390, height: 500, scale: 1 },
      fixedOrigin: { x: 0, y: 0 },
      fixedInset: { width: 488, height: 1055 },
      layerOrigin: { x: 0, y: 0 },
      layerScale: 1.25,
    });
    const layer = getFloatingLayer();
    const measured = measureKeyboardViewport(layer);
    expect(measured.viewport).toEqual({ x: 0, y: 0, width: 390, height: 500 });
    expect(measured.keyboardInset).toBe(555);
  });

  it('editableActive tracks only fields that raise the keyboard', () => {
    const layer = getFloatingLayer();
    const input = document.createElement('input');
    const button = document.createElement('button');
    const editable = document.createElement('div');
    editable.setAttribute('contenteditable', 'true');
    Object.defineProperty(editable, 'isContentEditable', { configurable: true, value: true });
    document.body.append(input, button, editable);

    expect(isEditableElement(input)).toBe(true);
    expect(isEditableElement(button)).toBe(false);
    expect(isEditableElement(editable)).toBe(true);
    input.readOnly = true;
    expect(isEditableElement(input)).toBe(false);
    input.readOnly = false;
    input.type = 'checkbox';
    expect(isEditableElement(input)).toBe(false);
    input.type = 'text';
    input.disabled = true;
    expect(isEditableElement(input)).toBe(false);

    input.disabled = false;
    input.focus();
    expect(measureKeyboardViewport(layer).editableActive).toBe(true);
    input.blur();
    expect(measureKeyboardViewport(layer).editableActive).toBe(false);
    editable.focus();
    expect(measureKeyboardViewport(layer).editableActive).toBe(true);
    editable.blur();
    expect(measureKeyboardViewport(layer).editableActive).toBe(false);
  });
});

describe('createKeyboardViewportSource — shared subscriber, settle, cleanup', () => {
  it('coalesces viewport bursts into one rAF measurement per frame', () => {
    const layer = getFloatingLayer();
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 844, scale: 1 }));
    const source = createKeyboardViewportSource(layer);
    const listener = vi.fn();
    const stop = source.subscribe(listener);
    expect(source.getSnapshot().viewport.height).toBe(844);

    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 500, scale: 1 }));
    vv!.dispatchEvent(new Event('resize'));
    vv!.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('resize'));
    document.dispatchEvent(new Event('focusin'));
    expect(listenerCount(rafQueue)).toBe(1);
    expect(listener).not.toHaveBeenCalled();

    flushRaf();
    expect(listener).toHaveBeenCalledTimes(1);
    expect(source.getSnapshot()).toEqual({
      viewport: { x: 0, y: 0, width: 390, height: 500 },
      keyboardInset: 344,
      editableActive: false,
    });
    stop();
  });

  it('re-reads after the observer trailing settle when Safari geometry updates late', () => {
    const layer = getFloatingLayer();
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 844, scale: 1 }));
    const source = createKeyboardViewportSource(layer);
    const listener = vi.fn();
    const stop = source.subscribe(listener);

    // Mid-animation event with stale visualViewport geometry.
    vv!.dispatchEvent(new Event('resize'));
    flushRaf();
    expect(listener).not.toHaveBeenCalled();

    // Geometry lands after the burst; the trailing settle re-reads it.
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 500, scale: 1 }));
    vi.advanceTimersByTime(FLOATING_SETTLE_MS);
    expect(listenerCount(rafQueue)).toBe(1);
    flushRaf();
    expect(listener).toHaveBeenCalledTimes(1);
    expect(source.getSnapshot().keyboardInset).toBe(344);

    // Later settles (350/650) see the same geometry and do not re-notify.
    vi.advanceTimersByTime(1000);
    flushRaf();
    expect(listener).toHaveBeenCalledTimes(1);
    stop();
  });

  it('tracks editable focus through the shared observer', () => {
    const layer = getFloatingLayer();
    const source = createKeyboardViewportSource(layer);
    const listener = vi.fn();
    const stop = source.subscribe(listener);
    const input = document.createElement('input');
    document.body.appendChild(input);

    input.focus();
    document.dispatchEvent(new Event('focusin'));
    flushRaf();
    expect(source.getSnapshot().editableActive).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);

    input.blur();
    document.dispatchEvent(new Event('focusout'));
    flushRaf();
    expect(source.getSnapshot().editableActive).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);
    stop();
  });

  it('shares one observer for the layer and stops it when the last subscriber leaves', () => {
    const layer = getFloatingLayer();
    const source = createKeyboardViewportSource(layer);
    const first = vi.fn();
    const second = vi.fn();
    const stopFirst = source.subscribe(first);
    const stopSecond = source.subscribe(second);
    expect(vv!.adds).toBe(2); // resize + scroll on the one shared observer

    stopFirst();
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 500, scale: 1 }));
    vv!.dispatchEvent(new Event('resize'));
    flushRaf();
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);

    stopSecond();
    expect(vv!.removes).toBe(2);
    expect(source.getSnapshot().viewport.height).toBe(0);
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 600, scale: 1 }));
    vv!.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('resize'));
    flushRaf();
    vi.advanceTimersByTime(1000);
    expect(second).toHaveBeenCalledTimes(1);
    expect(listenerCount(rafQueue)).toBe(0);
  });

  it('cancels a pending rAF on cleanup', () => {
    const layer = getFloatingLayer();
    const source = createKeyboardViewportSource(layer);
    const stop = source.subscribe(vi.fn());
    vv!.dispatchEvent(new Event('resize'));
    expect(listenerCount(rafQueue)).toBe(1);
    stop();
    expect(listenerCount(rafQueue)).toBe(0);
  });
});

describe('revealElementInViewport', () => {
  function scenario(scrollerStyle: { overflowY?: string } = { overflowY: 'auto' }) {
    const scroller = document.createElement('div');
    scroller.style.overflowY = scrollerStyle.overflowY ?? '';
    Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 1000 });
    Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 400 });
    const scrollBy = vi.fn();
    scroller.scrollBy = scrollBy as unknown as typeof scroller.scrollBy;
    const field = document.createElement('input');
    scroller.appendChild(field);
    document.body.appendChild(scroller);
    return { scroller, field, scrollBy };
  }

  function setRect(el: Element, top: number, height = 24, width = 100): void {
    el.getBoundingClientRect = () => domRect(10, top, width, height);
  }

  const viewport = { x: 0, y: 0, width: 390, height: 500 };

  it('scrolls the field scroller up when the keyboard band covers the field', () => {
    const { field, scrollBy } = scenario();
    setRect(field, 480);
    revealElementInViewport(field, viewport);
    // bottom 504 vs band bottom 492 (margin 8) → push 12px
    expect(scrollBy).toHaveBeenCalledWith({ top: 12 });
  });

  it('pulls the field down when it sits above the visible band', () => {
    const { field, scrollBy } = scenario();
    setRect(field, -20);
    revealElementInViewport(field, viewport, 12);
    expect(scrollBy).toHaveBeenCalledWith({ top: -32 });
  });

  it('is a no-op when the field already fits or has no scroller (never scrolls the document)', () => {
    const { field, scrollBy } = scenario();
    setRect(field, 200);
    revealElementInViewport(field, viewport);
    expect(scrollBy).not.toHaveBeenCalled();

    const orphan = document.createElement('input');
    document.body.appendChild(orphan);
    setRect(orphan, 600);
    const docScroll = vi.fn();
    Object.defineProperty(document.documentElement, 'scrollBy', { configurable: true, value: docScroll });
    Object.defineProperty(document.body, 'scrollBy', { configurable: true, value: docScroll });
    revealElementInViewport(orphan, viewport);
    expect(docScroll).not.toHaveBeenCalled();
  });

  it('ignores non-scrolling overflow ancestors and empty viewports', () => {
    const { field, scrollBy } = scenario({ overflowY: 'visible' });
    setRect(field, 480);
    revealElementInViewport(field, viewport);
    expect(scrollBy).not.toHaveBeenCalled();
    revealElementInViewport(field, { x: 0, y: 0, width: 0, height: 0 });
    expect(scrollBy).not.toHaveBeenCalled();
  });

  it('aligns an oversized field to the nearer edge and never oscillates', () => {
    const { scroller, field } = scenario();
    let top = 520;
    const height = 600;
    const scrollBy = vi.fn((options?: ScrollToOptions) => {
      top -= options?.top ?? 0;
    });
    scroller.scrollBy = scrollBy as unknown as typeof scroller.scrollBy;
    field.getBoundingClientRect = () => domRect(10, top, 100, height);

    revealElementInViewport(field, viewport);
    // Band is 8..492. The top edge (520 → 8) is the nearer edge.
    expect(scrollBy).toHaveBeenCalledTimes(1);
    expect(scrollBy).toHaveBeenCalledWith({ top: 512 });
    expect(top).toBe(8);

    // The field now covers the whole band (8..608); repeated reveals stay put.
    revealElementInViewport(field, viewport);
    revealElementInViewport(field, viewport);
    expect(scrollBy).toHaveBeenCalledTimes(1);
  });

  it('reveals an oversized field above the band by its nearer bottom edge', () => {
    const { scroller, field } = scenario();
    const height = 600;
    let top = -700;
    const scrollBy = vi.fn((options?: ScrollToOptions) => {
      top -= options?.top ?? 0;
    });
    scroller.scrollBy = scrollBy as unknown as typeof scroller.scrollBy;
    field.getBoundingClientRect = () => domRect(10, top, 100, height);

    revealElementInViewport(field, viewport);
    // Bottom edge (-100 → 492) is nearer than the top edge (-700 → 8).
    expect(scrollBy).toHaveBeenCalledWith({ top: -592 });
    expect(top).toBe(-108);
    revealElementInViewport(field, viewport);
    expect(scrollBy).toHaveBeenCalledTimes(1);
  });

  it('chooses the nearest edge for an oversized field spanning both band edges', () => {
    const { scroller, field } = scenario();
    const height = 600;
    let top = -20;
    const scrollBy = vi.fn((options?: ScrollToOptions) => {
      top -= options?.top ?? 0;
    });
    scroller.scrollBy = scrollBy as unknown as typeof scroller.scrollBy;
    field.getBoundingClientRect = () => domRect(10, top, 100, height);

    revealElementInViewport(field, viewport);
    // Top overflow is 28 (closer) vs bottom overflow 88.
    expect(scrollBy).toHaveBeenCalledWith({ top: -28 });
    revealElementInViewport(field, viewport);
    expect(scrollBy).toHaveBeenCalledTimes(1);
  });

  it('still reveals explicit menu rows inside managed modal and Glide surfaces', () => {
    const { scroller, field, scrollBy } = scenario();
    const modal = document.createElement('div');
    modal.setAttribute('data-modal-stack', '');
    modal.setAttribute('role', 'dialog');
    modal.appendChild(scroller);
    document.body.appendChild(modal);
    setRect(field, 480);
    revealElementInViewport(field, viewport);
    expect(scrollBy).toHaveBeenCalledWith({ top: 12 });

    const glide = document.createElement('div');
    glide.setAttribute('data-glide-overlay', '');
    const glideScroller = document.createElement('div');
    glideScroller.style.overflowY = 'auto';
    Object.defineProperty(glideScroller, 'scrollHeight', { configurable: true, value: 1000 });
    Object.defineProperty(glideScroller, 'clientHeight', { configurable: true, value: 400 });
    const glideScrollBy = vi.fn();
    glideScroller.scrollBy = glideScrollBy as unknown as typeof glideScroller.scrollBy;
    const glideField = document.createElement('input');
    glideScroller.appendChild(glideField);
    glide.appendChild(glideScroller);
    document.body.appendChild(glide);
    setRect(glideField, 480);
    revealElementInViewport(glideField, viewport);
    expect(glideScrollBy).toHaveBeenCalledWith({ top: 12 });
  });
});

describe('useKeyboardViewport — SSR and hook wiring', () => {
  it('measures on mount and re-renders the subscribed hook with the live viewport', async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const seen: Array<{ width: number; inset: number }> = [];
    function Probe() {
      const { viewport, keyboardInset } = useKeyboardViewport();
      seen.push({ width: viewport.width, inset: keyboardInset });
      return null;
    }
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      await act(async () => {
        root.render(React.createElement(Probe));
      });
      expect(seen[seen.length - 1]).toEqual({ width: 390, inset: 0 });
      // Shared client geometry is measured without creating a floating layer.
      expect(document.querySelector('[data-floating-layer]')).toBeNull();

      installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 500, scale: 1 }));
      await act(async () => {
        vv!.dispatchEvent(new Event('resize'));
        flushRaf();
      });
      expect(seen[seen.length - 1]).toEqual({ width: 390, inset: 344 });
    } finally {
      await act(async () => { root.unmount(); });
    }
  });

  it('renders safely on the server with an empty snapshot', () => {
    function Probe() {
      const { viewport, keyboardInset, editableActive } = useKeyboardViewport();
      return React.createElement('span', null, `${viewport.width}:${keyboardInset}:${String(editableActive)}`);
    }
    expect(renderToString(React.createElement(Probe))).toContain('0:0:false');
  });
});

describe('useKeyboardReveal — managed surface guard', () => {
  const cases: Array<[string, 'div' | 'dialog', Record<string, string | boolean>]> = [
    ['Glide overlay editor', 'div', { 'data-glide-overlay': '' }],
    ['Glide overlay layer', 'div', { 'data-glide-overlay-layer': '' }],
    ['Glide sheet', 'div', { 'data-glide-sheet': 'dark' }],
    ['Glide cell rect', 'div', { 'data-glide-cell-rect': '0,0,10,10' }],
    ['kit modal stack', 'div', { 'data-modal-stack': '' }],
    ['dialog role', 'div', { role: 'dialog' }],
    ['aria-modal dialog', 'div', { 'aria-modal': 'true' }],
    ['native open dialog', 'dialog', { open: true }],
  ];

  async function mountProbe(
    tag: 'div' | 'dialog',
    attributes: Record<string, string | boolean> = {},
  ) {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const inputRef = React.createRef<HTMLInputElement>();
    const api: { current: KeyboardReveal | null } = { current: null };
    function Probe() {
      const reveal = useKeyboardReveal(inputRef);
      api.current = reveal;
      return React.createElement(
        tag,
        attributes,
        React.createElement(
          'div',
          { 'data-reveal-scroller': '', style: { overflowY: 'auto' } },
          React.createElement('input', { ref: inputRef, type: 'text' }),
        ),
      );
    }
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    await act(async () => { root.render(React.createElement(Probe)); });
    const scroller = container.querySelector<HTMLElement>('[data-reveal-scroller]')!;
    Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 1000 });
    Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 400 });
    const scrollBy = vi.fn();
    scroller.scrollBy = scrollBy as unknown as typeof scroller.scrollBy;
    const field = inputRef.current!;
    field.getBoundingClientRect = () => domRect(10, 480, 100, 24);
    const unmount = async () => {
      await act(async () => { root.unmount(); });
      container.remove();
    };
    return { field, scrollBy, api, unmount };
  }

  it('reveals an unguarded field on focus and on viewport pans', async () => {
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 500, scale: 1 }));
    const probe = await mountProbe('div');
    try {
      await act(async () => {
        probe.field.focus();
        probe.api.current?.onFocus();
      });
      expect(probe.scrollBy).toHaveBeenCalledWith({ top: 12 });
      probe.scrollBy.mockClear();
      installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 450, scale: 1 }));
      await act(async () => {
        vv!.dispatchEvent(new Event('resize'));
        flushRaf();
      });
      expect(probe.scrollBy).toHaveBeenCalledWith({ top: 62 });
    } finally {
      await probe.unmount();
    }
  });

  it.each(cases)('skips automatic reveal inside %s', async (_label, tag, attributes) => {
    installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 500, scale: 1 }));
    const probe = await mountProbe(tag, attributes);
    try {
      await act(async () => {
        probe.field.focus();
        probe.api.current?.onFocus();
      });
      expect(probe.scrollBy).not.toHaveBeenCalled();
      installGeometry(chromeGeometry({ offsetLeft: 0, offsetTop: 0, width: 390, height: 450, scale: 1 }));
      await act(async () => {
        vv!.dispatchEvent(new Event('resize'));
        flushRaf();
      });
      expect(probe.scrollBy).not.toHaveBeenCalled();
    } finally {
      await probe.unmount();
    }
  });
});
