import React from 'react';
/**
 * Toolbar/action button — the shared button recipe so consumer toolbars stop
 * hand-writing bespoke styles.
 *
 * Variants:
 *  - `subtle`      — quiet toolbar button (menu triggers, secondary actions)
 *  - `primary`     — solid call-to-action (Save, Add, Print); the fill is the
 *                    project identity's HEADER step and deliberately survives
 *                    a neutral surface (see `identityAccent`); `cloud` forces
 *                    Drive blue / shared emerald where the scope has no identity
 *  - `solid`       — the raised, bordered modal primary (the footer-hero
 *                    recipe): mode-aware zinc by default, project accent on an
 *                    accent surface. Use it for a primary action INSIDE a
 *                    modal body; footers use `ModalFooterButton` (same tokens)
 *  - `outline`     — the quiet button WITH a visible outline: same box and
 *                    text weight as `subtle`, a 1px border painted as an inset
 *                    shadow (so it never changes the button's size), and the
 *                    same hover fill. Use it for a secondary action that must
 *                    read as a button at rest (empty states, side-by-side
 *                    choices, file dialogs).
 *  - `danger-ghost` — destructive action in text+ghost form
 *  - `tab`         — the mini-tab recipe (PageToolbar sub-tabs): solid dark
 *                    pill when `active`, quiet hover otherwise
 *  - `tab-header`  — the top-tab recipe (AppHeader header tabs): inverted
 *                    white pill when `active`, quiet hover on the dark header
 *
 * Themes: `light` (default, light toolbars/pages) and `dark` (dark toolbars).
 * Sizes are baked in (toolbar micro scale; coarse-pointer devices — iPad —
 * get the touch-size bump like the rest of the kit, gated by the global
 * coarseScale knob); pass `className` for extras (active/toggled states, width
 * utilities). Hover styles are Tailwind `hover:` variants — the consuming
 * app's any-hover gate applies.
 *
 * For `tab`/`tab-header`, `active` means "this tab is selected" and applies the
 * variant's baked active fill (NOT the blue toggle tint the base variants use).
 *
 * DROPDOWN TRIGGERS: Radix sets `data-state="open"` on the trigger while its
 * menu is open — the button then keeps its HOVER look (the `open` class per
 * variant) so an open dropdown's trigger stays visibly pressed/active.
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** React 19 ref-as-prop: the ref lands on the underlying `<button>` (tab
     *  rows measure their buttons for the sliding pill). */
    ref?: React.Ref<HTMLButtonElement>;
    variant?: 'subtle' | 'primary' | 'solid' | 'outline' | 'danger-ghost' | 'tab' | 'tab-header';
    theme?: 'light' | 'dark';
    /** Colored project-chrome accent: `true` = blue (Drive/cloud projects),
     *  `'emerald'` = the shared/collaborative green. Affects the light
     *  `primary` fill and the `tab` / `tab-header` palettes; other
     *  variants are unaffected. */
    cloud?: boolean | 'emerald';
    /** Toggled/pressed state (e.g. a lit formatting-toolbar toggle) — applies an
     *  accent tint so the button reads as ON. On `tab`/`tab-header` it fills the
     *  selected-tab pill instead. */
    active?: boolean;
    /** Fill used while `active` (base variants only; tabs keep their pill).
     *  `neutral` (default) = the kit's subtle selected tint. A semantic tone
     *  paints a strong status fill instead — for mode toggles whose ON state
     *  must read as a different colour (e.g. the Schedule's Editing mode). */
    activeTone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
    /** Square icon-only shape (no label): equal width/height at the toolbar
     *  control size, contents centered. Pair with `aria-label`/`title`. */
    iconOnly?: boolean;
    /** `minimal` = the STANDARD 30px control box (radius 6, compact padding) —
     *  for search triggers and controls sitting beside a field. Both sizes use
     *  the canonical coarse tokens, so `minimal` interpolates with the slider. */
    size?: 'default' | 'minimal';
    /** Bare icon at rest: the variant's box (fill / border / outline) is hidden
     *  until hover, keyboard focus or open. Pair with `collapse` for the full
     *  "icon → button" reveal (the label rides out with the box). An ACTIVE
     *  (lit) button keeps its box so a toggle still reads as on. */
    revealOnHover?: boolean;
    /** Coarse pointers: allow the hover/active label morph (delayed 200ms so it
     *  starts after the pointerup activation). Default true — this Button owns
     *  its coarse activation. Direct `TabFace` consumers keep it false. */
    touchReveal?: boolean;
    /** With `collapse` + `active`: whether the label stays open while lit.
     *  Default false — a toggle collapses back to its icon after the press.
     *  Pass true for a mode toggle whose ON label must stay readable; tab
     *  variants always keep the selected label. */
    keepLabelOnActive?: boolean;
    /** Width shim for a label that CHANGES (a toggle: Edit ↔ Done): the button
     *  keeps the width of whichever label is longer, so the press never shifts
     *  it. Pass the longest label text. */
    reserveLabel?: React.ReactNode;
    /** Direction of the icon-change roll when the icon swaps: `up` (advancing,
     *  default) or `down` (returning) — a toggle rolls back the way it came. */
    iconRoll?: 'up' | 'down';
    /** Leading icon — tab variants sit icon-first (before the label), inherits
     *  `currentColor`. */
    icon?: React.ReactNode;
    /** Icon-first tabs (roadmap 258): the label collapses to zero width and
     *  animates back over hover / keyboard focus / `active` / an open dropdown —
     *  the dock-style space saver. The label stays in the DOM (the accessible
     *  name never disappears — role/name queries keep working while collapsed).
     *  The resting pill is the icon + padding (symmetric); the button gap moves
     *  inside the clipped label. Requires `icon`; ignored by `iconOnly`. */
    collapse?: boolean;
    /** Icon ↔ label pairing for `collapse` tabs (roadmap 258). `true` (default)
     *  keeps the icon alongside the revealed label ("together"); `false` swaps
     *  them — the icon shows only while the label is hidden (the resting pill),
     *  and the label replaces it whenever it shows (active / hover / focus /
     *  open). On a labeled non-collapsing tab `false` drops the icon entirely. */
    iconWithLabel?: boolean;
}
/** The sliding fill behind a `tab` row (roadmap 258) — the fills the active
 *  classes used to paint. Render it with `useSlidingPill` (a `relative` row
 *  + the tabs' refs) so the selection box glides. On a `dark` toolbar
 *  `plain` is white — a zinc-950 pill vanished into the bar. */
export declare const TAB_PILL: Record<'light' | 'dark', Record<'plain' | 'blue' | 'emerald', string>>;
export default function Button({ variant, theme: themeProp, cloud: cloudProp, active, activeTone, iconOnly, size: sizeProp, revealOnHover, keepLabelOnActive, reserveLabel, iconRoll, icon, collapse, iconWithLabel, touchReveal, className, type, children, onClick, onPointerDown, onPointerUp, onPointerCancel, disabled, ...rest }: ButtonProps): React.JSX.Element;
