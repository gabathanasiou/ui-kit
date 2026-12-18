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
export type EditValidationResult = {
    ok: true;
    issues?: readonly EditValidationIssue[];
    message?: string;
} | {
    ok: false;
    issues?: readonly EditValidationIssue[];
    message?: string;
};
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
    validateBatch?(targets: readonly EditParsedTarget[], context: EditOperationContext): EditValidationResult | void;
    /** Optional preview computed from the draft plan (never writes). */
    preview?(plan: EditPlan, targets: readonly EditParsedTarget[]): unknown;
}
export type EditOperation = {
    kind: 'edit';
    rowKey: string;
    colKey: string;
    rawValue: string;
} | {
    kind: 'clear';
    cells: readonly EditCellRef[];
} | {
    kind: 'cut';
    cells: readonly EditCellRef[];
} | {
    kind: 'fill';
    cells: readonly EditCellRef[];
    rawValue: string;
} | {
    kind: 'paste';
    start: EditCellRef;
    values: readonly (readonly string[])[];
    /** Target block size (e.g. an active selection); defaults to clipboard size. */
    rows?: number;
    cols?: number;
} | {
    kind: 'relative';
    entries: readonly (EditCellRef & {
        rawValue: string;
    })[];
};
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
export declare function editCellKey(ref: EditCellRef): string;
/**
 * Normalize one user operation into stable-key proposals with provenance.
 * Paste tiles a smaller clipboard block over the target size and drops cells
 * past the existing rows/columns — appending rows stays host behaviour.
 * Duplicate targets collapse to their last proposal.
 */
export declare function normalizeEditOperation(op: EditOperation, snapshot: EditSnapshot): EditProposal[];
/** Plan one edit operation against a frozen snapshot (pure; never writes). */
export declare function planEditOperation(op: EditOperation, snapshot: EditSnapshot, host?: EditHost): EditPlan;
/** Turn a valid plan into the single payload handed to the host commit once. */
export declare function buildEditCommitBatch(plan: EditPlan): EditCommitBatch;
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
export declare function commitEditOperation(op: EditOperation, snapshot: EditSnapshot, deps: EditHost & EditCommitter): OrdinaryEditResult;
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
export type EditConfirmFailureReason = 'invalid' | 'empty' | 'conflict' | 'busy' | 'duplicate' | 'cancelled' | 'commit-failed';
export type EditConfirmResult = {
    ok: true;
    batch: EditCommitBatch;
    plan: EditPlan;
} | {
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
/**
 * Create a headless edit session. Callers keep raw proposals locally until
 * `confirm`, which rechecks a fresh snapshot and commits ONCE through the same
 * host commit the ordinary path uses — so one undo restores the whole draft.
 */
export declare function createEditSession(initial: EditSnapshot, options: EditSessionOptions): EditSession;
