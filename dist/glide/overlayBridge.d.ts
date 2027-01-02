/**
 * Glide overlay coordinator — the ONE bridge between the vendored Glide
 * overlay editor and the shared floating positioning engine (`src/floating/`).
 *
 * It is scoped to the active editor and its host (`hostRef`): the vendor
 * editor subscribes only while it is mounted, and calls `coordinate(...)` once
 * per update with a resolver for its live cell bounds.
 *
 * Placement rules (single coordinator, single gap):
 *  - While the visual viewport burst is unsettled, follow the cell only (no
 *    page scroll, no residual clamp) so the editor never races the keyboard.
 *  - Capture the page scroll position + cell anchor while the keyboard is
 *    closed. At the quiet settle, if the keyboard actually shrinks the measured
 *    viewport, reconcile ONLY the page scroller (or nearest scrollable page
 *    container inside a modal boundary) to the minimal absolute target derived
 *    from that pre-keyboard anchor and the final visible height. This also
 *    corrects a UA keyboard auto-scroll of the root (iOS WKWebView may move the
 *    root by far more than needed) without counting or chasing the
 *    visualViewport offset pan, then remeasures the live cell synchronously and
 *    applies the residual above-keyboard clamp in the same update with the
 *    same gap.
 *  - Never scroll the grid's internal `.dvn-scroller`; the reconciliation is a
 *    one-time opening transition correction (never a scroll lock). Only an
 *    actual keyboard occlusion increase (or initial open with the keyboard
 *    already up) arms a reveal; pure visualViewport pan/pinch reanchors without
 *    unlocking the clamp or re-arming.
 */
import type { RefObject } from 'react';
import { type LocalRect } from '../floating/space';
export interface GlideClientRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface GlideOverlayPlacement {
    /** Live cell rect in client coords AFTER any coordinated page scroll. */
    client: GlideClientRect;
    /** Final editor box in the overlay layer's local CSS px. */
    local: LocalRect;
    /** Visible visual viewport in the same layer-local space. */
    viewport: LocalRect;
}
export interface GlideOverlayBridge {
    /** The single gap between the editor and the measured visible edge. */
    gap: number;
    /** Active-editor viewport/scroll subscription; returns cleanup. */
    observe(onChange: () => void): () => void;
    /** Coordinate placement for the open editor (see module comment). */
    coordinate(readTarget: () => GlideClientRect | null | undefined): GlideOverlayPlacement | null;
}
/**
 * Resolve the page's own scroll container for `host`: the nearest scrollable
 * ancestor up to a modal boundary, otherwise the document scroller when no
 * modal/dialog boundary or scroll lock is involved. Never returns the grid's
 * internal `.dvn-scroller` or any descendant scroller. Returns null for a
 * locked modal boundary.
 */
export declare function findPageScrollContainer(host: HTMLElement): HTMLElement | null;
/**
 * Scroll the page's own scroll container by `delta` CSS px: the nearest
 * scrollable ancestor of `host` up to a modal boundary, otherwise the document
 * scroller when no modal/dialog boundary or scroll lock is involved. Never
 * touches the grid's internal `.dvn-scroller` or any descendant scroller.
 */
export declare function scrollPageToReveal(host: HTMLElement, delta: number): boolean;
/** A touch editor belongs to the grid's positioned host inside the dialog.
 * This keeps the input in the focus scope and moves it with the modal body. */
export declare function mountModalGridLayer(host: HTMLElement): HTMLElement;
export declare function createGlideOverlayBridge(layer: HTMLElement, hostRef?: RefObject<HTMLElement | null>): GlideOverlayBridge;
