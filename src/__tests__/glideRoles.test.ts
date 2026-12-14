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

  it('stamps a role with the shared helper', () => {
    const stamped = withGlideCellRole({ kind: 'x' }, 'calculated');
    expect(stamped.glideRole).toBe('calculated');
  });
});

describe('hover policy', () => {
  it('defaults to row and normalises unknown values to the default', () => {
    expect(DEFAULT_GLIDE_HOVER_MODE).toBe('row');
    expect(normalizeGlideHoverMode(undefined)).toBe('row');
    expect(normalizeGlideHoverMode('none')).toBe('none');
    expect(normalizeGlideHoverMode('cell')).toBe('cell');
    expect(normalizeGlideHoverMode('bogus' as any)).toBe('row');
  });

  it('targets row/cell and paints nothing when off', () => {
    expect(isGlideCellHovered('row', [2, 4], 0, 4)).toBe(true);
    expect(isGlideCellHovered('row', [2, 4], 2, 5)).toBe(false);
    expect(isGlideCellHovered('cell', [2, 4], 2, 4)).toBe(true);
    expect(isGlideCellHovered('cell', [2, 4], 1, 4)).toBe(false);
    expect(isGlideCellHovered('none', [2, 4], 2, 4)).toBe(false);
    expect(isGlideCellHovered('row', null, 2, 4)).toBe(false);
  });

  it('passes the policy through the canvas theme', () => {
    expect(withGlideHoverMode({ accentColor: '#000' }, 'none')).toEqual({ accentColor: '#000', glideHoverMode: 'none' });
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
