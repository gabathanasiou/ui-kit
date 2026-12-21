import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, ReactNode, Ref } from 'react';
import type { SearchMenuItem } from './searchMenuModel';
import type {
  FormulaReferenceDecoration,
  FormulaSuggestion,
  FormulaSuggestionProvider,
} from './formulaEditing';

export interface FormulaPreview {
  /** Evaluated result shown beside the draft (or an error display string). */
  result: string;
  detail?: string;
  error?: string;
  /** Optional inline relative/arithmetic equation parts. */
  equation?: { left: string; right: string; result: string };
}

/** Where the live preview renders: the default inline row below the field or
 *  a viewport-clamped portal popover anchored to the field. */
export type FormulaPreviewPlacement = 'below' | 'popover';

export type FormulaSelectionDirection = 'forward' | 'backward' | 'none';

export interface FormulaSelection {
  start: number;
  end: number;
}

export interface FormulaSelectionChange extends FormulaSelection {
  draft: string;
}

/** Host keyboard hook context (compound reference/atom editing). */
export interface FormulaKeyContext {
  draft: string;
  selection: FormulaSelection;
  suggestionsOpen: boolean;
  /** Replace the draft (never commits) and restore focus/selection. */
  setDraft(next: string, selection?: FormulaSelection, direction?: FormulaSelectionDirection): void;
  /** Focus the input and set its selection. */
  focusAt(position: number, end?: number, direction?: FormulaSelectionDirection): void;
  /** Close the suggestion panel until the draft changes again. */
  dismissSuggestions(): void;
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
  getSelection(): FormulaSelection;
  /** Replace the draft (never commits) and restore focus/selection. */
  setDraft(next: string, selection?: FormulaSelection, direction?: FormulaSelectionDirection): void;
  /** Focus the input and set its selection. */
  focusAt(position: number, end?: number, direction?: FormulaSelectionDirection): void;
  /** Close the suggestion panel until the draft changes again. */
  dismissSuggestions(): void;
  /** Move the suggestion panel highlight (host-driven keyboard navigation). */
  moveHighlight(dir: 1 | -1): void;
  /** Activate the highlighted suggestion row; false when nothing is lit. */
  activateHighlighted(): boolean;
}

export interface FormulaInputProps {
  ref?: Ref<FormulaInputHandle>;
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
  /** Custom suggestion row content (label/detail layout); row chrome stays. */
  renderSuggestion?: (
    suggestion: FormulaSuggestion,
    state: { checked: boolean; disabled: boolean },
  ) => ReactNode;
  /** Host preview/error callback for the live draft. */
  preview?(draft: string): FormulaPreview | null;
  /** Host reference decorations; cleared on error drafts/readOnly/close. */
  decorate?(draft: string): readonly FormulaReferenceDecoration[];
  /** Show inline result/detail row (errors always render accessibly). */
  showPreview?: boolean;
  /** Preview placement: default `'below'` row; `'popover'` is an anchored
   *  viewport-clamped portal popover hidden while suggestions/browser are open. */
  previewPlacement?: FormulaPreviewPlacement;
  /** Clear reference decorations when the field loses focus (default true). */
  clearDecorationsOnBlur?: boolean;
  /** Block Enter/Tab commit while preview returns an error (default true). */
  blockCommitOnError?: boolean;
  /** Prevent Tab's native move and report `movement` (Glide/cell hosts). */
  commitOnTab?: boolean;
  /** Keep Escape from bubbling to an enclosing modal while cancelling. */
  containEscape?: boolean;
  /** Opt-in auto-grow/wrap mode: swaps input ↔ textarea as the draft wraps,
   *  grows up to `maxLines` (default 6) then scrolls. Single-line default. */
  wrap?: boolean;
  /** Max visible lines in wrap mode (default 6). */
  maxLines?: number;
  /** Chromeless input core for inline-grid overlays (no field border/padding). */
  bare?: boolean;
  /** Optional leading slot rendered before the input core (prefix / mode badge). */
  leading?: ReactNode;
  /** Extra inline styles merged onto the input/textarea and its mirror. */
  inputStyle?: CSSProperties;
  readOnly?: boolean;
  /** Keep a leading `=` in the controlled value/display/commit (hosts that
   *  display `=formula` vs numbers, e.g. Budget globals). Default consumes
   *  it as an entry trigger and never stores it. */
  preserveEntryPrefix?: boolean;
  ariaLabel?: string;
  placeholder?: string;
  autoFocus?: boolean;
  className?: string;
  inputClassName?: string;
  panelWidth?: number | string;
  /** Suggestion panel height cap (default 280). */
  menuMaxHeight?: number;
  /** Host key hook (runs before kit handling; return true when handled). */
  onKeyDown?: (
    event: ReactKeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
    context: FormulaKeyContext,
  ) => boolean | void;
  /** Caret/selection observation (host atom editing / saved carets). */
  onSelectionChange?(selection: FormulaSelectionChange): void;
  /** Live draft while editing; null when editing ends (blur/readOnly/unmount). */
  onEditingDraftChange?(draft: string | null): void;
  testId?: string;
}

export function toSearchItem(suggestion: FormulaSuggestion): SearchMenuItem {
  return {
    id: suggestion.id,
    label: suggestion.label,
    ...(suggestion.detail ? { detail: suggestion.detail } : {}),
    ...(suggestion.group ? { group: suggestion.group } : {}),
    ...(suggestion.disabled ? { disabled: true } : {}),
    ...(suggestion.keywords ? { keywords: suggestion.keywords } : {}),
  };
}

export function readSelectionFrom(el: HTMLInputElement | HTMLTextAreaElement): FormulaSelection {
  const start = el.selectionStart ?? el.value.length;
  const end = el.selectionEnd ?? start;
  return { start, end };
}

export function normalizeDirection(direction: string | null | undefined): FormulaSelectionDirection {
  return direction === 'forward' || direction === 'backward' ? direction : 'none';
}

export function clampSelection(selection: FormulaSelection, length: number): FormulaSelection {
  const start = Math.max(0, Math.min(Math.trunc(selection.start) || 0, length));
  const end = Math.max(start, Math.min(Math.trunc(selection.end) || 0, length));
  return { start, end };
}
