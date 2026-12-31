import type { LocalRect } from '../floating/space';
/** Single gap kept between the active editor and the keyboard/visible edge. */
export declare const GLIDE_KEYBOARD_MARGIN_PX = 12;
export interface GlideKeyboardBand {
    top: number;
    bottom: number;
}
/** Keyboard-free visible band in the overlay layer's local CSS pixels. */
export declare function glideKeyboardBand(viewport: LocalRect, margin?: number): GlideKeyboardBand | null;
/**
 * Minimal UPWARD local-pixel shortfall that brings `rect`'s bottom inside
 * `band`. Never returns a negative value: during a keyboard session there is
 * no reverse/top correction (that caused caret/typing oscillation). Zero when
 * the rect already fits. Pure for unit tests.
 */
export declare function glideKeyboardRevealDelta(rect: {
    y: number;
    height: number;
}, band: GlideKeyboardBand): number;
/**
 * True when the visible viewport is shorter than the layout viewport even
 * after accounting for pinch zoom (`layout / scale`). A pure pinch zoom (the
 * visible box shrinks by the zoom factor) or an offset-only pan never counts
 * as a keyboard inset; zoom PLUS a real keyboard shrink does. Pure.
 */
export declare function keyboardOcclusion(layoutHeight: number, visibleClientHeight: number, zoom?: number): number;
export declare function keyboardInsetAboveZoom(layoutHeight: number, visibleClientHeight: number, zoom?: number, tolerance?: number): boolean;
/** Convert a layer-local scroll shortfall into page CSS px (layer scale aware). */
export declare function pageScrollDelta(localDelta: number, layerScaleY?: number): number;
export interface KeyboardPageScrollTargetInput {
    /** Root/page scroll position captured before the keyboard opened. */
    baselineScroll: number;
    /** Pre-keyboard cell rect in the overlay layer's unpanned local space. */
    anchor: {
        y: number;
        height: number;
    };
    /** Current visible viewport in layer-local CSS px (height matters; pan does not). */
    viewport: {
        width: number;
        height: number;
    };
    /** Page scroll range max (scrollHeight - clientHeight). */
    maxScroll: number;
    margin?: number;
    scaleY?: number;
}
/**
 * Absolute page-scroll position the keyboard reveal should end at. It is based
 * on the PRE-KEYBOARD anchor + the final visible viewport height, never on the
 * browser's interim scroll/pan state: iOS WKWebView may auto-scroll the root
 * while opening the keyboard, so the coordinator reconciles that UA
 * displacement back to this one minimal target (clamped to the page range).
 * The visualViewport offset pan is ignored here (measured separately by
 * `keyboardOcclusion`); it is never subtracted from the root scroll. Pure.
 */
export declare function keyboardPageScrollTarget(input: KeyboardPageScrollTargetInput): number;
