/** Shared shapes for the kit's Glide grid primitives. */
import type { GlideCellRole } from './roles';
export interface GlideSheetColumn {
    /** Row key this column reads/writes. The synthetic `actions` key is reserved. */
    key: string;
    label: string;
    /** Preferred width — scaled to fit the card by `GlideSheet`. */
    width: number;
    align?: 'left' | 'center' | 'right';
    /** Per-column cell for Glide's trailing add-row: put the hint on a readable
     *  column instead of the (often narrow) first actions lane. */
    trailingRowOptions?: {
        hint?: string;
    };
    /** Semantic column role hint — a `calculated` column paints the header `ƒ`
     *  cue and exposes an accessible description. Per-cell roles are still
     *  derived from the shared editability rules. */
    role?: GlideCellRole;
}
/** One cell write produced by an edit, paste, fill or clear. */
export interface GlideSheetEdit {
    row: number;
    colKey: string;
    value: string;
}
/** A rectangle in grid (row/column) coordinates. */
export interface GlideRange {
    x: number;
    y: number;
    width: number;
    height: number;
}
/** Minimal column shape the pure planners need. */
export interface GlideColumnLike {
    key: string;
}
