"use client";

import React from 'react';
import { RotateCcw } from 'lucide-react';
import { Tooltip } from '../Tooltip';
import { useIconButtonSize } from '../menuDensity';
import {
  ghostCanReset,
  ghostPresentation,
  ghostResetLabel,
  type GhostValue,
} from './ghostValues';

export interface GhostValueTextProps<T = unknown> {
  ghost: GhostValue<T>;
  /** Host formatter for the effective value at rest (default `String(value)`). */
  format?: (value: T) => string;
  /** Host reset handler; omit or set `ghost.canReset=false` to hide reset. */
  onReset?: (ghost: GhostValue<T>) => void;
  /** Override the reset action's accessible label. */
  resetLabel?: string;
  /** Optional node shown beside relative overrides (default `±`; false hides). */
  expressionIndicator?: React.ReactNode | false;
  /** Override accessible name of the value trigger (default: visible text). */
  ariaLabel?: string;
  testId?: string;
  className?: string;
}

function defaultFormat(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value);
}

/**
 * Presentational ghost value. Real effective value at rest; computed/
 * inherited/default values use legible muted text, explicit/relative values
 * use normal text, relative overrides get an optional expression indicator,
 * and the source explanation is exposed on hover AND keyboard focus through
 * the kit Tooltip (plus title fallback). Reset is an explicit host action —
 * never a generic Delete handler.
 */
export function GhostValueText<T = unknown>({
  ghost,
  format = defaultFormat,
  onReset,
  resetLabel,
  expressionIndicator = '±',
  ariaLabel,
  testId,
  className = '',
}: GhostValueTextProps<T>) {
  const { icon: iconSize, box: boxSize } = useIconButtonSize();
  const presentation = ghostPresentation(ghost);
  const text = format(ghost.value);
  const toneClass = presentation.tone === 'muted'
    ? 'text-[color:var(--ui-text-muted)]'
    : 'text-[color:var(--ui-text)]';
  const showReset = !!onReset && ghostCanReset(ghost);
  const resetText = resetLabel || ghostResetLabel(ghost);

  const trigger = (
    <span
      tabIndex={0}
      data-ghost-origin={ghost.origin}
      data-ghost-tone={presentation.tone}
      data-ghost-relative={presentation.showExpression ? 'true' : undefined}
      {...(ariaLabel ? { 'aria-label': ariaLabel } : {})}
      title={presentation.sourceText}
      className={`inline-flex items-center gap-1 rounded-[var(--ui-radius-btn)] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-focus)] ${toneClass}`}
    >
      <span className="tabular-nums">{text}</span>
      {presentation.showExpression && expressionIndicator !== false && (
        <span
          data-ghost-indicator
          aria-hidden="true"
          className="text-[0.7em] leading-none text-[color:var(--ui-text-muted)]"
        >
          {expressionIndicator}
        </span>
      )}
    </span>
  );

  return (
    <span
      data-ghost-root
      data-ghost-origin={ghost.origin}
      data-ghost-muted={presentation.tone === 'muted' ? 'true' : undefined}
      {...(testId ? { 'data-testid': testId } : {})}
      className={`inline-flex items-center gap-1 ${className}`}
    >
      {presentation.sourceText
        ? <Tooltip content={presentation.sourceText}>{trigger}</Tooltip>
        : trigger}
      {showReset && (
        <button
          type="button"
          aria-label={resetText}
          title={resetText}
          data-ghost-reset
          onMouseDown={event => event.preventDefault()}
          onClick={() => onReset?.(ghost)}
          className="inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10"
          style={{ width: boxSize, height: boxSize }}
        >
          <RotateCcw size={iconSize} strokeWidth={2} aria-hidden="true" />
        </button>
      )}
    </span>
  );
}
