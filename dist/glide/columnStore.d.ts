/**
 * Shared Glide column presets, search/grouping and local-store serialization
 * (roadmap 402) — split from `columns.ts` to keep the pure model focused.
 * Imports only the core model; no React/DOM/Glide runtime.
 */
import { type GlideColumnLayout, type GlideColumnPreset, type GlideColumnSpec, type GlideColumnStore, type ResolvedGlideColumns } from './columns';
/** Built-in All preset (always first in the preset list). */
export declare function builtInAllColumnsPreset(): GlideColumnPreset;
/** Built-in All + personal presets, in display order. */
export declare function glideColumnPresetList(store: Pick<GlideColumnStore, 'presets'>): GlideColumnPreset[];
/** Built-in All + a bare presets array (the hook/UI shape). */
export declare function presetListFor(presets: readonly GlideColumnPreset[]): GlideColumnPreset[];
/**
 * Validate a preset name for the dialog / store. Empty names, the reserved
 * built-in "All columns" name and (unless updating an existing preset)
 * case-insensitive duplicates are rejected with a human-readable message.
 * Returns null when the name is usable.
 */
export declare function glidePresetNameError(name: string, presets: readonly GlideColumnPreset[], options?: {
    excludeId?: string | null;
    allowExistingUpdate?: boolean;
}): string | null;
/** Save a named personal preset. A duplicate name (case-insensitive) updates
 *  that preset in place rather than creating an indistinguishable copy. The
 *  built-in "All columns" name is reserved (returns `preset: null`). */
export declare function saveGlideColumnPreset(store: GlideColumnStore, name: string, layout: GlideColumnLayout, id?: string): {
    store: GlideColumnStore;
    preset: GlideColumnPreset | null;
};
export declare function renameGlideColumnPreset(store: GlideColumnStore, id: string, name: string): GlideColumnStore;
export declare function deleteGlideColumnPreset(store: GlideColumnStore, id: string): GlideColumnStore;
/** Apply a preset (built-in All or a personal preset) against current specs. */
export declare function applyGlideColumnPreset(store: GlideColumnStore, id: string, specs: readonly GlideColumnSpec[]): GlideColumnStore;
/** Width snapshot stored on a preset, if any. */
export declare function glidePresetWidths(preset: GlideColumnPreset | null | undefined): Record<string, number> | undefined;
/**
 * Derive the ACTIVE preset from the live layout + current width map instead of
 * trusting a stale pointer: built-in All is active whenever the resolved layout
 * is All; a personal preset is active only when its normalized layout AND its
 * captured widths still match the grid's current state. Any divergence
 * (column toggle/reorder/freeze or a host width resize) yields null.
 */
export declare function activeGlideColumnPresetId(resolved: Pick<ResolvedGlideColumns, 'layout'>, presets: readonly GlideColumnPreset[], specs: readonly GlideColumnSpec[], widths?: Record<string, number> | null): string | null;
/** Search available columns (hidden ones included) by label, group, key or
 *  description. Empty query returns the input list unchanged. */
export declare function searchGlideColumns<T extends GlideColumnSpec>(specs: readonly T[], query: string): T[];
export interface GlideColumnGroup<T extends GlideColumnSpec = GlideColumnSpec> {
    group: string;
    columns: T[];
}
/** Group columns by `group` in first-appearance order, preserving input order
 *  inside each group. */
export declare function groupGlideColumns<T extends GlideColumnSpec>(specs: readonly T[]): GlideColumnGroup<T>[];
export declare function emptyGlideColumnStore(): GlideColumnStore;
/** Tolerant parse of a local store string/object — malformed entries are
 *  dropped; unknown column keys are handled later by `resolveGlideColumns`. */
export declare function parseGlideColumnStore(raw: unknown): GlideColumnStore;
export declare function serializeGlideColumnStore(store: GlideColumnStore): string;
export interface GlideColumnStoreScope {
    /** Current user identity (or 'local' when signed out). */
    userId?: string | null;
    projectId?: string | null;
    /** Logical grid key; category/day/version belong inside this string. */
    gridKey: string;
}
/** LocalStorage key for one user × project × grid (category folded into the
 *  grid key). Never a project field — outside history, undo and sync. */
export declare function glideColumnStoreKey(scope: GlideColumnStoreScope): string;
/**
 * Remap a merged-cell span from the host's ORIGINAL column-index space into
 * the current VISIBLE column order. Returns undefined when the span's visible
 * members are not contiguous (a non-member column was moved between them) —
 * the caller then paints plain single cells rather than a misleading merge.
 */
export declare function remapGlideSpan(span: readonly [number, number] | null | undefined, originalKeys: readonly string[], visibleKeys: readonly string[]): readonly [number, number] | undefined;
