import { test, expect, type Locator } from '@playwright/test';
import {
  ALL_HANDLE_SIDES,
  cellBox,
  centerOf,
  coarsePointer,
  dragBetween,
  dragHandle,
  edgesOf,
  editorFields,
  expectFocusedEditor,
  expectFourHandles,
  expectHandlePositions,
  expectHandlesHiddenDuringScroll,
  expectNativeCustomTextEditor,
  expectNativePickerEditor,
  expectNativeTextareaEditor,
  expectNoDocumentSelection,
  expectNoHandles,
  expectSelected,
  expectUserSelectNone,
  handleHitsContain,
  handleState,
  hitGripPoint,
  installEditorFocusProbe,
  isChromium,
  nextFrames,
  openFixture,
  pace,
  penDriver,
  selectedCells,
  setFixtureLayout,
  stableBounds,
  stablePickerPoint,
  tapCell,
  touchDriver,
  waitForScrollSettle,
} from '../src/glideTouchHelpers';

/* Glide native touch (RM-550) — touch gestures on a fixed-height scrollable
   sheet with editable cells and one painted picker column.

   The same spec runs on two touch drivers and labels them per test:
   - Chromium (desktop project, overridden to a touch mobile context): every
     scroll, tap, drag, hold and pinch is a NATIVE CDP `Input.dispatchTouchEvent`
     sequence, so real scrolling and real pointer capture are exercised.
   - WebKit iPad: taps use the native touchscreen; drags, holds and pinches use
     a deterministic SYNTHETIC TouchEvent + PointerEvent driver (no browser
     prototype overrides) for the cancellation/hold/handle state machine.
     Synthetic gestures cannot scroll the page or prove pointer capture — those
     cases are explicitly labelled synthetic and the Chromium run proves them. */

test.use({
  hasTouch: true,
  isMobile: true,
  viewport: { width: 834, height: 1194 },
  deviceScaleFactor: 2,
});

test.beforeEach(({ browserName }) => {
  test.info().annotations.push({
    type: 'touch-driver',
    description: browserName === 'chromium'
      ? 'native CDP Input.dispatchTouchEvent (touch-enabled Chromium)'
      : 'WebKit deterministic synthetic TouchEvent + PointerEvent (no prototype patches; cancellation/hold/handle state only)',
  });
});

test('scroll/gesture cancellation: native scroll hides handles then aligns them at settle; synthetic drag cancels activation', async ({ page }) => {
  await openFixture(page);
  const scroller = page.locator('[data-glide-touch-grid] .dvn-scroller').first();
  const native = isChromium(page);
  const touch = await touchDriver(page);

  // An interior selected cell with all four resting handles, and a different
  // cell as the drag origin so a mistaken tap would be visible.
  await tapCell(page, 4, 'status');
  await expectSelected(page, ['1:4']);
  await expectFourHandles(page);
  if (!native) {
    // WebKit Safari: the scroll surface and selected ARIA mirror never pick
    // up a blue text selection during a touch gesture.
    await expectUserSelectNone(page, '[data-glide-touch-grid] .dvn-scroller');
    await expectUserSelectNone(page, '#glide-cell-1-4');
  }

  const originCell = await stableBounds(page, 2, 'name');
  const start = centerOf(originCell);
  const scrollBefore = await scroller.evaluate(el => el.scrollTop);

  if (native) {
    await test.step('native CDP touch scroll (handles hide during scroll)', async () => {
      await touch.start([{ id: 1, x: start.x, y: start.y }]);
      await touch.move([{ id: 1, x: start.x, y: start.y - 28 }], 4);
      // Real scrolling inside the grid's own scroller — never assigned.
      await expect.poll(() => scroller.evaluate(el => el.scrollTop), { timeout: 3000 })
        .toBeGreaterThan(scrollBefore + 4);
      // Handles are hidden/inert while the scroll is in flight (finger still down).
      await expectHandlesHiddenDuringScroll(page);
      await touch.move([{ id: 1, x: start.x, y: start.y - 64 }], 4);
      await touch.end([1]);
      await waitForScrollSettle(page, scroller);
      expect(await scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(scrollBefore + 40);
    });
    // Settled: the original selection is intact and its handles are back,
    // aligned to the scrolled cell's new painted bounds.
    const moved = await stableBounds(page, 4, 'status');
    await expectHandlePositions(page, edgesOf(moved, moved), ALL_HANDLE_SIDES);
  } else {
    await test.step('synthetic WebKit drag past the movement threshold (no real scroll claim)', async () => {
      await touch.start([{ id: 1, x: start.x, y: start.y }]);
      await touch.move([{ id: 1, x: start.x, y: start.y - 90 }], 8);
      await touch.end([1]);
    });
  }

  // A scroll/drag is not a tap: the original selection is unchanged, no
  // editor/menu opened, and the drag origin was not activated.
  await expectSelected(page, ['1:4']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 4:status');
  await expect(editorFields(page)).toHaveCount(0);
  await expect(page.getByRole('menu')).toHaveCount(0);

  // Post-scroll cells are still tappable at their new painted positions.
  await tapCell(page, 4, 'name');
  await expectSelected(page, ['0:4']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 4:name');
});

test('tap selects once, a delayed second tap edits, and a fast double tap edits once', async ({ page }) => {
  await openFixture(page);
  const coarse = await coarsePointer(page);
  if (coarse) await installEditorFocusProbe(page);

  // First tap only selects.
  await tapCell(page, 0, 'name');
  await expectSelected(page, ['0:0']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 0:name');
  await expect(editorFields(page)).toHaveCount(0);

  // A slow second tap on the selected cell still opens its editor (not only a
  // fast double tap inside the double-tap window).
  await pace(page, 1150);
  await tapCell(page, 0, 'name');
  await expectFocusedEditor(page, 'Row 1 name');
  await expect(editorFields(page)).toHaveCount(1);
  if (coarse) await expectNativeTextareaEditor(page, 13 / 16);
  await page.keyboard.press('Escape');
  await expect(editorFields(page)).toHaveCount(0);

  // A quick double tap on another cell selects and edits that cell once.
  const second = await stableBounds(page, 1, 'status');
  const point = centerOf(second);
  await page.touchscreen.tap(point.x, point.y);
  await page.touchscreen.tap(point.x, point.y);
  await expectFocusedEditor(page, 'Stage 2');
  await expect(editorFields(page)).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(editorFields(page)).toHaveCount(0);

  if (coarse) {
    // Custom kit text input (inline width/height 100%): flex shrinking must
    // not defeat the inverse height, so the visual box equals the clip.
    await page.goto('/editor-layer-fixture.html');
    await page.waitForFunction(() => !!(window as unknown as { __editorLayerFixture?: unknown }).__editorLayerFixture);
    await installEditorFocusProbe(page);
    await page.evaluate(() => (window as unknown as { __editorLayerFixture?: { openEditor: (r: number, c: string) => void } }).__editorLayerFixture?.openEditor(0, 'note'));
    await expect(page.locator('[data-glide-overlay-layer] input.ui-input')).toBeFocused();
    await expectNativeCustomTextEditor(page, 12.5 / 16);
  }
});

test('Chromium CDP pen follows the touch path without changing mouse input', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Chromium CDP Input.dispatchMouseEvent pointerType=pen');
  test.info().annotations.push({
    type: 'pen-driver',
    description: 'native Chromium CDP Input.dispatchMouseEvent pointerType=pen',
  });
  await openFixture(page);
  const pen = await penDriver(page);
  const penPoint = async (row: number, colKey: string) =>
    centerOf(await stableBounds(page, row, colKey));
  const penTap = async (row: number, colKey: string) => {
    const point = await penPoint(row, colKey);
    await pen.start([{ id: 1, ...point }]);
    await pen.end([1]);
  };

  // A pen tap on the action-only painted glyph fires once and never selects
  // the action cell or pulls range handles onto it (the compatibility click
  // from the pen must not double-activate it).
  const action = await penPoint(0, 'action');
  await pen.start([{ id: 1, ...action }]);
  await pen.end([1]);
  await expect(page.getByTestId('glide-touch-action-clicks')).toHaveText('action clicks: 1');
  await nextFrames(page, 12);
  await expectNoHandles(page);
  await expect(editorFields(page)).toHaveCount(0);
  await expect(page.getByTestId('glide-touch-current')).not.toHaveText('current: 0:action');
  expect(await selectedCells(page)).not.toContain('3:0');

  // Single pen tap selects and shows the touch-originated range handles
  // (a mouse click never shows them, so this is not the mouse path).
  await penTap(2, 'status');
  await expectSelected(page, ['1:2']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 2:status');
  await expect(editorFields(page)).toHaveCount(0);
  await expectFourHandles(page);

  // Contact-less pen hover follows the normal hover path (Pencil hover), paints
  // the hovered cell, keeps selection handles visible and clears when the pen
  // leaves the grid. Light fixture: editable rest #eff6ff, hover #dbeafe.
  await test.step('contact-less pen hover paints and clears without touching handles', async () => {
    const hoverCdp = await page.context().newCDPSession(page);
    const penHover = async (point: { x: number; y: number }) => {
      for (const x of [point.x - 2, point.x]) {
        await hoverCdp.send('Input.dispatchMouseEvent', {
          type: 'mouseMoved', x, y: point.y, button: 'none', buttons: 0, pointerType: 'pen', force: 0,
        });
      }
    };
    const pixelAt = async (point: { x: number; y: number }) => page.evaluate(({ x, y }) => {
      const canvas = document.querySelector('[data-glide-touch-grid] .dvn-underlay canvas') as HTMLCanvasElement;
      const rect = canvas.getBoundingClientRect();
      const d = canvas.getContext('2d')!.getImageData(
        Math.round((x - rect.left) * (canvas.width / rect.width)),
        Math.round((y - rect.top) * (canvas.height / rect.height)), 1, 1,
      ).data;
      return `rgb(${d[0]},${d[1]},${d[2]})`;
    }, point);
    const note = await stableBounds(page, 6, 'note');
    const sample = { x: note.x + note.width - 12, y: note.y + note.height - 8 };
    await expect.poll(() => pixelAt(sample)).toBe('rgb(239,246,255)');
    await penHover(sample);
    await expect.poll(() => pixelAt(sample)).toBe('rgb(219,234,254)');
    await expectSelected(page, ['1:2']);
    await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 2:status');
    await expectFourHandles(page);
    await penHover({ x: 4, y: 4 });
    await expect.poll(() => pixelAt(sample)).toBe('rgb(239,246,255)');
    await expectSelected(page, ['1:2']);
    await expectFourHandles(page);
    await hoverCdp.detach();
  });

  // A delayed second pen tap on the selected cell opens its editor.
  await pace(page, 1150);
  await penTap(2, 'status');
  await expectFocusedEditor(page, 'Stage 3');
  await expect(editorFields(page)).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(editorFields(page)).toHaveCount(0);

  // A stationary pen hold on an unselected cell selects it and opens its
  // context menu once while held (same one-hold contract as touch).
  const holdAt = await penPoint(3, 'status');
  await pen.start([{ id: 1, ...holdAt }]);
  await pace(page, 750);
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('menuitem', { name: 'Copy', exact: true })).toBeVisible();
  await expectSelected(page, ['1:3']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 3:status');
  await pen.end();
  await expect(menu).toBeVisible();
  await expectNoDocumentSelection(page);
  await expectSelected(page, ['1:3']);
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);

  // Keyboard dismissal of the menu hides touch handles by design; a fresh pen
  // tap brings them back for the next gesture.
  await penTap(4, 'status');
  await expectSelected(page, ['1:4']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 4:status');
  await expectFourHandles(page);

  // Pen drags a resting handle (non-centre grip) through the same touch
  // handle state machine and resizes the range.
  const statusBox = await stableBounds(page, 4, 'status');
  const pickBox = await stableBounds(page, 4, 'pick');
  await test.step('native CDP pen handle drag (real pointer capture)', async () => {
    await dragHandle(page, 'right', {
      x: pickBox.x + pickBox.width * 0.65,
      y: centerOf(pickBox).y,
    }, { steps: 6, restAfter: true, grip: 'non-center', driver: pen });
  });
  await expectSelected(page, ['1:4', '2:4']);
  await expectHandlePositions(page, edgesOf(statusBox, pickBox), ALL_HANDLE_SIDES);

  // A pen drag past the movement threshold pans the scroller instead of
  // selecting like a mouse drag; the selection stays put and handles realign
  // at settle.
  const scroller = page.locator('[data-glide-touch-grid] .dvn-scroller').first();
  const scrollBefore = await scroller.evaluate(el => el.scrollTop);
  const panFrom = await penPoint(2, 'status');
  await test.step('native CDP pen pan scroll', async () => {
    await pen.start([{ id: 1, ...panFrom }]);
    await pen.move([{ id: 1, x: panFrom.x, y: panFrom.y - 28 }], 4);
    await expect.poll(() => scroller.evaluate(el => el.scrollTop), { timeout: 3000 })
      .toBeGreaterThan(scrollBefore + 4);
    await pen.move([{ id: 1, x: panFrom.x, y: panFrom.y - 64 }], 4);
    await pen.end([1]);
    await waitForScrollSettle(page, scroller);
    expect(await scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(scrollBefore + 40);
  });
  await expectSelected(page, ['1:4', '2:4']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 4:status');
  await expect(editorFields(page)).toHaveCount(0);
  await expect(page.getByRole('menu')).toHaveCount(0);
  const movedStatus = await stableBounds(page, 4, 'status');
  const movedPick = await stableBounds(page, 4, 'pick');
  await expectHandlePositions(page, edgesOf(movedStatus, movedPick), ALL_HANDLE_SIDES);

  // The real mouse path is unchanged: a mouse click selects normally and
  // retires the pen-originated handles (mouse selection has no handles).
  const mouseTarget = await penPoint(6, 'status');
  await page.mouse.click(mouseTarget.x, mouseTarget.y);
  await expectSelected(page, ['1:6']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 6:status');
  await expectNoHandles(page);
  await expect(editorFields(page)).toHaveCount(0);
});

test('a painted picker cell activates on the first tap and commits the pick', async ({ page }) => {
  await openFixture(page);
  const coarse = await coarsePointer(page);
  if (coarse) await installEditorFocusProbe(page);

  const lane = await stablePickerPoint(page, 0, 'pick');
  await page.touchscreen.tap(lane.x, lane.y);
  const overlay = page.locator('[data-glide-overlay-layer] [data-picker-field]').first();
  await expect(overlay).toBeVisible();
  await expect(overlay.locator('input')).toBeFocused();
  const panel = page.locator('[data-search-panel]');
  await expect(panel).toBeVisible();
  await expect(overlay.locator('input')).toHaveValue('Open');
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 0:pick');
  await expect(editorFields(page)).toHaveCount(1);
  if (coarse) await expectNativePickerEditor(page, 13 / 16);

  await panel.getByText('Hold', { exact: true }).first().tap();
  await expect(panel).toHaveCount(0);
  await expect(overlay).toHaveCount(0);
  await expect(page.getByTestId('glide-touch-commits')).toHaveText('commits: 1');
  await expect(page.getByTestId('glide-touch-last-commit')).toHaveText('last: 1:pick=Hold');
});

test('long hold on a selected range preserves the range and opens its context menu', async ({ page }) => {
  await openFixture(page);
  await tapCell(page, 1, 'status');
  await expectSelected(page, ['1:1']);
  await expectFourHandles(page);

  // Build a 2×2 selection with the right then bottom handle.
  const rightHandle = (await cellBox(page, 'right').boundingBox())!;
  const pickBox = await stableBounds(page, 1, 'pick');
  await dragBetween(page, centerOf(rightHandle), { x: pickBox.x + pickBox.width * 0.65, y: centerOf(pickBox).y });
  await expectSelected(page, ['1:1', '2:1']);

  const bottomHandle = (await cellBox(page, 'bottom').boundingBox())!;
  const nextRow = await stableBounds(page, 2, 'status');
  await dragBetween(page, centerOf(bottomHandle), {
    x: centerOf(bottomHandle).x,
    y: nextRow.y + nextRow.height * 0.65,
  });
  await expectSelected(page, ['1:1', '2:1', '1:2', '2:2']);

  // Hold a cell inside the selected range (not the original anchor) for the menu.
  const target = await stableBounds(page, 2, 'pick');
  const holdAt = centerOf(target);
  const touch = await touchDriver(page);
  const menu = page.getByRole('menu');
  const currentBefore = await page.getByTestId('glide-touch-current').innerText();
  await test.step(isChromium(page) ? 'native CDP long hold' : 'synthetic WebKit long hold (deterministic timer)', async () => {
    await touch.start([{ id: 1, x: holdAt.x, y: holdAt.y }]);
    await pace(page, 750);
    // The context opens while the finger is still down and the range stays put.
    await expect(menu).toBeVisible();
    await expect(menu.getByRole('menuitem', { name: 'Copy', exact: true })).toBeVisible();
    await expectSelected(page, ['1:1', '2:1', '1:2', '2:2']);
    await expect(page.getByTestId('glide-touch-current')).toHaveText(currentBefore);
    await touch.end([1]);
  });

  await expect(menu).toBeVisible();
  await expect(menu.getByRole('menuitem', { name: 'Copy', exact: true })).toBeVisible();
  // A context hold must not leave a blue document text selection behind.
  await expectNoDocumentSelection(page);
  await expectSelected(page, ['1:1', '2:1', '1:2', '2:2']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText(currentBefore);
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);

  // Editor text stays selectable (grid gesture guards must not disable it).
  await tapCell(page, 4, 'status');
  await tapCell(page, 4, 'status');
  const editor = editorFields(page).first();
  await expect(editor).toBeVisible();
  const editorState = await editor.evaluate(el => {
    const field = el as HTMLInputElement | HTMLTextAreaElement;
    const cs = getComputedStyle(el);
    field.focus();
    field.select();
    return {
      userSelect: [cs.userSelect, cs.getPropertyValue('-webkit-user-select'), cs.getPropertyValue('user-select')],
      selected: field.value.slice(field.selectionStart ?? 0, field.selectionEnd ?? 0),
    };
  });
  expect(editorState.userSelect).not.toContain('none');
  expect(editorState.selected.length).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(editorFields(page)).toHaveCount(0);
});

test('outside taps and clicks clear the selection; clearSelectionOnOutsideClick=false retains it', async ({ page }) => {
  await openFixture(page);
  const outside = page.getByTestId('glide-touch-outside');
  const outsideCount = page.getByTestId('glide-touch-outside-count');

  // Default: an outside tap clears the selection and its edge handles
  // (interior cell so all four directional handles are present).
  await tapCell(page, 1, 'status');
  await expectSelected(page, ['1:1']);
  await expectFourHandles(page);
  await outside.tap();
  await expect(outsideCount).toHaveText('outside taps: 1');
  await expect.poll(() => selectedCells(page)).toEqual([]);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: —');
  await expectNoHandles(page);

  // Default: an outside mouse click clears too (the inspector-retaining host
  // is an explicit opt-out, not the default).
  await tapCell(page, 1, 'status');
  await expectSelected(page, ['1:1']);
  await outside.click();
  await expect(outsideCount).toHaveText('outside taps: 2');
  await expect.poll(() => selectedCells(page)).toEqual([]);
  await expectNoHandles(page);

  // clearSelectionOnOutsideClick={false}: the host keeps the selection.
  await openFixture(page, { retain: true });
  await expect(page.getByTestId('glide-touch-retain')).toHaveText('retain: true');
  await tapCell(page, 1, 'status');
  await expectSelected(page, ['1:1']);
  await expectFourHandles(page);
  await outside.tap();
  await expect(outsideCount).toHaveText('outside taps: 1');
  await expectSelected(page, ['1:1']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 1:status');
  await expectFourHandles(page);

  await outside.click();
  await expect(outsideCount).toHaveText('outside taps: 2');
  await expectSelected(page, ['1:1']);
  // A mouse/pen input retires the touch-originated handles while retaining the
  // selection (touching a cell brings handles back).
  await expectNoHandles(page);
});

test('pinch cancels activation and cancels a pending long hold', async ({ page }) => {
  await openFixture(page);
  // Interior data cell so all four directional handles are present initially.
  await tapCell(page, 1, 'status');
  await expectSelected(page, ['1:1']);
  await expectFourHandles(page);
  const touch = await touchDriver(page);
  const native = isChromium(page);

  // Pinch on another cell: spreading two fingers must not select that cell or
  // open anything; the original selection stays put.
  const other = await stableBounds(page, 3, 'name');
  const at = centerOf(other);
  await test.step(native ? 'native CDP pinch' : 'synthetic WebKit pinch (deterministic abort)', async () => {
    await touch.start([
      { id: 1, x: at.x - 18, y: at.y },
      { id: 2, x: at.x + 18, y: at.y },
    ]);
    await touch.move([
      { id: 1, x: at.x - 58, y: at.y },
      { id: 2, x: at.x + 58, y: at.y },
    ], 5);
    await touch.end([1, 2]);
  });
  await expectSelected(page, ['1:1']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 1:status');
  await expect(editorFields(page)).toHaveCount(0);
  await expect(page.getByRole('menu')).toHaveCount(0);
  await expectFourHandles(page);

  // A normal tap still works right after the cancelled pinch.
  await tapCell(page, 3, 'name');
  await expectSelected(page, ['0:3']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 3:name');

  // Start a hold on the selected cell; a second finger arriving (pinch) must
  // cancel the pending hold — no context menu appears.
  const selected = await stableBounds(page, 3, 'name');
  const hold = centerOf(selected);
  await test.step(native ? 'native CDP second finger cancels the hold' : 'synthetic WebKit second finger cancels the hold', async () => {
    await touch.start([{ id: 1, x: hold.x, y: hold.y }]);
    await pace(page, 180);
    await touch.start([{ id: 2, x: hold.x + 36, y: hold.y + 10 }]);
    await touch.move([
      { id: 1, x: hold.x - 36, y: hold.y - 10 },
      { id: 2, x: hold.x + 72, y: hold.y + 20 },
    ], 4);
    await pace(page, 550);
    await touch.end([1, 2]);
  });
  await expect(page.getByRole('menu')).toHaveCount(0);
  await expectSelected(page, ['0:3']);
  await expect(editorFields(page)).toHaveCount(0);
});

test('edge handles rest as strokes, press to centered dots without stems, and resize the range', async ({ page }) => {
  await openFixture(page);
  await tapCell(page, 1, 'status');
  await expectSelected(page, ['1:1']);

  const cell = await stableBounds(page, 1, 'status');
  await expectHandlePositions(page, edgesOf(cell, cell), ALL_HANDLE_SIDES);
  const driverLabel = isChromium(page)
    ? 'native CDP handle drag (real pointer capture)'
    : 'synthetic WebKit handle drag (direct-to-handle state; capture not claimed)';

  // Right (vertical stroke) → one column right: grip a few px beyond the
  // stroke (not its centre) inside the generous hit band; resting stroke →
  // centered pressed dot with no stem and a stable hit box → resting stroke
  // at the new edge.
  const pick = await stableBounds(page, 1, 'pick');
  await test.step(driverLabel, async () => {
    await dragHandle(page, 'right', { x: pick.x + pick.width * 0.65, y: centerOf(pick).y }, { steps: 6, restAfter: true, grip: 'non-center' });
  });
  await expectSelected(page, ['1:1', '2:1']);
  await expectHandlePositions(page, edgesOf(cell, pick), ALL_HANDLE_SIDES);

  // Bottom (horizontal stroke) → one row down; confirms the other orientation.
  const row2 = await stableBounds(page, 2, 'status');
  const row2Pick = await stableBounds(page, 2, 'pick');
  const bottomCenter = hitGripPoint(await handleState(page, 'bottom'));
  await test.step(driverLabel, async () => {
    await dragHandle(page, 'bottom', { x: bottomCenter.x, y: row2.y + row2.height * 0.65 }, { steps: 6, restAfter: true });
  });
  await expectSelected(page, ['1:1', '2:1', '1:2', '2:2']);
  await expectHandlePositions(page, edgesOf(cell, row2Pick), ALL_HANDLE_SIDES);

  // Left → one column left: reaches the physical first column, so the left
  // handle disappears and only the remaining extendable edges stay.
  const name = await stableBounds(page, 1, 'name');
  const leftCenter = hitGripPoint(await handleState(page, 'left'));
  await test.step(driverLabel, async () => {
    await dragHandle(page, 'left', { x: name.x + name.width * 0.35, y: leftCenter.y }, { steps: 6, restAfter: false });
  });
  await expectSelected(page, ['0:1', '1:1', '2:1', '0:2', '1:2', '2:2']);
  await expectHandlePositions(page, edgesOf(name, row2Pick), ['top', 'right', 'bottom']);

  // Top → one row up: reaches row 0, so the top handle disappears too.
  const row0 = await stableBounds(page, 0, 'status');
  const row0Name = await stableBounds(page, 0, 'name');
  const topCenter = hitGripPoint(await handleState(page, 'top'));
  await test.step(driverLabel, async () => {
    await dragHandle(page, 'top', { x: topCenter.x, y: row0.y + row0.height * 0.35 }, { steps: 6, restAfter: false });
  });
  await expectSelected(page, ['0:0', '1:0', '2:0', '0:1', '1:1', '2:1', '0:2', '1:2', '2:2']);
  await expectHandlePositions(page, edgesOf(row0Name, row2Pick), ['right', 'bottom']);

  // Neighbouring-cell activation is unchanged: tapping the adjacent cell body
  // (even just below the bottom handle's edge) selects that cell normally and
  // never starts a handle drag.
  await tapCell(page, 3, 'status');
  await expectSelected(page, ['1:3']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 3:status');
});

test('a drag released or canceled off-target ends once and clears the active grip', async ({ page }) => {
  await openFixture(page);
  await tapCell(page, 2, 'status');
  await expectSelected(page, ['1:2']);
  await expectFourHandles(page);
  const scroller = page.locator('[data-glide-touch-grid] .dvn-scroller').first();
  const active = page.locator('[data-glide-touch-handle-active="true"]');
  const firePointer = async (
    type: 'pointerdown' | 'pointermove' | 'pointerup' | 'pointercancel',
    target: Locator,
    point: { x: number; y: number },
    pointerId: number,
    buttons: number,
  ) => {
    await target.evaluate((el, detail) => {
      el.dispatchEvent(new PointerEvent(detail.type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: detail.pointerId,
        pointerType: 'touch',
        isPrimary: true,
        button: 0,
        buttons: detail.buttons,
        clientX: detail.x,
        clientY: detail.y,
        width: 1,
        height: 1,
        pressure: detail.buttons ? 0.5 : 0,
      }));
    }, { type, pointerId, buttons, x: point.x, y: point.y });
  };

  // Off-target pointerup (no capture delivery to the handle) still commits the
  // drag and removes the active grip.
  const right = cellBox(page, 'right');
  const rightFrom = hitGripPoint(await handleState(page, 'right'));
  const pick = await stableBounds(page, 2, 'pick');
  const rightTo = { x: pick.x + pick.width * 0.65, y: centerOf(pick).y };
  await firePointer('pointerdown', right, rightFrom, 47_001, 1);
  await expect(active).toHaveCount(1);
  await firePointer('pointermove', right, rightTo, 47_001, 1);
  await expectSelected(page, ['1:2', '2:2']);
  await firePointer('pointerup', scroller, rightTo, 47_001, 0);
  await expect(active).toHaveCount(0);
  await expectSelected(page, ['1:2', '2:2']);

  // Unrelated pointer ids do not end the drag; matching off-target cancel
  // restores the original range and clears the grip.
  const left = cellBox(page, 'left');
  const leftFrom = hitGripPoint(await handleState(page, 'left'));
  const name = await stableBounds(page, 2, 'name');
  const leftTo = { x: name.x + name.width * 0.35, y: centerOf(name).y };
  await firePointer('pointerdown', left, leftFrom, 47_002, 1);
  await firePointer('pointermove', left, leftTo, 47_002, 1);
  await expectSelected(page, ['0:2', '1:2', '2:2']);
  await expect(active).toHaveCount(1);
  await firePointer('pointerup', scroller, leftTo, 47_999, 0);
  await expect(active).toHaveCount(1);
  await expectSelected(page, ['0:2', '1:2', '2:2']);
  await firePointer('pointercancel', scroller, leftTo, 47_002, 0);
  await expect(active).toHaveCount(0);
  await expectSelected(page, ['1:2', '2:2']);
});

test('action-only glyph taps fire once without handles; data and picker value bodies show handles', async ({ page }) => {
  await openFixture(page);

  // Single action-only painted glyph: action fires once, no selection and no
  // range handles are pulled onto the action cell.
  const action = await stableBounds(page, 0, 'action');
  await page.touchscreen.tap(centerOf(action).x, centerOf(action).y);
  await expect(page.getByTestId('glide-touch-action-clicks')).toHaveText('action clicks: 1');
  await nextFrames(page, 12);
  // The action fires exactly once and never selects the action cell or pulls
  // range handles onto it (a normal grid focus state is not range handles).
  await expectNoHandles(page);
  await expect(editorFields(page)).toHaveCount(0);
  await expect(page.getByTestId('glide-touch-current')).not.toHaveText('current: 0:action');
  expect(await selectedCells(page)).not.toContain('3:0');

  // A normal data cell body selects and shows directional handles.
  await tapCell(page, 1, 'status');
  await expectSelected(page, ['1:1']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 1:status');
  await expectFourHandles(page);

  await page.getByTestId('glide-touch-outside').tap();
  await expect.poll(() => selectedCells(page)).toEqual([]);
  await expectNoHandles(page);

  // A painted picker's value body (not its chevron lane) selects and shows
  // handles without opening the picker; the action count stays untouched.
  const pick = await stableBounds(page, 1, 'pick');
  const lane = await stablePickerPoint(page, 1, 'pick');
  const bodyTapX = pick.x + Math.min(20, pick.width * 0.2);
  expect(bodyTapX).toBeLessThan(lane.x - 10);
  await page.touchscreen.tap(bodyTapX, centerOf(pick).y);
  await expectSelected(page, ['2:1']);
  await expect(page.getByTestId('glide-touch-current')).toHaveText('current: 1:pick');
  await expectFourHandles(page);
  await expect(editorFields(page)).toHaveCount(0);
  await expect(page.getByTestId('glide-touch-action-clicks')).toHaveText('action clicks: 1');
});

test('responsive pinning releases frozen columns and sticky rows when space runs out and restores them when it grows back', async ({ page }) => {
  await openFixture(page, { pin: true });
  const scroller = page.locator('[data-glide-touch-grid] .dvn-scroller').first();
  const stickyBand = page.locator('[data-glide-touch-grid] [data-glide-sticky-rows]');
  const setViewport = async (width: number, height: number) => {
    await setFixtureLayout(page, { width, height });
    await expect.poll(async () => {
      const box = await scroller.boundingBox();
      return box !== null
        && Math.abs(box.width - width) <= 4
        && Math.abs(box.height - height) <= 4;
    }, { timeout: 3000 }).toBe(true);
    await nextFrames(page, 4);
  };
  const scrollGrid = async (left: number, top: number) => {
    await scroller.evaluate((el, pos) => {
      el.scrollLeft = pos.left;
      el.scrollTop = pos.top;
    }, { left, top });
    await expect.poll(() => scroller.evaluate(el => [Math.round(el.scrollLeft), Math.round(el.scrollTop)]))
      .toEqual([left, top]);
    await nextFrames(page, 4);
  };

  // Wide grid: two frozen columns and two sticky ancestor rows stay pinned.
  await setViewport(480, 320);
  const baseName = await stableBounds(page, 2, 'name');
  const baseStatus = await stableBounds(page, 2, 'status');
  const baseAction = await stableBounds(page, 2, 'action');
  await expect(stickyBand).toHaveAttribute('data-glide-sticky-rows', '0,1');
  await scrollGrid(80, 0);
  const wideName = await stableBounds(page, 2, 'name');
  const wideStatus = await stableBounds(page, 2, 'status');
  const wideAction = await stableBounds(page, 2, 'action');
  expect(Math.round(wideName.x)).toBe(Math.round(baseName.x));
  expect(Math.round(wideStatus.x)).toBe(Math.round(baseStatus.x));
  expect(wideAction.x).toBeLessThan(baseAction.x - 20);

  // Medium width drops from two frozen columns to one (only the leading
  // column stays pinned while the next column scrolls).
  await setViewport(300, 320);
  await scrollGrid(100, 0);
  const mediumName = await stableBounds(page, 2, 'name');
  const mediumStatus = await stableBounds(page, 2, 'status');
  expect(Math.round(mediumName.x)).toBe(Math.round(baseName.x));
  expect(mediumStatus.x).toBeLessThan(baseStatus.x - 20);

  // Narrow width releases the last pinned column: every column scrolls.
  await setViewport(220, 320);
  await scrollGrid(100, 0);
  const narrowName = await stableBounds(page, 2, 'name');
  expect(narrowName.x).toBeLessThan(baseName.x - 20);
  expect(await stickyBand.count()).toBe(1);

  // Growing back restores the requested two-column pin without any host
  // preference change.
  await setViewport(480, 320);
  await scrollGrid(80, 0);
  const restoredName = await stableBounds(page, 2, 'name');
  const restoredStatus = await stableBounds(page, 2, 'status');
  const restoredAction = await stableBounds(page, 2, 'action');
  expect(Math.round(restoredName.x)).toBe(Math.round(baseName.x));
  expect(Math.round(restoredStatus.x)).toBe(Math.round(baseStatus.x));
  expect(restoredAction.x).toBeLessThan(baseAction.x - 20);

  // Tall grid: two sticky ancestor rows stay pinned under the header while
  // body rows scroll; a shorter body releases one, then both.
  await scrollGrid(0, 0);
  const pinnedRow0 = await stableBounds(page, 0, 'status');
  const pinnedRow1 = await stableBounds(page, 1, 'status');
  const bodyRow3 = await stableBounds(page, 3, 'status');
  await scrollGrid(0, 72);
  const row0After = await stableBounds(page, 0, 'status');
  const row1After = await stableBounds(page, 1, 'status');
  const row3After = await stableBounds(page, 3, 'status');
  expect(Math.abs(row0After.y - pinnedRow0.y)).toBeLessThanOrEqual(1);
  expect(Math.abs(row1After.y - pinnedRow1.y)).toBeLessThanOrEqual(1);
  expect(Math.abs((bodyRow3.y - row3After.y) - 72)).toBeLessThanOrEqual(2);

  await setViewport(480, 130);
  await expect(stickyBand).toHaveAttribute('data-glide-sticky-rows', '0');
  await setViewport(480, 90);
  await expect(stickyBand).toHaveCount(0);
  const shortRow0 = await stableBounds(page, 0, 'status');
  expect(Math.abs(shortRow0.y - pinnedRow0.y)).toBeGreaterThan(20);

  await setViewport(480, 320);
  await expect(stickyBand).toHaveAttribute('data-glide-sticky-rows', '0,1');
  const restoredRow0 = await stableBounds(page, 0, 'status');
  expect(Math.abs(restoredRow0.y - pinnedRow0.y)).toBeLessThanOrEqual(1);
});

test('handles appear only where the range can extend and opposite edges stay available at a limit', async ({ page }) => {
  await openFixture(page);

  // First cell: left and top cannot extend, so only right/bottom render.
  await tapCell(page, 0, 'name');
  await expectSelected(page, ['0:0']);
  const first = await stableBounds(page, 0, 'name');
  await expectHandlePositions(page, edgesOf(first, first), ['right', 'bottom']);

  // Interior non-control cell: all four directions can extend and every edge
  // keeps the whole generous ~44×22 grip (nothing is carved).
  await tapCell(page, 2, 'status');
  await expectSelected(page, ['1:2']);
  const cell = await stableBounds(page, 2, 'status');
  await expectHandlePositions(page, edgesOf(cell, cell), ALL_HANDLE_SIDES);

  // Drag right to the physical last column: the right handle disappears, but
  // the opposite (left) edge remains available.
  const note = await stableBounds(page, 2, 'note');
  await test.step(isChromium(page)
    ? 'native CDP handle drag to the logical right limit'
    : 'synthetic WebKit handle drag to the logical right limit (state only)', async () => {
    await dragHandle(page, 'right', { x: note.x + note.width * 0.7, y: centerOf(note).y }, { steps: 8, restAfter: false });
  });
  await expectSelected(page, ['1:2', '2:2', '3:2', '4:2']);
  // The selection spans the picker + action columns, so the top/bottom grips
  // are carved by those controls in the adjacent rows; the left grip stays a
  // whole generous target. Carving keeps the full depth and only removes the
  // overlapping control span (the free remainder remains hittable).
  const selectionEdges = edgesOf(cell, note);
  await expectHandlePositions(page, selectionEdges, ['top', 'bottom', 'left'], { carved: ['top', 'bottom'] });
  const topHandle = await handleState(page, 'top');
  const bottomHandle = await handleState(page, 'bottom');
  const span = selectionEdges.right - selectionEdges.left;
  const bandLength = Math.min(span, 44);
  const bandLeft = selectionEdges.left + (span - bandLength) / 2;
  const topProbeY = selectionEdges.top - 6;
  const bottomProbeY = selectionEdges.bottom + 6;
  const pickTop = await stablePickerPoint(page, 1, 'pick');
  const pickBottom = await stablePickerPoint(page, 3, 'pick');
  const actionTop = await stableBounds(page, 1, 'action');
  const actionBottom = await stableBounds(page, 3, 'action');
  expect(handleHitsContain(topHandle.hits, { x: bandLeft + 2, y: topProbeY })).toBe(true);
  expect(handleHitsContain(bottomHandle.hits, { x: bandLeft + 2, y: bottomProbeY })).toBe(true);
  expect(handleHitsContain(topHandle.hits, { x: pickTop.x, y: topProbeY })).toBe(false);
  expect(handleHitsContain(topHandle.hits, { x: actionTop.x + 1, y: topProbeY })).toBe(false);
  expect(handleHitsContain(bottomHandle.hits, { x: pickBottom.x, y: bottomProbeY })).toBe(false);
  expect(handleHitsContain(bottomHandle.hits, { x: actionBottom.x + 1, y: bottomProbeY })).toBe(false);

  // The opposite (left) edge still works: drag it to the physical first column.
  const name = await stableBounds(page, 2, 'name');
  const leftCenter = hitGripPoint(await handleState(page, 'left'));
  await test.step(isChromium(page)
    ? 'native CDP opposite handle drag to the logical left limit'
    : 'synthetic WebKit opposite handle drag (state only)', async () => {
    await dragHandle(page, 'left', { x: name.x + name.width * 0.3, y: leftCenter.y }, { steps: 6, restAfter: false });
  });
  await expectSelected(page, ['0:2', '1:2', '2:2', '3:2', '4:2']);
  await expectHandlePositions(page, edgesOf(name, note), ['top', 'bottom']);
});
