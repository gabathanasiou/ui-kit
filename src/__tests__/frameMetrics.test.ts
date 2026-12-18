// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { frameFromParts, observeFrame, readFrame } from '../frameMetrics';

class FakeVisualViewport extends EventTarget {
  offsetLeft = 20;
  offsetTop = 100;
  width = 350;
  height = 500;
  scale = 1.5;
}

const rafQueues = new WeakMap<Window, Array<FrameRequestCallback>>();

function installRaf(win: Window) {
  const queue: FrameRequestCallback[] = [];
  rafQueues.set(win, queue);
  const origRaf = win.requestAnimationFrame;
  const origCancel = win.cancelAnimationFrame;
  win.requestAnimationFrame = ((cb: FrameRequestCallback) => {
    queue.push(cb);
    return queue.length;
  }) as typeof win.requestAnimationFrame;
  win.cancelAnimationFrame = (() => {}) as typeof win.cancelAnimationFrame;
  return {
    flush() {
      const run = queue.splice(0);
      for (const cb of run) cb(0);
    },
    restore() {
      win.requestAnimationFrame = origRaf;
      win.cancelAnimationFrame = origCancel;
    },
  };
}

afterEach(() => {
  delete (window as unknown as { visualViewport?: unknown }).visualViewport;
});

describe('frameFromParts / readFrame', () => {
  it('intersects the visual viewport with safe rails instead of double-subtracting', () => {
    const layout = { x: 0, y: 0, width: 390, height: 844 };
    const visual = { x: 0, y: 0, width: 390, height: 700 };
    const frame = frameFromParts(visual, layout, { left: 0, right: 0, top: 47, bottom: 34 }, 1);
    expect(frame.usable).toEqual({ x: 0, y: 47, width: 390, height: 653 });

    // Paned/panned visual viewport already below the top rail: no extra 47px.
    const panned = frameFromParts({ x: 0, y: 100, width: 390, height: 500 }, layout, { left: 0, right: 0, top: 47, bottom: 34 });
    expect(panned.usable).toEqual({ x: 0, y: 100, width: 390, height: 500 });

    const landscape = frameFromParts({ x: 20, y: 0, width: 350, height: 390 }, layout, { left: 30, right: 20, top: 0, bottom: 21 });
    expect(landscape.usable).toEqual({ x: 30, y: 0, width: 340, height: 390 });
    expect(landscape.scale).toBe(1);
  });

  it('clamps an empty usable box when rails cover the viewport', () => {
    const tiny = frameFromParts({ x: 0, y: 0, width: 100, height: 100 }, { x: 0, y: 0, width: 100, height: 100 }, { left: 60, right: 60, top: 0, bottom: 0 });
    expect(tiny.usable.width).toBe(0);
    expect(tiny.usable.height).toBe(100);
  });

  it('reads visual offsets/scale and layout dimensions from the window', () => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 844 });
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: new FakeVisualViewport() });
    const frame = readFrame(window);
    expect(frame.layout).toEqual({ x: 0, y: 0, width: 390, height: 844 });
    expect(frame.visual).toEqual({ x: 20, y: 100, width: 350, height: 500 });
    expect(frame.scale).toBe(1.5);
    expect(frame.usable).toEqual({ x: 20, y: 100, width: 350, height: 500 });
  });
});

describe('observeFrame', () => {
  it('shares one subscription, coalesces event bursts, and stops when the last consumer leaves', () => {
    const raf = installRaf(window);
    const vv = new FakeVisualViewport();
    vv.addEventListener = EventTarget.prototype.addEventListener.bind(vv);
    vv.removeEventListener = EventTarget.prototype.removeEventListener.bind(vv);
    let adds = 0;
    let removes = 0;
    const origAdd = vv.addEventListener.bind(vv);
    const origRemove = vv.removeEventListener.bind(vv);
    vv.addEventListener = ((...args: Parameters<typeof EventTarget.prototype.addEventListener>) => {
      adds += 1;
      return origAdd(...args);
    }) as typeof vv.addEventListener;
    vv.removeEventListener = ((...args: Parameters<typeof EventTarget.prototype.removeEventListener>) => {
      removes += 1;
      return origRemove(...args);
    }) as typeof vv.removeEventListener;
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: vv });

    const seenA: number[] = [];
    const seenB: number[] = [];
    const stopA = observeFrame(window, frame => seenA.push(frame.visual.width));
    const stopB = observeFrame(window, frame => seenB.push(frame.visual.width));
    expect(seenA).toEqual([350]);
    expect(seenB).toEqual([350]);
    expect(adds).toBe(2); // one vv resize + one vv scroll shared by both consumers

    // Burst without geometry change → no callback on the next frame.
    window.dispatchEvent(new Event('resize'));
    vv.dispatchEvent(new Event('scroll'));
    raf.flush();
    expect(seenA).toEqual([350]);
    expect(seenB).toEqual([350]);

    // Burst with a change → one callback per consumer, not one per event.
    vv.width = 300;
    vv.dispatchEvent(new Event('resize'));
    vv.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('resize'));
    raf.flush();
    expect(seenA).toEqual([350, 300]);
    expect(seenB).toEqual([350, 300]);

    stopA();
    vv.width = 280;
    vv.dispatchEvent(new Event('resize'));
    raf.flush();
    expect(seenA).toEqual([350, 300]);
    expect(seenB).toEqual([350, 300, 280]);

    stopB();
    expect(removes).toBe(adds);
    raf.restore();
  });
});
