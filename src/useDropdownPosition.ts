"use client";
import { useLayoutEffect, useRef, type RefObject } from 'react';
import { computePosition, offset, flip, shift, size, platform as domPlatform, type Platform } from '@floating-ui/react-dom';
import { useCurrentWindow } from './popout';
import { observeFrame, readFrame } from './frameMetrics';
import type { Frame } from './frameMetrics';
import { setPanelMaxHeightPreservingScroll } from './floating/scroll';
import { observeAnchorMovement } from './floating/observe';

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
  const syncObservedRef = useRef<(() => void) | null>(null);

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
      // Never mix client rects from another window/document.
      if (panel.ownerDocument !== win.document || anchor.ownerDocument !== win.document) return;
      const content = contentRef?.current ?? panel;
      /* One shared frame (frameMetrics): visual viewport offset/size in
         layout coords, safe-area rails intersected instead of double-added,
         zoom scale observable. The engine never places a panel beneath a
         safe rail even when the visual viewport pans away from an edge. */
      const boundary = readFrame(win).usable;
      /* No fixed default ceiling (RM-433 follow-up): an uncapped surface may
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

      let finalH = needed;
      let useNaturalHeight = true;
      // Report the measured natural height to flip/size without ever expanding
      // the live panel (no maxHeight pre-write => no scroll clamp to the top).
      const platform: Platform = {
        ...domPlatform,
        getElementRects: async (args) => {
          const rects = await domPlatform.getElementRects(args);
          if (!useNaturalHeight) return rects;
          return { ...rects, floating: { ...rects.floating, height: needed } };
        },
      };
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
        platform,
        middleware: [
          offset(gap),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          flip({ boundary, padding, crossAxis: false, flipAlignment: false, fallbackStrategy: 'bestFit' }),
          shift({ boundary, padding }),
          size({
            boundary,
            padding,
            apply({ availableHeight }) {
              useNaturalHeight = false;
              finalH = Math.max(floor, Math.floor(Math.min(cap, availableHeight)));
              setPanelMaxHeightPreservingScroll(panel, finalH);
            },
          }),
        ],
      }).then(({ x, y, placement }) => {
        if (cancelled || panelRef.current !== panel) return;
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
    const onViewportChange = (frame?: Frame) => {
      /* Pinch zoom: let the user pan instead of chasing visual viewport
         offsets automatically; reconcile on the baseline frame again. */
      const current = frame ?? (win ? readFrame(win) : null);
      if (current && current.scale > 1) return;
      schedule();
    };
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
    const stopFrame = win ? observeFrame(win, onViewportChange) : () => {};
    doc?.addEventListener('scroll', onScroll, { capture: true, passive: true });
    const anchorMovement = win
      ? observeAnchorMovement(win, () => {
          const anchor = anchorRef.current;
          const currentDoc = currentWindowRef.current?.document;
          return anchor && currentDoc && anchor.ownerDocument === currentDoc ? anchor : null;
        }, schedule)
      : null;
    let ro: ResizeObserver | null = null;
    let observed = new Set<Element>();
    const syncObserved = () => {
      let changed = anchorMovement?.sync() ?? false;
      if (!ro) return changed;
      const currentDoc = currentWindowRef.current?.document;
      if (!currentDoc) return changed;
      const next = new Set<Element>();
      const anchor = anchorRef.current;
      if (anchor && anchor.ownerDocument === currentDoc) next.add(anchor);
      const panel = panelRef.current;
      if (panel && panel.ownerDocument === currentDoc) next.add(panel);
      const content = contentRef?.current;
      if (content && content.ownerDocument === currentDoc) next.add(content);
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
    if (typeof ResizeObserver !== 'undefined') ro = new ResizeObserver(() => schedule());
    /* The ANCHOR too: a morphing trigger (a collapsing `Button`, the
       SearchMenu width morph) grows/moves as the menu opens — its open state
       reveals the label. Measuring only the panel left the menu anchored to
       the pre-reveal box (wrong x on a right-aligned toolbar). Swapped/late
       refs are re-observed after every commit without rebuilding listeners. */
    syncObservedRef.current = () => {
      if (syncObserved()) schedule();
    };
    syncObserved();
    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      stopFrame();
      doc?.removeEventListener('scroll', onScroll, { capture: true });
      anchorMovement?.stop();
      ro?.disconnect();
      observed = new Set();
      if (syncObservedRef.current) syncObservedRef.current = null;
    };
  }, [open, anchorRef, panelRef, contentRef, anchorRectRef, gap, padding, maxHeight, minHeight]);

  useLayoutEffect(() => {
    syncObservedRef.current?.();
  });
}
