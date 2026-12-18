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
  // The valid expression shows highlighted references from the host callback.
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

