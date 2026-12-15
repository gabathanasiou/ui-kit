import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  Check, Columns3, Eye, Pencil, RotateCcw, Trash2,
} from 'lucide-react';
import Modal, { ModalFooter } from '../Modal';
import ModalFooterButton from '../ModalFooterButton';
import Button from '../Button';
import { inputCls } from '../input';
import { ALL_COLUMNS_PRESET_ID, type GlideColumnPreset, type GlideColumnViewModel } from './columns';
import { glidePresetNameError, presetListFor } from './columnStore';
import { GlideColumnOrderPanel } from './ColumnOrderPanel';

/**
 * Manage columns… dialog (roadmap 402, RM-433): ONE merged Columns page
 * (grouped Always / Frozen / Columns zones, drag grips, visibility checkboxes,
 * hidden rows listed muted in place, search + Save current layout as…) and a
 * list-only Presets tab (apply / rename / delete). Rendered by
 * `GlideViewMenu`; hosts can also mount it alone.
 */

type ManagerTab = 'columns' | 'presets';

export interface GlideColumnManagerDialogProps {
  open: boolean;
  onClose: () => void;
  model: GlideColumnViewModel;
  /** Follow the host View menu's surface mode (popout/light grids otherwise
   *  opened a dark modal over a light sheet — R3 #6). Defaults to ambient. */
  theme?: 'light' | 'dark';
}

export function GlideColumnManagerDialog({ open, onClose, model, theme }: GlideColumnManagerDialogProps) {
  const { specs, resolved, presets, activePresetId, canResetWidths } = model;
  const [tab, setTab] = useState<ManagerTab>('columns');
  const [query, setQuery] = useState('');
  const [saveName, setSaveName] = useState('');
  const [saveError, setSaveError] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [renameError, setRenameError] = useState<string | null>(null);
  const tabRefs = useRef<Record<ManagerTab, HTMLButtonElement | null>>({ columns: null, presets: null });
  const tabsId = useId();
  const activeId = activePresetId ?? (resolved.layout.mode === 'all' ? ALL_COLUMNS_PRESET_ID : null);
  const presetsAll = useMemo(() => presetListFor(presets), [presets]);
  const hiddenCount = resolved.hiddenCount;
  const visibleCount = resolved.visibleKeys.length;

  useEffect(() => {
    if (!open) return;
    setTab('columns');
    setQuery('');
    setSaveName('');
    setSaveError(null);
    setRenamingId(null);
    setRenameValue('');
    setRenameError(null);
  }, [open]);

  const tabs: { id: ManagerTab; label: string }[] = [
    { id: 'columns', label: 'Columns' },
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

  const savePreset = useCallback(() => {
    const name = saveName.trim();
    const error = glidePresetNameError(name, presets, { allowExistingUpdate: true });
    if (error) {
      setSaveError(error);
      return;
    }
    model.savePreset(name);
    setSaveError(null);
    setSaveName('');
  }, [model, presets, saveName]);

  const startRename = useCallback((preset: GlideColumnPreset) => {
    setRenameError(null);
    setRenamingId(preset.id);
    setRenameValue(preset.name);
  }, []);
  const cancelRename = useCallback(() => {
    setRenamingId(null);
    setRenameValue('');
    setRenameError(null);
  }, []);
  const commitRename = useCallback(() => {
    if (!renamingId) return;
    const valid = glidePresetNameError(renameValue, presets, { excludeId: renamingId });
    if (valid) {
      setRenameError(valid);
      return;
    }
    model.renamePreset(renamingId, renameValue.trim());
    setRenameError(null);
    setRenamingId(null);
    setRenameValue('');
  }, [model, presets, renameValue, renamingId]);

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
      title="Manage columns…"
      icon={<Columns3 className="w-4 h-4" />}
      width="max-w-[720px]"
      theme={theme}
      footer={footer}
    >
      <div className="p-4 sm:p-5 space-y-3" data-glide-column-manager data-glide-manager-tab={tab}>
        {/* Columns page actions (kept off the list-only Presets tab) */}
        {tab === 'columns' && (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              onClick={() => model.showAll()}
              disabled={hiddenCount === 0 && resolved.layout.mode === 'all'}
              icon={<Eye className="w-3.5 h-3.5 shrink-0" />}
            >
              Show all columns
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
        )}

        {/* Tablist: ONE Columns page (Columns + Order merged) and Presets */}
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

        {/* Columns page: merged list (search, visibility, order, save-as) */}
        {tab === 'columns' && (
          <GlideColumnOrderPanel
            model={model}
            panelId={`${tabsId}-panel-columns`}
            labelledBy={`${tabsId}-tab-columns`}
            query={query}
            onQueryChange={setQuery}
            presetName={saveName}
            onPresetNameChange={value => { setSaveName(value); if (saveError) setSaveError(null); }}
            presetError={saveError}
            onSavePreset={savePreset}
          />
        )}

        {/* Presets tab: list only (apply / rename / delete) */}
        {tab === 'presets' && (
          <div
            role="tabpanel"
            id={`${tabsId}-panel-presets`}
            aria-labelledby={`${tabsId}-tab-presets`}
            className="space-y-3"
          >
            {renameError && (
              <p
                role="alert"
                data-glide-preset-error
                className="text-[11px] text-[color:var(--ui-danger-text)]"
              >
                {renameError}
              </p>
            )}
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
                          onChange={e => { setRenameValue(e.target.value); if (renameError) setRenameError(null); }}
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
