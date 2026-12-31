# Glide data grid (kit module) — `src/glide/`


Testing the wrapper or vendored fork: follow [Targeted reruns](TESTING.md#targeted-reruns).
Keep `npm run lint:glide` and the vendor README's consumer checks. A simple
follow-up fix only needs affected test cases rerun.

Status: **released runtime, experimental wrapper.** The kit owns the grid
runtime — a vendored fork of Glide Data Grid (`vendor/glide-data-grid/README.md`)
— and publishes the painted control cells as `@gabriel/ui-kit/glide-controls`
(released **v0.1.173**, pinned by lemon_schedule). **`@gabriel/ui-kit/glide-sheet`**
is the companion full-page entry (RM-465): `GlideSheet`, `RowDisclosureButton`,
`textCell`/`staticCell`/tint helpers, `GlideSheetColumn`/`GlideSheetProps`
types + `GridCellKind`/Glide cell types. It keeps `@glideapps/glide-data-grid`
EXTERNAL so the host's single fork is the runtime (never bundle a second copy);
the root entry still never pulls the grid runtime.

**Compact pickers:** `GlideSheet` and the cell-editor factories wrap their
subtree in `MenuDensityProvider density="compact"` so every picker/menu opened
from a cell (SearchMenu/PickerField, DropdownMenu, ItemManager, submenu,
ContextMenu, FormulaInput suggestions) uses compact tokens on fine pointers
through the portal. Coarse pointers keep the canonical coarse tokens. Painted
control lanes follow `theme.glideControlLane` (`menu.touchTarget`: 24px
desktop → 44px coarse).

## Table outline and embedded layout

Design contract for the [outline playground](http://localhost:5183/#table-outline):

`GlideTableSection` accepts optional `header` and `footer` bands with `start` and `end` slots. `GlideSheet` uses `heightMode="content"` by default. Use `heightMode="fill"` in a measured workspace, or `visibleRows={5}` for a compact editor. An explicit pixel height takes precedence. Other fork hosts can share `glideRowCap()` and `glideVerticalMetrics()` from the kit root.

**Header band chrome (shared with the canvas).** The header band's background and inherited text resolve from the same canvas header palette as the grid (`glideHeaderChrome(mode)` in `chrome.ts`: `bgHeader`, `textHeader`, `textHeaderSelected`, `bgHeaderHovered`, `bgHeaderHasFocus`). It follows the ambient `ThemeScope` mode + accent, and accepts the same `themeOverrides` as the embedded `GlideSheet` — pass the **same** override object (e.g. `{ bgHeader: '#101010' }`) to both so the band stays aligned. Both components publish the shared CSS chrome variables on their root (`--glide-header-bg`, `--glide-header-fg`, `--glide-header-fg-selected`, `--glide-header-hover-bg`, `--glide-header-focus-bg`, `--glide-dom-accent`). The band carries its matching mode/accent/surface token scope (or `data-mode` when standalone) and adapts to the header's luminance, so kit text and controls stay readable — including under an explicit dark/light `bgHeader` override with no `ThemeScope`. Host adapters that build their own canvas theme (Lemon's `createGlideTheme`) spread `glideHeaderChrome(mode)` so the grid and band never drift apart.

- A standalone inline grid opts into `tableOutline`. Use the theme border, 1 CSS px solid stroke and 8px corner radius as the starting point. Changing the stroke must leave grid geometry and hit targets unchanged.
- A compact editor can enclose a title, optional trailing controls, grid and Add footer in one frame. The section owns the edge; omit the grid outline inside it. Keep the title and footer outside the scrolling rows. Omit unused bands.
- Full-workspace grids retain their existing edges. Never impose an outline globally or stack a second border on a framed surface.
- Derive compact height from the column header, complete data rows and any scrollbar gutter. For a five-row cap, three rows occupy three slots; six rows show five and scroll to the sixth. Keep real rows selectable and avoid a clipped or decorative preview row.

Verify at fractional browser zoom and 1×/2×: select opposite corners, scroll to the final row, resize, and hover a trash icon while scrolling. Check for stale paint, clipped selection handles and doubled borders.

Read this before touching `GlideSheet`, the cell factories, or the playground
"Data grid" section. Glide paints on a **canvas**: there is no DOM per cell,
cells never repaint themselves, and coordinates are the surface everything
hangs off.

## Consuming

Two shapes, one runtime per page (Glide is never bundled twice):

```ts
// A) A host that already runs its own Glide grid and only wants the painted
//    control cells (the lemon_schedule app — the published entry):
import '@gabriel/ui-kit/ui-kit.css';
import '@glideapps/glide-data-grid/dist/index.css'; // the host's fork
import {
  kitGlyphCell,
  kitGlyphGroupCell,
  kitPickerCell,
  controlCellRenderers,
} from '@gabriel/ui-kit/glide-controls';

// B) A full-page host using the kit's `GlideSheet` (RM-465 entry):
import { GlideSheet, RowDisclosureButton } from '@gabriel/ui-kit/glide-sheet';
import '@glideapps/glide-data-grid/dist/index.css'; // the host's fork

// C) The kit source/playground using the compact `GlideSheet` — source import:
import { GlideSheet, textCell, kitGlyphCell } from './src/glide';
```

`./glide-controls` and `./glide-sheet` are the two published glide entries.
`glide-sheet` pulls the kit's sheet wrapper + fork DOM helpers but keeps Glide
external (the host owns the runtime). The rest of `src/glide` (editors, theme
helpers, the pure grid model) stays in the kit's source barrel for the
playground and its own build, not on `@gabriel/ui-kit`.

`./glide-controls` keeps `@glideapps/glide-data-grid` EXTERNAL — it ships the
renderers and cell factories, never a second copy of Glide. The root entry does
not export the glide module (importing a kit button must not pull a grid).

The grid CSS is not optional — without Glide's root CSS the grid has **zero
height** and no canvas is created (a silent blank grid). The playground imports
it from `vendor/glide-data-grid/dist/index.css`; a host with its own runtime
imports its own fork's CSS.

## Files

| File | Owns |
| --- | --- |
| `GlideSheet.tsx` | the grid wrapper and its props/API: auto-fit OR scrollable columns, frozen columns + row markers, content/fixed height, trailing add row, editable tint, selection/cache, fill/paste/copy/cut/clear, `domCells` + `headerCells`, expandable row details (`expandedRowKeys`/`renderRowDetail`, measured heights), native column resize hook |
| `RowDisclosure.tsx` | `RowDisclosureButton` — the accessible chevron disclosure (name, `aria-expanded`, `aria-controls`, focus ring) used by row-detail hosts |
| `glide-sheet.ts` | the published `@gabriel/ui-kit/glide-sheet` entry (GlideSheet + RowDisclosureButton + cell/types) |
| `cells.ts` | `textCell`, `seededTextCell`, `staticCell`, `actionGlyphCell`, `isSeededNoop`, `buildCopyText`, `buildCutPlan` |
| `gridModel.ts` | pure geometry: selection → rect, range fill, paste, clear, clipboard parsing (`effectiveGridRange`, `expandRangeFill`, `planGridPaste`, `planGridClear`, `parseClipboardGrid`) + `remapGlideSelectionAfterRows` |
| `customCells.tsx` | `kitBadgeCell`, `kitFieldCell` + renderers + the morph editor; the shared `drawIcon`/`roundRect`/`isDark` paint helpers. There is deliberately **no** `kitButtonCell` |
| `controlCells.tsx` | `kitPickerCell`, `kitGlyphCell`, `kitGlyphGroupCell`, `kitActionFieldCell` (+ `wrapActionFieldActivation`, `wrapGlyphGroupActivation`, `actionFieldCellText`) + renderers and guards: painted affordances (no DOM); action-only active-action tone focus wash (same wash as hover, no custom ring) |
| `actionFocus.ts` | pure action-only painted-action keyboard model (no Glide import; root/published): `glideCellActionLabels`, `resolveGlideActionKey`, `withGlideActionFocus` + types — data-bearing action lanes excluded |
| `useGlideCellActionFocus.ts` | shared host hook for active-action state, key handling, pointer sync, selection/blur/data reset and live-region announcement |
| `pendingDraftRowModel.ts` | pure RM-467 model: types, light/dark palette, validation normalization, insert-after display-row composition, issue summaries, revision hash |
| `pendingDraftRows.ts` | opt-in headless `createPendingDraftRows` controller over edit sessions (RM-467): temp keys, insert-after display rows, validation, conflict/lock/discard, created-key mapping (re-exports the model) |
| `pendingDraftCells.tsx` | opt-in `pendingDraftTextCell` (placeholder/disabled/error) + `pendingDraftActionCell` (check/x group) + `pendingDraftRowTheme` |
| `controlGeometry.ts` | pure lane hit-test (`CONTROL_LANE`, `ACTION_LANE`, `GLYPH_LANE`, `PRESS_MS`, `isControlHit`) |
| `editors.tsx` | `createGlideCellEditor`, `useGlideEscapeCancel` (text + kit `PickerField` select; seeds painted picker cells) |
| `overlayBridge.ts` | `createGlideOverlayBridge` — Glide's seam to the shared floating engine (measured layer-local space + shared viewport observer; consumed by the vendor overlay editor) |
| `keyboardReveal.ts` | pure keyboard band/delta helpers for the visible viewport in layer-local px (upward-only shortfall) |
| `overlayBridge.ts` | `createGlideOverlayBridge` / `scrollPageToReveal` — single active-editor coordinator: follow cell on burst, settle, minimal page-only reveal (never grid `.dvn-scroller`, modal-boundary aware), synchronous remeasure + residual clamp (one gap); pure leaf entry `@gabriel/ui-kit/glide-overlay` also feeds the vendor default bridge for raw `DataEditor` callers (connected same-document portal, scroller owner host, explicit prop wins) |
| `pickerCell.tsx` | the legacy `PickerChevron` / `pickerDomCell` passthrough affordance for native picker cells |
| `theme.ts` | canvas `Theme` from the kit mode/accent + cell colours (`createGlideTheme`, `useGlideTheme`, `glideCellColors`, `readGlideAccent`) |
| `chrome.ts` | pure resolved header palette + CSS chrome vars shared by `GlideSheet`, `GlideTableSection` and host adapters (`glideHeaderChrome`, `resolveGlideChrome`, `glideChromeCssVars`, `glideHexIsDark`, `readGlideAccent`; no Glide runtime import) |
| `cellTint.ts` | colour-aware cell helpers (pure, published): `withGlideCellTint`, `withGlideRoleSurface`, `glideSelectionWash`, `GLIDE_SELECTION_WASH_ALPHA`, `GlideCellTint`, `GlideCellTintOptions` |
| `roles.ts` | semantic cell roles + hover policy (pure, published): `GlideCellRole`, `GlideHoverMode`, `DEFAULT_GLIDE_HOVER_MODE`, `resolveGlideCellRole`, `isGlideCellEditable`, `isGlideCellHovered`, `withGlideCellRole`, `withGlideHoverMode`, … |
| `index.ts` / `controls.ts` | the source barrel and the published `@gabriel/ui-kit/glide-controls` entry (controls only, Glide external) |
| `types.ts` | `GlideSheetColumn`, `GlideSheetEdit`, `GlideRange` |

## API reference

Every `GlideSheet` prop/default, the column/edit/range/DOM-cell types, the
imperative `GlideSheetApi`, the full cell-factory field lists, the editor
options and the published-vs-source exports live in **`docs/GLIDE-API.md`**.
The behavior sections below assume those shapes.

## Cell kinds

- **Text** — `textCell(data, opts)`; `seededTextCell(editValue)` puts the value
  in `data` **and** selects it, because Glide's editor seeds from `data`, never
  `displayData` (a computed display value would open blank). `isSeededNoop`
  guards "open + Enter" so it never pins a spurious override.
- **Read-only** — the cell's own `readonly` flag, not a grid option. Mix freely;
  the editable wash only paints writable cells. `staticCell(display, opts)` =
  no editor, read-only, default cursor.
- **`kitBadgeCell`** — a drawn status pill (read-only; kit tones). Field list in
  the API reference.
- **`kitPickerCell`** — a value + a painted 24px chevron lane. ONE click in the
  LANE calls the host's `onOpen` (normally `api.openCellEditor(row, colKey)` →
  the column's `select` editor, the SAME `PickerField` a double-click opens); a
  click on the body only selects; double-click/Enter activate through Glide.
  The cell keeps `copyData`, the grid's selection and its native focus ring.
  The value uses Glide's own `drawTextCell` (same metrics/padding/baseline),
  clipped before the lane.
- **`kitGlyphCell`** — a painted button with NO DOM box. Icon-only (trash /
  plus / chevron / check / x / info / lock / unlock — the unlocked padlock lifts its
  shackle clear of the body with an unmistakable open gap); the lane is a pixel strip at the right edge (factory
  default `GLYPH_LANE = 28`) or `'full'` for a dedicated action column.
  Full-target hover fill (`hoverBg` or the tone's tint), a ~90ms painted press
  flash, `pointer` over the target, `readonly: true`. The action fires exactly
  once: on a lane click via the renderer's `onClick` (which `preventDefault`s
  activation) or on Enter/Space via `GlideSheet.onCellActivated`; the canvas
  keeps focus either way. `label` is both the accessible name and the
  press-flash key — keep it unique per row. Single-action keyboard navigation
  stays ordinary (arrows move cells); a selected focused glyph paints the
  host-stamped tone focus wash — the SAME wash as pointer hover — with the
  grid's existing cell focus outline and no custom inner ring (works with
  hoverMode `none` and a numeric lane via `withGlideActionFocus`).
- **`kitGlyphGroupCell`** — 2+ `KitGlyphButton`s split into equal lanes inside
  ONE cell: row actions need one column, not one per button. Buttons render
  left-to-right; the FIRST is primary until Left/Right moves focus inside the
  cell. Keyboard (multi-action): **Left/Right** move between actions while
  inside the range and release at the first/last boundary to normal grid
  navigation; **Up/Down** stay grid navigation and reset active to 0;
  **Enter/Space** activate the active action (press flash, focus retained, no
  double activation); **Escape** at active > 0 resets to primary without
  clearing selection (at 0 the grid keeps its Escape behavior); **Tab** is never
  intercepted. A pointer click on a segment activates that segment and syncs
  the active index (hover does not change it). The active segment paints the
  SAME tone/hoverBg wash as pointer hover (no extra border/thick ring; the
  grid's existing cell focus outline frames the cell), its hidden gridcell
  description names the active action (`Remove scene 2 (2 of 2)` via
  `glideActionLabel`), and a polite live region announces active changes. Selection change, blur,
  and row/column/data changes reset active to 0. State lives in the shared
  `useGlideCellActionFocus` hook + pure `actionFocus.ts` helpers. Data-bearing
  action lanes (e.g. `kitActionFieldCell`) are excluded from this model.
- **`kitActionFieldCell`** — a text/value cell with ONE painted action glyph in a
  trailing lane (`ACTION_LANE = 24`): the roadmap 416 in-cell info/details lane.
  The value keeps the plain text cell's metrics/alignment, clipped before the
  lane; the glyph is **always painted** (quiet at rest, emphasised on hover /
  selection) so the action is discoverable on touch and never vanishes under
  keyboard focus or span repaint. Only a click in the lane calls `action.onActivate`
  (body clicks still select; and body/keyboard editing stays the host's text
  editor). `copyData`/`value` hold the text only — the lane is never clipboard
  data; long labels ellipsize with `…` before the lane. Delete/Backspace clears
  an editable action-field cell (`onDelete` → `clearActionFieldCell`: empty
  value/display/copy, action/lane/placement kept). Supports `role`, `span`,
  `readonly` (`allowOverlay` defaults to `!readonly`) and emulates `textCell`'s
  editable/read-only rules (non-editable roles always force `allowOverlay:
  false`, so double-click never opens a disabled overlay); hosts wrap its
  action with `wrapActionFieldActivation(cell, selectCell)` so a lane click
  selects that row/cell BEFORE opening details, and read the committed text via
  `actionFieldCellText(editedCell)` when the overlay editor keeps the custom cell
  kind while typing. Click hit-testing measures the label from the cell + theme
  on demand (no global row/label cache, so rename/resize/font/zoom cannot stale
  the lane). Keyboard: **Alt+Enter** on an editable action-field cell
  opens its action; Enter/Space/double-click on a non-editable (structural /
  locked) one does. **Placement:** editable/plain rows use the standard
  trailing lane (`actionPlacement: 'trailing'`); `role: 'structural'` heading
  spans default to `'after-text'` — the lane is painted immediately after the
  (truncated) label with `ACTION_LANE_GAP = 4` px, clamped to the trailing edge
  for long labels, so an info glyph on a merged Account / Description heading
  sits beside the name instead of far away at the span's right edge. On a
  merged `span`, report the SAME action-field cell for every column in the
  span; the fork expands renderer click bounds/localX to the whole span so the
  lane hit-tests where it is painted (the renderer caches the measured label
  width so draw and click share `actionFieldLaneGeometry`), and the host's
  select-before-act selects the span's first column. Data-bearing action lanes
  are **excluded** from the painted-action keyboard model and per-action focus
  ring (`glideCellActionLabels` returns `[]`; `withGlideActionFocus` returns the
  original cell untouched with no `actionFocus` and no `glideActionLabel`
  override). The hidden ARIA mirror announces `Action: <label>` from
  `glideActionLabel`.
- **Pending draft row cells (opts in, RM-467):** `pendingDraftTextCell` paints
  a useful placeholder (empty `data` so the overlay opens blank), an inert `—`
  for disabled dependent fields, inline error text, and keeps valid `0` as a
  value; `pendingDraftActionCell` returns a `kitGlyphGroupCell` with check/x
  buttons and named confirm/discard labels. Pair with `pendingDraftRow` on
  `GlideSheet` (band + dashed perimeter) and `onCellKeyDown` for Enter/Escape.
  No existing grid changes unless it imports/opts in.
- **Buttons** — there is deliberately **no `kitButtonCell`**: an interactive
  button with a text label is either a real kit `Button` mounted with
  `domCells` (native focus/tab order) or a painted `kitGlyphCell` /
  `kitGlyphGroupCell` (icon-only). `kitFieldCell` is the one-click morph face;
  it is not a click handler.
- **`kitFieldCell`** — the closed button face of a morph control; ONE click
  opens the real `MorphSearchField` (`mode: 'search'`) or `MorphActionField`
  (`mode: 'action'`) in the overlay editor (the cell sets
  `activationBehaviorOverride: 'single-click'`).
- **`actionGlyphCell`** — a blank read-only filler the wrapper returns for a
  missing row; it is not a row-action implementation. A row-action column is
  the host's: add an `actions` column and return `kitGlyphCell` /
  `kitGlyphGroupCell` from `getCellContent` (see §Spreadsheet plumbing).
- **`domCells`** — see below.

## Cell roles, selection & hover (roadmap 400)

One semantic model drives paint, keyboard, paste and fill. `GlideCellRole` =
`editable | calculated | read-only | structural | action`, derived from the
SAME rules as the write paths (`resolveGlideCellRole(cell, { columnEditable,
gridReadOnly })`). **Explicit non-editable roles win before any writable
check**: `structural`, `action`, `calculated` and `read-only` are returned as-is
even in a writable column or locked view; only an explicit `editable` or an
unstamped cell defers to the column-writable + grid-readonly + `readonly` rules
(a cell is `editable` only when the column is writable, the grid/view is not
locked, and the cell is not `readonly`). A cell may carry an explicit `role`
(`textCell({ role })`, `staticCell`, `kitGlyphCell`, …); a linked cell with an
allowed override remains `editable`. `withGlideCellRole` stamps the resolved
`glideRole` field the vendored fork paints from; `isGlideCellEditable` gates
writes in `applyEdits` (edit, range fill, paste, cut, clear) so bulk actions
never write through structural, action, calculated or read-only cells.

| Role | Paint |
| --- | --- |
| `editable` | Editable surface + one crisp accent 1px focus outline; the overlay editor keeps the SAME 1px outline (never a stronger editing border). |
| `calculated` | Quiet persistent surface even idle/unfocused (`glideCellColors.calculatedBg`, hover `calculatedHoverBg`) + a header `ƒ` cue on a `role: 'calculated'` column and an ARIA description (`Calculated value`). |
| `read-only` | Muted neutral surface; focused outline uses the muted focus colour (`textMedium` / `glideMutedFocusColor`) — still navigable, selectable and copyable; no fill handle. Locked viewers turn editable cells into read-only. |
| `structural` | Band surfaces preserved; never takes the range/selection tint; a directly focused merged heading gets ONE outline around its full span (no inner 1×1 ring), no fill handle. |
| `action` | Painted controls (disclosure, info, trash, glyphs): press feedback only, no persistent data rectangle/tint/fill handle; `onSelect` prevents pointer selection (keyboard still reaches them). A keyboard-focused action cell paints ONE muted focus outline (never an accent data fill) so focus stays visible without a fill handle. |

**Hover policy.** Every wrapper takes `hoverMode?: 'none' | 'cell' | 'row'`
(default `DEFAULT_GLIDE_HOVER_MODE = 'cell'`, roadmap 416; `row` and `none` are
explicit per-grid opt-ins; `normalizeGlideHoverMode` guards unknown values).
`row` washes the hovered row, `cell` only the hovered cell, `none` removes
decorative hover paint only — focus, clicks/activation, tooltips
(`InlineGlideTable.rowTooltip`), host `onRowHover` and touch keep working.
`withGlideHoverMode` puts the policy on the canvas theme; the fork suppresses
renderer/header hover when it is `none`, and kit control renderers honour it
too. Painted action focus paint is independent of hoverMode (action-only
glyph cells light the same tone wash as hover plus the grid's existing cell
focus outline), so it stays visible under `none`. `InLineGlideTable`/`GlideSheet` repaint only
the cells/rows the policy affects.

**Headers & selection.** A selected column uses the quiet header-focus surface
(`bgHeaderHasFocus`) with `textDark` (high contrast in light AND dark — no
bright accent slab, no same-colour title); columns covered by the current range
use the same quiet tint. Range/selection tint only touches data cells (never
merged structural headings or action controls). `remapGlideSelectionAfterRows`
(in `gridModel.ts`, used by Lemon's `InlineGlideTable`) follows the selected row
KEY across layout changes; if a collapse/delete hides that row, focus lands on
the nearest preceding surviving row (the parent band) with the range collapsed
to one cell — no stale targeting, and the regression case (select Rate under
an expanded account, collapse it) lands on the merged heading with one muted
outline, no blue slab and no fill handle.

The fork patch (patch 10) paints from `cell.glideRole`/column `glideRole` and
theme `glideHoverMode`; action cells keep a muted keyboard focus outline (no
data fill/fill handle) and cells with `glideActionLabel` announce
`Action: <label>` in the hidden ARIA mirror. Merged-span hover coordinates/bounds
expand to the whole span (matching click expansion), and moving the pointer over
an overlay/modal clears stale hover paint. `glide-controls` publishes the pure
role/hover helpers and `remapGlideSelectionAfterRows` so Lemon's adapters share
the exact rules.

**Coloured cells keep their hue when selected (fork patch 12).** A **deliberate
tint** — a cell carrying its own background (`themeOverride.bgCell` on the cell,
row, column or trailing row — e.g. the app's custom-source purple `#f5f3ff` /
`#231d33`, department bands, budget status bands, flash fills) — no longer
turns into the flat opaque `accentLight` slab. When the effective `theme.bgCell`
differs from the outer grid's `bgCell` **and** the cell is not marked
`glideRoleBg: true`, the fork blends the selection accent as a low-alpha wash —
`withAlpha(accentLight, 0.18)` per accent layer — over the cell's own fill;
stacked accents (focus + row/column/range, `accentCount > 1`) deepen it
naturally (`1 - (1 - 0.18)^n`). **Automatic role/hover surfaces** (kit
`GlideSheet`'s editable/calculated/read-only-hover backgrounds, and host
adapters such as Lemon's `InlineGlideTable.withBg` / `applyGlideHoverTint`) are
stamped with `withGlideRoleSurface(cell, bg)` → `glideRoleBg: true`, so they
keep the exact legacy opaque `accentLight` selection tint — normal selected
cells never lose selection contrast and hovered editable cells do not change
fill when the pointer leaves. `withGlideCellTint` clears any `glideRoleBg`
marker (a deliberate tint always washes); kit `GlideSheet` skips role surfaces
when the incoming cell already carries a deliberate own background. Default-bg
cells keep today's exact opaque `accentLight` look; structural/action inert
cells, focus rings, fill handles, headers and markers are untouched. A
host-supplied translucent `accentLight` is already a wash and is used as-is
(never double-washed); unparseable accents (`var(--x)`, named colours) fall
back to opaque `accentLight` (never a black wash). The accepted colour forms
for the wash are `#rgb/#rgba/#rrggbb/#rrggbbaa`, `rgb()/rgba()` and
`hsl()/hsla()`.
The same rule is exported as `GLIDE_SELECTION_WASH_ALPHA` +
`glideSelectionWash(accentLight, accentCount?)` (`src/glide/cellTint.ts`,
published through `glide-controls`); `withGlideCellTint(cell, bg | { bg, text? })`
is the typed way to declare a deliberate tint (writes `bgCell` + `bgCellMedium`,
optional `textDark`; no role change — tinted cells stay editable/read-only/etc.),
and `withGlideRoleSurface(cell, bg)` is the typed way for host adapters to
stamp automatic role/hover backgrounds (`bgCell` + `bgCellMedium` +
`glideRoleBg: true`). Existing cells with `themeOverride.bgCell` need zero
changes. Fork/helper drift is guarded by `glideCellTint.test.ts` (fork wash
constant, `withAlpha` use and `glideRoleBg` marker). Playground specimen:
`glide-colored-cells-demo` (light + dark: tinted purple + plain editable role
surface + static default cell); pixel regression in `glide.spec.ts`.

## Expandable row details (RM-465)

A row can open one full-width React detail region below its body while data
row indices stay stable (the detail is never a cell: copy/paste, fill, row
counts and the a11y grid table ignore it). The host owns expansion state and
keys; the fork owns geometry + the DOM band; `GlideSheet` owns the measured
height cache.

```tsx
const [open, setOpen] = useState<Set<string>>(new Set());
<GlideSheet
  columns={columns}
  rows={rows}
  getCellContent={getCellContent}
  getRowKey={row => rows[row].key}          // expansion follows keys on sort/filter
  expandedRowKeys={open}
  renderRowDetail={(row, key) => <DetailRegion row={rows[row]} />}
  rowDetailEstimate={72}                    // px until ResizeObserver reports
  domCells={rows.map((r, row) => ({ row, colKey: 'name', passthrough: true,
    node: <RowDisclosureButton id={toggleId(r.key)} expanded={open.has(r.key)}
      controlsId={detailId(r.key)} label={r.label}
      onToggle={() => toggle(r.key)} /> }))}
  onColumnResize={(key, width) => setWidth(key, width)}
/>
```

- **Fork geometry** (patch 16): `DataEditor` accepts `getRowDetailHeight(row)`.
  Every geometry walk advances by body + detail (paint positions, scroll
  extents, visible range, overlays, focus rings, fill handle, blit, sticky
  band); body cells, hit-testing and bounds use the body height only, so
  detail space is never a cell and `getRowIndexForY` returns undefined there.
  `getRowDetailHeight` identity changes trigger a repaint when heights settle.
  Row offsets are cached per geometry so scroll events binary-search the top
  row and scan only the visible band (never every row per scroll event).
- **DOM detail band**: `DataEditorWithDomCells` mounts `renderRowDetail(row)`
  for visible rows + the same small overscan as DOM cells, in a full-width band
  that scrolls vertically only (spans frozen panes and viewport width once) and
  is clipped below the column headers and any pinned sticky band. The detail
  box is keyed by `getRowDetailKey(row)` (`GlideSheet` passes `getRowKey`), so
  a focused detail node follows its row through sort/filter, and wheel/touch
  gestures over the band forward to the scroller (nested scroll regions keep
  their own). Content is measured with `ResizeObserver` (batched once per
  frame); the top visible row's content offset is preserved when heights
  change. Pass a stable row key map so cached heights survive reorder;
  `detailLayoutRevision` resets per-row measurements when rows reorder.
- **GlideSheet cache**: heights are cached by row key for the current grid
  width / `rowDetailRevision`; unmeasured rows use `rowDetailEstimate`.
  Changing width or `rowDetailRevision` invalidates cached heights. Details
  are enabled only while `expandedRowKeys.size > 0`, so a collapsed sheet keeps
  Glide's numeric fast paths.
- **Accessibility + keyboard**: the disclosure must be a real button
  (`RowDisclosureButton`) with an accessible name, `aria-expanded` and
  `aria-controls` pointing at the controlled region (`role="region"` +
  `aria-labelledby`). Grid arrows skip detail space; Tab reaches the
  disclosure and the region's controls; Enter on a selected row activates its
  single DOM disclosure (the canvas keeps focus). The debounced accessibility
  table's focused-cell ref and imperative `focus()` never steal focus from the
  canvas — they only follow the a11y cell when focus is already inside that
  subtree, so iPad/WebKit keeps keyboard navigation on the canvas. Escape/
  collapse focus restoration is the host's job (focus the disclosure button
  when a detail closes while focus was inside it). Use `smoothScroll` when
  anchoring matters.
- `onColumnResize(colKey, width)` exposes Glide's native header-edge resize;
  `align: 'right'` now right-aligns the painted header title as well.

## Real DOM headers (`headerCells`)

`headerCells` pins a real control over a column's painted header (keyed by
column key). The click-through contract, the CSS variables and the
`data-glide-header-*` states are in **`GLIDE-API.md` §Real DOM headers**.

## Real DOM inside a cell (`domCells`)

There is no DOM in a Glide cell, so real controls are **pinned over** the cell by
the FORK's `DataEditorWithDomCells` (`vendor/glide-data-grid/dist/esm/dom-cells`):

```tsx
<GlideSheet
  columns={…} rows={…}
  domCells={[{ row: 0, colKey: 'person', node: <PickerField … /> }]}
/>
```

`GlideDomCellSpec` = `{ row, colKey, node, passthrough?, bleed? }`. `colKey`
must match a real column; an unknown key is ignored. `passthrough` and `bleed`
are covered below.

- **Content-space boxes, compositor-scrolled bands.** Boxes are positioned once
  from content geometry (`getContentBounds`) and scrolling moves four clipped
  bands (frozen headers / headers / frozen cells / body cells) with one
  `translate3d` each — no scroll heuristic, no hiding/flash. The fork also
  commits the scroller's visible region inside `flushSync`, so canvas + overlay
  paint on the same offsets in the same frame; frozen panes simply pin, which is
  why there are bands rather than one mover. The mounted window is the visible
  range + overscan, so scrolling never waits for React.
- **The sticky trailing add row is structural**: the body bands end at
  `domCellBottomInset`, so boxes never float on the add row.
- **The box IS the container** — the cell's width/height minus Glide's 4px cell
  inset (the same margin the drawn kit faces use), `overflow: visible`, content
  centred vertically (equal gap above and below at any row height). Lay out
  whatever fits: a row of buttons, a morph field beside an adder, a picker +
  Apply, a Seg. Inner gaps/padding are the host's. **`bleed: true`** drops the
  4px inset and the vertical centring: the node fills the whole cell edge to
  edge (a full-cell button/link).
- Controls keep **native focus, hover, CSS animation and tab order**; a morph
  expands in place instead of floating. The canvas cell underneath should
  return `staticCell('')`.
- Costs: the DOM box **covers** its canvas cell, so Glide selection / keyboard
  navigation / the fill handle skip that cell. A control wider than the column
  spills over the neighbour — size it deliberately.
- Mount only the cells that need it; a DOM box per cell defeats the canvas.
- **Focused cells keep the selection rectangle.** An opaque DOM box covers the
  canvas border, so the fork repaints the same 1px accent rectangle. A
  **button-only** cell (exactly one focusable, a BUTTON) additionally gets the
  grid's own hover tint when focused — as if the row were hovered — using
  `--glide-dom-hover-bg` published by `GlideSheet`. Passthrough boxes paint
  neither (the native canvas border shows through).
- **`passthrough: true`** makes the box click-through (`pointer-events: none`):
  only the node's own `pointer-events: auto` children capture. Use it for a
  small affordance drawn over a NATIVE cell.
- **A SIMPLE picker column is a painted `kitPickerCell`** — value + chevron
  lane, no DOM box:

  ```tsx
  const api = useRef<GlideSheetApi | null>(null);
  getCellContent: (col, row) => col.key === 'person'
    ? kitPickerCell({ value: row.person, label: `Person for ${row.role}`, onOpen: () => api.current?.openCellEditor(row, 'person') })
    : …,
  getEditor: (row, colKey) => colKey === 'person' ? { kind: 'select', items, resolveBy: 'label' } : undefined,
  ```
  The lane click opens the SAME overlay `select` editor as double-click/Enter
  (the editor accepts a painted picker payload and seeds from its `seedValue`).
- **`pickerDomCell`** (`src/glide/pickerCell.tsx`) remains for COMPOUND cells
  and the older demos: a passthrough DOM chevron pinned over a native picker
  cell. Never hand-roll that chevron; prefer the painted cell for new columns.
- `kitFieldCell` remains for the "one click → morph field" variant.
- **Enter activates a DOM cell:** arrow-key navigation moves the grid selection
  onto the cell; Enter (or Space) fires the fork's `onCellActivated` hook, which
  focuses + clicks the cell's control **when it holds exactly one** focusable
  element (a picker, a morph trigger, a single button). Multi-control cells are
  left alone — navigate into them with Tab instead.

## Painted control plumbing

- **`GlideSheet` `onCellActivated?: (cell, event)`** — Glide's activation
  (Enter/Space, double-click, type-to-edit), after the wrapper resolves the
  cell. A glyph/group cell fires `onActivate` (or its first button) exactly
  once and the canvas keeps focus; the host callback still runs. A picker cell
  is left to Glide's own reselect, which opens its overlay editor — never add
  a second activation path.
- **`GlideSheetApi.getCellBounds(row, colKey)`** — the cell rect in VIEWPORT
  coordinates. The playground's dev-only `window.__glideNativeCells`
  (`chevronCenter`/`glyphCenter`) builds lane click points from it, so specs
  never hardcode page coordinates.
- **`GlideSheetApi.selectCell(row, colKey)`** — moves the selection (and focus)
  to one cell. A row action that deletes its row calls it for the same index
  (the row below falls into the deleted slot; the new last row when it was the
  last), so the selection stays where the eye already is.
- **`deselectOnBlur`** drops the selection when focus leaves the sheet (an
  adjacent sheet or a page control); the overlay editor's portal counts as
  "inside". `clearSelection()` is the imperative form. Used by the Single
  cells cards so typing in one card deselects the last one.
- **`baseHeaderHeight={0}`** makes a header-less sheet (one cell in an element):
  the wrapper sets `data-glide-no-header`, and the vendored CSS hides the 1px
  header canvas Glide still creates at that height (vendor patch 7).
- `needsHoverPosition` gives `draw` a cell-LOCAL `hoverX/hoverY`; the renderer
  never paints a second focus rectangle (the grid owns selection), sets
  `overrideCursor('pointer')` over the lane only, and calls
  `requestAnimationFrame` while the press flash is live. The press state is
  keyed by row + the button's accessible label, so labels must be unique per
  row ("Remove scene 12").
- Hover fills are the WHOLE target rectangle (`hoverBg` or the tone's tint, no
  inset pill), stopping at the cell's own 1px border line — the grid's damage
  repaint clips that outer pixel, so a fill painted over it would never clear
  (a stuck coloured border). A SELECTED glyph paints the same tone fill (the
  grid's focus rectangle stays on top), so a keyboard-selected button never
  reads as a neutral box. A group cell splits its lane into equal segments;
  each segment has its own hover, flash and click hit-test.

## Editors (overlay)

The fork styles Glide's overlay editor to be **visually identical to the cell**:
it occupies the cell's exact rect and height, inherits the cell's typography
(font family/size/colour), text origin (cell horizontal padding + 0.5px, the
canvas' own offset) and vertical centring (computed from the theme line rhythm);
square corners, a **1px inset accent outline** (the same border the grid paints
on the selected cell), no drop shadow, no fade. Dropdown/entity editors fill the
same box (their PickerField is `height:100%`), so a picker cell does not change
size or font when it enters edit mode. A padded editor is **exactly one cell
tall and never scrolls** (`overflow-y: hidden`): stock Glide's growing-entry
carries a 6px top margin and its line box can round a fraction over the clip
area, both of which surfaced as a tiny scrollbar inside the floating box.


`createGlideCellEditor(getOpts)` builds Glide's `provideEditor`:

- **Build it ONCE per grid lifetime** (`useMemo(() => …, [])`) with live config
  in a ref. Recreating it builds new component types and **remounts the open
  editor**, dropping keystrokes.
- `text` — a kit-styled input; Enter commits without moving the selection.
- `select` — the kit's ONE value picker, `PickerField appearance="inline"`;
  commits on close, Escape cancels. It also serves painted `kitPickerCell`s:
  the seed comes from the cell payload (`seedValue`/`value`) when the painted
  value is not the stored value.
- `getEditor(row, colKey)` wins over `editors` when the options depend on the
  row.
- Field lists (`GlideTextEditor`, `GlideSelectEditor`, `GlideEditorOptions`)
  and the `columnOffset` rule are in **`GLIDE-API.md` §Editors**.

## Editing & data APIs (roadmaps 466/468/469/471/477)

Shared kit primitives now sit alongside the grid wrapper and are exported from
`@gabriel/ui-kit`: validated edit transactions/session controller (466),
headless selection statistics + optional `SelectionStatsBar` (468), formula
input/suggestions/browser/reference decorations (469), ghost values (471) and
typed date/clock/duration adapters with typed-math preview/commits (477).
The fork also implements the RM-463 inert-cell contract (`selectable: false`,
merged-span arrow navigation, inert-safe edits/clipboard/hover, range-skip and
dead-end focus bump, sticky ancestor band — `FORK-MANIFEST.json` patches
13–15). Contracts, examples and boundaries (host owns
store/evaluator/policy): **`docs/GLIDE-EDITING.md`**; playground
`#glide-editing`; spec `playground/specs/glide-editing.spec.ts`.

## Scene-colour row themes (roadmap 328)

`GlideSheet.getRowThemeOverride(row)` paints a whole data row from a partial
canvas theme (`bgCell`/`bgCellMedium`/`textDark`). It is applied inside the
wrapper's per-cell paint rather than as Glide's native prop: the native prop
also fills the numbered row-marker gutter, making its pale numbers unreadable.
The row band replaces automatic editable/calculated/read-only hover surfaces
(explicit host tints and text overrides still win), the hovered cell uses
`bgCellMedium`, and selection keeps the low-alpha tinted-cell wash. Pair it
with `glideRowTheme({ background, color })` for the scene-colour fallback
mapping; the `#breakdown` playground exposes the `Scene colours` toggle with a
fixture palette mirroring the app fallbacks (light + dark).

## Spreadsheet plumbing (already in `GlideSheet`)

- **One commit per operation**: an edit, a range fill, a paste, a cut/clear each
  call `onCommit(edits)` exactly once → one undo entry in the host.
- **Range fill**: one edit while a multi-cell range is selected writes the value
  across the selection (the host may restrict to one column when column kinds
  differ).
- **Clipboard ownership**: the target sheet handles keyboard shortcuts and
  native paste in capture. Glide's window paste binding is disabled. Other
  sheets may retain selections; never broadcast a paste to them. Editors
  and `[data-paste-owner]` surfaces keep their own clipboard behavior.
- **Row actions have NO built-in column.** `GlideSheet` draws only the columns
  you pass it. A row-action column is the host's: add an `actions` column,
  return `kitGlyphCell` / `kitGlyphGroupCell` from `getCellContent` (or mount a
  DOM button), and keep the key out of `editableKeys`; copy/cut already skip
  any `actions` key. The app's Breakdown / Crew / Locations grids do exactly
  this with the kit control cells.
- **Writes are gated by `editableKeys`** for every path (edit, fill, paste,
  cut, clear); `readOnly` forces every cell read-only + no overlay (Glide has
  no grid-level readonly).
- **`fillHandle={false}`** removes the drag-fill handle. **`disableClipboard`**
  turns off paste interception and the Cmd/Ctrl C/X/V shortcuts (context-menu
  Paste is disabled too; Copy/Cut stay available) — for a grid inside another
  grid's editor.
- **Selection memory** is keyed by `selectionKey` and survives a remount
  (switching page tabs).

## Scrolling, frozen columns, page scale

A card grid auto-fits its columns; a page-scale grid (the Breakdown tab) keeps
them. The opt-ins, all on `GlideSheet`:

- **`scrollable`** — keep each column's declared `width` and scroll sideways.
  Without it the widths are ratios and are scaled to the card (no scrollbar).
- **`freezeColumns={n}`** — pin the first **n DATA columns**. Glide counts the
  row-marker gutter on its own (`freezeColumns + rowMarkerOffset`), so `1`
  freezes `Scene #`, not the gutter. The fork's DOM layer measures the frozen
  cells on their own band (the visible-range stream starts at the first SCROLLED
  column, so they cannot be derived from it) and forwards `freezeColumns` to the
  inner editor.
- **The card width is the LAYOUT width** (`offsetWidth`), never the transformed
  rect: a kit Modal opens with a scale morph (0.94 → 1), and measuring
  `getBoundingClientRect()` mid-morph locked the grid to ~94% of its card — the
  transform never fires a resize, so it never corrected.
- **The scroll pass paints, not the next React frame.** The fork's
  `InfiniteScroller` commits the visible-region update inside `flushSync`, so the
  canvas repaints on the same offsets the native scroll just applied. A deferred
  commit shows up as one-frame drift during a fling — and anything pinned to the
  cells (DOM controls) trails with it.
- **`rowMarkers={{ kind: 'clickable-number', width: 44, startIndex: 1 }}`** —
  the numbered gutter. Glide hands `provideEditor` the RAW column index, so the
  wrapper sets `columnOffset: 1` automatically — never hand-offset editors.
- **`height={px}`** — a fixed viewport: the header stays pinned and rows scroll
  vertically. Omit it for the content-height card grids.
- **`smoothScroll`** — Glide's `smoothScrollX/Y`: the grid translates in pixels
  instead of snapping to cell edges. The Breakdown uses it.
- **Safari scrollbars (fork).** Stock forces `overflow: scroll` on Safari; with
  "always show scrollbars" that reserves a gutter, and an exactly-sized inline
  card latches BOTH bars on (the vertical bar steals width → horizontal bar
  steals height → neither clears). The fork uses `overflow: auto` everywhere,
  and a content-height sheet (no `height` prop) also carries `data-glide-fit`,
  which pins `overflow-y: hidden` — it can never legitimately scroll
  vertically. `scrollable` without a fixed height keeps horizontal scrolling.

### Bottom space (add row + overscroll)

`onAddRow`/`addRowHint` add Glide's trailing row; `addRowSticky` pins it to the
viewport bottom; `overscrollY` leaves extra scroll space below the last row.
The three-way split, the sticky-row DOM-box inset and the fork's overscroll
flattening are in **`GLIDE-API.md` §Bottom space**. A content-height sheet
(`height` omitted) sizes itself to `header + rows + (onAddRow ? 1 : 0)`; a
`height={px}` sheet scrolls inside a fixed viewport.

The page-scale recreations are the playground's `#breakdown` and
`#glide-native-cells` pages (full-window app tabs, not section cards): row
markers, frozen leading columns (a Seg switches the count), smooth scrolling,
real kit editors for the entity columns, and the trailing add row. `#breakdown`
keeps a trash DOM cell in the scrollable Actions column; `#glide-native-cells`
replaces the picker chevrons, trash and add-row actions with PAINTED control
cells (one split action cell: add · trash). Both measure the grid's height from
the flex remainder, so a wrapped toolbar shrinks the grid instead of pushing it
off-screen.

## Single-cell sheets

A one-column, one-row `GlideSheet` with `baseHeaderHeight={0}` is a single cell
(the wrapper marks it `data-glide-no-header`; the fork hides the 1px header
canvas Glide still creates — vendor patch 7). Recipe, keyboard variants and
caveats: **`GLIDE-API.md` §Single-cell shape**.

## The fork (we own the code now)

- **Authoritative baseline:** `vendor/glide-data-grid` — pinned
  `6.0.4-alpha24` (readable ESM + types + CSS + 15 local patches; manifest
  `FORK-MANIFEST.json`). `../glide-data-grid` is stock upstream alpha25, NOT
  rebuild-equivalent; never overwrite the vendored baseline with its build.
- **Wiring:** `scripts/glide-fork.mjs` aliases the specifier to the vendored
  build in every config (kit build, playground, Vitest); `tsconfig.json` maps
  types to `dist/dts`. The npm package stays a peer/dev dependency only.
- **Tooling** (`vendor/glide-data-grid/README.md` §Local patches + §Commands is
  the manual; patch 9 is the dev-only `glide-cell-*` StrictMode fix): drift
  `node scripts/glide-fork-drift.mjs --check` (= `npm run lint:glide`, wired into
  `npm run lint`), verify Lemon `--verify ../lemon_schedule` (allows declared
  target-local patches), distribute `--sync ../lemon_schedule` (refuses targets
  with local patches), manifest refresh `--update-hashes`. Quick patches
  edit `dist/esm/**` with a `// fork:` marker; structural changes go through
  the upstream fork source and are re-vendored only after parity is proven.
- Glide's runtime deps (`lodash`, `marked`, `@linaria/react`,
  `canvas-hypertxt`, `react-number-format`, `react-responsive-carousel`) are
  kit devDependencies and get bundled into the kit's `dist` on build.
- MIT, copyright typeguard Inc. — `vendor/glide-data-grid/LICENSE`.

## Canvas limits

- No CSS/text-selection/tab order in a painted cell. Simple affordances are
  painted (`controlCells.tsx`); anything that needs native focus/tab order,
  text labels, or several real controls in one cell uses `domCells` (the
  fork's layer).
- Accessibility is Glide's hidden ARIA mirror; custom cells expose `copyData`.
- Upstream is quiet (last publish Oct 2025) — treat the pin as ours to move.

## Exports

Published `@gabriel/ui-kit/glide-controls` vs the kit source barrel, with the
full list: **`GLIDE-API.md` §Exports**. In short: the package ships the control-
cell factories (`kitPickerCell`, `kitGlyphCell`, `kitGlyphGroupCell`,
`kitActionFieldCell`), `controlCellRenderers`, the guards, lane geometry and
`pressControlCell`; everything else (`GlideSheet`, text/badge/field cells,
editors, theme, pure helpers) is source-only.

## Playground

Section map, testids and the single-cell cases live in **`docs/PLAYGROUND.md`**
(Data grid): `#glide`, `#breakdown`, `#glide-native-cells` and its **Single
cells** tab / hidden `#glide-single-cell` pop-out. Specs:
`glide.spec.ts` + `glide-native-cells.spec.ts` (split-action Left/Right +
Enter-Space activation, boundary release, Tab stays cell navigation, Escape/Up
reset, hoverMode none, pointer segment sync, single-action unchanged); pure
action model: `glideActionFocus.test.ts`; pure math:
`glideGridModel.test.ts`; tint/wash rule: `glideCellTint.test.ts`; lane hit-test:
`controlGeometry.test.ts`. `glide.spec.ts` samples real canvas pixels for the
`glide-colored-cells-demo` specimen (light + dark): tinted cells keep their
purple hue under the selection wash, default cells keep the opaque
`accentLight` slab.


## Column settings model + View menu (roadmap 402)

- **ONE model + menu/dialog**: `src/glide/columns.ts` (pure resolution,
  presets, store serialization, span remap) and `src/glide/ColumnManager.tsx`
  (`GlideViewMenu` + `GlideColumnManagerDialog`) are root `@gabriel/ui-kit`
  exports. Hosts persist per user × project × grid and pass a
  `GlideColumnViewModel`; zoom/scroll View rows ride `extraItems`.
- **Keys, never positions**: built-in **All columns** is permanent, one action
  away, and includes newly added available fields; personal layouts hide new
  fields until revealed (the manager lists them). Unknown saved keys and
  hidden categories never get specs. Locked fields stay visible/leading;
  frozen identity fields form the leading visible prefix. The last visible
  field cannot be hidden; a corrupted empty layout falls back to the default.
  Presets store visibility/order/frozen + width snapshots locally, outside
  project data, undo and sync.
- **Merged Columns page (RM-433)**: ONE **Columns** dialog (title `Columns`,
  opened by View → Manage columns…) with grouped **Always** (locked) /
  **Frozen** (identity) / **Columns** zones, grip drag (ArrowUp/Down keyboard +
  Escape cancel, no visible up/down buttons), and a visibility checkbox on
  every non-locked row. Hidden fields stay listed muted **in place** in the
  same order (they reorder in the rest zone too); check/uncheck shows or hides
  a row where it sits. Locked/pinned rows have no grip, no checkbox and stay
  fixed leading. Search filters every field including hidden matches (hidden
  rows are already inline, so the old **Reveal** / **Reveal hidden matches**
  flow is gone; `revealGlideColumns`/`revealColumns` stay exported for API
  compatibility); Show all columns / Reset order / Reset widths are compact
  reset actions. Visibility changes have no local undo — layouts remain
  personal local preferences outside project data/undo/sync.
  `remapGlideSpan` maps host merged spans into the visible order.
- **One-list Columns dialog (RM-441)**: no Presets tab and no always-visible
  save form. A compact **View** row holds the current-view trigger (kit
  `ItemManagerDropdown`): its label reads **All columns** only when the
  resolved layout is actually All, **Custom** when no preset matches, else the
  active preset's name. The manager lists built-in All + host built-ins +
  personal presets in one order; built-ins are selectable only (no rename /
  delete / duplicate controls). Personal views are created from the current
  layout via compact inline naming (`model.savePreset`), renamed/deleted in the
  same manager; reserved built-in and duplicate names are refused inline (no
  accidental overwrite) and duplicate is omitted (no fake action). View →
  **Column views** quick-apply uses the same `resolveGlideCurrentView` preset
  list and active check. Item manager primitive support:
  `ItemManagerItem.builtin` hides row actions, `onDuplicate` is optional, and
  `onRename` returning a string shows an inline alert and keeps the editor
  open.
- **Playground**: `#glide` → `glide-column-view-demo` (locked + identity +
  normal fields + host built-in Essential; single Columns dialog, View-row
  item manager create/rename/delete/validation, Column views submenu, hidden
  rows, drag/keyboard/Escape, reset actions).
