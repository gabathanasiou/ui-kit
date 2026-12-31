import { type FloatingSpace, type LocalRect } from './floating/space';
export interface ModalFloating {
    enabled: boolean;
    /** Owner document's floating layer (null in legacy mode / before first open). */
    layer: HTMLElement | null;
    /** Visible visual viewport in layer-local CSS px, reactive to viewport events. */
    viewport: LocalRect;
    /** Measure the layer's current local space synchronously (probe-based). */
    measure: () => FloatingSpace | null;
    /** A connected element's layout rect converted into layer-local CSS px. */
    localRect: (el: Element) => LocalRect | null;
    /** Convert a client rect to layer-local CSS px using a fresh measurement. */
    localRectOf: (rect: {
        left: number;
        top: number;
        width: number;
        height: number;
    }) => LocalRect | null;
}
export type LocalSpace = Pick<FloatingSpace, 'origin' | 'scale'>;
export declare function layerLocalRect(el: Element, space: LocalSpace): LocalRect;
export declare function localRectInLayer(el: Element, layer: HTMLElement): LocalRect;
/** Local visible viewport + coordinate space of a fixed containing block. */
export interface FixedLocalSpace extends LocalSpace {
    viewport: LocalRect;
}
/**
 * Measure the visible visual viewport in the local CSS coordinates of a
 * legacy `position:fixed` modal's containing block (the body). Uses 0×0 +
 * 100×100 + inset fixed probes in that block, so WebKit pinch/pan (where
 * getBoundingClientRect is visual-relative and fixed is layout-relative),
 * live-zoom Safari and CSS zoom/popout documents all resolve through the same
 * geometry. Probes are removed synchronously.
 */
export declare function measureFixedLocalViewport(doc: Document, host?: Element | null): FixedLocalSpace | null;
export declare function centeredModalPosition(viewport: LocalRect, rect: {
    width: number;
    height: number;
}, edge?: number): {
    left: number;
    top: number;
};
export declare function clampedModalPosition(viewport: LocalRect, rect: {
    width: number;
    height: number;
}, left: number, top: number, edge?: number): {
    left: number;
    top: number;
};
export interface ModalFrame {
    left: number;
    top: number;
    width: number;
    height: number;
}
export declare const KEYBOARD_FRAME_TWEEN_MS = 180;
export declare function easeModalFrameTween(t: number): number;
export declare function interpolateModalFrame(from: ModalFrame, to: ModalFrame, t: number): ModalFrame;
export interface ModalKeyboardBase {
    viewport: LocalRect;
    left: number;
    top: number;
    width: number;
    height: number;
    dragged: boolean;
}
/** Keyboard-open frame: fit inside the measured visible viewport. Natural-size
 *  modals stay vertically centered; oversized modals fill the available height
 *  and scroll their body. */
export declare function keyboardModalFrame(base: ModalKeyboardBase, visible: LocalRect, edge?: number): ModalFrame;
export declare function sameModalFrame(a: ModalFrame, b: ModalFrame, tolerance?: number): boolean;
/** Pre-keyboard frame restored after the keyboard closes. */
export declare function baseModalFrame(base: ModalKeyboardBase, edge?: number): ModalFrame;
export declare function localRectToModalFrame(rect: LocalRect): ModalFrame;
export interface ModalClientBox {
    left: number;
    top: number;
    width: number;
    height: number;
}
export interface ModalComputedTransform {
    transform: string;
    transformOrigin: string;
}
/** Undo the content's own CSS transform for measurement. The entrance zoom
 *  (scale 0.94 → 1, origin center) and the stack FLIP (translate + scale,
 *  origin 0 0) shrink the painted rect; a keyboard session latched while one
 *  is in flight must capture the LAYOUT box or the base frame stays scaled. */
export declare function untransformModalBox(rect: ModalClientBox, style: ModalComputedTransform): ModalClientBox;
/**
 * Shared per-document modal scroll lock: freezes the real document scroller
 * without moving/sticky-breaking body styles, records the exact saved scroll
 * when the modal stack goes 0 → 1, holds that position on actual document
 * scroll events, and restores it when the last modal closes. A non-passive
 * touchmove guard stops single-finger Safari background panning that did not
 * start inside a vertical scroller (pinch/range/selection text fields stay
 * allowed). Pinch zoom and visual-viewport panning are never touched.
 */
export declare function lockDocumentScroll(doc: Document): () => void;
export declare function clientRectInLayer(rect: {
    left: number;
    top: number;
    width: number;
    height: number;
}, space: FloatingSpace): LocalRect;
export declare function isZoomScale(scale: number): boolean;
/**
 * Whether a settled visible-viewport update came from a pinch/magnifier zoom
 * (or pan while zoomed) and must re-centre an un-dragged modal even if the
 * old position still happens to fit. Plain keyboard/resize viewport changes
 * (scale stays 1) keep the existing keyboard rules. This is the zoom-out
 * regression guard: 1.25 -> 1 is a zoom transition even though it shrinks
 * nothing.
 */
export declare function shouldRecenterOnModalViewportChange(prevViewport: LocalRect | null, nextViewport: LocalRect, prevScale: number, nextScale: number): boolean;
/**
 * Reactive layer + visible-viewport state for the Modal shell. Does nothing in
 * legacy mode (no floating layer is created, no listeners run), so the legacy
 * DOM stays byte-for-byte the same.
 */
export declare function useModalFloating(enabled: boolean, open: boolean, doc: Document | null): ModalFloating;
export declare function retainModalLayerStacking(layer: HTMLElement): () => void;
/**
 * Layer-local twin of overlayMorph.playRectMorph: the FLIP rects are measured
 * and applied in the floating layer's local CSS pixels, so the motion is
 * correct under Layer scale (CSS zoom / transformed layer) too. Token,
 * timing, easing and cleanup mirror playRectMorph exactly.
 */
export declare function playLayerRectMorph(token: {
    current: number;
}, el: HTMLElement, from: LocalRect, measure: () => FloatingSpace | null, onDone?: () => void): void;
