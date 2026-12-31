import React from 'react';
import { type CustomCell, type CustomRenderer, type Item } from '@glideapps/glide-data-grid';
import type { GlideCellRole } from './roles';
import type { GlideCellActionFocus } from './actionFocus';
import { type ActionFieldPlacement, type ControlLane } from './controlGeometry';
/**
 * Canvas-native CONTROL cells — affordances painted, hit-tested and focused
 * exactly like the cell itself (no `domCells`, no DOM box).
 *
 *  - `kitPickerCell` — a value with a 24px chevron lane. The lane opens the
 *    SAME overlay `PickerField` a double-click does; the body only selects.
 *  - `kitGlyphCell` — a trash/plus/chevron/check button. Lane-only hover, a
 *    ~90ms painted press flash, `pointer` over the lane.
 *  - `kitGlyphGroupCell` — 2+ glyph buttons inside ONE cell (split lanes), so
 *    row actions do not need a column each.
 *
 * The hover fill is the WHOLE target rectangle (never an inset pill) and its
 * colour is configurable (`hoverBg`, painted as given — pass a translucent
 * tint); the default is the tone's wash. Glide gives custom renderers the
 * pointer position (`needsHoverPosition` → `hoverX/hoverY`), the click with
 * cell-local coordinates (`onClick`), and a per-frame repaint request
 * (`requestAnimationFrame`). The grid keeps owning selection, keyboard
 * navigation, copy/paste and the focus rectangle.
 *
 * The picker's editor is the column's existing `select` editor
 * (`createGlideCellEditor` → `PickerField`); pair a picker column with an
 * `editors`/`getEditor` entry. Glyph cells are read-only and fire through the
 * host's `onCellActivated` (Enter/Space → the FIRST button) or their click.
 */
export interface KitPickerCellData {
    kind: 'kit-picker';
    /** Painted value (what the cell shows). */
    value: string;
    /** Accessible name / ARIA mirror. Also the press-flash key — keep it unique
     *  per row ("Cast for scene 3"). */
    label?: string;
    /** Painted when `value` is empty. */
    placeholder?: string;
    /** What the overlay PickerField seeds with when it differs from the painted
     *  value (an id-keyed picker whose cell shows a name). */
    seedValue?: string;
    /** Chevron-lane hover fill (painted as given; use a translucent tint). */
    hoverBg?: string;
    /** Single click on the chevron lane (the host opens the overlay editor). */
    onOpen?: () => void;
    /** Roadmap 463: opt-in inert cell. */
    selectable?: boolean;
}
export type KitPickerCell = CustomCell<KitPickerCellData>;
export declare function kitPickerCell(data: Omit<KitPickerCellData, 'kind'> & {
    align?: 'left' | 'center' | 'right';
}): KitPickerCell;
export declare const KIT_GLYPH_ICONS: readonly ["trash", "plus", "chevron", "check", "x", "info", "lock", "unlock"];
export type KitGlyphIcon = (typeof KIT_GLYPH_ICONS)[number];
export type KitGlyphTone = 'neutral' | 'danger' | 'accent';
export interface KitGlyphButton {
    icon: KitGlyphIcon;
    /** Accessible name; unique per row (the press-flash key). */
    label: string;
    tone?: KitGlyphTone;
    /** Hover fill for this button's rectangle, painted as given. Pass a
     *  translucent tint (`rgba(…)`); the default is the tone's wash. */
    hoverBg?: string;
    onActivate?: () => void;
}
export interface KitGlyphCellData extends KitGlyphButton {
    kind: 'kit-glyph';
    /** Target strip: `'full'` (default — the whole cell is the button) or a
     *  pixel width at the cell's right edge (a chevron inside a field cell). */
    lane?: ControlLane;
    /** Roadmap 463: opt-in inert cell (disables the painted control). */
    selectable?: boolean;
    /** Host-stamped keyboard focus state (transient render data; see
     *  `withGlideActionFocus`). */
    actionFocus?: GlideCellActionFocus;
}
export type KitGlyphCell = CustomCell<KitGlyphCellData>;
export declare function kitGlyphCell(data: Omit<KitGlyphCellData, 'kind'>): KitGlyphCell;
export interface KitGlyphGroupCellData {
    kind: 'kit-glyph-group';
    /** Left-to-right buttons; the FIRST is the primary (Enter/Space fires the
     *  active one — primary until Left/Right moves focus inside the cell). */
    buttons: KitGlyphButton[];
    lane?: ControlLane;
    /** Roadmap 463: opt-in inert cell (disables every painted button). */
    selectable?: boolean;
    /** Host-stamped keyboard focus state (transient render data; see
     *  `withGlideActionFocus`). */
    actionFocus?: GlideCellActionFocus;
}
export type KitGlyphGroupCell = CustomCell<KitGlyphGroupCellData>;
/** 2+ glyph buttons in one cell, split into equal lanes — one row-action
 *  column instead of one column per button. */
export declare function kitGlyphGroupCell(data: {
    buttons: KitGlyphButton[];
    lane?: ControlLane;
    selectable?: boolean;
}): KitGlyphGroupCell;
export interface KitActionFieldCellData {
    kind: 'kit-action-field';
    /** Stored value (edited/copied; never includes the action lane). */
    value: string;
    /** Painted text when it differs from the stored value. */
    displayValue?: string;
    placeholder?: string;
    /** The ONE trailing action (info/details, …); absent = plain text cell. */
    action?: KitGlyphButton;
    /** Lane width (default `ACTION_LANE`). */
    lane?: ControlLane;
    /** Lane placement: `trailing` (right edge, editable rows) or `after-text`
     *  (immediately after the label — structural heading spans). Defaults to
     *  `after-text` for `role: 'structural'`, otherwise `trailing`. */
    actionPlacement?: ActionFieldPlacement;
}
export type KitActionFieldCell = CustomCell<KitActionFieldCellData>;
export interface KitActionFieldCellOptions {
    value: string;
    displayValue?: string;
    placeholder?: string;
    align?: 'left' | 'center' | 'right';
    readonly?: boolean;
    allowOverlay?: boolean;
    /** Explicit semantic role (structural band heading, calculated, …). */
    role?: GlideCellRole;
    span?: readonly [number, number];
    cursor?: React.CSSProperties['cursor'];
    themeOverride?: {
        bgCell?: string;
        bgCellMedium?: string;
        textDark?: string;
        textMedium?: string;
        textLight?: string;
    };
    action?: KitGlyphButton;
    lane?: ControlLane;
    /** Override the default placement (`after-text` for structural headings,
     *  `trailing` otherwise). */
    actionPlacement?: ActionFieldPlacement;
    /** Roadmap 463: opt-in inert cell (display only, disables action/edit). */
    selectable?: boolean;
}
/**
 * A text/value cell with ONE painted action glyph in a trailing lane (the
 * info/details pattern — roadmap 416). The lane is a hover hit-test, never a
 * second column and never clipboard data: `copyData`/`value` hold only the
 * text. The glyph is ALWAYS painted (quiet at rest, emphasised on hover /
 * selection) so the action stays discoverable on touch and never vanishes
 * under keyboard focus or span repaint. An editable host pairs this custom
 * cell with its text editor (typing/double-click/Enter keep editing the text).
 */
export declare function kitActionFieldCell(opts: KitActionFieldCellOptions): KitActionFieldCell;
export declare function isKitActionFieldCell(cell: unknown): cell is KitActionFieldCell;
/** Wrap an action-field cell's action so the host can select its cell before
 *  opening the details modal (the shared "select then act" contract). */
export declare function wrapActionFieldActivation<T extends KitActionFieldCell>(cell: T, beforeActivate: () => void): T;
/** Wrap every glyph-group button so the host can sync its active action (and
 *  select its cell) BEFORE the segment's own `onActivate` runs. The pointer
 *  click still activates exactly once; hover never calls it. */
export declare function wrapGlyphGroupActivation<T extends KitGlyphGroupCell>(cell: T, beforeActivate: (index: number, button: KitGlyphButton) => void): T;
/** The edited text of an action-field cell (for grid-host commit extraction). */
export declare function actionFieldCellText(cell: unknown): string | undefined;
/** A cleared action-field cell (Delete/Backspace): empty value/display/copy,
 *  keeping the action payload, lane and placement intact. */
export declare function clearActionFieldCell<T extends KitActionFieldCell>(cell: T): T;
export declare function isKitPickerCell(cell: unknown): cell is KitPickerCell;
export declare function isKitGlyphCell(cell: unknown): cell is KitGlyphCell;
export declare function isKitGlyphGroupCell(cell: unknown): cell is KitGlyphGroupCell;
/** True for any painted control cell (the host schedules its press repaint). */
export declare function isControlCell(cell: unknown): boolean;
/** Start the ~90ms press flash for a control cell (the keyboard activation
 *  path; pointer clicks record it inside the renderer's `onClick`). */
export declare function pressControlCell(cell: Item, label?: string): void;
/** The control renderers `GlideSheet` registers by default. */
export declare const controlCellRenderers: readonly CustomRenderer<any>[];
