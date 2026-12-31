// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { captureScrollPositions, restoreScrollPositions } from '../floating/scroll';

interface ScrollState {
  top: number;
  left: number;
  writesTop: number;
  writesLeft: number;
  scrollHeight: number;
  clientHeight: number;
  scrollWidth: number;
  clientWidth: number;
}

function installScroll(
  element: HTMLElement,
  initial: Partial<Pick<ScrollState, 'top' | 'left' | 'scrollHeight' | 'clientHeight' | 'scrollWidth' | 'clientWidth'>> = {},
): ScrollState {
  const state: ScrollState = {
    top: initial.top ?? 0,
    left: initial.left ?? 0,
    writesTop: 0,
    writesLeft: 0,
    scrollHeight: initial.scrollHeight ?? 0,
    clientHeight: initial.clientHeight ?? 0,
    scrollWidth: initial.scrollWidth ?? 0,
    clientWidth: initial.clientWidth ?? 0,
  };
  Object.defineProperty(element, 'scrollTop', {
    configurable: true,
    get: () => state.top,
    set: (value: number) => {
      state.writesTop += 1;
      state.top = Math.max(0, Math.min(value, Math.max(0, state.scrollHeight - state.clientHeight)));
    },
  });
  Object.defineProperty(element, 'scrollLeft', {
    configurable: true,
    get: () => state.left,
    set: (value: number) => {
      state.writesLeft += 1;
      state.left = Math.max(0, Math.min(value, Math.max(0, state.scrollWidth - state.clientWidth)));
    },
  });
  for (const key of ['scrollHeight', 'clientHeight', 'scrollWidth', 'clientWidth'] as const) {
    Object.defineProperty(element, key, {
      configurable: true,
      get: () => state[key],
    });
  }
  return state;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('floating scroll preservation', () => {
  it('captures the panel, marked scrollers and already-scrolled descendants once', () => {
    const panel = document.createElement('div');
    document.body.appendChild(panel);
    const panelScroll = installScroll(panel, { top: 15, left: 2, scrollHeight: 600, clientHeight: 300 });

    const menu = document.createElement('div');
    menu.setAttribute('data-menu-items', '');
    const menuScroll = installScroll(menu, { top: 120, scrollHeight: 800, clientHeight: 300 });
    panel.appendChild(menu);

    const imList = document.createElement('div');
    imList.setAttribute('data-im-list', '');
    const imScroll = installScroll(imList);
    panel.appendChild(imList);

    const search = document.createElement('div');
    search.setAttribute('data-search-scroller', '');
    const searchScroll = installScroll(search);
    panel.appendChild(search);

    const generic = document.createElement('div');
    const genericScroll = installScroll(generic, { top: 35, left: 12, scrollHeight: 200, clientHeight: 80, scrollWidth: 300, clientWidth: 100 });
    panel.appendChild(generic);

    const idle = document.createElement('div');
    installScroll(idle);
    panel.appendChild(idle);

    const captured = captureScrollPositions(panel);
    expect(captured.map(entry => entry.element)).toEqual([panel, menu, imList, search, generic]);
    expect(captured.find(entry => entry.element === panel)).toMatchObject({ top: 15, left: 2 });
    expect(captured.find(entry => entry.element === menu)).toMatchObject({ top: 120, left: 0 });
    expect(captured.find(entry => entry.element === imList)).toMatchObject({ top: 0, left: 0 });
    expect(captured.find(entry => entry.element === search)).toMatchObject({ top: 0, left: 0 });
    expect(captured.find(entry => entry.element === generic)).toMatchObject({ top: 35, left: 12 });

    expect(panelScroll.writesTop).toBe(0);
    expect(menuScroll.writesTop).toBe(0);
    expect(imScroll.writesTop).toBe(0);
    expect(searchScroll.writesTop).toBe(0);
    expect(genericScroll.writesTop).toBe(0);
  });

  it('restores clamped scroll offsets only when changed and clamps to the final scroll range', () => {
    const panel = document.createElement('div');
    document.body.appendChild(panel);
    installScroll(panel, { scrollHeight: 400, clientHeight: 400 });

    const menu = document.createElement('div');
    menu.setAttribute('data-menu-items', '');
    const menuScroll = installScroll(menu, { top: 120, scrollHeight: 800, clientHeight: 300 });
    panel.appendChild(menu);

    const generic = document.createElement('div');
    const genericScroll = installScroll(generic, { top: 40, left: 15, scrollHeight: 200, clientHeight: 80, scrollWidth: 300, clientWidth: 100 });
    panel.appendChild(generic);

    const captured = captureScrollPositions(panel);

    // Simulate the pre-cap expansion clamping both scrollers to the top.
    menuScroll.top = 0;
    menuScroll.writesTop = 0;
    genericScroll.top = 0;
    genericScroll.left = 0;
    genericScroll.writesTop = 0;
    genericScroll.writesLeft = 0;

    // Final max-height leaves 500px of room in the menu (previous 120 fits).
    restoreScrollPositions(captured);
    expect(menuScroll.top).toBe(120);
    expect(menuScroll.writesTop).toBe(1);
    expect(genericScroll.top).toBe(40);
    expect(genericScroll.left).toBe(15);
    expect(genericScroll.writesTop).toBe(1);
    expect(genericScroll.writesLeft).toBe(1);

    // A second restore with unchanged positions performs no writes.
    restoreScrollPositions(captured);
    expect(menuScroll.writesTop).toBe(1);
    expect(genericScroll.writesTop).toBe(1);
    expect(genericScroll.writesLeft).toBe(1);

    // If the final range is smaller, clamp to min(previous, maxScroll).
    const tight = document.createElement('div');
    document.body.appendChild(tight);
    const tightScroll = installScroll(tight, { top: 500, scrollHeight: 900, clientHeight: 300 });
    const tightCaptured = captureScrollPositions(tight);
    tightScroll.top = 0;
    tightScroll.writesTop = 0;
    tightScroll.clientHeight = 700; // maxScroll becomes 200
    restoreScrollPositions(tightCaptured);
    expect(tightScroll.top).toBe(200);
    expect(tightScroll.writesTop).toBe(1);
    restoreScrollPositions(tightCaptured);
    expect(tightScroll.writesTop).toBe(1);
  });

  it('skips detached captured elements', () => {
    const panel = document.createElement('div');
    document.body.appendChild(panel);
    const child = document.createElement('div');
    child.setAttribute('data-menu-items', '');
    const childScroll = installScroll(child, { top: 80, scrollHeight: 400, clientHeight: 100 });
    panel.appendChild(child);

    const captured = captureScrollPositions(panel);
    child.remove();
    childScroll.top = 0;
    childScroll.writesTop = 0;
    restoreScrollPositions(captured);
    expect(childScroll.top).toBe(0);
    expect(childScroll.writesTop).toBe(0);
  });
});
