import { describe, expect, it } from 'vitest';
import { canEditRecordItem, composeEditedMultiText, resolveRecordEdit } from '../recordEdit';

describe('record edit eligibility', () => {
  it('accepts only enabled real records (never create/action rows)', () => {
    expect(canEditRecordItem({})).toBe(true);
    expect(canEditRecordItem({ checkable: true })).toBe(true);
    expect(canEditRecordItem({ disabled: true })).toBe(false);
    expect(canEditRecordItem({ tone: 'create' })).toBe(false);
    expect(canEditRecordItem({ checkable: false })).toBe(false);
    expect(canEditRecordItem({ tone: 'create', checkable: false, disabled: true })).toBe(false);
  });

  it('filters malformed or throwing descriptors', () => {
    expect(resolveRecordEdit({ id: 'x' }, undefined)).toBeUndefined();
    expect(resolveRecordEdit({ id: 'x' }, () => undefined)).toBeUndefined();
    expect(resolveRecordEdit({ id: 'x' }, (() => ({ label: ' ', open: async () => 'saved' })) as never)).toBeUndefined();
    expect(resolveRecordEdit({ id: 'x' }, (() => ({ label: 'Edit', open: 'nope' })) as never)).toBeUndefined();
    expect(resolveRecordEdit({ id: 'x' }, () => { throw new Error('boom'); })).toBeUndefined();
  });

  it('returns a valid descriptor unchanged', () => {
    const action = { label: 'Edit shared fringe: Health', open: async () => 'saved' as const };
    expect(resolveRecordEdit({ id: 'x' }, () => action)).toBe(action);
  });
});

describe('edited multi text rebase', () => {
  it('keeps a live query after updated labels (trailing comma base)', () => {
    expect(composeEditedMultiText('Retirement, ', 'heal')).toBe('Retirement, heal');
    expect(composeEditedMultiText('Retirement, ', '')).toBe('Retirement, ');
  });

  it('handles an empty draft with a typed query', () => {
    expect(composeEditedMultiText('', 'Health')).toBe('Health');
    expect(composeEditedMultiText('', '  ')).toBe('');
  });

  it('handles the skipComma opening shape', () => {
    expect(composeEditedMultiText('Retirement', 'heal', true)).toBe('Retirement, heal');
  });
});
