/**
 * Painted cell actions — keyboard focus model shared by `GlideSheet` and
 * host grids (Lemon's `InlineGlideTable` / future `glideShell`).
 *
 * Pure helpers only (no DOM, no Glide runtime): a host asks for the cell's
 * action labels, resolves a key against the active index, stamps the active
 * state onto a render-time cell, and uses the companion React hook
 * (`useGlideCellActionFocus`) to own the index/announcement state.
 *
 * Contract (action-only cells — `glideRole === 'action'`):
 *  - single-action glyph cells keep ordinary grid navigation and Glide's
 *    existing activation semantics;
 *  - multi-action cells (2+ actions, e.g. `kitGlyphGroupCell`):
 *      ArrowLeft  — previous action while active > 0; boundary releases to
 *                   the grid (normal cell navigation);
 *      ArrowRight — next action while active < N-1; boundary releases;
 *      ArrowUp / ArrowDown — let the grid move; reset active to 0;
 *      Enter / Space — activate the active action (consumed; no double fire);
 *      Escape — active > 0 resets to 0 without clearing selection;
 *               at 0 the grid keeps its existing Escape behavior;
 *      Tab — never intercepted (ordinary grid navigation).
 *  - pointer clicks on a segment sync the active index; hover never does.
 *
 * Data-bearing cells with an action lane (`kitActionFieldCell`, app
 * multi-action fields, info/disclosure/formula/date/link lanes) are excluded:
 * `glideCellActionLabels` returns `[]` and `withGlideActionFocus` returns the
 * original cell untouched.
 */
export interface GlideCellActionFocus {
    /** Active action index inside the cell (0-based). */
    activeIndex: number;
    /** True while the grid (or its hidden ARIA mirror) owns keyboard focus —
     *  action-only glyph renderers paint the tone focus wash only then. */
    focused: boolean;
}
/**
 * The ordered action labels of an ACTION-ONLY painted control cell
 * (`glideRole === 'action'`: kit glyph / glyph-group and action-only app glyph
 * cells publishing `glideActionLabels`). Returns `[]` for data-bearing cells
 * carrying an action lane (`kit-action-field`, app multi-action fields,
 * info/disclosure/formula/date/link lanes), non-action cells, unknown cells
 * and inert (`selectable: false`) cells. Single-action cells return one label;
 * a glyph group returns one per segment in left-to-right order.
 */
export declare function glideCellActionLabels(cell: unknown): readonly string[];
export interface GlideActionKeyInput {
    key: string;
    activeIndex: number;
    actionCount: number;
    metaKey?: boolean;
    ctrlKey?: boolean;
    altKey?: boolean;
    shiftKey?: boolean;
}
export type GlideActionKeyEffect = {
    kind: 'none';
    consume: false;
} | {
    kind: 'reset';
    consume: false;
    index: 0;
} | {
    kind: 'move';
    consume: true;
    index: number;
} | {
    kind: 'activate';
    consume: true;
    index: number;
} | {
    kind: 'escape';
    consume: true;
    index: 0;
};
/**
 * Pure key decision for a multi-action cell. `move` / `activate` / `escape`
 * are consumed by the action model; `reset` (vertical navigation) is NOT
 * consumed — the host lets Glide move the selection while clearing the active
 * index; `none` means ordinary grid behavior (including single-action cells,
 * Tab, and Left/Right at the first/last action boundary).
 */
export declare function resolveGlideActionKey(input: GlideActionKeyInput): GlideActionKeyEffect;
/**
 * Stamp the host's render-time focus state onto a painted control cell.
 * Returns a new cell (never mutates) with:
 *  - `data.actionFocus` ({ activeIndex, focused }) read by the action-only
 *    glyph renderers for the per-action tone focus wash (same wash as pointer
 *    hover; independent of hoverMode so numeric lanes and `none` still light
 *    focus; no custom inner ring);
 *  - `glideActionLabel` set to the active action so Glide's hidden ARIA mirror
 *    describes the focused cell's active action (`Action: <label>`); when a
 *    group cell is focused the label carries its position ("2 of 3").
 * Passing `null` clears the transient focus state (non-selected cell / blur).
 * Non-action / data-bearing cells are returned unchanged.
 */
export declare function withGlideActionFocus<T>(cell: T, focus: GlideCellActionFocus | null): T;
