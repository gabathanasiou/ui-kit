/**
 * Scene-colour row theme mapping (roadmap 328).
 *
 * Pure helper for hosts that paint a grid row from a scene colour style
 * (`sceneStyle()` in Lemon returns `{ background, color }`). `glideRowTheme`
 * always returns all three canvas theme keys Glide cells use, and blends the
 * hover/range wash (`bgCellMedium`) toward the scene text colour so it stays
 * a deeper/lighter shade of the row colour instead of a neutral grey wash.
 */

export interface GlideRowTheme {
  bgCell: string;
  bgCellMedium: string;
  textDark: string;
}

export interface GlideRowStyle {
  background?: unknown;
  color?: unknown;
}

/** Weight of the scene background in the medium wash (12% text). */
export const GLIDE_ROW_WASH_WEIGHT = 0.88;

function parseHexColor(hex: string): [number, number, number] | null {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}

/** Linear blend of two hex colours — `t` is the weight of `a`. Falls back to
 *  `b` when either colour is not a #rgb/#rrggbb hex. */
export function mixGlideHexColors(a: string, b: string, t: number): string {
  const pa = parseHexColor(a);
  const pb = parseHexColor(b);
  if (!pa || !pb) return b;
  const mix = (i: number) => Math.round(pa[i] * t + pb[i] * (1 - t));
  return `#${[0, 1, 2].map(i => mix(i).toString(16).padStart(2, '0')).join('')}`;
}

/** Map a scene style to Glide row-theme keys. Always returns all three keys;
 *  missing/non-string style fields fall back to the default white/black pair. */
export function glideRowTheme(style: GlideRowStyle | null | undefined): GlideRowTheme {
  const background = typeof style?.background === 'string' ? style.background.trim() : '';
  const color = typeof style?.color === 'string' ? style.color.trim() : '';
  const bgCell = background || '#ffffff';
  const textDark = color || '#000000';
  return {
    bgCell,
    bgCellMedium: mixGlideHexColors(bgCell, textDark, GLIDE_ROW_WASH_WEIGHT),
    textDark,
  };
}
