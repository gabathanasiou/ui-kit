"use client";

import React, { type Ref, type RefObject } from 'react';
import { SearchMenu, type SearchMenuHandle } from './SearchMenu';
import { menuThemeOf, useKitTheme } from './ThemeScope';
import type { SearchMenuGroup, SearchMenuItem } from './searchMenuModel';
import type { FormulaSuggestion, FormulaSuggestionResult } from './formulaEditing';
import type { FormulaInputProps } from './formulaInputModel';

export interface FormulaSuggestionMenuProps {
  menuKey: string;
  menuRef: Ref<SearchMenuHandle>;
  anchorRef: RefObject<HTMLElement | null>;
  suggestionResult: FormulaSuggestionResult;
  searchItems: SearchMenuItem[];
  searchGroups: SearchMenuGroup[];
  panelWidth: number | string;
  menuMaxHeight: number;
  renderSuggestion?: FormulaInputProps['renderSuggestion'];
  onSelectSuggestion(suggestion: FormulaSuggestion): void;
  onDismiss(): void;
}

/** Suggestion panel wiring: forwards every SearchMenu option the provider
 *  result exposes (browse modes, group expansion, highlight, selectedId, key). */
export function FormulaSuggestionMenu({
  menuKey,
  menuRef,
  anchorRef,
  suggestionResult,
  searchItems,
  searchGroups,
  panelWidth,
  menuMaxHeight,
  renderSuggestion,
  onSelectSuggestion,
  onDismiss,
}: FormulaSuggestionMenuProps) {
  const suggestionQuery = suggestionResult.query ?? '';
  const menuTheme = menuThemeOf(useKitTheme());
  return (
    <SearchMenu
      key={menuKey}
      ref={menuRef}
      mode="inline"
      theme={menuTheme}
      hideTrigger
      morph={false}
      open
      anchorRef={anchorRef}
      placeholder="Formula suggestions"
      items={searchItems}
      groups={searchGroups}
      browseAll={suggestionResult.browseAll ?? searchGroups.length === 0}
      browseExpanded={suggestionResult.browseExpanded ?? (searchGroups.length > 0 && !suggestionResult.query)}
      expandableGroups={suggestionResult.expandableGroups ?? false}
      groupExpandMode={suggestionResult.groupExpandMode ?? 'single'}
      highlightOnOpen={suggestionResult.highlightOnOpen ?? suggestionQuery.trim().length > 0}
      selectedId={suggestionResult.selectedId}
      query={suggestionQuery}
      panelWidth={suggestionResult.panelWidth ?? panelWidth}
      maxMenuHeight={suggestionResult.maxMenuHeight ?? menuMaxHeight}
      onOpenChange={nextOpen => {
        if (!nextOpen) onDismiss();
      }}
      onSelect={item => {
        const match = suggestionResult.items.find(candidate => candidate.id === item.id);
        if (match) onSelectSuggestion(match);
      }}
      renderItem={renderSuggestion
        ? item => {
          const match = suggestionResult.items.find(candidate => candidate.id === item.id);
          if (!match) return item.label;
          return renderSuggestion(match, {
            checked: suggestionResult.selectedId === match.id,
            disabled: match.disabled === true,
          });
        }
        : undefined}
    />
  );
}
