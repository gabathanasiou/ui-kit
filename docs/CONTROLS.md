# Controls — buttons, tabs, Segs, toggles, morph fields

Status: **canonical for the control family** — read before adding a control, a
variant or a new face. The token/anatomy rules live in `THEMING.md`; the
playground maps in `PLAYGROUND.md`.

## 1. One scale

| | Standard | Notes |
|---|---|---|
| Height | **30px** | buttons, text inputs (`inputCls`), number boxes, Seg segments (24px inside a 30px track), every picker/morph trigger |
| Radius | **6px** (`--ui-radius-btn`) | inputs, number boxes, buttons, Seg track |
| Nested radius | **`--ui-radius-inset`** = `calc(R_outer − padding)` | Seg segments/pill = 6 − 2 = 4px |
| Tabs | 4px (`rounded`) | header/mini tabs keep their own recipe so the SELECTED pill (`TAB_PILL`) matches |

**Touch editing floor & visible frame (RM-452):** the editable-text safeguard
(`max(16px, 1rem)` + `>=20px` line-height) applies ONLY on a primary coarse
pointer **with `coarseScale > 0`** (root `data-ui-touch-floor`, published by
`syncCoarseCssVars`). At **coarseScale 0** a coarse device is compact/desktop
parity: no forced 16px floor, no forced 20px leading, and compact density is
honoured. Never gate the floor on `any-pointer: coarse`/`maxTouchPoints`;
touch-capable laptops driven by a mouse stay desktop. Never use
`user-scalable=no`/`maximum-scale`. `frameMetrics.ts` owns the shared
`readFrame(win)` (`Frame`: visual/layout/safe/usable/scale) and rAF-coalesced
`observeFrame(win, apply)` (one listener set per window; safe rails intersect
the visual viewport rather than double-subtracting; zoom>1 pauses automatic
reveals/repositioning). `useDropdownPosition`/ContextMenu position inside
`frame.usable`; `Modal fit="visible-if-needed"` caps to the usable height even
with the keyboard up, keeps a scrollable body + reachable footer and allows
whole-card scroll when chrome alone cannot fit. App consumers own viewport CSS
vars, navigation policy, browse-vs-edit touch intent and raw controls.

**Canonical coarse tokens (`src/coarseTokens.ts`):** every responsive size is
a desktop → coarse pair interpolated by the global `coarseScale` knob (0 =
desktop/minimum + compact parity, 0.5 = default, 1 = full touch); fine pointers
always resolve the desktop endpoint. At **scale 0 on coarse**, compact density
is honoured and the editable floor/leading is off — exactly the fine-pointer
compact geometry. `useCoarseTokens()` is the reactive source (derived from
`useCoarseScale`/`coarsePx`); `resolveCoarseTokens()` is its pure test twin.
Families (all interpolated, not hard-coded per component): `input` (md/sm),
`button` (subtle/primary/tab/minimal/gap/iconOnly), `toolbar` (controls,
inputs, numeric box, divider, picker, row labels, section headers, icons,
gaps), `seg` (track/dense/chrome), `modalFooter`, `menu` (row/indent/group/
input/header/icon/actionButton/editLane/touchTarget/pad/scrollMargin),
`pickerField` (chip/badge), `iconButton`, `check` (checkbox/mark/label/pill/
gap/checklist/radio/selection/footer/list chrome), `datePicker` (nav/cells/
months/chips/year/header/footer), `cardSection`, `numberInput`,
`formulaBrowser`, `glide` (row/header/font/padding/glyph/meta/annotation
lane), `modal` (header/flat/footer/reset), `dialog`, `tooltip`, `meta`,
`chrome`, `editor` (surface padding + token/suggestion sizes), `dragGrip`,
`formatSwatch`. Every numeric leaf is published as a **native CSS custom
property** `--ui-<kebab-path>` on `document.documentElement` (e.g.
`menu.row.px` → `--ui-menu-row-px`, `menu.row.lineHeight` →
`--ui-menu-row-line-height`), plus `--ui-coarse-scale` (unitless).
`syncCoarseCssVars()` refreshes them (automatically on every
`setCoarseScale`), and the root carries `data-ui-touch-floor` only while the
floor safeguard is active. App CSS can consume the current geometry directly
without JS hooks or `@media (pointer: coarse)` blocks:

```css
.panel { padding: var(--ui-menu-row-py) var(--ui-menu-row-px); font-size: var(--ui-menu-row-fs); }
```

`inputCls(size)` stays the static class helper (desktop classes + `ui-input
ui-touch-editable`); pair it with `style={useInputSize(size)}` for proportional
coarse sizing — the kit's own fields do. The touch floor + 20px leading are
applied by the CSS attribute rule only while `data-ui-touch-floor` is present.
`TB_*` exports carry the structural/colour recipe PLUS shared `.ui-tb-*`
semantic sizing classes (tokens.css) driven by the published `--ui-toolbar-*`
variables — knob-aware, scale 0 = desktop, so external callers get
proportional sizing without inline styles. `useToolbarChrome()`/
`useCoarseTokens()` inline styles stay reactive and win over the classes.
`getDropdownClasses()` keeps its legacy `headerPad`/`headerText`/`itemPad`/
`input`/`btnSize`/`btnIcon` keys backed by `.ui-dd-*` classes, likewise
driven by the `--ui-menu-*` variables (no device media table, no duplicated
recipes, no double padding/font application).

**Endpoint table (desktop → full coarse; scale interpolates, scale 0 =
desktop/compact parity):**

| Family | Desktop | Full coarse |
|---|---|---|
| `input.md` / `input.sm` | px 12/8, py 6, fs 12, lh 16 | px 16/12, py 9/8, fs 14, lh 20 |
| `button` subtle / primary / tab / minimal | 10/6/12 · 12/6/12 · 12/6/12 · 8/6/12 | 14/9/14 · 16/9/14 · 16/9/14 · 12/8/14 |
| `button.iconOnly` / `gap` | 28 / 6 | 40 / 8 |
| `toolbar` control / input / toggle / picker | h 28, px 10, fs 10 / px 8 / 28 / h 28, px 10 | h 40, px 14, fs 14 / px 10 / 40 / h 40, px 12 |
| `menu.row` | px 12, py 8, fs 12, lh 18 | px 16, py 12, fs 14, lh 22 |
| `menu.group` / `menu.header` | 12/6-2/10/14 · 12/8-4/10/14 | 16/9-3/11/16 · 12/12-8/12/16 |
| `menu.input` | px 6, py 2, fs 12, lh 16 | px 12, py 8, fs 14, lh 20 |
| `menu.icon` / `menu.actionButton` / `menu.editLane` | box/glyph 20/14 · 24/14 · 20/14 | 36/20 · 32/20 · 44/20 |
| `menu.touchTarget` / `menu.pad` | 24 / 4 | 44 / 6 |
| `iconButton` | box 20, glyph 14 | box 36, glyph 20 |
| `pickerField.chip` / `.badge` | 9/5/12 · 6/2/10 | 12/7/14 · 8/3/12 |
| `check` checkbox / pill / gap | 16 / 12/10 / 8 | 20 / 16/12 / 10 |
| `modal` header / flat / footer | 24/12/12 · 24/20/14 · 24/8 | 24/12/14 · 24/24/16 · 24/12 |
| `dialog.gap`/`descFs` / `tooltip` | 16/12 · 10/6/10 | 20/14 · 12/6/12 |
| `glide` row/header/font/pad/glyph | 28/30/12/8+4/14 | 34/36/14/10+6/18 |

**Menu density (`src/menuDensity.tsx`):** `MenuDensityProvider density="default"|"compact"`
feeds `useMenuDensity()` (effective) and `useMenuTokens()` (canonical tokens
for inputs/menu rows/groups/headers/action buttons/edit lanes/icons/buttons/
modal footer/check surfaces/touch targets; `useInputSize` shares it so inputs
shrink with their menu). Compact applies on fine pointers and on a coarse
pointer at `coarseScale 0` (desktop parity); a coarse pointer with the knob
> 0 ignores compact and keeps the coarse tokens. Glide cell editors wrap their
subtree in `MenuDensityProvider density="compact"` (React context survives
portals; no ancestor class/CSS). Raw kit buttons that cannot compose `Button` use
`TouchButton` for the same pointerup tap + ghost-click contract.
Owned buttons/rows (Button, ModalFooterButton, Seg, Checklist, DatePicker,
FormulaBrowser rows, NumberInput steppers, CardSection toggle, FormatToolbar
swatches) use `useCoarseItemTap` for pointerup activation on touch.

`.ui-input-ghost` is the borderless field: no edge at rest, edge + fill on
hover, stronger edge on focus. Never shrink a control below 30 with negative
margins — if a row looks tight, fix the row.

`.ui-input-ghost` is the borderless field: no edge at rest, edge + fill on
hover, stronger edge on focus. Never shrink a control below 30 with negative
margins — if a row looks tight, fix the row.

## 2. Buttons — the full reference

### 2.1 Variants

| Variant | Rest | Hover / open | Use |
|---|---|---|---|
| `subtle` (default) | text only | shared hover wash | quiet toolbar actions, menu triggers |
| `primary` | the project identity's HEADER step (`--ui-btn-primary-bg`: zinc `#09090b`, Drive `#172554`, shared `#022c22`) | `--ui-btn-primary-hover-bg` | the ONE hero action per surface — keeps the identity even on a neutral surface |
| `solid` | raised, bordered fill (`--ui-btn-solid-*`): mode zinc; accent surfaces use the project colour | one step deeper | a primary action INSIDE a modal body; the footer hero uses the same tokens |
| `outline` | transparent + 1px inset edge | wash | a secondary action that must read as a button at rest |
| `danger-ghost` | text in the danger colour | danger wash | destructive actions |
| `tab` | text only; the ROW paints the sliding pill (`TAB_PILL`) | text colour change | navigation — PageToolbar mini tabs |
| `tab-header` | text only; the ROW paints the pill | quiet dark hover | navigation — AppHeader top tabs |

The outline edge is an **inset shadow**, never a border, so switching variants
never changes the box size. `active` (the lit state) paints the accent fill and
sets `aria-pressed` on base variants; tabs use `aria-selected` instead.

### 2.2 Props

| Prop | Effect |
|---|---|
| `variant` | see 2.1 |
| `theme` | `light` \| `dark` (toolbar palettes) |
| `cloud` | `true`/`'emerald'` — project-chrome tint for light primaries and tabs |
| `active` | lit/toggled fill; `aria-pressed` on base variants |
| `activeTone` | fill while `active`: `neutral` (default selected tint) / `info` / `success` / `warning` / `danger` — a strong status fill for mode toggles |
| `disabled` | 40% opacity, no pointer |
| `iconOnly` | square icon button (`iconDim` 28 / 40 coarse); pair with `aria-label`/`title` |
| `size` | `default` \| `minimal` (the **30px standard box**, radius 6) |
| `icon` | leading icon (tab variants: icon-first) |
| `collapse` | icon-only at rest; the label reveals on hover/focus/active/open (needs `icon`) |
| `iconWithLabel` | with `collapse`: `false` = the swap (icon at rest, TEXT ONLY on reveal) |
| `revealOnHover` | bare icon: the variant's box appears on hover/focus/open; an active button keeps its box |
| `keepLabelOnActive` | with `collapse` + `active`: `true` = a TOGGLE keeps its ON label open (default `false` = collapse back; tabs always keep the selected label) |
| `reserveLabel` | invisible width shim = the longer label (Edit ↔ Done never jitters) |
| `iconRoll` | `up` (advance, default) \| `down` (return) — direction of the icon-change roll |
| `className` / `style` | extras only (layout), never a second trigger recipe |

### 2.3 Recipes

```tsx
// quiet toolbar trigger
<Button>View</Button>

// hero (modal footer uses ModalFooterButton, never this directly)
<Button variant="primary">Save</Button>

// force Drive/shared colour where the scope has no identity (rare)
<Button variant="primary" cloud={isDrive}>Save</Button>

// icon-only square
<Button iconOnly aria-label="Print" title="Print"><Printer /></Button>

// icon → label on hover (layout grows; no reserved box)
<Button variant="outline" icon={<Search />} collapse>Search</Button>

// bare icon → its box on hover, then the full button
<Button variant="outline" icon={<Search />} collapse revealOnHover>Search</Button>

// toggle (2 states) — collapses back, stable width, direction-aware roll
<Button
  variant="outline"
  icon={on ? <Check /> : <Pencil />}
  collapse revealOnHover keepLabelOnActive={false} reserveLabel="Done"
  iconRoll={on ? 'up' : 'down'}
  active={on}
  onClick={() => setOn(!on)}
>Done</Button>

// mode toggle — ON stays open and switches to a strong tone
<Button
  variant="primary" activeTone="info"
  icon={editing ? <Check /> : <Pencil />}
  collapse keepLabelOnActive reserveLabel="Done"
  iconRoll={editing ? 'down' : 'up'}
  active={editing}
  onClick={() => setEditing(!editing)}
>{editing ? 'Done' : 'Edit'}</Button>

// toggle with 3+ states — cycle your own array, no extra API
const [i, setI] = useState(0);
<Button
  variant="outline"
  icon={STATES[i].icon}
  collapse revealOnHover keepLabelOnActive={false}
  reserveLabel={LONGEST_LABEL}
  active={STATES[i].active}
  onClick={() => setI(n => (n + 1) % STATES.length)}
>{STATES[i].label}</Button>

// dropdown trigger with the same face (menu must be controlled)
<DropdownMenu open={open} onOpenChange={setOpen}
  trigger={<Button variant="outline" icon={<Pencil />} collapse revealOnHover>Actions</Button>}>
```

### 2.4 Rules

- Never hand-write a button shell: `Button` (and `ModalFooterButton` inside
  modal footers) owns the box, hover/open/active, radius and focus.
- Modal footer = exactly ONE hero; every other footer button is `ghost`.
- The footer hero is the registered `solid` recipe — the same tokens as
  `Button variant="solid"`, so a body primary and the footer primary agree. It
  is not the identity `Button variant="primary"`; `tone="accent"` forces the
  accent fill explicitly.
- An icon-only button MUST carry `aria-label` (tooltip via `title`).
- Tooltips are mutually exclusive: showing one evicts the previous bubble
  instantly, so the hide grace never leaves two tips overlapping.
- `collapse`/`revealOnHover` are FACE props: they never change the action,
  routing or the value model. Navigation tabs stay `tab`/`tab-header` and
  `go()`-driven.
- Keep the label short — the reveal grows the button in flow. For a label that
  CHANGES, pass `reserveLabel` (the longer one) so the press doesn't shift the
  row.
- **Icon semantics are shared too:** `Copy` = copy to the clipboard,
  `CopyPlus` = duplicate in place. Never use the same glyph for both.

## 3. Tabs vs Seg — same bones, different jobs

Both are "pick one of N" with a measured sliding pill (`useSlidingPill`) and
the same `TabFace`. The difference is the contract:

- **Tabs are navigation.** `Button variant="tab"` (mini, PageToolbar) or
  `tab-header` (AppHeader). The row renders the white/accent pill (`TAB_PILL`);
  the button carries only the text colour. Routing stays in the caller
  (`go()`); never move navigation into a Seg.
- **Seg is a value.** `Seg variant="track"` (padded track + sliding pill) or
  `variant="chrome"` (joined editor cells). Themes: `light` / `dark` +
  project accents `blue` / `emerald`; `dense` = 26px toolbar height.

Both support per-option `icon`, and both can run the **collapsing face**
(`TabFace`):
- `collapse` / `iconCollapse` — the label collapses to the icon and reveals on
  hover/focus (`iconWithLabel` default true = icon + label).
- `iconWithLabel={false}` — the SWAP: icon at rest, **text only** on
  hover/selection (the `seg-icon-swap` demo).
- The selected/active item always shows its label.
- `reserveLabel` (Button) / a width shim keeps the box stable when the label
  text changes (Edit ↔ Done).

## 4. Toggles

A toggle is a **Button** with `active` — no separate component:

```tsx
<Button
  variant="outline"
  icon={on ? <Check /> : <Pencil />}
  collapse revealOnHover
  keepLabelOnActive={false}      // default: a toggle collapses back
  reserveLabel="Done"            // width of the longer label (no jitter)
  iconRoll={on ? 'up' : 'down'}  // return rolls back the way it came
  active={on}
  onClick={() => setOn(!on)}
>Done</Button>

// mode toggle: the ON label stays open and the fill changes colour
<Button
  variant="primary" activeTone="info"
  icon={editing ? <Check /> : <Pencil />}
  collapse keepLabelOnActive reserveLabel="Done"
  iconRoll={editing ? 'down' : 'up'}
  active={editing}
  onClick={() => setEditing(!editing)}
>{editing ? 'Done' : 'Edit'}</Button>
```

- `activeTone` is the strong ON state: `info` (blue), `success` (emerald),
  `warning` (amber), `danger` (rose). Leave it off for the subtle neutral
  selected tint.
- A toggle collapses back to its icon by default. Pass `keepLabelOnActive`
  when the ON label must stay readable (a mode toggle). Tabs always keep the
  selected label.
- The expandable face is **optional**: a plain labelled `active` Button and a
  square `iconOnly` Button toggle just as well.
- **3+ states** need no API: cycle your own array and drive
  `icon` / children / `active`; pick `iconRoll` from the index move (`up`
  advancing, `down` stepping back/wrapping).
- Screen readers get `aria-pressed` from `active` (base variants only).

## 5. Icon changes roll

`TabFace` animates an icon change as a **vertical roll** inside a clipped box:
the outgoing glyph scrolls up and out, the incoming one scrolls up into place
(200ms; `iconRoll="down"` reverses it). Reduced motion drops the animation.
Applies to buttons, tabs and Segs — no per-component wiring.

The roll box exists **only while a change is in flight**. At every other
moment the icon keeps its plain node, so the collapsing icon → label face
(§3) squishes the glyph away with the width track; an always-mounted wrapper
is a flex item with a min-content width and would instead clip the glyph into
a sliver mid-transition.

## 6. Morph triggers (button → field)

`MorphSearchField` / `MorphActionField` (and the SearchMenu expandable field)
all compose `MorphFieldShell`:

| Trigger face | Props |
|---|---|
| Icon + label at rest | (default) |
| Icon at rest, icon + label on hover | `triggerCollapse` |
| Icon at rest, TEXT ONLY on hover | `triggerCollapse iconWithLabel={false}` |
| Bare icon, box appears on hover | `triggerReveal` (add to the above) |
| Hug the icon (no reserved box) | `collapsedWidth="auto"` |

- The shell animates BOTH ways: a FLIP opens from the measured trigger width,
  and every dismissal (Escape, click-away, Tab/blur, **Enter**) animates back
  down to the trigger before handing the width back to `auto`.
- The field's leading icon uses the trigger's own inset, so the icon does not
  jump when the button becomes a field (`MorphSearchField`).
- A collapsing trigger must not truncate its label — the reveal would flash an
  ellipsis.

## 7. Menus & dropdown triggers

Any node can be a `DropdownMenu` trigger, including a collapsing icon Button:

```tsx
<Button variant="outline" icon={<Pencil />} collapse revealOnHover>Actions</Button>
```

- The menu is **controlled** (`open` / `onOpenChange`); the positioner needs
  that state. Radix writes `data-state="open"`, which keeps the trigger's box
  open while the menu is up.
- **Dock/undock is ONE continuous grid transition.** `TabFace` renders the same
  label/icon columns whether `collapse` is on or off — `collapse` only changes
  the label's resting state (undocked = pinned open; docked = opens for
  active/hover/focus/open). Never branch the DOM on `collapse`: swapping to a
  plain flex face makes the row snap to icons instead of animating. The face
  owns the icon↔label gap whenever an icon is present (`Button` sets the shell
  gap to 0), and the coarse delay applies only to the touch morph.
- **Sticky category headers (visual only):** grouped `DropdownItem`s — plain,
  searchable, multi-select and `DropdownSubmenu` cards — wrap each
  `data-menu-group` header in `[data-sticky-header]`; `SearchMenu` category
  rows use the same wrapper. It pins at the scroller's content-box top with the
  opaque `--ui-menu-sticky-bg` backing (direct-scroll `.ui-menu` roots cover
  their `p-1` strip with a 4px sticky `::before`; coarse replace submenu cards
  pin below Back). `data-stuck` (set by `stickyHeaders.ts` from scroll/layout
  changes) marks **only the active topmost pinned header** and adds the subtle
  `--ui-menu-sticky-shadow` while it is stuck — earlier pinned headers never
  stack shadows. Row order, indices and keyboard order are untouched — a
  pinned header never lights unless the logical cursor reaches it.
  `revealInScroller.ts` treats pinned headers + the submenu Back row as the
  top of the visible band, excludes a header being revealed from its own
  occlusion and clamps center reveals below pinned headers.
- **Submenus inherit the parent's resolved tokens at any depth**
  (`DropdownThemeAttrsContext`: `data-theme` / `data-mode` / `data-accent`) —
  a nested menu in an emerald project stays emerald. Never give a submenu its
  own theme preset.
- **Menus size to the available viewport (RM-433 follow-up).** `DropdownMenu`
  has no fixed 384px/24rem default cap: the positioner flips to the roomier
  side and clamps to the room actually available there. Pass `maxMenuHeight`
  (or `useDropdownPosition({ maxHeight })`) only for an intentional per-surface
  cap; explicit caps still win and are constrained by the viewport. A scrolling
  menu shows a subtle inset edge shadow (`[data-menu-scroll-cue]`, 12px
  pointer-transparent sticky layer) at the clipped top/bottom edge because
  macOS overlay scrollbars may stay hidden. It never draws an opaque fade or
  chevron over the first/last row, so labels, icons and checks stay legible.
- **Latest genuine input wins (RM-462).** `menuInputGuard.ts` keeps a
  pointer-coordinate baseline per pointer + owner document (document capture
  listeners for `pointermove`/`pointerdown`/`pointercancel`, ref-counted per
  mounted menu surface) and caches whether each native move is genuine. Hover
  claims a highlight only on `pointermove` whose `clientX/Y` changed from the
  previous sample for that pointer: `pointerenter`/`pointerover` retargeting
  from scroll, layout, page or submenu changes under a parked mouse never
  steals a keyboard-driven highlight; same-coordinate synthetic `pointermove`
  replays are rejected; touch moves never claim hover. Real movement — even
  1–2px within the parked row — takes the highlight back, keyboard always wins
  immediately (including switching the source on the same index), and a
  pointer-driven highlight still clears on leaving while a keyboard highlight
  survives leaving. Trigger pointerdowns/context press points seed the
  baseline; popout documents are isolated in their own tracker; the shared
  `DropdownMenu`/`DropdownItem`/`DropdownSubmenu`/`ContextMenu`/`SearchMenu`/
  `PickerField`/`RichTextSuggestionPopup` rows all consume it. Hover alone
  never scrolls any menu or inner scroller (pointer-driven highlights skip
  `revealRowInScroller`; tests pin both edges with real movement, wheel settle
  and open/keyboard reveals). Radix's own mouse-move row focus is cancelled
  only for rows clipped by their scrollport (`onPointerMoveCapture` guard):
  WebKit scrolls a clipped focused row into view and cascades under a parked
  cursor; visible rows keep Radix focus/hover-open and a clipped submenu
  trigger keeps its 100ms hover-open through a kit fallback timer.

### Touch: controls act on the tap, ghosts never act (roadmap 338)

`coarseItemTap.ts` owns the touch contract, shared by `Button`, `DropdownItem`,
the item manager rows and `ContextMenuItem`:

- **A control acts on `pointerup`** (still press, <14px move, <900ms). For
  rows the action runs, a synthetic `el.click()` lets Radix close the surface,
  and the real click is swallowed once. For `Button` the synthetic click is
  the activation itself (the consumer's own onClick), so **every kit button
  works even when iOS never dispatches a click** — the trace showed dropped
  clicks with identical coordinates, no movement and no blocked main thread.
- **A click only acts if that same row received this gesture's pointerdown**
  (`useGhostClick`). iOS may deliver a tap's click LATE — after its
  tap-to-hover deferral, or after hit-testing changed because the nested card
  replaced the row under the finger. Without this guard that click runs the
  row that happened to appear there (the first child item or Back), which
  looks like "the nested menu dismissed itself". Ghost clicks are ignored AND
  `preventDefault`ed, so the surface stays open. `detail === 0`
  (keyboard `.click()`), a focused row (VoiceOver activates with a bare click)
  and mouse/pen clicks are never ghosts.
- **Reopen during a close morph ends at the natural state.** `playOverlayOpen`
  must never restore a snapshot of the closing element's inline `opacity:0` /
  scale — the menu stayed mounted, "open" and permanently invisible until the
  user tapped again. A pointerdown on the menu **trigger** is never an outside
  dismissal either: on touch Radix defers outside-dismissal to the click, and
  that deferred click closed a just-reopened menu (the other half of "tap,
  nothing happens, tap again").
- **Label morph on touch is opt-in.** `TabFace` defaults to state-driven
  reveals only (`fine:`-gated hover geometry) because a hover reflow can drop
  a click. `Button` passes `coarseReveal` (its own `touchReveal`, default
  true) because it activates on pointerup and is therefore immune; the morph
  keeps its 200ms coarse delay. A direct `TabFace` consumer with click-based
  activation must leave it false.

Regressions: playground `iphone-touch.spec.ts` §"ghost clicks and reopen races
(338)" (motion ON) + the app's `e2e/iphone-touch.spec.ts` cases 338.

## 7b. Drag-reorder grip (RM-433)

`DragGrip` is the shared reorder handle button (CallTimes' stage-list grip
recipe): `GripVertical`, accessible name `Drag <label> to reorder`, title
"Drag to reorder", `touchAction: none` on the grip only, disabled style for
pinned/read-only rows. Pair it with `useVerticalDragReorder({ rows,
rowElement, onReorder })`: native Pointer Events (no dnd-kit dependency),
4px activation, whole-row translate with displaced rows shifting, same-zone
drops only, pinned rows never dragged/dropped onto, ONE `onReorder(key,
overKey)` call on drop, Escape/pointercancel/lost-capture cancel with no
commit. Keyboard alternative: ArrowUp / ArrowDown on the focused grip (the
consumer moves one step in one commit); focus stays on the same row's grip.
The stepwise fallback for hosts without a bulk reorder targets a FIXED numeric
zone index (`glideColumnReorderTargetIndex` + `nextGlideColumnMove`) so the
loop terminates at the drop order and never oscillates when the target row's
index shifts; it also stops if the host fails to advance. `GlideSheet`'s
optional `onColumnProposeMove(fromKey, toKey)` / `onColumnMoved(fromKey, toKey)`
expose Glide header drag as stable column keys (wire them to `reorderColumn`);
callers that do not pass them are unchanged. In the merged Columns page only
locked rows lack a grip/checkbox; hidden rows are muted in place and still
reorder in the rest zone. Item manager icon actions
(rename/duplicate/delete, confirm/cancel) carry explicit accessible names
(`Rename <item>`, `Duplicate <item>`, `Delete <item>`, `Confirm rename <item>`,
`Cancel rename <item>`). `ItemManagerItem.builtin` renders a protected row
(selectable, no rename/duplicate/delete actions), `onDuplicate` is optional
(omitted = no duplicate action), `onRename` may return an error string to keep
the inline editor open with `[data-im-error]` alert, and `onCreate` may return
an id not yet in `items` for a draft inline-naming row (discarded on
cancel/close until the consumer commits it).

## 8. Playground map

| Section | Demos |
|---|---|
| Foundations → Buttons | variant grids (light/dark, incl. the icon face), **Icon toggle** (2-state, 3-state cycle, labelled + icon-only), icon-expand/reveal buttons |
| Foundations → Inputs & forms | text inputs (md / proportional / sm / borderless), number boxes, **Seg** (track, tablist, icon-collapse, icon-swap, chrome, dense), floating toggle |
| Foundations → Sizing audit | every control measured live (30px / 6px, drift red) + **In a line** rows |
| Menus & pickers → Dropdown menus | icon trigger, submenus (theme inheritance), multiple, item manager |
| Menus & pickers → Search & pickers | SearchMenu modes, PickerField faces, morph search buttons (icon / swap / reveal) |

## 9. RadioList & DatePicker accessibility (roadmap 390)

- **RadioList** is a labelled `role="radiogroup"` of visually-hidden native
  radio inputs inside the existing row labels. `title` names it and takes
  precedence over `aria-label`; `aria-labelledby` overrides both. The
  accessibility tree announces the checked option; native radio behavior gives
  one Tab stop, Arrow keys (all four directions) moving focus + selection,
  Space, and disabled handling with no custom key handler to double-fire.
  `.ui-radio-input` keeps the focus ring on the circle (`:focus-visible`).
- **DatePicker** day buttons carry full localized date names
  (`Intl`/`toLocaleDateString` weekday + month day + year), `aria-pressed` for
  multi-selection and `aria-current="date"` plus a localized "today" suffix
  when the day is today (both states coexist when today is selected). The day
  grid has one roving tab stop: Arrow keys move days/weeks across month
  boundaries, Home/End the week, PageUp/PageDown months (Shift = year);
  Enter/Space toggle through the native button. The month–year header's
  accessible name contains the visible localized month/year followed by
  "select year and month", and a visually-hidden polite status announces the
  viewed month/year on navigation. Month-grid tiles expose localized full
  month + year names with `aria-current` on the viewed month. Chips are named
  `Remove <visible label> — <full localized date>` (keeping the visible label
  substring for voice control) and removing one moves focus to the next chip
  (or back to the removed day / month tile when the last chip goes).

## 10. Interface copy

**No unsolicited explanatory UI copy** (owner rule, all contributors and agents):
omit redundant captions, repeated hints, purpose-restating subtitles, permanent
shortcut instructions, coaching and generic helper prose. Prefer clear labels
plus contextual help/accessible names where needed; keep concise errors,
consequences, blockers, recovery and essential data.
