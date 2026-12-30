// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { GridCellKind } from '@glideapps/glide-data-grid';
import {
  KIT_GLYPH_ICONS,
  isKitGlyphGroupCell,
  pendingDraftActionCell,
  pendingDraftRowPalette,
  pendingDraftRowTheme,
  pendingDraftTextCell,
} from '../glide/controls';

describe('pending draft cells (RM-467)', () => {
  it('publishes x in the glyph set and builds a check/x draft action cell with named controls', () => {
    expect(KIT_GLYPH_ICONS).toContain('x');
    const onConfirm = vi.fn();
    const onDiscard = vi.fn();
    const cell = pendingDraftActionCell({
      confirmLabel: 'Create Employer Tax',
      discardLabel: 'Discard draft Employer Tax',
      onConfirm,
      onDiscard,
    });
    expect(isKitGlyphGroupCell(cell)).toBe(true);
    expect(cell.glideRole).toBe('action');
    expect(cell.copyData).toBe('Create Employer Tax / Discard draft Employer Tax');
    expect(cell.data.buttons.map(button => button.icon)).toEqual(['check', 'x']);
    expect(cell.data.buttons.map(button => button.label)).toEqual(['Create Employer Tax', 'Discard draft Employer Tax']);
    cell.data.buttons[0].onActivate?.();
    cell.data.buttons[1].onActivate?.();
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onDiscard).toHaveBeenCalledTimes(1);
  });

  it('renders placeholder with empty data, distinct disabled dash and error tone', () => {
    const placeholder = pendingDraftTextCell({ value: '', placeholder: 'Name…', mode: 'light' }) as any;
    expect(placeholder.kind).toBe(GridCellKind.Text);
    expect(placeholder.data).toBe('');
    expect(placeholder.displayData).toBe('Name…');
    expect(placeholder.allowOverlay).toBe(true);
    expect(placeholder.readonly).toBe(false);
    expect(placeholder.themeOverride.textDark).toBe(pendingDraftRowPalette('light').placeholder);

    const zero = pendingDraftTextCell({ value: '0', placeholder: 'Rate…' }) as any;
    expect(zero.data).toBe('0');
    expect(zero.displayData).toBe('0');
    expect(zero.themeOverride).toBeUndefined();

    const disabled = pendingDraftTextCell({ value: '99', placeholder: 'Rate…', disabled: true }) as any;
    expect(disabled.data).toBe('');
    expect(disabled.displayData).toBe('—');
    expect(disabled.readonly).toBe(true);
    expect(disabled.allowOverlay).toBe(false);
    expect(disabled.selectable).toBe(false);

    const error = pendingDraftTextCell({ value: 'abc', error: 'Enter a plain number.', mode: 'dark' }) as any;
    expect(error.data).toBe('abc');
    expect(error.themeOverride.textDark).toBe(pendingDraftRowPalette('dark').error);
  });

  it('builds light/dark draft bands and palette without touching existing cells', () => {
    expect(pendingDraftRowTheme('light')).toMatchObject({
      bgCell: '#f4f7fc',
      textDark: '#18181b',
      palette: { outline: '#8a9ab5' },
    });
    expect(pendingDraftRowTheme('dark')).toMatchObject({
      bgCell: '#1b2430',
      textDark: '#f4f4f5',
      palette: { error: '#fca5a5' },
    });
  });
});
