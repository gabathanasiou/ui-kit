"use client";

import React, { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { isImeConfirm } from '../ime';
import { inputCls, useInputSize } from '../input';
import { TOUCH_EDITABLE_FONT, useCoarseTokens } from '../coarseTokens';
import { FormulaPreviewContent, FormulaPreviewPopover } from '../FormulaPreviewPopover';
import type { FormulaPreview } from '../formulaInputModel';
import {
  dateTimeFieldPreview,
  planDateTimeFieldEntry,
  type DateTimeAdapter,
  type DateTimeFieldKind,
  type DateTimeFieldPlan,
  type DateTimeFieldStatus,
} from './dateTimeEntry';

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

function toFormulaPreview<T>(
  plan: DateTimeFieldPlan<T>,
  adapter: DateTimeAdapter<T>,
  options: {
    showLiteralPreview: boolean;
    baseLabel?: string;
    livePreview?: (draft: string) => FormulaPreview | null;
  },
): { preview: FormulaPreview | null; error: boolean } {
  if (plan.kind === 'live') {
    const live = options.livePreview?.(plan.draft) ?? null;
    return { preview: live, error: !!live?.error };
  }
  const model = dateTimeFieldPreview(plan, adapter, {
    showLiteralPreview: options.showLiteralPreview,
    ...(options.baseLabel !== undefined ? { baseLabel: options.baseLabel } : {}),
  });
  if (!model) return { preview: null, error: false };
  if (model.status === 'invalid') {
    const message = model.error ?? model.text;
    return { preview: { result: message, error: message }, error: true };
  }
  if (model.status === 'incomplete') {
    return {
      preview: {
        result: model.result ?? '…',
        ...(model.equation ? { equation: model.equation } : {}),
        ...(model.detail ? { detail: model.detail } : {}),
      },
      error: false,
    };
  }
  if (model.equation) {
    return {
      preview: {
        result: model.result ?? '',
        equation: model.equation,
        ...(model.detail ? { detail: model.detail } : {}),
      },
      error: false,
    };
  }
  return {
    preview: {
      result: model.result ?? model.text,
      ...(model.detail ? { detail: model.detail } : {}),
    },
    error: false,
  };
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
export function DateTimeEntryField<T>({
  value,
  onChange,
  adapter,
  baseValue,
  directOperator = false,
  keepsLiveExpression,
  baseIsLinked = false,
  livePreview,
  onCommit,
  onCancel,
  onKeyDown,
  onBlur,
  onFocus,
  autoFocus = false,
  selectAllOnOpen = false,
  readOnly = false,
  disabled = false,
  ariaLabel = 'Value',
  placeholder,
  bare = false,
  variant,
  className,
  inputClassName,
  inputStyle,
  previewPlacement = 'popover',
  showPreviewWhen = 'always',
  showLiteralPreview = false,
  commitOnBlur = false,
  tabBehavior = 'native',
  enterMovement = 'stay',
  testId,
}: DateTimeEntryFieldProps<T>) {
  const tokens = useCoarseTokens();
  const inputMd = useInputSize('md');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const committedRef = useRef(false);
  const cancelBlurRef = useRef(false);
  const [focused, setFocused] = useState(false);
  const errorId = useId();

  const plan = useMemo(
    () => planDateTimeFieldEntry(adapter, baseValue ?? null, value, {
      directOperator,
      ...(keepsLiveExpression ? { keepsLiveExpression } : {}),
      baseIsLinked,
    }),
    [adapter, baseValue, value, directOperator, keepsLiveExpression, baseIsLinked],
  );

  const baseLabel = useMemo(
    () => (baseValue === null || baseValue === undefined ? undefined : adapter.format(baseValue)),
    [adapter, baseValue],
  );

  const formulaPreview = toFormulaPreview(plan, adapter, {
    showLiteralPreview,
    ...(baseLabel !== undefined ? { baseLabel } : {}),
    ...(livePreview ? { livePreview } : {}),
  });
  // Focusing an unchanged plain value stays calm — no preview echoing the
  // value already in the field; a normalised entry or a changed value previews.
  const unchangedLiteral = plan.kind === 'plain'
    && plan.status === 'valid'
    && baseValue !== null
    && baseValue !== undefined
    && Object.is(plan.value, baseValue);
  const preview = unchangedLiteral ? null : formulaPreview.preview;
  const previewIsError = formulaPreview.error;

  // A focused-only preview hides calm helper text after blur, but an error or
  // unfinished draft stays attached to the invalid input until the host
  // clears/reverts it.
  const hasDraftIssue = plan.status === 'invalid' || plan.status === 'incomplete';
  const previewVisible = !disabled && !readOnly && (
    showPreviewWhen === 'always' || focused || (hasDraftIssue && value.trim() !== '')
  );
  const showPreview = !!preview && previewVisible;
  const resolvedVariant = variant ?? (bare ? 'bare' : 'field');
  const errorIsResult = !!preview?.error && preview.error === preview.result;
  const blocked = hasDraftIssue;

  useLayoutEffect(() => {
    if (!autoFocus || disabled || readOnly) return;
    const el = inputRef.current;
    if (!el) return;
    el.focus();
    if (selectAllOnOpen) el.select();
    else el.setSelectionRange(el.value.length, el.value.length);
    // Focus/selection happens once on the activation's mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const emitCommit = (movement: DateTimeEntryMovement) => {
    if (disabled || readOnly || blocked || committedRef.current) return;
    committedRef.current = true;
    const info: DateTimeEntryCommit<T> = {
      draft: value,
      kind: plan.kind,
      status: plan.status,
      raw: plan.kind === 'live' ? (plan.raw ?? plan.draft)
        : plan.status === 'empty' ? ''
          : plan.draft,
      movement,
    };
    if (plan.value !== undefined) info.value = plan.value;
    if (plan.display !== undefined) info.display = plan.display;
    if (plan.fixedOverride) info.fixedOverride = true;
    if (plan.dayCarry !== undefined) info.dayCarry = plan.dayCarry;
    onCommit?.(info);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled || readOnly) return;
    if (onKeyDown?.(event) === true) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      committedRef.current = true;
      cancelBlurRef.current = true;
      inputRef.current?.blur();
      onCancel?.();
      return;
    }
    if (event.key === 'Enter' && !event.shiftKey) {
      if (isImeConfirm(event)) return;
      event.preventDefault();
      event.stopPropagation();
      if (blocked) return;
      emitCommit(enterMovement);
      return;
    }
    if (event.key === 'Tab' && tabBehavior === 'move') {
      event.preventDefault();
      event.stopPropagation();
      if (blocked) return;
      emitCommit(event.shiftKey ? 'prev' : 'next');
    }
  };

  const closeOnBlur = () => {
    setFocused(false);
    if (cancelBlurRef.current) {
      cancelBlurRef.current = false;
      committedRef.current = false;
      onBlur?.();
      return;
    }
    if (commitOnBlur && !blocked) emitCommit('stay');
    onBlur?.();
  };

  const errorClass = showPreview && previewIsError ? 'border-[color:var(--ui-danger-text)]' : '';
  const coarseTypography: React.CSSProperties = tokens.coarse
    ? {
      fontSize: TOUCH_EDITABLE_FONT,
      lineHeight: `${Math.max(20, tokens.input.sm.lineHeight)}px`,
    }
    : {};
  const inputClasses = resolvedVariant === 'bare'
    ? `ui-touch-editable w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${inputClassName ?? ''}`
    : resolvedVariant === 'inline'
      ? `ui-touch-editable w-full min-w-0 rounded-[var(--ui-radius-input)] border border-transparent bg-transparent px-1.5 py-0.5 text-xs leading-5 tabular-nums outline-none transition-colors hover:bg-[var(--ui-input-hover-bg)] focus:border-[color:var(--ui-input-focus-border)] focus:bg-[var(--ui-input-focus-bg)] disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${errorClass} ${inputClassName ?? ''}`
      : `${inputCls('md')} w-full min-w-0 tabular-nums disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${errorClass} ${inputClassName ?? ''}`;
  const inputStyles: React.CSSProperties = resolvedVariant === 'bare'
    ? {
      display: 'block',
      width: '100%',
      height: '100%',
      minHeight: 16,
      padding: 0,
      margin: 0,
      border: 0,
      outline: 'none',
      background: 'transparent',
      fontSize: tokens.coarse ? TOUCH_EDITABLE_FONT : 'inherit',
      lineHeight: tokens.coarse ? `${Math.max(20, tokens.input.sm.lineHeight)}px` : '16px',
      fontFamily: 'inherit',
      color: 'var(--gdg-text-dark, var(--ui-input-text, #18181b))',
      caretColor: 'var(--gdg-text-dark, var(--ui-input-text, #18181b))',
      ...inputStyle,
    }
    : {
      ...(resolvedVariant === 'field' ? inputMd : coarseTypography),
      fontVariantNumeric: 'tabular-nums',
      ...(disabled ? { opacity: 0.55, cursor: 'not-allowed' } : {}),
      ...(readOnly && !disabled ? { cursor: 'default' } : {}),
      ...inputStyle,
    };

  const field = (
    <input
      ref={inputRef}
      type="text"
      data-datetime-entry=""
      data-datetime-kind={adapter.kind}
      data-datetime-mode={plan.kind}
      data-datetime-status={plan.status}
      data-testid={testId}
      value={value}
      readOnly={readOnly}
      disabled={disabled}
      autoFocus={autoFocus && !disabled && !readOnly}
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      enterKeyHint="done"
      aria-label={ariaLabel}
      aria-invalid={showPreview && previewIsError ? true : undefined}
      aria-describedby={showPreview && preview?.error ? errorId : undefined}
      placeholder={placeholder}
      className={inputClasses}
      style={inputStyles}
      onChange={event => {
        committedRef.current = false;
        cancelBlurRef.current = false;
        onChange(event.target.value);
      }}
      onFocus={() => {
        setFocused(true);
        onFocus?.();
      }}
      onKeyDown={handleKeyDown}
      onBlur={closeOnBlur}
    />
  );

  const previewBody = showPreview && preview && (
    previewPlacement === 'below' && resolvedVariant !== 'bare' ? (
      <FormulaPreviewContent
        preview={preview}
        errorId={errorId}
        errorIsResult={errorIsResult}
        placement="below"
      />
    ) : (
      <FormulaPreviewPopover
        open
        anchorRef={inputRef as unknown as React.RefObject<HTMLElement | null>}
        preview={preview}
        errorId={errorId}
        errorIsResult={errorIsResult}
      />
    )
  );

  if (resolvedVariant === 'bare') {
    return (
      <>
        {field}
        {previewBody}
      </>
    );
  }

  return (
    <div className={`flex min-w-0 flex-col gap-1 ${className ?? ''}`}>
      {field}
      {previewBody}
    </div>
  );
}

export default DateTimeEntryField;
