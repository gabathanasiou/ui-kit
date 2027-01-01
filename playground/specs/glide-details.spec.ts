import { test, expect, type Page } from '@playwright/test';

/* RM-465 — expandable React detail panels over the canvas grid.
   The fork owns measured body+detail geometry and the full-width DOM detail
   band; GlideSheet owns the measured-height cache keyed by row key. */

const LIGHT = '[data-testid="glide-details-light"]';
const NARROW = '[data-testid="glide-details-dark-narrow"]';

/** Knob-aware Glide row/header geometry (fixture base sizes as floors). */
async function glideGeom(page: Page, baseRow = 30, baseHeader = 30) {
  return page.evaluate(({ baseRow, baseHeader }) => {
    const cs = getComputedStyle(document.documentElement);
    const num = (name: string, fallback: number) => {
      const v = parseFloat(cs.getPropertyValue(name));
      return Number.isFinite(v) && v > 0 ? v : fallback;
    };
    return { row: Math.max(baseRow, num('--ui-glide-row-height', 28)), header: Math.max(baseHeader, num('--ui-glide-header-height', 30)) };
  }, { baseRow, baseHeader });
}

/** Painted disclosure point: 32px number gutter + 40px disclosure lane. Row
 *  indexes are data-row positions (row/header height follows the coarse track). */
async function disclosurePoint(page: Page, scope: string, row: number) {
  const box = (await page.locator(`${scope} canvas`).first().boundingBox())!;
  const g = await glideGeom(page);
  return { x: box.x + 32 + 20, y: box.y + g.header + row * g.row + g.row / 2 };
}

test.describe('Glide expandable row details (RM-465)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/#glide');
    await page.getByTestId('glide-details-demo').scrollIntoViewIfNeeded();
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('3 open');
  });

  test('painted disclosure exposes name/state in ARIA and controls its region; multiple details stay open', async ({ page }) => {
    const scope = page.locator(LIGHT);
    await expect(scope.locator('[data-glide-dom-cell], [data-glide-dom-header]')).toHaveCount(0);
    await expect(scope.locator('[role="gridcell"]').filter({ hasText: /^Collapse 2\. UNCLE BILLY$/ })).toHaveCount(1);

    const region = scope.locator('[data-glide-detail-region="billy"]');
    await expect(region).toBeVisible();
    await expect(region).toHaveAttribute('role', 'region');
    await expect(region).toHaveAttribute('aria-labelledby', 'pg-glide-heading-billy');
    await expect(scope.locator('#pg-glide-heading-billy')).toHaveText('2. UNCLE BILLY');
    await expect(region).toContainText('All 6 scenes scheduled');
    await expect(region.getByRole('list', { name: 'Scenes for 2. UNCLE BILLY' }).locator('li')).toHaveCount(6);
    await expect(region).toContainText('SC 51');

    // Collapse one; the other expanded rows stay open (keyed, not index-based).
    const billy = await disclosurePoint(page, LIGHT, 1);
    await page.mouse.click(billy.x, billy.y);
    await expect(scope.locator('[data-glide-detail-region="billy"]')).toHaveCount(0);
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('2 open');
    await expect(scope.locator('[data-glide-detail-region="mary"]')).toBeVisible();
    await expect(scope.locator('[role="gridcell"]').filter({ hasText: /^Expand 2\. UNCLE BILLY$/ })).toHaveCount(1);

    await page.mouse.click(billy.x, billy.y);
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('3 open');
    await expect(scope.locator('[data-glide-detail-region="billy"]')).toBeVisible();
  });

  test('detail renders below its row body and wrapping chips grow the measured row', async ({ page }) => {
    const light = page.locator(LIGHT);
    const canvasBox = (await light.locator('canvas').first().boundingBox())!;
    const region = light.locator('[data-glide-detail-region="billy"]');
    const regionBox = (await region.boundingBox())!;
    const nextBox = (await light.locator('[data-glide-detail-region="mary"]').boundingBox())!;
    const g = await glideGeom(page);
    // Header + George row + Billy row → Billy's detail starts there.
    const billyBodyBottom = canvasBox.y + g.header + 2 * g.row;
    expect(Math.abs(regionBox.y - billyBodyBottom)).toBeLessThanOrEqual(2);
    expect(regionBox.height).toBeGreaterThan(40);
    // Potter's and Mary's row bodies sit between Billy's detail and Mary's detail.
    expect(Math.abs(nextBox.y - (regionBox.y + regionBox.height + 2 * g.row))).toBeLessThanOrEqual(2);
    expect(nextBox.y).toBeGreaterThan(billyBodyBottom + 40);

    // Narrow sheet: chips wrap, so the same detail measures taller.
    const narrowRegion = page.locator(`${NARROW} [data-glide-detail-region="billy"]`);
    const narrowBox = await narrowRegion.boundingBox();
    if (!narrowBox) throw new Error('missing narrow region');
    expect(narrowBox.height).toBeGreaterThan(regionBox.height);
    expect(narrowBox.width).toBeLessThan(regionBox.width);

    // The detail spans the viewport once across frozen panes: horizontal scroll
    // moves the canvas but not the detail band.
    const scroller = light.locator('.dvn-scroller');
    const xBefore = (await region.boundingBox())!.x;
    await scroller.evaluate(el => { el.scrollLeft = 60; });
    await expect.poll(() => scroller.evaluate(el => el.scrollLeft)).toBe(60);
    const xAfter = (await region.boundingBox())!.x;
    expect(Math.abs(xAfter - xBefore)).toBeLessThanOrEqual(1);
  });

  test('arrows skip detail space, Enter activates the disclosure and keeps grid focus', async ({ page }) => {
    const scope = page.locator(LIGHT);
    await scope.getByRole('button', { name: 'Collapse all' }).click();
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('0 open');
    await expect(scope.locator('[data-glide-detail-region]')).toHaveCount(0);

    const canvas = scope.locator('canvas').first();
    const box = (await canvas.boundingBox())!;
    // Select row 0's Name cell (past the 32px number gutter + 40px disclosure
    // lane), then ArrowLeft moves onto its painted disclosure without toggling.
    await page.mouse.click(box.x + 32 + 40 + 60, box.y + 30 + 15);
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowDown');
    // Wait for the debounced accessibility table to settle on the newly
    // selected disclosure row (the ref callback used to steal focus here).
    await expect(scope.locator('#glide-cell-1-1[aria-selected="true"]')).toBeAttached();
    await expect.poll(() => page.evaluate(() => document.activeElement?.tagName)).toBe('CANVAS');
    await page.keyboard.press('Enter');

    // Enter on the painted disclosure activates it (no DOM control).
    await expect(scope.locator('[data-glide-detail-region="billy"]')).toBeVisible();
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('1 open');
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('CANVAS');
    await expect(scope.locator('[role="gridcell"]').filter({ hasText: /^Collapse 2\. UNCLE BILLY$/ })).toHaveCount(1);

    // Follow-up keys still navigate and activate after the detail and a11y
    // table settle; the selection moves to Potter without losing canvas focus.
    await page.keyboard.press('ArrowDown');
    await expect(scope.locator('#glide-cell-1-2[aria-selected="true"]')).toBeAttached();
    await expect.poll(() => page.evaluate(() => document.activeElement?.tagName)).toBe('CANVAS');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('2 open');
    await expect(scope.locator('[data-glide-detail-region="potter"]')).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.activeElement?.tagName)).toBe('CANVAS');
  });

  test('Escape inside a detail collapses it and restores disclosure focus', async ({ page }) => {
    const scope = page.locator(LIGHT);
    const region = scope.locator('[data-glide-detail-region="billy"]');
    await region.focus();
    await expect(region).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(scope.locator('[data-glide-detail-region="billy"]')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => document.activeElement?.tagName)).toBe('CANVAS');
    await expect(scope.locator('#glide-cell-1-1[aria-selected="true"]')).toBeAttached();
    await expect(scope.locator('[role="gridcell"]').filter({ hasText: /^Expand 2\. UNCLE BILLY$/ })).toHaveCount(1);
  });

  test('expanding more details keeps the visible row anchored while heights settle', async ({ page }) => {
    const scope = page.locator(LIGHT);
    // Three details are already open (content is taller than the viewport).
    const scroller = scope.locator('.dvn-scroller');
    await scroller.evaluate(el => { el.scrollTop = 120; });
    await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBe(120);
    // Billy's open detail follows row 1, the top visible row; opening George's
    // detail above it must be compensated by the grid's scroll anchor.
    const anchor = scope.locator('[data-glide-detail-region="billy"]');

    const canvas = scope.locator('canvas').first();
    const canvasTop = (await canvas.boundingBox())!.y;
    const topBefore = (await anchor.boundingBox())!.y - canvasTop;

    await scope.getByRole('button', { name: 'Expand all' }).click();
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('6 open');

    // Details opening above the viewport shift content down; scrollTop follows
    // by the same delta so the visible row keeps its screen position.
    await expect.poll(async () => {
      const b = await anchor.boundingBox();
      return b ? Math.round(b.y - canvasTop) : -1;
    }).toBeLessThanOrEqual(Math.round(topBefore) + 2);
    const topAfter = (await anchor.boundingBox())!.y - canvasTop;
    expect(Math.abs(topAfter - topBefore)).toBeLessThanOrEqual(2);
    expect(await scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(180);
  });

  test('a collapsed row has no geometry and the grid stays read-only', async ({ page }) => {
    const scope = page.locator(LIGHT);
    const canvas = scope.locator('canvas').first();
    const box = (await canvas.boundingBox())!;
    // Collapse all, then double-click a locked row: no overlay editor opens.
    await scope.getByRole('button', { name: 'Collapse all' }).click();
    await page.mouse.dblclick(box.x + 120, box.y + 30 + 15);
    await expect(page.locator('[data-glide-overlay-layer] textarea, [data-glide-overlay-layer] input')).toHaveCount(0);
    // Row 1 detail stays closed.
    await expect(scope.locator('[data-glide-detail-region="billy"]')).toHaveCount(0);
  });

  test('wheel over an open detail scrolls the sheet', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'mouse.wheel is not supported in mobile WebKit');
    const scope = page.locator(LIGHT);
    const scroller = scope.locator('.dvn-scroller');
    const region = scope.locator('[data-glide-detail-region="billy"]');
    await expect(region).toBeVisible();
    await region.hover();
    await page.mouse.wheel(0, 140);
    await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(60);
    // The detail band still tracks its row after the wheel scroll.
    await expect(region).toBeVisible();
  });

  test('reverse order keeps the keyed detail node and its focus stable', async ({ page }) => {
    const scope = page.locator(LIGHT);
    const region = scope.locator('[data-glide-detail-region="billy"]');
    await region.focus();
    await expect(region).toBeFocused();
    // Programmatic activation (as a host sort would) must not steal focus.
    await page.getByTestId('glide-details-reverse-light').evaluate((el: HTMLElement) => el.click());
    const moved = scope.locator('[data-glide-detail-region="billy"]');
    await expect(moved).toBeFocused();
    const rowIndex = await moved.evaluate(el => el.closest('[data-glide-row-detail]')?.getAttribute('data-glide-row-detail'));
    expect(rowIndex).toBe('4');
  });
});

/* RM-473 — cell peek, row focus mode and shared annotations. */
const INTERACTIONS = '[data-testid="glide-interactions-light"]';
const INTERACTIONS_SHEET = '[data-glide-interactions-light]';
const INTERACTION_COLS = [32 + 100, 32 + 280 + 32, 32 + 280 + 64 + 42, 32 + 280 + 64 + 84 + 48];

async function openInteractions(page: Page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/#glide');
  await page.getByTestId('glide-interactions-demo').scrollIntoViewIfNeeded();
  const scope = page.locator(INTERACTIONS);
  const canvas = scope.locator(`${INTERACTIONS_SHEET} canvas`).first();
  await expect(canvas).toBeVisible();
  const box = (await canvas.boundingBox())!;
  const point = (col: number, row: number) => ({
    x: box.x + INTERACTION_COLS[col],
    y: box.y + 30 + row * 30 + 15,
  });
  return { scope, canvas, box, point };
}

test.describe('Glide peek, focus mode and shared annotations (RM-473)', () => {
  test('Space-hold opens a read-only peek; release, Escape and blur close it; editable cells keep typing', async ({ page }) => {
    const { scope, canvas, point } = await openInteractions(page);
    const nameBilly = point(0, 1);
    await page.mouse.click(nameBilly.x, nameBilly.y);
    await expect(scope.getByTestId('glide-interactions-selection')).toHaveText('R2 · name');
    await expect(canvas).toBeFocused();

    // Hold Space: read-only overlay with the shared annotation summary + host peek.
    await page.keyboard.down('Space');
    const peek = page.locator('[data-testid="glide-peek-overlay"]');
    await expect(peek).toBeVisible();
    await expect(peek).toContainText('4 of 6 scenes scheduled · 2 unscheduled');
    await expect(peek.locator('[data-glide-annotation-summary]')).toContainText('Unscheduled scenes');
    await expect(peek.locator('[data-annotation-count="2"]')).toHaveText('×2');
    // The live region exposes the same summary for keyboard/screen-reader users.
    await expect(scope.locator('[data-glide-annotation-live]')).toContainText('Unscheduled scenes');
    await page.keyboard.up('Space');
    await expect(peek).toHaveCount(0);
    await expect(canvas).toBeFocused();

    // Escape closes while held; releasing Space after Escape must not reopen.
    await page.keyboard.down('Space');
    await expect(peek).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(peek).toHaveCount(0);
    await page.keyboard.up('Space');
    await expect(peek).toHaveCount(0);

    // Blur closes (focusing the toolbar button while Space is held).
    await page.keyboard.down('Space');
    await expect(peek).toBeVisible();
    await scope.getByTestId('glide-interactions-focus').focus();
    await expect(peek).toHaveCount(0);
    await page.keyboard.up('Space');
    await expect(scope.getByTestId('glide-interactions-commits')).toHaveText('0 edits');

    // Editable cell: Enter opens the editor, typing works, Escape cancels, and
    // Space on the selected editable cell does not open a peek.
    const stageGeorge = point(3, 0);
    await page.mouse.click(stageGeorge.x, stageGeorge.y);
    await expect(scope.getByTestId('glide-interactions-selection')).toHaveText('R1 · stage');
    await page.keyboard.press('Enter');
    const editor = page.locator('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea').first();
    await expect(editor).toBeVisible();
    await page.keyboard.type('X');
    await page.keyboard.press('Escape');
    await expect(editor).toHaveCount(0);
    await page.keyboard.down('Space');
    await expect(peek).toHaveCount(0);
    await page.keyboard.up('Space');
    await expect(scope.getByTestId('glide-interactions-commits')).toHaveText('0 edits');
  });

  test('explicit Preview (context menu, API, and touch trigger) opens a pinned peek; Escape/Close return focus', async ({ page }) => {
    const { scope, canvas, point } = await openInteractions(page);
    const george = point(0, 0);
    await page.mouse.click(george.x, george.y, { button: 'right' });
    const previewItem = page.getByRole('menuitem', { name: 'Preview' });
    await expect(previewItem).toBeVisible();
    await previewItem.click();
    const peek = page.locator('[data-testid="glide-peek-overlay"]');
    await expect(peek).toBeVisible();
    await expect(peek).toContainText('All 4 scenes scheduled');
    await expect(peek.getByRole('button', { name: 'Close preview' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(peek).toHaveCount(0);
    await expect(canvas).toBeFocused();

    // Host API action.
    await scope.getByTestId('glide-interactions-peek-api').click();
    await expect(peek).toBeVisible();
    await expect(peek).toContainText('4 of 6 scenes scheduled');
    await peek.getByRole('button', { name: 'Close preview' }).click();
    await expect(peek).toHaveCount(0);
    await expect(canvas).toBeFocused();

    // Touch-capable (iPad project): the explicit Preview trigger appears near
    // the selected cell and opens the same read-only overlay.
    const coarse = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
    if (coarse) {
      const billy = point(0, 1);
      await page.mouse.click(billy.x, billy.y);
      const trigger = page.locator('[data-glide-peek-trigger]');
      await expect(trigger).toBeVisible();
      await trigger.click();
      await expect(peek).toBeVisible();
      await peek.getByRole('button', { name: 'Close preview' }).click();
      await expect(peek).toHaveCount(0);
    }
  });

  test('annotation hover summarises repeated warnings with counts; focus mode toggles and Escape exits', async ({ page }) => {
    const { scope, canvas, point } = await openInteractions(page);
    const billy = point(0, 1);
    await page.mouse.move(billy.x, billy.y);
    const hover = page.locator('[data-glide-annotation-hover]');
    await expect(hover).toBeVisible();
    await expect(hover).toContainText('Unscheduled scenes');
    await expect(hover).toContainText('×2');
    await expect(hover.locator('[data-glide-annotation-summary]')).toHaveAttribute('aria-label', /2 warnings, 1 note/);
    // Errors sort first in a multi-annotation cell.
    const mary = point(0, 2);
    await page.mouse.move(mary.x, mary.y);
    await expect(hover).toContainText('Missing shoot day');
    await expect(hover.locator('li').first()).toContainText('Missing shoot day');

    // Focus mode requires a selection; selection changes keep it active.
    const focusBtn = scope.getByTestId('glide-interactions-focus');
    await expect(focusBtn).toBeDisabled();
    await page.mouse.click(billy.x, billy.y);
    await expect(focusBtn).toBeEnabled();
    await expect(focusBtn).toHaveAttribute('aria-pressed', 'false');
    await focusBtn.click();
    await expect(focusBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(focusBtn).toHaveText('Exit focus');
    await expect(scope).toHaveAttribute('data-focus-mode', 'true');
    await expect(scope.getByTestId('glide-interactions-commits')).toHaveText('0 edits');
    // Escape exits focus mode once no peek is open; focus returns to the grid.
    await page.keyboard.press('Escape');
    await expect(focusBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(focusBtn).toHaveText('Focus row');
    await expect(scope).toHaveAttribute('data-focus-mode', 'false');
  });
});

test.describe('Glide peek virtualization (RM-473)', () => {
  test('an open Space-hold peek closes when its row scrolls out of the visible window', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/#glide');
    await page.getByTestId('glide-interactions-demo').scrollIntoViewIfNeeded();
    const virtual = page.getByTestId('glide-interactions-virtual');
    const canvas = virtual.locator('[data-glide-interactions-virtual-sheet] canvas').first();
    await expect(canvas).toBeVisible();
    const box = (await canvas.boundingBox())!;
    // Row 0 name cell (32px marker gutter + first column).
    await page.mouse.click(box.x + 32 + 80, box.y + 30 + 15);
    await expect(canvas).toBeFocused();
    await page.keyboard.down('Space');
    const peek = page.locator('[data-testid="glide-peek-overlay"]');
    await expect(peek).toBeVisible();
    await expect(peek).toContainText('Scene 1');
    // Scroll far enough that row 0 leaves the visible window (~4 rows high).
    const scroller = virtual.locator('.dvn-scroller');
    await scroller.evaluate(el => { el.scrollTop = 480; });
    await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBe(480);
    await expect(peek).toHaveCount(0);
    await page.keyboard.up('Space');
    await expect(peek).toHaveCount(0);
  });
});
