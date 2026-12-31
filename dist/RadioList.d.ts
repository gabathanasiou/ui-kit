import React from 'react';
/**
 * RadioList — single-select sibling of Checklist: the same bordered word-list
 * with radio circles instead of square boxes. Picking a row selects it and
 * deselects the others (classic radio semantics — no select-all).
 *
 * Each row is a visually-hidden native `<input type="radio">` inside its
 * label, sharing one group name: the accessibility tree announces the checked
 * option, and native keyboard behavior gives a single tab stop plus arrow-key
 * navigation, with no custom key handler to double-fire.
 */
export interface RadioListItem {
    id: string | number;
    label: React.ReactNode;
    /** Extra node before the label (index number, colored chip…). */
    leading?: React.ReactNode;
    /** Right-aligned trailing text. */
    secondary?: React.ReactNode;
}
export interface RadioListProps {
    items: RadioListItem[];
    value: string | number | null;
    onChange: (id: string | number) => void;
    /** Section header label (10px uppercase). */
    title?: React.ReactNode;
    /** Accessible name for the group when no visible title names it. */
    'aria-label'?: string;
    /** Element id(s) naming the group (overrides title). */
    'aria-labelledby'?: string;
    emptyHint?: string;
    /** Container height cap (px) — scrolls past it. */
    maxHeight?: number;
    /** Tighter rows (px-2.5 py-1.5) for dense surfaces like the reports chrome.
     *  Fine pointers only — coarse pointers keep the canonical coarse tokens. */
    compact?: boolean;
    disabled?: boolean;
    theme?: 'dark' | 'light' | 'blue';
    className?: string;
}
export default function RadioList({ items, value, onChange, title, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, emptyHint, maxHeight, compact, disabled, theme, className, }: RadioListProps): React.JSX.Element;
