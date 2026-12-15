"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Lock, Pin, PinOff } from 'lucide-react';
import Button from '../Button';
import DragGrip from '../DragGrip';
import { useVerticalDragReorder } from '../useVerticalDragReorder';
import type { GlideColumnLayout, GlideColumnViewModel, ResolvedGlideColumn } from './columns';

/**
 * Order tab of the Manage Columns dialog (RM-402, RM-429): visible columns in
 * locked / frozen / rest zones. Grip drag reorders inside a zone only (pinned
 * rows are inert, cross-zone drops are ignored) and commits once on drop.
 * ArrowUp / ArrowDown on the focused grip is the keyboard alternative; Escape
 * cancels an active drag without committing.
 */
export interface GlideColumnOrderPanelProps {
  model: GlideColumnViewModel;
  orderedItems: readonly ResolvedGlideColumn[];
  panelId: string;
  labelledBy: string;
}

interface PendingFallback {
  key: string;
  overKey: string;
  lastLayout: GlideColumnLayout | null;
}

export function GlideColumnOrderPanel({
  model,
  orderedItems,
  panelId,
  labelledBy,
}: GlideColumnOrderPanelProps) {
  const { resolved, moveColumn, reorderColumn } = model;
  const frozenSet = useMemo(() => new Set(resolved.frozenKeys), [resolved.frozenKeys]);
  const lockedSet = useMemo(() => new Set(resolved.lockedKeys), [resolved.lockedKeys]);
  const zoneOf = useCallback((item: ResolvedGlideColumn): string =>
    lockedSet.has(item.spec.key) ? 'locked' : frozenSet.has(item.spec.key) ? 'frozen' : 'rest',
  [lockedSet, frozenSet]);
  const zoneCounts = useMemo(() => {
    const counts: Record<string, number> = { locked: 0, frozen: 0, rest: 0 };
    for (const item of orderedItems) counts[zoneOf(item)] += 1;
    return counts;
  }, [orderedItems, zoneOf]);
  const canMove = useCallback((item: ResolvedGlideColumn, direction: -1 | 1): boolean => {
    if (lockedSet.has(item.spec.key)) return false;
    const zone = zoneOf(item);
    const zoneItems = orderedItems.filter(i => zoneOf(i) === zone);
    const index = zoneItems.findIndex(i => i.spec.key === item.spec.key);
    const target = index + direction;
    return target >= 0 && target < zoneItems.length;
  }, [orderedItems, lockedSet, zoneOf]);

  const rowRefs = useRef(new Map<string, HTMLDivElement>());
  const gripRefs = useRef(new Map<string, HTMLButtonElement>());
  const getRowElement = useCallback((key: string) => rowRefs.current.get(key) ?? null, []);

  /* Single-commit drop: hosts implementing the optional `reorderColumn` get
     ONE model call. Hosts on the v0.2.25 surface fall back to adjacent
     `moveColumn` steps (one per resolved layout) so drag still works without
     an app edit. */
  const [pendingFallback, setPendingFallback] = useState<PendingFallback | null>(null);
  const handleReorder = useCallback((key: string, overKey: string) => {
    if (reorderColumn) {
      reorderColumn(key, overKey);
      return;
    }
    setPendingFallback({ key, overKey, lastLayout: null });
  }, [reorderColumn]);
  useEffect(() => {
    if (!pendingFallback) return;
    if (pendingFallback.lastLayout === resolved.layout) return;
    const locked = new Set(resolved.lockedKeys);
    const frozen = new Set(resolved.frozenKeys);
    const zoneFor = (k: string) => locked.has(k) ? 'locked' : frozen.has(k) ? 'frozen' : 'rest';
    const zone = zoneFor(pendingFallback.key);
    const zoneKeys = resolved.visibleKeys.filter(k => zoneFor(k) === zone);
    const from = zoneKeys.indexOf(pendingFallback.key);
    const to = zoneKeys.indexOf(pendingFallback.overKey);
    if (from < 0 || to < 0 || from === to) {
      setPendingFallback(null);
      return;
    }
    setPendingFallback(prev => prev ? { ...prev, lastLayout: resolved.layout } : prev);
    moveColumn(pendingFallback.key, to > from ? 1 : -1);
  }, [pendingFallback, resolved, moveColumn]);

  const [focusAfterMove, setFocusAfterMove] = useState<string | null>(null);
  useEffect(() => {
    if (!focusAfterMove) return;
    const grip = gripRefs.current.get(focusAfterMove);
    if (!grip) return;
    grip.focus({ preventScroll: true });
    setFocusAfterMove(null);
  }, [focusAfterMove, resolved.visibleKeys]);

  const dragRows = useMemo(() => orderedItems.map(item => ({
    key: item.spec.key,
    zone: zoneOf(item),
    draggable: !lockedSet.has(item.spec.key),
  })), [orderedItems, zoneOf, lockedSet]);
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
        Drag the grip to reorder within a zone, or focus it and press ↑/↓. Frozen identity columns stay pinned to the leading edge; use the pin to freeze or unfreeze. Escape cancels a drag.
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
          const dragging = drag.draggingKey === key;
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
                ref={node => {
                  if (node) rowRefs.current.set(key, node);
                  else rowRefs.current.delete(key);
                }}
                data-glide-order-row={key}
                data-column-zone={zone}
                data-dragging={dragging ? 'true' : undefined}
                data-drop-target={drag.draggingKey && drag.overKey === key ? 'true' : undefined}
                style={drag.rowStyle(key)}
                className={`flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${dragging ? 'z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]' : ''}`}
              >
                <DragGrip
                  ref={node => {
                    if (node) gripRefs.current.set(key, node);
                    else gripRefs.current.delete(key);
                  }}
                  label={label}
                  disabled={locked}
                  title={locked ? 'Pinned — cannot be reordered' : 'Drag to reorder'}
                  {...(locked ? {} : drag.gripProps(key))}
                  onKeyDown={e => {
                    if (locked) return;
                    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
                    e.preventDefault();
                    e.stopPropagation();
                    const direction = e.key === 'ArrowUp' ? -1 : 1;
                    if (!canMove(item, direction)) return;
                    moveColumn(key, direction);
                    setFocusAfterMove(key);
                  }}
                />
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
  );
}
