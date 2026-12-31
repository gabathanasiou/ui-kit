import React, { useCallback, useMemo, useState } from 'react';
import { Seg } from '../../src/index';
import {
  GlideSheet,
  glideVerticalMetrics,
  seededTextCell,
  useGlideTheme,
  type GlideSheetColumn,
  type GlideSheetEdit,
} from '../../src/glide';

/** Height modes & vertical spacing — `heightMode="fill"` scrolls inside a
 *  definite-height parent; `heightScale` tunes row/header spacing natively. */
type Spacing = 'compact' | 'standard' | 'roomy';
const SPACING: Record<Spacing, number> = { compact: 0.85, standard: 1, roomy: 1.15 };
const SPACING_OPTIONS = [
  { v: 'compact', l: 'Compact' },
  { v: 'standard', l: 'Standard' },
  { v: 'roomy', l: 'Roomy' },
];
const COLUMNS: GlideSheetColumn[] = [
  { key: 'account', label: 'Account', width: 210 },
  { key: 'number', label: 'Number', width: 90, align: 'right' },
  { key: 'cost', label: 'Cost', width: 110, align: 'right' },
];
const ROWS: Record<string, string>[] = Array.from({ length: 14 }, (_, i) => ({
  id: `row-${i}`,
  account: `Account ${String(i + 1).padStart(2, '0')}`,
  number: String(5000 + i * 100),
  cost: `£${(1200 + i * 375).toLocaleString('en-GB')}`,
}));

export const GlideHeightModesDemo: React.FC = () => {
  const { theme } = useGlideTheme(12);
  const [spacing, setSpacing] = useState<Spacing>('standard');
  const [rows, setRows] = useState(ROWS);
  const heightScale = SPACING[spacing];
  const metrics = glideVerticalMetrics({ baseRowHeight: 28, baseHeaderHeight: 30, heightScale });
  const editable = useMemo(() => new Set(COLUMNS.map(c => c.key)), []);
  const getCell = useCallback((col: GlideSheetColumn, row: Record<string, string>) =>
    seededTextCell(row[col.key] ?? '', { displayData: row[col.key], align: col.align }), []);
  const onCommit = useCallback((edits: GlideSheetEdit[]) => {
    if (edits.length === 0) return;
    setRows(prev => prev.map((row, index) => {
      let next = row;
      for (const edit of edits) {
        if (edit.row !== index) continue;
        if (next === row) next = { ...row };
        next[edit.colKey] = edit.value;
      }
      return next;
    }));
  }, []);

  return (
    <div className="pg-stack" data-testid="glide-height-modes-demo" data-row-height={metrics.rowHeight}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Seg dense value={spacing} options={SPACING_OPTIONS} onChange={value => setSpacing(value as Spacing)} ariaLabel="Vertical spacing" />
        <span className="text-[11px] text-[color:var(--ui-text-muted)]" data-testid="glide-height-metrics">
          {metrics.headerHeight}px header · {metrics.rowHeight}px rows
        </span>
      </div>
      <div
        className="flex flex-col overflow-hidden rounded-lg border border-[color:var(--ui-border)]"
        style={{ height: 190 }}
        data-testid="glide-height-fill-host"
      >
        <GlideSheet
          columns={COLUMNS}
          rows={rows}
          getCellContent={getCell}
          onCommit={onCommit}
          editableKeys={editable}
          heightMode="fill"
          heightScale={heightScale}
          baseRowHeight={28}
          baseHeaderHeight={30}
          dataAttr="data-glide-height-fill"
          selectionKey="pg:glide:height-fill"
          themeOverrides={{ bgCell: theme.bgCell, borderColor: theme.borderColor }}
        />
      </div>
    </div>
  );
};
