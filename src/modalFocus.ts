"use client";

/* Modal focus restoration (roadmap 389).
   Radix restores focus on close only to a `Dialog.Trigger`; the kit renders
   `<Root open onOpenChange>` with no Trigger, so Radix's modal Content
   prevents FocusScope's fallback and focus lands on `document.body`.

   This module owns the DOM-side focus logic for Modal:
   - per-document invoker tracking (pointerdown/click/focusin + event-time
     next/prev fallback snapshots), realm-safe for popout windows,
   - opener capture on open (including an opener that disappears/hides during
     the activating click),
   - restore coordination for stacked modals closing together (a later child
     restore must not clobber the page opener a host already restored). */

const STACK_SELECTOR = '[data-modal-stack]';

const INVOKER_SELECTOR = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]';
const FOCUSABLE_SELECTOR = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

/* compareDocumentPosition bitmask constants are stable across realms. */
const DOCUMENT_POSITION_PRECEDING = 2;
const DOCUMENT_POSITION_FOLLOWING = 4;

export interface ModalFocusNeighbors {
  /** Tabbable controls after/before the invoker in DOM order, nearest first. */
  next: HTMLElement[];
  prev: HTMLElement[];
}

export interface ModalFocusSession extends ModalFocusNeighbors {
  doc: Document;
  opener: HTMLElement | null;
  openSeq: number;
}

type TrackedInvoker = ModalFocusNeighbors & {
  el: HTMLElement;
  seq: number;
};

type InvokerTracker = {
  installed: boolean;
  seq: number;
  openSeq: number;
  pointer: TrackedInvoker | null;
  focused: TrackedInvoker | null;
  lastRestore: { el: HTMLElement; openSeq: number } | null;
  cleanup: (() => void) | null;
};

const invokerTrackers = new WeakMap<Document, InvokerTracker>();

/** Cross-realm-safe Element predicate (popout windows have their own
 *  `Element`/`HTMLElement` constructors, so `instanceof Element` fails). */
export function isElementNode(node: unknown): node is Element {
  if (!node || typeof node !== 'object') return false;
  const n = node as Partial<Element> & { nodeType?: unknown; ownerDocument?: Document | null };
  return n.nodeType === 1
    && typeof n.closest === 'function'
    && typeof n.querySelectorAll === 'function'
    && !!n.ownerDocument;
}

/** Cross-realm-safe HTMLElement predicate: use the node's OWN window
 *  constructor (not the main realm's), with a duck-typed fallback. */
export function isHtmlElementNode(node: unknown): node is HTMLElement {
  if (!isElementNode(node)) return false;
  const view = node.ownerDocument.defaultView;
  if (view && typeof view.HTMLElement === 'function') {
    try { return node instanceof view.HTMLElement; } catch { return false; }
  }
  const el = node as Partial<HTMLElement>;
  return typeof el.focus === 'function' && 'style' in el;
}

/** Focusable AND currently usable (connected, visible, not disabled, not
 *  hidden from assistive tech, not inert). */
export function isUsableFocusTarget(el: unknown): el is HTMLElement {
  if (!isHtmlElementNode(el)) return false;
  if (!el.isConnected) return false;
  const doc = el.ownerDocument;
  if (!doc || el === doc.body || el === doc.documentElement) return false;
  try {
    if (el.matches(':disabled')) return false;
    if (el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
  } catch {
    return false;
  }
  const cs = doc.defaultView?.getComputedStyle(el);
  if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
  return el.getClientRects().length > 0;
}

function tryFocus(el: unknown, doc: Document): boolean {
  if (!isUsableFocusTarget(el)) return false;
  try {
    el.focus({ preventScroll: true });
  } catch {
    try { el.focus(); } catch { return false; }
  }
  return doc.activeElement === el;
}

/** Snapshot the tabbable controls after/before `el` in DOM order (nearest
 *  first), so removing the opener together with its overlay still leaves the
 *  next surviving control to focus. */
export function snapshotFocusNeighbors(el: HTMLElement): ModalFocusNeighbors {
  if (!isHtmlElementNode(el) || !el.isConnected) return { next: [], prev: [] };
  const doc = el.ownerDocument;
  const candidates = Array.from(doc.querySelectorAll(FOCUSABLE_SELECTOR))
    .filter((c): c is HTMLElement => isHtmlElementNode(c) && c !== el && !el.contains(c) && isUsableFocusTarget(c));
  const next: HTMLElement[] = [];
  const prev: HTMLElement[] = [];
  for (const c of candidates) {
    const pos = el.compareDocumentPosition(c);
    if (pos & DOCUMENT_POSITION_FOLLOWING) next.push(c);
    else if (pos & DOCUMENT_POSITION_PRECEDING) prev.unshift(c);
  }
  return { next, prev };
}

function invokerOf(target: EventTarget | null): HTMLElement | null {
  let el: Element | null = null;
  if (isElementNode(target)) {
    el = target;
  } else if (target && typeof target === 'object') {
    const parent = (target as { parentElement?: unknown }).parentElement;
    if (isElementNode(parent)) el = parent;
  }
  if (!el) return null;
  const hit = el.closest(INVOKER_SELECTOR);
  if (isHtmlElementNode(hit)) return hit;
  return isHtmlElementNode(el) ? el : null;
}

function getInvokerTracker(doc: Document): InvokerTracker | undefined {
  return invokerTrackers.get(doc);
}

function createTracker(): InvokerTracker {
  return {
    installed: false,
    seq: 0,
    openSeq: 0,
    pointer: null,
    focused: null,
    lastRestore: null,
    cleanup: null,
  };
}

/** Install the invoker tracker for a document (idempotent). Main installs at
 *  module load; popout documents install as soon as kit hooks see the popout
 *  window (before the user clicks) and clean up on pagehide/beforeunload. */
export function ensureModalInvokerTracking(doc: Document | null | undefined): InvokerTracker {
  let tracker = doc ? getInvokerTracker(doc) : undefined;
  if (!tracker) {
    tracker = createTracker();
    if (doc) invokerTrackers.set(doc, tracker);
  }
  if (!doc || typeof doc.addEventListener !== 'function' || tracker.installed) return tracker;
  tracker.installed = true;

  const entryFor = (el: HTMLElement): TrackedInvoker => ({
    el,
    seq: ++tracker!.seq,
    ...snapshotFocusNeighbors(el),
  });
  const recordPointer = (e: Event) => {
    tracker!.lastRestore = null;
    const el = invokerOf(e.target);
    tracker!.pointer = el ? entryFor(el) : null;
  };
  const onFocusIn = (e: Event) => {
    const target = e.target;
    if (isHtmlElementNode(target) && target !== doc.body) {
      tracker!.lastRestore = null;
      tracker!.focused = entryFor(target);
    }
  };
  const onPageHide = () => releaseModalInvokerTracking(doc);

  doc.addEventListener('pointerdown', recordPointer, true);
  doc.addEventListener('click', recordPointer, true);
  doc.addEventListener('focusin', onFocusIn, true);
  const win = doc.defaultView;
  win?.addEventListener('pagehide', onPageHide);
  win?.addEventListener('beforeunload', onPageHide);
  tracker.cleanup = () => {
    doc.removeEventListener('pointerdown', recordPointer, true);
    doc.removeEventListener('click', recordPointer, true);
    doc.removeEventListener('focusin', onFocusIn, true);
    win?.removeEventListener('pagehide', onPageHide);
    win?.removeEventListener('beforeunload', onPageHide);
  };
  return tracker;
}

/** Remove listeners + element references for a document (called on
 *  pagehide/beforeunload; exported for popout cleanup + tests). */
export function releaseModalInvokerTracking(doc: Document | null | undefined): void {
  if (!doc) return;
  const tracker = invokerTrackers.get(doc);
  if (!tracker) return;
  try { tracker.cleanup?.(); } finally {
    tracker.cleanup = null;
    tracker.installed = false;
    tracker.pointer = null;
    tracker.focused = null;
    tracker.lastRestore = null;
    invokerTrackers.delete(doc);
  }
}

export function isModalInvokerTrackingInstalled(doc: Document | null | undefined): boolean {
  return !!doc && !!getInvokerTracker(doc)?.installed;
}

if (typeof document !== 'undefined') ensureModalInvokerTracking(document);

/** Capture the opener (or its event-time fallback neighbours) when a modal
 *  opens. If the opener disappears/hides during the activating click, the
 *  tracker's event-time next/prev snapshot still points at the next logical
 *  control. */
export function captureModalFocus(doc: Document, contentEl: HTMLElement | null): ModalFocusSession {
  const tracker = ensureModalInvokerTracking(doc);
  const insideOwnContent = (node: unknown) =>
    isHtmlElementNode(node) && isHtmlElementNode(contentEl) && contentEl.contains(node);

  const activeRaw = isHtmlElementNode(doc.activeElement) && !insideOwnContent(doc.activeElement)
    ? doc.activeElement
    : null;
  const activeUsable = activeRaw && isUsableFocusTarget(activeRaw) ? activeRaw : null;
  const activeSeq = activeRaw
    ? (tracker.focused?.el === activeRaw ? tracker.focused.seq : tracker.pointer?.el === activeRaw ? tracker.pointer.seq : 0)
    : 0;

  const latest = [tracker.pointer, tracker.focused]
    .filter((v): v is TrackedInvoker => !!v && !insideOwnContent(v.el))
    .sort((a, b) => b.seq - a.seq)[0];

  let opener: HTMLElement | null = null;
  let next: HTMLElement[] = [];
  let prev: HTMLElement[] = [];

  if (latest && latest.seq > activeSeq) {
    /* A touch tap may not focus the trigger (activeElement is still the
       previous control): the newer pointer invoker wins. Keyboard opens have
       a newer focusin/active element, so an old click never overrides them. */
    if (isUsableFocusTarget(latest.el)) {
      opener = latest.el;
      ({ next, prev } = snapshotFocusNeighbors(opener));
    } else {
      /* Opener was removed/hidden while activating: keep the neighbours
         snapshotted at event time, while it still had a DOM position. */
      next = latest.next;
      prev = latest.prev;
    }
  } else if (activeUsable) {
    opener = activeUsable;
    ({ next, prev } = snapshotFocusNeighbors(opener));
  } else if (latest) {
    next = latest.next;
    prev = latest.prev;
  }

  return { doc, opener, next, prev, openSeq: ++tracker.openSeq };
}

/** Restore focus for a closing modal.
 *  - If focus is already on a usable target outside the closing content (the
 *    host's page opener was restored first, or the user moved focus), keep it
 *    unless that target is a fallback from a LATER-opening sibling close (the
 *    outer restore is authoritative and overrides it).
 *  - Otherwise try opener → next → previous → surviving stacked dialog →
 *    main landmark (temporary tabindex removed if focus fails) → first
 *    focusable control. */
export function restoreModalFocus(
  session: ModalFocusSession,
  closingEl?: HTMLElement | null,
): 'restored' | 'kept' | 'none' {
  const doc = session.doc;
  const tracker = ensureModalInvokerTracking(doc);
  const activeRaw = isHtmlElementNode(doc.activeElement) ? doc.activeElement : null;
  const insideClosing = !!activeRaw && isElementNode(closingEl) && closingEl.contains(activeRaw);
  /* A dialog surface itself (FocusScope's fallback when its content unmounted
     — e.g. the surviving host modal in WebKit) is not a restored focus target:
     prefer the captured opener/neighbours over leaving focus on the container. */
  const activeIsDialogSurface = !!activeRaw && isElementNode(activeRaw)
    && activeRaw.matches('[role="dialog"], [data-modal-stack]');
  const activeUsable = activeRaw && !insideClosing && !activeIsDialogSurface && isUsableFocusTarget(activeRaw) ? activeRaw : null;
  if (activeUsable) {
    const last = tracker.lastRestore;
    const fromLaterClose = !!last && last.el === activeUsable && session.openSeq < last.openSeq;
    if (!fromLaterClose) return 'kept';
  }

  const succeed = (el: HTMLElement): 'restored' => {
    /* Set after focus() so the focusin from our own restore (which clears
       lastRestore as a user interaction) does not wipe this record. */
    tracker.lastRestore = { el, openSeq: session.openSeq };
    return 'restored';
  };

  if (tryFocus(session.opener, doc)) return succeed(session.opener!);
  for (const candidate of session.next) {
    if (tryFocus(candidate, doc)) return succeed(candidate);
  }
  for (const candidate of session.prev) {
    if (tryFocus(candidate, doc)) return succeed(candidate);
  }

  const openDialogs = Array.from(doc.querySelectorAll(STACK_SELECTOR))
    .filter((d): d is HTMLElement => isHtmlElementNode(d)
      && d.getAttribute('data-state') === 'open'
      && !!d.ownerDocument
      && d.ownerDocument === doc);
  const survivor = openDialogs[openDialogs.length - 1] ?? null;
  if (survivor) {
    const first = Array.from(survivor.querySelectorAll(FOCUSABLE_SELECTOR)).find(isUsableFocusTarget) ?? null;
    if (tryFocus(first, doc)) return succeed(first!);
    if (isUsableFocusTarget(survivor) && tryFocus(survivor, doc)) return succeed(survivor);
  }

  const main = doc.querySelector('main, [role="main"]');
  if (isHtmlElementNode(main) && isUsableFocusTarget(main)) {
    if (tryFocus(main, doc)) return succeed(main);
    const hadTabindex = main.hasAttribute('tabindex');
    const markedFallback = !hadTabindex;
    if (markedFallback) {
      main.setAttribute('tabindex', '-1');
      main.setAttribute('data-focus-fallback', '');
    }
    let focused = false;
    try {
      main.focus({ preventScroll: true });
      focused = doc.activeElement === main;
    } catch {
      try {
        main.focus();
        focused = doc.activeElement === main;
      } catch { focused = false; }
    }
    if (focused) {
      if (markedFallback) {
        main.addEventListener('blur', () => {
          main.removeAttribute('tabindex');
          main.removeAttribute('data-focus-fallback');
        }, { once: true });
      }
      return succeed(main);
    }
    if (markedFallback) {
      main.removeAttribute('tabindex');
      main.removeAttribute('data-focus-fallback');
    }
  }

  const firstControl = Array.from(doc.querySelectorAll(FOCUSABLE_SELECTOR)).find(isUsableFocusTarget) ?? null;
  if (tryFocus(firstControl, doc)) return succeed(firstControl!);
  return 'none';
}
