#!/usr/bin/env node
// Deterministic guards against test-suite + agent-doc drift — ported
// (right-sized) from lemon_schedule/scripts/check-doc-budget.mjs. Wired into
// `npm run lint` (and `npm run lint:tests`).
//
// Why these checks exist (each one paid for itself in the app):
//  1. wait ratchet — `waitForTimeout` is the #1 flake source. Hold the count
//     at/below the baseline; a new wait must be paid for by removing one.
//  2. fragile selectors — inline-style / utility-class / parent selectors are
//     the documented drift cause; prefer role/testid/data-*.
//  3. suite caps — the browser suite is the expensive layer; growth must be
//     deliberate (merge/extend, or consciously raise a cap here).
//  4. orphan specs — every spec must be reachable from scripts/smart-test.mjs
//     RULES (or be @quarantine-only), or smart selection silently skips it.
//  5. doc budget — AGENTS.md loads into every session; keep it lean and move
//     detail to docs/*.md (see the write-agent-docs skill).
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SPECS_DIR = join(ROOT, 'playground/specs');

// --- Test-suite ratchets ------------------------------------------------------
// Morph/animation pacing in overlay-morph.spec.ts and the close-morph
// interleave is legitimate; everything else must be web-first.
const WAIT_BASELINE = 9;
// 14 = 13 + seg.spec.ts (Seg track sliding pill + FloatingToggle frames +
// Checklist trailing/dataProps — layout wiring the unit layer can't reach);
// 15 = 14 + header-tabs.spec.ts (roadmap 258: Button icon-first collapse +
// iconWithLabel swap + the shared sliding-pill hook — collapsed accessible
// names + glide geometry are DOM measurements the unit layer can't reach).
// 84 = 82 + 2 theme-lab cases (roadmap 302: mode × accent × chrome band — the
// computed surface colours + scope attributes the unit layer can't reach).
// 85 = 84 + grouped searchable menu (category headers follow the VISIBLE set;
// typeahead/highlight filtering and group search are DOM wiring).
// 86 = 85 + trigger-as-search focus (the external field must keep the keyboard
// after Radix focuses the menu content — pure browser wiring).
// 87 = 86 + the focus guard (focus landing in the menu returns to the field).
// 88 = 87 + the deep-search demo (typed-only open, category rows, jump).
// 89 = 88 + the two SearchMenu modes (inline textbox + expandable button).
// 90 = 89 + MorphSearchField (the filter-only button↔field morph; Glide toolbars).
// 97 = 90 + SearchMenu morph anchor (final-rect positioning, 3 app layouts ×
//      empty/full) + MorphActionField (create/rename field with inline actions).
// 98 = 97 + SearchMenu field actions (buttons inside the expanded textbox).
// 99 = 98 + the dark/zinc checked control colors (black fill + white mark).
// 105 = 99 + the trigger-as-search regressions (reopen/select-all/Tab, a
//       paste without a keydown + click-commit), the token popup's keyboard
//       reveal, and the scroll-owner audit (searchable menu, item manager,
//       long context menu) — all browser-only reveal wiring.
// 110 = 105 + roadmap 322: four multiple-mode wiring cases (menu toggle/commit,
//       the cancel paths, max + Cmd/Ctrl+A, SearchMenu group select-all/commit)
//       and the two PickerField wiring cases (multi commit/create, single +
//       morph + async).
// 111 = 110 + the Seg icon-collapse face (labels collapse to the icon, reveal
//       on hover, the selected segment stays open) — the tab face wired into
//       the track variant.
// 19 = 18 + glide.spec.ts (experimental grid: the domCells wiring + the
//      in-cell morph fields; canvas painting stays a manual check).
// 20 = 19 + glide-native-cells.spec.ts (roadmap 326: painted picker lanes,
//      glyph click/Enter exactly-once, the split action cell, the crew card
//      and the same card inside a Modal — pointer paths the canvas hides).
// 21 = 20 + iphone-touch.spec.ts (roadmap 331/182: the phone touch-audit
//      matrix — every primitive, plus the coarse submenu replace-in-place).
// 22 = 21 + glide-editing.spec.ts (RM-469/471/468/477 browser wiring for
//      FormulaInput/Browser, GhostValueText, SelectionStatsBar and date/time math).
// 24 = 23 + picker-close-snapshot.spec.ts (RM-534: unmount/live-close clone
//      snapshot — dimensions, ancestor row metrics, scroll, anchor, interrupted open).
// 23 = 22 + glide-details.spec.ts (RM-465 measured row details / DOM detail band).
// 27 = 26 + native Glide touch gestures (RM-550).
// 28 = 27 + glide-touch-selection.spec.ts (RM-550 context hold + genuine header selections).
const SPEC_CAP = 28;
// 116 = 111 + the five glide grid cases (incl. Enter → button).
// 120 = 116 + the breakdown page (the frozen Scene # edit after a sideways
//       scroll, the add-row/undo one-commit contract, the full-page route, and
//       the DOM header sort buttons).
// 121 = 120 + DOM controls track a fast vertical AND horizontal scroll in the
//       same frame (the drift regression: boxes are pinned from painted
//       offsets, which are a frame stale at speed).
// 130 = 121 + the seven canvas-native control cases (lane vs body vs Enter vs
//       double-click, glyph click + Enter exactly-once, Add role, Modal), the
//       single-cell input tab (type → overlay editor → Enter commits) and the
//       Rows/Columns keyboard walk (ArrowDown/Right + Enter edits in place).
// 140 = 130 + the ten touch-audit cases (menus/submenus, NumberInput steppers,
//       SearchMenu clear, tooltip dismissal, one-tap controls, modal/dialog,
//       morph fields, picker, rich text).
// 141 = 140 + the accordion-vs-in-place submenu switch case (182) and the
//       morph-field focus case.
// 142 = 141 + the modal footer hero case merged from the 332 theme work.
// 143 = 142 + the device-default submenu presentation case (phone in place /
//       iPad accordion, 331/182).
// 144 = 143 + roadmap 337: a menu row must act from the TAP itself (pointerup,
//       no click) — the first-tap contract the iPhone audit exists to protect.
// 145 = 144 + the REAL-MOTION nested-card open (335): the parent going
//       pointer-events:none mid-gesture dismissed the whole menu; reduced
//       motion never hit it, so the regression needs its own motion-on case.
// 147 = 145 + roadmap 338: a deferred (ghost) click must not activate the row
//       that replaced the tapped one, and a reopen inside the close morph
//       must not finish by restoring the close's `opacity: 0`.
// 148 = 147 + the assistive-tech path: a bare click (no pointerdown) still
//       activates a row — only a click after a press on another element is a
//       ghost.
// 149 = 148 + the morphing trigger anchor: a right-aligned collapsing trigger
//       moves when it expands and the menu must follow its FINAL box.
// 150 = 149 + the dock transition: icon-docking must animate the label column,
//       not swap the DOM and snap.
// 152 = 150 + roadmap 388: PickerField morph keyboard focus/Tab regression and
//       the Glide host-owned Tab hand-off (onTabExit) regression.
// 155 = 152 + roadmap 388 review follow-ups: custom-trigger outside/Escape
//       focus, SVG-sprite trigger fallback, and morph host/exit focus moves.
// 161 = 155 + roadmap 389: modal Close accessible name + real hit geometry/test
//       (standard + flat), focus restoration (opener, removed-opener fallback,
//       nested picker/parent, stacked/nested dialogs), Reset clearance, the
//       motion-on modal close focus case, opener removed/hidden during
//       activation, whole-stack Save/Cancel, and flat Close perimeter tests.
// 165 = 161 + roadmap 390: RadioList radio-group semantics + arrow navigation
//       (theme-lab) and DatePicker localized day names / today + selection
//       state + day-grid and chip-removal keyboard focus (datepicker), plus
//       month header/status names, localized month tiles and chip names.
// 167 = 166 + roadmap 433: merged Columns page (zones, checkboxes, hidden
//       ordering, drag/keyboard/Escape) + Presets list-only/Save-as location.
// 171 = 168 (the v0.2.27 sticky-group-header / coloured-cell selection line)
//       + the 3 distinct roadmap 433 Columns page / Presets cases from the
//       v0.2.26 column-drag line, joined in v0.2.28.
//       (168 = 166 + two sticky-group-header cases: SearchMenu plain/query/
//       accordion + grouped DropdownMenu plain/searchable/selection: pinned
//       geometry, next-header takeover, visual-only keyboard order and reveal
//       occlusion in real scroll containers.
//       166 = 165 + the coloured-cell selection pixel regression in glide.spec.ts:
//       a tinted cell keeps its hue under the low-alpha wash while role surfaces
//       and default-bg cells keep the opaque accentLight tint, light + dark.)
// 184 = 171 + roadmap 449: PickerField/SearchMenu opt-in record edit (draft +
//       rename-by-ID + shortcuts/focus; standalone live query; coarse persistent
//       lanes + tap arbitration; skipComma/duplicate-label key preservation;
//       single-mode filter rebase; button-face focus return; later-only
//       duplicate skipComma cancel; max hover/edit vs explicit disabledIds;
//       expandable focus return; round-2 typed comma/backspace/earlier-edit
//       duplicate IDs; skipComma delimiter+pick; typed max/disabledIds on Tab
//       and blur; standalone item.disabled Enter and select-all) — browser-only
//       gesture/suspension wiring.
// 208 = 205 + RM-480 compound tokens (2) + RM-481 boundary space marker
// 213 = 208 + FormulaInput generic parity (popover preview, wrap/auto-grow,
//       grouped suggestion options, host keyboard/selection hooks) + the
//       FormulaBrowser book variant (categories/details/actions/keyboard).
// 233 = 229 + RM-534 picker-close snapshot (unmount metrics/scroll/anchor,
//       interrupted opening, live-close teardown, point anchor).
// 229 = 226 + three RM-467 pending draft row wiring cases (draft workflow, multi/insert,
//       conflict/lock over the kit edit sessions).
// 234: one multi-sheet paste isolation case (silent cross-table writes).
// 235: table section header band matches the painted grid header (light/dark).
// 240 = 235 + the five painted-action keyboard cases on the native-cells page:
//       split-cell Right + Enter second action (ARIA/live), boundaries + Tab +
//       Escape + Up reset, hoverMode none + blur reset, pointer segment sync
//       (hover does not move active), single-action glyph Enter once.
// 244 = 240 + the four floating-engine legacy-vs-next parity cases (Tooltip,
//       ContextMenu click/right-click/submenu/clamp, long-press ring, and the
//       rich-text FloatingChrome panel's placement/flip/interaction).
// 245 = modal floating-engine coverage added alongside the shared layer.
// 248 = 245 + three menu keyboard/scroll regressions: scroll containment
//       (wheel on desktop, touch-container contract on iPad), synthetic
//       visual-viewport keyboard bursts over modal dropdown+picker in both
//       engines, and ItemManager inline rename under keyboard/zoom.
// 250 = 248 + coarse-sizing.spec.ts (desktop fine geometry + iPad live scale
//       stops); 253 = + compact-density fine/coarse + dropdown focusOut reopen.
//       interpolation across the owned control families and modal footer).
// 260 = 259 + editor-layer child-modal-overlap regression: a parent modal's
//       Glide editor layer mounts inside the owning dialog, so an overlapping
//       child modal action stays hittable and activatable in both engines.
// 263 = 262 + the raw DataEditor default overlay bridge regression (no-provider
// page reveal + body-portal modal boundary).
// 274 = 263 + touch selection, editing, gestures, retention and picker input policy (RM-550).
// 276 = 274 + Chromium CDP pen touch-path coverage and responsive pin release/restore (RM-550).
// 280 = 276 + four cast-picker dismiss/choice/Clear cases in glide-native-cells.spec.ts (RM-550).
// 287 = 280 + touch context hold, genuine header/corner selections, narrow/dark context and keyboard/mouse isolation (glide-touch-selection.spec.ts, RM-550).
// 288 adds off-target pointer release and cancellation during a handle drag (RM-550).
// 289 combines a panned pinch zoom with keyboard reveal on the live Glide page (RM-550).
const TEST_CAP = 289;

const specFiles = readdirSync(SPECS_DIR).filter(f => f.endsWith('.spec.ts')).sort();

let waitCount = 0;
let testCount = 0;
const fragile = [];
const FRAGILE_SELECTORS = [
  { re: /locator\((['"`])[^'"`]*\[style\*=/g, why: 'inline-style selector' },
  { re: /locator\((['"`])div\.[a-zA-Z]/g, why: 'utility-class selector' },
  { re: /locator\((['"`])\.\./g, why: 'parent (`..`) selector' },
  { re: /locator\((['"`])[^'"`]*\[class\*=/g, why: '[class*=] selector' },
];

const errors = [];
const warnings = [];

for (const f of specFiles) {
  const body = readFileSync(join(SPECS_DIR, f), 'utf8');
  waitCount += (body.match(/waitForTimeout\(/g) || []).length;
  testCount += (body.match(/^\s*test\(/gm) || []).length;
  const n = FRAGILE_SELECTORS.reduce((sum, { re }) => sum + (body.match(re)?.length || 0), 0);
  if (n) fragile.push(`${f} (${n})`);
}

console.log('Test hygiene: %d specs / %d tests (caps %d / %d); waitForTimeout %d / baseline %d.',
  specFiles.length, testCount, SPEC_CAP, TEST_CAP, waitCount, WAIT_BASELINE);

if (waitCount > WAIT_BASELINE) {
  errors.push(
    `waitForTimeout calls rose to ${waitCount} (baseline ${WAIT_BASELINE}) — prefer expect/expect.poll/waitForFunction.\n` +
      `  If a wait is genuine animation/interaction pacing, remove another or consciously lower WAIT_BASELINE in this script.`,
  );
}
if (specFiles.length > SPEC_CAP || testCount > TEST_CAP) {
  errors.push(
    `playground suite grew past its cap (${specFiles.length}/${SPEC_CAP} specs, ${testCount}/${TEST_CAP} tests) — ` +
      `extend an existing spec, push pure logic to a Vitest unit test, or consciously raise the cap (see docs/TESTING.md).`,
  );
}

// --- Orphan specs -------------------------------------------------------------
// Every spec must be reachable from the smart-test RULES map; otherwise
// `npm run test:smart` never selects it — the feature silently loses coverage.
// RULES moved to the typed selection module (roadmap 447); scan both the CLI
// entry and the module so the orphan-spec guard still sees every base.
const smartSrc = readFileSync(join(ROOT, 'scripts/smart-test.mjs'), 'utf8') + '\n' +
  readFileSync(join(ROOT, 'scripts/smartTestSelection.ts'), 'utf8');
const orphanSpecs = [];
for (const f of specFiles) {
  const base = f.replace(/\.spec\.ts$/, '');
  if (smartSrc.includes(`'${base}'`)) continue;
  const titles = [...readFileSync(join(SPECS_DIR, f), 'utf8').matchAll(/\btest(?:\.\w+)?\(\s*['"`]([^'"`]*)/g)].map(m => m[1]);
  const excluded = titles.length > 0 && titles.every(t => /@quarantine/.test(t));
  if (!excluded) orphanSpecs.push(`playground/specs/${f}`);
}
console.log('Orphan specs: %d.', orphanSpecs.length);
if (orphanSpecs.length) {
  errors.push(
    `unmapped spec(s) — unreachable from scripts/smart-test.mjs RULES, so test:smart never selects them:\n  ` +
      `${orphanSpecs.join(', ')}\n  Fix: add the spec base name to a bucket in smart-test.mjs, or tag its tests @quarantine.`,
  );
}

// --- Doc budget ---------------------------------------------------------------
const HUB = { file: 'AGENTS.md', maxLines: 200, maxBytes: 36000 };
const MANUAL = { maxLines: 400, maxBytes: 50000 };

function measure(rel) {
  const text = readFileSync(join(ROOT, rel), 'utf8');
  return { text, lines: text.split('\n').length - (text.endsWith('\n') ? 1 : 0), bytes: Buffer.byteLength(text, 'utf8') };
}

const hub = measure(HUB.file);
console.log('Docs: AGENTS.md %d/%d lines, %s/%s B.', hub.lines, HUB.maxLines, hub.bytes, HUB.maxBytes);
if (hub.lines > HUB.maxLines || hub.bytes > HUB.maxBytes) {
  errors.push(
    `${HUB.file} is over budget (${hub.lines}/${HUB.maxLines} lines, ${hub.bytes}/${HUB.maxBytes} B).\n` +
      `  Fix: move detail to a docs/*.md manual and leave a summary + pointer (write-agent-docs skill).`,
  );
}

const docsDir = join(ROOT, 'docs');
let manuals = [];
try { manuals = readdirSync(docsDir).filter(f => f.endsWith('.md')).sort(); } catch { /* no docs/ yet */ }
for (const f of manuals) {
  const rel = `docs/${f}`;
  const m = measure(rel);
  if (m.lines > MANUAL.maxLines || m.bytes > MANUAL.maxBytes) {
    warnings.push(`${rel} is ${m.lines} lines — split it or move detail into a focused sibling doc.`);
  }
  const head = m.text.split('\n').slice(0, 8).join('\n');
  if (!/^#\s+\S/m.test(head)) warnings.push(`${rel} has no "# Title" in its first lines.`);
  if (!/read this|read before|status:/i.test(head)) warnings.push(`${rel} has no read-first/Status line in its first 8 lines.`);
}

if (fragile.length) {
  warnings.push(
    `fragile locator(s) in ${fragile.join(', ')} — prefer role/getByTestId/data-*; ` +
      `class selectors are the #1 documented drift cause.`,
  );
}

if (warnings.length) {
  console.log('\nWarnings (non-blocking):');
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.log('\nFAIL: test/doc hygiene.\n');
  for (const e of errors) console.log(`  - ${e}`);
  process.exit(1);
}
console.log('\nTest hygiene + doc budget OK.');
