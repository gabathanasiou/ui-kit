import { describe, expect, it } from 'vitest';
import {
  addClockMinutes,
  applyCalendarOffset,
  clockMinutes,
  createClockAdapter,
  createDateAdapter,
  createDurationAdapter,
  formatClockTime,
  formatDateValue,
  formatDurationValue,
  parseCalendarOffset,
  parseClockInput,
  parseDateInput,
  parseDurationInput,
  parseTypedMathInput,
  dateTimeFieldPreview,
  planDateTimeEntry,
  planDateTimeFieldEntry,
  planDateTimeMath,
  planDateTimeMathAcrossTargets,
  planDateTimePaste,
  previewTypedMath,
  type DateTimeTarget,
} from '../glide/dateTimeEntry';

describe('date parsing and formatting (RM-477)', () => {
  it('accepts ISO, configured local orders and rejects ambiguous/impossible/out-of-range dates', () => {
    expect(parseDateInput(' 2028-02-29 ')).toEqual({ status: 'valid', value: '2028-02-29' });
    expect(parseDateInput('2027-02-29')).toMatchObject({ status: 'invalid', code: 'invalid' });
    expect(parseDateInput('1800-01-01')).toMatchObject({ status: 'invalid', code: 'out-of-range' });
    expect(parseDateInput('2101-01-01')).toMatchObject({ status: 'invalid', code: 'out-of-range' });
    expect(parseDateInput('28/02/2028', { order: 'dmy' })).toEqual({ status: 'valid', value: '2028-02-28' });
    expect(parseDateInput('28.02.2028', { order: 'dmy' })).toEqual({ status: 'valid', value: '2028-02-28' });
    expect(parseDateInput('02/28/2028', { order: 'mdy' })).toEqual({ status: 'valid', value: '2028-02-28' });
    expect(parseDateInput('2028/02/29', { order: 'ymd' })).toEqual({ status: 'valid', value: '2028-02-29' });
    expect(parseDateInput('2028.2.29', { order: 'ymd' })).toEqual({ status: 'valid', value: '2028-02-29' });
    expect(parseDateInput('2027/02/29', { order: 'ymd' })).toMatchObject({ status: 'invalid', code: 'invalid' });
    expect(parseDateInput('28/02/2028')).toMatchObject({ status: 'invalid', code: 'ambiguous-date' });
    expect(parseDateInput('31/02/2028', { order: 'dmy' })).toMatchObject({ status: 'invalid', code: 'invalid' });
    expect(parseDateInput('   ')).toEqual({ status: 'empty' });
    expect(parseDateInput('tomorrow')).toMatchObject({ status: 'invalid' });
    expect(formatDateValue('2028-02-29', 'dmy')).toBe('29/02/2028');
    expect(formatDateValue('2028-02-29', 'mdy')).toBe('02/29/2028');
    expect(formatDateValue('2028-02-29')).toBe('2028-02-29');
  });

  it('applies calendar offsets across leap days, month ends, weeks, years and compound offsets', () => {
    const apply = (dateKey: string, operand: string) => {
      const parsed = parseCalendarOffset(operand);
      if (parsed.status !== 'valid') return parsed;
      return applyCalendarOffset(dateKey, parsed.value);
    };
    expect(apply('2028-02-28', '1d')).toEqual({ status: 'valid', value: '2028-02-29' });
    expect(apply('2027-02-28', '1d')).toEqual({ status: 'valid', value: '2027-03-01' });
    expect(apply('2028-01-31', '1mo')).toEqual({ status: 'valid', value: '2028-02-29' });
    expect(apply('2027-01-31', '1mo')).toEqual({ status: 'valid', value: '2027-02-28' });
    expect(parseCalendarOffset('1mo')).toEqual({ status: 'valid', value: { months: 1, days: 0 } });
    expect(parseCalendarOffset('2w')).toEqual({ status: 'valid', value: { months: 0, days: 14 } });
    expect(parseCalendarOffset('1y 2mo 3d')).toEqual({ status: 'valid', value: { months: 14, days: 3 } });
    expect(parseCalendarOffset('1mo and 2d')).toEqual({ status: 'valid', value: { months: 1, days: 2 } });
    expect(parseCalendarOffset('0d')).toEqual({ status: 'valid', value: { months: 0, days: 0 } });
    expect(apply('2028-01-31', '1mo 2d')).toEqual({ status: 'valid', value: '2028-03-02' });
    expect(apply('2028-01-31', '1mo 3d')).toEqual({ status: 'valid', value: '2028-03-03' });
    // Subtract one month from March 31 clamps to Feb 29 (2028) / Feb 28 (2027).
    const minusMonth = parseCalendarOffset('1mo');
    if (minusMonth.status !== 'valid') throw new Error('expected offset');
    expect(applyCalendarOffset('2028-03-31', { months: -minusMonth.value.months, days: 0 }))
      .toEqual({ status: 'valid', value: '2028-02-29' });
    expect(applyCalendarOffset('2027-03-31', { months: -1, days: 0 }))
      .toEqual({ status: 'valid', value: '2027-02-28' });
    // Weeks/years and DST-boundary calendar days never use 24-hour ticks.
    expect(apply('2028-03-25', '2w')).toEqual({ status: 'valid', value: '2028-04-08' });
    expect(apply('2028-02-29', '1y')).toEqual({ status: 'valid', value: '2029-02-28' });
    expect(apply('2028-03-26', '1d')).toEqual({ status: 'valid', value: '2028-03-27' });
    expect(apply('2028-10-29', '1d')).toEqual({ status: 'valid', value: '2028-10-30' });
    expect(apply('2100-12-31', '1d')).toMatchObject({ status: 'invalid', code: 'out-of-range' });
    expect(applyCalendarOffset('1900-01-01', { months: 0, days: -1 })).toMatchObject({ status: 'invalid', code: 'out-of-range' });
  });

  it('rejects elapsed time units on dates and ambiguous calendar operands', () => {
    expect(parseCalendarOffset('2h')).toMatchObject({ status: 'invalid', code: 'date-time-unit' });
    expect(parseCalendarOffset('30m')).toMatchObject({ status: 'invalid', code: 'date-time-unit' });
    expect(parseCalendarOffset('-1mo')).toMatchObject({ status: 'invalid' });
    expect(parseCalendarOffset('1')).toMatchObject({ status: 'invalid' });
    expect(parseCalendarOffset('1mo junk')).toMatchObject({ status: 'invalid' });
    expect(parseCalendarOffset('')).toEqual({ status: 'empty' });
  });
});

describe('clock parsing, formatting and carry (RM-477)', () => {
  it.each([
    ['7:30', '07:30'],
    ['7.30', '07:30'],
    ['730', '07:30'],
    ['0730', '07:30'],
    ['7', '07:00'],
    ['7:30am', '07:30'],
    ['7:30 pm', '19:30'],
    ['7a', '07:00'],
    ['7p', '19:00'],
    ['12a', '00:00'],
    ['12p', '12:00'],
    ['00:00', '00:00'],
    ['19:30', '19:30'],
  ])('normalizes %s -> %s', (raw, out) => {
    expect(parseClockInput(raw)).toEqual({ status: 'valid', value: out });
  });

  it('rejects relative, blank, out-of-range and malformed clocks', () => {
    for (const bad of ['24:00', '25', '13pm', '0am', '7:99', 'abc', '+2h 5m', '-30m', '7:30:15']) {
      expect(parseClockInput(bad), bad).toMatchObject({ status: 'invalid', code: 'invalid-clock' });
    }
    expect(parseClockInput('   ')).toEqual({ status: 'empty' });
  });

  it('formats 12/24-hour styles and round-trips a 12-hour label through the parser', () => {
    expect(formatClockTime('19:30', '24h')).toBe('19:30');
    expect(formatClockTime('19:30', '12h')).toBe('7:30 PM');
    expect(formatClockTime('07:05', '12h')).toBe('7:05 AM');
    expect(formatClockTime('00:15', '12h')).toBe('12:15 AM');
    expect(parseClockInput(formatClockTime('19:30', '12h'))).toEqual({ status: 'valid', value: '19:30' });
    expect(clockMinutes('23:45')).toBe(1425);
    expect(clockMinutes('bad')).toBeNull();
  });

  it('adds/subtracts elapsed minutes with day carry and midnight wrap', () => {
    expect(addClockMinutes('23:45', 30)).toEqual({ time: '00:15', dayCarry: 1, totalMinutes: 1455 });
    expect(addClockMinutes('00:15', -30)).toEqual({ time: '23:45', dayCarry: -1, totalMinutes: -15 });
    expect(addClockMinutes('08:00', 125)).toEqual({ time: '10:05', dayCarry: 0, totalMinutes: 605 });
    expect(addClockMinutes('12:00', 1440)).toEqual({ time: '12:00', dayCarry: 1, totalMinutes: 2160 });
    expect(addClockMinutes('12:00', -1440)).toEqual({ time: '12:00', dayCarry: -1, totalMinutes: -720 });
    expect(addClockMinutes('bad', 30)).toBeNull();
  });
});

describe('duration parsing, formatting and arithmetic (RM-477)', () => {
  it('parses full durations strictly and distinguishes empty from valid zero', () => {
    expect(parseDurationInput('1h25')).toEqual({ status: 'valid', value: 85 });
    expect(parseDurationInput('1h 30m')).toEqual({ status: 'valid', value: 90 });
    expect(parseDurationInput('2h and 5m')).toEqual({ status: 'valid', value: 125 });
    expect(parseDurationInput('90m')).toEqual({ status: 'valid', value: 90 });
    expect(parseDurationInput('25h')).toEqual({ status: 'valid', value: 1500 });
    expect(parseDurationInput('45')).toEqual({ status: 'valid', value: 45 });
    expect(parseDurationInput('0')).toEqual({ status: 'valid', value: 0 });
    expect(parseDurationInput('0m')).toEqual({ status: 'valid', value: 0 });
    expect(parseDurationInput('0h 0m')).toEqual({ status: 'valid', value: 0 });
    expect(parseDurationInput('   ')).toEqual({ status: 'empty' });
    for (const bad of ['1h junk', 'h', '1.5h', '-30m', '1:30', '1h 90m', '1d', '1mo', '1h 30m extra']) {
      expect(parseDurationInput(bad), bad).toMatchObject({ status: 'invalid', code: 'invalid-duration' });
    }
    // Elapsed colon is opt-in so a clock label is never misread as elapsed time.
    expect(parseDurationInput('1:30', { allowElapsedColon: true })).toEqual({ status: 'valid', value: 90 });
    expect(parseDurationInput('-30m', { allowNegative: true })).toEqual({ status: 'valid', value: -30 });
  });

  it('formats compact and elapsed durations without a 24-hour wrap', () => {
    expect(formatDurationValue(0)).toBe('0m');
    expect(formatDurationValue(45)).toBe('45m');
    expect(formatDurationValue(60)).toBe('1h');
    expect(formatDurationValue(90)).toBe('1h 30m');
    expect(formatDurationValue(1500)).toBe('25h');
    expect(formatDurationValue(1625)).toBe('27h 5m');
    expect(formatDurationValue(90, { style: 'compact' })).toBe('1h30m');
    expect(formatDurationValue(90, { style: 'elapsed' })).toBe('1:30');
    expect(formatDurationValue(1500, { style: 'elapsed' })).toBe('25:00');
    expect(formatDurationValue(-90)).toBe('-1h 30m');
  });
});

describe('typed math preview (RM-477)', () => {
  it('shows clock adjustments as `08:00 + 2h 5m → 10:05` with and without `and`', () => {
    const clock = createClockAdapter();
    const preview = previewTypedMath(clock, '08:00', '+2h 5m');
    expect(preview.status).toBe('valid');
    if (preview.status !== 'valid') throw new Error('expected valid preview');
    expect(preview.value).toBe('10:05');
    expect(preview.display.text).toBe('08:00 + 2h 5m → 10:05');
    expect(preview.display).toMatchObject({ left: '08:00', operator: '+', right: '2h 5m', result: '10:05' });
    expect(previewTypedMath(clock, '08:00', '+2h and 5m')).toMatchObject({
      status: 'valid', value: '10:05', display: { text: '08:00 + 2h and 5m → 10:05' },
    });
    // 23:45 + 30m crosses midnight and reports the carry to the host.
    const midnight = previewTypedMath(clock, '23:45', '+30m');
    expect(midnight).toMatchObject({
      status: 'valid',
      value: '00:15',
      dayCarry: 1,
      display: { text: '23:45 + 30m → 00:15' },
    });
    // Support for ÷ glyph normalization happens for durations; clock rejects ×/÷.
    expect(previewTypedMath(clock, '08:00', '*2')).toMatchObject({
      status: 'invalid', code: 'unsupported-operator', message: 'Clocks cannot be multiplied or divided.',
    });
    expect(previewTypedMath(clock, '08:00', '+')).toEqual({ status: 'incomplete', operator: '+' });
    expect(previewTypedMath(clock, '08:00', '')).toEqual({ status: 'empty' });
    expect(previewTypedMath(clock, '08:00', '+2d')).toMatchObject({ status: 'invalid', code: 'unsupported-operand' });
    // Live call-stage relative text outside Math is not parsed as a clock value.
    expect(parseClockInput('+2h 5m')).toMatchObject({ status: 'invalid' });
  });

  it('adjusts dates by calendar offsets and rejects elapsed units there', () => {
    const date = createDateAdapter();
    const leap = previewTypedMath(date, '2028-02-28', '+1d');
    expect(leap).toMatchObject({
      status: 'valid',
      value: '2028-02-29',
      display: { text: '2028-02-28 + 1d → 2028-02-29' },
    });
    expect(previewTypedMath(date, '2028-01-31', '+1mo')).toMatchObject({ status: 'valid', value: '2028-02-29' });
    expect(previewTypedMath(date, '2028-03-31', '-1mo')).toMatchObject({ status: 'valid', value: '2028-02-29' });
    expect(previewTypedMath(date, '2028-02-28', '+2w')).toMatchObject({ status: 'valid', value: '2028-03-13' });
    expect(previewTypedMath(date, '2028-02-28', '+2h')).toMatchObject({
      status: 'invalid', code: 'date-time-unit',
    });
    expect(previewTypedMath(date, '2028-02-28', '+30m')).toMatchObject({
      status: 'invalid', code: 'date-time-unit',
    });
    expect(previewTypedMath(date, '2028-02-28', '*2')).toMatchObject({
      status: 'invalid', code: 'unsupported-operator',
    });
    expect(previewTypedMath(date, '2028-02-29', '+1y')).toMatchObject({ status: 'valid', value: '2029-02-28' });
  });

  it('adjusts durations by elapsed minutes, products and bounded division', () => {
    const duration = createDurationAdapter();
    const plus = previewTypedMath(duration, 90, '+2h 5m');
    expect(plus).toMatchObject({
      status: 'valid',
      value: 215,
      display: { text: '1h 30m + 2h 5m → 3h 35m' },
    });
    // Same 125-minute adjustment on a 1h 30m duration gives 3h 35m (table).
    expect(previewTypedMath(duration, 90, '+125')).toMatchObject({ status: 'valid', value: 215 });
    expect(previewTypedMath(duration, 1500, '+2h 5m')).toMatchObject({
      status: 'valid', value: 1625, display: { text: '25h + 2h 5m → 27h 5m' },
    });
    const multiplied = previewTypedMath(duration, 90, '×2');
    expect(multiplied.status).toBe('valid');
    if (multiplied.status === 'valid') {
      expect(multiplied.value).toBe(180);
      expect(multiplied.display.text).toBe('1h 30m × 2 → 3h');
    }
    expect(previewTypedMath(duration, 90, '/2')).toMatchObject({ status: 'valid', value: 45 });
    expect(previewTypedMath(duration, 90, '/0')).toMatchObject({
      status: 'invalid', code: 'zero-divisor', message: 'Cannot divide by zero.',
    });
    expect(previewTypedMath(duration, 90, '*-1')).toMatchObject({ status: 'invalid', code: 'invalid-scalar' });
    expect(previewTypedMath(duration, 90, '*abc')).toMatchObject({ status: 'invalid', code: 'invalid-scalar' });
    expect(previewTypedMath(duration, 30, '-1h')).toMatchObject({
      status: 'invalid', code: 'negative-duration',
    });
    expect(previewTypedMath(duration, 90, '+1mo')).toMatchObject({ status: 'invalid', code: 'unsupported-operand' });
    expect(previewTypedMath(duration, 90, '*0')).toMatchObject({ status: 'valid', value: 0 });
    expect(parseTypedMathInput('×2')).toEqual({ status: 'ready', operator: '*', operand: '2' });
    expect(parseTypedMathInput('÷2')).toEqual({ status: 'ready', operator: '/', operand: '2' });
    expect(parseTypedMathInput('2h')).toMatchObject({ status: 'invalid', code: 'unsupported-operator' });
  });
});

describe('field entry planner + preview (RM-477)', () => {
  const clock = createClockAdapter({
    anchor: {
      keepsLiveExpression: raw => /^[+-]\s*\d/.test(raw),
      fixedOverrideNote: 'Math on a linked time creates a fixed override.',
    },
  });
  const date = createDateAdapter({ order: 'dmy', format: value => formatDateValue(value, 'dmy') });
  const duration = createDurationAdapter();

  it('keeps empty, valid zero and invalid apart and normalises plain entry', () => {
    expect(planDateTimeFieldEntry(duration, 45, '   ')).toMatchObject({ kind: 'empty', status: 'empty', raw: '' });
    expect(planDateTimeFieldEntry(duration, 45, '0')).toMatchObject({ kind: 'plain', status: 'valid', value: 0, display: '0m' });
    expect(planDateTimeFieldEntry(duration, 45, '1h junk')).toMatchObject({
      kind: 'plain', status: 'invalid', error: { code: 'invalid-duration' },
    });
    expect(planDateTimeFieldEntry(clock, '08:00', '730')).toMatchObject({
      kind: 'plain', status: 'valid', value: '07:30', display: '07:30',
    });
    expect(planDateTimeFieldEntry(clock, '08:00', '19:30')).toMatchObject({ value: '19:30' });
    expect(planDateTimeFieldEntry(clock, '08:00', '7:30am')).toMatchObject({ value: '07:30' });
    expect(planDateTimeFieldEntry(date, '2028-02-28', '28/02/2028')).toMatchObject({ value: '2028-02-28' });
    expect(planDateTimeFieldEntry(date, '2028-02-28', '2027-02-29')).toMatchObject({
      status: 'invalid', error: { code: 'invalid' },
    });
    // Empty draft previews nothing; a valid literal previews only on opt-in.
    expect(dateTimeFieldPreview(planDateTimeFieldEntry(clock, '08:00', ''), clock)).toBeNull();
    expect(dateTimeFieldPreview(planDateTimeFieldEntry(clock, '08:00', '730'), clock)).toBeNull();
    expect(dateTimeFieldPreview(planDateTimeFieldEntry(clock, '08:00', '730'), clock, { showLiteralPreview: true }))
      .toEqual({ status: 'valid', text: '07:30', result: '07:30' });
  });

  it('previews explicit `=` Math without falling back and never invents a base', () => {
    const clockMath = planDateTimeFieldEntry(clock, '08:00', '=+2h 5m');
    expect(clockMath).toMatchObject({
      kind: 'math', status: 'valid', value: '10:05', left: '08:00', right: '+ 2h 5m',
    });
    expect(dateTimeFieldPreview(clockMath, clock)).toEqual({
      status: 'valid', text: '08:00 + 2h 5m → 10:05', result: '10:05',
      equation: { left: '08:00', right: '+ 2h 5m', result: '' },
    });
    // The same 125-minute adjustment on a 1h 30m duration gives 3h 35m.
    const durationMath = planDateTimeFieldEntry(duration, 90, '=+2h 5m');
    expect(durationMath).toMatchObject({ kind: 'math', status: 'valid', value: 215, display: '3h 35m' });
    expect(dateTimeFieldPreview(durationMath, duration)?.text).toBe('1h 30m + 2h 5m → 3h 35m');
    // Overnight carry is reported alongside the result.
    const carry = planDateTimeFieldEntry(clock, '23:45', '=+30m');
    expect(carry).toMatchObject({ status: 'valid', value: '00:15', dayCarry: 1 });
    expect(dateTimeFieldPreview(carry, clock)?.detail).toBe('+1 day');
    // Date arithmetic uses calendar offsets, never elapsed hours/minutes.
    expect(planDateTimeFieldEntry(date, '2028-02-28', '=+1d')).toMatchObject({ value: '2028-02-29' });
    expect(planDateTimeFieldEntry(date, '2028-01-31', '=+1mo')).toMatchObject({ value: '2028-02-29' });
    expect(planDateTimeFieldEntry(date, '2028-01-31', '=-1mo')).toMatchObject({ value: '2027-12-31' });
    expect(planDateTimeFieldEntry(date, '2028-02-28', '=+2h')).toMatchObject({
      status: 'invalid', error: { code: 'date-time-unit' },
    });
    // Incomplete (operator only / bare `=`) and rejected operators block commit.
    expect(planDateTimeFieldEntry(clock, '08:00', '=')).toMatchObject({ kind: 'math', status: 'incomplete' });
    expect(planDateTimeFieldEntry(clock, '08:00', '=+')).toMatchObject({ kind: 'math', status: 'incomplete', operator: '+' });
    expect(planDateTimeFieldEntry(clock, '08:00', '=*2')).toMatchObject({
      status: 'invalid', error: { code: 'unsupported-operator' },
    });
    expect(planDateTimeFieldEntry(duration, 90, '=/0')).toMatchObject({
      status: 'invalid', error: { code: 'zero-divisor' },
    });
    // `=` never falls back to plain parsing or a live expression.
    expect(planDateTimeFieldEntry(clock, '08:00', '=not a clock')).toMatchObject({ status: 'invalid' });
    expect(planDateTimeFieldEntry(clock, null, '=+30m')).toMatchObject({
      status: 'invalid', error: { code: 'missing-base' },
    });
    expect(planDateTimeFieldEntry(duration, null, '=*2')).toMatchObject({
      status: 'invalid', error: { code: 'missing-base' },
    });
    // Incomplete previews frame the captured base and operator.
    const pending = dateTimeFieldPreview(planDateTimeFieldEntry(clock, '08:00', '=+'), clock);
    expect(pending).toMatchObject({ status: 'incomplete', text: '08:00 + …', detail: 'Finish the adjustment.' });
  });

  it('preserves live expressions outside Math and explains fixed overrides inside it', () => {
    // Signed offsets are live host data unless the host opts into direct operators.
    const live = planDateTimeFieldEntry(clock, '08:00', '+30m');
    expect(live).toEqual({ kind: 'live', status: 'live', draft: '+30m', raw: '+30m' });
    expect(planDateTimeFieldEntry(clock, '08:00', '+30m', { directOperator: true }))
      .toMatchObject({ kind: 'math', status: 'valid', value: '08:30' });
    // A duration host may accept direct operators without compromising clocks.
    expect(planDateTimeFieldEntry(duration, 90, '+20m', { directOperator: true }))
      .toMatchObject({ kind: 'math', status: 'valid', value: 110 });
    expect(planDateTimeFieldEntry(duration, 90, '+20m'))
      .toMatchObject({ kind: 'plain', status: 'invalid' });
    // Explicit host live policy wins and keeps arbitrary domain expressions raw.
    expect(planDateTimeFieldEntry(clock, '08:00', '@day - 30m', {
      keepsLiveExpression: raw => raw.startsWith('@'),
    })).toEqual({ kind: 'live', status: 'live', draft: '@day - 30m', raw: '@day - 30m' });
    // Math on a linked base creates a fixed override with the adapter's note.
    const fixed = planDateTimeFieldEntry(clock, '08:00', '=+30m', { baseIsLinked: true });
    expect(fixed).toMatchObject({ status: 'valid', value: '08:30', fixedOverride: true });
    expect(dateTimeFieldPreview(fixed, clock)?.detail).toBe('Math on a linked time creates a fixed override.');
    expect(planDateTimeFieldEntry(clock, '08:00', '=+2h 5m')).not.toHaveProperty('fixedOverride');
  });

  it('round-trips host locale formatting and calendar-day shifts across DST', () => {
    const locale = createDateAdapter({
      order: 'dmy',
      format: value => formatDateValue(value, 'dmy'),
    });
    expect(locale.format('2028-02-29')).toBe('29/02/2028');
    const roundTrip = locale.parse(locale.format('2028-02-29'));
    expect(roundTrip).toEqual({ status: 'valid', value: '2028-02-29' });
    expect(planDateTimeFieldEntry(locale, '2028-03-25', '=+1d')).toMatchObject({
      value: '2028-03-26', display: '26/03/2028',
    });
    // Calendar days (not 24-hour ticks) cross the DST boundary correctly.
    expect(applyCalendarOffset('2028-10-29', { months: 0, days: 1 }))
      .toEqual({ status: 'valid', value: '2028-10-30' });
    // Ambiguous slash dates stay rejected without a configured order.
    const isoOnly = createDateAdapter();
    expect(planDateTimeFieldEntry(isoOnly, '2028-02-28', '28/02/2028')).toMatchObject({
      status: 'invalid', error: { code: 'ambiguous-date' },
    });
  });
});

describe('adapters and bulk plans (RM-477)', () => {
  it('exposes kind, operators, host formatter, anchor policy and custom precision', () => {
    const date = createDateAdapter({
      order: 'dmy',
      format: value => formatDateValue(value, 'dmy'),
      anchor: { fixedOverrideNote: 'Month-end offsets clamp.' },
    });
    expect(date.kind).toBe('date');
    expect(date.supportedOperators).toEqual(['+', '-']);
    expect(date.parse('28/02/2028')).toEqual({ status: 'valid', value: '2028-02-28' });
    expect(date.format('2028-02-29')).toBe('29/02/2028');
    expect(date.adjust('2028-01-31', '+', '1mo')).toEqual({ ok: true, value: '2028-02-29' });
    expect(date.anchor?.fixedOverrideNote).toBe('Month-end offsets clamp.');

    const clock = createClockAdapter({
      style: '12h',
      anchor: {
        keepsLiveExpression: raw => raw.startsWith('+') || raw.startsWith('-'),
        fixedOverrideNote: 'Math on a linked time creates a fixed override.',
      },
    });
    expect(clock.format('19:30')).toBe('7:30 PM');
    expect(clock.parse('730')).toEqual({ status: 'valid', value: '07:30' });
    expect(clock.adjust('23:45', '+', '30m')).toMatchObject({ ok: true, value: '00:15', dayCarry: 1 });
    expect(clock.adjust('08:00', '+', '2h 5m')).toMatchObject({ ok: true, value: '10:05' });
    expect(clock.anchor?.keepsLiveExpression?.('+2h 5m')).toBe(true);
    // Outside Math the host keeps the live anchor expression; adapter.parse stays strict.
    expect(clock.parse('+2h 5m')).toMatchObject({ status: 'invalid' });

    const floorHalf = createDurationAdapter({ style: 'compact', round: n => Math.floor(n) });
    expect(floorHalf.format(90)).toBe('1h30m');
    expect(floorHalf.adjust(25, '/', '2')).toEqual({ ok: true, value: 12 });
    expect(floorHalf.adjust(60, '*', '1.25')).toEqual({ ok: true, value: 75 });
    expect(floorHalf.adjust(90, '/', '4')).toEqual({ ok: true, value: 22 });
    const defaultRounded = createDurationAdapter();
    expect(defaultRounded.adjust(25, '/', '2')).toEqual({ ok: true, value: 13 });
  });

  it('applies the same adapter to typing/fill, paste and bulk math per-target snapshots', () => {
    const duration = createDurationAdapter();
    const targets: DateTimeTarget<number>[] = [
      { key: 'r1:c', value: 90 },
      { key: 'r2:c', value: 0 },
      { key: 'r3:c', value: 1500 },
    ];
    const typed = planDateTimeEntry(duration, targets, '2h and 5m');
    expect(typed).toMatchObject({
      ok: true, status: 'valid', value: 125,
      targets: [
        { key: 'r1:c', value: 125 },
        { key: 'r2:c', value: 125 },
        { key: 'r3:c', value: 125 },
      ],
    });
    // Fill across a range uses the same value/result object shape.
    const filled = planDateTimeEntry(duration, targets, '0m');
    expect(filled).toMatchObject({ ok: true, status: 'valid', value: 0 });
    expect(filled.targets.every(t => t.value === 0)).toBe(true);
    // Empty is a clear, distinct from a valid zero.
    const cleared = planDateTimeEntry(duration, targets, '   ');
    expect(cleared).toMatchObject({ ok: true, status: 'empty', value: null });
    expect(cleared.targets.every(t => t.value === null)).toBe(true);
    const invalid = planDateTimeEntry(duration, targets, '1h junk');
    expect(invalid).toMatchObject({ ok: false, status: 'invalid', targets: [] });
    expect(invalid.error?.code).toBe('invalid-duration');

    // Paste runs the same parser per cell, attesting all-or-nothing errors + blank clears.
    const paste = planDateTimePaste(duration, [
      { key: 'r1:c', raw: '1h25' },
      { key: 'r2:c', raw: '30m' },
      { key: 'r3:c', raw: '' },
    ]);
    expect(paste.ok).toBe(true);
    expect(paste.cells.map(cell => `${cell.key}=${String(cell.value)}`)).toEqual([
      'r1:c=85', 'r2:c=30', 'r3:c=null',
    ]);
    expect(paste.cells[2].blank).toBe(true);
    const badPaste = planDateTimePaste(duration, [
      { key: 'r1:c', raw: '1h 30m' },
      { key: 'r2:c', raw: 'nonsense' },
    ]);
    expect(badPaste.ok).toBe(false);
    expect(badPaste.errors).toBe(1);
    expect(badPaste.cells[1]).toMatchObject({
      key: 'r2:c', value: null, blank: false,
      error: { code: 'invalid-duration' },
    });

    // Range math starts each target from its own snapshot.
    const clocks = createClockAdapter();
    const clockTargets: DateTimeTarget<string>[] = [
      { key: 'a', value: '08:00' },
      { key: 'b', value: '23:45' },
    ];
    const clockMath = planDateTimeMath(clocks, clockTargets, '+2h 5m');
    expect(clockMath.ok).toBe(true);
    expect(clockMath.updates).toEqual({ a: '10:05', b: '01:50' });
    expect(clockMath.targets.map(t => `${t.key}:${t.value}:${t.dayCarry ?? 0}`)).toEqual([
      'a:10:05:0', 'b:01:50:1',
    ]);
    const date = createDateAdapter();
    const dateMath = planDateTimeMath(date, [
      { key: 'd1', value: '2028-02-28' },
      { key: 'd2', value: '2027-02-28' },
    ], '+1d');
    expect(dateMath.updates).toEqual({ d1: '2028-02-29', d2: '2027-03-01' });
    const durationMath = planDateTimeMath(duration, [
      { key: 'm1', value: 90 },
      { key: 'm2', value: 1500 },
    ], '+2h 5m');
    expect(durationMath.updates).toEqual({ m1: 215, m2: 1625 });
    expect(durationMath.targets[0].preview?.text).toBe('1h 30m + 2h 5m → 3h 35m');
    expect(durationMath.targets[1].preview?.text).toBe('25h + 2h 5m → 27h 5m');
  });

  it('rejects incomplete/invalid targets and incompatible selections before any write', () => {
    const clock = createClockAdapter();
    const incomplete = planDateTimeMath(clock, [{ key: 'a', value: '08:00' }], '+');
    expect(incomplete).toMatchObject({ ok: false, status: 'incomplete', updates: {} });
    const invalid = planDateTimeMath(clock, [{ key: 'a', value: '08:00' }], '*2');
    expect(invalid).toMatchObject({ ok: false, status: 'invalid', updates: {} });
    expect(invalid.error?.code).toBe('unsupported-operator');
    // One failing target rejects the entire range (all-or-nothing).
    const date = createDateAdapter();
    const outOfRange = planDateTimeMath(date, [
      { key: 'ok', value: '2028-02-28' },
      { key: 'edge', value: '2100-12-31' },
    ], '+1d');
    expect(outOfRange.ok).toBe(false);
    expect(outOfRange.updates).toEqual({});
    expect(outOfRange.targets.find(t => t.key === 'ok')).toMatchObject({ value: '2028-02-29' });
    expect(outOfRange.targets.find(t => t.key === 'edge')?.error?.code).toBe('out-of-range');

    // Mixed kind selection (date + clock) rejects before any adapter runs.
    const mixed = planDateTimeMathAcrossTargets([
      { key: 'd', value: '2028-02-28', adapter: date },
      { key: 'c', value: '08:00', adapter: clock },
    ], '+1d');
    expect(mixed).toMatchObject({ ok: false, status: 'invalid', updates: {} });
    expect(mixed.error).toMatchObject({ code: 'incompatible-kind' });
    expect(mixed.targets.every(t => t.error?.code === 'incompatible-kind')).toBe(true);

    // Same-kind multi-adapter selection can still succeed with per-target formatting.
    const dmyDate = createDateAdapter({ format: value => formatDateValue(value, 'dmy') });
    const sameKind = planDateTimeMathAcrossTargets([
      { key: 'a', value: '2028-02-28', adapter: date },
      { key: 'b', value: '2027-02-28', adapter: dmyDate },
    ], '+1d');
    expect(sameKind.ok).toBe(true);
    expect(sameKind.targets.map(t => t.preview?.text)).toEqual([
      '2028-02-28 + 1d → 2028-02-29',
      '28/02/2027 + 1d → 01/03/2027',
    ]);
  });

  it('keeps host date-shift policy hooks explicit (skip non-shoot days example)', () => {
    const shifts: string[] = [];
    const date = createDateAdapter({
      shift: (value, offset) => {
        // Host policy: skip a fixed non-shoot day explicitly; never inferred from +1d.
        shifts.push(`${value}${offset.days >= 0 ? '+' : ''}${offset.days}`);
        return applyCalendarOffset(value, { months: offset.months, days: offset.days });
      },
    });
    const result = planDateTimeMath(date, [{ key: 'a', value: '2028-02-28' }], '+1d');
    expect(result.ok).toBe(true);
    expect(result.updates).toEqual({ a: '2028-02-29' });
    expect(shifts).toEqual(['2028-02-28+1']);
  });
});
