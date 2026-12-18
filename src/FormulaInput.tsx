"use client";

import React, { useCallback, useEffect, useId, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { SearchMenu, type SearchMenuHandle } from './SearchMenu';
import type { SearchMenuItem, SearchMenuGroup } from './searchMenuModel';
import { inputCls } from './input';
import { useIconButtonSize } from './device';
import { isImeConfirm } from './ime';
import {
  formulaDecorationSegments,
  formulaFragmentAt,
  insertFormulaText,
  stripFormulaEntryPrefix,
  type FormulaReferenceDecoration,
  type FormulaSuggestion,
  type FormulaSuggestionProvider,
} from './formulaEditing';

export interface FormulaPreview {
  /** Evaluated result shown beside the draft (or an error display string). */
  result: string;
  detail?: string;
  error?: string;
  /** Optional inline relative/arithmetic equation parts. */
  equation?: { left: string; right: string; result: string };
}

export interface FormulaInputCommitInfo {
  /** False when the committed expression still equals the controlled `value`. */
  changed: boolean;
  /** Tab/Enter navigation hint for grid hosts (default `'stay'`). */
  movement: 'stay' | 'tab' | 'shift-tab';
}

/** Imperative insertion used by a host function browser or toolbar. */
export interface FormulaInputHandle {
  /** Insert text at the caret (or replace range) and restore focus/caret. */
  insert(text: string, range?: { start: number; end: number } | null): void;
  /** Refocus the input at the current caret. */
  focus(): void;
  getDraft(): string;
  getCaret(): number;
}

export interface FormulaInputProps {
  ref?: React.Ref<FormulaInputHandle>;
  /** Controlled canonical expression (leading `=` is never stored). */
  value: string;
  onCommit(expression: string, info: FormulaInputCommitInfo): void;
  onDraftChange?(draft: string): void;
  onCancel?(): void;
  /** Called when a typed leading `=` was consumed to start a fresh expression. */
  onEntryTrigger?(): void;
  /** Opens the host function/reference browser; also bound to F1 + book button. */
  onOpenBrowser?(): void;
  /** True while the host browser dialog is open (suspends blur commit and
   *  restores focus/caret when it closes). */
  browserOpen?: boolean;
  /** Suggestion provider (host catalog or a custom `@`/unit resolver). */
  suggestions?: FormulaSuggestionProvider;
  onSuggestionApplied?(suggestion: FormulaSuggestion, draft: string): void;
  /** Host preview/error callback for the live draft. */
  preview?(draft: string): FormulaPreview | null;
  /** Host reference decorations; cleared on error drafts/close. */
  decorate?(draft: string): readonly FormulaReferenceDecoration[];
  /** Show inline result/detail row (errors always render accessibly). */
  showPreview?: boolean;
  /** Block Enter/Tab commit while preview returns an error (default true). */
  blockCommitOnError?: boolean;
  /** Prevent Tab's native move and report `movement` (Glide/cell hosts). */
  commitOnTab?: boolean;
  /** Keep Escape from bubbling to an enclosing modal while cancelling. */
  containEscape?: boolean;
  readOnly?: boolean;
  ariaLabel?: string;
  placeholder?: string;
  autoFocus?: boolean;
  className?: string;
  inputClassName?: string;
  panelWidth?: number | string;
  testId?: string;
}

function toSearchItem(suggestion: FormulaSuggestion): SearchMenuItem {
  return {
    id: suggestion.id,
    label: suggestion.label,
    ...(suggestion.detail ? { detail: suggestion.detail } : {}),
    ...(suggestion.group ? { group: suggestion.group } : {}),
    ...(suggestion.disabled ? { disabled: true } : {}),
    ...(suggestion.keywords ? { keywords: suggestion.keywords } : {}),
  };
}

/**
 * Controlled plain-text formula field. The host owns evaluation, catalog,
 * stable references, formatting and commit; the field owns:
 * - plain text input with IME-safe Enter handling (`isImeConfirm`),
 * - caret insertion + suggestion list via the shared `SearchMenu` panel,
 * - optional function/reference browser hook (button + F1),
 * - live preview/error display with `aria-invalid` + `role="alert"`,
 * - reference decoration overlay from a host callback (cleared on error/close),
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
  preview,
  decorate,
  showPreview = true,
  blockCommitOnError = true,
  commitOnTab = false,
  containEscape = false,
  readOnly = false,
  ariaLabel,
  placeholder,
  autoFocus = false,
  className = '',
  inputClassName = '',
  panelWidth = 'min(440px, calc(100vw - 16px))',
  testId,
}: FormulaInputProps) {
  const initial = stripFormulaEntryPrefix(value);
  const [draft, setDraft] = useState(initial);
  const [caret, setCaret] = useState(initial.length);
  const [focused, setFocused] = useState(false);
  const [composing, setComposing] = useState(false);
  const [dismissedDraft, setDismissedDraft] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<SearchMenuHandle>(null);
  const cancelRef = useRef(false);
  const browserOpenRef = useRef(browserOpen === true);
  const restoreBrowserFocusRef = useRef(false);
  const prevBrowserOpenRef = useRef(browserOpen === true);
  const savedBrowserCaretRef = useRef(initial.length);
  const pendingMovementRef = useRef<'stay' | 'tab' | 'shift-tab'>('stay');
  const lastCommittedDraftRef = useRef<string | null>(null);
  const draftRef = useRef(draft);
  draftRef.current = draft;
  const caretRef = useRef(caret);
  caretRef.current = caret;
  const errorId = useId();
  const icon = useIconButtonSize();

  useEffect(() => {
    if (!focused && !browserOpen) {
      const next = stripFormulaEntryPrefix(value);
      setDraft(next);
      setCaret(next.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, focused]);

  useEffect(() => {
    if (readOnly) {
      setFocused(false);
      const next = stripFormulaEntryPrefix(value);
      setDraft(next);
      setCaret(next.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [readOnly]);

  useEffect(() => {
    if (autoFocus && !readOnly) {
      const el = inputRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(draft.length, draft.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const isOpen = browserOpen === true;
    browserOpenRef.current = isOpen;
    if (prevBrowserOpenRef.current && !isOpen && restoreBrowserFocusRef.current) {
      restoreBrowserFocusRef.current = false;
      requestAnimationFrame(() => {
        const el = inputRef.current;
        if (!el || !el.isConnected) return;
        el.focus();
        const at = Math.min(savedBrowserCaretRef.current, el.value.length);
        el.setSelectionRange(at, at);
        setCaret(at);
      });
    }
    prevBrowserOpenRef.current = isOpen;
  }, [browserOpen]);

  const syncCaret = () => {
    const el = inputRef.current;
    if (el) setCaret(el.selectionStart ?? el.value.length);
  };

  const resetDraft = useCallback(() => {
    const next = stripFormulaEntryPrefix(value);
    setDraft(next);
    setCaret(next.length);
    lastCommittedDraftRef.current = null;
    setDismissedDraft(null);
    onDraftChange?.(next);
    requestAnimationFrame(() => {
      const el = inputRef.current;
      // Only restore the caret while this input still owns focus: a cancel
      // that blurs synchronously must not race a later focus/fill (iPadOS)
      // and collapse its selection to the end.
      if (!el || el.ownerDocument.activeElement !== el) return;
      el.setSelectionRange(next.length, next.length);
    });
  }, [onDraftChange, value]);

  const commitDraft = useCallback((movement: 'stay' | 'tab' | 'shift-tab' = 'stay') => {
    if (cancelRef.current) return;
    const expression = stripFormulaEntryPrefix(draftRef.current);
    const changed = expression !== value;
    lastCommittedDraftRef.current = draftRef.current;
    if (changed) {
      setDraft(expression);
      onDraftChange?.(expression);
    }
    onCommit(expression, { changed, movement });
  }, [onCommit, onDraftChange, value]);

  const openBrowser = useCallback(() => {
    if (readOnly || !onOpenBrowser) return;
    savedBrowserCaretRef.current = caret;
    browserOpenRef.current = true;
    restoreBrowserFocusRef.current = true;
    onOpenBrowser();
  }, [caret, onOpenBrowser, readOnly]);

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
    savedBrowserCaretRef.current = result.caret;
    setDraft(result.next);
    setCaret(result.caret);
    setDismissedDraft(null);
    lastCommittedDraftRef.current = null;
    onDraftChange?.(result.next);
    requestAnimationFrame(() => {
      const input = inputRef.current;
      if (!input) return;
      input.focus();
      const at = Math.min(result.caret, input.value.length);
      input.setSelectionRange(at, at);
    });
    return result.next;
  }, [onDraftChange, readOnly]);

  useImperativeHandle(ref, () => ({
    insert(text, range) {
      applyInsert(text, range ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const el = inputRef.current;
        if (!el || !el.isConnected) return;
        el.focus();
        const at = Math.min(caretRef.current, el.value.length);
        el.setSelectionRange(at, at);
      });
    },
    getDraft: () => draftRef.current,
    getCaret: () => caretRef.current,
  }), [applyInsert]);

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
  const searchItems = useMemo(
    () => (suggestionResult?.items ?? []).map(toSearchItem),
    [suggestionResult],
  );
  const searchGroups = useMemo<SearchMenuGroup[]>(
    () => (suggestionResult?.groups ?? []).map(group => ({ key: group.key, label: group.label })),
    [suggestionResult],
  );
  const suggestionsOpen = !!suggestionResult && searchItems.length > 0;
  const suggestionQuery = suggestionResult?.query ?? '';
  const menuKey = `${suggestionQuery}:${searchItems.map(item => item.id).join('|')}`;

  const previewData = !readOnly && (focused || browserOpen) && preview ? preview(draft) : null;
  const previewError = previewData?.error;

  const decorationSegments = useMemo(() => {
    if (!decorate || readOnly || previewError || !draft) return [];
    return formulaDecorationSegments(draft, decorate(draft), { valid: true });
  }, [decorate, draft, previewError, readOnly]);
  const hasReferenceOverlay = decorationSegments.some(segment => segment.kind === 'reference');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (readOnly) return;
    const rawInput = event.target.value;
    let selection = event.target.selectionStart ?? rawInput.length;
    setDismissedDraft(null);
    lastCommittedDraftRef.current = null;
    // A typed leading `=` starts a fresh expression and is never stored.
    if (rawInput.startsWith('=')) {
      const expression = rawInput.slice(1);
      const nextCaret = Math.max(0, Math.min(expression.length, selection - 1));
      setDraft(expression);
      setCaret(nextCaret);
      onDraftChange?.(expression);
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
    setDraft(rawInput);
    setCaret(selection);
    onDraftChange?.(rawInput);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (readOnly) {
      if (event.key === 'Escape' && containEscape) event.stopPropagation();
      return;
    }
    if (isImeConfirm(event.nativeEvent) || composing) return;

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
      if (((event.key === 'Enter') || event.key === 'Tab') && !event.shiftKey) {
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
    const browserHoldsFocus = browserOpenRef.current || browserOpen === true;
    if (browserHoldsFocus) return;
    setFocused(false);
    setDismissedDraft(null);
    if (readOnly) {
      resetDraft();
      return;
    }
    if (cancelRef.current) {
      cancelRef.current = false;
      const next = stripFormulaEntryPrefix(value);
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

  const inputStyle: React.CSSProperties = {
    ...(hasReferenceOverlay ? { color: 'transparent', caretColor: 'var(--ui-input-text)' } : {}),
    ...(onOpenBrowser ? { paddingRight: `${icon.box + 8}px` } : {}),
  };

  const errorIsResult = !!previewData?.error && previewData.error === previewData.result;
  const showPreviewRow = !!previewData && (showPreview || !!previewData.error);

  return (
    <div
      data-formula-input-root
      {...(testId ? { 'data-testid': testId } : {})}
      className={`relative inline-flex flex-col gap-1 ${className}`}
      onMouseDown={event => {
        // Clicking the field chrome (including the book button) must not blur
        // the input before the caret/selection is read.
        if (event.target !== inputRef.current) event.preventDefault();
      }}
    >
      <div ref={anchorRef} className="relative inline-flex w-full items-center">
        {hasReferenceOverlay && (
          <div
            aria-hidden="true"
            data-formula-decorations
            className={`${inputCls('md')} pointer-events-none absolute inset-0 select-none whitespace-pre overflow-hidden border-transparent bg-transparent`}
            style={{ paddingRight: onOpenBrowser ? `${icon.box + 8}px` : undefined }}
          >
            {decorationSegments.map(segment => (
              segment.kind === 'reference' && segment.decoration ? (
                <span
                  key={`${segment.start}:${segment.end}`}
                  data-formula-reference={segment.decoration.id ?? ''}
                  className={segment.decoration.className}
                  title={segment.decoration.title}
                  style={{
                    ...(segment.decoration.color ? { color: segment.decoration.color } : {}),
                    ...(segment.decoration.backgroundColor ? { backgroundColor: segment.decoration.backgroundColor } : {}),
                    borderRadius: 2,
                    boxDecorationBreak: 'clone',
                    WebkitBoxDecorationBreak: 'clone',
                  }}
                >
                  {segment.text}
                </span>
              ) : (
                <span key={`${segment.start}:${segment.end}`}>{segment.text}</span>
              )
            ))}
          </div>
        )}
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={suggestionsOpen}
          aria-autocomplete="list"
          aria-invalid={previewError ? true : undefined}
          aria-describedby={previewError ? errorId : undefined}
          value={draft}
          readOnly={readOnly}
          placeholder={placeholder}
          spellCheck={false}
          autoComplete="off"
          className={`${inputCls('md')} relative w-full ${inputClassName}`}
          style={inputStyle}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onKeyUp={syncCaret}
          onClick={syncCaret}
          onSelect={syncCaret}
          onCompositionStart={() => { setComposing(true); setDismissedDraft(null); }}
          onCompositionEnd={() => { setComposing(false); syncCaret(); }}
          onFocus={() => {
            if (readOnly) return;
            setFocused(true);
            setDismissedDraft(null);
            lastCommittedDraftRef.current = null;
            cancelRef.current = false;
            if (browserOpen !== true) browserOpenRef.current = false;
            syncCaret();
          }}
          onBlur={handleBlur}
        />
        {onOpenBrowser && (
          <button
            type="button"
            disabled={readOnly}
            aria-label="Formula browser"
            title="Formula browser (F1)"
            aria-keyshortcuts="F1"
            data-formula-book
            onMouseDown={event => {
              if (readOnly) return;
              event.preventDefault();
              event.stopPropagation();
            }}
            onClick={event => {
              if (readOnly) return;
              event.preventDefault();
              event.stopPropagation();
              openBrowser();
            }}
            className="absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none"
            style={{ width: icon.box, height: icon.box }}
          >
            <BookOpen size={icon.icon} strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>

      {showPreviewRow && previewData && (
        <div
          data-formula-preview
          data-formula-error={previewError ? 'true' : 'false'}
          className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug"
        >
          {previewData.equation && (
            <span className="tabular-nums text-[color:var(--ui-text-muted)]" data-formula-equation>
              {previewData.equation.left} {previewData.equation.right} → {previewData.equation.result}
            </span>
          )}
          <span
            data-formula-result
            {...(errorIsResult ? { id: errorId, role: 'alert' } : {})}
            className={previewError ? 'font-semibold text-red-600 dark:text-red-400' : 'font-semibold text-[color:var(--ui-text-strong)]'}
          >
            {previewData.result}
          </span>
          {previewData.error && !errorIsResult && (
            <span id={errorId} role="alert" className="text-red-600 dark:text-red-400">
              {previewData.error}
            </span>
          )}
          {previewData.detail && (
            <span data-formula-detail className="break-words text-[color:var(--ui-text-muted)]">
              {previewData.detail}
            </span>
          )}
        </div>
      )}

      {suggestionsOpen && suggestionResult && (
        <SearchMenu
          key={menuKey}
          ref={menuRef}
          mode="inline"
          hideTrigger
          open
          anchorRef={anchorRef}
          placeholder="Formula suggestions"
          items={searchItems}
          groups={searchGroups}
          browseAll={suggestionResult.browseAll ?? searchGroups.length === 0}
          browseExpanded={suggestionResult.browseExpanded ?? (searchGroups.length > 0 && !suggestionResult.query)}
          expandableGroups={suggestionResult.expandableGroups ?? false}
          groupExpandMode="single"
          highlightOnOpen={suggestionResult.highlightOnOpen ?? suggestionQuery.trim().length > 0}
          query={suggestionQuery}
          panelWidth={panelWidth}
          maxMenuHeight={280}
          onOpenChange={nextOpen => {
            if (!nextOpen) setDismissedDraft(draft);
          }}
          onSelect={item => {
            const match = suggestionResult.items.find(candidate => candidate.id === item.id);
            if (match) applySuggestion(match);
          }}
        />
      )}
    </div>
  );
}
