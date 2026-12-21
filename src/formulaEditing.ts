/**
 * Generic formula editing model (roadmap 469).
 *
 * The kit owns ONLY plain-text draft/entry mechanics, caret insertion,
 * catalog search/browsing and reference-decoration segmentation. The host
 * supplies the catalog, resolve/evaluate, stable references, formatting and
 * commit — Lemon keeps its safe evaluator, exact arithmetic, graph/cycles and
 * financial rules. No dynamic JS or second evaluator lives here.
 */

export type FormulaDraftKind = 'literal' | 'arithmetic' | 'adjustment' | 'formula';

/** Strip a typed leading `=` entry trigger (and outer whitespace). */
export function stripFormulaEntryPrefix(raw: string | null | undefined): string {
  return String(raw ?? '').trim().replace(/^=/, '').trim();
}

export interface FormulaEntrySplit {
  /** True when the raw text carried the leading `=` entry trigger. */
  triggered: boolean;
  /** Expression without the trigger, trimmed. */
  expression: string;
  /** Original text (just for convenience/comparison). */
  raw: string;
}

export function splitFormulaEntry(raw: string | null | undefined): FormulaEntrySplit {
  const text = String(raw ?? '');
  const trimmed = text.trim();
  const triggered = trimmed.startsWith('=');
  return {
    triggered,
    expression: stripFormulaEntryPrefix(text),
    raw: text,
  };
}

export interface FormulaFragment {
  /** Start offset of the identifier fragment at the caret. */
  start: number;
  /** Caret position (fragment ends here). */
  end: number;
  /** Identifier text being completed (`Qty * SH` → `SH`). */
  text: string;
}

function clampIndex(value: number, length: number): number {
  if (!Number.isFinite(value)) return length;
  return Math.max(0, Math.min(Math.trunc(value), length));
}

/** Identifier fragment at the caret (letters/underscore + digits after start). */
export function formulaFragmentAt(text: string, caret: number): FormulaFragment {
  const source = String(text ?? '');
  const end = clampIndex(caret, source.length);
  const before = source.slice(0, end);
  const match = /[A-Za-z_][A-Za-z0-9_]*$/.exec(before);
  const fragment = match ? match[0] : '';
  return { start: before.length - fragment.length, end, text: fragment };
}

export interface FormulaInsertResult {
  next: string;
  caret: number;
}

/**
 * Replace a host-supplied range or the identifier fragment at the caret with
 * `insert`. Out-of-range indices clamp; the caret lands after the insertion.
 */
export function insertFormulaText(
  text: string,
  caret: number,
  insert: string,
  range?: { start: number; end: number } | null,
): FormulaInsertResult {
  const source = String(text ?? '');
  const pos = clampIndex(caret, source.length);
  let start: number;
  let end: number;
  if (range) {
    start = clampIndex(range.start, source.length);
    end = Math.max(start, clampIndex(range.end, source.length));
  } else {
    const fragment = formulaFragmentAt(source, pos);
    start = fragment.start;
    end = pos;
  }
  const next = source.slice(0, start) + insert + source.slice(end);
  return { next, caret: start + insert.length };
}

/** Host-supplied reference range in the current draft for highlighting. */
export interface FormulaReferenceDecoration {
  start: number;
  end: number;
  /** Stable reference id (e.g. line id) — display only, never parsed back. */
  id?: string;
  color?: string;
  backgroundColor?: string;
  className?: string;
  title?: string;
}

export interface FormulaDecorationSegment {
  kind: 'text' | 'reference';
  text: string;
  start: number;
  end: number;
  decoration?: FormulaReferenceDecoration;
}

/**
 * Turn host decorations into non-overlapping segments covering the draft.
 * Invalid/stale ranges are dropped; `valid: false` (or an error draft) clears
 * every decoration. The component never derives references from the text —
 * the host resolver is authoritative.
 */
export function formulaDecorationSegments(
  draft: string,
  decorations: readonly FormulaReferenceDecoration[] | null | undefined,
  options: { valid?: boolean } = {},
): FormulaDecorationSegment[] {
  const text = String(draft ?? '');
  if (!text) return [];
  const allowed = options.valid !== false;
  const valid: FormulaReferenceDecoration[] = [];
  if (allowed && decorations) {
    const length = text.length;
    const normalized = decorations
      .map(decoration => ({
        decoration,
        start: clampIndex(decoration.start, length),
        end: clampIndex(decoration.end, length),
      }))
      .filter(item => item.end > item.start)
      .sort((a, b) => a.start - b.start || b.end - a.end);
    let cursor = 0;
    for (const item of normalized) {
      if (item.start < cursor) continue; // overlapping decoration dropped
      valid.push({ ...item.decoration, start: item.start, end: item.end });
      cursor = item.end;
    }
  }
  const segments: FormulaDecorationSegment[] = [];
  let cursor = 0;
  for (const decoration of valid) {
    if (decoration.start > cursor) {
      segments.push({
        kind: 'text',
        text: text.slice(cursor, decoration.start),
        start: cursor,
        end: decoration.start,
      });
    }
    segments.push({
      kind: 'reference',
      text: text.slice(decoration.start, decoration.end),
      start: decoration.start,
      end: decoration.end,
      decoration,
    });
    cursor = decoration.end;
  }
  if (cursor < text.length) {
    segments.push({ kind: 'text', text: text.slice(cursor), start: cursor, end: text.length });
  }
  return segments;
}

// ---------------------------------------------------------------------------
// Catalog + function browser
// ---------------------------------------------------------------------------

/** Tone shared by book result/summary lines and suggestion details. */
export type FormulaTone = 'normal' | 'warning' | 'error';

/** Primary action a rich (book) browser row supports. */
export type FormulaBrowserEntryAction = 'insert' | 'reference-line' | 'copy' | 'none';

export interface FormulaCatalogEntry {
  /** Stable entry id (host-defined). */
  key: string;
  /** Entry kind, e.g. `function`, `global`, `reference`, `unit`. */
  kind: string;
  label: string;
  /** Inserted text when chosen (defaults to `key`). */
  insert?: string;
  detail?: string;
  example?: string;
  keywords?: string;
  /** Optional group label/order key (defaults to `kind`). */
  category?: string;
  disabled?: boolean;
  /** Short right-aligned summary shown in the book result row. */
  summary?: string;
  summaryTone?: FormulaTone;
  /** Evaluated result / status line shown in the book details pane. */
  result?: { text: string; tone: FormulaTone };
  /** Primary action in the book browser (default `insert`). */
  action?: FormulaBrowserEntryAction;
  /** Text copied by the `copy` action (defaults to `insert ?? key`). */
  copyText?: string;
}

export interface FormulaCatalogGroup {
  key: string;
  label: string;
  entries: FormulaCatalogEntry[];
}

export function formulaCatalogCategory(entry: FormulaCatalogEntry): string {
  return entry.category ?? entry.kind;
}

/** Free-text search: whitespace/comma separated terms AND-match the entry. */
export function searchFormulaCatalog(
  entries: readonly FormulaCatalogEntry[],
  query: string,
): FormulaCatalogEntry[] {
  const terms = String(query ?? '')
    .split(/[\s,]+/)
    .map(term => term.trim().toLowerCase())
    .filter(Boolean);
  if (terms.length === 0) return [...entries];
  return entries.filter(entry => {
    const haystack = [
      entry.key,
      entry.label,
      entry.kind,
      entry.category ?? '',
      entry.detail ?? '',
      entry.example ?? '',
      entry.keywords ?? '',
      entry.insert ?? '',
      entry.summary ?? '',
      entry.result?.text ?? '',
    ].join('\n').toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
}

/**
 * Resolve the primary action a rich (book) browser shows for an entry.
 * `showInsert: false` swaps every insert/reference entry to `copy` (the
 * reference-only host face); `reference-line` requires a host handler.
 */
export function resolveFormulaBrowserAction(
  entry: FormulaCatalogEntry,
  options: { showInsert?: boolean; canReferenceLine?: boolean } = {},
): FormulaBrowserEntryAction {
  if (entry.disabled) return 'none';
  const requested = entry.action ?? 'insert';
  if (requested === 'none') return 'none';
  const showInsert = options.showInsert !== false;
  if (!showInsert) return 'copy';
  if (requested === 'copy') return 'none';
  if (requested === 'reference-line') return options.canReferenceLine ? 'reference-line' : 'none';
  return 'insert';
}

/** Group entries by category preserving registry order unless `order` is given. */
export function formulaCatalogGroups(
  entries: readonly FormulaCatalogEntry[],
  options: {
    /** Preferred category order; unlisted categories follow in first-seen order. */
    order?: readonly string[];
    /** Friendly labels per category key (default: key). */
    labels?: Readonly<Record<string, string>>;
  } = {},
): FormulaCatalogGroup[] {
  const byKey = new Map<string, FormulaCatalogEntry[]>();
  for (const entry of entries) {
    const key = formulaCatalogCategory(entry);
    const list = byKey.get(key);
    if (list) list.push(entry);
    else byKey.set(key, [entry]);
  }
  const keys: string[] = [];
  for (const key of options.order ?? []) {
    if (byKey.has(key)) keys.push(key);
  }
  for (const key of byKey.keys()) {
    if (!keys.includes(key)) keys.push(key);
  }
  return keys.map(key => ({
    key,
    label: options.labels?.[key] ?? key,
    entries: byKey.get(key) ?? [],
  }));
}

// ---------------------------------------------------------------------------
// Suggestion provider contract + catalog adapter
// ---------------------------------------------------------------------------

export interface FormulaSuggestion {
  id: string;
  label: string;
  detail?: string;
  /** Suggested group key; must exist in the provider's `groups`. */
  group?: string;
  /** Text inserted at the caret/range when selected. */
  insert: string;
  /** Replace this explicit range (e.g. a whole `@line.Property` token). */
  replaceRange?: { start: number; end: number };
  disabled?: boolean;
  keywords?: string;
  /** Host-defined extra payload (passed back to onSuggestionApplied). */
  payload?: unknown;
  /** Host-defined kind tag (e.g. line action / property / entry). */
  kind?: string;
}

export interface FormulaSuggestionGroup {
  key: string;
  label: string;
  /** Optional record count shown on the category row. */
  count?: number;
}

export interface FormulaSuggestionContext {
  draft: string;
  caret: number;
  fragment: FormulaFragment;
  /** True when the draft is empty (fresh `=` entry). */
  empty: boolean;
}

export interface FormulaSuggestionResult {
  items: readonly FormulaSuggestion[];
  groups?: readonly FormulaSuggestionGroup[];
  /** SearchMenu query (default `''`; prefiltered providers can leave empty). */
  query?: string;
  browseAll?: boolean;
  browseExpanded?: boolean;
  expandableGroups?: boolean;
  groupExpandMode?: 'multiple' | 'single';
  highlightOnOpen?: boolean;
  /** Mark/scroll a row as the current value (host-selected row). */
  selectedId?: string;
  /** Optional stable menu identity (host context key, e.g. property picker). */
  key?: string;
  /** SearchMenu panel width override. */
  panelWidth?: number | string;
  /** SearchMenu max height override. */
  maxMenuHeight?: number;
}

export type FormulaSuggestionProvider = (context: FormulaSuggestionContext) => FormulaSuggestionResult | null;

export interface CatalogSuggestionOptions {
  /** Open suggestions on an empty draft too (fresh `=` entry). Default false. */
  openOnEmpty?: boolean;
  /** Custom query extraction (default: identifier fragment at caret). */
  query?: (context: FormulaSuggestionContext) => string;
  /** Group order for category rows. */
  groupOrder?: readonly string[];
  /** Friendly group labels. */
  groupLabels?: Readonly<Record<string, string>>;
  /** Restrict when suggestions open (e.g. only inside a line-ref context). */
  enabled?: (context: FormulaSuggestionContext) => boolean;
}

/**
 * Generic catalog-backed suggestion provider: pre-filters the host catalog
 * with `searchFormulaCatalog` and exposes grouped rows to `FormulaInput`.
 * Hosts with special syntax (`@` line refs, unit arguments) pass their own
 * `suggestions` callback instead.
 */
export function createCatalogSuggestionProvider(
  entries: readonly FormulaCatalogEntry[],
  options: CatalogSuggestionOptions = {},
): FormulaSuggestionProvider {
  return context => {
    if (options.enabled && !options.enabled(context)) return null;
    const query = (options.query ? options.query(context) : context.fragment.text).trim();
    if (!query && !options.openOnEmpty) return null;
    const matches = query ? searchFormulaCatalog(entries, query) : [...entries];
    if (matches.length === 0) return null;
    const groups = formulaCatalogGroups(matches, {
      ...(options.groupOrder ? { order: options.groupOrder } : {}),
      ...(options.groupLabels ? { labels: options.groupLabels } : {}),
    });
    const catalogCategories = new Set(entries.map(formulaCatalogCategory));
  const categorised = catalogCategories.size > 1;
    const hasGroups = categorised && groups.length > 0;
    const groupList: FormulaSuggestionGroup[] = groups.map(group => ({ key: group.key, label: group.label }));
    const items: FormulaSuggestion[] = matches.map(entry => ({
      id: entry.key,
      label: entry.label,
      ...(entry.detail ? { detail: entry.detail } : {}),
      ...(hasGroups ? { group: formulaCatalogCategory(entry) } : {}),
      insert: entry.insert ?? entry.key,
      ...(entry.disabled ? { disabled: true } : {}),
      ...(entry.keywords ? { keywords: entry.keywords } : {}),
      kind: entry.kind,
    }));
    return {
      items,
      ...(hasGroups ? { groups: groupList } : {}),
      query: '',
      browseAll: !hasGroups,
      browseExpanded: hasGroups,
      highlightOnOpen: query.length > 0,
    };
  };
}
