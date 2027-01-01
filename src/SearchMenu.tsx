import React, { useCallback, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Info, Plus, Search, X } from 'lucide-react';
import { getDropdownClasses, useAccordionItemIndent, useItemSize, useMenuGroupSize, revealMenuRowInViewport, type DropdownTheme } from './DropdownMenu';
import { useDropdownPosition } from './useDropdownPosition';
import { useFloatingEngineMode, useFloatingSurface, useKeyboardViewport, getFloatingLayer } from './floating';
import { useCurrentDocument, usePortalTarget } from './popout';
import { useOverlayMorph, MORPH_MS } from './overlayMorph';
import { inputCls, useInputSize } from './input';
import Button from './Button';
import MorphFieldShell, {
  canRestoreCollapsedTriggerFocus,
  focusCollapsedTrigger,
  useMorphWidth,
} from './MorphFieldShell';
import { IS_COARSE } from './device';
import { useMenuTokens } from './menuDensity';
import TouchButton from './TouchButton';
import { useCoarseItemTap } from './coarseItemTap';
import { canEditRecordItem, resolveRecordEdit, type RecordEdit, type RecordEditAction } from './recordEdit';
import { revealRowInScroller, useRevealRowOnOpen } from './revealInScroller';
import { isGenuineMenuPointerMove, useMenuPointerGuard } from './menuInputGuard';
import { observeStuckStickyHeaders } from './stickyHeaders';
import type { MorphFieldAction } from './morphFieldTypes';
import {
  buildSearchMenuRows,
  searchMenuContent,
  type SearchMenuGroup,
  type SearchMenuItem,
  type SearchMenuRow,
} from './searchMenuModel';
import { useSelection, NO_SELECTION_IDS } from './selection';
import type { MultipleSelectionProps } from './selection';
import { SelectionCheck, SelectionFooter } from './SelectionControls';
import { isImeConfirm } from './ime';
import { snapshotFocusNeighbors } from './modalFocus';

/**
 * SearchMenu — the shared "deep search" surface (roadmap 172, ui-kit).
 *
 * Two trigger modes:
 * - `expandable`: a button ("Search") that morphs into a text field on click
 *   and collapses back when done (select, Escape, outside click).
 * - `inline`: the field is always visible (the manager-sidebar pattern); click
 *   or focus opens the panel.
 *
 * The panel groups records under clickable category rows (icon + count), keeps
 * the keyboard in the field, supports comma tags (AND), and has a custom empty
 * state/action ("No matches" + "Add …"). No Radix menu — a search field must
 * keep focus, so the panel is positioned by the shared dropdown engine and the
 * input owns the keyboard.
 *
 * Value-field pickers: `browseAll` lists a single-kind catalogue flat on open
 * (no category rows) and `selectedId` marks the current value with a check and
 * scrolls it into view — the "open where I am" behaviour a form field needs.
 */

export type SearchMenuMode = 'expandable' | 'inline';

/** Imperative panel controls for a caller that owns the field (PickerField):
 *  the panel has no input of its own, so the field's keys drive it. */
export interface SearchMenuHandle {
  moveHighlight: (dir: 1 | -1) => void;
  /** Activate the lit row; false when nothing is lit (the field then commits). */
  activateHighlighted: () => boolean;
  close: () => void;
  selectAll: () => void;
  /** Replace the multi-select draft (a live field syncing its edited text). */
  setSelection: (ids: string[]) => void;
  /** Open the record editor for the highlighted eligible record (Alt+Enter).
   *  Returns false when the highlight is not an editable record. */
  editHighlighted: () => boolean;
  /** Move focus to the highlighted record's edit action button (F2). */
  focusEditHighlighted: () => boolean;
  /** True while a record editor session is open/suspended. */
  isEditing: () => boolean;
}

export interface SearchMenuEmptyAction {
  /** Row label; a function receives the current query. */
  label: string | ((query: string) => string);
  onClick: (query: string) => void;
  icon?: React.ReactNode;
}

export interface SearchMenuProps {
  items: SearchMenuItem[];
  /** Category registry (icon + count); records point at a group key. */
  groups?: SearchMenuGroup[];
  mode?: SearchMenuMode;
  /** Expandable mode: collapsed button label. */
  triggerLabel?: string;
  /** Expandable mode: the collapsed button's leading icon (default a
   *  magnifier). Pass the domain icon — MapPin for locations, UserPlus/Plus
   *  for adders — so the trigger says WHAT it opens. */
  triggerIcon?: React.ReactNode;
  /** Leading icon inside the search box (inline and expanded fields).
   *  Defaults to the trigger icon (a magnifier); pass `null` for a plain box
   *  or a custom node for a different glyph. */
  leadingIcon?: React.ReactNode | null;
  /** Expandable mode: the collapsed trigger's Button variant (default
   *  `primary`). Use `subtle` for an adder ("Add location", "Add role") and
   *  `outline` for a value field ("Report to") that must read as a field. */
  triggerVariant?: 'primary' | 'subtle' | 'outline';
  /** Extra classes on the collapsed trigger (e.g. a custom-value tint). */
  triggerClassName?: string;
  placeholder?: string;
  /** Controlled query (optional). */
  query?: string;
  onQueryChange?: (query: string) => void;
  onSelect: (item: SearchMenuItem) => void;
  /** Clicking a category row. */
  onSelectGroup?: (group: SearchMenuGroup) => void;
  /** Called whenever the surface closes/collapses. */
  onClose?: () => void;
  closeOnSelect?: boolean;
  /** Open the panel on click/focus with an empty query (category browse). */
  openOnFocus?: boolean;
  /** Category rows get a chevron that expands their records in the browse
   *  state (a tree-style category browser). */
  expandableGroups?: boolean;
  /** Browse state: show every group's records under a PLAIN category header —
   *  no chevron, nothing to click, so a short catalogue is one glance instead
   *  of one click per category. Implies the tree body renders even when
   *  `expandableGroups` is false; `groupExpandMode` still applies if both are
   *  set (chevrons + groups start open). */
  browseExpanded?: boolean;
  /** `multiple` = several categories can be open; `single` = opening one
   *  collapses the others (accordion). All-collapsed is always allowed. */
  groupExpandMode?: 'multiple' | 'single';
  /** Flat picker: the empty query lists every record with NO category rows.
   *  Use for a single-kind catalogue (timezones, one element category) where
   *  a group header would only repeat the trigger — pairs with `selectedId` so
   *  opening the menu shows the whole list at the current value. */
  browseAll?: boolean;
  /** The current value of a picker: that record renders selected (tint + check)
   *  and the panel scrolls it into view when it opens — the "we are here"
   *  anchor for a value field. Purely visual; selection still comes from
   *  `onSelect`. */
  selectedId?: string;
  autoFocus?: boolean;
  /** Expandable mode widths (px). `collapsedWidth: 'auto'` hugs the trigger
   *  content (a long value field shows its full label instead of a fixed box). */
  collapsedWidth?: number | 'auto';
  expandedWidth?: number;
  /** Panel width override (defaults to the trigger width). */
  panelWidth?: number | string;
  /** Never render narrower than this (px) — cell editors and chips whose
   *  anchor is a thin box still need a readable panel. */
  panelMinWidth?: number;
  /** Keep every row rendered while a query is typed; the query only moves the
   *  highlight (old I/E + D/N autocomplete). */
  keepAllRows?: boolean;
  maxMenuHeight?: number;
  theme?: DropdownTheme;
  /** Panel morph (default true). */
  morph?: boolean;
  emptyTitle?: string;
  emptyHint?: string;
  /** Custom empty body (replaces the title/hint block; the action stays). */
  renderEmpty?: (ctx: { query: string; close: () => void }) => React.ReactNode;
  /** Zero or more actions for the no-results state (fully caller-defined). */
  emptyActions?: SearchMenuEmptyAction[];
  /** Standing actions pinned above the list (always visible — e.g.
   *  "New location…"); the callback receives the current query. */
  leadingActions?: SearchMenuEmptyAction[];
  /** Hide the leading actions in the no-results state, where `emptyActions`
   *  already offer the query-aware create path (avoids two "add" rows). */
  hideLeadingOnEmpty?: boolean;
  /** Standing actions pinned below the list (always visible — e.g. a
   *  persistent "Add …" or management action); receives the current query. */
  footerActions?: SearchMenuEmptyAction[];
  /** Icon actions INSIDE the expanded text field, right edge (e.g. a plus that
   *  creates from the typed query). They receive the query + `{ close }`;
   *  panel actions (`emptyActions`/`leadingActions`/`footerActions`) stay
   *  separate. */
  fieldActions?: MorphFieldAction[];
  /** Multiple-selection mode: records toggle and the panel stays open; the
   *  footer hero commits the draft. `mode: 'live'` is the value-field variant
   *  (no hero — the caller commits on close). */
  multiple?: MultipleSelectionProps;
  /** Controlled panel state. When provided the caller owns open/close and the
   *  query is NOT cleared on close (the caller's field owns the text). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Render ONLY the panel (no field/trigger). Pass `anchorRef` for placement
   *  and outside-click containment. */
  hideTrigger?: boolean;
  /** Panel anchor + outside-click containment (defaults to the trigger). */
  anchorRef?: React.RefObject<HTMLElement | null>;
  /** Portal host for the panel (defaults to the popout target / body). */
  portalTarget?: HTMLElement | null;
  /** Expandable mode: replace the collapsed trigger button. */
  renderTrigger?: (ctx: { open: boolean; expanded: boolean; toggle: () => void }) => React.ReactNode;
  /** Custom record row content — replaces the default icon/label/detail face.
   *  The row chrome, selection check and disabled state stay. The opt-in edit
   *  lane slot is appended automatically after the custom content (never render
   *  an action glyph yourself). */
  renderItem?: (item: SearchMenuItem, state: { checked: boolean; disabled: boolean }) => React.ReactNode;
  /** Opt-in record editor hook (roadmap 449): return an action only for a
   *  real record with a dedicated editor. The row still selects/toggles; the
   *  action lane opens the editor without selecting, closing or committing.
   *  Create rows, disabled hits and non-records are filtered out. */
  editRecord?: RecordEdit<SearchMenuItem>;
  /** Notified synchronously when a record editor opens/closes so a controlled
   *  host can suspend blur/close/draft commits (PickerField wires this). */
  onEditPendingChange?: (pending: boolean) => void;
  /** Tab from the edit action button (F2 transfer): a controlled host commits/
   *  exits the field like its own input Tab path. */
  onEditExitTab?: (shiftKey: boolean) => void;
  /** Value fields: open with NO row lit (Enter then commits the typed text);
   *  typing still lights the first match. Default true. */
  highlightOnOpen?: boolean;
  /** Imperative panel controls for a caller that owns the field. */
  ref?: React.Ref<SearchMenuHandle>;
}

interface RecordEditButtonProps {
  itemId: string;
  label: string;
  box: number;
  iconSize: number;
  tabIndex: number;
  style: React.CSSProperties;
  buttonRef?: (el: HTMLButtonElement | null) => void;
  onActivate: () => void;
  onEscape: () => void;
  onTab: (shiftKey: boolean) => void;
}

/** Native button outside the listbox (a DOM sibling of the option rows): a
 *  listbox option may not contain an interactive descendant. It overlays the
 *  reserved slot in the row and owns its gesture (coarse pointerup + ghost
 *  click guard, fine click, keyboard). */
const RecordEditButton = React.forwardRef<HTMLButtonElement, RecordEditButtonProps>(function RecordEditButton(
  { itemId, label, box, iconSize, tabIndex, style, buttonRef, onActivate, onEscape, onTab },
  ref,
) {
  const coarse = useCoarseItemTap(() => {}, false);
  const setRef = useCallback((el: HTMLButtonElement | null) => {
    buttonRef?.(el);
    if (typeof ref === 'function') ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = el;
  }, [buttonRef, ref]);
  return (
    <button
      ref={setRef}
      type="button"
      tabIndex={tabIndex}
      data-search-edit={itemId}
      aria-label={label}
      title={label}
      aria-haspopup="dialog"
      aria-keyshortcuts="Alt+Enter"
      className="ui-press pointer-events-auto flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]"
      style={{ width: box, height: box, ...style }}
      onMouseDown={e => { e.preventDefault(); e.stopPropagation(); }}
      onPointerDown={e => { e.stopPropagation(); coarse.onPointerDown(e); }}
      onPointerUp={e => { e.stopPropagation(); coarse.onPointerUp(e); }}
      onPointerCancel={e => { e.stopPropagation(); coarse.onPointerCancel(); }}
      onClick={e => {
        e.preventDefault();
        e.stopPropagation();
        coarse.onClick(e);
        if (coarse.takeGhost()) return;
        onActivate();
      }}
      onKeyDown={e => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          onEscape();
        } else if (e.key === 'Tab') {
          e.preventDefault();
          e.stopPropagation();
          onTab(e.shiftKey);
        }
      }}
    >
      <Info size={iconSize} aria-hidden="true" />
    </button>
  );
});

export function SearchMenu({
  items,
  groups = [],
  mode = 'expandable',
  triggerLabel = 'Search',
  triggerIcon,
  leadingIcon,
  triggerVariant = 'primary',
  triggerClassName,
  placeholder = 'Search…',
  query: controlledQuery,
  onQueryChange,
  onSelect,
  onSelectGroup,
  onClose,
  closeOnSelect = true,
  openOnFocus = true,
  expandableGroups = false,
  browseExpanded = false,
  groupExpandMode = 'multiple',
  browseAll = false,
  selectedId,
  autoFocus = true,
  collapsedWidth = 128,
  expandedWidth = 288,
  panelWidth,
  panelMinWidth,
  keepAllRows = false,
  maxMenuHeight = 420,
  theme = 'light',
  morph = true,
  emptyTitle,
  emptyHint,
  renderEmpty,
  emptyActions,
  leadingActions,
  hideLeadingOnEmpty = false,
  footerActions,
  fieldActions,
  multiple,
  open: controlledOpen,
  onOpenChange,
  hideTrigger = false,
  anchorRef,
  portalTarget: portalTargetProp,
  renderTrigger,
  renderItem: renderItemProp,
  editRecord,
  onEditPendingChange,
  onEditExitTab,
  highlightOnOpen = true,
  ref,
}: SearchMenuProps) {
  const isControlled = controlledQuery !== undefined;
  /* Per-instance id base: SearchMenu is mounted by pickers, morph fields AND
     menus at the same time, so a hardcoded panel id resolved to whichever
     instance won (or a hidden one). */
  const menuId = useId();
  const [innerQuery, setInnerQuery] = useState('');
  const query = isControlled ? controlledQuery : innerQuery;
  const setQuery = useCallback((next: string) => {
    if (!isControlled) setInnerQuery(next);
    onQueryChange?.(next);
  }, [isControlled, onQueryChange]);

  const isOpenControlled = controlledOpen !== undefined;
  const [openState, setOpenState] = useState(false);
  const open = isOpenControlled ? controlledOpen : openState;
  const setOpen = useCallback((next: boolean) => {
    if (!isOpenControlled) setOpenState(next);
    onOpenChange?.(next);
  }, [isOpenControlled, onOpenChange]);
  const [expanded, setExpanded] = useState(mode === 'inline');
  const groupKeySig = useMemo(() => groups.map(g => g.key).join('\u0000'), [groups]);
  const allGroups = useMemo(() => new Set(groupKeySig ? groupKeySig.split('\u0000') : []), [groupKeySig]);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(() => (browseExpanded ? allGroups : new Set()));
  /* One-shot: the open-on-value auto-expansion must land at full height in
     the SAME pre-paint commit as the reveal — the slide animation would leave
     the scroller at zero height for the first layout pass. */
  const [skipGroupAnim, setSkipGroupAnim] = useState(false);
  const [highlighted, setHighlightedState] = useState(0);
  const highlightedRef = useRef(0);
  /** What moved the highlight: a mouse hover must NOT scroll the panel out
   *  from under the cursor, while keyboard/programmatic moves must bring the
   *  row into view (arrowing through a long list would otherwise walk off the
   *  panel's visible area with the highlight). */
  const pointerDrivenRef = useRef(false);
  /** The last row picked in this session. A pick clears the visible highlight
   *  (so the next Enter commits the draft) but arrow navigation resumes from
   *  the picked row — Down goes to the next record, not back to the top. */
  const lastActivatedRef = useRef<string | null>(null);
  /** Multi lists that sort checked rows to the top re-order UNDER the cursor
   *  on every tick. Remember the rows that were visually above/below it so the
   *  next arrow continues from where the user was, not from the ticked row's
   *  new index. Consumed by the next arrow press. */
  const resumeNeighborRef = useRef<{ up: string | null; down: string | null } | null>(null);
  const setHighlighted = useCallback((index: number, source: 'keyboard' | 'pointer' = 'keyboard') => {
    const nextPointer = source === 'pointer';
    if (highlightedRef.current === index && pointerDrivenRef.current === nextPointer) return;
    highlightedRef.current = index;
    pointerDrivenRef.current = nextPointer;
    setHighlightedState(index);
  }, []);
  /* Hover claims the row only on a genuine mouse/pen coordinate movement.
     Enter/over events caused by content moving under a parked cursor are
     ignored, so keyboard/pointer source memory survives scroll/query/layout
     changes (roadmap 462). */
  const claimRowPointer = useCallback((index: number, event: React.PointerEvent) => {
    if (isGenuineMenuPointerMove(event.nativeEvent)) setHighlighted(index, 'pointer');
  }, [setHighlighted]);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  /** Final anchor rectangle measured BEFORE the width morph starts. The
   *  positioner uses it for the first frames so the panel is already at its
   *  destination while the button is still growing into the field. */
  const pendingAnchorRectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);
  const anchorRectTimerRef = useRef(0);
  const currentDocument = useCurrentDocument();
  useMenuPointerGuard(currentDocument);
  /* Measured visible viewport (keyboard/zoom aware): keeps the field and the
     lit row inside the panel after the keyboard shrinks or moves it. */
  const keyboardViewport = useKeyboardViewport({ enabled: open });
  const keyboardViewportRef = useRef(keyboardViewport.viewport);
  keyboardViewportRef.current = keyboardViewport.viewport;
  const popoutPortalTarget = usePortalTarget();
  const floatingEngine = useFloatingEngineMode();
  const [persisted, setPersisted] = useState(false);
  const floatingLayer = (open || persisted) && floatingEngine === 'next' && currentDocument
    ? getFloatingLayer(currentDocument)
    : null;
  const floatingEngineRef = useRef(floatingEngine);
  floatingEngineRef.current = floatingEngine;
  const openStateRef = useRef(open);
  const wasOpenRef = useRef(open);
  openStateRef.current = open;
  const d = getDropdownClasses(theme);
  const tokens = useMenuTokens();
  const itemSize = useItemSize();
  const accordionIndent = useAccordionItemIndent();
  const groupSize = useMenuGroupSize();
  const inputSize = useInputSize('sm');
  const expandedWidthPx = useMorphWidth(expandedWidth);
  const iconBtn = tokens.iconButton;
  const groupCheckSize = Math.min(tokens.check.selectionCheck, tokens.menu.group.lineHeight);
  const groupGlyph = Math.max(tokens.meta.mdFs, tokens.menu.group.lineHeight);
  const editLaneBox = tokens.menu.editLane.box;
  const editLaneIcon = tokens.menu.editLane.glyph;
  const fieldActionCount = (fieldActions?.length || 0) + (query ? 1 : 0);
  const fieldRightPad = 8 + fieldActionCount * (iconBtn.box + 2);

  const [pos, setPos] = useState({ top: 0, left: 0, maxH: 288, ready: false });
  const [anchorWidth, setAnchorWidth] = useState(0);
  // An inline editor can mount already open. Measure its final menu width
  // before positioning so the first visible frame is already clamped.
  const needsInlineWidth = hideTrigger && panelWidth == null;
  const surfaceOpen = open && (!needsInlineWidth || anchorWidth > 0);
  /** Resolve the rect used for placement: the width-morph override while it
   *  runs, else the live trigger. Inside a Glide cell editor the field root is
   *  inset by the editor padding, so anchor the panel to the cell box and let
   *  shift clamp it when there is no room at the right edge. */
  const measureAnchorRect = useCallback((): { left: number; top: number; width: number; height: number } | null => {
    const override = pendingAnchorRectRef.current;
    if (override) return override;
    const el = anchorRef?.current ?? rootRef.current;
    if (!el || !el.isConnected) return null;
    const cell = el.closest?.<HTMLElement>('[data-glide-overlay]');
    const target = cell && cell.isConnected ? cell : el;
    const r = target.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }, [anchorRef]);
  /* Next engine: virtual anchor — the pending rect while the width morph
     runs, else the measured cell/trigger rect, in client coordinates. The
     positioner watches the anchor element and its ancestor chain for movement
     (style/class/resize) via its shared anchor observer. */
  const nextAnchor = useCallback(() => {
    const r = measureAnchorRect();
    return r ? { x: r.left, y: r.top, width: r.width, height: r.height } : null;
  }, [measureAnchorRect]);
  /* Legacy engine override: pending morph rect, or the Glide cell box when
     the field root is padded inside the cell; otherwise it uses its anchor
     element rect directly. */
  const legacyAnchorRectRef = useMemo<React.RefObject<{ left: number; top: number; width: number; height: number } | null>>(() => ({
    get current() {
      const pending = pendingAnchorRectRef.current;
      if (pending) return pending;
      const el = anchorRef?.current ?? rootRef.current;
      if (!el || !el.isConnected) return null;
      const cell = el.closest?.<HTMLElement>('[data-glide-overlay]');
      if (!cell || !cell.isConnected) return null;
      const r = cell.getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    },
  }), [anchorRef]);
  /* useFloatingSurface ignores virtual-anchor identity; bump refreshKey when
     the pending rect arrives or clears while open so it repositions against
     the same panel node without a proxy ref. */
  const [anchorRectTick, setAnchorRectTick] = useState(0);
  useDropdownPosition({
    anchorRef: anchorRef ?? rootRef,
    panelRef,
    open: surfaceOpen && floatingEngine === 'legacy',
    maxHeight: maxMenuHeight,
    anchorRectRef: legacyAnchorRectRef,
    onPosition: next => setPos({ top: next.top, left: next.left, maxH: next.maxH, ready: next.ready }),
  });
  useFloatingSurface({
    anchor: nextAnchor,
    anchorElement: anchorRef ?? rootRef,
    panelRef,
    layer: floatingLayer,
    open: surfaceOpen && floatingEngine === 'next',
    maxHeight: maxMenuHeight,
    refreshKey: anchorRectTick,
    onPosition: next => setPos({ top: next.top, left: next.left, maxH: next.maxH, ready: next.ready }),
  });
  useLayoutEffect(() => {
    if (open && !wasOpenRef.current) {
      setPos(prev => (prev.ready ? { ...prev, ready: false } : prev));
    }
    wasOpenRef.current = open;
  }, [open]);
  useLayoutEffect(() => {
    const anchorEl = anchorRef?.current ?? rootRef.current;
    if (!open || !anchorEl) return;
    setAnchorWidth(anchorEl.getBoundingClientRect().width);
  }, [open, expanded, anchorRef]);
  /* Keep the panel in the DOM through its close morph. The morph hook plays a
     close on the live element when `visible` flips false, then reports
     `onClosed`; unmounting on the same commit (the old `open ? portal : null`)
     killed it before the first frame, so SearchMenu closed with a snap while
     DropdownMenu faded — and the unmount-driven clone path can't help either,
     because `visible` is already false at detach. */
  useEffect(() => {
    if (open) setPersisted(true);
  }, [open]);
  const setPanelRef = useOverlayMorph<HTMLDivElement>({
    visible: open,
    morph,
    anchor: () => {
      const el = anchorRef?.current ?? rootRef.current;
      if (!el || !el.isConnected) return null;
      const r = el.getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    },
    ref: panelRef,
    cloneOnUnmount: true,
    onClosed: () => {
      setPersisted(false);
      setPos(prev => (prev.ready ? { ...prev, ready: false } : prev));
    },
  });

  /* Visual sticky-header shadow state follows the scroller (wheel/touch
     scroll, keyboard reveal scrolling, row/accordion re-renders). */
  useEffect(() => {
    if (!persisted) return;
    const scroller = panelRef.current?.querySelector<HTMLElement>('[data-search-scroller]');
    if (!scroller) return;
    return observeStuckStickyHeaders(scroller);
  }, [persisted]);

  const emptyActionLabels = (emptyActions || []).map(action =>
    typeof action.label === 'function' ? action.label(query) : action.label,
  );
  const rows = useMemo<SearchMenuRow[]>(
    () => buildSearchMenuRows({
      items,
      groups,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: keepAllRows ? '' : query,
      browseGroups: openOnFocus || browseExpanded || expandableGroups,
      browseAll,
      expandedGroups,
      emptyActionLabels,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, groups, query, keepAllRows, openOnFocus, browseExpanded, expandableGroups, browseAll, expandedGroups, emptyActionLabels.join('\u0000')],
  );

  const leadingRows = useMemo<Extract<SearchMenuRow, { kind: 'action' }>[]>(
    () => (leadingActions || []).map((action, actionIndex) => ({
      kind: 'action',
      label: typeof action.label === 'function' ? action.label(query) : action.label,
      actionIndex,
      source: 'leading',
    })),
    [leadingActions, query],
  );
  const footerRows = useMemo<Extract<SearchMenuRow, { kind: 'action' }>[]>(
    () => (footerActions || []).map((action, actionIndex) => ({
      kind: 'action',
      label: typeof action.label === 'function' ? action.label(query) : action.label,
      actionIndex,
      source: 'footer',
    })),
    [footerActions, query],
  );
  /** Everything the keyboard can reach: the pinned leading actions, the list
   *  rows, then the pinned footer actions. Leading actions drop out in the
   *  no-results state when `hideLeadingOnEmpty` is set. */
  const isEmptyState = rows.some(row => row.kind === 'empty');
  const showLeading = leadingRows.length > 0 && !(hideLeadingOnEmpty && isEmptyState);
  const leadingOffset = showLeading ? leadingRows.length : 0;
  const allRows = useMemo(
    () => [...(showLeading ? leadingRows : []), ...rows, ...footerRows],
    [showLeading, leadingRows, rows, footerRows],
  );

  // A category is only actionable when clicking it does something: a real
  // `onSelectGroup`, or the accordion browse state. During a query — and in
  // `browseExpanded` — group rows are plain, non-interactive headers.
  const groupsActionable = !!onSelectGroup || (expandableGroups && !query.trim());

  const navigateRows = useMemo(
    () => allRows
      .map((row, index) => ({ row, index }))
      .filter(x => {
        if (x.row.kind === 'empty') return false;
        if (x.row.kind === 'item' && x.row.hidden) return false;
        // Plain group headers (browseExpanded without expandableGroups, or any
        // category during a query) are not actionable — keep the arrows on the
        // records.
        if (x.row.kind === 'group' && !groupsActionable) return false;
        return true;
      }),
    [allRows, groupsActionable],
  );
  const browseTree = (expandableGroups || browseExpanded) && !query.trim();

  /* The row the keyboard is on, exposed to assistive tech. Only a NAVIGABLE
     row counts: collapsed-group children render inside an aria-hidden box and
     plain group headers are not reachable — pointing aria-activedescendant at
     either would reference a hidden/inexistent option. */
  const activeOptionId = open && highlighted >= 0 && navigateRows.some(x => x.index === highlighted)
    ? `${menuId}-opt-${highlighted}`
    : undefined;

  /* Multi-select (roadmap 322): a DRAFT seeded from `multiple.selectedIds`.
     The accordion still expands categories; record rows toggle. The footer
     hero is the only commit; every other close drops the draft. */
  const multipleActive = !!multiple;
  const allItemIds = useMemo(
    () => items.filter(item => item.checkable !== false).map(item => item.id),
    [items],
  );
  const visibleItemIds = useMemo(() => {
    if (!query.trim()) return allItemIds;
    return searchMenuContent(items, groups, query).hits
      .filter(hit => hit.item.checkable !== false)
      .map(hit => hit.item.id);
  }, [items, groups, query, allItemIds]);
  const visibleIdSet = useMemo(() => new Set(visibleItemIds), [visibleItemIds]);
  /* Explicitly disabled records (`item.disabled` and standalone
     `multiple.disabledIds`) are one forbidden set for selection, bulk
     actions and typed additions — independent of assignment capacity `max`. */
  const selectionDisabledIds = useMemo(() => {
    const ids = new Set(multiple?.disabledIds ?? []);
    for (const item of items) if (item.disabled) ids.add(item.id);
    return Array.from(ids);
  }, [items, multiple?.disabledIds]);
  const selection = useSelection({
    mode: multiple?.mode ?? 'draft',
    selectedIds: multiple?.selectedIds ?? NO_SELECTION_IDS,
    itemIds: allItemIds,
    visibleIds: visibleItemIds,
    max: multiple?.max,
    disabledIds: selectionDisabledIds,
    indicator: multiple?.indicator,
    onCommit: multiple?.onCommit,
    onDraftChange: multiple?.onDraftChange,
    onToggle: multiple?.onToggle,
  });
  const resetSelectionRef = useRef(selection.reset);
  resetSelectionRef.current = selection.reset;
  const heroLabel = typeof multiple?.commitLabel === 'function'
    ? multiple.commitLabel(selection.count)
    : multiple?.commitLabel ?? `Select ${selection.count}`;

  /* ── Opt-in record edit lane (roadmap 449 P1) ────────────────────────────
     One durable record editor, opened from a DOM sibling button outside the
     listbox. The row still assigns; opening the editor never toggles, selects,
     closes or commits. Suspension lives HERE (the host is notified so it can
     hold its blur/close path) and focus returns to the originating field. */
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingRef = useRef<string | null>(null);
  const mountedRef = useRef(true);
  const onEditPendingChangeRef = useRef(onEditPendingChange);
  onEditPendingChangeRef.current = onEditPendingChange;
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (editingRef.current) {
        editingRef.current = null;
        onEditPendingChangeRef.current?.(false);
      }
    };
  }, []);
  const editButtonRefs = useRef(new Map<string, HTMLButtonElement>());
  const editLayerRef = useRef<HTMLDivElement>(null);
  const [editRects, setEditRects] = useState<Record<string, { top: number; left: number; width: number; height: number }>>({});
  const [editClip, setEditClip] = useState<{ top: number; right: number; bottom: number; left: number } | null>(null);
  /* Explicit disablement (item.disabled folded by pickers + `disabledIds`) is
     separate from assignment capacity (`max`): a disabled record is dimmed,
     inert and never gets an edit lane; an unselected row at capacity stays
     hoverable (so its fine-pointer edit lane can appear) while assignment is
     guarded by `selection.canToggle`. */
  const externallyDisabledIds = useMemo(
    () => new Set(multiple?.disabledIds ?? []),
    [multiple?.disabledIds],
  );
  const isRowExplicitlyDisabled = useCallback((item: SearchMenuItem): boolean =>
    !!item.disabled || (multipleActive && externallyDisabledIds.has(item.id)), [multipleActive, externallyDisabledIds]);
  const editableActionForRow = useCallback((row: SearchMenuRow | undefined): { item: SearchMenuItem; action: RecordEditAction } | null => {
    if (!row || row.kind !== 'item' || row.hidden) return null;
    const item = row.hit.item;
    if (!canEditRecordItem(item) || isRowExplicitlyDisabled(item)) return null;
    const action = resolveRecordEdit(item, editRecord);
    return action ? { item, action } : null;
  }, [editRecord, isRowExplicitlyDisabled]);
  const editEligibleRows = useMemo(() => {
    if (!editRecord || editingId) return [];
    const out: Array<{ item: SearchMenuItem; rowIndex: number; action: RecordEditAction }> = [];
    rows.forEach((row, index) => {
      const edit = editableActionForRow(row);
      if (edit) out.push({ item: edit.item, rowIndex: leadingOffset + index, action: edit.action });
    });
    return out;
  }, [editRecord, editingId, rows, leadingOffset, editableActionForRow]);
  const lanesToShow = useMemo(
    () => (IS_COARSE ? editEligibleRows : editEligibleRows.filter(entry => entry.rowIndex === highlighted)),
    [editEligibleRows, highlighted],
  );
  const measureEditLanes = useCallback(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const panelRect = panel.getBoundingClientRect();
    const scroller = panel.querySelector<HTMLElement>('[data-search-scroller]');
    const scrollerRect = scroller?.getBoundingClientRect() ?? panelRect;
    // Clip the action layer to the scroll viewport and below any stuck group
    // header, so coarse lanes never paint over the pinned actions/footer
    // or over a sticky category header.
    let clipTop = scrollerRect.top;
    for (const header of panel.querySelectorAll<HTMLElement>('[data-sticky-header]')) {
      for (const child of Array.from(header.children) as HTMLElement[]) {
        const r = child.getBoundingClientRect();
        if (r.height > 0 && r.top <= scrollerRect.top + 1 && r.bottom > clipTop && r.bottom < scrollerRect.bottom) {
          clipTop = Math.min(r.bottom, scrollerRect.bottom);
        }
      }
    }
    const nextClip = {
      top: Math.round(Math.max(0, clipTop - panelRect.top)),
      right: Math.round(Math.max(0, panelRect.right - scrollerRect.right)),
      bottom: Math.round(Math.max(0, panelRect.bottom - scrollerRect.bottom)),
      left: Math.round(Math.max(0, scrollerRect.left - panelRect.left)),
    };
    setEditClip(prev => (JSON.stringify(prev) === JSON.stringify(nextClip) ? prev : nextClip));
    const wanted = new Set(lanesToShow.map(entry => entry.item.id));
    const next: Record<string, { top: number; left: number; width: number; height: number }> = {};
    for (const entry of editEligibleRows) {
      if (!wanted.has(entry.item.id)) continue;
      const rowEl = panel.querySelector<HTMLElement>(`[data-search-row="${entry.rowIndex}"]`);
      if (!rowEl) continue;
      const slot = rowEl.querySelector<HTMLElement>('[data-search-edit-slot]');
      const rowRect = rowEl.getBoundingClientRect();
      const rect = slot ? slot.getBoundingClientRect() : null;
      const targetRect = rect ?? {
        top: rowRect.top + (rowRect.height - editLaneBox) / 2,
        bottom: rowRect.top + (rowRect.height + editLaneBox) / 2,
        left: rowRect.right - editLaneBox - 4,
        width: editLaneBox,
        height: editLaneBox,
      };
      // Rows fully outside the visible scroller (or scrolled under a stuck
      // header) get no lane; partially visible lanes are clipped by the layer.
      if (targetRect.bottom <= clipTop || targetRect.top >= scrollerRect.bottom) continue;
      next[entry.item.id] = {
        top: Math.round(targetRect.top - panelRect.top),
        left: Math.round(targetRect.left - panelRect.left),
        width: Math.round(rect ? targetRect.width : editLaneBox),
        height: Math.round(rect ? targetRect.height : editLaneBox),
      };
    }
    setEditRects(prev => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
  }, [editEligibleRows, lanesToShow, editLaneBox]);
  useLayoutEffect(() => {
    if (!open || editingId || !editRecord) return;
    measureEditLanes();
  }, [open, editingId, editRecord, measureEditLanes, rows, expandedGroups, highlighted, query, pos.ready, pos.left, pos.top, items, selection.count]);
  useEffect(() => {
    if (!open || editingId || !editRecord) return;
    const scroller = panelRef.current?.querySelector<HTMLElement>('[data-search-scroller]');
    if (!scroller) return;
    let raf = 0;
    const onScrollOrResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        measureEditLanes();
      });
    };
    scroller.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(onScrollOrResize);
      observer.observe(scroller);
      for (const group of panelRef.current?.querySelectorAll<HTMLElement>('[data-search-group-items]') ?? []) {
        observer.observe(group);
      }
    }
    return () => {
      scroller.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      observer?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [open, editingId, editRecord, measureEditLanes, expandedGroups]);
  const searchOriginField = useCallback((): HTMLElement | null => {
    const anchor = anchorRef?.current ?? rootRef.current;
    if (!anchor) return null;
    const candidates: HTMLElement[] = [];
    if (inputRef.current) candidates.push(inputRef.current);
    candidates.push(...Array.from(anchor.querySelectorAll<HTMLElement>('[data-search-input], input, textarea, [data-search-trigger]')));
    for (const field of candidates) {
      if (!field.isConnected || field.getAttribute('tabindex') === '-1') continue;
      if (field.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const view = field.ownerDocument.defaultView;
      if (view) {
        const cs = view.getComputedStyle(field);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      }
      return field;
    }
    return null;
  }, [anchorRef]);
  const focusSearchOrigin = useCallback(() => {
    searchOriginField()?.focus({ preventScroll: true });
  }, [searchOriginField]);
  const openRecordEdit = useCallback((itemId: string) => {
    if (editingRef.current) return;
    const row = rows.find(r => r.kind === 'item' && !r.hidden && r.hit.item.id === itemId);
    const edit = editableActionForRow(row);
    if (!edit) return;
    const { item, action } = edit;
    // Suspension is synchronous: the host must hold blur/close commits before
    // focus moves into the editor.
    editingRef.current = itemId;
    setEditingId(itemId);
    onEditPendingChangeRef.current?.(true);
    let pending: Promise<unknown>;
    try {
      pending = Promise.resolve(action.open());
    } catch {
      pending = Promise.resolve('unavailable');
    }
    void pending.catch(() => 'unavailable').then(() => {
      if (!mountedRef.current) return;
      editingRef.current = null;
      setEditingId(null);
      onEditPendingChangeRef.current?.(false);
      // Restore only if the origin still exists AND the host has not moved
      // focus somewhere deliberate (e.g. another field/grid) while closing.
      const doc = (anchorRef?.current ?? rootRef.current)?.ownerDocument ?? document;
      const active = doc.activeElement;
      const activeEl = active instanceof Element ? active : null;
      const canRestore = !activeEl
        || activeEl === doc.body
        || activeEl === doc.documentElement
        || !!activeEl.closest?.('[role="dialog"], [data-search-panel], [data-search-edit-layer]');
      if (canRestore) focusSearchOrigin();
    });
  }, [rows, editableActionForRow, focusSearchOrigin, anchorRef]);
  const focusEditButton = useCallback((itemId: string) => {
    const button = editButtonRefs.current.get(itemId);
    if (!button || !button.isConnected) return false;
    button.focus({ preventScroll: true });
    return true;
  }, []);
  const handleEditButtonEscape = useCallback(() => {
    focusSearchOrigin();
  }, [focusSearchOrigin]);
  const handleEditButtonTab = useCallback((shiftKey: boolean) => {
    if (onEditExitTab) {
      onEditExitTab(shiftKey);
      return;
    }
    const origin = searchOriginField();
    if (origin) {
      const neighbors = snapshotFocusNeighbors(origin);
      const target = shiftKey ? neighbors.prev[0] : neighbors.next[0];
      if (target) target.focus();
      else origin.blur();
    }
  }, [onEditExitTab, searchOriginField]);

  const close = useCallback((restoreFocus = true) => {
    /* A record editor session is not a close/cancel: the picker and its draft
       stay suspended until the host resolves the editor promise. */
    if (editingRef.current) return;
    setOpen(false);
    if (mode === 'expandable') {
      // The collapsed field stays mounted (it cross-fades with the button);
      // never leave the keyboard in an invisible input.
      inputRef.current?.blur();
      setExpanded(false);
      if (restoreFocus) {
        requestAnimationFrame(() => {
          if (canRestoreCollapsedTriggerFocus(rootRef.current)) {
            focusCollapsedTrigger(rootRef.current, triggerRef.current);
          }
        });
      }
    }
    /* A controlled-open caller (PickerField) owns the field text — never
       clear it on close. Uncontrolled surfaces keep the legacy clear. */
    if (!isOpenControlled) setQuery('');
    setHighlighted(0);
    setExpandedGroups(browseExpanded ? allGroups : new Set());
    onClose?.();
  }, [mode, onClose, setQuery, browseExpanded, allGroups, isOpenControlled, setOpen]);

  // A query collapses the browse tree; clearing it restores the browse default
  // (every group open when `browseExpanded`, otherwise all collapsed).
  useEffect(() => {
    if (query.trim() || !browseExpanded) {
      setExpandedGroups(prev => (prev.size ? new Set() : prev));
      return;
    }
    setExpandedGroups(prev => {
      if (prev.size === allGroups.size && [...allGroups].every(key => prev.has(key))) return prev;
      return allGroups;
    });
  }, [query, browseExpanded, allGroups]);

  /* Accordion: a picker that HOLDS a value opens ON it. Expand the group(s)
     holding the current selection so the reveal has a row to land on, then put
     the keyboard highlight on the current row (single). Without this an
     accordion always opened collapsed and the current value was invisible.
     Runs once per open — a later query or a manual toggle is left alone.
     LAYOUT effect: expansion must be committed before the first paint (a
     passive effect painted the collapsed list at the top for a frame). */
  const openedOnValueRef = useRef(false);
  /* The open-edge reveal ran before the selected group expanded (its row was
     not in the DOM yet). Scroll it in on the first layout pass that HAS the
     row — the per-crew Report-to cell opens straight under the pointer, so the
     arrow-key reveal is gated and cannot do this pass. */
  const revealAfterExpandRef = useRef(false);
  useLayoutEffect(() => {
    if (!open) {
      openedOnValueRef.current = false;
      revealAfterExpandRef.current = false;
      setSkipGroupAnim(false);
      /* Controlled openers (PickerField) can close via their own `open` prop
         without going through `close()` — start the next open collapsed. */
      if (!browseExpanded) setExpandedGroups(prev => (prev.size ? new Set() : prev));
      return;
    }
    if (openedOnValueRef.current || !expandableGroups || query.trim()) return;
    const current = selectedId ? [selectedId] : [...(multiple?.selectedIds ?? [])];
    const wanted = new Set(current);
    const groupKeys = wanted.size
      ? groups
        .filter(group => items.some(item => item.group === group.key && wanted.has(item.id)))
        .map(group => group.key)
      : [];
    if (groupKeys.length === 0) {
      openedOnValueRef.current = true;
      return;
    }
    const expand = groupExpandMode === 'single' ? groupKeys.slice(0, 1) : groupKeys;
    if (!expand.every(key => expandedGroups.has(key))) {
      revealAfterExpandRef.current = true;
      setSkipGroupAnim(true);
      setExpandedGroups(new Set(expand));
      return;
    }
    if (highlightOnOpen && selectedId) {
      const index = allRows.findIndex(row => row.kind === 'item' && row.hit.item.id === selectedId);
      if (index >= 0) setHighlighted(index);
    }
    openedOnValueRef.current = true;
  }, [open, expandableGroups, query, groups, items, selectedId, multiple?.selectedIds, groupExpandMode, expandedGroups, allRows, highlightOnOpen, setHighlighted, browseExpanded]);

  const toggleGroup = useCallback((key: string) => {
    setExpandedGroups(prev => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        if (groupExpandMode === 'single') next.clear();
        next.add(key);
      }
      return next;
    });
  }, [groupExpandMode]);

  const openPanel = useCallback(() => {
    // Already open (a click INSIDE the expanded field reaches here too): only
    // move the keyboard into the field. Re-running the open path would reset
    // the highlight to the current value under the user's pointer.
    if (open) {
      inputRef.current?.focus({ preventScroll: true });
      return;
    }
    resetSelectionRef.current();
    // Preserve the button→field width morph, but give the positioner the
    // FINAL rectangle now: a throwaway width flip (no transition) measures the
    // expanded layout before paint, then the normal transition runs. The panel
    // snaps to the destination while the trigger animates; it never follows
    // the moving left edge.
    if (mode === 'expandable' && !expanded) {
      const el = rootRef.current;
      if (el) {
        const prevTransition = el.style.transition;
        const prevWidth = el.style.width;
        el.style.transition = 'none';
        el.style.width = `${expandedWidthPx}px`;
        const r = el.getBoundingClientRect();
        pendingAnchorRectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
        if (floatingEngineRef.current === 'next') setAnchorRectTick(v => v + 1);
        el.style.width = prevWidth;
        void el.offsetWidth;
        el.style.transition = prevTransition;
        window.clearTimeout(anchorRectTimerRef.current);
        anchorRectTimerRef.current = window.setTimeout(() => {
          if (pendingAnchorRectRef.current === null) return;
          pendingAnchorRectRef.current = null;
          if (floatingEngineRef.current === 'next' && openStateRef.current) setAnchorRectTick(v => v + 1);
        }, MORPH_MS + 80);
      }
    }
    setExpanded(true);
    setOpen(true);
    // A picker that holds a value starts ON it (the keyboard must not jump
    // back to the top while the panel is scrolled to the current record);
    // otherwise start on the first list row, not the pinned New action —
    // Enter on an untouched picker must never create a record by accident.
    const current = selectedId
      ? rows.findIndex(row => row.kind === 'item' && row.hit.item.id === selectedId)
      : -1;
    setHighlighted(current >= 0 ? leadingOffset + current : highlightOnOpen ? leadingOffset : -1);
  }, [open, mode, expanded, expandedWidthPx, leadingOffset, rows, selectedId, highlightOnOpen]);

  useEffect(() => () => {
    window.clearTimeout(anchorRectTimerRef.current);
    pendingAnchorRectRef.current = null;
  }, []);

  useEffect(() => {
    if (!open) lastActivatedRef.current = null;
    // A new query re-orders/filters the rows — an old neighbour memory would
    // point at a different record.
    resumeNeighborRef.current = null;
  }, [open, query]);

  // Expandable: focus the field once it mounts. LAYOUT effect: it runs in the
  // same task as the opening tap, so iOS Safari still counts it as a user
  // gesture and raises the keyboard (a passive effect / rAF loses it).
  useLayoutEffect(() => {
    if (mode !== 'expandable' || !expanded || !open || !autoFocus) return;
    inputRef.current?.focus({ preventScroll: true });
  }, [mode, expanded, open, autoFocus]);

  /* Escape closes ONLY this open SearchMenu — never the enclosing modal/dialog.
     Runs at WINDOW capture ahead of Radix's document-capture DismissableLayer
     (same scoped pattern as PickerField). Hidden-trigger callers (PickerField)
     own their field and their own Escape guard, so skip that mode; a collapsed
     expandable trigger also leaves Escape to the surrounding surface. */
  const closeRef = useRef(close);
  closeRef.current = close;
  const escapeActive = open && !hideTrigger && (mode === 'inline' || expanded);
  useEffect(() => {
    if (!escapeActive) return;
    const doc = rootRef.current?.ownerDocument ?? document;
    const win = doc.defaultView;
    if (!win) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (editingRef.current) return;
      /* Only claim Escape when the keyboard is in this menu's field or its
         portaled panel — a nested surface above it handles its own Escape.
         The edit action button owns its Escape (return to the field, keep the
         list open), so never treat it as a panel dismiss. */
      const target = event.target as Node | null;
      const active = doc.activeElement;
      const onEditAction = (node: Node | null) =>
        !!node && (node instanceof Element || (node as Node).nodeType === 1)
        && ((node as Element).closest?.('[data-search-edit]') || editLayerRef.current?.contains(node));
      if (onEditAction(active) || onEditAction(target)) return;
      const owns = (node: Node | null) =>
        !!node && (rootRef.current?.contains(node) || panelRef.current?.contains(node));
      if (!owns(active) && !owns(target)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      closeRef.current();
    };
    win.addEventListener('keydown', onKey, true);
    return () => win.removeEventListener('keydown', onKey, true);
  }, [escapeActive]);

  // Outside click closes the surface.
  useEffect(() => {
    if (!open) return;
    const doc = rootRef.current?.ownerDocument ?? currentDocument;
    if (!doc) return;
    const onPointerDown = (event: PointerEvent) => {
      if (editingRef.current) return;
      /* `composedPath()[0]` is the REAL target inside a shadow root — Glide
         renders its overlay editor in one, and document-level listeners see
         the retargeted host, which made clicks on the picker's own field look
         like outside clicks. */
      const target = (event.composedPath?.()[0] ?? event.target) as Node | null;
      if (!target || typeof (target as Node).nodeType !== 'number') return;
      if (rootRef.current?.contains(target) || panelRef.current?.contains(target) || anchorRef?.current?.contains(target)) return;
      // Pointer dismissal belongs to the clicked target, not the trigger.
      close(false);
    };
    doc.addEventListener('pointerdown', onPointerDown, true);
    return () => doc.removeEventListener('pointerdown', onPointerDown, true);
  }, [open, close, currentDocument, anchorRef]);

  const activate = useCallback((row: SearchMenuRow) => {
    if (editingRef.current) return;
    /* Explicitly disabled records are inert for pointer AND keyboard
       activation (single or multi) — never select, toggle or create. */
    if (row.kind === 'item' && isRowExplicitlyDisabled(row.hit.item)) return;
    if (row.kind === 'item') lastActivatedRef.current = row.hit.item.id;
    else if (row.kind === 'group' || row.kind === 'action') lastActivatedRef.current = null;
    if (row.kind === 'group') {
      if (multipleActive) {
        /* Multi-select: the LABEL acts like the group checkbox (select the
           whole category, or its stored token). Expanding is the chevron's
           job (and the rest of the row). */
        const token = multiple?.groupToken?.(row.group.key);
        if (token) {
          if (selection.canToggle(token)) selection.toggle(token);
          return;
        }
        const ids = items
          .filter(item => item.group === row.group.key && item.checkable !== false
            && visibleIdSet.has(item.id) && !selection.isDisabled(item.id))
          .map(item => item.id);
        if (ids.length) selection.toggleGroup(ids);
        return;
      }
      if (onSelectGroup) {
        onSelectGroup(row.group);
        if (closeOnSelect) close();
      } else if (groupsActionable) {
        toggleGroup(row.group.key);
      }
      return;
    }
    if (row.kind === 'item') {
      if (multipleActive) {
        /* Toggle only — the panel stays open until the footer hero commits. */
        if (selection.canToggle(row.hit.item.id)) {
          // Checked rows sort to the top, so the list re-orders under the
          // cursor. Remember the visual neighbours: the next arrow resumes
          // from where the user was, not from the toggled row's new index.
          const pos = navigateRows.findIndex(x => x.row === row);
          const idAt = (i: number) => {
            const entry = navigateRows[i];
            return entry?.row.kind === 'item' ? entry.row.hit.item.id : null;
          };
          resumeNeighborRef.current = pos < 0 ? null : { up: idAt(pos - 1), down: idAt(pos + 1) };
          selection.toggle(row.hit.item.id);
          // An index highlight would mark a different record after the
          // re-sort; the remembered neighbour is the resume point.
          setHighlighted(-1, 'keyboard');
        }
        return;
      }
      onSelect(row.hit.item);
      if (closeOnSelect) close();
      return;
    }
    if (row.kind === 'action') {
      const actions = row.source === 'leading'
        ? leadingActions
        : row.source === 'footer'
          ? footerActions
          : emptyActions;
      const action = actions?.[row.actionIndex];
      if (action) action.onClick(query);
      if (closeOnSelect) close();
    }
  }, [close, closeOnSelect, emptyActions, footerActions, groupsActionable, isRowExplicitlyDisabled, items, leadingActions, multiple, multipleActive, navigateRows, onSelect, onSelectGroup, query, selection, setHighlighted, toggleGroup, visibleIdSet]);

  const moveHighlight = (dir: 1 | -1) => {
    if (navigateRows.length === 0) return;
    // A multi toggle just re-sorted the list: jump to the row that was
    // visually above/below the cursor BEFORE the toggle.
    const remembered = resumeNeighborRef.current;
    const neighborId = dir === 1 ? remembered?.down : remembered?.up;
    if (neighborId != null) {
      const target = navigateRows.find(
        x => x.row.kind === 'item' && x.row.hit.item.id === neighborId,
      );
      if (target) {
        resumeNeighborRef.current = null;
        setHighlighted(target.index);
        return;
      }
    }
    let from = highlighted;
    if (from < 0 && lastActivatedRef.current) {
      const resume = navigateRows.find(
        x => x.row.kind === 'item' && x.row.hit.item.id === lastActivatedRef.current,
      );
      if (resume) from = resume.index;
    }
    const current = navigateRows.findIndex(x => x.index === from);
    const next = current < 0
      ? 0
      : (current + dir + navigateRows.length) % navigateRows.length;
    setHighlighted(navigateRows[next].index);
  };

  /* External-field controls (PickerField): the panel owns the highlight, the
     caller's field owns the keyboard. */
  useImperativeHandle(ref, () => ({
    moveHighlight,
    activateHighlighted: () => {
      /* A POINTER-hovered row is visual only: Enter commits the field text.
         Only a keyboard-armed highlight (arrows) is consumed by Enter. */
      if (pointerDrivenRef.current) return false;
      const row = highlighted >= 0 ? allRows[highlighted] : undefined;
      if (!row) return false;
      activate(row);
      /* EntityDropdown parity: the pick consumes the highlight, so the NEXT
         Enter commits the draft instead of toggling the same row again. */
      setHighlighted(-1, 'keyboard');
      return true;
    },
    close,
    selectAll: () => { if (multipleActive) selection.setAll(true); },
    setSelection: (ids: string[]) => { selection.reset(ids); },
    editHighlighted: () => {
      if (editingRef.current) return false;
      const edit = editableActionForRow(highlighted >= 0 ? allRows[highlighted] : undefined);
      if (!edit) return false;
      openRecordEdit(edit.item.id);
      return true;
    },
    focusEditHighlighted: () => {
      const edit = editableActionForRow(highlighted >= 0 ? allRows[highlighted] : undefined);
      if (!edit) return false;
      return focusEditButton(edit.item.id);
    },
    isEditing: () => !!editingRef.current,
  }), [allRows, highlighted, activate, close, editableActionForRow, openRecordEdit, focusEditButton]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (editingRef.current) return;
    if (editRecord && event.key === 'F2' && open) {
      if (isImeConfirm(event)) return;
      event.preventDefault();
      event.stopPropagation();
      const edit = editableActionForRow(highlighted >= 0 ? allRows[highlighted] : undefined);
      if (edit) focusEditButton(edit.item.id);
      return;
    }
    if (editRecord && event.key === 'Enter' && event.altKey && open) {
      if (isImeConfirm(event)) return;
      /* The edit shortcut is consumed even on a row without an editor, so it
         can never fall through to Enter (select / toggle / create / commit). */
      event.preventDefault();
      event.stopPropagation();
      const edit = editableActionForRow(highlighted >= 0 ? allRows[highlighted] : undefined);
      if (edit) openRecordEdit(edit.item.id);
      return;
    }
    if (multipleActive && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      event.stopPropagation();
      selection.setAll(true);
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) openPanel();
      else moveHighlight(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveHighlight(-1);
    } else if ((event.key === 'ArrowRight' || event.key === 'ArrowLeft')
      && expandableGroups && open && !query.trim()) {
      const row = allRows[highlighted];
      if (row?.kind === 'group') {
        const groupExpanded = expandedGroups.has(row.group.key);
        if (event.key === 'ArrowRight') {
          // Right expands; Right again (or Left) collapses.
          event.preventDefault();
          toggleGroup(row.group.key);
        } else if (groupExpanded) {
          event.preventDefault();
          toggleGroup(row.group.key);
        }
      } else if (row?.kind === 'item' && event.key === 'ArrowLeft' && row.hit.item.group) {
        // Left from a child collapses the parent and returns to its row.
        event.preventDefault();
        const groupKey = row.hit.item.group;
        if (expandedGroups.has(groupKey)) toggleGroup(groupKey);
        const groupIndex = allRows.findIndex(r => r.kind === 'group' && r.group.key === groupKey);
        if (groupIndex >= 0) setHighlighted(groupIndex);
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      /* An IME candidate confirm must never pick a row (Safari's confirming
         Enter can arrive with isComposing false — keyCode 229 catches it). */
      if (isImeConfirm(event)) return;
      const row = allRows[highlighted] ?? allRows[0];
      if (row) activate(row);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close();
    }
  };

  const onChange = (next: string) => {
    if (editingRef.current) return;
    if (mode === 'expandable' && !expanded) return;
    setQuery(next);
    if (!open) setOpen(true);
  };

  // Light the first RECORD when the query changes (the category row above it
  // is a jump target, not the default Enter action). A value field whose text
  // EXACTLY names a record lights NOTHING: Enter commits the typed text there
  // (EntityDropdown's contract). A SINGLE-value field lights its first match,
  // so typing a prefix + Enter/Tab completes to the option ("i" → INT).
  useEffect(() => {
    if (keepAllRows) {
      /* Show-all option lists: the list never filters — the typed prefix just
         lights its first match (and the highlight effect scrolls it in). */
      const typed = query.trim().toLowerCase();
      if (!typed) {
        const sel = selectedId
          ? rows.findIndex(row => row.kind === 'item' && row.hit.item.id === selectedId)
          : -1;
        setHighlighted(sel >= 0 ? leadingOffset + sel : -1);
        return;
      }
      const index = rows.findIndex(row =>
        row.kind === 'item' && row.hit.item.label.toLowerCase().includes(typed));
      setHighlighted(index >= 0 ? leadingOffset + index : -1);
      return;
    }
    if (isOpenControlled) {
      const typed = query.trim().toLowerCase();
      const exact = !!typed && items.some(item =>
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (item.tone !== 'create' || !multipleActive)
        && (item.id.toLowerCase() === typed || item.label.toLowerCase() === typed));
      if (exact) {
        setHighlighted(-1);
        return;
      }
      const firstRecord = rows.findIndex(row => row.kind === 'item' && row.hit.item.tone !== 'create');
      if (firstRecord >= 0) {
        setHighlighted(leadingOffset + firstRecord);
        return;
      }
    }
    const firstItem = rows.findIndex(row => row.kind === 'item');
    setHighlighted(firstItem >= 0 ? leadingOffset + firstItem : leadingOffset);
    // Only a QUERY change resets the highlight; expanding a group must keep
    // the group row lit so Right-Right can collapse it again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  /* Controlled-open value fields: the caller opens the panel without going
     through `openPanel`, so seed the highlight here. Declared AFTER the query
     effect so a mount with `defaultOpen` honours `highlightOnOpen`. */
  useEffect(() => {
    if (!open) return;
    /* Opened BY a typed character (Glide's overlay passes the first keystroke
       as `initialValue`, which the picker hands in as the initial query): the
       query effect above already lit that character's match. Re-seeding here
       would yank the highlight back to the old value / first row — type "e"
       and INT stays lit instead of EXT. */
    if (query.trim()) return;
    const current = selectedId
      ? rows.findIndex(row => row.kind === 'item' && row.hit.item.id === selectedId)
      : -1;
    setHighlighted(current >= 0 ? leadingOffset + current : highlightOnOpen ? leadingOffset : -1);
    // Only on the open edge — the query effect owns later changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /* Re-seed the multi-select draft on EVERY open edge — a controlled caller
     (PickerField) closes with Escape (draft dropped) and reopens with the
     committed value; a stale internal selection would toggle the wrong rows.
     Layout phase so the panel never flashes the previous session's ticks. */
  useLayoutEffect(() => {
    if (!open) return;
    resetSelectionRef.current();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const fieldActionButtons = (onClear: () => void) => (
    <span className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
      {fieldActions?.map(action => (
        <TouchButton
          key={action.key}
          aria-label={action.label}
          title={action.label}
          tabIndex={expanded ? 0 : -1}
          onMouseDown={event => event.preventDefault()}
          onClick={() => {
            action.onClick(query, { close });
            if (!action.keepOpen) close();
          }}
          style={{ width: iconBtn.box, height: iconBtn.box }}
          className="ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700"
          data-search-field-action={action.key}
        >
          <span
            style={{ width: iconBtn.icon, height: iconBtn.icon }}
            className="flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
          >
            {action.icon}
          </span>
        </TouchButton>
      ))}
      {query && (
        <TouchButton
          aria-label="Clear search"
          tabIndex={expanded ? 0 : -1}
          /* `mousedown`, not `pointerdown`: WebKit suppresses the click when
             pointerdown's default is cancelled, which made this button dead
             on iPhone/iPad. mousedown keeps the field's focus without
             cancelling the tap. */
          onMouseDown={event => event.preventDefault()}
          onClick={onClear}
          style={{ width: iconBtn.box, height: iconBtn.box }}
          className="ui-icon-btn flex items-center justify-center rounded"
        >
          <X size={iconBtn.icon} />
        </TouchButton>
      )}
    </span>
  );

  /* `undefined` = the built-in magnifier; `null` = deliberately no icon.
     `leadingIcon` defaults to the trigger icon (matching MorphSearchField), so
     an implementation can theme both with one prop or opt out per field. */
  const triggerIconNode = triggerIcon === undefined ? <Search className="w-3.5 h-3.5" /> : triggerIcon;
  const fieldIconNode = leadingIcon === undefined ? triggerIconNode : leadingIcon;
  const fieldIcon = fieldIconNode ? (
    <span
      data-search-field-icon
      className="ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
      style={{ width: iconBtn.icon, height: iconBtn.icon }}
    >
      {fieldIconNode}
    </span>
  ) : null;

  const inlineInput = (
    <div className="relative w-full">
      {fieldIcon}
      <input
        ref={inputRef}
        value={query}
        data-search-input
        role="combobox"
        aria-expanded={open && !editingId}
        aria-controls={`${menuId}-listbox`}
        aria-activedescendant={editingId ? undefined : activeOptionId}
        aria-autocomplete="list"
        aria-keyshortcuts={editRecord ? 'Alt+Enter F2' : undefined}
        onChange={e => onChange(e.target.value)}
        onFocus={e => { if (openOnFocus) openPanel(); keyboardViewport.revealElement(e.currentTarget); }}
        onClick={() => { if (openOnFocus) openPanel(); }}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        style={{ ...inputSize, paddingLeft: fieldIcon ? 12 + iconBtn.icon + 6 : undefined, paddingRight: fieldRightPad }}
        className={`${inputCls('sm')} w-full`}
      />
      {fieldActionButtons(() => { setQuery(''); if (!open) openPanel(); })}
    </div>
  );

  /* The expandable field overlays the PRIMARY button's label area, so the
     kit button (and its icon) never move during the morph. */
  const overlayInput = (
    <div className="absolute inset-0">
      {fieldIcon}
      <input
        ref={inputRef}
        value={query}
        data-search-input
        role="combobox"
        aria-expanded={open && !editingId}
        aria-controls={`${menuId}-listbox`}
        aria-activedescendant={editingId ? undefined : activeOptionId}
        aria-autocomplete="list"
        aria-keyshortcuts={editRecord ? 'Alt+Enter F2' : undefined}
        onChange={e => onChange(e.target.value)}
        onFocus={e => { if (openOnFocus && expanded) openPanel(); keyboardViewport.revealElement(e.currentTarget); }}
        onClick={() => { if (openOnFocus && expanded) openPanel(); }}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        tabIndex={expanded ? 0 : -1}
        style={{ ...inputSize, paddingLeft: fieldIcon ? 12 + iconBtn.icon + 6 : undefined, paddingRight: fieldRightPad }}
        className={`${inputCls('sm')} h-full w-full`}
      />
      {fieldActionButtons(() => { setQuery(''); if (!open && expanded) openPanel(); })}
    </div>
  );

  /** Arrow keys walk the rows; keep the highlighted one in view (inside the
   *  panel's own scroller — never the page/modal). Re-reveal when the measured
   *  keyboard/zoom viewport or the list height changes so a keyboard-open
   *  resize never clips the lit row below the fold. */
  useEffect(() => {
    if (!open || pointerDrivenRef.current || highlighted <= 0) return;
    const panel = panelRef.current;
    revealMenuRowInViewport(
      panel?.querySelector<HTMLElement>(`[data-search-row="${highlighted}"]`),
      panel?.querySelector<HTMLElement>('[data-search-scroller]') ?? null,
      keyboardViewport.viewport,
    );
  }, [open, highlighted, keyboardViewport.viewport, pos]);
  useLayoutEffect(() => {
    if (!open) return undefined;
    const panel = panelRef.current;
    const scroller = panel?.querySelector<HTMLElement>('[data-search-scroller]');
    if (!scroller || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => {
      if (pointerDrivenRef.current || highlightedRef.current <= 0) return;
      const currentPanel = panelRef.current;
      revealMenuRowInViewport(
        currentPanel?.querySelector<HTMLElement>(`[data-search-row="${highlightedRef.current}"]`),
        currentPanel?.querySelector<HTMLElement>('[data-search-scroller]') ?? null,
        keyboardViewportRef.current,
      );
    });
    ro.observe(scroller);
    return () => ro.disconnect();
  }, [open]);
  /* Keep a focused SearchMenu/Picker field above the keyboard inside its own
     scroller (e.g. the modal body) without scrolling the page. */
  useEffect(() => {
    if (!open) return;
    const el = inputRef.current;
    if (!el) return;
    const active = el.ownerDocument.activeElement;
    if (active && (active === el || el.contains(active))) keyboardViewport.revealElement(el);
  }, [open, keyboardViewport]);

  /** Current-value anchor: a picker that holds a value opens ON it, already
   *  scrolled, before it becomes interactive (the shared reveal contract — see
   *  `revealInScroller.ts`). Pairs with `engagedRef` on the panel: once the
   *  pointer is on it, nothing scrolls the list again. */
  const rowsRef = useRef(rows);
  rowsRef.current = rows;
  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;
  /** Multi: the panel opens ON the first selected record (catalogue order). */
  const selectedIdsRef = useRef(multiple?.selectedIds);
  selectedIdsRef.current = multiple?.selectedIds;
  /* Expand-then-scroll: one centered reveal for the current value once the
     accordion section holding it has rendered. Covers single AND multi — for
     multi the first selected row in catalogue order (the visible band of the
     auto-expanded group). Waits for `skipGroupAnim` so the first commit (row
     not in `rows` yet) never consumes the flag. */
  useLayoutEffect(() => {
    if (!open || !revealAfterExpandRef.current || !skipGroupAnim) return;
    const panel = panelRef.current;
    if (!panel) return;
    const chosen = selectedId ? [selectedId] : [...(multiple?.selectedIds ?? [])];
    if (!chosen.length) { revealAfterExpandRef.current = false; return; }
    const wanted = new Set(chosen);
    const index = rows.findIndex(row => row.kind === 'item' && wanted.has(row.hit.item.id));
    if (index < 0) { revealAfterExpandRef.current = false; return; }
    const row = panel.querySelector<HTMLElement>(`[data-search-row="${leadingOffset + index}"]`);
    if (!row) return; // not laid out yet — keep the flag for the next pass
    revealRowInScroller(row, 'center', panel.querySelector<HTMLElement>('[data-search-scroller]') ?? null);
    revealAfterExpandRef.current = false;
  }, [open, expandedGroups, rows, selectedId, multiple?.selectedIds, skipGroupAnim, leadingOffset]);

  /* Re-enable the accordion slide transition after the instant reveal commit:
     the grid track is already at 1fr, so flipping the transition back on does
     not animate anything. */
  useLayoutEffect(() => {
    if (skipGroupAnim) setSkipGroupAnim(false);
  }, [skipGroupAnim]);

  const reveal = useRevealRowOnOpen({
    open,
    block: 'center',
    ready: pos.ready,
    scroller: () => panelRef.current?.querySelector<HTMLElement>('[data-search-scroller]') ?? null,
    row: () => {
      let index = -1;
      const single = selectedIdRef.current;
      if (single) {
        index = rowsRef.current.findIndex(row => row.kind === 'item' && row.hit.item.id === single);
      } else {
        const chosen = selectedIdsRef.current;
        if (chosen && chosen.length) {
          const set = new Set(chosen);
          index = rowsRef.current.findIndex(row => row.kind === 'item' && set.has(row.hit.item.id));
        }
      }
      if (index < 0) return null;
      return panelRef.current?.querySelector<HTMLElement>(`[data-search-row="${index}"]`) ?? null;
    },
  });

  const renderItemRow = (row: Extract<SearchMenuRow, { kind: 'item' }>, rowIndex: number, indented = false) => {
    const active = highlighted === rowIndex;
    const singleSelected = !multipleActive && selectedId !== undefined && row.hit.item.id === selectedId;
    const checked = multipleActive ? selection.isSelected(row.hit.item.id) : singleSelected;
    /* Explicit disablement keeps the row inert and dimmed. `max` only blocks
       ADDING the unchecked row: it stays hoverable/highlightable (so the edit
       lane can be revealed with a mouse) while activate guards the toggle. */
    const rowDisabled = isRowExplicitlyDisabled(row.hit.item);
    const assignmentBlocked = multipleActive && !selection.canToggle(row.hit.item.id);
    /* Create rows wear the emerald add-new face (inline styles so the row's
       hover/highlight tokens cannot paint over them). */
    const toneStyle = row.hit.item.tone === 'create'
      ? (theme === 'light'
        ? { background: active ? '#d1fae5' : '#ecfdf5', color: active ? '#065f46' : '#047857' }
        : { background: active ? 'rgba(6, 95, 70, 0.7)' : 'rgba(6, 78, 59, 0.4)', color: active ? '#d1fae5' : '#6ee7b7' })
      : undefined;
    const showEditLane = !!editRecord && row.hit.item.tone !== 'create' && row.hit.item.checkable !== false && !rowDisabled;
    const editSlot = showEditLane ? (
      <span
        data-search-edit-slot
        aria-hidden="true"
        className="pointer-events-none inline-flex shrink-0"
        style={{ width: editLaneBox, height: editLaneBox }}
      />
    ) : undefined;
    return (
      <TouchButton
        key={`item:${row.hit.item.id}`}
        role="option"
        id={`${menuId}-opt-${rowIndex}`}
        aria-selected={checked}
        aria-disabled={rowDisabled || assignmentBlocked ? true : undefined}
        tabIndex={-1}
        data-search-item={row.hit.item.id}
        data-search-row={rowIndex}
        data-search-create={row.hit.item.tone === 'create' ? '' : undefined}
        onMouseDown={e => e.preventDefault()}
        onPointerMove={e => claimRowPointer(rowIndex, e)}
        onClick={() => activate(row)}
        style={{ ...itemSize, ...(indented ? accordionIndent : null), ...row.hit.item.rowStyle, ...toneStyle }}
        className={`w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${d.itemDefault} ${row.hit.item.rowClassName ?? ''} ${singleSelected ? 'ui-item-selected' : ''} ${active ? 'ui-item-highlighted' : ''} ${rowDisabled ? 'opacity-30 pointer-events-none' : assignmentBlocked ? 'opacity-50' : ''}`}
      >
        {multipleActive && row.hit.item.checkable !== false && (
          <SelectionCheck checked={checked} disabled={rowDisabled || assignmentBlocked} indicator={multiple?.indicator} />
        )}
        {renderItemProp ? (
          <>
            <span className="flex min-w-0 flex-1 items-center gap-2">
              {renderItemProp(row.hit.item, { checked, disabled: rowDisabled })}
            </span>
            {editSlot}
          </>
        ) : (
          <>
            {row.hit.item.icon && <span className={`${d.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`} style={{ width: tokens.menu.icon.glyph, height: tokens.menu.icon.glyph }}>{row.hit.item.icon}</span>}
            <span className="flex-1 truncate">{row.hit.item.label}</span>
            {editSlot}
            {(row.hit.detail || row.hit.item.detail) && (
              <span style={{ fontSize: tokens.meta.fs }} className="shrink-0 max-w-[55%] truncate text-zinc-400">{row.hit.detail || row.hit.item.detail}</span>
            )}
            {singleSelected && <Check width={tokens.menu.icon.glyph} height={tokens.menu.icon.glyph} className="ui-icon shrink-0" aria-hidden />}
          </>
        )}
      </TouchButton>
    );
  };

  const renderGroupRow = (row: Extract<SearchMenuRow, { kind: 'group' }>, rowIndex: number) => {
    const groupExpanded = expandedGroups.has(row.group.key);
    const showChevron = expandableGroups && !query.trim();
    const actionable = groupsActionable;
    const active = actionable && highlighted === rowIndex;
    /* Multi-select: the group's VISIBLE rows drive the select-all + x/y
       readout. Categories still expand — the check is the only new action. */
    const groupItems = multipleActive
      ? items.filter(item => item.group === row.group.key && visibleIdSet.has(item.id) && item.checkable !== false)
      : [];
    const groupSelectable = groupItems.filter(item => !selection.isDisabled(item.id)).map(item => item.id);
    /* A group may carry a virtual value (the stored whole-department tag): its
       tick toggles that one key instead of every person, and reads checked while
       the key is selected. */
    const groupToken = multipleActive ? multiple?.groupToken?.(row.group.key) : undefined;
    const tokenSelected = !!groupToken && selection.isSelected(groupToken);
    const groupChecked = tokenSelected
      ? 'all' as const
      : groupSelectable.length > 0 ? selection.groupState(groupSelectable) : 'none' as const;
    const selectedInGroup = tokenSelected
      ? groupItems.length
      : groupItems.reduce((n, item) => n + (selection.isSelected(item.id) ? 1 : 0), 0);
    const selectAllControl = multipleActive && (
      <TouchButton
        tabIndex={-1}
        aria-label={`Select all ${row.group.label}`}
        onMouseDown={e => e.preventDefault()}
        onClick={e => {
          e.stopPropagation();
          if (groupToken) selection.toggle(groupToken);
          else if (groupSelectable.length) selection.toggleGroup(groupSelectable);
        }}
        className={`shrink-0 flex items-center justify-center rounded ${groupToken || groupSelectable.length ? 'cursor-pointer' : 'cursor-not-allowed'}`}
      >
        <SelectionCheck
          checked={groupChecked === 'all'}
          indeterminate={groupChecked === 'some'}
          disabled={!groupToken && groupSelectable.length === 0}
          indicator={multiple?.indicator}
          size={groupCheckSize}
        />
      </TouchButton>
    );
    const count = multipleActive
      ? (
        <span style={{ fontSize: tokens.menu.group.fs }} className={`shrink-0 tabular-nums ${actionable ? 'text-[color:var(--ui-text-faint)]' : 'opacity-70'}`}>
          {selectedInGroup}/{groupItems.length}
        </span>
      )
      : row.group.count !== undefined && (
        <span style={{ fontSize: tokens.menu.group.fs }} className={`shrink-0 tabular-nums ${actionable ? 'text-[color:var(--ui-text-faint)]' : 'opacity-70'}`}>{row.group.count}</span>
      );
    // Plain header (browseExpanded, or any category during a query): the
    // dropdown group-label face — never an item, never hoverable, never a
    // keyboard stop. Clicking it must not look like it selects anything.
    // Sticky wrapper: visual only (row order/keyboard unchanged).
    if (!actionable) {
      return (
        <div key={`group:${row.group.key}`} data-sticky-header>
          <div
            role="presentation"
            data-search-group={row.group.key}
            data-search-row={rowIndex}
            style={groupSize}
            className="w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label"
          >
            {selectAllControl}
            {row.group.icon && <span className={`${d.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`} style={{ width: tokens.menu.icon.glyph, height: tokens.menu.icon.glyph }}>{row.group.icon}</span>}
            <span className="flex-1 truncate">{row.group.label}</span>
            {count}
          </div>
        </div>
      );
    }
    return (
      <div key={`group:${row.group.key}`} data-sticky-header>
        <div
          role="option"
          id={`${menuId}-opt-${rowIndex}`}
          aria-selected={false}
          aria-expanded={showChevron ? groupExpanded : undefined}
          data-search-group={row.group.key}
          data-search-row={rowIndex}
          onMouseDown={e => e.preventDefault()}
          onPointerMove={e => claimRowPointer(rowIndex, e)}
          onClick={() => { if (showChevron) toggleGroup(row.group.key); }}
          style={groupSize}
          className={`w-full rounded flex items-center gap-1 outline-none select-none font-semibold uppercase tracking-wider ui-label ${active ? 'ui-item-highlighted' : ''}`}
        >
          {selectAllControl}
          <TouchButton
            tabIndex={-1}
            onMouseDown={e => e.preventDefault()}
            onClick={e => { e.stopPropagation(); activate(row); }}
            className="flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left"
          >
            {row.group.icon && <span className={`${d.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`} style={{ width: tokens.menu.icon.glyph, height: tokens.menu.icon.glyph }}>{row.group.icon}</span>}
            <span className="truncate">{row.group.label}</span>
          </TouchButton>
          {/* The rest of the row is the EXPAND target (the label is the tick). */}
          <span className="min-w-0 flex-1" />
          {count}
          {showChevron && (
            <TouchButton
              tabIndex={-1}
              aria-label={`${groupExpanded ? 'Collapse' : 'Expand'} ${row.group.label}`}
              aria-expanded={groupExpanded}
              onMouseDown={e => e.preventDefault()}
              onClick={e => { e.stopPropagation(); toggleGroup(row.group.key); }}
              style={{ width: groupGlyph, height: groupGlyph }}
              className="shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]"
            >
              <ChevronDown
                style={{ width: groupGlyph, height: groupGlyph }}
                className={`transition-transform duration-200 ${groupExpanded ? 'rotate-180' : ''}`}
              />
            </TouchButton>
          )}
        </div>
      </div>
    );
  };

  const renderActionRow = (row: Extract<SearchMenuRow, { kind: 'action' }>, rowIndex: number) => {
    const active = highlighted === rowIndex;
    const actions = row.source === 'leading'
      ? leadingActions
      : row.source === 'footer'
        ? footerActions
        : emptyActions;
    return (
      <TouchButton
        key={`${row.source || 'empty'}:${row.actionIndex}`}
        role="option"
        id={`${menuId}-opt-${rowIndex}`}
        aria-selected={false}
        tabIndex={-1}
        data-search-action={row.source || 'empty'}
        data-search-row={rowIndex}
        onMouseDown={e => e.preventDefault()}
        onPointerMove={e => claimRowPointer(rowIndex, e)}
        onClick={() => activate(row)}
        style={itemSize}
        className={`w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${d.itemDefault} ${active ? 'ui-item-highlighted' : ''}`}
      >
        <span className={`${d.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`} style={{ width: tokens.menu.icon.glyph, height: tokens.menu.icon.glyph }}>{actions?.[row.actionIndex]?.icon || <Plus width={tokens.menu.icon.glyph} height={tokens.menu.icon.glyph} />}</span>
        <span className="flex-1 truncate">{row.label}</span>
      </TouchButton>
    );
  };

  const renderEmptyRow = () => (
    <div key="__empty" className="px-3 py-3 text-center" data-search-empty>
      {renderEmpty ? renderEmpty({ query, close }) : (
        <>
          <div style={{ height: iconBtn.box, width: iconBtn.box }} className="mx-auto mb-1.5 flex items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
            <Search style={{ width: iconBtn.icon, height: iconBtn.icon }} />
          </div>
          <div style={{ fontSize: tokens.menu.row.fs }} className="font-medium text-zinc-500">{emptyTitle || `No matches for “${query.trim()}”`}</div>
          <div style={{ fontSize: tokens.meta.fs }} className="mt-0.5 text-zinc-400">{emptyHint || 'Try a name, phone number, board ID or category.'}</div>
        </>
      )}
    </div>
  );

  // Group a group row with its child rows so the body can animate as one block.
  const blocks: Array<{ group?: Extract<SearchMenuRow, { kind: 'group' }>; index?: number; items?: { row: Extract<SearchMenuRow, { kind: 'item' }>; index: number }[]; row?: SearchMenuRow }> = [];
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (row.kind === 'group') {
      const items: { row: Extract<SearchMenuRow, { kind: 'item' }>; index: number }[] = [];
      let j = i + 1;
      while (j < rows.length && rows[j].kind === 'item' && (rows[j] as Extract<SearchMenuRow, { kind: 'item' }>).hit.item.group === row.group.key) {
        items.push({ row: rows[j] as Extract<SearchMenuRow, { kind: 'item' }>, index: j });
        j++;
      }
      blocks.push({ group: row, index: i, items });
      i = j - 1;
    } else if (row.kind === 'item') {
      blocks.push({ row, index: i });
    } else {
      blocks.push({ row, index: i });
    }
  }

  const editLanesReady = editRecord && !editingId && editEligibleRows.length > 0;
  const portalHost = floatingEngine === 'next'
    ? floatingLayer
    : (portalTargetProp ?? popoutPortalTarget ?? currentDocument?.body ?? document.body);
  const panel = (open || persisted) && portalHost ? createPortal(
    <div
      ref={setPanelRef}
      id={`${menuId}-panel`}
      data-search-panel
      data-theme={theme}
      data-search-editing={editingId ? '' : undefined}
      aria-hidden={editingId ? true : undefined}
      inert={editingId ? true : undefined}
      onPointerEnter={reveal.engage}
      /* The panel is portaled but React events still bubble through the
         component tree to the host (a stripboard cell, a Scene Sheet row, a
         Glide overlay). A pick must never leak into those handlers — the
         app's old DropdownPanel isolated its root for exactly this reason. */
      onPointerDown={e => { e.stopPropagation(); reveal.engage(); }}
      onMouseDown={e => e.stopPropagation()}
      onClick={e => e.stopPropagation()}
      onTransitionEnd={e => {
        if (e.target instanceof Element && e.target.matches('[data-search-group-items]')) measureEditLanes();
      }}
      /* A mouse hover lights a row; leaving the list must clear it, or Enter
         (now back in the field) would re-toggle the row under the cursor
         instead of committing the draft. */
      onPointerLeave={() => { if (pointerDrivenRef.current) setHighlighted(-1, 'pointer'); }}
      /* `click-outside-ignore` is glide-data-grid's contract: its
         ClickOutsideContainer closes the cell editor on any pointerdown whose
         ancestor chain lacks this class (the app's old DropdownPanel carried
         it for the same reason). The panel is portaled outside the grid, so
         without it every pick closed the editor. */
      className="click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto"
      style={{
        position: floatingEngine === 'next' ? 'absolute' : 'fixed',
        left: pos.left,
        top: pos.top,
        width: panelWidth ?? (mode === 'expandable' ? expandedWidthPx : anchorWidth || undefined),
        minWidth: panelMinWidth,
        maxHeight: pos.maxH,
        visibility: pos.ready && !editingId ? 'visible' : 'hidden',
      }}
    >
      <div
        id={`${menuId}-listbox`}
        role="listbox"
        aria-label={placeholder}
        aria-multiselectable={multipleActive ? true : undefined}
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
      >
        {showLeading && (
          <div className="shrink-0 pb-1">
            {leadingRows.map((row, index) => renderActionRow(row, index))}
            {rows.length > 0 && <div className={d.separator} />}
          </div>
        )}
        <div data-search-scroller className="overflow-y-auto scrollbar-custom flex flex-col min-h-0">
          {rows.length === 0 && (
            <div className="px-3 py-3 text-xs text-zinc-400" data-search-empty>
              {renderEmpty ? renderEmpty({ query, close }) : <>Type to search…</>}
            </div>
          )}
          {blocks.map(block => {
            if (block.group) {
              const groupExpanded = expandedGroups.has(block.group.group.key);
              const items = block.items || [];
              return (
                <React.Fragment key={`group:${block.group.group.key}`}>
                  {renderGroupRow(block.group, leadingOffset + (block.index as number))}
                  {browseTree && (
                    <div
                      data-search-group-items={block.group.group.key}
                      aria-hidden={!groupExpanded}
                      className="motion-reduce:transition-none"
                      style={{
                        display: 'grid',
                        gridTemplateRows: groupExpanded ? '1fr' : '0fr',
                        opacity: groupExpanded ? 1 : 0,
                        transition: skipGroupAnim
                          ? 'none'
                          : 'grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease',
                      }}
                    >
                      <div className="overflow-hidden flex flex-col">
                        {items.map(item => renderItemRow(item.row, leadingOffset + item.index, true))}
                      </div>
                    </div>
                  )}
                  {!browseTree && items.map(item => renderItemRow(item.row, leadingOffset + item.index, true))}
                </React.Fragment>
              );
            }
            const row = block.row as SearchMenuRow;
            const rowIndex = leadingOffset + (block.index as number);
            if (row.kind === 'empty') return renderEmptyRow();
            if (row.kind === 'action') return renderActionRow(row, rowIndex);
            if (row.kind === 'item') return renderItemRow(row, rowIndex);
            return null;
          })}
        </div>
        {footerRows.length > 0 && (
          <div className="shrink-0">
            <div className={d.separator} />
            {footerRows.map((row, index) => renderActionRow(row, leadingOffset + rows.length + index))}
          </div>
        )}
        {multipleActive && multiple?.footer !== false && (
          <SelectionFooter
            count={selection.count}
            max={multiple?.max}
            hiddenCount={multiple?.hiddenNote === false ? 0 : selection.hiddenCount}
            clear={multiple?.clear !== false}
            theme={theme}
            onClear={selection.clear}
            hero={multiple?.mode === 'live' ? undefined : {
              label: heroLabel,
              onClick: () => { selection.commit(); close(); },
              disabled: selection.count === 0,
            }}
          />
        )}
      </div>
      {editLanesReady && (
        <div
          ref={editLayerRef}
          data-search-edit-layer
          className="pointer-events-none absolute inset-0 z-10"
          style={editClip ? { clipPath: `inset(${editClip.top}px ${editClip.right}px ${editClip.bottom}px ${editClip.left}px)` } : undefined}
        >
          {lanesToShow.map(({ item, action }) => {
            const rect = editRects[item.id];
            if (!rect) return null;
            return (
              <RecordEditButton
                key={item.id}
                itemId={item.id}
                label={action.label}
                box={editLaneBox}
                iconSize={editLaneIcon}
                tabIndex={IS_COARSE ? 0 : -1}
                buttonRef={el => {
                  if (el) editButtonRefs.current.set(item.id, el);
                  else editButtonRefs.current.delete(item.id);
                }}
                style={{ position: 'absolute', top: rect.top, left: rect.left, width: Math.max(rect.width, editLaneBox), height: Math.max(rect.height, editLaneBox) }}
                onActivate={() => openRecordEdit(item.id)}
                onEscape={handleEditButtonEscape}
                onTab={handleEditButtonTab}
              />
            );
          })}
        </div>
      )}
    </div>,
    portalHost,
  ) : null;

  if (hideTrigger) {
    return (
      <>
        <div ref={rootRef} data-search-menu data-mode="hidden" className="hidden" aria-hidden />
        {panel}
      </>
    );
  }

  if (mode === 'inline') {
    return (
      <div ref={rootRef} data-search-menu data-mode={mode} className="relative inline-flex" style={{ width: '100%' }}>
        {inlineInput}
        {panel}
      </div>
    );
  }

  return (
    <MorphFieldShell
      expanded={expanded}
      collapsedWidth={collapsedWidth}
      expandedWidth={expandedWidth}
      rootRef={rootRef}
      data-search-menu
      data-mode={mode}
      trigger={renderTrigger ? renderTrigger({ open, expanded, toggle: openPanel }) : (
        <Button
          ref={triggerRef}
          type="button"
          variant={triggerVariant}
          size="minimal"
          theme={theme === 'dark' ? 'dark' : 'light'}
          icon={triggerIconNode}
          onClick={openPanel}
          className={`w-full justify-start ${expanded ? 'pointer-events-none' : ''} ${triggerClassName ?? ''}`}
          tabIndex={expanded ? -1 : 0}
          data-search-trigger
        >
          {/* Truncate at the trigger's width (CSS ellipsis); a long value must
              never spill past its fixed button. */}
          <span className="min-w-0 truncate">{triggerLabel}</span>
        </Button>
      )}
      field={<>{overlayInput}{panel}</>}
    />
  );
}

export default SearchMenu;
