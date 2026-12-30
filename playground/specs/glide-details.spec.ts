import { test, expect, type Page } from '@playwright/test';

/* RM-465 — expandable React detail panels over the canvas grid.
   The fork owns measured body+detail geometry and the full-width DOM detail
   band; GlideSheet owns the measured-height cache keyed by row key. */

const LIGHT = '[data-testid="glide-details-light"]';
const NARROW = '[data-testid="glide-details-dark-narrow"]';

const cellBox = (page: Page, scope: string, col: number, row: number) =>
  page.locator(`${scope} [data-glide-dom-cell="${col}:${row}"]`);

test.describe('Glide expandable row details (RM-465)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/#glide');
    await page.getByTestId('glide-details-demo').scrollIntoViewIfNeeded();
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('3 open');
  });

  test('disclosure has name, expanded state and a controlled region; multiple details stay open', async ({ page }) => {
    const scope = page.locator(LIGHT);
    const billyToggle = scope.getByRole('button', { name: 'Collapse 2. UNCLE BILLY' });
    await expect(billyToggle).toHaveAttribute('aria-expanded', 'true');
    const controlsId = await billyToggle.getAttribute('aria-controls');
    expect(controlsId).toBe('pg-glide-detail-billy');

    const region = scope.locator('[data-glide-detail-region="billy"]');
    await expect(region).toBeVisible();
    await expect(region).toHaveAttribute('role', 'region');
    await expect(region).toHaveAttribute('aria-labelledby', 'pg-glide-toggle-billy');
    await expect(region).toContainText('All 6 scenes scheduled');
    await expect(region.getByRole('list', { name: 'Scenes for 2. UNCLE BILLY' }).locator('li')).toHaveCount(6);
    await expect(region).toContainText('SC 51');

    // Collapse one; the other expanded rows stay open (keyed, not index-based).
    await billyToggle.click();
    await expect(scope.locator('[data-glide-detail-region="billy"]')).toHaveCount(0);
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('2 open');
    await expect(scope.locator('[data-glide-detail-region="mary"]')).toBeVisible();
    await expect(scope.getByRole('button', { name: 'Expand 2. UNCLE BILLY' })).toHaveAttribute('aria-expanded', 'false');

    await scope.getByRole('button', { name: 'Expand 2. UNCLE BILLY' }).click();
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('3 open');
    await expect(scope.locator('[data-glide-detail-region="billy"]')).toBeVisible();
  });

  test('detail renders below its row body and wrapping chips grow the measured row', async ({ page }) => {
    const light = page.locator(LIGHT);
    const rowBox = await cellBox(page, LIGHT, 0, 1).boundingBox();
    const region = light.locator('[data-glide-detail-region="billy"]');
    const regionBox = await region.boundingBox();
    const nextBox = await cellBox(page, LIGHT, 0, 2).boundingBox();
    if (!rowBox || !regionBox || !nextBox) throw new Error('missing geometry boxes');
    // Row body is exactly one row tall; the detail starts right below it and
    // the next row starts after the measured detail, not overlapping it.
    expect(Math.abs(regionBox.y - (rowBox.y + rowBox.height))).toBeLessThanOrEqual(2);
    expect(regionBox.height).toBeGreaterThan(40);
    expect(Math.abs(nextBox.y - (regionBox.y + regionBox.height))).toBeLessThanOrEqual(2);
    expect(nextBox.y).toBeGreaterThan(rowBox.y + rowBox.height + 40);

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
    // Header is 30px, row 0 is 30px. Click the Name cell (frozen, past the gutter).
    await page.mouse.click(box.x + 120, box.y + 30 + 15);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    // Enter on the selected row activates its single DOM control (disclosure).
    await expect(scope.locator('[data-glide-detail-region="billy"]')).toBeVisible();
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('1 open');
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('CANVAS');

    // Arrow down again skips the open detail and selects the next row.
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('2 open');
    await expect(scope.locator('[data-glide-detail-region="potter"]')).toBeVisible();
  });

  test('Escape inside a detail collapses it and restores disclosure focus', async ({ page }) => {
    const scope = page.locator(LIGHT);
    const region = scope.locator('[data-glide-detail-region="billy"]');
    await region.focus();
    await expect(region).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(scope.locator('[data-glide-detail-region="billy"]')).toHaveCount(0);
    await expect(scope.getByRole('button', { name: 'Expand 2. UNCLE BILLY' })).toBeFocused();
    await expect(scope.getByRole('button', { name: 'Expand 2. UNCLE BILLY' })).toHaveAttribute('aria-expanded', 'false');
  });

  test('expanding more details keeps the visible row anchored while heights settle', async ({ page }) => {
    const scope = page.locator(LIGHT);
    // Three details are already open (content is taller than the viewport).
    const scroller = scope.locator('.dvn-scroller');
    await scroller.evaluate(el => { el.scrollTop = 120; });
    await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBe(120);
    await expect(cellBox(page, LIGHT, 0, 2)).toBeVisible();

    const canvas = scope.locator('canvas').first();
    const canvasTop = (await canvas.boundingBox())!.y;
    const topBefore = (await cellBox(page, LIGHT, 0, 2).boundingBox())!.y - canvasTop;

    await scope.getByRole('button', { name: 'Expand all' }).click();
    await expect(page.getByTestId('glide-details-count-light')).toHaveText('6 open');

    // Details opening above the viewport shift content down; scrollTop follows
    // by the same delta so the visible row keeps its screen position.
    await expect.poll(async () => {
      const b = await cellBox(page, LIGHT, 0, 2).boundingBox();
      return b ? Math.round(b.y - canvasTop) : -1;
    }).toBeLessThanOrEqual(Math.round(topBefore) + 2);
    const topAfter = (await cellBox(page, LIGHT, 0, 2).boundingBox())!.y - canvasTop;
    expect(Math.abs(topAfter - topBefore)).toBeLessThanOrEqual(2);
    expect(await scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(200);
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
});
