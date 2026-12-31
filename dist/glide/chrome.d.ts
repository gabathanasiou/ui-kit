/**
 * Pure Glide chrome tokens — the resolved header palette and the CSS custom
 * properties the DOM chrome (section bands, header controls) shares with the
 * canvas theme. No Glide runtime import: this module is safe on the package
 * root entry (importing a kit button must not pull the grid).
 */
export type GlideMode = 'light' | 'dark';
export type GlideAccent = 'zinc' | 'blue' | 'emerald';
/** The kit accent as a canvas colour. Canvas cannot read `var(--…)`, so the
 *  corner is resolved from the accent NAME (the same 600 hex each preset sets
 *  in tokens.css) so the grid follows the Theme lab without DOM probing. */
export declare function readGlideAccent(accent?: GlideAccent): string;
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
export declare const GLIDE_HEADER_CHROME_KEYS: readonly ["bgIconHeader", "fgIconHeader", "textHeader", "textHeaderSelected", "bgHeader", "bgHeaderHasFocus", "bgHeaderHovered"];
export declare function glideHeaderChrome(mode?: GlideMode): GlideHeaderChrome;
export type GlideHeaderOverrides = Partial<GlideHeaderChrome> & {
    accentColor?: string;
};
/** Merge declared canvas colour overrides over the mode palette so DOM chrome
 *  matches a host's `themeOverrides`. */
export declare function applyGlideHeaderOverrides(mode: GlideMode, overrides?: GlideHeaderOverrides): GlideHeaderChrome;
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
export declare function resolveGlideChrome({ mode, accent, overrides, }?: ResolveGlideChromeOptions): GlideChrome;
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
export declare function glideChromeCssVars(header: GlideHeaderChrome, accentColor: string): GlideChromeCssVars;
/** Luminance check for a hex canvas colour; undefined when the colour is not
 *  a plain hex (callers fall back to the mode). */
export declare function glideHexIsDark(color: unknown): boolean | undefined;
