/** Native vertical spacing metrics for `GlideSheet`.
 *
 *  Row and header heights are integer canvas px. Hosts can tune the base px,
 *  supply an explicit `heightScale` density multiplier, or opt into
 *  font-tracked spacing via `fontSize / baseFontSize`. Pure and DOM-free. */
export const GLIDE_DEFAULT_ROW_HEIGHT = 28;
export const GLIDE_DEFAULT_HEADER_HEIGHT = 30;
export const GLIDE_DEFAULT_FONT_SIZE = 12;

export type GlideHeightMode = 'content' | 'fill';

/** Undefined leaves height to the host's content or fill policy. */
export function glideRowCap(visibleRows?: number): number | undefined {
  return visibleRows !== undefined && Number.isFinite(visibleRows) && visibleRows > 0
    ? Math.max(1, Math.floor(visibleRows))
    : undefined;
}

export interface GlideVerticalMetricsInput {
  baseRowHeight?: number;
  baseHeaderHeight?: number;
  fontSize?: number;
  /** Enables font-tracked spacing (`fontSize / baseFontSize`). */
  baseFontSize?: number;
  /** Explicit density multiplier; wins over `baseFontSize`. */
  heightScale?: number;
}

export interface GlideVerticalMetrics {
  rowHeight: number;
  headerHeight: number;
  scale: number;
}

export function glideVerticalMetrics({
  baseRowHeight = GLIDE_DEFAULT_ROW_HEIGHT,
  baseHeaderHeight = GLIDE_DEFAULT_HEADER_HEIGHT,
  fontSize = GLIDE_DEFAULT_FONT_SIZE,
  baseFontSize,
  heightScale,
}: GlideVerticalMetricsInput = {}): GlideVerticalMetrics {
  const fontScale = baseFontSize !== undefined && baseFontSize > 0 ? fontSize / baseFontSize : 1;
  const scale = heightScale !== undefined && Number.isFinite(heightScale) && heightScale > 0
    ? heightScale
    : fontScale;
  return {
    scale,
    rowHeight: Math.max(1, Math.round(baseRowHeight * scale)),
    headerHeight: Math.max(0, Math.round(baseHeaderHeight * scale)),
  };
}
