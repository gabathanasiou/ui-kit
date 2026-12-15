/**
 * Shared native pointer drag-reorder geometry (RM-433) — pure, DOM-free.
 *
 * Used by `useVerticalDragReorder` (and any future kit list that reuses the
 * `DragGrip` button). Rows only reorder within their own `zone`; rows marked
 * `draggable: false` (pinned / locked) are never dragged and never accept a
 * drop. No drag library dependency.
 */

/** Pixels of pointer travel before a press on the grip becomes a drag. */
export const DRAG_ACTIVATION_DISTANCE = 4;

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

export function isDragActivated(
  dx: number,
  dy: number,
  distance = DRAG_ACTIVATION_DISTANCE,
): boolean {
  return Math.hypot(dx, dy) >= distance;
}

/** Closest same-zone draggable row CENTER to the dragged row's center. */
export function nearestDragTarget(
  rows: readonly DragReorderGeometryRow[],
  activeKey: string,
  activeCenterY: number,
): string | null {
  const active = rows.find(row => row.key === activeKey);
  if (!active || !active.draggable) return null;
  let best: string | null = null;
  let bestDistance = Infinity;
  for (const row of rows) {
    if (!row.draggable || row.zone !== active.zone) continue;
    const center = row.top + row.height / 2;
    const distance = Math.abs(center - activeCenterY);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = row.key;
    }
  }
  return best;
}

export interface DragRowTransform {
  translateY: number;
  kind: 'active' | 'shifted';
}

/**
 * Per-row translate offsets for a vertical drag: the active row follows the
 * pointer (`deltaY`), rows between the source and target slot shift by the
 * active row's height. Pinned rows and other zones never move.
 */
export function verticalDragTransforms(
  rows: readonly DragReorderGeometryRow[],
  activeKey: string,
  overKey: string,
  deltaY: number,
  activeHeight: number,
): Map<string, DragRowTransform> {
  const out = new Map<string, DragRowTransform>();
  const active = rows.find(row => row.key === activeKey);
  if (!active || !active.draggable) return out;
  out.set(activeKey, { translateY: deltaY, kind: 'active' });
  const zoneKeys = rows
    .filter(row => row.draggable && row.zone === active.zone)
    .map(row => row.key);
  const from = zoneKeys.indexOf(activeKey);
  const to = zoneKeys.indexOf(overKey);
  if (from < 0 || to < 0 || from === to) return out;
  if (from < to) {
    for (let i = from + 1; i <= to; i++) out.set(zoneKeys[i], { translateY: -activeHeight, kind: 'shifted' });
  } else {
    for (let i = to; i < from; i++) out.set(zoneKeys[i], { translateY: activeHeight, kind: 'shifted' });
  }
  return out;
}
