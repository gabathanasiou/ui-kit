/* fork: touch selection handles — DOM measurement helpers (no React). */
import {
    TOUCH_HANDLE_DIRECTIONS,
    cellColumnAtX,
    cellRowAtY,
    handleHitRects,
    intersectRects,
} from "./touch-selection-handles-geometry.js";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/* Painted controls (picker/glyph/action lanes and full-cell controls) own
   their taps: query the cells under each handle hit band and return their
   real rects in layer-local coordinates. Re-check if a control-forced
   fallback grip moves into cells outside the natural band. */
export function measureTouchControlRects({
    handles,
    localRect,
    opts,
    range,
    visibleRegion,
    getBounds,
    getControlRects,
    body,
    layerRect,
    sx,
    sy,
}) {
    const controlRects = [];
    if (typeof getControlRects !== "function") return controlRects;
    const r = (n) => Math.round(n * 100) / 100;
    const seenCells = new Set();
    const seenRects = new Set();
    const extras = visibleRegion && visibleRegion.extras ? visibleRegion.extras : null;
    const freezeRegion = extras ? extras.freezeRegion : null;
    const freezeCount = freezeRegion && Number.isFinite(freezeRegion.width) ? Math.max(0, Math.floor(freezeRegion.width)) : 0;
    const frozenEndCol = freezeCount > 0 ? opts.markerOffset + freezeCount - 1 : opts.markerOffset - 1;
    const refRow = clamp(range.y, 0, opts.maxRow);
    const refCol = clamp(range.x, opts.minCol, opts.maxCol);
    const qMinX = body.x + 0.01;
    const qMaxX = body.x + Math.max(0.02, body.width) - 0.01;
    const qMinY = body.y + 0.01;
    const qMaxY = body.y + Math.max(0.02, body.height) - 0.01;
    const collectLocalRect = (hit) => {
        let added = false;
        const clientHit = intersectRects({
            x: layerRect.left + hit.x * sx,
            y: layerRect.top + hit.y * sy,
            width: hit.width * sx,
            height: hit.height * sy,
        }, body);
        if (!clientHit) return false;
        const x0 = clamp(clientHit.x, qMinX, qMaxX);
        const x1 = clamp(clientHit.x + clientHit.width, qMinX, qMaxX);
        const y0 = clamp(clientHit.y, qMinY, qMaxY);
        const y1 = clamp(clientHit.y + clientHit.height, qMinY, qMaxY);
        let c0 = cellColumnAtX(x0, refRow, refCol, opts, getBounds, frozenEndCol);
        let c1 = cellColumnAtX(x1, refRow, refCol, opts, getBounds, frozenEndCol);
        let r0 = cellRowAtY(y0, refCol, refRow, opts, getBounds);
        let r1 = cellRowAtY(y1, refCol, refRow, opts, getBounds);
        if (c0 > c1) { const t = c0; c0 = c1; c1 = t; }
        if (r0 > r1) { const t = r0; r0 = r1; r1 = t; }
        c0 = Math.max(opts.minCol, c0);
        c1 = Math.min(opts.maxCol, c1);
        r0 = Math.max(0, r0);
        r1 = Math.min(opts.maxRow, r1);
        for (let row = r0; row <= r1; row += 1) {
            for (let col = c0; col <= c1; col += 1) {
                const cellKey = `${col}:${row}`;
                if (seenCells.has(cellKey)) continue;
                seenCells.add(cellKey);
                const rects = getControlRects(col, row);
                if (!Array.isArray(rects)) continue;
                for (const rect of rects) {
                    if (!rect || !(rect.width > 0) || !(rect.height > 0)) continue;
                    const local = {
                        x: (rect.x - layerRect.left) / sx,
                        y: (rect.y - layerRect.top) / sy,
                        width: rect.width / sx,
                        height: rect.height / sy,
                    };
                    const key = `${r(local.x)}:${r(local.y)}:${r(local.width)}:${r(local.height)}`;
                    if (!seenRects.has(key)) {
                        seenRects.add(key);
                        controlRects.push(local);
                        added = true;
                    }
                }
            }
        }
        return added;
    };
    for (const dir of TOUCH_HANDLE_DIRECTIONS) {
        if (handles[dir] == null) continue;
        for (const hit of handleHitRects(dir, localRect)) collectLocalRect(hit);
    }
    if (controlRects.length > 0) {
        for (let pass = 0; pass < 8; pass += 1) {
            let added = false;
            for (const dir of TOUCH_HANDLE_DIRECTIONS) {
                if (handles[dir] == null) continue;
                for (const hit of handleHitRects(dir, localRect, controlRects)) {
                    if (collectLocalRect(hit)) added = true;
                }
            }
            if (!added) break;
        }
    }
    controlRects.sort((a, b) => a.x - b.x || a.y - b.y || a.width - b.width || a.height - b.height);
    return controlRects;
}

/* The real Glide scroller is a SIBLING of the canvas underlay (not an
   ancestor), so locate it from the owning underlay's parent. */
export function gridScroller(canvas) {
    if (!canvas) return null;
    const underlay = canvas.closest ? canvas.closest(".dvn-underlay") : null;
    const root = underlay && underlay.parentElement ? underlay.parentElement : canvas.parentElement;
    const sibling = root && root.querySelector ? root.querySelector(".dvn-scroller") : null;
    return sibling || (canvas.closest ? canvas.closest(".dvn-scroller") : null);
}

/* Client body rect of the grid: canvas content box (inside table-outline
   bleed), clipped to the scroller viewport and below the header canvas. */
export function gridBodyRect(canvas) {
    if (!canvas || typeof canvas.getBoundingClientRect !== "function") return null;
    const raw = canvas.getBoundingClientRect();
    if (!raw || !(raw.width > 0) || !(raw.height > 0)) return null;
    const sx = canvas.offsetWidth > 0 ? raw.width / canvas.offsetWidth : 1;
    const sy = canvas.offsetHeight > 0 ? raw.height / canvas.offsetHeight : 1;
    const margin = Number((canvas.getAttribute && canvas.getAttribute("data-glide-outline-margin")) || 0) || 0;
    let rect = {
        x: raw.left + margin * sx,
        y: raw.top + margin * sy,
        width: raw.width - margin * 2 * sx,
        height: raw.height - margin * 2 * sy,
    };
    const scroller = gridScroller(canvas);
    if (scroller) {
        const sr = scroller.getBoundingClientRect();
        if (sr.width > 0 && sr.height > 0) {
            const x0 = Math.max(rect.x, sr.left);
            const y0 = Math.max(rect.y, sr.top);
            const w = Math.min(rect.x + rect.width, sr.right) - x0;
            const h = Math.min(rect.y + rect.height, sr.bottom) - y0;
            if (w > 0 && h > 0) rect = { x: x0, y: y0, width: w, height: h };
        }
    }
    const parent = canvas.parentElement;
    if (parent && parent.children) {
        for (const child of Array.from(parent.children)) {
            if (child === canvas || child.tagName !== "CANVAS") continue;
            const hr = child.getBoundingClientRect();
            if (hr.width > 0 && hr.height > 0) {
                const headerBottom = hr.bottom;
                if (headerBottom > rect.y && headerBottom < rect.y + rect.height) {
                    rect = { x: rect.x, y: headerBottom, width: rect.width, height: rect.y + rect.height - headerBottom };
                }
                break;
            }
        }
    }
    return rect.width > 0 && rect.height > 0 ? rect : null;
}

/**
 * Frozen pane boundary (viewport client px) for horizontal clipping. The
 * frozen prefix is the row-marker gutter (markerOffset) plus the frozen data
 * columns (visibleRegion.extras.freezeRegion.width); a scrolling-only range's
 * left edge clips to the last frozen column's right edge.
 */
export function frozenPaneInfo(getBounds, visibleRegion, markerOffset, refRow) {
    const extras = visibleRegion && visibleRegion.extras ? visibleRegion.extras : null;
    const region = extras && extras.freezeRegion ? extras.freezeRegion : null;
    const freezeCount = region && Number.isFinite(region.width) ? Math.max(0, Math.floor(region.width)) : 0;
    const marker = Number.isFinite(markerOffset) ? Math.max(0, Math.floor(markerOffset)) : 0;
    let frozenEndCol = -1;
    if (freezeCount > 0) frozenEndCol = marker + freezeCount - 1;
    else if (marker > 0) frozenEndCol = 0;
    if (frozenEndCol < 0 || typeof getBounds !== "function") return null;
    const b = getBounds(frozenEndCol, refRow);
    if (b == null || !Number.isFinite(b.x) || !Number.isFinite(b.width) || b.width <= 0) return null;
    return { frozenEndCol, boundary: b.x + b.width - 1 };
}

/** Visible viewport rect converted into the fixed handle layer's local space. */
export function viewportLocalRect(docWin, layerRect, sx, sy) {
    const vv = docWin ? docWin.visualViewport : null;
    const vp = vv && vv.width > 0 && vv.height > 0
        ? { x: vv.offsetLeft, y: vv.offsetTop, width: vv.width, height: vv.height }
        : { x: 0, y: 0, width: docWin ? docWin.innerWidth : 0, height: docWin ? docWin.innerHeight : 0 };
    return {
        x: (vp.x - layerRect.left) / sx,
        y: (vp.y - layerRect.top) / sy,
        width: vp.width / sx,
        height: vp.height / sy,
    };
}
