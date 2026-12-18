"use client";

import React, { useMemo, useState } from 'react';
import Modal, { ModalFooter } from './Modal';
import ModalFooterButton from './ModalFooterButton';
import { inputCls } from './input';
import {
  formulaCatalogGroups,
  searchFormulaCatalog,
  type FormulaCatalogEntry,
} from './formulaEditing';

export interface FormulaBrowserDialogProps {
  open: boolean;
  onClose(): void;
  /** Host catalog entries (functions, globals, references, units, …). */
  entries: readonly FormulaCatalogEntry[];
  /** Called when an entry is chosen; defaults to closing after insertion. */
  onInsert(entry: FormulaCatalogEntry): void;
  closeOnInsert?: boolean;
  title?: string;
  searchPlaceholder?: string;
  emptyLabel?: string;
  categoryLabels?: Readonly<Record<string, string>>;
  categoryOrder?: readonly string[];
  width?: string;
}

/**
 * Generic formula/function browser (host supplies the catalog). Lists entries
 * grouped by category with detail/example text, filters with
 * `searchFormulaCatalog` and calls `onInsert(entry)` — the field/caret logic
 * and evaluation stay with the host.
 */
export function FormulaBrowserDialog({
  open,
  onClose,
  entries,
  onInsert,
  closeOnInsert = true,
  title = 'Formula browser',
  searchPlaceholder = 'Search functions, references and values…',
  emptyLabel = 'No matching entries',
  categoryLabels,
  categoryOrder,
  width = 'max-w-2xl',
}: FormulaBrowserDialogProps) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => searchFormulaCatalog(entries, query), [entries, query]);
  const groups = useMemo(
    () => formulaCatalogGroups(filtered, {
      ...(categoryLabels ? { labels: categoryLabels } : {}),
      ...(categoryOrder ? { order: categoryOrder } : {}),
    }),
    [categoryLabels, categoryOrder, filtered],
  );

  if (!open) return null;

  const choose = (entry: FormulaCatalogEntry) => {
    if (entry.disabled) return;
    onInsert(entry);
    if (closeOnInsert) onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={title}
      width={width}
      footer={
        <ModalFooter>
          <ModalFooterButton variant="ghost" onClick={onClose}>Close</ModalFooterButton>
        </ModalFooter>
      }
    >
      <div className="flex flex-col gap-3 p-4" data-formula-browser>
        <input
          type="text"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder={searchPlaceholder}
          aria-label="Search formula browser"
          spellCheck={false}
          autoFocus
          className={`w-full ${inputCls('md')}`}
          data-formula-browser-search
        />
        {groups.length === 0 ? (
          <p className="py-6 text-center text-xs text-[color:var(--ui-text-muted)]" role="status">
            {emptyLabel}
          </p>
        ) : (
          <div className="flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1" data-formula-browser-results>
            {groups.map(group => (
              <section key={group.key} data-formula-browser-group={group.key} className="flex flex-col gap-1">
                <h3 className="px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]">
                  {group.label}
                </h3>
                <ul role="list" className="flex flex-col gap-0.5">
                  {group.entries.map(entry => (
                    <li key={entry.key}>
                      <button
                        type="button"
                        disabled={entry.disabled}
                        data-formula-browser-entry={entry.key}
                        onClick={() => choose(entry)}
                        className="flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]">
                            {entry.label}
                          </span>
                          {entry.detail && (
                            <span className="block text-xs text-[color:var(--ui-text-muted)]">{entry.detail}</span>
                          )}
                          {entry.example && (
                            <code className="mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]">
                              {entry.example}
                            </code>
                          )}
                        </span>
                      </button>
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
