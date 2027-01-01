import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Columns3 } from 'lucide-react';
import Modal, { ModalFooter } from '../Modal';
import ModalFooterButton from '../ModalFooterButton';
import Button from '../Button';
import { ItemManagerDropdown } from '../DropdownMenu';
import { useCoarseTokens } from '../coarseTokens';
import { useKitTheme } from '../ThemeScope';
import { ALL_COLUMNS_PRESET_ID, type GlideColumnPreset, type GlideColumnViewModel } from './columns';
import { glidePresetNameError, presetListFor } from './columnStore';
import { GlideColumnOrderPanel } from './ColumnOrderPanel';

/**
 * Columns dialog (roadmap 402, RM-433/RM-441): ONE list with a compact
 * View row — the current view trigger opens the shared `ItemManagerDropdown`
 * for selecting built-in/personal views and managing personal ones (create
 * from the current layout, inline rename, delete). Built-ins are protected
 * (selectable only; no rename/delete/duplicate actions). The list below owns
 * search, reset actions, zones, visibility, freeze and grip drag. Rendered by
 * `GlideViewMenu`; hosts can also mount it alone.
 */

export interface GlideCurrentColumnView {
  /** Built-in All + host built-ins + personal presets, in display order. */
  presets: GlideColumnPreset[];
  /** The matched preset id, or null when the live layout matches none. */
  activeId: string | null;
  /** The current view trigger label (`All columns`, custom name, or `Custom`). */
  label: string;
}

/**
 * One shared current-view read for the dialog trigger and the View menu's
 * `Column views` quick-apply submenu: All columns reads active only when the
 * resolved layout is actually All (a stale pointer never wins), a real preset
 * shows its name, and an unmatched layout reads `Custom`.
 */
export function resolveGlideCurrentView(
  model: Pick<GlideColumnViewModel, 'resolved' | 'presets' | 'activePresetId'>,
): GlideCurrentColumnView {
  const presets = presetListFor(model.presets);
  const layout = model.resolved.layout;
  let activeId = model.activePresetId ?? null;
  if (activeId === ALL_COLUMNS_PRESET_ID && layout.mode !== 'all') activeId = null;
  if (activeId === null && layout.mode === 'all') activeId = ALL_COLUMNS_PRESET_ID;
  const active = activeId ? presets.find(preset => preset.id === activeId) ?? null : null;
  if (!active) return { presets, activeId: null, label: 'Custom' };
  return { presets, activeId: active.id, label: active.name };
}

function validateViewName(
  name: string,
  presets: readonly GlideColumnPreset[],
  excludeId: string | null,
): string | null {
  const trimmed = name.trim();
  const lower = trimmed.toLowerCase();
  const builtin = presets.find(preset => preset.builtin && preset.name.trim().toLowerCase() === lower);
  if (builtin && builtin.id !== ALL_COLUMNS_PRESET_ID) {
    return `“${builtin.name}” is reserved for the built-in view.`;
  }
  return glidePresetNameError(trimmed, presets, { excludeId });
}

export interface GlideColumnManagerDialogProps {
  open: boolean;
  onClose: () => void;
  model: GlideColumnViewModel;
  /** Follow the host View menu's surface mode (popout/light grids otherwise
   *  opened a dark modal over a light sheet — R3 #6). Defaults to ambient. */
  theme?: 'light' | 'dark';
}

export function GlideColumnManagerDialog({ open, onClose, model, theme }: GlideColumnManagerDialogProps) {
  const kit = useKitTheme();
  const dropdownTheme = theme ?? kit?.mode ?? 'dark';
  const { specs, resolved, presets, activePresetId, canResetWidths } = model;
  const [query, setQuery] = useState('');
  const [viewMenuOpen, setViewMenuOpen] = useState(false);
  const draftIdRef = useRef<string | null>(null);
  const draftSeqRef = useRef(0);
  const current = useMemo(
    () => resolveGlideCurrentView(model),
    [model.resolved, model.presets, model.activePresetId],
  );
  const hiddenCount = resolved.hiddenCount;
  const visibleCount = resolved.visibleKeys.length;
  const managerItems = useMemo(
    () => current.presets.map(preset => ({
      id: preset.id,
      name: preset.name,
      builtin: !!preset.builtin,
    })),
    [current.presets],
  );

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setViewMenuOpen(false);
    draftIdRef.current = null;
  }, [open]);

  const onViewMenuOpenChange = useCallback((nextOpen: boolean) => {
    setViewMenuOpen(nextOpen);
    if (!nextOpen) draftIdRef.current = null;
  }, []);

  const selectView = useCallback((id: string) => {
    model.applyPreset(id);
  }, [model]);

  const createView = useCallback(() => {
    draftSeqRef.current += 1;
    const id = `draft-view-${Date.now().toString(36)}-${draftSeqRef.current}`;
    draftIdRef.current = id;
    return id;
  }, []);

  const renameView = useCallback((id: string, name: string) => {
    const target = current.presets.find(preset => preset.id === id);
    if (target && (target.builtin || target.id === ALL_COLUMNS_PRESET_ID)) {
      return 'Built-in views cannot be renamed.';
    }
    const isDraft = id === draftIdRef.current && !target;
    const error = validateViewName(name, current.presets, isDraft ? null : id);
    if (error) return error;
    if (isDraft) {
      draftIdRef.current = null;
      model.savePreset(name.trim());
    } else {
      model.renamePreset(id, name.trim());
    }
    return undefined;
  }, [current.presets, model]);

  const deleteView = useCallback((id: string) => {
    const target = current.presets.find(preset => preset.id === id);
    if (!target || target.builtin || id === ALL_COLUMNS_PRESET_ID) return;
    model.deletePreset(id);
  }, [current.presets, model]);

  const { meta, iconButton } = useCoarseTokens();
  const footer = (
    <ModalFooter>
      <span
        style={{ fontSize: meta.mdFs }} className="mr-auto text-[color:var(--ui-text-muted)]"
        data-glide-hidden-count={hiddenCount}
      >
        {hiddenCount > 0
          ? `${hiddenCount} hidden · ${visibleCount} of ${specs.length} columns shown`
          : `${specs.length} column${specs.length === 1 ? '' : 's'} shown`}
      </span>
      <ModalFooterButton variant="hero" onClick={onClose}>Done</ModalFooterButton>
    </ModalFooter>
  );

  const viewTrigger = (
    <Button
      variant="subtle"
      size="minimal"
      theme={dropdownTheme}
      data-glide-current-view-trigger
      data-glide-current-view={current.activeId ?? 'custom'}
      aria-label={`Current view: ${current.label}`}
      title="Column views"
    >
      <span className="max-w-[220px] truncate">{current.label}</span>
      <ChevronDown style={{ width: iconButton.icon, height: iconButton.icon }} className="shrink-0 text-[color:var(--ui-text-faint)]" aria-hidden />
    </Button>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Columns"
      icon={<Columns3 />}
      width="max-w-[640px]"
      theme={theme}
      footer={footer}
    >
      <div className="p-4 sm:p-5 space-y-3" data-glide-column-manager>
        <div className="flex flex-wrap items-center gap-2" data-glide-manager-view>
          <span style={{ fontSize: meta.fs }} className="font-medium text-[color:var(--ui-text-muted)]">View</span>
          <ItemManagerDropdown
            open={viewMenuOpen}
            onClose={onViewMenuOpenChange}
            items={managerItems}
            activeId={current.activeId ?? ''}
            onSelect={selectView}
            onRename={renameView}
            onDelete={deleteView}
            onCreate={createView}
            closeOnSelect
            theme={dropdownTheme}
            label="view"
            header="Column views"
            itemLabel="view"
            trigger={viewTrigger}
          />
        </div>
        <GlideColumnOrderPanel
          model={model}
          query={query}
          onQueryChange={setQuery}
        />
      </div>
    </Modal>
  );
}
