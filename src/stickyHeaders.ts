"use client";

/**
 * Visual-only sticky category/group header shadow state.
 *
 * Headers wrap their category row in `[data-sticky-header]`; the CSS makes
 * that wrapper sticky and paints an opaque menu-coloured backing. This module
 * keeps `data-stuck` in sync with the owning scroller so the subtle drop
 * shadow is shown ONLY while a header is actually pinned (not at rest in
 * normal flow). Geometry, row order and keyboard order are untouched.
 *
 * One observer covers every scroll root shape (SearchMenu scroller,
 * DropdownMenu inner items scroller / root content, DropdownSubmenu card) —
 * wheel, touch, coarse iPad scrolling and programmatic keyboard reveals all
 * fire scroll; ResizeObserver catches height changes (footer/rows) and a
 * childList MutationObserver catches accordion/filter/rows re-rendering.
 */

const STICKY_HEADER_SELECTOR = '[data-sticky-header]';

/** Mark each sticky header inside `scroller` with `data-stuck` while pinned. */
export function syncStuckStickyHeaders(scroller: HTMLElement): void {
  const headers = scroller.querySelectorAll<HTMLElement>(STICKY_HEADER_SELECTOR);
  if (headers.length === 0) return;
  const cs = getComputedStyle(scroller);
  const contentTop = scroller.getBoundingClientRect().top + scroller.clientTop + (parseFloat(cs.paddingTop) || 0);
  const scrolled = scroller.scrollTop > 0;
  /* Only the ACTIVE topmost pinned header carries data-stuck: later DOM
     headers paint on top of earlier ones at the same sticky top, so the last
     pinned header (in DOM order) is the visible top category. Earlier pinned
     headers lose the shadow — shadows never stack, and an incoming header's
     opaque backing covers the previous header's shadow as it reaches the top. */
  let active: HTMLElement | null = null;
  for (const header of headers) {
    const style = getComputedStyle(header);
    const pinnedTop = contentTop + (parseFloat(style.top) || 0);
    const rect = header.getBoundingClientRect();
    /* Sticky headers clamp their top edge at `pinnedTop`; a header resting
       below it is still in flow (not stuck — no shadow). */
    const stuck = scrolled && style.position === 'sticky'
      && rect.width > 0 && rect.height > 0
      && rect.top <= pinnedTop + 1;
    if (stuck) {
      if (active) active.removeAttribute('data-stuck');
      active = header;
    } else {
      header.removeAttribute('data-stuck');
    }
  }
  if (active) active.setAttribute('data-stuck', '');
}

/** Observe one scroll root; returns the cleanup. */
export function observeStuckStickyHeaders(scroller: HTMLElement): () => void {
  const sync = () => syncStuckStickyHeaders(scroller);
  sync();
  scroller.addEventListener('scroll', sync, { passive: true });
  let raf = 0;
  const schedule = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      sync();
    });
  };
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
  ro?.observe(scroller);
  const mo = typeof MutationObserver !== 'undefined'
    ? new MutationObserver(schedule)
    : null;
  mo?.observe(scroller, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
  /* Post-layout pass catches a pre-scrolled open / layout-derived scrollTop
     without waiting for the first scroll event. */
  schedule();
  return () => {
    scroller.removeEventListener('scroll', sync);
    if (raf) cancelAnimationFrame(raf);
    ro?.disconnect();
    mo?.disconnect();
    for (const header of scroller.querySelectorAll<HTMLElement>(`${STICKY_HEADER_SELECTOR}[data-stuck]`)) {
      header.removeAttribute('data-stuck');
    }
  };
}
