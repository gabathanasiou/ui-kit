/**
 * Date, clock and elapsed-duration entry adapters (roadmap 477).
 *
 * Pure typed adapters shared by standalone fields and Glide cells:
 * - dates store ISO date-only keys (`YYYY-MM-DD`) and use calendar arithmetic
 *   (leap years/month-end clamp/calendar days — never 24-hour ticks),
 * - clocks normalize to 24h `HH:MM` with an explicit day carry on adjustment,
 * - durations store elapsed minutes (no midnight wrap; may exceed 24h).
 *
 * Typed Math mirrors roadmap 476's preview/commit interaction, not its numeric
 * grammar: after the host consumes a leading `=`, the text looks like
 * `+2h 5m` and `previewTypedMath` returns the structured
 * `08:00 + 2h 5m → 10:05` display before Enter commits once. Each target in a
 * range starts from its own snapshot; incompatible/mixed selections reject
 * before any write, and typed math never falls back to a stored formula.
 *
 * Display preferences stay in the host formatter (`format` options); storage
 * and export never parse a formatted label back into a value. Live call-stage
 * relative expressions (`+2h 5m` outside Math) belong to the host domain
 * (Lemon's callTimes.ts) — `anchor` policy metadata is carried for that host
 * and never inferred here.
 */

import {
  MAX_YEAR,
  MIN_YEAR,
  addDays,
  addMonths,
  daysInMonth,
  formatDateKey,
  parseDateKey,
} from '../datePickerModel';

export type DateTimeKind = 'date' | 'clock' | 'duration';
export type DateTimeOperator = '+' | '-' | '*' | '/';
export type ClockDisplayStyle = '12h' | '24h';
export type DurationDisplayStyle = 'h-m' | 'compact' | 'elapsed';
export type DateDisplayStyle = 'iso' | 'dmy' | 'mdy';

export type DateTimeErrorCode =
  | 'invalid'
  | 'ambiguous-date'
  | 'out-of-range'
  | 'invalid-clock'
  | 'invalid-duration'
  | 'invalid-scalar'
  | 'negative-duration'
  | 'date-time-unit'
  | 'unsupported-operator'
  | 'unsupported-operand'
  | 'zero-divisor'
  | 'incompatible-kind'
  | 'missing-base';

export interface DateTimeError {
  code: DateTimeErrorCode;
  message: string;
}

export type DateTimeParseOutcome<T> =
  | { status: 'empty' }
  | { status: 'valid'; value: T }
  | { status: 'invalid'; code: DateTimeErrorCode; message: string };

export type DateTimeAdjustOutcome<T> =
  | { ok: true; value: T; dayCarry?: number; note?: string }
  | { ok: false; code: DateTimeErrorCode; message: string };

export interface DateTimeTarget<T> {
  /** Stable target key (row/column identity) — host maps writes by key. */
  key: string;
  /** Snapshot value at the start of the operation. */
  value: T;
}

export interface DateTimeAnchorPolicy<T = unknown> {
  /** Host-owned live expression check (e.g. call-stage `+30m` relative to its
   *  anchor). Typed math never runs for text outside Math mode. */
  keepsLiveExpression?(raw: string): boolean;
  /** Optional host explanation for using Math on a linked/live value. */
  fixedOverrideNote?: string;
}

export interface DateTimeAdapter<T = unknown> {
  kind: DateTimeKind;
  /** Operator/operand pairs supported by this kind (operands validated by adjust). */
  supportedOperators: readonly DateTimeOperator[];
  /** Parse one concrete entry value; blank is `status: 'empty'`, never zero. */
  parse(raw: string): DateTimeParseOutcome<T>;
  /** Format a stored/math value with host display preferences. */
  format(value: T): string;
  /** Apply one typed-math operator + operand to a per-target snapshot. */
  adjust(base: T, operator: DateTimeOperator, operandRaw: string): DateTimeAdjustOutcome<T>;
  /** Optional host anchor policy metadata (never changes typed math). */
  anchor?: DateTimeAnchorPolicy<T>;
}

export const DATE_TIME_SUPPORTED_OPERATORS: Record<DateTimeKind, readonly DateTimeOperator[]> = {
  date: ['+', '-'],
  clock: ['+', '-'],
  duration: ['+', '-', '*', '/'],
};

// ---------------------------------------------------------------------------
// Dates
// ---------------------------------------------------------------------------

export interface DateParseOptions {
  /** Explicit numeric date order: `dmy` (`28/02/2028`), `mdy` (`02/28/2028`)
   *  or `ymd` (`2028/02/28`, also dot-separated). ISO `YYYY-MM-DD` is always
   *  accepted. Without an order ambiguous local dates are rejected. */
  order?: 'dmy' | 'mdy' | 'ymd';
}

function dateError(code: DateTimeErrorCode, message: string): { status: 'invalid'; code: DateTimeErrorCode; message: string } {
  return { status: 'invalid', code, message };
}

function validDateParts(year: number, month: number, day: number): DateTimeParseOutcome<string> {
  if (year < MIN_YEAR || year > MAX_YEAR) {
    return dateError('out-of-range', `Date must be between ${MIN_YEAR} and ${MAX_YEAR}.`);
  }
  if (month < 0 || month > 11 || day < 1 || day > daysInMonth(year, month)) {
    return dateError('invalid', 'Enter a valid date.');
  }
  return { status: 'valid', value: formatDateKey(year, month, day) };
}

/** Strict date-key parser: ISO or one explicitly configured local order. */
export function parseDateInput(raw: string, options: DateParseOptions = {}): DateTimeParseOutcome<string> {
  const text = String(raw ?? '').trim();
  if (!text) return { status: 'empty' };
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (iso) {
    const year = Number(iso[1]);
    const month = Number(iso[2]) - 1;
    const day = Number(iso[3]);
    if (month < 0 || month > 11 || day < 1 || day > daysInMonth(year, month)) {
      return dateError('invalid', 'Enter a valid date.');
    }
    return validDateParts(year, month, day);
  }
  if (!options.order) {
    if (/^(?:\d{1,2}[/.]\d{1,2}[/.]\d{4}|\d{4}[/.]\d{1,2}[/.]\d{1,2})$/.test(text)) {
      return dateError('ambiguous-date', 'Enter dates as YYYY-MM-DD or configure a local date order.');
    }
    return dateError('invalid', 'Enter a date as YYYY-MM-DD.');
  }
  let year: number;
  let month: number;
  let day: number;
  if (options.order === 'ymd') {
    const ymd = /^(\d{4})[/.](\d{1,2})[/.](\d{1,2})$/.exec(text);
    if (!ymd) return dateError('invalid', 'Enter a date as YYYY-MM-DD.');
    year = Number(ymd[1]);
    month = Number(ymd[2]) - 1;
    day = Number(ymd[3]);
  } else {
    const local = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(text);
    if (!local) return dateError('invalid', 'Enter a date as YYYY-MM-DD.');
    const a = Number(local[1]);
    const b = Number(local[2]);
    year = Number(local[3]);
    day = options.order === 'dmy' ? a : b;
    month = options.order === 'dmy' ? b - 1 : a - 1;
  }
  if (month < 0 || month > 11 || day < 1 || day > daysInMonth(year, month)) {
    return dateError('invalid', 'Enter a valid date.');
  }
  return validDateParts(year, month, day);
}

/** Format an ISO date key in a display style (never used to recover storage). */
export function formatDateValue(dateKey: string, style: DateDisplayStyle = 'iso'): string {
  const parts = parseDateKey(dateKey);
  if (!parts) return dateKey;
  const y = String(parts.year);
  const m = String(parts.month + 1).padStart(2, '0');
  const d = String(parts.day).padStart(2, '0');
  switch (style) {
    case 'dmy': return `${d}/${m}/${y}`;
    case 'mdy': return `${m}/${d}/${y}`;
    default: return `${y}-${m}-${d}`;
  }
}

export interface CalendarOffset {
  months: number;
  days: number;
}

/**
 * Parse a calendar offset operand: `1d`, `2w`, `1mo`, `1y`, optionally combined
 * like `1mo 2d`. `m` stays minutes and is rejected here as a time unit.
 */
export function parseCalendarOffset(raw: string): DateTimeParseOutcome<CalendarOffset> {
  const text = String(raw ?? '').trim().toLowerCase();
  if (!text) return { status: 'empty' };
  if (/^\s*[+-]/.test(text)) return dateError('invalid', 'Enter a calendar offset like 1d, 2w or 1mo.');
  // Elapsed units are not calendar offsets on date-only cells.
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(text)) {
    return dateError('date-time-unit', 'Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.');
  }
  const cleaned = text.replace(/\s+and\s+/g, ' ').trim();
  const token = /(\d+)\s*(mo|[dwy])/g;
  let months = 0;
  let days = 0;
  let matched = 0;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = token.exec(cleaned)) !== null) {
    if (cleaned.slice(last, match.index).trim() !== '') {
      return dateError('invalid', 'Enter a calendar offset like 1d, 2w or 1mo.');
    }
    matched++;
    const count = Number(match[1]);
    if (!Number.isSafeInteger(count)) return dateError('invalid', 'Enter a calendar offset like 1d, 2w or 1mo.');
    switch (match[2]) {
      case 'mo': months += count; break;
      case 'y': months += count * 12; break;
      case 'w': days += count * 7; break;
      case 'd': days += count; break;
    }
    last = match.index + match[0].length;
  }
  if (matched === 0 || cleaned.slice(last).trim() !== '') {
    return dateError('invalid', 'Enter a calendar offset like 1d, 2w or 1mo.');
  }
  if (!Number.isSafeInteger(months) || !Number.isSafeInteger(days)) {
    return dateError('invalid', 'Calendar offset is too large.');
  }
  return { status: 'valid', value: { months, days } };
}

/** Apply a calendar offset (months first with month-end clamp, then days). */
export function applyCalendarOffset(dateKey: string, offset: CalendarOffset): DateTimeParseOutcome<string> {
  const parts = parseDateKey(dateKey);
  if (!parts) return dateError('invalid', 'Enter a valid ISO date.');
  if (parts.year < MIN_YEAR || parts.year > MAX_YEAR) {
    return dateError('out-of-range', `Date must be between ${MIN_YEAR} and ${MAX_YEAR}.`);
  }
  let next = parts;
  if (offset.months !== 0) {
    const shifted = addMonths(next, offset.months);
    if (!shifted) return dateError('out-of-range', `Date must be between ${MIN_YEAR} and ${MAX_YEAR}.`);
    next = shifted;
  }
  if (offset.days !== 0) {
    const shifted = addDays(next, offset.days);
    if (!shifted) return dateError('out-of-range', `Date must be between ${MIN_YEAR} and ${MAX_YEAR}.`);
    next = shifted;
  }
  return { status: 'valid', value: formatDateKey(next.year, next.month, next.day) };
}

// ---------------------------------------------------------------------------
// Clocks
// ---------------------------------------------------------------------------

const CLOCK_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** Normalize strict clock entry (`7:30`, `730`, `7:30am`, `19:30`, …). */
export function parseClockInput(raw: string): DateTimeParseOutcome<string> {
  const text = String(raw ?? '').trim().toLowerCase();
  if (!text) return { status: 'empty' };
  if (text.startsWith('+') || text.startsWith('-')) {
    return dateError('invalid-clock', 'Enter a concrete clock time like 7:30 or 19:30.');
  }
  const match = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(text);
  if (!match) return dateError('invalid-clock', 'Enter a clock time like 7:30, 730 or 19:30.');
  let hour = Number(match[1]);
  const minute = match[2] !== undefined ? Number(match[2]) : 0;
  if (!Number.isInteger(hour) || minute > 59) {
    return dateError('invalid-clock', 'Enter a valid clock time.');
  }
  const meridiem = match[3];
  if (meridiem) {
    if (hour < 1 || hour > 12) return dateError('invalid-clock', 'AM/PM clock hours run 1–12.');
    if (meridiem.startsWith('p') && hour !== 12) hour += 12;
    if (meridiem.startsWith('a') && hour === 12) hour = 0;
  } else if (hour > 23) {
    return dateError('invalid-clock', 'Enter a clock time between 00:00 and 23:59.');
  }
  return { status: 'valid', value: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
}

/** Minutes since midnight for a normalized `HH:MM` clock, or null. */
export function clockMinutes(time: string): number | null {
  const match = CLOCK_PATTERN.exec(String(time ?? '').trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

/** Render a normalized clock in the host's 12/24-hour style. */
export function formatClockTime(time: string, style: ClockDisplayStyle = '24h'): string {
  const minutes = clockMinutes(time);
  if (minutes === null) return String(time ?? '');
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  if (style === '12h') {
    const hour12 = hour % 12 || 12;
    return `${hour12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
  }
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

export interface ClockShiftResult {
  /** Normalized clock time after the adjustment. */
  time: string;
  /** Whole days crossed: +1 for 23:45 + 30m, −1 for 00:15 − 30m. */
  dayCarry: number;
  /** Signed minutes since midnight of the base day (may exceed 0–1439). */
  totalMinutes: number;
}

/** Add/subtract elapsed minutes on a clock, returning the day carry separately. */
export function addClockMinutes(time: string, deltaMinutes: number): ClockShiftResult | null {
  const base = clockMinutes(time);
  if (base === null || !Number.isFinite(deltaMinutes)) return null;
  const total = base + deltaMinutes;
  const dayCarry = Math.floor(total / 1440);
  const normalized = ((total % 1440) + 1440) % 1440;
  const hour = Math.floor(normalized / 60);
  const minute = normalized % 60;
  return {
    time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    dayCarry,
    totalMinutes: total,
  };
}

// ---------------------------------------------------------------------------
// Elapsed durations (minutes; no midnight wrap)
// ---------------------------------------------------------------------------

export interface DurationParseOptions {
  /** Accept elapsed colon notation (`1:30` = 90 minutes) as a duration. Off by
   *  default so a clock label is never interpreted as elapsed time. */
  allowElapsedColon?: boolean;
  /** Accept a leading sign (default false — durations are non-negative). */
  allowNegative?: boolean;
}

/** Strict full-string duration parser (hours `h`, minutes `m`, optional `and`). */
export function parseDurationInput(raw: string, options: DurationParseOptions = {}): DateTimeParseOutcome<number> {
  let text = String(raw ?? '').trim().toLowerCase();
  if (!text) return { status: 'empty' };
  let sign = 1;
  if (text.startsWith('-') || text.startsWith('+')) {
    if (!options.allowNegative) return dateError('invalid-duration', 'Enter an elapsed duration like 1h 30m, 1h25 or 90m.');
    sign = text.startsWith('-') ? -1 : 1;
    text = text.slice(1).trim();
    if (!text) return dateError('invalid-duration', 'Enter an elapsed duration.');
  }
  if (options.allowElapsedColon) {
    const elapsed = /^(\d+):([0-5]\d)$/.exec(text);
    if (elapsed) {
      const minutes = Number(elapsed[1]) * 60 + Number(elapsed[2]);
      return { status: 'valid', value: sign * minutes };
    }
  }
  // Reject calendar unit letters or dates before minutes parsing.
  if (/\d\s*(?:mo|[dwy])/.test(text)) {
    return dateError('invalid-duration', 'Use hours (h) and minutes (m) for elapsed durations.');
  }
  const cleaned = text.replace(/\s+and\s+/g, ' ').trim();
  if (/^\d+$/.test(cleaned)) {
    const minutes = Number(cleaned);
    if (!Number.isSafeInteger(minutes)) return dateError('invalid-duration', 'Duration is too large.');
    return { status: 'valid', value: sign * minutes };
  }
  const minutesOnly = /^(\d+)\s*m$/.exec(cleaned);
  if (minutesOnly) {
    const minutes = Number(minutesOnly[1]);
    if (!Number.isSafeInteger(minutes)) return dateError('invalid-duration', 'Duration is too large.');
    return { status: 'valid', value: sign * minutes };
  }
  // 1h, 1h30, 1h30m, 1h 30m, 1h and 30m, 1 h 30 m — trailing bare number = minutes.
  const hoursMinutes = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(cleaned);
  if (hoursMinutes) {
    const hours = Number(hoursMinutes[1]);
    const minutes = hoursMinutes[2] !== undefined ? Number(hoursMinutes[2]) : 0;
    if (minutes > 59) return dateError('invalid-duration', 'Enter minutes below 60 (use 1h 30m, not 1h 90m).');
    const total = hours * 60 + minutes;
    if (!Number.isSafeInteger(total)) return dateError('invalid-duration', 'Duration is too large.');
    return { status: 'valid', value: sign * total };
  }
  return dateError('invalid-duration', 'Enter an elapsed duration like 1h 30m, 1h25 or 90m.');
}

export interface DurationFormatOptions {
  /** `h-m` → `1h 30m` (default); `compact` → `1h30m`; `elapsed` → `1:30`. */
  style?: DurationDisplayStyle;
}

/** Render elapsed minutes for display; display choice never changes storage. */
export function formatDurationValue(minutes: number, options: DurationFormatOptions = {}): string {
  if (!Number.isFinite(minutes)) return '';
  const negative = minutes < 0;
  const total = Math.round(Math.abs(minutes));
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  const sign = negative ? '-' : '';
  const style = options.style ?? 'h-m';
  if (style === 'elapsed') return `${sign}${hours}:${String(mins).padStart(2, '0')}`;
  if (style === 'compact') {
    if (hours > 0 && mins > 0) return `${sign}${hours}h${mins}m`;
    if (hours > 0) return `${sign}${hours}h`;
    return `${sign}${mins}m`;
  }
  if (hours > 0 && mins > 0) return `${sign}${hours}h ${mins}m`;
  if (hours > 0) return `${sign}${hours}h`;
  return `${sign}${mins}m`;
}

// ---------------------------------------------------------------------------
// Typed Math preview/apply (operates on text AFTER the leading `=`)
// ---------------------------------------------------------------------------

export type TypedMathInputState =
  | { status: 'empty' }
  | { status: 'incomplete'; operator: DateTimeOperator }
  | { status: 'invalid'; code: DateTimeErrorCode; message: string; operator?: DateTimeOperator }
  | { status: 'ready'; operator: DateTimeOperator; operand: string };

function normalizeOperatorGlyph(char: string): DateTimeOperator | null {
  if (char === '×') return '*';
  if (char === '÷') return '/';
  return char === '+' || char === '-' || char === '*' || char === '/' ? char : null;
}

/** Split `=+2h 5m`'s post-`=` text into operator + operand. */
export function parseTypedMathInput(rawAfterEquals: string): TypedMathInputState {
  const text = String(rawAfterEquals ?? '').trimStart();
  if (!text) return { status: 'empty' };
  const operator = normalizeOperatorGlyph(text[0]);
  if (!operator) {
    return {
      status: 'invalid',
      code: 'unsupported-operator',
      message: 'Start a typed adjustment with +, -, × or ÷.',
    };
  }
  const operand = text.slice(1).trim();
  if (!operand) return { status: 'incomplete', operator };
  return { status: 'ready', operator, operand };
}

export function formatDateTimeOperator(operator: DateTimeOperator): string {
  return operator === '*' ? '×' : operator === '/' ? '÷' : operator;
}

export interface TypedMathDisplay {
  left: string;
  operator: DateTimeOperator;
  right: string;
  result: string;
  /** `08:00 + 2h 5m → 10:05` (operator glyph ×/÷ for multiply/divide). */
  text: string;
}

export type TypedMathPreview<T = unknown> =
  | { status: 'empty' }
  | { status: 'incomplete'; operator: DateTimeOperator }
  | { status: 'invalid'; code: DateTimeErrorCode; message: string; operator?: DateTimeOperator }
  | {
      status: 'valid';
      operator: DateTimeOperator;
      operandRaw: string;
      value: T;
      dayCarry?: number;
      display: TypedMathDisplay;
    };

function parseScalarOperand(raw: string): { ok: true; value: number } | { ok: false; code: DateTimeErrorCode; message: string } {
  const text = String(raw ?? '').trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(text)) {
    return { ok: false, code: 'invalid-scalar', message: 'Enter a number to multiply or divide by.' };
  }
  const value = Number(text);
  if (!Number.isFinite(value)) return { ok: false, code: 'invalid-scalar', message: 'Enter a finite number.' };
  return { ok: true, value };
}

function defaultDateAdjust(base: string, operator: DateTimeOperator, operandRaw: string, shift: DateAdapterOptions['shift']): DateTimeAdjustOutcome<string> {
  if (operator === '*' || operator === '/') {
    return { ok: false, code: 'unsupported-operator', message: 'Dates accept only + or - calendar offsets.' };
  }
  const parsed = parseCalendarOffset(operandRaw);
  if (parsed.status === 'empty') return { ok: false, code: 'unsupported-operand', message: 'Enter a calendar offset like 1d, 2w or 1mo.' };
  if (parsed.status === 'invalid') {
    if (parsed.code === 'date-time-unit') return { ok: false, code: 'date-time-unit', message: parsed.message };
    return { ok: false, code: 'unsupported-operand', message: parsed.message };
  }
  const magnitude = parsed.value;
  const offset: CalendarOffset = operator === '-'
    ? { months: -magnitude.months, days: -magnitude.days }
    : magnitude;
  const apply = shift ?? applyCalendarOffset;
  const outcome = apply(base, offset);
  if (outcome.status === 'valid') return { ok: true, value: outcome.value };
  if (outcome.status === 'invalid') return { ok: false, code: outcome.code, message: outcome.message };
  return { ok: false, code: 'unsupported-operand', message: 'Enter a calendar offset.' };
}

function defaultClockAdjust(base: string, operator: DateTimeOperator, operandRaw: string): DateTimeAdjustOutcome<string> {
  if (operator === '*' || operator === '/') {
    return { ok: false, code: 'unsupported-operator', message: 'Clocks cannot be multiplied or divided.' };
  }
  if (/\d\s*(?:mo|[dwy])/.test(operandRaw.trim().toLowerCase())) {
    return { ok: false, code: 'unsupported-operand', message: 'Clocks accept elapsed durations like 30m or 2h 5m.' };
  }
  const parsed = parseDurationInput(operandRaw);
  if (parsed.status === 'empty') return { ok: false, code: 'unsupported-operand', message: 'Enter an elapsed duration like 30m or 2h 5m.' };
  if (parsed.status === 'invalid') return { ok: false, code: parsed.code, message: parsed.message };
  const minutes = operator === '-' ? -parsed.value : parsed.value;
  const shifted = addClockMinutes(base, minutes);
  if (!shifted) return { ok: false, code: 'invalid-clock', message: 'Base clock is not a valid time.' };
  return { ok: true, value: shifted.time, dayCarry: shifted.dayCarry };
}

interface DurationAdjustRules {
  round?: (minutes: number) => number;
}

function defaultDurationAdjust(base: number, operator: DateTimeOperator, operandRaw: string, rules: DurationAdjustRules): DateTimeAdjustOutcome<number> {
  if (operator === '+' || operator === '-') {
    if (/\d\s*(?:mo|[dwy])/.test(operandRaw.trim().toLowerCase())) {
      return { ok: false, code: 'unsupported-operand', message: 'Durations accept elapsed durations (h/m), not calendar offsets.' };
    }
    const parsed = parseDurationInput(operandRaw);
    if (parsed.status === 'empty') return { ok: false, code: 'unsupported-operand', message: 'Enter an elapsed duration like 30m or 2h 5m.' };
    if (parsed.status === 'invalid') return { ok: false, code: parsed.code, message: parsed.message };
    const next = operator === '+' ? base + parsed.value : base - parsed.value;
    if (next < 0) return { ok: false, code: 'negative-duration', message: 'Duration cannot be negative.' };
    return { ok: true, value: next === 0 ? 0 : next };
  }
  const scalar = parseScalarOperand(operandRaw);
  if (!scalar.ok) return scalar;
  if (operator === '/' && scalar.value === 0) {
    return { ok: false, code: 'zero-divisor', message: 'Cannot divide by zero.' };
  }
  const raw = operator === '*' ? base * scalar.value : base / scalar.value;
  if (!Number.isFinite(raw)) return { ok: false, code: 'invalid-scalar', message: 'Result is not a finite duration.' };
  const round = rules.round ?? Math.round;
  const rounded = round(raw);
  if (!Number.isFinite(rounded)) return { ok: false, code: 'invalid-scalar', message: 'Result is not a finite duration.' };
  if (rounded < 0) return { ok: false, code: 'negative-duration', message: 'Duration cannot be negative.' };
  return { ok: true, value: rounded === 0 ? 0 : rounded };
}

/** Preview one target's typed math and build the `left op right → result` text. */
export function previewTypedMath<T>(
  adapter: DateTimeAdapter<T>,
  baseValue: T,
  rawAfterEquals: string,
): TypedMathPreview<T> {
  const parsed = parseTypedMathInput(rawAfterEquals);
  if (parsed.status === 'empty') return { status: 'empty' };
  if (parsed.status === 'incomplete') return parsed;
  if (parsed.status === 'invalid') return parsed;
  const { operator, operand } = parsed;
  if (!adapter.supportedOperators.includes(operator)) {
    const message = adapter.kind === 'clock'
      ? 'Clocks cannot be multiplied or divided.'
      : adapter.kind === 'date'
        ? 'Dates accept only + or - calendar offsets.'
        : 'This adjustment is not supported.';
    return { status: 'invalid', operator, code: 'unsupported-operator', message };
  }
  const adjusted = adapter.adjust(baseValue, operator, operand);
  if (!adjusted.ok) {
    return { status: 'invalid', operator, code: adjusted.code, message: adjusted.message };
  }
  const left = adapter.format(baseValue);
  const result = adapter.format(adjusted.value);
  const glyph = formatDateTimeOperator(operator);
  return {
    status: 'valid',
    operator,
    operandRaw: operand,
    value: adjusted.value,
    ...(adjusted.dayCarry !== undefined ? { dayCarry: adjusted.dayCarry } : {}),
    display: {
      left,
      operator,
      right: operand,
      result,
      text: `${left} ${glyph} ${operand} → ${result}`,
    },
  };
}

// ---------------------------------------------------------------------------
// Adapter factories
// ---------------------------------------------------------------------------

export interface DateAdapterOptions {
  /** Explicit numeric order accepted for slash/dot input. */
  order?: 'dmy' | 'mdy' | 'ymd';
  /** Host display formatter (storage/export remain ISO date keys). */
  format?: (value: string) => string;
  parse?: (raw: string) => DateTimeParseOutcome<string>;
  adjust?: (base: string, operator: DateTimeOperator, operandRaw: string) => DateTimeAdjustOutcome<string>;
  /** Explicit calendar shift policy (e.g. skip non-shoot days). */
  shift?: (value: string, offset: CalendarOffset) => DateTimeParseOutcome<string>;
  anchor?: DateTimeAnchorPolicy<string>;
}

export function createDateAdapter(options: DateAdapterOptions = {}): DateTimeAdapter<string> {
  const shift = options.shift ?? applyCalendarOffset;
  return {
    kind: 'date',
    supportedOperators: DATE_TIME_SUPPORTED_OPERATORS.date,
    parse: options.parse ?? (raw => parseDateInput(raw, { ...(options.order ? { order: options.order } : {}) })),
    format: options.format ?? (value => value),
    adjust: options.adjust ?? ((base, operator, operand) => defaultDateAdjust(base, operator, operand, shift)),
    ...(options.anchor ? { anchor: options.anchor } : {}),
  };
}

export interface ClockAdapterOptions {
  /** Display style only (storage stays 24h `HH:MM`). */
  style?: ClockDisplayStyle;
  format?: (value: string) => string;
  parse?: (raw: string) => DateTimeParseOutcome<string>;
  adjust?: (base: string, operator: DateTimeOperator, operandRaw: string) => DateTimeAdjustOutcome<string>;
  anchor?: DateTimeAnchorPolicy<string>;
}

export function createClockAdapter(options: ClockAdapterOptions = {}): DateTimeAdapter<string> {
  const style = options.style ?? '24h';
  return {
    kind: 'clock',
    supportedOperators: DATE_TIME_SUPPORTED_OPERATORS.clock,
    parse: options.parse ?? parseClockInput,
    format: options.format ?? (value => formatClockTime(value, style)),
    adjust: options.adjust ?? defaultClockAdjust,
    ...(options.anchor ? { anchor: options.anchor } : {}),
  };
}

export interface DurationAdapterOptions {
  /** Display style only (storage stays elapsed minutes). */
  style?: DurationDisplayStyle;
  /** Precision policy for ×/÷ results (default nearest whole minute). */
  round?: (minutes: number) => number;
  format?: (value: number) => string;
  parse?: (raw: string) => DateTimeParseOutcome<number>;
  adjust?: (base: number, operator: DateTimeOperator, operandRaw: string) => DateTimeAdjustOutcome<number>;
  anchor?: DateTimeAnchorPolicy<number>;
}

export function createDurationAdapter(options: DurationAdapterOptions = {}): DateTimeAdapter<number> {
  const style = options.style ?? 'h-m';
  const rules: DurationAdjustRules = { ...(options.round ? { round: options.round } : {}) };
  return {
    kind: 'duration',
    supportedOperators: DATE_TIME_SUPPORTED_OPERATORS.duration,
    parse: options.parse ?? parseDurationInput,
    format: options.format ?? (value => formatDurationValue(value, { style })),
    adjust: options.adjust ?? ((base, operator, operand) => defaultDurationAdjust(base, operator, operand, rules)),
    ...(options.anchor ? { anchor: options.anchor } : {}),
  };
}

// ---------------------------------------------------------------------------
// Bulk plans: typing, fill, paste and range typed math (all-or-nothing)
// ---------------------------------------------------------------------------

export interface DateTimeEntryPlan<T> {
  ok: boolean;
  status: 'valid' | 'empty' | 'invalid';
  raw: string;
  /** Parsed value shared by every target; null when empty clears. */
  value: T | null;
  error?: DateTimeError;
  targets: readonly { key: string; value: T | null }[];
}

/** Typing / fill / bulk-set path: one adapter parse applied to every target. */
export function planDateTimeEntry<T>(
  adapter: DateTimeAdapter<T>,
  targets: readonly DateTimeTarget<T>[],
  raw: string,
  options: { emptyMeansClear?: boolean } = {},
): DateTimeEntryPlan<T> {
  const trimRaw = String(raw ?? '').trim();
  const parsed = adapter.parse(trimRaw);
  if (parsed.status === 'empty') {
    const clear = options.emptyMeansClear ?? true;
    if (!clear) {
      return { ok: false, status: 'empty', raw: trimRaw, value: null, targets: [] };
    }
    return {
      ok: true,
      status: 'empty',
      raw: trimRaw,
      value: null,
      targets: targets.map(target => ({ key: target.key, value: null })),
    };
  }
  if (parsed.status === 'invalid') {
    return {
      ok: false,
      status: 'invalid',
      raw: trimRaw,
      value: null,
      error: { code: parsed.code, message: parsed.message },
      targets: [],
    };
  }
  return {
    ok: true,
    status: 'valid',
    raw: trimRaw,
    value: parsed.value,
    targets: targets.map(target => ({ key: target.key, value: parsed.value })),
  };
}

export interface DateTimePasteCellPlan<T> {
  key: string;
  value: T | null;
  error?: DateTimeError;
  blank: boolean;
}

export interface DateTimePastePlan<T> {
  ok: boolean;
  cells: readonly DateTimePasteCellPlan<T>[];
  errors: number;
}

/** Paste path: same adapter parses each pasted cell; empty clears; all-or-nothing. */
export function planDateTimePaste<T>(
  adapter: DateTimeAdapter<T>,
  cells: readonly { key: string; raw: string }[],
): DateTimePastePlan<T> {
  let errors = 0;
  const planned = cells.map(cell => {
    const parsed = adapter.parse(String(cell.raw ?? '').trim());
    if (parsed.status === 'valid') {
      return { key: cell.key, value: parsed.value, blank: false } as DateTimePasteCellPlan<T>;
    }
    if (parsed.status === 'empty') {
      return { key: cell.key, value: null, blank: true } as DateTimePasteCellPlan<T>;
    }
    errors++;
    return {
      key: cell.key,
      value: null,
      blank: false,
      error: { code: parsed.code, message: parsed.message },
    } as DateTimePasteCellPlan<T>;
  });
  return { ok: errors === 0, cells: planned, errors };
}

export interface DateTimeMathTargetPlan<T> {
  key: string;
  base: T;
  value?: T;
  error?: DateTimeError;
  preview?: TypedMathDisplay;
  dayCarry?: number;
}

export interface DateTimeMathPlan<T> {
  ok: boolean;
  status: 'valid' | 'empty' | 'incomplete' | 'invalid';
  operator?: DateTimeOperator;
  operandRaw?: string;
  error?: DateTimeError;
  targets: readonly DateTimeMathTargetPlan<T>[];
  /** Update map keyed by stable target key — populated only when ok. */
  updates: Readonly<Record<string, T>>;
}

interface MathTargetInput {
  key: string;
  value: unknown;
  adapter: DateTimeAdapter<unknown>;
}

function planDateTimeMathInternal(inputs: readonly MathTargetInput[], rawAfterEquals: string): DateTimeMathPlan<unknown> {
  const raw = String(rawAfterEquals ?? '');
  if (inputs.length === 0) {
    return {
      ok: false,
      status: 'empty',
      targets: [],
      updates: {},
    };
  }
  const kinds = new Set(inputs.map(input => input.adapter.kind));
  if (kinds.size > 1) {
    const error: DateTimeError = {
      code: 'incompatible-kind',
      message: 'Select cells of one date/time kind before adjusting.',
    };
    return {
      ok: false,
      status: 'invalid',
      error,
      targets: inputs.map(input => ({ key: input.key, base: input.value, error })),
      updates: {},
    };
  }
  const targetPlans: DateTimeMathTargetPlan<unknown>[] = [];
  const updates: Record<string, unknown> = {};
  let firstError: DateTimeError | undefined;
  let sharedOperator: DateTimeOperator | undefined;
  let sharedOperand: string | undefined;
  let anyIncomplete = false;
  let anyInvalid = false;
  let anyEmpty = false;

  for (const input of inputs) {
    const preview = previewTypedMath(input.adapter, input.value, raw);
    if (preview.status === 'empty') {
      anyEmpty = true;
      targetPlans.push({ key: input.key, base: input.value });
      continue;
    }
    if (preview.status === 'incomplete') {
      anyIncomplete = true;
      sharedOperator = preview.operator;
      targetPlans.push({ key: input.key, base: input.value });
      continue;
    }
    if (preview.status === 'invalid') {
      anyInvalid = true;
      sharedOperator = preview.operator;
      const error: DateTimeError = { code: preview.code, message: preview.message };
      if (!firstError) firstError = error;
      targetPlans.push({ key: input.key, base: input.value, error });
      continue;
    }
    sharedOperator = preview.operator;
    sharedOperand = preview.operandRaw;
    updates[input.key] = preview.value;
    targetPlans.push({
      key: input.key,
      base: input.value,
      value: preview.value,
      preview: preview.display,
      ...(preview.dayCarry !== undefined ? { dayCarry: preview.dayCarry } : {}),
    });
  }

  if (anyInvalid) {
    return {
      ok: false,
      status: 'invalid',
      ...(sharedOperator ? { operator: sharedOperator } : {}),
      ...(sharedOperand !== undefined ? { operandRaw: sharedOperand } : {}),
      ...(firstError ? { error: firstError } : {}),
      targets: targetPlans,
      updates: {},
    };
  }
  if (anyIncomplete) {
    return {
      ok: false,
      status: 'incomplete',
      ...(sharedOperator ? { operator: sharedOperator } : {}),
      ...(sharedOperand !== undefined ? { operandRaw: sharedOperand } : {}),
      targets: targetPlans,
      updates: {},
    };
  }
  if (anyEmpty) {
    return { ok: false, status: 'empty', targets: targetPlans, updates: {} };
  }
  // Success only when every input produced a value (no mixed empty/incomplete).
  const allValid = targetPlans.every(target => target.error === undefined && target.value !== undefined);
  if (!allValid) {
    const error: DateTimeError = { code: 'unsupported-operand', message: 'All selected targets must accept the same adjustment.' };
    return {
      ok: false,
      status: 'invalid',
      error,
      targets: targetPlans.map(target => ({ ...target, error })),
      updates: {},
    };
  }
  return {
    ok: true,
    status: 'valid',
    ...(sharedOperator ? { operator: sharedOperator } : {}),
    ...(sharedOperand !== undefined ? { operandRaw: sharedOperand } : {}),
    targets: targetPlans,
    updates,
  };
}

/** Range typed math for one adapter: each target starts from its own snapshot. */
export function planDateTimeMath<T>(
  adapter: DateTimeAdapter<T>,
  targets: readonly DateTimeTarget<T>[],
  rawAfterEquals: string,
): DateTimeMathPlan<T> {
  const inputs: MathTargetInput[] = targets.map(target => ({
    key: target.key,
    value: target.value,
    adapter: adapter as DateTimeAdapter<unknown>,
  }));
  return planDateTimeMathInternal(inputs, rawAfterEquals) as DateTimeMathPlan<T>;
}

/**
 * Range typed math across column adapters: rejects incompatible kinds (e.g.
 * date + clock in one selection) before running any adjustment or write.
 */
export function planDateTimeMathAcrossTargets(
  targets: readonly { key: string; value: unknown; adapter: DateTimeAdapter<unknown> }[],
  rawAfterEquals: string,
): DateTimeMathPlan<unknown> {
  return planDateTimeMathInternal(targets, rawAfterEquals);
}

// ---------------------------------------------------------------------------
// Standalone field entry (typing + explicit `=` typed Math + live policy)
// ---------------------------------------------------------------------------

export type DateTimeFieldKind = 'empty' | 'plain' | 'math' | 'live';
export type DateTimeFieldStatus = 'empty' | 'valid' | 'live' | 'incomplete' | 'invalid';

export interface DateTimeFieldPlanOptions {
  /** Treat a leading operator (`+ - × ÷ * /`) as typed Math without a leading
   *  `=`. Off by default: outside Math a signed expression (`+30m`, `-1h`) is
   *  host domain data (a live offset / reference) and must not be consumed. */
  directOperator?: boolean;
  /** Host-owned live-expression policy: a plain (non-Math) draft that matches
   *  passes through raw as `kind: 'live'`, never parsed or normalised. Falls
   *  back to `adapter.anchor.keepsLiveExpression`. */
  keepsLiveExpression?: (draft: string) => boolean;
  /** The captured base value is itself linked/computed, so a successful typed
   *  Math result replaces it with a fixed value (explained by the adapter's
   *  `anchor.fixedOverrideNote`). */
  baseIsLinked?: boolean;
}

export interface DateTimeFieldPlan<T> {
  kind: DateTimeFieldKind;
  status: DateTimeFieldStatus;
  /** Trimmed draft as typed (including any leading `=`). */
  draft: string;
  /** Parsed/adjusted value for `status: 'valid'` (`0` is a real value). */
  value?: T;
  /** Host-formatted display of `value`. */
  display?: string;
  /** Formatted captured base (Math left side) when a base was available. */
  left?: string;
  /** Formatted operator + operand (Math right side, e.g. `+ 2h 5m`). */
  right?: string;
  /** Raw host text for `live` (kept verbatim) or `empty` (`''`). */
  raw?: string;
  operator?: DateTimeOperator;
  operandRaw?: string;
  dayCarry?: number;
  /** Typed Math replaced a host-declared linked base. */
  fixedOverride?: boolean;
  /** Explanation from `adapter.anchor.fixedOverrideNote` when fixedOverride. */
  note?: string;
  error?: DateTimeError;
}

const FIELD_OPERATOR_GLYPHS = new Set(['+', '-', '*', '/', '×', '÷']);

/** One draft against one adapter + captured base snapshot: the shared path for
 *  standalone fields (typing, preview, commit) and Glide cells. Typed Math is
 *  explicit (`=` or host-opted direct operator) and never falls back to plain
 *  parsing, a live expression or a stored formula; a live expression outside
 *  Math stays raw; invalid plain input stays an error distinct from empty. */
export function planDateTimeFieldEntry<T>(
  adapter: DateTimeAdapter<T>,
  baseValue: T | null | undefined,
  raw: string,
  options: DateTimeFieldPlanOptions = {},
): DateTimeFieldPlan<T> {
  const draft = String(raw ?? '').trim();
  if (!draft) return { kind: 'empty', status: 'empty', draft: '', raw: '' };

  const explicitMath = draft.startsWith('=');
  const afterEquals = explicitMath ? draft.slice(1).trimStart() : draft;
  const directMath = options.directOperator === true
    && !explicitMath
    && afterEquals.length > 0
    && FIELD_OPERATOR_GLYPHS.has(afterEquals[0]);
  if (explicitMath || directMath) {
    const baseLeft = baseValue === null || baseValue === undefined ? undefined : adapter.format(baseValue);
    if (!afterEquals.trim()) {
      return { kind: 'math', status: 'incomplete', draft, ...(baseLeft ? { left: baseLeft } : {}) };
    }
    if (baseValue === null || baseValue === undefined) {
      const error: DateTimeError = {
        code: 'missing-base',
        message: 'Enter a current value before using a calculation.',
      };
      return { kind: 'math', status: 'invalid', draft, error };
    }
    const math = previewTypedMath(adapter, baseValue, afterEquals);
    if (math.status === 'empty') {
      return { kind: 'math', status: 'incomplete', draft, ...(baseLeft ? { left: baseLeft } : {}) };
    }
    if (math.status === 'incomplete') {
      return {
        kind: 'math',
        status: 'incomplete',
        draft,
        ...(baseLeft ? { left: baseLeft } : {}),
        operator: math.operator,
        right: `${formatDateTimeOperator(math.operator)} `,
      };
    }
    if (math.status === 'invalid') {
      return {
        kind: 'math',
        status: 'invalid',
        draft,
        ...(baseLeft ? { left: baseLeft } : {}),
        ...(math.operator ? { operator: math.operator } : {}),
        ...(math.operator && baseLeft ? { right: `${formatDateTimeOperator(math.operator)} ${afterEquals.slice(1).trim()}` } : {}),
        error: { code: math.code, message: math.message },
      };
    }
    const fixedOverride = options.baseIsLinked === true;
    const note = fixedOverride ? adapter.anchor?.fixedOverrideNote : undefined;
    const glyph = formatDateTimeOperator(math.operator);
    return {
      kind: 'math',
      status: 'valid',
      draft,
      value: math.value,
      display: adapter.format(math.value),
      ...(baseLeft ? { left: baseLeft } : {}),
      right: `${glyph} ${math.operandRaw}`,
      operator: math.operator,
      operandRaw: math.operandRaw,
      ...(math.dayCarry !== undefined ? { dayCarry: math.dayCarry } : {}),
      ...(fixedOverride ? { fixedOverride: true } : {}),
      ...(note ? { note } : {}),
    };
  }

  const livePolicy = options.keepsLiveExpression ?? adapter.anchor?.keepsLiveExpression;
  if (livePolicy?.(draft)) {
    return { kind: 'live', status: 'live', draft, raw: draft };
  }

  const parsed = adapter.parse(draft);
  if (parsed.status === 'empty') {
    return { kind: 'empty', status: 'empty', draft, raw: '' };
  }
  if (parsed.status === 'invalid') {
    return {
      kind: 'plain',
      status: 'invalid',
      draft,
      error: { code: parsed.code, message: parsed.message },
    };
  }
  return {
    kind: 'plain',
    status: 'valid',
    draft,
    value: parsed.value,
    display: adapter.format(parsed.value),
  };
}

export interface DateTimeFieldPreview {
  status: 'valid' | 'incomplete' | 'invalid';
  /** One-line accessible text (`08:00 + 2h 5m → 10:05`). */
  text: string;
  /** Result display (right-hand side of the equation or the literal). */
  result?: string;
  /** Equation parts for the shared FormulaPreview renderer. */
  equation?: { left: string; right: string; result: string };
  detail?: string;
  error?: string;
}

function describeDayCarry(dayCarry: number): string {
  if (dayCarry === 1) return '+1 day';
  if (dayCarry === -1) return '-1 day';
  return `${dayCarry > 0 ? '+' : ''}${dayCarry} days`;
}

/** Shared preview model for a field plan. Valid Math always previews the
 *  equation; a valid plain entry previews only when the host opts in (so plain
 *  typing stays calm); invalid drafts always preview their message. */
export function dateTimeFieldPreview<T>(
  plan: DateTimeFieldPlan<T>,
  adapter: DateTimeAdapter<T>,
  options: {
    showLiteralPreview?: boolean;
    /** Display of the captured base for incomplete Math previews. */
    baseLabel?: string;
  } = {},
): DateTimeFieldPreview | null {
  if (plan.status === 'empty' || plan.status === 'live') return null;
  if (plan.status === 'invalid') {
    const message = plan.error?.message ?? 'Enter a valid value.';
    return { status: 'invalid', text: message, error: message };
  }
  if (plan.status === 'incomplete') {
    const left = plan.left ?? options.baseLabel ?? '';
    const right = plan.right ?? '';
    const prefix = left ? `${left} ` : '';
    return {
      status: 'incomplete',
      text: `${prefix}${right}…`,
      result: '…',
      ...(left && plan.operator ? { equation: { left, right, result: '' } } : {}),
      detail: plan.operator ? 'Finish the adjustment.' : 'Enter an adjustment like +2h 5m.',
    };
  }
  if (plan.kind === 'math' && plan.value !== undefined && plan.operator && plan.operandRaw !== undefined) {
    const left = plan.left ?? options.baseLabel ?? '';
    const right = plan.right ?? `${formatDateTimeOperator(plan.operator)} ${plan.operandRaw}`;
    const result = plan.display ?? adapter.format(plan.value);
    const details: string[] = [];
    if (plan.dayCarry) details.push(describeDayCarry(plan.dayCarry));
    if (plan.note) details.push(plan.note);
    return {
      status: 'valid',
      text: `${left ? `${left} ` : ''}${right} → ${result}`,
      result,
      ...(left ? { equation: { left, right, result: '' } } : {}),
      ...(details.length ? { detail: details.join(' · ') } : {}),
    };
  }
  if (plan.kind === 'plain' && plan.status === 'valid') {
    if (!options.showLiteralPreview) return null;
    const text = plan.display ?? (plan.value !== undefined ? adapter.format(plan.value) : '');
    return text ? { status: 'valid', text, result: text } : null;
  }
  return null;
}
