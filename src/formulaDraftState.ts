import { useCallback, useRef, useState, type Dispatch, type RefObject, type SetStateAction } from 'react';
import { stripFormulaEntryPrefix } from './formulaEditing';
import {
  clampSelection,
  normalizeDirection,
  readSelectionFrom,
  type FormulaInputProps,
  type FormulaSelection,
  type FormulaSelectionDirection,
} from './formulaInputModel';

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
export function useFormulaDraftState({
  initial,
  value,
  readOnly,
  onCommit,
  onDraftChange,
  onSelectionChange,
  cancelRef,
  clearDismissedDraft,
  preserveEntryPrefix = false,
}: UseFormulaDraftStateOptions): FormulaDraftState {
  const [draft, setDraft] = useState(initial);
  const [caret, setCaret] = useState(initial.length);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const draftRef = useRef(draft);
  draftRef.current = draft;
  const caretRef = useRef(caret);
  caretRef.current = caret;
  const selectionRef = useRef<FormulaSelection>({ start: initial.length, end: initial.length });
  const selectionDirRef = useRef<FormulaSelectionDirection>('none');
  const savedBrowserCaretRef = useRef(initial.length);
  const lastCommittedDraftRef = useRef<string | null>(null);
  const interactionEpochRef = useRef(0);
  const pendingFocusFrameRef = useRef<number | null>(null);

  const emitSelection = useCallback((selection: FormulaSelection, draftText: string) => {
    selectionRef.current = selection;
    caretRef.current = selection.start;
    setCaret(selection.start);
    onSelectionChange?.({ start: selection.start, end: selection.end, draft: draftText });
  }, [onSelectionChange]);

  const syncCaret = () => {
    const el = inputRef.current;
    if (!el) return;
    const selection = readSelectionFrom(el);
    selectionDirRef.current = normalizeDirection(el.selectionDirection);
    selectionRef.current = selection;
    caretRef.current = selection.start;
    setCaret(selection.start);
    onSelectionChange?.({ ...selection, draft: draftRef.current });
  };

  const noteFocusChange = useCallback(() => {
    interactionEpochRef.current += 1;
  }, []);

  /** Coalesce delayed caret/focus restores and skip them if focus moved in
   *  between (e.g. Escape blur then an immediate refocus by the next edit). */
  const scheduleFocusFrame = useCallback((run: () => void) => {
    if (pendingFocusFrameRef.current !== null) {
      cancelAnimationFrame(pendingFocusFrameRef.current);
      pendingFocusFrameRef.current = null;
    }
    const epoch = interactionEpochRef.current;
    pendingFocusFrameRef.current = requestAnimationFrame(() => {
      pendingFocusFrameRef.current = null;
      if (interactionEpochRef.current !== epoch) return;
      run();
    });
  }, []);

  const focusAt = useCallback((position: number, end?: number, direction: FormulaSelectionDirection = 'none') => {
    const length = draftRef.current.length;
    const clamped = clampSelection({ start: position, end: end ?? position }, length);
    savedBrowserCaretRef.current = clamped.end;
    const apply = () => {
      const el = inputRef.current;
      if (!el) return;
      const live = clampSelection(clamped, el.value.length);
      el.focus({ preventScroll: true });
      if (direction === 'none') el.setSelectionRange(live.start, live.end);
      else el.setSelectionRange(live.start, live.end, direction);
      selectionDirRef.current = direction;
      emitSelection(live, draftRef.current);
    };
    apply();
    scheduleFocusFrame(apply);
  }, [emitSelection, scheduleFocusFrame]);

  const applyDraft = useCallback((
    next: string,
    selection?: FormulaSelection,
    direction: FormulaSelectionDirection = 'none',
  ): string => {
    if (readOnly) return draftRef.current;
    const currentEl = inputRef.current;
    const current = currentEl
      ? readSelectionFrom(currentEl)
      : { start: caretRef.current, end: caretRef.current };
    const target = selection ?? current;
    const clamped = clampSelection(target, next.length);
    draftRef.current = next;
    selectionRef.current = clamped;
    selectionDirRef.current = direction;
    caretRef.current = clamped.start;
    savedBrowserCaretRef.current = clamped.end;
    setDraft(next);
    setCaret(clamped.start);
    clearDismissedDraft();
    lastCommittedDraftRef.current = null;
    onDraftChange?.(next);
    onSelectionChange?.({ start: clamped.start, end: clamped.end, draft: next });
    scheduleFocusFrame(() => {
      const el = inputRef.current;
      if (!el) return;
      el.focus({ preventScroll: true });
      const live = clampSelection(clamped, el.value.length);
      if (direction === 'none') el.setSelectionRange(live.start, live.end);
      else el.setSelectionRange(live.start, live.end, direction);
      emitSelection(live, draftRef.current);
    });
    return next;
  }, [clearDismissedDraft, emitSelection, onDraftChange, onSelectionChange, readOnly, scheduleFocusFrame]);

  const resetDraft = useCallback(() => {
    const next = preserveEntryPrefix ? String(value ?? '').trim() : stripFormulaEntryPrefix(value);
    draftRef.current = next;
    caretRef.current = next.length;
    selectionRef.current = { start: next.length, end: next.length };
    selectionDirRef.current = 'none';
    setDraft(next);
    setCaret(next.length);
    clearDismissedDraft();
    lastCommittedDraftRef.current = null;
    onDraftChange?.(next);
    onSelectionChange?.({ start: next.length, end: next.length, draft: next });
    scheduleFocusFrame(() => {
      const el = inputRef.current;
      // Only restore the caret while this input still owns focus: a cancel
      // that blurs synchronously must not race a later focus/fill (iPadOS)
      // and collapse its selection to the end.
      if (!el || el.ownerDocument.activeElement !== el) return;
      el.setSelectionRange(next.length, next.length);
    });
  }, [clearDismissedDraft, onDraftChange, onSelectionChange, preserveEntryPrefix, scheduleFocusFrame, value]);

  const commitDraft = useCallback((movement: 'stay' | 'tab' | 'shift-tab' = 'stay') => {
    if (cancelRef.current) return;
    const expression = preserveEntryPrefix ? draftRef.current.trim() : stripFormulaEntryPrefix(draftRef.current);
    const changed = expression !== value;
    lastCommittedDraftRef.current = draftRef.current;
    if (changed) {
      draftRef.current = expression;
      setDraft(expression);
      onDraftChange?.(expression);
    }
    onCommit(expression, { changed, movement });
  }, [cancelRef, onCommit, onDraftChange, preserveEntryPrefix, value]);

  return {
    draft,
    setDraft,
    caret,
    setCaret,
    draftRef,
    caretRef,
    selectionRef,
    selectionDirRef,
    savedBrowserCaretRef,
    lastCommittedDraftRef,
    inputRef,
    emitSelection,
    syncCaret,
    focusAt,
    noteFocusChange,
    applyDraft,
    resetDraft,
    commitDraft,
  };
}
