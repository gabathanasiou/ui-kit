/**
 * Pure date-grid helpers for DatePicker: date-key parsing, localized
 * accessible labels and arrow-key movement across month/year boundaries.
 * All dates are constructed at local midnight from explicit Y/M/D parts to
 * avoid timezone drift.
 */
export declare const MIN_YEAR = 1900;
export declare const MAX_YEAR = 2100;
export interface DateParts {
    year: number;
    /** 0-based month (0 = January). */
    month: number;
    day: number;
}
export declare function daysInMonth(year: number, month: number): number;
export declare function formatDateKey(year: number, month: number, day: number): string;
export declare function parseDateKey(key: string): DateParts | null;
export declare function dateFromKey(key: string): Date | null;
/** Step a month, clamping at the app's supported year range. */
export declare function shiftMonth(year: number, month: number, delta: number): {
    year: number;
    month: number;
};
export declare function addDays(parts: DateParts, delta: number): DateParts | null;
export declare function addMonths(parts: DateParts, delta: number): DateParts | null;
export type DateNavKey = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown' | 'Home' | 'End' | 'PageUp' | 'PageDown';
export declare function isDateNavKey(key: string): key is DateNavKey;
/**
 * Move a focused day with the calendar key pattern: arrows step a day/week
 * (crossing month boundaries), Home/End go to the week's Sunday/Saturday,
 * PageUp/PageDown step a month (Shift = a year). Returns the original key
 * when the move leaves the supported year range.
 */
export declare function moveDateKey(key: string, navKey: DateNavKey, opts?: {
    shiftKey?: boolean;
}): string;
export declare function formatFullDate(year: number, month: number, day: number, locale?: string): string;
export declare function formatFullDateKey(key: string, locale?: string): string;
export declare function formatMonthYear(year: number, month: number, locale?: string): string;
/** Localized word for today ("today", "aujourd’hui", …) for accessible labels. */
export declare function localizedTodayLabel(locale?: string): string;
export declare function formatDayAriaLabel(year: number, month: number, day: number, opts?: {
    locale?: string;
    today?: boolean;
}): string;
