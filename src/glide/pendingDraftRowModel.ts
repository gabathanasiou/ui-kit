import type {
  EditAccess,
  EditConfirmResult,
  EditConflict,
  EditPlan,
} from './editTransactions';

/**
 * Pending draft rows (roadmap 467) — pure shared model: types, light/dark
 * palette, validation normalization, display-row composition, issue summaries
 * and revision hashing. The controller lives in `pendingDraftRows.ts`.
 */

export type PendingDraftRowValues = Record<string, string>;
export type PendingDraftMode = 'light' | 'dark';

/** Markers added to display rows by `composePendingDraftRows` (never written
 *  to a real row or persisted). */
export const PENDING_DRAFT_ROW_FLAG = '__pendingDraft';
export const PENDING_DRAFT_ROW_KEY = '__pendingDraftKey';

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
export function pendingDraftRowPalette(mode: PendingDraftMode = 'light'): PendingDraftRowPalette {
  return mode === 'dark'
    ? {
        bgCell: '#1b2430',
        bgCellMedium: '#222e3d',
        textDark: '#f4f4f5',
        textMedium: '#d4d4d8',
        textLight: '#a1a1aa',
        outline: '#7d8ea8',
        placeholder: '#a1a1aa',
        error: '#fca5a5',
      }
    : {
        bgCell: '#f4f7fc',
        bgCellMedium: '#e8eef8',
        textDark: '#18181b',
        textMedium: '#3f3f46',
        textLight: '#52525b',
        outline: '#8a9ab5',
        placeholder: '#52525b',
        error: '#b91c1c',
      };
}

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

export type PendingDraftRowValidation<TValue> =
  | PendingDraftRowValidationOk<TValue>
  | PendingDraftRowValidationError;

export interface PendingDraftRowValidationResult<TValue> {
  ok: boolean;
  errors: Record<string, string>;
  messages: string[];
  value?: TValue;
}

/** Normalize a host validation result into stable `errors` + unique `messages`. */
export function normalizePendingDraftValidation<TValue>(
  result: PendingDraftRowValidation<TValue> | void | null | undefined,
  fallbackValue?: TValue,
): PendingDraftRowValidationResult<TValue> {
  if (!result) {
    return { ok: true, errors: {}, messages: [], ...(fallbackValue !== undefined ? { value: fallbackValue } : {}) };
  }
  if (result.ok) return { ok: true, errors: {}, messages: [], value: result.value };
  const errors: Record<string, string> = { ...(result.errors ?? {}) };
  const messages: string[] = [];
  for (const message of Object.values(errors)) if (message && !messages.includes(message)) messages.push(message);
  for (const message of result.messages ?? []) if (message && !messages.includes(message)) messages.push(message);
  if (result.message && !messages.includes(result.message)) messages.push(result.message);
  if (messages.length === 0) messages.push('Enter the draft row details.');
  return { ok: false, errors, messages };
}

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
  createValues?: (context: { columns: readonly PendingDraftRowColumn[] }) => PendingDraftRowValues;
  /** Per-cell gate for dependent fields or mid-draft permission loss. */
  cellAccess?: (
    ref: { colKey: string; values: Readonly<PendingDraftRowValues> },
    context: PendingDraftRowContext,
  ) => boolean | EditAccess;
  /** Whole-row validation; runs against baseline + staged edits on every plan. */
  validate?: (
    values: Readonly<PendingDraftRowValues>,
    context: PendingDraftRowContext,
  ) => PendingDraftRowValidation<TValue>;
  /** Called once on a fresh confirm; return the new REAL row key to map focus. */
  commit: (input: PendingDraftRowCommit<TValue>) => string | void;
  /** Multiple independent drafts opt-in (default false: one active draft). */
  allowMultiple?: boolean;
  /** Deterministic temporary-key factory for tests (default `draft:row:<n>`). */
  createDraftKey?: (sequence: number) => string;
  /** Optional host revision override; defaults to a deterministic row hash. */
  getRevision?: (
    context: PendingDraftRowContext,
    draftKey: string,
    baselineValues: Readonly<PendingDraftRowValues>,
  ) => string;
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
  batch: Extract<EditConfirmResult, { ok: true }>['batch'];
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

export type PendingDraftConfirmResult<TValue> =
  | PendingDraftConfirmed<TValue>
  | PendingDraftFailed<TValue>;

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

export function isPendingDraftRow(row: Record<string, string> | null | undefined): boolean {
  return row?.[PENDING_DRAFT_ROW_FLAG] === '1';
}

export function pendingDraftKeyOf(row: Record<string, string> | null | undefined): string | null {
  const key = row?.[PENDING_DRAFT_ROW_KEY];
  return typeof key === 'string' && key ? key : null;
}

/** Place local draft rows into display rows without mutating real rows. */
export function composePendingDraftRows(input: {
  rows: readonly Record<string, string>[];
  drafts: readonly { key: string; values: PendingDraftRowValues; insertAfterKey: string | null }[];
  getRowKey?: (row: Record<string, string>, index: number) => string;
}): PendingDraftDisplayRows {
  const rowKeyFor = (row: Record<string, string>, index: number) => input.getRowKey?.(row, index) ?? row.key ?? String(index);
  const realRowKeys = input.rows.map((row, index) => rowKeyFor(row, index));
  const realKeySet = new Set(realRowKeys);
  const byAnchor = new Map<string, typeof input.drafts[number][]>();
  const unanchored: typeof input.drafts[number][] = [];
  for (const draft of input.drafts) {
    if (draft.insertAfterKey && realKeySet.has(draft.insertAfterKey)) {
      const list = byAnchor.get(draft.insertAfterKey) ?? [];
      list.push(draft);
      byAnchor.set(draft.insertAfterKey, list);
    } else {
      unanchored.push(draft);
    }
  }
  const draftRowFrom = (draft: typeof input.drafts[number]): Record<string, string> => ({
    ...draft.values,
    key: draft.key,
    [PENDING_DRAFT_ROW_FLAG]: '1',
    [PENDING_DRAFT_ROW_KEY]: draft.key,
  });
  const rows: Record<string, string>[] = [];
  const rowKeys: string[] = [];
  const draftRowKeys: string[] = [];
  const displayIndexByKey = new Map<string, number>();
  const pushRow = (row: Record<string, string>, key: string, draft: boolean) => {
    displayIndexByKey.set(key, rows.length);
    rows.push(row);
    rowKeys.push(key);
    if (draft) draftRowKeys.push(key);
  };
  input.rows.forEach((row, index) => {
    const key = realRowKeys[index];
    pushRow(row, key, false);
    for (const draft of byAnchor.get(key) ?? []) pushRow(draftRowFrom(draft), draft.key, true);
  });
  for (const draft of unanchored) pushRow(draftRowFrom(draft), draft.key, true);
  return {
    rows,
    rowKeys,
    draftRowKeys,
    realRowKeys,
    isDraftRow: (row, index) => isPendingDraftRow(row) || (!!row && pendingDraftKeyOf(row) === rowKeys[index]),
    draftKeyAt: (row, index) => pendingDraftKeyOf(row) ?? (isPendingDraftRow(row) ? rowKeys[index] ?? null : null),
    displayIndexByKey,
  };
}

export interface PendingDraftIssueSummary {
  totalDrafts: number;
  draftsWithIssues: number;
  totalIssues: number;
  groups: { message: string; count: number; drafts: string[] }[];
}

/** Group repeated draft messages with counts + affected draft labels. */
export function summarizePendingDraftIssues(
  drafts: readonly { label: string; messages: readonly string[] }[],
): PendingDraftIssueSummary {
  const byMessage = new Map<string, { message: string; count: number; drafts: string[] }>();
  let draftsWithIssues = 0;
  let totalIssues = 0;
  for (const draft of drafts) {
    if (draft.messages.length === 0) continue;
    draftsWithIssues += 1;
    totalIssues += draft.messages.length;
    for (const message of draft.messages) {
      let entry = byMessage.get(message);
      if (!entry) {
        entry = { message, count: 0, drafts: [] };
        byMessage.set(message, entry);
      }
      entry.count += 1;
      if (!entry.drafts.includes(draft.label)) entry.drafts.push(draft.label);
    }
  }
  return {
    totalDrafts: drafts.length,
    draftsWithIssues,
    totalIssues,
    groups: [...byMessage.values()].sort((a, b) => b.count - a.count || a.message.localeCompare(b.message)),
  };
}

export function hashRevision(parts: readonly string[]): string {
  let hash = 0x811c9dc5;
  for (const part of parts) {
    for (let i = 0; i < part.length; i++) {
      hash ^= part.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    hash ^= 0x1f;
    hash = Math.imul(hash, 0x01000193);
  }
  return `d${(hash >>> 0).toString(16)}:${parts.length}`;
}
