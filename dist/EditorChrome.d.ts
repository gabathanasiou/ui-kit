import React from 'react';
/** Proportional coarse sizes for the editor-chrome toolbar — derived from the
 *  canonical coarse tokens (inline sizes; Tailwind can't JIT runtime classes).
 *  Always returns the sizes (fine devices get the desktop values) so consumers
 *  spread them on their toggle/btn/input elements.
 *
 *  The exported `TB_*` class constants carry structure/colour + the shared
 *  `.ui-tb-*` semantic sizing classes (tokens.css, driven by the published
 *  `--ui-toolbar-*` custom properties — knob-aware, scale 0 = desktop) so
 *  external callers get proportional sizing without inline styles. Consumers
 *  that also spread these inline styles get live `coarseScale` reactivity —
 *  inline geometry wins over the class defaults. */
export declare function useToolbarChrome(): {
    toggle: {
        width: number;
        height: number;
    };
    control: {
        height: number;
        padding: string;
        fontSize: number;
        gap: number;
    };
    input: {
        gap: number;
        lineHeight?: string | undefined;
        height: number;
        padding: string;
        fontSize: string;
    };
};
export declare const TB_ROW_LABEL = "ui-tb-row-label font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0";
export declare const TB_BTN = "ui-tb-btn font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center transition-colors";
export declare const TB_BTN_ICON = "ui-tb-btn-icon font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center transition-colors";
export declare const TB_DANGER = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]";
export declare const TB_TOGGLE = "ui-tb-toggle rounded border flex items-center justify-center disabled:opacity-25 transition-colors";
export declare const TB_TOGGLE_ON = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]";
export declare const TB_TOGGLE_OFF = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]";
export declare const TB_INPUT = "ui-tb-input h-7 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30";
export declare const TB_NUM = "ui-tb-num bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50";
export declare const TB_DIVIDER = "ui-tb-divider w-px bg-[var(--ui-sep)]";
export declare const TB_SEG = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]";
/** Dropdown trigger look shared by every picker — structure/colour + shared
 *  `.ui-tb-picker` sizing; `useToolbarChrome` supplies live geometry inline. */
export declare const TB_PICKER = "ui-tb-picker rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1";
export declare const ToolButton: React.FC<{
    onClick: () => void;
    disabled?: boolean;
    title: string;
    className?: string;
    children: React.ReactNode;
}>;
export interface SegOption {
    v: string;
    l: string;
    title?: string;
    /** Segment icon (rendered before the label; label may be '' for an
     *  icon-only segment — `title` then carries the accessible name). */
    icon?: React.ReactNode;
    /** Explicit accessible name (overrides the label/title fallback) — for
     *  icon-only segments whose spoken name differs from their tooltip. */
    ariaLabel?: string;
    /** data-* attributes for tests/agents (e.g.
     *  `{ 'data-presence-anchor': 'toolbar:calendar:strips' }`). Spread on the
     *  segment button BEFORE the kit's own attributes, so the control's
     *  behavior/styling always wins. */
    dataProps?: Record<string, string>;
}
/** Track palettes: the light/dark surfaces plus the project-chrome accents. */
export type SegTheme = 'light' | 'dark' | 'blue' | 'emerald';
/** Segmented control.
 *
 *  `chrome` (default) — the editor-chrome joined-cells look (Reports Designer).
 *  `track` — the padded-track look with a **sliding pill** (modal tab bars,
 *  toolbar view switches); `theme` picks the light-toolbar, dark-modal or
 *  colored project-chrome (`blue`/`emerald`) palette, `stretch` fills the
 *  container, `tablist` gives real tab semantics.
 *  The pill animates between segments (transform/width, ~200ms) and is skipped
 *  under `prefers-reduced-motion`. */
export declare const Seg: React.FC<{
    value: string;
    options: SegOption[];
    onChange: (v: string) => void;
    disabled?: boolean;
    active?: (v: string) => boolean;
    /** Fill the container with equal-width segments (labels centered) — the
     *  docked inspector column wants the control to span the full row. */
    stretch?: boolean;
    /** Ride a plain toolbar row (24px on fine pointers) instead of the editor
     *  chrome's 28px control height. Scales with the canonical coarse tokens
     *  (both variants taper into the coarse track size at full scale). */
    dense?: boolean;
    variant?: 'chrome' | 'track';
    /** Track palette. Ignored by `chrome`: `blue`/`emerald` are the colored
     *  project-chrome accents for light toolbars (Drive / shared projects). */
    theme?: SegTheme;
    /** Tab semantics: role=tablist/tab + aria-selected (segments switch
     *  panels). Default is a button group with aria-pressed. */
    tablist?: boolean;
    /** Track variant: icon-first collapsing labels (the tab face, roadmap 258).
     *  The label collapses to the icon and reveals on hover/focus; the SELECTED
     *  segment always shows its label. Requires an `icon` per option. */
    iconCollapse?: boolean;
    /** With `iconCollapse`: false swaps the pair (the icon collapses instead of
     *  the label). Default true. */
    iconWithLabel?: boolean;
    /** Accessible name for the container (group/tablist). */
    ariaLabel?: string;
}>;
/** Section eyebrow: uppercase label with a hairline rule. */
export declare const SectionHeader: React.FC<{
    children: React.ReactNode;
}>;
/** Labeled content row inside an editor panel (label above when `tall`). */
export declare const ContentRow: React.FC<{
    label?: string;
    children: React.ReactNode;
    tall?: boolean;
}>;
/** Editor panel header bar: leading slot (icon + label) + right-aligned
 *  trailing actions. Wraps when its surface is narrower than the actions (the
 *  docked inspector column) — the trailing cluster then drops to its own line,
 *  still right-aligned via `ml-auto`, and wraps again internally if it is
 *  still wider than the panel. */
export declare const ChromeHeader: React.FC<{
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
    className?: string;
}>;
/** Structure (move / duplicate / delete) actions for an editor panel. */
export interface StructureControlsProps {
    readOnly: boolean;
    onDuplicate: () => void;
    onRemove: () => void;
    onMove: (dir: -1 | 1) => void;
    compact?: boolean;
}
export declare const StructureControls: React.FC<StructureControlsProps>;
