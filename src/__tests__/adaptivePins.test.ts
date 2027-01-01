import { describe, expect, it } from 'vitest';

// @ts-expect-error Vendored JS helper has no declaration file in the kit TS graph.
import { resolveAdaptiveFreezeColumns, resolveAdaptiveStickyRows } from '../../vendor/glide-data-grid/dist/esm/data-editor/adaptive-pins.js';

const columns = (...widths: number[]) => widths;

describe('adaptive sticky columns', () => {
  it('keeps the requested prefix until the grid is measured', () => {
    expect(resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 2,
      columnWidths: columns(44, 60, 150, 140),
      rowMarkerWidth: 32,
      clientWidth: 0,
    })).toMatchObject({ freezeColumns: 2, adapted: false });
    expect(resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 9,
      columnWidths: columns(40, 50),
      clientWidth: 0,
    }).freezeColumns).toBe(2);
  });

  it('preserves the full request, including every column, when the sheet fits', () => {
    expect(resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 2,
      columnWidths: columns(44, 60, 150),
      rowMarkerWidth: 32,
      clientWidth: 286,
    })).toMatchObject({ freezeColumns: 2, pinnedWidth: 104, unfrozenWidth: 150, adapted: false });
    expect(resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 3,
      columnWidths: columns(80, 90, 100),
      clientWidth: 270,
    })).toMatchObject({ freezeColumns: 3, unfrozenWidth: 0, adapted: false });
  });

  it('reduces the frozen data prefix progressively when horizontal overflow would starve unfrozen navigation', () => {
    // 230px canvas minus the 32px marker leaves a 198px data viewport.
    // Two frozen columns (104px) would leave 94px; the 150px first unfrozen
    // column needs at least half the viewport (99px), so drop to one (44px).
    const one = resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 3,
      columnWidths: columns(44, 60, 150, 140),
      rowMarkerWidth: 32,
      clientWidth: 230,
    });
    expect(one).toMatchObject({ freezeColumns: 1, pinnedWidth: 44, adapted: true });
    expect(one.unfrozenWidth).toBe(154);

    // Medium width keeps two frozen columns when the first unfrozen column fits.
    const two = resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 3,
      columnWidths: columns(44, 60, 150, 140),
      rowMarkerWidth: 32,
      clientWidth: 400,
    });
    expect(two).toMatchObject({ freezeColumns: 2, pinnedWidth: 104, adapted: true });
    expect(two.unfrozenWidth).toBe(264);
  });

  it('keeps at least the first unfrozen column visible (or half the viewport for wider columns)', () => {
    const narrow = resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 1,
      columnWidths: columns(120, 300, 100),
      clientWidth: 238,
    });
    // A 120px frozen column would leave 118px, under the half-viewport cap
    // (119px) for the 300px first unfrozen column, so drop to zero.
    expect(narrow).toMatchObject({ freezeColumns: 0, unfrozenWidth: 238, adapted: true });

    const roomy = resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 1,
      columnWidths: columns(120, 300, 100),
      clientWidth: 270,
    });
    expect(roomy).toMatchObject({ freezeColumns: 1, pinnedWidth: 120, unfrozenWidth: 150, adapted: false });
  });

  it('never unpins the row-marker gutter and subtracts a right overlay from the measured body', () => {
    const result = resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 2,
      columnWidths: columns(44, 60, 150),
      rowMarkerWidth: 44,
      rightWidth: 72,
      clientWidth: 240,
    });
    // Data viewport = 240 - 72 - 44 = 124; one frozen column (44) leaves 80,
    // enough for half-viewport cap (62), while two (104) would fail.
    expect(result).toMatchObject({ freezeColumns: 1, pinnedWidth: 44, unfrozenWidth: 80, dataViewportWidth: 124, adapted: true });
  });

  it('drops every data pin when even the first column cannot create navigation room', () => {
    expect(resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 2,
      columnWidths: columns(180, 180),
      clientWidth: 150,
    })).toMatchObject({ freezeColumns: 0, unfrozenWidth: 150, adapted: true });
    // A zero-width leading column never steals width from unfrozen navigation.
    expect(resolveAdaptiveFreezeColumns({
      requestedFreezeColumns: 2,
      columnWidths: columns(0, 80, 120),
      clientWidth: 120,
    })).toMatchObject({ pinnedWidth: 0, unfrozenWidth: 120 });
  });

  it('restores the requested prefix when the viewport grows back or preferences change', () => {
    const widths = columns(44, 60, 150, 140);
    const narrow = resolveAdaptiveFreezeColumns({ requestedFreezeColumns: 3, columnWidths: widths, rowMarkerWidth: 32, clientWidth: 230 });
    const wide = resolveAdaptiveFreezeColumns({ requestedFreezeColumns: 3, columnWidths: widths, rowMarkerWidth: 32, clientWidth: 700 });
    expect(narrow.freezeColumns).toBe(1);
    expect(wide).toMatchObject({ freezeColumns: 3, unfrozenWidth: 414, adapted: false });
  });
});

describe('adaptive sticky rows', () => {
  const ancestor = (row: number, height = 28) => ({ row, height });

  it('keeps the requested sticky ancestors and trailing rows until measured', () => {
    const ancestors = [ancestor(0), ancestor(1)];
    const result = resolveAdaptiveStickyRows({
      stickyAncestors: ancestors,
      trailingRowHeights: [28],
      clientHeight: 0,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    expect(result).toMatchObject({ freezeTrailingRows: 1, stickyHeight: 56, trailingHeight: 28, adapted: false });
    expect(result.stickyAncestors).toEqual(ancestors);
  });

  it('keeps requested pins on a tall body and progressively reduces ancestors under the half-body cap', () => {
    const ancestors = [ancestor(0), ancestor(1), ancestor(2)];
    const tall = resolveAdaptiveStickyRows({
      stickyAncestors: ancestors,
      trailingRowHeights: [28],
      clientHeight: 230,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    // body 200, min body row 28 => budget 172; trailing 28 leaves 144;
    // existing half-body cap = 100 still limits ancestors to 3×28=84.
    expect(tall).toMatchObject({ freezeTrailingRows: 1, stickyHeight: 84, trailingHeight: 28, adapted: false });
    expect(tall.stickyAncestors.map((a: { row: number }) => a.row)).toEqual([0, 1, 2]);

    const shorter = resolveAdaptiveStickyRows({
      stickyAncestors: ancestors,
      trailingRowHeights: [],
      clientHeight: 130,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    // body 100 => half cap 50 keeps only one 28px ancestor.
    expect(shorter).toMatchObject({ stickyHeight: 28, adapted: true });
    expect(shorter.stickyAncestors.map((a: { row: number }) => a.row)).toEqual([0]);
  });

  it('drops trailing freezes from the top first, keeping the bottom-most pinned rows', () => {
    const result = resolveAdaptiveStickyRows({
      stickyAncestors: [],
      trailingRowHeights: [20, 20, 34],
      clientHeight: 122,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    // body 92, budget 64: all three rows (74) overflow; drop the top 20 => 54 fits.
    expect(result).toMatchObject({ freezeTrailingRows: 2, trailingHeight: 54, adapted: true });

    const oneLess = resolveAdaptiveStickyRows({
      stickyAncestors: [],
      trailingRowHeights: [20, 20, 34],
      clientHeight: 106,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    // body 76, budget 48: 54 still overflows; drop another top row => last 34 fits.
    expect(oneLess).toMatchObject({ freezeTrailingRows: 1, trailingHeight: 34, adapted: true });
  });

  it('shares the remaining height with sticky ancestors and drops both when only one body row fits', () => {
    const combined = resolveAdaptiveStickyRows({
      stickyAncestors: [ancestor(0, 28), ancestor(1, 28)],
      trailingRowHeights: [28],
      clientHeight: 120,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    // body 90, budget 62; trailing 28 leaves 34; cap min(45,34)=34 => one ancestor.
    expect(combined).toMatchObject({ freezeTrailingRows: 1, stickyHeight: 28, trailingHeight: 28, adapted: true });
    expect(combined.stickyAncestors.map((a: { row: number }) => a.row)).toEqual([0]);

    const tiny = resolveAdaptiveStickyRows({
      stickyAncestors: [ancestor(0, 28), ancestor(1, 28)],
      trailingRowHeights: [28],
      clientHeight: 80,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    // body 50, budget 22: trailing 28 drops, sticky budget min(25,22) cannot fit a 28 row.
    expect(tiny).toMatchObject({ freezeTrailingRows: 0, stickyHeight: 0, trailingHeight: 0, adapted: true });
    expect(tiny.stickyAncestors).toEqual([]);
  });

  it('uses actual row/detail heights and keeps a sticky add row only while trailing rows remain', () => {
    const tallDetail = resolveAdaptiveStickyRows({
      stickyAncestors: [ancestor(0, 28)],
      trailingRowHeights: [28, 64],
      clientHeight: 180,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    // body 150, budget 122; both trailing rows 92 fit; remaining 30; cap 30 => one ancestor.
    expect(tallDetail).toMatchObject({ freezeTrailingRows: 2, trailingHeight: 92, stickyHeight: 28 });

    const noRoomForLast = resolveAdaptiveStickyRows({
      stickyAncestors: [],
      trailingRowHeights: [34],
      clientHeight: 80,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    expect(noRoomForLast.freezeTrailingRows).toBe(0);
  });

  it('drops pins when the measured height cannot hold the header and one body row', () => {
    const result = resolveAdaptiveStickyRows({
      stickyAncestors: [ancestor(0, 28)],
      trailingRowHeights: [28],
      clientHeight: 30,
      headerHeight: 30,
      minBodyRowHeight: 28,
    });
    expect(result).toMatchObject({ freezeTrailingRows: 0, stickyAncestors: [], stickyHeight: 0, trailingHeight: 0, adapted: true });
  });

  it('restores requested sticky rows and trailing freezes as the body grows', () => {
    const ancestors = [ancestor(0, 28), ancestor(1, 28)];
    const small = resolveAdaptiveStickyRows({ stickyAncestors: ancestors, trailingRowHeights: [28], clientHeight: 90, headerHeight: 30, minBodyRowHeight: 28 });
    const restored = resolveAdaptiveStickyRows({ stickyAncestors: ancestors, trailingRowHeights: [28], clientHeight: 300, headerHeight: 30, minBodyRowHeight: 28 });
    expect(small.adapted).toBe(true);
    expect(small.stickyAncestors.length + small.freezeTrailingRows).toBeLessThan(3);
    expect(restored).toMatchObject({ stickyHeight: 56, trailingHeight: 28, adapted: false });
    expect(restored.stickyAncestors).toEqual(ancestors);
  });
});
