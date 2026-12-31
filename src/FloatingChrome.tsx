"use client";
import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useFloating, autoUpdate, computePosition, offset, flip, shift, type Placement } from '@floating-ui/react-dom';
import { useCurrentWindow } from './popout';
import {
  clientRectToLocal,
  createLocalPlatform,
  getFloatingLayer,
  measureFloatingSpace,
  useFloatingEngineMode,
} from './floating';
import { observeFloatingViewport } from './floating/observe';

// ---- floating editor chrome (block/table-column/column editors) ----------------
// Portals the panel to the current window's body and positions it with Floating
// UI (strategy fixed) against an anchor inside the block card. `flip`/`shift`
// keep it fully inside the viewport (like the context menus); autoUpdate
// repositions it on scroll/resize and as the panel grows (typing, dropdowns).
// The panel's max size is a CONSTANT window fraction (.ui-chrome CSS) — the
// anchor-relative size middleware was removed because it clamped the panel to
// the space on its own side of the anchor (tiny for a panel above a tall card
// scrolled near the viewport top), which made the panel visibly shrink and
// jump on scroll. The panel keeps a stable size and scrolls internally.
// The inline anchor div (`.ui-chrome-anchor`) must sit inside a `position:
// relative` parent — the parent's rect is the anchor.

/** How the anchor rect is interpreted before positioning:
 *  - 'visible' (default): the anchor rect is intersected with the viewport, so
 *    the panel floats against the VISIBLE part of the anchor. A small fully
 *    visible anchor (text block card) is a no-op; a tall scrolled-out anchor
 *    (huge repeat/ribbon card) behaves like a small one — the panel hovers
 *    right above what's on screen instead of clamping to the viewport edge.
 *  - 'rect': the raw anchor rect is used as-is. */
export type AnchorMode = 'visible' | 'rect';

export interface FloatingChromeProps {
  className: string;
  children: React.ReactNode;
  /** External anchor element (e.g. a table column cell). When omitted, an inline
   *  anchor covering the parent is used. */
  reference?: HTMLElement | null;
  /** Which side of the anchor the panel sits on. Default 'top'. */
  placement?: Placement;
  /** Anchor rect interpretation. Default 'visible'. */
  anchorMode?: AnchorMode;
  /** Gap between the anchor and the panel. Default 8. */
  offset?: number;
}

const LegacyFloatingChrome: React.FC<FloatingChromeProps> = ({
  className, children, reference, placement = 'top', anchorMode = 'visible', offset: offsetVal = 8,
}) => {
  const win = useCurrentWindow();
  const { refs, floatingStyles } = useFloating({
    placement,
    strategy: 'fixed',
    // transform: false — positioning via left/top so the panel never becomes
    // a containing block for `position: fixed` descendants (e.g. the token
    // autocomplete popover inside the block editor), which would double-offset
    // them and clip them against the window.
    transform: false,
    middleware: [
      // Clip the anchor rect to the viewport FIRST so every subsequent
      // middleware (offset/flip/shift) positions against the visible part.
      {
        name: 'visibleAnchor',
        fn: (state) => {
          if (anchorMode !== 'visible') return {};
          const win = state.elements.floating.ownerDocument?.defaultView;
          if (!win) return {};
          const r = state.rects.reference;
          const left = Math.max(r.x, 0);
          const top = Math.max(r.y, 0);
          const right = Math.min(r.x + r.width, win.innerWidth);
          const bottom = Math.min(r.y + r.height, win.innerHeight);
          if (right <= left || bottom <= top) return {};
          // Delta between the raw anchor and its visible sub-rect, applied
          // along the placement axis only (perpendicular axis keeps flip/shift
          // in control — the panel still centers over the visible span).
          const alongX = placement === 'left' ? right - (r.x + r.width) : placement === 'right' ? left - r.x : 0;
          const alongY = placement === 'top' ? top - r.y : placement === 'bottom' ? bottom - (r.y + r.height) : 0;
          return { x: state.x + alongX, y: state.y + alongY };
        },
      },
      offset(offsetVal),
      flip({ padding: 8 }),
      shift({ padding: 8 }),
      // Final hard clamp into the viewport. Floating UI's shift measures the
      // panel's *current* DOM rect (one update behind), so a large scroll jump
      // can leave it off-screen next to a scrolled-out reference — this clamp
      // uses the freshly computed coords + measured size and always wins.
      {
        name: 'viewportClamp',
        fn: (state) => {
          const win = state.elements.floating.ownerDocument?.defaultView;
          if (!win) return {};
          const w = state.rects.floating.width;
          const h = state.rects.floating.height;
          const x = Math.max(8, Math.min(state.x, win.innerWidth - w - 8));
          const y = Math.max(8, Math.min(state.y, win.innerHeight - h - 8));
          return { x, y };
        },
      },
    ],
    whileElementsMounted: autoUpdate,
  });

  useLayoutEffect(() => {
    if (reference) refs.setReference(reference);
  }, [reference, refs]);

  return (
    <>
      {!reference && <div ref={refs.setReference} className="ui-chrome-anchor" aria-hidden />}
      {win && createPortal(
        <div
          ref={refs.setFloating}
          className={`ui-chrome ${className}`}
          style={floatingStyles}
          // Portal events bubble through the React tree back to the block card
          // (React re-dispatches them along the source tree), so a click inside
          // the chrome would otherwise select/move the block underneath.
          onMouseDown={e => e.stopPropagation()}
          onClick={e => e.stopPropagation()}
          onDragStart={e => e.preventDefault()}
        >
          {children}
        </div>,
        win.document.body,
      )}
    </>
  );
};

/** Next floating engine: the panel portals into the document's floating layer
 *  and positions absolute in its measured local CSS space. The visibleAnchor,
 *  offset/flip/shift and final hard clamp middleware all run against the
 *  layer-local visible viewport boundary (no raw client coords). transform
 *  stays false — left/top only, so the panel never becomes a containing block
 *  for fixed descendants (token autocomplete popover). */
const NextFloatingChrome: React.FC<FloatingChromeProps> = ({
  className, children, reference, placement = 'top', anchorMode = 'visible', offset: offsetVal = 8,
}) => {
  const win = useCurrentWindow();
  const layer = win ? getFloatingLayer(win.document) : null;
  const inlineAnchorRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  useLayoutEffect(() => {
    if (!layer || !layer.isConnected) return undefined;
    const anchorEl = reference ?? inlineAnchorRef.current;
    const panelEl = panelRef.current;
    if (!anchorEl || !panelEl || !anchorEl.isConnected || !panelEl.isConnected) return undefined;
    const doc = layer.ownerDocument;
    const view = doc.defaultView;
    if (!view) return undefined;

    let cancelled = false;
    let raf = 0;
    let run = 0;
    const requestFrame = (cb: FrameRequestCallback): number => {
      if (typeof view.requestAnimationFrame === 'function') return view.requestAnimationFrame(cb);
      return view.setTimeout(() => cb(Date.now()), 16);
    };
    const cancelFrame = (id: number) => {
      if (typeof view.cancelAnimationFrame === 'function') view.cancelAnimationFrame(id);
      else view.clearTimeout(id);
    };

    const update = () => {
      if (cancelled || !panelEl.isConnected || !anchorEl.isConnected) return;
      const space = measureFloatingSpace(layer);
      const boundary = space.viewport;
      const anchorRect = anchorEl.getBoundingClientRect();
      const referenceLocal = clientRectToLocal(
        { left: anchorRect.left, top: anchorRect.top, width: anchorRect.width, height: anchorRect.height },
        space.origin,
        space.scale,
      );
      if (![referenceLocal.x, referenceLocal.y, referenceLocal.width, referenceLocal.height].every(Number.isFinite)) return;
      if (![boundary.x, boundary.y, boundary.width, boundary.height].every(Number.isFinite)) return;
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
        contextElement: anchorEl,
      };
      const platform = createLocalPlatform(space, referenceLocal);
      const token = ++run;
      void computePosition(reference, panelEl, {
        strategy: 'absolute',
        placement,
        platform,
        middleware: [
          {
            name: 'visibleAnchor',
            fn: (state) => {
              if (anchorMode !== 'visible') return {};
              const r = state.rects.reference;
              const left = Math.max(r.x, boundary.x);
              const top = Math.max(r.y, boundary.y);
              const right = Math.min(r.x + r.width, boundary.x + boundary.width);
              const bottom = Math.min(r.y + r.height, boundary.y + boundary.height);
              if (right <= left || bottom <= top) return {};
              const alongX = placement === 'left' ? right - (r.x + r.width) : placement === 'right' ? left - r.x : 0;
              const alongY = placement === 'top' ? top - r.y : placement === 'bottom' ? bottom - (r.y + r.height) : 0;
              return { x: state.x + alongX, y: state.y + alongY };
            },
          },
          offset(offsetVal),
          flip({ padding: 8 }),
          shift({ padding: 8 }),
          {
            name: 'viewportClamp',
            fn: (state) => {
              const w = state.rects.floating.width;
              const h = state.rects.floating.height;
              const x = Math.max(boundary.x + 8, Math.min(state.x, boundary.x + boundary.width - w - 8));
              const y = Math.max(boundary.y + 8, Math.min(state.y, boundary.y + boundary.height - h - 8));
              return { x, y };
            },
          },
        ],
      }).then(({ x, y }) => {
        if (cancelled || token !== run) return;
        if (!Number.isFinite(x) || !Number.isFinite(y)) return;
        setPos(prev => (prev && prev.left === x && prev.top === y ? prev : { left: x, top: y }));
      }).catch(() => {
        // A detached panel/anchor mid-flight keeps the last good position.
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
    const stopViewport = observeFloatingViewport(view, doc, {
      onChange: schedule,
      ignoreScrollTarget: (target) => {
        const node = target as Node | null;
        return !!(node && (node === panelEl || panelEl.contains(node)));
      },
    });
    const ResizeObserverCtor =
      (view as unknown as { ResizeObserver?: typeof ResizeObserver }).ResizeObserver
      ?? (typeof ResizeObserver !== 'undefined' ? ResizeObserver : undefined);
    let ro: ResizeObserver | null = null;
    if (ResizeObserverCtor) {
      ro = new ResizeObserverCtor(schedule);
      ro.observe(anchorEl);
      ro.observe(panelEl);
    }
    return () => {
      cancelled = true;
      run += 1;
      if (raf) cancelFrame(raf);
      stopViewport();
      ro?.disconnect();
    };
  }, [layer, reference, placement, anchorMode, offsetVal]);

  return (
    <>
      {!reference && <div ref={inlineAnchorRef} className="ui-chrome-anchor" aria-hidden />}
      {win && layer && createPortal(
        <div
          ref={panelRef}
          className={`ui-chrome ${className}`}
          style={{
            position: 'absolute',
            left: pos?.left ?? 0,
            top: pos?.top ?? 0,
            visibility: pos ? 'visible' : 'hidden',
            /* The floating layer is pointer-transparent; the panel re-enables
               pointer events for its controls. */
            pointerEvents: 'auto',
          }}
          onMouseDown={e => e.stopPropagation()}
          onClick={e => e.stopPropagation()}
          onDragStart={e => e.preventDefault()}
        >
          {children}
        </div>,
        layer,
      )}
    </>
  );
};

export const FloatingChrome: React.FC<FloatingChromeProps> = (props) => {
  const mode = useFloatingEngineMode();
  return mode === 'next' ? <NextFloatingChrome {...props} /> : <LegacyFloatingChrome {...props} />;
};

export default FloatingChrome;
