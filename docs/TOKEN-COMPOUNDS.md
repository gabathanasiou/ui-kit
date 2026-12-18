# Compound tokens — RichTextEditor (roadmap 480)

Status: **manual for the shared compound-token contract** — consumed by
Lemon's Reports Designer (482) and Budget/Breakdown formula adapter (433).
Storage stays plain `{{key}}` text; two adjacent token atoms remain two
independent, deletable nodes.

## Consumer contract

`RichTextEditor` accepts:

- `tokenRelationship(leftKey, rightKey) => boolean` — the ONE relationship
  predicate. Adjacent token atoms join only when it returns true for that
  ordered pair; unrelated adjacent chips never paint as one or navigate as one.
- `onTokenPartActivate(part)` — called with `{ pos, key, parentKey, anchor, rect }`
  when a linked attribute part requests its picker (Enter on a selected
  attribute/whole compound, second click/tap on an already-selected linked
  attribute, or the command below). Open the consumer picker anchored at
  `part.anchor`.
- `onTokenPartCancel()` — activation was cancelled through the command.

`RichTextEditorHandle` / TipTap commands:

| Command / handle method | Behaviour |
|---|---|
| `activateTokenPart(pos?)` | Validates the token at `pos` (or the current selected/range-attached linked part) has a related previous sibling, stores it as the active part, saves the selection, and fires `onTokenPartActivate` |
| `cancelTokenActivation()` | Clears the active part, restores the selection saved at activation (focuses the editor), and fires `onTokenPartCancel` |
| `replaceTokenPart(key, pos?)` | Rewrites the active / selected / explicit token's stored key in ONE undo step and keeps the chip selected |

Raw TipTap commands are registered under `editor.commands` with the same
names (`tokenCompounds`). Nothing dispatches DOM custom events; consumers can
delete their temporary DOM event/observer adapters.

## Navigation & painting

- Left/Right cross a linked chain in one step from outside; a selected part
  steps through the chain and exits at its outer edge. Shift+Left/Right selects
  the chain (or extends to its edge) without landing on an internal seam.
- Enter on a selected linked attribute, a whole-compound range, or a second
  tap/click on an already-selected linked attribute activates that part.
  Tailoring the predicate is the consumer's job (what counts as parent/child).
- Backspace/Delete stay on TipTap's native transaction/history path (peel one
  atom, one undo); IME confirmation, modifier combos and read-only mode are
  never intercepted. A click in the painted seam resolves to the nearest outer
  chain edge (and selection normalization never lands between linked atoms).
- The extension marks each chip with `data-linked-prev` /
  `data-linked-next` from the predicate and syncs on document/node-view mount;
  tokens.css paints the pill:
  - concentric outer/inner fully rounded ends (9999px clamps to half each
    bubble's own height) with a 2px nested end inset;
  - facing corners flattened at the seam; a 3px transparent caret-clearance
    margin outside the outer curve;
  - a painted centre dot (`::before`) only on the attached part — decoration,
    never stored text, caret stop, clipboard content or accessible label;
  - linked selection keeps a quiet inset underline instead of the brightness
    filter; the nested attribute flips to a light bubble while selected.
- A real space between tokens breaks adjacency (no link, no dot); an unrelated
  adjacent pair stays visually separate even when the second chip is nested.

## Playground

Rich text section → **Compound tokens (RM-480)** (`rt-compound`), testids:
`rt-compound-editor`, `rt-compound-output`, `rt-compound-status`,
`rt-compound-print`, `rt-compound-cancel`, `rt-compound-replace`. The fixture
has a linked Bob→Phone pair, an unrelated Bob+Mary pair and a space-separated
Mary→Role pair. `playground/specs/rich-text-staged-tokens.spec.ts` proves both
desktop Chrome and WebKit iPad behaviour.
