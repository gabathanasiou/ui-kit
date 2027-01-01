/** Native vertical spacing metrics for `GlideSheet`.
 *
 *  Row and header heights are integer canvas px. Hosts can tune the base px,
 *  supply an explicit `heightScale` density multiplier, or opt into
 *  font-tracked spacing via `fontSize / baseFontSize`. Pure and DOM-free. */
export declare const GLIDE_DEFAULT_ROW_HEIGHT = 28;
export declare const GLIDE_DEFAULT_HEADER_HEIGHT = 30;
export declare const GLIDE_DEFAULT_FONT_SIZE = 12;
export type GlideHeightMode = 'content' | 'fill';
/** Undefined leaves height to the host's content or fill policy. */
export declare function glideRowCap(visibleRows?: number): number | undefined;
export interface GlideVerticalMetricsInput {
    baseRowHeight?: number;
    baseHeaderHeight?: number;
    fontSize?: number;
    /** Enables font-tracked spacing (`fontSize / baseFontSize`). */
    baseFontSize?: number;
    /** Explicit density multiplier; wins over `baseFontSize`. */
    heightScale?: number;
    /** Coarse track floor (only passed when coarseScale > 0). */
    minRowHeight?: number;
    minHeaderHeight?: number;
}
export interface GlideVerticalMetrics {
    rowHeight: number;
    headerHeight: number;
    scale: number;
}
export declare function glideVerticalMetrics({ baseRowHeight, baseHeaderHeight, fontSize, baseFontSize, heightScale, minRowHeight, minHeaderHeight, }?: GlideVerticalMetricsInput): GlideVerticalMetrics;
