import { test, expect, Page, Locator } from '@playwright/test';

/* `searchable` DropdownMenu: a search input auto-focuses at the top of the
   panel (pinned ABOVE a dedicated items scroller — the list can never scroll
   over or behind it); typing filters the registered items by label
   (non-matches hide), arrows move the single highlight over the VISIBLE rows,
   Enter/click selects, Escape closes. */

const menu = (page: Page) => page.locator('[role="menu"]');
/* The lit ROW — scoped to menuitems: the search box itself carries
   `ui-item ui-item-highlighted` (item-row styling), so an unscoped
   `.ui-item-highlighted` matches 2. */
const litRows = (page: Page) => page.locator('[role="menuitem"].ui-item-highlighted');
const searchInput = (page: Page) => menu(page).getByPlaceholder('Search timezones…');
const visibleItems = (page: Page) => menu(page).locator('[role="menuitem"]:visible');
const itemsScroller = (page: Page) => menu(page).locator('[data-menu-items]');

const COUNT = 18;
const TIMEZONES = [
  'Africa/Johannesburg', 'Africa/Lagos', 'America/Argentina/Buenos_Aires', 'America/Chicago',
  'America/Los_Angeles', 'America/New_York', 'America/Sao_Paulo', 'America/Toronto',
  'America/Vancouver', 'Asia/Dubai', 'Asia/Singapore', 'Asia/Tokyo', 'Australia/Melbourne',
  'Australia/Sydney', 'Europe/Berlin', 'Europe/London', 'Europe/Paris', 'Pacific/Auckland',
];

async function openSearchable(page: Page) {
  await page.goto('/');
  await page.getByTestId('searchable-trigger').click();
  await expect(menu(page)).toBeVisible();
  return page.getByTestId('searchable-trigger');
}

test('opens with the search input focused and every item visible', async ({ page }) => {
  await openSearchable(page);
  await expect(searchInput(page)).toBeFocused();
  await expect(visibleItems(page)).toHaveCount(COUNT);
  // a row is lit by default so Enter/arrows have a target
  await expect(litRows(page)).toHaveCount(1);
  // Search-box icon: magnifier by default — implementations can hide or swap it.
  await expect(menu(page).locator('[data-menu-search-icon] svg.lucide-search')).toHaveCount(1);
  await searchInput(page).press('Escape');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await page.getByTestId('searchable-no-icon-trigger').click();
  await expect(menu(page)).toBeVisible();
  await expect(menu(page).locator('[data-menu-search-icon]')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await page.getByTestId('searchable-pin-trigger').click();
  await expect(menu(page)).toBeVisible();
  await expect(menu(page).locator('[data-menu-search-icon] svg.lucide-map-pin')).toHaveCount(1);
});

test('typing filters to matching rows and hides the rest', async ({ page }) => {
  await openSearchable(page);
  // substring match against the LABEL: "york" (the label is America/New_York —
  // a space can't match the underscore)
  await searchInput(page).fill('york');
  await expect(visibleItems(page)).toHaveCount(1);
  await expect(visibleItems(page)).toContainText('America/New_York');
});

test('typing in the input does not trigger the letter-jump typeahead', async ({ page }) => {
  await openSearchable(page);
  await searchInput(page).fill('as');
  await expect(searchInput(page)).toHaveValue('as');
  await expect(visibleItems(page)).toHaveCount(3); // Asia/Dubai, Asia/Singapore, Asia/Tokyo
  // the first match is lit (the highlight clamps into the filtered set)
  await expect(litRows(page)).toContainText('Asia/Dubai');
});

test('arrows move the highlight across the filtered set only', async ({ page }) => {
  await openSearchable(page);
  await searchInput(page).fill('america');
  await expect(visibleItems(page)).toHaveCount(7); // every America/… timezone
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(litRows(page)).toContainText('America/Los_Angeles');
  await expect(litRows(page)).toHaveCount(1);
});

test('Enter in the search input activates the highlighted row and selects it', async ({ page }) => {
  await openSearchable(page);
  await searchInput(page).fill('paris');
  await expect(litRows(page)).toContainText('Europe/Paris');
  await searchInput(page).press('Enter');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByTestId('searchable-trigger')).toContainText('Europe/Paris');
});

test('the search box is pinned above the items scroller — nothing scrolls over it', async ({ page }) => {
  await openSearchable(page);
  const box = searchInput(page);
  const before = await box.boundingBox();
  await expect(itemsScroller(page)).toBeVisible();
  await itemsScroller(page).evaluate(el => { el.scrollTop = 200; });
  const after = await box.boundingBox();
  expect(Math.abs(before!.y - after!.y)).toBeLessThan(1);
  // the element just above the box is the box itself, never a menu row
  const probe = await page.evaluate(() => {
    const input = document.querySelector('[role="menu"] input');
    if (!input) return null;
    const r = input.getBoundingClientRect();
    const el = document.elementFromPoint(r.left + 5, r.top - 3);
    return el ? !!el.closest('[role="menuitem"]') : 'no-element';
  });
  expect(probe).toBe(false);
});

test('Escape closes the dropdown', async ({ page }) => {
  await openSearchable(page);
  await searchInput(page).fill('london');
  await expect(visibleItems(page)).toHaveCount(1);
  await searchInput(page).press('Escape');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
});

test('a long filtered list scrolls inside the items scroller with the wheel', async ({ page }) => {
  test.skip(test.info().project.name === 'ipad', 'mouse.wheel is not supported in mobile WebKit');
  await openSearchable(page);
  const scroller = itemsScroller(page);
  await expect(scroller).toBeVisible();
  await scroller.evaluate(el => el.scrollTop);
  const before = await scroller.evaluate(el => el.scrollTop);
  const r = await scroller.boundingBox();
  await page.mouse.move(r!.x + r!.width / 2, r!.y + r!.height / 2);
  await page.mouse.wheel(0, 400);
  await expect.poll(async () => scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(before);
  // the search box stays put while the list scrolls
  expect(Math.abs(r!.y)).toBeGreaterThan(0);
});

test('scrolling panes: hovering either edge with real movement never auto-scrolls (RM-462)', async ({ page }) => {
  await page.goto('/');

  const holdEdge = async (scroller: ReturnType<Page['locator']>, edge: 'top' | 'bottom') => {
    const box = (await scroller.boundingBox())!;
    const before = await scroller.evaluate(el => el.scrollTop);
    await scroller.evaluate((el) => {
      const w = window as unknown as { __edgeSamples: number[]; __edgeRun: boolean };
      w.__edgeSamples = [];
      w.__edgeRun = true;
      const tick = () => {
        w.__edgeSamples.push(el.scrollTop);
        if (w.__edgeRun) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    const y = edge === 'top' ? box.y + 3 : box.y + box.height - 3;
    await page.mouse.move(box.x + box.width / 2, y);
    for (let i = 0; i < 8; i++) {
      await page.mouse.move(box.x + box.width / 2 + (i % 2 ? 2 : -2), y + (i % 2));
    }
    await page.evaluate(() => new Promise<void>(resolve => {
      let frames = 0;
      const tick = () => { if (++frames >= 20) resolve(); else requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }));
    const samples = await scroller.evaluate((el) => {
      const w = window as unknown as { __edgeSamples: number[]; __edgeRun: boolean };
      w.__edgeRun = false;
      return w.__edgeSamples;
    });
    expect(samples.length).toBeGreaterThan(0);
    expect(new Set(samples)).toEqual(new Set([before]));
    expect(await scroller.evaluate(el => el.scrollTop)).toBe(before);
  };

  // SearchMenu inner scroller (flat value picker opens centered on the value).
  const flat = page.getByTestId('search-menu-flat-picker');
  await flat.getByRole('button', { name: /Region/ }).click();
  const panel = page.locator('[data-search-panel]');
  await expect(panel).toBeVisible();
  const panelScroller = panel.locator('[data-search-scroller]');
  expect(await panelScroller.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  await holdEdge(panelScroller, 'top');
  await holdEdge(panelScroller, 'bottom');
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  // Searchable DropdownMenu inner items scroller.
  await page.getByTestId('searchable-trigger').click();
  const menuPanel = page.locator('[role="menu"]');
  await expect(menuPanel).toBeVisible();
  const items = menuPanel.locator('[data-menu-items]');
  await items.evaluate(el => { el.scrollTop = 100; });
  await holdEdge(items, 'top');
  await holdEdge(items, 'bottom');
  await page.keyboard.press('Escape');
  await expect(menuPanel).toHaveCount(0);

  // PickerField (SearchMenu host): long single opens scrolled to its value.
  const longTz = page.getByTestId('picker-long-single');
  await longTz.locator('input').click();
  await expect(panel).toBeVisible();
  expect(await panelScroller.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  await holdEdge(panelScroller, 'top');
  await holdEdge(panelScroller, 'bottom');
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
});

test('clicking a row still selects it', async ({ page }) => {
  await openSearchable(page);
  await searchInput(page).fill('tokyo');
  await visibleItems(page).click();
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(page.getByTestId('searchable-trigger')).toContainText('Asia/Tokyo');
});

test('the query resets on reopen', async ({ page }) => {
  await openSearchable(page);
  await searchInput(page).fill('tokyo');
  await searchInput(page).press('Escape');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await page.getByTestId('searchable-trigger').click();
  await expect(searchInput(page)).toHaveValue('');
  await expect(visibleItems(page)).toHaveCount(COUNT);
});

test('the search box uses the canonical menu.input token (no row padding/font compounding)', async ({ page }) => {
  await openSearchable(page);
  const m = await menu(page).locator('[data-menu-search]').evaluate(el => {
    const cs = getComputedStyle(el);
    const root = getComputedStyle(document.documentElement);
    const px = (name: string) => parseFloat(root.getPropertyValue(name));
    return {
      pt: parseFloat(cs.paddingTop), pr: parseFloat(cs.paddingRight),
      pb: parseFloat(cs.paddingBottom), pl: parseFloat(cs.paddingLeft),
      fs: parseFloat(cs.fontSize), lh: parseFloat(cs.lineHeight),
      exp: {
        py: px('--ui-menu-input-py'), px: px('--ui-menu-input-px'),
        fs: px('--ui-menu-input-fs'), lh: px('--ui-menu-input-line-height'),
      },
    };
  });
  expect(m.pt).toBe(m.exp.py);
  expect(m.pb).toBe(m.exp.py);
  expect(m.pl).toBe(m.exp.px);
  expect(m.pr).toBe(m.exp.px);
  expect(m.fs).toBe(m.exp.fs);
  expect(m.lh).toBe(m.exp.lh);
});

test('grouped menu: category headers render once and searching matches the category', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('grouped-searchable-trigger').click();
  const groups = page.locator('[data-menu-group]');
  const input = menu(page).getByPlaceholder('Search locations or categories…');

  // Each category gets ONE header above its first visible row.
  await expect(visibleItems(page)).toHaveCount(8);
  await expect(groups).toHaveText(['Set', 'Unit base', 'Hospital', 'Police']);

  // A group match keeps every row in that category — the row labels never
  // say "set", so this can only come from the group filter.
  await input.fill('set');
  await expect(visibleItems(page)).toHaveCount(3);
  await expect(groups).toHaveText(['Set']);
  await expect(visibleItems(page).first()).toContainText('Riverside House');

  // A category with a single row still shows its header; filtered-out groups
  // drop their header with their rows (no orphans).
  await input.fill('hospital');
  await expect(visibleItems(page)).toHaveCount(1);
  await expect(groups).toHaveText(['Hospital']);
  await input.fill('base');
  await expect(visibleItems(page)).toHaveCount(2);
  await expect(groups).toHaveText(['Unit base']);

  // Grouping is not a search feature: a plain menu renders the same headers
  // with no search box.
  await input.press('Escape');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await page.getByTestId('grouped-trigger').click();
  await expect(menu(page)).toBeVisible();
  await expect(visibleItems(page)).toHaveCount(8);
  await expect(groups).toHaveText(['Set', 'Unit base', 'Hospital', 'Police']);
  await expect(menu(page).locator('[data-menu-search]')).toHaveCount(0);
});

test('trigger-as-search: the trigger field keeps focus and filters while typing', async ({ page }) => {
  await page.goto('/');
  const input = page.getByTestId('searchable-trigger-input');
  await input.click();
  await expect(menu(page)).toBeVisible();
  // Radix focuses the menu content on open — the external trigger field must
  // get the keyboard back, or the user cannot type.
  await expect(input).toBeFocused();
  await input.pressSequentially('tokyo');
  await expect(input).toHaveValue('tokyo');
  await expect(input).toBeFocused();
  await expect(visibleItems(page)).toHaveCount(1);
  await expect(visibleItems(page)).toContainText('Asia/Tokyo');
  // The open morph must actually paint the panel (opacity 0 = invisible but
  // still "visible" to Playwright's geometry check).
  await expect.poll(() => menu(page).evaluate(el => getComputedStyle(el).opacity)).toBe('1');
  // Space is a search character, not the trigger's open/close key.
  await input.press('Space');
  await expect(input).toHaveValue('tokyo ');
  await expect(input).toBeFocused();
  await expect(menu(page)).toBeVisible();
  await input.press('Backspace');
  await expect(input).toHaveValue('tokyo');
  await expect(visibleItems(page)).toHaveCount(1);
  // A query with no matches must SAY so — a blank panel reads as broken.
  await input.press('ControlOrMeta+a');
  await input.pressSequentially('zzz');
  await expect(visibleItems(page)).toHaveCount(0);
  await expect(menu(page).locator('[data-menu-search-empty]')).toContainText('No matches for “zzz”');
  await input.press('ControlOrMeta+a');
  await input.press('Backspace');
  await expect(visibleItems(page)).toHaveCount(COUNT);
  await expect(menu(page).locator('[data-menu-search-empty]')).toHaveCount(0);
});

test('trigger-as-search: reopening a committed value stays open and typing replaces it', async ({ page }) => {
  await page.goto('/');
  const input = page.getByTestId('searchable-trigger-input');
  await input.click();
  await expect(menu(page)).toBeVisible();
  await input.pressSequentially('tok');
  await expect(visibleItems(page)).toHaveCount(1);
  await input.press('Enter');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(input).toHaveValue('Asia/Tokyo');
  await expect(input).toBeFocused();

  // Reopening: the committed text is NOT a query, so the whole list shows…
  // (and the field keeps the keyboard — the panel never takes it, and the
  // close-restore must not look like the USER focusing the field and reopen).
  await input.click();
  await expect(menu(page)).toBeVisible();
  await expect(visibleItems(page)).toHaveCount(COUNT);
  await expect(input).toBeFocused();
  // …and opening selected the text, so typing starts a NEW search instead of
  // appending to "Asia/Tokyo" (which matches nothing).
  await input.pressSequentially('berlin');
  await expect(input).toHaveValue('berlin');
  await expect(visibleItems(page)).toHaveCount(1);
  await expect(visibleItems(page)).toContainText('Europe/Berlin');

  // Leaving the field ends the session.
  await input.press('Tab');
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
});

test('trigger-as-search: non-keyboard text changes filter and a row click never reopens', async ({ page }) => {
  await page.goto('/');
  const input = page.getByTestId('searchable-trigger-input');
  await input.click();
  await expect(menu(page)).toBeVisible();
  // Paste / IME / dictation / autofill all change the value through an
  // `input` event with NO printable keydown. The old keystroke flag left
  // every one of them showing the unfiltered list (and Enter then committed
  // the first row, not the searched one).
  await page.keyboard.insertText('berlin');
  await expect(input).toHaveValue('berlin');
  await expect(visibleItems(page)).toHaveCount(1);
  await expect(visibleItems(page)).toContainText('Europe/Berlin');

  // Mouse selection commits, the list stays CLOSED (the focus restore used to
  // re-fire the consumer's open-on-focus), and the keyboard returns to the field.
  await visibleItems(page).first().click();
  await expect(menu(page)).toHaveCount(0, { timeout: 5000 });
  await expect(input).toHaveValue('Europe/Berlin');
  await expect(input).toBeFocused();
});

test('trigger-as-search: focus that lands in the menu returns to the field', async ({ page }) => {
  await page.goto('/');
  const input = page.getByTestId('searchable-trigger-input');
  await input.click();
  await expect(menu(page)).toBeVisible();
  await expect(input).toBeFocused();
  // Simulate the focus steal that used to kill typing (Radix's open autofocus,
  // a click on the panel, …).
  await menu(page).evaluate(el => el.focus());
  await expect(input).toBeFocused();
});

const searchPanel = (page: Page) => page.locator('[role="listbox"]');

test('SearchMenu inline: click opens, category rows jump, empty action adds', async ({ page }) => {
  await page.goto('/');
  const inline = page.getByTestId('search-menu-inline');
  const input = inline.locator('[data-search-input]');
  const status = page.getByTestId('deep-search-status');

  // Field icon: magnifier by default — optional (`null`) and custom-settable.
  await expect(inline.locator('[data-search-field-icon] svg.lucide-search')).toHaveCount(1);
  await expect(page.getByTestId('search-menu-inline-no-icon').locator('[data-search-field-icon]')).toHaveCount(0);
  await expect(page.getByTestId('search-menu-inline-pin-icon').locator('[data-search-field-icon] svg.lucide-map-pin')).toHaveCount(1);

  // Click the textbox → the search panel opens (browse state with categories).
  await input.click();
  await expect(searchPanel(page)).toBeVisible();
  /* Combobox contract: ids are per-instance (two SearchMenus can be mounted),
     the field controls THIS listbox and the lit row is the active option. */
  const panelId = await searchPanel(page).getAttribute('id');
  await expect(input).toHaveAttribute('aria-controls', panelId!);
  const litId = await searchPanel(page).locator('[data-search-group].ui-item-highlighted, [data-search-item].ui-item-highlighted').first().getAttribute('id');
  await expect(input).toHaveAttribute('aria-activedescendant', litId!);
  await expect(page.locator('[data-search-group="cast"]')).toBeVisible();

  // Browse tree: the Cast chevron expands its records in place.
  await page.getByRole('button', { name: 'Expand Cast' }).click();
  await expect(page.locator('[data-search-item="anna"]')).toBeVisible();
  await expect(page.locator('[data-search-item="bob"]')).toBeVisible();
  await page.getByRole('button', { name: 'Collapse Cast' }).click();
  await expect(page.locator('[data-search-item="anna"]')).toBeHidden();

  // Keyboard tree: Right expands, Right again collapses, Left collapses too.
  await input.focus();
  await input.press('ArrowRight');
  await expect(page.locator('[data-search-item="anna"]')).toBeVisible();
  await input.press('ArrowRight');
  await expect(page.locator('[data-search-item="anna"]')).toBeHidden();
  await input.press('ArrowRight');
  await expect(page.locator('[data-search-item="anna"]')).toBeVisible();
  await input.press('ArrowLeft');
  await expect(page.locator('[data-search-item="anna"]')).toBeHidden();

  await input.pressSequentially('roy');
  await expect(input).toBeFocused();
  await expect(page.locator('[data-search-item="anna"]')).toContainText('Artiste: Roy Smith');
  await page.locator('[data-search-item="anna"]').click();
  await expect(status).toHaveText('active: cast · pick: anna');
  await expect(searchPanel(page)).toHaveCount(0);

  // No matches → custom empty state + "Add …" action.
  await input.click();
  await input.pressSequentially('zzz');
  await expect(page.locator('[data-search-empty]')).toBeVisible();
  await expect(page.locator('[data-search-action]')).toHaveCount(2);
  const action = page.locator('[data-search-action]').filter({ hasText: 'Add “zzz”' });
  await expect(action).toBeVisible();
  await action.click();
  await expect(status).toContainText('pick: new-');
  await expect(searchPanel(page)).toHaveCount(0);

  // Accordion mode: opening Sets closes Cast; collapsing Sets leaves all shut.
  await page.getByText('One open', { exact: true }).click();
  await input.click();
  await page.getByRole('button', { name: 'Expand Cast' }).click();
  await expect(page.locator('[data-search-item="anna"]')).toBeVisible();
  await page.getByRole('button', { name: 'Expand Sets' }).click();
  await expect(page.locator('[data-search-item="stage2"]')).toBeVisible();
  await expect(page.locator('[data-search-item="anna"]')).toBeHidden();
  await page.getByRole('button', { name: 'Collapse Sets' }).click();
  await expect(page.locator('[data-search-item="stage2"]')).toBeHidden();
});

test('SearchMenu expandable: button morphs into the field and back', async ({ page }) => {
  await page.goto('/');
  const wrap = page.getByTestId('search-menu-expandable');
  const trigger = wrap.getByRole('button', { name: /Search/ });
  await trigger.click();
  const input = wrap.locator('[data-search-input]');
  await expect(input).toBeVisible();
  await expect(input).toBeFocused();
  await expect(wrap.locator('[data-search-field-icon] svg.lucide-search')).toHaveCount(1);
  await input.pressSequentially('555');
  await expect(page.locator('[data-search-item="mat"]')).toContainText('555-0199');
  await expect(input).toBeFocused();
  await input.press('Escape');
  // The field stays mounted for the cross-fade, but the button is back and
  // the keyboard leaves the (now hidden) field.
  await expect(wrap.locator('[data-search-trigger]')).toBeVisible();
  await expect(input).not.toBeFocused();
  await expect(wrap.locator('[data-search-trigger]')).toBeFocused();
  await expect(searchPanel(page)).toHaveCount(0);

  // `browseExpanded`: plain category headers, every record visible (no
  // accordion); typing filters and clearing restores the all-open list.
  const browse = page.getByTestId('search-menu-browse-expanded');
  await browse.getByRole('button', { name: /Browse all/ }).click();
  await expect(searchPanel(page)).toBeVisible();
  await expect(page.locator('[data-search-group="cast"]')).toBeVisible();
  await expect(page.locator('[data-search-item="anna"]')).toBeVisible();
  await expect(page.locator('[data-search-item="bob"]')).toBeVisible();
  await expect(page.getByRole('button', { name: /Expand Cast|Collapse Cast/ })).toHaveCount(0);
  const browseInput = browse.locator('[data-search-input]');
  await browseInput.fill('roy');
  await expect(page.locator('[data-search-item="anna"]')).toBeVisible();
  await expect(page.locator('[data-search-item="bob"]')).toHaveCount(0);
  await browseInput.fill('');
  await expect(page.locator('[data-search-item="bob"]')).toBeVisible();

  // `browseAll` + `selectedId`: a flat value picker for ONE kind of record —
  // no category rows, every record on open, the current value checked, and a
  // pick closes the panel.
  const flat = page.getByTestId('search-menu-flat-picker');
  await flat.getByRole('button', { name: /Region/ }).click();
  await expect(searchPanel(page)).toBeVisible();
  await expect(page.locator('[data-search-group]')).toHaveCount(0);
  await expect(page.locator('[data-search-panel] [data-search-item]')).toHaveCount(60);
  const current = page.locator('[data-search-panel] [data-search-item="tz-40"]');
  await expect(current).toHaveAttribute('aria-selected', 'true');
  await expect(current.locator('svg.lucide-check')).toHaveCount(1);
  await page.locator('[data-search-panel] [data-search-item="tz-42"]').click();
  await expect(searchPanel(page)).toHaveCount(0);
  await expect(page.getByTestId('flat-picker-status')).toHaveText('flat pick: tz-42');
  await expect(flat.getByRole('button', { name: /City 42/ })).toBeVisible();
});

/* A picker that HOLDS a value opens already sitting on it — and the list is
   frozen from the first frame it is visible. The old open-edge rAF scrolled a
   frame LATE (first visible frame at one scrollTop, next frame at another),
   which moved rows out from under the click that opened the menu: the classic
   "I have to click the item twice". */
test('picker with a value: opens already scrolled to it, and the list never moves once visible', async ({ page }) => {
  await page.goto('/');
  // Sample the panel every frame from BEFORE it opens.
  await page.evaluate(() => {
    (window as any).__revealTrace = [];
    const tick = () => {
      const panel = document.querySelector('[data-search-panel]');
      const scroller = panel?.querySelector<HTMLElement>('[data-search-scroller]');
      (window as any).__revealTrace.push({
        visible: panel ? getComputedStyle(panel).visibility === 'visible' : false,
        top: scroller ? Math.round(scroller.scrollTop) : null,
      });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  const flat = page.getByTestId('search-menu-flat-picker');
  await flat.getByRole('button', { name: /Region/ }).click();
  await expect(searchPanel(page)).toBeVisible();
  await expect(page.locator('[data-search-panel] [data-search-item="tz-40"]')).toHaveAttribute('aria-selected', 'true');

  const trace = await page.evaluate(() => (window as any).__revealTrace as { visible: boolean; top: number | null }[]);
  const visibleTops = trace.filter(s => s.visible && s.top !== null).map(s => s.top as number);
  expect(visibleTops.length, 'the panel painted').toBeGreaterThan(0);
  expect(new Set(visibleTops).size, `list moved while visible: ${visibleTops.join(' → ')}`).toBe(1);
  expect(visibleTops[0], 'opens scrolled to the current value, not at the top').toBeGreaterThan(0);

  // The current row is inside the visible band (not merely "selected").
  const current = page.locator('[data-search-panel] [data-search-item="tz-40"]');
  expect(await current.evaluate((el) => {
    const scroller = document.querySelector('[data-search-scroller]')!;
    const r = el.getBoundingClientRect();
    const b = scroller.getBoundingClientRect();
    return r.top >= b.top - 1 && r.bottom <= b.bottom + 1;
  })).toBe(true);

  // ONE mouse click on a visible row commits and closes — no second try.
  await page.locator('[data-search-panel] [data-search-item="tz-44"]').click();
  await expect(searchPanel(page)).toHaveCount(0);
  await expect(page.getByTestId('flat-picker-status')).toHaveText('flat pick: tz-44');
});

test('SearchMenu: keyboard highlight survives stationary hover after inner scroll; real movement wins (RM-462)', async ({ page }) => {
  await page.goto('/');
  const flat = page.getByTestId('search-menu-flat-picker');
  const panel = page.locator('[data-search-panel]');
  const input = flat.locator('[data-search-input]');
  const litItem = panel.locator('[data-search-item].ui-item-highlighted');

  const visibleParked = () => panel.evaluate(el => {
    const scroller = el.querySelector<HTMLElement>('[data-search-scroller]')!;
    const sr = scroller.getBoundingClientRect();
    const rows = [...el.querySelectorAll<HTMLElement>('[data-search-item]')];
    const row = rows.find(r => {
      const b = r.getBoundingClientRect();
      return b.top > sr.top + 12 && b.bottom < sr.bottom - 12 && r.getAttribute('aria-selected') !== 'true';
    });
    if (!row) return null;
    const b = row.getBoundingClientRect();
    return { id: row.getAttribute('data-search-item')!, x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2) };
  });

  await flat.getByRole('button', { name: /Region/ }).click();
  await expect(panel).toBeVisible();
  await expect(panel.locator('[data-search-item="tz-40"]')).toHaveAttribute('aria-selected', 'true');
  const parked = await visibleParked();
  expect(parked).not.toBeNull();
  await page.mouse.move(10, 10);
  await page.mouse.move(parked!.x, parked!.y);
  await expect(litItem).toHaveCount(1);
  await expect(litItem).toHaveAttribute('data-search-item', parked!.id);

  // Keyboard takes over and scrolls the inner scroller as arrows walk rows.
  await expect(input).toBeFocused();
  await page.keyboard.press('ArrowDown');
  for (let i = 0; i < 11; i++) await page.keyboard.press('ArrowDown');
  const scroller = panel.locator('[data-search-scroller]');
  await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  const expectedId = await litItem.getAttribute('data-search-item');
  expect(expectedId).not.toBe(parked!.id);
  const litId = await litItem.getAttribute('id');
  await expect(input).toHaveAttribute('aria-activedescendant', litId!);

  // Rows moved under the parked cursor (same visual point, different row);
  // replaying a same-coordinate pointermove must not claim the highlight.
  const under = await page.evaluate(({ x, y }) => {
    const el = document.elementFromPoint(x, y);
    const row = el?.closest<HTMLElement>('[data-search-item]');
    row?.dispatchEvent(new PointerEvent('pointermove', {
      bubbles: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse',
    }));
    return row?.getAttribute('data-search-item') ?? null;
  }, parked!);
  expect(under).not.toBe(expectedId);
  await expect(litItem).toHaveCount(1);
  await expect(litItem).toHaveAttribute('data-search-item', expectedId!);
  await expect(input).toHaveAttribute('aria-activedescendant', litId!);

  // Enter commits the keyboard-highlighted record, not the row under the mouse.
  await page.keyboard.press('Enter');
  await expect(panel).toHaveCount(0);
  await expect(page.getByTestId('flat-picker-status')).toHaveText(`flat pick: ${expectedId}`);

  // Reopen: genuine 1–2px movement within the parked row wins without
  // scrolling; keyboard wins again; leaving does not clear keyboard highlight.
  await flat.getByRole('button', { name: /Region/ }).click();
  await expect(panel).toBeVisible();
  await page.mouse.move(10, 10);
  const parked2 = await visibleParked();
  expect(parked2).not.toBeNull();
  await page.mouse.move(parked2!.x, parked2!.y);
  await expect(litItem).toHaveCount(1);
  await expect(litItem).toHaveAttribute('data-search-item', parked2!.id);
  await page.keyboard.press('ArrowDown');
  const keyboardId = await litItem.getAttribute('data-search-item');
  expect(keyboardId).not.toBe(parked2!.id);
  const scrollBefore = await scroller.evaluate(el => el.scrollTop);
  await page.mouse.move(parked2!.x + 2, parked2!.y + 1);
  await expect(litItem).toHaveCount(1);
  await expect(litItem).toHaveAttribute('data-search-item', parked2!.id);
  expect(await scroller.evaluate(el => el.scrollTop)).toBe(scrollBefore);
  await page.keyboard.press('ArrowDown');
  const afterKey = await litItem.getAttribute('data-search-item');
  expect(afterKey).not.toBe(parked2!.id);
  await page.mouse.move(5, 5);
  await expect(litItem).toHaveCount(1);
  await expect(litItem).toHaveAttribute('data-search-item', afterKey!);
});

test('SearchMenu expandable: field actions live inside the textbox and keep the panel open', async ({ page }) => {
  await page.goto('/');
  const wrap = page.getByTestId('search-menu-expandable');
  await wrap.getByRole('button', { name: /Search/ }).click();
  const input = wrap.locator('[data-search-input]');
  await input.fill('New Prop');
  const add = wrap.locator('[data-search-field-action="add"]');
  await expect(add).toBeVisible();
  await add.click();
  await expect(searchPanel(page)).toBeVisible();
  await expect(input).toBeFocused();
  await expect(page.locator('[data-search-item]').filter({ hasText: 'New Prop' })).toBeVisible();
  await input.press('Escape');
});

test('SearchMenu multiple: categories expand, group select-all, hidden-by-filter, hero commit', async ({ page }) => {
  await page.goto('/');
  const wrap = page.getByTestId('multi-search-accordion');
  const status = page.getByTestId('multi-search-status');
  await wrap.locator('[data-search-trigger]').click();
  const panel = page.locator('[data-search-panel]');
  await expect(panel).toBeVisible();

  // Categories still expand — the row click does NOT select the category.
  const grip = panel.locator('[data-search-group="Grip"]');
  await grip.locator('[aria-label="Expand Grip"]').click();
  await expect(panel.locator('[data-search-item="grip-key"]')).toBeVisible();

  // Per-group select-all ticks the visible rows.
  await grip.getByRole('button', { name: 'Select all Grip' }).click();
  await expect(panel.locator('[data-search-item="grip-key"]')).toHaveAttribute('aria-selected', 'true');
  await expect(panel.locator('[data-search-item="grip-best"]')).toHaveAttribute('aria-selected', 'true');
  const footer = panel.locator('[data-selection-footer]');
  await expect(footer).toContainText('3 selected');
  await expect(page.locator('[data-selection-hero]')).toHaveText('Add 3 roles');

  // Filtering hides selected rows but keeps them selected; the footer says so.
  await wrap.locator('[data-search-input]').fill('gaffer');
  await expect(footer).toContainText('3 hidden by filter');
  await page.locator('[data-selection-hero]').click();
  await expect(panel).toHaveCount(0);
  await expect(status).toContainText('committed: camera-op, grip-key, grip-best');
  await expect(status).toContainText('commits: 1');
});

test('touch profiles: editable fields enforce the 16px focus floor before focus (RM-452)', async ({ page }) => {
  test.skip(test.info().project.name !== 'ipad', 'touch/coarse profile only');
  await page.goto('/');
  const wrap = page.getByTestId('picker-wrap');
  await wrap.scrollIntoViewIfNeeded();
  const wrapFonts = await wrap.evaluate(root => {
    const ta = root.querySelector('textarea')!;
    const visible = [...root.querySelectorAll<HTMLElement>('span.whitespace-pre-wrap')].find(s => !s.hasAttribute('aria-hidden'))!;
    return [getComputedStyle(ta).fontSize, getComputedStyle(visible).fontSize];
  });
  for (const f of wrapFonts) expect(parseFloat(f)).toBeGreaterThanOrEqual(16);
  const inlineFont = await page.getByTestId('picker-inline').locator('input').evaluate(el => getComputedStyle(el).fontSize);
  expect(parseFloat(inlineFont)).toBeGreaterThanOrEqual(16);
  const chipFont = await page.getByTestId('picker-location').locator('input').evaluate(el => getComputedStyle(el).fontSize);
  expect(parseFloat(chipFont)).toBeGreaterThanOrEqual(16);

  await page.getByTestId('searchable-trigger').click();
  await expect(menu(page)).toBeVisible();
  const searchFont = await menu(page).locator('input').evaluate(el => getComputedStyle(el).fontSize);
  expect(parseFloat(searchFont)).toBeGreaterThanOrEqual(16);
});

test('PickerField wrap: visible text and textarea share one content box and metric (RM-454)', async ({ page }) => {
  await page.goto('/');
  const wrap = page.getByTestId('picker-wrap');
  await wrap.scrollIntoViewIfNeeded();
  const textarea = wrap.locator('textarea');
  await textarea.click();
  await textarea.fill('Desk lamp, Family portrait, Ultra long prop description that wraps across at least three lines in this narrow cell, ');
  await expect(textarea).toBeFocused();
  const geo = await wrap.evaluate((root) => {
    const ta = root.querySelector('textarea')!;
    const spans = [...root.querySelectorAll<HTMLElement>('span.whitespace-pre-wrap')];
    const visible = spans.find(s => !s.hasAttribute('aria-hidden'))!;
    const mirror = spans.find(s => s.hasAttribute('aria-hidden'))!;
    const range = document.createRange();
    range.selectNodeContents(visible);
    const lines = [...range.getClientRects()].map(r => ({ top: r.top, bottom: r.bottom, left: r.left, right: r.right }));
    const lineTops = [...new Set(lines.map(l => Math.round(l.top)))].sort((a, b) => a - b);
    const textNode = visible.firstChild;
    let line2Start = -1;
    if (textNode && lineTops.length > 1) {
      for (let i = 0; i < (textNode.textContent?.length ?? 0); i++) {
        const charRange = document.createRange();
        charRange.setStart(textNode, i);
        charRange.setEnd(textNode, i + 1);
        const r = charRange.getBoundingClientRect();
        if (Math.round(r.top) >= lineTops[1]) { line2Start = i; break; }
      }
    }
    const taCs = getComputedStyle(ta);
    const visCs = getComputedStyle(visible);
    const taBox = ta.getBoundingClientRect();
    const visBox = visible.getBoundingClientRect();
    return {
      lines,
      lineTops,
      line2Start,
      ta: { left: taBox.left, top: taBox.top, width: taBox.width, height: taBox.height, scrollHeight: ta.scrollHeight, clientHeight: ta.clientHeight },
      vis: { left: visBox.left, top: visBox.top, width: visBox.width, height: visBox.height },
      mirrorHeight: mirror.getBoundingClientRect().height,
      taStyle: { font: taCs.font, lineHeight: taCs.lineHeight, letterSpacing: taCs.letterSpacing, padding: taCs.padding, whiteSpace: taCs.whiteSpace, wordBreak: taCs.wordBreak },
      visStyle: { font: visCs.font, lineHeight: visCs.lineHeight, letterSpacing: visCs.letterSpacing, padding: visCs.padding, whiteSpace: visCs.whiteSpace, wordBreak: visCs.wordBreak },
    };
  });
  expect(geo.lineTops.length).toBeGreaterThan(2);
  expect(geo.line2Start).toBeGreaterThan(0);
  expect(Math.abs(geo.ta.left - geo.vis.left)).toBeLessThan(0.5);
  expect(Math.abs(geo.ta.top - geo.vis.top)).toBeLessThan(0.5);
  expect(Math.abs(geo.ta.width - geo.vis.width)).toBeLessThan(0.5);
  expect(Math.abs(geo.ta.height - geo.vis.height)).toBeLessThan(0.5);
  expect(Math.abs(geo.mirrorHeight - geo.vis.height)).toBeLessThan(0.5);
  expect(geo.ta.scrollHeight).toBeLessThanOrEqual(geo.ta.clientHeight + 1);
  expect(geo.taStyle).toEqual(geo.visStyle);

  // Click on the second line: native hit-testing must land in that line, not
  // the first line (or blank space) as the old offset transparent box did.
  const line2 = geo.lines.find(l => Math.round(l.top) === geo.lineTops[1])!;
  await page.mouse.click(line2.left + 24, (line2.top + line2.bottom) / 2);
  const sel = await textarea.evaluate((el: HTMLTextAreaElement) => ({ start: el.selectionStart, end: el.selectionEnd, value: el.value }));
  expect(sel.start).toBeGreaterThanOrEqual(geo.line2Start);
  expect(sel.start).toBeLessThanOrEqual(geo.line2Start + 15);
  expect(sel.start).toBeLessThan(sel.value.length);

  // The wrapped field's padding-bottom tail belongs to the textarea hitbox:
  // clicking near the outer bottom edge still focuses the editor (RM-454).
  await textarea.evaluate((el: HTMLTextAreaElement) => el.blur());
  const fieldRect = await wrap.locator('[data-picker-field]').boundingBox();
  await page.mouse.click(fieldRect!.x + fieldRect!.width - 6, fieldRect!.y + fieldRect!.height - 6);
  await expect(textarea).toBeFocused();
});

test('PickerField uppercase: literal draft keeps caret/composition offsets; commit normalizes (RM-454)', async ({ page }) => {
  await page.goto('/');
  const wrap = page.getByTestId('picker-uppercase');
  const input = wrap.locator('input');
  const status = page.getByTestId('picker-uppercase-status');
  await wrap.scrollIntoViewIfNeeded();
  await input.click();
  await expect(input).toHaveValue('INT');
  await input.evaluate((el: HTMLInputElement) => el.setSelectionRange(1, 1));
  await page.keyboard.press('x');
  // Literal draft survives mid-value: no immediate uppercase rewrite, caret
  // stays after the inserted character (the old rewrite produced IXNT @ 4).
  await expect(input).toHaveValue('IxNT');
  expect(await input.evaluate((el: HTMLInputElement) => el.selectionStart)).toBe(2);
  await page.keyboard.press('Tab');
  await expect(status).toHaveText('upper: IXNT');

  // Case-insensitive catalogue matching still commits the canonical option.
  await input.click();
  await input.fill('eXt');
  await expect(input).toHaveValue('eXt');
  await page.keyboard.press('Tab');
  await expect(status).toHaveText('upper: EXT');
});

test('PickerField multiple: toggle, Escape cancels, Tab commits, typed create', async ({ page }) => {
  await page.goto('/');
  const cast = page.getByTestId('picker-cast');
  await cast.scrollIntoViewIfNeeded();
  const input = cast.locator('input');
  const panel = page.locator('[data-search-panel]');
  const status = page.getByTestId('picker-cast-status');
  const commits = page.getByTestId('picker-commits');

  await input.click();
  await expect(panel).toBeVisible();
  // Keyboard: three Downs land on the third record (1 and 2 start checked);
  // Enter PICKS and keeps the panel open; a later Down resumes BELOW it.
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(panel.locator('.ui-item-highlighted')).toHaveAttribute('data-search-item', '3');
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await expect(panel.locator('[data-selection-footer]')).toContainText('3 selected');
  await page.keyboard.press('ArrowDown');
  await expect(panel.locator('.ui-item-highlighted')).toHaveAttribute('data-search-item', '4');
  await page.keyboard.press('ArrowUp');
  await expect(panel.locator('.ui-item-highlighted')).toHaveAttribute('data-search-item', '3');
  // The field text/draft changes, the COMMITTED value does not until close.
  await expect(status).toHaveText('cast: 1, 2');
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(status).toHaveText('cast: 1, 2');

  // Tab commits the draft (one change).
  await input.click();
  await panel.locator('[data-search-item="3"]').click();
  await page.keyboard.press('Tab');
  await expect(status).toHaveText('cast: 1, 2, 3');
  await expect(commits).toHaveText('commits: 1');
  // No host Tab hand-off: the browser performs native traversal to the neighbour
  // (the next picker field focuses and opens itself; Escape cancels it).
  await expect(input).not.toBeFocused();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  // Typed create is a REAL row: append after the trailing comma, then commit.
  await input.click();
  const current = await input.inputValue();
  await input.fill(`${current}NEWBIE`);
  const create = panel.locator('[data-search-item="NEWBIE"]');
  await expect(create).toContainText('Add “NEWBIE” to cast…');
  // An action-style row: plus icon, NO selection checkbox.
  await expect(create.locator('[data-selection-check]')).toHaveCount(0);
  await create.click();
  // The host adds the record immediately: the same row is now a real item.
  await expect(create).not.toContainText('Add ');
  await expect(panel.locator('[data-selection-footer]')).toContainText('4 selected');
  await page.keyboard.press('Tab');
  await expect(status).toHaveText('cast: 1, 2, 3, NEWBIE');
  await expect(commits).toHaveText('commits: 2');

  // Deleting text unchecks its row LIVE (the text IS the value).
  await input.click();
  await input.fill('GEORGE, ');
  await expect(panel.locator('[data-selection-footer]')).toContainText('1 selected');
  await expect(panel.locator('[data-search-item="2"]')).toHaveAttribute('aria-selected', 'false');
  await page.keyboard.press('Tab');
  await expect(status).toHaveText('cast: 1');

  // Grouped catalogue: the create row is PINNED above the groups.
  const propInput = page.getByTestId('picker-props').locator('input');
  await propInput.click();
  const propText = await propInput.inputValue();
  await propInput.fill(`${propText}NEW PROP`);
  await expect(panel.locator('[data-search-item]').first()).toHaveAttribute('data-search-item', 'NEW PROP');
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
});

test('PickerField: single grouped commit, morph face and async source', async ({ page }) => {
  await page.goto('/');
  const panel = page.locator('[data-search-panel]');

  // Single grouped catalogue: plain headers, pick commits + closes.
  const loc = page.getByTestId('picker-location');
  await loc.locator('input').click();
  await expect(panel.locator('[data-search-group]')).toHaveCount(3);
  // Single select opens with EVERY option (the current one is only highlighted).
  await expect(panel.locator('[data-search-item]')).toHaveCount(4);
  await panel.locator('[data-search-item="loc-house"]').click();
  await expect(panel).toHaveCount(0);
  await expect(page.getByTestId('picker-location-status')).toHaveText('location: Riverside House');

  // Accordion single: opens ON the current value — its group expands (others
  // stay collapsed) and the row is the highlight anchor.
  const acc = page.getByTestId('picker-accordion-single');
  await acc.locator('input').click();
  await expect(panel.locator('[data-search-group]')).toHaveCount(3);
  await expect(panel.locator('[data-search-item]')).toHaveCount(1);
  const accCurrent = panel.locator('[data-search-item="loc-hospital"]');
  await expect(accCurrent).toBeVisible();
  await expect(accCurrent).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  // Morph face: button → field, accordion categories, Tab commits.
  const roles = page.getByTestId('picker-roles');
  await roles.getByRole('button').first().click();
  await expect(panel).toBeVisible();
  await panel.locator('[aria-label="Expand Electric"]').click();
  await panel.locator('[data-search-item="electric-gaffer"]').click();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('picker-roles-status')).toHaveText('roles: Camera Operator, Gaffer');

  // Morph button: "N selected" collapsed, expanding INTO the search field; the
  // group tick stores the whole-group tag instead of every member.
  const btn = page.getByTestId('picker-button');
  await btn.getByRole('button').first().click();
  const field = btn.locator('input');
  await expect(field).toBeFocused();
  await field.fill('Gaffer');
  await expect(panel.locator('[data-search-item="electric-gaffer"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('picker-button-status')).toHaveText('button: —');
  await btn.getByRole('button').first().click();
  await panel.getByRole('button', { name: 'Select all Electric' }).click();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('picker-button-status')).toHaveText('button: all:Electric');
  // Native Tab hands focus to the next inline picker, which opens on focus
  // (RM-462 leaves its stationary hover unclaimed); dismiss that incidental
  // panel before driving the long timezone picker below.
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  // Long single: opens scrolled ON the current value (last timezone).
  const longTz = page.getByTestId('picker-long-single');
  await longTz.locator('input').click();
  const current = panel.locator('[data-search-item="Pacific/Auckland"]');
  await expect(current).toBeVisible();
  await expect(current).toHaveAttribute('aria-selected', 'true');
  const scrollTop = await panel.locator('[data-search-scroller]').evaluate(el => el.scrollTop);
  expect(scrollTop).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  // Accordion with a deep value: the category holding the selection expands
  // and the list opens scrolled to the selected row — single AND multi.
  const accPreview = page.getByTestId('accordion-preview-single');
  await accPreview.locator('input').click();
  await expect(panel).toBeVisible();
  await expect(panel.locator('[data-search-item]')).toHaveCount(4);
  const deepSingle = panel.locator('[data-search-item="preview-loc-school-3"]');
  await expect(deepSingle).toBeVisible();
  await expect(deepSingle).toHaveAttribute('aria-selected', 'true');
  const singleTop = await panel.locator('[data-search-scroller]').evaluate(el => el.scrollTop);
  expect(singleTop, 'accordion single opens scrolled to its selected row').toBeGreaterThan(0);
  expect(await deepSingle.evaluate((el) => {
    const scroller = document.querySelector('[data-search-scroller]')!;
    const r = el.getBoundingClientRect();
    const b = scroller.getBoundingClientRect();
    return r.top >= b.top - 1 && r.bottom <= b.bottom + 1;
  })).toBe(true);
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  const accMulti = page.getByTestId('accordion-preview-multi');
  await accMulti.getByRole('button').first().click();
  await expect(panel).toBeVisible();
  await expect(panel.locator('[data-search-item]')).toHaveCount(4);
  const deepMulti = panel.locator('[data-search-item="preview-role-transport-2"]');
  await expect(deepMulti).toBeVisible();
  await expect(deepMulti).toHaveAttribute('aria-selected', 'true');
  await expect(panel.locator('[data-search-item="preview-role-transport-4"]')).toHaveAttribute('aria-selected', 'true');
  const multiTop = await panel.locator('[data-search-scroller]').evaluate(el => el.scrollTop);
  expect(multiTop, 'accordion multi opens scrolled to its selected group').toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  // Async: debounced results, then a normal pick.
  const tz = page.getByTestId('picker-async');
  await tz.locator('input').click();
  await tz.locator('input').fill('tok');
  await expect(panel.locator('[data-search-item="Asia/Tokyo"]')).toBeVisible({ timeout: 5000 });
  await panel.locator('[data-search-item="Asia/Tokyo"]').click();
  await expect(page.getByTestId('picker-async-status')).toHaveText('tz: Asia/Tokyo');
});

test('PickerField morph: inactive face is unreachable, Escape returns focus, native Tab/Shift+Tab exit once', async ({ page }) => {
  await page.goto('/');
  const btn = page.getByTestId('picker-button');
  const trigger = btn.getByRole('button').first();
  const input = btn.locator('input');
  const panel = page.locator('[data-search-panel]');
  const status = page.getByTestId('picker-button-status');
  const commits = page.getByTestId('picker-commits');
  const prevTrigger = page.getByTestId('picker-roles').getByRole('button').first();
  /* WebKit-iPad's native Tab order skips button controls that Chromium stops
     on, so assert the focus left the picker for a real control (not body). */
  const focusLeftPicker = () => page.evaluate(() => {
    const root = document.querySelector('[data-testid="picker-button"]');
    const active = document.activeElement;
    return !!active && active !== document.body && !!root && !root.contains(active);
  });
  const fieldHidden = () => input.evaluate(el => el.closest('[aria-hidden="true"]') !== null);

  // Collapsed: the mounted field face is inert, so Tab skips its hidden input
  // and does not open the picker.
  await trigger.focus();
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Tab');
  await expect.poll(focusLeftPicker).toBe(true);
  await expect(input).not.toBeFocused();
  await expect.poll(fieldHidden).toBe(true);

  // Escape cancels without a commit and returns focus to the visible trigger.
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await expect(input).toBeFocused();
  await panel.getByRole('button', { name: 'Select all Electric' }).click();
  await expect(input).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(status).toHaveText('button: —');
  await expect(commits).toHaveText('commits: 0');
  await expect(trigger).toBeFocused();

  // Forward and backward native traversal reach the trigger's neighbours.
  await page.keyboard.press('Tab');
  await expect.poll(focusLeftPicker).toBe(true);
  await page.keyboard.press('Shift+Tab');
  await expect(trigger).toBeFocused();
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(prevTrigger).toBeFocused();

  // Tab exits the open picker with exactly one commit, landing on the next control.
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await panel.getByRole('button', { name: 'Select all Electric' }).click();
  await page.keyboard.press('Tab');
  await expect(status).toHaveText('button: all:Electric');
  await expect(commits).toHaveText('commits: 1');
  await expect.poll(focusLeftPicker).toBe(true);
  await expect.poll(fieldHidden).toBe(true);

  // Shift+Tab exits backward with exactly one commit, landing on the previous one.
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await panel.getByRole('button', { name: 'Select all Electric' }).click();
  await page.keyboard.press('Shift+Tab');
  await expect(status).toHaveText('button: —');
  await expect(commits).toHaveText('commits: 2');
  await expect(prevTrigger).toBeFocused();
  await expect.poll(fieldHidden).toBe(true);
});

test('SearchMenu custom renderTrigger: outside dismissal leaves focus on the clicked target; Escape returns to trigger', async ({ page }) => {
  await page.goto('/');
  const wrap = page.getByTestId('search-menu-custom-trigger');
  const trigger = wrap.getByTestId('custom-search-trigger');
  const outside = wrap.getByTestId('custom-search-outside');
  const panel = page.locator('[data-search-panel]');

  await trigger.click();
  await expect(panel).toBeVisible();
  await expect(wrap.locator('[data-search-input]')).toBeFocused();

  // Outside pointer dismissal must not run the trigger-focus restoration.
  await outside.click();
  await expect(panel).toHaveCount(0);
  await expect(outside).toBeFocused();
  await expect(trigger).not.toBeFocused();

  await trigger.click();
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('SearchMenu custom renderTrigger with an SVG sprite before the button returns Escape focus to the button', async ({ page }) => {
  await page.goto('/');
  const wrap = page.getByTestId('search-menu-svg-trigger');
  const trigger = wrap.getByTestId('svg-search-trigger');
  const panel = page.locator('[data-search-panel]');

  await trigger.click();
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('PickerField morph: single native Tab completion, host onTabExit and onExit/onEscape focus moves are respected', async ({ page }) => {
  await page.goto('/');
  const panel = page.locator('[data-search-panel]');
  const commits = page.getByTestId('picker-commits');

  // Single morph, no host hand-off: Tab completes to the lit match and native
  // traversal lands on the next control.
  const single = page.getByTestId('picker-morph-single');
  await single.getByRole('button').first().click();
  const singleInput = single.locator('[data-picker-field] input');
  await expect(singleInput).toBeFocused();
  await singleInput.fill('gaf');
  await expect(panel.locator('.ui-item-highlighted')).toContainText('Gaffer');
  await page.keyboard.press('Tab');
  await expect(panel).toHaveCount(0);
  await expect(page.getByTestId('picker-morph-single-status')).toHaveText('single: electric-gaffer');
  await expect(commits).toHaveText('commits: 1');
  await expect(page.getByTestId('picker-morph-single-next')).toBeFocused();

  // Morph single + host onTabExit: the host moves focus to its target; the
  // closed picker must not pull it back to the trigger.
  const host = page.getByTestId('picker-morph-host');
  await host.getByRole('button').first().click();
  const hostInput = host.locator('[data-picker-field] input');
  await expect(hostInput).toBeFocused();
  await hostInput.fill('gaf');
  await expect(panel.locator('.ui-item-highlighted')).toContainText('Gaffer');
  await page.keyboard.press('Tab');
  await expect(panel).toHaveCount(0);
  await expect(page.getByTestId('picker-morph-host-status')).toHaveText('host: electric-gaffer · tabs: 1');
  await expect(commits).toHaveText('commits: 2');
  await expect(page.getByTestId('picker-host-target')).toBeFocused();
  await expect(host.getByRole('button').first()).not.toBeFocused();

  // Morph onExit/onEscape focus targets are not overridden either; Escape still
  // cancels with no commit and the value stays at what Enter committed.
  const exitWrap = page.getByTestId('picker-morph-exit-focus');
  const exitTrigger = exitWrap.getByRole('button').first();
  await exitTrigger.click();
  await expect(panel).toBeVisible();
  await panel.locator('[data-search-item="electric-gaffer"]').click();
  await page.keyboard.press('Enter');
  await expect(panel).toHaveCount(0);
  await expect(page.getByTestId('picker-exit-target')).toBeFocused();
  await expect(commits).toHaveText('commits: 3');
  await expect(page.getByTestId('picker-exit-status')).toHaveText('exit: 1 · escape: 0 · value: camera-op, electric-gaffer');

  await exitTrigger.click();
  await expect(panel).toBeVisible();
  await panel.locator('[data-search-item="camera-op"]').click();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(page.getByTestId('picker-escape-target')).toBeFocused();
  await expect(commits).toHaveText('commits: 3');
  await expect(page.getByTestId('picker-exit-status')).toHaveText('exit: 1 · escape: 1 · value: camera-op, electric-gaffer');
  await expect(exitTrigger).not.toBeFocused();
});

test('MorphSearchField: button morphs into a filter field and keeps the term', async ({ page }, testInfo) => {
  await page.goto('/');
  const wrap = page.getByTestId('morph-search-field');
  const trigger = wrap.locator('[data-morph-search-trigger]');
  const input = wrap.locator('[data-morph-search-input]');
  const status = page.getByTestId('morph-search-status');

  await trigger.click();
  await expect(input).toBeVisible();
  await expect(input).toBeFocused();
  await input.pressSequentially('roy');
  await expect(status).toHaveText('filter: roy');

  // Clicking away collapses but KEEPS the filter (the toolbar count stays):
  // the trigger now names the term and swaps its magnifier for a funnel.
  await page.getByTestId('deep-search-status').click();
  await expect(trigger).toBeVisible();
  await expect(trigger).toContainText('roy');
  await expect(trigger.locator('svg.lucide-funnel')).toHaveCount(1);
  await expect(input).not.toBeFocused();
  await expect(status).toHaveText('filter: roy');

  // Reopening restores the term; Escape clears it and returns to the trigger.
  await trigger.click();
  await expect(input).toHaveValue('roy');
  await input.press('Escape');
  await expect(trigger).toBeVisible();
  await expect(status).toHaveText('filter: —');
  await expect(trigger).toBeFocused();

  // Icon-only trigger (`triggerCollapse`, the tab face): the icon at rest, the
  // label on hover — and the click still morphs into the search field.
  const iconWrap = page.getByTestId('morph-search-icon');
  const iconTrigger = iconWrap.locator('[data-morph-search-trigger]');
  const iconLabel = iconTrigger.locator('[data-kit-label]');
  await iconWrap.scrollIntoViewIfNeeded();
  if (!testInfo.project.name.includes('ipad')) {
    await page.mouse.move(0, 0);
    await expect.poll(() => iconLabel.evaluate(el => Math.round(el.getBoundingClientRect().width))).toBe(0);
    await iconTrigger.hover();
    await expect.poll(() => iconLabel.evaluate(el => Math.round(el.getBoundingClientRect().width))).toBeGreaterThan(20);
  }
  await iconTrigger.click();
  await expect(iconWrap.locator('[data-morph-search-input]')).toBeVisible();
  await expect(iconWrap.locator('[data-morph-search-input]')).toBeFocused();
});

/* ── Sticky category headers (SearchMenu + DropdownMenu) ─────────────────── */

const stickySearchPanel = (page: Page) => page.locator('[data-search-panel]');
const stickySearchScroller = (page: Page) => stickySearchPanel(page).locator('[data-search-scroller]');

async function openStickySearch(page: Page, testId: string) {
  await page.goto('/#search');
  const root = page.getByTestId(testId);
  await root.scrollIntoViewIfNeeded();
  await root.locator('[data-search-trigger]').click();
  await expect(stickySearchPanel(page)).toBeVisible();
  return root;
}

/** Scroll `container` so the group `headerAttr="group"` header sits `past`
 *  px above its sticky top (flow offset read at scrollTop 0, where it rests
 *  in flow). */
async function scrollPastHeader(container: Locator, headerAttr: 'data-search-group' | 'data-menu-group', group: string, past = 40) {
  await container.evaluate((el, { headerAttr, group, past }) => {
    el.scrollTop = 0;
    const header = el.querySelector<HTMLElement>(`[${headerAttr}="${group}"]`);
    if (!header) throw new Error(`missing group header ${group}`);
    const cs = getComputedStyle(el);
    const contentTop = el.getBoundingClientRect().top + el.clientTop + parseFloat(cs.paddingTop);
    const flow = header.getBoundingClientRect().top - contentTop;
    el.scrollTop = flow + past;
  }, { headerAttr, group, past });
}

/** Group label of the header actually painted at the top of `container`. */
async function topVisibleGroup(container: Locator, headerAttr: 'data-search-group' | 'data-menu-group') {
  return container.evaluate((el, attr) => {
    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    const contentTop = rect.top + el.clientTop + parseFloat(cs.paddingTop);
    const at = el.ownerDocument.elementFromPoint(rect.left + rect.width / 2, contentTop + 8);
    /* A plain DropdownItem header is pointer-events:none, so hit-testing can
       land on its sticky wrapper — resolve the header child from there. */
    const direct = at?.closest(`[${attr}]`);
    const wrapped = at?.closest('[data-sticky-header]')?.querySelector(`[${attr}]`);
    return direct?.getAttribute(attr) ?? wrapped?.getAttribute(attr) ?? null;
  }, headerAttr);
}

/** Geometry of a revealed row relative to its scroller's visible band and the
 *  pinned sticky headers covering the top of that band. */
async function pinnedRowGeometry(row: Locator) {
  return row.evaluate(el => {
    const container = el.closest<HTMLElement>('[data-search-scroller], [data-menu-items]') ?? el.closest<HTMLElement>('[role="menu"]');
    if (!container) return null;
    const cs = getComputedStyle(container);
    const rect = container.getBoundingClientRect();
    const contentTop = rect.top + container.clientTop + parseFloat(cs.paddingTop);
    const contentBottom = rect.top + container.clientTop + container.clientHeight;
    let pinnedBottom = contentTop;
    for (const header of container.querySelectorAll<HTMLElement>('[data-sticky-header]')) {
      if (getComputedStyle(header).position !== 'sticky') continue;
      const hr = header.getBoundingClientRect();
      if (hr.width > 0 && hr.height > 0 && hr.top <= contentTop + 1 && hr.bottom > contentTop) {
        pinnedBottom = Math.max(pinnedBottom, hr.bottom);
      }
    }
    const r = el.getBoundingClientRect();
    return {
      contentTop,
      contentBottom,
      pinnedBottom,
      litTop: r.top,
      litBottom: r.bottom,
      clear: r.top >= pinnedBottom - 1 && r.bottom <= contentBottom + 1,
    };
  });
}

async function currentOptionIndex(input: Locator) {
  const id = await input.getAttribute('aria-activedescendant');
  const n = id ? Number(id.split('-opt-').pop()) : NaN;
  return Number.isFinite(n) ? n : -1;
}

test('sticky category headers: SearchMenu plain/query/accordion pin, keyboard walks logical rows and reveals clear of pinned headers', async ({ page }) => {
  /* Sticky is VISUAL ONLY: pinned headers never steal the highlight; arrows
     walk the logical rows (plain headers skipped, accordion headers toggles)
     and a revealed row always clears a pinned header. */
  const browseRoot = await openStickySearch(page, 'sticky-search-browse');
  const panel = stickySearchPanel(page);
  const scroller = stickySearchScroller(page);
  const browseInput = browseRoot.locator('[data-search-input]');
  await expect(scroller.locator('[data-search-group]')).toHaveCount(5);
  await expect.poll(() => scroller.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);

  // At rest the first plain header already sits at the scroller's content top
  // (sticky top:0 = its natural rest position; no 4px jump) with an opaque backing.
  const rest = await scroller.evaluate(el => {
    const top = el.getBoundingClientRect().top + el.clientTop + parseFloat(getComputedStyle(el).paddingTop);
    const header = el.querySelector<HTMLElement>('[data-search-group="Set"]')!;
    const wrap = header.parentElement!;
    return {
      contentTop: top,
      headerTop: header.getBoundingClientRect().top,
      wrapPosition: getComputedStyle(wrap).position,
      wrapBackground: getComputedStyle(wrap).backgroundColor,
    };
  });
  expect(Math.abs(rest.headerTop - rest.contentTop)).toBeLessThanOrEqual(1);
  expect(rest.wrapPosition).toBe('sticky');
  expect(rest.wrapBackground).toMatch(/^rgb\(/); // fully opaque (no alpha)
  // At rest (scrollTop 0) no header is stuck: no data-stuck, no shadow.
  await expect(scroller.locator('[data-stuck]')).toHaveCount(0);
  expect(await panel.locator('[data-search-group="Set"]').evaluate(el => getComputedStyle(el.parentElement!).boxShadow)).toBe('none');

  // Next header takeover: just before the boundary the previous header is
  // painted at the top; just after it the next category overlays it.
  const flowUnit = await scroller.evaluate(el => {
    el.scrollTop = 0;
    const top = el.getBoundingClientRect().top + el.clientTop + parseFloat(getComputedStyle(el).paddingTop);
    const h = el.querySelector<HTMLElement>('[data-search-group="Unit base"]')!;
    return h.getBoundingClientRect().top - top;
  });
  await scroller.evaluate((el, flow) => { el.scrollTop = flow - 40; }, flowUnit);
  expect(await topVisibleGroup(scroller, 'data-search-group')).toBe('Set');
  // Only the pinned header(s) carry data-stuck: Unit base is still in flow.
  await expect.poll(() => scroller.locator('[data-stuck]').count()).toBe(1);
  expect(await panel.locator('[data-search-group="Unit base"]').evaluate(el => el.parentElement!.hasAttribute('data-stuck'))).toBe(false);
  await scroller.evaluate((el, flow) => { el.scrollTop = flow + 6; }, flowUnit);
  expect(await topVisibleGroup(scroller, 'data-search-group')).toBe('Unit base');
  const pinnedPlain = await scroller.evaluate(el => {
    const top = el.getBoundingClientRect().top + el.clientTop + parseFloat(getComputedStyle(el).paddingTop);
    const h = el.querySelector<HTMLElement>('[data-search-group="Unit base"]')!;
    return { contentTop: top, headerTop: h.getBoundingClientRect().top };
  });
  expect(Math.abs(pinnedPlain.headerTop - pinnedPlain.contentTop)).toBeLessThanOrEqual(1);
  // Stuck shadow: appears only while pinned, no horizontal overflow, no height change.
  await expect.poll(() => panel.locator('[data-search-group="Unit base"]').evaluate(el => el.parentElement!.hasAttribute('data-stuck'))).toBe(true);
  // Only the active topmost pinned header carries the shadow state.
  await expect.poll(() => scroller.locator('[data-stuck]').count()).toBe(1);
  expect(await panel.locator('[data-search-group="Set"]').evaluate(el => el.parentElement!.hasAttribute('data-stuck'))).toBe(false);
  const stuckShadow = await panel.locator('[data-search-group="Unit base"]').evaluate(el => {
    const wrap = el.parentElement!;
    const sc = el.closest<HTMLElement>('[data-search-scroller]')!;
    return {
      shadow: getComputedStyle(wrap).boxShadow,
      overflowX: sc.scrollWidth - sc.clientWidth,
      height: wrap.getBoundingClientRect().height,
    };
  });
  expect(stuckShadow.shadow).not.toBe('none');
  expect(stuckShadow.overflowX).toBeLessThanOrEqual(1);
  expect(Math.abs(stuckShadow.height - await panel.locator('[data-search-group="Unit base"]').evaluate(el => el.getBoundingClientRect().height))).toBeLessThanOrEqual(1);

  // Plain headers are skipped: six downs from the open walk Set items 1..5
  // then Unit base location 1 (row index 7 — the header at 6 is never lit).
  await browseInput.focus();
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowDown');
  const litBrowse = panel.locator('[data-search-item].ui-item-highlighted');
  await expect(litBrowse).toHaveCount(1);
  await expect(litBrowse).toHaveAttribute('data-search-item', 'sticky-unit-base-1');
  await expect(panel.locator('[data-search-group].ui-item-highlighted')).toHaveCount(0);
  const browseGeo = await pinnedRowGeometry(litBrowse);
  expect(browseGeo).not.toBeNull();
  expect(browseGeo!.pinnedBottom).toBeGreaterThan(browseGeo!.contentTop);
  expect(browseGeo!.clear).toBe(true);

  // Query-result headers are plain too and stay pinned while sections scroll.
  await browseInput.fill('location');
  await expect(panel.locator('[data-search-group]')).toHaveCount(5);
  await expect(panel.locator('[data-search-item]')).toHaveCount(25);
  await expect.poll(() => scroller.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  await scrollPastHeader(scroller, 'data-search-group', 'Hospital');
  expect(await topVisibleGroup(scroller, 'data-search-group')).toBe('Hospital');
  const pinnedQuery = await scroller.evaluate(el => {
    const top = el.getBoundingClientRect().top + el.clientTop + parseFloat(getComputedStyle(el).paddingTop);
    const h = el.querySelector<HTMLElement>('[data-search-group="Hospital"]')!;
    return {
      contentTop: top,
      headerTop: h.getBoundingClientRect().top,
      position: getComputedStyle(h.parentElement!).position,
    };
  });
  expect(Math.abs(pinnedQuery.headerTop - pinnedQuery.contentTop)).toBeLessThanOrEqual(1);
  expect(pinnedQuery.position).toBe('sticky');
  await browseInput.fill('');
  await expect(panel.locator('[data-search-item]')).toHaveCount(25);
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0, { timeout: 5000 });

  // Accordion categories (actionable headers): expand all five and scroll.
  const accRoot = page.getByTestId('sticky-search-accordion');
  await accRoot.scrollIntoViewIfNeeded();
  await accRoot.locator('[data-search-trigger]').click();
  await expect(panel).toBeVisible();
  for (const group of ['Set', 'Unit base', 'Hospital', 'Police', 'School']) {
    await panel.getByRole('button', { name: `Expand ${group}` }).click();
  }
  await expect(panel.locator('[data-search-item]')).toHaveCount(25);
  await expect.poll(() => scroller.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  // Park the pointer off the panel: an expand-button click leaves the mouse
  // over the list, and rows scrolling under a stationary pointer would fire
  // pointer hover (correctly overriding the keyboard highlight — visual UX,
  // but not what this keyboard walk is asserting).
  await page.mouse.move(0, 0);
  const accInput = accRoot.locator('[data-search-input]');
  await accInput.focus();
  // Bring the logical cursor to the first row (Set header, index 0) from
  // wherever the expand clicks left the pointer highlight.
  for (let i = 0; i < 40; i++) {
    if ((await currentOptionIndex(accInput)) === 0) break;
    await page.keyboard.press('ArrowDown');
  }
  await expect(panel.locator('[data-search-group="Set"]')).toHaveClass(/ui-item-highlighted/);

  // One down lands on the first record, leaving the header unlit.
  await page.keyboard.press('ArrowDown');
  const accItem1 = panel.locator('[data-search-item="sticky-set-1"]');
  await expect(accItem1).toHaveClass(/ui-item-highlighted/);
  await expect(panel.locator('[data-search-group].ui-item-highlighted')).toHaveCount(0);

  // Park the scroller inside Hospital (its header pinned on top) while the
  // logical cursor still sits on Set location 1: the pinned header MUST NOT
  // light — only the logical row is highlighted.
  await scrollPastHeader(scroller, 'data-search-group', 'Hospital');
  expect(await topVisibleGroup(scroller, 'data-search-group')).toBe('Hospital');
  // Accordion headers use the same active-only stuck shadow state.
  await expect.poll(() => scroller.locator('[data-stuck]').count()).toBe(1);
  expect(await panel.locator('[data-search-group="Hospital"]').evaluate(el => el.parentElement!.hasAttribute('data-stuck'))).toBe(true);
  await expect(panel.locator('[data-search-group="Hospital"]')).not.toHaveClass(/ui-item-highlighted/);
  await expect(panel.locator('.ui-item-highlighted')).toHaveCount(1);
  await expect(accItem1).toHaveClass(/ui-item-highlighted/);
  const pinnedHeaderPos = await scroller.evaluate(el => {
    const top = el.getBoundingClientRect().top + el.clientTop + parseFloat(getComputedStyle(el).paddingTop);
    const h = el.querySelector<HTMLElement>('[data-search-group="Hospital"]')!;
    return { contentTop: top, headerTop: h.getBoundingClientRect().top };
  });
  expect(Math.abs(pinnedHeaderPos.headerTop - pinnedHeaderPos.contentTop)).toBeLessThanOrEqual(1);

  // ArrowDown advances the logical cursor to Set location 2 and reveals it
  // clear of any pinned header even though the list was scrolled far below.
  await page.keyboard.press('ArrowDown');
  const accItem2 = panel.locator('[data-search-item="sticky-set-2"]');
  await expect(accItem2).toHaveClass(/ui-item-highlighted/);
  const accGeo = await pinnedRowGeometry(accItem2);
  expect(accGeo).not.toBeNull();
  expect(accGeo!.clear).toBe(true);

  // Walk to the next accordion header (index 6): headers light only when the
  // logical cursor actually lands on them, and the header itself is revealed.
  for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowDown');
  const unitHeader = panel.locator('[data-search-group="Unit base"]');
  await expect(unitHeader).toHaveClass(/ui-item-highlighted/);
  await expect(panel.locator('.ui-item-highlighted')).toHaveCount(1);
  const headerBand = await unitHeader.evaluate(el => {
    const sc = el.closest<HTMLElement>('[data-search-scroller]')!;
    const r = el.getBoundingClientRect();
    const sr = sc.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, bandTop: sr.top + sc.clientTop, bandBottom: sr.top + sc.clientTop + sc.clientHeight };
  });
  expect(headerBand.top).toBeGreaterThanOrEqual(headerBand.bandTop - 1);
  expect(headerBand.bottom).toBeLessThanOrEqual(headerBand.bandBottom + 1);

  // Accordion headers remain toggles: Enter collapses the lit category.
  await page.keyboard.press('Enter');
  await expect(panel.locator('[data-search-item="sticky-unit-base-1"]')).toBeHidden();
  await expect(unitHeader).toHaveAttribute('aria-expanded', 'false');
});

test('sticky category headers: grouped DropdownMenu pins in plain, searchable and selection scrollers; arrows reveal below pinned headers', async ({ page }) => {
  await page.goto('/#search');
  const menu = page.locator('[role="menu"]');

  // 1) Plain grouped menu — the Radix Content itself scrolls with p-1 padding.
  const plainTrigger = page.getByTestId('sticky-dropdown-trigger');
  await plainTrigger.scrollIntoViewIfNeeded();
  await plainTrigger.click();
  await expect(menu).toBeVisible();
  await expect.poll(() => menu.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  const plainRest = await menu.evaluate(el => {
    const cs = getComputedStyle(el);
    const contentTop = el.getBoundingClientRect().top + el.clientTop + parseFloat(cs.paddingTop);
    const header = el.querySelector<HTMLElement>('[data-menu-group="Set"]')!;
    const wrap = header.parentElement!;
    return {
      contentTop,
      headerTop: header.getBoundingClientRect().top,
      wrapPosition: getComputedStyle(wrap).position,
      wrapBackground: getComputedStyle(wrap).backgroundColor,
      cover: getComputedStyle(el, '::before').content,
    };
  });
  expect(Math.abs(plainRest.headerTop - plainRest.contentTop)).toBeLessThanOrEqual(1);
  expect(plainRest.wrapPosition).toBe('sticky');
  expect(plainRest.wrapBackground).toMatch(/^rgb\(/);
  expect(plainRest.cover).not.toBe('none');
  await expect(menu.locator('[data-stuck]')).toHaveCount(0);
  expect(await menu.locator('[data-menu-group="Set"]').evaluate(el => getComputedStyle(el.parentElement!).boxShadow)).toBe('none');

  // Boundary takeover in the content scroll shape (no 4px jump at the top).
  const flowUnit = await menu.evaluate(el => {
    el.scrollTop = 0;
    const top = el.getBoundingClientRect().top + el.clientTop + parseFloat(getComputedStyle(el).paddingTop);
    const h = el.querySelector<HTMLElement>('[data-menu-group="Unit base"]')!;
    return h.getBoundingClientRect().top - top;
  });
  await menu.evaluate((el, flow) => { el.scrollTop = flow - 40; }, flowUnit);
  expect(await topVisibleGroup(menu, 'data-menu-group')).toBe('Set');
  await expect.poll(() => menu.locator('[data-stuck]').count()).toBe(1);
  await menu.evaluate((el, flow) => { el.scrollTop = flow + 6; }, flowUnit);
  expect(await topVisibleGroup(menu, 'data-menu-group')).toBe('Unit base');
  const pinnedPlain = await menu.evaluate(el => {
    const top = el.getBoundingClientRect().top + el.clientTop + parseFloat(getComputedStyle(el).paddingTop);
    const h = el.querySelector<HTMLElement>('[data-menu-group="Unit base"]')!;
    return { contentTop: top, headerTop: h.getBoundingClientRect().top };
  });
  expect(Math.abs(pinnedPlain.headerTop - pinnedPlain.contentTop)).toBeLessThanOrEqual(1);
  await expect.poll(() => menu.locator('[data-menu-group="Unit base"]').evaluate(el => el.parentElement!.hasAttribute('data-stuck'))).toBe(true);
  await expect.poll(() => menu.locator('[data-stuck]').count()).toBe(1);
  expect(await menu.locator('[data-menu-group="Set"]').evaluate(el => el.parentElement!.hasAttribute('data-stuck'))).toBe(false);
  const plainStuckShadow = await menu.locator('[data-menu-group="Unit base"]').evaluate(el => {
    const wrap = el.parentElement!;
    const sc = el.closest<HTMLElement>('[role="menu"]')!;
    return { shadow: getComputedStyle(wrap).boxShadow, overflowX: sc.scrollWidth - sc.clientWidth };
  });
  expect(plainStuckShadow.shadow).not.toBe('none');
  expect(plainStuckShadow.overflowX).toBeLessThanOrEqual(1);

  // Arrows walk only registered items across groups; 12 downs land on
  // Hospital location 2 (item index 11). Headers are never highlighted, and
  // the revealed row clears the pinned header.
  await menu.evaluate(el => { el.scrollTop = 0; });
  for (let i = 0; i < 12; i++) await page.keyboard.press('ArrowDown');
  const plainLit = menu.locator('[role="menuitem"].ui-item-highlighted');
  await expect(plainLit).toHaveCount(1);
  await expect(plainLit).toHaveAttribute('data-ei', '11');
  await expect(plainLit).toContainText('Hospital location 2');
  await expect(menu.locator('[data-menu-group].ui-item-highlighted')).toHaveCount(0);
  const plainGeo = await pinnedRowGeometry(plainLit);
  expect(plainGeo).not.toBeNull();
  expect(plainGeo!.pinnedBottom).toBeGreaterThan(plainGeo!.contentTop);
  expect(plainGeo!.clear).toBe(true);
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0, { timeout: 5000 });

  // 2) Searchable grouped menu — inner [data-menu-items] scroller under the
  // pinned search box (panel p-1 padding is outside the scroller).
  const searchTrigger = page.getByTestId('sticky-dropdown-searchable-trigger');
  await searchTrigger.scrollIntoViewIfNeeded();
  await searchTrigger.click();
  await expect(menu).toBeVisible();
  const itemsScroller = menu.locator('[data-menu-items]');
  await expect.poll(() => itemsScroller.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  const searchRest = await itemsScroller.evaluate(el => {
    const top = el.getBoundingClientRect().top + el.clientTop + parseFloat(getComputedStyle(el).paddingTop);
    const h = el.querySelector<HTMLElement>('[data-menu-group="Set"]')!;
    return { top, headerTop: h.getBoundingClientRect().top };
  });
  expect(Math.abs(searchRest.headerTop - searchRest.top)).toBeLessThanOrEqual(1);
  await scrollPastHeader(itemsScroller, 'data-menu-group', 'Hospital');
  expect(await topVisibleGroup(itemsScroller, 'data-menu-group')).toBe('Hospital');
  const pinnedSearch = await itemsScroller.evaluate(el => {
    const top = el.getBoundingClientRect().top + el.clientTop + parseFloat(getComputedStyle(el).paddingTop);
    const h = el.querySelector<HTMLElement>('[data-menu-group="Hospital"]')!;
    return { top, headerTop: h.getBoundingClientRect().top };
  });
  expect(Math.abs(pinnedSearch.headerTop - pinnedSearch.top)).toBeLessThanOrEqual(1);
  await expect.poll(() => menu.locator('[data-menu-group="Hospital"]').evaluate(el => el.parentElement!.hasAttribute('data-stuck'))).toBe(true);
  await expect.poll(() => menu.locator('[data-stuck]').count()).toBe(1);
  expect(await menu.locator('[data-menu-group="Hospital"]').evaluate(el => getComputedStyle(el.parentElement!).boxShadow)).not.toBe('none');

  // Typed query keeps the grouped headers sticky across the filtered list.
  const searchInput = menu.locator('[data-menu-search] input');
  await searchInput.fill('location');
  await expect(menu.locator('[data-menu-group]')).toHaveCount(5);
  await expect(menu.locator('[role="menuitem"]:visible')).toHaveCount(25);
  await scrollPastHeader(itemsScroller, 'data-menu-group', 'Hospital');
  expect(await topVisibleGroup(itemsScroller, 'data-menu-group')).toBe('Hospital');
  // Arrow moves to Set location 2 (index 1) and reveal clears pinned headers.
  await searchInput.focus();
  await page.keyboard.press('ArrowDown');
  const searchLit = menu.locator('[role="menuitem"].ui-item-highlighted');
  await expect(searchLit).toHaveCount(1);
  await expect(searchLit).toContainText('Set location 2');
  const searchGeo = await pinnedRowGeometry(searchLit);
  expect(searchGeo).not.toBeNull();
  expect(searchGeo!.clear).toBe(true);
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0, { timeout: 5000 });

  // 3) Multi-select grouped menu — selection mode uses the inner scroller too
  // and the pinned category's select-all stays clickable.
  const multiTrigger = page.getByTestId('sticky-dropdown-multi-trigger');
  await multiTrigger.scrollIntoViewIfNeeded();
  await multiTrigger.click();
  await expect(menu).toBeVisible();
  const multiScroller = menu.locator('[data-menu-items]');
  await expect.poll(() => multiScroller.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  await scrollPastHeader(multiScroller, 'data-menu-group', 'Police');
  expect(await topVisibleGroup(multiScroller, 'data-menu-group')).toBe('Police');
  await expect.poll(() => menu.locator('[data-stuck]').count()).toBe(1);
  const multiHeader = menu.locator('[data-menu-group="Police"]');
  const multiTop = await multiScroller.evaluate(el => el.getBoundingClientRect().top);
  const multiHeaderTop = await multiHeader.evaluate(el => el.getBoundingClientRect().top);
  expect(Math.abs(multiHeaderTop - multiTop)).toBeLessThanOrEqual(1);
  await menu.getByRole('button', { name: 'Select all Police' }).click();
  await expect(menu.locator('[data-selection-footer]')).toContainText('5 selected');
  // The header stays pinned after the click and the menu stays open for more ticks.
  const afterClickTop = await multiHeader.evaluate(el => el.getBoundingClientRect().top);
  expect(Math.abs(afterClickTop - multiTop)).toBeLessThanOrEqual(1);
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0, { timeout: 5000 });

  // 4) DropdownSubmenu — the submenu card scrolls itself (the p-1 root scroll
  // shape). Its group headers pin below the coarse replace card's Back row;
  // arrows reveal rows clear of the pinned headers.
  const submenuTrigger = page.getByTestId('sticky-submenu-trigger');
  await submenuTrigger.scrollIntoViewIfNeeded();
  await submenuTrigger.click();
  await expect(menu).toHaveCount(1);
  await page.keyboard.press('Enter');
  await expect(menu).toHaveCount(2);
  const sub = page.locator('[role="menu"][data-submenu-content]');
  await expect(sub).toHaveCount(1);
  await expect.poll(() => sub.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
  const subRest = await sub.evaluate(el => {
    const cs = getComputedStyle(el);
    const contentTop = el.getBoundingClientRect().top + el.clientTop + parseFloat(cs.paddingTop);
    const back = el.querySelector<HTMLElement>('[data-submenu-back]');
    const expectedTop = back
      ? back.getBoundingClientRect().bottom + (parseFloat(getComputedStyle(back).marginBottom) || 0)
      : contentTop;
    const h = el.querySelector<HTMLElement>('[data-menu-group="Set"]')!;
    const wrap = h.parentElement!;
    return {
      expectedTop,
      wrapTop: wrap.getBoundingClientRect().top,
      position: getComputedStyle(wrap).position,
      cover: getComputedStyle(el, '::before').content,
    };
  });
  expect(subRest.position).toBe('sticky');
  expect(subRest.cover).not.toBe('none');
  expect(Math.abs(subRest.wrapTop - subRest.expectedTop)).toBeLessThanOrEqual(1);
  await expect(sub.locator('[data-stuck]')).toHaveCount(0);
  await scrollPastHeader(sub, 'data-menu-group', 'Hospital');
  const subPinned = await sub.evaluate(el => {
    const cs = getComputedStyle(el);
    const contentTop = el.getBoundingClientRect().top + el.clientTop + parseFloat(cs.paddingTop);
    const back = el.querySelector<HTMLElement>('[data-submenu-back]');
    const expectedTop = back
      ? back.getBoundingClientRect().bottom + (parseFloat(getComputedStyle(back).marginBottom) || 0)
      : contentTop;
    const h = el.querySelector<HTMLElement>('[data-menu-group="Hospital"]')!;
    const hr = h.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const at = el.ownerDocument.elementFromPoint(rect.left + rect.width / 2, hr.top + 8);
    const direct = at?.closest('[data-menu-group]');
    const wrapped = at?.closest('[data-sticky-header]')?.querySelector('[data-menu-group]');
    return {
      expectedTop,
      headerTop: hr.top,
      topGroup: direct?.getAttribute('data-menu-group') ?? wrapped?.getAttribute('data-menu-group') ?? null,
    };
  });
  expect(Math.abs(subPinned.headerTop - subPinned.expectedTop)).toBeLessThanOrEqual(1);
  expect(subPinned.topGroup).toBe('Hospital');
  await expect.poll(() => sub.locator('[data-menu-group="Hospital"]').evaluate(el => el.parentElement!.hasAttribute('data-stuck'))).toBe(true);
  await expect.poll(() => sub.locator('[data-stuck]').count()).toBe(1);
  const subStuck = await sub.locator('[data-menu-group="Hospital"]').evaluate(el => {
    const wrap = el.parentElement!;
    const sc = el.closest<HTMLElement>('[data-submenu-content]')!;
    return { shadow: getComputedStyle(wrap).boxShadow, overflowX: sc.scrollWidth - sc.clientWidth };
  });
  expect(subStuck.shadow).not.toBe('none');
  expect(subStuck.overflowX).toBeLessThanOrEqual(1);
  await sub.focus();
  const subLit = sub.locator('[role="menuitem"].ui-item-highlighted');
  for (let i = 0; i < 5; i++) {
    if ((await subLit.count()) === 1 && /Set location 1/.test(await subLit.innerText())) break;
    await page.keyboard.press('ArrowDown');
  }
  await expect(subLit).toContainText('Set location 1');
  for (let i = 0; i < 11; i++) await page.keyboard.press('ArrowDown');
  await expect(subLit).toHaveCount(1);
  await expect(subLit).toContainText('Hospital location 2');
  const subGeo = await pinnedRowGeometry(subLit);
  expect(subGeo).not.toBeNull();
  expect(subGeo!.clear).toBe(true);
});

/* ── RM-449 kit P1: opt-in record editing from SearchMenu / PickerField ─── */

const demo = (page: Page) => page.getByTestId('picker-edit-demo');
const picker = (page: Page) => demo(page).locator('[data-picker-field]').first();
const panel = (page: Page) => page.locator('[data-search-panel]');
const dialog = (page: Page) => page.getByTestId('record-edit-dialog');

async function openPicker(page: Page) {
  await page.goto('/');
  const input = picker(page).locator('input');
  await input.scrollIntoViewIfNeeded();
  await input.click();
  await expect(panel(page)).toBeVisible();
  return input;
}

/** Move the keyboard highlight to a known record (robust to the session's
 *  current highlight, which can be a mouse hover or a resumed pick). */
async function highlightWithArrows(page: Page, id: string) {
  for (let i = 0; i < 8; i += 1) {
    const lit = panel(page).locator('.ui-item-highlighted');
    const current = (await lit.count()) > 0 ? await lit.first().getAttribute('data-search-item') : null;
    if (current === id) return;
    await page.keyboard.press('ArrowDown');
  }
  await expect(panel(page).locator('.ui-item-highlighted')).toHaveAttribute('data-search-item', id);
}

test('record edit: draft preserved, rename by ID, shortcuts and focus return', async ({ page }) => {
  const input = await openPicker(page);
  const editLayerIsOutsideListbox = await page.locator('[role="listbox"] [data-search-edit]').count();
  expect(editLayerIsOutsideListbox).toBe(0);

  // Tick Health into the draft (the committed value changes only on close).
  await panel(page).locator('[data-search-item="health"]').click();
  await expect(panel(page).locator('[data-search-item="health"]')).toHaveAttribute('aria-selected', 'true');
  await expect(panel(page).locator('[data-search-item="pension"]')).toHaveAttribute('aria-selected', 'true');
  await expect(demo(page).getByTestId('picker-edit-values')).toHaveText('values: pension');

  // Hover highlights the row and reveals the neutral lane; disabled rows never get one.
  // Move the pointer off the panel first so the click's hover doesn't mask mouseenter.
  await input.hover();
  const healthRow = panel(page).locator('[data-search-item="health"]');
  await healthRow.hover();
  const healthEdit = panel(page).locator('[data-search-edit="health"]');
  await expect(healthEdit).toBeVisible();
  await expect(healthEdit).toHaveAttribute('aria-haspopup', 'dialog');
  await expect(healthEdit).toHaveAttribute('aria-label', 'Edit shared fringe: Health');
  await expect(input).toHaveAttribute('aria-keyshortcuts', 'Alt+Enter F2');
  await expect(healthEdit).toHaveAttribute('aria-keyshortcuts', 'Alt+Enter');
  await expect(panel(page).locator('[data-search-edit-hint]')).toHaveCount(0);
  await expect(panel(page)).not.toContainText('Alt+Enter edit');
  await expect(panel(page).locator('[data-search-edit="locked"]')).toHaveCount(0);

  // Edit an unchecked row → Cancel must keep the draft and leave the picker open.
  const overtimeRow = panel(page).locator('[data-search-item="overtime"]');
  await overtimeRow.hover();
  await panel(page).locator('[data-search-edit="overtime"]').click();
  await expect(dialog(page)).toBeVisible();
  await expect(panel(page)).toHaveAttribute('data-search-editing', '');
  await expect(page.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  await expect(page.getByTestId('record-edit-name')).toBeFocused();
  // Escape cancels through the kit Modal and restores the picker field.
  await page.keyboard.press('Escape');
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('Pension, Health, ');
  await expect(panel(page).locator('[data-search-item="health"]')).toHaveAttribute('aria-selected', 'true');
  await expect(panel(page).locator('[data-search-item="overtime"]')).toHaveAttribute('aria-selected', 'false');

  // Edit the same unchecked row → Save renames by ID; it still is not selected.
  await overtimeRow.hover();
  await panel(page).locator('[data-search-edit="overtime"]').click();
  await page.getByTestId('record-edit-name').fill('Extra');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toBeFocused();
  await expect(panel(page).locator('[data-search-item="overtime"]')).toContainText('Extra');
  await expect(panel(page).locator('[data-search-item="overtime"]')).toHaveAttribute('aria-selected', 'false');
  await expect(input).toHaveValue('Pension, Health, ');

  // Availability failure/unavailable is a normal exit: picker + draft survive.
  await overtimeRow.hover();
  await panel(page).locator('[data-search-edit="overtime"]').click();
  await page.getByTestId('record-edit-fail').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toBeFocused();

  // A rejected editor promise is treated as unavailable: no stuck suspension.
  await overtimeRow.hover();
  await panel(page).locator('[data-search-edit="overtime"]').click();
  await page.getByTestId('record-edit-reject').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('Pension, Health, ');

  // Rename a CHECKED record: the key stays the same, no duplicate, no extra commit.
  await healthRow.hover();
  await panel(page).locator('[data-search-edit="health"]').click();
  await page.getByTestId('record-edit-name').fill('Medical');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toBeFocused();
  await expect(panel(page).locator('[data-search-item="health"]')).toContainText('Medical');
  await expect(panel(page).locator('[data-search-item="health"]')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-search-item="health"]')).toHaveCount(1);
  await expect(input).toHaveValue('Pension, Medical, ');

  // F2 focuses the highlighted row's edit action; Tab exits like the field (one commit, same keys).
  await input.focus();
  await highlightWithArrows(page, 'health');
  await page.keyboard.press('F2');
  await expect(panel(page).locator('[data-search-edit="health"]')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(panel(page)).toHaveCount(0);
  await expect(demo(page).getByTestId('picker-edit-next')).toBeFocused();
  await expect(demo(page).getByTestId('picker-edit-values')).toHaveText('values: pension, health');
  await expect(demo(page).getByTestId('picker-edit-stats')).toHaveText('commits: 1 · opens: 5');
  await expect(picker(page).locator('input')).toHaveValue('pension, health');
  await expect(picker(page)).toContainText('Pension, Medical');

  // F2 → Escape returns to the field, keeps the picker open and never opens the editor.
  await input.click();
  await expect(panel(page)).toBeVisible();
  await highlightWithArrows(page, 'pension');
  await page.keyboard.press('F2');
  await expect(panel(page).locator('[data-search-edit="pension"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(input).toBeFocused();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();

  // Alt+Enter edits the highlighted record without selecting it.
  await page.keyboard.press('Alt+Enter');
  await expect(dialog(page)).toBeVisible();
  await page.getByTestId('record-edit-name').fill('Retirement');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toBeFocused();
  await expect(panel(page).locator('[data-search-item="pension"]')).toContainText('Retirement');
  await expect(panel(page).locator('[data-search-item="pension"]')).toHaveAttribute('aria-selected', 'true');
  await expect(input).toHaveValue('Retirement, Medical, ');
  await expect(input).toHaveAttribute('aria-keyshortcuts', 'Alt+Enter F2');

  // Alt+Enter on a row with no editor is consumed, never falls through to assign.
  await highlightWithArrows(page, 'noeditor');
  await page.keyboard.press('Alt+Enter');
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(panel(page).locator('[data-search-item="noeditor"]')).toHaveAttribute('aria-selected', 'false');
  await expect(input).toHaveValue('Retirement, Medical, ');
});

test('standalone SearchMenu edit: Alt+Enter/F2 and live query preservation', async ({ page }) => {
  await page.goto('/');
  const standalone = page.getByTestId('search-edit-demo');
  const input = standalone.locator('[data-search-input]');
  await input.scrollIntoViewIfNeeded();
  await input.click();
  await expect(panel(page)).toBeVisible();
  await expect(panel(page).locator('[data-search-edit="pension"]')).toBeVisible();

  await page.keyboard.press('F2');
  await expect(panel(page).locator('[data-search-edit="pension"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(input).toBeFocused();
  await expect(panel(page)).toBeVisible();

  // Query narrows to Health while the record is edited; the query stays put.
  await input.fill('Health');
  await expect(panel(page).locator('[data-search-item="health"]')).toContainText('Health');
  await page.keyboard.press('Alt+Enter');
  await expect(dialog(page)).toBeVisible();
  await page.getByTestId('record-edit-name').fill('Medical');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('Health');
  await input.fill('');
  await expect(panel(page).locator('[data-search-item="health"]')).toContainText('Medical');
  await expect(panel(page).locator('[data-search-item="health"]')).toBeVisible();

  // Alt+Enter on a record without an editor is consumed for the open
  // edit-enabled panel (no fall-through to select/close).
  await highlightWithArrows(page, 'noeditor');
  await page.keyboard.press('Alt+Enter');
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toHaveValue('');
});

test('coarse pointers show persistent edit lanes and tap opens once', async ({ page }) => {
  test.skip(test.info().project.name !== 'ipad', 'iPad/coarse pointer only');
  const input = await openPicker(page);
  // All eligible record rows show their lane from first paint; disabled rows do not.
  await expect(panel(page).locator('[data-search-edit]')).toHaveCount(3);
  for (const id of ['pension', 'health', 'overtime']) {
    await expect(panel(page).locator(`[data-search-edit="${id}"]`)).toBeVisible();
  }
  const box = await panel(page).locator('[data-search-edit="health"]').boundingBox();
  expect(box?.width ?? 0).toBeGreaterThanOrEqual(32);
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(32);

  await panel(page).locator('[data-search-edit="health"]').tap();
  await expect(dialog(page)).toBeVisible();
  await expect(panel(page)).toHaveAttribute('data-search-editing', '');
  // Tapping the lane edited the record without toggling/committing it.
  await page.getByTestId('record-edit-cancel').tap();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toBeFocused();
  await expect(panel(page).locator('[data-search-item="health"]')).toHaveAttribute('aria-selected', 'false');
  await expect(input).toHaveValue('Pension, ');

  // A normal row tap still toggles on the first tap.
  await panel(page).locator('[data-search-item="health"]').tap();
  await expect(panel(page).locator('[data-search-item="health"]')).toHaveAttribute('aria-selected', 'true');
  await expect(dialog(page)).toHaveCount(0);
});

test('record edit: no-comma picker keeps committed keys on cancel and rename', async ({ page }) => {
  await page.goto('/');
  const skip = page.getByTestId('picker-edit-skipcomma');
  const input = skip.locator('input');
  await input.scrollIntoViewIfNeeded();
  await input.click();
  await expect(panel(page)).toBeVisible();
  await expect(input).toHaveValue('Health');
  await page.keyboard.press('ArrowDown');
  await highlightWithArrows(page, 'health');
  await page.keyboard.press('Alt+Enter');
  await expect(dialog(page)).toBeVisible();
  await page.getByTestId('record-edit-cancel').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toHaveValue('Health');

  await highlightWithArrows(page, 'health');
  await page.keyboard.press('Alt+Enter');
  await page.getByTestId('record-edit-name').fill('Medical');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(input).toHaveValue('Medical');
  await page.keyboard.press('Tab');
  // Closed chip shows the stored key; the edit renamed the shared label only,
  // so no value change and no extra commit.
  await expect(input).toHaveValue('health');
  await expect(skip.getByTestId('picker-edit-skip-status')).toHaveText('skip values: health · commits: 0');
});

test('record edit: duplicate-label rename preserves both checked keys', async ({ page }) => {
  const input = await openPicker(page);
  await panel(page).locator('[data-search-item="health"]').click();
  await expect(panel(page).locator('[data-search-item="health"]')).toHaveAttribute('aria-selected', 'true');
  await input.hover();
  await panel(page).locator('[data-search-item="health"]').hover();
  await panel(page).locator('[data-search-edit="health"]').click();
  await page.getByTestId('record-edit-name').fill('Pension');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toHaveValue('Pension, Pension, ');
  // Continuing to type a query after the duplicate rename must keep both
  // tracked IDs: re-parsing the two identical labels would resolve both to
  // `pension` and silently drop `health`.
  await page.keyboard.type('Over');
  await expect(panel(page).locator('[data-search-item="overtime"]')).toBeVisible();
  await panel(page).locator('[data-search-item="overtime"]').click();
  await expect(panel(page).locator('[data-search-item="health"]')).toHaveAttribute('aria-selected', 'true');
  await expect(input).toHaveValue('Pension, Pension, Overtime, ');
  await page.keyboard.press('Tab');
  await expect(input).toHaveValue('pension, health, overtime');
  await expect(demo(page).getByTestId('picker-edit-values')).toHaveText('values: pension, health, overtime');
  await expect(demo(page).getByTestId('picker-edit-stats')).toHaveText('commits: 1 · opens: 1');
});

test('record edit: typed comma, separator removal and earlier edits keep duplicate ids', async ({ page }) => {
  // Typed comma promotes the query without dropping the other duplicate.
  let input = await openPicker(page);
  await panel(page).locator('[data-search-item="health"]').click();
  await input.hover();
  await panel(page).locator('[data-search-item="health"]').hover();
  await panel(page).locator('[data-search-edit="health"]').click();
  await page.getByTestId('record-edit-name').fill('Pension');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(input).toHaveValue('Pension, Pension, ');
  await page.keyboard.type('Overtime,');
  await expect(input).toHaveValue('Pension, Pension, Overtime,');
  await page.keyboard.press('Tab');
  await expect(demo(page).getByTestId('picker-edit-values')).toHaveText('values: pension, health, overtime');
  await expect(demo(page).getByTestId('picker-edit-stats')).toHaveText('commits: 1 · opens: 1');

  // Removing the trailing separator keeps the tracked duplicate ids.
  input = await openPicker(page);
  await panel(page).locator('[data-search-item="health"]').click();
  await input.hover();
  await panel(page).locator('[data-search-item="health"]').hover();
  await panel(page).locator('[data-search-edit="health"]').click();
  await page.getByTestId('record-edit-name').fill('Pension');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(input).toHaveValue('Pension, Pension, ');
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Backspace');
  await expect(input).toHaveValue('Pension, Pension');
  await page.keyboard.press('Tab');
  await expect(demo(page).getByTestId('picker-edit-values')).toHaveText('values: pension, health');
  await expect(demo(page).getByTestId('picker-edit-stats')).toHaveText('commits: 1 · opens: 1');

  // Editing an earlier segment keeps the unchanged later duplicate's id.
  input = await openPicker(page);
  await panel(page).locator('[data-search-item="health"]').click();
  await input.hover();
  await panel(page).locator('[data-search-item="health"]').hover();
  await panel(page).locator('[data-search-edit="health"]').click();
  await page.getByTestId('record-edit-name').fill('Pension');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(input).toHaveValue('Pension, Pension, ');
  await input.evaluate(el => {
    const inputEl = el as HTMLInputElement;
    inputEl.focus();
    inputEl.setSelectionRange(0, 0);
  });
  await page.keyboard.type('X');
  await expect(input).toHaveValue('XPension, Pension, ');
  await page.keyboard.press('Tab');
  await expect(demo(page).getByTestId('picker-edit-values')).toHaveText('values: health, XPension');
  await expect(demo(page).getByTestId('picker-edit-stats')).toHaveText('commits: 1 · opens: 1');
});

test('record edit: skipComma duplicate later-only survives a new delimiter and pick', async ({ page }) => {
  await page.goto('/');
  const skip = page.getByTestId('picker-edit-skipcomma');
  const input = skip.locator('input');
  await input.scrollIntoViewIfNeeded();
  await input.click();
  await expect(panel(page)).toBeVisible();
  await highlightWithArrows(page, 'health');
  await page.keyboard.press('Alt+Enter');
  await page.getByTestId('record-edit-name').fill('Pension');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(input).toHaveValue('Pension');
  await page.keyboard.type(', ');
  await expect(input).toHaveValue('Pension, ');
  await page.keyboard.type('Over');
  await expect(panel(page).locator('[data-search-item="overtime"]')).toBeVisible();
  await panel(page).locator('[data-search-item="overtime"]').click();
  await page.keyboard.press('Tab');
  await expect(input).toHaveValue('health, overtime');
  await expect(skip.getByTestId('picker-edit-skip-status')).toHaveText('skip values: health, overtime · commits: 1');
});

test('typed additions respect max and disabledIds on Tab and blur', async ({ page }) => {
  await page.goto('/');
  const maxDemo = page.getByTestId('picker-typed-max');
  const maxInput = maxDemo.locator('input');
  await maxInput.scrollIntoViewIfNeeded();
  await maxInput.click();
  await expect(panel(page)).toBeVisible();
  await expect(maxInput).toHaveValue('Pension, ');
  await page.keyboard.type('Health');
  await expect(maxInput).toHaveValue('Pension, Health');
  await page.keyboard.press('Tab');
  // Native WebKit Tab advances to the next text input (opening its picker);
  // blur it so this assertion isolates the max commit.
  await page.evaluate(() => {
    const el = document.activeElement;
    if (el instanceof HTMLElement) el.blur();
  });
  await expect(panel(page)).toHaveCount(0);
  await expect(maxInput).toHaveValue('pension');
  await expect(maxDemo.getByTestId('picker-typed-max-status')).toHaveText('values: pension · commits: 0');

  // Same rejection on blur.
  await maxInput.click();
  await expect(panel(page)).toBeVisible();
  await page.keyboard.type('Health');
  await maxDemo.getByTestId('picker-typed-max-after').click();
  await expect(panel(page)).toHaveCount(0);
  await expect(maxDemo.getByTestId('picker-typed-max-status')).toHaveText('values: pension · commits: 0');

  // `disabledIds` blocks a typed addition even when under `max`.
  const disabledDemo = page.getByTestId('picker-typed-disabled');
  const disabledInput = disabledDemo.locator('input');
  await disabledInput.scrollIntoViewIfNeeded();
  await disabledInput.click();
  await expect(panel(page)).toBeVisible();
  await expect(disabledInput).toHaveValue('Pension, ');
  await page.keyboard.type('Health');
  await page.keyboard.press('Tab');
  await expect(disabledInput).toHaveValue('pension');
  await expect(disabledDemo.getByTestId('picker-typed-disabled-status')).toHaveText('values: pension · commits: 0');
});

test('standalone SearchMenu: item.disabled blocks Enter and group select-all', async ({ page }) => {
  await page.goto('/');
  const single = page.getByTestId('search-disabled-item');
  const singleInput = single.locator('[data-search-input]');
  await singleInput.scrollIntoViewIfNeeded();
  await singleInput.click();
  await expect(panel(page)).toBeVisible();
  await expect(panel(page).locator('[data-search-item="health"]')).toHaveAttribute('aria-disabled', 'true');
  await highlightWithArrows(page, 'health');
  await page.keyboard.press('Enter');
  await expect(single.getByTestId('search-disabled-item-status')).toHaveText('single pick: —');
  await expect(panel(page)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel(page)).toHaveCount(0);

  const multi = page.getByTestId('search-disabled-multi');
  const multiInput = multi.locator('[data-search-input]');
  await multiInput.scrollIntoViewIfNeeded();
  await multiInput.click();
  await expect(panel(page)).toBeVisible();
  await expect(panel(page).locator('[data-search-item="health"]')).toHaveAttribute('aria-disabled', 'true');
  await panel(page).getByRole('button', { name: 'Select all Team' }).click();
  await expect(multi.getByTestId('search-disabled-multi-status')).toHaveText('selected: pension, overtime');
});

test('record edit: skipComma duplicate-label later-only selection stays intact on cancel', async ({ page }) => {
  await page.goto('/');
  const skip = page.getByTestId('picker-edit-skipcomma');
  const input = skip.locator('input');
  await input.scrollIntoViewIfNeeded();
  await input.click();
  await expect(panel(page)).toBeVisible();
  await expect(input).toHaveValue('Health');
  await highlightWithArrows(page, 'health');
  await page.keyboard.press('Alt+Enter');
  await page.getByTestId('record-edit-name').fill('Pension');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(input).toHaveValue('Pension');

  // Both rows now share the label; only the later id (`health`) is committed.
  // Open its editor and cancel: the opening text must not re-resolve to the
  // first `pension` id as a spurious live query.
  await highlightWithArrows(page, 'health');
  await page.keyboard.press('Alt+Enter');
  await expect(dialog(page)).toBeVisible();
  await page.getByTestId('record-edit-cancel').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toHaveValue('Pension');
  await page.keyboard.press('Tab');
  await expect(input).toHaveValue('health');
  await expect(skip.getByTestId('picker-edit-skip-status')).toHaveText('skip values: health · commits: 0');
});

test('record edit: max keeps hover/edit access while disabledIds never get lanes', async ({ page }) => {
  await page.goto('/');
  const limit = page.getByTestId('search-edit-limit');
  const input = limit.locator('input');
  await input.scrollIntoViewIfNeeded();
  await input.click();
  await expect(panel(page)).toBeVisible();
  await expect(limit.getByTestId('search-edit-limit-status')).toHaveText('limit values: pension');
  const healthRow = panel(page).locator('[data-search-item="health"]');
  const overtimeRow = panel(page).locator('[data-search-item="overtime"]');
  // disabledIds is explicit disablement: the row is inert and dimmed even
  // though the item itself does not carry `disabled`.
  await expect(healthRow).toHaveClass(/pointer-events-none/);
  if (test.info().project.name === 'ipad') {
    await expect(panel(page).locator('[data-search-edit="pension"]')).toBeVisible();
    await expect(panel(page).locator('[data-search-edit="overtime"]')).toBeVisible();
    await expect(panel(page).locator('[data-search-edit="health"]')).toHaveCount(0);
    await overtimeRow.tap({ force: true });
    await expect(limit.getByTestId('search-edit-limit-status')).toHaveText('limit values: pension');
    await expect(overtimeRow).toHaveAttribute('aria-selected', 'false');
    await expect(overtimeRow).toHaveAttribute('aria-disabled', 'true');
    await panel(page).locator('[data-search-edit="overtime"]').tap();
    await expect(dialog(page)).toBeVisible();
    await page.getByTestId('record-edit-cancel').tap();
    await expect(dialog(page)).toHaveCount(0);
    await expect(panel(page)).toBeVisible();
    await expect(input).toBeFocused();
  } else {
    // At max an unchecked row stays hoverable (no pointer-events-none) so the
    // fine-pointer edit lane can be revealed; assignment is still guarded.
    await expect(overtimeRow).not.toHaveClass(/pointer-events-none/);
    await overtimeRow.hover();
    await expect(overtimeRow).toHaveClass(/ui-item-highlighted/);
    await expect(panel(page).locator('[data-search-edit="overtime"]')).toBeVisible();
    await overtimeRow.click({ force: true });
    await expect(limit.getByTestId('search-edit-limit-status')).toHaveText('limit values: pension');
    await expect(overtimeRow).toHaveAttribute('aria-selected', 'false');
    await expect(overtimeRow).toHaveAttribute('aria-disabled', 'true');
    await panel(page).locator('[data-search-edit="overtime"]').click();
    await expect(dialog(page)).toBeVisible();
    await page.getByTestId('record-edit-cancel').click();
    await expect(dialog(page)).toHaveCount(0);
    await expect(panel(page)).toBeVisible();
    await expect(input).toBeFocused();
    // Keyboard-highlighting the disabledIds row never shows an edit lane.
    await highlightWithArrows(page, 'health');
    await expect(panel(page).locator('[data-search-edit="health"]')).toHaveCount(0);
  }
});

test('record edit: expandable SearchMenu returns focus to the expanded field', async ({ page }) => {
  await page.goto('/');
  const expandable = page.getByTestId('search-edit-expandable');
  const trigger = expandable.locator('[data-search-trigger]');
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await expect(panel(page)).toBeVisible();
  const input = expandable.locator('[data-search-input]');
  await expect(input).toBeFocused();
  await highlightWithArrows(page, 'pension');
  await page.keyboard.press('Alt+Enter');
  await expect(dialog(page)).toBeVisible();
  await page.getByTestId('record-edit-cancel').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(input).toBeFocused();
  await page.keyboard.press('F2');
  await expect(panel(page).locator('[data-search-edit="pension"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(input).toBeFocused();
  await expect(panel(page)).toBeVisible();
  await page.keyboard.press('F2');
  await expect(panel(page).locator('[data-search-edit="pension"]')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('search-edit-after')).toBeFocused();
});

test('record edit: single-mode rename updates the filter; button face restores focus', async ({ page }) => {
  await page.goto('/');
  const single = page.getByTestId('picker-edit-single');
  const singleInput = single.locator('input');
  await singleInput.scrollIntoViewIfNeeded();
  await singleInput.click();
  await expect(panel(page)).toBeVisible();
  await singleInput.fill('Health');
  await expect(panel(page).locator('[data-search-item="health"]')).toBeVisible();
  await page.keyboard.press('Alt+Enter');
  await expect(dialog(page)).toBeVisible();
  await page.getByTestId('record-edit-name').fill('Medical');
  await page.getByTestId('record-edit-save').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(singleInput).toBeFocused();
  await expect(singleInput).toHaveValue('Medical');
  await expect(panel(page).locator('[data-search-item="health"]')).toContainText('Medical');
  await expect(panel(page).locator('[data-search-item="health"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel(page)).toHaveCount(0);
  await expect(single.getByTestId('picker-edit-single-status')).toHaveText('single values: health · commits: 0');

  const button = page.getByTestId('picker-edit-button');
  const trigger = button.locator('[data-search-trigger]');
  await trigger.click();
  await expect(panel(page)).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await expect(panel(page).locator('.ui-item-highlighted')).toHaveAttribute('data-search-item', 'pension');
  await page.keyboard.press('F2');
  await expect(panel(page).locator('[data-search-edit="pension"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(panel(page)).toBeVisible();
  await page.keyboard.press('Alt+Enter');
  await expect(dialog(page)).toBeVisible();
  await page.getByTestId('record-edit-cancel').click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(panel(page)).toBeVisible();
});
