"use client";
import React from 'react';
import { GripVertical } from 'lucide-react';
import { useCoarseTokens } from './coarseTokens';

/**
 * Shared reorder grip button — the CallTimes stage-list grip recipe extracted
 * for every draggable list/table row (RM-433). Pair with
 * `useVerticalDragReorder` (native pointer events, no dnd-kit dependency) or
 * attach your own pointer/keyboard handlers.
 *
 * - `touchAction: none` on the grip only, so the rest of the row still scrolls
 *   the list on touch.
 * - Accessible name: `Drag <label> to reorder`; `aria-keyshortcuts` advertises
 *   the ArrowUp / ArrowDown keyboard alternative.
 * - Disabled/pinned rows keep the grip visible but inert (`opacity-40`).
 */
export interface DragGripProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type' | 'aria-label' | 'title'> {
  /** Item name used in the accessible label. */
  label: string;
  /** Pinned / read-only rows show an inert grip (no keyboard or drag). */
  disabled?: boolean;
  /** Tooltip override (defaults to "Drag to reorder"). */
  title?: string;
  /** React 19 ref-as-prop lands on the underlying button. */
  ref?: React.Ref<HTMLButtonElement>;
}

export function DragGrip({
  label,
  disabled = false,
  title = 'Drag to reorder',
  className = '',
  style,
  ref,
  ...rest
}: DragGripProps) {
  const { dragGrip } = useCoarseTokens();
  const iconStyle = { width: dragGrip.icon, height: dragGrip.icon };
  return (
    <button
      {...rest}
      ref={ref}
      type="button"
      disabled={disabled}
      aria-label={`Drag ${label} to reorder`}
      aria-keyshortcuts={disabled ? undefined : 'ArrowUp ArrowDown'}
      title={title}
      data-drag-grip=""
      style={{ touchAction: 'none', padding: dragGrip.pad, ...style }}
      className={`flex shrink-0 mx-auto rounded text-[color:var(--ui-text-faint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${
        disabled
          ? 'cursor-not-allowed opacity-40'
          : 'cursor-grab active:cursor-grabbing hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]'
      } ${className}`}
    >
      <GripVertical className="w-3.5 h-3.5" style={iconStyle} aria-hidden />
    </button>
  );
}

export default DragGrip;
