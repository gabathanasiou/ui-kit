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
