import { test, expect } from '@playwright/test';

/* Theme regression: dark + neutral (zinc/"none") checked controls are BLACK
   with WHITE marks — never the light-gray fill that vanished on dark. */

/* Primary CTA identity (roadmap 332): the fill is the project HEADER step and
   survives a neutral surface (where `data-accent` resolves to zinc). */
test('primary fill is the identity header step — including on a neutral surface', async ({ page }) => {
  await page.goto('/');
  const primary = page.getByTestId('theme-lab-primary');

  await page.getByTestId('theme-accent-emerald').click();
  await expect(primary).toHaveCSS('background-color', 'rgb(2, 44, 34)');

  await page.getByTestId('theme-accent-blue').click();
  await expect(primary).toHaveCSS('background-color', 'rgb(23, 37, 84)');

  await page.getByTestId('theme-accent-zinc').click();
  await expect(primary).toHaveCSS('background-color', 'rgb(9, 9, 11)');

  /* Neutral surface must NOT drop the identity from the ONE primary action. */
  await page.getByTestId('theme-accent-blue').click();
  await page.getByTestId('theme-chrome-toggle').click();
  await expect(primary).toHaveCSS('background-color', 'rgb(23, 37, 84)');
});

/* The registered modal primary (Button solid / ModalFooterButton hero):
   raised zinc in the mode, project accent on an accent surface. */
test('solid primary themes with the surface', async ({ page }) => {
  await page.goto('/');
  const solid = page.getByTestId('theme-lab-solid');

  /* dark + emerald + accent surface → emerald-800 */
  await expect(solid).toHaveCSS('background-color', 'rgb(6, 95, 70)');

  /* neutral surface → the dark mode's raised zinc */
  await page.getByTestId('theme-chrome-toggle').click();
  await expect(solid).toHaveCSS('background-color', 'rgb(39, 39, 42)');

  /* light mode → the light mode's raised zinc */
  await page.getByTestId('theme-mode-light').click();
  await expect(solid).toHaveCSS('background-color', 'rgb(24, 24, 27)');
});

test('dark + zinc: checked checkbox and radio are black with white marks', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('theme-mode-dark').click();
  await page.getByTestId('theme-accent-zinc').click();

  const indicator = page
    .locator('label')
    .filter({ hasText: 'Send the call sheet to cast' })
    .locator('.ui-check-indicator')
    .first();
  await expect(indicator).toHaveCSS('color', 'rgb(0, 0, 0)');
  await expect(indicator.locator('rect')).toHaveCSS('stroke', 'rgb(255, 255, 255)');
  await expect(indicator.locator('path')).toHaveCSS('stroke', 'rgb(255, 255, 255)');

  const radio = page.locator('[data-testid="theme-lab"] .ui-radio-circle').first();
  await expect(radio).toHaveCSS('background-color', 'rgb(0, 0, 0)');
  await expect(radio).toHaveCSS('border-color', 'rgb(255, 255, 255)');
  await expect(radio).toHaveCSS('border-width', '1px');
  await expect(radio.locator('.ui-radio-dot')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
});

test('RadioList is a labelled radio group with announced selection and arrow navigation', async ({ page }) => {
  await page.goto('/');
  const group = page.getByRole('radiogroup', { name: 'Unit' });
  const main = group.getByRole('radio', { name: 'Main unit' });
  const second = group.getByRole('radio', { name: 'Second unit' });
  await expect(main).toBeChecked();
  await expect(second).not.toBeChecked();

  const snapshot = await group.ariaSnapshot();
  expect(snapshot).toContain('radiogroup "Unit"');
  expect(snapshot).toContain('radio "Main unit" [checked]');
  expect(snapshot).toContain('radio "Second unit"');
  expect(snapshot).not.toContain('radio "Second unit" [checked]');

  // Arrow keys move both focus and selection; Space keeps the focused choice.
  await main.focus();
  await page.keyboard.press('ArrowRight');
  await expect(second).toBeChecked();
  await expect(second).toBeFocused();
  await expect(main).not.toBeChecked();
  await page.keyboard.press('ArrowLeft');
  await expect(main).toBeChecked();
  await expect(main).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(second).toBeChecked();
  await page.keyboard.press('ArrowUp');
  await expect(main).toBeChecked();
  await page.keyboard.press('Space');
  await expect(main).toBeChecked();

  // Single tab stop: Tab leaves the group instead of walking its radios.
  await page.keyboard.press('Tab');
  expect(await group.getByRole('radio').evaluateAll(els => els.some(el => el === document.activeElement))).toBe(false);

  // Clicking the row label selects; clicking the already-selected row keeps it.
  await group.getByText('Second unit', { exact: true }).click();
  await expect(second).toBeChecked();
  await group.getByText('Second unit', { exact: true }).click();
  await expect(second).toBeChecked();
});
