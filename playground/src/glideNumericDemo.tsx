import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, NumericEntryField, createNumericAdapter, planNumericPaste, type NumericEvaluation } from '../../src/index';

/* ---------------------------------------------------------------------------
   Roadmap 476 fixture: a plain numeric grid built ONLY from the kit's numeric
   editor + shared numeric proposal path (no Budget, formula book, catalogue or
   saved formulas). The host supplies a small safe evaluator and stores values;
   the kit owns classification, preview and the all-or-nothing proposal path.
   --------------------------------------------------------------------------- */

function evaluatePlainArithmetic(expression: string): NumericEvaluation {
  const tokens = expression.match(/\d+(?:\.\d+)?|\.\d+|[()+\-*/]|\S/g) ?? [];
  let pos = 0;
  const peek = () => tokens[pos];
  const eat = (value: string) => {
    if (peek() !== value) throw new Error('invalid');
    pos++;
  };
  const number = (): number => {
    const tok = tokens[pos];
    if (!tok || !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(tok)) throw new Error('invalid');
    pos++;
    return Number(tok);
  };
  const primary = (): number => {
    if (peek() === '(') {
      eat('(');
      const value = exprLevel();
      eat(')');
      return value;
    }
    return number();
  };
  const unary = (): number => {
    if (peek() === '+') { pos++; return unary(); }
    if (peek() === '-') { pos++; return -unary(); }
    return primary();
  };
  const term = (): number => {
    let left = unary();
    while (peek() === '*' || peek() === '/') {
      const op = tokens[pos++];
      if (op === '/' && peek() === '0') {
        throw Object.assign(new Error('division-by-zero'), { code: 'division-by-zero' });
      }
      const right = unary();
      if (op === '/' && right === 0) {
        throw Object.assign(new Error('division-by-zero'), { code: 'division-by-zero' });
      }
      left = op === '*' ? left * right : left / right;
    }
    return left;
  };
  const exprLevel = (): number => {
    let left = term();
    while (peek() === '+' || peek() === '-') {
      const op = tokens[pos++];
      const right = term();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  };
  try {
    const value = exprLevel();
    if (pos !== tokens.length || !Number.isFinite(value)) {
      return { ok: false, code: 'invalid-expression', message: 'Enter a valid calculation.' };
    }
    return { ok: true, value };
  } catch (error) {
    const code = (error as { code?: string })?.code;
    if (code === 'division-by-zero') {
      return { ok: false, code: 'division-by-zero', message: 'Cannot divide by zero.' };
    }
    return { ok: false, code: 'invalid-expression', message: 'Enter a valid calculation.' };
  }
}

const PLAIN_NUMERIC_ADAPTER = createNumericAdapter({
  evaluate: evaluatePlainArithmetic,
  format: value => String(Math.round(value * 1e8) / 1e8),
});

type DemoRow = { key: string; a: string; b: string; c: string };
type GridCol = { key: 'a' | 'b' | 'c'; label: string };

const DEMO_COLUMNS: GridCol[] = [
  { key: 'a', label: 'Qty' },
  { key: 'b', label: 'Rate' },
  { key: 'c', label: 'Mult' },
];

const INITIAL_ROWS: DemoRow[] = [
  { key: 'r1', a: '10', b: '100', c: '2' },
  { key: 'r2', a: '15', b: '200', c: '0' },
];

const KEY_SEP = ':';
function cellId(rowKey: string, colKey: string): string {
  return `${rowKey}${KEY_SEP}${colKey}`;
}
function splitCell(id: string): { rowKey: string; colKey: 'a' | 'b' | 'c' } {
  const [rowKey, colKey] = id.split(KEY_SEP);
  return { rowKey, colKey: colKey as 'a' | 'b' | 'c' };
}

function columnIndex(colKey: string): number {
  return DEMO_COLUMNS.findIndex(column => column.key === colKey);
}

function selectionCellIds(selection: { anchor: string; focus: string } | null): string[] {
  if (!selection) return [];
  const a = splitCell(selection.anchor);
  const f = splitCell(selection.focus);
  const r1 = INITIAL_ROWS.findIndex(row => row.key === a.rowKey);
  const r2 = INITIAL_ROWS.findIndex(row => row.key === f.rowKey);
  const c1 = columnIndex(a.colKey);
  const c2 = columnIndex(f.colKey);
  if (r1 < 0 || r2 < 0 || c1 < 0 || c2 < 0) return [];
  const out: string[] = [];
  for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
    for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
      out.push(cellId(INITIAL_ROWS[r].key, DEMO_COLUMNS[c].key));
    }
  }
  return out;
}

function readCell(rows: DemoRow[], id: string): string {
  const { rowKey, colKey } = splitCell(id);
  return rows.find(row => row.key === rowKey)?.[colKey] ?? '';
}

function snapshotOf(raw: string): number | null {
  if (raw.trim() === '') return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

interface GridError {
  key: string;
  message: string;
}

export function NumericGridDemo() {
  const [rows, setRows] = useState<DemoRow[]>(INITIAL_ROWS);
  const [history, setHistory] = useState<DemoRow[][]>([]);
  const [selection, setSelection] = useState<{ anchor: string; focus: string } | null>({
    anchor: cellId('r1', 'a'),
    focus: cellId('r1', 'a'),
  });
  const [editing, setEditing] = useState<{
    base: string;
    targets: string[];
    draft: string;
    selectAllOnOpen: boolean;
  } | null>(null);
  const [status, setStatus] = useState('Ready');
  const [errors, setErrors] = useState<GridError[]>([]);
  const gridRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const rowsRef = useRef(rows);
  rowsRef.current = rows;
  const selectionRef = useRef(selection);
  selectionRef.current = selection;

  const selectedCells = useMemo(() => selectionCellIds(selection), [selection]);
  const activeCell = selection?.focus ?? null;

  const focusGrid = useCallback(() => {
    gridRef.current?.focus();
    requestAnimationFrame(() => gridRef.current?.focus());
  }, []);

  const restoreFocus = useCallback(() => {
    gridRef.current?.focus();
  }, []);

  const applyUpdates = useCallback((texts: Readonly<Record<string, string>>, nextSelection?: { anchor: string; focus: string } | null) => {
    setHistory(previous => [...previous, rowsRef.current]);
    setRows(previous => previous.map(row => {
      let next: DemoRow | null = null;
      for (const column of DEMO_COLUMNS) {
        const id = cellId(row.key, column.key);
        if (id in texts) {
          next ??= { ...row };
          next[column.key] = texts[id];
        }
      }
      return next ?? row;
    }));
    if (nextSelection) setSelection(nextSelection);
  }, []);

  const openEditor = useCallback((
    base: string,
    options: { seed: string; selectAllOnOpen: boolean; targets?: string[] },
  ) => {
    setErrors([]);
    setEditing({
      base,
      targets: options.targets ?? [base],
      draft: options.seed,
      selectAllOnOpen: options.selectAllOnOpen,
    });
  }, []);

  const commitEdit = useCallback((info: { draft: string; movement: 'stay' | 'next-row' | 'next-col' | 'prev-col' }) => {
    if (!editing) return;
    const targets = editing.targets;
    const previousRows = rowsRef.current;
    const cells = targets.map(key => ({
      key,
      raw: info.draft,
      snapshot: snapshotOf(readCell(previousRows, key)),
    }));
    const plan = planNumericPaste(PLAIN_NUMERIC_ADAPTER, cells, { allowClear: true });
    if (!plan.ok) {
      setErrors(plan.cells.flatMap(cell => cell.error && !cell.blank ? [{ key: cell.key, message: cell.error.message }] : []));
      setStatus(`${plan.errors} ${plan.errors === 1 ? 'cell' : 'cells'} not changed — nothing was written`);
      setEditing(null);
      focusGrid();
      return;
    }
    const clearedOrSet = plan.texts;
    const updatedCount = Object.keys(clearedOrSet).length;
    applyUpdates(clearedOrSet);
    setErrors([]);
    setStatus(`${updatedCount} ${updatedCount === 1 ? 'cell' : 'cells'} updated`);
    setEditing(null);
    // Movement applies to a single-cell edit; a multi-cell range keeps its
    // selection so a follow-up adjustment still targets the same block.
    if (targets.length === 1) {
      const base = splitCell(editing.base);
      const r = INITIAL_ROWS.findIndex(row => row.key === base.rowKey);
      const c = columnIndex(base.colKey);
      let nr = r;
      let nc = c;
      if (info.movement === 'next-row') nr = Math.min(INITIAL_ROWS.length - 1, r + 1);
      if (info.movement === 'next-col') nc = Math.min(DEMO_COLUMNS.length - 1, c + 1);
      if (info.movement === 'prev-col') nc = Math.max(0, c - 1);
      if (info.movement !== 'stay') {
        const nextId = cellId(INITIAL_ROWS[nr].key, DEMO_COLUMNS[nc].key);
        setSelection({ anchor: nextId, focus: nextId });
      }
    }
    focusGrid();
  }, [applyUpdates, editing, focusGrid]);

  const applyPaste = useCallback((text: string) => {
    if (editing) return;
    const pastedRows = text.replace(/\r/g, '').split('\n').filter((line, index, all) => !(line === '' && index === all.length - 1));
    if (pastedRows.length === 0) return;
    const startId = selectionRef.current?.anchor ?? cellId('r1', 'a');
    const start = splitCell(startId);
    const startRow = Math.max(0, INITIAL_ROWS.findIndex(row => row.key === start.rowKey));
    const startCol = Math.max(0, columnIndex(start.colKey));
    const previousRows = rowsRef.current;
    const cells: { key: string; raw: string; snapshot: number | null }[] = [];
    let lastId = startId;
    pastedRows.forEach((line, rOffset) => {
      const row = INITIAL_ROWS[startRow + rOffset];
      if (!row) return;
      line.split('\t').forEach((value, cOffset) => {
        const column = DEMO_COLUMNS[startCol + cOffset];
        if (!column) return;
        const id = cellId(row.key, column.key);
        lastId = id;
        cells.push({ key: id, raw: value, snapshot: snapshotOf(readCell(previousRows, id)) });
      });
    });
    if (cells.length === 0) return;
    const plan = planNumericPaste(PLAIN_NUMERIC_ADAPTER, cells, { allowClear: true });
    if (!plan.ok) {
      setErrors(plan.cells.flatMap(cell => cell.error && !cell.blank ? [{ key: cell.key, message: cell.error.message }] : []));
      setStatus(`${plan.errors} ${plan.errors === 1 ? 'cell' : 'cells'} not changed — nothing was written`);
      focusGrid();
      return;
    }
    applyUpdates(plan.texts, { anchor: startId, focus: lastId });
    setErrors([]);
    setStatus(`Pasted ${cells.length} ${cells.length === 1 ? 'cell' : 'cells'}`);
    focusGrid();
  }, [applyUpdates, editing, focusGrid]);

  const undo = useCallback(() => {
    if (history.length === 0) return;
    const prior = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setRows(prior);
    setEditing(null);
    setErrors([]);
    setStatus('Undid last change');
    focusGrid();
  }, [focusGrid, history]);

  useEffect(() => {
    const onPointerUp = () => { draggingRef.current = false; };
    window.addEventListener('pointerup', onPointerUp);
    return () => window.removeEventListener('pointerup', onPointerUp);
  }, []);

  const moveSelection = (dr: number, dc: number) => {
    const current = activeCell ? splitCell(activeCell) : splitCell(cellId('r1', 'a'));
    const r = Math.max(0, Math.min(INITIAL_ROWS.length - 1, INITIAL_ROWS.findIndex(row => row.key === current.rowKey) + dr));
    const c = Math.max(0, Math.min(DEMO_COLUMNS.length - 1, columnIndex(current.colKey) + dc));
    const id = cellId(INITIAL_ROWS[r].key, DEMO_COLUMNS[c].key);
    setSelection({ anchor: id, focus: id });
  };

  const onGridKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (editing) return;
    const key = event.key;
    if ((event.metaKey || event.ctrlKey) && key.toLowerCase() === 'z') {
      event.preventDefault();
      undo();
      return;
    }
    if ((event.metaKey || event.ctrlKey) && key.toLowerCase() === 'v') {
      event.preventDefault();
      const clipboard = typeof navigator !== 'undefined' ? navigator.clipboard : undefined;
      if (clipboard?.readText) {
        void clipboard.readText().then(text => applyPaste(text)).catch(() => {});
      }
      return;
    }
    if (key === 'ArrowDown') { event.preventDefault(); moveSelection(1, 0); return; }
    if (key === 'ArrowUp') { event.preventDefault(); moveSelection(-1, 0); return; }
    if (key === 'ArrowRight') { event.preventDefault(); moveSelection(0, 1); return; }
    if (key === 'ArrowLeft') { event.preventDefault(); moveSelection(0, -1); return; }
    if ((key === 'Enter' || key === 'F2') && activeCell) {
      event.preventDefault();
      setErrors([]);
      setSelection({ anchor: activeCell, focus: activeCell });
      openEditor(activeCell, {
        seed: readCell(rows, activeCell),
        selectAllOnOpen: true,
      });
      return;
    }
    if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey && activeCell) {
      event.preventDefault();
      const targets = selectedCells.length > 1 ? selectedCells : [activeCell];
      openEditor(activeCell, { seed: key, selectAllOnOpen: false, targets });
    }
  };

  const selectCell = (id: string, extend: boolean) => {
    if (editing) return;
    setErrors([]);
    if (extend && selection) {
      setSelection({ anchor: selection.anchor, focus: id });
    } else {
      setSelection({ anchor: id, focus: id });
    }
  };

  const selectedCount = selectedCells.length;
  const editingTarget = editing ? splitCell(editing.base) : null;

  return (
    <div className="flex flex-col gap-3" data-testid="numeric-grid-demo">
      <div className="flex flex-wrap items-center gap-2">
        <div
          ref={gridRef}
          role="grid"
          aria-label="Plain numeric grid"
          aria-readonly={false}
          tabIndex={0}
          data-testid="numeric-grid"
          data-paste-owner=""
          className="inline-block w-max max-w-full overflow-x-auto rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] p-1 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]"
          onKeyDown={onGridKeyDown}
          onPaste={event => {
            if (editing) return;
            event.preventDefault();
            const text = event.clipboardData.getData('text/plain');
            if (text) applyPaste(text);
          }}
        >
          <div role="row" className="flex items-center border-b border-[color:var(--ui-border)]">
            <div role="columnheader" className="w-10 shrink-0 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[color:var(--ui-text-muted)]">#</div>
            {DEMO_COLUMNS.map(column => (
              <div
                key={column.key}
                role="columnheader"
                className="w-[130px] shrink-0 px-2 py-1 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-[color:var(--ui-text-muted)]"
              >
                {column.label}
              </div>
            ))}
          </div>
          {rows.map((row, rowIndex) => (
            <div role="row" key={row.key} className="flex items-stretch">
              <div role="rowheader" className="flex w-10 shrink-0 items-center px-2 text-[11px] tabular-nums text-[color:var(--ui-text-muted)]">
                {rowIndex + 1}
              </div>
              {DEMO_COLUMNS.map(column => {
                const id = cellId(row.key, column.key);
                const isSelected = selectedCells.includes(id);
                const isActive = activeCell === id;
                const isEditing = editing && editing.base === id;
                const raw = row[column.key];
                const blank = raw.trim() === '';
                return (
                  <div
                    key={column.key}
                    role="gridcell"
                    aria-label={`${column.label} row ${rowIndex + 1}: ${blank ? 'blank' : raw}`}
                    aria-selected={isSelected}
                    data-testid={`numeric-cell-${row.key}-${column.key}`}
                    data-selected={isSelected ? 'true' : 'false'}
                    data-value={raw}
                    tabIndex={-1}
                    className={`relative flex h-8 w-[130px] shrink-0 items-center justify-end border-l border-[color:var(--ui-border)] px-1 text-[12px] tabular-nums outline-none ${
                      isSelected
                        ? isActive
                          ? 'z-[1] bg-[var(--ui-accent-soft-bg)] ring-1 ring-inset ring-[var(--ui-accent-solid)]'
                          : 'bg-[var(--ui-accent-soft-bg)]'
                        : 'bg-transparent'
                    }`}
                    onPointerDown={event => {
                      if (event.button !== 0) return;
                      if ((event.target as HTMLElement).closest('textarea')) return;
                      event.preventDefault();
                      gridRef.current?.focus();
                      selectCell(id, event.shiftKey);
                      if (!event.shiftKey) {
                        draggingRef.current = true;
                        setSelection({ anchor: id, focus: id });
                      }
                    }}
                    onPointerEnter={() => {
                      if (!draggingRef.current || editing) return;
                      const anchorId = selectionRef.current?.anchor ?? id;
                      setSelection({ anchor: anchorId, focus: id });
                    }}
                    onDoubleClick={event => {
                      if ((event.target as HTMLElement).closest('textarea')) return;
                      setSelection({ anchor: id, focus: id });
                      openEditor(id, { seed: raw, selectAllOnOpen: true });
                    }}
                  >
                    {isEditing && editing && editingTarget ? (
                      <NumericEntryField
                        value={editing.draft}
                        onChange={draft => setEditing(previous => previous ? { ...previous, draft } : previous)}
                        adapter={PLAIN_NUMERIC_ADAPTER}
                        baseValue={snapshotOf(readCell(rows, editing.base))}
                        autoFocus
                        selectAllOnOpen={editing.selectAllOnOpen}
                        ariaLabel={`${column.label} row ${rowIndex + 1} value`}
                        testId="numeric-grid-editor"
                        bare
                        inputStyle={{ textAlign: 'right', padding: '0 4px', lineHeight: '30px', fontSize: 12 }}
                        onCommit={info => commitEdit({ draft: info.draft, movement: info.movement })}
                        onCancel={() => {
                          setEditing(null);
                          setErrors([]);
                          setStatus('Edit cancelled');
                          focusGrid();
                        }}
                      />
                    ) : (
                      <span className={`w-full text-right tabular-nums ${blank ? 'text-[color:var(--ui-text-disabled)]' : 'text-[color:var(--ui-input-text)]'}`}>
                        {blank ? '—' : raw}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[color:var(--ui-text-muted)]">
        <Button
          variant="subtle"
          size="minimal"
          className="ui-touch-editable"
          disabled={history.length === 0}
          data-testid="numeric-grid-undo"
          onClick={undo}
        >
          Undo
        </Button>
        <span data-testid="numeric-grid-selection">
          {selectedCount === 0 ? 'No cell selected' : `${selectedCount} ${selectedCount === 1 ? 'cell' : 'cells'} selected`}
        </span>
        <span
          data-testid="numeric-grid-status"
          role={errors.length > 0 ? 'alert' : 'status'}
          aria-live={errors.length > 0 ? 'assertive' : 'polite'}
          className={errors.length > 0 ? 'font-medium text-[color:var(--ui-danger-text)]' : undefined}
        >
          {status}
        </span>
      </div>

      {errors.length > 0 && (
        <div
          data-testid="numeric-grid-errors"
          className="rounded-md border border-[color:var(--ui-danger-text)] bg-[var(--ui-card-bg)] px-3 py-2 text-[11px] text-[color:var(--ui-text-muted)]"
        >
          <details>
            <summary className="cursor-pointer select-none font-medium text-[color:var(--ui-text-strong)]">
              Show {errors.length} {errors.length === 1 ? 'issue' : 'issues'}
            </summary>
            <ul className="mt-1 list-disc space-y-0.5 pl-4">
              {errors.map(error => {
                const cell = splitCell(error.key);
                const column = DEMO_COLUMNS.find(item => item.key === cell.colKey)?.label ?? cell.colKey;
                const rowIndex = INITIAL_ROWS.findIndex(row => row.key === cell.rowKey) + 1;
                return (
                  <li key={error.key}>
                    {column} row {rowIndex}: {error.message}
                  </li>
                );
              })}
            </ul>
          </details>
        </div>
      )}
      <p className="text-[11px] leading-snug text-[color:var(--ui-text-muted)]" data-testid="numeric-grid-hint">
        Click a cell, then type a number or calculation (for example <code>500/2+500</code>),
        select a range and type <code>*2</code> to adjust every cell from its own snapshot,
        or paste TSV arithmetic. <code>0</code> is a real value; <code>—</code> is blank/unknown.
        Enter applies arithmetic in place and advances after a plain number; Tab moves right;
        Escape cancels.
      </p>
    </div>
  );
}

/** Standalone optional numeric field (no grid, no Book/catalogue). */
export function NumericEntryDemo() {
  const [value, setValue] = useState('500/2+500');
  const [commits, setCommits] = useState<string[]>([]);
  const [saved, setSaved] = useState('10');
  const adapter = useMemo(() => PLAIN_NUMERIC_ADAPTER, []);
  return (
    <div className="flex flex-col gap-3" data-testid="numeric-entry-demo">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-[220px] flex-1 flex-col gap-1 text-[11px] text-[color:var(--ui-text-muted)]">
          <span>Inline calculator (base value: {saved})</span>
          <NumericEntryField
            value={value}
            onChange={setValue}
            adapter={adapter}
            baseValue={Number(saved)}
            baseLabel={saved}
            placeholder="500/2+500"
            testId="numeric-entry-input"
            previewPlacement="below"
            showLiteralPreview
            literalEnterMovement="stay"
            onCommit={info => {
              setCommits(previous => [...previous, info.draft]);
              if (info.value !== undefined) {
                setSaved(String(info.value));
                setValue(String(info.value));
              }
            }}
            onCancel={() => setValue(saved)}
          />
        </label>
        <div className="flex flex-col gap-1 text-[11px] text-[color:var(--ui-text-muted)]">
          <span>Disabled</span>
          <NumericEntryField
            value="0"
            onChange={() => {}}
            adapter={adapter}
            baseValue={0}
            disabled
            ariaLabel="Disabled numeric field"
            testId="numeric-entry-disabled"
            previewPlacement="below"
            className="w-[120px]"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4 text-[11px] text-[color:var(--ui-text-muted)]">
        <span data-testid="numeric-entry-commits">
          {commits.length === 0 ? 'no commits' : commits.map(item => `committed ${item}`).join(' / ')}
        </span>
        <span data-testid="numeric-entry-saved">base: {saved}</span>
      </div>
    </div>
  );
}
