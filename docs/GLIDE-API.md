# Glide API reference — `GlideSheet`, cells, editors, exports

Status: **read before wiring a host grid or changing a cell factory.** This is
the field-level reference for `src/glide/**`; behavior, wiring, the DOM rules
and the fork live in `docs/GLIDE.md`.

## Editing, statistics, formulas, ghosts & date/time APIs

The kit's shared editing/data primitives live in **`docs/GLIDE-EDITING.md`**
(roadmaps 466/468/469/471/477): edit transactions + session controller
(`editTransactions.ts`), headless selection statistics + optional
`SelectionStatsBar` (`selectionStats.ts`, `SelectionStatsBar.tsx`),
formula input/browser/reference decorations (`formulaEditing.ts`,
`FormulaInput.tsx`, `FormulaBrowser.tsx` — inline row or anchored preview
popover, wrap/auto-grow inline-grid core, host keyboard/selection hooks, and
the simple or three-pane book browser), ghost values (`ghostValues.ts`,
`GhostValueText.tsx`) and typed date/clock/duration adapters + typed-math
preview/plans (`dateTimeEntry.ts`). All are root `@gabriel/ui-kit` exports;
`GlideSheet` stays the grid wrapper documented below.

### Overlay geometry (root exports)

Raw fixed overlays position in a measured containing-block **space** (origin
AND scale — WebKit pinch/pan shifts it, CSS `zoom`/transforms scale it), never
an assumed `0,0`/1×. `src/overlayGeometry.ts` is exported from the root:
- `overlayOriginFromRect(rect, clientLeft?, clientTop?)` — padding-box origin of a layer.
- `overlaySpaceFromRect(rect, probeSize?, clientLeft?, clientTop?)` — origin + CSS scale from a measured probe rect (`client = origin + local * scale`).
- `localOverlayPoint(target, origin, scale?)` / `overlayViewportPoint(local, origin, scale?)` — client ↔ local conversion (identity at 100% zoom).
- `readOverlayOrigin(portal?)` / `overlayLocalPoint(target, portal?)` — legacy origin-only helpers (explicit positioned/fixed portal, else a per-ownerDocument fixed probe; iframe/popout-safe).
- `readOverlaySpace(host?, doc?, position?)` / `useOverlaySpace(host?, doc?, position?)` — measure a fixed/absolute probe inside the overlay's own parent (the real containing block); the hook re-measures on window resize + `visualViewport` scroll/resize with SSR-safe cleanup.
- `localOverlayViewportBox(space, usable, doc, win)` — translate `readFrame().usable` into the overlay's local CSS space, handling WebKit's visual-viewport-relative client rects.

Raw fixed writers use the measured space. Floating UI surfaces go through
`localOverlayPlatform` in `useDropdownPosition.ts` (DropdownMenu, SearchMenu,
FormulaPreviewPopover, GlidePeekOverlay, FloatingChrome, Tooltip): it supplies
the anchor rect and usable boundary in the panel's local CSS space and returns
local left/top — so WebKit's fixed-strategy visual-offset quirk and a Radix
popper wrapper's containing block can never double-shift, and normal 100% zoom
is the identity. Never apply a second portal subtraction or post-hoc viewport
clamp on top.

## `GlideSheet`

`columns` is `{ key, label, width, align?, trailingRowOptions? }[]`. `align`
centres the HEADER and the overlay editor; a cell still sets its own
`contentAlign` (`textCell(value, { align })`). `trailingRowOptions.hint` puts a
per-column hint on the trailing add row.

| Prop | Default | Notes |
| --- | --- | --- |
| `columns`, `rows`, `getCellContent` | required | `getCellContent(col, row, rowIndex)` returns one `GridCell`. |
| `onCommit(edits)` | required | One call per edit / fill / paste / cut / clear → one undo entry. |
| `editableKeys` | required | `ReadonlySet<string>` of column keys that accept writes; paste/fill/clear skip the rest. |
| `readOnly` | `false` | Forces every cell `readonly` + no overlay (Glide has no grid-level flag). |
| `emptyLabel` | — | Empty-state message; only when `rows.length === 0` and `onAddRow` is unset. |
| `baseRowHeight` / `baseHeaderHeight` | `28` / `30` | Base px before vertical spacing. `baseHeaderHeight={0}` is the single-cell shape (see below). |
| `fontSize` | `12` | Canvas font size. |
| `baseFontSize` | — | Opt-in font-tracked vertical spacing: rows/headers scale by `fontSize / baseFontSize` (rounded px). Omit to keep base heights unchanged. |
| `heightScale` | — | Explicit vertical density multiplier for `baseRowHeight` / `baseHeaderHeight` (e.g. `0.9` tighter, `1.15` roomier); wins over `baseFontSize`. Use `glideVerticalMetrics()` for host-side layout maths. |
| `heightMode` | `'content'` | `content` fits all rows. `fill` measures its flex/definite-height parent and scrolls rows inside Glide with the header pinned (set a height on the parent; explicit `height` / `visibleRows` win); exposes `data-glide-height-mode`. |
| `visibleRows` | — | Row cap: exactly header + N complete rows (scaled by vertical metrics), remaining rows scroll inside Glide; takes precedence over `heightMode="fill"` and exposes full rows only. |
| `wrapHeaders` | `false` | Wraps header titles inside their column. |
| `dataAttr` | — | Sets an empty DOM attribute on the wrapper (specs/scoping), e.g. `data-glide-single-text`. |
| `className` | `''` | Extra wrapper classes. |
| `editors` | — | Per-column `GlideColumnEditor` (text / select). |
| `getEditor(row, colKey)` | — | Per-cell editor; wins over `editors`. |
| `customRenderers` | — | Extra Glide renderers, appended AFTER the kit badge/field + control renderers. |
| `onCellClick(cell, event)` | — | Raw Glide cell click (the host's chance to react to any cell). |
| `onCellActivated(cell, event)` | — | Enter/Space/double-click/type-to-edit hook; a painted glyph fires its action first (multi-action cells consume Enter/Space in the action handler and fire the ACTIVE action — see Painted action keyboard focus), a picker is left to Glide. |
| `selectionKey` | — | Per-window selection memory that survives a remount. |
| `themeOverrides` | — | Merged over the kit canvas theme. Pass the same object to a wrapping `GlideTableSection` so its header band matches an overridden `bgHeader`/`textHeader`. |
| `getRowThemeOverride(row)` | — | `Partial<Theme>` row band (`bgCell`, `bgCellMedium`, `textDark`, …) merged over the row's DATA cells; return `undefined` for off / out-of-range / trailing add-row. Applied per cell (not Glide's native prop) so the numbered row-marker gutter stays neutral; the hovered cell uses `bgCellMedium` when present, an explicit cell background wins, and `glideRowTheme({ background, color })` maps a scene style to the three keys. |
| `fillHandle` | `true` | Drag-fill handle; always off when `readOnly`. |
| `disableClipboard` | `false` | Disables paste interception + Cmd/Ctrl C/X/V shortcuts (a grid inside another grid's editor). Context-menu Paste is disabled too; Copy/Cut stay available. |
| `clearSelectionOnOutsideClick` | `true` | `boolean \| ((target: Element) => boolean)`. Default clears the whole selection on a primary tap/click outside the grid surface (and fires `onSelectionCleared`); `false` retains it for an inspector; a predicate receives the pressed target and returns whether that target clears. Owned menus/overlays/editors and the grid itself never clear; an outside gesture while an editor is open defers until the editor closes. |
| `onSelectionCleared` | — | Fires whenever the grid clears its selection (outside tap/click, Escape/clear key, out-of-bounds click, `api.clearSelection()`, `deselectOnBlur`). |
| `onColumnProposeMove(fromKey, toKey)` | — | Optional header-drag guard: return `false` to reject the proposed drop (e.g. locked/frozen boundary). Receives stable `GlideSheetColumn.key` values. |
| `onColumnMoved(fromKey, toKey)` | — | Optional header-drag commit; setting it enables dragging column headers. Called ONCE on drop with the source/target `GlideSheetColumn.key` (row-marker gutter excluded) — wire to `reorderColumn(fromKey, toKey)`. The grid repaints when the host returns reordered `columns`. |
| `overscrollY` | — | Extra scrollable space past the last row (see Bottom space). |
| `apiRef` | — | Receives the `GlideSheetApi`. |
| `height` | content height | Fixed px viewport → vertical scroll; omit for a content-height sheet (`data-glide-fit`) or `heightMode="fill"`. |
| `scrollable` | `false` | Keep declared widths + scroll horizontally. |
| `freezeColumns` | `0` | Requested leading data columns. A narrow grid releases pins from the right until the next column has room to scroll. Row markers stay pinned. The requested count returns when space permits. |
| `rowMarkers` | — | `{ kind: 'number' \| 'clickable-number' \| 'both', width?, startIndex? }`. |
| `onAddRow` | — | Enables Glide's trailing add row; the host appends the row. |
| `addRowHint` | `'Add row'` | Global hint; a column's `trailingRowOptions.hint` overrides its cell. |
| `addRowSticky` | `false` | Pins the trailing add row to the viewport bottom (see Bottom space); constrained grids may release it (patch 26). |
| `smoothScroll` | `false` | Glide's `smoothScrollX/Y` (pixel, not cell-snap). |
| `deselectOnBlur` | `false` | Drop the selection when focus leaves the sheet; the overlay editor counts as inside. |
| `hoverMode` | `cell` | Decorative hover policy: `none` \| `cell` \| `row` (`DEFAULT_GLIDE_HOVER_MODE = 'cell'`; `row`/`none` are opt-ins). Off removes hover paint only — focus, click, tooltips and touch keep working. |
| `pickerInputMode` | `'search'` | `'search' \| 'select-only'` (fork patch 23). Forwarded to Glide/custom editors as `pickerInputMode`: `select-only` opens the picker panel with a read-only input — no text entry, search or create-from-typed, while existing values select/commit/cancel and Escape + keyboard navigation keep working. Unrelated text editors and read-only/locked cells are unchanged; hosts with a keyboard-off toggle use `select-only`. |
| `flashOnChange` | `true` | Native staggered change flash (also on fork `DataEditor`) for visible values updated by external/peer/derived changes: observes cells on the render path (no extra host `getCellContent` calls), stamps `lastUpdated`/`flashDuration` in 60ms-decayed waves across visible cells, excludes direct edits from `onCellsEdited`/`onCellEdited`, preserves explicit host `lastUpdated` without double-stamping, re-baselines on scroll/resize and uses stable row keys + column ids through reorder, and collapses to one immediate wave under `prefers-reduced-motion`. `false` opts out; intended for raw `DataEditor`/`GlideSheet` hosts that want native flash without Lemon's app-level flash map. |
| `stickyRowAncestors(topRow, totalRows)` | — | Ordered sticky ancestor row indexes pinned under the column headers (fork patch 15): capped to half the body height and released in constrained grids (patch 26), hit-tests/focuses/actions the real rows, mirrors focus/range outlines + dead-end bump, exposes `data-glide-sticky-rows`. |
| `stickyRowPush(pinnedRow, topRow, totalRows)` | — | Sibling push-out lookup for sticky ancestors (RM-472): return the next sibling row index that pushes `pinnedRow` up as it reaches the band (clamped bottom, earlier pinned rows clip over it, visible-slice hit testing falls through to body rows); omit/null keeps it pinned. External bounds of a clipped pin use its visible slice, and a fully hidden pin falls back to its body row. |
| `onColumnResize(colKey, width)` | — | Native header-edge resize hook (RM-465): receive the stable column key + new rendered width and persist it in the host's width map. |
| `getRowKey(row)` | row index | Stable key per data row (RM-465); expansion + measured detail heights and native `flashOnChange` identity follow keys through sort/filter/reorder. |
| `expandedRowKeys` | — | `ReadonlySet<string>` of open row keys (host-owned). Enables row-detail geometry when `renderRowDetail` is also set and at least one row is open (collapsed sheets keep numeric fast paths). |
| `renderRowDetail(row, key)` | — | Returns the controlled detail node for an expanded row (`null` = none). Wrap it in the host's `role="region"` + id/`aria-labelledby` element. |
| `rowDetailEstimate` | `56` | Detail height (px) used until ResizeObserver measures the content. |
| `rowDetailRevision` | — | String/number revision: changing it invalidates the cached detail heights (content revision). Width changes invalidate automatically. |
| `pendingDraftRow(row, rowIndex)` | — | Opt-in RM-467: true for local draft rows; paints the tinted draft band (host `getRowThemeOverride` wins) + inset dashed perimeter across the row. Existing consumers are unchanged. |
| `onCellKeyDown(cell, key, event)` | — | Opt-in grid capture hook before Glide handles a key (never overlay editors/menus). Return true to consume (e.g. Enter confirms / Escape discards the selected draft row). |

`GlideSheetApi` (via `apiRef`): `openCellEditor(row, colKey)` (the double-click
path), `getCellBounds(row, colKey)` (viewport rect for lane clicks/anchors),
`selectCell(row, colKey)` (moves + focuses + scrolls; used after a row delete),
`clearSelection()` (drops it; the grid keeps focus).

`GlideSheetColumn` also accepts `role?: GlideCellRole` (`calculated` paints the header `ƒ` cue and adds the ARIA description). `align: 'right'` right-aligns the painted header title (the host still sets per-cell `contentAlign`).

### Native touch (fork patch 22)

The fork owns the touch gesture contract in `touch-gesture.js`,
`touch-selection-handles.js` (`-geometry.js`) and `use-outside-selection.js`;
`GlideSheet` inherits it with no host wiring. A pen contact (including
Apple Pencil) follows the finger path for taps, holds and range handles.

- **One finger, stationary:** a touch gesture qualifies only when one finger
  stays within the 10px movement threshold and has not been cancelled. Native
  scrolling and pinch stay with the browser (`touchmove` is never prevented);
  movement past the threshold, a second finger/pinch, `pointercancel`/
  `touchcancel`, Escape, blur or scroll takes over abort with no selection,
  activation, menu or hover callbacks. A qualified tap is delivered as a
  synchronous down/up pair at release.
- **Tap selects, re-tap edits:** the first tap selects the cell; tapping the
  same selected cell edits it — whether the second tap is slow or a fast
  double-tap — and opens the editor synchronously inside the release gesture
  (patch 21). A fast double-tap on a different cell selects and edits that
  cell once; a single tap on a different cell never activates it. A painted
  button/picker lane activates on the first tap (selection runs before the
  click/activation handler).
- **Hold:** holding a data cell for 500ms opens its context menu once while the
  contact is still down; late native `contextmenu`/click events are suppressed.
  An unselected cell is selected first; holding inside an existing selection
  preserves focus and range.
- **Range handles:** handles render only for a touch- or pen-originated selection
  and only in directions where the range can still extend: left when `range.x >
  minCol`, right when the range's right edge is before `maxCol`, top when
  `range.y > 0`, bottom when its bottom edge is before `maxRow`. The first cell
  therefore shows only right/bottom, an interior cell shows all four, and once
  a drag reaches a logical limit that edge's handle disappears while the
  opposite edge remains available (and can be dragged back or extended). A
  whole row selected via the row marker gets vertical grips (top/bottom), a
  whole column selected via the header gets horizontal grips (left/right), and
  corner select-all gets none. Trailing action-only columns are excluded from
  range resizing (the right
  edge stops at the last real data column), and tapping a single action-only
  glyph cell runs its action once without selecting or showing handles; a
  normal data body — including a painted picker's value area — selects and
  shows them. At rest each
  `[data-glide-touch-handle="top|right|bottom|left"]` visual is a short rounded
  translucent stroke parallel to its edge (horizontal for top/bottom, vertical
  for left/right); pressing/dragging turns it into a solid dot in place (no
  stem or offset) and release returns the stroke. The hit target is a generous
  ~44×22px band (11px outward plus a corner-trimmed 11px inner tab) and stays
  stable independently of the resting/active visual (the visual may live in a
  child element or pseudo-element), carved around painted control rects
  (`getControlRects`) and action-only cells so their taps stay live; a grip
  anywhere in the remaining band — not only on the stroke — starts the drag,
  while tapping a neighbouring cell body still selects that cell normally. Only
  the outside hit bands start a resize;
  dragging an edge resizes the current range through the normal selection
  callback (the opposite edge anchors; crossing flips the range), while a
  second finger/pinch, Escape, `touchcancel` or blur cancels and restores the
  original range. Handles are hidden while an editor is open and after
  mouse or keyboard input. During a real scroll — including momentum —
  handles are hidden/inert and reappear aligned to the selected cell's new
  bounds once scrolling settles. On WebKit the grid scroll surface and the
  selected ARIA mirror compute `user-select: none` (no blue text selection
  during touch); a context hold leaves no document selection, while overlay
  editor text remains selectable.
- **Outside clear:** `clearSelectionOnOutsideClick` defaults to `true` and
  accepts `false` or a predicate (`target => …`). Taps/clicks outside the grid
  surface clear the selection and fire `onSelectionCleared`; owned menus,
  popovers, dialogs and editors do not. A predicate lets a host retain the
  selection for its toolbar/inspector controls (Lemon uses this for the
  Breakdown toolbar, Budget rail/inspector and GlideShell toolbar).

### Overlay bridge and `KeyboardViewportPage` (patch 20)

`GlideSheet` mounts its own `[data-glide-overlay-layer]` and creates
`createGlideOverlayBridge(layer, wrapperRef)` for its overlay editor by
default; raw `DataEditor` callers that omit `overlayBridge` get the same
default bridge from the pure `@gabriel/ui-kit/glide-overlay` entry when the
portal is a connected element in the grid's document (the scroller ref is the
owner host, so the grid's `.dvn-scroller` is never scrolled). An explicit
`overlayBridge` prop wins; invalid/disconnected/cross-document portals and
explicit `null` keep patch 18's padding-box placement.

The bridge is the single active-editor coordinator: while the keyboard
viewport is unsettled it follows the live cell; at the quiet settle it
reconciles only the page's own scroll container (nearest scrollable page
container up to a modal boundary, otherwise the document scroller; never
`.dvn-scroller`) by the minimal upward shortfall, remeasures the live cell and
applies the residual above-keyboard clamp with one 12px gap. Hosts wrap a
full-screen editable page in the root-exported `KeyboardViewportPage` — at
rest it is the ordinary full-viewport shell; while the keyboard actually
occludes the active editor its outer `[data-keyboard-viewport-page]` box
keeps the layout width and loses only the keyboard occlusion in height.
At pinch zoom the page stays at rest, even with the keyboard open. The
bridge leaves native pan alone and clamps only the editor. Inner
content keeps the natural page height, so toolbar and grid scroll together.
Pure pinch-zoom and modals never activate it. No separate grid keyboard-reveal
hook is needed: the bridge derives its target from the live cell rect.

### Responsive Glide theme (`useGlideTheme`)

`useGlideTheme(fontSize, overrides)` returns `{ theme, cellColors, mode,
fontSize, bumped }`. On a coarse pointer with `coarseScale > 0` it sets the
canonical Glide track: effective type `max(hostFontSize, glide.fontSize)`,
`glideControlLane = menu.touchTarget` (24→44), `glideAnnotationLane`
(26→46), `glideGlyphSize` (14→18), `glideMetaFontSize` (10→12),
`glideSmallFontSize` (9→11) and cell padding 8/4→10/6. At scale 0 and on fine
pointers the host's `fontSize` and padding are untouched. `GlideSheet` passes
`tokens.glide.rowHeight`/`headerHeight` as metric floors only while bumped, so
host font scaling never compounds with the coarse track.

`createGlideTheme(options)` accepts the same explicit options (`fontSize`,
`mode`, `accent`, `controlLane`, `annotationLane`, `glyphSize`,
`metaFontSize`, `smallFontSize`, `cellHorizontalPadding`, `cellVerticalPadding`,
`overrides`). Hosts that call `createGlideTheme` directly should pass
`controlLane: menu.touchTarget` (or use `useGlideTheme`) — `resolveControlLane`
only scales lanes that are `undefined` or equal the factory fallback.
`glideVerticalMetrics` accepts optional `minRowHeight`/`minHeaderHeight`
floors (omit for pure font/height scaling).

### Published `@gabriel/ui-kit/glide-sheet` entry (RM-465)

Exports `GlideSheet`, `GlideTableSection` (optional header/footer embedded card
with one native frame; `themeOverrides?: Partial<Theme>` keeps its band on the
same resolved canvas header as the sheet), `glideHeaderChrome` (+
`GlideHeaderChrome`; also on root and `glide-controls`), `glideRowCap` +
`glideVerticalMetrics` + `GLIDE_DEFAULT_ROW_HEIGHT`/`GLIDE_DEFAULT_HEADER_HEIGHT`/`GLIDE_DEFAULT_FONT_SIZE`,
`RowDisclosureButton` (`{ expanded, controlsId, label, onToggle, id?, testId?,
buttonRef?, className? }` — `aria-label="Expand|Collapse <label>"`,
`aria-expanded`, `aria-controls`), `textCell`/`staticCell`/`seededTextCell`/
`withGlideCellTint`/`withGlideCellSelectable`, `GridCellKind`, the Glide
cell/grid types and `GlideSheetColumn`/`GlideSheetEdit`/`GlideRange`/
`GlideSheetProps`/`GlideSheetApi`. RM-467 adds the pure
`createPendingDraftRows` controller + `composePendingDraftRows`/
`summarizePendingDraftIssues`/`pendingDraftRowPalette` and the
`pendingDraftTextCell`/`pendingDraftActionCell`/`pendingDraftRowTheme` helpers
(also on `glide-controls`). Painted-action keyboard focus helpers
(`glideCellActionLabels`, `resolveGlideActionKey`, `withGlideActionFocus`,
`useGlideCellActionFocus`, `wrapGlyphGroupActivation` + types) and the
annotation/peek helpers are exported too. `@glideapps/glide-data-grid` stays
external — the host's fork is the one runtime.

### Fork prop: row details (`DataEditorWithRowDetails`, patch 16)

`DataEditor` accepts optional `getRowDetailHeight(row)` (measured detail height
below a row body; geometry walks by body + detail while body paint, selection,
hit tests, `getBounds`/`getContentBounds`, overlays and fill/copy rectangles
stay body-only). The fork's `DataEditorWithRowDetails` (`dom-cells/index.js`)
adds `renderRowDetail(row)` (visible rows + overscan, full-width band, no
horizontal scroll, clipped below headers and any pinned sticky band,
`rowDetailBottomInset` above a sticky trailing add-row; wheel/touch gestures
forward to the scroller), `getRowDetailKey(row)` (stable React key; `GlideSheet`
passes `getRowKey`), `onRowDetailHeights` and `detailLayoutRevision`.
There are **no DOM cell or header APIs**; the row-detail band is the only DOM
overlay. See `GLIDE.md` §Expandable row details.

`GlideSheetEdit` = `{ row, colKey, value }`; `GlideRange` = `{ x, y, width,
height }`; `GlideSheetColumn` = `{ key, label, width, align?,
trailingRowOptions? }`.

## Single-cell shape

A one-column, one-row `GlideSheet` with `baseHeaderHeight={0}` IS a single
cell: the same edit loop and painted controls, with no table chrome. The
wrapper marks it `data-glide-no-header`; the fork hides the 1px header canvas
Glide still creates at that height (vendor patch 7).

```tsx
<GlideSheet
  columns={[{ key: 'value', label: 'Value', width: 240 }]}
  rows={[{ value: 'BEDFORD FALLS — MAIN STREET' }]}
  getCellContent={(col, row) => textCell(row.value)}
  onCommit={edits => setValue(edits[0].value)}
  editableKeys={new Set(['value'])}
  baseHeaderHeight={0}
  // no rowMarkers, no height: one row tall, no gutter
/>
```

- Omit `height` (content-height) and `rowMarkers` (no numbered gutter). Set
  `deselectOnBlur` when several cards sit side by side, so typing in one drops
  the other's selection.
- It is still a grid: Arrow keys move, Enter edits, painted/control cells and
  the overlay editor all work. `rows ×3` (one column) and `columns ×3` (one
  row) are the small keyboard-walking variants in the playground.
- `emptyLabel` is suppressed when `onAddRow` is set.
- Playground: the **Single cells** tab of `#glide-native-cells`, plus the
  hidden `#glide-single-cell` pop-out route (`PLAYGROUND.md`).

## Native controls, no DOM overlays

Glide cells and headers are canvas-painted. There are no DOM cell or header
controls; use painted `kitPickerCell`, `kitGlyphCell`, `kitGlyphGroupCell` and
`kitFieldCell`/`kitActionFieldCell`.
The one DOM band over the canvas is `DataEditorWithRowDetails`' row-detail
region below expanded rows (see above). A host that needs a real button belongs
in page chrome outside the grid. `GlideSheet` publishes canvas chrome CSS
variables (`--glide-header-bg`, `--glide-header-fg`, `--glide-header-fg-selected`,
`--glide-header-hover-bg`, `--glide-header-focus-bg`, `--glide-dom-accent`)
for `GlideTableSection` and host chrome.

## Cell factories

### Text / static

| Factory | Fields | Notes |
| --- | --- | --- |
| `textCell(data, opts?)` | `readonly?`, `displayData?`, `allowOverlay?`, `align?`, `cursor?`, `themeOverride?`, `selectionRange?`, `span?`, `role?` | The base text cell; `span` merges a column range, `role` stamps an explicit semantic role (`calculated`, `structural`, …). |
| `seededTextCell(editValue, opts?)` | same as `textCell` | Puts the value in `data` AND selects it; the editor seeds from `data`, never `displayData`. |
| `staticCell(display, opts?)` | `textCell` options minus `allowOverlay` | Read-only, no editor, default cursor. |
| `actionGlyphCell(opts?)` | `readonly?`, `hovered?`, `hoverBg?` | Blank read-only filler; NOT a row-action implementation. |
| `isSeededNoop(prior, seed, value)` | — | True when a commit only restates the seed / clears an empty cell. |
| `buildCopyText(rows, columns, range)` | — | TSV for a selection (the `actions` column is skipped). |
| `buildCutPlan(rows, columns, range)` | — | `{ text, committers }`: TSV + the cells to clear. |
| `withGlideCellTint(cell, tint)` | `string \| { bg, text? }` | Typed colour-aware cell: stamps `themeOverride.bgCell` + `bgCellMedium` (and optional `textDark`) on the cell, keeping its own type, existing `themeOverride` keys and role; clears any `glideRoleBg` marker. A deliberately tinted cell keeps its hue under selection (low-alpha wash); `GlideSheet` preserves the tint across role/hover surfaces. |
| `withGlideRoleSurface(cell, bg)` | `bg: string` | Typed automatic role/hover surface: stamps `themeOverride.bgCell` + `bgCellMedium` **and** the fork marker `glideRoleBg: true`. Selected cells keep the legacy opaque `accentLight` tint. Use in `GlideSheet` and host adapters (Lemon `InlineGlideTable.withBg` / `applyGlideHoverTint`) — never over a deliberate tint. |
| `glideSelectionWash(accentLight, accentCount?)` | — | Pure selection-wash rule shared with the fork: opaque `accentLight` → `rgba(r, g, b, 0.18)` (`GLIDE_SELECTION_WASH_ALPHA`), deepened across `accentCount` stacked accents; translucent `accentLight` keeps its own alpha (no double-wash). Accepts `#rgb/#rgba/#rrggbb/#rrggbbaa`, `rgb()/rgba()`, `hsl()/hsla()`; unparseable colours return unchanged (opaque fallback, never a black wash). |
| `glideRowTheme(style)` | `{ background?, color? }` | Pure scene-colour row mapping (roadmap 328), exported from the package root (`@gabriel/ui-kit`) with `GlideRowTheme` / `GlideRowStyle` types: always returns `{ bgCell, bgCellMedium, textDark }`; `bgCellMedium` is a real 12% blend toward the scene text colour (`GLIDE_ROW_WASH_WEIGHT = 0.88`) for the hover/range wash. Missing/invalid fields fall back to white/black. No Glide runtime import. |

### Tinted cells & selection wash (colour-aware selection)

```ts
import { textCell, withGlideCellTint } from './glide';

const custom = withGlideCellTint(textCell('Custom value'), '#f5f3ff');
// optional readable text: withGlideCellTint(cell, { bg: '#231d33', text: '#e9d5ff' })
```

- **Deliberate tints wash; automatic role/hover surfaces keep opaque
  selection.** Any cell whose effective `themeOverride.bgCell` differs from the
  grid theme's `bgCell` **and is not marked `glideRoleBg: true`** (existing
  hand-written overrides, row/column bands, `withGlideCellTint`, status/flash
  fills — no app change needed) is tinted. Selecting it blends the accent as a
  low-alpha wash over the cell fill instead of the opaque `accentLight` slab:
  `glideSelectionWash(accentLight, accentCount)` returns that composite
  (`rgba(r, g, b, 0.18)` for opaque `accentLight`; stacked accents deepen it; a
  translucent host `accentLight` is already a wash and is used as-is; unparseable
  values fall back to opaque). Default-bg cells keep today's exact opaque
  `accentLight` selection fill.
- **Role/hover surface contract (`glideRoleBg`).** Automatic surface
  backgrounds — kit `GlideSheet` editable/calculated/read-only-hover washes and
  host adapters such as Lemon's `InlineGlideTable.withBg` /
  `applyGlideHoverTint` — must be stamped with `withGlideRoleSurface(cell, bg)`
  (sets `bgCell` + `bgCellMedium` + `glideRoleBg: true`). The fork then paints
  the exact legacy opaque `accentLight` selection tint instead of a wash, so
  normal editable/read-only cells keep selection contrast and hovered editable
  cells do not change fill when the pointer leaves. Never stamp a role surface
  over a cell that already carries a deliberate tint (`withGlideCellTint` /
  explicit own `themeOverride.bgCell`); `GlideSheet` skips role surfaces when
  `hasOwnBg` and `withGlideCellTint` clears any existing `glideRoleBg` marker.
  `glideRoleBg?: boolean` is declared on the vendored `BaseGridCell` type.
- `withGlideCellTint` merges into `themeOverride` (`bgCell` + `bgCellMedium`,
  optional `textDark`) and never changes the cell's role; `GlideSheet` leaves an
  explicit own background intact across its role/hover surfaces. Hover
  affordances for deliberately tinted cells therefore stay as the host paints
  them (no automatic role/hover background override), matching Lemon's
  `InlineGlideTable`; selection still washes over the tint.
- Fork/helper drift: the fork's `GLIDE_SELECTION_WASH_ALPHA = 0.18` and
  `withAlpha` use are pinned against the kit constant/export by
  `glideCellTint.test.ts`.

### Painted control cells

| Factory | Data | Notes |
| --- | --- | --- |
| `kitPickerCell({ value, label?, placeholder?, seedValue?, hoverBg?, onOpen?, align? })` | `KitPickerCellData` | Value + 24px chevron lane (`CONTROL_LANE`). Lane click calls `onOpen`; body click only selects. |
| `kitGlyphCell({ icon, label, tone?, hoverBg?, onActivate?, lane? })` | `KitGlyphCellData` | One painted glyph button. `icon` = `trash \| plus \| chevron \| check \| x \| info \| lock \| unlock`; `tone` = `neutral \| danger \| accent`; `lane` = px from the right edge (factory default `GLYPH_LANE = 28`) or `'full'`. Single-action action-only cell: ordinary arrows + existing Enter/Space activation; selected focused cell lights the same tone/hoverBg wash as pointer hover (no custom inner ring/outline; works under hoverMode `none` and numeric lanes). |
| `kitGlyphGroupCell({ buttons, lane? })` | `KitGlyphGroupCellData` | 2+ `KitGlyphButton`s split into equal lanes; the first is primary until Left/Right moves focus inside the cell. Left/Right move actions (boundary release), Up/Down reset active, Enter/Space activate the active action, Escape resets at active > 0, pointer segment click syncs active (hover never does); active segment lights the SAME tone/hoverBg wash as pointer hover (no extra border/thick ring; grid cell outline frames focus) and updates ARIA description + polite live region. |
| `kitActionFieldCell({ value, displayValue?, placeholder?, align?, readonly?, allowOverlay?, role?, span?, cursor?, themeOverride?, action?, lane?, actionPlacement? })` | `KitActionFieldCellData` | Text/value + ONE action glyph lane (`ACTION_LANE = 24`; `action: KitGlyphButton`). Placement: `trailing` (right edge) for editable/plain rows, `after-text` by default for `role: 'structural'` headings (lane 4px after the measured label, clipped before the lane; clamped right for long labels). Glyph always painted; lane click calls `action.onActivate` (body click selects/edits). `copyData` = value only. Supports `span`/`role`; report the same cell for every column of a span (fork click bounds expand to the span); readonly defaults `allowOverlay` false. **Data-bearing action lane — excluded from the keyboard action model and per-action focus paint** (ordinary navigation + existing activation; no `actionFocus` stamp / no `glideActionLabel` override). |

`KitGlyphButton` = `{ icon, label, tone?, hoverBg?, onActivate? }`; `icon` =
`trash | plus | chevron | check | info | lock | unlock`. `label` is the accessible name and
the press-flash key — keep it unique per row. Painted `lock` closes both shackle
legs onto the body; `unlock` lifts the shackle clear of the body with its free
right leg left open (a large visible gap) so the two states read unmistakably.
`GlideSheet` registers `controlCellRenderers`; `isControlCell` /
`isKitPickerCell` / `isKitGlyphCell` / `isKitGlyphGroupCell` /
`isKitActionFieldCell` are the guards. `wrapActionFieldActivation(cell, before)`
wraps the action to select the cell first; `actionFieldCellText(cell)` reads a
committed action-field custom cell's text (editors keep the custom kind while
typing); `clearActionFieldCell(cell)` backs Delete/Backspace (empties value /
display / copyData, keeps action + placement). The renderer measures labels on
demand for click hit-testing (no stale global cache), supports `onDelete` and
ellipsizes long labels. Pure lane geometry: `CONTROL_LANE = 24`, `ACTION_LANE = 24`,
`ACTION_LANE_GAP = 4`, `GLYPH_LANE = 28`, `PRESS_MS = 90`,
`actionFieldLaneGeometry(width, lane, placement, textWidth, opts)` /
`isActionFieldLaneHit(...)` (trailing vs after-text lane), and
`isControlHit(localX, width, lane)`.
`pressControlCell(cell, label)` starts the painted press flash (for a host
that implements its own keyboard activation).

### Painted action keyboard focus (shared host API)

`GlideSheet` wires it in; other Glide hosts (Lemon `InlineGlideTable` /
`glideShell`) use the same exports — all available from the root, `glide-sheet`
and `glide-controls` entries (no Glide runtime import):

```ts
import {
  glideCellActionLabels, resolveGlideActionKey, withGlideActionFocus,
  useGlideCellActionFocus, wrapGlyphGroupActivation,
  type GlideCellActionFocus, type GlideActionKeyInput, type GlideActionKeyEffect,
  type GlideCellLocation, type GlideActionKeyEvent,
  type UseGlideCellActionFocusOptions, type GlideCellActionFocusController,
} from '@gabriel/ui-kit';
```

- `glideCellActionLabels(cell)` → ordered labels for **action-only** cells
  (`glideRole === 'action'`): `kit-glyph-group` (left→right), `kit-glyph` (1),
  and app action-only glyph controls publishing `glideActionLabels`. Returns
  `[]` for data-bearing cells carrying an action lane (`kit-action-field`, app
  multi-action fields, info/disclosure/formula/date/link lanes), non-action
  cells, unknown cells and inert (`selectable:false`) cells. Action-only app
  glyph controls must publish labels (`glideActionLabels`) and carry
  `glideRole: 'action'`; cells with data fields (`value`/`displayValue`/
  `actions`/`state`) are excluded.
- `resolveGlideActionKey({ key, activeIndex, actionCount, metaKey?, ctrlKey?,
  altKey?, shiftKey? })` → `{ kind: 'none' | 'reset' | 'move' | 'activate' |
  'escape', consume, index }`. Multi-action (`actionCount >= 2`) only:
  Left/Right move inside (`move`) or release (`none`) at the first/last
  boundary; Up/Down return non-consuming `reset`; Enter/Space `activate` the
  active index (Enter allows Shift; Space rejects modifiers; modifiers reject
  arrows/Enter/Space/Escape); Escape at active > 0 returns `escape` to 0,
  otherwise `none`; Tab and single-action cells always `none`.
- `withGlideActionFocus(cell, focus | null)` → new cell with
  `data.actionFocus = { activeIndex, focused }` (paint: same tone wash as
  pointer hover, no custom ring) and
  `glideActionLabel = '<active label>'` or `'<label> (<n> of <N>)'` (hidden
  gridcell `aria-description`); `null` clears focus. Never mutates. Only
  action-only cells are stamped; non-action and data-bearing action-lane cells
  are returned **unchanged** (original cell reference, no `actionFocus`, no
  overriding `glideActionLabel`).
- `wrapGlyphGroupActivation(cell, beforeActivate(index, button))` → new group
  cell whose segment clicks call the host sync FIRST, then the original
  `onActivate` exactly once (pointer sync; hover is untouched).
- `useGlideCellActionFocus({ cell, actions, resetKey?, onActivate? })` →
  `{ activeIndex, activeLabel, multi, announcement, handleKeyDown(event),
  syncFromPointer(index, cell?), reset() }`. State is keyed to the selected
  cell + `resetKey` (rows/columns/data identity), so selection / data changes
  reset immediately in the same render; `reset()` wires blur; `handleKeyDown`
  returns `true` when consumed (host calls preventDefault/stopPropagation);
  `onActivate(index, label, key)` fires Enter/Space; `announcement` is the
  polite live-region string (empty for non/single-action cells).
  `syncFromPointer` accepts the clicked cell when it differs from the current
  selection (e.g. before selecting on a segment click).
- `data.actionFocus` on the rendered **action-only** glyph cell lights the
  active action with the SAME tone/`hoverBg` wash as pointer hover (plus the
  grid's existing cell focus outline) — no custom inner border/thick ring.
  Works under hoverMode `none` and on numeric glyph lanes. Data-bearing action
  lanes (`kitActionFieldCell`, app multi-action fields, info/disclosure/
  formula/date/link lanes) never receive this stamp and keep their pre-existing
  hover/selection paint.

### Badge / morph-face cells

| Factory | Data | Notes |
| --- | --- | --- |
| `kitBadgeCell({ label, tone? })` | `KitBadgeCellData` | Read-only drawn pill; `tone` = `neutral \| accent \| success \| warning \| danger` (default neutral). |
| `kitFieldCell({ mode, label, value?, icon?, variant?, placeholder?, onSubmit? })` | `KitFieldCellData` | Closed button face; one click opens `MorphSearchField` (`mode: 'search'`) or `MorphActionField` (`mode: 'action'`) in the overlay editor. `icon` = `plus \| trash \| chevron \| check \| search`; `variant` = `primary \| subtle \| outline \| danger`. |

## Editors

`createGlideCellEditor(getOpts)` builds Glide's `provideEditor`. Build it ONCE
per grid lifetime (`useMemo(() => …, [])`) with live config in a ref — recreating
it remounts the open editor and drops keystrokes.

| `GlideTextEditor` field | Notes |
| --- | --- |
| `kind: 'text'` | a kit-styled input; Enter commits without moving the selection |
| `align?` | overlay text alignment |
| `uppercase?` | force uppercase live |
| `placeholder?` | placeholder text |

| `GlideSelectEditor` field | Notes |
| --- | --- |
| `kind: 'select'` | the kit's ONE value picker, `PickerField appearance="inline"` |
| `items` | the `PickerItem[]` catalogue |
| `groups?` | `SearchMenuGroup[]` |
| `resolveBy?` | `id` (default) or `label` |
| `placeholder?` | panel placeholder |
| `seedValue?` | seed the overlay when it differs from the rendered value |
| `browse?` | `open` or `accordion` |
| `panelMinWidth?` | panel min width |
| `createLabel?` | label for a create-from-typed row |
| `onCreateItem?` | commit a typed value the catalogue lacks |

`GlideEditorOptions` (what `getOpts` returns): `readOnlyRef`, `columns`,
`getValue(row, colKey)`, `editors?`, `getEditor?`, `portalRef`,
`columnOffset?` (1 with row markers, 0 without — `GlideSheet` sets it for you).
`useGlideEscapeCancel()` returns `{ onCellActivated, onFinishedEditing }` for
the Escape-cancel guard.

**Picker input mode (fork patch 23).** Both `GlideSheet` and the fork's
`DataEditor` accept `pickerInputMode?: 'search' | 'select-only'` (default
`'search'`) and pass it unchanged through the overlay editor to custom editor
components as the typed `pickerInputMode` prop (`PickerInputMode` in the fork
types). In `select-only`, the kit's `select` editor opens the picker panel on
the first tap with `inputReadOnly`: no text entry, search filtering or
create-from-typed (`createLabel`/`onCreateItem` suppressed); existing values
still select, commit or cancel, and Escape/arrow/Enter keyboard navigation
works. Text-only editors keep normal editability, and read-only/locked rules
are unchanged. Lemon hosts pass `select-only` when the coarse keyboard toggle
is off (see `GLIDE-BREAKDOWN.md`).

**Coarse editor typography (fork patch 24).** The overlay editor sizes fields
to the canvas editor size with a native input font floor of at least 16px;
larger type, picker panels and page pinch zoom are unchanged.

**Native change flash (`flashOnChange`).** Both `GlideSheet` and the fork's
`DataEditor` accept `flashOnChange?: boolean` (default `true`). Visible value
changes arriving through external/derived renders flash natively in staggered
waves using the existing `lastUpdated`/`flashDuration` renderer fade; direct
edits from `onCellsEdited`/`onCellEdited` are excluded, explicit host
`lastUpdated` cells win without double-stamping, and hosts with their own flash
engine can pass `false`. Pair with stable column `id`s and `getRowKey(row)`
(`GlideSheet` forwards its row key and sets column ids from column keys).

## Bottom space (add row + overscroll)

Three separate things live below the last data row; do not confuse them:

- **`onAddRow` / `addRowHint`** — Glide's trailing add-row. The host appends the
  row; the trailing row follows the data and counts as one extra row in the
  content height. `addRowHint` labels it globally; a column's
  `trailingRowOptions.hint` labels that column's cell.
- **`addRowSticky`** (default `false`) — pins the trailing add-row to the
  viewport bottom instead of leaving it at the end of the scroll. A sticky row
  paints OVER the rows behind it; the row-detail band stops above it via
  `rowDetailBottomInset = rowHeight` (painted controls scroll under the sticky
  row with the cells, so nothing floats on top of it). A constrained grid
  releases it when there is not enough height for a body row (patch 26).
- **`overscrollY`** — extra scrollable space past the last row, so the final
  rows can scroll up off the bottom edge. The fork flattens that band to the
  cell background: stock paints full-height grid lines there, which reads as
  phantom empty rows.

## Exports — published vs source-only

**`@gabriel/ui-kit/glide-controls`** (the published entry; Glide stays external):

| Export | Use |
| --- | --- |
| `kitPickerCell`, `kitGlyphCell`, `kitGlyphGroupCell`, `kitActionFieldCell` | the four painted control-cell factories |
| `pendingDraftTextCell`, `pendingDraftActionCell`, `pendingDraftRowTheme`, `pendingDraftRowPalette` | RM-467 opt-in pending draft row cells/palette |
| `wrapActionFieldActivation`, `wrapGlyphGroupActivation`, `actionFieldCellText`, `clearActionFieldCell` | select-before-act wrappers (action-field + split group pointer sync), committed-text extractor and Delete-clear helper for the in-cell action lane |
| `glideCellActionLabels`, `resolveGlideActionKey`, `withGlideActionFocus`, `useGlideCellActionFocus` (+ `GlideCellActionFocus`, `GlideActionKeyInput`, `GlideActionKeyEffect`, `GlideCellLocation`, `GlideActionKeyEvent`, `UseGlideCellActionFocusOptions`, `GlideCellActionFocusController`) | shared painted-action keyboard model: labels, pure key resolution, render-time focus/ARIA stamping and the host hook (also root + `glide-sheet`) |
| `controlCellRenderers` | register on the host's `DataEditor` (`customRenderers`) |
| `isControlCell`, `isKitPickerCell`, `isKitGlyphCell`, `isKitGlyphGroupCell`, `isKitActionFieldCell` | guards for host hit-testing/press-repaint |
| `CONTROL_LANE` (24), `ACTION_LANE` (24), `ACTION_LANE_GAP` (4), `GLYPH_LANE` (28), `PRESS_MS` (90), `actionFieldLaneGeometry`, `isActionFieldLaneHit`, `isControlHit` | pure lane geometry (`localX` → in-lane?; trailing vs after-text placement) |
| `pressControlCell(cell, label)` | starts the ~90ms press flash (a host that implements its own keyboard activation calls it) |
| `GlideCellRole`, `GlideHoverMode`, `GLIDE_HOVER_MODES`, `DEFAULT_GLIDE_HOVER_MODE`, `normalizeGlideHoverMode`, `glideHoverIsActive`, `isGlideCellHovered` | semantic roles + hover policy types/helpers |
| `resolveGlideCellRole`, `isGlideCellEditable`, `withGlideCellRole`, `glideCellRoleOf`, `glideRoleAcceptsWrites`, `glideRoleShowsDataFocus`, `glideRoleAllowsFill`, `glideRoleDescription` | role derivation/stamping shared with hosts |
| `withGlideHoverMode` | stamps the hover policy onto a canvas `Theme` |
| `withGlideCellTint`, `GlideCellTint`, `GlideCellTintOptions` | declare a deliberate tinted cell (`bg` / optional `text`); existing `themeOverride.bgCell` cells work with no change |
| `withGlideRoleSurface` | stamp an automatic role/hover surface (`bg` + `glideRoleBg: true`) so selection stays opaque; hosts/Lemon `withBg`/`applyGlideHoverTint` contract |
| `glideSelectionWash`, `GLIDE_SELECTION_WASH_ALPHA` | the fork's tinted-cell selection wash rule (0.18 alpha per accent layer) |
| `remapGlideSelectionAfterRows` | key-following controlled-selection remap after collapse/delete/reorder |

**Kit source barrel** (`src/glide`, for the playground/kit build; not a package
subpath):

| Export | Use |
| --- | --- |
| `GlideSheet` + `GlideSheetProps` / `GlideSheetApi` / `GlideSheetColumn` / `GlideSheetEdit` / `GlideRange` | the wrapper + its public types |
| `textCell`, `seededTextCell`, `staticCell`, `actionGlyphCell`, `isSeededNoop` | cell factories + the seeded-commit guard |
| `buildCopyText`, `buildCutPlan` | TSV copy / cut plans |
| `withGlideCellTint`, `withGlideRoleSurface`, `glideSelectionWash`, `GLIDE_SELECTION_WASH_ALPHA` + `GlideCellTint` / `GlideCellTintOptions` | colour-aware cell API (same as `glide-controls`) |
| `effectiveGridRange`, `expandRangeFill`, `planGridPaste`, `planGridClear`, `parseClipboardGrid`, `remapGlideSelectionAfterRows` | pure selection/fill/paste/clear math |
| role + hover helpers (`GLIDE_CELL_ROLES`, `DEFAULT_GLIDE_HOVER_MODE`, `resolveGlideCellRole`, `isGlideCellHovered`, `withGlideCellRole`, `withGlideHoverMode`, …) | the same semantic role/hover API as `glide-controls` |
| `kitActionFieldCell` + `isKitActionFieldCell` / `wrapActionFieldActivation` / `actionFieldCellText` / `ACTION_LANE` | the in-cell action lane (also published via `glide-controls`) |
| `glideCellActionLabels`, `resolveGlideActionKey`, `withGlideActionFocus`, `useGlideCellActionFocus`, `wrapGlyphGroupActivation` (+ action-focus types) | painted-action keyboard focus model (also published via `glide-controls`, `glide-sheet` and root) |
| `kitBadgeCell`, `kitFieldCell`, `kitCellRenderers` (`KIT_GLIDE_RENDERERS`) | the badge + morph-face cells |
| `createGlideCellEditor`, `useGlideEscapeCancel` + `GlideColumnEditor` / `GlideTextEditor` / `GlideSelectEditor` / `GlideEditorOptions` | the overlay editor factory |
| `createGlideOverlayBridge`, `scrollPageToReveal` (+ `GlideOverlayBridge` / `GlideOverlayPlacement` / `GlideClientRect`) | the overlay editor's shared floating-engine coordinator (also `@gabriel/ui-kit/glide-overlay` pure leaf entry and root export) |
| `GlideTableSection`, `glideRowCap`, `glideVerticalMetrics` (+ `GlideHeightMode` / `GlideVerticalMetrics`) | embedded native-frame section and vertical sizing helpers |
| `createGlideTheme`, `useGlideTheme`, `glideCellColors`, `readGlideAccent`, `glideHeaderChrome`, `resolveGlideChrome`, `glideChromeCssVars`, `glideHexIsDark` | canvas theme + shared header chrome helpers (canvas cannot read CSS vars; `useGlideTheme` follows the kit ThemeScope; `glideHeaderChrome` is the one header palette shared with `GlideTableSection` and host adapters) |
| `GridCellKind` + `GridCell` / `GridSelection` / `EditableGridCell` / `Item` / `Theme` / `CustomCell` / `CustomRenderer` | re-exported Glide types so hosts do not deep-import |

## Column settings model + View menu (roadmap 402)

One pure model + one View menu / Manage columns… dialog, shared by full-height
and embedded grids. Root exports (`@gabriel/ui-kit`):

```ts
import {
  GlideViewMenu, GlideColumnManagerDialog,
  resolveGlideColumns, defaultGlideColumnLayout, snapshotGlideColumnLayout,
  toggleGlideColumn, revealGlideColumns, showAllGlideColumns, moveGlideColumn,
  reorderGlideColumn, glideColumnZones, glideColumnZoneOfKey, glideColumnZoneKeys,
  glideColumnReorderTargetIndex, nextGlideColumnMove,
  setGlideColumnFrozen, resetGlideColumnOrder, remapGlideSpan,
  saveGlideColumnPreset, renameGlideColumnPreset, deleteGlideColumnPreset,
  applyGlideColumnPreset, glidePresetWidths, glideColumnPresetList,
  searchGlideColumns, groupGlideColumns,
  parseGlideColumnStore, serializeGlideColumnStore, glideColumnStoreKey,
  ALL_COLUMNS_PRESET_ID,
  type GlideColumnSpec, type GlideColumnLayout, type GlideColumnStore,
  type GlideColumnViewModel, type ResolvedGlideColumns,
  type GlideColumnZone, type GlideColumnZoneGroup,
} from '@gabriel/ui-kit';
```

- **Spec** `{ key, label, group?, identity?, locked?, defaultWidth?, priority?,
  defaultVisible?, description? }`: stable field keys, never display positions.
  `identity` fields may be frozen; `locked` structural fields are always
  visible and pinned leading. Groups feed the searchable grouped checklist.
- **Layout** `{ mode: 'all' | 'custom', order, visible, frozen, widths? }`.
  `all` is live: every available field, including newly added ones. `custom`
  snapshots explicit order/visible/frozen keys; fields added later are listed
  hidden at the end until revealed or All is chosen. Unknown saved keys are
  ignored; hidden categories/permissions simply omit specs. The last visible
  field cannot be hidden (a corrupted zero-visible layout falls back to the
  default). Frozen keys always form the leading visible prefix after locked
  keys; reorder moves only within the frozen or unfrozen zone.
- **Resolution** `resolveGlideColumns(specs, layout?, { defaultLayout? })`
  returns `{ specs, ordered, visible, visibleKeys, hidden, hiddenKeys,
  hiddenCount, lockedKeys, frozenKeys, pinnedKeys, pinnedCount, layout }`.
  `snapshotGlideColumnLayout(resolved, widths?)` captures a preset (widths
  included when provided). `remapGlideSpan([start, end], originalKeys,
  visibleKeys)` maps merged-cell spans from the original column-index space
  into the personal visible order (compresses hidden members; drops the span
  when non-members were moved between members).
- **Presets** `GlideColumnStore` = `{ version: 1, layout, activePresetId,
  presets }`; built-in All (`ALL_COLUMNS_PRESET_ID = 'all'`) is synthesized and
  never stored. Saving a duplicate name updates that preset in place. Personal
  presets keep `layout.widths` snapshots; applying strips widths from the
  current layout and the host applies `glidePresetWidths(preset)` through its
  existing width callback.
- **Local scope** `glideColumnStoreKey({ userId, projectId, gridKey })` →
  `glide-column-view:v1:<user>:<project>:<grid>` (put category/day/version in
  `gridKey`). Tolerant `parseGlideColumnStore` / `serializeGlideColumnStore`
  round-trip. Hosts keep this in localStorage outside project data, undo and
  sync, and leave existing width storage keys untouched.
- **Reorder (RM-433)** `glideColumnZones(resolved)` returns the merged page's
  `{ zone, label, columns }[]` groups (`Always` / `Frozen` / `Columns`) with
  hidden rows included in the rest group, in place. `reorderGlideColumn(layout,
  specs, key, overKey)` moves a column onto another column's slot in ONE layout
  change: same-zone only; locked/pinned columns and cross-zone targets are
  no-ops; hidden rest rows reorder in place; `layout.widths` (including hidden
  widths) are preserved. `glideColumnZoneKeys`, `glideColumnReorderTargetIndex`
  and `nextGlideColumnMove` expose the fixed numeric destination used by the
  stepwise fallback. The optional `reorderColumn?(key, overKey)` model action
  commits in one host call; hosts without it keep working via adjacent
  `moveColumn` steps toward that fixed destination (terminating at the target
  order, never oscillating — one final order; use `reorderColumn` for a true
  single commit, and adjacent drops are single `moveColumn` calls).
- **UI** `GlideViewMenu({ model, extraItems?, reveal?, compact?, theme?,
  align?, presenceAnchor?, label?, testId? })` renders the standard View
  trigger + dropdown (**Manage columns…** + hidden count, Show all columns,
  Reset order & widths, the `Column views` kit `DropdownSubmenu` holding
  built-in All + host built-ins + personal presets, then `extraItems` after a
  divider for zoom/scroll rows) and owns the dialog. The outer trigger label
  stays stable (`View columns` / visible text `View` + hidden badge) regardless
  of the active preset. `GlideColumnManagerDialog({ open, onClose, model })` is
  titled **Columns** — ONE list, no tabs, no always-visible save form. Its
  compact **View** row hosts the current-view `ItemManagerDropdown` trigger
  (`resolveGlideCurrentView(model)` shared with the View menu: **All columns**
  only when the resolved layout is actually All, **Custom** when unmatched,
  else the active preset name). Built-ins (`builtin: true`) are selectable but
  render no rename/delete/duplicate actions; personal views are created from
  the current layout with compact inline naming, renamed/deleted in the same
  manager, with reserved/duplicate names refused inline (no overwrite). The
  list is the merged Columns page: grouped Always / Frozen / Columns zones,
  hidden rows muted in place, visibility checkbox on every non-locked row,
  **grip drag** via the shared `DragGrip` + `useVerticalDragReorder` (4px
  activation, same-zone drops only, locked rows have no grip/checkbox, single
  commit via `reorderColumn` on drop, ArrowUp/ArrowDown on the focused grip,
  Escape cancels), search including hidden matches, and compact Show all
  columns / Reset order / Reset widths actions. Footer shows the hidden count
  and Done. `model` is `{ specs, resolved, presets, activePresetId,
  canResetWidths }` plus `toggleColumn, revealColumns, showAll, moveColumn,
  reorderColumn?, setFrozen, resetOrder, resetWidths, savePreset, renamePreset,
  deletePreset, applyPreset` (`revealColumns` remains for compatibility; the
  manager no longer renders a Reveal flow). Visibility changes have no local
  undo.
