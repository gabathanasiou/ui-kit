import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GlideSheet, kitActionFieldCell, textCell, type GlideSheetApi } from '../../src/glide/index';
import type { GridCell } from '@glideapps/glide-data-grid';

interface StickyDemoApi {
  cellBounds: (row: number, colKey: string) => { x: number; y: number; width: number; height: number } | null;
}
declare global {
  interface Window { __glideStickyDemo?: StickyDemoApi }
}

/* Roadmap 463 fixture: merged heading spans, an entirely inert row, an inert
   cell inside a selectable row, an inert action control, and normal cells
   for GEORGE → Qty. Coordinates are fixed (col 100px, row 30px, header 30px)
   so the spec can click cells directly. */

const COLUMNS = [
  { key: 'a', label: 'A', width: 100 },
  { key: 'b', label: 'B', width: 100 },
  { key: 'c', label: 'C', width: 100 },
  { key: 'd', label: 'D', width: 100 },
  { key: 'e', label: 'E', width: 100 },
];

const INITIAL_ROWS: Record<string, string>[] = [
  { key: 'h0', a: 'Producers', b: '', c: '', d: 'Disabled action', e: 'Fringes' },
  { key: 'inert', a: 'Inert A', b: 'Inert B', c: 'Inert C', d: 'Inert D', e: 'Inert E' },
  { key: 'line', a: 'GEORGE', b: 'Qty', c: 'Rate', d: 'Inert cell', e: 'Total' },
  { key: 'below', a: 'Below span', b: '', c: '', d: 'Mid', e: 'End' },
  { key: 'under', a: 'Start', b: 'Target', c: 'Cell', d: 'Four', e: 'Five' },
  { key: 'tail', a: 'Inert tail', b: 'Tail B', c: 'Tail C', d: 'Tail D', e: 'Tail E' },
];

const EDITABLE = new Set(['a', 'b', 'c', 'd', 'e']);

export function InertNavigationDemo() {
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [commits, setCommits] = useState<string[]>([]);
  const [actionClicks, setActionClicks] = useState(0);
  const memoColumns = useMemo(() => COLUMNS, []);

  const getCellContent = (col: { key: string }, row: Record<string, string>, rowIndex: number): GridCell => {
    const key = row.key;
    // Entirely inert row — every cell displays content but is not a stop.
    if (key === 'inert') return textCell(row[col.key] ?? '', { selectable: false });
    // Trailing row: columns A and E are inert, proving range-to-edge scans
    // skip the row on an inert anchor column before expanding across the row.
    if (key === 'tail' && (col.key === 'a' || col.key === 'e')) return textCell(row[col.key] ?? '', { selectable: false });
    // Merged friendly heading span across A–C (every member reports the span).
    if (key === 'h0' && (col.key === 'a' || col.key === 'b' || col.key === 'c')) {
      return textCell(row.a, { span: [0, 2], role: 'structural', readonly: true, allowOverlay: false });
    }
    if (key === 'h0' && col.key === 'd') {
      return kitActionFieldCell({
        value: row.d,
        role: 'action',
        readonly: true,
        allowOverlay: false,
        selectable: false,
        action: { icon: 'info', label: 'Disabled info', onActivate: () => setActionClicks(n => n + 1) },
      });
    }
    if (key === 'line' && col.key === 'd') {
      return textCell(row.d, { selectable: false });
    }
    if (key === 'below' && (col.key === 'a' || col.key === 'b' || col.key === 'c')) {
      return textCell(row.a, { span: [0, 2], role: 'structural', readonly: true, allowOverlay: false });
    }
    void rowIndex;
    return textCell(row[col.key] ?? '');
  };

  return (
    <div className="flex flex-col gap-2" data-testid="inert-demo-inner">
      <div data-testid="inert-grid" className="inline-block w-max" style={{ width: 520 }}>
        <GlideSheet
          columns={memoColumns}
          rows={rows}
          getCellContent={getCellContent}
          onCommit={edits => {
            setCommits(prev => [...prev, ...edits.map(edit => `${edit.row}:${edit.colKey}`)]);
            setRows(prev => prev.map((row, index) => {
              const matched = edits.filter(edit => edit.row === index);
              if (matched.length === 0) return row;
              const next = { ...row };
              for (const edit of matched) next[edit.colKey] = edit.value;
              return next;
            }));
          }}
          editableKeys={EDITABLE}
          selectionKey="pg:glide-inert"
          baseRowHeight={30}
          baseHeaderHeight={30}
          scrollable
          fillHandle
          height={210}
        />
      </div>
      <div className="flex flex-wrap gap-x-4 text-[11px] text-[color:var(--ui-text-muted)]">
        <span data-testid="inert-commits">{commits.join(',') || 'no commits'}</span>
        <span data-testid="inert-action-clicks">{actionClicks}</span>
        <span data-testid="inert-rows">{rows.map(row => row.key === 'line' ? `line:${row.a}/${row.b}` : row.key).join('|')}</span>
      </div>
    </div>
  );
}

/* Roadmap 472 fixture: sticky category/account ancestors. Rows are flat and
   host-owned; the host returns the ancestor row indexes for the top visible
   row so the fork pins them under the column headers. */
type StickyDemoRow = {
  key: string;
  kind: 'category' | 'account' | 'line';
  catId: string;
  accId: string;
  label: string;
  amount: string;
};

function buildStickyDemoRows(): StickyDemoRow[] {
  const rows: StickyDemoRow[] = [];
  const add = (kind: StickyDemoRow['kind'], id: string, label: string, catId: string, accId = '') => {
    rows.push({ key: id, kind, catId, accId, label, amount: '' });
  };
  add('category', 'c1', '1000 Above the Line', 'c1');
  add('account', 'a1', '1100 Story & Rights', 'c1', 'a1');
  for (let i = 1; i <= 5; i++) add('line', `a1-${i}`, `A1 line ${i}`, 'c1', 'a1');
  add('account', 'a2', '1200 Producers', 'c1', 'a2');
  for (let i = 1; i <= 5; i++) add('line', `a2-${i}`, `A2 line ${i}`, 'c1', 'a2');
  add('category', 'c2', '2000 Below the Line', 'c2');
  add('account', 'b1', '2100 Cast', 'c2', 'b1');
  for (let i = 1; i <= 5; i++) add('line', `b1-${i}`, `B1 line ${i}`, 'c2', 'b1');
  return rows;
}

const STICKY_DEMO_ROWS = buildStickyDemoRows();

function stickyDemoAncestors(topRow: number): number[] {
  const top = STICKY_DEMO_ROWS[topRow];
  if (!top) return [];
  const out: number[] = [];
  const catIndex = STICKY_DEMO_ROWS.findIndex(r => r.kind === 'category' && r.key === top.catId);
  if (catIndex >= 0) out.push(catIndex);
  if (top.kind !== 'category') {
    const accIndex = STICKY_DEMO_ROWS.findIndex(r => r.kind === 'account' && r.key === top.accId);
    if (accIndex >= 0 && accIndex !== catIndex) out.push(accIndex);
  }
  return out;
}

function stickyDemoPush(pinnedRow: number): number | undefined {
  const pinned = STICKY_DEMO_ROWS[pinnedRow];
  if (!pinned || pinned.kind === 'line') return undefined;
  for (let index = pinnedRow + 1; index < STICKY_DEMO_ROWS.length; index++) {
    const row = STICKY_DEMO_ROWS[index];
    if (row.kind === 'category') return index;
    if (pinned.kind === 'account' && row.kind === 'account') return index;
  }
  return undefined;
}

export function StickyRowsDemo() {
  const [clicked, setClicked] = useState('none');
  const apiRef = useRef<GlideSheetApi | null>(null);
  const columns = useMemo(() => [
    { key: 'item', label: 'Item', width: 200 },
    { key: 'amount', label: 'Amount', width: 400 },
  ], []);
  useEffect(() => {
    window.__glideStickyDemo = {
      cellBounds(row, colKey) {
        const b = apiRef.current?.getCellBounds(row, colKey);
        return b ? { x: b.x, y: b.y, width: b.width, height: b.height } : null;
      },
    };
    return () => { delete window.__glideStickyDemo; };
  }, []);
  return (
    <div className="flex flex-col gap-2" data-testid="sticky-demo-inner">
      <div data-testid="sticky-grid" className="inline-block w-max" style={{ width: 320 }}>
        <GlideSheet
          columns={columns}
          rows={STICKY_DEMO_ROWS}
          getCellContent={(col, row) => {
            if (col.key === 'item') {
              return textCell(row.label, {
                role: row.kind === 'line' ? undefined : 'structural',
                readonly: row.kind !== 'line',
                allowOverlay: row.kind === 'line',
              });
            }
            return textCell(row.kind === 'line' ? String(row.label.split(' ').pop()) : '', { readonly: true, allowOverlay: false });
          }}
          onCommit={() => undefined}
          editableKeys={new Set(['item'])}
          stickyRowAncestors={stickyDemoAncestors}
          stickyRowPush={stickyDemoPush}
          onCellClick={cell => setClicked(`${cell[0]}:${cell[1]}`)}
          apiRef={apiRef}
          selectionKey="pg:glide-sticky"
          baseRowHeight={30}
          baseHeaderHeight={30}
          scrollable
          smoothScroll
          height={180}
        />
      </div>
      <span data-testid="sticky-clicks" className="text-[11px] text-[color:var(--ui-text-muted)]">clicked: {clicked}</span>
    </div>
  );
}
