export declare const FLOATING_SETTLE_MS = 120;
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
export declare function observeAnchorMovement(win: Window, resolveAnchor: () => Element | null, onChange: () => void): AnchorMovementObserver;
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
export declare function observeFloatingViewport(win: Window, doc: Document, options: FloatingViewportObserverOptions): () => void;
