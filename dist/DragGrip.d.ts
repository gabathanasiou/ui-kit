import React from 'react';
/**
 * Shared reorder grip button — the CallTimes stage-list grip recipe extracted
 * for every draggable list/table row (RM-429). Pair with
 * `useVerticalDragReorder` (native pointer events, no dnd-kit dependency) or
 * attach your own pointer/keyboard handlers.
 *
 * - `touchAction: none` on the grip only, so the rest of the row still scrolls
 *   the list on touch.
 * - Accessible name: `Drag <label> to reorder`; `aria-keyshortcuts` advertises
 *   the ArrowUp / ArrowDown keyboard alternative.
 * - Disabled/pinned rows keep the grip visible but inert (`opacity-40`).
 */
export interface DragGripProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type' | 'aria-label' | 'title'> {
    /** Item name used in the accessible label. */
    label: string;
    /** Pinned / read-only rows show an inert grip (no keyboard or drag). */
    disabled?: boolean;
    /** Tooltip override (defaults to "Drag to reorder"). */
    title?: string;
    /** React 19 ref-as-prop lands on the underlying button. */
    ref?: React.Ref<HTMLButtonElement>;
}
export declare function DragGrip({ label, disabled, title, className, style, ref, ...rest }: DragGripProps): React.JSX.Element;
export default DragGrip;
