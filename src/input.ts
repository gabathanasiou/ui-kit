"use client";
import { TOUCH_EDITABLE_FONT } from './coarseTokens';
import { useMenuTokens } from './menuDensity';

export { TOUCH_EDITABLE_FONT };

/** The kit's text-input recipe — `.ui-input` token (bg/border/color/radius
 *  come from tokens.css per theme) + the canonical desktop control classes.
 *
 *  `inputCls` is the STATIC class-string helper (safe to call outside React /
 *  in plain class names). It carries the desktop geometry from the canonical
 *  coarse tokens (`coarseTokens.ts` → input.md/sm) plus the coarse touch
 *  editing floor via `.ui-touch-editable`; on a coarse pointer its leading is
 *  raised to 20px so the 16px floor never clips. For the proportional coarse
 *  scale, pair it with `useInputSize(size)` spread on the element's style —
 *  the two share the same canonical tokens (and the surrounding menu density),
 *  so desktop renders identically:
 *
 *    <input className={`w-full ${inputCls('md')}`} style={useInputSize('md')} … />
 *
 *  `size` picks the vertical rhythm: `'md'` (default, modal/dialog bodies) or
 *  `'sm'` (compact chrome fields). */
export function inputCls(size: 'md' | 'sm' = 'md'): string {
  /* Tailwind classes must be static literals; these mirror the canonical
     desktop tokens (md: 12/6/12/16; sm: 8/6/12/16). */
  const desktop = size === 'sm' ? 'px-2 py-1.5 text-xs leading-4' : 'px-3 py-1.5 text-xs leading-4';
  return `${desktop} [@media(pointer:coarse)]:leading-5 ui-input ui-touch-editable`;
}

/** Reactive proportional input sizing (spread as an inline style next to
 *  `ui-input`): interpolates the canonical input tokens by the global
 *  `coarseScale`, so fields scale with the slider and stay vertically matched
 *  to the kit's buttons. Editable text on a coarse primary pointer keeps the
 *  16px iOS focus-zoom floor (`TOUCH_EDITABLE_FONT`) at every knob position;
 *  its line-height never drops below 20px so the floor never clips. */
export function useInputSize(size: 'md' | 'sm' = 'md'): { padding: string; fontSize: string; lineHeight: string } {
  /* Menus/Glide pickers carry MenuDensityProvider density="compact" through
     portals; useMenuTokens resolves it (fine pointers only) so inputs shrink
     with their menu. Outside a provider this is identical to useCoarseTokens. */
  const tokens = useMenuTokens();
  const sized = tokens.input[size];
  return {
    padding: `${sized.py}px ${sized.px}px`,
    fontSize: tokens.coarse ? TOUCH_EDITABLE_FONT : `${sized.fs}px`,
    lineHeight: `${tokens.coarse ? Math.max(20, sized.lineHeight) : sized.lineHeight}px`,
  };
}
