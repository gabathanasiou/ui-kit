import React from 'react';
import { type GlideColumnViewModel } from './columns';
export interface GlideColumnManagerDialogProps {
    open: boolean;
    onClose: () => void;
    model: GlideColumnViewModel;
    /** Follow the host View menu's surface mode (popout/light grids otherwise
     *  opened a dark modal over a light sheet — R3 #6). Defaults to ambient. */
    theme?: 'light' | 'dark';
}
export declare function GlideColumnManagerDialog({ open, onClose, model, theme }: GlideColumnManagerDialogProps): React.JSX.Element;
