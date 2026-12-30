import { describe, expect, it, vi } from 'vitest';
import type { GridSelection } from '@glideapps/glide-data-grid';
import {
  computeSelectionStats,
  computeSelectionStatsChunked,
  countReducer,
  defaultSelectionStatReducers,
  maxReducer,
  meanReducer,
  medianReducer,
  minReducer,
  rangeReducer,
  selectionStatsRanges,
  sumReducer,
  uniqueCountReducer,
  type SelectionStatReducer,
  type SelectionStatSample,
  type SelectionStatsBounds,
  type SelectionStatsCell,
  type SelectionStatsInput,
} from '../glide/selectionStats';
import { defaultSelectionStatView } from '../glide/SelectionStatsBar';
import { formatDurationValue } from '../glide/dateTimeEntry';

function gridBounds(rows: number, cols: string[], extra: Partial<SelectionStatsBounds> = {}): SelectionStatsBounds {
  return {
    rowKeys: Array.from({ length: rows }, (_, index) => `r${index}`),
    columns: cols.map((key, index) => ({ key, label: key.toUpperCase(), ...(extra.columns?.[index] ?? {}) })),
    ...extra,
  };
}

function gridStats(
  cells: Record<string, SelectionStatsCell>,
  bounds: SelectionStatsBounds,
  selection: SelectionStatsInput['selection'],
  reducers: SelectionStatsInput['reducers'],
  extra: { revision?: string | number; options?: Parameters<typeof computeSelectionStats>[1] } = {},
) {
  return computeSelectionStats({
    selection,
    bounds,
    revision: extra.revision ?? 1,
    readCell: key => cells[`${key.rowKey}:${key.colKey}`] ?? null,
    reducers,
  }, extra.options);
}

describe('selectionStats geometry (RM-468)', () => {
  it('iterates overlapping blocks, selected rows and columns once', () => {
    const bounds = gridBounds(4, ['a', 'b', 'c', 'd']);
    const cells: Record<string, SelectionStatsCell> = {};
    for (const r of bounds.rowKeys) for (const c of ['a', 'b', 'c', 'd']) cells[`${r}:${c}`] = { value: 1, kind: 'n' };
    const result = gridStats(cells, bounds, {
      ranges: [{ x: 0, y: 0, width: 2, height: 2 }, { x: 1, y: 1, width: 2, height: 2 }],
      rows: [2],
      columns: [3],
    }, [countReducer()]);
    expect(result.status).toBe('ready');
    expect(result.selectedCells).toBe(12);
    expect(result.eligibleCells).toBe(12);
    expect(result.stats[0]).toMatchObject({ id: 'count', value: 12, contributing: 12, status: 'ok' });
  });

  it('counts merged anchors once, skips merged non-anchors, hidden rows/columns and excluded roles', () => {
    const bounds = gridBounds(3, ['a', 'b', 'c'], {
      hiddenRows: [1],
      merged: [{ x: 0, y: 0, width: 2, height: 2 }],
    });
    bounds.columns[2].hidden = true;
    const cells: Record<string, SelectionStatsCell> = {
      'r0:a': { value: 10 },
      'r0:b': { value: 100 },
      'r0:c': { value: 1000 },
      'r1:a': { value: 20 },
      'r1:b': { value: 200 },
      'r2:a': { value: 1 },
      'r2:b': { value: 2 },
      'r2:c': { value: 3 },
    };
    const result = gridStats(cells, bounds, { ranges: [{ x: 0, y: 0, width: 3, height: 3 }] }, [sumReducer(), countReducer()]);
    // Selected 9; eligible: r0:a (anchor), r2:a, r2:b; covered merged cells,
    // hidden row 1 and hidden column c are skipped.
    expect(result.selectedCells).toBe(9);
    expect(result.eligibleCells).toBe(3);
    expect(result.skippedCells).toBe(6);
    expect(result.stats[0]).toMatchObject({ id: 'sum', value: 13, contributing: 3, status: 'ok' });
    expect(result.stats[1]).toMatchObject({ id: 'count', value: 3 });

    // Selecting only a merged non-anchor cell yields an empty result.
    const onlyCovered = gridStats(cells, bounds, { ranges: [{ x: 0, y: 1, width: 1, height: 1 }] }, [sumReducer()]);
    expect(onlyCovered.status).toBe('empty');
    expect(onlyCovered.eligibleCells).toBe(0);

    // includeHiddenColumns opts column c in (hidden row stays hidden).
    const withHidden = gridStats(cells, { ...bounds, includeHiddenColumns: true }, { ranges: [{ x: 0, y: 0, width: 3, height: 3 }] }, [sumReducer()]);
    expect(withHidden.eligibleCells).toBe(5);
    expect(withHidden.stats[0]).toMatchObject({ value: 1016 });
  });

  it('handles a Glide GridSelection shape (current range, rangeStack, rows, columns)', () => {
    const compact = (indices: number[]) => ({
      length: indices.length,
      has: (i: number) => indices.includes(i),
      *[Symbol.iterator]() { yield* indices; },
    });
    const selection = {
      current: {
        cell: [0, 0],
        range: { x: 0, y: 0, width: 2, height: 1 },
        rangeStack: [{ x: 2, y: 1, width: 1, height: 1 }],
      },
      rows: compact([2]),
      columns: compact([2]),
    } as unknown as GridSelection;
    const bounds = gridBounds(3, ['a', 'b', 'c']);
    const ranges = selectionStatsRanges(selection, 3, 3);
    expect(ranges).toEqual([
      { x: 0, y: 0, width: 2, height: 1 },
      { x: 2, y: 1, width: 1, height: 1 },
      { x: 0, y: 2, width: 3, height: 1 },
      { x: 2, y: 0, width: 1, height: 3 },
    ]);
    const cells: Record<string, SelectionStatsCell> = {};
    for (const r of bounds.rowKeys) for (const c of ['a', 'b', 'c']) cells[`${r}:${c}`] = { value: 1 };
    const result = gridStats(cells, bounds, selection, [countReducer()]);
    // range (2) + stack (1) + row (3) + column (3) minus overlaps at
    // (r2,c2) and (r1,c2) = 7 unique cells.
    expect(result.selectedCells).toBe(7);
    expect(result.stats[0].value).toBe(7);
  });

  it('clips ranges to bounds and compresses contiguous row/column indexes', () => {
    const ranges = selectionStatsRanges({
      rows: [0, 1, 3],
      columns: [1, 2],
      ranges: [{ x: -2, y: 2, width: 5, height: 10 }],
    }, 4, 4);
    expect(ranges).toEqual([
      { x: 0, y: 2, width: 3, height: 2 },
      { x: 0, y: 0, width: 4, height: 2 },
      { x: 0, y: 3, width: 4, height: 1 },
      { x: 1, y: 0, width: 2, height: 4 },
    ]);
  });
});

describe('selectionStats reducers (RM-468)', () => {
  it('separates zero, blank, error, roles and excluded cells', () => {
    const bounds = gridBounds(1, ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i']);
    const cells: Record<string, SelectionStatsCell> = {
      'r0:a': { value: 0, unit: 'GBP' },
      'r0:b': { value: null, blank: true },
      'r0:c': { value: 10, unit: 'GBP' },
      'r0:d': { value: 5, unit: 'GBP', error: '#DIV/0!' },
      'r0:e': { value: 'note', kind: 'text' },
      'r0:f': { value: 99, role: 'structural' },
      'r0:g': { value: 7, role: 'draft' },
      'r0:h': { value: 2, unit: 'GBP', role: 'calculated' },
      'r0:i': { value: 1, role: 'action' },
    };
    const result = gridStats(
      cells,
      bounds,
      { ranges: [{ x: 0, y: 0, width: 9, height: 1 }] },
      defaultSelectionStatReducers(),
    );
    expect(result.status).toBe('ready');
    expect(result.selectedCells).toBe(9);
    expect(result.eligibleCells).toBe(6);
    expect(result.skippedCells).toBe(3);
    expect(result.errorCells).toBe(1);
    const byId = Object.fromEntries(result.stats.map(stat => [stat.id, stat]));
    expect(byId.count).toMatchObject({ value: 4, contributing: 4, skipped: 2, status: 'ok' });
    expect(byId.sum).toMatchObject({ value: 12, unit: 'GBP', contributing: 3, skipped: 3, status: 'ok' });
    expect(byId.mean).toMatchObject({ value: 4, unit: 'GBP', contributing: 3, status: 'ok' });
    expect(byId.min).toMatchObject({ value: 0, unit: 'GBP', status: 'ok' });
    expect(byId.max).toMatchObject({ value: 10, unit: 'GBP', status: 'ok' });
    expect(byId.range).toMatchObject({ value: 10, unit: 'GBP', status: 'ok' });

    // Valid zero is a contributing sum; a blank-only selection is empty.
    const zero = gridStats({ 'r0:a': { value: 0, unit: 'GBP' } }, gridBounds(1, ['a']), { ranges: [{ x: 0, y: 0, width: 1, height: 1 }] }, [sumReducer()]);
    expect(zero.stats[0]).toMatchObject({ value: 0, unit: 'GBP', contributing: 1, status: 'ok' });
    const blank = gridStats({ 'r0:a': { value: null, blank: true } }, gridBounds(1, ['a']), { ranges: [{ x: 0, y: 0, width: 1, height: 1 }] }, [sumReducer()]);
    expect(blank.stats[0]).toMatchObject({ value: null, contributing: 0, skipped: 1, status: 'empty' });
    const errored = gridStats({ 'r0:a': { value: 10, error: 'bad' } }, gridBounds(1, ['a']), { ranges: [{ x: 0, y: 0, width: 1, height: 1 }] }, [sumReducer(), countReducer()]);
    expect(errored.errorCells).toBe(1);
    expect(errored.stats[0]).toMatchObject({ value: null, contributing: 0, skipped: 1, status: 'empty' });
  });

  it('never adds mixed currencies/units and lets hosts filter or group by unit', () => {
    const bounds = gridBounds(1, ['a', 'b', 'c']);
    const cells: Record<string, SelectionStatsCell> = {
      'r0:a': { value: 10, unit: 'GBP' },
      'r0:b': { value: 5, unit: 'GBP' },
      'r0:c': { value: 8, unit: 'EUR' },
    };
    const result = gridStats(cells, bounds, { ranges: [{ x: 0, y: 0, width: 3, height: 1 }] }, [
      sumReducer(),
      meanReducer(),
      minReducer(),
      maxReducer(),
      rangeReducer(),
      sumReducer({ id: 'gbp', unit: 'GBP' }),
      sumReducer({ id: 'eur', unit: 'EUR' }),
    ]);
    for (const id of ['sum', 'mean', 'min', 'max', 'range']) {
      const stat = result.stats.find(item => item.id === id)!;
      expect(stat, id).toMatchObject({ value: null, status: 'mixed' });
      expect(stat.unit).toBeUndefined();
    }
    expect(result.stats.find(item => item.id === 'gbp')).toMatchObject({
      value: 15, unit: 'GBP', contributing: 2, skipped: 1, status: 'ok',
    });
    expect(result.stats.find(item => item.id === 'eur')).toMatchObject({
      value: 8, unit: 'EUR', contributing: 1, skipped: 2, status: 'ok',
    });

    // Kind filter prevents adding rates to quantities.
    const kinds = gridStats(
      {
        'r0:a': { value: 10, kind: 'quantity' },
        'r0:b': { value: 0.5, kind: 'rate' },
        'r0:c': { value: 2, kind: 'quantity' },
      },
      gridBounds(1, ['a', 'b', 'c']),
      { ranges: [{ x: 0, y: 0, width: 3, height: 1 }] },
      [sumReducer({ id: 'qty', kind: 'quantity' }), sumReducer({ id: 'rates', kind: 'rate' })],
    );
    expect(kinds.stats.find(item => item.id === 'qty')).toMatchObject({ value: 12, contributing: 2 });
    expect(kinds.stats.find(item => item.id === 'rates')).toMatchObject({ value: 0.5, contributing: 1 });
  });

  it('bounds median and unique reducers with errors, never approximate totals', () => {
    const numbers = [4, 1, 3, 2].map((value, i) => [`r0:${String.fromCharCode(97 + i)}`, { value }] as const);
    const bounds = gridBounds(1, ['a', 'b', 'c', 'd']);
    const cells = Object.fromEntries(numbers) as Record<string, SelectionStatsCell>;
    const selection = { ranges: [{ x: 0, y: 0, width: 4, height: 1 }] };
    const median = gridStats(cells, bounds, selection, [medianReducer()]);
    expect(median.stats[0]).toMatchObject({ value: 2.5, contributing: 4, status: 'ok' });
    const capped = gridStats(cells, bounds, selection, [medianReducer({ maxValues: 3 })]);
    expect(capped.stats[0]).toMatchObject({ value: null, status: 'error' });
    expect(capped.stats[0].error).toContain('limit 3');

    const textCells: Record<string, SelectionStatsCell> = {
      'r0:a': { value: 'Mary' },
      'r0:b': { value: 'George' },
      'r0:c': { value: 'Mary' },
      'r0:d': { value: 'Clarence', role: 'draft' },
    };
    const unique = gridStats(textCells, bounds, selection, [uniqueCountReducer()]);
    expect(unique.stats[0]).toMatchObject({ value: 2, contributing: 3, status: 'ok' });
    const cappedUnique = gridStats(textCells, bounds, selection, [uniqueCountReducer({ maxDistinct: 1 })]);
    expect(cappedUnique.stats[0]).toMatchObject({ value: null, status: 'error' });
    expect(cappedUnique.stats[0].error).toContain('limit 1');
  });

  it('supports custom date-span, checkbox-proportion and distinct-cast reducers', () => {
    const dateSpan: SelectionStatReducer<{ min: string | null; max: string | null }, { from: string; to: string }> = {
      id: 'date-span',
      accepts: sample => sample.kind === 'date' && typeof sample.value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(sample.value),
      init: () => ({ min: null, max: null }),
      add(state, sample) {
        const value = sample.value as string;
        return {
          min: state.min === null || value < state.min ? value : state.min,
          max: state.max === null || value > state.max ? value : state.max,
        };
      },
      finish: state => state.min !== null && state.max !== null
        ? { value: { from: state.min, to: state.max } }
        : { value: null, status: 'empty' },
    };
    const proportion: SelectionStatReducer<{ yes: number; total: number }, number> = {
      id: 'checked',
      accepts: sample => typeof sample.value === 'boolean',
      init: () => ({ yes: 0, total: 0 }),
      add: (state, sample) => ({
        yes: state.yes + (sample.value === true ? 1 : 0),
        total: state.total + 1,
      }),
      finish: state => state.total > 0 ? { value: state.yes / state.total } : { value: null, status: 'empty' },
    };
    const cast: SelectionStatReducer<Set<string>, number> = {
      id: 'cast',
      accepts: sample => sample.identity !== undefined,
      init: () => new Set<string>(),
      add(state, sample) {
        const next = new Set(state);
        next.add(sample.identity!);
        return next;
      },
      finish: state => state.size > 0 ? { value: state.size } : { value: null, status: 'empty' },
    };
    const bounds = gridBounds(1, ['a', 'b', 'c', 'd']);
    const result = gridStats(
      {
        'r0:a': { value: '2028-02-27', kind: 'date' },
        'r0:b': { value: '2028-03-01', kind: 'date' },
        'r0:c': { value: true, kind: 'checkbox' },
        'r0:d': { value: 'Mary', identity: 'cast-1' },
      },
      bounds,
      { ranges: [{ x: 0, y: 0, width: 4, height: 1 }] },
      [dateSpan, proportion, cast],
    );
    expect(result.stats.find(stat => stat.id === 'date-span')).toMatchObject({
      value: { from: '2028-02-27', to: '2028-03-01' }, contributing: 2, skipped: 2, status: 'ok',
    });
    expect(result.stats.find(stat => stat.id === 'checked')).toMatchObject({
      value: 1, contributing: 1, skipped: 3, status: 'ok',
    });
    expect(result.stats.find(stat => stat.id === 'cast')).toMatchObject({
      value: 1, contributing: 1, skipped: 3, status: 'ok',
    });

    // Distinct cast across several rows via identity key.
    const castBounds = gridBounds(3, ['cast']);
    const castCells: Record<string, SelectionStatsCell> = {
      'r0:cast': { value: 'Mary', identity: 'cast-1' },
      'r1:cast': { value: 'Mary', identity: 'cast-1' },
      'r2:cast': { value: 'George', identity: 'cast-2' },
    };
    const castUnique = gridStats(castCells, castBounds, { rows: [0, 1, 2] }, [
      uniqueCountReducer({ id: 'cast-unique', accepts: sample => sample.identity !== undefined, keyOf: sample => sample.identity }),
    ]);
    expect(castUnique.stats[0]).toMatchObject({ value: 2, contributing: 3, status: 'ok' });
  });

  it('cancels cooperatively without partial totals and reports reader failures', () => {
    const bounds = gridBounds(5, ['a']);
    const cells: Record<string, SelectionStatsCell> = {};
    for (const r of bounds.rowKeys) cells[`${r}:a`] = { value: 1 };
    let calls = 0;
    const cancelled = gridStats(cells, bounds, { rows: [0, 1, 2, 3, 4] }, [countReducer()], {
      options: { checkEvery: 2, shouldCancel: () => ++calls > 0 },
    });
    expect(cancelled).toMatchObject({ status: 'cancelled', cancelled: true, stats: [], eligibleCells: 0 });

    const throwing: SelectionStatsInput = {
      selection: { rows: [0, 1] },
      bounds,
      revision: 1,
      readCell: () => { throw new Error('reader failed'); },
      reducers: [countReducer()],
    };
    const failed = computeSelectionStats(throwing);
    expect(failed).toMatchObject({ status: 'error', error: 'reader failed', stats: [] });

    const brokenReducer: SelectionStatReducer<unknown, unknown> = {
      id: 'broken',
      accepts: () => true,
      init: () => ({}),
      add: s => s,
      finish: () => { throw new Error('finish failed'); },
    };
    const mixed = computeSelectionStats({
      selection: { rows: [0] },
      bounds,
      revision: 1,
      readCell: () => ({ value: 1 }),
      reducers: [brokenReducer, countReducer()],
    });
    expect(mixed.stats[0]).toMatchObject({ id: 'broken', status: 'error', error: 'finish failed', value: null });
    expect(mixed.stats[1]).toMatchObject({ id: 'count', value: 1, status: 'ok' });
  });
});

describe('chunked selection statistics (RM-468)', () => {
  it('finishes a large selection across scheduled slices and calls onDone once', async () => {
    const rows = 40;
    const cols = ['a', 'b', 'c', 'd', 'e'];
    const bounds = gridBounds(rows, cols);
    const cells: Record<string, SelectionStatsCell> = {};
    for (const r of bounds.rowKeys) for (const c of cols) cells[`${r}:${c}`] = { value: 1 };
    const queue: Array<() => void> = [];
    const onDone = vi.fn();
    const plan = computeSelectionStatsChunked({
      selection: { ranges: [{ x: 0, y: 0, width: 5, height: rows }] },
      bounds,
      revision: 'large',
      readCell: key => cells[`${key.rowKey}:${key.colKey}`],
      reducers: [sumReducer(), countReducer()],
    }, {
      chunkSize: 23,
      schedule: run => { queue.push(run); },
      onDone,
    });
    let slices = 0;
    while (queue.length > 0 && slices < 200) {
      queue.shift()!();
      slices++;
    }
    const result = await plan.promise;
    expect(slices).toBeGreaterThan(5);
    expect(result.status).toBe('ready');
    expect(result.selectedCells).toBe(rows * cols.length);
    expect(result.stats.find(stat => stat.id === 'sum')).toMatchObject({ value: 200, contributing: 200, status: 'ok' });
    expect(result.stats.find(stat => stat.id === 'count')).toMatchObject({ value: 200 });
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(onDone).toHaveBeenCalledWith(result);
  });

  it('discards superseded revisions and never reports stale results', async () => {
    const bounds = gridBounds(3, ['a']);
    const queue: Array<() => void> = [];
    const schedule = (run: () => void) => { queue.push(run); };
    const revision1Cells = { 'r0:a': { value: 1 }, 'r1:a': { value: 1 }, 'r2:a': { value: 1 } } as Record<string, SelectionStatsCell>;
    const revision2Cells = { 'r0:a': { value: 10 }, 'r1:a': { value: 10 }, 'r2:a': { value: 10 } } as Record<string, SelectionStatsCell>;
    const seen: Array<{ revision: string | number; sum: unknown }> = [];
    const job1 = computeSelectionStatsChunked({
      selection: { columns: [0] },
      bounds,
      revision: 1,
      readCell: key => revision1Cells[`${key.rowKey}:${key.colKey}`],
      reducers: [sumReducer()],
    }, {
      chunkSize: 1,
      schedule,
      onDone: result => seen.push({ revision: result.revision, sum: result.stats[0]?.value }),
    });
    // Let the first slice run, then supersede it before it finishes.
    queue.shift()!();
    const job2 = computeSelectionStatsChunked({
      selection: { columns: [0] },
      bounds,
      revision: 2,
      readCell: key => revision2Cells[`${key.rowKey}:${key.colKey}`],
      reducers: [sumReducer()],
    }, {
      chunkSize: 1,
      schedule,
      onDone: result => seen.push({ revision: result.revision, sum: result.stats[0]?.value }),
    });
    job1.cancel();
    while (queue.length > 0) queue.shift()!();
    const [result1, result2] = await Promise.all([job1.promise, job2.promise]);
    expect(result1).toMatchObject({ status: 'cancelled', cancelled: true, stats: [] });
    expect(result2).toMatchObject({ status: 'ready', revision: 2 });
    expect(result2.stats[0]).toMatchObject({ value: 30, status: 'ok' });
    expect(seen).toEqual([{ revision: 2, sum: 30 }]);
  });

  it('resolves cancelled when an external token is already cancelled', async () => {
    const bounds = gridBounds(2, ['a']);
    const result = await computeSelectionStatsChunked({
      selection: { rows: [0, 1] },
      bounds,
      revision: 1,
      readCell: () => ({ value: 1 }),
      reducers: [countReducer()],
    }, {
      isCancelled: () => true,
      schedule: run => run(),
    }).promise;
    expect(result).toMatchObject({ status: 'cancelled', cancelled: true, stats: [] });
  });
});

describe('duration totals and date spans (RM-468/477)', () => {
  it('sums elapsed minutes over 24 hours and never sums clock labels', () => {
    const bounds = gridBounds(4, ['duration', 'clock']);
    const cells: Record<string, SelectionStatsCell> = {
      'r0:duration': { value: 90, kind: 'duration', unit: 'minutes' },
      'r1:duration': { value: 45, kind: 'duration', unit: 'minutes' },
      'r2:duration': { value: 0, kind: 'duration', unit: 'minutes' }, // valid zero contributes
      'r3:duration': { value: 1500, kind: 'duration', unit: 'minutes' }, // 25h is real elapsed time
      'r0:clock': { value: '08:00', kind: 'clock' },
      'r1:clock': { value: '19:30', kind: 'clock' },
    };
    const result = gridStats(cells, bounds, { ranges: [{ x: 0, y: 0, width: 2, height: 4 }] }, [
      sumReducer({ id: 'minutes', kind: 'duration', unit: 'minutes' }),
      sumReducer({ id: 'clocks', kind: 'clock' }),
    ]);
    const minutes = result.stats.find(stat => stat.id === 'minutes');
    expect(minutes).toMatchObject({ value: 1635, unit: 'minutes', contributing: 4, status: 'ok' });
    expect(formatDurationValue(minutes!.value as number)).toBe('27h 15m');
    // Clock values are strings — never added as elapsed minutes.
    expect(result.stats.find(stat => stat.id === 'clocks')).toMatchObject({
      value: null, contributing: 0, status: 'empty',
    });
    // A blank duration is unknown, distinct from the valid 0 above.
    const blank = gridStats({
      'r0:duration': { value: 90, kind: 'duration', unit: 'minutes' },
      'r1:duration': { value: null, kind: 'duration', unit: 'minutes', blank: true },
    }, gridBounds(2, ['duration']), { ranges: [{ x: 0, y: 0, width: 1, height: 2 }] }, [
      sumReducer({ id: 'minutes', kind: 'duration', unit: 'minutes' }),
    ]);
    expect(blank.stats[0]).toMatchObject({ value: 90, contributing: 1, skipped: 1, status: 'ok' });
  });
});

describe('selectionStatView formatting (RM-468)', () => {
  it('formats raw values, mixed/error states and copy text without hiding meaning', () => {
    expect(defaultSelectionStatView({ id: 'sum', value: 1200, unit: 'GBP', contributing: 2, skipped: 0, status: 'ok' }))
      .toEqual({ text: '1200 GBP' });
    expect(defaultSelectionStatView({ id: 'sum', value: 0, contributing: 1, skipped: 0, status: 'ok' }))
      .toEqual({ text: '0' });
    expect(defaultSelectionStatView({ id: 'sum', value: null, contributing: 2, skipped: 1, status: 'mixed' }))
      .toMatchObject({ text: 'Mixed units', copyable: false });
    expect(defaultSelectionStatView({ id: 'median', value: null, contributing: 4, skipped: 0, status: 'error', error: 'Too many values' }))
      .toMatchObject({ text: 'Too many values', copyable: false });
  });
});
