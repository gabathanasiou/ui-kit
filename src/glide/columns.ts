/**
 * Shared Glide column settings model (roadmap 402) — pure, DOM-free.
 *
 * ONE model for every Glide surface (full-height shells and embedded inline
 * grids): available field specs, the resolved personal layout, built-in All,
 * named personal presets and local-store serialization. The kit's
 * `GlideViewMenu` renders this model; the host stores it per user / project /
 * grid (category folded into `gridKey`) outside project data, undo and sync.
 *
 * Keys are STABLE field keys, never display positions. Rules:
 * - `all` is the built-in layout: every available field, live — a newly added
 *   available field appears automatically. It is the default when every spec
 *   is visible by default (Glide Breakdown defaults to All).
 * - `custom` snapshots explicit order / visible / frozen keys. A field added
 *   after the snapshot is known to the manager (listed, hidden) but stays
 *   hidden until the user reveals it or picks All. Unknown saved keys (renamed
 *   or removed fields) are ignored and dropped on the next write.
 * - `locked` fields (structural lanes such as Budget's disclosure column) are
 *   always visible and pinned to the leading edge; they cannot be hidden or
 *   reordered. `identity` fields can be frozen; frozen keys always form the
 *   leading visible prefix after locked fields, so reordering never crosses
 *   the frozen boundary.
 * - Visibility can never remove the last visible field, and a corrupted layout
 *   that resolves to zero visible fields falls back to the default layout.
 */

export interface GlideColumnSpec {
  /** Stable field key used by data access, edits, copy/paste and presence. */
  key: string;
  /** Human label (renamed freely; the key is the identity). */
  label: string;
  /** Group heading in the searchable manager checklist. */
  group?: string;
  /** Identity field that may be frozen to the leading edge. */
  identity?: boolean;
  /** Structural field: always visible, pinned leading, never reordered. */
  locked?: boolean;
  /** Default rendered width (unscaled px) — a hint for reset/display only. */
  defaultWidth?: number;
  /** Optional essential/priority hint (lower = more essential; reserved for
   *  parked Essential views such as roadmap 413). */
  priority?: number;
  /** Default visibility when not in All (defaults to true). */
  defaultVisible?: boolean;
  /** Optional searchable description. */
  description?: string;
}

export type GlideColumnLayoutMode = 'all' | 'custom';

export interface GlideColumnLayout {
  mode: GlideColumnLayoutMode;
  /** Full order of available keys (custom mode; `all` resolves spec order). */
  order: string[];
  /** Visible keys in custom mode; `null` in All mode. */
  visible: string[] | null;
  /** Frozen identity keys (a leading prefix of the visible keys). */
  frozen: string[];
  /** Preset width snapshot (unscaled px, key → width). Never project data. */
  widths?: Record<string, number>;
}

export interface GlideColumnPreset {
  id: string;
  name: string;
  layout: GlideColumnLayout;
  /** The built-in All view — synthesized, never stored or renamed/deleted. */
  builtin?: boolean;
}

export interface GlideColumnStore {
  version: 1;
  /** Current personal layout; `null` = the grid's default layout. */
  layout: GlideColumnLayout | null;
  /** Informational: which preset was last applied. */
  activePresetId: string | null;
  /** Named personal presets (built-in All excluded). */
  presets: GlideColumnPreset[];
}

export interface ResolvedGlideColumn {
  spec: GlideColumnSpec;
  visible: boolean;
  frozen: boolean;
  orderIndex: number;
}

export interface ResolvedGlideColumns {
  /** Available fields (deduped, permission/category-filtered by the host). */
  specs: GlideColumnSpec[];
  /** Every available field in effective order (visible + hidden). */
  ordered: ResolvedGlideColumn[];
  /** Visible fields in render order (locked, then frozen, then the rest). */
  visible: ResolvedGlideColumn[];
  visibleKeys: string[];
  hidden: ResolvedGlideColumn[];
  hiddenKeys: string[];
  hiddenCount: number;
  /** Locked fields (always visible, fixed leading). */
  lockedKeys: string[];
  /** Frozen identity fields, in order. */
  frozenKeys: string[];
  /** Locked + frozen leading prefix keys. */
  pinnedKeys: string[];
  pinnedCount: number;
  /** Normalized effective layout (available keys only). */
  layout: GlideColumnLayout;
}

export const ALL_COLUMNS_PRESET_ID = 'all';
export const ALL_COLUMNS_PRESET_NAME = 'All columns';
export const GLIDE_COLUMN_STORE_VERSION = 1 as const;
export const GLIDE_COLUMN_STORE_PREFIX = 'glide-column-view:v1';

/** The public shape the shared View menu / manager dialog renders and drives.
 *  The kit ships the interface; the host (Lemon's hook) implements it. */
export interface GlideColumnViewState {
  specs: readonly GlideColumnSpec[];
  resolved: ResolvedGlideColumns;
  /** Personal presets (built-in All is appended by the UI). */
  presets: readonly GlideColumnPreset[];
  activePresetId: string | null;
  canResetWidths: boolean;
}

export interface GlideColumnViewActions {
  toggleColumn(key: string, visible?: boolean): void;
  revealColumns(keys: readonly string[]): void;
  showAll(): void;
  moveColumn(key: string, direction: -1 | 1): void;
  /** Optional (RM-433): move a column directly onto another column's slot in
   *  ONE commit (drag/drop). Same-zone only; locked/pinned rows and cross-zone
   *  targets are ignored. Hosts without it stay compatible — the manager
   *  falls back to adjacent `moveColumn` steps. */
  reorderColumn?(key: string, overKey: string): void;
  setFrozen(key: string, frozen: boolean): void;
  resetOrder(): void;
  resetWidths(): void;
  savePreset(name: string): void;
  renamePreset(id: string, name: string): void;
  deletePreset(id: string): void;
  applyPreset(id: string): void;
}

export type GlideColumnViewModel = GlideColumnViewState & GlideColumnViewActions;

/** Dedupe specs by stable key (first wins); drop blank keys. */
export function normalizeGlideColumnSpecs(specs: readonly GlideColumnSpec[]): GlideColumnSpec[] {
  const seen = new Set<string>();
  const out: GlideColumnSpec[] = [];
  for (const raw of specs) {
    if (!raw || typeof raw.key !== 'string') continue;
    const key = raw.key.trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push({
      ...raw,
      key,
      label: raw.label && raw.label.trim() ? raw.label : key,
    });
  }
  return out;
}

export function sanitizeWidths(raw: unknown): Record<string, number> | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const out: Record<string, number> = {};
  let any = false;
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!key || typeof value !== 'number' || !Number.isFinite(value)) continue;
    const rounded = Math.max(40, Math.round(value));
    out[key] = rounded;
    any = true;
  }
  return any ? out : undefined;
}

export function copyLayout(layout: GlideColumnLayout): GlideColumnLayout {
  return {
    mode: layout.mode,
    order: [...layout.order],
    visible: layout.visible ? [...layout.visible] : null,
    frozen: [...layout.frozen],
    ...(layout.widths ? { widths: { ...layout.widths } } : {}),
  };
}

/** The grid's default personal layout: All when every field is visible by
 *  default; otherwise a custom layout honouring `defaultVisible`. */
export function defaultGlideColumnLayout(specs: readonly GlideColumnSpec[]): GlideColumnLayout {
  const avail = normalizeGlideColumnSpecs(specs);
  const anyDefaultHidden = avail.some(s => s.defaultVisible === false && !s.locked);
  if (!anyDefaultHidden) {
    return { mode: 'all', order: [], visible: null, frozen: [] };
  }
  const visible = avail.filter(s => s.locked || s.defaultVisible !== false).map(s => s.key);
  if (visible.length === 0) return { mode: 'all', order: [], visible: null, frozen: [] };
  return { mode: 'custom', order: avail.map(s => s.key), visible, frozen: [] };
}

export interface ResolveGlideColumnsOptions {
  /** Override the default layout (when `layout` is null/undefined). */
  defaultLayout?: GlideColumnLayout | null;
}

/**
 * Resolve a saved layout against the currently AVAILABLE field specs. Pure —
 * unknown keys are ignored; new fields appear in All and stay hidden (listed
 * at the end) in a saved custom layout; locked fields stay visible/leading.
 */
export function resolveGlideColumns(
  specs: readonly GlideColumnSpec[],
  layout?: GlideColumnLayout | null,
  options?: ResolveGlideColumnsOptions,
): ResolvedGlideColumns {
  const avail = normalizeGlideColumnSpecs(specs);
  const byKey = new Map(avail.map(s => [s.key, s]));
  const availKeys = avail.map(s => s.key);
  const availSet = new Set(availKeys);
  const lockedKeys = avail.filter(s => s.locked).map(s => s.key);
  const lockedSet = new Set(lockedKeys);
  const identitySet = new Set(avail.filter(s => s.identity && !s.locked).map(s => s.key));
  const requested = layout ?? options?.defaultLayout ?? defaultGlideColumnLayout(avail);

  const makeLayout = (mode: 'all', order: string[], visible: string[] | null, frozen: string[], widths?: Record<string, number>): ResolvedGlideColumns => {
    // All: every available field visible, spec order (locked first).
    const rest = availKeys.filter(k => !lockedSet.has(k));
    const frozenOrdered = rest.filter(k => frozen.includes(k) && identitySet.has(k));
    const others = rest.filter(k => !frozenOrdered.includes(k));
    const finalOrder = [...lockedKeys, ...frozenOrdered, ...others];
    const visibleKeys = [...finalOrder];
    return buildResolved(
      avail, byKey, lockedKeys, identitySet, visibleKeys, finalOrder, frozenOrdered,
      { mode, order: [], visible: null, frozen: frozenOrdered, ...(widths ? { widths } : {}) },
    );
  };

  if (!requested || requested.mode !== 'custom') {
    const frozen = Array.isArray(requested?.frozen) ? requested!.frozen.filter(k => typeof k === 'string') : [];
    const widths = sanitizeWidths(requested?.widths);
    return makeLayout('all', [], null, frozen, widths);
  }

  const storedOrder = Array.isArray(requested.order)
    ? requested.order.filter((k): k is string => typeof k === 'string')
    : [];
  const storedVisibleRaw = Array.isArray(requested.visible)
    ? requested.visible.filter((k): k is string => typeof k === 'string')
    : [];
  const storedFrozen = Array.isArray(requested.frozen)
    ? requested.frozen.filter((k): k is string => typeof k === 'string')
    : [];
  const widths = sanitizeWidths(requested.widths);

  // Full order: saved order restricted to available keys, then any missing
  // available keys appended in spec order (new fields / previously hidden).
  const known = new Set<string>([...storedOrder, ...storedVisibleRaw]);
  const order: string[] = [];
  const seen = new Set<string>();
  for (const key of storedOrder) {
    if (availSet.has(key) && !seen.has(key)) { order.push(key); seen.add(key); }
  }
  for (const key of storedVisibleRaw) {
    if (availSet.has(key) && !seen.has(key)) { order.push(key); seen.add(key); }
  }
  for (const key of availKeys) {
    if (!seen.has(key)) {
      order.push(key);
      seen.add(key);
      // A field the saved layout never mentioned is NEW: hidden until revealed.
      // (An available field known only through `order`/`visible` keeps its state.)
      if (!known.has(key)) known.add(key);
    }
  }

  const visibleSet = new Set<string>();
  for (const key of storedVisibleRaw) if (availSet.has(key)) visibleSet.add(key);
  for (const key of lockedKeys) visibleSet.add(key);

  // Never resolve to a blank grid: a layout with zero visible fields falls back
  // to the default layout (all fields when every spec defaults visible).
  if (visibleSet.size === 0) {
    return resolveGlideColumns(avail, defaultGlideColumnLayout(avail));
  }

  const frozenSet = new Set<string>();
  for (const key of storedFrozen) {
    if (identitySet.has(key) && visibleSet.has(key)) frozenSet.add(key);
  }

  const fullOrder = enforcePinnedPrefix(order, lockedKeys, visibleSet, frozenSet, identitySet);
  const visibleKeys = fullOrder.filter(k => visibleSet.has(k));
  const frozenKeys = fullOrder.filter(k => frozenSet.has(k) && visibleSet.has(k) && !lockedSet.has(k));

  const normalizedOrder = fullOrder;
  return buildResolved(
    avail, byKey, lockedKeys, identitySet, visibleKeys, normalizedOrder, frozenKeys,
    {
      mode: 'custom',
      order: normalizedOrder,
      visible: visibleKeys,
      frozen: frozenKeys,
      ...(widths ? { widths } : {}),
    },
  );
}

function enforcePinnedPrefix(
  order: string[],
  lockedKeys: string[],
  visibleSet: Set<string>,
  frozenSet: Set<string>,
  identitySet: Set<string>,
): string[] {
  const lockedPresent = lockedKeys.filter(k => visibleSet.has(k));
  const lockedSet = new Set(lockedPresent);
  const frozenPinned = order.filter(k => frozenSet.has(k) && identitySet.has(k) && visibleSet.has(k) && !lockedSet.has(k));
  // Include any visible identity field listed in frozenSet that is not yet in
  // order (defensive; order normally contains every available key).
  const frozenPinnedSet = new Set(frozenPinned);
  for (const key of frozenSet) {
    if (identitySet.has(key) && visibleSet.has(key) && !lockedSet.has(key) && !frozenPinnedSet.has(key)) {
      frozenPinned.push(key);
      frozenPinnedSet.add(key);
    }
  }
  const pinnedSet = new Set([...lockedPresent, ...frozenPinned]);
  const rest = order.filter(k => !pinnedSet.has(k));
  return [...lockedPresent, ...frozenPinned, ...rest];
}

function buildResolved(
  specs: GlideColumnSpec[],
  byKey: Map<string, GlideColumnSpec>,
  lockedKeys: string[],
  identitySet: Set<string>,
  visibleKeys: string[],
  order: string[],
  frozenKeys: string[],
  layout: GlideColumnLayout,
): ResolvedGlideColumns {
  const visibleSet = new Set(visibleKeys);
  const frozenSet = new Set(frozenKeys);
  const lockedSet = new Set(lockedKeys);
  const ordered: ResolvedGlideColumn[] = order
    .map((key, index) => {
      const spec = byKey.get(key);
      if (!spec) return null;
      return {
        spec,
        visible: visibleSet.has(key),
        frozen: frozenSet.has(key) && !lockedSet.has(key),
        orderIndex: index,
      };
    })
    .filter((item): item is ResolvedGlideColumn => item != null);
  const visible = ordered.filter(item => item.visible);
  const hidden = ordered.filter(item => !item.visible);
  const lockedPresent = lockedKeys.filter(k => visibleSet.has(k));
  const frozenKeysPresent = frozenKeys.filter(k => visibleSet.has(k));
  const pinnedKeys = [...lockedPresent, ...frozenKeysPresent];
  return {
    specs,
    ordered,
    visible,
    visibleKeys: visible.map(item => item.spec.key),
    hidden,
    hiddenKeys: hidden.map(item => item.spec.key),
    hiddenCount: hidden.length,
    lockedKeys: lockedPresent,
    frozenKeys: frozenKeysPresent,
    pinnedKeys,
    pinnedCount: pinnedKeys.length,
    layout,
  };
}

/** Snapshot the resolved layout as an explicit custom layout (for presets). */
export function snapshotGlideColumnLayout(
  resolved: ResolvedGlideColumns,
  widths?: Record<string, number> | null,
): GlideColumnLayout {
  const cleanWidths = sanitizeWidths(widths);
  return {
    mode: 'custom',
    order: resolved.layout.mode === 'custom' && resolved.layout.order.length > 0
      ? [...resolved.layout.order]
      : resolved.ordered.map(item => item.spec.key),
    visible: [...resolved.visibleKeys],
    frozen: [...resolved.frozenKeys],
    ...(cleanWidths ? { widths: cleanWidths } : {}),
  };
}

function customLayoutFromParts(
  specs: readonly GlideColumnSpec[],
  order: string[],
  visible: string[],
  frozen: string[],
  widths?: Record<string, number>,
): GlideColumnLayout {
  return resolveGlideColumns(specs, {
    mode: 'custom',
    order,
    visible,
    frozen,
    ...(widths ? { widths } : {}),
  }).layout;
}

function currentFullOrder(resolved: ResolvedGlideColumns): string[] {
  return resolved.layout.mode === 'custom' && resolved.layout.order.length > 0
    ? [...resolved.layout.order]
    : resolved.ordered.map(item => item.spec.key);
}

/** Toggle/show one column. Locked fields stay visible; the last visible field
 *  cannot be hidden. Returns the previous layout object when nothing changed. */
export function toggleGlideColumn(
  layout: GlideColumnLayout | null | undefined,
  specs: readonly GlideColumnSpec[],
  key: string,
  visible?: boolean,
): GlideColumnLayout {
  const resolved = resolveGlideColumns(specs, layout);
  const item = resolved.ordered.find(i => i.spec.key === key);
  if (!item) return resolved.layout;
  if (item.spec.locked && visible !== true) return layout ?? resolved.layout;
  const nextVisible = visible ?? !item.visible;
  if (nextVisible === item.visible) return layout ?? resolved.layout;
  if (!nextVisible && resolved.visibleKeys.length <= 1) return layout ?? resolved.layout;
  const visibleSet = new Set(resolved.visibleKeys);
  if (nextVisible) visibleSet.add(key);
  else visibleSet.delete(key);
  const order = currentFullOrder(resolved);
  const nextVisibleKeys = order.filter(k => visibleSet.has(k));
  return customLayoutFromParts(specs, order, nextVisibleKeys, resolved.frozenKeys, layout?.widths);
}

/** Reveal several hidden columns at once (search hits / quick restore). */
export function revealGlideColumns(
  layout: GlideColumnLayout | null | undefined,
  specs: readonly GlideColumnSpec[],
  keys: readonly string[],
): GlideColumnLayout {
  const resolved = resolveGlideColumns(specs, layout);
  const keySet = new Set(keys);
  const visibleSet = new Set(resolved.visibleKeys);
  let changed = false;
  for (const item of resolved.ordered) {
    if (item.spec.locked) continue;
    if (!item.visible && keySet.has(item.spec.key)) {
      visibleSet.add(item.spec.key);
      changed = true;
    }
  }
  if (!changed) return layout ?? resolved.layout;
  const order = currentFullOrder(resolved);
  const nextVisibleKeys = order.filter(k => visibleSet.has(k));
  return customLayoutFromParts(specs, order, nextVisibleKeys, resolved.frozenKeys, layout?.widths);
}

/** Show all available columns (All layout) — froze pins are preserved when
 *  still valid identity fields. New fields automatically join All later. */
export function showAllGlideColumns(
  layout: GlideColumnLayout | null | undefined,
  specs: readonly GlideColumnSpec[],
): GlideColumnLayout {
  const resolved = resolveGlideColumns(specs, layout);
  return resolveGlideColumns(specs, {
    mode: 'all',
    order: [],
    visible: null,
    frozen: [...resolved.frozenKeys],
    ...(layout?.widths ? { widths: layout.widths } : {}),
  }).layout;
}

export type GlideColumnZone = 'locked' | 'frozen' | 'rest';

export interface GlideColumnZoneGroup {
  zone: GlideColumnZone;
  label: 'Always' | 'Frozen' | 'Columns';
  columns: ResolvedGlideColumn[];
}

/** Group EVERY available column (hidden ones included) into the manager's
 *  three zones: Always (locked, fixed leading), Frozen (frozen identity,
 *  leading visible) and Columns (rest — visible + hidden rows in full order).
 *  Order is stable within each zone, so hiding/showing a row keeps it in
 *  place in the merged Columns list. */
export function glideColumnZones(resolved: ResolvedGlideColumns): GlideColumnZoneGroup[] {
  const lockedKeys = new Set(resolved.lockedKeys);
  const frozenKeys = new Set(resolved.frozenKeys);
  const locked: ResolvedGlideColumn[] = [];
  const frozen: ResolvedGlideColumn[] = [];
  const rest: ResolvedGlideColumn[] = [];
  for (const item of resolved.ordered) {
    const k = item.spec.key;
    if (lockedKeys.has(k)) locked.push(item);
    else if (frozenKeys.has(k)) frozen.push(item);
    else rest.push(item);
  }
  const groups: GlideColumnZoneGroup[] = [];
  if (locked.length > 0) groups.push({ zone: 'locked', label: 'Always', columns: locked });
  if (frozen.length > 0) groups.push({ zone: 'frozen', label: 'Frozen', columns: frozen });
  if (rest.length > 0) groups.push({ zone: 'rest', label: 'Columns', columns: rest });
  return groups;
}

/** The zone a key belongs to (null for an unavailable key). */
export function glideColumnZoneOfKey(resolved: ResolvedGlideColumns, key: string): GlideColumnZone | null {
  const item = resolved.ordered.find(i => i.spec.key === key);
  if (!item) return null;
  if (resolved.lockedKeys.includes(key)) return 'locked';
  if (resolved.frozenKeys.includes(key)) return 'frozen';
  return 'rest';
}

/** All row keys in a key's reorder zone, in list order. The rest zone includes
 *  hidden rows (they are listed in the merged manager and reorder in place);
 *  the frozen zone is the visible frozen prefix; locked returns its keys. */
export function glideColumnZoneKeys(resolved: ResolvedGlideColumns, key: string): string[] {
  const zone = glideColumnZoneOfKey(resolved, key);
  if (!zone) return [];
  if (zone === 'locked') return [...resolved.lockedKeys];
  const lockedSet = new Set(resolved.lockedKeys);
  const frozenSet = new Set(resolved.frozenKeys);
  const fullOrder = currentFullOrder(resolved);
  if (zone === 'frozen') return fullOrder.filter(k => frozenSet.has(k));
  return fullOrder.filter(k => !lockedSet.has(k) && !frozenSet.has(k));
}

/** Zone index that dropping `key` onto `overKey` targets (same-zone rows
 *  only), or -1 when the pair is invalid/cross-zone. Used by the stepwise
 *  fallback to remember a FIXED numeric destination while `moveColumn` walks
 *  one adjacent step at a time (the target key's index shifts as rows cross). */
export function glideColumnReorderTargetIndex(
  resolved: ResolvedGlideColumns,
  key: string,
  overKey: string,
): number {
  if (!key || !overKey || key === overKey) return -1;
  const keyZone = glideColumnZoneOfKey(resolved, key);
  const overZone = glideColumnZoneOfKey(resolved, overKey);
  if (!keyZone || keyZone !== overZone || keyZone === 'locked') return -1;
  const zoneKeys = glideColumnZoneKeys(resolved, key);
  const from = zoneKeys.indexOf(key);
  const to = zoneKeys.indexOf(overKey);
  return from < 0 || to < 0 || from === to ? -1 : to;
}

/** Next adjacent `moveColumn` direction for a fixed target zone index: 0 when
 *  the column has arrived (or the target/zone is no longer valid). Always
 *  moves toward the destination index, so it can never oscillate. */
export function nextGlideColumnMove(
  resolved: ResolvedGlideColumns,
  key: string,
  targetIndex: number,
): -1 | 0 | 1 {
  const zoneKeys = glideColumnZoneKeys(resolved, key);
  const from = zoneKeys.indexOf(key);
  if (from < 0 || targetIndex < 0 || targetIndex >= zoneKeys.length) return 0;
  if (from === targetIndex) return 0;
  return targetIndex > from ? 1 : -1;
}

/** Move a column onto another column's position in ONE committed layout change
 *  (drag-and-drop / direct reorder, RM-433). Same zone only; locked/pinned
 *  columns and cross-zone targets are no-ops. The rest zone includes hidden
 *  rows (the merged manager lists them), so hidden rows reorder in place;
 *  saved widths are preserved. Returns the previous layout when nothing moves. */
export function reorderGlideColumn(
  layout: GlideColumnLayout | null | undefined,
  specs: readonly GlideColumnSpec[],
  key: string,
  overKey: string,
): GlideColumnLayout {
  const resolved = resolveGlideColumns(specs, layout);
  if (!key || !overKey || key === overKey) return layout ?? resolved.layout;
  const keyZone = glideColumnZoneOfKey(resolved, key);
  const overZone = glideColumnZoneOfKey(resolved, overKey);
  if (!keyZone || keyZone !== overZone || keyZone === 'locked') return layout ?? resolved.layout;
  const zoneKeys = glideColumnZoneKeys(resolved, key);
  const from = zoneKeys.indexOf(key);
  const to = zoneKeys.indexOf(overKey);
  if (from < 0 || to < 0 || from === to) return layout ?? resolved.layout;
  const nextZoneKeys = [...zoneKeys];
  nextZoneKeys.splice(from, 1);
  nextZoneKeys.splice(to, 0, key);
  const lockedSet = new Set(resolved.lockedKeys);
  const frozenSet = new Set(resolved.frozenKeys);
  let cursor = 0;
  const nextOrder = currentFullOrder(resolved).map(k => {
    const inZone = keyZone === 'frozen'
      ? frozenSet.has(k)
      : !lockedSet.has(k) && !frozenSet.has(k);
    return inZone ? nextZoneKeys[cursor++] : k;
  });
  const visibleSet = new Set(resolved.visibleKeys);
  const nextVisibleKeys = nextOrder.filter(k => visibleSet.has(k));
  return customLayoutFromParts(specs, nextOrder, nextVisibleKeys, resolved.frozenKeys, layout?.widths);
}

/** Move a column one step within its zone (frozen / unfrozen / rest,
 *  including hidden rest rows). Locked columns and zone boundaries are
 *  immovable. */
export function moveGlideColumn(
  layout: GlideColumnLayout | null | undefined,
  specs: readonly GlideColumnSpec[],
  key: string,
  direction: -1 | 1,
): GlideColumnLayout {
  const resolved = resolveGlideColumns(specs, layout);
  const item = resolved.ordered.find(i => i.spec.key === key);
  if (!item || item.spec.locked) return layout ?? resolved.layout;
  const zoneKeys = glideColumnZoneKeys(resolved, key);
  const index = zoneKeys.indexOf(key);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= zoneKeys.length) return layout ?? resolved.layout;
  return reorderGlideColumn(layout, specs, key, zoneKeys[target]);
}

/** Freeze/unfreeze an identity column (no-op for non-identity/locked/hidden). */
export function setGlideColumnFrozen(
  layout: GlideColumnLayout | null | undefined,
  specs: readonly GlideColumnSpec[],
  key: string,
  frozen: boolean,
): GlideColumnLayout {
  const resolved = resolveGlideColumns(specs, layout);
  const item = resolved.ordered.find(i => i.spec.key === key);
  if (!item || !item.spec.identity || item.spec.locked || !item.visible) return layout ?? resolved.layout;
  if (item.frozen === frozen) return layout ?? resolved.layout;
  const frozenSet = new Set(resolved.frozenKeys);
  if (frozen) frozenSet.add(key);
  else frozenSet.delete(key);
  const fullOrder = currentFullOrder(resolved);
  return customLayoutFromParts(specs, fullOrder, resolved.visibleKeys, [...frozenSet], layout?.widths);
}

/** Restore the default spec order while keeping the current visibility/freeze. */
export function resetGlideColumnOrder(
  layout: GlideColumnLayout | null | undefined,
  specs: readonly GlideColumnSpec[],
): GlideColumnLayout {
  const resolved = resolveGlideColumns(specs, layout);
  const specOrder = normalizeGlideColumnSpecs(specs).map(s => s.key);
  const visibleSet = new Set(resolved.visibleKeys);
  const done = specOrder.filter(k => visibleSet.has(k));
  return customLayoutFromParts(specs, specOrder, done, resolved.frozenKeys, layout?.widths);
}
