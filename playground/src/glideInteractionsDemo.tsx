import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, ThemeScope } from '../../src/index';
import {
  GlideSheet,
  staticCell,
  textCell,
  type GlideCellAnnotation,
  type GlideSheetApi,
  type GlideSheetColumn,
  type GridCell,
} from '../../src/glide';

/**
 * RM-473 — peek (Space hold / touch Preview / context menu), row focus mode
 * and shared cell annotations. Light + dark/narrow specimens; only the light
 * sheet is interactive so the controllers stay simple.
 */

interface InteractionRow {
  key: string;
  name: string;
  qty: string;
  rate: string;
  stage: string;
  annotations: GlideCellAnnotation[];
  peek: { title: string; summary: string; note: string };
  priority?: boolean;
}

const ROWS: InteractionRow[] = [
  {
    key: 'george', name: '1. GEORGE BAILEY', qty: '4', rate: '120.00', stage: 'Ready',
    annotations: [
      { kind: 'note', label: 'Note', detail: 'Prefers the kitchen set after lunch.', count: 1 },
      { kind: 'link', label: 'Linked to schedule', detail: '4 scenes · 3 shoot days', count: 1 },
    ],
    peek: { title: '1. GEORGE BAILEY', summary: 'All 4 scenes scheduled', note: 'Space held — read-only preview.' },
  },
  {
    key: 'billy', name: '2. UNCLE BILLY', qty: '2', rate: '95.00', stage: 'Needs review',
    annotations: [
      { kind: 'validation', severity: 'warning', label: 'Unscheduled scenes', detail: 'SC 51 and SC 60 have no dated shoot day.', count: 2 },
      { kind: 'note', label: 'Note', detail: 'Bridge scene needs a safety briefing.', count: 1 },
    ],
    priority: true,
    peek: { title: '2. UNCLE BILLY', summary: '4 of 6 scenes scheduled · 2 unscheduled', note: 'Warning rows stay full contrast in focus mode.' },
  },
  {
    key: 'mary', name: '3. MARY HATCH', qty: '3', rate: '110.00', stage: 'Blocked',
    annotations: [
      { kind: 'validation', severity: 'error', label: 'Missing shoot day', detail: 'SC 60 is not on the schedule.', count: 1 },
      { kind: 'override', severity: 'warning', label: 'Rate override', detail: 'Protected override: 110.00 / day', count: 1 },
      { kind: 'link', label: 'Linked to schedule', detail: '5 scenes', count: 1 },
    ],
    priority: true,
    peek: { title: '3. MARY HATCH', summary: 'Not on the schedule — 1 scene needs a day', note: 'Errors sort first and never wash out.' },
  },
  {
    key: 'potter', name: '4. MR. HENRY F. POTTER', qty: '1', rate: '150.00', stage: 'Ready',
    annotations: [
      { kind: 'override', severity: 'info', label: 'Override', detail: 'Fixed fee line.', count: 1 },
    ],
    peek: { title: '4. MR. HENRY F. POTTER', summary: '3 scenes · 2 shoot days', note: 'Has an override and no validation error.' },
  },
  {
    key: 'violet', name: '5. VIOLET BICK — a deliberately long name to prove the lane clips cleanly', qty: '0', rate: '0.00', stage: 'Empty',
    annotations: [
      { kind: 'validation', severity: 'warning', label: 'No scenes', detail: 'This element is not referenced by any scene yet.', count: 1 },
    ],
    peek: { title: '5. VIOLET BICK', summary: 'No scenes reference this element yet.', note: 'Zero is shown honestly, not as a blocker.' },
  },
];

const COLUMNS: GlideSheetColumn[] = [
  { key: 'name', label: 'Cast', width: 280 },
  { key: 'qty', label: 'Qty', width: 64, align: 'right' },
  { key: 'rate', label: 'Rate', width: 84, align: 'right' },
  { key: 'stage', label: 'Stage', width: 96 },
];
const EDITABLE = new Set(['stage']);

function InteractionSheet({ mode, narrow, testId, interactive }: {
  mode: 'light' | 'dark';
  narrow?: boolean;
  testId: string;
  interactive?: boolean;
}) {
  const [focusMode, setFocusMode] = useState(false);
  const [selected, setSelected] = useState<{ row: number; colKey: string } | null>(null);
  const [commits, setCommits] = useState(0);
  const apiRef = useRef<GlideSheetApi | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  /** Keep the grid cursor for this specimen's own toolbar (Focus row, Preview
   *  row 2); a tap/click outside the card still clears the selection. */
  const retainSelectionForOwnChrome = useCallback((target: Element) => {
    const root = rootRef.current;
    return !root || !root.contains(target);
  }, []);

  const rows = useMemo(() => ROWS.map(row => ({
    name: row.name,
    qty: row.qty,
    rate: row.rate,
    stage: row.stage,
  })), []);

  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>, rowIndex: number): GridCell => {
    const fixture = ROWS[rowIndex];
    if (!fixture) return staticCell('');
    if (col.key === 'name') return textCell(fixture.name, { readonly: true, allowOverlay: false });
    if (col.key === 'stage') return textCell(row.stage, { readonly: !interactive, allowOverlay: !!interactive });
    if (col.key === 'qty' || col.key === 'rate') {
      return textCell(row[col.key], { readonly: true, allowOverlay: false, align: 'right' });
    }
    return staticCell(row[col.key] ?? '');
  }, [interactive]);

  // Escape exits focus mode even when a coarse tap on the button left focus on
  // body; bubble-phase so an open peek/menu/dialog handles Escape first.
  useEffect(() => {
    if (!focusMode || !interactive) return;
    const doc = document;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('input, textarea, select, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [data-glide-peek]')) return;
      setFocusMode(false);
    };
    doc.addEventListener('keydown', onKeyDown);
    return () => doc.removeEventListener('keydown', onKeyDown);
  }, [focusMode, interactive]);

  const getCellAnnotations = useCallback((row: number, colKey: string) => {
    if (colKey !== 'name') return null;
    return ROWS[row]?.annotations ?? null;
  }, []);

  const isRowPriority = useCallback((row: number) => !!ROWS[row]?.priority, []);

  const renderPeek = useCallback((row: number, colKey: string) => {
    const fixture = ROWS[row];
    if (!fixture) return null;
    const title = fixture.peek.title;
    return (
      <div className="flex flex-col gap-1" data-glide-peek-content={fixture.key}>
        <div className="text-xs font-semibold text-[color:var(--ui-text-strong)]">{title}</div>
        <div className="text-[11px] leading-4 text-[color:var(--ui-text-muted)]">{fixture.peek.summary}</div>
        <div className="text-[11px] leading-4 text-[color:var(--ui-text)]">{fixture.peek.note}</div>
        <div className="mt-1 rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2 py-1 text-[10px] text-[color:var(--ui-text-muted)]">
          {fixture.key} · {colKey}
        </div>
      </div>
    );
  }, []);

  const peekLabel = useCallback((row: number, colKey: string) => {
    const fixture = ROWS[row];
    return fixture ? `Preview ${fixture.name} (${colKey})` : 'Preview';
  }, []);

  return (
    <div
      ref={rootRef}
      className={narrow ? 'w-[330px] shrink-0' : 'min-w-[520px] flex-1'}
      data-testid={testId}
      data-focus-mode={focusMode ? 'true' : 'false'}
    >
      <ThemeScope mode={mode} className={`pg-surface-${mode} rounded-lg border border-[color:var(--ui-border)] p-2`}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-muted)]">
            {narrow ? 'Narrow dark' : mode === 'light' ? 'Light' : 'Dark'} · RM-473
          </span>
          {interactive && (
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                theme={mode}
                variant="subtle"
                size="minimal"
                active={focusMode}
                activeTone="info"
                aria-pressed={focusMode}
                disabled={!selected}
                data-testid="glide-interactions-focus"
                onClick={() => setFocusMode(v => !v)}
              >
                {focusMode ? 'Exit focus' : 'Focus row'}
              </Button>
              <Button
                type="button"
                theme={mode}
                variant="subtle"
                size="minimal"
                data-testid="glide-interactions-peek-api"
                onClick={() => apiRef.current?.openPeek(1, 'name')}
              >
                Preview row 2
              </Button>
              <span className="px-1 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]" data-testid="glide-interactions-selection">
                {selected ? `R${selected.row + 1} · ${selected.colKey}` : 'No cell selected'}
              </span>
              <span className="px-1 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]" data-testid="glide-interactions-commits">
                {commits} edits
              </span>
            </div>
          )}
        </div>
        <GlideSheet
          columns={COLUMNS}
          rows={rows}
          getCellContent={getCellContent}
          onCommit={edits => setCommits(c => c + edits.length)}
          editableKeys={interactive ? EDITABLE : new Set()}
          readOnly={!interactive}
          baseRowHeight={30}
          baseHeaderHeight={30}
          fontSize={12}
          height={210}
          scrollable
          freezeColumns={1}
          rowMarkers="number"
          hoverMode="row"
          smoothScroll
          dataAttr={`data-glide-interactions-${mode}${narrow ? '-narrow' : ''}`}
          apiRef={apiRef}
          clearSelectionOnOutsideClick={retainSelectionForOwnChrome}
          getCellAnnotations={getCellAnnotations}
          isRowPriority={isRowPriority}
          renderPeek={renderPeek}
          peekLabel={peekLabel}
          focusMode={focusMode}
          onCurrentCellChange={setSelected}
        />
      </ThemeScope>
    </div>
  );
}


/** Small virtualized sheet proving an open peek closes when its row leaves
 *  the visible window (Glide virtualization), while keeping the overlay
 *  anchored to the row when the user scrolls within view. */
function VirtualPeekSheet() {
  const rows = useMemo(() => Array.from({ length: 24 }, (_, i) => ({
    name: `Scene ${i + 1} · department note`,
    stage: i % 3 === 0 ? 'Ready' : i % 3 === 1 ? 'Pending' : 'Blocked',
  })), []);
  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>): GridCell => (
    col.key === 'name'
      ? textCell(row.name, { readonly: true, allowOverlay: false })
      : textCell(row.stage, { readonly: true, allowOverlay: false })
  ), []);
  const renderPeek = useCallback((row: number) => (
    <div className="flex flex-col gap-0.5" data-glide-peek-content={`virtual-${row}`}>
      <span className="text-xs font-semibold text-[color:var(--ui-text-strong)]">{`Scene ${row + 1}`}</span>
      <span className="text-[11px] text-[color:var(--ui-text-muted)]">Read-only preview follows the row while visible.</span>
    </div>
  ), []);
  return (
    <ThemeScope mode="light" className="pg-surface-light w-[340px] shrink-0 rounded-lg border border-[color:var(--ui-border)] p-2">
      <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-muted)]">
        Virtualized · 24 rows
      </div>
      <div data-testid="glide-interactions-virtual">
        <GlideSheet
          columns={[{ key: 'name', label: 'Note', width: 220 }, { key: 'stage', label: 'Stage', width: 80 }]}
          rows={rows}
          getCellContent={getCellContent}
          onCommit={() => {}}
          editableKeys={new Set()}
          readOnly
          baseRowHeight={30}
          baseHeaderHeight={30}
          fontSize={12}
          height={120}
          scrollable
          rowMarkers="number"
          hoverMode="row"
          dataAttr="data-glide-interactions-virtual-sheet"
          renderPeek={renderPeek}
          peekLabel={row => `Preview scene ${row + 1}`}
        />
      </div>
    </ThemeScope>
  );
}

export const PeekFocusAnnotationsDemo: React.FC = () => (
  <div className="flex flex-wrap gap-3" data-testid="glide-interactions-specimen">
    <InteractionSheet mode="light" testId="glide-interactions-light" interactive />
    <InteractionSheet mode="dark" narrow testId="glide-interactions-dark-narrow" />
    <VirtualPeekSheet />
    <p className="w-full text-[11px] leading-snug text-[color:var(--ui-text-muted)]">
      Focus a read-only cell and hold Space for the read-only peek; release Space, press Escape or blur to close.
      On touch the Preview button appears beside the selected cell; right-click / long-press offers Preview too.
      Focus row quiets unrelated rows without touching errors (row 3), selected cells or text contrast — edit the
      Stage cell to confirm Space never steals typing and peek/focus write nothing.
    </p>
  </div>
);
