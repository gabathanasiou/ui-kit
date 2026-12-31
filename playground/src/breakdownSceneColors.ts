/**
 * Fixture scene-colour palette for the #breakdown demo (roadmap 328).
 * Mirrors the app's `SCENE_COLOR_FALLBACKS` in src/lib/sceneColors.ts so the
 * playground shows the same stripe language as the stripboard: I/E (INT, EXT,
 * INT/EXT) × D/N (DAY, NIGHT, MORNING, EVENING), with the white/black fallback
 * for unknown pairs.
 */

export interface BreakdownSceneColor {
  background: string;
  color: string;
}

const FALLBACK: BreakdownSceneColor = { background: '#ffffff', color: '#000000' };

/** App fallback table (keyed `INT/EXT|DAY/NIGHT` uppercase). */
export const BREAKDOWN_SCENE_FALLBACKS: Record<string, BreakdownSceneColor> = {
  'INT|DAY': { background: '#ffffff', color: '#000000' },
  'EXT|DAY': { background: '#d7da50', color: '#000000' },
  'INT/EXT|DAY': { background: '#00af2f', color: '#000000' },
  'INT|NIGHT': { background: '#41a31a', color: '#ffffff' },
  'EXT|NIGHT': { background: '#005c93', color: '#ffffff' },
  'INT/EXT|NIGHT': { background: '#00af2f', color: '#000000' },
  'INT|MORNING': { background: '#ff9ca2', color: '#000000' },
  'EXT|MORNING': { background: '#ff9ca2', color: '#000000' },
  'INT/EXT|MORNING': { background: '#00af2f', color: '#000000' },
  'INT|EVENING': { background: '#ff9d25', color: '#000000' },
  'EXT|EVENING': { background: '#ff9d25', color: '#000000' },
  'INT/EXT|EVENING': { background: '#00af2f', color: '#000000' },
};

export function breakdownSceneStyle(intExt: string, dayNight: string): BreakdownSceneColor {
  const key = `${String(intExt || '').trim().toUpperCase()}|${String(dayNight || '').trim().toUpperCase()}`;
  return BREAKDOWN_SCENE_FALLBACKS[key] ?? FALLBACK;
}
