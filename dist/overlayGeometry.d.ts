/** A viewport or overlay-local point in CSS pixels. */
export type OverlayPoint = {
    x: number;
    y: number;
};
/** Origin of an overlay's containing block in viewport coordinates. */
export type OverlayOrigin = OverlayPoint;
/** A border-box viewport rect's left/top. */
export type OverlayOriginRect = {
    left: number;
    top: number;
};
/** Local CSS pixel scale of an overlay layer (CSS zoom / transforms). */
export type OverlayScale = {
    x: number;
    y: number;
};
/** Mapping between client (viewport) pixels and an overlay layer's local CSS
 *  pixels: `client = origin + local * scale`. */
export type OverlaySpace = {
    origin: OverlayOrigin;
    scale: OverlayScale;
};
/** A layout-space rect used for viewport bounds (`x/y/width/height`). */
export type OverlayBox = {
    x: number;
    y: number;
    width: number;
    height: number;
};
/**
 * Shared raw-overlay geometry (WebKit zoom/pinch-safe, no UA sniffing).
 *
 * Raw `position: fixed` overlays are authored in client coordinates, but
 * their CSS `left`/`top` resolve against the containing block's local CSS
 * space. That space can be shifted (WebKit pinch zoom / transformed portal)
 * AND scaled (CSS `zoom` on html/body, transformed ancestors). Measure it
 * with a probe in the overlay's own parent instead of assuming `(0, 0)`/1×.
 */
/** Probe box (CSS px) used to measure an overlay space's origin and scale. */
export declare const OVERLAY_PROBE_SIZE = 100;
/** Padding-box origin: border-box viewport rect + the element's client border. */
export declare function overlayOriginFromRect(rect: OverlayOriginRect, clientLeft?: number, clientTop?: number): OverlayOrigin;
/** Translate a client-space target point into overlay-local coordinates. */
export declare function localOverlayPoint(target: OverlayPoint, origin: OverlayOrigin, scale?: OverlayScale): OverlayOrigin;
/** Inverse of `localOverlayPoint`: local CSS coords → client coords. */
export declare function overlayViewportPoint(local: OverlayPoint, origin: OverlayOrigin, scale?: OverlayScale): OverlayOrigin;
/** Build an overlay space from a measured probe rect (origin + CSS scale). */
export declare function overlaySpaceFromRect(rect: OverlayOriginRect & {
    width: number;
    height: number;
}, probeSize?: number, clientLeft?: number, clientTop?: number): OverlaySpace;
type ProbePosition = 'fixed' | 'absolute';
/**
 * Measure the overlay containing-block origin for `portal` (an explicit
 * positioned/fixed layer such as `#portal` or `data-glide-overlay-layer`),
 * or the fixed origin probe in that portal's owner document — so iframe and
 * popout documents measure their own window, never the opener's.
 */
export declare function readOverlayOrigin(portal?: Element | null): OverlayOrigin;
/** Where a `position: fixed; left:0; top:0` box actually paints in `doc`'s
 *  client coordinates (the reference frame of `getBoundingClientRect`).
 *  Called synchronously; the probe is invisible and removed in the same task. */
export declare function readFixedOrigin(doc?: Document | null): OverlayOrigin;
/** Convenience: translate a viewport point using `readOverlayOrigin(portal)`. */
export declare function overlayLocalPoint(target: OverlayPoint, portal?: Element | null): OverlayOrigin;
/**
 * Measure the local CSS space an overlay child of `host` paints in:
 * origin (where local `left:0;top:0` lands in client coordinates) and scale
 * (how many client pixels one local CSS pixel covers — CSS zoom, ancestor
 * transforms). The probe is appended INSIDE `host` so it shares the overlay's
 * containing block; it is removed synchronously.
 */
export declare function readOverlaySpace(host?: Element | null, doc?: Document | null, position?: ProbePosition): OverlaySpace;
/**
 * True when WebKit pinch zoom reports `getBoundingClientRect` relative to the
 * VISUAL viewport (client coords = layout coords - visualViewport offset).
 * Detected from the root element's rect (html sits at -scrollX/Y in layout
 * coords, so visual-relative reports `-scrollX/Y - offsetLeft/Top`) — works
 * whether fixed layers are anchored to the layout viewport (probe `-offset`)
 * or follow the zoom (probe `0`, new macOS Safari). Only runs while an offset
 * is present, so CSS zoom / normal desktop skip it untouched.
 */
export declare function clientRectsAreVisualRelative(doc: Document, win: Window): boolean;
/**
 * Translate a layout-space visible viewport box (`readFrame().usable`) into
 * the overlay's local CSS space. Normal desktop (0 offset), CSS zoom and
 * layout-relative client rects pass through `usable`; WebKit visual-relative
 * client rects first shift the box by `-offsetLeft/Top` into client space,
 * then map it through the overlay space (origin + scale). This keeps
 * flip/shift/size (available height, max height, width clamps) in the SAME
 * coordinate space as the anchor and the fixed panel.
 */
export declare function localOverlayViewportBox(space: OverlaySpace, usable: OverlayBox, doc: Document | null, win: Window | null): OverlayBox;
/**
 * Reactive overlay origin: re-measures on the shared viewport observer
 * (window/visualViewport resize, scroll, visibility, trailing settles) and
 * when the portal or its containing block resizes. Returns the same object
 * when coordinates are unchanged. SSR-safe: no window/document access during
 * render and all listeners are removed on cleanup.
 */
export declare function useOverlayOrigin(portal?: Element | null, doc?: Document | null): OverlayOrigin;
/** Reactive version of `readOverlaySpace` for layers that stay mounted while
 *  zoom/pan changes (e.g. an open ContextMenu). Uses the same shared viewport
 *  observer and containing-block resize tracking as `useOverlayOrigin`. */
export declare function useOverlaySpace(host?: Element | null, doc?: Document | null, position?: ProbePosition): OverlaySpace;
export {};
