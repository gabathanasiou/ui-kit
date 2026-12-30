import { type EditPlan } from './editTransactions';
import { type PendingDraftDisplayRows, type PendingDraftRowColumn, type PendingDraftRowState, type PendingDraftRowValues, type PendingDraftRowsOptions, type PendingDraftConfirmResult } from './pendingDraftRowModel';
export * from './pendingDraftRowModel';
export interface PendingDraftRowsController<TValue = PendingDraftRowValues> {
    readonly columns: readonly PendingDraftRowColumn[];
    createDraft: (options?: {
        insertAfterKey?: string | null;
    }) => string | null;
    stageEdit: (draftKey: string, colKey: string, rawValue: string) => EditPlan | null;
    stageEdits: (draftKey: string, edits: readonly {
        colKey: string;
        rawValue: string;
    }[], provenance?: 'edit' | 'paste' | 'fill' | 'relative') => EditPlan | null;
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
export declare function createPendingDraftRows<TValue = PendingDraftRowValues>(options: PendingDraftRowsOptions<TValue>): PendingDraftRowsController<TValue>;
