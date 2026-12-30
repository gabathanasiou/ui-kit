import React from 'react';
import { type NumericAdapter, type NumericClassifyOptions, type NumericDraftKind, type NumericPlan } from './numericEntry';
export type NumericEntryMovement = 'stay' | 'next-row' | 'next-col' | 'prev-col';
export interface NumericEntryCommit {
    /** Raw draft text; hosts normalize through their existing transaction path. */
    draft: string;
    kind: NumericDraftKind | 'empty';
    status: NumericPlan['status'];
    /** Computed numeric result when valid (undefined for literal/formula). */
    value?: number;
    /** Storage-ready text when valid. */
    text?: string;
    computed: boolean;
    movement: NumericEntryMovement;
}
export interface NumericEntryFieldProps {
    /** Controlled draft text (the host owns drafts until commit). */
    value: string;
    onChange(next: string): void;
    adapter: NumericAdapter;
    /** Effective value of the cell being edited (captured before the edit).
     *  `0` is a valid snapshot; `null`/`undefined` means unknown. */
    baseValue?: number | null;
    /** Optional display label for the base value in equations. */
    baseLabel?: string;
    /** Classification override (explicit Math mode etc.). */
    classify?: NumericClassifyOptions;
    /** Called on Enter/Tab (or blur when `commitOnBlur`) with the raw draft.
     *  Invalid computed drafts are blocked before this when `blockInvalidComputed`. */
    onCommit?(info: NumericEntryCommit): void;
    onCancel?(): void;
    onKeyDown?(event: React.KeyboardEvent<HTMLTextAreaElement>): boolean | void;
    onBlur?(): void;
    autoFocus?: boolean;
    selectAllOnOpen?: boolean;
    readOnly?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    placeholder?: string;
    /** Bare cell-editing input: fills its Glide overlay cell with transparent
     *  chrome. Default is the kit's bordered token field. */
    bare?: boolean;
    className?: string;
    inputClassName?: string;
    inputStyle?: React.CSSProperties;
    /** Anchored popover preview (default) or inline row below the field. */
    previewPlacement?: 'popover' | 'below';
    /** Show the preview for a valid plain literal too (default false so plain
     *  numeric entry stays calm). */
    showLiteralPreview?: boolean;
    /** Enter movement for a valid literal (default `next-row`); computed
     *  arithmetic/adjustments stay on the cell. */
    literalEnterMovement?: 'next-row' | 'stay';
    /** Block Enter/Tab while a computed arithmetic/adjustment draft is invalid
     *  or incomplete (default true). Literal/formula text still commits so the
     *  host's validation surfaces its domain message. */
    blockInvalidComputed?: boolean;
    /** Commit on blur for standalone hosts (grid overlays let Glide own
     *  click-away commit; default false). */
    commitOnBlur?: boolean;
    testId?: string;
}
/**
 * Small optional numeric editor (roadmap 476). Plain typed values stay plain;
 * arithmetic (`500/2+500`), explicit adjustments (`*2`) and `CELL`/`ME`
 * snapshots preview through the shared numeric proposal path without the
 * formula book, catalogue, globals or stored formulas. Hosts supply the safe
 * evaluator and policy through `adapter`; Enter/Tab/Escape and focus ownership
 * stay with the field, while click-away/grid movement stays with the host.
 */
export declare function NumericEntryField({ value, onChange, adapter, baseValue, baseLabel, classify, onCommit, onCancel, onKeyDown, onBlur, autoFocus, selectAllOnOpen, readOnly, disabled, ariaLabel, placeholder, bare, className, inputClassName, inputStyle, previewPlacement, showLiteralPreview, literalEnterMovement, blockInvalidComputed, commitOnBlur, testId, }: NumericEntryFieldProps): React.JSX.Element;
export default NumericEntryField;
