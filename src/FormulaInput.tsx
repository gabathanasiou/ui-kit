"use client";

import React, { useCallback, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { SearchMenuHandle } from './SearchMenu';
import type { SearchMenuGroup, SearchMenuItem } from './searchMenuModel';
import { inputCls, useInputSize } from './input';
import { TOUCH_EDITABLE_FONT } from './coarseTokens';
import { useMenuTokens } from './menuDensity';
import { isImeConfirm } from './ime';
import {
  formulaDecorationSegments,
  formulaFragmentAt,
  insertFormulaText,
  stripFormulaEntryPrefix,
  type FormulaSuggestion,
} from './formulaEditing';
import {
  normalizeDirection,
  readSelectionFrom,
  toSearchItem,
  type FormulaInputHandle,
  type FormulaInputProps,
  type FormulaKeyContext,
} from './formulaInputModel';
import { useFormulaDraftState } from './formulaDraftState';
import { FormulaPreviewContent, FormulaPreviewPopover } from './FormulaPreviewPopover';
import { FormulaFieldCore } from './FormulaFieldCore';
import { useFormulaWrapField } from './formulaWrapField';
import { FormulaSuggestionMenu } from './FormulaSuggestionMenu';
import { useKeyboardReveal } from './floating';

export type {
  FormulaPreview,
  FormulaPreviewPlacement,
  FormulaSelection,
  FormulaSelectionDirection,
  FormulaSelectionChange,
  FormulaKeyContext,
  FormulaInputCommitInfo,
  FormulaInputHandle,
  FormulaInputProps,
} from './formulaInputModel';

/**
 * Controlled plain-text formula field. The host owns evaluation, catalog,
 * stable references, formatting and commit; the field owns:
 * - plain text input with IME-safe Enter handling (`isImeConfirm`),
 * - caret insertion + suggestion list via the shared `SearchMenu` panel,
 * - optional function/reference browser hook (button + F1),
 * - live preview/error display with `aria-invalid` + `role="alert"` (inline
 *   row or anchored portal popover),
 * - reference decoration overlay from a host callback (cleared on error/close),
 * - opt-in auto-grow/wrap textarea swap + bare inline-grid appearance,
 * - host keyboard/selection hooks for compound atom editing,
 * - commit on Enter/blur (or Tab for grid hosts) and Escape cancel/revert.
 * Selecting a suggestion inserts at the caret (or replaces the host's
 * `replaceRange`) without blurring or committing; `@` line references work by
 * having the provider return a suggestion with the replacement range.
 */
export function FormulaInput({
  ref,
  value,
  onCommit,
  onDraftChange,
  onCancel,
  onEntryTrigger,
  onOpenBrowser,
  browserOpen,
  suggestions,
  onSuggestionApplied,
  renderSuggestion,
  preview,
  decorate,
  showPreview = true,
  previewPlacement = 'below',
  clearDecorationsOnBlur = true,
  blockCommitOnError = true,
  commitOnTab = false,
  containEscape = false,
  wrap = false,
  maxLines = 6,
  bare = false,
  leading,
  inputStyle,
  readOnly = false,
  preserveEntryPrefix = false,
  ariaLabel,
  placeholder,
  autoFocus = false,
  className = '',
  inputClassName = '',
  panelWidth = 'min(440px, calc(100vw - 16px))',
  menuMaxHeight = 280,
  onKeyDown,
  onSelectionChange,
  onEditingDraftChange,
  testId,
}: FormulaInputProps) {
  const initial = preserveEntryPrefix ? String(value ?? '').trim() : stripFormulaEntryPrefix(value);
  const [focused, setFocused] = useState(false);
  const [composing, setComposing] = useState(false);
  const [dismissedDraft, setDismissedDraft] = useState<string | null>(null);
  const [, setBrowserCloseTick] = useState(0);
  const clearDismissedDraft = useCallback(() => setDismissedDraft(null), []);
  const anchorRef = useRef<HTMLDivElement>(null);
  const fieldBoxRef = useRef<HTMLDivElement>(null);
  const mirrorBoxRef = useRef<HTMLDivElement>(null);
  const mirrorInnerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<SearchMenuHandle>(null);
  const cancelRef = useRef(false);
  const browserOpenRef = useRef(browserOpen === true);
  const restoreBrowserFocusRef = useRef(false);
  const prevBrowserOpenRef = useRef(browserOpen === true);
  const pendingMovementRef = useRef<'stay' | 'tab' | 'shift-tab'>('stay');
  const focusedRef = useRef(false);
  focusedRef.current = focused;
  const composingRef = useRef(false);
  const lastEditingDraftRef = useRef<string | null>(null);
  const onEditingDraftChangeRef = useRef(onEditingDraftChange);
  onEditingDraftChangeRef.current = onEditingDraftChange;
  const errorId = useId();
  const tokens = useMenuTokens();
  const icon = tokens.iconButton;
  const inputSize = useInputSize('md');
  const bareTextStyle: React.CSSProperties = bare && tokens.coarse
    ? { fontSize: TOUCH_EDITABLE_FONT, lineHeight: '20px' }
    : {};
  const {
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
  } = useFormulaDraftState({
    initial,
    value,
    readOnly,
    onCommit,
    onDraftChange,
    onSelectionChange,
    cancelRef,
    clearDismissedDraft,
    preserveEntryPrefix,
  });
  const setInputNode = useCallback((node: HTMLInputElement | HTMLTextAreaElement | null) => {
    inputRef.current = node;
  }, [inputRef]);
  const { onFocus: revealOnFocus } = useKeyboardReveal(inputRef);

  useEffect(() => {
    if (!focused && !browserOpen) {
      const next = preserveEntryPrefix ? String(value ?? '').trim() : stripFormulaEntryPrefix(value);
      setDraft(next);
      setCaret(next.length);
      selectionRef.current = { start: next.length, end: next.length };
      selectionDirRef.current = 'none';
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, focused, preserveEntryPrefix]);

  useEffect(() => {
    if (readOnly) {
      setFocused(false);
      focusedRef.current = false;
      const next = preserveEntryPrefix ? String(value ?? '').trim() : stripFormulaEntryPrefix(value);
      setDraft(next);
      setCaret(next.length);
      selectionRef.current = { start: next.length, end: next.length };
      selectionDirRef.current = 'none';
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [readOnly, preserveEntryPrefix]);

  useEffect(() => {
    if (autoFocus && !readOnly) {
      const el = inputRef.current;
      if (!el) return;
      el.focus({ preventScroll: true });
      el.setSelectionRange(draft.length, draft.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const isOpen = browserOpen === true;
    browserOpenRef.current = isOpen;
    if (prevBrowserOpenRef.current && !isOpen) {
      setDismissedDraft(null);
      setFocused(true);
      // Bump a render even when the state above is already settled so the
      // ref change is reflected in the suggestion pass immediately.
      setBrowserCloseTick(t => t + 1);
    }
    if (prevBrowserOpenRef.current && !isOpen && restoreBrowserFocusRef.current) {
      restoreBrowserFocusRef.current = false;
      requestAnimationFrame(() => {
        const el = inputRef.current;
        if (!el || !el.isConnected) return;
        el.focus({ preventScroll: true });
        const at = Math.min(savedBrowserCaretRef.current, el.value.length);
        el.setSelectionRange(at, at);
        selectionRef.current = { start: at, end: at };
        selectionDirRef.current = 'none';
        caretRef.current = at;
        setCaret(at);
        onSelectionChange?.({ start: at, end: at, draft: draftRef.current });
      });
    }
    prevBrowserOpenRef.current = isOpen;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserOpen]);

  useEffect(() => {
    const live = !readOnly && focused ? draft : null;
    if (lastEditingDraftRef.current === live) return;
    lastEditingDraftRef.current = live;
    onEditingDraftChangeRef.current?.(live);
  }, [draft, focused, readOnly]);

  useEffect(() => () => {
    if (lastEditingDraftRef.current === null) return;
    lastEditingDraftRef.current = null;
    onEditingDraftChangeRef.current?.(null);
  }, []);

  const openBrowser = useCallback(() => {
    if (readOnly || !onOpenBrowser) return;
    savedBrowserCaretRef.current = caretRef.current;
    browserOpenRef.current = true;
    restoreBrowserFocusRef.current = true;
    onOpenBrowser();
  }, [onOpenBrowser, readOnly]);

  const applyInsert = useCallback((insert: string, range?: { start: number; end: number } | null): string => {
    if (readOnly) return draftRef.current;
    const currentDraft = draftRef.current;
    const el = inputRef.current;
    const pos = el && el.ownerDocument.activeElement === el
      ? (el.selectionStart ?? caretRef.current)
      : caretRef.current;
    const result = insertFormulaText(currentDraft, pos, insert, range ?? null);
    draftRef.current = result.next;
    caretRef.current = result.caret;
    selectionRef.current = { start: result.caret, end: result.caret };
    selectionDirRef.current = 'none';
    savedBrowserCaretRef.current = result.caret;
    setDraft(result.next);
    setCaret(result.caret);
    setDismissedDraft(null);
    lastCommittedDraftRef.current = null;
    onDraftChange?.(result.next);
    onSelectionChange?.({ start: result.caret, end: result.caret, draft: result.next });
    requestAnimationFrame(() => {
      const input = inputRef.current;
      if (!input) return;
      input.focus({ preventScroll: true });
      const at = Math.min(result.caret, input.value.length);
      input.setSelectionRange(at, at);
      emitSelection({ start: at, end: at }, result.next);
    });
    return result.next;
  }, [emitSelection, onDraftChange, onSelectionChange, readOnly]);

  useImperativeHandle(ref, () => ({
    insert(text, range) {
      applyInsert(text, range ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const el = inputRef.current;
        if (!el || !el.isConnected) return;
        el.focus({ preventScroll: true });
        const at = Math.min(caretRef.current, el.value.length);
        el.setSelectionRange(at, at);
      });
    },
    getDraft: () => draftRef.current,
    getCaret: () => caretRef.current,
    getSelection: () => ({ ...selectionRef.current }),
    setDraft(next, selection, direction) {
      applyDraft(next, selection, direction ?? 'none');
    },
    focusAt(position, end, direction) {
      focusAt(position, end, direction ?? 'none');
    },
    dismissSuggestions() {
      setDismissedDraft(draftRef.current);
    },
    moveHighlight(dir) {
      menuRef.current?.moveHighlight(dir);
    },
    activateHighlighted() {
      return menuRef.current?.activateHighlighted() ?? false;
    },
  }), [applyDraft, applyInsert, focusAt]);

  const applySuggestion = (suggestion: FormulaSuggestion) => {
    if (readOnly) return;
    const next = applyInsert(suggestion.insert, suggestion.replaceRange ?? null);
    onSuggestionApplied?.(suggestion, next);
  };

  const fragment = formulaFragmentAt(draft, caret);
  const canSuggest = !readOnly && focused && !browserOpen && !browserOpenRef.current && !composing && dismissedDraft !== draft;
  const suggestionResult = canSuggest && suggestions
    ? suggestions({ draft, caret, fragment, empty: draft.length === 0 })
    : null;
  const searchItems = useMemo<SearchMenuItem[]>(
    () => (suggestionResult?.items ?? []).map(toSearchItem),
    [suggestionResult],
  );
  const searchGroups = useMemo<SearchMenuGroup[]>(
    () => (suggestionResult?.groups ?? []).map(group => ({
      key: group.key,
      label: group.label,
      ...(group.count !== undefined ? { count: group.count } : {}),
    })),
    [suggestionResult],
  );
  const suggestionsOpen = !!suggestionResult && searchItems.length > 0;
  const suggestionQuery = suggestionResult?.query ?? '';
  const menuKey = `${suggestionResult?.key ?? ''}:${suggestionQuery}:${searchItems.map(item => item.id).join('|')}`;

  const previewData = !readOnly && (focused || browserOpen) && preview ? preview(draft) : null;
  const previewError = previewData?.error;

  const decorationSegments = useMemo(() => {
    if (!decorate || readOnly || previewError || !draft) return [];
    if (clearDecorationsOnBlur && !focused && !browserOpen) return [];
    return formulaDecorationSegments(draft, decorate(draft), { valid: true });
  }, [browserOpen, clearDecorationsOnBlur, decorate, draft, focused, previewError, readOnly]);
  const hasReferenceOverlay = decorationSegments.some(segment => segment.kind === 'reference');

  const errorIsResult = !!previewData?.error && previewData.error === previewData.result;
  const showPreviewRow = !!previewData && (showPreview || !!previewData.error);
  const popoverOpen = previewPlacement === 'popover' && showPreviewRow && !suggestionsOpen && !browserOpen;
  const previewDescribesError = !!previewError
    && (previewPlacement === 'below' ? showPreviewRow : popoverOpen);

  const syncMirrorScroll = useCallback(() => {
    const el = inputRef.current;
    const layer = mirrorInnerRef.current;
    const box = mirrorBoxRef.current;
    if (!el || !layer || !box) return;
    const scrollLeft = el.scrollLeft || 0;
    const scrollTop = el.scrollTop || 0;
    layer.style.transform = `translate(${-scrollLeft}px, ${-scrollTop}px)`;
    if (el instanceof HTMLTextAreaElement) {
      const style = getComputedStyle(box);
      const padX = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
      const width = Math.max(0, el.clientWidth - padX);
      if (width > 0) layer.style.width = `${width}px`;
    }
  }, []);

  const wrapField = useFormulaWrapField({
    wrap,
    maxLines,
    draft,
    inputRef,
    fieldBoxRef,
    focusedRef,
    selectionRef,
    selectionDirRef,
    inputClassName,
    bare,
    hasBrowserButton: !!onOpenBrowser,
    syncMirrorScroll,
  });
  const useTextarea = wrapField.useTextarea;

  // Mirror layer follows the controlled draft, wrapping width, scroll offsets
  // and caret-driven scrolling (one frame later, after the browser scrolls).
  useLayoutEffect(() => {
    if (!hasReferenceOverlay) return;
    syncMirrorScroll();
    const frame = requestAnimationFrame(syncMirrorScroll);
    return () => cancelAnimationFrame(frame);
  }, [hasReferenceOverlay, draft, useTextarea, wrap, focused, syncMirrorScroll]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (readOnly) return;
    const target = event.target;
    const rawInput = wrap ? target.value.replace(/[\r\n]+/g, ' ') : target.value;
    const rawStart = Math.min(target.selectionStart ?? rawInput.length, rawInput.length);
    const rawEnd = Math.min(target.selectionEnd ?? rawStart, rawInput.length);
    let selection = rawStart;
    setDismissedDraft(null);
    lastCommittedDraftRef.current = null;
    // A typed leading `=` starts a fresh expression and is never stored.
    if (!preserveEntryPrefix && rawInput.startsWith('=')) {
      const expression = rawInput.slice(1);
      const nextCaret = Math.max(0, Math.min(expression.length, selection - 1));
      draftRef.current = expression;
      caretRef.current = nextCaret;
      selectionRef.current = { start: nextCaret, end: nextCaret };
      selectionDirRef.current = 'none';
      setDraft(expression);
      setCaret(nextCaret);
      onDraftChange?.(expression);
      onSelectionChange?.({ start: nextCaret, end: nextCaret, draft: expression });
      onEntryTrigger?.();
      requestAnimationFrame(() => {
        const el = inputRef.current;
        if (!el) return;
        const at = Math.min(nextCaret, el.value.length);
        el.setSelectionRange(at, at);
      });
      return;
    }
    selection = Math.max(0, Math.min(rawInput.length, selection));
    const selectionEnd = Math.max(selection, Math.min(rawInput.length, rawEnd));
    draftRef.current = rawInput;
    caretRef.current = selection;
    selectionRef.current = { start: selection, end: selectionEnd };
    selectionDirRef.current = normalizeDirection(target.selectionDirection);
    setDraft(rawInput);
    setCaret(selection);
    onDraftChange?.(rawInput);
    onSelectionChange?.({ start: selection, end: selectionEnd, draft: rawInput });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (readOnly) {
      if (event.key === 'Escape' && containEscape) event.stopPropagation();
      return;
    }
    if (isImeConfirm(event.nativeEvent) || composing || composingRef.current) return;

    if (onKeyDown) {
      const liveSelection = readSelectionFrom(event.currentTarget);
      const context: FormulaKeyContext = {
        draft: draftRef.current,
        selection: liveSelection,
        suggestionsOpen,
        setDraft: (next, selection, direction) => {
          applyDraft(next, selection, direction ?? 'none');
        },
        focusAt: (position, end, direction) => {
          focusAt(position, end, direction ?? 'none');
        },
        dismissSuggestions: () => {
          setDismissedDraft(draftRef.current);
        },
      };
      if (onKeyDown(event, context) === true) return;
    }

    if (event.key === 'F1' && onOpenBrowser) {
      event.preventDefault();
      event.stopPropagation();
      openBrowser();
      return;
    }

    if (suggestionsOpen) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        event.stopPropagation();
        menuRef.current?.moveHighlight(event.key === 'ArrowDown' ? 1 : -1);
        return;
      }
      if ((event.key === 'Enter' || event.key === 'Tab') && !event.shiftKey) {
        if (menuRef.current?.activateHighlighted()) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        setDismissedDraft(draft);
        return;
      }
    }

    if (event.key === 'Enter') {
      if (wrap && event.shiftKey) {
        // A wrapping editor is still one expression: Shift+Enter adds no newline.
        event.preventDefault();
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (previewError && blockCommitOnError) return;
      commitDraft('stay');
      return;
    }

    if (event.key === 'Tab') {
      const movement = event.shiftKey ? 'shift-tab' : 'tab';
      if (previewError && blockCommitOnError) {
        // Keep invalid drafts in place for correction instead of committing.
        event.preventDefault();
        return;
      }
      if (commitOnTab) {
        event.preventDefault();
        event.stopPropagation();
        commitDraft(movement);
      } else {
        // Let native Tab move focus; blur commits with the movement hint.
        pendingMovementRef.current = movement;
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      if (containEscape) event.stopPropagation();
      cancelRef.current = true;
      lastCommittedDraftRef.current = null;
      resetDraft();
      onCancel?.();
      inputRef.current?.blur();
    }
  };

  const handleBlur = () => {
    // Swapping input ↔ textarea detaches the old node; its blur is not a real
    // close (the swap hook restores focus on the new node).
    if (wrapField.isSwapping()) return;
    noteFocusChange();
    const browserHoldsFocus = browserOpenRef.current || browserOpen === true;
    if (browserHoldsFocus) return;
    focusedRef.current = false;
    setFocused(false);
    setDismissedDraft(null);
    if (readOnly) {
      resetDraft();
      return;
    }
    if (cancelRef.current) {
      cancelRef.current = false;
      const next = preserveEntryPrefix ? String(value ?? '').trim() : stripFormulaEntryPrefix(value);
      draftRef.current = next;
      caretRef.current = next.length;
      selectionRef.current = { start: next.length, end: next.length };
      selectionDirRef.current = 'none';
      setDraft(next);
      setCaret(next.length);
      return;
    }
    // Enter/Tab handled above may close/unmount or move focus; never call the
    // host commit twice for the same unchanged draft.
    if (lastCommittedDraftRef.current === draftRef.current) return;
    const movement = pendingMovementRef.current;
    pendingMovementRef.current = 'stay';
    const freshPreview = preview ? preview(draftRef.current) : null;
    if (freshPreview?.error && blockCommitOnError) return;
    commitDraft(movement);
  };

  const fieldChrome = bare
    ? 'ui-touch-editable w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none'
    : inputCls('md');
  const paddingStyle: React.CSSProperties = onOpenBrowser ? { paddingRight: `${icon.box + 8}px` } : {};
  const overlayTextStyle: React.CSSProperties = hasReferenceOverlay
    ? {
      color: 'transparent',
      caretColor: inputStyle?.caretColor ?? inputStyle?.color ?? 'var(--ui-input-text)',
    }
    : {};
  const fieldInlineStyle: React.CSSProperties = {
    ...(bare ? bareTextStyle : inputSize),
    ...inputStyle,
    ...paddingStyle,
    ...overlayTextStyle,
    ...(useTextarea ? { resize: 'none', overflowWrap: 'anywhere', wordBreak: 'break-word' } : {}),
  };
  const mirrorBoxStyle: React.CSSProperties = {
    ...(bare ? bareTextStyle : inputSize),
    ...inputStyle,
    ...paddingStyle,
    background: 'transparent',
    borderColor: 'transparent',
    boxShadow: 'none',
    outline: 'none',
  };
  const mirrorInnerStyle: React.CSSProperties = useTextarea
    ? { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', wordBreak: 'break-word' }
    : { whiteSpace: 'pre', width: 'max-content' };
  const mirror = hasReferenceOverlay
    ? {
      segments: decorationSegments,
      boxRef: mirrorBoxRef,
      innerRef: mirrorInnerRef,
      boxClassName: `${fieldChrome} ${inputClassName} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${useTextarea ? 'whitespace-pre-wrap' : ''}`,
      boxStyle: mirrorBoxStyle,
      innerStyle: mirrorInnerStyle,
    }
    : null;

  return (
    <div
      data-formula-input-root
      data-formula-field
      {...(testId ? { 'data-testid': testId } : {})}
      className={`relative inline-flex flex-col gap-1 ${className}`}
      onMouseDown={event => {
        // Clicking the field chrome (including the book button) must not blur
        // the input before the caret/selection is read.
        if (event.target !== inputRef.current) event.preventDefault();
      }}
    >
      <FormulaFieldCore
        anchorRef={anchorRef}
        fieldBoxRef={fieldBoxRef}
        leading={leading}
        useTextarea={useTextarea}
        bare={bare}
        fieldChrome={fieldChrome}
        inputClassName={inputClassName}
        fieldInlineStyle={fieldInlineStyle}
        mirror={mirror}
        input={{
          value: draft,
          readOnly,
          ariaLabel,
          placeholder,
          suggestionsOpen,
          previewError,
          previewDescribesError,
          errorId,
          onChange: handleChange,
          onKeyDown: handleKeyDown,
          onKeyUp: syncCaret,
          onClick: syncCaret,
          onSelect: syncCaret,
          onScroll: syncMirrorScroll,
          onCompositionStart: () => { composingRef.current = true; setComposing(true); setDismissedDraft(null); },
          onCompositionEnd: () => { composingRef.current = false; setComposing(false); syncCaret(); },
          onFocus: () => {
            noteFocusChange();
            if (readOnly) return;
            focusedRef.current = true;
            setFocused(true);
            setDismissedDraft(null);
            lastCommittedDraftRef.current = null;
            cancelRef.current = false;
            if (browserOpen !== true) browserOpenRef.current = false;
            syncCaret();
            revealOnFocus();
          },
          onBlur: handleBlur,
        }}
        setInputNode={setInputNode}
        icon={icon}
        showBookButton={!!onOpenBrowser}
        readOnly={readOnly}
        onBookClick={openBrowser}
      />

      {previewPlacement === 'below' && showPreviewRow && previewData && (
        <FormulaPreviewContent
          preview={previewData}
          errorId={errorId}
          errorIsResult={errorIsResult}
          placement="below"
        />
      )}

      <FormulaPreviewPopover
        open={popoverOpen}
        anchorRef={anchorRef}
        preview={previewData}
        errorId={errorId}
        errorIsResult={errorIsResult}
      />

      {suggestionsOpen && suggestionResult && (
        <FormulaSuggestionMenu
          menuKey={menuKey}
          menuRef={menuRef}
          anchorRef={anchorRef}
          suggestionResult={suggestionResult}
          searchItems={searchItems}
          searchGroups={searchGroups}
          panelWidth={panelWidth}
          menuMaxHeight={menuMaxHeight}
          renderSuggestion={renderSuggestion}
          onSelectSuggestion={applySuggestion}
          onDismiss={() => setDismissedDraft(draft)}
        />
      )}
    </div>
  );
}
