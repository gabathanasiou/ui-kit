// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';

/* customCells pulls shared kit UI modules -> device.ts reads window.matchMedia
   at module load; jsdom does not implement it. */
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

import {
  ACTION_LANE,
  ACTION_LANE_GAP,
  KIT_GLYPH_ICONS,
  actionFieldCellText,
  actionFieldLaneGeometry,
  clearActionFieldCell,
  controlCellRenderers,
  isKitActionFieldCell,
  isKitGlyphCell,
  isActionFieldLaneHit,
  kitActionFieldCell,
  kitGlyphCell,
  kitGlyphGroupCell,
  kitPickerCell,
  withGlideActionFocus,
} from '../glide/controls';
import { kitCellRenderers, kitFieldCell } from '../glide/customCells';

/* Roadmap 330 — the lock/unlock glyph reuses the painted glyph + in-cell
   action lane (no fork patch). These tests pin the factory payload and the
   trailing-lane hit geometry hosts click-test against. */
describe('lock glyph + in-cell action lane', () => {
  it('publishes lock and unlock in the kit glyph icon set', () => {
    expect(KIT_GLYPH_ICONS).toContain('lock');
    expect(KIT_GLYPH_ICONS).toContain('unlock');
  });

  it('builds a painted lock glyph cell with its accessible label', () => {
    const onActivate = vi.fn();
    const cell = kitGlyphCell({ icon: 'lock', label: 'Unlock Board ID', tone: 'neutral', onActivate });
    expect(isKitGlyphCell(cell)).toBe(true);
    expect(cell.data.icon).toBe('lock');
    expect(cell.data.label).toBe('Unlock Board ID');
    expect(cell.copyData).toBe('Unlock Board ID');
    expect(cell.glideRole).toBe('action');
    cell.data.onActivate?.();
    expect(onActivate).toHaveBeenCalledTimes(1);
  });

  it('puts a lock toggle in the editable action-field lane: body edits, trailing lane toggles', () => {
    const onToggle = vi.fn();
    const cell = kitActionFieldCell({
      value: '12',
      align: 'center',
      action: { icon: 'unlock', label: 'Lock Board ID', tone: 'neutral', onActivate: onToggle },
    });
    expect(isKitActionFieldCell(cell)).toBe(true);
    expect(cell.data.action?.icon).toBe('unlock');
    expect(cell.copyData).toBe('12');
    expect(actionFieldCellText(cell)).toBe('12');
    // Column width 92: the 24px trailing lane owns x 68..92; text body x < 68 edits.
    const width = 92;
    expect(isActionFieldLaneHit(width - ACTION_LANE, width, ACTION_LANE, 'trailing', 0)).toBe(true);
    expect(isActionFieldLaneHit(width - 4, width, ACTION_LANE, 'trailing', 0)).toBe(true);
    expect(isActionFieldLaneHit(width - ACTION_LANE - 1, width, ACTION_LANE, 'trailing', 0)).toBe(false);
    expect(isActionFieldLaneHit(12, width, ACTION_LANE, 'trailing', 0)).toBe(false);
    // Backspace/Delete clears the text but keeps the lock action.
    const cleared = clearActionFieldCell(cell);
    expect(actionFieldCellText(cleared)).toBe('');
    expect(cleared.data.action?.label).toBe('Lock Board ID');
    expect(cleared.data.lane).toBe(ACTION_LANE);
  });

  it('supports the locked (lock) state glyph with a unique row label', () => {
    const cell = kitGlyphCell({ icon: 'lock', label: 'Unlock Board ID 12' });
    expect(cell.data.label).toBe('Unlock Board ID 12');
    const unlocked = kitGlyphCell({ icon: 'unlock', label: 'Lock Board ID 12' });
    expect(unlocked.data.icon).toBe('unlock');
  });
});

describe('control-cell keyboard focus under hoverMode none', () => {
  function drawControl(cell: any, highlighted: boolean, hoverX?: number) {
    const fills: number[][] = [];
    const base: Record<PropertyKey, unknown> = {
      canvas: {},
      save() {},
      restore() {},
      beginPath() {},
      closePath() {},
      moveTo() {},
      lineTo() {},
      arc() {},
      stroke() {},
      fill() {},
      fillRect(x: number, y: number, w: number, h: number) {
        fills.push([x, y, w, h]);
      },
      fillText() {},
      strokeRect() {},
      quadraticCurveTo() {},
      clip() {},
      rect() {},
      translate() {},
      rotate() {},
      scale() {},
      measureText: () => ({ width: 10 }),
    };
    const ctx = new Proxy(base, {
      get(target, prop) {
        if (prop in target) return target[prop];
        return () => undefined;
      },
      set(target, prop, value) {
        target[prop] = value;
        return true;
      },
    });
    const theme = {
      bgCell: '#ffffff',
      textDark: '#111111',
      textMedium: '#666666',
      accentColor: '#2563eb',
      baseFontFull: '12px sans-serif',
      cellHorizontalPadding: 8,
      lineHeight: 1.4,
      glideHoverMode: 'none',
    };
    const renderer: any = controlCellRenderers.find(r => (r as any).isMatch(cell));
    expect(renderer).toBeDefined();
    renderer.draw({
      ctx,
      theme,
      rect: { x: 10, y: 20, width: 200, height: 30 },
      col: 0,
      row: 0,
      highlighted,
      hoverX,
      hoverY: undefined,
      frameTime: 0,
      requestAnimationFrame: () => undefined,
      overrideCursor: () => undefined,
    }, cell);
    return fills;
  }

  it('lights a full-lane glyph on keyboard focus but not on decorative hover', () => {
    const cell = kitGlyphCell({ icon: 'trash', label: 'Remove row', lane: 'full' });
    expect(drawControl(cell, true)).toContainEqual([10, 20, 200, 30]);
    expect(drawControl(cell, false, 40)).toEqual([]);
  });

  it('lights only the primary segment of a full-lane glyph group on keyboard focus', () => {
    const cell = kitGlyphGroupCell({
      lane: 'full',
      buttons: [
        { icon: 'trash', label: 'Remove' },
        { icon: 'plus', label: 'Add' },
      ],
    });
    expect(drawControl(cell, true)).toEqual([[10, 20, 100, 30]]);
    expect(drawControl(cell, false, 10 + 150)).toEqual([]);
  });

  it('lights an action-field lane on keyboard focus under hoverMode none', () => {
    const cell = kitActionFieldCell({
      value: 'Line description',
      action: { icon: 'info', label: 'Details' },
    });
    expect(drawControl(cell, true)).toContainEqual([10 + 200 - ACTION_LANE, 20, ACTION_LANE, 30]);
    expect(drawControl(cell, false, 10 + 200 - 4)).toEqual([]);
  });
});

/* Keyboard focus for action-only painted glyphs is stamped by the host
   (`data.actionFocus`) and lights the SAME tone/hoverBg wash as pointer hover
   (plus the grid's existing cell focus outline) — no custom inner ring. */
describe('painted action focus wash (host-stamped active action)', () => {
  interface FillRecord { x: number; y: number; w: number; h: number; fillStyle: string; alpha: number }
  interface StrokeRecord { x: number; y: number; w: number; h: number; strokeStyle: string; lineWidth: number }

  function drawDetailed(
    cell: any,
    opts: { highlighted?: boolean; hoverX?: number; hoverMode?: 'none' | 'cell' | 'row' } = {},
  ) {
    const fills: FillRecord[] = [];
    const strokes: StrokeRecord[] = [];
    const base: Record<PropertyKey, unknown> = {
      canvas: {},
      save() {},
      restore() {},
      beginPath() {},
      closePath() {},
      moveTo() {},
      lineTo() {},
      arc() {},
      stroke() {},
      fill() {},
      fillRect(x: number, y: number, w: number, h: number) {
        fills.push({
          x, y, w, h,
          fillStyle: String(base.fillStyle),
          alpha: Number(base.globalAlpha ?? 1),
        });
      },
      strokeRect(x: number, y: number, w: number, h: number) {
        strokes.push({
          x, y, w, h,
          strokeStyle: String(base.strokeStyle),
          lineWidth: Number(base.lineWidth ?? 1),
        });
      },
      fillText() {},
      quadraticCurveTo() {},
      clip() {},
      rect() {},
      translate() {},
      rotate() {},
      scale() {},
      measureText: () => ({ width: 10 }),
    };
    const ctx = new Proxy(base, {
      get(target, prop) {
        if (prop in target) return target[prop];
        return () => undefined;
      },
      set(target, prop, value) {
        target[prop] = value;
        return true;
      },
    });
    const theme = {
      bgCell: '#ffffff',
      textDark: '#111111',
      textMedium: '#666666',
      accentColor: '#2563eb',
      baseFontFull: '12px sans-serif',
      cellHorizontalPadding: 8,
      lineHeight: 1.4,
      glideHoverMode: opts.hoverMode ?? 'none',
    };
    const renderer: any = controlCellRenderers.find(r => (r as any).isMatch(cell));
    expect(renderer).toBeDefined();
    renderer.draw({
      ctx,
      theme,
      rect: { x: 10, y: 20, width: 200, height: 30 },
      col: 0,
      row: 0,
      highlighted: opts.highlighted ?? false,
      hoverX: opts.hoverX,
      hoverY: undefined,
      frameTime: 0,
      requestAnimationFrame: () => undefined,
      overrideCursor: () => undefined,
    }, cell);
    return { fills, strokes };
  }

  const neutralWash = 'rgba(0,0,0,0.055)';
  const dangerWash = 'rgba(220,38,38,0.14)';
  const baseGroup = () => kitGlyphGroupCell({
    lane: 'full',
    buttons: [
      { icon: 'plus', label: 'Add scene' },
      { icon: 'trash', label: 'Remove scene', tone: 'danger' },
    ],
  });

  it('lights only the active segment with the same tone wash as hover, with no ring', () => {
    const cell = withGlideActionFocus(baseGroup(), { activeIndex: 1, focused: true });
    // Hover stays a hover fill on segment 0; the active action (1) uses its
    // native tone wash, so hover never moves focus and no extra ring paints.
    const detailed = drawDetailed(cell, { hoverX: 40, hoverMode: 'cell' });
    expect(detailed.fills).toEqual([
      { x: 10, y: 20, w: 100, h: 30, fillStyle: neutralWash, alpha: 1 },
      { x: 110, y: 20, w: 100, h: 30, fillStyle: dangerWash, alpha: 1 },
    ]);
    expect(detailed.strokes).toEqual([]);
  });

  it('active wash matches pointer hover exactly, including a custom hoverBg', () => {
    const custom = kitGlyphGroupCell({
      lane: 'full',
      buttons: [
        { icon: 'plus', label: 'Add scene' },
        { icon: 'trash', label: 'Remove scene', hoverBg: 'rgba(5, 150, 105, 0.16)' },
      ],
    });
    const focused = drawDetailed(
      withGlideActionFocus(custom, { activeIndex: 1, focused: true }),
      { hoverMode: 'none' },
    );
    const hovered = drawDetailed(
      withGlideActionFocus(custom, { activeIndex: 0, focused: false }),
      { hoverX: 160, hoverMode: 'cell' },
    );
    expect(focused.fills).toEqual([
      { x: 110, y: 20, w: 100, h: 30, fillStyle: 'rgba(5, 150, 105, 0.16)', alpha: 1 },
    ]);
    expect(hovered.fills).toEqual(focused.fills);
    expect(focused.strokes).toEqual([]);
    expect(hovered.strokes).toEqual([]);
  });

  it('keeps the active segment focus wash under hoverMode none and with no hover', () => {
    const cell = withGlideActionFocus(baseGroup(), { activeIndex: 1, focused: true });
    const detailed = drawDetailed(cell, { hoverX: 40, hoverMode: 'none' });
    expect(detailed.fills).toEqual([
      { x: 110, y: 20, w: 100, h: 30, fillStyle: dangerWash, alpha: 1 },
    ]);
    expect(detailed.strokes).toEqual([]);
    // Stamped focused:false never falls back to Glide's highlighted flag.
    const unfocused = withGlideActionFocus(
      { ...cell, data: { ...cell.data, actionFocus: undefined } },
      { activeIndex: 0, focused: false },
    );
    const none = drawDetailed(unfocused, { highlighted: true, hoverMode: 'none' });
    expect(none.fills).toEqual([]);
    expect(none.strokes).toEqual([]);
  });

  it('lights a single glyph cell with the default numeric lane using the tone wash only (no outline)', () => {
    const cell = withGlideActionFocus(
      kitGlyphCell({ icon: 'trash', label: 'Remove row' }),
      { activeIndex: 0, focused: true },
    );
    const detailed = drawDetailed(cell, { highlighted: false, hoverMode: 'none' });
    expect(detailed.fills).toEqual([
      { x: 10 + 200 - 28, y: 20, w: 28, h: 30, fillStyle: neutralWash, alpha: 1 },
    ]);
    expect(detailed.strokes).toEqual([]);
  });

  it('excludes action-field lanes (structural + trailing): no host-stamped focus wash or ring', () => {
    const structural = kitActionFieldCell({
      value: 'Heading',
      role: 'structural',
      action: { icon: 'info', label: 'Heading details' },
    });
    // Data-bearing cell passes through withGlideActionFocus untouched.
    expect(withGlideActionFocus(structural, { activeIndex: 0, focused: true })).toBe(structural);
    expect((structural as any).data.actionFocus).toBeUndefined();
    expect((structural as any).glideActionLabel).toBe('Heading details');

    const geometry = actionFieldLaneGeometry(200, ACTION_LANE, 'after-text', 10, { padding: 8, gap: ACTION_LANE_GAP });
    const unstamped = drawDetailed(structural, { hoverMode: 'none' });
    expect(unstamped.fills).toEqual([]);
    expect(unstamped.strokes).toEqual([]);
    // Pre-change selection focus paint (args.highlighted fill) remains — but
    // never a host-stamped focus wash/ring.
    const legacy = drawDetailed(structural, { highlighted: true, hoverMode: 'none' });
    expect(legacy.strokes).toEqual([]);
    expect(legacy.fills).toEqual([{
      x: 10 + geometry.laneStart, y: 20, w: ACTION_LANE, h: 30, fillStyle: neutralWash, alpha: 1,
    }]);
    // Even a stale actionFocus field is ignored by the action-field renderer.
    const stale = {
      ...structural,
      data: { ...structural.data, actionFocus: { activeIndex: 0, focused: true } },
    };
    const staleDraw = drawDetailed(stale, { highlighted: false, hoverMode: 'none' });
    expect(staleDraw.fills).toEqual([]);
    expect(staleDraw.strokes).toEqual([]);

    const trailing = kitActionFieldCell({
      value: 'Line description',
      action: { icon: 'info', label: 'Details' },
    });
    expect(withGlideActionFocus(trailing, { activeIndex: 0, focused: true })).toBe(trailing);
    const trailingDraw = drawDetailed(trailing, { hoverMode: 'none', hoverX: 10 + 200 - 4 });
    expect(trailingDraw.fills).toEqual([]);
    expect(trailingDraw.strokes).toEqual([]);
  });
});

/* Touch selection handles consume the custom renderer's getControlRects hook
   (cell-local rects) — these tests pin each renderer to its shared helpers. */
describe('touch control-rect hooks', () => {
  const bounds = { x: 0, y: 0, width: 200, height: 30 };
  const theme = (glideControlLane: number) => ({
    baseFontFull: '12px sans-serif',
    cellHorizontalPadding: 8,
    glideControlLane,
  } as any);
  const hookFor = (cell: any, renderers: readonly any[] = controlCellRenderers) => {
    const renderer = renderers.find(r => r.isMatch(cell));
    expect(renderer).toBeDefined();
    expect(typeof renderer.getControlRects).toBe('function');
    return (b: { x: number; y: number; width: number; height: number }, t: any) =>
      renderer.getControlRects(cell, b, t);
  };

  it('reports picker, glyph and glyph-group lanes using the resolved control lane', () => {
    const picker = kitPickerCell({ value: 'Open', label: 'Status' });
    expect(hookFor(picker)(bounds, theme(44))).toEqual([{ x: 156, y: 0, width: 44, height: 30 }]);

    const glyph = kitGlyphCell({ icon: 'trash', label: 'Remove row' });
    expect(hookFor(glyph)(bounds, theme(44))).toEqual([{ x: 156, y: 0, width: 44, height: 30 }]);

    const custom = kitGlyphCell({ icon: 'trash', label: 'Remove row', lane: 40 });
    expect(hookFor(custom)(bounds, theme(44))).toEqual([{ x: 160, y: 0, width: 40, height: 30 }]);

    const full = kitGlyphCell({ icon: 'plus', label: 'Add row', lane: 'full' });
    expect(hookFor(full)(bounds, theme(44))).toEqual([{ x: 0, y: 0, width: 200, height: 30 }]);

    const group = kitGlyphGroupCell({
      lane: 'full',
      buttons: [{ icon: 'plus', label: 'Add' }, { icon: 'trash', label: 'Remove' }],
    });
    expect(hookFor(group)(bounds, theme(44))).toEqual([{ x: 0, y: 0, width: 200, height: 30 }]);
  });

  it('reports action-field lanes using the same lane geometry and empty when there is no action', () => {
    const trailing = kitActionFieldCell({
      value: 'Line description',
      action: { icon: 'info', label: 'Details' },
    });
    expect(hookFor(trailing)(bounds, theme(44))).toEqual([{ x: 156, y: 0, width: 44, height: 30 }]);

    const full = kitActionFieldCell({
      value: 'Line description',
      action: { icon: 'info', label: 'Details' },
      lane: 'full',
    });
    expect(hookFor(full)(bounds, theme(44))).toEqual([{ x: 0, y: 0, width: 200, height: 30 }]);

    // Empty structural label: padding 8 + text 0 + gap 4 = laneStart 12.
    const afterText = kitActionFieldCell({
      value: '',
      role: 'structural',
      action: { icon: 'info', label: 'Heading details' },
    });
    expect(hookFor(afterText)(bounds, theme(44))).toEqual([{ x: 12, y: 0, width: 44, height: 30 }]);

    const noAction = kitActionFieldCell({ value: 'Plain text' });
    expect(hookFor(noAction)(bounds, theme(24))).toEqual([]);
  });

  it('reports the field face box from the shared face geometry', () => {
    const field = kitFieldCell({ mode: 'search', label: 'Find' });
    const renderer: any = kitCellRenderers.find(r => (r as any).isMatch(field));
    expect(renderer).toBeDefined();
    expect(renderer.getControlRects(field, bounds, theme(24))).toEqual([
      { x: 4, y: 4, width: 192, height: 22 },
    ]);
    expect(renderer.getControlRects(field, { x: 0, y: 0, width: 6, height: 30 }, theme(24))).toEqual([]);
  });
});
