"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type RefObject,
} from 'react';
import { useCurrentDocument } from '../popout';
import { observeFloatingViewport } from './observe';
import { measureFloatingSpace, type LocalRect } from './space';

/** Input types that never raise the on-screen keyboard. */
const NON_TEXT_INPUT_TYPES = new Set([
  'checkbox', 'radio', 'range', 'color', 'file', 'image', 'button', 'submit', 'reset', 'hidden',
]);

/** Breathing room kept between a revealed field and the visible viewport edge. */
const REVEAL_MARGIN = 8;

/** Geometry comparison tolerance (sub-pixel probe rounding). */
const EPSILON = 0.01;

const EMPTY_VIEWPORT: LocalRect = { x: 0, y: 0, width: 0, height: 0 };
const EMPTY_STATE: KeyboardViewportState = {
  viewport: EMPTY_VIEWPORT,
  keyboardInset: 0,
  editableActive: false,
};

export interface KeyboardViewportState {
  /** Visible visual viewport in client CSS pixels (`getBoundingClientRect` space). */
  viewport: LocalRect;
  /**
   * Height of the layout viewport hidden behind the on-screen keyboard. 0 when
   * there is no keyboard and while pinch-zoom is active (the reduced visual
   * viewport is zoom, not occlusion).
   */
  keyboardInset: number;
  /** True while focus is on a field that raises the on-screen keyboard. */
  editableActive: boolean;
}

export interface RevealOptions {
  /** Gap kept between the field and the visible viewport edge. Default 8px. */
  margin?: number;
}

export interface UseKeyboardViewportOptions {
  /** Document to measure. Defaults to the current (popout-aware) document. */
  doc?: Document | null;
  /** Optional layer anchor; the keyboard viewport is measured in the owner
   *  document's client space, so no floating layer is created or required. */
  layer?: HTMLElement | null;
  /** Disable measuring and return the empty snapshot. Defaults to true. */
  enabled?: boolean;
}

export interface KeyboardViewport extends KeyboardViewportState {
  /**
   * Scroll the element's own scroller so the element sits inside the measured
   * visible viewport. A no-op when it already fits or when no scroller exists —
   * the document's own scroll position is never touched.
   */
  revealElement(element?: Element | null, options?: RevealOptions): void;
}

export interface UseKeyboardRevealOptions extends UseKeyboardViewportOptions {
  margin?: number;
}

export interface KeyboardReveal {
  /** Reveal a field (defaults to the referenced element). Automatic no-op
   *  inside Glide overlays/editors and managed modals. */
  reveal(element?: Element | null): void;
  /** Reveal the referenced field now — attach to the field's focus event. */
  onFocus(): void;
}

/** True for focused elements that raise the on-screen keyboard. */
export function isEditableElement(element: Element | null | undefined): element is HTMLElement {
  if (!element) return false;
  const field = element as Element & {
    readOnly?: boolean;
    disabled?: boolean;
    type?: string;
    isContentEditable?: boolean;
  };
  if (field.tagName === 'TEXTAREA') return !field.readOnly && !field.disabled;
  if (field.tagName === 'INPUT') {
    return !field.readOnly
      && !field.disabled
      && !NON_TEXT_INPUT_TYPES.has((field.type || 'text').toLowerCase());
  }
  return field.isContentEditable === true;
}

function sameKeyboardViewport(a: KeyboardViewportState, b: KeyboardViewportState): boolean {
  return a.editableActive === b.editableActive
    && Math.abs(a.keyboardInset - b.keyboardInset) < EPSILON
    && Math.abs(a.viewport.x - b.viewport.x) < EPSILON
    && Math.abs(a.viewport.y - b.viewport.y) < EPSILON
    && Math.abs(a.viewport.width - b.viewport.width) < EPSILON
    && Math.abs(a.viewport.height - b.viewport.height) < EPSILON;
}

function documentOf(anchor: HTMLElement | Document): Document | null {
  if ((anchor as Document).nodeType === 9) return anchor as Document;
  return (anchor as HTMLElement).ownerDocument ?? null;
}

/** Measurement host is the document itself — never a floating layer or a
 *  detached probe host; probes are appended synchronously and removed. */
function measurementHost(doc: Document): HTMLElement | null {
  return doc.body ?? doc.documentElement ?? null;
}

/**
 * Measure the visible visual viewport in client CSS pixels plus the keyboard
 * occlusion and editable-focus state. Built on the shared client geometry
 * (`measureFloatingSpace` → `visibleViewportClientRect`) measured against the
 * document host, so WebKit's panned visual viewport and Chromium's layout
 * coordinates both map into the same client space as `getBoundingClientRect`.
 */
export function measureKeyboardViewport(anchor: HTMLElement | Document): KeyboardViewportState {
  const doc = documentOf(anchor);
  const win = doc?.defaultView ?? null;
  if (!doc || !win) return EMPTY_STATE;
  const host = measurementHost(doc);
  const space = host ? measureFloatingSpace(host) : null;
  const viewport: LocalRect = space
    ? {
        x: space.origin.x + space.viewport.x * space.scale.x,
        y: space.origin.y + space.viewport.y * space.scale.y,
        width: space.viewport.width * space.scale.x,
        height: space.viewport.height * space.scale.y,
      }
    : { x: 0, y: 0, width: win.innerWidth, height: win.innerHeight };
  const zoom = win.visualViewport?.scale ?? 1;
  const layoutHeight = win.innerHeight;
  const keyboardInset = zoom > 1.001 || !Number.isFinite(layoutHeight)
    ? 0
    : Math.max(0, layoutHeight - viewport.height);
  return {
    viewport,
    keyboardInset,
    editableActive: isEditableElement(doc.activeElement),
  };
}

function scrollableAncestor(element: Element): Element | null {
  const doc = element.ownerDocument;
  const win = doc.defaultView;
  if (!win) return null;
  let node = element.parentElement;
  while (node && node !== doc.body && node !== doc.documentElement) {
    const overflowY = win.getComputedStyle(node).overflowY;
    if (/(auto|scroll|overlay)/.test(overflowY) && node.scrollHeight > node.clientHeight + 1) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

/**
 * Scroll the element's nearest real scroller just enough to place it inside
 * `viewport` (client CSS px). Pure DOM, no document scrolling.
 *
 * Elements that fit align the overflowing edge. Elements taller than the
 * visible band cannot fit both edges: choose whichever edge needs the smaller
 * adjustment (nearest-edge semantics), so revealing one edge can never make
 * the next call chase the other edge back and forth.
 */
export function revealElementInViewport(
  element: Element | null | undefined,
  viewport: LocalRect,
  margin = REVEAL_MARGIN,
): void {
  if (!element || !element.isConnected) return;
  if (viewport.width <= 0 || viewport.height <= 0) return;
  const rect = element.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return;
  const top = viewport.y + margin;
  const bottom = viewport.y + viewport.height - margin;
  if (bottom <= top) return;
  if (rect.top >= top && rect.bottom <= bottom) return;
  const topDelta = rect.top - top;
  const bottomDelta = rect.bottom - bottom;
  const bandHeight = bottom - top;
  let delta = 0;
  if (rect.height > bandHeight) {
    delta = Math.abs(topDelta) <= Math.abs(bottomDelta) ? topDelta : bottomDelta;
  } else if (bottomDelta > 0) {
    delta = bottomDelta;
  } else if (topDelta < 0) {
    delta = topDelta;
  }
  if (Math.abs(delta) < 1) return;
  const scroller = scrollableAncestor(element);
  if (!scroller) return;
  scroller.scrollBy({ top: delta });
}

export interface KeyboardViewportSource {
  getSnapshot(): KeyboardViewportState;
  subscribe(listener: () => void): () => void;
  /** Re-measure immediately and notify subscribers when the snapshot changed. */
  refresh(): void;
}

/**
 * One shared measurement/observer source per owner document. Every consumer
 * subscribes to the same `observeFloatingViewport` instance; events are
 * rAF-coalesced and the observer's trailing settles re-read after the keyboard
 * animation. The last unsubscribe stops the observer and cancels pending work.
 */
export function createKeyboardViewportSource(layer: HTMLElement | Document): KeyboardViewportSource {
  const doc = documentOf(layer);
  const win = doc?.defaultView ?? null;
  let snapshot = EMPTY_STATE;
  const listeners = new Set<() => void>();
  let stopObserver: (() => void) | null = null;
  let cancelScheduled: (() => void) | null = null;
  let active = false;

  const refresh = () => {
    if (!doc || !win) return;
    const next = measureKeyboardViewport(doc);
    if (sameKeyboardViewport(snapshot, next)) return;
    snapshot = next;
    for (const listener of [...listeners]) listener();
  };

  const schedule = () => {
    if (!win || cancelScheduled) return;
    if (typeof win.requestAnimationFrame === 'function') {
      const id = win.requestAnimationFrame(() => {
        cancelScheduled = null;
        refresh();
      });
      cancelScheduled = () => win.cancelAnimationFrame(id);
    } else {
      const id = win.setTimeout(() => {
        cancelScheduled = null;
        refresh();
      }, 16);
      cancelScheduled = () => win.clearTimeout(id);
    }
  };

  const subscribe = (listener: () => void) => {
    if (!active) {
      active = true;
      if (win && doc) {
        refresh();
        stopObserver = observeFloatingViewport(win, doc, { onChange: schedule });
      }
    }
    listeners.add(listener);
    return () => {
      if (!listeners.delete(listener)) return;
      if (listeners.size > 0 || !active) return;
      active = false;
      stopObserver?.();
      stopObserver = null;
      cancelScheduled?.();
      cancelScheduled = null;
      snapshot = EMPTY_STATE;
    };
  };

  return {
    getSnapshot: () => snapshot,
    subscribe,
    refresh,
  };
}

const sources = new WeakMap<Document, KeyboardViewportSource>();

function sourceForDocument(doc: Document): KeyboardViewportSource {
  let source = sources.get(doc);
  if (!source) {
    source = createKeyboardViewportSource(doc);
    sources.set(doc, source);
  }
  return source;
}

const NOOP_SUBSCRIBE = () => () => {};
const getEmptySnapshot = () => EMPTY_STATE;

/** Glide overlays/editors and managed modal/dialog surfaces own their own
 *  keyboard reveal; generic field wiring must not scroll them on focus or on
 *  every viewport pan. Explicit menu row reveals stay unaffected. */
const MANAGED_REVEAL_SELECTOR = [
  '[data-glide-overlay]',
  '[data-glide-overlay-layer]',
  '[data-glide-sheet]',
  '[data-glide-cell-rect]',
  '[data-glide-dom-cell]',
  '[data-modal-stack]',
  '[role="dialog"]',
  '[aria-modal="true"]',
  'dialog[open]',
].join(', ');

function isManagedRevealTarget(element: Element | null | undefined): boolean {
  if (!element || typeof element.closest !== 'function') return false;
  return element.closest(MANAGED_REVEAL_SELECTOR) !== null;
}

/**
 * Measured on-screen-keyboard viewport for input surfaces. SSR-safe, one
 * shared viewport observer per owner document, rAF-coalesced with the engine's
 * trailing settles. `revealElement` scrolls only the field's own scroller.
 */
export function useKeyboardViewport(options: UseKeyboardViewportOptions = {}): KeyboardViewport {
  const currentDocument = useCurrentDocument();
  const layerOption = options.layer ?? null;
  const doc = options.doc ?? currentDocument ?? layerOption?.ownerDocument ?? null;
  const enabled = options.enabled ?? true;

  const source = useMemo(() => {
    if (!enabled || !doc) return null;
    return sourceForDocument(doc);
  }, [enabled, doc]);

  const subscribe = source ? source.subscribe : NOOP_SUBSCRIBE;
  const getSnapshot = source ? source.getSnapshot : getEmptySnapshot;
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getEmptySnapshot);

  const revealElement = useCallback((element?: Element | null, revealOptions?: RevealOptions) => {
    if (!source) return;
    revealElementInViewport(element, source.getSnapshot().viewport, revealOptions?.margin);
  }, [source]);

  return useMemo(() => ({ ...snapshot, revealElement }), [snapshot, revealElement]);
}

/**
 * Standard editable-field wiring on top of `useKeyboardViewport`: reveals the
 * referenced field on focus and again whenever the measured viewport settles
 * while the field still owns focus. Fields inside Glide overlays/editors or
 * managed modals are left to those owners' reveal handling.
 */
export function useKeyboardReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: UseKeyboardRevealOptions = {},
): KeyboardReveal {
  const { margin, ...viewportOptions } = options;
  const { viewport, revealElement } = useKeyboardViewport(viewportOptions);

  const reveal = useCallback((element?: Element | null) => {
    const target = element ?? ref.current;
    if (!target || isManagedRevealTarget(target)) return;
    revealElement(target, { margin });
  }, [revealElement, ref, margin]);
  const onFocus = useCallback(() => reveal(), [reveal]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const active = element.ownerDocument.activeElement;
    if (active && (active === element || element.contains(active))) reveal(element);
  }, [viewport, reveal, ref]);

  return useMemo(() => ({ reveal, onFocus }), [reveal, onFocus]);
}
