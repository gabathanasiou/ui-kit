import { test, expect, Page } from '@playwright/test';
import { diffScreenshots, enterFloatingEngine, freezeRingArc, ringInfo, scrollToTestElement, type FloatingEngineTestMode } from './floatingEngineHelpers';

/* The kit ContextMenu shares the dropdown machinery: single-highlight,
   keyboard + typeahead, the mini-modal key lock, nested submenus (chain),
   one-open-overlay-at-a-time, and STATIC positioning (no scroll-follow). */

const ctxMenu = (page: Page) => page.locator('[role="menu"], .ui-menu.fixed').filter({ hasText: /Plain item|More…/ });
/* The lit ROW — `[role="menuitem"]` scoping excludes the searchable menus'
   search box, which carries `ui-item-highlighted` for its row styling. */
const litRows = (page: Page) => page.locator('[role="menuitem"].ui-item-highlighted');

async function openCtx(page: Page) {
  await page.goto('/');
  await page.getByTestId('ctx-target').click();
  await expect(page.getByRole('menuitem', { name: /Plain item/ })).toBeVisible();
}

test('context menu: single highlight on hover and leaving clears it', async ({ page }) => {
  await openCtx(page);
  /* The menu is named (the trigger is an aria-hidden span — Radix would
     otherwise compute an empty name). */
  await expect(page.getByRole('menu', { name: 'Bench actions' })).toBeVisible();
  await page.getByRole('menuitem', { name: 'Delete', exact: true }).hover();
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText('Delete');
  await page.mouse.move(700, 150);
  await expect(litRows(page)).toHaveCount(0);
});

test('context menu: arrows/typeahead/Enter work with the focus elsewhere (key lock)', async ({ page }) => {
  await openCtx(page);
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.keyboard.press('ArrowDown');
  await expect(litRows(page)).toContainText('Plain item');
  await page.keyboard.press('ArrowDown');
  await expect(litRows(page)).toContainText('More…');
  await page.keyboard.type('d');
  await expect(litRows(page)).toContainText('Delete');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('menuitem', { name: /Plain item/ })).toHaveCount(0, { timeout: 5000 });
});

test('context menu: nested subs coexist and the parent survives', async ({ page, isMobile }) => {
  /* Desktop flyout path. On coarse pointers (iPad/iPhone) the shared submenu
     is the accordion — covered by iphone-touch.spec.ts. */
  test.skip(!!isMobile, 'desktop flyout; coarse pointers use the accordion');
  await openCtx(page);
  // open More… → Deeper… — the chain holds both
  await page.getByRole('menuitem', { name: /More…/ }).hover();
  await expect(page.getByRole('menuitem', { name: /Nested A/ })).toBeVisible();
  await page.getByRole('menuitem', { name: /Deeper…/ }).hover();
  await expect(page.getByRole('menuitem', { name: 'Level 3 A' })).toBeVisible();

  /* Move back to a parent item — the nested sub closes. The pointer path
     matters: Radix's submenu grace keeps the deeper flyout open while the
     pointer travels TOWARD it (`pointerDirRef` is horizontal-only, and a
     single-jump move updates it after the item handler runs). Move LEFT with
     intermediate steps — the human-like path — and the deeper sub closes.
     Poll (web-first): the close morph holds the sub content mounted briefly. */
  const sibling = (await page.getByRole('menuitem', { name: /Nested B/ }).boundingBox())!;
  await page.mouse.move(sibling.x + 8, sibling.y + sibling.height / 2, { steps: 4 });
  await expect(page.getByRole('menuitem', { name: 'Level 3 A' })).toHaveCount(0, { timeout: 3000 });
  await expect(page.getByRole('menuitem', { name: /Nested B/ })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: /Plain item/ })).toBeVisible();

  // pick a level-3 item from a fresh open
  await page.getByRole('menuitem', { name: /Deeper…/ }).hover();
  await page.getByRole('menuitem', { name: 'Level 3 B' }).click();
  await expect(page.getByText(/pick: Level 3 B/)).toBeVisible();
});

test('mutual exclusion: a dropdown and a context menu never coexist', async ({ page }) => {
  await page.goto('/');
  // the dropdown menu is the one with the Ctrl items; the context menu is
  // the one with the plain items
  const dropdownMenu = page.locator('[role="menu"]', { hasText: 'Hold' });
  // open a dropdown first
  await page.getByTestId('ctrl-menu-trigger').click();
  await expect(dropdownMenu).toBeVisible();
  // open the context menu — the dropdown must close
  await page.getByTestId('ctx-target').click();
  await expect(dropdownMenu).toHaveCount(0);
  await expect(page.getByRole('menuitem', { name: /Plain item/ })).toBeVisible();

  // and the reverse: dismiss the context menu, then open the dropdown
  await page.keyboard.press('Escape');
  await expect(page.getByRole('menuitem', { name: /Plain item/ })).toHaveCount(0);
  await page.getByTestId('ctrl-menu-trigger').click();
  await expect(dropdownMenu).toBeVisible();
});

test('context menu stays static when the page scrolls', async ({ page }) => {
  await openCtx(page);
  const before = await page.getByRole('menuitem', { name: /Plain item/ }).boundingBox();
  await page.evaluate(() => window.scrollTo(0, 150));
  const after = await page.getByRole('menuitem', { name: /Plain item/ }).boundingBox();
  expect(after!.y).toBeCloseTo(before!.y, 0);
  expect(after!.x).toBeCloseTo(before!.x, 0);
});

test('context menu: reopening without moving the cursor does not keep the previous highlight', async ({ page }) => {
  /* The highlight state lives in the always-mounted ContextMenu; a
     stationary cursor fires no pointerenter for the newly-opened menu
     (Safari never enters elements that appear under a still cursor) — so
     without an open-reset, the previously selected item stays lit. Open via
     the right-edge target: its menu opens away from the cursor, so nothing
     can legitimately light on reopen in ANY engine. */
  await page.goto('/');
  const edge = page.getByTestId('ctx-right-edge');

  await edge.click();
  await expect(page.getByRole('menuitem', { name: /Plain item/ })).toBeVisible();
  await page.getByRole('menuitem', { name: 'Delete', exact: true }).hover();
  await expect(litRows(page)).toContainText('Delete');

  // select it — the menu closes, the cursor never moves
  await page.getByRole('menuitem', { name: 'Delete', exact: true }).click();
  await expect(page.getByRole('menuitem', { name: /Plain item/ })).toHaveCount(0, { timeout: 5000 });

  // reopen at the SAME spot without moving the mouse
  await edge.click();
  await expect(page.getByRole('menuitem', { name: /Plain item/ })).toBeVisible();
  await expect(litRows(page)).toHaveCount(0);
});

test('long menu: keyboard highlight survives stationary hover; real movement wins (RM-462)', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('ctx-long-target').click();
  const menu = page.locator('.ui-menu.fixed').filter({ hasText: 'Item 1' });
  await expect(menu).toBeVisible();
  const item = (n: number) => menu.getByRole('menuitem', { name: `Item ${n}`, exact: true });
  await page.mouse.move(10, 10);
  const box = (await item(4).boundingBox())!;
  const parked = { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2) };
  await page.mouse.move(parked.x, parked.y);
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText('Item 4');

  // Keyboard takes over, then arrow far enough to scroll the context panel.
  await page.keyboard.press('ArrowDown');
  for (let i = 0; i < 24; i++) await page.keyboard.press('ArrowDown');
  await expect.poll(() => menu.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText('Item 29');

  // A same-coordinate pointermove on the row now under the parked cursor
  // must not steal the keyboard highlight.
  const under = await page.evaluate(({ x, y }) => {
    const el = document.elementFromPoint(x, y);
    const row = el?.closest<HTMLElement>('[role="menuitem"]');
    row?.dispatchEvent(new PointerEvent('pointermove', {
      bubbles: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse',
    }));
    return row?.textContent?.trim() ?? null;
  }, parked);
  expect(under).not.toBe('Item 29');
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText('Item 29');

  // Genuine 1–2px mouse movement within the row under the cursor wins
  // without scrolling the panel; leaving clears that pointer highlight.
  const scrollBefore = await menu.evaluate(el => el.scrollTop);
  await page.mouse.move(parked.x + 2, parked.y + 1);
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText(under!);
  expect(await menu.evaluate(el => el.scrollTop)).toBe(scrollBefore);
  await page.mouse.move(10, 10);
  await expect(litRows(page)).toHaveCount(0);
});

test('long menu: arrows keep the highlighted row in view', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('ctx-long-target').click();
  const menu = page.locator('.ui-menu.fixed').filter({ hasText: 'Item 1' });
  await expect(menu).toBeVisible();
  // 30 rows overflow the 85vh cap.
  await expect.poll(() => menu.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  // The 30-row panel flips above the trigger and opens UNDER the cursor —
  // park the pointer so the hover highlight cannot seed the index.
  await page.mouse.move(700, 100);
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await expect(litRows(page)).toHaveCount(0);

  // The highlight is detached from focus (the key lock routes arrows from
  // anywhere) — the panel itself has to reveal it.
  // Far enough to REQUIRE a scroll at both row heights (desktop ~34px,
  // iPad coarse ~40px): the panel's 85vh cap is ~807/1015px.
  for (let i = 0; i < 29; i++) await page.keyboard.press('ArrowDown');
  await expect(litRows(page)).toContainText('Item 29');
  await expect.poll(() => menu.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  const lit = await litRows(page).first().boundingBox();
  const box = await menu.boundingBox();
  expect(lit!.y).toBeGreaterThanOrEqual(box!.y);
  expect(lit!.y + lit!.height).toBeLessThanOrEqual(box!.y + box!.height + 1);
  expect(box!.y + box!.height - (lit!.y + lit!.height)).toBeGreaterThanOrEqual(10);
});

/* ── Floating engine parity (legacy vs layer-local next) ────────────────── */

test('tooltip: legacy and next match at 100% and open/close identically', async ({ page }) => {
  const results: Partial<Record<FloatingEngineTestMode, { box: { x: number; y: number; width: number; height: number }; button: { x: number; y: number; width: number; height: number }; shot: Buffer }>> = {};
  for (const mode of ['legacy', 'next'] as const) {
    await enterFloatingEngine(page, mode, '/#misc');
    await scrollToTestElement(page, '[data-testid="tooltip-pair"]', 'center');
    const btn = page.locator('[data-testid="tooltip-pair"] button', { hasText: 'Hover me' }).first();
    const bubble = page.locator('[role="tooltip"]').filter({ hasText: /^A tooltip$/ });
    await page.mouse.move(4, 4);
    await expect(bubble).toBeHidden();
    /* ARIA description always resolves to the mounted (hidden) bubble. */
    const descId = await btn.getAttribute('aria-describedby');
    expect(descId).toBeTruthy();
    await expect(page.locator(`[id="${descId}"]`)).toHaveText('A tooltip');
    await btn.hover();
    await expect(bubble).toBeVisible();
    const box = (await bubble.boundingBox())!;
    const buttonBox = (await btn.boundingBox())!;
    const info = await bubble.evaluate(el => ({
      inLayer: !!el.closest('[data-floating-layer]'),
      position: getComputedStyle(el).position,
      layer: !!document.querySelector('[data-floating-layer]'),
    }));
    if (mode === 'next') {
      expect(info.inLayer).toBe(true);
      expect(info.position).toBe('absolute');
      expect(info.layer).toBe(true);
    } else {
      expect(info.inLayer).toBe(false);
      expect(info.position).toBe('fixed');
      expect(info.layer).toBe(false);
    }
    expect(box.y + box.height).toBeLessThanOrEqual(buttonBox.y);
    const shot = await page.screenshot({ animations: 'disabled', caret: 'hide' });
    results[mode] = { box, button: buttonBox, shot };
    /* Only ONE bubble is visible at a time: the neighbour evicts instantly. */
    const second = page.locator('[data-testid="tooltip-pair"] button', { hasText: 'Hover me too' });
    const secondBubble = page.locator('[role="tooltip"]').filter({ hasText: /^Another tooltip$/ });
    await second.hover();
    await expect(secondBubble).toBeVisible();
    await expect(bubble).toBeHidden();
    const visibleTips = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[role="tooltip"]')]
      .filter(el => !el.hidden && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden')
      .map(el => el.textContent?.trim() ?? ''));
    expect(visibleTips).toEqual(['Another tooltip']);
    /* Close on leave (grace timer), then focus shows and Escape dismisses. */
    await page.mouse.move(5, 5);
    await expect(bubble).toBeHidden();
    await btn.focus();
    await expect(bubble).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(bubble).toBeHidden();
  }
  const l = results.legacy!;
  const n = results.next!;
  expect(Math.abs(n.box.x - l.box.x)).toBeLessThanOrEqual(1);
  expect(Math.abs(n.box.y - l.box.y)).toBeLessThanOrEqual(1);
  expect(Math.abs(n.box.width - l.box.width)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(n.box.height - l.box.height)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(n.button.x - l.button.x)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(n.button.y - l.button.y)).toBeLessThanOrEqual(0.5);
  const diff = await diffScreenshots(page, l.shot, n.shot);
  expect(diff.bigPct, JSON.stringify(diff)).toBeLessThan(0.6);
});

test('context menu: legacy and next match at 100% across click, right-click, submenu and clamping', async ({ page }) => {
  type Box = { x: number; y: number; width: number; height: number };
  const results: Partial<Record<FloatingEngineTestMode, { menuBox: Box; subBox: Box; rcBox: Box; edgeBox: Box; shot: Buffer }>> = {};
  for (const mode of ['legacy', 'next'] as const) {
    await enterFloatingEngine(page, mode, '/#misc');
    await scrollToTestElement(page, '[data-testid="ctx-demo"]', 'center');
    await page.locator('[data-testid="ctx-target"]').click();
    const menu = page.getByRole('menu', { name: 'Bench actions' });
    await expect(menu).toBeVisible();
    const menuBox = (await menu.boundingBox())!;
    const menuInfo = await menu.evaluate(el => ({
      inLayer: !!el.closest('[data-floating-layer]'),
      position: getComputedStyle(el).position,
    }));
    if (mode === 'next') {
      expect(menuInfo.inLayer).toBe(true);
      expect(menuInfo.position).toBe('absolute');
    } else {
      expect(menuInfo.inLayer).toBe(false);
      expect(menuInfo.position).toBe('fixed');
    }
    const shot = await page.screenshot({ animations: 'disabled', caret: 'hide' });

    // Submenu opens in the same engine (layer in next, body in legacy) and picks.
    await page.getByRole('menuitem', { name: /More…/ }).hover();
    const sub = page.getByRole('menu').filter({ hasText: /Nested A/ });
    await expect(sub).toBeVisible();
    const subBox = (await sub.boundingBox())!;
    const subInfo = await sub.evaluate(el => ({
      inLayer: !!el.closest('[data-floating-layer]'),
      position: getComputedStyle(el).position,
    }));
    if (mode === 'next') {
      expect(subInfo.inLayer).toBe(true);
      expect(subInfo.position).toBe('absolute');
    } else {
      expect(subInfo.inLayer).toBe(false);
    }
    await page.getByRole('menuitem', { name: /Nested A/ }).click();
    await expect(page.getByRole('menu')).toHaveCount(0, { timeout: 5000 });
    await expect(page.getByTestId('ctx-demo')).toContainText('pick: Nested A');

    // Real right-click on the long-press demo target opens the same menu type.
    const lp = page.getByTestId('lp-target');
    await scrollToTestElement(page, '[data-testid="lp-target"]', 'center');
    const lpBox = (await lp.boundingBox())!;
    await page.mouse.click(lpBox.x + lpBox.width / 2, lpBox.y + lpBox.height / 2, { button: 'right' });
    const lpMenu = page.getByRole('menu').filter({ hasText: 'Rename' });
    await expect(lpMenu).toBeVisible();
    const rcBox = (await lpMenu.boundingBox())!;
    const rcInfo = await lpMenu.evaluate(el => ({
      inLayer: !!el.closest('[data-floating-layer]'),
      position: getComputedStyle(el).position,
    }));
    if (mode === 'next') {
      expect(rcInfo.inLayer).toBe(true);
      expect(rcInfo.position).toBe('absolute');
    } else {
      expect(rcInfo.inLayer).toBe(false);
    }
    await page.getByRole('menuitem', { name: 'Rename' }).click();
    await expect(lpMenu).toHaveCount(0, { timeout: 5000 });
    await expect(page.getByTestId('lp-demo')).toContainText('pick: Rename');

    // Right-edge press point clamps inside the viewport in both engines.
    await scrollToTestElement(page, '[data-testid="ctx-demo"]', 'center');
    await page.getByTestId('ctx-right-edge').click();
    const edgeMenu = page.getByRole('menu', { name: 'Bench actions' });
    await expect(edgeMenu).toBeVisible();
    const edgeBox = (await edgeMenu.boundingBox())!;
    expect(edgeBox.x + edgeBox.width).toBeLessThanOrEqual(page.viewportSize()!.width + 0.5);
    expect(edgeBox.x).toBeGreaterThanOrEqual(0);
    await page.keyboard.press('Escape');
    await expect(edgeMenu).toHaveCount(0, { timeout: 5000 });
    results[mode] = { menuBox, subBox, rcBox, edgeBox, shot };
  }
  const l = results.legacy!;
  const n = results.next!;
  const near = (a: Box, b: Box, label: string) => {
    expect(Math.abs(a.x - b.x), `${label} x`).toBeLessThanOrEqual(1);
    expect(Math.abs(a.y - b.y), `${label} y`).toBeLessThanOrEqual(1);
    expect(Math.abs(a.width - b.width), `${label} width`).toBeLessThanOrEqual(1);
    expect(Math.abs(a.height - b.height), `${label} height`).toBeLessThanOrEqual(1);
  };
  near(n.menuBox, l.menuBox, 'menu');
  near(n.subBox, l.subBox, 'submenu');
  near(n.rcBox, l.rcBox, 'right-click menu');
  near(n.edgeBox, l.edgeBox, 'clamped menu');
  const diff = await diffScreenshots(page, l.shot, n.shot);
  expect(diff.bigPct, JSON.stringify(diff)).toBeLessThan(0.6);
});

test('long-press ring: legacy and next stay centred on the press point', async ({ page, hasTouch }) => {
  test.skip(!hasTouch, 'long-press ring requires a touch/coarse device');
  type Box = { x: number; y: number; width: number; height: number };
  const results: Partial<Record<FloatingEngineTestMode, { ring: Box; position: string; shot: Buffer }>> = {};
  for (const mode of ['legacy', 'next'] as const) {
    await enterFloatingEngine(page, mode, '/#misc');
    const ringTarget = page.getByTestId('lp-ring-target');
    await scrollToTestElement(page, '[data-testid="lp-ring-target"]', 'center');
    const box = (await ringTarget.boundingBox())!;
    const pt = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await ringTarget.evaluate((el, p) => {
      el.dispatchEvent(new PointerEvent('pointerdown', {
        bubbles: true, cancelable: true, pointerId: 9, pointerType: 'touch', isPrimary: true,
        button: 0, buttons: 1, clientX: p.x, clientY: p.y,
      }));
    }, pt);
    await expect.poll(async () => {
      const info = await ringInfo(page);
      return info && info.visibility === 'visible' ? info.rect.width : 0;
    }, { timeout: 4000, intervals: [25, 25, 40] }).toBe(88);
    const info = (await ringInfo(page))!;
    expect(info.rect.x + info.rect.width / 2).toBeCloseTo(pt.x, 0);
    expect(info.rect.y + info.rect.height / 2).toBeCloseTo(pt.y, 0);
    if (mode === 'next') {
      expect(info.inLayer).toBe(true);
      expect(info.position).toBe('absolute');
    } else {
      expect(info.inLayer).toBe(false);
      expect(info.position).toBe('fixed');
    }
    await freezeRingArc(page);
    const shot = await page.screenshot({ animations: 'disabled', caret: 'hide' });
    results[mode] = { ring: info.rect, position: info.position, shot };
    // Releasing before the long press completes clears the ring and opens nothing.
    await ringTarget.evaluate((el, p) => {
      el.dispatchEvent(new PointerEvent('pointerup', {
        bubbles: true, pointerType: 'touch', pointerId: 9, isPrimary: true,
        button: 0, buttons: 0, clientX: p.x, clientY: p.y,
      }));
    }, pt);
    await expect.poll(async () => (await ringInfo(page)) === null).toBe(true);
    await expect(page.getByRole('menu')).toHaveCount(0);

    // The default 500ms long press still completes into the synthetic context menu.
    const lp = page.getByTestId('lp-target');
    await scrollToTestElement(page, '[data-testid="lp-target"]', 'center');
    const lpBox = (await lp.boundingBox())!;
    const lpt = { x: lpBox.x + lpBox.width / 2, y: lpBox.y + lpBox.height / 2 };
    await lp.evaluate((el, p) => {
      el.dispatchEvent(new PointerEvent('pointerdown', {
        bubbles: true, cancelable: true, pointerId: 10, pointerType: 'touch', isPrimary: true,
        button: 0, buttons: 1, clientX: p.x, clientY: p.y,
      }));
    }, lpt);
    const menu = page.getByRole('menu').filter({ hasText: 'Rename' });
    await expect(menu).toBeVisible({ timeout: 3000 });
    const menuInfo = await menu.evaluate(el => ({
      inLayer: !!el.closest('[data-floating-layer]'),
      position: getComputedStyle(el).position,
    }));
    if (mode === 'next') {
      expect(menuInfo.inLayer).toBe(true);
      expect(menuInfo.position).toBe('absolute');
    } else {
      expect(menuInfo.inLayer).toBe(false);
    }
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0, { timeout: 5000 });
  }
  const l = results.legacy!;
  const n = results.next!;
  for (const key of ['x', 'y', 'width', 'height'] as const) {
    expect(Math.abs(n.ring[key] - l.ring[key]), key).toBeLessThanOrEqual(0.5);
  }
  const diff = await diffScreenshots(page, l.shot, n.shot);
  expect(diff.bigPct, JSON.stringify(diff)).toBeLessThan(0.6);
});
