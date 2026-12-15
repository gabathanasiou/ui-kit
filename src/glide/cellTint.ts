/**
 * Colour-aware Glide cell helpers: cell tints and the selection wash rule.
 *
 * A cell that carries its own background (cell/row/column/trailing
 * `themeOverride.bgCell`) keeps that hue when selected: the vendored fork
 * paints a LOW-ALPHA translucent wash of the theme's selection accent over the
 * cell fill instead of the opaque `accentLight` slab that default-bg cells
 * keep. `glideSelectionWash` is the shared pure rule (kit, fork, hosts) and
 * `withGlideCellTint` is the typed way to declare a tinted cell.
 */

/** Alpha of ONE selection-wash layer over a tinted cell. The fork blends the
 *  wash `accentCount` times, so stacked focus + row/column/range accents
 *  deepen sensibly (`1 - (1 - alpha)^n`). */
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

/** Parse the canvas colour forms hosts pass in themes: #rgb, #rrggbb,
 *  #rrggbbaa, rgb(...) and rgba(...). Returns null for anything else. */
function parseGlideColor(color: string): ParsedGlideColor | null {
  const value = color.trim().toLowerCase();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(value);
  if (hex) {
    const digits = hex[1];
    if (digits.length === 3) {
      return {
        r: hexChannel(digits[0] + digits[0]),
        g: hexChannel(digits[1] + digits[1]),
        b: hexChannel(digits[2] + digits[2]),
        a: 1,
      };
    }
    return {
      r: hexChannel(digits.slice(0, 2)),
      g: hexChannel(digits.slice(2, 4)),
      b: hexChannel(digits.slice(4, 6)),
      a: digits.length === 8 ? clampAlpha(hexChannel(digits.slice(6, 8)) / 255) : 1,
    };
  }
  const fn = /^rgba?\(([^)]+)\)$/.exec(value);
  if (!fn) return null;
  const parts = fn[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (parts.length < 3 || !parts.slice(0, 3).every(Number.isFinite)) return null;
  const alpha = parts.length >= 4 && Number.isFinite(parts[3]) ? clampAlpha(parts[3]) : 1;
  return {
    r: clampChannel(parts[0]),
    g: clampChannel(parts[1]),
    b: clampChannel(parts[2]),
    a: alpha,
  };
}

/**
 * The selection fill the fork composite-paints over a cell with its own
 * background after `accentCount` stacked selection accents (default 1).
 *
 * An opaque `accentLight` becomes an rgba wash at `GLIDE_SELECTION_WASH_ALPHA`;
 * a host-supplied translucent `accentLight` is already a wash and keeps its
 * own alpha (never double-washed), deepened across stacked layers
 * (`1 - (1 - a)^n`). Unparseable input is returned unchanged.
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
 * Stamp a cell with its own background (and optional text colour) through
 * `themeOverride`. The returned cell keeps its exact type and any existing
 * `themeOverride` keys; the fork auto-detects the custom `bgCell` and paints
 * selection as the low-alpha wash. Does NOT add or change `glideRole` — a
 * tinted cell can still be editable, calculated, etc.
 */
export function withGlideCellTint<T extends object>(cell: T, tint: GlideCellTint): T {
  const { bg, text } = typeof tint === 'string' ? { bg: tint, text: undefined } : tint;
  const existing = (cell as { themeOverride?: Record<string, unknown> }).themeOverride ?? {};
  return {
    ...cell,
    themeOverride: {
      ...existing,
      bgCell: bg,
      bgCellMedium: bg,
      ...(text === undefined ? {} : { textDark: text }),
    },
  } as T;
}
