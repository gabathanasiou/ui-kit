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

  it('defines every semantic dropdown class once with fine + coarse rules', () => {
    const selectors = ['ui-dd-header-pad', 'ui-dd-header-text', 'ui-dd-item-pad', 'ui-dd-input', 'ui-dd-btn', 'ui-dd-btn-icon'];
    for (const name of selectors) {
      expect(css, `${name} in tokens.css`).toContain(`.${name} {`);
    }
    expect(css).toMatch(/\.ui-dd-header-text \{ padding: 8px 12px 4px; font-size: 10px; line-height: 14px; \}/);
    expect(css).toMatch(/\.ui-dd-header-pad \{ padding: 12px 12px 8px; \}/);
    expect(css).toMatch(/\.ui-dd-item-pad \{ padding: 12px 16px; font-size: 14px; line-height: 22px; \}/);
    expect(css).toMatch(/\.ui-dd-btn \{ width: 32px; height: 32px; \}/);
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

  it('tokens.css defines desktop and full-coarse sizing for every TB semantic class', () => {
    const specs: Array<[string, RegExp, RegExp]> = [
      ['ui-tb-row-label', /\.ui-tb-row-label \{ font-size: 9px; width: 64px; \}/, /\.ui-tb-row-label \{ font-size: 12px; width: 96px; line-height: 16px; \}/],
      ['ui-tb-btn', /\.ui-tb-btn \{ height: 28px; padding: 0 10px; font-size: 10px; gap: 6px; \}/, /\.ui-tb-btn \{ height: 40px; padding: 0 14px; font-size: 14px; gap: 8px; line-height: 20px; \}/],
      ['ui-tb-btn-icon', /\.ui-tb-btn-icon \{ height: 28px; padding: 0 8px; font-size: 10px; gap: 2px; \}/, /\.ui-tb-btn-icon \{ height: 40px; padding: 0 12px; font-size: 14px; gap: 4px; line-height: 20px; \}/],
      ['ui-tb-toggle', /\.ui-tb-toggle \{ width: 28px; height: 28px; \}/, /\.ui-tb-toggle \{ width: 40px; height: 40px; \}/],
      ['ui-tb-input', /\.ui-tb-input \{ height: 28px; padding: 0 8px; font-size: 10px; \}/, /\.ui-tb-input \{ height: 40px; padding: 0 10px; font-size: 14px; line-height: 20px; \}/],
      ['ui-tb-num', /\.ui-tb-num \{ width: 40px; height: 24px; font-size: 11px; \}/, /\.ui-tb-num \{ width: 56px; height: 36px; font-size: 14px; line-height: 20px; \}/],
      ['ui-tb-divider', /\.ui-tb-divider \{ height: 20px; margin-left: 2px; margin-right: 2px; \}/, /\.ui-tb-divider \{ height: 28px; margin-left: 4px; margin-right: 4px; \}/],
      ['ui-tb-picker', /\.ui-tb-picker \{ height: 28px; padding: 0 10px; font-size: 10px; gap: 4px; \}/, /\.ui-tb-picker \{ height: 40px; padding: 0 12px; font-size: 14px; gap: 4px; line-height: 20px; \}/],
    ];
    for (const [name, fine, coarse] of specs) {
      expect(css, `${name} fine rule`).toMatch(fine);
      expect(css, `${name} coarse rule`).toMatch(coarse);
    }
    // The coarse block is unlayered media so it wins over utility overrides
    // (and `.ui-input`'s later touch-floor rule still floors menu inputs).
    const coarseIndex = css.indexOf('@media (pointer: coarse) {\n  /* Dropdown/menu legacy keys');
    expect(coarseIndex).toBeGreaterThan(css.indexOf('@layer components {\n  /* Dropdown/menu legacy keys'));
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
