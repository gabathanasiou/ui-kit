/**
 * Shared Glide column presets, search/grouping and local-store serialization
 * (roadmap 402) — split from `columns.ts` to keep the pure model focused.
 * Imports only the core model; no React/DOM/Glide runtime.
 */
import {
  ALL_COLUMNS_PRESET_ID,
  ALL_COLUMNS_PRESET_NAME,
  GLIDE_COLUMN_STORE_PREFIX,
  GLIDE_COLUMN_STORE_VERSION,
  copyLayout,
  resolveGlideColumns,
  sanitizeWidths,
  showAllGlideColumns,
  type GlideColumnLayout,
  type GlideColumnPreset,
  type GlideColumnSpec,
  type GlideColumnStore,
  type ResolvedGlideColumns,
} from './columns';

/** Built-in All preset (always first in the preset list). */
export function builtInAllColumnsPreset(): GlideColumnPreset {
  return {
    id: ALL_COLUMNS_PRESET_ID,
    name: ALL_COLUMNS_PRESET_NAME,
    builtin: true,
    layout: { mode: 'all', order: [], visible: null, frozen: [] },
  };
}

/** Built-in All + personal presets, in display order. */
export function glideColumnPresetList(store: Pick<GlideColumnStore, 'presets'>): GlideColumnPreset[] {
  return [builtInAllColumnsPreset(), ...store.presets.map(p => ({ ...p, layout: copyLayout(p.layout) }))];
}

/** Built-in All + a bare presets array (the hook/UI shape). */
export function presetListFor(presets: readonly GlideColumnPreset[]): GlideColumnPreset[] {
  return glideColumnPresetList({ presets: [...presets] });
}

let presetSeq = 0;

function nextPresetId(store: GlideColumnStore): string {
  const existing = new Set(store.presets.map(p => p.id));
  let id: string;
  do {
    presetSeq += 1;
    id = `preset-${Date.now().toString(36)}-${presetSeq.toString(36)}`;
  } while (existing.has(id));
  return id;
}

/**
 * Validate a preset name for the dialog / store. Empty names, the reserved
 * built-in "All columns" name and (unless updating an existing preset)
 * case-insensitive duplicates are rejected with a human-readable message.
 * Returns null when the name is usable.
 */
export function glidePresetNameError(
  name: string,
  presets: readonly GlideColumnPreset[],
  options: { excludeId?: string | null; allowExistingUpdate?: boolean } = {},
): string | null {
  const trimmed = name.trim();
  if (!trimmed) return 'Enter a preset name.';
  const lower = trimmed.toLowerCase();
  if (lower === ALL_COLUMNS_PRESET_NAME.toLowerCase()) {
    return `“${ALL_COLUMNS_PRESET_NAME}” is reserved for the built-in view.`;
  }
  if (!options.allowExistingUpdate) {
    const duplicate = presets.find(p =>
      p.id !== options.excludeId && p.name.trim().toLowerCase() === lower);
    if (duplicate) return `A preset named “${duplicate.name}” already exists.`;
  }
  return null;
}

/** Save a named personal preset. A duplicate name (case-insensitive) updates
 *  that preset in place rather than creating an indistinguishable copy. The
 *  built-in "All columns" name is reserved (returns `preset: null`). */
export function saveGlideColumnPreset(
  store: GlideColumnStore,
  name: string,
  layout: GlideColumnLayout,
  id?: string,
): { store: GlideColumnStore; preset: GlideColumnPreset | null } {
  const trimmed = name.trim();
  if (!trimmed || trimmed.toLowerCase() === ALL_COLUMNS_PRESET_NAME.toLowerCase()) {
    return { store, preset: null };
  }
  const lower = trimmed.toLowerCase();
  const existing = store.presets.find(p => p.name.trim().toLowerCase() === lower);
  const presetId = existing?.id ?? (id && id !== ALL_COLUMNS_PRESET_ID && !store.presets.some(p => p.id === id) ? id : nextPresetId(store));
  const preset: GlideColumnPreset = {
    id: presetId,
    name: trimmed,
    layout: copyLayout(layout),
  };
  const presets = existing
    ? store.presets.map(p => (p.id === existing.id ? preset : p))
    : [...store.presets, preset];
  return { store: { ...store, presets }, preset };
}

export function renameGlideColumnPreset(store: GlideColumnStore, id: string, name: string): GlideColumnStore {
  const trimmed = name.trim();
  if (!trimmed || id === ALL_COLUMNS_PRESET_ID) return store;
  if (trimmed.toLowerCase() === ALL_COLUMNS_PRESET_NAME.toLowerCase()) return store;
  const target = store.presets.find(p => p.id === id);
  if (!target) return store;
  const lower = trimmed.toLowerCase();
  if (store.presets.some(p => p.id !== id && p.name.trim().toLowerCase() === lower)) return store;
  if (target.name === trimmed) return store;
  return { ...store, presets: store.presets.map(p => (p.id === id ? { ...p, name: trimmed } : p)) };
}

export function deleteGlideColumnPreset(store: GlideColumnStore, id: string): GlideColumnStore {
  if (id === ALL_COLUMNS_PRESET_ID) return store;
  if (!store.presets.some(p => p.id === id)) return store;
  return {
    ...store,
    presets: store.presets.filter(p => p.id !== id),
    activePresetId: store.activePresetId === id ? null : store.activePresetId,
  };
}

/** Apply a preset (built-in All or a personal preset) against current specs. */
export function applyGlideColumnPreset(
  store: GlideColumnStore,
  id: string,
  specs: readonly GlideColumnSpec[],
): GlideColumnStore {
  if (id === ALL_COLUMNS_PRESET_ID) {
    const layout = showAllGlideColumns(store.layout, specs);
    return { ...store, layout: stripWidths(layout), activePresetId: ALL_COLUMNS_PRESET_ID };
  }
  const preset = store.presets.find(p => p.id === id);
  if (!preset) return store;
  const normalized = resolveGlideColumns(specs, preset.layout).layout;
  return { ...store, layout: stripWidths(normalized), activePresetId: id };
}

function stripWidths(layout: GlideColumnLayout): GlideColumnLayout {
  const { widths: _widths, ...rest } = layout;
  return rest;
}

/** Width snapshot stored on a preset, if any. */
export function glidePresetWidths(preset: GlideColumnPreset | null | undefined): Record<string, number> | undefined {
  if (!preset || preset.builtin) return undefined;
  const widths = sanitizeWidths(preset.layout.widths);
  return widths ? { ...widths } : undefined;
}

function widthsEqual(
  a: Record<string, number> | undefined,
  b: Record<string, number> | undefined,
): boolean {
  if (!a && !b) return true;
  if (!a || !b) return false;
  const ak = Object.keys(a);
  const bk = Object.keys(b);
  if (ak.length !== bk.length) return false;
  for (const key of ak) if (a[key] !== b[key]) return false;
  return true;
}

function normalizedLayoutShape(layout: GlideColumnLayout): string {
  return JSON.stringify({
    mode: layout.mode,
    order: layout.mode === 'all' ? [] : layout.order,
    visible: layout.mode === 'all' ? null : layout.visible,
    frozen: layout.frozen,
  });
}

/**
 * Derive the ACTIVE preset from the live layout + current width map instead of
 * trusting a stale pointer: built-in All is active whenever the resolved layout
 * is All; a personal preset is active only when its normalized layout AND its
 * captured widths still match the grid's current state. Any divergence
 * (column toggle/reorder/freeze or a host width resize) yields null.
 */
export function activeGlideColumnPresetId(
  resolved: Pick<ResolvedGlideColumns, 'layout'>,
  presets: readonly GlideColumnPreset[],
  specs: readonly GlideColumnSpec[],
  widths?: Record<string, number> | null,
): string | null {
  const current = resolved.layout;
  if (current.mode === 'all') return ALL_COLUMNS_PRESET_ID;
  const currentKey = normalizedLayoutShape(current);
  const currentWidths = sanitizeWidths(widths);
  for (const preset of presets) {
    if (preset.builtin || preset.id === ALL_COLUMNS_PRESET_ID) continue;
    const presetLayout = resolveGlideColumns(specs, preset.layout).layout;
    if (presetLayout.mode !== 'custom') continue;
    if (normalizedLayoutShape(presetLayout) !== currentKey) continue;
    if (!widthsEqual(glidePresetWidths(preset), currentWidths)) continue;
    return preset.id;
  }
  return null;
}

// ---- Search & grouping -------------------------------------------------------

/** Search available columns (hidden ones included) by label, group, key or
 *  description. Empty query returns the input list unchanged. */
export function searchGlideColumns<T extends GlideColumnSpec>(specs: readonly T[], query: string): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...specs];
  return specs.filter(spec => {
    const hay = `${spec.label} ${spec.group ?? ''} ${spec.key} ${spec.description ?? ''}`.toLowerCase();
    return hay.includes(q);
  });
}

export interface GlideColumnGroup<T extends GlideColumnSpec = GlideColumnSpec> {
  group: string;
  columns: T[];
}

/** Group columns by `group` in first-appearance order, preserving input order
 *  inside each group. */
export function groupGlideColumns<T extends GlideColumnSpec>(specs: readonly T[]): GlideColumnGroup<T>[] {
  const out: GlideColumnGroup<T>[] = [];
  const byGroup = new Map<string, GlideColumnGroup<T>>();
  for (const spec of specs) {
    const group = spec.group?.trim() || 'Columns';
    let bucket = byGroup.get(group);
    if (!bucket) {
      bucket = { group, columns: [] };
      byGroup.set(group, bucket);
      out.push(bucket);
    }
    bucket.columns.push(spec);
  }
  return out;
}

// ---- Local store serialization ----------------------------------------------

const EMPTY_STORE = (): GlideColumnStore => ({
  version: GLIDE_COLUMN_STORE_VERSION,
  layout: null,
  activePresetId: null,
  presets: [],
});

export function emptyGlideColumnStore(): GlideColumnStore {
  return EMPTY_STORE();
}

function parseStoredLayout(raw: unknown): GlideColumnLayout | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const mode = obj.mode === 'all' || obj.mode === 'custom' ? obj.mode : null;
  if (!mode) return null;
  const strings = (value: unknown): string[] =>
    Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string' && v.length > 0) : [];
  const order = mode === 'all' ? [] : strings(obj.order);
  const visible = mode === 'all' ? null : strings(obj.visible);
  const frozen = strings(obj.frozen);
  const widths = sanitizeWidths(obj.widths);
  if (mode === 'custom' && !Array.isArray(obj.visible)) return null;
  return {
    mode,
    order,
    visible,
    frozen,
    ...(widths ? { widths } : {}),
  };
}

/** Tolerant parse of a local store string/object — malformed entries are
 *  dropped; unknown column keys are handled later by `resolveGlideColumns`. */
export function parseGlideColumnStore(raw: unknown): GlideColumnStore {
  let value = raw;
  if (typeof raw === 'string') {
    try { value = JSON.parse(raw); } catch { return EMPTY_STORE(); }
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return EMPTY_STORE();
  const obj = value as Record<string, unknown>;
  const layout = parseStoredLayout(obj.layout);
  const presets: GlideColumnPreset[] = [];
  const seenIds = new Set<string>([ALL_COLUMNS_PRESET_ID]);
  if (Array.isArray(obj.presets)) {
    for (const rawPreset of obj.presets) {
      if (!rawPreset || typeof rawPreset !== 'object') continue;
      const p = rawPreset as Record<string, unknown>;
      if (typeof p.id !== 'string' || !p.id || seenIds.has(p.id)) continue;
      if (typeof p.name !== 'string' || !p.name.trim()) continue;
      if (p.name.trim().toLowerCase() === ALL_COLUMNS_PRESET_NAME.toLowerCase()) continue;
      const presetLayout = parseStoredLayout(p.layout);
      if (!presetLayout) continue;
      seenIds.add(p.id);
      presets.push({ id: p.id, name: p.name.trim(), layout: presetLayout });
    }
  }
  const activeRaw = obj.activePresetId;
  const activePresetId = typeof activeRaw === 'string'
    && (activeRaw === ALL_COLUMNS_PRESET_ID || presets.some(p => p.id === activeRaw))
    ? activeRaw
    : null;
  return { version: GLIDE_COLUMN_STORE_VERSION, layout, activePresetId, presets };
}

export function serializeGlideColumnStore(store: GlideColumnStore): string {
  const clean: GlideColumnStore = {
    version: GLIDE_COLUMN_STORE_VERSION,
    layout: store.layout ? copyLayout(store.layout) : null,
    activePresetId: store.activePresetId ?? null,
    presets: store.presets.map(p => ({ id: p.id, name: p.name, layout: copyLayout(p.layout) })),
  };
  return JSON.stringify(clean);
}

export interface GlideColumnStoreScope {
  /** Current user identity (or 'local' when signed out). */
  userId?: string | null;
  projectId?: string | null;
  /** Logical grid key; category/day/version belong inside this string. */
  gridKey: string;
}

/** LocalStorage key for one user × project × grid (category folded into the
 *  grid key). Never a project field — outside history, undo and sync. */
export function glideColumnStoreKey(scope: GlideColumnStoreScope): string {
  const enc = (value: string) => encodeURIComponent(value || '');
  const user = enc(scope.userId?.trim() || 'local');
  const project = enc(scope.projectId?.trim() || 'none');
  const grid = enc(scope.gridKey.trim());
  return `${GLIDE_COLUMN_STORE_PREFIX}:${user}:${project}:${grid}`;
}

// ---- Span remap for reordered/hidden columns --------------------------------

/**
 * Remap a merged-cell span from the host's ORIGINAL column-index space into
 * the current VISIBLE column order. Returns undefined when the span's visible
 * members are not contiguous (a non-member column was moved between them) —
 * the caller then paints plain single cells rather than a misleading merge.
 */
export function remapGlideSpan(
  span: readonly [number, number] | null | undefined,
  originalKeys: readonly string[],
  visibleKeys: readonly string[],
): readonly [number, number] | undefined {
  if (!span || originalKeys.length === 0 || visibleKeys.length === 0) return undefined;
  const a = Math.max(0, Math.min(originalKeys.length - 1, Math.trunc(span[0])));
  const b = Math.max(0, Math.min(originalKeys.length - 1, Math.trunc(span[1])));
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const members = new Set(originalKeys.slice(lo, hi + 1));
  const indices: number[] = [];
  visibleKeys.forEach((key, index) => { if (members.has(key)) indices.push(index); });
  if (indices.length === 0) return undefined;
  const min = indices[0];
  const max = indices[indices.length - 1];
  if (max - min + 1 !== indices.length) return undefined;
  for (let i = min; i <= max; i++) {
    if (!members.has(visibleKeys[i])) return undefined;
  }
  return [min, max];
}
