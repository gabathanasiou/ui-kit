/**
 * Pure Glide chrome tokens — the resolved header palette and the CSS custom
 * properties the DOM chrome (section bands, header controls) shares with the
 * canvas theme. No Glide runtime import: this module is safe on the package
 * root entry (importing a kit button must not pull the grid).
 */

export type GlideMode = 'light' | 'dark';
export type GlideAccent = 'zinc' | 'blue' | 'emerald';

const ACCENT_HEX: Record<GlideAccent, string> = {
  zinc: '#52525b',
  blue: '#2563eb',
  emerald: '#059669',
};

/** The kit accent as a canvas colour. Canvas cannot read `var(--…)`, so the
 *  corner is resolved from the accent NAME (the same 600 hex each preset sets
 *  in tokens.css) so the grid follows the Theme lab without DOM probing. */
export function readGlideAccent(accent: GlideAccent = 'zinc'): string {
  return ACCENT_HEX[accent] ?? ACCENT_HEX.zinc;
}

/** The canvas header palette for one mode. ONE source for `createGlideTheme`,
 *  `GlideTableSection`'s DOM header band and host adapters (Lemon's
 *  `createGlideTheme` spreads the same tokens). */
export interface GlideHeaderChrome {
  bgIconHeader: string;
  fgIconHeader: string;
  textHeader: string;
  textHeaderSelected: string;
  bgHeader: string;
  bgHeaderHasFocus: string;
  bgHeaderHovered: string;
}

export const GLIDE_HEADER_CHROME_KEYS = [
  'bgIconHeader',
  'fgIconHeader',
  'textHeader',
  'textHeaderSelected',
  'bgHeader',
  'bgHeaderHasFocus',
  'bgHeaderHovered',
] as const satisfies readonly (keyof GlideHeaderChrome)[];

export function glideHeaderChrome(mode: GlideMode = 'light'): GlideHeaderChrome {
  return mode === 'dark'
    ? {
      bgIconHeader: '#27272a',
      fgIconHeader: '#a1a1aa',
      textHeader: '#a1a1aa',
      textHeaderSelected: '#ffffff',
      bgHeader: '#27272a',
      bgHeaderHasFocus: '#3f3f46',
      bgHeaderHovered: '#3f3f46',
    }
    : {
      bgIconHeader: '#ffffff',
      fgIconHeader: '#52525b',
      textHeader: '#71717a',
      textHeaderSelected: '#ffffff',
      bgHeader: '#ffffff',
      bgHeaderHasFocus: '#e4e4e7',
      bgHeaderHovered: '#f4f4f5',
    };
}

export type GlideHeaderOverrides = Partial<GlideHeaderChrome> & { accentColor?: string };

/** Merge declared canvas colour overrides over the mode palette so DOM chrome
 *  matches a host's `themeOverrides`. */
export function applyGlideHeaderOverrides(
  mode: GlideMode,
  overrides?: GlideHeaderOverrides,
): GlideHeaderChrome {
  const header = glideHeaderChrome(mode);
  if (!overrides) return header;
  for (const key of GLIDE_HEADER_CHROME_KEYS) {
    const value = overrides[key];
    if (typeof value === 'string' && value.length > 0) header[key] = value;
  }
  return header;
}

export interface GlideChrome {
  mode: GlideMode;
  header: GlideHeaderChrome;
  accentColor: string;
}

export interface ResolveGlideChromeOptions {
  mode?: GlideMode;
  accent?: GlideAccent;
  overrides?: GlideHeaderOverrides;
}

/** The section/header view of the resolved Glide theme: ambient mode + accent
 *  with optional canvas overrides on top — the same inputs `useGlideTheme`
 *  feeds `createGlideTheme`. */
export function resolveGlideChrome({
  mode = 'light',
  accent = 'zinc',
  overrides,
}: ResolveGlideChromeOptions = {}): GlideChrome {
  return {
    mode,
    header: applyGlideHeaderOverrides(mode, overrides),
    accentColor: overrides?.accentColor ?? readGlideAccent(accent),
  };
}

export interface GlideChromeCssVars {
  '--glide-header-bg': string;
  '--glide-header-fg': string;
  '--glide-header-fg-selected': string;
  '--glide-header-hover-bg': string;
  '--glide-header-focus-bg': string;
  '--glide-dom-accent': string;
}

/** CSS custom properties published by `GlideSheet` and `GlideTableSection`.
 *  Header controls/bands read these instead of a second palette. */
export function glideChromeCssVars(header: GlideHeaderChrome, accentColor: string): GlideChromeCssVars {
  return {
    '--glide-header-bg': header.bgHeader,
    '--glide-header-fg': header.textHeader,
    '--glide-header-fg-selected': header.textHeaderSelected,
    '--glide-header-hover-bg': header.bgHeaderHovered,
    '--glide-header-focus-bg': header.bgHeaderHasFocus,
    '--glide-dom-accent': accentColor,
  };
}

/** Luminance check for a hex canvas colour; undefined when the colour is not
 *  a plain hex (callers fall back to the mode). */
export function glideHexIsDark(color: unknown): boolean | undefined {
  const raw = String(color ?? '').trim();
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(raw);
  if (!match) return undefined;
  const hex = match[1].length === 3
    ? match[1].split('').map(ch => ch + ch).join('')
    : match[1];
  const value = Number.parseInt(hex, 16);
  const luminance = (0.2126 * ((value >> 16) & 255) + 0.7152 * ((value >> 8) & 255) + 0.0722 * (value & 255)) / 255;
  return luminance < 0.45;
}
