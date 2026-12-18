"use client";

/**
 * Shared mobile viewport geometry (roadmap 452 — kit owns geometry, the app
 * owns policy).
 *
 * `visualViewportBox`/`safeAreaInsets` live here as the low-level primitives;
 * `readFrame` combines them into one layout-coordinate snapshot and
 * `observeFrame` shares one rAF-coalesced subscription per owner window. The
 * visible viewport is the VISUAL viewport (Safari's software keyboard lives
 * there), safe-area rails are intersected with it instead of added twice
 * when the visual viewport is already panned away from an edge.
 */

export type Rect = { x: number; y: number; width: number; height: number };
export type Insets = { left: number; right: number; top: number; bottom: number };
export interface Frame {
  /** Visible visual viewport in layout CSS-pixel coordinates. */
  visual: Rect;
  /** Layout viewport (window inner bounds), origin 0,0. */
  layout: Rect;
  /** Real device safe-area rails read from the kit inset tokens. */
  safe: Insets;
  /** Visible area minus safe rails (intersected, never double-subtracted). */
  usable: Rect;
  /** Visual-viewport zoom scale (1 = unzoomed). */
  scale: number;
}

/** The visible viewport in layout-viewport coordinates (the space of
 *  getBoundingClientRect). On iPad the software keyboard lives here. */
export function visualViewportBox(win: Window): { x: number; y: number; width: number; height: number } {
  const vv = win.visualViewport;
  if (!vv) return { x: 0, y: 0, width: win.innerWidth, height: win.innerHeight };
  return { x: vv.offsetLeft, y: vv.offsetTop, width: vv.width, height: vv.height };
}

function cssPx(doc: Document, name: string): number {
  const raw = getComputedStyle(doc.documentElement).getPropertyValue(name).trim();
  const n = Number.parseFloat(raw);
  return Number.isFinite(n) ? n : 0;
}

/** Real device safe-area insets (0 on devices without edge-to-edge). */
export function safeAreaInsets(doc?: Document | null): Insets {
  if (!doc) return { left: 0, right: 0, top: 0, bottom: 0 };
  return {
    left: cssPx(doc, '--ui-safe-area-left'),
    right: cssPx(doc, '--ui-safe-area-right'),
    top: cssPx(doc, '--ui-safe-area-top'),
    bottom: cssPx(doc, '--ui-safe-area-bottom'),
  };
}

/** Build a frame from raw parts (pure; unit-testable and reusable by apps). */
export function frameFromParts(visual: Rect, layout: Rect, safe: Insets, scale = 1): Frame {
  const layoutSafe: Rect = {
    x: safe.left,
    y: safe.top,
    width: Math.max(0, layout.width - safe.left - safe.right),
    height: Math.max(0, layout.height - safe.top - safe.bottom),
  };
  const left = Math.max(visual.x, layoutSafe.x);
  const top = Math.max(visual.y, layoutSafe.y);
  const right = Math.min(visual.x + visual.width, layoutSafe.x + layoutSafe.width);
  const bottom = Math.min(visual.y + visual.height, layoutSafe.y + layoutSafe.height);
  const usable: Rect = {
    x: left,
    y: top,
    width: Math.max(0, right - left),
    height: Math.max(0, bottom - top),
  };
  return { visual, layout, safe, usable, scale: scale > 0 ? scale : 1 };
}

/** Read one layout-coordinate frame of the window's visible geometry. */
export function readFrame(win: Window): Frame {
  const visual = visualViewportBox(win);
  const layout: Rect = { x: 0, y: 0, width: win.innerWidth, height: win.innerHeight };
  const safe = safeAreaInsets(win.document);
  const scale = typeof win.visualViewport?.scale === 'number' && win.visualViewport.scale > 0
    ? win.visualViewport.scale
    : 1;
  return frameFromParts(visual, layout, safe, scale);
}

function roundedFrameKey(frame: Frame): string {
  const r = (n: number) => Math.round(n);
  const s = (n: number) => Math.round(n * 100) / 100;
  const { visual: v, layout: l, safe, usable: u } = frame;
  return [
    r(v.x), r(v.y), r(v.width), r(v.height),
    r(l.width), r(l.height),
    r(safe.left), r(safe.right), r(safe.top), r(safe.bottom),
    r(u.x), r(u.y), r(u.width), r(u.height),
    s(frame.scale),
  ].join('|');
}

interface WindowFrameTracker {
  refs: number;
  callbacks: Set<(frame: Frame) => void>;
  lastKey: string;
  raf: number;
  cleanup: () => void;
}

const frameTrackers = new WeakMap<Window, WindowFrameTracker>();

function notifyingWindow(win: Window, callbacks: Set<(frame: Frame) => void>): void {
  const tracker = frameTrackers.get(win);
  if (!tracker) return;
  tracker.raf = 0;
  const frame = readFrame(win);
  const key = roundedFrameKey(frame);
  if (key === tracker.lastKey) return;
  tracker.lastKey = key;
  for (const cb of [...callbacks]) cb(frame);
}

function installFrameTracker(win: Window): WindowFrameTracker {
  const callbacks = new Set<(frame: Frame) => void>();
  const initial = readFrame(win);
  const tracker: WindowFrameTracker = {
    refs: 0,
    callbacks,
    lastKey: roundedFrameKey(initial),
    raf: 0,
    cleanup: () => {},
  };
  const schedule = () => {
    if (tracker.raf) return;
    const raf = typeof win.requestAnimationFrame === 'function'
      ? win.requestAnimationFrame.bind(win)
      : (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 0) as unknown as number;
    tracker.raf = raf(() => notifyingWindow(win, callbacks));
  };
  const vv = win.visualViewport;
  const doc = win.document;
  vv?.addEventListener('resize', schedule);
  vv?.addEventListener('scroll', schedule);
  win.addEventListener('resize', schedule);
  win.addEventListener('orientationchange', schedule);
  win.addEventListener('pageshow', schedule);
  doc?.addEventListener('focusin', schedule, true);
  doc?.addEventListener('focusout', schedule, true);
  tracker.cleanup = () => {
    vv?.removeEventListener('resize', schedule);
    vv?.removeEventListener('scroll', schedule);
    win.removeEventListener('resize', schedule);
    win.removeEventListener('orientationchange', schedule);
    win.removeEventListener('pageshow', schedule);
    doc?.removeEventListener('focusin', schedule, true);
    doc?.removeEventListener('focusout', schedule, true);
    if (tracker.raf) {
      if (typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(tracker.raf);
      else clearTimeout(tracker.raf as unknown as ReturnType<typeof setTimeout>);
    }
  };
  frameTrackers.set(win, tracker);
  return tracker;
}

/**
 * Subscribe to coalesced frame changes for `win`. One set of listeners per
 * window, shared across every consumer; the callback runs once synchronously
 * with the current frame, then only for changed rounded geometry after an
 * event burst settles into the next animation frame. Cleanup removes the
 * listeners when the last subscriber leaves.
 */
export function observeFrame(win: Window, apply: (frame: Frame) => void): () => void {
  let tracker = frameTrackers.get(win);
  if (!tracker) tracker = installFrameTracker(win);
  tracker.refs += 1;
  tracker.callbacks.add(apply);
  apply(readFrame(win));
  return () => {
    const live = frameTrackers.get(win);
    if (!live) return;
    live.callbacks.delete(apply);
    live.refs = Math.max(0, live.refs - 1);
    if (live.refs > 0) return;
    live.cleanup();
    frameTrackers.delete(win);
  };
}
