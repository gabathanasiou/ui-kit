"use client";
import { useState, useEffect } from 'react';

/* Leaf module for the global coarse-scale knob (no imports from the rest of
   the kit — device.ts, coarseTokens.ts and coarseCssVars can all depend on it
   without a cycle). */

const IS_BROWSER = typeof window !== 'undefined';
export const IS_COARSE = IS_BROWSER && window.matchMedia('(pointer: coarse)').matches;

/* Global coarse-scaling knob (0…1, default 0.5). The kit's components pick
   touch-sized classes when the device is coarse; 0.5 (50%) is the DEFAULT —
   halfway to the full coarse bump, big enough for touch without blowing up.
   Set it at app boot via setCoarseScale() BEFORE mounting kit components —
   the coarse sizing is read at render, so it applies live. 0 = desktop sizes
   everywhere (and compact density / no editable-text floor). */
let _coarseScale = 0.5;
const _coarseScaleListeners = new Set<() => void>();
export function setCoarseScale(n: number) {
  _coarseScale = Math.max(0, Math.min(1, n));
  _coarseScaleListeners.forEach(fn => fn());
}
export function getCoarseScale(): number {
  return _coarseScale;
}
/** Subscribe to knob changes (called live after setCoarseScale). */
export function subscribeCoarseScale(fn: () => void): () => void {
  _coarseScaleListeners.add(fn);
  return () => { _coarseScaleListeners.delete(fn); };
}

/** True only when a coarse pointer actually gets the touch bump (> 0).
 *  At scale 0 a coarse device is byte-identical to desktop: compact density
 *  is honoured and the editable-text floor is OFF. */
export function isCoarseBumped(coarse: boolean, scale: number): boolean {
  return coarse && scale > 0;
}

/** Reactive numeric coarse scale (0…1) — for controllers/displays. */
export function useCoarseScale(): number {
  const [, tick] = useState(0);
  useEffect(() => {
    const fn = () => tick(n => n + 1);
    _coarseScaleListeners.add(fn);
    return () => { _coarseScaleListeners.delete(fn); };
  }, []);
  return _coarseScale;
}

/** Interpolate a desktop→coarse pixel pair by the coarse scale (0…1). On FINE
 *  devices (non-coarse pointer) this ALWAYS returns the desktop value — the
 *  knob only ever affects coarse devices, never desktops. */
export function coarsePx(desktop: number, coarse: number, scale: number): number {
  if (!IS_COARSE) return desktop;
  return Math.round(desktop + (coarse - desktop) * scale);
}

/** A padding + font-size pair interpolated by the coarse scale — returned as
 *  an INLINE style (Tailwind can't JIT arbitrary classes generated at runtime,
 *  so true proportional % needs style objects). */
export function useCoarseSize(
  desktop: { px: number; py: number; fs: number },
  coarse: { px: number; py: number; fs: number },
): { padding: string; fontSize: string } {
  const scale = useCoarseScale();
  const active = IS_COARSE && scale > 0;
  if (!active) return { padding: `${desktop.py}px ${desktop.px}px`, fontSize: `${desktop.fs}px` };
  return {
    padding: `${coarsePx(desktop.py, coarse.py, scale)}px ${coarsePx(desktop.px, coarse.px, scale)}px`,
    fontSize: `${coarsePx(desktop.fs, coarse.fs, scale)}px`,
  };
}
