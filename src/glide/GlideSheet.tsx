import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import DataEditor, {
  CompactSelection,
  GridCellKind,
  type CellActivatedEventArgs,
  type CellClickedEventArgs,
  type CustomRenderer,
  type DataEditorRef,
  type EditableGridCell,
  type GridCell,
  type GridColumn,
  type GridSelection,
  type Item,
  type PickerInputMode,
  type TableOutline,
  type Theme,
} from '@glideapps/glide-data-grid';
import { DataEditorWithRowDetails } from '@glideapps/glide-data-grid';
import { ClipboardPaste, Copy, Eye, Scissors, Trash2 } from 'lucide-react';
import { ContextMenu, ContextMenuDivider, ContextMenuItem } from '../ContextMenu';
import { MenuDensityProvider } from '../menuDensity';
import { localOverlayPoint, useOverlayOrigin } from '../overlayGeometry';
import { useCurrentDocument } from '../popout';
import { useKitTheme } from '../ThemeScope';
import { glideCellColors } from './theme';
import { glideChromeCssVars, glideHexIsDark } from './chrome';
import { getLastPointerType, IS_TOUCH_CAPABLE } from '../device';
import { useCoarseTokens } from '../coarseTokens';
import TouchButton from '../TouchButton';
import {
  drawGlideAnnotationLane,
  GLIDE_ANNOTATION_LANE,
  summarizeGlideAnnotations,
  type GlideAnnotationSummary,
  type GlideCellAnnotation,
} from './annotations';
import { glideFocusQuietFill, isGlideFocusQuietRow, resolveGlideFocusRow } from './focus';
import { GlideAnnotationSummaryView, GlidePeekOverlay } from './GlideInteractions';
import { createGlideOverlayBridge } from './overlayBridge';
import { mountGlideEditorLayer } from './editorLayer';
import { useGlideTheme } from './theme';
import { actionGlyphCell, buildCopyText, buildCutPlan } from './cells';
import { withGlideRoleSurface } from './cellTint';
import {
  effectiveGridRange,
  expandRangeFill,
  parseClipboardGrid,
  planGridClear,
  planGridPaste,
  resolveColumnMoveKeys,
  type PlannedEdit,
} from './gridModel';
import { createGlideCellEditor, useGlideEscapeCancel, type GlideColumnEditor, type GlideEditorOptions } from './editors';
import { KIT_GLIDE_RENDERERS } from './customCells';
import { glideCellActionLabels, withGlideActionFocus, type GlideCellActionFocus } from './actionFocus';
import { useGlideCellActionFocus } from './useGlideCellActionFocus';
import {
  actionFieldCellText,
  controlCellRenderers,
  isControlCell,
  isKitActionFieldCell,
  isKitGlyphCell,
  isKitGlyphGroupCell,
  isKitPickerCell,
  pressControlCell,
  wrapActionFieldActivation,
  wrapGlyphGroupActivation,
  type KitGlyphButton,
} from './controlCells';
import type { GlideRange, GlideSheetColumn, GlideSheetEdit } from './types';
import {
  GLIDE_DEFAULT_FONT_SIZE,
  GLIDE_DEFAULT_HEADER_HEIGHT,
  GLIDE_DEFAULT_ROW_HEIGHT,
  glideRowCap,
  glideVerticalMetrics,
  type GlideHeightMode,
} from './verticalMetrics';
import { pendingDraftRowPalette } from './pendingDraftRows';
import {
  DEFAULT_GLIDE_HOVER_MODE,
  isGlideCellEditable,
  isGlideCellHovered,
  isGlideCellSelectable,
  normalizeGlideHoverMode,
  resolveGlideCellRole,
  withGlideCellRole,
  withGlideHoverMode,
  type GlideHoverMode,
} from './roles';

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
  getCellBounds: (row: number, colKey: string) => { x: number; y: number; width: number; height: number } | undefined;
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
  onCurrentCellChange?: (cell: { row: number; colKey: string } | null) => void;
}

const DEFAULT_ROW_HEIGHT = GLIDE_DEFAULT_ROW_HEIGHT;
const DEFAULT_HEADER_HEIGHT = GLIDE_DEFAULT_HEADER_HEIGHT;
const EMPTY_DETAIL_HEIGHTS: ReadonlyMap<string, number> = new Map();
const VISUALLY_HIDDEN: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

/** Detect light/dark from the resolved canvas theme (a host may pass dark
 *  `themeOverrides` without a matching kit ThemeScope, e.g. the published
 *  `glide-sheet` entry inside Lemon's dark Element Breakdown). */
function canvasThemeIsDark(theme: Theme): boolean {
  return glideHexIsDark(theme.bgCell) ?? theme.textDark === '#ffffff';
}
const EMPTY_SELECTION: GridSelection = {
  columns: CompactSelection.empty(),
  rows: CompactSelection.empty(),
};
const EMPTY_ACTION_LABELS: readonly string[] = Object.freeze([]);

/** True when a focus target is the grid canvas or its hidden ARIA mirror
 *  (GridCell `td`s rendered inside the canvas fallback content). */
function isGridFocusNode(node: EventTarget | null): boolean {
  if (!(node instanceof Element)) return false;
  return node.matches('canvas') || !!node.closest('canvas');
}

/** Local selection memory per logical grid: switching a page's tabs unmounts
 *  the grid and would otherwise lose where you were. Ephemeral, per window. */
const SELECTION_CACHE = new Map<string, GridSelection>();

let internalClipboard = '';

async function clipboardWrite(text: string): Promise<void> {
  internalClipboard = text;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

async function clipboardRead(): Promise<string> {
  try {
    const text = await navigator.clipboard.readText();
    if (text) return text;
  } catch {
    /* fall through to the in-page mirror */
  }
  return internalClipboard;
}

// The sheet owns paste. Disable Glide's window-level async read so a native
// paste reaches only the target sheet, exactly once.
const sheetKeybindings = { paste: false };
function ownsClipboard(e: React.SyntheticEvent<HTMLDivElement>) {
  const target = e.target as HTMLElement;
  return target.closest('[data-glide-sheet]') === e.currentTarget &&
    !target.closest('input, textarea, select, [data-paste-owner]') && !target.isContentEditable;
}

/** Measures a wrapper so the DataEditor can be given explicit px dimensions
 *  (Glide sizes itself to its columns when width is omitted). */
function useMeasuredWidth(measureHeight = false): {
  ref: React.RefObject<HTMLDivElement | null>;
  width: number;
  height: number;
} {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // LAYOUT width, never the transformed rect: a kit Modal opens with a
    // scale morph (0.94 → 1), and `getBoundingClientRect()` measured mid-morph
    // locks the grid to ~94% of its card (the transform never fires a resize,
    // so it never corrects).
    const update = () => {
      const width = el.offsetWidth;
      const height = measureHeight ? el.clientHeight : 0;
      setSize(prev => (prev.width === width && prev.height === height ? prev : { width, height }));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measureHeight]);
  return { ref, width: size.width, height: size.height };
}


export const GlideSheet: React.FC<GlideSheetProps> = ({
  columns,
  rows,
  getCellContent,
  onCommit,
  editableKeys,
  readOnly,
  emptyLabel,
  baseRowHeight = DEFAULT_ROW_HEIGHT,
  baseHeaderHeight = DEFAULT_HEADER_HEIGHT,
  fontSize = GLIDE_DEFAULT_FONT_SIZE,
  baseFontSize,
  heightScale,
  heightMode = 'content',
  wrapHeaders,
  dataAttr,
  className = '',
  editors,
  getEditor,
  customRenderers,
  onCellClick,
  onCellActivated,
  selectionKey,
  themeOverrides,
  tableOutline,
  getRowThemeOverride,
  pendingDraftRow,
  onCellKeyDown,
  fillHandle = true,
  disableClipboard,
  onColumnMoved,
  onColumnProposeMove,
  onColumnResize,
  stickyRowAncestors,
  stickyRowPush,
  overscrollY,
  apiRef,
  height,
  visibleRows,
  scrollable,
  freezeColumns = 0,
  rowMarkers,
  onAddRow,
  addRowHint,
  addRowSticky = false,
  smoothScroll,
  deselectOnBlur = false,
  clearSelectionOnOutsideClick = true,
  onSelectionCleared,
  hoverMode = DEFAULT_GLIDE_HOVER_MODE,
  pickerInputMode = 'search',
  flashOnChange = true,
  getRowKey,
  expandedRowKeys,
  renderRowDetail,
  rowDetailEstimate = 56,
  rowDetailRevision,
  getCellAnnotations,
  isRowPriority,
  renderPeek,
  peekLabel,
  focusMode = false,
  focusRow,
  onCurrentCellChange,
}) => {
  const rowsRef = useRef(rows);
  rowsRef.current = rows;
  const readOnlyRef = useRef(!!readOnly);
  readOnlyRef.current = !!readOnly;
  const onSelectionClearedRef = useRef(onSelectionCleared);
  onSelectionClearedRef.current = onSelectionCleared;
  const notifySelectionCleared = useCallback(() => {
    onSelectionClearedRef.current?.();
  }, []);
  const kit = useKitTheme();
  const tokens = useCoarseTokens();
  const { theme, bumped: glideBumped } = useGlideTheme(fontSize, themeOverrides);
  const mode: 'light' | 'dark' = canvasThemeIsDark(theme) ? 'dark' : (kit?.mode ?? 'light');
  const cellColors = useMemo(() => glideCellColors(mode), [mode]);
  const pendingDraftRowRef = useRef(pendingDraftRow);
  pendingDraftRowRef.current = pendingDraftRow;
  const effectiveHoverMode = normalizeGlideHoverMode(hoverMode);
  const gridTheme = useMemo(() => withGlideHoverMode(theme, effectiveHoverMode), [theme, effectiveHoverMode]);

  const { rowHeight: rowH, headerHeight: headerH } = useMemo(
    () => glideVerticalMetrics({
      baseRowHeight,
      baseHeaderHeight,
      fontSize,
      baseFontSize,
      heightScale,
      /* Coarse track floors ONLY (never re-scale the host's base heights by the
         bumped type — no font/padding compounding). */
      ...(glideBumped ? { minRowHeight: tokens.glide.rowHeight, minHeaderHeight: tokens.glide.headerHeight } : {}),
    }),
    [baseRowHeight, baseHeaderHeight, fontSize, baseFontSize, heightScale, glideBumped, tokens.glide.rowHeight, tokens.glide.headerHeight],
  );
  // A zero header height is the "single cell" shape: Glide still creates a
  // 1px header canvas over the first row, hidden by the fork CSS rule.
  const headerless = headerH <= 0;
  const { ref: sizeRef, width: gridWidth, height: fillHeight } = useMeasuredWidth(heightMode === 'fill');

  const COLUMNS = useMemo(() => {
    // Scrollable grids keep their declared widths; the rest auto-fit the card.
    if (scrollable) return columns.map(c => ({ ...c, width: Math.max(40, Math.round(c.width)) }));
    const total = columns.reduce((sum, c) => sum + c.width, 0);
    if (!gridWidth || gridWidth <= 0 || total <= 0) return columns;
    const target = Math.max(120, Math.floor(gridWidth) - 1);
    const flexIdx = Math.min(1, columns.length - 1);
    const widths = columns.map(c => Math.max(40, Math.floor((c.width / total) * target)));
    if (flexIdx >= 0) {
      const sum = widths.reduce((s, w) => s + w, 0);
      widths[flexIdx] = Math.max(40, widths[flexIdx] + (target - sum));
    }
    return columns.map((c, i) => ({ ...c, width: widths[i] }));
  }, [columns, gridWidth, scrollable]);

  const glideColumns: GridColumn[] = useMemo(
    () => COLUMNS.map(c => ({
      id: c.key,
      title: c.label.toUpperCase(),
      width: c.width,
      ...(c.role ? { glideRole: c.role } : {}),
      ...(c.trailingRowOptions ? { trailingRowOptions: c.trailingRowOptions } : {}),
    })),
    [COLUMNS],
  );

  /* ── Expandable row details (RM-465) ──────────────────────────────────────
     Host owns expanded keys + content; the fork owns geometry and DOM. Heights
     are cached by row KEY for the current width / content revision: an
     unmeasured detail uses the estimate until ResizeObserver reports. */
  const detailsEnabled = expandedRowKeys != null && renderRowDetail != null && expandedRowKeys.size > 0;
  const [detailCache, setDetailCache] = useState<{
    width: number;
    revision: string | number | undefined;
    heights: Map<string, number>;
  }>(() => ({ width: -1, revision: undefined, heights: new Map() }));
  const detailCacheCurrent = detailCache.width === gridWidth && detailCache.revision === rowDetailRevision;
  const detailHeights = detailCacheCurrent ? detailCache.heights : EMPTY_DETAIL_HEIGHTS;
  const rowKeyOf = useCallback((row: number) => (getRowKey ? getRowKey(row) : String(row)), [getRowKey]);
  const getRowDetailHeight = useCallback((row: number) => {
    if (!detailsEnabled || !expandedRowKeys.has(rowKeyOf(row))) return 0;
    return detailHeights.get(rowKeyOf(row)) ?? rowDetailEstimate;
  }, [detailsEnabled, expandedRowKeys, detailHeights, rowKeyOf, rowDetailEstimate]);
  const renderRowDetailForRow = useCallback((row: number): React.ReactNode => {
    if (!detailsEnabled) return null;
    const key = rowKeyOf(row);
    if (!expandedRowKeys.has(key)) return null;
    return renderRowDetail(row, key) ?? null;
  }, [detailsEnabled, expandedRowKeys, renderRowDetail, rowKeyOf]);
  const handleRowDetailHeights = useCallback((entries: ReadonlyArray<{ row: number; height: number }>) => {
    if (!entries || entries.length === 0) return;
    setDetailCache(prev => {
      const base = prev.width === gridWidth && prev.revision === rowDetailRevision ? prev.heights : null;
      let next: Map<string, number> | null = base != null ? null : new Map();
      for (const entry of entries) {
        const key = rowKeyOf(entry.row);
        const old = base?.get(key);
        if (old != null && Math.abs(old - entry.height) < 0.5) continue;
        if (old === entry.height) continue;
        if (next == null) next = new Map(base ?? undefined);
        next.set(key, entry.height);
      }
      if (next == null) {
        return prev.width === gridWidth && prev.revision === rowDetailRevision
          ? prev
          : { width: gridWidth, revision: rowDetailRevision, heights: base ?? new Map() };
      }
      return { width: gridWidth, revision: rowDetailRevision, heights: next };
    });
  }, [gridWidth, rowDetailRevision, rowKeyOf]);
  const rowKeysOrder = useMemo(() => {
    if (!detailsEnabled) return '';
    const keys: string[] = [];
    for (let i = 0; i < rows.length; i++) keys.push(rowKeyOf(i));
    return keys.join('\u0001');
  }, [detailsEnabled, rows, rowKeyOf]);
  const detailLayoutRevision = detailsEnabled
    ? `${Math.round(gridWidth)}:${String(rowDetailRevision ?? '')}:${rowKeysOrder}`
    : undefined;
  const detailsTotalHeight = useMemo(() => {
    if (!detailsEnabled) return 0;
    let total = 0;
    for (let r = 0; r < rows.length; r++) total += getRowDetailHeight(r);
    return total;
  }, [detailsEnabled, rows, getRowDetailHeight]);

  // The trailing add-row is drawn by Glide OUTSIDE `rows` — it needs its own
  // row's height in the content measurement.
  const dataRowCount = rows.length + (onAddRow ? 1 : 0);
  const contentHeight = headerH + Math.max(dataRowCount, 1) * rowH + detailsTotalHeight;
  // visibleRows caps the sheet at whole rows and lets Glide scroll the rest;
  // an explicit height keeps its existing contract.
  const rowCap = glideRowCap(visibleRows);
  const visibleRowCount = rowCap !== undefined ? Math.min(Math.max(dataRowCount, 1), rowCap) : null;
  const cappedHeight = visibleRowCount !== null
    ? headerH + visibleRowCount * rowH + (visibleRowCount === Math.max(dataRowCount, 1) ? detailsTotalHeight : 0)
    : null;
  /* Explicit pixel height > visibleRows cap > fill-parent mode > content. */
  const fills = height == null && cappedHeight == null && heightMode === 'fill';
  const gridHeight = height ?? cappedHeight ?? (fills ? Math.max(headerH + rowH, fillHeight) : contentHeight);
  const scrollableY = height != null || cappedHeight != null || fills;

  /* Glide caches painted cells: a data/column change only repaints after an
     explicit damage pass, or the grid looks stale until the next interaction. */
  useEffect(() => {
    if (!gridRef.current) return;
    const damage: { cell: Item }[] = [];
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < COLUMNS.length; c++) damage.push({ cell: [c, r] });
    }
    const id = setTimeout(() => gridRef.current?.updateCells(damage), 0);
    return () => clearTimeout(id);
  }, [rows, COLUMNS, getRowThemeOverride]);

  /* Glide REQUIRES a portal element for its overlay editor. The shared helper
     mounts a measured 0×0 fixed layer inside an owning dialog (same Radix
     focus scope + stacking context as the grid — no z-index/focus hacks), and
     keeps the ordinary fixed body layer outside a dialog. */
  const currentDocument = useCurrentDocument();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const gridPortalRef = useRef<HTMLElement | null>(null);
  const [overlayLayer, setOverlayLayer] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const doc = currentDocument ?? (typeof document !== 'undefined' ? document : null);
    const mounted = mountGlideEditorLayer({ host: wrapperRef.current, doc });
    if (!mounted) {
      gridPortalRef.current = null;
      setOverlayLayer(null);
      return undefined;
    }
    gridPortalRef.current = mounted.layer;
    setOverlayLayer(mounted.layer);
    return () => {
      if (gridPortalRef.current === mounted.layer) gridPortalRef.current = null;
      setOverlayLayer(prev => (prev === mounted.layer ? null : prev));
      mounted.dispose();
    };
  }, [currentDocument]);
  const overlayBridge = useMemo(
    () => (overlayLayer ? createGlideOverlayBridge(overlayLayer, wrapperRef) : null),
    [overlayLayer],
  );

  const editorOptsRef = useRef<GlideEditorOptions | null>(null);
  editorOptsRef.current = {
    readOnlyRef,
    columns: COLUMNS,
    getValue: (row, colKey) => String(rowsRef.current[row]?.[colKey] ?? ''),
    editors,
    getEditor,
    portalRef: gridPortalRef,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: rowMarkers ? 1 : 0,
  };
  const provideEditor = useMemo(() => createGlideCellEditor(() => editorOptsRef.current), []);
  const escapeCancel = useGlideEscapeCancel();

  const gridRef = useRef<DataEditorRef>(null);
  const [gridSelection, setGridSelection] = useState<GridSelection>(() =>
    (selectionKey ? SELECTION_CACHE.get(selectionKey) : undefined) ?? EMPTY_SELECTION);
  useEffect(() => {
    setGridSelection(selectionKey ? SELECTION_CACHE.get(selectionKey) ?? EMPTY_SELECTION : EMPTY_SELECTION);
  }, [selectionKey]);
  const gridSelectionRef = useRef(gridSelection);
  gridSelectionRef.current = gridSelection;
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; row: number; col: number } | null>(null);
  const hoveredCellRef = useRef<{ col: number; row: number } | null>(null);

  /* ── Shared annotations, peek & focus mode (RM-473) ───────────────────── */
  type CellBounds = { x: number; y: number; width: number; height: number };
  type PeekState = { row: number; colKey: string; mode: 'hold' | 'pinned'; bounds: CellBounds };
  const [peekState, setPeekState] = useState<PeekState | null>(null);
  const peekStateRef = useRef<PeekState | null>(peekState);
  peekStateRef.current = peekState;
  const peekPanelRef = useRef<HTMLDivElement>(null);
  const [hoverAnnotation, setHoverAnnotation] = useState<{
    row: number;
    colKey: string;
    bounds: CellBounds;
    summary: GlideAnnotationSummary;
  } | null>(null);
  const [touchPeekBounds, setTouchPeekBounds] = useState<CellBounds | null>(null);

  const editableKeysRef = useRef(editableKeys);
  editableKeysRef.current = editableKeys;
  const COLUMNSRef = useRef(COLUMNS);
  COLUMNSRef.current = COLUMNS;
  const getCellAnnotationsRef = useRef(getCellAnnotations);
  getCellAnnotationsRef.current = getCellAnnotations;
  const isRowPriorityRef = useRef(isRowPriority);
  isRowPriorityRef.current = isRowPriority;
  const renderPeekRef = useRef(renderPeek);
  renderPeekRef.current = renderPeek;
  const peekLabelRef = useRef(peekLabel);
  peekLabelRef.current = peekLabel;
  const focusModeRef = useRef(focusMode);
  focusModeRef.current = focusMode;
  const focusRowRef = useRef(focusRow);
  focusRowRef.current = focusRow;
  const onCurrentCellChangeRef = useRef(onCurrentCellChange);
  onCurrentCellChangeRef.current = onCurrentCellChange;
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const freezeColumnsRef = useRef(freezeColumns);
  freezeColumnsRef.current = freezeColumns;
  const getCellContentRef = useRef(getCellContent);
  getCellContentRef.current = getCellContent;
  const visibleRegionRef = useRef<{
    x: number;
    y: number;
    width: number;
    height: number;
    freezeRegions?: readonly { x: number; y: number; width: number; height: number }[];
  } | null>(null);

  const cellInVisibleRegion = useCallback((col: number, row: number): boolean => {
    const vr = visibleRegionRef.current;
    if (!vr) return true;
    const inRange = col >= vr.x && col < vr.x + vr.width && row >= vr.y && row < vr.y + vr.height;
    const inFrozen = col < freezeColumnsRef.current
      || (vr.freezeRegions?.some(r => col >= r.x && col < r.x + r.width && row >= r.y && row < r.y + r.height) ?? false);
    return inRange || inFrozen;
  }, []);

  const measureCellBounds = useCallback((row: number, colKey: string): CellBounds | null => {
    const col = COLUMNSRef.current.findIndex(c => c.key === colKey);
    if (col < 0 || row < 0) return null;
    if (!cellInVisibleRegion(col, row)) return null;
    const b = gridRef.current?.getBounds(col, row);
    if (!b || b.width <= 0 || b.height <= 0) return null;
    return { x: b.x, y: b.y, width: b.width, height: b.height };
  }, [cellInVisibleRegion]);

  const closePeek = useCallback((opts?: { restoreFocus?: boolean }) => {
    const prev = peekStateRef.current;
    setPeekState(null);
    if (prev?.mode === 'pinned' && opts?.restoreFocus !== false) {
      gridRef.current?.focus();
    }
  }, []);

  const openPeekAt = useCallback((row: number, colKey: string, mode: 'hold' | 'pinned'): boolean => {
    if (row < 0 || row >= rowsRef.current.length) return false;
    if (!COLUMNSRef.current.some(c => c.key === colKey)) return false;
    if (renderPeekRef.current?.(row, colKey) == null) return false;
    const bounds = measureCellBounds(row, colKey);
    if (!bounds) return false;
    setHoverAnnotation(null);
    setPeekState({ row, colKey, mode, bounds });
    return true;
  }, [measureCellBounds]);

  const canSpacePeekCell = useCallback((cell: Item): boolean => {
    const [col, row] = cell;
    const colDef = COLUMNSRef.current[col];
    const rowObj = rowsRef.current[row];
    if (!colDef || !rowObj) return false;
    const raw = getCellContentRef.current(colDef, rowObj, row) as {
      kind?: string | number;
      readonly?: boolean;
      allowOverlay?: boolean;
      selectable?: boolean;
      glideRole?: any;
    } | null;
    if (!raw || raw.selectable === false) return false;
    // Never steal Space from checkboxes or custom controls (picker chevrons,
    // glyph buttons, disclosure/action fields, menus).
    if (raw.kind === GridCellKind.Boolean || raw.kind === GridCellKind.Custom) return false;
    const role = resolveGlideCellRole(raw, {
      columnEditable: editableKeysRef.current.has(colDef.key),
      gridReadOnly: !!readOnlyRef.current,
    });
    if (role === 'editable' || role === 'action') return false;
    return renderPeekRef.current?.(row, colDef.key) != null;
  }, []);

  const selectionCell = gridSelection.current?.cell;
  const selectedRow = selectionCell ? selectionCell[1] : null;
  const selectedColKey = selectionCell && COLUMNS[selectionCell[0]] ? COLUMNS[selectionCell[0]].key : null;
  const selectedColKeyRef = useRef<string | null>(selectedColKey);
  selectedColKeyRef.current = selectedColKey;
  const selectedRowRef = useRef<number | null>(selectedRow);
  selectedRowRef.current = selectedRow;

  /* ── Painted cell-action keyboard focus (shared hook, RM-539) ─────────────
     Multi-action cells move between actions with Left/Right (boundaries
     release to the grid), activate the active action on Enter/Space, reset on
     Up/Down, selection change, blur and data change. Single-action cells keep
     ordinary grid navigation + Glide's existing activation. */
  const actionCellRaw = useMemo(() => {
    if (!selectionCell) return null;
    const colDef = COLUMNS[selectionCell[0]];
    const rowObj = rows[selectionCell[1]];
    if (!colDef || !rowObj) return null;
    return getCellContent(colDef, rowObj, selectionCell[1]);
  }, [selectionCell, COLUMNS, rows, getCellContent]);
  const actionLabels = useMemo<readonly string[]>(() => {
    if (!actionCellRaw || readOnly || !isGlideCellSelectable(actionCellRaw as { selectable?: boolean } | null)) {
      return EMPTY_ACTION_LABELS;
    }
    return glideCellActionLabels(actionCellRaw);
  }, [actionCellRaw, readOnly]);
  const actionResetKey = useMemo(
    () => ({ rows, columns, gridWidth }),
    [rows, columns, gridWidth],
  );
  const [gridFocused, setGridFocused] = useState(false);
  const activateControlButton = useCallback((cell: Item, button: KitGlyphButton | undefined): boolean => {
    if (!button) return false;
    pressControlCell(cell, button.label);
    button.onActivate?.();
    gridRef.current?.updateCells([{ cell }]);
    return true;
  }, []);
  const actionFocus = useGlideCellActionFocus({
    cell: selectionCell ?? null,
    actions: actionLabels,
    resetKey: actionResetKey,
    onActivate: (index, _label, key) => {
      if (!selectionCell || !actionCellRaw || !isKitGlyphGroupCell(actionCellRaw)) return;
      const button = actionCellRaw.data.buttons[index];
      if (!button) return;
      activateControlButton(selectionCell, button);
      onCellActivated?.(selectionCell, { inputType: 'keyboard', key });
    },
  });
  const activeActionIndex = actionFocus.activeIndex;
  const activeActionIndexRef = useRef(activeActionIndex);
  activeActionIndexRef.current = activeActionIndex;
  const syncActionPointer = actionFocus.syncFromPointer;

  const resolvedFocusRow = resolveGlideFocusRow(focusRow, selectedRow);
  const resolvedFocusRowRef = useRef<number | null>(resolvedFocusRow);
  resolvedFocusRowRef.current = resolvedFocusRow;
  useEffect(() => {
    onCurrentCellChangeRef.current?.(
      selectedRow != null && selectedColKey ? { row: selectedRow, colKey: selectedColKey } : null,
    );
  }, [selectedRow, selectedColKey]);

  const measureTouchPeek = useCallback(() => {
    if (!IS_TOUCH_CAPABLE) return;
    const row = selectedRowRef.current;
    const colKey = selectedColKeyRef.current;
    if (row == null || !colKey || peekStateRef.current) {
      setTouchPeekBounds(prev => (prev ? null : prev));
      return;
    }
    const next = renderPeekRef.current?.(row, colKey) != null ? measureCellBounds(row, colKey) : null;
    setTouchPeekBounds(prev => {
      if (!next) return prev ? null : prev;
      if (prev && prev.x === next.x && prev.y === next.y && prev.width === next.width && prev.height === next.height) return prev;
      return next;
    });
  }, [measureCellBounds]);

  useEffect(() => {
    measureTouchPeek();
  }, [measureTouchPeek, selectedRow, selectedColKey, gridWidth, rows, COLUMNS]);

  // Structural changes (sort/filter/category/width) invalidate open previews.
  useEffect(() => {
    setPeekState(prev => (prev ? null : prev));
    setHoverAnnotation(prev => (prev ? null : prev));
  }, [rows, columns, gridWidth]);

  // Peek lifecycle: Escape / Space release / blur / outside pointer (pinned).
  const peekOpen = peekState != null;
  const peekMode = peekState?.mode;
  useEffect(() => {
    if (!peekOpen) return undefined;
    const doc = currentDocument ?? (typeof document !== 'undefined' ? document : null);
    const win = doc?.defaultView ?? null;
    if (!doc) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      const current = peekStateRef.current;
      if (!current) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closePeek({ restoreFocus: true });
        return;
      }
      if (e.key === ' ' && current.mode === 'hold') {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      const current = peekStateRef.current;
      if (e.key === ' ' && current?.mode === 'hold') {
        e.preventDefault();
        e.stopPropagation();
        closePeek({ restoreFocus: false });
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (wrapperRef.current?.contains(target) || peekPanelRef.current?.contains(target)) return;
      closePeek({ restoreFocus: false });
    };
    const onBlur = () => closePeek({ restoreFocus: false });
    const onPointerDown = (e: PointerEvent) => {
      const current = peekStateRef.current;
      if (!current || current.mode !== 'pinned') return;
      const target = e.target as Node | null;
      if (target && peekPanelRef.current?.contains(target)) return;
      closePeek({ restoreFocus: false });
    };
    doc.addEventListener('keydown', onKeyDown, true);
    doc.addEventListener('keyup', onKeyUp, true);
    doc.addEventListener('focusin', onFocusIn, true);
    doc.addEventListener('pointerdown', onPointerDown, true);
    win?.addEventListener('blur', onBlur);
    return () => {
      doc.removeEventListener('keydown', onKeyDown, true);
      doc.removeEventListener('keyup', onKeyUp, true);
      doc.removeEventListener('focusin', onFocusIn, true);
      doc.removeEventListener('pointerdown', onPointerDown, true);
      win?.removeEventListener('blur', onBlur);
    };
  }, [peekOpen, peekMode, currentDocument, closePeek]);

  useEffect(() => {
    if (!peekState) return;
    if (renderPeekRef.current?.(peekState.row, peekState.colKey) == null) {
      closePeek({ restoreFocus: false });
      return;
    }
    const bounds = measureCellBounds(peekState.row, peekState.colKey);
    if (!bounds) {
      closePeek({ restoreFocus: false });
      return;
    }
    if (bounds.x !== peekState.bounds.x || bounds.y !== peekState.bounds.y
      || bounds.width !== peekState.bounds.width || bounds.height !== peekState.bounds.height) {
      setPeekState({ ...peekState, bounds });
    }
  }, [peekState, measureCellBounds, closePeek]);

  const clearSelection = useCallback(() => {
    const previous = gridSelectionRef.current;
    const hadSelection = previous.current !== undefined
      || previous.rows.length > 0
      || previous.columns.length > 0;
    gridSelectionRef.current = EMPTY_SELECTION;
    setGridSelection(EMPTY_SELECTION);
    if (selectionKey) SELECTION_CACHE.delete(selectionKey);
    if (hadSelection) notifySelectionCleared();
  }, [selectionKey, notifySelectionCleared]);

  const selectCell = useCallback((row: number, colKey: string) => {
    const col = COLUMNS.findIndex(c => c.key === colKey);
    if (col < 0 || row < 0) return;
    const cell: Item = [col, row];
    const next: GridSelection = {
      current: { cell, range: { x: col, y: row, width: 1, height: 1 }, rangeStack: [] },
      columns: CompactSelection.empty(),
      rows: CompactSelection.empty(),
    };
    // Focus before publishing selection: an unfocused grid's focus handler
    // would otherwise queue [0,0] after ours and steal the requested cell.
    gridRef.current?.focus();
    gridSelectionRef.current = next;
    setGridSelection(next);
    if (selectionKey) SELECTION_CACHE.set(selectionKey, next);
    gridRef.current?.scrollTo(col, row, 'vertical');
  }, [COLUMNS, selectionKey]);

  useEffect(() => {
    if (!apiRef) return undefined;
    apiRef.current = {
      openCellEditor: (row, colKey) => {
        const col = COLUMNS.findIndex(c => c.key === colKey);
        if (col >= 0) gridRef.current?.openCellEditor(col, row);
      },
      getCellBounds: (row, colKey) => {
        const col = COLUMNS.findIndex(c => c.key === colKey);
        return col >= 0 ? gridRef.current?.getBounds(col, row) : undefined;
      },
      selectCell,
      clearSelection,
      openPeek: (row, colKey) => { openPeekAt(row, colKey, 'pinned'); },
      closePeek: () => closePeek({ restoreFocus: true }),
    };
    return () => { apiRef.current = null; };
  }, [apiRef, COLUMNS, selectCell, clearSelection, openPeekAt, closePeek]);

  /* Glide's header drag reports DATA column indices (row-marker gutter
     already subtracted); expose stable column keys so hosts can wire the
     callbacks straight to the shared column view's `reorderColumn`. */
  const handleColumnResize = useCallback((_column: unknown, newSize: number, colIndex: number) => {
    const key = COLUMNS[colIndex]?.key;
    if (key && Number.isFinite(newSize)) onColumnResize?.(key, Math.max(40, Math.round(newSize)));
  }, [COLUMNS, onColumnResize]);
  const COLUMN_KEYS = useMemo(() => COLUMNS.map(c => c.key), [COLUMNS]);
  const handleColumnMoved = useCallback((startIndex: number, endIndex: number) => {
    const move = resolveColumnMoveKeys(COLUMN_KEYS, startIndex, endIndex);
    if (move) onColumnMoved?.(move.fromKey, move.toKey);
  }, [COLUMN_KEYS, onColumnMoved]);
  const handleColumnProposeMove = useCallback((startIndex: number, endIndex: number): boolean => {
    const move = resolveColumnMoveKeys(COLUMN_KEYS, startIndex, endIndex);
    if (!move) return false;
    return onColumnProposeMove ? onColumnProposeMove(move.fromKey, move.toKey) !== false : true;
  }, [COLUMN_KEYS, onColumnProposeMove]);

  /** Repaint only what the active hover policy paints (whole previous/next
   *  row for `row`, the two cells for `cell`, nothing for `none`). */
  const onItemHovered = useCallback((args: any) => {
    const loc = args?.location;
    const next = args?.kind === 'cell' && loc && loc[1] >= 0 && loc[1] < rowsRef.current.length
      ? { col: loc[0], row: loc[1] }
      : null;
    const prev = hoveredCellRef.current;
    if (prev?.col === next?.col && prev?.row === next?.row) return;
    hoveredCellRef.current = next;
    // Shared annotations: show the summary on pointer hover (not for touch,
    // which gets the explicit Preview action). Works even with hoverMode none.
    if (next && getCellAnnotationsRef.current && !peekStateRef.current) {
      const colKey = COLUMNSRef.current[next.col]?.key;
      const raw = colKey ? getCellAnnotationsRef.current(next.row, colKey) : null;
      const summary = summarizeGlideAnnotations(raw);
      const pointerType = getLastPointerType();
      if (summary.items.length > 0 && pointerType !== 'touch' && pointerType !== 'pen') {
        const b = measureCellBounds(next.row, colKey!);
        if (b) {
          setHoverAnnotation(prevHover => {
            if (prevHover && prevHover.row === next.row && prevHover.colKey === colKey
              && prevHover.summary.text === summary.text
              && prevHover.bounds.x === b.x && prevHover.bounds.y === b.y
              && prevHover.bounds.width === b.width && prevHover.bounds.height === b.height) return prevHover;
            return { row: next.row, colKey: colKey!, bounds: b, summary };
          });
        }
      } else {
        setHoverAnnotation(prevHover => (prevHover ? null : prevHover));
      }
    } else {
      setHoverAnnotation(prevHover => (prevHover ? null : prevHover));
    }
    if (effectiveHoverMode === 'none') return;
    const damage = new Map<string, { cell: Item }>();
    const addCell = (col: number, row: number) => {
      if (col >= 0 && col < COLUMNS.length && row >= 0) damage.set(`${col}:${row}`, { cell: [col, row] });
    };
    if (effectiveHoverMode === 'cell') {
      if (prev) addCell(prev.col, prev.row);
      if (next) addCell(next.col, next.row);
    } else {
      const rowsToRepaint = new Set<number>();
      if (prev) rowsToRepaint.add(prev.row);
      if (next) rowsToRepaint.add(next.row);
      for (const row of rowsToRepaint) for (let c = 0; c < COLUMNS.length; c++) addCell(c, row);
    }
    if (damage.size) gridRef.current?.updateCells([...damage.values()]);
  }, [COLUMNS.length, effectiveHoverMode, measureCellBounds]);

  /** Repaint the whole grid when the hover policy changes (stale washes). */
  useEffect(() => {
    hoveredCellRef.current = null;
    if (!gridRef.current) return;
    const damage: { cell: Item }[] = [];
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < COLUMNS.length; c++) damage.push({ cell: [c, r] });
    }
    if (damage.length) gridRef.current.updateCells(damage);
  }, [effectiveHoverMode, rows.length, COLUMNS.length]);

  const getCell = useCallback(([col, row]: Item): GridCell => {
    const colDef = COLUMNS[col];
    const r = rowsRef.current[row];
    if (!colDef || !r) return actionGlyphCell({ readonly: true });
    // Use the ref: DataEditor's imperative openCellEditor keeps its first
    // getCellContent closure, so reading the latest prop here lets newly added
    // rows open their overlay (e.g. pending draft rows) without remounting.
    const raw = getCellContentRef.current(colDef, r, row);
    const gridReadOnly = !!readOnlyRef.current;
    const role = resolveGlideCellRole(raw as { glideRole?: any; readonly?: boolean; allowOverlay?: boolean }, {
      columnEditable: editableKeys.has(colDef.key),
      gridReadOnly,
    });
    // A read-only sheet is enforced per cell: Glide has no grid-level flag,
    // and every non-editable role (read-only / calculated / structural /
    // action) forbids the overlay editor so double-click can never open a
    // disabled textarea (roadmap 416 R2 visual audit).
    const enforced = gridReadOnly
      ? { ...raw, readonly: true, allowOverlay: false } as GridCell
      : role !== 'editable'
        ? { ...raw, allowOverlay: false } as GridCell
        : raw;
    const cell = withGlideCellRole(enforced as object, role) as GridCell;
    const hoveredAt = hoveredCellRef.current;
    const hovered = isGlideCellHovered(
      effectiveHoverMode,
      hoveredAt ? [hoveredAt.col, hoveredAt.row] : null,
      col,
      row,
    );
    const ownOverride = (cell as { themeOverride?: Record<string, string> }).themeOverride ?? {};
    /* A cell with its own background (`withGlideCellTint` / explicit
       themeOverride.bgCell) keeps that surface across roles and hover; the
       fork paints selection as a low-alpha wash over it. */
    const hasOwnBg = ownOverride.bgCell !== undefined || ownOverride.bgCellMedium !== undefined;
    /* Role/hover surfaces are automatic backgrounds, NOT deliberate tints:
       withGlideRoleSurface stamps `glideRoleBg: true` so the fork keeps the
       legacy opaque accentLight selection tint. Deliberate tints (`hasOwnBg`)
       skip these surfaces and wash instead. */
    const withBgOn = (target: GridCell, bg: string): GridCell => withGlideRoleSurface(target, bg);
    const withBg = (bg: string): GridCell => withBgOn(cell, bg);
    const editableBg = hovered ? cellColors.editableHoverBg : cellColors.editableBg;
    const calculatedBg = hovered ? cellColors.calculatedHoverBg : cellColors.calculatedBg;
    /** Row band (roadmap 328): replaces GlideSheet's automatic role/hover
     *  surface while keeping explicit cell tints/text overrides; hovered cells
     *  deepen to `bgCellMedium`. The row-marker gutter never passes through
     *  `getCell`, so it stays neutral. */
    const isPendingDraft = pendingDraftRowRef.current?.(r, row) ?? false;
    const draftPalette = isPendingDraft ? pendingDraftRowPalette(mode) : null;
    const rowTheme = getRowThemeOverride?.(row) ?? (draftPalette ? {
      bgCell: draftPalette.bgCell,
      bgCellMedium: draftPalette.bgCellMedium,
      textDark: draftPalette.textDark,
      textMedium: draftPalette.textMedium,
      textLight: draftPalette.textLight,
    } : undefined);
    const applyRowTheme = (target: GridCell): GridCell => {
      if (!rowTheme) return target;
      const existing = (target as { themeOverride?: Record<string, unknown> }).themeOverride ?? {};
      const rowHasBg = rowTheme.bgCell !== undefined || rowTheme.bgCellMedium !== undefined;
      const nextTheme: Record<string, unknown> = { ...rowTheme, ...existing };
      const band = rowHasBg && !hasOwnBg;
      if (band) {
        const baseBg = rowTheme.bgCell ?? rowTheme.bgCellMedium;
        const rowBg = hovered ? (rowTheme.bgCellMedium ?? baseBg) : baseBg;
        const medium = rowTheme.bgCellMedium ?? rowBg;
        if (rowBg !== undefined) nextTheme.bgCell = rowBg;
        if (medium !== undefined) nextTheme.bgCellMedium = medium;
      }
      const next = { ...target, themeOverride: nextTheme } as GridCell & { glideRoleBg?: boolean };
      // A row band is a deliberate tint: selection washes over it instead of
      // the opaque role-surface slab.
      if (band) delete next.glideRoleBg;
      return next;
    };
    // Painted control cells keep their own faces; the picker is an editable
    // data face, glyphs are action controls (no selection wash), badges quiet.
    const cellSpan = (cell as { span?: readonly [number, number] }).span;
    const selectedHere = !!selectionCell
      && selectionCell[1] === row
      && (selectionCell[0] === col
        || (cellSpan !== undefined && selectionCell[0] >= cellSpan[0] && selectionCell[0] <= cellSpan[1]));
    const actionFocusState: GlideCellActionFocus | null = selectedHere
      ? { activeIndex: activeActionIndex, focused: gridFocused }
      : null;
    if (cell.kind === GridCellKind.Custom) {
      if (isKitPickerCell(cell)) {
        return applyRowTheme(role === 'editable' && !hasOwnBg ? withBg(editableBg) : cell);
      }
      if (isKitGlyphCell(cell) || isKitGlyphGroupCell(cell)) {
        let control: GridCell = cell;
        if (isKitGlyphGroupCell(control)) {
          // Pointer clicks on a split segment activate that segment AND sync
          // the active index (selecting the cell so the active focus wash follows).
          control = wrapGlyphGroupActivation(control, index => {
            syncActionPointer(index, [col, row]);
            const current = gridSelectionRef.current?.current?.cell;
            if (!current || current[0] !== col || current[1] !== row) selectCell(row, colDef.key);
          });
        }
        // Action-only glyphs paint their own tone wash on hover/focus; no
        // extra hover-only whole-cell surface (other roles keep theirs).
        return withGlideActionFocus(applyRowTheme(control), actionFocusState);
      }
      if (isKitActionFieldCell(cell)) {
        // Select this cell (the span's first column for a merged heading)
        // before the action opens (details modals, etc.).
        const key = COLUMNS[cell.span ? cell.span[0] : col]?.key ?? colDef.key;
        const selected = wrapActionFieldActivation(cell, () => selectCell(row, key));
        let out: GridCell;
        if (role === 'editable') out = applyRowTheme(hasOwnBg ? selected : withBgOn(selected, editableBg));
        else if (role === 'calculated') out = applyRowTheme(hasOwnBg ? selected : withBgOn(selected, calculatedBg));
        else if (role === 'read-only' && hovered) out = applyRowTheme(hasOwnBg ? selected : withBgOn(selected, cellColors.readonlyHoverBg));
        else out = applyRowTheme(selected);
        return withGlideActionFocus(out, actionFocusState);
      }
      // Other custom cells (field face, badge) paint their own surface.
      return applyRowTheme(cell);
    }
    if (role === 'editable') return applyRowTheme(hasOwnBg ? cell : withBg(editableBg));
    if (role === 'calculated') return applyRowTheme(hasOwnBg ? cell : withBg(calculatedBg));
    if (role === 'read-only' && hovered) return applyRowTheme(hasOwnBg ? cell : withBg(cellColors.readonlyHoverBg));
    return applyRowTheme(cell);
  }, [COLUMNS, getCellContent, cellColors, editableKeys, effectiveHoverMode, selectCell, getRowThemeOverride, mode, selectionCell, activeActionIndex, gridFocused, syncActionPointer]);

  /** Focus/active-action paint lives in the cell data returned by `getCell`;
   *  damage the selected cell (and the previous one, spans expanded) whenever
   *  selection, active action or grid focus changes so the ring follows. */
  const actionDamageCellsRef = useRef<Item[]>([]);
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const expand = (col: number, row: number): Item[] => {
      const cells: Item[] = [];
      const addLocal = (c: number, r: number) => {
        if (c < 0 || r < 0 || cells.some(item => item[0] === c && item[1] === r)) return;
        cells.push([c, r] as Item);
      };
      addLocal(col, row);
      const colDef = COLUMNSRef.current[col];
      const rowObj = rowsRef.current[row];
      const raw = colDef && rowObj
        ? getCellContentRef.current(colDef, rowObj, row) as { span?: readonly [number, number] } | null
        : null;
      const span = raw?.span;
      if (span && span[1] > span[0]) for (let c = span[0]; c <= span[1]; c++) addLocal(c, row);
      return cells;
    };
    const current = selectionCell ? expand(selectionCell[0], selectionCell[1]) : [];
    const damage: Item[] = [];
    const seen = new Set<string>();
    const add = (item: Item) => {
      const key = `${item[0]}:${item[1]}`;
      if (seen.has(key)) return;
      seen.add(key);
      damage.push(item);
    };
    for (const item of actionDamageCellsRef.current) add(item);
    for (const item of current) add(item);
    actionDamageCellsRef.current = current;
    if (damage.length > 0) grid.updateCells(damage.map(cell => ({ cell })));
  }, [selectionCell ? selectionCell[0] : -1, selectionCell ? selectionCell[1] : -1, activeActionIndex, gridFocused]);

  /** Shared canvas layer: focus-mode quiet wash (background only, before
   *  content), annotation lane on text cells clipped clear of the marker,
   *  priority marker, and opt-in pending-draft row perimeter (RM-467). */
  const drawCell = useCallback((args: any, drawContent: () => void) => {
    const { ctx, rect, theme } = args;
    const colKey = COLUMNSRef.current[args.col]?.key;
    const annotations = colKey && getCellAnnotationsRef.current
      ? getCellAnnotationsRef.current(args.row, colKey)
      : null;
    const summary = annotations && annotations.length > 0
      ? summarizeGlideAnnotations(annotations)
      : null;
    const priority = isRowPriorityRef.current?.(args.row) ?? false;
    const quiet = isGlideFocusQuietRow({
      focusMode: focusModeRef.current,
      focusRow: focusModeRef.current ? resolvedFocusRowRef.current : null,
      row: args.row,
      highlighted: !!args.highlighted,
      priority: priority || !!summary?.hasErrors,
    });
    if (quiet) {
      ctx.save();
      ctx.fillStyle = glideFocusQuietFill(modeRef.current);
      ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
      ctx.restore();
    }
    const annotatable = args.cell?.kind === GridCellKind.Text || args.cell?.kind === GridCellKind.Number;
    const annotationLane = (theme as { glideAnnotationLane?: number }).glideAnnotationLane ?? GLIDE_ANNOTATION_LANE;
    const lane = summary?.primary && annotatable && rect.width >= annotationLane + 12
      ? annotationLane
      : 0;
    if (lane > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(rect.x, rect.y, rect.width - lane, rect.height);
      ctx.clip();
      drawContent();
      ctx.restore();
      drawGlideAnnotationLane(
        ctx,
        { rect, theme, hoverAmount: args.hoverAmount, highlighted: args.highlighted },
        summary!,
        modeRef.current,
        annotationLane,
      );
    } else {
      drawContent();
    }
    // Opt-in pending draft row perimeter (RM-467): one inset dashed band
    // across the whole row; existing consumers pass no predicate.
    if (args.row < 0 || args.col < 0) return;
    const rowObj = rowsRef.current[args.row];
    if (!rowObj || !pendingDraftRowRef.current?.(rowObj, args.row)) return;
    const palette = pendingDraftRowPalette(modeRef.current);
    const isFirst = args.col === 0;
    const isLast = args.col === COLUMNSRef.current.length - 1;
    const inset = 2.5;
    const left = rect.x + (isFirst ? inset : 0);
    const right = rect.x + rect.width - (isLast ? inset : 0);
    ctx.save();
    ctx.strokeStyle = palette.outline;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(left, rect.y + inset);
    ctx.lineTo(right, rect.y + inset);
    ctx.moveTo(left, rect.y + rect.height - inset);
    ctx.lineTo(right, rect.y + rect.height - inset);
    if (isFirst) {
      ctx.moveTo(rect.x + inset, rect.y + inset);
      ctx.lineTo(rect.x + inset, rect.y + rect.height - inset);
    }
    if (isLast) {
      ctx.moveTo(rect.x + rect.width - inset, rect.y + inset);
      ctx.lineTo(rect.x + rect.width - inset, rect.y + rect.height - inset);
    }
    ctx.stroke();
    ctx.restore();
  }, []);

  /** Glide draws header text left-aligned only; repaint centered/wrapped titles
   *  so they line up with their cells. */
  const drawHeader = useCallback((args: any, drawContent: () => void) => {
    const { ctx, rect, column, columnIndex, theme: headerTheme } = args;
    const colDef = COLUMNS[columnIndex];
    if (!colDef) return drawContent();
    const align = colDef.align ?? 'left';
    const centered = align === 'center';
    const right = align === 'right';
    const custom = centered || right || wrapHeaders;
    // The fork paints the full header surface + hover background (including
    // the leading column edge) before this callback; plain left headers only
    // need the default painted title.
    if (!custom) return drawContent();
    const prevAlpha = ctx.globalAlpha;
    ctx.fillStyle = args.isSelected || args.hasSelectedCell ? headerTheme.bgHeaderHasFocus : headerTheme.bgHeader;
    ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
    if (args.hoverAmount > 0) {
      ctx.globalAlpha = args.hoverAmount;
      ctx.fillStyle = headerTheme.bgHeaderHovered;
      ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
    }
    ctx.globalAlpha = prevAlpha;
    ctx.save();
    ctx.fillStyle = args.isSelected || args.hasSelectedCell
      ? headerTheme.textDark
      : headerTheme.textHeader;
    ctx.textAlign = centered ? 'center' : right ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    ctx.beginPath();
    ctx.rect(rect.x, rect.y, rect.width, rect.height);
    ctx.clip();
    const x = centered ? rect.x + rect.width / 2 : right ? rect.x + rect.width - 6 : rect.x + 6;
    const title = String(column.title);
    if (!wrapHeaders) {
      ctx.fillText(title, x, rect.y + rect.height / 2);
    } else {
      const lines: string[] = [];
      let line = '';
      const maxW = rect.width - 8;
      for (const word of title.split(/\s+/)) {
        const next = line ? `${line} ${word}` : word;
        if (ctx.measureText(next).width <= maxW) { line = next; continue; }
        if (line) { lines.push(line); line = ''; }
        let chunk = '';
        for (const ch of word) {
          if (chunk && ctx.measureText(chunk + ch).width > maxW) { lines.push(chunk); chunk = ch; }
          else chunk += ch;
        }
        line = chunk;
      }
      if (line) lines.push(line);
      const lh = Math.min(14, rect.height / Math.max(1, lines.length));
      const startY = rect.y + rect.height / 2 - ((lines.length - 1) * lh) / 2;
      lines.forEach((l, i) => ctx.fillText(l, x, startY + i * lh));
    }
    ctx.restore();
  }, [COLUMNS, wrapHeaders]);

  const onCellClicked = useCallback((cell: Item, event: CellClickedEventArgs) => {
    onCellClick?.(cell, event);
    const [col, row] = cell;
    const colDef = COLUMNS[col];
    const r = rowsRef.current[row];
    if (!colDef || !r) return;
    const content = getCellContent(colDef, r, row);
    if (!isControlCell(content) && !isKitActionFieldCell(content)) return;
    // The renderer starts the press flash in its `onClick`, which runs AFTER
    // this callback: repaint once on the next frame so the ~90ms animation
    // plays even when the action itself changes no grid data.
    requestAnimationFrame(() => gridRef.current?.updateCells([{ cell }]));
  }, [COLUMNS, getCellContent, onCellClick]);

  /** Glide's activation hook: Enter/Space, double-click and type-to-edit.
   *  A painted glyph fires its action exactly once here and the canvas keeps
   *  focus (a group cell fires its ACTIVE button — primary unless Left/Right
   *  moved focus inside the cell; multi-action Enter/Space is normally
   *  consumed earlier by the action key handler); a picker needs nothing
   *  (Glide's own reselect opens its overlay editor, the ONE `select` editor). */
  const handleCellActivated = useCallback((cell: Item, event: CellActivatedEventArgs) => {
    setHoverAnnotation(null);
    if (peekStateRef.current) closePeek({ restoreFocus: false });
    const [col, row] = cell;
    const colDef = COLUMNS[col];
    const r = rowsRef.current[row];
    const raw = colDef && r ? getCellContent(colDef, r, row) : null;
    if (!isGlideCellSelectable(raw as { selectable?: boolean } | null)) return;
    const currentCell = gridSelectionRef.current?.current?.cell;
    const isCurrent = !!currentCell && currentCell[0] === col && currentCell[1] === row;
    const groupButtons = raw && isKitGlyphGroupCell(raw) ? raw.data.buttons : null;
    const button = raw && !readOnlyRef.current
      ? groupButtons
        ? groupButtons[Math.min(
          Math.max(isCurrent ? activeActionIndexRef.current : 0, 0),
          Math.max(0, groupButtons.length - 1),
        )]
        : isKitGlyphCell(raw)
          ? raw.data
          : undefined
      : undefined;
    if (button) {
      activateControlButton(cell, button);
      onCellActivated?.(cell, event);
      return;
    }
    if (raw && isKitActionFieldCell(raw)) {
      const role = resolveGlideCellRole(raw as { glideRole?: any; readonly?: boolean; allowOverlay?: boolean }, {
        columnEditable: editableKeys.has(colDef.key),
        gridReadOnly: !!readOnlyRef.current,
      });
      // A non-editable action-field cell (structural heading / locked) opens
      // its action on Enter/Space/double-click; an editable description keeps
      // Enter/double-click for text editing (Alt+Enter / context menu opens
      // details).
      if (role !== 'editable' && raw.data.action) {
        const selected = wrapActionFieldActivation(raw, () => selectCell(row, colDef.key));
        activateControlButton(cell, selected.data.action);
        onCellActivated?.(cell, event);
        return;
      }
    }
    // Only cells that can open an editor arm the Escape-cancel guard.
    escapeCancel.onCellActivated();
    onCellActivated?.(cell, event);
  }, [COLUMNS, getCellContent, onCellActivated, escapeCancel, editableKeys, selectCell, closePeek, activateControlButton]);

  /** Applies a set of planned edits as ONE commit. Writes are gated by the
   *  same shared role rules as paint: only editable cells accept paste/fill/
   *  cut/clear — structural, action, calculated and read-only cells never do. */
  const applyEdits = useCallback((edits: PlannedEdit[]) => {
    if (readOnlyRef.current) return;
    const out: GlideSheetEdit[] = [];
    for (const edit of edits) {
      if (!editableKeys.has(edit.colKey)) continue;
      const rowObj = rowsRef.current[edit.row];
      if (!rowObj) continue;
      const colDef = COLUMNS.find(c => c.key === edit.colKey);
      if (!colDef) continue;
      const raw = getCellContentRef.current(colDef, rowObj, edit.row);
      if (!isGlideCellSelectable(raw as { selectable?: boolean } | null)) continue;
      if (!isGlideCellEditable(raw as { glideRole?: any; readonly?: boolean; allowOverlay?: boolean }, {
        columnEditable: true,
        gridReadOnly: false,
      })) continue;
      out.push({ row: edit.row, colKey: edit.colKey, value: edit.val });
    }
    if (out.length > 0) onCommit(out);
  }, [COLUMNS, editableKeys, onCommit]);

  const getEffectiveRange = useCallback((): GlideRange | null =>
    effectiveGridRange(gridSelectionRef.current, rows.length, COLUMNS.length),
  [rows.length, COLUMNS.length]);

  const onCellsEdited = useCallback((edits: readonly { location: Item; value: EditableGridCell }[]) => {
    if (readOnlyRef.current) return false;
    const editText = (value: EditableGridCell): string | null => {
      if (value.kind === GridCellKind.Text) return value.data;
      if (value.kind === GridCellKind.Boolean) return String(value.data);
      const actionText = actionFieldCellText(value);
      return actionText !== undefined ? actionText : null;
    };
    // A single edit with a multi-cell selection active is a range FILL: write
    // the value across the selection as one commit. Pastes arrive as many
    // edits and are never expanded.
    const firstText = edits.length === 1 ? editText(edits[0].value) : null;
    if (firstText !== null) {
      const range = getEffectiveRange();
      if (range && range.width * range.height > 1) {
        const spread = expandRangeFill(range, COLUMNS, firstText);
        if (spread.length > 1) {
          applyEdits(spread);
          return true;
        }
      }
    }
    const planned: { row: number; colKey: string; val: string }[] = [];
    for (const edit of edits) {
      const text = editText(edit.value);
      // Unhandled cell kinds can be an editor returning its unchanged custom
      // cell (e.g. an imperative picker dismissed untouched). They are never
      // a clear: only text/boolean/action-field shapes carry editable text.
      if (text === null) continue;
      planned.push({
        row: edit.location[1],
        colKey: COLUMNS[edit.location[0]]?.key ?? '',
        val: text,
      });
    }
    applyEdits(planned);
    return true;
  }, [COLUMNS, applyEdits, getEffectiveRange]);

  const handlePaste = useCallback((target: Item, values: readonly (readonly string[])[]) => {
    if (readOnlyRef.current) return false;
    const plan = planGridPaste(
      [target[0], target[1]],
      values,
      rowsRef.current.length,
      COLUMNS,
      gridSelectionRef.current?.current?.range,
    );
    applyEdits(plan);
    return false;
  }, [COLUMNS, applyEdits]);

  const cellSelectableAt = useCallback((row: number, col: number): boolean => {
    const colDef = COLUMNS[col];
    const rowObj = rowsRef.current[row];
    if (!colDef || !rowObj) return true;
    return isGlideCellSelectable(getCellContent(colDef, rowObj, row) as { selectable?: boolean } | null);
  }, [COLUMNS, getCellContent]);

  const handleCopy = useCallback(async () => {
    const range = getEffectiveRange();
    if (!range) return;
    const text = buildCopyText(rows, COLUMNS, range, cellSelectableAt);
    if (text.length > 0) await clipboardWrite(text);
    setContextMenu(null);
  }, [rows, COLUMNS, cellSelectableAt, getEffectiveRange]);

  const handleCut = useCallback(async () => {
    if (readOnlyRef.current) { setContextMenu(null); return; }
    const range = getEffectiveRange();
    if (!range) return;
    const { text, committers } = buildCutPlan(rows, COLUMNS, range, cellSelectableAt);
    if (text.length > 0) {
      await clipboardWrite(text);
      applyEdits(committers.map(c => ({ ...c, val: '' })));
    }
    setContextMenu(null);
  }, [rows, COLUMNS, applyEdits, cellSelectableAt, getEffectiveRange]);

  const handleClear = useCallback(() => {
    if (readOnlyRef.current) { setContextMenu(null); return; }
    const range = getEffectiveRange();
    if (!range) return;
    applyEdits(planGridClear(range, COLUMNS, editableKeys));
    setContextMenu(null);
  }, [COLUMNS, editableKeys, applyEdits, getEffectiveRange]);

  const getPasteTarget = useCallback((): Item | null => {
    const selection = gridSelectionRef.current;
    let cell = selection.current?.cell;
    if (!cell && selection.rows.length > 0) {
      for (let i = 0; i < rowsRef.current.length; i++) {
        if (selection.rows.hasIndex(i)) { cell = [0, i] as Item; break; }
      }
    }
    return cell ?? null;
  }, []);

  const pasteTextAtSelection = useCallback((text: string) => {
    if (readOnlyRef.current) return;
    const cell = getPasteTarget();
    if (!cell) return;
    handlePaste(cell, parseClipboardGrid(text));
  }, [getPasteTarget, handlePaste]);

  const handlePasteFromMenu = useCallback(async () => {
    const text = await clipboardRead();
    if (text) pasteTextAtSelection(text);
    setContextMenu(null);
  }, [pasteTextAtSelection]);

  const onCellContextMenu = useCallback((cell: Item, e: CellClickedEventArgs) => {
    e.preventDefault();
    const [col, row] = cell;
    if (row < 0 || row >= rowsRef.current.length) return;
    setHoverAnnotation(null);
    if (peekStateRef.current) closePeek({ restoreFocus: false });
    setContextMenu({
      x: (e.bounds?.x ?? 0) + (e.localEventX ?? 0),
      y: (e.bounds?.y ?? 0) + (e.localEventY ?? 0),
      row,
      col,
    });
  }, [closePeek]);

  const hasSelection = gridSelection.current?.range !== undefined
    || gridSelection.rows.length > 0
    || gridSelection.columns.length > 0;

  const onGridSelectionChange = useCallback((selection: GridSelection) => {
    setGridSelection(selection);
    if (selectionKey) SELECTION_CACHE.set(selectionKey, selection);
  }, [selectionKey]);

  const renderers = useMemo(
    () => [
      ...KIT_GLIDE_RENDERERS,
      ...controlCellRenderers,
      ...(customRenderers ?? []),
    ],
    [customRenderers],
  );

  /* ── Derived peek / annotation / touch-trigger values ───────────────────── */
  const peekContent = peekState && renderPeek ? renderPeek(peekState.row, peekState.colKey) ?? null : null;
  const peekAnnotations = peekState && getCellAnnotations
    ? getCellAnnotations(peekState.row, peekState.colKey)
    : null;
  const peekAnnotationSummary = summarizeGlideAnnotations(peekAnnotations);
  const peekColumnLabel = peekState ? COLUMNS.find(c => c.key === peekState.colKey)?.label ?? peekState.colKey : '';
  const peekTitle = peekState
    ? peekLabel?.(peekState.row, peekState.colKey) ?? `${peekColumnLabel || 'Cell'} preview`
    : '';
  const selectedAnnotations = selectedRow != null && selectedColKey && getCellAnnotations
    ? getCellAnnotations(selectedRow, selectedColKey)
    : null;
  const selectedAnnotationSummary = summarizeGlideAnnotations(selectedAnnotations);
  const selectedColumnLabel = selectedColKey ? COLUMNS.find(c => c.key === selectedColKey)?.label ?? selectedColKey : '';
  const canPeekSelected = selectedRow != null && selectedColKey != null
    && renderPeek?.(selectedRow, selectedColKey) != null;
  const showTouchPeek = IS_TOUCH_CAPABLE && !peekState && canPeekSelected && touchPeekBounds != null;
  const touchPeekLabel = selectedRow != null && selectedColKey && peekLabel
    ? peekLabel(selectedRow, selectedColKey)
    : 'Preview selected cell';
  const hoverAnnotationColumnLabel = hoverAnnotation
    ? COLUMNS.find(c => c.key === hoverAnnotation.colKey)?.label ?? hoverAnnotation.colKey
    : '';
  const menuPeekColKey = contextMenu ? COLUMNS[contextMenu.col]?.key ?? null : null;
  const menuPeek = contextMenu && menuPeekColKey && renderPeek?.(contextMenu.row, menuPeekColKey) != null
    ? { row: contextMenu.row, colKey: menuPeekColKey }
    : null;
  const viewportWin = currentDocument?.defaultView ?? (typeof window !== 'undefined' ? window : null);
  const viewportWidth = viewportWin?.innerWidth ?? 1024;
  const viewportHeight = viewportWin?.innerHeight ?? 768;
  const touchTriggerOrigin = useOverlayOrigin(null, currentDocument);
  const peekTriggerH = tokens.menu.touchTarget;
  const peekTriggerW = Math.max(78, 56 + tokens.meta.mdFs * 2);
  const touchTriggerLeft = touchPeekBounds
    ? Math.min(Math.max(8, touchPeekBounds.x + touchPeekBounds.width - peekTriggerW), Math.max(8, viewportWidth - peekTriggerW - 8))
    : 0;
  const touchTriggerBelow = touchPeekBounds ? touchPeekBounds.y + touchPeekBounds.height + 4 : 0;
  const touchTriggerTop = touchPeekBounds
    ? (touchTriggerBelow + peekTriggerH + 8 <= viewportHeight - 8
      ? touchTriggerBelow
      : Math.max(8, touchPeekBounds.y - peekTriggerH - 8))
    : 0;
  const touchTriggerPoint = localOverlayPoint(
    { x: touchTriggerLeft, y: touchTriggerTop },
    touchTriggerOrigin,
  );

  return (
    <MenuDensityProvider density="compact">
    <div
      ref={wrapperRef}
      className={`relative ${className}`}
      {...(dataAttr ? { [dataAttr]: '' } : {})}
      {...(headerless ? { 'data-glide-no-header': '' } : {})}
      data-glide-sheet={mode}
      data-glide-height-mode={heightMode}
      /* A content-height sheet fits its rows exactly; it must never scroll.
         Safari (always-visible scrollbars) otherwise latches BOTH scrollbars on
         after a row is added: the vertical bar steals width, the horizontal bar
         steals height, and neither clears. */
      {...(heightMode !== 'fill' && !scrollableY ? { 'data-glide-fit': '' } : {})}
      style={{
        ...(fills ? { display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 } : null),
        // Shared canvas chrome tokens: the header face + accent for DOM chrome
        // (header bands and section frames around the canvas).
        ...glideChromeCssVars(theme, theme.accentColor),
      } as React.CSSProperties}
      onClickCapture={e => {
        /* Glide focuses its canvas on the next animation frame; on WebKit a
         * click followed immediately by an arrow key can deliver that key to
         * the body first. Focus the canvas synchronously for grid-surface
         * clicks only (never controls/inputs inside the sheet), so the
         * first key of the action-focus model lands on the grid. */
        const target = e.target as Element | null;
        if (!target || typeof target.closest !== 'function') return;
        if (!target.closest('[data-testid="data-grid-canvas"], .dvn-scroller')) return;
        if (target.closest('input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="button"]')) return;
        const active = target.ownerDocument.activeElement as HTMLElement | null;
        if (active && typeof active.matches === 'function'
          && active.matches('input, textarea, select, [contenteditable="true"], [contenteditable=""]')) return;
        gridRef.current?.focus();
      }}
      onFocus={e => {
        if (isGridFocusNode(e.target)) setGridFocused(true);
      }}
      onBlur={e => {
        const next = e.relatedTarget as Node | null;
        const inside = !!next && (
          wrapperRef.current?.contains(next)
          || gridPortalRef.current?.contains(next)
          || peekPanelRef.current?.contains(next)
        );
        // Blur out of THIS grid canvas (including the overlay editor or any
        // other control, or another sheet's canvas) resets the active painted
        // action and focus paint.
        const nextInGrid = isGridFocusNode(next) && !!wrapperRef.current?.contains(next);
        if (!nextInGrid) {
          setGridFocused(false);
          actionFocus.reset();
        }
        if (peekStateRef.current && !inside) closePeek({ restoreFocus: false });
        if (!inside) setHoverAnnotation(prev => (prev ? null : prev));
        if (!deselectOnBlur) return;
        // Focus moving to the overlay editor (portaled) or another node inside
        // this sheet is still "inside" — keep the selection.
        if (inside) return;
        clearSelection();
      }}
      onPasteCapture={e => {
        if (disableClipboard || !ownsClipboard(e)) return;
        const text = e.clipboardData.getData('text/plain');
        if (!text) return;
        e.preventDefault();
        e.stopPropagation();
        pasteTextAtSelection(text);
      }}
      onKeyDownCapture={e => {
        if (!disableClipboard && (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey) {
          const key = e.key.toLowerCase();
          if ((key === 'c' || key === 'x' || key === 'v') && ownsClipboard(e)) {
            e.preventDefault();
            e.stopPropagation();
            if (key === 'c') void handleCopy();
            else if (key === 'x') void handleCut();
            else void handlePasteFromMenu();
            return;
          }
        }
        if (onCellKeyDown) {
          const target = e.target as Element | null;
          const inField = target?.closest?.('input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="listbox"]');
          const selection = gridSelectionRef.current?.current?.cell;
          if (!inField && selection && onCellKeyDown(selection, e.key, e)) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
        }
        // Painted cell actions: Left/Right move between actions inside a
        // focused multi-action cell (releasing at the boundaries), Up/Down
        // reset and stay grid navigation, Enter/Space activate the active
        // action, Escape resets only when active > 0. Tab is never touched.
        {
          const target = e.target as HTMLElement | null;
          const inControl = target?.closest?.('input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="dialog"], [role="listbox"], [role="option"]');
          if (!inControl && actionLabels.length > 1 && actionFocus.handleKeyDown(e)) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
        }
        // Space-hold peek (RM-473): only on an eligible focused non-editable
        // data cell; never intercepts typing, checkboxes, disclosure controls
        // or menu keys. Document-capture Esc/Space release closes it.
        if (e.key === ' ' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const target = e.target as HTMLElement | null;
          if (target?.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"]')) {
            // interactive control / editor owns Space
          } else if (!peekStateRef.current) {
            const selection = gridSelectionRef.current?.current?.cell;
            if (selection && canSpacePeekCell(selection)) {
              const colDef = COLUMNSRef.current[selection[0]];
              if (colDef) {
                e.preventDefault();
                e.stopPropagation();
                openPeekAt(selection[1], colDef.key, 'hold');
                return;
              }
            }
          }
        }
        // Alt+Enter on an editable action-field cell opens its action (details)
        // without stealing plain Enter/double-click/type-to-edit from text.
        if (e.key !== 'Enter' || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const selection = gridSelectionRef.current?.current?.cell;
        if (!selection) return;
        const content = getCell(selection);
        if (!isKitActionFieldCell(content) || !content.data.action) return;
        e.preventDefault();
        e.stopPropagation();
        content.data.action.onActivate?.();
        requestAnimationFrame(() => gridRef.current?.updateCells([{ cell: selection }]));
      }}
      onKeyUpCapture={e => {
        if (e.key === ' ' && peekStateRef.current?.mode === 'hold') {
          e.preventDefault();
          e.stopPropagation();
          closePeek({ restoreFocus: false });
        }
      }}
      onPointerLeave={() => {
        const prev = hoveredCellRef.current;
        hoveredCellRef.current = null;
        setHoverAnnotation(prevHover => (prevHover ? null : prevHover));
        if (prev == null) return;
        if (effectiveHoverMode === 'none') return;
        const damage: { cell: Item }[] = [];
        if (effectiveHoverMode === 'cell') damage.push({ cell: [prev.col, prev.row] });
        else for (let c = 0; c < COLUMNS.length; c++) damage.push({ cell: [c, prev.row] });
        gridRef.current?.updateCells(damage);
      }}
    >
      <div
        ref={sizeRef}
        /* Native touch pan/pinch stays with the browser; selection handles
           override with their own touch-action. */
        style={{
          touchAction: 'manipulation',
          ...(fills ? { flex: '1 1 0%', minHeight: 0 } : null),
        }}
      >
        {rows.length === 0 && emptyLabel && !onAddRow ? (
          <div className="px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]">{emptyLabel}</div>
        ) : gridWidth > 0 ? (
          <DataEditorWithRowDetails
            ref={gridRef}
            // A sticky trailing add-row paints over the rows behind it: end
            // the row-detail band above it so details never render under it.
            rowDetailBottomInset={onAddRow && addRowSticky ? rowH : 0}
            clearSelectionOnOutsideClick={clearSelectionOnOutsideClick}
            onSelectionCleared={notifySelectionCleared}
            pickerInputMode={pickerInputMode}
            flashOnChange={flashOnChange}
            getRowKey={rowKeyOf}
            width={Math.max(120, Math.floor(gridWidth) - 1)}
            height={gridHeight}
            columns={glideColumns}
            rows={rows.length}
            getCellContent={getCell}
            onCellsEdited={onCellsEdited}
            keybindings={sheetKeybindings}
            provideEditor={provideEditor}
            {...escapeCancel}
            onCellActivated={handleCellActivated}
            getCellsForSelection={true}
            getStickyRowAncestors={stickyRowAncestors}
            getStickyRowPush={stickyRowPush}
            gridSelection={gridSelection}
            onGridSelectionChange={onGridSelectionChange}
            theme={gridTheme}
            tableOutline={tableOutline}
            onVisibleRegionChanged={(range, _tx, _ty, extras) => {
              visibleRegionRef.current = {
                x: range.x,
                y: range.y,
                width: range.width,
                height: range.height,
                freezeRegions: extras?.freezeRegions,
              };
              const peek = peekStateRef.current;
              if (peek) {
                const bounds = measureCellBounds(peek.row, peek.colKey);
                if (!bounds) closePeek({ restoreFocus: false });
                else if (
                  bounds.x !== peek.bounds.x || bounds.y !== peek.bounds.y
                  || bounds.width !== peek.bounds.width || bounds.height !== peek.bounds.height
                ) {
                  setPeekState({ ...peek, bounds });
                }
              }
              measureTouchPeek();
              setHoverAnnotation(prev => (prev ? null : prev));
            }}
            rowHeight={rowH}
            {...(detailsEnabled ? {
              getRowDetailHeight,
              getRowDetailKey: rowKeyOf,
              renderRowDetail: renderRowDetailForRow,
              onRowDetailHeights: handleRowDetailHeights,
              detailLayoutRevision,
            } : {})}
            headerHeight={headerH}
            drawHeader={drawHeader}
            drawCell={drawCell}
            {...(onColumnMoved ? { onColumnMoved: handleColumnMoved } : {})}
            {...(onColumnProposeMove ? { onColumnProposeMove: handleColumnProposeMove } : {})}
            {...(onColumnResize ? { onColumnResize: handleColumnResize } : {})}
            onCellClicked={onCellClicked}
            onItemHovered={onItemHovered}
            onCellContextMenu={onCellContextMenu}
            customRenderers={renderers}
            editOnType
            rangeSelect="rect"
            cellActivationBehavior="double-click"
            fillHandle={fillHandle && !readOnly}
            portalElementRef={gridPortalRef as React.RefObject<HTMLElement>}
            overlayBridge={overlayBridge ?? undefined}
            minColumnWidth={1}
            maxColumnWidth={10000}
            overscrollY={overscrollY}
            freezeColumns={freezeColumns}
            smoothScrollX={smoothScroll}
            smoothScrollY={smoothScroll}
            {...(rowMarkers ? { rowMarkers } : {})}
            {...(onAddRow ? {
              trailingRowOptions: { hint: addRowHint ?? 'Add row', sticky: addRowSticky },
              onRowAppended: () => { onAddRow(); },
            } : {})}
          />
        ) : (
          <div style={{ height: gridHeight }} />
        )}
      </div>

      <div aria-live="polite" data-glide-annotation-live="" style={VISUALLY_HIDDEN}>
        {selectedAnnotationSummary.items.length > 0
          ? `${selectedColumnLabel ? `${selectedColumnLabel}: ` : ''}${selectedAnnotationSummary.text}`
          : ''}
      </div>

      <div aria-live="polite" aria-atomic="true" data-glide-action-live="" style={VISUALLY_HIDDEN}>
        {actionFocus.announcement}
      </div>

      {showTouchPeek && touchPeekBounds && (
        <TouchButton
          data-glide-peek-trigger=""
          aria-label={touchPeekLabel}
          style={{
            position: 'fixed',
            left: touchTriggerPoint.x,
            top: touchTriggerPoint.y,
            zIndex: 9998,
            minHeight: peekTriggerH,
            padding: `0 ${tokens.meta.gap}px`,
            fontSize: tokens.meta.mdFs,
          }}
          className="inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]"
          onPointerDown={e => e.stopPropagation()}
          onClick={e => {
            e.stopPropagation();
            if (selectedRow != null && selectedColKey) openPeekAt(selectedRow, selectedColKey, 'pinned');
          }}
        >
          <Eye style={{ width: tokens.toolbar.glyph, height: tokens.toolbar.glyph }} aria-hidden="true" />
          Preview
        </TouchButton>
      )}

      <GlidePeekOverlay
        open={!!peekState && !!peekContent}
        anchorRect={peekState ? { left: peekState.bounds.x, top: peekState.bounds.y, width: peekState.bounds.width, height: peekState.bounds.height } : null}
        anchorRef={wrapperRef}
        label={peekTitle}
        interactive={peekState?.mode === 'pinned'}
        onClose={() => closePeek({ restoreFocus: true })}
        dataAttr="data-glide-peek"
        testId="glide-peek-overlay"
        panelRef={peekPanelRef}
        mode={mode}
      >
        {peekAnnotationSummary.items.length > 0 && (
          <div className={peekContent ? 'mb-2 border-b border-[color:var(--ui-border)] pb-2' : ''}>
            <GlideAnnotationSummaryView summary={peekAnnotationSummary} compact />
          </div>
        )}
        {peekContent}
      </GlidePeekOverlay>

      <GlidePeekOverlay
        open={!!hoverAnnotation && !peekState}
        anchorRect={hoverAnnotation ? {
          left: hoverAnnotation.bounds.x,
          top: hoverAnnotation.bounds.y,
          width: hoverAnnotation.bounds.width,
          height: hoverAnnotation.bounds.height,
        } : null}
        anchorRef={wrapperRef}
        label={`Annotations for ${hoverAnnotationColumnLabel}`}
        interactive={false}
        dataAttr="data-glide-annotation-hover"
        role="tooltip"
        mode={mode}
      >
        {hoverAnnotation && <GlideAnnotationSummaryView summary={hoverAnnotation.summary} compact />}
      </GlidePeekOverlay>

      <ContextMenu
        open={!!contextMenu}
        x={contextMenu?.x ?? 0}
        y={contextMenu?.y ?? 0}
        onClose={() => setContextMenu(null)}
        theme={mode}
      >
        {menuPeek && (
          <>
            <ContextMenuItem
              onClick={() => {
                const target = menuPeek;
                setContextMenu(null);
                openPeekAt(target.row, target.colKey, 'pinned');
              }}
              icon={<Eye className="w-3.5 h-3.5" />}
            >
              Preview
            </ContextMenuItem>
            <ContextMenuDivider />
          </>
        )}
        <ContextMenuItem onClick={() => void handleCopy()} icon={<Copy className="w-3.5 h-3.5" />} disabled={!hasSelection}>
          Copy
        </ContextMenuItem>
        <ContextMenuItem onClick={() => void handlePasteFromMenu()} icon={<ClipboardPaste className="w-3.5 h-3.5" />} disabled={readOnly || disableClipboard}>
          Paste
        </ContextMenuItem>
        <ContextMenuItem onClick={handleClear} icon={<Trash2 className="w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" />} disabled={!hasSelection || readOnly}>
          Clear
        </ContextMenuItem>
        <ContextMenuDivider />
        <ContextMenuItem onClick={() => void handleCut()} icon={<Scissors className="w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" />} disabled={!hasSelection || readOnly}>
          Cut
        </ContextMenuItem>
      </ContextMenu>
    </div>
    </MenuDensityProvider>
  );
};

export default GlideSheet;
