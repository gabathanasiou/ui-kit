import { test, expect, Page, Locator } from '@playwright/test';
import { setFloatingEngineMode, installVisualViewportMock, setVisualViewport, burstVisualViewport, type SyntheticViewport } from './helpers';

/* Item 64: the kit DropdownMenu behaves like the EntityDropdown panel.
   - ONE highlighted row (`.ui-item-highlighted`), written by pointer hover
     AND the arrows — latest wins; leaving the list clears a pointer-driven
     highlight; no CSS hover fills, Radix data-highlighted is inert.
   - Panel positioning: fixed below the trigger, width-matched, max-height
     clamped, visible only once positioned.
   - Keyboard: arrows move the index, Enter activates, letter typeahead jumps.
   - Manual wheel scrolling for portaled menus. */

const litRows = (page: Page) => page.locator('[role="menuitem"].ui-item-highlighted');
const menu = (page: Page) => page.locator('[role="menu"]');

async function openCtrl(page: Page, mode: 'legacy' | 'next' = 'legacy') {
  await page.goto('/');
  if (mode === 'next') await setFloatingEngineMode(page, 'next');
  const t = page.getByTestId('ctrl-menu-trigger');
  await t.click();
  await expect(menu(page)).toBeVisible();
  return t;
}

test('pointer hover lights exactly ONE row and leaving the list clears it', async ({ page }) => {
  for (const mode of ['legacy', 'next'] as const) {
    await openCtrl(page, mode);

    await page.getByRole('menuitem', { name: 'Travel' }).hover();
    await expect(litRows(page)).toHaveCount(1);
    await expect(litRows(page)).toContainText('Travel');

    // no row is lit while the cursor sits between rows
    await page.mouse.move(400, 300);
    await expect(litRows(page)).toHaveCount(0);
  }
});

test('arrows move the highlight (keyboard wins over a stale pointer highlight)', async ({ page }) => {
  for (const mode of ['legacy', 'next'] as const) {
    await openCtrl(page, mode);

    // pointer lights Day Off, then the keyboard takes over
    await page.getByRole('menuitem', { name: 'Day Off' }).hover();
    await expect(litRows(page)).toContainText('Day Off');
    await page.keyboard.press('ArrowDown');
    await expect(litRows(page)).toHaveCount(1);
    await expect(litRows(page)).toContainText('Rehearsal');
    await page.keyboard.press('ArrowDown');
    await expect(litRows(page)).toContainText('Hold'); // wraps
  }
});

test('typeahead letter-jump highlights the first matching item', async ({ page }) => {
  await openCtrl(page);
  await page.keyboard.type('t');
  await expect(litRows(page)).toContainText('Travel');
});

test('Enter activates the highlighted item', async ({ page }) => {
  for (const mode of ['legacy', 'next'] as const) {
    await openCtrl(page, mode);
    await page.keyboard.press('ArrowDown'); // -1 → Hold
    await page.keyboard.press('ArrowDown'); // Hold → Travel
    await page.keyboard.press('Enter');
    await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
    await expect(page.getByTestId('ctrl-menu-trigger')).toContainText('Travel');
  }
});

test('the panel is width-matched to the trigger and opens below it', async ({ page }) => {
  for (const mode of ['legacy', 'next'] as const) {
    // Tall viewport + trigger parked below the sticky coarse bar (y≈120): room
    // below, so the engine opens below (the flip case near the bottom edge is
    // dropdown-flip's job).
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    if (mode === 'next') await setFloatingEngineMode(page, 'next');
    await page.evaluate(() => {
      const el = document.querySelector('[data-testid="long-trigger"]')!;
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 120);
    });
    const t = page.getByTestId('long-trigger');
    await t.click();
    await expect(menu(page)).toBeVisible();
    const trigger = await t.boundingBox();
    // the triggerWidth state lands one effect after the open — poll until the
    // panel actually matches the trigger
    await expect.poll(async () => (await menu(page).boundingBox())!.width).toBeLessThanOrEqual(trigger!.width + 40);
    const panel = await menu(page).boundingBox();
    expect(panel!.width).toBeGreaterThanOrEqual(trigger!.width - 3);
    expect(panel!.y).toBeGreaterThanOrEqual(trigger!.y + trigger!.height);
    expect(panel!.x).toBeCloseTo(trigger!.x, -1);
  }
});

test('initialHighlightIndex pre-lights the row on open', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('initial-trigger').click();
  await expect(menu(page)).toBeVisible();
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText('Travel');
});

test('a long menu scrolls with the wheel and clamps to the viewport', async ({ page }) => {
  test.skip(test.info().project.name === 'ipad', 'mouse.wheel is not supported in mobile WebKit');
  await page.goto('/');
  await page.getByTestId('long-trigger').click();
  await expect(menu(page)).toBeVisible();
  const panel = await menu(page).boundingBox();
  expect(panel!.height).toBeLessThanOrEqual(720 - 8);

  const content = page.locator('[role="menu"]');
  const before = await content.evaluate(el => el.scrollTop);
  await page.mouse.move(panel!.x + panel!.width / 2, panel!.y + panel!.height / 2);
  await page.mouse.wheel(0, 400);
  await expect.poll(async () => content.evaluate(el => el.scrollTop)).toBeGreaterThan(before);
});

test('hovering a clipped edge row does not scroll the list; keyboard still does', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('long-trigger').click();
  const content = menu(page);
  await expect(content).toBeVisible();

  // Park the scroller mid-list, then find the row clipped at the top.
  await content.evaluate(el => { el.scrollTop = 120; });
  const clipped = await page.evaluate(() => {
    const list = document.querySelector('[role="menu"]') as HTMLElement;
    const rows = [...list.querySelectorAll<HTMLElement>('[data-ei]')];
    const top = list.getBoundingClientRect().top;
    const row = rows.find(r => {
      const b = r.getBoundingClientRect();
      return b.top < top - 1 && b.bottom > top + 1;
    });
    if (!row) return null;
    const b = row.getBoundingClientRect();
    return { x: b.x + b.width / 2, y: Math.max(b.top, top) + 4, scrollTop: list.scrollTop };
  });
  expect(clipped).not.toBeNull();

  // A raw mouse move (NOT locator.hover — it scrolls the element into view
  // first) over the clipped row must not move the list.
  await page.mouse.move(clipped!.x, clipped!.y);
  expect(await content.evaluate(el => el.scrollTop)).toBe(clipped!.scrollTop);

  // Keyboard still keeps the active row visible: the row above the hovered one
  // is off-screen, so ArrowUp scrolls the list.
  await page.keyboard.press('ArrowUp');
  await expect.poll(async () => content.evaluate(el => el.scrollTop)).toBeLessThan(clipped!.scrollTop);
});

test('keyboard highlight survives stationary hover while rows move; real movement wins (RM-462)', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('long-trigger').click();
  const content = menu(page);
  await expect(content).toBeVisible();
  const item = (n: number) => page.locator('[role="menu"]').getByRole('menuitem', { name: `Item ${n}`, exact: true });
  const box = (await item(4).boundingBox())!;
  const parked = { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2) };

  // Pointer hover lights Item 4; keyboard ArrowDown immediately takes over.
  await page.mouse.move(parked.x, parked.y);
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText('Item 4');
  await page.keyboard.press('ArrowDown');
  await expect(litRows(page)).toContainText('Item 5');

  // Arrow through enough rows that keyboard reveal scrolls the list while
  // the cursor stays parked. The row under the cursor changes, but the
  // keyboard highlight must remain and no hover event may steal it.
  for (let i = 0; i < 11; i++) await page.keyboard.press('ArrowDown');
  await expect.poll(async () => content.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  const afterArrows = await litRows(page).allTextContents();
  expect(afterArrows).toEqual(['Item 16']);
  const underPointer = await page.evaluate(({ x, y }) => {
    const el = document.elementFromPoint(x, y);
    return el?.closest<HTMLElement>('[data-ei]')?.textContent?.trim() ?? null;
  }, parked);
  expect(underPointer).not.toBe('Item 16');

  // Deterministic same-coordinate pointermove replay: the guard caches the
  // capture-phase decision and must reject the identical coordinates.
  await page.evaluate(({ x, y }) => {
    const el = document.elementFromPoint(x, y);
    el?.dispatchEvent(new PointerEvent('pointermove', {
      bubbles: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse',
    }));
  }, parked);
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText('Item 16');

  // Enter activates the keyboard target, not the row under the parked mouse.
  await page.keyboard.press('Enter');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByTestId('long-picked')).toHaveText('Item 16');

  // Reopen: a 1–2px genuine movement inside the parked row takes the
  // highlight back without scrolling, then keyboard wins again and leaving
  // the menu does not clear a keyboard-driven highlight.
  await page.getByTestId('long-trigger').click();
  await expect(menu(page)).toBeVisible();
  await page.mouse.move(10, 10);
  const box2 = (await item(4).boundingBox())!;
  const parked2 = { x: Math.round(box2.x + box2.width / 2), y: Math.round(box2.y + box2.height / 2) };
  await page.mouse.move(parked2.x, parked2.y);
  await expect(litRows(page)).toContainText('Item 4');
  await page.keyboard.press('ArrowDown');
  await expect(litRows(page)).toContainText('Item 5');
  const scrollBefore = await content.evaluate(el => el.scrollTop);
  await page.mouse.move(parked2.x + 2, parked2.y + 1);
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText('Item 4');
  expect(await content.evaluate(el => el.scrollTop)).toBe(scrollBefore);
  await page.keyboard.press('ArrowDown');
  await expect(litRows(page)).toContainText('Item 5');
  await page.mouse.move(10, 10);
  await expect(litRows(page)).toHaveCount(1);
  await expect(litRows(page)).toContainText('Item 5');
});

test('submenu: ArrowRight/Left keep the keyboard target over a parked cursor (RM-462)', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'desktop flyout; coarse replace/Back is covered by touch specs');
  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    if (mode === 'next') await setFloatingEngineMode(page, 'next');
    await page.getByTestId('submenu-trigger').click();
    await expect(menu(page)).toHaveCount(1);
    const root = menu(page).first();
    const plain = root.getByRole('menuitem', { name: 'Plain item', exact: true });
    const plainBox = (await plain.boundingBox())!;
    const parked = { x: Math.round(plainBox.x + plainBox.width / 2), y: Math.round(plainBox.y + plainBox.height / 2) };
    await page.mouse.move(parked.x, parked.y);
    await expect(root.locator('.ui-item-highlighted')).toContainText('Plain item');

    // Keyboard walks to More… and opens the submenu; the child lights its first
    // item. Closing with ArrowLeft returns the root highlight to More…
    await page.keyboard.press('ArrowDown');
    await expect(root.locator('.ui-item-highlighted')).toContainText('More…');
    await page.keyboard.press('ArrowRight');
    const sub = menu(page).last();
    await expect(sub).toBeVisible();
    await expect(sub.locator('.ui-item-highlighted')).toContainText('Nested A');
    await page.keyboard.press('ArrowLeft');
    await expect(menu(page)).toHaveCount(1);
    await expect(root.locator('.ui-item-highlighted')).toHaveCount(1);
    await expect(root.locator('.ui-item-highlighted')).toContainText('More…');

    // Parked cursor over Plain item: same-coordinate replay is ignored; 1–2px
    // real movement within that row takes the highlight back.
    await page.evaluate(({ x, y }) => {
      const el = document.elementFromPoint(x, y);
      el?.dispatchEvent(new PointerEvent('pointermove', {
        bubbles: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse',
      }));
    }, parked);
    await expect(root.locator('.ui-item-highlighted')).toHaveCount(1);
    await expect(root.locator('.ui-item-highlighted')).toContainText('More…');
    await page.mouse.move(parked.x + 1, parked.y + 1);
    await expect(root.locator('.ui-item-highlighted')).toHaveCount(1);
    await expect(root.locator('.ui-item-highlighted')).toContainText('Plain item');
    await expect(menu(page)).toHaveCount(1);
  }
});

test('long menu: hovering either edge with real movement never scrolls the list (RM-462)', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('long-trigger').click();
  const content = menu(page);
  await expect(content).toBeVisible();

  const holdAtEdge = async (edge: 'top' | 'bottom') => {
    const box = (await content.boundingBox())!;
    await content.evaluate(el => { el.scrollTop = 120; });
    const before = await content.evaluate(el => el.scrollTop);
    await page.evaluate(() => {
      const scroller = document.querySelector('[role="menu"]') as HTMLElement;
      const samples: number[] = [];
      (window as unknown as { __edgeSamples: number[]; __edgeRun: boolean }).__edgeSamples = samples;
      (window as unknown as { __edgeRun: boolean }).__edgeRun = true;
      const tick = () => {
        samples.push(scroller.scrollTop);
        if ((window as unknown as { __edgeRun: boolean }).__edgeRun) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    const y = edge === 'top' ? box.y + 3 : box.y + box.height - 3;
    await page.mouse.move(box.x + box.width / 2, y);
    for (let i = 0; i < 10; i++) {
      await page.mouse.move(box.x + box.width / 2 + (i % 2 ? 3 : -3), y + (i % 3) - 1);
    }
    await page.evaluate(() => new Promise<void>(resolve => {
      let frames = 0;
      const tick = () => { if (++frames >= 24) resolve(); else requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }));
    const samples = await page.evaluate(() => {
      (window as unknown as { __edgeRun: boolean }).__edgeRun = false;
      return (window as unknown as { __edgeSamples: number[] }).__edgeSamples;
    });
    expect(samples.length).toBeGreaterThan(0);
    expect(new Set(samples)).toEqual(new Set([before]));
    expect(await content.evaluate(el => el.scrollTop)).toBe(before);
  };

  await holdAtEdge('top');
  await holdAtEdge('bottom');

  if (test.info().project.name !== 'ipad') {
    // After wheel input settles, edge movement still must not move the list.
    const box = (await content.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.wheel(0, 220);
    const settled = await content.evaluate(el => new Promise<number>(resolve => {
      let last = el.scrollTop;
      let stable = 0;
      let frames = 0;
      const tick = () => {
        if (el.scrollTop === last) stable += 1;
        else { last = el.scrollTop; stable = 0; }
        if (stable >= 3 || ++frames > 120) resolve(last);
        else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }));
    await page.mouse.move(box.x + box.width / 2, settled > 0 ? box.y + 4 : box.y + box.height - 4);
    await page.mouse.move(box.x + box.width / 2 + 2, settled > 0 ? box.y + 5 : box.y + box.height - 5);
    await page.evaluate(() => new Promise<void>(resolve => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    }));
    expect(await content.evaluate(el => el.scrollTop)).toBe(settled);
  }
});

test('a fixed-width menu at the right viewport edge stays fully inside it', async ({ page }) => {
  /* The Schedule version-manager pattern: w-80 (320px) menu under a trigger
     at the right edge. The viewport clamp must use the CONTENT's width —
     clamping with the trigger's width leaves the menu cropped at the edge. */
  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    if (mode === 'next') await setFloatingEngineMode(page, 'next');
    await page.getByTestId('right-edge-trigger').click();
    const edgeMenu = page.locator('[role="menu"]', { hasText: 'Edge A' });
    await expect(edgeMenu).toBeVisible();
    const box = await edgeMenu.boundingBox();
    const vw = page.viewportSize()!.width;
    expect(box!.x + box!.width).toBeLessThanOrEqual(vw);
    expect(box!.x).toBeGreaterThanOrEqual(0);
  }
});

test('submenu still opens sideways and its items get their own highlight', async ({ page, isMobile }) => {
  /* Both engines must place the normal trigger/menu/submenu identically; the
     next engine portals into the floating layer and neutralizes Radix's popper
     wrapper (display: contents, no box/transform/position). */
  const rects: Record<'legacy' | 'next', unknown> = { legacy: null, next: null };
  const deepRects: Partial<Record<'legacy' | 'next', unknown>> = {};
  const neutralWrapper = async (menuEl: Locator) => menuEl.evaluate(el => {
    const cs = getComputedStyle(el.closest('[data-radix-popper-content-wrapper]')!);
    return { display: cs.display, position: cs.position, transform: cs.transform };
  });

  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    if (mode === 'next') await setFloatingEngineMode(page, 'next');
    const submenuTrigger = page.getByTestId('submenu-trigger');
    await submenuTrigger.click();
    await expect(menu(page)).toBeVisible();

    // hover the submenu trigger row, then Enter opens it
    const root = menu(page).first();
    const more = root.getByRole('menuitem', { name: 'More…' });
    await more.hover();
    await page.keyboard.press('Enter');
    const sub = page.locator('[role="menu"]').last();
    await expect(sub).toBeVisible();

    if (mode === 'next') {
      expect(await root.evaluate(el => el.closest('[data-floating-layer]') !== null)).toBe(true);
      expect(await sub.evaluate(el => el.closest('[data-floating-layer]') !== null)).toBe(true);
      expect(await root.evaluate(el => getComputedStyle(el).position)).toBe('absolute');
      expect(await sub.evaluate(el => getComputedStyle(el).position)).toBe('absolute');
      const wrappers = await page.locator('[role="menu"]').evaluateAll(els => els.map(el => {
        const cs = getComputedStyle(el.closest('[data-radix-popper-content-wrapper]')!);
        return { display: cs.display, position: cs.position, transform: cs.transform };
      }));
      expect(wrappers).toHaveLength(2);
      for (const wrapper of wrappers) {
        expect(wrapper.display).toBe('contents');
        expect(wrapper.position).toBe('static');
        expect(wrapper.transform).toBe('none');
      }
    } else {
      expect(await page.locator('[data-floating-layer]').count()).toBe(0);
      expect(await root.evaluate(el => getComputedStyle(el.closest('[data-radix-popper-content-wrapper]')!).display)).not.toBe('contents');
    }

    rects[mode] = {
      trigger: await submenuTrigger.boundingBox(),
      menu: await root.boundingBox(),
      submenuRow: await more.boundingBox(),
      submenu: await sub.boundingBox(),
    };

    await page.getByRole('menuitem', { name: 'Nested A' }).hover();
    await expect(litRows(page).last()).toContainText('Nested A');

    // Portaled submenus must inherit the PARENT's resolved theme attrs — not a
    // light/dark preset (which silently drops the project accent: an emerald
    // project's nested menu would go zinc/blue).
    const parent = await root.evaluate(el => ({
      attrs: ['data-theme', 'data-mode', 'data-accent'].map(a => el.getAttribute(a)),
      accent: getComputedStyle(el).getPropertyValue('--ui-accent-solid').trim(),
    }));
    const nested = await sub.evaluate(el => ({
      attrs: ['data-theme', 'data-mode', 'data-accent'].map(a => el.getAttribute(a)),
      accent: getComputedStyle(el).getPropertyValue('--ui-accent-solid').trim(),
    }));
    expect(nested.attrs).toEqual(parent.attrs);
    expect(nested.accent).toBe(parent.accent);
    expect(nested.accent).not.toBe('');

    // Escape closes the open menu + submenu in both engines.
    await page.keyboard.press('Escape');
    await expect(menu(page)).toHaveCount(0, { timeout: 5000 });

    if (!isMobile) {
      // Mouse hover alone opens the submenu; moving into the card keeps it
      // open and lights the hovered row. Deeper depths use the same engine.
      await submenuTrigger.click();
      await expect(menu(page)).toHaveCount(1);
      await root.getByRole('menuitem', { name: 'More…' }).hover();
      const hoverSub = page.locator('[role="menu"][data-submenu-content]').filter({ hasText: 'Nested A' });
      await expect(hoverSub).toBeVisible({ timeout: 5000 });
      await page.getByRole('menuitem', { name: 'Nested A' }).hover();
      await expect(hoverSub).toBeVisible();
      await expect(litRows(page).last()).toContainText('Nested A');

      const deeperRow = hoverSub.getByRole('menuitem', { name: 'Deeper…' });
      await deeperRow.hover();
      const deep = page.locator('[role="menu"][data-submenu-content]').filter({ hasText: 'Level 3 A' });
      await expect(deep).toBeVisible({ timeout: 5000 });
      await page.getByRole('menuitem', { name: 'Level 3 A' }).hover();
      await expect(litRows(page).last()).toContainText('Level 3 A');
      deepRects[mode] = {
        submenu: await hoverSub.boundingBox(),
        submenuRow: await deeperRow.boundingBox(),
        menu: await deep.boundingBox(),
      };
      if (mode === 'next') {
        expect(await deep.evaluate(el => el.closest('[data-floating-layer]') !== null)).toBe(true);
        expect(await neutralWrapper(deep)).toEqual({ display: 'contents', position: 'static', transform: 'none' });
      } else {
        expect((await neutralWrapper(deep)).display).not.toBe('contents');
      }
      await page.keyboard.press('Escape');
      await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
    }
  }
  expect(rects.next).toEqual(rects.legacy);
  if (!isMobile) expect(deepRects.next).toEqual(deepRects.legacy);
});

test('the currently selected item keeps a distinct selected tint', async ({ page }) => {
  await openCtrl(page);
  // nothing picked yet — no selected row
  await expect(page.locator('.ui-item-selected')).toHaveCount(0);

  // pick Travel, reopen — Travel now carries the selected tint
  await page.getByRole('menuitem', { name: 'Travel' }).click();
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await page.getByTestId('ctrl-menu-trigger').click();
  await expect(menu(page)).toBeVisible();
  await expect(page.getByRole('menuitem', { name: 'Travel' })).toHaveClass(/ui-item-selected/);
  await expect(page.locator('.ui-item-selected')).toHaveCount(1);
});

test('the item manager marks its active row like the dropdown selected row', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('itemmanager-trigger').click();
  await expect(menu(page)).toBeVisible();
  // the active row carries the selected styling (no tick — the tint is the marker)
  await expect(page.getByRole('menuitem', { name: /Alpha/ }).first()).toContainText('');
  const activeRow = page.locator('[data-active="1"]').first();
  await expect(activeRow).toHaveClass(/ui-row-active/);
  const activeText = activeRow.getByRole('menuitem').first().locator('span').first();
  await expect(activeText).toHaveCSS('color', 'rgb(255, 255, 255)');
  // Icon-only row actions expose accessible names (RM-433).
  await expect(page.getByRole('menuitem', { name: 'Rename Beta' })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: 'Duplicate Beta' })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: 'Delete Beta' })).toBeVisible();
});

test('arrows keep the highlighted row scrolled into view', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('long-trigger').click();
  await expect(menu(page)).toBeVisible();
  const content = page.locator('[role="menu"]');

  for (let i = 0; i < 26; i++) await page.keyboard.press('ArrowDown');
  await expect(litRows(page)).toContainText('Item 26');
  const lit = await litRows(page).first().boundingBox();
  const box = await content.boundingBox();
  expect(lit!.y).toBeGreaterThanOrEqual(box!.y);
  expect(lit!.y + lit!.height).toBeLessThanOrEqual(box!.y + box!.height + 1);
});

test('exactly ONE lit row after pointer + keyboard (no double highlight)', async ({ page }) => {
  await openCtrl(page);
  await page.getByRole('menuitem', { name: 'Day Off' }).hover();
  await page.keyboard.press('ArrowDown'); // keyboard wins
  await expect(litRows(page)).toHaveCount(1);
  // no OTHER row may show a highlight-like background (the old focus-visible fill)
  await expect.poll(() => page.evaluate(() =>
    [...document.querySelectorAll('[role="menuitem"]')].filter(i => getComputedStyle(i).backgroundColor !== 'rgba(0, 0, 0, 0)').length,
  )).toBe(1);
});

test('a long menu inside a modal stays above it and wheel-scrolls', async ({ page }) => {
  test.skip(test.info().project.name === 'ipad', 'mouse.wheel is not supported in mobile WebKit');
  await page.goto('/');
  await page.getByTestId('menu-modal-open').click();
  const modal = page.getByRole('dialog');
  await expect(modal).toBeVisible();

  await page.getByTestId('inmodal-long-trigger').click();
  await expect(menu(page)).toBeVisible();
  // above the modal (z) and scrollable
  const box = await menu(page).boundingBox();
  await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await page.mouse.wheel(0, 400);
  await expect.poll(async () => menu(page).evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  // Escape closes only the menu
  await page.keyboard.press('Escape');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(modal).toBeVisible();
});

test('the open menu owns the keyboard even when focus is elsewhere (mini-modal lock)', async ({ page }) => {
  await openCtrl(page);
  // deliberately drop the focus to the page body — the menu must still get
  // the arrows/typeahead/Enter and the background must not
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await expect.poll(() => page.evaluate(() => document.activeElement.tagName)).toBe('BODY');

  await page.keyboard.press('ArrowDown');
  await expect(litRows(page)).toContainText('Hold');
  await page.keyboard.type('t');
  await expect(litRows(page)).toContainText('Travel');
  await page.keyboard.press('Enter');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByTestId('ctrl-menu-trigger')).toContainText('Travel');
});

test('the open menu follows the trigger when the page scrolls', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('ctrl-menu-trigger').click();
  await expect(menu(page)).toBeVisible();

  const menuBefore = await menu(page).boundingBox();
  await page.evaluate(() => window.scrollTo(0, 150));
  // wait for the scroll + the follow rAF re-measure to settle
  await page.waitForFunction(() => window.scrollY === 150);
  await page.waitForFunction(() => {
    const m = document.querySelector('[role="menu"]');
    const t = document.querySelector('[data-testid="ctrl-menu-trigger"]');
    if (!m || !t) return false;
    const mb = m.getBoundingClientRect(), tb = t.getBoundingClientRect();
    /* The engine may flip the panel above the trigger when the viewport below
       is tight (the lab section above changes the available space). Either
       side is correct — the panel must stay anchored to the trigger. */
    const below = Math.abs(mb.y - (tb.bottom + 4)) < 1.5;
    const above = Math.abs(mb.bottom - (tb.top - 4)) < 1.5;
    return below || above;
  }, { timeout: 5000 });
  const menuAfter = await menu(page).boundingBox();

  /* The panel may flip above/below as the available space changes; the
     waitForFunction above already proves it is anchored to the trigger on one
     side. Only the horizontal anchor is stable in both cases. */
  expect(Math.abs(menuAfter!.x - menuBefore!.x)).toBeLessThan(6);
  // still interactive — bring the trigger back into view so the (possibly
  // flipped) fixed panel is on-screen before hovering
  await page.getByTestId('ctrl-menu-trigger').scrollIntoViewIfNeeded();
  await expect(menu(page)).toBeVisible();
  await page.getByRole('menuitem', { name: 'Travel' }).hover();
  await expect(litRows(page)).toContainText('Travel');
});

test('searchable menu: arrows keep the highlighted row in view in the items scroller', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('searchable-trigger').click();
  await expect(menu(page)).toBeVisible();
  const scroller = page.locator('[data-menu-items]');
  await expect.poll(() => scroller.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  expect(await scroller.evaluate(el => el.scrollTop)).toBe(0);

  // The reveal used to target the CONTENT (overflow-hidden in internal-search
  // mode), so the highlight walked below the fold and the list never moved.
  for (let i = 0; i < 15; i++) await page.keyboard.press('ArrowDown');
  await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  const lit = await litRows(page).first().boundingBox();
  const box = await scroller.boundingBox();
  expect(lit!.y).toBeGreaterThanOrEqual(box!.y);
  expect(lit!.y + lit!.height).toBeLessThanOrEqual(box!.y + box!.height + 1);
  // …with the row's scroll-margin breathing room under it.
  expect(box!.y + box!.height - (lit!.y + lit!.height)).toBeGreaterThanOrEqual(10);
});

test('item manager: arrows keep the focused row in view in its list', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('itemmanager-trigger').click();
  await expect(menu(page)).toBeVisible();
  const list = page.locator('[data-im-list]');
  await expect.poll(() => list.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  expect(await list.evaluate(el => el.scrollTop)).toBe(0); // opens on the active (first) row

  // The manager moves real DOM focus with preventScroll — nothing scrolls the
  // row into view for free, so the list stayed parked at the top.
  for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowDown');
  await expect.poll(() => list.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  const row = page.locator('[data-im-row]:focus-within');
  await expect(row).toHaveCount(1);
  const r = await row.boundingBox();
  const box = await list.boundingBox();
  expect(r!.y).toBeGreaterThanOrEqual(box!.y);
  expect(r!.y + r!.height).toBeLessThanOrEqual(box!.y + box!.height + 1);
});

/* ItemManager inline rename under keyboard/zoom geometry: the focused input
   must stay inside the scrolling item list above the measured visible
   viewport (never behind the keyboard, never scrolling the page), the panel
   must re-clamp/re-flip through the floating engine when the visual viewport
   changes, and commit/cancel must restore focus to the edited row. */
test('item manager rename stays visible above synthetic keyboard and zoom (both engines)', async ({ page }) => {
  const isIpad = test.info().project.name === 'ipad';
  const vp = page.viewportSize() ?? { width: 1000, height: 900 };
  const full: SyntheticViewport = { width: vp.width, height: vp.height, offsetTop: 0, offsetLeft: 0, scale: 1 };
  const keyboard: SyntheticViewport = isIpad
    ? { width: vp.width, height: 620, offsetTop: 0, offsetLeft: 0, scale: 1 }
    : { width: 1000, height: 400, offsetTop: 150, offsetLeft: 0, scale: 1 };
  const zoomed: SyntheticViewport = isIpad
    ? { width: Math.round(vp.width / 1.25), height: Math.round(vp.height / 1.25), offsetTop: 80, offsetLeft: 40, scale: 1.25 }
    : { width: 800, height: 720, offsetTop: 120, offsetLeft: 20, scale: 1.25 };

  const expectPanelFits = async (
    menu: Locator,
    state: SyntheticViewport,
  ) => {
    await expect.poll(async () => {
      const box = await menu.boundingBox();
      if (!box) return false;
      const left = state.offsetLeft ?? 0;
      const top = state.offsetTop ?? 0;
      return box.x >= left - 1
        && box.y >= top - 1
        && box.x + box.width <= left + state.width + 1
        && box.y + box.height <= top + state.height + 1;
    }).toBe(true);
  };

  const expectInputVisibleInList = async (menu: Locator, state: SyntheticViewport) => {
    const visibleBottom = (state.offsetTop ?? 0) + state.height;
    await expect.poll(async () => {
      const ib = await menu.locator('input').boundingBox();
      const lb = await menu.locator('[data-im-list]').boundingBox();
      if (!ib || !lb) return false;
      return ib.y >= lb.y - 1
        && ib.y + ib.height <= Math.min(lb.y + lb.height, visibleBottom) + 1;
    }).toBe(true);
  };

  const openManager = async () => {
    const trigger = page.getByTestId('itemmanager-trigger');
    await trigger.scrollIntoViewIfNeeded();
    await trigger.evaluate(el => {
      const r = el.getBoundingClientRect();
      window.scrollBy(0, r.top - 430);
    });
    await trigger.click();
    const menu = page.locator('[role="menu"]:visible');
    await expect(menu).toBeVisible();
    return { trigger, menu };
  };

  for (const mode of ['legacy', 'next'] as const) {
    await page.goto('/');
    await setFloatingEngineMode(page, mode);
    await installVisualViewportMock(page);
    await setVisualViewport(page, full);

    /* Normal desktop/coarse flow: focus, commit, cancel, focus restore. */
    {
      const { menu } = await openManager();
      const scrollY = await page.evaluate(() => window.scrollY);
      await menu.getByRole('menuitem', { name: 'Rename Beta', exact: true }).click();
      const input = menu.locator('input');
      await expect(input).toBeFocused();
      await input.fill('Beta renamed');
      await page.keyboard.press('Enter');
      await expect(input).toHaveCount(0);
      const editedRow = menu.locator('[data-im-row]').filter({ hasText: 'Beta renamed' });
      await expect(editedRow).toHaveCount(1);
      await expect(editedRow.locator('[role="menuitem"]').first()).toBeFocused();
      await expect(menu).toBeVisible();

      await menu.getByRole('menuitem', { name: 'Rename Beta renamed', exact: true }).click();
      await expect(menu.locator('input')).toBeFocused();
      await menu.locator('input').fill('Discarded');
      await page.keyboard.press('Escape');
      await expect(menu.locator('input')).toHaveCount(0);
      await expect(menu.locator('[data-im-row]').filter({ hasText: 'Beta renamed' })).toHaveCount(1);
      await expect(menu.locator('[data-im-row]').filter({ hasText: 'Beta renamed' }).locator('[role="menuitem"]').first()).toBeFocused();
      await expect(menu).toBeVisible();
      expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
      await page.keyboard.press('Escape');
      await expect(menu).toHaveCount(0, { timeout: 5000 });
    }

    /* Keyboard opens while renaming a row near the end of the list. */
    {
      await setVisualViewport(page, full);
      const { menu } = await openManager();
      const scrollY = await page.evaluate(() => window.scrollY);
      const rename = menu.getByRole('menuitem', { name: 'Rename Item 29', exact: true });
      await rename.evaluate(el => el.scrollIntoView({ block: 'nearest' }));
      await rename.click();
      const input = menu.locator('input');
      await expect(input).toBeFocused();
      await burstVisualViewport(page, full, keyboard);
      await expectPanelFits(menu, keyboard);
      await expectInputVisibleInList(menu, keyboard);
      expect(await menu.locator('[data-im-list]').evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
      expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
      await input.fill('Item 29 edited');
      await page.keyboard.press('Enter');
      await expect(input).toHaveCount(0);
      const editedRow = menu.locator('[data-im-row]').filter({ hasText: 'Item 29 edited' });
      await expect(editedRow).toHaveCount(1);
      await expect(editedRow.locator('[role="menuitem"]').first()).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(menu).toHaveCount(0, { timeout: 5000 });
    }

    /* Zoomed-in viewport: open, rename, then zoom back out to 100%. */
    {
      await setVisualViewport(page, zoomed);
      const { menu } = await openManager();
      const scrollY = await page.evaluate(() => window.scrollY);
      await expectPanelFits(menu, zoomed);
      const rename = menu.getByRole('menuitem', { name: 'Rename Item 25', exact: true });
      await rename.evaluate(el => el.scrollIntoView({ block: 'nearest' }));
      await rename.click();
      const input = menu.locator('input');
      await expect(input).toBeFocused();
      await expectInputVisibleInList(menu, zoomed);
      await burstVisualViewport(page, zoomed, full);
      await expectPanelFits(menu, full);
      await expectInputVisibleInList(menu, full);
      expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
      await page.keyboard.press('Escape');
      await expect(input).toHaveCount(0);
      await page.keyboard.press('Escape');
      await expect(menu).toHaveCount(0, { timeout: 5000 });
    }

    /* Next engine keeps tracking when the page zooms in while open (legacy
       intentionally pauses automatic repositioning at visualViewport.scale>1). */
    if (mode === 'next') {
      await setVisualViewport(page, full);
      const { menu } = await openManager();
      const scrollY = await page.evaluate(() => window.scrollY);
      const rename = menu.getByRole('menuitem', { name: 'Rename Item 25', exact: true });
      await rename.evaluate(el => el.scrollIntoView({ block: 'nearest' }));
      await rename.click();
      const input = menu.locator('input');
      await expect(input).toBeFocused();
      await burstVisualViewport(page, full, zoomed);
      await expectPanelFits(menu, zoomed);
      await expectInputVisibleInList(menu, zoomed);
      expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
      await page.keyboard.press('Escape');
      await expect(input).toHaveCount(0);
      await page.keyboard.press('Escape');
      await expect(menu).toHaveCount(0, { timeout: 5000 });
    }
  }
});
