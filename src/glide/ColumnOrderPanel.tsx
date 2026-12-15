"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lock, Pin, PinOff, Search, X } from 'lucide-react';
import Button from '../Button';
import Checkbox from '../Checkbox';
import DragGrip from '../DragGrip';
import { inputCls } from '../input';
import { useVerticalDragReorder } from '../useVerticalDragReorder';
import {
  glideColumnReorderTargetIndex,
  glideColumnZoneKeys,
  glideColumnZones,
  nextGlideColumnMove,
  type GlideColumnLayout,
  type GlideColumnViewModel,
  type GlideColumnZoneGroup,
} from './columns';
import { searchGlideColumns } from './columnStore';

/**
 * The merged Columns page of the Manage columns… dialog (RM-433): ALL columns
 * (hidden ones included) in grouped Always / Frozen / Columns zones, with the
 * Order interface's grip drag (ArrowUp/Down keyboard + Escape cancel) plus a
 * visibility checkbox on every non-locked row and the "Save current layout as…"
 * form. The Presets tab only lists presets (apply / rename / delete).
 */
export interface GlideColumnOrderPanelProps {
  model: GlideColumnViewModel;
  panelId: string;
  labelledBy: string;
  query: string;
  onQueryChange: (value: string) => void;
  presetName: string;
  onPresetNameChange: (value: string) => void;
  presetError: string | null;
  onSavePreset: () => void;
}

interface PendingFallback {
  key: string;
  /** Fixed destination index in the column's zone (never the moving target
   *  key — its index shifts as the dragged row crosses it). */
  targetIndex: number;
  /** Layout object for which a step has already been issued. */
  lastLayout: GlideColumnLayout | null;
  /** Zone index before the last step, so a host that fails to advance stops. */
  lastIndex: number | null;
}

export function GlideColumnOrderPanel({
  model,
  panelId,
  labelledBy,
  query,
  onQueryChange,
  presetName,
  onPresetNameChange,
  presetError,
  onSavePreset,
}: GlideColumnOrderPanelProps) {
  const { resolved, moveColumn, reorderColumn } = model;
  const searchRef = useRef<HTMLInputElement>(null);
  const lockedSet = useMemo(() => new Set(resolved.lockedKeys), [resolved.lockedKeys]);
  const frozenSet = useMemo(() => new Set(resolved.frozenKeys), [resolved.frozenKeys]);
  const visibleCount = resolved.visibleKeys.length;

  const zones = useMemo<GlideColumnZoneGroup[]>(() => glideColumnZones(resolved), [resolved]);
  const filteredZones = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return zones;
    const matched = new Set(
      searchGlideColumns(resolved.ordered.map(item => item.spec), query).map(spec => spec.key),
    );
    return zones
      .map(group => ({ ...group, columns: group.columns.filter(item => matched.has(item.spec.key)) }))
      .filter(group => group.columns.length > 0);
  }, [zones, resolved.ordered, query]);

  const canMove = useCallback((key: string, direction: -1 | 1): boolean => {
    if (lockedSet.has(key)) return false;
    const zoneKeys = glideColumnZoneKeys(resolved, key);
    const index = zoneKeys.indexOf(key);
    const target = index + direction;
    return index >= 0 && target >= 0 && target < zoneKeys.length;
  }, [lockedSet, resolved]);

  const rowRefs = useRef(new Map<string, HTMLDivElement>());
  const gripRefs = useRef(new Map<string, HTMLButtonElement>());
  const getRowElement = useCallback((key: string) => rowRefs.current.get(key) ?? null, []);

  /* Drop commit: hosts with the optional `reorderColumn` get ONE call. Hosts
     on the older surface fall back to adjacent `moveColumn` steps toward a
     FIXED numeric destination index — the target key's index moves as rows
     cross, so comparing keys oscillated forever (audit P1). The step loop
     terminates on arrival and also stops if a host fails to advance. */
  const [pendingFallback, setPendingFallback] = useState<PendingFallback | null>(null);
  const handleReorder = useCallback((key: string, overKey: string) => {
    if (reorderColumn) {
      reorderColumn(key, overKey);
      return;
    }
    const targetIndex = glideColumnReorderTargetIndex(resolved, key, overKey);
    if (targetIndex < 0) return;
    setPendingFallback({ key, targetIndex, lastLayout: null, lastIndex: null });
  }, [reorderColumn, resolved]);
  useEffect(() => {
    if (!pendingFallback) return;
    if (pendingFallback.lastLayout === resolved.layout) return;
    const zoneKeys = glideColumnZoneKeys(resolved, pendingFallback.key);
    const from = zoneKeys.indexOf(pendingFallback.key);
    if (from < 0) {
      setPendingFallback(null);
      return;
    }
    if (pendingFallback.lastIndex !== null && from === pendingFallback.lastIndex) {
      /* The host did not advance the column (no-op/unsupported) — stop rather
         than re-issuing the same step forever. */
      setPendingFallback(null);
      return;
    }
    const direction = nextGlideColumnMove(resolved, pendingFallback.key, pendingFallback.targetIndex);
    if (direction === 0) {
      setPendingFallback(null);
      return;
    }
    setPendingFallback({ ...pendingFallback, lastLayout: resolved.layout, lastIndex: from });
    moveColumn(pendingFallback.key, direction);
  }, [pendingFallback, resolved, moveColumn]);

  const [focusAfterMove, setFocusAfterMove] = useState<string | null>(null);
  useEffect(() => {
    if (!focusAfterMove) return;
    const grip = gripRefs.current.get(focusAfterMove);
    if (!grip) {
      setFocusAfterMove(null);
      return;
    }
    grip.focus({ preventScroll: true });
    setFocusAfterMove(null);
  }, [focusAfterMove, resolved.visibleKeys]);

  const dragRows = useMemo(() => filteredZones.flatMap(group =>
    group.columns.map(item => ({
      key: item.spec.key,
      zone: group.zone,
      draggable: !lockedSet.has(item.spec.key),
    })),
  ), [filteredZones, lockedSet]);
  const drag = useVerticalDragReorder({
    rows: dragRows,
    rowElement: getRowElement,
    onReorder: handleReorder,
  });

  return (
    <div
      role="tabpanel"
      id={panelId}
      aria-labelledby={labelledBy}
      className="space-y-3"
    >
      <p className="text-[11px] text-[color:var(--ui-text-muted)]">
        Drag the grip to reorder within a zone, or focus it and press ↑/↓. Check a column to show it; hidden columns stay listed here in place. Escape cancels a drag.
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[180px] flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]" aria-hidden />
          <input
            ref={searchRef}
            type="text"
            inputMode="search"
            value={query}
            onChange={e => onQueryChange(e.target.value)}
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
              onClick={() => { onQueryChange(''); searchRef.current?.focus(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Save current layout as… lives on the Columns page (accessible whenever
          the tab is open); Presets stays list-only. */}
      <div className="rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-band)] p-2.5 space-y-2" data-glide-save-preset>
        <div className="flex flex-wrap items-end gap-2">
          <label className="min-w-[180px] flex-1">
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]">
              Save current layout as…
            </span>
            <input
              type="text"
              value={presetName}
              onChange={e => onPresetNameChange(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); onSavePreset(); } }}
              placeholder="e.g. Essential columns"
              aria-label="Preset name"
              className={`w-full ${inputCls('sm')}`}
              data-glide-preset-name
            />
          </label>
          <Button
            variant="solid"
            onClick={onSavePreset}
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
          Presets are personal to you and this grid (this project), stored locally — outside project history and sync. Saving with an existing preset name updates it. Widths are captured with the column layout.
        </p>
      </div>

      <div className="max-h-[min(46vh,440px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]" data-glide-column-list>
        {filteredZones.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]" data-glide-column-search-empty>
            {query.trim() ? `No columns match “${query.trim()}”.` : 'No columns.'}
          </p>
        ) : filteredZones.map(group => (
          <React.Fragment key={group.zone}>
            <div
              data-glide-zone={group.zone}
              className="bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]"
            >
              {group.label}
            </div>
            {group.columns.map(item => {
              const key = item.spec.key;
              const label = item.spec.label;
              const visible = item.visible;
              const locked = lockedSet.has(key);
              const frozen = frozenSet.has(key);
              const hideDisabled = visible && visibleCount <= 1;
              const dragging = drag.draggingKey === key;
              return (
                <div
                  key={key}
                  ref={node => {
                    if (node) rowRefs.current.set(key, node);
                    else rowRefs.current.delete(key);
                  }}
                  data-glide-order-row={key}
                  data-glide-column-row={key}
                  data-column-zone={group.zone}
                  data-column-visible={visible ? 'true' : 'false'}
                  data-dragging={dragging ? 'true' : undefined}
                  data-drop-target={drag.draggingKey && drag.overKey === key ? 'true' : undefined}
                  style={drag.rowStyle(key)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${
                    dragging
                      ? 'z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]'
                      : !visible ? 'opacity-60' : ''
                  }`}
                >
                  {locked ? (
                    <span className="w-6 shrink-0" aria-hidden />
                  ) : (
                    <DragGrip
                      ref={node => {
                        if (node) gripRefs.current.set(key, node);
                        else gripRefs.current.delete(key);
                      }}
                      label={label}
                      {...drag.gripProps(key)}
                      onKeyDown={e => {
                        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
                        e.preventDefault();
                        e.stopPropagation();
                        const direction = e.key === 'ArrowUp' ? -1 : 1;
                        if (!canMove(key, direction)) return;
                        moveColumn(key, direction);
                        setFocusAfterMove(key);
                      }}
                    />
                  )}
                  {locked ? (
                    <span className="flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]">
                      <span className="truncate" title={label}>{label}</span>
                      {item.spec.group && (
                        <span className="shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]">{item.spec.group}</span>
                      )}
                    </span>
                  ) : (
                    <Checkbox
                      variant="plain"
                      checked={visible}
                      disabled={hideDisabled}
                      onChange={checked => model.toggleColumn(key, checked)}
                      label={(
                        <span className="flex min-w-0 items-center gap-1.5">
                          <span className={`truncate ${visible ? 'text-[color:var(--ui-text-strong)]' : 'text-[color:var(--ui-text-muted)]'}`} title={label}>{label}</span>
                          {item.spec.group && (
                            <span className="shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]">{item.spec.group}</span>
                          )}
                          {!visible && (
                            <span className="shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]">
                              Hidden
                            </span>
                          )}
                        </span>
                      )}
                      labelClassName="min-w-0 flex-1 text-left"
                      className="min-w-0 flex-1"
                    />
                  )}
                  {locked ? (
                    <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]">
                      <Lock className="w-3 h-3" /> Pinned
                    </span>
                  ) : item.spec.identity && (
                    <Button
                      variant="subtle"
                      size="minimal"
                      iconOnly
                      active={frozen}
                      disabled={!visible}
                      onClick={() => model.setFrozen(key, !frozen)}
                      aria-label={frozen ? `Unfreeze ${label}` : `Freeze ${label}`}
                      title={frozen ? `Unfreeze ${label}` : `Freeze ${label}`}
                    >
                      {frozen ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
                    </Button>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
