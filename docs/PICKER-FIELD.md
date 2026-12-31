# PickerField — the kit's one value picker

Status: **read this before building or changing a value picker.** `PickerField`
is the kit's value layer: a field that STORES an array of keys and edits it
against a catalogue. It is not a command menu (`DropdownMenu`) and not a second
search panel — the panel is the shared `SearchMenu` catalogue.

Source: `src/PickerField.tsx` (component) + `src/pickerModel.ts` (pure mapping).
Consumers: the app's `EntityDropdown` adapter (the app owns domain rules), and
the playground's **PickerField — the value picker** card.

## 1. Value model

```ts
pickerField.values: string[]          // committed keys
onChange: (values: string[]) => void  // one batched call, only when changed
resolveBy?: 'id' | 'label'            // what a key IS (default id)
```

- The kit stores **keys**, never comma strings. The app adapter serialises its
  comma-list format and resolves cast Board IDs.
- `resolveBy="id"` → keys are ids, labels are the face (cast).
- `resolveBy="label"` → keys ARE labels (props, sets, name-keyed categories).
- Commits are emitted in **catalogue order**; keys the catalogue does not know
  (typed creates) stay at the end.
- Opening seeds a local draft from `values`; closing without changes emits
  nothing (no empty undo entries).

## 2. Display

| `display` | Closed trigger |
|---|---|
| `names` (default) | labels joined with `, ` |
| `chips` | one chip per value |
| `count` | `3 selected` |

`formatDisplay(values, items) => string` overrides the text. `renderTrigger`
replaces the closed **chip / morph** face with arbitrary JSX (the editable
input still owns typing). `renderItem(item, checked)` replaces the row content;
the row chrome + selection check stay. `badge`, `trailing` and `anchoredKeys`
are conveniences for the default row.

## 3. Faces (`appearance`)

| Face | Use |
|---|---|
| `inline` | cell editor: thin, transparent, fills the row (`autoGrow` grows with content). Anchor to the full Glide editor and measure before positioning; keep the normal `SearchMenu` open/close morph. |
| `wrap` | multi-line cell editor (textarea, full-box hitbox) |
| `chip` | bordered form trigger with a chevron (Link Manager / rules) |
| `morph` | a button that morphs into the field (form header rows) |
| `button` | a plain dropdown BUTTON — outline box + chevron, **no text input**: click opens the tick list, the trigger stays pressed while open (`data-state="open"`), closing commits, Escape cancels. Its face renders the live draft (`display` / `formatDisplay` / `renderTrigger`), so "2 selected" updates on every tick. |

All faces use the same panel and value model. The `button` face carries the
focus itself (no field), so arrows/Enter work without a text box; pressing the
trigger again dismisses + commits (it must not rely on blur — Safari blurs a
button on mousedown, which used to close-then-reopen it). The panel plays the
shared close morph (it stays mounted through `onClosed`, then unmounts). Coarse sizing follows the global
scale (`useCoarseScale`, `coarsePx`). `skipComma` opens a multi field without
the trailing `, ` (a typed-key cell open); `portalTarget` hosts the panel for
cell editors/modals.

## 4. Editing contract

- Opening seeds `draft = values`; the field text is the display names.
- **Multiple**: the text is a comma list; the LAST segment is the live query.
  A row click toggles, rewrites the text in catalogue order (`…, ` append
  position) and keeps the panel open. **The text is the value**: deleting a
  segment unchecks its row live, and a trailing comma commits the last segment
  (without one it is the query).
- **Single**: opening lists **EVERY option** (the current value stays in the
  field but is only highlighted, and the panel opens scrolled to it). The whole
  typed text is the query. Picking a row commits and closes; `selectAllOnOpen`
  selects the current text so typing replaces it. `allowFreeText={false}`
  ignores typed text that matches no item (day/night, INT/EXT, fixed lists).
- **Commit** on blur, outside click, Tab, or Enter when no row is lit. It emits
  ONE `onChange` only when the set changed. `onExit` fires on commit. Tab uses
  `onTabExit` (Glide/ribbon hand-off) when the host owns navigation; without
  it, Tab/Shift+Tab use native browser traversal to the neighbouring control
  (one commit on exit, none on cancel).
- **Escape cancels** — the draft is dropped and `onEscape` fires. On the morph
  face focus returns to the visible trigger (the hidden field face is inert)
  only when focus is still inside the picker; a host `onTabExit`/`onExit`/
  `onEscape` that moves focus to another control keeps it there.
- **Create from typed**: when the live query has no exact match (and
  `onCreateItem` is set), a synthetic `Add “…”…` row appears **pinned at the
  top** (emerald add-new face, **no checkbox** — it is an action, not a
  record). Ticking it calls `onCreateItem(value)` immediately so the host can
  add the record to the catalogue while the panel is still open. Commit then
  calls `onCreateItem` for any remaining unknown typed segments (deduped), so
  a typed-only value also creates on close. Escape still drops the field value;
  the host owns a cancelled naming modal (it deletes the abandoned member).
- `defaultOpen` / `autoFocus` open a cell editor immediately; `readOnly` renders
  the closed display; `uppercase` is a COMMIT normalization, not a
  per-keystroke rewrite: typing keeps the literal draft, caret and composition
  offsets (a lowercase character inserted mid-value stays in place); matching
  is case-insensitive and `onChange` receives the normalized uppercase value.
- `appearance="wrap"` (RM-454): the visible text, invisible sizing mirror and
  transparent textarea share ONE grid cell/content box, font, line-height
  (`leading-relaxed`), padding and wrapping. Do not return the textarea to an
  absolute overlay outside the padded box — painted text and caret drift and
  clicks land on the wrong line. Closed faces stay compact; editable kit
  fields carry `ui-touch-editable` / `.ui-input` and render at
  `max(16px, 1rem)` on primary coarse-pointer devices (`(pointer: coarse)`,
  RM-452 focus-zoom floor; touch-capable fine-pointer laptops stay compact).

## 5. The SearchMenu seam

`PickerField` owns the field text; `SearchMenu` owns the panel. The seam is:

- `open` / `onOpenChange` — controlled panel (no query clear on close).
- `hideTrigger` + `anchorRef` — render only the panel, anchored to the field
  (the anchor also counts as "inside" for outside-click dismissal).
- `multiple={{ mode: 'live', selectedIds, onDraftChange }}` — rows toggle and
  every mutation notifies the field synchronously; no footer hero.
- `ref` (`SearchMenuHandle`) — `moveHighlight`, `activateHighlighted` (returns
  whether a row was lit), `selectAll`, `close`. The field's input drives them.
- `renderItem` — custom row content; `highlightOnOpen` — value fields open with
  no row lit so Enter commits the typed text instead of picking row one.

Never add a second panel implementation or a `face` prop for the panel.

## 6. Groups, browse and async

`items[].group` + `groups` render category headers. `browse="open"` (plain
headers, short catalogues) or `"accordion"` (long ones); no groups renders a
flat list. During a query every category is a plain header (SearchMenu rule).
Item rows under a section header — accordion categories, `browse="open"` plain
headers and query result sections alike — sit one small step right of the
header. Category headers are **sticky** at the top of the panel's scroller
(opaque theme-aware backing; only the active topmost pinned header gets a
subtle drop shadow — `data-stuck` from `stickyHeaders.ts`, never stacked).
Keyboard navigation stays logical (`revealInScroller.ts` treats pinned headers
as the top of the visible band, so arrows/opened pickers never leave the
lit/selected row hidden under a pinned header or a sticky header lit without
the cursor reaching it).
A picker holding a value opens ON it: the category holding the selection
expands (without the slide animation) before first paint and the list is already
scrolled to the selected row — single and multi (accordion is single-open, so
multi opens the first category holding a selection).

`SearchMenu`'s search box takes an optional `leadingIcon`: it defaults to the
trigger icon (a magnifier), `null` removes it, and any node swaps the glyph.
(`DropdownMenu`'s `searchable` box mirrors this with `searchIcon`.)

`loadItems(query)` is the async source: debounced 400 ms, sequence-guarded,
with a `Searching…` empty state. The seed `items` stay available for the current
value display.

## 7. Keyboard

↑/↓ move the panel highlight; Enter activates the lit row or commits when none
is lit; Tab commits once — native forward/backward traversal to the neighbour
unless the host supplies `onTabExit` (then the key is prevented and handed to
the host); Escape cancels with no commit and returns focus to the visible
trigger on the morph face only if the close left focus inside the picker;
⌘A / Ctrl+A selects the visible set in multiple mode while the panel is open.
The caret stays in the field. Inactive `MorphFieldShell` faces are `inert`, so
hidden faces are never in the tab sequence. Pointer dismissal of a custom
`renderTrigger` SearchMenu leaves focus with the clicked target, while keyboard
Escape/selection closes restore the visible trigger (skipping SVG href nodes and
hidden/inert/disabled candidates). An open SearchMenu claims Escape at window
capture while focus is in its field/panel, so inside a modal it closes only the
panel and leaves the dialog open.

## 8. EntityDropdown parity (app adapter)

| EntityDropdown | PickerField |
|---|---|
| `value` comma string | `values: string[]` (adapter splits/joins) |
| `displayMode` / `resolveBy` | `resolveBy` |
| multi / single | `mode` |
| `variant="chip"` / default / `wrapValue` | `appearance` |
| `items`, `renderItem`, `itemBadge`, `anchoredKeys` | same |
| `keepAlphabetical` / `sortItems` | `sortItems` |
| `onCreateItem` | `onCreateItem` (on commit) |
| `onExit` / `onEscape` / `onTabExit` | same |
| `defaultOpen` / `autoFocus` / `selectAllOnOpen` | same |
| `autoGrow` / `skipComma` / `portalTarget` | same |
| `filterItem` | map to `fields` / `keywords` (the SearchMenu matcher) |
| `SelectDropdown` fixed options | `allowFreeText={false}` + `browseAll` |
| `GroupedSelect` tag/accent/hint rows | `rowClassName` / `renderItem` / `detail` |
| `AsyncResultsDropdown` | `loadItems` |
| cast Board IDs / naming modal / link guard | app adapter (not the kit) |

The app keeps a thin `EntityDropdown` adapter for cast Board IDs, name-keyed
categories, `addNewElement` + the naming modal, and `useLinkedEditGuard`. The
legacy `EntityDropdown mode="select"` maps to PickerField `mode="single"`.

## 9. Record edit (roadmap 449, kit P1 — opt-in)

`SearchMenuProps.editRecord?: RecordEdit<SearchMenuItem>` and
`PickerFieldProps.editRecord?: RecordEdit<PickerItem>` add one neutral action
lane beside a record's name for a record that has a dedicated editor:

```ts
type RecordEditOutcome = 'saved' | 'cancelled' | 'unavailable';
type RecordEdit<T> = (record: T) => { label: string; open: () => Promise<RecordEditOutcome> } | undefined;
```

- **The row still assigns/toggles.** Opening the editor never selects, toggles,
  closes or commits. `label` is the full accessible command ("Edit shared
  fringe: Health"); the button has `aria-haspopup="dialog"`.
- **Eligibility:** real, enabled records only (`disabled`, `disabledIds`,
  `tone: 'create'`, `checkable: false` are filtered — an explicitly disabled
  record is inert for pointer, keyboard Enter and group select-all, and never
  gets a lane). Selection `max` is assignment capacity, not disablement: an
  unchecked row at `max` stays hoverable (its toggle is guarded, with
  `aria-disabled`) so its fine-pointer edit lane still reveals, because editing
  never changes the draft. Typed additions apply the same `max`/`disabledIds`
  rules before commit (on Tab/blur and comma promotion) while preserving keys
  already selected. Returning `undefined` opts a record out; never put trash or
  delete in a picker-launched editor.
  `PickerField` forwards `editRecord` only with stable id keys (`resolveBy="id"`);
  label-keyed pickers ignore it because renaming a label would change the stored
  key itself.
- **Lane:** reserved fixed slot immediately after the name; neutral info glyph
  (never red). Fine pointer reveals on the highlighted row; coarse pointers show
  persistent lanes for every eligible row visible in the scroller (scrolled-out
  rows get no lane; the action layer is clipped to the scroll viewport and
  below stuck group headers, so it never covers pinned actions/footer).
  The button is a DOM sibling **outside** `role="listbox"` (listbox options have
  no interactive descendants), aligned over the slot; with a custom
  `renderItem` the slot is appended automatically after the custom content
  (renderers never place an action glyph themselves). Alt+Enter edits the
  highlighted record — while the edit-enabled panel is open the shortcut is
  consumed even on a row without an editor, so it never falls through to Enter;
  F2 moves focus to its action button; Enter/Space activates; Escape returns to
  the field; Tab exits like the field. The active input exposes
  `aria-keyshortcuts="Alt+Enter F2"` and each edit action button exposes
  `aria-keyshortcuts="Alt+Enter"` while editing is available; no permanent
  hint text is rendered in the panel.
- **Suspension:** the kit notifies `onEditPendingChange(true)` synchronously
  before calling `open()`; PickerField holds its blur/close/commit paths and
  hides/inerts the panel while the editor is open. `open()` must resolve on
  every exit (rejection/throw is treated as `unavailable`). Focus returns to
  the originating field if it still exists (preferring the expanded input of an
  expandable SearchMenu over its inert trigger).
- **Rename by ID:** PickerField rebases the field text from the latest `items`
  labels (using `formatEditing` when supplied) after the editor closes, keeping
  the draft keys and any unmatched live query segment (a trailing segment that
  resolves to an already-drafted key — e.g. `skipComma`'s opening text — is not
  treated as a query). While the text still matches what PickerField generated
  from the draft, edits are reconciled segment-by-segment against that
  generated text: unchanged segments keep their tracked IDs (through trailing
  query typing, a typed comma promoting the query, deleting a trailing
  separator, and edits to an earlier segment), a changed final segment without
  a trailing comma stays the live query, and commit/rebase use the tracked keys
  rather than re-resolving labels — so a rename to an existing/duplicate label
  cannot swap or drop keys, and a duplicate-label `skipComma` cancel cannot add
  an unchecked id; no duplicate is created and no extra commit fires when keys
  are unchanged. Single mode also updates its live filter when the displayed
  value is renamed.
- **Coarse gestures:** the lane uses `useCoarseItemTap` (pointerup activation,
  14px drag slop, ghost-click suppression) and never opens on pointerdown.
- **App ownership:** the app supplies identity, permissions, lock gates, the
  real editor, consequences and undo. Kit owns layout, gesture arbitration,
  focus, suspension and accessible semantics. `DropdownItem.rightAction` is not
  equivalent (no independent keyboard stop/suspension).

## 10. Limits

No submenus, no inline rename, no second panel, no stored comma format. Sets
are anchor-only; notes are not linkable. One panel = SearchMenu.
