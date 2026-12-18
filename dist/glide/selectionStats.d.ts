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
export type SelectionStatCellRole = 'editable' | 'calculated' | 'read-only' | 'structural' | 'action' | 'draft' | 'detail' | 'inert' | (string & {});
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
export declare const DEFAULT_STAT_EXCLUDED_ROLES: readonly string[];
/**
 * Expand any selection shape (explicit blocks/rows/columns or a Glide
 * `GridSelection`) into clipped zero-based rectangles. Overlaps are expected;
 * `computeSelectionStats` visits each cell once.
 */
export declare function selectionStatsRanges(selection: SelectionStatsSelectionInput | null | undefined, rowCount: number, colCount: number): GlideRange[];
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
export declare function iterateSelectionCells(selection: SelectionStatsSelectionInput | null | undefined, bounds: SelectionStatsBounds): Generator<IteratedCell, void, void>;
/**
 * Compute reducer results for a selection over one bounds snapshot (pure,
 * sync, streaming). Every reducer sees only eligible samples; cancellation
 * discards partial stats.
 */
export declare function computeSelectionStats(input: SelectionStatsInput, options?: SelectionStatsOptions): SelectionStatsResult;
export interface SelectionStatsInput {
    selection: SelectionStatsSelectionInput | null | undefined;
    bounds: SelectionStatsBounds;
    revision: string | number;
    readCell(key: SelectionStatsCellKey): SelectionStatsCell | null | undefined;
    reducers: readonly SelectionStatReducer<unknown, unknown>[];
}
export interface NumericReducerOptions {
    id?: string;
    /** Only consume samples whose `kind` matches. */
    kind?: string;
    /** Only consume samples whose `unit` matches (mixed-unit safety). */
    unit?: string;
    accepts?: (sample: SelectionStatSample) => boolean;
}
interface VarianceState {
    sum: number;
    count: number;
    unitKey: string | null;
    unit?: string;
    mixed: boolean;
}
/** Count samples accepted by the predicate (default: real non-blank values). */
export declare function countReducer(options?: {
    id?: string;
    accepts?: (sample: SelectionStatSample) => boolean;
}): SelectionStatReducer<number, number>;
/** Sum of finite numbers; refuses to add differing units/currencies (`mixed`). */
export declare function sumReducer(options?: NumericReducerOptions): SelectionStatReducer<VarianceState, number>;
/** Arithmetic mean of finite numbers, unit-safe. */
export declare function meanReducer(options?: NumericReducerOptions): SelectionStatReducer<VarianceState, number>;
interface ExtremeState {
    value: number | null;
    count: number;
    unitKey: string | null;
    unit?: string;
    mixed: boolean;
}
export declare function minReducer(options?: NumericReducerOptions): SelectionStatReducer<ExtremeState, number>;
export declare function maxReducer(options?: NumericReducerOptions): SelectionStatReducer<ExtremeState, number>;
/** Max − min over finite numbers, unit-safe. */
interface RangeState {
    min: number | null;
    max: number | null;
    count: number;
    unitKey: string | null;
    unit?: string;
    mixed: boolean;
}
export declare function rangeReducer(options?: NumericReducerOptions): SelectionStatReducer<RangeState, number>;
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
export declare function medianReducer(options?: MedianReducerOptions): SelectionStatReducer<MedianState, number>;
export interface UniqueReducerOptions {
    id?: string;
    accepts?: (sample: SelectionStatSample) => boolean;
    /** Extract the uniqueness key (default: typed value / identity-aware JSON). */
    keyOf?: (sample: SelectionStatSample) => unknown;
    /** Hard bound on distinct stored keys (default 50 000). */
    maxDistinct?: number;
}
/** Count distinct values/identities; bounded and erroring past `maxDistinct`. */
export declare function uniqueCountReducer(options?: UniqueReducerOptions): SelectionStatReducer<{
    keys: Set<string>;
    count: number;
    overflow: boolean;
    limit: number;
}, number>;
/** Convenience bundle of the common numeric/count reducers. */
export declare function defaultSelectionStatReducers(options?: {
    /** When set, adds a per-unit breakdown safe for mixed selections. */
    count?: boolean;
    sum?: boolean;
    mean?: boolean;
    min?: boolean;
    max?: boolean;
    range?: boolean;
}): SelectionStatReducer<unknown, unknown>[];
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
export declare function computeSelectionStatsChunked(input: SelectionStatsInput, options?: ChunkedStatsOptions): {
    promise: Promise<SelectionStatsResult>;
    cancel: () => void;
};
export type GlideSelectionStatsStatus = 'idle' | 'pending' | 'ready' | 'empty' | 'error';
export interface GlideSelectionStatsState {
    status: GlideSelectionStatsStatus;
    /** Present only when status is ready/empty/error (never stale data). */
    result: SelectionStatsResult | null;
    error?: string;
}
export {};
