import { test, expect } from '@playwright/test';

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

test('modal close: named hit target restores focus after every dismissal', async ({ page }) => {
  await page.goto('/');
  const opener = page.getByTestId('modal-open');
  const dialog = page.getByRole('dialog');
  const coarse = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  const openModal = async () => {
    if (coarse) await opener.tap();
    else await opener.click();
    await expect(dialog).toBeVisible();
  };

  // Keyboard open: named Close target, enlarged beyond the glyph, edges hit.
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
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
  const minHit = coarse ? 40 : 30;
  expect(metrics.box.width).toBeGreaterThanOrEqual(minHit);
  expect(metrics.box.height).toBeGreaterThanOrEqual(minHit);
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
  const coarse = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  expect(closeBox.x).toBeGreaterThanOrEqual(resetBox.x + resetBox.width + 4);
  expect(closeBox.width).toBeGreaterThanOrEqual(coarse ? 40 : 30);
  expect(closeBox.height).toBeGreaterThanOrEqual(coarse ? 40 : 30);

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
  await page.goto('/');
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
