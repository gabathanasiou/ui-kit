import React from 'react';
export interface RowDisclosureButtonProps {
    /** Whether the controlled region is currently open. */
    expanded: boolean;
    /** Id of the region this button controls (`aria-controls`). */
    controlsId: string;
    /** Row's accessible name — used as “Expand <name>” / “Collapse <name>”. */
    label: string;
    onToggle: () => void;
    /** Optional test id. */
    testId?: string;
    /** Optional DOM id (a host may focus it after restoring a collapsed row). */
    id?: string;
    /** Optional ref (a host may restore focus here after an external collapse). */
    buttonRef?: React.Ref<HTMLButtonElement>;
    className?: string;
}
/**
 * The one disclosure control for expandable Glide row details (RM-465).
 * A real button: accessible name, `aria-expanded` and `aria-controls` for the
 * controlled region; focus ring, hover and pressed feedback are un-gated so
 * pen, finger and mouse all get the same affordance. Never a painted canvas
 * glyph — it must be reachable by Tab and announced as a disclosure.
 */
export declare const RowDisclosureButton: React.FC<RowDisclosureButtonProps>;
export default RowDisclosureButton;
