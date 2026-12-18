"use client";

import { useEffect, type PointerEvent as ReactPointerEvent } from 'react';

/**
 * Latest-genuine-input guard for kit menu hover highlights (roadmap 462).
 *
 * Browsers can retarget hover/pointer events onto a different row when
 * layout, scroll or a submenu page changes under a stationary cursor. Pointer
 * ENTER therefore proves only which row is under the cursor, never that the
 * user moved the pointer. This module tracks the last observed client
 * coordinates per pointer + document and accepts a mouse/pen row highlight
 * only when the coordinates actually changed since the previous sample.
 *
 * A document capture listener samples every pointermove / pointerdown before
 * React's delegated row handlers run; row handlers consume the cached
 * decision for that native event (so the capture sample is not compared
 * against itself).
 */

export interface PointerMotionSample {
  clientX: number;
  clientY: number;
  pointerId?: number;
  pointerType?: string;
  movementX?: number;
  movementY?: number;
}

export interface PointerPoint {
  x: number;
  y: number;
}

interface SeedPoint {
  x: number;
  y: number;
  pointerId?: number;
}

function pointerIdOf(event: PointerMotionSample): number {
  return typeof event.pointerId === 'number' ? event.pointerId : 0;
}

function isHoverPointer(event: PointerMotionSample): boolean {
  return event.pointerType !== 'touch';
}

/** Pure per-pointer coordinate history for one owner document. */
export class PointerMotionGuard {
  private readonly coords = new Map<number, PointerPoint>();
  private seed: SeedPoint | null = null;
  private readonly decisions = new WeakMap<object, boolean>();

  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(point: SeedPoint): void {
    this.seed = { x: point.x, y: point.y, pointerId: point.pointerId };
  }

  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(event: PointerMotionSample): void {
    this.coords.set(pointerIdOf(event), { x: event.clientX, y: event.clientY });
  }

  /** Forget a cancelled pointer's baseline. */
  handleCancel(event: PointerMotionSample): void {
    this.coords.delete(pointerIdOf(event));
  }

  /** Sample a pointermove and cache whether it is a genuine movement. */
  handleMove(event: object & PointerMotionSample): boolean {
    const accepted = this.computeMove(event);
    this.decisions.set(event, accepted);
    return accepted;
  }

  /** Consume the decision for this event, computing it if it was not sampled. */
  acceptsMove(event: object & PointerMotionSample): boolean {
    const cached = this.decisions.get(event);
    if (cached !== undefined) return cached;
    const accepted = this.handleMove(event);
    return accepted;
  }

  private computeMove(event: PointerMotionSample): boolean {
    if (!isHoverPointer(event)) return false;
    const pointerId = pointerIdOf(event);
    const point = { x: event.clientX, y: event.clientY };
    const previous = this.coords.get(pointerId)
      ?? (this.seed && (this.seed.pointerId === undefined || this.seed.pointerId === pointerId)
        ? this.seed
        : undefined);
    this.coords.set(pointerId, point);
    if (previous) return previous.x !== point.x || previous.y !== point.y;
    /* No baseline yet (tracking started after the pointer was already in
       motion): the first move becomes the baseline, unless the browser
       reports actual motion on this event. This preserves a one-step hover
       on WebKit while still rejecting same-coordinate synthetic moves. */
    const mx = typeof event.movementX === 'number' ? event.movementX : 0;
    const my = typeof event.movementY === 'number' ? event.movementY : 0;
    return mx !== 0 || my !== 0;
  }
}

interface DocTracker {
  refs: number;
  guard: PointerMotionGuard;
  cleanup: () => void;
}

const trackers = new WeakMap<Document, DocTracker>();
const seeds = new WeakMap<Document, SeedPoint>();

function installTracker(doc: Document): DocTracker {
  const guard = new PointerMotionGuard();
  const seed = seeds.get(doc);
  if (seed) guard.seedAt(seed);
  const onMove = (event: Event) => {
    guard.handleMove(event as unknown as PointerEvent);
  };
  const onDown = (event: Event) => {
    guard.handleDown(event as unknown as PointerEvent);
  };
  const onCancel = (event: Event) => {
    /* A cancelled pointer's next movement starts a fresh baseline. */
    guard.handleCancel(event as unknown as PointerEvent);
  };
  doc.addEventListener('pointermove', onMove, { capture: true, passive: true });
  doc.addEventListener('pointerdown', onDown, { capture: true, passive: true });
  doc.addEventListener('pointercancel', onCancel, { capture: true, passive: true });
  return {
    refs: 1,
    guard,
    cleanup: () => {
      doc.removeEventListener('pointermove', onMove, { capture: true });
      doc.removeEventListener('pointerdown', onDown, { capture: true });
      doc.removeEventListener('pointercancel', onCancel, { capture: true });
    },
  };
}

function acquireTracker(doc: Document): DocTracker {
  const existing = trackers.get(doc);
  if (existing) {
    existing.refs += 1;
    return existing;
  }
  const tracker = installTracker(doc);
  trackers.set(doc, tracker);
  return tracker;
}

function releaseTracker(doc: Document): void {
  const tracker = trackers.get(doc);
  if (!tracker) return;
  tracker.refs -= 1;
  if (tracker.refs > 0) return;
  tracker.cleanup();
  trackers.delete(doc);
  seeds.delete(doc);
}

/** Record the opening press point (context menus, trigger pointerdowns). */
export function seedMenuPointer(doc: Document | null | undefined, point: PointerMotionSample): void {
  if (!doc) return;
  const seed: SeedPoint = {
    x: point.clientX,
    y: point.clientY,
    ...(typeof point.pointerId === 'number' ? { pointerId: point.pointerId } : {}),
  };
  seeds.set(doc, seed);
  const tracker = trackers.get(doc);
  if (tracker) tracker.guard.seedAt(seed);
}

/**
 * Keep pointer coordinate tracking alive for a kit surface's document. One
 * capture listener pair per document (ref-counted across all mounted menus);
 * popout documents are isolated in their own WeakMap entry.
 */
export function useMenuPointerGuard(doc?: Document | null, seed?: { x: number; y: number } | null): void {
  useEffect(() => {
    if (!doc) return undefined;
    acquireTracker(doc);
    return () => releaseTracker(doc);
  }, [doc]);
  const seedX = seed?.x;
  const seedY = seed?.y;
  useEffect(() => {
    if (!doc || seedX === undefined || seedY === undefined) return;
    seedMenuPointer(doc, { clientX: seedX, clientY: seedY });
  }, [doc, seedX, seedY]);
}

/**
 * Row-level predicate: true only for a mouse/pen pointermove that genuinely
 * changed coordinates since the previous sample for that pointer. Touch
 * moves never claim hover; taps keep using the coarse item handler.
 */
export function isGenuineMenuPointerMove(event: Event): boolean {
  const native = event as unknown as PointerMotionSample & Event;
  const target = event.target as Node | null;
  const doc = target?.ownerDocument ?? (typeof document !== 'undefined' ? document : null);
  if (!doc) return false;
  if (!isHoverPointer(native)) return false;
  const tracker = trackers.get(doc);
  if (tracker) return tracker.guard.acceptsMove(event as unknown as PointerMotionSample & Event);
  /* No active menu tracker (a bare kit surface used without the hook):
     only accept an event the browser reports as moving. */
  const mx = typeof native.movementX === 'number' ? native.movementX : 0;
  const my = typeof native.movementY === 'number' ? native.movementY : 0;
  return mx !== 0 || my !== 0;
}

/** Nearest vertically scrolling ancestor that actually has overflow. */
function scrollportOf(element: HTMLElement): HTMLElement | null {
  let node = element.parentElement;
  while (node && node !== element.ownerDocument.body) {
    if (node.scrollHeight > node.clientHeight + 1) {
      const overflowY = getComputedStyle(node).overflowY;
      if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') return node;
    }
    node = node.parentElement;
  }
  return null;
}

/** True when any vertical edge of the row is clipped by its scrollport. */
export function isMenuRowClipped(row: HTMLElement): boolean {
  const scroller = scrollportOf(row);
  if (!scroller) return false;
  const box = scroller.getBoundingClientRect();
  const top = box.top + scroller.clientTop;
  const bottom = top + scroller.clientHeight;
  const rect = row.getBoundingClientRect();
  return rect.top < top - 0.5 || rect.bottom > bottom + 0.5;
}

/**
 * Capture-phase guard for Radix menu content (roadmap 462): Radix's items
 * focus themselves on mouse pointermove (`focus({ preventScroll: true })`).
 * WebKit (iPadOS) still scrolls a clipped row into view after that focus; the
 * move cascades into a different row under the parked cursor and the menu
 * scrolls away while the user only hovers near an edge. Cancelling the native
 * pointermove default only for mouse moves over a CLIPPED row makes Radix's
 * composed handler skip that focus; visible rows keep Radix's own focus /
 * submenu-hover behavior. The kit highlight is independent of DOM focus.
 */
export function guardRadixClippedHoverFocus(event: ReactPointerEvent): void {
  if (event.pointerType === 'touch') return;
  const target = event.target as Element | null;
  const row = target?.closest?.<HTMLElement>('[role="menuitem"]');
  if (row && isMenuRowClipped(row)) event.preventDefault();
}
