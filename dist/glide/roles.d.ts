/**
 * Semantic Glide cell roles + per-grid hover policy.
 *
 * ONE source of truth shared by the kit's `GlideSheet`, the painted control
 * cells and Lemon's grid adapters. A role is derived from the SAME rules the
 * edit/write paths use (`editableKeys` + grid read-only + the cell's own
 * `readonly`/`allowOverlay` flags), plus an optional explicit role carried by
 * factories (`textCell({ role })`, `kitGlyphCell`, …). Structural and action
 * cells never accept writes or fills; focus/range/fill paint in the vendored
 * fork reads the `glideRole` field stamped by `withGlideCellRole`.
 */
/** Semantic role of one painted cell. */
export type GlideCellRole = 'editable' | 'calculated' | 'read-only' | 'structural' | 'action';
export declare const GLIDE_CELL_ROLES: readonly GlideCellRole[];
/** Per-grid hover policy. `none` removes decorative hover paint only — focus,
 *  click/activation, tooltips and touch all keep working. */
export declare const GLIDE_HOVER_MODES: readonly ["none", "cell", "row"];
export type GlideHoverMode = (typeof GLIDE_HOVER_MODES)[number];
/** The explicit default every surface uses when `hoverMode` is omitted.
 *  Roadmap 416: cell hover is the default; `row` and `none` are opt-ins. */
export declare const DEFAULT_GLIDE_HOVER_MODE: GlideHoverMode;
/** Accept only a known hover policy; anything else falls back to the default. */
export declare function normalizeGlideHoverMode(mode: GlideHoverMode | undefined | null): GlideHoverMode;
/** True when hover should paint a decoration under this policy. */
export declare function glideHoverIsActive(mode: GlideHoverMode | undefined | null): boolean;
/** True when `col/row` is the hovered target under the grid's policy.
 *  `hovered` is the cell currently under the pointer in data coordinates. */
export declare function isGlideCellHovered(mode: GlideHoverMode | undefined | null, hovered: readonly [number, number] | null | undefined, col: number, row: number): boolean;
/** Load-bearing shape the role resolver reads from a cell. */
export interface GlideRoleCarrier {
    glideRole?: GlideCellRole;
    readonly?: boolean;
    allowOverlay?: boolean;
    /** Roadmap 463: `false` makes the cell inert (display only, never an active
     *  stop). Independent of role/renderer; default true. */
    selectable?: boolean;
}
/** Roadmap 463: a cell is selectable unless it opts out with `selectable:false`. */
export declare function isGlideCellSelectable(cell: {
    selectable?: boolean;
} | null | undefined): boolean;
/** Stamp the opt-in inert contract (`selectable:false`) on a cell object. */
export declare function withGlideCellSelectable<T extends object>(cell: T, selectable: boolean): T & {
    selectable?: boolean;
};
export interface GlideCellRoleContext {
    /** The column is in the host's writable set (the `editableKeys` rule). */
    columnEditable: boolean;
    /** The viewer/version is locked — every editable cell becomes read-only. */
    gridReadOnly?: boolean;
}
/**
 * Derive the semantic role. Explicit non-editable roles ALWAYS win before any
 * writable check (a formula/override/read-only cell in an editable column
 * must stay read-only even when the column/grid is writable, and explicit
 * structural/action/calculated cells keep their role in a locked view too).
 * Only an explicit `editable` or an unstamped cell defers to the shared
 * column + grid-readonly + cell-readonly rules. Glide's editability rule is
 * `columnEditable` + not `readonly`; the cell's overlay flag is independent
 * (boolean checkboxes, type-to-edit, glyphs).
 */
export declare function resolveGlideCellRole(cell: GlideRoleCarrier | null | undefined, ctx: GlideCellRoleContext): GlideCellRole;
/** True when the cell accepts a direct edit/paste/fill under the shared rules. */
export declare function isGlideCellEditable(cell: GlideRoleCarrier | null | undefined, ctx: GlideCellRoleContext): boolean;
export declare function glideRoleAcceptsWrites(role: GlideCellRole): boolean;
/** Action controls do not get a persistent data-selection rectangle. */
export declare function glideRoleShowsDataFocus(role: GlideCellRole): boolean;
/** Only editable cells expose a fill handle. */
export declare function glideRoleAllowsFill(role: GlideCellRole): boolean;
/** Human-readable role for accessible descriptions (hidden ARIA mirror). */
export declare function glideRoleDescription(role: GlideCellRole | undefined | null): string | undefined;
/** Stamp the semantic role on a cell (the fork paints from this field). */
export declare function withGlideCellRole<T extends object>(cell: T, role: GlideCellRole): T & {
    glideRole: GlideCellRole;
};
/** Return the stamped role of a cell, if any. */
export declare function glideCellRoleOf(cell: unknown): GlideCellRole | undefined;
/** Pass the grid's hover policy through the canvas theme (read by the fork to
 *  suppress renderer/header hover when `none`). */
export declare function withGlideHoverMode<T extends object>(theme: T, hoverMode: GlideHoverMode | undefined | null): T & {
    glideHoverMode: GlideHoverMode;
};
