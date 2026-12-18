"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useIconButtonSize } from '../device';
import {
  computeSelectionStats,
  computeSelectionStatsChunked,
  type GlideSelectionStatsState,
  type GlideSelectionStatsStatus,
  type SelectionStatsInput,
  type SelectionStatsResult,
  type SelectionStatResult,
} from './selectionStats';

export interface UseGlideSelectionStatsOptions {
  /** Run only while true (default true). */
  enabled?: boolean;
  /** Chunk large selections cooperatively (default true). */
  chunked?: boolean;
  /** Cells per scheduled slice (default 2 000). */
  chunkSize?: number;
}

function stateFromResult(result: SelectionStatsResult): GlideSelectionStatsState {
  if (result.status === 'cancelled') return { status: 'idle', result: null };
  const status: GlideSelectionStatsStatus = result.status === 'error'
    ? 'error'
    : result.status === 'empty'
      ? 'empty'
      : 'ready';
  return {
    status,
    result,
    ...(result.error !== undefined ? { error: result.error } : {}),
  };
}

/**
 * React adapter over the headless statistics core. Pass a memoized input
 * (selection/bounds/revision/readCell/reducers) so drag updates cancel the
 * previous job instead of recomputing stale revisions: chunked jobs are
 * scheduled, superseded jobs are cancelled, and `result` is never populated
 * from an older revision. Pending state exposes no misleading partial totals.
 */
export function useGlideSelectionStats(
  input: SelectionStatsInput | null,
  options: UseGlideSelectionStatsOptions = {},
): GlideSelectionStatsState {
  const enabled = options.enabled ?? true;
  const chunked = options.chunked ?? true;
  const chunkSize = options.chunkSize;
  const [state, setState] = useState<GlideSelectionStatsState>({ status: 'idle', result: null });

  useEffect(() => {
    if (!enabled || !input) {
      setState({ status: 'idle', result: null });
      return undefined;
    }
    let alive = true;
    setState({ status: 'pending', result: null });
    if (!chunked) {
      const result = computeSelectionStats(input);
      setState(stateFromResult(result));
      return () => { alive = false; };
    }
    const job = computeSelectionStatsChunked(input, {
      ...(chunkSize !== undefined ? { chunkSize } : {}),
      isCancelled: () => !alive,
      onDone: result => {
        if (alive) setState(stateFromResult(result));
      },
    });
    return () => {
      alive = false;
      job.cancel();
    };
  }, [input, enabled, chunked, chunkSize]);

  return state;
}

/** Host-formatted display for one raw stat result. */
export interface SelectionStatView {
  text: string;
  /** Plain value written by the copy action (defaults to `text`). */
  copyText?: string;
  /** Accessible label for the stat (e.g. "Total: £1,200"). */
  ariaLabel?: string;
  /** Set false to hide the copy button for this stat. */
  copyable?: boolean;
}

export function defaultSelectionStatView(stat: SelectionStatResult): SelectionStatView {
  if (stat.status === 'mixed') {
    return { text: 'Mixed units', copyable: false, ariaLabel: `${stat.id}: mixed units` };
  }
  if (stat.status === 'error' || stat.value === null) {
    const message = stat.error ?? 'Unavailable';
    return { text: message, copyable: false, ariaLabel: `${stat.id}: ${message}` };
  }
  let raw: string;
  if (typeof stat.value === 'number') raw = String(stat.value);
  else if (typeof stat.value === 'object') {
    try {
      raw = JSON.stringify(stat.value);
    } catch {
      raw = String(stat.value);
    }
  } else raw = String(stat.value);
  const text = stat.unit ? `${raw} ${stat.unit}` : raw;
  return { text };
}

export interface SelectionStatsBarProps {
  /** State from `useGlideSelectionStats` (consumes results; never recalculates). */
  state: GlideSelectionStatsState;
  /** Host formatter per stat; defaults to a compact raw value + unit. */
  format?: (stat: SelectionStatResult, result: SelectionStatsResult) => SelectionStatView | string;
  /** Accessible name of the summary region. */
  ariaLabel?: string;
  emptyLabel?: string;
  pendingLabel?: string;
  errorLabel?: string;
  /** Accessible label of each stat's copy action. */
  copyLabel?: (stat: SelectionStatResult) => string;
  /** Copy action override (default writes `copyText` to the clipboard). */
  onCopy?: (text: string, stat: SelectionStatResult) => void;
  hideCopy?: boolean;
  className?: string;
  testId?: string;
}

const BASE_BAR_CLASS =
  'inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] '
  + 'border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm '
  + 'dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200';

/**
 * Default presentation for selection statistics. Consumes the already-computed
 * `stats` — it never touches the grid or recalculates totals. Hosts supply
 * formatting, labels and optional copy handling; copy presses never move
 * focus away from the grid (pointerdown default is prevented), and errors /
 * mixed units are exposed as text, not color alone.
 */
export function SelectionStatsBar({
  state,
  format = defaultSelectionStatView,
  ariaLabel = 'Selection summary',
  emptyLabel = 'No values selected',
  pendingLabel = 'Calculating…',
  errorLabel = 'Summary unavailable',
  copyLabel,
  onCopy,
  hideCopy = false,
  className = '',
  testId,
}: SelectionStatsBarProps) {
  const { icon: iconSize, box: boxSize } = useIconButtonSize();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  if (state.status === 'idle') return null;

  const testAttr = testId ? { 'data-testid': testId } : {};
  if (state.status === 'pending') {
    return (
      <div
        {...testAttr}
        role="status"
        aria-label={ariaLabel}
        aria-busy="true"
        data-stats-status="pending"
        className={`${BASE_BAR_CLASS} ${className}`}
      >
        <span className="text-[color:var(--ui-text-faint)]">{pendingLabel}</span>
      </div>
    );
  }

  if (state.status === 'error' || !state.result) {
    const message = state.error ?? state.result?.error ?? errorLabel;
    return (
      <div
        {...testAttr}
        role="status"
        aria-label={ariaLabel}
        data-stats-status="error"
        className={`${BASE_BAR_CLASS} ${className}`}
      >
        <span className="text-red-600 dark:text-red-400" role="alert">{message}</span>
      </div>
    );
  }

  const result = state.result;
  const views = state.status === 'empty'
    ? []
    : result.stats
      .filter(stat => stat.status !== 'empty' && stat.contributing > 0)
      .map(stat => {
        const formatted = format(stat, result);
        const view: SelectionStatView = typeof formatted === 'string' ? { text: formatted } : formatted;
        return { stat, view };
      })
      .filter(item => item.view.text.trim().length > 0);

  if (views.length === 0) {
    return (
      <div
        {...testAttr}
        role="status"
        aria-label={ariaLabel}
        data-stats-status="empty"
        className={`${BASE_BAR_CLASS} ${className}`}
      >
        <span className="text-[color:var(--ui-text-faint)]">{emptyLabel}</span>
      </div>
    );
  }

  const handleCopy = (stat: SelectionStatResult, view: SelectionStatView) => {
    const text = view.copyText ?? view.text;
    try {
      if (onCopy) onCopy(text, stat);
      else void navigator.clipboard?.writeText(text).catch(() => {});
    } catch {
      // Clipboard denial must not break the summary or steal focus.
    }
    setCopiedId(stat.id);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setCopiedId(null);
    }, 1200);
  };

  return (
    <div
      {...testAttr}
      role="status"
      aria-label={ariaLabel}
      data-stats-status="ready"
      className={`${BASE_BAR_CLASS} flex-wrap ${className}`}
    >
      {views.map(({ stat, view }) => {
        const showCopy = !hideCopy && view.copyable !== false && (view.copyText ?? view.text).length > 0;
        const copied = copiedId === stat.id;
        return (
          <span
            key={stat.id}
            data-stat-id={stat.id}
            data-stat-status={stat.status}
            className="inline-flex items-center gap-1.5"
          >
            <span
              aria-label={view.ariaLabel}
              className={
                stat.status === 'error'
                  ? 'tabular-nums text-red-600 dark:text-red-400'
                  : stat.status === 'mixed'
                    ? 'tabular-nums text-amber-700 dark:text-amber-400'
                    : 'tabular-nums text-[color:var(--ui-text)]'
              }
            >
              {view.text}
            </span>
            {showCopy && (
              <button
                type="button"
                aria-label={copied ? 'Copied' : (copyLabel ? copyLabel(stat) : `Copy ${stat.id}`)}
                title={copied ? 'Copied' : 'Copy value'}
                data-copy-stat={stat.id}
                onMouseDown={event => event.preventDefault()}
                onClick={() => handleCopy(stat, view)}
                className="inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10"
                style={{ width: boxSize, height: boxSize }}
              >
                {copied
                  ? <Check size={iconSize} strokeWidth={2} aria-hidden />
                  : <Copy size={iconSize} strokeWidth={2} aria-hidden />}
              </button>
            )}
          </span>
        );
      })}
    </div>
  );
}
