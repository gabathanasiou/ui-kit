import { describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import {
  CANARY,
  failedTestsOf,
  firstMatch,
  isRelevantFile,
  resolvePriorFailures,
  selectTests,
  specFileId,
} from '../../scripts/smartTestSelection';

/**
 * Selector expectations (roadmap 447; mirrors lemon_schedule roadmap 393).
 * Keep this table in sync with the comment in scripts/smartTestSelection.ts —
 * it guards first-match rule shadowing, previously unmapped files, shared
 * escalation, prior-failure ID parsing and the no-change paths.
 */

const ALL_SPECS = [
  'coarse-sizing', 'context-menu', 'datepicker', 'dialog', 'dropdown-flip', 'dropdown-highlight',
  'dropdown-menu', 'glide', 'glide-details', 'glide-editing', 'glide-native-cells', 'header-tabs',
  'iphone-touch', 'modal-drag-dismiss', 'modal-portal', 'morph-action-field',
  'number-input', 'overlay-morph', 'picker-close-snapshot', 'rich-text-formatting', 'rich-text-staged-tokens',
  'search-menu-morph', 'searchable-dropdown', 'seg', 'theme-lab', 'glide-touch-selection',
];
const SPEC_FILES = ALL_SPECS.map(s => `playground/specs/${s}.spec.ts`);
const CANARIES = [...CANARY].sort().map(s => `playground/specs/${s}.spec.ts`);

function spec(name: string): string {
  return name.endsWith('.spec.ts') ? name : `playground/specs/${name}.spec.ts`;
}
function sortedSpecs(names: string[]): string[] {
  return [...new Set(names.map(spec))].sort();
}
function testIdFor(specPath: string, title = 'case'): string {
  const fileId = specFileId(specPath);
  if (!fileId) throw new Error(`not a spec path: ${specPath}`);
  const hash = createHash('sha1').update(title).digest('hex').slice(0, 20);
  return `${fileId}-${hash}`;
}
function select(changed: string[], lastRun: unknown = null, forceFull = false) {
  return selectTests({ changed, lastRun, specFiles: SPEC_FILES, forceFull });
}

describe('smart-test selection — changed-file rules', () => {
  it('always includes the canaries for an unmapped source change and reports it unmatched', () => {
    const result = select(['src/unknownFeature.ts']);
    expect(result.mode).toBe('specs');
    expect(result.full).toBe(false);
    expect(result.specs).toEqual(CANARIES);
    expect(result.unmatched).toEqual(['src/unknownFeature.ts']);
  });

  it('an unmapped change reports no unmatched entry when a rule maps it', () => {
    const result = select(['src/CardSection.tsx']);
    expect(result.unmatched).toEqual([]);
  });

  it.each(ALL_SPECS)('every existing playground spec is reachable from a RULE (%s)', (base) => {
    const covered = [
      'src/Button.tsx', 'src/SelectionControls.tsx', 'src/DatePicker.tsx',
      'src/Modal.tsx', 'src/ContextMenu.tsx', 'src/DropdownMenu.tsx',
      'src/MorphActionField.tsx', 'src/NumberInput.tsx', 'src/RadioList.tsx',
      'src/RichTextEditor.tsx', 'src/glide/GlideSheet.tsx', 'src/index.ts',
      'playground/specs/dialog.spec.ts',
    ].some(file => {
      const rule = firstMatch(file);
      return rule && (rule.s === 'ALL' || rule.s.includes(base));
    });
    expect(covered, `unreachable spec base: ${base}`).toBe(true);
  });

  it('Button selects menus, search, rich text, grid/native and tab specs + touch + canaries', () => {
    const result = select(['src/Button.tsx']);
    expect(result.mode).toBe('specs');
    expect(result.full).toBe(false);
    expect(result.unmatched).toEqual([]);
    expect(result.specs).toEqual(sortedSpecs([
      ...CANARIES,
      'dropdown-menu', 'dropdown-highlight', 'context-menu', 'searchable-dropdown',
      'modal-portal', 'modal-drag-dismiss', 'search-menu-morph', 'morph-action-field',
      'rich-text-formatting', 'rich-text-staged-tokens', 'glide', 'glide-native-cells',
      'seg', 'header-tabs', 'iphone-touch', 'picker-close-snapshot', 'coarse-sizing',
    ]));
  });

  it('SelectionControls reaches every multi-select consumer (not touch-only)', () => {
    const result = select(['src/SelectionControls.tsx']);
    expect(result.full).toBe(false);
    for (const base of ['dropdown-menu', 'searchable-dropdown', 'search-menu-morph', 'glide', 'glide-native-cells', 'iphone-touch', 'coarse-sizing']) {
      expect(result.specs).toContain(spec(base));
    }
    expect(result.specs).toHaveLength(14);
  });

  it.each([
    ['ThemeScope', 'src/ThemeScope.tsx'],
    ['selection model', 'src/selection.ts'],
    ['global tokens', 'src/styles/tokens.css'],
    ['core menu', 'src/DropdownMenu.tsx'],
    ['kit barrel', 'src/index.ts'],
    ['glide sheet entry', 'src/glide-sheet.ts'],
  ])('core shared change %s escalates to the full suite', (_label, file) => {
    const result = select([file]);
    expect(result.mode).toBe('full');
    expect(result.full).toBe(true);
    expect(result.specs).toEqual([]);
  });

  it.each([
    ['glide src', 'src/glide/GlideSheet.tsx'],
    ['glide fork vendor', 'vendor/glide-data-grid/dist/dts/index.d.ts'],
    ['glide control cells', 'src/glide/controlCells.tsx'],
  ])('%s selects all grid specs (never only glide.spec) + canaries', (_label, file) => {
    const result = select([file]);
    expect(result.full).toBe(false);
    expect(result.unmatched).toEqual([]);
    expect(result.specs).toEqual(sortedSpecs([...CANARIES, 'glide', 'glide-native-cells', 'glide-editing', 'glide-details', 'glide-keyboard', 'glide-touch', 'glide-touch-selection']));
  });

  it('build/config changes escalate to the full suite (including the shared glide alias)', () => {
    for (const file of ['vite.config.ts', 'vitest.config.ts', 'tsconfig.build.json', 'package.json', 'scripts/glide-fork.mjs', 'playground/playwright.config.ts', 'src/glide-sheet.ts']) {
      const result = select([file]);
      expect(result.mode, file).toBe('full');
      expect(result.full, file).toBe(true);
    }
  });

  it('tooling and type-only files select canaries with no unmatched warning', () => {
    for (const file of ['scripts/smart-test.mjs', 'scripts/smartTestSelection.ts', 'src/__tests__/themeScope.test.ts', 'src/__tests__/packageBuild.test.ts', 'src/morphFieldTypes.ts']) {
      const result = select([file]);
      expect(result.mode, file).toBe('specs');
      expect(result.specs, file).toEqual(CANARIES);
      expect(result.unmatched, file).toEqual([]);
    }
    const floatingChrome = select(['src/FloatingChrome.tsx']);
    expect(floatingChrome.unmatched).toEqual([]);
    expect(floatingChrome.specs).toEqual(sortedSpecs([...CANARIES, 'rich-text-formatting']));
  });

  it('an existing spec change pulls in exactly that spec plus canaries (not ALL)', () => {
    const result = select(['playground/specs/number-input.spec.ts']);
    expect(result.mode).toBe('specs');
    expect(result.full).toBe(false);
    expect(result.unmatched).toEqual([]);
    expect(result.specs).toEqual(sortedSpecs([...CANARIES, 'playground/specs/number-input.spec.ts']));
  });

  it('previously unmapped kit files now map explicitly (or are clearly no-op/ALL)', () => {
    const expectations: Array<[string, 'ALL' | 'CARD' | 'PICKER' | 'RICH' | '']> = [
      ['src/CardSection.tsx', 'CARD'],
      ['src/pickerModel.ts', 'PICKER'],
      ['src/useTouchMode.ts', ''],
      ['src/frameMetrics.ts', ''],
      ['src/menuMetrics.ts', ''],
      ['src/FloatingChrome.tsx', 'RICH'],
      ['src/morphFieldTypes.ts', ''],
      ['src/ThemeScope.tsx', 'ALL'],
      ['src/selection.ts', 'ALL'],
      ['src/glide-sheet.ts', 'ALL'],
    ];
    for (const [file, kind] of expectations) {
      const rule = firstMatch(file);
      expect(rule, `expected a rule for ${file}`).not.toBeNull();
      if (kind === 'ALL') expect(rule?.s, file).toBe('ALL');
      if (kind === 'CARD') expect(rule?.s, file).toEqual(['modal-portal', 'theme-lab', 'iphone-touch', 'coarse-sizing']);
      if (kind === 'PICKER') {
        expect(rule?.s, file).toEqual(['searchable-dropdown', 'glide', 'glide-native-cells', 'iphone-touch']);
      }
      if (kind === 'RICH') expect(rule?.s, file).toEqual(['rich-text-formatting']);
    }
  });

  it('forceFull requests the full suite', () => {
    const result = select([], null, true);
    expect(result.mode).toBe('full');
    expect(result.full).toBe(true);
    expect(result.specs).toEqual([]);
  });
});

describe('smart-test selection — relevance classification', () => {
  it.each([
    ['src/Button.tsx', true],
    ['playground/specs/dialog.spec.ts', true],
    ['playground/pw-duration-reporter.mjs', true],
    ['scripts/smart-test.mjs', true],
    ['vendor/glide-data-grid/README.md', true],
    ['package.json', true],
    ['package-lock.json', true],
    ['vite.config.ts', true],
    ['tsconfig.build.json', true],
    ['docs/TESTING.md', false],
    ['README.md', false],
    ['dist/index.js', false],
    ['test-results/.last-run.json', false],
    ['docs/audits/2026-11-13-modern-web-guidance.md', false],
  ])('%s relevant=%s', (file, expected) => {
    expect(isRelevantFile(file)).toBe(expected);
  });
});

describe('smart-test selection — prior failures / no-change path', () => {
  it('no changes + no last-run reports nothing to run', () => {
    const result = select([], null);
    expect(result.mode).toBe('nothing');
    expect(result.specs).toEqual([]);
    expect(result.full).toBe(false);
  });

  it('no changes + a passing last-run reports nothing to run', () => {
    const result = select([], { status: 'passed', failedTests: [] });
    expect(result.mode).toBe('nothing');
    expect(result.specs).toEqual([]);
  });

  it('matches the literal Playwright test-ID vector from the kit .last-run.json', () => {
    expect(specFileId('playground/specs/search-menu-morph.spec.ts')).toBe('1f6387a9794880e8c96d');
    const literalId = '1f6387a9794880e8c96d-22f0d7bfff4b6114988e';
    const prior = resolvePriorFailures({ failedTests: [literalId] }, SPEC_FILES);
    expect(prior.testIds).toEqual([{ id: literalId, file: 'playground/specs/search-menu-morph.spec.ts' }]);
    expect(prior.defaultTestIds).toEqual([literalId]);
    const result = select([], { status: 'failed', failedTests: [literalId] });
    expect(result.mode).toBe('last-failed');
    expect(result.specs).toEqual(['playground/specs/search-menu-morph.spec.ts']);
    expect(result.warnings).toEqual([]);
  });

  it('maps nested spec paths relative to the Playwright testDir (playground/specs)', () => {
    const nestedRel = 'nested/foo.spec.ts';
    const expected = createHash('sha1').update(nestedRel).digest('hex').slice(0, 20);
    expect(specFileId(`playground/specs/${nestedRel}`)).toBe(expected);
    expect(specFileId('src/Button.tsx')).toBeNull();
    expect(specFileId('playground/specs/helpers.ts')).toBeNull();
  });

  it('maps a Playwright test ID back to its spec file (fileId hash)', () => {
    const id = testIdFor('playground/specs/dialog.spec.ts');
    expect(specFileId('playground/specs/dialog.spec.ts')).toBe(id.slice(0, 20));
    const prior = resolvePriorFailures({ failedTests: [id] }, SPEC_FILES);
    expect(prior.testIds).toEqual([{ id, file: 'playground/specs/dialog.spec.ts' }]);
    expect(prior.files).toEqual(['playground/specs/dialog.spec.ts']);
    expect(prior.unresolved).toEqual([]);
  });

  it('warns when last-run status is failed but failedTests is empty', () => {
    const result = select([], { status: 'failed', failedTests: [] });
    expect(result.mode).toBe('nothing');
    expect(result.warnings).toEqual([
      'last-run status is "failed" but failedTests is empty — no prior failure entries to rerun.',
    ]);
    expect(select([], { status: 'passed', failedTests: [] }).warnings).toEqual([]);
    expect(select([], null).warnings).toEqual([]);
    expect(failedTestsOf({ failedTests: [123, '', 'x'] })).toEqual(['x']);
  });

  it('accepts legacy file-path failedTests entries and reruns mapped spec files', () => {
    expect(resolvePriorFailures({ failedTests: ['[ipad] › playground/specs/dialog.spec.ts:12:3 › title'] }, SPEC_FILES).legacyFiles)
      .toEqual(['playground/specs/dialog.spec.ts']);
    const result = select([], { failedTests: ['playground/specs/dialog.spec.ts'] });
    expect(result.mode).toBe('specs');
    expect(result.specs).toEqual(['playground/specs/dialog.spec.ts']);
    expect(result.prior.hasLegacyDefaultFailure).toBe(true);
  });

  it('honors prior failures alongside changed files (file-level union)', () => {
    const id = testIdFor('playground/specs/dialog.spec.ts');
    const result = select(['src/CardSection.tsx'], { status: 'failed', failedTests: [id] });
    expect(result.mode).toBe('specs');
    expect(result.specs).toEqual(sortedSpecs([
      ...CANARIES, 'modal-portal', 'theme-lab', 'iphone-touch', 'coarse-sizing', 'dialog',
    ]));
    expect(result.prior.files).toEqual(['playground/specs/dialog.spec.ts']);
  });

  it('unresolved prior IDs never silently masquerade as a last-failed retry', () => {
    const result = select([], { status: 'failed', failedTests: ['ffffffffffffffffffff-00000000000000000000'] });
    expect(result.mode).toBe('nothing');
    expect(result.specs).toEqual([]);
    expect(result.prior.unresolved).toEqual(['ffffffffffffffffffff-00000000000000000000']);
  });

  it('a core change escalates to ALL even with prior failures', () => {
    const id = testIdFor('playground/specs/dialog.spec.ts');
    const result = select(['src/selection.ts'], { status: 'failed', failedTests: [id] });
    expect(result.mode).toBe('full');
    expect(result.full).toBe(true);
    expect(result.prior.files).toEqual(['playground/specs/dialog.spec.ts']);
  });
});
