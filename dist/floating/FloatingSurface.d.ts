import { type CSSProperties, type ReactNode } from 'react';
import type { Placement } from '@floating-ui/react-dom';
import { type FloatingAnchor } from './useFloatingSurface';
export interface FloatingSurfaceProps {
    open: boolean;
    anchor: FloatingAnchor;
    layer?: HTMLElement | null;
    placement?: Placement;
    gap?: number;
    padding?: number;
    maxHeight?: number;
    minHeight?: number;
    /** Bump to re-measure a virtual anchor callback whose bounds changed. */
    refreshKey?: unknown;
    className?: string;
    style?: CSSProperties;
    dataAttr?: string;
    children?: ReactNode;
}
/**
 * Minimal portal surface: an absolute child of the floating layer positioned
 * from layer-local coordinates. Callers own all visual styling.
 */
export declare function FloatingSurface({ open, anchor, layer, placement, gap, padding, maxHeight, minHeight, refreshKey, className, style, dataAttr, children, }: FloatingSurfaceProps): import("react").ReactPortal | null;
