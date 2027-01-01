/* fork: touch gesture lifecycle (RM-550) */
export declare const TOUCH_HOLD_MS = 500;
export declare const TOUCH_MOVE_THRESHOLD = 10;
export declare const TOUCH_CLICK_SUPPRESS_MS = 600;
export declare const TOUCH_CONTEXT_SUPPRESS_MS = 800;
export declare const TOUCH_HANDLE_ATTR = "data-glide-touch-handle";
export declare const TOUCH_HANDLE_SELECTOR: string;
export interface TouchPointerLike {
    readonly pointerId?: number;
    readonly pointerType?: string;
    readonly isPrimary?: boolean;
    readonly clientX?: number;
    readonly clientY?: number;
    readonly target?: EventTarget | null;
}
/** Single shared touch/pen pointer predicate: true for `pointerType` touch or
 *  pen (Apple Pencil), false for mouse; a TouchEvent without pointerType is
 *  also true. The grid and the touch-selection handle owner both consume it. */
export declare function isTouchPointerEvent(ev: unknown): boolean;
/** Shared weak membership: true while the given scroller is being driven by
 *  an active pen pan fallback (cleared on all terminal paths). */
export declare function isStylusPanActive(scroller: unknown): boolean;
export declare function isTouchHandleTarget(target: unknown): boolean;
export declare function isTouchSelectedLocation(selection: unknown, args: { kind?: string; location: readonly [number, number] } | null | undefined): boolean;
export interface TouchHoldDetail {
    pointerId: number;
    x: number;
    y: number;
    downEvent: Event;
    elapsed: number;
}
export interface TouchTapDetail {
    pointerId: number;
    startX: number;
    startY: number;
    x: number;
    y: number;
    downEvent: Event;
    upEvent: Event;
    elapsed: number;
    holdFired: boolean;
}
export interface TouchAbortDetail {
    pointerId: number;
    startX: number;
    startY: number;
    x: number;
    y: number;
    downEvent: Event;
    event: Event | undefined;
    elapsed: number;
    reason: string;
}
export interface TouchGestureOptions {
    holdMs?: number;
    moveThreshold?: number;
    clickSuppressMs?: number;
    contextSuppressMs?: number;
    now?: () => number;
    setTimer?: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
    clearTimer?: (id: ReturnType<typeof setTimeout>) => void;
    /** Bound click/contextmenu suppression to events whose target belongs to
     *  this grid; other grids/menus at the same point are never swallowed. */
    isOwnedTarget?: (target: unknown) => boolean;
    onHold?: (detail: TouchHoldDetail) => boolean;
    onTap?: (detail: TouchTapDetail) => void;
    onAbort?: (detail: TouchAbortDetail) => void;
}
export interface TouchGesture {
    pointerDown(ev: TouchPointerLike, eligible?: boolean): boolean;
    pointerMove(ev: TouchPointerLike): void;
    pointerUp(ev: TouchPointerLike): { type: "ignored" | "aborted" | "consumed" | "tap"; reason?: string };
    pointerCancel(ev: TouchPointerLike): boolean;
    abort(reason?: string, ev?: unknown, clearTracked?: boolean): boolean;
    isActive(): boolean;
    hasActivePointer(ev?: TouchPointerLike | null): boolean;
    isTrackedPointer(ev?: TouchPointerLike | null): boolean;
    hasTouchPointers(): boolean;
    consumeClick(ev?: TouchPointerLike | null): boolean;
    shouldSuppressContextMenu(ev?: TouchPointerLike | null): boolean;
    cancel(): void;
}
export declare function createTouchGesture(options?: TouchGestureOptions): TouchGesture;

export interface StylusPanScroller {
    scrollLeft: number;
    scrollTop: number;
    scrollWidth?: number;
    scrollHeight?: number;
    clientWidth?: number;
    clientHeight?: number;
}
export interface StylusPanScrollOptions {
    moveThreshold?: number;
}
export interface StylusPanScroll {
    /** Begin tracking a pen drag. Clears any prior pan; returns true only for
     *  a primary pen pointer on a scrollable scroller (touch/mouse are false).
     *  Manual panning engages past `moveThreshold`; the slop up to the
     *  threshold is excluded from the scroll delta. */
    start(ev: TouchPointerLike | null | undefined, scroller: StylusPanScroller | null | undefined): boolean;
    /** Feed a pointermove; returns true when it manually scrolled the scroller. */
    move(ev: TouchPointerLike): boolean;
    /** Finish the matching pointer; returns true when the gesture panned
     *  manually at any point. Native panning is never augmented. */
    end(ev?: TouchPointerLike | null): boolean;
    /** Cancel the matching pointer without a final scroll flush. */
    cancel(ev?: TouchPointerLike | null): boolean;
    reset(): void;
    isTracking(): boolean;
}
export declare function createStylusPanScroll(options?: StylusPanScrollOptions): StylusPanScroll;
