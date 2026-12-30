import React, { useRef, useState } from 'react';
import {
  Button, FormulaInput, FormulaBrowserDialog, createCatalogSuggestionProvider,
  type FormulaCatalogEntry, type FormulaInputHandle, type FormulaPreview,
  type FormulaSuggestionContext, type FormulaSuggestionResult,
} from '../../src/index';
import { FormulaStat, FormulaStats } from './formulaStatus';

// ---------------------------------------------------------------------------
// FormulaInput + FormulaBrowser fixtures (RM-469 + generic parity additions)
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

export function evaluateSimpleFormula(text: string): FormulaPreview {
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

function evaluatePopoverFormula(draft: string): FormulaPreview {
  const base = evaluateSimpleFormula(draft);
  if (!base.error) {
    const match = /^([A-Z_]+|\d+)\s*\*\s*(\d+)$/.exec(draft.trim());
    if (match) {
      const left = match[1] in FORMULA_SYMBOLS ? FORMULA_SYMBOLS[match[1]] : Number(match[1]);
      return { ...base, equation: { left: String(left), right: `× ${match[2]}`, result: base.result } };
    }
  }
  return base;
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

export function FormulaInputDemo() {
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
            setCommits(previous => [
              ...previous,
              `${expression} · ${info.changed ? 'changed' : 'unchanged'} · ${info.movement}`,
            ]);
          }}
          onCancel={() => setCancels(count => count + 1)}
        />
      </div>
      <FormulaStats>
        <FormulaStat label="Committed" testId="formula-committed-value">{committed}</FormulaStat>
        <FormulaStat label="Draft" testId="formula-draft-value">{draft || '—'}</FormulaStat>
        <FormulaStat label="Last commit" testId="formula-commit-log">
          {commits.length > 0 ? commits[commits.length - 1] : 'No commits yet'}
        </FormulaStat>
        <FormulaStat label="Commits" testId="formula-commit-count">{commits.length}</FormulaStat>
        <FormulaStat label="Entry triggers" testId="formula-entry-triggers">{entryTriggers}</FormulaStat>
        <FormulaStat label="Cancels" testId="formula-cancel-count">{cancels}</FormulaStat>
      </FormulaStats>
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

export function FormulaPopoverDemo() {
  const [committed, setCommitted] = useState('SHOOT_DAYS * 2');
  const [commits, setCommits] = useState(0);
  return (
    <div className="flex flex-col gap-2" data-testid="formula-popover-demo">
      <div className="flex justify-end">
        <FormulaInput
          value={committed}
          ariaLabel="Popover formula expression"
          testId="formula-popover-input"
          preview={evaluatePopoverFormula}
          previewPlacement="popover"
          decorate={decorateSimpleFormula}
          suggestions={FORMULA_SUGGESTIONS}
          onCommit={expression => {
            setCommitted(expression);
            setCommits(count => count + 1);
          }}
        />
      </div>
      <FormulaStats>
        <FormulaStat label="Commits" testId="formula-popover-commits">{commits}</FormulaStat>
      </FormulaStats>
    </div>
  );
}

export function FormulaWrapDemo() {
  const [committed, setCommitted] = useState('SHOOT_DAYS * 2');
  const [commits, setCommits] = useState<string[]>([]);
  const [selection, setSelection] = useState('0:0');
  const [bareCommitted, setBareCommitted] = useState('SHOOT_DAYS + 1');
  return (
    <div className="flex flex-col gap-3" data-testid="formula-wrap-demo">
      <div className="w-56">
        <FormulaInput
          value={committed}
          ariaLabel="Wrapping formula expression"
          testId="formula-wrap-input"
          wrap
          maxLines={3}
          preview={evaluateSimpleFormula}
          decorate={decorateSimpleFormula}
          onSelectionChange={next => setSelection(`${next.start}:${next.end}`)}
          onCommit={expression => {
            setCommitted(expression);
            setCommits(previous => [...previous, expression]);
          }}
        />
      </div>
      <FormulaStats>
        <FormulaStat label="Commits" testId="formula-wrap-commits">
          {commits.length > 0 ? commits.join(' / ') : 'No commits yet'}
        </FormulaStat>
        <FormulaStat label="Selection" testId="formula-wrap-selection">{selection}</FormulaStat>
      </FormulaStats>
      <div className="flex items-center gap-2" data-testid="formula-bare-demo">
        <span className="text-[11px] text-[color:var(--ui-text-muted)]">Inline grid cell</span>
        <div className="w-44 rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2 py-1">
          <FormulaInput
            value={bareCommitted}
            ariaLabel="Inline bare formula"
            testId="formula-bare-input"
            bare
            wrap
            leading={<span aria-hidden="true" data-testid="formula-bare-prefix" className="text-xs text-[color:var(--ui-text-muted)]">=</span>}
            inputStyle={{ color: '#0369a1' }}
            preview={evaluateSimpleFormula}
            onCommit={setBareCommitted}
          />
        </div>
      </div>
    </div>
  );
}

const LINE_SUGGESTIONS = [
  { id: 'prop:Qty', label: 'Qty', detail: 'charged quantity', group: 'props', insert: 'Qty' },
  { id: 'prop:Rate', label: 'Rate', detail: 'rate in the line currency', group: 'props', insert: 'Rate' },
  { id: 'prop:Mult', label: 'Mult', detail: 'multiplier', group: 'props', insert: 'Mult' },
  { id: 'prop:Total', label: 'Total', detail: 'line amount', group: 'props', insert: 'Total' },
  { id: 'ref:LINK_QTY', label: 'LINK_QTY', detail: 'live schedule quantity', group: 'refs', insert: 'LINK_QTY' },
];

function lineSuggestions(context: FormulaSuggestionContext): FormulaSuggestionResult | null {
  if (!context.draft.startsWith('@')) return null;
  const query = context.draft.slice(1).toLowerCase();
  const items = LINE_SUGGESTIONS
    .filter(item => !query || item.label.toLowerCase().includes(query) || item.detail.includes(query))
    .map(item => ({
      ...item,
      replaceRange: { start: 0, end: context.draft.length },
      payload: { source: 'line' },
    }));
  if (items.length === 0) return null;
  return {
    key: `line:${context.draft}`,
    query: '',
    items,
    groups: [
      { key: 'props', label: 'Properties', count: 4 },
      { key: 'refs', label: 'References', count: 1 },
    ],
    browseExpanded: true,
    expandableGroups: true,
    groupExpandMode: 'single',
    highlightOnOpen: false,
    selectedId: 'prop:Rate',
  };
}

export function FormulaSuggestionsDemo() {
  const [committed, setCommitted] = useState('@');
  const [draft, setDraft] = useState('@');
  const [applied, setApplied] = useState<string[]>([]);
  return (
    <div className="flex flex-col gap-2" data-testid="formula-suggestions-demo">
      <div className="w-64">
        <FormulaInput
          value={committed}
          ariaLabel="Line reference expression"
          testId="formula-suggestions-input"
          suggestions={lineSuggestions}
          onDraftChange={setDraft}
          onSuggestionApplied={suggestion => {
            setApplied(previous => [...previous, `${suggestion.id}|${suggestion.payload ? 'payload' : 'none'}`]);
          }}
          onCommit={expression => setCommitted(expression)}
          renderSuggestion={(suggestion, state) => (
            <>
              <span className="min-w-0 flex-1 truncate" data-suggestion-label>{suggestion.label}</span>
              {suggestion.detail && (
                <span className="shrink-0 text-xs opacity-70" data-suggestion-detail>{suggestion.detail}</span>
              )}
              {state.checked && <span className="text-[10px]" data-suggestion-checked>selected</span>}
            </>
          )}
        />
      </div>
      <FormulaStats>
        <FormulaStat label="Draft" testId="formula-suggestions-draft">{draft}</FormulaStat>
        <FormulaStat label="Applied" testId="formula-suggestions-applied">
          {applied.length > 0 ? applied.join(' / ') : 'No applications yet'}
        </FormulaStat>
      </FormulaStats>
    </div>
  );
}

function atomRanges(text: string): Array<{ start: number; end: number }> {
  const ranges: Array<{ start: number; end: number }> = [];
  const pattern = /@[A-Z]/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    ranges.push({ start: match.index, end: match.index + match[0].length });
  }
  return ranges;
}

export function FormulaHookDemo() {
  const inputRef = useRef<FormulaInputHandle>(null);
  const [committed, setCommitted] = useState('@A + @B');
  const [draft, setDraft] = useState('@A + @B');
  const [selection, setSelection] = useState('0:0');
  const [picks, setPicks] = useState(0);
  return (
    <div className="flex flex-col gap-2" data-testid="formula-hook-demo">
      <FormulaInput
        ref={inputRef}
        value={committed}
        ariaLabel="Atom formula expression"
        testId="formula-hook-input"
        decorate={text => atomRanges(text).map(range => ({
          ...range,
          id: text.slice(range.start, range.end),
          color: '#e0f2fe',
          backgroundColor: '#0369a1',
          className: 'formula-atom',
          title: `Atom ${text.slice(range.start, range.end)}`,
        }))}
        onDraftChange={setDraft}
        onSelectionChange={next => setSelection(`${next.start}:${next.end}`)}
        onCommit={expression => setCommitted(expression)}
        onKeyDown={(event, context) => {
          const current = context.draft;
          const sel = context.selection;
          const atoms = atomRanges(current);
          const selectedAtom = atoms.find(atom => sel.start === atom.start && sel.end === atom.end);
          if (event.key === 'ArrowLeft' && sel.start === sel.end) {
            const atom = atoms.find(candidate => candidate.end === sel.start);
            if (atom) {
              event.preventDefault();
              context.focusAt(atom.start, atom.end);
              return true;
            }
          }
          if (event.key === 'Enter' && selectedAtom) {
            event.preventDefault();
            setPicks(count => count + 1);
            return true;
          }
          if (event.key === 'Backspace' && sel.start === sel.end) {
            const atom = atoms.find(candidate => candidate.end === sel.start);
            if (atom) {
              event.preventDefault();
              context.setDraft(
                current.slice(0, atom.start) + current.slice(atom.end),
                { start: atom.start, end: atom.start },
              );
              return true;
            }
          }
          if (event.key === 'Delete' && sel.start === sel.end) {
            const atom = atoms.find(candidate => candidate.start === sel.start);
            if (atom) {
              event.preventDefault();
              context.setDraft(
                current.slice(0, atom.start) + current.slice(atom.end),
                { start: atom.start, end: atom.start },
              );
              return true;
            }
          }
          return false;
        }}
      />
      <FormulaStats>
        <FormulaStat label="Draft" testId="formula-hook-draft">{draft}</FormulaStat>
        <FormulaStat label="Selection" testId="formula-hook-selection">{selection}</FormulaStat>
        <FormulaStat label="Picks" testId="formula-hook-picks">{picks}</FormulaStat>
        <FormulaStat label="Committed" testId="formula-hook-committed">{committed}</FormulaStat>
      </FormulaStats>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="subtle"
          size="minimal"
          data-testid="formula-hook-reset"
          onMouseDown={event => event.preventDefault()}
          onClick={() => inputRef.current?.setDraft('@A + @B', { start: 5, end: 5 })}
        >
          Reset to @B
        </Button>
      </div>
    </div>
  );
}

const BOOK_ENTRIES: FormulaCatalogEntry[] = [
  ...FORMULA_CATALOG,
  {
    key: 'REF_LINE',
    kind: 'reference',
    label: 'Reference another line',
    category: 'references',
    detail: 'Type @, choose a line, then select a property.',
    example: '=@Camera hire.Rate * 2',
    action: 'reference-line',
    copyText: '@',
    keywords: 'reference line @',
  },
  {
    key: 'LINK_QTY',
    kind: 'reference',
    label: 'LINK_QTY',
    category: 'references',
    detail: 'Live schedule quantity',
    summary: 'Live',
    action: 'insert',
    insert: 'LINK_QTY',
    example: 'LINK_QTY * Rate',
  },
  {
    key: 'ERR_REF',
    kind: 'error',
    label: '#REF!',
    category: 'errors',
    detail: 'Choose an existing line and property, or correct the symbol name.',
    summary: 'Error',
    summaryTone: 'error',
    action: 'none',
  },
];

export function FormulaBookDemo() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'insert' | 'copy'>('insert');
  const [inserted, setInserted] = useState<string[]>([]);
  const [copied, setCopied] = useState<string[]>([]);
  const [references, setReferences] = useState(0);
  return (
    <div className="flex flex-col gap-2" data-testid="formula-book-demo">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="minimal"
          data-testid="formula-book-open-insert"
          onClick={() => { setMode('insert'); setOpen(true); }}
        >
          Open book (insert)
        </Button>
        <Button
          variant="outline"
          size="minimal"
          data-testid="formula-book-open-copy"
          onClick={() => { setMode('copy'); setOpen(true); }}
        >
          Open book (copy)
        </Button>
      </div>
      <FormulaStats>
        <FormulaStat label="Inserted" testId="formula-book-inserted">
          {inserted.length > 0 ? inserted.join(' / ') : 'None yet'}
        </FormulaStat>
        <FormulaStat label="Copied" testId="formula-book-copied">
          {copied.length > 0 ? copied.join(' / ') : 'None yet'}
        </FormulaStat>
        <FormulaStat label="References" testId="formula-book-references">{references}</FormulaStat>
      </FormulaStats>
      <FormulaBrowserDialog
        open={open}
        onClose={() => setOpen(false)}
        variant="book"
        title="Formula book"
        width="max-w-[860px]"
        entries={BOOK_ENTRIES}
        categoryOrder={['functions', 'globals', 'references', 'errors']}
        categoryLabels={{ functions: 'Functions', globals: 'Globals', references: 'References', errors: 'Errors' }}
        showInsert={mode === 'insert'}
        onInsert={entry => {
          setInserted(previous => [...previous, entry.insert ?? entry.key]);
        }}
        onReferenceLine={() => setReferences(count => count + 1)}
        onCopy={text => setCopied(previous => [...previous, text])}
      />
    </div>
  );
}
