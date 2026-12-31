import React from 'react';
import type { FormulaPreview } from '../formulaInputModel';
import { type DateTimeAdapter, type DateTimeFieldKind, type DateTimeFieldStatus } from './dateTimeEntry';
export type DateTimeEntryMovement = 'stay' | 'next' | 'prev';
export interface DateTimeEntryCommit<T> {
    /** Draft exactly as typed. */
    draft: string;
    kind: DateTimeFieldKind;
    status: DateTimeFieldStatus;
    /** Parsed / adjusted storage value (valid plain or typed Math). */
    value?: T;
    /** Host-formatted value display. */
    display?: string;
    /** Raw host text for `live` expressions or an empty clear (''). */
    raw: string;
    /** Typed Math replaced a host-declared linked base. */
    fixedOverride?: boolean;
    dayCarry?: number;
    movement: DateTimeEntryMovement;
}
export interface DateTimeEntryFieldProps<T> {
    /** Controlled draft text (the host owns drafts until commit). */
    value: string;
    onChange(next: string): void;
    /** Column/field kind: date, clock or duration. Supplies parse/adjust/format
     *  and optional anchor policy. */
    adapter: DateTimeAdapter<T>;
    /** Captured effective value for typed Math (`0` is valid; null/undefined =
     *  unknown/blank so Math rejects instead of inventing a base). */
    baseValue?: T | null;
    /** Allow a leading operator as Math without `=`. Off by default so signed
     *  live expressions (`+30m`) are never silently turned into adjustments. */
    directOperator?: boolean;
    /** Host live-expression policy (defaults to `adapter.anchor.keepsLiveExpression`). */
    keepsLiveExpression?: (draft: string) => boolean;
    /** The base value is linked/computed: Math replaces it with a fixed value. */
    baseIsLinked?: boolean;
    /** Host preview for a live expression (e.g. its resolved clock). */
    livePreview?: (draft: string) => FormulaPreview | null;
    onCommit?(info: DateTimeEntryCommit<T>): void;
    onCancel?(): void;
    onKeyDown?(event: React.KeyboardEvent<HTMLInputElement>): boolean | void;
    onBlur?(): void;
    onFocus?(): void;
    autoFocus?: boolean;
    selectAllOnOpen?: boolean;
    readOnly?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    placeholder?: string;
    /** Bare cell-editing input: transparent chrome that fills a Glide overlay. */
    bare?: boolean;
    /** `field` = token field box (default); `inline` = borderless app cell
     *  (tile/list rows); `bare` = transparent Glide overlay cell. */
    variant?: 'field' | 'inline' | 'bare';
    className?: string;
    inputClassName?: string;
    inputStyle?: React.CSSProperties;
    /** Anchored popover preview (default) or inline row under the field. */
    previewPlacement?: 'popover' | 'below';
    /** Preview only while focused (calm forms) or whenever a preview exists. */
    showPreviewWhen?: 'always' | 'focused';
    /** Show a normalized preview for valid plain input (not just Math). */
    showLiteralPreview?: boolean;
    /** Commit on blur for standalone hosts (grid overlays close themselves). */
    commitOnBlur?: boolean;
    /** 'native' lets Tab move focus normally; 'move' commits and reports the
     *  requested movement (Glide cell editing). */
    tabBehavior?: 'native' | 'move';
    /** Movement reported when Enter commits (default 'stay'). */
    enterMovement?: DateTimeEntryMovement;
    testId?: string;
}
/**
 * Standalone typed date / clock / duration entry (roadmap 477).
 *
 * Reuses the 476 preview/commit interaction with the 477 typed adapters
 * instead of a numeric grammar: plain entry parses strictly through the
 * adapter (empty, valid zero and invalid stay distinct), `=` enters typed
 * Math (`08:00 + 2h 5m → 10:05` preview, Enter applies once, Escape cancels)
 * and host-declared live expressions stay raw outside Math. Storage and
 * display preferences belong to the host; the component never persists.
 */
export declare function DateTimeEntryField<T>({ value, onChange, adapter, baseValue, directOperator, keepsLiveExpression, baseIsLinked, livePreview, onCommit, onCancel, onKeyDown, onBlur, onFocus, autoFocus, selectAllOnOpen, readOnly, disabled, ariaLabel, placeholder, bare, variant, className, inputClassName, inputStyle, previewPlacement, showPreviewWhen, showLiteralPreview, commitOnBlur, tabBehavior, enterMovement, testId, }: DateTimeEntryFieldProps<T>): React.JSX.Element;
export default DateTimeEntryField;
