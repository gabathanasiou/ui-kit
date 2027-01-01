import { test, expect, type Page } from '@playwright/test';

/* Picker-close snapshot regression (RM-534): unmount-driven close clones must
   replay the last painted frame — exact layout box, painted transform/opacity,
   row metrics from ancestor classes, list scroll and the original anchor —
   including interrupted openings and live-close teardowns where `visible` is
   already false. */

test.use({ contextOptions: { reducedMotion: 'no-preference' } });

/** Scale factor from a computed matrix string (test runs in Node). */
function matrixScale(transform: string): number {
  if (!transform || transform === 'none') return 1;
  const m = transform.match(/^matrix\(([^)]+)\)$/);
  if (!m) return 1;
  const n = m[1].split(',').map(Number);
  return Number.isFinite(n[0]) ? n[0] : 1;
}

type Sample = {
  t: number;
  clone: boolean;
  transform: string;
  opacity: string;
  origin: string;
  rect: { l: number; t: number; w: number; h: number };
  left: string;
  top: string;
  width: string;
  height: string;
  shellClass: string;
  opt: { h: number; padTop: string; padBottom: string; lineHeight: string } | null;
  scrollTop: number | null;
};

/** Sample `[data-search-panel], [data-morph-clone]` every frame for `ms`. */
async function trace(page: Page, ms: number): Promise<Sample[]> {
  return page.evaluate(({ ms }) => new Promise<Sample[]>((resolve) => {
    const out: Sample[] = [];
    const t0 = performance.now();
    const tick = () => {
      const els = Array.from(document.querySelectorAll('[data-search-panel], [data-morph-clone]')) as HTMLElement[];
      for (const el of els) {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const opt = el.querySelector('[role="option"]') as HTMLElement | null;
        const optCs = opt ? getComputedStyle(opt) : null;
        const optR = opt ? opt.getBoundingClientRect() : null;
        const scroller = el.querySelector('[data-search-scroller]') as HTMLElement | null;
        const shell = el.hasAttribute('data-morph-clone') ? el.parentElement : null;
        out.push({
          t: Math.round((performance.now() - t0) * 10) / 10,
          clone: el.hasAttribute('data-morph-clone'),
          transform: cs.transform,
          opacity: cs.opacity,
          origin: cs.transformOrigin,
          rect: { l: +r.left.toFixed(2), t: +r.top.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) },
          left: el.style.left,
          top: el.style.top,
          width: el.style.width,
          height: el.style.height,
          shellClass: shell?.getAttribute('class') ?? '',
          opt: opt && optCs && optR ? {
            h: +optR.height.toFixed(2),
            padTop: optCs.paddingTop,
            padBottom: optCs.paddingBottom,
            lineHeight: optCs.lineHeight,
          } : null,
          scrollTop: scroller ? scroller.scrollTop : null,
        });
      }
      if (performance.now() - t0 >= ms) resolve(out);
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { ms });
}

async function nextFrames(page: Page, count = 2) {
  await page.evaluate((n) => new Promise<void>((resolve) => {
    let left = n;
    const tick = () => { if (--left <= 0) resolve(); else requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), count);
}

async function openExpandable(page: Page) {
  await page.goto('/#deep-search');
  const wrap = page.getByTestId('search-menu-expandable');
  await wrap.getByRole('button', { name: /Search/ }).click();
  const panel = page.locator('[data-search-panel]').first();
  await expect(panel).toBeVisible();
  await expect.poll(() => panel.evaluate(el => getComputedStyle(el).transform)).toBe('none');
  await nextFrames(page, 2);
  return { wrap, panel };
}

test('unmount close preserves dimensions, compact row metrics, scroll and anchor', async ({ page }) => {
  await page.goto('/');
  const wrap = page.getByTestId('compact-picker');
  await wrap.scrollIntoViewIfNeeded();
  await wrap.locator('[data-search-trigger]').click();
  const panel = page.locator('[data-search-panel]').first();
  await expect(panel).toBeVisible();
  await expect.poll(() => panel.evaluate(el => getComputedStyle(el).transform)).toBe('none');
  await page.evaluate(() => {
    const sc = document.querySelector('[data-search-panel] [data-search-scroller]') as HTMLElement | null;
    if (sc) sc.scrollTop = Math.min(90, Math.max(0, sc.scrollHeight - sc.clientHeight));
  });
  await nextFrames(page, 2);
  const before = await page.evaluate(() => {
    const el = document.querySelector('[data-search-panel]') as HTMLElement;
    const r = el.getBoundingClientRect();
    const opt = el.querySelector('[role="option"]') as HTMLElement | null;
    const optCs = opt ? getComputedStyle(opt) : null;
    const optR = opt ? opt.getBoundingClientRect() : null;
    const sc = el.querySelector('[data-search-scroller]') as HTMLElement | null;
    return {
      rect: { l: +r.left.toFixed(1), t: +r.top.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
      opt: opt && optCs && optR ? { h: +optR.height.toFixed(1), padTop: optCs.paddingTop, padBottom: optCs.paddingBottom, lineHeight: optCs.lineHeight } : null,
      scrollTop: sc?.scrollTop ?? null,
    };
  });

  // Remove the state class and unmount the section while the panel is open —
  // the clone must still carry the compact row metrics and its original rect.
  const samplesP = trace(page, 420);
  await page.evaluate(() => {
    window.location.hash = 'breakdown';
  });
  const samples = await samplesP;
  const clones = samples.filter(s => s.clone);
  expect(clones.length).toBeGreaterThan(2);
  const first = clones[0];
  expect(first.opt).toEqual(before.opt);
  /* Fine pointer gets compact rows (5px pad, 16px line-height); the iPad
     project's default 0.5 knob yields the canonical coarse row token. */
  const coarse = test.info().project.name === 'ipad';
  if (coarse) {
    const row = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      return { padTop: `${parseFloat(cs.getPropertyValue('--ui-menu-row-py'))}px`, lineHeight: `${parseFloat(cs.getPropertyValue('--ui-menu-row-line-height'))}px` };
    });
    expect(first.opt!.padTop).toBe(row.padTop);
    expect(first.opt!.lineHeight).toBe(row.lineHeight);
  } else {
    expect(first.opt!.padTop).toBe('5px');
    expect(first.opt!.lineHeight).toBe('16px');
  }
  expect(first.scrollTop).toBe(before.scrollTop);
  expect(first.scrollTop).toBeGreaterThan(0);
  expect(first.left).toBe(`${before.rect.l}px`.replace('.0px', 'px'));
  expect(Math.abs(parseFloat(first.left) - before.rect.l)).toBeLessThan(1);
  expect(Math.abs(parseFloat(first.top) - before.rect.t)).toBeLessThan(1);
  expect(Math.abs(parseFloat(first.width) - before.rect.w)).toBeLessThan(1);
  expect(Math.abs(parseFloat(first.height) - before.rect.h)).toBeLessThan(1);
  // Shrink origin is the anchor-facing edge, never the panel centre.
  const originParts = first.origin.split(' ').map(parseFloat);
  const centred = Math.abs(originParts[0] - before.rect.w / 2) < 1.5 && Math.abs(originParts[1] - before.rect.h / 2) < 1.5;
  expect(centred, 'origin is the anchor-facing edge, not the panel centre').toBe(false);
  expect(first.transform).not.toBe('matrix(0.94, 0, 0, 0.94, 0, 0)');
  /* WebKit can skip the narrow 0.99/0.98 text buckets between frames; any
     sampled scale strictly between the settled open state and the 0.94 end
     proves the clone is animating without relaxing the mid-flight check. */
  const mid = clones.find(s => {
    const scale = matrixScale(s.transform);
    return scale > 0.945 && scale < 0.999;
  });
  expect(mid, 'clone animates mid-flight').toBeTruthy();
  expect(mid!.origin).toBe(first.origin);
  const last = clones[clones.length - 1];
  expect(last.transform).toMatch(/^matrix\(0\.94/);
  expect(parseFloat(last.opacity)).toBeLessThan(0.05);
  await expect(page.locator('[data-morph-clone]')).toHaveCount(0, { timeout: 1500 });
});

test('interrupted opening reverses from the last painted size and opacity', async ({ page }) => {
  await page.goto('/#deep-search');
  // Start tracing, open, and navigate away while the open scale/fade is mid-flight.
  const resultP = page.evaluate(() => new Promise<{ samples: Sample[]; live: { transform: string; opacity: string } | null }>((resolve) => {
    const samples: Sample[] = [];
    let live: { transform: string; opacity: string } | null = null;
    const t0 = performance.now();
    let deadline = t0 + 850;
    let triggered = false;
    const record = () => {
      const els = Array.from(document.querySelectorAll('[data-search-panel], [data-morph-clone]')) as HTMLElement[];
      for (const el of els) {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const clone = el.hasAttribute('data-morph-clone');
        if (!clone && !triggered) live = { transform: cs.transform, opacity: cs.opacity };
        samples.push({
          t: Math.round((performance.now() - t0) * 10) / 10,
          clone,
          transform: cs.transform,
          opacity: cs.opacity,
          origin: cs.transformOrigin,
          rect: { l: +r.left.toFixed(2), t: +r.top.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) },
          left: el.style.left, top: el.style.top, width: el.style.width, height: el.style.height,
          shellClass: clone ? el.parentElement?.getAttribute('class') ?? '' : '',
          opt: null, scrollTop: null,
        });
      }
      if (!triggered) {
        const el = document.querySelector('[data-search-panel]') as HTMLElement | null;
        if (el) {
          const cs = getComputedStyle(el);
          const m = cs.transform;
          const a = m && m !== 'none' ? new DOMMatrixReadOnly(m).a : 1;
          const o = parseFloat(cs.opacity);
          if (a > 0.955 && a < 0.995 && o > 0.35) {
            triggered = true;
            live = { transform: m, opacity: cs.opacity };
            window.location.hash = 'breakdown';
            /* WebKit actionability/startup can consume most of the pre-click
               window; keep sampling 600ms after the unmount trigger so the
               clone's close animation is actually observed. */
            deadline = Math.max(deadline, performance.now() + 600);
          }
        }
      }
      const now = performance.now();
      /* Never resolve before the mid-open trigger fired: WebKit click
         actionability can exceed the initial 850ms budget; only a hard
         safety cap applies while waiting. After the trigger, sample 600ms
         so the clone's close animation is observed. */
      if (!triggered) {
        if (now - t0 >= 10_000) resolve({ samples, live });
        else requestAnimationFrame(record);
      } else if (now >= deadline) {
        resolve({ samples, live });
      } else {
        requestAnimationFrame(record);
      }
    };
    requestAnimationFrame(record);
  }));
  // Trigger the opening after the sampler is running.
  await page.getByTestId('search-menu-expandable').getByRole('button', { name: /Search/ }).click();
  const { samples, live } = await resultP;
  const clones = samples.filter(s => s.clone);
  expect(live, 'live panel was painted mid-open before unmount').toBeTruthy();
  expect(clones.length).toBeGreaterThan(2);
  const first = clones[0];
  // The clone starts at the last painted intermediate state — not at the
  // settled scale (none / 1) and not at the open pin (0.94 / 0).
  expect(first.transform).not.toBe('none');
  expect(first.transform).not.toBe('matrix(0.94, 0, 0, 0.94, 0, 0)');
  expect(parseFloat(first.opacity)).toBeGreaterThan(0.05);
  expect(parseFloat(first.opacity)).toBeLessThan(0.95);
  const scale = matrixScale(first.transform);
  const liveScale = matrixScale(live!.transform);
  expect(Math.abs(scale - liveScale)).toBeLessThan(0.03);
  expect(Math.abs(parseFloat(first.opacity) - parseFloat(live!.opacity))).toBeLessThan(0.2);
  // It then reverses toward the closed state around the same origin.
  const last = clones[clones.length - 1];
  expect(last.transform).toMatch(/^matrix\(0\.94/);
  expect(parseFloat(last.opacity)).toBeLessThan(0.05);
  expect(first.origin).toBe(last.origin);
});

test('live-close teardown (visible already false) still replays a clone from the current frame', async ({ page }) => {
  await openExpandable(page);
  const result = await page.evaluate(() => new Promise<{ mid: string; midOpacity: string; samples: Sample[] }>((resolve) => {
    const samples: Sample[] = [];
    const livePanel = () => document.querySelector('[data-search-panel]:not([data-morph-clone])') as HTMLElement | null;
    const active = (document.activeElement || document.body) as HTMLElement;
    active.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    let started = false;
    let mid = '';
    let midOpacity = '';
    const t0 = performance.now();
    const tick = () => {
      const els = Array.from(document.querySelectorAll('[data-search-panel], [data-morph-clone]')) as HTMLElement[];
      const live = livePanel();
      const csLive = live ? getComputedStyle(live) : null;
      const liveTransform = csLive?.transform ?? 'none';
      const scaleOf = (t: string) => {
        if (!t || t === 'none') return 1;
        const m = t.match(/^matrix\(([^)]+)\)$/);
        const n = m ? m[1].split(',').map(Number) : [];
        return Number.isFinite(n[0]) ? n[0] : 1;
      };
      if (!started && live && csLive && scaleOf(liveTransform) < 0.995 && parseFloat(csLive.opacity) < 0.95) {
        mid = liveTransform;
        midOpacity = csLive.opacity;
        started = true;
        // After open=false committed and the live close morph progressed,
        // unmount the host while `visible` is already false.
        window.location.hash = 'breakdown';
      }
      for (const el of els) {
        const cs = getComputedStyle(el);
        samples.push({
          t: Math.round((performance.now() - t0) * 10) / 10,
          clone: el.hasAttribute('data-morph-clone'),
          transform: cs.transform,
          opacity: cs.opacity,
          origin: cs.transformOrigin,
          rect: { l: 0, t: 0, w: 0, h: 0 }, left: el.style.left, top: el.style.top, width: el.style.width, height: el.style.height,
          shellClass: '', opt: null, scrollTop: null,
        });
      }
      if (performance.now() - t0 >= 650) resolve({ mid, midOpacity, samples });
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }));
  const clones = result.samples.filter(s => s.clone);
  expect(clones.length, 'clone plays even when visible flipped false before unmount').toBeGreaterThan(2);
  const first = clones[0];
  expect(first.transform).not.toBe('none');
  expect(first.transform).not.toBe('matrix(0.94, 0, 0, 0.94, 0, 0)');
  expect(parseFloat(first.opacity)).toBeGreaterThan(0.05);
  const last = clones[clones.length - 1];
  expect(last.transform).toMatch(/^matrix\(0\.94/);
  expect(parseFloat(last.opacity)).toBeLessThan(0.05);
  // The clone starts close to the live close-at-unmount state (one frame tolerance).
  if (result.mid && result.mid !== 'none') {
    const startScale = matrixScale(first.transform);
    const midScale = matrixScale(result.mid);
    expect(Math.abs(startScale - midScale)).toBeLessThan(0.08);
  }
  await expect(page.locator('[data-morph-clone]')).toHaveCount(0, { timeout: 1500 });
});

test('context menu point anchor is preserved on the clone', async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 380 });
  await page.goto('/');
  // Put the long-menu target at the very bottom so the menu has to clamp
  // above the press point — the zero-size point anchor then sits below the
  // panel (origin y = 100%), proving the cached point rect reached the clone.
  await page.evaluate(() => {
    const el = document.querySelector('[data-testid="ctx-long-target"]') as HTMLElement | null;
    el?.scrollIntoView({ block: 'end' });
  });
  await nextFrames(page, 2);
  await page.evaluate(() => (document.querySelector('[data-testid="ctx-long-target"]') as HTMLElement).click());
  const item = page.getByRole('menuitem', { name: 'Item 1', exact: true });
  await expect(item).toBeVisible();
  const menu = page.locator('.ui-menu.fixed').filter({ hasText: 'Item 1' });
  await expect.poll(() => menu.evaluate(el => getComputedStyle(el).transform)).toBe('none');
  await nextFrames(page, 2);
  await item.click();
  const clone = page.locator('[data-morph-clone]').first();
  await expect(clone).toBeAttached();
  const origin = await clone.evaluate(el => el.style.transformOrigin);
  expect(origin).toMatch(/^[0-9.]+% 100%$/);
  await expect(page.locator('[data-morph-clone]')).toHaveCount(0, { timeout: 1500 });
});
