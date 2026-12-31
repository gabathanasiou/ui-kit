import { describe, expect, it } from 'vitest';

// @ts-expect-error Vendored JS helper has no declaration file in the kit TS graph.
import { localOverlayPosition, portalOriginFromRect } from '../../vendor/glide-data-grid/dist/esm/internal/data-grid-overlay-editor/overlay-position.js';

const target = { x: 563, y: 224 };

describe('portal-local overlay geometry', () => {
  it('keeps the target unchanged for an origin portal at 0,0', () => {
    const origin = portalOriginFromRect({ left: 0, top: 0 });
    expect(origin).toEqual({ x: 0, y: 0 });
    expect(localOverlayPosition(target, origin)).toEqual(target);
  });

  it('subtracts a shifted fixed portal origin from the viewport target', () => {
    const origin = portalOriginFromRect({ left: 120, top: 70 });
    const local = localOverlayPosition(target, origin);
    expect(local).toEqual({ x: 443, y: 154 });
    // Re-composing origin + local lands back on the cell in viewport space.
    expect({ x: origin.x + local.x, y: origin.y + local.y }).toEqual(target);
  });

  it('accounts for the portal client border (padding-box origin)', () => {
    const origin = portalOriginFromRect({ left: 120, top: 70 }, 5, 3);
    expect(origin).toEqual({ x: 125, y: 73 });
    expect(localOverlayPosition(target, origin)).toEqual({ x: 438, y: 151 });
  });

  it('compensates a negative visual-viewport-style origin shift', () => {
    const origin = portalOriginFromRect({ left: -65, top: -5.8 });
    const local = localOverlayPosition(target, origin);
    expect(local).toEqual({ x: 628, y: 229.8 });
    expect({ x: origin.x + local.x, y: origin.y + local.y }).toEqual(target);
  });
});
