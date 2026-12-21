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
export declare function stripFormulaEntryPrefix(raw: string | null | undefined): string;
export interface FormulaEntrySplit {
    /** True when the raw text carried the leading `=` entry trigger. */
    triggered: boolean;
    /** Expression without the trigger, trimmed. */
    expression: string;
    /** Original text (just for convenience/comparison). */
    raw: string;
}
export declare function splitFormulaEntry(raw: string | null | undefined): FormulaEntrySplit;
export interface FormulaFragment {
    /** Start offset of the identifier fragment at the caret. */
    start: number;
    /** Caret position (fragment ends here). */
    end: number;
    /** Identifier text being completed (`Qty * SH` → `SH`). */
    text: string;
}
/** Identifier fragment at the caret (letters/underscore + digits after start). */
export declare function formulaFragmentAt(text: string, caret: number): FormulaFragment;
export interface FormulaInsertResult {
    next: string;
    caret: number;
}
/**
 * Replace a host-supplied range or the identifier fragment at the caret with
 * `insert`. Out-of-range indices clamp; the caret lands after the insertion.
 */
export declare function insertFormulaText(text: string, caret: number, insert: string, range?: {
    start: number;
    end: number;
} | null): FormulaInsertResult;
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
export declare function formulaDecorationSegments(draft: string, decorations: readonly FormulaReferenceDecoration[] | null | undefined, options?: {
    valid?: boolean;
}): FormulaDecorationSegment[];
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
    result?: {
        text: string;
        tone: FormulaTone;
    };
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
export declare function formulaCatalogCategory(entry: FormulaCatalogEntry): string;
/** Free-text search: whitespace/comma separated terms AND-match the entry. */
export declare function searchFormulaCatalog(entries: readonly FormulaCatalogEntry[], query: string): FormulaCatalogEntry[];
/**
 * Resolve the primary action a rich (book) browser shows for an entry.
 * `showInsert: false` swaps every insert/reference entry to `copy` (the
 * reference-only host face); `reference-line` requires a host handler.
 */
export declare function resolveFormulaBrowserAction(entry: FormulaCatalogEntry, options?: {
    showInsert?: boolean;
    canReferenceLine?: boolean;
}): FormulaBrowserEntryAction;
/** Group entries by category preserving registry order unless `order` is given. */
export declare function formulaCatalogGroups(entries: readonly FormulaCatalogEntry[], options?: {
    /** Preferred category order; unlisted categories follow in first-seen order. */
    order?: readonly string[];
    /** Friendly labels per category key (default: key). */
    labels?: Readonly<Record<string, string>>;
}): FormulaCatalogGroup[];
export interface FormulaSuggestion {
    id: string;
    label: string;
    detail?: string;
    /** Suggested group key; must exist in the provider's `groups`. */
    group?: string;
    /** Text inserted at the caret/range when selected. */
    insert: string;
    /** Replace this explicit range (e.g. a whole `@line.Property` token). */
    replaceRange?: {
        start: number;
        end: number;
    };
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
export declare function createCatalogSuggestionProvider(entries: readonly FormulaCatalogEntry[], options?: CatalogSuggestionOptions): FormulaSuggestionProvider;
