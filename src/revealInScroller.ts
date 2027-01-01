"use client";
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';

/**
 * Opening a surface that already holds a value ("dropdown with a selected
 * thing") is ONE behaviour, shared by every picker in the kit and the apps:
 *
 * 1. The row for the current value is revealed **before the surface's first
 *    paint** — the list is already in place when it becomes visible, exactly
 *    like a native `<select>` popup, which is shown pre-scrolled.
 * 2. The list **never scrolls itself again once the pointer has engaged it**.
 *    A row that moves between mousedown and mouseup is a different node by
 *    click time; the browser then drops the click on the row (the "I have to
 *    click twice" bug).
 * 3. Scrolling is done on the surface's OWN scroll container, never with
 *    `scrollIntoView` — that also scrolls the page / enclosing modal, moving
 *    the surface under the pointer.
 *
 * Use `useRevealRowOnOpen` in a component; `revealRowInScroller` is the
 * DOM-level primitive for one-off keyboard/arrow navigation.
 */

export type RevealBlock = 'nearest' | 'center';

/** The visible box of a scroll container (inside its border, excluding any
 *  horizontal scrollbar), in viewport coordinates. */
function visibleBand(box: HTMLElement): { top: number; bottom: number } {
  const rect = box.getBoundingClientRect();
  /* Sticky pins resolve from the CONTENT-box top (padding-box top + padding);
     using the padding-box top for the visible band missed pinned headers in
     padded root scrollers (.ui-menu carries padding). */
  const padTop = parseFloat(getComputedStyle(box).paddingTop || '0') || 0;
  const top = rect.top + box.clientTop + padTop;
  return { top, bottom: rect.top + box.clientTop + box.clientHeight };
}

/** Bottom edge of the pinned sticky headers covering the top of the visible
 *  band. `row`'s own sticky header is excluded: revealing a category header
 *  must never treat itself as its own occluder (which caused a jump). */
function pinnedOcclusionBottom(
  box: HTMLElement,
  bandTop: number,
  bandBottom: number,
  row: HTMLElement,
): number {
  let bottom = bandTop;
  /* Sticky category headers plus the coarse replace-card Back row (also a
     pinned occluder; a row inside it is excluded via contains(row) below). */
  const headers = box.querySelectorAll<HTMLElement>('[data-sticky-header], [data-submenu-back]');
  for (const header of headers) {
    if (header === row || header.contains(row) || row.contains(header)) continue;
    /* Markers outside a sticky context (e.g. a submenu's group header in an
       inline accordion panel that isn't the scroll root) never occlude. */
    if (getComputedStyle(header).position !== 'sticky') continue;
    const r = header.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) continue;
    /* Pinned: touching the top of the band and still covering part of it. */
    if (r.top <= bandTop + 1 && r.bottom > bandTop) {
      bottom = Math.max(bottom, Math.min(r.bottom, bandBottom));
    }
  }
  return bottom;
}

/** The row's own sticky header wrapper (when the row is a category header). */
function ownStickyHeader(row: HTMLElement, box: HTMLElement): HTMLElement | null {
  const header = row.closest<HTMLElement>('[data-sticky-header]');
  if (!header || !box.contains(header)) return null;
  return getComputedStyle(header).position === 'sticky' ? header : null;
}

/** The nearest ancestor that actually scrolls vertically (the surface's own
 *  list). Null when nothing scrolls — the caller then leaves the page alone. */
function scrollParentOf(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node) {
    if (node.scrollHeight > node.clientHeight) {
      const overflowY = getComputedStyle(node).overflowY;
      if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') return node;
    }
    node = node.parentElement;
  }
  return null;
}

/**
 * Bring `row` into view inside its own scroller.
 *
 * - `nearest` (default): only moves when the row is outside the visible band,
 *   or closer to an edge than its own `scroll-margin-block` (`.ui-item` = 16px)
 *   — the keyboard/arrow case, and the "correct once the panel reports its
 *   final height" pass. A row already inside the band with breathing room
 *   never moves. Pinned sticky headers (`[data-sticky-header]`) are the top
 *   edge of the visible band: a revealed row is never left underneath one.
 *   When the row IS a sticky header, it is never its own occluder (no jump).
 * - `center`: puts the row mid-list — the current-value anchor of a picker.
 *   Centered rows are clamped below any pinned sticky header.
 *
 * Never scrolls the page or an enclosing modal: when no scroller is found the
 * call is a no-op. Pass `scroller` explicitly when the surface owns one and
 * the auto-detection could pick a nested element.
 */
export function revealRowInScroller(
  row: HTMLElement | null | undefined,
  block: RevealBlock = 'nearest',
  scroller?: HTMLElement | null,
): void {
  if (!row) return;
  /* Pinch zoom: never chase automatic reveals while the user pans the page
     (roadmap 452); reconcile when the visual viewport returns to scale 1. */
  const view = row.ownerDocument.defaultView;
  if (view && typeof view.visualViewport?.scale === 'number' && view.visualViewport.scale > 1) return;
  const box = scroller ?? scrollParentOf(row);
  if (!box || !box.contains(row)) return;
  const band = visibleBand(box);
  const stickyHeader = ownStickyHeader(row, box);
  /* Markers use `data-sticky-header`; the row's own sticky header never
     occludes it, and an earlier pinned category sits behind a later header
     (sticky is visual only — a pinned header row is already visible). */
  const occlusion = () =>
    stickyHeader ? band.top : pinnedOcclusionBottom(box, band.top, band.bottom, row);

  if (block === 'center') {
    const r0 = row.getBoundingClientRect();
    box.scrollTop += (r0.top + r0.height / 2) - (band.top + (band.bottom - band.top) / 2);
    /* A centered row must still clear pinned headers (and a small scroller /
       a late-pinning header can move the band while we scroll) — bounded
       settle so sticky edges never loop. */
    for (let i = 0; i < 3; i++) {
      const r = row.getBoundingClientRect();
      const occluded = occlusion();
      if (r.top < occluded - 0.5) box.scrollTop -= occluded - r.top;
      else if (r.bottom > band.bottom + 0.5) box.scrollTop += r.bottom - band.bottom;
      else break;
    }
    return;
  }
  /* Honour the row's `scroll-margin-block` (`.ui-item` = 16px): a row revealed
     FLUSH against the panel edge reads as clipped, and the next row becomes a
     sliver under it. The margin is the same breathing room `scrollIntoView`
     gave us for free — this manual path has to add it. */
  const cs = getComputedStyle(row);
  const marginTop = parseFloat(cs.scrollMarginBlockStart || cs.scrollMarginTop || '0') || 0;
  const marginBottom = parseFloat(cs.scrollMarginBlockEnd || cs.scrollMarginBottom || '0') || 0;

  const measure = () => {
    const r = row.getBoundingClientRect();
    return { r, occluded: occlusion() };
  };
  const { r, occluded } = measure();
  /* A sticky header row already pinned at the top is visible at its natural
     resting place — never scroll it up by its own breathing room (no jump). */
  const pinnedHeaderRow = !!stickyHeader && r.top <= band.top + 1 && r.bottom > band.top;
  let delta = 0;
  if (!pinnedHeaderRow && r.top - marginTop < occluded) {
    delta = r.top - (occluded + marginTop);
  } else if (r.bottom + marginBottom > band.bottom) {
    delta = (r.bottom + marginBottom) - band.bottom;
    /* The minimal scroll must not leave the row's top hidden under a pinned
       header. If it fits below the header, align with its breathing room;
       otherwise keep the top flush below the header. */
    const fits = r.height + marginTop + marginBottom <= band.bottom - occluded;
    const minTop = occluded + (fits ? marginTop : 0);
    if (r.top - delta < minTop) delta = r.top - minTop;
  }
  if (delta === 0) return;
  box.scrollTop += delta;
  /* The pinned header at the top can change as we scroll (next category
     arrives). Re-check and only adjust when a newly pinned header hides the
     row (bounded; scrolling up un-pins a header in one step). */
  for (let i = 0; i < 2; i++) {
    const after = measure();
    const pinned = !!stickyHeader && after.r.top <= band.top + 1 && after.r.bottom > band.top;
    if (!pinned && after.r.top < after.occluded - 0.5) {
      box.scrollTop += after.r.top - after.occluded;
    } else break;
  }
}

export interface RevealRowOnOpenOptions {
  /** The surface is open (or has just mounted, for mount-per-open surfaces). */
  open: boolean;
  /** Resolve the row for the current value. Called on the open edge only. */
  row: () => HTMLElement | null;
  /** 'center' for pickers (the value sits mid-list), 'nearest' for plain
   *  menus (reveal only when it is out of view). Default 'nearest'. */
  block?: RevealBlock;
  /** The surface's own scroll container. Omit to let the row's nearest
   *  scrolling ancestor be used. */
  scroller?: () => HTMLElement | null;
  /** The surface has its FINAL size/position (e.g. `useDropdownPosition`'s
   *  `ready`). One `nearest` correction runs on that frame — a no-op when the
   *  first pass already landed correctly. Omit for synchronously laid-out
   *  surfaces. */
  ready?: boolean;
}

export interface RevealRowOnOpen {
  /** True once the pointer has entered or pressed the surface. */
  engagedRef: RefObject<boolean>;
  /** Wire to the surface's `onPointerEnter`/`onPointerDown`. */
  engage: () => void;
}

/**
 * The "opens with the current value already in view" behaviour. See the
 * module comment: reveal pre-paint, then never move once engaged.
 */
export function useRevealRowOnOpen({
  open,
  row,
  block = 'nearest',
  scroller,
  ready,
}: RevealRowOnOpenOptions): RevealRowOnOpen {
  const engagedRef = useRef(false);
  const wasOpenRef = useRef(false);
  const correctRef = useRef(false);
  // Latest resolvers without re-running the open edge on every render.
  const optsRef = useRef({ row, scroller, block });
  optsRef.current = { row, scroller, block };

  const engage = useCallback(() => { engagedRef.current = true; }, []);

  useLayoutEffect(() => {
    if (!open) {
      wasOpenRef.current = false;
      correctRef.current = false;
      engagedRef.current = false;
      return;
    }
    if (wasOpenRef.current) return;
    wasOpenRef.current = true;
    // Pre-paint: the surface is committed and laid out, but the user has not
    // seen or touched it yet. This is the ONLY scroll of a preselected list.
    const { row: resolve, scroller: resolveScroller, block: mode } = optsRef.current;
    const el = resolve();
    if (!el) return;
    revealRowInScroller(el, mode, resolveScroller?.() ?? null);
    correctRef.current = true;
  }, [open]);

  // One correction on the frame the surface reports its final size (the first
  // layout measured against a placeholder height cap).
  useEffect(() => {
    if (!open || ready !== true || !correctRef.current) return;
    const raf = requestAnimationFrame(() => {
      if (!correctRef.current) return;
      correctRef.current = false;
      if (engagedRef.current) return;
      const { row: resolve, scroller: resolveScroller } = optsRef.current;
      revealRowInScroller(resolve(), 'nearest', resolveScroller?.() ?? null);
    });
    return () => cancelAnimationFrame(raf);
  }, [open, ready]);

  return { engagedRef, engage };
}
