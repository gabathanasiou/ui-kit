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
export type Rect = {
    x: number;
    y: number;
    width: number;
    height: number;
};
export type Insets = {
    left: number;
    right: number;
    top: number;
    bottom: number;
};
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
export declare function visualViewportBox(win: Window): {
    x: number;
    y: number;
    width: number;
    height: number;
};
/** Real device safe-area insets (0 on devices without edge-to-edge). */
export declare function safeAreaInsets(doc?: Document | null): Insets;
/** Build a frame from raw parts (pure; unit-testable and reusable by apps). */
export declare function frameFromParts(visual: Rect, layout: Rect, safe: Insets, scale?: number): Frame;
/** Read one layout-coordinate frame of the window's visible geometry. */
export declare function readFrame(win: Window): Frame;
/**
 * Subscribe to coalesced frame changes for `win`. One set of listeners per
 * window, shared across every consumer; the callback runs once synchronously
 * with the current frame, then only for changed rounded geometry after an
 * event burst settles into the next animation frame. Cleanup removes the
 * listeners when the last subscriber leaves.
 */
export declare function observeFrame(win: Window, apply: (frame: Frame) => void): () => void;
