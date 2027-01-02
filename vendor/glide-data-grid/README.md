# Vendored fork — Glide Data Grid

This is our **fork** of [`@glideapps/glide-data-grid`](https://github.com/glideapps/glide-data-grid),
vendored so the kit owns the runtime instead of depending on an upstream
release. MIT licensed; copyright typeguard, Inc. (see `LICENSE`).

- **Upstream fork:** https://github.com/gabathanasiou/glide-data-grid
- **Pinned version:** `6.0.4-alpha24` (`upstream-package.json`; npm tarball
  integrity `sha512-o3hq7n5XKS1R7lXZ5vGyTG6O/11qPmu9DQyxPnqOej3UMuQDEe4bJth75pcnYueLCAoffpa8vTB2hz5Q0qZLHg==`)
- **Authoritative baseline:** **this kit tree** (`ui-kit/vendor/glide-data-grid`).
  Lemon's `vendor/glide-data-grid` is the canonical distribution target plus
  explicitly declared app-local patches (patches outside the kit manifest),
  verified by the manifests below. Never maintain independent
  fixes in the two copies and never edit `node_modules`; `--sync` refuses a
  target carrying local patches instead of deleting them.
- **What is here:** the published build — `dist/esm` (readable ESM; TypeScript
  output, unminified), `dist/dts` (types) and `dist/index.css`, plus our local
  patches. Upstream sources are **not** copied here; they live in the fork above.
- **Manifest:** `FORK-MANIFEST.json` — exact file hashes (197 files), pinned
  version/integrity and the machine-checked patch list (markers + files).

## How it is wired

- **Kit:** `vite.config.ts` / `playground/vite.config.ts` / `vitest.config.ts`
  alias the bare import `@glideapps/glide-data-grid` to
  `vendor/glide-data-grid/dist/esm/index.js` via `scripts/glide-fork.mjs`;
  `tsconfig.json` maps the same specifier to `dist/dts/index.d.ts`. The kit's
  `./glide-controls` entry keeps Glide **external** (the host owns the runtime).
- **Lemon:** `vite.config.ts` aliases `@glideapps/glide-data-grid` to
  `vendor/glide-data-grid/dist/esm/index.js`, its CSS import to
  `vendor/glide-data-grid/dist/index.css`, and `@glide-overlay-editor` to the
  vendored overlay editor module (The lazy chunk preload). `tsconfig.json` maps
  the types to `dist/dts/index.d.ts`.
- **npm package:** `@glideapps/glide-data-grid@6.0.4-alpha24` stays installed as
  the kit's peer/dev dependency for the host contract, but **nothing resolves to
  it at runtime or typecheck** — deleting `node_modules/@glideapps/glide-data-grid`
  has no effect.

## Source checkout vs vendored build — not rebuild-equivalent

The sibling source checkout `../glide-data-grid` (observed at `main` `0875d78`,
version `6.0.4-alpha25`) is a **stock upstream** tree. It contains none of the
local patches below (`dom-cells`, `getContentBounds`, `flushSync` scroll paint,
editor chrome, header range tint, overscroll flatten, `openCellEditor` offset,
StrictMode `useDebouncedMemo` fix), and its `dist/` is not committed; it also has
no installed build toolchain (its `build.sh` requires Bash 4 + workspace deps).
A clean rebuild from it therefore **does not reproduce** the vendored
runtime/types/CSS and is **not parity-proven**. Keep the kit vendored tree as the
authoritative baseline and **never overwrite local patches with a clean upstream
build**. If a source rebuild becomes proven later: apply the patches in the fork
source, build there, re-vendor `dist/`, diff against this manifest, and only then
promote it.

## Local patches in this vendored build

Each patch carries `// fork:` / `/* fork:` markers in the vendored files; the
manifest verifies those markers and every file hash. Patch numbers are stable
(docs reference patches 7 and 8).

1. **Overscroll flattening** — `dist/esm/internal/data-grid/render/data-grid-render.js`
   fills the band past the last row with the cell background to avoid phantom
   row lines. RM-550 retired the original per-cell and header overlay layer.
   Render controls on the canvas. Expanded detail rows retain a separate
   measured band (patch 16).
2. **Scroll pass paints the grid + Safari `overflow: auto`** —
   `dist/esm/internal/scrolling-data-grid/infinite-scroller.js` and the
   `[data-glide-fit]` rule in `dist/index.css`. The visible-region update is
   committed inside `flushSync`, so the canvas repaints on the same offsets the
   scroll applied (stock deferred it to React's next commit — a frame late; fast
   flicks left the paint behind). The scroller uses `overflow: auto` in Safari
   too (stock forced `scroll`, reserving a gutter); a content-height sheet
   (`data-glide-fit`) additionally pins `overflow-y: hidden` because its rows
   always fit — otherwise Safari latches both scrollbars on after a row is added.
   Markers: `/* fork: stock forces`, `/* fork: paint the grid in the scroll pass`,
   `/* fork: a content-height sheet`.
3. **`getContentBounds`** — `dist/esm/internal/data-grid/data-grid.js` +
   `dist/dts/internal/data-grid/data-grid.d.ts`, exposed through the editor ref
   (`dist/esm/data-editor/data-editor.js` +
   `dist/dts/data-editor/data-editor.d.ts`). A cell's rect in content space
   (canvas-relative, scroll independent). The row-detail band uses this;
   `getBounds` answers with the last PAINTED offsets and is stale for a frame
   during a scroll. Markers: `/* fork: a cell's rect in CONTENT space`,
   `/** fork: content-space bounds`, `/* fork: content-space geometry`,
   `* fork: gets the CONTENT-space bounds`.
4. **Editor chrome** — `dist/index.css` ("fork: the overlay editor must look
   like the cell it replaces") and
   `dist/esm/internal/data-grid-overlay-editor/data-grid-overlay-editor.js`.
   Square corners, a crisp 1px inset accent rectangle, no drop shadow/fade, the
   cell's exact box/height/padding/font/line rhythm, vertical centring computed
   from the theme line rhythm, exact cell rect (no bloom offset), and no inner
   scrollbar (stock's growing-entry top margin + sub-pixel rounding). Markers:
   `/* fork: the overlay editor must look like the cell it replaces`,
   `/* fork: exact vertical centring`,
   `/* fork: exactly the cell rect`.
5. **Header selection range** — `dist/esm/internal/data-grid/render/data-grid-render.header.js`.
   Stock tinted only the focused cell's column header; every column covered by
   the selection range now tints (`rangeStack` included), matching the range.
   Marker: `/* fork: stock lit ONLY`.
6. **Source maps stripped** — every `*.map` file and `sourceMappingURL`
   comment is removed to keep the vendored tree small (Vite then logs no
   missing-map errors). Enforced by the manifest check; do not add `.map` files.
7. **Zero-height header** — `dist/index.css`. `data-glide-no-header` (a sheet
   with `headerHeight: 0`, the one-cell shape) hides the 1px header canvas Glide
   still creates, so the element is literally the cell. Marker:
   `/* fork: a zero-height header`.
8. **Imperative `openCellEditor` column offset** —
   `dist/esm/data-editor/data-editor.js` +
   `dist/dts/data-editor/data-editor.d.ts`. The API takes a DATA column, while
   `getMangledCellContent` and the overlay's `cell` are RAW (the row-marker
   gutter is column 0). Stock mixed the two: on a grid with row markers it
   opened the PREVIOUS column's content in the clicked cell's box. The fork adds
   `rowMarkerOffset` for both, matching the double-click path (painted picker
   lanes call this API). Markers: `/* fork: open a cell's overlay editor
   imperatively`, `// fork: the imperative API takes a DATA column`,
   `/** fork: open the overlay editor`.
9. **StrictMode-safe `useDebouncedMemo`** — `dist/esm/common/utils.js`.
   Stock only set `mountedRef.current = false` in the Effect cleanup; React
   StrictMode's dev double-mount (setup → cleanup → setup) left it false
   forever, so the debounced `setState` never ran and the grid's hidden
   accessibility table stayed at its initial `null` — no `#glide-cell-*` nodes
   in dev (production never double-mounts, so reruns passed). The fork re-arms
   `mountedRef.current = true` in the Effect setup. Marker:
   `/* fork: re-arm mountedRef`. This is what the roadmap 399 "dev-only missing
   `glide-cell-*` signals" investigation found.

10. **Role-aware selection/fill, hover policy and calculated header cue** —
    `dist/esm/data-editor/data-editor.js`,
    `dist/esm/internal/data-grid/data-grid.js`,
    `dist/esm/internal/data-grid/render/data-grid-lib.js`,
    `dist/esm/internal/data-grid/render/data-grid-render.cells.js`,
    `dist/esm/internal/data-grid/render/data-grid-render.header.js`,
    `dist/esm/internal/data-grid/render/data-grid.render.rings.js`,
    `dist/dts/common/styles.d.ts`,
    `dist/dts/internal/data-grid/data-grid-types.d.ts`.
    Cells carry an optional semantic `glideRole`
    (`editable | calculated | read-only | structural | action`); columns carry
    an optional `glideRole` for header cues. Structural/action cells never take
    the range/selection tint; the focused-cell outline uses the cell span (one
    logical outline around a merged heading), turns muted for
    read-only/calculated/structural/action cells, and action controls keep that
    muted keyboard focus outline without receiving a selection fill or fill
    handle (the fill handle is only drawn for editable cells and an editable
    range target). Header selection keeps readable contrast (`accentFg` on a
    selected column, `textDark` on the range tint) and calculated columns paint
    an `ƒ` cue (paired with an ARIA description on the hidden accessibility
    table). Custom renderer click/select AND hover coordinates for a merged
    span expand to the full span (bounds + cell-local X, hover normalized to
    the span's first column so hover fill/cursor/damage match the painted
    cell); omitting the pointer onto an overlay/modal clears stale hover so
    hover fills never linger after a dialog closes, and `DataEditorRef.clearHover()`
    lets a host clear stale hover explicitly when a dialog/menu opens or closes. Cells carrying
    `glideActionLabel` (an in-cell action lane, roadmap 416) announce
    `Action: <label>` in the hidden accessibility table's `aria-description`.
    `theme.glideHoverMode = 'none'` removes decorative
    cell/header hover and renderer hover while preserving focus, clicks and
    touch; `glideMutedFocusColor` tunes the muted focus ring. Markers:
    `/* fork: semantic Glide cell role`, `/* fork: accessible action label for
    an in-cell action lane`, `/* fork: preserve the semantic column role`,
    `/* fork: structural/action cells never receive`, `/* fork: hoverMode
    'none'`, `/* fork: a selected/range header keeps readable contrast`,
    `/* fork: calculated columns get a non-colour cue`, `/* fork: role-aware
    focus + range outline`, `/* fork: action controls keep a muted keyboard
    focus outline`, `/* fork: renderer click coordinates cover a merged span
    cell`, `/* fork: accessible role description`, `/* fork: announce the
    in-cell action label`, `/* fork: hover coordinates + bounds cover a merged
    span cell`, `/* fork: imperative clearHover`,
    `// fork: clear stale hover when the pointer is obscured`,
    `/** fork: clear stale hover state`, `/* fork: a fill handle is only valid`.

11. **Realm-safe popout-window event detection** —
    `dist/esm/internal/data-grid/data-grid.js`. Popout windows have their own
    `PointerEvent`/`MouseEvent`/`TouchEvent` constructors, so stock
    `instanceof MouseEvent` fails for events from a popout document; a click
    fell into the touch branch and read `ev.changedTouches[0]` on a mouse event
    (`TypeError: Cannot read properties of undefined (reading '0')`). Pointer
    kind and touch detection now duck-type the event shape (`pointerType`,
    `changedTouches`) instead of relying on realm-local constructors. Markers:
    `/* fork: realm-safe pointer/mouse/touch detection`,
    `/* fork: realm-safe click/tap coordinates`.

12. **Tinted-cell selection wash + role-surface marker** —
    `dist/esm/internal/data-grid/render/data-grid-render.cells.js` +
    `dist/dts/internal/data-grid/data-grid-types.d.ts`.
    Stock Glide (and patches 1–11) filled every selected cell with opaque
    `accentLight` (repeated per stacked accent), which completely replaced a
    cell's own `themeOverride.bgCell` (kit themes use opaque `#dbeafe` /
    `#3f3f46`) — a selected coloured cell became a flat grey/blue slab. When
    the effective `theme.bgCell` differs from the outer grid theme's `bgCell`
    **and** the cell is not marked `glideRoleBg: true`, selection blends
    `accentLight` as a low-alpha wash (`withAlpha(accentLight,
    GLIDE_SELECTION_WASH_ALPHA)` — `0.18` per `accentCount` layer) over the
    cell's own background; stacked accents deepen naturally. `glideRoleBg` is
    the explicit role/hover-surface marker stamped by kit `GlideSheet`
    (`withGlideRoleSurface`) and by hosts such as Lemon's
    `InlineGlideTable.withBg`/`applyGlideHoverTint` for AUTOMATIC surfaces —
    editable/calculated/read-only-hover backgrounds keep the exact legacy
    opaque `accentLight` selection tint, so normal selected cells do not lose
    selection contrast. Deliberate tints (`withGlideCellTint`, cell/row/column
    tints, budget bands, status fills, flash red) are never marked and wash
    automatically. Default-bg cells keep the opaque `accentLight` look; a
    host-supplied translucent `accentLight` is already a wash and is used
    as-is (no double-wash). Only safe colour shapes (`#hex`, `rgb(a)`,
    `hsl(a)`) are passed to `parseToRgba`/`withAlpha`; unparseable values
    (`var(--x)`, named colours) fall back to the opaque `accentLight` (never a
    black wash). Role-inert cells, focus rings, fill handles, headers and
    markers are untouched. The kit exports the same rule as
    `GLIDE_SELECTION_WASH_ALPHA` / `glideSelectionWash` and the helpers
    `withGlideCellTint` / `withGlideRoleSurface`; a unit test guards the fork
    constant + marker against drift. Markers:
    `/* fork: tinted-cell selection wash`,
    `/* fork: role/hover surface background marker`.

## Commands

Run from the **ui-kit** root (dependencies: Node only; no sibling repos needed
for kit checks).

### Drift check (also wired into `npm run lint`)

```bash
node scripts/glide-fork-drift.mjs --check   # = npm run lint:glide
```

Verifies the exact file set + sha256 against `FORK-MANIFEST.json`, that
`upstream-package.json` matches the pinned version, that every patch's `fork:`
markers are present, and that no source maps or `sourceMappingURL` comments
exist. Exits non-zero with the exact drifted file list. Deterministic and local
— never reads `../glide-data-grid` or Lemon, safe for CI.

### Verify kit ↔ Lemon parity

```bash
node scripts/glide-fork-drift.mjs --verify ../lemon_schedule
# or with a Lemon worktree/absolute path:
node scripts/glide-fork-drift.mjs --verify /abs/path/to/lemon_schedule
```

Accepts the Lemon repo root or its `vendor/glide-data-grid` directory. First
checks the canonical kit tree, then compares every file byte-for-byte. A target
may declare target-local patches (patch ids not in the kit manifest): shared
patch metadata must stay identical, the target manifest hashes must match its
tree, those local patch files may differ after all canonical markers are
verified, and the target manifest/README may document them. Read-only; exits
non-zero on any missing/extra/changed file or manifest error. From a Lemon
checkout with a sibling ui-kit, the same matching check is:

```bash
node ../ui-kit/scripts/glide-fork-drift.mjs --verify .
```

### Sync canonical kit vendor tree → Lemon

```bash
node scripts/glide-fork-drift.mjs --sync ../lemon_schedule
```

Runs `--check` first (refuses to distribute a drifted kit tree), validates the
target is a `lemon-schedule` checkout whose `vite.config.ts` aliases
`vendor/glide-data-grid` (refuses foreign targets, symlink escapes, anything
under `node_modules`, and targets carrying target-local patches because a
whole-tree swap would delete them — never edit `node_modules`), then copies the
whole `vendor/glide-data-grid` tree (including `README.md` and
`FORK-MANIFEST.json`) with an all-or-nothing staging/backup swap and
re-verifies parity. Never edit Lemon's vendor copy by hand: edit here, update
the manifest, commit, then sync. When Lemon carries an app-local patch, merge
the canonical file changes into that vendor tree and refresh the target
manifest hashes instead of running `--sync`.

### Intentional vendored edit / manifest refresh

```bash
# 1. Edit the vendored file (keep it minimal; add/keep a "// fork:" or "/* fork:" marker).
# 2. Update the patch list in this README + FORK-MANIFEST.json "patches" if the
#    patch files/markers changed, then regenerate the hash map:
node scripts/glide-fork-drift.mjs --update-hashes
# 3. Review both diffs, then verify:
git diff -- vendor/glide-data-grid
node scripts/glide-fork-drift.mjs --check
```

### Build

```bash
npm run build   # kit lib build: esm/cjs + tsc types + controls + css copy
```

The kit build consumes this vendored runtime via the alias but does **not**
write to `vendor/`; it only emits `dist/` and `dist/glide/`. A clean build must
leave `vendor/glide-data-grid/` untouched (`--check` proves it). For
**structural** changes patch the real TypeScript in
`github.com/gabathanasiou/glide-data-grid`, build there, re-vendor
`dist/esm`, `dist/dts`, `dist/index.css`, `LICENSE`, `UPSTREAM-README.md` and
`upstream-package.json` (renamed from `README.md`/`package.json`), drop `*.map`,
re-apply/verify our local patches, and update the manifest — only after parity
is proven.

### Rollback

- **Kit (after a bad vendored change):** prefer `git revert <commit>` (it
  restores both files and `FORK-MANIFEST.json`). Single-file undo:
  `git checkout -- vendor/glide-data-grid/<file>` and
  `node scripts/glide-fork-drift.mjs --check`; if you restored from another
  revision, restore `FORK-MANIFEST.json` from that same revision and run
  `--check` before committing. Never hand-edit the manifest's hashes except
  through `--update-hashes`.
- **Lemon (bad sync):** restore the committed baseline with
  `git -C <lemon-checkout> checkout -- vendor/glide-data-grid`, or (after
  reverting the kit change) re-run
  `node scripts/glide-fork-drift.mjs --sync <lemon-checkout>`. Confirm with
  `--verify <lemon-checkout>`.

Vendored edits are part of our code review. Do not add `.map` files.

13. **Inert cells + merged-span navigation (RM-463)** — `dist/dts/internal/data-grid/data-grid-types.d.ts`
   adds optional `selectable?: boolean` to `BaseGridCell` (`false` = display only;
   no hover/focus/selection/activation/editor/drag/fill/clear/paste target,
   independent of role/readonly). `data-editor.js` adds span-aware, truthful
   keyboard navigation: plain Left/Right exit the current merged span at its
   edges, incoming spans anchor at their first visible column, vertical moves
   keep the intended column and skip inert stops, Tab follows the existing
   right/left keybinding, and bounded searches (Home/End/Page/first/last) never
   produce a phantom selection on an entirely inert row/grid. Pointer
   admission ignores inert cells and anchors span clicks; overlay-edit commit
   moves use the same resolver. Hover paint/events, selection/focus tint, fill
   handles, fill pattern writes, Delete/clear and paste skip inert cells;
   clipboard rectangles keep blank aligned slots for inert cells (never compact
   writes or shift values past them). `data-grid.js` exposes inert cells to the
   accessibility table with their text, `aria-disabled` and no active stop.
   Markers: `/* fork: inert cell contract (roadmap 463)`,
   `/* fork: selectable cells + merged-span navigation (roadmap 463)`,
   `/* fork: inert cell — pointer admission leaves selection alone (RM-463)`,
   `/* fork: inert cells copy as blank aligned slots (RM-463)`,
   `/* fork: inert cells are never hover targets (RM-463)`,
   `/* fork: inert a11y cells expose text without an active stop (RM-463)`,
   `/* fork: inert cells never receive hover/selection paint (RM-463)`,
   `/* fork: inert cells are never fillable (RM-463)`.

14. **Range skip + dead-end focus bump (RM-463 follow-up)** — `data-editor.js`
   makes Shift-range extensions skip inert cells/rows and merged header spans
   (`rangeCellSkipped`), including range-to-edge keys (Home/End), returning
   whether the range changed; successful range moves consume the key (no page
   scroll). PageUp/PageDown clamped onto an inert boundary row scan back toward
   the origin for the nearest selectable row. When a recognized arrow/Home/End/
   Page navigation or range extension has no selectable destination (plain or
   Shift/Alt), the grid consumes the key and nudges the focus/range outline in
   the attempted direction (`triggerFocusBump`: 5px amplitude over 300ms, three
   decaying pulse envelopes `|sin(3πt)|^0.7 * (1 - 0.35t)`, skipped under
   `prefers-reduced-motion: reduce`) instead of letting the page scroll.
   The wrapper exposes `data-glide-focus-bump="left|right|up|down"` while the
   nudge is active. `data-grid.render.rings.js` applies optional
   `offsetX`/`offsetY` to highlight regions after `hugRectToTarget` (new
   optional fields on `Highlight` in `data-grid-render.cells.d.ts`) so edge
   bumps remain visible. Markers: `/* fork: range extensions skip inert cells
   and merged spans (headers)`, `/* fork: directional focus/range ring bump at
   a navigation dead end`, `/* fork: a dead-end navigation owns the key`,
   `/* fork: transient focus-bump offset after hugging (RM-463 follow-up). */`,
   `/* fork: transient pixel offset for a dead-end focus/range bump (RM-463
   follow-up). */`

15. **Sticky ancestor rows (RM-472)** — `DataEditor` accepts optional
   `getStickyRowAncestors(topRow, totalRows)` and
   `getStickyRowPush(pinnedRow, topRow, totalRows)` callbacks. The first
   returns row indexes to pin in order under the column headers;
   `data-editor.js` computes a capped pinned band (at most half the body
   height, deduped/validated) and passes it through the internal
   `theme.glideStickyRows` channel; it asks the host on every render so
   same-count filter/collapse changes refresh the band, reveals body rows below
   the band, and still horizontally scrolls pinned rows into view. The optional
   push callback returns the next sibling row that pushes each pinned row up as
   it approaches the band: mid-row `translateY` gives smooth motion, the pinned
   row's bottom is clamped to the arriving body row's top, lower pinned rows
   clip under earlier ones via `clipTop`, and hit testing only covers each
   row's visible slice so gaps fall through to the arriving body row.
   `data-grid-render.js` paints each pinned row through the same `drawCells`
   renderer in its clipped slice (row separators, column borders) and mirrors
   pinned focus/range outlines including dead-end bump offsets without
   duplicating data or selection; pinned-row damage counts as in view so press
   flashes repaint immediately. `data-grid.js` maps pointer coordinates
   through `getBoundsForPinnedItem` so hover, clicks, actions, anchors and
   activation hit the real pinned row with full-row local coordinates for cell
   renderers; keyboard bounds and imperative `getBounds` use the clipped visible
   slice, and fully hidden pins fall back to their body row instead of
   overlapping the band. The wrapper exposes `data-glide-sticky-rows="0,1"`
   for observability/tests. Markers: `/* fork: sticky ancestor rows (RM-472)`,
   `fork: sticky band hit testing maps to the pinned ancestor row (RM-472).`,
   `/* fork: a pinned sticky row is already visible; body rows`.
16. **Expanding row details (RM-465)** — `DataEditor` accepts optional
   `getRowDetailHeight(row)`. Every geometry walk (`data-grid-lib.js` bounds /
   hit test, `data-grid-render.walk.js` row walking, cell/line/blit/ring/fill
   paint, `scrolling-data-grid.js` visible range + content height,
   `data-editor.js` totals + sticky band, `data-grid-dnd.js` forwarding)
   advances by body + detail while cell bodies, selection, hit tests and bounds
   use the body height only; detail space hits nothing. `scrolling-data-grid.js`
   caches prefix row offsets per geometry so scroll events binary-search and
   scan only the visible band. `data-grid-render.blit.js` compares the callback
   so settled heights repaint. `DataEditorWithRowDetails` (`dom-cells/index.js`)
   renders `renderRowDetail(row)` for visible rows + overscan in a full-width
   React detail band below the body mover (vertical scroll only, clipped below
   headers + pinned sticky band), keyed by `getRowDetailKey(row)` when supplied
   so focused detail nodes follow reorder; wheel/touch gestures over the band
   forward to the scroller (nested scroll regions keep their own), measures
   content with ResizeObserver in one batched callback, and preserves the top
   visible row's content offset when heights change. `data-grid.js` keeps
   debounced accessibility-cell refs and imperative `focus()` on the canvas
   unless focus is already inside the accessibility subtree, so WebKit/iPad
   keyboard activation never drops focus onto a fallback `<td>`. Markers: `/* fork:
   expanding row details (RM-465)`, `getRowDetailHeight`, `getRowDetailKey`,
   `scroll pass-through`, `/* fork: expanding row details end (RM-465) */`.
   Files and exact markers: `FORK-MANIFEST.json` patch 16.

17. **Opt-in native framed table surface (RM-534–539)** —
   `common/styles.d.ts` exports `TableOutline`; `DataEditorProps.tableOutline`
   (`{ color?, width?, radius?, style? }` in CSS px; omitted = unframed;
   `var(--token)` colours resolve live against the visible canvas) is merged
   into the internal theme channel `glideTableOutline`. The grid canvases carry
   an outline bleed and `data-grid-table-outline.js` supplies one surface
   geometry: opaque rounded backing under the cells and headers, content and
   selection rings clipped to the inner silhouette, a crisp filled ring drawn
   last, complete fill-handle clamping and edge-safe two-cycle bounce
   reflection. `data-grid-render.js` clips/repaints the framed surface in a
   single pass (header damage repaints the full column cell, so the leading
   header edge never keeps a stale 1px gutter), `data-grid-render.cells.js`
   routes damage fills through the shared `damageCellFillRect` helper,
   `computeCanBlit` invalidates on DPR/backing-store changes, and `data-grid.js`
   tracks browser zoom and clears stale hover paint on scroll. Inactive grids
   skip pointer geometry unless clearing a previous hover or tracking a drag.
   Same-cell pointer samples share the native damage queue.
   `glideHoverMode: "none"` suppresses the tween while retaining control hit
   testing. Markers: `/* fork: framed surface`,
   `/* fork: framed surface / full-bleed header fills`,
   `/* fork: native opt-in table outline`,
   `/* fork: keep the complete fill handle inside the visible content`,
   `/* fork: scrolling moves a different cell under a stationary pointer`,
   `data-glide-outline`. Files and exact markers: `FORK-MANIFEST.json` patch 17.

18. **Portal-local overlay editor geometry** —
    `dist/esm/internal/data-grid-overlay-editor/overlay-position.js` (new) and
    `data-grid-overlay-editor.js`. The overlay editor is `position: absolute`
    inside a `position: fixed` portal layer (the kit's
    `data-glide-overlay-layer`, Lemon's `#portal`), so its `left`/`top` are
    measured from that layer's padding box, not the viewport. Cell targets
    from `getBoundingClientRect()` are viewport coordinates; subtracting the
    portal's actual border-box origin plus its client border (padding-box
    origin) converts them to local coordinates. Zero-origin and static
    portals keep the original coordinates. The editor follows
    portal/containing-block shifts on `visualViewport` scroll/resize and window
    resize while open. Markers:
    `/* fork: portal-local overlay geometry`. Files and exact markers:
    `FORK-MANIFEST.json` patch 18.

19. **Cell repaint and focus behavior (RM-550)** — `drawCells` reports the
    rectangles it repainted through `damageRects`; `damageCellFillRect` fills
    the complete cell rectangle, and the damage pass uses the grid's own line
    renderer (`drawGridLines`), span exclusions and vertical-border callback
    before drawing focus rings. Incremental single-buffer blits keep the
    existing framed-surface pixels instead of clearing the canvas they are
    about to blit from. Backing-store invalidation runs before blit validity is
    computed, so a rebuilt backing store never blits from cleared pixels; a
    numeric resized-column blit is disabled for double-buffer layouts (whose
    alternate target would have an empty left side) and falls back to a full
    redraw.
    Full-lane actions — including controls that omit `lane` (defaulted to
    `full`) — receive keyboard focus highlighting even under
    `glideHoverMode: "none"`. `lastUpdated` uses a cubic eased fade
    (`flashDuration` in ms, default 640, clamped to 200–1050). The `#shadow-y`
    scrolling shadow begins below the visible pinned band (`shadowTop`).
    Clicking the currently selected cell re-focuses the grid after using
    another control. Markers:
    `/* fork: full-cell damage restores gridlines`,
    `/* fork: reset the framed surface only when the target buffer is not`,
    `/* fork: blit validity depends on the backing-store checks above`,
    `const canBlit = doubleBuffer && typeof rawCanBlit === "number" ? false : rawCanBlit;`,
    `(cell.data?.lane ?? "full") === "full"`,
    `/* fork: sticky ancestor band carries the scroll shadow`,
    `/* fork: clicking the already-selected cell re-focuses the grid`,
    `/* fork: eased change-flash fade`, `cell.flashDuration`, `focusedAction`,
    `damageRects.push`, `readonly flashDuration?: number`. Files and exact
    markers: `FORK-MANIFEST.json` patch 19.

20. **Keyboard-safe overlay editor (shared floating-engine coordinator)** —
    `DataEditor.overlayBridge` is the host's
    `createGlideOverlayBridge(layer, hostRef)` (active editor + host scoped).
    The vendor overlay editor delegates ALL placement to the bridge's
    `coordinate(readTarget)` and subscribes only through `bridge.observe`; the
    editor never clamps on its own. The bridge follows the cell while the
    visual viewport burst is unsettled, waits for the quiet settle, scrolls
    ONLY the page/document scroll container (nearest scrollable page container
    inside a locked modal boundary, else the document scroller — never the
    grid's `.dvn-scroller`) by the minimal upward shortfall, remeasures the
    live cell synchronously, then applies the residual above-keyboard clamp in
    the same update with ONE gap (12px). No reverse/top correction during the
    keyboard session; same-geometry trailing events are ignored (no caret-flash
    re-trigger). The wrapper carries `data-glide-overlay` as a stable test
    hook (never a rect bus). `DataEditor` passes a live `getOverlayTarget`
    resolver so the open editor follows the cell's current bounds. Raw
    `DataEditor` callers that omit `overlayBridge` get a default bridge from
    the pure `@gabriel/ui-kit/glide-overlay` entry: `data-editor.js` resolves
    the portal and creates `createGlideOverlayBridge(portal, scrollRef)` once
    per editor (stable identity) only when the portal is a connected element
    in the grid's own document, then passes the internal scroller ref as the
    owner host so `scrollPageToReveal` starts at its parent and never scrolls
    the grid's `.dvn-scroller`. A body portal with the grid inside a modal
    boundary still refuses to scroll the page behind the dialog. An explicit
    `overlayBridge` prop always wins; invalid/disconnected/cross-document
    portals and explicit `null` keep patch 18's legacy padding-box placement.
    Files and exact markers: `FORK-MANIFEST.json` patch 20.

21. **Touch double-tap / chevron activation + gesture-synchronous editor focus** —
    `data-editor.js` starts the lazy overlay-editor chunk when the grid module
    loads (eager preload); once the chunk resolves the overlay editor renders
    directly (no `React.lazy` Suspense retry) so activation can commit inside
    the pointerup gesture. On touch, cell selection runs BEFORE the click /
    activation handlers (same order as mouse pointerdown-select /
    pointerup-click), so a cold first tap on a painted picker chevron keeps the
    overlay opened by its `onOpen`. Overlay activation uses `flushSync` and
    cancels the pending deferred canvas focus first, so the editor focuses
    inside the gesture and the selection's deferred canvas focus cannot steal
    it. A double-tap on the SAME cell as the previous pointerup selects that
    cell and activates it even when the first tap's controlled `gridSelection`
    update has not committed before the second pointerdown (a single tap on a
    different cell right after another tap never opens), and `reselect` accepts
    the explicit cell so the overlay opens on the tapped cell rather than a
    stale selection. `growing-entry.js` strips `autoFocus` from the DOM input
    (no unguarded React commitHostMount focus), focuses in `useLayoutEffect`
    with the kit's `nativeFocusScroll` policy (touch page fields pan; modal
    fields stay local) only when `autoFocus !== false`, not
    disabled/readonly and not already active. Markers:
    `/* fork: eager overlay-editor preload`,
    `/* fork: double-tapping an unselected/other cell selects it and`,
    `/* fork: focus synchronously in the commit + preventScroll`. Files and
    exact markers: `FORK-MANIFEST.json` patch 21.

22. **Touch selection and outside clicks** — the grid qualifies a stationary
    finger or pen tap before delivering activation. Scrolling, cancellation and
    a second contact disarm the gesture. A tap selects; tapping the selected
    cell edits it. A painted button handles the first tap. Holding inside the
    selection preserves focus and range; holding an unselected data cell selects
    it, then opens its context menu. A translucent stroke marks each extendable
    edge: a whole row via the row marker shows vertical grips, a whole column
    via the header shows horizontal grips, and corner select-all shows none.
    Pressing a grip turns it into a solid dot in place (no stem or offset).
    Button-only cells have no handles. Range changes use the same selection
    callback as keyboard navigation.
    `clearSelectionOnOutsideClick` defaults to true. Set it to false to keep a
    selection while inspecting it, or supply a predicate returning false for
    controls that belong to the grid.

    Custom renderers can return cell-local rectangles from
    `getControlRects(cell, bounds, theme)`. Use the same geometry as the
    renderer's hit test so grips leave painted controls tappable. Action-only
    cells reserve their entire area by default.

    `dist/esm/internal/data-grid/touch-gesture.js` (`createTouchGesture`,
    `isTouchHandleTarget`, `isTouchPointerEvent`)
    owns the gesture lifecycle for `data-grid.js`: one stationary contact within
    the 10px movement threshold, 500ms hold, native scroll/pinch untouched,
    multi-touch (`pointerdown` or `touchstart`) and cancel abort with no
    callbacks/hover/selection, a synchronous down/up pair delivered only at a
    qualified release, a hold inside the selection preserving focus/range or on
    an unselected data cell selecting it, calling the existing `onContextMenu`
    once while held with late native `contextmenu`/click suppression, and
    `[data-glide-touch-handle]` targets ignored for the separate handle owner.
    Markers: `/* fork: touch gesture lifecycle (RM-550)`,
    `export function createTouchGesture`. Files and exact markers:
    `FORK-MANIFEST.json` patch 22.

23. **Picker input mode** — `DataEditor` passes `pickerInputMode` through the
    overlay to custom editors. The default is `search`. In `select-only` mode,
    a picker opens its choices with a read-only input. Keep the selection and
    commit handlers active; locking the cell itself would disable picking.
    Text-only editors retain their own editability rules.

24. **Coarse editor typography** — the overlay supplies a native input font
    of at least 16px and scales the field to the theme's editor size. This
    keeps small cell text consistent while editing. Larger type, picker
    panels and page pinch zoom retain their usual behaviour.

25. **Change flash** — `flash-on-change.js` compares values requested by the
    grid and repaints changed cells in waves. Direct edits stay quiet.
    Supply stable column ids and `getRowKey` for sortable data. Explicit
    `lastUpdated` stamps take precedence. Hosts coordinating their own
    feedback across multiple grids can set `flashOnChange={false}`.

26. **Adaptive pinning** — `adaptive-pins.js` uses the measured grid space
    and column and row sizes to reduce frozen columns, sticky ancestors and
    trailing rows when they crowd out the scrolling area. Resizing restores
    the requested pins without changing the host's saved preferences.
