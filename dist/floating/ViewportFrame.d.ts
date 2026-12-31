import { type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { type LocalRect } from './space';
export interface UseViewportFrameResult {
    layer: HTMLElement | null;
    style: CSSProperties;
    viewport: LocalRect;
}
/**
 * Reactive absolute box covering the visible visual viewport in layer-local
 * pixels. Re-measures on the same viewport/scroll events as floating surfaces.
 */
export declare function useViewportFrame(layer?: HTMLElement | null, padding?: number): UseViewportFrameResult;
export interface ViewportFrameProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    layer?: HTMLElement | null;
    padding?: number;
    children?: ReactNode;
}
/**
 * Portals a full visible-viewport absolute box into the floating layer and
 * centres its children. It paints nothing itself; callers render any backdrop
 * and content. Pointer events are enabled on the frame.
 */
export declare function ViewportFrame({ layer, padding, className, style, children, ...rest }: ViewportFrameProps): import("react").ReactPortal | null;
