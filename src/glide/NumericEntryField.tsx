"use client";

import React, { useId, useLayoutEffect, useMemo, useRef } from 'react';
import { isImeConfirm } from '../ime';
import { TOUCH_EDITABLE_FONT, useCoarseTokens } from '../coarseTokens';
import { inputCls, useInputSize } from '../input';
import { FormulaPreviewContent, FormulaPreviewPopover } from '../FormulaPreviewPopover';
import type { FormulaPreview } from '../formulaInputModel';
import {
  formatNumericOperator,
  planNumericEntry,
  type NumericAdapter,
  type NumericClassifyOptions,
  type NumericDraftKind,
  type NumericPlan,
} from './numericEntry';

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

function previewForPlan(
  plan: NumericPlan,
  adapter: NumericAdapter,
  value: string,
  baseValue: number | null | undefined,
  baseLabel: string | undefined,
  showLiteralPreview: boolean,
): { preview: FormulaPreview | null; error: boolean } {
  const target = plan.targets[0];
  const trimmed = value.trim();
  if (plan.status === 'valid' && target) {
    if (!target.computed && !showLiteralPreview) return { preview: null, error: false };
    const preview: FormulaPreview = {
      result: target.display ?? '',
    };
    if (target.equation) {
      // The result renders in its own emphasized span, so the equation prefix
      // stops at the arrow (`base op right →` + result) and never repeats it.
      preview.equation = {
        left: target.equation.left,
        right: target.equation.right,
        result: '',
      };
    }
    if (target.detail) preview.detail = target.detail;
    return { preview, error: false };
  }
  if (plan.status === 'invalid') {
    if (!trimmed) return { preview: null, error: false };
    const message = plan.error?.message ?? 'Enter a valid number or calculation.';
    return { preview: { result: message, error: message }, error: true };
  }
  if (plan.status === 'incomplete') {
    if (!trimmed) return { preview: null, error: false };
    const message = plan.error?.message ?? 'Finish the calculation.';
    const operator = target?.operator ?? plan.operator;
    if (operator) {
      const baseDisplay = baseLabel
        ?? (typeof baseValue === 'number' && Number.isFinite(baseValue) ? adapter.format(baseValue) : '');
      return {
        preview: {
          result: `${baseDisplay} ${formatNumericOperator(operator)} …`,
          detail: message,
        },
        error: false,
      };
    }
    return {
      preview: { result: `${trimmed} …`, detail: message },
      error: false,
    };
  }
  if (plan.status === 'formula') {
    if (!trimmed) return { preview: null, error: false };
    const message = 'Enter a number or calculation.';
    return { preview: { result: message, error: message }, error: true };
  }
  return { preview: null, error: false };
}

/**
 * Small optional numeric editor (roadmap 476). Plain typed values stay plain;
 * arithmetic (`500/2+500`), explicit adjustments (`*2`) and `CELL`/`ME`
 * snapshots preview through the shared numeric proposal path without the
 * formula book, catalogue, globals or stored formulas. Hosts supply the safe
 * evaluator and policy through `adapter`; Enter/Tab/Escape and focus ownership
 * stay with the field, while click-away/grid movement stays with the host.
 */
export function NumericEntryField({
  value,
  onChange,
  adapter,
  baseValue,
  baseLabel,
  classify,
  onCommit,
  onCancel,
  onKeyDown,
  onBlur,
  autoFocus = false,
  selectAllOnOpen = false,
  readOnly = false,
  disabled = false,
  ariaLabel = 'Numeric value',
  placeholder,
  bare = false,
  className,
  inputClassName,
  inputStyle,
  previewPlacement = 'popover',
  showLiteralPreview = false,
  literalEnterMovement = 'next-row',
  blockInvalidComputed = true,
  commitOnBlur = false,
  testId,
}: NumericEntryFieldProps) {
  const tokens = useCoarseTokens();
  const inputMd = useInputSize('md');
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const committedRef = useRef(false);
  const errorId = useId();
  const explicit = classify?.explicit;
  const directOperator = classify?.directOperator;

  const plan = useMemo(
    () => planNumericEntry(
      adapter,
      value,
      [{
        key: 'field',
        snapshot: baseValue ?? null,
        ...(baseLabel !== undefined ? { baseLabel } : {}),
      }],
      {
        ...(explicit !== undefined ? { explicit } : {}),
        ...(directOperator !== undefined ? { directOperator } : {}),
      },
    ),
    [adapter, value, baseValue, baseLabel, explicit, directOperator],
  );

  const { preview, error: previewIsError } = previewForPlan(
    plan,
    adapter,
    value,
    baseValue,
    baseLabel,
    showLiteralPreview,
  );
  const showPreview = !!preview && !disabled && !readOnly;
  const errorIsResult = !!preview?.error && preview.error === preview.result;
  const computedDraft = plan.kind === 'arithmetic' || plan.kind === 'adjustment';
  const blocked = blockInvalidComputed
    && computedDraft
    && (plan.status === 'invalid' || plan.status === 'incomplete');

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

  const emitCommit = (movement: NumericEntryMovement) => {
    if (disabled || readOnly || blocked || committedRef.current) return;
    committedRef.current = true;
    const target = plan.targets[0];
    onCommit?.({
      draft: value,
      kind: plan.kind,
      status: plan.status,
      ...(target?.value !== undefined ? { value: target.value } : {}),
      ...(target?.text !== undefined ? { text: target.text } : {}),
      computed: !!target?.computed,
      movement,
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (disabled || readOnly) return;
    if (onKeyDown?.(event) === true) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      committedRef.current = true;
      onCancel?.();
      return;
    }
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      event.stopPropagation();
      if (isImeConfirm(event)) return;
      if (blocked) return;
      const movement: NumericEntryMovement = plan.kind === 'literal' || plan.kind === 'formula' || plan.kind === 'empty'
        ? literalEnterMovement
        : 'stay';
      emitCommit(movement);
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      event.stopPropagation();
      if (blocked) return;
      emitCommit(event.shiftKey ? 'prev-col' : 'next-col');
    }
  };

  const inputClasses = bare
    ? `ui-touch-editable w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${inputClassName ?? ''}`
    : `${inputCls('md')} w-full min-w-0 tabular-nums disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default ${inputClassName ?? ''}`;
  const touchFloor = tokens.coarse && tokens.scale > 0;
  const bareStyle: React.CSSProperties = bare
    ? {
        display: 'block',
        height: '100%',
        minHeight: 16,
        resize: 'none',
        whiteSpace: 'pre',
        overflow: 'hidden',
        fontSize: touchFloor ? TOUCH_EDITABLE_FONT : 'inherit',
        lineHeight: touchFloor ? `${Math.max(20, tokens.input.sm.lineHeight)}px` : '16px',
        fontFamily: 'inherit',
        color: 'var(--gdg-text-dark, var(--ui-input-text, #18181b))',
        caretColor: 'var(--gdg-text-dark, var(--ui-input-text, #18181b))',
        background: 'transparent',
        ...inputStyle,
      }
    : {
        ...inputMd,
        fontVariantNumeric: 'tabular-nums',
        resize: 'none',
        overflow: 'hidden',
        whiteSpace: 'pre',
        ...(disabled ? { opacity: 0.55, cursor: 'not-allowed' } : {}),
        ...(readOnly && !disabled ? { cursor: 'default' } : {}),
        ...inputStyle,
      };

  const field = (
    <textarea
      ref={inputRef}
      rows={1}
      wrap="off"
      data-numeric-entry=""
      data-numeric-kind={plan.kind}
      data-numeric-status={plan.status}
      data-testid={testId}
      value={value}
      readOnly={readOnly}
      disabled={disabled}
      autoFocus={autoFocus && !disabled && !readOnly}
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      inputMode="decimal"
      aria-label={ariaLabel}
      aria-invalid={showPreview && previewIsError ? true : undefined}
      aria-describedby={showPreview && preview?.error ? errorId : undefined}
      placeholder={placeholder}
      className={inputClasses}
      style={bareStyle}
      onChange={event => {
        committedRef.current = false;
        onChange(event.target.value);
      }}
      onKeyDown={handleKeyDown}
      onBlur={() => {
        onBlur?.();
        if (commitOnBlur && !blocked) emitCommit('stay');
      }}
    />
  );

  if (bare) {
    return (
      <>
        {field}
        {previewPlacement === 'popover' && showPreview && preview && (
          <FormulaPreviewPopover
            open
            anchorRef={inputRef as unknown as React.RefObject<HTMLElement | null>}
            preview={preview}
            errorId={errorId}
            errorIsResult={errorIsResult}
          />
        )}
      </>
    );
  }

  return (
    <div className={`flex min-w-0 flex-col gap-1 ${className ?? ''}`}>
      {field}
      {previewPlacement === 'below' && showPreview && preview && (
        <FormulaPreviewContent
          preview={preview}
          errorId={errorId}
          errorIsResult={errorIsResult}
          placement="below"
        />
      )}
      {previewPlacement === 'popover' && showPreview && preview && (
        <FormulaPreviewPopover
          open
          anchorRef={inputRef as unknown as React.RefObject<HTMLElement | null>}
          preview={preview}
          errorId={errorId}
          errorIsResult={errorIsResult}
        />
      )}
    </div>
  );
}

export default NumericEntryField;
