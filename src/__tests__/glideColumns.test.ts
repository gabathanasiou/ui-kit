import { describe, it, expect } from 'vitest';
import {
  ALL_COLUMNS_PRESET_ID,
  defaultGlideColumnLayout,
  moveGlideColumn,
  reorderGlideColumn,
  glideColumnZones,
  glideColumnZoneKeys,
  glideColumnReorderTargetIndex,
  nextGlideColumnMove,
  resetGlideColumnOrder,
  resolveGlideColumns,
  revealGlideColumns,
  setGlideColumnFrozen,
  showAllGlideColumns,
  snapshotGlideColumnLayout,
  toggleGlideColumn,
  type GlideColumnLayout,
  type GlideColumnSpec,
  type GlideColumnStore,
} from '../glide/columns';
import {
  activeGlideColumnPresetId,
  applyGlideColumnPreset,
  deleteGlideColumnPreset,
  emptyGlideColumnStore,
  glideColumnPresetList,
  glideColumnStoreKey,
  glidePresetNameError,
  glidePresetWidths,
  groupGlideColumns,
  parseGlideColumnStore,
  remapGlideSpan,
  renameGlideColumnPreset,
  saveGlideColumnPreset,
  searchGlideColumns,
  serializeGlideColumnStore,
} from '../glide/columnStore';

/**
 * Roadmap 402 — the pure column settings model shared by kit and app: stable
 * keys, All + new fields, custom visibility/order/freeze, locked fields,
 * presets, serialization/scope keys, hidden search and span remapping.
 */

const SPECS: GlideColumnSpec[] = [
  { key: 'scene', label: 'Scene #', group: 'Scene', identity: true, defaultWidth: 60 },
  { key: 'pages', label: 'Pages', group: 'Scene', defaultWidth: 80 },
  { key: 'description', label: 'Description', group: 'Scene', defaultWidth: 300 },
  { key: 'cast', label: 'Cast', group: 'Elements', identity: true, defaultWidth: 120 },
  { key: 'notes', label: 'Notes', group: 'Notes', defaultWidth: 200 },
];

const KEYS = SPECS.map(s => s.key);

function store(partial: Partial<GlideColumnStore> = {}): GlideColumnStore {
  return { ...emptyGlideColumnStore(), ...partial };
}

describe('resolveGlideColumns — All and defaults', () => {
  it('defaults to All and includes every available field in spec order', () => {
    const r = resolveGlideColumns(SPECS);
    expect(r.layout.mode).toBe('all');
    expect(r.visibleKeys).toEqual(KEYS);
    expect(r.hiddenCount).toBe(0);
    expect(r.hiddenKeys).toEqual([]);
    expect(r.pinnedKeys).toEqual([]);
  });

  it('All automatically includes a newly added available field after a saved All layout', () => {
    const saved: GlideColumnLayout = { mode: 'all', order: [], visible: null, frozen: [] };
    const next = resolveGlideColumns([...SPECS, { key: 'mood', label: 'Mood', group: 'Elements' }], saved);
    expect(next.visibleKeys).toEqual([...KEYS, 'mood']);
    expect(next.layout.mode).toBe('all');
  });

  it('honours defaultVisible for the default layout while All still shows everything', () => {
    const specs: GlideColumnSpec[] = [
      ...SPECS,
      { key: 'optional', label: 'Optional', group: 'Notes', defaultVisible: false },
    ];
    const def = defaultGlideColumnLayout(specs);
    expect(def.mode).toBe('custom');
    const r = resolveGlideColumns(specs, null);
    expect(r.visibleKeys).toEqual(KEYS);
    expect(r.hiddenKeys).toEqual(['optional']);
    const all = resolveGlideColumns(specs, { mode: 'all', order: [], visible: null, frozen: [] });
    expect(all.visibleKeys).toEqual([...KEYS, 'optional']);
  });

  it('locked fields are always visible and pinned to the leading edge even in All', () => {
    const specs: GlideColumnSpec[] = [
      { key: 'disclosure', label: '', group: 'Sheet', locked: true },
      ...SPECS,
    ];
    const r = resolveGlideColumns(specs, null);
    expect(r.lockedKeys).toEqual(['disclosure']);
    expect(r.visibleKeys[0]).toBe('disclosure');
    expect(r.pinnedKeys[0]).toBe('disclosure');
  });
});

describe('resolveGlideColumns — custom layout, renamed/added/removed keys', () => {
  const custom: GlideColumnLayout = {
    mode: 'custom',
    order: ['scene', 'pages', 'description', 'cast', 'notes'],
    visible: ['scene', 'description', 'cast'],
    frozen: ['scene'],
  };

  it('hides custom-hidden fields but keeps them in the manager order', () => {
    const r = resolveGlideColumns(SPECS, custom);
    expect(r.visibleKeys).toEqual(['scene', 'description', 'cast']);
    expect(r.hiddenKeys).toEqual(['pages', 'notes']);
    expect(r.hiddenCount).toBe(2);
    expect(r.ordered.map(i => i.spec.key)).toEqual(KEYS);
    expect(r.frozenKeys).toEqual(['scene']);
  });

  it('ignores removed/unknown saved keys and keeps renamed labels by key', () => {
    const renamed = SPECS.map(s => (s.key === 'description' ? { ...s, label: 'Synopsis' } : s));
    const saved: GlideColumnLayout = {
      mode: 'custom',
      order: ['gone', 'scene', 'description', 'removed'],
      visible: ['gone', 'scene', 'description', 'removed'],
      frozen: ['gone', 'scene'],
    };
    const r = resolveGlideColumns(renamed, saved);
    expect(r.visibleKeys).toEqual(['scene', 'description']);
    expect(r.visible[1].spec.label).toBe('Synopsis');
    expect(r.frozenKeys).toEqual(['scene']);
    expect(r.hiddenKeys).toEqual(['pages', 'cast', 'notes']);
    expect(r.layout.order).not.toContain('gone');
    expect(r.layout.order).not.toContain('removed');
  });

  it('keeps a new available field hidden in a saved custom layout, listed at the end', () => {
    const extended = [...SPECS, { key: 'mood', label: 'Mood', group: 'Elements' }];
    const r = resolveGlideColumns(extended, custom);
    expect(r.visibleKeys).toEqual(['scene', 'description', 'cast']);
    expect(r.hiddenKeys).toEqual(['pages', 'notes', 'mood']);
    expect(r.layout.order[r.layout.order.length - 1]).toBe('mood');
  });

  it('falls back to default visibility when a corrupted layout hides everything', () => {
    const r = resolveGlideColumns(SPECS, { mode: 'custom', order: KEYS, visible: [], frozen: [] });
    expect(r.visibleKeys).toEqual(KEYS);
    expect(r.layout.mode).toBe('all');
  });

  it('tolerates malformed stores', () => {
    const r = resolveGlideColumns(SPECS, { mode: 'custom', order: ['scene'], visible: null as unknown as string[], frozen: [] });
    expect(r.visibleKeys.length).toBeGreaterThan(0);
  });
});

describe('visibility, locked, reveal and Show all', () => {
  it('toggles visibility from All into a custom layout and back', () => {
    const base = resolveGlideColumns(SPECS).layout;
    const hidden = toggleGlideColumn(base, SPECS, 'pages', false);
    expect(hidden.mode).toBe('custom');
    const r1 = resolveGlideColumns(SPECS, hidden);
    expect(r1.visibleKeys).toEqual(['scene', 'description', 'cast', 'notes']);
    expect(r1.hiddenKeys).toEqual(['pages']);
    const shown = toggleGlideColumn(hidden, SPECS, 'pages', true);
    const r2 = resolveGlideColumns(SPECS, shown);
    expect(r2.visibleKeys).toEqual(KEYS);
  });

  it('never hides the last visible column or a locked column', () => {
    const onlyOne: GlideColumnLayout = {
      mode: 'custom',
      order: KEYS,
      visible: ['scene'],
      frozen: [],
    };
    expect(toggleGlideColumn(onlyOne, SPECS, 'scene', false)).toEqual(onlyOne);
    const specs: GlideColumnSpec[] = [
      { key: 'disclosure', label: '', locked: true },
      ...SPECS,
    ];
    const base = resolveGlideColumns(specs).layout;
    expect(toggleGlideColumn(base, specs, 'disclosure', false)).toEqual(base);
    const custom: GlideColumnLayout = {
      mode: 'custom',
      order: ['disclosure', ...KEYS],
      visible: ['disclosure', 'scene', 'pages'],
      frozen: [],
    };
    expect(toggleGlideColumn(custom, specs, 'disclosure', false)).toEqual(custom);
    const hidden = toggleGlideColumn(custom, specs, 'disclosure', true);
    expect(resolveGlideColumns(specs, hidden).visibleKeys[0]).toBe('disclosure');
  });

  it('reveal adds hidden columns at their stored order without disturbing others', () => {
    const custom: GlideColumnLayout = {
      mode: 'custom',
      order: ['scene', 'pages', 'description', 'cast', 'notes'],
      visible: ['scene', 'cast', 'notes'],
      frozen: [],
    };
    const next = revealGlideColumns(custom, SPECS, ['pages', 'description', 'missing']);
    expect(resolveGlideColumns(SPECS, next).visibleKeys).toEqual(['scene', 'pages', 'description', 'cast', 'notes']);
  });

  it('Show all restores every field + default order, keeps freeze and includes later new fields', () => {
    const custom: GlideColumnLayout = {
      mode: 'custom',
      order: ['notes', 'cast', 'description', 'pages', 'scene'],
      visible: ['notes', 'cast'],
      frozen: ['cast'],
    };
    const all = showAllGlideColumns(custom, SPECS);
    const r = resolveGlideColumns([...SPECS, { key: 'mood', label: 'Mood' }], all);
    expect(r.layout.mode).toBe('all');
    expect(r.visibleKeys[0]).toBe('cast');
    expect([...r.visibleKeys].sort()).toEqual([...KEYS, 'mood'].sort());
    expect(r.frozenKeys).toEqual(['cast']);
  });

  it('reset order restores spec order while keeping visibility and freeze', () => {
    const custom: GlideColumnLayout = {
      mode: 'custom',
      order: ['notes', 'cast', 'description', 'pages', 'scene'],
      visible: ['notes', 'cast', 'description'],
      frozen: ['cast'],
    };
    const reset = resetGlideColumnOrder(custom, SPECS);
    const r = resolveGlideColumns(SPECS, reset);
    expect(r.visibleKeys).toEqual(['cast', 'description', 'notes']);
    expect(r.frozenKeys).toEqual(['cast']);
  });
});

describe('freeze and reorder consistency with frozen zones', () => {
  it('freezes only identity columns and keeps frozen keys as a leading prefix', () => {
    const base = resolveGlideColumns(SPECS).layout;
    expect(setGlideColumnFrozen(base, SPECS, 'pages', true)).toEqual(base);
    const frozen = setGlideColumnFrozen(base, SPECS, 'cast', true);
    const r = resolveGlideColumns(SPECS, frozen);
    expect(r.visibleKeys).toEqual(['cast', 'scene', 'pages', 'description', 'notes']);
    expect(r.frozenKeys).toEqual(['cast']);
    expect(r.pinnedKeys).toEqual(['cast']);
    expect(r.pinnedCount).toBe(1);
    // Unfreezing keeps the column where it currently sits (the leading edge).
    const unfrozen = setGlideColumnFrozen(frozen, SPECS, 'cast', false);
    expect(resolveGlideColumns(SPECS, unfrozen).visibleKeys).toEqual(['cast', 'scene', 'pages', 'description', 'notes']);
    expect(resolveGlideColumns(SPECS, unfrozen).frozenKeys).toEqual([]);
  });

  it('cannot freeze a hidden or locked identity column', () => {
    const custom: GlideColumnLayout = {
      mode: 'custom',
      order: KEYS,
      visible: ['scene', 'pages'],
      frozen: [],
    };
    expect(setGlideColumnFrozen(custom, SPECS, 'cast', true)).toEqual(custom);
    const specs: GlideColumnSpec[] = [{ key: 'scene', label: 'Scene', identity: true, locked: true }, ...SPECS.slice(1)];
    const base = resolveGlideColumns(specs).layout;
    expect(setGlideColumnFrozen(base, specs, 'scene', true)).toEqual(base);
  });

  it('reorders within a zone but not across the frozen boundary or locked prefix', () => {
    const base: GlideColumnLayout = {
      mode: 'custom',
      order: KEYS,
      visible: KEYS,
      frozen: ['scene', 'cast'],
    };
    const r0 = resolveGlideColumns(SPECS, base);
    expect(r0.visibleKeys).toEqual(['scene', 'cast', 'pages', 'description', 'notes']);
    // Frozen zone: cast can move above scene.
    const upFrozen = moveGlideColumn(base, SPECS, 'cast', -1);
    expect(resolveGlideColumns(SPECS, upFrozen).visibleKeys).toEqual(['cast', 'scene', 'pages', 'description', 'notes']);
    // scene is at the top of its zone; moving further is a no-op.
    expect(moveGlideColumn(base, SPECS, 'scene', -1)).toEqual(base);
    // cast cannot move down past the frozen zone.
    expect(moveGlideColumn(base, SPECS, 'cast', 1)).toEqual(base);
    // Unfrozen zone: description up swaps with pages, never crossing cast.
    const upRest = moveGlideColumn(base, SPECS, 'description', -1);
    expect(resolveGlideColumns(SPECS, upRest).visibleKeys).toEqual(['scene', 'cast', 'description', 'pages', 'notes']);
    expect(moveGlideColumn(base, SPECS, 'pages', -1)).toEqual(base);
  });

  it('reorders visible columns without losing hidden columns or frozen prefix', () => {
    const custom: GlideColumnLayout = {
      mode: 'custom',
      order: ['scene', 'pages', 'description', 'cast', 'notes'],
      visible: ['scene', 'description', 'cast', 'notes'],
      frozen: ['scene'],
    };
    const moved = moveGlideColumn(custom, SPECS, 'cast', -1);
    const r = resolveGlideColumns(SPECS, moved);
    expect(r.visibleKeys).toEqual(['scene', 'cast', 'description', 'notes']);
    expect(r.hiddenKeys).toEqual(['pages']);
    expect(r.frozenKeys).toEqual(['scene']);
  });

  it('locked columns are immovable and stay leading', () => {
    const specs: GlideColumnSpec[] = [
      { key: 'disclosure', label: '', locked: true },
      ...SPECS,
    ];
    const base = resolveGlideColumns(specs).layout;
    expect(moveGlideColumn(base, specs, 'disclosure', 1)).toEqual(base);
    expect(resolveGlideColumns(specs, setGlideColumnFrozen(base, specs, 'cast', true)).visibleKeys)
      .toEqual(['disclosure', 'cast', 'scene', 'pages', 'description', 'notes']);
  });
});

describe('reorderGlideColumn — one-commit drag/drop with zone guards', () => {
  it('moves a column directly onto another column in one layout change (rest zone)', () => {
    const base: GlideColumnLayout = {
      mode: 'custom',
      order: KEYS,
      visible: KEYS,
      frozen: [],
    };
    const moved = reorderGlideColumn(base, SPECS, 'notes', 'pages');
    expect(resolveGlideColumns(SPECS, moved).visibleKeys).toEqual(['scene', 'notes', 'pages', 'description', 'cast']);
    // Same-key is a no-op returning the exact layout reference.
    expect(reorderGlideColumn(base, SPECS, 'notes', 'notes')).toBe(base);
  });

  it('keeps frozen identity columns in their zone and refuses cross-zone drops', () => {
    const base: GlideColumnLayout = {
      mode: 'custom',
      order: KEYS,
      visible: KEYS,
      frozen: ['scene', 'cast'],
    };
    const withinFrozen = reorderGlideColumn(base, SPECS, 'cast', 'scene');
    expect(resolveGlideColumns(SPECS, withinFrozen).visibleKeys).toEqual(['cast', 'scene', 'pages', 'description', 'notes']);
    expect(resolveGlideColumns(SPECS, withinFrozen).frozenKeys).toEqual(['cast', 'scene']);
    const withinRest = reorderGlideColumn(base, SPECS, 'notes', 'pages');
    expect(resolveGlideColumns(SPECS, withinRest).visibleKeys).toEqual(['scene', 'cast', 'notes', 'pages', 'description']);
    // Rest row onto frozen row (and frozen onto rest) never crosses the boundary.
    expect(reorderGlideColumn(base, SPECS, 'notes', 'scene')).toBe(base);
    expect(reorderGlideColumn(base, SPECS, 'cast', 'notes')).toBe(base);
  });

  it('keeps locked/pinned columns immovable but lets hidden rest rows reorder in place', () => {
    const specs: GlideColumnSpec[] = [
      { key: 'disclosure', label: '', locked: true },
      ...SPECS,
      { key: 'mood', label: 'Mood', group: 'Notes' },
    ];
    const order = ['disclosure', ...KEYS, 'mood'];
    const base: GlideColumnLayout = {
      mode: 'custom',
      order,
      visible: ['disclosure', ...KEYS],
      frozen: ['scene'],
    };
    expect(reorderGlideColumn(base, specs, 'disclosure', 'pages')).toBe(base);
    expect(reorderGlideColumn(base, specs, 'pages', 'disclosure')).toBe(base);
    // Hidden "mood" is listed in the merged Columns page (rest zone) and can
    // receive a drop / reorder without becoming visible.
    const ontoHidden = reorderGlideColumn(base, specs, 'pages', 'mood');
    expect(resolveGlideColumns(specs, ontoHidden).hiddenKeys).toEqual(['mood']);
    expect(resolveGlideColumns(specs, ontoHidden).visibleKeys)
      .toEqual(['disclosure', 'scene', 'description', 'cast', 'notes', 'pages']);
    const hiddenMoved = reorderGlideColumn(base, specs, 'mood', 'pages');
    expect(resolveGlideColumns(specs, hiddenMoved).hiddenKeys).toEqual(['mood']);
    expect(resolveGlideColumns(specs, hiddenMoved).layout.order)
      .toEqual(['disclosure', 'scene', 'mood', 'pages', 'description', 'cast', 'notes']);
  });

  it('preserves hidden columns, frozen keys and saved widths (incl. hidden widths)', () => {
    const specs: GlideColumnSpec[] = [...SPECS, { key: 'mood', label: 'Mood', group: 'Notes' }];
    const base: GlideColumnLayout = {
      mode: 'custom',
      order: ['scene', 'pages', 'description', 'cast', 'notes', 'mood'],
      visible: ['scene', 'pages', 'description', 'cast', 'notes'],
      frozen: ['scene'],
      widths: { cast: 222, mood: 99, pages: 88 },
    };
    const moved = reorderGlideColumn(base, specs, 'cast', 'pages');
    expect(moved.widths).toEqual({ cast: 222, mood: 99, pages: 88 });
    const r = resolveGlideColumns(specs, moved);
    expect(r.visibleKeys).toEqual(['scene', 'cast', 'pages', 'description', 'notes']);
    expect(r.hiddenKeys).toEqual(['mood']);
    expect(r.frozenKeys).toEqual(['scene']);
    expect(r.layout.order[r.layout.order.length - 1]).toBe('mood');
  });

  it('converts an All layout into a custom layout while keeping widths', () => {
    const moved = reorderGlideColumn({ mode: 'all', order: [], visible: null, frozen: [], widths: { notes: 240 } }, SPECS, 'notes', 'pages');
    expect(moved.mode).toBe('custom');
    expect(moved.widths).toEqual({ notes: 240 });
    expect(resolveGlideColumns(SPECS, moved).visibleKeys).toEqual(['scene', 'notes', 'pages', 'description', 'cast']);
  });
});

describe('merged Columns zones and stepwise fallback (RM-433)', () => {
  it('groups every column into Always / Frozen / Columns with hidden rows listed in place', () => {
    const specs: GlideColumnSpec[] = [
      { key: 'disclosure', label: '', locked: true },
      ...SPECS,
      { key: 'mood', label: 'Mood', group: 'Notes' },
    ];
    const layout: GlideColumnLayout = {
      mode: 'custom',
      order: ['disclosure', 'scene', 'pages', 'description', 'cast', 'notes', 'mood'],
      visible: ['disclosure', 'scene', 'pages', 'description', 'cast', 'notes'],
      frozen: ['scene'],
    };
    const r = resolveGlideColumns(specs, layout);
    const zones = glideColumnZones(r);
    expect(zones.map(z => z.label)).toEqual(['Always', 'Frozen', 'Columns']);
    expect(zones.map(z => z.zone)).toEqual(['locked', 'frozen', 'rest']);
    expect(zones[0].columns.map(c => c.spec.key)).toEqual(['disclosure']);
    expect(zones[1].columns.map(c => c.spec.key)).toEqual(['scene']);
    // Rest zone lists visible + hidden in full order; hidden keeps its slot.
    expect(zones[2].columns.map(c => c.spec.key)).toEqual(['pages', 'description', 'cast', 'notes', 'mood']);
    expect(zones[2].columns.find(c => c.spec.key === 'mood')?.visible).toBe(false);
    expect(glideColumnZoneKeys(r, 'mood')).toEqual(['pages', 'description', 'cast', 'notes', 'mood']);
  });

  it('stepwise moveColumn fallback terminates at the target order (no oscillation)', () => {
    const runFallback = (layout: GlideColumnLayout, key: string, overKey: string) => {
      let current = layout;
      const targetIndex = glideColumnReorderTargetIndex(resolveGlideColumns(SPECS, current), key, overKey);
      expect(targetIndex).toBeGreaterThanOrEqual(0);
      let steps = 0;
      while (steps < 20) {
        const resolved = resolveGlideColumns(SPECS, current);
        const direction = nextGlideColumnMove(resolved, key, targetIndex);
        if (direction === 0) break;
        current = moveGlideColumn(current, SPECS, key, direction);
        steps++;
      }
      expect(steps).toBeLessThan(20);
      return current;
    };
    const base: GlideColumnLayout = { mode: 'custom', order: KEYS, visible: KEYS, frozen: [] };
    // Dragging the FIRST row down onto the LAST row used to alternate forever
    // (target key index crossed the dragged index and reversed direction).
    expect(resolveGlideColumns(SPECS, runFallback(base, 'scene', 'notes')).visibleKeys)
      .toEqual(resolveGlideColumns(SPECS, reorderGlideColumn(base, SPECS, 'scene', 'notes')).visibleKeys);
    expect(resolveGlideColumns(SPECS, runFallback(base, 'notes', 'scene')).visibleKeys)
      .toEqual(resolveGlideColumns(SPECS, reorderGlideColumn(base, SPECS, 'notes', 'scene')).visibleKeys);
    // Same termination with hidden rows in the rest zone.
    const withHidden: GlideColumnLayout = {
      mode: 'custom',
      order: ['scene', 'pages', 'description', 'cast', 'notes'],
      visible: ['scene', 'description', 'cast', 'notes'],
      frozen: ['scene'],
    };
    const viaFallback = runFallback(withHidden, 'description', 'notes');
    expect(resolveGlideColumns(SPECS, viaFallback).visibleKeys)
      .toEqual(resolveGlideColumns(SPECS, reorderGlideColumn(withHidden, SPECS, 'description', 'notes')).visibleKeys);
    expect(resolveGlideColumns(SPECS, viaFallback).hiddenKeys).toEqual(['pages']);
  });
});

describe('presets and store serialization', () => {
  const hiddenLayout = (): GlideColumnLayout => ({
    mode: 'custom',
    order: ['scene', 'pages', 'description', 'cast', 'notes'],
    visible: ['scene', 'description', 'cast'],
    frozen: ['scene'],
  });

  it('lists built-in All first, then personal presets', () => {
    const s = saveGlideColumnPreset(store(), 'Essential', hiddenLayout(), 'p1').store;
    const list = glideColumnPresetList(s);
    expect(list.map(p => p.id)).toEqual([ALL_COLUMNS_PRESET_ID, 'p1']);
    expect(list[0].builtin).toBe(true);
    expect(list[0].name).toBe('All columns');
  });

  it('saves, updates duplicate names, renames and deletes personal presets', () => {
    const a = saveGlideColumnPreset(store(), 'Essential', hiddenLayout(), 'p1');
    expect(a.preset?.id).toBe('p1');
    const dup = saveGlideColumnPreset(a.store, 'essential', hiddenLayout(), 'p2');
    expect(dup.store.presets).toHaveLength(1);
    expect(dup.preset?.id).toBe('p1');
    const renamed = renameGlideColumnPreset(dup.store, 'p1', 'Key columns');
    expect(renamed.presets[0].name).toBe('Key columns');
    // duplicate rename is rejected; empty / built-in rejected
    const second = saveGlideColumnPreset(renamed, 'Other', hiddenLayout(), 'p2').store;
    expect(renameGlideColumnPreset(second, 'p2', 'Key columns').presets[1].name).toBe('Other');
    expect(renameGlideColumnPreset(second, 'p2', '   ')).toEqual(second);
    expect(renameGlideColumnPreset(second, ALL_COLUMNS_PRESET_ID, 'Nope')).toEqual(second);
    const deleted = deleteGlideColumnPreset(second, 'p2');
    expect(deleted.presets.map(p => p.id)).toEqual(['p1']);
    expect(deleteGlideColumnPreset(second, ALL_COLUMNS_PRESET_ID)).toEqual(second);
  });

  it('applies personal presets (ignoring unknown keys, hiding new fields) and built-in All', () => {
    const s = saveGlideColumnPreset(store(), 'Essential', hiddenLayout(), 'p1').store;
    const applied = applyGlideColumnPreset(s, 'p1', [...SPECS, { key: 'mood', label: 'Mood' }]);
    expect(applied.activePresetId).toBe('p1');
    const r = resolveGlideColumns([...SPECS, { key: 'mood', label: 'Mood' }], applied.layout);
    expect(r.visibleKeys).toEqual(['scene', 'description', 'cast']);
    expect(r.hiddenKeys).toEqual(['pages', 'notes', 'mood']);
    const all = applyGlideColumnPreset(applied, ALL_COLUMNS_PRESET_ID, [...SPECS, { key: 'mood', label: 'Mood' }]);
    expect(all.activePresetId).toBe('all');
    expect(resolveGlideColumns([...SPECS, { key: 'mood', label: 'Mood' }], all.layout).visibleKeys)
      .toEqual([...KEYS, 'mood']);
  });

  it('deleting the active preset clears the active pointer but keeps the layout', () => {
    const saved = saveGlideColumnPreset(store(), 'Essential', hiddenLayout(), 'p1').store;
    const applied = applyGlideColumnPreset(saved, 'p1', SPECS);
    const deleted = deleteGlideColumnPreset(applied, 'p1');
    expect(deleted.activePresetId).toBeNull();
    expect(deleted.layout).toEqual(applied.layout);
  });

  it('snapshots widths on presets, strips them from the current layout, and round-trips the store', () => {
    const resolved = resolveGlideColumns(SPECS, hiddenLayout());
    const snap = snapshotGlideColumnLayout(resolved, { description: 420, scene: 72, bad: Number.NaN as unknown as number });
    expect(snap.mode).toBe('custom');
    expect(snap.visible).toEqual(['scene', 'description', 'cast']);
    expect(snap.widths).toEqual({ description: 420, scene: 72 });
    const saved = saveGlideColumnPreset(store(), 'Wide', snap, 'wide');
    expect(glidePresetWidths(saved.preset)).toEqual({ description: 420, scene: 72 });
    expect(glidePresetWidths(builtInAllPresetOrNull(saved.store))).toBeUndefined();
    const applied = applyGlideColumnPreset(saved.store, 'wide', SPECS);
    expect(applied.layout?.widths).toBeUndefined();
    expect(glidePresetWidths(applied.presets[0])).toEqual({ description: 420, scene: 72 });
    const round = parseGlideColumnStore(serializeGlideColumnStore(applied));
    expect(round).toEqual(applied);
    expect(parseGlideColumnStore(JSON.stringify({ version: 1, layout: null, activePresetId: null, presets: [] })))
      .toEqual(emptyGlideColumnStore());
  });

  it('drops malformed store entries and persists only a valid activePresetId', () => {
    const parsed = parseGlideColumnStore({
      version: 99,
      layout: { mode: 'custom', order: ['a'], visible: ['a'], frozen: [] },
      activePresetId: 'missing',
      presets: [
        { id: 'all', name: 'Fake All', layout: { mode: 'all', order: [], visible: null, frozen: [] } },
        { id: 'ok', name: 'Okay', layout: { mode: 'custom', order: ['a'], visible: ['a'], frozen: [], widths: { a: 100 } } },
        { id: 'ok', name: 'Duplicate', layout: { mode: 'all', order: [], visible: null, frozen: [] } },
        { id: 'bad', name: '', layout: { mode: 'all', order: [], visible: null, frozen: [] } },
        { id: 'bad2', name: 'Bad layout', layout: { mode: 'custom', order: [], visible: null, frozen: [] } },
        { id: 'reserved', name: '  all columns ', layout: { mode: 'all', order: [], visible: null, frozen: [] } },
      ],
    });
    expect(parsed.activePresetId).toBeNull();
    expect(parsed.presets.map(p => p.id)).toEqual(['ok']);
    expect(parsed.presets[0].layout.widths).toEqual({ a: 100 });
    expect(parseGlideColumnStore('not json')).toEqual(emptyGlideColumnStore());
  });

  it('reserves the built-in All columns name and validates save/rename names', () => {
    const base = store();
    // Saving with the built-in name is rejected (preset null, store unchanged).
    expect(saveGlideColumnPreset(base, 'All columns', hiddenLayout(), 'x')).toEqual({ store: base, preset: null });
    expect(saveGlideColumnPreset(base, '  ALL COLUMNS ', hiddenLayout(), 'x').preset).toBeNull();
    // Rename to the reserved name is rejected.
    const saved = saveGlideColumnPreset(base, 'Essential', hiddenLayout(), 'p1').store;
    expect(renameGlideColumnPreset(saved, 'p1', 'All columns')).toEqual(saved);
    expect(renameGlideColumnPreset(saved, 'p1', 'ALL COLUMNS')).toEqual(saved);
    // Dialog validation messages: empty, reserved, duplicate (unless updating).
    expect(glidePresetNameError('', saved.presets)).toMatch(/Enter a preset name/);
    expect(glidePresetNameError('all columns', saved.presets)).toMatch(/reserved/i);
    expect(glidePresetNameError('essential', saved.presets, { allowExistingUpdate: true })).toBeNull();
    expect(glidePresetNameError('essential', saved.presets)).toMatch(/already exists/i);
    expect(glidePresetNameError('essential', saved.presets, { excludeId: 'p1' })).toBeNull();
    expect(glidePresetNameError('New name', saved.presets, { excludeId: 'p1' })).toBeNull();
  });

  it('derives the active preset from live layout + widths instead of a stale pointer', () => {
    const hidden = hiddenLayout();
    const saved = saveGlideColumnPreset(
      store(),
      'Wide',
      snapshotGlideColumnLayout(resolveGlideColumns(SPECS, hidden), { description: 420, scene: 72 }),
      'wide',
    ).store;
    const applied = applyGlideColumnPreset(saved, 'wide', SPECS);
    const resolved = resolveGlideColumns(SPECS, applied.layout);
    // Matches layout + captured widths -> active.
    expect(activeGlideColumnPresetId(resolved, saved.presets, SPECS, { description: 420, scene: 72 })).toBe('wide');
    // A host width resize diverges -> no active personal preset.
    expect(activeGlideColumnPresetId(resolved, saved.presets, SPECS, { description: 420, scene: 90 })).toBeNull();
    expect(activeGlideColumnPresetId(resolved, saved.presets, SPECS, undefined)).toBeNull();
    // A layout change diverges -> no active preset.
    const toggled = resolveGlideColumns(SPECS, toggleGlideColumn(applied.layout, SPECS, 'notes', true));
    expect(activeGlideColumnPresetId(toggled, saved.presets, SPECS, { description: 420, scene: 72 })).toBeNull();
    // Built-in All is active whenever the resolved layout is All.
    expect(activeGlideColumnPresetId(resolveGlideColumns(SPECS, null), saved.presets, SPECS, { scene: 72 }))
      .toBe(ALL_COLUMNS_PRESET_ID);
    // A freshly saved preset is only active when it matches the live layout:
    // saving under All leaves All active (the snapshot is custom).
    const allResolved = resolveGlideColumns(SPECS, null);
    const savedFromAll = saveGlideColumnPreset(
      store(),
      'Snapshot',
      snapshotGlideColumnLayout(allResolved, undefined),
      'snap',
    ).store;
    expect(activeGlideColumnPresetId(allResolved, savedFromAll.presets, SPECS, undefined)).toBe(ALL_COLUMNS_PRESET_ID);
    // Saving over the matching custom layout DOES activate that preset.
    const savedOverCustom = saveGlideColumnPreset(
      store(),
      'Same',
      snapshotGlideColumnLayout(resolveGlideColumns(SPECS, hidden), undefined),
      'same',
    ).store;
    expect(activeGlideColumnPresetId(resolveGlideColumns(SPECS, hidden), savedOverCustom.presets, SPECS, undefined)).toBe('same');
  });

  it('builds isolated storage keys per user / project / grid (category inside grid key)', () => {
    const base = glideColumnStoreKey({ userId: 'u1', projectId: 'p1', gridKey: 'day:1:times:cast' });
    expect(base).not.toBe(glideColumnStoreKey({ userId: 'u2', projectId: 'p1', gridKey: 'day:1:times:cast' }));
    expect(base).not.toBe(glideColumnStoreKey({ userId: 'u1', projectId: 'p2', gridKey: 'day:1:times:cast' }));
    expect(base).not.toBe(glideColumnStoreKey({ userId: 'u1', projectId: 'p1', gridKey: 'day:1:times:props' }));
    expect(base).not.toBe(glideColumnStoreKey({ userId: 'u1', projectId: 'p1', gridKey: 'day:2:times:cast' }));
    expect(glideColumnStoreKey({ gridKey: 'crew-glide' })).toContain('local');
    expect(glideColumnStoreKey({ gridKey: 'crew-glide' })).not.toContain('lemon_schedule_glide_cols');
  });
});

function builtInAllPresetOrNull(s: GlideColumnStore) {
  return glideColumnPresetList(s)[0];
}

describe('search and grouping (hidden fields findable)', () => {
  it('searches labels, groups, keys and descriptions', () => {
    expect(searchGlideColumns(SPECS, 'notes').map(s => s.key)).toEqual(['notes']);
    expect(searchGlideColumns(SPECS, 'elements').map(s => s.key)).toEqual(['cast']);
    expect(searchGlideColumns(SPECS, 'desc').map(s => s.key)).toEqual(['description']);
    expect(searchGlideColumns(SPECS, '')).toEqual(SPECS);
    expect(searchGlideColumns([...SPECS, { key: 'fx', label: 'FX', description: 'hidden special effect' }], 'special')
      .map(s => s.key)).toEqual(['fx']);
    const r = resolveGlideColumns(SPECS, { mode: 'custom', order: KEYS, visible: ['scene'], frozen: [] });
    const hiddenLabels = r.hidden.map(i => i.spec);
    expect(searchGlideColumns(hiddenLabels, 'notes').map(s => s.key)).toEqual(['notes']);
  });

  it('groups preserving first-appearance order and defaults ungrouped fields', () => {
    const specs: GlideColumnSpec[] = [
      { key: 'a', label: 'A', group: 'One' },
      { key: 'b', label: 'B' },
      { key: 'c', label: 'C', group: 'One' },
      { key: 'd', label: 'D', group: 'Two' },
    ];
    const groups = groupGlideColumns(specs);
    expect(groups.map(g => g.group)).toEqual(['One', 'Columns', 'Two']);
    expect(groups[0].columns.map(c => c.key)).toEqual(['a', 'c']);
  });
});

describe('remapGlideSpan', () => {
  const original = ['disclosure', 'item', 'qty', 'unit', 'rate', 'x', 'cur', 'total'];

  it('keeps the original span when nothing is hidden or reordered', () => {
    expect(remapGlideSpan([1, 6], original, original)).toEqual([1, 6]);
  });

  it('compresses the span when columns inside it are hidden, as long as visible members stay contiguous', () => {
    const visible = original.filter(k => k !== 'qty' && k !== 'rate');
    expect(remapGlideSpan([1, 6], original, visible)).toEqual([1, 4]);
  });

  it('drops the span when a non-member column is moved between members', () => {
    const visible = ['disclosure', 'item', 'total', 'qty', 'unit', 'rate', 'x', 'cur'];
    expect(remapGlideSpan([1, 6], original, visible)).toBeUndefined();
  });

  it('drops the span when no member is visible or the span is missing', () => {
    expect(remapGlideSpan(undefined, original, original)).toBeUndefined();
    expect(remapGlideSpan([1, 6], original, ['total', 'disclosure'])).toBeUndefined();
  });
});
