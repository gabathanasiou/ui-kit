import { test, expect, Page } from '@playwright/test';

/* Glide data grid — the playground's Data grid section.
   Interactive cells are canvas-native (painted pickers/glyphs + Glide's
   overlay editors), so these cases drive REAL pointer/touch events at points
   resolved from each sheet's own getCellBounds (window.__glideDemo) and assert
   the wiring the canvas hides: one-commit edits, keyboard focus, Escape cancel
   and the shared sheet APIs. Canvas painting itself is checked by eye. */

type DemoSheet = 'crew' | 'gallery' | 'layouts' | 'buttons';
type Point = { x: number; y: number };
type Bounds = Point & { width: number; height: number };
type DemoFn = 'cellBounds' | 'chevronCenter' | 'glyphCenter';

async function demoPoint(
  page: Page,
  fn: DemoFn,
  sheet: DemoSheet,
  row: number,
  colKey: string,
  ...rest: number[]
): Promise<Bounds> {
  const point = await page.evaluate(({ fn, sheet, row, colKey, rest }) => {
    const api = (window as unknown as { __glideDemo?: Record<string, (...args: unknown[]) => unknown> }).__glideDemo;
    if (!api?.[fn]) throw new Error(`no __glideDemo.${fn}`);
    return api[fn](sheet, row, colKey, ...rest) as Bounds | null;
  }, { fn, sheet, row, colKey, rest });
  if (!point) throw new Error(`${fn}(${sheet}, ${row}, ${colKey}) returned no point`);
  return point;
}

/** A point that stayed put across two polls (the canvas repaints a beat after
 *  React commits, and getCellBounds only answers for visible cells). */
async function stableDemoPoint(
  page: Page,
  fn: DemoFn,
  sheet: DemoSheet,
  row: number,
  colKey: string,
  ...rest: number[]
): Promise<Bounds> {
  let previous = '';
  let point: Bounds = { x: 0, y: 0, width: 0, height: 0 };
  await expect.poll(async () => {
    const next = await demoPoint(page, fn, sheet, row, colKey, ...rest);
    const key = `${next.x},${next.y},${next.width ?? ''},${next.height ?? ''}`;
    const stable = key === previous;
    previous = key;
    point = next;
    return stable;
  }, { timeout: 3000 }).toBe(true);
  return point;
}

async function demoCellCenter(page: Page, sheet: DemoSheet, row: number, colKey: string): Promise<Point> {
  const bounds = await stableDemoPoint(page, 'cellBounds', sheet, row, colKey);
  return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
}

const morphOverlay = (page: Page) => page.locator('[data-glide-overlay-layer] [data-morph-search]').first();

type Rgb = [number, number, number];

const colorDistance = (a: readonly number[], b: readonly number[]) =>
  Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Read one painted canvas pixel at a CSS-pixel point relative to the grid
 *  canvas (the backing store is device-pixel-ratio scaled). */
async function sampleGridPixel(page: Page, testId: string, x: number, y: number): Promise<Rgb> {
  return page.getByTestId(testId).locator('canvas').first().evaluate((canvas, pt) => {
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas has no 2d context');
    const px = Math.max(0, Math.min(canvas.width - 1, Math.round(pt.x * (canvas.width / rect.width))));
    const py = Math.max(0, Math.min(canvas.height - 1, Math.round(pt.y * (canvas.height / rect.height))));
    const d = ctx.getImageData(px, py, 1, 1).data;
    return [d[0], d[1], d[2]] as Rgb;
  }, { x, y });
}

test('table section header band matches the painted grid header in light and dark', async ({ page }) => {
  await page.goto('/#table-outline');
  const section = page.getByTestId('glide-outline-accounts');
  const band = section.locator('[data-glide-table-section-band="header"]');
  const grid = section.locator('[data-glide-outline-accounts]');
  const headerCanvas = grid.locator('canvas').nth(1);
  const sampleHeader = (): Promise<Rgb> => headerCanvas.evaluate(canvas => {
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('header canvas has no 2d context');
    const px = Math.min(canvas.width - 1, Math.round(40 * (canvas.width / rect.width)));
    const py = Math.min(canvas.height - 1, Math.round(10 * (canvas.height / rect.height)));
    const d = ctx.getImageData(px, py, 1, 1).data;
    return [d[0], d[1], d[2]] as Rgb;
  });
  const assertAligned = async (expected: Rgb) => {
    await section.scrollIntoViewIfNeeded();
    await expect.poll(async () => headerCanvas.boundingBox().then(box => box?.width ?? 0)).toBeGreaterThan(0);
    await expect.poll(() => band.evaluate(el => getComputedStyle(el).backgroundColor))
      .toBe(`rgb(${expected.join(', ')})`);
    await expect.poll(async () => colorDistance(await sampleHeader(), expected)).toBeLessThan(2);
  };

  await assertAligned([39, 39, 42]); // dark #27272a
  await page.evaluate(() => { location.hash = '#theme-lab'; });
  await page.getByTestId('theme-accent-blue').click();
  await page.getByTestId('theme-mode-light').click();
  await page.evaluate(() => { location.hash = '#table-outline'; });
  await assertAligned([255, 255, 255]); // light #ffffff
});

test.describe('Glide data grid', () => {
  test('crew card: the painted picker chevron opens the cell editor like a double click', async ({ page }) => {
    await page.goto('/#glide');
    const card = page.getByTestId('glide-crew-card');
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator('[data-glide-dom-cell]')).toHaveCount(0);

    const chevron = await stableDemoPoint(page, 'chevronCenter', 'crew', 0, 'person');
    await page.mouse.click(chevron.x, chevron.y);
    // The overlay editor is the double-click path: seeded with the current
    // name, with the kit picker panel under it.
    const overlay = page.locator('[data-glide-overlay-layer] [data-picker-field]').first();
    await expect(overlay.locator('input')).toHaveValue('JOHN DOE');
    const panel = page.locator('[data-search-panel]');
    await expect(panel).toBeVisible();
    await panel.getByText('MAKIS GOUDOUMIS', { exact: true }).first().click();

    await expect(page.getByTestId('glide-crew-status')).toHaveText('1 cell in one commit');
    await expect(page.getByTestId('glide-crew-commits')).toHaveText('1 commits');

    // The painted trash glyph removes its row in ONE commit; Undo restores it.
    const trash = await stableDemoPoint(page, 'glyphCenter', 'crew', 1, 'actions');
    await page.mouse.click(trash.x, trash.y);
    await expect(page.getByTestId('glide-crew-status')).toHaveText('row removed');
    await expect(page.getByTestId('glide-crew-commits')).toHaveText('2 commits');
    await page.getByTestId('glide-crew-undo').click();
    await expect(page.getByTestId('glide-crew-status')).toHaveText('undone');
  });

  test('Enter and pointer click activate a painted glyph button and keep canvas focus', async ({ page }) => {
    await page.goto('/#glide');
    const card = page.getByTestId('glide-gallery');
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator('[data-glide-dom-cell]')).toHaveCount(0);
    const gallery = page.locator('[data-glide-gallery-sheet] canvas').first();
    await expect(gallery).toBeVisible();
    const start = await demoCellCenter(page, 'gallery', 0, 'kind');
    await page.mouse.click(start.x, start.y);
    // The click must land before the arrow keys: the canvas takes focus on
    // mousedown, and a key pressed in between is swallowed (one lost step).
    await expect(gallery).toBeFocused();
    for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('glide-gallery-clicks')).toHaveText('clicks: 1');
    await expect(page.getByTestId('glide-gallery-last')).toHaveText('last: row 1 · Approve');
    // The action fires, but focus stays on the canvas: no DOM focus ring,
    // the selection rectangle stays put.
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('CANVAS');

    // A real pointer click on another painted glyph fires directly too.
    const glyph = await stableDemoPoint(page, 'glyphCenter', 'gallery', 3, 'button');
    await page.mouse.click(glyph.x, glyph.y);
    await expect(page.getByTestId('glide-gallery-clicks')).toHaveText('clicks: 2');
    await expect(page.getByTestId('glide-gallery-last')).toHaveText('last: row 4 · Delete');
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('CANVAS');
  });

  test('row layouts: painted action group, morph field and picker lane work without DOM cells', async ({ page }) => {
    await page.goto('/#glide');
    const card = page.getByTestId('glide-layouts');
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator('[data-glide-dom-cell]')).toHaveCount(0);

    // One painted group cell carries three independently clickable segments.
    const approve = await stableDemoPoint(page, 'glyphCenter', 'layouts', 0, 'actions', 0, 3);
    await page.mouse.click(approve.x, approve.y);
    await expect(page.getByTestId('glide-layout-status')).toHaveText('last: approved row 1');
    const hold = await stableDemoPoint(page, 'glyphCenter', 'layouts', 0, 'actions', 1, 3);
    await page.mouse.click(hold.x, hold.y);
    await expect(page.getByTestId('glide-layout-status')).toHaveText('last: held row 1');

    // The morph field cell opens the real kit search field in the overlay editor.
    const searchCell = await demoCellCenter(page, 'layouts', 1, 'field');
    await page.mouse.click(searchCell.x, searchCell.y);
    const overlay = morphOverlay(page);
    await expect(overlay).toBeVisible();
    await expect(overlay).toHaveAttribute('data-expanded', 'true');
    const input = overlay.locator('[data-morph-search-input]');
    await expect(input).toBeFocused();
    await input.fill('diner');
    await page.keyboard.press('Enter');
    await expect(morphOverlay(page)).toHaveCount(0);
    await expect(page.getByTestId('glide-layout-status')).toHaveText('last: search “diner”');

    // The painted picker lane opens the selected column's own select editor.
    const picker = await stableDemoPoint(page, 'chevronCenter', 'layouts', 2, 'picker');
    await page.mouse.click(picker.x, picker.y);
    const panel = page.locator('[data-search-panel]');
    await expect(panel).toBeVisible();
    await panel.getByText('Camera', { exact: true }).first().click();
    await expect(page.getByTestId('glide-layout-status')).toHaveText('last: assigned Camera');

    // Row-specific select editor (mode) reuses the same painted lane.
    const mode = await stableDemoPoint(page, 'chevronCenter', 'layouts', 3, 'picker');
    await page.mouse.click(mode.x, mode.y);
    await expect(panel).toBeVisible();
    await panel.getByText('Night', { exact: true }).first().click();
    await expect(page.getByTestId('glide-layout-status')).toHaveText('last: mode night');
  });

  test('field cells: morph-to-search opens in the overlay editor and submits in place', async ({ page }) => {
    await page.goto('/#glide');
    const card = page.getByTestId('glide-buttons');
    await card.scrollIntoViewIfNeeded();

    // Painted action cell: a real click fires the glyph directly.
    const glyph = await stableDemoPoint(page, 'glyphCenter', 'buttons', 0, 'drawn');
    await page.mouse.click(glyph.x, glyph.y);
    await expect(page.getByTestId('glide-buttons-status')).toHaveText('last: clicked Approve');

    const cell = await demoCellCenter(page, 'buttons', 0, 'search');
    await page.mouse.click(cell.x, cell.y);
    const root = morphOverlay(page);
    await expect(root).toBeVisible();
    await expect(root).toHaveAttribute('data-expanded', 'true');
    const input = root.locator('[data-morph-search-input]');
    await expect(input).toBeFocused();
    await input.fill('diner');
    await page.keyboard.press('Enter');

    await expect(morphOverlay(page)).toHaveCount(0);
    await expect(page.getByTestId('glide-buttons-status')).toHaveText('last: search “diner”');

    // Reopening shows the committed value; Escape cancels without committing.
    const again = await demoCellCenter(page, 'buttons', 0, 'search');
    await page.mouse.click(again.x, again.y);
    await expect(root).toBeVisible();
    await expect(root.locator('[data-morph-search-input]')).toHaveValue('diner');
    await page.keyboard.press('Escape');
    await expect(morphOverlay(page)).toHaveCount(0);
    await expect(page.getByTestId('glide-buttons-status')).toHaveText('last: search “diner”');
  });

  test('breakdown: the frozen Scene # still opens its editor after scrolling sideways', async ({ page }) => {
    await page.goto('/#breakdown');
    const canvas = page.locator('[data-glide-breakdown-sheet] canvas').first();
    await canvas.scrollIntoViewIfNeeded();
    const box = await canvas.boundingBox();
    if (!box) throw new Error('no breakdown canvas');

    // Scroll the sheet far enough that Scene # would be long gone if it were
    // not frozen (marker gutter 44 + actions 36, then Scene #).
    const scroller = page.locator('[data-glide-breakdown-sheet] .dvn-scroller');
    await scroller.evaluate(el => { el.scrollLeft = 600; });
    await expect.poll(() => scroller.evaluate(el => el.scrollLeft)).toBe(600);

    await page.mouse.dblclick(box.x + 44 + 36 + 30, box.y + 34 + 17);
    // The editor opens on the FROZEN cell: its value is the first scene number.
    await expect(page.locator('[data-glide-overlay-layer] textarea').first()).toHaveValue('1');
    await page.keyboard.press('Escape');
  });

  test('breakdown: painted headers cycle the sort and update the header and row order', async ({ page }) => {
    await page.goto('/#breakdown');
    const canvas = page.locator('[data-glide-breakdown-sheet] canvas').first();
    await canvas.scrollIntoViewIfNeeded();
    const box = await canvas.boundingBox();
    if (!box) throw new Error('no breakdown canvas');
    const headers = page.locator('[role="columnheader"]');
    const firstAction = page.locator('[role="gridcell"]').filter({ hasText: /^Remove scene / }).first();
    // Painted Pages header: marker gutter 44 + Actions 36 + Scene # 68, then Pages 78 wide.
    const pagesX = box.x + 44 + 36 + 68 + 39;
    const headerY = box.y + 17;
    const clickPages = () => page.mouse.click(pagesX, headerY);

    await expect(headers.filter({ hasText: /^PAGES$/ })).toHaveCount(1);
    await expect(firstAction).toHaveText('Remove scene 1');

    await clickPages();
    await expect(headers.filter({ hasText: 'PAGES ↑' })).toHaveCount(1);
    await expect(firstAction).toHaveText('Remove scene 28');

    await clickPages();
    await expect(headers.filter({ hasText: 'PAGES ↓' })).toHaveCount(1);
    await expect(firstAction).toHaveText('Remove scene 1');

    await clickPages();
    await expect(headers.filter({ hasText: /^PAGES$/ })).toHaveCount(1);
    await expect(firstAction).toHaveText('Remove scene 1');
  });

  test('breakdown: painted row actions hit the scrolled row and Undo restores it', async ({ page }) => {
    await page.goto('/#breakdown');
    await expect(page.locator('[data-glide-dom-cell]')).toHaveCount(0);
    await expect(page.locator('[data-glide-dom-header]')).toHaveCount(0);
    // Frozen columns off: the painted Actions control lives in the scrolling band.
    await page.getByTestId('breakdown-freeze').getByRole('button', { name: 'Off', exact: true }).click();
    const canvas = page.locator('[data-glide-breakdown-sheet] canvas').first();
    await canvas.scrollIntoViewIfNeeded();
    const box = await canvas.boundingBox();
    if (!box) throw new Error('no breakdown canvas');
    const scroller = page.locator('[data-glide-breakdown-sheet] .dvn-scroller');

    // Scripted fling: advance several frames, then settle on row 3.
    await page.evaluate(async () => {
      const s = document.querySelector<HTMLElement>('[data-glide-breakdown-sheet] .dvn-scroller');
      if (!s) throw new Error('grid not ready');
      const frame = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      for (let step = 1; step <= 8; step++) {
        s.scrollTop = step * 8;
        await frame();
      }
      s.scrollTop = 102;
    });
    await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBe(102);
    /* Let the grid's scroll state paint at the settled offset before clicking. */
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));

    const count = page.getByTestId('breakdown-scene-count');
    const start = Number((await count.textContent())?.match(/\d+/)?.[0]);
    // Marker gutter 44 + painted Actions column 36 (centred); header 34 + row half.
    await page.mouse.click(box.x + 44 + 18, box.y + 34 + 17);
    await expect(count).toHaveText(`${start - 1} scenes`);
    await expect(page.getByTestId('breakdown-status')).toHaveText('scene 3 removed');
    await expect(page.getByTestId('breakdown-commits')).toHaveText('1 commit');

    await page.getByTestId('breakdown-undo').click();
    await expect(count).toHaveText(`${start} scenes`);
    await expect(page.getByTestId('breakdown-status')).toHaveText('undone');
  });

  test('breakdown: it is a full page, and Back returns to the showroom', async ({ page }) => {
    await page.goto('/#breakdown');
    await expect(page.getByTestId('glide-breakdown-demo')).toBeVisible();
    // Full page = the showroom chrome is gone, not just scrolled away.
    await expect(page.locator('.pg-topbar')).toHaveCount(0);
    await expect(page.locator('.pg-nav')).toHaveCount(0);

    await page.getByTestId('breakdown-back').click();
    await expect(page.locator('.pg-topbar')).toBeVisible();
    await expect(page).toHaveURL(/#glide$/);
  });

  test('breakdown: Scene colours toggle paints rows, keeps the gutter neutral, and works in light + dark', async ({ page }) => {
    const GUTTER = { x: 8, y: (row: number) => 34 + row * 34 + 17 };
    const SET_X = 600;
    const sample = async (x: number, y: number): Promise<Rgb> =>
      page.getByTestId('glide-breakdown-demo').evaluate((root, pt) => {
        const canvas = [...root.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0];
        const rect = canvas.getBoundingClientRect();
        const ctx = canvas.getContext('2d')!;
        const px = Math.max(0, Math.min(canvas.width - 1, Math.round(pt.x * (canvas.width / rect.width))));
        const py = Math.max(0, Math.min(canvas.height - 1, Math.round(pt.y * (canvas.height / rect.height))));
        const d = ctx.getImageData(px, py, 1, 1).data;
        return [d[0], d[1], d[2]] as Rgb;
      }, { x, y });
    const near = (a: readonly number[], b: readonly number[]) => colorDistance(a, b) < 3;

    for (const mode of ['dark', 'light'] as const) {
      await page.goto('/#theme-lab');
      await page.getByTestId(`theme-mode-${mode}`).click();
      await page.evaluate(() => { location.hash = 'breakdown'; });
      const demo = page.getByTestId('glide-breakdown-demo');
      await expect(demo).toBeVisible();
      await expect(demo).toHaveAttribute('data-scene-colours', 'true');
      const toggle = page.getByTestId('breakdown-scene-colours');
      await expect(toggle).toHaveAttribute('aria-pressed', 'true');
      await expect(toggle).toHaveAccessibleName('Scene colours: on');

      const gutterBg: Rgb = mode === 'dark' ? [24, 24, 27] : [255, 255, 255]; // #18181b / #ffffff
      const editableBg: Rgb = mode === 'dark' ? [39, 39, 42] : [239, 246, 255]; // #27272a / #eff6ff
      const rows: { row: number; bg: Rgb }[] = [
        { row: 2, bg: [215, 218, 80] }, // EXT DAY #d7da50 (light row)
        { row: 4, bg: [65, 163, 26] }, // INT NIGHT #41a31a (dark row, white text)
        { row: 5, bg: [0, 92, 147] }, // EXT NIGHT #005c93 (dark row, white text)
      ];
      for (const { row, bg } of rows) {
        await expect.poll(async () => near(await sample(SET_X, GUTTER.y(row)), bg)).toBe(true);
        await expect.poll(async () => near(await sample(GUTTER.x, GUTTER.y(row)), gutterBg)).toBe(true);
      }

      // Hover deepens only the data cell to the medium wash; gutter stays neutral.
      if (test.info().project.name === 'desktop') {
        const canvas = page.locator('[data-glide-breakdown-sheet] canvas').first();
        const box = (await canvas.boundingBox())!;
        await page.mouse.move(box.x + SET_X, box.y + GUTTER.y(2));
        await expect.poll(async () => near(await sample(SET_X, GUTTER.y(2)), [189, 192, 70])).toBe(true);
        await expect.poll(async () => near(await sample(GUTTER.x, GUTTER.y(2)), gutterBg)).toBe(true);
        await page.mouse.move(0, 0);
      }

      // Off: rows fall back to the editable role surface; gutter stays neutral.
      await toggle.click();
      await expect(demo).toHaveAttribute('data-scene-colours', 'false');
      await expect(toggle).toHaveAttribute('aria-pressed', 'false');
      await expect(toggle).toHaveAccessibleName('Scene colours: off');
      for (const { row } of rows) {
        await expect.poll(async () => near(await sample(SET_X, GUTTER.y(row)), editableBg)).toBe(true);
        await expect.poll(async () => near(await sample(GUTTER.x, GUTTER.y(row)), gutterBg)).toBe(true);
      }

      // Back on via the keyboard (Enter activates the kit Button).
      await toggle.focus();
      await page.keyboard.press('Enter');
      await expect(demo).toHaveAttribute('data-scene-colours', 'true');
      await expect.poll(async () => near(await sample(SET_X, GUTTER.y(2)), [215, 218, 80])).toBe(true);
    }
  });

  test('breakdown: Add scene and Undo each land as ONE commit', async ({ page }) => {
    await page.goto('/#breakdown');
    const count = page.getByTestId('breakdown-scene-count');
    const start = Number((await count.textContent())?.match(/\d+/)?.[0]);
    const add = page.getByTestId('breakdown-add-scene');
    const scroller = page.locator('[data-glide-breakdown-sheet] .dvn-scroller');
    await add.scrollIntoViewIfNeeded();

    await add.click();
    await expect(count).toHaveText(`${start + 1} scenes`);
    await expect(page.getByTestId('breakdown-commits')).toHaveText('1 commit');

    // The appended row is painted like every other row: its action cell shows
    // up in the ARIA mirror once scrolled into view, with no DOM row or overlay.
    await scroller.evaluate(el => { el.scrollTop = el.scrollHeight; });
    await expect(page.locator('[data-glide-dom-cell]')).toHaveCount(0);
    const added = (await page.getByTestId('breakdown-status').textContent())?.match(/scene (\S+) added/)?.[1];
    expect(added).toBeTruthy();
    await expect(page.locator('[role="gridcell"]').filter({ hasText: `Remove scene ${added}` })).toHaveCount(1);

    await page.getByTestId('breakdown-undo').click();
    await expect(count).toHaveText(`${start} scenes`);
    await expect(page.locator('[role="gridcell"]').filter({ hasText: `Remove scene ${added}` })).toHaveCount(0);
  });

  test('colored cells: deliberate tints wash on selection while role surfaces and default cells keep the opaque accentLight tint', async ({ page }) => {
    await page.goto('/#glide');
    // The specimen is fixed-width (`scrollable`): Value (110px, deliberate
    // purple tint via withGlideCellTint), Editable (110px, plain editable —
    // GlideSheet stamps its automatic editableBg role surface with the
    // glideRoleBg marker) and Default (110px, static default-bg cell), with a
    // 28px header and 32px row. Sample the cell body clear of text, border
    // lines, the 1px focus ring and the bottom-right fill handle.
    const PURPLE = { x: 96, y: 44 };
    const EDITABLE = { x: 206, y: 44 };
    const DEFAULT = { x: 316, y: 44 };
    const cases: { testId: string; tint: Rgb; wash: Rgb; roleBg: Rgb; slab: Rgb }[] = [
      {
        testId: 'glide-colored-light',
        tint: [245, 243, 255], // #f5f3ff custom purple
        wash: [240, 241, 255], // 18% #dbeafe accentLight over the purple
        roleBg: [239, 246, 255], // #eff6ff editable role surface (unselected)
        slab: [219, 234, 254], // #dbeafe opaque selection tint (default cells)
      },
      {
        testId: 'glide-colored-dark',
        tint: [35, 29, 51], // #231d33 custom purple
        wash: [40, 35, 54], // 18% #3f3f46 accentLight over the purple
        roleBg: [39, 39, 42], // #27272a editable role surface (unselected)
        slab: [63, 63, 70], // #3f3f46 opaque selection tint (default cells)
      },
    ];
    for (const c of cases) {
      const canvas = page.getByTestId(c.testId).locator('canvas').first();
      await canvas.scrollIntoViewIfNeeded();
      await expect.poll(async () => colorDistance(await sampleGridPixel(page, c.testId, PURPLE.x, PURPLE.y), c.tint)).toBeLessThan(3);
      await expect.poll(async () => colorDistance(await sampleGridPixel(page, c.testId, EDITABLE.x, EDITABLE.y), c.roleBg)).toBeLessThan(3);
      const box = await canvas.boundingBox();
      if (!box) throw new Error(`no canvas for ${c.testId}`);

      // Select the deliberately tinted cell: its own purple stays visible under the wash.
      await page.mouse.click(box.x + PURPLE.x, box.y + PURPLE.y);
      await page.mouse.move(0, 0);
      await expect.poll(async () => colorDistance(await sampleGridPixel(page, c.testId, PURPLE.x, PURPLE.y), c.wash)).toBeLessThan(3);
      const purpleSelected = await sampleGridPixel(page, c.testId, PURPLE.x, PURPLE.y);
      // Clearly NOT the flat opaque grey/blue selection slab, and still much
      // closer to the cell's tinted background than to that slab.
      expect(colorDistance(purpleSelected, c.slab)).toBeGreaterThan(15);
      expect(colorDistance(purpleSelected, c.tint)).toBeLessThan(colorDistance(purpleSelected, c.slab));
      // Purple hue survives: blue-dominant over red/green (the slab's blue
      // dominance is far larger: 35 in light; the wash stays subtle).
      expect(purpleSelected[2]).toBeGreaterThan(purpleSelected[0]);
      expect(purpleSelected[2]).toBeGreaterThan(purpleSelected[1]);
      expect(purpleSelected[2] - purpleSelected[0]).toBeLessThan(25);

      // Select the plain editable role-surface cell: the glideRoleBg marker
      // keeps the legacy opaque accentLight tint both while hovered and after
      // the pointer leaves (no wash over editableBg / editableHoverBg).
      await page.mouse.click(box.x + EDITABLE.x, box.y + EDITABLE.y);
      await expect.poll(async () => colorDistance(await sampleGridPixel(page, c.testId, EDITABLE.x, EDITABLE.y), c.slab)).toBeLessThan(2);
      await page.mouse.move(0, 0);
      await expect.poll(async () => colorDistance(await sampleGridPixel(page, c.testId, EDITABLE.x, EDITABLE.y), c.slab)).toBeLessThan(2);

      // Select the normal default-bg cell: it also keeps the opaque tint.
      await page.mouse.click(box.x + DEFAULT.x, box.y + DEFAULT.y);
      await page.mouse.move(0, 0);
      await expect.poll(async () => colorDistance(await sampleGridPixel(page, c.testId, DEFAULT.x, DEFAULT.y), c.slab)).toBeLessThan(2);
      // The tinted cell is unselected again — its own purple back untouched —
      // and the unselected editable cell is back on its editableBg surface.
      await expect.poll(async () => colorDistance(await sampleGridPixel(page, c.testId, PURPLE.x, PURPLE.y), c.tint)).toBeLessThan(3);
      await expect.poll(async () => colorDistance(await sampleGridPixel(page, c.testId, EDITABLE.x, EDITABLE.y), c.roleBg)).toBeLessThan(3);
    }

    // Hovering the Roles ACTION trash cell used to leave its top/left red
    // edge behind when the pointer left: damage repaint must restore every
    // painted pixel (and its gridlines) exactly, in both modes.
    await test.step('Roles action hover damage clears edge-to-edge in light + dark', async () => {
      for (const mode of ['dark', 'light'] as const) {
        await page.goto('/#theme-lab');
        await page.getByTestId(`theme-mode-${mode}`).click();
        await page.evaluate(() => { location.hash = 'glide'; });
        const roles = page.getByTestId('glide-roles-demo');
        await expect(roles).toBeVisible();
        await roles.scrollIntoViewIfNeeded();
        const canvas = page.locator('[data-glide-roles-sheet] canvas').first();
        await canvas.scrollIntoViewIfNeeded();
        const box = await canvas.boundingBox();
        if (!box) throw new Error('no Roles canvas');
        // Sample just inside the right edge, clear of the trash icon.
        const x = box.width - 8;
        const top = 32 + 34;
        const sample = (y: number) => sampleGridPixel(page, 'glide-roles-demo', x, y);
        await page.mouse.move(0, 0);
        const border = await sample(top);
        const body = await sample(top + 17);
        await page.mouse.move(box.x + x, box.y + top + 17);
        await expect.poll(() => sample(top + 17)).not.toEqual(body);
        expect(await sample(top)).toEqual(border);
        await page.mouse.move(0, 0);
        await expect.poll(() => sample(top + 17)).toEqual(body);
        expect(await sample(top)).toEqual(border);
      }
    });
  });

  test('field cells: the create/text box opens in the overlay editor and submits in place', async ({ page }) => {
    await page.goto('/#glide');
    const card = page.getByTestId('glide-buttons');
    await card.scrollIntoViewIfNeeded();
    const cell = await demoCellCenter(page, 'buttons', 1, 'add');
    await page.mouse.click(cell.x, cell.y);
    const root = morphOverlay(page);
    await expect(root).toBeVisible();
    const input = root.locator('[data-morph-search-input]');
    await expect(input).toBeFocused();
    await input.fill('Camera');
    await page.keyboard.press('Enter');

    await expect(morphOverlay(page)).toHaveCount(0);
    await expect(page.getByTestId('glide-buttons-status')).toHaveText('last: added “Camera”');

    // The committed value is painted into the cell's next trigger face.
    const again = await demoCellCenter(page, 'buttons', 1, 'add');
    await page.mouse.click(again.x, again.y);
    await expect(morphOverlay(page)).toBeVisible();
    await expect(morphOverlay(page).locator('[data-morph-search-input]')).toHaveValue('Camera');
    await page.keyboard.press('Escape');
    await expect(morphOverlay(page)).toHaveCount(0);
  });

  test('column manager: merged Columns page (zones, checkboxes, hidden rows, drag, keyboard, Escape)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/#glide');
    const viewButton = page.getByRole('button', { name: /^View columns/ });
    await expect(viewButton).toHaveAttribute('aria-label', 'View columns');
    await viewButton.click();
    await expect(page.getByRole('menuitem', { name: 'Manage columns…' })).toBeVisible();
    // Presets are grouped in ONE kit submenu; the outer trigger label is stable.
    const columnViews = page.getByRole('menuitem', { name: 'Column views' });
    await expect(columnViews).toBeVisible();
    await columnViews.click();
    const allPreset = page.getByRole('menuitem', { name: 'All columns', exact: true });
    await expect(allPreset).toBeVisible();
    await expect(allPreset).toHaveClass(/ui-item-selected/);
    await expect(viewButton).toHaveAttribute('aria-label', 'View columns');
    await page.getByText('ui-kit playground — component zoo').first().click();
    await expect(page.getByRole('menuitem', { name: 'Manage columns…' })).toHaveCount(0);

    await viewButton.click();
    await page.getByRole('menuitem', { name: 'Manage columns…' }).click();
    const dialog = page.getByRole('dialog', { name: 'Columns' });
    await expect(dialog).toBeVisible();
    // ONE Columns dialog: no tabs, no always-visible save-preset form.
    await expect(dialog.getByRole('tab')).toHaveCount(0);
    await expect(dialog.locator('[data-glide-save-preset]')).toHaveCount(0);
    await expect(dialog.locator('[data-glide-preset-name]')).toHaveCount(0);
    // Calm compact View row with the current-view trigger (actually active All).
    await expect(dialog.locator('[data-glide-manager-view]')).toContainText('View');
    await expect(dialog.getByRole('button', { name: 'Current view: All columns' })).toBeVisible();
    const order = async () => dialog.locator('[data-glide-order-row]').evaluateAll(els => els.map(el => el.getAttribute('data-glide-order-row')));
    await expect.poll(order).toEqual(['id', 'scene', 'description', 'set', 'cast', 'props', 'notes']);

    // Grouped zones: locked/pinned rows have no grip and no checkbox; no arrow buttons remain.
    await expect(dialog.locator('[data-glide-zone="locked"]')).toHaveText('Always');
    await expect(dialog.locator('[data-glide-zone="rest"]')).toHaveText('Columns');
    const lockedRow = dialog.locator('[data-glide-order-row="id"]');
    await expect(lockedRow).toContainText('Pinned');
    await expect(lockedRow.locator('[data-drag-grip]')).toHaveCount(0);
    await expect(lockedRow.locator('input[type="checkbox"]')).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: /^Move .* (up|down)$/ })).toHaveCount(0);

    // Visibility checkbox hides a row in place (still listed muted) and shows it again.
    const notesRow = dialog.locator('[data-glide-order-row="notes"]');
    await notesRow.locator('label').click();
    await expect(notesRow).toHaveAttribute('data-column-visible', 'false');
    await expect(notesRow).toContainText('Hidden');
    await expect.poll(order).toEqual(['id', 'scene', 'description', 'set', 'cast', 'props', 'notes']);
    await expect(page.locator('[data-glide-demo-column="notes"]')).toHaveCount(0);
    await notesRow.locator('label').click();
    await expect(notesRow).toHaveAttribute('data-column-visible', 'true');
    await expect(page.locator('[data-glide-demo-column="notes"]')).toHaveCount(1);

    // Search includes hidden matches inline; no obsolete Reveal flow.
    await notesRow.locator('label').click();
    const search = dialog.locator('[data-glide-column-search]');
    await search.fill('Notes');
    await expect(dialog.locator('[data-glide-order-row]')).toHaveCount(1);
    await expect(notesRow).toHaveAttribute('data-column-visible', 'false');
    await expect(dialog.getByRole('button', { name: /Reveal/ })).toHaveCount(0);
    await notesRow.locator('label').click();
    await expect(notesRow).toHaveAttribute('data-column-visible', 'true');
    await expect(page.locator('[data-glide-demo-column="notes"]')).toHaveCount(1);
    await search.fill('');
    await expect.poll(order).toEqual(['id', 'scene', 'description', 'set', 'cast', 'props', 'notes']);

    // Show all columns restores hides.
    await notesRow.locator('label').click();
    await expect(notesRow).toHaveAttribute('data-column-visible', 'false');
    await dialog.getByRole('button', { name: 'Show all columns' }).click();
    await expect(notesRow).toHaveAttribute('data-column-visible', 'true');

    const dragOnto = async (label: string, targetKey: string, hold = false) => {
      const grip = dialog.getByRole('button', { name: `Drag ${label} to reorder` });
      await grip.scrollIntoViewIfNeeded();
      const from = await grip.boundingBox();
      const target = await dialog.locator(`[data-glide-order-row="${targetKey}"]`).boundingBox();
      if (!from || !target) throw new Error('missing drag geometry');
      await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
      await page.mouse.down();
      await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2, { steps: 8 });
      if (!hold) await page.mouse.up();
    };

    // Freeze Description -> Frozen zone between Always and Columns.
    await dialog.getByRole('button', { name: 'Freeze Description' }).click();
    await expect.poll(order).toEqual(['id', 'description', 'scene', 'set', 'cast', 'props', 'notes']);
    await expect(dialog.locator('[data-glide-zone="frozen"]')).toHaveText('Frozen');
    // A frozen row dropped over a rest row never crosses the zone boundary.
    await dragOnto('Description', 'cast');
    await expect.poll(order).toEqual(['id', 'description', 'scene', 'set', 'cast', 'props', 'notes']);

    // Single drop reorders within the rest zone.
    await dragOnto('Props', 'set');
    await expect.poll(order).toEqual(['id', 'description', 'scene', 'props', 'set', 'cast', 'notes']);

    // Escape cancels an active drag without committing and keeps the modal open.
    await dragOnto('Notes', 'scene', true);
    await expect(dialog.locator('[data-glide-order-row="notes"]')).toHaveAttribute('data-dragging', 'true');
    await page.keyboard.press('Escape');
    await expect(dialog.locator('[data-glide-order-row="notes"]')).not.toHaveAttribute('data-dragging', 'true');
    await expect(dialog).toBeVisible();
    await page.mouse.up();
    await expect.poll(order).toEqual(['id', 'description', 'scene', 'props', 'set', 'cast', 'notes']);

    // Arrow keys on the focused grip move one step (focus stays).
    await dialog.getByRole('button', { name: 'Drag Notes to reorder' }).focus();
    await page.keyboard.press('ArrowUp');
    await expect.poll(order).toEqual(['id', 'description', 'scene', 'props', 'set', 'notes', 'cast']);
    await expect(dialog.getByRole('button', { name: 'Drag Notes to reorder' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect.poll(order).toEqual(['id', 'description', 'scene', 'props', 'set', 'cast', 'notes']);

    // Hidden ordering: hide Cast (stays in place), drag Notes onto Scene (rest
    // includes hidden Cast), then drag the hidden Cast row itself — visibility stays off.
    await dialog.locator('[data-glide-order-row="cast"] label').click();
    await expect(dialog.locator('[data-glide-order-row="cast"]')).toHaveAttribute('data-column-visible', 'false');
    await expect.poll(order).toEqual(['id', 'description', 'scene', 'props', 'set', 'cast', 'notes']);
    await dragOnto('Notes', 'scene');
    await expect.poll(order).toEqual(['id', 'description', 'notes', 'scene', 'props', 'set', 'cast']);
    await dragOnto('Cast', 'scene');
    await expect.poll(order).toEqual(['id', 'description', 'notes', 'cast', 'scene', 'props', 'set']);
    await expect(dialog.locator('[data-glide-order-row="cast"]')).toHaveAttribute('data-column-visible', 'false');
    await dialog.locator('[data-glide-order-row="cast"] label').click();
    await expect(dialog.locator('[data-glide-order-row="cast"]')).toHaveAttribute('data-column-visible', 'true');
    await expect.poll(order).toEqual(['id', 'description', 'notes', 'cast', 'scene', 'props', 'set']);
  });

  test('column manager: one Columns dialog with ItemManagerDropdown views, protected built-ins and inline validation', async ({ page }) => {
    await page.goto('/#glide');
    const viewButton = page.getByRole('button', { name: /^View columns/ });
    await viewButton.click();
    await page.getByRole('menuitem', { name: 'Manage columns…' }).click();
    const dialog = page.getByRole('dialog', { name: 'Columns' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('tab')).toHaveCount(0);
    await expect(dialog.locator('[data-glide-save-preset]')).toHaveCount(0);
    await expect(dialog.locator('[data-glide-preset-name]')).toHaveCount(0);

    // Current view trigger reads All columns only while All is actually active.
    const currentView = dialog.getByRole('button', { name: /^Current view:/ });
    await expect(currentView).toHaveAccessibleName('Current view: All columns');
    await currentView.click();
    const menu = page.getByRole('menu');
    await expect(menu).toBeVisible();
    await expect(menu).toContainText('Column views');
    // Built-ins (kit All + host Essential) are selectable but expose no
    // rename/duplicate/delete actions (no inert controls).
    await expect(page.locator('[data-im-row="all"]')).toBeVisible();
    await expect(page.locator('[data-im-row="builtin-essential"]')).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /^(Rename|Duplicate|Delete) / })).toHaveCount(0);

    // Personal create from the current layout via compact inline naming:
    // reserved (kit + host built-in) and duplicate names stay in the editor.
    await page.getByRole('menuitem', { name: 'New view' }).click();
    const newInput = page.getByRole('textbox', { name: 'Name new view' });
    await expect(newInput).toBeVisible();
    await newInput.fill('All columns');
    await page.getByRole('menuitem', { name: 'Create view' }).click();
    await expect(page.getByRole('alert')).toContainText('reserved');
    await expect(newInput).toBeVisible();
    await newInput.fill('Essential');
    await page.getByRole('menuitem', { name: 'Create view' }).click();
    await expect(page.getByRole('alert')).toContainText('reserved');
    await expect(newInput).toBeVisible();
    await newInput.fill('Booking');
    await page.getByRole('menuitem', { name: 'Create view' }).click();
    await expect(newInput).toHaveCount(0);
    const bookingRow = page.locator('[data-im-row]').filter({ hasText: 'Booking' });
    await expect(bookingRow).toHaveCount(1);
    await expect(bookingRow.getByRole('menuitem', { name: 'Rename Booking' })).toBeVisible();
    await expect(bookingRow.getByRole('menuitem', { name: 'Delete Booking' })).toBeVisible();
    // Duplicate is unsupported for column views: no fake duplicate action.
    await expect(bookingRow.getByRole('menuitem', { name: /^Duplicate / })).toHaveCount(0);

    // Creating with an existing personal name is refused (no accidental overwrite).
    await page.getByRole('menuitem', { name: 'New view' }).click();
    const duplicateInput = page.getByRole('textbox', { name: 'Name new view' });
    await duplicateInput.fill('booking');
    await page.getByRole('menuitem', { name: 'Create view' }).click();
    await expect(page.getByRole('alert')).toContainText('already exists');
    await expect(duplicateInput).toBeVisible();
    await page.getByRole('menuitem', { name: 'Cancel new view' }).click();
    await expect(page.locator('[data-im-row]')).toHaveCount(3);

    // Apply the personal view; the trigger shows the active name.
    await bookingRow.getByRole('menuitem', { name: 'Booking', exact: true }).click();
    await expect(page.getByRole('menu')).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: 'Current view: Booking' })).toBeVisible();

    // Rename via the same manager: reserved name rejected inline, valid rename works.
    await dialog.getByRole('button', { name: 'Current view: Booking' }).click();
    await page.getByRole('menuitem', { name: 'Rename Booking' }).click();
    const renameInput = page.getByRole('textbox', { name: 'Rename Booking' });
    await renameInput.fill('All columns');
    await page.getByRole('menuitem', { name: 'Confirm rename Booking' }).click();
    await expect(page.getByRole('alert')).toContainText('reserved');
    await expect(renameInput).toBeVisible();
    await renameInput.fill('Booking 2');
    await page.getByRole('menuitem', { name: 'Confirm rename Booking' }).click();
    await expect(page.locator('[data-im-row]').filter({ hasText: 'Booking 2' })).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: 'Current view: Booking 2' })).toBeVisible();
    await dialog.getByRole('button', { name: 'Done' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);

    // View → Column views quick-apply submenu carries the same built-ins,
    // personal views and active check.
    await viewButton.click();
    await page.getByRole('menuitem', { name: 'Column views' }).click();
    const allItem = page.getByRole('menuitem', { name: 'All columns', exact: true });
    const essentialItem = page.getByRole('menuitem', { name: 'Essential', exact: true });
    const bookingItem = page.getByRole('menuitem', { name: 'Booking 2', exact: true });
    await expect(allItem).toBeVisible();
    await expect(essentialItem).toBeVisible();
    await expect(bookingItem).toHaveClass(/ui-item-selected/);
    await expect(allItem).not.toHaveClass(/ui-item-selected/);
    await page.getByText('ui-kit playground — component zoo').first().click();
    await expect(page.getByRole('menu')).toHaveCount(0);

    // Built-in active in the dialog; a layout change makes it Custom (unmatched).
    await viewButton.click();
    await page.getByRole('menuitem', { name: 'Manage columns…' }).click();
    const dialog2 = page.getByRole('dialog', { name: 'Columns' });
    await expect(dialog2.getByRole('button', { name: 'Current view: Booking 2' })).toBeVisible();
    await dialog2.getByRole('button', { name: 'Current view: Booking 2' }).click();
    await page.locator('[data-im-row]').filter({ hasText: 'Essential' }).getByRole('menuitem', { name: 'Essential', exact: true }).click();
    await expect(dialog2.getByRole('button', { name: 'Current view: Essential' })).toBeVisible();
    await dialog2.locator('[data-glide-order-row="cast"] label').click();
    await expect(dialog2.getByRole('button', { name: 'Current view: Custom' })).toBeVisible();
    // Apply personal from the dialog manager, then delete it: layout stays, label Custom.
    await dialog2.getByRole('button', { name: 'Current view: Custom' }).click();
    await page.locator('[data-im-row]').filter({ hasText: 'Booking 2' }).getByRole('menuitem', { name: 'Booking 2', exact: true }).click();
    await expect(dialog2.getByRole('button', { name: 'Current view: Booking 2' })).toBeVisible();
    await dialog2.getByRole('button', { name: 'Current view: Booking 2' }).click();
    await page.getByRole('menuitem', { name: 'Delete Booking 2' }).click();
    await expect(page.locator('[data-im-row]').filter({ hasText: 'Booking 2' })).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toHaveCount(0);
    await expect(dialog2.getByRole('button', { name: 'Current view: Custom' })).toBeVisible();
    await dialog2.getByRole('button', { name: 'Done' }).click();

    // Personal deletion is reflected consistently in the quick-apply submenu.
    await viewButton.click();
    await page.getByRole('menuitem', { name: 'Column views' }).click();
    await expect(page.getByRole('menuitem', { name: 'All columns', exact: true })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Essential', exact: true })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Booking 2', exact: true })).toHaveCount(0);
    await expect(page.getByRole('menuitem', { name: 'All columns', exact: true })).not.toHaveClass(/ui-item-selected/);
    await expect(page.getByRole('menuitem', { name: 'Essential', exact: true })).not.toHaveClass(/ui-item-selected/);
  });
});
