import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../vendor/glide-data-grid/dist/index.css';
import './playground.css';
import { ThemeScope } from '../../src/index';
import {
  CONTROL_LANE,
  GlideSheet,
  kitGlyphCell,
  kitPickerCell,
  seededTextCell,
  type GlideColumnEditor,
  type GlideSheetApi,
  type GlideSheetColumn,
  type GlideSheetEdit,
} from '../../src/glide';

/* Dedicated Glide touch fixture (RM-550 touch): a fixed-height scrollable
   sheet with plain editable text cells and one painted picker column, mounted
   without the showroom so the spec drives real touch gestures on one grid.

   `?retain=1` passes `clearSelectionOnOutsideClick={false}` — the host keeps
   the selection for an inspector; the default clears it on outside taps.
   `?markers=1` adds the numbered row-marker gutter (with its select-all
   corner) and opens tall enough to render every row; `?theme=dark` switches
   the ambient kit theme. */

interface TouchRow {
  id: string;
  name: string;
  status: string;
  pick: string;
  note: string;
}

const STATUSES = ['Open', 'Hold', 'Done', 'Blocked'];

function makeRows(count = 14): TouchRow[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `r${i + 1}`,
    name: `Row ${i + 1} name`,
    status: `Stage ${i + 1}`,
    pick: STATUSES[i % STATUSES.length],
    note: `Note ${i + 1}`,
  }));
}

const COLUMNS: GlideSheetColumn[] = [
  { key: 'name', label: 'Name', width: 130 },
  { key: 'status', label: 'Status', width: 120 },
  { key: 'pick', label: 'Pick', width: 130 },
  // A single action-only painted glyph (before the last data column so the
  // right-hand grid limit is a normal selectable cell).
  { key: 'action', label: 'Run', width: 60 },
  { key: 'note', label: 'Note', width: 150 },
];

const EDITABLE = new Set(['name', 'status', 'pick', 'note']);
const PARAMS = new URLSearchParams(window.location.search);
const RETAIN_OUTSIDE = PARAMS.get('retain') === '1';
const PIN_MODE = PARAMS.get('pin') === '1';
const MARKERS = PARAMS.get('markers') === '1';
const THEME_MODE = PARAMS.get('theme') === 'dark' ? 'dark' : 'light';
const PINNED_FIRST_ROWS = () => [0, 1];

declare global {
  interface Window {
    __glideTouchFixture?: {
      bounds: (row: number, colKey: string) => { x: number; y: number; width: number; height: number } | null;
      /** Center of the painted picker's chevron lane (the lane owns onOpen). */
      pickerPoint: (row: number, colKey: string) => { x: number; y: number } | null;
      /** Center of a painted column header (column selection). */
      headerPoint: (colKey: string) => { x: number; y: number } | null;
      /** Center of a numbered row-marker gutter cell (row selection). */
      markerPoint: (row: number) => { x: number; y: number } | null;
      /** Center of the top-left select-all corner (markers + header). */
      cornerPoint: () => { x: number; y: number } | null;
      rowCount: () => number;
      /** Resize the fixture's grid viewport (responsive pinning check). */
      setLayout: (next: { width?: number; height?: number }) => void;
    };
  }
}

function GlideTouchFixture() {
  const [rows, setRows] = useState<TouchRow[]>(() => makeRows());
  const [layout, setLayout] = useState(() => (MARKERS ? { width: 680, height: 620 } : { width: 620, height: 320 }));
  const [current, setCurrent] = useState<string>('—');
  const [commits, setCommits] = useState(0);
  const [lastCommit, setLastCommit] = useState('—');
  const [outsideTaps, setOutsideTaps] = useState(0);
  const [actionClicks, setActionClicks] = useState(0);
  const apiRef = useRef<GlideSheetApi | null>(null);

  const gridRows = useMemo(() => rows.map(row => ({
    id: row.id,
    name: row.name,
    status: row.status,
    pick: row.pick,
    note: row.note,
  })), [rows]);

  useEffect(() => {
    const gridGeometry = () => {
      const root = document.querySelector<HTMLElement>('[data-glide-touch-grid]')?.getBoundingClientRect();
      const firstCell = apiRef.current?.getCellBounds(0, 'name');
      if (!root || !firstCell) return null;
      const headerHeight = Math.max(0, firstCell.y - root.top);
      const markerWidth = MARKERS ? Math.max(0, firstCell.x - root.left) : 0;
      return { root, headerHeight, markerWidth };
    };
    window.__glideTouchFixture = {
      bounds: (row, colKey) => apiRef.current?.getCellBounds(row, colKey) ?? null,
      pickerPoint: (row, colKey) => {
        const b = apiRef.current?.getCellBounds(row, colKey);
        if (!b) return null;
        const lane = Math.min(CONTROL_LANE, b.width);
        return { x: b.x + b.width - lane / 2, y: b.y + b.height / 2 };
      },
      headerPoint: colKey => {
        const b = apiRef.current?.getCellBounds(0, colKey);
        const grid = gridGeometry();
        if (!b || !grid) return null;
        return { x: b.x + b.width / 2, y: grid.root.top + grid.headerHeight / 2 };
      },
      markerPoint: row => {
        if (!MARKERS) return null;
        const b = apiRef.current?.getCellBounds(row, 'name');
        const grid = gridGeometry();
        if (!b || !grid) return null;
        return { x: grid.root.left + grid.markerWidth / 2, y: b.y + b.height / 2 };
      },
      cornerPoint: () => {
        if (!MARKERS) return null;
        const grid = gridGeometry();
        if (!grid) return null;
        return {
          x: grid.root.left + grid.markerWidth / 2,
          y: grid.root.top + grid.headerHeight / 2,
        };
      },
      rowCount: () => rows.length,
      setLayout: next => setLayout(prev => ({ ...prev, ...next })),
    };
    return () => { delete window.__glideTouchFixture; };
  }, [rows.length]);

  const openPicker = useCallback((rowIndex: number) => {
    apiRef.current?.openCellEditor(rowIndex, 'pick');
  }, []);

  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>, rowIndex: number) => {
    if (col.key === 'pick') {
      return kitPickerCell({
        value: row.pick,
        label: `Pick for row ${rowIndex + 1}`,
        placeholder: '—',
        onOpen: () => openPicker(rowIndex),
      });
    }
    if (col.key === 'action') {
      return kitGlyphCell({
        icon: 'check',
        label: `Run action for row ${rowIndex + 1}`,
        tone: 'accent',
        lane: 'full',
        onActivate: () => setActionClicks(count => count + 1),
      });
    }
    return seededTextCell(row[col.key] ?? '', { displayData: row[col.key] || '—' });
  }, [openPicker]);

  const getEditor = useCallback((_row: number, colKey: string): GlideColumnEditor | undefined => {
    if (colKey === 'pick') {
      return {
        kind: 'select',
        items: STATUSES.map(value => ({ id: value, label: value })),
        resolveBy: 'label',
        placeholder: 'Pick…',
        panelMinWidth: 200,
      };
    }
    return undefined;
  }, []);

  const onCommit = useCallback((edits: GlideSheetEdit[]) => {
    if (edits.length === 0) return;
    setRows(prev => {
      const next = prev.map(row => ({ ...row }));
      for (const edit of edits) {
        const target = next[edit.row];
        if (target && edit.colKey in target) {
          (target as unknown as Record<string, string>)[edit.colKey] = edit.value;
        }
      }
      return next;
    });
    setCommits(count => count + edits.length);
    setLastCommit(edits.map(edit => `${edit.row + 1}:${edit.colKey}=${edit.value}`).join(', '));
  }, []);

  return (
    <div className="p-4" data-testid="glide-touch-fixture">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <h1 className="text-sm font-semibold">Glide touch fixture</h1>
        <button
          type="button"
          data-testid="glide-touch-outside"
          className="rounded-md border border-[color:var(--ui-border)] px-3 py-2 text-xs"
          onClick={() => setOutsideTaps(count => count + 1)}
        >
          Outside target
        </button>
        <span data-testid="glide-touch-outside-count" className="text-xs">outside taps: {outsideTaps}</span>
        <span data-testid="glide-touch-action-clicks" className="text-xs">action clicks: {actionClicks}</span>
        <span data-testid="glide-touch-current" className="text-xs">current: {current}</span>
        <span data-testid="glide-touch-retain" className="text-xs">retain: {String(RETAIN_OUTSIDE)}</span>
      </div>

      <div className="max-w-full" style={{ width: layout.width }}>
        <GlideSheet
          dataAttr="data-glide-touch-grid"
          columns={COLUMNS}
          rows={gridRows}
          getCellContent={getCellContent}
          getEditor={getEditor}
          onCommit={onCommit}
          editableKeys={EDITABLE}
          apiRef={apiRef}
          selectionKey="pg:glide-touch-fixture"
          height={layout.height}
          scrollable
          baseRowHeight={36}
          baseHeaderHeight={34}
          fontSize={13}
          rowMarkers={MARKERS ? { kind: 'clickable-number', width: 44, startIndex: 1 } : undefined}
          freezeColumns={PIN_MODE ? 2 : 0}
          stickyRowAncestors={PIN_MODE ? PINNED_FIRST_ROWS : undefined}
          clearSelectionOnOutsideClick={!RETAIN_OUTSIDE}
          onCurrentCellChange={cell => setCurrent(cell ? `${cell.row}:${cell.colKey}` : '—')}
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-xs">
        <span data-testid="glide-touch-commits">commits: {commits}</span>
        <span data-testid="glide-touch-last-commit">last: {lastCommit}</span>
      </div>
    </div>
  );
}

createRoot(document.getElementById('glide-touch-fixture-root')!).render(
  <React.StrictMode>
    <ThemeScope mode={THEME_MODE} accent="emerald" surface="accent">
      <GlideTouchFixture />
    </ThemeScope>
  </React.StrictMode>,
);
