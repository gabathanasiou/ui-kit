import { test, expect, Page } from '@playwright/test';
import { diffScreenshots, enterFloatingEngine, scrollToTestElement, type FloatingEngineTestMode } from './floatingEngineHelpers';

/* Contextual rich-text formatting (selection-level runs):
   - the font family menu + size input act on the SELECTED text only,
     persisting as sanitized `<span style="font-family/font-size">` marks;
   - clearing formatting unsets every inline mark while keeping the text. */

const editor = (page: Page) => page.locator('[data-testid="rt-editor"] .tiptap');
const output = (page: Page) => page.getByTestId('rt-output');

test('font family and size apply to the selection only', async ({ page }) => {
  await page.goto('/');
  /* The editable region carries the consumer's accessible name (TipTap owns
     the DOM; the prop is applied through editorProps.attributes). */
  await expect(page.getByTestId('rt-demo').getByRole('textbox', { name: 'Report notes' })).toBeVisible();
  await editor(page).click();
  await page.keyboard.type('Hello world');
  // caret is at the end — select the last word
  for (let i = 0; i < 5; i++) await page.keyboard.press('Shift+ArrowLeft');

  await page.getByTestId('rt-demo').getByRole('button', { name: /Helvetica/ }).click();
  await page.getByRole('menuitem', { name: 'Georgia' }).click();
  await expect(output(page)).toContainText('font-family: Georgia');

  const size = page.getByLabel('Font size');
  await size.fill('14');
  await expect(output(page)).toContainText('font-size: 14pt');
  // "Hello " stays unmarked — only the run carries the span
  await expect(output(page)).toContainText('>world</span>');
  await expect(output(page)).not.toContainText('>Hello</span>');
  await expect(editor(page)).toHaveText('Hello world');
});

test('a selection spanning different runs shows Mixed', async ({ page }) => {
  await page.goto('/');
  await editor(page).click();
  await page.keyboard.type('Hello world');
  // format only the last word
  for (let i = 0; i < 5; i++) await page.keyboard.press('Shift+ArrowLeft');
  await page.getByTestId('rt-demo').getByRole('button', { name: /Helvetica/ }).click();
  await page.getByRole('menuitem', { name: 'Georgia' }).click();
  const size = page.getByLabel('Font size');
  await size.fill('14');

  // back into the editor: triple-click selects the whole line → mixed family + size
  await editor(page).click({ clickCount: 3 });
  await expect(page.getByTestId('rt-demo').getByRole('button', { name: 'Mixed' })).toBeVisible();
  await expect(size).toHaveAttribute('placeholder', 'Mixed');
});

test('clear formatting unsets the run marks but keeps the text', async ({ page }) => {
  await page.goto('/');
  await editor(page).click();
  await page.keyboard.type('Bold move');
  // caret is at the end — select the last word
  for (let i = 0; i < 4; i++) await page.keyboard.press('Shift+ArrowLeft');

  await page.getByTestId('rt-demo').getByRole('button', { name: 'Bold' }).click();
  await expect(output(page)).toContainText('<b>move</b>');
  await page.getByLabel('Clear formatting').click();
  await expect(output(page)).toContainText('Bold move');
  await expect(output(page)).not.toContainText('<b>');
  await expect(editor(page)).toHaveText('Bold move');
});

test('a linked named style marks the run and survives storage', async ({ page }) => {
  await page.goto('/');
  await editor(page).click();
  await page.keyboard.type('Hello world');
  // caret is at the end — select the last word
  for (let i = 0; i < 5; i++) await page.keyboard.press('Shift+ArrowLeft');

  await page.getByTestId('rt-style-heading').click();
  // the link id survives sanitize; the run text stays plain
  await expect(output(page)).toContainText('data-text-style="heading"');
  await expect(output(page)).toContainText('>world</span>');
  await expect(output(page)).not.toContainText('>Hello</span>');
  await expect(editor(page)).toHaveText('Hello world');
  await expect(page.getByTestId('rt-style-state')).toContainText('heading');

  await page.getByTestId('rt-style-clear').click();
  await expect(output(page)).not.toContainText('data-text-style');
});

test('a selection spanning styled and unstyled runs reports Mixed', async ({ page }) => {
  await page.goto('/');
  await editor(page).click();
  await page.keyboard.type('Hello world');
  for (let i = 0; i < 5; i++) await page.keyboard.press('Shift+ArrowLeft');
  await page.getByTestId('rt-style-heading').click();

  // triple-click selects the whole line → one styled run + one unstyled run
  await editor(page).click({ clickCount: 3 });
  await expect(page.getByTestId('rt-style-state')).toContainText('Mixed');
});

test('rich-text block chrome: FloatingChrome legacy and next match at 100% and stay interactive', async ({ page }) => {
  type Box = { x: number; y: number; width: number; height: number };
  const results: Partial<Record<FloatingEngineTestMode, { blockBox: Box; panelBox: Box; flippedBox: Box; shot: Buffer }>> = {};
  for (const mode of ['legacy', 'next'] as const) {
    await enterFloatingEngine(page, mode, '/#misc');
    const block = page.getByTestId('chrome-block');
    const panel = page.locator('.ui-chrome');
    await scrollToTestElement(page, '[data-testid="chrome-block"]', 'center');
    await expect(panel).toBeVisible();
    await expect(page.getByTestId('chrome-toolbar')).toBeVisible();
    // Placement settles above the block (top placement, 8px gap).
    await expect.poll(async () => {
      const [p, b] = await Promise.all([panel.boundingBox(), block.boundingBox()]);
      return p && b ? b.y - (p.y + p.height) : -999;
    }, { timeout: 4000 }).toBeGreaterThanOrEqual(0);
    const blockBox = (await block.boundingBox())!;
    const panelBox = (await panel.boundingBox())!;
    expect(panelBox.y + panelBox.height).toBeLessThanOrEqual(blockBox.y);
    const info = await panel.evaluate(el => {
      const cs = getComputedStyle(el);
      return {
        inLayer: !!el.closest('[data-floating-layer]'),
        position: cs.position,
        transform: cs.transform,
        pointerEvents: cs.pointerEvents,
        parentTag: el.parentElement?.tagName ?? null,
      };
    });
    // transform:false semantics — positioning is always left/top only.
    expect(info.transform).toBe('none');
    expect(info.pointerEvents).toBe('auto');
    if (mode === 'next') {
      expect(info.inLayer).toBe(true);
      expect(info.position).toBe('absolute');
      expect(info.parentTag).toBe('DIV');
    } else {
      expect(info.inLayer).toBe(false);
      expect(info.position).toBe('fixed');
      expect(info.parentTag).toBe('BODY');
    }
    // The portaled controls are interactive (the layer is pointer-transparent).
    await page.getByTestId('chrome-bold').click();
    await expect(page.getByTestId('chrome-state')).toHaveText('bold/plain');
    await page.getByTestId('chrome-bold').click();
    await expect(page.getByTestId('chrome-state')).toHaveText('plain/plain');
    const shot = await page.screenshot({ animations: 'disabled', caret: 'hide' });
    // Near the top there is no room above → both engines flip below the block.
    await scrollToTestElement(page, '[data-testid="chrome-block"]', 'start');
    await expect.poll(async () => {
      const [p, b] = await Promise.all([panel.boundingBox(), block.boundingBox()]);
      return p && b ? p.y - (b.y + b.height) : -999;
    }, { timeout: 4000 }).toBeGreaterThanOrEqual(0);
    const flippedBox = (await panel.boundingBox())!;
    const vp = page.viewportSize()!;
    expect(flippedBox.x).toBeGreaterThanOrEqual(0);
    expect(flippedBox.x + flippedBox.width).toBeLessThanOrEqual(vp.width + 1);
    expect(flippedBox.y).toBeGreaterThanOrEqual(0);
    expect(flippedBox.y + flippedBox.height).toBeLessThanOrEqual(vp.height + 1);
    results[mode] = { blockBox, panelBox, flippedBox, shot };
  }
  const l = results.legacy!;
  const n = results.next!;
  const near = (a: Box, b: Box, label: string) => {
    expect(Math.abs(a.x - b.x), `${label} x`).toBeLessThanOrEqual(2);
    expect(Math.abs(a.y - b.y), `${label} y`).toBeLessThanOrEqual(2);
    expect(Math.abs(a.width - b.width), `${label} width`).toBeLessThanOrEqual(2);
    expect(Math.abs(a.height - b.height), `${label} height`).toBeLessThanOrEqual(2);
  };
  near(n.blockBox, l.blockBox, 'anchor block');
  near(n.panelBox, l.panelBox, 'chrome panel');
  near(n.flippedBox, l.flippedBox, 'flipped chrome panel');
  const diff = await diffScreenshots(page, l.shot, n.shot);
  expect(diff.bigPct, JSON.stringify(diff)).toBeLessThan(0.8);
});
