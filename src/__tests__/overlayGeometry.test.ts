// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import {
  clientRectsAreVisualRelative,
  localOverlayPoint,
  localOverlayViewportBox,
  overlayLocalPoint,
  overlayOriginFromRect,
  overlaySpaceFromRect,
  overlayViewportPoint,
  readFixedOrigin,
  readOverlayOrigin,
  readOverlaySpace,
  useOverlayOrigin,
  useOverlaySpace,
} from '../overlayGeometry';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function rect(left: number, top: number, width = 0, height = 0): DOMRect {
  return {
    left, top, width, height,
    right: left + width, bottom: top + height,
    x: left, y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

function setRect(el: Element, left: number, top: number): void {
  Object.defineProperty(el, 'getBoundingClientRect', {
    configurable: true,
    value: () => rect(left, top),
  });
}

function setClientBorder(el: Element, clientLeft: number, clientTop: number): void {
  Object.defineProperty(el, 'clientLeft', { configurable: true, value: clientLeft });
  Object.defineProperty(el, 'clientTop', { configurable: true, value: clientTop });
}

const roots: Root[] = [];
afterEach(async () => {
  for (const root of roots.splice(0)) {
    await act(async () => { root.unmount(); });
  }
  document.querySelectorAll('[data-overlay-origin-probe]').forEach(el => el.remove());
  document.body.innerHTML = '';
});

describe('overlay geometry math', () => {
  it('computes a border-box origin with optional client border', () => {
    expect(overlayOriginFromRect({ left: 120, top: 70 })).toEqual({ x: 120, y: 70 });
    expect(overlayOriginFromRect({ left: 120, top: 70 }, 5, 3)).toEqual({ x: 125, y: 73 });
  });

  it('handles negative visual-viewport-style origins', () => {
    const origin = overlayOriginFromRect({ left: -65.5, top: -5.8 }, 2, 1);
    expect(origin).toEqual({ x: -63.5, y: -4.8 });
    const target = { x: 563, y: 224 };
    const local = localOverlayPoint(target, origin);
    expect(local).toEqual({ x: 626.5, y: 228.8 });
    expect({ x: origin.x + local.x, y: origin.y + local.y }).toEqual(target);
  });

  it('keeps a zero origin unchanged and subtracts a shifted origin', () => {
    expect(localOverlayPoint({ x: 40, y: 55 }, { x: 0, y: 0 })).toEqual({ x: 40, y: 55 });
    expect(localOverlayPoint({ x: 563, y: 224 }, { x: 120, y: 70 })).toEqual({ x: 443, y: 154 });
  });

  it('maps through a measured CSS scale (CSS zoom / transformed layers)', () => {
    const space = overlaySpaceFromRect({ left: 0, top: 0, width: 125, height: 125 });
    expect(space).toEqual({ origin: { x: 0, y: 0 }, scale: { x: 1.25, y: 1.25 } });
    expect(localOverlayPoint({ x: 889, y: 346 }, space.origin, space.scale)).toEqual({ x: 711.2, y: 276.8 });
    expect(overlayViewportPoint({ x: 711.2, y: 276.8 }, space.origin, space.scale)).toEqual({ x: 889, y: 346 });
    expect(overlaySpaceFromRect({ left: 10, top: 20, width: 0, height: 0 })).toEqual({
      origin: { x: 10, y: 20 },
      scale: { x: 1, y: 1 },
    });
  });
});

describe('readOverlaySpace + localOverlayViewportBox', () => {
  it('measures a probe inside the panel parent and removes it', () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const original = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this.hasAttribute('data-overlay-origin-probe')) {
        expect(this.parentElement).toBe(host);
        return rect(30, 40, 125, 125);
      }
      return original.call(this);
    };
    try {
      const space = readOverlaySpace(host);
      expect(space).toEqual({ origin: { x: 30, y: 40 }, scale: { x: 1.25, y: 1.25 } });
      expect(host.querySelector('[data-overlay-origin-probe]')).toBeNull();
    } finally {
      HTMLElement.prototype.getBoundingClientRect = original;
      host.remove();
    }
  });

  it('maps the visible viewport box into local CSS space for layout + visual-relative clients', () => {
    const space = { origin: { x: 0, y: 0 }, scale: { x: 1.25, y: 1.25 } };
    expect(localOverlayViewportBox(space, { x: 0, y: 0, width: 1440, height: 900 }, document, window)).toEqual({
      x: 0, y: 0, width: 1152, height: 720,
    });

    const vv = { offsetLeft: 180, offsetTop: 40, scale: 1.25, width: 1152, height: 720 };
    const fakeWin = {
      visualViewport: vv,
      document,
      innerWidth: 1440,
      innerHeight: 900,
      scrollX: 0,
      scrollY: 0,
    } as unknown as Window;
    const html = document.documentElement;
    const original = html.getBoundingClientRect;
    html.getBoundingClientRect = () => rect(-180, -40, 1440, 900);
    try {
      expect(clientRectsAreVisualRelative(document, fakeWin)).toBe(true);
      // Old WebKit: fixed origin client = -offset; visible box = usable (layout).
      expect(localOverlayViewportBox(
        { origin: { x: -180, y: -40 }, scale: { x: 1, y: 1 } },
        { x: 180, y: 40, width: 1152, height: 720 },
        document,
        fakeWin,
      )).toEqual({ x: 180, y: 40, width: 1152, height: 720 });
      // New Safari (fixed follows zoom): probe origin 0; visible viewport = client [0..vv].
      expect(localOverlayViewportBox(
        { origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } },
        { x: 180, y: 40, width: 1152, height: 720 },
        document,
        fakeWin,
      )).toEqual({ x: 0, y: 0, width: 1152, height: 720 });

      // Layout-relative (Chromium / Firefox): html at -scroll; boundary stays usable.
      html.getBoundingClientRect = () => rect(0, -300, 1440, 5000);
      (fakeWin as unknown as { scrollY: number }).scrollY = 300;
      expect(clientRectsAreVisualRelative(document, fakeWin)).toBe(false);
      expect(localOverlayViewportBox(
        { origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } },
        { x: 180, y: 40, width: 1152, height: 720 },
        document,
        fakeWin,
      )).toEqual({ x: 180, y: 40, width: 1152, height: 720 });
    } finally {
      html.getBoundingClientRect = original;
    }
  });

  it('readFixedOrigin returns the fixed 0x0 probe rect and removes it', () => {
    const original = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this.hasAttribute('data-overlay-origin-probe')) return rect(-180, -40);
      return original.call(this);
    };
    try {
      expect(readFixedOrigin(document)).toEqual({ x: -180, y: -40 });
      expect(document.querySelector('[data-overlay-origin-probe]')).toBeNull();
    } finally {
      HTMLElement.prototype.getBoundingClientRect = original;
    }
  });
});

describe('readOverlayOrigin', () => {
  it('uses an explicit positioned/fixed portal padding-box origin', () => {
    const portal = document.createElement('div');
    portal.style.position = 'fixed';
    document.body.appendChild(portal);
    setRect(portal, 120, 70);
    setClientBorder(portal, 5, 3);

    const origin = readOverlayOrigin(portal);
    expect(origin).toEqual({ x: 125, y: 73 });
    expect(overlayLocalPoint({ x: 563, y: 224 }, portal)).toEqual({ x: 438, y: 151 });
  });

  it('compensates a transformed fixed portal (WebKit zoom-style offset)', () => {
    const portal = document.createElement('div');
    portal.style.position = 'fixed';
    portal.style.transform = 'translate(40px, 20px)';
    document.body.appendChild(portal);
    setRect(portal, -65, 70);
    setClientBorder(portal, 2, 1);

    const origin = readOverlayOrigin(portal);
    expect(origin).toEqual({ x: -63, y: 71 });
    const target = { x: 500, y: 300 };
    const local = localOverlayPoint(target, origin);
    expect(overlayLocalPoint(target, portal)).toEqual(local);
    expect({ x: origin.x + local.x, y: origin.y + local.y }).toEqual(target);
  });

  it('falls back to a fixed 0×0 probe for a static portal', () => {
    const portal = document.createElement('div');
    portal.style.position = 'static';
    document.body.appendChild(portal);
    setRect(portal, 999, 999);

    const original = HTMLElement.prototype.getBoundingClientRect;
    let probeStyle: { position: string; pointerEvents: string; visibility: string; connected: boolean } | null = null;
    const beforeChildren = document.body.children.length;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this.hasAttribute('data-overlay-origin-probe')) {
        probeStyle = {
          position: this.style.position,
          pointerEvents: this.style.pointerEvents,
          visibility: this.style.visibility,
          connected: this.isConnected,
        };
        return rect(-32, 18);
      }
      return original.call(this);
    };
    try {
      expect(readOverlayOrigin(portal)).toEqual({ x: -32, y: 18 });
      expect(probeStyle).toEqual({
        position: 'fixed',
        pointerEvents: 'none',
        visibility: 'hidden',
        connected: true,
      });
      expect(document.body.children.length).toBe(beforeChildren);
      expect(document.querySelector('[data-overlay-origin-probe]')).toBeNull();
    } finally {
      HTMLElement.prototype.getBoundingClientRect = original;
    }
  });

  it('probes inside a static portal so a transformed ancestor containing block is measured', () => {
    const ancestor = document.createElement('div');
    ancestor.style.transform = 'translate(40px, 20px)';
    document.body.appendChild(ancestor);
    const portal = document.createElement('div');
    portal.style.position = 'static';
    ancestor.appendChild(portal);

    const original = HTMLElement.prototype.getBoundingClientRect;
    let probeParent: Element | null = null;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this.hasAttribute('data-overlay-origin-probe')) {
        probeParent = this.parentElement;
        return rect(40, 20, 100, 100);
      }
      return original.call(this);
    };
    try {
      expect(readOverlayOrigin(portal)).toEqual({ x: 40, y: 20 });
      expect(probeParent).toBe(portal);
      expect(document.querySelector('[data-overlay-origin-probe]')).toBeNull();
    } finally {
      HTMLElement.prototype.getBoundingClientRect = original;
    }
  });

  it('measures a portal and probe in a popout/iframe document, not the opener', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const popDoc = frame.contentDocument!;
    const popWin = frame.contentWindow as Window & typeof globalThis;

    const portal = popDoc.createElement('div');
    portal.style.position = 'fixed';
    popDoc.body.appendChild(portal);
    setRect(portal, 30, 20);
    setClientBorder(portal, 4, 2);
    expect(readOverlayOrigin(portal)).toEqual({ x: 34, y: 22 });
    expect(overlayLocalPoint({ x: 100, y: 80 }, portal)).toEqual({ x: 66, y: 58 });

    const staticPortal = popDoc.createElement('div');
    staticPortal.style.position = 'static';
    popDoc.body.appendChild(staticPortal);
    const original = popWin.HTMLElement.prototype.getBoundingClientRect;
    popWin.HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this.hasAttribute('data-overlay-origin-probe')) return rect(-12, 34);
      return original.call(this);
    };
    try {
      expect(readOverlayOrigin(staticPortal)).toEqual({ x: -12, y: 34 });
      expect(popDoc.querySelector('[data-overlay-origin-probe]')).toBeNull();
      expect(document.querySelector('[data-overlay-origin-probe]')).toBeNull();
    } finally {
      popWin.HTMLElement.prototype.getBoundingClientRect = original;
      frame.remove();
    }
  });
});

describe('useOverlayOrigin', () => {
  it('tracks measured origin on window resize and visualViewport events, then cleans up', async () => {
    const portal = document.createElement('div');
    portal.style.position = 'fixed';
    document.body.appendChild(portal);
    let left = 120;
    let top = 70;
    Object.defineProperty(portal, 'getBoundingClientRect', {
      configurable: true,
      value: () => rect(left, top),
    });

    const vv = new EventTarget();
    const originalVv = Object.getOwnPropertyDescriptor(window, 'visualViewport');
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: vv });

    let latest = { x: 0, y: 0 };
    let renders = 0;
    function Probe({ target }: { target: Element }) {
      latest = useOverlayOrigin(target);
      renders += 1;
      return null;
    }
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    roots.push(root);
    await act(async () => {
      root.render(React.createElement(Probe, { target: portal }));
    });
    expect(latest).toEqual({ x: 120, y: 70 });
    const rendersAfterMount = renders;

    const unchanged = latest;
    await act(async () => { window.dispatchEvent(new Event('resize')); });
    expect(latest).toBe(unchanged);
    expect(renders).toBe(rendersAfterMount);

    left = 150;
    top = 90;
    await act(async () => { window.dispatchEvent(new Event('resize')); });
    expect(latest).toEqual({ x: 150, y: 90 });

    left = 160;
    await act(async () => { vv.dispatchEvent(new Event('scroll')); });
    expect(latest).toEqual({ x: 160, y: 90 });

    top = 100;
    await act(async () => { vv.dispatchEvent(new Event('resize')); });
    expect(latest).toEqual({ x: 160, y: 100 });

    await act(async () => { root.unmount(); });
    roots.pop();
    const afterUnmount = latest;
    left = 999;
    window.dispatchEvent(new Event('resize'));
    vv.dispatchEvent(new Event('scroll'));
    vv.dispatchEvent(new Event('resize'));
    expect(latest).toBe(afterUnmount);

    if (originalVv) Object.defineProperty(window, 'visualViewport', originalVv);
    else delete (window as unknown as { visualViewport?: VisualViewport }).visualViewport;
  });

  it('uses the active popout document and its window listeners', async () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const popDoc = frame.contentDocument!;
    const popWin = frame.contentWindow as Window & typeof globalThis;
    let left = -12;
    let top = 34;
    const original = popWin.HTMLElement.prototype.getBoundingClientRect;
    popWin.HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this.hasAttribute('data-overlay-origin-probe')) return rect(left, top);
      return original.call(this);
    };
    const vv = new EventTarget();
    Object.defineProperty(popWin, 'visualViewport', { configurable: true, value: vv });

    let latest = { x: 0, y: 0 };
    function Probe({ doc }: { doc: Document }) {
      latest = useOverlayOrigin(null, doc);
      return null;
    }
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    roots.push(root);
    try {
      await act(async () => {
        root.render(React.createElement(Probe, { doc: popDoc }));
      });
      expect(latest).toEqual({ x: -12, y: 34 });

      left = -20;
      await act(async () => { popWin.dispatchEvent(new Event('resize')); });
      expect(latest).toEqual({ x: -20, y: 34 });

      top = 50;
      await act(async () => { vv.dispatchEvent(new Event('scroll')); });
      expect(latest).toEqual({ x: -20, y: 50 });

      await act(async () => { root.unmount(); });
      roots.pop();
      const afterUnmount = latest;
      left = 100;
      popWin.dispatchEvent(new Event('resize'));
      expect(latest).toBe(afterUnmount);
    } finally {
      popWin.HTMLElement.prototype.getBoundingClientRect = original;
      frame.remove();
    }
  });
});

class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  readonly observed = new Set<Element>();
  constructor(private readonly callback: ResizeObserverCallback) {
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
  trigger(): void {
    this.callback([], this as unknown as ResizeObserver);
  }
}

describe('reactive portal measurement (scroll + containing-block resize)', () => {
  const originalRO = (globalThis as { ResizeObserver?: unknown }).ResizeObserver;
  const originalWinRO = (window as unknown as { ResizeObserver?: unknown }).ResizeObserver;

  afterEach(() => {
    if (originalRO === undefined) delete (globalThis as { ResizeObserver?: unknown }).ResizeObserver;
    else (globalThis as { ResizeObserver?: unknown }).ResizeObserver = originalRO;
    if (originalWinRO === undefined) delete (window as unknown as { ResizeObserver?: unknown }).ResizeObserver;
    else (window as unknown as { ResizeObserver?: unknown }).ResizeObserver = originalWinRO;
    FakeResizeObserver.instances = [];
  });

  function installFakeResizeObserver(): void {
    (globalThis as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
    (window as unknown as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
  }

  it('useOverlaySpace re-measures after scroll and containing-block resize, then disconnects', async () => {
    installFakeResizeObserver();
    const host = document.createElement('div');
    host.style.transform = 'translate(10px, 0px)';
    document.body.appendChild(host);
    let left = 30;
    let top = 40;
    let size = 125;
    const original = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this.hasAttribute('data-overlay-origin-probe')) return rect(left, top, size, size);
      return original.call(this);
    };

    let latest = { origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } };
    function Probe({ target }: { target: Element }) {
      latest = useOverlaySpace(target);
      return null;
    }
    const mount = document.createElement('div');
    document.body.appendChild(mount);
    const root = createRoot(mount);
    roots.push(root);
    try {
      await act(async () => {
        root.render(React.createElement(Probe, { target: host }));
      });
      expect(latest).toEqual({ origin: { x: 30, y: 40 }, scale: { x: 1.25, y: 1.25 } });
      const observer = FakeResizeObserver.instances[0];
      expect(observer.observed.has(host)).toBe(true);

      left = 50;
      top = 60;
      await act(async () => { document.dispatchEvent(new Event('scroll')); });
      expect(latest).toEqual({ origin: { x: 50, y: 60 }, scale: { x: 1.25, y: 1.25 } });

      left = 70;
      top = 80;
      size = 150;
      await act(async () => { observer.trigger(); });
      expect(latest).toEqual({ origin: { x: 70, y: 80 }, scale: { x: 1.5, y: 1.5 } });

      await act(async () => { root.unmount(); });
      roots.pop();
      expect(observer.observed.size).toBe(0);
    } finally {
      HTMLElement.prototype.getBoundingClientRect = original;
    }
  });

  it('useOverlayOrigin observes a transformed ancestor and follows portal scroll movement', async () => {
    installFakeResizeObserver();
    const ancestor = document.createElement('div');
    ancestor.style.transform = 'translate(40px, 20px)';
    document.body.appendChild(ancestor);
    const portal = document.createElement('div');
    portal.style.position = 'static';
    ancestor.appendChild(portal);
    let left = 40;
    let top = 20;
    const original = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
      if (this.hasAttribute('data-overlay-origin-probe')) return rect(left, top, 100, 100);
      return original.call(this);
    };

    let latest = { x: 0, y: 0 };
    function Probe({ target }: { target: Element }) {
      latest = useOverlayOrigin(target);
      return null;
    }
    const mount = document.createElement('div');
    document.body.appendChild(mount);
    const root = createRoot(mount);
    roots.push(root);
    try {
      await act(async () => {
        root.render(React.createElement(Probe, { target: portal }));
      });
      expect(latest).toEqual({ x: 40, y: 20 });
      const observer = FakeResizeObserver.instances[0];
      expect(observer.observed.has(ancestor)).toBe(true);

      left = 15;
      top = 25;
      await act(async () => { document.dispatchEvent(new Event('scroll')); });
      expect(latest).toEqual({ x: 15, y: 25 });

      left = 55;
      top = 65;
      await act(async () => { observer.trigger(); });
      expect(latest).toEqual({ x: 55, y: 65 });
    } finally {
      HTMLElement.prototype.getBoundingClientRect = original;
    }
  });

  it('an inert document (next-engine disabled hook) measures once and observes nothing', async () => {
    installFakeResizeObserver();
    const inert = { body: null } as unknown as Document;
    let latest = { origin: { x: 9, y: 9 }, scale: { x: 9, y: 9 } };
    function Probe() {
      latest = useOverlaySpace(null, inert);
      return null;
    }
    const mount = document.createElement('div');
    document.body.appendChild(mount);
    const root = createRoot(mount);
    roots.push(root);
    await act(async () => {
      root.render(React.createElement(Probe));
    });
    expect(latest).toEqual({ origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } });
    expect(FakeResizeObserver.instances).toHaveLength(0);
  });
});
