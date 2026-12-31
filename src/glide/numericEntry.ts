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

export type NumericErrorCode =
  | 'invalid-expression'
  | 'incomplete-expression'
  | 'division-by-zero'
  | 'non-finite'
  | 'missing-snapshot'
  | 'out-of-range'
  | 'host-rejected';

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

export type NumericDraft =
  | { kind: 'empty'; raw: string }
  | { kind: 'literal'; raw: string; text: string; explicit?: boolean }
  | {
      kind: 'arithmetic';
      raw: string;
      expression: string;
      usesSnapshot: boolean;
      explicit?: boolean;
    }
  | {
      kind: 'adjustment';
      raw: string;
      operator: NumericOperator;
      operand: string;
      usesSnapshot: boolean;
      explicit?: boolean;
    }
  | { kind: 'formula'; raw: string; expression: string; explicit?: boolean };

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

const NUMERIC_EXPR_CHARS = /^[0-9\s.()+\-*/×÷−]*$/;
const PLAIN_NUMBER = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;
const EXPONENT_NUMBER = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)[eE][+-]?\d+$/;

/** Normalise display operators to the host evaluator's ASCII operators. */
export function normalizeNumericExpression(text: string): string {
  return String(text ?? '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
}

/** Display glyph for operator prompts/equations. */
export function formatNumericOperator(operator: NumericOperator): string {
  return operator === '*' ? '×' : operator === '/' ? '÷' : operator === '-' ? '−' : '+';
}

/** True when `text` references the current-cell snapshot token. */
export function hasNumericSnapshotToken(text: string): boolean {
  return /\b(?:CELL|ME)\b/i.test(String(text ?? ''));
}

/** Full-precision plain-decimal snapshot literal (no premature 6-dp rounding;
 *  exponent strings expand so the host evaluator receives ordinary digits). */
function formatSnapshotLiteral(value: number): string {
  const normalized = value === 0 ? 0 : value;
  const raw = String(normalized);
  if (!/[eE]/.test(raw)) return raw;
  const negative = raw.startsWith('-');
  const unsigned = negative ? raw.slice(1) : raw;
  const [mantissa, exponentText] = unsigned.toLowerCase().split('e');
  const exponent = Number(exponentText);
  const [intPart, fracPart = ''] = mantissa.split('.');
  const digits = `${intPart}${fracPart}`;
  const pointIndex = intPart.length + exponent;
  let expanded: string;
  if (pointIndex <= 0) expanded = `0.${'0'.repeat(-pointIndex)}${digits}`;
  else if (pointIndex >= digits.length) expanded = `${digits}${'0'.repeat(pointIndex - digits.length)}`;
  else expanded = `${digits.slice(0, pointIndex)}.${digits.slice(pointIndex)}`;
  return negative ? `-${expanded}` : expanded;
}

/**
 * Replace `CELL` / `ME` with the target's captured effective value. Returns an
 * error when the token is present but no finite snapshot exists. Callers only
 * ever see the substituted expression — raw tokens are never stored.
 */
export function substituteNumericSnapshotTokens(
  expression: string,
  snapshot: number | null | undefined,
): { ok: true; expression: string } | { ok: false; error: NumericError } {
  const text = String(expression ?? '');
  if (!hasNumericSnapshotToken(text)) return { ok: true, expression: text };
  if (typeof snapshot !== 'number' || !Number.isFinite(snapshot)) {
    return {
      ok: false,
      error: { code: 'missing-snapshot', message: 'No current value is available for this cell.' },
    };
  }
  const literal = formatSnapshotLiteral(snapshot);
  return { ok: true, expression: text.replace(/\b(?:CELL|ME)\b/gi, `(${literal})`) };
}

function isNumericExpressionText(text: string): boolean {
  const withoutSnapshots = text.replace(/\b(?:CELL|ME)\b/gi, '');
  if (/[A-Za-z_@]/.test(withoutSnapshots)) return false;
  if (!NUMERIC_EXPR_CHARS.test(withoutSnapshots)) return false;
  return /\d/.test(withoutSnapshots) || hasNumericSnapshotToken(text);
}

function isPlainNumericLiteral(text: string): boolean {
  return PLAIN_NUMBER.test(normalizeNumericExpression(text).trim());
}

function containsNumericOperation(text: string): boolean {
  return hasNumericSnapshotToken(text) || /[+\-*/()]/.test(text);
}

function splitLeadingOperator(text: string): { operator: NumericOperator; rest: string } | null {
  const first = text[0];
  if (!first) return null;
  const operator: NumericOperator | null = first === '×'
    ? '*'
    : first === '÷'
      ? '/'
      : first === '−'
        ? '-'
        : first === '+' || first === '-' || first === '*' || first === '/'
          ? first
          : null;
  if (!operator) return null;
  return { operator, rest: text.slice(1).trim() };
}

function makeArithmeticDraft(raw: string, expression: string, explicit: boolean): NumericDraft {
  const normalized = normalizeNumericExpression(expression).trim();
  return {
    kind: 'arithmetic',
    raw,
    expression: normalized,
    usesSnapshot: hasNumericSnapshotToken(normalized),
    ...(explicit ? { explicit: true } : {}),
  };
}

function makeAdjustmentDraft(
  raw: string,
  operator: NumericOperator,
  rest: string,
  explicit: boolean,
): NumericDraft {
  const operand = normalizeNumericExpression(rest).trim();
  return {
    kind: 'adjustment',
    raw,
    operator,
    operand,
    usesSnapshot: hasNumericSnapshotToken(operand),
    ...(explicit ? { explicit: true } : {}),
  };
}

function looksLikeFormulaText(raw: string): boolean {
  if (EXPONENT_NUMBER.test(normalizeNumericExpression(raw))) return false;
  const withoutSnapshots = raw.replace(/\b(?:CELL|ME)\b/gi, '');
  return /[A-Za-z_@]/.test(withoutSnapshots);
}

/**
 * Classify one raw draft into explicit literal / arithmetic / adjustment /
 * formula kinds. `-5` is a literal negative number unless the caller marks it
 * as an explicit adjustment (`explicit: 'adjustment'`). Identifier, function
 * and reference text classifies as `formula` so the host keeps its formula
 * dependency path.
 */
export function classifyNumericDraft(
  rawInput: string,
  options: NumericClassifyOptions = {},
): NumericDraft {
  const raw = String(rawInput ?? '').trim();
  if (!raw) return { kind: 'empty', raw };

  if (options.explicit === 'formula') {
    return { kind: 'formula', raw, expression: raw.replace(/^=\s*/, '').trim(), explicit: true };
  }
  if (options.explicit === undefined && raw.startsWith('=')) {
    return { kind: 'formula', raw, expression: raw.replace(/^=\s*/, '').trim() };
  }
  if (options.explicit === 'adjustment') {
    const split = splitLeadingOperator(raw);
    if (split) {
      if (!split.rest || isNumericExpressionText(split.rest)) {
        return makeAdjustmentDraft(raw, split.operator, split.rest, true);
      }
      return { kind: 'formula', raw, expression: raw, explicit: true };
    }
    return { kind: 'formula', raw, expression: raw, explicit: true };
  }
  if (options.explicit === 'arithmetic') {
    if (isNumericExpressionText(raw)) return makeArithmeticDraft(raw, raw, true);
    return { kind: 'formula', raw, expression: raw, explicit: true };
  }

  const split = splitLeadingOperator(raw);
  if (split && split.operator !== '-') {
    if (options.directOperator === 'literal') {
      return { kind: 'literal', raw, text: raw };
    }
    if (!split.rest || isNumericExpressionText(split.rest)) {
      return makeAdjustmentDraft(raw, split.operator, split.rest, false);
    }
    return { kind: 'formula', raw, expression: normalizeNumericExpression(raw) };
  }

  if (isNumericExpressionText(raw)) {
    const normalized = normalizeNumericExpression(raw).trim();
    if (isPlainNumericLiteral(normalized)) {
      return { kind: 'literal', raw, text: normalized };
    }
    if (containsNumericOperation(normalized)) {
      return makeArithmeticDraft(raw, normalized, false);
    }
    // Malformed plain number (`1.2.3`) stays a literal for the host parser's
    // domain error message.
    return { kind: 'literal', raw, text: raw };
  }

  if (looksLikeFormulaText(raw)) {
    return { kind: 'formula', raw, expression: raw };
  }
  // Currency/grouping/comma text (`$500`, `1,5`) belongs to the host literal
  // parser; trailing punctuation stays literal so domain messages stay exact.
  return { kind: 'literal', raw, text: raw };
}

function defaultNumericParse(raw: string): NumericEvaluation {
  const text = normalizeNumericExpression(String(raw ?? '')).trim();
  if (!text) return { ok: false, code: 'invalid-expression', message: 'Enter a number.' };
  if (!PLAIN_NUMBER.test(text)) {
    return { ok: false, code: 'invalid-expression', message: 'Enter a valid number.' };
  }
  const value = Number(text);
  if (!Number.isFinite(value)) {
    return { ok: false, code: 'invalid-expression', message: 'Enter a valid number.' };
  }
  return { ok: true, value };
}

function defaultFormatNumeric(value: number): string {
  if (!Number.isFinite(value)) return String(value);
  const rounded = Math.round(value * 1e8) / 1e8;
  return String(Object.is(rounded, -0) ? 0 : rounded);
}

const KNOWN_ERROR_CODES = new Set<NumericErrorCode>([
  'invalid-expression',
  'incomplete-expression',
  'division-by-zero',
  'non-finite',
  'missing-snapshot',
  'out-of-range',
  'host-rejected',
]);

function normalizeHostError(error: NumericEvaluationFailure, fallbackMessage: string): NumericError {
  const code = error.code && KNOWN_ERROR_CODES.has(error.code as NumericErrorCode)
    ? (error.code as NumericErrorCode)
    : 'host-rejected';
  const message = error.message?.trim() || fallbackMessage;
  return { code, message };
}

function normalizeZero(value: number): number {
  return value === 0 ? 0 : value;
}

function serializeComputed(adapter: NumericAdapter, value: number): string {
  return adapter.serialize ? adapter.serialize(value) : defaultFormatNumeric(value);
}

function syntaxIssue(expression: string): { status: 'incomplete' | 'invalid'; error: NumericError } | null {
  const compact = expression.replace(/\s+/g, '');
  if (!compact) {
    return {
      status: 'incomplete',
      error: { code: 'incomplete-expression', message: 'Enter a number or calculation.' },
    };
  }
  let depth = 0;
  for (const char of compact) {
    if (char === '(') depth++;
    else if (char === ')') {
      depth--;
      if (depth < 0) {
        return {
          status: 'invalid',
          error: { code: 'invalid-expression', message: 'Check the parentheses.' },
        };
      }
    }
  }
  if (depth > 0) {
    return {
      status: 'incomplete',
      error: { code: 'incomplete-expression', message: 'Close the parenthesis.' },
    };
  }
  if (/[+\-*/]$/.test(compact)) {
    return {
      status: 'incomplete',
      error: { code: 'incomplete-expression', message: 'Finish the calculation.' },
    };
  }
  if (/^[*/]/.test(compact)) {
    return {
      status: 'invalid',
      error: { code: 'invalid-expression', message: 'Enter a valid calculation.' },
    };
  }
  return null;
}

function incompleteOperatorMessage(operator: NumericOperator): string {
  if (operator === '*') return 'Type a number to multiply by.';
  if (operator === '/') return 'Type a number to divide by.';
  if (operator === '-') return 'Type an amount to subtract.';
  return 'Type an amount to add.';
}

function applyOperator(base: number, operator: NumericOperator, operand: number): number | null {
  const next = operator === '+'
    ? base + operand
    : operator === '-'
      ? base - operand
      : operator === '*'
        ? base * operand
        : base / operand;
  return Number.isFinite(next) ? next : null;
}

interface InternalPlan {
  target: NumericTargetPlan;
  draft: NumericDraft;
}

function planDraftForTarget(
  adapter: NumericAdapter,
  draft: NumericDraft,
  target: NumericTarget,
  raw: string,
): InternalPlan {
  const base: NumericTargetPlan = {
    key: target.key,
    snapshot: target.snapshot,
    raw,
    kind: draft.kind,
    status: 'empty',
    computed: false,
  };

  if (draft.kind === 'empty') {
    return { draft, target: base };
  }

  if (draft.kind === 'formula') {
    return {
      draft,
      target: { ...base, status: 'formula' },
    };
  }

  if (draft.kind === 'literal') {
    const parsed = adapter.parseLiteral
      ? adapter.parseLiteral(draft.raw)
      : defaultNumericParse(draft.raw);
    if (!parsed.ok) {
      return {
        draft,
        target: {
          ...base,
          status: 'invalid',
          error: normalizeHostError(parsed, 'Enter a valid number.'),
        },
      };
    }
    if (!Number.isFinite(parsed.value)) {
      return {
        draft,
        target: {
          ...base,
          status: 'invalid',
          error: { code: 'non-finite', message: 'Enter a finite number.' },
        },
      };
    }
    const value = normalizeZero(parsed.value);
    return {
      draft,
      target: {
        ...base,
        status: 'valid',
        value,
        text: draft.raw,
        display: adapter.format(value),
      },
    };
  }

  if (draft.kind === 'arithmetic') {
    const expression = normalizeNumericExpression(draft.expression).trim();
    const substituted = substituteNumericSnapshotTokens(expression, target.snapshot);
    if (!substituted.ok) {
      return {
        draft,
        target: { ...base, status: 'invalid', error: substituted.error, usesSnapshot: draft.usesSnapshot },
      };
    }
    const issue = syntaxIssue(substituted.expression);
    if (issue) {
      return {
        draft,
        target: {
          ...base,
          status: issue.status,
          error: issue.error,
          usesSnapshot: draft.usesSnapshot,
        },
      };
    }
    const evaluated = adapter.evaluate(substituted.expression);
    if (!evaluated.ok) {
      return {
        draft,
        target: {
          ...base,
          status: 'invalid',
          error: normalizeHostError(evaluated, 'Enter a valid calculation.'),
          usesSnapshot: draft.usesSnapshot,
        },
      };
    }
    let value = evaluated.value;
    if (!Number.isFinite(value)) {
      return {
        draft,
        target: {
          ...base,
          status: 'invalid',
          error: { code: 'non-finite', message: 'Result is too large.' },
          usesSnapshot: draft.usesSnapshot,
        },
      };
    }
    if (adapter.constrain) {
      const constrained = adapter.constrain(value, { kind: 'arithmetic', targetKey: target.key });
      if (!constrained.ok) {
        return {
          draft,
          target: {
            ...base,
            status: 'invalid',
            error: normalizeHostError(constrained, 'Enter a valid result.'),
            usesSnapshot: draft.usesSnapshot,
          },
        };
      }
      value = constrained.value;
      if (!Number.isFinite(value)) {
        return {
          draft,
          target: {
            ...base,
            status: 'invalid',
            error: { code: 'non-finite', message: 'Result is too large.' },
            usesSnapshot: draft.usesSnapshot,
          },
        };
      }
    }
    value = normalizeZero(value);
    const display = adapter.format(value);
    const equation: NumericEquation = {
      left: expression,
      right: '',
      result: display,
      text: `${expression} → ${display}`,
    };
    const snapshotKnown = typeof target.snapshot === 'number' && Number.isFinite(target.snapshot);
    const detail = draft.usesSnapshot && snapshotKnown
      ? `This cell = ${adapter.format(target.snapshot as number)}`
      : undefined;
    return {
      draft,
      target: {
        ...base,
        status: 'valid',
        computed: true,
        value,
        text: serializeComputed(adapter, value),
        display,
        equation,
        ...(detail ? { detail } : {}),
        usesSnapshot: draft.usesSnapshot,
      },
    };
  }

  // Adjustment: each target starts from its own captured effective value.
  const operator = draft.operator;
  const operandText = normalizeNumericExpression(draft.operand).trim();
  if (!operandText) {
    return {
      draft,
      target: {
        ...base,
        status: 'incomplete',
        operator,
        error: { code: 'incomplete-expression', message: incompleteOperatorMessage(operator) },
        usesSnapshot: draft.usesSnapshot,
      },
    };
  }
  const operandSub = substituteNumericSnapshotTokens(operandText, target.snapshot);
  if (!operandSub.ok) {
    return {
      draft,
      target: { ...base, status: 'invalid', operator, error: operandSub.error, usesSnapshot: draft.usesSnapshot },
    };
  }
  const issue = syntaxIssue(operandSub.expression);
  if (issue) {
    return {
      draft,
      target: {
        ...base,
        status: issue.status,
        operator,
        error: issue.error,
        usesSnapshot: draft.usesSnapshot,
      },
    };
  }
  const baseKnown = typeof target.snapshot === 'number' && Number.isFinite(target.snapshot);
  if (!baseKnown) {
    return {
      draft,
      target: {
        ...base,
        status: 'invalid',
        operator,
        error: { code: 'missing-snapshot', message: 'No current value is available for this adjustment.' },
        usesSnapshot: draft.usesSnapshot,
      },
    };
  }
  const operandEval = adapter.evaluate(operandSub.expression);
  if (!operandEval.ok) {
    return {
      draft,
      target: {
        ...base,
        status: 'invalid',
        operator,
        error: normalizeHostError(operandEval, 'Enter a valid adjustment.'),
        usesSnapshot: draft.usesSnapshot,
      },
    };
  }
  if (!Number.isFinite(operandEval.value)) {
    return {
      draft,
      target: {
        ...base,
        status: 'invalid',
        operator,
        error: { code: 'non-finite', message: 'Enter a finite number.' },
        usesSnapshot: draft.usesSnapshot,
      },
    };
  }
  if (operator === '/' && operandEval.value === 0) {
    return {
      draft,
      target: {
        ...base,
        status: 'invalid',
        operator,
        error: { code: 'division-by-zero', message: 'Cannot divide by zero.' },
        usesSnapshot: draft.usesSnapshot,
      },
    };
  }
  const rawNext = applyOperator(target.snapshot as number, operator, operandEval.value);
  if (rawNext === null) {
    return {
      draft,
      target: {
        ...base,
        status: 'invalid',
        operator,
        error: { code: 'non-finite', message: 'Result is too large.' },
        usesSnapshot: draft.usesSnapshot,
      },
    };
  }
  let value = rawNext;
  if (adapter.constrain) {
    const constrained = adapter.constrain(value, {
      kind: 'adjustment',
      operator,
      targetKey: target.key,
    });
    if (!constrained.ok) {
      return {
        draft,
        target: {
          ...base,
          status: 'invalid',
          operator,
          error: normalizeHostError(constrained, 'Enter a valid result.'),
          usesSnapshot: draft.usesSnapshot,
        },
      };
    }
    value = constrained.value;
    if (!Number.isFinite(value)) {
      return {
        draft,
        target: {
          ...base,
          status: 'invalid',
          operator,
          error: { code: 'non-finite', message: 'Result is too large.' },
          usesSnapshot: draft.usesSnapshot,
        },
      };
    }
  }
  value = normalizeZero(value);
  const display = adapter.format(value);
  const baseDisplay = target.baseLabel ?? adapter.format(target.snapshot as number);
  const right = `${formatNumericOperator(operator)} ${operandText}`;
  const equation: NumericEquation = {
    left: baseDisplay,
    operator,
    right,
    result: display,
    text: `${baseDisplay} ${right} → ${display}`,
  };
  const detail = draft.usesSnapshot ? `This cell = ${adapter.format(target.snapshot as number)}` : undefined;
  return {
    draft,
    target: {
      ...base,
      status: 'valid',
      computed: true,
      value,
      text: serializeComputed(adapter, value),
      display,
      equation,
      ...(detail ? { detail } : {}),
      operator,
      usesSnapshot: draft.usesSnapshot,
    },
  };
}

function emptyPlan(draft: NumericDraft, raw: string, status: NumericTargetStatus): NumericPlan {
  return {
    ok: false,
    status,
    kind: draft.kind,
    raw,
    ...(draft.kind === 'formula' || draft.kind === 'arithmetic' ? { expression: draft.expression } : {}),
    targets: [],
    updates: {},
    texts: {},
  };
}

/**
 * The ONE pure proposal path for typing/preview and per-target operations.
 * Each target resolves against its own captured snapshot; `ok` is true only
 * when at least one target is valid and every target is valid (all-or-nothing
 * batch semantics). Literal targets keep their raw text for the host parser;
 * computed targets serialize to plain numeric storage text (never tokens or
 * markers).
 */
export function planNumericEntry(
  adapter: NumericAdapter,
  rawInput: string,
  targets: readonly NumericTarget[],
  options: NumericClassifyOptions = {},
): NumericPlan {
  const raw = String(rawInput ?? '').trim();
  const directOperator = options.directOperator ?? adapter.directOperator ?? 'adjustment';
  const draft = classifyNumericDraft(raw, { ...options, directOperator });
  if (draft.kind === 'empty') return emptyPlan(draft, raw, 'empty');
  if (draft.kind === 'formula') {
    const plan = emptyPlan(draft, raw, 'formula');
    plan.targets = targets.map(target => ({
      key: target.key,
      snapshot: target.snapshot,
      raw,
      kind: 'formula',
      status: 'formula',
      computed: false,
    }));
    return plan;
  }
  if (targets.length === 0) return emptyPlan(draft, raw, 'empty');

  const planned = targets.map(target => planDraftForTarget(adapter, draft, target, draft.raw));
  const targetPlans = planned.map(item => item.target);
  const invalid = targetPlans.find(item => item.status === 'invalid');
  const incomplete = targetPlans.find(item => item.status === 'incomplete');
  const validAll = targetPlans.every(item => item.status === 'valid');
  const first = targetPlans[0];
  const status: NumericTargetStatus = invalid
    ? 'invalid'
    : incomplete
      ? 'incomplete'
      : validAll
        ? 'valid'
        : 'empty';
  const updates: Record<string, number> = {};
  const texts: Record<string, string> = {};
  if (validAll) {
    for (const item of targetPlans) {
      if (item.value === undefined || item.text === undefined) continue;
      updates[item.key] = item.value;
      texts[item.key] = item.text;
    }
  }
  const failing = invalid ?? incomplete;
  const plan: NumericPlan = {
    ok: validAll,
    status,
    kind: draft.kind,
    raw,
    ...(draft.kind === 'arithmetic' || draft.kind === 'adjustment' ? { expression: draft.kind === 'arithmetic' ? draft.expression : draft.operand } : {}),
    targets: targetPlans,
    updates,
    texts,
    ...(first?.display ? { display: first.display } : {}),
    ...(first?.detail ? { detail: first.detail } : {}),
    ...(first?.equation ? { equation: first.equation } : {}),
    ...(first?.operator ? { operator: first.operator } : {}),
    ...(failing?.error ? { error: failing.error } : {}),
  };
  return plan;
}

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
export function planNumericPaste(
  adapter: NumericAdapter,
  cells: readonly NumericPasteCell[],
  options: NumericPasteOptions = {},
): NumericPastePlan {
  const allowClear = options.allowClear ?? true;
  let errors = 0;
  let firstError: NumericError | undefined;
  const cellPlans: NumericPasteCellPlan[] = [];
  const updates: Record<string, number> = {};
  const texts: Record<string, string> = {};

  for (const cell of cells) {
    const raw = String(cell.raw ?? '').trim();
    if (!raw) {
      if (allowClear) {
        cellPlans.push({ key: cell.key, raw, blank: true, status: 'empty', text: '' });
        texts[cell.key] = '';
      } else {
        const error: NumericError = {
          code: 'incomplete-expression',
          message: 'Enter a number — use 0 for zero.',
        };
        errors++;
        if (!firstError) firstError = error;
        cellPlans.push({ key: cell.key, raw, blank: true, status: 'invalid', error });
      }
      continue;
    }
    const plan = planNumericEntry(
      adapter,
      raw,
      [{ key: cell.key, snapshot: cell.snapshot, ...(cell.baseLabel !== undefined ? { baseLabel: cell.baseLabel } : {}) }],
      options,
    );
    const target = plan.targets[0];
    if (!plan.ok || !target || target.status !== 'valid') {
      const error: NumericError = plan.error
        ?? target?.error
        ?? (plan.status === 'formula'
          ? { code: 'invalid-expression', message: 'Formulas are not available in a plain numeric grid.' }
          : { code: 'invalid-expression', message: target?.status === 'incomplete' ? 'Finish the calculation.' : 'Enter a valid number.' });
      errors++;
      if (!firstError) firstError = error;
      cellPlans.push({
        key: cell.key,
        raw,
        blank: false,
        status: plan.status === 'formula' ? 'formula' : plan.status === 'incomplete' ? 'incomplete' : 'invalid',
        error,
        ...(target?.operator ? { operator: target.operator } : {}),
      });
      continue;
    }
    const nextCell: NumericPasteCellPlan = {
      key: cell.key,
      raw,
      blank: false,
      status: 'valid',
      ...(target.value !== undefined ? { value: target.value } : {}),
      ...(target.text !== undefined ? { text: target.text } : {}),
      ...(target.display !== undefined ? { display: target.display } : {}),
      ...(target.equation ? { equation: target.equation } : {}),
    };
    cellPlans.push(nextCell);
    if (target.value !== undefined) updates[cell.key] = target.value;
    if (target.text !== undefined) texts[cell.key] = target.text;
  }

  const ok = errors === 0;
  return {
    ok,
    cells: cellPlans,
    errors,
    updates: ok ? updates : {},
    texts: ok ? texts : {},
    ...(firstError ? { firstError } : {}),
  };
}

/** Build a minimal numeric adapter; hosts override evaluate/parseLiteral/
 *  format/constrain with their domain rules (units, rounding, money). */
export function createNumericAdapter(options: NumericAdapterOptions = {}): NumericAdapter {
  const adapter: NumericAdapter = {
    evaluate: options.evaluate ?? (expression => {
      const value = Number(normalizeNumericExpression(expression));
      return Number.isFinite(value)
        ? { ok: true, value }
        : { ok: false, code: 'invalid-expression', message: 'Enter a valid calculation.' };
    }),
    format: options.format ?? defaultFormatNumeric,
  };
  if (options.parseLiteral) adapter.parseLiteral = options.parseLiteral;
  if (options.constrain) adapter.constrain = options.constrain;
  if (options.directOperator) adapter.directOperator = options.directOperator;
  if (options.serialize) adapter.serialize = options.serialize;
  return adapter;
}
