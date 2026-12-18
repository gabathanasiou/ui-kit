import { describe, expect, it, vi } from 'vitest';
import {
  buildEditCommitBatch,
  commitEditOperation,
  createEditSession,
  editCellKey,
  normalizeEditOperation,
  planEditOperation,
  type EditCommitBatch,
  type EditHost,
  type EditPlan,
  type EditSnapshot,
} from '../glide/editTransactions';

interface Row {
  id: string;
  name: unknown;
  qty: unknown;
  note: unknown;
  actions?: unknown;
}

interface Store {
  revision: string;
  rows: Row[];
  locked?: boolean;
  denied?: Set<string>;
  failCommit?: boolean;
}

const COLUMNS = [
  { key: 'name' },
  { key: 'qty' },
  { key: 'note' },
  { key: 'actions', editable: false },
];

function makeStore(rows?: Partial<Row>[], extra: Partial<Store> = {}): Store {
  const base: Row[] = [
    { id: 'r1', name: 'Camera', qty: '10', note: 'a' },
    { id: 'r2', name: 'Lens', qty: '20', note: 'b' },
    { id: 'r3', name: 'Light', qty: '30', note: 'c' },
  ];
  return {
    revision: 'rev-1',
    rows: base.map((row, i) => ({ ...row, ...(rows?.[i] ?? {}) })),
    ...extra,
  };
}

function snapshotOf(store: Store): EditSnapshot {
  return {
    revision: store.revision,
    rowKeys: store.rows.map(row => row.id),
    columns: COLUMNS,
    locked: store.locked,
    readValue(rowKey, colKey) {
      const row = store.rows.find(item => item.id === rowKey);
      if (!row) return undefined;
      return (row as unknown as Record<string, unknown>)[colKey];
    },
  };
}

function commitToStore(store: Store) {
  const history: Row[][] = [];
  const commit = vi.fn((batch: EditCommitBatch) => {
    if (store.failCommit) throw new Error('offline');
    history.push(store.rows.map(row => ({ ...row })));
    for (const entry of batch.entries) {
      const row = store.rows.find(item => item.id === entry.rowKey);
      if (!row) throw new Error(`missing row ${entry.rowKey}`);
      (row as unknown as Record<string, unknown>)[entry.colKey] = entry.value;
    }
    store.revision = `${store.revision}-next`;
  });
  return { commit, history };
}

const parseQty = (raw: string) => {
  if (!/^\d+(?:\.\d+)?$/.test(raw.trim())) return { ok: false as const, error: 'Enter a number', code: 'number' };
  return { ok: true as const, value: Number(raw) };
};

type HostOverrides = Partial<EditHost> & { commit?: (batch: EditCommitBatch) => void };

function hostFor(store: Store, overrides: HostOverrides = {}) {
  const { commit: storeCommit } = commitToStore(store);
  const defaultPreview = vi.fn((plan: EditPlan) => ({ count: plan.validTargets.length }));
  return {
    canEdit(ref: { rowKey: string; colKey: string }) {
      return !store.denied?.has(editCellKey(ref));
    },
    parse(raw: string, target: { colKey: string }) {
      return target.colKey === 'qty' ? parseQty(raw) : { ok: true as const, value: raw };
    },
    preview: defaultPreview,
    ...overrides,
    commit: overrides.commit ?? storeCommit,
  };
}

describe('normalizeEditOperation (RM-466)', () => {
  it('normalizes every operation kind with provenance and stable keys', () => {
    const snap = snapshotOf(makeStore());
    expect(normalizeEditOperation({ kind: 'edit', rowKey: 'r2', colKey: 'qty', rawValue: '25' }, snap))
      .toEqual([{ rowKey: 'r2', colKey: 'qty', rawValue: '25', provenance: 'edit' }]);
    expect(normalizeEditOperation({ kind: 'clear', cells: [{ rowKey: 'r1', colKey: 'note' }] }, snap))
      .toEqual([{ rowKey: 'r1', colKey: 'note', rawValue: '', provenance: 'clear' }]);
    expect(normalizeEditOperation({ kind: 'cut', cells: [{ rowKey: 'r1', colKey: 'name' }] }, snap))
      .toEqual([{ rowKey: 'r1', colKey: 'name', rawValue: '', provenance: 'cut' }]);
    expect(normalizeEditOperation({
      kind: 'fill',
      cells: [{ rowKey: 'r1', colKey: 'note' }, { rowKey: 'r2', colKey: 'note' }],
      rawValue: 'x',
    }, snap)).toEqual([
      { rowKey: 'r1', colKey: 'note', rawValue: 'x', provenance: 'fill' },
      { rowKey: 'r2', colKey: 'note', rawValue: 'x', provenance: 'fill' },
    ]);
    expect(normalizeEditOperation({
      kind: 'relative',
      entries: [{ rowKey: 'r2', colKey: 'qty', rawValue: '*2' }],
    }, snap)).toEqual([{ rowKey: 'r2', colKey: 'qty', rawValue: '*2', provenance: 'relative' }]);
  });

  it('tiles a terminal paste over the target selection and crops past the grid', () => {
    const snap = snapshotOf(makeStore());
    const proposals = normalizeEditOperation({
      kind: 'paste',
      start: { rowKey: 'r2', colKey: 'name' },
      values: [['A', 'B'], ['C', 'D']],
      rows: 3,
      cols: 4,
    }, snap);
    // Row r4 does not exist; columns past `actions` do not exist; the 2x2
    // block tiles over the 3x4 target (rows wrap, columns wrap).
    expect(proposals.map(p => `${p.rowKey}:${p.colKey}=${p.rawValue}`)).toEqual([
      'r2:name=A',
      'r2:qty=B',
      'r2:note=A',
      'r2:actions=B',
      'r3:name=C',
      'r3:qty=D',
      'r3:note=C',
      'r3:actions=D',
    ]);
    // Duplicate targets collapse to the last proposal.
    expect(normalizeEditOperation({
      kind: 'fill',
      cells: [{ rowKey: 'r1', colKey: 'note' }, { rowKey: 'r1', colKey: 'note' }],
      rawValue: 'z',
    }, snap)).toHaveLength(1);
    // Missing start row/column → no proposals.
    expect(normalizeEditOperation({
      kind: 'paste',
      start: { rowKey: 'gone', colKey: 'name' },
      values: [['x']],
    }, snap)).toEqual([]);
  });
});

describe('planEditOperation (RM-466)', () => {
  it('plans a mixed valid/invalid paste and separates protected targets from invalid values', () => {
    const store = makeStore(undefined, { denied: new Set([editCellKey({ rowKey: 'r2', colKey: 'note' })]) });
    const snap = snapshotOf(store);
    const host = hostFor(store);
    const plan = planEditOperation({
      kind: 'paste',
      start: { rowKey: 'r1', colKey: 'name' },
      values: [['Good', '12', 'note', 'act'], ['Bad', 'nope', 'hidden', 'act'], ['More', '7', 'tail', 'act']],
      rows: 3,
      cols: 4,
    }, snap, host);

    expect(plan.ok).toBe(false);
    expect(plan.protectedTargets.map(t => `${t.rowKey}:${t.colKey}:${t.code}`)).toEqual([
      'r1:actions:column-readonly',
      'r2:note:protected',
      'r2:actions:column-readonly',
      'r3:actions:column-readonly',
    ]);
    expect(plan.invalidTargets).toHaveLength(1);
    expect(plan.invalidTargets[0]).toMatchObject({
      rowKey: 'r2', colKey: 'qty', rawValue: 'nope', status: 'invalid', code: 'number', message: 'Enter a number',
    });
    expect(plan.diagnostics).toEqual([
      { rowKey: 'r2', colKey: 'qty', code: 'number', message: 'Enter a number', rawValue: 'nope' },
    ]);
    expect(plan.validTargets.map(t => `${t.rowKey}:${t.colKey}=${String(t.value)}`)).toEqual([
      'r1:name=Good',
      'r1:qty=12',
      'r1:note=note',
      'r2:name=Bad',
      'r3:name=More',
      'r3:qty=7',
      'r3:note=tail',
    ]);
    expect(host.preview).toHaveBeenCalledTimes(1);
    expect(plan.preview).toEqual({ count: 7 });
  });

  it('marks a locked version protected and reports targeted + batch validation failures', () => {
    const store = makeStore();
    const locked = snapshotOf({ ...store, locked: true });
    const lockedPlan = planEditOperation({ kind: 'edit', rowKey: 'r1', colKey: 'name', rawValue: 'X' }, locked, hostFor(store));
    expect(lockedPlan.ok).toBe(false);
    expect(lockedPlan.protectedTargets[0]).toMatchObject({ code: 'version-locked', status: 'protected' });

    const dupHost = hostFor(store, {
      validateBatch(entries) {
        const dup = entries.filter(entry => entry.value === 'Dup');
        if (dup.length > 1) {
          return {
            ok: false,
            issues: [{ rowKey: dup[1].rowKey, colKey: dup[1].colKey, code: 'duplicate', message: 'Name already used' }],
          };
        }
        return { ok: true };
      },
    });
    const targeted = planEditOperation({
      kind: 'paste',
      start: { rowKey: 'r1', colKey: 'name' },
      values: [['Dup'], ['Dup']],
    }, snapshotOf(store), dupHost);
    expect(targeted.ok).toBe(false);
    expect(targeted.invalidTargets).toHaveLength(1);
    expect(targeted.validTargets).toHaveLength(1);
    expect(targeted.diagnostics[0]).toMatchObject({ rowKey: 'r2', colKey: 'name', code: 'duplicate' });

    const batchHost = hostFor(store, {
      validateBatch: () => ({ ok: false, message: 'Whole batch rejected' }),
    });
    const batch = planEditOperation({
      kind: 'fill',
      cells: [{ rowKey: 'r1', colKey: 'note' }, { rowKey: 'r2', colKey: 'note' }],
      rawValue: 'x',
    }, snapshotOf(store), batchHost);
    expect(batch.ok).toBe(false);
    expect(batch.batchError).toBe('Whole batch rejected');
    expect(batch.invalidTargets).toHaveLength(0);
    expect(batchHost.preview).not.toHaveBeenCalled();
  });

  it('commits an ordinary blur edit once and refuses invalid/protected edits without writes', () => {
    const store = makeStore();
    const { commit, history } = commitToStore(store);
    const host = hostFor(store);
    const ok = commitEditOperation(
      { kind: 'edit', rowKey: 'r2', colKey: 'qty', rawValue: '25' },
      snapshotOf(store),
      { ...host, commit },
    );
    expect(ok.committed).toBe(true);
    expect(store.rows[1].qty).toBe(25);
    expect(history).toHaveLength(1);

    const before = store.rows[1].qty;
    const bad = commitEditOperation(
      { kind: 'edit', rowKey: 'r2', colKey: 'qty', rawValue: 'abc' },
      snapshotOf(store),
      { ...host, commit },
    );
    expect(bad.committed).toBe(false);
    expect(bad.error).toBe('Enter a number');
    expect(store.rows[1].qty).toBe(before);
    expect(history).toHaveLength(1);

    const protectedEdit = commitEditOperation(
      { kind: 'edit', rowKey: 'r1', colKey: 'actions', rawValue: 'x' },
      snapshotOf(store),
      { ...host, commit },
    );
    expect(protectedEdit.committed).toBe(false);
    expect(protectedEdit.plan.protectedTargets).toHaveLength(1);
    expect(history).toHaveLength(1);
  });

  it('builds one payload for the whole operation so one undo restores everything', () => {
    const store = makeStore();
    const { commit, history } = commitToStore(store);
    const plan = planEditOperation({
      kind: 'paste',
      start: { rowKey: 'r1', colKey: 'qty' },
      values: [['11', 'n1'], ['22', 'n2']],
    }, snapshotOf(store), hostFor(store));
    expect(plan.ok).toBe(true);
    const batch = buildEditCommitBatch(plan);
    expect(batch.entries).toHaveLength(4);
    commit(batch);
    expect(store.rows.map(r => `${String(r.qty)}/${String(r.note)}`)).toEqual(['11/n1', '22/n2', '30/c']);
    // One undo entry restores all four cells.
    store.rows = history[0].map(row => ({ ...row }));
    expect(store.rows.map(r => `${String(r.qty)}/${String(r.note)}`)).toEqual(['10/a', '20/b', '30/c']);
  });
});

describe('createEditSession (RM-466)', () => {
  it('stages proposals across cells locally, reports dirty keys, and commits once on confirm', () => {
    const store = makeStore();
    const { commit, history } = commitToStore(store);
    const dirty = vi.fn();
    const host = hostFor(store);
    const session = createEditSession(snapshotOf(store), { ...host, commit, onDirtyChange: dirty });
    const states: string[] = [];
    session.subscribe(() => states.push(session.getState().status));

    const p1 = session.stage({ kind: 'edit', rowKey: 'r1', colKey: 'qty', rawValue: '11' });
    expect(p1.ok).toBe(true);
    expect(store.rows[0].qty).toBe('10'); // no project write yet
    expect(history).toHaveLength(0);
    expect(dirty).toHaveBeenLastCalledWith(['r1\u0000qty']);

    const p2 = session.stage({ kind: 'edit', rowKey: 'r2', colKey: 'name', rawValue: 'Prime Lens' });
    expect(p2.validTargets.map(t => `${t.rowKey}:${t.colKey}`)).toEqual(['r1:qty', 'r2:name']);
    expect(dirty).toHaveBeenLastCalledWith(['r1\u0000qty', 'r2\u0000name']);
    expect(store.rows[1].name).toBe('Lens');

    const result = session.confirm(snapshotOf(store));
    expect(result.ok).toBe(true);
    expect(commit).toHaveBeenCalledTimes(1);
    expect(store.rows[0].qty).toBe(11);
    expect(store.rows[1].name).toBe('Prime Lens');
    expect(history).toHaveLength(1); // one undo entry for the whole draft
    expect(dirty).toHaveBeenLastCalledWith([]);
    expect(session.getState().status).toBe('committed');
    expect(states).toContain('committed');

    // Duplicate confirmation is refused and never writes twice.
    expect(session.confirm(snapshotOf(store))).toMatchObject({ ok: false, reason: 'duplicate' });
    expect(commit).toHaveBeenCalledTimes(1);
    expect(() => session.stage({ kind: 'edit', rowKey: 'r3', colKey: 'note', rawValue: 'x' })).toThrow();
  });

  it('fails closed without a fresh snapshot and keeps conflicts until a fresh recheck or refresh', () => {
    const store = makeStore();
    const { commit } = commitToStore(store);
    const session = createEditSession(snapshotOf(store), { ...hostFor(store), commit });
    session.stage({ kind: 'edit', rowKey: 'r1', colKey: 'note', rawValue: 'local' });

    // No freshSnapshot argument and no getSnapshot option: never reuse the
    // staged snapshot or write. The status becomes stale with a conflict.
    const unavailable = session.confirm();
    expect(unavailable).toMatchObject({ ok: false, reason: 'conflict', conflict: { kind: 'unavailable' } });
    expect(commit).not.toHaveBeenCalled();
    expect(session.getState().status).toBe('stale');
    expect(store.rows[0].note).toBe('a');

    // A fresh snapshot locks the version; retrying without freshness must not
    // bypass the lock and must keep the existing conflict visible.
    store.locked = true;
    const locked = session.confirm(snapshotOf(store));
    expect(locked).toMatchObject({ ok: false, reason: 'conflict', conflict: { kind: 'locked', actualRevision: 'rev-1' } });
    expect(commit).not.toHaveBeenCalled();
    expect(session.confirm()).toMatchObject({ ok: false, reason: 'conflict', conflict: { kind: 'locked' } });
    expect(commit).not.toHaveBeenCalled();

    // Unlocked but changed baseline: still refuses without writing.
    store.locked = false;
    store.rows[0].note = 'peer';
    store.revision = 'rev-2';
    const baseline = session.confirm(snapshotOf(store));
    expect(baseline).toMatchObject({ ok: false, reason: 'conflict', conflict: { kind: 'baseline' } });
    expect(commit).not.toHaveBeenCalled();

    // Explicit refresh re-baselines the same raw draft, but confirmation still
    // requires fresh state: no silent fallback to the original snapshot.
    session.refresh(snapshotOf(store));
    expect(session.getState().status).toBe('editing');
    expect(session.confirm()).toMatchObject({ ok: false, reason: 'conflict', conflict: { kind: 'unavailable' } });
    expect(commit).not.toHaveBeenCalled();

    // One valid fresh confirm commits once and clears dirty state.
    expect(session.confirm(snapshotOf(store)).ok).toBe(true);
    expect(commit).toHaveBeenCalledTimes(1);
    expect(store.rows[0].note).toBe('local');

    // getSnapshot() supplies the same freshness guarantee; a throwing reader
    // fails closed without writing.
    const store2 = makeStore();
    const commit2 = vi.fn();
    let failSnapshot = false;
    const session2 = createEditSession(snapshotOf(store2), {
      ...hostFor(store2),
      commit: commit2,
      getSnapshot() {
        if (failSnapshot) throw new Error('gone');
        return snapshotOf(store2);
      },
    });
    session2.stage({ kind: 'edit', rowKey: 'r1', colKey: 'qty', rawValue: '12' });
    failSnapshot = true;
    const failed = session2.confirm();
    expect(failed).toMatchObject({ ok: false, reason: 'conflict', conflict: { kind: 'unavailable' } });
    expect(commit2).not.toHaveBeenCalled();
    failSnapshot = false;
    expect(session2.confirm().ok).toBe(true);
    expect(commit2).toHaveBeenCalledTimes(1);
    expect(session2.getState().status).toBe('committed');
  });

  it('prevents re-entrant confirmation while the host commit is running', () => {
    const store = makeStore();
    const { commit } = commitToStore(store);
    let inner: ReturnType<ReturnType<typeof createEditSession>['confirm']> | null = null;
    const host = hostFor(store);
    const session = createEditSession(snapshotOf(store), {
      ...host,
      commit(batch) {
        inner = session.confirm(snapshotOf(store));
        commit(batch);
      },
    });
    session.stage({ kind: 'edit', rowKey: 'r1', colKey: 'qty', rawValue: '5' });
    const result = session.confirm(snapshotOf(store));
    expect(result.ok).toBe(true);
    expect(inner).toMatchObject({ ok: false, reason: 'busy' });
    expect(store.rows[0].qty).toBe(5);
  });

  it('keeps raw invalid input, refuses confirm, and can fix/remove it before confirming', () => {
    const store = makeStore();
    const { commit } = commitToStore(store);
    const session = createEditSession(snapshotOf(store), { ...hostFor(store), commit });
    session.stage({ kind: 'edit', rowKey: 'r1', colKey: 'qty', rawValue: 'bad' });
    const state = session.getState();
    expect(state.plan.ok).toBe(false);
    expect(state.plan.invalidTargets[0]).toMatchObject({ rawValue: 'bad', code: 'number' });
    expect(session.confirm(snapshotOf(store))).toMatchObject({ ok: false, reason: 'invalid' });
    expect(commit).not.toHaveBeenCalled();

    // Fix by staging a valid value at the same cell.
    session.stage({ kind: 'edit', rowKey: 'r1', colKey: 'qty', rawValue: '15' });
    expect(session.confirm(snapshotOf(store)).ok).toBe(true);
    expect(store.rows[0].qty).toBe(15);

    // Remove drops one proposal locally and clears dirty state.
    const dirty = vi.fn();
    const s2 = createEditSession(snapshotOf(store), { ...hostFor(store), commit: vi.fn(), onDirtyChange: dirty });
    s2.stage({ kind: 'edit', rowKey: 'r1', colKey: 'note', rawValue: 'x' });
    expect(dirty).toHaveBeenLastCalledWith(['r1\u0000note']);
    expect(s2.remove({ rowKey: 'r1', colKey: 'note' })).toBe(true);
    expect(s2.getState().plan.targets).toHaveLength(0);
    expect(s2.getState().dirtyKeys).toHaveLength(0);
    expect(dirty).toHaveBeenLastCalledWith([]);
  });

  it('detects permission loss and version lock mid-edit, keeps the draft, and refreshes', () => {
    const store = makeStore();
    const { commit } = commitToStore(store);
    const session = createEditSession(snapshotOf(store), { ...hostFor(store), commit });
    session.stage({ kind: 'edit', rowKey: 'r2', colKey: 'qty', rawValue: '22' });

    // Permission lost before confirm.
    store.denied = new Set([editCellKey({ rowKey: 'r2', colKey: 'qty' })]);
    const denied = session.confirm(snapshotOf(store));
    expect(denied).toMatchObject({ ok: false, reason: 'conflict' });
    if (!denied.ok) expect(denied.conflict?.kind).toBe('permission');
    expect(commit).not.toHaveBeenCalled();
    expect(session.getState().status).toBe('stale');
    expect(session.getState().plan.targets[0].rawValue).toBe('22');

    // Permission restored → confirm succeeds with the draft intact.
    store.denied = undefined;
    expect(session.confirm(snapshotOf(store)).ok).toBe(true);
    expect(store.rows[1].qty).toBe(22);

    // Whole version locked → conflict locked, no write.
    const store2 = makeStore();
    const { commit: commit2 } = commitToStore(store2);
    const s2 = createEditSession(snapshotOf(store2), { ...hostFor(store2), commit: commit2 });
    s2.stage({ kind: 'edit', rowKey: 'r1', colKey: 'note', rawValue: 'x' });
    store2.locked = true;
    const locked = s2.confirm(snapshotOf(store2));
    expect(locked).toMatchObject({ ok: false, reason: 'conflict' });
    if (!locked.ok) expect(locked.conflict?.kind).toBe('locked');
    expect(commit2).not.toHaveBeenCalled();
  });

  it('reports peer changes as conflicts, refreshes baselines, and applies by stable keys after row reorder', () => {
    const store = makeStore();
    const { commit } = commitToStore(store);
    const session = createEditSession(snapshotOf(store), { ...hostFor(store), commit });
    session.stage({ kind: 'edit', rowKey: 'r2', colKey: 'note', rawValue: 'edited' });

    // Peer changes the same cell + revision changes.
    store.rows[1].note = 'peer';
    store.revision = 'rev-2';
    const stale = session.confirm(snapshotOf(store));
    expect(stale).toMatchObject({ ok: false, reason: 'conflict' });
    if (!stale.ok) expect(stale.conflict?.kind).toBe('baseline');
    expect(commit).not.toHaveBeenCalled();

    // Refresh re-baselines the same raw draft against the fresh snapshot.
    const refreshed = session.refresh(snapshotOf(store));
    expect(refreshed.ok).toBe(true);
    expect(session.getState().status).toBe('editing');
    expect(session.getState().plan.validTargets[0].baseline).toBe('peer');
    expect(session.getState().plan.targets[0].rawValue).toBe('edited');

    // Rows reorder without touching this cell; a revision-only mismatch asks
    // for review, then the refreshed draft applies by stable KEY not index.
    store.rows = [store.rows[2], store.rows[1], store.rows[0]];
    store.revision = 'rev-3';
    const reorderConflict = session.confirm(snapshotOf(store));
    expect(reorderConflict.ok).toBe(false);
    if (!reorderConflict.ok) expect(reorderConflict.conflict?.kind).toBe('revision');
    session.refresh(snapshotOf(store));
    const reordered = session.confirm(snapshotOf(store));
    expect(reordered.ok).toBe(true);
    expect(store.rows.find(row => row.id === 'r2')?.note).toBe('edited');
    expect(store.rows.find(row => row.id === 'r1')?.note).toBe('a');

    // Missing target row produces a missing-target conflict.
    const store3 = makeStore();
    const s3 = createEditSession(snapshotOf(store3), { ...hostFor(store3), commit: vi.fn() });
    s3.stage({ kind: 'edit', rowKey: 'r3', colKey: 'note', rawValue: 'x' });
    store3.rows = store3.rows.filter(row => row.id !== 'r3');
    const missing = s3.confirm(snapshotOf(store3));
    expect(missing.ok).toBe(false);
    if (!missing.ok) expect(missing.conflict?.kind).toBe('missing-target');
  });

  it('freezes baselines at staging time and survives commit failures without losing the draft', () => {
    const store = makeStore();
    const { commit } = commitToStore(store);
    const session = createEditSession(snapshotOf(store), { ...hostFor(store), commit });
    session.stage({ kind: 'edit', rowKey: 'r1', colKey: 'note', rawValue: 'local' });
    // Host store mutates behind the session's back without a new revision.
    store.rows[0].note = 'silent';
    expect(session.getState().plan.validTargets[0].baseline).toBe('a');
    const conflict = session.confirm(snapshotOf(store));
    expect(conflict.ok).toBe(false);
    if (!conflict.ok) expect(conflict.conflict?.kind).toBe('baseline');
    session.refresh(snapshotOf(store));
    // Failing commit keeps draft + dirty state for retry.
    store.failCommit = true;
    const failed = session.confirm(snapshotOf(store));
    expect(failed).toMatchObject({ ok: false, reason: 'commit-failed', error: 'offline' });
    expect(session.getState().status).toBe('editing');
    expect(session.getState().plan.targets[0].rawValue).toBe('local');
    store.failCommit = false;
    expect(session.confirm(snapshotOf(store)).ok).toBe(true);
    expect(store.rows[0].note).toBe('local');
  });

  it('cancel removes proposals only and clears dirty registration', () => {
    const store = makeStore();
    const commit = vi.fn();
    const dirty = vi.fn();
    const session = createEditSession(snapshotOf(store), { ...hostFor(store), commit, onDirtyChange: dirty });
    session.stage({ kind: 'edit', rowKey: 'r1', colKey: 'qty', rawValue: '99' });
    expect(session.getState().dirtyKeys).toHaveLength(1);
    session.cancel();
    expect(session.getState().status).toBe('cancelled');
    expect(session.getState().plan.targets).toHaveLength(0);
    expect(session.getState().dirtyKeys).toHaveLength(0);
    expect(dirty).toHaveBeenLastCalledWith([]);
    expect(commit).not.toHaveBeenCalled();
    expect(store.rows[0].qty).toBe('10');
    expect(session.confirm(snapshotOf(store))).toMatchObject({ ok: false, reason: 'cancelled' });
  });

  it('validates staged cells as one batch across origins', () => {
    const store = makeStore();
    const session = createEditSession(snapshotOf(store), {
      ...hostFor(store),
      commit: vi.fn(),
      validateBatch(entries) {
        const names = entries.filter(entry => entry.colKey === 'name');
        const seen = new Set<string>();
        for (const entry of names) {
          const value = String(entry.value);
          if (seen.has(value)) {
            return {
              ok: false,
              issues: [{ rowKey: entry.rowKey, colKey: entry.colKey, code: 'duplicate', message: `${value} is already used` }],
            };
          }
          seen.add(value);
        }
        return { ok: true };
      },
    });
    session.stage({ kind: 'edit', rowKey: 'r1', colKey: 'name', rawValue: 'Same' });
    expect(session.getState().plan.ok).toBe(true);
    session.stage({ kind: 'edit', rowKey: 'r2', colKey: 'name', rawValue: 'Same' });
    expect(session.getState().plan.ok).toBe(false);
    expect(session.getState().plan.invalidTargets[0]).toMatchObject({ rowKey: 'r2', code: 'duplicate' });
    expect(session.confirm(snapshotOf(store))).toMatchObject({ ok: false, reason: 'invalid' });
  });
});
