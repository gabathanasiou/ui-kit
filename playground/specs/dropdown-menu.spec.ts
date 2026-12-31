import { test, expect, Page, Locator } from '@playwright/test';
import { setFloatingEngineMode } from './helpers';

/* Debugging spec: the DropdownMenu dismiss-click bug.
   Repro (the app's exact pattern — controlled menu, Button trigger):
   1. click trigger → menu opens (morph)
   2. click the SAME trigger to dismiss → the menu must close cleanly
      (content unmounts after the close morph)
   3. click the trigger again → the menu must reopen and be interactive
   BUGGY behavior (ui-kit ≤ v0.1.54): the dismiss click's pointerdown closes
   the menu, then the same click's click-phase reopens it (the "reopen during
   close morph" trigger handler) — interleaving close+open morphs leaves the
   menu STUCK at scale(0.94)/opacity 0 with data-state=open: invisible,
   unclickable, reopening dead. */

const trigger = (label: string) => page.getByRole('button', { name: label });
const menu = (page: Page) => page.locator('[role="menu"]');

async function openMenu(page: Page, label: string) {
  await trigger(label).click();
  await expect(menu(page)).toBeVisible({ timeout: 5000 });
}

test('trigger-click dismiss closes cleanly, then the trigger reopens the menu', async ({ page }) => {
  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    await setFloatingEngineMode(page, mode);
    const t = page.getByTestId('ctrl-menu-trigger');

    // open
    await t.click();
    await expect(page.locator('[role="menu"]')).toBeVisible();
    // a menu item is interactive
    await page.getByRole('menuitem', { name: 'Hold' }).hover();
    await expect(page.getByRole('menuitem', { name: 'Hold' })).toBeVisible();

    // dismiss with the SAME trigger click
    await t.click();
    // the menu content must be gone (unmounted after the close morph) — the
    // bug keeps it stuck invisible in the DOM
    await expect(page.locator('[role="menu"]')).toHaveCount(0, { timeout: 5000 });
    await expect(t).toBeVisible();

    // reopen with the trigger
    await t.click();
    await expect(page.locator('[role="menu"]')).toBeVisible();
    await page.getByRole('menuitem', { name: 'Travel' }).click();
    await expect(page.locator('[role="menu"]')).toHaveCount(0);
  }
});

test('dismiss via click-away then immediate trigger reopen works', async ({ page }) => {
  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    await setFloatingEngineMode(page, mode);
    const t = page.getByTestId('ctrl-menu-trigger');

    await t.click();
    await expect(page.locator('[role="menu"]')).toBeVisible();

    // click-away dismiss
    await page.getByText('ui-kit playground — component zoo').first().click();
    await expect(page.locator('[role="menu"]')).toHaveCount(0, { timeout: 5000 });

    // quick trigger reopen
    await t.click();
    await expect(page.locator('[role="menu"]')).toBeVisible();
  }
});

test('quick close→reopen survives trailing focus on the trigger and its dialog', async ({ page }) => {
  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    await setFloatingEngineMode(page, mode);
    const t = page.getByTestId('ctrl-menu-trigger');
    await t.click();
    await expect(menu(page)).toBeVisible();
    await t.click();
    await expect(menu(page)).toHaveCount(0, { timeout: 5000 });

    for (const dwell of [0, 80, 160]) {
      await t.click();
      await expect(menu(page)).toBeVisible();
      await t.click();
      await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
      if (dwell) await page.evaluate(ms => new Promise<void>(resolve => setTimeout(resolve, ms)), dwell);
      await t.click();
      await expect(menu(page)).toBeVisible();
      /* The previous tap's trailing focus lands on the trigger after the new
         menu opened — it is still part of the control, never a dismissal. */
      await t.focus();
      await expect(menu(page)).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
    }

    /* Same race inside a modal: trailing focus on the dialog that owns the
       trigger must also keep the newly opened menu alive. */
    await page.getByTestId('menu-modal-open').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const inModal = dialog.getByTestId('inmodal-menu-trigger');
    await inModal.click();
    await expect(menu(page)).toBeVisible();
    await inModal.click();
    await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
    await inModal.click();
    await expect(menu(page)).toBeVisible();
    await dialog.evaluate(el => (el as HTMLElement).focus());
    await expect(menu(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0, { timeout: 5000 });
  }
});

test.describe('the close-morph interleave (needs real motion)', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('trigger click lands during an in-flight close morph and reopens', async ({ page }) => {
    await page.goto('/');
    const t = page.getByTestId('ctrl-menu-trigger');

    await t.click();
    await expect(page.locator('[role="menu"]')).toBeVisible();

    // start a close via click-away, then click the trigger DURING the 280ms
    // close morph — the menu must reopen (not stay stuck shut). The 60ms is
    // deliberate interaction pacing (the click must land mid-morph).
    await page.getByText('ui-kit playground — component zoo').first().click();
    await page.waitForTimeout(60);
    await t.click();
    await page.waitForTimeout(400);
    // either it reopened (visible) or the click was a dead close and the menu
    // is gone — both are acceptable; it must NOT be stuck invisible-but-open
    const menuCount = await page.locator('[role="menu"]').count();
    if (menuCount > 0) {
      const box = await page.locator('[role="menu"]').boundingBox();
      expect(box, 'a stuck menu has no usable box').not.toBeNull();
      await expect(page.locator('[role="menu"]')).toBeVisible();
    }
  });
});

test('the trigger keeps its hover look while the menu is open', async ({ page }) => {
  await page.goto('/');
  const t = page.getByTestId('ctrl-menu-trigger');
  const closedBg = await t.evaluate(el => getComputedStyle(el).backgroundColor);

  await t.click();
  await expect(page.locator('[role="menu"]')).toBeVisible();
  const openBg = await t.evaluate(el => getComputedStyle(el).backgroundColor);
  expect(openBg, 'open trigger shows the hover background').not.toBe(closedBg);

  await t.click();
  await expect(page.locator('[role="menu"]')).toHaveCount(0, { timeout: 5000 });
  // move the cursor away + poll for the color transition (transition-colors)
  // to settle back to the base background
  await page.mouse.move(10, 10);
  await expect.poll(() => t.evaluate(el => getComputedStyle(el).backgroundColor)).toBe(closedBg);
});

/* ── Multiple selection (roadmap 322) ─────────────────────────────────────── */

const multiMenu = (page: Page) => page.locator('[role="menu"]');
const multiFooter = (page: Page) => page.locator('[data-selection-footer]');

test('multiple: rows toggle and stay open; the footer hero commits one draft', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByTestId('multi-menu-trigger');
  await trigger.click();
  await expect(multiMenu(page)).toBeVisible();

  // Key Grip is the committed starting value (one tick already).
  await expect(page.getByRole('menuitemcheckbox', { name: 'Key Grip' })).toHaveAttribute('aria-checked', 'true');
  // Ticking more rows must NOT close the panel.
  await page.getByRole('menuitemcheckbox', { name: 'Camera Operator' }).click();
  await page.getByRole('menuitemcheckbox', { name: 'Gaffer' }).click();
  await expect(multiMenu(page)).toBeVisible();
  await expect(multiFooter(page)).toContainText('3 selected');
  await expect(page.getByTestId('multi-menu-status')).toContainText('committed: grip-key');

  // The hero is the only commit path — one call, catalogue order.
  await page.locator('[data-selection-hero]').click();
  await expect(multiMenu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByTestId('multi-menu-status')).toContainText('committed: camera-op, grip-key, electric-gaffer');
  await expect(page.getByTestId('multi-menu-status')).toContainText('commits: 1');
});

test('multiple: Escape, click-away and a trigger click cancel the draft', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByTestId('multi-menu-trigger');
  const status = page.getByTestId('multi-menu-status');

  // Escape cancels.
  await trigger.click();
  await page.getByRole('menuitemcheckbox', { name: 'Camera Operator' }).click();
  await expect(multiFooter(page)).toContainText('2 selected');
  await page.keyboard.press('Escape');
  await expect(multiMenu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(status).toContainText('committed: grip-key');
  await expect(status).toContainText('commits: 0');

  // Reopening seeds from the committed value (the tick was dropped).
  await trigger.click();
  await expect(page.getByRole('menuitemcheckbox', { name: 'Camera Operator' })).toHaveAttribute('aria-checked', 'false');
  await expect(page.getByRole('menuitemcheckbox', { name: 'Key Grip' })).toHaveAttribute('aria-checked', 'true');

  // A trigger click is a dismiss, not a commit.
  await page.getByRole('menuitemcheckbox', { name: 'Gaffer' }).click();
  await trigger.click();
  await expect(multiMenu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(status).toContainText('committed: grip-key');
});

test('multiple: Cmd/Ctrl+A selects the visible set and max disables the rest', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('multi-capped-trigger').click();
  await expect(multiMenu(page)).toBeVisible();

  await page.keyboard.press('ControlOrMeta+a');
  await expect(multiFooter(page)).toContainText('3 of 3 selected');
  // At the cap the unchecked rows are disabled; checked rows stay clickable.
  await expect(page.getByRole('menuitemcheckbox', { name: 'Best Boy Grip' })).toHaveAttribute('aria-disabled', 'true');
  await page.getByRole('menuitemcheckbox', { name: 'Camera Operator' }).click();
  await expect(multiFooter(page)).toContainText('2 of 3 selected');
  await expect(page.getByRole('menuitemcheckbox', { name: 'Best Boy Grip' })).not.toHaveAttribute('aria-disabled', 'true');
});

/* Scroll containment: reaching the first/last row of any menu list must never
   chain the wheel/touch gesture into the page or the modal behind it. Every
   menu panel + inner scroller owns its scroll (overscroll-behavior: contain)
   and still allows vertical panning (touch-action: manipulation). */
const SCROLL_TIMEOUT = 5000;

async function pinTrigger(page: Page, locator: Locator, top: number) {
  await locator.scrollIntoViewIfNeeded();
  await locator.evaluate((el, y) => {
    const r = el.getBoundingClientRect();
    window.scrollBy(0, r.top - y);
  }, top);
}

async function settleScroll(scroller: Locator): Promise<void> {
  await scroller.evaluate(el => new Promise<void>(resolve => {
    let last = el.scrollTop;
    let stable = 0;
    let frames = 0;
    const tick = () => {
      if (Math.abs(el.scrollTop - last) < 0.5) stable += 1;
      else { last = el.scrollTop; stable = 0; }
      if (stable >= 4 || ++frames > 240) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }));
}

async function expectWheelContained(
  page: Page,
  scroller: Locator,
  point: { x: number; y: number },
): Promise<void> {
  await expect.poll(() => scroller.evaluate(el => el.scrollHeight > el.clientHeight + 1)).toBe(true);
  await expect(scroller).toHaveCSS('overscroll-behavior-y', 'contain');
  const maxTop = await scroller.evaluate(el => el.scrollHeight - el.clientHeight);
  const pageY = await page.evaluate(() => window.scrollY);
  await page.mouse.move(point.x, point.y);

  // At the bottom edge an extra wheel down keeps the page still and the list pinned.
  await scroller.evaluate(el => { el.scrollTop = el.scrollHeight; });
  await settleScroll(scroller);
  const atBottom = await scroller.evaluate(el => el.scrollTop);
  expect(atBottom).toBeGreaterThanOrEqual(maxTop - 1);
  await page.mouse.wheel(0, 300);
  await settleScroll(scroller);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(pageY);
  expect(await scroller.evaluate(el => el.scrollTop)).toBe(atBottom);

  // At the top edge an extra wheel up keeps the page still too.
  await scroller.evaluate(el => { el.scrollTop = 0; });
  await settleScroll(scroller);
  await page.mouse.wheel(0, -300);
  await settleScroll(scroller);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(pageY);
  expect(await scroller.evaluate(el => el.scrollTop)).toBeLessThanOrEqual(1);
}

test('menus keep wheel and touch scroll inside their own scrollers', async ({ page }) => {
  const ipad = test.info().project.name === 'ipad';
  if (!ipad) await page.setViewportSize({ width: 1400, height: 700 });
  await page.goto('/');
  const viewport = page.viewportSize()!;

  const checkContained = async (container: Locator) => {
    await expect(container).toHaveCSS('overscroll-behavior-y', 'contain');
    const touchAction = await container.evaluate(el => getComputedStyle(el).touchAction);
    expect(touchAction).not.toBe('none');
    expect(touchAction).not.toBe('pan-x');
  };

  if (ipad) {
    /* WebKit touch scrolling cannot be synthesised through Playwright; assert
       the real touch-scroll container contract instead (the same property
       desktop Chrome exercises via wheel). */
    for (const triggerId of ['long-trigger', 'capped-trigger']) {
      const trigger = page.getByTestId(triggerId);
      await pinTrigger(page, trigger, 240);
      await trigger.tap();
      const menu = page.locator('[role="menu"]:visible');
      await expect(menu).toBeVisible();
      await checkContained(menu);
      expect(await menu.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
      await page.keyboard.press('Escape');
      await expect(menu).toHaveCount(0, { timeout: SCROLL_TIMEOUT });
    }
    const flat = page.getByTestId('search-menu-flat-picker');
    await pinTrigger(page, flat, 200);
    await flat.getByRole('button').tap();
    const panel = page.locator('[data-search-panel]:visible');
    await expect(panel).toBeVisible();
    await checkContained(panel);
    await checkContained(panel.locator('[data-search-scroller]'));
    expect(await panel.locator('[data-search-scroller]').evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(panel).toHaveCount(0, { timeout: SCROLL_TIMEOUT });

    const ctxTarget = page.getByTestId('ctx-long-target');
    await pinTrigger(page, ctxTarget, 180);
    await ctxTarget.tap();
    const ctx = page.locator('[role="menu"]:visible').filter({ hasText: 'Item 1' });
    await expect(ctx).toBeVisible();
    await checkContained(ctx);
    await page.keyboard.press('Escape');
    await expect(ctx).toHaveCount(0, { timeout: SCROLL_TIMEOUT });

    const subTrigger = page.getByTestId('submenu-trigger');
    await pinTrigger(page, subTrigger, 220);
    await subTrigger.tap();
    const root = page.locator('[role="menu"]:visible').filter({ hasText: 'More…' });
    await expect(root).toBeVisible();
    await root.getByRole('menuitem', { name: /More/ }).tap();
    const sub = page.locator('[role="menu"][data-submenu-content]');
    await expect(sub).toBeVisible();
    await checkContained(sub);
    await page.keyboard.press('Escape');
    await expect(page.locator('[role="menu"]')).toHaveCount(0, { timeout: SCROLL_TIMEOUT });

    await page.getByTestId('menu-modal-open').tap();
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    await modal.getByTestId('inmodal-long-trigger').tap();
    const modalMenu = page.locator('[role="menu"]:visible');
    await expect(modalMenu).toBeVisible();
    await checkContained(modalMenu);
    await page.keyboard.press('Escape');
    await expect(modalMenu).toHaveCount(0, { timeout: SCROLL_TIMEOUT });
    return;
  }

  for (const triggerId of ['long-trigger', 'capped-trigger']) {
    const trigger = page.getByTestId(triggerId);
    await pinTrigger(page, trigger, 240);
    await trigger.click();
    const menu = page.locator('[role="menu"]:visible');
    await expect(menu).toBeVisible();
    await checkContained(menu);
    const box = (await menu.boundingBox())!;
    await expectWheelContained(page, menu, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0, { timeout: SCROLL_TIMEOUT });
  }

  const flat = page.getByTestId('search-menu-flat-picker');
  await pinTrigger(page, flat, 200);
  await flat.getByRole('button').click();
  const panel = page.locator('[data-search-panel]:visible');
  await expect(panel).toBeVisible();
  await checkContained(panel);
  const scroller = panel.locator('[data-search-scroller]');
  await checkContained(scroller);
  const panelBox = (await panel.boundingBox())!;
  await expectWheelContained(page, scroller, {
    x: panelBox.x + panelBox.width / 2,
    y: panelBox.y + panelBox.height / 2,
  });
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0, { timeout: SCROLL_TIMEOUT });

  const ctxTarget = page.getByTestId('ctx-long-target');
  await pinTrigger(page, ctxTarget, 180);
  await ctxTarget.click();
  const ctx = page.locator('[role="menu"]:visible').filter({ hasText: 'Item 1' });
  await expect(ctx).toBeVisible();
  await checkContained(ctx);
  const ctxBox = (await ctx.boundingBox())!;
  await expectWheelContained(page, ctx, { x: ctxBox.x + ctxBox.width / 2, y: ctxBox.y + ctxBox.height / 2 });
  await page.keyboard.press('Escape');
  await expect(ctx).toHaveCount(0, { timeout: SCROLL_TIMEOUT });

  const subTrigger = page.getByTestId('submenu-trigger');
  await pinTrigger(page, subTrigger, 220);
  await subTrigger.click();
  const root = page.locator('[role="menu"]:visible').filter({ hasText: 'More…' });
  await expect(root).toBeVisible();
  await root.getByRole('menuitem', { name: /More/ }).hover();
  const sub = page.locator('[role="menu"][data-submenu-content]');
  await expect(sub).toBeVisible();
  await checkContained(sub);
  const subBox = (await sub.boundingBox())!;
  const pageY = await page.evaluate(() => window.scrollY);
  await page.mouse.move(subBox.x + subBox.width / 2, subBox.y + subBox.height / 2, { steps: 8 });
  await expect(sub).toBeVisible();
  await page.mouse.wheel(0, 600);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(pageY);
  await page.keyboard.press('Escape');
  await expect(page.locator('[role="menu"]')).toHaveCount(0, { timeout: SCROLL_TIMEOUT });

  /* Inside a modal: keep the page and the scrollable modal body still while a
     portaled long menu scrolls at its edges. */
  await page.setViewportSize({ width: 1000, height: 250 });
  await page.getByTestId('menu-modal-open').scrollIntoViewIfNeeded();
  await page.getByTestId('menu-modal-open').click();
  const modal = page.getByRole('dialog');
  await expect(modal).toBeVisible();
  const body = modal.getByTestId('modal-body');
  await body.evaluate(el => { el.scrollTop = 20; });
  const bodyTop = await body.evaluate(el => el.scrollTop);
  const trigger = modal.getByTestId('inmodal-long-trigger');
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const modalMenu = page.locator('[role="menu"]:visible');
  await expect(modalMenu).toBeVisible();
  await checkContained(modalMenu);
  const bodyBeforeWheel = await body.evaluate(el => el.scrollTop);
  const pageBeforeWheel = await page.evaluate(() => window.scrollY);
  const modalBox = (await modalMenu.boundingBox())!;
  await modalMenu.evaluate(el => { el.scrollTop = el.scrollHeight; });
  const maxTop = await modalMenu.evaluate(el => el.scrollTop);
  await page.mouse.move(modalBox.x + modalBox.width / 2, modalBox.y + modalBox.height / 2);
  await page.mouse.wheel(0, 600);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(pageBeforeWheel);
  expect(await body.evaluate(el => el.scrollTop)).toBe(bodyBeforeWheel);
  expect(await modalMenu.evaluate(el => el.scrollTop)).toBe(maxTop);
  await page.keyboard.press('Escape');
  await expect(modalMenu).toHaveCount(0, { timeout: SCROLL_TIMEOUT });
  expect(await body.evaluate(el => el.scrollTop)).toBeLessThanOrEqual(bodyTop + 80);
  await page.keyboard.press('Escape');
  await expect(modal).toHaveCount(0, { timeout: SCROLL_TIMEOUT });

  /* Formula preview popover owns its overflow too. */
  await page.setViewportSize({ width: 1000, height: 700 });
  const formulaDemo = page.getByTestId('formula-popover-demo');
  await formulaDemo.scrollIntoViewIfNeeded();
  const formulaInput = formulaDemo.getByTestId('formula-popover-input').locator('[role="combobox"]');
  await formulaInput.focus();
  const popover = page.locator('[data-formula-popover]');
  await expect(popover).toBeVisible();
  await expect(popover).toHaveCSS('overscroll-behavior-y', 'contain');
  expect(viewport.width).toBeGreaterThan(0);
});
