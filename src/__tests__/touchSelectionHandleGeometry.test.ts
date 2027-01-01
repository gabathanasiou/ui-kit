import { describe, expect, it } from 'vitest';

// @ts-expect-error Vendored JS geometry helper has no declaration file in the kit TS graph.
import { TOUCH_HANDLE_ACTIVE_SIZE, TOUCH_HANDLE_GAP, TOUCH_HANDLE_HIT_DEPTH, TOUCH_HANDLE_HIT_IN, TOUCH_HANDLE_HIT_LENGTH, TOUCH_HANDLE_HIT_OUT, TOUCH_HANDLE_LONG, TOUCH_HANDLE_THICK, TOUCH_HANDLE_VIEW_MARGIN, cellColumnAtX, cellRowAtY, clipFrozenSelection, handleEligibility, handleHitRects, handleLayout, intersectRects, normalizeHandleSelection, normalizeSelectionRange, rangesEqual, resizeRangeByDrag, resizeSpanByDrag, selectionRectFromBounds, selectionWithColumnSpan, selectionWithRange, selectionWithRowSpan, spansEqual, subtractRects } from '../../vendor/glide-data-grid/dist/esm/data-editor/touch-selection-handles-geometry.js';
// @ts-expect-error Vendored JS class used to verify CompactSelection update semantics.
import { CompactSelection } from '../../vendor/glide-data-grid/dist/esm/internal/data-grid/data-grid-types.js';

/* RM-534 touch selection handles — pure geometry regressions. */

const OPTS = { columns: 8, rows: 10, markerOffset: 1 };
const RANGE = { x: 2, y: 2, width: 2, height: 2 };

describe('normalizeSelectionRange', () => {
  it('clamps a range to the marker-inclusive grid bounds', () => {
    expect(normalizeSelectionRange({ current: { range: { x: 0, y: -2, width: 20, height: 30 } } }, OPTS)).toEqual({
      x: 1, y: 0, width: 7, height: 10,
    });
  });

  it('returns null without a current range or real data columns/rows', () => {
    expect(normalizeSelectionRange({ current: undefined }, OPTS)).toBeNull();
    expect(normalizeSelectionRange({ current: { range: RANGE } }, { columns: 1, rows: 5, markerOffset: 1 })).toBeNull();
    expect(normalizeSelectionRange({ current: { range: RANGE } }, { columns: 8, rows: 0, markerOffset: 0 })).toBeNull();
  });

  it('accepts no-markers coordinates and a range already in bounds', () => {
    expect(normalizeSelectionRange({ current: { range: { x: 0, y: 0, width: 1, height: 1 } } }, { columns: 4, rows: 4, markerOffset: 0 }))
      .toEqual({ x: 0, y: 0, width: 1, height: 1 });
  });
});

describe('normalizeHandleSelection', () => {
  const empty = () => CompactSelection.empty();
  const rows = (slices: Array<[number, number]>) => CompactSelection.create(slices);
  const selectRows = (slices: Array<[number, number]>, extra: Record<string, unknown> = {}) =>
    ({ current: undefined, rows: rows(slices), columns: empty(), ...extra });
  const selectCols = (slices: Array<[number, number]>, extra: Record<string, unknown> = {}) =>
    ({ current: undefined, rows: empty(), columns: rows(slices), ...extra });

  it('keeps current-range mode, gated by rangeSelect', () => {
    const selection = {
      current: { range: RANGE, cell: [2, 2], rangeStack: [] },
      rows: rows([[2, 4]]),
      columns: rows([[2, 4]]),
    };
    expect(normalizeHandleSelection(selection, OPTS)).toEqual({ mode: 'range', range: RANGE });
    expect(normalizeHandleSelection(selection, { ...OPTS, rangeSelect: 'none' })).toBeNull();
  });

  it('resolves contiguous whole-row and whole-column selections into real data spans', () => {
    expect(normalizeHandleSelection(selectRows([[2, 5]]), OPTS)).toEqual({
      mode: 'rows', span: { start: 2, end: 5 }, range: { x: 1, y: 2, width: 7, height: 3 },
    });
    expect(normalizeHandleSelection(selectCols([[2, 5]]), OPTS)).toEqual({
      mode: 'columns', span: { start: 2, end: 5 }, range: { x: 2, y: 0, width: 3, height: 10 },
    });
    expect(normalizeHandleSelection(selectRows([[2, 5]]), { ...OPTS, rangeSelect: 'none' }))
      .not.toBeNull();
  });

  it('excludes markers, the synthetic add row and out-of-range action columns', () => {
    // Rows 8..11 clipped to real data rows 8..9 (rows 10/11 are add-row space).
    expect(normalizeHandleSelection(selectRows([[8, 12]]), OPTS)).toEqual({
      mode: 'rows', span: { start: 8, end: 10 }, range: { x: 1, y: 8, width: 7, height: 2 },
    });
    expect(normalizeHandleSelection(selectRows([[10, 12]]), OPTS)).toBeNull();
    // Marker column 0 is excluded; trailing columns after maxCol are excluded.
    expect(normalizeHandleSelection(selectCols([[0, 3]]), OPTS)).toEqual({
      mode: 'columns',
      span: { start: 1, end: 3 },
      range: { x: 1, y: 0, width: 2, height: 10 },
    });
    expect(normalizeHandleSelection(selectCols([[0, 1]]), OPTS)).toBeNull();
    expect(normalizeHandleSelection(selectCols([[8, 12]]), OPTS)).toBeNull();
    expect(normalizeHandleSelection(selectCols([[1, 12]]), OPTS)).toEqual({
      mode: 'columns',
      span: { start: 1, end: 8 },
      range: { x: 1, y: 0, width: 7, height: 10 },
    });
  });

  it('requires one contiguous slice and ignores mixed row+column selections', () => {
    expect(normalizeHandleSelection(selectRows([[2, 3], [5, 6]]), OPTS)).toBeNull();
    expect(normalizeHandleSelection(selectCols([[2, 3], [5, 6]]), OPTS)).toBeNull();
    expect(normalizeHandleSelection({
      current: undefined,
      rows: rows([[2, 4]]),
      columns: rows([[2, 4]]),
    }, OPTS)).toBeNull();
    expect(normalizeHandleSelection({ current: undefined, rows: empty(), columns: empty() }, OPTS)).toBeNull();
  });

  it('classifies select-all selections without edge handles', () => {
    const allRows = normalizeHandleSelection(selectRows([[0, 10]]), OPTS)!;
    expect(allRows.mode).toBe('rows');
    expect(handleEligibility(allRows.range, OPTS, allRows.mode))
      .toEqual({ top: false, right: false, bottom: false, left: false });
    const allCols = normalizeHandleSelection(selectCols([[1, 8]]), OPTS)!;
    expect(allCols.mode).toBe('columns');
    expect(handleEligibility(allCols.range, OPTS, allCols.mode))
      .toEqual({ top: false, right: false, bottom: false, left: false });
    expect(normalizeHandleSelection({
      current: undefined,
      rows: rows([[0, 10]]),
      columns: rows([[1, 8]]),
    }, OPTS)).toBeNull();
  });
});

describe('handleEligibility row/column modes', () => {
  const rowRange = (start: number, end: number) => ({ x: 1, y: start, width: 7, height: end - start });
  const colRange = (start: number, end: number) => ({ x: start, y: 0, width: end - start, height: 10 });

  it('shows only top/bottom for row selections, hiding reaching edges', () => {
    expect(handleEligibility(rowRange(2, 5), OPTS, 'rows')).toEqual({ top: true, right: false, bottom: true, left: false });
    expect(handleEligibility(rowRange(0, 3), OPTS, 'rows')).toEqual({ top: false, right: false, bottom: true, left: false });
    expect(handleEligibility(rowRange(7, 10), OPTS, 'rows')).toEqual({ top: true, right: false, bottom: false, left: false });
    expect(handleEligibility(rowRange(0, 10), OPTS, 'rows')).toEqual({ top: false, right: false, bottom: false, left: false });
  });

  it('shows only left/right for column selections, hiding reaching edges', () => {
    expect(handleEligibility(colRange(2, 5), OPTS, 'columns')).toEqual({ top: false, right: true, bottom: false, left: true });
    expect(handleEligibility(colRange(1, 3), OPTS, 'columns')).toEqual({ top: false, right: true, bottom: false, left: false });
    expect(handleEligibility(colRange(6, 8), OPTS, 'columns')).toEqual({ top: false, right: false, bottom: false, left: true });
    expect(handleEligibility(colRange(1, 8), OPTS, 'columns')).toEqual({ top: false, right: false, bottom: false, left: false });
  });
});

describe('handleEligibility', () => {
  it('shows every edge for an interior selection', () => {
    expect(handleEligibility(RANGE, OPTS)).toEqual({ top: true, right: true, bottom: true, left: true });
  });

  it('skips unavailable edges at corners', () => {
    expect(handleEligibility({ x: 1, y: 0, width: 2, height: 2 }, OPTS))
      .toEqual({ top: false, right: true, bottom: true, left: false });
    expect(handleEligibility({ x: 6, y: 8, width: 2, height: 2 }, OPTS))
      .toEqual({ top: true, right: false, bottom: false, left: true });
  });

  it('shows no handles for the full range or a single-cell grid', () => {
    expect(handleEligibility({ x: 1, y: 0, width: 7, height: 10 }, OPTS))
      .toEqual({ top: false, right: false, bottom: false, left: false });
    expect(handleEligibility({ x: 1, y: 0, width: 1, height: 1 }, { columns: 2, rows: 1, markerOffset: 1 }))
      .toEqual({ top: false, right: false, bottom: false, left: false });
  });

  it('handles single-row and single-column selections at boundaries', () => {
    // Single row at the top: no top handle, bottom yes.
    expect(handleEligibility({ x: 2, y: 0, width: 1, height: 1 }, OPTS))
      .toEqual({ top: false, right: true, bottom: true, left: true });
    // Single row at the bottom: top yes, bottom no.
    expect(handleEligibility({ x: 2, y: 9, width: 1, height: 1 }, OPTS))
      .toEqual({ top: true, right: true, bottom: false, left: true });
    // Single column beside the marker gutter: no left, right yes.
    expect(handleEligibility({ x: 1, y: 2, width: 1, height: 1 }, OPTS))
      .toEqual({ top: true, right: true, bottom: true, left: false });
    // Single column at the last data column: left yes, right no.
    expect(handleEligibility({ x: 7, y: 2, width: 1, height: 1 }, OPTS))
      .toEqual({ top: true, right: false, bottom: true, left: true });
  });

  it('accounts for the marker gutter in the logical bounds', () => {
    // Full data width with markers (x=1..7) has no horizontal handles.
    expect(handleEligibility({ x: 1, y: 2, width: 7, height: 1 }, OPTS))
      .toEqual({ top: true, right: false, bottom: true, left: false });
    // Without markers the same full data width starts at x=0.
    expect(handleEligibility({ x: 0, y: 2, width: 8, height: 1 }, { columns: 8, rows: 10, markerOffset: 0 }))
      .toEqual({ top: true, right: false, bottom: true, left: false });
  });

  it('hides all edges when rangeSelect cannot resize a range', () => {
    for (const rangeSelect of ['none', 'cell', 'multi-cell']) {
      expect(handleEligibility(RANGE, { ...OPTS, rangeSelect }))
        .toEqual({ top: false, right: false, bottom: false, left: false });
    }
    expect(handleEligibility(RANGE, { ...OPTS, rangeSelect: 'rect' }))
      .toEqual({ top: true, right: true, bottom: true, left: true });
    expect(handleEligibility(RANGE, { ...OPTS, rangeSelect: 'multi-rect' }))
      .toEqual({ top: true, right: true, bottom: true, left: true });
  });

  it('updates live when bounds change', () => {
    // Range 2..3 in columns 8/rows10 is interior; shrinking the grid to 4x4
    // pins the right/bottom edges, and growing it again re-enables them.
    expect(handleEligibility(RANGE, { columns: 4, rows: 4, markerOffset: 1 }))
      .toEqual({ top: true, right: false, bottom: false, left: true });
    expect(handleEligibility(RANGE, { columns: 8, rows: 10, markerOffset: 1 }))
      .toEqual({ top: true, right: true, bottom: true, left: true });
  });
});

describe('selectionRectFromBounds', () => {
  const getBounds = (col: number, row: number) => ({ x: col * 100, y: row * 30, width: 100, height: 30 });
  const padded = (col: number, row: number) => ({ x: (col - 1) * 100, y: (row - 1) * 30, width: 101, height: 31 });

  it('trims the +1px gridline padding from the last column and row', () => {
    expect(selectionRectFromBounds(RANGE, padded)).toEqual({ x: 100, y: 30, width: 200, height: 60 });
  });

  it('works for a single cell and rejects invalid bounds', () => {
    expect(selectionRectFromBounds({ x: 2, y: 2, width: 1, height: 1 }, padded)).toEqual({ x: 100, y: 30, width: 100, height: 30 });
    expect(selectionRectFromBounds(RANGE, getBounds)).toEqual({ x: 200, y: 60, width: 199, height: 59 });
    expect(selectionRectFromBounds(RANGE, () => undefined)).toBeNull();
  });
});

describe('intersectRects', () => {
  it('returns the overlap or null when disjoint', () => {
    expect(intersectRects({ x: 0, y: 0, width: 10, height: 10 }, { x: 5, y: 5, width: 10, height: 10 }))
      .toEqual({ x: 5, y: 5, width: 5, height: 5 });
    expect(intersectRects({ x: 0, y: 0, width: 10, height: 10 }, { x: 10, y: 0, width: 10, height: 10 })).toBeNull();
  });
});

describe('clipFrozenSelection', () => {
  const rect = { x: 100, y: 40, width: 80, height: 36 };

  it('clips a scrolling-only selection hidden under the frozen pane to its boundary', () => {
    expect(clipFrozenSelection(rect, 130)).toEqual({ x: 130, y: 40, width: 50, height: 36 });
  });

  it('leaves selections clear of the frozen pane unchanged and hides fully hidden ones', () => {
    expect(clipFrozenSelection(rect, 90)).toBe(rect);
    expect(clipFrozenSelection(rect, 100)).toBe(rect);
    expect(clipFrozenSelection(rect, 180)).toBeNull();
    expect(clipFrozenSelection(rect, 220)).toBeNull();
    expect(clipFrozenSelection(rect, Number.NaN)).toBe(rect);
    expect(clipFrozenSelection(null, 120)).toBeNull();
  });
});

describe('handleLayout', () => {
  it('places short edge-parallel resting strokes just outside the midpoints', () => {
    const rect = { x: 10, y: 20, width: 100, height: 60 };
    const layout = handleLayout(rect, null, null)!;
    const offset = TOUCH_HANDLE_GAP + TOUCH_HANDLE_THICK / 2;
    expect(layout.top).toMatchObject({ x: 60, y: 20 - offset, width: TOUCH_HANDLE_LONG, height: TOUCH_HANDLE_THICK, active: false });
    expect(layout.bottom).toMatchObject({ x: 60, y: 80 + offset, width: TOUCH_HANDLE_LONG, height: TOUCH_HANDLE_THICK });
    expect(layout.left).toMatchObject({ x: 10 - offset, y: 50, width: TOUCH_HANDLE_THICK, height: TOUCH_HANDLE_LONG });
    expect(layout.right).toMatchObject({ x: 110 + offset, y: 50, width: TOUCH_HANDLE_THICK, height: TOUCH_HANDLE_LONG });
  });

  it('morphs the active dot on the resting midpoint in place with no stem or outward offset', () => {
    const rect = { x: 10, y: 20, width: 100, height: 60 };
    const rest = handleLayout(rect, null, null)!;
    const center = (h: { x: number; y: number }) => ({ x: h.x, y: h.y });
    for (const dir of ['top', 'right', 'bottom', 'left'] as const) {
      const active = handleLayout(rect, dir, null)!;
      expect(active[dir]).toMatchObject({
        width: TOUCH_HANDLE_ACTIVE_SIZE,
        height: TOUCH_HANDLE_ACTIVE_SIZE,
        active: true,
      });
      expect(center(active[dir]!)).toEqual(center(rest[dir]!));
      expect((active[dir] as { stem?: unknown }).stem).toBeUndefined();
      expect(active[dir]!.x).toBe(rest[dir]!.x);
      expect(active[dir]!.y).toBe(rest[dir]!.y);
    }
    const active = handleLayout(rect, 'left', null)!;
    expect(active.top).toMatchObject({ width: TOUCH_HANDLE_LONG, height: TOUCH_HANDLE_THICK, active: false });
    expect(rest.left.width).toBe(TOUCH_HANDLE_THICK);
  });

  it('clamps the in-place dot inside the visible viewport only near edges', () => {
    const viewport = { x: 0, y: 0, width: 500, height: 500 };
    const radius = TOUCH_HANDLE_ACTIVE_SIZE / 2;
    const nearTop = { x: 100, y: 4, width: 50, height: 30 };
    const top = handleLayout(nearTop, 'top', null, viewport)!.top!;
    expect(top.y).toBe(radius + TOUCH_HANDLE_VIEW_MARGIN);
    expect(top.y - radius).toBeGreaterThanOrEqual(0);
    expect((top as { stem?: unknown }).stem).toBeUndefined();
    const nearRight = { x: 470, y: 100, width: 30, height: 40 };
    const right = handleLayout(nearRight, 'right', null, viewport)!.right!;
    expect(right.x).toBe(viewport.width - radius - TOUCH_HANDLE_VIEW_MARGIN);
    expect(right.x + radius).toBeLessThanOrEqual(viewport.width);
    // Interior selections keep the exact resting midpoint (in-place morph).
    const interiorRect = { x: 200, y: 200, width: 50, height: 40 };
    const interiorRest = handleLayout(interiorRect, null, null)!.bottom!;
    const interior = handleLayout(interiorRect, 'bottom', null, viewport)!.bottom!;
    expect(interior.y).toBe(interiorRest.y);
  });

  it('skips ineligible directions but keeps the grabbed handle mounted during a drag', () => {
    const rect = { x: 10, y: 20, width: 100, height: 60 };
    const eligibility = { top: false, right: true, bottom: false, left: false };
    const layout = handleLayout(rect, null, eligibility)!;
    expect(Object.keys(layout)).toEqual(['right']);
    // The active handle stays rendered (and captured) even at the last row/col.
    const activeAtBoundary = handleLayout(rect, 'bottom', { top: false, right: false, bottom: false, left: false })!;
    expect(Object.keys(activeAtBoundary)).toEqual(['bottom']);
    expect(activeAtBoundary.bottom.active).toBe(true);
  });
});

describe('handleHitRects', () => {
  const rect = { x: 100, y: 200, width: 120, height: 60 };
  const contains = (r: { x: number; y: number; width: number; height: number }, x: number, y: number) =>
    x >= r.x && x < r.x + r.width && y >= r.y && y < r.y + r.height;
  const insideAny = (rects: Array<{ x: number; y: number; width: number; height: number }>, x: number, y: number) =>
    rects.some((r) => contains(r, x, y));

  it('is a ~44x22 band split into outward 11 + inward 11 with trimmed corners', () => {
    expect(TOUCH_HANDLE_HIT_DEPTH).toBe(TOUCH_HANDLE_HIT_IN + TOUCH_HANDLE_HIT_OUT);
    expect(TOUCH_HANDLE_HIT_DEPTH).toBeGreaterThanOrEqual(22);
    expect(TOUCH_HANDLE_HIT_DEPTH).toBeLessThanOrEqual(24);
    const top = handleHitRects('top', rect)!;
    expect(top).toHaveLength(2);
    expect(top[0]).toEqual({
      x: 100 + (120 - TOUCH_HANDLE_HIT_LENGTH) / 2,
      y: 200 - TOUCH_HANDLE_HIT_OUT,
      width: TOUCH_HANDLE_HIT_LENGTH,
      height: TOUCH_HANDLE_HIT_OUT,
    });
    expect(top[1]).toEqual({
      x: top[0].x,
      y: 200,
      width: TOUCH_HANDLE_HIT_LENGTH,
      height: TOUCH_HANDLE_HIT_IN,
    });
    // 44 long x 22 deep overall, centred on the edge midpoint.
    const bottom = handleHitRects('bottom', rect)!;
    expect(bottom[0].y).toBe(260);
    expect(bottom[0].height).toBe(TOUCH_HANDLE_HIT_OUT);
    expect(bottom[1].y + bottom[1].height).toBe(260);
    expect(bottom[1].height).toBe(TOUCH_HANDLE_HIT_IN);
    // Near misses each direction.
    expect(insideAny(top, 160, 200 - 10)).toBe(true);
    expect(insideAny(top, 160, 200 - 12)).toBe(false);
    expect(insideAny(top, 160, 200 + 10)).toBe(true);
    expect(insideAny(top, 160, 200 + 12)).toBe(false);
    expect(insideAny(top, 160 - 21, 200 - 5)).toBe(true);
    expect(insideAny(top, 160 - 23, 200 - 5)).toBe(false);
    const left = handleHitRects('left', rect)!;
    const right = handleHitRects('right', rect)!;
    expect(left[0].x).toBe(100 - TOUCH_HANDLE_HIT_OUT);
    expect(left[1].x).toBe(100);
    expect(left[1].width).toBe(TOUCH_HANDLE_HIT_IN);
    expect(right[0].x).toBe(220);
    expect(right[1].x + right[1].width).toBe(220);
    expect(right[1].width).toBe(TOUCH_HANDLE_HIT_IN);
  });

  it('keeps all four handle hit rects disjoint, including dense 36x24 cells', () => {
    for (const r of [rect, { x: 0, y: 0, width: 36, height: 24 }, { x: 0, y: 0, width: 20, height: 18 }]) {
      const all = (['top', 'right', 'bottom', 'left'] as const).flatMap((dir) => handleHitRects(dir, r));
      for (let i = 0; i < all.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
          expect(intersectRects(all[i], all[j])).toBeNull();
        }
      }
    }
    // Cell corner inside the selection is not covered by any inward tab.
    const dense = { x: 0, y: 0, width: 36, height: 24 };
    const all = (['top', 'right', 'bottom', 'left'] as const).flatMap((dir) => handleHitRects(dir, dense));
    expect(insideAny(all, 5, 5)).toBe(false);
    expect(insideAny(all, 31, 19)).toBe(false);
  });

  it('protects adjacent cell centres and 24/28px picker-lane centres', () => {
    const dense = { x: 0, y: 0, width: 36, height: 24 };
    const top = handleHitRects('top', dense)!;
    const right = handleHitRects('right', dense)!;
    const left = handleHitRects('left', dense)!;
    // Dense 24px row centre 12px above / below is outside the 11px outward band.
    expect(insideAny(top, 18, -12)).toBe(false);
    expect(insideAny(handleHitRects('bottom', dense)!, 18, 24 + 12)).toBe(false);
    // Adjacent 36px column centre 18px away is outside.
    expect(insideAny(right, 36 + 18, 12)).toBe(false);
    expect(insideAny(left, -18, 12)).toBe(false);
    // Right-aligned 24px picker lane centre is 12px from the shared edge:
    // left neighbour's lane (outward) and own cell's lane (inward) are safe.
    expect(insideAny(left, -12, 12)).toBe(false);
    expect(insideAny(right, 36 - 12, 12)).toBe(false);
    // A 28px glyph lane centre 14px from the right edge is safe too.
    expect(insideAny(right, 36 - 14, 12)).toBe(false);
  });

  it('carves painted control lanes out of hit rects and keeps a full-depth non-control grip', () => {
    const all = (rects: Array<{ x: number; y: number; width: number; height: number }>) =>
      (['top', 'right', 'bottom', 'left'] as const).flatMap((dir) => handleHitRects(dir, rect, rects));

    // The selected cell's right picker lane removes the natural right band;
    // the generous grip slides to the nearest free space outside the lane
    // instead of shrinking to a half-depth target.
    const ownLane = { x: rect.x + rect.width - 24, y: rect.y, width: 24, height: rect.height };
    const rightBase = handleHitRects('right', rect);
    const rightCarved = handleHitRects('right', rect, [ownLane]);
    expect(rightCarved).toHaveLength(1);
    expect(rightCarved[0].width).toBe(22);
    expect(rightCarved[0].height).toBe(44);
    expect(intersectRects(rightCarved[0], ownLane)).toBeNull();
    expect(handleHitRects('top', rect, [ownLane])).toEqual(handleHitRects('top', rect));
    expect(handleHitRects('left', rect, [ownLane])).toEqual(handleHitRects('left', rect));

    // A left neighbour's right picker lane removes the left outward band; the
    // replacement grip sits just inside the selection, clear of the lane.
    const neighbourLane = { x: rect.x - 24, y: rect.y, width: 24, height: rect.height };
    const leftCarved = handleHitRects('left', rect, [neighbourLane]);
    expect(leftCarved).toHaveLength(1);
    expect(leftCarved[0].width).toBe(22);
    expect(leftCarved[0].height).toBeGreaterThanOrEqual(30);
    expect(intersectRects(leftCarved[0], neighbourLane)).toBeNull();

    // Controls covering both sides of the boundary still keep a generous grip
    // in the free body area (the picker/action-column case).
    const rightControl = { x: rect.x + rect.width, y: rect.y, width: 24, height: rect.height };
    const squeezed = handleHitRects('right', rect, [ownLane, rightControl]);
    expect(squeezed).toHaveLength(1);
    expect(squeezed[0].width).toBe(22);
    expect(squeezed[0].height).toBeGreaterThanOrEqual(30);
    expect(intersectRects(squeezed[0], ownLane)).toBeNull();
    expect(intersectRects(squeezed[0], rightControl)).toBeNull();
    expect(squeezed[0].x + squeezed[0].width).toBeLessThanOrEqual(ownLane.x);
    expect(squeezed[0].x).toBeGreaterThanOrEqual(rect.x);

    // A control inside the top inward tab splits it around the control.
    const centreLane = { x: rect.x + 50, y: rect.y, width: 10, height: rect.height };
    const topCarved = handleHitRects('top', rect, [centreLane]);
    expect(topCarved).toHaveLength(3);
    for (const piece of topCarved) expect(intersectRects(piece, centreLane)).toBeNull();
    expect(subtractRects(rightBase, [ownLane])).toEqual([rightBase[0]]);
    // Multiple control rects stay out of every fragment.
    for (const piece of all([ownLane, neighbourLane, centreLane])) {
      expect(intersectRects(piece, ownLane)).toBeNull();
      expect(intersectRects(piece, neighbourLane)).toBeNull();
      expect(intersectRects(piece, centreLane)).toBeNull();
    }
  });

  it('contains the resting stroke but never covers the cell corner', () => {
    const layout = handleLayout(rect, null, null)!;
    const top = handleHitRects('top', rect)!;
    const stroke = {
      x: layout.top.x - layout.top.width / 2,
      y: layout.top.y - layout.top.height / 2,
      width: layout.top.width,
      height: layout.top.height,
    };
    const inside = (a: typeof stroke, b: typeof stroke) => a.x >= b.x && a.y >= b.y
      && a.x + a.width <= b.x + b.width && a.y + a.height <= b.y + b.height;
    expect(inside(stroke, top[0])).toBe(true);
    // Inward tab excludes the outer 11px corner columns.
    expect(insideAny(top, rect.x + 2, rect.y + 2)).toBe(false);
    expect(insideAny(top, rect.x + rect.width - 2, rect.y + 2)).toBe(false);
  });
});

describe('resizeRangeByDrag', () => {
  const drag = (handle: string, overrides: Record<string, unknown> = {}) => resizeRangeByDrag({
    startRange: RANGE,
    handle,
    startFingerCol: 0,
    startFingerRow: 3,
    fingerCol: 0,
    fingerRow: 3,
    clipped: false,
    options: OPTS,
    ...overrides,
  });

  it('resizes from the anchored opposite edge', () => {
    expect(drag('right', { fingerCol: 4 })).toEqual({ x: 2, y: 2, width: 3, height: 2 });
    expect(drag('left', { fingerCol: 1 })).toEqual({ x: 1, y: 2, width: 3, height: 2 });
    expect(drag('bottom', { fingerRow: 5 })).toEqual({ x: 2, y: 2, width: 2, height: 4 });
    expect(drag('top', { fingerRow: 1 })).toEqual({ x: 2, y: 1, width: 2, height: 3 });
  });

  it('allows crossing past the opposite edge while keeping the anchor in the range', () => {
    expect(drag('right', { fingerCol: 1 })).toEqual({ x: 1, y: 2, width: 2, height: 2 });
    expect(drag('left', { fingerCol: 5 })).toEqual({ x: 3, y: 2, width: 3, height: 2 });
    expect(drag('bottom', { fingerRow: 0 })).toEqual({ x: 2, y: 0, width: 2, height: 3 });
    expect(drag('top', { fingerRow: 6 })).toEqual({ x: 2, y: 3, width: 2, height: 4 });
  });

  it('clamps to data columns (never the marker gutter) and the last row', () => {
    expect(drag('left', { fingerCol: 0 })).toEqual({ x: 1, y: 2, width: 3, height: 2 });
    expect(drag('right', { fingerCol: 99 })).toEqual({ x: 2, y: 2, width: 6, height: 2 });
    expect(drag('bottom', { fingerRow: 99 })).toEqual({ x: 2, y: 2, width: 2, height: 8 });
  });

  it('maps a clipped right edge by finger delta instead of jumping to the visible cell', () => {
    const clipped = { x: 1, y: 2, width: 6, height: 2 };
    expect(drag('right', { startRange: clipped, clipped: true, startFingerCol: 4, fingerCol: 4 })).toEqual(clipped);
    expect(drag('right', { startRange: clipped, clipped: true, startFingerCol: 4, fingerCol: 3 })).toEqual({
      x: 1, y: 2, width: 5, height: 2,
    });
    expect(drag('left', { startRange: clipped, clipped: true, startFingerCol: 2, fingerCol: 3 })).toEqual({
      x: 2, y: 2, width: 5, height: 2,
    });
  });

  it('can reverse after hitting the last row/column before release', () => {
    // Drag bottom handle to last row (9) -> range 2..9, then back up to row 4.
    const bottom = handleEligibility(RANGE, OPTS).bottom;
    expect(bottom).toBe(true);
    expect(drag('bottom', { fingerRow: 99 })).toEqual({ x: 2, y: 2, width: 2, height: 8 });
    // While at the boundary, eligibility drops bottom but the active handle is kept.
    expect(handleEligibility({ x: 2, y: 2, width: 2, height: 8 }, OPTS).bottom).toBe(false);
    const stillMounted = handleLayout({ x: 0, y: 0, width: 10, height: 10 }, 'bottom', { top: true, right: false, bottom: false, left: false })!;
    expect(stillMounted.bottom).toBeTruthy();
    expect(drag('bottom', { fingerRow: 4 })).toEqual({ x: 2, y: 2, width: 2, height: 3 });
    // Right handle to last column (7) then back to column 4.
    expect(drag('right', { fingerCol: 99 })).toEqual({ x: 2, y: 2, width: 6, height: 2 });
    expect(handleEligibility({ x: 2, y: 2, width: 6, height: 2 }, OPTS).right).toBe(false);
    expect(drag('right', { fingerCol: 4 })).toEqual({ x: 2, y: 2, width: 3, height: 2 });
  });
});

describe('resizeSpanByDrag', () => {
  const drag = (overrides: Record<string, unknown> = {}) => resizeSpanByDrag({
    start: 2,
    end: 5,
    min: 0,
    max: 9,
    handle: 'bottom',
    finger: 5,
    startFinger: 5,
    clipped: false,
    ...overrides,
  });

  it('snaps whole rows from the anchored opposite edge, including crossing', () => {
    expect(drag({ finger: 6 })).toEqual({ start: 2, end: 7 });
    expect(drag({ finger: 0 })).toEqual({ start: 0, end: 3 });
    expect(drag({ handle: 'top', finger: 0 })).toEqual({ start: 0, end: 5 });
    expect(drag({ handle: 'top', finger: 8 })).toEqual({ start: 4, end: 9 });
    expect(drag({ finger: 99 })).toEqual({ start: 2, end: 10 });
    expect(drag({ handle: 'top', finger: -4 })).toEqual({ start: 0, end: 5 });
  });

  it('snaps whole columns and clamps to the data-column bounds', () => {
    expect(drag({ start: 3, end: 6, min: 1, max: 7, handle: 'right', finger: 7 }))
      .toEqual({ start: 3, end: 8 });
    expect(drag({ start: 3, end: 6, min: 1, max: 7, handle: 'left', finger: 1 }))
      .toEqual({ start: 1, end: 6 });
    expect(drag({ start: 3, end: 6, min: 1, max: 7, handle: 'left', finger: 8 }))
      .toEqual({ start: 5, end: 8 });
    expect(drag({ start: 3, end: 6, min: 1, max: 7, handle: 'right', finger: 99 }))
      .toEqual({ start: 3, end: 8 });
    expect(drag({ start: 3, end: 6, min: 1, max: 7, handle: 'left', finger: -10 }))
      .toEqual({ start: 1, end: 6 });
  });

  it('moves a clipped edge by finger delta instead of jumping to the visible cell', () => {
    expect(drag({ end: 10, clipped: true, startFinger: 9, finger: 9 })).toEqual({ start: 2, end: 10 });
    expect(drag({ end: 10, clipped: true, startFinger: 9, finger: 7 })).toEqual({ start: 2, end: 8 });
    expect(drag({ end: 10, handle: 'top', clipped: true, startFinger: 2, finger: 3 }))
      .toEqual({ start: 3, end: 10 });
    expect(drag({ start: 1, end: 7, min: 1, max: 7, handle: 'right', clipped: true, startFinger: 6, finger: 5 }))
      .toEqual({ start: 1, end: 6 });
  });

  it('rejects invalid spans and handles', () => {
    expect(drag({ start: 5, end: 5 })).toBeNull();
    expect(drag({ handle: 'left' })).toEqual({ start: 4, end: 6 });
    expect(drag({ handle: 'middle' })).toBeNull();
    expect(drag({ start: Number.NaN })).toBeNull();
  });

  it('compares spans geometrically', () => {
    expect(spansEqual({ start: 1, end: 4 }, { start: 1, end: 4 })).toBe(true);
    expect(spansEqual({ start: 1, end: 4 }, { start: 2, end: 4 })).toBe(false);
    expect(spansEqual(null, { start: 1, end: 4 })).toBe(false);
  });
});

describe('selectionWithRange', () => {
  it('preserves rows/columns selections and rangeStack, and keeps the active cell inside', () => {
    const rows = { kind: 'rows' };
    const columns = { kind: 'columns' };
    const stack = [{ x: 1, y: 1, width: 1, height: 1 }];
    const selection = {
      rows,
      columns,
      current: { cell: [2, 2], range: RANGE, rangeStack: stack },
    };
    const next = selectionWithRange(selection, { x: 3, y: 3, width: 2, height: 2 });
    expect(next.rows).toBe(rows);
    expect(next.columns).toBe(columns);
    expect(next.current.rangeStack).toBe(stack);
    expect(next.current.cell).toEqual([3, 3]);
    expect(next.current.range).toEqual({ x: 3, y: 3, width: 2, height: 2 });
  });

  it('keeps an in-range active cell unchanged and leaves non-range selections alone', () => {
    const selection = { rows: {}, columns: {}, current: { cell: [2, 3], range: RANGE, rangeStack: [] } };
    expect(selectionWithRange(selection, { x: 1, y: 2, width: 4, height: 3 }).current.cell).toEqual([2, 3]);
    expect(selectionWithRange({ rows: {}, columns: {} }, RANGE)).toEqual({ rows: {}, columns: {} });
  });

  it('rangesEqual compares geometry fields', () => {
    expect(rangesEqual(RANGE, { ...RANGE })).toBe(true);
    expect(rangesEqual(RANGE, { ...RANGE, width: 3 })).toBe(false);
  });
});

describe('selectionWithRowSpan / selectionWithColumnSpan', () => {
  it('replaces only the target axis with one CompactSelection slice, preserving the rest', () => {
    const rows = CompactSelection.create([[1, 2], [7, 9]]);
    const columns = CompactSelection.create([[4, 6]]);
    const current = { cell: [3, 2] as [number, number], range: RANGE, rangeStack: [] };
    const selection = { rows, columns, current };
    const nextRows = selectionWithRowSpan(selection, { start: 3, end: 6 });
    expect(nextRows.rows.equals(CompactSelection.fromSingleSelection([3, 6]))).toBe(true);
    expect(nextRows.rows.items).toEqual([[3, 6]]);
    expect(nextRows.columns).toBe(columns);
    expect(nextRows.current).toBe(current);
    expect(rows.items).toEqual([[1, 2], [7, 9]]);

    const nextCols = selectionWithColumnSpan(selection, { start: 2, end: 5 });
    expect(nextCols.columns.equals(CompactSelection.fromSingleSelection([2, 5]))).toBe(true);
    expect(nextCols.columns.items).toEqual([[2, 5]]);
    expect(nextCols.rows).toBe(rows);
    expect(nextCols.current).toBe(current);
    expect(columns.items).toEqual([[4, 6]]);
  });

  it('leaves inputs alone for null spans and supports no-current row/column selections', () => {
    const rows = CompactSelection.fromSingleSelection([2, 4]);
    const selection = { rows, columns: CompactSelection.empty(), current: undefined };
    expect(selectionWithRowSpan(selection, null)).toBe(selection);
    expect(selectionWithColumnSpan(null, { start: 1, end: 2 })).toBeNull();
    const next = selectionWithRowSpan(selection, { start: 1, end: 3 });
    expect(next.current).toBeUndefined();
    expect(next.columns.length).toBe(0);
    expect(next.rows.items).toEqual([[1, 3]]);
  });
});

describe('cell lookup through getBounds', () => {
  it('walks columns across frozen and scrolled regions without assuming monotonic x', () => {
    const getBounds = (col: number) => ({ x: [0, 40, -20, 80, 180][col], y: 0, width: col < 2 ? 40 : 100, height: 30 });
    const colOpts = { columns: 5, rows: 10, markerOffset: 1 };
    expect(cellColumnAtX(150, 0, 1, colOpts, getBounds)).toBe(3);
    expect(cellColumnAtX(60, 0, 4, colOpts, getBounds, 1)).toBe(1);
    // A touch in the marker gutter clamps to the first data column once the
    // frozen prefix is known, rather than a hidden scrolling column.
    expect(cellColumnAtX(20, 0, 4, colOpts, getBounds)).toBe(2);
    expect(cellColumnAtX(20, 0, 4, colOpts, getBounds, 1)).toBe(1);
    expect(cellColumnAtX(999, 0, 1, colOpts, getBounds)).toBe(4);
  });

  it('uses logarithmic lookup for 10k rows from a far hint', () => {
    let calls = 0;
    const getBounds = (_col: number, row: number) => {
      calls += 1;
      return { x: 0, y: row * 30, width: 100, height: 30 };
    };
    const big = { columns: 3, rows: 10_000, markerOffset: 1 };
    calls = 0;
    expect(cellRowAtY(9_999 * 30 + 5, 1, 0, big, getBounds)).toBe(9_999);
    expect(calls).toBeLessThan(64);
    calls = 0;
    expect(cellRowAtY(5, 1, 9_999, big, getBounds)).toBe(0);
    expect(calls).toBeLessThan(64);
    calls = 0;
    expect(cellRowAtY(5_000 * 30 + 5, 1, 4_999, big, getBounds)).toBe(5_000);
    expect(calls).toBeLessThan(16);
  });

  it('stops on direction reversal in a detail-band gap and returns the previous nearest edge', () => {
    // Rows 0..2 have 30px bodies; a 20px expanded-detail gap follows row 2;
    // rows 3+ resume 20px lower.
    let calls = 0;
    const getBounds = (_col: number, row: number) => {
      calls += 1;
      const y = row <= 2 ? row * 30 : row * 30 + 20;
      return { x: 0, y, width: 100, height: 30 };
    };
    const opts = { columns: 3, rows: 10, markerOffset: 1 };
    const gapY = 100; // inside the 90..110 detail gap after row 2
    expect(cellRowAtY(gapY, 1, 2, opts, getBounds)).toBe(2);
    expect(calls).toBeLessThanOrEqual(2);
    calls = 0;
    expect(cellRowAtY(gapY, 1, 3, opts, getBounds)).toBe(3);
    expect(calls).toBeLessThanOrEqual(2);
    calls = 0;
    expect(cellRowAtY(gapY, 1, 0, opts, getBounds)).toBe(2);
    expect(calls).toBeLessThan(32);
  });

  it('does not oscillate in a fractional gap between cells', () => {
    let calls = 0;
    const getBounds = (col: number) => {
      calls += 1;
      return { x: col === 0 ? 0 : 101, y: 0, width: 100, height: 30 };
    };
    const opts = { columns: 2, rows: 2, markerOffset: 0 };
    expect(cellColumnAtX(100.5, 0, 0, opts, getBounds)).toBe(0);
    expect(calls).toBeLessThanOrEqual(3);
    calls = 0;
    expect(cellColumnAtX(100.5, 0, 1, opts, getBounds)).toBe(1);
    expect(calls).toBeLessThanOrEqual(3);
  });
});
