import { type Dispatch, type RefObject, type SetStateAction } from 'react';
import { type FormulaInputProps, type FormulaSelection, type FormulaSelectionDirection } from './formulaInputModel';
export interface FormulaDraftState {
    draft: string;
    setDraft: Dispatch<SetStateAction<string>>;
    caret: number;
    setCaret: Dispatch<SetStateAction<number>>;
    draftRef: RefObject<string>;
    caretRef: RefObject<number>;
    selectionRef: RefObject<FormulaSelection>;
    selectionDirRef: RefObject<FormulaSelectionDirection>;
    savedBrowserCaretRef: RefObject<number>;
    lastCommittedDraftRef: RefObject<string | null>;
    inputRef: RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
    emitSelection(selection: FormulaSelection, draftText: string): void;
    syncCaret(): void;
    focusAt(position: number, end?: number, direction?: FormulaSelectionDirection): void;
    noteFocusChange(): void;
    applyDraft(next: string, selection?: FormulaSelection, direction?: FormulaSelectionDirection): string;
    resetDraft(): void;
    commitDraft(movement?: 'stay' | 'tab' | 'shift-tab'): void;
}
export interface UseFormulaDraftStateOptions {
    initial: string;
    value: string;
    readOnly: boolean;
    onCommit: FormulaInputProps['onCommit'];
    onDraftChange?: FormulaInputProps['onDraftChange'];
    onSelectionChange?: FormulaInputProps['onSelectionChange'];
    cancelRef: RefObject<boolean>;
    clearDismissedDraft(): void;
    preserveEntryPrefix?: boolean;
}
/** Draft text, caret/selection refs and the imperative draft actions shared by
 *  FormulaInput's field chrome, wrap hook and host keyboard hooks. */
export declare function useFormulaDraftState({ initial, value, readOnly, onCommit, onDraftChange, onSelectionChange, cancelRef, clearDismissedDraft, preserveEntryPrefix, }: UseFormulaDraftStateOptions): FormulaDraftState;
