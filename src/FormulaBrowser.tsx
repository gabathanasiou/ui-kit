"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, Copy, CornerDownLeft } from 'lucide-react';
import Modal, { ModalFooter } from './Modal';
import ModalFooterButton from './ModalFooterButton';
import { inputCls, useInputSize } from './input';
import { useMenuTokens } from './menuDensity';
import { useCoarseItemTap } from './coarseItemTap';
import { isImeConfirm } from './ime';
import { useKeyboardReveal } from './floating';
import {
  formulaCatalogCategory,
  formulaCatalogGroups,
  resolveFormulaBrowserAction,
  searchFormulaCatalog,
  type FormulaBrowserEntryAction,
  type FormulaCatalogEntry,
  type FormulaTone,
} from './formulaEditing';

export interface FormulaBrowserDialogProps {
  open: boolean;
  onClose(): void;
  /** Host catalog entries (functions, globals, references, units, …). */
  entries: readonly FormulaCatalogEntry[];
  /** Called when an entry is chosen; returning `false` keeps the dialog open. */
  onInsert(entry: FormulaCatalogEntry): boolean | void;
  closeOnInsert?: boolean;
  title?: string;
  /** Optional header glyph. */
  icon?: React.ReactNode;
  searchPlaceholder?: string;
  emptyLabel?: string;
  categoryLabels?: Readonly<Record<string, string>>;
  categoryOrder?: readonly string[];
  width?: string;
  /** `'simple'` (default) is the flat searchable grouped list. `'book'` is the
   *  three-pane reference browser: category rail/tabs with counts, scan rows,
   *  details pane with example, keyboard navigation and a footer hero action. */
  variant?: 'simple' | 'book';
  /** Book mode: label of the All category (default `'All'`). */
  allCategoryLabel?: string;
  /** Book mode: show Insert (default true); false swaps insert/reference rows
   *  to the Copy syntax action (reference-only hosts). */
  showInsert?: boolean;
  /** Book mode: line-reference hosts — `reference-line` entries show `Insert @`. */
  onReferenceLine?: () => void;
  /** Book mode: copy handler (defaults to `navigator.clipboard.writeText`). */
  onCopy?: (text: string, entry: FormulaCatalogEntry) => void;
  /** Book mode: override an entry's primary action. */
  entryAction?: (entry: FormulaCatalogEntry) => FormulaBrowserEntryAction;
  /** Book mode: disable insert/reference actions (copy still works). */
  readOnly?: boolean;
}

function toneClass(tone: FormulaTone | undefined): string {
  if (tone === 'error') return 'text-rose-500';
  if (tone === 'warning') return 'text-amber-600';
  return 'text-[color:var(--ui-text-faint)]';
}

function resultToneClass(tone: FormulaTone): string {
  if (tone === 'error') return 'text-rose-500';
  if (tone === 'warning') return 'text-amber-600';
  return 'text-[color:var(--ui-text-strong)]';
}

/** Formula-browser row/category button with the shared coarse tap contract. */
function TapButton({
  disabled, onPointerDown, onPointerUp, onPointerCancel, type = 'button', children, ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const tap = useCoarseItemTap(() => {}, !!disabled);
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled}
      onPointerDown={e => { tap.onPointerDown(e); onPointerDown?.(e); }}
      onPointerUp={e => { tap.onPointerUp(e); onPointerUp?.(e); }}
      onPointerCancel={e => { tap.onPointerCancel(); onPointerCancel?.(e); }}
    >
      {children}
    </button>
  );
}

/**
 * Generic formula/function browser (host supplies the catalog). The simple
 * variant lists entries grouped by category with detail/example text, filters
 * with `searchFormulaCatalog` and calls `onInsert(entry)`. The book variant is
 * the three-pane reference browser (category rail/tabs, compact rows, details
 * pane, host actions: insert / reference-line / copy). Field/caret logic and
 * evaluation stay with the host.
 */
export function FormulaBrowserDialog({
  open,
  onClose,
  entries,
  onInsert,
  closeOnInsert = true,
  title = 'Formula browser',
  icon,
  searchPlaceholder = 'Search functions, references and values…',
  emptyLabel = 'No matching entries',
  categoryLabels,
  categoryOrder,
  width = 'max-w-2xl',
  variant = 'simple',
  allCategoryLabel = 'All',
  showInsert = true,
  onReferenceLine,
  onCopy,
  entryAction,
  readOnly = false,
}: FormulaBrowserDialogProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { onFocus: revealSearchOnFocus } = useKeyboardReveal(inputRef, { enabled: open });
  const { formulaBrowser: fb } = useMenuTokens();
  const inputMd = useInputSize('md');
  const inputSm = useInputSize('sm');
  const listRef = useRef<HTMLDivElement | null>(null);
  const copiedTimer = useRef<number | null>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const grouping = useMemo(() => ({
    ...(categoryLabels ? { labels: categoryLabels } : {}),
    ...(categoryOrder ? { order: categoryOrder } : {}),
  }), [categoryLabels, categoryOrder]);
  const filtered = useMemo(() => searchFormulaCatalog(entries, query), [entries, query]);
  const groups = useMemo(() => formulaCatalogGroups(filtered, grouping), [grouping, filtered]);
  const allGroups = useMemo(() => formulaCatalogGroups(entries, grouping), [entries, grouping]);
  const categories = useMemo(
    () => [
      { key: 'all', label: allCategoryLabel },
      ...allGroups.map(group => ({ key: group.key, label: group.label })),
    ],
    [allGroups, allCategoryLabel],
  );
  const counts = useMemo(() => {
    const map: Record<string, number> = { all: filtered.length };
    for (const entry of filtered) {
      const key = formulaCatalogCategory(entry);
      map[key] = (map[key] ?? 0) + 1;
    }
    return map;
  }, [filtered]);
  const visible = useMemo(
    () => (category === 'all' ? filtered : filtered.filter(entry => formulaCatalogCategory(entry) === category)),
    [category, filtered],
  );
  const selected = useMemo(
    () => visible.find(entry => entry.key === selectedId) ?? visible[0] ?? null,
    [selectedId, visible],
  );
  const selectedIndex = selected ? visible.findIndex(entry => entry.key === selected.key) : -1;
  const canReferenceLine = showInsert && !!onReferenceLine;

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setCategory('all');
    setSelectedId(null);
    setCopiedId(null);
  }, [open]);

  useEffect(() => {
    if (variant !== 'book') return;
    if (!selectedId && visible.length > 0) setSelectedId(visible[0].key);
    else if (selectedId && visible.length > 0 && !visible.some(entry => entry.key === selectedId)) {
      setSelectedId(visible[0].key);
    }
  }, [selectedId, variant, visible]);

  useEffect(() => {
    if (variant !== 'book' || selectedIndex < 0) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-formula-browser-index="${selectedIndex}"]`);
    el?.scrollIntoView?.({ block: 'nearest' });
  }, [category, query, selectedIndex, variant]);

  useEffect(() => () => {
    if (copiedTimer.current) window.clearTimeout(copiedTimer.current);
  }, []);

  if (!open) return null;

  const choose = (entry: FormulaCatalogEntry) => {
    if (entry.disabled) return;
    const result = onInsert(entry);
    if (result === false) return;
    if (closeOnInsert) onClose();
  };

  if (variant === 'simple') {
    return (
      <Modal
        open
        onClose={onClose}
        title={title}
        icon={icon}
        width={width}
        footer={
          <ModalFooter>
            <ModalFooterButton variant="ghost" onClick={onClose}>Close</ModalFooterButton>
          </ModalFooter>
        }
      >
        <div className="flex flex-col gap-3" style={{ padding: fb.panePad }} data-formula-browser data-formula-browser-variant="simple">
          <input
            type="text"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label="Search formula browser"
            spellCheck={false}
            autoFocus
            style={inputMd}
            className={`w-full ${inputCls('md')}`}
            data-formula-browser-search
          />
          {groups.length === 0 ? (
            <p style={{ fontSize: fb.detailFs }} className="py-6 text-center text-[color:var(--ui-text-muted)]" role="status">
              {emptyLabel}
            </p>
          ) : (
            <div className="flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1" data-formula-browser-results>
              {groups.map(group => (
                <section key={group.key} data-formula-browser-group={group.key} className="flex flex-col gap-1">
                  <h3 style={{ fontSize: fb.metaFs }} className="px-1 font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]">
                    {group.label}
                  </h3>
                  <ul role="list" className="flex flex-col gap-0.5">
                    {group.entries.map(entry => (
                      <li key={entry.key}>
                        <TapButton
                          disabled={entry.disabled}
                          data-formula-browser-entry={entry.key}
                          onClick={() => choose(entry)}
                          style={{ padding: `${fb.simpleRowPadY}px ${fb.simpleRowPadX}px` }}
                          className="flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none"
                        >
                          <span className="min-w-0 flex-1">
                            <span style={{ fontSize: fb.rowFs }} className="block truncate font-semibold text-[color:var(--ui-text-strong)]">
                              {entry.label}
                            </span>
                            {entry.detail && (
                              <span style={{ fontSize: fb.detailFs }} className="block text-[color:var(--ui-text-muted)]">{entry.detail}</span>
                            )}
                            {entry.example && (
                              <code style={{ fontSize: fb.metaFs }} className="mt-0.5 block break-words text-[color:var(--ui-text-faint)]">
                                {entry.example}
                              </code>
                            )}
                          </span>
                        </TapButton>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </Modal>
    );
  }

  const actionFor = (entry: FormulaCatalogEntry): FormulaBrowserEntryAction => {
    if (entryAction) return entry.disabled ? 'none' : entryAction(entry);
    return resolveFormulaBrowserAction(entry, { showInsert, canReferenceLine });
  };
  const primaryAction = (entry: FormulaCatalogEntry | null) => {
    if (!entry) return null;
    const kind = actionFor(entry);
    if (kind === 'insert') {
      return {
        kind: 'insert' as const,
        label: 'Insert',
        icon: <CornerDownLeft className="w-3.5 h-3.5" aria-hidden="true" />,
      };
    }
    if (kind === 'reference-line') {
      return {
        kind: 'reference' as const,
        label: 'Insert @',
        icon: <CornerDownLeft className="w-3.5 h-3.5" aria-hidden="true" />,
      };
    }
    if (kind === 'copy') {
      const copied = copiedId === entry.key;
      return {
        kind: 'copy' as const,
        label: copied ? 'Copied' : 'Copy syntax',
        icon: copied
          ? <Check className="w-3.5 h-3.5" aria-hidden="true" />
          : <Copy className="w-3.5 h-3.5" aria-hidden="true" />,
      };
    }
    return null;
  };
  const runAction = (entry: FormulaCatalogEntry | null, action = primaryAction(entry)) => {
    if (!entry || !action) return;
    if (action.kind === 'insert') {
      if (readOnly) return;
      const result = onInsert(entry);
      if (result === false) return;
      if (closeOnInsert) onClose();
      return;
    }
    if (action.kind === 'reference') {
      if (readOnly) return;
      onReferenceLine?.();
      if (closeOnInsert) onClose();
      return;
    }
    if (action.kind === 'copy') {
      const text = entry.copyText ?? entry.insert ?? entry.key;
      if (onCopy) onCopy(text, entry);
      else if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(text).catch(() => {});
      }
      setCopiedId(entry.key);
      if (copiedTimer.current) window.clearTimeout(copiedTimer.current);
      copiedTimer.current = window.setTimeout(() => setCopiedId(null), 1500);
    }
  };
  const focusInput = () => {
    inputRef.current?.focus({ preventScroll: true });
  };
  const selectRow = (entry: FormulaCatalogEntry) => {
    setSelectedId(entry.key);
    focusInput();
  };
  const moveSelection = (delta: number) => {
    if (visible.length === 0) return;
    const current = selectedIndex >= 0 ? selectedIndex : 0;
    const next = Math.max(0, Math.min(visible.length - 1, current + delta));
    setSelectedId(visible[next].key);
  };
  const onRootKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (isImeConfirm(event)) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveSelection(1);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveSelection(-1);
      return;
    }
    if (event.key === 'Home' && event.target === inputRef.current) {
      event.preventDefault();
      if (visible.length > 0) setSelectedId(visible[0].key);
      return;
    }
    if (event.key === 'End' && event.target === inputRef.current) {
      event.preventDefault();
      if (visible.length > 0) setSelectedId(visible[visible.length - 1].key);
      return;
    }
    if (event.key === 'Enter') {
      const target = event.target as HTMLElement;
      if (target.tagName === 'BUTTON') return;
      event.preventDefault();
      runAction(selected);
    }
  };
  const rowDomId = (index: number) => `${uid}-row-${index}`;
  const categoryLabelOf = (entry: FormulaCatalogEntry) => {
    const key = formulaCatalogCategory(entry);
    return categories.find(item => item.key === key)?.label ?? key;
  };
  const action = primaryAction(selected);

  const detailsPane = selected ? (
    <div
      className="flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] md:w-[var(--ui-formula-browser-details-width)] md:shrink-0 md:border-l md:border-t-0" style={{ padding: fb.panePad }}
      data-formula-browser-details
    >
      <div style={{ fontSize: fb.metaFs }} className="font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]">
        {categoryLabelOf(selected)}
      </div>
      <h3 style={{ fontSize: fb.titleFs }} className="mt-1 break-words font-mono font-semibold leading-snug text-[color:var(--ui-text-strong)]">
        {selected.label}
      </h3>
      {selected.result && (
        <p
          style={{ fontSize: fb.detailFs }}
          className={`mt-1 break-words leading-snug tabular-nums ${resultToneClass(selected.result.tone)}`}
          data-formula-browser-result
        >
          {selected.result.text}
        </p>
      )}
      {selected.detail && (
        <p style={{ fontSize: fb.detailFs }} className="mt-2 break-words leading-relaxed text-[color:var(--ui-text-muted)]">
          {selected.detail}
        </p>
      )}
      {selected.example && (
        <div
          className="mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2"
          data-formula-browser-example
        >
          <div style={{ fontSize: fb.metaFs }} className="font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]">
            Example
          </div>
          <code style={{ fontSize: fb.detailFs }} className="mt-1 block whitespace-pre-wrap break-words font-mono leading-snug text-[color:var(--ui-text-strong)]">
            {selected.example}
          </code>
        </div>
      )}
    </div>
  ) : (
    <div
      className="flex min-h-0 flex-col items-center justify-center overflow-y-auto border-t border-[color:var(--ui-border)] text-center md:w-[var(--ui-formula-browser-details-width)] md:shrink-0 md:border-l md:border-t-0" style={{ padding: fb.panePad }}
      data-formula-browser-details
    >
      <p style={{ fontSize: fb.detailFs }} className="text-[color:var(--ui-text-faint)]">Select an entry to see details.</p>
    </div>
  );

  return (
    <Modal
      open
      onClose={onClose}
      title={title}
      icon={icon}
      width={width}
      footer={(
        <ModalFooter>
          <div className="flex w-full items-center gap-2" data-formula-browser-footer>
            <div style={{ fontSize: fb.metaFs }} className="hidden min-w-0 flex-1 items-center gap-3 text-[color:var(--ui-text-faint)] sm:flex">
              <span><kbd className="font-sans">↑↓</kbd> Select</span>
              <span><kbd className="font-sans">↵</kbd> {showInsert ? 'Insert' : 'Copy'}</span>
              <span><kbd className="font-sans">Esc</kbd> Close</span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <ModalFooterButton variant="ghost" onClick={onClose}>Close</ModalFooterButton>
              {action && (
                <ModalFooterButton
                  variant="hero"
                  onClick={() => runAction(selected, action)}
                  disabled={readOnly && action.kind !== 'copy'}
                  data-formula-browser-action={action.kind}
                >
                  {action.icon} {action.label}
                </ModalFooterButton>
              )}
            </div>
          </div>
        </ModalFooter>
      )}
    >
      <div
        className="flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none"
        data-formula-browser
        data-formula-browser-variant="book"
        onKeyDown={onRootKeyDown}
      >
        <div style={{ padding: `${fb.simpleRowPadY}px ${fb.panePad}px` }} className="shrink-0 border-b border-[color:var(--ui-border)]">
          <input
            ref={inputRef}
            style={inputMd}
            className={`${inputCls('md')} w-full`}
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              setCategory('all');
              setSelectedId(null);
              setCopiedId(null);
            }}
            placeholder={searchPlaceholder}
            aria-label="Search formula browser"
            role="combobox"
            aria-expanded="true"
            aria-controls={`${uid}-listbox`}
            aria-autocomplete="list"
            aria-activedescendant={selectedIndex >= 0 ? rowDomId(selectedIndex) : undefined}
            autoFocus
            onFocus={revealSearchOnFocus}
            spellCheck={false}
            data-formula-browser-search
          />
          <div className="mt-2 md:hidden">
            <select
              value={category}
              onChange={event => setCategory(event.target.value)}
              aria-label="Formula browser category"
              style={inputSm}
              className={`${inputCls('sm')} w-full`}
              data-formula-browser-category-select
            >
              {categories.map(item => (
                <option key={item.key} value={item.key}>
                  {item.label} ({counts[item.key] ?? 0})
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="sr-only" role="status" aria-live="polite" data-formula-browser-count>
          {visible.length} {visible.length === 1 ? 'result' : 'results'}{query.trim() ? ` for ${query.trim()}` : ''}
        </div>
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <nav
            className="hidden w-[var(--ui-formula-browser-rail-width)] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex"
            aria-label="Formula browser categories"
            data-formula-browser-categories
          >
            {categories.map(item => {
              const active = category === item.key;
              return (
                <TapButton
                  key={item.key}
                  onClick={() => setCategory(item.key)}
                  aria-pressed={active}
                  data-formula-browser-category={item.key}
                  style={{ height: fb.categoryHeight, fontSize: fb.categoryFs }} className={`flex shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left ${
                    active
                      ? 'bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]'
                      : 'text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  <span style={{ fontSize: fb.metaFs }} className="shrink-0 tabular-nums text-[color:var(--ui-text-faint)]">
                    {counts[item.key] ?? 0}
                  </span>
                </TapButton>
              );
            })}
          </nav>
          <div
            ref={listRef}
            className="min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5"
            id={`${uid}-listbox`}
            role="listbox"
            aria-label="Formula browser results"
            data-formula-browser-results
          >
            {visible.length === 0 ? (
              <div className="flex flex-col items-center gap-2.5 px-3 py-8 text-center" data-formula-browser-empty>
                <p style={{ fontSize: fb.detailFs }} className="leading-relaxed text-[color:var(--ui-text-faint)]">
                  {query.trim() ? `No matches for “${query.trim()}”.` : emptyLabel}
                </p>
                {query.trim() && (
                  <TapButton
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                      setSelectedId(null);
                      setCopiedId(null);
                      focusInput();
                    }}
                    style={{ fontSize: fb.metaFs }} className="rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]"
                  >
                    Clear search
                  </TapButton>
                )}
              </div>
            ) : visible.map((entry, index) => {
              const isSelected = selected?.key === entry.key;
              const summary = entry.summary ?? entry.result?.text ?? '';
              const summaryTone = entry.summaryTone ?? entry.result?.tone ?? 'normal';
              return (
                <TapButton
                  key={entry.key}
                  id={rowDomId(index)}
                  role="option"
                  aria-selected={isSelected}
                  disabled={entry.disabled}
                  data-formula-browser-row={entry.key}
                  data-formula-browser-index={index}
                  data-formula-browser-entry={entry.key}
                  onClick={() => selectRow(entry)}
                  onDoubleClick={() => runAction(entry)}
                  style={{ height: fb.rowHeight }}
                  className={`flex w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${
                    isSelected ? 'bg-[var(--ui-item-hover-bg)]' : 'hover:bg-[var(--ui-item-hover-bg)]'
                  }`}
                >
                  <span
                    style={{ fontSize: fb.rowFs }} className="min-w-0 flex-1 truncate font-mono text-[color:var(--ui-text-strong)]"
                    title={entry.label}
                  >
                    {entry.label}
                  </span>
                  {summary && (
                    <span
                      style={{ fontSize: fb.metaFs }} className={`max-w-[46%] shrink-0 truncate tabular-nums ${toneClass(summaryTone)}`}
                      title={summary}
                    >
                      {summary}
                    </span>
                  )}
                </TapButton>
              );
            })}
          </div>
          {detailsPane}
        </div>
      </div>
    </Modal>
  );
}
