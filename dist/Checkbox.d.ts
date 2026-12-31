import React from 'react';
/**
 * Themeable checkbox: a visually-hidden native input (a11y, focus, form
 * semantics) driving a CSS-variable-styled indicator with an optional label.
 *
 * Variants:
 *  - `pill` (default) — button-like row: background + border + padding,
 *    rounded square outline that fills with the tone color when checked
 *    (the "Don't ask again" delete-warning look).
 *  - `plain` — flat transparent box with a border (dense lists, inside
 *    existing card rows).
 *
 * Tones (checked indicator color): `accent` (blue, default) | `danger` (red).
 * Sizes adapt through the canonical coarse tokens (`useCoarseTokens`); hover
 * styles live behind the any-hover gate in tokens.css.
 */
/** The shared checkbox indicator — the danger-confirm pill style: a rounded
 *  square that fills with the tone color + white check when checked (outline
 *  at rest). Used by `Checkbox` (`pill` variant) AND `Checklist` so every
 *  multi-select checkbox looks identical. Colorable via `tone` (accent/danger). */
export declare function CheckMark({ checked, size, tone, indeterminate }: {
    checked: boolean;
    size: number;
    tone?: 'accent' | 'danger';
    indeterminate?: boolean;
}): React.JSX.Element;
export interface CheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    label?: React.ReactNode;
    id?: string;
    className?: string;
    labelClassName?: string;
    theme?: 'dark' | 'light' | 'blue';
    variant?: 'pill' | 'plain';
    tone?: 'accent' | 'danger';
    /** Block-level: spans the full width of its container (button-row look in modals). */
    block?: boolean;
}
export default function Checkbox({ checked, onChange, disabled, label, id, className, labelClassName, theme, variant, tone, block }: CheckboxProps): React.JSX.Element;
