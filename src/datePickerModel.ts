/**
 * Pure date-grid helpers for DatePicker: date-key parsing, localized
 * accessible labels and arrow-key movement across month/year boundaries.
 * All dates are constructed at local midnight from explicit Y/M/D parts to
 * avoid timezone drift.
 */
export const MIN_YEAR = 1900;
export const MAX_YEAR = 2100;

export interface DateParts {
  year: number;
  /** 0-based month (0 = January). */
  month: number;
  day: number;
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function formatDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function parseDateKey(key: string): DateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (month < 0 || month > 11) return null;
  if (day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}

export function dateFromKey(key: string): Date | null {
  const parts = parseDateKey(key);
  return parts ? new Date(parts.year, parts.month, parts.day) : null;
}

/** Step a month, clamping at the app's supported year range. */
export function shiftMonth(year: number, month: number, delta: number): { year: number; month: number } {
  const total = year * 12 + month + delta;
  let nextYear = Math.floor(total / 12);
  let nextMonth = ((total % 12) + 12) % 12;
  if (nextYear < MIN_YEAR) { nextYear = MIN_YEAR; nextMonth = 0; }
  if (nextYear > MAX_YEAR) { nextYear = MAX_YEAR; nextMonth = 11; }
  return { year: nextYear, month: nextMonth };
}

export function addDays(parts: DateParts, delta: number): DateParts | null {
  const date = new Date(parts.year, parts.month, parts.day + delta);
  const next = { year: date.getFullYear(), month: date.getMonth(), day: date.getDate() };
  if (next.year < MIN_YEAR || next.year > MAX_YEAR) return null;
  return next;
}

export function addMonths(parts: DateParts, delta: number): DateParts | null {
  const target = shiftMonth(parts.year, parts.month, delta);
  if (target.year < MIN_YEAR || target.year > MAX_YEAR) return null;
  const day = Math.min(parts.day, daysInMonth(target.year, target.month));
  return { year: target.year, month: target.month, day };
}

export type DateNavKey =
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'ArrowUp'
  | 'ArrowDown'
  | 'Home'
  | 'End'
  | 'PageUp'
  | 'PageDown';

export function isDateNavKey(key: string): key is DateNavKey {
  return key === 'ArrowLeft' || key === 'ArrowRight' || key === 'ArrowUp' || key === 'ArrowDown'
    || key === 'Home' || key === 'End' || key === 'PageUp' || key === 'PageDown';
}

/**
 * Move a focused day with the calendar key pattern: arrows step a day/week
 * (crossing month boundaries), Home/End go to the week's Sunday/Saturday,
 * PageUp/PageDown step a month (Shift = a year). Returns the original key
 * when the move leaves the supported year range.
 */
export function moveDateKey(key: string, navKey: DateNavKey, opts: { shiftKey?: boolean } = {}): string {
  const parts = parseDateKey(key);
  if (!parts) return key;
  let next: DateParts | null = parts;
  switch (navKey) {
    case 'ArrowLeft': next = addDays(parts, -1); break;
    case 'ArrowRight': next = addDays(parts, 1); break;
    case 'ArrowUp': next = addDays(parts, -7); break;
    case 'ArrowDown': next = addDays(parts, 7); break;
    case 'Home': next = addDays(parts, -new Date(parts.year, parts.month, parts.day).getDay()); break;
    case 'End': next = addDays(parts, 6 - new Date(parts.year, parts.month, parts.day).getDay()); break;
    case 'PageUp': next = addMonths(parts, opts.shiftKey ? -12 : -1); break;
    case 'PageDown': next = addMonths(parts, opts.shiftKey ? 12 : 1); break;
  }
  if (!next) return key;
  return formatDateKey(next.year, next.month, next.day);
}

const FULL_DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
};

export function formatFullDate(year: number, month: number, day: number, locale?: string): string {
  return new Date(year, month, day).toLocaleDateString(locale, FULL_DATE_OPTIONS);
}

export function formatFullDateKey(key: string, locale?: string): string {
  const parts = parseDateKey(key);
  return parts ? formatFullDate(parts.year, parts.month, parts.day, locale) : key;
}

export function formatMonthYear(year: number, month: number, locale?: string): string {
  return new Date(year, month, 1).toLocaleDateString(locale, { month: 'long', year: 'numeric' });
}

/** Localized word for today ("today", "aujourd’hui", …) for accessible labels. */
export function localizedTodayLabel(locale?: string): string {
  try {
    return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(0, 'day');
  } catch {
    return 'today';
  }
}

export function formatDayAriaLabel(
  year: number,
  month: number,
  day: number,
  opts: { locale?: string; today?: boolean } = {},
): string {
  const full = formatFullDate(year, month, day, opts.locale);
  if (!opts.today) return full;
  return `${full}, ${localizedTodayLabel(opts.locale)}`;
}
