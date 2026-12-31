// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';

// @ts-expect-error Vendored JS hook has no declaration file in the kit TS graph.
import { useStayOnScreen } from '../../vendor/glide-data-grid/dist/esm/internal/data-grid-overlay-editor/use-stay-on-screen.js';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function rect(left: number, top: number, width = 0, height = 0): DOMRect {
  return {
    left, top, width, height,
    right: left + width, bottom: top + height,
    x: left, y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

class FakeVisualViewport extends EventTarget {
  offsetLeft = 0;
  offsetTop = 0;
  width = 300;
  height = 600;
  scale = 1;
  pageLeft = 0;
  pageTop = 0;
}

const originalVv = Object.getOwnPropertyDescriptor(window, 'visualViewport');
const originalInnerWidth = Object.getOwnPropertyDescriptor(window, 'innerWidth');
let root: Root | null = null;
let host: HTMLElement | null = null;

afterEach(async () => {
  if (root) {
    await act(async () => { root?.unmount(); });
    root = null;
  }
  host?.remove();
  host = null;
  document.documentElement.style.cssText = '';
  document.body.innerHTML = '';
  if (originalVv) Object.defineProperty(window, 'visualViewport', originalVv);
  else delete (window as unknown as { visualViewport?: unknown }).visualViewport;
  if (originalInnerWidth) Object.defineProperty(window, 'innerWidth', originalInnerWidth);
  vi.restoreAllMocks();
});

function Probe() {
  const { ref, style } = useStayOnScreen();
  return React.createElement('div', { ref, 'data-stay-probe': '', style });
}

async function flushFrames() {
  await act(async () => {
    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)));
  });
}

async function mountProbe(baseRight: number, vv: FakeVisualViewport) {
  // Layout viewport is deliberately much wider than the visible one (iPad
  // keyboard/pinch): the clamp must track the visual viewport, not innerWidth.
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1024 });
  Object.defineProperty(window, 'visualViewport', { configurable: true, value: vv });
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => { root?.render(React.createElement(Probe)); });
  const el = host.querySelector<HTMLElement>('[data-stay-probe]')!;
  Object.defineProperty(el, 'getBoundingClientRect', {
    configurable: true,
    value: () => {
      const match = /translateX\((-?[\d.]+)px\)/.exec(el.style.transform);
      const offset = match ? Number(match[1]) : 0;
      return rect(baseRight + offset - 100, 10, 100, 30);
    },
  });
  return el;
}

describe('useStayOnScreen', () => {
  it('emits no transform while the editor already fits', async () => {
    const vv = new FakeVisualViewport();
    const el = await mountProbe(280, vv);
    expect(el.style.transform).toBe('');
    await act(async () => { vv.dispatchEvent(new Event('resize')); });
    await flushFrames();
    expect(el.style.transform).toBe('');
  });

  it('clamps a right-edge editor against visualViewport width, not layout innerWidth', async () => {
    const vv = new FakeVisualViewport();
    const el = await mountProbe(380, vv);
    await act(async () => { vv.dispatchEvent(new Event('resize')); });
    await flushFrames();
    // 300 - 380 - 10 = -90 (never past the 10px visible gap).
    expect(el.style.transform).toBe('translateX(-90px)');

    // Widening the visible viewport lets the editor fit untransformed again.
    vv.width = 420;
    await act(async () => { vv.dispatchEvent(new Event('resize')); });
    await flushFrames();
    expect(el.style.transform).toBe('');
  });

  it('re-clamps on a visualViewport pan when client rects are visual-relative', async () => {
    const vv = new FakeVisualViewport();
    vv.offsetLeft = 20;
    vv.offsetTop = 30;
    vv.width = 300;
    // Visual-relative WebKit: <html> reports -scroll - visual offset.
    Object.defineProperty(document.documentElement, 'getBoundingClientRect', {
      configurable: true,
      value: () => rect(-20, -30, 1024, 768),
    });
    const el = await mountProbe(340, vv);
    await act(async () => { vv.dispatchEvent(new Event('scroll')); });
    await flushFrames();
    // Right edge 340 vs visible client right 300 → -50; offsetLeft is NOT added.
    expect(el.style.transform).toBe('translateX(-50px)');
  });
});
