import React, { useCallback, useMemo, useState } from 'react';
import { DemoCard } from '../shell/chrome';
import {
  FormulaInputDemo, FormulaPopoverDemo, FormulaWrapDemo, FormulaHookDemo, FormulaBookDemo,
  FormulaSuggestionsDemo,
} from '../formulaDemo';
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
import { NumericEntryDemo, NumericGridDemo } from '../glideNumericDemo';
import { PendingDraftRowsDemo } from '../glidePendingDraftsDemo';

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
      label="Formula input: anchored preview popover"
      hint="previewPlacement=&quot;popover&quot;: the live result/detail/equation/error renders in a viewport-clamped portal popover anchored to the field, hidden while suggestions or the browser are open. Invalid drafts show role=alert + aria-describedby and block Enter commit; decorations clear on error and blur."
      testId="formula-popover-card"
    >
      <FormulaPopoverDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Formula input: auto-grow / wrap"
      hint="wrap swaps the single-line input for a textarea once the expression wraps, grows up to maxLines then scrolls, preserves the caret across the swap, and keeps the decoration mirror aligned. Shift+Enter adds no newline; Enter still commits."
      testId="formula-wrap-card"
    >
      <FormulaWrapDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Formula input: host keyboard & selection hooks"
      hint="onKeyDown receives draft + selection and can return true after rewriting the draft/focus/selection (arrow atom selection, Backspace/Delete peel, Enter picker); onSelectionChange observes the caret/selection for host atom editing."
      testId="formula-hook-card"
    >
      <FormulaHookDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Formula input: grouped suggestions & custom rows"
      hint="Suggestion results expose SearchMenu options (browseAll/browseExpanded/expandableGroups/groupExpandMode/highlightOnOpen/selectedId/key/panelWidth/maxMenuHeight), group counts, detail rows and a custom renderSuggestion slot. Selecting a row replaces the provider range and forwards the host payload."
      testId="formula-suggestions-card"
    >
      <FormulaSuggestionsDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Formula browser: book variant"
      hint="variant=&quot;book&quot;: category rail/tabs with counts, compact rows with summaries, a details pane with example/result, keyboard navigation, and host actions — Insert, reference-line (Insert @), and Copy syntax in copy mode."
      testId="formula-book-card"
    >
      <FormulaBookDemo />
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

    <DemoCard
      wide
      label="Inline numeric calculator (no formula book)"
      hint="RM-476: a small optional numeric editor. Type 500/2+500 for direct arithmetic, *2 for an explicit adjustment, or CELL/2+5 to snapshot the current value. Invalid computed drafts block Enter with an accessible error; Escape cancels. Zero stays a real value; disabled stays visibly non-editable."
      testId="numeric-entry-card"
    >
      <NumericEntryDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Plain numeric grid — arithmetic, snapshots, paste & one-undo ranges"
      hint="RM-476: a plain numeric grid built only from the kit capability (host supplies evaluation/storage). Type 500/2+500 in a cell, select a range and type *2 (each cell starts from its own snapshot), paste TSV arithmetic, or try 1/0 to see blocked/error/recovery states. All-or-nothing paste errors summarize with counts and expandable details; one undo restores a whole range edit."
      testId="numeric-grid-card"
    >
      <NumericGridDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Pending draft rows — local drafts, confirm/discard, conflict & lock"
      hint="RM-467: opt-in pending draft rows built on the kit edit sessions. Add a draft (or insert one below Pension): its row gets the shared tinted dashed band, placeholders, ✓/× cells and inline validation; edits stay local until Enter/✓ rechecks a fresh snapshot and commits once. Try dependent fields (Kind must be chosen before Rate), blank vs valid 0, multiple drafts with grouped warnings, peer-change conflict + Refresh, Lock rows, discard, and Undo."
      testId="pending-drafts-card"
    >
      <PendingDraftRowsDemo />
    </DemoCard>
  </>
);
