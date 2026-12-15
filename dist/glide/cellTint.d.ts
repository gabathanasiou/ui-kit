/**
 * Colour-aware Glide cell helpers: deliberate cell tints, automatic role/hover
 * surfaces, and the selection wash rule.
 *
 * A cell with a DELIBERATE background (`withGlideCellTint`, cell/row/column/
 * trailing `themeOverride.bgCell`, and NOT marked `glideRoleBg`) keeps that
 * hue when selected: the vendored fork paints a LOW-ALPHA translucent wash of
 * the theme's selection accent over the cell fill instead of the opaque
 * `accentLight` slab. Automatic role/hover surfaces (editable/calculated/
 * read-only backgrounds stamped by `GlideSheet` or by a host such as Lemon's
 * `InlineGlideTable.withBg`/`applyGlideHoverTint` via `withGlideRoleSurface`)
 * carry `glideRoleBg: true` and keep the exact legacy opaque `accentLight`
 * selection tint. `glideSelectionWash` is the shared pure rule (kit, fork,
 * hosts) and `withGlideCellTint` is the typed way to declare a tinted cell.
 */
/** Alpha of ONE selection-wash layer over a tinted cell. The fork blends the
 *  wash `accentCount` times, so stacked focus + row/column/range accents
 *  deepen sensibly (`1 - (1 - alpha)^n`). Keep in sync with the fork constant
 *  of the same name (guarded by `glideCellTint.test.ts`). */
export declare const GLIDE_SELECTION_WASH_ALPHA = 0.18;
export interface GlideCellTintOptions {
    /** Cell background, written to `themeOverride.bgCell` + `bgCellMedium`. */
    bg: string;
    /** Optional text colour, written to `themeOverride.textDark`. */
    text?: string;
}
/** A tint is either a background colour string or `{ bg, text? }`. */
export type GlideCellTint = string | GlideCellTintOptions;
/**
 * The selection fill the fork composite-paints over a DELIBERATELY tinted cell
 * after `accentCount` stacked selection accents (default 1).
 *
 * An opaque `accentLight` becomes an rgba wash at `GLIDE_SELECTION_WASH_ALPHA`;
 * a host-supplied translucent `accentLight` is already a wash and keeps its
 * own alpha (never double-washed), deepened across stacked layers
 * (`1 - (1 - a)^n`). Accepted forms: `#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa`,
 * `rgb()`, `rgba()`, `hsl()`, `hsla()` (degrees; `%` S/L; numeric alpha).
 * Anything else (named colours, `var(--x)`) is returned unchanged — the fork
 * keeps the opaque `accentLight` fallback rather than a black wash.
 */
export declare function glideSelectionWash(accentLight: string, accentCount?: number): string;
/**
 * Stamp a DELIBERATE cell tint through `themeOverride`: `bgCell` +
 * `bgCellMedium` (and optional `textDark`). The returned cell keeps its exact
 * type and any existing `themeOverride` keys; the fork auto-detects the custom
 * `bgCell` and paints selection as the low-alpha wash. Clears any
 * `glideRoleBg` role-surface marker (a deliberate tint always wins). Does NOT
 * add or change `glideRole` — a tinted cell can still be editable, calculated,
 * etc.
 */
export declare function withGlideCellTint<T extends object>(cell: T, tint: GlideCellTint): T;
/**
 * Stamp an AUTOMATIC role/hover surface background on a cell — editable /
 * calculated / read-only-hover washes, NOT a deliberate data tint. Sets
 * `themeOverride.bgCell` + `bgCellMedium` and the fork marker
 * `glideRoleBg: true`, so selection keeps the exact legacy opaque
 * `accentLight` tint (never the tinted-cell wash).
 *
 * Use in `GlideSheet` and host adapters (Lemon's `InlineGlideTable.withBg` /
 * `applyGlideHoverTint`). Never apply it over a cell that already carries a
 * deliberate tint (`withGlideCellTint` / explicit own `themeOverride.bgCell`) —
 * the kit `GlideSheet` skips role surfaces when the incoming cell has its own
 * background; hosts should do the same.
 */
export declare function withGlideRoleSurface<T extends object>(cell: T, bg: string): T;
