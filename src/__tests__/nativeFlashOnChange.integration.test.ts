// @vitest-environment jsdom
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

let GlideSheet: typeof import('../glide/GlideSheet').GlideSheet;
let DataEditor: typeof import('@glideapps/glide-data-grid').DataEditor;
let textCell: typeof import('../glide/cells').textCell;
const FLASH_FILL = '#fef08a';
const fills: Array<{ style: string; x: number; y: number; w: number; h: number }> = [];

function fakeCtx(canvas: HTMLCanvasElement) {
  const base: Record<PropertyKey, unknown> = {
    canvas,
    measureText: () => ({
      width: 10,
      actualBoundingBoxAscent: 6,
      actualBoundingBoxDescent: 2,
    }),
    fillRect(this: { fillStyle?: string }, x: number, y: number, w: number, h: number) {
      fills.push({ style: String(this.fillStyle ?? ''), x, y, w, h });
    },
  };
  return new Proxy(base, {
    get(target, prop) {
      if (prop in target) return target[prop];
      return () => undefined;
    },
    set(target, prop, value) {
      target[prop] = value;
      return true;
    },
  });
}

const original = {
  getContext: HTMLCanvasElement.prototype.getContext,
  offsetWidth: Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth'),
  offsetHeight: Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight'),
  clientWidth: Object.getOwnPropertyDescriptor(Element.prototype, 'clientWidth'),
  clientHeight: Object.getOwnPropertyDescriptor(Element.prototype, 'clientHeight'),
  matchMedia: window.matchMedia,
  resizeObserver: (window as any).ResizeObserver,
  raf: window.requestAnimationFrame,
  caf: window.cancelAnimationFrame,
};

class ResizeObserverStub {
  private cb: ResizeObserverCallback;
  constructor(cb: ResizeObserverCallback) { this.cb = cb; }
  observe(el: Element) {
    this.cb([{
      target: el,
      contentRect: { width: 420, height: 300, top: 0, left: 0, right: 420, bottom: 300, x: 0, y: 0, toJSON: () => ({}) },
    } as ResizeObserverEntry], this as unknown as ResizeObserver);
  }
  unobserve() {}
  disconnect() {}
}

beforeAll(async () => {
  (globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement) {
    return fakeCtx(this) as unknown as CanvasRenderingContext2D;
  } as unknown as typeof HTMLCanvasElement.prototype.getContext;
  Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, get: () => 420 });
  Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { configurable: true, get: () => 300 });
  Object.defineProperty(Element.prototype, 'clientWidth', { configurable: true, get: () => 420 });
  Object.defineProperty(Element.prototype, 'clientHeight', { configurable: true, get: () => 300 });
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
  (window as any).ResizeObserver = ResizeObserverStub;
  (globalThis as any).ResizeObserver = ResizeObserverStub;
  // Flash only needs the synchronous damage frame in this test; avoid an RAF loop.
  window.requestAnimationFrame = (() => 1) as typeof window.requestAnimationFrame;
  window.cancelAnimationFrame = (() => {}) as typeof window.cancelAnimationFrame;
  ({ GlideSheet } = await import('../glide/GlideSheet'));
  ({ DataEditor } = await import('@glideapps/glide-data-grid'));
  ({ textCell } = await import('../glide/cells'));
});

afterEach(() => {
  document.body.innerHTML = '';
  fills.length = 0;
});

afterAll(() => {
  HTMLCanvasElement.prototype.getContext = original.getContext;
  if (original.offsetWidth) Object.defineProperty(HTMLElement.prototype, 'offsetWidth', original.offsetWidth);
  if (original.offsetHeight) Object.defineProperty(HTMLElement.prototype, 'offsetHeight', original.offsetHeight);
  if (original.clientWidth) Object.defineProperty(Element.prototype, 'clientWidth', original.clientWidth);
  if (original.clientHeight) Object.defineProperty(Element.prototype, 'clientHeight', original.clientHeight);
  Object.defineProperty(window, 'matchMedia', { configurable: true, writable: true, value: original.matchMedia });
  (window as any).ResizeObserver = original.resizeObserver;
  (globalThis as any).ResizeObserver = original.resizeObserver;
  window.requestAnimationFrame = original.raf;
  window.cancelAnimationFrame = original.caf;
});

const columns = [
  { key: 'a', label: 'A', width: 160 },
  { key: 'b', label: 'B', width: 160 },
];

function sheet(rows: Array<{ a: string; b: string }>, flashOnChange?: boolean) {
  return React.createElement(GlideSheet, {
    columns,
    rows,
    editableKeys: new Set(['a', 'b']),
    onCommit: () => {},
    getCellContent: (col, row) => textCell(String(row[col.key] ?? '')),
    ...(flashOnChange === undefined ? {} : { flashOnChange }),
  });
}

async function mount(rows: Array<{ a: string; b: string }>, flashOnChange?: boolean) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const strict = (node: React.ReactNode) => React.createElement(React.StrictMode, null, node);
  await act(async () => {
    root.render(strict(sheet(rows, flashOnChange)));
    await Promise.resolve();
  });
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
  return { root, container };
}

async function update(root: ReturnType<typeof createRoot>, rows: Array<{ a: string; b: string }>, flashOnChange?: boolean) {
  const strict = (node: React.ReactNode) => React.createElement(React.StrictMode, null, node);
  await act(async () => {
    root.render(strict(sheet(rows, flashOnChange)));
    await Promise.resolve();
  });
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

const rawColumns = [
  { id: 'a', title: 'A', width: 160 },
  { id: 'b', title: 'B', width: 160 },
];

function rawEditor(rows: Array<{ a: string; b: string }>, flashOnChange?: boolean) {
  return React.createElement(DataEditor, {
    columns: rawColumns,
    rows: rows.length,
    width: 420,
    height: 120,
    theme: { bgSearchResult: FLASH_FILL },
    getCellContent: (cell: readonly [number, number]) => {
      const col = rawColumns[cell[0]];
      return textCell(String((rows[cell[1]] as Record<string, string> | undefined)?.[col?.id ?? ''] ?? ''));
    },
    ...(flashOnChange === undefined ? {} : { flashOnChange }),
  });
}

async function mountRaw(rows: Array<{ a: string; b: string }>, flashOnChange?: boolean) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const strict = (node: React.ReactNode) => React.createElement(React.StrictMode, null, node);
  await act(async () => {
    root.render(strict(rawEditor(rows, flashOnChange)));
    await Promise.resolve();
  });
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
  return { root, container };
}

async function updateRaw(root: ReturnType<typeof createRoot>, rows: Array<{ a: string; b: string }>, flashOnChange?: boolean) {
  const strict = (node: React.ReactNode) => React.createElement(React.StrictMode, null, node);
  await act(async () => {
    root.render(strict(rawEditor(rows, flashOnChange)));
    await Promise.resolve();
  });
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

describe('GlideSheet native flash default / opt-out', () => {
  it('flashes an externally updated cell by default and does not flash with flashOnChange=false', async () => {
    const initial = [{ a: 'one', b: 'two' }, { a: 'three', b: 'four' }];
    const changed = [{ a: 'changed', b: 'two' }, { a: 'three', b: 'four' }];

    const on = await mount(initial);
    expect(fills.filter(f => f.style === FLASH_FILL)).toHaveLength(0);
    fills.length = 0;
    await update(on.root, changed);
    expect(fills.some(f => f.style === FLASH_FILL)).toBe(true);
    await act(async () => { on.root.unmount(); });
    on.container.remove();

    fills.length = 0;
    const off = await mount(initial, false);
    expect(fills.filter(f => f.style === FLASH_FILL)).toHaveLength(0);
    fills.length = 0;
    await update(off.root, changed, false);
    expect(fills.some(f => f.style === FLASH_FILL)).toBe(false);
    await act(async () => { off.root.unmount(); });
    off.container.remove();
  }, 20_000);

  it('DataEditor defaults flashOnChange to true and opts out with false', async () => {
    const initial = [{ a: 'one', b: 'two' }, { a: 'three', b: 'four' }];
    const changed = [{ a: 'changed', b: 'two' }, { a: 'three', b: 'four' }];

    const on = await mountRaw(initial);
    expect(fills.filter(f => f.style === FLASH_FILL)).toHaveLength(0);
    fills.length = 0;
    await updateRaw(on.root, changed);
    expect(fills.some(f => f.style === FLASH_FILL)).toBe(true);
    await act(async () => { on.root.unmount(); });
    on.container.remove();

    fills.length = 0;
    const off = await mountRaw(initial, false);
    expect(fills.filter(f => f.style === FLASH_FILL)).toHaveLength(0);
    fills.length = 0;
    await updateRaw(off.root, changed, false);
    expect(fills.some(f => f.style === FLASH_FILL)).toBe(false);
    await act(async () => { off.root.unmount(); });
    off.container.remove();
  }, 20_000);
});
