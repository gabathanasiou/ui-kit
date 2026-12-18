"use client";
import { IS_COARSE, getCoarseScale, useCoarseSize } from './device';

/** The kit's text-input recipe — `.ui-input` token (bg/border/color/radius
 *  come from tokens.css per theme) + the modal/dialog sizing bump (touch
 *  devices get the coarse tap target, gated by the global coarseScale knob —
 *  setCoarseScale(0) renders desktop-sized fields everywhere). Consumers use
 *  this for any free-text field inside a Modal/Dialog/panel instead of
 *  hand-composing padding:
 *
 *    <input className={`w-full ${inputCls()}`} … />
 *
 * `size` picks the vertical rhythm: `'md'` (default, modal/dialog bodies) or
 *  `'sm'` (compact chrome fields). */
export function inputCls(size: 'md' | 'sm' = 'md'): string {
  const coarse = IS_COARSE && getCoarseScale() > 0;
  if (size === 'sm') {
    return `${coarse ? 'px-3 py-2 text-sm' : 'px-2 py-1.5 text-xs'} ui-input ui-touch-editable`;
  }
  /* Same 30px control box as the buttons/Seg (6 + 6 + 16 + 2 border) — the
     old 8px padding made md fields 34px and they never sat level in a row. */
  return `${coarse ? 'px-4 py-3 text-sm' : 'px-3 py-1.5 text-xs'} ui-input ui-touch-editable`;
}

/** PROPORTIONAL input sizing (spread as an inline style next to `ui-input`):
 *  interpolates by the global coarseScale so fields scale with the slider. The
 *  `md` size is vertically MATCHED to the kit Button (same padding + font), so
 *  a textbox sits level with an adjacent button. Tailwind can't JIT runtime
 *  classes, hence inline styles. */
/** Touch-capable contexts must focus editable text at >= 16 CSS px or iOS
 *  Safari may zoom the page (and raising only a label breaks caret alignment).
 *  `max(16px, 1rem)` respects a larger author root size. Gate on the primary
 *  coarse pointer (`IS_COARSE`), never on mere touch hardware: a touch-capable
 *  laptop driven by mouse/trackpad keeps its compact control alignment. */
export const TOUCH_EDITABLE_FONT = 'max(16px, 1rem)';

export function useInputSize(size: 'md' | 'sm' = 'md'): { padding: string; fontSize: string } {
  const sized = size === 'sm'
    ? useCoarseSize({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 })
    : useCoarseSize({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return IS_COARSE ? { ...sized, fontSize: TOUCH_EDITABLE_FONT } : sized;
}
