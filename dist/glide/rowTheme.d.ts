/**
 * Scene-colour row theme mapping (roadmap 328).
 *
 * Pure helper for hosts that paint a grid row from a scene colour style
 * (`sceneStyle()` in Lemon returns `{ background, color }`). `glideRowTheme`
 * always returns all three canvas theme keys Glide cells use, and blends the
 * hover/range wash (`bgCellMedium`) toward the scene text colour so it stays
 * a deeper/lighter shade of the row colour instead of a neutral grey wash.
 */
export interface GlideRowTheme {
    bgCell: string;
    bgCellMedium: string;
    textDark: string;
}
export interface GlideRowStyle {
    background?: unknown;
    color?: unknown;
}
/** Weight of the scene background in the medium wash (12% text). */
export declare const GLIDE_ROW_WASH_WEIGHT = 0.88;
/** Linear blend of two hex colours — `t` is the weight of `a`. Falls back to
 *  `b` when either colour is not a #rgb/#rrggbb hex. */
export declare function mixGlideHexColors(a: string, b: string, t: number): string;
/** Map a scene style to Glide row-theme keys. Always returns all three keys;
 *  missing/non-string style fields fall back to the default white/black pair. */
export declare function glideRowTheme(style: GlideRowStyle | null | undefined): GlideRowTheme;
