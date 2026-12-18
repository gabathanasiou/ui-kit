/**
 * Shared Glide edit transactions (roadmap 466).
 *
 * A small pure planner plus an opt-in headless session controller — not a
 * persistence layer. Hosts keep their own store, parsing, batch validation,
 * preview and one-undo commit; the kit only:
 *
 * 1. normalizes edit / clear / cut / paste / fill / relative operations into
 *    proposals keyed by STABLE row + column keys (never display indices),
 * 2. plans every proposal against ONE frozen snapshot (revision, baseline
 *    values, role/lock gates, host parsing + batch validation + preview),
 * 3. reports skipped protected targets separately from invalid values while
 *    keeping raw input + per-cell diagnostics,
 * 4. and, for explicit draft/review sessions, holds proposals locally across
 *    cells, reports dirty keys to a host in-flight guard, rechecks identity,
 *    permission, version lock and relevant baselines on confirm, refuses stale
 *    commits without writing, and calls the host's single commit once.
 *
 * Ordinary cell edits keep their blur-commit path via `commitEditOperation`.
 */

export type EditProvenance = 'edit' | 'clear' | 'cut' | 'paste' | 'fill' | 'relative';

export type EditOperationKind = EditProvenance;
export type EditPlanKind = EditOperationKind | 'mixed';

export interface EditCellRef {
  /** Stable row identity (host entity/key), never a display index. */
  rowKey: string;
  /** Stable column key. */
  colKey: string;
}

export interface EditColumn {
  key: string;
  /** `false` marks a protected/read-only column (structural/action/etc.). */
  editable?: boolean;
}

export interface EditSnapshot {
  /** Changes whenever any host data relevant to the edit changes. */
  revision: string;
  rowKeys: readonly string[];
  columns: readonly EditColumn[];
  /** Committed value for a cell — also its baseline for conflict checks. */
  readValue(rowKey: string, colKey: string): unknown;
  /** Optional whole-version lock (read-only / version lock). */
  locked?: boolean;
}

export interface EditAccess {
  allowed: boolean;
  code?: string;
  message?: string;
}

export interface EditParseSuccess {
  ok: true;
  value: unknown;
  code?: undefined;
  error?: undefined;
}

export interface EditParseFailure {
  ok: false;
  error: string;
  code?: string;
}

export type EditParseResult = EditParseSuccess | EditParseFailure;

export interface EditTargetContext extends EditCellRef {
  rawValue: string;
  provenance: EditProvenance;
  baseline: unknown;
  snapshot: EditSnapshot;
}

export interface EditParsedTarget extends EditTargetContext {
  value: unknown;
}

export interface EditValidationIssue {
  rowKey?: string | null;
  colKey?: string | null;
  code?: string;
  message: string;
}

export type EditValidationResult =
  | { ok: true; issues?: readonly EditValidationIssue[]; message?: string }
  | { ok: false; issues?: readonly EditValidationIssue[]; message?: string };

export interface EditOperationContext {
  snapshot: EditSnapshot;
  kind: EditPlanKind;
}

/** Host hooks: parsing/validation/preview are supplied by the domain grid. */
export interface EditHost {
  /** Role + lock gate beyond column `editable` and `snapshot.locked`. */
  canEdit?(ref: EditCellRef, snapshot: EditSnapshot): boolean | EditAccess;
  /** Host parsing for one target. Defaults to keeping the raw string. */
  parse?(rawValue: string, target: EditTargetContext): EditParseResult;
  /** Batch validation across all valid parsed targets (whole operation). */
  validateBatch?(
    targets: readonly EditParsedTarget[],
    context: EditOperationContext,
  ): EditValidationResult | void;
  /** Optional preview computed from the draft plan (never writes). */
  preview?(plan: EditPlan, targets: readonly EditParsedTarget[]): unknown;
}

export type EditOperation =
  | { kind: 'edit'; rowKey: string; colKey: string; rawValue: string }
  | { kind: 'clear'; cells: readonly EditCellRef[] }
  | { kind: 'cut'; cells: readonly EditCellRef[] }
  | { kind: 'fill'; cells: readonly EditCellRef[]; rawValue: string }
  | {
      kind: 'paste';
      start: EditCellRef;
      values: readonly (readonly string[])[];
      /** Target block size (e.g. an active selection); defaults to clipboard size. */
      rows?: number;
      cols?: number;
    }
  | { kind: 'relative'; entries: readonly (EditCellRef & { rawValue: string })[] };

export interface EditProposal extends EditCellRef {
  rawValue: string;
  provenance: EditProvenance;
}

export interface EditTargetPlan extends EditCellRef {
  key: string;
  rawValue: string;
  provenance: EditProvenance;
  baseline: unknown;
  value?: unknown;
  status: 'valid' | 'invalid' | 'protected';
  code?: string;
  message?: string;
}

export interface EditDiagnostic extends EditCellRef {
  code: string;
  message: string;
  rawValue?: string;
}

export interface EditPlan {
  kind: EditPlanKind;
  revision: string;
  targets: readonly EditTargetPlan[];
  validTargets: readonly EditTargetPlan[];
  invalidTargets: readonly EditTargetPlan[];
  protectedTargets: readonly EditTargetPlan[];
  diagnostics: readonly EditDiagnostic[];
  batchError: string | null;
  preview?: unknown;
  /** True only when at least one target is valid and nothing was rejected. */
  ok: boolean;
}

export interface EditCommitEntry extends EditCellRef {
  rawValue: string;
  value: unknown;
  baseline: unknown;
  provenance: EditProvenance;
}

export interface EditCommitBatch {
  revision: string;
  kind: EditPlanKind;
  entries: readonly EditCommitEntry[];
  /** Protected targets skipped by the operation (reported, never written). */
  protectedSkipped: number;
}

/** Stable map/comparison key for one cell. */
export function editCellKey(ref: EditCellRef): string {
  return `${ref.rowKey}\u0000${ref.colKey}`;
}

/** Copy a snapshot's identity/locks and freeze its baseline reads. */
function freezeSnapshot(snapshot: EditSnapshot): EditSnapshot {
  const values = new Map<string, unknown>();
  const rowKeys = [...snapshot.rowKeys];
  const columns = snapshot.columns.map(column => ({ ...column }));
  const locked = snapshot.locked;
  // Defensive copies so later host store mutation cannot change this plan.
  const rowSet = new Set(rowKeys);
  const colMap = new Map(columns.map(column => [column.key, column]));
  return {
    revision: snapshot.revision,
    rowKeys,
    columns,
    ...(locked !== undefined ? { locked } : {}),
    readValue(rowKey, colKey) {
      const key = editCellKey({ rowKey, colKey });
      if (values.has(key)) return values.get(key);
      const value = rowSet.has(rowKey) && colMap.has(colKey) ? snapshot.readValue(rowKey, colKey) : undefined;
      values.set(key, value);
      return value;
    },
  };
}

function dedupeProposals(proposals: readonly EditProposal[]): EditProposal[] {
  const map = new Map<string, EditProposal>();
  for (const proposal of proposals) {
    const key = editCellKey(proposal);
    if (map.has(key)) map.delete(key);
    map.set(key, proposal);
  }
  return [...map.values()];
}

/**
 * Normalize one user operation into stable-key proposals with provenance.
 * Paste tiles a smaller clipboard block over the target size and drops cells
 * past the existing rows/columns — appending rows stays host behaviour.
 * Duplicate targets collapse to their last proposal.
 */
export function normalizeEditOperation(op: EditOperation, snapshot: EditSnapshot): EditProposal[] {
  const make = (ref: EditCellRef, rawValue: string, provenance: EditProvenance): EditProposal => ({
    rowKey: ref.rowKey,
    colKey: ref.colKey,
    rawValue,
    provenance,
  });

  if (op.kind === 'edit') {
    return [make(op, op.rawValue, 'edit')];
  }
  if (op.kind === 'clear') {
    return dedupeProposals(op.cells.map(cell => make(cell, '', 'clear')));
  }
  if (op.kind === 'cut') {
    return dedupeProposals(op.cells.map(cell => make(cell, '', 'cut')));
  }
  if (op.kind === 'fill') {
    return dedupeProposals(op.cells.map(cell => make(cell, op.rawValue, 'fill')));
  }
  if (op.kind === 'relative') {
    return dedupeProposals(op.entries.map(entry => make(entry, entry.rawValue, 'relative')));
  }

  // paste
  if (op.values.length === 0) return [];
  const rowIndex = snapshot.rowKeys.indexOf(op.start.rowKey);
  const colIndex = snapshot.columns.findIndex(column => column.key === op.start.colKey);
  if (rowIndex < 0 || colIndex < 0) return [];
  const widest = Math.max(...op.values.map(row => row.length));
  const rows = op.rows !== undefined ? Math.max(0, Math.trunc(op.rows)) : op.values.length;
  const cols = op.cols !== undefined ? Math.max(0, Math.trunc(op.cols)) : widest;
  if (rows === 0 || cols === 0) return [];
  const out: EditProposal[] = [];
  for (let r = 0; r < rows; r++) {
    const targetRow = rowIndex + r;
    if (targetRow >= snapshot.rowKeys.length) continue;
    const sourceRow = op.values[r % op.values.length] ?? [];
    const sourceLength = sourceRow.length || 1;
    for (let c = 0; c < cols; c++) {
      const targetCol = colIndex + c;
      const column = snapshot.columns[targetCol];
      if (!column) continue;
      out.push({
        rowKey: snapshot.rowKeys[targetRow],
        colKey: column.key,
        rawValue: sourceRow[c % sourceLength] ?? '',
        provenance: 'paste',
      });
    }
  }
  return dedupeProposals(out);
}

interface TargetDraft {
  target: EditTargetPlan;
  parsedEntry?: EditParsedTarget;
}

interface PlanDraft {
  kind: EditPlanKind;
  revision: string;
  drafts: TargetDraft[];
  batchError: string | null;
  diagnostics: EditDiagnostic[];
}

function finalizeDraft(draft: PlanDraft): EditPlan {
  const targets = draft.drafts.map(item => item.target);
  const validTargets = targets.filter(target => target.status === 'valid');
  const invalidTargets = targets.filter(target => target.status === 'invalid');
  const protectedTargets = targets.filter(target => target.status === 'protected');
  const ok = draft.batchError === null && invalidTargets.length === 0 && validTargets.length > 0;
  return {
    kind: draft.kind,
    revision: draft.revision,
    targets,
    validTargets,
    invalidTargets,
    protectedTargets,
    diagnostics: draft.diagnostics,
    batchError: draft.batchError,
    ok,
  };
}

/**
 * Plan stable-key proposals against one frozen snapshot. Host parsing and
 * batch validation see only non-protected targets; skipped protected targets
 * stay distinct from invalid values. `readBaseline` defaults to the snapshot.
 */
function planProposals(
  proposals: readonly EditProposal[],
  snapshot: EditSnapshot,
  host: EditHost,
  kind: EditPlanKind,
  readBaseline: (ref: EditCellRef) => unknown = (ref) => snapshot.readValue(ref.rowKey, ref.colKey),
): EditPlan {
  const rowSet = new Set(snapshot.rowKeys);
  const columnMap = new Map(snapshot.columns.map(column => [column.key, column]));
  const draft: PlanDraft = { kind, revision: snapshot.revision, drafts: [], batchError: null, diagnostics: [] };
  const deduped = dedupeProposals(proposals);

  for (const proposal of deduped) {
    const key = editCellKey(proposal);
    const baseline = readBaseline(proposal);
    const column = columnMap.get(proposal.colKey);
    const baseTarget: EditTargetPlan = {
      rowKey: proposal.rowKey,
      colKey: proposal.colKey,
      key,
      rawValue: proposal.rawValue,
      provenance: proposal.provenance,
      baseline,
      status: 'valid',
    };

    if (!rowSet.has(proposal.rowKey) || !column) {
      const message = 'Cell is no longer present.';
      draft.drafts.push({
        target: { ...baseTarget, status: 'invalid', code: 'missing-target', message },
      });
      draft.diagnostics.push({ rowKey: proposal.rowKey, colKey: proposal.colKey, code: 'missing-target', message, rawValue: proposal.rawValue });
      continue;
    }

    // Role + lock gates — reported as protected targets, never invalid values.
    if (snapshot.locked) {
      draft.drafts.push({
        target: { ...baseTarget, status: 'protected', code: 'version-locked', message: 'This version is locked.' },
      });
      continue;
    }
    if (column.editable === false) {
      draft.drafts.push({
        target: { ...baseTarget, status: 'protected', code: 'column-readonly', message: 'This column is protected.' },
      });
      continue;
    }
    if (host.canEdit) {
      let access: boolean | EditAccess;
      try {
        access = host.canEdit(proposal, snapshot);
      } catch {
        access = false;
      }
      const allowed = typeof access === 'boolean' ? access : access.allowed;
      if (!allowed) {
        const code = typeof access === 'boolean' ? 'protected' : access.code ?? 'protected';
        const message = typeof access === 'boolean' ? 'This cell is protected.' : access.message ?? 'This cell is protected.';
        draft.drafts.push({ target: { ...baseTarget, status: 'protected', code, message } });
        continue;
      }
    }

    const context: EditTargetContext = {
      rowKey: proposal.rowKey,
      colKey: proposal.colKey,
      rawValue: proposal.rawValue,
      provenance: proposal.provenance,
      baseline,
      snapshot,
    };
    const parsed: EditParseResult = host.parse ? host.parse(proposal.rawValue, context) : { ok: true, value: proposal.rawValue };
    if (!parsed.ok) {
      const code = parsed.code ?? 'invalid-value';
      draft.drafts.push({
        target: { ...baseTarget, status: 'invalid', code, message: parsed.error },
      });
      draft.diagnostics.push({ rowKey: proposal.rowKey, colKey: proposal.colKey, code, message: parsed.error, rawValue: proposal.rawValue });
      continue;
    }
    draft.drafts.push({
      target: { ...baseTarget, status: 'valid', value: parsed.value },
      parsedEntry: { ...context, value: parsed.value },
    });
  }

  // Batch validation sees all locally valid targets together.
  const validEntries = draft.drafts.flatMap(item => (item.parsedEntry ? [item.parsedEntry] : []));
  if (host.validateBatch && validEntries.length > 0) {
    let result: EditValidationResult | void;
    try {
      result = host.validateBatch(validEntries, { snapshot, kind });
    } catch (error) {
      result = { ok: false, message: error instanceof Error ? error.message : String(error) };
    }
    if (result && !result.ok) {
      const issues = result.issues ?? [];
      let matchedTargeted = false;
      for (const issue of issues) {
        const rowKey = issue.rowKey ?? null;
        const colKey = issue.colKey ?? null;
        const item = rowKey !== null && colKey !== null
          ? draft.drafts.find(candidate =>
              candidate.parsedEntry
              && candidate.target.rowKey === rowKey
              && candidate.target.colKey === colKey)
          : undefined;
        if (item && item.parsedEntry) {
          matchedTargeted = true;
          const code = issue.code ?? 'rejected';
          item.target.status = 'invalid';
          item.target.code = code;
          item.target.message = issue.message;
          item.parsedEntry = undefined;
          draft.diagnostics.push({
            rowKey: item.target.rowKey,
            colKey: item.target.colKey,
            code,
            message: issue.message,
            rawValue: item.target.rawValue,
          });
        } else {
          draft.batchError = result.message ?? issue.message;
        }
      }
      if (!matchedTargeted && !result.message && issues.length === 0) {
        draft.batchError = 'Edit operation rejected.';
      } else if (!matchedTargeted && result.message) {
        draft.batchError = result.message;
      }
    }
  }

  const plan = finalizeDraft(draft);
  const remainingEntries = draft.drafts.flatMap(item => (item.parsedEntry ? [item.parsedEntry] : []));
  if (host.preview && remainingEntries.length > 0 && plan.batchError === null) {
    plan.preview = host.preview(plan, remainingEntries);
  }
  return plan;
}

/** Plan one edit operation against a frozen snapshot (pure; never writes). */
export function planEditOperation(
  op: EditOperation,
  snapshot: EditSnapshot,
  host: EditHost = {},
): EditPlan {
  const frozen = freezeSnapshot(snapshot);
  const proposals = normalizeEditOperation(op, frozen);
  return planProposals(proposals, frozen, host, op.kind, ref => frozen.readValue(ref.rowKey, ref.colKey));
}

/** Turn a valid plan into the single payload handed to the host commit once. */
export function buildEditCommitBatch(plan: EditPlan): EditCommitBatch {
  return {
    revision: plan.revision,
    kind: plan.kind,
    protectedSkipped: plan.protectedTargets.length,
    entries: plan.validTargets.map(target => ({
      rowKey: target.rowKey,
      colKey: target.colKey,
      rawValue: target.rawValue,
      value: target.value,
      baseline: target.baseline,
      provenance: target.provenance,
    })),
  };
}

export interface EditCommitter {
  /** The host's existing reducer/batch commit — exactly once per operation. */
  commit(batch: EditCommitBatch): void;
}

export interface OrdinaryEditResult {
  plan: EditPlan;
  committed: boolean;
  error?: string;
}

/**
 * Ordinary blur-commit seam: plan and, only when valid, call the host commit
 * once with every valid target. No session state, dirty registration or undo
 * entry of its own — the host batch owns undo.
 */
export function commitEditOperation(
  op: EditOperation,
  snapshot: EditSnapshot,
  deps: EditHost & EditCommitter,
): OrdinaryEditResult {
  const plan = planEditOperation(op, snapshot, deps);
  if (!plan.ok) {
    return {
      plan,
      committed: false,
      error: plan.batchError
        ?? plan.diagnostics[0]?.message
        ?? (plan.targets.length === 0 ? 'Nothing to change.' : undefined),
    };
  }
  deps.commit(buildEditCommitBatch(plan));
  return { plan, committed: true };
}

// ---------------------------------------------------------------------------
// Explicit draft/review session controller (headless)
// ---------------------------------------------------------------------------

export type EditSessionStatus = 'editing' | 'stale' | 'committed' | 'cancelled';

export interface EditConflict {
  kind: 'locked' | 'missing-target' | 'permission' | 'baseline' | 'revision' | 'unavailable';
  message: string;
  targets: readonly EditCellRef[];
  expectedRevision?: string;
  actualRevision?: string;
}

export interface EditSessionState {
  status: EditSessionStatus;
  /** Revision captured by the session (updated by `refresh`). */
  revision: string;
  plan: EditPlan;
  dirtyKeys: readonly string[];
  conflict: EditConflict | null;
  error: string | null;
}

export type EditConfirmFailureReason =
  | 'invalid'
  | 'empty'
  | 'conflict'
  | 'busy'
  | 'duplicate'
  | 'cancelled'
  | 'commit-failed';

export type EditConfirmResult =
  | { ok: true; batch: EditCommitBatch; plan: EditPlan }
  | {
      ok: false;
      reason: EditConfirmFailureReason;
      plan: EditPlan;
      conflict?: EditConflict;
      error?: string;
    };

export interface EditSessionOptions extends EditHost, EditCommitter {
  /** Fresh snapshot for confirm when the caller does not pass one explicitly.
   *  Confirmation fails closed if neither source supplies a snapshot. */
  getSnapshot?(): EditSnapshot;
  /** Dirty local proposals changed — register/clear with the in-flight guard. */
  onDirtyChange?(dirtyKeys: readonly string[]): void;
}

export interface EditSession {
  getState(): EditSessionState;
  subscribe(listener: () => void): () => void;
  /** Add/replace local proposals; returns the full plan for the draft. */
  stage(op: EditOperation): EditPlan;
  /** Drop one local cell proposal (still no host write). */
  remove(ref: EditCellRef): boolean;
  /** Re-baseline the same raw draft against a fresh snapshot after conflict. */
  refresh(snapshot: EditSnapshot): EditPlan;
  /** Recheck identity/permission/lock/baseline against a fresh snapshot (the
   *  argument or `getSnapshot()`) and commit once when fresh. Fails closed when
   *  neither is available; a conflict stays in state until a fresh recheck
   *  succeeds or `refresh()` re-baselines the draft. */
  confirm(snapshot?: EditSnapshot): EditConfirmResult;
  /** Remove all proposals only. */
  cancel(): void;
}

function emptyPlan(revision: string, kind: EditPlanKind): EditPlan {
  return {
    kind,
    revision,
    targets: [],
    validTargets: [],
    invalidTargets: [],
    protectedTargets: [],
    diagnostics: [],
    batchError: null,
    ok: false,
  };
}

function sameKeys(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

/**
 * Create a headless edit session. Callers keep raw proposals locally until
 * `confirm`, which rechecks a fresh snapshot and commits ONCE through the same
 * host commit the ordinary path uses — so one undo restores the whole draft.
 */
export function createEditSession(initial: EditSnapshot, options: EditSessionOptions): EditSession {
  let base = freezeSnapshot(initial);
  const proposals = new Map<string, EditProposal>();
  const listeners = new Set<() => void>();
  let stageKind: EditPlanKind | null = null;
  let dirtyKeys: string[] = [];
  let committing = false;
  let state: EditSessionState;

  const computePlan = (): EditPlan => {
    if (proposals.size === 0) return emptyPlan(base.revision, stageKind ?? 'edit');
    return planProposals(
      [...proposals.values()],
      base,
      options,
      stageKind ?? 'edit',
      ref => base.readValue(ref.rowKey, ref.colKey),
    );
  };

  const dirtyFromPlan = (plan: EditPlan): string[] => {
    const keys: string[] = [];
    for (const target of plan.targets) {
      if (target.status !== 'protected') keys.push(target.key);
    }
    return keys;
  };

  const syncDirty = (plan: EditPlan): string[] => {
    const next = dirtyFromPlan(plan);
    if (sameKeys(next, dirtyKeys)) return dirtyKeys;
    dirtyKeys = next;
    options.onDirtyChange?.([...next]);
    return next;
  };

  const emit = () => {
    for (const listener of [...listeners]) listener();
  };

  const setState = (patch: Partial<EditSessionState>) => {
    state = { ...state, ...patch };
  };

  const recompute = (status = state.status, conflict = state.conflict) => {
    const plan = computePlan();
    const nextDirty = syncDirty(plan);
    setState({ plan, status, conflict, revision: base.revision, dirtyKeys: [...nextDirty] });
    emit();
    return plan;
  };

  state = {
    status: 'editing',
    revision: base.revision,
    plan: emptyPlan(base.revision, 'edit'),
    dirtyKeys: [],
    conflict: null,
    error: null,
  };

  const finishCheck = (reason: 'invalid' | 'empty'): EditConfirmResult => ({
    ok: false,
    reason,
    plan: state.plan,
    ...(state.plan.batchError ? { error: state.plan.batchError } : {}),
  });

  return {
    getState: () => state,

    subscribe(listener) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },

    stage(op) {
      if (state.status === 'committed' || state.status === 'cancelled') {
        throw new Error('Edit session is finished.');
      }
      const opProposals = normalizeEditOperation(op, base);
      for (const proposal of opProposals) {
        const key = editCellKey(proposal);
        if (proposals.has(key)) proposals.delete(key);
        proposals.set(key, proposal);
      }
      stageKind = stageKind === null || stageKind === op.kind ? op.kind : 'mixed';
      return recompute();
    },

    remove(ref) {
      if (state.status === 'committed' || state.status === 'cancelled') return false;
      const removed = proposals.delete(editCellKey(ref));
      if (!removed) return false;
      recompute();
      return true;
    },

    refresh(snapshot) {
      if (state.status === 'committed' || state.status === 'cancelled') return state.plan;
      base = freezeSnapshot(snapshot);
      return recompute('editing', null);
    },

    confirm(freshSnapshot) {
      if (committing) {
        return { ok: false, reason: 'busy', plan: state.plan };
      }
      if (state.status === 'committed') {
        return { ok: false, reason: 'duplicate', plan: state.plan };
      }
      if (state.status === 'cancelled') {
        return { ok: false, reason: 'cancelled', plan: state.plan };
      }
      const plan = state.plan;
      if (plan.invalidTargets.length > 0 || plan.batchError !== null) return finishCheck('invalid');
      if (plan.validTargets.length === 0) return finishCheck('empty');

      const refs: EditCellRef[] = plan.validTargets.map(target => ({ rowKey: target.rowKey, colKey: target.colKey }));
      const conflictFor = (
        kind: EditConflict['kind'],
        message: string,
        targets: readonly EditCellRef[] = refs,
        actualRevision?: string,
      ): EditConflict => ({
        kind,
        message,
        targets,
        expectedRevision: base.revision,
        ...(actualRevision !== undefined ? { actualRevision } : {}),
      });

      let current: EditSnapshot | undefined;
      let snapshotFailed = false;
      try {
        current = freshSnapshot ?? options.getSnapshot?.();
      } catch {
        snapshotFailed = true;
      }
      if (!current) {
        // Fail closed: confirmation is never allowed to fall back to the
        // original staged snapshot. Keep an existing conflict visible until a
        // fresh recheck succeeds or refresh() re-baselines the draft.
        const unavailable = conflictFor(
          'unavailable',
          snapshotFailed
            ? 'The current cell state could not be read. Refresh before saving.'
            : 'Fresh cell state is required before saving. Refresh and try again.',
        );
        const conflict = state.status === 'stale' && state.conflict ? state.conflict : unavailable;
        state = { ...state, status: 'stale', conflict };
        emit();
        return { ok: false, reason: 'conflict', conflict, plan };
      }

      const currentRows = new Set(current.rowKeys);
      const currentCols = new Map(current.columns.map(column => [column.key, column]));
      if (current.locked) {
        const conflict = conflictFor('locked', 'This version is locked.', refs, current.revision);
        state = { ...state, status: 'stale', conflict };
        emit();
        return { ok: false, reason: 'conflict', conflict, plan };
      }

      const missing: EditCellRef[] = [];
      const denied: EditCellRef[] = [];
      const changed: EditCellRef[] = [];
      for (const target of plan.validTargets) {
        const ref = { rowKey: target.rowKey, colKey: target.colKey };
        const column = currentCols.get(target.colKey);
        if (!currentRows.has(target.rowKey) || !column) {
          missing.push(ref);
          continue;
        }
        if (column.editable === false) {
          denied.push(ref);
          continue;
        }
        if (options.canEdit) {
          let access: boolean | EditAccess;
          try {
            access = options.canEdit(ref, current);
          } catch {
            access = false;
          }
          const allowed = typeof access === 'boolean' ? access : access.allowed;
          if (!allowed) {
            denied.push(ref);
            continue;
          }
        }
        const freshBaseline = current.readValue(target.rowKey, target.colKey);
        if (!Object.is(freshBaseline, target.baseline)) changed.push(ref);
      }

      let conflict: EditConflict | null = null;
      if (missing.length > 0) {
        conflict = conflictFor('missing-target', 'Some target cells were moved or removed. Review the refreshed draft.', missing, current.revision);
      } else if (denied.length > 0) {
        conflict = conflictFor('permission', 'Some target cells are no longer editable.', denied, current.revision);
      } else if (changed.length > 0) {
        conflict = conflictFor('baseline', 'The underlying values changed since this edit began.', changed, current.revision);
      } else if (current.revision !== base.revision) {
        conflict = conflictFor('revision', 'The grid changed since this edit began. Review the refreshed draft.', refs, current.revision);
      }

      if (conflict) {
        state = { ...state, status: 'stale', conflict };
        emit();
        return { ok: false, reason: 'conflict', conflict, plan };
      }

      const batch = buildEditCommitBatch(plan);
      committing = true;
      try {
        options.commit(batch);
      } catch (error) {
        committing = false;
        const message = error instanceof Error ? error.message : String(error);
        state = { ...state, error: message };
        emit();
        return { ok: false, reason: 'commit-failed', error: message, plan };
      }
      committing = false;
      dirtyKeys = [];
      options.onDirtyChange?.([]);
      state = {
        ...state,
        status: 'committed',
        conflict: null,
        error: null,
        dirtyKeys: [],
      };
      emit();
      return { ok: true, batch, plan };
    },

    cancel() {
      if (state.status === 'committed' || state.status === 'cancelled') return;
      proposals.clear();
      stageKind = null;
      const hadDirty = dirtyKeys.length > 0;
      dirtyKeys = [];
      if (hadDirty) options.onDirtyChange?.([]);
      state = {
        status: 'cancelled',
        revision: base.revision,
        plan: emptyPlan(base.revision, 'edit'),
        dirtyKeys: [],
        conflict: null,
        error: null,
      };
      emit();
    },
  };
}
