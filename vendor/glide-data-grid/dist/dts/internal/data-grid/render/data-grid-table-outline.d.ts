import type { Theme } from "../../../common/styles.js";
/* fork: native opt-in table outline helpers (data-grid-render internal). */
export interface NormalizedTableOutline {
    color?: string;
    width: number;
    radius: number;
    style: "solid" | "dashed" | "dotted";
}
export interface TableSurfaceRect {
    x: number;
    y: number;
    width: number;
    height: number;
    radius: number;
}
export interface TableSurfaceGeometry {
    outline: NormalizedTableOutline;
    stroke: number;
    style: "solid" | "dashed" | "dotted";
    color?: string;
    width: number;
    height: number;
    outer: TableSurfaceRect;
    inner: TableSurfaceRect;
    cssWidth: number;
    cssHeight: number;
}
export declare function normalizeTableOutline(theme: Theme | undefined): NormalizedTableOutline | undefined;
export declare function outlineMarginOf(theme: Theme | undefined): number;
export declare function resolveTableOutlineColor(outline: NormalizedTableOutline, styleElement: Element | null | undefined, theme: Theme | undefined): string;
export declare function getTableSurfaceGeometry(width: number, height: number, themeOrOutline: Partial<Theme> | NormalizedTableOutline | undefined): TableSurfaceGeometry | undefined;
export declare function traceRoundedRectPath(ctx: CanvasRenderingContext2D, rect: Omit<TableSurfaceRect, "radius"> | TableSurfaceRect, radius: number): number;
export declare function paintSurfaceBackdrop(ctx: CanvasRenderingContext2D, geom: TableSurfaceGeometry, theme: Theme | undefined, totalHeaderHeight: number): void;
export declare function clipSurfaceContent(ctx: CanvasRenderingContext2D, geom: TableSurfaceGeometry | undefined): boolean;
export declare function endSurfaceContentClip(ctx: CanvasRenderingContext2D, geom: TableSurfaceGeometry | undefined): void;
export declare function paintSurfaceRing(ctx: CanvasRenderingContext2D, geom: TableSurfaceGeometry, theme: Theme | undefined, styleElement?: Element | null): void;
export declare function clampHighlightToOutline(rect: { x: number; y: number; width: number; height: number }, width: number, height: number, themeOrOutline: Partial<Theme> | NormalizedTableOutline | undefined): {
    rect: { x: number; y: number; width: number; height: number };
    radii: [number, number, number, number];
};
export declare function clampFillHandleToSurface(hx: number, hy: number, size: number, width: number, height: number, totalHeaderHeight: number, stickRowHeight: number, themeOrOutline: Partial<Theme> | NormalizedTableOutline | undefined): {
    x: number;
    y: number;
};
export declare function clampSurfaceOffset(rect: { x: number; y: number; width: number; height: number }, bounds: { x: number; y: number; width: number; height: number }, offsetX?: number, offsetY?: number): { dx: number; dy: number };
export declare function damageCellFillRect(cellX: number, drawY: number, cellWidth: number, rh: number, row: number): { left: number; top: number; right: number; bottom: number; width: number; height: number };
export declare function canvasSurfaceMetrics(canvas: HTMLCanvasElement, fixedGridWidth?: number): {
    rect: DOMRect;
    scale: number;
    margin: number;
    left: number;
    top: number;
    width: number;
    height: number;
};
