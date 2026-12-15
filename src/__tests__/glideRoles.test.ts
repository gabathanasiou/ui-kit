import { describe, it, expect } from 'vitest';
import { CompactSelection, type GridSelection } from '@glideapps/glide-data-grid';
import {
  DEFAULT_GLIDE_HOVER_MODE,
  glideRoleAllowsFill,
  glideRoleDescription,
  isGlideCellEditable,
  isGlideCellHovered,
  normalizeGlideHoverMode,
  resolveGlideCellRole,
  withGlideCellRole,
  withGlideHoverMode,
} from '../glide/roles';
import { remapGlideSelectionAfterRows } from '../glide/gridModel';
import { actionGlyphCell, staticCell, textCell } from '../glide/cells';
import {
  actionFieldCellText,
  clearActionFieldCell,
  isKitActionFieldCell,
  kitActionFieldCell,
  wrapActionFieldActivation,
} from '../glide/controlCells';
import { ACTION_LANE, CONTROL_LANE } from '../glide/controlGeometry';

function selectionWithCell(col: number, row: number, width = 1, height = 1): GridSelection {
  return {
    columns: CompactSelection.empty(),
    rows: CompactSelection.empty(),
    current: {
      cell: [col, row],
      range: { x: col, y: row, width, height },
      rangeStack: [],
    },
  } as unknown as GridSelection;
}

describe('semantic cell roles', () => {
  it('derives editable from the same rules the write paths use', () => {
    const cell = textCell('1200');
    expect(resolveGlideCellRole(cell, { columnEditable: true })).toBe('editable');
    expect(isGlideCellEditable(cell, { columnEditable: true })).toBe(true);
    // Column not writable / cell readonly / cell overlay off / grid locked.
    expect(resolveGlideCellRole(cell, { columnEditable: false })).toBe('read-only');
    expect(resolveGlideCellRole({ ...cell, readonly: true } as any, { columnEditable: true })).toBe('read-only');
    // allowOverlay is independent of editability (checkbox / type-to-edit cells).
    expect(resolveGlideCellRole({ ...cell, allowOverlay: false } as any, { columnEditable: true })).toBe('editable');
    expect(resolveGlideCellRole(cell, { columnEditable: true, gridReadOnly: true })).toBe('read-only');
    expect(staticCell('Total').glideRole).toBe('read-only');
  });

  it('keeps explicit calculated cells calculated and linked overrides editable', () => {
    const calculated = textCell('$1,200', { readonly: true, role: 'calculated' });
    expect(resolveGlideCellRole(calculated, { columnEditable: true })).toBe('calculated');
    // A linked value that allows an override is an editable cell.
    const linked = textCell('3');
    expect(resolveGlideCellRole(linked, { columnEditable: true })).toBe('editable');
    // Locked viewers get a muted read-only focus, not an editable cue.
    expect(resolveGlideCellRole(linked, { columnEditable: true, gridReadOnly: true })).toBe('read-only');
    // A calculated cell stays calculated (quiet surface) in a locked view too.
    expect(resolveGlideCellRole(calculated, { columnEditable: false, gridReadOnly: true })).toBe('calculated');
  });

  it('preserves structural/action roles regardless of editability', () => {
    const heading = textCell('1200  Producers', { readonly: true, role: 'structural' });
    expect(resolveGlideCellRole(heading, { columnEditable: true, gridReadOnly: true })).toBe('structural');
    expect(actionGlyphCell().glideRole).toBe('action');
    expect(resolveGlideCellRole({ glideRole: 'action' } as any, { columnEditable: true })).toBe('action');
    expect(glideRoleAllowsFill('editable')).toBe(true);
    expect(glideRoleAllowsFill('calculated')).toBe(false);
    expect(glideRoleAllowsFill('structural')).toBe(false);
    expect(glideRoleAllowsFill('action')).toBe(false);
    expect(glideRoleDescription('calculated')).toBe('Calculated value');
  });

  it('never lets a writable column bypass an explicit non-editable role (R1 #5)', () => {
    const writableCol = { columnEditable: true, gridReadOnly: false };
    // Explicit calculated / read-only in an editable column stay non-writable.
    const calculated = textCell('$1,200', { role: 'calculated' });
    const readOnly = textCell('Value', { role: 'read-only' });
    expect(resolveGlideCellRole(calculated, writableCol)).toBe('calculated');
    expect(resolveGlideCellRole(readOnly, writableCol)).toBe('read-only');
    expect(isGlideCellEditable(readOnly, writableCol)).toBe(false);
    // Explicit editable still defers to column + grid-readonly rules.
    const explicitEditable = textCell('x', { role: 'editable' });
    expect(resolveGlideCellRole(explicitEditable, writableCol)).toBe('editable');
    expect(resolveGlideCellRole(explicitEditable, { columnEditable: false })).toBe('read-only');
    expect(resolveGlideCellRole(explicitEditable, { columnEditable: true, gridReadOnly: true })).toBe('read-only');
    // A readonly flag still wins over an explicit editable stamp.
    expect(resolveGlideCellRole({ ...explicitEditable, readonly: true } as any, writableCol)).toBe('read-only');
  });

  it('stamps a role with the shared helper', () => {
    const stamped = withGlideCellRole({ kind: 'x' }, 'calculated');
    expect(stamped.glideRole).toBe('calculated');
  });
});

describe('hover policy', () => {
  it('defaults to cell and normalises unknown values to the default', () => {
    expect(DEFAULT_GLIDE_HOVER_MODE).toBe('cell');
    expect(normalizeGlideHoverMode(undefined)).toBe('cell');
    expect(normalizeGlideHoverMode('none')).toBe('none');
    expect(normalizeGlideHoverMode('row')).toBe('row');
    expect(normalizeGlideHoverMode('cell')).toBe('cell');
    expect(normalizeGlideHoverMode('bogus' as any)).toBe('cell');
  });

  it('targets row/cell and paints nothing when off', () => {
    expect(isGlideCellHovered('row', [2, 4], 0, 4)).toBe(true);
    expect(isGlideCellHovered('row', [2, 4], 2, 5)).toBe(false);
    expect(isGlideCellHovered('cell', [2, 4], 2, 4)).toBe(true);
    expect(isGlideCellHovered('cell', [2, 4], 1, 4)).toBe(false);
    expect(isGlideCellHovered(undefined, [2, 4], 2, 4)).toBe(true);
    expect(isGlideCellHovered(undefined, [2, 4], 2, 5)).toBe(false);
    expect(isGlideCellHovered('none', [2, 4], 2, 4)).toBe(false);
    expect(isGlideCellHovered('row', null, 2, 4)).toBe(false);
  });

  it('passes the policy through the canvas theme', () => {
    expect(withGlideHoverMode({ accentColor: '#000' }, 'none')).toEqual({ accentColor: '#000', glideHoverMode: 'none' });
  });
});

describe('kitActionFieldCell — in-cell action lane (roadmap 416)', () => {
  it('keeps the action out of clipboard data and defaults to the action lane', () => {
    const cell = kitActionFieldCell({
      value: 'Info row proof',
      action: { icon: 'info', label: 'Line details', onActivate: () => {} },
    });
    expect(isKitActionFieldCell(cell)).toBe(true);
    expect(cell.copyData).toBe('Info row proof');
    expect(cell.data.value).toBe('Info row proof');
    expect(cell.data.lane).toBe(ACTION_LANE);
    expect(cell.data.actionPlacement).toBe('trailing');
    expect((cell as any).glideActionLabel).toBe('Line details');
    expect(cell.allowOverlay).toBe(true);
    expect(cell.readonly).toBe(false);
    expect(actionFieldCellText(cell)).toBe('Info row proof');
  });

  it('supports structural spans and readonly/locked cells without an editor', () => {
    const heading = kitActionFieldCell({
      value: '1000  Above the Line',
      readonly: true,
      role: 'structural',
      span: [1, 6],
      action: { icon: 'info', label: 'Edit category', onActivate: () => {} },
    });
    expect(heading.glideRole).toBe('structural');
    expect(heading.span).toEqual([1, 6]);
    expect(heading.allowOverlay).toBe(false);
    // Structural heading spans anchor the lane next to the label by default.
    expect(heading.data.actionPlacement).toBe('after-text');
    expect(resolveGlideCellRole(heading, { columnEditable: true })).toBe('structural');
    // Locked editable line: explicit none → readonly rules give read-only.
    const lockedLine = kitActionFieldCell({ value: 'Line', readonly: true, action: { icon: 'info', label: 'Line details' } });
    expect(resolveGlideCellRole(lockedLine, { columnEditable: true })).toBe('read-only');
  });

  it('clears value/display/copy on Delete while keeping the action payload + placement', () => {
    const cell = kitActionFieldCell({
      value: 'Line description',
      readonly: false,
      action: { icon: 'info', label: 'Line details', onActivate: () => {} },
    });
    const cleared = clearActionFieldCell(cell);
    expect(cleared.data.value).toBe('');
    expect(cleared.data.displayValue).toBe('');
    expect(cleared.copyData).toBe('');
    expect(cleared.data.action?.label).toBe('Line details');
    expect(cleared.data.actionPlacement).toBe('trailing');
    expect(actionFieldCellText(cleared)).toBe('');
    // Original untouched.
    expect(cell.data.value).toBe('Line description');
  });

  it('wraps activation so the host selects the cell before the action runs', () => {
    const calls: string[] = [];
    const cell = kitActionFieldCell({
      value: 'Description',
      action: { icon: 'info', label: 'Line details', onActivate: () => calls.push('action') },
    });
    const wrapped = wrapActionFieldActivation(cell, () => calls.push('select'));
    wrapped.data.action?.onActivate?.();
    expect(calls).toEqual(['select', 'action']);
    // The original payload is untouched.
    expect(cell.data.action?.onActivate).toBeDefined();
  });

  it('uses the shared lane hit-test geometry', () => {
    expect(ACTION_LANE).toBe(CONTROL_LANE);
  });
});

describe('remapGlideSelectionAfterRows', () => {
  const prev = ['cat:1', 'acc:1', 'line:1', 'line:2', 'line:3'];

  it('follows the selected row key when rows reorder', () => {
    const next = ['cat:1', 'acc:1', 'line:2', 'line:3'];
    const out = remapGlideSelectionAfterRows(selectionWithCell(4, 3), prev, next);
    expect(out?.current?.cell).toEqual([4, 2]);
    expect(out?.current?.range).toEqual({ x: 4, y: 2, width: 1, height: 1 });
  });

  it('after collapse lands on the nearest preceding surviving row (parent heading)', () => {
    const next = ['cat:1', 'acc:1'];
    const out = remapGlideSelectionAfterRows(selectionWithCell(4, 4), prev, next);
    expect(out?.current?.cell).toEqual([4, 1]);
  });

  it('collapses a stale multi-row range to one cell instead of targeting hidden rows', () => {
    const next = ['cat:1', 'acc:1', 'line:3'];
    const out = remapGlideSelectionAfterRows(selectionWithCell(2, 2, 2, 2), prev, next);
    // line:1 vanished (row 2) -> nearest preceding surviving row is acc:1 (row 1).
    expect(out?.current?.range).toEqual({ x: 2, y: 1, width: 1, height: 1 });
  });

  it('returns null when the same single cell is still valid', () => {
    expect(remapGlideSelectionAfterRows(selectionWithCell(4, 2), prev, prev)).toBeNull();
  });

  it('clears current when there are no rows left', () => {
    const out = remapGlideSelectionAfterRows(selectionWithCell(4, 2), prev, []);
    expect(out?.current).toBeUndefined();
  });
});
