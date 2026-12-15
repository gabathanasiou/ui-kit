"use client";
import { useLayoutEffect, useRef, type RefObject } from 'react';
import { computePosition, offset, flip, shift, size } from '@floating-ui/react-dom';
import { useCurrentWindow } from './popout';
import { visualViewportBox, safeAreaInsets } from './menuMetrics';

/**
 * THE dropdown/panel positioner — one engine for every floating menu surface
 * (kit DropdownMenu, app DropdownPanel, entity/select/autocomplete panels).
 *
 * The viewport is the VISUAL viewport: on iPad the software keyboard shrinks
 * and pans it without touching the layout viewport, so `innerWidth/Height`
 * (and a fixed element's CSS `bottom`) are the wrong bounds. Every decision —
 * flip, clamp, height cap — uses `visualViewport.offsetLeft/offsetTop/width/
 * height` expressed in layout-viewport coordinates (the same space as
 * `getBoundingClientRect`). Position is written as top/left only.
 *
 * Placement mirrors floating-ui's canonical `flip` → `shift` → `size` chain:
 *  1. measure the panel's natural content height (ignoring the last clamp);
 *  2. `flip` opens below when it fits, above when that fits, and picks the
 *     roomier side (`bestFit`) when neither does;
 *  3. `shift` slides it horizontally into view;
 *  4. `size` caps the height to the room left on the chosen side, never below
 *     `minHeight`.
 *
 * Re-measures on: page/modal scrolls (capture — a panel's OWN scroller is
 * ignored), window resize, visualViewport resize/scroll (keyboard), and
 * panel/content resize (filtering, list growth).
 */

export interface DropdownPanelPos {
  /** Layout-viewport coordinates (same space as `getBoundingClientRect`). */
  top: number;
  left: number;
  /** Final height cap for the panel, px. */
  maxH: number;
  /** The side the panel actually opened on, after flipping. */
  side: 'top' | 'bottom';
  ready: true;
}

export interface UseDropdownPositionOptions {
  anchorRef: RefObject<HTMLElement | null>;
  panelRef: RefObject<HTMLElement | null>;
  open: boolean;
  /** The scrolling content element inside the panel when the panel itself is
   *  not the scroller (DropdownPanel wraps one). Natural height is measured
   *  from here. Defaults to the panel. */
  contentRef?: RefObject<HTMLElement | null>;
  /** A one-shot anchor rectangle override (left/top/width/height). SearchMenu
   *  measures its FINAL expanded box before the width morph starts and keeps
   *  this set for the morph duration; the panel then sits at the destination
   *  while the trigger animates. Null/absent = use the live anchor rect. */
  anchorRectRef?: RefObject<{ left: number; top: number; width: number; height: number } | null>;
  /** Distance between the anchor and the panel. Default 4. */
  gap?: number;
  /** Viewport padding kept clear around the panel. Default 8. */
  padding?: number;
  /** Optional per-surface height cap in px (e.g. 256 for compact category
   *  menus). When omitted the panel uses all available room on the chosen
   *  side of the visible viewport (never a fixed 384px ceiling). */
  maxHeight?: number;
  /** Smallest height the panel may be clamped to before it stays usable.
   *  Default 32. */
  minHeight?: number;
  onPosition: (pos: DropdownPanelPos) => void;
}

/** Legacy default ceiling kept for API compatibility. The positioner no
 *  longer applies this as a default cap: surfaces size to the available
 *  visual-viewport room unless they pass an explicit `maxHeight`. */
export const DROPDOWN_MAX_HEIGHT = 384;

/** The visible viewport in layout-viewport coordinates (menuMetrics — the one
 *  source shared with the phone full-width rule). */
const visualBox = visualViewportBox;

export function useDropdownPosition({
  anchorRef,
  panelRef,
  open,
  contentRef,
  anchorRectRef,
  gap = 4,
  padding = 8,
  maxHeight,
  minHeight = 32,
  onPosition,
}: UseDropdownPositionOptions): void {
  const currentWindow = useCurrentWindow();
  const currentWindowRef = useRef(currentWindow);
  currentWindowRef.current = currentWindow;
  const onPositionRef = useRef(onPosition);
  onPositionRef.current = onPosition;

  useLayoutEffect(() => {
    if (!open) return;
    let raf = 0;
    let cancelled = false;

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const update = () => {
      raf = 0;
      if (cancelled) return;
      const win = currentWindowRef.current;
      const anchor = anchorRef.current;
      const panel = panelRef.current;
      if (!win || !anchor || !panel || !panel.isConnected) return;
      const content = contentRef?.current ?? panel;
      const rawBoundary = visualBox(win);
      /* Safe-area rails are part of the usable viewport: on an iPhone in
         landscape one edge sits under the Dynamic Island. The engine never
         places a panel beneath it — same boundary for every surface. */
      const safe = safeAreaInsets(win.document);
      const boundary = {
        x: rawBoundary.x + safe.left,
        y: rawBoundary.y + safe.top,
        width: Math.max(0, rawBoundary.width - safe.left - safe.right),
        height: Math.max(0, rawBoundary.height - safe.top - safe.bottom),
      };
      /* No fixed default ceiling (RM-429 follow-up): an uncapped surface may
         grow to the room available on the chosen side of the visual viewport;
         `size` below still clamps it to that room. Explicit per-surface caps
         (maxMenuHeight / maxHeight props) keep winning. */
      const cap = maxHeight ?? Number.POSITIVE_INFINITY;
      const floor = Math.min(minHeight, cap);

      /* Natural content height. `scrollHeight` reports the FULL content even
         while a max-height clamps the panel — never lift the clamp to
         measure: mutating the rendered height re-triggers the ResizeObserver
         and loops. `chrome` is the panel's non-scrolling furniture (padding,
         search box, commit hint). */
      const chrome = Math.max(0, panel.offsetHeight - content.offsetHeight);
      const natural = Math.max(floor, Math.ceil(content.scrollHeight + chrome));
      const needed = Math.min(natural, cap);
      panel.style.maxHeight = `${needed}px`;

      let finalH = needed;
      const override = anchorRectRef?.current;
      const reference = override
        ? {
            getBoundingClientRect: () => ({
              left: override.left,
              top: override.top,
              width: override.width,
              height: override.height,
              right: override.left + override.width,
              bottom: override.top + override.height,
              x: override.left,
              y: override.top,
              toJSON: () => {},
            } as DOMRect),
          }
        : anchor;
      computePosition(reference, panel, {
        strategy: 'fixed',
        placement: 'bottom-start',
        middleware: [
          offset(gap),
          flip({ boundary, padding, fallbackStrategy: 'bestFit' }),
          shift({ boundary, padding, mainAxis: false }),
          size({
            boundary,
            padding,
            apply({ availableHeight }) {
              finalH = Math.max(floor, Math.floor(Math.min(cap, availableHeight)));
              panel.style.maxHeight = `${finalH}px`;
            },
          }),
        ],
      }).then(({ x, y, placement }) => {
        if (cancelled) return;
        // A hidden/detached anchor (a field inside an unmounted or
        // zero-layout container) makes floating-ui return NaN. Keep the last
        // good position instead of writing `left: NaN`.
        if (!Number.isFinite(x) || !Number.isFinite(y)) return;
        onPositionRef.current({
          top: Math.round(y),
          left: Math.round(x),
          maxH: finalH,
          side: placement.startsWith('top') ? 'top' : 'bottom',
          ready: true,
        });
      });
    };

    update();

    const win = currentWindowRef.current;
    const doc = win?.document ?? null;
    const vv = win?.visualViewport ?? null;
    const onViewportChange = () => schedule();
    /* A fixed panel cannot move when its own list scrolls — its height cap is
       driven by `size` and the ResizeObserver below. Repositioning on that
       scroll only bought a forced layout (`scrollHeight`), a full
       computePosition and a React render per frame on iPad. Page/modal
       scrolls still reposition: the anchor genuinely moves there. */
    const onScroll = (e: Event) => {
      const target = e.target as Node | null;
      if (target && (panelRef.current?.contains(target) || contentRef?.current?.contains(target))) return;
      schedule();
    };
    vv?.addEventListener('resize', onViewportChange);
    vv?.addEventListener('scroll', onViewportChange);
    win?.addEventListener('resize', onViewportChange);
    doc?.addEventListener('scroll', onScroll, { capture: true, passive: true });
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onViewportChange);
      /* The ANCHOR too: a morphing trigger (a collapsing `Button`, the
         SearchMenu width morph) grows/moves as the menu opens — its open state
         reveals the label. Measuring only the panel left the menu anchored to
         the pre-reveal box (wrong x on a right-aligned toolbar). The observer
         re-runs computePosition on every layout frame of the reveal. */
      if (anchorRef.current) ro.observe(anchorRef.current);
      if (panelRef.current) ro.observe(panelRef.current);
      if (contentRef?.current) ro.observe(contentRef.current);
    }
    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      vv?.removeEventListener('resize', onViewportChange);
      vv?.removeEventListener('scroll', onViewportChange);
      win?.removeEventListener('resize', onViewportChange);
      doc?.removeEventListener('scroll', onScroll, { capture: true });
      ro?.disconnect();
    };
  }, [open, anchorRef, panelRef, contentRef, anchorRectRef, gap, padding, maxHeight, minHeight]);
}
