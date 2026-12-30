import React from 'react';
import { type GlideAnnotationSeverity, type GlideAnnotationSummary, type GlideCellAnnotation } from './annotations';
/** Shared inline SVG glyph (shape + colour, never colour alone). */
export declare function GlideAnnotationIcon({ kind, severity, size, }: {
    kind: GlideCellAnnotation['kind'];
    severity: GlideAnnotationSeverity;
    size?: number;
}): React.JSX.Element;
export interface GlideAnnotationSummaryProps {
    annotations?: readonly GlideCellAnnotation[] | null;
    summary?: GlideAnnotationSummary;
    /** Tighter rows for inline tooltips/peeks. */
    compact?: boolean;
    className?: string;
    testId?: string;
}
/** One shared annotation list: priority-ordered, repeated items with counts,
 *  accessible detail text. Used by cell hover/peek overlays and host surfaces. */
export declare function GlideAnnotationSummaryView({ annotations, summary, compact, className, testId, }: GlideAnnotationSummaryProps): React.JSX.Element | null;
export interface GlidePeekOverlayProps {
    open: boolean;
    /** Cell rectangle in VIEWPORT coordinates (Glide's getBounds shape). */
    anchorRect: {
        left: number;
        top: number;
        width: number;
        height: number;
    } | null;
    /** Existing element observed for resize (the grid wrapper). */
    anchorRef: React.RefObject<HTMLElement | null>;
    label: string;
    /** Touch/explicit peek: interactive (close button, outside tap dismiss). */
    interactive?: boolean;
    onClose?: () => void;
    children: React.ReactNode;
    /** `data-glide-peek` or `data-glide-annotation-hover`. */
    dataAttr?: 'data-glide-peek' | 'data-glide-annotation-hover';
    panelRef?: React.RefObject<HTMLDivElement | null>;
    role?: 'region' | 'tooltip';
    testId?: string;
    /** Explicit surface mode (resolved from the grid theme when the host does
     *  not share the kit ThemeScope — a published-entry consumer). */
    mode?: 'light' | 'dark';
}
/** Anchored, viewport-clamped read-only preview overlay using the shared kit
 *  overlay positioner/morph/theme tokens. */
export declare function GlidePeekOverlay({ open, anchorRect, anchorRef, label, interactive, onClose, children, dataAttr, panelRef: externalPanelRef, role, testId, mode, }: GlidePeekOverlayProps): React.ReactPortal | null;
