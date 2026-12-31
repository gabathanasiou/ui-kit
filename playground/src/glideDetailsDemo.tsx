import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, ThemeScope } from '../../src/index';
import { AlertTriangle } from 'lucide-react';
import {
  GlideSheet,
  GridCellKind,
  RowDisclosureButton,
  staticCell,
  textCell,
  type GlideSheetColumn,
  type GlideDomCellSpec,
  type GridCell,
} from '../../src/glide';

/**
 * RM-465 — expandable React detail panels and measured row heights.
 * Element Breakdown's Uncle Billy reference: a full-width React region under
 * each expanded parent (placement summary + wrapping scene chips), measured
 * with ResizeObserver, with stable rows while multiple details open.
 */

interface DetailScene { number: string; day: string; pages: string; placed?: boolean; }

interface RowFixture {
  key: string;
  name: string;
  scenes: number;
  pages: string;
  shootDays: string;
  unscheduled: number;
  summary: string;
  detailScenes: DetailScene[];
  note?: string;
}

const ROWS: RowFixture[] = [
  { key: 'george', name: '1. GEORGE BAILEY', scenes: 4, pages: '3 6/8 pgs', shootDays: '3', unscheduled: 0,
    summary: 'All 4 scenes scheduled', detailScenes: [
      { number: '2', day: 'Day 1 (Dec 14)', pages: '1 1/8' },
      { number: '14', day: 'Day 2 (Dec 15)', pages: '1 2/8' },
      { number: '31', day: 'Day 4 (Dec 17)', pages: '3/8' },
      { number: '44', day: 'Day 5 (Dec 18)', pages: '1' },
    ] },
  { key: 'billy', name: '2. UNCLE BILLY', scenes: 6, pages: '4 1/8 pgs', shootDays: '4', unscheduled: 0,
    summary: 'All 6 scenes scheduled · covers the bridge, the dance and the Bailey house', detailScenes: [
      { number: '3', day: 'Day 1 (Dec 14)', pages: '4/8' },
      { number: '7', day: 'Day 1 (Dec 14)', pages: '3/8' },
      { number: '18', day: 'Day 2 (Dec 15)', pages: '1 1/8' },
      { number: '23', day: 'Day 3 (Dec 16)', pages: '5/8' },
      { number: '36', day: 'Day 4 (Dec 17)', pages: '2/8' },
      { number: '51', day: 'Day 5 (Dec 18)', pages: '1' },
    ] },
  { key: 'potter', name: '3. MR. HENRY F. POTTER', scenes: 3, pages: '2 2/8 pgs', shootDays: '2', unscheduled: 0,
    summary: 'All 3 scenes scheduled', detailScenes: [
      { number: '21', day: 'Day 2 (Dec 15)', pages: '1' },
      { number: '35', day: 'Day 4 (Dec 17)', pages: '1/8' },
      { number: '42', day: 'Day 5 (Dec 18)', pages: '1 1/8' },
    ] },
  { key: 'mary', name: '4. MARY HATCH', scenes: 5, pages: '3 4/8 pgs', shootDays: '3', unscheduled: 1,
    summary: '4 of 5 scenes scheduled · 1 unscheduled', detailScenes: [
      { number: '5', day: 'Day 1 (Dec 14)', pages: '1' },
      { number: '19', day: 'Day 2 (Dec 15)', pages: '2/8' },
      { number: '33', day: 'Day 4 (Dec 17)', pages: '1 1/8' },
      { number: '47', day: 'Day 5 (Dec 18)', pages: '5/8' },
      { number: '60', day: 'Unscheduled', pages: '1 1/8', placed: false },
    ] },
  { key: 'clarence', name: '5. CLARENCE ODD BODY', scenes: 2, pages: '1 1/8 pgs', shootDays: '1', unscheduled: 1,
    summary: '1 of 2 scenes scheduled · 1 unscheduled', detailScenes: [
      { number: '39', day: 'Day 4 (Dec 17)', pages: '5/8' },
      { number: '63', day: 'Unscheduled', pages: '4/8', placed: false },
    ] },
  { key: 'violet', name: '6. VIOLET BICK (with a deliberately long element name to prove wrapping)', scenes: 0, pages: '0 pgs', shootDays: '0', unscheduled: 0,
    summary: 'No scenes — this element is in the catalogue but never appears on a scene sheet.', detailScenes: [] },
];

const COLUMNS: GlideSheetColumn[] = [
  { key: 'name', label: 'Cast', width: 260 },
  { key: 'scenes', label: 'Scenes', width: 70, align: 'right' },
  { key: 'pages', label: 'Pages', width: 100, align: 'right' },
  { key: 'days', label: 'Shoot Days', width: 100, align: 'right' },
  { key: 'unscheduled', label: 'Unscheduled', width: 100, align: 'right' },
];
const EDITABLE = new Set<string>();
const ALL_KEYS = ROWS.map(r => r.key);

const detailId = (key: string) => `pg-glide-detail-${key}`;
const toggleId = (key: string) => `pg-glide-toggle-${key}`;

function DetailRegion({ row, onClose }: { row: RowFixture; onClose: () => void }) {
  const regionRef = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={regionRef}
      id={detailId(row.key)}
      role="region"
      aria-labelledby={toggleId(row.key)}
      data-glide-detail-region={row.key}
      tabIndex={-1}
      onPointerDown={e => {
        const target = e.target as HTMLElement | null;
        if (!target?.closest('button, a, input, select, textarea, [role="button"]')) e.currentTarget.focus();
      }}
      onKeyDown={e => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          onClose();
        }
      }}
      className="border-b border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] px-3 py-2 text-[color:var(--ui-text)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--ui-accent-solid)]"
    >
      {row.detailScenes.length > 0 ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline gap-1.5 text-[11px]">
            {row.detailScenes.some(sc => sc.placed === false) && (
              <AlertTriangle className="h-3 w-3 shrink-0 self-center text-amber-500" aria-hidden="true" />
            )}
            <span className="font-medium text-[color:var(--ui-text-strong)]">{row.summary}</span>
          </div>
          <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1" aria-label={`Scenes for ${row.name}`}>
            {row.detailScenes.map(sc => (
              <li
                key={sc.number}
                data-scene-placed={sc.placed === false ? 'false' : 'true'}
                className={`inline-flex items-baseline gap-1 whitespace-nowrap text-[10px] tabular-nums ${
                  sc.placed === false
                    ? 'rounded-sm border border-amber-500/40 bg-amber-500/10 px-1 py-0.5 font-medium'
                    : ''
                }`}
              >
                <span className="font-medium text-[color:var(--ui-text-strong)]">SC {sc.number}</span>
                <span className={sc.placed === false ? undefined : 'text-[color:var(--ui-text-muted)]'}>
                  {' · '}
                  {sc.day}
                </span>
                <span className={sc.placed === false ? 'opacity-80' : 'text-[color:var(--ui-text-muted)]'}>
                  {' · '}
                  {sc.pages} pgs
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-[11px] text-[color:var(--ui-text-muted)]">No scenes reference this element yet.</p>
      )}
      {row.note ? <p className="mt-1 text-[11px] text-[color:var(--ui-text-muted)]">{row.note}</p> : null}
    </div>
  );
}

function DetailSheet({ mode, narrow }: { mode: 'light' | 'dark'; narrow?: boolean }) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['billy', 'mary', 'violet']));
  const [reversed, setReversed] = useState(false);
  const ordered = useMemo(() => (reversed ? [...ROWS].reverse() : ROWS), [reversed]);
  const expandedKeysRef = useRef(expanded);
  expandedKeysRef.current = expanded;
  const focusedDetailKeyRef = useRef<string | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const toggle = useCallback((key: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  // Collapse (click, Escape, or external "Collapse all") restores focus to the
  // disclosure button if focus was inside the closed detail region.
  useEffect(() => {
    const key = focusedDetailKeyRef.current;
    if (!key) return;
    if (expanded.has(key)) return;
    focusedDetailKeyRef.current = null;
    const doc = scrollerRef.current?.ownerDocument;
    doc?.getElementById(toggleId(key))?.focus();
  }, [expanded]);

  const rows = useMemo(() => ordered.map(r => ({
    name: r.name,
    scenes: String(r.scenes),
    pages: r.pages,
    days: r.shootDays === '0' ? 'Not on the schedule' : r.shootDays,
    unscheduled: String(r.unscheduled),
  })), [ordered]);

  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>, rowIndex: number): GridCell => {
    if (col.key === 'name') {
      // Leave room at the leading edge for the passthrough DOM disclosure
      // button; the label itself stays a normal selectable/copyable cell.
      return {
        ...textCell(row.name, { readonly: true, allowOverlay: false }),
        themeOverride: { cellHorizontalPadding: 26 },
      } as GridCell;
    }
    if (col.key === 'scenes') return textCell(String(row.scenes), { readonly: true, align: 'right' });
    return staticCell(row[col.key] ?? '');
  }, []);

  const domCells: GlideDomCellSpec[] = useMemo(() => ordered.map((r, row) => ({
    row,
    colKey: 'name',
    passthrough: true,
    node: (
      <RowDisclosureButton
        id={toggleId(r.key)}
        expanded={expanded.has(r.key)}
        controlsId={detailId(r.key)}
        label={r.name}
        onToggle={() => toggle(r.key)}
      />
    ),
  })), [ordered, expanded, toggle]);

  const renderRowDetail = useCallback((row: number) => {
    const fixture = ordered[row];
    if (!fixture) return null;
    return (
      <div
        onFocusCapture={() => { focusedDetailKeyRef.current = fixture.key; }}
        onPointerDownCapture={() => { focusedDetailKeyRef.current = fixture.key; }}
      >
        <DetailRegion row={fixture} onClose={() => toggle(fixture.key)} />
      </div>
    );
  }, [ordered, toggle]);

  const getRowKey = useCallback((row: number) => ordered[row]?.key ?? '', [ordered]);

  return (
    <div className={narrow ? 'w-[330px] shrink-0' : 'min-w-[520px] flex-1'} data-testid={`glide-details-${mode}${narrow ? '-narrow' : ''}`}>
      <ThemeScope mode={mode} className={`pg-surface-${mode} rounded-lg border border-[color:var(--ui-border)] p-2`}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-muted)]">
            {narrow ? 'Narrow' : mode === 'light' ? 'Light' : 'Dark'} · Cast
          </span>
          <div className="flex flex-wrap items-center gap-1">
            <Button
              theme={mode}
              variant="subtle"
              size="minimal"
              onClick={() => setReversed(v => !v)}
              data-testid={`glide-details-reverse-${mode}`}
            >
              Reverse order
            </Button>
            <Button
              theme={mode}
              variant="subtle"
              size="minimal"
              onClick={() => setExpanded(new Set(ALL_KEYS))}
              disabled={expanded.size === ALL_KEYS.length}
            >
              Expand all
            </Button>
            <Button
              theme={mode}
              variant="subtle"
              size="minimal"
              onClick={() => setExpanded(new Set())}
              disabled={expanded.size === 0}
            >
              Collapse all
            </Button>
            <span className="px-1 text-[10px] tabular-nums text-[color:var(--ui-text-muted)]" data-testid={`glide-details-count-${mode}`}>
              {expanded.size} open
            </span>
          </div>
        </div>
        <div ref={scrollerRef}>
          <GlideSheet
            columns={COLUMNS}
            rows={rows}
            getCellContent={getCellContent}
            onCommit={() => {}}
            editableKeys={EDITABLE}
            readOnly
            baseRowHeight={30}
            baseHeaderHeight={30}
            fontSize={12}
            height={260}
            scrollable
            freezeColumns={1}
            getRowKey={getRowKey}
            expandedRowKeys={expanded}
            renderRowDetail={renderRowDetail}
            domCells={domCells}
            hoverMode="row"
            smoothScroll
            rowMarkers="number"
            rowDetailEstimate={72}
            dataAttr={`glide-details-sheet-${mode}${narrow ? '-narrow' : ''}`}
          />
        </div>
      </ThemeScope>
    </div>
  );
}

export const RowDetailsDemo: React.FC = () => (
  <div className="flex flex-wrap gap-3" data-testid="glide-details-specimen">
    <DetailSheet mode="light" />
    <DetailSheet mode="dark" narrow />
    <p className="w-full text-[11px] leading-snug text-[color:var(--ui-text-muted)]">
      Each expanded row opens one full-width React region measured with ResizeObserver: the region
      sits below the row body, spans every frozen pane, wraps its chips at any width and is never a
      paste/copy cell. Arrow keys skip detail space; Tab reaches the disclosure and controls; Escape
      inside a detail collapses it and returns focus to its disclosure.
    </p>
  </div>
);
