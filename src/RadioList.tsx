"use client";
import React, { useId } from 'react';
import { useCoarseTokens } from './coarseTokens';
import { useMenuDensity } from './menuDensity';

/**
 * RadioList — single-select sibling of Checklist: the same bordered word-list
 * with radio circles instead of square boxes. Picking a row selects it and
 * deselects the others (classic radio semantics — no select-all).
 *
 * Each row is a visually-hidden native `<input type="radio">` inside its
 * label, sharing one group name: the accessibility tree announces the checked
 * option, and native keyboard behavior gives a single tab stop plus arrow-key
 * navigation, with no custom key handler to double-fire.
 */
export interface RadioListItem {
  id: string | number;
  label: React.ReactNode;
  /** Extra node before the label (index number, colored chip…). */
  leading?: React.ReactNode;
  /** Right-aligned trailing text. */
  secondary?: React.ReactNode;
}

export interface RadioListProps {
  items: RadioListItem[];
  value: string | number | null;
  onChange: (id: string | number) => void;
  /** Section header label (10px uppercase). */
  title?: React.ReactNode;
  /** Accessible name for the group when no visible title names it. */
  'aria-label'?: string;
  /** Element id(s) naming the group (overrides title). */
  'aria-labelledby'?: string;
  emptyHint?: string;
  /** Container height cap (px) — scrolls past it. */
  maxHeight?: number;
  /** Tighter rows (px-2.5 py-1.5) for dense surfaces like the reports chrome.
   *  Fine pointers only — coarse pointers keep the canonical coarse tokens. */
  compact?: boolean;
  disabled?: boolean;
  theme?: 'dark' | 'light' | 'blue';
  className?: string;
}

export default function RadioList({
  items,
  value,
  onChange,
  title,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  emptyHint = 'Nothing here',
  maxHeight,
  compact = false,
  disabled = false,
  theme,
  className = '',
}: RadioListProps) {
  const density = useMenuDensity();
  const { check } = useCoarseTokens({ compact: compact || density === 'compact' });
  const itemPadX = check.radioPadX, itemPadY = check.radioPadY, itemFs = check.radioFs;
  const circleDim = check.radioCircle;
  const groupName = useId();
  const titleId = useId();
  const labelledBy = ariaLabelledBy ?? (title != null ? titleId : undefined);
  return (
    <div className={className} {...(theme ? { 'data-theme': theme } : {})}>
      {title != null && (
        <div className="flex items-center justify-between ui-checklist-header">
          <span id={titleId} className="ui-checklist-title">{title}</span>
        </div>
      )}
      <div
        role="radiogroup"
        aria-label={labelledBy ? undefined : ariaLabel}
        aria-labelledby={labelledBy}
        className={`ui-checklist scrollbar-custom ${disabled ? 'ui-checklist-disabled' : ''}`}
        style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined}
      >
        {items.map(item => {
          const selected = value === item.id;
          return (
            <label
              key={item.id}
              className={`ui-checklist-item ui-radio-item ${selected ? 'ui-checklist-item-checked' : ''}`}
              style={{ padding: `${itemPadY}px ${itemPadX}px`, fontSize: itemFs }}
            >
              <input
                type="radio"
                className="ui-radio-input"
                name={groupName}
                value={String(item.id)}
                checked={selected}
                disabled={disabled}
                onChange={() => onChange(item.id)}
              />
              <span className="ui-radio-circle" style={{ width: circleDim, height: circleDim }} aria-hidden>
                {selected && <span className="ui-radio-dot" />}
              </span>
              {item.leading != null && <span className="ui-checklist-leading">{item.leading}</span>}
              <span className="ui-checklist-label">{item.label}</span>
              {item.secondary != null && <span className="ui-checklist-secondary">{item.secondary}</span>}
            </label>
          );
        })}
        {items.length === 0 && <div className="ui-checklist-empty">{emptyHint}</div>}
      </div>
    </div>
  );
}
