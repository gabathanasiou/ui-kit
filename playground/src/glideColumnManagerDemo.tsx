import React, { useCallback, useMemo, useState } from 'react';
import {
  ALL_COLUMNS_PRESET_ID,
  GlideViewMenu,
  applyGlideColumnPreset,
  defaultGlideColumnLayout,
  deleteGlideColumnPreset,
  emptyGlideColumnStore,
  glidePresetWidths,
  moveGlideColumn,
  reorderGlideColumn,
  renameGlideColumnPreset,
  resetGlideColumnOrder,
  resolveGlideColumns,
  revealGlideColumns,
  saveGlideColumnPreset,
  setGlideColumnFrozen,
  showAllGlideColumns,
  snapshotGlideColumnLayout,
  toggleGlideColumn,
  type GlideColumnLayout,
  type GlideColumnSpec,
  type GlideColumnStore,
  type GlideColumnViewModel,
} from '../../src/index';

/**
 * Roadmap 402 / 433 — the shared View menu / Manage columns… dialog / personal
 * presets. The demo keeps the store in memory (the app hook persists it per
 * user × project × grid) and shows a DOM preview so hiding/reordering/freezing
 * and presets are visible without a canvas.
 */

const SPECS: GlideColumnSpec[] = [
  { key: 'id', label: 'ID', group: 'Scene', locked: true, defaultWidth: 50 },
  { key: 'scene', label: 'Scene #', group: 'Scene', identity: true, defaultWidth: 70 },
  { key: 'description', label: 'Description', group: 'Scene', identity: true, defaultWidth: 280 },
  { key: 'set', label: 'Set', group: 'Elements', defaultWidth: 180 },
  { key: 'cast', label: 'Cast', group: 'Elements', defaultWidth: 160 },
  { key: 'props', label: 'Props', group: 'Elements', defaultWidth: 150 },
  { key: 'notes', label: 'Notes', group: 'Notes', defaultWidth: 220 },
];

const ROWS: Record<string, string>[] = [
  { key: 's1', id: '1', scene: '1', description: 'GEORGE runs through Bedford Falls', set: 'MAIN STREET', cast: '2. MARY', props: 'SUITCASE', notes: 'Snow night' },
  { key: 's2', id: '2', scene: '2', description: 'GEORGE argues with Potter', set: 'POTTER OFFICE', cast: '2. MARY, 4. POTTER', props: 'LEDGER', notes: 'Rain' },
  { key: 's3', id: '3', scene: '3', description: 'Dinner at the Bailey house', set: 'BAILEY HOME', cast: '2. MARY', props: 'TURKEY', notes: '' },
];

let seq = 0;
const newPresetId = () => `demo-preset-${++seq}`;

export const ColumnViewDemo: React.FC = () => {
  const [store, setStore] = useState<GlideColumnStore>(() => emptyGlideColumnStore());
  const [widths, setWidths] = useState<Record<string, number>>({});

  const baseLayout = store.layout ?? defaultGlideColumnLayout(SPECS);
  const resolved = useMemo(() => resolveGlideColumns(SPECS, baseLayout), [baseLayout]);
  const activePresetId = store.activePresetId ?? (store.layout == null && resolved.layout.mode === 'all' ? ALL_COLUMNS_PRESET_ID : null);

  const commitLayout = useCallback((layout: GlideColumnLayout, active: string | null) => {
    setStore(prev => ({ ...prev, layout, activePresetId: active }));
  }, []);

  const toggleColumn = useCallback((key: string, visible?: boolean) => {
    const next = toggleGlideColumn(resolved.layout, SPECS, key, visible);
    if (next === resolved.layout) return;
    commitLayout(next, null);
  }, [commitLayout, resolved.layout]);

  const revealColumns = useCallback((keys: readonly string[]) => {
    const next = revealGlideColumns(resolved.layout, SPECS, keys);
    if (next === resolved.layout) return;
    commitLayout(next, null);
  }, [commitLayout, resolved.layout]);

  const showAll = useCallback(() => {
    commitLayout(showAllGlideColumns(resolved.layout, SPECS), ALL_COLUMNS_PRESET_ID);
  }, [commitLayout, resolved.layout]);

  const moveColumn = useCallback((key: string, direction: -1 | 1) => {
    const next = moveGlideColumn(resolved.layout, SPECS, key, direction);
    if (next === resolved.layout) return;
    commitLayout(next, null);
  }, [commitLayout, resolved.layout]);

  const reorderColumn = useCallback((key: string, overKey: string) => {
    const next = reorderGlideColumn(resolved.layout, SPECS, key, overKey);
    if (next === resolved.layout) return;
    commitLayout(next, null);
  }, [commitLayout, resolved.layout]);

  const setFrozen = useCallback((key: string, frozen: boolean) => {
    const next = setGlideColumnFrozen(resolved.layout, SPECS, key, frozen);
    if (next === resolved.layout) return;
    commitLayout(next, null);
  }, [commitLayout, resolved.layout]);

  const resetOrder = useCallback(() => {
    commitLayout(resetGlideColumnOrder(resolved.layout, SPECS), null);
  }, [commitLayout, resolved.layout]);

  const resetWidths = useCallback(() => {
    setWidths({});
    setStore(prev => (prev.activePresetId === null ? prev : { ...prev, activePresetId: null }));
  }, []);

  const savePreset = useCallback((name: string) => {
    const cleaned = name.trim();
    if (!cleaned) return;
    const snapshot = snapshotGlideColumnLayout(resolved, widths);
    const existing = store.presets.find(p => p.name.trim().toLowerCase() === cleaned.toLowerCase());
    const id = existing?.id ?? newPresetId();
    setStore(prev => {
      const { store: next, preset } = saveGlideColumnPreset(prev, cleaned, snapshot, id);
      return preset ? { ...next, activePresetId: preset.id } : prev;
    });
  }, [resolved, store.presets, widths]);

  const renamePreset = useCallback((id: string, name: string) => {
    setStore(prev => renameGlideColumnPreset(prev, id, name));
  }, []);

  const deletePreset = useCallback((id: string) => {
    setStore(prev => deleteGlideColumnPreset(prev, id));
  }, []);

  const applyPreset = useCallback((id: string) => {
    const preset = store.presets.find(p => p.id === id);
    if (preset) {
      const snapshotWidths = glidePresetWidths(preset);
      if (snapshotWidths) setWidths({ ...snapshotWidths });
    }
    setStore(prev => applyGlideColumnPreset(prev, id, SPECS));
  }, [store.presets]);

  const model = useMemo<GlideColumnViewModel>(() => ({
    specs: resolved.specs,
    resolved,
    presets: store.presets,
    activePresetId,
    canResetWidths: true,
    toggleColumn,
    revealColumns,
    showAll,
    moveColumn,
    reorderColumn,
    setFrozen,
    resetOrder,
    resetWidths,
    savePreset,
    renamePreset,
    deletePreset,
    applyPreset,
  }), [
    resolved, store.presets, activePresetId,
    toggleColumn, revealColumns, showAll, moveColumn, reorderColumn, setFrozen,
    resetOrder, resetWidths, savePreset, renamePreset, deletePreset, applyPreset,
  ]);

  const visible = resolved.visible;
  const hiddenCount = resolved.hiddenCount;

  return (
    <div className="space-y-3" data-glide-column-view-demo>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-[color:var(--ui-text-muted)]" data-testid="glide-column-view-status">
          {visible.length} of {SPECS.length} shown · {hiddenCount} hidden ·{' '}
          {resolved.frozenKeys.length > 0 ? `frozen: ${resolved.frozenKeys.join(', ')}` : 'no frozen columns'}
          {activePresetId ? ` · active: ${activePresetId}` : ''}
        </div>
        <div className="flex items-center gap-2">
          <GlideViewMenu model={model} compact align="right" testId="glide-column-view-trigger" />
        </div>
      </div>
      <div className="overflow-x-auto rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)]">
        <table className="w-full border-collapse text-left text-[11px]">
          <thead>
            <tr className="bg-[var(--ui-card-band)] text-[color:var(--ui-text-muted)]">
              {visible.map(item => (
                <th
                  key={item.spec.key}
                  scope="col"
                  data-glide-demo-column={item.spec.key}
                  data-frozen={item.frozen ? 'true' : 'false'}
                  className={`whitespace-nowrap border-b border-[color:var(--ui-border)] px-2 py-1.5 font-semibold ${item.frozen ? 'bg-[var(--ui-item-selected-bg)] text-[color:var(--ui-text-strong)]' : ''}`}
                >
                  {item.spec.label}
                  {item.frozen && <span className="ml-1 text-[9px] uppercase">frozen</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(row => (
              <tr key={row.key} className="border-b border-[color:var(--ui-border)] last:border-b-0">
                {visible.map(item => (
                  <td key={item.spec.key} className="whitespace-nowrap px-2 py-1.5 text-[color:var(--ui-text)]">
                    {row[item.spec.key] || '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-[color:var(--ui-text-faint)]">
        Open <strong>View</strong> → <strong>Manage columns…</strong>: one Columns page lists every field in grouped
        Always / Frozen / Columns zones (hidden rows stay muted in place), with visibility checkboxes, grip drag
        reorder, freeze identity columns (Scene # / Description), search, Show all columns, and Save current layout as….
        Presets apply, rename and delete from the Presets tab. Built-in <strong>All columns</strong> is always first and
        includes newly added fields.
      </p>
    </div>
  );
};
