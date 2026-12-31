"use client";
import React from 'react';
import { useCoarseTokens } from './coarseTokens';
import { useCoarseItemTap } from './coarseItemTap';
import { CheckMark } from './Checkbox';

/**
 * Checklist — a bordered "word list of checkboxes" (the Days-to-Print /
 * Days-to-Include / banner-delete pickers). Full-width toggle rows with a
 * blue accent box when checked, optional select-all header, leading badge,
 * right-aligned secondary text and a height limit with internal scrolling.
 */
export interface ChecklistItem {
  id: string | number;
  label: React.ReactNode;
  /** Extra node before the label (index number, colored chip…). */
  leading?: React.ReactNode;
  /** Right-aligned trailing text (date, count…). */
  secondary?: React.ReactNode;
  /** Extra attributes on the row button (e.g. `data-*` test hooks). */
  dataProps?: Record<string, string>;
}

/** Row button with the shared coarse tap contract (pointerup activation). */
function ChecklistRowButton({
  onToggle, disabled, checked, style, className, dataProps, children,
}: {
  onToggle: () => void;
  disabled: boolean;
  checked: boolean;
  style: React.CSSProperties;
  className: string;
  dataProps?: Record<string, string>;
  children: React.ReactNode;
}) {
  const tap = useCoarseItemTap(() => {}, disabled);
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={checked}
      onClick={onToggle}
      className={className}
      style={style}
      onPointerDown={tap.onPointerDown}
      onPointerUp={tap.onPointerUp}
      onPointerCancel={tap.onPointerCancel}
      {...dataProps}
    >
      {children}
    </button>
  );
}

export interface ChecklistProps {
  items: ChecklistItem[];
  /** Selected ids — a Set or an array (`.has` / `.includes`). */
  selected: ReadonlySet<string | number> | readonly (string | number)[];
  onToggle: (id: string | number) => void;
  /** Section header label (10px uppercase). */
  title?: React.ReactNode;
  /** Select-all button; label derives from `allSelected`. */
  onToggleAll?: () => void;
  allSelected?: boolean;
  /** Overrides the select-all button text (e.g. "Select all (N)"). */
  toggleAllLabel?: string;
  emptyHint?: string;
  /** Container height cap (px) — scrolls past it. */
  maxHeight?: number;
  disabled?: boolean;
  /** Check indicator side: `leading` (default, the picker lists) or
   *  `trailing` (row lists that carry a right-side selection box). */
  checkPosition?: 'leading' | 'trailing';
  theme?: 'dark' | 'light' | 'blue';
  className?: string;
}

export default function Checklist({
  items,
  selected,
  onToggle,
  title,
  onToggleAll,
  allSelected = false,
  toggleAllLabel,
  emptyHint = 'Nothing here',
  maxHeight,
  disabled = false,
  checkPosition = 'leading',
  theme,
  className = '',
}: ChecklistProps) {
  const has = (id: string | number) => {
    if (selected instanceof Set) return selected.has(id);
    return (selected as readonly (string | number)[]).includes(id);
  };
  const { check } = useCoarseTokens();
  const itemPadX = check.checklistPadX, itemPadY = check.checklistPadY, itemFs = check.checklistFs;
  const checkDim = check.checkDim;
  const toggleAllTap = useCoarseItemTap(() => {}, disabled);
  const showHeader = title != null || onToggleAll != null;
  return (
    <div className={className} {...(theme ? { 'data-theme': theme } : {})}>
      {showHeader && (
        <div className="flex items-center justify-between ui-checklist-header">
          {title != null && <span className="ui-checklist-title">{title}</span>}
          {onToggleAll != null && (
            <button
              type="button"
              disabled={disabled}
              onClick={onToggleAll}
              className="ui-checklist-toggleall"
              onPointerDown={toggleAllTap.onPointerDown}
              onPointerUp={toggleAllTap.onPointerUp}
              onPointerCancel={toggleAllTap.onPointerCancel}
            >
              {toggleAllLabel ?? (allSelected ? 'Deselect all' : 'Select all')}
            </button>
          )}
        </div>
      )}
      <div
        className={`ui-checklist scrollbar-custom ${disabled ? 'ui-checklist-disabled' : ''}`}
        style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined}
      >
        {items.map(item => {
          const checked = has(item.id);
          const mark = <CheckMark checked={checked} size={checkDim} />;
          return (
            <ChecklistRowButton
              key={item.id}
              disabled={disabled}
              checked={checked}
              onToggle={() => onToggle(item.id)}
              className={`ui-checklist-item ${checked ? 'ui-checklist-item-checked' : ''}`}
              style={{ padding: `${itemPadY}px ${itemPadX}px`, fontSize: itemFs }}
              dataProps={item.dataProps}
            >
              {checkPosition === 'leading' && mark}
              {item.leading != null && <span className="ui-checklist-leading">{item.leading}</span>}
              <span className="ui-checklist-label">{item.label}</span>
              {item.secondary != null && <span className="ui-checklist-secondary">{item.secondary}</span>}
              {checkPosition === 'trailing' && <span className="ml-auto flex shrink-0">{mark}</span>}
            </ChecklistRowButton>
          );
        })}
        {items.length === 0 && <div className="ui-checklist-empty">{emptyHint}</div>}
      </div>
    </div>
  );
}
