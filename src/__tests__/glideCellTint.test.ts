// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';

/* The public `../glide` barrel pulls `GlideSheet` → `device.ts`, which reads
   `window.matchMedia` at module load; jsdom does not implement it. */
vi.hoisted(() => {
  const w = globalThis.window as (Window & typeof globalThis) | undefined;
  if (w && typeof w.matchMedia !== 'function') {
    w.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof w.matchMedia;
  }
});

// @ts-expect-error Vite raw import — no node types in this project.
import forkCellsSource from '../../vendor/glide-data-grid/dist/esm/internal/data-grid/render/data-grid-render.cells.js?raw';
import {
  GLIDE_SELECTION_WASH_ALPHA,
  glideSelectionWash,
  textCell,
  withGlideCellTint,
  withGlideRoleSurface,
} from '../glide';
import {
  GLIDE_SELECTION_WASH_ALPHA as CONTROLS_WASH_ALPHA,
  glideSelectionWash as controlsGlideSelectionWash,
  withGlideCellTint as controlsWithGlideCellTint,
  withGlideRoleSurface as controlsWithGlideRoleSurface,
} from '../glide/controls';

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
    expect(glideSelectionWash('#f008')).toBe('rgba(255, 0, 0, 0.5333)');
  });

  it('parses hsl/hsla like the fork', () => {
    expect(glideSelectionWash('hsl(210, 50%, 40%)')).toBe('rgba(51, 102, 153, 0.18)');
    expect(glideSelectionWash('hsla(210, 50%, 40%, 0.2)')).toBe('rgba(51, 102, 153, 0.2)');
    expect(glideSelectionWash('hsl(210 50% 40% / 0.2)', 2)).toBe('rgba(51, 102, 153, 0.36)');
  });

  it('leaves unparseable colours unchanged (never a black wash)', () => {
    expect(glideSelectionWash('var(--selection)')).toBe('var(--selection)');
    expect(glideSelectionWash('rebeccapurple')).toBe('rebeccapurple');
    expect(glideSelectionWash('color-mix(in srgb, red 50%, blue)')).toBe('color-mix(in srgb, red 50%, blue)');
  });
});

describe('public barrels + fork contract', () => {
  it('exports the colour API from both public entry points', () => {
    expect(CONTROLS_WASH_ALPHA).toBe(GLIDE_SELECTION_WASH_ALPHA);
    expect(controlsGlideSelectionWash).toBe(glideSelectionWash);
    expect(controlsWithGlideCellTint).toBe(withGlideCellTint);
    expect(controlsWithGlideRoleSurface).toBe(withGlideRoleSurface);
  });

  it('keeps the fork wash alpha, withAlpha use and role marker in sync with the kit', () => {
    expect(forkCellsSource).toContain(`const GLIDE_SELECTION_WASH_ALPHA = ${GLIDE_SELECTION_WASH_ALPHA};`);
    expect(forkCellsSource).toContain('withAlpha(accentFill, GLIDE_SELECTION_WASH_ALPHA)');
    expect(forkCellsSource).toContain('cell.glideRoleBg !== true');
  });
});

describe('withGlideCellTint', () => {
  it('stamps bgCell + bgCellMedium and preserves the cell type + role', () => {
    const cell = withGlideCellTint(textCell('Custom value'), '#f5f3ff');
    expect(cell.kind).toBe('text');
    expect(cell.themeOverride).toMatchObject({ bgCell: '#f5f3ff', bgCellMedium: '#f5f3ff' });
    expect(cell.themeOverride?.textDark).toBeUndefined();
    // Colours do not change the semantic role and never mark a role surface.
    expect((cell as { glideRole?: string }).glideRole).toBeUndefined();
    expect('glideRoleBg' in cell).toBe(false);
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

  it('clears a role-surface marker so a deliberate tint always washes', () => {
    const roleCell = withGlideRoleSurface(textCell('Value'), '#eff6ff');
    expect(roleCell.glideRoleBg).toBe(true);
    const tinted = withGlideCellTint(roleCell, '#f5f3ff');
    expect(tinted.glideRoleBg).toBeUndefined();
    expect('glideRoleBg' in tinted).toBe(false);
    expect(tinted.themeOverride).toMatchObject({ bgCell: '#f5f3ff', bgCellMedium: '#f5f3ff' });
    // Original role cell untouched.
    expect(roleCell.glideRoleBg).toBe(true);
  });
});

describe('withGlideRoleSurface', () => {
  it('stamps the automatic role/hover surface marker + background', () => {
    const cell = withGlideRoleSurface(textCell('Editable'), '#eff6ff');
    expect(cell.glideRoleBg).toBe(true);
    expect(cell.themeOverride).toMatchObject({ bgCell: '#eff6ff', bgCellMedium: '#eff6ff' });
    expect(cell.kind).toBe('text');
    expect((cell as { glideRole?: string }).glideRole).toBeUndefined();
  });

  it('merges existing themeOverride keys and leaves the original untouched', () => {
    const base = textCell('Read-only', { readonly: true, themeOverride: { textDark: '#52525b' } });
    const role = withGlideRoleSurface(base, '#f4f4f5');
    expect(role.glideRoleBg).toBe(true);
    expect(role.themeOverride).toMatchObject({ bgCell: '#f4f4f5', bgCellMedium: '#f4f4f5', textDark: '#52525b' });
    expect(base.glideRoleBg).toBeUndefined();
    expect(base.themeOverride?.bgCell).toBeUndefined();
  });
});
