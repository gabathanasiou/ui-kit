import { describe, expect, it } from 'vitest';
import {
  GLIDE_ANNOTATION_FILL_GUARD,
  GLIDE_ANNOTATION_LANE,
  drawGlideAnnotationLane,
  formatGlideAnnotationCount,
  glideAnnotationColor,
  glideAnnotationLaneGeometry,
  glideAnnotationSeverity,
  normalizeGlideAnnotationCount,
  summarizeGlideAnnotations,
  type GlideCellAnnotation,
} from '../glide/annotations';
import {
  GLIDE_FOCUS_QUIET_FILL,
  glideFocusQuietFill,
  isGlideFocusQuietRow,
  resolveGlideFocusRow,
} from '../glide/focus';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16)) as [number, number, number];
}

function luminance(rgb: readonly number[]): number {
  const c = rgb.map(v => {
    const n = v / 255;
    return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function contrast(a: readonly number[], b: readonly number[]): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function blendRgba(fg: readonly [number, number, number], alpha: number, bg: readonly number[]): number[] {
  return fg.map((v, i) => v * alpha + bg[i] * (1 - alpha));
}

describe('shared Glide annotations (RM-473)', () => {
  it('prioritises errors above warnings above info, then validation > override > link > note', () => {
    const input: GlideCellAnnotation[] = [
      { kind: 'note', label: 'Note' },
      { kind: 'link', label: 'Link' },
      { kind: 'override', severity: 'info', label: 'Info override' },
      { kind: 'override', label: 'Warning override' },
      { kind: 'validation', severity: 'warning', label: 'Warning validation' },
      { kind: 'validation', label: 'Error validation' },
    ];
    const summary = summarizeGlideAnnotations(input);
    expect(summary.items.map(i => i.label)).toEqual([
      'Error validation',
      'Warning validation',
      'Warning override',
      'Info override',
      'Link',
      'Note',
    ]);
    expect(summary.primary?.label).toBe('Error validation');
    expect(summary.hasErrors).toBe(true);
    expect(summary.errorCount).toBe(1);
    expect(summary.warningCount).toBe(2);
    expect(summary.infoCount).toBe(3);
    expect(summary.totalCount).toBe(6);
  });

  it('groups repeated identical annotations with summed counts and keeps details', () => {
    const summary = summarizeGlideAnnotations([
      { kind: 'validation', severity: 'warning', label: ' Unscheduled scenes ', detail: 'SC 51, SC 60', count: 2 },
      { kind: 'validation', severity: 'warning', label: 'Unscheduled scenes', detail: 'SC 51, SC 60', count: 3 },
      { kind: 'note', label: 'Note', detail: 'Separate' },
    ]);
    expect(summary.items).toHaveLength(2);
    expect(summary.items[0]).toMatchObject({ label: 'Unscheduled scenes', count: 5, detail: 'SC 51, SC 60' });
    expect(summary.text).toContain('5 warnings');
    expect(summary.text).toContain('1 note');
    expect(summary.text).toContain('Unscheduled scenes (×5)');
    expect(summary.text).toContain('Note — Separate');
    expect(summary.shortText).toBe('Unscheduled scenes ×5 +1 more');
  });

  it('drops blank labels and zero/negative counts; unknown/non-finite counts become 1', () => {
    const summary = summarizeGlideAnnotations([
      { kind: 'note', label: '   ' },
      { kind: 'validation', label: 'Hidden zero', count: 0 },
      { kind: 'validation', label: 'Hidden negative', count: -2 },
      { kind: 'note', label: 'Unknown count', count: Number.NaN },
      { kind: 'note', label: 'Infinite count', count: Number.POSITIVE_INFINITY },
    ]);
    expect(summary.items.map(i => `${i.label}:${i.count}`)).toEqual(['Infinite count:1', 'Unknown count:1']);
    expect(summary.text).toBe('2 notes · Infinite count; Unknown count');
    expect(summarizeGlideAnnotations(null)).toMatchObject({
      items: [], primary: null, totalCount: 0, text: '', shortText: '', hasErrors: false,
    });
  });

  it('exposes a compact count badge plus exact accessible counts', () => {
    expect(formatGlideAnnotationCount(1)).toBe('1');
    expect(formatGlideAnnotationCount(9)).toBe('9');
    expect(formatGlideAnnotationCount(10)).toBe('9+');
    expect(formatGlideAnnotationCount(0)).toBe('0');
    const summary = summarizeGlideAnnotations([{ kind: 'validation', label: 'Blocked', count: 12 }]);
    expect(summary.shortText).toBe('Blocked ×12');
    expect(summary.text).toContain('12 errors');
    expect(summary.text).toContain('(×12)');
  });

  it('derives default severities and guards unknown values', () => {
    expect(glideAnnotationSeverity({ kind: 'validation' })).toBe('error');
    expect(glideAnnotationSeverity({ kind: 'override' })).toBe('warning');
    expect(glideAnnotationSeverity({ kind: 'link' })).toBe('info');
    expect(glideAnnotationSeverity({ kind: 'note' })).toBe('info');
    expect(normalizeGlideAnnotationCount(undefined)).toBe(1);
    expect(normalizeGlideAnnotationCount(2.9)).toBe(2);
    expect(normalizeGlideAnnotationCount(0)).toBe(0);
  });

  it('keeps the annotation marker out of the bottom-right fill-handle guard at dense and standard row heights', () => {
    for (const height of [28, 30, 44, 72]) {
      const geometry = glideAnnotationLaneGeometry({ width: 220, height });
      expect(geometry.laneWidth).toBe(GLIDE_ANNOTATION_LANE);
      expect(geometry.bottomGuard).toBeLessThanOrEqual(GLIDE_ANNOTATION_FILL_GUARD);
      expect(geometry.markerY + geometry.markerSize).toBeLessThanOrEqual(height - geometry.bottomGuard + 0.001);
      expect(geometry.markerX + geometry.markerSize + 9).toBeLessThanOrEqual(220);
    }
    // Very short rows shrink the marker instead of spilling into the guard.
    const tiny = glideAnnotationLaneGeometry({ width: 100, height: 16 });
    expect(tiny.markerY + tiny.markerSize).toBeLessThanOrEqual(16 - tiny.bottomGuard + 0.001);
    // Narrow cells clamp the lane to the cell width.
    expect(glideAnnotationLaneGeometry({ width: 18, height: 30 }).laneWidth).toBe(18);
  });

  it('uses accessible annotation ink and paints without mutating data', () => {
    const lightBg = hexToRgb('#ffffff');
    const darkBg = hexToRgb('#18181b');
    expect(contrast(hexToRgb(glideAnnotationColor('error', 'light')), lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(hexToRgb(glideAnnotationColor('warning', 'light')), lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(hexToRgb(glideAnnotationColor('info', 'light')), lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(hexToRgb(glideAnnotationColor('error', 'dark')), darkBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(hexToRgb(glideAnnotationColor('warning', 'dark')), darkBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(hexToRgb(glideAnnotationColor('info', 'dark')), darkBg)).toBeGreaterThanOrEqual(4.5);
    // Smoke-check the pure painter with a minimal canvas stub (no DOM).
    const calls: string[] = [];
    const ctx = new Proxy({} as Record<string, unknown>, {
      get: (_target, prop) => {
        if (prop === 'measureText') return () => ({ width: 8 });
        return (..._args: unknown[]) => { calls.push(String(prop)); };
      },
      set: () => true,
    }) as unknown as CanvasRenderingContext2D;
    const summary = summarizeGlideAnnotations([{ kind: 'validation', label: 'Blocked', count: 3 }]);
    drawGlideAnnotationLane(ctx, {
      rect: { x: 10, y: 20, width: 200, height: 30 },
      theme: { fontFamily: 'Inter' } as never,
      hoverAmount: 0.4,
    }, summary, 'dark');
    expect(calls).toContain('fillText');
    expect(calls).toContain('stroke');
  });
});

describe('Glide focus mode (RM-473)', () => {
  it('resolves an explicit focus row over the current selection', () => {
    expect(resolveGlideFocusRow(2, 5)).toBe(2);
    expect(resolveGlideFocusRow(null, 5)).toBeNull();
    expect(resolveGlideFocusRow(undefined, 5)).toBe(5);
    expect(resolveGlideFocusRow(undefined, null)).toBeNull();
  });

  it('quiets only unrelated rows; focus, selected cells, errors/priority rows and no-focus states stay clear', () => {
    const base = { focusMode: true, focusRow: 2, row: 1 };
    expect(isGlideFocusQuietRow(base)).toBe(true);
    expect(isGlideFocusQuietRow({ ...base, focusMode: false })).toBe(false);
    expect(isGlideFocusQuietRow({ ...base, focusRow: null })).toBe(false);
    expect(isGlideFocusQuietRow({ ...base, row: 2 })).toBe(false);
    expect(isGlideFocusQuietRow({ ...base, highlighted: true })).toBe(false);
    expect(isGlideFocusQuietRow({ ...base, priority: true })).toBe(false);
  });

  it('keeps muted text at AA contrast on the quiet wash (light) and never darkens dark-mode text', () => {
    const white = [255, 255, 255];
    const lightQuiet = blendRgba([24, 24, 27], 0.03, white);
    expect(contrast(hexToRgb('#71717a'), lightQuiet)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(hexToRgb('#18181b'), lightQuiet)).toBeGreaterThanOrEqual(4.5);
    const darkCell = hexToRgb('#18181b');
    const darkQuiet = blendRgba([0, 0, 0], 0.22, darkCell);
    expect(contrast(hexToRgb('#a1a1aa'), darkQuiet)).toBeGreaterThan(contrast(hexToRgb('#a1a1aa'), darkCell));
    expect(glideFocusQuietFill('light')).toBe(GLIDE_FOCUS_QUIET_FILL.light);
    expect(glideFocusQuietFill('dark')).toBe(GLIDE_FOCUS_QUIET_FILL.dark);
  });
});
