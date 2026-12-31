import { describe, expect, it } from 'vitest';
import {
  GLIDE_DEFAULT_FONT_SIZE,
  GLIDE_DEFAULT_HEADER_HEIGHT,
  GLIDE_DEFAULT_ROW_HEIGHT,
  glideRowCap,
  glideVerticalMetrics,
} from '../glide/verticalMetrics';

describe('native Glide vertical metrics', () => {
  it('caps at whole rows and leaves invalid limits uncapped', () => {
    expect(glideRowCap(5.8)).toBe(5);
    expect(glideRowCap(0.5)).toBe(1);
    for (const value of [undefined, 0, -1, Infinity, NaN]) {
      expect(glideRowCap(value)).toBeUndefined();
    }
  });

  it('keeps the default row/header geometry', () => {
    expect(glideVerticalMetrics()).toEqual({
      scale: 1,
      rowHeight: GLIDE_DEFAULT_ROW_HEIGHT,
      headerHeight: GLIDE_DEFAULT_HEADER_HEIGHT,
    });
    expect(glideVerticalMetrics({ baseHeaderHeight: 0 })).toEqual({
      scale: 1,
      rowHeight: GLIDE_DEFAULT_ROW_HEIGHT,
      headerHeight: 0,
    });
  });

  it('scales rows and headers from an explicit density multiplier', () => {
    const compact = glideVerticalMetrics({ baseRowHeight: 30, baseHeaderHeight: 30, heightScale: 0.85 });
    expect(compact.rowHeight).toBe(26);
    expect(compact.headerHeight).toBe(26);
    const roomy = glideVerticalMetrics({ baseRowHeight: 30, baseHeaderHeight: 30, heightScale: 1.15 });
    expect(roomy.rowHeight).toBe(35);
    expect(roomy.headerHeight).toBe(35);
  });

  it('tracks font size only when a base font size is supplied', () => {
    expect(glideVerticalMetrics({ baseRowHeight: 30, baseHeaderHeight: 30, fontSize: 14, baseFontSize: 12 }))
      .toMatchObject({ rowHeight: 35, headerHeight: 35 });
    // No baseFontSize -> untouched even when fontSize differs.
    expect(glideVerticalMetrics({ baseRowHeight: 30, baseHeaderHeight: 30, fontSize: 14 }))
      .toMatchObject({ rowHeight: 30, headerHeight: 30 });
    expect(glideVerticalMetrics({ baseFontSize: 11, fontSize: 11, baseRowHeight: 28, baseHeaderHeight: 30 }))
      .toMatchObject({ rowHeight: 28, headerHeight: 30 });
    expect(glideVerticalMetrics({ baseFontSize: 11, fontSize: 12.5, baseRowHeight: 28, baseHeaderHeight: 30 }))
      .toMatchObject({ rowHeight: 32, headerHeight: 34 });
    expect(GLIDE_DEFAULT_FONT_SIZE).toBe(12);
  });

  it('prefers heightScale over font tracking and ignores invalid scales', () => {
    expect(glideVerticalMetrics({ baseFontSize: 11, fontSize: 15, heightScale: 1, baseRowHeight: 28 }))
      .toMatchObject({ rowHeight: 28, scale: 1 });
    expect(glideVerticalMetrics({ baseFontSize: 12, fontSize: 15, heightScale: Number.NaN, baseRowHeight: 24 }))
      .toMatchObject({ rowHeight: 30 });
  });
});
