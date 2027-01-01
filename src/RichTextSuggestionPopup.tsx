"use client";
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot, Root } from 'react-dom/client';
import type { Placement } from '@floating-ui/react-dom';
import { SuggestionOptions, SuggestionProps, SuggestionKeyDownProps, SuggestionPluginKey, exitSuggestion } from '@tiptap/suggestion';
import type { PluginKey } from '@tiptap/pm/state';
import type { TokenItem } from './TokenExtension';
import { MenuHighlightContext, useMenuHighlightState, useHighlightRow, getDropdownClasses, useItemSize } from './DropdownMenu';
import { revealRowInScroller } from './revealInScroller';
import { isImeConfirm } from './ime';
import { useMenuPointerGuard } from './menuInputGuard';
import { useCoarseTokens } from './coarseTokens';
import type { MenuHighlightApi } from './DropdownMenu';
import {
  getFloatingLayer,
  useFloatingLayer,
  useFloatingSurface,
  type FloatingEngineMode,
  type FloatingSurfacePosition,
} from './floating';

// Caret-anchored token autocomplete for the rich text editor, adapted to the
// @tiptap/suggestion render contract. The plugin filters `items` between
// onStart/onUpdate (items callback = consumer's suggestionItems); this
// renderer only renders the rows, tracks the highlight, and commits via
// `props.command`. Legacy mode keeps the plugin's `props.mount` positioning.
// Next mode portals a STABLE panel into the document's floating layer and
// positions it in measured layer-local space through `useFloatingSurface`.

export type TokenSuggestionProps = SuggestionProps<TokenItem, { field: string }>;

interface PopupState {
  holder: HTMLElement;
  root: Root;
  unmount: (() => void) | null;
  props: TokenSuggestionProps | null;
  api: MenuHighlightApi | null;
  engineMode: FloatingEngineMode;
  doc: Document | null;
  revision: number;
  cleanup: (() => void) | null;
}

type TokenSuggestionRender = NonNullable<SuggestionOptions<TokenItem, { field: string }>['render']>;
type TokenSuggestionRenderer = ReturnType<TokenSuggestionRender>;

const MAX_H = 240;
const W = 280;

/* Renders the autocomplete through the kit's SHARED dropdown primitives — the
   same single-highlight model (useMenuHighlightState/useHighlightRow) and the
   .ui-menu / .ui-item tokens as the real menus — instead of bespoke classes.
   The popup is an isolated React root (the @tiptap/suggestion render
   contract), so it provides its own MenuHighlightContext (the api is exposed
   to the plugin's keydown via onApi); DropdownItem itself is Radix-bound, so
   these rows use the shared `useHighlightRow` contract + token classes. */
const TokenPopup: React.FC<{
  props: TokenSuggestionProps;
  engineMode: FloatingEngineMode;
  doc: Document | null;
  revision: number;
  onApi: (api: MenuHighlightApi) => void;
}> = ({ props, engineMode, doc, revision, onApi }) => {
  const nextFloating = engineMode === 'next';
  const layer = useFloatingLayer(nextFloating ? doc : null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { editor: ed } = useCoarseTokens();
  const popupW = ed.suggestionW;
  const popupMaxH = ed.suggestionH;
  const propsRef = useRef(props);
  propsRef.current = props;
  const [pos, setPos] = useState<FloatingSurfacePosition | null>(null);
  const surfaceOpen = nextFloating && props.items.length > 0 && layer !== null;

  /* Virtual anchor = the live suggestion decoration rect. The plugin anchors
     to the `@`-decoration's start while the caret sits at its END; shift a
     start placement by the anchor width (same geometry as the legacy mount). */
  const nextAnchor = useCallback(() => {
    const current = propsRef.current;
    const rect = current.clientRect?.();
    if (!rect) return null;
    const placement = current.placement ?? 'bottom-start';
    const dx = placement.endsWith('-end') ? 0 : rect.width;
    return { x: rect.left + dx, y: rect.top, width: rect.width, height: rect.height };
  }, []);

  useFloatingSurface({
    open: surfaceOpen,
    anchor: nextAnchor,
    panelRef,
    layer: nextFloating ? layer : null,
    placement: (props.placement ?? 'bottom-start') as Placement,
    gap: props.offset?.mainAxis ?? 4,
    maxHeight: popupMaxH,
    refreshKey: revision,
    onPosition: setPos,
  });

  useEffect(() => {
    if (!surfaceOpen) setPos(prev => (prev === null ? prev : null));
  }, [surfaceOpen]);

  const api = useMenuHighlightState();
  useMenuPointerGuard(doc);
  const onApiRef = useRef(onApi);
  onApiRef.current = onApi;
  useEffect(() => { onApiRef.current(api); }, [api]);
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Keyboard-driven highlights scroll into view; pointer hover must not
    // move the row under the cursor (roadmap 187). The SCROLLER is the outer
    // .ui-menu (it carries maxHeight + overflow-y-auto); `listRef` is just the
    // row wrapper and never overflows itself — passing it made every reveal a
    // no-op, so ArrowDown could walk the highlight below the fold. Let the
    // shared helper find the real scroll parent (it never touches the page).
    if (api.pointerDriven) return;
    revealRowInScroller(listRef.current?.querySelector<HTMLElement>('.ui-item-highlighted'));
  }, [api.highlightedIndex, api.pointerDriven]);
  /* Seed the FIRST row highlighted on open (and when a filter empties the
     highlight), so typing `@` shows a lit default like the old popup. */
  useEffect(() => {
    if (props.items.length > 0 && api.highlightedIndex === -1) {
      api.setHighlighted(0, 'keyboard');
    }
  }, [props.items.length, api.highlightedIndex, api]);
  const d = getDropdownClasses('dark');
  const panelStyle: React.CSSProperties = nextFloating
    ? {
        position: 'absolute',
        left: pos?.left ?? 0,
        top: pos?.top ?? 0,
        visibility: pos ? 'visible' : 'hidden',
        pointerEvents: 'auto',
        width: popupW,
        maxHeight: pos?.maxH ?? popupMaxH,
      }
    : { width: popupW, maxHeight: popupMaxH };
  return (
    <MenuHighlightContext.Provider value={api}>
      <div
        ref={panelRef}
        role="listbox"
        data-token-popup
        className="ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto"
        style={panelStyle}
        onMouseDown={e => e.preventDefault()}
      >
        <div ref={listRef}>
          {props.items.map(f => (
            <AutocompleteRow
              key={f.key}
              item={f}
              d={d}
              command={() => props.command({ field: f.key })}
            />
          ))}
        </div>
      </div>
    </MenuHighlightContext.Provider>
  );
};

const AutocompleteRow: React.FC<{ item: TokenItem; d: ReturnType<typeof getDropdownClasses>; command: () => void }> = ({ item: f, d, command }) => {
  const commandRef = useRef(command);
  commandRef.current = command;
  const { myIndex, highlighted, pointerMove } = useHighlightRow({
    label: () => f.label,
    activate: () => commandRef.current(),
  });
  const rowStyle = useItemSize();
  const { meta, menu } = useCoarseTokens();
  return (
    <div
      role="option"
      aria-selected={highlighted}
      style={rowStyle}
      className={`w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${d.itemDefault} ${highlighted ? 'ui-item-highlighted' : ''}`}
      onPointerMove={pointerMove}
      onClick={command}
    >
      <span className={`${d.icon} shrink-0 flex items-center`}>
        {/* block — the dot is NOT a flex item itself (it's inside the icon
            wrapper), so w-2 h-2 need a display mode to size */}
        <span className="block rounded-full" style={{ width: meta.gap, height: meta.gap, background: f.color.text }} />
      </span>
      <span className="flex-1 truncate">{f.label}</span>
      {f.group && (
        <span style={{ fontSize: menu.group.fs, color: f.color.text }} className="shrink-0 uppercase tracking-wider">{f.group}</span>
      )}
    </div>
  );
};

export interface TokenSuggestionOptions {
  /** Resolve the active floating engine at trigger time. */
  engineMode?: () => FloatingEngineMode;
  /** Explicit popout document from the editor's React tree (isolated roots
   *  do not inherit context); editor DOM `ownerDocument` is the fallback. */
  popoutDocument?: () => Document | null;
  /** The suggestion plugin key (outside-dismiss in the Next path). */
  pluginKey?: PluginKey;
}

/** The suggestion renderer for the Token extension's `@` trigger. */
export function createTokenSuggestion(options: TokenSuggestionOptions = {}): TokenSuggestionRenderer {
  const getEngineMode = options.engineMode ?? (() => 'legacy');
  const getPopoutDocument = options.popoutDocument ?? (() => null);
  const pluginKey = options.pluginKey ?? SuggestionPluginKey;
  let popup: PopupState | null = null;
  const docFor = (props: TokenSuggestionProps): Document | null =>
    getPopoutDocument()
    ?? props.editor?.view?.dom?.ownerDocument
    ?? (typeof document !== 'undefined' ? document : null);

  const render = (props: TokenSuggestionProps) => {
    if (!popup) return;
    popup.props = props;
    popup.revision += 1;
    popup.holder.style.display = props.items.length > 0 ? '' : 'none';
    popup.root.render(
      <TokenPopup
        props={props}
        engineMode={popup.engineMode}
        doc={popup.doc}
        revision={popup.revision}
        onApi={(api) => { if (popup) popup.api = api; }}
      />,
    );
  };

  /* Legacy path: the plugin owns mounting, autoUpdate and outside dismissal;
     it anchors once on creation, so an update re-mounts to follow the caret. */
  const positionLegacy = () => {
    if (!popup || popup.engineMode !== 'legacy') return;
    popup.unmount?.();
    popup.unmount = popup.props!.mount(popup.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x, y, placement, strategy }) => {
        if (!popup || popup.engineMode !== 'legacy') return;
        const rect = popup.props?.clientRect?.();
        const dx = rect && !placement.endsWith('-end') ? rect.width : 0;
        // Use the plugin's strategy (absolute by default — document coords)
        // instead of hard-coding fixed: fixed + absolute coords lands the
        // popup scrollY below the caret (off-screen on a scrolled page).
        popup.holder.style.position = strategy;
        popup.holder.style.left = `${x + dx}px`;
        popup.holder.style.top = `${y}px`;
      },
    });
  };

  return {
    onStart(props) {
      const engineMode = getEngineMode();
      const doc = docFor(props);
      if (!doc) return;
      const holder = doc.createElement('div');
      // Above modals (content z-10000) and kit menus (z-10001) — the editor
      // can live inside a Modal.
      holder.style.zIndex = '10002';
      popup = { holder, root: null as unknown as Root, unmount: null, props, api: null, engineMode, doc, revision: 0, cleanup: null };
      if (engineMode === 'next') {
        /* Stable portal into the explicit document's floating layer. The
           holder stays attached for the popup's whole lifetime — updates only
           re-render its React tree, never detaching rows/scroll. */
        holder.style.position = 'absolute';
        holder.style.left = '0';
        holder.style.top = '0';
        holder.style.width = '0';
        holder.style.height = '0';
        holder.style.pointerEvents = 'none';
        const layer = getFloatingLayer(doc);
        if (!layer) {
          popup = null;
          return;
        }
        layer.appendChild(holder);
        /* The Next path skips the plugin's `props.mount`, so keep its
           dismissOnOutsideClick semantics on the explicit document. */
        const view = props.editor?.view;
        const onOutsidePointerDown = (event: Event) => {
          const target = event.target as Node | null;
          if (!view || !target || typeof target.nodeType !== 'number') return;
          if (holder.contains(target) || view.dom.contains(target)) return;
          exitSuggestion(view, pluginKey);
        };
        doc.addEventListener('pointerdown', onOutsidePointerDown, true);
        popup.cleanup = () => doc.removeEventListener('pointerdown', onOutsidePointerDown, true);
      }
      popup.root = createRoot(holder);
      if (engineMode === 'legacy') positionLegacy();
      render(props);
    },
    onUpdate(props) {
      if (!popup) return;
      render(props);
      /* Legacy re-mounts per update to chase the virtual caret rect. Next
         updates the stable React tree; its virtual anchor + `revision`
         refreshKey reposition through the shared engine without detaching. */
      if (popup.engineMode === 'legacy') positionLegacy();
    },
    onKeyDown({ event }: SuggestionKeyDownProps) {
      if (!popup?.props || !popup.api) return false;
      const { items, command } = popup.props;
      if (items.length === 0) return false;
      const api = popup.api;
      const key = event.key;
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        const idx = api.highlightedIndex;
        const dir = key === 'ArrowDown' ? 1 : -1;
        api.setHighlighted((idx + dir + items.length) % items.length, 'keyboard');
        return true;
      }
      if (key === 'Enter' || key === 'Tab') {
        /* Enter during an IME composition confirms the candidate, not the
           mention — let the IME own the key. (Tab is never a composition
           confirm.) */
        if (key === 'Enter' && isImeConfirm(event)) return false;
        event.preventDefault();
        // The kit's single-highlight model: activate the highlighted
        // DropdownItem (its activate = the row's onClick → command). Fall back
        // to the first row when nothing is highlighted yet (like the old
        // default-to-first behavior).
        const idx = api.highlightedIndex;
        const target = idx >= 0 ? idx : 0;
        const item = api.items[target];
        if (item) item.activate();
        else if (items[target]) command({ field: items[target].key });
        return true;
      }
      return false;
    },
    onExit() {
      if (!popup) return;
      popup.cleanup?.();
      popup.unmount?.();
      popup.root.unmount();
      popup.holder.remove();
      popup = null;
    },
  };
}

/** Legacy/default renderer kept for direct callers. */
export const TokenSuggestion: TokenSuggestionRender = () => createTokenSuggestion();
