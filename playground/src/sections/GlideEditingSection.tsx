import React, { useCallback, useMemo, useRef, useState } from 'react';
import { DemoCard } from '../shell/chrome';
import {
  FormulaInput, FormulaBrowserDialog, createCatalogSuggestionProvider,
  type FormulaCatalogEntry, type FormulaInputHandle, type FormulaPreview,
} from '../../../src/index';
import {
  GhostValueText, ghostValue, ghostValueFromLayer, type GhostValue,
} from '../../../src/index';
import {
  SelectionStatsBar, useGlideSelectionStats, defaultSelectionStatView,
  sumReducer, countReducer, formatDurationValue, formatClockTime,
  createClockAdapter, previewTypedMath, parseClockInput, formatDateTimeOperator,
  type SelectionStatsInput, type SelectionStatsSelectionInput,
  type SelectionStatResult, type SelectionStatView,
} from '../../../src/index';
import { InertNavigationDemo, StickyRowsDemo } from '../glideInertDemo';

// ---------------------------------------------------------------------------
// FormulaInput + FormulaBrowser fixture (RM-469)
// ---------------------------------------------------------------------------

const FORMULA_CATALOG: FormulaCatalogEntry[] = [
  { key: 'SHOOT_DAYS', kind: 'global', label: 'Shoot days', detail: 'Production days in the schedule', example: 'SHOOT_DAYS * 2', keywords: 'days schedule', category: 'globals' },
  { key: 'PREP_WEEKS', kind: 'global', label: 'Prep weeks', detail: 'Prep days ÷ 5', example: 'PREP_WEEKS + 1', category: 'globals' },
  { key: 'ROUND', kind: 'function', label: 'ROUND', insert: 'ROUND(', detail: 'Round to a number of decimals', example: 'ROUND(Qty * 1.125, 2)', category: 'functions' },
  { key: 'MAX', kind: 'function', label: 'MAX', insert: 'MAX(', detail: 'Largest argument', example: 'MAX(Qty, 10)', category: 'functions' },
];

const FORMULA_SUGGESTIONS = createCatalogSuggestionProvider(FORMULA_CATALOG, {
  groupOrder: ['functions', 'globals'],
  groupLabels: { functions: 'Functions', globals: 'Schedule values' },
});

const FORMULA_SYMBOLS: Record<string, number> = { SHOOT_DAYS: 8, PREP_WEEKS: 2 };

function evaluateSimpleFormula(text: string): FormulaPreview {
  const expr = text.trim();
  if (!expr) return { result: '' };
  const tokens: Array<string | number> = [];
  let pos = 0;
  while (pos < expr.length) {
    const ch = expr[pos];
    if (/\s/.test(ch)) { pos++; continue; }
    if (/[0-9.]/.test(ch)) {
      const match = /^\d+(?:\.\d+)?/.exec(expr.slice(pos));
      if (!match) return { result: '#VALUE!', error: 'Invalid number' };
      tokens.push(Number(match[0]));
      pos += match[0].length;
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      const match = /^[A-Za-z_][A-Za-z0-9_]*/.exec(expr.slice(pos));
      if (!match) return { result: '#VALUE!', error: 'Invalid name' };
      tokens.push(match[0]);
      pos += match[0].length;
      continue;
    }
    if ('+-*/(),'.includes(ch)) { tokens.push(ch); pos++; continue; }
    return { result: '#VALUE!', error: `Unexpected character “${ch}”` };
  }
  let index = 0;
  const peek = () => tokens[index];
  const used = new Set<string>();
  const fail = (code: string, message: string): never => { throw new Error(`${code}\u0000${message}`); };
  const parseExpression = (): number => {
    let value = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = tokens[index++] as string;
      const rhs = parseTerm();
      value = op === '+' ? value + rhs : value - rhs;
    }
    return value;
  };
  const parseTerm = (): number => {
    let value = parseFactor();
    while (peek() === '*' || peek() === '/') {
      const op = tokens[index++] as string;
      const rhs = parseFactor();
      if (op === '/') {
        if (rhs === 0) fail('#DIV/0!', 'Cannot divide by zero');
        value = value / rhs;
      } else value = value * rhs;
    }
    return value;
  };
  const parseFactor = (): number => {
    const token = tokens[index++];
    if (typeof token === 'number') return token;
    if (token === '(') {
      const value = parseExpression();
      if (tokens[index++] !== ')') fail('incomplete', 'Incomplete expression');
      return value;
    }
    if (token === '-') return -parseFactor();
    if (typeof token === 'string' && /^[A-Za-z_]/.test(token)) {
      if (peek() === '(') {
        index++;
        const args: number[] = [];
        if (peek() !== ')') {
          args.push(parseExpression());
          while (peek() === ',') { index++; args.push(parseExpression()); }
        }
        if (tokens[index++] !== ')') fail('incomplete', 'Incomplete expression');
        if (token === 'ROUND') { const digits = args[1] ?? 0; const f = 10 ** Math.trunc(digits); return Math.round(args[0] * f) / f; }
        if (token === 'MAX') return Math.max(...args);
        return fail('#REF!', `Unknown function ${token}`);
      }
      if (token in FORMULA_SYMBOLS) {
        used.add(token);
        return FORMULA_SYMBOLS[token];
      }
      return fail('#REF!', `Unknown symbol ${token}`);
    }
    return fail('incomplete', 'Incomplete expression');
  };
  try {
    const value = parseExpression();
    if (index < tokens.length) return { result: '#VALUE!', error: 'Unexpected trailing input' };
    if (!Number.isFinite(value)) return { result: '#VALUE!', error: 'Result is not finite' };
    const rounded = Math.round(value * 1e8) / 1e8;
    const detail = [...used].map(key => `${key} = ${FORMULA_SYMBOLS[key]}`).join(' · ');
    return {
      result: String(rounded),
      ...(detail ? { detail } : {}),
    };
  } catch (error) {
    const [code, message] = (error instanceof Error ? error.message : String(error)).split('\u0000');
    if (code === 'incomplete') return { result: '…', error: message || 'Incomplete expression' };
    return { result: code || '#VALUE!', error: message || 'Invalid expression' };
  }
}

function decorateSimpleFormula(draft: string) {
  const decorations = [];
  const pattern = /\b(?:SHOOT_DAYS|PREP_WEEKS)\b/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(draft)) !== null) {
    const shoot = match[0] === 'SHOOT_DAYS';
    decorations.push({
      start: match.index,
      end: match.index + match[0].length,
      id: match[0],
      color: shoot ? '#e0f2fe' : '#dcfce7',
      backgroundColor: shoot ? '#0369a1' : '#15803d',
      title: `${match[0]} = ${FORMULA_SYMBOLS[match[0]]}`,
    });
  }
  return decorations;
}

function FormulaInputDemo() {
  const inputRef = useRef<FormulaInputHandle>(null);
  const [committed, setCommitted] = useState('SHOOT_DAYS * 2');
  const [draft, setDraft] = useState('SHOOT_DAYS * 2');
  const [commits, setCommits] = useState<string[]>([]);
  const [cancels, setCancels] = useState(0);
  const [entryTriggers, setEntryTriggers] = useState(0);
  const [browserOpen, setBrowserOpen] = useState(false);
  return (
    <div className="flex flex-col gap-2" data-testid="formula-input-demo">
      <div className="flex items-start gap-3">
        <FormulaInput
          ref={inputRef}
          value={committed}
          ariaLabel="Formula expression"
          testId="formula-input"
          suggestions={FORMULA_SUGGESTIONS}
          preview={evaluateSimpleFormula}
          decorate={decorateSimpleFormula}
          onDraftChange={setDraft}
          onEntryTrigger={() => setEntryTriggers(count => count + 1)}
          onOpenBrowser={() => setBrowserOpen(true)}
          browserOpen={browserOpen}
          onCommit={(expression, info) => {
            setCommitted(expression);
            setCommits(previous => [...previous, `${expression}|${info.changed ? 'changed' : 'same'}|${info.movement}`]);
          }}
          onCancel={() => setCancels(count => count + 1)}
        />
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[color:var(--ui-text-muted)]">
        <span data-testid="formula-committed-value">committed: {committed}</span>
        <span data-testid="formula-draft-value">draft: {draft}</span>
        <span data-testid="formula-commit-log">{commits.join(' / ') || 'no commits'}</span>
        <span data-testid="formula-entry-triggers">{entryTriggers}</span>
        <span data-testid="formula-cancel-count">{cancels}</span>
      </div>
      <FormulaBrowserDialog
        open={browserOpen}
        onClose={() => setBrowserOpen(false)}
        entries={FORMULA_CATALOG}
        categoryOrder={['functions', 'globals']}
        categoryLabels={{ functions: 'Functions', globals: 'Schedule values' }}
        onInsert={entry => {
          inputRef.current?.insert(entry.insert ?? entry.key);
        }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// GhostValueText fixture (RM-471)
// ---------------------------------------------------------------------------

const COMPUTED_GHOST = ghostValueFromLayer({
  value: '08:00',
  inherited: true,
  explanation: 'Following the first-scene call',
  sourceKey: 'onSet',
});

const RELATIVE_GHOST = ghostValue({
  value: '07:30',
  origin: 'relative',
  rawOverride: '-30m',
  explanation: '30m before Costume',
  sourceKey: 'costume',
});

const INITIAL_ARRIVAL = ghostValueFromLayer({
  value: '06:15',
  overridden: true,
  rawOverride: '6:15am',
  explanation: 'Arrival override',
  sourceKey: 'arrival',
});

function GhostValueDemo() {
  const [arrival, setArrival] = useState<GhostValue<string>>(INITIAL_ARRIVAL);
  const [resets, setResets] = useState(0);
  return (
    <div className="flex flex-col gap-2" data-testid="ghost-value-demo">
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <span className="text-[11px] text-[color:var(--ui-text-muted)]">On Set</span>
        <GhostValueText ghost={COMPUTED_GHOST} testId="ghost-computed" />
        <span className="text-[11px] text-[color:var(--ui-text-muted)]">Costume</span>
        <GhostValueText ghost={RELATIVE_GHOST} testId="ghost-relative" />
        <span className="text-[11px] text-[color:var(--ui-text-muted)]">Arrival</span>
        <GhostValueText
          ghost={arrival}
          testId="ghost-arrival"
          onReset={() => {
            setArrival(ghostValue({
              value: '08:00',
              origin: 'computed',
              explanation: 'Override cleared; recomputed from the chain',
              sourceKey: 'arrival',
            }));
            setResets(count => count + 1);
          }}
        />
      </div>
      <span className="text-[11px] text-[color:var(--ui-text-muted)]" data-testid="ghost-reset-count">
        resets: {resets}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Selection statistics fixture (RM-468) — money (minor units) + minutes + count
// ---------------------------------------------------------------------------

const STATS_BOUNDS = {
  rowKeys: ['r0', 'r1', 'r2'],
  columns: [
    { key: 'money', label: 'Budget' },
    { key: 'duration', label: 'Minutes' },
    { key: 'eur', label: 'EUR' },
  ],
};

const STATS_CELLS: Record<string, { value: unknown; kind?: string; unit?: string; role?: string }> = {
  'r0:money': { value: 1200, kind: 'money', unit: 'GBP' },
  'r0:duration': { value: 90, kind: 'duration', unit: 'minutes' },
  'r0:eur': { value: 500, kind: 'money', unit: 'EUR' },
  'r1:money': { value: 800, kind: 'money', unit: 'GBP' },
  'r1:duration': { value: 45, kind: 'duration', unit: 'minutes' },
  'r1:eur': { value: 200, kind: 'money', unit: 'EUR' },
  'r2:money': { value: 0, kind: 'money', unit: 'GBP' },
  'r2:duration': { value: null, kind: 'duration', unit: 'minutes', blank: true },
  'r2:eur': { value: null, kind: 'money', unit: 'EUR', blank: true },
};

const STATS_REDUCERS = [
  sumReducer({ id: 'sum', kind: 'money' }),
  sumReducer({ id: 'minutes', kind: 'duration', unit: 'minutes' }),
  countReducer({ id: 'count' }),
];

function formatStatsStat(stat: SelectionStatResult): SelectionStatView {
  if (stat.id === 'sum') {
    if (stat.status === 'mixed') {
      return { text: 'Mixed currencies', ariaLabel: 'Money total: mixed currencies', copyable: false };
    }
    if (typeof stat.value === 'number') {
      const display = `£${(stat.value / 100).toFixed(2)}`;
      return {
        text: display,
        copyText: `${(stat.value / 100).toFixed(2)} ${stat.unit ?? 'GBP'}`,
        ariaLabel: `Money total ${display}`,
      };
    }
  }
  if (stat.id === 'minutes' && typeof stat.value === 'number') {
    const display = formatDurationValue(stat.value);
    return { text: display, copyText: `${stat.value} minutes`, ariaLabel: `Elapsed minutes ${display}` };
  }
  if (stat.id === 'count' && typeof stat.value === 'number') {
    return { text: `${stat.value} cells`, copyText: String(stat.value), ariaLabel: `${stat.value} cells selected` };
  }
  return defaultSelectionStatView(stat);
}

function SelectionStatsDemo() {
  const [selection, setSelection] = useState<SelectionStatsSelectionInput | null>(null);
  const [copyLog, setCopyLog] = useState<string[]>([]);
  const readCell = useCallback((key: { rowKey: string; colKey: string }) => {
    return STATS_CELLS[`${key.rowKey}:${key.colKey}`] ?? null;
  }, []);
  const input = useMemo<SelectionStatsInput>(() => ({
    selection,
    bounds: STATS_BOUNDS,
    revision: JSON.stringify(selection),
    readCell,
    reducers: STATS_REDUCERS,
  }), [readCell, selection]);
  const state = useGlideSelectionStats(input);
  const choose = (next: SelectionStatsSelectionInput | null) => setSelection(next);
  return (
    <div className="flex flex-col gap-2" data-testid="selection-stats-demo">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" data-testid="stats-select-gbp" onClick={() => choose({ ranges: [{ x: 0, y: 0, width: 1, height: 2 }] })}>GBP rows</button>
        <button type="button" data-testid="stats-select-mixed" onClick={() => choose({ ranges: [{ x: 0, y: 0, width: 3, height: 1 }] })}>Mixed row</button>
        <button type="button" data-testid="stats-select-zero" onClick={() => choose({ ranges: [{ x: 0, y: 2, width: 1, height: 1 }] })}>Zero cell</button>
        <button type="button" data-testid="stats-select-none" onClick={() => choose(null)}>Clear selection</button>
        <input id="stats-focus-probe" data-testid="stats-focus-probe" aria-label="Focus probe" className="w-24 text-xs" defaultValue="" />
      </div>
      <SelectionStatsBar
        state={state}
        testId="selection-stats-bar"
        format={formatStatsStat}
        ariaLabel="Selection summary"
        emptyLabel="No values selected"
        onCopy={(text, stat) => {
          setCopyLog(previous => [...previous, `${stat.id}:${text}`]);
        }}
      />
      <span className="text-[11px] text-[color:var(--ui-text-muted)]" data-testid="stats-copy-log">
        {copyLog.join(' / ') || 'no copies'}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Date/time typed-math fixture (RM-477)
// ---------------------------------------------------------------------------

function DateTimeEntryDemo() {
  const clock = useMemo(() => createClockAdapter({ style: '24h' }), []);
  const [value, setValue] = useState('08:00');
  const [text, setText] = useState('');
  const [commits, setCommits] = useState(0);
  const mathMode = text.startsWith('=');
  const mathPreview = mathMode ? previewTypedMath(clock, value, text.slice(1)) : null;
  const plainOutcome = !mathMode && text.trim() ? parseClockInput(text) : null;
  let previewText = '';
  if (mathMode && mathPreview) {
    if (mathPreview.status === 'valid') previewText = mathPreview.display.text;
    else if (mathPreview.status === 'incomplete') previewText = `${clock.format(value)} ${formatDateTimeOperator(mathPreview.operator)}…`;
    else if (mathPreview.status === 'invalid') previewText = mathPreview.message;
  } else if (plainOutcome) {
    if (plainOutcome.status === 'valid') previewText = formatClockTime(plainOutcome.value, '24h');
    else if (plainOutcome.status === 'invalid') previewText = plainOutcome.message;
  }
  const commit = () => {
    if (mathMode && mathPreview?.status === 'valid') {
      setValue(mathPreview.value);
      setCommits(count => count + 1);
      setText('');
      return;
    }
    if (plainOutcome?.status === 'valid') {
      setValue(plainOutcome.value);
      setCommits(count => count + 1);
      setText('');
    }
  };
  return (
    <div className="flex flex-col gap-2" data-testid="datetime-entry-demo">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm tabular-nums" data-testid="datetime-value">{value}</span>
        <input
          type="text"
          data-testid="datetime-input"
          aria-label="Time entry"
          placeholder="=+2h 5m"
          value={text}
          onChange={event => setText(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Enter') {
              event.preventDefault();
              commit();
            } else if (event.key === 'Escape') {
              event.preventDefault();
              setText('');
            }
          }}
          className="w-40 rounded border border-[color:var(--ui-input-border)] bg-transparent px-2 py-1 text-xs tabular-nums"
        />
      </div>
      <div className="flex flex-wrap gap-x-4 text-[11px] text-[color:var(--ui-text-muted)]">
        <span data-testid="datetime-preview">{previewText || '—'}</span>
        <span data-testid="datetime-commits">{commits}</span>
      </div>
    </div>
  );
}

export const GlideEditingSection: React.FC = () => (
  <>
    <DemoCard
      wide
      label="Inert cells, merged spans and arrow navigation"
      hint="RM-463: selectable:false cells are display-only stops (no focus, click, hover, edit, fill, clear or paste target). Right/Left exit a merged heading at its edge (Producers → Fringes in one press); vertical arrows skip an entirely inert row; entering a span from below anchors at its first column while the next vertical move keeps the intended column; inert cells stay blank in copied rectangles and never receive writes."
      testId="glide-inert-card"
    >
      <InertNavigationDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Sticky category and account ancestors"
      hint="RM-472: host-provided parent row indexes pin the current category + account under the column headers while their children scroll; the next sibling replaces the previous pinned stack. Pinned cells are the same data rows — never duplicated — and stay clickable."
      testId="glide-sticky-card"
    >
      <StickyRowsDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Formula input, suggestions, decorations & browser"
      hint="RM-469: plain-text formula field with caret insertion, catalog suggestions via SearchMenu, live preview/error and reference decorations from host callbacks. Type a fragment (ROU), pick a suggestion, press Escape to revert; F1/book opens the generic browser and inserts at the caret. The host evaluator stays authoritative."
      testId="formula-input-card"
    >
      <FormulaInputDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Ghost values — computed, relative and explicit"
      hint="RM-471: computed/inherited values render muted, explicit overrides use normal text and relative overrides show the ± expression indicator. Focus or hover the value to read its source; reset is an explicit host action (here it clears the Arrival override)."
      testId="ghost-value-card"
    >
      <GhostValueDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Headless selection statistics + optional bar"
      hint="RM-468: reduce a selection once (headless), then show the formatted results. Integer money totals stay unit-safe (GBP + EUR reports mixed currencies instead of a bogus sum), elapsed minutes use their own consumer, zero is valid, and copy never steals focus."
      testId="selection-stats-card"
    >
      <SelectionStatsDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Date/time typed math"
      hint="RM-477: select the field and type = then + 2h 5m — the preview shows 08:00 + 2h 5m → 10:05; Enter applies once, Escape cancels. The kit adapters own calendar/clock/duration grammar; the host owns the input and commit."
      testId="datetime-entry-card"
    >
      <DateTimeEntryDemo />
    </DemoCard>
  </>
);
