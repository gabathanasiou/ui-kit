import { TOUCH_EDITABLE_FONT } from './coarseTokens';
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
export declare function inputCls(size?: 'md' | 'sm'): string;
/** Reactive proportional input sizing (spread as an inline style next to
 *  `ui-input`): interpolates the canonical input tokens by the global
 *  `coarseScale`, so fields scale with the slider and stay vertically matched
 *  to the kit's buttons. Editable text on a coarse primary pointer keeps the
 *  `TOUCH_EDITABLE_FONT` floor + >=20px line-height ONLY when coarseScale > 0
 *  (the safeguard); at coarse scale 0 (compact/desktop parity) the input keeps
 *  its desktop font and line-height, with no floor or leading bump. */
export declare function useInputSize(size?: 'md' | 'sm'): {
    padding: string;
    fontSize: string;
    lineHeight: string;
};
