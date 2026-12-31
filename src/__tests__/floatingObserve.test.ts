// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FLOATING_SETTLE_MS, observeFloatingViewport } from '../floating/observe';

class FakeVisualViewport extends EventTarget {}

const originalVv = Object.getOwnPropertyDescriptor(window, 'visualViewport');
const originalHidden = Object.getOwnPropertyDescriptor(document, 'hidden');
const originalVisibility = Object.getOwnPropertyDescriptor(document, 'visibilityState');
let vv: FakeVisualViewport;

function setHidden(hidden: boolean): void {
  Object.defineProperty(document, 'hidden', { configurable: true, value: hidden });
  Object.defineProperty(document, 'visibilityState', {
    configurable: true,
    value: hidden ? 'hidden' : 'visible',
  });
}

function restoreOwn(target: object, key: string, descriptor: PropertyDescriptor | undefined): void {
  if (descriptor) Object.defineProperty(target, key, descriptor);
  else delete (target as Record<string, unknown>)[key];
}

beforeEach(() => {
  vi.useFakeTimers();
  vv = new FakeVisualViewport();
  Object.defineProperty(window, 'visualViewport', { configurable: true, value: vv });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  if (originalVv) Object.defineProperty(window, 'visualViewport', originalVv);
  else delete (window as unknown as { visualViewport?: unknown }).visualViewport;
  restoreOwn(document, 'hidden', originalHidden);
  restoreOwn(document, 'visibilityState', originalVisibility);
});

describe('observeFloatingViewport — iPadOS keyboard burst observer', () => {
  it('notifies on every viewport, scroll, input and lifecycle trigger, then settles once at 120/350/650', () => {
    const onChange = vi.fn();
    const stop = observeFloatingViewport(window, document, { onChange });

    const triggers: Array<() => void> = [
      () => vv.dispatchEvent(new Event('resize')),
      () => vv.dispatchEvent(new Event('scroll')),
      () => window.dispatchEvent(new Event('resize')),
      () => document.dispatchEvent(new Event('scroll')),
      () => document.dispatchEvent(new Event('focusin')),
      () => document.dispatchEvent(new Event('focusout')),
      () => window.dispatchEvent(new Event('orientationchange')),
      () => window.dispatchEvent(new Event('pageshow')),
      () => document.dispatchEvent(new Event('compositionstart')),
      () => document.dispatchEvent(new Event('compositionend')),
      () => document.dispatchEvent(new Event('visibilitychange')),
    ];
    for (const fire of triggers) fire();
    expect(onChange).toHaveBeenCalledTimes(triggers.length);

    vi.advanceTimersByTime(FLOATING_SETTLE_MS - 1);
    expect(onChange).toHaveBeenCalledTimes(triggers.length);
    vi.advanceTimersByTime(1);
    expect(onChange).toHaveBeenCalledTimes(triggers.length + 1);
    vi.advanceTimersByTime(230);
    expect(onChange).toHaveBeenCalledTimes(triggers.length + 2);
    vi.advanceTimersByTime(300);
    expect(onChange).toHaveBeenCalledTimes(triggers.length + 3);
    vi.advanceTimersByTime(2000);
    expect(onChange).toHaveBeenCalledTimes(triggers.length + 3);

    stop();
  });

  it('resets trailing settles after a later trigger and never repeats without events', () => {
    const onChange = vi.fn();
    const stop = observeFloatingViewport(window, document, { onChange });

    vv.dispatchEvent(new Event('resize'));
    expect(onChange).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(100);
    vv.dispatchEvent(new Event('scroll'));
    expect(onChange).toHaveBeenCalledTimes(2);

    // The first trigger's 120ms timer was cleared by the second trigger.
    vi.advanceTimersByTime(119);
    expect(onChange).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(1);
    expect(onChange).toHaveBeenCalledTimes(3);
    vi.advanceTimersByTime(230);
    expect(onChange).toHaveBeenCalledTimes(4);
    vi.advanceTimersByTime(300);
    expect(onChange).toHaveBeenCalledTimes(5);
    vi.advanceTimersByTime(5000);
    expect(onChange).toHaveBeenCalledTimes(5);

    stop();
  });

  it('skips notifications while hidden and resyncs on visibility', () => {
    setHidden(true);
    const onChange = vi.fn();
    const stop = observeFloatingViewport(window, document, { onChange });

    vv.dispatchEvent(new Event('resize'));
    vv.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('resize'));
    document.dispatchEvent(new Event('focusin'));
    document.dispatchEvent(new Event('compositionend'));
    vi.advanceTimersByTime(1000);
    expect(onChange).not.toHaveBeenCalled();

    setHidden(false);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(onChange).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(120);
    expect(onChange).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(230);
    expect(onChange).toHaveBeenCalledTimes(3);
    vi.advanceTimersByTime(300);
    expect(onChange).toHaveBeenCalledTimes(4);

    // Hiding clears pending settles; no callbacks fire until the next resync.
    setHidden(true);
    document.dispatchEvent(new Event('visibilitychange'));
    vv.dispatchEvent(new Event('resize'));
    vi.advanceTimersByTime(1000);
    expect(onChange).toHaveBeenCalledTimes(4);

    setHidden(false);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(onChange).toHaveBeenCalledTimes(5);
    stop();
  });

  it('honours ignored document scrollers and removes every listener/timer on stop', () => {
    const onChange = vi.fn();
    const stop = observeFloatingViewport(window, document, {
      onChange,
      ignoreScrollTarget: target => target === document,
    });

    document.dispatchEvent(new Event('scroll'));
    expect(onChange).not.toHaveBeenCalled();

    window.dispatchEvent(new Event('resize'));
    expect(onChange).toHaveBeenCalledTimes(1);
    stop();

    vi.advanceTimersByTime(1000);
    expect(onChange).toHaveBeenCalledTimes(1);
    vv.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('resize'));
    document.dispatchEvent(new Event('focusin'));
    document.dispatchEvent(new Event('compositionstart'));
    document.dispatchEvent(new Event('visibilitychange'));
    expect(onChange).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1000);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('shares one listener set across subscribers and tears down after the last stop', () => {
    const vvAdd = vi.spyOn(vv, 'addEventListener');
    const winAdd = vi.spyOn(window, 'addEventListener');
    const docAdd = vi.spyOn(document, 'addEventListener');
    const vvRemove = vi.spyOn(vv, 'removeEventListener');
    const winRemove = vi.spyOn(window, 'removeEventListener');
    const docRemove = vi.spyOn(document, 'removeEventListener');

    const first = vi.fn();
    const second = vi.fn();
    const stopFirst = observeFloatingViewport(window, document, { onChange: first });
    const stopSecond = observeFloatingViewport(window, document, { onChange: second });

    const listenerCount = () => vvAdd.mock.calls.length + winAdd.mock.calls.length + docAdd.mock.calls.length;
    expect(listenerCount()).toBe(11);
    expect(vvAdd.mock.calls.length).toBe(2);
    expect(winAdd.mock.calls.length).toBe(3);
    expect(docAdd.mock.calls.length).toBe(6);

    vv.dispatchEvent(new Event('resize'));
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(3);

    stopFirst();
    expect(vvRemove.mock.calls.length + winRemove.mock.calls.length + docRemove.mock.calls.length).toBe(0);
    vi.advanceTimersByTime(FLOATING_SETTLE_MS);
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(2);

    stopSecond();
    expect(vvRemove.mock.calls.length).toBe(2);
    expect(winRemove.mock.calls.length).toBe(3);
    expect(docRemove.mock.calls.length).toBe(6);
    expect(vi.getTimerCount()).toBe(0);
    vv.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('resize'));
    document.dispatchEvent(new Event('focusin'));
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(2);
  });

  it('keeps scroll filtering and settle schedules per subscriber without timers for ignored events', () => {
    const first = vi.fn();
    const second = vi.fn();
    const ignoreAll = vi.fn(() => true);
    const stopFirst = observeFloatingViewport(window, document, {
      onChange: first,
      ignoreScrollTarget: ignoreAll,
    });
    const stopSecond = observeFloatingViewport(window, document, {
      onChange: second,
      ignoreScrollTarget: target => target === document,
    });

    document.dispatchEvent(new Event('scroll'));
    expect(ignoreAll).toHaveBeenCalledWith(document);
    expect(first).not.toHaveBeenCalled();
    expect(second).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);

    vv.dispatchEvent(new Event('resize'));
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(3);

    // An event both subscribers ignore leaves notifications and pending settles untouched.
    document.dispatchEvent(new Event('scroll'));
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(3);

    // One subscriber accepts a child scroll: only its schedule resets, and its
    // new timers do not re-notify or replace the other subscriber's timers.
    const child = document.createElement('div');
    document.body.appendChild(child);
    try {
      vi.advanceTimersByTime(100);
      child.dispatchEvent(new Event('scroll'));
      expect(first).toHaveBeenCalledTimes(1);
      expect(second).toHaveBeenCalledTimes(2);
      expect(vi.getTimerCount()).toBe(6);

      vi.advanceTimersByTime(20);
      expect(first).toHaveBeenCalledTimes(2);
      expect(second).toHaveBeenCalledTimes(2);

      vi.advanceTimersByTime(100);
      expect(first).toHaveBeenCalledTimes(2);
      expect(second).toHaveBeenCalledTimes(3);

      stopFirst();
      vi.advanceTimersByTime(130);
      expect(first).toHaveBeenCalledTimes(2);
      expect(second).toHaveBeenCalledTimes(3);
      vi.advanceTimersByTime(100);
      expect(second).toHaveBeenCalledTimes(4);
    } finally {
      child.remove();
    }

    stopSecond();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('keeps settleMs per subscriber while sharing coincident trailing timers', () => {
    const defaultSub = vi.fn();
    const fastSub = vi.fn();
    const stopDefault = observeFloatingViewport(window, document, { onChange: defaultSub });
    const stopFast = observeFloatingViewport(window, document, { onChange: fastSub, settleMs: 40 });

    vv.dispatchEvent(new Event('resize'));
    expect(defaultSub).toHaveBeenCalledTimes(1);
    expect(fastSub).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(4);

    vi.advanceTimersByTime(39);
    expect(fastSub).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1);
    expect(fastSub).toHaveBeenCalledTimes(2);
    expect(defaultSub).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(79);
    expect(defaultSub).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1);
    expect(defaultSub).toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(230);
    expect(defaultSub).toHaveBeenCalledTimes(3);
    expect(fastSub).toHaveBeenCalledTimes(3);
    vi.advanceTimersByTime(300);
    expect(defaultSub).toHaveBeenCalledTimes(4);
    expect(fastSub).toHaveBeenCalledTimes(4);

    stopDefault();
    stopFast();
  });

  it('multiplexes on the owner window/document pair independently per document', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    try {
      const ownerDoc = frame.contentDocument;
      const ownerWin = frame.contentWindow as Window | null;
      expect(ownerDoc).toBeTruthy();
      expect(ownerWin).toBeTruthy();
      if (!ownerDoc || !ownerWin) return;

      const mainChange = vi.fn();
      const frameChange = vi.fn();
      const stopMain = observeFloatingViewport(window, document, { onChange: mainChange });
      const stopFrame = observeFloatingViewport(ownerWin, ownerDoc, { onChange: frameChange });

      window.dispatchEvent(new Event('resize'));
      expect(mainChange).toHaveBeenCalledTimes(1);
      expect(frameChange).not.toHaveBeenCalled();

      ownerWin.dispatchEvent(new Event('resize'));
      expect(mainChange).toHaveBeenCalledTimes(1);
      expect(frameChange).toHaveBeenCalledTimes(1);

      stopMain();
      document.dispatchEvent(new Event('focusin'));
      ownerDoc.dispatchEvent(new Event('focusin'));
      expect(mainChange).toHaveBeenCalledTimes(1);
      expect(frameChange).toHaveBeenCalledTimes(2);

      const hiddenDescriptor = Object.getOwnPropertyDescriptor(ownerDoc, 'hidden');
      const visibilityDescriptor = Object.getOwnPropertyDescriptor(ownerDoc, 'visibilityState');
      Object.defineProperty(ownerDoc, 'hidden', { configurable: true, value: true });
      Object.defineProperty(ownerDoc, 'visibilityState', { configurable: true, value: 'hidden' });
      ownerDoc.dispatchEvent(new Event('visibilitychange'));
      ownerWin.dispatchEvent(new Event('resize'));
      expect(frameChange).toHaveBeenCalledTimes(2);

      stopFrame();
      expect(vi.getTimerCount()).toBe(0);
      restoreOwn(ownerDoc, 'hidden', hiddenDescriptor);
      restoreOwn(ownerDoc, 'visibilityState', visibilityDescriptor);
      ownerDoc.dispatchEvent(new Event('focusin'));
      ownerWin.dispatchEvent(new Event('resize'));
      expect(frameChange).toHaveBeenCalledTimes(2);
    } finally {
      frame.remove();
    }
  });
});
