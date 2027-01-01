// @vitest-environment jsdom
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import type { GlideSheetApi, GlideSheetProps } from '../glide/GlideSheet';
import type { GlideSheetEdit } from '../glide/types';

vi.hoisted(() => {
  const w = globalThis.window as (Window & typeof globalThis) | undefined;
  if (w && typeof w.matchMedia !== 'function') {
    w.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof w.matchMedia;
  }
});

let GlideSheet: typeof import('../glide/GlideSheet').GlideSheet;
let textCell: typeof import('../glide/cells').textCell;
let kitPickerCell: typeof import('../glide/controlCells').kitPickerCell;
let kitActionFieldCell: typeof import('../glide/controlCells').kitActionFieldCell;
let setupDone = false;

const original = {
  getContext: HTMLCanvasElement.prototype.getContext,
  offsetWidth: Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth'),
  offsetHeight: Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight'),
  clientWidth: Object.getOwnPropertyDescriptor(Element.prototype, 'clientWidth'),
  clientHeight: Object.getOwnPropertyDescriptor(Element.prototype, 'clientHeight'),
  matchMedia: window.matchMedia,
  resizeObserver: (window as unknown as { ResizeObserver?: unknown }).ResizeObserver,
  raf: window.requestAnimationFrame,
  caf: window.cancelAnimationFrame,
};

class ResizeObserverStub {
  private cb: ResizeObserverCallback;
  constructor(cb: ResizeObserverCallback) { this.cb = cb; }
  observe(el: Element) {
    this.cb([{
      target: el,
      contentRect: {
        width: 420, height: 300, top: 0, left: 0, right: 420, bottom: 300, x: 0, y: 0,
        toJSON: () => ({}),
      },
    } as ResizeObserverEntry], this as unknown as ResizeObserver);
  }
  unobserve() {}
  disconnect() {}
}

function fakeCtx(canvas: HTMLCanvasElement) {
  const base: Record<PropertyKey, unknown> = {
    canvas,
    measureText: () => ({
      width: 10,
      actualBoundingBoxAscent: 6,
      actualBoundingBoxDescent: 2,
    }),
  };
  return new Proxy(base, {
    get(target, prop) {
      if (prop in target) return target[prop];
      return () => undefined;
    },
    set(target, prop, value) {
      target[prop] = value;
      return true;
    },
  });
}

afterEach(() => {
  document.body.innerHTML = '';
});

afterAll(() => {
  HTMLCanvasElement.prototype.getContext = original.getContext;
  if (original.offsetWidth) Object.defineProperty(HTMLElement.prototype, 'offsetWidth', original.offsetWidth);
  if (original.offsetHeight) Object.defineProperty(HTMLElement.prototype, 'offsetHeight', original.offsetHeight);
  if (original.clientWidth) Object.defineProperty(Element.prototype, 'clientWidth', original.clientWidth);
  if (original.clientHeight) Object.defineProperty(Element.prototype, 'clientHeight', original.clientHeight);
  Object.defineProperty(window, 'matchMedia', { configurable: true, writable: true, value: original.matchMedia });
  (window as unknown as { ResizeObserver?: unknown }).ResizeObserver = original.resizeObserver;
  (globalThis as unknown as { ResizeObserver?: unknown }).ResizeObserver = original.resizeObserver;
  window.requestAnimationFrame = original.raf;
  window.cancelAnimationFrame = original.caf;
});

beforeEach(async () => {
  (globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
});

function textEditor(): HTMLInputElement | HTMLTextAreaElement | null {
  return document.querySelector<HTMLInputElement | HTMLTextAreaElement>(
    '[data-glide-overlay-layer] textarea, [data-glide-overlay-layer] input',
  );
}

async function ensureSetup() {
  if (setupDone) return;
  setupDone = true;
  (globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement) {
    return fakeCtx(this) as unknown as CanvasRenderingContext2D;
  } as unknown as typeof HTMLCanvasElement.prototype.getContext;
  Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, get: () => 420 });
  Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { configurable: true, get: () => 300 });
  Object.defineProperty(Element.prototype, 'clientWidth', { configurable: true, get: () => 420 });
  Object.defineProperty(Element.prototype, 'clientHeight', { configurable: true, get: () => 300 });
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
  (window as any).ResizeObserver = ResizeObserverStub;
  (globalThis as any).ResizeObserver = ResizeObserverStub;
  window.requestAnimationFrame = (() => 1) as typeof window.requestAnimationFrame;
  window.cancelAnimationFrame = (() => {}) as typeof window.cancelAnimationFrame;
  ({ GlideSheet } = await import('../glide/GlideSheet'));
  ({ textCell } = await import('../glide/cells'));
  ({ kitPickerCell, kitActionFieldCell } = await import('../glide/controlCells'));
}

const CAST_OPTIONS = ['1. GEORGE', '1. GEORGE, 2. MARY', '2. MARY', '3. UNCLE BILLY'];

function pickerSheet(onCommit: (edits: GlideSheetEdit[]) => void, value = '1. GEORGE, 2. MARY') {
  const rows = [{ cast: value, note: 'Scene note' }];
  const props: GlideSheetProps = {
    columns: [
      { key: 'cast', label: 'Cast', width: 180 },
      { key: 'note', label: 'Note', width: 180 },
    ],
    rows,
    editableKeys: new Set(['cast', 'note']),
    rowMarkers: { kind: 'clickable-number', width: 44, startIndex: 1 },
    onCommit,
    getCellContent: (col, row) => col.key === 'cast'
      ? kitPickerCell({ value: String(row.cast ?? ''), label: 'Cast for scene 1', placeholder: '—' })
      : textCell(String(row.note ?? '')),
    getEditor: (_row, colKey) => colKey === 'cast'
      ? {
          kind: 'select',
          items: CAST_OPTIONS.map(option => ({ id: option, label: option })),
          resolveBy: 'label',
          placeholder: 'Cast…',
        }
      : undefined,
  };
  return props;
}

async function mount(node: React.ReactNode) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(React.createElement(React.StrictMode, null, node));
    await Promise.resolve();
  });
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
  return { root, container };
}

function overlayInput(): HTMLInputElement | HTMLTextAreaElement | null {
  return document.querySelector<HTMLInputElement | HTMLTextAreaElement>(
    '[data-glide-overlay-layer] [data-picker-field] input, [data-glide-overlay-layer] [data-picker-field] textarea',
  );
}

async function openImperativePicker(api: React.RefObject<GlideSheetApi | null>, row = 0, colKey = 'cast') {
  await act(async () => {
    api.current?.openCellEditor(row, colKey);
    await Promise.resolve();
  });
  await act(async () => {
    await Promise.resolve();
  });
}

async function outsideDismiss() {
  await act(async () => {
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await Promise.resolve();
  });
}

async function escapeDismiss() {
  await act(async () => {
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    await Promise.resolve();
  });
}

function setNativeValue(el: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  setter?.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('GlideSheet picker commit transaction', () => {
  it('an imperative picker dismissed untouched never commits or clears', async () => {
    await ensureSetup();
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const sheet = pickerSheet(onCommit);
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));
    expect(api.current).toBeTruthy();

    await openImperativePicker(api);
    const input = overlayInput();
    expect(input?.value).toBe('1. GEORGE, 2. MARY');

    await outsideDismiss();
    expect(onCommit).not.toHaveBeenCalled();
    expect(overlayInput()).toBeNull();

    // Reopening shows the preserved stored value.
    await openImperativePicker(api);
    expect(overlayInput()?.value).toBe('1. GEORGE, 2. MARY');
    await escapeDismiss();
    expect(onCommit).not.toHaveBeenCalled();
    expect(overlayInput()).toBeNull();

    await act(async () => { root.unmount(); });
  }, 20_000);

  it('an untouched picker Tab exits without committing its seeded cell', async () => {
    await ensureSetup();
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const sheet = pickerSheet(onCommit);
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));
    await openImperativePicker(api);
    const input = overlayInput()!;
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }));
      await Promise.resolve();
    });
    expect(onCommit).not.toHaveBeenCalled();
    expect(overlayInput()).toBeNull();
    await act(async () => { root.unmount(); });
  }, 20_000);

  it('an explicit pick still commits exactly once with the chosen value', async () => {
    await ensureSetup();
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const sheet = pickerSheet(onCommit);
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));
    await openImperativePicker(api);
    const input = overlayInput()!;
    expect(input.value).toBe('1. GEORGE, 2. MARY');
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
      await Promise.resolve();
    });
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      await Promise.resolve();
    });
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith([{ row: 0, colKey: 'cast', value: '2. MARY' }]);
    expect(overlayInput()).toBeNull();
    await act(async () => { root.unmount(); });
  }, 20_000);

  it('an edited unhandled custom cell is ignored instead of being cleared', async () => {
    await ensureSetup();
    const { GridCellKind } = await import('@glideapps/glide-data-grid');
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const opaqueCell = {
      kind: GridCellKind.Custom,
      allowOverlay: true,
      readonly: false,
      glideRole: 'editable' as const,
      copyData: 'opaque',
      data: { kind: 'opaque-test', version: 1 },
    };
    const opaqueRenderer = {
      kind: GridCellKind.Custom,
      isMatch: (cell: any) => cell?.data?.kind === 'opaque-test',
      draw: () => {},
      provideEditor: () => ({
        editor: (p: any) => React.createElement('button', {
          'data-testid': 'opaque-finish',
          onClick: () => {
            const next = { ...p.value, data: { ...p.value.data, version: 2 } };
            p.onChange(next);
            p.onFinishedEditing(next);
          },
        }, 'finish'),
      }),
    };
    const sheet: GlideSheetProps = {
      columns: [{ key: 'opaque', label: 'Opaque', width: 180 }],
      rows: [{ opaque: 'kept' }],
      editableKeys: new Set(['opaque']),
      rowMarkers: { kind: 'clickable-number', width: 44, startIndex: 1 },
      onCommit,
      customRenderers: [opaqueRenderer as any],
      getCellContent: () => opaqueCell as any,
    };
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));
    await openImperativePicker(api, 0, 'opaque');
    const finish = document.querySelector<HTMLButtonElement>('[data-testid="opaque-finish"]');
    expect(finish).toBeTruthy();
    await act(async () => {
      finish!.click();
      await Promise.resolve();
    });
    expect(onCommit).not.toHaveBeenCalled();
    expect(document.querySelector('[data-glide-overlay-layer] [data-testid="opaque-finish"]')).toBeNull();
    await act(async () => { root.unmount(); });
  }, 20_000);

  it('an explicit finish with a different payload commits even without onChange', async () => {
    await ensureSetup();
    const { GridCellKind } = await import('@glideapps/glide-data-grid');
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const opaqueCell = {
      kind: GridCellKind.Custom,
      allowOverlay: true,
      readonly: false,
      glideRole: 'editable' as const,
      copyData: 'opaque',
      data: { kind: 'opaque-direct', version: 1 },
    };
    const opaqueRenderer = {
      kind: GridCellKind.Custom,
      isMatch: (cell: any) => cell?.data?.kind === 'opaque-direct',
      draw: () => {},
      provideEditor: () => ({
        editor: (p: any) => React.createElement('button', {
          'data-testid': 'direct-finish',
          /* Fires the explicit result directly (no onChange), like commit
             cells that submit a computed payload from their own keypad. */
          onClick: () => p.onFinishedEditing({
            kind: GridCellKind.Text,
            data: 'computed',
            displayData: 'computed',
            allowOverlay: true,
          }),
        }, 'finish'),
      }),
    };
    const sheet: GlideSheetProps = {
      columns: [{ key: 'opaque', label: 'Opaque', width: 180 }],
      rows: [{ opaque: 'old' }],
      editableKeys: new Set(['opaque']),
      rowMarkers: { kind: 'clickable-number', width: 44, startIndex: 1 },
      onCommit,
      customRenderers: [opaqueRenderer as any],
      getCellContent: () => opaqueCell as any,
    };
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));
    await openImperativePicker(api, 0, 'opaque');
    const finish = document.querySelector<HTMLButtonElement>('[data-testid="direct-finish"]');
    expect(finish).toBeTruthy();
    await act(async () => {
      finish!.click();
      await Promise.resolve();
    });
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith([{ row: 0, colKey: 'opaque', value: 'computed' }]);
    await act(async () => { root.unmount(); });
  }, 20_000);

  it('a controlled custom clear still commits its empty payload', async () => {
    await ensureSetup();
    const { GridCellKind } = await import('@glideapps/glide-data-grid');
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const opaqueCell = {
      kind: GridCellKind.Custom,
      allowOverlay: true,
      readonly: false,
      glideRole: 'editable' as const,
      copyData: 'opaque',
      data: { kind: 'opaque-clear', version: 1 },
    };
    const clearedCell = {
      kind: GridCellKind.Text,
      data: '',
      displayData: '',
      allowOverlay: true,
    };
    const opaqueRenderer = {
      kind: GridCellKind.Custom,
      isMatch: (cell: any) => cell?.data?.kind === 'opaque-clear',
      draw: () => {},
      provideEditor: () => ({
        editor: (p: any) => React.createElement('div', null,
          React.createElement('button', {
            'data-testid': 'controlled-clear',
            onClick: () => {
              p.onChange(clearedCell);
              p.onFinishedEditing(clearedCell);
            },
          }, 'clear'),
          React.createElement('button', {
            'data-testid': 'direct-clear',
            onClick: () => p.onFinishedEditing(clearedCell),
          }, 'direct clear')),
      }),
    };
    const sheet: GlideSheetProps = {
      columns: [{ key: 'opaque', label: 'Opaque', width: 180 }],
      rows: [{ opaque: 'kept' }],
      editableKeys: new Set(['opaque']),
      rowMarkers: { kind: 'clickable-number', width: 44, startIndex: 1 },
      onCommit,
      customRenderers: [opaqueRenderer as any],
      getCellContent: () => opaqueCell as any,
    };
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));

    await openImperativePicker(api, 0, 'opaque');
    await act(async () => {
      document.querySelector<HTMLButtonElement>('[data-testid="controlled-clear"]')!.click();
      await Promise.resolve();
    });
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenLastCalledWith([{ row: 0, colKey: 'opaque', value: '' }]);

    await openImperativePicker(api, 0, 'opaque');
    await act(async () => {
      document.querySelector<HTMLButtonElement>('[data-testid="direct-clear"]')!.click();
      await Promise.resolve();
    });
    expect(onCommit).toHaveBeenCalledTimes(2);
    expect(onCommit).toHaveBeenLastCalledWith([{ row: 0, colKey: 'opaque', value: '' }]);
    await act(async () => { root.unmount(); });
  }, 20_000);

  it.each(['search', 'select-only'] as const)('a %s typed opening key that restores the stored value cannot cause an unchanged commit', async (mode) => {
    await ensureSetup();
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const sheet: GlideSheetProps = {
      columns: [{ key: 'code', label: 'Code', width: 160 }],
      rows: [{ code: 'INT' }],
      editableKeys: new Set(['code']),
      rowMarkers: { kind: 'clickable-number', width: 44, startIndex: 1 },
      onCommit,
      pickerInputMode: mode,
      getCellContent: (_col, row) => textCell(String(row.code ?? '')),
      getEditor: (_row, colKey) => colKey === 'code'
        ? {
            kind: 'select',
            items: [{ id: 'INT', label: 'INT' }, { id: 'EXT', label: 'EXT' }],
            resolveBy: 'label',
            placeholder: 'Mode…',
          }
        : undefined,
    };
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));
    await act(async () => {
      api.current?.selectCell(0, 'code');
      await Promise.resolve();
    });
    const canvas = document.querySelector<HTMLCanvasElement>('canvas[data-testid="data-grid-canvas"]');
    expect(canvas).toBeTruthy();
    await act(async () => {
      canvas!.focus();
      canvas!.dispatchEvent(new KeyboardEvent('keydown', { key: 'E', bubbles: true, cancelable: true }));
      await Promise.resolve();
    });
    const input = overlayInput();
    expect(input?.value).toBe('INT');
    expect(input?.readOnly).toBe(mode === 'select-only');
    await outsideDismiss();
    expect(onCommit).not.toHaveBeenCalled();
    expect(overlayInput()).toBeNull();
    await act(async () => { root.unmount(); });
  }, 20_000);

  it('action-field select in search mode: a typed opening key searches without committing on dismissal', async () => {
    await ensureSetup();
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const sheet: GlideSheetProps = {
      columns: [{ key: 'cast', label: 'Cast', width: 180 }],
      rows: [{ cast: '1. GEORGE' }],
      editableKeys: new Set(['cast']),
      rowMarkers: { kind: 'clickable-number', width: 44, startIndex: 1 },
      onCommit,
      pickerInputMode: 'search',
      getCellContent: (_col, row) => kitActionFieldCell({
        value: String(row.cast ?? ''),
        action: { icon: 'info', label: 'Cast details' },
      }),
      getEditor: () => ({
        kind: 'select',
        items: CAST_OPTIONS.map(option => ({ id: option, label: option })),
        resolveBy: 'label',
        placeholder: 'Cast…',
      }),
    };
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));
    await act(async () => {
      api.current?.selectCell(0, 'cast');
      await Promise.resolve();
    });
    const canvas = document.querySelector<HTMLCanvasElement>('canvas[data-testid="data-grid-canvas"]');
    expect(canvas).toBeTruthy();
    await act(async () => {
      canvas!.focus();
      canvas!.dispatchEvent(new KeyboardEvent('keydown', { key: '2', bubbles: true, cancelable: true }));
      await Promise.resolve();
    });
    const input = overlayInput();
    expect(input?.value).toBe('1. GEORGE');
    await outsideDismiss();
    expect(onCommit).not.toHaveBeenCalled();
    expect(overlayInput()).toBeNull();

    // Reopening still shows the stored value; Escape leaves zero commits.
    await openImperativePicker(api);
    expect(overlayInput()?.value).toBe('1. GEORGE');
    await escapeDismiss();
    expect(onCommit).not.toHaveBeenCalled();
    expect(overlayInput()).toBeNull();
    await act(async () => { root.unmount(); });
  }, 20_000);

  it('action-field text editor still commits a typed opening key', async () => {
    await ensureSetup();
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const sheet: GlideSheetProps = {
      columns: [{ key: 'item', label: 'Item', width: 180 }],
      rows: [{ item: 'Old' }],
      editableKeys: new Set(['item']),
      rowMarkers: { kind: 'clickable-number', width: 44, startIndex: 1 },
      onCommit,
      pickerInputMode: 'search',
      getCellContent: (_col, row) => kitActionFieldCell({
        value: String(row.item ?? ''),
        action: { icon: 'info', label: 'Item details' },
      }),
      getEditor: () => ({ kind: 'text' }),
    };
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));
    await act(async () => {
      api.current?.selectCell(0, 'item');
      await Promise.resolve();
    });
    const canvas = document.querySelector<HTMLCanvasElement>('canvas[data-testid="data-grid-canvas"]');
    expect(canvas).toBeTruthy();
    await act(async () => {
      canvas!.focus();
      canvas!.dispatchEvent(new KeyboardEvent('keydown', { key: 'N', bubbles: true, cancelable: true }));
      await Promise.resolve();
    });
    expect(textEditor()?.value).toBe('N');
    await outsideDismiss();
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith([{ row: 0, colKey: 'item', value: 'N' }]);
    expect(overlayInput()).toBeNull();
    await act(async () => { root.unmount(); });
  }, 20_000);

  it('text cells still commit edits and explicit clears, but never untouched dismissal', async () => {
    await ensureSetup();
    const onCommit = vi.fn();
    const api: React.RefObject<GlideSheetApi | null> = React.createRef();
    const sheet = pickerSheet(onCommit);
    const { root } = await mount(React.createElement(GlideSheet, { ...sheet, apiRef: api }));

    await openImperativePicker(api, 0, 'note');
    const editor = textEditor();
    expect(editor?.value).toBe('Scene note');
    await outsideDismiss();
    expect(onCommit).not.toHaveBeenCalled();

    await openImperativePicker(api, 0, 'note');
    const edit = textEditor()!;
    await act(async () => {
      setNativeValue(edit, 'Changed note');
      await Promise.resolve();
    });
    await outsideDismiss();
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenLastCalledWith([{ row: 0, colKey: 'note', value: 'Changed note' }]);

    await openImperativePicker(api, 0, 'note');
    const clear = textEditor()!;
    await act(async () => {
      setNativeValue(clear, '');
      await Promise.resolve();
    });
    await outsideDismiss();
    expect(onCommit).toHaveBeenCalledTimes(2);
    expect(onCommit).toHaveBeenLastCalledWith([{ row: 0, colKey: 'note', value: '' }]);

    await act(async () => { root.unmount(); });
  }, 20_000);
});
