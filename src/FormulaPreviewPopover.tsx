"use client";

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useDropdownPosition, type DropdownPanelPos } from './useDropdownPosition';
import { useFloatingEngineMode, useFloatingSurface, getFloatingLayer } from './floating';
import { useOverlayMorph } from './overlayMorph';
import { useCurrentDocument, usePortalTarget } from './popout';
import { useKitTheme } from './ThemeScope';
import { useCoarseTokens } from './coarseTokens';
import type { FormulaPreview, FormulaPreviewPlacement } from './formulaInputModel';
import type { RefObject } from 'react';

export interface FormulaPreviewContentProps {
  preview: FormulaPreview;
  errorId: string;
  errorIsResult: boolean;
  placement: FormulaPreviewPlacement;
}

/** Shared preview body for the inline below row and the anchored popover. */
export function FormulaPreviewContent({ preview, errorId, errorIsResult, placement }: FormulaPreviewContentProps) {
  const error = preview.error;
  const { formulaBrowser: fb } = useCoarseTokens();
  return (
    <div
      data-formula-preview
      data-formula-error={error ? 'true' : 'false'}
      style={{ fontSize: fb.detailFs }}
      className={placement === 'below'
        ? 'flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 leading-snug'
        : 'flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 leading-snug'}
    >
      {preview.equation && (
        <span className="min-w-0 break-words tabular-nums text-[color:var(--ui-text-muted)]" data-formula-equation>
          {preview.equation.left} {preview.equation.right} → {preview.equation.result}
        </span>
      )}
      <span
        data-formula-result
        {...(errorIsResult ? { id: errorId, role: 'alert' } : {})}
        className={error ? 'min-w-0 break-words font-semibold text-[color:var(--ui-danger-text)]' : 'min-w-0 break-words font-semibold text-[color:var(--ui-text-strong)]'}
      >
        {preview.result}
      </span>
      {error && !errorIsResult && (
        <span id={errorId} role="alert" className="text-[color:var(--ui-danger-text)]">
          {error}
        </span>
      )}
      {preview.detail && (
        <span data-formula-detail className="break-words text-[color:var(--ui-text-muted)]">
          {preview.detail}
        </span>
      )}
    </div>
  );
}

export interface FormulaPreviewPopoverProps {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  preview: FormulaPreview | null;
  errorId: string;
  errorIsResult: boolean;
}

/** Anchored, viewport-clamped preview popover (portal to the current window). */
export function FormulaPreviewPopover({ open, anchorRef, preview, errorId, errorIsResult }: FormulaPreviewPopoverProps) {
  const [pos, setPos] = useState<DropdownPanelPos | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const currentDocument = useCurrentDocument();
  const popoutPortalTarget = usePortalTarget();
  const engineMode = useFloatingEngineMode();
  const floatingLayer = open && engineMode === 'next' && currentDocument ? getFloatingLayer(currentDocument) : null;
  const portalHost = engineMode === 'next'
    ? floatingLayer
    : (popoutPortalTarget ?? currentDocument?.body ?? null);
  const theme = useKitTheme();
  const { formulaBrowser: fb } = useCoarseTokens();
  const maxH = fb.previewMaxHeight;

  useEffect(() => {
    if (!open) setPos(null);
  }, [open]);

  useDropdownPosition({
    anchorRef,
    panelRef,
    open: open && engineMode === 'legacy',
    maxHeight: maxH,
    gap: 10,
    onPosition: setPos,
  });
  useFloatingSurface({
    anchor: anchorRef,
    panelRef,
    layer: floatingLayer,
    open: open && preview !== null && engineMode === 'next',
    maxHeight: maxH,
    gap: 10,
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
    anchor: () => {
      const el = anchorRef.current;
      if (!el || !el.isConnected) return null;
      const r = el.getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    },
    ref: panelRef,
    cloneOnUnmount: false,
  });

  if (!open || !preview || !portalHost) return null;

  return createPortal(
    <div
      ref={morphRef}
      data-mode={preview.error ? theme?.mode : 'dark'}
      data-accent={preview.error ? theme?.accent : 'zinc'}
      data-surface={preview.error ? theme?.surface : undefined}
      data-context={theme?.context}
      style={{
        position: engineMode === 'next' ? 'absolute' : 'fixed',
        top: pos?.top ?? 0,
        left: pos?.left ?? 8,
        width: 'max-content',
        maxWidth: 'min(320px, calc(100vw - 16px))',
        maxHeight: pos?.maxH ?? maxH,
        zIndex: 10001,
        pointerEvents: 'auto',
        visibility: pos?.ready ? 'visible' : 'hidden',
      }}
      className="click-outside-ignore overflow-y-auto scrollbar-custom rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] shadow-2xl"
      data-formula-popover
      onPointerDown={event => event.stopPropagation()}
      onMouseDown={event => { event.preventDefault(); event.stopPropagation(); }}
      onClick={event => event.stopPropagation()}
    >
      <FormulaPreviewContent preview={preview} errorId={errorId} errorIsResult={errorIsResult} placement="popover" />
    </div>,
    portalHost,
  );
}
