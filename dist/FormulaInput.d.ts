import React from 'react';
import { type FormulaReferenceDecoration, type FormulaSuggestion, type FormulaSuggestionProvider } from './formulaEditing';
export interface FormulaPreview {
    /** Evaluated result shown beside the draft (or an error display string). */
    result: string;
    detail?: string;
    error?: string;
    /** Optional inline relative/arithmetic equation parts. */
    equation?: {
        left: string;
        right: string;
        result: string;
    };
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
    insert(text: string, range?: {
        start: number;
        end: number;
    } | null): void;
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
export declare function FormulaInput({ ref, value, onCommit, onDraftChange, onCancel, onEntryTrigger, onOpenBrowser, browserOpen, suggestions, onSuggestionApplied, preview, decorate, showPreview, blockCommitOnError, commitOnTab, containEscape, readOnly, ariaLabel, placeholder, autoFocus, className, inputClassName, panelWidth, testId, }: FormulaInputProps): React.JSX.Element;
