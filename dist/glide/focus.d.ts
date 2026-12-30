/**
 * Glide focus mode (RM-473) — pure decisions shared by the kit `GlideSheet`
 * and host adapters. Unrelated rows get a subtle background wash painted
 * BEFORE cell content, so text contrast is never reduced; the focus row,
 * selected cells, error/priority rows and peer/DOM indicators are never
 * washed. No edits, no persistence.
 */
/** Subtle background washes applied before content paint (light darkens the
 *  cell by ~3%, dark deepens it by ~7 levels). Verified against the kit muted
 *  text token in `glideFocus.test.ts` (light muted contrast stays > 4.5). */
export declare const GLIDE_FOCUS_QUIET_FILL: {
    readonly light: "rgba(24, 24, 27, 0.03)";
    readonly dark: "rgba(0, 0, 0, 0.22)";
};
/** Row kept prominent: an explicit host row wins; otherwise the current
 *  selected row. Null (no selection) means nothing is quieted. */
export declare function resolveGlideFocusRow(explicitRow: number | null | undefined, selectedRow: number | null | undefined): number | null;
export interface GlideFocusQuietArgs {
    focusMode?: boolean;
    /** Resolved focus row (from `resolveGlideFocusRow`). */
    focusRow: number | null;
    row: number;
    /** True when the cell is inside the current selection / focus ring. */
    highlighted?: boolean;
    /** True for error/priority rows (errors, blockers, peer indicators). */
    priority?: boolean;
}
/** True when this row should be washed as "unrelated" in focus mode. */
export declare function isGlideFocusQuietRow(args: GlideFocusQuietArgs): boolean;
export declare function glideFocusQuietFill(mode?: 'light' | 'dark'): string;
