import React, { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { Button, useKitTheme } from '../../src/index';
import {
  GlideSheet,
  createPendingDraftRows,
  isPendingDraftRow,
  pendingDraftKeyOf,
  pendingDraftActionCell,
  pendingDraftTextCell,
  staticCell,
  summarizePendingDraftIssues,
  textCell,
  type GlideSheetApi,
  type GlideSheetColumn,
  type GlideSheetEdit,
  type GridCell,
  type PendingDraftRowColumn,
  type PendingDraftRowValidation,
  type PendingDraftRowValues,
  type PendingDraftRowsController,
} from '../../src/glide';

/**
 * RM-467 — generic opt-in pending draft rows at kit level.
 * A plain 5-column rate table: real rows commit on blur; pending drafts live
 * only in `createPendingDraftRows` (kit edit sessions), render the shared kit
 * draft band/outline/placeholders/check-x cells, and reach host state once on
 * a fresh confirm. Includes peer-change conflict, lock, multi-draft,
 * insert-after and one-step undo proof.
 */

interface PendingDraftDemoApi {
  cellBounds: (row: number, colKey: string) => { x: number; y: number; width: number; height: number } | null;
  openEditor: (row: number, colKey: string) => void;
}
declare global {
  interface Window { __glidePendingDraftsDemo?: PendingDraftDemoApi }
}

interface DemoValue {
  name: string;
  kind: 'Percent' | 'Flat';
  rate: number;
  note?: string;
}

interface DemoRow extends Record<string, string> {
  key: string;
  name: string;
  kind: string;
  rate: string;
  note: string;
}

const INITIAL_ROWS: DemoRow[] = [
  { key: 'r1', name: 'Pension', kind: 'Percent', rate: '5', note: 'Payroll based' },
  { key: 'r2', name: 'Insurance', kind: 'Flat', rate: '120', note: '' },
];

const DRAFT_COLUMNS: PendingDraftRowColumn[] = [
  { key: 'name', placeholder: 'Name…' },
  { key: 'kind', placeholder: 'Choose…' },
  {
    key: 'rate',
    placeholder: values => values.kind === 'Flat' ? 'Amount…' : 'Rate…',
  },
  { key: 'note', placeholder: 'Optional note…' },
  { key: 'actions', editable: false },
];

const SHEET_COLUMNS: GlideSheetColumn[] = [
  { key: 'name', label: 'Name', width: 186 },
  { key: 'kind', label: 'Kind', width: 118 },
  { key: 'rate', label: 'Rate', width: 96, align: 'right' },
  { key: 'note', label: 'Note', width: 206 },
  { key: 'actions', label: 'Actions', width: 76 },
];

const EDITABLE_KEYS = new Set(['name', 'kind', 'rate', 'note']);
const KIND_EDITOR = {
  kind: 'select' as const,
  items: [{ id: 'Percent', label: 'Percent' }, { id: 'Flat', label: 'Flat' }],
  resolveBy: 'label' as const,
  placeholder: 'Choose…',
};
const EDITORS = { kind: KIND_EDITOR };

function validateDemoDraft(values: Readonly<PendingDraftRowValues>, rows: readonly DemoRow[]): PendingDraftRowValidation<DemoValue> {
  const errors: Record<string, string> = {};
  const name = String(values.name ?? '').trim();
  if (!name) errors.name = 'Enter a name.';
  else if (rows.some(row => row.name.trim().toLowerCase() === name.toLowerCase())) {
    errors.name = `Another row already uses “${name}”. Choose another name.`;
  }
  const kind = String(values.kind ?? '').trim();
  if (kind !== 'Percent' && kind !== 'Flat') errors.kind = 'Choose Percent or Flat.';
  const rateRaw = String(values.rate ?? '').trim();
  if (!rateRaw) errors.rate = 'Enter a rate — use 0 for zero.';
  else if (!/^\d+(?:\.\d+)?$/.test(rateRaw)) errors.rate = 'Enter a plain number.';
  const messages = Object.values(errors);
  if (messages.length > 0) return { ok: false, errors, messages };
  return {
    ok: true,
    value: {
      name,
      kind: kind as DemoValue['kind'],
      rate: Number(rateRaw),
      ...(String(values.note ?? '').trim() ? { note: String(values.note ?? '').trim() } : {}),
    },
  };
}

export function PendingDraftRowsDemo() {
  const mode = useKitTheme()?.mode ?? 'light';
  const [rows, setRows] = useState<DemoRow[]>(INITIAL_ROWS);
  const rowsRef = useRef(rows);
  rowsRef.current = rows;
  const [locked, setLocked] = useState(false);
  const lockedRef = useRef(locked);
  lockedRef.current = locked;
  const [commits, setCommits] = useState<string[]>([]);
  const [history, setHistory] = useState<DemoRow[][]>([]);
  const [historyCount, setHistoryCount] = useState(0);
  const [, bump] = useReducer((n: number) => n + 1, 0);
  const nextIdRef = useRef(3);
  const apiRef = useRef<GlideSheetApi | null>(null);
  const pendingFocusRef = useRef<{ rowKey: string; colKey: string; openEditor: boolean } | null>(null);

  const [controller] = useState<PendingDraftRowsController<DemoValue>>(() => createPendingDraftRows<DemoValue>({
    columns: DRAFT_COLUMNS,
    getRows: () => rowsRef.current,
    getRowKey: row => row.key,
    isLocked: () => lockedRef.current,
    createValues: () => ({ name: '', kind: '', rate: '', note: '', actions: '' }),
    cellAccess: ({ colKey, values }) => (
      colKey === 'rate' ? values.kind === 'Percent' || values.kind === 'Flat' : true
    ),
    validate: values => validateDemoDraft(values, rowsRef.current),
    allowMultiple: true,
    draftLabel: (values, index) => String(values.name ?? '').trim() || `Draft ${index + 1}`,
    commit(input) {
      const newKey = `r${nextIdRef.current++}`;
      const previous = rowsRef.current;
      const created: DemoRow = {
        key: newKey,
        name: input.value.name,
        kind: input.value.kind,
        rate: String(input.value.rate),
        note: input.value.note ?? '',
      };
      const anchorIndex = input.insertAfterKey
        ? previous.findIndex(row => row.key === input.insertAfterKey)
        : -1;
      const next = anchorIndex >= 0
        ? [...previous.slice(0, anchorIndex + 1), created, ...previous.slice(anchorIndex + 1)]
        : [...previous, created];
      rowsRef.current = next;
      setHistory(prev => [...prev, previous]);
      setHistoryCount(prev => prev + 1);
      setRows(next);
      setCommits(prev => [...prev, `create:${newKey}:${created.name}`]);
      return newKey;
    },
    onChange: () => bump(),
  }));

  const display = controller.getDisplayRows(rows);
  const drafts = controller.getDrafts();
  const draftByKey = useMemo(() => new Map(drafts.map(draft => [draft.key, draft])), [drafts]);

  // Open a fresh draft on its first editable field; after success select the
  // returned REAL row key (never the discarded temporary key).
  useEffect(() => {
    const target = pendingFocusRef.current;
    if (!target) return;
    let cancelled = false;
    const raf = requestAnimationFrame(() => {
      if (cancelled) return;
      const api = apiRef.current;
      if (!api) return;
      const current = controller.getDisplayRows(rowsRef.current);
      const index = current.displayIndexByKey.get(target.rowKey);
      if (index == null) return;
      pendingFocusRef.current = null;
      api.selectCell(index, target.colKey);
      if (target.openEditor) requestAnimationFrame(() => { if (!cancelled) apiRef.current?.openCellEditor(index, target.colKey); });
    });
    return () => { cancelled = true; cancelAnimationFrame(raf); };
  });

  useEffect(() => {
    window.__glidePendingDraftsDemo = {
      cellBounds(row, colKey) {
        const b = apiRef.current?.getCellBounds(row, colKey);
        return b ? { x: b.x, y: b.y, width: b.width, height: b.height } : null;
      },
      openEditor(row, colKey) {
        apiRef.current?.openCellEditor(row, colKey);
      },
    };
    return () => { delete window.__glidePendingDraftsDemo; };
  }, []);

  const addDraft = useCallback((insertAfterKey?: string) => {
    const key = controller.createDraft(insertAfterKey ? { insertAfterKey } : undefined);
    if (!key) return;
    const draft = controller.getDraft(key);
    pendingFocusRef.current = {
      rowKey: key,
      colKey: draft?.firstEditableColKey ?? 'name',
      openEditor: true,
    };
    bump();
  }, [controller]);

  const confirmDraft = useCallback((draftKey: string) => {
    const result = controller.confirm(draftKey);
    if (result.ok && result.rowKey) {
      pendingFocusRef.current = { rowKey: result.rowKey, colKey: 'name', openEditor: false };
    }
    bump();
  }, [controller]);

  const discardDraft = useCallback((draftKey: string) => {
    controller.discard(draftKey);
    bump();
  }, [controller]);

  const refreshDraft = useCallback((draftKey: string) => {
    controller.refresh(draftKey);
    bump();
  }, [controller]);

  const undo = useCallback(() => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    rowsRef.current = previous;
    setHistory(prev => prev.slice(0, -1));
    setHistoryCount(prev => Math.max(0, prev - 1));
    setRows(previous);
    setCommits(prev => [...prev, `undo:${rowsRef.current.length}`]);
    bump();
  }, [history]);

  const simulatePeerChange = useCallback(() => {
    const newKey = `r${nextIdRef.current++}`;
    const previous = rowsRef.current;
    const next: DemoRow[] = [...previous, { key: newKey, name: `Peer ${newKey}`, kind: 'Flat', rate: '10', note: 'Added elsewhere' }];
    rowsRef.current = next;
    setRows(next);
    setCommits(prev => [...prev, `peer:${newKey}`]);
    bump();
  }, []);

  const handleCommit = useCallback((edits: GlideSheetEdit[]) => {
    const current = controller.getDisplayRows(rowsRef.current);
    const draftEdits = new Map<string, { colKey: string; rawValue: string }[]>();
    const realEdits: { rowKey: string; colKey: string; value: string }[] = [];
    for (const edit of edits) {
      const row = current.rows[edit.row];
      if (!row) continue;
      const draftKey = current.draftKeyAt(row, edit.row);
      if (draftKey) {
        const list = draftEdits.get(draftKey) ?? [];
        list.push({ colKey: edit.colKey, rawValue: edit.value });
        draftEdits.set(draftKey, list);
      } else {
        realEdits.push({ rowKey: row.key, colKey: edit.colKey, value: edit.value });
      }
    }
    for (const [draftKey, list] of draftEdits) {
      if (list.length === 1) controller.stageEdit(draftKey, list[0].colKey, list[0].rawValue);
      else controller.stageEdits(draftKey, list, 'paste');
    }
    if (realEdits.length > 0) {
      const previous = rowsRef.current;
      const next = previous.map(row => {
        const matches = realEdits.filter(edit => edit.rowKey === row.key);
        if (matches.length === 0) return row;
        const updated = { ...row };
        for (const edit of matches) updated[edit.colKey] = edit.value;
        return updated;
      });
      rowsRef.current = next;
      setHistory(prev => [...prev, previous]);
      setHistoryCount(prev => prev + 1);
      setRows(next);
      setCommits(prev => [...prev, ...realEdits.map(edit => `save:${edit.rowKey}:${edit.colKey}`)]);
    }
    bump();
  }, [controller]);

  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>, rowIndex: number): GridCell => {
    const draftKey = display.draftKeyAt(row, rowIndex);
    if (draftKey || isPendingDraftRow(row)) {
      const state = draftKey ? draftByKey.get(draftKey) : undefined;
      if (col.key === 'actions') {
        return state
          ? pendingDraftActionCell({
              confirmLabel: `Create ${state.label}`,
              discardLabel: `Discard draft ${state.label}`,
              discardTone: 'danger',
              onConfirm: () => confirmDraft(state.key),
              onDiscard: () => discardDraft(state.key),
            })
          : staticCell('');
      }
      if (!state) return staticCell('');
      const column = DRAFT_COLUMNS.find(item => item.key === col.key);
      const placeholder = typeof column?.placeholder === 'function'
        ? column.placeholder(state.values)
        : column?.placeholder;
      const enabled = state.editableColKeys.includes(col.key);
      return pendingDraftTextCell({
        value: state.values[col.key] ?? '',
        ...(placeholder ? { placeholder } : {}),
        disabled: !enabled,
        ...(state.visibleErrors[col.key] ? { error: state.visibleErrors[col.key] } : {}),
        editable: !locked && enabled,
        align: col.align === 'right' ? 'right' : undefined,
        mode,
      });
    }
    if (col.key === 'actions') return staticCell('');
    return textCell(row[col.key] ?? '', {
      align: col.align === 'right' ? 'right' : undefined,
    });
  }, [display, draftByKey, locked, mode, confirmDraft, discardDraft]);

  const handleCellKeyDown = useCallback((cell: [number, number], key: string): boolean => {
    const row = display.rows[cell[1]];
    const draftKey = display.draftKeyAt(row, cell[1]);
    if (!draftKey) return false;
    if (key === 'Enter') {
      confirmDraft(draftKey);
      return true;
    }
    if (key === 'Escape') {
      discardDraft(draftKey);
      return true;
    }
    return false;
  }, [display, confirmDraft, discardDraft]);

  const validationEntries = drafts.map(draft => ({
    label: draft.label,
    messages: draft.attempted || draft.touched.length > 0 ? draft.validation.messages : [],
  }));
  const summary = summarizePendingDraftIssues(validationEntries);
  const conflictDraft = drafts.find(draft => !!draft.conflict);
  const errorDraft = drafts.find(draft => !!draft.error);
  const validationDraft = drafts.find(draft => (draft.attempted || draft.touched.length > 0) && draft.validation.messages.length > 0);
  const affectedDrafts = validationEntries.filter(item => item.messages.length > 0).length + (conflictDraft ? 1 : 0);
  const totalIssues = summary.totalIssues + (conflictDraft ? 1 : 0) + (errorDraft ? 1 : 0);
  const showDetails = totalIssues > 1 || summary.groups.length > 1 || affectedDrafts > 1;

  return (
    <div className="flex flex-col gap-2" data-testid="pending-drafts-demo">
      <div className="flex flex-wrap items-center gap-1.5">
        <Button theme={mode} variant="outline" size="minimal" data-testid="pending-drafts-add" disabled={locked} onClick={() => addDraft()}>
          Add draft
        </Button>
        <Button
          theme={mode}
          variant="subtle"
          size="minimal"
          data-testid="pending-drafts-insert-after"
          disabled={locked || rows.length === 0}
          onClick={() => addDraft(rows[0]?.key)}
        >
          Insert draft below {rows[0]?.name ?? 'first row'}
        </Button>
        <Button theme={mode} variant="subtle" size="minimal" data-testid="pending-drafts-discard-all" disabled={drafts.length === 0} onClick={() => { controller.discardAll(); bump(); }}>
          Discard all
        </Button>
        <Button theme={mode} variant="subtle" size="minimal" data-testid="pending-drafts-undo" disabled={history.length === 0} onClick={undo}>
          Undo
        </Button>
        <Button theme={mode} variant="subtle" size="minimal" data-testid="pending-drafts-peer" onClick={simulatePeerChange}>
          Simulate peer change
        </Button>
        <Button theme={mode} variant="subtle" size="minimal" data-testid="pending-drafts-lock" onClick={() => { setLocked(value => !value); bump(); }}>
          {locked ? 'Unlock rows' : 'Lock rows'}
        </Button>
      </div>

      <div data-testid="pending-drafts-grid" className="w-full max-w-[740px]">
        <GlideSheet
          columns={SHEET_COLUMNS}
          rows={display.rows}
          getCellContent={getCellContent}
          onCommit={handleCommit}
          editableKeys={EDITABLE_KEYS}
          editors={EDITORS}
          readOnly={locked}
          apiRef={apiRef}
          dataAttr="pending-drafts-sheet"
          pendingDraftRow={(row, index) => display.isDraftRow(row, index)}
          onCellKeyDown={handleCellKeyDown}
          selectionKey="pg:pending-drafts"
          baseRowHeight={30}
          baseHeaderHeight={30}
          height={160}
        />
      </div>

      {drafts.length > 0 && (
        <div
          className="flex max-w-[740px] flex-wrap items-start gap-x-3 gap-y-1 rounded-md border border-[color:var(--ui-border)] bg-[color:var(--ui-panel-bg)] px-2.5 py-2 text-[11px] leading-snug"
          data-testid="pending-drafts-feedback"
          data-draft-count={drafts.length}
        >
          <span className="inline-flex shrink-0 items-center rounded border border-[color:var(--ui-border)] bg-[color:var(--ui-card-bg)] px-1.5 py-px text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[color:var(--ui-text-muted)]">
            Draft
          </span>
          <div className="min-w-0 flex-1 space-y-1" role="status" aria-live="polite">
            {locked && (
              <p className="break-words text-[color:var(--ui-warning-text,var(--ui-text-muted))]" data-testid="pending-drafts-locked">
                Rows are locked — unlock them, then refresh to create {drafts.length === 1 ? 'this draft' : `${drafts.length} drafts`}, or discard {drafts.length === 1 ? 'it' : 'them'}.
              </p>
            )}
            {conflictDraft ? (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="min-w-0 break-words text-[color:var(--ui-warning-text,var(--ui-text-muted))]" data-testid="pending-drafts-conflict">
                  <span className="font-semibold">{conflictDraft.label}:</span> {conflictDraft.conflict?.message}
                  {totalIssues > 1 && <span className="ml-1 text-[color:var(--ui-text-muted)]">+{totalIssues - 1} more</span>}
                </p>
                <Button theme={mode} variant="outline" size="minimal" data-testid="pending-drafts-refresh" onClick={() => refreshDraft(conflictDraft.key)}>
                  Refresh draft
                </Button>
                <Button theme={mode} variant="subtle" size="minimal" onClick={() => discardDraft(conflictDraft.key)}>
                  Discard draft
                </Button>
              </div>
            ) : errorDraft ? (
              <p className="break-words text-[color:var(--ui-danger-text,var(--ui-text-muted))]" data-testid="pending-drafts-error">
                <span className="font-semibold">{errorDraft.label}:</span> {errorDraft.error}
              </p>
            ) : validationDraft ? (
              <p className="break-words text-[color:var(--ui-danger-text,var(--ui-text-muted))]" data-testid="pending-drafts-error">
                <span className="font-semibold">{validationDraft.label}:</span> {' '}
                {(validationDraft.attempted || validationDraft.touched.length > 0 ? validationDraft.validation.messages : [])[0]}
                {summary.totalIssues > 1 && (
                  <span className="ml-1 text-[color:var(--ui-text-muted)]">+{summary.totalIssues - 1} more {summary.totalIssues - 1 === 1 ? 'issue' : 'issues'}</span>
                )}
              </p>
            ) : !locked ? (
              <p className="break-words text-[color:var(--ui-text-muted)]" data-testid="pending-drafts-guidance">
                {drafts.length === 1
                  ? 'Draft row — Enter or ✓ creates · Esc or × discards · Tab moves between fields'
                  : `${drafts.length} drafts open — Enter or ✓ creates the focused row · Esc or × discards`}
              </p>
            ) : null}
            {showDetails && (
              <details data-testid="pending-drafts-details">
                <summary className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[color:var(--ui-text-muted)]">
                  Details · {totalIssues} {totalIssues === 1 ? 'issue' : 'issues'} across {affectedDrafts} {affectedDrafts === 1 ? 'draft' : 'drafts'}
                </summary>
                <div className="mt-1 space-y-1">
                  {summary.groups.map(group => (
                    <p key={group.message} className="break-words text-[color:var(--ui-text-muted)]">
                      <span className="font-semibold tabular-nums text-[color:var(--ui-text-strong)]">{group.count}×</span>{' '}
                      {group.message}
                      <span className="text-[color:var(--ui-text-faint)]"> — {group.drafts.join(', ')}</span>
                    </p>
                  ))}
                  {conflictDraft?.conflict && (
                    <p className="break-words text-[color:var(--ui-warning-text,var(--ui-text-muted))]">
                      <span className="font-semibold text-[color:var(--ui-text-strong)]">{conflictDraft.label}</span>{' '}
                      {conflictDraft.conflict.message}
                    </p>
                  )}
                </div>
              </details>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[color:var(--ui-text-muted)]">
        <span data-testid="pending-drafts-count">{rows.length} real rows</span>
        <span data-testid="pending-drafts-open">{drafts.length} drafts</span>
        <span data-testid="pending-drafts-history">{historyCount}</span>
        <span data-testid="pending-drafts-commits">{commits.join(' | ') || 'no commits'}</span>
        <span data-testid="pending-drafts-rows">{rows.map(row => `${row.key}:${row.name}:${row.kind}:${row.rate}`).join(' | ')}</span>
      </div>
    </div>
  );
}
