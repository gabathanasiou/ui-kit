import { Locator, Page } from '@playwright/test';

/** Waits for overlay/modal morphs (kit `useOverlayMorph` + the Modal FLIP,
 *  ~220ms trigger-anchored scale+fade) to settle before the next interaction.
 *  The morph keeps a CLOSING menu/panel mounted with `data-state="open"` for
 *  its duration, so fast open→close→open sequences momentarily see TWO "open"
 *  overlays (strict-mode locator violations) and a mid-morph panel is at a
 *  transformed position (clicks hit whatever is underneath). Polls every open
 *  overlay's computed transform/opacity until they reach the settled values.
 *  Web-first — no fixed sleep. Mirrors the app's e2e/helpers.ts
 *  `waitForOverlaySettle`. */
export async function waitForOverlaySettle(page: Page, timeout = 2000) {
  await page.waitForFunction(() => {
    const open = document.querySelectorAll(
      '[role="menu"][data-state="open"], [data-modal-stack][data-state="open"], .click-outside-ignore',
    );
    for (const el of open) {
      const cs = getComputedStyle(el);
      const t = cs.transform;
      if (t !== 'none' && t !== '') return false;
      const o = cs.opacity;
      if (o !== '' && o !== '1') return false;
    }
    return true;
  }, undefined, { timeout });
}

/** Samples `selector`'s transform on animation frames for `ms`, starting when
 *  the browser dispatches the click on `trigger` — NOT before Playwright's
 *  locator/actionability/scroll work, which can consume most of the window
 *  under load and make the morph look absent. The real locator click is used. */
export async function sampleTransformsFromClick(
  page: Page,
  trigger: Locator,
  selector: string,
  ms: number,
): Promise<string[]> {
  const key = '__lemonClickSamples';
  await trigger.evaluate((el, { key, selector, ms }) => {
    const w = window as unknown as Record<string, unknown>;
    w[key] = new Promise<string[]>(resolve => {
      el.addEventListener('click', () => {
        const samples: string[] = [];
        const start = performance.now();
        const tick = () => {
          const target = document.querySelector(selector);
          if (target) samples.push(getComputedStyle(target).transform);
          if (performance.now() - start < ms) requestAnimationFrame(tick);
          else resolve(samples);
        };
        requestAnimationFrame(tick);
      }, { capture: true, once: true });
    });
  }, { key, selector, ms });
  try {
    await trigger.click();
    return await page.evaluate(k => (window as unknown as Record<string, Promise<string[]>>)[k], key);
  } finally {
    await page.evaluate(k => { delete (window as unknown as Record<string, unknown>)[k]; }, key);
  }
}

/** Measures browser time from the click event on `trigger` until `selector`
 *  is visible (rendered box, not display:none/visibility:hidden), excluding
 *  Playwright's pre-dispatch actionability work. */
export async function clickToVisibleMs(
  page: Page,
  trigger: Locator,
  selector: string,
): Promise<number> {
  const key = '__lemonClickVisibleMs';
  await trigger.evaluate((el, { key, selector }) => {
    const w = window as unknown as Record<string, unknown>;
    w[key] = new Promise<number>(resolve => {
      el.addEventListener('click', () => {
        const start = performance.now();
        const tick = () => {
          const target = document.querySelector(selector);
          if (target) {
            const cs = getComputedStyle(target);
            const rect = target.getBoundingClientRect();
            if (cs.display !== 'none' && cs.visibility !== 'hidden' && rect.width > 0 && rect.height > 0) {
              resolve(performance.now() - start);
              return;
            }
          }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, { capture: true, once: true });
    });
  }, { key, selector });
  try {
    await trigger.click();
    return await page.evaluate(k => (window as unknown as Record<string, Promise<number>>)[k], key);
  } finally {
    await page.evaluate(k => { delete (window as unknown as Record<string, unknown>)[k]; }, key);
  }
}

/** Select the dropdown floating engine for the current page. The engine mode
 *  is read on render (localStorage unless a FloatingEngineProvider overrides),
 *  so reload the already-loaded route after switching. */
export async function setFloatingEngineMode(page: Page, mode: 'legacy' | 'next') {
  await page.evaluate(({ key, value }) => {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  }, { key: 'ui-kit:floating-engine', value: mode === 'next' ? 'next' : '' });
  await page.reload();
}

/** Synthetic visual-viewport geometry (iPad software keyboard / pinch zoom). */
export interface SyntheticViewport {
  width: number;
  height: number;
  offsetTop?: number;
  offsetLeft?: number;
  scale?: number;
}

/** Shadow the real `visualViewport` geometry with mutable values and the same
 *  resize/scroll events Safari fires when the keyboard opens/pans or the page
 *  zooms. Every listener (floating engine, kit keyboard hooks, Modal) reads
 *  this one object. Re-install after a reload. */
export async function installVisualViewportMock(page: Page) {
  await page.evaluate(() => {
    interface Store {
      width: number;
      height: number;
      offsetTop: number;
      offsetLeft: number;
      scale: number;
    }
    type MockWindow = Window & {
      __vvStore?: Store;
      __setVisualViewport?: (next: Partial<Store>) => void;
    };
    const win = window as MockWindow;
    const vv = window.visualViewport;
    if (!vv) throw new Error('visualViewport is unavailable');
    const store: Store = {
      width: vv.width,
      height: vv.height,
      offsetTop: vv.offsetTop,
      offsetLeft: vv.offsetLeft,
      scale: vv.scale,
    };
    const props = ['height', 'width', 'offsetTop', 'offsetLeft', 'pageTop', 'pageLeft', 'scale'] as const;
    for (const key of props) {
      Object.defineProperty(vv, key, {
        configurable: true,
        get() {
          if (key === 'height') return store.height;
          if (key === 'width') return store.width;
          if (key === 'offsetTop' || key === 'pageTop') return store.offsetTop;
          if (key === 'offsetLeft' || key === 'pageLeft') return store.offsetLeft;
          return store.scale;
        },
      });
    }
    win.__vvStore = store;
    win.__setVisualViewport = (next) => {
      if (next.width !== undefined) store.width = next.width;
      if (next.height !== undefined) store.height = next.height;
      if (next.offsetTop !== undefined) store.offsetTop = next.offsetTop;
      if (next.offsetLeft !== undefined) store.offsetLeft = next.offsetLeft;
      if (next.scale !== undefined) store.scale = next.scale;
      vv.dispatchEvent(new Event('resize'));
      vv.dispatchEvent(new Event('scroll'));
    };
  });
}

export async function setVisualViewport(page: Page, state: SyntheticViewport) {
  await page.evaluate((next: SyntheticViewport) => {
    const win = window as Window & { __setVisualViewport?: (value: SyntheticViewport) => void };
    if (!win.__setVisualViewport) throw new Error('installVisualViewportMock(page) first');
    win.__setVisualViewport(next);
  }, state);
}

/** Emit a multi-frame viewport transition (keyboard open/close + pan/zoom). */
export async function burstVisualViewport(
  page: Page,
  from: SyntheticViewport,
  to: SyntheticViewport,
  steps = 6,
) {
  await page.evaluate(async ({ from: fromState, to: toState, steps: frameCount }) => {
    const win = window as Window & {
      __setVisualViewport?: (value: Partial<SyntheticViewport>) => void;
    };
    const apply = win.__setVisualViewport;
    if (!apply) throw new Error('installVisualViewportMock(page) first');
    for (let i = 1; i <= frameCount; i++) {
      const t = i / frameCount;
      const mix = (a: number | undefined, b: number | undefined, fallback: number) => {
        const av = a ?? b ?? fallback;
        const bv = b ?? a ?? fallback;
        return av + (bv - av) * t;
      };
      apply({
        width: mix(fromState.width, toState.width, 0),
        height: mix(fromState.height, toState.height, 0),
        offsetTop: mix(fromState.offsetTop, toState.offsetTop, 0),
        offsetLeft: mix(fromState.offsetLeft, toState.offsetLeft, 0),
        scale: mix(fromState.scale, toState.scale, 1),
      });
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    }
    apply(toState);
  }, { from, to, steps });
}
