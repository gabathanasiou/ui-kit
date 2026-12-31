/**
 * Known scroll containers inside floating menus. They are captured even while
 * at 0 so a size-clamp reset cannot silently lose the list's position.
 */
export declare const FLOATING_SCROLLER_SELECTOR = "[data-menu-items], [data-im-list], [data-search-scroller]";
export interface CapturedScrollPosition {
    element: HTMLElement;
    top: number;
    left: number;
}
/**
 * Snapshot the panel and its scrollable descendants before any max-height
 * write. Reads only — no layout-mutating writes here.
 */
export declare function captureScrollPositions(panel: HTMLElement): CapturedScrollPosition[];
/**
 * Synchronously apply a final max-height and keep every scroller at its
 * captured offset (clamped to the new scrollable range). Capture and restore
 * happen in the same call, so newer user/keyboard scrolls are never reverted.
 * No write happens when the max-height is unchanged.
 */
export declare function setPanelMaxHeightPreservingScroll(panel: HTMLElement, height: number): void;
/**
 * Restore captured scroll offsets after the final max-height is applied,
 * clamping to the final scrollable range. Two-phase (read all, then write only
 * changed offsets) so restoring several scrollers does not thrash layout.
 */
export declare function restoreScrollPositions(positions: readonly CapturedScrollPosition[]): void;
