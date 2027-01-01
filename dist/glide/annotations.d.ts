import type { Theme } from '@glideapps/glide-data-grid';
type CanvasRect = {
    x: number;
    y: number;
    width: number;
    height: number;
};
/**
 * Shared Glide cell annotations (RM-473): notes, validation, overrides and
 * links. Pure model + canvas lane geometry/paint — no host domain rules, no
 * persistence, no data edits. Hosts supply annotation objects per cell; the
 * shared UI prioritises errors, groups repeated identical warnings with counts
 * and exposes one accessible summary.
 */
export type GlideAnnotationKind = 'validation' | 'override' | 'link' | 'note';
export type GlideAnnotationSeverity = 'error' | 'warning' | 'info';
export interface GlideCellAnnotation {
    kind: GlideAnnotationKind;
    /** Defaults: validation → error, override → warning, link/note → info. */
    severity?: GlideAnnotationSeverity;
    /** Short accessible label (never colour-only). */
    label: string;
    /** Optional longer explanation / recovery text. */
    detail?: string;
    /** Repeated occurrences of the same annotation (default 1, >= 1). Zero or
     *  negative counts are ignored; non-finite counts fall back to 1. */
    count?: number;
}
export interface GlideAnnotationSummaryItem extends GlideCellAnnotation {
    severity: GlideAnnotationSeverity;
    kind: GlideAnnotationKind;
    count: number;
}
export interface GlideAnnotationSummary {
    /** Grouped, priority-ordered items (errors first). Empty when no visible
     *  annotation exists (empty labels / zero counts are dropped). */
    items: GlideAnnotationSummaryItem[];
    primary: GlideAnnotationSummaryItem | null;
    errorCount: number;
    warningCount: number;
    infoCount: number;
    /** Total occurrences across all grouped items. */
    totalCount: number;
    hasErrors: boolean;
    /** Accessible full sentence, e.g. "2 warnings · Unscheduled scenes (×2) — SC 60". */
    text: string;
    /** Compact visual summary, e.g. "Unscheduled scenes ×2 +1 more". */
    shortText: string;
}
export declare const GLIDE_ANNOTATION_KINDS: readonly GlideAnnotationKind[];
export declare const GLIDE_ANNOTATION_SEVERITIES: readonly GlideAnnotationSeverity[];
/** Reserved trailing lane (px) clipped off a text cell when it carries
 *  annotations. Kept equal to the action lane so labels/baselines stay aligned. */
export declare const GLIDE_ANNOTATION_LANE = 26;
/** Bottom-right band kept clear for Glide's fill handle (px at base height). */
export declare const GLIDE_ANNOTATION_FILL_GUARD = 8;
export declare function glideAnnotationSeverity(annotation: Pick<GlideCellAnnotation, 'kind' | 'severity'>): GlideAnnotationSeverity;
export declare function normalizeGlideAnnotationCount(count: number | undefined): number;
/**
 * Normalise, group repeated identical annotations and sort by priority:
 * severity first (error > warning > info), then validation > override >
 * link > note, then original order. Labels are trimmed; blank labels and
 * zero-count entries are dropped.
 */
export declare function summarizeGlideAnnotations(input: readonly GlideCellAnnotation[] | null | undefined): GlideAnnotationSummary;
/** Compact canvas badge text (exact counts stay in the accessible summary). */
export declare function formatGlideAnnotationCount(count: number): string;
/** Canvas-safe severity ink (WCAG >= 4.5:1 on the kit cell surfaces). */
export declare function glideAnnotationColor(severity: GlideAnnotationSeverity, mode?: 'light' | 'dark'): string;
export interface GlideAnnotationLaneGeometry {
    /** Full reserved lane at the trailing edge. */
    laneX: number;
    laneWidth: number;
    /** Marker glyph box (kept above the fill-handle guard). */
    markerX: number;
    markerY: number;
    markerSize: number;
    /** Fill-handle guard height kept clear at the bottom-right corner. */
    bottomGuard: number;
}
/** Pure lane geometry: the annotation marker sits in the trailing lane,
 *  vertically centred inside the region ABOVE the bottom-right fill-handle
 *  guard so the two never overlap at standard or dense row heights. */
export declare function glideAnnotationLaneGeometry(rect: Pick<CanvasRect, 'width' | 'height'>, lane?: number): GlideAnnotationLaneGeometry;
/** Paint the trailing annotation marker lane on the canvas. Priority item
 *  only (errors first); repeated counts appear compactly beside it. */
export declare function drawGlideAnnotationLane(ctx: CanvasRenderingContext2D, args: {
    rect: CanvasRect;
    theme: Theme;
    hoverAmount?: number;
    highlighted?: boolean;
}, summary: GlideAnnotationSummary, mode?: 'light' | 'dark', lane?: number): void;
export {};
