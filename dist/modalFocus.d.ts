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
    lastRestore: {
        el: HTMLElement;
        openSeq: number;
    } | null;
    cleanup: (() => void) | null;
};
/** Cross-realm-safe Element predicate (popout windows have their own
 *  `Element`/`HTMLElement` constructors, so `instanceof Element` fails). */
export declare function isElementNode(node: unknown): node is Element;
/** Cross-realm-safe HTMLElement predicate: use the node's OWN window
 *  constructor (not the main realm's), with a duck-typed fallback. */
export declare function isHtmlElementNode(node: unknown): node is HTMLElement;
/** Focusable AND currently usable (connected, visible, not disabled, not
 *  hidden from assistive tech, not inert). */
export declare function isUsableFocusTarget(el: unknown): el is HTMLElement;
/** Snapshot the tabbable controls after/before `el` in DOM order (nearest
 *  first), so removing the opener together with its overlay still leaves the
 *  next surviving control to focus. */
export declare function snapshotFocusNeighbors(el: HTMLElement): ModalFocusNeighbors;
/** Install the invoker tracker for a document (idempotent). Main installs at
 *  module load; popout documents install as soon as kit hooks see the popout
 *  window (before the user clicks) and clean up on pagehide/beforeunload. */
export declare function ensureModalInvokerTracking(doc: Document | null | undefined): InvokerTracker;
/** Remove listeners + element references for a document (called on
 *  pagehide/beforeunload; exported for popout cleanup + tests). */
export declare function releaseModalInvokerTracking(doc: Document | null | undefined): void;
export declare function isModalInvokerTrackingInstalled(doc: Document | null | undefined): boolean;
/** Capture the opener (or its event-time fallback neighbours) when a modal
 *  opens. If the opener disappears/hides during the activating click, the
 *  tracker's event-time next/prev snapshot still points at the next logical
 *  control. */
export declare function captureModalFocus(doc: Document, contentEl: HTMLElement | null): ModalFocusSession;
/** Restore focus for a closing modal.
 *  - If focus is already on a usable target outside the closing content (the
 *    host's page opener was restored first, or the user moved focus), keep it
 *    unless that target is a fallback from a LATER-opening sibling close (the
 *    outer restore is authoritative and overrides it).
 *  - Otherwise try opener → next → previous → surviving stacked dialog →
 *    main landmark (temporary tabindex removed if focus fails) → first
 *    focusable control. */
export declare function restoreModalFocus(session: ModalFocusSession, closingEl?: HTMLElement | null): 'restored' | 'kept' | 'none';
export {};
