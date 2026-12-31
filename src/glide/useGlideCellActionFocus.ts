import { useCallback, useEffect, useRef, useState } from 'react';
import { resolveGlideActionKey } from './actionFocus';

/** A cell location ([column, row] in data coordinates). */
export type GlideCellLocation = readonly [number, number];

/** Minimal key event shape (React.KeyboardEvent and DOM KeyboardEvent fit). */
export interface GlideActionKeyEvent {
  key: string;
  metaKey?: boolean;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
}

export interface UseGlideCellActionFocusOptions {
  /** The grid's current/selected cell, or null when nothing is selected. */
  cell: GlideCellLocation | null;
  /** The cell's action labels (`glideCellActionLabels(cellContent)`). */
  actions: readonly string[];
  /** Identity token for the cell data generation: any change (rows, columns,
   *  cell content) resets the active action to 0 immediately. Memoize it. */
  resetKey?: unknown;
  /** Enter/Space activation of a multi-action cell (the host runs the press
   *  flash, calls the action and notifies its onCellActivated listener). */
  onActivate?: (index: number, label: string, key: string) => void;
}

export interface GlideCellActionFocusController {
  /** Active action index for the current cell (0 when none/single/inactive). */
  activeIndex: number;
  /** Label of the active action (or the single action label), null when none. */
  activeLabel: string | null;
  /** True when the selected cell has 2+ actions (keyboard multi-action mode). */
  multi: boolean;
  /** Polite live-region text; empty for non-action/single-action cells. */
  announcement: string;
  /** Call from the host's keydown capture. Returns true when the key was
   *  consumed (preventDefault/stopPropagation belong to the host). */
  handleKeyDown: (event: GlideActionKeyEvent) => boolean;
  /** Sync the active action from a pointer click on a segment (0-based).
   *  Pass the clicked cell when it may differ from the current selection. */
  syncFromPointer: (index: number, cell?: GlideCellLocation | null) => void;
  /** Reset the active action to the primary (0) — call on blur. */
  reset: () => void;
}

interface ActionFocusState {
  cellKey: string | null;
  resetKey: unknown;
  index: number;
}

function cellKeyOf(cell: GlideCellLocation | null | undefined): string | null {
  return cell ? `${cell[0]}:${cell[1]}` : null;
}

function clampActionIndex(index: number, count: number): number {
  if (!Number.isFinite(index) || count <= 0) return 0;
  return Math.min(count - 1, Math.max(0, Math.floor(index)));
}

/**
 * Shared host hook for painted cell-action keyboard focus. Owns the active
 * action index for the selected cell, resets it on selection / data changes,
 * resolves keys (`resolveGlideActionKey`), syncs pointer segment clicks and
 * exposes the polite live-region announcement. The host still owns painting
 * (`withGlideActionFocus`), press flash, focus, and `onCellActivated`.
 */
export function useGlideCellActionFocus(options: UseGlideCellActionFocusOptions): GlideCellActionFocusController {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const cellKey = cellKeyOf(options.cell);
  const resetKey = options.resetKey;
  const labels = options.actions;
  const count = cellKey === null ? 0 : labels.length;

  const [state, setState] = useState<ActionFocusState | null>(null);
  const stateRef = useRef<ActionFocusState | null>(state);
  stateRef.current = state;

  const writeState = useCallback((nextCellKey: string | null, nextResetKey: unknown, index: number) => {
    if (nextCellKey === null) return;
    const next: ActionFocusState = { cellKey: nextCellKey, resetKey: nextResetKey, index };
    stateRef.current = next;
    setState(prev => (
      prev && prev.cellKey === next.cellKey && prev.resetKey === next.resetKey && prev.index === next.index
        ? prev
        : next
    ));
  }, []);

  // Selection change or a new data generation resets to the primary action.
  // Storing the context key in the state keeps the derived index correct on
  // the very first render after a change (no stale frame).
  useEffect(() => {
    setState(prev => {
      if (cellKey === null) return prev === null ? prev : null;
      if (prev && prev.cellKey === cellKey && prev.resetKey === resetKey) {
        const clamped = clampActionIndex(prev.index, count);
        if (clamped === prev.index) return prev;
        return { cellKey, resetKey, index: clamped };
      }
      return { cellKey, resetKey, index: 0 };
    });
  }, [cellKey, resetKey, count]);

  const matching = state !== null && state.cellKey === cellKey && state.resetKey === resetKey;
  const activeIndex = matching && count > 0 ? clampActionIndex(state.index, count) : 0;
  const multi = count > 1;
  const activeLabel = count > 0 ? (labels[activeIndex] ?? labels[0] ?? null) : null;
  const announcement = multi && activeLabel
    ? `${activeLabel}, action ${activeIndex + 1} of ${count}`
    : '';

  const handleKeyDown = useCallback((event: GlideActionKeyEvent): boolean => {
    const current = optionsRef.current;
    const currentKey = cellKeyOf(current.cell);
    const currentLabels = current.actions;
    const currentCount = currentKey === null ? 0 : currentLabels.length;
    if (currentCount < 2) return false;
    const prev = stateRef.current;
    const prevMatches = prev !== null && prev.cellKey === currentKey && prev.resetKey === current.resetKey;
    const active = prevMatches ? clampActionIndex(prev.index, currentCount) : 0;
    const effect = resolveGlideActionKey({
      key: event.key,
      activeIndex: active,
      actionCount: currentCount,
      metaKey: event.metaKey,
      ctrlKey: event.ctrlKey,
      altKey: event.altKey,
      shiftKey: event.shiftKey,
    });
    switch (effect.kind) {
      case 'none':
        return false;
      case 'reset':
        if (!prevMatches || active !== 0) writeState(currentKey, current.resetKey, 0);
        return false;
      case 'move':
      case 'escape':
        writeState(currentKey, current.resetKey, effect.index);
        return true;
      case 'activate':
        current.onActivate?.(effect.index, currentLabels[effect.index] ?? '', event.key);
        return true;
    }
  }, [writeState]);

  const syncFromPointer = useCallback((index: number, cell?: GlideCellLocation | null) => {
    const current = optionsRef.current;
    const targetKey = cell ? cellKeyOf(cell) : cellKeyOf(current.cell);
    if (targetKey === null) return;
    const sameCell = targetKey === cellKeyOf(current.cell);
    const targetCount = sameCell ? current.actions.length : 0;
    const nextIndex = targetCount > 0
      ? clampActionIndex(index, targetCount)
      : Math.max(0, Number.isFinite(index) ? Math.floor(index) : 0);
    writeState(targetKey, current.resetKey, nextIndex);
  }, [writeState]);

  const reset = useCallback(() => {
    const current = optionsRef.current;
    const key = cellKeyOf(current.cell);
    if (key === null) return;
    const prev = stateRef.current;
    if (prev && prev.cellKey === key && prev.resetKey === current.resetKey && prev.index === 0) return;
    writeState(key, current.resetKey, 0);
  }, [writeState]);

  return {
    activeIndex,
    activeLabel,
    multi,
    announcement,
    handleKeyDown,
    syncFromPointer,
    reset,
  };
}
