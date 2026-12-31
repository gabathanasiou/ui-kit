import React from 'react';
import type { TableOutline, Theme } from '@glideapps/glide-data-grid';
/**
 * GlideTableSection — the embedded card around a Glide sheet: an optional
 * compact header (`header.start` / `header.end`) and optional footer
 * (`footer.start` / `footer.end`) holding arbitrary ReactNode controls, with
 * the editable Glide sheet as children under ONE continuous rounded outline.
 *
 * The frame is a real DOM border on the section box (`box-sizing: border-box`,
 * radius = the outline's outer radius, matching Glide's native `tableOutline`
 * silhouette). The section clips its own rounded silhouette; the inner sheet
 * stays bare — pass the outline style here, not `tableOutline` on the
 * GlideSheet, to avoid a second stroke.
 *
 * `tableOutline`:
 *  - omitted → default 1px theme edge, radius 8
 *  - `null`  → no outline (bare/unframed section)
 *  - object  → `{ color?, width?, radius?, style? }` for the continuous edge
 *
 * Header controls keep their native kit radii. Only the corner-most actionable
 * control in each footer slot adapts its outer bottom corner to the frame
 * curvature: footer.start's first action gets bottom-left, footer.end's last
 * action gets bottom-right, using `max(0px, outerRadius - inset)` where inset
 * is the stroke + band padding. That radius is exposed as the inherited
 * `--glide-table-control-radius` custom property (alongside
 * `--glide-table-radius`, `--glide-table-stroke`, `--glide-table-outer-radius`
 * and `--glide-table-slot-inset`) for custom slotted controls if needed.
 *
 * Header band chrome: the band background and inherited text use the resolved
 * Glide canvas header palette (`--glide-header-bg` / `--glide-header-fg` and
 * the hover/focus/selected variants), resolved from the ambient ThemeScope
 * mode + accent plus optional `themeOverrides` — the same inputs as the
 * embedded `GlideSheet`. Pass the SAME `themeOverrides` object to this section
 * and its sheet when overriding `bgHeader`/`textHeader`, and the band stays
 * aligned. The band carries its matching mode/accent/surface token scope so
 * controls stay readable even without a surrounding ThemeScope.
 */
export interface GlideTableSectionBand {
    start?: React.ReactNode;
    end?: React.ReactNode;
}
export interface GlideTableSectionProps {
    /** Omit to render no header band (and no extra padding). */
    header?: GlideTableSectionBand;
    /** Omit to render no footer band. */
    footer?: GlideTableSectionBand;
    tableOutline?: TableOutline | null;
    /** Canvas theme overrides for the section chrome — pass the same object as
     *  the embedded `GlideSheet` so an overridden `bgHeader`/`textHeader` keeps
     *  the header band aligned with the painted grid. */
    themeOverrides?: Partial<Theme>;
    className?: string;
    testId?: string;
    children: React.ReactNode;
}
export declare const GlideTableSection: React.FC<GlideTableSectionProps>;
