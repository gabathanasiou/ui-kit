import { describe, it, expect } from 'vitest';
import {
  glideChromeCssVars,
  glideHeaderChrome,
  glideHexIsDark,
  readGlideAccent,
  resolveGlideChrome,
} from '../glide/chrome';
import { createGlideTheme } from '../glide/theme';

describe('Glide header chrome', () => {
  it('uses one palette for the canvas theme and the DOM chrome vars', () => {
    for (const mode of ['light', 'dark'] as const) {
      const header = glideHeaderChrome(mode);
      const theme = createGlideTheme({ fontSize: 12, mode });
      expect(theme.bgHeader).toBe(header.bgHeader);
      expect(theme.textHeader).toBe(header.textHeader);
      expect(theme.bgHeaderHovered).toBe(header.bgHeaderHovered);
      expect(theme.bgHeaderHasFocus).toBe(header.bgHeaderHasFocus);
      expect(theme.textHeaderSelected).toBe(header.textHeaderSelected);

      const vars = glideChromeCssVars(header, readGlideAccent('emerald'));
      expect(vars['--glide-header-bg']).toBe(header.bgHeader);
      expect(vars['--glide-header-fg']).toBe(header.textHeader);
      expect(vars['--glide-header-hover-bg']).toBe(header.bgHeaderHovered);
      expect(vars['--glide-header-focus-bg']).toBe(header.bgHeaderHasFocus);
      expect(vars['--glide-dom-accent']).toBe('#059669');
    }
    expect(glideHeaderChrome('light').bgHeader).toBe('#ffffff');
    expect(glideHeaderChrome('dark').bgHeader).toBe('#27272a');
  });

  it('resolves overrides over the mode palette and matches createGlideTheme', () => {
    const overrides = { bgHeader: '#101010', textHeader: '#fafafa', accentColor: '#abcdef' };
    const resolved = resolveGlideChrome({ mode: 'light', accent: 'emerald', overrides });
    expect(resolved.header.bgHeader).toBe('#101010');
    expect(resolved.header.textHeader).toBe('#fafafa');
    expect(resolved.header.bgHeaderHovered).toBe(glideHeaderChrome('light').bgHeaderHovered);
    expect(resolved.accentColor).toBe('#abcdef');

    const theme = createGlideTheme({ mode: 'light', accent: '#059669', overrides: { bgHeader: '#101010' } });
    expect(theme.bgHeader).toBe('#101010');
  });

  it('follows ThemeScope accent for the canvas accent token', () => {
    const blue = resolveGlideChrome({ mode: 'dark', accent: 'blue' });
    const emerald = resolveGlideChrome({ mode: 'dark', accent: 'emerald' });
    expect(blue.header.bgHeader).toBe(emerald.header.bgHeader);
    expect(blue.accentColor).toBe('#2563eb');
    expect(emerald.accentColor).toBe('#059669');
  });

  it('detects dark hex header backgrounds and leaves non-hex to the mode fallback', () => {
    expect(glideHexIsDark('#27272a')).toBe(true);
    expect(glideHexIsDark('#000')).toBe(true);
    expect(glideHexIsDark('#ffffff')).toBe(false);
    expect(glideHexIsDark('rgb(0, 0, 0)')).toBeUndefined();
  });
});
