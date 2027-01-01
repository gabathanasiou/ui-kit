import { useMemo } from 'react';
import { getDefaultTheme, type Theme } from '@glideapps/glide-data-grid';
import { useKitTheme } from '../ThemeScope';
import { useCoarseTokens } from '../coarseTokens';
import {
  glideHeaderChrome,
  glideHexIsDark,
  readGlideAccent,
  type GlideMode,
} from './chrome';

export { glideHexIsDark, readGlideAccent };
export type { GlideAccent, GlideMode } from './chrome';

/**
 * Glide's canvas theme, resolved from the kit.
 *
 * Glide paints on a canvas: every colour must be a concrete value, so CSS
 * custom properties are read once per theme change and merged into a `Theme`
 * object (canvas `fillStyle` does not resolve `var(--…)`).
 *
 * The neutral ladder is the kit's zinc palette in both modes; the accent comes
 * from `--ui-accent-*` so the Theme lab's blue/emerald choice reaches the grid's
 * selection + custom-cell buttons. The header palette comes from the shared
 * `glideHeaderChrome` tokens so `GlideTableSection` bands and host adapters
 * match the painted canvas header.
 */

export interface GlideCellColors {
  /** Read-only text (role labels, ids). */
  muted: string;
  /** Secondary/disabled text. */
  faint: string;
  /** A cell whose value is a local override (amber). */
  override: string;
  /** Editable-cell wash at rest. */
  editableBg: string;
  /** Editable-cell wash on the hovered row. */
  editableHoverBg: string;
  /** Read-only cell on the hovered row (neutral, never the editable blue). */
  readonlyHoverBg: string;
  /** Calculated cell surface — quiet, persistent even when idle/unfocused. */
  calculatedBg: string;
  /** Calculated cell surface on the hovered target. */
  calculatedHoverBg: string;
}

export function glideCellColors(mode: GlideMode = 'light'): GlideCellColors {
  return mode === 'dark'
    ? {
      muted: '#a1a1aa',
      faint: '#71717a',
      override: '#fbbf24',
      editableBg: '#27272a',
      editableHoverBg: '#3f3f46',
      readonlyHoverBg: '#27272a',
      calculatedBg: '#1f2a36',
      calculatedHoverBg: '#283646',
    }
    : {
      muted: '#52525b',
      faint: '#71717a',
      override: '#b45309',
      editableBg: '#eff6ff',
      editableHoverBg: '#dbeafe',
      readonlyHoverBg: '#f4f4f5',
      calculatedBg: '#eef3f8',
      calculatedHoverBg: '#e3ebf3',
    };
}

/** Glide's canvas theme plus the kit's responsive control-lane width. */
export interface GlideTheme extends Theme {
  /** Painted control lane default (px) — coarse-scaled for touch; desktop 24. */
  glideControlLane?: number;
  /** Painted annotation/action trailing lane (px). */
  glideAnnotationLane?: number;
  /** Painted control glyph cap (px). */
  glideGlyphSize?: number;
  /** Painted meta/face type (px). */
  glideMetaFontSize?: number;
  /** Painted small type (px). */
  glideSmallFontSize?: number;
}

export interface GlideThemeOptions {
  fontSize?: number;
  mode?: GlideMode;
  /** Canvas accent (selection, primary custom cells). */
  accent?: string;
  /** Responsive control-lane width (px); omit for the Glide default. */
  controlLane?: number;
  /** Responsive annotation lane (px). */
  annotationLane?: number;
  /** Painted glyph cap (px). */
  glyphSize?: number;
  /** Painted meta/small type (px). */
  metaFontSize?: number;
  smallFontSize?: number;
  /** Cell padding (defaults 8/4 desktop). */
  cellHorizontalPadding?: number;
  cellVerticalPadding?: number;
  /** Row/header heights derive from the font size; hosts tune the base paddings. */
  overrides?: Partial<GlideTheme>;
}

/** Builds the DataEditor `theme` for one mode + accent. */
export function createGlideTheme(options: GlideThemeOptions = {}): GlideTheme {
  const {
    fontSize = 12,
    mode = 'light',
    accent = '#2563eb',
    controlLane,
    annotationLane,
    glyphSize,
    metaFontSize,
    smallFontSize,
    cellHorizontalPadding = 8,
    cellVerticalPadding = 4,
    overrides,
  } = options;
  const base = getDefaultTheme();
  const light = mode === 'light';
  return {
    ...base,
    accentColor: accent,
    accentFg: '#ffffff',
    accentLight: light ? '#dbeafe' : '#3f3f46',
    textDark: light ? '#18181b' : '#ffffff',
    textMedium: light ? '#71717a' : '#a1a1aa',
    textLight: light ? '#a1a1aa' : '#71717a',
    textBubble: light ? '#18181b' : '#ffffff',
    ...glideHeaderChrome(mode),
    bgCell: light ? '#ffffff' : '#18181b',
    bgCellMedium: light ? '#fafafa' : '#1c1c1f',
    bgBubble: light ? '#f4f4f5' : '#27272a',
    bgBubbleSelected: light ? '#dbeafe' : '#3f3f46',
    bgSearchResult: light ? '#fef08a' : '#713f12',
    borderColor: light ? '#e4e4e7' : '#3f3f46',
    drilldownBorder: light ? '#e4e4e7' : '#3f3f46',
    linkColor: accent,
    cellHorizontalPadding,
    cellVerticalPadding,
    headerFontStyle: `600 ${Math.max(10, fontSize - 1)}px`,
    baseFontStyle: `${fontSize}px`,
    markerFontStyle: `500 ${fontSize}px`,
    fontFamily: 'Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif',
    editorFontSize: `${fontSize}px`,
    lineHeight: 1.4,
    /* fork: role-aware focus reads this; editable focus stays the accent. */
    glideMutedFocusColor: light ? '#71717a' : '#a1a1aa',
    ...(controlLane !== undefined ? { glideControlLane: controlLane } : null),
    ...(annotationLane !== undefined ? { glideAnnotationLane: annotationLane } : null),
    ...(glyphSize !== undefined ? { glideGlyphSize: glyphSize } : null),
    ...(metaFontSize !== undefined ? { glideMetaFontSize: metaFontSize } : null),
    ...(smallFontSize !== undefined ? { glideSmallFontSize: smallFontSize } : null),
    ...overrides,
  } as GlideTheme;
}

/** The ambient kit mode + accent as a grid theme. Re-resolves when the Theme
 *  lab (or a project chrome) changes mode/accent — or a host changes its
 *  overrides. */
export function useGlideTheme(fontSize = 12, overrides?: Partial<GlideTheme>): {
  theme: GlideTheme;
  cellColors: GlideCellColors;
  mode: GlideMode;
  /** Effective font size (host fontSize or the coarse Glide track when bumped). */
  fontSize: number;
  /** True when a coarse pointer has coarseScale > 0 (touch track active). */
  bumped: boolean;
} {
  const kit = useKitTheme();
  const mode: GlideMode = kit?.mode ?? 'light';
  const tokens = useCoarseTokens();
  const { menu, glide } = tokens;
  const bumped = tokens.coarse && tokens.scale > 0;
  const controlLane = menu.touchTarget;
  /* Coarse pointers (>0) get the canonical Glide type/padding/glyph track;
     at scale 0 (and fine pointers) the host's fontSize/pixels are untouched —
     no compounding with a host's own coarse font. */
  const effectiveFontSize = bumped ? Math.max(fontSize, glide.fontSize) : fontSize;
  return useMemo(() => {
    const accent = readGlideAccent(kit?.accent ?? 'zinc');
    return {
      theme: createGlideTheme({
        fontSize: effectiveFontSize,
        mode,
        accent,
        controlLane,
        annotationLane: glide.annotationLane,
        glyphSize: glide.glyph,
        metaFontSize: glide.metaFs,
        smallFontSize: glide.smallFs,
        cellHorizontalPadding: glide.cellPadX,
        cellVerticalPadding: glide.cellPadY,
        overrides,
      }),
      cellColors: glideCellColors(mode),
      mode,
      fontSize: effectiveFontSize,
      bumped,
    };
  }, [mode, kit?.accent, effectiveFontSize, controlLane, glide.annotationLane, glide.glyph, glide.metaFs, glide.smallFs, glide.cellPadX, glide.cellPadY, bumped, overrides]);
}
