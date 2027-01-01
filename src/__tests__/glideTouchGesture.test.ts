import { describe, expect, it } from 'vitest';

// @ts-expect-error Vendored JS gesture helper has no declaration file in the kit TS graph.
import { createStylusPanScroll, createTouchGesture, isStylusPanActive, isTouchHandleTarget, isTouchPointerEvent, isTouchSelectedLocation, TOUCH_CLICK_SUPPRESS_MS, TOUCH_CONTEXT_SUPPRESS_MS, TOUCH_HOLD_MS, TOUCH_MOVE_THRESHOLD } from '../../vendor/glide-data-grid/dist/esm/internal/data-grid/touch-gesture.js';

interface PointerLike {
  clientX: number;
  clientY: number;
  pointerId?: number;
  pointerType?: string;
  isPrimary?: boolean;
  target?: unknown;
}

const gridTarget = { name: 'grid-surface' };
const otherTarget = { name: 'other-grid-or-menu' };

function makeHarness(
  opts: {
    holdSelected?: boolean;
    owns?: (target: unknown) => boolean;
  } = {},
) {
  let clock = 1_000;
  let nextTimer = 0;
  const timers = new Map<number, { at: number; fn: () => void }>();
  const calls = {
    holds: [] as Array<{ x: number; y: number; elapsed: number }>,
    taps: [] as Array<{ startX: number; startY: number; x: number; y: number; holdFired: boolean }>,
    aborts: [] as Array<{ reason: string; x: number; y: number }>,
  };
  const g = createTouchGesture({
    now: () => clock,
    setTimer: (fn: () => void, ms: number) => {
      const id = ++nextTimer;
      timers.set(id, { at: clock + ms, fn });
      return id;
    },
    clearTimer: (id: number) => {
      timers.delete(id);
    },
    isOwnedTarget: opts.owns,
    onHold: (detail: { x: number; y: number; elapsed: number }) => {
      calls.holds.push(detail);
      return opts.holdSelected ?? true;
    },
    onTap: (detail: { startX: number; startY: number; x: number; y: number; holdFired: boolean }) => {
      calls.taps.push(detail);
    },
    onAbort: (detail: { reason: string; x: number; y: number }) => {
      calls.aborts.push(detail);
    },
  });

  const advance = (ms: number) => {
    clock += ms;
    let fired = true;
    while (fired) {
      fired = false;
      for (const [id, timer] of [...timers]) {
        if (timer.at <= clock) {
          timers.delete(id);
          timer.fn();
          fired = true;
        }
      }
    }
  };
  /* Move the clock without firing timers (background-throttled timer case). */
  const jumpClock = (ms: number) => {
    clock += ms;
  };

  const ev = (
    x = 10,
    y = 10,
    pointerId = 1,
    extra: Partial<PointerLike> = {},
  ): PointerLike => ({
    clientX: x,
    clientY: y,
    pointerId,
    pointerType: 'touch',
    isPrimary: true,
    target: gridTarget,
    ...extra,
  });

  const click = (x = 10, y = 10, target: unknown = gridTarget, pointerType = 'touch') => ({
    clientX: x,
    clientY: y,
    target,
    pointerType,
  });

  return { g, calls, advance, jumpClock, ev, click };
}

describe('touch gesture guards', () => {
  it('detects touch/pen pointer events and handle-owner targets without instanceof', () => {
    expect(isTouchPointerEvent({ pointerType: 'touch', clientX: 1, clientY: 2 })).toBe(true);
    expect(isTouchPointerEvent({ pointerType: 'pen', button: 0 })).toBe(true);
    expect(isTouchPointerEvent({ pointerType: 'pen', isPrimary: true, clientX: 1 })).toBe(true);
    expect(isTouchPointerEvent({ pointerType: 'mouse', button: 0 })).toBe(false);
    expect(isTouchPointerEvent({ button: 0, clientX: 1, clientY: 2 })).toBe(false);
    expect(isTouchPointerEvent({ changedTouches: [], touches: [] })).toBe(true);
    expect(isTouchHandleTarget({
      closest: (selector: string) => (selector === '[data-glide-touch-handle]' ? {} : null),
    })).toBe(true);
    expect(isTouchHandleTarget({ closest: () => null })).toBe(false);
    expect(isTouchHandleTarget(null)).toBe(false);
  });

  it('matches only a selected cell, range, range stack or selected header column', () => {
    const selection = {
      current: {
        cell: [2, 1],
        range: { x: 1, y: 1, width: 2, height: 1 },
        rangeStack: [{ x: 4, y: 4, width: 1, height: 1 }],
      },
      columns: { hasIndex: (idx: number) => idx === 0 },
      rows: { hasIndex: () => false },
    };
    expect(isTouchSelectedLocation(selection, { kind: 'cell', location: [2, 1] })).toBe(true);
    expect(isTouchSelectedLocation(selection, { kind: 'cell', location: [1, 1] })).toBe(true);
    expect(isTouchSelectedLocation(selection, { kind: 'cell', location: [3, 1] })).toBe(false);
    expect(isTouchSelectedLocation(selection, { kind: 'cell', location: [4, 4] })).toBe(true);
    expect(isTouchSelectedLocation(selection, { kind: 'header', location: [0, -1] })).toBe(true);
    expect(isTouchSelectedLocation(selection, { kind: 'header', location: [1, -1] })).toBe(false);
    // A selected row/column is not a selected cell/range for touch holds.
    expect(isTouchSelectedLocation(selection, { kind: 'cell', location: [0, 0] })).toBe(false);
    expect(isTouchSelectedLocation(null, { kind: 'cell', location: [0, 0] })).toBe(false);
  });
});

describe('touch gesture timing', () => {
  it('delivers one synchronous tap within the movement threshold and cancels the hold timer', () => {
    const { g, calls, advance, ev } = makeHarness({ holdSelected: true });
    expect(g.pointerDown(ev(), true)).toBe(true);
    advance(TOUCH_MOVE_THRESHOLD - 1);
    g.pointerMove(ev(10 + TOUCH_MOVE_THRESHOLD - 1, 10));
    expect(calls.aborts).toHaveLength(0);
    advance(TOUCH_MOVE_THRESHOLD - 1);
    expect(g.pointerUp(ev(10 + TOUCH_MOVE_THRESHOLD - 1, 10)).type).toBe('tap');
    expect(calls.taps).toEqual([
      expect.objectContaining({ startX: 10, startY: 10, x: 10 + TOUCH_MOVE_THRESHOLD - 1, holdFired: false }),
    ]);
    expect(calls.holds).toHaveLength(0);
    expect(calls.aborts).toHaveLength(0);
    // The release cleared the hold timer: nothing fires later.
    advance(TOUCH_HOLD_MS + 200);
    expect(calls.holds).toHaveLength(0);
    // A duplicate pointerup after release is ignored.
    expect(g.pointerUp(ev()).type).toBe('ignored');
    expect(calls.taps).toHaveLength(1);
  });

  it('aborts past the movement threshold and clears the pending hold', () => {
    const { g, calls, advance, ev } = makeHarness({ holdSelected: true });
    g.pointerDown(ev(), true);
    advance(300);
    g.pointerMove(ev(10 + TOUCH_MOVE_THRESHOLD + 0.1, 10));
    expect(calls.aborts.map(a => a.reason)).toEqual(['move']);
    expect(g.isActive()).toBe(false);
    advance(TOUCH_HOLD_MS + 200);
    expect(calls.holds).toHaveLength(0);
    expect(g.pointerUp(ev(10 + TOUCH_MOVE_THRESHOLD + 0.1, 10)).type).toBe('ignored');
    expect(calls.taps).toHaveLength(0);
  });

  it('allows a threshold-length tap jiggle with fractional viewport coordinates (no floating-point abort)', () => {
    const { g, calls, ev } = makeHarness({ holdSelected: true });
    // 12.5px text scale puts Description at a fractional x; x+10 subtracts to
    // 10.000000000000114 in binary floating point (the Lemon jiggly-tap regression).
    const x = 1 + 900 * (12.5 / 11);
    expect((x + 10) - x).toBeGreaterThan(TOUCH_MOVE_THRESHOLD);
    g.pointerDown(ev(x, 154), true);
    g.pointerMove(ev(x + 10, 154));
    expect(calls.aborts).toHaveLength(0);
    expect(g.pointerUp(ev(x + 10, 154)).type).toBe('tap');
    expect(calls.taps).toHaveLength(1);
    // A genuine scroll movement past the threshold still cancels.
    g.pointerDown(ev(x, 154), true);
    g.pointerMove(ev(x + TOUCH_MOVE_THRESHOLD + 5, 154));
    expect(calls.aborts.map(a => a.reason)).toEqual(['move']);
  });

  it('aborts a release whose finger ended outside the threshold even without a pointermove', () => {
    const { g, calls, ev } = makeHarness();
    g.pointerDown(ev(), true);
    expect(g.pointerUp(ev(10 + TOUCH_MOVE_THRESHOLD + 1, 10)).type).toBe('aborted');
    expect(calls.taps).toHaveLength(0);
    expect(calls.aborts.map(a => a.reason)).toEqual(['move']);
  });

  it('fires a selected hold exactly at the threshold, consumes the release and preserves chained suppression across touchend cleanup', () => {
    const { g, calls, advance, ev, click } = makeHarness({
      holdSelected: true,
      owns: target => target === gridTarget,
    });
    g.pointerDown(ev(100, 200), true);
    advance(TOUCH_HOLD_MS - 1);
    expect(calls.holds).toHaveLength(0);
    advance(1);
    expect(calls.holds).toHaveLength(1);
    expect(calls.holds[0]).toMatchObject({ x: 100, y: 200, elapsed: TOUCH_HOLD_MS });
    // Still held: native context menu is suppressed for this grid only, never for mouse right-click.
    expect(g.shouldSuppressContextMenu(click(100, 200, gridTarget))).toBe(true);
    expect(g.shouldSuppressContextMenu(click(100, 200, gridTarget, 'mouse'))).toBe(false);
    expect(g.shouldSuppressContextMenu(click(100, 200, otherTarget))).toBe(false);
    expect(g.pointerUp(ev(100, 200)).type).toBe('consumed');
    expect(calls.holds).toHaveLength(1);
    expect(calls.taps).toHaveLength(0);
    // Browser order is pointerup → touchend → click. Touchend cleanup must NOT
    // clear the click suppression set by the consumed hold.
    expect(g.abort('cancel', null, true)).toBe(false);
    expect(g.hasTouchPointers()).toBe(false);
    expect(g.consumeClick(click(100, 200, gridTarget))).toBe(true);
    expect(g.consumeClick(click(100, 200, gridTarget))).toBe(false);
    // Late native duplicates remain suppressed until the context window expires.
    expect(g.shouldSuppressContextMenu(click(100, 200, gridTarget))).toBe(true);
    advance(TOUCH_CONTEXT_SUPPRESS_MS + 1);
    expect(g.shouldSuppressContextMenu(click(100, 200, gridTarget))).toBe(false);
  });

  it('keeps suppression bounded to the owning grid', () => {
    const a = makeHarness({ holdSelected: true, owns: target => target === gridTarget });
    const b = makeHarness({ holdSelected: true, owns: target => target === otherTarget });
    a.g.pointerDown(a.ev(50, 60), true);
    a.advance(TOUCH_HOLD_MS);
    a.g.pointerUp(a.ev(50, 60));
    // The same point on another grid/menu is never swallowed by grid A.
    expect(a.g.consumeClick(a.click(50, 60, otherTarget))).toBe(false);
    expect(b.g.consumeClick(b.click(50, 60, otherTarget))).toBe(false);
    // A suppressed event belonging to grid A is still claimed once.
    expect(a.g.consumeClick(a.click(50, 60, gridTarget))).toBe(true);
  });

  it('treats an unselected hold as an ordinary tap with only late native-context suppression', () => {
    const { g, calls, advance, ev, click } = makeHarness({ holdSelected: false });
    g.pointerDown(ev(40, 80), true);
    advance(TOUCH_HOLD_MS);
    expect(calls.holds).toHaveLength(1);
    expect(g.pointerUp(ev(40, 80)).type).toBe('tap');
    expect(calls.taps).toHaveLength(1);
    expect(calls.taps[0].holdFired).toBe(true);
    expect(g.consumeClick(click(40, 80))).toBe(false);
    expect(g.shouldSuppressContextMenu(click(40, 80))).toBe(true);
    advance(TOUCH_CONTEXT_SUPPRESS_MS + 1);
    expect(g.shouldSuppressContextMenu(click(40, 80))).toBe(false);
  });

  it('clears suppression after its window and on a fresh eligible primary touch', () => {
    const { g, advance, ev, click } = makeHarness({ holdSelected: true, owns: target => target === gridTarget });
    g.pointerDown(ev(70, 70), true);
    advance(TOUCH_HOLD_MS);
    g.pointerUp(ev(70, 70));
    advance(TOUCH_CLICK_SUPPRESS_MS + 1);
    expect(g.consumeClick(click(70, 70))).toBe(false);

    g.pointerDown(ev(70, 70, 2), true);
    advance(TOUCH_HOLD_MS);
    g.pointerUp(ev(70, 70, 2));
    // A fresh eligible primary touch/tap invalidates the old suppression.
    g.pointerDown(ev(80, 80, 3), true);
    expect(g.consumeClick(click(70, 70))).toBe(false);
    expect(g.pointerUp(ev(80, 80, 3)).type).toBe('tap');
    expect(g.shouldSuppressContextMenu(click(70, 70))).toBe(false);
  });

  it('syncs a hold that becomes due at release when the timer was delayed', () => {
    const { g, calls, jumpClock, ev } = makeHarness({ holdSelected: true });
    g.pointerDown(ev(5, 5), true);
    // Advance the injected clock without firing timers (background-throttled timer).
    jumpClock(TOUCH_HOLD_MS + 50);
    expect(g.pointerUp(ev(5, 5)).type).toBe('consumed');
    expect(calls.holds).toHaveLength(1);
    expect(calls.taps).toHaveLength(0);
  });
});

describe('pen gesture parity', () => {
  it('gives pen the same qualified tap, movement threshold, hold and context suppression as touch', () => {
    const { g, calls, advance, ev, click } = makeHarness({
      holdSelected: true,
      owns: target => target === gridTarget,
    });
    const pen = (x = 10, y = 10, pointerId = 1, extra: Partial<PointerLike> = {}) =>
      ev(x, y, pointerId, { pointerType: 'pen', ...extra });

    // Qualified tap with a sub-threshold jiggle.
    expect(g.pointerDown(pen(20, 30, 7), true)).toBe(true);
    expect(g.shouldSuppressContextMenu(click(20, 30, gridTarget, 'pen'))).toBe(true);
    expect(g.shouldSuppressContextMenu(click(20, 30, gridTarget, 'mouse'))).toBe(false);
    g.pointerMove(pen(24, 33, 7));
    advance(TOUCH_HOLD_MS - 1);
    expect(g.pointerUp(pen(24, 33, 7)).type).toBe('tap');
    expect(calls.taps).toHaveLength(1);
    expect(calls.taps[0]).toMatchObject({ startX: 20, startY: 30, x: 24, y: 33, holdFired: false });
    expect(calls.holds).toHaveLength(0);

    // A pen drag past the threshold aborts and never activates.
    g.pointerDown(pen(40, 40, 8), true);
    g.pointerMove(pen(40 + TOUCH_MOVE_THRESHOLD + 0.1, 40, 8));
    expect(calls.aborts.map(a => a.reason)).toEqual(['move']);
    expect(g.pointerUp(pen(60, 40, 8)).type).toBe('ignored');
    expect(calls.taps).toHaveLength(1);

    // Stationary pen hold on a selected cell routes context once and consumes release.
    g.pointerDown(pen(100, 200, 9), true);
    advance(TOUCH_HOLD_MS);
    expect(calls.holds).toHaveLength(1);
    expect(calls.holds[0]).toMatchObject({ x: 100, y: 200, elapsed: TOUCH_HOLD_MS });
    expect(g.shouldSuppressContextMenu(click(100, 200, gridTarget, 'pen'))).toBe(true);
    expect(g.shouldSuppressContextMenu(click(100, 200, otherTarget, 'pen'))).toBe(false);
    expect(g.shouldSuppressContextMenu(click(100, 200, gridTarget, 'mouse'))).toBe(false);
    expect(g.pointerUp(pen(100, 200, 9)).type).toBe('consumed');
    expect(g.consumeClick(click(100, 200, gridTarget, 'pen'))).toBe(true);
    expect(calls.taps).toHaveLength(1);
    advance(TOUCH_CONTEXT_SUPPRESS_MS + 1);
    expect(g.shouldSuppressContextMenu(click(100, 200, gridTarget, 'pen'))).toBe(false);
  });

  it('cancels a pen gesture on pointercancel, a mixed pen+finger pointer, or a pinch, then recovers', () => {
    const cancel = makeHarness({ holdSelected: true });
    cancel.g.pointerDown(cancel.ev(20, 20, 1, { pointerType: 'pen' }), true);
    cancel.advance(200);
    expect(cancel.g.pointerCancel(cancel.ev(20, 20, 1, { pointerType: 'pen' }))).toBe(true);
    expect(cancel.calls.aborts.map(a => a.reason)).toEqual(['cancel']);
    cancel.advance(TOUCH_HOLD_MS + 100);
    expect(cancel.calls.holds).toHaveLength(0);
    expect(cancel.calls.taps).toHaveLength(0);

    // A finger arriving during a pen gesture is a multi-pointer gesture:
    // abort the pen, do not start a tap from the finger.
    const mixed = makeHarness({ holdSelected: true });
    expect(mixed.g.pointerDown(mixed.ev(10, 10, 2, { pointerType: 'pen' }), true)).toBe(true);
    mixed.advance(150);
    expect(mixed.g.pointerDown(mixed.ev(40, 40, 3, { pointerType: 'touch' }), true)).toBe(false);
    expect(mixed.calls.aborts.map(a => a.reason)).toEqual(['multi-touch']);
    expect(mixed.g.isActive()).toBe(false);
    mixed.advance(TOUCH_HOLD_MS + 100);
    expect(mixed.calls.holds).toHaveLength(0);
    expect(mixed.g.pointerUp(mixed.ev(10, 10, 2, { pointerType: 'pen' })).type).toBe('ignored');
    // Recovery: the next pen tap works normally.
    expect(mixed.g.pointerDown(mixed.ev(30, 30, 4, { pointerType: 'pen' }), true)).toBe(true);
    expect(mixed.g.pointerUp(mixed.ev(30, 30, 4, { pointerType: 'pen' })).type).toBe('tap');
    expect(mixed.calls.taps).toHaveLength(1);

    // Passive multi-touch abort also cancels a pending pen hold.
    const pinch = makeHarness({ holdSelected: true });
    pinch.g.pointerDown(pinch.ev(15, 15, 5, { pointerType: 'pen' }), true);
    pinch.advance(100);
    expect(pinch.g.abort('multi-touch', { touches: { length: 2 } })).toBe(true);
    pinch.advance(TOUCH_HOLD_MS + 100);
    expect(pinch.calls.holds).toHaveLength(0);
    expect(pinch.g.pointerDown(pinch.ev(35, 35, 6, { pointerType: 'pen' }), true)).toBe(true);
    expect(pinch.g.pointerUp(pinch.ev(35, 35, 6, { pointerType: 'pen' })).type).toBe('tap');
    expect(pinch.calls.taps).toHaveLength(1);
  });
});

describe('stylus pan fallback', () => {
  const makeScroller = (init: Partial<{
    scrollLeft: number;
    scrollTop: number;
    scrollWidth: number;
    clientWidth: number;
    scrollHeight: number;
    clientHeight: number;
  }> = {}) => ({
    scrollLeft: 0,
    scrollTop: 0,
    scrollWidth: 400,
    clientWidth: 200,
    scrollHeight: 1000,
    clientHeight: 400,
    ...init,
  });
  const penEv = (x: number, y: number, extra: Partial<PointerLike> = {}) => ({
    clientX: x,
    clientY: y,
    pointerId: 11,
    pointerType: 'pen',
    isPrimary: true,
    ...extra,
  });

  it('only tracks a primary pen on a scrollable scroller (never touch or mouse)', () => {
    const pan = createStylusPanScroll();
    const scroller = makeScroller();
    expect(pan.start({ ...penEv(10, 10), pointerType: 'touch' }, scroller)).toBe(false);
    expect(pan.start({ ...penEv(10, 10), pointerType: 'mouse' }, scroller)).toBe(false);
    expect(pan.start(penEv(10, 10, { isPrimary: false }), scroller)).toBe(false);
    expect(pan.start(penEv(10, 10), null)).toBe(false);
    expect(pan.start(penEv(10, 10), makeScroller({ scrollHeight: 400, scrollWidth: 200 }))).toBe(false);
    expect(pan.isTracking()).toBe(false);
    // A non-overflowing axis clamps at its edge while the other still pans.
    const horizontalOnly = makeScroller({ scrollHeight: 400, scrollWidth: 400 });
    expect(pan.start(penEv(100, 200), horizontalOnly)).toBe(true);
    expect(isStylusPanActive(horizontalOnly)).toBe(false);
    pan.move(penEv(60, 200));
    expect(isStylusPanActive(horizontalOnly)).toBe(true);
    expect(pan.end(penEv(60, 200))).toBe(true);
    expect(isStylusPanActive(horizontalOnly)).toBe(false);
    expect(horizontalOnly.scrollLeft).toBe(30);
    expect(horizontalOnly.scrollTop).toBe(0);
  });

  it('pans after the movement threshold (slop does not scroll), clamps at both edges', () => {
    const pan = createStylusPanScroll();
    const scroller = makeScroller();
    expect(pan.start(penEv(100, 200), scroller)).toBe(true);
    // Sub-threshold jiggle is a tap, not a pan.
    expect(pan.move(penEv(104, 205))).toBe(false);
    expect(scroller.scrollLeft).toBe(0);
    expect(scroller.scrollTop).toBe(0);
    expect(isStylusPanActive(scroller)).toBe(false);
    // First move past the threshold arms at the threshold boundary; the
    // movement inside the slop never scrolls.
    expect(pan.move(penEv(100, 180))).toBe(false);
    expect(scroller.scrollTop).toBe(0);
    expect(isStylusPanActive(scroller)).toBe(true);
    expect(isStylusPanActive(makeScroller())).toBe(false);
    expect(pan.move(penEv(100, 170))).toBe(true);
    expect(scroller.scrollTop).toBe(20);
    // Reversing towards/past the origin clamps at 0 instead of going negative.
    expect(pan.move(penEv(100, 200))).toBe(true);
    expect(scroller.scrollTop).toBe(0);
    expect(pan.move(penEv(100, 260))).toBe(false);
    expect(scroller.scrollTop).toBe(0);
    // Horizontal pan and both max edges.
    expect(pan.move(penEv(60, 200))).toBe(true);
    expect(scroller.scrollLeft).toBe(40);
    expect(pan.move(penEv(-400, 200))).toBe(true);
    expect(scroller.scrollLeft).toBe(200);
    expect(pan.move(penEv(-400, -700))).toBe(true);
    expect(scroller.scrollTop).toBe(600);
    expect(pan.end(penEv(-400, -700))).toBe(true);
    expect(pan.isTracking()).toBe(false);
    expect(isStylusPanActive(scroller)).toBe(false);
  });

  it('flushes a single-move pen drag on release and ignores a sub-threshold jiggle release', () => {
    const pan = createStylusPanScroll();
    const scroller = makeScroller();
    expect(pan.start(penEv(100, 200), scroller)).toBe(true);
    pan.move(penEv(100, 160));
    expect(pan.end(penEv(100, 160))).toBe(true);
    expect(scroller.scrollTop).toBe(30);

    const jiggleScroller = makeScroller();
    expect(pan.start(penEv(100, 200), jiggleScroller)).toBe(true);
    pan.move(penEv(104, 203));
    expect(pan.end(penEv(104, 203))).toBe(false);
    expect(jiggleScroller.scrollTop).toBe(0);
  });

  it('never adds manual scroll when the browser pans natively (no double scroll)', () => {
    const pan = createStylusPanScroll();
    const scroller = makeScroller();
    expect(pan.start(penEv(100, 200), scroller)).toBe(true);
    expect(pan.move(penEv(100, 170))).toBe(false); // armed
    expect(isStylusPanActive(scroller)).toBe(true);
    // The browser pans the scroller natively on its own.
    scroller.scrollTop = 25;
    expect(pan.move(penEv(100, 140))).toBe(false);
    expect(scroller.scrollTop).toBe(25);
    expect(isStylusPanActive(scroller)).toBe(false);
    // Subsequent moves stay native-only.
    expect(pan.move(penEv(100, 100))).toBe(false);
    scroller.scrollTop = 80;
    expect(pan.end(penEv(100, 100))).toBe(false);
    expect(scroller.scrollTop).toBe(80);
    expect(isStylusPanActive(scroller)).toBe(false);
  });

  it('cancels a pen pan without flushing on pointercancel/reset and ignores other pointers', () => {
    const pan = createStylusPanScroll();
    const scroller = makeScroller();
    expect(pan.start(penEv(100, 200), scroller)).toBe(true);
    pan.move(penEv(100, 170));
    pan.move(penEv(100, 160));
    expect(scroller.scrollTop).toBe(30);
    expect(isStylusPanActive(scroller)).toBe(true);
    // Another pointer's up/cancel never clears the active pen pan.
    expect(pan.cancel(penEv(100, 160, { pointerId: 99 }))).toBe(false);
    expect(pan.end(penEv(100, 160, { pointerId: 99 }))).toBe(false);
    expect(pan.isTracking()).toBe(true);
    expect(isStylusPanActive(scroller)).toBe(true);
    expect(pan.cancel(penEv(100, 160))).toBe(true);
    expect(pan.isTracking()).toBe(false);
    expect(scroller.scrollTop).toBe(30);
    expect(isStylusPanActive(scroller)).toBe(false);

    expect(pan.start(penEv(100, 200), scroller)).toBe(true);
    pan.move(penEv(100, 170));
    expect(isStylusPanActive(scroller)).toBe(true);
    pan.reset();
    expect(pan.isTracking()).toBe(false);
    expect(isStylusPanActive(scroller)).toBe(false);
    expect(pan.move(penEv(100, 150))).toBe(false);
    expect(pan.end(penEv(100, 150))).toBe(false);
  });
});

describe('touch gesture cancellation and recovery', () => {
  it('aborts a pending hold on pointercancel, does not fire it later, and aborts the whole release', () => {
    const { g, calls, advance, ev } = makeHarness({ holdSelected: true });
    g.pointerDown(ev(20, 20), true);
    advance(200);
    expect(g.pointerCancel(ev(20, 20))).toBe(true);
    expect(calls.aborts.map(a => a.reason)).toEqual(['cancel']);
    expect(g.isActive()).toBe(false);
    expect(g.hasTouchPointers()).toBe(false);
    advance(TOUCH_HOLD_MS + 200);
    expect(calls.holds).toHaveLength(0);
    expect(g.pointerUp(ev(20, 20)).type).toBe('ignored');
    expect(calls.taps).toHaveLength(0);
  });

  it('ignores a cancel for another pointer while keeping the active pointer alive', () => {
    const { g, calls, ev } = makeHarness();
    g.pointerDown(ev(10, 10, 1), true);
    expect(g.pointerCancel(ev(99, 99, 2))).toBe(false);
    expect(g.pointerUp(ev(10, 10, 1)).type).toBe('tap');
    expect(calls.taps).toHaveLength(1);
  });

  it('aborts a pending hold on a second finger (isPrimary false) and on a passive touchstart pinch', () => {
    const pinch = makeHarness({ holdSelected: true });
    pinch.g.pointerDown(pinch.ev(30, 30, 1), true);
    pinch.advance(180);
    expect(pinch.g.pointerDown(pinch.ev(60, 40, 2, { isPrimary: false }), true)).toBe(false);
    expect(pinch.calls.aborts.map(a => a.reason)).toEqual(['multi-touch']);
    pinch.advance(TOUCH_HOLD_MS + 200);
    expect(pinch.calls.holds).toHaveLength(0);
    expect(pinch.g.pointerUp(pinch.ev(30, 30, 1)).type).toBe('ignored');

    const touchstart = makeHarness({ holdSelected: true });
    touchstart.g.pointerDown(touchstart.ev(30, 30, 1), true);
    touchstart.advance(100);
    expect(touchstart.g.abort('multi-touch', { touches: { length: 2 } })).toBe(true);
    expect(touchstart.calls.aborts.map(a => a.reason)).toEqual(['multi-touch']);
    touchstart.advance(TOUCH_HOLD_MS);
    expect(touchstart.calls.holds).toHaveLength(0);
    touchstart.g.abort('cancel', { touches: { length: 0 } }, true);
    // Recovery after pinch: the next normal tap works.
    touchstart.g.pointerDown(touchstart.ev(30, 30, 3), true);
    expect(touchstart.g.pointerUp(touchstart.ev(30, 30, 3)).type).toBe('tap');
  });

  it('regression: an ineligible outside pointer whose pointerup is stopped never wedges future taps', () => {
    const { g, calls, ev } = makeHarness({ holdSelected: true });
    const outside = ev(400, 300, 7, { target: otherTarget });
    expect(g.pointerDown(outside, false)).toBe(false);
    expect(g.isActive()).toBe(false);
    expect(g.hasTouchPointers()).toBe(false);
    expect(g.isTrackedPointer(outside)).toBe(false);
    // No pointerup arrives for the outside pointer (swallowed by a menu).
    for (let i = 0; i < 3; i += 1) {
      const id = 20 + i;
      expect(g.pointerDown(ev(100 + i, 100, id), true)).toBe(true);
      expect(g.pointerUp(ev(100 + i, 100, id)).type).toBe('tap');
    }
    expect(calls.taps).toHaveLength(3);
  });

  it('regression: a lost eligible pointerup recovers via terminal abort (touchend/blur) or a fresh primary touch', () => {
    const viaTerminal = makeHarness({ holdSelected: true });
    viaTerminal.g.pointerDown(viaTerminal.ev(15, 15, 1), true);
    viaTerminal.advance(200);
    // Data-grid calls abort on passive capture touchend (no remaining touches) / blur.
    expect(viaTerminal.g.abort('cancel', { touches: { length: 0 } }, true)).toBe(true);
    viaTerminal.advance(TOUCH_HOLD_MS + 100);
    expect(viaTerminal.calls.holds).toHaveLength(0);
    viaTerminal.g.pointerDown(viaTerminal.ev(16, 16, 2), true);
    expect(viaTerminal.g.pointerUp(viaTerminal.ev(16, 16, 2)).type).toBe('tap');
    expect(viaTerminal.calls.taps).toHaveLength(1);

    const viaFresh = makeHarness({ holdSelected: true });
    viaFresh.g.pointerDown(viaFresh.ev(15, 15, 1), true);
    viaFresh.advance(150);
    // A fresh eligible primary touch supersedes the stale gesture instead of being blocked.
    expect(viaFresh.g.pointerDown(viaFresh.ev(50, 50, 2), true)).toBe(true);
    expect(viaFresh.calls.aborts.map(a => a.reason)).toEqual(['superseded']);
    viaFresh.g.pointerUp(viaFresh.ev(50, 50, 2));
    expect(viaFresh.calls.taps).toHaveLength(1);
    expect(viaFresh.calls.holds).toHaveLength(0);
  });

  it('does not start or track non-primary/gated pointerdowns', () => {
    const { g, calls, ev } = makeHarness();
    expect(g.pointerDown(ev(10, 10, 1, { isPrimary: false }), true)).toBe(false);
    expect(g.pointerDown(ev(10, 10, 2), false)).toBe(false);
    expect(g.isActive()).toBe(false);
    expect(g.hasTouchPointers()).toBe(false);
    expect(g.pointerUp(ev(10, 10, 2)).type).toBe('ignored');
    expect(calls.taps).toHaveLength(0);
  });
});
