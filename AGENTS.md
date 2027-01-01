# Agent Context — @gabriel/ui-kit

This repo is the shared interaction primitives for **lemon_schedule** (and
future apps). The kit ships a committed `dist/`; consumers pin a github tag.

## Commands

- `npm run dev` — playground dev server on ALL interfaces (port 5183; reachable
  from the iPad at `http://<mac-ip>:5183`). `npm run playground` = localhost only.
- `npm run test:unit` — Vitest pure-logic tests (`src/__tests__/`; ms-fast).
- `npm run test:playground` — full Playwright suite (test-only port 5184; desktop
  Chrome + WebKit iPad/iPhone projects; fully parallel, ~4m at 5 workers). One project:
  `npx playwright test -c playground/playwright.config.ts --project=desktop`.
- `npm run test:smart` — only the specs your diff can touch (+ canaries and last
  failures; rules in `scripts/smartTestSelection.ts`); `--list` previews; `--full` runs
  everything. `npm run test:baseline -- <spec>` answers "was it me?" on a clean HEAD worktree.
- `npm run lint` — typecheck + hygiene ratchets (waits, orphans, caps, AGENTS.md).
- `npm run build` — lib build (vite es/cjs + tsc types + css copy); before a bump.

## Core Rules (read first — these override convenience)

1. **Think shared primitives first.** This IS the shared-primitives repo. When a
   surface needs behavior the kit already ships, reuse the kit component. When
   you find yourself writing the second copy of anything (helper, class string,
   morph, dismissal dance), extract it into `src/` and import it in both places.
2. **No monoliths.** Split files when they grow (~700+ lines): extract focused
   modules, keep a barrel so existing imports keep working.
3. **Narrow scope, no speculative abstractions.** Smallest change that satisfies
   the ask. Every new abstraction must map to a stated requirement — remove it if
   it doesn't. Prefer adapting an existing pipeline over creating a parallel one.
4. **One source of truth per concern.** The morph/menu/modal logic in `src/` is
   canonical — the playground, specs and lemon_schedule consume it, never re-derive it.
5. **Complexity reset.** When a second special case would extend the same
   abstraction, stop, re-read the requirement, redesign narrower instead of patching.
6. **Small focused commits**, imperative mood, one revertible unit each.
7. **Verify before done.** Run `npm run lint` (includes Glide drift). Run the full
   playground for behavior changes. After a simple isolated fix, rerun only the
   affected cases, including for Glide; report gaps (`docs/TESTING.md` §Targeted
   reruns). Visual-only changes: lint + manual playground check.

## Explaining to the User (plain language)

- Talk about surfaces in real terms ("the Danger confirm + DNWA dialog", "the
  stuck-menu reopen") — not file names or option types — and ground it in
  behavior ("the second tap closes the modal").

## Stack & peer deps

- React 19 + Vite + Tailwind v4. Consumers provide Tailwind; the kit ships
  utility classes (playground.css needs `@source '../../src'` to generate them).
- **Radix lockstep**: `@radix-ui/react-dialog` and `@radix-ui/react-dropdown-menu`
  must move together — a partial bump forks the shared `react-dismissable-layer`
  and breaks menus inside modals (iPad: touch outside-dismissal defers to the
  click and can leave a dialog locked at `pointer-events:none`). Never bump one
  without the other.

## Hover & Tap feedback

- **Hover styles are UNGATED by design** (tokens.css `@custom-variant hover`) —
  iOS Safari's tap-to-hover needs a real `:hover` rule on the tapped element;
  `(hover: hover)` is false on iPadOS, so gating kills the native behavior.
- Pen = finger = touch (`isTouchLike`); iOS sticky hover IS the tap feedback —
  no JS flash/pulse workarounds (they double it and read as delays).
- **Never change LAYOUT on hover/active for coarse pointers.** iOS runs
  `mouseover`/`mousemove` before the tap's click and DROPS the rest when the page
  reflows. Colour/opacity is fine; width/height/padding/grid-track is not.
  TabFace delays its `0fr↔1fr` reveal 200ms on coarse (`delay-200`); app geometry
  reveals use the `fine:` variant.
- **Every control acts on the TAP** (`coarseItemTap.ts`): coarse pointerup activates (14px slop, click swallowed); rows let Radix close.
- **Ghost clicks (338)**: a click acts only if the SAME row got this gesture's
  pointerdown (iOS may deliver it late, after a nested card replaced the row
  under the finger); reopens during a close morph end at the natural state.
  Detail: `docs/CONTROLS.md` §7.
- **Only ONE tooltip bubble is visible at a time** (shared claim; a new tip evicts the old instantly).

## Coarse scaling (touch sizing)

- **GLOBAL `coarseScale` knob** (`src/device.ts`): `setCoarseScale(n)` (0…1),
  `useCoarseScale()`, `useCoarse()`, `useCoarseSize()`/`coarsePx()`. Default
  **0.5**; 0 = desktop sizes everywhere.
- **Every baked size goes through the scale** (never `IS_COARSE ? big : small`):
  `useCoarseSize()`/inline styles or `coarsePx()`. `IS_COARSE` is BEHAVIOR only.
  The playground's sticky controller verifies any %.

## Selection + PickerField (roadmap 322)
`src/selection.ts` is the ONE selection model; `src/PickerField.tsx` the ONE
value picker (panel = SearchMenu). `DropdownMenu`/`SearchMenu` `multiple` +
`SelectionFooter`/`SelectionCheck` are the only select panels — never add a
second toggle/commit path or picker panel. Manuals: `docs/PICKER-FIELD.md`, `docs/TOKEN-COMPOUNDS.md` (compound rich-text tokens).

## The Playground (debug everything here, not in the app)

`npm run playground` → `:5183` (kit SOURCE, HMR, no build). `playground/src/
main.tsx` holds the `SECTIONS` registry (nav + rendering, one source of
truth); each surface lives in `playground/src/sections/*.tsx`, shared fixtures
in `demoData.tsx` / `richTextDemo.ts`, page chrome in `shell/chrome.tsx`.
Every surface keeps its testids. The Theme lab's mode/accent theme the WHOLE
page (body attrs too, so portals + overscroll match); surface stays a modal
property. Runs under `<StrictMode>` (dev-only bugs reproduce — see the morph
section). **Read `docs/PLAYGROUND.md` before adding/moving a demo or a spec**
— section map, testids, theme/contrast rules and the CSS gotchas live there.
**Data grid** (`src/glide/**`): a canvas spreadsheet on our vendored Glide fork
(`vendor/glide-data-grid`, alias `scripts/glide-fork.mjs`) — read
`docs/GLIDE.md` (behavior), `docs/GLIDE-API.md` (props/cells/API) + `docs/GLIDE-EDITING.md` (editing/data APIs).

Playground CSS gotcha (REQUIRED — the kit ships Tailwind classes the consumer
provides): `playground.css` imports Tailwind v4 + `@source '../../src'` (without
it the kit's utilities are never generated). `.ui-menu` z-index lives in
`tokens.css` (unlayered 10001 beats Tailwind's layered `z-[200]`; no override).

## Testing (read `docs/TESTING.md` before writing/changing specs)

- **Two layers**: Vitest for pure logic (`src/__tests__/`), Playwright for browser
  behaviour (`playground/specs/`). Push logic down (extract to `src/*.ts`), keep ONE
  e2e case for the wiring, never assert the same thing at both layers.
- The suite runs the **DEV server under StrictMode** (dev-only bugs reproduce) with
  `reducedMotion: 'reduce'`; specs ABOUT motion opt back in per-file
  (`test.use({ contextOptions: { reducedMotion: 'no-preference' } })`).
- **Web-first assertions only**; `waitForTimeout` is ratcheted (currently 9). Both
  projects run every spec — engine-incompatible cases skip on the iPad project with
  a reason (wheel, coarse geometry).
- New spec or source file → add it to `scripts/smartTestSelection.ts` RULES; an orphan spec
  fails `npm run lint`. The suite is capped (22 specs / 213 tests) — extend, push down,
  or consciously raise the cap in `scripts/check-test-hygiene.mjs`.
- **Visual-only changes get NO test** — end with a numbered manual check for the user.
- Spec-map landmarks: dismissal/hidden-content in `dropdown-menu.spec.ts`; StrictMode
  phantom clone + clone rect/origin in `overlay-morph.spec.ts`; Escape scoping +
  stacked aria-hidden in `modal-portal.spec.ts` (DOM counts via `locator('[role="dialog"]')`).

## The overlay morph (motion language — read before touching)

`src/overlayMorph.ts` — `useOverlayMorph` + open/close/clone helpers, the
modal FLIP zoom shared by menus/panels/modals:
- **Open** (`playOverlayOpen`): snap to `scale(0.94)`/opacity 0, double-rAF,
  transition to identity; completion restores the styles it SAVED at start.
- **Close on the live node** (`playOverlayClose`): sets pe:none + 0.94/0,
  completion hides + calls onClosed — completion is TOKEN-guarded, so a
  concurrent open/close cancels it (that's the "stuck menu" mechanism: the
  reopen's open-morph completion restores the close-morph's leftover styles).
- **Unmount-driven close** (`cloneOverlayClose`): the panel unmounts to close
  (app DropdownPanel pattern) — the controller pins a CLONE at the panel's
  last rect and zooms it out. The clone is the close animation, NOT a bug.
- **Token**: every play increments `token.current`; stale rAF/timeouts bail.
  Rapid open/close interleaves are the #1 source of morph bugs.
- **StrictMode**: React dev double-mounts every mount (ref node→null→node).
  The ref-null is DEFERRED one microtask and skipped when the element
  re-attached — never "fix" the phantom clone by removing the deferral.
- `prefers-reduced-motion` + `morph={false}` skip all of it.

## DropdownMenu internals (the dismiss-click dance)

`src/DropdownMenu.tsx` — Radix Root with `open || persisted` (the content
stays mounted while the close morph plays; `onClosed` drops persisted):
- A trigger click that dismisses = pointerdown (Radix outside-dismiss fires
  `onOpenChange(false)` — the trigger counts as "outside" the content) + the
  same click's click-phase (Radix toggle, swallowed by the guard) + the kit's
  `triggerOnClick` (reopens during the close morph — for the reopen-during-
  close feature). The kit tracks `closeFromTriggerPointerDownRef` so the
  DISMISSING click doesn't also reopen. Keep that flag logic intact.
- The trigger gets `data-state="open"` from Radix; the kit `Button` keeps its
  hover look while open (the `open` variant classes, `!`-important so they
  beat the base background).
- **Trigger-as-search (`searchable` + `searchValue`) is a combobox, not a
  menu**: the FIELD owns the keyboard (panel non-focusable, focus-outside
  dismissal vetoed for the field), a trigger pointerdown never dismisses,
  opening selects the text, and the filter arms on the VALUE changing (not a
  keydown — paste/IME/dictation have none). Restores into the field are
  flagged so a consumer's `onFocus` cannot reopen a closing menu.

**All placement must respect iOS pinch and trackpad zoom.** Use measured layer space, preserve layout width, test panned 2× + keyboard open/close (`docs/FLOATING.md`, `glide-keyboard.spec.ts`).

## Modal internals (`src/Modal.tsx`, Radix Dialog + stack morph)
- The init position pin computes the VIEWPORT CENTER from `(vw - w)/2`,
  `(vh - h)/2` — never from the element's measured rect (measured mid-morph
  it reads the transformed off-center box and the modal sticks there).
- Stacked children skip self-zoom (the survivor's morph-back is the close);
  unmount closes clone the content box (stripped of `data-modal-stack`/role).
- Lower stacked dialogs get `aria-hidden` (Radix) + CSS-faded — only the top
  dialog is in the a11y tree.
- **Dialogs close by `open` flip, not unmount**: DialogProvider keeps `<Modal
  open>` mounted, so the open→closed transition clones + morphs (the same clone
  as unmount closes) — alerts fade like standalone modals. Never remove that
  open-flip clone. **Alerts are `closable={false}`** — no X/Escape/backdrop; only OK.
  **Close is named "Close" (canonical touchTarget 24/34/44px hit box desktop/default-0.5/full coarse, knob-dependent); focus logic lives in `src/modalFocus.ts` and restores the opener or next control.**
- **iPad keyboard**: detection is dual — the keyboard either shrinks the VISUAL
  viewport (`visualViewport.height << innerHeight`) or the LAYOUT viewport
  (innerHeight drops while innerWidth stays). A settle timer keeps the flag
  latched through the dismissal so the ResizeObserver never re-centres (that was
  the "pushed down after the keyboard closes" bug). Touch devices (`IS_COARSE`)
  skip the JS positioning entirely and stay CSS-centred; a backdrop tap with the
  keyboard up blurs the input first, the next tap closes.

## Release flow (bring kit fixes to the app)

1. Fix in `src/`, verify in the playground per rule 7.
2. `npm run build`, bump `package.json` version, commit, tag `v0.1.x`, push.
3. In lemon_schedule: bump `"@gabriel/ui-kit": "github:gabathanasiou/ui-kit#v0.1.x"`,
   `npm install`, clear `node_modules/.vite-*` if Vite errors, verify per app rule 7.

`AGENTS.md` stays ≤ 200 lines (enforced by `npm run lint`) — move detail to `docs/*.md`.
