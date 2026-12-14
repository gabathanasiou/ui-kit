import { test, expect } from '@playwright/test';

/* DatePicker quick-jump: clicking the month–year header swaps to a month
   grid with a typable year box — two clicks to any month in any year. */

const picker = (page: import('@playwright/test').Page) =>
  page.locator('[data-section="inputs"] .border.rounded-lg.overflow-hidden');

async function dateName(page: import('@playwright/test').Page, y: number, m: number, day: number) {
  return page.evaluate(([yy, mm, dd]) => new Date(yy, mm - 1, dd).toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  }), [y, m, day]);
}

async function monthYearName(page: import('@playwright/test').Page, y: number, m: number) {
  return page.evaluate(([yy, mm]) => new Date(yy, mm - 1, 1).toLocaleDateString(undefined, {
    month: 'long', year: 'numeric',
  }), [y, m]);
}

async function todayWord(page: import('@playwright/test').Page) {
  return page.evaluate(() => new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' }).format(0, 'day'));
}

test('the month–year header opens a month grid and jumps', async ({ page }) => {
  await page.goto('/');
  const p = picker(page);
  await expect(p.locator('.text-sm.font-semibold')).toContainText(/2026/);

  // label click → month grid
  await p.getByRole('button', { name: 'Select year and month' }).click();
  await expect(p.getByRole('button', { name: 'Dec', exact: true })).toBeVisible();
  await expect(p.getByRole('button', { name: 'Sep', exact: true })).toBeVisible();

  // pick a month → back to the day view on that month
  await p.getByRole('button', { name: 'Mar', exact: true }).click();
  await expect(p.locator('.text-sm.font-semibold')).toContainText('March 2026');
});

test('the year box is typable (Enter commits, Escape reverts)', async ({ page }) => {
  await page.goto('/');
  const p = picker(page);
  await p.getByRole('button', { name: 'Select year and month' }).click();

  // Enter commits the typed year
  const year = p.getByRole('textbox', { name: 'Year' });
  await year.fill('2028');
  await page.keyboard.press('Enter');
  await expect(year).toHaveValue('2028');

  // jump to a month in that year
  await p.getByRole('button', { name: 'Dec', exact: true }).click();
  await expect(p.locator('.text-sm.font-semibold')).toContainText('December 2028');

  // Escape reverts an uncommitted draft
  await p.getByRole('button', { name: 'Select year and month' }).click();
  await year.fill('1999');
  await page.keyboard.press('Escape');
  await expect(year).toHaveValue('2028');
});

test('the year chevrons step one year in the month grid', async ({ page }) => {
  await page.goto('/');
  const p = picker(page);
  await p.getByRole('button', { name: 'Select year and month' }).click();
  const year = p.getByRole('textbox', { name: 'Year' });
  await expect(year).toHaveValue(String(new Date().getFullYear()));
  await p.getByRole('button', { name: 'Next year' }).click();
  await expect(year).toHaveValue(String(new Date().getFullYear() + 1));
  await p.getByRole('button', { name: 'Previous year' }).click();
  await expect(year).toHaveValue(String(new Date().getFullYear()));
});

test('Today jumps back to the current month from anywhere', async ({ page }) => {
  await page.goto('/');
  const p = picker(page);
  await p.getByRole('button', { name: 'Select year and month' }).click();
  const year = p.getByRole('textbox', { name: 'Year' });
  await year.fill('2031');
  await page.keyboard.press('Enter');
  await p.getByRole('button', { name: 'Today' }).click();
  await expect(p.locator('.text-sm.font-semibold')).toContainText(String(new Date().getFullYear()));
});

test('day buttons announce full dates, selection state and today separately', async ({ page }) => {
  await page.goto('/');
  const p = picker(page);
  const now = await page.evaluate(() => {
    const d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
  });
  const group = p.getByRole('group', { name: await monthYearName(page, now.y, now.m) });
  await expect(group).toBeVisible();

  const todayLabel = `${await dateName(page, now.y, now.m, now.d)}, ${await todayWord(page)}`;
  const today = group.getByRole('button', { name: todayLabel, exact: true });
  await expect(today).toHaveAttribute('aria-current', 'date');
  await expect(today).toHaveAttribute('aria-pressed', 'false');
  const todaySnap = await group.ariaSnapshot();
  expect(todaySnap).toContain(`button "${todayLabel}"`);

  const otherDay = now.d === 1 ? 2 : 1;
  const otherLabel = await dateName(page, now.y, now.m, otherDay);
  const other = group.getByRole('button', { name: otherLabel, exact: true });
  await expect(other).toHaveAttribute('aria-pressed', 'false');
  expect(await other.getAttribute('aria-current')).toBeNull();

  // Selecting a day announces pressed; today keeps its own current state.
  await other.click();
  await expect(other).toHaveAttribute('aria-pressed', 'true');
  await expect(other).not.toHaveAttribute('aria-current', 'date');
  const chip = p.getByRole('button', { name: `Remove ${otherLabel}`, exact: true });
  await expect(chip).toBeVisible();
  expect(await group.ariaSnapshot()).toContain(`button "${otherLabel}" [pressed]`);

  // Today can be selected too: both states remain distinguishable.
  await today.click();
  await expect(today).toHaveAttribute('aria-pressed', 'true');
  await expect(today).toHaveAttribute('aria-current', 'date');
  const todayFull = await dateName(page, now.y, now.m, now.d);
  await expect(p.getByRole('button', { name: `Remove ${todayFull}`, exact: true })).toBeVisible();
});

test('day grid roves with arrow keys across months and chip removal keeps focus logical', async ({ page }) => {
  await page.goto('/');
  const p = picker(page);
  const header = p.getByRole('button', { name: 'Select year and month' });

  // Jump to a deterministic month: January 2030.
  await header.click();
  const year = p.getByRole('textbox', { name: 'Year' });
  await year.fill('2030');
  await page.keyboard.press('Enter');
  await p.getByRole('button', { name: 'Jan', exact: true }).click();

  const jan1 = await dateName(page, 2030, 1, 1);
  const feb1 = await dateName(page, 2030, 2, 1);
  const feb2 = await dateName(page, 2030, 2, 2);
  const mar2 = await dateName(page, 2030, 3, 2);
  await expect(p.getByRole('button', { name: jan1, exact: true })).toBeFocused();

  // One roving tab stop in the day grid.
  const group = p.getByRole('group', { name: await monthYearName(page, 2030, 1) });
  expect(await group.getByRole('button').evaluateAll(els => els.filter(el => (el as HTMLElement).tabIndex === 0).length)).toBe(1);

  // Jan 1 + 4 rows (28 days) + 2 days = Jan 31; ArrowRight crosses into February.
  for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowDown');
  for (let i = 0; i < 2; i++) await page.keyboard.press('ArrowRight');
  await expect(p.getByRole('button', { name: await dateName(page, 2030, 1, 31), exact: true })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(header).toHaveText('February 2030');
  const feb1Btn = p.getByRole('button', { name: feb1, exact: true });
  await expect(feb1Btn).toBeFocused();
  await expect(feb1Btn).toHaveAttribute('aria-pressed', 'false');

  // Enter toggles selection (native button activation, once).
  await page.keyboard.press('Enter');
  await expect(feb1Btn).toHaveAttribute('aria-pressed', 'true');
  await expect(p.getByRole('button', { name: `Remove ${feb1}`, exact: true })).toBeVisible();

  // Space selects the next day too; PageDown/PageUp move by month and back.
  await page.keyboard.press('ArrowRight');
  const feb2Btn = p.getByRole('button', { name: feb2, exact: true });
  await expect(feb2Btn).toBeFocused();
  await page.keyboard.press('Space');
  await expect(feb2Btn).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('PageDown');
  await expect(header).toHaveText('March 2030');
  await expect(p.getByRole('button', { name: mar2, exact: true })).toBeFocused();
  await page.keyboard.press('PageUp');
  await expect(header).toHaveText('February 2030');
  await expect(feb2Btn).toBeFocused();

  // Two selected dates: removing the first chip moves focus to the next one,
  // and each chip names the full date it removes.
  const chips = p.getByRole('button', { name: /^Remove / });
  await expect(chips).toHaveCount(2);
  const feb1Chip = p.getByRole('button', { name: `Remove ${feb1}`, exact: true });
  const feb2Chip = p.getByRole('button', { name: `Remove ${feb2}`, exact: true });
  expect(await feb1Chip.ariaSnapshot()).toContain(`button "Remove ${feb1}"`);
  await feb1Chip.focus();
  await page.keyboard.press('Enter');
  await expect(feb1Chip).toHaveCount(0);
  await expect(feb2Chip).toBeFocused();
  await expect(feb1Btn).toHaveAttribute('aria-pressed', 'false');

  // Removing the last chip returns focus to that day's button.
  await page.keyboard.press('Enter');
  await expect(chips).toHaveCount(0);
  await expect(feb2Btn).toBeFocused();
  await expect(feb2Btn).toHaveAttribute('aria-pressed', 'false');
});
