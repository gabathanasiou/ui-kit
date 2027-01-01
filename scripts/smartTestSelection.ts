// Pure smart-test selection logic (roadmap 447) — shared by
// scripts/smart-test.mjs and Vitest unit tests (src/__tests__/smartTestSelection.test.ts).
// No DOM / no source imports: rule matching, relevance classification and
// prior-failure ID mapping live here so the selector can be table-tested
// deterministically. Ported (right-sized) from lemon_schedule's
// src/lib/smartTestSelection.ts (roadmap 393).
import { createHash } from 'node:crypto';

export type SpecSelection = string[] | 'ALL';
export interface Rule {
  g: string;
  s: SpecSelection;
}

// ---- Spec buckets (base names under playground/specs/, no extension) ----
const MENUS = ['dropdown-menu', 'dropdown-highlight', 'context-menu', 'searchable-dropdown', 'modal-portal', 'modal-drag-dismiss'];
const SEARCH = ['searchable-dropdown', 'search-menu-morph', 'morph-action-field', 'picker-close-snapshot'];
const RICH = ['rich-text-formatting', 'rich-text-staged-tokens'];
export const CANARY = ['dropdown-menu', 'overlay-morph'];
const GRID = ['glide'];
const EDITING = ['glide-editing'];
const NATIVE = ['glide-native-cells'];
const DETAILS = ['glide-details'];
const GRID_INPUT = ['glide-keyboard', 'glide-touch', 'glide-touch-selection'];
/* Roadmap 331/182 — the phone touch matrix. Any primitive change runs it; the
   desktop project skips it, the iPad + iphone projects run it (coarse placement). */
const TOUCH = ['iphone-touch'];
/* Canonical coarse tokens — sizing at the three scale stops on desktop + iPad. */
const COARSE = ['coarse-sizing'];

// ---- Source -> specs map. First match wins per file. s: 'ALL' = full suite. ----
export const RULES: Rule[] = [
  // tooling / unit tests don't affect the browser suite
  // glide-fork.mjs builds the alias every config imports; a broken alias fails
  // the whole playground boot, so treat it like the config files (ALL).
  { g: 'scripts/glide-fork.mjs', s: 'ALL' },
  { g: 'scripts/**', s: [] },
  { g: 'src/**/*.test.ts', s: [] },
  { g: 'src/__tests__/**', s: [] },
  // core / shared surfaces — full suite
  { g: 'src/DropdownMenu.tsx', s: 'ALL' },
  { g: 'src/DropdownItem.tsx', s: 'ALL' },
  { g: 'src/overlayMorph.ts', s: 'ALL' },
  { g: 'src/overlayRegistry.ts', s: 'ALL' },
  { g: 'src/device.ts', s: 'ALL' },
  { g: 'src/coarseTokens.ts', s: [...COARSE, ...TOUCH] },
  { g: 'src/menuDensity.tsx', s: [...COARSE, 'searchable-dropdown', ...GRID, ...NATIVE, ...TOUCH] },
  { g: 'src/popout.tsx', s: 'ALL' },
  // theme context + the selection model + global tokens drive every surface;
  // their colour/selection assertions span menus, dialogs, pickers and grids.
  { g: 'src/ThemeScope.tsx', s: 'ALL' },
  { g: 'src/selection.ts', s: 'ALL' },
  { g: 'src/styles/**', s: 'ALL' },
  { g: 'package*.json', s: 'ALL' },
  { g: 'playground/src/**', s: 'ALL' },
  { g: 'playground/index.html', s: 'ALL' },
  { g: 'playground/playground.css', s: 'ALL' },
  { g: 'playground/playwright*.config.ts', s: 'ALL' },
  { g: 'playground/pw-*.mjs', s: 'ALL' },
  { g: 'playground/specs/helpers.ts', s: 'ALL' },
  /* Multi-entry package build (RM-465): the glide-sheet entry shares runtime
     chunks with the root and owns the GridSheet contract — treat it like a
     kit barrel change (full suite). */
  { g: 'src/glide-sheet.ts', s: 'ALL' },
  { g: 'vite.config.*', s: 'ALL' },
  { g: 'vitest.config.*', s: 'ALL' },
  { g: 'tsconfig*.json', s: 'ALL' },
  // menus / positioning / modality
  { g: 'src/DropdownSubmenu.tsx', s: [...MENUS, ...TOUCH] },
  { g: 'src/menuInputGuard.ts', s: [...MENUS, ...SEARCH, ...TOUCH] },
  { g: 'src/revealInScroller.ts', s: [...MENUS, ...SEARCH, ...TOUCH] },
  { g: 'src/stickyHeaders.ts', s: [...MENUS, ...SEARCH, ...TOUCH] },
  { g: 'src/ContextMenu.tsx', s: ['context-menu', ...TOUCH] },
  { g: 'src/useDropdownPosition.ts', s: ['dropdown-flip', 'dropdown-highlight', 'searchable-dropdown', 'search-menu-morph', 'context-menu'] },
  // real viewport geometry shared by every floating surface + modals
  { g: 'src/frameMetrics.ts', s: [...MENUS, 'dropdown-flip', 'dialog', ...TOUCH] },
  { g: 'src/overlayGeometry.ts', s: 'ALL' },
  { g: 'src/menuMetrics.ts', s: [...MENUS, 'dropdown-flip', 'dialog', ...TOUCH] },
  { g: 'src/SearchMenu.tsx', s: [...SEARCH, ...GRID, ...NATIVE, 'modal-portal', ...EDITING, ...TOUCH] },
  { g: 'src/searchMenuModel.ts', s: [...SEARCH, ...EDITING] },
  { g: 'src/MorphFieldShell.tsx', s: [...SEARCH, ...GRID, ...NATIVE, 'modal-portal', ...EDITING, ...TOUCH] },
  { g: 'src/MorphSearchField.tsx', s: [...SEARCH, ...GRID, ...NATIVE, ...EDITING, ...TOUCH] },
  { g: 'src/MorphActionField.tsx', s: [...SEARCH, ...GRID, ...NATIVE, ...EDITING, ...TOUCH] },
  // type-only module — erased at runtime; TypeScript + lint guard shape changes
  { g: 'src/morphFieldTypes.ts', s: [] },
  { g: 'src/useLongPressMenu.tsx', s: ['context-menu', 'modal-drag-dismiss'] },
  { g: 'src/Modal.tsx', s: ['modal-portal', 'modal-drag-dismiss', 'dialog', ...GRID, ...NATIVE, ...TOUCH, ...EDITING] },
  { g: 'src/modalFocus.ts', s: ['modal-portal', 'modal-drag-dismiss', 'dialog', ...TOUCH] },
  { g: 'src/ModalFooterButton.tsx', s: ['dialog', 'modal-portal', ...GRID, ...NATIVE, ...EDITING, ...COARSE] },
  { g: 'src/Dialog.tsx', s: ['dialog', ...TOUCH] },
  { g: 'src/Button.tsx', s: [...MENUS, ...SEARCH, ...RICH, ...GRID, ...NATIVE, 'seg', 'header-tabs', ...TOUCH, ...COARSE] },
  { g: 'src/slidingPill.ts', s: ['seg', 'header-tabs'] },
  { g: 'src/Checkbox.tsx', s: ['dialog', 'theme-lab', ...MENUS, ...SEARCH, ...GRID, ...NATIVE, ...TOUCH, ...COARSE] },
  // shared drag grip / vertical drag-reorder geometry (RM-433)
  { g: 'src/DragGrip.tsx', s: [...GRID, ...NATIVE, ...TOUCH, ...COARSE] },
  { g: 'src/dragReorder.ts', s: [...GRID, ...NATIVE] },
  { g: 'src/useVerticalDragReorder.ts', s: [...GRID, ...NATIVE, ...TOUCH] },
  { g: 'src/RadioList.tsx', s: ['theme-lab', ...TOUCH, ...COARSE] },
  // switches / track chrome
  { g: 'src/FloatingToggle.tsx', s: ['seg', ...TOUCH] },
  { g: 'src/Checklist.tsx', s: ['seg', ...TOUCH, ...COARSE] },
  // inputs
  { g: 'src/input.ts', s: ['searchable-dropdown', 'dialog', 'search-menu-morph', 'morph-action-field', ...EDITING, ...COARSE] },
  { g: 'src/numberInputMath.ts', s: ['number-input'] },
  { g: 'src/NumberInput.tsx', s: ['number-input', ...TOUCH, ...COARSE] },
  { g: 'src/Tooltip.tsx', s: [...RICH, ...EDITING, ...TOUCH, 'context-menu'] },
  { g: 'src/PickerField.tsx', s: ['searchable-dropdown', ...GRID, ...NATIVE, ...TOUCH] },
  { g: 'src/pickerModel.ts', s: ['searchable-dropdown', ...GRID, ...NATIVE, ...TOUCH] },
  { g: 'src/recordEdit.ts', s: ['searchable-dropdown', 'search-menu-morph', 'morph-action-field', ...GRID, ...NATIVE, ...TOUCH] },
  { g: 'src/coarseItemTap.ts', s: ['dropdown-menu', 'searchable-dropdown', ...TOUCH] },
  { g: 'src/SelectionControls.tsx', s: [...MENUS, ...SEARCH, ...GRID, ...NATIVE, ...TOUCH, ...COARSE] },
  { g: 'src/TabFace.tsx', s: ['seg', 'header-tabs', ...RICH, ...EDITING, ...TOUCH] },
  { g: 'src/useTouchMode.ts', s: TOUCH },
  { g: 'src/CardSection.tsx', s: ['modal-portal', 'theme-lab', ...TOUCH, ...COARSE] },
  // mounted in the misc playground demo (rich-text block chrome parity test)
  { g: 'src/FloatingChrome.tsx', s: ['rich-text-formatting'] },
  { g: 'playground/specs/floatingEngineHelpers.ts', s: ['context-menu', 'rich-text-formatting'] },
  // keyboard viewport hook — consumed by the kit's input surfaces
  { g: 'src/floating/useKeyboardViewport.ts', s: ['number-input', 'datepicker', ...RICH, ...EDITING, ...SEARCH, ...MENUS, ...TOUCH] },
  // full-screen keyboard viewport page shell (Glide page scrollport)
  { g: 'src/floating/KeyboardViewportPage.tsx', s: GRID_INPUT },
  // isolated layer-local floating engine — unit-tested + parity specs when wired
  { g: 'src/floating/**', s: [] },
  { g: 'src/index.ts', s: 'ALL' },
  // Glide editing & data APIs (RM-466/468/469/471/477)
  { g: 'src/FormulaInput.tsx', s: [...EDITING, ...COARSE] },
  { g: 'src/FormulaFieldCore.tsx', s: EDITING },
  { g: 'src/FormulaBrowser.tsx', s: [...EDITING, ...COARSE] },
  { g: 'src/formulaEditing.ts', s: EDITING },
  { g: 'src/formulaInputModel.ts', s: EDITING },
  { g: 'src/formulaDraftState.ts', s: EDITING },
  { g: 'src/FormulaPreviewPopover.tsx', s: EDITING },
  { g: 'src/FormulaDecorationMirror.tsx', s: EDITING },
  { g: 'src/formulaWrapField.ts', s: EDITING },
  { g: 'src/FormulaSuggestionMenu.tsx', s: EDITING },
  { g: 'src/glide/editTransactions.ts', s: EDITING },
  { g: 'src/glide/selectionStats.ts', s: EDITING },
  { g: 'src/glide/SelectionStatsBar.tsx', s: EDITING },
  { g: 'src/glide/ghostValues.ts', s: EDITING },
  { g: 'src/glide/GhostValueText.tsx', s: EDITING },
  { g: 'src/glide/dateTimeEntry.ts', s: EDITING },
  { g: 'src/ime.ts', s: EDITING },
  // Glide data grid — the canvas wrapper + its playground section. Painted
  // control cells also drive the native-cells page; editing's inert grid uses
  // the same GlideSheet shell.
  { g: 'src/glide/control*', s: [...GRID, ...NATIVE, ...EDITING, ...DETAILS, ...GRID_INPUT] },
  { g: 'src/glide/**', s: [...GRID, ...NATIVE, ...EDITING, ...DETAILS, ...GRID_INPUT] },
  // Vendored Glide fork runtime/types/CSS — every grid surface can regress.
  { g: 'vendor/glide-data-grid/**', s: [...GRID, ...NATIVE, ...EDITING, ...DETAILS, ...GRID_INPUT] },
  { g: 'src/DatePicker.tsx', s: ['datepicker', ...COARSE] },
  { g: 'src/datePickerModel.ts', s: ['datepicker', ...EDITING] },
  // rich text
  { g: 'src/richText.ts', s: RICH },
  { g: 'src/tokenText.ts', s: RICH },
  { g: 'src/tokenCompoundModel.ts', s: RICH },
  { g: 'src/TokenCompoundExtension.ts', s: RICH },
  { g: 'src/TokenExtension.tsx', s: RICH },
  { g: 'src/RichTextEditor.tsx', s: [...RICH, ...TOUCH] },
  { g: 'src/FormatToolbar.tsx', s: [...RICH, ...TOUCH, ...COARSE] },
  { g: 'src/RichTextSuggestionPopup.tsx', s: RICH },
  { g: 'src/EditorChrome.tsx', s: [...RICH, 'seg', ...COARSE] },
];

// ---- tiny glob: supports `**` (any depth), `*` (within a segment) ----
export function globRe(glob: string): RegExp {
  const parts = glob.split('/');
  const re = parts
    .map(p => {
      if (p === '**') return '(?:[^/]*(?:/[^/]*)*)?';
      return p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*');
    })
    .join('/');
  return new RegExp(`^${re}$`);
}
const COMPILED = RULES.map(({ g, s }) => ({ g, re: globRe(g), s }));

export function firstMatch(file: string): Rule | null {
  for (const rule of COMPILED) if (rule.re.test(file)) return rule;
  return null;
}

// Only these paths can affect the playground under test; docs/scratch are ignored.
export function isRelevantFile(f: string): boolean {
  return (
    f.startsWith('src/') || f.startsWith('playground/') || f.startsWith('scripts/') ||
    f.startsWith('vendor/glide-data-grid/') ||
    /^(package(?:-lock)?\.json|vite\.config\.[cm]?[jt]s?|vitest\.config\.[cm]?[jt]s?|tsconfig[\w.-]*\.json)$/.test(f)
  );
}

// ---- prior failures (Playwright .last-run.json) ----
/* Playwright writes `failedTests` as opaque IDs `<fileId>-<hash>` where
   fileId = sha1(posix path relative to testDir).slice(0, 20). The kit's
   testDir is playground/specs, so the hashed path is the bare spec filename.
   Older smart-test runs also wrote plain file paths — both shapes are accepted. */
export function failedTestsOf(lastRun: unknown): string[] {
  if (!lastRun || typeof lastRun !== 'object') return [];
  const failed = (lastRun as { failedTests?: unknown }).failedTests;
  if (!Array.isArray(failed)) return [];
  return failed.filter((x): x is string => typeof x === 'string' && x.length > 0);
}

const SPEC_PREFIX = 'playground/specs/';

export function specFileId(specPath: string): string | null {
  if (!specPath.startsWith(SPEC_PREFIX)) return null;
  const rel = specPath.slice(SPEC_PREFIX.length);
  if (!rel.endsWith('.spec.ts')) return null;
  return createHash('sha1').update(rel).digest('hex').slice(0, 20);
}

const TEST_ID_RE = /^[0-9a-f]{20}-[0-9a-f]{20}$/;
const SPEC_PATH_RE = /(playground\/specs\/[\w./-]+\.spec\.ts)/;

export interface ResolvedPriorFailures {
  rawCount: number;
  testIds: Array<{ id: string; file: string }>;
  legacyFiles: string[];
  unresolved: string[];
  /* spec paths (playground/specs/...), sorted/deduped */
  files: string[];
  defaultTestIds: string[];
  hasLegacyDefaultFailure: boolean;
}

export function resolvePriorFailures(lastRun: unknown, specFiles: string[] = []): ResolvedPriorFailures {
  const raw = failedTestsOf(lastRun);
  const idToFile = new Map<string, string>();
  for (const file of specFiles) {
    const id = specFileId(file);
    if (id) idToFile.set(id, file);
  }
  const testIds: Array<{ id: string; file: string }> = [];
  const legacyFiles: string[] = [];
  const unresolved: string[] = [];
  for (const entry of raw) {
    const trimmed = entry.trim();
    if (TEST_ID_RE.test(trimmed)) {
      const file = idToFile.get(trimmed.slice(0, 20));
      if (file) testIds.push({ id: trimmed, file });
      else unresolved.push(trimmed);
      continue;
    }
    const pathMatch = trimmed.match(SPEC_PATH_RE);
    if (pathMatch) { legacyFiles.push(pathMatch[1]); continue; }
    unresolved.push(trimmed);
  }
  const dedupe = (xs: string[]) => [...new Set(xs)].sort();
  const allFiles = dedupe([...testIds.map(t => t.file), ...legacyFiles]);
  return {
    rawCount: raw.length,
    testIds: testIds.sort((a, b) => a.id.localeCompare(b.id)),
    legacyFiles: dedupe(legacyFiles),
    unresolved: dedupe(unresolved),
    files: allFiles,
    defaultTestIds: testIds.map(t => t.id),
    hasLegacyDefaultFailure: legacyFiles.length > 0,
  };
}

// ---- selection ----
export interface SelectionInput {
  /* relevant changed files (filtered by isRelevantFile in the CLI) */
  changed: string[];
  /* parsed test-results/.last-run.json (or null/missing) */
  lastRun?: unknown;
  /* known spec paths (playground/specs/...) for test-ID -> file mapping */
  specFiles?: string[];
  forceFull?: boolean;
}

export type SelectionMode = 'nothing' | 'full' | 'specs' | 'last-failed';

export interface SelectionResult {
  mode: SelectionMode;
  full: boolean;
  changed: string[];
  /* playground/specs/... paths for positional Playwright filters or --list output */
  specs: string[];
  unmatched: string[];
  warnings: string[];
  prior: ResolvedPriorFailures;
}

export function lastRunStatusOf(lastRun: unknown): string | null {
  if (!lastRun || typeof lastRun !== 'object') return null;
  const status = (lastRun as { status?: unknown }).status;
  return typeof status === 'string' ? status : null;
}

/* Small selector-expectations table (kept in sync with
   src/__tests__/smartTestSelection.test.ts):
   file                                      -> outcome
   src/Button.tsx                            -> menus/search/rich/grid/tabs + touch (+canaries)
   src/SelectionControls.tsx                 -> menus + search + grid/native + touch (+canaries)
   src/ThemeScope.tsx / selection.ts / styles -> ALL (full suite)
   src/glide/** / vendor/glide-data-grid/**  -> glide + glide-native-cells + glide-editing (+canaries)
   scripts/glide-fork.mjs                    -> ALL (build alias shared by every config)
   scripts/** (other) / test-only spec       -> no specs / that spec (+canaries)
   playground/specs/number-input.spec.ts     -> that spec (+canaries), NOT ALL
   unmapped src/foo.ts                       -> canaries only + unmatched warning
   forceFull / --full                        -> full suite
   no changes + no prior failures            -> nothing
   no changes + prior test IDs               -> --last-failed (mapped files listed)
   last-run failed + empty failedTests       -> warning (never silent success) */
export function selectTests(input: SelectionInput): SelectionResult {
  const changed = [...input.changed].sort();
  const prior = resolvePriorFailures(input.lastRun, input.specFiles);
  const warnings: string[] = [];
  if (lastRunStatusOf(input.lastRun) === 'failed' && prior.rawCount === 0) {
    warnings.push('last-run status is "failed" but failedTests is empty — no prior failure entries to rerun.');
  }
  const empty: SelectionResult = {
    mode: 'nothing', full: false, changed, specs: [], unmatched: [], warnings, prior,
  };
  if (input.forceFull) {
    return { ...empty, mode: 'full', full: true };
  }

  if (changed.length === 0) {
    if (prior.rawCount === 0) return empty;
    // Modern Playwright IDs rerun with the supported --last-failed flag; legacy
    // path entries run their mapped spec files.
    const useLastFailed = prior.defaultTestIds.length > 0 && !prior.hasLegacyDefaultFailure;
    if (useLastFailed) {
      return { ...empty, mode: 'last-failed', specs: [...prior.files].sort() };
    }
    if (prior.files.length > 0) {
      return { ...empty, mode: 'specs', specs: [...prior.files].sort() };
    }
    return empty;
  }

  const wanted = new Set<string>(CANARY.map(s => `${SPEC_PREFIX}${s}.spec.ts`));
  const unmatched: string[] = [];
  let full = false;
  for (const file of changed) {
    if (/^playground\/specs\/.+\.spec\.ts$/.test(file)) { wanted.add(file); continue; }
    const rule = firstMatch(file);
    if (!rule) { unmatched.push(file); continue; }
    if (rule.s === 'ALL') full = true;
    else for (const spec of rule.s) wanted.add(`${SPEC_PREFIX}${spec}.spec.ts`);
  }
  // prior failures are honored alongside changed files (file-level union)
  for (const file of prior.files) wanted.add(file);
  if (full) {
    return {
      mode: 'full', full: true, changed, specs: [], unmatched, warnings, prior,
    };
  }
  return {
    mode: 'specs', full: false, changed,
    specs: [...wanted].sort(), unmatched, warnings, prior,
  };
}
