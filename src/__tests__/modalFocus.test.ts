// @vitest-environment jsdom
import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { PopoutWindowContext } from '../popout';
import {
  captureModalFocus,
  ensureModalInvokerTracking,
  isElementNode,
  isHtmlElementNode,
  isModalInvokerTrackingInstalled,
  isUsableFocusTarget,
  releaseModalInvokerTracking,
  restoreModalFocus,
  snapshotFocusNeighbors,
  type ModalFocusSession,
} from '../modalFocus';

/** jsdom has no layout; mark an element as having a rendered box. */
function visible<T extends HTMLElement>(el: T): T {
  el.getClientRects = (() => [{
    x: 0, y: 0, top: 0, left: 0, right: 10, bottom: 10, width: 10, height: 10,
    toJSON() { return {}; },
  }]) as unknown as () => DOMRectList;
  return el;
}

function button(doc: Document, id: string, text = id): HTMLButtonElement {
  const b = doc.createElement('button');
  b.type = 'button';
  b.id = id;
  b.textContent = text;
  visible(b);
  doc.body.appendChild(b);
  return b;
}

function modalContent(doc: Document, id = 'modal'): HTMLDivElement {
  const el = doc.createElement('div');
  el.id = id;
  el.setAttribute('data-modal-stack', '');
  el.setAttribute('data-state', 'open');
  el.tabIndex = -1;
  visible(el);
  doc.body.appendChild(el);
  return el;
}

function pointerClick(doc: Document, target: EventTarget) {
  const EventCtor = doc.defaultView?.Event ?? Event;
  target.dispatchEvent(new EventCtor('pointerdown', { bubbles: true, cancelable: true }));
  target.dispatchEvent(new EventCtor('click', { bubbles: true, cancelable: true }));
}

beforeEach(() => {
  releaseModalInvokerTracking(document);
  document.body.innerHTML = '';
  ensureModalInvokerTracking(document);
});

describe('realm-safe node predicates', () => {
  it('recognizes HTML elements from another document realm', () => {
    const iframe = document.createElement('iframe');
    document.body.appendChild(iframe);
    const idoc = iframe.contentDocument!;
    const view = iframe.contentWindow! as unknown as { HTMLElement: typeof HTMLElement };
    const b = button(idoc, 'popout-button');
    try {
      expect(view.HTMLElement).not.toBe(globalThis.HTMLElement);
      expect(b instanceof globalThis.HTMLElement).toBe(false);
      expect(isElementNode(b)).toBe(true);
      expect(isHtmlElementNode(b)).toBe(true);
      expect(isUsableFocusTarget(b)).toBe(true);
      const svg = idoc.createElementNS('http://www.w3.org/2000/svg', 'svg');
      expect(isHtmlElementNode(svg)).toBe(false);
      expect(isHtmlElementNode(null)).toBe(false);
      expect(isElementNode({ nodeType: 3 })).toBe(false);
    } finally {
      releaseModalInvokerTracking(idoc);
      iframe.remove();
    }
  });

  it('tracks and restores the opener in a popout (cross-realm) document', () => {
    const iframe = document.createElement('iframe');
    document.body.appendChild(iframe);
    const idoc = iframe.contentDocument!;
    const opener = button(idoc, 'popout-opener');
    const next = button(idoc, 'popout-next');
    try {
      ensureModalInvokerTracking(idoc);
      // Touch tap: pointer/click without focusing the button.
      pointerClick(idoc, opener);
      const content = modalContent(idoc);
      const session = captureModalFocus(idoc, content);
      expect(session.opener).toBe(opener);
      expect(session.next).toEqual([next]);

      content.remove();
      expect(restoreModalFocus(session, content)).toBe('restored');
      expect(idoc.activeElement).toBe(opener);
      expect(document.activeElement).not.toBe(opener);
    } finally {
      releaseModalInvokerTracking(idoc);
      iframe.remove();
    }
  });
});

describe('invoker sequence', () => {
  it('prefers a newer touch tap over an older focused control', () => {
    const oldFocused = button(document, 'old-focused');
    const tapped = button(document, 'tapped');
    button(document, 'after');
    oldFocused.focus();
    expect(document.activeElement).toBe(oldFocused);
    pointerClick(document, tapped); // tap does not move focus
    const content = modalContent(document);
    const session = captureModalFocus(document, content);
    expect(session.opener).toBe(tapped);
    expect(session.next).toEqual([document.getElementById('after')]);
  });

  it('prefers a newer keyboard focus over an older click', () => {
    const clicked = button(document, 'clicked');
    const focused = button(document, 'focused');
    button(document, 'after');
    pointerClick(document, clicked);
    focused.focus();
    expect(document.activeElement).toBe(focused);
    const content = modalContent(document);
    const session = captureModalFocus(document, content);
    expect(session.opener).toBe(focused);
  });

  it('snapshots next/previous focusables at interaction time', () => {
    const before = button(document, 'before');
    const middle = button(document, 'middle');
    const after = button(document, 'after');
    expect(snapshotFocusNeighbors(middle)).toEqual({ next: [after], prev: [before] });
    expect(snapshotFocusNeighbors(after)).toEqual({ next: [], prev: [middle, before] });
  });
});

describe('opener disappearing or hidden during activation', () => {
  it.each(['remove', 'hide'] as const)('uses the event-time neighbour fallback when the opener is %s-during-click', (mode) => {
    const before = button(document, 'before');
    const opener = button(document, 'opener');
    const next = button(document, 'next');
    pointerClick(document, opener);
    if (mode === 'remove') opener.remove();
    else opener.style.display = 'none';

    const content = modalContent(document);
    const session = captureModalFocus(document, content);
    expect(session.opener).toBeNull();
    expect(session.next).toEqual([next]);
    expect(session.prev).toEqual([before]);

    content.remove();
    expect(restoreModalFocus(session, content)).toBe('restored');
    expect(document.activeElement).toBe(next);
  });

  it('skips a removed overlay neighbour and lands on the next surviving control', () => {
    const before = button(document, 'before');
    const opener = button(document, 'opener');
    const sibling = button(document, 'sibling');
    const outside = button(document, 'outside');
    pointerClick(document, opener);
    // The whole popover closes with the opener on activation.
    opener.remove();
    sibling.remove();
    expect(before.isConnected).toBe(true);
    expect(outside.isConnected).toBe(true);

    const content = modalContent(document);
    const session = captureModalFocus(document, content);
    expect(session.opener).toBeNull();
    expect(session.next).toEqual([sibling, outside]);

    content.remove();
    expect(restoreModalFocus(session, content)).toBe('restored');
    expect(document.activeElement).toBe(outside);
  });
});

describe('restore fallback order and cleanup', () => {
  const emptySession = (doc: Document, openSeq = 1): ModalFocusSession => ({
    doc, opener: null, next: [], prev: [], openSeq,
  });

  it('tries opener, then next, then previous', () => {
    const prev = button(document, 'prev');
    const next = button(document, 'next');
    const doc = document;
    const session: ModalFocusSession = { doc, opener: null, next: [next], prev: [prev], openSeq: 1 };
    expect(restoreModalFocus(session)).toBe('restored');
    expect(doc.activeElement).toBe(next);

    releaseModalInvokerTracking(doc);
    ensureModalInvokerTracking(doc);
    next.blur();
    expect(doc.activeElement).toBe(doc.body);
    const onlyPrev: ModalFocusSession = { doc, opener: null, next: [], prev: [prev], openSeq: 2 };
    expect(restoreModalFocus(onlyPrev)).toBe('restored');
    expect(doc.activeElement).toBe(prev);
  });

  it('falls back to the surviving stacked dialog before main', () => {
    const main = document.createElement('main');
    visible(main);
    document.body.appendChild(main);
    const survivor = modalContent(document, 'survivor');
    const focusable = button(document, 'survivor-control');
    survivor.appendChild(focusable);
    expect(restoreModalFocus(emptySession(document))).toBe('restored');
    expect(document.activeElement).toBe(focusable);
  });

  it('temporarily makes main focusable and removes tabindex and fallback marker on blur', () => {
    const main = document.createElement('main');
    visible(main);
    document.body.appendChild(main);
    expect(restoreModalFocus(emptySession(document))).toBe('restored');
    expect(document.activeElement).toBe(main);
    expect(main.getAttribute('tabindex')).toBe('-1');
    expect(main.hasAttribute('data-focus-fallback')).toBe(true);
    main.blur();
    expect(main.hasAttribute('tabindex')).toBe(false);
    expect(main.hasAttribute('data-focus-fallback')).toBe(false);
  });

  it('does not leak tabindex or fallback marker when main focus fails or main is unusable', () => {
    const main = document.createElement('main');
    visible(main);
    document.body.appendChild(main);
    main.focus = () => {}; // simulate a focus attempt that cannot move focus
    restoreModalFocus(emptySession(document));
    expect(document.activeElement).not.toBe(main);
    expect(main.hasAttribute('tabindex')).toBe(false);
    expect(main.hasAttribute('data-focus-fallback')).toBe(false);

    // Unusable (hidden) main is skipped entirely.
    const hiddenMain = document.createElement('main');
    hiddenMain.hidden = true;
    visible(hiddenMain);
    document.body.appendChild(hiddenMain);
    restoreModalFocus(emptySession(document, 2));
    expect(hiddenMain.hasAttribute('tabindex')).toBe(false);
    expect(hiddenMain.hasAttribute('data-focus-fallback')).toBe(false);
  });

  it('installs tracking for a popout document when its Provider mounts, and cleans on unload', () => {
    const iframe = document.createElement('iframe');
    document.body.appendChild(iframe);
    const idoc = iframe.contentDocument!;
    const view = iframe.contentWindow! as unknown as Window & typeof globalThis;
    const host = document.createElement('div');
    document.body.appendChild(host);
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    let root: ReturnType<typeof createRoot> | null = null;
    try {
      act(() => {
        root = createRoot(host);
        root.render(React.createElement(
          PopoutWindowContext.Provider,
          { value: view },
          React.createElement('button', { type: 'button' }, 'plain child'),
        ));
      });
      expect(isModalInvokerTrackingInstalled(idoc)).toBe(true);
      view.dispatchEvent(new view.Event('beforeunload'));
      expect(isModalInvokerTrackingInstalled(idoc)).toBe(false);
    } finally {
      act(() => { root?.unmount(); });
      releaseModalInvokerTracking(idoc);
      iframe.remove();
      host.remove();
    }
  });

  it('cleans up listeners and captured invokers on release (popout close)', () => {
    const iframe = document.createElement('iframe');
    document.body.appendChild(iframe);
    const idoc = iframe.contentDocument!;
    const opener = button(idoc, 'leased-opener');
    try {
      ensureModalInvokerTracking(idoc);
      expect(isModalInvokerTrackingInstalled(idoc)).toBe(true);
      pointerClick(idoc, opener);
      releaseModalInvokerTracking(idoc);
      expect(isModalInvokerTrackingInstalled(idoc)).toBe(false);

      // Re-installing gets a clean tracker; the old pointer invoker is gone.
      ensureModalInvokerTracking(idoc);
      const content = modalContent(idoc);
      const session = captureModalFocus(idoc, content);
      expect(session.opener).toBeNull();
    } finally {
      releaseModalInvokerTracking(idoc);
      iframe.remove();
    }
  });
});

describe('whole-stack close coordination', () => {
  function setupStack() {
    releaseModalInvokerTracking(document);
    document.body.innerHTML = '';
    ensureModalInvokerTracking(document);
    const pageOpener = button(document, 'page-opener');
    const main = document.createElement('main');
    visible(main);
    document.body.appendChild(main);
    const hostContent = modalContent(document, 'host');
    const childOpener = button(document, 'child-opener');
    hostContent.appendChild(childOpener);
    const childContent = modalContent(document, 'child');

    pageOpener.focus();
    const hostSession = captureModalFocus(document, hostContent);
    /* Radix's hideOthers marks the page behind the open host aria-hidden; the
       child's event-time neighbours therefore live only inside the host. */
    pageOpener.setAttribute('aria-hidden', 'true');
    main.setAttribute('aria-hidden', 'true');
    childOpener.focus();
    const childSession = captureModalFocus(document, childContent);
    pageOpener.removeAttribute('aria-hidden');
    main.removeAttribute('aria-hidden');
    expect(hostSession.opener).toBe(pageOpener);
    expect(childSession.opener).toBe(childOpener);
    expect(childSession.next).toEqual([]);
    expect(childSession.prev).toEqual([]);
    return { pageOpener, main, hostContent, childContent, hostSession, childSession };
  }

  it('a later child restore does not clobber the page opener the host restored', () => {
    const { pageOpener, hostContent, childContent, hostSession, childSession } = setupStack();
    childContent.remove();
    hostContent.remove();

    // Host timer fires first (outer modal), page opener restored.
    expect(restoreModalFocus(hostSession, hostContent)).toBe('restored');
    expect(document.activeElement).toBe(pageOpener);
    // Child timer fires next; opener/neighbours lived in the detached host.
    expect(restoreModalFocus(childSession, childContent)).toBe('kept');
    expect(document.activeElement).toBe(pageOpener);
  });

  it('prefers the opener over the surviving host dialog surface (WebKit FocusScope fallback)', () => {
    const { hostContent, childContent, childSession } = setupStack();
    childContent.remove();
    /* The surviving host dialog container took focus when its child unmounted;
       that container is not a restored target — the child opener wins. */
    hostContent.focus();
    expect(document.activeElement).toBe(hostContent);
    expect(restoreModalFocus(childSession, childContent)).toBe('restored');
    expect(document.activeElement?.id).toBe('child-opener');
  });

  it('an outer host restore overrides a child fallback if the child timer fires first', () => {
    const { pageOpener, hostContent, childContent, hostSession, childSession } = setupStack();
    childContent.remove();
    hostContent.remove();

    // Child fires first and has no surviving opener — falls back to main.
    expect(restoreModalFocus(childSession, childContent)).toBe('restored');
    expect(document.activeElement?.tagName).toBe('MAIN');
    // Host (earlier openSeq) is authoritative for the whole-stack close.
    expect(restoreModalFocus(hostSession, hostContent)).toBe('restored');
    expect(document.activeElement).toBe(pageOpener);
  });
});
