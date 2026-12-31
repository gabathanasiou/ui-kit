/**
 * Painted control geometry — the pure hit-test behind `controlCells.tsx`.
 *
 * A control cell owns a LANE at its right edge (or the whole cell, for a
 * full-bleed button). The renderer's `onClick` receives the pointer's local X
 * and the cell bounds, so deciding "was the lane hit?" must be one pure
 * function shared by every control kind — and unit-testable without a browser.
 */
/** The picker chevron lane (px at the cell's right edge). */
export declare const CONTROL_LANE = 24;
/** The in-cell action lane (px at the cell's right edge) — a value/text cell
 *  with one painted action glyph (roadmap 416). */
export declare const ACTION_LANE = 24;
/** Gap between a label and an after-text action lane (px). */
export declare const ACTION_LANE_GAP = 4;
/** Where the action lane sits inside a value/text cell.
 *  - `trailing`: the standard right-edge lane (editable description/line rows);
 *  - `after-text`: immediately after the (truncated) label with a small gap —
 *    structural heading spans keep the info glyph beside the name instead of
 *    far away at the span's right edge (roadmap 416 follow-up). */
export type ActionFieldPlacement = 'trailing' | 'after-text';
export interface ActionFieldLaneGeometry {
    /** Cell-local x of the lane's left edge (span-local for merged headings). */
    laneStart: number;
    laneWidth: number;
    /** Width the text is clipped to (ends at the lane start). */
    bodyWidth: number;
}
/** Pure lane geometry shared by the renderer's draw + click hit-test. */
export declare function actionFieldLaneGeometry(width: number, lane: ControlLane, placement: ActionFieldPlacement, textWidth: number, opts?: {
    padding?: number;
    gap?: number;
}): ActionFieldLaneGeometry;
/** True when `localX` (cell/span-local px) hits an action lane at the given
 *  placement + measured label width. */
export declare function isActionFieldLaneHit(localX: number, width: number, lane: ControlLane, placement: ActionFieldPlacement, textWidth: number, opts?: {
    padding?: number;
    gap?: number;
}): boolean;
/** The default glyph lane (px at the cell's right edge). */
export declare const GLYPH_LANE = 28;
/** The painted press flash length (ms). */
export declare const PRESS_MS = 90;
export type ControlLane = number | 'full';
/** True when `localX` (cell-local px) lands in the control lane.
 *
 *  `'full'` makes the whole cell the target (a full-bleed glyph button). A
 *  numeric lane is measured from the RIGHT edge, like the chevron it paints. */
export declare function isControlHit(localX: number, width: number, lane: ControlLane): boolean;
/** Resolve a painted lane width against the responsive Glide theme. Lane
 *  values equal to the factory default (`fallback`) follow the theme's
 *  coarse-scaled default; explicit custom widths stay fixed; `'full'` covers
 *  the whole cell. No theme / desktop theme → the original constant (pixel
 *  parity at fine pointers). */
export declare function resolveControlLane(lane: ControlLane | undefined, fallback: number, theme?: object | null): ControlLane;
