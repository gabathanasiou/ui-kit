import { test, expect, type Page } from '@playwright/test';
import {
  centerOf,
  dragHandle,
  edgesOf,
  expectFourHandles,
  expectHandlePositions,
  expectNoDocumentSelection,
  expectNoHandles,
  expectSelected,
  fixtureRowCount,
  handleState,
  hitGripPoint,
  nextFrames,
  openFixture,
  pace,
  selectedColumnHeaders,
  selectedRows,
  setFixtureLayout,
  stableBounds,
  stableCornerPoint,
  stableHeaderPoint,
  stableMarkerPoint,
  tapCell,
  touchDriver,
  touchGridPixel,
} from '../src/glideTouchHelpers';

/* RM-550 touch context + genuine header selections: one hold selects an
   unselected cell and opens that cell's kit context menu while held; an
   existing range is preserved; pressed grips are centered dots without stems;
   row/column header selections expose axis-only grips and whole-axis drags; the
   corner selects all without grips. Keyboard and mouse stay on their own paths. */

test.use({
  hasTouch: true,
  isMobile: true,
  viewport: { width: 834, height: 1194 },
  deviceScaleFactor: 2,
});

async function holdAt(page: Page, point: { x: number; y: number }, ms = 750) {
  const touch = await touchDriver(page);
  await touch.start([{ id: 1, x: point.x, y: point.y }]);
  await pace(page, ms);
  return touch;
}

test('unselected touch hold selects the cell and opens its context before release', async ({ page }) => {
  await openFixture(page);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: —');
  const cell = await stableBounds(page, 3, 'status');
  const samplePoint = { x: cell.x + cell.width - 12, y: cell.y + cell.height - 8 };
  const unselectedPixel = await touchGridPixel(page, samplePoint);
  const touch = await holdAt(page, centerOf(cell));

  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('menuitem', { name: 'Copy', exact: true })).toBeVisible();
  await expect(menu.getByRole('menuitem', { name: 'Clear', exact: true })).toBeVisible();
  // One hold selects the held cell and makes it current while that cell's
  // context menu is already open.
  await expectSelected(page, ['1:3']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 3:status');
  // The current cell's selection paint survives DOM focus moving to the menu.
  await expect.poll(() => touchGridPixel(page, samplePoint)).not.toEqual(unselectedPixel);
  const selectedPixel = await touchGridPixel(page, samplePoint);
  await expectNoDocumentSelection(page);
  const menuBox = await menu.boundingBox();
  expect(menuBox).not.toBeNull();
  const viewport = page.viewportSize()!;
  expect(menuBox!.x).toBeGreaterThanOrEqual(0);
  expect(menuBox!.y).toBeGreaterThanOrEqual(0);
  expect(menuBox!.x + menuBox!.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(menuBox!.y + menuBox!.height).toBeLessThanOrEqual(viewport.height + 1);

  await touch.end([1]);
  await expect(menu).toBeVisible();
  await expectSelected(page, ['1:3']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 3:status');

  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expectSelected(page, ['1:3']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 3:status');
  await expect.poll(() => touchGridPixel(page, samplePoint)).toEqual(selectedPixel);
  expect(await page.evaluate(() => !!document.activeElement?.closest('[role="menu"]'))).toBe(false);
});

test('context hold Clear edits the held cell rather than an earlier selection', async ({ page }) => {
  await openFixture(page);
  await tapCell(page, 0, 'name');
  await expectSelected(page, ['0:0']);

  const cell = await stableBounds(page, 4, 'status');
  const touch = await holdAt(page, centerOf(cell));
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();
  await expectSelected(page, ['1:4']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 4:status');
  await touch.end([1]);
  await expect(menu).toBeVisible();

  await menu.getByRole('menuitem', { name: 'Clear', exact: true }).tap();
  await expect(menu).toHaveCount(0);
  await expect(page.getByTestId('glide-touch-commits')).toHaveText('commits: 1');
  await expect(page.getByTestId('glide-touch-last-commit')).toHaveText('last: 5:status=');
  await expectSelected(page, ['1:4']);
});

test('row header selection exposes top/bottom grips and drags whole rows', async ({ page }) => {
  await openFixture(page, { markers: true });
  expect(await fixtureRowCount(page)).toBe(14);
  const row = 2;
  const marker = await stableMarkerPoint(page, row);
  await page.touchscreen.tap(marker.x, marker.y);
  await expect.poll(() => selectedRows(page)).toEqual([row]);

  const rowStart = await stableBounds(page, row, 'name');
  const rowEnd = await stableBounds(page, row, 'note');
  await expectHandlePositions(page, edgesOf(rowStart, rowEnd), ['top', 'bottom']);

  const nextRow = row + 1;
  const nextCell = await stableBounds(page, nextRow, 'name');
  const grip = hitGripPoint(await handleState(page, 'bottom'));
  await dragHandle(page, 'bottom', {
    x: grip.x,
    y: nextCell.y + nextCell.height * 0.65,
  }, { steps: 6, restAfter: true });
  await expect.poll(() => selectedRows(page)).toEqual([row, nextRow]);
  const nextEnd = await stableBounds(page, nextRow, 'note');
  await expectHandlePositions(page, edgesOf(rowStart, nextEnd), ['top', 'bottom']);
});

test('column header selection exposes left/right grips and drags whole columns', async ({ page }) => {
  await openFixture(page, { markers: true });
  const rows = await fixtureRowCount(page);
  expect(rows).toBe(14);
  const header = await stableHeaderPoint(page, 'status');
  await page.touchscreen.tap(header.x, header.y);
  await expect.poll(() => selectedColumnHeaders(page)).toEqual(['STATUS']);

  const top = await stableBounds(page, 0, 'status');
  const bottom = await stableBounds(page, rows - 1, 'status');
  await expectHandlePositions(page, edgesOf(top, bottom), ['left', 'right']);

  const nextTop = await stableBounds(page, 0, 'pick');
  const grip = hitGripPoint(await handleState(page, 'right'));
  await dragHandle(page, 'right', {
    x: nextTop.x + nextTop.width * 0.65,
    y: grip.y,
  }, { steps: 6, restAfter: true });
  await expect.poll(() => selectedColumnHeaders(page)).toEqual(['STATUS', 'PICK']);
  const nextBottom = await stableBounds(page, rows - 1, 'pick');
  await expectHandlePositions(page, edgesOf(top, nextBottom), ['left', 'right']);
});

test('corner header selects all cells with no touch grips', async ({ page }) => {
  await openFixture(page, { markers: true });
  const rowCount = await fixtureRowCount(page);
  const corner = await stableCornerPoint(page);
  await page.touchscreen.tap(corner.x, corner.y);
  // The corner selects every data cell through the rows axis; column headers
  // stay unselected and the full data range exposes no extendable grips.
  await expect.poll(() => selectedRows(page)).toEqual(Array.from({ length: rowCount }, (_, i) => i));
  await expect.poll(() => selectedColumnHeaders(page)).toEqual([]);
  await expectNoHandles(page);
  await nextFrames(page, 8);
  await expectNoHandles(page);
});

test('narrow dark touch context clamps, keeps its theme and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await openFixture(page, { theme: 'dark' });
  await setFixtureLayout(page, { width: 300, height: 300 });
  const scroller = page.locator('[data-glide-touch-grid] .dvn-scroller');
  await expect.poll(async () => {
    const box = await scroller.boundingBox();
    return box !== null && Math.abs(box.width - 300) <= 4 && Math.abs(box.height - 300) <= 4;
  }, { timeout: 3000 }).toBe(true);
  await nextFrames(page, 4);

  const cell = await stableBounds(page, 2, 'name');
  const touch = await holdAt(page, centerOf(cell));
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();
  await expect(menu).toHaveAttribute('data-theme', 'dark');
  await expectSelected(page, ['0:2']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 2:name');
  const menuBox = await menu.boundingBox();
  expect(menuBox).not.toBeNull();
  expect(menuBox!.x).toBeGreaterThanOrEqual(0);
  expect(menuBox!.y).toBeGreaterThanOrEqual(0);
  expect(menuBox!.x + menuBox!.width).toBeLessThanOrEqual(361);
  expect(menuBox!.y + menuBox!.height).toBeLessThanOrEqual(741);
  await touch.end([1]);
  await expect(menu).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expectSelected(page, ['0:2']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 2:name');
  expect(await page.evaluate(() => !!document.activeElement?.closest('[role="menu"]'))).toBe(false);
});

test('keyboard and mouse stay unaffected while touch grips are active', async ({ page }) => {
  await openFixture(page);
  await tapCell(page, 1, 'status');
  await expectSelected(page, ['1:1']);
  await expectFourHandles(page);

  // Keyboard navigation moves the current cell and retires the touch grips.
  await page.keyboard.press('ArrowRight');
  await expectSelected(page, ['2:1']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 1:pick');
  await expectNoHandles(page);

  // A fresh touch tap brings the grips back.
  await tapCell(page, 2, 'status');
  await expectSelected(page, ['1:2']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 2:status');
  await expectFourHandles(page);

  // Mouse selection is its own path: selects normally, no touch grips.
  const name = await stableBounds(page, 4, 'name');
  await page.mouse.click(centerOf(name).x, centerOf(name).y);
  await expectSelected(page, ['0:4']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 4:name');
  await expectNoHandles(page);

  // Real mouse right-click still opens the shared kit context menu.
  await page.mouse.click(centerOf(name).x, centerOf(name).y, { button: 'right' });
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('menuitem', { name: 'Copy', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expectNoHandles(page);
});
