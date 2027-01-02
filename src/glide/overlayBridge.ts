"use client";

/**
 * Glide overlay coordinator — the ONE bridge between the vendored Glide
 * overlay editor and the shared floating positioning engine (`src/floating/`).
 *
 * It is scoped to the active editor and its host (`hostRef`): the vendor
 * editor subscribes only while it is mounted, and calls `coordinate(...)` once
 * per update with a resolver for its live cell bounds.
 *
 * Placement rules (single coordinator, single gap):
 *  - While the visual viewport burst is unsettled, follow the cell only (no
 *    page scroll, no residual clamp) so the editor never races the keyboard.
 *  - Capture the page scroll position + cell anchor while the keyboard is
 *    closed. At the quiet settle, if the keyboard actually shrinks the measured
 *    viewport, reconcile ONLY the page scroller (or nearest scrollable page
 *    container inside a modal boundary) to the minimal absolute target derived
 *    from that pre-keyboard anchor and the final visible height. This also
 *    corrects a UA keyboard auto-scroll of the root (iOS WKWebView may move the
 *    root by far more than needed) without counting or chasing the
 *    visualViewport offset pan, then remeasures the live cell synchronously and
 *    applies the residual above-keyboard clamp in the same update with the
 *    same gap.
 *  - Never scroll the grid's internal `.dvn-scroller`; the reconciliation is a
 *    one-time opening transition correction (never a scroll lock). Only an
 *    actual keyboard occlusion increase (or initial open with the keyboard
 *    already up) arms a reveal; pure visualViewport pan/pinch reanchors without
 *    unlocking the clamp or re-arming.
 */
import type { RefObject } from 'react';
import {
  clientRectToLocal,
  measureFloatingSpace,
  type ClientRectLike,
  type LocalRect,
} from '../floating/space';
import { observeFloatingViewport } from '../floating/observe';
import { touchViewport } from '../floating/focusScroll';
import {
  GLIDE_KEYBOARD_MARGIN_PX,
  keyboardOcclusion,
  keyboardPageScrollTarget,
} from './keyboardReveal';

export interface GlideClientRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GlideOverlayPlacement {
  /** Live cell rect in client coords AFTER any coordinated page scroll. */
  client: GlideClientRect;
  /** Final editor box in the overlay layer's local CSS px. */
  local: LocalRect;
  /** Visible visual viewport in the same layer-local space. */
  viewport: LocalRect;
}

export interface GlideOverlayBridge {
  /** The single gap between the editor and the measured visible edge. */
  gap: number;
  /** Active-editor viewport/scroll subscription; returns cleanup. */
  observe(onChange: () => void): () => void;
  /** Coordinate placement for the open editor (see module comment). */
  coordinate(readTarget: () => GlideClientRect | null | undefined): GlideOverlayPlacement | null;
}

const MODAL_BOUNDARY_SELECTOR = '[role="dialog"], [aria-modal="true"], [data-modal-stack], dialog[open]';
/* Explicit keyboard viewport page (kit KeyboardViewportPage): its clientHeight
   follows the measured visible viewport while the layout-height page stays
   inside, so it owns the real page scroll range even before that range exists.
   Respect modal bounds: a boundary between host and this ancestor blocks it. */
const KEYBOARD_VIEWPORT_PAGE_SELECTOR = '[data-keyboard-viewport-page]';
/** Wait for the visualViewport keyboard burst to settle before scrolling once. */
const VIEWPORT_QUIET_MS = 120;

function finiteRect(rect: GlideClientRect | null | undefined): GlideClientRect | null {
  if (!rect) return null;
  const { x, y, width, height } = rect;
  if (![x, y, width, height].every(Number.isFinite) || width <= 0 || height <= 0) return null;
  return { x, y, width, height };
}

function isScrollableY(el: HTMLElement, win: Window): boolean {
  const overflowY = win.getComputedStyle(el).overflowY;
  return (overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 1;
}

function clampScrollTop(el: HTMLElement, delta: number): boolean {
  const max = Math.max(0, el.scrollHeight - el.clientHeight);
  const current = Number.isFinite(el.scrollTop) ? el.scrollTop : 0;
  const next = Math.min(max, Math.max(0, current + delta));
  if (Math.abs(next - current) < 0.5) return false;
  el.scrollTop = next;
  return true;
}

/**
 * Resolve the page's own scroll container for `host`: the nearest scrollable
 * ancestor up to a modal boundary, otherwise the document scroller when no
 * modal/dialog boundary or scroll lock is involved. Never returns the grid's
 * internal `.dvn-scroller` or any descendant scroller. Returns null for a
 * locked modal boundary.
 */
export function findPageScrollContainer(host: HTMLElement): HTMLElement | null {
  const doc = host.ownerDocument;
  const win = doc?.defaultView ?? null;
  if (!doc || !win) return null;

  let ancestor = host.parentElement;
  let firstScrollable: HTMLElement | null = null;
  let explicit: HTMLElement | null = null;
  let crossedModalBoundary = false;
  while (ancestor && ancestor !== doc.body && ancestor !== doc.documentElement) {
    const matches = typeof ancestor.matches === 'function' ? (sel: string) => ancestor!.matches(sel) : () => false;
    if (explicit === null && matches(KEYBOARD_VIEWPORT_PAGE_SELECTOR)) explicit = ancestor;
    if (firstScrollable === null && isScrollableY(ancestor, win)) firstScrollable = ancestor;
    if (matches(MODAL_BOUNDARY_SELECTOR)) {
      // Locked modal boundary: never fall through to the page behind it.
      crossedModalBoundary = true;
      break;
    }
    ancestor = ancestor.parentElement;
  }
  /* A nearer real page/content scroll container wins (e.g. an embedded
     demo's own scrolling pane); otherwise the explicit keyboard viewport page
     is preferred even before it has scroll range, ahead of the document root. */
  if (firstScrollable !== null) return firstScrollable;
  if (explicit !== null) return explicit;
  if (crossedModalBoundary) return null;
  if (typeof host.closest === 'function' && host.closest(MODAL_BOUNDARY_SELECTOR)) return null;
  if (doc.body?.hasAttribute?.('data-scroll-locked')) return null;
  if (doc.querySelector?.(MODAL_BOUNDARY_SELECTOR)) return null;

  return (doc.scrollingElement ?? doc.documentElement ?? doc.body) as HTMLElement | null;
}

function scrollContainerMax(el: HTMLElement): number {
  return Math.max(0, el.scrollHeight - el.clientHeight);
}

/**
 * Scroll the page's own scroll container by `delta` CSS px: the nearest
 * scrollable ancestor of `host` up to a modal boundary, otherwise the document
 * scroller when no modal/dialog boundary or scroll lock is involved. Never
 * touches the grid's internal `.dvn-scroller` or any descendant scroller.
 */
export function scrollPageToReveal(host: HTMLElement, delta: number): boolean {
  if (!Number.isFinite(delta) || delta < 0.5) return false;
  const container = findPageScrollContainer(host);
  if (!container) return false;
  if (scrollContainerMax(container) <= 0.5) return false;
  return clampScrollTop(container, delta);
}

/** A touch editor belongs to the grid's positioned host inside the dialog.
 * This keeps the input in the focus scope and moves it with the modal body. */
export function mountModalGridLayer(host: HTMLElement): HTMLElement {
  const layer = host.ownerDocument.createElement('div');
  layer.setAttribute('data-glide-overlay-layer', '');
  layer.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:2';
  host.appendChild(layer);
  return layer;
}

export function createGlideOverlayBridge(
  layer: HTMLElement,
  hostRef?: RefObject<HTMLElement | null>,
): GlideOverlayBridge {
  const doc = layer.ownerDocument;
  const win = doc?.defaultView ?? null;
  let settled = true;
  const touch = touchViewport(win);
  const pinToDocument = touch && !layer.closest?.('[data-modal-stack]');
  let anchor: GlideClientRect | undefined;
  let pendingReveal = false;
  let lastOcclusion = 0;
  let quietTimer = 0;
  const OCCLUSION_TOLERANCE = 1;
  /* Pre-keyboard page position + anchor captured while no keyboard inset is
     active. The keyboard opening transition may make WebKit auto-scroll the
     root by a large amount; at settle we reconcile once against this anchor. */
  let baseline: {
    local: LocalRect;
    scroll: number;
    rootScroll: number;
    container: HTMLElement | null;
    layoutHeight: number;
  } | null = null;
  const initialLayoutHeight = win?.innerHeight ?? 0;

  /* Keyboard occlusion in client CSS px: layout height adjusted for pinch
     zoom minus the measured visible height converted back to client px
     (layer-local × layer scale). Offset panning never changes it; pure pinch
     keeps it ~0. */
  const occlusionOf = (space: ReturnType<typeof measureFloatingSpace>): number => {
    if (!win || touch) return 0;
    const zoom = win.visualViewport?.scale ?? 1;
    const visible = space.viewport.height * space.scale.y;
    const currentLayout = win.innerHeight;
    /* iOS WKWebView can shrink the layout viewport itself (innerHeight matches
       the visible height) when a fixed/full-screen page gets keyboard-focused;
       the current-height formula would then report zero inset. Fall back to the
       pre-keyboard layout height on touch/panned viewports only, so an ordinary
       desktop window resize is not mistaken for a keyboard. */
    const layoutBaseline = baseline?.layoutHeight ?? initialLayoutHeight;
    let layoutHeight = currentLayout;
    if (layoutBaseline > currentLayout + 0.5) {
      const coarse = typeof win.matchMedia === 'function' && win.matchMedia('(pointer: coarse)').matches;
      const panned = Math.abs(win.visualViewport?.offsetTop ?? 0) > 0.5;
      if (coarse || panned) layoutHeight = layoutBaseline;
    }
    return keyboardOcclusion(layoutHeight, visible, zoom);
  };
  const occlusionNow = (): number => (win ? occlusionOf(measureFloatingSpace(layer)) : 0);

  return {
    gap: GLIDE_KEYBOARD_MARGIN_PX,

    observe(onChange: () => void): () => void {
      if (!doc || !win) return () => {};
      lastOcclusion = occlusionNow();
      settled = true;
      /* Initial open with the keyboard already up arms one reveal. */
      pendingReveal = lastOcclusion > OCCLUSION_TOLERANCE;

      const onViewportEvent = () => {
        if (!win) return;
        const occlusion = occlusionNow();
        const diff = occlusion - lastOcclusion;
        if (diff > OCCLUSION_TOLERANCE) {
          /* Actual keyboard occlusion increase: wait for the burst to settle,
             then apply one reveal for the final height. */
          lastOcclusion = occlusion;
          settled = false;
          if (quietTimer) win.clearTimeout(quietTimer);
          quietTimer = win.setTimeout(() => {
            quietTimer = 0;
            settled = true;
            pendingReveal = true;
            onChange();
          }, VIEWPORT_QUIET_MS);
          onChange();
          return;
        }
        if (diff < -OCCLUSION_TOLERANCE) {
          /* Keyboard closing: reanchor, never scroll or arm a reveal. */
          lastOcclusion = occlusion;
          settled = true;
          pendingReveal = false;
          if (quietTimer) {
            win.clearTimeout(quietTimer);
            quietTimer = 0;
          }
          onChange();
          return;
        }
        /* Same occlusion (caret flash, pure pan/scroll of the visual viewport,
           pure pinch): reanchor only. Never drop an active clamp, never rearm. */
        lastOcclusion = occlusion;
        onChange();
      };

      const stopViewport = observeFloatingViewport(win, doc, {
        onChange: onViewportEvent,
        ignoreScrollTarget: () => true,
      });

      /* Follow the cell on manual grid/page scroll; never resumes a keyboard
         burst or re-arms the reveal. */
      const onScroll = (event: Event) => {
        if (anchor && event.target !== doc && (event.target as Element)?.contains?.(hostRef?.current ?? null)) {
          anchor = undefined;
        }
        if (quietTimer) return;
        onChange();
      };
      doc.addEventListener('scroll', onScroll, true);

      return () => {
        anchor = undefined;
        if (quietTimer) win.clearTimeout(quietTimer);
        quietTimer = 0;
        settled = true;
        pendingReveal = false;
        doc.removeEventListener('scroll', onScroll, true);
        stopViewport();
      };
    },

    coordinate(readTarget: () => GlideClientRect | null | undefined): GlideOverlayPlacement | null {
      if (!win) return null;
      // Safari pans toward a document position. Reproject that position while
      // the keyboard opens. A modal-local layer already travels with its cell.
      if (pinToDocument) {
        const root = doc.documentElement.getBoundingClientRect();
        if (!anchor) {
          const cell = finiteRect(readTarget());
          if (!cell) return null;
          anchor = { ...cell, x: cell.x - root.left, y: cell.y - root.top };
        }
        const client = { ...anchor, x: anchor.x + root.left, y: anchor.y + root.top };
        const space = measureFloatingSpace(layer);
        return { client, local: clientRectToLocal(client, space.origin, space.scale), viewport: space.viewport };
      }
      let client = finiteRect(readTarget());
      if (!client) return null;
      let space = measureFloatingSpace(layer);
      let viewport = space.viewport;
      let inset = occlusionOf(space) > OCCLUSION_TOLERANCE;

      if (!settled) {
        /* Follow the cell only while the keyboard is still animating. */
        return {
          client,
          local: clientRectToLocal(client, space.origin, space.scale),
          viewport,
        };
      }

      if (!inset && !pendingReveal) {
        const host = hostRef?.current ?? null;
        const container = host ? findPageScrollContainer(host) : null;
        const rootScroller = (doc.scrollingElement ?? doc.documentElement ?? doc.body) as HTMLElement | null;
        baseline = {
          local: clientRectToLocal(client, space.origin, space.scale),
          scroll: container && Number.isFinite(container.scrollTop) ? container.scrollTop : 0,
          rootScroll: rootScroller && Number.isFinite(rootScroller.scrollTop) ? rootScroller.scrollTop : 0,
          container,
          layoutHeight: win.innerHeight,
        };
      }

      if (pendingReveal) {
        pendingReveal = false;
        // A zoomed browser already pans to focus. Replaying the page scroll
        // fights that pan. Only the local editor clamp below may move.
        if (inset && (win.visualViewport?.scale ?? 1) <= 1) {
          const host = hostRef?.current ?? null;
          const container = host ? findPageScrollContainer(host) : null;
          const localNow = clientRectToLocal(client, space.origin, space.scale);
          const anchor = baseline?.local ?? localNow;
          const baseScroll = baseline && baseline.container === container
            ? baseline.scroll
            : container && Number.isFinite(container.scrollTop) ? container.scrollTop : 0;
          const rootScroller = (doc.scrollingElement ?? doc.documentElement ?? doc.body) as HTMLElement | null;
          let remeasure = false;
          if (container) {
            /* When the real keyboard viewport page owns the scroll range, iOS
               WKWebView may already have auto-scrolled the root by the keyboard
               inset. Take ownership once: put the root back at its pre-keyboard
               position so only the page scrollport moves the content. */
            const pageOwnsScroll = container !== rootScroller
              && typeof container.matches === 'function'
              && container.matches(KEYBOARD_VIEWPORT_PAGE_SELECTOR);
            if (pageOwnsScroll && rootScroller) {
              const rootTarget = baseline?.rootScroll ?? 0;
              if (Math.abs((Number.isFinite(rootScroller.scrollTop) ? rootScroller.scrollTop : 0) - rootTarget) >= 0.5) {
                rootScroller.scrollTop = rootTarget;
                if (typeof win.scrollTo === 'function' && Math.abs(win.scrollY - rootTarget) >= 0.5) {
                  win.scrollTo(win.scrollX, rootTarget);
                }
                remeasure = true;
              }
            }
            /* At normal scale reconcile the browser's temporary focus pan. */
            const target = keyboardPageScrollTarget({
              baselineScroll: baseScroll,
              anchor: { y: anchor.y, height: anchor.height },
              viewport: { ...viewport, y: 0 },
              maxScroll: scrollContainerMax(container),
              scaleY: space.scale.y,
            });
            const current = Number.isFinite(container.scrollTop) ? container.scrollTop : 0;
            if (Math.abs(target - current) >= 0.5) {
              container.scrollTop = target;
              remeasure = true;
            }
            if (remeasure) {
              /* Remeasure the live cell synchronously BEFORE the residual clamp
                 in the same update (page scroll moved the grid/origin). */
              client = finiteRect(readTarget()) ?? client;
              space = measureFloatingSpace(layer);
              viewport = space.viewport;
              inset = occlusionOf(space) > OCCLUSION_TOLERANCE;
            }
          }
          /* Re-anchor after the one reveal so any later viewport/occlusion
             event keeps following from where the page actually ended up. */
          const postLocal = clientRectToLocal(client, space.origin, space.scale);
          baseline = {
            local: postLocal,
            scroll: container && Number.isFinite(container.scrollTop) ? container.scrollTop : 0,
            rootScroll: rootScroller && Number.isFinite(rootScroller.scrollTop) ? rootScroller.scrollTop : 0,
            container,
            layoutHeight: baseline?.layoutHeight ?? initialLayoutHeight,
          };
        }
      }

      const local = clientRectToLocal(client, space.origin, space.scale);
      let x = local.x;
      let y = local.y;
      if (inset) {
        const gap = GLIDE_KEYBOARD_MARGIN_PX;
        if (local.width <= Math.max(0, viewport.width - gap * 2)) {
          const minX = viewport.x + gap;
          const maxX = viewport.x + viewport.width - local.width - gap;
          x = Math.min(Math.max(x, minX), maxX);
        }
        /* Upward residual only: keeps the editor above the keyboard when the
           page cannot scroll further; never pulls it down (no reverse/top). */
        if (local.height <= Math.max(0, viewport.height - gap * 2)) {
          const maxY = viewport.y + viewport.height - local.height - gap;
          y = Math.min(y, maxY);
        }
      }
      return { client, local: { x, y, width: local.width, height: local.height }, viewport };
    },
  };
}
