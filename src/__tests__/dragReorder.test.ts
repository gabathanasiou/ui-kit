import { describe, expect, it } from 'vitest';
import {
  DRAG_ACTIVATION_DISTANCE,
  isDragActivated,
  nearestDragTarget,
  verticalDragTransforms,
  type DragReorderGeometryRow,
} from '../dragReorder';

/* RM-433 — native drag-reorder geometry shared by the kit grip/list hook. */

function rows(): DragReorderGeometryRow[] {
  return [
    { key: 'locked', zone: 'locked', draggable: false, top: 0, height: 30 },
    { key: 'frozenA', zone: 'frozen', draggable: true, top: 30, height: 30 },
    { key: 'frozenB', zone: 'frozen', draggable: true, top: 60, height: 30 },
    { key: 'a', zone: 'rest', draggable: true, top: 90, height: 30 },
    { key: 'b', zone: 'rest', draggable: true, top: 120, height: 30 },
    { key: 'c', zone: 'rest', draggable: true, top: 150, height: 30 },
  ];
}

describe('drag activation distance', () => {
  it('matches the CallTimes grip 4px activation threshold', () => {
    expect(DRAG_ACTIVATION_DISTANCE).toBe(4);
    expect(isDragActivated(3.9, 0)).toBe(false);
    expect(isDragActivated(0, 4)).toBe(true);
    expect(isDragActivated(3, 3)).toBe(true);
  });
});

describe('nearestDragTarget', () => {
  it('picks the closest same-zone draggable row center', () => {
    const r = rows();
    expect(nearestDragTarget(r, 'b', 160)).toBe('c');
    expect(nearestDragTarget(r, 'c', 30)).toBe('a');
    expect(nearestDragTarget(r, 'frozenA', 75)).toBe('frozenB');
    expect(nearestDragTarget(r, 'c', 125)).toBe('b');
  });

  it('never targets pinned rows or other zones', () => {
    const r = rows();
    // Dragging rest row 'c' up toward the locked/frozen rows clamps inside rest.
    expect(nearestDragTarget(r, 'c', 0)).toBe('a');
    const withLocked: DragReorderGeometryRow[] = [
      { key: 'locked', zone: 'locked', draggable: false, top: 0, height: 30 },
      { key: 'a', zone: 'rest', draggable: true, top: 30, height: 30 },
    ];
    expect(nearestDragTarget(withLocked, 'a', 0)).toBe('a');
  });

  it('returns null for a non-draggable active row', () => {
    expect(nearestDragTarget(rows(), 'locked', 0)).toBeNull();
  });
});

describe('verticalDragTransforms', () => {
  it('moves the active row with the pointer and shifts rows between source and target', () => {
    const r = rows();
    const down = verticalDragTransforms(r, 'a', 'c', 55, 30);
    expect(down.get('a')).toEqual({ translateY: 55, kind: 'active' });
    expect(down.get('b')).toEqual({ translateY: -30, kind: 'shifted' });
    expect(down.get('c')).toEqual({ translateY: -30, kind: 'shifted' });
    // Other zones never shift.
    expect(down.has('frozenA')).toBe(false);
    expect(down.has('locked')).toBe(false);

    const up = verticalDragTransforms(r, 'c', 'a', -55, 30);
    expect(up.get('c')).toEqual({ translateY: -55, kind: 'active' });
    expect(up.get('a')).toEqual({ translateY: 30, kind: 'shifted' });
    expect(up.get('b')).toEqual({ translateY: 30, kind: 'shifted' });
  });

  it('leaves only the active row transformed when the target is itself or pinned', () => {
    const r = rows();
    const same = verticalDragTransforms(r, 'b', 'b', 12, 30);
    expect([...same.keys()]).toEqual(['b']);
    const locked = verticalDragTransforms(r, 'locked', 'a', 12, 30);
    expect(locked.size).toBe(0);
  });
});
