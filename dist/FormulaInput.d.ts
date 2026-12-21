import React from 'react';
import { type FormulaInputProps } from './formulaInputModel';
export type { FormulaPreview, FormulaPreviewPlacement, FormulaSelection, FormulaSelectionDirection, FormulaSelectionChange, FormulaKeyContext, FormulaInputCommitInfo, FormulaInputHandle, FormulaInputProps, } from './formulaInputModel';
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
export declare function FormulaInput({ ref, value, onCommit, onDraftChange, onCancel, onEntryTrigger, onOpenBrowser, browserOpen, suggestions, onSuggestionApplied, renderSuggestion, preview, decorate, showPreview, previewPlacement, clearDecorationsOnBlur, blockCommitOnError, commitOnTab, containEscape, wrap, maxLines, bare, leading, inputStyle, readOnly, preserveEntryPrefix, ariaLabel, placeholder, autoFocus, className, inputClassName, panelWidth, menuMaxHeight, onKeyDown, onSelectionChange, onEditingDraftChange, testId, }: FormulaInputProps): React.JSX.Element;
