import {
  createEditSession,
  type EditAccess,
  type EditCellRef,
  type EditConfirmResult,
  type EditConflict,
  type EditParsedTarget,
  type EditPlan,
  type EditSession,
  type EditSnapshot,
  type EditValidationResult,
} from './editTransactions';
import {
  composePendingDraftRows,
  hashRevision,
  normalizePendingDraftValidation,
  type PendingDraftDisplayRows,
  type PendingDraftRowColumn,
  type PendingDraftRowCommit,
  type PendingDraftRowContext,
  type PendingDraftRowState,
  type PendingDraftRowValidation,
  type PendingDraftRowValidationResult,
  type PendingDraftRowValues,
  type PendingDraftRowsOptions,
  type PendingDraftConfirmed,
  type PendingDraftConfirmResult,
  type PendingDraftFailed,
} from './pendingDraftRowModel';

export * from './pendingDraftRowModel';

/**
 * Pending draft rows (roadmap 467) — a reusable, opt-in headless controller
 * built on the kit's explicit edit sessions (`createEditSession`, RM-466).
 *
 * A draft row is a local-only temporary row: its edits stage inside one edit
 * session, validation runs against the host's current real rows, and nothing
 * reaches the host store until `confirm` rechecks a fresh snapshot and calls
 * the host commit once. Each host keeps its own entities, validation and undo;
 * this module owns temporary keys, placement, dirty tracking, discard,
 * conflict/lock handling, validation summaries and created-key mapping.
 */

interface DraftRecord<TValue> {
  key: string;
  sequence: number;
  baselineValues: PendingDraftRowValues;
  currentValues: PendingDraftRowValues;
  insertAfterKey: string | null;
  touched: Set<string>;
  attempted: boolean;
  session: EditSession;
  createdKey: string | null;
  committedValue?: TValue;
  committedValues?: PendingDraftRowValues;
  committedBatch?: Extract<EditConfirmResult, { ok: true }>['batch'];
}

export interface PendingDraftRowsController<TValue = PendingDraftRowValues> {
  readonly columns: readonly PendingDraftRowColumn[];
  createDraft: (options?: { insertAfterKey?: string | null }) => string | null;
  stageEdit: (draftKey: string, colKey: string, rawValue: string) => EditPlan | null;
  stageEdits: (
    draftKey: string,
    edits: readonly { colKey: string; rawValue: string }[],
    provenance?: 'edit' | 'paste' | 'fill' | 'relative',
  ) => EditPlan | null;
  removeEdit: (draftKey: string, colKey: string) => boolean;
  confirm: (draftKey: string) => PendingDraftConfirmResult<TValue>;
  refresh: (draftKey: string) => EditPlan | null;
  discard: (draftKey: string) => boolean;
  discardAll: () => void;
  getDrafts: () => PendingDraftRowState<TValue>[];
  getDraft: (draftKey: string) => PendingDraftRowState<TValue> | null;
  /** Real host rows + local drafts as display rows (insert-after aware). */
  getDisplayRows: (rows?: readonly Record<string, string>[]) => PendingDraftDisplayRows;
  hasDirtyDrafts: () => boolean;
  getDirtyKeys: () => string[];
  /** New real row key returned by the host commit, mapped from the draft key. */
  getCreatedKey: (draftKey: string) => string | null;
  isDraftKey: (key: string) => boolean;
  subscribe: (listener: () => void) => () => void;
  dispose: () => void;
}

/**
 * Create a pending-draft-rows controller. Existing host rows are read live via
 * `getRows`; drafts stay local until a fresh confirm passes, then `commit` is
 * called once with the validated values and its returned real key is mapped
 * back to the draft key.
 */
export function createPendingDraftRows<TValue = PendingDraftRowValues>(
  options: PendingDraftRowsOptions<TValue>,
): PendingDraftRowsController<TValue> {
  const columns = options.columns.map(column => ({ ...column }));
  const columnMap = new Map(columns.map(column => [column.key, column]));
  const drafts = new Map<string, DraftRecord<TValue>>();
  const createdKeys = new Map<string, string | null>();
  const committedByDraft = new Map<string, { value: TValue; values: PendingDraftRowValues; batch: Extract<EditConfirmResult, { ok: true }>['batch'] }>();
  const listeners = new Set<() => void>();
  const dirtyByDraft = new Map<string, readonly string[]>();
  let sequence = 0;
  let disposed = false;

  const rowKeyFor = (row: Record<string, string>, index: number) => options.getRowKey?.(row, index) ?? row.key ?? String(index);

  const readContext = (): PendingDraftRowContext => {
    const rows = options.getRows();
    return {
      rows,
      rowKeys: rows.map((row, index) => rowKeyFor(row, index)),
      columns,
      locked: !!options.isLocked?.(),
    };
  };

  const emit = () => {
    if (disposed) return;
    for (const listener of [...listeners]) listener();
    options.onChange?.();
  };

  const notifyDirty = () => {
    if (!options.onDirtyChange) return;
    const keys: string[] = [];
    for (const list of dirtyByDraft.values()) keys.push(...list);
    options.onDirtyChange(keys);
  };

  const normalizeValidation = (
    values: Readonly<PendingDraftRowValues>,
    context: PendingDraftRowContext,
  ): PendingDraftRowValidationResult<TValue> => {
    if (!options.validate) {
      return { ok: true, errors: {}, messages: [], value: values as unknown as TValue };
    }
    return normalizePendingDraftValidation(options.validate(values, context), values as unknown as TValue);
  };

  const columnAllowed = (
    colKey: string,
    values: Readonly<PendingDraftRowValues>,
    context: PendingDraftRowContext,
  ): boolean => {
    const column = columnMap.get(colKey);
    if (!column || column.editable === false) return false;
    if (!options.cellAccess) return true;
    const access = options.cellAccess({ colKey, values }, context);
    return typeof access === 'boolean' ? access : access.allowed;
  };

  const editableColKeysFor = (values: Readonly<PendingDraftRowValues>, context: PendingDraftRowContext): string[] => (
    columns
      .filter(column => column.editable !== false && columnAllowed(column.key, values, context))
      .map(column => column.key)
  );

  const draftLabel = (values: Readonly<PendingDraftRowValues>, index: number): string => {
    if (options.draftLabel) return options.draftLabel(values, index);
    const first = columns[0]?.key;
    const typed = first ? String(values[first] ?? '').trim() : '';
    return typed || `Draft ${index + 1}`;
  };

  const buildSnapshot = (record: DraftRecord<TValue>, context = readContext()): EditSnapshot => {
    const realRows = context.rows.map((row, index) => ({
      key: context.rowKeys[index],
      row,
    }));
    const valuesByKey = new Map<string, Record<string, string>>();
    const rowKeys: string[] = [];
    for (const entry of realRows) {
      // A live row that arrives later with the draft's temporary key must not
      // overwrite the draft in the snapshot or duplicate the snapshot row key.
      if (entry.key === record.key) continue;
      valuesByKey.set(entry.key, entry.row);
      rowKeys.push(entry.key);
    }
    valuesByKey.set(record.key, record.baselineValues);
    rowKeys.push(record.key);
    const editColumns = columns.map(column => ({ key: column.key, editable: column.editable !== false }));
    const revision = options.getRevision?.(context, record.key, record.baselineValues) ?? (() => {
      const parts: string[] = [`locked:${context.locked ? '1' : '0'}`];
      for (const column of editColumns) parts.push(`c:${column.key}:${column.editable ? '1' : '0'}`);
      for (const rowKey of rowKeys) {
        parts.push(`r:${rowKey}`);
        const values = valuesByKey.get(rowKey);
        for (const column of editColumns) parts.push(`${values?.[column.key] ?? ''}`);
      }
      return hashRevision(parts);
    })();
    return {
      revision,
      rowKeys,
      columns: editColumns,
      locked: context.locked,
      readValue(rowKey, colKey) {
        return valuesByKey.get(rowKey)?.[colKey];
      },
    };
  };

  const keyCollisionFor = (record: DraftRecord<TValue>, context = readContext()): EditConflict | null => {
    if (!context.rowKeys.includes(record.key)) return null;
    const state = record.session.getState();
    return {
      kind: 'revision',
      message: 'A live row now uses this draft key. Discard this draft and create a new one.',
      targets: state.plan.targets.map(target => ({ rowKey: target.rowKey, colKey: target.colKey })),
      expectedRevision: state.revision,
    };
  };

  const proposedValuesFromTargets = (
    baseline: Readonly<PendingDraftRowValues>,
    targets: readonly EditParsedTarget[],
  ): PendingDraftRowValues => {
    const values: PendingDraftRowValues = { ...baseline };
    for (const target of targets) {
      values[target.colKey] = typeof target.value === 'string' ? target.value : String(target.rawValue ?? '');
    }
    return values;
  };

  const makeRecord = (key: string, seq: number, insertAfterKey: string | null): DraftRecord<TValue> => {
    const baseline = options.createValues?.({ columns }) ?? Object.fromEntries(columns.map(column => [column.key, '']));
    const record: DraftRecord<TValue> = {
      key,
      sequence: seq,
      baselineValues: { ...baseline },
      currentValues: { ...baseline },
      insertAfterKey,
      touched: new Set<string>(),
      attempted: false,
      session: null as unknown as EditSession,
      createdKey: null,
    };
    const session = createEditSession(buildSnapshot(record), {
      getSnapshot: () => buildSnapshot(record),
      canEdit(ref: EditCellRef, snapshot: EditSnapshot): boolean | EditAccess {
        if (ref.rowKey !== record.key) return { allowed: false, code: 'missing-target', message: 'Draft row is no longer present.' };
        if (snapshot.locked) return { allowed: false, code: 'version-locked', message: 'This version is locked.' };
        const column = columnMap.get(ref.colKey);
        if (!column || column.editable === false) return { allowed: false, code: 'column-readonly', message: 'This column is protected.' };
        if (!options.cellAccess) return true;
        const context = readContext();
        const access = options.cellAccess({ colKey: ref.colKey, values: record.currentValues }, context);
        if (typeof access === 'boolean') return access;
        return access;
      },
      validateBatch(targets): EditValidationResult {
        const context = readContext();
        const proposed = proposedValuesFromTargets(record.baselineValues, targets as readonly EditParsedTarget[]);
        const validation = normalizeValidation(proposed, context);
        if (validation.ok) return { ok: true };
        const issues = Object.entries(validation.errors).map(([colKey, message]) => ({
          rowKey: record.key,
          colKey,
          code: 'pending-draft-invalid',
          message,
        }));
        return {
          ok: false,
          message: validation.messages[0],
          ...(issues.length > 0 ? { issues } : {}),
        };
      },
      commit(batch) {
        const finalValues: PendingDraftRowValues = { ...record.baselineValues };
        for (const entry of batch.entries) {
          if (entry.rowKey !== record.key) continue;
          const raw = entry.rawValue;
          finalValues[entry.colKey] = typeof raw === 'string' ? raw : String(raw ?? '');
        }
        const context = readContext();
        const validation = normalizeValidation(finalValues, context);
        if (!validation.ok || validation.value === undefined) {
          throw new Error(validation.messages[0] || 'Enter the draft row details.');
        }
        const returned = options.commit({
          draftKey: record.key,
          values: { ...finalValues },
          value: validation.value,
          insertAfterKey: record.insertAfterKey,
        });
        record.createdKey = typeof returned === 'string' ? returned : null;
        record.committedValue = validation.value;
        record.committedValues = { ...finalValues };
        record.committedBatch = batch;
        createdKeys.set(record.key, record.createdKey);
        committedByDraft.set(record.key, {
          value: validation.value,
          values: { ...finalValues },
          batch,
        });
      },
      onDirtyChange(keys) {
        dirtyByDraft.set(record.key, keys);
        notifyDirty();
        emit();
      },
    });
    record.session = session;
    return record;
  };

  const stateFor = (record: DraftRecord<TValue>, index: number): PendingDraftRowState<TValue> => {
    const context = readContext();
    const values = { ...record.currentValues };
    const validation = normalizeValidation(values, context);
    const sessionState = record.session.getState();
    const visibleErrors: Record<string, string> = {};
    for (const [colKey, message] of Object.entries(validation.errors)) {
      if (record.attempted || record.touched.has(colKey)) visibleErrors[colKey] = message;
    }
    const editableColKeys = editableColKeysFor(values, context);
    const dirty = record.touched.size > 0
      || Object.keys(values).some(colKey => values[colKey] !== record.baselineValues[colKey]);
    return {
      key: record.key,
      values,
      baselineValues: { ...record.baselineValues },
      insertAfterKey: record.insertAfterKey,
      touched: [...record.touched],
      attempted: record.attempted,
      validation,
      visibleErrors,
      conflict: keyCollisionFor(record, context) ?? sessionState.conflict,
      error: sessionState.error,
      status: sessionState.status,
      dirty,
      label: draftLabel(values, index),
      editableColKeys,
      firstEditableColKey: editableColKeys[0] ?? null,
    };
  };

  const recordFor = (draftKey: string): DraftRecord<TValue> | undefined => drafts.get(draftKey);

  const controller: PendingDraftRowsController<TValue> = {
    columns,
    createDraft(createOptions) {
      if (disposed) return null;
      if (readContext().locked) return null;
      if (!options.allowMultiple && drafts.size > 0) return drafts.keys().next().value ?? null;
      sequence += 1;
      const baseKey = options.createDraftKey?.(sequence) ?? `draft:row:${sequence}`;
      const context = readContext();
      const taken = new Set<string>([
        ...context.rowKeys,
        ...drafts.keys(),
        ...createdKeys.keys(),
      ]);
      for (const createdKey of createdKeys.values()) if (createdKey) taken.add(createdKey);
      let key = baseKey;
      let n = 1;
      // Suffix until free: always terminates because the taken key set is
      // finite, even when a custom generator returns a constant key.
      while (taken.has(key)) {
        n += 1;
        key = `${baseKey}:${n}`;
      }
      const record = makeRecord(key, sequence, createOptions?.insertAfterKey ?? null);
      drafts.set(key, record);
      emit();
      return key;
    },
    stageEdit(draftKey, colKey, rawValue) {
      const record = recordFor(draftKey);
      if (!record || !columnMap.has(colKey)) return null;
      const status = record.session.getState().status;
      if (status === 'committed' || status === 'cancelled') return null;
      const context = readContext();
      if (!context.locked && columnAllowed(colKey, record.currentValues, context)) {
        record.currentValues[colKey] = rawValue;
        record.touched.add(colKey);
      }
      const plan = record.session.stage({ kind: 'edit', rowKey: draftKey, colKey, rawValue });
      emit();
      return plan;
    },
    stageEdits(draftKey, edits, provenance = 'paste') {
      const record = recordFor(draftKey);
      if (!record) return null;
      const status = record.session.getState().status;
      if (status === 'committed' || status === 'cancelled') return null;
      const entries: { rowKey: string; colKey: string; rawValue: string }[] = [];
      const context = readContext();
      for (const edit of edits) {
        if (!columnMap.has(edit.colKey)) continue;
        if (!context.locked && columnAllowed(edit.colKey, record.currentValues, context)) {
          record.currentValues[edit.colKey] = edit.rawValue;
          record.touched.add(edit.colKey);
        }
        entries.push({ rowKey: draftKey, colKey: edit.colKey, rawValue: edit.rawValue });
      }
      if (entries.length === 0) return record.session.getState().plan;
      const firstRaw = entries[0]?.rawValue ?? '';
      const sameRaw = entries.every(entry => entry.rawValue === firstRaw);
      const op = provenance === 'fill' && sameRaw
        ? { kind: 'fill' as const, cells: entries.map(entry => ({ rowKey: entry.rowKey, colKey: entry.colKey })), rawValue: firstRaw }
        : { kind: 'relative' as const, entries };
      const plan = record.session.stage(op);
      emit();
      return plan;
    },
    removeEdit(draftKey, colKey) {
      const record = recordFor(draftKey);
      if (!record) return false;
      const removed = record.session.remove({ rowKey: draftKey, colKey });
      if (!removed) return false;
      if (Object.prototype.hasOwnProperty.call(record.baselineValues, colKey)) {
        record.currentValues[colKey] = record.baselineValues[colKey];
      } else {
        delete record.currentValues[colKey];
      }
      record.touched.delete(colKey);
      emit();
      return true;
    },
    confirm(draftKey): PendingDraftConfirmResult<TValue> {
      const record = recordFor(draftKey);
      if (!record) {
        return {
          ok: false,
          draftKey,
          reason: 'missing-draft',
          plan: { kind: 'edit', revision: '', targets: [], validTargets: [], invalidTargets: [], protectedTargets: [], diagnostics: [], batchError: null, ok: false },
        };
      }
      const context = readContext();
      const collision = keyCollisionFor(record, context);
      if (collision) {
        record.attempted = true;
        const state = record.session.getState();
        emit();
        return {
          ok: false,
          draftKey,
          reason: 'conflict',
          plan: state.plan,
          conflict: collision,
        };
      }
      const result = record.session.confirm(buildSnapshot(record, context));
      if (!result.ok) {
        record.attempted = true;
        emit();
        const failed = result as {
          reason: string;
          conflict?: EditConflict;
          error?: string;
          plan: EditPlan;
        };
        return {
          ok: false,
          draftKey,
          reason: failed.reason,
          plan: failed.plan,
          ...(failed.conflict ? { conflict: failed.conflict } : {}),
          ...(failed.error ? { error: failed.error } : {}),
        };
      }
      const committed = committedByDraft.get(draftKey);
      const rowKey = record.createdKey;
      drafts.delete(draftKey);
      dirtyByDraft.delete(draftKey);
      notifyDirty();
      emit();
      return {
        ok: true,
        draftKey,
        rowKey,
        value: committed?.value ?? (undefined as unknown as TValue),
        values: committed?.values ?? { ...record.currentValues },
        batch: committed?.batch ?? result.batch,
        plan: result.plan,
      };
    },
    refresh(draftKey) {
      const record = recordFor(draftKey);
      if (!record) return null;
      const plan = record.session.refresh(buildSnapshot(record));
      record.attempted = false;
      emit();
      return plan;
    },
    discard(draftKey) {
      const record = recordFor(draftKey);
      if (!record) return false;
      record.session.cancel();
      drafts.delete(draftKey);
      dirtyByDraft.delete(draftKey);
      notifyDirty();
      emit();
      return true;
    },
    discardAll() {
      for (const record of drafts.values()) record.session.cancel();
      drafts.clear();
      dirtyByDraft.clear();
      notifyDirty();
      emit();
    },
    getDrafts() {
      return [...drafts.values()].map((record, index) => stateFor(record, index));
    },
    getDraft(draftKey) {
      const record = recordFor(draftKey);
      if (!record) return null;
      const index = [...drafts.keys()].indexOf(draftKey);
      return stateFor(record, index);
    },
    getDisplayRows(rows) {
      const currentRows = rows ?? options.getRows();
      return composePendingDraftRows({
        rows: currentRows,
        ...(options.getRowKey ? { getRowKey: options.getRowKey } : {}),
        drafts: [...drafts.values()].map(record => ({
          key: record.key,
          values: { ...record.currentValues },
          insertAfterKey: record.insertAfterKey,
        })),
      });
    },
    hasDirtyDrafts() {
      return [...drafts.values()].some(record => {
        const state = record.touched.size > 0
          || Object.keys(record.currentValues).some(colKey => record.currentValues[colKey] !== record.baselineValues[colKey]);
        return state || record.session.getState().dirtyKeys.length > 0;
      });
    },
    getDirtyKeys() {
      const keys: string[] = [];
      for (const record of drafts.values()) keys.push(...record.session.getState().dirtyKeys);
      return keys;
    },
    getCreatedKey(draftKey) {
      return createdKeys.get(draftKey) ?? null;
    },
    isDraftKey(key) {
      return drafts.has(key);
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    dispose() {
      if (disposed) return;
      for (const record of drafts.values()) record.session.cancel();
      drafts.clear();
      dirtyByDraft.clear();
      listeners.clear();
      disposed = true;
      notifyDirty();
    },
  };
  return controller;
}
