/**
 * Painted control geometry — the pure hit-test behind `controlCells.tsx`.
 *
 * A control cell owns a LANE at its right edge (or the whole cell, for a
 * full-bleed button). The renderer's `onClick` receives the pointer's local X
 * and the cell bounds, so deciding "was the lane hit?" must be one pure
 * function shared by every control kind — and unit-testable without a browser.
 */

/** The picker chevron lane (px at the cell's right edge). */
export const CONTROL_LANE = 24;
/** The in-cell action lane (px at the cell's right edge) — a value/text cell
 *  with one painted action glyph (roadmap 416). */
export const ACTION_LANE = 24;
/** Gap between a label and an after-text action lane (px). */
export const ACTION_LANE_GAP = 4;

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
export function actionFieldLaneGeometry(
  width: number,
  lane: ControlLane,
  placement: ActionFieldPlacement,
  textWidth: number,
  opts: { padding?: number; gap?: number } = {},
): ActionFieldLaneGeometry {
  const safeWidth = Math.max(0, width);
  if (lane === 'full') return { laneStart: 0, laneWidth: safeWidth, bodyWidth: 0 };
  const laneWidth = Math.min(safeWidth, Math.max(0, lane));
  const padding = opts.padding ?? 8;
  const gap = opts.gap ?? ACTION_LANE_GAP;
  const maxStart = Math.max(0, safeWidth - laneWidth);
  if (placement === 'after-text') {
    const start = Math.min(maxStart, Math.max(0, padding + Math.max(0, textWidth) + gap));
    return { laneStart: start, laneWidth, bodyWidth: start };
  }
  const start = maxStart;
  return { laneStart: start, laneWidth, bodyWidth: start };
}

/** True when `localX` (cell/span-local px) hits an action lane at the given
 *  placement + measured label width. */
export function isActionFieldLaneHit(
  localX: number,
  width: number,
  lane: ControlLane,
  placement: ActionFieldPlacement,
  textWidth: number,
  opts: { padding?: number; gap?: number } = {},
): boolean {
  if (!Number.isFinite(localX) || width <= 0) return false;
  const g = actionFieldLaneGeometry(width, lane, placement, textWidth, opts);
  return localX >= g.laneStart && localX <= g.laneStart + g.laneWidth;
}
/** The default glyph lane (px at the cell's right edge). */
export const GLYPH_LANE = 28;
/** The painted press flash length (ms). */
export const PRESS_MS = 90;

export type ControlLane = number | 'full';

/** True when `localX` (cell-local px) lands in the control lane.
 *
 *  `'full'` makes the whole cell the target (a full-bleed glyph button). A
 *  numeric lane is measured from the RIGHT edge, like the chevron it paints. */
export function isControlHit(localX: number, width: number, lane: ControlLane): boolean {
  if (lane === 'full') return localX >= 0 && localX <= width;
  if (!Number.isFinite(localX) || width <= 0) return false;
  const start = width - Math.max(0, lane);
  return localX >= start && localX <= width;
}

/** Resolve a painted lane width against the responsive Glide theme. Lane
 *  values equal to the factory default (`fallback`) follow the theme's
 *  coarse-scaled default; explicit custom widths stay fixed; `'full'` covers
 *  the whole cell. No theme / desktop theme → the original constant (pixel
 *  parity at fine pointers). */
export function resolveControlLane(
  lane: ControlLane | undefined,
  fallback: number,
  theme?: object | null,
): ControlLane {
  if (lane === 'full') return lane;
  const scaled = (theme as { glideControlLane?: number } | null | undefined)?.glideControlLane ?? fallback;
  if (lane === undefined) return scaled;
  return lane === fallback ? scaled : lane;
}
