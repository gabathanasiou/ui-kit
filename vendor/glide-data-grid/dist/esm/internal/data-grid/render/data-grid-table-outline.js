/* fork: native opt-in table outline (DataEditor `tableOutline`).
   ONE canonical rounded-surface geometry drives the whole framed grid:
     - the surface canvas is expanded outwards by `stroke` px on all sides
       (border extends outside cell bounds; layout and hit targets unchanged);
     - `outer` = visual outer boundary (expanded rect, `radius` outer corners);
     - `inner` = cell/content silhouette (cell rect, `radius - stroke` corners).
   Paint order on the single native canvas: opaque outer-silhouette backdrop
   (body bg + header bg) -> content clipped to `inner` -> crisp filled
   even-odd ring between `outer` and `inner`, LAST. No separate overlay canvas
   and no CSS pseudo border. Omitted = stock unframed grid. Width/radius are
   CSS px; colours accept live CSS `var(--token)` values resolved against the
   visible grid canvas. */
const DEFAULT_OUTLINE_COLOR = "#e4e4e7";
function resolveCssVars(value, canvas) {
    let out = value;
    for (let pass = 0; pass < 6 && typeof out === "string" && out.includes("var("); pass++) {
        const computed = canvas !== null && canvas !== undefined && typeof getComputedStyle === "function"
            ? getComputedStyle(canvas)
            : null;
        const next = out.replace(/var\(\s*(--[^,)]+?)\s*(?:,\s*([^()]*))?\)/g, (_match, name, fallback) => {
            const resolved = computed !== null ? computed.getPropertyValue(name.trim()).trim() : "";
            return resolved || (fallback !== undefined ? fallback.trim() : "");
        });
        if (next === out)
            break;
        out = next;
    }
    return out;
}
export function normalizeTableOutline(theme) {
    const raw = theme?.glideTableOutline;
    if (raw === undefined || raw === null || typeof raw !== "object")
        return undefined;
    const width = raw.width === undefined ? 1 : Number(raw.width);
    const radius = raw.radius === undefined ? 0 : Number(raw.radius);
    const safeWidth = Number.isFinite(width) ? Math.max(0, width) : 1;
    const safeRadius = Number.isFinite(radius) ? Math.max(0, radius) : 0;
    if (safeWidth <= 0 && safeRadius <= 0)
        return undefined;
    const style = raw.style === "dashed" || raw.style === "dotted" ? raw.style : "solid";
    return { color: raw.color, width: safeWidth, radius: safeRadius, style };
}
export function outlineMarginOf(theme) {
    const outline = normalizeTableOutline(theme);
    return outline !== undefined ? outline.width : 0;
}
export function resolveTableOutlineColor(outline, styleElement, theme) {
    let color = outline.color;
    if (typeof color !== "string" || color.trim() === "")
        color = theme?.borderColor ?? DEFAULT_OUTLINE_COLOR;
    if (color.includes("var("))
        color = resolveCssVars(color, styleElement);
    if (!color)
        color = theme?.borderColor ?? DEFAULT_OUTLINE_COLOR;
    return color;
}
/* Canonical rounded-surface geometry, in grid coordinates (0..width/0..height
   are the cell bounds). The outer rect is the canvas CSS box; the inner rect
   is the content silhouette. */
export function getTableSurfaceGeometry(width, height, themeOrOutline) {
    const source = themeOrOutline !== undefined && themeOrOutline !== null && typeof themeOrOutline === "object" ? themeOrOutline : undefined;
    const isTheme = source !== undefined && ("glideTableOutline" in source || "bgCell" in source || "borderColor" in source);
    const outline = source === undefined
        ? undefined
        : isTheme
            ? normalizeTableOutline(source)
            : normalizeTableOutline({ glideTableOutline: source });
    if (outline === undefined)
        return undefined;
    const stroke = Math.max(0, outline.width);
    const rawRadius = Math.max(0, outline.radius);
    const outerW = width + stroke * 2;
    const outerH = height + stroke * 2;
    const outerRadius = Math.min(rawRadius, outerW / 2, outerH / 2);
    const innerRadius = Math.max(0, Math.min(outerRadius - stroke, width / 2, height / 2));
    return {
        outline,
        stroke,
        style: outline.style,
        color: outline.color,
        width,
        height,
        outer: { x: -stroke, y: -stroke, width: outerW, height: outerH, radius: outerRadius },
        inner: { x: 0, y: 0, width, height, radius: innerRadius },
        cssWidth: outerW,
        cssHeight: outerH,
    };
}
export function traceRoundedRectPath(ctx, rect, radius) {
    const r = Math.max(0, Math.min(radius, rect.width / 2, rect.height / 2));
    if (r > 0 && ctx.roundRect) {
        ctx.roundRect(rect.x, rect.y, rect.width, rect.height, r);
    }
    else {
        ctx.rect(rect.x, rect.y, rect.width, rect.height);
    }
    return r;
}
function fillRoundedRect(ctx, rect, radius) {
    ctx.beginPath();
    traceRoundedRectPath(ctx, rect, radius);
    ctx.fill();
}
function clipRoundedRect(ctx, rect, radius) {
    ctx.beginPath();
    traceRoundedRectPath(ctx, rect, radius);
    ctx.clip();
}
/* Opaque rounded silhouette backdrop; header band uses the real header bg. */
export function paintSurfaceBackdrop(ctx, geom, theme, totalHeaderHeight) {
    ctx.save();
    ctx.fillStyle = theme.bgCell;
    fillRoundedRect(ctx, geom.outer, geom.outer.radius);
    if (totalHeaderHeight > 0) {
        ctx.save();
        clipRoundedRect(ctx, geom.outer, geom.outer.radius);
        ctx.fillStyle = theme.bgHeader;
        ctx.fillRect(geom.outer.x, geom.outer.y, geom.outer.width, totalHeaderHeight + geom.stroke);
        ctx.restore();
    }
    ctx.restore();
}
/* True content clip to the inner cell silhouette (no border overlap). */
export function clipSurfaceContent(ctx, geom) {
    if (geom === undefined)
        return false;
    ctx.save();
    clipRoundedRect(ctx, geom.inner, geom.inner.radius);
    return true;
}
export function endSurfaceContentClip(ctx, geom) {
    if (geom !== undefined)
        ctx.restore();
}
/* Crisp ring border painted LAST over the opaque backdrop from the same
   geometry. Solid rings are a filled even-odd path in device-aligned integer
   coordinates (no half-pixel stroke); dashed/dotted rings clip the same ring
   and stroke the band centreline with the dash pattern. */
export function paintSurfaceRing(ctx, geom, theme, styleElement) {
    if (geom === undefined || geom.stroke <= 0)
        return;
    ctx.save();
    ctx.fillStyle = ctx.strokeStyle = resolveTableOutlineColor(geom.outline, styleElement ?? ctx.canvas, theme);
    ctx.beginPath();
    traceRoundedRectPath(ctx, geom.outer, geom.outer.radius);
    traceRoundedRectPath(ctx, geom.inner, geom.inner.radius);
    if (geom.style === "solid") {
        ctx.fill("evenodd");
        ctx.restore();
        return;
    }
    ctx.clip("evenodd");
    const half = geom.stroke / 2;
    const center = {
        x: geom.outer.x + half,
        y: geom.outer.y + half,
        width: geom.outer.width - geom.stroke,
        height: geom.outer.height - geom.stroke,
        radius: Math.max(0, geom.outer.radius - half),
    };
    ctx.beginPath();
    traceRoundedRectPath(ctx, center, center.radius);
    ctx.lineWidth = geom.stroke;
    ctx.lineCap = "butt";
    ctx.lineJoin = "miter";
    if (geom.style === "dashed")
        ctx.setLineDash([4 * geom.stroke, 3 * geom.stroke]);
    else
        ctx.setLineDash([geom.stroke, geom.stroke]);
    ctx.stroke();
    ctx.restore();
}
/* Round a selection ring's outer corners where it hugs the grid's corners so
   it follows the inner silhouette curvature; interior edges stay straight and
   the ring is never inset away from the full cell. */
export function clampHighlightToOutline(rect, width, height, themeOrOutline) {
    const geom = getTableSurfaceGeometry(width, height, themeOrOutline);
    if (geom === undefined)
        return { rect, radii: [0, 0, 0, 0] };
    const eps = 1.5;
    const leftEdge = rect.x <= eps;
    const topEdge = rect.y <= eps;
    const rightEdge = rect.x + rect.width >= width - eps;
    const bottomEdge = rect.y + rect.height >= height - eps;
    const cornerR = geom.inner.radius > 0 ? Math.max(0, geom.inner.radius - 0.5) : 0;
    return {
        radii: [
            topEdge && leftEdge ? cornerR : 0,
            topEdge && rightEdge ? cornerR : 0,
            bottomEdge && rightEdge ? cornerR : 0,
            bottomEdge && leftEdge ? cornerR : 0,
        ],
        rect,
    };
}
/* Keep the complete fill handle inside the visible content silhouette; at the
   rounded bottom-right corner it steps inward onto the inner arc instead of
   being clipped by the surface shape or the viewport edge. */
export function clampFillHandleToSurface(hx, hy, size, width, height, totalHeaderHeight, stickRowHeight, themeOrOutline) {
    const minX = 0.5;
    const maxX = Math.max(minX, width - size - 0.5);
    const minY = totalHeaderHeight + 0.5;
    const maxY = Math.max(minY, height - stickRowHeight - size - 0.5);
    let x = Math.max(minX, Math.min(hx, maxX));
    let y = Math.max(minY, Math.min(hy, maxY));
    const geom = getTableSurfaceGeometry(width, height, themeOrOutline);
    const innerR = geom !== undefined ? geom.inner.radius : 0;
    if (innerR > 0 && stickRowHeight === 0) {
        const cx = width - innerR;
        const cy = height - innerR;
        if (x + size > cx && y + size > cy) {
            const rad = Math.max(0, innerR - 0.5) * Math.SQRT1_2;
            const px = cx + rad;
            const py = cy + rad;
            x = Math.min(x, px - size);
            y = Math.min(y, py - size);
            x = Math.max(minX, x);
            y = Math.max(minY, y);
        }
    }
    return { x, y };
}


/* Dead-end focus/range bounce offset, constrained to the visible surface:
   interior rings move unchanged; edge/corner-touching rings reflect (or clamp)
   the blocked side inward so the whole animated ring stays visible. */
export function clampSurfaceOffset(rect, bounds, offsetX, offsetY) {
    let dx = offsetX || 0;
    let dy = offsetY || 0;
    if (dx === 0 && dy === 0)
        return { dx, dy };
    const leftRoom = rect.x - bounds.x;
    const rightRoom = bounds.x + bounds.width - (rect.x + rect.width);
    const topRoom = rect.y - bounds.y;
    const bottomRoom = bounds.y + bounds.height - (rect.y + rect.height);
    if (dx < 0)
        dx = leftRoom > 0.01 ? -Math.min(Math.abs(dx), leftRoom) : (rightRoom > 0.01 ? Math.min(Math.abs(dx), rightRoom) : 0);
    else if (dx > 0)
        dx = rightRoom > 0.01 ? Math.min(dx, rightRoom) : (leftRoom > 0.01 ? -Math.min(Math.abs(dx), leftRoom) : 0);
    if (dy < 0)
        dy = topRoom > 0.01 ? -Math.min(Math.abs(dy), topRoom) : (bottomRoom > 0.01 ? Math.min(Math.abs(dy), bottomRoom) : 0);
    else if (dy > 0)
        dy = bottomRoom > 0.01 ? Math.min(dy, bottomRoom) : (topRoom > 0.01 ? -Math.min(Math.abs(dy), topRoom) : 0);
    return { dx, dy };
}

/* Damage-repaint fill bounds for one cell. On the first/last row and column the
   fill reaches the full cell edge (no stale 1px strip between hover/focus fill
   and the grid boundary or the framed surface); interior cells keep the 1px
   top/left gridline inset. */
export function damageCellFillRect(cellX, drawY, cellWidth, rh, row) {
    const left = cellX <= 0.01 ? cellX : cellX + 1;
    const top = row === 0 ? drawY : drawY + 1;
    const right = cellX + cellWidth;
    const bottom = drawY + rh;
    return {
        left,
        top,
        right,
        bottom,
        width: Math.max(0, right - left),
        height: Math.max(0, bottom - top),
    };
}

/* Grid-space metrics of a surface canvas whose CSS box is expanded by the
   outline margin. `left/top` point at grid (0,0); `width/height` are the grid
   extents scaled to viewport coordinates. */
export function canvasSurfaceMetrics(canvas, fixedGridWidth) {
    const rect = canvas.getBoundingClientRect();
    const margin = Number(canvas?.getAttribute?.("data-glide-outline-margin") || 0) || 0;
    const cssWidth = fixedGridWidth !== undefined && fixedGridWidth > 0
        ? fixedGridWidth + margin * 2
        : (canvas.offsetWidth || rect.width || 1);
    const scale = cssWidth > 0 ? rect.width / cssWidth : 1;
    return {
        rect,
        scale,
        margin,
        left: rect.left + margin * scale,
        top: rect.top + margin * scale,
        width: rect.width - margin * 2 * scale,
        height: rect.height - margin * 2 * scale,
    };
}
