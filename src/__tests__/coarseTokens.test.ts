// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

/* Canonical coarse tokens: pure endpoint/interpolation math + reactive hook
   wiring + the fine-only compact density rule. Modules are re-imported with a
   mocked matchMedia so the coarse-device branch is exercised in Node/jsdom. */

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
  const tokens = await import('../coarseTokens');
  const menu = await import('../menuDensity');
  const input = await import('../input');
  device.setCoarseScale(0.5);
  return { device, tokens, menu, input };
}

function render(node: React.ReactNode) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  return {
    container,
    mount: async () => { await act(async () => { root.render(node); }); },
    unmount: async () => {
      await act(async () => { root.unmount(); });
      container.remove();
    },
  };
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('coarse tokens — pure resolution', () => {
  it('coarse device: desktop values at scale 0, midpoint at 0.5, full touch at 1', async () => {
    const { tokens } = await load(true);
    const zero = tokens.resolveCoarseTokens(0, { coarse: true });
    const half = tokens.resolveCoarseTokens(0.5, { coarse: true });
    const full = tokens.resolveCoarseTokens(1, { coarse: true });

    // Form inputs and buttons interpolate linearly (rounded px).
    expect(zero.input.md).toEqual({ px: 12, py: 6, fs: 12, lineHeight: 16 });
    expect(half.input.md).toEqual({ px: 14, py: 8, fs: 13, lineHeight: 18 });
    expect(full.input.md).toEqual({ px: 16, py: 9, fs: 14, lineHeight: 20 });
    expect(zero.input.sm).toEqual({ px: 8, py: 6, fs: 12, lineHeight: 16 });
    expect(full.input.sm).toEqual({ px: 12, py: 8, fs: 14, lineHeight: 20 });

    expect(zero.button.subtle).toEqual({ px: 10, py: 6, fs: 12 });
    expect(half.button.subtle).toEqual({ px: 12, py: 8, fs: 13 });
    expect(full.button.subtle).toEqual({ px: 14, py: 9, fs: 14 });
    expect(zero.button.minimal).toEqual({ px: 8, py: 6, fs: 12, lineHeight: 16 });
    expect(half.button.minimal).toEqual({ px: 10, py: 7, fs: 13, lineHeight: 18 });
    expect(full.button.minimal).toEqual({ px: 12, py: 8, fs: 14, lineHeight: 20 });
    expect(zero.button.iconOnly).toBe(28);
    expect(full.button.iconOnly).toBe(40);

    // Toolbar family.
    expect(zero.toolbar.controlHeight).toBe(28);
    expect(half.toolbar.controlHeight).toBe(34);
    expect(full.toolbar.controlHeight).toBe(40);
    expect(zero.toolbar.sectionHeaderFs).toBe(9);
    expect(full.toolbar.sectionHeaderFs).toBe(12);
    expect(zero.toolbar.rowLabelW).toBe(64);
    expect(full.toolbar.rowLabelW).toBe(96);
    expect(zero.toolbar.btnIconPx).toBe(8);
    expect(full.toolbar.btnIconPx).toBe(12);

    // Seg track/chrome heights: total = segment + 6px track padding+border.
    expect(zero.seg.trackHeight).toBe(30);
    expect(half.seg.trackHeight).toBe(36);
    expect(full.seg.trackHeight).toBe(42);
    expect(zero.seg.trackDenseHeight).toBe(26);
    expect(full.seg.trackDenseHeight).toBe(42);
    expect(full.seg.chromeHeight).toBe(40);
    expect(full.seg.chromeDenseHeight).toBe(40);

    // Modal footer.
    expect(zero.modalFooter).toEqual({ px: 24, py: 8, fs: 12 });
    expect(half.modalFooter).toEqual({ px: 26, py: 9, fs: 13 });
    expect(full.modalFooter).toEqual({ px: 28, py: 10, fs: 14 });

    // Menu catalogue: matches DropdownMenu endpoints and fixed midpoints.
    expect(zero.menu.row).toEqual({ px: 12, py: 8, fs: 12, lineHeight: 18 });
    expect(half.menu.row).toEqual({ px: 14, py: 10, fs: 13, lineHeight: 20 });
    expect(full.menu.row).toEqual({ px: 16, py: 12, fs: 14, lineHeight: 22 });
    expect(zero.menu.group).toEqual({ px: 12, pyTop: 6, pyBottom: 2, fs: 10, lineHeight: 14 });
    expect(full.menu.group).toEqual({ px: 16, pyTop: 9, pyBottom: 3, fs: 11, lineHeight: 16 });
    expect(zero.menu.icon).toEqual({ box: 20, glyph: 14 });
    expect(half.menu.icon).toEqual({ box: 28, glyph: 17 });
    expect(full.menu.icon).toEqual({ box: 36, glyph: 20 });
    expect(zero.menu.touchTarget).toBe(24);
    expect(full.menu.touchTarget).toBe(44);
    expect(zero.menu.indent).toBe(10);
    expect(full.menu.indent).toBe(14);
    expect(zero.menu.header).toEqual({ px: 12, pyTop: 8, pyBottom: 4, fs: 10, lineHeight: 14 });
    expect(full.menu.header).toEqual({ px: 12, pyTop: 12, pyBottom: 8, fs: 12, lineHeight: 16 });
    expect(zero.menu.input).toEqual({ px: 6, py: 2, fs: 12, lineHeight: 16 });
    expect(full.menu.input).toEqual({ px: 12, py: 8, fs: 14, lineHeight: 20 });
    expect(zero.menu.actionButton).toEqual({ box: 24, glyph: 14 });
    expect(full.menu.actionButton).toEqual({ box: 32, glyph: 20 });
    expect(zero.menu.editLane).toEqual({ box: 20, glyph: 14 });
    expect(half.menu.editLane).toEqual({ box: 32, glyph: 17 });
    expect(full.menu.editLane).toEqual({ box: 44, glyph: 20 });
    expect(zero.pickerField.chip).toEqual({ px: 9, py: 5, fs: 12 });
    expect(full.pickerField.chip).toEqual({ px: 12, py: 7, fs: 14 });

    // Owned component families.
    expect(zero.check.checklistPadY).toBe(8);
    expect(full.check.checklistPadY).toBe(12);
    expect(full.datePicker.navIcon).toBe(20);
    expect(full.cardSection.headFs).toBe(14);
    expect(full.numberInput.stepperW).toBe(30);
    expect(full.formulaBrowser.rowHeight).toBe(44);
    expect(full.formatSwatch).toBe(40);
    expect(full.dragGrip.icon).toBe(18);
  });

  it('fine device: every scale resolves to the desktop value', async () => {
    const { tokens } = await load(false);
    const zero = tokens.resolveCoarseTokens(0, { coarse: false });
    const half = tokens.resolveCoarseTokens(0.5, { coarse: false });
    const full = tokens.resolveCoarseTokens(1, { coarse: false });
    const geometry = ({ scale: _scale, ...rest }: typeof zero) => rest;
    expect(geometry(half)).toEqual(geometry(zero));
    expect(geometry(full)).toEqual(geometry(zero));
    expect(zero.input.md).toEqual({ px: 12, py: 6, fs: 12, lineHeight: 16 });
    expect(zero.button.minimal).toEqual({ px: 8, py: 6, fs: 12, lineHeight: 16 });
    expect(zero.toolbar.controlHeight).toBe(28);
    expect(zero.modalFooter).toEqual({ px: 24, py: 8, fs: 12 });
    expect(zero.menu.row).toEqual({ px: 12, py: 8, fs: 12, lineHeight: 18 });
    expect(zero.menu.touchTarget).toBe(24);
  });

  it('compact density applies on fine pointers only', async () => {
    const { tokens } = await load(false);
    const compactFine = tokens.resolveCoarseTokens(0, { coarse: false, compact: true });
    expect(compactFine.compact).toBe(true);
    expect(compactFine.menu.row).toEqual({ px: 10, py: 5, fs: 11, lineHeight: 16 });
    expect(compactFine.input.sm).toEqual({ px: 6, py: 4, fs: 11, lineHeight: 15 });
    expect(compactFine.button.iconOnly).toBe(24);
    expect(compactFine.modalFooter).toEqual({ px: 18, py: 6, fs: 11 });

    const compactCoarse = tokens.resolveCoarseTokens(0.5, { coarse: true, compact: true });
    const defaultCoarse = tokens.resolveCoarseTokens(0.5, { coarse: true });
    expect(compactCoarse.compact).toBe(false);
    expect(compactCoarse).toEqual(defaultCoarse);

    /* Scale 0 coarse parity: compact stays honoured (same as fine) and no floor. */
    const zeroCoarse = tokens.resolveCoarseTokens(0, { coarse: true, compact: true });
    expect(zeroCoarse.compact).toBe(true);
    expect(zeroCoarse.menu.row).toEqual(compactFine.menu.row);
    expect(zeroCoarse.input.sm).toEqual(compactFine.input.sm);
  });

  it('publishes native CSS variables for app consumers (scale 0 desktop parity + floor flag)', async () => {
    const { device, tokens } = await load(true);
    device.setCoarseScale(0);
    expect(tokens.coarseTokenCssVars(0, { coarse: true })['--ui-menu-row-px']).toBe('12px');
    expect(tokens.coarseTokenCssVars(1, { coarse: true })['--ui-menu-row-px']).toBe('16px');
    expect(tokens.coarseTokenCssVars(0.5, { coarse: true })['--ui-toolbar-control-height']).toBe('34px');
    expect(tokens.coarseCssVar('menu.row.lineHeight')).toBe('--ui-menu-row-line-height');
    expect(document.documentElement.style.getPropertyValue('--ui-menu-row-px').trim()).toBe('12px');
    expect(document.documentElement.hasAttribute('data-ui-touch-floor')).toBe(false);
    device.setCoarseScale(0.5);
    expect(document.documentElement.style.getPropertyValue('--ui-menu-row-px').trim()).toBe('14px');
    expect(document.documentElement.hasAttribute('data-ui-touch-floor')).toBe(true);
    device.setCoarseScale(0);
    expect(document.documentElement.hasAttribute('data-ui-touch-floor')).toBe(false);
    device.setCoarseScale(0.5);
  });
});

describe('coarse tokens — reactive hooks', () => {
  it('useCoarseTokens + useInputSize follow live setCoarseScale changes', async () => {
    const { device, tokens, input } = await load(true);
    function Probe() {
      const t = tokens.useCoarseTokens();
      const size = input.useInputSize('md');
      return React.createElement('div', {
        'data-px': t.input.md.px,
        'data-btn-min': t.button.minimal.py,
        'data-toolbar': t.toolbar.controlHeight,
        'data-padding': size.padding,
        'data-font': size.fontSize,
        'data-lh': size.lineHeight,
      });
    }
    const r = render(React.createElement(Probe));
    await r.mount();
    const probe = () => r.container.firstElementChild as HTMLElement;

    expect(probe().getAttribute('data-px')).toBe('14');
    expect(probe().getAttribute('data-btn-min')).toBe('7');
    expect(probe().getAttribute('data-toolbar')).toBe('34');
    expect(probe().getAttribute('data-padding')).toBe('8px 14px');
    expect(probe().getAttribute('data-font')).toBe(tokens.TOUCH_EDITABLE_FONT);
    expect(probe().getAttribute('data-lh')).toBe('20px');

    await act(async () => { device.setCoarseScale(0); });
    expect(probe().getAttribute('data-px')).toBe('12');
    expect(probe().getAttribute('data-btn-min')).toBe('6');
    expect(probe().getAttribute('data-toolbar')).toBe('28');
    expect(probe().getAttribute('data-padding')).toBe('6px 12px');
    /* Compact / desktop parity at scale 0: NO forced 16px floor or 20px leading. */
    expect(probe().getAttribute('data-font')).toBe('12px');
    expect(probe().getAttribute('data-lh')).toBe('16px');

    await act(async () => { device.setCoarseScale(1); });
    expect(probe().getAttribute('data-px')).toBe('16');
    expect(probe().getAttribute('data-btn-min')).toBe('8');
    expect(probe().getAttribute('data-toolbar')).toBe('40');
    expect(probe().getAttribute('data-padding')).toBe('9px 16px');
    expect(probe().getAttribute('data-lh')).toBe('20px');

    await r.unmount();
    device.setCoarseScale(0.5);
  });

  it('fine pointer hook returns desktop input sizing even at scale 1', async () => {
    const { device, input } = await load(false);
    function Probe() {
      const size = input.useInputSize('md');
      return React.createElement('div', { 'data-padding': size.padding, 'data-font': size.fontSize, 'data-lh': size.lineHeight });
    }
    const r = render(React.createElement(Probe));
    await r.mount();
    await act(async () => { device.setCoarseScale(1); });
    const probe = r.container.firstElementChild as HTMLElement;
    expect(probe.getAttribute('data-padding')).toBe('6px 12px');
    expect(probe.getAttribute('data-font')).toBe('12px');
    expect(probe.getAttribute('data-lh')).toBe('16px');
    await r.unmount();
    device.setCoarseScale(0.5);
  });

  it('MenuDensityProvider: compact on fine pointers, coarse keeps coarse tokens', async () => {
    const fine = await load(false);
    const density = (mods: typeof fine) => {
      function Probe() {
        const d = mods.menu.useMenuDensity();
        const t = mods.menu.useMenuTokens();
        return React.createElement('div', { 'data-density': d, 'data-row-py': t.menu.row.py, 'data-compact': String(t.compact) });
      }
      return render(React.createElement(mods.menu.MenuDensityProvider, { density: 'compact' }, React.createElement(Probe)));
    };

    const fineR = density(fine);
    await fineR.mount();
    const fineEl = fineR.container.firstElementChild as HTMLElement;
    expect(fineEl.getAttribute('data-density')).toBe('compact');
    expect(fineEl.getAttribute('data-row-py')).toBe('5');
    expect(fineEl.getAttribute('data-compact')).toBe('true');
    await fineR.unmount();

    const coarse = await load(true);
    const coarseR = density(coarse);
    await coarseR.mount();
    const coarseEl = coarseR.container.firstElementChild as HTMLElement;
    expect(coarseEl.getAttribute('data-density')).toBe('default');
    expect(coarseEl.getAttribute('data-compact')).toBe('false');
    // 0.5 scale on coarse → default menu row py 8→12 midpoint = 10.
    expect(coarseEl.getAttribute('data-row-py')).toBe('10');
    await coarseR.unmount();
    coarse.device.setCoarseScale(0.5);
  });

  it('MenuDensityProvider compact reaches portal children and input sizing; coarse ignores it', async () => {
    const fine = await load(false);
    const { createPortal } = await import('react-dom');
    function Probe() {
      const t = fine.menu.useMenuTokens();
      const size = fine.input.useInputSize('sm');
      const md = fine.input.useInputSize('md');
      return React.createElement('div', {
        'data-font': size.fontSize,
        'data-padding': size.padding,
        'data-lh': size.lineHeight,
        'data-md-padding': md.padding,
        'data-md-font': md.fontSize,
        'data-chip': `${t.pickerField.chip.px}/${t.pickerField.chip.py}/${t.pickerField.chip.fs}`,
        'data-action': t.menu.actionButton.box,
        'data-edit-lane': t.menu.editLane.box,
      });
    }
    function Host() {
      return React.createElement(
        fine.menu.MenuDensityProvider,
        { density: 'compact' },
        createPortal(React.createElement(Probe), document.body),
      );
    }
    const r = render(React.createElement(Host));
    await r.mount();
    const probe = document.body.querySelector('[data-font]') as HTMLElement;
    expect(probe.getAttribute('data-font')).toBe('11px');
    expect(probe.getAttribute('data-padding')).toBe('4px 6px');
    expect(probe.getAttribute('data-lh')).toBe('15px');
    expect(probe.getAttribute('data-md-padding')).toBe('5px 10px');
    expect(probe.getAttribute('data-md-font')).toBe('12px');
    expect(probe.getAttribute('data-chip')).toBe('9/5/12');
    expect(probe.getAttribute('data-action')).toBe('20');
    expect(probe.getAttribute('data-edit-lane')).toBe('18');
    await r.unmount();

    const coarse = await load(true);
    function CoarseProbe() {
      const t = coarse.menu.useMenuTokens();
      const size = coarse.input.useInputSize('sm');
      return React.createElement('div', {
        'data-font': size.fontSize,
        'data-lh': size.lineHeight,
        'data-compact': String(t.compact),
        'data-row-py': t.menu.row.py,
      });
    }
    const cr = render(React.createElement(coarse.menu.MenuDensityProvider, { density: 'compact' }, React.createElement(CoarseProbe)));
    await cr.mount();
    const cprobe = cr.container.firstElementChild as HTMLElement;
    expect(cprobe.getAttribute('data-compact')).toBe('false');
    expect(cprobe.getAttribute('data-row-py')).toBe('10');
    expect(cprobe.getAttribute('data-font')).toBe('max(16px, 1rem)');
    expect(cprobe.getAttribute('data-lh')).toBe('20px');
    await cr.unmount();
    coarse.device.setCoarseScale(0.5);
  });
});

describe('inputCls static helper', () => {
  it('returns the desktop class recipe + touch floor for md and sm (no device branch)', async () => {
    const fine = await load(false);
    const fineMd = fine.input.inputCls('md');
    const fineSm = fine.input.inputCls('sm');
    expect(fineMd).toContain('px-3 py-1.5 text-xs leading-4');
    expect(fineMd).toContain('ui-input ui-touch-editable');
    expect(fineMd).not.toContain('leading-5');
    expect(fineSm).toContain('px-2 py-1.5 text-xs leading-4');

    const coarse = await load(true);
    expect(coarse.input.inputCls('md')).toBe(fineMd);
    expect(coarse.input.inputCls('sm')).toBe(fineSm);
    coarse.device.setCoarseScale(0.5);
  });
});
