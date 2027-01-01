import { test, expect, type Page } from '@playwright/test';
import { setFloatingEngineMode } from './helpers';

/* Canonical coarse tokens: the sizing audit must stay desktop-identical on a
   fine pointer and interpolate proportionally on a coarse pointer at the three
   canonical knob stops (0 = desktop/minimum, 0.5 = default, 1 = full touch).
   SizingSection rows + the modal footer hero cover the owned families. */

const ROWS = {
  md: 'Text input — md (form)',
  prop: 'Text input — proportional',
  sm: 'Text input — sm',
  subtle: 'Button — subtle',
  outline: 'Button — outline',
  primary: 'Button — primary',
  minimal: 'Button — minimal',
  num: 'Number box',
  track: 'Seg — track (TOTAL)',
  dense: 'Seg — dense (TOTAL)',
  chrome: 'Seg — chrome (container)',
} as const;

async function setScale(page: Page, scale: 0 | 0.5 | 1) {
  const button = page.locator(`[data-testid="coarse-${scale}"]`);
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
}

async function rowHeight(page: Page, row: string): Promise<number> {
  return page.evaluate((label) => {
    const el = document.querySelector(`[data-size-row="${label}"] .pg-size-control`)?.firstElementChild;
    return el ? Math.round(el.getBoundingClientRect().height * 10) / 10 : -1;
  }, row);
}

async function footerStyle(page: Page) {
  const trigger = page.locator('[data-testid="fit-modal-open"]');
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const save = page.locator('[data-testid="fit-modal-save"]');
  await expect(save).toBeVisible();
  await expect.poll(() => save.evaluate((el) => getComputedStyle(el).padding)).toBeTruthy();
  const style = await save.evaluate((el) => {
    const cs = getComputedStyle(el);
    return { fontSize: cs.fontSize, padding: cs.padding };
  });
  await page.keyboard.press('Escape');
  await expect(save).toBeHidden();
  return style;
}

test('fine pointer: every scale keeps the exact desktop control geometry', async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, 'fine-pointer desktop geometry');
  await page.goto('/#sizing');
  await expect(page.locator('[data-testid="sizing-demo"]')).toBeVisible();
  expect(await page.evaluate(() => matchMedia('(pointer: coarse)').matches)).toBe(false);

  const expected: Record<keyof typeof ROWS, number> = {
    md: 30, prop: 30, sm: 30, subtle: 30, outline: 30, primary: 30,
    minimal: 30, num: 30, track: 30, dense: 26, chrome: 30,
  };
  for (const scale of [0, 0.5, 1] as const) {
    await setScale(page, scale);
    for (const key of Object.keys(ROWS) as (keyof typeof ROWS)[]) {
      await expect.poll(() => rowHeight(page, ROWS[key]), { message: `${key} @ desktop scale ${scale}` })
        .toBeCloseTo(expected[key], 0);
    }
    expect(await footerStyle(page)).toEqual({ fontSize: '12px', padding: '8px 24px' });
  }
});

test('coarse pointer: live scale changes interpolate owned controls + modal footer', async ({ page, hasTouch }) => {
  test.skip(!hasTouch, 'coarse pointer sizing');
  await page.goto('/#sizing');
  await expect(page.locator('[data-testid="sizing-demo"]')).toBeVisible();
  expect(await page.evaluate(() => matchMedia('(pointer: coarse)').matches)).toBe(true);

  const expected: Record<keyof typeof ROWS, [number, number, number]> = {
    /* Scale 0 = exact desktop compact parity (inputs have NO forced floor/leading). */
    md: [30, 38, 40],
    prop: [30, 38, 40],
    sm: [30, 36, 38],
    subtle: [30, 35.5, 39],
    outline: [30, 35.5, 39],
    primary: [30, 35.5, 39],
    minimal: [30, 34, 38],
    num: [30, 38, 40],
    track: [30, 36, 42],
    dense: [26, 34, 42],
    chrome: [30, 36, 42],
  };
  const scales = [0, 0.5, 1] as const;
  const footerExpected = [
    { fontSize: '12px', padding: '8px 24px' },
    { fontSize: '13px', padding: '9px 26px' },
    { fontSize: '14px', padding: '10px 28px' },
  ];
  for (let i = 0; i < scales.length; i++) {
    const scale = scales[i];
    await setScale(page, scale);
    for (const key of Object.keys(ROWS) as (keyof typeof ROWS)[]) {
      const target = expected[key][i];
      await expect.poll(async () => {
        const measured = await rowHeight(page, ROWS[key]);
        return measured > 0 && Math.abs(measured - target) <= 1;
      }, { message: `${key} @ coarse scale ${scale} (expected ~${target}px)` }).toBe(true);
    }
    expect(await footerStyle(page)).toEqual(footerExpected[i]);
  }
});

/* Menu density (MenuDensityProvider) — Glide-opened pickers request compact.
   Fine pointers get compact rows/inputs/buttons; coarse pointers ignore the
   request and keep the canonical coarse tokens at every knob stop. */
async function compactOptionStyle(locator: import('@playwright/test').Locator) {
  return locator.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      pt: cs.paddingTop,
      pb: cs.paddingBottom,
      pl: cs.paddingLeft,
      pr: cs.paddingRight,
      fs: cs.fontSize,
      lh: cs.lineHeight,
    };
  });
}

const COMPACT_FINE = { pt: '5px', pb: '5px', pl: '10px', pr: '10px', fs: '11px', lh: '16px' };

test('compact menu density: fine pointers compact across portals, engines and modals', async ({ page, hasTouch }) => {
  test.skip(!!hasTouch, 'fine-pointer compact density');
  for (const engine of ['legacy', 'next'] as const) {
    await page.goto('/');
    if (engine === 'next') await setFloatingEngineMode(page, 'next');
    const demo = page.getByTestId('compact-density-demo');
    await demo.scrollIntoViewIfNeeded();

    // PickerField → SearchMenu panel (portaled).
    await page.getByTestId('compact-picker').locator('[data-search-trigger]').click();
    const panel = page.locator('[data-search-panel]');
    await expect(panel).toBeVisible();
    const pickerOption = panel.locator('[data-search-item]').first();
    await expect.poll(() => compactOptionStyle(pickerOption)).toEqual(COMPACT_FINE);
    expect(await panel.evaluate(el => !!el.closest('[data-floating-layer]'))).toBe(engine === 'next');
    await page.keyboard.press('Escape');
    await expect(panel).toHaveCount(0);

    // DropdownMenu + nested DropdownSubmenu rows.
    await page.getByTestId('compact-dropdown-trigger').click();
    const menu = page.locator('[role="menu"]').first();
    await expect(menu).toBeVisible();
    await expect.poll(() => compactOptionStyle(menu.getByRole('menuitem', { name: 'Compact row' }))).toEqual(COMPACT_FINE);
    const subTrigger = menu.getByRole('menuitem', { name: 'Submenu' });
    await subTrigger.hover();
    await page.keyboard.press('Enter');
    const sub = page.locator('[role="menu"]').last();
    await expect(sub).toBeVisible();
    await expect.poll(() => compactOptionStyle(sub.getByRole('menuitem', { name: 'Nested row' }))).toEqual(COMPACT_FINE);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await expect(page.locator('[role="menu"]')).toHaveCount(0);

    // ContextMenu rows.
    await page.getByTestId('compact-context-trigger').click();
    const ctxRow = page.getByRole('menuitem', { name: 'Context row' });
    await expect(ctxRow).toBeVisible();
    await expect.poll(() => compactOptionStyle(ctxRow)).toEqual(COMPACT_FINE);
    await page.keyboard.press('Escape');
    await expect(ctxRow).toHaveCount(0);

    // ItemManager rows + compact row action buttons.
    await page.getByTestId('compact-itemmanager-trigger').click();
    const imRow = page.locator('[data-im-row] [role="menuitem"]').first();
    await expect(imRow).toBeVisible();
    await expect.poll(() => compactOptionStyle(imRow)).toEqual(COMPACT_FINE);
    const rename = page.getByRole('menuitem', { name: 'Rename Alpha', exact: true });
    const renameBox = await rename.boundingBox();
    expect(Math.round(renameBox!.width)).toBe(20);
    expect(Math.round(renameBox!.height)).toBe(20);
    await page.keyboard.press('Escape');
    await expect(imRow).toHaveCount(0);

    // FormulaInput input + its suggestion SearchMenu both inherit compact.
    const formula = page.getByTestId('compact-formula-input');
    const formulaInput = formula.locator('input, textarea').first();
    await formulaInput.click();
    await expect.poll(() => formulaInput.evaluate(el => {
      const cs = getComputedStyle(el);
      return { pt: cs.paddingTop, pl: cs.paddingLeft, fs: cs.fontSize, lh: cs.lineHeight };
    })).toEqual({ pt: '5px', pl: '10px', fs: '12px', lh: '16px' });
    await formulaInput.fill('ROU');
    const suggestionPanel = page.locator('[data-search-panel]');
    await expect(suggestionPanel).toBeVisible();
    const suggestion = suggestionPanel.locator('[data-search-item]').first();
    await expect.poll(() => compactOptionStyle(suggestion)).toEqual(COMPACT_FINE);
    await page.keyboard.press('Escape');
    await expect(suggestionPanel).toHaveCount(0);

    // Modal portaled from the provider subtree: compact footer + compact menu.
    await page.getByTestId('compact-modal-open').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const save = dialog.getByTestId('compact-modal-save');
    await expect.poll(() => save.evaluate(el => {
      const cs = getComputedStyle(el);
      return { fs: cs.fontSize, pad: cs.padding };
    })).toEqual({ fs: '11px', pad: '6px 18px' });
    await dialog.getByTestId('compact-modal-menu-trigger').click();
    const modalRow = page.getByRole('menuitem', { name: 'Modal compact row' });
    await expect(modalRow).toBeVisible();
    await expect.poll(() => compactOptionStyle(modalRow)).toEqual(COMPACT_FINE);
    await page.keyboard.press('Escape');
    await expect(modalRow).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  }
});

test('compact menu density: scale 0 parity, coarse tokens once the knob is > 0', async ({ page, hasTouch }) => {
  test.skip(!hasTouch, 'coarse pointer sizing');
  await page.goto('/');
  const expected = [
    /* Scale 0 is desktop/compact parity: compact density is honoured on coarse. */
    { scale: 0 as const, row: { pt: '5px', pb: '5px', pl: '10px', pr: '10px', fs: '11px', lh: '16px' } },
    { scale: 0.5 as const, row: { pt: '10px', pb: '10px', pl: '14px', pr: '14px', fs: '13px', lh: '20px' } },
    { scale: 1 as const, row: { pt: '12px', pb: '12px', pl: '16px', pr: '16px', fs: '14px', lh: '22px' } },
  ];
  for (const entry of expected) {
    await setScale(page, entry.scale);
    const demo = page.getByTestId('compact-density-demo');
    await demo.scrollIntoViewIfNeeded();
    await page.getByTestId('compact-picker').locator('[data-search-trigger]').tap();
    const panel = page.locator('[data-search-panel]');
    await expect(panel).toBeVisible();
    const option = panel.locator('[data-search-item]').first();
    await expect.poll(() => compactOptionStyle(option), { message: `coarse scale ${entry.scale}` }).toEqual(entry.row);
    await page.keyboard.press('Escape');
    await expect(panel).toHaveCount(0);
  }
  // Compact modal footer buttons stay coarse too (default 0.5 scale).
  await setScale(page, 0.5);
  await page.getByTestId('compact-modal-open').tap();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const save = dialog.getByTestId('compact-modal-save');
  await expect.poll(() => save.evaluate(el => {
    const cs = getComputedStyle(el);
    return { fs: cs.fontSize, pad: cs.padding };
  })).toEqual({ fs: '13px', pad: '9px 26px' });
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});
