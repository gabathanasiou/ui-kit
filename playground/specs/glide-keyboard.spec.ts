import { test, expect, type Page } from '@playwright/test';
import { setFloatingEngineMode } from './helpers';

/* Glide keyboard reveal — synthetic visualViewport keyboard burst on desktop
   and the real iPad (WebKit coarse) profile.

   Touch: Safari pans the visual viewport, keeping layout scroll unchanged.
   Desktop: keyboard reveal scrolls ONLY the page's own scroll container — the
   kit page scrollport that the fixed full-screen demos expose on
   `[data-keyboard-viewport-page]` (or the nearest scrollable page container /
   document scroller on ordinary pages) — by the minimum shortfall so the
   active cell/editor sits a margin above the measured keyboard top. The cell
   and the overlay editor move together with the rest of the page inside that
   port (toolbar included); the grid's internal `.dvn-scroller` and the
   document root are NEVER scrolled, and the editor is not clamped on its own
   while the page can still reveal. A cell already clear above the keyboard
   scrolls nothing. Closing the keyboard restores the scrollport exactly.

   Fallback: a host with NO page wrapper/scrollport (the raw DataEditor fixture,
   which has no `[data-keyboard-viewport-page]`) keeps the document-scroller
   reveal or, on a non-scrollable fixed page, the editor-only clamp. Bursts
   settle to one nearest scroll. */

type Bounds = { x: number; y: number; width: number; height: number };
type KeyboardState = {
  open: (burst?: { frames?: number; stepMs?: number }) => Promise<void>;
  close: () => void;
  pan: (top: number) => void;
};

async function cellBounds(page: Page, row: number, colKey: string): Promise<Bounds> {
  const b = await page.evaluate(({ row, colKey }) => {
    const api = (window as unknown as { __glideNativeCells?: { cellBounds: (r: number, c: string) => Bounds | null } }).__glideNativeCells;
    return api?.cellBounds(row, colKey) ?? null;
  }, { row, colKey });
  if (!b) throw new Error(`no bounds for ${row}:${colKey}`);
  return b;
}

/** Install a fake visualViewport before the app boots (the shared floating
 *  observer hub captures the visualViewport object at first use, so an init
 *  script is required for the synthetic keyboard events to reach it). */
async function installKeyboard(page: Page): Promise<void> {
  await page.addInitScript(() => {
    let kbOpen = false;
    let kbHeight = 0;
    let overrideHeight: number | null = null;
    class FakeVv extends EventTarget {
      offsetLeft = 0;
      offsetTop = 0;
      scale = 1;
      pageLeft = 0;
      pageTop = 0;
      get width() { return window.innerWidth / this.scale; }
      get height() { return (overrideHeight ?? (kbOpen ? window.innerHeight - kbHeight : window.innerHeight)) / this.scale; }
    }
    const vv = new FakeVv();
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: vv });
    const open = (burst?: { frames?: number; stepMs?: number }) => new Promise<void>((resolve) => {
      const full = window.innerHeight;
      kbHeight = Math.round(full * 0.45);
      const frames = burst?.frames ?? 1;
      const stepMs = burst?.stepMs ?? 16;
      if (frames <= 1) {
        kbOpen = true;
        overrideHeight = null;
        vv.dispatchEvent(new Event('resize'));
        resolve();
        return;
      }
      let step = 0;
      const id = window.setInterval(() => {
        step += 1;
        if (step >= frames) {
          kbOpen = true;
          overrideHeight = null;
          window.clearInterval(id);
        } else {
          overrideHeight = full - Math.round((kbHeight * step) / frames);
        }
        vv.dispatchEvent(new Event('resize'));
        if (step >= frames) resolve();
      }, stepMs);
    });
    const close = () => {
      kbOpen = false;
      overrideHeight = null;
      vv.offsetTop = 0;
      vv.dispatchEvent(new Event('resize'));
    };
    const pan = (top: number) => {
      vv.offsetTop = top;
      vv.dispatchEvent(new Event('scroll'));
      vv.dispatchEvent(new Event('resize'));
    };
    (window as unknown as { __fakeKeyboard?: unknown }).__fakeKeyboard = { open, close, pan };
  });
}

async function keyboardGeometry(page: Page): Promise<{ full: number; kb: number; kbTop: number }> {
  return page.evaluate(() => {
    const state = (window as unknown as { __fakeKeyboard?: unknown }).__fakeKeyboard;
    if (!state) throw new Error('fake keyboard not installed');
    const full = window.innerHeight;
    const kb = Math.round(full * 0.45);
    return { full, kb, kbTop: full - kb };
  });
}

async function runKeyboard(page: Page, action: 'open' | 'open-burst' | 'close') {
  await page.evaluate(async (action) => {
    const state = (window as unknown as { __fakeKeyboard?: KeyboardState }).__fakeKeyboard;
    if (!state) throw new Error('fake keyboard not installed');
    if (action === 'open') await state.open();
    else if (action === 'open-burst') await state.open({ frames: 8, stepMs: 16 });
    else state.close();
  }, action);
}

// A synthetic keyboard has no OS focus pan. Supply that viewport movement;
// independently check the editor, grid and document coordinates.
async function focusPan(page: Page, shortfall: number) {
  return page.evaluate(delta => {
    if (!matchMedia('(pointer: coarse)').matches) return 0;
    const keyboard = (window as unknown as { __fakeKeyboard: KeyboardState }).__fakeKeyboard;
    keyboard.pan(window.visualViewport!.offsetTop + delta);
    return delta;
  }, shortfall);
}

async function frames(page: Page, count = 3) {
  await page.evaluate((count) => new Promise<void>((resolve) => {
    let left = count;
    const tick = () => {
      left -= 1;
      if (left <= 0) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), count);
}

const editorField = (page: Page) => page.locator('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea').first();
const overlayWrapper = (page: Page) => page.locator('[data-glide-overlay-layer] [data-glide-overlay]').first();
const gridScroller = (page: Page) => page.locator('[data-glide-native-breakdown] .dvn-scroller');
const docScrollTop = (page: Page) => page.evaluate(() => document.scrollingElement?.scrollTop ?? 0);
/* Kit page scrollport of the fixed full-screen demos (`#glide-native-cells`). */
const pageScrollport = (page: Page) => page.locator('[data-keyboard-viewport-page]');
const portScrollTop = (page: Page) => pageScrollport(page).first().evaluate(el => el.scrollTop);
const winScrollY = (page: Page) => page.evaluate(() => window.scrollY);
/* Gap kept between the revealed cell/editor and the keyboard top (GLIDE_KEYBOARD_MARGIN_PX). */
const REVEAL_MARGIN = 12;

/* ── #glide-native-cells: fixed full-viewport grid, no page scroll range ── */

async function placeNativeRow(page: Page, row: number, colKey: string, targetTop: number): Promise<Bounds> {
  const scroller = gridScroller(page);
  const current = await scroller.evaluate(el => el.scrollTop);
  const b0 = await cellBounds(page, row, colKey);
  await scroller.evaluate((el, next) => { el.scrollTop = next; }, current + (b0.y - targetTop));
  await expect.poll(async () => {
    const b = await cellBounds(page, row, colKey);
    return Math.abs(b.y - targetTop) <= 2;
  }, { timeout: 3000 }).toBe(true);
  await frames(page);
  let previous = '';
  let currentBounds: Bounds | null = null;
  await expect.poll(async () => {
    const next = await cellBounds(page, row, colKey);
    const key = `${next.x},${next.y},${next.width},${next.height}`;
    const stable = key === previous;
    previous = key;
    currentBounds = next;
    return stable;
  }, { timeout: 3000 }).toBe(true);
  return currentBounds!;
}

/* ── #glide: long document-scrolled page, content-height Gallery grid ───── */
/* Gallery columns start kind(110) editable(150)…; header 32, row height 34;
   editable cell is column 1, last row 4. */
const GALLERY_CELL = { x: 110, width: 150 };

async function galleryCell(page: Page): Promise<Bounds> {
  const box = await page.locator('[data-glide-gallery-sheet]').boundingBox();
  if (!box) throw new Error('gallery sheet not visible');
  const g = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    const num = (name: string, fallback: number) => {
      const v = parseFloat(cs.getPropertyValue(name));
      return Number.isFinite(v) && v > 0 ? v : fallback;
    };
    return { row: Math.max(34, num('--ui-glide-row-height', 28)), header: Math.max(32, num('--ui-glide-header-height', 30)) };
  });
  return { x: box.x + GALLERY_CELL.x, y: box.y + g.header + 4 * g.row, width: GALLERY_CELL.width, height: g.row };
}

async function placeGalleryCell(page: Page, targetTop: number): Promise<Bounds> {
  const before = await galleryCell(page);
  await page.evaluate((delta) => { window.scrollBy(0, delta); }, before.y - targetTop);
  await expect.poll(async () => {
    const b = await galleryCell(page);
    return Math.abs(b.y - targetTop) <= 2;
  }, { timeout: 3000 }).toBe(true);
  await frames(page);
  return galleryCell(page);
}

async function openGalleryEditor(page: Page): Promise<Bounds> {
  const cell = await galleryCell(page);
  await page.mouse.dblclick(cell.x + cell.width / 2, cell.y + cell.height / 2);
  const editor = editorField(page);
  await expect(editor).toBeVisible();
  await expect(editor).toBeFocused();
  return cell;
}

test.describe('Glide keyboard reveal', () => {
  test('panned 2x zoom keeps the full page behind the cell when the keyboard opens', async ({ page }) => {
    await installKeyboard(page);
    await page.goto('/#glide-native-cells');
    await setFloatingEngineMode(page, 'next');
    await expect(page.locator('[data-glide-native-breakdown] canvas').first()).toBeVisible();
    const port = pageScrollport(page);
    const { full, kbTop } = await keyboardGeometry(page);
    const top = Math.round(full * 0.32);
    const bottom = top + kbTop / 2;
    const probe = await cellBounds(page, 40, 'cast');
    const cell = await placeNativeRow(page, 40, 'cast', bottom + 20 - probe.height);
    const width = await port.evaluate(el => el.clientWidth);
    await page.evaluate(({ top, left }) => {
      const vv = window.visualViewport!;
      Object.assign(vv, { scale: 2, offsetTop: top, offsetLeft: left });
      vv.dispatchEvent(new Event('resize'));
    }, { top, left: Math.min(width / 2, Math.max(1, cell.x - 30)) });
    const point = await page.evaluate(() => {
      const api = (window as unknown as { __glideNativeCells: { chevronCenter(r: number, c: string): { x: number; y: number } } }).__glideNativeCells;
      return api.chevronCenter(40, 'cast');
    });
    await page.mouse.click(point.x, point.y);
    const input = page.locator('[data-glide-overlay-layer] [data-picker-field] input').first();
    await expect(input).toBeFocused();
    await expect(port).not.toHaveAttribute('data-keyboard-viewport-active', '');
    await runKeyboard(page, 'open-burst');
    await expect(port).not.toHaveAttribute('data-keyboard-viewport-active', '');
    expect(await port.evaluate(el => el.clientWidth)).toBe(width);
    expect(await port.evaluate(el => el.clientHeight)).toBe(full);
    const expected = cell.y + cell.height - bottom + REVEAL_MARGIN;
    const pan = await focusPan(page, expected);
    await expect.poll(async () => Math.abs((await overlayWrapper(page).boundingBox())!.y - (cell.y - expected + pan))).toBeLessThanOrEqual(3);
    expect(await portScrollTop(page)).toBe(0);
    expect((await cellBounds(page, 40, 'cast')).y).toBe(cell.y);
    const panel = page.locator('[data-search-panel]');
    await expect(panel).toBeVisible();
    await input.fill('M');
    await expect.poll(async () => {
      const rect = (await panel.boundingBox())!;
      const anchor = (await overlayWrapper(page).boundingBox())!;
      return Math.abs(rect.y + rect.height - anchor.y);
    }).toBeLessThanOrEqual(12);
    const rect = (await panel.boundingBox())!;
    expect(rect.y).toBeGreaterThanOrEqual(top - 1);
    expect(rect.x).toBeLessThan(cell.x + cell.width);
    expect(rect.x + rect.width).toBeGreaterThan(cell.x);
    await runKeyboard(page, 'close');
    await expect.poll(() => portScrollTop(page)).toBe(0);
    await expect(input).toBeFocused();
  });

  test('fixed full-viewport page: kit page scrollport reveals the active text cell + editor together by the minimum shortfall; toolbar moves, grid + root untouched; exact restore on close (legacy + next)', async ({ page }) => {
    await installKeyboard(page);
    const modes = ['legacy', 'next'] as const;
    for (const mode of modes) {
      await page.goto('/#glide-native-cells');
      await setFloatingEngineMode(page, mode);
      await page.waitForLoadState('networkidle');
      await expect(page.locator('[data-glide-native-breakdown] canvas').first()).toBeVisible();
      const { kbTop } = await keyboardGeometry(page);
      const port = pageScrollport(page);
      await expect(port).toHaveCount(1);
      await expect(port).toBeVisible();

      // Text cell (row 40, Set) placed with its bottom 20px below the future keyboard top.
      const probe = await cellBounds(page, 40, 'set');
      const placed = await placeNativeRow(page, 40, 'set', kbTop + 20 - probe.height);
      const expected = placed.y + placed.height - (kbTop - REVEAL_MARGIN);
      expect(expected).toBeGreaterThan(20);
      // The toolbar and the grid live inside the one kit page scrollport.
      expect(await page.evaluate(() => {
        const p = document.querySelector('[data-keyboard-viewport-page]');
        const add = document.querySelector('[data-testid="glide-native-cells-add"]');
        const grid = document.querySelector('[data-glide-native-breakdown]');
        return !!p && !!add && !!grid && p.contains(add) && p.contains(grid);
      })).toBe(true);

      await page.mouse.dblclick(placed.x + 60, placed.y + placed.height / 2);
      const editor = editorField(page);
      await expect(editor).toBeVisible();
      await expect(editor).toBeFocused();
      const box = overlayWrapper(page);
      const editorBefore = (await box.boundingBox())!;
      // Before the keyboard the editor sits over its cell (no clamp yet).
      expect(Math.abs(editorBefore.y - placed.y)).toBeLessThanOrEqual(2);

      const scroller = gridScroller(page);
      const beforePort = await portScrollTop(page);
      const beforeGrid = await scroller.evaluate(el => el.scrollTop);
      const beforeDoc = await docScrollTop(page);
      const beforeWinY = await winScrollY(page);
      const add = page.getByTestId('glide-native-cells-add');
      const addBefore = (await add.boundingBox())!.y;
      const headBefore = await page.evaluate(() => {
        const h = document.querySelector('.pg-page-head');
        const p = document.querySelector('[data-keyboard-viewport-page]');
        return h && p && p.contains(h) ? h.getBoundingClientRect().top : null;
      });

      await runKeyboard(page, 'open-burst');

      const pan = await focusPan(page, expected);
      await expect.poll(async () => Math.abs((await portScrollTop(page)) - beforePort - (expected - pan)), { timeout: 4000 }).toBeLessThanOrEqual(3);
      const portDelta = (await portScrollTop(page)) - beforePort;
      // Cell and editor moved together with the scrolled page content — not an editor-only clamp.
      const cellAfter = await cellBounds(page, 40, 'set');
      const editorAfter = (await box.boundingBox())!;
      expect(Math.abs((placed.y - cellAfter.y) - portDelta)).toBeLessThanOrEqual(2);
      expect(Math.abs(editorAfter.y - cellAfter.y)).toBeLessThanOrEqual(2);
      expect(Math.abs(editorAfter.height - cellAfter.height)).toBeLessThanOrEqual(2);
      expect(editorAfter.y + editorAfter.height).toBeLessThanOrEqual(kbTop + pan - REVEAL_MARGIN + 2);
      // The rest of the page moved with it — the toolbar (and the page head when it is in the port).
      const addAfter = (await add.boundingBox())!.y;
      expect(Math.abs((addBefore - addAfter) - portDelta)).toBeLessThanOrEqual(2);
      if (headBefore !== null) {
        const headAfter = await page.evaluate(() => document.querySelector('.pg-page-head')!.getBoundingClientRect().top);
        expect(Math.abs((headBefore - headAfter) - portDelta)).toBeLessThanOrEqual(2);
      }
      // The grid's internal scroll and the document root were not touched.
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
      expect(await docScrollTop(page)).toBe(beforeDoc);
      expect(await winScrollY(page)).toBe(beforeWinY);
      expect(await page.evaluate(() => (document.scrollingElement?.scrollHeight ?? 0) <= (document.scrollingElement?.clientHeight ?? 0) + 1)).toBe(true);

      // Trailing duplicate viewport event with unchanged geometry: no further scroll.
      const settledPort = await portScrollTop(page);
      await runKeyboard(page, 'open');
      await frames(page, 16);
      expect(await portScrollTop(page)).toBe(settledPort);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);

      // Close: exact restoration of the scrollport, the cell and the editor.
      await runKeyboard(page, 'close');
      await expect.poll(async () => await portScrollTop(page), { timeout: 4000 }).toBe(beforePort);
      await frames(page, 12);
      expect(await portScrollTop(page)).toBe(beforePort);
      const cellRestored = await cellBounds(page, 40, 'set');
      expect(Math.abs(cellRestored.y - placed.y)).toBeLessThanOrEqual(1);
      expect(Math.abs((await box.boundingBox())!.y - cellRestored.y)).toBeLessThanOrEqual(2);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
      expect(await docScrollTop(page)).toBe(beforeDoc);

      await page.keyboard.press('Escape');
      await expect(page.locator('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea')).toHaveCount(0);
    }
  });

  test('document page scrolled far down: page scrolls exact shortfall once, grid scrollTop unchanged', async ({ page }) => {
    await installKeyboard(page);
    await page.goto('/#glide');
    await expect(page.locator('[data-glide-gallery-sheet] canvas').first()).toBeVisible();
    const { kbTop } = await keyboardGeometry(page);
    const margin = 12;

    // Editor/cell bottom 20px below the future keyboard top, last row of the
    // content-height gallery grid, page scrolled far down the long demo page.
    const placed = await placeGalleryCell(page, kbTop + 20 - (await galleryCell(page)).height);
    await openGalleryEditor(page);
    const beforeDoc = await docScrollTop(page);
    expect(beforeDoc).toBeGreaterThan(kbTop * 2);
    const beforeGrid = await page.locator('[data-glide-gallery-sheet] .dvn-scroller').evaluate(el => el.scrollTop);
    const editor = editorField(page);
    const beforeBox = await editor.boundingBox();
    expect(beforeBox!.y + beforeBox!.height).toBeGreaterThan(kbTop - margin);

    await runKeyboard(page, 'open-burst');
    const pan = await focusPan(page, 20 + margin);
    const expected = 20 + margin - pan;
    await expect.poll(async () => {
      const delta = (await docScrollTop(page)) - beforeDoc;
      return Math.abs(delta - expected) <= 3;
    }, { timeout: 4000 }).toBe(true);
    const settledDoc = await docScrollTop(page);
    expect(settledDoc - beforeDoc).toBeGreaterThanOrEqual(expected - 3);
    expect(settledDoc - beforeDoc).toBeLessThanOrEqual(expected + 3);
    // Grid internal scrollTop is NEVER touched by keyboard reveal.
    expect(await page.locator('[data-glide-gallery-sheet] .dvn-scroller').evaluate(el => el.scrollTop)).toBe(beforeGrid);
    // Editor box sits a small margin above the keyboard top.
    await expect.poll(async () => {
      const box = await overlayWrapper(page).boundingBox();
      return box ? box.y + box.height : 99999;
    }, { timeout: 4000 }).toBeLessThanOrEqual(kbTop + pan - margin + 2);
    expect(placed.y).toBeGreaterThan(0);

    // Duplicate/trailing viewport event with unchanged geometry: idempotent.
    await runKeyboard(page, 'open');
    await frames(page, 16);
    expect(await docScrollTop(page)).toBe(settledDoc);
    // Closing the keyboard never adds scroll.
    await runKeyboard(page, 'close');
    await frames(page, 16);
    expect(await docScrollTop(page)).toBe(settledDoc);
  });

  test('document page: editor already visible above keyboard scrolls nothing', async ({ page }) => {
    await installKeyboard(page);
    await page.goto('/#glide');
    await expect(page.locator('[data-glide-gallery-sheet] canvas').first()).toBeVisible();
    const { kbTop } = await keyboardGeometry(page);

    await placeGalleryCell(page, kbTop - 140 - (await galleryCell(page)).height);
    await openGalleryEditor(page);
    const beforeDoc = await docScrollTop(page);
    const beforeGrid = await page.locator('[data-glide-gallery-sheet] .dvn-scroller').evaluate(el => el.scrollTop);
    const beforeBox = await editorField(page).boundingBox();
    expect(beforeBox!.y + beforeBox!.height).toBeLessThanOrEqual(kbTop - 12);

    await runKeyboard(page, 'open-burst');
    await frames(page, 20);
    expect(await docScrollTop(page)).toBe(beforeDoc);
    expect(await page.locator('[data-glide-gallery-sheet] .dvn-scroller').evaluate(el => el.scrollTop)).toBe(beforeGrid);
  });

  test('coarse iPad: touch double-tap unselected/selected cell opens focused editor without scroll', async ({ page, hasTouch }) => {
    test.skip(!hasTouch, 'touch double-tap requires a coarse WebKit device');
    const expected = [
      "GEORGE BAILEY'S HOUSE — LIVING ROOM",
      'BEDFORD FALLS — BRIDGE',
      'BAILEY BUILDING — OFFICE',
    ];
    const trials: Array<[number, string]> = [[0, 'set'], [4, 'set'], [7, 'set']];

    // Multiple no-prior-selection trials (fresh page each time) with the fake
    // visualViewport installed before boot: touch double-tap must select the
    // cell and open/focus the editor synchronously, with zero grid/page scroll.
    await installKeyboard(page);
    for (let i = 0; i < trials.length; i++) {
      const [row, colKey] = trials[i];
      await page.goto('/#glide-native-cells');
      await expect(page.locator('[data-glide-native-breakdown] canvas').first()).toBeVisible();
      const { kbTop } = await keyboardGeometry(page);
      const b = await cellBounds(page, row, colKey);
      const scroller = gridScroller(page);
      const beforeGrid = await scroller.evaluate(el => el.scrollTop);
      const beforeDoc = await docScrollTop(page);
      await page.touchscreen.tap(b.x + Math.min(60, b.width / 2), b.y + b.height / 2);
      await page.touchscreen.tap(b.x + Math.min(60, b.width / 2), b.y + b.height / 2);
      const editor = editorField(page);
      await expect(editor).toBeVisible({ timeout: 2000 });
      await expect(editor).toBeFocused();
      await expect(editor).toHaveValue(expected[i]);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
      expect(await docScrollTop(page)).toBe(beforeDoc);

      if (i === trials.length - 1) {
        // Synthetic keyboard after the touch open on the fixed full-viewport
        // demo: the kit page scrollport carries the reveal. Row 7 sits above the
        // future keyboard top, so the cell is already clear -> nothing moves;
        // the editor stays over its cell (never clamped on its own).
        await expect(pageScrollport(page)).toHaveCount(1);
        const port = pageScrollport(page);
        expect(b.y + b.height).toBeLessThanOrEqual(kbTop - REVEAL_MARGIN);
        const beforePort = await portScrollTop(page);
        const box = overlayWrapper(page);
        await runKeyboard(page, 'open-burst');
        await frames(page, 30);
        expect(await portScrollTop(page)).toBe(beforePort);
        const cellAfter = await cellBounds(page, row, colKey);
        expect(Math.abs(cellAfter.y - b.y)).toBeLessThanOrEqual(1);
        const edAfter = (await box.boundingBox())!;
        expect(Math.abs(edAfter.y - cellAfter.y)).toBeLessThanOrEqual(2);
        expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
        expect(await docScrollTop(page)).toBe(beforeDoc);
        await runKeyboard(page, 'close');
        await frames(page, 12);
        expect(await portScrollTop(page)).toBe(beforePort);
        expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);

        // Selection case: editor closes, selection stays on row 7; double-tap a
        // different unselected cell -> selects + opens it; then the same cell
        // again (already selected) -> opens it again. No scroll either way.
        await page.keyboard.press('Escape');
        await expect(page.locator('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea')).toHaveCount(0);
        const other = await cellBounds(page, 2, colKey);
        await page.touchscreen.tap(other.x + Math.min(60, other.width / 2), other.y + other.height / 2);
        await page.touchscreen.tap(other.x + Math.min(60, other.width / 2), other.y + other.height / 2);
        const reopened = editorField(page);
        await expect(reopened).toBeVisible({ timeout: 2000 });
        await expect(reopened).toBeFocused();
        await expect(reopened).toHaveValue("SAVINGS & LOAN — LOBBY");
        expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
        expect(await docScrollTop(page)).toBe(beforeDoc);

        await page.keyboard.press('Escape');
        await expect(page.locator('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea')).toHaveCount(0);
        await page.touchscreen.tap(other.x + Math.min(60, other.width / 2), other.y + other.height / 2);
        await page.touchscreen.tap(other.x + Math.min(60, other.width / 2), other.y + other.height / 2);
        const again = editorField(page);
        await expect(again).toBeVisible({ timeout: 2000 });
        await expect(again).toBeFocused();
        expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
        expect(await docScrollTop(page)).toBe(beforeDoc);
        await page.keyboard.press('Escape');
        await expect(page.locator('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea')).toHaveCount(0);

        // Fresh double-tap requires the SAME cell as the previous pointerup:
        // a single tap on a different cell right after another tap only selects.
        const cellA = await cellBounds(page, 5, colKey);
        const cellB = await cellBounds(page, 6, colKey);
        await page.touchscreen.tap(cellA.x + Math.min(60, cellA.width / 2), cellA.y + cellA.height / 2);
        await page.evaluate(() => new Promise<void>(resolve => setTimeout(resolve, 350)));
        await page.touchscreen.tap(cellB.x + Math.min(60, cellB.width / 2), cellB.y + cellB.height / 2);
        await frames(page, 12);
        await expect(page.locator('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea')).toHaveCount(0);
        expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
        expect(await docScrollTop(page)).toBe(beforeDoc);
        // The very same cell tapped again within the touch window now opens.
        await page.touchscreen.tap(cellB.x + Math.min(60, cellB.width / 2), cellB.y + cellB.height / 2);
        const sameCell = editorField(page);
        await expect(sameCell).toBeVisible({ timeout: 2000 });
        await expect(sameCell).toBeFocused();
        await page.keyboard.press('Escape');
      }
    }
  });

  test('pure visualViewport pan after the page reveal keeps the editor on its cell, never re-arms scroll, and close restores the scrollport exactly (legacy + next)', async ({ page }) => {
    await installKeyboard(page);
    const modes = ['legacy', 'next'] as const;
    for (const mode of modes) {
      await page.goto('/#glide-native-cells');
      await setFloatingEngineMode(page, mode);
      await page.waitForLoadState('networkidle');
      await expect(page.locator('[data-glide-native-breakdown] canvas').first()).toBeVisible();
      const { kbTop } = await keyboardGeometry(page);
      const port = pageScrollport(page);
      await expect(port).toHaveCount(1);
      const probe = await cellBounds(page, 40, 'set');
      const placed = await placeNativeRow(page, 40, 'set', kbTop + 20 - probe.height);
      const expected = placed.y + placed.height - (kbTop - REVEAL_MARGIN);
      await page.mouse.dblclick(placed.x + 60, placed.y + placed.height / 2);
      const editor = editorField(page);
      await expect(editor).toBeVisible();
      await expect(editor).toBeFocused();
      const scroller = gridScroller(page);
      const beforePort = await portScrollTop(page);
      const beforeGrid = await scroller.evaluate(el => el.scrollTop);
      const beforeDoc = await docScrollTop(page);

      await runKeyboard(page, 'open-burst');
      const pan = await focusPan(page, expected);
      await expect.poll(async () => Math.abs((await portScrollTop(page)) - beforePort - (expected - pan)), { timeout: 4000 }).toBeLessThanOrEqual(3);
      const settledPort = await portScrollTop(page);
      const settledBox = (await overlayWrapper(page).boundingBox())!;
      expect(settledBox.y + settledBox.height).toBeLessThanOrEqual(kbTop + pan - REVEAL_MARGIN + 2);

      // Pure pan of the visual viewport (occlusion unchanged): sample every frame
      // through the former quiet window. No further scroll may be armed on the
      // page scrollport, the grid or the root, and the editor stays over its cell.
      const panTop = 40;
      const framed = await page.evaluate(async ({ panTop }) => {
        const state = (window as unknown as { __fakeKeyboard: KeyboardState }).__fakeKeyboard;
        state.pan(panTop);
        let maxBottom = 0;
        let minEditorTop = 0;
        const step = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
        for (let i = 0; i < 24; i++) {
          await step();
          const wrapper = document.querySelector('[data-glide-overlay-layer] [data-glide-overlay]');
          if (wrapper) {
            const r = wrapper.getBoundingClientRect();
            maxBottom = Math.max(maxBottom, r.bottom);
            minEditorTop = r.top;
          }
        }
        const port = document.querySelector('[data-keyboard-viewport-page]');
        return {
          maxBottom,
          minEditorTop,
          portScroll: port ? port.scrollTop : null,
          docScroll: document.scrollingElement?.scrollTop ?? 0,
          gridScroll: document.querySelector('[data-glide-native-breakdown] .dvn-scroller')?.scrollTop ?? 0,
        };
      }, { panTop });
      // Panned visible band bottom = kbTop + panTop; the editor stays above it, on its cell.
      expect(framed.maxBottom).toBeLessThanOrEqual(kbTop + panTop - 4);
      expect(framed.portScroll).toBe(settledPort);
      expect(framed.docScroll).toBe(beforeDoc);
      expect(framed.gridScroll).toBe(beforeGrid);
      const cellPanned = await cellBounds(page, 40, 'set');
      expect(Math.abs(framed.minEditorTop - cellPanned.y)).toBeLessThanOrEqual(2);
      expect(await portScrollTop(page)).toBe(settledPort);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);

      // Close: exact restoration of the scrollport and the cell.
      await runKeyboard(page, 'close');
      await expect.poll(async () => await portScrollTop(page), { timeout: 4000 }).toBe(beforePort);
      await frames(page, 12);
      expect(await portScrollTop(page)).toBe(beforePort);
      expect(Math.abs((await cellBounds(page, 40, 'set')).y - placed.y)).toBeLessThanOrEqual(1);
      expect(await docScrollTop(page)).toBe(beforeDoc);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
      await page.keyboard.press('Escape');
      await expect(page.locator('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea')).toHaveCount(0);
    }
  });

  test('trailing add row opens and retains its editor; intentional blur stays blurred', async ({ page }) => {
    await installKeyboard(page);
    await page.goto('/#glide-native-cells');
    await expect(page.locator('[data-glide-native-breakdown] canvas').first()).toBeVisible();
    const scroller = gridScroller(page);
    await scroller.evaluate((el) => { el.scrollTop = el.scrollHeight; });
    await frames(page, 6);
    const lastRow = await cellBounds(page, 59, 'set');
    // Trailing add row sits directly below the last real row; click its
    // editable Set cell to append a row and open the editor there.
    await page.mouse.click(lastRow.x + 60, lastRow.y + lastRow.height + lastRow.height / 2);
    const editor = editorField(page);
    await expect(editor).toBeVisible();
    await expect(editor).toBeFocused();
    const initial = await editor.inputValue();
    expect(initial.length).toBeGreaterThan(0);
    await page.keyboard.type('X');
    // New-row editor opens selected, so typing replaces the seed with the draft.
    await expect(editor).toHaveValue('X');
    await expect(editor).toBeFocused();

    // Intentional blur must stay blurred (no stale reclaim loop).
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 150)))));
    await expect(editor).not.toBeFocused();
    expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('TEXTAREA');
    // Still mounted with the typed draft (blur alone never refocuses or closes).
    await expect(editor).toHaveValue('X');
  });

  test('painted picker chevron (single tap): opens in gesture, reveals through the kit page scrollport — cell + editor + anchored panel move together, toolbar moves, grid + root untouched, commits, exact restore (legacy + next)', async ({ page, hasTouch }) => {
    await installKeyboard(page);
    const modes = ['legacy', 'next'] as const;
    for (const mode of modes) {
      await page.goto('/#glide-native-cells');
      await setFloatingEngineMode(page, mode);
      await page.waitForLoadState('networkidle');
      await expect(page.locator('[data-glide-native-breakdown] canvas').first()).toBeVisible();
      const { kbTop } = await keyboardGeometry(page);
      const port = pageScrollport(page);
      await expect(port).toHaveCount(1);

      // Painted picker cell (row 40, Cast) placed with its bottom 20px below the future keyboard top.
      const probe = await cellBounds(page, 40, 'cast');
      const placed = await placeNativeRow(page, 40, 'cast', kbTop + 20 - probe.height);
      const expected = placed.y + placed.height - (kbTop - REVEAL_MARGIN);
      expect(expected).toBeGreaterThan(20);

      // Probe: pointerup bubble on window runs after React's root handler; an
      // editor focused inside the gesture records focus <= pointerup.
      await page.evaluate(() => {
        const w = window as unknown as { __gp: { up: number; focus: number }; __gpi?: boolean };
        w.__gp = { up: 0, focus: 0 };
        if (!w.__gpi) {
          w.__gpi = true;
          w.addEventListener('pointerup', () => { if (!w.__gp.up) w.__gp.up = performance.now(); });
          document.addEventListener('focusin', (e) => {
            const t = e.target as Element | null;
            if (t && typeof t.matches === 'function' && t.matches('textarea, input') && !w.__gp.focus) w.__gp.focus = performance.now();
          }, true);
        }
      });

      const scroller = gridScroller(page);
      const beforePort = await portScrollTop(page);
      const beforeGrid = await scroller.evaluate(el => el.scrollTop);
      const beforeDoc = await docScrollTop(page);
      const beforeWinY = await winScrollY(page);
      const add = page.getByTestId('glide-native-cells-add');
      const addBefore = (await add.boundingBox())!.y;
      const chevron = await page.evaluate(() => {
        const api = (window as unknown as { __glideNativeCells?: { chevronCenter: (r: number, c: string) => { x: number; y: number } | null } }).__glideNativeCells;
        return api?.chevronCenter(40, 'cast') ?? null;
      });
      expect(chevron).not.toBeNull();
      if (hasTouch) await page.touchscreen.tap(chevron!.x, chevron!.y);
      else await page.mouse.click(chevron!.x, chevron!.y);

      const picker = page.locator('[data-glide-overlay-layer] [data-picker-field]').first();
      await expect(picker).toBeVisible();
      const input = picker.locator('input').first();
      await expect(input).toBeFocused();
      const gp = await page.evaluate(() => (window as unknown as { __gp: { up: number; focus: number } }).__gp);
      expect(gp.up).toBeGreaterThan(0);
      expect(gp.focus).toBeGreaterThan(0);
      expect(gp.focus).toBeLessThanOrEqual(gp.up + 0.5);
      expect(placed.y).toBeGreaterThan(0);
      // Before the keyboard: the editor box sits on its cell.
      const edBefore = (await overlayWrapper(page).boundingBox())!;
      expect(Math.abs(edBefore.y - placed.y)).toBeLessThanOrEqual(2);
      expect(Math.abs(edBefore.height - placed.height)).toBeLessThanOrEqual(2);

      // Keyboard hidden / no viewport shrink: opening the picker never reveals.
      await page.evaluate(() => window.dispatchEvent(new Event('resize')));
      await frames(page, 12);
      expect(await portScrollTop(page)).toBe(beforePort);
      expect(await docScrollTop(page)).toBe(beforeDoc);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
      const panel = page.locator('[data-search-panel]');
      await expect(panel).toBeVisible();

      // Keyboard opens: the kit page scrollport scrolls the minimum reveal; the
      // cell, the editor and the anchored panel move together (no editor-only clamp).
      await runKeyboard(page, 'open-burst');
      const pan = await focusPan(page, expected);
      await expect.poll(async () => Math.abs((await portScrollTop(page)) - beforePort - (expected - pan)), { timeout: 4000 }).toBeLessThanOrEqual(3);
      const portDelta = (await portScrollTop(page)) - beforePort;
      const cellAfter = await cellBounds(page, 40, 'cast');
      const edAfter = (await overlayWrapper(page).boundingBox())!;
      expect(Math.abs((placed.y - cellAfter.y) - portDelta)).toBeLessThanOrEqual(2);
      expect(Math.abs(edAfter.y - cellAfter.y)).toBeLessThanOrEqual(2);
      expect(Math.abs(edAfter.height - cellAfter.height)).toBeLessThanOrEqual(2);
      expect(edAfter.y + edAfter.height).toBeLessThanOrEqual(kbTop + pan - REVEAL_MARGIN + 2);
      expect(Math.abs((addBefore - (await add.boundingBox())!.y) - portDelta)).toBeLessThanOrEqual(2);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
      expect(await docScrollTop(page)).toBe(beforeDoc);
      expect(await winScrollY(page)).toBe(beforeWinY);

      // The panel stays anchored to the revealed input, fully above the keyboard (both engines).
      await expect(panel).toBeVisible();
      await expect.poll(async () => {
        const box = await panel.boundingBox();
        return box ? box.y + box.height : 99999;
      }, { timeout: 4000 }).toBeLessThanOrEqual(kbTop + pan + 1);
      await frames(page, 20);
      const panelBox = await panel.boundingBox();
      const inputBox = await input.boundingBox();
      expect(panelBox).not.toBeNull();
      expect(inputBox).not.toBeNull();
      expect(panelBox!.y).toBeGreaterThanOrEqual(0);
      // Anchored: flipped above the revealed input with a small gap. The fake
      // pan does not translate fixed layers like Safari does; check the gap on
      // the desktop layout (touch keyboard tests cover real pan).
      if (!hasTouch) {
        expect(panelBox!.y + panelBox!.height).toBeLessThanOrEqual(inputBox!.y + 2);
        expect(inputBox!.y - (panelBox!.y + panelBox!.height)).toBeLessThanOrEqual(16);
      }

      // Option commits and closes the picker.
      await panel.getByText('2. MARY', { exact: true }).first().click();
      await expect(page.getByTestId('glide-native-cells-status')).toHaveText('cast → 2. MARY');
      await expect(page.locator('[data-glide-overlay-layer] [data-picker-field]')).toHaveCount(0);
      await expect(page.locator('[data-search-panel]')).toHaveCount(0);

      // Close: exact restoration of the scrollport and the cell.
      await runKeyboard(page, 'close');
      await expect.poll(async () => await portScrollTop(page), { timeout: 4000 }).toBe(beforePort);
      await frames(page, 10);
      expect(await portScrollTop(page)).toBe(beforePort);
      expect(Math.abs((await cellBounds(page, 40, 'cast')).y - placed.y)).toBeLessThanOrEqual(1);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
    }
  });

  test('painted picker chevron on scrolled page: already clear = 0, partly hidden = exact page shortfall + margin once, grid unchanged (legacy + next)', async ({ page, hasTouch }) => {
    await installKeyboard(page);
    const modes = ['legacy', 'next'] as const;
    for (const mode of modes) {
      await page.goto('/#glide-native-cells');
      await setFloatingEngineMode(page, mode);
      await expect(page.getByTestId('glide-native-cells-demo')).toBeVisible();
      const { kbTop } = await keyboardGeometry(page);
      const layoutH = await page.evaluate(() => window.innerHeight);
      const margin = 12;

      // Embedded zone: the page's own `.pg-page-body` scroll container hosts
      // the crew card with painted picker chevrons.
      await page.getByRole('button', { name: 'Embedded', exact: true }).click();
      await expect(page.getByTestId('glide-native-crew-card')).toBeVisible();
      const addBtn = page.getByTestId('glide-native-cells-add');
      for (let i = 0; i < 48; i++) await addBtn.click();
      const rowsText = await page.getByTestId('glide-native-cells-rows').innerText();
      const rowCount = parseInt(rowsText, 10);
      expect(rowCount).toBeGreaterThan(45);
      const targetRow = rowCount - 18;
      const pageBody = page.locator('[data-testid="glide-native-cells-demo"] .pg-page-body');
      await expect.poll(async () => pageBody.evaluate(el => el.scrollHeight - el.clientHeight), { timeout: 3000 }).toBeGreaterThan(200);
      const gridScroller = page.locator('[data-testid="glide-native-crew-card"] .dvn-scroller');

      const placeCell = async (targetTop: number) => {
        const b0 = await cellBounds(page, targetRow, 'person');
        const cur = await pageBody.evaluate(el => el.scrollTop);
        await pageBody.evaluate((el, next) => { el.scrollTop = next; }, cur + (b0.y - targetTop));
        await expect.poll(async () => {
          const b = await cellBounds(page, targetRow, 'person');
          return Math.abs(b.y - targetTop) <= 2;
        }, { timeout: 3000 }).toBe(true);
        await frames(page, 3);
      };
      const chevron = async () => {
        const pt = await page.evaluate(({ row }) => {
          const api = (window as unknown as { __glideNativeCells?: { chevronCenter: (r: number, c: string) => { x: number; y: number } | null } }).__glideNativeCells;
          return api?.chevronCenter(row, 'person') ?? null;
        }, { row: targetRow });
        if (!pt) throw new Error('no chevron');
        return pt;
      };
      const activate = async (pt: { x: number; y: number }) => {
        if (hasTouch) await page.touchscreen.tap(pt.x, pt.y);
        else await page.mouse.click(pt.x, pt.y);
      };
      const pageScroll = () => pageBody.evaluate(el => el.scrollTop);
      const gridScroll = () => gridScroller.evaluate(el => el.scrollTop);

      // 1) Already clear above the future keyboard: keyboard opens -> 0 scroll.
      const cellH = 38;
      await placeCell(kbTop - 140 - cellH);
      const beforeClearDoc = await pageScroll();
      const beforeClearGrid = await gridScroll();
      await activate(await chevron());
      const picker = page.locator('[data-glide-overlay-layer] [data-picker-field]').first();
      await expect(picker).toBeVisible();
      await expect(picker.locator('input').first()).toBeFocused();
      // Hidden keyboard/no shrink: no reveal.
      expect(await pageScroll()).toBe(beforeClearDoc);
      expect(await gridScroll()).toBe(beforeClearGrid);
      await runKeyboard(page, 'open-burst');
      const panel = page.locator('[data-search-panel]');
      await expect(panel).toBeVisible();
      await frames(page, 15);
      expect(await pageScroll()).toBe(beforeClearDoc);
      expect(await gridScroll()).toBe(beforeClearGrid);
      await expect.poll(async () => {
        const box = await panel.boundingBox();
        return box ? box.y + box.height : 99999;
      }, { timeout: 4000 }).toBeLessThanOrEqual(kbTop + 1);
      await runKeyboard(page, 'close');
      await page.keyboard.press('Escape');
      await expect(page.locator('[data-glide-overlay-layer] [data-picker-field]')).toHaveCount(0);
      await frames(page, 8);

      // 2) Partly hidden: cell bottom 20px below the keyboard top.
      const b0 = await cellBounds(page, targetRow, 'person');
      await placeCell(kbTop + 20 - b0.height);
      await frames(page, 3);
      const beforeDoc = await pageScroll();
      const beforeGrid = await gridScroll();
      await activate(await chevron());
      const picker2 = page.locator('[data-glide-overlay-layer] [data-picker-field]').first();
      await expect(picker2).toBeVisible();
      const input2 = picker2.locator('input').first();
      await expect(input2).toBeFocused();
      // Hidden/no-shrink: still no reveal before the keyboard arrives.
      expect(await pageScroll()).toBe(beforeDoc);
      expect(await gridScroll()).toBe(beforeGrid);
      await page.evaluate(() => window.dispatchEvent(new Event('resize')));
      await frames(page, 12);
      expect(await pageScroll()).toBe(beforeDoc);
      expect(await gridScroll()).toBe(beforeGrid);

      await runKeyboard(page, 'open-burst');
      const pan = await focusPan(page, 20 + margin);
      const expected = 20 + margin - pan;
      await expect.poll(async () => Math.abs((await pageScroll()) - beforeDoc - expected), { timeout: 4000 }).toBeLessThanOrEqual(3);
      const settledDoc = await pageScroll();
      expect(settledDoc - beforeDoc).toBeGreaterThanOrEqual(expected - 3);
      expect(settledDoc - beforeDoc).toBeLessThanOrEqual(expected + 3);
      // Internal grid scroll never moves; page-only shortfall once.
      expect(await gridScroll()).toBe(beforeGrid);
      await expect.poll(async () => {
        const box = await overlayWrapper(page).boundingBox();
        return box ? box.y + box.height : 99999;
      }, { timeout: 4000 }).toBeLessThanOrEqual(kbTop + pan - 4);
      const panel2 = page.locator('[data-search-panel]');
      await expect(panel2).toBeVisible();
      await expect.poll(async () => {
        const box = await panel2.boundingBox();
        return box ? box.y + box.height : 99999;
      }, { timeout: 4000 }).toBeLessThanOrEqual(kbTop + pan + 1);
      await frames(page, 20);
      const panel2Box = await panel2.boundingBox();
      const input2Box = await input2.boundingBox();
      await expect(panel2).toBeVisible();
      expect(panel2Box).not.toBeNull();
      expect(input2Box).not.toBeNull();
      if (!hasTouch) {
        expect(panel2Box!.y + panel2Box!.height).toBeLessThanOrEqual(input2Box!.y + 2);
        expect(input2Box!.y - (panel2Box!.y + panel2Box!.height)).toBeLessThanOrEqual(16);
      }
      // Duplicate/trailing event with unchanged geometry: page stays put.
      await runKeyboard(page, 'open');
      await frames(page, 16);
      expect(await pageScroll()).toBe(settledDoc);
      expect(await gridScroll()).toBe(beforeGrid);

      // Commit and close: option click updates the row and dismisses the menu.
      await panel2.getByText('SARA LEE', { exact: true }).first().click();
      await expect(page.getByTestId('glide-native-cells-status')).toContainText('person → SARA LEE');
      await expect(page.locator('[data-glide-overlay-layer] [data-picker-field]')).toHaveCount(0);
      await expect(page.locator('[data-search-panel]')).toHaveCount(0);
      // Keyboard close never adds scroll.
      await runKeyboard(page, 'close');
      await frames(page, 8);
      expect(await pageScroll()).toBe(settledDoc);
      expect(await gridScroll()).toBe(beforeGrid);
    }
  });

  test('fixed full-viewport page: cell already clear above the keyboard → no scrollport, cell, editor, toolbar or grid movement (legacy + next)', async ({ page }) => {
    await installKeyboard(page);
    const modes = ['legacy', 'next'] as const;
    for (const mode of modes) {
      await page.goto('/#glide-native-cells');
      await setFloatingEngineMode(page, mode);
      await page.waitForLoadState('networkidle');
      await expect(page.locator('[data-glide-native-breakdown] canvas').first()).toBeVisible();
      const { kbTop } = await keyboardGeometry(page);
      const port = pageScrollport(page);
      await expect(port).toHaveCount(1);

      const probe = await cellBounds(page, 40, 'set');
      const placed = await placeNativeRow(page, 40, 'set', kbTop - 140 - probe.height);
      expect(placed.y + placed.height).toBeLessThanOrEqual(kbTop - REVEAL_MARGIN);
      await page.mouse.dblclick(placed.x + 60, placed.y + placed.height / 2);
      const editor = editorField(page);
      await expect(editor).toBeVisible();
      await expect(editor).toBeFocused();
      const box = overlayWrapper(page);
      const editorBefore = (await box.boundingBox())!;
      expect(Math.abs(editorBefore.y - placed.y)).toBeLessThanOrEqual(2);

      const scroller = gridScroller(page);
      const beforePort = await portScrollTop(page);
      const beforeGrid = await scroller.evaluate(el => el.scrollTop);
      const beforeDoc = await docScrollTop(page);
      const add = page.getByTestId('glide-native-cells-add');
      const addBefore = (await add.boundingBox())!.y;

      await runKeyboard(page, 'open-burst');
      // Wait past the settle window (120 ms) and a few frames.
      await frames(page, 30);

      // Already clear: nothing moves at all.
      expect(await portScrollTop(page)).toBe(beforePort);
      const cellAfter = await cellBounds(page, 40, 'set');
      expect(Math.abs(cellAfter.y - placed.y)).toBeLessThanOrEqual(1);
      const editorAfter = (await box.boundingBox())!;
      expect(Math.abs(editorAfter.y - cellAfter.y)).toBeLessThanOrEqual(2);
      expect(Math.abs(editorAfter.y - editorBefore.y)).toBeLessThanOrEqual(1);
      expect(Math.abs((await add.boundingBox())!.y - addBefore)).toBeLessThanOrEqual(1);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
      expect(await docScrollTop(page)).toBe(beforeDoc);

      await runKeyboard(page, 'close');
      await frames(page, 12);
      expect(await portScrollTop(page)).toBe(beforePort);
      expect(await scroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
      await page.keyboard.press('Escape');
      await expect(page.locator('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea')).toHaveCount(0);
    }
  });

  test('raw DataEditor fixture (NO page wrapper / no [data-keyboard-viewport-page]): distinct fallback — default bridge reveals the document page and clamps inside a modal without scrolling behind it', async ({ page }) => {
    await installKeyboard(page);
    const overlay = page.locator('[data-glide-overlay]').first();
    const editor = page.locator('[data-glide-overlay] textarea, [data-glide-overlay] input').first();
    const openRawEditor = () => page.evaluate(() => {
      const api = (window as unknown as { __rawEditorFixture?: { openEditor: (row?: number, col?: number) => void } }).__rawEditorFixture;
      api?.openEditor(0, 0);
    });

    // Fallback host: raw DataEditor (no GlideSheet/ThemeScope/overlayBridge) and
    // NO `[data-keyboard-viewport-page]` scrollport, with the default #portal.
    // The default bridge scrolls the document page by the shortfall and clamps
    // the editor above the keyboard; the grid's internal scroller never moves.
    await page.goto('/raw-editor-fixture.html');
    const grid = page.getByTestId('raw-editor-grid');
    await expect(grid.locator('canvas').first()).toBeVisible();
    // The raw fixture deliberately has no kit page scrollport: the fallback runs.
    await expect(page.locator('[data-keyboard-viewport-page]')).toHaveCount(0);
    const { kbTop } = await keyboardGeometry(page);
    // Put row 0's cell bottom 20px below the future keyboard top (header 32 + row 34).
    await page.evaluate((targetTop) => {
      const el = document.querySelector('[data-testid="raw-editor-grid"]');
      if (el) window.scrollBy(0, el.getBoundingClientRect().top - targetTop);
    }, kbTop + 20 - 34 - 32);
    const beforeDoc = await docScrollTop(page);
    const rawScroller = page.locator('[data-testid="raw-editor-grid"] .dvn-scroller');
    const beforeGrid = await rawScroller.evaluate(el => el.scrollTop);
    await openRawEditor();
    await expect(editor).toBeVisible();
    await expect(editor).toBeFocused();
    await runKeyboard(page, 'open-burst');
    const pan = await focusPan(page, 20 + REVEAL_MARGIN);
    await expect.poll(async () => {
      const box = await overlay.boundingBox();
      return box ? box.y + box.height : 99999;
    }, { timeout: 4000 }).toBeLessThanOrEqual(kbTop + pan - 4);
    if (pan) expect(await docScrollTop(page)).toBe(beforeDoc);
    else await expect.poll(() => docScrollTop(page), { timeout: 4000 }).toBeGreaterThan(beforeDoc + 10);
    expect(await rawScroller.evaluate(el => el.scrollTop)).toBe(beforeGrid);
    await runKeyboard(page, 'close');

    // Body portal with the grid inside a dialog boundary: the default bridge
    // still clamps the editor but refuses to scroll the page behind the modal.
    await page.goto('/raw-editor-fixture.html?portal=body&modal=1');
    const modalGrid = page.getByTestId('raw-editor-grid');
    await expect(modalGrid.locator('canvas').first()).toBeVisible();
    await expect(page.locator('[data-keyboard-viewport-page]')).toHaveCount(0);
    await page.evaluate(() => window.scrollTo(0, 800));
    const modalDoc = await docScrollTop(page);
    const modalKb = await keyboardGeometry(page);
    await openRawEditor();
    await expect(editor).toBeVisible();
    await expect(editor).toBeFocused();
    await runKeyboard(page, 'open');
    const modalBox = (await overlay.boundingBox())!;
    const modalPan = await focusPan(page, Math.max(0, modalBox.y + modalBox.height - modalKb.kbTop + REVEAL_MARGIN));
    await expect.poll(async () => {
      const box = await overlay.boundingBox();
      return box ? box.y + box.height : 99999;
    }, { timeout: 4000 }).toBeLessThanOrEqual(modalKb.kbTop + modalPan - 4);
    expect(await docScrollTop(page)).toBe(modalDoc);
    await runKeyboard(page, 'close');
  });
});

/* RM-550 picker input mode: `select-only` opens the first chevron tap with a
   read-only input (no typing/search/create), existing values still choose,
   persist and cancel; the default search mode stays writable and filtering. */
test.describe('Glide picker input mode (RM-550)', () => {
  const PICKER = '[data-glide-overlay-layer] [data-picker-field]';
  const pickerPanel = (page: Page) => page.locator('[data-search-panel]');

  async function castChevron(page: Page): Promise<{ x: number; y: number }> {
    let previous = '';
    let point: { x: number; y: number } = { x: 0, y: 0 };
    await expect.poll(async () => {
      const next = await page.evaluate(() => {
        const api = (window as unknown as { __glideNativeCells?: { chevronCenter: (r: number, c: string) => { x: number; y: number } | null } }).__glideNativeCells;
        return api?.chevronCenter(0, 'cast') ?? null;
      });
      const key = next ? `${next.x},${next.y}` : '';
      const stable = !!next && key === previous;
      previous = key;
      if (next) point = next;
      return stable;
    }, { timeout: 3000 }).toBe(true);
    return point;
  }

  async function openCastPicker(page: Page, hasTouch: boolean) {
    const point = await castChevron(page);
    if (hasTouch) await page.touchscreen.tap(point.x, point.y);
    else await page.mouse.click(point.x, point.y);
    const picker = page.locator(PICKER).first();
    await expect(picker).toBeVisible();
    await expect(pickerPanel(page)).toBeVisible();
    return picker;
  }

  test('select-only: first chevron tap opens a read-only picker; typing cannot search/create; choose persists; Escape cancels', async ({ page, hasTouch }) => {
    await page.goto('/?pickerInputMode=select-only#glide-native-cells');
    await expect(page.locator('[data-glide-native-breakdown] canvas').first()).toBeVisible();
    await expect(page.getByTestId('glide-native-cells-demo')).toHaveAttribute('data-picker-input-mode', 'select-only');

    let picker = await openCastPicker(page, hasTouch);
    let input = picker.locator('input').first();
    await expect(input).toBeFocused();
    expect(await input.evaluate(el => (el as HTMLInputElement).readOnly)).toBe(true);
    await expect(input).toHaveAttribute('readonly', '');
    const panel = pickerPanel(page);
    await expect(panel.getByText('2. MARY', { exact: true }).first()).toBeVisible();

    const valueBefore = await input.inputValue();
    await page.keyboard.type('ZZZ NEW', { delay: 15 });
    await expect(input).toHaveValue(valueBefore);
    await expect(panel.getByText(/ZZZ NEW/)).toHaveCount(0);
    await expect(panel.getByText(/^Add “/)).toHaveCount(0);
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('no edits yet');
    await expect(page.getByTestId('glide-native-cells-commits')).toHaveText('0 commits');

    // Escape cancels without committing.
    await page.keyboard.press('Escape');
    await expect(page.locator(PICKER)).toHaveCount(0);
    await expect(pickerPanel(page)).toHaveCount(0);
    await expect(page.getByTestId('glide-native-cells-commits')).toHaveText('0 commits');

    // Reopen and choose an existing option: one commit, persisted.
    picker = await openCastPicker(page, hasTouch);
    await pickerPanel(page).getByText('2. MARY', { exact: true }).first().click();
    await expect(page.locator(PICKER)).toHaveCount(0);
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('cast → 2. MARY');
    await expect(page.getByTestId('glide-native-cells-commits')).toHaveText('1 commit');

    // Reopen: the persisted value is shown; arrows navigate; Escape cancels.
    picker = await openCastPicker(page, hasTouch);
    input = picker.locator('input').first();
    await expect(input).toHaveValue('2. MARY');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    await expect(page.locator(PICKER)).toHaveCount(0);
    await expect(page.getByTestId('glide-native-cells-status')).toHaveText('cast → 2. MARY');
    await expect(page.getByTestId('glide-native-cells-commits')).toHaveText('1 commit');
  });

  test('default search mode is unchanged: the chevron picker input stays writable and filters choices', async ({ page, hasTouch }) => {
    await page.goto('/#glide-native-cells');
    await expect(page.locator('[data-glide-native-breakdown] canvas').first()).toBeVisible();
    await expect(page.getByTestId('glide-native-cells-demo')).toHaveAttribute('data-picker-input-mode', 'search');

    const picker = await openCastPicker(page, hasTouch);
    const input = picker.locator('input').first();
    await expect(input).toBeFocused();
    expect(await input.evaluate(el => (el as HTMLInputElement).readOnly)).toBe(false);
    await input.evaluate(el => (el as HTMLInputElement).select());
    await page.keyboard.type('MARY', { delay: 15 });
    await expect(input).toHaveValue('MARY');
    const panel = pickerPanel(page);
    await expect(panel.getByText('2. MARY', { exact: true }).first()).toBeVisible();
    await expect(panel.getByText('1. GEORGE', { exact: true })).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(page.locator(PICKER)).toHaveCount(0);
    await expect(page.getByTestId('glide-native-cells-commits')).toHaveText('0 commits');
  });
});
