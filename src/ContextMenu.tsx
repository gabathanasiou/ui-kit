"use client";
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import { useMenuTokens } from './menuDensity';
import { useCurrentWindow, usePortalTarget, useCurrentDocument } from './popout';
import { useOverlayMorph } from './overlayMorph';
import { localOverlayPoint, localOverlayViewportBox, readOverlaySpace, useOverlaySpace } from './overlayGeometry';
import {
  clientRectToLocal,
  getFloatingLayer,
  measureFloatingSpace,
  useFloatingEngineMode,
} from './floating';
import { observeFloatingViewport } from './floating/observe';
import { registerOverlayClose } from './overlayRegistry';
import DropdownSubmenu from './DropdownSubmenu';
import { useKitTheme, menuAttributesOf } from './ThemeScope';
import { revealRowInScroller } from './revealInScroller';
import { useCoarseItemTap } from './coarseItemTap';
import { readFrame } from './frameMetrics';
import {
  DropdownThemeContext, DropdownThemeAttrsContext, SubmenuContext, MenuHighlightContext, useMenuHighlight,
  useMenuHighlightState, useMenuKeys, useMenuKeyLock, useMenuWheel, menuItemLabel, useItemSize,
} from './DropdownMenu';
import type { DropdownTheme, MenuHighlightItem } from './DropdownMenu';
import { isGenuineMenuPointerMove, guardRadixClippedHoverFocus, useMenuPointerGuard } from './menuInputGuard';

const MARGIN = 8;
/* Inert document for the legacy overlay-space hook while the next engine is
   active: `readOverlaySpace` bails without probing when the doc has no body.
   Keeps the hook order stable without measuring the old helper in next mode. */
const DISABLED_OVERLAY_DOCUMENT = { body: null } as unknown as Document;

export interface ContextMenuProps {
  open: boolean;
  x: number;
  y: number;
  onClose: () => void;
  children: React.ReactNode;
  containerRef?: React.RefObject<HTMLElement>;
  /** Accessible name for the menu (`role="menu"`). Radix labels content from
   *  its trigger, and this menu's trigger is the hidden full-viewport span —
   *  so without this the name is the empty string. Pass the domain name:
   *  "Scene actions", "Cast member actions". */
  label?: string;
  /** Tokens theme (default `'light'` — context menus anchor on light surfaces).
   *  Pass `'dark'` when the menu opens over dark chrome (the ribbon designer). */
  theme?: DropdownTheme;
  /** Morph from the press point (the modal FLIP language; default true).
   *  prefers-reduced-motion and morph={false} skip it entirely. */
  morph?: boolean;
}

/**
 * Context menu positioned at (x, y) for BOTH desktop right-click and touch
 * long-press (the long-press provider dispatches a synthetic `contextmenu`
 * event). Structurally identical to the kit DropdownMenu — the same Radix
 * primitives + the shared single-highlight/keyboard/key-lock/wheel/morph
 * layers — and its submenus ARE `DropdownSubmenu` (Radix side-placement,
 * portaled: no transformed-ancestor trap, native pointer grace).
 *
 * Press-point anchored and STATIC (it does not follow scrolling); the close
 * morph shrinks back to where the menu was opened.
 */
export const ContextMenu: React.FC<ContextMenuProps> = ({ open, x, y, onClose, children, containerRef, label = 'Context menu', theme: themeProp, morph = true }) => {
  const kit = useKitTheme();
  /* A surface/panel context keeps the menu light/dark and lets the accent
     reach selection/hover; a chrome context uses the full preset. The
     historical default (no scope) stays light — context menus anchor on
     light surfaces. */
  const resolved = themeProp
    ? { theme: themeProp, attrs: { 'data-theme': themeProp } }
    : kit
      ? menuAttributesOf(undefined, kit)
      : { theme: 'light' as const, attrs: { 'data-theme': 'light' as const } };
  const { theme } = resolved;
  const tokens = useMenuTokens();
  const CTX_TEXT_FS = tokens.menu.row.fs;
  const contentElRef = useRef<HTMLDivElement | null>(null);
  const currentWindow = useCurrentWindow();
  const portalTarget = usePortalTarget();
  const currentDocument = useCurrentDocument();
  const floatingMode = useFloatingEngineMode();
  const nextFloating = floatingMode === 'next';
  const floatingLayer = open && nextFloating && currentDocument ? getFloatingLayer(currentDocument) : null;
  /* The Radix portal content mounts in a LATER commit than the open flip —
     the viewport clamp must wait for it (a stale clamp leaves the menu
     cropped at the viewport edge). */
  const [contentReady, setContentReady] = useState(false);
  const [panelHost, setPanelHost] = useState<HTMLElement | null>(null);
  const overlaySpace = useOverlaySpace(
    nextFloating ? null : panelHost,
    nextFloating ? DISABLED_OVERLAY_DOCUMENT : (currentWindow?.document ?? null),
  );
  const [subChain, setSubChain] = useState<string[]>([]);
  const [keyboardOpenedSub, setKeyboardOpenedSub] = useState<string | null>(null);
  const highlight = useMenuHighlightState();
  useMenuPointerGuard(currentWindow?.document ?? null, open ? { x, y } : null);

  /* One open overlay at a time: opening the context menu closes any open
     dropdown first. Also RESET the single-highlight on open: the highlight
     state lives in this component (parents toggle `open` on an always-mounted
     ContextMenu), and a stationary cursor fires no pointerenter for the
     newly-opened menu (Safari never fires enter for elements that appear
     under a still cursor) — without the reset, the previously selected item
     stays lit on every reopen. The same reset DropdownMenu performs with
     initialHighlightIndex. */
  useEffect(() => {
    if (!open) return;
    highlight.setHighlighted(-1, 'keyboard');
    return registerOverlayClose(onClose);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, onClose]);

  /* Capture the press point at OPEN — the parent resets x/y to 0 when it
     clears the state on close, and the close morph's anchor must still point
     at where the menu was opened (never the top-left corner). */
  const pressRef = useRef({ left: x, top: y });
  if (open) pressRef.current = { left: x, top: y };
  const anchor = useCallback(() => ({ left: pressRef.current.left, top: pressRef.current.top, width: 0, height: 0 }), []);

  /* Unmount-driven CLOSE (the panel pattern): the menu vanishes the moment
     the parent clears it — no lingering fade that reads as a delay — and the
     reverse morph plays on a pinned clone shrinking to the press point. */
  const setContentRef = useOverlayMorph({
    visible: true,
    morph,
    anchor,
    cloneOnUnmount: true,
  });

  /* Same wiring as DropdownMenu: keys/wheel/lock handlers attached in the
     composed ref (the content mounts in a later commit than the open flip). */
  const keysHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  const wheelHandlerRef = useRef<(e: WheelEvent) => void>(() => {});
  const lockHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  useMenuKeys(open, highlight, keysHandlerRef);
  /* Keep the lit row inside the panel's own scroller. The highlight is
     DETACHED from focus (the key lock routes arrows from anywhere), so no
     browser behaviour scrolls it — a long menu (scene right-click) used to
     walk the highlight off the bottom edge. */
  useLayoutEffect(() => {
    if (!open || highlight.highlightedIndex < 0 || highlight.pointerDriven) return;
    const content = contentElRef.current;
    revealRowInScroller(
      content?.querySelector<HTMLElement>(`[data-ei="${highlight.highlightedIndex}"]`),
      'nearest',
      content,
    );
  }, [open, highlight.highlightedIndex, highlight.pointerDriven]);
  useMenuWheel(open, wheelHandlerRef);
  useMenuKeyLock(open, highlight, keysHandlerRef, contentElRef, subChain.length > 0, lockHandlerRef);
  const lockDocRef = useRef<Document | null>(null);
  const setComposedRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      node.addEventListener('keydown', keysHandlerRef.current, { capture: true });
      node.addEventListener('wheel', wheelHandlerRef.current as EventListener, { passive: false } as AddEventListenerOptions);
      const doc = node.ownerDocument;
      lockDocRef.current = doc;
      doc.addEventListener('keydown', lockHandlerRef.current, { capture: true });
    } else {
      lockDocRef.current?.removeEventListener('keydown', lockHandlerRef.current, { capture: true });
      lockDocRef.current = null;
    }
    contentElRef.current = node;
    setPanelHost(node?.parentElement ?? null);
    setContentReady(!!node);
    setContentRef(node);
  }, [setContentRef]);

  /* Position at the press point, clamped to the viewport (or container),
     never under a safe-area rail. */
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const [nextPos, setNextPos] = useState<{ left: number; top: number } | null>(null);
  useLayoutEffect(() => {
    if (nextFloating) return;
    if (!open || !contentReady || !contentElRef.current) return;
    /* offsetWidth/offsetHeight are the UNTRANSFORMED layout dims — the open
       morph scales the box (0.94), and clamping with the scaled rect would
       leave the menu overflowing once it settles at full size. */
    const el = contentElRef.current;
    const win = currentWindow ?? null;
    const doc = win?.document ?? el.ownerDocument;
    const host = el.parentElement ?? doc.body;
    const space = readOverlaySpace(host, doc);
    const frame = win ? readFrame(win) : { usable: { x: 0, y: 0, width: 0, height: 0 } };
    /* Boundary in the same client-rect space as the press point + container
       rect (WebKit pinch zoom reports visual-viewport-relative rects); sizes
       and margins are local CSS px, scaled into client px for the compare. */
    const localBoundary = localOverlayViewportBox(space, frame.usable, doc, win);
    const sx = space.scale.x || 1;
    const sy = space.scale.y || 1;
    const boundary = {
      left: space.origin.x + localBoundary.x * sx,
      top: space.origin.y + localBoundary.y * sy,
      right: space.origin.x + (localBoundary.x + localBoundary.width) * sx,
      bottom: space.origin.y + (localBoundary.y + localBoundary.height) * sy,
    };
    const w = el.offsetWidth * sx;
    const h = el.offsetHeight * sy;
    const marginX = MARGIN * sx;
    const marginY = MARGIN * sy;
    const containerRect = containerRef?.current?.getBoundingClientRect();
    const vw = containerRect ? Math.min(containerRect.right, boundary.right) : boundary.right;
    const vh = containerRect ? Math.min(containerRect.bottom, boundary.bottom) : boundary.bottom;
    const minLeft = containerRect ? Math.max(containerRect.left, boundary.left) : boundary.left;
    const minTop = containerRect ? Math.max(containerRect.top, boundary.top) : boundary.top;
    let top = Math.max(minTop + marginY, pressRef.current.top);
    let left = Math.max(minLeft + marginX, pressRef.current.left);
    if (left + w > vw) left = Math.max(minLeft + marginX, vw - w - marginX);
    if (top + h > vh) top = Math.max(minTop + marginY, vh - h - marginY);
    setPos({ left, top });
  }, [open, contentReady, x, y, containerRef, currentWindow, nextFloating]);

  /* Clear the next-mode placement with the menu so a reopen never paints the
     previous press point's local position before the clamp re-runs. */
  useEffect(() => {
    if (!nextFloating || open) return;
    setNextPos(prev => (prev === null ? prev : null));
  }, [nextFloating, open]);

  /* Next floating engine: the menu portals into the document's floating layer
     and positions absolute in its measured local CSS space. The press point is
     converted to a layer-local virtual anchor, and the same press-point
     clamping (viewport boundary ∩ containerRef, 8px margin) runs in local px. */
  useLayoutEffect(() => {
    if (!nextFloating) return;
    if (!open || !contentReady || !contentElRef.current) return;
    const el = contentElRef.current;
    const doc = currentWindow?.document ?? el.ownerDocument;
    const win = doc.defaultView;
    const layer = getFloatingLayer(doc);
    if (!win || !layer || !layer.isConnected) return;

    let cancelled = false;
    let raf = 0;
    const requestFrame = (cb: FrameRequestCallback): number => {
      if (typeof win.requestAnimationFrame === 'function') return win.requestAnimationFrame(cb);
      return win.setTimeout(() => cb(Date.now()), 16);
    };
    const cancelFrame = (id: number) => {
      if (typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(id);
      else win.clearTimeout(id);
    };

    const update = () => {
      if (cancelled || !el.isConnected) return;
      const space = measureFloatingSpace(layer);
      const boundary = space.viewport;
      const pressLocal = clientRectToLocal(
        { left: pressRef.current.left, top: pressRef.current.top, width: 0, height: 0 },
        space.origin,
        space.scale,
      );
      if (![pressLocal.x, pressLocal.y, boundary.x, boundary.y, boundary.width, boundary.height].every(Number.isFinite)) return;
      const containerRect = containerRef?.current?.getBoundingClientRect();
      const containerLocal = containerRect
        ? clientRectToLocal(
            { left: containerRect.left, top: containerRect.top, width: containerRect.width, height: containerRect.height },
            space.origin,
            space.scale,
          )
        : null;
      const minLeft = containerLocal ? Math.max(containerLocal.x, boundary.x) : boundary.x;
      const minTop = containerLocal ? Math.max(containerLocal.y, boundary.y) : boundary.y;
      const vw = containerLocal
        ? Math.min(containerLocal.x + containerLocal.width, boundary.x + boundary.width)
        : boundary.x + boundary.width;
      const vh = containerLocal
        ? Math.min(containerLocal.y + containerLocal.height, boundary.y + boundary.height)
        : boundary.y + boundary.height;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      let top = Math.max(minTop + MARGIN, pressLocal.y);
      let left = Math.max(minLeft + MARGIN, pressLocal.x);
      if (left + w > vw) left = Math.max(minLeft + MARGIN, vw - w - MARGIN);
      if (top + h > vh) top = Math.max(minTop + MARGIN, vh - h - MARGIN);
      setNextPos(prev => (prev && prev.left === left && prev.top === top ? prev : { left, top }));
    };

    const schedule = () => {
      if (cancelled || raf) return;
      raf = requestFrame(() => {
        raf = 0;
        if (!cancelled) update();
      });
    };

    update();
    /* Static on page scroll (legacy behaviour): only zoom/pan/resize re-clamp. */
    const stopViewport = observeFloatingViewport(win, doc, {
      onChange: schedule,
      ignoreScrollTarget: () => true,
    });
    return () => {
      cancelled = true;
      if (raf) cancelFrame(raf);
      stopViewport();
    };
  }, [open, contentReady, x, y, containerRef, currentWindow, nextFloating]);

  if (!open) return null;

  const viewportPoint = pos ?? pressRef.current;
  const localPoint = nextFloating
    ? { x: nextPos?.left ?? 0, y: nextPos?.top ?? 0 }
    : localOverlayPoint(
        { x: viewportPoint.left, y: viewportPoint.top },
        overlaySpace.origin,
        overlaySpace.scale,
      );
  const contentStyle: React.CSSProperties = nextFloating
    ? {
        fontSize: CTX_TEXT_FS,
        left: localPoint.x,
        top: localPoint.y,
        touchAction: 'manipulation',
        visibility: nextPos ? 'visible' : 'hidden',
      }
    : {
        fontSize: CTX_TEXT_FS,
        left: localPoint.x,
        top: localPoint.y,
        touchAction: 'manipulation',
      };

  /* The hidden full-viewport trigger gives the Radix root its context (the
     app controls `open`; the trigger's toggle also acts as the outside
     click-to-close path alongside the content's dismissable layer). */
  return (
    <RadixDropdownMenu.Root open={open} onOpenChange={(o) => { if (!o) onClose(); }} modal={false}>
      <RadixDropdownMenu.Trigger asChild>
        <span style={{ position: 'fixed', inset: 0 }} aria-hidden="true" />
      </RadixDropdownMenu.Trigger>
      <RadixDropdownMenu.Portal container={nextFloating ? (floatingLayer ?? undefined) : (portalTarget ?? undefined)}>
        <DropdownThemeContext.Provider value={theme}>
        <DropdownThemeAttrsContext.Provider value={resolved.attrs}>
        <SubmenuContext.Provider value={{ chain: subChain, setChain: setSubChain, morph, keyboardOpened: keyboardOpenedSub, setKeyboardOpened: setKeyboardOpenedSub }}>
          <MenuHighlightContext.Provider value={highlight}>
            <RadixDropdownMenu.Content
              ref={setComposedRef}
              onPointerMoveCapture={guardRadixClippedHoverFocus}
              {...resolved.attrs}
              /* Radix labels the menu from its trigger id; the trigger here is
                 an aria-hidden empty span, so the computed name would be "".
                 Override BOTH name sources — aria-labelledby wins over
                 aria-label in the accname computation. */
              aria-label={label}
              aria-labelledby={undefined}
              data-ui-fixed
              className={`${nextFloating ? 'absolute' : 'fixed'} ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom`}
              style={contentStyle}
              onPointerLeave={highlight.pointerLeave}
            >
              {children}
            </RadixDropdownMenu.Content>
          </MenuHighlightContext.Provider>
        </SubmenuContext.Provider>
        </DropdownThemeAttrsContext.Provider>
        </DropdownThemeContext.Provider>
      </RadixDropdownMenu.Portal>
    </RadixDropdownMenu.Root>
  );
};

export const ContextMenuItem: React.FC<{
  onClick: () => void;
  variant?: 'default' | 'danger';
  icon?: React.ReactNode;
  disabled?: boolean;
  /** The currently selected value — the selected tint (like DropdownItem). */
  selected?: boolean;
  /** Non-interactive node after the label (a Check glyph, etc.). */
  trailing?: React.ReactNode;
  children: React.ReactNode;
}> = ({ onClick, variant = 'default', icon, disabled = false, selected = false, trailing, children }) => {
  const itemSize = useItemSize();
  const { menu } = useMenuTokens();
  const api = useMenuHighlight();
  const apiRef = useRef(api);
  apiRef.current = api;
  const selfRef = useRef<MenuHighlightItem | null>(null);
  /* Coarse tap contract (roadmap 337/338): pointerup activates once, the
     synthetic click lets Radix close, and a late click from the tap that
     opened a nested card is ignored. */
  const tap = useCoarseItemTap(() => { if (!disabled) onClick(); }, disabled);

  useEffect(() => {
    const self: MenuHighlightItem = { label: menuItemLabel(children), activate: () => { if (!disabled) onClick(); } };
    selfRef.current = self;
    return apiRef.current?.register(self);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const myIndex = api && selfRef.current ? api.items.indexOf(selfRef.current) : -1;
  const highlighted = !disabled && myIndex >= 0 && myIndex === api!.highlightedIndex;

  return (
    <RadixDropdownMenu.Item
      data-ei={myIndex >= 0 ? myIndex : undefined}
      onClick={(e) => {
        tap.onClick(e);
        if (disabled) return;
        if (tap.takeGhost()) { e.preventDefault(); return; }
        /* A coarse pointerup already ran the action and synthesised this
           click so Radix closes; never run the action twice. */
        if (tap.suppressSelect()) return;
        onClick();
      }}
      onPointerDown={tap.onPointerDown}
      onPointerUp={tap.onPointerUp}
      onPointerCancel={tap.onPointerCancel}
      onPointerMove={e => {
        if (!disabled && api && myIndex >= 0 && isGenuineMenuPointerMove(e.nativeEvent)) {
          api.setHighlighted(myIndex, 'pointer');
        }
      }}
      onTouchStart={() => {}}
      disabled={disabled}
      style={itemSize} className={`w-full text-left flex items-center gap-2 rounded cursor-pointer ${
        disabled ? 'opacity-40 cursor-default' :
        variant === 'danger' ? 'ui-item ui-item-danger' : 'ui-item'
      } ${selected ? 'ui-item-selected' : ''} ${highlighted ? 'ui-item-highlighted' : ''}`}
    >
      {icon && (
        <span
          className="ui-icon shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full"
          style={{ width: menu.icon.glyph, height: menu.icon.glyph }}
        >
          {icon}
        </span>
      )}
      <span className="flex-1 truncate">{children}</span>
      {trailing && <span className="shrink-0 ml-1 flex items-center">{trailing}</span>}
    </RadixDropdownMenu.Item>
  );
};

export const ContextMenuDivider: React.FC = () => (
  <RadixDropdownMenu.Separator className="ui-sep my-1" />
);

export interface ContextMenuSubProps {
  id: string;
  label: string;
  icon?: React.ReactNode;
  width?: string;
  side?: 'left' | 'right';
  children: React.ReactNode;
}

/** Nested context submenu — literally the kit `DropdownSubmenu` (the Radix
 *  side-placement + the SubmenuContext chain + the shared highlight/keys/
 *  lock/morph layers), lifted above the context menu. */
export const ContextMenuSub: React.FC<ContextMenuSubProps> = (props) => (
  <DropdownSubmenu {...props} width={props.width || 'min-w-[180px]!'} contentClassName="z-[10000]" />
);

export default ContextMenu;
