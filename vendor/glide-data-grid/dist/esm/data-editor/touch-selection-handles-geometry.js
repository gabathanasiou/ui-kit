/* fork: touch selection handles — pure geometry (no React, no DOM).
 *
 * Selection and column coordinates are Glide's INTERNAL, marker-inclusive
 * coordinates: row markers occupy column 0 when `markerOffset === 1`, so data
 * column 0 is index 1 and a range never starts below `markerOffset`.
 * Client rects are `{ x, y, width, height }` in viewport CSS px; handle
 * layout is returned in the fixed layer's local CSS px (same space at 1×).
 */

export const TOUCH_HANDLE_DIRECTIONS = ["top", "right", "bottom", "left"];
/* Resting grip is a short rounded stroke parallel to the edge. */
export const TOUCH_HANDLE_LONG = 16;
export const TOUCH_HANDLE_THICK = 3;
/* Pressed/dragging feedback: solid dot morphing in place from the stroke
   (no stem or outward offset). ACTIVE_DISTANCE stays exported at 0 for API
   compatibility. */
export const TOUCH_HANDLE_ACTIVE_SIZE = 20;
export const TOUCH_HANDLE_ACTIVE_DISTANCE = 0;
export const TOUCH_HANDLE_GAP = 4;
/* Generous hit band (max 44 x 22): 11px inward tolerance + 11px outward.
   Painted control lanes/controls are carved out by the owner per cell; the
   remaining band keeps full size elsewhere (and copied test constants). */
export const TOUCH_HANDLE_HIT_IN = 11;
export const TOUCH_HANDLE_HIT_OUT = 11;
export const TOUCH_HANDLE_HIT_DEPTH = TOUCH_HANDLE_HIT_IN + TOUCH_HANDLE_HIT_OUT;
export const TOUCH_HANDLE_HIT_LENGTH = 44;
export const TOUCH_HANDLE_VIEW_MARGIN = 2;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function isResizableRangeSelect(rangeSelect) {
    return rangeSelect === undefined || rangeSelect === null || rangeSelect === "rect" || rangeSelect === "multi-rect";
}

export function normalizeHandleOptions(source) {
    const s = source || {};
    const columns = Number.isFinite(s.columns) ? Math.max(0, Math.floor(s.columns)) : 0;
    const rows = Number.isFinite(s.rows) ? Math.max(0, Math.floor(s.rows)) : 0;
    const markerOffset = Number.isFinite(s.markerOffset) ? Math.max(0, Math.floor(s.markerOffset)) : 0;
    return {
        columns,
        rows,
        markerOffset,
        rangeSelect: s.rangeSelect,
        minCol: markerOffset,
        maxCol: columns - 1,
        maxRow: rows - 1,
    };
}

/** Selection current range intersected with the grid bounds, or null. */
export function normalizeSelectionRange(selection, options) {
    const raw = selection && selection.current ? selection.current.range : null;
    if (raw == null) return null;
    const o = normalizeHandleOptions(options);
    if (o.columns <= o.markerOffset || o.rows <= 0) return null;
    const x = Math.floor(Number(raw.x));
    const y = Math.floor(Number(raw.y));
    const w = Math.max(1, Math.round(Number(raw.width)));
    const h = Math.max(1, Math.round(Number(raw.height)));
    if (![x, y, w, h].every(Number.isFinite)) return null;
    const left = Math.max(x, o.minCol);
    const right = Math.min(x + w - 1, o.maxCol);
    const top = Math.max(y, 0);
    const bottom = Math.min(y + h - 1, o.maxRow);
    if (right < left || bottom < top) return null;
    return { x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
}

function compactSelectionItems(compact) {
    if (compact == null || !Array.isArray(compact.items)) return [];
    const items = [];
    for (const item of compact.items) {
        if (!Array.isArray(item) || item.length < 2) continue;
        const start = Math.floor(Number(item[0]));
        const end = Math.floor(Number(item[1]));
        if (Number.isFinite(start) && Number.isFinite(end) && end > start) items.push([start, end]);
    }
    return items;
}
function hasInRangeItem(items, min, max) {
    if (!(max >= min)) return false;
    return items.some(([start, end]) => Math.max(min, start) < Math.min(max + 1, end));
}
/* One contiguous selected slice clipped to [min, max] inclusive; null for gaps/outside. */
function contiguousCompactSpan(items, min, max) {
    if (!(max >= min)) return null;
    const clipped = [];
    for (const [start, end] of items) {
        const a = Math.max(min, start);
        const b = Math.min(max + 1, end);
        if (b > a) clipped.push([a, b]);
    }
    if (clipped.length === 0) return null;
    clipped.sort((a, b) => a[0] - b[0]);
    let spanEnd = clipped[0][1];
    for (let i = 1; i < clipped.length; i++) {
        if (clipped[i][0] > spanEnd) return null;
        spanEnd = Math.max(spanEnd, clipped[i][1]);
    }
    return { start: clipped[0][0], end: spanEnd };
}

/**
 * Resolve the active selection shape into a marker-inclusive data rect plus
 * its interaction mode: a cell range (`current`), or a native contiguous
 * whole-row / whole-column selection (no `current`). Row selections span the
 * real data columns; column selections span the real data rows. Marker gutter,
 * trailing action columns and the synthetic add row are excluded by the
 * options' column/row bounds.
 */
export function normalizeHandleSelection(selection, options) {
    const o = normalizeHandleOptions(options);
    if (selection == null || o.columns <= o.markerOffset || o.rows <= 0) return null;
    if (selection.current != null) {
        if (!isResizableRangeSelect(o.rangeSelect)) return null;
        const range = normalizeSelectionRange(selection, o);
        return range ? { mode: "range", range } : null;
    }
    const rowItems = compactSelectionItems(selection.rows);
    const colItems = compactSelectionItems(selection.columns);
    const rowHas = hasInRangeItem(rowItems, 0, o.maxRow);
    const colHas = hasInRangeItem(colItems, o.minCol, o.maxCol);
    if (rowHas && colHas) return null;
    if (rowHas) {
        const span = contiguousCompactSpan(rowItems, 0, o.maxRow);
        if (span == null) return null;
        return {
            mode: "rows",
            span,
            range: { x: o.minCol, y: span.start, width: o.maxCol - o.minCol + 1, height: span.end - span.start },
        };
    }
    if (colHas) {
        const span = contiguousCompactSpan(colItems, o.minCol, o.maxCol);
        if (span == null) return null;
        return {
            mode: "columns",
            span,
            range: { x: span.start, y: 0, width: span.end - span.start, height: o.rows },
        };
    }
    return null;
}

/** Client rect of a range (first-cell top-left to last-cell bottom-right). */
export function selectionRectFromBounds(range, getBounds) {
    if (range == null || typeof getBounds !== "function") return null;
    const tl = getBounds(range.x, range.y);
    const br = getBounds(range.x + range.width - 1, range.y + range.height - 1);
    if (tl == null || br == null) return null;
    if (![tl.x, tl.y, br.x, br.y, br.width, br.height].every((n) => typeof n === "number" && Number.isFinite(n))) return null;
    /* getBounds pads each cell by +1px (shared gridline); trim the last edge
       to the painted cell edge (the same subtraction the selection ring does). */
    const width = br.x + br.width - 1 - tl.x;
    const height = br.y + br.height - 1 - tl.y;
    if (!(width > 0) || !(height > 0)) return null;
    return { x: tl.x, y: tl.y, width, height };
}

export function intersectRects(a, b) {
    if (a == null || b == null) return null;
    const x0 = Math.max(a.x, b.x);
    const y0 = Math.max(a.y, b.y);
    const width = Math.min(a.x + a.width, b.x + b.width) - x0;
    const height = Math.min(a.y + a.height, b.y + b.height) - y0;
    return width > 0 && height > 0 ? { x: x0, y: y0, width, height } : null;
}

/** Split `rect` around one overlapping cut rect, returning disjoint fragments. */
export function subtractRect(rect, cut) {
    if (rect == null) return [];
    if (cut == null) return [rect];
    const x0 = Math.max(rect.x, cut.x);
    const y0 = Math.max(rect.y, cut.y);
    const x1 = Math.min(rect.x + rect.width, cut.x + cut.width);
    const y1 = Math.min(rect.y + rect.height, cut.y + cut.height);
    if (!(x1 > x0 && y1 > y0)) return [rect];
    const right = rect.x + rect.width;
    const bottom = rect.y + rect.height;
    const out = [];
    if (y0 > rect.y) out.push({ x: rect.x, y: rect.y, width: rect.width, height: y0 - rect.y });
    if (y1 < bottom) out.push({ x: rect.x, y: y1, width: rect.width, height: bottom - y1 });
    if (x0 > rect.x) out.push({ x: rect.x, y: y0, width: x0 - rect.x, height: y1 - y0 });
    if (x1 < right) out.push({ x: x1, y: y0, width: right - x1, height: y1 - y0 });
    return out;
}

/** Subtract every cut rect from each input rect; no fragment overlaps a cut. */
export function subtractRects(rects, cuts) {
    let out = Array.isArray(rects) ? rects.filter((rect) => rect != null) : [];
    if (!Array.isArray(cuts) || cuts.length === 0) return out;
    for (const cut of cuts) {
        if (cut == null || !(cut.width > 0) || !(cut.height > 0)) continue;
        const next = [];
        for (const rect of out) next.push(...subtractRect(rect, cut));
        out = next;
        if (out.length === 0) break;
    }
    return out;
}

/* A scrolling-only selection can scroll under the frozen pane: clip its left
   edge to the last frozen column's right boundary (or hide it entirely). */
export function clipFrozenSelection(rect, frozenBoundary) {
    if (rect == null) return null;
    if (!Number.isFinite(frozenBoundary)) return rect;
    const right = rect.x + rect.width;
    if (frozenBoundary <= rect.x) return rect;
    if (frozenBoundary >= right) return null;
    return { x: frozenBoundary, y: rect.y, width: right - frozenBoundary, height: rect.height };
}

/**
 * Per-edge resize eligibility from the TRUE logical grid bounds (not the
 * clipped viewport): rows excludes the trailing add row; columns includes the
 * marker gutter (min column = markerOffset); rangeSelect must allow ranges.
 * A direction is available only while the selection can still extend that
 * way. Full-grid selections yield no handles; corners/single rows/cols keep
 * only their extendable edges.
 */
export function handleEligibility(range, options, mode = "range") {
    const o = normalizeHandleOptions(options);
    const none = { top: false, right: false, bottom: false, left: false };
    if (range == null || o.columns <= o.markerOffset || o.rows <= 0) return none;
    if (mode !== "rows" && mode !== "columns" && !isResizableRangeSelect(o.rangeSelect)) return none;
    const right = range.x + range.width - 1;
    const bottom = range.y + range.height - 1;
    if (mode === "rows") {
        return { top: range.y > 0, right: false, bottom: bottom < o.maxRow, left: false };
    }
    if (mode === "columns") {
        return { top: false, right: right < o.maxCol, bottom: false, left: range.x > o.minCol };
    }
    return {
        top: range.y > 0,
        right: right < o.maxCol,
        bottom: bottom < o.maxRow,
        left: range.x > o.minCol,
    };
}

/**
 * Resting strokes at the edge midpoints; the active grip is a 20px solid dot
 * centered on the SAME point (morph in place, no stem/outward offset),
 * clamped only if needed to keep it inside the visible viewport (`viewport`
 * is the visible rect in layer-local coordinates). For every direction the
 * resting/active visuals keep the SAME hit geometry (see handleHitRects).
 */
export function handleLayout(rect, activeHandle, eligibility, viewport) {
    if (rect == null) return null;
    const active = TOUCH_HANDLE_DIRECTIONS.includes(activeHandle) ? activeHandle : null;
    const offset = TOUCH_HANDLE_GAP + TOUCH_HANDLE_THICK / 2;
    const midX = rect.x + rect.width / 2;
    const midY = rect.y + rect.height / 2;
    const right = rect.x + rect.width;
    const bottom = rect.y + rect.height;
    const radius = TOUCH_HANDLE_ACTIVE_SIZE / 2;
    const clampActive = (x, y) => {
        if (!viewport) return { x, y };
        const minX = viewport.x + radius + TOUCH_HANDLE_VIEW_MARGIN;
        const maxX = viewport.x + viewport.width - radius - TOUCH_HANDLE_VIEW_MARGIN;
        const minY = viewport.y + radius + TOUCH_HANDLE_VIEW_MARGIN;
        const maxY = viewport.y + viewport.height - radius - TOUCH_HANDLE_VIEW_MARGIN;
        return {
            x: minX <= maxX ? clamp(x, minX, maxX) : x,
            y: minY <= maxY ? clamp(y, minY, maxY) : y,
        };
    };
    const rest = {
        top: [midX, rect.y - offset],
        right: [right + offset, midY],
        bottom: [midX, bottom + offset],
        left: [rect.x - offset, midY],
    };
    const out = {};
    for (const dir of TOUCH_HANDLE_DIRECTIONS) {
        const isActive = active === dir;
        const eligible = eligibility == null || eligibility[dir] !== false;
        if (!eligible && !isActive) continue;
        if (isActive) {
            const c = clampActive(rest[dir][0], rest[dir][1]);
            out[dir] = { x: c.x, y: c.y, width: TOUCH_HANDLE_ACTIVE_SIZE, height: TOUCH_HANDLE_ACTIVE_SIZE, active: true };
        }
        else {
            const horizontal = dir === "top" || dir === "bottom";
            out[dir] = {
                x: rest[dir][0],
                y: rest[dir][1],
                width: horizontal ? TOUCH_HANDLE_LONG : TOUCH_HANDLE_THICK,
                height: horizontal ? TOUCH_HANDLE_THICK : TOUCH_HANDLE_LONG,
                active: false,
            };
        }
    }
    return out;
}

function boundingBox(rects) {
    if (!Array.isArray(rects) || rects.length === 0) return null;
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;
    for (const rect of rects) {
        if (rect == null) continue;
        left = Math.min(left, rect.x);
        top = Math.min(top, rect.y);
        right = Math.max(right, rect.x + rect.width);
        bottom = Math.max(bottom, rect.y + rect.height);
    }
    return Number.isFinite(left) ? { x: left, y: top, width: right - left, height: bottom - top } : null;
}

/* Find the nearest free interval (length `depth`) in the edge's cross-axis
   domain. Painted controls on both sides of a boundary can carve the whole
   natural band; the fallback slides a full-depth grip into the closest
   non-control space (inside the cell or just outside its edge) instead of
   shrinking or disappearing. */
function fallbackHitRect(dir, rect, blocks, horizontal, length, inX, inY) {
    const depth = TOUCH_HANDLE_HIT_DEPTH;
    const right = rect.x + rect.width;
    const bottom = rect.y + rect.height;
    const bandY = rect.y + (rect.height - length) / 2;
    const bandX = rect.x + (rect.width - length) / 2;
    const domainStart = horizontal
        ? (dir === "top" ? rect.y - depth : rect.y)
        : (dir === "left" ? rect.x - depth : rect.x);
    const domainEnd = horizontal
        ? (dir === "top" ? bottom : bottom + depth)
        : (dir === "left" ? right : right + depth);
    const idealStart = horizontal
        ? (dir === "top" ? rect.y - TOUCH_HANDLE_HIT_OUT : bottom - TOUCH_HANDLE_HIT_IN)
        : (dir === "left" ? rect.x - TOUCH_HANDLE_HIT_OUT : right - TOUCH_HANDLE_HIT_IN);
    const alongStart = horizontal ? bandX : bandY;
    const alongEnd = alongStart + length;
    const cuts = [];
    for (const cut of blocks) {
        if (cut == null || !(cut.width > 0) || !(cut.height > 0)) continue;
        const cutAlongStart = horizontal ? cut.x : cut.y;
        const cutAlongEnd = cutAlongStart + (horizontal ? cut.width : cut.height);
        if (cutAlongEnd <= alongStart || cutAlongStart >= alongEnd) continue;
        const cutCrossStart = horizontal ? cut.y : cut.x;
        const cutCrossEnd = cutCrossStart + (horizontal ? cut.height : cut.width);
        const a = Math.max(domainStart, cutCrossStart);
        const b = Math.min(domainEnd, cutCrossEnd);
        if (b > a) cuts.push([a, b]);
    }
    cuts.sort((a, b) => a[0] - b[0]);
    const gaps = [];
    let cursor = domainStart;
    for (const [a, b] of cuts) {
        if (a > cursor) gaps.push([cursor, a]);
        cursor = Math.max(cursor, b);
    }
    if (cursor < domainEnd) gaps.push([cursor, domainEnd]);
    let chosen = null;
    let chosenScore = Infinity;
    for (const [a, b] of gaps) {
        if (b - a < depth - 1e-6) continue;
        const start = Math.min(Math.max(idealStart, a), b - depth);
        const score = Math.abs(start - idealStart);
        if (score < chosenScore) {
            chosen = [start, start + depth];
            chosenScore = score;
        }
    }
    if (chosen === null) return null;
    const [crossStart, crossEnd] = chosen;
    const crossSize = crossEnd - crossStart;
    const overlapsSelection = horizontal
        ? crossEnd > rect.y && crossStart < bottom
        : crossEnd > rect.x && crossStart < right;
    let alongA = alongStart;
    let alongB = alongEnd;
    if (overlapsSelection) {
        /* Inside the selection, trim the same corner zones as the normal
           inward tab so perpendicular handles keep their own hit bands. */
        const trimmedA = horizontal
            ? Math.max(bandX, rect.x + inX)
            : Math.max(bandY, rect.y + inY);
        const trimmedB = horizontal
            ? Math.min(bandX + length, right - inX)
            : Math.min(bandY + length, bottom - inY);
        if (trimmedB - trimmedA < length - 1e-6) {
            alongA = trimmedA;
            alongB = trimmedB;
        }
    }
    const makeRect = (a, b) => horizontal
        ? { x: a, y: crossStart, width: b - a, height: crossSize }
        : { x: crossStart, y: a, width: crossSize, height: b - a };
    if (!(alongB > alongA) || !(crossSize > 0)) return null;
    const result = makeRect(alongA, alongB);
    const full = makeRect(alongStart, alongEnd);
    let conflicts = false;
    for (const other of ["top", "right", "bottom", "left"]) {
        if (other === dir) continue;
        for (const sibling of handleHitRects(other, rect)) {
            if (intersectRects(full, sibling) !== null) {
                conflicts = true;
                break;
            }
        }
        if (conflicts) break;
    }
    if (!conflicts) return full;
    /* Trimming may still collide with a perpendicular sibling in narrow
       cells; shrink along the edge until free rather than overlapping it. */
    for (const other of ["top", "right", "bottom", "left"]) {
        if (other === dir) continue;
        for (const sibling of handleHitRects(other, rect)) {
            if (intersectRects(result, sibling) !== null) return null;
        }
    }
    return result;
}

/**
 * Disjoint layer-space hit rectangles (1 or 2 per edge): an outer band
 * (11px outward, up to 44px along the edge) plus a corner-trimmed inward tab
 * (up to 11px inward). Together the band is ~44x22; trimming the inner tab
 * keeps neighbouring handle hit zones disjoint and protects cell corners and
 * cell centres. `blockedRects` (painted control lanes/glyphs in layer-local
 * coordinates) are carved out without shrinking the hit band anywhere else;
 * when controls cover both sides of an edge, a full-depth non-control fallback
 * grip is placed at the nearest free space.
 */
export function handleHitRects(dir, rect, blockedRects) {
    if (rect == null) return [];
    const horizontal = dir === "top" || dir === "bottom";
    const length = Math.min(horizontal ? rect.width : rect.height, TOUCH_HANDLE_HIT_LENGTH);
    const inX = Math.min(TOUCH_HANDLE_HIT_IN, Math.max(0, rect.width / 2 - 0.5));
    const inY = Math.min(TOUCH_HANDLE_HIT_IN, Math.max(0, rect.height / 2 - 0.5));
    const right = rect.x + rect.width;
    const bottom = rect.y + rect.height;
    let base;
    if (horizontal) {
        const bandX = rect.x + (rect.width - length) / 2;
        const outer = dir === "top"
            ? { x: bandX, y: rect.y - TOUCH_HANDLE_HIT_OUT, width: length, height: TOUCH_HANDLE_HIT_OUT }
            : { x: bandX, y: bottom, width: length, height: TOUCH_HANDLE_HIT_OUT };
        const tabX0 = Math.max(bandX, rect.x + inX);
        const tabX1 = Math.min(bandX + length, right - inX);
        const tab = tabX1 > tabX0
            ? {
                x: tabX0,
                y: dir === "top" ? rect.y : bottom - inY,
                width: tabX1 - tabX0,
                height: inY,
            }
            : null;
        base = tab ? [outer, tab] : [outer];
    }
    else {
        const bandY = rect.y + (rect.height - length) / 2;
        const outer = dir === "left"
            ? { x: rect.x - TOUCH_HANDLE_HIT_OUT, y: bandY, width: TOUCH_HANDLE_HIT_OUT, height: length }
            : { x: right, y: bandY, width: TOUCH_HANDLE_HIT_OUT, height: length };
        const tabY0 = Math.max(bandY, rect.y + inY);
        const tabY1 = Math.min(bandY + length, bottom - inY);
        const tab = tabY1 > tabY0
            ? {
                x: dir === "left" ? rect.x : right - inX,
                y: tabY0,
                width: inX,
                height: tabY1 - tabY0,
            }
            : null;
        base = tab ? [outer, tab] : [outer];
    }
    const carved = subtractRects(base, blockedRects);
    const cuts = Array.isArray(blockedRects)
        ? blockedRects.filter((cut) => cut != null && cut.width > 0 && cut.height > 0)
        : [];
    if (cuts.length === 0) return carved;
    let didCut = false;
    for (const piece of base) {
        if (cuts.some((cut) => intersectRects(piece, cut) !== null)) {
            didCut = true;
            break;
        }
    }
    if (!didCut) return carved;
    const expected = boundingBox(base);
    const actual = boundingBox(carved);
    if (expected !== null && actual !== null
        && actual.width >= expected.width - 1e-6
        && actual.height >= expected.height - 1e-6) return carved;
    const fallback = fallbackHitRect(dir, rect, cuts, horizontal, length, inX, inY);
    return fallback !== null ? [fallback] : carved;
}

/* Monotonic gallop + binary search on one axis. Gaps (expanded row details,
   fractional boundaries) stop on direction reversal and return the previous
   nearest edge, so lookups never oscillate or scan 10k rows linearly. */
function searchAxis(point, start, min, max, boundsAt) {
    const startIdx = clamp(Math.floor(start), min, max);
    const read = (i) => {
        const b = boundsAt(i);
        if (b == null) return null;
        if (!Number.isFinite(b.s) || !Number.isFinite(b.e) || b.e <= b.s) return null;
        return b;
    };
    const first = read(startIdx);
    if (!first) return startIdx;
    if (point >= first.s && point < first.e) return startIdx;
    const dir = point < first.s ? -1 : 1;
    let before = startIdx;
    let step = 1;
    let hi = null;
    while (true) {
        let probe = startIdx + dir * step;
        let atEdge = false;
        if (probe < min || probe > max) {
            const edge = dir === 1 ? max : min;
            if (edge === before) break;
            probe = edge;
            atEdge = true;
        }
        const b = read(probe);
        if (!b) break;
        if (point >= b.s && point < b.e) return probe;
        const needed = point < b.s ? -1 : 1;
        if (needed !== dir) {
            hi = probe;
            break;
        }
        before = probe;
        if (atEdge) break;
        step *= 2;
        if (step > max - min + 1) step = max - min + 1;
    }
    if (hi === null) return before;
    let lo = before;
    while (Math.abs(hi - lo) > 1) {
        const mid = Math.floor((lo + hi) / 2);
        const b = read(mid);
        if (!b) break;
        if (point >= b.s && point < b.e) return mid;
        const needed = point < b.s ? -1 : 1;
        if (needed === dir) lo = mid;
        else hi = mid;
    }
    return lo;
}

/* Cell lookup through getBounds. Frozen columns paint over hidden scrolling
   columns sharing their coordinate space, so x inside the frozen pane is
   searched only within the frozen prefix (marker gutter included). */
export function cellColumnAtX(x, refRow, hintCol, options, getBounds, frozenEndCol = -1) {
    const o = normalizeHandleOptions(options);
    if (o.columns <= o.markerOffset) return o.minCol;
    if (typeof getBounds !== "function") return clamp(Math.floor(Number.isFinite(hintCol) ? hintCol : o.minCol), o.minCol, o.maxCol);
    const boundsAt = (col) => {
        const b = getBounds(col, refRow);
        if (b == null || !Number.isFinite(b.x) || !Number.isFinite(b.width) || b.width <= 0) return null;
        return { s: b.x, e: b.x + b.width };
    };
    const start = Number.isFinite(hintCol) ? hintCol : o.minCol;
    if (frozenEndCol >= 0) {
        const frozenMax = Math.min(frozenEndCol, o.maxCol);
        const last = boundsAt(frozenMax);
        if (last != null && x < last.e - 0.0001) {
            return frozenMax < o.minCol ? o.minCol : searchAxis(x, Math.min(start, frozenMax), o.minCol, frozenMax, boundsAt);
        }
    }
    return searchAxis(x, start, o.minCol, o.maxCol, boundsAt);
}

export function cellRowAtY(y, refCol, hintRow, options, getBounds) {
    const o = normalizeHandleOptions(options);
    if (o.rows <= 0) return 0;
    if (typeof getBounds !== "function") return clamp(Math.floor(Number.isFinite(hintRow) ? hintRow : 0), 0, o.maxRow);
    const boundsAt = (row) => {
        const b = getBounds(refCol, row);
        if (b == null || !Number.isFinite(b.y) || !Number.isFinite(b.height) || b.height <= 0) return null;
        return { s: b.y, e: b.y + b.height };
    };
    return searchAxis(y, Number.isFinite(hintRow) ? hintRow : 0, 0, o.maxRow, boundsAt);
}

/**
 * Range after dragging `handle`. The opposite edge anchors; dragging past it
 * flips the range (crossing). Unclipped edges follow the cell under the
 * finger; a clipped edge (its handle sits on the clipped viewport boundary,
 * not the offscreen range edge) moves by cell delta instead so it never jumps
 * on the first move.
 */
export function resizeRangeByDrag(params) {
    const { startRange, handle, fingerCol, fingerRow, startFingerCol, startFingerRow, clipped, options } = params;
    if (startRange == null) return null;
    const o = normalizeHandleOptions(options);
    if (o.columns <= o.markerOffset || o.rows <= 0) return null;
    let { x, y, width, height } = startRange;
    if (handle === "left" || handle === "right") {
        const isLeft = handle === "left";
        const anchor = isLeft ? startRange.x + startRange.width - 1 : startRange.x;
        const edge = isLeft ? startRange.x : startRange.x + startRange.width - 1;
        const fallback = Number.isFinite(fingerCol) ? fingerCol : edge;
        const raw = clipped
            ? edge + fallback - (Number.isFinite(startFingerCol) ? startFingerCol : edge)
            : fallback;
        const target = clamp(raw, o.minCol, o.maxCol);
        x = Math.min(anchor, target);
        width = Math.abs(anchor - target) + 1;
    }
    else if (handle === "top" || handle === "bottom") {
        const isTop = handle === "top";
        const anchor = isTop ? startRange.y + startRange.height - 1 : startRange.y;
        const edge = isTop ? startRange.y : startRange.y + startRange.height - 1;
        const fallback = Number.isFinite(fingerRow) ? fingerRow : edge;
        const raw = clipped
            ? edge + fallback - (Number.isFinite(startFingerRow) ? startFingerRow : edge)
            : fallback;
        const target = clamp(raw, 0, o.maxRow);
        y = Math.min(anchor, target);
        height = Math.abs(anchor - target) + 1;
    }
    return { x, y, width, height };
}

/**
 * Resize an inclusive-start/exclusive-end row or column span by dragging an
 * edge handle. The opposite edge anchors; crossing reverses around it, and a
 * clipped edge moves by finger delta from the visible edge instead of jumping.
 */
export function resizeSpanByDrag(params) {
    const { start, end, min, max, handle, finger, startFinger, clipped } = params;
    if (![start, end, min, max].every(n => typeof n === "number" && Number.isFinite(n))) return null;
    if (!(end > start) || !(max >= min)) return null;
    const isStart = handle === "top" || handle === "left";
    if (!isStart && handle !== "bottom" && handle !== "right") return null;
    const anchor = isStart ? end - 1 : start;
    const edge = isStart ? start : end - 1;
    const fallback = Number.isFinite(finger) ? finger : edge;
    const raw = clipped
        ? edge + fallback - (Number.isFinite(startFinger) ? startFinger : edge)
        : fallback;
    const target = clamp(raw, min, max);
    const a = Math.min(anchor, target);
    const b = Math.max(anchor, target);
    return { start: a, end: b + 1 };
}

export function spansEqual(a, b) {
    return a === b || (a != null && b != null && a.start === b.start && a.end === b.end);
}

function replaceCompactSpan(compact, span) {
    if (compact == null || span == null) return compact;
    let next = compact;
    const items = compactSelectionItems(compact);
    for (const item of items) {
        if (next && typeof next.remove === "function") next = next.remove(item);
    }
    if (next && typeof next.add === "function") return next.add([span.start, span.end]);
    const Ctor = compact.constructor;
    if (Ctor && typeof Ctor.fromSingleSelection === "function") {
        return Ctor.fromSingleSelection([span.start, span.end]);
    }
    return compact;
}

/** Clone selection with updated contiguous rows (CompactSelection semantics). */
export function selectionWithRowSpan(selection, span) {
    if (selection == null || span == null) return selection;
    return { ...selection, rows: replaceCompactSpan(selection.rows, span) };
}

/** Clone selection with updated contiguous columns (CompactSelection semantics). */
export function selectionWithColumnSpan(selection, span) {
    if (selection == null || span == null) return selection;
    return { ...selection, columns: replaceCompactSpan(selection.columns, span) };
}

/** Clone selection with a resized current range; active cell stays inside it. */
export function selectionWithRange(selection, range) {
    if (selection == null || selection.current == null || range == null) return selection;
    const cur = selection.current;
    const cell = Array.isArray(cur.cell) ? cur.cell : [range.x, range.y];
    return {
        ...selection,
        current: {
            ...cur,
            cell: [
                clamp(Math.floor(Number(cell[0]) || 0), range.x, range.x + range.width - 1),
                clamp(Math.floor(Number(cell[1]) || 0), range.y, range.y + range.height - 1),
            ],
            range,
            rangeStack: Array.isArray(cur.rangeStack) ? cur.rangeStack : [],
        },
    };
}

export function rangesEqual(a, b) {
    return a === b || (a != null && b != null
        && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height);
}
