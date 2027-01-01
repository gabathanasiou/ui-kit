# The ui-kit playground — read this before changing a demo or a spec

Status: canonical guide for `playground/` (the component zoo + its Playwright
net). `AGENTS.md` keeps the summary; this file holds the detail.

`npm run playground` serves the zoo at `:5183` straight from `src/` (HMR, no
build). `npm run test:playground` runs the regression suite on `:5184`
(`@quarantine` excluded; both desktop Chrome and WebKit-iPad).

## Structure (no monoliths)

- `playground/src/main.tsx` — the `SECTIONS` registry: id, nav group, title,
  blurb, optional `testId`, and the `render(lab)` function. It is the ONE
  source of truth for the rail order and the page body, and it derives the
  scroll-spy ids. Deep links `#<section-id>` work.
- `playground/src/sections/*.tsx` — one module per section; each returns
  `DemoCard`s (never its own `<section>`).
- `playground/src/shell/chrome.tsx` — sticky top bar (brand + coarse-scale
  knob + the mobile "Sections" menu), the section rail (filter + scroll spy),
  `DemoCard`, and `useActiveSection`.
- `playground/src/shell/lab.ts` — the lifted Theme-lab axes (`LabState`).
- `playground/src/demoData.tsx`, `richTextDemo.ts` — shared fixtures (menu
  items, timezones, locations, search records, header-tab icons; rich-text
  tokens + the demo print resolver). The specs depend on these exact labels.
- `playground/src/playground.css` — Tailwind + kit tokens + page chrome.
  `.row` / `.label` are the demo primitives; page chrome classes are `pg-*`.

Adding a demo: put it in the matching section module, wrap it in `DemoCard`,
keep the existing `data-testid`s (they are the spec hooks), and map the file
in `scripts/smartTestSelection.ts` if you add a new one (playground sources are `ALL`).

## The theme applies to the whole page

The Theme lab no longer themes only its preview. `main.tsx` owns
`mode`/`accent`/`surface`, wraps the app in `<ThemeScope mode accent
surface="accent">`, and mirrors `data-mode`/`data-accent`/`data-surface` onto
`<body>` so **portaled surfaces** (menus, tooltips, dialogs) and overscroll
match too. The lab's Surface control remains a **modal-shell** property; the
preview + modal pass it explicitly.

Consequences (learned the hard way):

- The whole-rail/page chrome is token-based (`--ui-panel-bg`,
  `--ui-card-bg/border`, `--ui-accent-*`), never hardcoded light greys.
- Fixed-theme specimens (Button light/dark grids, dark Seg strips) must pass
  `theme="…"` to the kit controls AND live on a matching surface
  (`.pg-surface-light` / `.pg-surface-dark`). The light tab row needs
  `theme="light"` on its buttons.
- The header tabs pass `cloud={false}`: the demo is the app's plain dark bar,
  not a project-chrome accent bar.
- The `seg-light-toggle` spec follows the page accent (emerald by default) —
  a light-mode pressed mirror resolves `--ui-btn-active-bg` to the accent 200
  tint, not the scope-less blue-50.

## Input contrast (why the field rules look the way they do)

- `.ui-input` lives in Tailwind's `components` layer and its text colour is a
  zero-specificity fallback (`:where`), so a consumer's `text-…` utility
  always wins. Before this, a hardcoded dark toolbar field (`text-zinc-300`)
  got the page's near-black text painted over it — invisible typing.
- A field with an **explicit** theme paints its own surface
  (`.ui-number-box[data-theme]`, `[data-morph-search][data-theme] .ui-input`):
  `theme="light"` on a dark card used to mean light text on a dark surface
  (contrast 1.0). Self-contained controls need a self-contained fill.
- Placeholders use `--ui-text-muted` (readable), not `--ui-text-faint`.
- The playground's audit recipe (input text vs effective background per mode)
  is the way to re-check: open the page, switch the lab to light + zinc, then
  dark + emerald, and look for `< 3:1` fields.

## Surfaces → testids

- Buttons: `btn-<theme>-<variant>` (subtle / primary / outline / danger-ghost),
  `btn-<theme>-icon-expand` (the bare-icon face in the same grid); states card:
  pressed, icon-only, minimal, `tab` / `tab-header`; `icon-expand-buttons`
  (icon → label on hover), `icon-reveal-outline|primary` (bare icon → the
  variant's box on hover); **icon toggle** `toggle-icon-button` with
  `toggle-icon-edit` (+ `-status`), `toggle-cycle-button` (+ `-status`, 3+
  states) and the non-expandable labelled / `toggle-icon-only` pair.
- Dropdowns: `ctrl-menu-trigger` (controlled, the app's DayEventsModal
  pattern), light + blue/emerald palettes, `initial-trigger`, `long-trigger` /
  `capped-trigger`, `submenu-trigger`, `icon-dropdown` (+ `-status`, the
  icon-expand trigger), `itemmanager-trigger`,
  `menu-rows-trigger`; edge repro `right-edge-trigger`; multiple selection
  `multi-menu-trigger` / `multi-capped-trigger` / `multi-light-trigger` /
  `multi-menu-status` (the Checkbox ↔ Check icon Seg switches the indicator).
- Search: `search-menu-inline` / `-expandable` / `-browse-expanded` /
  `-flat-picker`, `search-menu-inline-no-icon` / `-pin-icon`,
  `deep-search-status`, `morph-search-field`,
  `morph-search-status`, `searchable-trigger`, `searchable-no-icon-trigger`,
  `searchable-pin-trigger`, `grouped-searchable-trigger`,
  `searchable-trigger-input`, morph anchor rows `morph-master-row` /
  `morph-dept-row` / `morph-add-row` (+ `morph-empty-toggle`, `morph-status`),
  `morph-action-role` / `morph-action-location` / `morph-action-plain`;
  multiple selection `multi-search-accordion` / `multi-search-browse` /
  `multi-search-status`; sticky category headers card `sticky-headers-demo` /
  `sticky-search-accordion` / `sticky-search-browse` /
  `sticky-dropdown-plain` (+ `sticky-dropdown-trigger`) /
  `sticky-dropdown-searchable` (+ `sticky-dropdown-searchable-trigger`) /
  `sticky-dropdown-multi` (+ `sticky-dropdown-multi-trigger`) /
  `sticky-dropdown-submenu` (+ `sticky-submenu-trigger`) /
  `sticky-headers-status`; accordion preview `accordion-preview-single` /
  `accordion-preview-multi` (+ `-status`); PickerField `picker-field-demo` / `picker-commits`,
  record-edit fixture `picker-edit-demo` (values/stats/next, `search-edit-demo`),
  `record-edit-dialog` (Save/Cancel/Unavailable),
  `picker-cast` (+ `-status`), `picker-props`, `picker-location`, `picker-roles`,
  `picker-inline`, `picker-wrap`, `picker-async` (+ `-status`), and the dropdown
  BUTTON face `picker-dropdown-button` / `picker-dropdown-custom` /
  `picker-dropdown-single` (+ `-status`); morph focus faces
  `picker-morph-single` (+ `-status`, `picker-morph-single-next`),
  `picker-morph-host` (+ `-status`, `picker-host-target`),
  `picker-morph-exit-focus` (+ `picker-exit-status`, `picker-exit-target`,
  `picker-escape-target`); custom trigger search faces
  `search-menu-custom-trigger` (+ `custom-search-trigger` / `-outside` /
  `-status`) and `search-menu-svg-trigger` (+ `svg-search-trigger`,
  `svg-search-status`); morph search faces
  `morph-search-icon` / `morph-search-swap` / `morph-search-reveal`
  (+ `morph-search-icon-status`).
- Glide data grid (`#glide`, experimental): `glide-column-view-demo`
- Row details (RM-465): `glide-details-demo` (card) with `glide-details-light`, `glide-details-dark-narrow`, `glide-details-count-light`; `[data-glide-detail-region]` regions, painted disclosure action cells (ARIA name/state in the hidden cell mirror — no DOM disclosure overlay), `glide-details-sheet-light` / `-narrow` sheet attrs. Spec `glide-details.spec.ts`.
  (`glide-column-view-status`, `glide-column-view-trigger`) is the roadmap
  402 / 433 View menu / **Manage columns…** / preset demo with a live DOM table
  preview (including a locked `ID` column). Presets sit in the `Column views`
  submenu (RM-433/RM-441). The **Columns** dialog has no tabs and no save form:
  its compact View row hosts the current-view trigger
  (`[data-glide-current-view-trigger]`, `data-glide-current-view`) opening the
  `ItemManagerDropdown` manager with built-in All + host built-in Essential +
  personal views (built-ins carry no rename/delete/duplicate actions; New view
  uses compact inline naming; duplicate is omitted; inline alerts on reserved
  or duplicate names). The list has grouped `[data-glide-zone="locked|frozen|rest"]`
  headers (Always / Frozen / Columns), rows carrying both
  `[data-glide-order-row]` and `[data-glide-column-row]` with
  `data-column-visible`, `[data-drag-grip]` grips (grip drag, ArrowUp/Down
  keyboard, Escape cancel), locked rows with no grip/checkbox, hidden rows
  muted in place with a `Hidden` badge, search (`[data-glide-column-search]`)
  including hidden matches with no Reveal flow, and compact reset actions
  (`Show all columns`, `Reset order`, `Reset widths`).
  Painted control cells
  (`kitPickerCell` / `kitGlyphCell` / `kitGlyphGroupCell`) live on the full page
  `#glide-native-cells` — see Full pages. `glide-roles-demo` is the semantic
  cell-role + live hover-mode demo (`glide-roles`, `glide-roles-hover`,
  `glide-roles-hover-status`, `glide-roles-status`; default hover = cell, with
  the in-cell info action lane on heading/line item cells and the action glyph
  keeping a muted keyboard focus outline; painting is a manual check).
  `glide-colored-cells-demo` is the colour-aware selection specimen — light
  (`glide-colored-light`) and dark (`glide-colored-dark`) sheets each hold a
  purple `withGlideCellTint` "Custom value" cell, a plain editable "Editable"
  cell (automatic role surface stamped via `withGlideRoleSurface`) and a static
  "Default cell"; selecting the purple one keeps its hue under the low-alpha
  wash, while the editable role-surface cell and default cell keep the opaque
  `accentLight` slab (pixel regression in `glide.spec.ts`, both projects).
  `glide-crew-demo` (the crew card —
  `glide-crew-status` / `-commits` / `-undo` / `-include` / `-report-to` /
  `-precall` / `-add-role`; Person/Report-To are painted native picker cells),
  `glide-gallery-demo` (`glide-gallery-clicks` / `-last` / `-reset`),
  `glide-layouts-demo` (`glide-layout-status`; columns of painted actions,
  in-cell morph fields and pickers — no DOM cells), `glide-buttons-demo`
  (`glide-buttons-status`; the Search and Add columns are in-cell morph
  fields), `glide-notes`. The canvas is not queryable — specs resolve painted
  lane/cell points from the grid's `getBounds` via the dev helper
  `window.__glideDemo` (`cellBounds` / `chevronCenter` / `glyphCenter`); the
  paint itself is a manual check.
- Glide editing & data APIs (`#glide-editing`, roadmap 463/466/467/468/469/471/477):
  - `pending-drafts-card` → `pending-drafts-demo`: `pending-drafts-grid` / `[data-pending-drafts-sheet]` plain rate-table `GlideSheet` (`window.__glidePendingDraftsDemo` exposes `cellBounds`/`openEditor`), `pending-drafts-add`, `pending-drafts-insert-after`, `pending-drafts-discard-all`, `pending-drafts-undo`, `pending-drafts-peer`, `pending-drafts-lock`, feedback `pending-drafts-feedback` (`pending-drafts-guidance` / `-error` / `-conflict` / `-locked` / `-details` / `-refresh`), status `pending-drafts-count` / `-open` / `-history` / `-commits` / `-rows`. Spec `glide-editing.spec.ts` (draft workflow, multi/insert, conflict/lock).
  - `glide-inert-card` → `inert-demo-inner`: `inert-grid` (merged Producers /
    Below span headings, entirely inert row, inert cell D, disabled inert
    action, GEORGE/Qty cells), `inert-commits`, `inert-action-clicks`,
    `inert-rows`; spec asserts merged-span Right/Left, vertical/Tab skipping,
    anchor-from-below + intended column, inert click protection and
    delete skipping without compacting writes.
  - `formula-input-card` → `formula-input-demo`: `formula-input` (combobox),
    `formula-committed-value`, `formula-draft-value`, `formula-commit-log`,
    `formula-commit-count`, `formula-entry-triggers`, `formula-cancel-count`, `[data-formula-book]`,
    `[data-formula-preview]` + `[data-formula-result]`, `[data-formula-reference]`
    decorations and role `alert` errors; the generic `FormulaBrowserDialog`
    opens from the book/F1 and inserts at the caret
    (`[data-formula-browser-search]`). Generic parity cards:
    `formula-popover-card` → `formula-popover-demo` (`formula-popover-input`,
    `formula-popover-commits`; portal `[data-formula-popover]`);
    `formula-math-card` → `formula-math-demo` (`formula-math-input`,
    `formula-math-mode-adjust`, `formula-math-mode-replace`,
    `formula-math-leading`, `formula-math-stored`, `formula-math-draft`,
    `formula-math-commits`, `formula-math-cancels`, `formula-math-log`,
    `formula-math-undo`; host-only Math adjustment + Absolute replace proof);
    `formula-wrap-card` → `formula-wrap-demo` (`formula-wrap-input`,
    `formula-wrap-commits`, `formula-wrap-selection`, plus the bare inline-grid
    specimen `formula-bare-demo` / `formula-bare-input` / `formula-bare-prefix`);
    `formula-suggestions-card` → `formula-suggestions-demo`
    (`formula-suggestions-input`, `formula-suggestions-draft`,
    `formula-suggestions-applied`; custom `[data-suggestion-detail]` /
    `[data-suggestion-checked]` rows); `formula-hook-card` →
    `formula-hook-demo` (`formula-hook-input`, `formula-hook-draft`,
    `formula-hook-selection`, `formula-hook-picks`, `formula-hook-committed`,
    `formula-hook-reset`); `formula-book-card` → `formula-book-demo`
    (`formula-book-open-insert`, `formula-book-open-copy`,
    `formula-book-inserted`, `formula-book-copied`, `formula-book-references`;
    book dialog `[data-formula-browser-variant="book"]`,
    `[data-formula-browser-category]`, `[data-formula-browser-details]`,
    `[data-formula-browser-example]`, `[data-formula-browser-action]`).
  - `ghost-value-card` → `ghost-value-demo`: `ghost-computed`,
    `ghost-relative`, `ghost-arrival`, `ghost-reset-count`; triggers expose
    `data-ghost-tone` (`muted`/`normal`), `[data-ghost-indicator]` and
    `[data-ghost-reset]`; hover/focus shows the kit Tooltip (`role="tooltip"`).
  - `selection-stats-card` → `selection-stats-demo`: `stats-select-gbp`,
    `stats-select-mixed`, `stats-select-zero`, `stats-select-none`,
    `stats-focus-probe`, `selection-stats-bar` (`data-stats-status`,
    `[data-stat-id]`, `[data-copy-stat]`) and `stats-copy-log`.
  - `datetime-entry-card` → `datetime-entry-demo`: `datetime-input`,
    `datetime-preview` (`08:00 + 2h 5m → 10:05`), `datetime-value`,
    `datetime-commits` (Enter applies once, Escape cancels).
- Modals: `modal-open`, `stacked-open` → "Open Modal 2",
  `menu-modal-open` → `inmodal-menu-trigger` / `inmodal-long-trigger` /
  `inmodal-search-pick`, `kb-modal-open` (visualViewport readout; the header's
  Reset clears the input and exercises Close ↔ Reset spacing),
  `rt-modal-open`, `card-open`. Both modal Close variants are named "Close"
  (`data-modal-close`) with an enlarged hit box outside the small glyph; every
  dismissal returns focus to the opener or the next logical control.
- Dialogs: `dlg-confirm`, `dlg-danger` (+ `dnwa-reset`), `dlg-prompt`,
  `dlg-alert`, `dlg-over-host` → `dlg-in-host`, `dlg-spawn-open` →
  `dlg-spawn-child` / `dlg-nested-back|cancel|save`.
- Panels: `panel-trigger` / `panel` (clone-on-unmount; the trigger is in the
  fixed right-hand debug rail so its anchor maths are scroll-independent).
- Inputs: `text-input-demo` (md / proportional / sm / borderless / level with
  a Button / disabled), `number-input-demo` / `-light` / `-toolbar` /
  `-options`, `seg-track-dark|light|blue|emerald`, `seg-tablist`, `seg-chrome`,
  `seg-dense`, `seg-icons`, `seg-icon-collapse` (the tab face: labels collapse
  to icons and reveal on hover), `floating-toggle-demo`, `checklist-trailing`.
- Sizing audit: two views behind the `Measured` / `In a line` Seg —
  `sizing-demo` lists one row per common control, each printing its **live
  measured** height + radius (`data-size-row="<label>"` / `data-size-value`),
  with drift flagged red against the canonical 30px + 6px scale (Seg segments:
  4px, the nested-radius rule); `sizing-lineup` puts the same
  controls in real rows (toolbar / form / filter / dark strip) so baseline
  drift is visible the way it is in the app. Add new controls to BOTH views
  when you introduce one.
- Rich text: `rt-demo`, `rt-editor`, `rt-output`, `rt-print`,
  `rt-style-heading|clear|state`, `rt-insert`; compound tokens (RM-480):
  `rt-compound`, `rt-compound-editor`, `rt-compound-output`,
  `rt-compound-status`, `rt-compound-print`, `rt-compound-cancel`,
  `rt-compound-replace`; boundary spaces (RM-481): `rt-space`,
  `rt-space-editor`, `rt-space-output`, `rt-space-print`.
- Misc: `ctx-target` (+ fixed `ctx-right-edge`), `ctx-long-target` (30 rows —
  the keyboard reveal in a tall menu), `lp-target`, tooltips.
- The item manager demo holds 30 rows so its list overflows: the keyboard has
  to walk (and reveal) rows, not just the active one + the footer.
- Header tabs: `header-tabs-row` (LAST in DOM order — layout-sensitive specs
  assume the surfaces above it keep their positions),
  `header-tabs-collapse-toggle` / `header-tabs-iconmode-toggle`.

## Full pages

`#breakdown` (experimental) LEAVES the showroom: the app tab fills the window
(no rail/top bar), and `breakdown-back` returns to `#glide`. Testids:
`glide-breakdown-demo` (the page surface), `breakdown-freeze` (frozen-column
Seg: Off / Scene # / + Pages / + Script / + I/E / + Set), `breakdown-scene-colours`
(the Scene colours on/off toggle, `aria-pressed`; paints rows from the fixture
palette mirroring the app fallbacks while keeping the row-marker gutter
neutral), `breakdown-scene-count`,
`breakdown-add-scene`, `breakdown-undo`, `breakdown-status`, `breakdown-commits`.
Row-marker gutter, up to six frozen leading columns, smooth scrolling, a
sticky header, kit editors in the cells, a painted trash action cell per row and
canvas-painted sortable column headers (click a header to cycle
none → ascending → descending — no DOM header buttons). The grid has 5 rows of
overscroll space past the trailing add row — blank space, not empty rows.

`#glide-native-cells` (experimental, roadmap 326) is the canvas-native control
cells page: every picker, trash, add and row action is painted on the canvas —
no DOM cell overlays. A zone Seg switches three
shapes — a 60-scene Breakdown, the crew card embedded, and the same card inside
a kit `Modal`. Testids: `glide-native-cells-demo`, `-back`, `-rows`, `-zone`,
`-freeze`, `-hover` (hover None/Cell/Row), `-add`, `-clicks`, `-status`,
`-commits`, `-open-modal`, `glide-native-crew-card`. The action column is one
cell with TWO painted buttons (add · trash, split lanes) and is **not** frozen
by default. Painted actions expose their active action through
`[data-glide-action-live]` (polite live region) and the hidden gridcell's
`aria-description`. The dev-only `window.__glideNativeCells` helper
(`chevronCenter`/`glyphCenter`/`cellBounds`, from the grid's `getBounds`) is how
the spec clicks a painted lane without hardcoding coordinates.

The **Single cells** tab of `#glide-native-cells` is the minimal edit loop:
header-less Glide sheets with no table chrome — Text (type → Enter commits),
Picker (painted chevron), Button (check glyph), Two buttons (split lane),
Toggle (boolean), Locked (static), **Rows ×3** (one column, three rows) and
**Columns ×3** (one row, three columns) for keyboard walking (Arrow keys +
Enter edit in place). Testids: `glide-native-single-<kind>`,
`-text-value`/`-text-status`, `-picker-value`, `-button-clicks`,
`-group-clicks`/`-group-last`, `-toggle-value`, `-rows-value`/`-rows-status`,
`-columns-value`/`-columns-status`; dev helper
`window.__glideNativeCells.singlePoint(key, row, colKey, where, index?, count?)`
(split-segment `index`/`count` for the Two buttons card). A
**Pop out ↗** button opens the hidden `#glide-single-cell` route in its own
window (not in the rail). Mirrors the other experiment's single-cell harness
for a side-by-side canvas-vs-DOM comparison.

## Playground CSS gotchas

- `playground.css` imports Tailwind v4 + `@source '../../src'` — without the
  `@source`, the kit's utilities are never generated (items lay out
  horizontally, modals render `position: static`).
- No `.ui-menu` z-index override is needed: `tokens.css` owns the unlayered
  `.ui-menu { z-index: 10001 }` tier (it beats Tailwind's layered `z-[200]`
  utility), keeping menus above modal overlay/content (z 9999/10000) in both
  floating engines.

## Specs

`playground/specs/*.spec.ts` is the kit's browser regression net (typecheck +
`scripts/check-test-hygiene.mjs` ratchets the count and `waitForTimeout` use;
new specs must be mapped in `scripts/smartTestSelection.ts`). Motion-specs opt back
into real animation with `test.use({ contextOptions: { reducedMotion:
'no-preference' } })`; the suite otherwise runs under reduced motion.
`glide-touch.spec.ts` drives touch gestures on the dedicated
`glide-touch-fixture.html` page (`playground/src/glideTouchFixture.tsx`: a
finite 14×5 sheet — Name, Status, Pick, action-only Run glyph, Note — with
`?retain=1` for `clearSelectionOnOutsideClick={false}` and `?pin=1` for
`freezeColumns={2}` plus sticky ancestor rows 0,1, resizeable through
`window.__glideTouchFixture.setLayout({ width, height })`). It covers tap select,
delayed/double edit, first-tap painted picker, action-only glyph tap without
handles, data/picker-value handles, hold menu, outside clear, pinch
cancellation, directional handles (first cell right/bottom only, interior all
four, logical-limit disappearance with the opposite edge usable), resting
edge strokes that become solid dots in place on press/drag, a non-centre grip
inside the ~44×22px hit band (carved around painted controls), neighbour-cell
activation, handles hidden during real scroll and realigned at settle, WebKit
`user-select: none` on the scroll surface/selected mirror, no document
selection after a hold, selectable editor text, and responsive pinning
(columns and sticky rows progressively release as the viewport shrinks and
return when it grows; the host's requested pin preferences stay untouched).
Gestures run through native CDP touch dispatch on the touch-enabled Chromium
desktop project (real scroll + pointer capture) and through labelled
deterministic synthetic TouchEvent + PointerEvent sequences on the WebKit iPad
project (no prototype overrides). Chromium also runs a native CDP pen pass
(`Input.dispatchMouseEvent` with `pointerType: 'pen'`) covering single tap,
delayed re-tap edit, action-only glyph tap, hold menu, handle drag and pan
scroll, then verifies the real mouse path remains separate.
