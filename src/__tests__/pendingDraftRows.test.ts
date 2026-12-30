import { describe, expect, it, vi } from 'vitest';
import {
  PENDING_DRAFT_ROW_FLAG,
  PENDING_DRAFT_ROW_KEY,
  composePendingDraftRows,
  createPendingDraftRows,
  isPendingDraftRow,
  normalizePendingDraftValidation,
  pendingDraftKeyOf,
  pendingDraftRowPalette,
  summarizePendingDraftIssues,
  type PendingDraftRowColumn,
  type PendingDraftRowsOptions,
  type PendingDraftRowValues,
} from '../glide/pendingDraftRows';

const COLUMNS: PendingDraftRowColumn[] = [
  { key: 'name', placeholder: 'Name…' },
  { key: 'kind', placeholder: 'Percent or Flat' },
  { key: 'rate', placeholder: (values) => values.kind === 'Flat' ? 'Amount…' : 'Rate…' },
  { key: 'actions', editable: false },
];

interface RateRowValue {
  name: string;
  kind: 'Percent' | 'Flat';
  rate: number;
}

function validRate(values: Readonly<PendingDraftRowValues>, rows: readonly Record<string, string>[]) {
  const errors: Record<string, string> = {};
  const name = String(values.name ?? '').trim();
  if (!name) errors.name = 'Enter a name.';
  else if (rows.some(row => String(row.name ?? '').trim().toLowerCase() === name.toLowerCase())) {
    errors.name = `Another row already uses “${name}”. Choose another name.`;
  }
  const kind = String(values.kind ?? '').trim();
  if (kind !== 'Percent' && kind !== 'Flat') errors.kind = 'Choose Percent or Flat.';
  const raw = String(values.rate ?? '').trim();
  if (!raw) errors.rate = 'Enter a rate — use 0 for zero.';
  else if (!/^\d+(?:\.\d+)?$/.test(raw)) errors.rate = 'Enter a plain number.';
  const messages = Object.values(errors);
  if (messages.length > 0) return { ok: false as const, errors, messages };
  return {
    ok: true as const,
    value: { name, kind: kind as RateRowValue['kind'], rate: Number(raw) } satisfies RateRowValue,
  };
}

function setup(overrides: Partial<PendingDraftRowsOptions<RateRowValue>> = {}) {
  let rows: Record<string, string>[] = [
    { key: 'r1', name: 'Pension', kind: 'Percent', rate: '5' },
    { key: 'r2', name: 'Insurance', kind: 'Flat', rate: '120' },
  ];
  let locked = false;
  const commits: { draftKey: string; values: Record<string, string>; value: RateRowValue; insertAfterKey: string | null }[] = [];
  const dirty: string[][] = [];
  const controller = createPendingDraftRows<RateRowValue>({
    columns: COLUMNS,
    getRows: () => rows,
    isLocked: () => locked,
    cellAccess: ({ colKey, values }) => (colKey === 'rate' ? values.kind === 'Percent' || values.kind === 'Flat' : true),
    validate: values => validRate(values, rows),
    commit(input) {
      commits.push({ ...input });
      const key = `row:${rows.length + 1}`;
      // Host mutates its own store exactly once, after validation/fresh check.
      const next = { key, name: input.values.name, kind: input.values.kind, rate: input.values.rate };
      const anchorIndex = input.insertAfterKey ? rows.findIndex(row => row.key === input.insertAfterKey) : -1;
      rows = anchorIndex >= 0
        ? [...rows.slice(0, anchorIndex + 1), next, ...rows.slice(anchorIndex + 1)]
        : [...rows, next];
      return key;
    },
    onDirtyChange: keys => { dirty.push([...keys]); },
    ...overrides,
  });
  return {
    controller,
    commits,
    dirty,
    getRows: () => rows,
    setRows: (next: Record<string, string>[]) => { rows = next; },
    setLocked: (next: boolean) => { locked = next; },
  };
}

describe('pending draft rows (RM-467) — display composition', () => {
  it('places drafts after a chosen real key or appends, without mutating real rows', () => {
    const rows = [
      { key: 'r1', name: 'Pension' },
      { key: 'r2', name: 'Insurance' },
    ];
    const display = composePendingDraftRows({
      rows,
      drafts: [
        { key: 'draft:a', values: { name: 'First' }, insertAfterKey: 'r1' },
        { key: 'draft:b', values: { name: 'Second' }, insertAfterKey: 'missing' },
      ],
    });
    expect(display.rowKeys).toEqual(['r1', 'draft:a', 'r2', 'draft:b']);
    expect(display.draftRowKeys).toEqual(['draft:a', 'draft:b']);
    expect(display.realRowKeys).toEqual(['r1', 'r2']);
    expect(display.rows[1]).toMatchObject({
      key: 'draft:a',
      name: 'First',
      [PENDING_DRAFT_ROW_FLAG]: '1',
      [PENDING_DRAFT_ROW_KEY]: 'draft:a',
    });
    expect(isPendingDraftRow(display.rows[1])).toBe(true);
    expect(pendingDraftKeyOf(display.rows[1])).toBe('draft:a');
    expect(isPendingDraftRow(display.rows[0])).toBe(false);
    expect(display.isDraftRow(display.rows[1], 1)).toBe(true);
    expect(display.isDraftRow(display.rows[2], 2)).toBe(false);
    expect(display.draftKeyAt(display.rows[3], 3)).toBe('draft:b');
    expect(display.displayIndexByKey.get('r2')).toBe(2);
    expect(display.displayIndexByKey.get('draft:b')).toBe(3);
    expect(rows).toEqual([
      { key: 'r1', name: 'Pension' },
      { key: 'r2', name: 'Insurance' },
    ]);
  });

  it('supports custom real row keys and empty draft lists', () => {
    const display = composePendingDraftRows({
      rows: [{ key: 'ignored', id: 'a', name: 'A' }],
      getRowKey: row => `row:${row.id}`,
      drafts: [{ key: 'draft:a', values: { name: 'Draft' }, insertAfterKey: 'row:a' }],
    });
    expect(display.rowKeys).toEqual(['row:a', 'draft:a']);
    expect(display.realRowKeys).toEqual(['row:a']);
    const empty = composePendingDraftRows({ rows: [{ name: 'No key' }], drafts: [] });
    expect(empty.rowKeys).toEqual(['0']);
    expect(empty.draftRowKeys).toEqual([]);
  });
});

describe('pending draft rows (RM-467) — palette, validation and summaries', () => {
  it('exposes token-independent light/dark palettes with contrast-oriented text', () => {
    expect(pendingDraftRowPalette('light')).toMatchObject({ bgCell: '#f4f7fc', textDark: '#18181b', outline: '#8a9ab5' });
    expect(pendingDraftRowPalette('dark')).toMatchObject({ bgCell: '#1b2430', textDark: '#f4f4f5', outline: '#7d8ea8' });
  });

  it('normalizes validation results and gives repeated warnings counts', () => {
    expect(normalizePendingDraftValidation(undefined, 'fallback')).toEqual({ ok: true, errors: {}, messages: [], value: 'fallback' });
    const failed = normalizePendingDraftValidation({ ok: false, errors: { name: 'Enter a name.' }, messages: ['Enter a name.', 'Choose a kind.'] });
    expect(failed.ok).toBe(false);
    expect(failed.errors).toEqual({ name: 'Enter a name.' });
    expect(failed.messages).toEqual(['Enter a name.', 'Choose a kind.']);
    expect(normalizePendingDraftValidation({ ok: false })).toMatchObject({ ok: false, messages: ['Enter the draft row details.'] });

    const summary = summarizePendingDraftIssues([
      { label: 'Draft 1', messages: ['Enter a name.', 'Choose Percent or Flat.'] },
      { label: 'Draft 2', messages: ['Enter a name.'] },
      { label: 'Pension', messages: [] },
    ]);
    expect(summary).toMatchObject({ totalDrafts: 3, draftsWithIssues: 2, totalIssues: 3 });
    expect(summary.groups[0]).toMatchObject({ message: 'Enter a name.', count: 2, drafts: ['Draft 1', 'Draft 2'] });
  });
});

describe('pending draft rows (RM-467) — controller over edit sessions', () => {
  it('allocates draft keys clear of live rows for default and custom generators without hanging', () => {
    const h = setup({ allowMultiple: true });
    h.setRows([...h.getRows(), { key: 'draft:row:1', name: 'Existing Draft Key', kind: 'Flat', rate: '1' }]);
    const key = h.controller.createDraft()!;
    expect(key).not.toBe('draft:row:1');
    expect(h.getRows().map(row => row.key)).not.toContain(key);
    const display = h.controller.getDisplayRows();
    expect(new Set(display.rowKeys).size).toBe(display.rowKeys.length);
    h.controller.dispose();

    const constant = setup({ allowMultiple: true, createDraftKey: () => 'fixed-key' });
    constant.setRows([
      ...constant.getRows(),
      { key: 'fixed-key', name: 'Live 1', kind: 'Flat', rate: '1' },
      { key: 'fixed-key:2', name: 'Live 2', kind: 'Flat', rate: '2' },
    ]);
    const first = constant.controller.createDraft()!;
    const second = constant.controller.createDraft()!;
    expect(first).toBe('fixed-key:3');
    expect(second).toBe('fixed-key:4');
    expect(constant.getRows().map(row => row.key)).not.toContain(first);
    expect(constant.getRows().map(row => row.key)).not.toContain(second);
    constant.controller.dispose();

    const customRows = setup({
      allowMultiple: true,
      getRowKey: row => row.id ?? row.key,
      createDraftKey: () => 'draft:fixed',
    });
    customRows.setRows([{ key: 'ignored', id: 'draft:fixed', name: 'ID Key', kind: 'Flat', rate: '1' }]);
    const keyed = customRows.controller.createDraft()!;
    expect(keyed).not.toBe('draft:fixed');
    customRows.controller.dispose();
  });

  it('blocks a late live row with the draft key from overwriting the draft or committing', () => {
    const h = setup({ allowMultiple: true, createDraftKey: () => 'draft:fixed' });
    const key = h.controller.createDraft()!;
    expect(key).toBe('draft:fixed');
    h.controller.stageEdit(key, 'name', 'Draft Row');
    h.controller.stageEdit(key, 'kind', 'Flat');
    h.controller.stageEdit(key, 'rate', '3');

    const liveRow = { key, name: 'Live Collision', kind: 'Flat', rate: '9' };
    h.setRows([...h.getRows(), liveRow]);

    expect(h.controller.getDraft(key)).toMatchObject({
      values: { name: 'Draft Row', kind: 'Flat', rate: '3' },
      conflict: { kind: 'revision', message: expect.stringMatching(/live row/i) },
    });
    // Refresh keeps the collision visible and never commits a merge.
    h.controller.refresh(key);
    expect(h.controller.getDraft(key)!.conflict?.message).toMatch(/live row/i);
    const result = h.controller.confirm(key);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.reason).toBe('conflict');
    expect(result.conflict?.message).toMatch(/live row/i);
    expect(h.commits).toHaveLength(0);
    expect(h.getRows().find(row => row.key === key)).toEqual(liveRow);
    expect(h.controller.getDraft(key)!.values.name).toBe('Draft Row');

    // Once the live collision goes away the draft is isolated again and can commit.
    h.setRows(h.getRows().filter(row => row.key !== key));
    h.controller.refresh(key);
    expect(h.controller.getDraft(key)!.conflict).toBeNull();
    expect(h.controller.confirm(key).ok).toBe(true);
    expect(h.commits).toHaveLength(1);
    expect(h.commits[0].values.name).toBe('Draft Row');
    h.controller.dispose();
  });

  it('stages locally, opens on the first editable field, and commits once with the returned real key', () => {
    const h = setup();
    const key = h.controller.createDraft()!;
    expect(h.controller.isDraftKey(key)).toBe(true);
    expect(h.controller.hasDirtyDrafts()).toBe(false);
    expect(h.controller.getDraft(key)).toMatchObject({
      touched: [],
      visibleErrors: {},
      firstEditableColKey: 'name',
      editableColKeys: ['name', 'kind'],
    });

    // Disabled dependent cell (rate before a kind) is protected, not applied.
    const protectedPlan = h.controller.stageEdit(key, 'rate', '5')!;
    expect(protectedPlan.protectedTargets).toHaveLength(1);
    expect(h.controller.getDraft(key)!.values.rate).toBe('');
    expect(h.controller.getDraft(key)!.touched).toEqual([]);

    h.controller.stageEdit(key, 'name', 'Employer Tax');
    h.controller.stageEdit(key, 'kind', 'Flat');
    expect(h.controller.getDraft(key)!.editableColKeys).toEqual(['name', 'kind', 'rate']);
    expect(h.controller.getDraft(key)!.validation.messages).toEqual(['Enter a rate — use 0 for zero.']);
    expect(h.controller.getDraft(key)!.visibleErrors).toEqual({});
    h.controller.stageEdit(key, 'rate', '0');
    expect(h.controller.getDraft(key)!.validation.ok).toBe(true);
    expect(h.controller.hasDirtyDrafts()).toBe(true);
    expect(h.controller.getDirtyKeys().length).toBeGreaterThan(0);
    expect(h.dirty.some(keys => keys.length > 0)).toBe(true);
    expect(h.commits).toHaveLength(0);
    expect(h.getRows()).toHaveLength(2);

    const result = h.controller.confirm(key);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result).toMatchObject({
      draftKey: key,
      rowKey: 'row:3',
      value: { name: 'Employer Tax', kind: 'Flat', rate: 0 },
      values: { name: 'Employer Tax', kind: 'Flat', rate: '0' },
    });
    expect(h.commits).toHaveLength(1);
    expect(h.commits[0]).toMatchObject({ draftKey: key, insertAfterKey: null });
    expect(h.controller.getCreatedKey(key)).toBe('row:3');
    expect(h.controller.getDraft(key)).toBeNull();
    expect(h.controller.getDrafts()).toHaveLength(0);
    expect(h.controller.hasDirtyDrafts()).toBe(false);
    expect(h.controller.getDirtyKeys()).toEqual([]);
    expect(h.getRows()).toHaveLength(3);
    expect(h.getRows()[2]).toMatchObject({ key: 'row:3', name: 'Employer Tax', rate: '0' });
    // Duplicate confirmation after completion fails without a second commit.
    expect(h.controller.confirm(key).ok).toBe(false);
    expect(h.commits).toHaveLength(1);
    h.controller.dispose();
  });

  it('keeps an invalid draft on confirm, keeps raw input, and rejects without writes', () => {
    const h = setup();
    const key = h.controller.createDraft()!;
    h.controller.stageEdit(key, 'name', 'Pension');
    h.controller.stageEdit(key, 'kind', 'Percent');
    h.controller.stageEdit(key, 'rate', 'abc');
    const result = h.controller.confirm(key);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.reason).toBe('invalid');
    expect(h.commits).toHaveLength(0);
    const state = h.controller.getDraft(key)!;
    expect(state.attempted).toBe(true);
    expect(state.values.rate).toBe('abc');
    expect(state.visibleErrors).toMatchObject({ name: /Another row already uses/, rate: 'Enter a plain number.' });
    expect(state.validation.messages).toEqual([
      'Another row already uses “Pension”. Choose another name.',
      'Enter a plain number.',
    ]);
    h.controller.stageEdit(key, 'name', 'Employer Tax');
    h.controller.stageEdit(key, 'rate', '0');
    expect(h.controller.confirm(key).ok).toBe(true);
    expect(h.commits).toHaveLength(1);
    h.controller.dispose();
  });

  it('allows multiple independent drafts by opt-in and supports insert-after placement', () => {
    const single = setup();
    const one = single.controller.createDraft()!;
    expect(single.controller.createDraft()).toBe(one);
    single.controller.dispose();

    const h = setup({ allowMultiple: true });
    const first = h.controller.createDraft()!;
    const second = h.controller.createDraft({ insertAfterKey: 'r1' })!;
    expect(first).not.toBe(second);
    const display = h.controller.getDisplayRows();
    expect(display.rowKeys).toEqual(['r1', second, 'r2', first]);
    h.controller.stageEdit(second, 'name', 'After Pension');
    h.controller.stageEdit(second, 'kind', 'Percent');
    h.controller.stageEdit(second, 'rate', '2');
    const result = h.controller.confirm(second);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.rowKey).toBe('row:3');
    expect(h.getRows().map(row => row.name)).toEqual(['Pension', 'After Pension', 'Insurance']);
    expect(h.controller.getDraft(first)).not.toBeNull();
    h.controller.dispose();
  });

  it('refuses stale peer changes, refreshes, revalidates duplicates and commits once', () => {
    const h = setup();
    const key = h.controller.createDraft()!;
    h.controller.stageEdit(key, 'name', 'Employer Tax');
    h.controller.stageEdit(key, 'kind', 'Percent');
    h.controller.stageEdit(key, 'rate', '5');
    h.setRows([...h.getRows(), { key: 'peer', name: 'Peer Row', kind: 'Flat', rate: '10' }]);
    const stale = h.controller.confirm(key);
    expect(stale.ok).toBe(false);
    if (stale.ok) return;
    expect(stale.reason).toBe('conflict');
    expect(stale.conflict?.kind).toBe('revision');
    expect(h.controller.getDraft(key)).toMatchObject({ attempted: true });
    expect(h.controller.getDraft(key)!.conflict?.kind).toBe('revision');
    expect(h.commits).toHaveLength(0);

    // Peer now adds the same name; refresh re-baselines and validation fails.
    h.setRows([...h.getRows(), { key: 'dup', name: 'Employer Tax', kind: 'Percent', rate: '2' }]);
    h.controller.refresh(key);
    expect(h.controller.getDraft(key)!.conflict).toBeNull();
    const invalid = h.controller.confirm(key);
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) expect(invalid.reason).toBe('invalid');
    expect(h.controller.getDraft(key)!.visibleErrors.name).toMatch(/Another row already uses/);
    expect(h.commits).toHaveLength(0);

    h.controller.stageEdit(key, 'name', 'Night Tax');
    const ok = h.controller.confirm(key);
    expect(ok.ok).toBe(true);
    expect(h.commits).toHaveLength(1);
    h.controller.dispose();
  });

  it('blocks confirm when locked mid-draft and recovers after unlock + refresh', () => {
    const h = setup();
    const key = h.controller.createDraft()!;
    h.controller.stageEdit(key, 'name', 'Locked Row');
    h.controller.stageEdit(key, 'kind', 'Percent');
    h.controller.stageEdit(key, 'rate', '0');
    h.setLocked(true);
    expect(h.controller.createDraft()).toBeNull();
    const blocked = h.controller.confirm(key);
    expect(blocked.ok).toBe(false);
    if (blocked.ok) return;
    expect(blocked.reason).toBe('conflict');
    expect(blocked.conflict?.kind).toBe('locked');
    expect(h.commits).toHaveLength(0);
    expect(h.controller.getDraft(key)!.conflict?.kind).toBe('locked');
    h.controller.stageEdit(key, 'rate', '3');
    expect(h.controller.getDraft(key)!.values.rate).toBe('0');

    h.setLocked(false);
    h.controller.refresh(key);
    expect(h.controller.getDraft(key)!.conflict).toBeNull();
    expect(h.controller.confirm(key).ok).toBe(true);
    expect(h.commits).toHaveLength(1);
    h.controller.dispose();
  });

  it('discards proposals only, clears dirty tracking and maps no key', () => {
    const h = setup();
    const key = h.controller.createDraft()!;
    h.controller.stageEdit(key, 'name', 'Discard Me');
    expect(h.controller.hasDirtyDrafts()).toBe(true);
    expect(h.controller.discard(key)).toBe(true);
    expect(h.commits).toHaveLength(0);
    expect(h.controller.getDrafts()).toHaveLength(0);
    expect(h.controller.hasDirtyDrafts()).toBe(false);
    expect(h.controller.getCreatedKey(key)).toBeNull();
    expect(h.getRows()).toHaveLength(2);
    expect(h.controller.discard(key)).toBe(false);
    expect(h.controller.confirm(key).ok).toBe(false);

    const a = h.controller.createDraft()!;
    const b = h.controller.createDraft()!;
    h.controller.stageEdit(a, 'name', 'A');
    h.controller.stageEdit(b, 'name', 'B');
    h.controller.discardAll();
    expect(h.controller.getDrafts()).toHaveLength(0);
    expect(h.commits).toHaveLength(0);
    h.controller.dispose();
  });

  it('stages pasted/multiple edits and supports removing one proposal', () => {
    const h = setup();
    const key = h.controller.createDraft()!;
    h.controller.stageEdit(key, 'kind', 'Flat');
    const plan = h.controller.stageEdits(key, [
      { colKey: 'name', rawValue: 'Pasted Row' },
      { colKey: 'rate', rawValue: '0' },
    ], 'paste')!;
    expect(plan.kind).toBe('mixed');
    expect(h.controller.getDraft(key)!.validation.ok).toBe(true);
    expect(h.controller.removeEdit(key, 'rate')).toBe(true);
    expect(h.controller.getDraft(key)!.values.rate).toBe('');
    expect(h.controller.getDraft(key)!.validation.ok).toBe(false);
    expect(h.controller.stageEdits(key, [{ colKey: 'rate', rawValue: '4' }], 'fill')).not.toBeNull();
    expect(h.controller.getDraft(key)!.validation.ok).toBe(true);
    expect(h.controller.confirm(key).ok).toBe(true);
    expect(h.commits[0].value).toEqual({ name: 'Pasted Row', kind: 'Flat', rate: 4 });
    h.controller.dispose();
  });

  it('keeps the draft and surfaces a commit failure for retry', () => {
    let fail = true;
    const h = setup({
      commit(input) {
        if (fail) throw new Error('Store rejected the write.');
        h.commits.push({ ...input });
        return 'row:retry';
      },
    });
    const key = h.controller.createDraft()!;
    h.controller.stageEdit(key, 'name', 'Retry Row');
    h.controller.stageEdit(key, 'kind', 'Percent');
    h.controller.stageEdit(key, 'rate', '0');
    const failed = h.controller.confirm(key);
    expect(failed.ok).toBe(false);
    if (!failed.ok) {
      expect(failed.reason).toBe('commit-failed');
      expect(failed.error).toBe('Store rejected the write.');
    }
    expect(h.controller.getDraft(key)!.error).toBe('Store rejected the write.');
    expect(h.controller.getDrafts()).toHaveLength(1);
    fail = false;
    const retried = h.controller.confirm(key);
    expect(retried.ok).toBe(true);
    if (retried.ok) expect(retried.rowKey).toBe('row:retry');
    h.controller.dispose();
  });

  it('notifies subscribers, exposes labels and cancels on dispose', () => {
    const h = setup({ draftLabel: (values, index) => values.name?.trim() || `Custom draft ${index + 1}` });
    const events = vi.fn();
    const unsubscribe = h.controller.subscribe(events);
    const key = h.controller.createDraft()!;
    expect(events).toHaveBeenCalledTimes(1);
    expect(h.controller.getDraft(key)!.label).toBe('Custom draft 1');
    h.controller.stageEdit(key, 'name', 'Named Draft');
    expect(h.controller.getDraft(key)!.label).toBe('Named Draft');
    expect(events.mock.calls.length).toBeGreaterThanOrEqual(2);
    unsubscribe();
    h.controller.dispose();
    expect(h.controller.getDrafts()).toHaveLength(0);
    expect(h.controller.createDraft()).toBeNull();
  });
});
