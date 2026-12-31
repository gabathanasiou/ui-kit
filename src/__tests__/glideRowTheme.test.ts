import { describe, it, expect } from 'vitest';
import { GLIDE_ROW_WASH_WEIGHT, glideRowTheme } from '../glide/rowTheme';

function rgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

describe('glideRowTheme', () => {
  it('maps a night scene to its colour with white text', () => {
    expect(glideRowTheme({ background: '#005c93', color: '#ffffff' })).toEqual({
      bgCell: '#005c93',
      bgCellMedium: expect.any(String),
      textDark: '#ffffff',
    });
  });

  it('blends the medium wash between the scene background and its text colour', () => {
    const theme = glideRowTheme({ background: '#005c93', color: '#ffffff' });
    expect(Object.keys(theme).sort()).toEqual(['bgCell', 'bgCellMedium', 'textDark']);
    expect(theme.bgCellMedium).not.toBe(theme.bgCell);
    expect(theme.bgCellMedium).not.toBe(theme.textDark);
    expect(theme.bgCellMedium).toMatch(/^#[0-9a-f]{6}$/i);
    const [br, bg, bb] = rgb(theme.bgCell);
    const [tr, tg, tb] = rgb(theme.textDark);
    const [mr, mg, mb] = rgb(theme.bgCellMedium);
    for (const [base, text, wash] of [[br, tr, mr], [bg, tg, mg], [bb, tb, mb]]) {
      expect(wash).toBeGreaterThanOrEqual(Math.min(base, text));
      expect(wash).toBeLessThanOrEqual(Math.max(base, text));
      expect(wash).toBe(Math.round(base * GLIDE_ROW_WASH_WEIGHT + text * (1 - GLIDE_ROW_WASH_WEIGHT)));
    }
  });

  it('produces a distinct wash for white/black, yellow/black and green/night rows', () => {
    for (const style of [
      { background: '#ffffff', color: '#000000' },
      { background: '#d7da50', color: '#000000' },
      { background: '#41a31a', color: '#ffffff' },
      { background: '#ff9d25', color: '#000000' },
    ]) {
      const theme = glideRowTheme(style);
      expect(theme.bgCellMedium).not.toBe(theme.bgCell);
      expect(theme.bgCellMedium).not.toBe(theme.textDark);
    }
  });

  it('always returns all three keys for missing or invalid styles', () => {
    for (const style of [undefined, null, {}, { background: '', color: '' }, { background: 123 as any, color: null }]) {
      const theme = glideRowTheme(style as any);
      expect(Object.keys(theme).sort()).toEqual(['bgCell', 'bgCellMedium', 'textDark']);
      expect(theme.bgCell).toBe('#ffffff');
      expect(theme.textDark).toBe('#000000');
      expect(theme.bgCellMedium).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });
});
