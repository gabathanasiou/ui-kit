/**
 * Compound token behaviour for the kit RichTextEditor (roadmap 480).
 *
 * A consumer supplies `related(leftKey, rightKey)`; linked adjacent token
 * atoms then behave as one painted reference with keyboard-editable parts:
 * - Left/Right cross a chain in one step; Shift+Left/Right select the chain.
 * - A selected part steps with arrows; Enter activates a linked attribute.
 * - Second tap/click on a selected linked part activates it too.
 * - Backspace/Delete stay on the native history path (peel one part).
 * - Clicking the painted seam resolves to the nearest outer chain edge.
 * - Linked chips get `data-linked-prev` / `data-linked-next` for the shared
 *   pill CSS (no structural `:has()` sibling guesses).
 *
 * Editor commands `activateTokenPart`, `cancelTokenActivation` and
 * `replaceTokenPart` let hosts open/close their picker and commit a new key
 * without DOM custom events or direct NodeView adapters. Activation is
 * reported through `onActivate({ pos, key, parentKey, anchor, rect })`.
 */

import { Extension, type Editor } from '@tiptap/core';
import {
  NodeSelection,
  Plugin,
  PluginKey,
  TextSelection,
  type Selection,
} from '@tiptap/pm/state';
import { Decoration, DecorationSet, type EditorView } from '@tiptap/pm/view';
import type { Node as PMNode } from '@tiptap/pm/model';
import { isImeConfirm } from './ime';
import {
  enterTarget,
  isLinkedBoundary,
  isTokenNode,
  linkedParentOf,
  nearestChainEdge,
  resolveCompoundArrow,
  tokenChainAtBoundary,
  tokenKey,
  tokenLinkFlags,
  tokenSpaceMarkerRanges,
  type CompoundSelection,
  type TokenRelated,
} from './tokenCompoundModel';

export interface TokenPartActivation {
  /** Document position of the activated token atom. */
  pos: number;
  /** Stored key of the activated part. */
  key: string;
  /** Stored key of the linked predecessor that anchors the reference. */
  parentKey: string;
  /** The chip element (click anchor for a host picker), when mounted. */
  anchor: HTMLElement | null;
  /** Anchor rect at activation time (null when unmounted/headless). */
  rect: DOMRect | null;
}

export interface TokenCompoundsOptions {
  /** Consumer relationship predicate; defaults to no links. */
  related: TokenRelated | null;
  /** A linked attribute part requested activation (Enter, second tap, command). */
  onActivate: ((part: TokenPartActivation) => void) | null;
  /** Activation was cancelled (Escape/command) and selection restored. */
  onCancel: (() => void) | null;
  /** RM-481 trial: paint the active boundary's real adjacent space(s) as an
   *  editing-only low underline (never stored/copied/printed). */
  spaceMarkers: boolean | (() => boolean) | null;
}

interface CompoundPluginState {
  activePos: number | null;
  savedSelection: Selection | null;
  savedDoc: PMNode | null;
}

type CompoundMeta =
  | { type: 'activate'; pos: number; selection: Selection; doc: PMNode }
  | { type: 'cancel' }
  | { type: 'clear' };

const COMPOUNDS_KEY = new PluginKey<CompoundPluginState>('tokenCompounds');
const IDLE: CompoundPluginState = { activePos: null, savedSelection: null, savedDoc: null };

function now(): number {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

function chipElement(dom: Node | null | undefined): HTMLElement | null {
  const el = dom as HTMLElement | null;
  if (!el || el.nodeType !== 1) return null;
  if (el.classList?.contains('rt-token')) return el;
  return (el.querySelector?.('.rt-token') as HTMLElement | null) ?? null;
}

function describeSelection(selection: Selection): CompoundSelection | null {
  if (selection instanceof NodeSelection && isTokenNode(selection.node)) {
    return { kind: 'node', pos: selection.from };
  }
  if (selection instanceof TextSelection) {
    return {
      kind: 'text',
      anchor: selection.anchor,
      head: selection.head,
      from: selection.from,
      to: selection.to,
      empty: selection.empty,
    };
  }
  return null;
}

function activationInfo(doc: PMNode, pos: number, related: TokenRelated): { key: string; parentKey: string } | null {
  const node = doc.nodeAt(pos);
  if (!isTokenNode(node)) return null;
  const parentKey = linkedParentOf(doc, pos, related);
  if (parentKey == null) return null;
  return { key: tokenKey(node), parentKey };
}

function syncTokenLinks(view: EditorView, related: TokenRelated): void {
  const flags = tokenLinkFlags(view.state.doc, related);
  for (const [pos, flag] of flags) {
    const chip = chipElement(view.nodeDOM(pos));
    if (!chip) continue;
    if (flag.linkedPrev) chip.dataset.linkedPrev = 'true';
    else delete chip.dataset.linkedPrev;
    if (flag.linkedNext) chip.dataset.linkedNext = 'true';
    else delete chip.dataset.linkedNext;
  }
}

export const TokenCompounds = Extension.create<TokenCompoundsOptions>({
  name: 'tokenCompounds',

  addOptions() {
    return {
      related: null,
      onActivate: null,
      onCancel: null,
      spaceMarkers: null,
    };
  },

  addCommands() {
    const editor = this.editor;
    const options = this.options;
    const related: TokenRelated = (left, right) => options.related?.(left, right) ?? false;
    const notify = (pos: number, key: string, parentKey: string): void => {
      const chip = chipElement(editor.view.nodeDOM(pos));
      options.onActivate?.({
        pos,
        key,
        parentKey,
        anchor: chip,
        rect: chip?.getBoundingClientRect() ?? null,
      });
    };

    return {
      activateTokenPart:
        (pos?: number) =>
        ({ state, tr, dispatch }) => {
          let target: number | null = pos ?? null;
          if (target == null) {
            const desc = describeSelection(state.selection);
            target = desc ? enterTarget(state.doc, desc, related) : null;
          }
          if (target == null) return false;
          const info = activationInfo(state.doc, target, related);
          if (!info) return false;
          if (dispatch) {
            tr.setMeta(COMPOUNDS_KEY, {
              type: 'activate',
              pos: target,
              selection: state.selection,
              doc: state.doc,
            } satisfies CompoundMeta);
            dispatch(tr);
            notify(target, info.key, info.parentKey);
          }
          return true;
        },

      cancelTokenActivation:
        () =>
        ({ state, tr, dispatch }) => {
          const prev = COMPOUNDS_KEY.getState(state);
          if (!prev?.activePos) return false;
          if (dispatch) {
            if (prev.savedDoc === state.doc && prev.savedSelection) {
              tr.setSelection(prev.savedSelection);
            } else {
              const node = state.doc.nodeAt(prev.activePos);
              if (isTokenNode(node) && NodeSelection.isSelectable(node)) {
                tr.setSelection(NodeSelection.create(state.doc, prev.activePos));
              }
            }
            tr.setMeta(COMPOUNDS_KEY, { type: 'cancel' } satisfies CompoundMeta);
            dispatch(tr);
            editor.view.focus();
            options.onCancel?.();
          }
          return true;
        },

      replaceTokenPart:
        (key: string, pos?: number) =>
        ({ state, tr, dispatch }) => {
          const active = COMPOUNDS_KEY.getState(state)?.activePos ?? null;
          let target = pos ?? active;
          if (target == null && state.selection instanceof NodeSelection && isTokenNode(state.selection.node)) {
            target = state.selection.from;
          }
          if (target == null) return false;
          const node = state.doc.nodeAt(target);
          if (!isTokenNode(node)) return false;
          if (String(node.attrs?.field ?? '') !== key) {
            tr.setNodeMarkup(target, undefined, { ...node.attrs, field: key });
            const $pos = tr.doc.resolve(target);
            if (isTokenNode($pos.nodeAfter) && NodeSelection.isSelectable($pos.nodeAfter)) {
              tr.setSelection(NodeSelection.create(tr.doc, target));
            }
          }
          tr.setMeta(COMPOUNDS_KEY, { type: 'clear' } satisfies CompoundMeta);
          if (dispatch) dispatch(tr);
          return true;
        },
    };
  },

  addProseMirrorPlugins() {
    const options = this.options;
    const related: TokenRelated = (left, right) => options.related?.(left, right) ?? false;
    let currentView: EditorView | null = null;
    let lastPointer: { x: number; at: number } | null = null;

    const rememberPointer = (event: Event): void => {
      const e = event as MouseEvent;
      const target = event.target;
      if (!currentView || typeof e.clientX !== 'number') return;
      if (!(target instanceof Node) || !currentView.dom.contains(target)) return;
      lastPointer = { x: e.clientX, at: now() };
    };

    const recentPointerX = (): number | null => {
      if (!lastPointer) return null;
      return now() - lastPointer.at < 1200 ? lastPointer.x : null;
    };

    const rectOfDom = (dom: Node | null): { left: number; right: number } | null => {
      const el = dom as HTMLElement | null;
      if (!el || typeof el.getBoundingClientRect !== 'function') return null;
      return el.getBoundingClientRect();
    };

    const chainEdgeNear = (view: EditorView, chain: { positions: number[]; start: number }, clientX: number | null): number => {
      const first = rectOfDom(view.nodeDOM(chain.positions[0]));
      const last = rectOfDom(view.nodeDOM(chain.positions[chain.positions.length - 1]));
      return nearestChainEdge(chain as Parameters<typeof nearestChainEdge>[0], clientX, first, last);
    };

    const activateFromView = (view: EditorView, pos: number): boolean => {
      const info = activationInfo(view.state.doc, pos, related);
      if (!info) return false;
      view.dispatch(
        view.state.tr.setMeta(COMPOUNDS_KEY, {
          type: 'activate',
          pos,
          selection: view.state.selection,
          doc: view.state.doc,
        } satisfies CompoundMeta),
      );
      const chip = chipElement(view.nodeDOM(pos));
      options.onActivate?.({
        pos,
        key: info.key,
        parentKey: info.parentKey,
        anchor: chip,
        rect: chip?.getBoundingClientRect() ?? null,
      });
      return true;
    };

    return [
      new Plugin<CompoundPluginState>({
        key: COMPOUNDS_KEY,
        state: {
          init: () => IDLE,
          apply(tr, prev) {
            const meta = tr.getMeta(COMPOUNDS_KEY) as CompoundMeta | undefined;
            if (meta?.type === 'activate') {
              return { activePos: meta.pos, savedSelection: meta.selection, savedDoc: meta.doc };
            }
            if (meta?.type === 'cancel' || meta?.type === 'clear') return IDLE;
            if (prev.activePos != null && tr.docChanged) {
              const mapped = tr.mapping.mapResult(prev.activePos, 1);
              if (mapped.deleted) return IDLE;
              return { ...prev, activePos: mapped.pos, savedDoc: null, savedSelection: null };
            }
            return prev;
          },
        },
        props: {
          decorations(state) {
            const enabled = typeof options.spaceMarkers === 'function'
              ? options.spaceMarkers() === true
              : options.spaceMarkers === true;
            if (!enabled) return null;
            const desc = describeSelection(state.selection);
            const ranges = tokenSpaceMarkerRanges(state.doc, desc, enabled);
            if (ranges.length === 0) return null;
            return DecorationSet.create(
              state.doc,
              ranges.map(range => Decoration.inline(range.from, range.to, { class: 'rt-token-space-marker' })),
            );
          },
          handleKeyDown(view, event) {
            if (!view.editable || event.defaultPrevented || isImeConfirm(event)) return false;
            if (event.metaKey || event.ctrlKey || event.altKey) return false;
            if (view.composing) return false;

            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              const desc = describeSelection(view.state.selection);
              if (!desc) return false;
              const result = resolveCompoundArrow(
                view.state.doc,
                desc,
                event.key,
                event.shiftKey,
                related,
              );
              if (!result) return false;
              const tr = view.state.tr;
              if (result.kind === 'node') {
                const node = view.state.doc.nodeAt(result.pos);
                if (!isTokenNode(node) || !NodeSelection.isSelectable(node)) return false;
                tr.setSelection(NodeSelection.create(view.state.doc, result.pos));
              } else {
                tr.setSelection(TextSelection.create(view.state.doc, result.anchor, result.head));
              }
              view.dispatch(tr);
              return true;
            }

            if (event.key === 'Enter' && !event.shiftKey) {
              const desc = describeSelection(view.state.selection);
              if (!desc) return false;
              const target = enterTarget(view.state.doc, desc, related);
              if (target == null) return false;
              return activateFromView(view, target);
            }
            return false;
          },

          handleDOMEvents: {
            pointerdown(view, event) {
              rememberPointer(event);
              return false;
            },
            mousedown(view, event) {
              rememberPointer(event);
              if (!view.editable) return false;
              const e = event as MouseEvent;
              if (e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey) return false;
              const target = e.target instanceof Element ? e.target : null;
              if (!target || !view.dom.contains(target)) return false;
              if (target.closest('.rt-token')) return false;
              const hit = view.posAtCoords({ left: e.clientX, top: e.clientY });
              if (!hit || !isLinkedBoundary(view.state.doc, hit.pos, related)) return false;
              const chain = tokenChainAtBoundary(view.state.doc, hit.pos, related);
              if (!chain) return false;
              e.preventDefault();
              e.stopPropagation();
              const targetPos = chainEdgeNear(view, chain, e.clientX);
              view.focus();
              view.dispatch(
                view.state.tr.setSelection(TextSelection.create(view.state.doc, targetPos, targetPos)),
              );
              return true;
            },
          },
        },
        appendTransaction(transactions, _oldState, newState) {
          if (!currentView || currentView.composing || !currentView.editable) return null;
          if (!transactions.some(tr => tr.selectionSet || tr.docChanged)) return null;
          const sel = newState.selection;
          if (!(sel instanceof TextSelection) || !sel.empty) return null;
          if (!isLinkedBoundary(newState.doc, sel.from, related)) return null;
          const chain = tokenChainAtBoundary(newState.doc, sel.from, related);
          if (!chain) return null;
          const target = chainEdgeNear(currentView, chain, recentPointerX());
          if (target === sel.from) return null;
          return newState.tr.setSelection(TextSelection.create(newState.doc, target, target));
        },
        view(editorView) {
          currentView = editorView;
          let destroyed = false;
          let observer: MutationObserver | null = null;
          const sync = () => {
            if (destroyed || editorView.isDestroyed) return;
            syncTokenLinks(editorView, related);
          };
          if (typeof MutationObserver !== 'undefined') {
            observer = new MutationObserver(sync);
            observer.observe(editorView.dom, { childList: true, subtree: true });
          }
          queueMicrotask(sync);
          return {
            update(view) {
              currentView = view;
              sync();
            },
            destroy() {
              destroyed = true;
              observer?.disconnect();
              observer = null;
              if (currentView === editorView) currentView = null;
            },
          };
        },
      }),
    ];
  },
});

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    tokenCompounds: {
      /** Activate a linked attribute part (explicit pos or current selection). */
      activateTokenPart: (pos?: number) => ReturnType;
      /** Cancel activation and restore the selection/focus saved at activation. */
      cancelTokenActivation: () => ReturnType;
      /** Replace the active/selected/target token's stored key in one undo step. */
      replaceTokenPart: (key: string, pos?: number) => ReturnType;
    };
  }
}

export type { Editor };
