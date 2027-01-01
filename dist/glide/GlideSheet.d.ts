import React from 'react';
import { type CellActivatedEventArgs, type CellClickedEventArgs, type CustomRenderer, type GridCell, type Item, type PickerInputMode, type TableOutline, type Theme } from '@glideapps/glide-data-grid';
import { type GlideCellAnnotation } from './annotations';
import { type GlideColumnEditor } from './editors';
import type { GlideSheetColumn, GlideSheetEdit } from './types';
import { type GlideHeightMode } from './verticalMetrics';
import { type GlideHoverMode } from './roles';
/**
 * GlideSheet — a compact, self-sizing spreadsheet grid for a page card.
 *
 * Glide renders cells on a canvas; this wrapper owns the generic spreadsheet
 * mechanics so a host only supplies data + cell rendering:
 *
 *  - columns auto-fit the card (no horizontal scroll) and the grid is exactly
 *    as tall as its rows (no vertical scroll / wheel trapping);
 *  - per-cell read-only is the CELL's own `readonly` flag — the host mixes
 *    locked and editable cells freely;
 *  - interactive controls are PAINTED control cells (`controlCells.tsx`:
 *    picker chevron + glyph buttons) or kit panels opened from the overlay
 *    editor; expandable row details mount in the fork's separate detail band
 *    below their rows (never over a cell);
 *  - selection, fill-down, copy/cut/paste/clear each commit ONCE through
 *    `onCommit`, so the host stores one undo entry per operation;
 *  - editable cells get the light-blue "type here" wash (deepening on the
 *    hovered row), read-only cells stay plain with a neutral hover.
 *
 * Not supported by the canvas model: real DOM controls sitting in a cell,
 * per-cell tab order, and native text selection. Open an overlay editor for
 * anything interactive.
 */
/** The numbered gutter at the grid's left edge (Glide's `rowMarkers`).
 *  `clickable-number` selects the row when the number is clicked. */
export interface GlideRowMarkers {
    kind: 'number' | 'clickable-number' | 'both';
    width?: number;
    startIndex?: number;
}
/** Imperative surface for host controls (e.g. a DOM dropdown button that must
 *  behave exactly like double-clicking the cell). */
export interface GlideSheetApi {
    /** Opens the cell's overlay editor (the double-click path). */
    openCellEditor: (row: number, colKey: string) => void;
    /** The cell's rect in VIEWPORT coordinates (agents/specs clicking a painted
     *  lane, anchored pop-outs). Undefined when the column/cell is not visible. */
    getCellBounds: (row: number, colKey: string) => {
        x: number;
        y: number;
        width: number;
        height: number;
    } | undefined;
    /** Moves the grid selection to one cell (a row action that removes its row
     *  points the selection at the row above). Focuses the canvas. */
    selectCell: (row: number, colKey: string) => void;
    /** Drops the selection (the grid keeps focus). */
    clearSelection: () => void;
    /** Opens the read-only peek overlay for a cell (explicit touch / menu / host action). */
    openPeek: (row: number, colKey: string) => void;
    /** Closes the peek overlay and returns focus to the grid. */
    closePeek: () => void;
}
export interface GlideSheetProps {
    columns: GlideSheetColumn[];
    /** Flat row objects keyed by column key. */
    rows: Record<string, string>[];
    getCellContent: (col: GlideSheetColumn, row: Record<string, string>, rowIndex: number) => GridCell;
    /** Applies a whole operation's edits — one call per edit, paste, fill or clear. */
    onCommit: (edits: GlideSheetEdit[]) => void;
    /** Column keys that accept writes. */
    editableKeys: ReadonlySet<string>;
    readOnly?: boolean;
    emptyLabel?: string;
    /** Base row/header heights before vertical spacing (see `heightScale` /
     *  `baseFontSize`). */
    baseRowHeight?: number;
    baseHeaderHeight?: number;
    fontSize?: number;
    /** Opt-in font-tracked vertical spacing: row/header heights scale by
     *  `fontSize / baseFontSize` (rounded to px). Omit to keep base heights. */
    baseFontSize?: number;
    /** Explicit vertical density multiplier for `baseRowHeight` /
     *  `baseHeaderHeight` (e.g. 0.9 tighter, 1.15 roomier). Wins over
     *  `baseFontSize`. */
    heightScale?: number;
    /** Wrap header titles into their column instead of Glide's single line. */
    wrapHeaders?: boolean;
    /** DOM data attribute for tests/scoping. */
    dataAttr?: string;
    className?: string;
    /** Inline dropdown editors per column key. */
    editors?: Record<string, GlideColumnEditor>;
    /** Per-(row, column) editor — wins over `editors`. */
    getEditor?: (row: number, colKey: string) => GlideColumnEditor | undefined | null;
    /** Extra custom cell renderers (the kit's button + badge renderers are always on). */
    customRenderers?: readonly CustomRenderer<any>[];
    /** Raw cell clicks (after the internal row-action hit test) — use for custom cells. */
    onCellClick?: (cell: Item, event: CellClickedEventArgs) => void;
    /** Glide's activation hook (Enter/Space, double-click, type-to-edit). Painted
     *  control cells resolve their `onOpen`/`onActivate` here exactly once; other
     *  cells are left to Glide's own editor path. */
    onCellActivated?: (cell: Item, event: CellActivatedEventArgs) => void;
    /** Stable key for the local selection memory (a remount restores it). */
    selectionKey?: string;
    /** Merged over the kit theme (a host's one-off palette tweak). */
    themeOverrides?: Partial<Theme>;
    /** Opt-in native outer table outline drawn by the Glide canvas: one crisp
     *  edge (radius/width independent, CSS `var(--…)` colours resolved live).
     *  Omitted = the existing unframed sheet; the host needs no wrapper border. */
    tableOutline?: TableOutline;
    /** Per-row canvas theme (roadmap 328): merged over the row's DATA cells
     *  (`bgCell`, `bgCellMedium`, `textDark`, …). Return `undefined` for off /
     *  out-of-range / the trailing add row. Applied per data cell (never through
     *  Glide's native prop) so the numbered row-marker gutter stays neutral and
     *  legible; an explicit cell background beats the row theme, and the hovered
     *  cell uses `bgCellMedium` when present. */
    getRowThemeOverride?: (rowIndex: number) => Partial<Theme> | undefined;
    /** Opt-in pending draft rows (roadmap 467): return true for local draft
     *  rows. The sheet paints the shared tinted band (unless a host row theme
     *  wins) plus the inset dashed perimeter across the whole row; real rows are
     *  unchanged. Pair with the headless `createPendingDraftRows` controller and
     *  `pendingDraftTextCell` / `pendingDraftActionCell`. */
    pendingDraftRow?: (row: Record<string, string>, rowIndex: number) => boolean;
    /** Opt-in grid keyboard hook (roadmap 467): called in capture before
     *  Glide's own key handling when focus is on the grid (never for overlay
     *  editors/menus). Return true to consume the key (e.g. Enter confirms and
     *  Escape discards the selected draft row). */
    onCellKeyDown?: (cell: Item, key: string, event: React.KeyboardEvent<HTMLDivElement>) => boolean;
    /** Drag-fill handle (default true). */
    fillHandle?: boolean;
    /** Disable the host's clipboard shortcuts/paste interception (a grid inside
     *  another grid's editor, for example). */
    disableClipboard?: boolean;
    /** Optional header column-drag commit (enables dragging headers): called
     *  ONCE on drop with the source/target `GlideSheetColumn.key` (row-marker
     *  gutter excluded). Wire to `reorderColumn(fromKey, toKey)` to persist the
     *  new order; the grid repaints from the host's reordered `columns`. */
    onColumnMoved?: (fromKey: string, toKey: string) => void;
    /** Optional header column-drag guard: return false to reject a proposed drop
     *  (zone / locked / frozen boundary). Receives stable column keys. */
    onColumnProposeMove?: (fromKey: string, toKey: string) => boolean;
    /** Optional native header-edge resize hook: drag a column edge and receive
     *  the stable column key + new rendered width (host persists the width). */
    onColumnResize?: (colKey: string, width: number) => void;
    /** Optional sticky ancestor rows (RM-472): receives the top visible row
     *  index and total rows; return row indexes to pin under the column headers. */
    stickyRowAncestors?: (topRow: number, totalRows: number) => readonly number[];
    /** Optional smooth push-out lookup (RM-472): given a pinned row index, the
     *  top visible row and total rows, return the next sibling row index that
     *  pushes it up as it reaches the pinned band; null/undefined keeps it pinned. */
    stickyRowPush?: (pinnedRow: number, topRow: number, totalRows: number) => number | null | undefined;
    /** Extra scrollable space past the last row (Glide's overscrollY) — lets the
     *  final rows scroll up off the bottom edge. */
    overscrollY?: number;
    /** Receives the imperative API (open a cell editor). */
    apiRef?: React.RefObject<GlideSheetApi | null>;
    /** Fixed grid height in px — defaults to the content height. A smaller value
     *  makes the grid scroll vertically (the header stays pinned). */
    height?: number;
    /** Native vertical height mode: `content` sizes exactly to all rows;
     *  `fill` measures its flex parent and scrolls rows inside Glide with the
     *  header pinned. Explicit `height` and `visibleRows` take precedence. */
    heightMode?: GlideHeightMode;
    /** Opt-in whole-row sizing for fixed-height embedded grids: the sheet is
     *  exactly header + min(actual rows, visibleRows) full rows tall (trailing
     *  add-row included when present) and scrolls to the remaining rows. No
     *  dummy trailing rows; every real row is fully reachable by scroll and
     *  keyboard. Explicit `height` wins; omit for the existing content-height
     *  (or full workspace) behavior. */
    visibleRows?: number;
    /** Keep the declared column widths and scroll horizontally instead of fitting
     *  every column to the card. Pair with `freezeColumns`. */
    scrollable?: boolean;
    /** Leading DATA columns pinned while scrolling sideways; Glide adds the
     *  row-marker column on top. 0 = none. */
    freezeColumns?: number;
    /** Numbered row-marker gutter at the left edge. */
    rowMarkers?: GlideRowMarkers;
    /** Enables Glide's trailing add-row; clicking it calls this (the host appends
     *  one row and the trailing row follows the data). */
    onAddRow?: () => void;
    /** Hover hint on the trailing add-row. */
    addRowHint?: string;
    /** Keep the trailing add-row pinned to the bottom of the viewport (default
     *  false: it sits at the end of the scroll, like any other row). */
    addRowSticky?: boolean;
    /** Animated (smooth) scrolling on both axes — Glide's smoothScrollX/Y. */
    smoothScroll?: boolean;
    /** Drop the selection when focus leaves this sheet (another card/page
     *  control). The grid's selection is otherwise sticky on purpose. */
    deselectOnBlur?: boolean;
    /** Clear the whole selection when a primary tap/click lands outside the
     *  grid surface. `true` (default) clears on every outside gesture; `false`
     *  retains it; a predicate receives the outside pointer target and returns
     *  whether that gesture clears (e.g. retain for an inspector). While an
     *  overlay editor is open, clearing waits until the editor actually closes. */
    clearSelectionOnOutsideClick?: boolean | ((target: Element) => boolean);
    /** Emitted whenever the grid clears its selection (Escape/clear key,
     *  out-of-bounds click, outside tap/click, `api.clearSelection` or
     *  `deselectOnBlur`). */
    onSelectionCleared?: () => void;
    /** Decorative hover policy: `none` | `cell` | `row` (default `cell`). Off
     *  removes only hover paint — focus, clicks, tooltips and touch keep working. */
    hoverMode?: GlideHoverMode;
    /** Input mode for kit select editors (default `search`): `search` keeps the
     *  searchable field (typing searches/creates); `select-only` opens the panel
     *  on the first tap with no text entry, search or new entries — existing
     *  values still select/commit/cancel and Escape + keyboard navigation work.
     *  Forwarded to Glide and custom editors as `pickerInputMode`; unrelated
     *  text editors and read-only/locked rules are unchanged. */
    pickerInputMode?: PickerInputMode;
    /** Native staggered change flash for externally/derived updated visible
     *  values (default true). Direct user edits and cells with an explicit
     *  `lastUpdated` are not double-flashed; `false` opts out. */
    flashOnChange?: boolean;
    /** Expandable row details (RM-465) and native change flash: stable key per
     *  data row. Defaults to the row index. Expansion state follows keys through
     *  sort/filter and flashes follow the same row identity. */
    getRowKey?: (row: number) => string;
    /** Host-owned set of expanded row keys (empty/undefined = no details). */
    expandedRowKeys?: ReadonlySet<string>;
    /** Detail content below an expanded row. Return the controlled region node
     *  (role="region" + id/aria-labelledby are the host's accessibility job). */
    renderRowDetail?: (row: number, key: string) => React.ReactNode;
    /** Estimated detail height (px) before ResizeObserver measures the content. */
    rowDetailEstimate?: number;
    /** Invalidate cached detail heights when detail content changes (revision). */
    rowDetailRevision?: string | number;
    /** Shared cell annotations (RM-473): notes, validation, overrides and links.
     *  Painted in a reserved trailing lane on text cells (errors first, repeated
     *  counts grouped), summarised accessibly on hover/selection/peek and never
     *  written to clipboard or data. */
    getCellAnnotations?: (row: number, colKey: string) => readonly GlideCellAnnotation[] | null | undefined;
    /** True for rows that keep full contrast in focus mode (errors, blockers). */
    isRowPriority?: (row: number) => boolean;
    /** Optional read-only cell preview (RM-473): Space-hold on a focused eligible
     *  cell, an explicit touch Preview action, the context menu, or `api.openPeek`. */
    renderPeek?: (row: number, colKey: string) => React.ReactNode | null;
    /** Accessible label for the peek overlay / touch trigger. */
    peekLabel?: (row: number, colKey: string) => string;
    /** Quiet unrelated rows around the focus row; selection, errors/priority
     *  rows and DOM/peer indicators keep full contrast. No data edits. */
    focusMode?: boolean;
    /** Row kept prominent in focus mode; defaults to the focused/selected row. */
    focusRow?: number | null;
    /** Fires when the current active cell changes (or selection clears). */
    onCurrentCellChange?: (cell: {
        row: number;
        colKey: string;
    } | null) => void;
}
export declare const GlideSheet: React.FC<GlideSheetProps>;
export default GlideSheet;
