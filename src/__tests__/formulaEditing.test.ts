import { describe, expect, it } from 'vitest';
import {
  createCatalogSuggestionProvider,
  formulaCatalogGroups,
  formulaDecorationSegments,
  formulaFragmentAt,
  insertFormulaText,
  resolveFormulaBrowserAction,
  searchFormulaCatalog,
  splitFormulaEntry,
  stripFormulaEntryPrefix,
  type FormulaCatalogEntry,
} from '../formulaEditing';

describe('formula draft entry and caret helpers (RM-469)', () => {
  it('consumes the leading `=` entry trigger without storing it', () => {
    expect(stripFormulaEntryPrefix('=SHOOT_DAYS * 2')).toBe('SHOOT_DAYS * 2');
    expect(stripFormulaEntryPrefix('  =  SHOOT_DAYS  ')).toBe('SHOOT_DAYS');
    expect(stripFormulaEntryPrefix('=')).toBe('');
    expect(stripFormulaEntryPrefix('   ')).toBe('');
    expect(splitFormulaEntry('=ROUND(Qty, 2)')).toEqual({
      triggered: true,
      expression: 'ROUND(Qty, 2)',
      raw: '=ROUND(Qty, 2)',
    });
    expect(splitFormulaEntry('SHOOT_DAYS')).toEqual({
      triggered: false,
      expression: 'SHOOT_DAYS',
      raw: 'SHOOT_DAYS',
    });
  });

  it('finds the identifier fragment at the caret and inserts tokens with caret placement', () => {
    expect(formulaFragmentAt('Qty * SH', 8)).toEqual({ start: 6, end: 8, text: 'SH' });
    expect(formulaFragmentAt('Qty * ', 6)).toEqual({ start: 6, end: 6, text: '' });
    expect(formulaFragmentAt('Qty + 2', 5)).toEqual({ start: 5, end: 5, text: '' });
    expect(formulaFragmentAt('abc', 99)).toEqual({ start: 0, end: 3, text: 'abc' });
    expect(insertFormulaText('Qty * SH', 8, 'SHOOT_DAYS')).toEqual({ next: 'Qty * SHOOT_DAYS', caret: 16 });
    expect(insertFormulaText('Qty + 2', 4, 'X')).toEqual({ next: 'Qty X+ 2', caret: 5 });
    expect(insertFormulaText('Qty + 2', 5, 'X')).toEqual({ next: 'Qty +X 2', caret: 6 });
    // Explicit range replaces a whole line-reference token (`@Label.Qty`).
    expect(insertFormulaText('@DP.Qty + 1', 7, '@Director.Qty', { start: 0, end: 7 })).toEqual({
      next: '@Director.Qty + 1',
      caret: 13,
    });
    // Out-of-range indexes clamp instead of corrupting the draft.
    expect(insertFormulaText('abc', -4, 'X', { start: -2, end: 99 })).toEqual({ next: 'X', caret: 1 });
  });
});

describe('formula reference decoration segments (RM-469)', () => {
  it('splits a draft into non-overlapping reference/text segments and drops stale ranges', () => {
    const draft = 'SHOOT_DAYS * 2 + SHOOT_DAYS';
    const segments = formulaDecorationSegments(draft, [
      { start: 0, end: 10, id: 'shoot', color: '#fff', backgroundColor: '#0369a1' },
      { start: 3, end: 5, id: 'overlap' }, // overlapping decoration dropped
      { start: 17, end: 27, id: 'shoot' },
      { start: 20, end: 99, id: 'overlap-2' }, // overlaps previous range → dropped
      { start: -5, end: 2, id: 'outside' }, // clamps to 0..2 → overlaps first
      { start: 5, end: 5, id: 'empty' }, // zero-length dropped
    ]);
    expect(segments.map(segment => `${segment.kind}:${segment.start}-${segment.end}:${segment.text}`)).toEqual([
      'reference:0-10:SHOOT_DAYS',
      'text:10-17: * 2 + ',
      'reference:17-27:SHOOT_DAYS',
    ]);
    expect(segments[0].decoration).toMatchObject({ id: 'shoot', color: '#fff', backgroundColor: '#0369a1' });
  });

  it('clears all decorations on invalid drafts/close and handles plain text', () => {
    const draft = 'SHOOT_DAYS * 2';
    const cleared = formulaDecorationSegments(draft, [{ start: 0, end: 10, id: 'shoot' }], { valid: false });
    expect(cleared).toEqual([{ kind: 'text', text: draft, start: 0, end: draft.length }]);
    expect(formulaDecorationSegments(draft, null)).toEqual([
      { kind: 'text', text: draft, start: 0, end: draft.length },
    ]);
    expect(formulaDecorationSegments('', [{ start: 0, end: 1 }])).toEqual([]);
    // Host valid decorations cover the full draft with adjacent references.
    const full = formulaDecorationSegments('AB', [{ start: 0, end: 1, id: 'a' }, { start: 1, end: 2, id: 'b' }]);
    expect(full.map(segment => `${segment.kind}:${segment.text}`)).toEqual(['reference:A', 'reference:B']);
  });
});

describe('formula catalog search and browser grouping (RM-469)', () => {
  const entries: FormulaCatalogEntry[] = [
    { key: 'SHOOT_DAYS', kind: 'global', label: 'Shoot days', detail: 'Production days in the schedule', example: 'SHOOT_DAYS * 2', keywords: 'days schedule' },
    { key: 'ROUND', kind: 'function', label: 'ROUND', detail: 'Round to a number of decimals', example: 'ROUND(Qty * 1.125, 2)' },
    { key: 'MAX', kind: 'function', label: 'MAX', detail: 'Largest argument', example: 'MAX(Qty, 10)' },
    { key: 'Day', kind: 'unit', label: 'Day', detail: '8 h per Day', example: 'HOURS(Day)', category: 'units' },
    { key: 'Rate', kind: 'reference', label: 'Rate', detail: 'Line rate', category: 'references' },
  ];

  it('AND-matches whitespace/comma separated terms across key, label, detail, example and keywords', () => {
    expect(searchFormulaCatalog(entries, '').map(entry => entry.key)).toEqual(['SHOOT_DAYS', 'ROUND', 'MAX', 'Day', 'Rate']);
    expect(searchFormulaCatalog(entries, 'round').map(entry => entry.key)).toEqual(['ROUND']);
    expect(searchFormulaCatalog(entries, 'shoot, schedule').map(entry => entry.key)).toEqual(['SHOOT_DAYS']);
    expect(searchFormulaCatalog(entries, 'days production').map(entry => entry.key)).toEqual(['SHOOT_DAYS']);
    expect(searchFormulaCatalog(entries, 'HOURS(Day)').map(entry => entry.key)).toEqual(['Day']);
    expect(searchFormulaCatalog(entries, 'missing')).toEqual([]);
    // Disabled entries stay in results; hosts/browser disable selection instead.
    expect(searchFormulaCatalog([{ key: 'X', kind: 'function', label: 'X', disabled: true }], 'x')).toHaveLength(1);
    // Book summary / result text is searchable too.
    const rich: FormulaCatalogEntry[] = [
      { key: 'SHOOT_DAYS', kind: 'global', label: 'Shoot days', summary: '8', result: { text: '= 8', tone: 'normal' } },
    ];
    expect(searchFormulaCatalog(rich, '= 8').map(entry => entry.key)).toEqual(['SHOOT_DAYS']);
  });

  it('resolves book entry actions from showInsert/reference-line/disabled', () => {
    const base: FormulaCatalogEntry = { key: 'ROUND', kind: 'function', label: 'ROUND' };
    expect(resolveFormulaBrowserAction(base)).toBe('insert');
    expect(resolveFormulaBrowserAction(base, { showInsert: false })).toBe('copy');
    expect(resolveFormulaBrowserAction({ ...base, action: 'none' })).toBe('none');
    expect(resolveFormulaBrowserAction({ ...base, disabled: true })).toBe('none');
    // Reference-line needs a host handler while inserting; copy mode swaps it.
    expect(resolveFormulaBrowserAction({ ...base, action: 'reference-line' })).toBe('none');
    expect(resolveFormulaBrowserAction({ ...base, action: 'reference-line' }, { canReferenceLine: true })).toBe('reference-line');
    expect(resolveFormulaBrowserAction({ ...base, action: 'reference-line' }, { showInsert: false })).toBe('copy');
    // Copy rows only act in copy mode (reference-only hosts).
    expect(resolveFormulaBrowserAction({ ...base, action: 'copy' })).toBe('none');
    expect(resolveFormulaBrowserAction({ ...base, action: 'copy' }, { showInsert: false })).toBe('copy');
  });

  it('groups by category in preferred order with friendly labels', () => {
    const groups = formulaCatalogGroups(entries, {
      order: ['function', 'global'],
      labels: { function: 'Functions', global: 'Schedule values' },
    });
    expect(groups.map(group => `${group.key}:${group.label}:${group.entries.map(entry => entry.key).join(',')}`)).toEqual([
      'function:Functions:ROUND,MAX',
      'global:Schedule values:SHOOT_DAYS',
      'units:units:Day',
      'references:references:Rate',
    ]);
    // Unlisted categories follow in first-seen order after the preferred ones.
    expect(formulaCatalogGroups([])).toEqual([]);
  });

  it('provides catalog-backed suggestions for FormulaInput with prefiltering and groups', () => {
    const provider = createCatalogSuggestionProvider(entries, {
      groupOrder: ['function', 'global', 'units', 'references'],
      groupLabels: { function: 'Functions', global: 'Schedule', units: 'Units', references: 'References' },
    });
    expect(provider({ draft: '', caret: 0, fragment: { start: 0, end: 0, text: '' }, empty: true })).toBeNull();
    const round = provider({ draft: 'ROU', caret: 3, fragment: { start: 0, end: 3, text: 'ROU' }, empty: false });
    expect(round?.items).toEqual([
      { id: 'ROUND', label: 'ROUND', detail: 'Round to a number of decimals', group: 'function', insert: 'ROUND', kind: 'function' },
    ]);
    expect(round?.groups).toEqual([{ key: 'function', label: 'Functions' }]);
    expect(round).toMatchObject({ query: '', browseAll: false, browseExpanded: true, highlightOnOpen: true });

    // Empty draft with openOnEmpty lists every catalog entry grouped.
    const allProvider = createCatalogSuggestionProvider(entries, { openOnEmpty: true });
    const all = allProvider({ draft: '', caret: 0, fragment: { start: 0, end: 0, text: '' }, empty: true });
    expect(all?.items.map(item => item.id)).toEqual(['SHOOT_DAYS', 'ROUND', 'MAX', 'Day', 'Rate']);
    expect(all?.groups?.map(group => group.key)).toEqual(['global', 'function', 'units', 'references']);
    expect(all).toMatchObject({ query: '', browseAll: false, browseExpanded: true, highlightOnOpen: false });

    // A single-kind catalog renders as a flat browse-all list (no group rows).
    const flat = createCatalogSuggestionProvider([entries[1]], { openOnEmpty: true, groupOrder: ['function'] });
    const flatResult = flat({ draft: '', caret: 0, fragment: { start: 0, end: 0, text: '' }, empty: true });
    expect(flatResult?.groups).toBeUndefined();
    expect(flatResult).toMatchObject({ browseAll: true, browseExpanded: false });
    expect(flatResult?.items[0]).not.toHaveProperty('group');

    // enabled/query hooks let hosts restrict syntax contexts (`@` line refs).
    const custom = createCatalogSuggestionProvider(entries, {
      enabled: ctx => ctx.draft.includes('@'),
      query: ctx => ctx.draft.slice(ctx.draft.indexOf('@') + 1),
      groupOrder: ['reference'],
    });
    expect(custom({ draft: 'Qty', caret: 3, fragment: { start: 0, end: 3, text: 'Qty' }, empty: false })).toBeNull();
    const line = custom({ draft: '@Rat', caret: 4, fragment: { start: 1, end: 4, text: 'Rat' }, empty: false });
    expect(line?.items.map(item => item.id)).toEqual(['Rate']);
  });
});
