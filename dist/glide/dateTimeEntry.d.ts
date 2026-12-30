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
export type DateTimeKind = 'date' | 'clock' | 'duration';
export type DateTimeOperator = '+' | '-' | '*' | '/';
export type ClockDisplayStyle = '12h' | '24h';
export type DurationDisplayStyle = 'h-m' | 'compact' | 'elapsed';
export type DateDisplayStyle = 'iso' | 'dmy' | 'mdy';
export type DateTimeErrorCode = 'invalid' | 'ambiguous-date' | 'out-of-range' | 'invalid-clock' | 'invalid-duration' | 'invalid-scalar' | 'negative-duration' | 'date-time-unit' | 'unsupported-operator' | 'unsupported-operand' | 'zero-divisor' | 'incompatible-kind' | 'missing-base';
export interface DateTimeError {
    code: DateTimeErrorCode;
    message: string;
}
export type DateTimeParseOutcome<T> = {
    status: 'empty';
} | {
    status: 'valid';
    value: T;
} | {
    status: 'invalid';
    code: DateTimeErrorCode;
    message: string;
};
export type DateTimeAdjustOutcome<T> = {
    ok: true;
    value: T;
    dayCarry?: number;
    note?: string;
} | {
    ok: false;
    code: DateTimeErrorCode;
    message: string;
};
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
export declare const DATE_TIME_SUPPORTED_OPERATORS: Record<DateTimeKind, readonly DateTimeOperator[]>;
export interface DateParseOptions {
    /** Explicit numeric date order: `dmy` (`28/02/2028`), `mdy` (`02/28/2028`)
     *  or `ymd` (`2028/02/28`, also dot-separated). ISO `YYYY-MM-DD` is always
     *  accepted. Without an order ambiguous local dates are rejected. */
    order?: 'dmy' | 'mdy' | 'ymd';
}
/** Strict date-key parser: ISO or one explicitly configured local order. */
export declare function parseDateInput(raw: string, options?: DateParseOptions): DateTimeParseOutcome<string>;
/** Format an ISO date key in a display style (never used to recover storage). */
export declare function formatDateValue(dateKey: string, style?: DateDisplayStyle): string;
export interface CalendarOffset {
    months: number;
    days: number;
}
/**
 * Parse a calendar offset operand: `1d`, `2w`, `1mo`, `1y`, optionally combined
 * like `1mo 2d`. `m` stays minutes and is rejected here as a time unit.
 */
export declare function parseCalendarOffset(raw: string): DateTimeParseOutcome<CalendarOffset>;
/** Apply a calendar offset (months first with month-end clamp, then days). */
export declare function applyCalendarOffset(dateKey: string, offset: CalendarOffset): DateTimeParseOutcome<string>;
/** Normalize strict clock entry (`7:30`, `730`, `7:30am`, `19:30`, …). */
export declare function parseClockInput(raw: string): DateTimeParseOutcome<string>;
/** Minutes since midnight for a normalized `HH:MM` clock, or null. */
export declare function clockMinutes(time: string): number | null;
/** Render a normalized clock in the host's 12/24-hour style. */
export declare function formatClockTime(time: string, style?: ClockDisplayStyle): string;
export interface ClockShiftResult {
    /** Normalized clock time after the adjustment. */
    time: string;
    /** Whole days crossed: +1 for 23:45 + 30m, −1 for 00:15 − 30m. */
    dayCarry: number;
    /** Signed minutes since midnight of the base day (may exceed 0–1439). */
    totalMinutes: number;
}
/** Add/subtract elapsed minutes on a clock, returning the day carry separately. */
export declare function addClockMinutes(time: string, deltaMinutes: number): ClockShiftResult | null;
export interface DurationParseOptions {
    /** Accept elapsed colon notation (`1:30` = 90 minutes) as a duration. Off by
     *  default so a clock label is never interpreted as elapsed time. */
    allowElapsedColon?: boolean;
    /** Accept a leading sign (default false — durations are non-negative). */
    allowNegative?: boolean;
}
/** Strict full-string duration parser (hours `h`, minutes `m`, optional `and`). */
export declare function parseDurationInput(raw: string, options?: DurationParseOptions): DateTimeParseOutcome<number>;
export interface DurationFormatOptions {
    /** `h-m` → `1h 30m` (default); `compact` → `1h30m`; `elapsed` → `1:30`. */
    style?: DurationDisplayStyle;
}
/** Render elapsed minutes for display; display choice never changes storage. */
export declare function formatDurationValue(minutes: number, options?: DurationFormatOptions): string;
export type TypedMathInputState = {
    status: 'empty';
} | {
    status: 'incomplete';
    operator: DateTimeOperator;
} | {
    status: 'invalid';
    code: DateTimeErrorCode;
    message: string;
    operator?: DateTimeOperator;
} | {
    status: 'ready';
    operator: DateTimeOperator;
    operand: string;
};
/** Split `=+2h 5m`'s post-`=` text into operator + operand. */
export declare function parseTypedMathInput(rawAfterEquals: string): TypedMathInputState;
export declare function formatDateTimeOperator(operator: DateTimeOperator): string;
export interface TypedMathDisplay {
    left: string;
    operator: DateTimeOperator;
    right: string;
    result: string;
    /** `08:00 + 2h 5m → 10:05` (operator glyph ×/÷ for multiply/divide). */
    text: string;
}
export type TypedMathPreview<T = unknown> = {
    status: 'empty';
} | {
    status: 'incomplete';
    operator: DateTimeOperator;
} | {
    status: 'invalid';
    code: DateTimeErrorCode;
    message: string;
    operator?: DateTimeOperator;
} | {
    status: 'valid';
    operator: DateTimeOperator;
    operandRaw: string;
    value: T;
    dayCarry?: number;
    display: TypedMathDisplay;
};
/** Preview one target's typed math and build the `left op right → result` text. */
export declare function previewTypedMath<T>(adapter: DateTimeAdapter<T>, baseValue: T, rawAfterEquals: string): TypedMathPreview<T>;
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
export declare function createDateAdapter(options?: DateAdapterOptions): DateTimeAdapter<string>;
export interface ClockAdapterOptions {
    /** Display style only (storage stays 24h `HH:MM`). */
    style?: ClockDisplayStyle;
    format?: (value: string) => string;
    parse?: (raw: string) => DateTimeParseOutcome<string>;
    adjust?: (base: string, operator: DateTimeOperator, operandRaw: string) => DateTimeAdjustOutcome<string>;
    anchor?: DateTimeAnchorPolicy<string>;
}
export declare function createClockAdapter(options?: ClockAdapterOptions): DateTimeAdapter<string>;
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
export declare function createDurationAdapter(options?: DurationAdapterOptions): DateTimeAdapter<number>;
export interface DateTimeEntryPlan<T> {
    ok: boolean;
    status: 'valid' | 'empty' | 'invalid';
    raw: string;
    /** Parsed value shared by every target; null when empty clears. */
    value: T | null;
    error?: DateTimeError;
    targets: readonly {
        key: string;
        value: T | null;
    }[];
}
/** Typing / fill / bulk-set path: one adapter parse applied to every target. */
export declare function planDateTimeEntry<T>(adapter: DateTimeAdapter<T>, targets: readonly DateTimeTarget<T>[], raw: string, options?: {
    emptyMeansClear?: boolean;
}): DateTimeEntryPlan<T>;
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
export declare function planDateTimePaste<T>(adapter: DateTimeAdapter<T>, cells: readonly {
    key: string;
    raw: string;
}[]): DateTimePastePlan<T>;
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
/** Range typed math for one adapter: each target starts from its own snapshot. */
export declare function planDateTimeMath<T>(adapter: DateTimeAdapter<T>, targets: readonly DateTimeTarget<T>[], rawAfterEquals: string): DateTimeMathPlan<T>;
/**
 * Range typed math across column adapters: rejects incompatible kinds (e.g.
 * date + clock in one selection) before running any adjustment or write.
 */
export declare function planDateTimeMathAcrossTargets(targets: readonly {
    key: string;
    value: unknown;
    adapter: DateTimeAdapter<unknown>;
}[], rawAfterEquals: string): DateTimeMathPlan<unknown>;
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
/** One draft against one adapter + captured base snapshot: the shared path for
 *  standalone fields (typing, preview, commit) and Glide cells. Typed Math is
 *  explicit (`=` or host-opted direct operator) and never falls back to plain
 *  parsing, a live expression or a stored formula; a live expression outside
 *  Math stays raw; invalid plain input stays an error distinct from empty. */
export declare function planDateTimeFieldEntry<T>(adapter: DateTimeAdapter<T>, baseValue: T | null | undefined, raw: string, options?: DateTimeFieldPlanOptions): DateTimeFieldPlan<T>;
export interface DateTimeFieldPreview {
    status: 'valid' | 'incomplete' | 'invalid';
    /** One-line accessible text (`08:00 + 2h 5m → 10:05`). */
    text: string;
    /** Result display (right-hand side of the equation or the literal). */
    result?: string;
    /** Equation parts for the shared FormulaPreview renderer. */
    equation?: {
        left: string;
        right: string;
        result: string;
    };
    detail?: string;
    error?: string;
}
/** Shared preview model for a field plan. Valid Math always previews the
 *  equation; a valid plain entry previews only when the host opts in (so plain
 *  typing stays calm); invalid drafts always preview their message. */
export declare function dateTimeFieldPreview<T>(plan: DateTimeFieldPlan<T>, adapter: DateTimeAdapter<T>, options?: {
    showLiteralPreview?: boolean;
    /** Display of the captured base for incomplete Math previews. */
    baseLabel?: string;
}): DateTimeFieldPreview | null;
