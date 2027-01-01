import * as React from "react";
import type { DataEditorRef } from "../data-editor/data-editor.js";
import type { DataEditorAllProps } from "../data-editor-all.js";

export interface RowDetailsEditorProps extends DataEditorAllProps {
    /** fork: expanding row details (RM-465). Render a full-width React detail
     *  region below an expanded row (return null/false when collapsed). The
     *  region mounts only for visible rows plus overscan and scrolls with the
     *  body (never horizontally). Pair with `getRowDetailHeight` (the measured
     *  height geometry) on the editor props. */
    renderRowDetail?: (row: number) => React.ReactNode | null | false;
    /** Stable KEY for a detail node (defaults to the row index) so React
     *  moves the same DOM node — and keeps focus inside it — when rows sort or
     *  filter. Pair with `getRowKey`; the geometry still uses row indexes. */
    getRowDetailKey?: (row: number) => string;
    /** Measured detail heights (batched once per frame, row index + px). */
    onRowDetailHeights?: (heights: ReadonlyArray<{ row: number; height: number }>) => void;
    /** Change this string when the row→detail mapping changes (sort/filter/
     *  content revision) so cached per-row measurements refresh. */
    detailLayoutRevision?: string;
    /** Px at the bottom covered by a sticky row (the trailing add row): the
     *  detail band ends there so details never render under the add row. */
    rowDetailBottomInset?: number;
}

/** DataEditor + a full-width DOM row-detail band below expanded rows. */
export declare const DataEditorWithRowDetails: React.ForwardRefExoticComponent<
    RowDetailsEditorProps & React.RefAttributes<DataEditorRef>
>;
