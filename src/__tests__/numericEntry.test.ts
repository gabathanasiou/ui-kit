import { describe, expect, it } from 'vitest';
import {
  classifyNumericDraft,
  createNumericAdapter,
  planNumericEntry,
  planNumericPaste,
  substituteNumericSnapshotTokens,
  type NumericAdapter,
  type NumericEvaluation,
} from '../glide/numericEntry';

/** Tiny recursive-descent host evaluator for the pure tests (the kit itself
 *  never evaluates expressions — hosts inject their safe evaluator). */
function evalPlain(expression: string): NumericEvaluation {
  const tokens = expression.match(/\d+(?:\.\d+)?|\.\d+|[()+\-*/]|\S/g) ?? [];
  let pos = 0;
  const peek = () => tokens[pos];
  const eat = (value: string) => {
    if (peek() !== value) throw new Error('unexpected');
    pos++;
  };
  const number = (): number => {
    const tok = tokens[pos];
    if (!tok || !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(tok)) throw new Error('bad-number');
    pos++;
    return Number(tok);
  };
  const primary = (): number => {
    if (peek() === '(') {
      eat('(');
      const value = exprLevel();
      eat(')');
      return value;
    }
    return number();
  };
  const unary = (): number => {
    if (peek() === '+') { pos++; return unary(); }
    if (peek() === '-') { pos++; return -unary(); }
    return primary();
  };
  const term = (): number => {
    let left = unary();
    while (peek() === '*' || peek() === '/') {
      const op = tokens[pos++];
      const right = unary();
      left = op === '*' ? left * right : left / right;
    }
    return left;
  };
  const exprLevel = (): number => {
    let left = term();
    while (peek() === '+' || peek() === '-') {
      const op = tokens[pos++];
      const right = term();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  };
  try {
    const value = exprLevel();
    if (pos !== tokens.length || !Number.isFinite(value)) {
      return { ok: false, code: 'invalid-expression', message: 'Enter a valid calculation.' };
    }
    return { ok: true, value };
  } catch {
    return { ok: false, code: 'invalid-expression', message: 'Enter a valid calculation.' };
  }
}

const adapter: NumericAdapter = createNumericAdapter({
  evaluate: expression => {
    const value = evalPlain(expression);
    return value;
  },
  format: value => String(Math.round(value * 1e8) / 1e8),
});

describe('numericEntry classification (RM-476)', () => {
  it('classifies literal, direct arithmetic, adjustment and formula drafts explicitly', () => {
    expect(classifyNumericDraft('')).toEqual({ kind: 'empty', raw: '' });
    expect(classifyNumericDraft('-5')).toMatchObject({ kind: 'literal', text: '-5' });
    expect(classifyNumericDraft('0')).toMatchObject({ kind: 'literal', text: '0' });
    expect(classifyNumericDraft('500/2+500')).toMatchObject({
      kind: 'arithmetic', expression: '500/2+500', usesSnapshot: false,
    });
    expect(classifyNumericDraft('(2+3)*4.5')).toMatchObject({ kind: 'arithmetic' });
    expect(classifyNumericDraft('*2')).toMatchObject({
      kind: 'adjustment', operator: '*', operand: '2',
    });
    expect(classifyNumericDraft('/2')).toMatchObject({ kind: 'adjustment', operator: '/', operand: '2' });
    expect(classifyNumericDraft('+10')).toMatchObject({ kind: 'adjustment', operator: '+', operand: '10' });
    // A leading minus alone is NOT proof of relative intent: -5 is a literal.
    expect(classifyNumericDraft('-5').kind).toBe('literal');
    expect(classifyNumericDraft('-5', { explicit: 'adjustment' })).toMatchObject({
      kind: 'adjustment', operator: '-', operand: '5', explicit: true,
    });
    // Live references and identifiers route to the host formula path.
    expect(classifyNumericDraft('SHOOT_DAYS * 2')).toMatchObject({ kind: 'formula' });
    expect(classifyNumericDraft('SHOOT_DAYS * 2', { explicit: 'formula' })).toMatchObject({
      kind: 'formula', expression: 'SHOOT_DAYS * 2',
    });
    expect(classifyNumericDraft('=500/2+500')).toMatchObject({ kind: 'formula', expression: '500/2+500' });
    expect(classifyNumericDraft('@line.Qty + 1')).toMatchObject({ kind: 'formula' });
    expect(classifyNumericDraft('+@line.Rate')).toMatchObject({ kind: 'formula' });
    expect(classifyNumericDraft('CELL/2+5')).toMatchObject({
      kind: 'arithmetic', usesSnapshot: true,
    });
    expect(classifyNumericDraft('ME/2+5')).toMatchObject({ kind: 'arithmetic', usesSnapshot: true });
    expect(classifyNumericDraft('CELL/2+5', { explicit: 'arithmetic' })).toMatchObject({
      kind: 'arithmetic', usesSnapshot: true, explicit: true,
    });
    expect(classifyNumericDraft('ROUND(CELL * 1.1)', { explicit: 'arithmetic' })).toMatchObject({ kind: 'formula' });
    // Host literal shorthand mode (Budget X's *2 / /2) opts out of direct adjustments.
    expect(classifyNumericDraft('*2', { directOperator: 'literal' })).toMatchObject({ kind: 'literal' });
    expect(classifyNumericDraft('/2', { directOperator: 'literal' })).toMatchObject({ kind: 'literal' });
    expect(classifyNumericDraft('-5', { directOperator: 'literal' })).toMatchObject({ kind: 'literal' });
    // Malformed number-ish text stays literal for the host's domain message.
    expect(classifyNumericDraft('1.2.3')).toMatchObject({ kind: 'literal' });
    expect(classifyNumericDraft('1,5')).toMatchObject({ kind: 'literal' });
    expect(classifyNumericDraft('$500')).toMatchObject({ kind: 'literal' });
    expect(classifyNumericDraft('1/0')).toMatchObject({ kind: 'arithmetic' });
    expect(classifyNumericDraft('CELL')).toMatchObject({ kind: 'arithmetic', usesSnapshot: true });
  });

  it('substitutes CELL/ME with the captured snapshot and rejects unknowns', () => {
    expect(substituteNumericSnapshotTokens('CELL/2+5', 10)).toEqual({
      ok: true, expression: '(10)/2+5',
    });
    expect(substituteNumericSnapshotTokens('me + CELL', 0)).toEqual({
      ok: true, expression: '(0) + (0)',
    });
    expect(substituteNumericSnapshotTokens('CELL/2', 0)).toEqual({
      ok: true, expression: '(0)/2',
    });
    expect(substituteNumericSnapshotTokens('CELL/2', null)).toMatchObject({
      ok: false, error: { code: 'missing-snapshot' },
    });
    expect(substituteNumericSnapshotTokens('CELL/2', undefined)).toMatchObject({
      ok: false, error: { code: 'missing-snapshot' },
    });
    // Full precision is preserved for 7+ decimal snapshots (no 6-dp rounding)
    // and exponent forms expand to plain decimals the host evaluator can read.
    expect(substituteNumericSnapshotTokens('CELL*2', 1.23456789)).toEqual({
      ok: true, expression: '(1.23456789)*2',
    });
    expect(substituteNumericSnapshotTokens('ME', 0.0000001)).toEqual({
      ok: true, expression: '(0.0000001)',
    });
  });
});

describe('numericEntry proposals (RM-476)', () => {
  const target = (snapshot: number | null | undefined, key = 'cell') => [{ key, snapshot }];

  it('resolves direct arithmetic with precedence and parentheses to plain storage text', () => {
    const plan = planNumericEntry(adapter, '500/2+500', target(10));
    expect(plan.ok).toBe(true);
    expect(plan.kind).toBe('arithmetic');
    expect(plan.targets[0]).toMatchObject({
      status: 'valid', computed: true, value: 750, text: '750',
      display: '750', equation: { left: '500/2+500', right: '', result: '750' },
    });
    const parens = planNumericEntry(adapter, '(2+3)*4.5', target(0));
    expect(parens.targets[0]).toMatchObject({ value: 22.5, text: '22.5' });
    const decimals = planNumericEntry(adapter, '1.5*2+0.25', target(0));
    expect(decimals.targets[0]).toMatchObject({ value: 3.25, text: '3.25' });
  });

  it('applies adjustments per target from each captured snapshot and one shared plan', () => {
    const plan = planNumericEntry(adapter, '*2', [
      { key: 'a', snapshot: 10 },
      { key: 'b', snapshot: 15 },
    ]);
    expect(plan.ok).toBe(true);
    expect(plan.updates).toEqual({ a: 20, b: 30 });
    expect(plan.texts).toEqual({ a: '20', b: '30' });
    expect(plan.targets[0].equation?.text).toBe('10 × 2 → 20');
    expect(plan.targets[1].equation?.text).toBe('15 × 2 → 30');
    expect(planNumericEntry(adapter, '/2', target(10)).updates).toEqual({ cell: 5 });
    expect(planNumericEntry(adapter, '+10', target(10)).updates).toEqual({ cell: 20 });
    expect(planNumericEntry(adapter, '-5', target(10), { explicit: 'adjustment' }).updates).toEqual({ cell: 5 });
    expect(planNumericEntry(adapter, 'CELL*2', [{ key: 'x', snapshot: 1.23456789 }]).updates).toEqual({
      x: 2.46913578,
    });
    // Direct `-5` is a literal, never an adjustment.
    const negative = planNumericEntry(adapter, '-5', target(10));
    expect(negative.kind).toBe('literal');
    expect(negative.targets[0]).toMatchObject({ computed: false, value: -5, text: '-5' });
  });

  it('resolves CELL/ME snapshots per target and never stores tokens', () => {
    const plan = planNumericEntry(adapter, 'CELL/2+5', [
      { key: 'a', snapshot: 20 },
      { key: 'b', snapshot: 40 },
    ]);
    expect(plan.ok).toBe(true);
    expect(plan.updates).toEqual({ a: 15, b: 25 });
    expect(plan.texts).toEqual({ a: '15', b: '25' });
    expect(JSON.stringify(plan.texts)).not.toMatch(/CELL|ME/);
    expect(plan.targets[0].detail).toBe('This cell = 20');
    const me = planNumericEntry(adapter, 'ME/2+5', target(10));
    expect(me.updates).toEqual({ cell: 10 });
    const missing = planNumericEntry(adapter, 'CELL/2+5', target(null));
    expect(missing.ok).toBe(false);
    expect(missing.targets[0]).toMatchObject({ status: 'invalid', error: { code: 'missing-snapshot' } });
    // Missing snapshot does not silently become zero.
    expect(planNumericEntry(adapter, '*2', target(null)).ok).toBe(false);
    // Valid zero snapshot is a real value.
    expect(planNumericEntry(adapter, '+5', target(0)).updates).toEqual({ cell: 5 });
    expect(planNumericEntry(adapter, 'CELL+1', target(0)).updates).toEqual({ cell: 1 });
  });

  it('routes live formulas away from evaluation (keeps formula dependency path)', () => {
    const plan = planNumericEntry(adapter, 'SHOOT_DAYS * 2', target(10));
    expect(plan.ok).toBe(false);
    expect(plan.status).toBe('formula');
    expect(plan.kind).toBe('formula');
    expect(plan.updates).toEqual({});
    expect(plan.texts).toEqual({});
    expect(plan.targets[0]).toMatchObject({ status: 'formula' });
  });

  it('rejects invalid input, incomplete expressions and division by zero', () => {
    const divZero = planNumericEntry(adapter, '1/0', target(5));
    expect(divZero.ok).toBe(false);
    expect(divZero.status).toBe('invalid');
    expect(divZero.error).toMatchObject({ code: 'invalid-expression' });
    const adjustmentZero = planNumericEntry(adapter, '/0', target(5));
    expect(adjustmentZero.ok).toBe(false);
    expect(adjustmentZero.error).toMatchObject({ code: 'division-by-zero' });
    const incomplete = planNumericEntry(adapter, '5+', target(5));
    expect(incomplete.status).toBe('incomplete');
    expect(incomplete.error).toMatchObject({ code: 'incomplete-expression' });
    const openParen = planNumericEntry(adapter, '(5+2', target(5));
    expect(openParen.status).toBe('incomplete');
    const operatorOnly = planNumericEntry(adapter, '*', target(5));
    expect(operatorOnly.status).toBe('incomplete');
    expect(operatorOnly.operator).toBe('*');
    expect(operatorOnly.error).toMatchObject({ code: 'incomplete-expression' });
    const invalidOperator = planNumericEntry(adapter, '5*/2', target(5));
    expect(invalidOperator.ok).toBe(false);
    // A host literal parser's own rejects stay literal (host owns wording).
    const literalReject = planNumericEntry(
      createNumericAdapter({
        evaluate: evalPlain,
        parseLiteral: () => ({ ok: false, code: 'host-rejected', message: 'Enter a plain multiplier — for example 1 or 1.5.' }),
      }),
      '1.2.3',
      target(2),
    );
    expect(literalReject.kind).toBe('literal');
    expect(literalReject.status).toBe('invalid');
    expect(literalReject.error?.message).toBe('Enter a plain multiplier — for example 1 or 1.5.');
  });

  it('host constrains, rounds, formats and serializes computed results (units stay host-owned)', () => {
    const money = createNumericAdapter({
      evaluate: evalPlain,
      format: value => `$${value.toFixed(2)}`,
      constrain: value => ({ ok: true, value: Math.round(Math.max(0, value) * 100) / 100 }),
      serialize: value => String(value),
      parseLiteral: raw => {
        const n = Number(raw.replace('$', ''));
        return Number.isFinite(n) ? { ok: true, value: n } : { ok: false, message: 'Bad amount.' };
      },
    });
    const plan = planNumericEntry(money, '10/3', [{ key: 'rate', snapshot: 100 }]);
    expect(plan.ok).toBe(true);
    expect(plan.targets[0]).toMatchObject({
      value: 3.33, text: '3.33', display: '$3.33',
    });
    const literal = planNumericEntry(money, '$500', [{ key: 'rate', snapshot: 100 }]);
    expect(literal.ok).toBe(true);
    expect(literal.targets[0]).toMatchObject({
      computed: false, value: 500, display: '$500.00', text: '$500',
    });
    const clamped = planNumericEntry(money, '0-20', [{ key: 'rate', snapshot: 100 }]);
    expect(clamped.targets[0]).toMatchObject({ value: 0, text: '0', display: '$0.00' });
    // Literals keep the host parser's own value (never re-constrained here).
    const negativeLiteral = planNumericEntry(money, '-20', [{ key: 'rate', snapshot: 100 }]);
    expect(negativeLiteral.targets[0]).toMatchObject({ computed: false, value: -20, text: '-20' });
    const rejected = createNumericAdapter({
      evaluate: evalPlain,
      constrain: value => value < 0
        ? { ok: false, code: 'out-of-range', message: 'Enter a non-negative multiplier.' }
        : { ok: true, value },
    });
    const bad = planNumericEntry(rejected, '1-3', [{ key: 'x', snapshot: 1 }]);
    expect(bad.ok).toBe(false);
    expect(bad.error).toEqual({ code: 'out-of-range', message: 'Enter a non-negative multiplier.' });
  });

  it('keeps direct-operator shorthand literal when the host opts out (Budget X)', () => {
    const xAdapter = createNumericAdapter({
      evaluate: evalPlain,
      directOperator: 'literal',
      parseLiteral: raw => {
        if (raw.startsWith('*')) {
          const n = Number(raw.slice(1));
          return Number.isFinite(n) ? { ok: true, value: n } : { ok: false, message: 'Bad multiplier.' };
        }
        const n = Number(raw);
        return Number.isFinite(n) ? { ok: true, value: n } : { ok: false, message: 'Bad multiplier.' };
      },
    });
    const plan = planNumericEntry(xAdapter, '*2', [{ key: 'x', snapshot: 3 }]);
    expect(plan.kind).toBe('literal');
    expect(plan.targets[0]).toMatchObject({ computed: false, value: 2, text: '*2' });
    // Explicit Math still adjusts the multiplier.
    const math = planNumericEntry(xAdapter, '*2', [{ key: 'x', snapshot: 3 }], { explicit: 'adjustment' });
    expect(math.kind).toBe('adjustment');
    expect(math.updates).toEqual({ x: 6 });
    expect(math.texts).toEqual({ x: '6' });
  });

  it('paste plans through the same proposal path, all-or-nothing, with per-cell snapshots', () => {
    const ok = planNumericPaste(adapter, [
      { key: 'a', raw: '500/2+500', snapshot: 1 },
      { key: 'b', raw: '*2', snapshot: 10 },
      { key: 'c', raw: 'CELL+1', snapshot: 0 },
      { key: 'd', raw: '   ', snapshot: 7 },
    ]);
    expect(ok.ok).toBe(true);
    expect(ok.errors).toBe(0);
    expect(ok.updates).toEqual({ a: 750, b: 20, c: 1 });
    expect(ok.texts).toEqual({ a: '750', b: '20', c: '1', d: '' });
    expect(ok.cells.map(cell => cell.status)).toEqual(['valid', 'valid', 'valid', 'empty']);

    const bad = planNumericPaste(adapter, [
      { key: 'a', raw: '10+5', snapshot: 1 },
      { key: 'b', raw: '1/0', snapshot: 1 },
      { key: 'c', raw: '*', snapshot: 1 },
    ]);
    expect(bad.ok).toBe(false);
    expect(bad.errors).toBe(2);
    expect(bad.updates).toEqual({});
    expect(bad.texts).toEqual({});
    expect(bad.firstError).toMatchObject({ code: 'invalid-expression' });
    expect(bad.cells[0]).toMatchObject({ status: 'valid', value: 15 });
    expect(bad.cells[1]).toMatchObject({ status: 'invalid', error: { code: 'invalid-expression' } });
    expect(bad.cells[2]).toMatchObject({ status: 'incomplete' });
    const noClear = planNumericPaste(adapter, [{ key: 'a', raw: '', snapshot: 0 }], { allowClear: false });
    expect(noClear.ok).toBe(false);
    expect(noClear.errors).toBe(1);
  });
});
