import React from 'react';
import { type GlideColumnViewModel } from './columns';
export interface GlideColumnManagerDialogProps {
    open: boolean;
    onClose: () => void;
    model: GlideColumnViewModel;
}
export declare function GlideColumnManagerDialog({ open, onClose, model }: GlideColumnManagerDialogProps): React.JSX.Element;
