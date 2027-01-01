import { test, expect, type Page } from '@playwright/test';

/** Knob-aware Glide row/header geometry (fixture base sizes as floors). */
async function glideGeom(page: Page, baseRow = 30, baseHeader = 30) {
  return page.evaluate(({ baseRow, baseHeader }: { baseRow: number; baseHeader: number }) => {
    const cs = getComputedStyle(document.documentElement);
    const num = (name: string, fallback: number) => {
      const v = parseFloat(cs.getPropertyValue(name));
      return Number.isFinite(v) && v > 0 ? v : fallback;
    };
    return { row: Math.max(baseRow, num('--ui-glide-row-height', 28)), header: Math.max(baseHeader, num('--ui-glide-header-height', 30)) };
  }, { baseRow, baseHeader });
}

/** Contrast ratio between an element's text colour and its painted surface. */
async function textContrast(page: Page, selector: string): Promise<number> {
  return page.evaluate(sel => {
    const el = document.querySelector(sel);
    if (!el) return 0;
    const parse = (c: string) => (c.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
    const lum = (rgb: number[]) => {
      const [r, g, b] = rgb.map(v => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    let node: Element | null = el;
    let bg = 'rgba(0, 0, 0, 0)';
    while (node && (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent')) {
      bg = getComputedStyle(node).backgroundColor;
      node = node.parentElement;
    }
    const l1 = lum(parse(getComputedStyle(el).color));
    const l2 = lum(parse(bg));
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }, selector);
}

/* Roadmap 466/468/469/471/477 — kit editing & data APIs:
   FormulaInput + FormulaBrowser, GhostValueText, SelectionStatsBar with the
   headless hook, and the date/time typed-math adapter interaction. Pure logic
   is covered by vitest; these prove the browser wiring only. */

test('paste edits only the focused sheet when another sheet retains a selection', async ({ page }) => {
  await page.goto('/#table-outline');
  const fringes = page.locator('[data-glide-outline-fringes]');
  const accounts = page.locator('[data-glide-outline-accounts]');
  const first = '#glide-cell-0-0';
  for (const sheet of [fringes, accounts]) {
    await sheet.click({ position: { x: 55, y: 45 } });
    await expect(sheet.locator('canvas:focus')).toHaveCount(1);
  }
  const original = await fringes.locator(first).innerText();
  await accounts.locator('canvas:focus').evaluate(canvas => {
    const data = new DataTransfer();
    data.setData('text/plain', '1234');
    canvas.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  });
  await expect(accounts.locator(first)).toHaveText('1234');
  await expect(fringes.locator(first)).toHaveText(original);
});

async function runNumericDemos(page: Page) {
  {
const card = page.getByTestId('numeric-entry-card');
await card.scrollIntoViewIfNeeded();
const demo = page.getByTestId('numeric-entry-demo');
const input = demo.getByTestId('numeric-entry-input');
await expect(input).toHaveValue('500/2+500');
await expect(input).toHaveAttribute('data-numeric-status', 'valid');
await expect(demo.locator('[data-formula-preview]')).toContainText('500/2+500 → 750');
await input.press('Enter');
await expect(demo.getByTestId('numeric-entry-commits')).toHaveText('committed 500/2+500');
await expect(demo.getByTestId('numeric-entry-saved')).toHaveText('base: 750');
await expect(input).toHaveValue('750');

// Division by zero blocks Enter with an accessible error and no commit.
await input.fill('1/0');
await expect(input).toHaveAttribute('data-numeric-status', 'invalid');
await expect(input).toHaveAttribute('aria-invalid', 'true');
await expect(demo.getByRole('alert')).toContainText('Cannot divide by zero.');
await input.press('Enter');
await expect(input).toHaveValue('1/0');
await expect(demo.getByTestId('numeric-entry-commits')).toHaveText('committed 500/2+500');

// Escape cancels the draft and restores the saved value.
await input.press('Escape');
await expect(input).toHaveValue('750');

// Explicit adjustment previews the baseline equation and commits once.
await input.fill('*2');
await expect(demo.locator('[data-formula-preview]')).toContainText('750 × 2 → 1500');
await input.press('Enter');
await expect(demo.getByTestId('numeric-entry-saved')).toHaveText('base: 1500');
await expect(input).toHaveValue('1500');

// Disabled is visibly distinct from a valid zero value.
const disabled = demo.getByTestId('numeric-entry-disabled');
await expect(disabled).toHaveValue('0');
await expect(disabled).toBeDisabled();

  }
  {
await page.getByTestId('numeric-grid-card').scrollIntoViewIfNeeded();
const cell = (id: string) => page.getByTestId(`numeric-cell-${id}`);
const selection = page.getByTestId('numeric-grid-selection');
const undo = page.getByTestId('numeric-grid-undo');
const editor = page.getByTestId('numeric-grid-editor');
const popover = page.locator('[data-formula-popover]');
await expect(undo).toBeDisabled();
await expect(cell('r2-c')).toHaveText('0');

// Direct arithmetic without = previews and stores one value, staying put.
await cell('r1-a').click();
await expect(selection).toHaveText('1 cell selected');
await page.keyboard.press('5');
await expect(editor).toBeFocused();
await editor.pressSequentially('00/2+500');
await expect(editor).toHaveValue('500/2+500');
await expect(editor).not.toHaveAttribute('aria-invalid', 'true');
await expect(popover).toContainText('500/2+500 → 750');
await editor.press('Enter');
await expect(cell('r1-a')).toHaveAttribute('data-value', '750');
await expect(cell('r1-a')).toHaveAttribute('aria-selected', 'true');
await expect(undo).toBeEnabled();
await undo.click();
await expect(cell('r1-a')).toHaveAttribute('data-value', '10');
await expect(undo).toBeDisabled();

// Range adjustment seeds every selected cell from its own snapshot; one undo.
await cell('r1-a').click();
await cell('r2-a').click({ modifiers: ['Shift'] });
await expect(selection).toHaveText('2 cells selected');
await page.keyboard.press('*');
await expect(editor).toBeFocused();
await editor.pressSequentially('2');
await expect(popover).toContainText('15 × 2 → 30');
await editor.press('Enter');
await expect(cell('r1-a')).toHaveAttribute('data-value', '20');
await expect(cell('r2-a')).toHaveAttribute('data-value', '30');
await expect(selection).toHaveText('2 cells selected');
await undo.click();
await expect(cell('r1-a')).toHaveAttribute('data-value', '10');
await expect(cell('r2-a')).toHaveAttribute('data-value', '15');

// CELL/ME snapshot resolves per target and never stores the token.
await cell('r1-a').click();
await cell('r2-a').click({ modifiers: ['Shift'] });
await page.keyboard.press('C');
await expect(editor).toBeFocused();
await editor.pressSequentially('ELL/2+5');
await expect(editor).toHaveValue('CELL/2+5');
await expect(popover).toContainText('CELL/2+5 → 12.5');
await editor.press('Enter');
await expect(cell('r1-a')).toHaveAttribute('data-value', '10');
await expect(cell('r2-a')).toHaveAttribute('data-value', '12.5');
await expect(cell('r2-a')).not.toContainText('CELL');
await undo.click();
await expect(cell('r2-a')).toHaveAttribute('data-value', '15');

// Plain literal Enter moves down; Tab moves right; Escape cancels.
await cell('r1-a').click();
await page.keyboard.press('7');
await expect(editor).toHaveValue('7');
await editor.press('Enter');
await expect(cell('r1-a')).toHaveAttribute('data-value', '7');
await expect(cell('r2-a')).toHaveAttribute('aria-selected', 'true');
await page.keyboard.press('8');
await expect(editor).toHaveValue('8');
await editor.press('Tab');
await expect(cell('r2-a')).toHaveAttribute('data-value', '8');
await expect(cell('r2-b')).toHaveAttribute('aria-selected', 'true');
await cell('r1-b').click();
await page.keyboard.press('Enter');
await expect(editor).toHaveValue('100');
await editor.fill('999');
await editor.press('Escape');
await expect(cell('r1-b')).toHaveAttribute('data-value', '100');
await expect(page.getByTestId('numeric-grid-status')).toHaveText('Edit cancelled');

// A leading minus stays a literal negative in the generic kit grid (kit
// keeps roadmap 476 literal semantics; Budget adds explicit Math intent).
await cell('r2-b').click();
await page.keyboard.press('-');
const negativeEditor = page.getByTestId('numeric-grid-editor');
await expect(negativeEditor).toBeFocused();
await negativeEditor.pressSequentially('5');
await expect(page.locator('[data-formula-popover]')).toHaveCount(0);
await negativeEditor.press('Enter');
await expect(cell('r2-b')).toHaveAttribute('data-value', '-5');
await undo.click();
await expect(cell('r2-b')).toHaveAttribute('data-value', '200');

  }
  {
await page.goto('/');
await page.getByTestId('numeric-grid-card').scrollIntoViewIfNeeded();
const cell = (id: string) => page.getByTestId(`numeric-cell-${id}`);
const status = page.getByTestId('numeric-grid-status');
const pasteText = async (text: string) => {
  await page.evaluate((value) => {
    const grid = document.querySelector('[data-testid="numeric-grid"]');
    if (!grid) throw new Error('numeric grid missing');
    const data = new DataTransfer();
    data.setData('text/plain', value);
    grid.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  }, text);
};

await cell('r1-a').click();
await pasteText('10+5\t1/0');
// All-or-nothing: the valid cell is not written either.
await expect(cell('r1-a')).toHaveAttribute('data-value', '10');
await expect(cell('r1-b')).toHaveAttribute('data-value', '100');
await expect(status).toHaveText('1 cell not changed — nothing was written');
const errors = page.getByTestId('numeric-grid-errors');
await expect(errors).toBeVisible();
await errors.locator('summary').click();
await expect(errors).toContainText('Rate row 1: Cannot divide by zero.');
await expect(page.getByTestId('numeric-grid-undo')).toBeDisabled();

// A valid paste writes both cells in one undo entry.
await cell('r1-a').click();
await pasteText('(2+3)*4\t100/2+100');
await expect(cell('r1-a')).toHaveAttribute('data-value', '20');
await expect(cell('r1-b')).toHaveAttribute('data-value', '150');
await expect(errors).toHaveCount(0);
await expect(status).toHaveText('Pasted 2 cells');
await page.getByTestId('numeric-grid-undo').click();
await expect(cell('r1-a')).toHaveAttribute('data-value', '10');
await expect(cell('r1-b')).toHaveAttribute('data-value', '100');

// Division by zero blocks Enter in the editor; Escape cancels cleanly.
await cell('r1-c').click();
await page.keyboard.press('1');
const editor = page.getByTestId('numeric-grid-editor');
await expect(editor).toBeFocused();
await editor.pressSequentially('/0');
await expect(editor).toHaveAttribute('data-numeric-status', 'invalid');
await expect(page.locator('[data-formula-popover]')).toContainText('Cannot divide by zero.');
await editor.press('Enter');
await expect(editor).toBeVisible();
await expect(cell('r1-c')).toHaveAttribute('data-value', '2');
await editor.press('Escape');
await expect(page.getByTestId('numeric-grid-editor')).toHaveCount(0);
await expect(cell('r1-c')).toHaveAttribute('data-value', '2');
await expect(cell('r2-c')).toHaveText('0');
  }
}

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
  await expect(page.getByTestId('formula-draft-value')).toHaveText('SHOOT_DAYS * 2 + ROUND(');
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
  await expect(page.getByTestId('formula-commit-log')).toHaveText('No commits yet');
  await expect(page.getByTestId('formula-cancel-count')).toHaveText('1');

  // Invalid draft shows an accessible error, clears decorations and blocks Enter.
  await input.fill('NOPE + 1');
  await expect(demo.locator('[data-formula-reference]')).toHaveCount(0);
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(demo.locator('[data-formula-preview] [data-formula-result]')).toHaveText('#REF!');
  await expect(demo.getByRole('alert')).toContainText('Unknown symbol NOPE');
  await input.press('Enter');
  await expect(page.getByTestId('formula-commit-log')).toHaveText('No commits yet');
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
  await expect(page.getByTestId('formula-committed-value')).toHaveText('SHOOT_DAYS * 3');
  await expect(page.getByTestId('formula-commit-log')).toHaveText('SHOOT_DAYS * 3 · changed · stay');
  await page.getByTestId('formula-input-card').locator('.pg-card-hint').click();
  await expect(page.getByTestId('formula-commit-log')).toHaveText('SHOOT_DAYS * 3 · changed · stay');
  await expect(page.getByTestId('formula-commit-count')).toHaveText('1');

  // Blur commits an ordinary edited draft once with changed=true.
  await input.fill('SHOOT_DAYS + 4');
  await expect(input).not.toHaveAttribute('aria-invalid', 'true');
  await page.getByTestId('formula-input-card').locator('.pg-card-hint').click();
  await expect(page.getByTestId('formula-commit-log')).toContainText('SHOOT_DAYS + 4 · changed · stay');
  await expect(demo.locator('[data-formula-reference]')).toHaveCount(0);

  // A leading `=` is consumed as the entry trigger and never stored.
  await input.fill('=PREP_WEEKS + 1');
  await expect(page.getByTestId('formula-entry-triggers')).toHaveText('1');
  await expect(input).toHaveValue('PREP_WEEKS + 1');
  await expect(demo.locator('[data-formula-reference="PREP_WEEKS"]')).toHaveCount(1);
});

test('formula input: preview popover shows result/detail/equation/error, describes errors and hides on blur', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('formula-popover-demo');
  const input = demo.getByTestId('formula-popover-input').locator('[role="combobox"]');
  await input.scrollIntoViewIfNeeded();
  await input.focus();
  await input.evaluate(el => el.setSelectionRange(el.value.length, el.value.length));
  const popover = page.locator('[data-formula-popover]');
  await expect(popover).toBeVisible();
  // Legacy engine portals a fixed panel to body; the next engine portals an
  // absolute child into the per-document floating layer.
  const expectedPosition = await page.evaluate(() => (
    localStorage.getItem('ui-kit:floating-engine') === 'next' ? 'absolute' : 'fixed'
  ));
  await expect(popover).toHaveCSS('position', expectedPosition);
  await expect(popover.locator('[data-formula-preview] [data-formula-result]')).toHaveText('16');
  await expect(popover.locator('[data-formula-equation]')).toContainText('× 2');
  await expect(popover.locator('[data-formula-detail]')).toContainText('SHOOT_DAYS = 8');
  const box = await popover.boundingBox();
  const viewport = page.viewportSize()!;
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height + 1);

  await expect(demo.locator('[data-formula-reference="SHOOT_DAYS"]')).toHaveCount(1);
  await input.fill('NOPE + 1');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  const describedBy = await input.getAttribute('aria-describedby');
  expect(describedBy).toBeTruthy();
  const errorText = page.locator(`[id="${describedBy}"]`);
  await expect(errorText).toHaveRole('alert');
  await expect(errorText).toContainText('Unknown symbol NOPE');
  await expect(demo.locator('[data-formula-reference]')).toHaveCount(0);
  await input.press('Enter');
  await expect(demo.getByTestId('formula-popover-commits')).toHaveText('0');

  await input.fill('SHOOT_DAYS * 3');
  await expect(popover.locator('[data-formula-preview] [data-formula-result]')).toHaveText('24');
  await input.press('Enter');
  await expect(demo.getByTestId('formula-popover-commits')).toHaveText('1');
  await page.getByTestId('formula-popover-card').locator('.pg-card-hint').click();
  await expect(page.locator('[data-formula-popover]')).toHaveCount(0);

  // Generic host proof (no Budget): the same kit field drives Math adjustment
  // and Absolute replace through host preview/leading props and storage.
  const math = page.getByTestId('formula-math-demo');
  await math.scrollIntoViewIfNeeded();
  const mathInput = math.getByTestId('formula-math-input').locator('[role="combobox"]');
  const mathPopover = page.locator('[data-formula-popover]');
  await expect(math.getByTestId('formula-math-stored')).toHaveText('10');
  await expect(math.getByTestId('formula-math-leading')).toHaveText('10');
  await mathInput.focus();
  await mathInput.fill('*2');
  await expect(mathPopover.locator('[data-formula-result]')).toHaveText('20');
  await mathInput.press('Enter');
  await expect(math.getByTestId('formula-math-stored')).toHaveText('20');
  await expect(math.getByTestId('formula-math-commits')).toHaveText('1');
  await expect(mathInput).toHaveValue('');
  await math.getByTestId('formula-math-undo').click();
  await expect(math.getByTestId('formula-math-stored')).toHaveText('10');

  // Zero is a real result; division by zero blocks commit and Escape cancels.
  await mathInput.focus();
  await mathInput.fill('*0');
  await expect(mathPopover.locator('[data-formula-result]')).toHaveText('0');
  await mathInput.press('Enter');
  await expect(math.getByTestId('formula-math-stored')).toHaveText('0');
  await math.getByTestId('formula-math-undo').click();
  await expect(math.getByTestId('formula-math-stored')).toHaveText('10');
  await mathInput.focus();
  await mathInput.fill('/0');
  await expect(mathPopover).toContainText('Cannot divide by zero');
  await mathInput.press('Enter');
  await expect(math.getByTestId('formula-math-commits')).toHaveText('2');
  await mathInput.press('Escape');
  await expect(math.getByTestId('formula-math-cancels')).toHaveText('1');
  await expect(math.getByTestId('formula-math-stored')).toHaveText('10');

  await math.getByTestId('formula-math-mode-replace').click();
  await expect(math.getByTestId('formula-math-leading')).toHaveText('10 →');
  await mathInput.focus();
  await mathInput.fill('CELL/2+5');
  await expect(mathPopover.locator('[data-formula-result]')).toHaveText('Replace with 10');
  await mathInput.fill('CELL+5');
  await expect(mathPopover.locator('[data-formula-result]')).toHaveText('Replace with 15');
  await mathInput.press('Enter');
  await expect(math.getByTestId('formula-math-stored')).toHaveText('15');
  await expect(math.getByTestId('formula-math-commits')).toHaveText('3');
  await mathInput.focus();
  await mathInput.fill('1/0');
  await expect(mathPopover).toContainText('Cannot divide by zero');
  await mathInput.press('Escape');
  await expect(math.getByTestId('formula-math-stored')).toHaveText('15');
});

test('formula input: wrap mode swaps to an auto-growing textarea, caps height, preserves caret and commits on Enter', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('formula-wrap-demo');
  const wrapRoot = demo.getByTestId('formula-wrap-input');
  const field = wrapRoot.locator('[role="combobox"]');
  await field.scrollIntoViewIfNeeded();
  await field.click();
  await expect(wrapRoot.locator('input[role="combobox"]')).toHaveCount(1);
  await expect(field).toHaveValue('SHOOT_DAYS * 2');
  const mirror = wrapRoot.locator('[data-formula-decorations]');
  await expect(mirror).toHaveCount(1);

  const longDraft = 'SHOOT_DAYS * 2 + SHOOT_DAYS * 2 + SHOOT_DAYS * 2 + SHOOT_DAYS * 2 + SHOOT_DAYS * 2';
  await field.evaluate(el => { el.focus(); el.select(); });
  await page.keyboard.insertText(longDraft);
  const textarea = wrapRoot.locator('textarea[role="combobox"]');
  await expect(textarea).toHaveCount(1);
  await expect(textarea).toHaveValue(longDraft);
  await expect(mirror).toContainText('SHOOT_DAYS');
  const [fieldBox, mirrorBox] = await Promise.all([textarea.boundingBox(), mirror.boundingBox()]);
  expect(fieldBox).not.toBeNull();
  expect(mirrorBox).not.toBeNull();
  expect(Math.abs(fieldBox!.x - mirrorBox!.x)).toBeLessThan(1);
  expect(Math.abs(fieldBox!.width - mirrorBox!.width)).toBeLessThan(1);
  const metrics = await textarea.evaluate(el => ({
    clientHeight: el.clientHeight,
    scrollHeight: el.scrollHeight,
    overflowY: getComputedStyle(el).overflowY,
    lineHeight: parseFloat(getComputedStyle(el).lineHeight) || 16,
    padY: (parseFloat(getComputedStyle(el).paddingTop) || 0) + (parseFloat(getComputedStyle(el).paddingBottom) || 0),
  }));
  expect(metrics.overflowY).toBe('auto');
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight);
  expect(metrics.clientHeight).toBeLessThanOrEqual(metrics.lineHeight * 3 + metrics.padY + 1);
  expect(await textarea.evaluate(el => el.selectionStart)).toBe(longDraft.length);

  await textarea.evaluate(el => { el.focus(); el.select(); });
  await page.keyboard.insertText('SHOOT_DAYS * 3');
  const back = wrapRoot.locator('input[role="combobox"]');
  await expect(back).toHaveCount(1);
  await expect(back).toHaveValue('SHOOT_DAYS * 3');
  expect(await back.evaluate(el => el.selectionStart)).toBe('SHOOT_DAYS * 3'.length);
  await back.press('Shift+Enter');
  await expect(back).toHaveValue('SHOOT_DAYS * 3');
  await expect(demo.getByTestId('formula-wrap-commits')).toHaveText('No commits yet');
  await back.press('Enter');
  await expect(demo.getByTestId('formula-wrap-commits')).toHaveText('SHOOT_DAYS * 3');
  await page.getByTestId('formula-wrap-card').locator('.pg-card-hint').click();
  await expect(wrapRoot.locator('[data-formula-decorations]')).toHaveCount(0);

  // Bare inline-grid core: host prefix slot, no field chrome, inline marker.
  const bare = demo.getByTestId('formula-bare-input').locator('[role="combobox"]');
  await expect(bare).toHaveAttribute('data-formula-inline', '');
  await expect(demo.getByTestId('formula-bare-prefix')).toHaveText('=');
  await expect(bare).toHaveCSS('border-top-width', '0px');
  await expect(bare).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});

test('formula input: grouped suggestions expose counts, detail rows, selectedId and custom render', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('formula-suggestions-demo');
  const input = demo.locator('[role="combobox"]');
  await input.scrollIntoViewIfNeeded();
  await input.focus();
  const panel = page.locator('[data-search-panel]');
  await expect(panel).toBeVisible();
  await expect(panel).toContainText('Properties');
  await expect(panel).toContainText('References');
  const rateRow = panel.locator('[data-search-item="prop:Rate"]');
  await expect(rateRow.locator('[data-suggestion-detail]')).toHaveText('rate in the line currency');
  await expect(rateRow.locator('[data-suggestion-checked]')).toHaveText('selected');
  await rateRow.click();
  await expect(input).toHaveValue('Rate');
  await expect(demo.getByTestId('formula-suggestions-draft')).toHaveText('Rate');
  await expect(demo.getByTestId('formula-suggestions-applied')).toHaveText('prop:Rate|payload');
});

test('formula input: host keyboard hook edits atoms and selection changes are observable', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('formula-hook-demo');
  const input = demo.locator('[role="combobox"]');
  await input.scrollIntoViewIfNeeded();
  await input.focus();
  await input.evaluate(el => el.setSelectionRange(el.value.length, el.value.length));
  await input.press('ArrowLeft');
  await expect(demo.getByTestId('formula-hook-selection')).toHaveText('5:7');
  await input.press('Enter');
  await expect(demo.getByTestId('formula-hook-picks')).toHaveText('1');
  await expect(input).toHaveValue('@A + @B');

  // Backspace with the selected atom lets native delete the selection; then
  // Backspace at an atom's end peels it via the host hook.
  await input.press('Backspace');
  await expect(input).toHaveValue('@A + ');
  await expect(demo.getByTestId('formula-hook-selection')).toHaveText('5:5');
  await input.press('ArrowLeft');
  await input.press('ArrowLeft');
  await input.press('ArrowLeft');
  await expect(demo.getByTestId('formula-hook-selection')).toHaveText('2:2');
  await input.press('Backspace');
  await expect(input).toHaveValue(' + ');
  await expect(demo.getByTestId('formula-hook-draft')).toHaveText(' + ');
  await expect(demo.getByTestId('formula-hook-selection')).toHaveText('0:0');

  // Delete at an atom's start removes it via the host hook.
  await demo.getByTestId('formula-hook-reset').click();
  await expect(input).toHaveValue('@A + @B');
  await expect(demo.getByTestId('formula-hook-selection')).toHaveText('5:5');
  await input.press('Delete');
  await expect(input).toHaveValue('@A + ');
  await expect(demo.getByTestId('formula-hook-draft')).toHaveText('@A + ');
});

test('formula browser book variant: categories, details, insert/reference/copy actions and keyboard navigation', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('formula-book-demo');
  await demo.scrollIntoViewIfNeeded();
  await demo.getByTestId('formula-book-open-insert').click();
  let dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  let search = dialog.locator('[data-formula-browser-search]');
  await expect(search).toBeFocused();
  const functions = dialog.locator('[data-formula-browser-category="functions"]');
  await expect(functions).toContainText('Functions');
  await expect(functions).toContainText('2');
  await expect(dialog.locator('[data-formula-browser-details]')).toContainText('Shoot days');
  await expect(dialog.locator('[data-formula-browser-example]')).toContainText('SHOOT_DAYS * 2');

  await functions.click();
  await expect(dialog.locator('[data-formula-browser-entry]')).toHaveCount(2);
  await dialog.locator('[data-formula-browser-entry="MAX"]').click();
  await expect(dialog.locator('[data-formula-browser-details]')).toContainText('MAX');
  await expect(dialog.locator('[data-formula-browser-example]')).toContainText('MAX(Qty, 10)');
  await expect(dialog.locator('[data-formula-browser-action="insert"]')).toContainText('Insert');
  await dialog.locator('[data-formula-browser-action="insert"]').click();
  await expect(dialog).toHaveCount(0);
  await expect(demo.getByTestId('formula-book-inserted')).toHaveText('MAX(');

  await demo.getByTestId('formula-book-open-insert').click();
  dialog = page.getByRole('dialog');
  search = dialog.locator('[data-formula-browser-search]');
  await expect(search).toBeFocused();
  await expect(dialog.locator('[data-formula-browser-details]')).toContainText('Shoot days');
  await search.press('ArrowDown');
  await expect(dialog.locator('[data-formula-browser-details]')).toContainText('Prep weeks');
  await search.press('Enter');
  await expect(dialog).toHaveCount(0);
  await expect(demo.getByTestId('formula-book-inserted')).toHaveText('MAX( / PREP_WEEKS');

  await demo.getByTestId('formula-book-open-insert').click();
  dialog = page.getByRole('dialog');
  search = dialog.locator('[data-formula-browser-search]');
  await search.fill('reference another');
  const referenceAction = dialog.locator('[data-formula-browser-action="reference"]');
  await expect(referenceAction).toContainText('Insert @');
  await referenceAction.click();
  await expect(dialog).toHaveCount(0);
  await expect(demo.getByTestId('formula-book-references')).toHaveText('1');

  await demo.getByTestId('formula-book-open-copy').click();
  dialog = page.getByRole('dialog');
  search = dialog.locator('[data-formula-browser-search]');
  await search.fill('ROUND');
  await expect(dialog.locator('[data-formula-browser-entry]')).toHaveCount(1);
  const copyAction = dialog.locator('[data-formula-browser-action="copy"]');
  await expect(copyAction).toContainText('Copy syntax');
  await copyAction.click();
  await expect(copyAction).toContainText('Copied');
  await expect(dialog).toBeVisible();
  await expect(demo.getByTestId('formula-book-copied')).toHaveText('ROUND(');
  await search.fill('#REF');
  await expect(dialog.locator('[data-formula-browser-entry="ERR_REF"]')).toBeVisible();
  await expect(dialog.locator('[data-formula-browser-action]')).toHaveCount(0);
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

  // Kit mode tokens: the bar surface/text follow the ambient scope in both
  // modes (no hardcoded white/dark: classes), keeping the summary readable.
  const statSelector = '[data-testid="selection-stats-bar"] [data-stat-id="sum"] > span';
  await expect(bar).toHaveCSS('background-color', 'rgb(24, 24, 27)');
  expect(await textContrast(page, statSelector)).toBeGreaterThan(7);
  await page.evaluate(() => window.scrollTo(0, 0)); // theme controls live under the sticky bar
  await page.getByTestId('theme-mode-light').click();
  await page.getByTestId('theme-accent-zinc').click();
  await expect(bar).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  expect(await textContrast(page, statSelector)).toBeGreaterThan(7);

  await demo.getByTestId('stats-select-none').click();
  await expect(bar).toHaveAttribute('data-stats-status', 'empty');
  await expect(bar).toContainText('No values selected'); // no stale total from the previous selection
  await expect(bar.locator('[data-stat-id="sum"]')).toHaveCount(0);
});

test('date/time typed math (RM-477) and inline numeric calculator/plain numeric grid (RM-476)', async ({ page }) => {
  await page.goto('/');
  const card = page.getByTestId('datetime-entry-card');
  await card.scrollIntoViewIfNeeded();
  const demo = page.getByTestId('datetime-entry-demo');
  const input = demo.getByTestId('datetime-input');
  const preview = page.locator('[data-formula-popover]');
  await expect(demo.getByTestId('datetime-value')).toHaveText('08:00');
  await input.fill('=+2h 5m');
  await expect(preview).toContainText('08:00 + 2h 5m → 10:05');
  await input.press('Enter');
  await expect(demo.getByTestId('datetime-value')).toHaveText('10:05');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('1');
  await expect(input).toHaveValue('10:05');
  // A second Enter with no new draft commits nothing more.
  await input.press('Enter');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('1');

  // Escape cancels the draft without touching the committed value.
  await input.fill('=+30m');
  await expect(preview).toContainText('10:05 + 30m → 10:35');
  await input.press('Escape');
  await expect(input).toHaveValue('10:05');
  await expect(demo.getByTestId('datetime-value')).toHaveText('10:05');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('1');
  await expect(preview).toHaveCount(0);

  // Plain clock entry normalizes (730 → 07:30) and previews the formatted value.
  await input.fill('730');
  await expect(input).toHaveAttribute('data-datetime-status', 'valid');
  await expect(preview).toContainText('07:30');
  await input.press('Enter');
  await expect(demo.getByTestId('datetime-value')).toHaveText('07:30');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('2');

  // Overnight carry reports the next day alongside the wrapped time.
  await input.fill('23:45');
  await input.press('Enter');
  await input.fill('=+30m');
  await expect(preview).toContainText('23:45 + 30m → 00:15');
  await expect(preview).toContainText('+1 day');
  await input.press('Enter');
  await expect(demo.getByTestId('datetime-value')).toHaveText('00:15');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('4');

  // Unsupported operators block Enter with an accessible error and no write.
  await input.fill('=*2');
  await expect(input).toHaveAttribute('data-datetime-status', 'invalid');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(preview.locator('[role="alert"]')).toContainText('Clocks cannot be multiplied or divided.');
  await input.press('Enter');
  await expect(demo.getByTestId('datetime-value')).toHaveText('00:15');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('4');
  await input.press('Escape');

  // Linked time: signed offsets without `=` stay live raw expressions; Math on
  // the linked base creates a fixed override and explains that in the preview.
  await demo.getByText(/Linked time \(signed offsets/).click();
  await input.fill('+30m');
  await expect(input).toHaveAttribute('data-datetime-mode', 'live');
  await expect(preview).toContainText('→ 00:45');
  await input.press('Enter');
  await expect(demo.getByTestId('datetime-value')).toHaveText('+30m');
  await expect(demo.getByTestId('datetime-formatted')).toContainText('00:45');
  await expect(demo.getByTestId('datetime-commits')).toHaveText('5');
  await input.fill('=+30m');
  await expect(preview).toContainText('00:45 + 30m → 01:15');
  await expect(preview).toContainText('Math on a linked time creates a fixed override.');
  await input.press('Escape');
  await expect(input).toHaveValue('+30m');
  await demo.getByText(/Linked time \(signed offsets/).click();

  // 12-hour display preference changes rendering only; storage stays 24h/live raw.
  await input.fill('19:30');
  await input.press('Enter');
  await demo.getByRole('button', { name: '12-hour' }).click();
  await expect(demo.getByTestId('datetime-value')).toHaveText('19:30');
  await expect(demo.getByTestId('datetime-formatted')).toHaveText('· 7:30 PM');

  // Date arithmetic: leap day, month-end clamp, locale display and elapsed rejection.
  const dateInput = demo.getByTestId('datetime-date-input');
  await dateInput.fill('=+1d');
  await expect(preview).toContainText('28/02/2028 + 1d → 29/02/2028');
  await dateInput.press('Enter');
  await expect(demo.getByTestId('datetime-date-value')).toHaveText('2028-02-29');
  await expect(demo.getByTestId('datetime-date-formatted')).toContainText('29/02/2028');
  await expect(demo.getByTestId('datetime-date-commits')).toHaveText('1');
  await dateInput.fill('2028-01-31');
  await dateInput.press('Enter');
  await dateInput.fill('=+1mo');
  await expect(preview).toContainText('31/01/2028 + 1mo → 29/02/2028');
  await dateInput.press('Enter');
  await expect(demo.getByTestId('datetime-date-value')).toHaveText('2028-02-29');
  await dateInput.fill('=+2h');
  await expect(preview.locator('[role="alert"]')).toContainText('Dates accept calendar offsets');
  await dateInput.press('Enter');
  await expect(demo.getByTestId('datetime-date-value')).toHaveText('2028-02-29');
  await expect(demo.getByTestId('datetime-date-commits')).toHaveText('3');
  await dateInput.press('Escape');

  // Duration maths: per-target snapshot, scaling, zero divisor, valid zero vs empty.
  const durationInput = demo.getByTestId('datetime-duration-input');
  const durationValue = demo.getByTestId('datetime-duration-value');
  await expect(durationValue).toHaveText('90 min');
  await expect(demo.getByTestId('datetime-duration-formatted')).toContainText('1h 30m');
  await durationInput.fill('=+2h 5m');
  await expect(preview).toContainText('1h 30m + 2h 5m → 3h 35m');
  await durationInput.press('Enter');
  await expect(durationValue).toHaveText('215 min');
  await expect(demo.getByTestId('datetime-duration-formatted')).toContainText('3h 35m');
  await expect(demo.getByTestId('datetime-duration-commits')).toHaveText('1');
  await durationInput.fill('=÷0');
  await expect(preview.locator('[role="alert"]')).toContainText('Cannot divide by zero.');
  await durationInput.press('Enter');
  await expect(durationValue).toHaveText('215 min');
  await durationInput.fill('=×2');
  await expect(preview).toContainText('3h 35m × 2 → 7h 10m');
  await durationInput.press('Enter');
  await expect(durationValue).toHaveText('430 min');
  await durationInput.fill('0');
  await durationInput.press('Enter');
  await expect(durationValue).toHaveText('0 min');
  await expect(demo.getByTestId('datetime-duration-formatted')).toHaveText('· 0m');
  await durationInput.fill('');
  await durationInput.press('Enter');
  await expect(durationValue).toHaveText('0 min');
  await expect(durationInput).toHaveValue('');
  await durationInput.fill('1h junk');
  await expect(preview.locator('[role="alert"]')).toContainText('Enter an elapsed duration');
  await durationInput.press('Enter');
  await expect(durationValue).toHaveText('0 min');
  await durationInput.press('Escape');

  // Focus, Tab commit, read-only / disabled / unknown states and a11y wiring.
  await dateInput.fill('2028-03-01');
  await dateInput.press('Tab');
  await expect(demo.getByTestId('datetime-date-value')).toHaveText('2028-03-01');
  await expect(demo.getByTestId('datetime-date-commits')).toHaveText('4');
  await expect(demo.getByTestId('datetime-clock-disabled')).toBeDisabled();
  await expect(demo.getByTestId('datetime-clock-unknown')).toHaveAttribute('placeholder', 'No time set');
  await expect(demo.getByTestId('datetime-clock-unknown')).not.toHaveAttribute('readonly', 'false');
  await expect(demo.getByTestId('datetime-duration-zero')).toHaveValue('0m');
  await expect(demo.getByTestId('datetime-date-locked')).toHaveAttribute('readonly', '');

  // RM-476 inline numeric calculator + plain numeric grid (folded in to keep the spec cap).
  await runNumericDemos(page);
});

test('inert cells and merged spans: Right/Left exit spans, vertical skips inert, Tab skips inert, entering from below anchors then restores the intended column (RM-463)', async ({ page }) => {
  await page.goto('/');
  const demo = page.getByTestId('glide-inert-card');
  await demo.scrollIntoViewIfNeeded();
  const canvas = page.locator('[data-testid="inert-grid"] canvas').first();
  await canvas.scrollIntoViewIfNeeded();
  const box = (await canvas.boundingBox())!;
  const clickCell = async (col: number, row: number) => {
    const g = await glideGeom(page);
    await page.mouse.click(box.x + col * 100 + 50, box.y + g.header + row * g.row + g.row / 2);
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
    const g = await glideGeom(page);
    await page.mouse.click(box.x + col * 100 + 50, box.y + g.header + row * g.row + g.row / 2);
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
      const g = await glideGeom(page);
    await page.mouse.click(box.x + col * 100 + 50, box.y + g.header + row * g.row + g.row / 2);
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
      const g = await glideGeom(page);
    await page.mouse.click(box.x + col * 100 + 50, box.y + g.header + row * g.row + g.row / 2);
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
      const g = await glideGeom(page);
    await page.mouse.click(box.x + col * 100 + 50, box.y + g.header + row * g.row + g.row / 2);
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
  const g = await glideGeom(page);
  const k = g.row / 30;
  const scrollTo = (top: number) => scroller.evaluate((el, v) => { el.scrollTop = v; el.dispatchEvent(new Event('scroll')); }, top * k);
  const clickY = (y: number) => page.mouse.click(box.x + 50, box.y + g.header + (y - 30) * k);
  const clickSecondPinned = () => clickY(30 + 30 + 15);

  // 150px scroll lands inside A1 lines (before the next account reaches the
  // band): pin category 0 + account 1 fully at rest.
  await scrollTo(150);
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,1');
  await clickSecondPinned();
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:1');

  // 260px lands inside A2 lines: the next account replaces the pinned row.
  await scrollTo(260);
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,7');
  await clickSecondPinned();
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:7');

  // End of scroll lands inside Cast lines: category 13 + account 14.
  await scrollTo(450);
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '13,14');
  await clickSecondPinned();
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:14');
  // Smooth push-out: at 170px the pinned stack is still 0,1 but the arriving
  // account header (row 7) sits below. Account row 1 clips under category 0;
  // the upper point hits it, the lower falls through to body row 7.
  await scrollTo(170);
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,1');
  await clickY(45);
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:0');
  await clickY(65);
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:1');
  await clickY(85);
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:7');
  // External bounds use the painted slice, not the full pushed row: the
  // account is clipped under category 0, so only the visible slice is reported.
  const partial = await cellBounds(1);
  expect(partial).not.toBeNull();
  expect(Math.round(partial!.y - box.y)).toBe(Math.round(g.header + 30 * k));
  expect(Math.abs(partial!.height - 10 * k)).toBeLessThanOrEqual(1.5);
  // Horizontal reveal still scrolls a partially clipped pinned row into view.
  await clickY(65);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => scroller.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await scroller.evaluate(el => { el.scrollLeft = 0; el.dispatchEvent(new Event('scroll')); });
  await expect.poll(() => scroller.evaluate(el => el.scrollLeft)).toBe(0);
  // Mid-row translateY still computes the smooth pushed geometry.
  await scrollTo(185);
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,1');
  await clickY(75);
  await expect(page.getByTestId('sticky-clicks')).toHaveText('clicked: 0:7');
  // Fully clipped pins are excluded from the pinned lookup: their bounds fall
  // back to the offscreen body row instead of overlapping the pinned headers.
  await scrollTo(190);
  await expect(pinned).toHaveAttribute('data-glide-sticky-rows', '0,1');
  const hidden = await cellBounds(1);
  expect(hidden).not.toBeNull();
  expect(hidden!.y).toBeLessThan(box.y);
  expect(hidden!.y + hidden!.height).toBeLessThanOrEqual(box.y);
});

/* RM-467 — opt-in generic pending draft rows over the kit edit sessions. The
   canvas is not queryable; the demo exposes window.__glidePendingDraftsDemo
   (cellBounds/openEditor) and asserts host-visible results/status. */
test.describe('Glide pending draft rows (RM-467)', () => {
  type Bounds = { x: number; y: number; width: number; height: number };

  async function stableBounds(page: Page, row: number, colKey: string): Promise<Bounds> {
    let previous = '';
    let current: Bounds | null = null;
    await expect.poll(async () => {
      const next = await page.evaluate(({ row, colKey }) => {
        const api = (window as any).__glidePendingDraftsDemo;
        return api ? api.cellBounds(row, colKey) as Bounds | null : null;
      }, { row, colKey });
      const key = next ? `${Math.round(next.x)},${Math.round(next.y)},${Math.round(next.width)},${Math.round(next.height)}` : '';
      const stable = !!key && key === previous;
      previous = key;
      if (next) current = next;
      return stable;
    }, { timeout: 3000 }).toBe(true);
    if (!current) throw new Error(`no bounds for ${row}:${colKey}`);
    return current;
  }

  async function openCard(page: Page) {
    await page.goto('/#glide-editing');
    const demo = page.getByTestId('pending-drafts-demo');
    await demo.scrollIntoViewIfNeeded();
    await expect(demo).toBeVisible();
    return demo;
  }

  async function editorField(page: Page) {
    const editor = page.locator('[data-glide-overlay-layer] textarea').first();
    await expect(editor).toBeVisible();
    await expect(editor).toBeFocused();
    return editor;
  }

  async function openEditorViaApi(page: Page, row: number, colKey: string) {
    await expect.poll(async () => page.evaluate(({ row, colKey }) => {
      const api = (window as any).__glidePendingDraftsDemo;
      return api ? !!api.cellBounds(row, colKey) : false;
    }, { row, colKey }), { timeout: 3000 }).toBe(true);
    await page.evaluate(({ row, colKey }) => {
      const api = (window as any).__glidePendingDraftsDemo;
      api?.openEditor(row, colKey);
    }, { row, colKey });
  }

  async function fillCell(page: Page, row: number, colKey: string, value: string) {
    await openEditorViaApi(page, row, colKey);
    const editor = await editorField(page);
    await editor.fill(value);
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-glide-overlay-layer] textarea')).toHaveCount(0);
  }

  async function chooseKind(page: Page, row: number, option: 'Percent' | 'Flat') {
    await openEditorViaApi(page, row, 'kind');
    const overlay = page.locator('[data-glide-overlay-layer] [data-picker-field]').first();
    await expect(overlay).toBeVisible();
    const panel = page.locator('[data-search-panel]');
    await expect(panel).toBeVisible();
    /* Glide cell editors carry MenuDensityProvider density="compact": fine
       pointers shrink the option row; coarse pointers keep coarse tokens. */
    const optStyle = await panel.locator('[data-search-item]').first().evaluate(el => {
      const cs = getComputedStyle(el);
      return { pt: cs.paddingTop, pl: cs.paddingLeft, fs: cs.fontSize, lh: cs.lineHeight };
    });
    const coarse = test.info().project.name === 'ipad';
    if (coarse) {
      const row = await page.evaluate(() => {
        const cs = getComputedStyle(document.documentElement);
        const px = (name: string) => `${parseFloat(cs.getPropertyValue(name))}px`;
        return { pt: px('--ui-menu-row-py'), pl: px('--ui-menu-row-px'), fs: px('--ui-menu-row-fs'), lh: px('--ui-menu-row-line-height') };
      });
      expect(optStyle).toEqual(row);
    } else {
      expect(optStyle).toEqual({ pt: '5px', pl: '10px', fs: '11px', lh: '16px' });
    }
    await panel.getByText(option, { exact: true }).first().click();
    await expect(page.locator('[data-glide-overlay-layer] [data-picker-field]')).toHaveCount(0);
  }

  async function clickAction(page: Page, row: number, kind: 'confirm' | 'discard') {
    const b = await stableBounds(page, row, 'actions');
    await page.mouse.click(b.x + b.width * (kind === 'confirm' ? 0.25 : 0.75), b.y + b.height / 2);
  }

  test('draft row: placeholders, dependent fields, valid zero, confirm focus, one undo and discard', async ({ page }) => {
    const demo = await openCard(page);
    const commits = demo.getByTestId('pending-drafts-commits');
    const rows = demo.getByTestId('pending-drafts-rows');
    const count = demo.getByTestId('pending-drafts-count');
    await expect(count).toHaveText('2 real rows');

    // Add opens on the first editable field (name).
    await demo.getByTestId('pending-drafts-add').click();
    const nameEditor = await editorField(page);
    await expect(demo.getByTestId('pending-drafts-guidance')).toContainText('Draft row');
    await expect(count).toHaveText('2 real rows');
    await nameEditor.fill('Employer Tax');
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-glide-overlay-layer] textarea')).toHaveCount(0);

    // Blank rate is invalid; rate is disabled until Kind is chosen.
    await fillCell(page, 2, 'note', 'Payroll based');
    await expect(demo.getByTestId('pending-drafts-feedback')).toContainText('Choose Percent or Flat.');
    expect(await commits.textContent()).toBe('no commits');
    await chooseKind(page, 2, 'Flat');
    await fillCell(page, 2, 'rate', '0');
    await expect(demo.getByTestId('pending-drafts-guidance')).toBeVisible();
    expect(await commits.textContent()).toBe('no commits');

    // Enter on the selected draft row confirms via the shared edit session.
    await page.keyboard.press('Enter');
    await expect(count).toHaveText('3 real rows');
    await expect(rows).toContainText('r3:Employer Tax:Flat:0');
    await expect(commits).toContainText('create:r3:Employer Tax');
    await expect(demo.getByTestId('pending-drafts-feedback')).toHaveCount(0);
    await expect(demo.getByTestId('pending-drafts-history')).toHaveText('1');
    // Focus lands on the returned REAL row key: Enter opens its name editor.
    await page.keyboard.press('Enter');
    const reopened = await editorField(page);
    await expect(reopened).toHaveValue('Employer Tax');
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-glide-overlay-layer] textarea')).toHaveCount(0);

    // One undo removes the created row.
    await demo.getByTestId('pending-drafts-undo').click();
    await expect(count).toHaveText('2 real rows');
    await expect(rows).not.toContainText('Employer Tax');
    await expect(demo.getByTestId('pending-drafts-history')).toHaveText('0');

    // Discard via × never writes; Escape after closing the editor also discards.
    await demo.getByTestId('pending-drafts-add').click();
    const second = await editorField(page);
    await second.fill('Discard Me');
    await page.keyboard.press('Enter');
    await clickAction(page, 2, 'discard');
    await expect(demo.getByTestId('pending-drafts-feedback')).toHaveCount(0);
    await expect(count).toHaveText('2 real rows');

    await demo.getByTestId('pending-drafts-add').click();
    const third = await editorField(page);
    await third.fill('Escape Me');
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-glide-overlay-layer] textarea')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(demo.getByTestId('pending-drafts-feedback')).toHaveCount(0);
    await expect(count).toHaveText('2 real rows');
    await expect(rows).not.toContainText('Escape Me');
  });

  test('multiple drafts summarize repeated warnings, insert after a chosen key, and commit in place', async ({ page }) => {
    const demo = await openCard(page);
    const rows = demo.getByTestId('pending-drafts-rows');
    const count = demo.getByTestId('pending-drafts-count');
    const feedback = demo.getByTestId('pending-drafts-feedback');

    await demo.getByTestId('pending-drafts-add').click();
    const first = await editorField(page);
    await first.fill('First');
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-glide-overlay-layer] textarea')).toHaveCount(0);
    await demo.getByTestId('pending-drafts-add').click();
    const second = await editorField(page);
    await second.fill('Second');
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-glide-overlay-layer] textarea')).toHaveCount(0);

    await expect(demo.getByTestId('pending-drafts-open')).toHaveText('2 drafts');
    await expect(feedback).toContainText('+');
    await feedback.getByTestId('pending-drafts-details').locator('summary').click();
    await expect(feedback.getByTestId('pending-drafts-details')).toContainText('2× Choose Percent or Flat.');
    await expect(feedback.getByTestId('pending-drafts-details')).toContainText('First, Second');

    // Insert below Pension → Third sits at row 1 before Insurance (row 2).
    await demo.getByTestId('pending-drafts-insert-after').click();
    const third = await editorField(page);
    await third.fill('Third');
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-glide-overlay-layer] textarea')).toHaveCount(0);
    await chooseKind(page, 1, 'Flat');
    await fillCell(page, 1, 'rate', '0');
    await expect(demo.getByTestId('pending-drafts-count')).toHaveText('2 real rows');
    await clickAction(page, 1, 'confirm');
    await expect(count).toHaveText('3 real rows');
    await expect(rows).toContainText('r1:Pension:Percent:5 | r3:Third:Flat:0 | r2:Insurance:Flat:120');
    await expect(rows).not.toContainText('First');
    await expect(rows).not.toContainText('Second');
    await expect(demo.getByTestId('pending-drafts-open')).toHaveText('2 drafts');

    await demo.getByTestId('pending-drafts-discard-all').click();
    await expect(feedback).toHaveCount(0);
    await expect(count).toHaveText('3 real rows');
    await demo.getByTestId('pending-drafts-undo').click();
    await expect(rows).toContainText('r1:Pension:Percent:5 | r2:Insurance:Flat:120');
  });

  test('peer-change conflict refreshes/revalidates; lock blocks and recovers after unlock', async ({ page }) => {
    const demo = await openCard(page);
    const rows = demo.getByTestId('pending-drafts-rows');
    const count = demo.getByTestId('pending-drafts-count');
    const feedback = demo.getByTestId('pending-drafts-feedback');

    await demo.getByTestId('pending-drafts-add').click();
    const editor = await editorField(page);
    await editor.fill('Conflict Row');
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-glide-overlay-layer] textarea')).toHaveCount(0);
    await chooseKind(page, 2, 'Percent');
    await fillCell(page, 2, 'rate', '5');
    await expect(demo.getByTestId('pending-drafts-guidance')).toBeVisible();

    // A host row change while drafting invalidates the session snapshot.
    await demo.getByTestId('pending-drafts-peer').click();
    await expect(count).toHaveText('3 real rows');
    await clickAction(page, 3, 'confirm');
    await expect(demo.getByTestId('pending-drafts-conflict')).toContainText('The grid changed since this edit began.');
    await expect(demo.getByTestId('pending-drafts-refresh')).toBeVisible();
    await expect(rows).not.toContainText('Conflict Row');
    await demo.getByTestId('pending-drafts-refresh').click();
    await expect(demo.getByTestId('pending-drafts-conflict')).toHaveCount(0);
    await expect(demo.getByTestId('pending-drafts-guidance')).toBeVisible();

    await demo.getByTestId('pending-drafts-lock').click();
    await expect(demo.getByTestId('pending-drafts-locked')).toBeVisible();
    await clickAction(page, 3, 'confirm');
    await expect(demo.getByTestId('pending-drafts-conflict')).toContainText('This version is locked.');
    await expect(rows).not.toContainText('Conflict Row');
    await demo.getByTestId('pending-drafts-lock').click();
    await expect(demo.getByTestId('pending-drafts-locked')).toHaveCount(0);
    await demo.getByTestId('pending-drafts-refresh').click();
    await clickAction(page, 3, 'confirm');
    await expect(count).toHaveText('4 real rows');
    await expect(rows).toContainText('r4:Conflict Row:Percent:5');
    await expect(feedback).toHaveCount(0);
  });
});
