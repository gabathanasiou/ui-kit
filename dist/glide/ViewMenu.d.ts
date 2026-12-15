import React from 'react';
import type { GlideColumnViewModel } from './columns';
export interface GlideViewMenuProps {
    model: GlideColumnViewModel;
    /** Grid-specific View menu rows (zoom, smooth scroll). Rendered after a divider. */
    extraItems?: React.ReactNode;
    /** Icon-first reveal trigger for page toolbars (default compact labelled). */
    reveal?: boolean;
    /** Always-visible labelled compact trigger (embedded grids). */
    compact?: boolean;
    theme?: 'light' | 'dark' | 'blue' | 'emerald';
    align?: 'left' | 'right';
    presenceAnchor?: string;
    className?: string;
    /** Accessible trigger label (default "View columns"). */
    label?: string;
    /** Extra data-testid on the wrapper. */
    testId?: string;
}
export declare function GlideViewMenu({ model, extraItems, reveal, compact, theme, align, presenceAnchor, className, label, testId, }: GlideViewMenuProps): React.JSX.Element;
