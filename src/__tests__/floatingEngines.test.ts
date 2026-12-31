// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import React, { act, type RefObject } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import {
  useFloatingSurface,
  type FloatingSurfacePosition,
} from '../floating/useFloatingSurface';
import { useDropdownPosition, type DropdownPanelPos } from '../useDropdownPosition';
import { getFloatingLayer } from '../floating/layer';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

class FakeVisualViewport extends EventTarget {
  offsetLeft = 0;
  offsetTop = 0;
  width = 800;
  height = 600;
  scale = 1;
}

class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  readonly observed = new Set<Element>();
  constructor(_callback: ResizeObserverCallback) {
    FakeResizeObserver.instances.push(this);
  }
  observe(element: Element): void {
    this.observed.add(element);
  }
  unobserve(element: Element): void {
    this.observed.delete(element);
  }
  disconnect(): void {
    this.observed.clear();
  }
}

function domRect(left: number, top: number, width = 0, height = 0): DOMRect {
  return {
    left, top, width, height,
    right: left + width, bottom: top + height,
    x: left, y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

const originalRect = HTMLElement.prototype.getBoundingClientRect;
const originalVv = Object.getOwnPropertyDescriptor(window, 'visualViewport');
const originalRaf = window.requestAnimationFrame;
const originalCancelRaf = window.cancelAnimationFrame;
const originalResizeObserver = (globalThis as { ResizeObserver?: unknown }).ResizeObserver;
const originalWindowResizeObserver = (window as unknown as { ResizeObserver?: unknown }).ResizeObserver;
const roots: Root[] = [];
let restoreRect: (() => void) | null = null;
let rafRestore: (() => void) | null = null;

afterEach(async () => {
  for (const root of roots.splice(0)) {
    await act(async () => { root.unmount(); });
  }
  restoreRect?.();
  restoreRect = null;
  rafRestore?.();
  rafRestore = null;
  if (originalVv) Object.defineProperty(window, 'visualViewport', originalVv);
  else delete (window as unknown as { visualViewport?: unknown }).visualViewport;
  if (originalResizeObserver === undefined) delete (globalThis as { ResizeObserver?: unknown }).ResizeObserver;
  else (globalThis as { ResizeObserver?: unknown }).ResizeObserver = originalResizeObserver;
  if (originalWindowResizeObserver === undefined) {
    delete (window as unknown as { ResizeObserver?: unknown }).ResizeObserver;
  } else {
    (window as unknown as { ResizeObserver?: unknown }).ResizeObserver = originalWindowResizeObserver;
  }
  FakeResizeObserver.instances = [];
  document.body.innerHTML = '';
});

function installRaf(): { flush: () => Promise<void> } {
  const queue: FrameRequestCallback[] = [];
  window.requestAnimationFrame = ((callback: FrameRequestCallback) => {
    queue.push(callback);
    return queue.length;
  }) as typeof window.requestAnimationFrame;
  window.cancelAnimationFrame = (() => {}) as typeof window.cancelAnimationFrame;
  rafRestore = () => {
    window.requestAnimationFrame = originalRaf;
    window.cancelAnimationFrame = originalCancelRaf;
  };
  return {
    async flush() {
      for (let pass = 0; pass < 6; pass += 1) {
        const callbacks = queue.splice(0);
        for (const callback of callbacks) callback(0);
        await Promise.resolve();
        await Promise.resolve();
        if (queue.length === 0) break;
      }
      await new Promise(resolve => setTimeout(resolve, 0));
    },
  };
}

interface PanelHarnessOptions {
  anchorTop: number;
  anchorLeft?: number;
  contentScrollHeight: number;
  chrome?: number;
  initialMaxHeight: number;
  initialScrollTop: number;
}

interface PanelHarness {
  anchor: HTMLElement;
  panel: HTMLElement;
  content: HTMLElement;
  writes: number[];
  scrollTop: () => number;
  maxHeight: () => string;
  setAnchorTop: (top: number) => void;
  setViewportHeight: (height: number) => void;
}

function installPanelHarness(options: PanelHarnessOptions): PanelHarness {
  const {
    contentScrollHeight,
    chrome = 40,
    initialMaxHeight,
    initialScrollTop,
  } = options;
  let anchorTop = options.anchorTop;
  const anchorLeft = options.anchorLeft ?? 100;
  const naturalHeight = contentScrollHeight + chrome;

  const anchor = document.createElement('button');
  document.body.appendChild(anchor);
  const panel = document.createElement('div');
  panel.style.width = '200px';
  panel.style.setProperty('max-height', `${initialMaxHeight}px`);
  const content = document.createElement('div');
  content.setAttribute('data-menu-items', '');
  content.style.width = '200px';
  panel.appendChild(content);
  document.body.appendChild(panel);

  let maxHeightPx = initialMaxHeight;
  let storedTop = initialScrollTop;
  const writes: number[] = [];
  const realStyle = panel.style;
  Object.defineProperty(realStyle, 'maxHeight', {
    configurable: true,
    get() { return realStyle.getPropertyValue('max-height'); },
    set(value: string) {
      const parsed = Number.parseFloat(value);
      if (Number.isFinite(parsed)) {
        writes.push(parsed);
        maxHeightPx = parsed;
      }
      realStyle.setProperty('max-height', value);
      clampScroll();
    },
  });

  const panelHeight = () => Math.min(naturalHeight, maxHeightPx > 0 ? maxHeightPx : naturalHeight);
  const contentHeight = () => Math.max(0, panelHeight() - chrome);
  const maxScroll = () => Math.max(0, contentScrollHeight - contentHeight());
  function clampScroll(): void {
    if (storedTop > maxScroll()) storedTop = maxScroll();
  }

  Object.defineProperty(panel, 'offsetWidth', { configurable: true, get: () => 200 });
  Object.defineProperty(panel, 'offsetHeight', { configurable: true, get: panelHeight });
  Object.defineProperty(content, 'offsetWidth', { configurable: true, get: () => 200 });
  Object.defineProperty(content, 'offsetHeight', { configurable: true, get: contentHeight });
  Object.defineProperty(content, 'clientHeight', { configurable: true, get: contentHeight });
  Object.defineProperty(content, 'scrollHeight', { configurable: true, get: () => contentScrollHeight });
  Object.defineProperty(content, 'scrollTop', {
    configurable: true,
    get: () => storedTop,
    set: (value: number) => {
      storedTop = Math.max(0, Math.min(value, maxScroll()));
    },
  });

  const viewport = new FakeVisualViewport();
  Object.defineProperty(window, 'visualViewport', {
    configurable: true,
    value: viewport,
  });

  HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
    const probe = this.getAttribute('data-floating-probe');
    if (probe === 'fixed-origin') return domRect(0, 0);
    if (probe === 'fixed-inset') return domRect(0, 0, 800, 600);
    if (probe === 'layer-scale') return domRect(0, 0, 100, 100);
    if (this === anchor) return domRect(anchorLeft, anchorTop, 80, 24);
    if (this === panel) return domRect(0, 0, 200, panelHeight());
    if (this === document.documentElement) return domRect(0, 0, 800, 600);
    return originalRect.call(this);
  };
  restoreRect = () => {
    HTMLElement.prototype.getBoundingClientRect = originalRect;
  };

  return {
    anchor,
    panel,
    content,
    writes,
    scrollTop: () => storedTop,
    maxHeight: () => panel.style.maxHeight,
    setAnchorTop: (top: number) => { anchorTop = top; },
    setViewportHeight: (height: number) => { viewport.height = height; },
  };
}

function mount(): Root {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  roots.push(root);
  return root;
}

async function renderAndFlush(
  root: Root,
  element: React.ReactElement,
  raf: { flush: () => Promise<void> },
): Promise<void> {
  await act(async () => { root.render(element); });
  await act(async () => { await raf.flush(); });
}

describe('floating engine scroll preservation under duplicate resize events', () => {
  it('next useFloatingSurface keeps nested scroll, never pre-expands, and grows when room increases', async () => {
    const env = installPanelHarness({
      anchorTop: 420,
      contentScrollHeight: 1000,
      initialMaxHeight: 408,
      initialScrollTop: 120,
    });
    const raf = installRaf();
    const layer = getFloatingLayer(document);
    const positions: FloatingSurfacePosition[] = [];
    const panelRef = { current: env.panel as HTMLElement | null };
    const contentRef = { current: env.content as HTMLElement | null };

    function Harness() {
      useFloatingSurface({
        open: true,
        anchor: env.anchor,
        panelRef,
        contentRef,
        layer,
        gap: 4,
        padding: 8,
        onPosition: position => positions.push(position),
      });
      return null;
    }
    const root = mount();
    await renderAndFlush(root, React.createElement(Harness), raf);

    expect(positions.at(-1)).toMatchObject({ left: 100, top: 8, maxH: 408, side: 'top', ready: true });
    expect(env.scrollTop()).toBe(120);
    expect(env.maxHeight()).toBe('408px');
    expect(env.writes.every(height => height <= 408)).toBe(true);

    const updatesBefore = positions.length;
    await act(async () => {
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('resize'));
      await raf.flush();
    });
    expect(positions.length).toBeGreaterThan(updatesBefore);
    expect(env.scrollTop()).toBe(120);
    expect(env.maxHeight()).toBe('408px');
    expect(env.writes.every(height => height <= 408)).toBe(true);

    await act(async () => {
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('resize'));
      await raf.flush();
    });
    expect(env.scrollTop()).toBe(120);
    expect(env.writes.every(height => height <= 408)).toBe(true);

    // More room above the anchor: the cap grows, scroll stays, no natural pre-write.
    env.setAnchorTop(520);
    await act(async () => {
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('resize'));
      await raf.flush();
    });
    expect(positions.at(-1)).toMatchObject({ left: 100, top: 8, maxH: 508, side: 'top', ready: true });
    expect(env.maxHeight()).toBe('508px');
    expect(env.scrollTop()).toBe(120);
    expect(env.writes.every(height => height <= 508)).toBe(true);
    expect(env.writes).not.toContain(1040);
  });

  it('legacy useDropdownPosition keeps nested scroll, never pre-expands, and flips to the correct side', async () => {
    const env = installPanelHarness({
      anchorTop: 420,
      contentScrollHeight: 1000,
      initialMaxHeight: 408,
      initialScrollTop: 120,
    });
    const raf = installRaf();
    const positions: DropdownPanelPos[] = [];
    const anchorRef = { current: env.anchor as HTMLElement | null };
    const panelRef = { current: env.panel as HTMLElement | null };
    const contentRef = { current: env.content as HTMLElement | null };

    function Harness() {
      useDropdownPosition({
        open: true,
        anchorRef,
        panelRef,
        contentRef,
        gap: 4,
        padding: 8,
        onPosition: position => positions.push(position),
      });
      return null;
    }
    const root = mount();
    await renderAndFlush(root, React.createElement(Harness), raf);

    expect(positions.at(-1)).toMatchObject({ left: 100, top: 8, maxH: 408, side: 'top', ready: true });
    expect(env.scrollTop()).toBe(120);
    expect(env.maxHeight()).toBe('408px');
    expect(env.writes.every(height => height <= 408)).toBe(true);

    const updatesBefore = positions.length;
    env.setViewportHeight(599);
    await act(async () => {
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('resize'));
      await raf.flush();
    });
    expect(positions.length).toBeGreaterThan(updatesBefore);
    expect(env.scrollTop()).toBe(120);
    expect(env.maxHeight()).toBe('408px');
    expect(env.writes.every(height => height <= 408)).toBe(true);

    env.setViewportHeight(598);
    await act(async () => {
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('resize'));
      await raf.flush();
    });
    expect(env.scrollTop()).toBe(120);
    expect(env.writes.every(height => height <= 408)).toBe(true);

    // More room above the anchor: the cap grows, scroll stays, no natural pre-write.
    env.setAnchorTop(520);
    env.setViewportHeight(650);
    await act(async () => {
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('resize'));
      await raf.flush();
    });
    expect(positions.at(-1)).toMatchObject({ left: 100, top: 8, maxH: 508, side: 'top', ready: true });
    expect(env.maxHeight()).toBe('508px');
    expect(env.scrollTop()).toBe(120);
    expect(env.writes.every(height => height <= 508)).toBe(true);
    expect(env.writes).not.toContain(1040);
  });
});

describe('useDropdownPosition observer lifecycle', () => {
  it('observes late and swapped ref anchor, panel and content without rebuilding the observer', async () => {
    const env = installPanelHarness({
      anchorTop: 40,
      anchorLeft: 50,
      contentScrollHeight: 100,
      chrome: 0,
      initialMaxHeight: 120,
      initialScrollTop: 0,
    });
    (globalThis as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
    (window as unknown as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
    const raf = installRaf();
    const positions: DropdownPanelPos[] = [];
    const anchorRef = { current: null as HTMLElement | null };
    const panelRef = { current: null as HTMLElement | null };
    const contentRef = { current: null as HTMLElement | null };

    function Harness() {
      useDropdownPosition({
        open: true,
        anchorRef,
        panelRef,
        contentRef,
        gap: 4,
        padding: 8,
        onPosition: position => positions.push(position),
      });
      return null;
    }
    const root = mount();
    await renderAndFlush(root, React.createElement(Harness), raf);
    expect(positions).toHaveLength(0);
    const observerCount = FakeResizeObserver.instances.length;
    expect(observerCount).toBe(1);
    const observer = FakeResizeObserver.instances[0];

    anchorRef.current = env.anchor;
    panelRef.current = env.panel;
    contentRef.current = env.content;
    await renderAndFlush(root, React.createElement(Harness), raf);
    expect(positions.at(-1)).toMatchObject({ left: 50, top: 68, side: 'bottom' });
    expect(observer.observed.has(env.anchor)).toBe(true);
    expect(observer.observed.has(env.panel)).toBe(true);
    expect(observer.observed.has(env.content)).toBe(true);
    expect(FakeResizeObserver.instances.length).toBe(observerCount);

    const replacement = document.createElement('button');
    document.body.appendChild(replacement);
    const previousRect = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this === replacement) return domRect(260, 40, 80, 24);
      return previousRect.call(this);
    };
    anchorRef.current = replacement;
    const countBeforeSwap = positions.length;
    await renderAndFlush(root, React.createElement(Harness), raf);
    expect(positions.length).toBeGreaterThan(countBeforeSwap);
    expect(positions.at(-1)).toMatchObject({ left: 260, top: 68, side: 'bottom' });
    expect(observer.observed.has(replacement)).toBe(true);
    expect(observer.observed.has(env.anchor)).toBe(false);
    expect(FakeResizeObserver.instances.length).toBe(observerCount);
  });
});

describe('useFloatingSurface refresh + observer lifecycle', () => {
  it('refreshKey repositions a stable virtual anchor without rebuilding observers', async () => {
    const env = installPanelHarness({
      anchorTop: 40,
      anchorLeft: 50,
      contentScrollHeight: 100,
      chrome: 0,
      initialMaxHeight: 120,
      initialScrollTop: 0,
    });
    (globalThis as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
    (window as unknown as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
    const raf = installRaf();
    const layer = getFloatingLayer(document);
    const panelRef = { current: env.panel as HTMLElement | null };
    const contentRef = { current: env.content as HTMLElement | null };
    const anchorRect = { x: 50, y: 40, width: 100, height: 30 };
    const virtualAnchor = () => anchorRect;
    const positions: FloatingSurfacePosition[] = [];

    function Harness({ refreshKey }: { refreshKey: number }) {
      useFloatingSurface({
        open: true,
        anchor: virtualAnchor,
        panelRef,
        contentRef,
        layer,
        gap: 4,
        padding: 8,
        refreshKey,
        onPosition: position => positions.push(position),
      });
      return null;
    }
    const root = mount();
    await renderAndFlush(root, React.createElement(Harness, { refreshKey: 0 }), raf);
    expect(positions.at(-1)).toMatchObject({ left: 50, top: 74, side: 'bottom' });
    const observersAfterMount = FakeResizeObserver.instances.length;
    expect(observersAfterMount).toBe(1);

    anchorRect.x = 250;
    anchorRect.y = 120;
    await renderAndFlush(root, React.createElement(Harness, { refreshKey: 1 }), raf);
    expect(positions.at(-1)).toMatchObject({ left: 250, top: 154, side: 'bottom' });
    expect(FakeResizeObserver.instances.length).toBe(observersAfterMount);
  });

  it('observes late/swapped ref anchor, panel and content after render and ignores cross-document anchors', async () => {
    const env = installPanelHarness({
      anchorTop: 40,
      anchorLeft: 50,
      contentScrollHeight: 100,
      chrome: 0,
      initialMaxHeight: 120,
      initialScrollTop: 0,
    });
    (globalThis as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
    (window as unknown as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
    const raf = installRaf();
    const layer = getFloatingLayer(document);
    const anchorRef: RefObject<Element | null> = { current: null };
    const panelRef: RefObject<HTMLElement | null> = { current: null };
    const contentRef: RefObject<HTMLElement | null> = { current: null };
    const positions: FloatingSurfacePosition[] = [];

    function Harness() {
      useFloatingSurface({
        open: true,
        anchor: anchorRef,
        panelRef,
        contentRef,
        layer,
        gap: 4,
        padding: 8,
        onPosition: position => positions.push(position),
      });
      return null;
    }
    const root = mount();
    await renderAndFlush(root, React.createElement(Harness), raf);
    expect(positions).toHaveLength(0);
    const observersAfterMount = FakeResizeObserver.instances.length;
    expect(observersAfterMount).toBe(1);

    // Late attachment after render: same hook instance picks up all targets.
    anchorRef.current = env.anchor;
    panelRef.current = env.panel;
    contentRef.current = env.content;
    await renderAndFlush(root, React.createElement(Harness), raf);
    expect(positions.at(-1)).toMatchObject({ left: 50, top: 68, side: 'bottom' });
    expect(FakeResizeObserver.instances.length).toBe(observersAfterMount);
    const observer = FakeResizeObserver.instances[0];
    expect(observer.observed.has(env.anchor)).toBe(true);
    expect(observer.observed.has(env.panel)).toBe(true);
    expect(observer.observed.has(env.content)).toBe(true);

    // Swapped anchor ref element is observed without tearing down the observer.
    const replacement = document.createElement('button');
    document.body.appendChild(replacement);
    const originalRectFn = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this === replacement) return domRect(300, 40, 80, 24);
      return originalRectFn.call(this);
    };
    anchorRef.current = replacement;
    const countBeforeSwap = positions.length;
    await renderAndFlush(root, React.createElement(Harness), raf);
    expect(positions.length).toBeGreaterThan(countBeforeSwap);
    expect(positions.at(-1)).toMatchObject({ left: 300, top: 68, side: 'bottom' });
    expect(FakeResizeObserver.instances.length).toBe(observersAfterMount);
    expect(observer.observed.has(replacement)).toBe(true);
    expect(observer.observed.has(env.anchor)).toBe(false);

    // Cross-document anchor rect must not be mixed into this layer's space.
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const foreign = frame.contentDocument!.createElement('button');
    frame.contentDocument!.body.appendChild(foreign);
    const countBeforeForeign = positions.length;
    anchorRef.current = foreign;
    await renderAndFlush(root, React.createElement(Harness), raf);
    expect(positions.length).toBe(countBeforeForeign);
  });
});
