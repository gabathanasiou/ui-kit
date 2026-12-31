import type { Page } from '@playwright/test';
import { setFloatingEngineMode } from './helpers';

export type FloatingEngineTestMode = 'legacy' | 'next';

/** Open the playground route on the requested floating engine. Legacy is the
 *  default (fresh context); next is the localStorage opt-in, applied before the
 *  route's React tree mounts (the helper reloads the already-loaded route). */
export async function enterFloatingEngine(page: Page, mode: FloatingEngineTestMode, route: string) {
  await page.goto(route, { waitUntil: 'load' });
  if (mode === 'next') await setFloatingEngineMode(page, 'next');
  /* Clear any browser scroll restoration from the previous mode's reload so
     each flow starts from a deterministic position before its own scroll. */
  await page.evaluate(() => new Promise<void>(resolve => {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
}

/** Deterministic element scroll (instant, centered) shared by the parity flows. */
export async function scrollToTestElement(page: Page, selector: string, block: 'center' | 'start' = 'center') {
  await page.evaluate(([sel, blk]) => {
    document.querySelector(sel)?.scrollIntoView({ block: blk, behavior: 'instant' });
  }, [selector, block] as const);
}

export interface ScreenshotDiffResult {
  pixels: number;
  changed: number;
  big: number;
  changedPct: number;
  bigPct: number;
}

/** Compare two PNG screenshots in the browser canvas (same size expected).
 *  `changed` counts any RGB channel delta > 0; `big` counts delta > 8. */
export async function diffScreenshots(page: Page, legacy: Buffer, next: Buffer): Promise<ScreenshotDiffResult> {
  return page.evaluate(async ([a, b]) => {
    const load = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('screenshot decode failed'));
      img.src = src;
    });
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    const width = ia.naturalWidth;
    const height = ia.naturalHeight;
    if (ib.naturalWidth !== width || ib.naturalHeight !== height) {
      throw new Error(`screenshot dimensions differ: ${width}x${height} vs ${ib.naturalWidth}x${ib.naturalHeight}`);
    }
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2d canvas unavailable');
    ctx.drawImage(ia, 0, 0);
    const da = ctx.getImageData(0, 0, width, height).data;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(ib, 0, 0);
    const db = ctx.getImageData(0, 0, width, height).data;
    let changed = 0;
    let big = 0;
    for (let i = 0; i < da.length; i += 4) {
      let delta = 0;
      for (let c = 0; c < 3; c++) delta = Math.max(delta, Math.abs(da[i + c] - db[i + c]));
      if (delta > 0) changed++;
      if (delta > 8) big++;
    }
    const pixels = width * height;
    return {
      pixels,
      changed,
      big,
      changedPct: (changed / pixels) * 100,
      bigPct: (big / pixels) * 100,
    };
  }, [`data:image/png;base64,${legacy.toString('base64')}`, `data:image/png;base64,${next.toString('base64')}`] as const);
}

export interface RingInfo {
  rect: { x: number; y: number; width: number; height: number };
  position: string;
  visibility: string;
  inLayer: boolean;
  parentTag: string | null;
}

/** The long-press progress ring is a pointer-transparent positioned div whose
 *  direct child is the two-circle SVG. */
export async function ringInfo(page: Page): Promise<RingInfo | null> {
  return page.evaluate(() => {
    for (const host of Array.from(document.querySelectorAll('div'))) {
      const svg = host.querySelector(':scope > svg');
      if (!svg || svg.querySelectorAll('circle').length < 2) continue;
      const cs = getComputedStyle(host);
      if (cs.pointerEvents !== 'none') continue;
      if (cs.position !== 'fixed' && cs.position !== 'absolute') continue;
      const r = host.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      return {
        rect: { x: r.x, y: r.y, width: r.width, height: r.height },
        position: cs.position,
        visibility: cs.visibility,
        inLayer: !!host.closest('[data-floating-layer]'),
        parentTag: host.parentElement?.tagName ?? null,
      };
    }
    return null;
  });
}

/** Freeze the ring's animated arc so a screenshot comparison is deterministic
 *  (the progress stroke otherwise advances between the two captures). */
export async function freezeRingArc(page: Page) {
  await page.evaluate(() => {
    for (const host of Array.from(document.querySelectorAll('div'))) {
      const svg = host.querySelector(':scope > svg');
      if (!svg || svg.querySelectorAll('circle').length < 2) continue;
      if (getComputedStyle(host).pointerEvents !== 'none') continue;
      const circle = svg.querySelectorAll('circle')[1] as SVGCircleElement | undefined;
      circle?.style.setProperty('stroke-dashoffset', '0', 'important');
      circle?.style.setProperty('stroke-dasharray', '251.327', 'important');
    }
  });
}
