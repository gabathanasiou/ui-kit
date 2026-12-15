import React from 'react';
import { type GlideColumnViewModel } from './columns';
/**
 * The merged Columns page of the Manage columns… dialog (RM-433): ALL columns
 * (hidden ones included) in grouped Always / Frozen / Columns zones, with the
 * Order interface's grip drag (ArrowUp/Down keyboard + Escape cancel) plus a
 * visibility checkbox on every non-locked row and the "Save current layout as…"
 * form. The Presets tab only lists presets (apply / rename / delete).
 */
export interface GlideColumnOrderPanelProps {
    model: GlideColumnViewModel;
    panelId: string;
    labelledBy: string;
    query: string;
    onQueryChange: (value: string) => void;
    presetName: string;
    onPresetNameChange: (value: string) => void;
    presetError: string | null;
    onSavePreset: () => void;
}
export declare function GlideColumnOrderPanel({ model, panelId, labelledBy, query, onQueryChange, presetName, onPresetNameChange, presetError, onSavePreset, }: GlideColumnOrderPanelProps): React.JSX.Element;
