"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import type { Placement } from '@floating-ui/react-dom';
import { useCurrentDocument } from '../popout';
import { getFloatingLayer } from './layer';
import {
  useFloatingSurface,
  type FloatingAnchor,
  type FloatingSurfacePosition,
} from './useFloatingSurface';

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
export function FloatingSurface({
  open,
  anchor,
  layer,
  placement = 'bottom-start',
  gap = 4,
  padding = 8,
  maxHeight,
  minHeight = 32,
  refreshKey,
  className,
  style,
  dataAttr,
  children,
}: FloatingSurfaceProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<FloatingSurfacePosition | null>(null);
  const onPosition = useCallback((next: FloatingSurfacePosition) => {
    setPosition(prev => (
      prev
      && prev.left === next.left
      && prev.top === next.top
      && prev.maxH === next.maxH
      && prev.side === next.side
        ? prev
        : next
    ));
  }, []);
  useEffect(() => {
    if (!open) setPosition(null);
  }, [open]);

  const currentDocument = useCurrentDocument();
  const resolvedLayer = layer
    ?? (open && currentDocument ? getFloatingLayer(currentDocument) : null);

  useFloatingSurface({
    open,
    anchor,
    panelRef,
    layer: resolvedLayer,
    placement,
    gap,
    padding,
    maxHeight,
    minHeight,
    refreshKey,
    onPosition,
  });

  if (!open || !resolvedLayer) return null;

  const surfaceStyle: CSSProperties = {
    position: 'absolute',
    left: position?.left ?? 0,
    top: position?.top ?? 0,
    pointerEvents: 'auto',
    visibility: position ? 'visible' : 'hidden',
    ...style,
  };

  return createPortal(
    <div
      ref={panelRef}
      className={className}
      style={surfaceStyle}
      {...(dataAttr ? { [dataAttr]: '' } : {})}
    >
      {children}
    </div>,
    resolvedLayer,
  );
}
