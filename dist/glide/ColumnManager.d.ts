import React from 'react';
import { type GlideColumnPreset, type GlideColumnViewModel } from './columns';
/**
 * Columns dialog (roadmap 402, RM-433/RM-441): ONE list with a compact
 * View row — the current view trigger opens the shared `ItemManagerDropdown`
 * for selecting built-in/personal views and managing personal ones (create
 * from the current layout, inline rename, delete). Built-ins are protected
 * (selectable only; no rename/delete/duplicate actions). The list below owns
 * search, reset actions, zones, visibility, freeze and grip drag. Rendered by
 * `GlideViewMenu`; hosts can also mount it alone.
 */
export interface GlideCurrentColumnView {
    /** Built-in All + host built-ins + personal presets, in display order. */
    presets: GlideColumnPreset[];
    /** The matched preset id, or null when the live layout matches none. */
    activeId: string | null;
    /** The current view trigger label (`All columns`, custom name, or `Custom`). */
    label: string;
}
/**
 * One shared current-view read for the dialog trigger and the View menu's
 * `Column views` quick-apply submenu: All columns reads active only when the
 * resolved layout is actually All (a stale pointer never wins), a real preset
 * shows its name, and an unmatched layout reads `Custom`.
 */
export declare function resolveGlideCurrentView(model: Pick<GlideColumnViewModel, 'resolved' | 'presets' | 'activePresetId'>): GlideCurrentColumnView;
export interface GlideColumnManagerDialogProps {
    open: boolean;
    onClose: () => void;
    model: GlideColumnViewModel;
    /** Follow the host View menu's surface mode (popout/light grids otherwise
     *  opened a dark modal over a light sheet — R3 #6). Defaults to ambient. */
    theme?: 'light' | 'dark';
}
export declare function GlideColumnManagerDialog({ open, onClose, model, theme }: GlideColumnManagerDialogProps): React.JSX.Element;
