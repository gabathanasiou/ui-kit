import type { LocalRect } from '../floating/space';

/** Single gap kept between the active editor and the keyboard/visible edge. */
export const GLIDE_KEYBOARD_MARGIN_PX = 12;

export interface GlideKeyboardBand {
  top: number;
  bottom: number;
}

/** Keyboard-free visible band in the overlay layer's local CSS pixels. */
export function glideKeyboardBand(viewport: LocalRect, margin = GLIDE_KEYBOARD_MARGIN_PX): GlideKeyboardBand | null {
  const top = viewport.y + margin;
  const bottom = viewport.y + viewport.height - margin;
  if (!Number.isFinite(top) || !Number.isFinite(bottom) || bottom <= top) return null;
  return { top, bottom };
}

/**
 * Minimal UPWARD local-pixel shortfall that brings `rect`'s bottom inside
 * `band`. Never returns a negative value: during a keyboard session there is
 * no reverse/top correction (that caused caret/typing oscillation). Zero when
 * the rect already fits. Pure for unit tests.
 */
export function glideKeyboardRevealDelta(
  rect: { y: number; height: number },
  band: GlideKeyboardBand,
): number {
  const overflow = rect.y + rect.height - band.bottom;
  return overflow > 0 ? overflow : 0;
}

/**
 * True when the visible viewport is shorter than the layout viewport even
 * after accounting for pinch zoom (`layout / scale`). A pure pinch zoom (the
 * visible box shrinks by the zoom factor) or an offset-only pan never counts
 * as a keyboard inset; zoom PLUS a real keyboard shrink does. Pure.
 */
export function keyboardOcclusion(
  layoutHeight: number,
  visibleClientHeight: number,
  zoom = 1,
): number {
  if (!Number.isFinite(layoutHeight) || !Number.isFinite(visibleClientHeight)) return 0;
  const z = Number.isFinite(zoom) && zoom > 1 ? zoom : 1;
  return Math.max(0, layoutHeight / z - visibleClientHeight);
}

export function keyboardInsetAboveZoom(
  layoutHeight: number,
  visibleClientHeight: number,
  zoom = 1,
  tolerance = 1,
): boolean {
  return keyboardOcclusion(layoutHeight, visibleClientHeight, zoom) > tolerance;
}

/** Convert a layer-local scroll shortfall into page CSS px (layer scale aware). */
export function pageScrollDelta(localDelta: number, layerScaleY = 1): number {
  if (!Number.isFinite(localDelta) || localDelta <= 0) return 0;
  const sy = Number.isFinite(layerScaleY) && layerScaleY > 0 ? layerScaleY : 1;
  return localDelta * sy;
}

export interface KeyboardPageScrollTargetInput {
  /** Root/page scroll position captured before the keyboard opened. */
  baselineScroll: number;
  /** Pre-keyboard cell rect in the overlay layer's unpanned local space. */
  anchor: { y: number; height: number };
  /** Current visible viewport in layer-local CSS px (height matters; pan does not). */
  viewport: { width: number; height: number };
  /** Page scroll range max (scrollHeight - clientHeight). */
  maxScroll: number;
  margin?: number;
  scaleY?: number;
}

/**
 * Absolute page-scroll position the keyboard reveal should end at. It is based
 * on the PRE-KEYBOARD anchor + the final visible viewport height, never on the
 * browser's interim scroll/pan state: iOS WKWebView may auto-scroll the root
 * while opening the keyboard, so the coordinator reconciles that UA
 * displacement back to this one minimal target (clamped to the page range).
 * The visualViewport offset pan is ignored here (measured separately by
 * `keyboardOcclusion`); it is never subtracted from the root scroll. Pure.
 */
export function keyboardPageScrollTarget(input: KeyboardPageScrollTargetInput): number {
  const { baselineScroll, anchor, viewport, maxScroll } = input;
  const base = Number.isFinite(baselineScroll) ? Math.max(0, baselineScroll) : 0;
  const max = Number.isFinite(maxScroll) ? Math.max(0, maxScroll) : 0;
  const band = glideKeyboardBand(
    { x: 0, y: 0, width: viewport.width, height: viewport.height },
    input.margin ?? GLIDE_KEYBOARD_MARGIN_PX,
  );
  const delta = band ? glideKeyboardRevealDelta(anchor, band) : 0;
  const target = base + pageScrollDelta(delta, input.scaleY ?? 1);
  return Math.min(max, Math.max(0, target));
}
