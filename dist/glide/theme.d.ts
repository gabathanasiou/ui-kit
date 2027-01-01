import { type Theme } from '@glideapps/glide-data-grid';
import { glideHexIsDark, readGlideAccent, type GlideMode } from './chrome';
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
export declare function glideCellColors(mode?: GlideMode): GlideCellColors;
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
export declare function createGlideTheme(options?: GlideThemeOptions): GlideTheme;
/** The ambient kit mode + accent as a grid theme. Re-resolves when the Theme
 *  lab (or a project chrome) changes mode/accent — or a host changes its
 *  overrides. */
export declare function useGlideTheme(fontSize?: number, overrides?: Partial<GlideTheme>): {
    theme: GlideTheme;
    cellColors: GlideCellColors;
    mode: GlideMode;
    /** Effective font size (host fontSize or the coarse Glide track when bumped). */
    fontSize: number;
    /** True when a coarse pointer has coarseScale > 0 (touch track active). */
    bumped: boolean;
};
