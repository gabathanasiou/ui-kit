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
export declare function inputCls(size?: 'md' | 'sm'): string;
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
export declare const TOUCH_EDITABLE_FONT = "max(16px, 1rem)";
export declare function useInputSize(size?: 'md' | 'sm'): {
    padding: string;
    fontSize: string;
};
