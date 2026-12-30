import React, { useCallback, useMemo, useState } from 'react';
import {
  Checkbox,
  DateTimeEntryField,
  Seg,
  addClockMinutes,
  createClockAdapter,
  createDateAdapter,
  createDurationAdapter,
  formatClockTime,
  formatDateValue,
  parseDurationInput,
  type ClockDisplayStyle,
  type DateTimeEntryCommit,
  type FormulaPreview,
} from '../../src/index';

const LINKED_NOTE = 'Math on a linked time creates a fixed override.';

/** Host live policy (demo only): a signed offset resolves against the current
 *  clock and stays stored raw so it remains a live reference. */
function resolveLiveClock(raw: string, anchor: string): { time: string; dayCarry: number } | null {
  const match = /^([+-])\s*(.+)$/.exec(raw.trim());
  if (!match) return null;
  const parsed = parseDurationInput(match[2]);
  if (parsed.status !== 'valid') return null;
  const shifted = addClockMinutes(anchor, match[1] === '-' ? -parsed.value : parsed.value);
  return shifted ? { time: shifted.time, dayCarry: shifted.dayCarry } : null;
}

function carryLabel(dayCarry: number): string {
  if (dayCarry === 1) return '+1 day';
  if (dayCarry === -1) return '-1 day';
  return `${dayCarry > 0 ? '+' : ''}${dayCarry} days`;
}

const READOUT = 'flex flex-wrap items-baseline gap-x-1.5 text-[11px] leading-snug text-[color:var(--ui-text-muted)]';
const READOUT_CODE = 'rounded bg-[var(--ui-card-band)] px-1 py-px font-mono text-[10px] text-[color:var(--ui-text-strong)]';

/**
 * Roadmap 477 playground fixture: standalone date / clock / duration fields
 * sharing the kit's typed entry + `=` typed-Math preview/commit. The host owns
 * storage (ISO date, 24h clock or live raw expression, elapsed minutes) and
 * display preferences; the kit owns grammar, preview and validation.
 */
export function DateTimeEntryDemo() {
  const dateAdapter = useMemo(() => createDateAdapter({
    order: 'dmy',
    format: value => formatDateValue(value, 'dmy'),
  }), []);
  const [clockStyle, setClockStyle] = useState<ClockDisplayStyle>('24h');
  const clockAdapter = useMemo(() => createClockAdapter({
    style: clockStyle,
    anchor: { fixedOverrideNote: LINKED_NOTE },
  }), [clockStyle]);
  const durationAdapter = useMemo(() => createDurationAdapter({ style: 'h-m' }), []);

  const [dateStored, setDateStored] = useState('2028-02-28');
  const [dateDraft, setDateDraft] = useState('2028-02-28');
  const [dateCommits, setDateCommits] = useState(0);

  const [linked, setLinked] = useState(false);
  const [clockRaw, setClockRaw] = useState('08:00');
  const [clockResolved, setClockResolved] = useState('08:00');
  const [clockDraft, setClockDraft] = useState('08:00');
  const [clockCommits, setClockCommits] = useState(0);

  const [durationMinutes, setDurationMinutes] = useState(90);
  const [durationDraft, setDurationDraft] = useState('1h 30m');
  const [durationCommits, setDurationCommits] = useState(0);

  const dateDisplay = (stored: string) => (stored ? dateAdapter.format(stored) : '');
  const clockDisplay = (raw: string, resolved: string) => {
    if (!raw) return '';
    return /^[+-]/.test(raw.trim()) ? raw : clockAdapter.format(resolved || raw);
  };

  const livePreview = useCallback((draft: string): FormulaPreview | null => {
    const live = resolveLiveClock(draft, clockResolved);
    if (!live) {
      return { result: 'Live expression', detail: 'Kept as written and resolved against its anchor.' };
    }
    return {
      result: `→ ${formatClockTime(live.time, clockStyle)}`,
      ...(live.dayCarry ? { detail: carryLabel(live.dayCarry) } : {}),
    };
  }, [clockResolved, clockStyle]);

  const commitDate = (info: DateTimeEntryCommit<string>) => {
    if (info.status === 'empty') {
      setDateStored('');
      setDateDraft('');
      setDateCommits(count => count + 1);
      return;
    }
    if (info.status !== 'valid' || info.value === undefined) return;
    setDateStored(info.value);
    setDateDraft(info.value);
    setDateCommits(count => count + 1);
  };

  const commitClock = (info: DateTimeEntryCommit<string>) => {
    if (info.status === 'empty') {
      setClockRaw('');
      setClockResolved('');
      setClockDraft('');
      setClockCommits(count => count + 1);
      return;
    }
    if (info.status === 'live') {
      const live = resolveLiveClock(info.raw, clockResolved);
      setClockRaw(info.raw);
      if (live) setClockResolved(live.time);
      setClockDraft(info.raw);
      setClockCommits(count => count + 1);
      return;
    }
    if (info.status !== 'valid' || info.value === undefined) return;
    setClockRaw(info.value);
    setClockResolved(info.value);
    setClockDraft(clockAdapter.format(info.value));
    setClockCommits(count => count + 1);
  };

  const commitDuration = (info: DateTimeEntryCommit<number>) => {
    if (info.status === 'empty') {
      setDurationMinutes(0);
      setDurationDraft('');
      setDurationCommits(count => count + 1);
      return;
    }
    if (info.status !== 'valid' || info.value === undefined) return;
    setDurationMinutes(info.value);
    setDurationDraft(durationAdapter.format(info.value));
    setDurationCommits(count => count + 1);
  };

  return (
    <div className="flex flex-col gap-4" data-testid="datetime-entry-demo">
      <div className="grid gap-x-5 gap-y-4 sm:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[12px] font-semibold text-[color:var(--ui-text-strong)]">Date</span>
            <span className="text-[10px] text-[color:var(--ui-text-muted)]">ISO or 28/02/2028</span>
          </div>
          <DateTimeEntryField
            value={dateDraft}
            onChange={setDateDraft}
            adapter={dateAdapter}
            baseValue={dateStored || null}
            ariaLabel="Date"
            placeholder="2028-02-28 or =+1d"
            showPreviewWhen="focused"
            showLiteralPreview
            commitOnBlur
            testId="datetime-date-input"
            onCommit={commitDate}
            onCancel={() => setDateDraft(dateStored)}
          />
          <div className={READOUT}>
            <span>Stored</span>
            <code className={READOUT_CODE} data-testid="datetime-date-value">{dateStored || '—'}</code>
            {dateStored && (
              <span data-testid="datetime-date-formatted">· shows {dateDisplay(dateStored)}</span>
            )}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[12px] font-semibold text-[color:var(--ui-text-strong)]">Clock</span>
            <span className="text-[10px] text-[color:var(--ui-text-muted)]">730 · 7:30am · 19:30</span>
          </div>
          <DateTimeEntryField
            value={clockDraft}
            onChange={setClockDraft}
            adapter={clockAdapter}
            baseValue={clockResolved || null}
            baseIsLinked={linked}
            keepsLiveExpression={linked ? raw => /^[+-]/.test(raw.trim()) : undefined}
            livePreview={linked ? livePreview : undefined}
            ariaLabel="Clock"
            placeholder="08:00 or =+2h 5m"
            showPreviewWhen="focused"
            showLiteralPreview
            commitOnBlur
            testId="datetime-input"
            onCommit={commitClock}
            onCancel={() => setClockDraft(clockDisplay(clockRaw, clockResolved))}
          />
          <div className={READOUT}>
            <span>Stored</span>
            <code className={READOUT_CODE} data-testid="datetime-value">{clockRaw || '—'}</code>
            {clockRaw && (
              <span data-testid="datetime-formatted">
                · {/^[+-]/.test(clockRaw.trim())
                  ? `resolves ${clockAdapter.format(clockResolved || clockRaw)}`
                  : clockAdapter.format(clockResolved || clockRaw)}
              </span>
            )}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[12px] font-semibold text-[color:var(--ui-text-strong)]">Duration</span>
            <span className="text-[10px] text-[color:var(--ui-text-muted)]">elapsed minutes</span>
          </div>
          <DateTimeEntryField
            value={durationDraft}
            onChange={setDurationDraft}
            adapter={durationAdapter}
            baseValue={durationMinutes}
            directOperator
            ariaLabel="Duration"
            placeholder="1h 30m or =+2h 5m"
            showPreviewWhen="focused"
            showLiteralPreview
            commitOnBlur
            testId="datetime-duration-input"
            onCommit={commitDuration}
            onCancel={() => setDurationDraft(durationDraft === '' && durationMinutes === 0 ? '' : durationAdapter.format(durationMinutes))}
          />
          <div className={READOUT}>
            <span>Stored</span>
            <code className={READOUT_CODE} data-testid="datetime-duration-value" data-minutes={durationMinutes}>
              {durationMinutes} min
            </code>
            <span data-testid="datetime-duration-formatted">· {durationAdapter.format(durationMinutes)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-x-5 gap-y-3 rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-3 py-2.5">
        <div className="flex min-w-[190px] flex-1 flex-col gap-1">
          <span className="text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-muted)]">Unknown / empty</span>
          <DateTimeEntryField
            value=""
            onChange={() => {}}
            adapter={clockAdapter}
            baseValue={null}
            readOnly
            placeholder="No time set"
            ariaLabel="Unknown time"
            testId="datetime-clock-unknown"
          />
        </div>
        <div className="flex min-w-[190px] flex-1 flex-col gap-1">
          <span className="text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-muted)]">Valid zero</span>
          <DateTimeEntryField
            value="0m"
            onChange={() => {}}
            adapter={durationAdapter}
            baseValue={0}
            readOnly
            ariaLabel="Zero duration"
            testId="datetime-duration-zero"
          />
        </div>
        <div className="flex min-w-[190px] flex-1 flex-col gap-1">
          <span className="text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-muted)]">Locked</span>
          <DateTimeEntryField
            value="29/02/2028"
            onChange={() => {}}
            adapter={dateAdapter}
            baseValue="2028-02-29"
            readOnly
            ariaLabel="Locked date"
            testId="datetime-date-locked"
          />
        </div>
        <div className="flex min-w-[190px] flex-1 flex-col gap-1">
          <span className="text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-muted)]">Disabled</span>
          <DateTimeEntryField
            value="08:00"
            onChange={() => {}}
            adapter={clockAdapter}
            baseValue="08:00"
            disabled
            ariaLabel="Disabled clock"
            testId="datetime-clock-disabled"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[color:var(--ui-text-muted)]">
        <Seg
          value={clockStyle}
          options={[{ v: '24h', l: '24-hour' }, { v: '12h', l: '12-hour' }]}
          onChange={value => setClockStyle(value as ClockDisplayStyle)}
          variant="track"
          ariaLabel="Clock display style"
        />
        <Checkbox
          checked={linked}
          onChange={setLinked}
          label="Linked time (signed offsets stay live; = creates a fixed override)"
          labelClassName="text-[11px] text-[color:var(--ui-text-muted)]"
        />
        <span role="status" aria-live="polite" className="inline-flex items-baseline gap-1.5">
          <span>Commits</span>
          <span>date <b data-testid="datetime-date-commits">{dateCommits}</b></span>
          <span>· clock <b data-testid="datetime-commits">{clockCommits}</b></span>
          <span>· duration <b data-testid="datetime-duration-commits">{durationCommits}</b></span>
        </span>
      </div>

      <p className="text-[11px] leading-snug text-[color:var(--ui-text-muted)]" data-testid="datetime-hint">
        Type a value and press Enter to apply once; Escape cancels. Start a calculation with <code>=</code>
        (for example <code>=+2h 5m</code> on a clock or <code>=+1mo</code> on a date). A signed offset typed
        without <code>=</code> stays a live expression; Math on a linked time stores a fixed clock.
      </p>
    </div>
  );
}
