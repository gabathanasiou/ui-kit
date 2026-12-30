import type { GridCell } from '@glideapps/glide-data-grid';
import { type KitGlyphGroupCell, type KitGlyphTone } from './controlCells';
import { pendingDraftRowPalette, type PendingDraftMode } from './pendingDraftRows';
/**
 * Opt-in presentation helpers for pending draft rows (roadmap 467).
 * Hosts compose these in their own `getCellContent`; existing grids/cells are
 * untouched unless they import them.
 */
export interface PendingDraftTextCellOptions {
    value: string;
    placeholder?: string;
    /** Dependent/disabled field: shows an em dash, inert (not a focus stop). */
    disabled?: boolean;
    /** Inline validation message (paints red text; message itself is shown by
     *  the host's status strip / details). */
    error?: string;
    /** Whether the cell accepts draft edits (default true). */
    editable?: boolean;
    align?: 'left' | 'center' | 'right';
    mode?: PendingDraftMode;
}
/** Text cell for a draft row: useful placeholder, muted empty text, explicit
 *  disabled dash, inline error tone and an editable empty `data` so the overlay
 *  editor always opens blank on a placeholder. */
export declare function pendingDraftTextCell(opts: PendingDraftTextCellOptions): GridCell;
export interface PendingDraftActionCellOptions {
    /** Accessible confirm action name (e.g. "Create Pension"). */
    confirmLabel: string;
    /** Accessible discard action name (e.g. "Discard draft Pension"). */
    discardLabel: string;
    onConfirm?: () => void;
    onDiscard?: () => void;
    confirmTone?: KitGlyphTone;
    discardTone?: KitGlyphTone;
}
/** Fixed inline confirm/discard pair (✓ / ×) for the draft row's action
 *  column. First button is primary (Enter/Space fires it); labels name both
 *  controls for screen readers. */
export declare function pendingDraftActionCell(opts: PendingDraftActionCellOptions): KitGlyphGroupCell;
/** Draft row band theme for GlideSheet's `getRowThemeOverride` or custom grids;
 *  returns the shared palette's band keys plus the palette itself. */
export declare function pendingDraftRowTheme(mode?: PendingDraftMode): {
    bgCell: string;
    bgCellMedium: string;
    textDark: string;
    textMedium: string;
    textLight: string;
    palette: ReturnType<typeof pendingDraftRowPalette>;
};
