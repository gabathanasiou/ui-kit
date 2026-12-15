import React from 'react';
import type { GlideColumnViewModel, ResolvedGlideColumn } from './columns';
/**
 * Order tab of the Manage Columns dialog (RM-402, RM-429): visible columns in
 * locked / frozen / rest zones. Grip drag reorders inside a zone only (pinned
 * rows are inert, cross-zone drops are ignored) and commits once on drop.
 * ArrowUp / ArrowDown on the focused grip is the keyboard alternative; Escape
 * cancels an active drag without committing.
 */
export interface GlideColumnOrderPanelProps {
    model: GlideColumnViewModel;
    orderedItems: readonly ResolvedGlideColumn[];
    panelId: string;
    labelledBy: string;
}
export declare function GlideColumnOrderPanel({ model, orderedItems, panelId, labelledBy, }: GlideColumnOrderPanelProps): React.JSX.Element;
