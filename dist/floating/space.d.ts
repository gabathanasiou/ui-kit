/** A rect in CSS pixels. Layer-local for placement; client for measurement. */
export interface LocalRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface VisualViewportLike {
    offsetLeft: number;
    offsetTop: number;
    width: number;
    height: number;
    scale: number;
}
export interface VisibleViewportInput {
    vv: VisualViewportLike | null;
    innerWidth: number;
    innerHeight: number;
    /** Client position of a `position:fixed;left:0;top:0` 0x0 probe. */
    fixedOrigin: {
        x: number;
        y: number;
    };
    /** Client size of a `position:fixed;inset:0` hidden probe. */
    fixedInsetSize: {
        width: number;
        height: number;
    };
}
export interface FloatingSpace {
    layer: HTMLElement;
    origin: {
        x: number;
        y: number;
    };
    scale: {
        x: number;
        y: number;
    };
    /** Visible visual viewport in layer-local CSS pixels. */
    viewport: LocalRect;
}
export type ClientRectLike = {
    left: number;
    top: number;
    width: number;
    height: number;
} | LocalRect;
/**
 * Pure viewport-model truth table. `getBoundingClientRect` coordinates are
 * client coordinates; this maps them to the visible visual viewport in client
 * coordinates without user-agent sniffing.
 */
export declare function visibleViewportClientRect(input: VisibleViewportInput): LocalRect;
/** Translate a client-coordinate rect into a layer's local CSS-pixel rect. */
export declare function clientRectToLocal(rect: ClientRectLike, origin: {
    x: number;
    y: number;
}, scale: {
    x: number;
    y: number;
}): LocalRect;
/**
 * Measure a floating layer's local CSS space plus the visible viewport in that
 * space. Probes are appended and removed synchronously and never left in the
 * DOM.
 */
export declare function measureFloatingSpace(layer: HTMLElement): FloatingSpace;
