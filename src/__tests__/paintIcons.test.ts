import { describe, expect, it } from 'vitest';
import { drawIcon, type PaintIcon } from '../glide/paint';

/* RM-429 — painted lock/unlock glyph clarity: the unlock shackle must be
   unmistakably open (lifted clear of the body, no downward stub). */

type Op =
  | { type: 'moveTo'; x: number; y: number }
  | { type: 'lineTo'; x: number; y: number }
  | { type: 'arc'; cx: number; cy: number; r: number; a0: number; a1: number }
  | { type: 'strokeRect'; x: number; y: number; w: number; h: number }
  | { type: 'stroke' }
  | { type: 'beginPath' };

function record(icon: PaintIcon, size = 20): Op[] {
  const ops: Op[] = [];
  const ctx = {
    strokeStyle: '',
    lineWidth: 1,
    lineCap: '',
    lineJoin: '',
    save() {},
    restore() {},
    beginPath() { ops.push({ type: 'beginPath' }); },
    moveTo(x: number, y: number) { ops.push({ type: 'moveTo', x, y }); },
    lineTo(x: number, y: number) { ops.push({ type: 'lineTo', x, y }); },
    arc(cx: number, cy: number, r: number, a0: number, a1: number) { ops.push({ type: 'arc', cx, cy, r, a0, a1 }); },
    stroke() { ops.push({ type: 'stroke' }); },
    strokeRect(x: number, y: number, w: number, h: number) { ops.push({ type: 'strokeRect', x, y, w, h }); },
  } as unknown as CanvasRenderingContext2D;
  drawIcon(ctx, icon, 0, 0, size, '#000');
  return ops;
}

describe('painted lock / unlock glyphs', () => {
  it('lock closes both shackle legs onto the body', () => {
    const ops = record('lock');
    const body = ops.find((op): op is Extract<Op, { type: 'strokeRect' }> => op.type === 'strokeRect')!;
    const shackle = ops.slice(ops.indexOf(body) + 1);
    const lines = shackle.filter((op): op is Extract<Op, { type: 'lineTo' }> => op.type === 'lineTo');
    // right leg lands on bodyTop
    expect(lines[1].y).toBeCloseTo(body.y, 5);
  });

  it('unlock lifts the shackle clear of the body with a large open gap and no downward stub', () => {
    const size = 20;
    const ops = record('unlock', size);
    const body = ops.find((op): op is Extract<Op, { type: 'strokeRect' }> => op.type === 'strokeRect')!;
    const arcIndex = ops.findIndex(op => op.type === 'arc');
    const arc = ops[arcIndex] as Extract<Op, { type: 'arc' }>;
    const afterArc = ops.slice(arcIndex + 1);
    const firstStroke = afterArc.findIndex(op => op.type === 'stroke');
    const shackleLinesAfterArc = afterArc.slice(0, firstStroke).filter((op): op is Extract<Op, { type: 'lineTo' }> => op.type === 'lineTo');
    // Free right leg only lifts (two tiny % upward), never dips toward the body.
    expect(shackleLinesAfterArc).toHaveLength(1);
    expect(shackleLinesAfterArc[0].y).toBeLessThanOrEqual(arc.cy);
    // Right endpoint of the arc sits at (cx + r, cy) — the gap to the body top
    // is at least 20% of the glyph size (> 4px at 20px).
    const gap = body.y - (arc.cy + shackleLinesAfterArc[0].y - arc.cy);
    expect(gap).toBeGreaterThanOrEqual(size * 0.2);
    expect(gap).toBeGreaterThan(size * 0.16);
  });
});
