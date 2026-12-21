import React, { type Ref, type RefObject } from 'react';
import { type SearchMenuHandle } from './SearchMenu';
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
export declare function FormulaSuggestionMenu({ menuKey, menuRef, anchorRef, suggestionResult, searchItems, searchGroups, panelWidth, menuMaxHeight, renderSuggestion, onSelectSuggestion, onDismiss, }: FormulaSuggestionMenuProps): React.JSX.Element;
