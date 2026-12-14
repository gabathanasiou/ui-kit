import React, { useCallback, useMemo, useState } from 'react';
import { Seg } from '../../src/index';
import {
  DEFAULT_GLIDE_HOVER_MODE,
  GlideSheet,
  kitActionFieldCell,
  kitGlyphCell,
  staticCell,
  textCell,
  type GlideCellRole,
  type GlideHoverMode,
  type GlideSheetApi,
  type GlideSheetColumn,
  type GlideSheetEdit,
} from '../../src/glide';

/**
 * Semantic cell roles + hover policy — the roadmap 400 playground surface.
 *
 * One compact grid shows the shared role treatments side by side:
 *  - editable (accent focus + fill handle, commits once);
 *  - calculated (quiet persistent surface + ƒ column cue, not editable);
 *  - read-only (muted focus, copyable, no fill handle);
 *  - structural (merged band heading — no selection slab, one span outline);
 *  - action (painted glyph — press flash only, never a persistent rectangle).
 * Roadmap 416: the item/heading cells carry a painted in-cell info action lane
 * (always visible, select-then-open); the action column's trash glyph stays
 * visible under keyboard focus with a muted focus outline.
 * The hover Seg switches `hoverMode` live (none / cell / row; the default is
 * cell); `none` removes decorative hover paint only — clicks, focus and glyph
 * activation still work.
 */

const COLUMNS: GlideSheetColumn[] = [
  { key: 'item', label: 'Editable · item', width: 230 },
  { key: 'rate', label: 'Editable · rate', width: 104, align: 'right' },
  { key: 'total', label: 'Calculated · total', width: 140, align: 'right', role: 'calculated' },
  { key: 'reference', label: 'Read-only · reference', width: 190 },
  { key: 'actions', label: 'Action', width: 76 },
];

const EDITABLE = new Set(['item', 'rate']);

/** The merged structural band spans Description (item) through the calculated column. */
const BAND_SPAN: readonly [number, number] = [0, 2];
const BAND_KEYS = new Set(['item', 'rate', 'total']);

interface RoleRow extends Record<string, string> {
  key: string;
  kind: 'band' | 'line';
  item: string;
  rate: string;
  total: string;
  reference: string;
}

const INITIAL_ROWS: RoleRow[] = [
  {
    key: 'band-story', kind: 'band',
    item: 'STORY & RIGHTS — structural band heading',
    rate: '', total: '', reference: '',
  },
  {
    key: 'line-producers', kind: 'line',
    item: '1200 Producers', rate: '1,200.00', total: '$1,200.00',
    reference: 'Locked reference (copyable)',
  },
  {
    key: 'line-editor', kind: 'line',
    item: 'Story editor', rate: '450.00', total: '$450.00',
    reference: 'Read-only note (copyable)',
  },
];

const HOVER_OPTIONS = [
  { v: 'none', l: 'None' },
  { v: 'cell', l: 'Cell' },
  { v: 'row', l: 'Row' },
];

export const RolesDemo: React.FC = () => {
  const [rows, setRows] = useState<RoleRow[]>(INITIAL_ROWS);
  const [hoverMode, setHoverMode] = useState<GlideHoverMode>(DEFAULT_GLIDE_HOVER_MODE);
  const [last, setLast] = useState('click a cell, an info lane or an action glyph');
  const sheetApi = React.useRef<GlideSheetApi | null>(null);
  const gridRows = useMemo(() => rows.map(r => ({ ...r })), [rows]);

  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>) => {
    const kind = (row.kind as RoleRow['kind']) || 'line';
    if (col.key === 'actions') {
      const label = kind === 'band' ? 'Remove band' : `Remove ${row.item}`;
      return kitGlyphCell({
        icon: 'trash',
        label,
        tone: 'danger',
        lane: 'full',
        onActivate: () => setLast(`action: ${label}`),
      });
    }
    if (kind === 'band' && BAND_KEYS.has(col.key)) {
      // Every cell in a Glide span reports the same range + cell, so a click
      // anywhere on the heading (including the lane at the span's right edge)
      // resolves the action-field cell.
      return kitActionFieldCell({
        value: row.item,
        readonly: true,
        allowOverlay: false,
        align: 'left',
        span: BAND_SPAN,
        role: 'structural' as GlideCellRole,
        action: { icon: 'info', label: `Band details: ${row.item}`, onActivate: () => setLast(`info: ${row.item}`) },
      });
    }
    if (col.key === 'total') {
      return textCell(row.total, { readonly: true, allowOverlay: false, align: 'right', role: 'calculated' as GlideCellRole });
    }
    if (col.key === 'reference') {
      return staticCell(row.reference, { align: 'left' });
    }
    if (col.key === 'item') {
      return kitActionFieldCell({
        value: row.item,
        align: 'left',
        readonly: kind !== 'line',
        action: { icon: 'info', label: `Details: ${row.item}`, onActivate: () => setLast(`info: ${row.item}`) },
      });
    }
    return textCell(row[col.key] ?? '', {
      align: col.align ?? 'left',
      readonly: kind !== 'line',
      allowOverlay: kind === 'line',
    });
  }, []);

  const onCommit = useCallback((edits: GlideSheetEdit[]) => {
    if (edits.length === 0) return;
    setRows(prev => {
      const next = prev.map(r => ({ ...r }));
      for (const edit of edits) {
        const target = next[edit.row];
        if (!target || target.kind !== 'line') continue;
        target[edit.colKey] = edit.value;
      }
      return next;
    });
    setLast(`${edits.length} edit${edits.length === 1 ? '' : 's'} committed`);
  }, []);

  const onCellClick = useCallback((cell: readonly [number, number]) => {
    const [col, rowIndex] = cell;
    const colLabel = COLUMNS[col]?.label ?? `col ${col}`;
    const row = rows[rowIndex];
    setLast(`clicked ${row ? (row.kind === 'band' ? 'band' : row.item) : `row ${rowIndex + 1}`} · ${colLabel}`);
  }, [rows]);

  return (
    <div className="pg-stack" data-testid="glide-roles">
      <div className="row">
        <span className="label">
          Roles side by side: <b>editable</b> commits on blur/Enter with an accent focus + fill handle;
          <b> calculated</b> stays quiet with the <b>ƒ</b> header cue and never edits;
          <b> read-only</b> gets a muted focus and copies; the merged <b>structural</b> band takes no
          selection slab (click it for one outline); the <b>action</b> glyph flashes on press only and
          keeps a muted keyboard focus outline. Each item cell has an <b>info action lane</b> (always
          painted; click selects the cell then fires; Alt+Enter on an editable cell opens it too).
        </span>
      </div>
      <div className="row">
        <span className="label">Hover mode</span>
        <span data-testid="glide-roles-hover">
          <Seg
            dense
            value={hoverMode}
            options={HOVER_OPTIONS}
            onChange={v => setHoverMode(v as GlideHoverMode)}
            ariaLabel="Hover mode"
          />
        </span>
        <span className="text-[11px] text-[color:var(--ui-text-muted)]" data-testid="glide-roles-hover-status">
          hover: {hoverMode} · default cell · focus, clicks and glyph actions stay live when None
        </span>
      </div>
      <GlideSheet
        dataAttr="data-glide-roles-sheet"
        columns={COLUMNS}
        rows={gridRows}
        getCellContent={getCellContent}
        onCommit={onCommit}
        editableKeys={EDITABLE}
        hoverMode={hoverMode}
        selectionKey="pg:glide:roles"
        apiRef={sheetApi}
        onCellClick={cell => onCellClick(cell)}
        baseRowHeight={34}
        baseHeaderHeight={32}
        fontSize={12}
      />
      <div className="row">
        <span className="text-[11px] text-[color:var(--ui-text-muted)]" data-testid="glide-roles-status">
          last: {last}
        </span>
      </div>
    </div>
  );
};
