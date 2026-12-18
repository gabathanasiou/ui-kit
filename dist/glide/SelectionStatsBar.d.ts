import React from 'react';
import { type GlideSelectionStatsState, type SelectionStatsInput, type SelectionStatsResult, type SelectionStatResult } from './selectionStats';
export interface UseGlideSelectionStatsOptions {
    /** Run only while true (default true). */
    enabled?: boolean;
    /** Chunk large selections cooperatively (default true). */
    chunked?: boolean;
    /** Cells per scheduled slice (default 2 000). */
    chunkSize?: number;
}
/**
 * React adapter over the headless statistics core. Pass a memoized input
 * (selection/bounds/revision/readCell/reducers) so drag updates cancel the
 * previous job instead of recomputing stale revisions: chunked jobs are
 * scheduled, superseded jobs are cancelled, and `result` is never populated
 * from an older revision. Pending state exposes no misleading partial totals.
 */
export declare function useGlideSelectionStats(input: SelectionStatsInput | null, options?: UseGlideSelectionStatsOptions): GlideSelectionStatsState;
/** Host-formatted display for one raw stat result. */
export interface SelectionStatView {
    text: string;
    /** Plain value written by the copy action (defaults to `text`). */
    copyText?: string;
    /** Accessible label for the stat (e.g. "Total: £1,200"). */
    ariaLabel?: string;
    /** Set false to hide the copy button for this stat. */
    copyable?: boolean;
}
export declare function defaultSelectionStatView(stat: SelectionStatResult): SelectionStatView;
export interface SelectionStatsBarProps {
    /** State from `useGlideSelectionStats` (consumes results; never recalculates). */
    state: GlideSelectionStatsState;
    /** Host formatter per stat; defaults to a compact raw value + unit. */
    format?: (stat: SelectionStatResult, result: SelectionStatsResult) => SelectionStatView | string;
    /** Accessible name of the summary region. */
    ariaLabel?: string;
    emptyLabel?: string;
    pendingLabel?: string;
    errorLabel?: string;
    /** Accessible label of each stat's copy action. */
    copyLabel?: (stat: SelectionStatResult) => string;
    /** Copy action override (default writes `copyText` to the clipboard). */
    onCopy?: (text: string, stat: SelectionStatResult) => void;
    hideCopy?: boolean;
    className?: string;
    testId?: string;
}
/**
 * Default presentation for selection statistics. Consumes the already-computed
 * `stats` — it never touches the grid or recalculates totals. Hosts supply
 * formatting, labels and optional copy handling; copy presses never move
 * focus away from the grid (pointerdown default is prevented), and errors /
 * mixed units are exposed as text, not color alone.
 */
export declare function SelectionStatsBar({ state, format, ariaLabel, emptyLabel, pendingLabel, errorLabel, copyLabel, onCopy, hideCopy, className, testId, }: SelectionStatsBarProps): React.JSX.Element | null;
