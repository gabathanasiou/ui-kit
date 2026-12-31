"use client";

/**
 * Known scroll containers inside floating menus. They are captured even while
 * at 0 so a size-clamp reset cannot silently lose the list's position.
 */
export const FLOATING_SCROLLER_SELECTOR =
  '[data-menu-items], [data-im-list], [data-search-scroller]';

export interface CapturedScrollPosition {
  element: HTMLElement;
  top: number;
  left: number;
}

const CHANGED_EPSILON = 0.01;

/**
 * Snapshot the panel and its scrollable descendants before any max-height
 * write. Reads only — no layout-mutating writes here.
 */
export function captureScrollPositions(panel: HTMLElement): CapturedScrollPosition[] {
  const captured = new Map<HTMLElement, CapturedScrollPosition>();
  const capture = (element: HTMLElement, always: boolean) => {
    if (captured.has(element)) return;
    const top = element.scrollTop;
    const left = element.scrollLeft;
    if (!Number.isFinite(top) || !Number.isFinite(left)) return;
    if (always || top !== 0 || left !== 0) {
      captured.set(element, { element, top, left });
    }
  };

  capture(panel, true);
  for (const element of panel.querySelectorAll<HTMLElement>(FLOATING_SCROLLER_SELECTOR)) {
    capture(element, true);
  }
  for (const element of panel.querySelectorAll<HTMLElement>('*')) {
    capture(element, false);
  }
  return [...captured.values()];
}

/**
 * Synchronously apply a final max-height and keep every scroller at its
 * captured offset (clamped to the new scrollable range). Capture and restore
 * happen in the same call, so newer user/keyboard scrolls are never reverted.
 * No write happens when the max-height is unchanged.
 */
export function setPanelMaxHeightPreservingScroll(panel: HTMLElement, height: number): void {
  const value = `${height}px`;
  if (panel.style.maxHeight === value) return;
  const captured = captureScrollPositions(panel);
  panel.style.maxHeight = value;
  restoreScrollPositions(captured);
}

/**
 * Restore captured scroll offsets after the final max-height is applied,
 * clamping to the final scrollable range. Two-phase (read all, then write only
 * changed offsets) so restoring several scrollers does not thrash layout.
 */
export function restoreScrollPositions(positions: readonly CapturedScrollPosition[]): void {
  const writes: Array<{
    element: HTMLElement;
    top: number;
    left: number;
    writeTop: boolean;
    writeLeft: boolean;
  }> = [];

  for (const position of positions) {
    const element = position.element;
    if (!element.isConnected) continue;
    const scrollHeight = Number.isFinite(element.scrollHeight) ? element.scrollHeight : 0;
    const clientHeight = Number.isFinite(element.clientHeight) ? element.clientHeight : 0;
    const scrollWidth = Number.isFinite(element.scrollWidth) ? element.scrollWidth : 0;
    const clientWidth = Number.isFinite(element.clientWidth) ? element.clientWidth : 0;
    const maxTop = Math.max(0, scrollHeight - clientHeight);
    const maxLeft = Math.max(0, scrollWidth - clientWidth);
    const top = Math.min(position.top, maxTop);
    const left = Math.min(position.left, maxLeft);
    const writeTop = Math.abs(element.scrollTop - top) > CHANGED_EPSILON;
    const writeLeft = Math.abs(element.scrollLeft - left) > CHANGED_EPSILON;
    if (writeTop || writeLeft) {
      writes.push({ element, top, left, writeTop, writeLeft });
    }
  }

  for (const write of writes) {
    if (write.writeTop) write.element.scrollTop = write.top;
    if (write.writeLeft) write.element.scrollLeft = write.left;
  }
}
