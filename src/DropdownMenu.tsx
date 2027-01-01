"use client";
import React, { createContext, useContext, useCallback, useState, useRef, useEffect, useLayoutEffect, useMemo, useId } from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import { Pencil, CopyPlus, Trash2, Plus, Check, X, RotateCcw, Search } from 'lucide-react';
import { usePortalTarget, useCurrentDocument } from './popout';
import { TOUCH_EDITABLE_FONT, resolveCoarseTokens, type CoarseTokens } from './coarseTokens';
import { useMenuTokens } from './menuDensity';
import TouchButton from './TouchButton';
import { useOverlayMorph } from './overlayMorph';
import { useDropdownPosition, DROPDOWN_MAX_HEIGHT } from './useDropdownPosition';
import {
  getFloatingLayer, useFloatingEngineMode, useFloatingSurface,
  useKeyboardViewport, revealElementInViewport,
  type FloatingSide, type LocalRect,
} from './floating';
import { useCoarseItemTap } from './coarseItemTap';
import { registerOverlayClose } from './overlayRegistry';
import { useKitTheme, menuAttributesOf } from './ThemeScope';
import { revealRowInScroller, useRevealRowOnOpen } from './revealInScroller';
import { observeStuckStickyHeaders } from './stickyHeaders';
import { useSelection, SelectionContext, NO_SELECTION_IDS } from './selection';
import type { MultipleSelectionProps } from './selection';
import { SelectionFooter } from './SelectionControls';
import { isImeConfirm } from './ime';
import { isGenuineMenuPointerMove, guardRadixClippedHoverFocus, seedMenuPointer, useMenuPointerGuard } from './menuInputGuard';
import Tooltip from './Tooltip';

export type DropdownTheme = 'light' | 'dark' | 'blue' | 'emerald';

export const DropdownThemeContext = createContext<DropdownTheme>('dark');
export const useDropdownTheme = () => useContext(DropdownThemeContext);
/** The parent menu's RESOLVED token attributes (`data-theme` / `data-mode` /
 *  `data-accent`). Submenus portal to the body, so they cannot inherit the
 *  parent content's CSS variables — they must paint the same attributes. The
 *  theme NAME alone is not enough: a menu that inherited `data-accent` (light
 *  or dark preset in an emerald/zinc project) would lose the accent. */
export const DropdownThemeAttrsContext = createContext<Record<string, string>>({ 'data-theme': 'dark' });
export const useDropdownThemeAttrs = () => useContext(DropdownThemeAttrsContext);

/** Shared row sizing for menu items AND item-manager rows (padding + font +
 *  line-height) from the canonical menu tokens — ONE source for every dropdown
 *  row; MenuDensityProvider compact shrinks it on fine pointers. Consumers
 *  spread it as an inline style. */
export function useItemSize() {
  const { menu } = useMenuTokens();
  return {
    padding: `${menu.row.py}px ${menu.row.px}px`,
    fontSize: `${menu.row.fs}px`,
    lineHeight: `${menu.row.lineHeight}px`,
  };
}

/** Accordion category items sit one small step right of their category
 *  opener — absolute left padding (row padding + the indent step), from the
 *  canonical tokens. Spread after `useItemSize()` so the hover highlight stays
 *  full width and only the row content moves. */
export function useAccordionItemIndent() {
  const { menu } = useMenuTokens();
  return {
    paddingLeft: `${menu.row.px + menu.indent}px`,
  };
}

/** Group-header sizing for grouped menus — canonical token family, one step
 *  smaller and tighter than a row so the category reads as a label. */
export function useMenuGroupSize() {
  const { menu } = useMenuTokens();
  return {
    padding: `${menu.group.pyTop}px ${menu.group.px}px ${menu.group.pyBottom}px`,
    fontSize: `${menu.group.fs}px`,
    lineHeight: `${menu.group.lineHeight}px`,
  };
}

/** Item-manager / menu section header sizing (its own canonical token recipe). */
export function useMenuHeaderSize() {
  const { menu } = useMenuTokens();
  return {
    padding: `${menu.header.pyTop}px ${menu.header.px}px ${menu.header.pyBottom}px`,
    fontSize: `${menu.header.fs}px`,
    lineHeight: `${menu.header.lineHeight}px`,
  };
}

// ── Single source of truth for dropdown COLOUR/STRUCTURE classes ──
// Colors/interactions come from tokens.css (.ui-*) via [data-theme]. Sizing
// lives in ONE place per family: the canonical menu tokens (`useMenuTokens` via
// useItemSize / useMenuGroupSize / useMenuHeaderSize / useMenuTokens) for kit
// components, and the semantic `.ui-dd-*` classes in tokens.css for these
// backwards-compatible class keys (used by external callers / custom panels).
// Both resolve the same canonical values, and the CSS classes are coarse-
// friendly via `@media (pointer: coarse)` without duplicated recipes.

export function getDropdownClasses(_theme?: DropdownTheme) {
  return {
    // Item text & hover
    itemDefault: 'ui-item',
    itemDanger: 'ui-item ui-item-danger',

    // Icon
    icon: 'ui-icon',

    // Right-action button
    rightAction: 'ui-icon-btn',

    // Separator
    separator: 'ui-sep my-1',

    // Header (legacy keys — kept for unchanged consumers)
    headerPad: 'ui-dd-header-pad',
    headerText: 'ui-dd-header-text ui-label font-semibold uppercase tracking-wider',

    // Item padding
    itemPad: 'ui-dd-item-pad',

    // Input
    input: 'ui-dd-input ui-input',

    // Item manager row
    rowHoverBg: 'ui-row',
    rowActiveBg: 'ui-row ui-row-active',
    rowActiveText: 'ui-row-active-text font-medium',
    rowText: 'ui-text',
    rowTextHover: 'ui-row-hover-text',

    // Buttons (item-manager specific)
    btnBase: 'ui-icon-btn',
    btnActive: 'ui-icon-btn ui-icon-btn-active',
    btnDanger: 'ui-icon-btn ui-icon-btn-danger',
    btnDangerActive: 'ui-icon-btn ui-icon-btn-danger ui-icon-btn-active',
    btnDisabled: 'ui-disabled',

    // Edit confirm buttons
    editConfirm: 'ui-icon-btn ui-icon-btn-confirm',
    editCancel: 'ui-icon-btn ui-icon-btn-cancel',

    // Sizes (item-manager specific — legacy keys)
    btnSize: 'ui-dd-btn',
    btnIcon: 'ui-dd-btn-icon',
  };
}

/* Open submenu CHAIN (nested subs coexist): opening a sub appends its id;
   closing one truncates it AND its children (a child can never outlive its
   parent). The root menu stands its key-lock down while the chain is non-empty
   (the topmost sub owns the keys). */
/** Text a typeahead letter-jump matches against — walks one element level
 *  (labels may be wrapped in a span; icons live in the `icon` prop). */
export function menuItemLabel(children: React.ReactNode): string {
  const texts: string[] = [];
  React.Children.forEach(children, child => {
    if (typeof child === 'string' || typeof child === 'number') {
      texts.push(String(child));
    } else if (React.isValidElement<{ children?: React.ReactNode }>(child)) {
      const inner = child.props.children;
      if (typeof inner === 'string' || typeof inner === 'number') texts.push(String(inner));
    }
  });
  return texts.join(' ').trim();
}

export const SubmenuContext = createContext<{
  chain: string[];
  setChain: (fn: (c: string[]) => string[]) => void;
  morph: boolean;
  /** Set when the KEYBOARD opened a sub (ArrowRight/Enter on a trigger row) —
     pointer-opened subs must NOT pre-light their first item. */
  keyboardOpened: string | null;
  setKeyboardOpened: (id: string | null) => void;
}>({ chain: [], setChain: () => {}, morph: true, keyboardOpened: null, setKeyboardOpened: () => {} });

// ── Single-highlight context (the EntityDropdown-panel model) ───────────────
/* ONE highlighted row per surface, written by pointer hover AND the keyboard
   arrows (latest wins); leaving the list clears a POINTER-driven highlight.
   No CSS hover fills — the lit row is `.ui-item-highlighted` only. Items
   register into the NEAREST surface context on mount (registration order =
   index); the registration map is what future search support filters. */

export interface MenuHighlightItem {
  /** Text used by the typeahead letter-jump. */
  label: string;
  activate: () => void;
  /** A submenu trigger row — ArrowRight opens it (the generic activate). */
  submenu?: boolean;
  /** Optional category label. Grouped menus render a header when this changes
   *  between VISIBLE rows; the searchable filter also matches it. */
  group?: string;
  /** Stable id for multi-select mode (`DropdownItem itemId`). Rows without an
   *  id stay plain commands. */
  itemId?: string;
}

export interface MenuHighlightApi {
  items: MenuHighlightItem[];
  /** Every registered item in registration (catalogue) order — the unfiltered
   *  set multi-select orders commits by. */
  allItems: MenuHighlightItem[];
  highlightedIndex: number;
  pointerDriven: boolean;
  register: (item: MenuHighlightItem) => () => void;
  setHighlighted: (idx: number, via: 'pointer' | 'keyboard') => void;
  pointerLeave: () => void;
}

export const MenuHighlightContext = createContext<MenuHighlightApi | null>(null);
export const useMenuHighlight = () => useContext(MenuHighlightContext);

/** Live query for `searchable` menus. `DropdownItem` rows read this to hide
 *  themselves when filtered out; the menu owns the state (the input renders in
 *  the kit's DropdownMenu). */
export const MenuSearchContext = createContext<{ query: string; setQuery: (q: string) => void }>({ query: '', setQuery: () => {} });
export const useMenuSearch = () => useContext(MenuSearchContext);

/** Per-menu id prefix: rows get `${menuId}-opt-<index>` so a trigger-as-search
 *  field can name the highlighted row with `aria-activedescendant`. */
export const MenuIdContext = createContext<string | null>(null);
export const useMenuId = () => useContext(MenuIdContext);

const ALWAYS_VISIBLE = () => true;

export function useMenuHighlightState(filter?: (item: MenuHighlightItem) => boolean): MenuHighlightApi {
  const itemsRef = useRef<MenuHighlightItem[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [pointerDriven, setPointerDriven] = useState(false);
  /* Version bump on register/unregister: the api memo re-derives `items`
     from the ref so registered items see themselves (and their index). */
  const [version, bump] = useState(0);

  const register = useCallback((item: MenuHighlightItem) => {
    itemsRef.current = [...itemsRef.current, item];
    bump(v => v + 1);
    return () => {
      itemsRef.current = itemsRef.current.filter(i => i !== item);
      bump(v => v + 1);
    };
  }, []);

  /* Latest genuine input wins. Refs mirror the public state so duplicate
     pointer writes to the same already-pointer-lit row are no-ops, while a
     keyboard write to the same index still flips the source (and disables
     pointer-driven no-scroll guards for subsequent keyboard reveals). */
  const highlightedRef = useRef(-1);
  const pointerDrivenRef = useRef(false);
  const setHighlighted = useCallback((idx: number, via: 'pointer' | 'keyboard') => {
    const nextPointer = via === 'pointer';
    if (highlightedRef.current === idx && pointerDrivenRef.current === nextPointer) return;
    highlightedRef.current = idx;
    pointerDrivenRef.current = nextPointer;
    setHighlightedIndex(idx);
    setPointerDriven(nextPointer);
  }, []);

  const pointerLeave = useCallback(() => {
    if (!pointerDrivenRef.current) return;
    pointerDrivenRef.current = false;
    highlightedRef.current = -1;
    setPointerDriven(false);
    setHighlightedIndex(-1);
  }, []);

  const api = useMemo<MenuHighlightApi>(() => ({
    /* A `filter` (the searchable query) narrows the exposed items — hidden
       rows drop out of indexing entirely, so the single highlight, the
       arrows and the typeahead all operate on the VISIBLE set only. */
    items: filter ? itemsRef.current.filter(filter) : itemsRef.current,
    /* The unfiltered registration order — multi-select commits in catalogue
       order even when the query hides some selected rows. */
    allItems: itemsRef.current,
    highlightedIndex,
    pointerDriven,
    register,
    setHighlighted,
    pointerLeave,
  }), [highlightedIndex, pointerDriven, version, register, setHighlighted, pointerLeave, filter]);
  return api;
}

/** Single-highlight row registration for a surface item — the SHARED contract
 *  behind both `DropdownItem` (Radix Item) and the rich-text `@` autocomplete
 *  rows (rendered outside a Radix menu, in an isolated root). Registers into
 *  the NEAREST MenuHighlightContext on mount (registration order = index);
 *  returns the row's index + whether it is the lit row + a pointer-hover
 *  setter. Menus without a provider get `api: null` → unlit, unregistered
 *  rows (bespoke surfaces keep their own behavior). */
export function useHighlightRow(opts: { label: () => string; activate: () => void; disabled?: boolean; group?: string; itemId?: string }) {
  const api = useMenuHighlight();
  const apiRef = useRef(api);
  apiRef.current = api;
  const selfRef = useRef<MenuHighlightItem | null>(null);

  useEffect(() => {
    const self: MenuHighlightItem = { label: opts.label(), activate: opts.activate, group: opts.group?.trim() || undefined, itemId: opts.itemId };
    selfRef.current = self;
    return apiRef.current?.register(self);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const myIndex = api && selfRef.current ? api.items.indexOf(selfRef.current) : -1;
  const highlighted = !!api && !opts.disabled && myIndex >= 0 && myIndex === api.highlightedIndex;
  const setPointer = (idx: number) => {
    if (!opts.disabled && api && idx >= 0) api.setHighlighted(idx, 'pointer');
  };
  /* Pointer hover claims highlight only after a genuine mouse/pen movement
     (coordinate delta) — stationary hover retargeting from scroll/layout/page
     changes must not steal a keyboard-driven highlight (roadmap 462). */
  const pointerMove = (event: React.PointerEvent) => {
    if (!opts.disabled && api && myIndex >= 0 && isGenuineMenuPointerMove(event.nativeEvent)) {
      api.setHighlighted(myIndex, 'pointer');
    }
  };
  return { api, myIndex, highlighted, setPointer, pointerMove };
}

/** Keyboard for a highlight surface: arrows move the single index, Enter/Space
 *  activate the highlighted item, letter typeahead jumps to the first match
 *  (500ms prefix buffer). The handler is created ONCE per hook instance and
 *  ATTACHED by the content's composed ref — the Radix portal content mounts
 *  in a LATER commit than the `open` flip, so a plain [open] effect would
 *  miss it. Registered at CAPTURE with stopImmediatePropagation so it always
 *  beats Radix's own roving focus/typeahead (which would light a second row).
 *  Menus WITHOUT registered highlight items (ItemManagerDropdown's bespoke
 *  rows) keep Radix's native keyboard handling untouched. */
export function useMenuKeys(
  active: boolean,
  api: MenuHighlightApi,
  handlerRef: React.MutableRefObject<(e: KeyboardEvent) => void>,
  opts?: { onCloseSub?: () => void; onFieldKey?: (e: KeyboardEvent) => boolean; onSelectAll?: () => void },
) {
  const highlightedRef = useRef(-1);
  highlightedRef.current = api.highlightedIndex;
  const apiRef = useRef(api);
  apiRef.current = api;
  const activeRef = useRef(active);
  activeRef.current = active;
  const optsRef = useRef(opts);
  optsRef.current = opts;
  const bufferRef = useRef({ text: '', time: 0 });
  /* Stable handler — created ONCE, reads everything via refs. The composed
     ref attaches AND removes this exact function; a per-render reassignment
     would leave the attached closure on the node after unmount (the cleanup
     removes the newest closure, not the attached one) and duplicate listeners
     on the content during ref churn. */
  const keysCreatedRef = useRef(false);
  if (!keysCreatedRef.current) {
    keysCreatedRef.current = true;
    handlerRef.current = (e: KeyboardEvent) => {
      if (!activeRef.current) return;
      /* Multi-select: Cmd/Ctrl+A selects the VISIBLE set. Handled before the
         field branch so it works with the search box focused (the browser's
         select-all-text is not what the panel means). */
      const selectAll = optsRef.current?.onSelectAll;
      if (selectAll && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        e.stopImmediatePropagation();
        selectAll();
        return;
      }
      /* A focused field inside the menu (the searchable input) owns its keys:
         printable chars + Enter + Escape are swallowed AT CAPTURE
         (stopImmediatePropagation) so Radix's own roving focus/typeahead never
         lights or FOCUSES a menu row — without the stop, typing "e" lets
         Radix's typeahead focus the first matching item and steal focus from
         the field. `onFieldKey` (the searchable menu) does the work — Enter
         activates the highlighted row, Escape clears the query then closes —
         and returns whether to preventDefault (chars: NO, the browser inserts
         them and the separate `input` event keeps the controlled field
         updating; Enter/Escape: YES). Arrows still navigate the visible rows. */
      const t = e.target as HTMLElement | null;
      const inField = !!t && !!t.closest('input, textarea, [contenteditable]');
      if (inField && (e.key.length === 1 || e.key === 'Enter' || e.key === 'Escape')) {
        /* Swallow the key ONLY when the menu actually owns it — a searchable
           menu (onFieldKey + registered items) routes the key itself; any menu
           WITH registered items must still stop Radix's typeahead from stealing
           focus. Otherwise (ItemManager's rename input — no items, no
           onFieldKey) let the key reach the field so its own Enter/Escape
           handlers run. */
        const prevent = optsRef.current?.onFieldKey?.(e);
        const ownsKey = !!optsRef.current?.onFieldKey || apiRef.current.items.length > 0;
        if (ownsKey) {
          e.stopImmediatePropagation();
          if (prevent) e.preventDefault();
        }
        return;
      }
      const items = apiRef.current.items;
      if (items.length === 0) return; // bespoke surfaces (ItemManager) keep Radix's keyboard
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopImmediatePropagation();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        const next = (highlightedRef.current + dir + items.length) % items.length;
        apiRef.current.setHighlighted(next, 'keyboard');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopImmediatePropagation();
        const idx = highlightedRef.current;
        if (idx >= 0 && idx < items.length && items[idx].submenu) items[idx].activate();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopImmediatePropagation();
        optsRef.current?.onCloseSub?.();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopImmediatePropagation();
        const idx = highlightedRef.current;
        if (idx >= 0 && idx < items.length) items[idx].activate();
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const now = Date.now();
        const text = (now - bufferRef.current.time > 500 ? '' : bufferRef.current.text) + e.key.toLowerCase();
        bufferRef.current = { text, time: now };
        if (!text) return;
        const start = highlightedRef.current + 1;
        for (let i = 0; i < items.length; i++) {
          const idx = (start + i) % items.length;
          if (items[idx].label.toLowerCase().startsWith(text)) {
            apiRef.current.setHighlighted(idx, 'keyboard');
            return;
          }
        }
      }
    };
  }
}

/** Mini-modal keyboard lock: while a surface is open, the MENU keys
 *  (arrows / Enter / Space / typeahead letters) are captured at the DOCUMENT
 *  and routed to the surface's own handler even when the keyboard focus sits
 *  elsewhere (a stripboard canvas, the page body) — the background never
 *  sees them. Events that already target the surface pass through to the
 *  content's listener; every other key (Cmd+Z, Escape, Tab…) is untouched.
 *  Pass `standDown` when a CHILD surface (an open submenu) owns the keys.
 *  The handler is created ONCE per hook instance and ATTACHED by the content's
 *  composed ref (the Radix portal mounts later than the open flip — the same
 *  reason useMenuKeys/useMenuWheel attach there). */
export function useMenuKeyLock(
  active: boolean,
  api: MenuHighlightApi,
  keysHandlerRef: React.MutableRefObject<(e: KeyboardEvent) => void>,
  contentRef: React.RefObject<HTMLElement | null>,
  standDown: boolean,
  lockHandlerRef: React.MutableRefObject<(e: KeyboardEvent) => void>,
  opts?: { ignoreFields?: boolean; selectAll?: boolean },
) {
  const apiRef = useRef(api);
  apiRef.current = api;
  const activeRef = useRef(active);
  activeRef.current = active;
  const standDownRef = useRef(standDown);
  standDownRef.current = standDown;
  const ignoreFieldsRef = useRef(opts?.ignoreFields);
  ignoreFieldsRef.current = opts?.ignoreFields;
  const selectAllRef = useRef(opts?.selectAll);
  selectAllRef.current = opts?.selectAll;
  /* Stable handler — created ONCE, reads everything via refs. The composed
     ref's cleanup removes THIS exact function; a per-render reassignment
     would leak the attached closure on the DOCUMENT after unmount (the
     cleanup removes the newest closure, not the attached one) — and a leaked
     lock from a remounted menu keeps its last activeRef forever, eating menu
     keys app-wide. */
  const lockCreatedRef = useRef(false);
  if (!lockCreatedRef.current) {
    lockCreatedRef.current = true;
    lockHandlerRef.current = (e: KeyboardEvent) => {
      if (!activeRef.current || standDownRef.current) return;
      const el = contentRef.current;
      if (el && el.contains(e.target as Node)) return;
      /* Multi-select: Cmd/Ctrl+A belongs to the panel even when the keyboard
         sits in the external trigger field (trigger-as-search). The content's
         own listener handles it when focus is inside the panel. */
      if (selectAllRef.current && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        e.stopImmediatePropagation();
        keysHandlerRef.current(e);
        return;
      }
      /* Trigger-as-search (external mode): the trigger field lives OUTSIDE the
         content — its keystrokes (letters/space/Enter) belong to the field,
         so the lock must not hijack them. Everything else still locks. */
      if (ignoreFieldsRef.current) {
        const t = e.target as HTMLElement | null;
        if (t && t.closest('input, textarea, [contenteditable]')) return;
      }
      if (apiRef.current.items.length === 0) return; // bespoke surfaces keep Radix's keys
      const isMenuKey = e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'ArrowRight'
        || e.key === 'Enter' || e.key === ' '
        || (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey);
      if (!isMenuKey) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      keysHandlerRef.current(e);
    };
  }
}

/** Manual wheel scrolling for portaled menu content (a Modal's scroll lock
 *  preventDefaults wheels outside the dialog; the v0.1.52 capture interceptor
 *  in useOverlayMorph already stops propagation for the content — this is the
 *  actual scroll, belt and suspenders with the interceptor). Attached by the
 *  content's composed ref (same later-commit reason as useMenuKeys); the
 *  handler is created ONCE so re-attaches during ref churn stay deduped. */
export function useMenuWheel(active: boolean, handlerRef: React.MutableRefObject<(e: WheelEvent) => void>) {
  const activeRef = useRef(active);
  activeRef.current = active;
  const wheelCreatedRef = useRef(false);
  if (!wheelCreatedRef.current) {
    wheelCreatedRef.current = true;
    handlerRef.current = (e: WheelEvent) => {
      if (!activeRef.current) return;
      /* Searchable menus scroll their INNER items scroller ([data-menu-items],
         kept below the pinned search box) — everything else scrolls the
         content itself. */
      const host = e.currentTarget as HTMLElement;
      const el = host.querySelector<HTMLElement>('[data-menu-items]') ?? host;
      if (el.scrollHeight > el.clientHeight) {
        e.preventDefault();
        el.scrollTop += e.deltaY;
      }
    };
  }
}

/**
 * Bring a keyboard-highlighted row into view inside its own menu scroller,
 * clipped by the measured visible (keyboard-aware) viewport. The shared
 * scroller reveal owns sticky-header occlusion + scroll margins; the
 * clipped-band pass keeps the row above an on-screen keyboard and works at
 * pinch zoom (where the scroller helper pauses automatic reveals).
 */
export function revealMenuRowInViewport(
  row: HTMLElement | null | undefined,
  scroller: HTMLElement | null | undefined,
  viewport: LocalRect,
): void {
  if (!row || !scroller) return;
  revealRowInScroller(row, 'nearest', scroller);
  if (viewport.width <= 0 || viewport.height <= 0) return;
  const box = scroller.getBoundingClientRect();
  const top = Math.max(box.top + scroller.clientTop, viewport.y);
  const bottom = Math.min(box.top + scroller.clientTop + scroller.clientHeight, viewport.y + viewport.height);
  if (bottom <= top) return;
  revealElementInViewport(row, { x: viewport.x, y: top, width: viewport.width, height: bottom - top });
}

/** Visible overflow affordance for a scrolling menu: a soft fade + chevron
 *  pinned to the top/bottom edge of the ACTUAL scroller (the root content, or
 *  `[data-menu-items]` below a pinned search box). Pointer-transparent. */
function MenuScrollCue({ edge, show }: { edge: 'top' | 'bottom'; show: boolean }) {
  return (
    <div
      data-menu-scroll-cue={edge}
      data-show={show ? 'true' : 'false'}
      className={`ui-menu-scroll-cue${edge === 'top' ? ' ui-menu-scroll-cue--top' : ''}`}
      aria-hidden
    />
  );
}

export interface DropdownMenuProps {
  open: boolean;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  trigger: React.ReactNode;
  align?: 'left' | 'right';
  width?: string;
  theme?: DropdownTheme;
  children: React.ReactNode;
  /** Extra classes on the popup content (e.g. lifting the z-index above a
   *  stacked app modal — the kit menu default z-[200] sits under a modal's
   *  z-[10000]). */
  contentClassName?: string;
  /** Per-menu height cap in px (the positioner still clamps to the room
   *  available on the chosen side). When omitted the menu may use all
   *  available visual-viewport height — no fixed 384px ceiling. */
  maxMenuHeight?: number;
  /** Trigger-anchored scale+fade morph (the modal FLIP language; default
   *  true). prefers-reduced-motion and morph={false} skip it entirely. */
  morph?: boolean;
  /** Row to light on open (the panel's single-mode "highlight the current"
   *  behavior — e.g. the active item in a picker list). */
  initialHighlightIndex?: number;
  /** Render a search input at the top of the panel (auto-focused on open):
   *  typing filters the registered `DropdownItem`s by their label (the
   *  rich-text `@`-autocomplete model, lifted into the menu). Arrows move the
   *  single highlight over the VISIBLE rows; Enter (in the input or on a row)
   *  activates the highlighted row, falling back to the first visible one. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Leading icon in the in-panel search box (default a magnifier). Pass
   *  `null` for a plain box or a custom node for a different glyph. */
  searchIcon?: React.ReactNode | null;
  /** Custom label matcher for the search filter — defaults to a
   *  case-insensitive substring match against the row label OR its `group`.
   *  Receives the trimmed query, the item label, and the item group; return
   *  true to keep the row. */
  searchFilter?: (query: string, label: string, group?: string) => boolean;
  /** Controlled search query. When provided (with `searchable`) the menu uses
   *  THIS value as the filter and does NOT render its own search box — the
   *  trigger itself (typically the text field that opens the menu) IS the
   *  search box. Wire the field to it and open on focus/typing:
   *    <input value={q} onFocus={() => setOpen(true)}
   *           onChange={e => { setQ(e.target.value); setOpen(true); }} /> */
  searchValue?: string;
  onSearchValueChange?: (q: string) => void;
  /** Multiple-selection mode: rows toggle and the panel stays open; the footer
   *  hero commits the draft. Closing any other way — Escape, click-away, a
   *  trigger click — cancels. Rows opt in with `DropdownItem itemId`. */
  multiple?: MultipleSelectionProps;
  /** Called before Radix dismisses on Escape; preventDefault keeps the menu
   *  open (e.g. an inline edit input consumes Escape to cancel itself). */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
}

export default function DropdownMenu({
  open,
  onClose,
  onOpenChange,
  trigger,
  align = 'left',
  width,
  theme: themeProp,
  children,
  morph = true,
  contentClassName,
  maxMenuHeight,
  initialHighlightIndex,
  searchable = false,
  searchPlaceholder,
  searchIcon,
  searchFilter,
  searchValue,
  onSearchValueChange,
  multiple,
  onEscapeKeyDown,
}: DropdownMenuProps) {
  const kit = useKitTheme();
  const menu = menuAttributesOf(themeProp, kit);
  const theme = menu.theme;
  const [subChain, setSubChain] = useState<string[]>([]);
  const [keyboardOpenedSub, setKeyboardOpenedSub] = useState<string | null>(null);
  const portalTarget = usePortalTarget();
  const currentDocument = useCurrentDocument();
  const floatingMode = useFloatingEngineMode();
  const nextFloating = floatingMode === 'next';
  /* Radix unmounts the content the moment its `open` prop flips false — the
     close morph needs the content to stay mounted while it plays, so Radix
     keeps `open` until the morph finishes (the modal owns its dismissal the
     same way), then `persisted` drops and the content unmounts. */
  const [persisted, setPersisted] = useState(open);
  const floatingLayer = (open || persisted) && nextFloating && currentDocument ? getFloatingLayer(currentDocument) : null;
  const portalContainer = nextFloating ? (floatingLayer ?? undefined) : (portalTarget ?? undefined);
  useMenuPointerGuard(currentDocument);
  const triggerRef = useRef<HTMLElement | null>(null);
  const contentElRef = useRef<HTMLDivElement | null>(null);
  const openRef = useRef(open);
  openRef.current = open;

  /* Searchable state: the query narrows the registered highlight items to the
     visible set (the arrows/typeahead/highlight all operate on it). Two modes:
     - INTERNAL box: the menu owns `internalQuery` and renders a search input.
     - EXTERNAL/trigger-as-search (searchValue is controlled): the caller's
       trigger field IS the search box — the query is bound to it and no box
       renders inside the panel. Reset the internal query on each open. */
  const [internalQuery, setInternalQuery] = useState('');
  const externalSearch = searchable && searchValue !== undefined;
  const query = externalSearch ? searchValue : internalQuery;
  const setQuery = externalSearch ? (onSearchValueChange ?? (() => {})) : setInternalQuery;
  /* External (trigger-as-search): the field's text is a COMMITTED VALUE until
     it changes — clicking a filled field opens the WHOLE list (the text is a
     selection, not a query). Arm the filter on the VALUE changing, never on a
     keydown: paste, IME composition, dictation, a clear button and drag-drop
     all change the text without a printable key, and a keydown flag left every
     one of those showing an unfiltered list. A session that ends (Escape,
     outside click, selection) commits whatever the field now holds. */
  const valueOnOpenRef = useRef(searchValue ?? '');
  useEffect(() => {
    if (!open) valueOnOpenRef.current = searchValue ?? '';
  }, [open, searchValue]);
  const filterQuery = externalSearch && query === valueOnOpenRef.current ? '' : query;
  const menuId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);
  /* Canonical menu tokens (reactive to the global coarse knob and
     MenuDensityProvider): the search box keeps the row's padding/font. */
  const tokens = useMenuTokens();
  const menuInput = tokens.menu.input;
  const searchBoxStyle = {
    padding: `${menuInput.py}px ${menuInput.px}px`,
    fontSize: `${menuInput.fs}px`,
    lineHeight: `${menuInput.lineHeight}px`,
  };
  const searchIconBtn = tokens.iconButton;
  /* The items scroller's scrollbar reserves layout width on the RIGHT (the
     kit's always-visible thin scrollbar) — so the rows are narrower than the
     full-width search box. Pad the box by the same gutter so they always line
     up, re-measuring when the scrollbar appears/disappears (filters, window
     size). */
  const [searchGutter, setSearchGutter] = useState(0);
  const internalSearch = searchable && !externalSearch;
  useEffect(() => {
    if (!internalSearch || !open) return;
    const scroller = contentElRef.current?.querySelector<HTMLElement>('[data-menu-items]');
    if (!scroller) return;
    const measure = () => setSearchGutter(scroller.offsetWidth - scroller.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(scroller);
    return () => ro.disconnect();
  }, [open, internalSearch, query]);
  const filter = useMemo<((item: MenuHighlightItem) => boolean) | undefined>(() => {
    if (!searchable) return undefined;
    const q = filterQuery.trim().toLowerCase();
    if (!q) return ALWAYS_VISIBLE;
    return (it: MenuHighlightItem) => {
      if (searchFilter) return searchFilter(q, it.label, it.group);
      /* Search the category too: typing "set" keeps every row in the Set
         group, even when the row labels never say "set". */
      return it.label.toLowerCase().includes(q) || (it.group?.toLowerCase().includes(q) ?? false);
    };
  }, [filterQuery, searchable, searchFilter]);

  const highlight = useMenuHighlightState(filter);
  /* A search that matches nothing must SAY so — a blank panel reads as a
     broken menu (roadmap 318: the trigger-as-search field is a picker, so it
     needs the same "No matches" body SearchMenu has). */
  const searchEmpty = searchable && filterQuery.trim() !== '' && highlight.items.length === 0;

  /* Multi-select (roadmap 322): the panel owns a DRAFT seeded from
     `multiple.selectedIds`. Rows toggle through SelectionContext and the
     pinned footer's hero is the ONLY commit — Escape, click-away and a trigger
     close all drop the draft (the next open re-seeds it). */
  const selectionActive = !!multiple;
  const scrollable = internalSearch || selectionActive;
  const selectionItems = highlight.allItems
    .map(item => item.itemId)
    .filter((id): id is string => !!id);
  const visibleSelectionItems = highlight.items
    .map(item => item.itemId)
    .filter((id): id is string => !!id);
  const selection = useSelection({
    mode: 'draft',
    selectedIds: multiple?.selectedIds ?? NO_SELECTION_IDS,
    itemIds: selectionItems,
    visibleIds: visibleSelectionItems,
    max: multiple?.max,
    disabledIds: multiple?.disabledIds,
    indicator: multiple?.indicator,
    onCommit: multiple?.onCommit,
  });
  const resetSelectionRef = useRef(selection.reset);
  resetSelectionRef.current = selection.reset;
  const heroLabel = typeof multiple?.commitLabel === 'function'
    ? multiple.commitLabel(selection.count)
    : multiple?.commitLabel ?? `Select ${selection.count}`;

  useEffect(() => {
    if (open) {
      setPersisted(true);
      if (!externalSearch) setInternalQuery('');
      highlight.setHighlighted(initialHighlightIndex ?? -1, 'keyboard');
      resetSelectionRef.current();
      /* One open overlay at a time: opening this menu closes any other
         (context menu) first. */
      return registerOverlayClose(() => { onOpenChange?.(false); onClose?.(); });
    }
    // The parent is closing — collapse any open submenu so it morphs
    // closed alongside this menu instead of staying open mid-morph.
    setSubChain([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialHighlightIndex, onOpenChange, onClose]);

  /* Touch dismissal gap (iPad): Radix's DismissableLayer defers TOUCH
     outside-dismissal to the `click` event (a touch that becomes a scroll
     shouldn't dismiss the menu). A modal DRAG is pointerdown + pointermove +
     pointerup with no click — the deferred dismissal never fires, so dragging
     a modal leaves an open menu stuck on iPad (mouse/pen dismiss immediately
     on pointerdown, which is why Mac works). The app's DropdownPanel closes on
     any outside pointerdown (`useDropdown`); give the kit menu the same model
     for touch: dismiss on a TOUCH pointerdown outside the menu (content + open
     submenus) and outside the trigger (Radix owns the trigger toggle). Gate on
     touch only — a non-gated listener would double-dismiss with Radix's own
     pointerdown handling for mouse/pen. */
  useEffect(() => {
    if (!open || !currentDocument) return;
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      const t = e.target as Node | null;
      if (!t) return;
      if (contentElRef.current && contentElRef.current.contains(t)) return;
      if (triggerRef.current && triggerRef.current.contains(t)) return;
      /* An open submenu's content portals as a SIBLING of the root content —
         exclude EVERY menu surface so a tap inside a nested item still
         selects it (Radix Content/SubContent carry `data-radix-menu-content`;
         `role=menu` + the popper wrapper cover older/other surfaces too). */
      if (t instanceof Element && t.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]')) return;
      onOpenChange?.(false);
      onClose?.();
    };
    currentDocument.addEventListener('pointerdown', onPointerDown, { capture: true });
    return () => currentDocument.removeEventListener('pointerdown', onPointerDown, { capture: true });
  }, [open, currentDocument, onOpenChange, onClose]);

  const anchor = useCallback(() => {
    const el = triggerRef.current;
    if (!el || !el.isConnected) return null;
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }, []);

  const setContentRef = useOverlayMorph({
    visible: open,
    morph,
    anchor,
    onClosed: () => setPersisted(false),
  });
  /* The Radix portal content mounts in a LATER commit than the `open` flip —
     attach the keydown/wheel handlers here (the composed ref), not in an
     [open] effect. */
  const keysHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  const wheelHandlerRef = useRef<(e: WheelEvent) => void>(() => {});
  const lockHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  /* Field keys (the internal search box): Enter activates the highlighted (or
     first visible) row; Escape closes the dropdown like any other menu.
     Letters return false so the char is inserted and the `input` event drives
     the controlled query. */
  const onFieldKey = useCallback((e: KeyboardEvent): boolean => {
    if (e.key === 'Enter') {
      /* Returning true prevents the default (the guide's ordering). An IME
         candidate confirm ends here: no row activation. */
      if (isImeConfirm(e)) return true;
      const idx = highlight.highlightedIndex;
      const item = highlight.items[idx >= 0 ? idx : 0];
      item?.activate();
      return true;
    }
    if (e.key === 'Escape') {
      onOpenChange?.(false);
      onClose?.();
      return true;
    }
    return false;
  }, [highlight, onOpenChange, onClose]);
  /* Keys/lock target only the TOPMOST open surface: the root navigates only
     while no sub is open (the open sub owns the keyboard). */
  useMenuKeys(open && subChain.length === 0, highlight, keysHandlerRef, {
    onFieldKey,
    onSelectAll: selectionActive ? () => selection.setAll(true) : undefined,
  });
  useMenuWheel(open, wheelHandlerRef);
  useMenuKeyLock(open, highlight, keysHandlerRef, contentElRef, subChain.length > 0, lockHandlerRef, {
    ignoreFields: externalSearch,
    selectAll: selectionActive,
  });
  const lockDocRef = useRef<Document | null>(null);
  const setComposedRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      node.addEventListener('keydown', keysHandlerRef.current, { capture: true });
      node.addEventListener('wheel', wheelHandlerRef.current as EventListener, { passive: false } as AddEventListenerOptions);
      const doc = node.ownerDocument;
      lockDocRef.current = doc;
      doc.addEventListener('keydown', lockHandlerRef.current, { capture: true });
      setContentReady(true);
    } else {
      lockDocRef.current?.removeEventListener('keydown', lockHandlerRef.current, { capture: true });
      lockDocRef.current = null;
      setContentReady(false);
    }
    contentElRef.current = node;
    setContentRef(node);
  }, [setContentRef]);

  /* Panel positioning (the ONE engine — visual-viewport-aware flip/shift/size;
     see useDropdownPosition.ts): the ROOT content opens below the trigger,
     width-matched to it (or the `width` class for explicitly-sized menus),
     flips above when there is no room and is height-clamped to the chosen
     side; hidden until the engine reports `ready`. Submenus keep the Radix
     popper side-placement. */
  const [pos, setPos] = useState<{ top: number; left: number; maxH: number; side: FloatingSide; ready: boolean }>({ top: 0, left: 0, maxH: DROPDOWN_MAX_HEIGHT, side: 'bottom', ready: false });
  const [triggerWidth, setTriggerWidth] = useState(0);
  /* The portal content mounts in a LATER commit than the `open` flip. Gated on
     contentReady: the panel stays visibility-hidden until the engine has
     measured it, so there is no flash — one position, the right one. */
  const [contentReady, setContentReady] = useState(false);
  useEffect(() => {
    if (open && triggerRef.current) setTriggerWidth(triggerRef.current.getBoundingClientRect().width);
  }, [open]);
  useDropdownPosition({
    anchorRef: triggerRef,
    panelRef: contentElRef,
    open: open && contentReady && floatingMode === 'legacy',
    maxHeight: maxMenuHeight,
    onPosition: setPos,
  });
  useFloatingSurface({
    anchor: triggerRef,
    panelRef: contentElRef,
    layer: floatingLayer,
    open: open && contentReady && floatingMode === 'next',
    maxHeight: maxMenuHeight,
    placement: 'bottom-start',
    gap: 4,
    padding: 8,
    onPosition: setPos,
  });
  /* The measured visible viewport (keyboard-aware, layer-local aware): keeps
     the keyboard highlight inside the list after the panel shrinks/flips. */
  const keyboardViewport = useKeyboardViewport({ enabled: open });
  /* A focused editable (the trigger-as-search field, an inline rename, …)
     must not end up behind the on-screen keyboard; scroll only its own
     scroller (never the page). */
  useEffect(() => {
    if (!open) return;
    const active = currentDocument?.activeElement;
    if (!active || typeof (active as HTMLElement).closest !== 'function') return;
    if (!(active as HTMLElement).closest('input, textarea, [contenteditable]')) return;
    keyboardViewport.revealElement(active);
  }, [open, keyboardViewport, currentDocument]);
  /* Track whether the active scroller has content above/below — drives the
     sticky fade+chevron cue at the clipped edge (overlay scrollbars on macOS
     often stay invisible, so overflow needs an explicit affordance). */
  const [menuOverflow, setMenuOverflow] = useState({ top: false, bottom: false });
  useEffect(() => {
    if (!open || !contentReady) {
      setMenuOverflow(prev => (prev.top || prev.bottom ? { top: false, bottom: false } : prev));
      return undefined;
    }
    const root = contentElRef.current;
    if (!root) return undefined;
    const scroller = scrollable ? root.querySelector<HTMLElement>('[data-menu-items]') : root;
    if (!scroller) return undefined;
    const apply = (top: boolean, bottom: boolean) => {
      setMenuOverflow(prev => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }));
    };
    const measure = () => {
      apply(
        scroller.scrollTop > 1,
        scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 1,
      );
    };
    measure();
    scroller.addEventListener('scroll', measure, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(scroller);
    const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(measure) : null;
    mo?.observe(scroller, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'hidden'] });
    const win = scroller.ownerDocument.defaultView;
    win?.addEventListener('resize', measure);
    return () => {
      scroller.removeEventListener('scroll', measure);
      ro?.disconnect();
      mo?.disconnect();
      win?.removeEventListener('resize', measure);
    };
  }, [open, contentReady, scrollable, pos.maxH, pos.ready, pos.top, pos.left, internalQuery]);
  /* The panel is `visibility: hidden` until the positioning rAF flips ready —
     and focusing a hidden element is a no-op, so Radix's open autofocus was
     silently dropped (the keyboard stayed on the trigger/BODY and menu keys
     died). Focus the content once it is actually visible; never steal focus
     from something already inside the menu (a hovered item). */
  useEffect(() => {
    if (pos.ready && open) {
      if (searchable) {
        /* INTERNAL box: focus it. EXTERNAL/trigger-as-search: the trigger FIELD
           is the search box — Radix's content autofocus must not steal the
           keyboard from it, or the user cannot type. Never let the native
           focus scroll/pan the page (or Safari's visual viewport) first. */
        (searchInputRef.current ?? triggerRef.current)?.focus({ preventScroll: true });
        return;
      }
      const el = contentElRef.current;
      if (el && el.ownerDocument.activeElement !== el && !el.contains(el.ownerDocument.activeElement)) {
        el.focus({ preventScroll: true });
      }
    }
  }, [pos.ready, open, searchable]);

  /* Searchable: keep the single highlight on a VISIBLE row as the filter
     narrows the list — when the highlighted index leaves the visible set
     (filter changed, or nothing lit on open), light the first row. */
  useEffect(() => {
    if (!open || !searchable) return;
    if (highlight.items.length === 0) {
      if (highlight.highlightedIndex !== -1) highlight.setHighlighted(-1, 'keyboard');
      return;
    }
    const hi = highlight.highlightedIndex;
    if (hi < 0 || hi >= highlight.items.length) highlight.setHighlighted(0, 'keyboard');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, query, searchable, highlight.items.length]);

  /* Arrows/typeahead can light a row that is scrolled out of view — keep the
     highlighted row visible. POINTER-driven highlights never scroll: the row
     under the cursor would move while the user aims at it. Re-reveal when the
     keyboard-aware viewport settles or the list shrinks after a panel resize
     (keyboard/zoom) so the lit row never ends up clipped below the list. */
  useLayoutEffect(() => {
    if (!open || !contentReady) return;
    const root = contentElRef.current;
    if (!root) return;
    /* No explicit scroller: in INTERNAL-search mode the content is
       `overflow-hidden` and the rows scroll in `[data-menu-items]`; passing the
       content made every keyboard reveal a no-op (the highlighted row walked
       below the fold). The helper finds the row's real scroll parent. */
    const scroller = scrollable ? root.querySelector<HTMLElement>('[data-menu-items]') ?? root : root;
    const revealCurrent = () => {
      if (highlight.highlightedIndex < 0 || highlight.pointerDriven) return;
      const row = root.querySelector<HTMLElement>(`[data-ei="${highlight.highlightedIndex}"]`);
      revealMenuRowInViewport(row, scroller, keyboardViewport.viewport);
    };
    revealCurrent();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(revealCurrent);
    ro.observe(scroller);
    return () => ro.disconnect();
  }, [open, contentReady, scrollable, highlight.highlightedIndex, highlight.pointerDriven, keyboardViewport.viewport, pos]);

  const handleOpenChange = useCallback((o: boolean) => {
    // While the close morph plays (open already false, Radix still mounted)
    // Radix keeps reporting outside-click/Escape — ignore them.
    if (!o && !openRef.current) return;
    // A close that PROCEEDS from a pointerdown ON THE TRIGGER is this same
    // interaction's toggle-dismiss (Radix reports the trigger as outside the
    // content). The trigger's own click-phase must then NOT reopen it (see
    // triggerOnClick) — otherwise one dismiss click closes AND reopens the
    // menu, interleaving close+open morphs and leaving it stuck.
    if (!o && triggerPointerDownRef.current) {
      /* …except for a trigger-as-search FIELD: a click on the text box is
         caret placement, never "dismiss the list" (Radix toggles on the
         pointerdown, so this arrives before our bubble handler can prevent
         the native default). */
      if (externalSearch) return;
      closeFromTriggerPointerDownRef.current = true;
    }
    if (onOpenChange) onOpenChange(o);
    else if (!o) onClose?.();
  }, [onOpenChange, onClose]);

  /* Reopen-during-close: a trigger click that lands while the close morph is
     still playing gets swallowed by the guard above (Radix toggles the
     still-mounted root closed and the toggle is ignored) — the click would
     be dead and the menu stuck shut for ~300ms. The trigger's own click
     reverses it: reopening forces `open` back true and the open-morph effect
     re-runs, canceling the in-flight close. EXCEPT for the click whose OWN
     pointerdown caused the close (the toggle-dismiss above) — that click
     must stay a dismiss, not reopen what it just closed. */
  const persistedRef = useRef(persisted);
  persistedRef.current = persisted;
  const triggerPointerDownRef = useRef(false);
  const closeFromTriggerPointerDownRef = useRef(false);
  const triggerOnClick = useCallback(() => {
    if (!openRef.current && persistedRef.current) {
      if (closeFromTriggerPointerDownRef.current) {
        closeFromTriggerPointerDownRef.current = false;
        triggerPointerDownRef.current = false;
        return;
      }
      onOpenChange?.(true);
    }
  }, [onOpenChange]);

  const triggerEl = React.isValidElement(trigger) ? (trigger as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void; onKeyDown?: (e: React.KeyboardEvent) => void; onKeyDownCapture?: (e: React.KeyboardEvent) => void; onPointerDown?: (e: React.PointerEvent) => void; onPointerDownCapture?: (e: React.PointerEvent) => void; onFocus?: (e: React.FocusEvent) => void; onBlur?: (e: React.FocusEvent) => void; ref?: React.Ref<HTMLElement>; type?: string }>) : null;
  /* Focus we restore ourselves (after a commit/Escape) must not look like the
     USER focusing the field: a consumer's `onFocus={() => setOpen(true)}` would
     instantly reopen the menu we just closed (the "click a row and it pops
     straight back open" loop). */
  const restoringFocusRef = useRef(false);
  /* Focus the combobox field as a KIT action (close, panel focus steal) — the
     consumer's onFocus must not read it as the user re-entering the control
     and reopen what we just closed. */
  const restoreFocusToTrigger = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    restoringFocusRef.current = true;
    trigger.focus({ preventScroll: true });
    /* The focus event can reach React after this call returns — hold the
       flag for the rest of the tick. */
    setTimeout(() => { restoringFocusRef.current = false; }, 0);
  }, []);
  const triggerNode = triggerEl
    ? React.cloneElement(triggerEl, {
        ref: (node: HTMLElement | null) => {
          triggerRef.current = node;
          /* Clone-based trigger: keep the consumer's ref alive too. */
          const consumerRef = triggerEl.props.ref;
          if (typeof consumerRef === 'function') consumerRef(node);
          else if (consumerRef) (consumerRef as React.MutableRefObject<HTMLElement | null>).current = node;
        },
        /* Radix's trigger primitive merges `type="button"` onto the child; a
           text field trigger-as-search must stay a text field. */
        ...(externalSearch ? { type: triggerEl.props.type ?? 'text' } : {}),
        ...(externalSearch ? {
          /* A text field that opens a list IS a combobox, and the highlighted
             row must be announced — the field is outside the popup, so the
             only link screen readers get is `aria-activedescendant`. */
          role: 'combobox',
          'aria-autocomplete': 'list',
          'aria-controls': open ? `${menuId}-content` : undefined,
          'aria-activedescendant': open && highlight.highlightedIndex >= 0
            ? `${menuId}-opt-${highlight.highlightedIndex}`
            : undefined,
        } : {}),
        onPointerDownCapture: (e: React.PointerEvent) => {
          triggerEl.props.onPointerDownCapture?.(e);
          /* Radix's trigger toggle runs on the CHILD's bubble handler, before
             ours — mark the pointer interaction in the capture phase so
             `handleOpenChange` can tell a toggle-click from a real dismissal. */
          triggerPointerDownRef.current = true;
          closeFromTriggerPointerDownRef.current = false;
          setTimeout(() => { triggerPointerDownRef.current = false; }, 0);
        },
        onPointerDown: (e: React.PointerEvent) => {
          triggerEl.props.onPointerDown?.(e);
          seedMenuPointer(e.currentTarget?.ownerDocument ?? currentDocument, e);
          /* Trigger-as-search: the field IS the search box. Radix's trigger
             toggles on pointerdown and prevents the field's focus default —
             both would make it untypable. Open it ourselves and keep the
             caret in the field; the controlled query drives the filter. */
          if (externalSearch) {
            e.preventDefault();
            const wasOpen = openRef.current;
            if (!wasOpen) onOpenChange?.(true);
            const el = triggerRef.current;
            el?.focus();
            /* Opening on a committed value puts the caret WHERE YOU CLICKED by
               default — the next keystroke would append to "Asia/Tokyo" and
               match nothing. Select it so typing starts a new search (the
               native combobox model). Never on an already-open field: there
               the click is caret placement. */
            if (!wasOpen && el instanceof HTMLInputElement) el.select();
          } else if (!openRef.current && persistedRef.current && !closeFromTriggerPointerDownRef.current) {
            /* Reopen during the close morph — from the POINTERDOWN, not the
               click. Touch triggers (and the PageToolbar guard) never deliver
               that click, so a fast "pick, then reopen" used to leave the
               menu stuck invisible until the morph finished. */
            onOpenChange?.(true);
          }
        },
        /* Space is a printable search character, but Radix treats it as the
           trigger's open/close key. Keep it in the field. */
        onKeyDownCapture: (e: React.KeyboardEvent) => {
          triggerEl.props.onKeyDownCapture?.(e);
          if (externalSearch && e.key === ' ') e.stopPropagation();
        },
        onClick: (e: React.MouseEvent) => {
          triggerEl.props.onClick?.(e);
          triggerOnClick();
        },
        /* A kit-driven focus restore is not a user focus (see above). */
        onFocus: (e: React.FocusEvent) => {
          if (restoringFocusRef.current) {
            restoringFocusRef.current = false;
            return;
          }
          triggerEl.props.onFocus?.(e);
        },
        /* Focus leaving the field ends the search session: Tab (or any focus
           move that does not land in the panel) must close the list, not leave
           an orphan panel floating with the keyboard elsewhere. The panel's
           own focused row is legitimate — keep it open for the pending click. */
        onBlur: (e: React.FocusEvent) => {
          triggerEl.props.onBlur?.(e);
          if (!externalSearch || !openRef.current) return;
          const next = e.relatedTarget as Node | null;
          if (next && (contentElRef.current?.contains(next) || triggerRef.current?.contains(next))) return;
          /* relatedTarget is unreliable for non-focusable menu rows — decide
             once focus has actually settled. */
          setTimeout(() => {
            const el = triggerRef.current;
            if (!el || !openRef.current) return;
            const active = el.ownerDocument.activeElement;
            if (active && (el.contains(active) || contentElRef.current?.contains(active))) return;
            onOpenChange?.(false);
            onClose?.();
          }, 0);
        },
        /* Combobox mode (externalSearch): the trigger field IS the search box,
           so it also drives the menu's keyboard — arrows move the single
           highlight and Enter activates the highlighted (or first visible)
           row. Filtering itself follows the VALUE (see filterQuery), so no
           input method is special-cased here. */
        onKeyDown: (e: React.KeyboardEvent) => {
          triggerEl.props.onKeyDown?.(e);
          if (!externalSearch || !openRef.current) return;
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const items = highlight.items;
            if (items.length === 0) return;
            const dir = e.key === 'ArrowDown' ? 1 : -1;
            const next = (highlight.highlightedIndex + dir + items.length) % items.length;
            highlight.setHighlighted(next, 'keyboard');
          } else if (e.key === 'Enter') {
            e.preventDefault();
            if (isImeConfirm(e)) return;
            const idx = highlight.highlightedIndex;
            const item = highlight.items[idx >= 0 ? idx : 0];
            item?.activate();
          }
        },
      })
    : trigger;

  const searchEmptyBlock = (
    <div data-menu-search-empty className="px-3 py-3 text-center">
      <div style={{ fontSize: tokens.menu.row.fs }} className="font-medium text-[color:var(--ui-text-muted)]">No matches for “{filterQuery.trim()}”</div>
      <div style={{ fontSize: tokens.meta.fs }} className="mt-0.5 text-[color:var(--ui-text-faint)]">Try a different search.</div>
    </div>
  );

  const contentClasses = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${scrollable ? 'overflow-hidden' : 'overflow-y-auto scrollbar-custom'}`;
  /* Visual sticky-header shadow state follows whichever scroll root owns
     this menu's rows (root Content for plain menus, [data-menu-items] for
     searchable/selection menus). */
  useEffect(() => {
    if (!open || !contentReady) return;
    const host = contentElRef.current;
    if (!host) return;
    const scroller = host.querySelector<HTMLElement>('[data-menu-items]') ?? host;
    return observeStuckStickyHeaders(scroller);
  }, [open, contentReady, scrollable]);

  return (
    <RadixDropdownMenu.Root open={open || persisted} onOpenChange={handleOpenChange} modal={false}>
      <RadixDropdownMenu.Trigger asChild>
        {triggerNode}
      </RadixDropdownMenu.Trigger>
      <RadixDropdownMenu.Portal container={portalContainer}>
        <DropdownThemeContext.Provider value={theme}>
        <DropdownThemeAttrsContext.Provider value={menu.attrs}>
          <SubmenuContext.Provider value={{ chain: subChain, setChain: setSubChain, morph, keyboardOpened: keyboardOpenedSub, setKeyboardOpened: setKeyboardOpenedSub }}>
            <MenuHighlightContext.Provider value={highlight}>
              <MenuSearchContext.Provider value={{ query, setQuery }}>
                <SelectionContext.Provider value={selectionActive ? selection : null}>
                <MenuIdContext.Provider value={menuId}>
                <RadixDropdownMenu.Content
                  id={`${menuId}-content`}
                  ref={setComposedRef}
                  onEscapeKeyDown={onEscapeKeyDown}
                  onPointerMoveCapture={guardRadixClippedHoverFocus}
                  /* Trigger-as-search: the FIELD keeps the keyboard (the ARIA
                     combobox model) — a focusable panel lets Radix's open
                     autofocus grab it, which swallowed the first keystroke
                     when the list opened BY typing, and re-focused the first
                     row on the way back. Without a tabindex the panel cannot
                     be focused; rows stay clickable/focusable as usual. */
                  tabIndex={externalSearch ? undefined : -1}
                  {...menu.attrs}
                  data-ui-fixed
                  className={`${contentClasses} ${width || ''} ${contentClassName || ''}`}
                  style={{
                    touchAction: 'manipulation',
                    position: nextFloating ? 'absolute' : 'fixed',
                    left: pos.left,
                    top: pos.top,
                    /* No width class: the menu sizes to its CONTENT (text must
                       never clip) but never narrower than the trigger — the
                       min-width floor keeps the trigger-matched look. */
                    minWidth: width ? undefined : (triggerWidth || undefined),
                    maxHeight: pos.maxH,
                    visibility: pos.ready ? 'visible' : 'hidden',
                  }}
                  onPointerLeave={highlight.pointerLeave}
                  /* A tap inside ANY menu surface (a nested card is portaled as
                     a sibling) is never "outside" this menu — otherwise iOS's
                     first tap closed the dropdown instead of selecting the row.
                     The TRIGGER is outside the content DOM too, but its own tap
                     is this menu's toggle, not a dismissal: on touch Radix
                     defers this outside-dismissal to the CLICK, so a trigger
                     tap that REOPENED during the close morph was immediately
                     closed again by the deferred click (the "tap, nothing
                     happens, tap again" bug). Let the trigger's own handlers
                     own opening/closing. */
                  onPointerDownOutside={e => {
                    const target = e.target as Element | null;
                    if (target?.closest('[role="menu"], [data-radix-menu-content]')) e.preventDefault();
                    if (target && triggerRef.current && triggerRef.current.contains(target)) e.preventDefault();
                  }}
                  /* While a nested card is open, a FOCUS move into it is not
                     an outside dismissal: the child is a separate portal/layer
                     but still part of this menu. Radix only checks DOM
                     branches here, so the root used to close the moment the
                     submenu card took focus on touch. Pointer-down dismissals
                     are still handled (and guarded to menu targets above). */
                  onInteractOutside={e => {
                    if (e.type === 'dismissableLayer.focusOutside' && subChain.length > 0) e.preventDefault();
                  }}
                  /* Trigger-as-search: the field owns the keyboard. Anything
                     that focuses the menu (Radix's open autofocus, a stray
                     click) hands it straight back, so typing never dies. */
                  /* Trigger-as-search: the panel itself must never keep the
                     keyboard (a scrollable div is implicitly focusable in
                     Chromium, so Radix's open autofocus can land on it). Hand
                     focus straight back — in the CAPTURE phase, before Radix's
                     roving group moves it on to the first ROW. */
                  onFocusCapture={externalSearch ? e => {
                    if (e.target !== e.currentTarget) return;
                    e.stopPropagation();
                    restoreFocusToTrigger();
                  } : undefined}
                  /* The trigger is outside the popup — but it is part of the
                     control, not "the page". Radix dismisses on ANY focus
                     outside the content: reopening quickly after a close let
                     the previous tap's trailing focus land on the trigger (or
                     on the dialog around it / a nested menu card) and
                     self-close the just-opened menu. Focus landing on the
                     trigger (or an ancestor containing it), a menu surface or
                     a Radix popper wrapper is never an outside dismissal.
                     Trigger-as-search fields keep their focus hand-back. */
                  onFocusOutside={e => {
                    const raw = e.target as Node | null;
                    const target = raw instanceof Element ? raw : raw?.parentElement ?? null;
                    const trigger = triggerRef.current;
                    if (target && trigger && (
                      target === trigger || trigger.contains(target) || target.contains(trigger)
                    )) {
                      e.preventDefault();
                      return;
                    }
                    if (target?.closest(
                      '[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]',
                    )) {
                      e.preventDefault();
                    }
                  }}
                  /* Trigger-as-search: after a selection/close the keyboard
                     belongs back in the field, not on the body. */
                  onCloseAutoFocus={externalSearch ? e => {
                    e.preventDefault();
                    restoreFocusToTrigger();
                  } : undefined}
                >
                  {internalSearch && (
                    <div className="shrink-0 px-0 pt-1 pb-1" style={{ paddingRight: searchGutter }}>
                      <div data-menu-search className="ui-item ui-item-highlighted flex items-center gap-2 rounded" style={searchBoxStyle}>
                        {searchIcon !== null && (
                          <span
                            data-menu-search-icon
                            className="ui-icon shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                            style={{ width: searchIconBtn.icon, height: searchIconBtn.icon }}
                          >
                            {searchIcon === undefined ? <Search /> : searchIcon}
                          </span>
                        )}
                        <input
                          ref={searchInputRef}
                          value={query}
                          onChange={e => setQuery(e.target.value)}
                          placeholder={searchPlaceholder ?? 'Search…'}
                          className="flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
                        />
                        {query ? (
                          <TouchButton
                            tabIndex={-1}
                            aria-label="Clear search"
                            className="shrink-0 ui-icon-btn rounded flex items-center justify-center"
                            style={{ width: searchIconBtn.box, height: searchIconBtn.box }}
                            onPointerDown={e => e.stopPropagation()}
                            onClick={() => { setQuery(''); searchInputRef.current?.focus(); }}
                          >
                            <X style={{ width: searchIconBtn.icon, height: searchIconBtn.icon }} />
                          </TouchButton>
                        ) : (
                          <span className="shrink-0" style={{ width: searchIconBtn.icon, height: searchIconBtn.icon }} />
                        )}
                      </div>
                    </div>
                  )}
                  {scrollable ? (
                    <div data-menu-items className="flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col">
                      <MenuScrollCue edge="top" show={menuOverflow.top} />
                      {children}
                      {searchEmpty && searchEmptyBlock}
                      <MenuScrollCue edge="bottom" show={menuOverflow.bottom} />
                    </div>
                  ) : (
                    <>
                      <MenuScrollCue edge="top" show={menuOverflow.top} />
                      {children}
                      {searchEmpty && searchEmptyBlock}
                      <MenuScrollCue edge="bottom" show={menuOverflow.bottom} />
                    </>
                  )}
                  {selectionActive && multiple?.footer !== false && (
                    <SelectionFooter
                      count={selection.count}
                      max={multiple?.max}
                      hiddenCount={multiple?.hiddenNote === false ? 0 : selection.hiddenCount}
                      clear={multiple?.clear !== false}
                      theme={theme}
                      onClear={selection.clear}
                      hero={{
                        label: heroLabel,
                        onClick: () => { selection.commit(); handleOpenChange(false); },
                        disabled: selection.count === 0,
                      }}
                    />
                  )}
                </RadixDropdownMenu.Content>
                </MenuIdContext.Provider>
                </SelectionContext.Provider>
              </MenuSearchContext.Provider>
            </MenuHighlightContext.Provider>
          </SubmenuContext.Provider>
        </DropdownThemeAttrsContext.Provider>
        </DropdownThemeContext.Provider>
      </RadixDropdownMenu.Portal>
    </RadixDropdownMenu.Root>
  );
}

// ── Item Manager Dropdown ──

export interface ItemManagerItem {
  id: string;
  name: string;
  /** Protected row (e.g. a built-in preset): selectable, but no rename /
   *  duplicate / delete actions are rendered. */
  builtin?: boolean;
}

/** Extra per-row icon action rendered BEFORE the native rename / duplicate /
 *  delete buttons. Generic: consumers supply the icon and handler. */
export interface ItemManagerItemAction {
  id: string;
  /** Accessible name (icon-only action). */
  label: string;
  /** Tooltip text; defaults to `label`. */
  tooltip?: string;
  icon: React.ReactNode;
  onSelect: (item: ItemManagerItem) => void;
  disabled?: boolean;
  /** Close the menu after firing (default true). */
  closeOnSelect?: boolean;
}

/** Extra footer menu row appended to the manager's own actions. */
export interface ItemManagerFooterAction {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  onSelect: () => void;
  disabled?: boolean;
  danger?: boolean;
  /** Close the menu after firing (default true). */
  closeOnSelect?: boolean;
}

/** Result of `onCreate`: a string id (existing behavior), or `{ id, name }`
 *  to start an in-place draft with an initial name (e.g. a default "v02"). */
export type ItemManagerCreateResult = string | { id: string; name?: string } | void;

export interface ItemManagerDropdownProps {
  open: boolean;
  onClose: (open: boolean) => void;
  items: ItemManagerItem[];
  activeId: string;
  onSelect: (id: string) => void;
  /** Return an error string to keep the editor open and show it inline. */
  onRename: (id: string, name: string) => string | void;
  onDuplicate?: (id: string) => string | void;
  onDelete: (id: string) => void;
  onCreate?: () => ItemManagerCreateResult;
  onImport?: () => void;
  onExport?: () => void;
  onReset?: () => void;
  onTrash?: () => void;
  closeOnSelect?: boolean;
  readOnly?: boolean;
  theme?: DropdownTheme;
  align?: 'left' | 'right';
  label: string;
  header: string;
  itemLabel?: string;
  trigger: React.ReactNode;
  minItems?: number;
  /** Renders each item's label (e.g. styled previews) — falls back to the
   *  plain name when omitted. */
  itemRender?: (item: ItemManagerItem) => React.ReactNode;
  /** Passed through to DropdownMenu (trigger-anchored morph, default true). */
  morph?: boolean;
  /** Passed through to DropdownMenu (popup content classes, e.g. z-index). */
  contentClassName?: string;
  /** Additional per-row icon actions, rendered before the native row actions. */
  itemActions?: (item: ItemManagerItem) => readonly ItemManagerItemAction[];
  /** Additional footer menu rows, rendered after the manager's own actions. */
  footerActions?: readonly ItemManagerFooterAction[];
}

/** One manager row's name cell — coarse taps act on pointerup (roadmap 337),
 *  exactly like DropdownItem, so a swallowed click never costs a second tap. */
function ManagerNameItem({
  item,
  isActive,
  itemSize,
  itemRender,
  closeOnSelect,
  onSelect,
  d,
}: {
  item: { id: string; name: string };
  isActive: boolean;
  itemSize: React.CSSProperties;
  itemRender?: (item: { id: string; name: string }) => React.ReactNode;
  closeOnSelect?: boolean;
  onSelect: (id: string) => void;
  d: ReturnType<typeof getDropdownClasses>;
}) {
  const tap = useCoarseItemTap(() => onSelect(item.id));
  return (
    <RadixDropdownMenu.Item
      style={itemSize}
      className={`flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${d.rowText} ${isActive ? '' : d.rowTextHover}`}
      onSelect={e => {
        /* Ghost click: the gesture never started on this row (roadmap 338). */
        if (tap.takeGhost()) { e.preventDefault(); return; }
        if (tap.suppressSelect()) {
          if (!closeOnSelect) e.preventDefault();
          return;
        }
        if (closeOnSelect) onSelect(item.id);
        else { e.preventDefault(); onSelect(item.id); }
      }}
      onClick={tap.onClick}
      onPointerDown={tap.onPointerDown}
      onPointerUp={tap.onPointerUp}
      onPointerCancel={tap.onPointerCancel}
      onTouchStart={() => {}}
    >
      <span className={`truncate ${isActive ? d.rowActiveText : ''}`}>{itemRender ? itemRender(item) : item.name}</span>
    </RadixDropdownMenu.Item>
  );
}

/** Radix menu row with the shared coarse tap contract (pointerup activation
 *  once; the synthetic click only lets Radix close; ghost clicks ignored).
 *  Item-manager action rows own their chip styling and close path. */
type ManagerActionItemProps = Omit<
  React.ComponentProps<typeof RadixDropdownMenu.Item>,
  'onSelect' | 'onClick' | 'onPointerDown' | 'onPointerUp' | 'onPointerCancel' | 'disabled' | 'children'
> & {
  onActivate: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
};

function ManagerActionItem({ onActivate, disabled, className, style, children, ...rest }: ManagerActionItemProps) {
  const tap = useCoarseItemTap(onActivate, !!disabled);
  return (
    <RadixDropdownMenu.Item
      {...rest}
      disabled={disabled}
      style={style}
      className={className}
      onSelect={e => {
        e.preventDefault();
        if (tap.takeGhost()) return;
        if (tap.suppressSelect()) return;
        if (disabled) return;
        onActivate();
      }}
      onClick={tap.onClick}
      onPointerDown={tap.onPointerDown}
      onPointerUp={tap.onPointerUp}
      onPointerCancel={tap.onPointerCancel}
      onTouchStart={() => {}}
    >
      {children}
    </RadixDropdownMenu.Item>
  );
}

export function ItemManagerDropdown({
  open,
  onClose,
  items,
  activeId,
  onSelect,
  onRename,
  onDuplicate,
  onDelete,
  onCreate,
  onImport,
  onExport,
  onReset,
  onTrash,
  closeOnSelect,
  readOnly = false,
  theme,
  align,
  label,
  header,
  itemLabel,
  trigger,
  minItems = 1,
  itemRender,
  morph = true,
  contentClassName,
  itemActions,
  footerActions,
}: ItemManagerDropdownProps) {
  const d = getDropdownClasses(theme);
  const tokens = useMenuTokens();
  const itemSize = useItemSize();
  const headerSize = useMenuHeaderSize();
  const actionButton = tokens.menu.actionButton;
  const actionButtonStyle: React.CSSProperties = { width: actionButton.box, height: actionButton.box };
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [renameError, setRenameError] = useState<string | null>(null);
  /* Live ref so commitRename reads the LATEST value from any closure (the
     document-capture Enter handler is registered once per editingId and would
     otherwise commit a stale value). */
  const editValueRef = useRef(editValue);
  editValueRef.current = editValue;
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  /* The list mounts in Radix's PORTAL a commit AFTER `open` flips — an effect
     keyed on `[open]` read `listRef.current === null` and never attached the
     keyboard listener (the manager's bespoke arrows were dead until a
     rename). Track the node so the listener attaches when it exists. */
  const [listEl, setListEl] = useState<HTMLDivElement | null>(null);
  const setListNode = useCallback((node: HTMLDivElement | null) => {
    listRef.current = node;
    setListEl(node);
  }, []);
  /* Inline rename lives inside the scrolling item list: keyboard/zoom
     resizes and panel flips move the row out of the visible band, so reveal
     it through the shared keyboard-aware floating viewport. */
  const keyboardViewport = useKeyboardViewport({ enabled: editingId !== null });
  const keyboardViewportRef = useRef(keyboardViewport.viewport);
  /* Keep the last measured geometry when edit mode ends so focus restoration
     still reveals the row above a keyboard that is still open. */
  if (keyboardViewport.viewport.width > 0 && keyboardViewport.viewport.height > 0) {
    keyboardViewportRef.current = keyboardViewport.viewport;
  }
  const editedRowIdRef = useRef<string | null>(null);
  const revealEditingRow = useCallback(() => {
    revealMenuRowInViewport(inputRef.current, listRef.current, keyboardViewportRef.current);
  }, []);

  // A manager list opens with its ACTIVE item already in view — the shared
  // preselected-surface contract (pre-paint reveal, then frozen once the
  // pointer engages; see revealInScroller.ts).
  const reveal = useRevealRowOnOpen({
    open,
    scroller: () => listRef.current,
    row: () => listRef.current?.querySelector<HTMLElement>('[data-active="1"]') ?? null,
  });

  /* ItemManager keyboard (bespoke — its rows are specialized, not registered
     highlight items): ArrowUp/Down move between the item ROWS and the footer
     actions below; ArrowLeft/Right — only while a ROW is focused — focus the
     row's action buttons (pencil/copy/trash) and move between them. The
     rename input's arrows pass through untouched. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('input, textarea, [contenteditable]')) {
        /* The rename input's own onKeyDown is unreachable — Radix's popper
           content wrapper stops keydown at capture before the portal content,
           so the browser never delivers it to the input. Handle Enter (commit)
           / Escape (cancel) here at DOCUMENT capture, which fires first. */
        if (editingId && target === inputRef.current) {
          if (e.key === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); if (isImeConfirm(e)) return; commitRename(); }
          else if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); cancelRename(); }
        }
        return;
      }
      const menu = listRef.current?.closest('.ui-menu');
      if (!menu || !menu.contains(e.target as Node)) return;
      const doc = menu.ownerDocument;
      /* EVERY row's name item — `data-active` marks only the selected row, so
         selecting on it walked the active row + the footer and skipped every
         other item (the second arrow landed on "Reset"/"New"). */
      const rowNames = [...menu.querySelectorAll<HTMLElement>('[data-im-row] > [role="menuitem"]:first-child')];
      /* Scope to the footer CONTAINER: the loose `div:last-child` selector also
         matched the last ROW's wrapper and duplicated its item at the end. */
      const footerItems = [...menu.querySelectorAll<HTMLElement>(':scope > div:last-child > [role="menuitem"]')];
      const vertical = [...rowNames, ...footerItems];
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopImmediatePropagation();
        const a = doc.activeElement as HTMLElement | null;
        let cur = a ? vertical.indexOf(a) : -1;
        if (cur < 0 && a) {
          const row = a.closest('[data-im-row]');
          const nameItem = row?.querySelector<HTMLElement>('[role="menuitem"]:first-child');
          if (nameItem) cur = rowNames.indexOf(nameItem);
        }
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        const next = cur < 0 ? (dir === 1 ? 0 : vertical.length - 1) : (cur + dir + vertical.length) % vertical.length;
        const nextEl = vertical[next];
        nextEl?.focus({ preventScroll: true });
        /* focus({preventScroll}) deliberately leaves the page alone — the row
           must still be revealed inside the manager's own list. */
        revealRowInScroller(nextEl?.closest<HTMLElement>('[data-im-row]') ?? nextEl, 'nearest', listRef.current);
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const a = doc.activeElement as HTMLElement | null;
        const row = a?.closest('[data-im-row]') as HTMLElement | null;
        if (!row) return; // footer actions have no buttons to move into
        e.preventDefault();
        e.stopImmediatePropagation();
        const buttons = [...row.querySelectorAll<HTMLElement>('[role="menuitem"]')].slice(1);
        if (buttons.length === 0) return;
        const curBtn = a && row.contains(a) ? buttons.indexOf(a) : -1;
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = curBtn < 0 ? 0 : (curBtn + dir + buttons.length) % buttons.length;
        buttons[next]?.focus({ preventScroll: true });
        return;
      }
    };
    const doc = listEl?.ownerDocument ?? null;
    doc?.addEventListener('keydown', onKey, { capture: true });
    return () => doc?.removeEventListener('keydown', onKey, { capture: true });
  }, [open, editingId, listEl]);

  /* Focus synchronously inside the tap/click's layout commit (iOS raises the
     keyboard inside a user gesture), without the native focus scroll/pan. */
  useLayoutEffect(() => {
    if (!editingId) return;
    editedRowIdRef.current = editingId;
    const el = inputRef.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.select();
    revealEditingRow();
  }, [editingId, revealEditingRow]);

  /* The panel resizes/repositions on keyboard + zoom changes; keep the
     inline editor row inside the list's visible band above the keyboard. */
  useLayoutEffect(() => {
    if (!editingId) return undefined;
    revealEditingRow();
    const list = listRef.current;
    if (!list || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => revealEditingRow());
    ro.observe(list);
    return () => ro.disconnect();
  }, [editingId, listEl, keyboardViewport.viewport, revealEditingRow]);

  useEffect(() => {
    if (!editingId) return;
    const item = items.find(i => i.id === editingId);
    if (item && !editValue) setEditValue(item.name);
    const raf = requestAnimationFrame(() => {
      const el = inputRef.current;
      if (!el) return;
      el.focus({ preventScroll: true });
      el.select();
      revealEditingRow();
    });
    /* Focus guard: Radix restores focus to the menu content after an item
       select, and webkit's focus lands ~250ms late, so in the CREATE flow the
       input's focus can be stolen several frames after it mounts. Poll for the
       FULL window (600ms) and re-assert whenever the input isn't the active
       element — never stop just because one tick saw it focused. */
    let attempts = 0;
    const guard = window.setInterval(() => {
      const el = inputRef.current;
      attempts++;
      if (!el || attempts > 12) {
        clearInterval(guard);
        return;
      }
      if (el.ownerDocument.activeElement !== el) {
        el.focus({ preventScroll: true });
        /* Re-assert the select-all too — webkit drops the selection when the
           focus is stolen and restored, leaving the caret stranded. */
        el.select();
        revealEditingRow();
      }
    }, 50);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(guard);
    };
  }, [editingId, revealEditingRow]);

  /* Commit/cancel unmounts the inline input; return focus to the edited row
     (or the menu itself when a cancelled draft row disappeared) instead of
     dropping it on <body>, and keep that row visible in the list. */
  useEffect(() => {
    if (editingId) return;
    const targetId = editedRowIdRef.current;
    if (!targetId) return;
    editedRowIdRef.current = null;
    const list = listRef.current;
    const menu = list?.closest<HTMLElement>('[role="menu"]');
    if (!menu || !list) return;
    const row = Array.from(list.querySelectorAll<HTMLElement>('[data-im-row]'))
      .find(el => el.getAttribute('data-im-row') === targetId) ?? null;
    const target = row?.querySelector<HTMLElement>('[role="menuitem"]') ?? menu;
    if (!target.isConnected) return;
    target.focus({ preventScroll: true });
    if (row) revealMenuRowInViewport(row, list, keyboardViewportRef.current);
  }, [editingId]);

  useEffect(() => {
    if (editingId) {
      const item = items.find(i => i.id === editingId);
      if (item && !editValue) {
        setEditValue(item.name);
      }
    }
  }, [editingId, items]);

  const startRename = (id: string, name: string) => {
    setRenameError(null);
    setEditingId(id);
    setEditValue(name);
  };

  const commitRename = () => {
    if (!editingId) return;
    const value = editValueRef.current.trim();
    const editingExisting = items.some(i => i.id === editingId);
    if (!value) {
      /* An existing row keeps its name; an unnamed draft is simply dropped. */
      if (!editingExisting) {
        const error = onRename(editingId, value);
        if (typeof error === 'string' && error) {
          setRenameError(error);
          return;
        }
      }
      setEditingId(null);
      setEditValue('');
      setRenameError(null);
      return;
    }
    const error = onRename(editingId, value);
    if (typeof error === 'string' && error) {
      setRenameError(error);
      return;
    }
    setRenameError(null);
    setEditingId(null);
    setEditValue('');
  };

  const cancelRename = () => {
    setEditingId(null);
    setEditValue('');
    setRenameError(null);
  };

  const createLabel = itemLabel || header.replace(/S$/, '').replace(/s$/, '');
  const closeForAction = () => {
    setEditingId(null);
    setEditValue('');
    setRenameError(null);
    onClose(false);
  };
  const beginCreate = () => {
    if (!onCreate) return;
    const created = onCreate();
    if (!created) return;
    const id = typeof created === 'string' ? created : created.id;
    const initialName = typeof created === 'string' ? '' : (created.name ?? '');
    if (id) startRename(id, initialName);
  };
  const draftEditing = !!editingId && !items.some(item => item.id === editingId);
  const draftItemName = `new ${createLabel}`;
  /* ONE editor JSX for both renaming a real row and naming an in-place
   * create draft (the footer's "New …" action slot). */
  const renderEditFields = (isDraft: boolean, itemName: string) => (
    <>
      <div className="flex-1 min-w-0 flex items-center">
        <input
          ref={inputRef}
          value={editValue}
          aria-label={isDraft ? `Name new ${createLabel}` : `Rename ${itemName}`}
          onFocus={revealEditingRow}
          onChange={e => { setEditValue(e.target.value); if (renameError) setRenameError(null); }}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (isImeConfirm(e)) return; commitRename(); } if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancelRename(); } }}
          className="w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable"
          style={{
            ...itemSize,
            ...(isDraft && !(tokens.coarse && tokens.scale > 0) ? { lineHeight: '16px' } : null),
            ...(tokens.coarse && tokens.scale > 0
              ? { fontSize: TOUCH_EDITABLE_FONT, lineHeight: `${Math.max(20, tokens.menu.row.lineHeight)}px` }
              : null),
          }}
        />
      </div>
      <ManagerActionItem
        aria-label={isDraft ? `Create ${createLabel}` : `Confirm rename ${itemName}`}
        title={isDraft ? `Create ${createLabel}` : `Confirm rename ${itemName}`}
        className={`shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${d.editConfirm}`}
        style={actionButtonStyle}
        onActivate={() => commitRename()}
      >
        <Check width={actionButton.glyph} height={actionButton.glyph} aria-hidden />
      </ManagerActionItem>
      <ManagerActionItem
        aria-label={isDraft ? `Cancel new ${createLabel}` : `Cancel rename ${itemName}`}
        title={isDraft ? `Cancel new ${createLabel}` : `Cancel rename ${itemName}`}
        className={`shrink-0 rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${d.editCancel}`}
        style={actionButtonStyle}
        onActivate={() => cancelRename()}
      >
        <X width={actionButton.glyph} height={actionButton.glyph} aria-hidden />
      </ManagerActionItem>
    </>
  );
  const editErrorBlock = renameError ? (
    <p
      role="alert"
      data-im-error
      style={{ fontSize: tokens.meta.xsFs }}
      className="px-3 pb-1 leading-tight text-[color:var(--ui-danger-text)]"
    >
      {renameError}
    </p>
  ) : null;

  return (
    <DropdownMenu open={open} onOpenChange={(o) => {
      if (o) {
        setEditingId(null); setEditValue(''); setRenameError(null);
      } else {
        const editingExisting = !!editingId && items.some(i => i.id === editingId);
        if (editingId && editingExisting && editValue.trim()) {
          onRename(editingId, editValue.trim());
        }
        setEditingId(null); setEditValue(''); setRenameError(null);
      }
      if (!o || !readOnly) onClose(o);
    }} width="w-80" theme={theme} align={align} trigger={trigger} morph={morph} contentClassName={contentClassName}
      onEscapeKeyDown={(e) => {
        const target = e.target as HTMLElement | null;
        if (editingId && target && target.closest('input, textarea, [contenteditable]')) e.preventDefault();
      }}>
      <div style={headerSize} className="shrink-0 font-semibold uppercase tracking-wider ui-label">
        {header}
      </div>
      <div ref={setListNode} data-im-list onPointerEnter={reveal.engage} onPointerDown={reveal.engage} className="flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col">
      {items.map(item => {
        const isActive = item.id === activeId;
        const isEditing = editingId === item.id;
        const itemName = item.name.trim() || 'item';
        const builtin = !!item.builtin;
        const actions = itemActions?.(item) ?? [];
        return (
          <React.Fragment key={item.id}>
            <div data-im-row={item.id} data-active={isActive ? '1' : undefined} className={`scroll-my-4 flex items-center gap-1 rounded ${isActive || isEditing ? d.rowActiveBg : d.rowHoverBg} ${editingId && !isEditing ? 'opacity-40 pointer-events-none' : ''}`}>
              {isEditing ? (
                renderEditFields(false, itemName)
              ) : (
                <>
                  <ManagerNameItem
                    item={item}
                    isActive={isActive}
                    itemSize={itemSize}
                    itemRender={itemRender}
                    closeOnSelect={closeOnSelect}
                    onSelect={onSelect}
                    d={d}
                  />
                  {actions.map((action, index) => {
                    const disabled = readOnly || !!action.disabled;
                    const lastOnBuiltin = builtin && index === actions.length - 1;
                    return (
                      <span key={action.id} className="shrink-0 inline-flex">
                        <Tooltip content={action.tooltip ?? action.label}>
                          <ManagerActionItem
                            aria-label={action.label}
                            data-im-action={action.id}
                            style={actionButtonStyle}
                            className={`shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${isActive ? d.btnActive : d.btnBase}${lastOnBuiltin ? ' mr-1' : ''}${disabled ? ` ${d.btnDisabled}` : ''}`}
                            onActivate={() => {
                              action.onSelect(item);
                              if (action.closeOnSelect !== false) closeForAction();
                            }}
                            disabled={disabled}
                          >
                            {action.icon}
                          </ManagerActionItem>
                        </Tooltip>
                      </span>
                    );
                  })}
                  {!builtin && (
                    <>
                      <ManagerActionItem
                        aria-label={`Rename ${itemName}`}
                        title={`Rename ${itemName}`}
                        style={actionButtonStyle}
                        className={`shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${isActive ? d.btnActive : d.btnBase}`}
                        onActivate={() => startRename(item.id, item.name)}
                        disabled={readOnly}
                      >
                        <Pencil width={actionButton.glyph} height={actionButton.glyph} aria-hidden />
                      </ManagerActionItem>
                      {onDuplicate && (
                        <ManagerActionItem
                          aria-label={`Duplicate ${itemName}`}
                          title={`Duplicate ${itemName}`}
                          style={actionButtonStyle}
                          className={`shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${isActive ? d.btnActive : d.btnBase}`}
                          onActivate={() => { const newId = onDuplicate(item.id); if (newId) startRename(newId, `${item.name} Copy`); }}
                          disabled={readOnly}
                        >
                          <CopyPlus width={actionButton.glyph} height={actionButton.glyph} aria-hidden />
                        </ManagerActionItem>
                      )}
                      <ManagerActionItem
                        aria-label={`Delete ${itemName}`}
                        title={`Delete ${itemName}`}
                        style={actionButtonStyle}
                        className={`shrink-0 rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${items.length <= minItems ? d.btnDisabled : isActive ? d.btnDangerActive : d.btnDanger}`}
                        onActivate={() => onDelete(item.id)}
                        disabled={readOnly || items.length <= minItems}
                      >
                        <Trash2 width={actionButton.glyph} height={actionButton.glyph} aria-hidden />
                      </ManagerActionItem>
                    </>
                  )}
                </>
              )}
            </div>
            {isEditing && editErrorBlock}
          </React.Fragment>
        );
      })}
      </div>
      <div className="shrink-0">
        {onReset && (
          <>
            <RadixDropdownMenu.Separator className={d.separator} />
            <ManagerActionItem
              style={itemSize}
              className={`w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`}
              onActivate={onReset}
              disabled={readOnly}
            >
              <RotateCcw width={actionButton.glyph} height={actionButton.glyph} className={d.icon} />
              Reset to Default
            </ManagerActionItem>
          </>
        )}
        {(onCreate || onImport || onExport || onTrash || (draftEditing && !onCreate)) && (
          <RadixDropdownMenu.Separator className={d.separator} />
        )}
        {draftEditing && !onCreate && (
          <>
            <div data-im-draft-row className="scroll-my-4 flex items-center gap-1 rounded">
              {renderEditFields(true, draftItemName)}
            </div>
            {editErrorBlock}
          </>
        )}
        {onCreate && (
          draftEditing ? (
            <>
              <div data-im-draft-row className="scroll-my-4 flex items-center gap-1 rounded">
                {renderEditFields(true, draftItemName)}
              </div>
              {editErrorBlock}
            </>
          ) : (
            <ManagerActionItem
              style={itemSize}
              className={`w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`}
              onActivate={beginCreate}
              disabled={readOnly}
            >
              <Plus width={actionButton.glyph} height={actionButton.glyph} className={d.icon} />
              New {createLabel}
            </ManagerActionItem>
          )
        )}
        {onImport && (
          <ManagerActionItem
            style={itemSize}
            className={`w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`}
            onActivate={onImport}
            disabled={readOnly}
          >
            <svg width={actionButton.glyph} height={actionButton.glyph} className={d.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            Import
          </ManagerActionItem>
        )}
        {onExport && (
          <ManagerActionItem
            style={itemSize}
            className={`w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`}
            onActivate={onExport}
            disabled={readOnly}
          >
            <svg width={actionButton.glyph} height={actionButton.glyph} className={d.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
            Export
          </ManagerActionItem>
        )}
        {onTrash && (
          <ManagerActionItem
            style={itemSize}
            className={`w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`}
            onActivate={onTrash}
            disabled={readOnly}
          >
            <Trash2 width={actionButton.glyph} height={actionButton.glyph} className={d.icon} />
            Trash
          </ManagerActionItem>
        )}
        {footerActions && footerActions.length > 0 && (
          <>
            <RadixDropdownMenu.Separator className={d.separator} />
            {footerActions.map(action => {
              const disabled = readOnly || !!action.disabled;
              return (
                <ManagerActionItem
                  key={action.id}
                  data-im-footer-action={action.id}
                  style={itemSize}
                  className={`w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${action.danger ? d.itemDanger : d.itemDefault} ui-row`}
                  onActivate={() => {
                    action.onSelect();
                    if (action.closeOnSelect !== false) closeForAction();
                  }}
                  disabled={disabled}
                >
                  {action.icon}
                  {action.label}
                </ManagerActionItem>
              );
            })}
          </>
        )}
      </div>
    </DropdownMenu>
  );
}
