import { test, expect } from '@playwright/test';

/* Dialog (confirm/prompt/alert) specs — the dialogs render THROUGH the kit
   Modal (flat chrome), so they inherit the morph + one-dim backdrop. */

test('confirm dialog: flat chrome, cancel/confirm resolve', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByTestId('dlg-confirm');
  await trigger.click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('Delete Scene?');
  await expect(dialog).toContainText('This can be restored from Trash.');

  /* Flat chrome: no header/footer bars (the non-flat Modal header carries
     `border-b border-zinc-800`). */
  await expect(dialog.locator('.border-b')).toHaveCount(0);

  /* Roadmap 389: the flat close variant is named and has a real hit target. */
  const close = dialog.getByRole('button', { name: 'Close' });
  await expect(close).toHaveAccessibleName('Close');
  const closeBox = (await close.boundingBox())!;
  const coarse = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  const closeHit = await page.evaluate(() => {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ui-menu-touch-target'));
    return Number.isFinite(v) && v > 0 ? v : 24;
  });
  expect(closeBox.width).toBeGreaterThanOrEqual(closeHit - 0.5);
  expect(closeBox.height).toBeGreaterThanOrEqual(closeHit - 0.5);
  const flatMetrics = await close.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const icon = el.querySelector('svg')?.getBoundingClientRect();
    const points = [
      [r.left + 4, r.top + r.height / 2],
      [r.right - 4, r.top + r.height / 2],
      [r.left + r.width / 2, r.top + 4],
      [r.left + r.width / 2, r.bottom - 4],
    ];
    return {
      box: { width: r.width, height: r.height },
      icon: icon ? { width: icon.width, height: icon.height } : null,
      hits: points.map(([x, y]) => document.elementFromPoint(x, y)?.closest('[data-modal-close]') === el),
      offIcon: { x: r.left + 4, y: r.top + r.height / 2 },
    };
  });
  expect(flatMetrics.icon).not.toBeNull();
  expect(flatMetrics.icon!.width).toBeLessThan(flatMetrics.box.width - 8);
  expect(flatMetrics.hits.every(Boolean)).toBe(true);

  /* Enter = the primary function (the Modal's footer Enter-confirm). */
  await page.keyboard.press('Enter');
  await expect(trigger.locator('..')).toContainText('confirm → true');
  await expect(trigger).toBeFocused();

  /* Click/tap the flat Close off-icon hit area — it dismisses and restores. */
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  if (coarse) await page.touchscreen.tap(flatMetrics.offIcon.x, flatMetrics.offIcon.y);
  else await page.mouse.click(flatMetrics.offIcon.x, flatMetrics.offIcon.y);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(trigger.locator('..')).toContainText('confirm → false');
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(trigger.locator('..')).toContainText('confirm → true');
  await expect(trigger).toBeFocused();

  /* Dialogs WITH a Cancel dismiss on backdrop (outside-click = Cancel). */
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.mouse.click(10, 10);
  await expect(trigger.locator('..')).toContainText('confirm → false');
  await expect(trigger).toBeFocused();
});

test('danger confirm: red solid confirm + DNWA checkbox', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('dlg-danger').click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('Permanently delete all trash items?');
  await expect(dialog.getByRole('checkbox')).toBeVisible();
  /* Tailwind v4 red-600 resolves to oklch (not rgb). Poll the computed value
     with a prefix match: WebKit serializes the lightness/chroma with extra
     precision (…27.325001), Chromium trims it. */
  await expect.poll(() =>
    dialog.getByRole('button', { name: 'Confirm' }).evaluate(el => getComputedStyle(el).backgroundColor),
  ).toMatch(/^oklch\(0\.577 0\.245 27\.325/);

  /* The kit Checkbox's native input is sr-only (1×1, overlapped by the pill)
     — click the pill LABEL, which activates the input. */
  await dialog.locator('.ui-checkbox').click();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('dlg-danger').locator('..')).toContainText('danger → true');

  /* Suppressed for 24h: re-opening resolves immediately without UI. */
  await page.getByTestId('dlg-danger').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByTestId('dlg-danger').locator('..')).toContainText('danger → true');
});

test('danger confirm DNWA: reset button re-opens; suppressed state is labelled', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.removeItem('playground_dnwa_empty_trash'));

  /* Reset while suppressed: the dialog opens again. */
  await page.getByTestId('dnwa-reset').click();
  await page.getByTestId('dlg-danger').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Cancel' }).click();

  /* Re-suppress (checkbox + confirm), then the auto-resolve is VISIBLE. */
  await page.getByTestId('dlg-danger').click();
  await page.getByRole('dialog').locator('.ui-checkbox').click();
  await page.keyboard.press('Enter');
  await page.getByTestId('dlg-danger').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByTestId('dlg-danger').locator('..')).toContainText('danger → true (suppressed)');

  /* Reset clears the suppression entirely. */
  await page.getByTestId('dnwa-reset').click();
  await page.getByTestId('dlg-danger').click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('prompt: default value, Enter resolves, Escape cancels', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByTestId('dlg-prompt');
  await trigger.click();

  const dialog = page.getByRole('dialog');
  const input = dialog.locator('input');
  await expect(input).toBeVisible();
  await expect(input).toHaveValue('Untitled Project');

  await input.fill('Town - Night');
  await input.press('Enter');
  await expect(trigger.locator('..')).toContainText('prompt → Town - Night');
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.getByRole('dialog').locator('input').press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(trigger.locator('..')).toContainText('prompt → null');
  await expect(trigger).toBeFocused();
});

test('alert: OK resolves', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByTestId('dlg-alert');
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('Your project is up to date.');
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toHaveCount(0);
  /* Alerts need attention: NOT dismissible by outside click, Escape, or an X
     button — only OK closes. */
  await expect(dialog.getByRole('button', { name: 'Close' })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await page.mouse.click(10, 10);
  await expect(page.getByRole('dialog')).toHaveCount(1);
  await dialog.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(trigger.locator('..')).toContainText('alert → ok');
  await expect(trigger).toBeFocused();
});

test('dialog over a modal: stack morph, exactly one dim layer', async ({ page }) => {
  await page.goto('/');
  const hostOpener = page.getByTestId('dlg-over-host');
  await hostOpener.click();
  await expect(page.getByRole('dialog').filter({ hasText: 'Host modal' })).toBeVisible();
  const dialogOpener = page.getByTestId('dlg-in-host');
  await dialogOpener.click();

  const dims = page.locator('.ui-modal-overlay');
  await expect(dims).toHaveCount(2); /* one overlay per open Modal instance */
  /* Exactly one VISIBLE dim layer: the top (dialog) dims, the bottom (host)
     modal's overlay clears via the [data-modal-stack] :has() sibling rule. */
  const topDim = dims.last();
  const bottomDim = dims.first();
  await expect(topDim).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.2)');
  await expect(bottomDim).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

  await page.getByRole('dialog').filter({ hasText: 'Over modal' }).getByRole('button', { name: 'Confirm' }).click();
  await expect(hostOpener.locator('..')).toContainText('over-modal → true');
  await expect(page.getByRole('dialog').filter({ hasText: 'Host modal' })).toBeVisible();
  await expect(dialogOpener).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(hostOpener).toBeFocused();
});

test('nested dialog: Back returns to the parent, Save/Cancel close the whole stack to the page opener', async ({ page }) => {
  await page.goto('/');
  const pageOpener = page.getByTestId('dlg-spawn-open');
  await pageOpener.click();
  const dialogs = page.locator('[role="dialog"]');
  await expect(dialogs).toHaveCount(1);

  const childOpener = page.getByTestId('dlg-spawn-child');
  await childOpener.click();
  await expect(dialogs).toHaveCount(2);
  await expect(page.getByRole('heading', { name: 'Nested dialog' })).toBeVisible();

  await page.getByTestId('dlg-nested-back').click();
  await expect(dialogs).toHaveCount(1);
  await expect(childOpener).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialogs).toHaveCount(0);
  await expect(pageOpener).toBeFocused();

  /* Save/Cancel intentionally close BOTH stacked dialogs in one commit. The
     host restores the page opener; the child restore must not clobber it. */
  for (const actionTestId of ['dlg-nested-save', 'dlg-nested-cancel']) {
    await pageOpener.click();
    await expect(dialogs).toHaveCount(1);
    await page.getByTestId('dlg-spawn-child').click();
    await expect(dialogs).toHaveCount(2);
    await page.getByTestId(actionTestId).click();
    await expect(dialogs).toHaveCount(0);
    await expect(pageOpener).toBeFocused();
    expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('MAIN');
  }
});
