import { describe, it, expect } from 'vitest';
import {
  GLIDE_SELECTION_WASH_ALPHA,
  glideSelectionWash,
  withGlideCellTint,
} from '../glide/cellTint';
import { textCell } from '../glide/cells';

describe('glideSelectionWash', () => {
  it('turns an opaque accentLight into a low-alpha rgba wash', () => {
    expect(GLIDE_SELECTION_WASH_ALPHA).toBe(0.18);
    expect(glideSelectionWash('#dbeafe')).toBe('rgba(219, 234, 254, 0.18)');
    expect(glideSelectionWash('#3F3F46')).toBe('rgba(63, 63, 70, 0.18)');
    expect(glideSelectionWash('rgb(219, 234, 254)')).toBe('rgba(219, 234, 254, 0.18)');
    expect(glideSelectionWash('#fff')).toBe('rgba(255, 255, 255, 0.18)');
  });

  it('deepens the wash across stacked accents', () => {
    // 1 - (1 - 0.18)^2 = 0.3276; 1 - (1 - 0.18)^3 = 0.448568 → 0.4486.
    expect(glideSelectionWash('#dbeafe', 2)).toBe('rgba(219, 234, 254, 0.3276)');
    expect(glideSelectionWash('#dbeafe', 3)).toBe('rgba(219, 234, 254, 0.4486)');
    // A zero/invalid count behaves as one accent.
    expect(glideSelectionWash('#dbeafe', 0)).toBe('rgba(219, 234, 254, 0.18)');
  });

  it('never double-washes a host-supplied translucent accentLight', () => {
    expect(glideSelectionWash('rgba(62, 116, 253, 0.1)')).toBe('rgba(62, 116, 253, 0.1)');
    // Stacking still deepens the host's own alpha: 1 - 0.9^2 = 0.19.
    expect(glideSelectionWash('rgba(62, 116, 253, 0.1)', 2)).toBe('rgba(62, 116, 253, 0.19)');
  });

  it('returns unparseable colours unchanged', () => {
    expect(glideSelectionWash('color-mix(in srgb, red 50%, blue)')).toBe('color-mix(in srgb, red 50%, blue)');
  });
});

describe('withGlideCellTint', () => {
  it('stamps bgCell + bgCellMedium and preserves the cell type + role', () => {
    const cell = withGlideCellTint(textCell('Custom value'), '#f5f3ff');
    expect(cell.kind).toBe('text');
    expect(cell.themeOverride).toMatchObject({ bgCell: '#f5f3ff', bgCellMedium: '#f5f3ff' });
    expect(cell.themeOverride?.textDark).toBeUndefined();
    // Colours do not change the semantic role.
    expect((cell as { glideRole?: string }).glideRole).toBeUndefined();
  });

  it('accepts { bg, text } and merges existing themeOverride keys', () => {
    const base = textCell('Locked value', { readonly: true, themeOverride: { textDark: '#52525b' } });
    // No text option: the existing textDark is kept.
    const tintedBgOnly = withGlideCellTint(base, '#e8edf5');
    expect(tintedBgOnly.themeOverride).toMatchObject({ bgCell: '#e8edf5', bgCellMedium: '#e8edf5', textDark: '#52525b' });
    // Explicit text overwrites textDark.
    const tinted = withGlideCellTint(base, { bg: '#231d33', text: '#e9d5ff' });
    expect(tinted.themeOverride).toMatchObject({ bgCell: '#231d33', bgCellMedium: '#231d33', textDark: '#e9d5ff' });
    expect((tinted as { data?: string }).data).toBe('Locked value');
    expect((tinted as { readonly?: boolean }).readonly).toBe(true);
    // Original cell untouched.
    expect(base.themeOverride?.bgCell).toBeUndefined();
  });
});
