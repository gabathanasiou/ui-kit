/**
 * Standalone inline numeric calculator + per-cell relative maths (roadmap 476).
 *
 * A small optional capability for numeric grid cells that needs none of the
 * formula book, catalogue, project globals or saved formulas:
 * - plain numeric entry stays plain (a literal is handed to the host parser),
 * - direct arithmetic without `=` (`500/2+500`) resolves through the host's
 *   safe evaluator and stores one numeric result,
 * - explicit adjustments (`*2`, `/2`, `+10`, or `-3` when explicitly marked as
 *   Math) start from each target's captured effective value,
 * - `CELL` / `ME` snapshot tokens resolve per target before storage and are
 *   never emitted in stored text,
 * - live references / identifiers (`SHOOT_DAYS * 2`, `@line.Rate`) classify as
 *   `formula` so the host routes them to its formula path (roadmap 469) and
 *   keeps dependencies intact.
 *
 * The kit owns classification and the pure proposal path shared by typing,
 * preview, paste and commit. The host supplies the safe evaluator, literal
 * parser, units, formatting, rounding and constraints; nothing here evaluates
 * arbitrary JavaScript or persists anything.
 */
export type NumericDraftKind = 'literal' | 'arithmetic' | 'adjustment' | 'formula';
export type NumericOperator = '+' | '-' | '*' | '/';
export type NumericErrorCode = 'invalid-expression' | 'incomplete-expression' | 'division-by-zero' | 'non-finite' | 'missing-snapshot' | 'out-of-range' | 'host-rejected';
export interface NumericError {
    code: NumericErrorCode;
    message: string;
}
export interface NumericClassifyOptions {
    /**
     * Explicit draft kind from an editor boundary (a typed `=`/`==` or a host's
     * private draft marker adapted before calling the kit). Explicit adjustment
     * is the only way a leading `-` means "subtract from the current value".
     */
    explicit?: 'adjustment' | 'arithmetic' | 'formula';
    /**
     * How a bare leading `+` `*` `/` is read when `explicit` is absent.
     * `'adjustment'` (default) is relative Math; `'literal'` hands host literal
     * shorthand such as Budget X's `*2` / `/2` to the literal parser.
     * A leading `-` is NEVER treated as an adjustment without `explicit`.
     */
    directOperator?: 'adjustment' | 'literal';
}
export type NumericDraft = {
    kind: 'empty';
    raw: string;
} | {
    kind: 'literal';
    raw: string;
    text: string;
    explicit?: boolean;
} | {
    kind: 'arithmetic';
    raw: string;
    expression: string;
    usesSnapshot: boolean;
    explicit?: boolean;
} | {
    kind: 'adjustment';
    raw: string;
    operator: NumericOperator;
    operand: string;
    usesSnapshot: boolean;
    explicit?: boolean;
} | {
    kind: 'formula';
    raw: string;
    expression: string;
    explicit?: boolean;
};
export interface NumericEvaluationOk {
    ok: true;
    value: number;
}
export interface NumericEvaluationFailure {
    ok: false;
    code?: string;
    message?: string;
}
export type NumericEvaluation = NumericEvaluationOk | NumericEvaluationFailure;
export interface NumericConstrainContext {
    kind: 'arithmetic' | 'adjustment';
    operator?: NumericOperator;
    targetKey: string;
}
/** Host-supplied domain seam (safe evaluator, literal parser, formatting,
 *  units, rounding and constraints). */
export interface NumericAdapter {
    /** Evaluate an already operator-normalised numeric expression (snapshot
     *  tokens are substituted by the kit before this call). Never receives
     *  `CELL`/`ME`. */
    evaluate(expression: string): NumericEvaluation;
    /** Parse a plain/host-literal draft (including host shorthand like `*2`). */
    parseLiteral?(raw: string): NumericEvaluation;
    /** Format a numeric value for display and preview. */
    format(value: number): string;
    /** Constrain/round a computed arithmetic or adjustment result. Literal
     *  entry keeps the host literal parser's value. */
    constrain?(value: number, context: NumericConstrainContext): NumericEvaluation;
    /** How direct leading `+` `*` `/` is classified (default `'adjustment'`). */
    directOperator?: 'adjustment' | 'literal';
    /** Storage text for computed results (default plain number string). */
    serialize?(value: number): string;
}
export type NumericAdapterOptions = Partial<Omit<NumericAdapter, 'evaluate' | 'format'>> & {
    evaluate?: NumericAdapter['evaluate'];
    format?: NumericAdapter['format'];
};
export interface NumericEquation {
    left: string;
    operator?: string;
    right: string;
    result: string;
    /** `left right → result` for previews and accessible equations. */
    text: string;
}
export interface NumericTarget {
    /** Stable target key (row/column identity) — host maps writes by key. */
    key: string;
    /** Effective value captured BEFORE the operation. `0` is valid; `null` /
     *  `undefined` means unknown/missing and cannot seed CELL/ME or an
     *  adjustment. */
    snapshot: number | null | undefined;
    /** Optional host label for the base (defaults to the formatted snapshot). */
    baseLabel?: string;
}
export type NumericTargetStatus = 'valid' | 'empty' | 'incomplete' | 'invalid' | 'formula';
export interface NumericTargetPlan {
    key: string;
    snapshot: number | null | undefined;
    raw: string;
    kind: NumericDraftKind | 'empty';
    status: NumericTargetStatus;
    /** True when the value came from evaluating arithmetic/adjustment rather
     *  than a host literal. */
    computed: boolean;
    value?: number;
    /** Storage-ready text when valid: computed results serialize to a plain
     *  number; literals keep the host's raw text. */
    text?: string;
    display?: string;
    detail?: string;
    equation?: NumericEquation;
    error?: NumericError;
    operator?: NumericOperator;
    usesSnapshot?: boolean;
}
export interface NumericPlan {
    ok: boolean;
    status: NumericTargetStatus;
    kind: NumericDraftKind | 'empty';
    raw: string;
    expression?: string;
    targets: NumericTargetPlan[];
    /** Value updates keyed by target — populated only when `ok`. */
    updates: Readonly<Record<string, number>>;
    /** Storage text keyed by target — populated only when `ok`. */
    texts: Readonly<Record<string, string>>;
    error?: NumericError;
    display?: string;
    detail?: string;
    equation?: NumericEquation;
    operator?: NumericOperator;
}
/** Normalise display operators to the host evaluator's ASCII operators. */
export declare function normalizeNumericExpression(text: string): string;
/** Display glyph for operator prompts/equations. */
export declare function formatNumericOperator(operator: NumericOperator): string;
/** True when `text` references the current-cell snapshot token. */
export declare function hasNumericSnapshotToken(text: string): boolean;
/**
 * Replace `CELL` / `ME` with the target's captured effective value. Returns an
 * error when the token is present but no finite snapshot exists. Callers only
 * ever see the substituted expression — raw tokens are never stored.
 */
export declare function substituteNumericSnapshotTokens(expression: string, snapshot: number | null | undefined): {
    ok: true;
    expression: string;
} | {
    ok: false;
    error: NumericError;
};
/**
 * Classify one raw draft into explicit literal / arithmetic / adjustment /
 * formula kinds. `-5` is a literal negative number unless the caller marks it
 * as an explicit adjustment (`explicit: 'adjustment'`). Identifier, function
 * and reference text classifies as `formula` so the host keeps its formula
 * dependency path.
 */
export declare function classifyNumericDraft(rawInput: string, options?: NumericClassifyOptions): NumericDraft;
/**
 * The ONE pure proposal path for typing/preview and per-target operations.
 * Each target resolves against its own captured snapshot; `ok` is true only
 * when at least one target is valid and every target is valid (all-or-nothing
 * batch semantics). Literal targets keep their raw text for the host parser;
 * computed targets serialize to plain numeric storage text (never tokens or
 * markers).
 */
export declare function planNumericEntry(adapter: NumericAdapter, rawInput: string, targets: readonly NumericTarget[], options?: NumericClassifyOptions): NumericPlan;
export interface NumericPasteCell {
    key: string;
    raw: string;
    snapshot: number | null | undefined;
    baseLabel?: string;
}
export interface NumericPasteCellPlan {
    key: string;
    raw: string;
    blank: boolean;
    status: NumericTargetStatus;
    value?: number;
    text?: string;
    display?: string;
    equation?: NumericEquation;
    error?: NumericError;
    operator?: NumericOperator;
}
export interface NumericPastePlan {
    ok: boolean;
    cells: NumericPasteCellPlan[];
    /** Count of rejected non-blank cells (or blanks when `allowClear` is false). */
    errors: number;
    updates: Readonly<Record<string, number>>;
    texts: Readonly<Record<string, string>>;
    firstError?: NumericError;
}
export interface NumericPasteOptions extends NumericClassifyOptions {
    /** A blank pasted cell clears its target (default true). */
    allowClear?: boolean;
}
/**
 * Paste path: each cell parses through the same proposal path, all-or-nothing.
 * Snapshot values are the captured pre-operation values passed by the host.
 */
export declare function planNumericPaste(adapter: NumericAdapter, cells: readonly NumericPasteCell[], options?: NumericPasteOptions): NumericPastePlan;
/** Build a minimal numeric adapter; hosts override evaluate/parseLiteral/
 *  format/constrain with their domain rules (units, rounding, money). */
export declare function createNumericAdapter(options?: NumericAdapterOptions): NumericAdapter;
