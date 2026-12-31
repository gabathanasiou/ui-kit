// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { lockDocumentScroll } from '../ModalFloating';

let scrollTop = 0;
let scrollLeft = 0;
let scrollTopWrites = 0;
let scrollLeftWrites = 0;

beforeEach(() => {
  scrollTop = 0;
  scrollLeft = 0;
  scrollTopWrites = 0;
  scrollLeftWrites = 0;
  const html = document.documentElement;
  Object.defineProperty(document, 'scrollingElement', { configurable: true, get: () => html });
  Object.defineProperty(html, 'scrollTop', {
    configurable: true,
    get: () => scrollTop,
    set: (value: number) => { scrollTopWrites += 1; scrollTop = Number(value); },
  });
  Object.defineProperty(html, 'scrollLeft', {
    configurable: true,
    get: () => scrollLeft,
    set: (value: number) => { scrollLeftWrites += 1; scrollLeft = Number(value); },
  });
  Object.defineProperty(window, 'scrollX', { configurable: true, get: () => scrollLeft });
  Object.defineProperty(window, 'scrollY', { configurable: true, get: () => scrollTop });
  vi.spyOn(window, 'scrollTo').mockImplementation(((leftOrOptions: unknown, top?: number) => {
    if (leftOrOptions && typeof leftOrOptions === 'object') {
      const options = leftOrOptions as { left?: number; top?: number };
      if (options.left !== undefined) scrollLeft = options.left;
      if (options.top !== undefined) scrollTop = options.top;
    } else {
      scrollLeft = Number(leftOrOptions ?? scrollLeft);
      scrollTop = Number(top ?? scrollTop);
    }
  }) as typeof window.scrollTo);
  html.style.overflow = '';
  html.style.overscrollBehavior = '';
  document.body.removeAttribute('style');
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('modal document scroll lock', () => {
  it('locks only the root scroller and restores the exact fractional offset', async () => {
    const html = document.documentElement;
    html.style.overflow = 'scroll';
    html.style.overscrollBehavior = 'auto';
    scrollLeft = 11.5;
    scrollTop = 396.25;

    const release = lockDocumentScroll(document);
    expect(html.style.overflow).toBe('hidden');
    expect(html.style.overscrollBehavior).toBe('none');
    expect(document.body.style.position).toBe('');
    expect(document.body.style.overflow).toBe('');

    scrollLeft = 0;
    scrollTop = 120;
    release();
    expect(scrollLeft).toBe(11.5);
    expect(scrollTop).toBe(396.25);
    expect(html.style.overflow).toBe('scroll');
    expect(html.style.overscrollBehavior).toBe('auto');
    await Promise.resolve();
    expect(scrollLeft).toBe(11.5);
    expect(scrollTop).toBe(396.25);
  });

  it('keeps the lock until every holder released it; releases are idempotent', () => {
    const html = document.documentElement;
    const first = lockDocumentScroll(document);
    const second = lockDocumentScroll(document);
    first();
    first();
    expect(html.style.overflow).toBe('hidden');
    second();
    expect(html.style.overflow).toBe('');
  });

  it('does not let a stale queued restore overwrite a newer lock', async () => {
    scrollTop = 100;
    const first = lockDocumentScroll(document);
    first();
    scrollTop = 500;
    const second = lockDocumentScroll(document);
    scrollTop = 520;
    await Promise.resolve();
    expect(scrollTop).toBe(520);
    second();
    expect(scrollTop).toBe(500);
  });

  it('holds the exact saved root position on document scroll events without rewriting equal geometry', () => {
    scrollLeft = 11.5;
    scrollTop = 396.25;
    const release = lockDocumentScroll(document);

    scrollLeft = 0;
    scrollTop = 120;
    document.dispatchEvent(new Event('scroll'));
    expect(scrollLeft).toBe(11.5);
    expect(scrollTop).toBe(396.25);

    const writes = scrollTopWrites + scrollLeftWrites;
    const scrollToCalls = vi.mocked(window.scrollTo).mock.calls.length;
    document.dispatchEvent(new Event('scroll'));
    expect(scrollTopWrites + scrollLeftWrites).toBe(writes);
    expect(vi.mocked(window.scrollTo).mock.calls.length).toBe(scrollToCalls);
    release();
  });

  it('ignores child scroller scroll events', () => {
    scrollTop = 200;
    const release = lockDocumentScroll(document);
    const child = document.createElement('div');
    document.body.appendChild(child);

    scrollTop = 260;
    child.dispatchEvent(new Event('scroll'));
    expect(scrollTop).toBe(260);

    child.remove();
    release();
  });

  it('does not fight pinch zoom; resumes holding once scale is back to 1', () => {
    const original = Object.getOwnPropertyDescriptor(window, 'visualViewport');
    let scale = 1.5;
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: { get scale() { return scale; } },
    });
    try {
      scrollTop = 240;
      const release = lockDocumentScroll(document);

      scrollTop = 300;
      document.dispatchEvent(new Event('scroll'));
      expect(scrollTop).toBe(300);

      scale = 1;
      document.dispatchEvent(new Event('scroll'));
      expect(scrollTop).toBe(240);
      release();
    } finally {
      if (original) Object.defineProperty(window, 'visualViewport', original);
      else delete (window as unknown as Record<string, unknown>).visualViewport;
    }
  });
});
