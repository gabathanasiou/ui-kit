import { test, expect } from '@playwright/test';
import { setFloatingEngineMode, installVisualViewportMock, setVisualViewport, burstVisualViewport, type SyntheticViewport } from './helpers';

/** True when a computed CSS colour has no meaningful chroma (zinc/none). */
function isNeutral(c: string): boolean {
  const rgb = c.match(/^rgba?\(([^)]+)\)/);
  if (rgb) {
    const p = rgb[1].split(',').slice(0, 3).map(v => parseFloat(v));
    return Math.max(...p) - Math.min(...p) < 10;
  }
  const lch = c.match(/^oklch\(([^)]+)\)/);
  if (lch) return parseFloat(lch[1].trim().split(/\s+/)[1]) < 0.02;
  const lab = c.match(/^oklab\(([^)]+)\)/);
  if (lab) {
    const p = lab[1].replace('/', ' ').trim().split(/\s+/).map(Number);
    return Math.hypot(p[1] ?? 0, p[2] ?? 0) < 0.02;
  }
  const srgb = c.match(/^color\(srgb\s+([^)]+)\)/);
  if (srgb) {
    const p = srgb[1].trim().split(/\s+/).map(Number);
    return Math.max(...p.slice(0, 3)) - Math.min(...p.slice(0, 3)) < 0.02;
  }
  return false;
}

/** Backgrounds that would reveal an accent leaking into the modal body. */
async function modalSurfaceColours(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]')!;
    const body = dialog.querySelector('[data-testid="theme-lab-modal-body"]')!;
    const byText = (t: string) => [...dialog.querySelectorAll('button')].find(b => b.textContent?.trim() === t);
    const grab = (el: Element | null | undefined) => el ? getComputedStyle(el).backgroundColor : null;
    return [
      grab(dialog.querySelector('[data-testid="modal-body"]')),
      grab(body.querySelector('.ui-card')),
      grab(body.querySelector('.ui-card > div:first-child')),
      /* `Add scene` is the deliberate exception (the ONE primary action keeps
         the identity header step); asserted separately below. */
      grab(byText('Save day')),
      grab(body.querySelector('[data-testid="theme-lab-main-seg"] span[aria-hidden]')),
      grab(body.querySelector('.ui-checklist-item-checked')),
      grab([...body.querySelectorAll('button')].find(b => /Remove/.test(b.getAttribute('aria-label') || ''))),
    ].filter((x): x is string => !!x);
  });
}

/* Debugging spec: modals + portals.
   - a DropdownMenu INSIDE a Modal must portal above the modal, and Escape
     must dismiss ONLY the menu (never the enclosing modal)
   - stacked modals close top-first and the lower modal survives */

test('dropdown inside a modal: Escape dismisses only the dropdown', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('menu-modal-open').click();
  const modal = page.getByRole('dialog');
  await expect(modal).toBeVisible();

  await page.getByTestId('inmodal-menu-trigger').click();
  const menu = page.locator('[role="menu"]');
  await expect(menu).toBeVisible();
  // the menu is interactive above the modal
  await page.getByRole('menuitem', { name: 'Hold' }).hover();

  // Escape closes the MENU only — focus returns to its trigger first
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0, { timeout: 5000 });
  await expect(modal).toBeVisible();
  await expect(page.getByTestId('inmodal-menu-trigger')).toBeFocused();

  // Roadmap 318 — a SearchMenu inside the modal: its panel portals OUTSIDE the
  // dialog, so the modal's focus trap must not eat the row click. Selecting a
  // record closes the panel and updates the field; the modal stays.
  const searchTrigger = modal.getByRole('button', { name: /Region/ });
  await searchTrigger.click();
  const panel = page.locator('[role="listbox"]');
  await expect(panel).toBeVisible();
  await page.locator('[data-search-panel] [data-search-item="tz-4"]').click();
  await expect(panel).toHaveCount(0, { timeout: 5000 });
  await expect(modal.getByTestId('inmodal-search-pick')).toHaveText('pick: tz-4');
  await expect(modal.getByRole('button', { name: /City 4/ })).toBeVisible();
  await expect(modal).toBeVisible();

  // Roadmap 388: Escape while the expandable SearchMenu panel is open closes
  // ONLY the panel, keeps the enclosing modal open and returns focus to the
  // visible trigger.
  await searchTrigger.click();
  await expect(panel).toBeVisible();
  await expect(modal.locator('[data-search-input]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0, { timeout: 5000 });
  await expect(modal).toBeVisible();
  await expect(modal.getByRole('button', { name: /City 4/ })).toBeFocused();

  // Escape (panel closed) closes the MODAL — focus returns to the page opener
  await page.keyboard.press('Escape');
  await expect(modal).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByTestId('menu-modal-open')).toBeFocused();
});

test('stacked modals: closing the top one reveals the lower one', async ({ page }) => {
  await page.goto('/');
  const pageOpener = page.getByTestId('stacked-open');
  await pageOpener.click();
  const dialogs = page.locator('[role="dialog"]');
  await expect(dialogs).toHaveCount(1);

  const childOpener = page.getByRole('button', { name: 'Open Modal 2' });
  await childOpener.click();
  await expect(dialogs).toHaveCount(2);
  await expect(page.getByRole('heading', { name: 'Modal 2' })).toBeVisible();
  // the lower modal is aria-hidden (Radix) + CSS-faded — the a11y tree
  // exposes only the TOP dialog
  await expect(page.getByRole('dialog')).toHaveCount(1);

  await page.keyboard.press('Escape');
  await expect(dialogs).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Modal 1' })).toBeVisible();
  await expect(childOpener).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialogs).toHaveCount(0);
  await expect(pageOpener).toBeFocused();
});

test.describe('modal close hand-off (motion)', () => {
test.use({ contextOptions: { reducedMotion: 'no-preference' } });

test('modal close: named hit target restores focus after every dismissal', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('/');
  const opener = page.getByTestId('modal-open');
  const dialog = page.getByRole('dialog');
  const coarse = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  const settled = () => expect.poll(() => dialog.evaluate(el => getComputedStyle(el).transform)).toBe('none');
  const openModal = async () => {
    if (coarse) await opener.tap();
    else await opener.click();
    await expect(dialog).toBeVisible();
    await settled();
  };

  // Keyboard open: named Close target, enlarged beyond the glyph, edges hit.
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  await settled();
  const close = dialog.getByRole('button', { name: 'Close' });
  await expect(close).toBeVisible();
  await expect(close).toHaveAccessibleName('Close');
  const metrics = await close.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const icon = el.querySelector('svg')?.getBoundingClientRect();
    const points = [
      [r.left + 4, r.top + r.height / 2],
      [r.right - 4, r.top + r.height / 2],
      [r.left + r.width / 2, r.top + 4],
      [r.left + r.width / 2, r.bottom - 4],
    ];
    return {
      box: { width: r.width, height: r.height },
      icon: icon ? { width: icon.width, height: icon.height } : null,
      hits: points.map(([x, y]) => document.elementFromPoint(x, y)?.closest('[data-modal-close]') === el),
      offIcon: { x: r.left + 4, y: r.top + r.height / 2 },
    };
  });
  const minHit = await page.evaluate(() => {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ui-menu-touch-target'));
    return Number.isFinite(v) && v > 0 ? v : 24;
  });
  expect(metrics.box.width).toBeGreaterThanOrEqual(minHit - 0.5);
  expect(metrics.box.height).toBeGreaterThanOrEqual(minHit - 0.5);
  expect(metrics.icon).not.toBeNull();
  expect(metrics.icon!.width).toBeLessThan(metrics.box.width - 8);
  expect(metrics.hits.every(Boolean)).toBe(true);

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();

  // Tap/click the enlarged area outside the glyph — it closes and restores.
  await openModal();
  if (coarse) await page.touchscreen.tap(metrics.offIcon.x, metrics.offIcon.y);
  else await page.mouse.click(metrics.offIcon.x, metrics.offIcon.y);
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();

  // Accessible-name activation (the X button).
  await openModal();
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();

  // Backdrop dismissal.
  await openModal();
  await page.mouse.click(5, 5);
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();

  /* Close hand-off (both engines): the standalone close plays a zoom-out
     clone + the same dim (existing closing CSS fade), holds the root scroll
     lock for the clone's lifetime, cleans up, and a rapid reopen during the
     fade leaves exactly one dim; stacked children never hand off a dim. */
  const dimAlpha = (bg: string) => {
    const m = bg.match(/rgba?\(([^)]+)\)/);
    if (!m) return 0;
    const parts = m[1].split(',').map(Number);
    return parts.length === 4 ? parts[3] : 1;
  };
  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    if (mode === 'next') await setFloatingEngineMode(page, 'next');
    await page.getByTestId('fit-modal-open').scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 48));
    const scrollBefore = await page.evaluate(() => window.scrollY);
    expect(scrollBefore).toBeGreaterThan(100);
    await page.getByTestId('fit-modal-open').click();
    const fitDialog = page.getByRole('dialog');
    await expect(fitDialog).toBeVisible();
    await expect.poll(() => fitDialog.evaluate(el => getComputedStyle(el).transform)).toBe('none');
    const liveBody = await fitDialog.getByTestId('modal-body').evaluate(el => {
      el.scrollTop = el.scrollHeight;
      return { top: el.scrollTop, max: el.scrollHeight - el.clientHeight };
    });
    expect(liveBody.max).toBeGreaterThan(0);
    expect(liveBody.top).toBeGreaterThan(0);
    const liveBodyTop = liveBody.top;

    const closeTrace = await page.evaluate(async (delayMs) => {
      const t0 = performance.now();
      const frames: Array<{
        t: number;
        dims: Array<{ closing: boolean; bg: string; pe: string; aria: string | null }>;
        clone: { pe: string; inert: boolean; ids: number; bodyTop: number | null } | null;
        y: number;
        overflow: string;
      }> = [];
      (document.querySelector('[data-modal-close]') as HTMLElement | null)?.click();
      const sample = () => {
        const clone = document.querySelector('.ui-modal[aria-hidden="true"]:not([data-modal-stack])') as HTMLElement | null;
        const body = clone?.querySelector('[data-testid="modal-body"]') as HTMLElement | null;
        frames.push({
          t: Math.round(performance.now() - t0),
          dims: Array.from(document.querySelectorAll('.ui-modal-overlay')).map(el => {
            const cs = getComputedStyle(el);
            return {
              closing: el.classList.contains('ui-modal-overlay-closing'),
              bg: cs.backgroundColor,
              pe: cs.pointerEvents,
              aria: el.getAttribute('aria-hidden'),
            };
          }),
          clone: clone ? {
            pe: getComputedStyle(clone).pointerEvents,
            inert: clone.hasAttribute('inert'),
            ids: clone.querySelectorAll('[id]').length,
            bodyTop: body ? body.scrollTop : null,
          } : null,
          y: window.scrollY,
          overflow: document.documentElement.style.overflow,
        });
      };
      sample();
      while (performance.now() - t0 < delayMs) {
        await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
        sample();
      }
      return frames;
    }, 460);

    const cloneFrames = closeTrace.filter(f => f.clone);
    expect(cloneFrames.length).toBeGreaterThan(1);
    const firstClone = cloneFrames[0].clone!;
    expect(firstClone.pe).toBe('none');
    expect(firstClone.inert).toBe(true);
    expect(firstClone.ids).toBe(0);
    expect(firstClone.bodyTop).not.toBeNull();
    expect(Math.abs(firstClone.bodyTop! - liveBodyTop)).toBeLessThanOrEqual(1);
    expect(cloneFrames.every(f => f.overflow === 'hidden' && f.y === scrollBefore)).toBe(true);
    expect(cloneFrames[cloneFrames.length - 1].t - cloneFrames[0].t).toBeLessThanOrEqual(400);

    const closingDims = closeTrace.flatMap(f => f.dims.filter(d => d.closing));
    expect(closingDims.length).toBeGreaterThan(1);
    expect(closingDims.every(d => d.pe === 'none' && d.aria === 'true')).toBe(true);
    const alphas = closingDims.map(d => dimAlpha(d.bg));
    expect(Math.max(...alphas)).toBeGreaterThan(0.12);
    expect(alphas.some(a => a > 0.005 && a < 0.18)).toBe(true);
    expect(alphas[alphas.length - 1]).toBeLessThan(0.05);

    const endFrame = closeTrace[closeTrace.length - 1];
    expect(endFrame.clone).toBeNull();
    expect(endFrame.dims).toHaveLength(0);
    expect(endFrame.overflow).toBe('');
    expect(endFrame.y).toBe(scrollBefore);
    await expect(page.getByTestId('fit-modal-open')).toBeFocused();

    /* Rapid reopen during the close fade: the reopened dialog takes over the
       dim (no closing copy left) and the page lock/scroll stay intact. */
    await page.getByTestId('fit-modal-open').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect.poll(() => page.getByRole('dialog').evaluate(el => getComputedStyle(el).transform)).toBe('none');
    await page.evaluate(async () => {
      (document.querySelector('[data-modal-close]') as HTMLElement | null)?.click();
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      (document.querySelector('[data-testid="fit-modal-open"]') as HTMLElement | null)?.click();
    });
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect.poll(() => page.locator('.ui-modal-overlay-closing').count()).toBe(0);
    await expect(page.locator('.ui-modal-overlay')).toHaveCount(1);
    await expect(page.locator('.ui-modal-overlay')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.2)');
    await expect.poll(() => page.locator('.ui-modal[aria-hidden="true"]:not([data-modal-stack])').count()).toBe(0);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('hidden');
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollBefore);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0, { timeout: 5000 });
    await expect(page.locator('.ui-modal-overlay')).toHaveCount(0);
    await expect(page.locator('.ui-modal[aria-hidden="true"]:not([data-modal-stack])')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe('');
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollBefore);

    /* Stacked: a child close keeps the survivor's dim (no hand-off copy);
       the host close does hand off the fading dim + clone. */
    await page.goto('/');
    if (mode === 'next') await setFloatingEngineMode(page, 'next');
    await page.getByTestId('stacked-open').click();
    await expect(page.locator('[data-modal-stack]')).toHaveCount(1);
    await page.getByRole('button', { name: 'Open Modal 2' }).click();
    await expect(page.locator('[data-modal-stack]')).toHaveCount(2);
    await expect.poll(() => page.locator('[data-modal-stack]').last().evaluate(el => getComputedStyle(el).transform)).toBe('none');
    await page.keyboard.press('Escape');
    const childClose = await page.evaluate(() => ({
      stacks: document.querySelectorAll('[data-modal-stack]').length,
      closingDims: document.querySelectorAll('.ui-modal-overlay-closing').length,
      clones: document.querySelectorAll('.ui-modal[aria-hidden="true"]:not([data-modal-stack])').length,
      overlays: document.querySelectorAll('.ui-modal-overlay').length,
    }));
    expect(childClose).toEqual({ stacks: 1, closingDims: 0, clones: 0, overlays: 1 });
    await page.keyboard.press('Escape');
    const hostClose = await page.evaluate(() => ({
      stacks: document.querySelectorAll('[data-modal-stack]').length,
      closingDims: document.querySelectorAll('.ui-modal-overlay-closing').length,
      clones: document.querySelectorAll('.ui-modal[aria-hidden="true"]:not([data-modal-stack])').length,
    }));
    expect(hostClose).toEqual({ stacks: 0, closingDims: 1, clones: 1 });
    await expect(page.locator('.ui-modal-overlay')).toHaveCount(0);
    await expect(page.locator('.ui-modal[aria-hidden="true"]:not([data-modal-stack])')).toHaveCount(0);
  }
});
});

test('modal Close stays clear of Reset with a usable target', async ({ page }) => {
  await page.goto('/');
  const opener = page.getByTestId('kb-modal-open');
  await opener.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  const reset = dialog.getByRole('button', { name: 'Reset' });
  const close = dialog.getByRole('button', { name: 'Close' });
  await expect(reset).toBeVisible();
  await expect(close).toHaveAccessibleName('Close');
  const resetBox = (await reset.boundingBox())!;
  const closeBox = (await close.boundingBox())!;
  const minHit = await page.evaluate(() => {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ui-menu-touch-target'));
    return Number.isFinite(v) && v > 0 ? v : 24;
  });
  expect(closeBox.x).toBeGreaterThanOrEqual(resetBox.x + resetBox.width + 4);
  expect(closeBox.width).toBeGreaterThanOrEqual(minHit - 0.5);
  expect(closeBox.height).toBeGreaterThanOrEqual(minHit - 0.5);

  await dialog.getByTestId('kb-input').fill('typing');
  await reset.click();
  await expect(dialog.getByTestId('kb-input')).toHaveValue('');

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test('modal focus falls back to the next logical control when the opener is removed', async ({ page }) => {
  await page.goto('/');
  const opener = page.getByTestId('modal-open');
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  await opener.evaluate(el => el.remove());
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(page.getByTestId('stacked-open')).toBeFocused();
  expect(await page.evaluate(() => document.activeElement === document.body)).toBe(false);
});

test('modal focus falls back when the opener is removed or hidden during activation', async ({ page }) => {
  for (const mode of ['remove', 'hide'] as const) {
    await page.goto('/');
    await page.evaluate((how) => {
      const btn = document.querySelector('[data-testid="modal-open"]') as HTMLElement;
      btn.addEventListener('click', () => {
        if (how === 'remove') btn.remove();
        else btn.style.display = 'none';
      }, { once: true });
    }, mode);
    await page.getByTestId('modal-open').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(page.getByTestId('stacked-open')).toBeFocused();
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(false);
  }
});

test('dropdown inside a modal dismisses with a trigger click and reopens', async ({ page }) => {
  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    if (mode === 'next') await setFloatingEngineMode(page, 'next');
    await page.getByTestId('menu-modal-open').click();
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();

    const t = page.getByTestId('inmodal-menu-trigger');
    const menu = page.locator('[role="menu"]');
    await t.click();
    await expect(menu).toBeVisible();
    // dismiss via the trigger click (the buggy path)
    await t.click();
    await expect(menu).toHaveCount(0, { timeout: 5000 });
    await expect(modal).toBeVisible();
    // reopen
    await t.click();
    await expect(menu).toBeVisible();
    // the in-modal menu is hit-testable above the modal (next mode portals
    // into the shared floating layer) and picking a row closes the menu only
    await page.getByRole('menuitem', { name: 'Hold' }).click();
    await expect(menu).toHaveCount(0, { timeout: 5000 });
    await expect(modal).toBeVisible();
  }
});

/* Theme lab (roadmap 302): the modal shell carries the two axes and the
   accent band is a real tint, not a hardcoded colour. */
test('theme lab: accent chrome tints the modal header, neutral does not', async ({ page }) => {
  await page.goto('/');

  /* A menu opened from the coloured HEADER is fully themed (chrome context). */
  await page.getByTestId('theme-lab-header-menu-trigger').click();
  const headerMenu = page.locator('[role="menu"]');
  await expect(headerMenu).toHaveAttribute('data-theme', 'emerald');
  await page.keyboard.press('Escape');
  await expect(page.locator('[role="menu"]')).toHaveCount(0, { timeout: 5000 });

  await page.getByTestId('theme-lab-open').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toHaveAttribute('data-mode', 'dark');
  await expect(dialog).toHaveAttribute('data-accent', 'emerald');
  await expect(dialog).toHaveAttribute('data-surface', 'accent');
  const accentBg = await page.getByTestId('modal-header').evaluate(el => getComputedStyle(el).backgroundColor);

  /* A menu opened INSIDE the modal stays light/dark — only its accent States
     are themed (surface context). */
  await page.getByTestId('theme-lab-modal-menu-trigger').click();
  const modalMenu = page.locator('[role="menu"]');
  await expect(modalMenu).toHaveAttribute('data-mode', 'dark');
  await expect(modalMenu).toHaveAttribute('data-accent', 'emerald');
  await expect(modalMenu).not.toHaveAttribute('data-theme');
  await page.keyboard.press('Escape');
  await expect(page.locator('[role="menu"]')).toHaveCount(0, { timeout: 5000 });

  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0, { timeout: 5000 });
  /* Always-mounted controlled Modal (open-flip close): focus returns too. */
  await expect(page.getByTestId('theme-lab-open')).toBeFocused();
  await page.getByTestId('theme-chrome-toggle').click();
  await page.getByTestId('theme-lab-open').click();
  await expect(page.getByRole('dialog')).toHaveAttribute('data-surface', 'neutral');
  /* Neutral surface SUPPRESSES the accent even though the lab's accent is
     still emerald: the modal resolves to zinc, so no selection/check/chip
     inside may carry chroma. */
  await expect(page.getByRole('dialog')).toHaveAttribute('data-accent', 'zinc');
  const neutralBg = await page.getByTestId('modal-header').evaluate(el => getComputedStyle(el).backgroundColor);

  expect(accentBg).not.toBe(neutralBg);
  for (const c of await modalSurfaceColours(page)) expect(isNeutral(c), c).toBe(true);

  /* The ONE primary action is the deliberate exception to neutralisation: it
     keeps the project identity's header step (emerald-950 in this lab). */
  const neutralPrimary = await page.getByRole('button', { name: 'Add scene' }).evaluate(el => getComputedStyle(el).backgroundColor);
  expect(neutralPrimary).toBe('rgb(2, 44, 34)');

  /* A manual (Lego) accent inside the neutral modal still colours its subtree. */
  const lego = page.getByTestId('theme-lab-modal-lego');
  await expect(lego.locator('[role="group"]')).toHaveAttribute('data-accent', 'blue');
  const legoPill = await lego.locator('[role="group"] span[aria-hidden]').evaluate(el => getComputedStyle(el).backgroundColor);
  expect(isNeutral(legoPill)).toBe(false);

  /* EXACT CASE: accent = none (zinc). Nothing inside the modal may carry a
     chromatic accent; red danger actions are deliberately excluded. */
  await page.keyboard.press('Escape');
  await page.getByTestId('theme-accent-zinc').click();
  await page.getByTestId('theme-lab-open').click();
  const zincDialog = page.getByRole('dialog');
  await expect(zincDialog).toHaveAttribute('data-accent', 'zinc');
  for (const c of await modalSurfaceColours(page)) expect(isNeutral(c), c).toBe(true);
  /* Identity zinc = the app header's near-black step. */
  const zincPrimary = await page.getByRole('button', { name: 'Add scene' }).evaluate(el => getComputedStyle(el).backgroundColor);
  expect(zincPrimary).toBe('rgb(9, 9, 11)');
});

test('fit modal: clamps to visible frame with scrollable body and reachable footer (RM-452)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 320 });
  await page.goto('/');
  await page.getByTestId('fit-modal-open').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute('data-fit', 'visible-if-needed');
  const box = await dialog.boundingBox();
  expect(box!.height).toBeLessThanOrEqual(320 - 16 + 1);
  const body = page.getByTestId('modal-body');
  expect(await body.evaluate(el => el.scrollHeight)).toBeGreaterThan(await body.evaluate(el => el.clientHeight));
  const save = page.getByRole('button', { name: 'Save', exact: true });
  await expect(save).toBeVisible();
  const saveBox = await save.boundingBox();
  expect(saveBox!.y + saveBox!.height).toBeLessThanOrEqual(320);

  // Whole-card scroll fallback when header + footer alone exceed the cap.
  await page.setViewportSize({ width: 390, height: 96 });
  await expect.poll(async () => (await dialog.boundingBox())!.height).toBeLessThanOrEqual(96 - 16 + 1);
  await save.scrollIntoViewIfNeeded();
  const shortSave = await save.boundingBox();
  expect(shortSave!.y).toBeGreaterThanOrEqual(-1);
  expect(shortSave!.y + shortSave!.height).toBeLessThanOrEqual(96 + 1);
});

test('theme lab: light mode renders a light shell', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('theme-mode-light').click();
  await page.getByTestId('theme-accent-zinc').click();
  await page.getByTestId('theme-chrome-toggle').click();
  await page.getByTestId('theme-lab-open').click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toHaveAttribute('data-mode', 'light');
  await expect(dialog).toHaveAttribute('data-accent', 'zinc');
  await expect(page.getByTestId('modal-body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.getByTestId('modal-header')).toHaveCSS('background-color', 'rgb(250, 250, 250)');

  /* Controlled open-flip action close also returns focus to its invoker. */
  await dialog.getByRole('button', { name: 'Save day' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByTestId('theme-lab-open')).toBeFocused();
});

/* Keyboard-aware menu/picker viewport: a synthetic visual-viewport burst
   (iPad keyboard 900→400 + pan on desktop; coarse iPad height shrink) must
   re-open/clamp/flip a portaled dropdown or picker inside a modal above the
   visible keyboard, keep its list scrollable, reveal the focused/highlighted
   option, and never scroll the page. Both floating engines are exercised. */
test('synthetic keyboard bursts keep modal dropdown and picker panels above the keyboard', async ({ page }) => {
  test.setTimeout(60_000);
  const isIpad = test.info().project.name === 'ipad';
  const vp = page.viewportSize() ?? { width: 1000, height: 900 };
  const full: SyntheticViewport = { width: vp.width, height: vp.height, offsetTop: 0, offsetLeft: 0, scale: 1 };
  const keyboard: SyntheticViewport = isIpad
    ? { width: vp.width, height: 620, offsetTop: 0, offsetLeft: 0, scale: 1 }
    : { width: 1000, height: 400, offsetTop: 150, offsetLeft: 0, scale: 1 };
  const visibleTop = keyboard.offsetTop ?? 0;
  const visibleBottom = visibleTop + keyboard.height;

  const panelAboveKeyboard = async (panel: import('@playwright/test').Locator) => {
    await expect.poll(async () => {
      const box = await panel.boundingBox();
      if (!box) return Number.POSITIVE_INFINITY;
      return box.y < visibleTop - 1 || box.y + box.height > visibleBottom + 1 ? Math.max(visibleTop - box.y, box.y + box.height - visibleBottom) : 0;
    }).toBeLessThanOrEqual(1);
  };

  const litInside = async (row: import('@playwright/test').Locator, scroller: import('@playwright/test').Locator) => {
    await expect.poll(async () => {
      const r = await row.boundingBox();
      const s = await scroller.boundingBox();
      if (!r || !s) return false;
      return r.y >= s.y - 1 && r.y + r.height <= Math.min(s.y + s.height, visibleBottom) + 1;
    }).toBe(true);
  };

  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    await setFloatingEngineMode(page, mode);
    await installVisualViewportMock(page);
    await setVisualViewport(page, full);

    /* 1. Picker opened from an input inside a modal AFTER the keyboard is up. */
    await page.getByTestId('kb-picker-modal-open').scrollIntoViewIfNeeded();
    await page.getByTestId('kb-picker-modal-open').click();
    let dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const pickerScroll = await page.evaluate(() => window.scrollY);
    await burstVisualViewport(page, full, keyboard);
    const input = dialog.getByTestId('inmodal-picker').locator('input');
    if (await page.locator('[data-search-panel]:visible').count() === 0) await input.click();
    const pickerPanel = page.locator('[data-search-panel]:visible');
    await expect(pickerPanel).toBeVisible();
    const pickerScroller = pickerPanel.locator('[data-search-scroller]');
    await panelAboveKeyboard(pickerPanel);
    await expect(input).toBeFocused();
    expect(await pickerPanel.evaluate(el => parseFloat(getComputedStyle(el).maxHeight) || 0)).toBeLessThanOrEqual(240 + 1);
    expect(await pickerScroller.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
    for (let i = 0; i < 15; i++) await page.keyboard.press('ArrowDown');
    const pickerLit = pickerScroller.locator('.ui-item-highlighted');
    await expect(pickerLit).toHaveCount(1);
    await litInside(pickerLit, pickerScroller);
    const inputBox = (await input.boundingBox())!;
    expect(inputBox.y + inputBox.height).toBeLessThanOrEqual(visibleBottom + 1);
    expect(await page.evaluate(() => window.scrollY)).toBe(pickerScroll);
    await page.keyboard.press('Escape');
    await expect(pickerPanel).toHaveCount(0, { timeout: 5000 });
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0, { timeout: 5000 });

    /* 2. Long DropdownMenu inside a modal opened AFTER the keyboard is up. */
    await setVisualViewport(page, full);
    await page.getByTestId('menu-modal-open').scrollIntoViewIfNeeded();
    await page.getByTestId('menu-modal-open').click();
    dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const menuScroll = await page.evaluate(() => window.scrollY);
    await burstVisualViewport(page, full, keyboard);
    await dialog.getByTestId('inmodal-long-trigger').click();
    const menu = page.locator('[role="menu"]:visible');
    await expect(menu).toBeVisible();
    await panelAboveKeyboard(menu);
    expect(await menu.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
    expect(await menu.evaluate(el => parseFloat(getComputedStyle(el).maxHeight) || 0)).toBeLessThanOrEqual(keyboard.height + 1);
    for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowDown');
    const menuLit = menu.locator('.ui-item-highlighted');
    await expect(menuLit).toHaveCount(1);
    await expect(menuLit).toContainText('Item 20');
    await litInside(menuLit, menu);
    expect(await page.evaluate(() => window.scrollY)).toBe(menuScroll);
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0, { timeout: 5000 });
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0, { timeout: 5000 });

    /* 3. Keyboard opens WHILE a long DropdownMenu is open and scrolled down. */
    await setVisualViewport(page, full);
    await page.getByTestId('menu-modal-open').scrollIntoViewIfNeeded();
    await page.getByTestId('menu-modal-open').click();
    dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const scrollWhileOpen = await page.evaluate(() => window.scrollY);
    await dialog.getByTestId('inmodal-long-trigger').click();
    const openMenu = page.locator('[role="menu"]:visible');
    await expect(openMenu).toBeVisible();
    for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowDown');
    await burstVisualViewport(page, full, keyboard);
    await panelAboveKeyboard(openMenu);
    const openLit = openMenu.locator('.ui-item-highlighted');
    await expect(openLit).toContainText('Item 20');
    await litInside(openLit, openMenu);
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollWhileOpen);
    await page.keyboard.press('Escape');
    await expect(openMenu).toHaveCount(0, { timeout: 5000 });
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0, { timeout: 5000 });

    /* 4. Keyboard opens WHILE a picker is open from an input in a modal. */
    await setVisualViewport(page, full);
    await page.getByTestId('kb-picker-modal-open').scrollIntoViewIfNeeded();
    await page.getByTestId('kb-picker-modal-open').click();
    dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const scrollPickerOpen = await page.evaluate(() => window.scrollY);
    const openInput = dialog.getByTestId('inmodal-picker').locator('input');
    if (await page.locator('[data-search-panel]:visible').count() === 0) await openInput.click();
    const openPicker = page.locator('[data-search-panel]:visible');
    await expect(openPicker).toBeVisible();
    const openPickerScroller = openPicker.locator('[data-search-scroller]');
    for (let i = 0; i < 15; i++) await page.keyboard.press('ArrowDown');
    await burstVisualViewport(page, full, keyboard);
    await panelAboveKeyboard(openPicker);
    await expect(openPickerScroller.locator('.ui-item-highlighted')).toHaveCount(1);
    await litInside(openPickerScroller.locator('.ui-item-highlighted'), openPickerScroller);
    const openInputBox = (await openInput.boundingBox())!;
    expect(openInputBox.y + openInputBox.height).toBeLessThanOrEqual(visibleBottom + 1);
    expect(await openInput.evaluate(el => document.activeElement === el)).toBe(true);
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollPickerOpen);
    await page.keyboard.press('Escape');
    await expect(openPicker).toHaveCount(0, { timeout: 5000 });
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0, { timeout: 5000 });

    /* 5. The modal's OWN frame follows the measured visible viewport:
       natural height centres in the visible area, an oversized modal fills
       it (body scrolls), and the root scroller stays locked with the exact
       page scroll restored once the dialog closes. */
    await setVisualViewport(page, full);
    await page.getByTestId('kb-modal-open').scrollIntoViewIfNeeded();
    const modalScroll = await page.evaluate(() => window.scrollY);
    expect(modalScroll).toBeGreaterThan(100);
    await page.getByTestId('kb-modal-open').click();
    dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect.poll(() => dialog.evaluate(el => getComputedStyle(el).transform)).toBe('none');
    const baseBox = (await dialog.boundingBox())!;
    expect(Math.abs(baseBox.x + baseBox.width / 2 - full.width / 2)).toBeLessThanOrEqual(1.5);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('hidden');
    expect(await page.evaluate(() => document.body.style.position)).toBe('');
    await dialog.getByTestId('kb-input').click();
    await burstVisualViewport(page, full, keyboard);
    const expectedFrame = () => {
      const expW = Math.min(baseBox.width, keyboard.width - 16);
      const expH = Math.min(baseBox.height, keyboard.height - 16);
      return { x: (keyboard.width - expW) / 2, y: visibleTop + (keyboard.height - expH) / 2, w: expW, h: expH };
    };
    const modalInVisible = async () => {
      const box = await dialog.boundingBox();
      if (!box) return false;
      const exp = expectedFrame();
      return Math.abs(box.x - exp.x) <= 1.5 && Math.abs(box.y - exp.y) <= 1.5
        && Math.abs(box.width - exp.w) <= 1.5 && Math.abs(box.height - exp.h) <= 1.5;
    };
    await expect.poll(modalInVisible).toBe(true);
    const shrunkBox = (await dialog.boundingBox())!;
    expect(shrunkBox.y).toBeGreaterThanOrEqual(visibleTop + 7);
    expect(shrunkBox.y + shrunkBox.height).toBeLessThanOrEqual(visibleBottom - 7);
    const headerBox = (await dialog.getByTestId('modal-header').boundingBox())!;
    expect(headerBox.y + headerBox.height).toBeLessThanOrEqual(visibleBottom);
    const kbField = await dialog.getByTestId('kb-input').boundingBox();
    expect(kbField).not.toBeNull();
    expect(kbField!.y + kbField!.height).toBeLessThanOrEqual(visibleBottom);
    if (baseBox.height > keyboard.height - 16) {
      expect(await dialog.getByTestId('modal-body').evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
    }
    expect(await page.evaluate(() => window.scrollY)).toBe(modalScroll);
    /* Dismiss the keyboard by tapping the TITLE (native flow) and repeat:
       a title tap is not a drag, so every cycle recenters in the visible
       area and returns to the exact base frame (no drift). */
    for (const nextField of ['kb-textarea', 'kb-input']) {
      await dialog.getByRole('heading', { name: 'Keyboard test' }).click();
      await burstVisualViewport(page, keyboard, full);
      await expect.poll(async () => {
        const box = await dialog.boundingBox();
        return !!box && Math.abs(box.y - baseBox.y) <= 1 && Math.abs(box.height - baseBox.height) <= 1;
      }).toBe(true);
      await dialog.getByTestId(nextField).click();
      await burstVisualViewport(page, full, keyboard);
      await expect.poll(modalInVisible).toBe(true);
    }
    expect(await page.evaluate(() => window.scrollY)).toBe(modalScroll);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0, { timeout: 5000 });
    await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe('');
    expect(await page.evaluate(() => window.scrollY)).toBe(modalScroll);
  }
});
