/**
 * Shared native pointer drag-reorder geometry (RM-433) — pure, DOM-free.
 *
 * Used by `useVerticalDragReorder` (and any future kit list that reuses the
 * `DragGrip` button). Rows only reorder within their own `zone`; rows marked
 * `draggable: false` (pinned / locked) are never dragged and never accept a
 * drop. No drag library dependency.
 */
/** Pixels of pointer travel before a press on the grip becomes a drag. */
export declare const DRAG_ACTIVATION_DISTANCE = 4;
export interface DragReorderGeometryRow {
    key: string;
    /** Items only reorder inside the same zone. */
    zone: string;
    /** false = pinned/immovable: never dragged and never a drop target. */
    draggable: boolean;
    /** Viewport-space snapshot taken when the drag activates. */
    top: number;
    height: number;
}
export declare function isDragActivated(dx: number, dy: number, distance?: number): boolean;
/** Closest same-zone draggable row CENTER to the dragged row's center. */
export declare function nearestDragTarget(rows: readonly DragReorderGeometryRow[], activeKey: string, activeCenterY: number): string | null;
export interface DragRowTransform {
    translateY: number;
    kind: 'active' | 'shifted';
}
/**
 * Per-row translate offsets for a vertical drag: the active row follows the
 * pointer (`deltaY`), rows between the source and target slot shift by the
 * active row's height. Pinned rows and other zones never move.
 */
export declare function verticalDragTransforms(rows: readonly DragReorderGeometryRow[], activeKey: string, overKey: string, deltaY: number, activeHeight: number): Map<string, DragRowTransform>;
