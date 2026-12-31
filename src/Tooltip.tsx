"use client";
import React, { useState, useRef, useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { arrow, autoUpdate, computePosition, flip, offset, shift } from '@floating-ui/react-dom';
import { usePortalTarget, useCurrentDocument } from './popout';
import { useKitTheme } from './ThemeScope';
import { useCoarseScale, coarsePx } from './device';
import {
  clientRectToLocal,
  createLocalPlatform,
  getFloatingLayer,
  measureFloatingSpace,
  useFloatingEngineMode,
} from './floating';
import { observeFloatingViewport } from './floating/observe';

/** Grace before hiding: short enough that the bubble clears as soon as the
 *  pointer leaves, long enough that crossing an adjacent control does not
 *  flicker two tips. The bubble is pointer-events-none, so it can never
 *  swallow a click aimed at the surface under it. */
const HIDE_DELAY_MS = 100;

/* Only ONE bubble may be visible at a time. The hide grace above keeps the
 * previous trigger's tip up while the pointer crosses to the next control, so
 * without a shared claim two bubbles overlap mid-transition. Showing a bubble
 * claims the slot and evicts the current owner immediately. */
type HideTip = () => void;
let claimedTip: HideTip | null = null;

function claimTip(hide: HideTip) {
  if (claimedTip && claimedTip !== hide) claimedTip();
  claimedTip = hide;
}

function releaseTip(hide: HideTip) {
  if (claimedTip === hide) claimedTip = null;
}

/** The accessible name a tooltip lends its trigger, or null when the trigger
 *  already has one (`aria-label`/`title`) or shows its own text — visible
 *  labels must stay part of the accessible name (WCAG label-in-name). Only
 *  icon-only triggers get named, which is exactly the a11y gap tooltips were
 *  hiding — and the name is what stable hooks (e.g. presence anchors) key on.
 *  Pure; unit-tested. */
export function tooltipAriaLabel(children: React.ReactNode, content: string): Record<string, string> {
  if (!content || !React.isValidElement(children)) return {};
  const props = children.props as Record<string, unknown>;
  if (props['aria-label'] || props.title) return {};
  const inner = props.children;
  const hasText = typeof inner === 'string'
    ? inner.trim().length > 0
    : Array.isArray(inner)
      ? inner.some(part => typeof part === 'string' && part.trim().length > 0)
      : false;
  if (hasText) return {};
  const first = content.split('\n')[0].replace(/^•\s*/, '').trim().slice(0, 80);
  return first ? { 'aria-label': first } : {};
}

export type TooltipPlacement = 'top' | 'right' | 'bottom' | 'left';

const OPPOSITE: Record<TooltipPlacement, TooltipPlacement> = {
  top: 'bottom', bottom: 'top', left: 'right', right: 'left',
};

export const Tooltip: React.FC<{ content: string; children: React.ReactNode; placement?: TooltipPlacement }> = ({
  content, children, placement = 'top',
}) => {
  const scale = useCoarseScale();
  const padX = coarsePx(10, 12, scale), padY = coarsePx(6, 6, scale), fs = coarsePx(10, 12, scale);
  const tipStyle = { padding: `${padY}px ${padX}px`, fontSize: fs };
  const portalTarget = usePortalTarget();
  const currentDocument = useCurrentDocument();
  const floatingMode = useFloatingEngineMode();
  const nextFloating = floatingMode === 'next';
  const [show, setShow] = useState(false);
  const floatingLayer = show && nextFloating && currentDocument ? getFloatingLayer(currentDocument) : null;
  const kit = useKitTheme();
  const tipId = useId();
  const [pos, setPos] = useState<{ x: number; y: number; arrowX?: number; arrowY?: number; side: TooltipPlacement } | null>(null);
  /* Render the bubble only after hydration: it stays MOUNTED (hidden) so the
   * trigger's aria-describedby always resolves, but a portal cannot render
   * during SSR. */
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoveringRef = useRef(false);
  const focusedRef = useRef(false);

  useEffect(() => { setMounted(true); }, []);

  const clearCloseTimer = () => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
  };

  /* Stable per-instance identity: the shared claim evicts whichever tip is
   * showing, so the callback must survive re-renders. It drops both interest
   * flags — an evicted tip must not stay pinned when the pointer later leaves. */
  const hideNowRef = useRef<HideTip | null>(null);
  if (!hideNowRef.current) {
    hideNowRef.current = () => {
      clearCloseTimer();
      hoveringRef.current = false;
      focusedRef.current = false;
      setShow(false);
      setPos(null);
      releaseTip(hideNowRef.current!);
    };
  }
  const hideNow = hideNowRef.current;

  const showTip = () => {
    clearCloseTimer();
    setShow(true);
    claimTip(hideNow);
  };

  /* Hide only once BOTH interest signals are gone. A mouse leave (or a blur)
   * starts the grace timer; re-entering the trigger cancels it. */
  const scheduleHide = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      closeTimer.current = null;
      if (!hoveringRef.current && !focusedRef.current) hideNow();
    }, HIDE_DELAY_MS);
  };

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    releaseTip(hideNow);
  }, [hideNow]);

  useEffect(() => {
    if (nextFloating) return;
    const anchor = ref.current, bubble = bubbleRef.current, pointer = arrowRef.current;
    if (!show || !anchor || !bubble || !pointer) return;
    let revision = 0;
    const stop = autoUpdate(anchor, bubble, () => {
      const request = ++revision;
      void computePosition(anchor, bubble, {
        strategy: 'fixed', placement,
        middleware: [
          offset(8),
          flip({ padding: 8, fallbackPlacements: [OPPOSITE[placement]] }),
          shift({ padding: 8 }),
          arrow({ element: pointer, padding: 4 }),
        ],
      }).then(({ x, y, placement: resolved, middlewareData }) => {
        if (request !== revision) return;
        const side = resolved.split('-')[0] as TooltipPlacement;
        setPos({ x, y, side, arrowX: middlewareData.arrow?.x, arrowY: middlewareData.arrow?.y });
      });
    });
    return () => { revision++; stop(); };
  }, [show, mounted, portalTarget, placement, nextFloating]);

  /* Next floating engine: the bubble lives in the document's floating layer and
     positions absolute in the layer's measured local CSS space. All Floating UI
     rets — reference, bubble size, clipping viewport, arrow — are local, so
     zoom/pan/layer transforms cancel through the measurement. */
  useEffect(() => {
    if (!nextFloating) return;
    const anchor = ref.current, bubble = bubbleRef.current, pointer = arrowRef.current;
    if (!show || !anchor || !bubble || !pointer) return;
    const doc = anchor.ownerDocument;
    const win = doc.defaultView;
    if (!win) return;
    const layer = getFloatingLayer(doc);
    if (!layer || !layer.isConnected) return;

    let cancelled = false;
    let raf = 0;
    let run = 0;
    const requestFrame = (cb: FrameRequestCallback): number => {
      if (typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(cb);
      return win.setTimeout(() => cb(Date.now()), 16);
    };
    const cancelFrame = (id: number) => {
      if (typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(id);
      else win.clearTimeout(id);
    };

    const update = () => {
      if (cancelled || !bubble.isConnected) return;
      const space = measureFloatingSpace(layer);
      const anchorRect = anchor.getBoundingClientRect();
      const referenceLocal = clientRectToLocal(
        { left: anchorRect.left, top: anchorRect.top, width: anchorRect.width, height: anchorRect.height },
        space.origin,
        space.scale,
      );
      if (![referenceLocal.x, referenceLocal.y, referenceLocal.width, referenceLocal.height].every(Number.isFinite)) return;
      const reference = {
        getBoundingClientRect: () => ({
          x: referenceLocal.x,
          y: referenceLocal.y,
          left: referenceLocal.x,
          top: referenceLocal.y,
          right: referenceLocal.x + referenceLocal.width,
          bottom: referenceLocal.y + referenceLocal.height,
          width: referenceLocal.width,
          height: referenceLocal.height,
        }),
        contextElement: anchor,
      };
      const platform = createLocalPlatform(space, referenceLocal);
      const token = ++run;
      void computePosition(reference, bubble, {
        strategy: 'absolute', placement, platform,
        middleware: [
          offset(8),
          flip({ padding: 8, fallbackPlacements: [OPPOSITE[placement]] }),
          shift({ padding: 8 }),
          arrow({ element: pointer, padding: 4 }),
        ],
      }).then(({ x, y, placement: resolved, middlewareData }) => {
        if (cancelled || token !== run) return;
        if (!Number.isFinite(x) || !Number.isFinite(y)) return;
        const side = resolved.split('-')[0] as TooltipPlacement;
        setPos({ x, y, side, arrowX: middlewareData.arrow?.x, arrowY: middlewareData.arrow?.y });
      }).catch(() => {
        // A detached bubble/anchor mid-flight keeps the last good position.
      });
    };

    const schedule = () => {
      if (cancelled || raf) return;
      raf = requestFrame(() => {
        raf = 0;
        if (!cancelled) update();
      });
    };

    update();
    const stopViewport = observeFloatingViewport(win, doc, { onChange: schedule });
    const ResizeObserverCtor =
      (win as unknown as { ResizeObserver?: typeof ResizeObserver }).ResizeObserver
      ?? (typeof ResizeObserver !== 'undefined' ? ResizeObserver : undefined);
    let ro: ResizeObserver | null = null;
    if (ResizeObserverCtor) {
      ro = new ResizeObserverCtor(schedule);
      ro.observe(anchor);
      ro.observe(bubble);
    }
    return () => {
      cancelled = true;
      run += 1;
      if (raf) cancelFrame(raf);
      stopViewport();
      ro?.disconnect();
    };
  }, [show, mounted, placement, nextFloating]);

  const arrowStyle: React.CSSProperties = !pos ? {} : pos.side === 'top'
    ? { top: '100%', left: pos.arrowX, borderTopColor: 'var(--ui-tooltip-bg)' }
    : pos.side === 'bottom'
      ? { bottom: '100%', left: pos.arrowX, borderBottomColor: 'var(--ui-tooltip-bg)' }
      : pos.side === 'left'
        ? { left: '100%', top: pos.arrowY, borderLeftColor: 'var(--ui-tooltip-bg)' }
        : { right: '100%', top: pos.arrowY, borderRightColor: 'var(--ui-tooltip-bg)' };

  /* Touch dismissal: iOS keeps the tap's :hover sticky, so without this the
     bubble can outlive the tap that revealed it. Any tap OUTSIDE the trigger
     (and outside the bubble itself) hides it. */
  useEffect(() => {
    if (!show) return undefined;
    const doc = ref.current?.ownerDocument ?? document;
    const onPointerDown = (event: PointerEvent) => {
      const t = event.target as Node | null;
      if (!t) return;
      if (ref.current?.contains(t) || bubbleRef.current?.contains(t)) return;
      hideNow();
    };
    doc.addEventListener('pointerdown', onPointerDown, true);
    return () => doc.removeEventListener('pointerdown', onPointerDown, true);
  }, [show, hideNow]);

  const labelProps = tooltipAriaLabel(children, content);
  const childProps = React.isValidElement(children) ? (children.props as Record<string, unknown>) : null;
  /* Only describe when the tooltip did NOT already become the accessible name
     (otherwise screen readers read the same string twice). A consumer's own
     description always wins. */
  const describedBy = content && Object.keys(labelProps).length === 0 && !childProps?.['aria-describedby']
    ? { 'aria-describedby': tipId }
    : {};
  const trigger = React.isValidElement(children)
    ? React.cloneElement(children as React.ReactElement<Record<string, unknown>>, { ...labelProps, ...describedBy })
    : children;

  const bubble = (
    <div
      ref={bubbleRef}
      id={tipId}
      role="tooltip"
      hidden={!show}
      data-mode="dark"
      data-accent={kit?.accent}
      className={`ui-tooltip ${nextFloating ? 'absolute' : 'fixed'} rounded shadow-xl leading-relaxed border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none`}
      style={nextFloating
        ? {
            ...tipStyle, left: pos?.x ?? 0, top: pos?.y ?? 0, visibility: pos ? 'visible' : 'hidden',
            width: 'max-content', maxWidth: 'min(20rem, 100vw - 16px)', whiteSpace: 'normal', overflowWrap: 'anywhere',
            zIndex: 99999, position: 'absolute' as const,
          }
        : {
            ...tipStyle, left: pos?.x ?? 0, top: pos?.y ?? 0, visibility: pos ? 'visible' : 'hidden',
            width: 'max-content', maxWidth: 'min(20rem, 100vw - 16px)', whiteSpace: 'normal', overflowWrap: 'anywhere', zIndex: 99999,
          }}
    >
      {content.split('\n• ').map((line, i) => (
        <div key={i} className={i > 0 ? 'mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]' : ''}>{line}</div>
      ))}
      <div ref={arrowRef} className="absolute border-4 border-transparent" style={arrowStyle} />
    </div>
  );

  return (
    <div
      ref={ref}
      className="inline-flex"
      onMouseEnter={() => { hoveringRef.current = true; showTip(); }}
      /* Mouse interest ALWAYS ends at the trigger. A click can focus the
         control, but that must not pin its tip over the neighbouring row. */
      onMouseLeave={() => { hoveringRef.current = false; focusedRef.current = false; scheduleHide(); }}
      /* Keyboard parity: focus shows the tooltip, blur hides it (the grace
         timer absorbs iPad's intra-control focus hops). */
      onFocusCapture={(e) => {
        if (e.target === e.currentTarget) return;
        focusedRef.current = true;
        showTip();
      }}
      onBlurCapture={(e) => {
        if (e.relatedTarget && e.currentTarget.contains(e.relatedTarget as Node)) return;
        focusedRef.current = false;
        scheduleHide();
      }}
      /* Escape dismisses without swallowing the key: an open menu/modal above
         still owns it (we never preventDefault, and a consumer that already
         handled it wins). */
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || e.defaultPrevented) return;
        hideNow();
      }}
    >
      {trigger}
      {mounted && createPortal(
        bubble,
        nextFloating
          ? (floatingLayer ?? portalTarget ?? document.body)
          : (portalTarget ?? document.body),
      )}
    </div>
  );
};

export default Tooltip;
