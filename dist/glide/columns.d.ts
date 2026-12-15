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
export declare const ALL_COLUMNS_PRESET_ID = "all";
export declare const ALL_COLUMNS_PRESET_NAME = "All columns";
export declare const GLIDE_COLUMN_STORE_VERSION: 1;
export declare const GLIDE_COLUMN_STORE_PREFIX = "glide-column-view:v1";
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
export declare function normalizeGlideColumnSpecs(specs: readonly GlideColumnSpec[]): GlideColumnSpec[];
export declare function sanitizeWidths(raw: unknown): Record<string, number> | undefined;
export declare function copyLayout(layout: GlideColumnLayout): GlideColumnLayout;
/** The grid's default personal layout: All when every field is visible by
 *  default; otherwise a custom layout honouring `defaultVisible`. */
export declare function defaultGlideColumnLayout(specs: readonly GlideColumnSpec[]): GlideColumnLayout;
export interface ResolveGlideColumnsOptions {
    /** Override the default layout (when `layout` is null/undefined). */
    defaultLayout?: GlideColumnLayout | null;
}
/**
 * Resolve a saved layout against the currently AVAILABLE field specs. Pure —
 * unknown keys are ignored; new fields appear in All and stay hidden (listed
 * at the end) in a saved custom layout; locked fields stay visible/leading.
 */
export declare function resolveGlideColumns(specs: readonly GlideColumnSpec[], layout?: GlideColumnLayout | null, options?: ResolveGlideColumnsOptions): ResolvedGlideColumns;
/** Snapshot the resolved layout as an explicit custom layout (for presets). */
export declare function snapshotGlideColumnLayout(resolved: ResolvedGlideColumns, widths?: Record<string, number> | null): GlideColumnLayout;
/** Toggle/show one column. Locked fields stay visible; the last visible field
 *  cannot be hidden. Returns the previous layout object when nothing changed. */
export declare function toggleGlideColumn(layout: GlideColumnLayout | null | undefined, specs: readonly GlideColumnSpec[], key: string, visible?: boolean): GlideColumnLayout;
/** Reveal several hidden columns at once (search hits / quick restore). */
export declare function revealGlideColumns(layout: GlideColumnLayout | null | undefined, specs: readonly GlideColumnSpec[], keys: readonly string[]): GlideColumnLayout;
/** Show all available columns (All layout) — froze pins are preserved when
 *  still valid identity fields. New fields automatically join All later. */
export declare function showAllGlideColumns(layout: GlideColumnLayout | null | undefined, specs: readonly GlideColumnSpec[]): GlideColumnLayout;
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
export declare function glideColumnZones(resolved: ResolvedGlideColumns): GlideColumnZoneGroup[];
/** The zone a key belongs to (null for an unavailable key). */
export declare function glideColumnZoneOfKey(resolved: ResolvedGlideColumns, key: string): GlideColumnZone | null;
/** All row keys in a key's reorder zone, in list order. The rest zone includes
 *  hidden rows (they are listed in the merged manager and reorder in place);
 *  the frozen zone is the visible frozen prefix; locked returns its keys. */
export declare function glideColumnZoneKeys(resolved: ResolvedGlideColumns, key: string): string[];
/** Zone index that dropping `key` onto `overKey` targets (same-zone rows
 *  only), or -1 when the pair is invalid/cross-zone. Used by the stepwise
 *  fallback to remember a FIXED numeric destination while `moveColumn` walks
 *  one adjacent step at a time (the target key's index shifts as rows cross). */
export declare function glideColumnReorderTargetIndex(resolved: ResolvedGlideColumns, key: string, overKey: string): number;
/** Next adjacent `moveColumn` direction for a fixed target zone index: 0 when
 *  the column has arrived (or the target/zone is no longer valid). Always
 *  moves toward the destination index, so it can never oscillate. */
export declare function nextGlideColumnMove(resolved: ResolvedGlideColumns, key: string, targetIndex: number): -1 | 0 | 1;
/** Move a column onto another column's position in ONE committed layout change
 *  (drag-and-drop / direct reorder, RM-433). Same zone only; locked/pinned
 *  columns and cross-zone targets are no-ops. The rest zone includes hidden
 *  rows (the merged manager lists them), so hidden rows reorder in place;
 *  saved widths are preserved. Returns the previous layout when nothing moves. */
export declare function reorderGlideColumn(layout: GlideColumnLayout | null | undefined, specs: readonly GlideColumnSpec[], key: string, overKey: string): GlideColumnLayout;
/** Move a column one step within its zone (frozen / unfrozen / rest,
 *  including hidden rest rows). Locked columns and zone boundaries are
 *  immovable. */
export declare function moveGlideColumn(layout: GlideColumnLayout | null | undefined, specs: readonly GlideColumnSpec[], key: string, direction: -1 | 1): GlideColumnLayout;
/** Freeze/unfreeze an identity column (no-op for non-identity/locked/hidden). */
export declare function setGlideColumnFrozen(layout: GlideColumnLayout | null | undefined, specs: readonly GlideColumnSpec[], key: string, frozen: boolean): GlideColumnLayout;
/** Restore the default spec order while keeping the current visibility/freeze. */
export declare function resetGlideColumnOrder(layout: GlideColumnLayout | null | undefined, specs: readonly GlideColumnSpec[]): GlideColumnLayout;
