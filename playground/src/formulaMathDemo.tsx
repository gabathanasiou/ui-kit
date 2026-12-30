import React, { useRef, useState } from 'react';
import {
  Button, FormulaInput, Seg,
  type FormulaInputHandle, type FormulaPreview,
} from '../../src/index';
import { evaluateSimpleFormula } from './formulaDemo';
import { FormulaStat, FormulaStats } from './formulaStatus';

// ---------------------------------------------------------------------------
// Generic host-only proof for RM-469 math modes: the kit owns the field,
// leading slot, preview popover and keyboard hooks; this fixture owns the
// tiny evaluator and numeric storage (no Budget grammar, evaluator or store).
// ---------------------------------------------------------------------------

type MathMode = 'adjust' | 'replace';

const MODE_OPTIONS = [
  { v: 'adjust', l: 'Math adjustment', dataProps: { 'data-testid': 'formula-math-mode-adjust' } },
  { v: 'replace', l: 'Absolute replace', dataProps: { 'data-testid': 'formula-math-mode-replace' } },
];

function formatValue(value: number): string {
  return String(Math.round(value * 1e8) / 1e8);
}

function substituteCell(expression: string, value: number): string {
  return expression.replace(/\b(?:CELL|ME)\b/gi, `(${value})`);
}

type MathOutcome =
  | null
  | { status: 'incomplete' }
  | { status: 'valid'; value: number }
  | { status: 'error'; code: string; message: string };

function evaluateOutcome(mode: MathMode, draft: string, base: number): MathOutcome {
  const text = draft.trim();
  if (!text) return null;
  if (mode === 'adjust') {
    const match = /^([+\-*/×÷])(.*)$/.exec(text);
    if (!match) {
      return { status: 'error', code: '#VALUE!', message: 'Start with +, −, × or ÷ — for example +2 or ×2.' };
    }
    const operator = match[1] === '×' ? '*' : match[1] === '÷' ? '/' : match[1];
    const operand = match[2].trim();
    if (!operand) return { status: 'incomplete' };
    if (operand === '0' && operator === '/') {
      return { status: 'error', code: '#DIV/0!', message: 'Cannot divide by zero.' };
    }
    const evaluated = evaluateSimpleFormula(substituteCell(operand, base));
    if (evaluated.error) {
      return evaluated.result === '…'
        ? { status: 'incomplete' }
        : { status: 'error', code: evaluated.result, message: evaluated.error };
    }
    const rhs = Number(evaluated.result);
    if (!Number.isFinite(rhs)) {
      return { status: 'error', code: '#VALUE!', message: 'Enter a valid number.' };
    }
    if (operator === '/' && rhs === 0) {
      return { status: 'error', code: '#DIV/0!', message: 'Cannot divide by zero.' };
    }
    const next = operator === '+' ? base + rhs
      : operator === '-' ? base - rhs
        : operator === '*' ? base * rhs
          : base / rhs;
    if (!Number.isFinite(next)) {
      return { status: 'error', code: '#VALUE!', message: 'Result is not finite.' };
    }
    return { status: 'valid', value: next };
  }
  const evaluated = evaluateSimpleFormula(substituteCell(text, base));
  if (evaluated.error) {
    return evaluated.result === '…'
      ? { status: 'incomplete' }
      : { status: 'error', code: evaluated.result, message: evaluated.error };
  }
  const value = Number(evaluated.result);
  if (!Number.isFinite(value)) {
    return { status: 'error', code: '#VALUE!', message: 'Result is not finite.' };
  }
  return { status: 'valid', value };
}

function previewOutcome(mode: MathMode, outcome: MathOutcome): FormulaPreview | null {
  if (!outcome) return null;
  if (outcome.status === 'incomplete') return { result: '…' };
  if (outcome.status === 'error') {
    return { result: outcome.code, error: outcome.message };
  }
  const display = formatValue(outcome.value);
  return { result: mode === 'replace' ? `Replace with ${display}` : display };
}

export function FormulaMathDemo() {
  const inputRef = useRef<FormulaInputHandle>(null);
  const [mode, setMode] = useState<MathMode>('adjust');
  const [stored, setStored] = useState(10);
  const [draft, setDraft] = useState('');
  const [commits, setCommits] = useState(0);
  const [cancels, setCancels] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const [latest, setLatest] = useState<string | null>(null);

  const switchMode = (next: string) => {
    const value = next === 'replace' ? 'replace' : 'adjust';
    setMode(value);
    setDraft('');
    setLatest(null);
  };

  const commit = (expression: string) => {
    const result = evaluateOutcome(mode, expression, stored);
    if (!result || result.status !== 'valid') return;
    const next = Math.round(result.value * 1e8) / 1e8;
    setHistory(previous => [...previous, stored]);
    setLatest(`${mode === 'adjust' ? 'Math' : 'Replace'} ${expression.trim()} → ${formatValue(next)}`);
    setStored(next);
    setCommits(count => count + 1);
    setDraft('');
    inputRef.current?.setDraft('', { start: 0, end: 0 });
  };

  const undo = () => {
    const previous = history[history.length - 1];
    if (previous === undefined) return;
    setHistory(items => items.slice(0, -1));
    setLatest(`Undo → ${formatValue(previous)}`);
    setStored(previous);
  };

  return (
    <div className="flex flex-col gap-3" data-testid="formula-math-demo">
      <div className="flex flex-wrap items-center gap-2">
        <Seg
          variant="track"
          ariaLabel="Formula math mode"
          value={mode}
          options={MODE_OPTIONS}
          onChange={switchMode}
        />
        <Button
          variant="subtle"
          size="minimal"
          disabled={history.length === 0}
          data-testid="formula-math-undo"
          onClick={undo}
        >
          Undo
        </Button>
      </div>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        <label className="flex min-w-[240px] flex-1 flex-col gap-1 text-[11px] text-[color:var(--ui-text-muted)]">
          <span>{mode === 'adjust' ? 'Adjust the current value' : 'Replace the current value'}</span>
          <FormulaInput
            key={mode}
            ref={inputRef}
            value=""
            ariaLabel={mode === 'adjust' ? 'Math adjustment' : 'Absolute replace'}
            testId="formula-math-input"
            placeholder={mode === 'adjust' ? '+2, ×2 or /2' : 'CELL/2+5'}
            leading={(
              <span
                aria-hidden="true"
                data-testid="formula-math-leading"
                className="shrink-0 select-none font-mono text-[12px] leading-4 tabular-nums text-[color:var(--ui-text-muted)]"
              >
                {mode === 'replace' ? `${formatValue(stored)} →` : formatValue(stored)}
              </span>
            )}
            preview={current => previewOutcome(mode, evaluateOutcome(mode, current, stored))}
            previewPlacement="popover"
            onDraftChange={setDraft}
            onCommit={commit}
            onCancel={() => {
              setDraft('');
              setCancels(count => count + 1);
            }}
          />
        </label>
        <div className="flex items-baseline gap-1.5 text-[11px] text-[color:var(--ui-text-muted)]">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-faint)]">Stored</span>
          <span className="font-mono tabular-nums text-[color:var(--ui-text-strong)]" data-testid="formula-math-stored">
            {formatValue(stored)}
          </span>
        </div>
      </div>
      <FormulaStats>
        <FormulaStat label="Draft" testId="formula-math-draft">{draft || '—'}</FormulaStat>
        <FormulaStat label="Commits" testId="formula-math-commits">{commits}</FormulaStat>
        <FormulaStat label="Cancels" testId="formula-math-cancels">{cancels}</FormulaStat>
        <FormulaStat label="Latest" testId="formula-math-log">{latest ?? 'No changes yet'}</FormulaStat>
      </FormulaStats>
    </div>
  );
}
