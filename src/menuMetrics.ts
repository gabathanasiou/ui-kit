"use client";

/* Real viewport geometry for every floating menu surface (roadmap 336 + 452).
 *
 * The shared implementation moved to `frameMetrics.ts` (`readFrame` /
 * `observeFrame`); these re-exports keep existing kit/app imports stable.
 */

export { visualViewportBox, safeAreaInsets } from './frameMetrics';
export type { Insets, Rect, Frame } from './frameMetrics';
export type SafeAreaInsets = import('./frameMetrics').Insets;
export type VisualBox = import('./frameMetrics').Rect;
