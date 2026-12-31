// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import {
  GLIDE_KEYBOARD_MARGIN_PX,
  glideKeyboardBand,
  glideKeyboardRevealDelta,
  keyboardInsetAboveZoom,
  keyboardOcclusion,
  pageScrollDelta,
} from '../glide/keyboardReveal';
import { scrollPageToReveal } from '../glide/overlayBridge';

function size(el: HTMLElement, props: { scrollHeight?: number; clientHeight?: number }) {
  for (const [key, value] of Object.entries(props)) {
    Object.defineProperty(el, key, { configurable: true, value });
  }
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('glideKeyboardBand', () => {
  it('is the measured visible viewport minus the margin with a 12px default', () => {
    expect(GLIDE_KEYBOARD_MARGIN_PX).toBe(12);
    expect(glideKeyboardBand({ x: 0, y: 0, width: 834, height: 657 })).toEqual({ top: 12, bottom: 645 });
    expect(glideKeyboardBand({ x: 0, y: 40, width: 834, height: 500 }, 8)).toEqual({ top: 48, bottom: 532 });
  });

  it('returns null for a collapsed viewport', () => {
    expect(glideKeyboardBand({ x: 0, y: 0, width: 834, height: 20 })).toBeNull();
    expect(glideKeyboardBand({ x: 0, y: 0, width: 834, height: 0 })).toBeNull();
  });
});

describe('glideKeyboardRevealDelta', () => {
  const band = { top: 12, bottom: 645 };

  it('is 0 when the cell already fits', () => {
    expect(glideKeyboardRevealDelta({ y: 100, height: 34 }, band)).toBe(0);
    expect(glideKeyboardRevealDelta({ y: 611, height: 34 }, band)).toBe(0);
  });

  it('pushes content up when the keyboard covers the cell', () => {
    expect(glideKeyboardRevealDelta({ y: 640, height: 34 }, band)).toBe(29);
    expect(glideKeyboardRevealDelta({ y: 900, height: 34 }, band)).toBe(289);
  });

  it('never moves in reverse when the cell is above the visible band', () => {
    expect(glideKeyboardRevealDelta({ y: -20, height: 34 }, band)).toBe(0);
    expect(glideKeyboardRevealDelta({ y: 100, height: 34 }, band)).toBe(0);
  });
});

describe('keyboardInsetAboveZoom', () => {
  it('detects a normal keyboard shrink (visible shorter than layout)', () => {
    expect(keyboardInsetAboveZoom(1194, 657, 1)).toBe(true);
    expect(keyboardInsetAboveZoom(768, 500, 1)).toBe(true);
  });

  it('never treats the full layout viewport or an offset-only pan as a keyboard', () => {
    expect(keyboardInsetAboveZoom(1194, 1194, 1)).toBe(false);
    expect(keyboardInsetAboveZoom(1194, 1193.5, 1)).toBe(false);
    expect(keyboardInsetAboveZoom(1194, 1194, 2)).toBe(false);
  });

  it('ignores a pure pinch zoom shrink but detects zoom plus a real keyboard shrink', () => {
    // Pinch 2×: visible box is about layout / 2 — not a keyboard.
    expect(keyboardInsetAboveZoom(1194, 597, 2)).toBe(false);
    expect(keyboardInsetAboveZoom(900, 720, 1.25)).toBe(false);
    // Same pinch plus an on-screen keyboard shrinking the visual viewport further.
    expect(keyboardInsetAboveZoom(1194, 420, 2)).toBe(true);
    expect(keyboardInsetAboveZoom(900, 380, 1.25)).toBe(true);
  });
});

describe('keyboardOcclusion', () => {
  it('is the zoom-adjusted height shortfall, zero when fully visible', () => {
    expect(keyboardOcclusion(1194, 1194, 1)).toBe(0);
    expect(keyboardOcclusion(1194, 657, 1)).toBe(537);
    // Pure pinch at 2×: visible = layout / 2 → no occlusion; pan adds nothing.
    expect(keyboardOcclusion(1194, 597, 2)).toBe(0);
    expect(keyboardOcclusion(900, 720, 1.25)).toBe(0);
    // Zoom plus keyboard shrink: only the extra occlusion remains.
    expect(keyboardOcclusion(1194, 420, 2)).toBe(177);
  });
});

describe('pageScrollDelta', () => {
  it('returns the local shortfall in page CSS px, accounting for layer scale', () => {
    expect(pageScrollDelta(32, 1)).toBe(32);
    expect(pageScrollDelta(16, 2)).toBe(32);
    expect(pageScrollDelta(-10, 1)).toBe(0);
    expect(pageScrollDelta(Number.NaN, 1)).toBe(0);
    expect(pageScrollDelta(10, 0)).toBe(10);
  });
});

describe('scrollPageToReveal', () => {
  function makeHost(ancestor: HTMLElement | null) {
    const host = document.createElement('div');
    const scroller = document.createElement('div');
    scroller.className = 'dvn-scroller';
    size(scroller, { scrollHeight: 150, clientHeight: 100 });
    scroller.scrollTop = 10;
    host.appendChild(scroller);
    if (ancestor) ancestor.appendChild(host);
    else document.body.appendChild(host);
    return { host, scroller };
  }

  it('scrolls the nearest page container by the exact delta and never the grid scroller', () => {
    const page = document.createElement('div');
    page.style.overflowY = 'auto';
    size(page, { scrollHeight: 900, clientHeight: 300 });
    page.scrollTop = 100;
    document.body.appendChild(page);
    const { host, scroller } = makeHost(page);

    expect(scrollPageToReveal(host, 80)).toBe(true);
    expect(page.scrollTop).toBe(180);
    expect(scroller.scrollTop).toBe(10);
  });

  it('clamps at the page max and never falls back to scrolling the grid', () => {
    const page = document.createElement('div');
    page.style.overflowY = 'auto';
    size(page, { scrollHeight: 900, clientHeight: 300 });
    page.scrollTop = 580;
    document.body.appendChild(page);
    const { host, scroller } = makeHost(page);

    expect(scrollPageToReveal(host, 400)).toBe(true);
    expect(page.scrollTop).toBe(600);
    expect(scrollPageToReveal(host, 40)).toBe(false);
    expect(page.scrollTop).toBe(600);
    expect(scroller.scrollTop).toBe(10);
  });

  it('uses the document scroller when no ancestor scroll container exists', () => {
    const root = document.createElement('div');
    size(root, { scrollHeight: 900, clientHeight: 300 });
    root.scrollTop = 20;
    const original = Object.getOwnPropertyDescriptor(document, 'scrollingElement');
    Object.defineProperty(document, 'scrollingElement', { configurable: true, value: root });
    const { host, scroller } = makeHost(null);
    try {
      expect(scrollPageToReveal(host, 120)).toBe(true);
      expect(root.scrollTop).toBe(140);
      expect(scroller.scrollTop).toBe(10);
    } finally {
      if (original) Object.defineProperty(document, 'scrollingElement', original);
      else delete (document as unknown as { scrollingElement?: unknown }).scrollingElement;
    }
  });

  it('respects a locked modal boundary: scrolls inside the dialog, never the page behind it', () => {
    const page = document.createElement('div');
    page.style.overflowY = 'auto';
    size(page, { scrollHeight: 1200, clientHeight: 300 });
    page.scrollTop = 40;
    document.body.appendChild(page);
    const root = document.createElement('div');
    size(root, { scrollHeight: 900, clientHeight: 300 });
    root.scrollTop = 20;
    const original = Object.getOwnPropertyDescriptor(document, 'scrollingElement');
    Object.defineProperty(document, 'scrollingElement', { configurable: true, value: root });
    try {
      const dialog = document.createElement('div');
      dialog.setAttribute('role', 'dialog');
      const { host, scroller } = makeHost(dialog);
      page.appendChild(dialog);
      // No scrollable ancestor inside the dialog -> never falls through to the
      // document scroller or outer page scroll container.
      expect(scrollPageToReveal(host, 80)).toBe(false);
      expect(root.scrollTop).toBe(20);
      expect(page.scrollTop).toBe(40);
      expect(scroller.scrollTop).toBe(10);

      const dialogBody = document.createElement('div');
      dialogBody.style.overflowY = 'auto';
      size(dialogBody, { scrollHeight: 800, clientHeight: 200 });
      dialogBody.scrollTop = 30;
      dialog.appendChild(dialogBody);
      dialogBody.appendChild(host);
      expect(scrollPageToReveal(host, 80)).toBe(true);
      expect(dialogBody.scrollTop).toBe(110);
      expect(root.scrollTop).toBe(20);
      expect(page.scrollTop).toBe(40);
    } finally {
      if (original) Object.defineProperty(document, 'scrollingElement', original);
      else delete (document as unknown as { scrollingElement?: unknown }).scrollingElement;
    }
  });

  it('is a no-op for a tiny/NaN delta or unavailable page scroll range', () => {
    const { host, scroller } = makeHost(null);
    expect(scrollPageToReveal(host, 0.2)).toBe(false);
    expect(scrollPageToReveal(host, Number.NaN)).toBe(false);
    expect(scrollPageToReveal(host, 40)).toBe(false);
    expect(scroller.scrollTop).toBe(10);
  });
});
