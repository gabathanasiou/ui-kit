import { type PointerEvent as ReactPointerEvent } from 'react';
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
/** Pure per-pointer coordinate history for one owner document. */
export declare class PointerMotionGuard {
    private readonly coords;
    private seed;
    private readonly decisions;
    /** Seed the baseline with the point of a deliberate trigger/context open. */
    seedAt(point: SeedPoint): void;
    /** Record a pointerdown coordinate (a deliberate press, never a hover). */
    handleDown(event: PointerMotionSample): void;
    /** Forget a cancelled pointer's baseline. */
    handleCancel(event: PointerMotionSample): void;
    /** Sample a pointermove and cache whether it is a genuine movement. */
    handleMove(event: object & PointerMotionSample): boolean;
    /** Consume the decision for this event, computing it if it was not sampled. */
    acceptsMove(event: object & PointerMotionSample): boolean;
    private computeMove;
}
/** Record the opening press point (context menus, trigger pointerdowns). */
export declare function seedMenuPointer(doc: Document | null | undefined, point: PointerMotionSample): void;
/**
 * Keep pointer coordinate tracking alive for a kit surface's document. One
 * capture listener pair per document (ref-counted across all mounted menus);
 * popout documents are isolated in their own WeakMap entry.
 */
export declare function useMenuPointerGuard(doc?: Document | null, seed?: {
    x: number;
    y: number;
} | null): void;
/**
 * Row-level predicate: true only for a mouse/pen pointermove that genuinely
 * changed coordinates since the previous sample for that pointer. Touch
 * moves never claim hover; taps keep using the coarse item handler.
 */
export declare function isGenuineMenuPointerMove(event: Event): boolean;
/** True when any vertical edge of the row is clipped by its scrollport. */
export declare function isMenuRowClipped(row: HTMLElement): boolean;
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
export declare function guardRadixClippedHoverFocus(event: ReactPointerEvent): void;
export {};
