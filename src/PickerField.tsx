import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Anchor, ChevronDown, Plus } from 'lucide-react';
import Button from './Button';
import SearchMenu, { type SearchMenuHandle } from './SearchMenu';
import type { SearchMenuGroup, SearchMenuItem } from './searchMenuModel';
import { orderByCatalogue, sameSelection } from './selection';
import { composeEditedMultiText, type RecordEdit } from './recordEdit';
import { snapshotFocusNeighbors } from './modalFocus';
import { useKeyboardViewport } from './floating';
import { nativeFocusScroll } from './floating/focusScroll';
import { usePanelAfterFocus } from './floating/usePanelAfterFocus';
import { isImeConfirm } from './ime';
import {
  formatPickerValues,
  hasPickerMatch,
  lastPickerSegment,
  pickerCommittedKeys,
  pickerItemKey,
  pickerItemLabel,
  reconcileMultiEdit,
  resolvePickerSegment,
  resolveMultiCommit,
  unknownPickerValues,
  type PickerDisplay,
  type PickerItem,
  type PickerResolveBy,
} from './pickerModel';
import type { DropdownTheme } from './DropdownMenu';
import { useKitTheme } from './ThemeScope';
import { useMenuTokens } from './menuDensity';
import TouchButton from './TouchButton';
import MorphFieldShell, {
  canRestoreCollapsedTriggerFocus,
  focusCollapsedTrigger,
} from './MorphFieldShell';
import { inputCls, useInputSize } from './input';

/**
 * PickerField — the kit's ONE value picker (roadmap 322, phase 5).
 *
 * A field that stores an array of keys and edits it against a catalogue:
 *  - `inline` | `wrap` — the cell editor (thin, transparent);
 *  - `chip`            — the bordered form-field trigger (searchable: typing filters);
 *  - `morph`           — a button that morphs into the field;
 *  - `button`          — a plain dropdown BUTTON (outline + chevron): no text
 *                        input, clicking opens the tick list, closing commits.
 *
 * The PANEL is the shared `SearchMenu` catalogue (no second implementation):
 * groups, deep search, create-from-typed (leading action), custom rows and
 * multiple selection all come from it. This component owns only the value
 * layer: the field text, comma-segment query, key↔label resolution, commit on
 * close, and the trigger display presets.
 *
 * In multiple mode the field runs the SearchMenu `live` selection: clicks
 * toggle, the field text mirrors the draft, and the VALUE commits on close
 * (blur / outside / Tab) — only when it actually changed. Escape cancels.
 */

export type PickerAppearance = 'inline' | 'chip' | 'wrap' | 'morph' | 'button';

export interface PickerTriggerContext {
  values: string[];
  items: PickerItem[];
  display: string;
  open: boolean;
  toggle: () => void;
}

export interface PickerFieldProps {
  /** Committed keys (ids by default, labels with `resolveBy="label"`). */
  values: string[];
  /** One call on commit, only when the value changed. */
  onChange: (values: string[]) => void;
  items: PickerItem[];
  groups?: SearchMenuGroup[];
  resolveBy?: PickerResolveBy;
  mode?: 'single' | 'multiple';
  appearance?: PickerAppearance;
  /** Closed-trigger text. `chips` renders the values as chips. */
  display?: PickerDisplay;
  /** Arbitrary closed-trigger text (wins over the presets). */
  formatDisplay?: (values: string[], items: PickerItem[]) => string;
  /** Text while the field is OPEN. Defaults to the item labels (with the
   *  trailing ", " append position); pass keys for id-stored fields that
   *  display names when closed (cast edits as "1, 2, "). */
  formatEditing?: (values: string[], items: PickerItem[]) => string;
  /** Chip/morph closed trigger (the editable field is still the input). */
  renderTrigger?: (ctx: PickerTriggerContext) => React.ReactNode;
  /** Custom row content; the row chrome + selection check stay. */
  renderItem?: (item: PickerItem, checked: boolean) => React.ReactNode;
  /** Opt-in record editor (roadmap 449): forward a descriptor for a real
   *  record with a dedicated editor. Opening never toggles/selects/closes;
   *  the field draft and live query are preserved and reconciled by key. */
  editRecord?: RecordEdit<PickerItem>;
  badge?: (item: PickerItem) => string | null;
  trailing?: (item: PickerItem) => React.ReactNode;
  /** Element-link anchors (item-key space; labels case-insensitive). */
  anchoredKeys?: ReadonlySet<string>;
  anchoredLabel?: string;
  placeholder?: string;
  /** Read-only FACE (no panel, no focus): a display value. */
  readOnly?: boolean;
  /** Keep the field's text non-editable (keyboard-off on a touch device) while
   *  the picker still OPENS on click/pick-through. */
  inputReadOnly?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  /** Open on mount (cell editors). */
  defaultOpen?: boolean;
  /** Single mode: select the current text on open so typing replaces it. */
  selectAllOnOpen?: boolean;
  uppercase?: boolean;
  /** Strict option lists (day/night, INT/EXT, a set picker): ignore typed
   *  text that matches no item instead of storing it. Default true. */
  allowFreeText?: boolean;
  /** Dropdown palette (defaults to the ambient kit mode). */
  theme?: DropdownTheme;
  className?: string;
  style?: React.CSSProperties;
  panelWidth?: number | string;
  /** Never render the panel narrower than this (px) — cell editors anchor to
   *  a thin box but still need a readable list. */
  panelMinWidth?: number;
  /** Single mode: the search text to open the FIRST panel with. A host that
   *  starts editing from a typed character (Glide's overlay editor passes it as
   *  `initialValue` and never delivers an input event) hands it here, so the
   *  first letter lights its option instead of the list falling back to the
   *  first row. Later opens start from an empty query. */
  initialQuery?: string;
  /** Keep the FULL catalogue rendered while typing (the query only moves the
   *  highlight). The old I/E + D/N autocompletes worked this way: every option
   *  stays visible so a single letter lights its match without hiding the
   *  rest. */
  keepAllRows?: boolean;
  maxMenuHeight?: number;
  /** Portal host for the panel (Glide cells / modal hosts). */
  portalTarget?: HTMLElement | null;
  /** Inline cells: grow with the content (`field-sizing: content`). */
  autoGrow?: boolean;
  /** Multi: open WITHOUT the trailing ", " (a typed-key cell open). */
  skipComma?: boolean;
  collapsedWidth?: number;
  expandedWidth?: number;
  /** Create-from-typed: label for the leading action + the hand-off. */
  createLabel?: (typed: string) => string;
  onCreateItem?: (value: string) => void;
  onExit?: () => void;
  onEscape?: () => void;
  /** Tab hand-off (Glide's onFinishedEditing). */
  onTabExit?: (el?: HTMLElement) => void;
  /** Async source (replaces AsyncResultsDropdown): debounced on the query. */
  loadItems?: (query: string) => Promise<PickerItem[]>;
  /** Empty-panel copy while an async source has not returned yet (defaults to
   *  the search menu's "No matches" state once a query exists). */
  emptyTitle?: string;
  emptyHint?: string;
  sortItems?: (items: PickerItem[], values: string[]) => PickerItem[];
  max?: number;
  disabledIds?: readonly string[];
  indicator?: 'box' | 'check';
  /** Grouped catalogue behaviour (default: plain headers). */
  browse?: 'open' | 'accordion';
  /** Virtual key per group: the group header's tick toggles this value instead
   *  of every item (a stored "whole department" tag), and reads as checked when
   *  it is selected. The key must resolve to a `hidden` PickerItem. */
  groupToken?: (groupKey: string) => string | undefined;
}

const NO_COMMIT = () => {};

export function PickerField({
  values,
  onChange,
  items,
  groups = [],
  resolveBy = 'id',
  mode = 'multiple',
  appearance = 'inline',
  display = 'names',
  formatDisplay,
  formatEditing,
  renderTrigger,
  renderItem,
  editRecord,
  badge,
  trailing,
  anchoredKeys,
  anchoredLabel = 'Element link anchor',
  placeholder = 'Select…',
  readOnly = false,
  inputReadOnly = false,
  disabled = false,
  autoFocus = false,
  defaultOpen = false,
  selectAllOnOpen = true,
  uppercase = false,
  allowFreeText = true,
  theme: themeProp,
  className = '',
  style,
  panelWidth,
  panelMinWidth,
  initialQuery,
  keepAllRows = false,
  maxMenuHeight,
  portalTarget,
  autoGrow = false,
  skipComma = false,
  collapsedWidth = 140,
  expandedWidth = 280,
  createLabel,
  onCreateItem,
  onExit,
  onEscape,
  onTabExit,
  loadItems,
  emptyTitle,
  emptyHint,
  sortItems,
  max,
  disabledIds,
  indicator,
  browse,
  groupToken,
}: PickerFieldProps) {
  const kit = useKitTheme();
  const theme: DropdownTheme = themeProp ?? kit?.mode ?? 'light';
  const tokens = useMenuTokens();
  const inputSize = useInputSize('sm');
  const keyOf = useCallback((item: PickerItem) => pickerItemKey(item, resolveBy), [resolveBy]);
  const itemKeys = useMemo(() => items.map(keyOf), [items, keyOf]);
  const itemByKey = useMemo(() => new Map(items.map(item => [keyOf(item), item])), [items, keyOf]);
  const labelOf = useCallback((value: string) => pickerItemLabel(value, items, resolveBy), [items, resolveBy]);
  const anchoredLower = useMemo(() => new Set([...(anchoredKeys ?? [])].map(k => k.toLowerCase())), [anchoredKeys]);

  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  /** Seed for the first open's query (a host's typed character). Held in
   *  STATE, not a ref: React StrictMode mounts effects twice in dev, and a ref
   *  cleared on the first run would leave the second with an empty query
   *  (type "e" → first row lit again). */
  const [seedQuery, setSeedQuery] = useState(() => initialQuery ?? '');
  /** Single mode: the live QUERY is separate from the field text. Opening
   *  shows the current value in the field but lists EVERY option (the current
   *  one highlighted) — EntityDropdown's single-select behaviour. */
  const [singleQuery, setSingleQuery] = useState(seedQuery);
  const [draft, setDraft] = useState<string[]>(() => [...values]);
  const [asyncItems, setAsyncItems] = useState<PickerItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  /* Measured visible viewport (keyboard/zoom aware): keep the focused field
     above an on-screen keyboard by scrolling only its own scroller. */
  const keyboardViewport = useKeyboardViewport({ enabled: open });
  // The input mounts before the portaled menu, while the enclosing field's
  // ref attaches after it. Anchor spreadsheet menus to the full editor box
  // from the first layout pass, including Glide's padding.
  const editorAnchorRef = useRef<HTMLElement | null>(null);
  const attachInput = useCallback((input: HTMLInputElement | HTMLTextAreaElement | null) => {
    inputRef.current = input;
    if (!autoGrow) return;
    const editor = input?.closest<HTMLElement>('.gdg-pad');
    editorAnchorRef.current = editor ?? input?.closest<HTMLElement>('[data-picker-field]') ?? null;
    if (editor && input) {
      // Constrain the native field before Glide's intersection observer
      // sees overflow and translates the entire editor away from its cell.
      const left = editor.getBoundingClientRect().left;
      const padding = input.getBoundingClientRect().left - left;
      input.style.maxWidth = `min(400px, calc(100vw - ${left + 2 * padding + 8}px))`;
    }
  }, [autoGrow]);
  const morphFieldRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<SearchMenuHandle>(null);
  const lastCommittedRef = useRef(values.join('\u0000'));
  const cancelledRef = useRef(false);
  /** Values already handed to `onCreateItem` (the create row is immediate; the
   *  commit-time pass must not fire the host twice). */
  const createdRef = useRef(new Set<string>());
  /* An editing session starts on open and ends on commit/cancel. The blur
     handler must NOT depend on `open`: an outside click closes the panel
     (open → false) BEFORE the input's blur event, so gating on `open` dropped
     every click-away commit. */
  const editingRef = useRef(false);
  /** Tab must hand off to the host's NEXT-FIELD hook without also running its
   *  close path (Glide would finish editing twice). */
  const suppressExitRef = useRef(false);
  /** A keyboard exit/cancel of the morph face hands focus back to the visible
   *  trigger before the browser's native Tab traversal runs. */
  const restoreTriggerFocusRef = useRef(false);
  const caretEndRef = useRef(false);
  const asyncSeq = useRef(0);
  /* Synchronous mirrors — a row toggle and the following Tab/Enter can land
     in the SAME browser task, before React's re-render. Commit reads these, so
     it never sees a stale field text. */
  const textRef = useRef('');
  const draftRef = useRef<string[]>([...values]);
  const valuesKey = values.join('\u0000');
  const editSuspendedRef = useRef(false);
  const editRebaseRef = useRef<{
    liveQuery: string;
    previousText: string;
    previousSingleDisplay: string | null;
    previousSingleQuery: string;
  } | null>(null);
  /* The last text PickerField itself generated from draft keys (+ optional
   * live query). While the text still matches, commit uses those keys rather
   * than re-resolving labels — a renamed/duplicate label can never swap or
   * drop a stored key. */
  const derivedTextRef = useRef<string | null>(null);
  const derivedKeysRef = useRef<string[] | null>(null);
  const derivedQueryRef = useRef('');
  const [editReconcileTick, setEditReconcileTick] = useState(0);
  const [editPending, setEditPending] = useState(false);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const singleQueryRef = useRef(singleQuery);
  singleQueryRef.current = singleQuery;
  /* The effective edit gate: label-keyed fields ignore `editRecord` because a
     label rename changes the stored key itself. Keyboard shortcuts, aria and
     the forwarded SearchMenu hook all share this one gate. */
  const editEnabled = !!editRecord && resolveBy === 'id';

  /* Selection limits for values derived from TYPED text (not row taps, which
     the shared selection model already guards): an addition that is disabled
     or past `max` is dropped while already-selected values are preserved. */
  const unavailableSelectionKeys = useMemo(() => new Set<string>([
    ...(disabledIds ?? []),
    ...items.filter(item => item.disabled).map(item => keyOf(item)),
  ]), [disabledIds, items, keyOf]);
  const filterSelectionLimits = useCallback((candidates: readonly string[], existing: readonly string[]): string[] => {
    const existingSet = new Set(existing);
    const unique: string[] = [];
    const seen = new Set<string>();
    for (const key of candidates) {
      if (!key || seen.has(key)) continue;
      seen.add(key);
      unique.push(key);
    }
    let remaining = max === undefined ? Infinity : Math.max(0, max - unique.filter(key => existingSet.has(key)).length);
    const out: string[] = [];
    for (const key of unique) {
      if (existingSet.has(key)) {
        out.push(key);
        continue;
      }
      if (unavailableSelectionKeys.has(key)) continue;
      if (remaining <= 0) continue;
      remaining -= 1;
      out.push(key);
    }
    return out;
  }, [max, unavailableSelectionKeys]);
  const isTypedSingleKeyAllowed = useCallback((key: string): boolean => {
    if (!key) return false;
    if (values.includes(key)) return true;
    if (unavailableSelectionKeys.has(key)) return false;
    if (max !== undefined && values.length >= max) return false;
    return true;
  }, [values, unavailableSelectionKeys, max]);

  const displayText = useMemo(
    () => formatPickerValues(values, items, resolveBy, display, formatDisplay),
    [values, items, resolveBy, display, formatDisplay],
  );
  const editingText = useCallback((next: readonly string[]) => {
    if (formatEditing) return formatEditing([...next], items);
    if (mode === 'single') return next[0] ? labelOf(next[0]) : '';
    const joined = next.map(labelOf).join(', ');
    return skipComma ? joined : (next.length ? `${joined}, ` : '');
  }, [formatEditing, items, mode, labelOf, skipComma]);

  /* Record-edit suspension (roadmap 449): opening the shared editor must not
     look like close/blur (no commit) and returning must rebase labels by key
     — a renamed record keeps the same ID and is never re-created from an old
     label. */
  const handleEditPendingChange = useCallback((pending: boolean) => {
    if (pending) {
      editSuspendedRef.current = true;
      const currentText = textRef.current;
      let liveQuery = '';
      if (mode === 'multiple') {
        // While the text still matches the generated snapshot (draft keys +
        // tracked query), that snapshot is the only unambiguous source: a
        // duplicate label or custom formatEditing text must never be re-parsed
        // into a spurious live query (e.g. skipComma with the later duplicate
        // selected — re-resolving its label to the first id would add it on
        // commit/cancel).
        if (derivedTextRef.current === currentText && derivedKeysRef.current) {
          liveQuery = derivedQueryRef.current.trim();
        } else if (currentText.trim() && !currentText.trimEnd().endsWith(',')) {
          const trailing = lastPickerSegment(currentText);
          // A trailing segment that resolves to a key already in the draft is a
          // committed value (skipComma opens without a trailing comma), not a
          // live query. Only genuinely unmatched text is preserved as a query.
          const trailingKey = resolvePickerSegment(trailing, itemsRef.current, resolveBy);
          if (!draftRef.current.includes(trailingKey)) liveQuery = trailing;
        }
      }
      const previousSingleDisplay = mode === 'single' && draftRef.current[0]
        ? editingText([draftRef.current[0]])
        : null;
      editRebaseRef.current = {
        liveQuery,
        previousText: currentText,
        previousSingleDisplay,
        previousSingleQuery: mode === 'single' ? singleQueryRef.current : '',
      };
    } else {
      editSuspendedRef.current = false;
      setEditPending(false);
      setEditReconcileTick(t => t + 1);
    }
    if (pending) setEditPending(true);
  }, [mode, resolveBy, editingText]);
  const itemsLabelSig = useMemo(
    () => items.map(item => `${keyOf(item)}\u0001${item.label}`).join('\u0000'),
    [items, keyOf],
  );
  useEffect(() => {
    const rebase = editRebaseRef.current;
    if (!rebase || editSuspendedRef.current || !open) return;
    if (mode === 'multiple') {
      const keys = orderByCatalogue(draftRef.current, itemKeys);
      const base = keys.length ? editingText(keys) : '';
      const nextText = composeEditedMultiText(base, rebase.liveQuery, skipComma);
      if (nextText !== textRef.current) {
        textRef.current = nextText;
        setText(nextText);
      }
      if (nextText === textRef.current) {
        derivedTextRef.current = nextText;
        derivedKeysRef.current = keys;
        derivedQueryRef.current = rebase.liveQuery;
      }
      if (nextText !== rebase.previousText) editRebaseRef.current = null;
    } else {
      const key = draftRef.current[0];
      if (!key || rebase.previousSingleDisplay === null) return;
      const nextText = editingText([key]);
      if (textRef.current === rebase.previousSingleDisplay) {
        if (nextText !== textRef.current) {
          textRef.current = nextText;
          setText(nextText);
          if (rebase.previousSingleQuery.trim()) setSingleQuery(nextText);
          editRebaseRef.current = null;
        }
        derivedTextRef.current = nextText;
        derivedKeysRef.current = [key];
        derivedQueryRef.current = '';
      }
    }
  }, [itemsLabelSig, editReconcileTick, open, mode, itemKeys, editingText, skipComma]);

  /** Keep the closed field in sync with the committed value. */
  useEffect(() => {
    if (open) return;
    setDraft([...values]);
    draftRef.current = [...values];
    lastCommittedRef.current = valuesKey;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valuesKey, open]);

  const openPicker = useCallback(() => {
    if (open || readOnly || disabled) return;
    cancelledRef.current = false;
    editRebaseRef.current = null;
    editingRef.current = true;
    const nextText = editingText(values);
    textRef.current = nextText;
    draftRef.current = [...values];
    setDraft([...values]);
    setText(nextText);
    derivedTextRef.current = nextText;
    derivedKeysRef.current = [...values];
    derivedQueryRef.current = '';
    setSingleQuery(seedQuery);
    setSeedQuery('');
    setOpen(true);
  }, [open, readOnly, disabled, values, editingText, seedQuery]);

  /* Keyboard viewport settled (or opened): keep the focused field visible in
     its own scroller (e.g. the modal body) without touching the page scroll. */
  useEffect(() => {
    if (!open) return;
    const el = inputRef.current;
    if (!el) return;
    const active = el.ownerDocument.activeElement;
    if (active && (active === el || el.contains(active))) keyboardViewport.revealElement(el);
  }, [open, keyboardViewport]);

  const panelReady = usePanelAfterFocus(open, inputReadOnly, inputRef);
  /* Focus + caret on the open edge; after a toggle, keep the caret at the end
     so typing appends the next segment. The button face has no text field —
     its trigger takes the focus so the panel's arrows/Enter keep working. */
  useLayoutEffect(() => {
    if (!open) return;
    const el = inputRef.current ?? triggerRef.current;
    if (!el) return;
    el.focus({ preventScroll: inputReadOnly || !nativeFocusScroll(el) });
    if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
    if (mode === 'single' && selectAllOnOpen) {
      el.setSelectionRange(0, el.value.length);
    } else {
      el.setSelectionRange(el.value.length, el.value.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useLayoutEffect(() => {
    if (!caretEndRef.current) return;
    caretEndRef.current = false;
    const el = inputRef.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.setSelectionRange(el.value.length, el.value.length);
  }, [text]);
  /* The morph field face becomes inert on close; return the keyboard to the
     visible trigger for keyboard exits/Escape (never steal a pointer's focus). */
  useLayoutEffect(() => {
    if (open) {
      restoreTriggerFocusRef.current = false;
      return;
    }
    if (!restoreTriggerFocusRef.current) return;
    restoreTriggerFocusRef.current = false;
    if (appearance === 'morph' && canRestoreCollapsedTriggerFocus(rootRef.current)) {
      focusCollapsedTrigger(rootRef.current, triggerRef.current);
    }
  }, [open, appearance]);

  useEffect(() => {
    if (defaultOpen || autoFocus) openPicker();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searchQuery = mode === 'single' ? singleQuery : lastPickerSegment(text);
  const baseItems = loadItems ? (asyncItems ?? []) : items;
  const orderedBase = useMemo(
    () => (sortItems ? sortItems(baseItems, draft) : baseItems),
    [baseItems, sortItems, draft],
  );
  /* `uppercase` is a COMMIT normalization for typed text, not a per-keystroke
     rewrite: keeping the literal draft lets the native input own caret and
     composition offsets (RM-454 — uppercasing inside onChange jumped the caret
     to the end after typing a lowercase character mid-value). Matching and
     resolution stay case-insensitive; commit normalizes typed segments. */
  const createSegment = (uppercase ? searchQuery.trim().toUpperCase() : searchQuery.trim());
  const showCreate = !!onCreateItem && allowFreeText && !loading && !!createSegment && !hasPickerMatch(createSegment, baseItems, resolveBy);

  /* Async source: debounce 400ms + sequence guard. */
  useEffect(() => {
    if (!loadItems || !open) return;
    const query = searchQuery.trim();
    if (!query) {
      setAsyncItems(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const seq = ++asyncSeq.current;
    const timer = setTimeout(() => {
      loadItems(query)
        .then(result => {
          if (asyncSeq.current !== seq) return;
          setAsyncItems(result);
          setLoading(false);
        })
        .catch(() => {
          if (asyncSeq.current !== seq) return;
          setAsyncItems([]);
          setLoading(false);
        });
    }, 400);
    return () => clearTimeout(timer);
  }, [loadItems, open, searchQuery]);

  const panelItems = useMemo<SearchMenuItem[]>(() => {
    const list: SearchMenuItem[] = orderedBase.filter(item => !item.hidden).map(item => ({
      id: keyOf(item),
      label: item.label,
      group: item.group,
      detail: item.detail,
      icon: item.icon,
      disabled: !!item.disabled || !!disabledIds?.includes(keyOf(item)),
      fields: item.fields,
      keywords: item.keywords,
      rowClassName: item.rowClassName,
      rowStyle: item.rowStyle,
    }));
    if (showCreate) {
      /* The create affordance is a REAL row so it toggles through the same
         selection model (counts, Escape, max, group select-all all agree). */
      list.unshift({
        id: createSegment,
        label: createLabel ? createLabel(createSegment) : `Add “${createSegment}”…`,
        keywords: createSegment,
        checkable: false,
        tone: 'create',
        pinned: true,
      });
    }
    return list;
  }, [orderedBase, keyOf, disabledIds, showCreate, createSegment, createLabel]);

  const commitValues = useCallback((next: string[]) => {
    const sig = next.join('\u0000');
    if (sig === lastCommittedRef.current) return;
    if (sameSelection(next, values)) {
      lastCommittedRef.current = sig;
      return;
    }
    lastCommittedRef.current = sig;
    onChange(next);
    if (onCreateItem) {
      for (const value of unknownPickerValues(next, items, resolveBy)) {
        if (createdRef.current.has(value)) continue;
        createdRef.current.add(value);
        onCreateItem(value);
      }
    }
  }, [values, onChange, onCreateItem, items, resolveBy]);

  /* The create row is a catalogue action: hand the typed value to the host the
     moment it is ticked, so the new record appears in the list immediately
     (the commit pass then skips it). */
  const onCreateRowToggle = useCallback((id: string, selected: boolean) => {
    if (!selected || !onCreateItem || !allowFreeText) return;
    if (items.some(item => keyOf(item) === id)) return;
    if (createdRef.current.has(id)) return;
    createdRef.current.add(id);
    onCreateItem(id);
  }, [onCreateItem, allowFreeText, items, keyOf]);

  const commit = useCallback((exit = true, returnFocus = false) => {
    if (editSuspendedRef.current) return;
    if (!editingRef.current) return;
    editRebaseRef.current = null;
    if (returnFocus && appearance === 'morph') restoreTriggerFocusRef.current = true;
    editingRef.current = false;
    if (readOnly || disabled) return;
    if (cancelledRef.current) {
      cancelledRef.current = false;
      return;
    }
    const rawText = textRef.current;
    const currentText = uppercase ? rawText.toUpperCase() : rawText;
    const known = new Set(itemKeys);
    const derivedMatches = derivedTextRef.current === rawText && !!derivedKeysRef.current;
    const next = mode === 'single'
      ? (() => {
          if (derivedMatches && derivedKeysRef.current) {
            const key = derivedKeysRef.current[0] ?? '';
            if (!key) return allowFreeText ? [] : values;
            if (!allowFreeText && !known.has(key)) return values;
            if (!isTypedSingleKeyAllowed(key)) return values;
            return [key];
          }
          const segment = currentText.trim();
          if (!segment) return allowFreeText ? [] : values;
          const key = resolvePickerSegment(segment, items, resolveBy);
          if (!allowFreeText && !known.has(key)) return values;
          if (!isTypedSingleKeyAllowed(key)) return values;
          return [key];
        })()
      : (() => {
          if (derivedMatches && derivedKeysRef.current) {
            const tracked = derivedKeysRef.current;
            const keys = [...tracked];
            const query = derivedQueryRef.current.trim();
            if (query) {
              const added = resolvePickerSegment(query, items, resolveBy);
              if (added) keys.push(added);
            }
            const deduped = Array.from(new Set(keys.filter(Boolean)));
            let resolved = orderByCatalogue(deduped, itemKeys);
            if (!allowFreeText) {
              const filtered = resolved.filter(key => known.has(key));
              if (filtered.length === 0 && currentText.trim() !== '' && deduped.length > 0) return [...values];
              resolved = filtered;
            }
            return filterSelectionLimits(resolved, tracked);
          }
          return filterSelectionLimits(
            orderByCatalogue(
              resolveMultiCommit(currentText, items, resolveBy, values, allowFreeText),
              itemKeys,
            ),
            values,
          );
        })();
    derivedTextRef.current = null;
    derivedKeysRef.current = null;
    derivedQueryRef.current = '';
    draftRef.current = next;
    setDraft(next);
    setSingleQuery('');
    setOpen(false);
    commitValues(next);
    if (exit && !suppressExitRef.current) onExit?.();
  }, [readOnly, disabled, mode, items, resolveBy, itemKeys, allowFreeText, values, commitValues, onExit, appearance, filterSelectionLimits, isTypedSingleKeyAllowed, uppercase]);

  /* Outside clicks close through SearchMenu's controlled-open callback — that
     is the COMMIT edge for a value field (the panel can close before the
     input's blur, so blur alone is not enough). */
  const handlePanelOpenChange = useCallback((next: boolean) => {
    if (editSuspendedRef.current) return;
    setOpen(next);
    if (!next) commit();
  }, [commit]);

  const cancel = useCallback(() => {
    if (editSuspendedRef.current) return;
    editRebaseRef.current = null;
    if (appearance === 'morph' && open) restoreTriggerFocusRef.current = true;
    cancelledRef.current = true;
    editingRef.current = false;
    const nextText = editingText(values);
    textRef.current = nextText;
    draftRef.current = [...values];
    setDraft([...values]);
    setText(nextText);
    derivedTextRef.current = nextText;
    derivedKeysRef.current = [...values];
    derivedQueryRef.current = '';
    setSingleQuery('');
    setOpen(false);
    onEscape?.();
  }, [values, editingText, onEscape, appearance, open]);

  /* Escape closes ONLY this picker — never the enclosing modal/dialog. The
     listener runs at WINDOW capture (ahead of Radix's document-capture
     DismissableLayer) and stops the event there — the app's own dropdowns
     use the same level via useEscapeCapture. */
  useEffect(() => {
    if (!open) return;
    const doc = rootRef.current?.ownerDocument ?? document;
    const win = doc.defaultView;
    if (!win) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (editSuspendedRef.current) return;
      /* Escape on the external edit action returns to the field inside the
         button's own handler; it is not a picker cancel. */
      const active = doc.activeElement;
      const target = event.target as Element | null;
      if (active?.closest?.('[data-search-edit]') || target?.closest?.('[data-search-edit]')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      cancel();
    };
    win.addEventListener('keydown', onKey, true);
    return () => win.removeEventListener('keydown', onKey, true);
  }, [open, cancel]);

  const onDraftChange = useCallback((keys: string[]) => {
    editRebaseRef.current = null;
    /* Keep the field text in catalogue order (unknown/create values last) so
       editing and the committed value read the same. */
    const ordered = orderByCatalogue(keys, itemKeys);
    const nextText = editingText(ordered);
    draftRef.current = ordered;
    textRef.current = nextText;
    derivedTextRef.current = nextText;
    derivedKeysRef.current = ordered;
    derivedQueryRef.current = '';
    setDraft(ordered);
    caretEndRef.current = true;
    setText(nextText);
  }, [itemKeys, editingText]);

  const onSelect = useCallback((item: SearchMenuItem) => {
    if (editSuspendedRef.current) return;
    editRebaseRef.current = null;
    const key = item.id;
    if (appearance === 'morph') restoreTriggerFocusRef.current = true;
    editingRef.current = false;
    const nextText = labelOf(key);
    draftRef.current = [key];
    textRef.current = nextText;
    derivedTextRef.current = nextText;
    derivedKeysRef.current = [key];
    derivedQueryRef.current = '';
    setDraft([key]);
    setText(nextText);
    setSingleQuery('');
    setOpen(false);
    commitValues([key]);
    if (!suppressExitRef.current) onExit?.();
  }, [labelOf, commitValues, onExit, appearance]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (editSuspendedRef.current) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      cancel();
      return;
    }
    if (event.key === 'Tab') {
      /* A host with its own grid/row focus contract (`onTabExit` — Glide's
         finishTab, the ribbon's advance) owns the key. Without it, let the
         browser perform native forward/backward Tab traversal: commit once,
         then the default action moves focus to the neighbour. */
      if (onTabExit) {
        event.preventDefault();
        /* Single-value fields complete to the arrow-lit match on Tab (type "i",
           Tab → INT) — the old autocomplete contract. Multi keeps the draft
           commit; then the host's next-field hand-off runs once. */
        if (mode === 'single' && open) {
          suppressExitRef.current = true;
          const picked = searchRef.current?.activateHighlighted();
          suppressExitRef.current = false;
          if (picked) {
            onTabExit(inputRef.current ?? undefined);
            return;
          }
        }
        if (open) commit(false, true);
        onTabExit(inputRef.current ?? undefined);
        return;
      }
      if (mode === 'single' && open) {
        suppressExitRef.current = true;
        const picked = searchRef.current?.activateHighlighted();
        suppressExitRef.current = false;
        if (picked) {
          onExit?.();
          return;
        }
      }
      if (open) commit(false, true);
      onExit?.();
      return;
    }
    if (editEnabled && event.key === 'F2' && open) {
      event.preventDefault();
      event.stopPropagation();
      searchRef.current?.focusEditHighlighted();
      return;
    }
    if (editEnabled && event.key === 'Enter' && event.altKey) {
      if (isImeConfirm(event)) {
        event.preventDefault();
        return;
      }
      if (open) {
        /* Alt+Enter is the edit shortcut while the edit-enabled panel is open:
           consume it on a row with no editor too, so it can never fall through
           to Enter (assign / toggle / create / commit). */
        event.preventDefault();
        event.stopPropagation();
        searchRef.current?.editHighlighted();
        return;
      }
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        openPicker();
        return;
      }
      searchRef.current?.moveHighlight(event.key === 'ArrowDown' ? 1 : -1);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      /* The pick/commit is OURS: letting Enter reach the host (Glide's clip
         region, a stripboard row) closes the editor on the row pick instead
         of keeping the panel open for the next one. */
      event.stopPropagation();
      /* IME candidate confirm — never pick a row or commit the half-converted
         text (preventDefault above keeps the host out of it either way). */
      if (isImeConfirm(event)) return;
      if (open && searchRef.current?.activateHighlighted()) return;
      commit(true, true);
      return;
    }
  };

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (editSuspendedRef.current) return;
    editRebaseRef.current = null;
    const next = event.target.value;
    const previousText = textRef.current;
    if (mode === 'multiple' && derivedKeysRef.current && derivedTextRef.current === previousText) {
      /* Reconcile the edited text against the last generated draft text:
         unchanged segments keep their tracked ID (duplicate labels never swap
         or drop an assignment); typing a trailing query preserves its keys; a
         comma promotes the query; removing the trailing separator keeps the
         last ID until its text changes. Uppercase fields compare normalized
         text but keep the literal draft/caret. */
      const previousKeys = derivedKeysRef.current;
      const baseRaw = editingText(previousKeys);
      const baseText = uppercase ? baseRaw.toUpperCase() : baseRaw;
      const reconcileText = uppercase ? next.toUpperCase() : next;
      const reconciled = reconcileMultiEdit(reconcileText, baseText, previousKeys, segment => resolvePickerSegment(segment, items, resolveBy));
      if (reconciled.usable) {
        const nextKeys = filterSelectionLimits(reconciled.keys, previousKeys);
        textRef.current = next;
        setText(next);
        derivedTextRef.current = next;
        derivedKeysRef.current = nextKeys;
        derivedQueryRef.current = reconciled.query;
        if (!open) {
          editingRef.current = true;
          cancelledRef.current = false;
          setOpen(true);
        }
        if (!sameSelection(nextKeys, draftRef.current)) {
          draftRef.current = nextKeys;
          setDraft(nextKeys);
          searchRef.current?.setSelection(nextKeys);
        }
        return;
      }
    }
    derivedTextRef.current = null;
    derivedKeysRef.current = null;
    derivedQueryRef.current = '';
    textRef.current = next;
    setText(next);
    if (mode === 'single') setSingleQuery(next);
    if (!open) {
      /* Typing into a CLOSED field starts an editing session. The input can
         still hold focus when the panel closed (right after a pick), so
         `openPicker` never re-ran and the session flag stayed false — the
         close-time commit then dropped the typed text. */
      editingRef.current = true;
      cancelledRef.current = false;
      setOpen(true);
    }
    if (mode === 'multiple') {
      /* EntityDropdown parity: the text IS the value, so deleting a segment
         unchecks its row LIVE (and a later toggle can't resurrect it). The
         live query (last segment without a trailing comma) is not a value. */
      const committed = filterSelectionLimits(
        orderByCatalogue(pickerCommittedKeys(uppercase ? next.toUpperCase() : next, items, resolveBy), itemKeys),
        values,
      );
      draftRef.current = committed;
      setDraft(committed);
      searchRef.current?.setSelection(committed);
    }
  };

  const onInputBlur = (event?: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (editSuspendedRef.current) return;
    /* F2 moves focus from the field to the external edit action button; that
       is still inside the picker session, not a close/commit edge. */
    const next = event?.relatedTarget as Element | null;
    if (next?.closest?.('[data-search-edit]') || next?.closest?.('[data-search-edit-layer]')) return;
    if (!editingRef.current) return;
    if (cancelledRef.current) {
      cancelledRef.current = false;
      return;
    }
    commit();
  };

  const handleEditTabExit = useCallback((shiftKey: boolean) => {
    const input = inputRef.current ?? triggerRef.current;
    const neighbors = input ? snapshotFocusNeighbors(input) : { next: [] as HTMLElement[], prev: [] as HTMLElement[] };
    const pickHighlighted = () => {
      if (mode === 'single' && open) {
        suppressExitRef.current = true;
        const picked = searchRef.current?.activateHighlighted();
        suppressExitRef.current = false;
        return !!picked;
      }
      return false;
    };
    if (onTabExit) {
      if (pickHighlighted()) {
        onTabExit(input ?? undefined);
        return;
      }
      if (open) commit(false, true);
      onTabExit(input ?? undefined);
      return;
    }
    if (pickHighlighted()) {
      onExit?.();
      const target = shiftKey ? neighbors.prev[0] : neighbors.next[0];
      target?.focus();
      return;
    }
    if (open) commit(false, true);
    onExit?.();
    const target = shiftKey ? neighbors.prev[0] : neighbors.next[0];
    target?.focus();
  }, [mode, open, onTabExit, commit, onExit]);

  const renderRow = useCallback((item: SearchMenuItem, state: { checked: boolean; disabled: boolean }) => {
    const original = itemByKey.get(item.id);
    if (!original) {
      /* Synthetic create row (the typed value the catalogue does not know). */
      return (
        <>
          <Plus style={{ width: tokens.iconButton.icon, height: tokens.iconButton.icon }} className="shrink-0" />
          <span className="flex-1 truncate">{item.label}</span>
        </>
      );
    }
    const anchored = !!anchoredKeys && (resolveBy === 'label'
      ? anchoredLower.has(original.label.toLowerCase())
      : anchoredKeys.has(keyOf(original)));
    const rowBadge = badge?.(original) ?? original.badge ?? null;
    return (
      <>
        {renderItem ? (
          <>{renderItem(original, state.checked)}</>
        ) : (
          <>
            {original.icon && <span style={{ width: tokens.iconButton.icon, height: tokens.iconButton.icon }} className="shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full">{original.icon}</span>}
            <span className="flex-1 truncate">{original.label}</span>
            {rowBadge && <span style={{ fontSize: tokens.meta.xsFs }} className="shrink-0 text-[color:var(--ui-text-faint)]">{rowBadge}</span>}
            {trailing?.(original)}
          </>
        )}
        {anchored && (
          <span className="shrink-0 inline-flex" title={anchoredLabel} aria-label={anchoredLabel}>
            <Anchor style={{ width: tokens.iconButton.icon, height: tokens.iconButton.icon }} className="text-amber-500" />
          </span>
        )}
      </>
    );
  }, [itemByKey, anchoredKeys, anchoredLower, resolveBy, keyOf, badge, renderItem, trailing, anchoredLabel, tokens]);

  const panel = (
    <SearchMenu
      ref={searchRef}
      mode="inline"
      hideTrigger
      open={open && panelReady}
      onOpenChange={handlePanelOpenChange}
      anchorRef={appearance === 'morph' ? morphFieldRef : autoGrow ? editorAnchorRef : rootRef}
      items={panelItems}
      groups={groups}
      query={searchQuery}
      onSelect={onSelect}
      closeOnSelect={mode === 'single'}
      selectedId={mode === 'single' && draft[0] !== undefined
        // Resolve case-insensitively: a lowercased stored value ("night")
        // must still mark/highlight its catalogue row (NIGHT), or Enter picks
        // the first row (DAY).
        ? resolvePickerSegment(draft[0], items, resolveBy)
        : undefined}
      multiple={mode === 'multiple' ? {
        selectedIds: draft,
        mode: 'live',
        onDraftChange,
        onToggle: onCreateRowToggle,
        onCommit: NO_COMMIT,
        max,
        disabledIds,
        indicator,
        groupToken,
      } : undefined}
      openOnFocus={false}
      autoFocus={false}
      highlightOnOpen={mode === 'single'}
      browseAll={groups.length === 0}
      browseExpanded={groups.length > 0 && (browse ?? 'open') === 'open'}
      expandableGroups={groups.length > 0 && browse === 'accordion'}
      groupExpandMode="single"
      renderItem={renderRow}
      editRecord={editEnabled ? (item) => {
        const original = itemByKey.get(item.id);
        return original ? editRecord!(original) : undefined;
      } : undefined}
      onEditPendingChange={handleEditPendingChange}
      onEditExitTab={handleEditTabExit}
      emptyTitle={loading ? 'Searching…' : emptyTitle}
      emptyHint={loading ? 'Fetching matching records.' : emptyHint}
      theme={theme}
      panelWidth={panelWidth}
      panelMinWidth={panelMinWidth}
      keepAllRows={keepAllRows}
      maxMenuHeight={maxMenuHeight}
      portalTarget={portalTarget}
    />
  );

  const chip = appearance === 'chip';
  const wrap = appearance === 'wrap';
  const inlineAutoGrow = !chip && !wrap && autoGrow;

  const empty = !open && !displayText;
  const overlayText = open ? text : displayText;
  const inputProps = {
    ref: attachInput,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: open ? text : (chip ? values.join(', ') : displayText),
    disabled,
    readOnly: inputReadOnly,
    placeholder: '',
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      openPicker();
      keyboardViewport.revealElement(e.currentTarget);
    },
    onClick: openPicker,
    onChange: onInputChange,
    onBlur: onInputBlur,
    onKeyDown,
    autoComplete: 'off',
    spellCheck: false,
    ...(editEnabled ? { 'aria-keyshortcuts': 'Alt+Enter F2' } : {}),
  };

  const chipPadY = tokens.pickerField.chip.py;
  const chipPadX = tokens.pickerField.chip.px;
  const chipFont = tokens.pickerField.chip.fs;

  if (appearance === 'button') {
    /* A plain dropdown BUTTON — the menu-trigger look, not a field: no text
       input, so a click opens the tick list and the trigger renders the
       display preset (names / chips / count / formatDisplay). The face mirrors
       the LIVE draft while open (it updates on every tick), and falls back to
       the committed value when closed. Closing commits; Escape cancels. The
       trigger carries the focus so the panel's arrows and Enter keep working
       without a text box. */
    const onTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) =>
      onKeyDown(event as unknown as React.KeyboardEvent<HTMLInputElement>);
    const faceValues = open ? draft : values;
    const faceDisplay = formatPickerValues(faceValues, items, resolveBy, display, formatDisplay);
    const faceEmpty = !faceDisplay;
    return (
      <div
        ref={rootRef}
        data-picker-field
        className={`relative ${className}`}
        style={style}
        onMouseDown={e => e.stopPropagation()}
        onContextMenu={e => { e.preventDefault(); e.stopPropagation(); }}
      >
        {renderTrigger ? (
          <span className="pointer-events-none flex w-full min-w-0 items-center">
            {renderTrigger({ values: [...faceValues], items, display: faceDisplay, open, toggle: openPicker })}
          </span>
        ) : (
          <Button
            ref={triggerRef}
            variant="outline"
            theme={theme === 'dark' ? 'dark' : 'light'}
            disabled={disabled}
            onClick={readOnly ? undefined : () => (open ? commit() : openPicker())}
            onKeyDown={onTriggerKeyDown}
            data-search-trigger
            data-state={open ? 'open' : 'closed'}
            aria-haspopup="listbox"
            aria-expanded={open && !editPending}
            className="w-full justify-between gap-2"
          >
            {display === 'chips' && faceValues.length > 0 ? (
              <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden">
                {faceValues.map(value => (
                  <span
                    key={value}
                    style={{ padding: `${tokens.pickerField.badge.py}px ${tokens.pickerField.badge.px}px`, fontSize: tokens.pickerField.badge.fs }}
                    className="inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] text-[color:var(--ui-text)]"
                  >
                    {labelOf(value)}
                  </span>
                ))}
              </span>
            ) : (
              <span className={`min-w-0 flex-1 truncate text-left ${faceEmpty ? 'italic text-[color:var(--ui-text-faint)]' : ''}`}>
                {faceDisplay || placeholder}
              </span>
            )}
            <ChevronDown style={{ width: tokens.iconButton.icon, height: tokens.iconButton.icon }} className="shrink-0 text-[color:var(--ui-text-faint)]" />
          </Button>
        )}
        {panel}
      </div>
    );
  }

  if (appearance === 'morph') {
    return (
      <MorphFieldShell
        expanded={open}
        collapsedWidth={collapsedWidth}
        expandedWidth={expandedWidth}
        rootRef={rootRef}
        data-picker-field
        className={className}
        style={style}
        trigger={renderTrigger
          ? renderTrigger({ values: [...values], items, display: displayText, open, toggle: openPicker })
          : (
            /* The collapsed face IS the chip: one trigger recipe for both
               faces, so a morph picker matches every other value field. */
            <TouchButton
              disabled={disabled}
              tabIndex={open ? -1 : 0}
              onClick={openPicker}
              className="ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50"
              style={{ padding: `${chipPadY}px ${chipPadX}px`, fontSize: chipFont }}
            >
              <span className={`min-w-0 flex-1 truncate ${empty ? 'italic text-[color:var(--ui-text-muted)]' : ''}`}>
                {displayText || placeholder}
              </span>
              <ChevronDown style={{ width: tokens.iconButton.icon, height: tokens.iconButton.icon }} className="pointer-events-none shrink-0 text-[color:var(--ui-text-faint)]" />
            </TouchButton>
          )}
        field={(
          <div ref={morphFieldRef} className="relative h-full">
            <input
              {...inputProps}
              tabIndex={open ? 0 : -1}
              className={`${inputCls('sm')} h-full w-full`}
              style={inputSize}
            />
            {panel}
          </div>
        )}
      />
    );
  }

  const padY = chip ? chipPadY : 0;
  const padX = chip ? chipPadX : 0;

  if (readOnly) {
    /* Read-only fields still render an INPUT (keyboard-off Glide cells show a
       read-only picker; hosts assert that no editable input appeared). */
    return (
      <div
        ref={rootRef}
        data-picker-field
        className={`relative ${chip
          ? 'flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left'
          : (wrap ? 'min-h-[1lh] w-full pb-[1lh]' : 'h-[1lh] w-full')} ${className}`}
        style={chip ? { padding: `${padY}px ${padX}px`, fontSize: chipFont, ...style } : style}
      >
        <input
          readOnly
          tabIndex={-1}
          value={displayText}
          className={chip
            ? 'w-full min-w-0 bg-transparent outline-none'
            : 'absolute inset-0 h-full w-full bg-transparent text-inherit outline-none'}
          style={{ color: 'inherit', caretColor: 'transparent' }}
        />
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      data-picker-field
      className={`relative ${chip
        ? 'ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]'
        : (wrap ? 'flex min-h-[1lh] w-full' : (inlineAutoGrow ? 'w-max max-w-[400px]' : 'h-[1lh] w-full'))} ${className}`}
      style={chip
        ? { padding: `${padY}px ${padX}px`, fontSize: chipFont, ...style }
        : (inlineAutoGrow ? { minWidth: '100%', ...style } : style)}
      onMouseDown={e => e.stopPropagation()}
      onContextMenu={e => { e.preventDefault(); e.stopPropagation(); }}
      onAuxClick={openPicker}
    >
      {chip && renderTrigger ? (
        <span className="pointer-events-none flex min-w-0 flex-1 items-center">
          {renderTrigger({ values: [...values], items, display: displayText, open, toggle: openPicker })}
        </span>
      ) : wrap ? (
        /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
           and transparent textarea share ONE grid cell / content box, font,
           line-height, padding and wrapping. The old absolute textarea used the
           root's padding box with default textarea metrics, so the painted
           text and caret sat in different boxes and clicked lines missed. */
        <span className="relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed">
          <span aria-hidden="true" className="invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]">
            {`${overlayText || placeholder}\u200b`}
          </span>
          <span
            className={`pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${empty ? 'italic text-[color:var(--ui-text-muted)]' : ''}`}
          >
            {overlayText || placeholder}
          </span>
          <textarea
            {...inputProps}
            rows={1}
            className="col-start-1 row-start-1 m-0 block h-full w-full resize-none overflow-hidden border-0 bg-transparent px-0 pt-0 pb-[1lh] text-transparent outline-none whitespace-pre-wrap break-words"
            style={{
              caretColor: '#2563eb',
              color: 'transparent',
              font: 'inherit',
              lineHeight: 'inherit',
              letterSpacing: 'inherit',
            }}
          />
        </span>
      ) : inlineAutoGrow ? (
        <input
          {...inputProps}
          placeholder={placeholder}
          className="block max-w-[400px] bg-transparent outline-none ui-touch-editable"
          style={{ fieldSizing: 'content', width: 'auto', minWidth: '100%', caretColor: '#2563eb' }}
        />
      ) : (
        <>
          {display === 'chips' && !open ? (
            <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
              {values.map(value => (
                <span
                  key={value}
                  style={{ padding: `${tokens.pickerField.badge.py}px ${tokens.pickerField.badge.px}px`, fontSize: tokens.pickerField.badge.fs }}
                  className="inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] text-[color:var(--ui-text)]"
                >
                  {labelOf(value)}
                </span>
              ))}
              {values.length === 0 && <span className="italic text-[color:var(--ui-text-muted)]">{placeholder}</span>}
            </span>
          ) : (
            <span
              className={`pointer-events-none text-left ui-touch-editable ${chip ? 'min-w-0 flex-1 truncate' : 'absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap'} ${empty ? 'italic text-[color:var(--ui-text-muted)]' : ''}`}
            >
              {overlayText || placeholder}
            </span>
          )}
          <input
            {...inputProps}
            className="absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable"
            style={chip
                ? { caretColor: '#2563eb', color: 'transparent', paddingLeft: padX, paddingRight: padX + tokens.iconButton.icon + 2 }
                : { caretColor: '#2563eb', color: 'transparent' }}
          />
        </>
      )}
      {chip && (
        <ChevronDown style={{ width: tokens.iconButton.icon, height: tokens.iconButton.icon }} className="pointer-events-none shrink-0 text-[color:var(--ui-text-faint)]" />
      )}
      {panel}
    </div>
  );
}

export default PickerField;
