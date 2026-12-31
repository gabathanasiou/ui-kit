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

/** Shape read structurally from painted control-cell data (no Glide import). */
interface GlideActionCellShape {
  readonly selectable?: boolean;
  readonly glideRole?: string;
  readonly glideActionLabel?: string;
  /** App custom control cells (not kit kinds) publish their ordered action
   *  labels here; the generic fallback below reads them. */
  readonly glideActionLabels?: readonly unknown[];
  readonly data?: {
    readonly kind?: string;
    readonly label?: string;
    readonly action?: { readonly label?: string };
    readonly buttons?: ReadonlyArray<{ readonly label?: string }>;
    readonly glideActionLabels?: readonly unknown[];
    readonly actionFocus?: GlideCellActionFocus;
  };
}

const EMPTY_LABELS: readonly string[] = Object.freeze([]);
const ORIGINAL_ACTION_LABEL = Symbol('glideOriginalActionLabel');

function actionLabelOf(label: unknown, index: number, count: number): string {
  const text = typeof label === 'string' ? label.trim() : '';
  if (text.length > 0) return text;
  return count > 1 ? `Action ${index + 1}` : 'Action';
}

/**
 * True for a data-bearing cell carrying an action lane (kit action-field, app
 * multi-action fields, info/disclosure/formula/date/link lanes). Those are NOT
 * action-only cells and never join the keyboard action model or focus wash.
 */
function isDataBearingActionCarrier(data: {
  readonly kind?: string;
  readonly value?: unknown;
  readonly displayValue?: unknown;
  readonly state?: unknown;
  readonly actions?: unknown;
}): boolean {
  if (data.kind === 'kit-action-field') return true;
  return data.value !== undefined
    || data.displayValue !== undefined
    || data.state !== undefined
    || data.actions !== undefined;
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
export function glideCellActionLabels(cell: unknown): readonly string[] {
  const c = cell as GlideActionCellShape | null | undefined;
  if (!c || typeof c !== 'object' || c.selectable === false) return EMPTY_LABELS;
  // Action keyboard focus / per-action rings belong ONLY to action-only
  // painted cells (glideRole 'action'). Data-bearing cells with a painted
  // action lane (kit action fields, multi-action editable fields, formula/
  // link/info rows) keep ordinary grid selection + their existing activation.
  if (c.glideRole !== 'action') return EMPTY_LABELS;
  const data = c.data;
  if (!data || typeof data !== 'object') return EMPTY_LABELS;
  if (isDataBearingActionCarrier(data)) return EMPTY_LABELS;
  if (data.kind === 'kit-glyph-group') {
    const buttons = Array.isArray(data.buttons) ? data.buttons : [];
    if (buttons.length === 0) return EMPTY_LABELS;
    return buttons.map((button, index) => actionLabelOf(button?.label, index, buttons.length));
  }
  if (data.kind === 'kit-glyph') return [actionLabelOf(data.label, 0, 1)];
  // Generic fallback for app custom action-only controls: the cell publishes
  // its ordered action labels (top-level or in data).
  const explicit = Array.isArray(c.glideActionLabels)
    ? c.glideActionLabels
    : Array.isArray(data.glideActionLabels)
      ? data.glideActionLabels
      : null;
  if (!explicit || explicit.length === 0) return EMPTY_LABELS;
  return explicit.map((label, index) => actionLabelOf(label, index, explicit.length));
}

export interface GlideActionKeyInput {
  key: string;
  activeIndex: number;
  actionCount: number;
  metaKey?: boolean;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
}

export type GlideActionKeyEffect =
  | { kind: 'none'; consume: false }
  | { kind: 'reset'; consume: false; index: 0 }
  | { kind: 'move'; consume: true; index: number }
  | { kind: 'activate'; consume: true; index: number }
  | { kind: 'escape'; consume: true; index: 0 };

function clampActionIndex(index: number, count: number): number {
  if (!Number.isFinite(index) || count <= 0) return 0;
  return Math.min(count - 1, Math.max(0, Math.floor(index)));
}

/**
 * Pure key decision for a multi-action cell. `move` / `activate` / `escape`
 * are consumed by the action model; `reset` (vertical navigation) is NOT
 * consumed — the host lets Glide move the selection while clearing the active
 * index; `none` means ordinary grid behavior (including single-action cells,
 * Tab, and Left/Right at the first/last action boundary).
 */
export function resolveGlideActionKey(input: GlideActionKeyInput): GlideActionKeyEffect {
  const count = Number.isFinite(input.actionCount) ? Math.max(0, Math.floor(input.actionCount)) : 0;
  if (count < 2) return { kind: 'none', consume: false };
  const active = clampActionIndex(input.activeIndex, count);
  const meta = !!(input.metaKey || input.ctrlKey || input.altKey);
  const modified = meta || !!input.shiftKey;

  if (input.key === 'ArrowUp' || input.key === 'ArrowDown') {
    return { kind: 'reset', consume: false, index: 0 };
  }
  if (input.key === 'ArrowLeft') {
    if (modified) return { kind: 'none', consume: false };
    return active > 0
      ? { kind: 'move', consume: true, index: active - 1 }
      : { kind: 'none', consume: false };
  }
  if (input.key === 'ArrowRight') {
    if (modified) return { kind: 'none', consume: false };
    return active < count - 1
      ? { kind: 'move', consume: true, index: active + 1 }
      : { kind: 'none', consume: false };
  }
  if (input.key === 'Enter') {
    if (meta) return { kind: 'none', consume: false };
    return { kind: 'activate', consume: true, index: active };
  }
  if (input.key === ' ' || input.key === 'Spacebar') {
    if (modified) return { kind: 'none', consume: false };
    return { kind: 'activate', consume: true, index: active };
  }
  if (input.key === 'Escape' || input.key === 'Esc') {
    if (modified) return { kind: 'none', consume: false };
    return active > 0
      ? { kind: 'escape', consume: true, index: 0 }
      : { kind: 'none', consume: false };
  }
  return { kind: 'none', consume: false };
}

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
export function withGlideActionFocus<T>(cell: T, focus: GlideCellActionFocus | null): T {
  if (!cell || typeof cell !== 'object') return cell;
  const labels = glideCellActionLabels(cell);
  if (labels.length === 0) return cell;
  const source = cell as {
    glideActionLabel?: string;
    data?: Record<string, unknown> & { kind?: string };
  } & { [ORIGINAL_ACTION_LABEL]?: string };
  const data: Record<string, unknown> & { kind?: string } = { ...(source.data ?? {}) };
  const kind = data.kind;
  const wasStamped = data.actionFocus !== undefined;
  // Keep the app cell's base ARIA description (e.g. state + actions) so a
  // clear restores it; kit cells only describe actions while focused.
  const originalLabel = source[ORIGINAL_ACTION_LABEL] ?? (wasStamped ? undefined : source.glideActionLabel);
  const next = { ...(cell as object), data } as {
    glideActionLabel?: string;
    data: Record<string, unknown>;
  } & { [ORIGINAL_ACTION_LABEL]?: string };

  if (focus) {
    const active = clampActionIndex(focus.activeIndex, labels.length);
    data.actionFocus = { activeIndex: active, focused: !!focus.focused };
    const label = labels[active];
    next.glideActionLabel = labels.length > 1 ? `${label} (${active + 1} of ${labels.length})` : label;
    if (originalLabel !== undefined && kind !== 'kit-action-field') {
      Object.defineProperty(next, ORIGINAL_ACTION_LABEL, { value: originalLabel, enumerable: false, configurable: true });
    }
  } else {
    delete data.actionFocus;
    if (kind === 'kit-action-field') {
      // The action-field factory already carries its single action label.
    } else if (originalLabel !== undefined) {
      next.glideActionLabel = originalLabel;
    } else {
      delete next.glideActionLabel;
    }
  }
  return next as unknown as T;
}
