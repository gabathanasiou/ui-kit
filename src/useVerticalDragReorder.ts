"use client";
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  DRAG_ACTIVATION_DISTANCE,
  isDragActivated,
  nearestDragTarget,
  verticalDragTransforms,
  type DragReorderGeometryRow,
} from './dragReorder';

/**
 * Reusable vertical list drag-reorder with native Pointer Events (RM-433) —
 * no drag library. Mirrors the CallTimes modal grip interaction: 4px
 * activation distance, whole-row translate, one drop commit, Escape cancels.
 *
 * - Only the grip receives `onPointerDown` (`DragGrip` sets `touch-action:
 *   none` on the grip alone, so touch scrolling elsewhere in the row works).
 * - Rows reorder only inside their own `zone`; `draggable: false` rows are
 *   pinned and never dragged or dropped onto.
 * - `onReorder(key, overKey)` fires exactly ONCE on drop when the slot changed.
 *   Escape / pointercancel / lost capture restore with no commit.
 */
export interface VerticalDragReorderRow {
  key: string;
  zone: string;
  /** Default true; pass false for pinned/immovable rows. */
  draggable?: boolean;
}

export interface UseVerticalDragReorderOptions {
  rows: readonly VerticalDragReorderRow[];
  /** Return the row element for a key (a ref map lookup). */
  rowElement: (key: string) => HTMLElement | null;
  /** Called once on drop when the dragged row lands on a different row. */
  onReorder: (key: string, overKey: string) => void;
}

export interface VerticalDragGripProps {
  onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => void;
}

export interface UseVerticalDragReorderResult {
  draggingKey: string | null;
  overKey: string | null;
  gripProps: (key: string) => VerticalDragGripProps;
  /** Inline transform/z-index for a row while a drag is active. */
  rowStyle: (key: string) => React.CSSProperties | undefined;
}

interface PendingDrag {
  pointerId: number;
  key: string;
  grip: HTMLButtonElement;
  startX: number;
  startY: number;
  rows: readonly VerticalDragReorderRow[];
  activated: boolean;
  geometry: DragReorderGeometryRow[] | null;
  doc: Document | null;
  prevUserSelect: string;
  onMove: (e: PointerEvent) => void;
  onUp: (e: PointerEvent) => void;
  onCancel: (e: PointerEvent) => void;
  onKey: (e: KeyboardEvent) => void;
  onLost: () => void;
}

interface ActiveDrag {
  key: string;
  overKey: string;
  deltaY: number;
  geometry: DragReorderGeometryRow[];
}

export function useVerticalDragReorder({
  rows,
  rowElement,
  onReorder,
}: UseVerticalDragReorderOptions): UseVerticalDragReorderResult {
  const rowsRef = useRef(rows);
  rowsRef.current = rows;
  const rowElementRef = useRef(rowElement);
  rowElementRef.current = rowElement;
  const onReorderRef = useRef(onReorder);
  onReorderRef.current = onReorder;
  const pendingRef = useRef<PendingDrag | null>(null);
  const [drag, setDrag] = useState<ActiveDrag | null>(null);

  const cleanup = useCallback((p: PendingDrag) => {
    const win = p.grip.ownerDocument.defaultView ?? window;
    win.removeEventListener('pointermove', p.onMove, true);
    win.removeEventListener('pointerup', p.onUp, true);
    win.removeEventListener('pointercancel', p.onCancel, true);
    win.removeEventListener('keydown', p.onKey, true);
    p.grip.removeEventListener('lostpointercapture', p.onLost);
    if (p.activated && p.doc) p.doc.body.style.userSelect = p.prevUserSelect;
    try {
      if (p.grip.hasPointerCapture(p.pointerId)) p.grip.releasePointerCapture(p.pointerId);
    } catch { /* pointer may already be gone */ }
    if (pendingRef.current === p) pendingRef.current = null;
    setDrag(null);
  }, []);

  useEffect(() => () => {
    const p = pendingRef.current;
    if (p) cleanup(p);
  }, [cleanup]);

  const gripProps = useCallback((key: string): VerticalDragGripProps => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (pendingRef.current) return;
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      const row = rowsRef.current.find(r => r.key === key);
      if (!row || row.draggable === false) return;
      const grip = e.currentTarget;
      const doc = grip.ownerDocument;
      const win = doc.defaultView ?? window;
      try { grip.focus({ preventScroll: true }); } catch { /* focus is optional */ }

      const p = {
        pointerId: e.pointerId,
        key,
        grip,
        startX: e.clientX,
        startY: e.clientY,
        rows: rowsRef.current,
        activated: false,
        geometry: null,
        doc: null,
        prevUserSelect: '',
      } as PendingDrag;

      p.onMove = (ev: PointerEvent) => {
        if (pendingRef.current !== p || ev.pointerId !== p.pointerId) return;
        const dx = ev.clientX - p.startX;
        const dy = ev.clientY - p.startY;
        if (!p.activated) {
          if (!isDragActivated(dx, dy, DRAG_ACTIVATION_DISTANCE)) return;
          const geometry: DragReorderGeometryRow[] = p.rows.map(r => {
            const draggable = r.draggable !== false;
            if (!draggable) return { key: r.key, zone: r.zone, draggable: false, top: 0, height: 0 };
            const rect = rowElementRef.current(r.key)?.getBoundingClientRect();
            return {
              key: r.key,
              zone: r.zone,
              draggable: true,
              top: rect?.top ?? 0,
              height: rect?.height ?? 0,
            };
          });
          const activeRow = geometry.find(r => r.key === p.key);
          if (!activeRow || activeRow.height <= 0) { cleanup(p); return; }
          p.activated = true;
          p.geometry = geometry;
          p.doc = doc;
          p.prevUserSelect = doc.body.style.userSelect;
          doc.body.style.userSelect = 'none';
        }
        ev.preventDefault();
        const geometry = p.geometry!;
        const activeRow = geometry.find(r => r.key === p.key)!;
        const activeCenter = activeRow.top + activeRow.height / 2 + (ev.clientY - p.startY);
        const overKey = nearestDragTarget(geometry, p.key, activeCenter) ?? p.key;
        setDrag({ key: p.key, overKey, deltaY: ev.clientY - p.startY, geometry });
      };

      p.onUp = (ev: PointerEvent) => {
        if (pendingRef.current !== p || ev.pointerId !== p.pointerId) return;
        if (!p.activated) { cleanup(p); return; }
        ev.preventDefault();
        const geometry = p.geometry!;
        const activeRow = geometry.find(r => r.key === p.key);
        const overKey = activeRow
          ? nearestDragTarget(geometry, p.key, activeRow.top + activeRow.height / 2 + (ev.clientY - p.startY)) ?? p.key
          : p.key;
        const key = p.key;
        cleanup(p);
        if (overKey !== key) onReorderRef.current(key, overKey);
      };

      p.onCancel = (ev: PointerEvent) => {
        if (pendingRef.current !== p || ev.pointerId !== p.pointerId) return;
        cleanup(p);
      };

      p.onKey = (ev: KeyboardEvent) => {
        if (ev.key !== 'Escape' || pendingRef.current !== p) return;
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        cleanup(p);
      };

      p.onLost = () => {
        if (pendingRef.current === p) cleanup(p);
      };

      pendingRef.current = p;
      win.addEventListener('pointermove', p.onMove, true);
      win.addEventListener('pointerup', p.onUp, true);
      win.addEventListener('pointercancel', p.onCancel, true);
      win.addEventListener('keydown', p.onKey, true);
      grip.addEventListener('lostpointercapture', p.onLost);
      try { grip.setPointerCapture(e.pointerId); } catch { /* synthetic pointers */ }
    },
  }), [cleanup]);

  const rowStyle = useCallback((key: string): React.CSSProperties | undefined => {
    if (!drag) return undefined;
    const activeRow = drag.geometry.find(r => r.key === drag.key);
    if (!activeRow) return undefined;
    if (key === drag.key) {
      return {
        transform: `translateY(${Math.round(drag.deltaY)}px)`,
        transition: 'none',
        zIndex: 30,
        position: 'relative',
      };
    }
    const transforms = verticalDragTransforms(
      drag.geometry,
      drag.key,
      drag.overKey,
      drag.deltaY,
      activeRow.height,
    );
    const t = transforms.get(key);
    if (!t || t.kind !== 'shifted') return undefined;
    return {
      transform: `translateY(${Math.round(t.translateY)}px)`,
      transition: 'transform 160ms ease',
      position: 'relative',
      zIndex: 1,
    };
  }, [drag]);

  return {
    draggingKey: drag?.key ?? null,
    overKey: drag?.overKey ?? null,
    gripProps,
    rowStyle,
  };
}
