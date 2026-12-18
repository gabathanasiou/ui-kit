/**
 * Semantic Glide cell roles + per-grid hover policy.
 *
 * ONE source of truth shared by the kit's `GlideSheet`, the painted control
 * cells and Lemon's grid adapters. A role is derived from the SAME rules the
 * edit/write paths use (`editableKeys` + grid read-only + the cell's own
 * `readonly`/`allowOverlay` flags), plus an optional explicit role carried by
 * factories (`textCell({ role })`, `kitGlyphCell`, …). Structural and action
 * cells never accept writes or fills; focus/range/fill paint in the vendored
 * fork reads the `glideRole` field stamped by `withGlideCellRole`.
 */

/** Semantic role of one painted cell. */
export type GlideCellRole = 'editable' | 'calculated' | 'read-only' | 'structural' | 'action';

export const GLIDE_CELL_ROLES: readonly GlideCellRole[] = [
  'editable',
  'calculated',
  'read-only',
  'structural',
  'action',
];

/** Per-grid hover policy. `none` removes decorative hover paint only — focus,
 *  click/activation, tooltips and touch all keep working. */
export const GLIDE_HOVER_MODES = ['none', 'cell', 'row'] as const;
export type GlideHoverMode = (typeof GLIDE_HOVER_MODES)[number];

/** The explicit default every surface uses when `hoverMode` is omitted.
 *  Roadmap 416: cell hover is the default; `row` and `none` are opt-ins. */
export const DEFAULT_GLIDE_HOVER_MODE: GlideHoverMode = 'cell';

/** Accept only a known hover policy; anything else falls back to the default. */
export function normalizeGlideHoverMode(mode: GlideHoverMode | undefined | null): GlideHoverMode {
  return mode === 'none' || mode === 'cell' || mode === 'row' ? mode : DEFAULT_GLIDE_HOVER_MODE;
}

/** True when hover should paint a decoration under this policy. */
export function glideHoverIsActive(mode: GlideHoverMode | undefined | null): boolean {
  return normalizeGlideHoverMode(mode) !== 'none';
}

/** True when `col/row` is the hovered target under the grid's policy.
 *  `hovered` is the cell currently under the pointer in data coordinates. */
export function isGlideCellHovered(
  mode: GlideHoverMode | undefined | null,
  hovered: readonly [number, number] | null | undefined,
  col: number,
  row: number,
): boolean {
  if (!hovered) return false;
  const policy = normalizeGlideHoverMode(mode);
  if (policy === 'none') return false;
  if (policy === 'cell') return hovered[0] === col && hovered[1] === row;
  return hovered[1] === row;
}

/** Load-bearing shape the role resolver reads from a cell. */
export interface GlideRoleCarrier {
  glideRole?: GlideCellRole;
  readonly?: boolean;
  allowOverlay?: boolean;
  /** Roadmap 463: `false` makes the cell inert (display only, never an active
   *  stop). Independent of role/renderer; default true. */
  selectable?: boolean;
}

/** Roadmap 463: a cell is selectable unless it opts out with `selectable:false`. */
export function isGlideCellSelectable(cell: { selectable?: boolean } | null | undefined): boolean {
  return cell?.selectable !== false;
}

/** Stamp the opt-in inert contract (`selectable:false`) on a cell object. */
export function withGlideCellSelectable<T extends object>(cell: T, selectable: boolean): T & { selectable?: boolean } {
  return { ...cell, selectable } as T & { selectable?: boolean };
}

export interface GlideCellRoleContext {
  /** The column is in the host's writable set (the `editableKeys` rule). */
  columnEditable: boolean;
  /** The viewer/version is locked — every editable cell becomes read-only. */
  gridReadOnly?: boolean;
}

/**
 * Derive the semantic role. Explicit non-editable roles ALWAYS win before any
 * writable check (a formula/override/read-only cell in an editable column
 * must stay read-only even when the column/grid is writable, and explicit
 * structural/action/calculated cells keep their role in a locked view too).
 * Only an explicit `editable` or an unstamped cell defers to the shared
 * column + grid-readonly + cell-readonly rules. Glide's editability rule is
 * `columnEditable` + not `readonly`; the cell's overlay flag is independent
 * (boolean checkboxes, type-to-edit, glyphs).
 */
export function resolveGlideCellRole(cell: GlideRoleCarrier | null | undefined, ctx: GlideCellRoleContext): GlideCellRole {
  const explicit = cell?.glideRole;
  if (explicit === 'structural' || explicit === 'action' || explicit === 'calculated' || explicit === 'read-only') {
    return explicit;
  }
  const writable = !ctx.gridReadOnly
    && ctx.columnEditable
    && cell?.readonly !== true;
  return writable ? 'editable' : 'read-only';
}

/** True when the cell accepts a direct edit/paste/fill under the shared rules. */
export function isGlideCellEditable(cell: GlideRoleCarrier | null | undefined, ctx: GlideCellRoleContext): boolean {
  return resolveGlideCellRole(cell, ctx) === 'editable';
}

export function glideRoleAcceptsWrites(role: GlideCellRole): boolean {
  return role === 'editable';
}

/** Action controls do not get a persistent data-selection rectangle. */
export function glideRoleShowsDataFocus(role: GlideCellRole): boolean {
  return role !== 'action';
}

/** Only editable cells expose a fill handle. */
export function glideRoleAllowsFill(role: GlideCellRole): boolean {
  return role === 'editable';
}

/** Human-readable role for accessible descriptions (hidden ARIA mirror). */
export function glideRoleDescription(role: GlideCellRole | undefined | null): string | undefined {
  switch (role) {
    case 'calculated': return 'Calculated value';
    case 'read-only': return 'Read-only';
    case 'structural': return 'Heading';
    case 'action': return 'Action';
    default: return undefined;
  }
}

/** Stamp the semantic role on a cell (the fork paints from this field). */
export function withGlideCellRole<T extends object>(cell: T, role: GlideCellRole): T & { glideRole: GlideCellRole } {
  return { ...cell, glideRole: role } as T & { glideRole: GlideCellRole };
}

/** Return the stamped role of a cell, if any. */
export function glideCellRoleOf(cell: unknown): GlideCellRole | undefined {
  const role = (cell as { glideRole?: unknown } | null | undefined)?.glideRole;
  return role === 'editable' || role === 'calculated' || role === 'read-only' || role === 'structural' || role === 'action'
    ? role
    : undefined;
}

/** Pass the grid's hover policy through the canvas theme (read by the fork to
 *  suppress renderer/header hover when `none`). */
export function withGlideHoverMode<T extends object>(theme: T, hoverMode: GlideHoverMode | undefined | null): T & { glideHoverMode: GlideHoverMode } {
  return { ...theme, glideHoverMode: normalizeGlideHoverMode(hoverMode) };
}
