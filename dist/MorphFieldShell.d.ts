import React from 'react';
/** True when focus is still inside the shell or fell to the document/body
 *  (a blur or an inert face dropping it). False when a host callback or a
 *  pointer dismissal already moved focus to another control. */
export declare function canRestoreCollapsedTriggerFocus(root: HTMLElement | null): boolean;
/** Focus the visible collapsed trigger face. Callers with a direct trigger ref
 *  get that element; custom `renderTrigger` faces fall back to their first
 *  usable focusable descendant (skipping SVG href nodes, hidden/inert/disabled
 *  candidates). The shell's first child is the trigger layer. */
export declare function focusCollapsedTrigger(root: HTMLElement | null, trigger?: HTMLButtonElement | null): void;
/** Coarse-scaled design widths for morph fields. The fixed px design values
 *  grow with the trigger's typography on coarse pointers (desktop stays exact;
 *  scale 0 is desktop) so a coarse trigger label does not clip. */
export declare function useMorphWidth(width: number): number;
export interface MorphFieldShellProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
    expanded: boolean;
    /** Collapsed width in px, or `'auto'` — the root hugs the trigger, so an
     *  icon-first trigger (`Button collapse`) can EXPAND on hover without a
     *  reserved empty box. `auto` cannot CSS-transition, so the shell measures
     *  the live width on expand and starts the width animation from it (FLIP);
     *  closing snaps back (the trigger cross-fade covers it). */
    collapsedWidth: number | 'auto';
    expandedWidth: number;
    /** Collapsed button face (rendered inside the fading trigger layer). */
    trigger: React.ReactNode;
    /** Expanded field face (rendered inside the absolute field layer). */
    field: React.ReactNode;
    /** Positioning/anchor ref from the consumer. */
    rootRef?: React.Ref<HTMLDivElement>;
    /** Prevent flex shrinking (toolbar controls). Default false. */
    shrink?: boolean;
    /** Fill the container instead of hugging `collapsedWidth`: the whole box
     *  (and the expanded field) is 100% wide. For grid cells and full-width
     *  toolbars; the width morph becomes a cross-fade. */
    stretch?: boolean;
}
export declare function MorphFieldShell({ expanded, collapsedWidth, expandedWidth, trigger, field, rootRef, shrink, stretch, className, style, ...rest }: MorphFieldShellProps): React.JSX.Element;
export default MorphFieldShell;
