import React from 'react';
import { type TokenItem, type TokenMeta } from './TokenExtension';
import { type TokenPartActivation } from './TokenCompoundExtension';
export interface RichTextEditorHandle {
    /** Runs a formatting command on the current selection. `opts.focus === false`
     *  applies WITHOUT stealing focus (toolbar inputs that must stay focused
     *  while typing commit live, e.g. the app's font-size number box). */
    exec: (command: string, value?: string, opts?: {
        focus?: boolean;
    }) => void;
    /** Focuses the editor. `position` places the caret at the start/end of the
     *  current textblock (TipTap's focus command) — consumers entering edit mode
     *  use it to land the caret where typing continues. */
    focus: (position?: 'start' | 'end') => void;
    /** Inserts a `{{key}}` token node at the caret. */
    insertToken: (key: string) => void;
    /** Rewrites the LAST-SELECTED token chip's key (e.g. adding `|`-item
     *  options) — targets exactly the chip reported via `onSelectionChange`,
     *  never a sibling with the same key. Repeatable: the target position is
     *  remapped through transactions, and no focus steal (panel inputs keep
     *  their focus while the chip updates live). */
    replaceToken: (newKey: string) => void;
    /** Paints/clears a ghost highlight over the current non-empty text selection
     *  while a consumer control (e.g. the font-size box) holds focus. */
    holdSelectionHighlight: (held: boolean) => void;
    /** Opens the consumer picker for the linked attribute part at `pos` (or the
     *  current selected/range-attached part). Same command as Enter. */
    activateTokenPart: (pos?: number) => boolean;
    /** Cancels the active part, restores the selection/focus saved at activation
     *  (and notifies the consumer via `onTokenPartCancel`). */
    cancelTokenActivation: () => void;
    /** Replaces the active/selected/`pos` token's stored key in ONE undo step,
     *  keeping the chip selected (the consumer picker's commit path). */
    replaceTokenPart: (key: string, pos?: number) => boolean;
}
/** Formatting state at the caret/selection — drives the toolbar's toggle lighting. */
export interface RichTextState {
    bold: boolean;
    italic: boolean;
    underline: boolean;
    strike: boolean;
    link: boolean;
    color: string;
    /** `textStyle` mark attrs at the caret ('' = no run override). */
    fontFamily: string;
    fontSize: string;
    /** `reportTextStyle` mark attr at the caret ('' = no linked style). */
    textStyle: string;
    /** True when the selection is a non-empty range (the toolbar then styles
     *  the RUN; a collapsed caret styles the consumer's whole-object default). */
    hasSelection: boolean;
    /** The ranged selection spans different values (Word-style "Mixed"). */
    fontFamilyMixed: boolean;
    fontSizeMixed: boolean;
    textStyleMixed: boolean;
}
export declare const RICH_TEXT_STATE_IDLE: RichTextState;
export interface RichTextEditorProps {
    value: string;
    onChange: (html: string) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    /** Accessible NAME for the editable region (no visible label is rendered —
     *  the consumer owns layout). `labelledBy` wins when both are set. */
    label?: string;
    /** Id of a visible node that names the editor (takes precedence over `label`). */
    labelledBy?: string;
    /** Fired whenever the caret/selection moves or formatting changes. */
    onStateChange?: (state: RichTextState) => void;
    /** Resolves a stored token key to its chip meta (label + color). */
    resolveToken?: (key: string) => TokenMeta | null;
    /** Items for the `@` token autocomplete, filtered by the current query. */
    suggestionItems?: (query: string) => TokenItem[];
    /** Items for the `.` attribute autocomplete — fired when `.` is typed
     *  IMMEDIATELY after a token chip. `chipKey` is the chip's stored key; each
     *  returned item's `key` is the FULL key of a SECOND token atom inserted
     *  directly after the chip (e.g. `crew.bob` → append `crew.bob.phone`).
     *  The two chips stay independent — either can be selected and deleted. */
    attributeItems?: (chipKey: string, query: string) => TokenItem[];
    /** Fired when a token chip is clicked: its key, viewport rect and document
     *  position. Pair with the handle's `replaceToken` for targeted edits. */
    onTokenClick?: (key: string, rect: DOMRect, pos: number) => void;
    /** Fired whenever the selected-chip state CHANGES: the chip's key + doc
     *  position when a token chip is selected, or `null` when the selection
     *  leaves the chip. Drives target-aware chip property editors — the panel
     *  shows while a chip is selected and hides on deselect. */
    onSelectionChange?: (sel: {
        key: string;
        pos: number;
    } | null) => void;
    /** Consumer relationship predicate for compound tokens: does `rightKey`
     *  attach to `leftKey` (e.g. `crew.bob` → `crew.bob.phone`)? Unrelated
     *  adjacent atoms never join visually or navigate as one. */
    tokenRelationship?: (leftKey: string, rightKey: string) => boolean;
    /** Fired when a linked attribute part requests activation (Enter on a
     *  selected attribute/whole compound, second tap, or `activateTokenPart`).
     *  Open the consumer picker anchored at `part.anchor`. */
    onTokenPartActivate?: (part: TokenPartActivation) => void;
    /** Fired when activation is cancelled (`cancelTokenActivation`). */
    onTokenPartCancel?: () => void;
    /** RM-481 trial: mark real spaces at the active token boundary with an
     *  editing-only underline (never stored, copied or printed). */
    markBoundarySpaces?: boolean;
}
declare const RichTextEditor: React.ForwardRefExoticComponent<RichTextEditorProps & React.RefAttributes<RichTextEditorHandle>>;
export default RichTextEditor;
