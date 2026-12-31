import { test, expect, Page } from '@playwright/test';
import { enterFloatingEngine, type FloatingEngineTestMode } from './floatingEngineHelpers';

/* Staged rich-text tokens (the app's roadmap 121 picker):
   - `@` lists stage-1 items (fields + references); picking a reference inserts
     its plain key chip.
   - A `.` typed IMMEDIATELY after a token chip opens stage 2 — the attributes
     supplied by `attributeItems(chipKey, query)`. Picking one inserts a SECOND
     token atom directly after the reference: two independent bubbles, either
     deletable on its own (delete the attribute to swap it, delete the
     reference to leave the attribute standing alone).
   - A dot that does not sit directly after a chip never opens the popup. */

const editor = (page: Page) => page.locator('[data-testid="rt-editor"] .tiptap');
const output = (page: Page) => page.getByTestId('rt-output');
const options = (page: Page) => page.getByRole('option');

test('reference + attribute are two independent bubbles', async ({ page }) => {
  await page.goto('/');
  await editor(page).click();
  await page.keyboard.type('@bob');

  await expect(options(page).filter({ hasText: 'Bob' })).toBeVisible();
  await options(page).filter({ hasText: 'Bob' }).click();
  await expect(output(page)).toContainText('{{crew.bob}}');
  await expect(editor(page).locator('.rt-token')).toHaveText('Bob');

  // the dot must sit directly after the chip — the attribute stage opens
  await page.keyboard.type('.');
  await expect(options(page).filter({ hasText: 'Phone' })).toBeVisible();
  await expect(options(page)).toHaveCount(3); // Phone / Email / Role

  // picking inserts a SECOND bubble; the reference chip is untouched
  await options(page).filter({ hasText: 'Phone' }).click();
  await expect(output(page)).toContainText('{{crew.bob}}{{crew.bob.phone}}');
  await expect(editor(page).locator('.rt-token')).toHaveCount(2);
  await expect(editor(page).locator('.rt-token').nth(0)).toHaveText('Bob');
  // the linked attribute bubble renders as a nested lighter pill
  await expect(editor(page).locator('.rt-token').nth(1)).toContainText('Phone');
  await expect(editor(page).locator('.rt-token-nested')).toHaveText('Phone');
  // print resolution: the adjacent pair prints ONLY the attribute's value
  await expect(page.getByTestId('rt-print')).toHaveText('prints: 555-0134');

  // delete JUST the attribute bubble (the caret lands after it), then re-pick
  await page.keyboard.press('Backspace');
  await expect(output(page)).toContainText('{{crew.bob}}');
  await expect(output(page)).not.toContainText('{{crew.bob.phone}}');
  await expect(editor(page).locator('.rt-token')).toHaveCount(1);
  await expect(page.getByTestId('rt-print')).toHaveText('prints: Bob');
  await page.keyboard.type('.');
  await options(page).filter({ hasText: 'Email' }).click();
  await expect(output(page)).toContainText('{{crew.bob}}{{crew.bob.email}}');
  await expect(editor(page).locator('.rt-token').nth(1)).toContainText('Email');
  await expect(page.getByTestId('rt-print')).toHaveText('prints: bob@example.com');

  // delete JUST the reference bubble — the attribute stands on its own
  await editor(page).locator('.rt-token').first().click();
  await page.keyboard.press('Backspace');
  await expect(output(page)).toContainText('{{crew.bob.email}}');
  await expect(output(page)).not.toContainText('{{crew.bob}}');
  await expect(editor(page).locator('.rt-token')).toContainText('Email');
  await expect(editor(page).locator('.rt-token-nested')).toHaveText('Email');
  await expect(page.getByTestId('rt-print')).toHaveText('prints: bob@example.com');
});

test('a token typed after a pair stays a separate chip (no link bleed)', async ({ page }) => {
  await page.goto('/');
  await editor(page).click();
  await page.keyboard.type('@bob');
  await options(page).filter({ hasText: 'Bob' }).click();
  await page.keyboard.type('.');
  await options(page).filter({ hasText: 'Phone' }).click();
  await expect(editor(page).locator('.rt-token')).toHaveCount(2);

  await page.keyboard.type('@mary');
  await options(page).filter({ hasText: 'Mary' }).click();
  await expect(editor(page).locator('.rt-token')).toHaveCount(3);

  // RM-480: only the related Bob→Phone pair gets the linked pill. Facing
  // corners are square; outer ends keep fully rounded radii (half their
  // height); caret clearance moves outside the outer curve as a 3px margin.
  // The third chip is a normal pill with the transparent caret border.
  const chips = editor(page).locator('.rt-token');
  await expect(chips.nth(0)).toHaveAttribute('data-linked-next', 'true');
  await expect(chips.nth(1)).toHaveAttribute('data-linked-prev', 'true');
  await expect(chips.nth(2)).not.toHaveAttribute('data-linked-next', 'true');
  await expect(chips.nth(2)).not.toHaveAttribute('data-linked-prev', 'true');
  await expect(chips.nth(0)).toHaveCSS('border-top-left-radius', '9999px');
  await expect(chips.nth(0)).toHaveCSS('border-top-right-radius', '0px');
  await expect(chips.nth(1)).toHaveCSS('border-top-left-radius', '0px');
  await expect(chips.nth(1)).toHaveCSS('border-top-right-radius', '9999px');
  await expect(chips.nth(1).locator('.rt-token-nested')).toHaveCSS('border-top-left-radius', '9999px');
  await expect(chips.nth(2)).toHaveCSS('border-top-left-radius', '10px');
  await expect(chips.nth(0)).toHaveCSS('margin-left', '3px');
  await expect(chips.nth(1)).toHaveCSS('margin-right', '3px');
  await expect(chips.nth(2)).toHaveCSS('margin-left', '0px');
  await expect(chips.nth(2)).toHaveCSS('border-left-width', '3px');
  await expect(chips.nth(2)).toHaveCSS('border-left-color', 'rgba(0, 0, 0, 0)');
  for (let i = 0; i < 3; i++) {
    await expect(chips.nth(i)).toHaveCSS('background-clip', 'padding-box');
  }
  await expect(page.getByTestId('rt-print')).toContainText('555-0134');
  await expect(page.getByTestId('rt-print')).toContainText('Mary');
});

test('a dot after plain text never opens the attribute stage', async ({ page }) => {
  await page.goto('/');
  await editor(page).click();
  await page.keyboard.type('Hello.');

  await expect(output(page)).toContainText('Hello.');
  await expect(options(page)).toHaveCount(0);
});

test('a dot after a chip with no attributes lists nothing', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('rt-insert').click(); // cast.lead — no attributeItems entry
  await expect(editor(page).locator('.rt-token')).toHaveText('Lead');

  await page.keyboard.type('.');
  await expect(output(page)).toContainText('{{cast.lead}}.');
  await expect(options(page)).toHaveCount(0);
});

test('compound tokens paint linked pairs only and cross/peel as one, with undo', async ({ page }) => {
  await page.goto('/');
  const compound = page.locator('[data-testid="rt-compound-editor"] .tiptap');
  const chips = compound.locator('.rt-token');
  await expect(chips).toHaveCount(6);

  const flags = () => chips.evaluateAll(els => els.map(el => ({
    text: (el.textContent || '').trim(),
    prev: el.getAttribute('data-linked-prev'),
    next: el.getAttribute('data-linked-next'),
  })));
  await expect.poll(flags).toEqual([
    { text: 'Bob', prev: null, next: 'true' },
    { text: 'Phone', prev: 'true', next: null },
    { text: 'Bob', prev: null, next: null },
    { text: 'Mary', prev: null, next: null },
    { text: 'Mary', prev: null, next: null },
    { text: 'Role', prev: null, next: null },
  ]);

  const placePairCaret = (where: 'start' | 'end') => compound.evaluate((el, where) => {
    const ed = (el as any).editor;
    const tokens: { pos: number; size: number }[] = [];
    ed.state.doc.descendants((node: any, pos: number) => {
      if (node.type.name === 'token') tokens.push({ pos, size: node.nodeSize });
    });
    const target = where === 'start' ? tokens[0].pos : tokens[1].pos + tokens[1].size;
    ed.commands.focus();
    ed.commands.setTextSelection(target);
  }, where);
  const pairEdges = () => compound.evaluate((el) => {
    const ed = (el as any).editor;
    const tokens: { pos: number; size: number }[] = [];
    ed.state.doc.descendants((node: any, pos: number) => {
      if (node.type.name === 'token') tokens.push({ pos, size: node.nodeSize });
    });
    return { start: tokens[0].pos, end: tokens[1].pos + tokens[1].size };
  });
  const selection = () => compound.evaluate((el) => {
    const s = (el as any).editor.state.selection;
    return { from: s.from, to: s.to, empty: s.empty };
  });

  const edges = await pairEdges();
  await placePairCaret('start');
  await page.keyboard.press('ArrowRight');
  await expect.poll(selection).toEqual({ from: edges.end, to: edges.end, empty: true });
  await page.keyboard.press('ArrowLeft');
  await expect.poll(selection).toEqual({ from: edges.start, to: edges.start, empty: true });

  // Shift selects the whole compound in one key; the unrelated pair is not
  // skipped as one, so it extends normally into text/an atom.
  await page.keyboard.press('Shift+ArrowRight');
  await expect.poll(selection).toEqual({ from: edges.start, to: edges.end, empty: false });

  await placePairCaret('end');
  await page.keyboard.press('Backspace');
  await expect(chips).toHaveCount(5);
  await expect(page.getByTestId('rt-compound-output')).toContainText('{{crew.bob}}');
  await expect(page.getByTestId('rt-compound-output')).not.toContainText('crew.bob.phone');
  await expect.poll(flags).toEqual([
    { text: 'Bob', prev: null, next: null },
    { text: 'Bob', prev: null, next: null },
    { text: 'Mary', prev: null, next: null },
    { text: 'Mary', prev: null, next: null },
    { text: 'Role', prev: null, next: null },
  ]);

  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+z' : 'Control+z');
  await expect(chips).toHaveCount(6);
  await expect(page.getByTestId('rt-compound-output')).toContainText('{{crew.bob.phone}}');
  await expect.poll(flags).toEqual([
    { text: 'Bob', prev: null, next: 'true' },
    { text: 'Phone', prev: 'true', next: null },
    { text: 'Bob', prev: null, next: null },
    { text: 'Mary', prev: null, next: null },
    { text: 'Mary', prev: null, next: null },
    { text: 'Role', prev: null, next: null },
  ]);
});

test('compound tokens activate a linked part by Enter or second tap; commands cancel and replace', async ({ page }) => {
  await page.goto('/');
  const compound = page.locator('[data-testid="rt-compound-editor"] .tiptap');
  const chips = compound.locator('.rt-token');
  const status = page.getByTestId('rt-compound-status');
  const output = page.getByTestId('rt-compound-output');

  await chips.nth(1).click();
  await expect(chips.nth(1)).toHaveClass(/rt-token-selected/);
  await page.keyboard.press('Enter');
  await expect(status).toContainText('activated crew.bob.phone from crew.bob anchor=true');

  await page.getByTestId('rt-compound-cancel').click();
  await expect(status).toHaveText('cancelled');
  await expect(compound).toBeFocused();

  // A second tap on an already selected linked attribute activates it too.
  await chips.nth(0).click();
  await chips.nth(1).click();
  await expect(chips.nth(1)).toHaveClass(/rt-token-selected/);
  await chips.nth(1).click();
  await expect(status).toContainText('activated crew.bob.phone from crew.bob');

  // The host commits the picker choice through the editor command; one undo
  // restores the previous stored key.
  await page.getByTestId('rt-compound-replace').click();
  await expect(status).toHaveText('replaced');
  await expect(output).toContainText('{{crew.bob.email}}');
  await expect(output).not.toContainText('{{crew.bob.phone}}');
  await expect(chips.nth(1)).toContainText('Email');
  await compound.focus();
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+z' : 'Control+z');
  await expect(output).toContainText('{{crew.bob.phone}}');
  await expect(chips.nth(1)).toContainText('Phone');
});

test('real boundary spaces get an editing-only underline distinct from the relationship dot (RM-481)', async ({ page }) => {
  await page.goto('/');
  const spaceEditor = page.locator('[data-testid="rt-space-editor"] .tiptap');
  const paragraphs = spaceEditor.locator('p');
  await expect(paragraphs).toHaveCount(5);
  const initialStored = await page.getByTestId('rt-space-output').textContent();

  // Place the caret at a token boundary inside one paragraph (deterministic
  // setup; markers react to the real editor selection).
  const place = (paragraphIndex: number, side: 'before' | 'after' | 'start') => spaceEditor.evaluate((el, { paragraphIndex, side }) => {
    const ed = (el as any).editor;
    let offset = 0;
    let tokenPos: number | null = null;
    let tokenEnd: number | null = null;
    for (let i = 0; i < ed.state.doc.childCount; i++) {
      const para = ed.state.doc.child(i);
      if (i === paragraphIndex) {
        para.forEach((child: any, childOffset: number) => {
          if (child.type.name !== 'token') return;
          tokenPos = offset + 1 + childOffset;
          tokenEnd = tokenPos + child.nodeSize;
        });
        if (side === 'start') {
          ed.commands.focus();
          ed.commands.setTextSelection(offset + 1);
          return;
        }
      }
      offset += para.nodeSize;
    }
    const target = side === 'before' ? tokenPos : tokenEnd;
    if (target == null) throw new Error('No token found');
    ed.commands.focus();
    ed.commands.setTextSelection(target);
  }, { paragraphIndex, side });
  const markerCount = () => spaceEditor.locator('.rt-token-space-marker').count();
  const markerText = async () => spaceEditor.locator('.rt-token-space-marker').evaluateAll(els => els.map(el => el.textContent));

  // No space A[token]B never paints a marker at either token edge.
  await place(0, 'before');
  await expect.poll(markerCount).toBe(0);
  await place(0, 'after');
  await expect.poll(markerCount).toBe(0);

  // Leading space: marker covers exactly the real space; paragraph/token
  // geometry stays identical vs. the inactive state (no wrapping shift).
  const leading = paragraphs.nth(1);
  await place(1, 'start');
  await expect.poll(markerCount).toBe(0);
  const rectInactive = await leading.boundingBox();
  const tokenInactive = await leading.locator('.rt-token').boundingBox();
  await place(1, 'before');
  await expect.poll(markerCount).toBe(1);
  expect(await markerText()).toEqual([' ']);
  expect(await leading.boundingBox()).toEqual(rectInactive);
  expect(await leading.locator('.rt-token').boundingBox()).toEqual(tokenInactive);

  // Trailing space (including a 2-space case handled as one real char).
  await place(2, 'after');
  await expect.poll(markerCount).toBe(1);
  expect(await markerText()).toEqual([' ']);

  // Both spaces around one token: each real character gets its own marker.
  await place(3, 'before');
  await expect.poll(markerCount).toBe(2);
  expect(await markerText()).toEqual([' ', ' ']);
  await place(3, 'after');
  await expect.poll(markerCount).toBe(2);

  // Adjacent linked atoms with no real space have no marker (the dot is a
  // CSS pseudo-element on the chip, not a whitespace marker or stored text).
  await place(4, 'after');
  await expect.poll(markerCount).toBe(0);
  await expect(spaceEditor.locator('.rt-token[data-linked-prev]').first()).toHaveAttribute('data-linked-prev', 'true');

  // Editing-only decoration: stored HTML, print resolver and document text
  // never contain the marker or an inserted character.
  expect(await page.getByTestId('rt-space-output').textContent()).toBe(initialStored);
  await expect(page.getByTestId('rt-space-output')).not.toContainText('rt-token-space-marker');
  expect(await page.getByTestId('rt-space-print').textContent()).toContain('A BobB');
  expect(await spaceEditor.evaluate((el) => (el as any).editor.state.doc.textContent)).toBe('ABA BA BA  B');
});

test('the token popup scrolls to keep the keyboard highlight in view', async ({ page }) => {
  for (const mode of ['legacy', 'next'] as const satisfies FloatingEngineTestMode[]) {
    await enterFloatingEngine(page, mode, '/');
    await editor(page).click();
    await page.keyboard.type('@');
    const popup = page.locator('[data-token-popup]');
    await expect(popup).toBeVisible();
    await expect(options(page)).toHaveCount(9);
    // Taller than its max height: it MUST scroll, and starts at the top.
    await expect.poll(() => popup.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
    await expect.poll(() => popup.evaluate(el => el.scrollTop)).toBe(0);
    if (mode === 'next') {
      expect(await popup.evaluate(el => !!el.closest('[data-floating-layer]'))).toBe(true);
    }

    // The reveal used to target the row WRAPPER (never a scroller), so ArrowDown
    // walked the highlight below the fold and the list never moved.
    for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowDown');
    await expect.poll(() => popup.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
    expect(await popup.evaluate(el => {
      const row = el.querySelector('.ui-item-highlighted');
      if (!row) return false;
      const r = row.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      return r.top >= box.top - 1 && r.bottom <= box.bottom + 1;
    })).toBe(true);

    if (mode === 'next') {
      // A query update re-renders the stable portal in place; it must not
      // detach the panel or reset the list's keyboard scroll position.
      const before = await popup.evaluate(el => el.scrollTop);
      await page.keyboard.type('e');
      await expect(options(page).first()).toBeVisible();
      await page.keyboard.press('Backspace');
      await expect(options(page)).toHaveCount(9);
      expect(await popup.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
      expect(before).toBeGreaterThan(0);
    }

    // …and back up to the first row.
    for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowUp');
    await expect.poll(() => popup.evaluate(el => el.scrollTop)).toBeLessThan(30);
  }
});
