/**
 * Headless Glide selection statistics (roadmap 468).
 *
 * Pure `computeSelectionStats` + built-in reducers + an optional React hook and
 * presentational `SelectionStatsBar`. The kit never formats or totals for you:
 * reducers choose what to count, hosts format the raw results, and the bar
 * only displays the result objects — it never recalculates them.
 *
 * Contract highlights:
 * - selection blocks / whole rows / whole columns iterate once; overlaps and
 *   merged non-anchor cells are deduplicated,
 * - hidden rows/columns, draft/detail/structural/action/inert cells are
 *   skipped by default; zero, blank and error samples stay distinguishable,
 * - numeric reducers refuse mixed units/currencies instead of adding GBP to
 *   EUR or rates to quantities,
 * - expensive reducers (median/unique) bound their memory and report an error
 *   instead of an approximate total,
 * - large selections check cooperative cancellation and the async hook/chunked
 *   runner discards stale revisions.
 */

import type { GridSelection } from '@glideapps/glide-data-grid';
import type { GlideRange } from './types';

export interface SelectionStatsCellKey {
  rowKey: string;
  colKey: string;
  /** Zero-based grid coordinates at read time. */
  rowIndex: number;
  colIndex: number;
}

export type SelectionStatCellRole =
  | 'editable'
  | 'calculated'
  | 'read-only'
  | 'structural'
  | 'action'
  | 'draft'
  | 'detail'
  | 'inert'
  | (string & {});

export interface SelectionStatsCell {
  /** Canonical typed value — never formatted display text. */
  value: unknown;
  /** Data kind, e.g. `money`, `quantity`, `duration`, `date`, `text`, `checkbox`. */
  kind?: string;
  /** Unit/currency code, e.g. `GBP`, `minutes`, `eighths`. */
  unit?: string;
  role?: SelectionStatCellRole;
  /** Optional domain identity (e.g. cast member id) for distinct reducers. */
  identity?: string;
  /** Blank cell (no value) — distinct from a valid `0`/`0m`. */
  blank?: boolean;
  /** Cell-level error code/message. */
  error?: string;
  /** Host-level exclusion (subtotal / group row / detail row). */
  excluded?: boolean;
}

export interface SelectionStatsColumn {
  key: string;
  /** Accessible/formatter label — never parsed to recover values. */
  label?: string;
  /** Hidden columns are skipped unless `includeHiddenColumns` is true. */
  hidden?: boolean;
}

export interface SelectionStatsBounds {
  /** Stable row keys in grid order (index = grid row index). */
  rowKeys: readonly string[];
  /** Column descriptors in grid order (index = grid column index). */
  columns: readonly SelectionStatsColumn[];
  /** Hidden/filtered row indexes skipped by default. */
  hiddenRows?: ReadonlySet<number> | readonly number[];
  /** Merged ranges in grid coordinates; only the top-left anchor counts. */
  merged?: readonly GlideRange[];
  includeHiddenColumns?: boolean;
}

export interface SelectionStatsSelection {
  /** Zero-based inclusive rectangles (may overlap). */
  ranges?: readonly GlideRange[];
  /** Zero-based whole-row indexes. */
  rows?: readonly number[];
  /** Zero-based whole-column indexes. */
  columns?: readonly number[];
}

export type SelectionStatsSelectionInput = SelectionStatsSelection | GridSelection;

export interface SelectionStatSample {
  key: SelectionStatsCellKey;
  /** Canonical typed value. */
  value: unknown;
  kind?: string;
  unit?: string;
  role?: string;
  identity?: string;
  error?: string;
  blank: boolean;
}

export type SelectionStatStatus = 'ok' | 'empty' | 'mixed' | 'error';

export interface SelectionStatFinish<Raw = unknown> {
  value: Raw | null;
  unit?: string;
  /** Explicit status (`mixed`/`error`/…). Defaults from value + contribution. */
  status?: SelectionStatStatus;
  error?: string;
}

export interface SelectionStatReducer<State = unknown, Raw = unknown> {
  id: string;
  /** Whether this reducer consumes the sample; declined samples count skipped. */
  accepts(sample: SelectionStatSample): boolean;
  init(): State;
  add(state: State, sample: SelectionStatSample): State;
  finish(state: State): SelectionStatFinish<Raw>;
}

export interface SelectionStatResult<Raw = unknown> {
  id: string;
  value: Raw | null;
  unit?: string;
  contributing: number;
  skipped: number;
  status: SelectionStatStatus;
  error?: string;
}

export type SelectionStatsStatus = 'ready' | 'empty' | 'error' | 'cancelled';

export interface SelectionStatsResult {
  revision: string | number;
  status: SelectionStatsStatus;
  /** Unique selected cells after overlap + merged-cell dedupe. */
  selectedCells: number;
  /** Samples that passed visibility/role/host filters. */
  eligibleCells: number;
  /** Selected cells excluded by visibility/role/merge/host filters. */
  skippedCells: number;
  /** Eligible samples carrying an error. */
  errorCells: number;
  stats: SelectionStatResult[];
  error?: string;
  cancelled?: boolean;
}

export interface SelectionStatsOptions {
  /** Roles excluded before any reducer runs. */
  excludedRoles?: readonly string[];
  /** Cooperative cancellation check interval (cells). */
  checkEvery?: number;
  shouldCancel?: () => boolean;
}

export const DEFAULT_STAT_EXCLUDED_ROLES: readonly string[] = [
  'draft',
  'detail',
  'structural',
  'action',
  'inert',
];

function isCompactSelection(value: unknown): value is { [Symbol.iterator](): Iterator<number> } {
  return !!value && typeof value === 'object' && typeof (value as { has?: unknown }).has === 'function';
}

function compactIndices(selection: unknown, count: number): number[] {
  const out: number[] = [];
  if (!isCompactSelection(selection)) {
    if (Array.isArray(selection)) {
      for (const raw of selection) {
        if (Number.isInteger(raw) && raw >= 0 && raw < count) out.push(raw);
      }
    }
    return out;
  }
  for (const i of selection) {
    if (Number.isInteger(i) && i >= 0 && i < count) out.push(i);
  }
  return out;
}

function contiguousBlocks(indices: readonly number[], axis: 'rows' | 'columns', rowCount: number, colCount: number): GlideRange[] {
  const sorted = [...new Set(indices)].sort((a, b) => a - b);
  const blocks: GlideRange[] = [];
  let i = 0;
  while (i < sorted.length) {
    let j = i;
    while (j + 1 < sorted.length && sorted[j + 1] === sorted[j] + 1) j++;
    const start = sorted[i];
    const length = sorted[j] - sorted[i] + 1;
    if (axis === 'rows') blocks.push({ x: 0, y: start, width: colCount, height: length });
    else blocks.push({ x: start, y: 0, width: length, height: rowCount });
    i = j + 1;
  }
  return blocks;
}

/**
 * Expand any selection shape (explicit blocks/rows/columns or a Glide
 * `GridSelection`) into clipped zero-based rectangles. Overlaps are expected;
 * `computeSelectionStats` visits each cell once.
 */
export function selectionStatsRanges(
  selection: SelectionStatsSelectionInput | null | undefined,
  rowCount: number,
  colCount: number,
): GlideRange[] {
  if (!selection || rowCount <= 0 || colCount <= 0) return [];
  const raw: GlideRange[] = [];
  if ('ranges' in selection) {
    for (const range of selection.ranges ?? []) raw.push(range);
    raw.push(...contiguousBlocks(compactIndices(selection.rows, rowCount), 'rows', rowCount, colCount));
    raw.push(...contiguousBlocks(compactIndices(selection.columns, colCount), 'columns', rowCount, colCount));
  } else {
    const grid = selection as GridSelection;
    const current = grid.current;
    if (current?.range && current.range.width > 0 && current.range.height > 0) raw.push(current.range);
    for (const range of current?.rangeStack ?? []) {
      if (range && range.width > 0 && range.height > 0) raw.push(range);
    }
    raw.push(...contiguousBlocks(compactIndices(grid.rows, rowCount), 'rows', rowCount, colCount));
    raw.push(...contiguousBlocks(compactIndices(grid.columns, colCount), 'columns', rowCount, colCount));
  }
  const clipped: GlideRange[] = [];
  for (const range of raw) {
    const x = Math.max(0, Math.trunc(range.x));
    const y = Math.max(0, Math.trunc(range.y));
    const width = Math.min(colCount, Math.trunc(range.x) + Math.trunc(range.width)) - x;
    const height = Math.min(rowCount, Math.trunc(range.y) + Math.trunc(range.height)) - y;
    if (width > 0 && height > 0) clipped.push({ x, y, width, height });
  }
  return clipped;
}

interface IteratedCell {
  rowIndex: number;
  colIndex: number;
  mergedCovered: boolean;
}

/**
 * Iterate each unique selected cell once in block scanning order. Merged range
 * non-anchor cells are reported as covered so callers skip them. Used by both
 * the sync and chunked compute paths.
 */
export function* iterateSelectionCells(
  selection: SelectionStatsSelectionInput | null | undefined,
  bounds: SelectionStatsBounds,
): Generator<IteratedCell, void, void> {
  const rowCount = bounds.rowKeys.length;
  const colCount = bounds.columns.length;
  const ranges = selectionStatsRanges(selection, rowCount, colCount);
  if (ranges.length === 0) return;
  const visited = new Set<number>();
  const mergedAnchor = new Map<number, number>();
  for (const merged of bounds.merged ?? []) {
    const x = Math.max(0, Math.trunc(merged.x));
    const y = Math.max(0, Math.trunc(merged.y));
    const width = Math.trunc(merged.width);
    const height = Math.trunc(merged.height);
    if (width <= 0 || height <= 0) continue;
    if (x >= colCount || y >= rowCount) continue;
    const anchor = y * colCount + x;
    for (let r = y; r < Math.min(rowCount, y + height); r++) {
      for (let c = x; c < Math.min(colCount, x + width); c++) {
        if (r === y && c === x) continue;
        const code = r * colCount + c;
        if (!mergedAnchor.has(code)) mergedAnchor.set(code, anchor);
      }
    }
  }
  for (const range of ranges) {
    const yEnd = Math.min(rowCount, range.y + range.height);
    const xEnd = Math.min(colCount, range.x + range.width);
    for (let r = range.y; r < yEnd; r++) {
      for (let c = range.x; c < xEnd; c++) {
        const code = r * colCount + c;
        if (visited.has(code)) continue;
        visited.add(code);
        yield { rowIndex: r, colIndex: c, mergedCovered: mergedAnchor.has(code) };
      }
    }
  }
}

function sampleFor(
  cell: SelectionStatsCell | null | undefined,
  key: SelectionStatsCellKey,
): SelectionStatSample | null {
  if (!cell || cell.excluded) return null;
  const blank = cell.blank === true || (!cell.error && (cell.value === null || cell.value === undefined));
  return {
    key,
    value: cell.value,
    ...(cell.kind !== undefined ? { kind: cell.kind } : {}),
    ...(cell.unit !== undefined ? { unit: cell.unit } : {}),
    ...(cell.role !== undefined ? { role: cell.role } : {}),
    ...(cell.identity !== undefined ? { identity: cell.identity } : {}),
    ...(cell.error !== undefined ? { error: cell.error } : {}),
    blank,
  };
}

interface StatsAccumulator {
  addCell(cell: IteratedCell): { ok: true } | { ok: false; error: string };
  result(): SelectionStatsResult;
  cancelled(): SelectionStatsResult;
}

function createAccumulator(input: SelectionStatsInput, options: SelectionStatsOptions): StatsAccumulator {
  const { bounds, revision, readCell, reducers } = input;
  const hiddenRows = bounds.hiddenRows instanceof Set
    ? bounds.hiddenRows
    : new Set(bounds.hiddenRows ?? []);
  const excludedRoles = new Set(options.excludedRoles ?? DEFAULT_STAT_EXCLUDED_ROLES);
  const states = reducers.map(reducer => reducer.init());
  const contributing = new Array<number>(reducers.length).fill(0);
  const skipped = new Array<number>(reducers.length).fill(0);
  let selectedCells = 0;
  let skippedCells = 0;
  let eligibleCells = 0;
  let errorCells = 0;
  let readError: string | null = null;

  return {
    addCell(cell) {
      selectedCells++;
      const column = bounds.columns[cell.colIndex];
      const hidden = hiddenRows.has(cell.rowIndex)
        || (!bounds.includeHiddenColumns && column?.hidden === true)
        || cell.mergedCovered;
      if (hidden) {
        skippedCells++;
        return { ok: true };
      }
      const key: SelectionStatsCellKey = {
        rowKey: bounds.rowKeys[cell.rowIndex],
        colKey: column.key,
        rowIndex: cell.rowIndex,
        colIndex: cell.colIndex,
      };
      let cellValue: SelectionStatsCell | null | undefined;
      try {
        cellValue = readCell(key);
      } catch (error) {
        readError = error instanceof Error ? error.message : String(error);
        return { ok: false, error: readError };
      }
      const sample = sampleFor(cellValue, key);
      if (!sample || (sample.role !== undefined && excludedRoles.has(sample.role))) {
        skippedCells++;
        return { ok: true };
      }
      eligibleCells++;
      if (sample.error !== undefined) errorCells++;
      for (let i = 0; i < reducers.length; i++) {
        const reducer = reducers[i];
        let accepted = false;
        try {
          accepted = reducer.accepts(sample);
        } catch {
          accepted = false;
        }
        if (!accepted) {
          skipped[i]++;
          continue;
        }
        contributing[i]++;
        try {
          states[i] = reducer.add(states[i], sample);
        } catch {
          // A reducer failure is surfaced by its `finish` result below.
        }
      }
      return { ok: true };
    },

    cancelled() {
      return {
        revision,
        status: 'cancelled',
        cancelled: true,
        selectedCells: 0,
        eligibleCells: 0,
        skippedCells: 0,
        errorCells: 0,
        stats: [],
      };
    },

    result() {
      if (readError !== null) {
        return {
          revision,
          status: 'error',
          selectedCells,
          eligibleCells: 0,
          skippedCells: 0,
          errorCells: 0,
          stats: [],
          error: readError,
        };
      }
      const stats: SelectionStatResult[] = reducers.map((reducer, index) => {
        const id = reducer.id;
        try {
          const finished = reducer.finish(states[index]);
          const count = contributing[index];
          const status: SelectionStatStatus = finished.status
            ?? (finished.value === null
              ? (count === 0 ? 'empty' : 'error')
              : 'ok');
          return {
            id,
            value: finished.value,
            ...(finished.unit !== undefined ? { unit: finished.unit } : {}),
            contributing: count,
            skipped: skipped[index],
            status,
            ...(finished.error !== undefined ? { error: finished.error } : {}),
          };
        } catch (error) {
          return {
            id,
            value: null,
            contributing: contributing[index],
            skipped: skipped[index],
            status: 'error',
            error: error instanceof Error ? error.message : String(error),
          };
        }
      });
      return {
        revision,
        status: eligibleCells === 0 ? 'empty' : 'ready',
        selectedCells,
        eligibleCells,
        skippedCells,
        errorCells,
        stats,
      };
    },
  };
}

/**
 * Compute reducer results for a selection over one bounds snapshot (pure,
 * sync, streaming). Every reducer sees only eligible samples; cancellation
 * discards partial stats.
 */
export function computeSelectionStats(
  input: SelectionStatsInput,
  options: SelectionStatsOptions = {},
): SelectionStatsResult {
  const { selection, bounds } = input;
  const checkEvery = Math.max(1, Math.trunc(options.checkEvery ?? 512));
  const accumulator = createAccumulator(input, options);
  let processed = 0;
  for (const cell of iterateSelectionCells(selection, bounds)) {
    processed++;
    if (processed % checkEvery === 0 && options.shouldCancel?.()) return accumulator.cancelled();
    const step = accumulator.addCell(cell);
    if (!step.ok) return accumulator.result();
    if (processed % checkEvery === 0 && options.shouldCancel?.()) return accumulator.cancelled();
  }
  return accumulator.result();
}

export interface SelectionStatsInput {
  selection: SelectionStatsSelectionInput | null | undefined;
  bounds: SelectionStatsBounds;
  revision: string | number;
  readCell(key: SelectionStatsCellKey): SelectionStatsCell | null | undefined;
  reducers: readonly SelectionStatReducer<unknown, unknown>[];
}

// ---------------------------------------------------------------------------
// Built-in streaming reducers (bounded memory; integer/float numbers as given)
// ---------------------------------------------------------------------------

export interface NumericReducerOptions {
  id?: string;
  /** Only consume samples whose `kind` matches. */
  kind?: string;
  /** Only consume samples whose `unit` matches (mixed-unit safety). */
  unit?: string;
  accepts?: (sample: SelectionStatSample) => boolean;
}

function numericBaseAccept(sample: SelectionStatSample, options: NumericReducerOptions): boolean {
  if (sample.error !== undefined || sample.blank === true) return false;
  if (typeof sample.value !== 'number' || !Number.isFinite(sample.value)) return false;
  if (options.kind !== undefined && sample.kind !== options.kind) return false;
  if (options.unit !== undefined && sample.unit !== options.unit) return false;
  return options.accepts ? options.accepts(sample) : true;
}

interface VarianceState {
  sum: number;
  count: number;
  unitKey: string | null;
  unit?: string;
  mixed: boolean;
}

function initVariance(): VarianceState {
  return { sum: 0, count: 0, unitKey: null, mixed: false };
}

function addVariance(state: VarianceState, sample: SelectionStatSample): VarianceState {
  const unitKey = sample.unit ?? '';
  let mixed = state.mixed;
  let unitKeyNext = state.unitKey;
  let unit = state.unit;
  if (unitKeyNext === null) {
    unitKeyNext = unitKey;
    unit = sample.unit;
  } else if (unitKeyNext !== unitKey) {
    mixed = true;
  }
  return {
    sum: state.sum + (sample.value as number),
    count: state.count + 1,
    unitKey: unitKeyNext,
    ...(unit !== undefined ? { unit } : {}),
    mixed,
  };
}

/** Count samples accepted by the predicate (default: real non-blank values). */
export function countReducer(options: {
  id?: string;
  accepts?: (sample: SelectionStatSample) => boolean;
} = {}): SelectionStatReducer<number, number> {
  const accepts = options.accepts
    ?? ((sample: SelectionStatSample) => sample.error === undefined && sample.blank !== true && sample.value !== null && sample.value !== undefined);
  return {
    id: options.id ?? 'count',
    accepts,
    init: () => 0,
    add: state => state + 1,
    finish: state => ({ value: state, status: state === 0 ? 'empty' : 'ok' }),
  };
}

/** Sum of finite numbers; refuses to add differing units/currencies (`mixed`). */
export function sumReducer(options: NumericReducerOptions = {}): SelectionStatReducer<VarianceState, number> {
  return {
    id: options.id ?? 'sum',
    accepts: sample => numericBaseAccept(sample, options),
    init: initVariance,
    add: addVariance,
    finish: state => {
      if (state.mixed) return { value: null, status: 'mixed' };
      if (state.count === 0) return { value: null, status: 'empty' };
      return { value: state.sum, ...(state.unit !== undefined ? { unit: state.unit } : {}) };
    },
  };
}

/** Arithmetic mean of finite numbers, unit-safe. */
export function meanReducer(options: NumericReducerOptions = {}): SelectionStatReducer<VarianceState, number> {
  return {
    id: options.id ?? 'mean',
    accepts: sample => numericBaseAccept(sample, options),
    init: initVariance,
    add: addVariance,
    finish: state => {
      if (state.mixed) return { value: null, status: 'mixed' };
      if (state.count === 0) return { value: null, status: 'empty' };
      return {
        value: state.sum / state.count,
        ...(state.unit !== undefined ? { unit: state.unit } : {}),
      };
    },
  };
}

interface ExtremeState {
  value: number | null;
  count: number;
  unitKey: string | null;
  unit?: string;
  mixed: boolean;
}

function extremeReducer(kind: 'min' | 'max', options: NumericReducerOptions): SelectionStatReducer<ExtremeState, number> {
  return {
    id: options.id ?? kind,
    accepts: sample => numericBaseAccept(sample, options),
    init: () => ({ value: null, count: 0, unitKey: null, mixed: false }),
    add(state, sample) {
      const value = sample.value as number;
      const unitKey = sample.unit ?? '';
      let unitKeyNext = state.unitKey;
      let unit = state.unit;
      let mixed = state.mixed;
      if (unitKeyNext === null) {
        unitKeyNext = unitKey;
        unit = sample.unit;
      } else if (unitKeyNext !== unitKey) {
        mixed = true;
      }
      const next = state.value === null
        ? value
        : kind === 'min'
          ? Math.min(state.value, value)
          : Math.max(state.value, value);
      return {
        value: next,
        count: state.count + 1,
        unitKey: unitKeyNext,
        ...(unit !== undefined ? { unit } : {}),
        mixed,
      };
    },
    finish(state) {
      if (state.mixed) return { value: null, status: 'mixed' };
      if (state.count === 0 || state.value === null) return { value: null, status: 'empty' };
      return { value: state.value, ...(state.unit !== undefined ? { unit: state.unit } : {}) };
    },
  };
}

export function minReducer(options: NumericReducerOptions = {}): SelectionStatReducer<ExtremeState, number> {
  return extremeReducer('min', options);
}

export function maxReducer(options: NumericReducerOptions = {}): SelectionStatReducer<ExtremeState, number> {
  return extremeReducer('max', options);
}

/** Max − min over finite numbers, unit-safe. */
interface RangeState {
  min: number | null;
  max: number | null;
  count: number;
  unitKey: string | null;
  unit?: string;
  mixed: boolean;
}

export function rangeReducer(options: NumericReducerOptions = {}): SelectionStatReducer<RangeState, number> {
  return {
    id: options.id ?? 'range',
    accepts: sample => numericBaseAccept(sample, options),
    init: () => ({ min: null, max: null, count: 0, unitKey: null, mixed: false }),
    add(state, sample) {
      const value = sample.value as number;
      const unitKey = sample.unit ?? '';
      let unitKeyNext = state.unitKey;
      let unit = state.unit;
      let mixed = state.mixed;
      if (unitKeyNext === null) {
        unitKeyNext = unitKey;
        unit = sample.unit;
      } else if (unitKeyNext !== unitKey) {
        mixed = true;
      }
      return {
        min: state.min === null ? value : Math.min(state.min, value),
        max: state.max === null ? value : Math.max(state.max, value),
        count: state.count + 1,
        unitKey: unitKeyNext,
        ...(unit !== undefined ? { unit } : {}),
        mixed,
      };
    },
    finish(state) {
      if (state.mixed) return { value: null, status: 'mixed' };
      if (state.count === 0 || state.min === null || state.max === null) return { value: null, status: 'empty' };
      return { value: state.max - state.min, ...(state.unit !== undefined ? { unit: state.unit } : {}) };
    },
  };
}

interface MedianState {
  values: number[];
  count: number;
  overflow: boolean;
  limit: number;
  unitKey: string | null;
  unit?: string;
  mixed: boolean;
}

export interface MedianReducerOptions extends NumericReducerOptions {
  /** Hard memory bound (default 100 000 numbers). Exceeding it errors, never approximates. */
  maxValues?: number;
}

/** Opt-in median with a hard memory bound; mixed units refuse rather than average. */
export function medianReducer(options: MedianReducerOptions = {}): SelectionStatReducer<MedianState, number> {
  const limit = Math.max(1, Math.trunc(options.maxValues ?? 100_000));
  return {
    id: options.id ?? 'median',
    accepts: sample => numericBaseAccept(sample, options),
    init: () => ({ values: [], count: 0, overflow: false, limit, unitKey: null, mixed: false }),
    add(state, sample) {
      const unitKey = sample.unit ?? '';
      let unitKeyNext = state.unitKey;
      let unit = state.unit;
      let mixed = state.mixed;
      if (unitKeyNext === null) {
        unitKeyNext = unitKey;
        unit = sample.unit;
      } else if (unitKeyNext !== unitKey) {
        mixed = true;
      }
      const overflow = state.overflow || state.values.length >= limit;
      return {
        ...state,
        values: overflow ? state.values : [...state.values, sample.value as number],
        count: state.count + 1,
        overflow,
        unitKey: unitKeyNext,
        ...(unit !== undefined ? { unit } : {}),
        mixed,
      };
    },
    finish(state) {
      if (state.mixed) return { value: null, status: 'mixed' };
      if (state.overflow) {
        return { value: null, status: 'error', error: `Too many values for median (limit ${state.limit}).` };
      }
      if (state.count === 0) return { value: null, status: 'empty' };
      const sorted = [...state.values].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      const value = sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
      return { value, ...(state.unit !== undefined ? { unit: state.unit } : {}) };
    },
  };
}

export interface UniqueReducerOptions {
  id?: string;
  accepts?: (sample: SelectionStatSample) => boolean;
  /** Extract the uniqueness key (default: typed value / identity-aware JSON). */
  keyOf?: (sample: SelectionStatSample) => unknown;
  /** Hard bound on distinct stored keys (default 50 000). */
  maxDistinct?: number;
}

function defaultUniqueKey(value: unknown): string {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (typeof value === 'object') {
    try {
      return `object:${JSON.stringify(value)}`;
    } catch {
      return 'object:[unserializable]';
    }
  }
  return `${typeof value}:${String(value)}`;
}

/** Count distinct values/identities; bounded and erroring past `maxDistinct`. */
export function uniqueCountReducer(options: UniqueReducerOptions = {}): SelectionStatReducer<{ keys: Set<string>; count: number; overflow: boolean; limit: number }, number> {
  const limit = Math.max(1, Math.trunc(options.maxDistinct ?? 50_000));
  const accepts = options.accepts
    ?? ((sample: SelectionStatSample) => sample.error === undefined && sample.blank !== true && sample.value !== null && sample.value !== undefined);
  const keyOf = options.keyOf ?? ((sample: SelectionStatSample) => defaultUniqueKey(sample.value));
  return {
    id: options.id ?? 'unique',
    accepts,
    init: () => ({ keys: new Set<string>(), count: 0, overflow: false, limit }),
    add(state, sample) {
      if (state.overflow) return { ...state, count: state.count + 1 };
      let raw: unknown;
      try {
        raw = keyOf(sample);
      } catch {
        raw = undefined;
      }
      const key = typeof raw === 'string' ? raw : defaultUniqueKey(raw);
      if (state.keys.has(key)) return { ...state, count: state.count + 1 };
      if (state.keys.size >= state.limit) return { ...state, count: state.count + 1, overflow: true };
      const keys = new Set(state.keys);
      keys.add(key);
      return { ...state, keys, count: state.count + 1, overflow: false };
    },
    finish(state) {
      if (state.overflow) {
        return { value: null, status: 'error', error: `Too many distinct values (limit ${state.limit}).` };
      }
      return { value: state.keys.size, status: state.count === 0 ? 'empty' : 'ok' };
    },
  };
}

/** Convenience bundle of the common numeric/count reducers. */
export function defaultSelectionStatReducers(options: {
  /** When set, adds a per-unit breakdown safe for mixed selections. */
  count?: boolean;
  sum?: boolean;
  mean?: boolean;
  min?: boolean;
  max?: boolean;
  range?: boolean;
} = {}): SelectionStatReducer<unknown, unknown>[] {
  const reducers: SelectionStatReducer<unknown, unknown>[] = [];
  const wants = (flag: boolean | undefined, fallback: boolean) => flag ?? fallback;
  if (wants(options.count, true)) reducers.push(countReducer() as SelectionStatReducer<unknown, unknown>);
  if (wants(options.sum, true)) reducers.push(sumReducer() as SelectionStatReducer<unknown, unknown>);
  if (wants(options.mean, true)) reducers.push(meanReducer() as SelectionStatReducer<unknown, unknown>);
  if (wants(options.min, true)) reducers.push(minReducer() as SelectionStatReducer<unknown, unknown>);
  if (wants(options.max, true)) reducers.push(maxReducer() as SelectionStatReducer<unknown, unknown>);
  if (wants(options.range, true)) reducers.push(rangeReducer() as SelectionStatReducer<unknown, unknown>);
  return reducers;
}

// ---------------------------------------------------------------------------
// Chunked cooperative runner (testable scheduler; used by the React hook)
// ---------------------------------------------------------------------------

export interface ChunkedStatsOptions extends SelectionStatsOptions {
  /** Cells per scheduled slice (default 2 000). */
  chunkSize?: number;
  /** Scheduler (default `setTimeout(0)`). */
  schedule?: (run: () => void) => unknown;
  /** Cooperative cancellation token. */
  isCancelled?: () => boolean;
  /** Called with a fresh result only when the final slice finishes uncancelled. */
  onDone?: (result: SelectionStatsResult) => void;
}

/**
 * Async chunked variant for large selections: yields between slices so a long
 * drag doesn't block paint, and returns `cancelled` instead of partial totals
 * when superseded. The returned promise resolves with the final result (or a
 * cancelled result) and never rejects for cancellation.
 */
export function computeSelectionStatsChunked(
  input: SelectionStatsInput,
  options: ChunkedStatsOptions = {},
): { promise: Promise<SelectionStatsResult>; cancel: () => void } {
  const chunkSize = Math.max(1, Math.trunc(options.chunkSize ?? 2_000));
  const schedule = options.schedule ?? ((run: () => void) => setTimeout(run, 0));
  let cancelled = false;
  const isCancelled = () => cancelled || (options.isCancelled?.() ?? false);
  const accumulator = createAccumulator(input, options);

  const promise = new Promise<SelectionStatsResult>((resolve) => {
    if (isCancelled()) {
      resolve(accumulator.cancelled());
      return;
    }
    const iterator = iterateSelectionCells(input.selection, input.bounds);
    const step = () => {
      if (isCancelled()) {
        resolve(accumulator.cancelled());
        return;
      }
      const started = Date.now();
      let processed = 0;
      while (processed < chunkSize) {
        const next = iterator.next();
        if (next.done) {
          const result = accumulator.result();
          if (isCancelled()) {
            resolve(accumulator.cancelled());
            return;
          }
          options.onDone?.(result);
          resolve(result);
          return;
        }
        processed++;
        const stepResult = accumulator.addCell(next.value);
        if (!stepResult.ok) {
          const result = accumulator.result();
          if (!isCancelled()) options.onDone?.(result);
          resolve(result);
          return;
        }
        if (Date.now() - started > 12) break;
      }
      schedule(step);
    };
    schedule(step);
  });

  return {
    promise,
    cancel() { cancelled = true; },
  };
}

export type GlideSelectionStatsStatus = 'idle' | 'pending' | 'ready' | 'empty' | 'error';

export interface GlideSelectionStatsState {
  status: GlideSelectionStatsStatus;
  /** Present only when status is ready/empty/error (never stale data). */
  result: SelectionStatsResult | null;
  error?: string;
}
