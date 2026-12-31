"use client";

export const FLOATING_SETTLE_MS = 120;
/** Re-read after the last trigger; covers Safari's stale visualViewport mid-gesture. */
const TRAILING_SETTLE_DELAYS = [120, 350, 650] as const;

export interface FloatingViewportObserverOptions {
  /** Called on every relevant viewport/scroll/input event (callers coalesce via rAF). */
  onChange: () => void;
  /** Document scroll events from these targets are ignored (panel/content scrollers). */
  ignoreScrollTarget?: (target: EventTarget | null) => boolean;
  /** First trailing re-read delay in ms. Default 120; later reads stay at 350/650. */
  settleMs?: number;
}

export interface AnchorMovementObserver {
  /** Re-resolve the anchor and its ancestor chain (cheap when unchanged). */
  sync(): boolean;
  stop(): void;
}

/**
 * Event-driven anchor movement watch: observes style/class mutations on the
 * anchor and its ancestor chain, so a positioned surface follows an anchor
 * whose containing editor/cell moved or reflowed without a viewport or scroll
 * event (no polling, no timers). The hooks' existing ResizeObserver covers
 * element resizes; callers coalesce `onChange` through their existing rAF.
 */
export function observeAnchorMovement(
  win: Window,
  resolveAnchor: () => Element | null,
  onChange: () => void,
): AnchorMovementObserver {
  const doc = win.document;
  const MutationObserverCtor =
    (win as unknown as { MutationObserver?: typeof MutationObserver }).MutationObserver
    ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : undefined);
  let mutation: MutationObserver | null = null;
  let chain: Element[] = [];
  let stopped = false;

  if (MutationObserverCtor) {
    try {
      mutation = new MutationObserverCtor(() => {
        if (!stopped) onChange();
      });
    } catch {
      mutation = null;
    }
  }

  const disconnect = () => {
    mutation?.disconnect();
  };

  const sync = (): boolean => {
    if (stopped) return false;
    const anchor = resolveAnchor();
    const next: Element[] = [];
    if (anchor && anchor.isConnected) {
      let node: Element | null = anchor;
      while (node) {
        next.push(node);
        if (node === doc.documentElement) break;
        node = node.parentElement;
      }
    }
    if (next.length === chain.length && next.every((element, index) => element === chain[index])) {
      return false;
    }
    disconnect();
    chain = next;
    if (!next.length) return true;
    if (mutation) {
      for (const element of next) {
        mutation.observe(element, {
          attributes: true,
          attributeFilter: ['style', 'class', 'hidden', 'inert'],
        });
      }
    }
    return true;
  };

  return {
    sync,
    stop() {
      stopped = true;
      disconnect();
      chain = [];
      mutation = null;
    },
  };
}

interface SettleTimer {
  key: string;
  timerId: number;
  subscribers: Set<Subscription>;
}

interface Subscription {
  onChange: () => void;
  ignoreScrollTarget?: (target: EventTarget | null) => boolean;
  settleDelays: readonly number[];
  stopped: boolean;
  timers: Set<SettleTimer>;
}

interface ObserverHub {
  win: Window;
  doc: Document;
  subscribers: Set<Subscription>;
  timers: Map<string, SettleTimer>;
  teardown: () => void;
}

const HUBS = new WeakMap<Window, Map<Document, ObserverHub>>();

const isHidden = (doc: Document): boolean =>
  doc.hidden === true || doc.visibilityState === 'hidden';

function clearSubscriptionTimers(hub: ObserverHub, sub: Subscription): void {
  for (const timer of sub.timers) {
    timer.subscribers.delete(sub);
    if (timer.subscribers.size === 0) {
      hub.win.clearTimeout(timer.timerId);
      if (hub.timers.get(timer.key) === timer) hub.timers.delete(timer.key);
    }
  }
  sub.timers.clear();
}

function scheduleSettle(hub: ObserverHub, sub: Subscription, now: number): void {
  clearSubscriptionTimers(hub, sub);
  if (sub.stopped || isHidden(hub.doc)) return;

  sub.settleDelays.forEach((delay, index) => {
    const deadline = now + delay;
    // The index keeps duplicate delays (e.g. settleMs 350) as separate notifies.
    const key = `${deadline}:${index}`;
    let timer = hub.timers.get(key);
    if (!timer) {
      timer = { key, timerId: 0, subscribers: new Set() };
      const entry = timer;
      entry.timerId = hub.win.setTimeout(() => {
        if (hub.timers.get(entry.key) === entry) hub.timers.delete(entry.key);
        const targets = Array.from(entry.subscribers);
        entry.subscribers.clear();
        for (const target of targets) target.timers.delete(entry);
        for (const target of targets) {
          if (!target.stopped && !isHidden(hub.doc)) target.onChange();
        }
      }, delay);
      hub.timers.set(key, timer);
    }
    timer.subscribers.add(sub);
    sub.timers.add(timer);
  });
}

function triggerSubscription(hub: ObserverHub, sub: Subscription, now: number): void {
  if (sub.stopped) return;
  if (isHidden(hub.doc)) {
    clearSubscriptionTimers(hub, sub);
    return;
  }
  if (!sub.stopped && !isHidden(hub.doc)) sub.onChange();
  scheduleSettle(hub, sub, now);
}

function removeHub(win: Window, doc: Document, hub: ObserverHub): void {
  const byDoc = HUBS.get(win);
  if (!byDoc || byDoc.get(doc) !== hub) return;
  byDoc.delete(doc);
  if (byDoc.size === 0) HUBS.delete(win);
}

function createHub(win: Window, doc: Document): ObserverHub {
  const vv = win.visualViewport ?? null;
  const hub: ObserverHub = {
    win,
    doc,
    subscribers: new Set(),
    timers: new Map(),
    teardown: () => {},
  };

  const triggerAll = () => {
    if (hub.subscribers.size === 0) return;
    const now = Date.now();
    for (const sub of Array.from(hub.subscribers)) triggerSubscription(hub, sub, now);
  };
  const onScroll = (event: Event) => {
    if (hub.subscribers.size === 0) return;
    const now = Date.now();
    for (const sub of Array.from(hub.subscribers)) {
      if (sub.ignoreScrollTarget?.(event.target)) continue;
      triggerSubscription(hub, sub, now);
    }
  };

  vv?.addEventListener('resize', triggerAll, { passive: true });
  vv?.addEventListener('scroll', triggerAll, { passive: true });
  win.addEventListener('resize', triggerAll, { passive: true });
  win.addEventListener('orientationchange', triggerAll, { passive: true });
  win.addEventListener('pageshow', triggerAll, { passive: true });
  doc.addEventListener('scroll', onScroll, { capture: true, passive: true });
  doc.addEventListener('focusin', triggerAll, { capture: true, passive: true });
  doc.addEventListener('focusout', triggerAll, { capture: true, passive: true });
  doc.addEventListener('compositionstart', triggerAll, { capture: true, passive: true });
  doc.addEventListener('compositionend', triggerAll, { capture: true, passive: true });
  doc.addEventListener('visibilitychange', triggerAll);

  hub.teardown = () => {
    for (const timer of hub.timers.values()) win.clearTimeout(timer.timerId);
    hub.timers.clear();
    for (const sub of hub.subscribers) {
      sub.stopped = true;
      sub.timers.clear();
    }
    hub.subscribers.clear();
    vv?.removeEventListener('resize', triggerAll);
    vv?.removeEventListener('scroll', triggerAll);
    win.removeEventListener('resize', triggerAll);
    win.removeEventListener('orientationchange', triggerAll);
    win.removeEventListener('pageshow', triggerAll);
    doc.removeEventListener('scroll', onScroll, true);
    doc.removeEventListener('focusin', triggerAll, true);
    doc.removeEventListener('focusout', triggerAll, true);
    doc.removeEventListener('compositionstart', triggerAll, true);
    doc.removeEventListener('compositionend', triggerAll, true);
    doc.removeEventListener('visibilitychange', triggerAll);
  };

  return hub;
}

function getHub(win: Window, doc: Document): ObserverHub {
  let byDoc = HUBS.get(win);
  if (!byDoc) {
    byDoc = new Map();
    HUBS.set(win, byDoc);
  }
  let hub = byDoc.get(doc);
  if (!hub) {
    hub = createHub(win, doc);
    byDoc.set(doc, hub);
  }
  return hub;
}

/**
 * Shared per-window viewport observer for floating surfaces. It installs one
 * set of listeners per window/document pair and fans notifications out to every
 * subscriber; each subscription keeps its own scroll filter and trailing
 * timers. It never pauses for zoom: visualViewport resize/scroll, window
 * resize, document scroll (capture), focus/composition changes,
 * orientationchange, pageshow and visibilitychange all notify. Notifications
 * are skipped while the document is hidden and resync when it becomes visible.
 * Trailing timers re-read at 120ms, 350ms and 650ms after the last trigger
 * (cleared per subscription on unsubscribe).
 */
export function observeFloatingViewport(
  win: Window,
  doc: Document,
  options: FloatingViewportObserverOptions,
): () => void {
  const { onChange, ignoreScrollTarget, settleMs = FLOATING_SETTLE_MS } = options;
  const settleDelays = settleMs === FLOATING_SETTLE_MS
    ? TRAILING_SETTLE_DELAYS
    : [settleMs, ...TRAILING_SETTLE_DELAYS.slice(1)];
  const sub: Subscription = {
    onChange,
    ignoreScrollTarget,
    settleDelays,
    stopped: false,
    timers: new Set(),
  };
  const hub = getHub(win, doc);
  hub.subscribers.add(sub);

  let stopped = false;
  return () => {
    if (stopped) return;
    stopped = true;
    sub.stopped = true;
    clearSubscriptionTimers(hub, sub);
    hub.subscribers.delete(sub);
    if (hub.subscribers.size === 0) {
      hub.teardown();
      removeHub(win, doc, hub);
    }
  };
}
