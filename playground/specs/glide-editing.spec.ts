import { test, expect } from '@playwright/test';

/* Roadmap 466/468/469/471/477 — kit editing & data APIs:
   FormulaInput + FormulaBrowser, GhostValueText, SelectionStatsBar with the
   headless hook, and the date/time typed-math adapter interaction. Pure logic
   is covered by vitest; these prove the browser wiring only. */

test('formula input: suggestions insert at the caret, Escape reverts, error blocks commit, references decorate (RM-469)', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('formula-input-demo');
  const input = demo.locator('input[role="combobox"]');
  await input.scrollIntoViewIfNeeded();
  await expect(input).toHaveValue('SHOOT_DAYS * 2');
  // The valid expression shows highlighted references while editing.
  await input.click();
  const decoration = demo.locator('[data-formula-reference="SHOOT_DAYS"]');
  await expect(decoration).toHaveCount(1);
  await expect(decoration).toHaveText('SHOOT_DAYS');

  // Type a fragment → suggestions open → keyboard pick inserts at the caret.
  await input.fill('SHOOT_DAYS * 2 + ROU');
  const roundOption = page.getByRole('option', { name: /ROUND/ }).first();
  await expect(roundOption).toBeVisible();
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(page.getByTestId('formula-draft-value')).toHaveText('draft: SHOOT_DAYS * 2 + ROUND(');
  await expect(input).toHaveValue('SHOOT_DAYS * 2 + ROUND(');

  // Escape while suggestions are open closes only the menu (draft stays);
  // a second Escape cancels the draft without committing, restoring the value.
  await input.fill('PREP');
  await expect(page.getByRole('option', { name: /Prep weeks/ }).first()).toBeVisible();
  await input.press('Escape');
  await expect(input).toHaveValue('PREP');
  await expect(page.getByTestId('formula-cancel-count')).toHaveText('0');
  await input.press('Escape');
  await expect(input).toHaveValue('SHOOT_DAYS * 2');
  await expect(page.getByTestId('formula-commit-log')).toHaveText('no commits');
  await expect(page.getByTestId('formula-cancel-count')).toHaveText('1');

  // Invalid draft shows an accessible error, clears decorations and blocks Enter.
  await input.fill('NOPE + 1');
  await expect(demo.locator('[data-formula-reference]')).toHaveCount(0);
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(demo.locator('[data-formula-preview] [data-formula-result]')).toHaveText('#REF!');
  await expect(demo.getByRole('alert')).toContainText('Unknown symbol NOPE');
  await input.press('Enter');
  await expect(page.getByTestId('formula-commit-log')).toHaveText('no commits');
  await expect(input).toHaveValue('NOPE + 1');
  // Escape reverts the invalid draft to the committed expression.
  await input.press('Escape');
  await expect(input).toHaveValue('SHOOT_DAYS * 2');

  // Valid draft evaluates + commits once on Enter; a following blur never double-commits.
  await input.fill('SHOOT_DAYS * 3');
  await expect(input).not.toHaveAttribute('aria-invalid', 'true');
  await expect(demo.locator('[data-formula-preview] [data-formula-result]')).toHaveText('24');
  await expect(demo.locator('[data-formula-preview]')).toContainText('SHOOT_DAYS = 8');
  await input.press('Enter');
  await expect(page.getByTestId('formula-committed-value')).toHaveText('committed: SHOOT_DAYS * 3');
  await expect(page.getByTestId('formula-commit-log')).toHaveText('SHOOT_DAYS * 3|changed|stay');
  await page.getByTestId('formula-input-card').locator('.pg-card-hint').click();
  await expect(page.getByTestId('formula-commit-log')).toHaveText('SHOOT_DAYS * 3|changed|stay');

  // Blur commits an ordinary edited draft once with changed=true.
  await input.fill('SHOOT_DAYS + 4');
  await expect(input).not.toHaveAttribute('aria-invalid', 'true');
  await page.getByTestId('formula-input-card').locator('.pg-card-hint').click();
  await expect(page.getByTestId('formula-commit-log')).toContainText('SHOOT_DAYS + 4|changed|stay');
  await expect(demo.locator('[data-formula-reference]')).toHaveCount(0);

  // A leading `=` is consumed as the entry trigger and never stored.
  await input.fill('=PREP_WEEKS + 1');
  await expect(page.getByTestId('formula-entry-triggers')).toHaveText('1');
  await expect(input).toHaveValue('PREP_WEEKS + 1');
  await expect(demo.locator('[data-formula-reference="PREP_WEEKS"]')).toHaveCount(1);
});

test('formula browser opens from the field, inserts at the caret, closes and restores focus (RM-469)', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('formula-input-demo');
  const input = demo.locator('input[role="combobox"]');
  await input.scrollIntoViewIfNeeded();
  await input.fill('SHOOT_DAYS + ');
  await demo.locator('[data-formula-book]').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const search = dialog.getByRole('textbox', { name: 'Search formula browser' });
  await expect(search).toBeFocused();
  await search.fill('round');
  await dialog.getByRole('button', { name: /ROUND/ }).click();
  await expect(dialog).toHaveCount(0);
  await expect(input).toHaveValue('SHOOT_DAYS + ROUND(');
  await expect(input).toBeFocused();
});

test('ghost values distinguish computed, relative and explicit sources with focus tooltip and host reset (RM-471)', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('ghost-value-demo');
  await demo.scrollIntoViewIfNeeded();
  const computed = demo.getByTestId('ghost-computed');
  const relative = demo.getByTestId('ghost-relative');
  const arrival = demo.getByTestId('ghost-arrival');

  await expect(computed.locator('[data-ghost-tone="muted"]')).toContainText('08:00');
  await expect(computed.locator('[data-ghost-reset]')).toHaveCount(0);
  await expect(relative.locator('[data-ghost-tone="normal"]')).toContainText('07:30');
  await expect(relative.locator('[data-ghost-indicator]')).toBeVisible();
  await expect(arrival.locator('[data-ghost-tone="normal"]')).toContainText('06:15');
  await expect(arrival.locator('[data-ghost-indicator]')).toHaveCount(0);
  await expect(arrival.locator('[data-ghost-reset]')).toBeVisible();

  // Source is exposed on keyboard focus, not hover-only.
  const computedTrigger = computed.locator('[data-ghost-tone]');
  await computedTrigger.focus();
  const tip = page.locator('[role="tooltip"]:not([hidden])');
  await expect(tip).toHaveCount(1);
  await expect(tip).toContainText('Following the first-scene call');
  await expect(computedTrigger).toBeFocused();

  const relativeTrigger = relative.locator('[data-ghost-tone]');
  await relativeTrigger.focus();
  await expect(page.locator('[role="tooltip"]:not([hidden])')).toContainText('30m before Costume');
  await expect(page.locator('[role="tooltip"]:not([hidden])')).toContainText('expression: -30m');

  // Reset is an explicit host action and turns the ghost back into computed.
  await arrival.locator('[data-ghost-reset]').click();
  await expect(page.getByTestId('ghost-reset-count')).toHaveText('resets: 1');
  await expect(arrival.locator('[data-ghost-tone="muted"]')).toContainText('08:00');
  await expect(arrival.locator('[data-ghost-reset]')).toHaveCount(0);
});

test('selection stats: money/minutes consumers, mixed units, zero vs empty, copy and no focus theft (RM-468)', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('selection-stats-demo');
  await demo.scrollIntoViewIfNeeded();
  const bar = page.getByTestId('selection-stats-bar');
  await expect(bar).toHaveAttribute('data-stats-status', 'empty'); // no selection → empty state
  await expect(bar).toContainText('No values selected');

  await demo.getByTestId('stats-select-gbp').click();
  await expect(bar).toHaveAttribute('data-stats-status', 'ready');
  const sum = bar.locator('[data-stat-id="sum"]');
  await expect(sum).toContainText('£20.00');
  await expect(bar.locator('[data-stat-id="count"]')).toContainText('2 cells');
  await expect(bar.locator('[data-stat-id="minutes"]')).toHaveCount(0); // no minutes in this selection

  // Copy action does not steal focus from an outside probe.
  const probe = demo.getByTestId('stats-focus-probe');
  await probe.focus();
  await expect(probe).toBeFocused();
  await expect(sum.locator('[data-copy-stat="sum"]')).toHaveAttribute('aria-label', 'Copy sum');
  await sum.locator('[data-copy-stat="sum"]').click();
  await expect(demo.getByTestId('stats-copy-log')).toHaveText('sum:20.00 GBP');
  await expect(probe).toBeFocused();

  // Mixed currencies are never added: the money stat reports mixed, minutes still total.
  await demo.getByTestId('stats-select-mixed').click();
  await expect(bar).toHaveAttribute('data-stats-status', 'ready');
  const mixedSum = bar.locator('[data-stat-id="sum"]');
  await expect(mixedSum).toContainText('Mixed currencies');
  await expect(mixedSum.locator('[data-copy-stat="sum"]')).toHaveCount(0);
  await expect(bar.locator('[data-stat-id="minutes"]')).toContainText('1h 30m');
  await expect(bar.locator('[data-stat-id="minutes"] [data-copy-stat="minutes"]')).toHaveAttribute('aria-label', 'Copy minutes');
  await expect(bar.locator('[data-stat-id="count"]')).toContainText('3 cells');

  // Valid zero is a real total (not empty).
  await demo.getByTestId('stats-select-zero').click();
  await expect(bar).toHaveAttribute('data-stats-status', 'ready');
  await expect(bar.locator('[data-stat-id="sum"]')).toContainText('£0.00');
  await expect(bar.locator('[data-stat-id="sum"] [data-copy-stat="sum"]')).toBeVisible();

  await demo.getByTestId('stats-select-none').click();
  await expect(bar).toHaveAttribute('data-stats-status', 'empty');
  await expect(bar).toContainText('No values selected'); // no stale total from the previous selection
  await expect(bar.locator('[data-stat-id="sum"]')).toHaveCount(0);
});

test('date/time typed math previews 08:00 + 2h 5m → 10:05, applies once with Enter and cancels with Escape (RM-477)', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('datetime-entry-demo');
  await demo.scrollIntoViewIfNeeded();
  const input = demo.getByTestId('datetime-input');
  await expect(demo.getByTestId('datetime-value')).toHaveText('08:00');
  await input.fill('=+2h 5m');
  await expect(demo.getByTestId('datetime-preview')).toHaveText('08:00 + 2h 5m → 10:05');
  await input.press('Enter');
  await expect(demo.getByTestId('datetime-value')).toHaveText('10:05');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('1');
  await expect(input).toHaveValue('');
  // A second Enter with no draft commits nothing more.
  await input.press('Enter');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('1');

  // Escape cancels the draft without touching the committed value.
  await input.fill('=+30m');
  await expect(demo.getByTestId('datetime-preview')).toHaveText('10:05 + 30m → 10:35');
  await input.press('Escape');
  await expect(input).toHaveValue('');
  await expect(demo.getByTestId('datetime-value')).toHaveText('10:05');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('1');
  await expect(demo.getByTestId('datetime-preview')).toHaveText('—');
});

test('inert cells and merged spans: Right/Left exit spans, vertical skips inert, Tab skips inert, entering from below anchors then restores the intended column (RM-463)', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('glide-inert-card');
  await demo.scrollIntoViewIfNeeded();
  const canvas = page.locator('[data-testid="inert-grid"] canvas').first();
  await canvas.scrollIntoViewIfNeeded();
  const box = (await canvas.boundingBox())!;
  const clickCell = async (col: number, row: number) => {
    await page.mouse.click(box.x + col * 100 + 50, box.y + 30 + row * 30 + 15);
  };
  const cell = (col: number, row: number) => page.locator('[data-testid="inert-grid"]').locator(`#glide-cell-${col}-${row}`);
  const locked = () => expect(cell(0, 0)).toHaveAttribute('aria-selected', 'true');

  // Clicking inside the merged heading anchors at its first visible column.
  await clickCell(1, 0);
  await locked();
  // Inert cells expose text without being an active stop.
  await expect(cell(0, 1)).toHaveAttribute('aria-disabled', 'true');
  await expect(cell(0, 1)).toContainText('Inert A');
  await expect(cell(3, 0)).toHaveAttribute('aria-disabled', 'true');

  // Producers → Fringes in ONE Right (span exits at end+1 then skips the
  // inert disabled action cell); Left returns to the anchor in ONE press.
  await page.keyboard.press('ArrowRight');
  await expect(cell(4, 0)).toHaveAttribute('aria-selected', 'true');
  await expect(cell(0, 0)).toHaveAttribute('aria-selected', 'false');
  await page.keyboard.press('ArrowLeft');
  await locked();
  await expect(page.getByTestId('inert-action-clicks')).toHaveText('0');

  // Down skips the entirely inert row; GEORGE → Qty is one Right.
  await page.keyboard.press('ArrowDown');
  await expect(cell(0, 2)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(cell(1, 2)).toHaveAttribute('aria-selected', 'true');
  // Rate then Tab skips the inert D cell to reach Total.
  await page.keyboard.press('ArrowRight');
  await expect(cell(2, 2)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Tab');
  await expect(cell(4, 2)).toHaveAttribute('aria-selected', 'true');

  // Entering a merged span from below anchors at its first column; the next
  // vertical move returns to the intended column (B) in the row below.
  await clickCell(1, 4);
  await expect(cell(1, 4)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowUp');
  await expect(cell(0, 3)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowDown');
  await expect(cell(1, 4)).toHaveAttribute('aria-selected', 'true');
});

test('inert cells ignore pointer clicks and range Delete skips them without compacting writes (RM-463)', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('glide-inert-card');
  await demo.scrollIntoViewIfNeeded();
  const canvas = page.locator('[data-testid="inert-grid"] canvas').first();
  await canvas.scrollIntoViewIfNeeded();
  const box = (await canvas.boundingBox())!;
  const clickCell = async (col: number, row: number) => {
    await page.mouse.click(box.x + col * 100 + 50, box.y + 30 + row * 30 + 15);
  };
  const cell = (col: number, row: number) => page.locator('[data-testid="inert-grid"]').locator(`#glide-cell-${col}-${row}`);

  await clickCell(0, 2); // GEORGE
  await expect(cell(0, 2)).toHaveAttribute('aria-selected', 'true');
  // Clicking an inert cell (inert row or inert cell inside the selectable row)
  // leaves the selection alone and never fires its disabled action.
  await clickCell(0, 1);
  await expect(cell(0, 2)).toHaveAttribute('aria-selected', 'true');
  await expect(cell(0, 1)).toHaveAttribute('aria-selected', 'false');
  await clickCell(3, 2);
  await expect(cell(0, 2)).toHaveAttribute('aria-selected', 'true');
  await clickCell(3, 0);
  await expect(cell(0, 2)).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('inert-action-clicks')).toHaveText('0');

  // Extend the range A→C, then one more Right skips the inert D cell to E.
  // Delete clears A, B, C, E; the inert D slot stays intact and commits never
  // shift into neighbouring columns.
  for (let i = 0; i < 3; i++) await page.keyboard.press('Shift+ArrowRight');
  await page.keyboard.press('Backspace');
  await expect(page.getByTestId('inert-commits')).toHaveText(/2:a/);
  await expect(page.getByTestId('inert-commits')).toContainText('2:b');
  await expect(page.getByTestId('inert-commits')).toContainText('2:c');
  await expect(page.getByTestId('inert-commits')).toContainText('2:e');
  await expect(page.getByTestId('inert-commits')).not.toContainText('2:d');
  await expect(page.getByTestId('inert-rows')).toContainText('line:/');
});

test.describe('range skip and dead-end navigation (RM-463 follow-up)', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('range extension skips merged header spans and inert rows/cells', async ({ page }) => {
    await page.goto('/');
    const demo = page.getByTestId('glide-inert-card');
    await demo.scrollIntoViewIfNeeded();
    const canvas = page.locator('[data-testid="inert-grid"] canvas').first();
    await canvas.scrollIntoViewIfNeeded();
    const box = (await canvas.boundingBox())!;
    const clickCell = async (col: number, row: number) => {
      await page.mouse.click(box.x + col * 100 + 50, box.y + 30 + row * 30 + 15);
    };
    const cell = (col: number, row: number) => page.locator('[data-testid="inert-grid"]').locator(`#glide-cell-${col}-${row}`);

    // Vertical: Start (row 4) Shift+Up skips the merged “Below span” header
    // row to include GEORGE (row 2); Delete clears both data rows (the range
    // inflates to the enclosed span's columns, but the structural heading row
    // itself is never written).
    await clickCell(0, 4);
    await page.keyboard.press('Shift+ArrowUp');
    await page.keyboard.press('Backspace');
    await expect(page.getByTestId('inert-commits')).toHaveText('2:a,4:a,2:b,4:b,2:c,4:c');
    await expect(page.getByTestId('inert-commits')).not.toContainText('3:');
    await expect(cell(0, 3)).toContainText('Below span');

    // Horizontal: clicking Producers anchors at col 0; one Shift+Right skips
    // the merged span (A–C) and inert D action to reach Fringes (E). Delete
    // clears only the editable Fringes slot.
    await clickCell(1, 0);
    await expect(cell(0, 0)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Shift+ArrowRight');
    await page.keyboard.press('Backspace');
    await expect(page.getByTestId('inert-commits')).toHaveText('2:a,4:a,2:b,4:b,2:c,4:c,0:e');
    await expect(page.getByTestId('inert-commits')).not.toContainText('0:d');
    await expect(page.getByTestId('inert-action-clicks')).toHaveText('0');
  });

  test('range-to-edge keys and page moves skip inert boundaries', async ({ page }) => {
    await page.goto('/');
    const demo = page.getByTestId('glide-inert-card');
    await demo.scrollIntoViewIfNeeded();
    const canvas = page.locator('[data-testid="inert-grid"] canvas').first();
    await canvas.scrollIntoViewIfNeeded();
    const box = (await canvas.boundingBox())!;
    const clickCell = async (col: number, row: number) => {
      await page.mouse.click(box.x + col * 100 + 50, box.y + 30 + row * 30 + 15);
    };
    const cell = (col: number, row: number) => page.locator('[data-testid="inert-grid"]').locator(`#glide-cell-${col}-${row}`);
    const primary = process.platform === 'darwin' ? 'Meta' : 'Control';

    // PageDown's page target lands on the inert tail column A; the fallback
    // walks back to the nearest selectable row (row 4) instead of dead-ending.
    await clickCell(0, 3);
    await expect(cell(0, 3)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('PageDown');
    await expect(cell(0, 4)).toHaveAttribute('aria-selected', 'true');

    // Range-to-edge (Cmd/Ctrl+Shift+End) from GEORGE: the trailing row's inert
    // A cell makes the row skipped during the vertical edge scan, while the
    // horizontal scan reaches column E; clearing must not write tail B–E.
    await clickCell(0, 2);
    await expect(cell(0, 2)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press(`${primary}+Shift+End`);
    await page.keyboard.press('Backspace');
    await expect(page.getByTestId('inert-commits')).toContainText('4:e');
    await expect(page.getByTestId('inert-commits')).not.toContainText('5:');
  });

  test('dead-end caret navigation prevents page scroll and bumps the focus ring', async ({ page }) => {
    await page.goto('/');
    const demo = page.getByTestId('glide-inert-card');
    await demo.scrollIntoViewIfNeeded();
    const canvas = page.locator('[data-testid="inert-grid"] canvas').first();
    await canvas.scrollIntoViewIfNeeded();
    const box = (await canvas.boundingBox())!;
    const clickCell = async (col: number, row: number) => {
      await page.mouse.click(box.x + col * 100 + 50, box.y + 30 + row * 30 + 15);
    };
    const cell = (col: number, row: number) => page.locator('[data-testid="inert-grid"]').locator(`#glide-cell-${col}-${row}`);
    const bump = (dir: string) => page.locator(`[data-testid="inert-grid"] [data-glide-focus-bump="${dir}"]`);

    // Bottom-right cell: ArrowDown at the last row must not scroll the page.
    await clickCell(4, 4);
    await expect(cell(4, 4)).toHaveAttribute('aria-selected', 'true');
    const scrollBefore = await page.evaluate(() => window.scrollY);
    await page.keyboard.down('ArrowDown');
    await expect(bump('down')).toHaveCount(1);
    await page.keyboard.up('ArrowDown');
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollBefore);
    await expect(cell(4, 4)).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-testid="inert-grid"] [data-glide-focus-bump]')).toHaveCount(0, { timeout: 1500 });

    // Last column: Right shakes right; Shift+Left has nowhere selectable to
    // extend across the inert/merged cells, stays put and shakes left.
    await clickCell(4, 0);
    await expect(cell(4, 0)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.down('ArrowRight');
    await expect(bump('right')).toHaveCount(1);
    await page.keyboard.up('ArrowRight');
    await expect(page.locator('[data-testid="inert-grid"] [data-glide-focus-bump]')).toHaveCount(0, { timeout: 1500 });
    await page.keyboard.down('Shift');
    await page.keyboard.down('ArrowLeft');
    await expect(bump('left')).toHaveCount(1);
    await page.keyboard.up('ArrowLeft');
    await page.keyboard.up('Shift');
    await expect(cell(4, 0)).toHaveAttribute('aria-selected', 'true');
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollBefore);
  });
});

test('sticky category and account ancestors pin under the headers and stay clickable (RM-472)', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('glide-sticky-card');
  await demo.scrollIntoViewIfNeeded();
  const grid = page.getByTestId('sticky-grid');
  const scroller = grid.locator('.dvn-scroller').first();
  const pinned = grid.locator('[data-glide-sticky-rows]');
  await expect.poll(() => scroller.evaluate(el => el.scrollHeight > el.clientHeight + 100)).toBe(true);
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0');
  const box = (await grid.locator('canvas').first().boundingBox())!;
  const cellBounds = (row: number, colKey = 'item') => page.evaluate(([r, k]) => {
    const api = (window as any).__glideStickyDemo;
    return api ? api.cellBounds(r, k) as { x: number; y: number; width: number; height: number } | null : null;
  }, [row, colKey] as const);
  const clickSecondPinned = () => page.mouse.click(box.x + 50, box.y + 30 + 30 + 15);

  // 150px scroll lands inside A1 lines (before the next account reaches the
  // band): pin category 0 + account 1 fully at rest.
  await scroller.evaluate(el => { el.scrollTop = 150; el.dispatchEvent(new Event('scroll')); });
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,1');
  await clickSecondPinned();
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:1');

  // 260px lands inside A2 lines: the next account replaces the pinned row.
  await scroller.evaluate(el => { el.scrollTop = 260; el.dispatchEvent(new Event('scroll')); });
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,7');
  await clickSecondPinned();
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:7');

  // End of scroll lands inside Cast lines: category 13 + account 14.
  await scroller.evaluate(el => { el.scrollTop = 450; el.dispatchEvent(new Event('scroll')); });
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '13,14');
  await clickSecondPinned();
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:14');
  // Smooth push-out: at 170px the pinned stack is still 0,1 but the arriving
  // account header (row 7) sits at y=70. Account row 1 clips under category 0
  // (visible slice 60..70); y=65 hits it, y=85 falls through to body row 7.
  await scroller.evaluate(el => { el.scrollTop = 170; el.dispatchEvent(new Event('scroll')); });
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,1');
  await page.mouse.click(box.x + 50, box.y + 45);
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:0');
  await page.mouse.click(box.x + 50, box.y + 65);
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:1');
  await page.mouse.click(box.x + 50, box.y + 85);
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:7');
  // External bounds use the painted slice, not the full pushed row: the
  // account is clipped under category 0, so only y=60..70 is reported.
  const partial = await cellBounds(1);
  expect(partial).not.toBeNull();
  expect(Math.round(partial!.y - box.y)).toBe(60);
  expect(Math.round(partial!.height)).toBe(10);
  // Horizontal reveal still scrolls a partially clipped pinned row into view.
  await page.mouse.click(box.x + 50, box.y + 65);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => scroller.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await scroller.evaluate(el => { el.scrollLeft = 0; el.dispatchEvent(new Event('scroll')); });
  await expect.poll(() => scroller.evaluate(el => el.scrollLeft)).toBe(0);
  // Mid-row translateY still computes the smooth pushed geometry.
  await scroller.evaluate(el => { el.scrollTop = 185; el.dispatchEvent(new Event('scroll')); });
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,1');
  await page.mouse.click(box.x + 50, box.y + 75);
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:7');
  // Fully clipped pins are excluded from the pinned lookup: their bounds fall
  // back to the offscreen body row instead of overlapping the pinned headers.
  await scroller.evaluate(el => { el.scrollTop = 190; el.dispatchEvent(new Event('scroll')); });
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,1');
  const hidden = await cellBounds(1);
  expect(hidden).not.toBeNull();
  expect(hidden!.y).toBeLessThan(box.y);
  expect(hidden!.y + hidden!.height).toBeLessThanOrEqual(box.y);
});
