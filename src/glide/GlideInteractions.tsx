"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCurrentDocument, usePortalTarget } from '../popout';
import { useDropdownPosition, type DropdownPanelPos } from '../useDropdownPosition';
import { useFloatingEngineMode, useFloatingSurface, getFloatingLayer } from '../floating';
import { useOverlayMorph } from '../overlayMorph';
import { useKitTheme } from '../ThemeScope';
import { useMenuTokens } from '../menuDensity';
import TouchButton from '../TouchButton';
import {
  summarizeGlideAnnotations,
  type GlideAnnotationSeverity,
  type GlideAnnotationSummary,
  type GlideCellAnnotation,
} from './annotations';

/* Shared DOM annotation summary + anchored overlay (RM-473). The root entry
   can import this file safely: it never pulls the Glide grid runtime. */

const KIND_LABEL: Record<string, string> = {
  validation: 'Validation',
  override: 'Override',
  link: 'Link',
  note: 'Note',
};

function severityClass(severity: GlideAnnotationSeverity): string {
  if (severity === 'error') return 'text-[color:var(--ui-danger-text)]';
  if (severity === 'warning') return 'text-[color:var(--ui-warning-text,var(--ui-text-strong))]';
  return 'text-[color:var(--ui-text-muted)]';
}

/** Shared inline SVG glyph (shape + colour, never colour alone). */
export function GlideAnnotationIcon({
  kind,
  severity,
  size = 14,
}: {
  kind: GlideCellAnnotation['kind'];
  severity: GlideAnnotationSeverity;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  };
  if (kind === 'validation') {
    return (
      <svg {...common}>
        {severity === 'error'
          ? <circle cx="12" cy="12" r="8.5" />
          : <path d="M12 4 20.5 19H3.5Z" />}
        <path d="M12 8.2v4.4" />
        <path d="M12 15.7h.01" />
      </svg>
    );
  }
  if (kind === 'override') {
    return (
      <svg {...common}>
        <path d="M12 3.5 20.5 12 12 20.5 3.5 12Z" />
        <path d="M12 12h.01" />
      </svg>
    );
  }
  if (kind === 'link') {
    return (
      <svg {...common}>
        <circle cx="9" cy="12" r="4.2" />
        <circle cx="15" cy="12" r="4.2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="4" y="5" width="16" height="12" rx="2" />
      <path d="M7.5 9h9M7.5 12.5h6" />
    </svg>
  );
}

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
export function GlideAnnotationSummaryView({
  annotations,
  summary,
  compact = false,
  className = '',
  testId,
}: GlideAnnotationSummaryProps) {
  const computed = useMemo(() => summary ?? summarizeGlideAnnotations(annotations), [summary, annotations]);
  const { meta, menu, glide } = useMenuTokens();
  if (computed.items.length === 0) return null;
  return (
    <ul
      data-glide-annotation-summary=""
      data-testid={testId}
      aria-label={computed.text}
      className={`flex min-w-0 flex-col ${compact ? 'gap-1' : 'gap-1.5'} ${className}`}
    >
      {computed.items.map((item, index) => (
        <li
          key={`${item.kind}:${item.severity}:${item.label}:${index}`}
          data-annotation-kind={item.kind}
          data-annotation-severity={item.severity}
          className="flex min-w-0 items-start gap-1.5"
        >
          <span className={`mt-[1px] shrink-0 ${severityClass(item.severity)}`}>
            <GlideAnnotationIcon kind={item.kind} severity={item.severity} size={compact ? Math.max(12, glide.annotationIcon - 2) : glide.annotationIcon} />
          </span>
          <span className="min-w-0 flex-1">
            <span style={{ fontSize: compact ? meta.mdFs : menu.row.fs }} className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
              <span style={{ fontSize: meta.fs }} className="shrink-0 font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]">
                {KIND_LABEL[item.kind] ?? item.kind}
              </span>
              <span className="min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]">
                {item.label}
              </span>
              {item.count > 1 && (
                <span
                  data-annotation-count={item.count}
                  style={{ fontSize: meta.fs }}
                  className="shrink-0 rounded bg-[var(--ui-card-bg)] px-1 font-semibold tabular-nums text-[color:var(--ui-text-muted)]"
                >
                  ×{item.count}
                </span>
              )}
            </span>
            {item.detail && (
              <span style={{ fontSize: meta.mdFs }} className="mt-0.5 block break-words leading-4 text-[color:var(--ui-text-muted)]">
                {item.detail}
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

export interface GlidePeekOverlayProps {
  open: boolean;
  /** Cell rectangle in VIEWPORT coordinates (Glide's getBounds shape). */
  anchorRect: { left: number; top: number; width: number; height: number } | null;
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
export function GlidePeekOverlay({
  open,
  anchorRect,
  anchorRef,
  label,
  interactive = false,
  onClose,
  children,
  dataAttr = 'data-glide-peek',
  panelRef: externalPanelRef,
  role,
  testId,
  mode,
}: GlidePeekOverlayProps) {
  const [pos, setPos] = useState<DropdownPanelPos | null>(null);
  const localPanelRef = useRef<HTMLDivElement>(null);
  const panelRef = externalPanelRef ?? localPanelRef;
  const closeRef = useRef<HTMLButtonElement>(null);
  const currentDocument = useCurrentDocument();
  const popoutPortalTarget = usePortalTarget();
  const engineMode = useFloatingEngineMode();
  const floatingLayer = open && engineMode === 'next' && currentDocument ? getFloatingLayer(currentDocument) : null;
  const portalHost = engineMode === 'next'
    ? floatingLayer
    : (popoutPortalTarget ?? currentDocument?.body ?? null);
  const theme = useKitTheme();
  const tokens = useMenuTokens();
  const closeBox = tokens.menu.actionButton.box;
  const closeGlyph = tokens.menu.actionButton.glyph;

  const geometryKey = anchorRect
    ? `${anchorRect.left},${anchorRect.top},${anchorRect.width},${anchorRect.height}`
    : '';
  const rectRef = useMemo<React.RefObject<{ left: number; top: number; width: number; height: number } | null>>(
    () => ({ current: anchorRect }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [geometryKey],
  );
  rectRef.current = anchorRect;

  useEffect(() => {
    if (!open) setPos(null);
  }, [open]);
  const wasOpenRef = useRef(open);
  useLayoutEffect(() => {
    if (open && !wasOpenRef.current) setPos(prev => (prev ? null : prev));
    wasOpenRef.current = open;
  }, [open]);

  /* Next engine: virtual anchor re-reads the viewport-space cell rect on
     every update; geometryKey is the explicit refresh key (no proxy ref). */
  const nextAnchor = useCallback(() => {
    const r = rectRef.current;
    return r ? { x: r.left, y: r.top, width: r.width, height: r.height } : null;
  }, [rectRef]);
  useDropdownPosition({
    anchorRef,
    panelRef,
    open: open && engineMode === 'legacy',
    anchorRectRef: rectRef,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: setPos,
  });
  useFloatingSurface({
    anchor: nextAnchor,
    panelRef,
    layer: floatingLayer,
    open: open && anchorRect !== null && engineMode === 'next',
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    refreshKey: geometryKey,
    onPosition: next => setPos({
      top: next.top,
      left: next.left,
      maxH: next.maxH,
      side: next.side === 'top' ? 'top' : 'bottom',
      ready: next.ready,
    }),
  });

  const morphRef = useOverlayMorph<HTMLDivElement>({
    visible: open,
    anchor: () => anchorRect,
    ref: panelRef,
    cloneOnUnmount: false,
  });

  useEffect(() => {
    if (!open || !interactive) return;
    const id = requestAnimationFrame(() => closeRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open, interactive]);

  if (!open || !anchorRect || !portalHost) return null;

  const resolvedRole = role ?? (interactive ? 'region' : 'tooltip');
  const width = Math.min(360, Math.max(180, anchorRect.width));
  return createPortal(
    <div
      ref={morphRef}
      data-mode={mode ?? theme?.mode}
      data-accent={theme?.accent}
      data-surface={theme?.surface}
      data-context={theme?.context}
      data-testid={testId}
      {...{ [dataAttr]: '' }}
      role={resolvedRole}
      aria-label={label}
      style={{
        position: engineMode === 'next' ? 'absolute' : 'fixed',
        top: pos?.top ?? 0,
        left: pos?.left ?? 8,
        width: 'max-content',
        minWidth: Math.min(width, 320),
        maxWidth: 'min(360px, calc(100vw - 16px))',
        maxHeight: pos?.maxH ?? 320,
        zIndex: 10001,
        pointerEvents: interactive ? 'auto' : 'none',
        visibility: pos?.ready ? 'visible' : 'hidden',
      }}
      className="click-outside-ignore flex flex-col overflow-hidden rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] text-[color:var(--ui-text)] shadow-2xl"
      onPointerDown={event => event.stopPropagation()}
      onMouseDown={event => { if (interactive) event.preventDefault(); event.stopPropagation(); }}
      onClick={event => event.stopPropagation()}
    >
      {interactive && (
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5">
          <span style={{ fontSize: tokens.meta.mdFs }} className="min-w-0 truncate font-semibold text-[color:var(--ui-text-strong)]">{label}</span>
          <TouchButton
            ref={closeRef}
            aria-label="Close preview"
            data-glide-peek-close=""
            onClick={() => onClose?.()}
            style={{ width: closeBox, height: closeBox }}
            className="inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]"
          >
            <svg width={closeGlyph} height={closeGlyph} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </TouchButton>
        </div>
      )}
      <div className="scrollbar-custom min-h-0 flex-1 overflow-y-auto px-2.5 py-2">
        {children}
      </div>
    </div>,
    portalHost,
  );
}
