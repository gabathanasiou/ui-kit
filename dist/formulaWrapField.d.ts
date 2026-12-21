import { type RefObject } from 'react';
import { type FormulaSelection, type FormulaSelectionDirection } from './formulaInputModel';
export interface UseFormulaWrapFieldOptions {
    wrap: boolean;
    maxLines: number;
    draft: string;
    inputRef: RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
    fieldBoxRef: RefObject<HTMLDivElement | null>;
    focusedRef: RefObject<boolean>;
    selectionRef: RefObject<FormulaSelection>;
    selectionDirRef: RefObject<FormulaSelectionDirection>;
    inputClassName: string;
    bare: boolean;
    hasBrowserButton: boolean;
    syncMirrorScroll: () => void;
}
/**
 * Opt-in auto-grow/wrap mode: swaps input ↔ textarea based on real layout
 * (single-line overflow / textarea single-line fit), grows the textarea up to
 * `maxLines` then scrolls, and restores focus/selection across the swap.
 */
export interface FormulaWrapField {
    useTextarea: boolean;
    /** True while an input↔textarea swap is pending (ignore the detached node's blur). */
    isSwapping(): boolean;
}
export declare function useFormulaWrapField({ wrap, maxLines, draft, inputRef, fieldBoxRef, focusedRef, selectionRef, selectionDirRef, inputClassName, bare, hasBrowserButton, syncMirrorScroll, }: UseFormulaWrapFieldOptions): FormulaWrapField;
