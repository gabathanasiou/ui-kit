import { describe, expect, it } from 'vitest';
import {
  ACTION_LANE,
  ACTION_LANE_GAP,
  CONTROL_LANE,
  GLYPH_LANE,
  actionFieldLaneGeometry,
  isActionFieldLaneHit,
  isControlHit,
} from '../glide/controlGeometry';

/* The painted control lane hit-test — the one piece of the canvas control
   cells that is pure logic (see docs/GLIDE.md). */
describe('isControlHit', () => {
  it('hits the right-hand lane from its left edge to the cell edge', () => {
    const width = 120;
    expect(isControlHit(width - CONTROL_LANE, width, CONTROL_LANE)).toBe(true);
    expect(isControlHit(width, width, CONTROL_LANE)).toBe(true);
    expect(isControlHit(width - CONTROL_LANE - 0.5, width, CONTROL_LANE)).toBe(false);
    expect(isControlHit(0, width, CONTROL_LANE)).toBe(false);
  });

  it('hits the in-cell action lane at the trailing edge and leaves the text body free', () => {
    const width = 300;
    expect(isControlHit(width - ACTION_LANE, width, ACTION_LANE)).toBe(true);
    expect(isControlHit(width - ACTION_LANE - 1, width, ACTION_LANE)).toBe(false);
    expect(isControlHit(40, width, ACTION_LANE)).toBe(false);
  });

  it('places an after-text lane just past the label with a small gap (structural headings)', () => {
    // Heading span 740px wide, label 120px: lane starts at padding 8 + 120 + gap 4.
    const g = actionFieldLaneGeometry(740, ACTION_LANE, 'after-text', 120, { padding: 8, gap: ACTION_LANE_GAP });
    expect(g.laneStart).toBe(8 + 120 + ACTION_LANE_GAP);
    expect(g.laneWidth).toBe(ACTION_LANE);
    expect(g.bodyWidth).toBe(g.laneStart);
    expect(isActionFieldLaneHit(g.laneStart + 2, 740, ACTION_LANE, 'after-text', 120, { padding: 8 })).toBe(true);
    expect(isActionFieldLaneHit(g.laneStart - 1, 740, ACTION_LANE, 'after-text', 120, { padding: 8 })).toBe(false);
    // Not at the far right of the span any more.
    expect(isActionFieldLaneHit(740 - 4, 740, ACTION_LANE, 'after-text', 120, { padding: 8 })).toBe(false);
    // A long label clamps the lane to the trailing edge and clips the label before it.
    const long = actionFieldLaneGeometry(740, ACTION_LANE, 'after-text', 2000, { padding: 8 });
    expect(long.laneStart).toBe(740 - ACTION_LANE);
    expect(long.bodyWidth).toBe(740 - ACTION_LANE);
    // The full painted lane rectangle (including both edges) is clickable.
    expect(isActionFieldLaneHit(long.laneStart, 740, ACTION_LANE, 'after-text', 2000, { padding: 8 })).toBe(true);
    expect(isActionFieldLaneHit(long.laneStart + long.laneWidth, 740, ACTION_LANE, 'after-text', 2000, { padding: 8 })).toBe(true);
    expect(isActionFieldLaneHit(long.laneStart + long.laneWidth + 0.5, 740, ACTION_LANE, 'after-text', 2000, { padding: 8 })).toBe(false);
    // Trailing stays at the right edge regardless of label width.
    const trailing = actionFieldLaneGeometry(740, ACTION_LANE, 'trailing', 120, { padding: 8 });
    expect(trailing.laneStart).toBe(740 - ACTION_LANE);
  });

  it('a full lane makes the whole cell the target', () => {
    expect(isControlHit(0, 120, 'full')).toBe(true);
    expect(isControlHit(120, 120, 'full')).toBe(true);
    expect(isControlHit(-1, 120, 'full')).toBe(false);
    expect(isControlHit(121, 120, 'full')).toBe(false);
  });

  it('clamps a lane wider than the cell to the whole cell', () => {
    expect(isControlHit(0, 10, GLYPH_LANE)).toBe(true);
    expect(isControlHit(10, 10, GLYPH_LANE)).toBe(true);
  });

  it('ignores a non-finite pointer position', () => {
    expect(isControlHit(Number.NaN, 120, CONTROL_LANE)).toBe(false);
  });
});
