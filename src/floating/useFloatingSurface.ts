"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import {
  computePosition,
  flip,
  offset,
  shift,
  size,
  type Placement,
  type Platform,
} from '@floating-ui/react-dom';
import { clientRectToLocal, measureFloatingSpace, type FloatingSpace, type LocalRect } from './space';
import { getFloatingLayer } from './layer';
import { observeAnchorMovement, observeFloatingViewport } from './observe';
import { setPanelMaxHeightPreservingScroll } from './scroll';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/** A virtual anchor callback returns a client-coordinate rect (`x/y` = left/top). */
export type FloatingAnchor =
  | Element
  | RefObject<Element | null>
  | (() => LocalRect | null);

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

interface ClientRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ClientRectObject extends ClientRect {
  x: number;
  y: number;
  right: number;
  bottom: number;
}

function isRefAnchor(anchor: FloatingAnchor): anchor is RefObject<Element | null> {
  return typeof anchor === 'object' && anchor !== null && 'current' in anchor;
}

function resolveAnchorElement(anchor: FloatingAnchor): Element | null {
  if (typeof anchor === 'function') return null;
  const element = isRefAnchor(anchor) ? anchor.current : anchor;
  return element && typeof element.getBoundingClientRect === 'function' ? element : null;
}

function resolveAnchorObservationElement(
  anchor: FloatingAnchor,
  anchorElement: Element | RefObject<Element | null> | null | undefined,
): Element | null {
  if (anchorElement) {
    const element = isRefAnchor(anchorElement) ? anchorElement.current : anchorElement;
    if (element && typeof element.getBoundingClientRect === 'function') return element;
  }
  return resolveAnchorElement(anchor);
}

function isFiniteRect(rect: ClientRect): boolean {
  return Number.isFinite(rect.left)
    && Number.isFinite(rect.top)
    && Number.isFinite(rect.width)
    && Number.isFinite(rect.height);
}

function isFiniteLocalRect(rect: LocalRect): boolean {
  return Number.isFinite(rect.x)
    && Number.isFinite(rect.y)
    && Number.isFinite(rect.width)
    && Number.isFinite(rect.height);
}

function resolveAnchorClientRect(anchor: FloatingAnchor, doc: Document): ClientRect | null {
  if (typeof anchor === 'function') {
    const virtual = anchor();
    if (!virtual) return null;
    const rect = { left: virtual.x, top: virtual.y, width: virtual.width, height: virtual.height };
    return isFiniteRect(rect) ? rect : null;
  }
  const element = isRefAnchor(anchor) ? anchor.current : anchor;
  if (!element || !element.isConnected) return null;
  // A rect from another document/window is in a different client space; never
  // mix it with this layer's origin.
  if (element.ownerDocument !== doc) return null;
  const rect = element.getBoundingClientRect();
  const client = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  return isFiniteRect(client) ? client : null;
}

function sideOf(placement: Placement): FloatingSide {
  const side = placement.split('-')[0];
  return side === 'top' || side === 'right' || side === 'bottom' || side === 'left'
    ? side
    : 'bottom';
}

function clientRectObject(rect: LocalRect): ClientRectObject {
  return {
    x: rect.x,
    y: rect.y,
    left: rect.x,
    top: rect.y,
    right: rect.x + rect.width,
    bottom: rect.y + rect.height,
    width: rect.width,
    height: rect.height,
  };
}

/**
 * Floating UI's `getCssDimensions`: fractional computed CSS width/height when
 * they round to the integer offset size, otherwise the offset size. Both are
 * already layer-local CSS pixels (no layer scale applied here).
 */
function localCssDimensions(element: Element | null | undefined): { width: number; height: number } {
  const el = element as HTMLElement | null;
  if (!el) return { width: 0, height: 0 };
  const view = el.ownerDocument?.defaultView ?? null;
  let width = 0;
  let height = 0;
  if (view) {
    try {
      const css = view.getComputedStyle(el);
      width = Number.parseFloat(css.width) || 0;
      height = Number.parseFloat(css.height) || 0;
    } catch {
      width = 0;
      height = 0;
    }
  }
  const isHTMLElement = !!(view && el instanceof view.HTMLElement);
  const offsetWidth = isHTMLElement ? el.offsetWidth : width;
  const offsetHeight = isHTMLElement ? el.offsetHeight : height;
  if (Math.round(width) !== offsetWidth || Math.round(height) !== offsetHeight) {
    width = offsetWidth;
    height = offsetHeight;
  }
  return { width, height };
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
export function createLocalPlatform(
  space: FloatingSpace,
  referenceLocal: LocalRect,
  options?: LocalPlatformOptions,
): Platform {
  const doc = space.layer.ownerDocument;
  let referenceElement: Element | null = null;
  let floatingElement: Element | null = null;
  const floatingDimensions = (element: Element) => {
    const measured = localCssDimensions(element);
    const naturalHeight = options?.floatingHeight?.(element);
    return naturalHeight === null || naturalHeight === undefined
      ? measured
      : { width: measured.width, height: naturalHeight };
  };
  return {
    getElementRects: ({ reference, floating }) => {
      referenceElement = reference as unknown as Element | null;
      floatingElement = floating;
      return {
        reference: referenceLocal,
        floating: { x: 0, y: 0, ...floatingDimensions(floating) },
      };
    },
    getClippingRect: () => space.viewport,
    getDimensions: (element) => (
      element === referenceElement
        ? { width: referenceLocal.width, height: referenceLocal.height }
        : floatingDimensions(element)
    ),
    getOffsetParent: () => null as unknown as Element,
    isElement: () => false,
    getDocumentElement: () => doc.documentElement,
    getClientRects: (element) => [
      clientRectObject(
        element === floatingElement
          ? { x: 0, y: 0, ...floatingDimensions(element) }
          : referenceLocal,
      ),
    ],
    isRTL: (element) => {
      const view = doc.defaultView;
      if (!view) return false;
      try {
        return view.getComputedStyle(element).direction === 'rtl';
      } catch {
        return false;
      }
    },
    getScale: () => ({ x: 1, y: 1 }),
    convertOffsetParentRelativeRectToViewportRelativeRect: ({ rect }) => rect,
  };
}

/**
 * Layer-local positioning engine. Every rect fed to Floating UI — reference,
 * floating, boundary and dimensions — is in the measured layer's local CSS
 * pixels; no viewport/layout coordinates and no zoom pause enter the math.
 */
export function useFloatingSurface({
  open,
  anchor,
  panelRef,
  contentRef,
  layer,
  placement = 'bottom-start',
  gap = 4,
  padding = 8,
  maxHeight,
  minHeight = 32,
  refreshKey,
  anchorElement,
  onPosition,
}: UseFloatingSurfaceOptions): void {
  const anchorRef = useRef(anchor);
  anchorRef.current = anchor;
  const anchorElementRef = useRef(anchorElement);
  anchorElementRef.current = anchorElement;
  const onPositionRef = useRef(onPosition);
  onPositionRef.current = onPosition;
  // Element/ref anchors can safely retrigger; a virtual callback's identity may
  // change every render and must not cause an onPosition feedback loop.
  const stableAnchor = typeof anchor === 'function' ? null : anchor;
  const scheduleRef = useRef<(() => void) | null>(null);
  const syncObservedRef = useRef<(() => void) | null>(null);
  const refreshMountedRef = useRef<boolean | null>(null);

  useIsoLayoutEffect(() => {
    if (!open) return;
    const panelAtStart = panelRef.current;
    const doc = layer?.ownerDocument
      ?? panelAtStart?.ownerDocument
      ?? (typeof document !== 'undefined' ? document : null);
    const win = doc?.defaultView ?? null;
    if (!doc || !win) return;
    const fallbackLayer = layer ?? getFloatingLayer(doc);
    if (!fallbackLayer) return;

    let raf = 0;
    let cancelled = false;
    let run = 0;
    let observed = new Set<Element>();
    let ro: ResizeObserver | null = null;

    const requestFrame = (cb: FrameRequestCallback): number => {
      if (typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(cb);
      return win.setTimeout(() => cb(Date.now()), 16);
    };
    const cancelFrame = (id: number) => {
      if (typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(id);
      else win.clearTimeout(id);
    };

    const update = () => {
      if (cancelled) return;
      const panel = panelRef.current;
      if (!panel || !panel.isConnected) return;
      const content = contentRef?.current ?? panel;
      const panelDoc = panel.ownerDocument;
      const activeLayer = layer && layer.ownerDocument === panelDoc
        ? layer
        : getFloatingLayer(panelDoc);
      if (!activeLayer || !activeLayer.isConnected) return;
      const anchorRect = resolveAnchorClientRect(anchorRef.current, panelDoc);
      if (!anchorRect) return;

      const space = measureFloatingSpace(activeLayer);
      const boundary = space.viewport;
      const referenceLocal = clientRectToLocal(anchorRect, space.origin, space.scale);
      if (!isFiniteLocalRect(referenceLocal) || !isFiniteLocalRect(boundary)) return;

      const cap = maxHeight ?? Number.POSITIVE_INFINITY;
      const floor = Math.min(minHeight, cap);
      const chrome = Math.max(0, panel.offsetHeight - content.offsetHeight);
      const natural = Math.max(floor, Math.ceil(content.scrollHeight + chrome));
      const needed = Math.min(natural, cap);

      let finalH = needed;
      let useNaturalHeight = true;
      const anchorElement = resolveAnchorElement(anchorRef.current);
      const contextElement = anchorElement && anchorElement.ownerDocument === panelDoc
        ? anchorElement
        : undefined;
      const reference = {
        getBoundingClientRect: () => clientRectObject(referenceLocal),
        contextElement,
      };
      // Feed flip/shift/size the measured natural height without ever expanding
      // the live panel (no maxHeight pre-write => no scroll clamp to the top).
      const platform = createLocalPlatform(space, referenceLocal, {
        floatingHeight: element => (useNaturalHeight && element === panel ? needed : null),
      });

      const token = ++run;
      computePosition(reference, panel, {
        strategy: 'absolute',
        placement,
        platform,
        middleware: [
          offset(gap),
          flip({ padding, crossAxis: false, flipAlignment: false, fallbackStrategy: 'bestFit' }),
          shift({ padding }),
          size({
            padding,
            apply({ availableHeight }) {
              useNaturalHeight = false;
              finalH = Math.max(floor, Math.floor(Math.min(cap, availableHeight)));
              setPanelMaxHeightPreservingScroll(panel, finalH);
            },
          }),
        ],
      }).then(({ x, y, placement: finalPlacement }) => {
        if (cancelled || token !== run || panelRef.current !== panel) return;
        if (!Number.isFinite(x) || !Number.isFinite(y)) return;
        onPositionRef.current({
          left: Math.round(x),
          top: Math.round(y),
          maxH: finalH,
          side: sideOf(finalPlacement),
          ready: true,
        });
      }).catch(() => {
        // A detached panel/anchor mid-flight keeps the last good position.
      });
    };

    const schedule = () => {
      if (cancelled || raf) return;
      raf = requestFrame(() => {
        raf = 0;
        if (!cancelled) update();
      });
    };

    const anchorMovement = observeAnchorMovement(
      win,
      () => {
        const element = resolveAnchorObservationElement(anchorRef.current, anchorElementRef.current);
        return element && element.ownerDocument === doc ? element : null;
      },
      schedule,
    );

    const ResizeObserverCtor =
      (win as unknown as { ResizeObserver?: typeof ResizeObserver }).ResizeObserver
      ?? (typeof ResizeObserver !== 'undefined' ? ResizeObserver : undefined);

    const syncObserved = () => {
      let changed = anchorMovement.sync();
      if (!ro) return changed;
      const next = new Set<Element>();
      const panel = panelRef.current;
      if (panel && panel.ownerDocument === doc) next.add(panel);
      const content = contentRef?.current;
      if (content && content.ownerDocument === doc) next.add(content);
      const observedAnchor = resolveAnchorObservationElement(anchorRef.current, anchorElementRef.current);
      if (observedAnchor && observedAnchor.ownerDocument === doc) next.add(observedAnchor);
      for (const element of observed) {
        if (!next.has(element)) {
          ro.unobserve(element);
          changed = true;
        }
      }
      for (const element of next) {
        if (!observed.has(element)) {
          ro.observe(element);
          changed = true;
        }
      }
      observed = next;
      return changed;
    };

    if (ResizeObserverCtor) ro = new ResizeObserverCtor(schedule);
    scheduleRef.current = schedule;
    syncObservedRef.current = () => {
      if (syncObserved()) schedule();
    };

    const stopViewport = observeFloatingViewport(win, doc, {
      onChange: schedule,
      ignoreScrollTarget: (target) => {
        const node = target as Node | null;
        if (!node || typeof node.nodeType !== 'number') return false;
        return !!(panelRef.current?.contains(node) || contentRef?.current?.contains(node));
      },
    });

    syncObserved();
    update();

    return () => {
      cancelled = true;
      run += 1;
      if (raf) cancelFrame(raf);
      stopViewport();
      anchorMovement.stop();
      ro?.disconnect();
      observed = new Set<Element>();
      if (scheduleRef.current === schedule) scheduleRef.current = null;
      if (syncObservedRef.current) syncObservedRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, layer, placement, gap, padding, maxHeight, minHeight, panelRef, contentRef, stableAnchor]);

  // Pick up swapped or late ref targets after every commit without tearing
  // down the viewport listeners/observer.
  useIsoLayoutEffect(() => {
    syncObservedRef.current?.();
  });

  // Explicit refresh for virtual anchors (callback bounds changed without a
  // DOM event). Never re-installs listeners.
  useIsoLayoutEffect(() => {
    if (!open) {
      refreshMountedRef.current = null;
      return;
    }
    if (refreshMountedRef.current !== true) {
      refreshMountedRef.current = true;
      return;
    }
    syncObservedRef.current?.();
    scheduleRef.current?.();
  }, [refreshKey, open]);
}
