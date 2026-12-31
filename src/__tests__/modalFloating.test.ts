import { describe, expect, it } from 'vitest';
import {
  baseModalFrame,
  interpolateModalFrame,
  isZoomScale,
  keyboardModalFrame,
  sameModalFrame,
  shouldRecenterOnModalViewportChange,
  untransformModalBox,
} from '../ModalFloating';

const full = { x: 0, y: 0, width: 1280, height: 900 };
const zoomed = { x: 288, y: 40, width: 1024, height: 720 };

describe('modal floating zoom recenter guard', () => {
  it('treats only a real visualViewport scale change as zoom', () => {
    expect(isZoomScale(1)).toBe(false);
    expect(isZoomScale(1.005)).toBe(false);
    expect(isZoomScale(1.25)).toBe(true);
    expect(isZoomScale(Number.NaN)).toBe(false);
  });

  it('re-centres on zoom-in and zoom-out even when the viewport grows back', () => {
    expect(shouldRecenterOnModalViewportChange(full, zoomed, 1, 1.25)).toBe(true);
    expect(shouldRecenterOnModalViewportChange(zoomed, full, 1.25, 1)).toBe(true);
    // Scale already returned to 1 on the settled trailing frame.
    expect(shouldRecenterOnModalViewportChange(zoomed, full, 1.25, 1)).toBe(true);
  });

  it('re-centres pans while still zoomed, and scale-only changes', () => {
    const panned = { x: 320, y: 60, width: 1024, height: 720 };
    expect(shouldRecenterOnModalViewportChange(zoomed, panned, 1.25, 1.25)).toBe(true);
    expect(shouldRecenterOnModalViewportChange(full, full, 1.25, 1)).toBe(true);
  });

  it('leaves keyboard/resize viewport changes at scale 1 to the existing rules', () => {
    const keyboard = { x: 0, y: 0, width: 1280, height: 500 };
    expect(shouldRecenterOnModalViewportChange(full, keyboard, 1, 1)).toBe(false);
    expect(shouldRecenterOnModalViewportChange(full, full, 1, 1)).toBe(false);
    expect(shouldRecenterOnModalViewportChange(null, zoomed, 1, 1.25)).toBe(false);
  });
});

describe('modal keyboard frame geometry', () => {
  const base = {
    viewport: full,
    left: 416,
    top: 232.6,
    width: 448,
    height: 434.8,
    dragged: false,
  };

  it('fits the frame above the keyboard using measured visible bounds', () => {
    const visible = { x: 100, y: 120, width: 1080, height: 400 };
    const frame = keyboardModalFrame(base, visible, 8);
    expect(frame).toEqual({ left: 416, top: 128, width: 448, height: 384 });
    expect(frame.top + frame.height).toBeLessThanOrEqual(visible.y + visible.height - 8);
  });

  it('centres a natural-height modal in the visible area above the keyboard', () => {
    const portrait = { x: 0, y: 180, width: 834, height: 650 };
    const frame = keyboardModalFrame(base, portrait, 8);
    expect(frame.width).toBe(448);
    expect(frame.height).toBe(434.8);
    expect(frame.top).toBeCloseTo(180 + (650 - 434.8) / 2, 5);
    expect(frame.top).toBeGreaterThan(180 + 8);
  });

  it('clamps width and centres when the visible width is narrow', () => {
    const small = { ...base, width: 448, height: 186 };
    const visible = { x: 0, y: 0, width: 390, height: 600 };
    const frame = keyboardModalFrame(small, visible, 8);
    expect(frame.width).toBe(374);
    expect(frame.height).toBe(186);
    expect(frame.left).toBe(8);
    expect(frame.top).toBe((600 - 186) / 2);
  });

  it('fills the available height when the modal is oversized or landscape is tight', () => {
    const landscape = { x: 0, y: 100, width: 1194, height: 400 };
    const frame = keyboardModalFrame(base, landscape, 8);
    expect(frame.height).toBe(384);
    expect(frame.top).toBe(108);
    expect(frame.top + frame.height).toBe(100 + 400 - 8);
  });

  it('restores the base frame centered (or clamped when dragged)', () => {
    expect(baseModalFrame(base, 8)).toEqual({ left: 416, top: 232.6, width: 448, height: 434.8 });
    expect(baseModalFrame({ ...base, left: 1200, top: -50, dragged: true }, 8)).toEqual({
      left: 824,
      top: 8,
      width: 448,
      height: 434.8,
    });
  });

  it('interpolates monotonically between base and keyboard frames', () => {
    const target = keyboardModalFrame(base, { x: 0, y: 0, width: 1280, height: 400 }, 8);
    let prevTop = base.top;
    let prevHeight = base.height;
    let frame = { left: base.left, top: base.top, width: base.width, height: base.height };
    for (const t of [0.2, 0.4, 0.6, 0.8, 1]) {
      frame = interpolateModalFrame(
        { left: base.left, top: base.top, width: base.width, height: base.height },
        target,
        t,
      );
      expect(frame.top).toBeLessThanOrEqual(prevTop);
      expect(frame.height).toBeLessThanOrEqual(prevHeight);
      prevTop = frame.top;
      prevHeight = frame.height;
    }
    expect(sameModalFrame(frame, target)).toBe(true);
  });
});

describe('untransformed modal measurement', () => {
  const close = (a: number, b: number) => expect(a).toBeCloseTo(b, 6);

  it('recovers the layout box from a center-origin entrance zoom', () => {
    const layout = { left: 448, top: 110.5, width: 384, height: 179 };
    const scale = 0.94;
    const painted = {
      left: layout.left + (layout.width / 2) * (1 - scale),
      top: layout.top + (layout.height / 2) * (1 - scale),
      width: layout.width * scale,
      height: layout.height * scale,
    };
    const box = untransformModalBox(painted, {
      transform: `matrix(${scale}, 0, 0, ${scale}, 0, 0)`,
      transformOrigin: '192px 89.5px',
    });
    close(box.left, layout.left);
    close(box.top, layout.top);
    close(box.width, layout.width);
    close(box.height, layout.height);
  });

  it('recovers the layout box from a stacked FLIP (translate + scale, origin 0 0)', () => {
    const from = { left: 100, top: 100, width: 600, height: 360 };
    const to = { left: 400, top: 300, width: 300, height: 180 };
    /* Computed style: matrix(scale, 0, 0, scale, translateX, translateY). */
    const box = untransformModalBox(from, {
      transform: `matrix(2, 0, 0, 2, ${from.left - to.left}, ${from.top - to.top})`,
      transformOrigin: '0px 0px',
    });
    close(box.left, to.left);
    close(box.top, to.top);
    close(box.width, to.width);
    close(box.height, to.height);
  });

  it('passes through an untransformed box and ignores degenerate matrices', () => {
    const rect = { left: 10, top: 20, width: 30, height: 40 };
    expect(untransformModalBox(rect, { transform: 'none', transformOrigin: '0 0' })).toEqual(rect);
    expect(untransformModalBox(rect, { transform: 'matrix(0, 0, 0, 0, 0, 0)', transformOrigin: '0 0' })).toEqual(rect);
  });
});
