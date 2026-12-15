import React from 'react';
import { type GlideColumnViewModel } from './columns';
/**
 * The single Columns page of the Columns dialog (RM-441): search + reset
 * actions over ALL columns (hidden ones included) in grouped Always / Frozen /
 * Columns zones, with grip drag (ArrowUp/Down keyboard + Escape cancel), a
 * visibility checkbox on every non-locked row and the identity freeze toggle.
 */
export interface GlideColumnOrderPanelProps {
    model: GlideColumnViewModel;
    query: string;
    onQueryChange: (value: string) => void;
}
export declare function GlideColumnOrderPanel({ model, query, onQueryChange, }: GlideColumnOrderPanelProps): React.JSX.Element;
