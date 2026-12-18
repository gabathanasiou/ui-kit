import { describe, expect, it } from 'vitest';
import {
  ghostCanReset,
  ghostOriginLabel,
  ghostPresentation,
  ghostResetLabel,
  ghostValue,
  ghostValueFromLayer,
  type GhostValue,
} from '../glide/ghostValues';

describe('ghostValues (RM-471)', () => {
  it('builds real values with normalized overrides, explanations and reset defaults', () => {
    const relative = ghostValue({
      value: '07:30',
      origin: 'relative',
      rawOverride: '  -30m  ',
      explanation: '30m before Costume',
      sourceKey: 'costume',
    });
    expect(relative).toEqual({
      value: '07:30',
      origin: 'relative',
      rawOverride: '-30m',
      explanation: '30m before Costume',
      canReset: true,
      sourceKey: 'costume',
    });
    expect(ghostValue({ value: 12, origin: 'computed' })).toMatchObject({ value: 12, canReset: false });
    expect(ghostValue({ value: 0, origin: 'explicit', canReset: false })).toMatchObject({ value: 0, canReset: false });
    expect(ghostCanReset(relative)).toBe(true);
    expect(ghostResetLabel(relative)).toBe('Reset to calculated');
    expect(ghostResetLabel({ ...relative, resetLabel: 'Clear override' })).toBe('Clear override');
  });

  it('classifies resolved layers without re-deriving domain values', () => {
    const computed = ghostValueFromLayer({ value: '08:00', sourceKey: 'onSet' });
    expect(computed).toMatchObject({ value: '08:00', origin: 'computed', canReset: false });
    const inherited = ghostValueFromLayer({ value: 4, inherited: true });
    expect(inherited).toMatchObject({ origin: 'inherited', canReset: false });
    const explicit = ghostValueFromLayer({ value: '07:00', overridden: true, rawOverride: '7:00', explanation: 'Custom value' });
    expect(explicit).toMatchObject({ origin: 'explicit', canReset: true, rawOverride: '7:00' });
    const relative = ghostValueFromLayer({ value: '07:30', overridden: true, relative: true, rawOverride: '-30m' });
    expect(relative).toMatchObject({ origin: 'relative', canReset: true, rawOverride: '-30m' });
    // Explicit manual value that is NOT an override stays normal text without reset.
    const manual = ghostValueFromLayer({ value: 3, origin: 'explicit', overridden: false });
    expect(manual).toMatchObject({ origin: 'explicit', canReset: false });
    // Direct origin wins over flags.
    expect(ghostValueFromLayer({ value: 2, origin: 'computed', overridden: true, canReset: false }))
      .toMatchObject({ origin: 'computed', canReset: false });
  });

  it('maps Call Times-style computed/relative/explicit stages to distinct presentations', () => {
    // Fixture adapter: domain resolver output stays authoritative; the kit only
    // classifies each resolved stage into a ghost value.
    const resolved = {
      onSet: { time: '08:00', source: 'computed' as const },
      costume: { time: '07:30', source: 'computed' as const },
      makeup: { time: '07:00', source: 'override' as const, expr: '-1h' },
      arrival: { time: '06:15', source: 'override' as const, expr: '6:15am' },
    };
    const ghostOf = (stage: keyof typeof resolved) => {
      const item = resolved[stage];
      const expr = 'expr' in item ? item.expr : undefined;
      return ghostValueFromLayer({
        value: item.time,
        sourceKey: stage,
        overridden: item.source === 'override',
        relative: !!expr && /^[+-]/.test(expr),
        rawOverride: expr,
        explanation: item.source === 'computed' ? undefined : `${stage} override`,
      });
    };

    const onSet = ghostOf('onSet');
    expect(ghostPresentation(onSet)).toMatchObject({ tone: 'muted', showExpression: false });
    expect(ghostPresentation(onSet).sourceText).toBe('Computed');

    const costume = ghostOf('costume');
    expect(ghostPresentation(costume)).toMatchObject({ tone: 'muted', showExpression: false });

    const makeup = ghostOf('makeup');
    expect(makeup).toMatchObject({ origin: 'relative', value: '07:00', rawOverride: '-1h', canReset: true });
    const makeupView = ghostPresentation(makeup);
    expect(makeupView).toMatchObject({ tone: 'normal', showExpression: true });
    expect(makeupView.sourceText).toContain('makeup override');
    expect(makeupView.sourceText).toContain('expression: -1h');

    const arrival = ghostOf('arrival');
    expect(arrival).toMatchObject({ origin: 'explicit', value: '06:15', rawOverride: '6:15am', canReset: true });
    const arrivalView = ghostPresentation(arrival);
    expect(arrivalView).toMatchObject({ tone: 'normal', showExpression: false });
    expect(arrivalView.sourceText).toContain('override: 6:15am');

    // Clearing the override falls back to the computed chain layer.
    const cleared = ghostOf('onSet');
    expect(cleared).toMatchObject({ value: '08:00', origin: 'computed', canReset: false });
    expect(ghostPresentation(cleared).sourceText).not.toContain('override');
  });

  it('maps Budget quantity modes (formula, linked, pinned, manual) without removing formulas', () => {
    const layers = {
      formula: ghostValueFromLayer({ value: 12, origin: 'computed', explanation: 'Qty formula', rawOverride: 'SHOOT_DAYS * 2', canReset: false }),
      linked: ghostValueFromLayer({ value: 8, inherited: true, explanation: 'Following schedule' }),
      pinned: ghostValueFromLayer({ value: 5, overridden: true, rawOverride: '5', explanation: 'Pinned override (schedule 8)' }),
      manual: ghostValueFromLayer({ value: 3, origin: 'explicit', overridden: false }),
    };
    expect(ghostPresentation(layers.formula)).toMatchObject({ tone: 'muted', showExpression: false });
    expect(layers.formula.canReset).toBe(false);
    expect(ghostPresentation(layers.linked)).toMatchObject({ tone: 'muted', showExpression: false });
    expect(ghostPresentation(layers.pinned)).toMatchObject({ tone: 'normal', showExpression: false });
    expect(layers.pinned.canReset).toBe(true);
    expect(ghostPresentation(layers.manual)).toMatchObject({ tone: 'normal', showExpression: false });
    expect(layers.manual.canReset).toBe(false);
    // Source text is non-empty for every origin so focus/hover always exposes it.
    for (const layer of Object.values(layers)) {
      expect(ghostPresentation(layer).sourceText.trim().length).toBeGreaterThan(0);
    }
    expect(ghostOriginLabel('inherited')).toBe('Inherited');
  });

  it('keeps zero and empty-looking values as real values', () => {
    const zero = ghostValue({ value: 0, origin: 'computed', explanation: 'Calculated zero' });
    expect(zero.value).toBe(0);
    expect(ghostPresentation(zero)).toMatchObject({ tone: 'muted' });
    const emptyString = ghostValue({ value: '', origin: 'default' });
    expect(emptyString.value).toBe('');
    expect(ghostPresentation(emptyString)).toMatchObject({ tone: 'muted', sourceText: 'Default' });
  });
});
