import { test, expect, Page } from '@playwright/test';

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
