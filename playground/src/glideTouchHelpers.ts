import { expect, type Page } from '@playwright/test';
import { CELL_ID, touchDriver, type Point, type TouchDriver } from './glideTouchDriver';

export * from './glideTouchDriver';

export type HandleSide = 'top' | 'right' | 'bottom' | 'left';
export const ALL_HANDLE_SIDES: HandleSide[] = ['top', 'right', 'bottom', 'left'];
export const HORIZONTAL_HANDLE_SIDES: HandleSide[] = ['top', 'bottom'];
export const VERTICAL_HANDLE_SIDES: HandleSide[] = ['left', 'right'];

export type HandleVisual = {
  kind: 'self' | 'child' | 'pseudo';
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  radius: number;
  background: string;
};

export type HitRect = { x: number; y: number; width: number; height: number };

export type HandleState = {
  /** Bounding box of all hit fragments (kept for centred/stable assertions). */
  hit: HitRect;
  /** Individual hit fragments; controls may carve a band into partial pieces. */
  hits: HitRect[];
  visual: HandleVisual | null;
  /** Connecting-stem nodes rendered for the pressed dot (must stay 0). */
  stems: number;
};

export const cellBox = (page: Page, side: HandleSide) =>
  page.locator(`[data-glide-touch-handle="${side}"]`);

export async function visibleHandleSides(page: Page): Promise<HandleSide[]> {
  const sides: HandleSide[] = [];
  for (const side of ALL_HANDLE_SIDES) {
    if (await cellBox(page, side).isVisible()) sides.push(side);
  }
  return sides;
}

export async function expectHandleSides(page: Page, expected: HandleSide[]) {
  const wanted = ALL_HANDLE_SIDES.filter(side => expected.includes(side));
  await expect.poll(() => visibleHandleSides(page), { timeout: 3000 }).toEqual(wanted);
}

export async function expectFourHandles(page: Page) {
  await expectHandleSides(page, ALL_HANDLE_SIDES);
}

export async function expectNoHandles(page: Page) {
  await expect(page.locator('[data-glide-touch-handle]:visible')).toHaveCount(0);
}

/** Handles are visually and interactively hidden while the grid scrolls. */
export async function expectHandlesHiddenDuringScroll(page: Page) {
  await expect.poll(() => page.evaluate(() => {
    const layer = document.querySelector('[data-glide-touch-handles]') as HTMLElement | null;
    if (!layer) return true;
    const opacity = Number.parseFloat(getComputedStyle(layer).opacity || '1');
    const handles = Array.from(layer.querySelectorAll<HTMLElement>('[data-glide-touch-handle]'));
    const inert = handles.every(el => {
      const cs = getComputedStyle(el);
      const hits = Array.from(el.querySelectorAll<HTMLElement>('[data-glide-touch-hit]'));
      const hitsInert = hits.length === 0 || hits.every(hit => getComputedStyle(hit).pointerEvents === 'none');
      return cs.pointerEvents === 'none' && hitsInert;
    });
    return opacity <= 0.01 && inert;
  }), { timeout: 2000 }).toBe(true);
}

/** The handle layer is faded back in and interactive after scrolling settles. */
export async function expectHandlesInteractive(page: Page) {
  await expect.poll(() => page.evaluate(() => {
    const layer = document.querySelector('[data-glide-touch-handles]') as HTMLElement | null;
    if (!layer) return false;
    const opacity = Number.parseFloat(getComputedStyle(layer).opacity || '1');
    const handles = Array.from(layer.querySelectorAll<HTMLElement>('[data-glide-touch-handle]'));
    const hits = handles.flatMap(el => Array.from(el.querySelectorAll<HTMLElement>('[data-glide-touch-hit]')));
    const hitsActive = hits.length === 0 || hits.some(hit => getComputedStyle(hit).pointerEvents !== 'none');
    return opacity > 0.99 && handles.length > 0 && hitsActive
      && handles.every(el => getComputedStyle(el).pointerEvents !== 'none');
  }), { timeout: 2000 }).toBe(true);
}

/** Measure the stable hit target AND the current resting/active visual of one
 *  handle. The visual may be the element itself, a child, or a pseudo-element;
 *  the element's own rect is never assumed to be the visual. */
export async function handleState(page: Page, side: HandleSide): Promise<HandleState> {
  return page.evaluate(side => {
    const el = document.querySelector(`[data-glide-touch-handle="${side}"]`) as HTMLElement | null;
    if (!el) throw new Error(`no touch handle ${side}`);
    const rect = el.getBoundingClientRect();
    // The hit area may be one or more dedicated children (e.g. outer band +
    // inward tab) or pseudo-elements, independent of the visual grip.
    const hitEls = Array.from(el.querySelectorAll<HTMLElement>('[data-glide-touch-hit]'));
    const hitRects = (hitEls.length > 0 ? hitEls : [el]).map(node => node.getBoundingClientRect());
    const hits = hitRects.map(r => ({ x: r.x, y: r.y, width: r.width, height: r.height }));
    const hitRect = {
      x: Math.min(...hitRects.map(r => r.x)),
      y: Math.min(...hitRects.map(r => r.y)),
      right: Math.max(...hitRects.map(r => r.right)),
      bottom: Math.max(...hitRects.map(r => r.bottom)),
    };
    const hitUnion = { x: hitRect.x, y: hitRect.y, width: hitRect.right - hitRect.x, height: hitRect.bottom - hitRect.y };
    type Visual = {
      kind: 'self' | 'child' | 'pseudo';
      x: number; y: number; width: number; height: number;
      opacity: number; radius: number; background: string;
    };
    const parseAlpha = (color: string): number => {
      if (!color || color === 'transparent') return 0;
      if (color.startsWith('rgb')) {
        const body = color.slice(color.indexOf('(') + 1, color.lastIndexOf(')'));
        const slash = body.split('/');
        if (slash.length > 1) return Number.parseFloat(slash[1]);
        const parts = body.split(',').map(part => part.trim());
        if (parts.length > 3) return Number.parseFloat(parts[3]);
        return 1;
      }
      const slash = color.split('/');
      if (slash.length > 1) return Number.parseFloat(slash[1]);
      return 1;
    };
    const parseRadius = (value: string, width: number, height: number): number => {
      const first = (value || '0').trim().split(/\s+/)[0];
      if (first.endsWith('%')) return (Number.parseFloat(first) / 100) * Math.min(width, height);
      return Number.parseFloat(first) || 0;
    };
    const describe = (style: CSSStyleDeclaration, width: number, height: number, x: number, y: number, kind: Visual['kind']): Visual & { visible: boolean } => {
      const bgAlpha = parseAlpha(style.backgroundColor);
      const opacity = (Number.parseFloat(style.opacity || '1') || 1) * bgAlpha;
      const borderWidth = Number.parseFloat(style.borderTopWidth || '0') || 0;
      const borderAlpha = parseAlpha(style.borderTopColor || 'transparent');
      return {
        kind, x, y, width, height,
        opacity,
        radius: parseRadius(style.borderRadius, width, height),
        background: style.backgroundColor,
        visible: opacity > 0.02 || (borderWidth > 0 && borderAlpha > 0),
      };
    };
    const candidates: Array<Visual & { visible: boolean }> = [];
    for (const child of Array.from(el.querySelectorAll('*'))) {
      const cr = child.getBoundingClientRect();
      if (cr.width <= 0.5 || cr.height <= 0.5) continue;
      const cs = getComputedStyle(child);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      candidates.push(describe(cs, cr.width, cr.height, cr.x, cr.y, 'child'));
    }
    for (const pseudo of ['::before', '::after']) {
      const ps = getComputedStyle(el, pseudo);
      if (!ps.content || ps.content === 'none' || ps.content === 'normal') continue;
      const width = Number.parseFloat(ps.width);
      const height = Number.parseFloat(ps.height);
      if (!(width > 0) || !(height > 0)) continue;
      const dim = (value: string, ref: number): number | null => {
        if (!value || value === 'auto') return null;
        if (value.endsWith('%')) return (Number.parseFloat(value) / 100) * ref;
        const n = Number.parseFloat(value);
        return Number.isFinite(n) ? n : null;
      };
      let x = rect.x + (rect.width - width) / 2;
      let y = rect.y + (rect.height - height) / 2;
      if (ps.position === 'absolute' || ps.position === 'fixed') {
        const left = dim(ps.left, rect.width);
        const right = dim(ps.right, rect.width);
        const top = dim(ps.top, rect.height);
        const bottom = dim(ps.bottom, rect.height);
        if (left !== null) x = rect.x + left;
        else if (right !== null) x = rect.right - right - width;
        if (top !== null) y = rect.y + top;
        else if (bottom !== null) y = rect.bottom - bottom - height;
        if (ps.transform && ps.transform !== 'none' && ps.transform.startsWith('matrix')) {
          const m = ps.transform.match(/matrix\(([^)]+)\)/);
          const parts = m ? m[1].split(',').map(n => Number.parseFloat(n.trim())) : [];
          if (parts.length === 6) { x += parts[4]; y += parts[5]; }
        }
      }
      candidates.push(describe(ps, width, height, x, y, 'pseudo'));
    }
    const self = describe(getComputedStyle(el), rect.width, rect.height, rect.x, rect.y, 'self');
    candidates.push(self);
    const visible = candidates.filter(candidate => candidate.visible);
    visible.sort((a, b) => (b.width * b.height) - (a.width * a.height));
    const chosen = visible[0] ?? null;
    return {
      hit: hitUnion,
      hits,
      visual: chosen ? {
        kind: chosen.kind, x: chosen.x, y: chosen.y, width: chosen.width, height: chosen.height,
        opacity: chosen.opacity, radius: chosen.radius, background: chosen.background,
      } : null,
      stems: document.querySelectorAll('[data-glide-touch-stem]').length,
    };
  }, side);
}

export const hitBoxCenter = (state: HandleState): Point => ({
  x: state.hit.x + state.hit.width / 2,
  y: state.hit.y + state.hit.height / 2,
});

/** True when a point lands in an actual hit fragment, not a carved hole. */
export function handleHitsContain(hits: HitRect[], point: Point): boolean {
  return hits.some(rect =>
    point.x >= rect.x && point.x <= rect.x + rect.width
    && point.y >= rect.y && point.y <= rect.y + rect.height);
}

/** A point guaranteed to land in a real hit fragment (largest fragment). */
export function hitGripPoint(state: HandleState): Point {
  if (state.hits.length === 0) return hitBoxCenter(state);
  const best = state.hits.reduce((a, b) =>
    (b.width * b.height > a.width * a.height ? b : a));
  return { x: best.x + best.width / 2, y: best.y + best.height / 2 };
}

export function expectRestingStroke(state: HandleState, side: HandleSide) {
  const visual = state.visual;
  expect(visual, `resting ${side} handle has a visible visual`).not.toBeNull();
  expect(state.stems, `resting ${side} handle has no connecting stem`).toBe(0);
  if (!visual) return;
  if (HORIZONTAL_HANDLE_SIDES.includes(side)) {
    expect(visual.width).toBeGreaterThan(visual.height * 1.8);
    expect(visual.height).toBeGreaterThanOrEqual(2);
  } else {
    expect(visual.height).toBeGreaterThan(visual.width * 1.8);
    expect(visual.width).toBeGreaterThanOrEqual(2);
  }
  // Short rounded stroke, translucent at rest.
  expect(visual.radius).toBeGreaterThan(0.5);
  expect(visual.opacity).toBeLessThan(0.95);
}

export function expectActiveDot(state: HandleState, resting: HandleState, side: HandleSide) {
  const active = state.visual;
  const rest = resting.visual;
  expect(active, 'active handle has a visible visual').not.toBeNull();
  expect(rest, 'resting handle has a visible visual').not.toBeNull();
  if (!active || !rest) return;
  expect(Math.abs(active.width - active.height)).toBeLessThanOrEqual(2);
  expect(Math.min(active.width, active.height)).toBeGreaterThan(Math.min(rest.width, rest.height) + 2);
  expect(active.radius).toBeGreaterThanOrEqual(Math.min(active.width, active.height) / 2 - 1);
  expect(active.opacity).toBeGreaterThan(rest.opacity + 0.2);
  expect(active.opacity).toBeGreaterThanOrEqual(0.85);
  // The pressed dot sits exactly on the resting stroke's location — no
  // outward offset and no connecting stem.
  expect(state.stems, `active ${side} dot has no connecting stem`).toBe(0);
  const restCenter = { x: rest.x + rest.width / 2, y: rest.y + rest.height / 2 };
  const activeCenter = { x: active.x + active.width / 2, y: active.y + active.height / 2 };
  expect(Math.abs(activeCenter.x - restCenter.x), `active ${side} dot stays centered on the stroke x`).toBeLessThanOrEqual(1);
  expect(Math.abs(activeCenter.y - restCenter.y), `active ${side} dot stays centered on the stroke y`).toBeLessThanOrEqual(1);
  // Stable hit target: only the visual morphs.
  expect(Math.abs(state.hit.width - resting.hit.width)).toBeLessThanOrEqual(1);
  expect(Math.abs(state.hit.height - resting.hit.height)).toBeLessThanOrEqual(1);
  const restHitCenter = hitBoxCenter(resting);
  const activeHitCenter = hitBoxCenter(state);
  expect(Math.abs(activeHitCenter.x - restHitCenter.x)).toBeLessThanOrEqual(2);
  expect(Math.abs(activeHitCenter.y - restHitCenter.y)).toBeLessThanOrEqual(2);
}

/** Confirm which directional handles exist, and that each resting stroke sits
 *  just outside its selection edge (parallel to it, centred on the edge). */
export async function expectHandlePositions(
  page: Page,
  edges: { left: number; top: number; right: number; bottom: number },
  sides: HandleSide[],
  opts: { carved?: HandleSide[] } = {},
) {
  const { left, top, right, bottom } = edges;
  const midX = (left + right) / 2;
  const midY = (top + bottom) / 2;
  const carved = opts.carved ?? [];
  await expectHandleSides(page, sides);
  await expectHandlesInteractive(page);
  for (const side of ALL_HANDLE_SIDES) {
    if (!sides.includes(side)) continue;
    const state = await handleState(page, side);
    expectRestingStroke(state, side);
    const hit = state.hit;
    if (carved.includes(side)) {
      // Painted controls carve only the overlapping span: a remaining fragment
      // must still exist and keep the full cross-edge depth (~22px), while the
      // along-edge length may be shorter than the whole ~44px grip.
      expect(state.hits.length, `${side} carved handle retains a hit fragment`).toBeGreaterThan(0);
      const depth = HORIZONTAL_HANDLE_SIDES.includes(side) ? hit.height : hit.width;
      const along = HORIZONTAL_HANDLE_SIDES.includes(side) ? hit.width : hit.height;
      expect(depth, `${side} carved grip keeps full depth`).toBeGreaterThanOrEqual(18);
      expect(along, `${side} carved grip keeps usable along-edge length`).toBeGreaterThan(0);
    } else {
      // Non-control hit band is generous (~44×22) and independent of the stroke
      // visual. Along-edge length is capped to the selection span (a one-cell
      // row/column is ~36px long), while the cross-edge depth stays ~22px.
      expect(Math.max(hit.width, hit.height)).toBeGreaterThanOrEqual(30);
      expect(Math.min(hit.width, hit.height)).toBeGreaterThanOrEqual(18);
    }
    const visual = state.visual!;
    const cx = visual.x + visual.width / 2;
    const cy = visual.y + visual.height / 2;
    // Outside the selection, never over a selected cell; close to the edge.
    if (side === 'top') {
      expect(visual.y + visual.height).toBeLessThanOrEqual(top + 0.5);
      expect(visual.y + visual.height).toBeGreaterThanOrEqual(top - 12);
      expect(Math.abs(cx - midX)).toBeLessThanOrEqual(3);
    } else if (side === 'bottom') {
      expect(visual.y).toBeGreaterThanOrEqual(bottom - 0.5);
      expect(visual.y).toBeLessThanOrEqual(bottom + 12);
      expect(Math.abs(cx - midX)).toBeLessThanOrEqual(3);
    } else if (side === 'left') {
      expect(visual.x + visual.width).toBeLessThanOrEqual(left + 0.5);
      expect(visual.x + visual.width).toBeGreaterThanOrEqual(left - 12);
      expect(Math.abs(cy - midY)).toBeLessThanOrEqual(3);
    } else {
      expect(visual.x).toBeGreaterThanOrEqual(right - 0.5);
      expect(visual.x).toBeLessThanOrEqual(right + 12);
      expect(Math.abs(cy - midY)).toBeLessThanOrEqual(3);
    }
  }
}

/** Press a handle, verify the active circle feedback before moving, drag to
 *  `to`, release, and verify the resting stroke returns (unless the edge hit a
 *  logical limit and the handle disappeared). */
export async function dragHandle(
  page: Page,
  side: HandleSide,
  to: Point,
  opts: { steps?: number; restAfter?: boolean; grip?: 'center' | 'non-center'; driver?: TouchDriver } = {},
) {
  const steps = opts.steps ?? 6;
  const restAfter = opts.restAfter ?? true;
  const touch = opts.driver ?? await touchDriver(page);
  const resting = await handleState(page, side);
  expectRestingStroke(resting, side);
  const visual = resting.visual!;
  const visualCenter = { x: visual.x + visual.width / 2, y: visual.y + visual.height / 2 };
  let from = hitGripPoint(resting);
  if (opts.grip === 'non-center') {
    // A non-centre grip beyond the visible stroke's end, inside an actual hit
    // fragment (never a carved hole or merely the union bounding box).
    const horizontal = HORIZONTAL_HANDLE_SIDES.includes(side);
    const strokeLength = horizontal ? visual.width : visual.height;
    const reach = Math.max(strokeLength / 2 + 4, 10);
    const candidates = [1, -1].map(sign => horizontal
      ? { x: visualCenter.x + sign * reach, y: visualCenter.y }
      : { x: visualCenter.x, y: visualCenter.y + sign * reach });
    const chosen = candidates.find(point => handleHitsContain(resting.hits, point));
    expect(chosen, `${side} non-centre grip lands in a real hit fragment`).not.toBeUndefined();
    from = chosen!;
    const alongDistance = horizontal ? Math.abs(from.x - visualCenter.x) : Math.abs(from.y - visualCenter.y);
    expect(alongDistance).toBeGreaterThan(strokeLength / 2);
  } else {
    expect(handleHitsContain(resting.hits, from)).toBe(true);
  }
  await touch.start([{ id: 1, x: from.x, y: from.y }]);
  let active: HandleState | null = null;
  await expect.poll(async () => {
    const next = await handleState(page, side);
    active = next;
    return Math.abs(next.visual!.width - next.visual!.height) <= 2
      && next.visual!.opacity >= 0.85;
  }, { timeout: 2000 }).toBe(true);
  expectActiveDot(active!, resting, side);
  await touch.move([{ id: 1, x: to.x, y: to.y }], steps);
  await touch.end([1]);
  if (restAfter) {
    await expect.poll(async () => {
      const next = await handleState(page, side);
      return !!next.visual
        && Math.abs(next.visual.width - resting.visual!.width) <= 1
        && Math.abs(next.visual.height - resting.visual!.height) <= 1
        && next.visual.opacity < 0.95;
    }, { timeout: 2000 }).toBe(true);
  }
}

export const editorFields = (page: Page) =>
  page.locator('[data-glide-overlay-layer] textarea, [data-glide-overlay-layer] input');

export async function selectedCells(page: Page): Promise<string[]> {
  const cells = await page.locator('[data-glide-touch-grid] td[role="gridcell"][aria-selected="true"]').evaluateAll(
    elements => elements.map(element => element.getAttribute('data-testid') ?? ''),
  );
  return cells
    .map(id => CELL_ID.exec(id))
    .filter((match): match is RegExpExecArray => match !== null)
    .map(match => `${Number(match[1])}:${Number(match[2])}`)
    .sort((a, b) => {
      const [aCol, aRow] = a.split(':').map(Number);
      const [bCol, bRow] = b.split(':').map(Number);
      return aRow - bRow || aCol - bCol;
    });
}

/** Read one painted pixel from the touch grid's body canvas at a CSS-pixel
 *  point (viewport coordinates), for canvas-only current/selection paint. */
export async function touchGridPixel(page: Page, point: Point): Promise<[number, number, number]> {
  return page.evaluate(({ x, y }) => {
    const canvas = document.querySelector('[data-glide-touch-grid] .dvn-underlay canvas') as HTMLCanvasElement | null;
    if (!canvas) throw new Error('missing touch grid canvas');
    const rect = canvas.getBoundingClientRect();
    const d = canvas.getContext('2d')!.getImageData(
      Math.round((x - rect.left) * (canvas.width / rect.width)),
      Math.round((y - rect.top) * (canvas.height / rect.height)),
      1,
      1,
    ).data;
    return [d[0], d[1], d[2]] as [number, number, number];
  }, point);
}

/** Genuine row-header selections (ARIA mirror rows with aria-selected). */
export async function selectedRows(page: Page): Promise<number[]> {
  const rows = await page.locator('[data-glide-touch-grid] tbody tr[role="row"][aria-selected="true"]')
    .evaluateAll(elements => elements.map(element => Number(element.getAttribute('aria-rowindex')) - 2));
  return rows.filter(Number.isFinite).sort((a, b) => a - b);
}

/** Genuine column-header selections, as their visible header titles. */
export async function selectedColumnHeaders(page: Page): Promise<string[]> {
  return page.locator('[data-glide-touch-grid] thead th[role="columnheader"][aria-selected="true"]')
    .evaluateAll(elements => elements
      .map(element => (element.textContent ?? '').trim())
      .filter(Boolean));
}

export async function expectSelected(page: Page, expected: string[]) {
  const sorted = [...expected].sort((a, b) => {
    const [aCol, aRow] = a.split(':').map(Number);
    const [bCol, bRow] = b.split(':').map(Number);
    return aRow - bRow || aCol - bCol;
  });
  await expect.poll(() => selectedCells(page), { timeout: 3000 }).toEqual(sorted);
}

export async function expectFocusedEditor(page: Page, value: string) {
  const field = editorFields(page).first();
  await expect(field).toBeVisible();
  await expect(field).toBeFocused();
  await expect(field).toHaveValue(value);
}

/** Whether the active project matches the fork's coarse-pointer editor CSS. */
export const coarsePointer = (page: Page) => page.evaluate(() => matchMedia('(pointer: coarse)').matches);

type FocusSample = { fontSize: string; zoom: string; transform: string };

/** Record the native field's computed typography on the document's capture
 *  focus event — before focus zoom or iOS text autosizing can intervene. */
export async function installEditorFocusProbe(page: Page) {
  await page.evaluate(() => {
    const probeWindow = window as unknown as {
      __forkFocusLog?: FocusSample[];
      __forkFocusProbeInstalled?: boolean;
    };
    probeWindow.__forkFocusLog = [];
    if (probeWindow.__forkFocusProbeInstalled) return;
    probeWindow.__forkFocusProbeInstalled = true;
    document.addEventListener('focus', event => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (!target.matches('[data-glide-overlay-layer] input, [data-glide-overlay-layer] textarea')) return;
      const cs = getComputedStyle(target);
      probeWindow.__forkFocusLog!.push({
        fontSize: cs.fontSize,
        zoom: cs.zoom,
        transform: cs.transform,
      });
    }, true);
  });
}

async function expectNativeFocusSamples(page: Page) {
  const samples = await page.evaluate(() =>
    (window as unknown as { __forkFocusLog?: FocusSample[] }).__forkFocusLog ?? []);
  expect(samples.length).toBeGreaterThan(0);
  expect(samples.every(sample => sample.fontSize === '16px' && sample.transform !== 'none' && Number(sample.zoom) === 1)).toBe(true);
}

type NativeEditorMetrics = {
  fontSize: string;
  zoom: string;
  transform: string;
  scale: number;
  transformOrigin: string;
  lineHeight: number;
  paddingLeft: number;
  offsetWidth: number;
  offsetHeight: number;
  rect: { x: number; y: number; width: number; height: number };
  container: { x: number; y: number; width: number; height: number };
};

async function measureNativeEditorField(page: Page, selector: string, containerSelector: string): Promise<NativeEditorMetrics> {
  return page.evaluate(({ selector, containerSelector }) => {
    const el = document.querySelector(selector) as HTMLInputElement | HTMLTextAreaElement | null;
    if (!el) throw new Error(`missing ${selector}`);
    const container = el.closest(containerSelector)?.getBoundingClientRect();
    if (!container) throw new Error(`missing container ${containerSelector}`);
    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    const matrix = new DOMMatrixReadOnly(cs.transform === 'none' ? undefined : cs.transform);
    return {
      fontSize: cs.fontSize,
      zoom: cs.zoom,
      transform: cs.transform,
      scale: matrix.a,
      transformOrigin: cs.transformOrigin,
      lineHeight: parseFloat(cs.lineHeight),
      paddingLeft: parseFloat(cs.paddingLeft),
      offsetWidth: el.offsetWidth,
      offsetHeight: el.offsetHeight,
      rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
      container: { x: container.x, y: container.y, width: container.width, height: container.height },
    };
  }, { selector, containerSelector });
}

function expectNativeEditorDerived(m: NativeEditorMetrics, scale: number) {
  expect(parseFloat(m.fontSize)).toBeCloseTo(16, 3);
  expect(Number(m.zoom || 1)).toBeCloseTo(1, 3);
  expect(m.transform).not.toBe('none');
  expect(m.scale).toBeCloseTo(scale, 4);
  expect(m.transformOrigin).toBe('0px 0px');
  expect(Math.abs(m.offsetWidth * m.scale - m.container.width)).toBeLessThan(1);
  expect(Math.abs(m.offsetHeight * m.scale - m.container.height)).toBeLessThan(1);
  expect(Math.abs(m.rect.x - m.container.x)).toBeLessThan(0.6);
  expect(Math.abs(m.rect.y - m.container.y)).toBeLessThan(0.6);
  expect(Math.abs(m.rect.width - m.container.width)).toBeLessThan(0.6);
  expect(Math.abs(m.rect.height - m.container.height)).toBeLessThan(0.6);
}

/** Stock textarea cell editor: 16px before focus, transform-scaled with exact
 *  clip-region geometry, zero inset, and line-height matching the visual box. */
export async function expectNativeTextareaEditor(page: Page, scale: number) {
  const textarea = await measureNativeEditorField(page, '[data-glide-overlay-layer] textarea', '.gdg-clip-region');
  expectNativeEditorDerived(textarea, scale);
  expect(textarea.paddingLeft).toBe(0);
  expect(textarea.lineHeight * textarea.scale).toBeCloseTo(textarea.rect.height, 1);
  await expectNativeFocusSamples(page);
}

/** Painted picker editor: transparent native input scaled while its visible
 *  face keeps the canvas font; visual padding/line-height stay aligned. */
export async function expectNativePickerEditor(page: Page, scale: number) {
  const overlay = page.locator('[data-glide-overlay-layer] [data-picker-field]').first();
  const pickerInput = await measureNativeEditorField(page, '[data-glide-overlay-layer] [data-picker-field] input', '[data-picker-field]');
  expectNativeEditorDerived(pickerInput, scale);
  const pickerFace = await overlay.evaluate(field => {
    const span = field.querySelector('span.absolute');
    if (!span) throw new Error('missing picker face');
    const cs = getComputedStyle(span);
    return { fontSize: cs.fontSize, lineHeight: parseFloat(cs.lineHeight), paddingLeft: parseFloat(cs.paddingLeft) };
  });
  expect(parseFloat(pickerFace.fontSize)).toBeCloseTo(13, 3);
  expect(pickerInput.paddingLeft * pickerInput.scale).toBeCloseTo(pickerFace.paddingLeft, 2);
  expect(pickerInput.lineHeight * pickerInput.scale).toBeCloseTo(pickerFace.lineHeight, 1);
  await expectNativeFocusSamples(page);
}

/** Custom kit text input (inline width/height 100%): flex shrinking must not
 *  defeat the inverse height, so the visual box equals the clip. */
export async function expectNativeCustomTextEditor(page: Page, scale: number) {
  const input = await measureNativeEditorField(page, '[data-glide-overlay-layer] input.ui-input', '.gdg-clip-region');
  expectNativeEditorDerived(input, scale);
  await expectNativeFocusSamples(page);
}

/** Interaction pacing only: a slow second tap must land outside the 500/1000ms
 *  double-tap window, and a long hold must cross the hold threshold. */
export async function pace(page: Page, ms: number) {
  await page.evaluate(ms => new Promise<void>(resolve => setTimeout(resolve, ms)), ms);
}

/** Wait until native scrolling (including momentum) settles. */
export async function waitForScrollSettle(page: Page, scroller: ReturnType<Page['locator']>) {
  let previous = Number.NaN;
  await expect.poll(async () => {
    const top = await scroller.evaluate(el => el.scrollTop);
    await page.evaluate(() => new Promise<void>(resolve =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    const next = await scroller.evaluate(el => el.scrollTop);
    const stable = Math.abs(next - top) < 0.5 && Math.abs(next - previous) < 0.5;
    previous = next;
    return stable;
  }, { timeout: 4000 }).toBe(true);
}

/** Computed user-select must be none (Safari's blue mirror highlight guard). */
export async function expectUserSelectNone(page: Page, selector: string) {
  const values = await page.locator(selector).first().evaluate(el => {
    const cs = getComputedStyle(el);
    return [cs.userSelect, cs.getPropertyValue('-webkit-user-select'), cs.getPropertyValue('user-select')];
  });
  expect(values, `user-select none on ${selector}`).toContain('none');
}

export async function expectNoDocumentSelection(page: Page) {
  await expect.poll(() => page.evaluate(() => window.getSelection()?.toString() ?? ''), { timeout: 2000 }).toBe('');
}

/** Let React, Glide's deferred focus and the debounced ARIA mirror settle. */
export async function nextFrames(page: Page, count = 6) {
  await page.evaluate(count => new Promise<void>(resolve => {
    let left = count;
    const tick = () => {
      left -= 1;
      if (left <= 0) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), count);
}

export async function dragBetween(page: Page, from: Point, to: Point, steps = 6) {
  const touch = await touchDriver(page);
  await touch.start([{ id: 1, x: from.x, y: from.y }]);
  await touch.move([{ id: 1, x: to.x, y: to.y }], steps);
  await touch.end([1]);
}
