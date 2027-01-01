# Glide editing & data APIs (roadmaps 466, 468, 469, 471, 477)

Status: **implemented kit primitives** (root `@gabriel/ui-kit` exports + pure
modules). Hosts keep their store, parsing/validation, evaluators, financial
rules, persistence and undo. The kit never imports Lemon and ships no second
formula evaluator; graphs, cycles, cents/major units, wording and policy stay
with the host domain.

Companion pages: behavior/grid plumbing in [`GLIDE.md`](GLIDE.md), field-level
`GlideSheet` reference in [`GLIDE-API.md`](GLIDE-API.md), playground testids in
[`PLAYGROUND.md`](PLAYGROUND.md). Playground section `#glide-editing`; spec
`playground/specs/glide-editing.spec.ts`; pure tests under `src/__tests__/`.

| Item | Module(s) | Playground |
| --- | --- | --- |
| 466 Edit transactions & validation lifecycle | `src/glide/editTransactions.ts` | pure (vitest) |
| 467 Pending draft rows (opt-in) | `src/glide/pendingDraftRows.ts`, `pendingDraftRowModel.ts`, `pendingDraftCells.tsx` | `pending-drafts-card` |
| 468 Headless selection statistics + optional bar | `src/glide/selectionStats.ts`, `src/glide/SelectionStatsBar.tsx` | `selection-stats-demo` |
| 469 Formula editing, references & browser | `src/formulaEditing.ts`, `src/FormulaInput.tsx`, `src/FormulaBrowser.tsx` | `formula-input-demo`, `formula-math-demo` |
| 471 Ghost values | `src/glide/ghostValues.ts`, `src/glide/GhostValueText.tsx` | `ghost-value-demo` |
| 477 Dates, clocks & elapsed durations | `src/glide/dateTimeEntry.ts` | `datetime-entry-demo` |

## 466 — Shared edit transactions

`planEditOperation(op, snapshot, host)` normalizes an operation into stable-key
proposals (`provenance: edit | clear | cut | paste | fill | relative`), plans
against ONE frozen snapshot, applies role/lock gates, host parsing, batch
validation and preview, and reports **protected targets separately from invalid
values**. Raw input + per-cell diagnostics stay on invalid targets.

- `EditSnapshot` = `{ revision, rowKeys, columns: [{ key, editable? }],
  readValue(rowKey, colKey), locked? }` — targets are always `(rowKey, colKey)`,
  never display indices; row reorder does not retarget a draft.
- `EditHost`: `canEdit?(ref, snapshot)` (boolean or `{ allowed, code?, message? }`),
  `parse?(rawValue, target)` → `{ ok, value } | { ok:false, error, code? }`,
  `validateBatch?(parsedTargets, { snapshot, kind })` → `{ ok:false, issues?,
  message? }` (targeted issues mark cells invalid; an un-targeted message is a
  batch error), `preview?(plan, parsedTargets)`.
- `plan.ok` is true only when at least one target is valid and nothing was
  rejected. Protected targets (`column-readonly`, `version-locked`,
  host-denied) never block a paste that still has valid targets.
- `commitEditOperation(op, snapshot, { ...host, commit })` is the ordinary
  blur-commit seam: plan, then call `commit(buildEditCommitBatch(plan))` once
  with every valid target. The host batch owns single-undo.
- `createEditSession(initialSnapshot, { ...host, commit, getSnapshot?,
  onDirtyChange? })` is the opt-in draft/review controller (no persistence):
  - `stage(op)` / `remove(ref)` hold proposals locally across cells; nothing is
    written; `onDirtyChange(dirtyKeys)` reports non-protected cell keys for an
    in-flight edit guard; invalid raw input stays in the plan.
  - `confirm(freshSnapshot?)` refuses invalid/empty drafts; rechecks identity
    (`missing-target`), permission, version lock (`locked`), relevant baselines
    (`baseline`) and revision (`revision`) against a fresh snapshot (the
    argument or `getSnapshot()`). It **fails closed** with conflict kind
    `unavailable` when neither supplies a snapshot (or `getSnapshot()` throws)
    — never falling back to the staged snapshot. A mismatch returns
    `{ ok:false, reason:'conflict', conflict }`, sets status `stale`, keeps the
    draft and never writes; an existing conflict stays visible across a retry
    without fresh state until a fresh recheck succeeds or `refresh()`
    re-baselines the draft. Duplicate/re-entrant confirms return
    `duplicate`/`busy`; a failed host commit returns `commit-failed` and keeps
    the draft for retry. A successful confirm calls `commit` once, clears dirty
    keys and becomes terminal (`duplicate` on later confirms).
  - `refresh(freshSnapshot)` re-baselines the same raw draft after review;
    `cancel()` removes proposals only and clears dirty registration; `stage`
    after commit/cancel throws.

## 468 — Headless selection statistics + summary bar

`computeSelectionStats({ selection, bounds, revision, readCell, reducers },
options?)` is pure and streaming. `selection` accepts `{ ranges?, rows?,
columns? }` or a Glide `GridSelection`; `bounds` is `{ rowKeys, columns:
[{ key, label?, hidden? }], hiddenRows?, merged?, includeHiddenColumns? }`.

- Each selected cell iterates once (overlapping blocks, selected rows/columns
  and disjoint blocks deduplicate); merged non-anchor cells are skipped; hidden
  rows/columns are skipped by default (`includeHiddenColumns` opts in); cells
  whose sample role is `draft`, `detail`, `structural`, `action`, `inert` or
  `excluded: true` are skipped. `read-only`/`calculated` count.
- `readCell({ rowKey, colKey, rowIndex, colIndex })` returns `{ value, kind?,
  unit?, role?, identity?, blank?, error?, excluded? }` — canonical typed
  values, never formatted text. A blank sample stays distinct from valid `0`;
  `errorCells` counts eligible error samples. A reader exception returns
  `status:'error'` with no stats.
- Sample = `{ key, value, kind?, unit?, role?, identity?, error?, blank }`.
  Reducer = `{ id, accepts(sample), init(), add(state, sample), finish(state) }`;
  `finish` returns `{ value, unit?, status?, error? }`. Result per reducer =
  `{ id, value, unit?, contributing, skipped, status, error? }`; statuses:
  `ok`, `empty`, `mixed`, `error`.
- Built-in streaming reducers: `countReducer`, `sumReducer`, `meanReducer`,
  `minReducer`, `maxReducer`, `rangeReducer` (all unit-safe: differing unit
  strings yield `{ value: null, status: 'mixed' }`; `kind`/`unit` options
  restrict acceptance), `medianReducer` (bounded `maxValues`, default 100 000,
  errors past the bound), `uniqueCountReducer` (bounded `maxDistinct`, default
  50 000; optional `keyOf` e.g. `sample => sample.identity`), and
  `defaultSelectionStatReducers()`. Expensive reducers never return partial
  totals.
- `shouldCancel` + `checkEvery` make sync computation cooperative:
  cancellation returns `status:'cancelled'` with empty stats.
  `computeSelectionStatsChunked(input, { schedule?, chunkSize?, isCancelled?,
  onDone? })` yields slices and discards stale results (returned promise
  resolves cancelled; `onDone` only fires for the uncancelled final result).
- React adapter: `useGlideSelectionStats(input, { enabled?, chunked?, chunkSize? })`
  → `{ status: 'idle'|'pending'|'ready'|'empty'|'error', result, error? }`.
  Memoize `input` (selection/bounds/revision/readCell/reducers); effect cleanup
  cancels the previous revision, so drag bursts coalesce and pending state
  never shows stale totals.
- Presentation: `SelectionStatsBar({ state, format, ariaLabel, emptyLabel,
  pendingLabel, errorLabel, copyLabel?, onCopy?, hideCopy?, ... })` consumes
  the computed `state.result` and **never recalculates**. `format(stat, result)`
  returns `{ text, copyText?, ariaLabel?, copyable? }` (or a string); default
  `defaultSelectionStatView` prints raw value + unit. Copy presses keep focus
  on the host surface (`mousedown` default prevented) and announce “Copied”
  for 1.2 s. Empty stats are hidden; mixed/error states render text, not colour
  alone. `SelectionStatsBar` returns `null` while `state.status === 'idle'`;
  hosts gate the input so a **single selected cell never shows a summary**
  (Lemon's `hasMultipleSelectedCells` requires more than one unique selected
  cell across ranges/rows/columns). Multi-cell totals sit inline in persistent
  chrome (a footer or status bar), never floating over the grid, and an outside
  click clears the selection and summary.
- Proven consumers in tests/playground: integer money in minor units formatted
  by the host (mixed GBP/EUR refuses rather than adding), elapsed minutes
  through `formatDurationValue`, valid zero vs blank vs empty, copy without
  focus theft; unit tests cover custom date-span, checkbox-proportion and
  distinct-cast reducers, overlap/large selections and stale-revision
  cancellation.

## 469 — Formula editing, references & browser

Generic plain-text mechanics only — the host evaluator stays authoritative
(`src/formulaEditing.ts`):

- `stripFormulaEntryPrefix(raw)` / `splitFormulaEntry(raw)` consume a typed
  leading `=` entry trigger (never stored).
- `formulaFragmentAt(text, caret)` → `{ start, end, text }` identifier
  fragment; `insertFormulaText(text, caret, insert, range?)` replaces an
  explicit range (e.g. a whole `@Line.Property` token via host
  `replaceRange`) or the caret fragment and returns `{ next, caret }`.
- `formulaDecorationSegments(draft, decorations, { valid? })` turns host
  `{ start, end, id?, color?, backgroundColor?, className?, title? }` ranges
  into non-overlapping text/reference segments (clamped, overlapping/stale
  ranges dropped; `valid:false` clears every decoration). Host owns resolution;
  the kit never parses references back out of text.
- `FormulaCatalogEntry` (`key, kind, label, insert?, detail?, example?,
  keywords?, category?, disabled?`), `searchFormulaCatalog` (whitespace/comma
  terms AND-match key/label/kind/category/detail/example/keywords/insert),
  `formulaCatalogGroups` (preferred order + labels), and
  `createCatalogSuggestionProvider(entries, options?)` (pre-filtered grouped
  suggestions; `openOnEmpty`, `query`, `groupOrder`, `groupLabels`, `enabled`).
  Hosts with special syntax pass a custom `FormulaSuggestionProvider`.
- `FormulaInput` (controlled text input):
  - props: `value` (canonical expression), `onCommit(expression, { changed,
    movement: 'stay'|'tab'|'shift-tab' })`, `onDraftChange?`, `onCancel?`,
    `onEntryTrigger?`, `suggestions?`, `onSuggestionApplied?`,
    `renderSuggestion?(suggestion, { checked, disabled })`, `preview?(draft)`
    → `{ result, detail?, error?, equation? }`, `previewPlacement?: 'below' |
    'popover'` (default `'below'`), `decorate?(draft)`, `onOpenBrowser?`,
    `browserOpen?`, `showPreview?`, `clearDecorationsOnBlur?` (default true),
    `blockCommitOnError?`, `commitOnTab?`, `containEscape?`, `wrap?` +
    `maxLines?` (default 6), `bare?`, `leading?`, `inputStyle?`, `readOnly?`,
    `ariaLabel?`, `placeholder?`, `autoFocus?`, `menuMaxHeight?`, `panelWidth?`,
    `onKeyDown?(event, context)`, `onSelectionChange?`,
    `onEditingDraftChange?`, `ref` (`insert(text, range?)`, `focus()`,
    `getDraft()`, `getCaret()`, `getSelection()`, `setDraft(next, selection?,
    direction?)`, `focusAt(position, end?, direction?)`, `dismissSuggestions()`,
    `moveHighlight(dir)`, `activateHighlighted()`).
  - behavior: IME-safe Enter (uses `isImeConfirm`; composition pauses
    suggestions), suggestions rendered by the shared `SearchMenu` hideTrigger
    panel (ArrowUp/Down move highlight, Enter/Tab activate highlighted, Escape
    closes only the panel), plain-text caret insertion (selection preserved;
    `@` linking via provider `replaceRange`), inline preview/error row with
    `aria-invalid` + `role="alert"`, reference overlay painted from
    `decorate` (ranges carry `id/color/backgroundColor/className/title`;
    cleared on error drafts, readOnly and blur; the mirror tracks scroll/wrap),
    leading `=` consumed with `onEntryTrigger`, Enter/blur commit once
    (`changed:false` when unchanged; Enter followed by blur never
    double-commits), Escape cancels/reverts (or `containEscape` stops
    parent-modal bubbling); pending delayed focus/caret restoration is skipped
    if focus moved in between (e.g. Escape then immediate refocus on WebKit),
    F1/book button opens the host browser without blurring; `browserOpen`
    suspends blur commit and restores focus/caret on close.
  - popover preview (`previewPlacement="popover"`): the same preview content
    renders in a `useDropdownPosition` + `useOverlayMorph` portal popover
    anchored to the field (viewport-clamped, hidden until measured, hidden
    while suggestions/browser are open, `data-formula-popover`), with
    `role="alert"` + `aria-describedby` on errors and invalid drafts still
    blocking Enter/Tab commit. Default below row is unchanged.
  - wrap/inline-grid (`wrap`, `maxLines`, `bare`, `leading`, `inputStyle`):
    swaps input ↔ textarea as the draft wraps, auto-grows to `maxLines` then
    scrolls, collapses newlines to spaces, preserves the caret/selection across
    the swap, keeps Enter committing (Shift+Enter adds no newline), and renders
    the input core chromeless (`bare`, `data-formula-inline` on the field) for a
    host-positioned Glide overlay. The host owns the overlay box/width/portal;
    the kit owns the input core + mirror.
  - suggestion results expose `SearchMenu` options (`browseAll`,
    `browseExpanded`, `expandableGroups`, `groupExpandMode`, `highlightOnOpen`,
    `selectedId`, `key`, `panelWidth`, `maxMenuHeight`), group `count` and
    detail rows; `FormulaSuggestion.payload` is forwarded to
    `onSuggestionApplied`. Hosts with special syntax pass a custom
    `FormulaSuggestionProvider`.
  - host hooks: `onKeyDown(event, { draft, selection, suggestionsOpen, setDraft,
    focusAt, dismissSuggestions })` runs before kit key handling (return `true`
    to consume — compound reference atom selection/peel/Delete/property picker
    stays in the host); `onSelectionChange` observes caret/selection;
    `onEditingDraftChange` reports the live draft while editing (null on blur/
    readOnly/unmount).
  - generic host math proof: the playground's `formula-math-card`
    (`formula-math-demo`) exercises Math adjustment (`+ - × ÷`) and Absolute
    replace (`CELL`/`ME`) through the same field with a host `leading` ghost,
    `preview` popover, commit/Escape hooks and Undo — no Budget grammar or
    evaluator in the kit.
- `FormulaBrowserDialog({ open, onClose, entries, onInsert, closeOnInsert?,
  title?, icon?, searchPlaceholder?, emptyLabel?, categoryLabels?,
  categoryOrder?, width?, variant?: 'simple' | 'book', allCategoryLabel?,
  showInsert?, onReferenceLine?, onCopy?, entryAction?, readOnly? })`:
  - `'simple'` (default) is the flat searchable grouped catalog list with
    detail/example text and accessible buttons; `onInsert` returning `false`
    keeps the dialog open.
  - `'book'` is the three-pane reference browser: category rail (tabs on
    narrow screens) with counts, compact rows (`summary`/`summaryTone`), a
    details pane (`result` tone, detail, example), keyboard navigation
    (ArrowUp/Down/Home/End/Enter, double-click), empty clear-search and footer
    hints. Host actions: `insert` (closes), `reference-line` → `Insert @`
    (`onReferenceLine`), `copy` in `showInsert={false}` mode (copies
    `copyText ?? insert ?? key` via `onCopy` or the clipboard, shows Copied
    without closing), `none` hides the hero; `entryAction(entry)` overrides the
    per-entry action, `readOnly` disables insert/reference. `FormulaCatalogEntry`
    carries `summary/summaryTone/result/action/copyText`; search matches them
    too. Pair with `FormulaInput` `ref.insert(...)` / `browserOpen`.

## 471 — Ghost values

`GhostValue<T>` = `{ value, origin: 'explicit'|'computed'|'inherited'|
'relative'|'default', rawOverride?, explanation?, canReset?, resetLabel?,
sourceKey? }`. Ghosts are real values (including `0` / empty-string values),
never empty placeholders.

- `ghostValue(input)` normalizes raw override/explanation, defaults `canReset`
  true for explicit/relative origins; `ghostValueFromLayer({ value, origin?,
  overridden?, relative?, inherited?, rawOverride?, ... })` classifies a
  domain resolver result: relative → `relative`, overridden → `explicit`,
  inherited → `inherited`, else `computed` (explicit `origin` wins). Explicit
  manual values with `overridden:false` do not default to resettable.
- `ghostPresentation(ghost)` → `{ tone: 'muted'|'normal', showExpression,
  originLabel, sourceText }`: computed/inherited/default muted; explicit/
  relative normal; relative shows the expression indicator; `sourceText`
  appends `expression:`/`override:` when not already in the explanation.
  `ghostCanReset` / `ghostResetLabel` complete the view contract.
- `GhostValueText({ ghost, format?, onReset?, resetLabel?,
  expressionIndicator?, ariaLabel?, testId?, className? })` renders the
  effective value with muted vs normal token text, optional `±` indicator
  (false hides), source exposed on hover **and keyboard focus** via the kit
  Tooltip (`title` fallback), and an explicit reset button only when the host
  provides `onReset` and `canReset` is true. Reset calls the host callback;
  the component never clears formulas or defaults itself.
- Domain mapping examples: Call Times maps `computeElementCallChain` results
  (`source === 'override'` → overridden, signed/relative expression →
  relative, raw override = stored expression, computed → muted); Budget maps
  `budgetQtyState` (`formula` → computed with `canReset:false`, `linked` →
  inherited, `pinned` → explicit override with reset, `manual` → explicit
  manual without reset). `0` remains a real value.

## 477 — Dates, clocks & elapsed durations

Pure typed adapters (`src/glide/dateTimeEntry.ts`) shared by standalone fields
and grid cells. Display preferences live in the host `format` callback; stored
values (`YYYY-MM-DD`, `HH:MM`, elapsed minutes) never parse formatted labels.

- **Dates**: `parseDateInput(raw, { order?: 'dmy'|'mdy' })` accepts ISO
  `YYYY-MM-DD` always and slash/dot local dates only with an explicit order;
  impossible dates and out-of-DatePicker-range (`1900–2100`) dates are rejected;
  blank is `status:'empty'`. `parseCalendarOffset` accepts `d`, `w`, `mo`, `y`
  (combined, optional `and`); elapsed `h`/`m` units on dates return
  `date-time-unit`. `applyCalendarOffset` applies months first (month-end
  clamp: Jan 31 + 1mo → Feb 28/29) then calendar days via `datePickerModel`
  (leap years, DST-safe calendar days, never 24-hour ticks). `formatDateValue`
  formats `iso`/`dmy`/`mdy` for display only. `createDateAdapter({ order?,
  format?, shift?, anchor?, parse?, adjust? })` exposes `supportedOperators:
  ['+','-']`; `shift` is the explicit host policy seam (e.g. skip non-shoot
  days — never inferred from `+1d`).
- **Clocks**: `parseClockInput` normalizes `7:30`, `730`, `0730`, `7:30am`,
  `7:30 pm`, `19:30`, `12a`/`12p`; rejects relative text and out-of-range
  values with distinct `empty`/`invalid` outcomes. `formatClockTime(time,
  '12h'|'24h')`; `addClockMinutes(time, delta)` returns `{ time, dayCarry,
  totalMinutes }` (23:45 + 30m → `00:15`, carry `+1`; 00:15 − 30m → `23:45`,
  carry `−1`). `createClockAdapter({ style?, format?, anchor?, parse?,
  adjust? })` supports `+`/`-` with elapsed duration operands
  (`2h 5m`, `2h and 5m`, `90m`); multiplication/division rejects with
  `unsupported-operator`; calendar units on clocks reject with
  `unsupported-operand`.
- **Durations**: `parseDurationInput` is strict full-string (`1h25`, `1h 30m`,
  `2h and 5m`, `90m`, `45`, `25h`, valid zero `0`/`0m`, empty distinct from
  zero; invalid text rejects). Elapsed colon `1:30` is opt-in
  (`allowElapsedColon`), so a clock label is never misread as elapsed time.
  `createDurationAdapter({ style?: 'h-m'|'compact'|'elapsed'?, round?,
  format?, anchor?, parse?, adjust? })` stores minutes (no midnight wrap, can
  exceed 24h; `formatDurationValue` renders `1h 30m` / `1h30m` / `1:30` /
  `25:00`), supports `+`/`-` durations and `×`/`÷` finite positive scalars;
  division by zero (`zero-divisor`), negative results (`negative-duration`) and
  calendar units reject; `round` controls ×/÷ precision (default nearest whole
  minute, erroring rather than approximating memory). `anchor` carries optional
  host policy metadata (`keepsLiveExpression`, `fixedOverrideNote`) — the kit
  never resolves live call-stage anchors; Lemon's `callTimes.ts` stays
  authoritative. A signed expression outside Math (`+2h 5m`) remains domain
  data; only post-`=` text is typed math.
- **Typed Math** (same preview/commit interaction as 476, not its numeric
  grammar): `parseTypedMathInput(rawAfterEquals)` parses `+`, `-`, `×`/`*`,
  `÷`/`/` and operand; `previewTypedMath(adapter, baseValue, rawAfterEquals)`
  returns `empty | incomplete | invalid | valid` with `display: { left,
  operator, right, result, text }`. Example: clock `08:00` + `+2h and 5m`
  previews `08:00 + 2h and 5m → 10:05`; `08:00` + `+2h 5m` previews
  `08:00 + 2h 5m → 10:05`. Enter applies once; Escape cancels (host input
  owns keys). Unsupported operators/operands, date elapsed units, zero
  divisors and negative durations reject before writes; typed math never
  falls back to stored formulas.
- **Bulk plans**: `planDateTimeEntry(adapter, targets, raw, { emptyMeansClear? })`
  covers typing/fill/bulk-set (empty clears to `null` when allowed; valid zero
  is `value: 0`); `planDateTimePaste(adapter, [{ key, raw }])` parses each
  pasted cell with the same adapter, all-or-nothing (`errors` count); a blank
  pasted cell clears. `planDateTimeMath(adapter, targets, rawAfterEquals)`
  starts each target from its own snapshot and populates `updates` only when
  every target is valid; `planDateTimeMathAcrossTargets([{ key, value,
  adapter }], raw)` rejects mixed kinds with `incompatible-kind` before any
  adjustment. `createDateAdapter`/`createClockAdapter`/`createDurationAdapter`
  are the one adapter path for typing, paste, fill and range shifts.

## 463 — Inert cells and merged-span navigation (fork patch 13)

Glide fork patch 13 (`vendor/glide-data-grid`, manifest patch 13) adds the
optional `selectable?: boolean` field to `BaseGridCell`; `selectable: false`
marks a cell **inert** (display only) independently of renderer, role or
read-only state. The kit exposes the same contract through
`isGlideCellSelectable` / `withGlideCellSelectable` (`src/glide/roles.ts`) and
cell options (`textCell({ selectable })`, `kitActionFieldCell`,
`kitPickerCell`, `kitGlyphCell`, `kitGlyphGroupCell`, `kitBadgeCell`,
`kitFieldCell`). Default behavior is unchanged (selectable).

- **Navigation:** plain Left/Right exit the current merged span at its visible
  edges (`Right → span.end + 1`, `Left → span.start − 1`), incoming spans anchor
  at their first visible column, vertical moves keep the intended column (even
  after a vertical move landed on a span's first column), and every step skips
  inert destinations along the requested axis. Tab/shift+Tab follow the
  existing left/right keybindings through the same resolver; Home/End/Page and
  first/last searches are bounded and never create a phantom selection on an
  entirely inert row or grid. No target means stay put.
- **Pointer / hover / focus:** clicking or tapping inert cells or inert rows
  leaves the selection alone and never fires actions or opens editors; inactive
  cells receive no hover paint/events, no selection wash and no focus ring.
  Pointer selection anchors merged spans at their first column. Inert targets
  are refused in the shared `updateSelectedCell` resolver used by keyboard,
  overlay-edit completion, search and restoration. The hidden accessibility
  table still exposes inert cell text with `aria-disabled="true"` and
  `data-glide-selectable="false"` but no active stop.
- **Edit/clipboard gates:** Delete/clear, paste, fill pattern (source and
  destination) and fill handles skip inert cells. Clipboard text keeps blank
  aligned slots for inert cells (never compacts the rectangle or shifts values
  past skipped positions); cut never clears inert targets. Hosts applying edits
  filter the same way (`GlideSheet.applyEdits`, app `applyEdits`,
  `buildCopyText`/`buildCutPlan` optional selectable predicate).
- **Fixture/spec:** playground `#glide-editing` → `glide-inert-card` /
  `inert-grid` (`inert-commits`, `inert-action-clicks`, `inert-rows`); spec
  `playground/specs/glide-editing.spec.ts` (RM-463 cases both desktop + iPad).
- **Sticky ancestors (fork patch 15, RM-472):** `GlideSheet` /
  `GlideSheetProps` and the fork's `DataEditor` accept
  `getStickyRowAncestors(topRow, totalRows) => readonly number[]` (stable row
  indexes, ordered root→leaf). The fork computes a capped pinned band (≤ half
  the body height), asks the host on each render so same-count filter/collapse
  changes refresh it, paints those real rows under the column headers with the
  same cell renderers, mirrors their focus/range outlines and dead-end bump
  offsets, maps pointer coordinates to the pinned rows (keeping full-row local
  coordinates for cell renderers), reports keyboard/imperative bounds as the
  clipped visible slice and falls fully hidden pins back to their body row,
  counts pinned-row damage as in view for immediate flashes, and clears the
  band when revealing body rows. Pinned rows still horizontally reveal via
  `scrollTo`. Patch 26 applies adaptive pinning here too: a constrained grid
  releases sticky ancestors and trailing rows to reserve a body row and
  restores the requested pins on resize.
  Optional `stickyRowPush(pinnedRow, topRow, totalRows)` (same prop on
  `GlideSheet` / `getStickyRowPush` on the fork) returns the next sibling row
  that pushes a pinned row up as it reaches the band: the pinned row's bottom
  is clamped to the arriving row's body top, lower pinned rows clip under
  earlier ones, and hit testing only covers each row's visible slice so gaps
  fall through to the arriving body row. BudgetSheet wires category → account
  ancestors and the next category/account sibling push from its visible
  filtered/collapsed rows (`stickyBudgetRowAncestors`/`stickyBudgetRowPush` in
  `lib/budget/gridRows.ts`); the next sibling replaces the previous pinned
  stack. Embed exposes `data-glide-sticky-rows` for tests. Spring-loaded drag
  expansion remains open on RM-472.
- **Range skip + dead-end bump (fork patch 14):** Shift+Arrow and range-to-edge
  keys (Cmd/Ctrl+Shift+Home/End/arrows) skip inert cells/rows and merged spans
  (headers) and consume the key on success; PageUp/PageDown clamped onto an
  inert boundary row scan back toward the origin for the nearest selectable
  row. When a recognized navigation/range key (arrows, Shift/Alt arrows,
  Home/End, PageUp/Down) has no valid destination, the grid calls
  `preventDefault`/`stopPropagation` so the page never scrolls, keeps the
  selection put, and nudges the focus/range outline in the attempted direction
  (`triggerFocusBump`: 5px amplitude over 300ms, three decaying pulses
  `|sin(3πt)|^0.7 * (1 - 0.35t)`, skipped under
  `prefers-reduced-motion: reduce`). The wrapper exposes
  `data-glide-focus-bump="left|right|up|down"` while active; Tab at an edge
  still hands focus out. Highlight regions gained optional `offsetX`/`offsetY`
  (applied after `hugRectToTarget`). Markers and hashes are recorded as fork
  patch 14 in `vendor/glide-data-grid/FORK-MANIFEST.json`.

## 467 — Pending draft rows (opt-in, generic)

`createPendingDraftRows<TValue>(options)` is a reusable headless controller over
`createEditSession` (RM-466) — no app/domain imports and no automatic behavior
for existing grids. Hosts keep entities, validation, persistence, exports and
undo; the controller owns temporary `draft:row:<n>` keys (never real ids),
insert-after placement, dirty tracking, discard, conflict/lock rechecks and
created-key mapping.

- Options: `columns` (`{ key, editable?, placeholder? }`), `getRows()`,
  `getRowKey?`, `isLocked? -> boolean`, `createValues?`, `cellAccess?` (dependent
  fields / permission loss), `validate(values, context)` (`{ ok:true, value }` or
  `{ ok:false, errors?, messages?, message? }`), `commit(input) -> realRowKey`
  (called once on a fresh confirm; may throw to keep the draft retryable),
  `allowMultiple?` (default false), `createDraftKey?`, `getRevision?`,
  `draftLabel?`, `onDirtyChange?`, `onChange?`.
- Controller: `createDraft({ insertAfterKey? })`, `stageEdit`, `stageEdits`
  (paste/fill/relative batches), `removeEdit`, `confirm(draftKey)`
  (`{ ok:true, draftKey, rowKey, value, values, batch, plan }` or
  `{ ok:false, reason, conflict?, error?, plan }`), `refresh`, `discard`,
  `discardAll`, `getDrafts()`/`getDraft(key)` (values, baseline, touched,
  attempted, validation, `visibleErrors`, conflict/error/status, dirty, label,
  `editableColKeys`, `firstEditableColKey`), `getDisplayRows(rows?)`
  (`composePendingDraftRows`: inserts `__pendingDraft`-marked rows after anchors
  without mutating real rows, returns `isDraftRow`/`draftKeyAt`/index map),
  `getCreatedKey(draftKey)`, `getDirtyKeys`, `hasDirtyDrafts`, `subscribe`,
  `dispose`.
- Validation runs against baseline + staged valid targets before commit; a
  stale host row change conflicts (`revision`, keep draft), refresh
  re-baselines and re-validates (duplicate/domain errors), lock/permission
  conflict keeps the draft; discard cancels the edit session only. Draft-key
  allocation skips live `getRows()` keys (using `getRowKey` when supplied) plus
  active/created keys, suffixing deterministically so constant custom
  generators terminate; if a live row later arrives with an active draft key,
  the draft surfaces a `revision` conflict and commit refuses rather than
  overwriting or merging either row.
- Presentation helpers: `pendingDraftRowPalette(mode)` /
  `pendingDraftRowTheme(mode)`; `pendingDraftTextCell` (placeholder keeps
  editable `data:''`, disabled shows inert `—`, error paints inline text,
  zero stays a value); `pendingDraftActionCell` (✓ / × `kitGlyphGroupCell`
  with named confirm/discard labels; adds the `x` glyph to `KIT_GLYPH_ICONS`).
  `GlideSheet` opt-ins: `pendingDraftRow?(row, rowIndex)` paints the shared
  tinted band (unless a host `getRowThemeOverride` wins) + inset dashed
  perimeter across the row; `onCellKeyDown?(cell, key, event)` lets hosts map
  Enter/Escape for selected draft rows after overlay editors/pickers consume
  their own keys. Existing consumers passing neither prop are unchanged.
- Host responsibilities: keep drafts out of persistence/presence/exports/stat
  copy, prompt before abandoning dirty work (`hasDirtyDrafts`/`getDirtyKeys`),
  and map one undo to the single `commit` call. `summarizePendingDraftIssues`
  groups repeated warnings with counts + draft labels for accessible details.
- Playground: `#glide-editing` → `pending-drafts-card` (light/dark theme lab);
  pure coverage `src/__tests__/pendingDraftRows.test.ts` +
  `pendingDraftCells.test.ts`; browser wiring in
  `playground/specs/glide-editing.spec.ts` (desktop + iPad).
