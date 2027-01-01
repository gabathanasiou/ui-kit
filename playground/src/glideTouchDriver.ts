import { expect, type Page } from '@playwright/test';


export type Point = { x: number; y: number };
export type Bounds = Point & { width: number; height: number };
export type TouchPoint = { id: number; x: number; y: number };

export type TouchDriver = {
  start: (points: TouchPoint[]) => Promise<void>;
  move: (points: TouchPoint[], steps?: number) => Promise<void>;
  end: (ids?: number[]) => Promise<void>;
  cancel: (ids?: number[]) => Promise<void>;
};

export type SyntheticDriver = {
  start: (points: TouchPoint[]) => void;
  move: (points: TouchPoint[], steps?: number) => Promise<void>;
  end: (ids?: number[]) => void;
  cancel: (ids?: number[]) => void;
};

export const FIXTURE = '/glide-touch-fixture.html';
export const CELL_ID = /^glide-cell-(\d+)-(\d+)$/;

export const isChromium = (page: Page) => page.context().browser()?.browserType().name() === 'chromium';

export async function openFixture(
  page: Page,
  opts: { retain?: boolean; pin?: boolean; markers?: boolean; theme?: 'light' | 'dark' } = {},
) {
  const params = new URLSearchParams();
  if (opts.retain) params.set('retain', '1');
  if (opts.pin) params.set('pin', '1');
  if (opts.markers) params.set('markers', '1');
  if (opts.theme === 'dark') params.set('theme', 'dark');
  const query = params.toString();
  await page.goto(`${FIXTURE}${query ? `?${query}` : ''}`);
  await expect(page.getByTestId('glide-touch-fixture')).toBeVisible();
  await expect(page.locator('[data-glide-touch-grid] canvas').first()).toBeVisible();
  if (!isChromium(page)) await installSyntheticTouchDriver(page);
  await stableBounds(page, 0, 'name');
}

/** Synthetic touch + the matching pointer events a finger emits, for the
 *  WebKit deterministic contract cases. Never overrides browser prototypes. */
export async function installSyntheticTouchDriver(page: Page) {
  await page.evaluate(() => {
    type ActiveTouch = { id: number; x: number; y: number; target: Element };
    const active = new Map<number, ActiveTouch>();
    let primaryId: number | null = null;

    const targetAt = (x: number, y: number): Element => {
      const element = document.elementFromPoint(x, y);
      if (!element) throw new Error(`no element at ${x},${y}`);
      return element;
    };

    const makeTouch = (point: ActiveTouch) => {
      const pageX = point.x + window.scrollX;
      const pageY = point.y + window.scrollY;
      const legacyCreateTouch = (document as unknown as {
        createTouch?: (view: Window, target: Element, id: number, pageX: number, pageY: number, screenX: number, screenY: number) => Touch;
      }).createTouch;
      if (typeof legacyCreateTouch === 'function') {
        return legacyCreateTouch.call(document, window, point.target, point.id, pageX, pageY, point.x, point.y);
      }
      return new Touch({
        identifier: point.id,
        target: point.target,
        clientX: point.x,
        clientY: point.y,
        screenX: point.x,
        screenY: point.y,
        pageX,
        pageY,
        radiusX: 1,
        radiusY: 1,
        rotationAngle: 0,
        force: 1,
      });
    };

    const touchList = (points: ActiveTouch[]) => {
      const legacyCreateList = (document as unknown as {
        createTouchList?: (...touches: Touch[]) => TouchList;
      }).createTouchList;
      const touches = points.map(makeTouch);
      if (typeof legacyCreateList === 'function') return legacyCreateList.apply(document, touches);
      return touches;
    };

    const fireTouch = (type: string, target: Element, changed: ActiveTouch[]) => {
      const current = [...active.values()];
      target.dispatchEvent(new TouchEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        touches: touchList(current) as unknown as Touch[],
        targetTouches: touchList(current.filter(point => point.target === target)) as unknown as Touch[],
        changedTouches: touchList(changed) as unknown as Touch[],
      }));
    };

    const firePointer = (type: string, target: Element, point: ActiveTouch, buttons: number) => {
      target.dispatchEvent(new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: point.id,
        pointerType: 'touch',
        isPrimary: point.id === primaryId,
        button: 0,
        buttons,
        clientX: point.x,
        clientY: point.y,
        width: 1,
        height: 1,
        pressure: buttons ? 0.5 : 0,
      }));
    };

    const driver: SyntheticDriver = {
      start(points) {
        for (const definition of points) {
          if (primaryId === null) primaryId = definition.id;
          const point: ActiveTouch = { ...definition, target: targetAt(definition.x, definition.y) };
          active.set(point.id, point);
          firePointer('pointerdown', point.target, point, 1);
          fireTouch('touchstart', point.target, [point]);
        }
      },
      async move(points, steps = 1) {
        const origins = points.map(point => {
          const current = active.get(point.id);
          if (!current) throw new Error(`touch ${point.id} is not active`);
          return { id: point.id, fromX: current.x, fromY: current.y, toX: point.x, toY: point.y };
        });
        for (let step = 1; step <= steps; step += 1) {
          const ratio = step / steps;
          for (const origin of origins) {
            const point = active.get(origin.id);
            if (!point) continue;
            point.x = origin.fromX + (origin.toX - origin.fromX) * ratio;
            point.y = origin.fromY + (origin.toY - origin.fromY) * ratio;
            firePointer('pointermove', point.target, point, 1);
            fireTouch('touchmove', point.target, [point]);
          }
          await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
        }
      },
      end(ids) {
        for (const id of ids ?? [...active.keys()]) {
          const point = active.get(id);
          if (!point) continue;
          active.delete(id);
          firePointer('pointerup', point.target, point, 0);
          fireTouch('touchend', point.target, [point]);
          if (primaryId === id) primaryId = [...active.keys()][0] ?? null;
        }
      },
      cancel(ids) {
        for (const id of ids ?? [...active.keys()]) {
          const point = active.get(id);
          if (!point) continue;
          active.delete(id);
          firePointer('pointercancel', point.target, point, 0);
          fireTouch('touchcancel', point.target, [point]);
          if (primaryId === id) primaryId = [...active.keys()][0] ?? null;
        }
      },
    };
    (window as unknown as { __glideTouchDriver?: SyntheticDriver }).__glideTouchDriver = driver;
  });
}

export function syntheticDriver(page: Page): TouchDriver {
  return {
    start: points => page.evaluate(points => {
      (window as unknown as { __glideTouchDriver: SyntheticDriver }).__glideTouchDriver.start(points);
    }, points),
    move: (points, steps = 1) => page.evaluate(({ points, steps }) => {
      return (window as unknown as { __glideTouchDriver: SyntheticDriver }).__glideTouchDriver.move(points, steps);
    }, { points, steps }),
    end: ids => page.evaluate(ids => {
      (window as unknown as { __glideTouchDriver: SyntheticDriver }).__glideTouchDriver.end(ids);
    }, ids),
    cancel: ids => page.evaluate(ids => {
      (window as unknown as { __glideTouchDriver: SyntheticDriver }).__glideTouchDriver.cancel(ids);
    }, ids),
  };
}

/** Native Chromium touch via CDP. The context is touch-enabled (file-level
 *  `test.use`), so these events scroll natively and capture real pointers. */
export async function cdpDriver(page: Page): Promise<TouchDriver> {
  const client = await page.context().newCDPSession(page);
  const active = new Map<number, TouchPoint>();
  const touchPoints = () => [...active.values()].map(point => ({
    id: point.id,
    x: point.x,
    y: point.y,
    radiusX: 4,
    radiusY: 4,
    force: 1,
  }));
  const send = (type: 'touchStart' | 'touchMove' | 'touchEnd' | 'touchCancel', points = touchPoints()) =>
    client.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  return {
    async start(points) {
      for (const point of points) active.set(point.id, { ...point });
      await send('touchStart');
    },
    async move(points, steps = 1) {
      const origins = points.map(point => {
        const current = active.get(point.id);
        if (!current) throw new Error(`touch ${point.id} is not active`);
        return { id: point.id, fromX: current.x, fromY: current.y, toX: point.x, toY: point.y };
      });
      for (let step = 1; step <= steps; step += 1) {
        const ratio = step / steps;
        for (const origin of origins) {
          const point = active.get(origin.id);
          if (!point) continue;
          point.x = origin.fromX + (origin.toX - origin.fromX) * ratio;
          point.y = origin.fromY + (origin.toY - origin.fromY) * ratio;
        }
        await send('touchMove');
        await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => resolve())));
      }
    },
    async end(ids) {
      for (const id of ids ?? [...active.keys()]) active.delete(id);
      await send('touchEnd', active.size > 0 ? touchPoints() : []);
    },
    async cancel(ids) {
      for (const id of ids ?? [...active.keys()]) active.delete(id);
      await send('touchCancel', active.size > 0 ? touchPoints() : []);
    },
  };
}

export async function touchDriver(page: Page): Promise<TouchDriver> {
  return isChromium(page) ? cdpDriver(page) : syntheticDriver(page);
}

/** Native Chromium pen via CDP `Input.dispatchMouseEvent` with
 *  `pointerType: 'pen'` (real pointer events plus compatibility mouse events,
 *  so the browser's pen path is exercised without prototype overrides). */
export async function penDriver(page: Page): Promise<TouchDriver> {
  if (!isChromium(page)) throw new Error('CDP pen requires Chromium');
  const client = await page.context().newCDPSession(page);
  let active: TouchPoint | null = null;
  const send = (type: 'mousePressed' | 'mouseMoved' | 'mouseReleased', point: Point, phase: 'down' | 'move' | 'up') =>
    client.send('Input.dispatchMouseEvent', {
      type,
      x: point.x,
      y: point.y,
      button: 'left',
      buttons: phase === 'up' ? 0 : 1,
      clickCount: 1,
      pointerType: 'pen',
      force: phase === 'up' ? 0 : 0.5,
    });
  const current = () => {
    if (!active) throw new Error('pen is not active');
    return active;
  };
  return {
    async start(points) {
      if (points.length !== 1) throw new Error('pen supports one contact');
      active = { ...points[0] };
      await send('mousePressed', active, 'down');
    },
    async move(points, steps = 1) {
      if (points.length !== 1) throw new Error('pen supports one contact');
      const from = current();
      const target = points[0];
      const fromX = from.x;
      const fromY = from.y;
      for (let step = 1; step <= steps; step += 1) {
        const ratio = step / steps;
        active = {
          ...from,
          id: target.id,
          x: fromX + (target.x - fromX) * ratio,
          y: fromY + (target.y - fromY) * ratio,
        };
        await send('mouseMoved', active, 'move');
        await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => resolve())));
      }
    },
    async end() {
      if (!active) return;
      const point = active;
      active = null;
      await send('mouseReleased', point, 'up');
    },
    async cancel() {
      if (!active) return;
      const point = active;
      active = null;
      await send('mouseReleased', point, 'up');
    },
  };
}

export async function bounds(page: Page, row: number, colKey: string): Promise<Bounds | null> {
  return page.evaluate(({ row, colKey }) => {
    const api = (window as unknown as { __glideTouchFixture?: { bounds: (r: number, c: string) => Bounds | null } }).__glideTouchFixture;
    return api?.bounds(row, colKey) ?? null;
  }, { row, colKey });
}

export async function setFixtureLayout(page: Page, layout: { width?: number; height?: number }) {
  await page.evaluate(next => {
    const api = (window as unknown as { __glideTouchFixture?: { setLayout: (l: { width?: number; height?: number }) => void } }).__glideTouchFixture;
    api?.setLayout(next);
  }, layout);
}

/** A cell rect that stayed put across two polls (the canvas settles a beat
 *  after mount/scroll). */
export async function stableBounds(page: Page, row: number, colKey: string): Promise<Bounds> {
  let previous = '';
  let result: Bounds | null = null;
  await expect.poll(async () => {
    const next = await bounds(page, row, colKey);
    if (!next) return false;
    const key = `${next.x},${next.y},${next.width},${next.height}`;
    const stable = key === previous;
    previous = key;
    result = next;
    return stable;
  }, { timeout: 3000 }).toBe(true);
  if (!result) throw new Error(`no stable bounds for ${row}:${colKey}`);
  return result;
}

export const centerOf = (box: Bounds): Point => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });
export const edgesOf = (tl: Bounds, br: Bounds) => ({
  left: tl.x,
  top: tl.y,
  right: br.x + br.width - 1,
  bottom: br.y + br.height - 1,
});

/** A painted picker's chevron-lane point that stayed put across two polls. */
export async function stablePickerPoint(page: Page, row: number, colKey: string): Promise<Point> {
  let previous = '';
  let result: Point | null = null;
  await expect.poll(async () => {
    const next = await page.evaluate(({ row, colKey }) => {
      const api = (window as unknown as {
        __glideTouchFixture?: { pickerPoint: (r: number, c: string) => Point | null };
      }).__glideTouchFixture;
      return api?.pickerPoint(row, colKey) ?? null;
    }, { row, colKey });
    if (!next) return false;
    const key = `${next.x},${next.y}`;
    const stable = key === previous;
    previous = key;
    result = next;
    return stable;
  }, { timeout: 3000 }).toBe(true);
  if (!result) throw new Error(`no stable picker point for ${row}:${colKey}`);
  return result;
}

type FixturePointMethod = 'headerPoint' | 'markerPoint' | 'cornerPoint';

async function stableFixturePoint(page: Page, method: FixturePointMethod, arg?: string | number): Promise<Point> {
  let previous = '';
  let result: Point | null = null;
  await expect.poll(async () => {
    const next = await page.evaluate(({ method, arg }) => {
      const api = (window as unknown as {
        __glideTouchFixture?: {
          headerPoint?: (c: string) => Point | null;
          markerPoint?: (r: number) => Point | null;
          cornerPoint?: () => Point | null;
        };
      }).__glideTouchFixture;
      if (!api) return null;
      if (method === 'headerPoint') return api.headerPoint?.(String(arg)) ?? null;
      if (method === 'markerPoint') return api.markerPoint?.(Number(arg)) ?? null;
      return api.cornerPoint?.() ?? null;
    }, { method, arg });
    if (!next || !Number.isFinite(next.x) || !Number.isFinite(next.y)) return false;
    const key = `${next.x},${next.y}`;
    const stable = key === previous;
    previous = key;
    result = next;
    return stable;
  }, { timeout: 3000 }).toBe(true);
  if (!result) throw new Error(`no stable ${method}${arg === undefined ? '' : `(${arg})`}`);
  return result;
}

export const stableHeaderPoint = (page: Page, colKey: string) => stableFixturePoint(page, 'headerPoint', colKey);
export const stableMarkerPoint = (page: Page, row: number) => stableFixturePoint(page, 'markerPoint', row);
export const stableCornerPoint = (page: Page) => stableFixturePoint(page, 'cornerPoint');

export async function fixtureRowCount(page: Page): Promise<number> {
  return page.evaluate(() => {
    const api = (window as unknown as { __glideTouchFixture?: { rowCount?: () => number } }).__glideTouchFixture;
    return api?.rowCount?.() ?? 0;
  });
}

export async function tapCell(page: Page, row: number, colKey: string) {
  const box = await stableBounds(page, row, colKey);
  const point = centerOf(box);
  await page.touchscreen.tap(point.x, point.y);
}
