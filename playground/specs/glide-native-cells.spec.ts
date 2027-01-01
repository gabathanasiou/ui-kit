import { test, expect, Page } from '@playwright/test';
import { setFloatingEngineMode } from './helpers';
import { installSyntheticTouchDriver, touchDriver } from '../src/glideTouchDriver';
import { pace } from '../src/glideTouchHelpers';

/* Canvas-native control cells (#glide-native-cells) — picker chevrons and
   glyph buttons painted on the canvas, with no DOM box.

   The canvas is not queryable, so the page exposes a dev-only helper computed
   from the grid's own `getBounds` (window.__glideNativeCells) and the spec
   drives REAL pointer events at those points. What is asserted is the wiring
   the canvas cannot show: which click path opened the picker, that a body click
   does not, that Enter fires a glyph exactly once with the canvas still focused,
   and that commits reach the host. The paint itself stays a manual check. */

type Point = { x: number; y: number };
type Bounds = Point & { width: number; height: number };
type NativeFn = 'chevronCenter' | 'glyphCenter' | 'cellBounds';

/** A point (or rect) from the page's grid-geometry helper, or null while the
 *  page/helper/grid geometry is still settling (never throws mid-poll). */
async function nativePoint(
  page: Page,
  fn: NativeFn,
  row: number,
  colKey: string,
  ...rest: number[]
): Promise<{ point: Bounds | null; error?: string }> {
  const result = await page.evaluate(({ fn, row, colKey, rest }) => {
    const api = (window as unknown as { __glideNativeCells?: Record<string, (...args: unknown[]) => unknown> }).__glideNativeCells;
    if (!api?.[fn]) return { point: null, error: `no __glideNativeCells.${fn}` };
    return { point: api[fn](row, colKey, ...rest) as Bounds | null };
  }, { fn, row, colKey, rest });
  if (!result.point) return { point: null, error: result.error ?? `${fn}(${row}, ${colKey}) returned no point` };
  return result;
}

/** A point that exists and stayed put across two polls. The demo helper and
 *  the grid's measured geometry arrive a beat after the page is visible, and
 *  the canvas repaints a beat after React commits (a row ADD, first paint
 *  after navigation); a point read before either is ready can miss the cell. */
async function stableNativePoint(
  page: Page,
  fn: NativeFn,
  row: number,
  colKey: string,
  ...rest: number[]
): Promise<Bounds> {
  let previous = '';
  let point: Bounds | null = null;
  let lastError = `${fn}(${row}, ${colKey}) returned no point`;
  await expect.poll(async () => {
    const result = await nativePoint(page, fn, row, colKey, ...rest);
    const next = result.point;
    /* chevronCenter/glyphCenter return a bare point (no width/height);
       cellBounds must have a real rect. */
    if (!next || !Number.isFinite(next.x) || !Number.isFinite(next.y)
      || (next.width !== undefined && !(next.width > 0))
      || (next.height !== undefined && !(next.height > 0))) {
      lastError = result.error ?? `${fn}(${row}, ${colKey}) returned no point`;
      previous = '';
      return false;
    }
    const key = `${next.x},${next.y},${next.width ?? 0},${next.height ?? 0}`;
    const stable = key === previous;
    previous = key;
    point = next;
    return stable;
  }, { timeout: 3000 }).toBe(true);
  if (!point) throw new Error(lastError);
  return point;
}

/** Wait until the editor-layer fixture's API and Glide grid geometry are ready
 *  (the helper is installed in an effect and the grid measures after mount). */
async function waitForEditorLayerFixture(page: Page): Promise<void> {
  await expect.poll(() => page.evaluate(() => {
    const api = (window as unknown as {
      __editorLayerFixture?: {
        openEditor?: unknown;
        bounds?: (row: number, col: string) => Bounds | null;
      };
    }).__editorLayerFixture;
    return !!(api && typeof api.openEditor === 'function' && typeof api.bounds === 'function' && api.bounds(0, 'note'));
  }), { timeout: 5000 }).toBe(true);
}

const sheetCanvas = (page: Page, sheet: 'breakdown' | 'crew') =>
  page.locator(`[data-glide-native-${sheet}] canvas`).first();

/** A stable point in one of the Single cells cards (they mount with the tab). */
async function singleCellPoint(
  page: Page,
  key: string,
  row: number,
  colKey: string,
  index = 0,
  count = 1,
): Promise<Point> {
  let previous = '';
  let point: Point = { x: 0, y: 0 };
  await expect.poll(async () => {
    const next = await page.evaluate(({ key, row, colKey, index, count }) => {
      const api = (window as unknown as { __glideNativeCells?: { singlePoint: (k: string, r: number, c: string, where?: string, i?: number, n?: number) => Point | null } }).__glideNativeCells;
      return api?.singlePoint(key, row, colKey, 'center', index, count) ?? null;
    }, { key, row, colKey, index, count });
    const usable = !!next && Number.isFinite(next.x) && Number.isFinite(next.y);
    const stable = usable && !!previous && `${next!.x},${next!.y}` === previous;
    previous = usable ? `${next!.x},${next!.y}` : '';
    if (usable) point = next!;
    return stable;
  }, { timeout: 3000 }).toBe(true);
  return point;
}

async function clickCell(page: Page, row: number, colKey: string, dx = 20): Promise<void> {
  const cell = await stableNativePoint(page, 'cellBounds', row, colKey);
  await page.mouse.click(cell.x + dx, cell.y + cell.height / 2);
}

const actionLive = (page: Page) => page.locator('[data-glide-action-live]');

/** Read one painted pixel at a viewport point from the native breakdown canvas. */
async function sampleNativePixel(page: Page, x: number, y: number): Promise<[number, number, number]> {
  return page.locator('[data-glide-native-breakdown] canvas').first().evaluate((canvas, pt) => {
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas has no 2d context');
    const px = Math.max(0, Math.min(canvas.width - 1, Math.round((pt.x - rect.left) * (canvas.width / rect.width))));
    const py = Math.max(0, Math.min(canvas.height - 1, Math.round((pt.y - rect.top) * (canvas.height / rect.height))));
    const d = ctx.getImageData(px, py, 1, 1).data;
    return [d[0], d[1], d[2]] as [number, number, number];
  }, { x, y });
}

async function pickerOverlay(page: Page) {
  return page.locator('[data-glide-overlay-layer] [data-picker-field]').first();
}

test.describe('Glide canvas-native cell controls', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#glide-native-cells');
    await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
  });

  test('the painted chevron lane opens the picker and commits', async ({ page }) => {
    const lane = await stableNativePoint(page, 'chevronCenter', 0, 'cast');
    await page.mouse.click(lane.x, lane.y);

    const overlay = await pickerOverlay(page);
    await expect(overlay.locator('input')).toHaveValue('1. GEORGE');
    const panel = page.locator('[data-search-panel]');
    await expect(panel).toBeVisible();
    await panel.getByText('2. MARY', { exact: true }).first().click();

    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('cast → 2. MARY');
    await expect(page.getByTestId('glide-native-cells-commits')).toHaveText('1 commit');
  });

  test('picker cell: Tab is host-owned (Glide onTabExit), commits once and keeps grid focus', async ({ page }) => {
    const lane = await stableNativePoint(page, 'chevronCenter', 0, 'cast');
    await page.mouse.click(lane.x, lane.y);
    const overlay = await pickerOverlay(page);
    await expect(overlay.locator('input')).toBeFocused();
    const panel = page.locator('[data-search-panel]');
    await expect(panel).toBeVisible();

    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-glide-overlay-layer] [data-picker-field]')).toHaveCount(0);
    await expect(panel).toHaveCount(0);
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('cast → 1. GEORGE, 2. MARY');
    await expect(page.getByTestId('glide-native-cells-commits')).toHaveText('1 commit');
    // Glide can return focus to the selected accessibility cell inside the canvas.
    const canvas = sheetCanvas(page, 'breakdown');
    await expect.poll(() => canvas.evaluate(el => el.contains(document.activeElement))).toBe(true);
  });

  test('a body click selects without an editor; Enter then opens the picker', async ({ page }) => {
    const cell = await stableNativePoint(page, 'cellBounds', 0, 'cast');
    await page.mouse.click(cell.x + 10, cell.y + cell.height / 2);

    // The picker focuses its own field on open — the canvas keeping focus is
    // the proof this click only SELECTED the cell.
    await expect(page.locator('[data-glide-overlay-layer] [data-picker-field]')).toHaveCount(0);
    await expect(sheetCanvas(page, 'breakdown')).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(await pickerOverlay(page)).toBeVisible();
  });

  test('double-click opens the editor', async ({ page }) => {
    const cell = await stableNativePoint(page, 'cellBounds', 1, 'location');
    await page.mouse.dblclick(cell.x + 10, cell.y + cell.height / 2);
    await expect(await pickerOverlay(page)).toBeVisible();
    await expect(page.locator('[data-search-panel]')).toBeVisible();
  });

  test('the trash segment fires once on click and keeps grid focus', async ({ page }) => {
    const trash = await stableNativePoint(page, 'glyphCenter', 0, 'actions', 1, 2);
    await page.mouse.click(trash.x, trash.y);

    await expect(page.getByTestId('glide-native-cells-rows')).toHaveText('59 scenes');
    await expect(page.getByTestId('glide-native-cells-clicks')).toHaveText('clicks: 1');
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('removed scene 1');
    await expect(sheetCanvas(page, 'breakdown')).toBeFocused();
  });

  test('Enter on the action cell fires its primary button exactly once', async ({ page }) => {
    const scene = await stableNativePoint(page, 'cellBounds', 1, 'sceneNumber');
    await page.mouse.click(scene.x + 20, scene.y + scene.height / 2);
    await expect(sheetCanvas(page, 'breakdown')).toBeFocused();

    // Arrow onto the split action cell, then activate with the keyboard.
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('glide-native-cells-clicks')).toHaveText('clicks: 1');
    await expect(page.getByTestId('glide-native-cells-rows')).toHaveText('61 scenes');
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('scene inserted after row');
    await expect(sheetCanvas(page, 'breakdown')).toBeFocused();
  });

  test('crew card: Add role appends, and the new row’s painted trash works', async ({ page }) => {
    await page.getByTestId('glide-native-cells-zone').getByRole('button', { name: 'Embedded', exact: true }).click();
    await expect(page.getByTestId('glide-native-crew-card')).toBeVisible();

    await page.getByTestId('glide-native-cells-add').click();
    await expect(page.getByTestId('glide-native-cells-rows')).toHaveText('4 crew');
    await page.getByTestId('glide-native-crew-card').scrollIntoViewIfNeeded();

    const trash = await stableNativePoint(page, 'glyphCenter', 3, 'actions');
    await page.mouse.click(trash.x, trash.y);
    await expect(page.getByTestId('glide-native-cells-rows')).toHaveText('3 crew');
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('removed Camera Operator');
    await expect(page.getByTestId('glide-native-cells-clicks')).toHaveText('clicks: 1');
  });

  test('single cells: typing + Enter commits, and the pop-out opens in its own window', async ({ page }) => {
    await page.getByTestId('glide-native-cells-zone').getByRole('button', { name: 'Single cells', exact: true }).click();
    await expect(page.getByTestId('glide-native-single-text')).toBeVisible();
    await expect(page.getByTestId('glide-native-cells-rows')).toHaveText('8 cells');

    // Double-click opens the overlay text editor; type the value and commit
    // with Enter (the same loop as typing into any Glide cell).
    const cell = await singleCellPoint(page, 'text', 0, 'value');
    await page.mouse.dblclick(cell.x, cell.y);
    const editor = page.locator('[data-glide-overlay-layer] textarea');
    await expect(editor).toBeFocused();
    await editor.fill('SCENE 12');
    await expect(editor).toHaveValue('SCENE 12');
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('glide-native-single-text-value')).toHaveText('SCENE 12');
    await expect(page.getByTestId('glide-native-single-text-status')).toHaveText('1 commit');

    // The pop-out route (hidden from the rail) still opens a standalone window.
    const [popup] = await Promise.all([
      page.waitForEvent('popup'),
      page.getByTestId('glide-native-cells-popout').click(),
    ]);
    await expect(popup.getByTestId('glide-single-cell-demo')).toBeVisible();
    await expect(popup.getByTestId('glide-native-single-text')).toBeVisible();
    await popup.close();
  });

  test('single cells: arrow keys move between rows and columns', async ({ page }) => {
    await page.getByTestId('glide-native-cells-zone').getByRole('button', { name: 'Single cells', exact: true }).click();

    // Rows: select row 1, ArrowDown to row 2, Enter edits it in place. Scroll
    // the card in first — the sheet is below the fold on the iPad viewport and
    // a click outside it never focuses the canvas.
    const rowsCard = page.getByTestId('glide-native-single-rows');
    await rowsCard.scrollIntoViewIfNeeded();
    const row0 = await singleCellPoint(page, 'rows', 0, 'value');
    await page.mouse.click(row0.x, row0.y);
    await expect(page.locator('[data-glide-single-rows] canvas').first()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    const editor = page.locator('[data-glide-overlay-layer] textarea');
    await expect(editor).toBeFocused();
    await editor.fill('SECOND');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('glide-native-single-rows-value')).toContainText('SECOND');
    await expect(page.getByTestId('glide-native-single-rows-value')).toContainText('Scene 3');
    await expect(page.getByTestId('glide-native-single-rows-status')).toHaveText('row 2 → SECOND');

    // Columns: select Scene, ArrowRight to Pages, Enter edits that cell.
    const columnsCard = page.getByTestId('glide-native-single-columns');
    await columnsCard.scrollIntoViewIfNeeded();
    const scene = await singleCellPoint(page, 'columns', 0, 'scene');
    await page.mouse.click(scene.x, scene.y);
    await expect(page.locator('[data-glide-single-columns] canvas').first()).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    await expect(editor).toBeFocused();
    await editor.fill('3 1/8');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('glide-native-single-columns-value')).toContainText('3 1/8');
    await expect(page.getByTestId('glide-native-single-columns-status')).toHaveText('pages → 3 1/8');
  });

  test('the card inside a kit Modal: dialog-owned editor layer, picker above it in both engines', async ({ page, hasTouch }) => {
    for (const mode of ['legacy', 'next'] as const) {
      await page.goto('/#glide-native-cells');
      await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
      if (mode === 'next') await setFloatingEngineMode(page, 'next');

      await page.getByTestId('glide-native-cells-zone').getByRole('button', { name: 'Modal', exact: true }).click();
      const dialog = page.locator('[role="dialog"]');
      await expect(dialog).toBeVisible();

      // The overlay layer is a fixed 0x0 child of the owning dialog — not a
      // body layer with a z-index/focus-guard workaround.
      const layer = await page.evaluate(() => {
        const dialogEl = document.querySelector('[role="dialog"]');
        const layerEl = document.querySelector('[data-glide-overlay-layer]');
        if (!dialogEl || !layerEl) return null;
        const cs = getComputedStyle(layerEl);
        return {
          directChild: layerEl.parentElement === dialogEl,
          position: cs.position,
          width: cs.width,
          height: cs.height,
          zIndex: cs.zIndex,
          inlineZ: (layerEl as HTMLElement).style.zIndex,
          inlinePointerEvents: (layerEl as HTMLElement).style.pointerEvents,
          inFloatingLayer: !!layerEl.closest('[data-floating-layer]'),
        };
      });
      expect(layer?.directChild).toBe(true);
      expect(layer?.position).toBe('fixed');
      expect(layer?.width).toBe('0px');
      expect(layer?.height).toBe('0px');
      expect(layer?.zIndex).toBe('auto');
      expect(layer?.inlineZ).toBe('');
      expect(layer?.inlinePointerEvents).toBe('');
      expect(layer?.inFloatingLayer).toBe(mode === 'next');

      const lane = await stableNativePoint(page, 'chevronCenter', 0, 'reportTo');
      if (hasTouch) {
        await page.touchscreen.tap(lane.x, lane.y);
        await page.touchscreen.tap(lane.x, lane.y);
      } else {
        await page.mouse.click(lane.x, lane.y);
      }
      const overlay = await pickerOverlay(page);
      await expect(overlay).toBeVisible();
      const panel = page.locator('[data-search-panel]');
      await expect(panel).toBeVisible();
      // The selected floating engine drives the picker (parity, not implicit Next).
      await expect.poll(() => panel.evaluate(el => !!el.closest('[data-floating-layer]'))).toBe(mode === 'next');

      // Real hit-test at the option center — the picker sits above the editor/dialog.
      const option = panel.getByText('Unit Base — Battersea', { exact: true }).first();
      await option.scrollIntoViewIfNeeded();
      const optionBox = (await option.boundingBox())!;
      const hit = await page.evaluate(([x, y]) => {
        const el = document.elementFromPoint(x, y);
        return {
          inPanel: !!el?.closest('[data-search-panel]'),
          inOption: !!el?.closest('[role="option"]'),
        };
      }, [optionBox.x + optionBox.width / 2, optionBox.y + optionBox.height / 2]);
      expect(hit).toEqual({ inPanel: true, inOption: true });

      // Field activation (tap on touch) + multi-character typing inside the
      // dialog-owned editor layer: focus stays in the field and every char lands.
      const input = overlay.locator('input').first();
      const inputBox = (await input.boundingBox())!;
      if (hasTouch) {
        await page.touchscreen.tap(inputBox.x + inputBox.width / 2, inputBox.y + inputBox.height / 2);
      } else {
        await input.click();
      }
      await expect(input).toBeFocused();
      await input.evaluate(el => (el as HTMLInputElement).select());
      await page.keyboard.type('Unit', { delay: 20 });
      await expect(input).toHaveValue('Unit');
      await expect(input).toBeFocused();

      const filteredOption = panel.getByText('Unit Base — Battersea', { exact: true }).first();
      await expect(filteredOption).toBeVisible();
      const filteredBox = (await filteredOption.boundingBox())!;
      if (hasTouch) {
        await page.touchscreen.tap(filteredBox.x + filteredBox.width / 2, filteredBox.y + filteredBox.height / 2);
      } else {
        await page.mouse.click(filteredBox.x + filteredBox.width / 2, filteredBox.y + filteredBox.height / 2);
      }
      await expect(page.getByTestId('glide-native-cells-status')).toHaveText('report to → Unit Base — Battersea');
      await expect(dialog).toBeVisible();
      await expect(page.locator('[data-search-panel]')).toHaveCount(0);
      await expect(overlay).toHaveCount(0);

      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
    }
  });

  test('child modal action stays above a parent Glide editor in both engines', async ({ page, hasTouch }) => {
    for (const mode of ['legacy', 'next'] as const) {
      await page.goto('/editor-layer-fixture.html');
      await expect(page.getByTestId('editor-layer-fixture')).toBeVisible();
      await setFloatingEngineMode(page, mode);
      await expect(page.getByTestId('editor-layer-fixture')).toBeVisible();
      const dialogs = page.locator('[role="dialog"]');
      await expect(dialogs).toHaveCount(1);
      await waitForEditorLayerFixture(page);

      await page.evaluate(() => window.__editorLayerFixture?.openEditor(0, 'note'));
      const editor = page.locator('[data-glide-overlay-layer] input.ui-input');
      await expect(editor).toBeVisible();
      expect(await page.evaluate(() => document.querySelector('[data-glide-overlay-layer]')?.parentElement === document.querySelector('[role="dialog"]'))).toBe(true);

      await page.getByTestId('fixture-open-child').click();
      await expect(dialogs).toHaveCount(2);
      const child = dialogs.nth(1);
      await expect(child).toBeVisible();
      // The faded/hidden parent dialog (and its editor layer) follows the stack.
      await expect.poll(() => page.evaluate(() => {
        const parent = document.querySelector('[role="dialog"]');
        if (!parent) return '';
        const cs = getComputedStyle(parent);
        return `${cs.pointerEvents}:${cs.opacity}`;
      })).toBe('none:0');

      const overlap = await page.evaluate(() => {
        const editorEl = document.querySelector('[data-glide-overlay-layer] input.ui-input');
        const action = document.querySelector('[data-testid="fixture-child-action"]');
        if (!editorEl || !action) return null;
        const er = editorEl.getBoundingClientRect();
        const ar = action.getBoundingClientRect();
        const left = Math.max(er.left, ar.left);
        const top = Math.max(er.top, ar.top);
        const right = Math.min(er.right, ar.right);
        const bottom = Math.min(er.bottom, ar.bottom);
        if (right <= left || bottom <= top) return null;
        const x = (left + right) / 2;
        const y = (top + bottom) / 2;
        const hitEl = document.elementFromPoint(x, y);
        return {
          x,
          y,
          topIsChildAction: !!hitEl?.closest('[data-testid="fixture-child-action"]'),
          topInEditor: !!hitEl?.closest('[data-glide-overlay-layer]'),
        };
      });
      expect(overlap).not.toBeNull();
      expect(overlap!.topIsChildAction).toBe(true);
      expect(overlap!.topInEditor).toBe(false);
      if (hasTouch) await page.touchscreen.tap(overlap!.x, overlap!.y);
      else await page.mouse.click(overlap!.x, overlap!.y);
      await expect(page.getByTestId('fixture-child-result')).toHaveText('child-action');
      await expect(dialogs).toHaveCount(2);

      await page.getByTestId('fixture-child-cancel').click();
      await expect(dialogs).toHaveCount(1);
      await expect.poll(() => page.evaluate(() => {
        const parent = document.querySelector('[role="dialog"]');
        if (!parent) return '';
        const cs = getComputedStyle(parent);
        return `${cs.pointerEvents}:${cs.opacity}`;
      })).toBe('auto:1');

      // Parent restored: its editor layer still mounts in the dialog and edits.
      await waitForEditorLayerFixture(page);
      await page.evaluate(() => window.__editorLayerFixture?.openEditor(0, 'note'));
      await expect(editor).toBeVisible();
      await editor.click();
      await editor.evaluate(el => (el as HTMLInputElement).select());
      await page.keyboard.type('BACK', { delay: 20 });
      await expect(editor).toHaveValue('BACK');

      await page.locator('[role="dialog"] [data-modal-close]').first().click();
      await expect(dialogs).toHaveCount(0);
      await expect(page.locator('[data-glide-overlay-layer]')).toHaveCount(0);
    }
  });

  test('split action cell: ArrowRight focuses the second action, Enter fires it once, ARIA + live region follow', async ({ page }) => {
    await page.goto('/#glide-native-cells');
    await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
    const canvas = sheetCanvas(page, 'breakdown');
    const scope = page.locator('[data-glide-native-breakdown]');

    await clickCell(page, 1, 'sceneNumber');
    await expect(canvas).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(actionLive(page)).toHaveText('Add scene after 2, action 1 of 2');
    await expect(scope.locator('#glide-cell-1-1[aria-selected="true"]')).toBeAttached();
    await expect.poll(async () => scope.locator('#glide-cell-1-1').getAttribute('aria-description'))
      .toContain('Add scene after 2 (1 of 2)');

    // Hover paints the same tone wash as keyboard focus and adds no extra
    // hover-only whole-cell surface (sample clear of the glyph).
    const actionBounds = await stableNativePoint(page, 'cellBounds', 1, 'actions');
    const firstPoint = { x: actionBounds.x + 4, y: actionBounds.y + 8 };
    const secondPoint = { x: actionBounds.x + actionBounds.width / 2 + 4, y: actionBounds.y + 8 };
    const focusPixel = await sampleNativePixel(page, firstPoint.x, firstPoint.y);
    const secondBase = await sampleNativePixel(page, secondPoint.x, secondPoint.y);
    await page.mouse.move(secondPoint.x, secondPoint.y);
    await expect.poll(() => sampleNativePixel(page, secondPoint.x, secondPoint.y)).not.toEqual(secondBase);
    await page.mouse.move(firstPoint.x, firstPoint.y);
    await expect.poll(() => sampleNativePixel(page, firstPoint.x, firstPoint.y)).toEqual(focusPixel);
    await page.mouse.move(0, 0);

    // Right moves INSIDE the split cell (selection stays) and updates the
    // hidden gridcell description + polite live region.
    await page.keyboard.press('ArrowRight');
    await expect(actionLive(page)).toHaveText('Remove scene 2, action 2 of 2');
    await expect(scope.locator('#glide-cell-1-1[aria-selected="true"]')).toBeAttached();
    await expect.poll(async () => scope.locator('#glide-cell-1-1').getAttribute('aria-description'))
      .toContain('Remove scene 2 (2 of 2)');

    await page.keyboard.press('Enter');
    await expect(page.getByTestId('glide-native-cells-clicks')).toHaveText('clicks: 1');
    await expect(page.getByTestId('glide-native-cells-rows')).toHaveText('59 scenes');
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('removed scene 2');
    await expect(canvas).toBeFocused();
  });

  test('split action cell: boundaries release, Tab stays cell navigation, Escape/Up reset without clearing', async ({ page }) => {
    await page.goto('/#glide-native-cells');
    await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
    const canvas = sheetCanvas(page, 'breakdown');
    const scope = page.locator('[data-glide-native-breakdown]');

    await clickCell(page, 1, 'sceneNumber');
    await page.keyboard.press('ArrowLeft');
    await expect(actionLive(page)).toHaveText('Add scene after 2, action 1 of 2');

    // Last action + Right = boundary release: ordinary grid navigation moves
    // to the next cell, and the live region clears.
    await page.keyboard.press('ArrowRight');
    await expect(actionLive(page)).toHaveText('Remove scene 2, action 2 of 2');
    await page.keyboard.press('ArrowRight');
    await expect(actionLive(page)).toHaveText('');
    await expect(scope.locator('#glide-cell-2-1[aria-selected="true"]')).toBeAttached();

    // Tab / Shift+Tab stay ordinary cell navigation (never cycle actions).
    await page.keyboard.press('ArrowLeft');
    await expect(actionLive(page)).toHaveText('Add scene after 2, action 1 of 2');
    await page.keyboard.press('Tab');
    await expect(actionLive(page)).toHaveText('');
    await expect(scope.locator('#glide-cell-2-1[aria-selected="true"]')).toBeAttached();
    await page.keyboard.press('Shift+Tab');
    await expect(actionLive(page)).toHaveText('Add scene after 2, action 1 of 2');
    await expect(scope.locator('#glide-cell-1-1[aria-selected="true"]')).toBeAttached();

    // Escape at active > 0 resets to primary and keeps the selection.
    await page.keyboard.press('ArrowRight');
    await expect(actionLive(page)).toHaveText('Remove scene 2, action 2 of 2');
    await page.keyboard.press('Escape');
    await expect(actionLive(page)).toHaveText('Add scene after 2, action 1 of 2');
    await expect(scope.locator('#glide-cell-1-1[aria-selected="true"]')).toBeAttached();
    await expect(page.getByTestId('glide-native-cells-rows')).toHaveText('60 scenes');

    // Up/Down reset even when the grid cannot move (top row): active goes back
    // to the primary action.
    await clickCell(page, 0, 'sceneNumber');
    await page.keyboard.press('ArrowLeft');
    await expect(actionLive(page)).toHaveText('Add scene after 1, action 1 of 2');
    await page.keyboard.press('ArrowRight');
    await expect(actionLive(page)).toHaveText('Remove scene 1, action 2 of 2');
    await page.keyboard.press('ArrowUp');
    await expect(actionLive(page)).toHaveText('Add scene after 1, action 1 of 2');
    await expect(scope.locator('#glide-cell-1-0[aria-selected="true"]')).toBeAttached();
    await expect(canvas).toBeFocused();
  });

  test('split action cell under hoverMode none: blur resets to primary, then Enter activates it once', async ({ page }) => {
    await page.goto('/#glide-native-cells');
    await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
    const canvas = sheetCanvas(page, 'breakdown');
    const hover = page.getByTestId('glide-native-cells-hover');
    await hover.getByRole('button', { name: 'None', exact: true }).click();

    await clickCell(page, 1, 'sceneNumber');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowRight');
    await expect(actionLive(page)).toHaveText('Remove scene 2, action 2 of 2');

    // Moving focus off the grid (to the hover Seg) blurs it: active resets to 0.
    await hover.getByRole('button', { name: 'None', exact: true }).click();
    await expect(actionLive(page)).toHaveText('Add scene after 2, action 1 of 2');

    await canvas.focus();
    await expect(canvas).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('glide-native-cells-clicks')).toHaveText('clicks: 1');
    await expect(page.getByTestId('glide-native-cells-rows')).toHaveText('61 scenes');
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('scene inserted after row');
    await expect(canvas).toBeFocused();
  });

  test('pointer click on a split segment syncs the active action; hover never changes it', async ({ page }) => {
    await page.goto('/#glide-native-cells');
    await page.getByTestId('glide-native-cells-zone').getByRole('button', { name: 'Single cells', exact: true }).click();
    const card = page.getByTestId('glide-native-single-group');
    await expect(card).toBeVisible();
    await card.scrollIntoViewIfNeeded();
    const canvas = page.locator('[data-glide-single-group] canvas').first();
    const live = page.locator('[data-glide-single-group] [data-glide-action-live]');
    const last = page.getByTestId('glide-native-single-group-last');
    const clicks = page.getByTestId('glide-native-single-group-clicks');

    const addPoint = await singleCellPoint(page, 'group', 0, 'value', 0, 2);
    await page.mouse.click(addPoint.x, addPoint.y);
    await expect(last).toHaveText('last: add');
    await expect(clicks).toHaveText('clicks: 1');
    await expect(live).toHaveText('Add, action 1 of 2');
    await expect(canvas).toBeFocused();

    // Hover over the other segment paints hover only; active stays on Add.
    const removePoint = await singleCellPoint(page, 'group', 0, 'value', 1, 2);
    await page.mouse.move(removePoint.x, removePoint.y);
    await expect(live).toHaveText('Add, action 1 of 2');
    await expect(clicks).toHaveText('clicks: 1');

    // Clicking Remove activates it AND syncs the active index to 1.
    await page.mouse.click(removePoint.x, removePoint.y);
    await expect(last).toHaveText('last: remove');
    await expect(clicks).toHaveText('clicks: 2');
    await expect(live).toHaveText('Remove, action 2 of 2');
    await expect(canvas).toBeFocused();

    // Enter now activates the synced second action, once, keeping focus.
    await page.keyboard.press('Enter');
    await expect(last).toHaveText('last: remove');
    await expect(clicks).toHaveText('clicks: 3');
    await expect(live).toHaveText('Remove, action 2 of 2');
    await expect(canvas).toBeFocused();
  });

  test('single-action glyph keeps Enter activation once under hoverMode none with no multi-action announcement', async ({ page }) => {
    await page.goto('/#glide-native-cells');
    await page.getByTestId('glide-native-cells-zone').getByRole('button', { name: 'Embedded', exact: true }).click();
    const crew = page.getByTestId('glide-native-crew-card');
    await expect(crew).toBeVisible();
    await page.getByTestId('glide-native-cells-hover').getByRole('button', { name: 'None', exact: true }).click();
    await crew.scrollIntoViewIfNeeded();
    const canvas = sheetCanvas(page, 'crew');
    const scope = page.locator('[data-glide-native-crew]');

    await clickCell(page, 0, 'call', 10);
    await expect(canvas).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(actionLive(page)).toHaveText('');
    await expect.poll(async () => scope.locator('#glide-cell-4-0').getAttribute('aria-description'))
      .toContain('Action: Remove JOHN DOE');

    await page.keyboard.press('Enter');
    await expect(page.getByTestId('glide-native-cells-clicks')).toHaveText('clicks: 1');
    await expect(page.getByTestId('glide-native-cells-rows')).toHaveText('2 crew');
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('removed JOHN DOE');
    await expect(actionLive(page)).toHaveText('');
    await expect(canvas).toBeFocused();
  });
});

/* Cast picker dismiss regression (RM-550): opening a filled Cast cell and
   leaving without choosing must cancel — never overwrite the stored value or
   count a commit. Run through mouse (desktop) and touch (iPad), for the
   writable keyboard-search mode and the read-only select-only mode. Explicit
   choice and the context-menu Clear still commit their real values. */
test.describe('Glide cast picker dismiss', () => {
  const pointerActivate = async (page: Page, hasTouch: boolean, x: number, y: number) => {
    if (hasTouch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
  };

  const cellPoint = async (page: Page, row: number, colKey: string, dx = 20): Promise<{ x: number; y: number }> => {
    const bounds = await stableNativePoint(page, 'cellBounds', row, colKey);
    return { x: bounds.x + Math.min(dx, bounds.width / 2), y: bounds.y + bounds.height / 2 };
  };

  async function openCastPicker(page: Page, hasTouch: boolean) {
    const lane = await stableNativePoint(page, 'chevronCenter', 0, 'cast');
    await pointerActivate(page, hasTouch, lane.x, lane.y);
    const overlay = await pickerOverlay(page);
    await expect(overlay).toBeVisible();
    await expect(page.locator('[data-search-panel]')).toBeVisible();
    return overlay;
  }

  async function expectNoPicker(page: Page) {
    await expect(page.locator('[data-search-panel]')).toHaveCount(0);
    await expect(await pickerOverlay(page)).toHaveCount(0);
  }

  async function chooseCast(page: Page, hasTouch: boolean, label: string) {
    const option = page.locator('[data-search-panel]').getByText(label, { exact: true }).first();
    await expect(option).toBeVisible();
    if (hasTouch) await option.tap();
    else await option.click();
  }

  async function clearCastCell(page: Page, hasTouch: boolean) {
    const point = await cellPoint(page, 0, 'cast', 20);
    if (!hasTouch) {
      await page.mouse.click(point.x, point.y, { button: 'right' });
    } else {
      // Select another cell first, then the Cast cell (a single tap selects an
      // unselected cell), then a stationary hold opens its context menu.
      const other = await cellPoint(page, 0, 'set', 20);
      await page.touchscreen.tap(other.x, other.y);
      await page.touchscreen.tap(point.x, point.y);
      await pace(page, 1100);
      await installSyntheticTouchDriver(page);
      const touch = await touchDriver(page);
      await touch.start([{ id: 1, ...point }]);
      await pace(page, 800);
      await touch.end([1]);
    }
    const menu = page.getByRole('menu');
    await expect(menu).toBeVisible();
    const clear = menu.getByRole('menuitem', { name: 'Clear', exact: true });
    await expect(clear).toBeVisible();
    if (hasTouch) await clear.tap();
    else await clear.click();
  }

  async function openOriginalCast(page: Page, hasTouch: boolean, mode: 'search' | 'select-only') {
    const overlay = await openCastPicker(page, hasTouch);
    const input = overlay.locator('input').first();
    await expect(input).toHaveValue('1. GEORGE');
    expect(await input.evaluate(el => (el as HTMLInputElement).readOnly)).toBe(mode === 'select-only');
    return overlay;
  }

  async function runDismissFlow(page: Page, hasTouch: boolean, mode: 'search' | 'select-only') {
    const status = page.getByTestId('glide-native-cells-status');
    const commits = page.getByTestId('glide-native-cells-commits');

    await openOriginalCast(page, hasTouch, mode);

    // Click/tap another cell without choosing: the original value and zero
    // commits must be preserved.
    const other = await cellPoint(page, 0, 'sceneNumber', 12);
    await pointerActivate(page, hasTouch, other.x, other.y);
    await expectNoPicker(page);
    await expect(status).toHaveText('no edits yet');
    await expect(commits).toHaveText('0 commits');

    // Reopen: the grid still stores the original value.
    let overlay = await openCastPicker(page, hasTouch);
    await expect(overlay.locator('input').first()).toHaveValue('1. GEORGE');

    // Click/tap outside the grid without choosing: still the original value,
    // still zero commits.
    const statusBox = (await status.boundingBox())!;
    await pointerActivate(page, hasTouch, statusBox.x + statusBox.width / 2, statusBox.y + statusBox.height / 2);
    await expectNoPicker(page);
    await expect(status).toHaveText('no edits yet');
    await expect(commits).toHaveText('0 commits');

    overlay = await openCastPicker(page, hasTouch);
    await expect(overlay.locator('input').first()).toHaveValue('1. GEORGE');
  }

  async function runExplicitChoiceAndClearFlow(page: Page, hasTouch: boolean, mode: 'search' | 'select-only') {
    const status = page.getByTestId('glide-native-cells-status');
    const commits = page.getByTestId('glide-native-cells-commits');

    await openOriginalCast(page, hasTouch, mode);

    // An explicit choice still commits once and persists.
    await chooseCast(page, hasTouch, '2. MARY');
    await expectNoPicker(page);
    await expect(status).toHaveText('cast → 2. MARY');
    await expect(commits).toHaveText('1 commit');
    let overlay = await openCastPicker(page, hasTouch);
    await expect(overlay.locator('input').first()).toHaveValue('2. MARY');
    await page.keyboard.press('Escape');
    await expectNoPicker(page);
    await expect(commits).toHaveText('1 commit');

    // Clearing the cell still commits the empty value once and persists.
    await clearCastCell(page, hasTouch);
    await expectNoPicker(page);
    await expect(status).toHaveText('cast → —');
    await expect(commits).toHaveText('2 commits');
    overlay = await openCastPicker(page, hasTouch);
    await expect(overlay.locator('input').first()).toHaveValue('');
    await page.keyboard.press('Escape');
    await expectNoPicker(page);
    await expect(commits).toHaveText('2 commits');
  }

  test('search mode: dismissing the original Cast picker without a choice keeps value and zero commits', async ({ page, hasTouch }) => {
    await page.goto('/#glide-native-cells');
    await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
    await expect(page.getByTestId('glide-native-cells-demo')).toHaveAttribute('data-picker-input-mode', 'search');
    await runDismissFlow(page, hasTouch, 'search');
  });

  test('search mode: explicit choice and Clear still commit once each', async ({ page, hasTouch }) => {
    await page.goto('/#glide-native-cells');
    await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
    await expect(page.getByTestId('glide-native-cells-demo')).toHaveAttribute('data-picker-input-mode', 'search');
    await runExplicitChoiceAndClearFlow(page, hasTouch, 'search');
  });

  test('select-only mode: dismissing the original Cast picker without a choice keeps value and zero commits', async ({ page, hasTouch }) => {
    await page.goto('/?pickerInputMode=select-only#glide-native-cells');
    await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
    await expect(page.getByTestId('glide-native-cells-demo')).toHaveAttribute('data-picker-input-mode', 'select-only');
    await runDismissFlow(page, hasTouch, 'select-only');
  });

  test('select-only mode: explicit choice and Clear still commit once each', async ({ page, hasTouch }) => {
    await page.goto('/?pickerInputMode=select-only#glide-native-cells');
    await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
    await expect(page.getByTestId('glide-native-cells-demo')).toHaveAttribute('data-picker-input-mode', 'select-only');
    await runExplicitChoiceAndClearFlow(page, hasTouch, 'select-only');
  });
});
