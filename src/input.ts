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
     desktop tokens (md: 12/6/12/16; sm: 8/6/12/16). The coarse touch floor +
     20px leading live in `.ui-touch-editable` (gated on the root
     `data-ui-touch-floor` attribute) so scale 0 keeps compact desktop
     leading — no forced 20px leading anywhere at scale 0. */
  const desktop = size === 'sm' ? 'px-2 py-1.5 text-xs leading-4' : 'px-3 py-1.5 text-xs leading-4';
  return `${desktop} ui-input ui-touch-editable`;
}

/** Reactive proportional input sizing (spread as an inline style next to
 *  `ui-input`): interpolates the canonical input tokens by the global
 *  `coarseScale`, so fields scale with the slider and stay vertically matched
 *  to the kit's buttons. Editable text on a coarse primary pointer keeps the
 *  `TOUCH_EDITABLE_FONT` floor + >=20px line-height ONLY when coarseScale > 0
 *  (the safeguard); at coarse scale 0 (compact/desktop parity) the input keeps
 *  its desktop font and line-height, with no floor or leading bump. */
export function useInputSize(size: 'md' | 'sm' = 'md'): { padding: string; fontSize: string; lineHeight: string } {
  /* Menus/Glide pickers carry MenuDensityProvider density="compact" through
     portals; useMenuTokens resolves it (fine pointers only) so inputs shrink
     with their menu. Outside a provider this is identical to useCoarseTokens. */
  const tokens = useMenuTokens();
  const sized = tokens.input[size];
  const touchFloor = tokens.coarse && tokens.scale > 0;
  return {
    padding: `${sized.py}px ${sized.px}px`,
    fontSize: touchFloor ? TOUCH_EDITABLE_FONT : `${sized.fs}px`,
    lineHeight: `${touchFloor ? Math.max(20, sized.lineHeight) : sized.lineHeight}px`,
  };
}
