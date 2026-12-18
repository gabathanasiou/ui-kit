import React from 'react';
import { type GhostValue } from './ghostValues';
export interface GhostValueTextProps<T = unknown> {
    ghost: GhostValue<T>;
    /** Host formatter for the effective value at rest (default `String(value)`). */
    format?: (value: T) => string;
    /** Host reset handler; omit or set `ghost.canReset=false` to hide reset. */
    onReset?: (ghost: GhostValue<T>) => void;
    /** Override the reset action's accessible label. */
    resetLabel?: string;
    /** Optional node shown beside relative overrides (default `±`; false hides). */
    expressionIndicator?: React.ReactNode | false;
    /** Override accessible name of the value trigger (default: visible text). */
    ariaLabel?: string;
    testId?: string;
    className?: string;
}
/**
 * Presentational ghost value. Real effective value at rest; computed/
 * inherited/default values use legible muted text, explicit/relative values
 * use normal text, relative overrides get an optional expression indicator,
 * and the source explanation is exposed on hover AND keyboard focus through
 * the kit Tooltip (plus title fallback). Reset is an explicit host action —
 * never a generic Delete handler.
 */
export declare function GhostValueText<T = unknown>({ ghost, format, onReset, resetLabel, expressionIndicator, ariaLabel, testId, className, }: GhostValueTextProps<T>): React.JSX.Element;
