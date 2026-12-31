/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable unicorn/no-for-loop */
import {} from "../data-grid-types.js";
import { CellSet } from "../cell-set.js";
import { computeBounds, getEffectiveColumns, rectBottomRight } from "./data-grid-lib.js";
/* fork: expanding row details (RM-465) */
function rowDetailOf(getRowDetailHeight, row) {
    if (getRowDetailHeight === undefined)
        return 0;
    const h = getRowDetailHeight(row);
    return typeof h === "number" && Number.isFinite(h) && h > 0 ? h : 0;
}
import { blend, withAlpha } from "../color-parser.js";
import { assert } from "../../../common/support.js";
import { walkColumns, walkGroups, walkRowsInCol } from "./data-grid-render.walk.js";
import { drawCells } from "./data-grid-render.cells.js";
import { drawGridHeaders } from "./data-grid-render.header.js";
import { drawGridLines, overdrawStickyBoundaries, drawBlanks, drawExtraRowThemes } from "./data-grid-render.lines.js";
import { blitLastFrame, blitResizedCol, computeCanBlit } from "./data-grid-render.blit.js";
import { drawHighlightRings, drawFillHandle, drawColumnResizeOutline } from "./data-grid.render.rings.js";
import { clipSurfaceContent, endSurfaceContentClip, getTableSurfaceGeometry, paintSurfaceBackdrop, paintSurfaceRing } from "./data-grid-table-outline.js";
// Future optimization opportunities
// - Create a cache of a buffer used to render the full view of a partially displayed column so that when
//   scrolling horizontally you can simply blit the pre-drawn column instead of continually paying the draw
//   cost as it slides into view.
// - The same as above but for partially displayed rows
// - Blit headers on horizontal scroll
// - Use webworker to load images, helpful with lots of large images
// - Retain mode for drawing cells. Instead of drawing cells as we come across them, first build a data
//   structure which contains all operations to perform, then sort them all by "prep" requirement, then do
//   all like operations at once.
function clipHeaderDamage(ctx, effectiveColumns, width, groupHeaderHeight, totalHeaderHeight, translateX, translateY, cellYOffset, damage) {
    if (damage === undefined || damage.size === 0)
        return;
    ctx.beginPath();
    walkGroups(effectiveColumns, width, translateX, groupHeaderHeight, (span, _group, x, y, w, h) => {
        const hasItemInSpan = damage.hasItemInRectangle({
            x: span[0],
            y: -2,
            width: span[1] - span[0] + 1,
            height: 1,
        });
        if (hasItemInSpan) {
            ctx.rect(x, y, w, h);
        }
    });
    walkColumns(effectiveColumns, cellYOffset, translateX, translateY, totalHeaderHeight, (c, drawX, _colDrawY, clipX) => {
        const diff = Math.max(0, clipX - drawX);
        /* fork: framed surface / full-bleed header fills — header damage covers
           the whole column cell, matching drawGridHeaders' own column clip.
           Stock inset the left edge by 1px, so a hover/selection repaint left
           the leading column's first pixel stale (the 1px header hover gutter). */
        const finalX = drawX + diff;
        const finalWidth = c.width - diff;
        if (damage.has([c.sourceIndex, -1])) {
            ctx.rect(finalX, groupHeaderHeight, finalWidth, totalHeaderHeight - groupHeaderHeight);
        }
    });
    ctx.clip();
}
function getLastRow(effectiveColumns, height, totalHeaderHeight, translateX, translateY, cellYOffset, rows, getRowHeight, freezeTrailingRows, hasAppendRow, getRowDetailHeight) {
    let result = 0;
    walkColumns(effectiveColumns, cellYOffset, translateX, translateY, totalHeaderHeight, (_c, __drawX, colDrawY, _clipX, startRow) => {
        walkRowsInCol(startRow, colDrawY, height, rows, getRowHeight, freezeTrailingRows, hasAppendRow, undefined, (_drawY, row, _rh, isSticky) => {
            if (!isSticky) {
                result = Math.max(row, result);
            }
        }, getRowDetailHeight);
        return true;
    });
    return result;
}
export function drawGrid(arg, lastArg) {
    const { canvasCtx, headerCanvasCtx, width, height, cellXOffset, cellYOffset, translateX, translateY, mappedColumns, enableGroups, freezeColumns, dragAndDropState, theme, drawFocus, headerHeight, groupHeaderHeight, disabledRows, rowHeight, verticalBorder, overrideCursor, isResizing, selection, fillHandle, freezeTrailingRows, rows, getCellContent, getGroupDetails, getRowThemeOverride, isFocused, drawHeaderCallback, prelightCells, drawCellCallback, highlightRegions, resizeCol, imageLoader, lastBlitData, hoverValues, hyperWrapping, hoverInfo, spriteManager, maxScaleFactor, hasAppendRow, touchMode, enqueue, renderStateProvider, getCellRenderer, renderStrategy, bufferACtx, bufferBCtx, damage, minimumCellWidth, resizeIndicator, getRowDetailHeight, devicePixelRatio: argDevicePixelRatio, } = arg;
    if (width === 0 || height === 0)
        return;
    const doubleBuffer = renderStrategy === "double-buffer";
    const dpr = argDevicePixelRatio ?? Math.min(maxScaleFactor, Math.ceil(window.devicePixelRatio ?? 1));
    /* fork: ONE canonical rounded-surface geometry (see data-grid-table-outline).
       The native canvases get a real bleed of `stroke` CSS px on every side,
       positioned at (-stroke, -stroke) over the unchanged grid hit area. */
    const surface = getTableSurfaceGeometry(width, height, theme);
    const outlineMargin = surface !== undefined ? surface.stroke : 0;
    const cssW = width + outlineMargin * 2;
    const cssH = height + outlineMargin * 2;
    const totalHeaderHeight = enableGroups ? groupHeaderHeight + headerHeight : headerHeight;
    const overlayHeight = totalHeaderHeight + 1; // border
    const overlayCssW = cssW;
    const overlayCssH = overlayHeight + outlineMargin;
    const pixelW = cssW * dpr;
    const pixelH = cssH * dpr;
    const overlayPixelW = overlayCssW * dpr;
    const overlayPixelH = overlayCssH * dpr;
    const setGridTransform = (ctx) => ctx.setTransform(dpr, 0, 0, dpr, outlineMargin * dpr, outlineMargin * dpr);
    /* fork: a backing-store resize (browser zoom / DPR change / canvas or
       buffer reallocation) clears the pixels, so any pending damage update
       must become a full redraw instead of painting only the damaged cells. */
    let backingStoreInvalid = false;
    const canvas = canvasCtx.canvas;
    if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
        backingStoreInvalid = true;
    }
    canvas.style.width = cssW + "px";
    canvas.style.height = cssH + "px";
    canvas.style.left = -outlineMargin + "px";
    canvas.style.top = -outlineMargin + "px";
    const overlayCanvas = headerCanvasCtx.canvas;
    if (overlayCanvas.width !== overlayPixelW || overlayCanvas.height !== overlayPixelH) {
        overlayCanvas.width = overlayPixelW;
        overlayCanvas.height = overlayPixelH;
        backingStoreInvalid = true;
    }
    overlayCanvas.style.width = overlayCssW + "px";
    overlayCanvas.style.height = overlayCssH + "px";
    overlayCanvas.style.left = -outlineMargin + "px";
    overlayCanvas.style.top = -outlineMargin + "px";
    const bufferA = bufferACtx.canvas;
    const bufferB = bufferBCtx.canvas;
    if (doubleBuffer && (bufferA.width !== pixelW || bufferA.height !== pixelH)) {
        bufferA.width = pixelW;
        bufferA.height = pixelH;
        if (lastBlitData.current !== undefined)
            lastBlitData.current.aBufferScroll = undefined;
        backingStoreInvalid = true;
    }
    if (doubleBuffer && (bufferB.width !== pixelW || bufferB.height !== pixelH)) {
        bufferB.width = pixelW;
        bufferB.height = pixelH;
        if (lastBlitData.current !== undefined)
            lastBlitData.current.bBufferScroll = undefined;
        backingStoreInvalid = true;
    }
    const last = lastBlitData.current;
    /* fork: also force a full redraw when the painted geometry/DPR differs
       from the last completed frame (e.g. a damage update right after zoom). */
    if (last === undefined ||
        last.width !== width ||
        last.height !== height ||
        last.dpr !== dpr ||
        last.outlineMargin !== outlineMargin) {
        backingStoreInvalid = true;
    }
    const activeDamage = backingStoreInvalid ? undefined : damage;
    /* fork: blit validity depends on the backing-store checks above. A rebuilt
       backing store must not take the blit path (single-buffer would blit from
       its cleared canvas, double-buffer from cleared buffers), and a numeric
       resized-column blit only paints the right-hand strip, which leaves the
       alternate double-buffer target's left side empty — force a full redraw
       there instead. */
    const rawCanBlit = !backingStoreInvalid && renderStrategy !== "direct" && computeCanBlit(arg, lastArg);
    const canBlit = doubleBuffer && typeof rawCanBlit === "number" ? false : rawCanBlit;
    if (canBlit === true &&
        cellXOffset === last?.cellXOffset &&
        cellYOffset === last?.cellYOffset &&
        translateX === last?.translateX &&
        translateY === last?.translateY)
        return;
    let mainCtx = null;
    if (doubleBuffer) {
        mainCtx = canvasCtx;
    }
    const overlayCtx = headerCanvasCtx;
    let targetCtx;
    if (!doubleBuffer) {
        targetCtx = canvasCtx;
    }
    else if (activeDamage !== undefined) {
        targetCtx = last?.lastBuffer === "b" ? bufferBCtx : bufferACtx;
    }
    else {
        targetCtx = last?.lastBuffer === "b" ? bufferACtx : bufferBCtx;
    }
    const targetBuffer = targetCtx.canvas;
    const blitSource = doubleBuffer ? (targetBuffer === bufferA ? bufferB : bufferA) : canvas;
    const getRowHeight = typeof rowHeight === "number" ? () => rowHeight : rowHeight;
    overlayCtx.save();
    targetCtx.save();
    overlayCtx.beginPath();
    targetCtx.beginPath();
    overlayCtx.textBaseline = "middle";
    targetCtx.textBaseline = "middle";
    setGridTransform(overlayCtx);
    setGridTransform(targetCtx);
    /* fork: full redraws clear the expanded surface, paint the opaque rounded
       backdrop across the outer silhouette (body bg + header bg) and clip the
       actual content to the inner silhouette. Damage draws only refresh the
       clipped content; backdrop and ring stay untouched. Incremental blits
       keep the existing surface pixels (in single-buffer mode the blit source
       IS the target canvas), while still clipping the shifted content and
       repainting the ring below. */
    const hasSurface = surface !== undefined;
    if (hasSurface && activeDamage === undefined) {
        /* fork: reset the framed surface only when the target buffer is not
           the blit source. Single-buffer incremental blits read and write the
           same canvas, so clearing first blanks the shifted cells; full
           redraws (including rebuilt backing stores) and double-buffer targets
           still get a clean backdrop. */
        if (canBlit === false || doubleBuffer) {
            targetCtx.save();
            targetCtx.setTransform(1, 0, 0, 1, 0, 0);
            targetCtx.clearRect(0, 0, targetBuffer.width, targetBuffer.height);
            targetCtx.restore();
            paintSurfaceBackdrop(targetCtx, surface, theme, totalHeaderHeight);
        }
        clipSurfaceContent(targetCtx, surface);
    }
    const effectiveCols = getEffectiveColumns(mappedColumns, cellXOffset, width, dragAndDropState, translateX);
    let drawRegions = [];
    const clipRegions = (ctx, regions) => {
        ctx.beginPath();
        for (const r of regions)
            ctx.rect(r.x, r.y, r.width, r.height);
        ctx.clip();
    };
    /* fork: sticky ancestor rows (RM-472). Paint the pinned band above the body
       using the same cell renderers, without duplicating data or selection.
       Each pinned row paints only its visible slice (clipped above by earlier
       pinned rows and below by the band) so pushed-out rows slide under their
       parent and reveal the arriving body header in the freed space. */
    const stickyBand = theme.glideStickyRows;
    const paintStickyBand = (ctx) => {
        if (stickyBand === undefined || stickyBand.rows.length === 0 || stickyBand.height <= 0)
            return;
        const bandTop = stickyBand.top;
        const bandBottom = bandTop + stickyBand.height;
        if (bandTop < totalHeaderHeight || bandBottom > height)
            return;
        for (const pinned of stickyBand.rows) {
            const clipTop = Math.max(bandTop, pinned.clipTop ?? bandTop, pinned.y);
            const clipBottom = Math.min(bandBottom, pinned.y + pinned.height);
            if (clipBottom <= clipTop)
                continue;
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, clipTop, width, clipBottom - clipTop);
            ctx.clip();
            ctx.fillStyle = theme.bgCell;
            ctx.fillRect(0, clipTop, width, clipBottom - clipTop);
            drawCells(ctx, effectiveCols, mappedColumns, height, totalHeaderHeight, translateX, pinned.y - totalHeaderHeight, pinned.row, pinned.row + 1, getRowHeight, getCellContent, getGroupDetails, getRowThemeOverride, disabledRows, isFocused, drawFocus, 0, false, [], undefined, selection, prelightCells, undefined, imageLoader, spriteManager, hoverValues, hoverInfo, drawCellCallback, hyperWrapping, theme, enqueue, renderStateProvider, getCellRenderer, overrideCursor, minimumCellWidth, getRowDetailHeight);
            walkColumns(effectiveCols, cellYOffset, translateX, translateY, totalHeaderHeight, (c, drawX, _colY, clipX) => {
                const left = Math.max(drawX, clipX);
                const right = drawX + c.width;
                if (right > left) {
                    ctx.fillStyle = theme.verticalBorderColor ?? theme.borderColor;
                    ctx.fillRect(Math.round(right) - 1, clipTop, 1, clipBottom - clipTop);
                }
            });
            ctx.fillStyle = theme.horizontalBorderColor ?? theme.borderColor;
            ctx.fillRect(0, Math.round(pinned.y + pinned.height) - 1, width, 1);
            ctx.restore();
        }
        /* fork: pinned focus/range outlines + dead-end shake travel with the
           sticky band (RM-472). Mirror highlightRegions onto each pinned row
           so the focus/range ring and bump offsets draw where the row is
           actually pinned, not at its off-screen body position. */
        if (highlightRegions !== undefined && highlightRegions.length > 0) {
            for (const h of highlightRegions) {
                const style = h.style ?? "dashed";
                if (style === "no-outline")
                    continue;
                const range = h.range;
                const yEnd = range.y + range.height;
                for (const pinned of stickyBand.rows) {
                    if (pinned.row < range.y || pinned.row >= yEnd)
                        continue;
                    const rowClipTop = Math.max(bandTop, pinned.clipTop ?? bandTop, pinned.y);
                    const rowClipBottom = Math.min(bandBottom, pinned.y + pinned.height);
                    if (rowClipBottom <= rowClipTop)
                        continue;
                    const leftCol = Math.max(0, range.x);
                    const rightCol = Math.min(mappedColumns.length - 1, range.x + range.width - 1);
                    if (leftCol > rightCol)
                        continue;
                    const leftB = computeBounds(leftCol, pinned.row, width, height, groupHeaderHeight, totalHeaderHeight, cellXOffset, cellYOffset, translateX, translateY, rows, freezeColumns, freezeTrailingRows, mappedColumns, rowHeight);
                    const rightB = leftCol === rightCol
                        ? leftB
                        : computeBounds(rightCol, pinned.row, width, height, groupHeaderHeight, totalHeaderHeight, cellXOffset, cellYOffset, translateX, translateY, rows, freezeColumns, freezeTrailingRows, mappedColumns, rowHeight);
                    const bw = Math.max(1, rightB.x + rightB.width - leftB.x);
                    const bx = leftB.x + (h.offsetX ?? 0);
                    const by = pinned.y + (h.offsetY ?? 0);
                    ctx.save();
                    ctx.beginPath();
                    ctx.rect(0, rowClipTop, width, rowClipBottom - rowClipTop);
                    ctx.clip();
                    ctx.lineWidth = 1;
                    if (style === "dashed")
                        ctx.setLineDash([5, 3]);
                    ctx.strokeStyle = style === "solid-outline"
                        ? blend(blend(h.color, theme.borderColor), theme.bgCell)
                        : withAlpha(h.color, 1);
                    ctx.strokeRect(bx + 0.5, by + 0.5, Math.max(1, bw - 1), Math.max(1, pinned.height - 1));
                    ctx.restore();
                }
            }
        }
    };
    const mustDrawFocusOnHeader = drawFocus && selection.current?.cell[1] === cellYOffset && translateY === 0;
    let mustDrawHighlightRingsOnHeader = false;
    if (highlightRegions !== undefined) {
        for (const r of highlightRegions) {
            if (r.style !== "no-outline" && r.range.y === cellYOffset && translateY === 0) {
                mustDrawHighlightRingsOnHeader = true;
                break;
            }
        }
    }
    const drawHeaderTexture = () => {
        /* fork: framed surface — clear the expanded header canvas on full redraws
           and clip header content to the inner silhouette; the ring lives on the
           main surface below. */
        if (hasSurface && activeDamage === undefined) {
            overlayCtx.save();
            overlayCtx.setTransform(1, 0, 0, 1, 0, 0);
            overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
            overlayCtx.restore();
        }
        const clipped = hasSurface ? clipSurfaceContent(overlayCtx, surface) : false;
        drawGridHeaders(overlayCtx, effectiveCols, enableGroups, hoverInfo, width, translateX, headerHeight, groupHeaderHeight, dragAndDropState, isResizing, selection, theme, spriteManager, hoverValues, verticalBorder, getGroupDetails, activeDamage, drawHeaderCallback, touchMode);
        drawGridLines(overlayCtx, effectiveCols, cellYOffset, translateX, translateY, width, height, undefined, undefined, groupHeaderHeight, totalHeaderHeight, getRowHeight, getRowThemeOverride, verticalBorder, freezeTrailingRows, rows, theme, true, getRowDetailHeight);
        overlayCtx.beginPath();
        overlayCtx.moveTo(0, overlayHeight - 0.5);
        overlayCtx.lineTo(width, overlayHeight - 0.5);
        overlayCtx.strokeStyle = blend(theme.headerBottomBorderColor ?? theme.horizontalBorderColor ?? theme.borderColor, theme.bgHeader);
        overlayCtx.stroke();
        if (mustDrawHighlightRingsOnHeader) {
            drawHighlightRings(overlayCtx, width, height, cellXOffset, cellYOffset, translateX, translateY, mappedColumns, freezeColumns, headerHeight, groupHeaderHeight, rowHeight, freezeTrailingRows, rows, highlightRegions, theme, getRowDetailHeight);
        }
        if (mustDrawFocusOnHeader) {
            drawFillHandle(overlayCtx, width, height, cellYOffset, translateX, translateY, effectiveCols, mappedColumns, theme, totalHeaderHeight, selection, getRowHeight, getCellContent, freezeTrailingRows, hasAppendRow, fillHandle, rows, getRowDetailHeight);
        }
        if (clipped) {
            endSurfaceContentClip(overlayCtx, surface);
        }
    };
    // handle damage updates by directly drawing to the target to avoid large blits
    if (activeDamage !== undefined) {
        const viewRegionWidth = effectiveCols[effectiveCols.length - 1].sourceIndex + 1;
        /* fork: damage on a pinned sticky row must repaint its band even when
           that row index is above cellYOffset (RM-472). */
        const stickyDamage = theme.glideStickyRows?.rows?.some(pinned => activeDamage.hasItemInRectangle({
            x: 0,
            y: pinned.row,
            width: mappedColumns.length,
            height: 1,
        })) === true;
        const damageInView = stickyDamage || activeDamage.hasItemInRegion([
            {
                x: cellXOffset,
                y: -2,
                width: viewRegionWidth,
                height: 2,
            },
            {
                x: cellXOffset,
                y: cellYOffset,
                width: viewRegionWidth,
                height: 300,
            },
            {
                x: 0,
                y: cellYOffset,
                width: freezeColumns,
                height: 300,
            },
            {
                x: 0,
                y: -2,
                width: freezeColumns,
                height: 2,
            },
            {
                x: cellXOffset,
                y: rows - freezeTrailingRows,
                width: viewRegionWidth,
                height: freezeTrailingRows,
                when: freezeTrailingRows > 0,
            },
        ]);
        const doDamage = (ctx) => {
            const clipped = hasSurface ? clipSurfaceContent(ctx, surface) : false;
            const damagedRects = [];
            const spans = drawCells(ctx, effectiveCols, mappedColumns, height, totalHeaderHeight, translateX, translateY, cellYOffset, rows, getRowHeight, getCellContent, getGroupDetails, getRowThemeOverride, disabledRows, isFocused, drawFocus, freezeTrailingRows, hasAppendRow, drawRegions, activeDamage, selection, prelightCells, highlightRegions, imageLoader, spriteManager, hoverValues, hoverInfo, drawCellCallback, hyperWrapping, theme, enqueue, renderStateProvider, getCellRenderer, overrideCursor, minimumCellWidth, getRowDetailHeight, damagedRects);
            /* fork: full-cell damage restores gridlines with the same column
               policy and span exclusions as a full draw, before focus rings. */
            if (damagedRects.length > 0) {
                ctx.save();
                clipRegions(ctx, damagedRects);
                drawGridLines(ctx, effectiveCols, cellYOffset, translateX, translateY, width, height, damagedRects, spans, groupHeaderHeight, totalHeaderHeight, getRowHeight, getRowThemeOverride, verticalBorder, freezeTrailingRows, rows, theme, false, getRowDetailHeight);
                ctx.restore();
            }
            /* fork: damaged cell fills now reach outer cell edges, so always
               repaint the selection/focus rings inside the clipped content. */
            if (highlightRegions?.length) {
                drawHighlightRings(ctx, width, height, cellXOffset, cellYOffset, translateX, translateY, mappedColumns, freezeColumns, headerHeight, groupHeaderHeight, rowHeight, freezeTrailingRows, rows, highlightRegions, theme, getRowDetailHeight);
            }
            const selectionCurrent = selection.current;
            if ((fillHandle !== false && fillHandle !== undefined) &&
                drawFocus &&
                selectionCurrent !== undefined &&
                activeDamage.has(rectBottomRight(selectionCurrent.range))) {
                drawFillHandle(ctx, width, height, cellYOffset, translateX, translateY, effectiveCols, mappedColumns, theme, totalHeaderHeight, selection, getRowHeight, getCellContent, freezeTrailingRows, hasAppendRow, fillHandle, rows, getRowDetailHeight);
            }
            paintStickyBand(ctx);
            if (clipped) {
                endSurfaceContentClip(ctx, surface);
            }
        };
        if (damageInView) {
            doDamage(targetCtx);
            if (mainCtx !== null) {
                mainCtx.save();
                setGridTransform(mainCtx);
                mainCtx.textBaseline = "middle";
                doDamage(mainCtx);
                mainCtx.restore();
            }
            const doHeaders = activeDamage.hasHeader();
            if (doHeaders) {
                clipHeaderDamage(overlayCtx, effectiveCols, width, groupHeaderHeight, totalHeaderHeight, translateX, translateY, cellYOffset, activeDamage);
                drawHeaderTexture();
            }
        }
        targetCtx.restore();
        overlayCtx.restore();
        return;
    }
    if (canBlit !== true ||
        cellXOffset !== last?.cellXOffset ||
        translateX !== last?.translateX ||
        mustDrawFocusOnHeader !== last?.mustDrawFocusOnHeader ||
        mustDrawHighlightRingsOnHeader !== last?.mustDrawHighlightRingsOnHeader) {
        drawHeaderTexture();
    }
    if (canBlit === true) {
        assert(blitSource !== undefined && last !== undefined);
        const { regions } = blitLastFrame(targetCtx, blitSource, blitSource === bufferA ? last.aBufferScroll : last.bBufferScroll, blitSource === bufferA ? last.bBufferScroll : last.aBufferScroll, last, cellXOffset, cellYOffset, translateX, translateY, freezeTrailingRows, width, height, rows, totalHeaderHeight, dpr, mappedColumns, effectiveCols, rowHeight, doubleBuffer, getRowDetailHeight, outlineMargin);
        setGridTransform(targetCtx);
        drawRegions = regions;
    }
    else if (canBlit !== false) {
        assert(last !== undefined);
        const resizedCol = canBlit;
        drawRegions = blitResizedCol(last, cellXOffset, cellYOffset, translateX, translateY, width, height, totalHeaderHeight, effectiveCols, resizedCol);
    }
    overdrawStickyBoundaries(targetCtx, effectiveCols, width, height, freezeTrailingRows, rows, verticalBorder, getRowHeight, theme, getRowDetailHeight);
    const highlightRedraw = drawHighlightRings(targetCtx, width, height, cellXOffset, cellYOffset, translateX, translateY, mappedColumns, freezeColumns, headerHeight, groupHeaderHeight, rowHeight, freezeTrailingRows, rows, highlightRegions, theme, getRowDetailHeight);
    // the overdraw may have nuked out our focus ring right edge.
    const focusRedraw = drawFocus
        ? drawFillHandle(targetCtx, width, height, cellYOffset, translateX, translateY, effectiveCols, mappedColumns, theme, totalHeaderHeight, selection, getRowHeight, getCellContent, freezeTrailingRows, hasAppendRow, fillHandle, rows, getRowDetailHeight)
        : undefined;
    targetCtx.fillStyle = theme.bgCell;
    if (drawRegions.length > 0) {
        clipRegions(targetCtx, drawRegions);
        targetCtx.fill();
        targetCtx.beginPath();
    }
    else {
        targetCtx.fillRect(0, 0, width, height);
    }
    const spans = drawCells(targetCtx, effectiveCols, mappedColumns, height, totalHeaderHeight, translateX, translateY, cellYOffset, rows, getRowHeight, getCellContent, getGroupDetails, getRowThemeOverride, disabledRows, isFocused, drawFocus, freezeTrailingRows, hasAppendRow, drawRegions, activeDamage, selection, prelightCells, highlightRegions, imageLoader, spriteManager, hoverValues, hoverInfo, drawCellCallback, hyperWrapping, theme, enqueue, renderStateProvider, getCellRenderer, overrideCursor, minimumCellWidth, getRowDetailHeight);
    drawBlanks(targetCtx, effectiveCols, mappedColumns, width, height, totalHeaderHeight, translateX, translateY, cellYOffset, rows, getRowHeight, getRowThemeOverride, selection.rows, disabledRows, freezeTrailingRows, hasAppendRow, drawRegions, activeDamage, theme, getRowDetailHeight);
    drawExtraRowThemes(targetCtx, effectiveCols, cellYOffset, translateX, translateY, width, height, drawRegions, totalHeaderHeight, getRowHeight, getRowThemeOverride, verticalBorder, freezeTrailingRows, rows, theme, getRowDetailHeight);
    drawGridLines(targetCtx, effectiveCols, cellYOffset, translateX, translateY, width, height, drawRegions, spans, groupHeaderHeight, totalHeaderHeight, getRowHeight, getRowThemeOverride, verticalBorder, freezeTrailingRows, rows, theme, false, getRowDetailHeight);
    /* fork: OVERSCROLL BAND — the space past the last row (Glide's
       overscrollY) is not more rows. Stock paints the full-height grid lines
       there, which reads as phantom empty rows; flatten it to the cell
       background. The band starts at the bottom of the LAST PAINTED row (the
       append row included, variable heights honoured). */
    if (freezeTrailingRows === 0) {
        const lastRow = getLastRow(effectiveCols, height, totalHeaderHeight, translateX, translateY, cellYOffset, rows, getRowHeight, freezeTrailingRows, hasAppendRow, getRowDetailHeight);
        let bandTop = totalHeaderHeight + translateY;
        for (let r = cellYOffset; r <= lastRow; r++)
            bandTop += getRowHeight(r) + rowDetailOf(getRowDetailHeight, r);
        if (typeof window !== "undefined" && window.__glideBandDebug) console.log("band", { rows, cellYOffset, translateY, lastRow, bandTop, height, rowHeight });
        if (bandTop < height) {
            const y = Math.max(totalHeaderHeight, bandTop);
            // Close the last row: a real bottom border, then the flat band.
            targetCtx.fillStyle = theme.horizontalBorderColor ?? theme.borderColor;
            targetCtx.fillRect(0, Math.round(y) - 1, width, 1);
            targetCtx.fillStyle = theme.bgCell;
            targetCtx.fillRect(0, y, width, height - y);
        }
    }
    highlightRedraw?.();
    paintStickyBand(targetCtx);
    focusRedraw?.();
    if (isResizing && resizeIndicator !== "none") {
        walkColumns(effectiveCols, 0, translateX, 0, totalHeaderHeight, (c, x) => {
            if (c.sourceIndex === resizeCol) {
                drawColumnResizeOutline(overlayCtx, x + c.width, 0, totalHeaderHeight + 1, blend(theme.resizeIndicatorColor ?? theme.accentLight, theme.bgHeader));
                if (resizeIndicator === "full") {
                    drawColumnResizeOutline(targetCtx, x + c.width, totalHeaderHeight, height, blend(theme.resizeIndicatorColor ?? theme.accentLight, theme.bgCell));
                }
                return true;
            }
            return false;
        });
    }
    /* fork: framed surface — release the content clip and paint the crisp ring
       border LAST over the opaque rounded backdrop from the same geometry. */
    if (hasSurface) {
        endSurfaceContentClip(targetCtx, surface);
        paintSurfaceRing(targetCtx, surface, theme, canvas);
    }
    if (mainCtx !== null) {
        /* fork: transparent corners need a full clear before copying the buffer
           (the old opaque bgCell fillRect also covered only CSS px at DPR>1). */
        mainCtx.save();
        mainCtx.setTransform(1, 0, 0, 1, 0, 0);
        mainCtx.clearRect(0, 0, mainCtx.canvas.width, mainCtx.canvas.height);
        mainCtx.drawImage(targetCtx.canvas, 0, 0);
        mainCtx.restore();
    }
    const lastRowDrawn = getLastRow(effectiveCols, height, totalHeaderHeight, translateX, translateY, cellYOffset, rows, getRowHeight, freezeTrailingRows, hasAppendRow, getRowDetailHeight);
    imageLoader?.setWindow({
        x: cellXOffset,
        y: cellYOffset,
        width: effectiveCols.length,
        height: lastRowDrawn - cellYOffset,
    }, freezeColumns, Array.from({ length: freezeTrailingRows }, (_, i) => rows - 1 - i));
    const scrollX = last !== undefined && (cellXOffset !== last.cellXOffset || translateX !== last.translateX);
    const scrollY = last !== undefined && (cellYOffset !== last.cellYOffset || translateY !== last.translateY);
    lastBlitData.current = {
        cellXOffset,
        cellYOffset,
        translateX,
        translateY,
        width,
        height,
        dpr,
        outlineMargin,
        mustDrawFocusOnHeader,
        mustDrawHighlightRingsOnHeader,
        lastBuffer: doubleBuffer ? (targetBuffer === bufferA ? "a" : "b") : undefined,
        aBufferScroll: targetBuffer === bufferA ? [scrollX, scrollY] : last?.aBufferScroll,
        bBufferScroll: targetBuffer === bufferB ? [scrollX, scrollY] : last?.bBufferScroll,
    };
    targetCtx.restore();
    overlayCtx.restore();
}
