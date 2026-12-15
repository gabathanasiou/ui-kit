// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import {
  ACTION_LANE,
  KIT_GLYPH_ICONS,
  actionFieldCellText,
  clearActionFieldCell,
  isKitActionFieldCell,
  isKitGlyphCell,
  isActionFieldLaneHit,
  kitActionFieldCell,
  kitGlyphCell,
} from '../glide/controls';

/* Roadmap 330 — the lock/unlock glyph reuses the painted glyph + in-cell
   action lane (no fork patch). These tests pin the factory payload and the
   trailing-lane hit geometry hosts click-test against. */
describe('lock glyph + in-cell action lane', () => {
  it('publishes lock and unlock in the kit glyph icon set', () => {
    expect(KIT_GLYPH_ICONS).toContain('lock');
    expect(KIT_GLYPH_ICONS).toContain('unlock');
  });

  it('builds a painted lock glyph cell with its accessible label', () => {
    const onActivate = vi.fn();
    const cell = kitGlyphCell({ icon: 'lock', label: 'Unlock Board ID', tone: 'neutral', onActivate });
    expect(isKitGlyphCell(cell)).toBe(true);
    expect(cell.data.icon).toBe('lock');
    expect(cell.data.label).toBe('Unlock Board ID');
    expect(cell.copyData).toBe('Unlock Board ID');
    expect(cell.glideRole).toBe('action');
    cell.data.onActivate?.();
    expect(onActivate).toHaveBeenCalledTimes(1);
  });

  it('puts a lock toggle in the editable action-field lane: body edits, trailing lane toggles', () => {
    const onToggle = vi.fn();
    const cell = kitActionFieldCell({
      value: '12',
      align: 'center',
      action: { icon: 'unlock', label: 'Lock Board ID', tone: 'neutral', onActivate: onToggle },
    });
    expect(isKitActionFieldCell(cell)).toBe(true);
    expect(cell.data.action?.icon).toBe('unlock');
    expect(cell.copyData).toBe('12');
    expect(actionFieldCellText(cell)).toBe('12');
    // Column width 92: the 24px trailing lane owns x 68..92; text body x < 68 edits.
    const width = 92;
    expect(isActionFieldLaneHit(width - ACTION_LANE, width, ACTION_LANE, 'trailing', 0)).toBe(true);
    expect(isActionFieldLaneHit(width - 4, width, ACTION_LANE, 'trailing', 0)).toBe(true);
    expect(isActionFieldLaneHit(width - ACTION_LANE - 1, width, ACTION_LANE, 'trailing', 0)).toBe(false);
    expect(isActionFieldLaneHit(12, width, ACTION_LANE, 'trailing', 0)).toBe(false);
    // Backspace/Delete clears the text but keeps the lock action.
    const cleared = clearActionFieldCell(cell);
    expect(actionFieldCellText(cleared)).toBe('');
    expect(cleared.data.action?.label).toBe('Lock Board ID');
    expect(cleared.data.lane).toBe(ACTION_LANE);
  });

  it('supports the locked (lock) state glyph with a unique row label', () => {
    const cell = kitGlyphCell({ icon: 'lock', label: 'Unlock Board ID 12' });
    expect(cell.data.label).toBe('Unlock Board ID 12');
    const unlocked = kitGlyphCell({ icon: 'unlock', label: 'Lock Board ID 12' });
    expect(unlocked.data.icon).toBe('unlock');
  });
});
