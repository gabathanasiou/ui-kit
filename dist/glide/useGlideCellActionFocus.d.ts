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
/**
 * Shared host hook for painted cell-action keyboard focus. Owns the active
 * action index for the selected cell, resets it on selection / data changes,
 * resolves keys (`resolveGlideActionKey`), syncs pointer segment clicks and
 * exposes the polite live-region announcement. The host still owns painting
 * (`withGlideActionFocus`), press flash, focus, and `onCellActivated`.
 */
export declare function useGlideCellActionFocus(options: UseGlideCellActionFocusOptions): GlideCellActionFocusController;
