import React, { useMemo, useState } from 'react';
import { GlideSheet, kitActionFieldCell, textCell } from '../../src/glide/index';
import type { GridCell } from '@glideapps/glide-data-grid';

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
          height={180}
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
