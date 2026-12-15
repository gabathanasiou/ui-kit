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
export const GLIDE_SELECTION_WASH_ALPHA = 0.18;

export interface GlideCellTintOptions {
  /** Cell background, written to `themeOverride.bgCell` + `bgCellMedium`. */
  bg: string;
  /** Optional text colour, written to `themeOverride.textDark`. */
  text?: string;
}

/** A tint is either a background colour string or `{ bg, text? }`. */
export type GlideCellTint = string | GlideCellTintOptions;

interface ParsedGlideColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

function hexChannel(digits: string): number {
  return parseInt(digits, 16);
}

function clampChannel(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value)));
}

function clampAlpha(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = (((h % 360) + 360) % 360) / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0;
  let g = 0;
  let b = 0;
  if (hp < 1) { r = c; g = x; }
  else if (hp < 2) { r = x; g = c; }
  else if (hp < 3) { g = c; b = x; }
  else if (hp < 4) { g = x; b = c; }
  else if (hp < 5) { r = x; b = c; }
  else { r = c; b = x; }
  const m = l - c / 2;
  return [clampChannel((r + m) * 255), clampChannel((g + m) * 255), clampChannel((b + m) * 255)];
}

/** Parse the canvas colour forms hosts pass in themes: #rgb, #rgba, #rrggbb,
 *  #rrggbbaa, rgb(...), rgba(...), hsl(...) and hsla(...) (comma or space
 *  separated; hsl in degrees + `%` saturation/lightness, numeric alpha).
 *  Returns null for anything else — named colours, `var(--x)`, etc. */
function parseGlideColor(color: string): ParsedGlideColor | null {
  const value = color.trim().toLowerCase();
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(value);
  if (hex) {
    const digits = hex[1];
    if (digits.length === 3 || digits.length === 4) {
      return {
        r: hexChannel(digits[0] + digits[0]),
        g: hexChannel(digits[1] + digits[1]),
        b: hexChannel(digits[2] + digits[2]),
        a: digits.length === 4 ? clampAlpha(hexChannel(digits[3] + digits[3]) / 255) : 1,
      };
    }
    return {
      r: hexChannel(digits.slice(0, 2)),
      g: hexChannel(digits.slice(2, 4)),
      b: hexChannel(digits.slice(4, 6)),
      a: digits.length === 8 ? clampAlpha(hexChannel(digits.slice(6, 8)) / 255) : 1,
    };
  }
  const rgb = /^rgba?\(([^)]+)\)$/.exec(value);
  if (rgb) {
    const parts = rgb[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (parts.length < 3 || !parts.slice(0, 3).every(Number.isFinite)) return null;
    const alpha = parts.length >= 4 && Number.isFinite(parts[3]) ? clampAlpha(parts[3]) : 1;
    return {
      r: clampChannel(parts[0]),
      g: clampChannel(parts[1]),
      b: clampChannel(parts[2]),
      a: alpha,
    };
  }
  const hsl = /^hsla?\(([^)]+)\)$/.exec(value);
  if (!hsl) return null;
  const parts = hsl[1].split(/[\s,/]+/).filter(Boolean).map(part => parseFloat(part));
  if (parts.length < 3 || !parts.slice(0, 3).every(Number.isFinite)) return null;
  const alpha = parts.length >= 4 && Number.isFinite(parts[3]) ? clampAlpha(parts[3]) : 1;
  const [r, g, b] = hslToRgb(parts[0], Math.max(0, Math.min(1, parts[1] / 100)), Math.max(0, Math.min(1, parts[2] / 100)));
  return { r, g, b, a: alpha };
}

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
export function glideSelectionWash(accentLight: string, accentCount = 1): string {
  const parsed = parseGlideColor(accentLight);
  if (!parsed) return accentLight;
  const layers = Math.max(1, Math.floor(accentCount) || 1);
  const layerAlpha = parsed.a >= 1 ? GLIDE_SELECTION_WASH_ALPHA : parsed.a;
  const alpha = 1 - Math.pow(1 - layerAlpha, layers);
  return `rgba(${parsed.r}, ${parsed.g}, ${parsed.b}, ${Number(alpha.toFixed(4))})`;
}

/**
 * Stamp a DELIBERATE cell tint through `themeOverride`: `bgCell` +
 * `bgCellMedium` (and optional `textDark`). The returned cell keeps its exact
 * type and any existing `themeOverride` keys; the fork auto-detects the custom
 * `bgCell` and paints selection as the low-alpha wash. Clears any
 * `glideRoleBg` role-surface marker (a deliberate tint always wins). Does NOT
 * add or change `glideRole` — a tinted cell can still be editable, calculated,
 * etc.
 */
export function withGlideCellTint<T extends object>(cell: T, tint: GlideCellTint): T {
  const { bg, text } = typeof tint === 'string' ? { bg: tint, text: undefined } : tint;
  const existing = (cell as { themeOverride?: Record<string, unknown> }).themeOverride ?? {};
  const next = {
    ...cell,
    themeOverride: {
      ...existing,
      bgCell: bg,
      bgCellMedium: bg,
      ...(text === undefined ? {} : { textDark: text }),
    },
  } as T & { glideRoleBg?: boolean };
  delete next.glideRoleBg;
  return next;
}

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
export function withGlideRoleSurface<T extends object>(cell: T, bg: string): T {
  const existing = (cell as { themeOverride?: Record<string, unknown> }).themeOverride ?? {};
  return {
    ...cell,
    themeOverride: {
      ...existing,
      bgCell: bg,
      bgCellMedium: bg,
    },
    glideRoleBg: true,
  } as T;
}
