import { describe, expect, it } from 'vitest';
import { textCell } from '../glide/cells';
import { buildCopyText, buildCutPlan } from '../glide/cells';
import { isGlideCellSelectable, withGlideCellSelectable } from '../glide/roles';
import { kitActionFieldCell } from '../glide/controlCells';

describe('inert cell contract (RM-463)', () => {
  it('keeps selectable default true and opts out independently of role/readonly', () => {
    const normal = textCell('x');
    expect(isGlideCellSelectable(normal)).toBe(true);
    const inert = textCell('Locked', { selectable: false, role: 'read-only' });
    expect(isGlideCellSelectable(inert)).toBe(false);
    expect((inert as { selectable?: boolean }).selectable).toBe(false);
    expect(isGlideCellSelectable(withGlideCellSelectable({ data: 'y' }, false))).toBe(false);
    expect(isGlideCellSelectable(withGlideCellSelectable({ data: 'y' }, true))).toBe(true);
    const inertAction = kitActionFieldCell({
      value: 'Action', selectable: false,
      action: { icon: 'info', label: 'Info' },
    });
    expect(isGlideCellSelectable(inertAction)).toBe(false);
    // Codec-level cell shape: omission means selectable; explicit false sticks.
    expect((textCell('x') as { selectable?: boolean }).selectable).toBeUndefined();
  });

  it('keeps clipboard rectangles aligned with blank inert slots and never clears inert targets', () => {
    const rows = [
      { a: 'A1', b: 'B1', c: 'C1' },
      { a: 'A2', b: 'B2', c: 'C2' },
    ];
    const columns = [{ key: 'a' }, { key: 'b' }, { key: 'c' }];
    const range = { x: 0, y: 0, width: 3, height: 2 };
    // Column b, row 0 is inert; its slot stays blank without shifting a/c.
    const isSelectable = (row: number, col: number) => !(row === 0 && col === 1);
    expect(buildCopyText(rows, columns, range, isSelectable)).toBe('A1\t\tC1\nA2\tB2\tC2');
    const cut = buildCutPlan(rows, columns, range, isSelectable);
    expect(cut.text).toBe('A1\t\tC1\nA2\tB2\tC2');
    expect(cut.committers.map(c => `${c.row}:${c.colKey}`)).toEqual([
      '0:a', '0:c', '1:a', '1:b', '1:c',
    ]);
  });
});
