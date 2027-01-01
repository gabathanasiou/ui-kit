// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

/* Backwards-compatibility contract for the legacy class APIs that external
   apps (unchanged installs) consume directly:
   - getDropdownClasses() keys: headerPad/headerText/itemPad/input/btnSize/btnIcon
   - TB_* sizing constants (structural + semantic sizing classes)
   - semantic classes live in tokens.css (fine defaults + coarse media)
   - inline useToolbarChrome() sizing stays reactive to coarseScale and wins
     over the class defaults. */

const css = readFileSync(resolve(process.cwd(), 'src/styles/tokens.css'), 'utf8');

function mockDevice(coarse: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: (coarse && (query.includes('(pointer: coarse)') || query.includes('(any-pointer: coarse)'))
        || query.includes('prefers-reduced-motion: reduce')),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
  Object.defineProperty(navigator, 'maxTouchPoints', { configurable: true, value: coarse ? 5 : 0 });
}

async function load(coarse: boolean) {
  mockDevice(coarse);
  vi.resetModules();
  const device = await import('../device');
  const menu = await import('../DropdownMenu');
  const chrome = await import('../EditorChrome');
  device.setCoarseScale(0.5);
  return { device, menu, chrome };
}

function render(node: React.ReactNode) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  return {
    container,
    mount: async () => { await act(async () => { root.render(node); }); },
    unmount: async () => { await act(async () => { root.unmount(); }); container.remove(); },
  };
}

afterEach(() => { document.body.innerHTML = ''; });

const tick = (ms = 50) => new Promise(resolve => setTimeout(resolve, ms));

describe('getDropdownClasses compatibility keys', () => {
  it('exposes the legacy sizing keys backed by shared semantic classes', async () => {
    const { menu } = await load(false);
    const d = menu.getDropdownClasses('light');
    expect(d.headerPad.split(' ')).toContain('ui-dd-header-pad');
    expect(d.headerText.split(' ')).toContain('ui-dd-header-text');
    expect(d.headerText).toContain('ui-label');
    expect(d.headerText).toContain('font-semibold');
    expect(d.headerText).toContain('uppercase');
    expect(d.headerText).toContain('tracking-wider');
    expect(d.itemPad.split(' ')).toContain('ui-dd-item-pad');
    expect(d.input.split(' ')).toEqual(expect.arrayContaining(['ui-dd-input', 'ui-input']));
    expect(d.btnSize.split(' ')).toContain('ui-dd-btn');
    expect(d.btnIcon.split(' ')).toContain('ui-dd-btn-icon');
    // Existing keys stay intact.
    for (const key of ['itemDefault', 'itemDanger', 'icon', 'rightAction', 'separator', 'btnBase', 'editConfirm'] as const) {
      expect(d[key]).toBeTruthy();
    }
  });

  it('drives every legacy dropdown class from the published token variables (no coarse media table)', () => {
    const selectors = ['ui-dd-header-pad', 'ui-dd-header-text', 'ui-dd-item-pad', 'ui-dd-input', 'ui-dd-btn', 'ui-dd-btn-icon'];
    for (const name of selectors) {
      expect(css, `${name} in tokens.css`).toContain(`.${name} {`);
    }
    expect(css).toContain('.ui-dd-header-text { padding: var(--ui-menu-header-py-top, 8px) var(--ui-menu-header-px, 12px) var(--ui-menu-header-py-bottom, 4px); font-size: var(--ui-menu-header-fs, 10px); line-height: var(--ui-menu-header-line-height, 14px); }');
    expect(css).toContain('.ui-dd-item-pad { padding: var(--ui-menu-row-py, 8px) var(--ui-menu-row-px, 12px); font-size: var(--ui-menu-row-fs, 12px); line-height: var(--ui-menu-row-line-height, 18px); }');
    expect(css).toContain('.ui-dd-btn { width: var(--ui-menu-action-button-box, 24px); height: var(--ui-menu-action-button-box, 24px); }');
    expect(css).not.toContain('/* Dropdown/menu legacy keys — full coarse endpoints. */');
  });
});

describe('TB_* compatibility sizing', () => {
  it('every TB_* sizing constant carries its semantic class (and legacy compact marker)', async () => {
    const { chrome } = await load(false);
    expect(chrome.TB_ROW_LABEL).toContain('ui-tb-row-label');
    expect(chrome.TB_BTN).toContain('ui-tb-btn');
    expect(chrome.TB_BTN_ICON).toContain('ui-tb-btn-icon');
    expect(chrome.TB_TOGGLE).toContain('ui-tb-toggle');
    expect(chrome.TB_INPUT).toContain('ui-tb-input');
    expect(chrome.TB_INPUT).toContain('h-7'); // compactOf(TB_INPUT) contract
    expect(chrome.TB_NUM).toContain('ui-tb-num');
    expect(chrome.TB_DIVIDER).toContain('ui-tb-divider');
    expect(chrome.TB_PICKER).toContain('ui-tb-picker');
    // Structure/colour recipe preserved (not stripped by the sizing move).
    expect(chrome.TB_BTN).toContain('bg-[var(--ui-btn-bg)]');
    expect(chrome.TB_PICKER).toContain('justify-between');
    expect(chrome.TB_DANGER).toContain('hover:bg-[var(--ui-danger-hover-bg)]');
  });

  it('tokens.css defines token-variable sizing for every TB semantic class (knob-driven)', () => {
    const names = ['ui-tb-row-label', 'ui-tb-btn', 'ui-tb-btn-icon', 'ui-tb-toggle', 'ui-tb-input', 'ui-tb-num', 'ui-tb-divider', 'ui-tb-picker'];
    for (const name of names) {
      expect(css, `${name} rule`).toContain(`.${name} {`);
    }
    expect(css).toContain('.ui-tb-btn { height: var(--ui-toolbar-control-height, 28px); padding: 0 var(--ui-toolbar-control-px, 10px); font-size: var(--ui-toolbar-control-fs, 10px); gap: var(--ui-toolbar-btn-gap, 6px); }');
    expect(css).toContain('.ui-tb-input { height: var(--ui-toolbar-control-height, 28px); padding: 0 var(--ui-toolbar-input-px, 8px); font-size: var(--ui-toolbar-input-fs, 10px); }');
    expect(css).toContain('.ui-tb-num { width: var(--ui-toolbar-num-w, 40px); height: var(--ui-toolbar-num-h, 24px); font-size: var(--ui-toolbar-num-fs, 11px); }');
    // No hardcoded full-coarse legacy table: only the variable-driven unlayered
    // overlay for coarse pointers remains (font floors live behind data-ui-touch-floor).
    expect(css).not.toContain('.ui-tb-btn { height: 40px;');
    expect(css).toContain(':root[data-ui-touch-floor] .ui-input');
  });

  it('useToolbarChrome returns inline sizing that reacts to live coarseScale', async () => {
    const { device, chrome } = await load(true);
    function Probe() {
      const c = chrome.useToolbarChrome();
      return React.createElement('div', {
        'data-toggle-w': c.toggle.width,
        'data-control-h': c.control.height,
        'data-control-pad': c.control.padding,
        'data-control-fs': c.control.fontSize,
        'data-control-gap': c.control.gap,
        'data-input-h': c.input.height,
        'data-input-fs': c.input.fontSize,
      });
    }
    const r = render(React.createElement(Probe));
    await r.mount();
    const el = () => r.container.firstElementChild as HTMLElement;
    // Default 0.5 coarse midpoint (canonical toolbar tokens 28→40 / 10→14).
    expect(el().getAttribute('data-toggle-w')).toBe('34');
    expect(el().getAttribute('data-control-h')).toBe('34');
    expect(el().getAttribute('data-control-pad')).toBe('0 12px');
    expect(el().getAttribute('data-control-fs')).toBe('12');
    expect(el().getAttribute('data-control-gap')).toBe('7');
    expect(el().getAttribute('data-input-h')).toBe('34');

    await act(async () => { device.setCoarseScale(0); });
    expect(el().getAttribute('data-toggle-w')).toBe('28');
    expect(el().getAttribute('data-control-h')).toBe('28');
    expect(el().getAttribute('data-control-pad')).toBe('0 10px');
    expect(el().getAttribute('data-control-fs')).toBe('10');
    expect(el().getAttribute('data-input-h')).toBe('28');

    await act(async () => { device.setCoarseScale(1); });
    expect(el().getAttribute('data-toggle-w')).toBe('40');
    expect(el().getAttribute('data-control-h')).toBe('40');
    expect(el().getAttribute('data-control-pad')).toBe('0 14px');
    expect(el().getAttribute('data-control-fs')).toBe('14');
    expect(el().getAttribute('data-input-h')).toBe('40');
    expect(el().getAttribute('data-input-fs')).toBe('max(16px, 1rem)');
    await r.unmount();

    const fine = await load(false);
    function FineProbe() {
      const c = fine.chrome.useToolbarChrome();
      return React.createElement('div', { 'data-control-h': c.control.height, 'data-input-fs': c.input.fontSize });
    }
    const fr = render(React.createElement(FineProbe));
    await fr.mount();
    await act(async () => { fine.device.setCoarseScale(1); });
    const fel = fr.container.firstElementChild as HTMLElement;
    expect(fel.getAttribute('data-control-h')).toBe('28');
    expect(fel.getAttribute('data-input-fs')).toBe('10px');
    await fr.unmount();
  });
});
