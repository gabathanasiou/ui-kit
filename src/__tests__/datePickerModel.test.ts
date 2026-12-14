import { describe, expect, it } from 'vitest';
import {
  MAX_YEAR,
  MIN_YEAR,
  daysInMonth,
  formatDateKey,
  formatDayAriaLabel,
  formatFullDateKey,
  formatMonthYear,
  localizedTodayLabel,
  moveDateKey,
  parseDateKey,
  shiftMonth,
} from '../datePickerModel';

describe('date key helpers', () => {
  it('formats and parses ISO keys', () => {
    expect(formatDateKey(2026, 11, 5)).toBe('2026-12-05');
    expect(parseDateKey('2026-12-05')).toEqual({ year: 2026, month: 11, day: 5 });
  });

  it('rejects malformed and impossible dates', () => {
    expect(parseDateKey('2026-13-01')).toBeNull();
    expect(parseDateKey('2026-02-30')).toBeNull();
    expect(parseDateKey('not-a-date')).toBeNull();
  });

  it('handles leap years and century years', () => {
    expect(daysInMonth(2024, 1)).toBe(29);
    expect(daysInMonth(2100, 1)).toBe(28);
    expect(daysInMonth(2026, 11)).toBe(31);
  });

  it('clamps month shifts at the supported year range', () => {
    expect(shiftMonth(2026, 11, 1)).toEqual({ year: 2027, month: 0 });
    expect(shiftMonth(2026, 0, -1)).toEqual({ year: 2025, month: 11 });
    expect(shiftMonth(MIN_YEAR, 0, -1)).toEqual({ year: MIN_YEAR, month: 0 });
    expect(shiftMonth(MAX_YEAR, 11, 1)).toEqual({ year: MAX_YEAR, month: 11 });
  });
});

describe('localized accessible labels', () => {
  it('gives a full localized date, not just the day number', () => {
    expect(formatDayAriaLabel(2026, 11, 5, { locale: 'en-US' })).toBe('Saturday, December 5, 2026');
    expect(formatFullDateKey('2026-12-05', 'en-US')).toBe('Saturday, December 5, 2026');
    expect(formatMonthYear(2026, 11, 'en-US')).toBe('December 2026');
    expect(formatMonthYear(2030, 0, 'en-US')).toBe('January 2030');
  });

  it('appends the localized today word only for today', () => {
    expect(localizedTodayLabel('en-US')).toBe('today');
    expect(formatDayAriaLabel(2026, 11, 5, { locale: 'en-US', today: true })).toBe('Saturday, December 5, 2026, today');
    expect(formatDayAriaLabel(2026, 11, 5, { locale: 'en-US', today: false })).toBe('Saturday, December 5, 2026');
  });
});

describe('moveDateKey', () => {
  it('moves by day and week across month/year boundaries', () => {
    expect(moveDateKey('2026-12-31', 'ArrowRight')).toBe('2027-01-01');
    expect(moveDateKey('2027-01-01', 'ArrowLeft')).toBe('2026-12-31');
    expect(moveDateKey('2026-12-28', 'ArrowDown')).toBe('2027-01-04');
    expect(moveDateKey('2026-12-28', 'ArrowUp')).toBe('2026-12-21');
  });

  it('Home/End go to the week Sunday/Saturday', () => {
    expect(moveDateKey('2026-12-31', 'Home')).toBe('2026-12-27');
    expect(moveDateKey('2026-12-31', 'End')).toBe('2027-01-02');
  });

  it('PageUp/PageDown step months, clamping the day; Shift steps years', () => {
    expect(moveDateKey('2030-01-31', 'PageDown')).toBe('2030-02-28');
    expect(moveDateKey('2030-03-31', 'PageUp')).toBe('2030-02-28');
    expect(moveDateKey('2030-02-28', 'PageDown', { shiftKey: true })).toBe('2031-02-28');
    expect(moveDateKey('2030-02-28', 'PageUp', { shiftKey: true })).toBe('2029-02-28');
  });

  it('stays put at the supported year limits', () => {
    expect(moveDateKey(`${MIN_YEAR}-01-01`, 'ArrowLeft')).toBe(`${MIN_YEAR}-01-01`);
    expect(moveDateKey(`${MAX_YEAR}-12-31`, 'ArrowRight')).toBe(`${MAX_YEAR}-12-31`);
  });
});
