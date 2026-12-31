import type { EditAccess, EditConfirmResult, EditConflict, EditPlan } from './editTransactions';
/**
 * Pending draft rows (roadmap 467) — pure shared model: types, light/dark
 * palette, validation normalization, display-row composition, issue summaries
 * and revision hashing. The controller lives in `pendingDraftRows.ts`.
 */
export type PendingDraftRowValues = Record<string, string>;
export type PendingDraftMode = 'light' | 'dark';
/** Markers added to display rows by `composePendingDraftRows` (never written
 *  to a real row or persisted). */
export declare const PENDING_DRAFT_ROW_FLAG = "__pendingDraft";
export declare const PENDING_DRAFT_ROW_KEY = "__pendingDraftKey";
export interface PendingDraftRowColumn {
    key: string;
    /** Column accepts draft edits (default true). */
    editable?: boolean;
    /** Placeholder shown while the draft cell is empty. */
    placeholder?: string | ((values: Readonly<PendingDraftRowValues>) => string | undefined);
}
export interface PendingDraftRowPalette {
    bgCell: string;
    bgCellMedium: string;
    textDark: string;
    textMedium: string;
    textLight: string;
    outline: string;
    placeholder: string;
    error: string;
}
/** Shared draft-band palette for light/dark canvas grids (pure, no runtime). */
export declare function pendingDraftRowPalette(mode?: PendingDraftMode): PendingDraftRowPalette;
export interface PendingDraftRowContext {
    /** Real host rows (never draft display rows). */
    rows: readonly Record<string, string>[];
    rowKeys: readonly string[];
    columns: readonly PendingDraftRowColumn[];
    locked: boolean;
}
export interface PendingDraftRowValidationOk<TValue> {
    ok: true;
    value: TValue;
}
export interface PendingDraftRowValidationError {
    ok: false;
    /** Per-column messages (painted on cells when revealed). */
    errors?: Readonly<Record<string, string>>;
    /** Repeated/multi-issue messages (summarized with counts by hosts). */
    messages?: readonly string[];
    /** Single fallback blocker. */
    message?: string;
}
export type PendingDraftRowValidation<TValue> = PendingDraftRowValidationOk<TValue> | PendingDraftRowValidationError;
export interface PendingDraftRowValidationResult<TValue> {
    ok: boolean;
    errors: Record<string, string>;
    messages: string[];
    value?: TValue;
}
/** Normalize a host validation result into stable `errors` + unique `messages`. */
export declare function normalizePendingDraftValidation<TValue>(result: PendingDraftRowValidation<TValue> | void | null | undefined, fallbackValue?: TValue): PendingDraftRowValidationResult<TValue>;
export interface PendingDraftRowCommit<TValue> {
    /** Temporary draft key (never a persisted id). */
    draftKey: string;
    /** Complete validated values (baseline + confirmed edits). */
    values: PendingDraftRowValues;
    value: TValue;
    /** Real row key the host should insert the created row after (or null). */
    insertAfterKey: string | null;
}
export interface PendingDraftRowsOptions<TValue = PendingDraftRowValues> {
    columns: readonly PendingDraftRowColumn[];
    /** Current real host rows — never include local draft display rows. */
    getRows: () => readonly Record<string, string>[];
    /** Stable key for a real host row (defaults to `row.key ?? String(index)`). */
    getRowKey?: (row: Record<string, string>, index: number) => string;
    /** Current version/view lock; read fresh on every plan/confirm. */
    isLocked?: () => boolean;
    /** Initial values for a fresh draft row (defaults to blank strings). */
    createValues?: (context: {
        columns: readonly PendingDraftRowColumn[];
    }) => PendingDraftRowValues;
    /** Per-cell gate for dependent fields or mid-draft permission loss. */
    cellAccess?: (ref: {
        colKey: string;
        values: Readonly<PendingDraftRowValues>;
    }, context: PendingDraftRowContext) => boolean | EditAccess;
    /** Whole-row validation; runs against baseline + staged edits on every plan. */
    validate?: (values: Readonly<PendingDraftRowValues>, context: PendingDraftRowContext) => PendingDraftRowValidation<TValue>;
    /** Called once on a fresh confirm; return the new REAL row key to map focus. */
    commit: (input: PendingDraftRowCommit<TValue>) => string | void;
    /** Multiple independent drafts opt-in (default false: one active draft). */
    allowMultiple?: boolean;
    /** Deterministic temporary-key factory for tests (default `draft:row:<n>`). */
    createDraftKey?: (sequence: number) => string;
    /** Optional host revision override; defaults to a deterministic row hash. */
    getRevision?: (context: PendingDraftRowContext, draftKey: string, baselineValues: Readonly<PendingDraftRowValues>) => string;
    /** Human-readable draft label for summaries (default: first column or Draft N). */
    draftLabel?: (values: Readonly<PendingDraftRowValues>, index: number) => string;
    /** Aggregated dirty cell keys across active draft sessions. */
    onDirtyChange?: (dirtyKeys: readonly string[]) => void;
    onChange?: () => void;
}
export interface PendingDraftRowState<TValue = PendingDraftRowValues> {
    key: string;
    values: PendingDraftRowValues;
    baselineValues: PendingDraftRowValues;
    insertAfterKey: string | null;
    touched: readonly string[];
    attempted: boolean;
    validation: PendingDraftRowValidationResult<TValue>;
    /** Errors to paint inline: touched cells, or every cell after a confirm try. */
    visibleErrors: Readonly<Record<string, string>>;
    conflict: EditConflict | null;
    error: string | null;
    status: string;
    dirty: boolean;
    label: string;
    /** Columns currently editable for this draft (dependency/permission gated). */
    editableColKeys: readonly string[];
    /** First editable column, for opening the draft on its first input. */
    firstEditableColKey: string | null;
}
export interface PendingDraftConfirmed<TValue> {
    ok: true;
    draftKey: string;
    /** Real row key returned by the host commit (null when host returned void). */
    rowKey: string | null;
    value: TValue;
    values: PendingDraftRowValues;
    batch: Extract<EditConfirmResult, {
        ok: true;
    }>['batch'];
    plan: EditPlan;
}
export interface PendingDraftFailed<TValue = unknown> {
    ok: false;
    draftKey: string;
    reason: string;
    plan: EditPlan;
    conflict?: EditConflict;
    error?: string;
    value?: undefined;
}
export type PendingDraftConfirmResult<TValue> = PendingDraftConfirmed<TValue> | PendingDraftFailed<TValue>;
export interface PendingDraftDisplayRows {
    /** Real rows with local draft rows placed after their anchor (or appended).
     *  Draft rows carry stable temporary keys + marker fields. */
    rows: Record<string, string>[];
    rowKeys: string[];
    draftRowKeys: string[];
    realRowKeys: string[];
    isDraftRow: (row: Record<string, string> | undefined, index: number) => boolean;
    draftKeyAt: (row: Record<string, string> | undefined, index: number) => string | null;
    /** Real row key → current display index (for focus/selection). */
    displayIndexByKey: ReadonlyMap<string, number>;
}
export declare function isPendingDraftRow(row: Record<string, string> | null | undefined): boolean;
export declare function pendingDraftKeyOf(row: Record<string, string> | null | undefined): string | null;
/** Place local draft rows into display rows without mutating real rows. */
export declare function composePendingDraftRows(input: {
    rows: readonly Record<string, string>[];
    drafts: readonly {
        key: string;
        values: PendingDraftRowValues;
        insertAfterKey: string | null;
    }[];
    getRowKey?: (row: Record<string, string>, index: number) => string;
}): PendingDraftDisplayRows;
export interface PendingDraftIssueSummary {
    totalDrafts: number;
    draftsWithIssues: number;
    totalIssues: number;
    groups: {
        message: string;
        count: number;
        drafts: string[];
    }[];
}
/** Group repeated draft messages with counts + affected draft labels. */
export declare function summarizePendingDraftIssues(drafts: readonly {
    label: string;
    messages: readonly string[];
}[]): PendingDraftIssueSummary;
export declare function hashRevision(parts: readonly string[]): string;
