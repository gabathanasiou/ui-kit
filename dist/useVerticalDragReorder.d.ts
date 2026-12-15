import React from 'react';
/**
 * Reusable vertical list drag-reorder with native Pointer Events (RM-433) —
 * no drag library. Mirrors the CallTimes modal grip interaction: 4px
 * activation distance, whole-row translate, one drop commit, Escape cancels.
 *
 * - Only the grip receives `onPointerDown` (`DragGrip` sets `touch-action:
 *   none` on the grip alone, so touch scrolling elsewhere in the row works).
 * - Rows reorder only inside their own `zone`; `draggable: false` rows are
 *   pinned and never dragged or dropped onto.
 * - `onReorder(key, overKey)` fires exactly ONCE on drop when the slot changed.
 *   Escape / pointercancel / lost capture restore with no commit.
 */
export interface VerticalDragReorderRow {
    key: string;
    zone: string;
    /** Default true; pass false for pinned/immovable rows. */
    draggable?: boolean;
}
export interface UseVerticalDragReorderOptions {
    rows: readonly VerticalDragReorderRow[];
    /** Return the row element for a key (a ref map lookup). */
    rowElement: (key: string) => HTMLElement | null;
    /** Called once on drop when the dragged row lands on a different row. */
    onReorder: (key: string, overKey: string) => void;
}
export interface VerticalDragGripProps {
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => void;
}
export interface UseVerticalDragReorderResult {
    draggingKey: string | null;
    overKey: string | null;
    gripProps: (key: string) => VerticalDragGripProps;
    /** Inline transform/z-index for a row while a drag is active. */
    rowStyle: (key: string) => React.CSSProperties | undefined;
}
export declare function useVerticalDragReorder({ rows, rowElement, onReorder, }: UseVerticalDragReorderOptions): UseVerticalDragReorderResult;
