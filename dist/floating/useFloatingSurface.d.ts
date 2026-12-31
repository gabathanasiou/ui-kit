import { type RefObject } from 'react';
import { type Placement, type Platform } from '@floating-ui/react-dom';
import { type FloatingSpace, type LocalRect } from './space';
/** A virtual anchor callback returns a client-coordinate rect (`x/y` = left/top). */
export type FloatingAnchor = Element | RefObject<Element | null> | (() => LocalRect | null);
export type FloatingSide = 'top' | 'right' | 'bottom' | 'left';
export interface FloatingSurfacePosition {
    left: number;
    top: number;
    maxH: number;
    side: FloatingSide;
    ready: true;
}
export interface UseFloatingSurfaceOptions {
    open: boolean;
    anchor: FloatingAnchor;
    panelRef: RefObject<HTMLElement | null>;
    /** Scrolling content inside the panel when the panel itself is not the scroller. */
    contentRef?: RefObject<HTMLElement | null>;
    /** Portal layer. Defaults to the floating layer of the panel's owner document. */
    layer?: HTMLElement | null;
    placement?: Placement;
    gap?: number;
    padding?: number;
    maxHeight?: number;
    minHeight?: number;
    /**
     * Change this key to force a fresh measure when a virtual anchor callback's
     * bounds change without a DOM/scroll/viewport event (e.g. a Glide cell or a
     * morph override). The callback itself may stay referentially stable — no
     * proxy ref needed.
     */
    refreshKey?: unknown;
    /**
     * Element to watch for movement when `anchor` is a virtual callback: its
     * (and its ancestors') style/class mutations and resizes re-measure the
     * position without polling.
     */
    anchorElement?: Element | RefObject<Element | null> | null;
    onPosition: (position: FloatingSurfacePosition) => void;
}
export interface LocalPlatformOptions {
    /**
     * Optional natural-height override for the floating element (layer-local CSS
     * px) used while flip/size decide placement. Returning null reads the live
     * floating dimensions. Width always stays the live fractional CSS width.
     */
    floatingHeight?: (element: Element) => number | null;
}
/**
 * Reusable layer-local Floating UI platform for a measured space and a local
 * reference rect. Floating dimensions use Floating UI's fractional CSS
 * border-box sizing, live from the floating element in layer-local pixels.
 */
export declare function createLocalPlatform(space: FloatingSpace, referenceLocal: LocalRect, options?: LocalPlatformOptions): Platform;
/**
 * Layer-local positioning engine. Every rect fed to Floating UI — reference,
 * floating, boundary and dimensions — is in the measured layer's local CSS
 * pixels; no viewport/layout coordinates and no zoom pause enter the math.
 */
export declare function useFloatingSurface({ open, anchor, panelRef, contentRef, layer, placement, gap, padding, maxHeight, minHeight, refreshKey, anchorElement, onPosition, }: UseFloatingSurfaceOptions): void;
