import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, Check, Columns3, Eye, EyeOff, Lock, Pencil,
  Pin, PinOff, RotateCcw, Search, Trash2, X,
} from 'lucide-react';
import Modal, { ModalFooter } from '../Modal';
import ModalFooterButton from '../ModalFooterButton';
import Button from '../Button';
import Checkbox from '../Checkbox';
import { inputCls } from '../input';
import { ALL_COLUMNS_PRESET_ID, type GlideColumnPreset, type GlideColumnViewModel, type ResolvedGlideColumn } from './columns';
import { glidePresetNameError, groupGlideColumns, presetListFor, searchGlideColumns } from './columnStore';

/**
 * Manage Columns dialog (roadmap 402): searchable grouped checklist (hidden
 * fields included, Reveal / Reveal hidden matches), Order tab with frozen and
 * unfrozen zones, and Presets tab (save / apply / rename / delete). Rendered
 * by `GlideViewMenu`; hosts can also mount it alone.
 */

type ManagerTab = 'columns' | 'order' | 'presets';

export interface GlideColumnManagerDialogProps {
  open: boolean;
  onClose: () => void;
  model: GlideColumnViewModel;
  /** Follow the host View menu's surface mode (popout/light grids otherwise
     opened a dark modal over a light sheet — R3 #6). Defaults to ambient. */
  theme?: 'light' | 'dark';
}

export function GlideColumnManagerDialog({ open, onClose, model, theme }: GlideColumnManagerDialogProps) {
  const { specs, resolved, presets, activePresetId, canResetWidths } = model;
  const [tab, setTab] = useState<ManagerTab>('columns');
  const [query, setQuery] = useState('');
  const [presetName, setPresetName] = useState('');
  const [presetError, setPresetError] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const tabRefs = useRef<Record<ManagerTab, HTMLButtonElement | null>>({ columns: null, order: null, presets: null });
  const searchRef = useRef<HTMLInputElement>(null);
  const tabsId = useId();
  const activeId = activePresetId ?? (resolved.layout.mode === 'all' ? ALL_COLUMNS_PRESET_ID : null);
  const presetsAll = useMemo(() => presetListFor(presets), [presets]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setPresetName('');
    setPresetError(null);
    setRenamingId(null);
    setRenameValue('');
  }, [open]);

  // Search every available field (hidden ones included), in current order.
  const matchedSpecs = useMemo(() => {
    const orderedSpecs = resolved.ordered.map(item => item.spec);
    if (!query.trim()) return orderedSpecs;
    return searchGlideColumns(orderedSpecs, query);
  }, [resolved.ordered, query]);
  const matchedGroups = useMemo(() => groupGlideColumns(matchedSpecs), [matchedSpecs]);
  const visibleSet = useMemo(() => new Set(resolved.visibleKeys), [resolved.visibleKeys]);
  const matchedHiddenKeys = useMemo(
    () => matchedSpecs.filter(s => !visibleSet.has(s.key)).map(s => s.key),
    [matchedSpecs, visibleSet],
  );
  const hiddenCount = resolved.hiddenCount;
  const visibleCount = resolved.visibleKeys.length;

  const tabs: { id: ManagerTab; label: string }[] = [
    { id: 'columns', label: `Columns (${specs.length})` },
    { id: 'order', label: 'Order' },
    { id: 'presets', label: 'Presets' },
  ];
  const onTabKeyDown = useCallback((e: React.KeyboardEvent, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    let next = index;
    if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else next = tabs.length - 1;
    const id = tabs[next].id;
    setTab(id);
    tabRefs.current[id]?.focus();
  }, [tabs.length]);

  const toggleHiddenMatchReveal = useCallback(() => {
    if (matchedHiddenKeys.length === 0) return;
    model.revealColumns(matchedHiddenKeys);
  }, [matchedHiddenKeys, model]);

  const savePreset = useCallback(() => {
    const name = presetName.trim();
    const error = glidePresetNameError(name, presets, { allowExistingUpdate: true });
    if (error) {
      setPresetError(error);
      return;
    }
    model.savePreset(name);
    setPresetError(null);
    setPresetName('');
  }, [model, presetName, presets]);

  const startRename = useCallback((preset: GlideColumnPreset) => {
    setPresetError(null);
    setRenamingId(preset.id);
    setRenameValue(preset.name);
  }, []);
  const cancelRename = useCallback(() => {
    setRenamingId(null);
    setRenameValue('');
    setPresetError(null);
  }, []);
  const commitRename = useCallback(() => {
    if (!renamingId) return;
    const valid = glidePresetNameError(renameValue, presets, { excludeId: renamingId });
    if (valid) {
      setPresetError(valid);
      return;
    }
    model.renamePreset(renamingId, renameValue.trim());
    setPresetError(null);
    setRenamingId(null);
    setRenameValue('');
  }, [model, presets, renameValue, renamingId]);

  const orderedItems = resolved.visible;
  const frozenSet = useMemo(() => new Set(resolved.frozenKeys), [resolved.frozenKeys]);
  const lockedSet = useMemo(() => new Set(resolved.lockedKeys), [resolved.lockedKeys]);
  const zoneOf = (item: ResolvedGlideColumn): string =>
    lockedSet.has(item.spec.key) ? 'locked' : frozenSet.has(item.spec.key) ? 'frozen' : 'rest';
  const zoneCounts = useMemo(() => {
    const counts: Record<string, number> = { locked: 0, frozen: 0, rest: 0 };
    for (const item of orderedItems) counts[zoneOf(item)] += 1;
    return counts;
  }, [orderedItems, lockedSet, frozenSet]);
  const canMove = (item: ResolvedGlideColumn, direction: -1 | 1): boolean => {
    if (lockedSet.has(item.spec.key)) return false;
    const zone = zoneOf(item);
    const zoneItems = orderedItems.filter(i => zoneOf(i) === zone);
    const index = zoneItems.findIndex(i => i.spec.key === item.spec.key);
    const target = index + direction;
    return target >= 0 && target < zoneItems.length;
  };

  const footer = (
    <ModalFooter>
      <span
        className="mr-auto text-[11px] text-[color:var(--ui-text-muted)]"
        data-glide-hidden-count={hiddenCount}
      >
        {hiddenCount > 0
          ? `${hiddenCount} hidden · ${visibleCount} of ${specs.length} columns shown`
          : `${specs.length} column${specs.length === 1 ? '' : 's'} shown`}
      </span>
      <ModalFooterButton variant="hero" onClick={onClose}>Done</ModalFooterButton>
    </ModalFooter>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Manage columns"
      icon={<Columns3 className="w-4 h-4" />}
      width="max-w-[720px]"
      theme={theme}
      footer={footer}
    >
      <div className="p-4 sm:p-5 space-y-3" data-glide-column-manager data-glide-manager-tab={tab}>
        {/* Header actions */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            onClick={() => model.showAll()}
            disabled={hiddenCount === 0 && resolved.layout.mode === 'all'}
            icon={<Eye className="w-3.5 h-3.5 shrink-0" />}
          >
            Show all
          </Button>
          <Button
            variant="outline"
            onClick={() => model.resetOrder()}
            icon={<RotateCcw className="w-3.5 h-3.5 shrink-0" />}
          >
            Reset order
          </Button>
          {canResetWidths && (
            <Button
              variant="outline"
              onClick={() => model.resetWidths()}
              icon={<RotateCcw className="w-3.5 h-3.5 shrink-0" />}
            >
              Reset widths
            </Button>
          )}
        </div>

        {/* Tablist */}
        <div
          role="tablist"
          aria-label="Column settings"
          className="flex items-center gap-1 border-b border-[color:var(--ui-border)] pb-1"
        >
          {tabs.map((t, index) => {
            const selected = tab === t.id;
            return (
              <button
                key={t.id}
                ref={node => { tabRefs.current[t.id] = node; }}
                type="button"
                role="tab"
                id={`${tabsId}-tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`${tabsId}-panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={e => onTabKeyDown(e, index)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${
                  selected
                    ? 'bg-[var(--ui-item-active-bg)] text-[color:var(--ui-text-strong)]'
                    : 'text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Columns tab: searchable grouped checklist */}
        {tab === 'columns' && (
          <div
            role="tabpanel"
            id={`${tabsId}-panel-columns`}
            aria-labelledby={`${tabsId}-tab-columns`}
            className="space-y-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[180px] flex-1">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]" aria-hidden />
                <input
                  ref={searchRef}
                  type="text"
                  inputMode="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search columns, groups…"
                  aria-label="Search columns"
                  className={`w-full pl-8 pr-8 ${inputCls('sm')}`}
                  data-glide-column-search
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear column search"
                    title="Clear search"
                    onClick={() => { setQuery(''); searchRef.current?.focus(); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {matchedHiddenKeys.length > 0 && (
                <Button
                  variant="subtle"
                  size="minimal"
                  onClick={toggleHiddenMatchReveal}
                  icon={<EyeOff className="w-3.5 h-3.5 shrink-0" />}
                >
                  Reveal {matchedHiddenKeys.length} hidden match{matchedHiddenKeys.length === 1 ? '' : 'es'}
                </Button>
              )}
            </div>

            <div className="max-h-[min(48vh,460px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)]">
              {matchedGroups.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]" data-glide-column-search-empty>
                  No columns match “{query.trim()}”.
                </p>
              ) : matchedGroups.map(section => (
                <div key={section.group} role="group" aria-label={section.group} data-glide-column-group={section.group}>
                  <div className="sticky top-0 z-[1] border-b border-[color:var(--ui-border)] bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]">
                    {section.group}
                    <span className="ml-1.5 font-normal normal-case tracking-normal text-[color:var(--ui-text-faint)]">
                      {section.columns.length}
                    </span>
                  </div>
                  {section.columns.map(spec => {
                    const item = resolved.ordered.find(i => i.spec.key === spec.key);
                    const visible = !!item?.visible;
                    const locked = !!spec.locked;
                    const frozen = !!item?.frozen;
                    const lastVisible = visible && visibleCount <= 1 && !locked;
                    const hideDisabled = locked || lastVisible;
                    const hiddenMatch = !visible && query.trim().length > 0;
                    return (
                      <div
                        key={spec.key}
                        data-glide-column-row={spec.key}
                        data-column-visible={visible ? 'true' : 'false'}
                        style={hiddenMatch ? { boxShadow: 'inset 2px 0 0 var(--ui-accent-solid)' } : undefined}
                        className="flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]"
                      >
                        <Checkbox
                          variant="plain"
                          checked={visible}
                          disabled={hideDisabled}
                          onChange={checked => model.toggleColumn(spec.key, checked)}
                          label={<span className="truncate" title={spec.label}>{spec.label}</span>}
                          className="min-w-0 flex-1"
                        />
                        {!visible && (
                          <span className="shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]">
                            Hidden
                          </span>
                        )}
                        {locked && (
                          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]" title="Always shown">
                            <Lock className="w-3 h-3" /> Always shown
                          </span>
                        )}
                        {hiddenMatch && (
                          <Button
                            variant="outline"
                            size="minimal"
                            onClick={() => model.revealColumns([spec.key])}
                            aria-label={`Reveal ${spec.label}`}
                          >
                            Reveal
                          </Button>
                        )}
                        {spec.identity && !locked && (
                          <Button
                            variant="subtle"
                            size="minimal"
                            iconOnly
                            disabled={!visible}
                            active={frozen}
                            onClick={() => model.setFrozen(spec.key, !frozen)}
                            aria-label={frozen ? `Unfreeze ${spec.label}` : `Freeze ${spec.label}`}
                            title={frozen ? `Unfreeze ${spec.label}` : `Freeze ${spec.label}`}
                          >
                            {frozen ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            {query.trim() && (
              <p className="text-[11px] text-[color:var(--ui-text-muted)]">
                Hidden fields are searched too — use Reveal to show a hidden match without moving the selected cell.
              </p>
            )}
          </div>
        )}

        {/* Order tab: visible columns in frozen / unfrozen zones */}
        {tab === 'order' && (
          <div
            role="tabpanel"
            id={`${tabsId}-panel-order`}
            aria-labelledby={`${tabsId}-tab-order`}
            className="space-y-3"
          >
            <p className="text-[11px] text-[color:var(--ui-text-muted)]">
              Reorder visible columns. Frozen identity columns stay pinned to the leading edge; use the pin to freeze or unfreeze.
            </p>
            <div className="max-h-[min(52vh,500px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]">
              {orderedItems.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]">No visible columns.</p>
              ) : orderedItems.map((item, index) => {
                const zone = zoneOf(item);
                const prevItem = index > 0 ? orderedItems[index - 1] : null;
                const showHeads: { key: string; label: string }[] = [];
                if (index === 0) showHeads.push({ key: 'start', label: zone === 'locked' ? 'Always shown' : zone === 'frozen' ? 'Frozen columns' : 'Columns' });
                else if (prevItem && zoneOf(prevItem) !== zone) {
                  showHeads.push({ key: zone, label: zone === 'frozen' ? 'Frozen columns' : zone === 'rest' ? 'Columns' : 'Always shown' });
                }
                const key = item.spec.key;
                const locked = lockedSet.has(key);
                const frozen = frozenSet.has(key);
                const label = item.spec.label;
                const canUp = canMove(item, -1);
                const canDown = canMove(item, 1);
                return (
                  <React.Fragment key={key}>
                    {showHeads.map(head => (
                      <div
                        key={head.key}
                        className="bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]"
                      >
                        {head.label}
                        {head.key === 'frozen' && zoneCounts.frozen > 0 ? ` (${zoneCounts.frozen})` : ''}
                      </div>
                    ))}
                    <div
                      data-glide-order-row={key}
                      data-column-zone={zone}
                      className="flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]"
                    >
                      <span className="min-w-0 flex-1 truncate font-medium text-[color:var(--ui-text-strong)]" title={label}>
                        {label}
                        {item.spec.group && (
                          <span className="ml-1.5 text-[10px] font-normal text-[color:var(--ui-text-faint)]">{item.spec.group}</span>
                        )}
                      </span>
                      {locked ? (
                        <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]">
                          <Lock className="w-3 h-3" /> Pinned
                        </span>
                      ) : (
                        <>
                          {item.spec.identity && (
                            <Button
                              variant="subtle"
                              size="minimal"
                              iconOnly
                              active={frozen}
                              onClick={() => model.setFrozen(key, !frozen)}
                              aria-label={frozen ? `Unfreeze ${label}` : `Freeze ${label}`}
                              title={frozen ? `Unfreeze ${label}` : `Freeze ${label}`}
                            >
                              {frozen ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
                            </Button>
                          )}
                          <Button
                            variant="subtle"
                            size="minimal"
                            iconOnly
                            disabled={!canUp}
                            onClick={() => model.moveColumn(key, -1)}
                            aria-label={`Move ${label} up`}
                            title={`Move ${label} up`}
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="subtle"
                            size="minimal"
                            iconOnly
                            disabled={!canDown}
                            onClick={() => model.moveColumn(key, 1)}
                            aria-label={`Move ${label} down`}
                            title={`Move ${label} down`}
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </Button>
                        </>
                      )}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

        {/* Presets tab: save / apply / rename / delete personal views */}
        {tab === 'presets' && (
          <div
            role="tabpanel"
            id={`${tabsId}-panel-presets`}
            aria-labelledby={`${tabsId}-tab-presets`}
            className="space-y-3"
          >
            <div className="flex flex-wrap items-end gap-2">
              <label className="min-w-[180px] flex-1">
                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]">
                  Save current layout as
                </span>
                <input
                  type="text"
                  value={presetName}
                  onChange={e => { setPresetName(e.target.value); if (presetError) setPresetError(null); }}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); savePreset(); } }}
                  placeholder="e.g. Essential columns"
                  aria-label="Preset name"
                  className={`w-full ${inputCls('sm')}`}
                  data-glide-preset-name
                />
              </label>
              <Button
                variant="solid"
                onClick={savePreset}
                disabled={!presetName.trim()}
                icon={<Check className="w-3.5 h-3.5 shrink-0" />}
              >
                Save preset
              </Button>
            </div>
            {presetError && (
              <p
                role="alert"
                data-glide-preset-error
                className="text-[11px] text-[color:var(--ui-danger-text)]"
              >
                {presetError}
              </p>
            )}
            <p className="text-[11px] text-[color:var(--ui-text-muted)]">
              Presets are personal to you and this grid (this project), stored locally — outside project history and sync.
              Saving with an existing preset name updates it. Widths are captured with the column layout.
            </p>
            <div className="rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]">
              {presetsAll.map(preset => {
                const active = activeId === preset.id;
                const editing = renamingId === preset.id;
                const builtin = !!preset.builtin;
                return (
                  <div
                    key={preset.id}
                    data-glide-preset-row={preset.id}
                    data-preset-active={active ? 'true' : 'false'}
                    className="flex flex-wrap items-center gap-2 px-3 py-2 text-xs"
                  >
                    {editing ? (
                      <>
                        <input
                          type="text"
                          value={renameValue}
                          onChange={e => { setRenameValue(e.target.value); if (presetError) setPresetError(null); }}
                          onKeyDown={e => {
                            if (e.key === 'Enter') { e.preventDefault(); commitRename(); }
                            if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancelRename(); }
                          }}
                          aria-label={`Rename ${preset.name}`}
                          className={`min-w-[140px] flex-1 ${inputCls('sm')}`}
                          autoFocus
                        />
                        <Button variant="solid" size="minimal" onClick={commitRename} disabled={!renameValue.trim()}>
                          Save
                        </Button>
                        <Button variant="subtle" size="minimal" onClick={cancelRename}>
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <span className="flex min-w-0 flex-1 items-center gap-1.5">
                          <span className="truncate font-medium text-[color:var(--ui-text-strong)]">{preset.name}</span>
                          {builtin && (
                            <span className="shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]">
                              Built-in
                            </span>
                          )}
                          {active && (
                            <span className="shrink-0 rounded bg-[var(--ui-item-active-bg)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]">
                              Active
                            </span>
                          )}
                        </span>
                        <Button
                          variant={active ? 'subtle' : 'outline'}
                          size="minimal"
                          onClick={() => model.applyPreset(preset.id)}
                          disabled={active}
                          icon={active ? <Check className="w-3.5 h-3.5 shrink-0" /> : undefined}
                        >
                          {active ? 'Applied' : 'Apply'}
                        </Button>
                        {!builtin && (
                          <>
                            <Button
                              variant="subtle"
                              size="minimal"
                              iconOnly
                              onClick={() => startRename(preset)}
                              aria-label={`Rename ${preset.name}`}
                              title={`Rename ${preset.name}`}
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                              variant="danger-ghost"
                              size="minimal"
                              iconOnly
                              onClick={() => model.deletePreset(preset.id)}
                              aria-label={`Delete ${preset.name}`}
                              title={`Delete ${preset.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
