import React from 'react';
import { type LocalRect } from './floating';
import type { MultipleSelectionProps } from './selection';
export type DropdownTheme = 'light' | 'dark' | 'blue' | 'emerald';
export declare const DropdownThemeContext: React.Context<DropdownTheme>;
export declare const useDropdownTheme: () => DropdownTheme;
/** The parent menu's RESOLVED token attributes (`data-theme` / `data-mode` /
 *  `data-accent`). Submenus portal to the body, so they cannot inherit the
 *  parent content's CSS variables — they must paint the same attributes. The
 *  theme NAME alone is not enough: a menu that inherited `data-accent` (light
 *  or dark preset in an emerald/zinc project) would lose the accent. */
export declare const DropdownThemeAttrsContext: React.Context<Record<string, string>>;
export declare const useDropdownThemeAttrs: () => Record<string, string>;
/** Shared row sizing for menu items AND item-manager rows (padding + font +
 *  line-height) from the canonical menu tokens — ONE source for every dropdown
 *  row; MenuDensityProvider compact shrinks it on fine pointers. Consumers
 *  spread it as an inline style. */
export declare function useItemSize(): {
    padding: string;
    fontSize: string;
    lineHeight: string;
};
/** Accordion category items sit one small step right of their category
 *  opener — absolute left padding (row padding + the indent step), from the
 *  canonical tokens. Spread after `useItemSize()` so the hover highlight stays
 *  full width and only the row content moves. */
export declare function useAccordionItemIndent(): {
    paddingLeft: string;
};
/** Group-header sizing for grouped menus — canonical token family, one step
 *  smaller and tighter than a row so the category reads as a label. */
export declare function useMenuGroupSize(): {
    padding: string;
    fontSize: string;
    lineHeight: string;
};
/** Item-manager / menu section header sizing (its own canonical token recipe). */
export declare function useMenuHeaderSize(): {
    padding: string;
    fontSize: string;
    lineHeight: string;
};
export declare function getDropdownClasses(_theme?: DropdownTheme): {
    itemDefault: string;
    itemDanger: string;
    icon: string;
    rightAction: string;
    separator: string;
    headerPad: string;
    headerText: string;
    itemPad: string;
    input: string;
    rowHoverBg: string;
    rowActiveBg: string;
    rowActiveText: string;
    rowText: string;
    rowTextHover: string;
    btnBase: string;
    btnActive: string;
    btnDanger: string;
    btnDangerActive: string;
    btnDisabled: string;
    editConfirm: string;
    editCancel: string;
    btnSize: string;
    btnIcon: string;
};
/** Text a typeahead letter-jump matches against — walks one element level
 *  (labels may be wrapped in a span; icons live in the `icon` prop). */
export declare function menuItemLabel(children: React.ReactNode): string;
export declare const SubmenuContext: React.Context<{
    chain: string[];
    setChain: (fn: (c: string[]) => string[]) => void;
    morph: boolean;
    /** Set when the KEYBOARD opened a sub (ArrowRight/Enter on a trigger row) —
       pointer-opened subs must NOT pre-light their first item. */
    keyboardOpened: string | null;
    setKeyboardOpened: (id: string | null) => void;
}>;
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
export declare const MenuHighlightContext: React.Context<MenuHighlightApi | null>;
export declare const useMenuHighlight: () => MenuHighlightApi | null;
/** Live query for `searchable` menus. `DropdownItem` rows read this to hide
 *  themselves when filtered out; the menu owns the state (the input renders in
 *  the kit's DropdownMenu). */
export declare const MenuSearchContext: React.Context<{
    query: string;
    setQuery: (q: string) => void;
}>;
export declare const useMenuSearch: () => {
    query: string;
    setQuery: (q: string) => void;
};
/** Per-menu id prefix: rows get `${menuId}-opt-<index>` so a trigger-as-search
 *  field can name the highlighted row with `aria-activedescendant`. */
export declare const MenuIdContext: React.Context<string | null>;
export declare const useMenuId: () => string | null;
export declare function useMenuHighlightState(filter?: (item: MenuHighlightItem) => boolean): MenuHighlightApi;
/** Single-highlight row registration for a surface item — the SHARED contract
 *  behind both `DropdownItem` (Radix Item) and the rich-text `@` autocomplete
 *  rows (rendered outside a Radix menu, in an isolated root). Registers into
 *  the NEAREST MenuHighlightContext on mount (registration order = index);
 *  returns the row's index + whether it is the lit row + a pointer-hover
 *  setter. Menus without a provider get `api: null` → unlit, unregistered
 *  rows (bespoke surfaces keep their own behavior). */
export declare function useHighlightRow(opts: {
    label: () => string;
    activate: () => void;
    disabled?: boolean;
    group?: string;
    itemId?: string;
}): {
    api: MenuHighlightApi | null;
    myIndex: number;
    highlighted: boolean;
    setPointer: (idx: number) => void;
    pointerMove: (event: React.PointerEvent) => void;
};
/** Keyboard for a highlight surface: arrows move the single index, Enter/Space
 *  activate the highlighted item, letter typeahead jumps to the first match
 *  (500ms prefix buffer). The handler is created ONCE per hook instance and
 *  ATTACHED by the content's composed ref — the Radix portal content mounts
 *  in a LATER commit than the `open` flip, so a plain [open] effect would
 *  miss it. Registered at CAPTURE with stopImmediatePropagation so it always
 *  beats Radix's own roving focus/typeahead (which would light a second row).
 *  Menus WITHOUT registered highlight items (ItemManagerDropdown's bespoke
 *  rows) keep Radix's native keyboard handling untouched. */
export declare function useMenuKeys(active: boolean, api: MenuHighlightApi, handlerRef: React.MutableRefObject<(e: KeyboardEvent) => void>, opts?: {
    onCloseSub?: () => void;
    onFieldKey?: (e: KeyboardEvent) => boolean;
    onSelectAll?: () => void;
}): void;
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
export declare function useMenuKeyLock(active: boolean, api: MenuHighlightApi, keysHandlerRef: React.MutableRefObject<(e: KeyboardEvent) => void>, contentRef: React.RefObject<HTMLElement | null>, standDown: boolean, lockHandlerRef: React.MutableRefObject<(e: KeyboardEvent) => void>, opts?: {
    ignoreFields?: boolean;
    selectAll?: boolean;
}): void;
/** Manual wheel scrolling for portaled menu content (a Modal's scroll lock
 *  preventDefaults wheels outside the dialog; the v0.1.52 capture interceptor
 *  in useOverlayMorph already stops propagation for the content — this is the
 *  actual scroll, belt and suspenders with the interceptor). Attached by the
 *  content's composed ref (same later-commit reason as useMenuKeys); the
 *  handler is created ONCE so re-attaches during ref churn stay deduped. */
export declare function useMenuWheel(active: boolean, handlerRef: React.MutableRefObject<(e: WheelEvent) => void>): void;
/**
 * Bring a keyboard-highlighted row into view inside its own menu scroller,
 * clipped by the measured visible (keyboard-aware) viewport. The shared
 * scroller reveal owns sticky-header occlusion + scroll margins; the
 * clipped-band pass keeps the row above an on-screen keyboard and works at
 * pinch zoom (where the scroller helper pauses automatic reveals).
 */
export declare function revealMenuRowInViewport(row: HTMLElement | null | undefined, scroller: HTMLElement | null | undefined, viewport: LocalRect): void;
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
export default function DropdownMenu({ open, onClose, onOpenChange, trigger, align, width, theme: themeProp, children, morph, contentClassName, maxMenuHeight, initialHighlightIndex, searchable, searchPlaceholder, searchIcon, searchFilter, searchValue, onSearchValueChange, multiple, onEscapeKeyDown, }: DropdownMenuProps): React.JSX.Element;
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
export type ItemManagerCreateResult = string | {
    id: string;
    name?: string;
} | void;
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
export declare function ItemManagerDropdown({ open, onClose, items, activeId, onSelect, onRename, onDuplicate, onDelete, onCreate, onImport, onExport, onReset, onTrash, closeOnSelect, readOnly, theme, align, label, header, itemLabel, trigger, minItems, itemRender, morph, contentClassName, itemActions, footerActions, }: ItemManagerDropdownProps): React.JSX.Element;
