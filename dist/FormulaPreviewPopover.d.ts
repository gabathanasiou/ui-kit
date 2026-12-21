import React from 'react';
import type { FormulaPreview, FormulaPreviewPlacement } from './formulaInputModel';
import type { RefObject } from 'react';
export interface FormulaPreviewContentProps {
    preview: FormulaPreview;
    errorId: string;
    errorIsResult: boolean;
    placement: FormulaPreviewPlacement;
}
/** Shared preview body for the inline below row and the anchored popover. */
export declare function FormulaPreviewContent({ preview, errorId, errorIsResult, placement }: FormulaPreviewContentProps): React.JSX.Element;
export interface FormulaPreviewPopoverProps {
    open: boolean;
    anchorRef: RefObject<HTMLElement | null>;
    preview: FormulaPreview | null;
    errorId: string;
    errorIsResult: boolean;
}
/** Anchored, viewport-clamped preview popover (portal to the current window). */
export declare function FormulaPreviewPopover({ open, anchorRef, preview, errorId, errorIsResult }: FormulaPreviewPopoverProps): React.ReactPortal | null;
