import { describe, expect, it } from 'vitest';

// @ts-expect-error Vendored JS helper has no declaration file in the kit TS graph.
import { GLIDE_FLASH_DIRECT_TTL_MS, GLIDE_FLASH_MAX_ANCHORS, GLIDE_FLASH_STAGGER_MS, createFlashOnChangeController, flashCellValueKey, flashColumnKey, flashDurationForCount, pickFlashAnchors, planFlashOnChangeWaves } from '../../vendor/glide-data-grid/dist/esm/data-editor/flash-on-change.js';

function text(value: string, extra: Record<string, unknown> = {}) {
  return { kind: 'text', allowOverlay: true, data: value, displayData: value, ...extra };
}

function customField(value: string, extra: Record<string, unknown> = {}) {
  return {
    kind: 'custom',
    allowOverlay: true,
    readonly: false,
    data: {
      kind: 'kit-action-field',
      value,
      displayValue: value,
      action: { icon: 'info', label: 'Details' },
      ...extra,
    },
  };
}

function harness(opts: { reducedMotion?: boolean; directTtlMs?: number } = {}) {
  let clock = 1_000;
  let nextTimer = 1;
  const timers = new Map<number, { at: number; fn: () => void }>();
  const microtasks: Array<() => void> = [];
  const waves: Array<Array<{ row: number; col: number }>> = [];
  const controller = createFlashOnChangeController({
    reducedMotion: opts.reducedMotion ?? false,
    directTtlMs: opts.directTtlMs,
    now: () => clock,
    setTimer: (fn: () => void, ms: number) => {
      const id = nextTimer++;
      timers.set(id, { at: clock + ms, fn });
      return id;
    },
    clearTimer: (id: number) => { timers.delete(id); },
    scheduleMicrotask: (fn: () => void) => { microtasks.push(fn); },
    onWave: (cells: Array<{ row: number; col: number }>) => {
      waves.push(cells.map(cell => ({ ...cell })));
    },
  });
  const advance = (ms: number) => {
    clock += ms;
    let fired = true;
    while (fired) {
      fired = false;
      for (const [id, timer] of [...timers]) {
        if (timer.at <= clock) {
          timers.delete(id);
          timer.fn();
          fired = true;
        }
      }
    }
  };
  const flushMicrotasks = () => {
    while (microtasks.length > 0) {
      const fn = microtasks.shift();
      fn?.();
    }
  };
  return {
    controller,
    waves,
    timers,
    advance,
    flushMicrotasks,
    now: () => clock,
    observe: (row: number, col: number, rowKey: string, colKey: string, cell: unknown) =>
      controller.observe({ row, col, rowKey, colKey, cell }),
  };
}

describe('native flash-on-change value signatures', () => {
  it('ignores flash/action/focus transient fields on custom action-field cells', () => {
    const base = customField('Line');
    const hover = customField('Line', {
      action: undefined,
      actionFocus: { activeIndex: 0, focused: true },
    });
    const toneHover = customField('Line', {
      tone: 'danger',
      hoverBg: 'rgba(0,0,0,.1)',
    });
    expect(flashCellValueKey(base)).toBe(flashCellValueKey(hover));
    expect(flashCellValueKey(base)).toBe(flashCellValueKey(toneHover));
    expect(flashCellValueKey(customField('Line 2'))).not.toBe(flashCellValueKey(base));
  });

  it('uses displayed values (displayData/displayValue override raw data)', () => {
    expect(flashCellValueKey(text('A'))).toBe(flashCellValueKey(text('A', { displayData: 'A' })));
    expect(flashCellValueKey({ kind: 'text', data: 'raw', displayData: 'shown' }))
      .toBe(flashCellValueKey({ kind: 'text', data: 'raw-2', displayData: 'shown' }));
    expect(flashCellValueKey({ kind: 'text', data: 'raw', displayData: 'shown' }))
      .not.toBe(flashCellValueKey({ kind: 'text', data: 'raw', displayData: 'shown-2' }));
    const custom = { kind: 'custom', data: { kind: 'kit-picker', value: 'Shown', seedValue: 'id-1' } };
    expect(flashCellValueKey(custom)).not.toBe(flashCellValueKey({
      ...custom,
      data: { kind: 'kit-picker', value: 'Changed', seedValue: 'id-1' },
    }));
    const action = { kind: 'custom', glideRole: 'action', data: { kind: 'kit-glyph', label: 'Delete' } };
    expect(flashCellValueKey(action)).toBeNull();
    expect(flashCellValueKey({ kind: 'loading', allowOverlay: false })).toBeNull();
  });

  it('uses explicit column ids, otherwise falls back to the index (never titles)', () => {
    const cols = [
      { id: 'col-b', title: 'Date' },
      { title: 'Date' },
      { title: 'Date' },
      { id: '', title: '日期' },
      { title: '日期' },
    ];
    expect(flashColumnKey(cols, 0)).toBe('col-b');
    // Duplicate / translated titles collide if used as identity; indices stay distinct.
    expect(flashColumnKey(cols, 1)).toBe('1');
    expect(flashColumnKey(cols, 2)).toBe('2');
    expect(flashColumnKey(cols, 3)).toBe('3');
    expect(flashColumnKey(cols, 4)).toBe('4');
    expect(new Set([1, 2, 3, 4].map(i => flashColumnKey(cols, i))).size).toBe(4);
    // Reorder keeps explicit ids stable for the same logical columns.
    expect(flashColumnKey([{ id: 'col-a', title: 'A' }, { id: 'col-b', title: 'B' }], 1)).toBe('col-b');
  });

  it('never walks custom React nodes / records / large arrays / cyclic metadata', () => {
    let getterHits = 0;
    const hostileMetadata = {};
    Object.defineProperty(hostileMetadata, 'explode', {
      enumerable: true,
      get() { getterHits += 1; throw new Error('custom metadata was walked'); },
    });
    const hugeList = new Array(50_000).fill('x');
    const cyclic: Record<string, unknown> = { kind: 'unknown' };
    cyclic.self = cyclic;
    cyclic.list = hugeList;

    // Visible value present: payload metadata, cycles and arrays are never read.
    const withDisplay = {
      kind: 'custom',
      data: { kind: 'unknown', displayValue: 'Shown', meta: hostileMetadata, cyclic, hugeList },
    };
    const withDisplayChangedMeta = {
      kind: 'custom',
      data: {
        kind: 'unknown',
        displayValue: 'Shown',
        meta: { extra: hugeList },
        cyclic: { ...cyclic, extra: { deep: hugeList } },
        hugeList: [...hugeList, 'y'],
      },
    };
    expect(flashCellValueKey(withDisplay)).toBe(flashCellValueKey(withDisplayChangedMeta));
    expect(flashCellValueKey({ ...withDisplay, data: { ...withDisplay.data, displayValue: 'Changed' } }))
      .not.toBe(flashCellValueKey(withDisplay));

    // Primitive value fallback also skips metadata / accessors / arrays.
    const withValue = { kind: 'custom', data: { kind: 'unknown', value: '42', meta: hostileMetadata, cyclic } };
    const withValueChangedMeta = { kind: 'custom', data: { kind: 'unknown', value: '42', meta: cyclic, cyclic: hostileMetadata } };
    expect(flashCellValueKey(withValue)).toBe(flashCellValueKey(withValueChangedMeta));

    // copyData fallback when custom data has no displayValue/value.
    const withCopy = { kind: 'custom', copyData: 'Badge', data: { kind: 'badge', meta: hostileMetadata, cyclic } };
    expect(flashCellValueKey(withCopy)).toBe(flashCellValueKey({
      kind: 'custom', copyData: 'Badge', data: { kind: 'badge', meta: { other: hugeList }, cyclic },
    }));
    expect(flashCellValueKey({ ...withCopy, copyData: 'Badge 2' }))
      .not.toBe(flashCellValueKey(withCopy));

    // Unknown custom with no visible value: bounded top-level primitive projection
    // only; cyclic / nested records and accessors never recurse or throw.
    const unknownA = { kind: 'custom', data: { kind: 'mystery', label: 'Alpha', meta: cyclic, list: hugeList, explode: hostileMetadata } };
    const unknownB = {
      kind: 'custom',
      data: { kind: 'mystery', label: 'Alpha', meta: { changed: hugeList }, list: [1, 2, 3, 4, 5], nested: hostileMetadata },
    };
    expect(flashCellValueKey(unknownA)).toBe(flashCellValueKey(unknownB));
    expect(flashCellValueKey({ kind: 'custom', data: { ...unknownA.data, label: 'Beta' } }))
      .not.toBe(flashCellValueKey(unknownA));

    const accessorA = { kind: 'custom', data: { kind: 'mystery', label: 'Alpha', meta: cyclic } };
    Object.defineProperty(accessorA.data, 'boom', {
      enumerable: true,
      get() { getterHits += 1; throw new Error('accessor walked'); },
    });
    const accessorB = { kind: 'custom', data: { kind: 'mystery', label: 'Alpha', meta: { changed: hugeList } } };
    Object.defineProperty(accessorB.data, 'boom', {
      enumerable: true,
      get() { getterHits += 1; throw new Error('accessor walked'); },
    });
    expect(flashCellValueKey(accessorA)).toBe(flashCellValueKey(accessorB));
    expect(getterHits).toBe(0);
  });

  it('bounds direct anchors on a large paste', () => {
    const pasted = Array.from({ length: 10_000 }, (_, i) => ({
      row: Math.floor(i / 100),
      col: i % 100,
      rowKey: `r${Math.floor(i / 100)}`,
      colKey: `c${i % 100}`,
    }));
    const anchors = pickFlashAnchors(pasted);
    expect(anchors.length).toBeLessThanOrEqual(GLIDE_FLASH_MAX_ANCHORS);
    expect(anchors.length).toBeGreaterThan(0);
    // Four unique corners for a large block.
    expect(anchors).toEqual([
      { row: 0, col: 0 },
      { row: 0, col: 99 },
      { row: 99, col: 0 },
      { row: 99, col: 99 },
    ]);
  });
});

describe('native flash cadence', () => {
  it('mirrors the glideFlash stagger + duration ramp and reduced-motion collapse', () => {
    const entries = Array.from({ length: 4 }, (_, i) => ({
      key: `k${i}`, row: 0, col: i, version: 1,
    }));
    const steps = planFlashOnChangeWaves(entries, { reducedMotion: false });
    expect(steps.map((s: { delay: number }) => s.delay)).toEqual([
      0,
      GLIDE_FLASH_STAGGER_MS,
      Math.round(GLIDE_FLASH_STAGGER_MS + GLIDE_FLASH_STAGGER_MS * 0.78),
      Math.round(GLIDE_FLASH_STAGGER_MS + GLIDE_FLASH_STAGGER_MS * 0.78 + GLIDE_FLASH_STAGGER_MS * 0.78 ** 2),
    ]);
    expect(steps.flatMap((s: { entries: unknown[] }) => s.entries)).toHaveLength(4);
    expect(planFlashOnChangeWaves(entries, { reducedMotion: true })).toEqual([
      { delay: 0, entries },
    ]);
    expect(flashDurationForCount(1)).toBe(640);
    expect(flashDurationForCount(3)).toBe(700);
    expect(flashDurationForCount(50)).toBe(1030);
  });
});

describe('native flash-on-change controller', () => {
  it('seeds the mount baseline with no flash and ignores hover/selection-only changes', () => {
    const h = harness();
    const initial = h.observe(0, 0, 'r0', 'a', customField('Line'));
    expect(initial.lastUpdated).toBeUndefined();
    expect(h.waves).toEqual([]);
    h.observe(0, 0, 'r0', 'a', customField('Line', {
      action: undefined,
      actionFocus: { activeIndex: 0, focused: true },
      tone: 'danger',
      hoverBg: 'rgba(0,0,0,.1)',
    }));
    h.flushMicrotasks();
    expect(h.waves).toEqual([]);
    expect(h.timers.size).toBe(0);
  });

  it('flashes external/derived changes staggered and expires the stamp after the fade', () => {
    const h = harness();
    h.observe(0, 0, 'r0', 'a', text('A'));
    h.observe(0, 1, 'r0', 'b', text('B'));
    h.observe(1, 0, 'r1', 'a', text('C'));

    h.observe(0, 0, 'r0', 'a', text('A2'));
    h.observe(0, 1, 'r0', 'b', text('B'));
    h.observe(1, 0, 'r1', 'a', text('C2'));
    h.flushMicrotasks();

    expect(h.waves).toEqual([[{ row: 0, col: 0 }]]);
    const stamped = h.observe(0, 0, 'r0', 'a', text('A2'));
    expect(stamped.lastUpdated).toBe(1_000);
    expect(stamped.flashDuration).toBe(670);
    expect(h.observe(0, 0, 'r0', 'a', text('A2')).lastUpdated).toBe(1_000);

    h.advance(GLIDE_FLASH_STAGGER_MS);
    expect(h.waves).toEqual([
      [{ row: 0, col: 0 }],
      [{ row: 1, col: 0 }],
    ]);
    expect(h.observe(1, 0, 'r1', 'a', text('C2')).lastUpdated).toBe(1_060);

    h.advance(1_210);
    expect(h.observe(0, 0, 'r0', 'a', text('A2')).lastUpdated).toBeUndefined();
    expect(h.observe(1, 0, 'r1', 'a', text('C2')).lastUpdated).toBeUndefined();
  });

  it('marks every changed cell immediately under reduced motion', () => {
    const h = harness({ reducedMotion: true });
    h.observe(0, 0, 'r0', 'a', text('A'));
    h.observe(0, 1, 'r0', 'b', text('B'));
    h.observe(1, 0, 'r1', 'a', text('C'));
    h.observe(0, 0, 'r0', 'a', text('A2'));
    h.observe(0, 1, 'r0', 'b', text('B2'));
    h.observe(1, 0, 'r1', 'a', text('C2'));
    h.flushMicrotasks();
    expect(h.waves).toEqual([[
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 1, col: 0 },
    ]]);
    expect(h.observe(0, 1, 'r0', 'b', text('B2')).lastUpdated).toBe(1_000);
  });

  it('excludes the direct user-edit cell and orders related changes from it', () => {
    const h = harness();
    h.observe(0, 0, 'r0', 'a', text('A'));
    h.observe(0, 1, 'r0', 'b', text('B'));
    h.observe(1, 1, 'r1', 'b', text('D'));

    h.controller.markDirect({ row: 0, col: 0, rowKey: 'r0', colKey: 'a' });
    h.observe(0, 0, 'r0', 'a', text('A direct'));
    h.observe(1, 1, 'r1', 'b', text('D2'));
    h.observe(0, 1, 'r0', 'b', text('B2'));
    h.flushMicrotasks();

    expect(h.waves).toEqual([[{ row: 0, col: 1 }]]);
    expect(h.observe(0, 0, 'r0', 'a', text('A direct')).lastUpdated).toBeUndefined();
    h.advance(GLIDE_FLASH_STAGGER_MS);
    expect(h.waves).toEqual([
      [{ row: 0, col: 1 }],
      [{ row: 1, col: 1 }],
    ]);

    // A later external change to the formerly direct cell flashes normally.
    h.observe(0, 0, 'r0', 'a', text('A external'));
    h.flushMicrotasks();
    expect(h.observe(0, 0, 'r0', 'a', text('A external')).lastUpdated).toBe(1_060);
  });

  it('lets an explicit host lastUpdated win without double-stamping', () => {
    const h = harness();
    h.observe(0, 0, 'r0', 'a', text('A'));
    const explicit = text('A host', { lastUpdated: 333, flashDuration: 500 });
    expect(h.observe(0, 0, 'r0', 'a', explicit)).toBe(explicit);
    expect(h.observe(0, 0, 'r0', 'a', text('A host'))).toEqual(text('A host'));
    h.flushMicrotasks();
    expect(h.waves).toEqual([]);

    // A native flash is cancelled when the host stamps explicitly.
    h.observe(0, 0, 'r0', 'a', text('A native'));
    h.flushMicrotasks();
    expect(h.observe(0, 0, 'r0', 'a', text('A native')).lastUpdated).toBe(1_000);
    const explicitAgain = text('A native', { lastUpdated: 777 });
    expect(h.observe(0, 0, 'r0', 'a', explicitAgain)).toBe(explicitAgain);
    expect(h.observe(0, 0, 'r0', 'a', text('A native')).lastUpdated).toBeUndefined();
  });

  it('does not flash reordered rows/columns with stable keys', () => {
    const h = harness();
    h.observe(0, 0, 'r0', 'a', text('A'));
    h.observe(0, 1, 'r0', 'b', text('B'));
    // Same logical cells move under new visual positions.
    h.observe(1, 0, 'r0', 'a', text('A'));
    h.observe(1, 1, 'r0', 'b', text('B'));
    h.flushMicrotasks();
    expect(h.waves).toEqual([]);
  });

  it('clears the baseline and pending waves on viewport changes (scroll safe)', () => {
    const h = harness();
    h.observe(0, 0, 'r0', 'a', text('A'));
    h.observe(0, 1, 'r0', 'b', text('B'));

    // Pending microtask/batch is dropped by a viewport change.
    h.observe(0, 0, 'r0', 'a', text('A changed while visible'));
    h.controller.clearViewport();
    h.flushMicrotasks();
    expect(h.waves).toEqual([]);
    // Re-entering the same key seeds a fresh baseline (no offscreen flash).
    expect(h.observe(0, 0, 'r0', 'a', text('A changed while visible')).lastUpdated).toBeUndefined();
    expect(h.waves).toEqual([]);

    // A delayed wave is skipped when scrolling happens before its timer fires.
    h.observe(0, 0, 'r0', 'a', text('A2'));
    h.observe(0, 1, 'r0', 'b', text('B2'));
    h.flushMicrotasks();
    expect(h.waves).toEqual([[{ row: 0, col: 0 }]]);
    h.controller.clearViewport();
    h.advance(200);
    expect(h.waves).toEqual([[{ row: 0, col: 0 }]]);
  });

  it('keeps large paste exclusions and related flashes linear with bounded anchors', () => {
    const h = harness();
    h.observe(0, 0, 'r0', 'a', text('A'));
    h.observe(0, 1, 'r0', 'b', text('B'));
    h.observe(0, 2, 'r0', 'c', text('C'));
    const pasted = [
      { row: 0, col: 0, rowKey: 'r0', colKey: 'a' },
      { row: 0, col: 1, rowKey: 'r0', colKey: 'b' },
      ...Array.from({ length: 5_000 }, (_, i) => ({
        row: Math.floor(i / 50) + 1,
        col: i % 50,
        rowKey: `r${Math.floor(i / 50) + 1}`,
        colKey: `c${i % 50}`,
      })),
    ];
    h.controller.markDirectBatch(pasted);
    // One batch cleanup timer, not one timer per pasted cell.
    expect(h.timers.size).toBe(1);
    h.observe(0, 0, 'r0', 'a', text('A paste'));
    h.observe(0, 1, 'r0', 'b', text('B paste'));
    h.observe(0, 2, 'r0', 'c', text('C derived'));
    h.flushMicrotasks();
    expect(h.waves).toEqual([[{ row: 0, col: 2 }]]);
    expect(h.observe(0, 0, 'r0', 'a', text('A paste')).lastUpdated).toBeUndefined();
    expect(h.observe(0, 1, 'r0', 'b', text('B paste')).lastUpdated).toBeUndefined();
    expect(h.observe(0, 2, 'r0', 'c', text('C derived')).lastUpdated).toBe(1_000);
  });

  it('expires stale direct exclusions and cleans up timers on dispose', () => {
    const h = harness();
    h.observe(0, 0, 'r0', 'a', text('A'));
    h.controller.markDirect({ row: 0, col: 0, rowKey: 'r0', colKey: 'a' });
    h.advance(GLIDE_FLASH_DIRECT_TTL_MS + 1);
    h.observe(0, 0, 'r0', 'a', text('A external'));
    h.flushMicrotasks();
    expect(h.waves).toEqual([[{ row: 0, col: 0 }]]);

    h.observe(0, 1, 'r0', 'b', text('B'));
    h.observe(0, 1, 'r0', 'b', text('B2'));
    h.flushMicrotasks();
    expect(h.timers.size).toBeGreaterThan(0);
    h.controller.dispose();
    expect(h.timers.size).toBe(0);
    const after = h.observe(0, 1, 'r0', 'b', text('B3'));
    expect(after.lastUpdated).toBeUndefined();
    h.advance(1_500);
    expect(h.waves).toHaveLength(2);
  });
});
