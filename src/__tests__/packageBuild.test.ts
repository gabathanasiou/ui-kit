// @vitest-environment jsdom
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

const ROOT = process.cwd();

const built = { dir: '' };
let kit: typeof import('../index');
let sheet: typeof import('../glide-sheet');

beforeAll(async () => {
  built.dir = mkdtempSync(join(ROOT, '.tmp-package-build-'));

  // Built package devices are coarse in this jsdom check so the shared
  // coarse-scale knob is observable through `useIconButtonSize`.
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (query: string) => ({
      matches: query.includes('(pointer: coarse)') || query.includes('(any-pointer: coarse)') || query.includes('prefers-reduced-motion: reduce'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as typeof globalThis & { ResizeObserver: unknown }).ResizeObserver = ResizeObserverStub;
  (globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

  execFileSync(process.execPath, [
    join(ROOT, 'node_modules/vite/bin/vite.js'),
    'build',
    '--outDir', built.dir,
    '--logLevel', 'silent',
  ], { cwd: ROOT, stdio: 'pipe' });

  kit = await import(pathToFileURL(join(built.dir, 'index.js')).href);
  sheet = await import(pathToFileURL(join(built.dir, 'glide-sheet.js')).href);
}, 60_000);

afterAll(() => {
  if (built.dir) rmSync(built.dir, { recursive: true, force: true });
});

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

describe('built package entry identity (RM-465)', () => {
  it('shares the root theme context with glide-sheet', async () => {
    const r = render(
      React.createElement(kit.ThemeScope, {
        mode: 'dark',
        accent: 'emerald',
        surface: 'accent',
        children: React.createElement(sheet.GlideSheet, {
          columns: [{ key: 'a', label: 'A', width: 120 }],
          rows: [{ a: 'x' }],
          getCellContent: () => sheet.textCell('x'),
          onCommit: () => {},
          editableKeys: new Set<string>(),
        }),
      }),
    );
    await r.mount();
    const el = r.container.querySelector('[data-glide-sheet]') as HTMLElement | null;
    expect(el?.getAttribute('data-glide-sheet')).toBe('dark');
    expect(el?.style.getPropertyValue('--glide-dom-accent')).toBe('#059669');
    await r.unmount();
  });

  it('keeps the table section header band on the same canvas header theme', async () => {
    const overrides = { bgHeader: '#101010' };
    const r = render(
      React.createElement(kit.ThemeScope, {
        mode: 'light',
        accent: 'emerald',
        surface: 'accent',
        children: React.createElement(sheet.GlideTableSection, {
          testId: 'section',
          themeOverrides: overrides,
          header: { start: React.createElement('span', null, 'Head') },
          children: React.createElement(sheet.GlideSheet, {
            columns: [{ key: 'a', label: 'A', width: 120 }],
            rows: [{ a: 'x' }],
            getCellContent: () => sheet.textCell('x'),
            onCommit: () => {},
            editableKeys: new Set<string>(),
            themeOverrides: overrides,
          }),
        }),
      }),
    );
    await r.mount();
    const section = r.container.querySelector('[data-testid="section"]') as HTMLElement;
    const sheetEl = r.container.querySelector('[data-glide-sheet]') as HTMLElement;
    const band = section.querySelector('[data-glide-table-section-band="header"]') as HTMLElement;
    expect(section.style.getPropertyValue('--glide-header-bg')).toBe('#101010');
    expect(sheetEl.style.getPropertyValue('--glide-header-bg')).toBe('#101010');
    expect(band.className).toContain('bg-[var(--glide-header-bg)]');
    // A dark header background on a light scope gets dark control tokens.
    expect(band.getAttribute('data-mode')).toBe('dark');
    expect(kit.glideHeaderChrome('light').bgHeader).toBe('#ffffff');
    expect(kit.glideHeaderChrome('dark').bgHeader).toBe('#27272a');
    await r.unmount();
  });

  it('shares the root popout document context with glide-sheet', async () => {
    const popoutDocument = document.implementation.createHTMLDocument('popout');
    const popoutWindow = { document: popoutDocument } as unknown as Window;
    const r = render(
      React.createElement(kit.PopoutWindowContext.Provider, {
        value: popoutWindow,
        children: React.createElement(sheet.GlideSheet, {
          columns: [{ key: 'a', label: 'A', width: 120 }],
          rows: [{ a: 'x' }],
          getCellContent: () => sheet.textCell('x'),
          onCommit: () => {},
          editableKeys: new Set<string>(),
        }),
      }),
    );
    await r.mount();
    expect(popoutDocument.querySelectorAll('[data-glide-overlay-layer]')).toHaveLength(1);
    expect(document.querySelectorAll('[data-glide-overlay-layer]')).toHaveLength(0);
    await r.unmount();
    expect(popoutDocument.querySelectorAll('[data-glide-overlay-layer]')).toHaveLength(0);
  });

  it('exports the shared overlay geometry helpers from the root entry', () => {
    expect(typeof kit.overlayOriginFromRect).toBe('function');
    expect(typeof kit.overlaySpaceFromRect).toBe('function');
    expect(typeof kit.localOverlayPoint).toBe('function');
    expect(typeof kit.overlayViewportPoint).toBe('function');
    expect(typeof kit.readOverlayOrigin).toBe('function');
    expect(typeof kit.useOverlayOrigin).toBe('function');
    expect(typeof kit.overlayLocalPoint).toBe('function');
    expect(typeof kit.readOverlaySpace).toBe('function');
    expect(typeof kit.useOverlaySpace).toBe('function');
    expect(typeof kit.localOverlayViewportBox).toBe('function');
    expect(typeof kit.readFixedOrigin).toBe('function');
    expect(typeof kit.clientRectsAreVisualRelative).toBe('function');
    expect(typeof kit.useFloatingSurface).toBe('function');
    expect(typeof kit.createLocalPlatform).toBe('function');
    expect(typeof kit.FloatingEngineProvider).toBe('function');
    expect(typeof kit.getFloatingLayer).toBe('function');
    expect(typeof kit.measureFloatingSpace).toBe('function');
    expect(kit.overlayOriginFromRect({ left: 120, top: 70 }, 5, 3)).toEqual({ x: 125, y: 73 });
    expect(kit.overlaySpaceFromRect({ left: 0, top: 0, width: 125, height: 125 })).toEqual({ origin: { x: 0, y: 0 }, scale: { x: 1.25, y: 1.25 } });
    expect(kit.localOverlayPoint({ x: 563, y: 224 }, { x: 120, y: 70 })).toEqual({ x: 443, y: 154 });
    expect(kit.localOverlayPoint({ x: 563, y: 224 }, { x: 120, y: 70 }, { x: 2, y: 2 })).toEqual({ x: 221.5, y: 77 });
    expect(kit.overlayViewportPoint({ x: 221.5, y: 77 }, { x: 120, y: 70 }, { x: 2, y: 2 })).toEqual({ x: 563, y: 224 });
    expect(kit.overlayLocalPoint({ x: 10, y: 20 }, null)).toEqual({ x: 10, y: 20 });
  });

  it('shares the root coarse-device state with glide-sheet', async () => {
    kit.setCoarseScale(0);
    const r = render(
      React.createElement(sheet.RowDisclosureButton, { expanded: false, controlsId: 'd', label: 'Detail', onToggle: () => {} }),
    );
    await r.mount();
    const button = () => r.container.querySelector('button') as HTMLButtonElement;
    expect(button().style.width).toBe('20px');
    await act(async () => { kit.setCoarseScale(1); });
    expect(button().style.width).toBe('36px');
    await r.unmount();
    kit.setCoarseScale(0.5);
  });

  it.each(['js', 'cjs'])('keeps Glide external, out of the root graph and shared with glide-sheet (%s)', (ext) => {
    const rootGraph = importsOf(join(built.dir, `index.${ext}`));
    expect(rootGraph.external.has('@glideapps/glide-data-grid')).toBe(false);
    for (const file of rootGraph.files) {
      expect(readFileSync(file, 'utf8'), relative(built.dir, file)).not.toContain('@glideapps/glide-data-grid');
    }

    const sheetGraph = importsOf(join(built.dir, `glide-sheet.${ext}`));
    expect(sheetGraph.external.has('@glideapps/glide-data-grid')).toBe(true);
    // Both entries import at least one common local chunk (the shared runtime).
    const shared = [...rootGraph.local].filter(file => sheetGraph.local.has(file));
    expect(shared.length).toBeGreaterThan(0);
  });
});

function importsOf(entry: string): { files: Set<string>; local: Set<string>; external: Set<string> } {
  const files = new Set<string>();
  const local = new Set<string>();
  const external = new Set<string>();
  const queue = [resolve(entry)];
  while (queue.length > 0) {
    const file = queue.pop()!;
    if (files.has(file)) continue;
    files.add(file);
    const code = readFileSync(file, 'utf8');
    const specifier = /(?:from\s+|require\s*\(\s*|import\s*\(\s*)["']([^"']+)["']/g;
    for (const match of code.matchAll(specifier)) {
      const spec = match[1];
      if (spec.startsWith('.')) {
        const next = resolve(dirname(file), spec);
        local.add(next);
        queue.push(next);
      } else {
        external.add(spec);
      }
    }
  }
  return { files, local, external };
}
