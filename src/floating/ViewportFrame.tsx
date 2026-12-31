"use client";

import {
  useEffect,
  useLayoutEffect,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { useCurrentDocument } from '../popout';
import { getFloatingLayer } from './layer';
import { observeFloatingViewport } from './observe';
import { measureFloatingSpace, type LocalRect } from './space';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const EMPTY_VIEWPORT: LocalRect = { x: 0, y: 0, width: 0, height: 0 };

export interface UseViewportFrameResult {
  layer: HTMLElement | null;
  style: CSSProperties;
  viewport: LocalRect;
}

function sameViewport(a: LocalRect, b: LocalRect): boolean {
  return Math.abs(a.x - b.x) < 0.01
    && Math.abs(a.y - b.y) < 0.01
    && Math.abs(a.width - b.width) < 0.01
    && Math.abs(a.height - b.height) < 0.01;
}

/**
 * Reactive absolute box covering the visible visual viewport in layer-local
 * pixels. Re-measures on the same viewport/scroll events as floating surfaces.
 */
export function useViewportFrame(
  layer?: HTMLElement | null,
  padding = 16,
): UseViewportFrameResult {
  const currentDocument = useCurrentDocument();
  const resolvedLayer = layer
    ?? (currentDocument ? getFloatingLayer(currentDocument) : null);
  const [viewport, setViewport] = useState<LocalRect>(EMPTY_VIEWPORT);

  useIsoLayoutEffect(() => {
    if (!resolvedLayer) return;
    const doc = resolvedLayer.ownerDocument;
    const win = doc?.defaultView;
    if (!doc || !win) return;

    let raf = 0;
    let cancelled = false;
    const requestFrame = (cb: FrameRequestCallback): number => {
      if (typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(cb);
      return win.setTimeout(() => cb(Date.now()), 16);
    };
    const cancelFrame = (id: number) => {
      if (typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(id);
      else win.clearTimeout(id);
    };

    const update = () => {
      raf = 0;
      if (cancelled) return;
      const next = measureFloatingSpace(resolvedLayer).viewport;
      setViewport(prev => (sameViewport(prev, next) ? prev : next));
    };
    const schedule = () => {
      if (cancelled || raf) return;
      raf = requestFrame(() => {
        if (!cancelled) update();
      });
    };

    update();
    const stopViewport = observeFloatingViewport(win, doc, { onChange: schedule });
    return () => {
      cancelled = true;
      if (raf) cancelFrame(raf);
      stopViewport();
    };
  }, [resolvedLayer]);

  const style: CSSProperties = {
    position: 'absolute',
    left: viewport.x,
    top: viewport.y,
    width: viewport.width,
    height: viewport.height,
    padding,
    boxSizing: 'border-box',
    visibility: viewport.width > 0 ? 'visible' : 'hidden',
  };

  return { layer: resolvedLayer, style, viewport };
}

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
export function ViewportFrame({
  layer,
  padding = 16,
  className,
  style,
  children,
  ...rest
}: ViewportFrameProps) {
  const frame = useViewportFrame(layer, padding);
  if (!frame.layer) return null;

  const frameStyle: CSSProperties = {
    ...frame.style,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'auto',
    ...style,
  };

  return createPortal(
    <div className={className} style={frameStyle} {...rest}>
      {children}
    </div>,
    frame.layer,
  );
}
