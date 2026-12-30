import type { GridCell } from '@glideapps/glide-data-grid';
import { textCell } from './cells';
import {
  kitGlyphGroupCell,
  type KitGlyphGroupCell,
  type KitGlyphTone,
} from './controlCells';
import {
  pendingDraftRowPalette,
  type PendingDraftMode,
} from './pendingDraftRows';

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
export function pendingDraftTextCell(opts: PendingDraftTextCellOptions): GridCell {
  const palette = pendingDraftRowPalette(opts.mode ?? 'light');
  const align = opts.align;
  if (opts.disabled) {
    return textCell('', {
      readonly: true,
      allowOverlay: false,
      selectable: false,
      displayData: '—',
      align,
      themeOverride: { textDark: palette.textMedium },
    });
  }
  const value = String(opts.value ?? '');
  const placeholder = opts.placeholder;
  const editable = opts.editable !== false;
  const errorTheme = opts.error
    ? { textDark: palette.error }
    : undefined;
  const placeholderTheme = !value && placeholder
    ? { textDark: palette.placeholder }
    : undefined;
  return textCell(value, {
    readonly: !editable,
    allowOverlay: editable,
    align,
    displayData: value || placeholder || '',
    ...(errorTheme || placeholderTheme ? { themeOverride: errorTheme ?? placeholderTheme } : {}),
  });
}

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
export function pendingDraftActionCell(opts: PendingDraftActionCellOptions): KitGlyphGroupCell {
  return kitGlyphGroupCell({
    lane: 'full',
    buttons: [
      { icon: 'check', label: opts.confirmLabel, tone: opts.confirmTone ?? 'accent', onActivate: opts.onConfirm },
      { icon: 'x', label: opts.discardLabel, tone: opts.discardTone ?? 'danger', onActivate: opts.onDiscard },
    ],
  });
}

/** Draft row band theme for GlideSheet's `getRowThemeOverride` or custom grids;
 *  returns the shared palette's band keys plus the palette itself. */
export function pendingDraftRowTheme(mode: PendingDraftMode = 'light'): {
  bgCell: string;
  bgCellMedium: string;
  textDark: string;
  textMedium: string;
  textLight: string;
  palette: ReturnType<typeof pendingDraftRowPalette>;
} {
  const palette = pendingDraftRowPalette(mode);
  return {
    bgCell: palette.bgCell,
    bgCellMedium: palette.bgCellMedium,
    textDark: palette.textDark,
    textMedium: palette.textMedium,
    textLight: palette.textLight,
    palette,
  };
}

