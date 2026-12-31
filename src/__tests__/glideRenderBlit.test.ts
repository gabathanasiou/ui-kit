// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { CompactSelection, GridCellKind } from '@glideapps/glide-data-grid';

// @ts-expect-error Vendored JS renderer has no declaration file in the kit TS graph.
import { drawGrid } from '../../vendor/glide-data-grid/dist/esm/internal/data-grid/render/data-grid-render.js';

const outlineTheme = (): any => ({
  bgCell: '#ffffff',
  bgHeader: '#f4f4f5',
  textDark: '#111111',
  textMedium: '#666666',
  textLight: '#999999',
  accentColor: '#2563eb',
  accentLight: '#dbeafe',
  borderColor: '#d4d4d8',
  horizontalBorderColor: '#d4d4d8',
  verticalBorderColor: '#d4d4d8',
  baseFontFull: '12px sans-serif',
  headerFontFull: '12px sans-serif',
  glideTableOutline: { color: '#71717a', width: 1, radius: 8, style: 'solid' },
});

function fakeCanvas(): any {
  return { width: 0, height: 0, style: {} };
}

function fakeCtx(canvas: any): any {
  const base: Record<PropertyKey, unknown> = {
    canvas,
    measureText: () => ({ width: 10, actualBoundingBoxAscent: 0, actualBoundingBoxDescent: 0 }),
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

function makeArgs(overrides: Record<string, unknown> = {}): any {
  const canvas = fakeCanvas();
  const overlay = fakeCanvas();
  const bufferA = fakeCanvas();
  const bufferB = fakeCanvas();
  const columns = [0, 1, 2].map(i => ({
    id: `c${i}`,
    title: `C${i}`,
    width: 100,
    sourceIndex: i,
    sticky: false,
  }));
  const defaultGetCellContent = vi.fn(() => ({
    kind: GridCellKind.Text,
    allowOverlay: false,
    data: 'x',
    displayData: 'x',
  }));
  const base = {
    canvasCtx: fakeCtx(canvas),
    headerCanvasCtx: fakeCtx(overlay),
    bufferACtx: fakeCtx(bufferA),
    bufferBCtx: fakeCtx(bufferB),
    width: 300,
    height: 200,
    cellXOffset: 0,
    cellYOffset: 0,
    translateX: 0,
    translateY: 0,
    mappedColumns: columns,
    enableGroups: false,
    freezeColumns: 0,
    dragAndDropState: undefined,
    theme: outlineTheme(),
    drawFocus: false,
    headerHeight: 0,
    groupHeaderHeight: 0,
    disabledRows: CompactSelection.empty(),
    rowHeight: 30,
    verticalBorder: () => true,
    isResizing: false,
    selection: {
      columns: CompactSelection.empty(),
      rows: CompactSelection.empty(),
      current: undefined,
    },
    fillHandle: false,
    freezeTrailingRows: 0,
    rows: 1,
    getGroupDetails: (name: string) => ({ name }),
    getRowThemeOverride: undefined,
    isFocused: false,
    drawHeaderCallback: undefined,
    prelightCells: undefined,
    drawCellCallback: undefined,
    highlightRegions: undefined,
    resizeCol: undefined,
    imageLoader: undefined,
    lastBlitData: { current: undefined },
    hoverValues: [],
    hyperWrapping: false,
    hoverInfo: undefined,
    spriteManager: { drawSprite: () => undefined },
    maxScaleFactor: 5,
    hasAppendRow: false,
    touchMode: false,
    enqueue: () => undefined,
    renderStateProvider: { getValue: () => undefined, setValue: () => undefined },
    getCellRenderer: () => undefined,
    overrideCursor: () => undefined,
    renderStrategy: 'single-buffer',
    damage: undefined,
    minimumCellWidth: 10,
    resizeIndicator: 'none',
    getRowDetailHeight: undefined,
    devicePixelRatio: 1,
    ...overrides,
    getCellContent: (overrides.getCellContent as any) ?? defaultGetCellContent,
  };
  return base;
}

describe('native fork blit gating', () => {
  it('forces a full redraw when the backing store was rebuilt, even with unchanged scroll args', () => {
    const args = makeArgs();
    drawGrid(args, undefined);
    const firstLast = args.lastBlitData.current;
    expect(firstLast).toBeDefined();

    // Simulate a canvas backing-store reset (browser zoom/DPR/canvas clamp):
    // the args are identical, so computeCanBlit alone would still allow a blit.
    args.canvasCtx.canvas.width = 0;

    drawGrid(args, args);

    expect(args.lastBlitData.current).not.toBe(firstLast);
  });

  it('forces a full redraw for a numeric resized-column blit in double-buffer mode', () => {
    // drawCells passes the same mutable cellIndex array to every call, so the
    // spy snapshots the queried columns itself rather than reading mock calls.
    const queries: number[][] = [];
    const args = makeArgs({
      renderStrategy: 'double-buffer',
      getCellContent: (cell: readonly [number, number]) => {
        queries.push([...cell]);
        return {
          kind: GridCellKind.Text,
          allowOverlay: false,
          data: 'x',
          displayData: 'x',
        };
      },
    });
    drawGrid(args, undefined);
    expect(queries.length).toBeGreaterThan(0);

    queries.length = 0;
    const resized = {
      ...args,
      mappedColumns: args.mappedColumns.map((col: any, i: number) => i === 2 ? { ...col, width: 120 } : col),
    };

    // Only the changed column width differs, so computeCanBlit returns 2.
    // In double-buffer mode the target is the alternate buffer; the numeric
    // branch paints only the right-hand strip, so the untouched left columns
    // must still be redrawn rather than left blank/stale.
    drawGrid(resized, args);

    const queriedCols = queries.map(cell => cell[0]);
    expect(queriedCols).toContain(0);
    expect(queriedCols).toContain(1);
    expect(queriedCols).toContain(2);
  });

  it('treats an omitted action lane as full when tinting keyboard focus', () => {
    const seen: boolean[] = [];
    const actionCell = {
      kind: GridCellKind.Custom,
      allowOverlay: false,
      readonly: true,
      glideRole: 'action',
      copyData: 'Remove',
      data: { kind: 'test-action' },
    };
    const actionRenderer = {
      kind: GridCellKind.Custom,
      isMatch: () => true,
      needsHover: false,
      draw: (drawArgs: any) => {
        seen.push(drawArgs.highlighted);
      },
    };
    const args = makeArgs({
      mappedColumns: [{ id: 'actions', title: 'Action', width: 100, sourceIndex: 0, sticky: false }],
      rows: 1,
      getCellContent: () => actionCell,
      getCellRenderer: () => actionRenderer,
      isFocused: true,
      drawFocus: true,
      selection: {
        columns: CompactSelection.empty(),
        rows: CompactSelection.empty(),
        current: {
          cell: [0, 0],
          range: { x: 0, y: 0, width: 1, height: 1 },
          rangeStack: [],
        },
      },
    });

    drawGrid(args, undefined);

    expect(seen).toContain(true);
  });
});
