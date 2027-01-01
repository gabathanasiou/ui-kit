"use client";
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCoarseTokens } from './coarseTokens';
import { useCoarseItemTap } from './coarseItemTap';
import { useKitTheme } from './ThemeScope';
import { useKeyboardReveal } from './floating';
import {
  MAX_YEAR,
  MIN_YEAR,
  daysInMonth,
  formatDateKey,
  formatDayAriaLabel,
  formatFullDateKey,
  formatMonthYear,
  isDateNavKey,
  moveDateKey,
  parseDateKey,
  shiftMonth,
} from './datePickerModel';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** DatePicker button with the shared coarse tap contract (pointerup
 *  activation); all day/nav/month/chip controls are touch actions. */
function TapButton({
  btnRef, disabled, onClick, onPointerDown, onPointerUp, onPointerCancel, type = 'button', children, ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { btnRef?: React.Ref<HTMLButtonElement> }) {
  const tap = useCoarseItemTap(() => {}, !!disabled);
  return (
    <button
      {...rest}
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onPointerDown={e => { tap.onPointerDown(e); onPointerDown?.(e); }}
      onPointerUp={e => { tap.onPointerUp(e); onPointerUp?.(e); }}
      onPointerCancel={e => { tap.onPointerCancel(); onPointerCancel?.(e); }}
    >
      {children}
    </button>
  );
}

/**
 * Multi-select month calendar (dates as ISO `YYYY-MM-DD` keys). Themeable for
 * light pages and dark modals; consumed by the app's rule/event surfaces.
 *
 * Theming: `light` (default) renders a white card with zinc-200 borders;
 * `dark` renders the zinc-900 modal look. Selected days fill with the
 * accent; selected-date chips below allow per-date removal.
 *
 * Accessibility: day buttons carry full localized date names, `aria-pressed`
 * for selection, `aria-current="date"` (plus a "today" suffix) for today,
 * and a roving tab stop with arrow/Home/End/PageUp/PageDown movement across
 * month boundaries. Chips name the full date they remove.
 *
 * Quick jump: clicking the month–year header swaps the day grid for a
 * 3×4 MONTH GRID with a typable YEAR box (Enter/blur commits, Escape
 * reverts) — two clicks to any month in any year.
 */
export interface DatePickerProps {
  selected: string[];
  onChange: (dates: string[]) => void;
  theme?: 'light' | 'dark';
  /** Collapse the selected-date chip row when nothing is picked. */
  showChips?: boolean;
  /** Seed the visible month/year on MOUNT from this ISO `YYYY-MM-DD` date
   *  (defaults to today's month). Lets the panel open on the relevant month
   *  instead of always landing on today — mount-scoped, so a fresh mount
   *  (e.g. a chrome panel that mounts per open) re-seeds every time. */
  initialView?: string;
  className?: string;
}

export default function DatePicker({ selected, onChange, theme: themeProp, showChips = true, className = '', initialView }: DatePickerProps) {
  const kit = useKitTheme();
  const theme = themeProp ?? kit?.mode ?? 'light';
  const today = new Date();
  const seed = (() => {
    if (!initialView) return today;
    const d = new Date(initialView + 'T00:00:00');
    return isNaN(d.getTime()) ? today : d;
  })();
  const todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());
  const [viewYear, setViewYear] = useState(seed.getFullYear());
  const [viewMonth, setViewMonth] = useState(seed.getMonth());
  const [view, setView] = useState<'days' | 'months'>('days');
  const [yearDraft, setYearDraft] = useState<string | null>(null);
  const [activeKey, setActiveKey] = useState(() => formatDateKey(seed.getFullYear(), seed.getMonth(), seed.getDate()));

  const dayRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const monthRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const chipRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const yearInputRef = useRef<HTMLInputElement>(null);
  const pendingDayFocusRef = useRef<string | null>(null);
  const pendingMonthFocusRef = useRef<number | null>(null);
  const pendingChipFocusRef = useRef<{ index: number; removedKey: string } | null>(null);
  const { onFocus: revealYearOnFocus } = useKeyboardReveal(yearInputRef);

  const selectedSet = useMemo(() => new Set(selected), [selected]);

  const toggle = (key: string) => {
    if (selectedSet.has(key)) {
      onChange(selected.filter(d => d !== key));
    } else {
      onChange([...selected, key]);
    }
  };

  const removeChip = (key: string) => {
    const index = selected.indexOf(key);
    pendingChipFocusRef.current = { index: Math.max(index, 0), removedKey: key };
    toggle(key);
  };

  const cells = useMemo(() => {
    const total = daysInMonth(viewYear, viewMonth);
    const startDay = new Date(viewYear, viewMonth, 1).getDay();
    const out: { key: string; day: number; empty: boolean }[] = [];
    for (let i = 0; i < startDay; i++) out.push({ key: `pad-${i}`, day: 0, empty: true });
    for (let d = 1; d <= total; d++) out.push({ key: formatDateKey(viewYear, viewMonth, d), day: d, empty: false });
    return out;
  }, [viewYear, viewMonth]);

  const viewPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`;
  const isInView = (key: string) => key.startsWith(viewPrefix);
  const firstSelectedInView = selected.find(isInView);
  const tabbableKey = isInView(activeKey)
    ? activeKey
    : isInView(todayKey)
      ? todayKey
      : (firstSelectedInView ?? formatDateKey(viewYear, viewMonth, 1));

  const focusDay = (key: string) => {
    const el = dayRefs.current.get(key);
    if (el) {
      el.focus({ preventScroll: true });
      return true;
    }
    return false;
  };

  /* Focus a day after a view change (month boundary arrow, month tile, Today). */
  useEffect(() => {
    if (view !== 'days') return;
    const key = pendingDayFocusRef.current;
    if (!key) return;
    const el = dayRefs.current.get(key);
    if (el) {
      pendingDayFocusRef.current = null;
      el.focus({ preventScroll: true });
    }
  }, [view, viewYear, viewMonth, cells]);

  /* Opening the month grid moves focus onto the selected month tile. */
  useEffect(() => {
    if (view !== 'months') return;
    const month = pendingMonthFocusRef.current;
    if (month == null) return;
    const el = monthRefs.current.get(month);
    if (el) {
      pendingMonthFocusRef.current = null;
      el.focus({ preventScroll: true });
    }
  }, [view, viewYear, viewMonth]);

  /* Removing a chip unmounts its button: keep focus on the next chip, or on
     the removed day (or the month tile) when the last chip is gone. */
  useEffect(() => {
    const pending = pendingChipFocusRef.current;
    if (!pending) return;
    if (selected.includes(pending.removedKey)) return;
    pendingChipFocusRef.current = null;
    const nextKey = selected[Math.min(pending.index, selected.length - 1)];
    const chip = nextKey != null ? chipRefs.current.get(nextKey) : undefined;
    if (chip) {
      chip.focus({ preventScroll: true });
      return;
    }
    if (view === 'days') {
      const targetKey = isInView(pending.removedKey) ? pending.removedKey : tabbableKey;
      if (targetKey !== activeKey) setActiveKey(targetKey);
      const dayEl = dayRefs.current.get(targetKey);
      if (dayEl) dayEl.focus({ preventScroll: true });
    } else {
      const monthEl = monthRefs.current.get(viewMonth);
      if (monthEl) monthEl.focus({ preventScroll: true });
    }
  }, [selected, view, viewYear, viewMonth, activeKey, tabbableKey]);

  const stepYear = (delta: number) => setViewYear(y => Math.max(MIN_YEAR, Math.min(MAX_YEAR, y + delta)));
  const stepMonth = (delta: number) => {
    const next = shiftMonth(viewYear, viewMonth, delta);
    if (next.year === viewYear && next.month === viewMonth) return;
    const current = parseDateKey(tabbableKey);
    const day = Math.min(current?.day ?? 1, daysInMonth(next.year, next.month));
    setViewYear(next.year);
    setViewMonth(next.month);
    setActiveKey(formatDateKey(next.year, next.month, day));
  };

  const commitYear = () => {
    if (yearDraft === null) return;
    const y = parseInt(yearDraft, 10);
    if (!isNaN(y) && y >= MIN_YEAR && y <= MAX_YEAR) setViewYear(y);
    setYearDraft(null);
  };

  const openMonthsView = () => {
    pendingMonthFocusRef.current = viewMonth;
    setView('months');
  };

  const selectMonth = (m: number) => {
    setViewMonth(m);
    setView('days');
    const prefix = `${viewYear}-${String(m + 1).padStart(2, '0')}-`;
    const selectedInMonth = selected.find(d => d.startsWith(prefix));
    let key = selectedInMonth
      ?? (viewYear === today.getFullYear() && m === today.getMonth()
        ? todayKey
        : formatDateKey(viewYear, m, 1));
    if (!parseDateKey(key)) key = formatDateKey(viewYear, m, 1);
    setActiveKey(key);
    pendingDayFocusRef.current = key;
  };

  const jumpToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setView('days');
    setActiveKey(todayKey);
    pendingDayFocusRef.current = todayKey;
  };

  const goToDay = (key: string) => {
    const parts = parseDateKey(key);
    if (!parts) return;
    setActiveKey(key);
    if (parts.year !== viewYear || parts.month !== viewMonth) {
      pendingDayFocusRef.current = key;
      setViewYear(parts.year);
      setViewMonth(parts.month);
    } else {
      focusDay(key);
    }
  };

  const handleDayKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, key: string) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (!isDateNavKey(event.key)) return;
    event.preventDefault();
    const nextKey = moveDateKey(key, event.key, { shiftKey: event.shiftKey });
    if (nextKey !== key) goToDay(nextKey);
  };

  /* A month of the visible year has at least one selected date — the dot
     marker on the month grid. */
  const monthHasSelected = (m: number) => selected.some(d => d.startsWith(`${viewYear}-${String(m + 1).padStart(2, '0')}`));

  /* Coarse pointers (iPad/mobile): bigger touch targets + readable text from
     the canonical coarse tokens (inline — Tailwind can't JIT runtime classes). */
  const { datePicker: dp } = useCoarseTokens();
  const NAV_BTN_STYLE = { padding: dp.navPad };
  const NAV_ICON_STYLE = { width: dp.navIcon, height: dp.navIcon };
  const DAY_HEADER_STYLE = { fontSize: dp.dayHeaderFs, paddingTop: dp.dayHeaderPy, paddingBottom: dp.dayHeaderPy };
  const CELL_STYLE = { fontSize: dp.cellFs, paddingTop: dp.cellPy, paddingBottom: dp.cellPy };
  const MONTH_CELL_STYLE = { fontSize: dp.monthCellFs, paddingTop: dp.monthCellPy, paddingBottom: dp.monthCellPy };
  const CHIP_STYLE = { fontSize: dp.chipFs, padding: `${dp.chipPy}px ${dp.chipPx}px` };
  const HEADER_STYLE = { padding: `${dp.headerPadY}px ${dp.headerPadX}px` };
  const FOOTER_STYLE = { padding: `${dp.headerPadY}px ${dp.headerPadX}px` };
  const MONTH_YEAR_BTN_STYLE = { fontSize: dp.monthCellFs, padding: `${dp.chipPy}px ${dp.chipPx}px` };
  const YEAR_INPUT_STYLE = { width: dp.yearW, fontSize: dp.monthCellFs, paddingTop: dp.chipPy, paddingBottom: dp.chipPy };
  const DOT_STYLE = { width: dp.dot, height: dp.dot };
  const yearW = dp.yearW;

  const selectedCls = 'bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]';
  const plainCls = 'text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]';

  return (
    <div data-mode={theme} data-accent={kit?.accent} data-surface={kit?.surface} className={`border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${className}`}>
      <div style={HEADER_STYLE} className="flex items-center justify-between border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]">
        <TapButton
          onClick={() => (view === 'months' ? stepYear(-1) : stepMonth(-1))}
          style={NAV_BTN_STYLE} className="rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]"
          aria-label={view === 'months' ? 'Previous year' : 'Previous month'}
        >
          <ChevronLeft style={NAV_ICON_STYLE} />
        </TapButton>
        {view === 'days' ? (
          <TapButton
            onClick={openMonthsView}
            aria-label={`${formatMonthYear(viewYear, viewMonth)} — select year and month`}
            style={MONTH_YEAR_BTN_STYLE}
            className="font-semibold rounded transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]"
          >
            {formatMonthYear(viewYear, viewMonth)}
          </TapButton>
        ) : (
          <input
            ref={yearInputRef}
            type="text"
            inputMode="numeric"
            aria-label="Year"
            value={yearDraft ?? String(viewYear)}
            onChange={e => setYearDraft(e.target.value.replace(/\D/g, '').slice(0, 4))}
            onFocus={e => { e.target.select(); revealYearOnFocus(); }}
            onBlur={commitYear}
            onKeyDown={e => {
              if (e.key === 'Enter') { e.preventDefault(); commitYear(); }
              if (e.key === 'Escape') setYearDraft(null);
            }}
            style={YEAR_INPUT_STYLE} className="text-center font-semibold rounded outline-none bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
          />
        )}
        <TapButton
          onClick={() => (view === 'months' ? stepYear(1) : stepMonth(1))}
          style={NAV_BTN_STYLE} className="rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]"
          aria-label={view === 'months' ? 'Next year' : 'Next month'}
        >
          <ChevronRight style={NAV_ICON_STYLE} />
        </TapButton>
      </div>
      <div role="status" aria-live="polite" aria-atomic="true" className="ui-visually-hidden">
        {formatMonthYear(viewYear, viewMonth)}
      </div>
      {view === 'months' ? (
        <div>
          <div role="group" aria-label="Months" className="grid grid-cols-3 text-center">
            {MONTHS.map((m, i) => (
              <TapButton
                key={m}
                btnRef={el => { if (el) monthRefs.current.set(i, el); else monthRefs.current.delete(i); }}
                onClick={() => selectMonth(i)}
                aria-label={formatMonthYear(viewYear, i)}
                aria-current={i === viewMonth ? 'true' : undefined}
                style={MONTH_CELL_STYLE} className={`relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${i === viewMonth ? selectedCls : plainCls}`}
              >
                {m}
                {monthHasSelected(i) && (
                  <span style={DOT_STYLE} className={`absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full ${i === viewMonth ? 'bg-[var(--ui-date-selected-text)]' : 'bg-[var(--ui-accent-solid)]'}`} />
                )}
              </TapButton>
            ))}
          </div>
          <div style={FOOTER_STYLE} className="text-center border-t border-[color:var(--ui-border)]">
            <TapButton
              onClick={jumpToday}
              style={{ ...CELL_STYLE, fontSize: dp.footerFs }}
              className="px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]"
            >
              Today
            </TapButton>
          </div>
        </div>
      ) : (
        <div
          role="group"
          aria-label={formatMonthYear(viewYear, viewMonth)}
          className="grid grid-cols-7 text-center"
        >
          {DAYS.map(d => (
            <div key={d} aria-hidden="true" style={DAY_HEADER_STYLE} className="font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]">{d}</div>
          ))}
          {cells.map(cell => (
            cell.empty ? (
              <div key={cell.key} />
            ) : (
              <TapButton
                key={cell.key}
                btnRef={el => { if (el) dayRefs.current.set(cell.key, el); else dayRefs.current.delete(cell.key); }}
                onClick={() => toggle(cell.key)}
                onFocus={() => setActiveKey(cell.key)}
                onKeyDown={e => handleDayKeyDown(e, cell.key)}
                tabIndex={cell.key === tabbableKey ? 0 : -1}
                aria-pressed={selectedSet.has(cell.key)}
                aria-current={cell.key === todayKey ? 'date' : undefined}
                aria-label={formatDayAriaLabel(viewYear, viewMonth, cell.day, { today: cell.key === todayKey })}
                style={CELL_STYLE} className={`font-medium transition-colors border-b border-[color:var(--ui-border)] ${selectedSet.has(cell.key) ? selectedCls : plainCls}`}
              >
                {cell.day}
              </TapButton>
            )
          ))}
        </div>
      )}
      {showChips && selected.length > 0 && (
        <div style={FOOTER_STYLE} className="border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]">
          <div style={{ fontSize: dp.footerFs }} className="uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]">
            {selected.length} date{selected.length !== 1 ? 's' : ''} selected
          </div>
          <div className="flex flex-wrap gap-1">
            {selected.map(d => {
              const date = new Date(d + 'T00:00:00');
              // non-current-year dates show the year so the chip is unambiguous
              const label = date.getFullYear() === today.getFullYear()
                ? date.toLocaleString('default', { month: 'short', day: 'numeric' })
                : date.toLocaleString('default', { month: 'short', day: 'numeric', year: 'numeric' });
              return (
                <TapButton
                  key={d}
                  btnRef={el => { if (el) chipRefs.current.set(d, el); else chipRefs.current.delete(d); }}
                  onClick={() => removeChip(d)}
                  aria-label={`Remove ${label} — ${formatFullDateKey(d)}`}
                  style={CHIP_STYLE} className="inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]"
                >
                  {label}
                  <span className="leading-none text-[color:var(--ui-text-muted)]" aria-hidden="true">&times;</span>
                </TapButton>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
