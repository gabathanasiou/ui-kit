import * as React from "react";
import DataGridDnd, {} from "../data-grid-dnd/data-grid-dnd.js";
import { InfiniteScroller } from "./infinite-scroller.js";
const GridScroller = p => {
    const { columns, rows, rowHeight, getRowDetailHeight, headerHeight, groupHeaderHeight, enableGroups, freezeColumns, experimental, nonGrowWidth, clientSize, className, onVisibleRegionChanged, scrollRef, preventDiagonalScrolling, rightElement, rightElementProps, overscrollX, overscrollY, initialSize, smoothScrollX = false, smoothScrollY = false, isDraggable, } = p;
    /* fork: expanding row details (RM-465) — content height and visible range
       advance by body+detail; the grid never snaps past a detail region. */
    const rowDetailOf = (r) => {
        if (getRowDetailHeight === undefined || r < 0)
            return 0;
        const h = getRowDetailHeight(r);
        return typeof h === "number" && Number.isFinite(h) && h > 0 ? h : 0;
    };
    const rowBodyOf = (r) => typeof rowHeight === "number" ? rowHeight : rowHeight(r);
    const rowSpanOf = (r) => rowBodyOf(r) + rowDetailOf(r);
    /* fork: expanding row details (RM-465) — prefix row offsets cached per
       geometry. Scroll events binary-search the top row and scan only the
       visible band instead of rescanning every row from the top. */
    const rowMetricsRef = React.useRef({ rows: -1, rowHeight: null, detail: null, offsets: null });
    const cached = rowMetricsRef.current;
    let rowOffsets;
    if (cached.rows === rows && cached.rowHeight === rowHeight && cached.detail === getRowDetailHeight && cached.offsets != null) {
        rowOffsets = cached.offsets;
    }
    else {
        rowOffsets = new Float64Array(rows + 1);
        for (let r = 0; r < rows; r++)
            rowOffsets[r + 1] = rowOffsets[r] + rowSpanOf(r);
        rowMetricsRef.current = { rows, rowHeight, detail: getRowDetailHeight, offsets: rowOffsets };
    }
    const { paddingRight, paddingBottom } = experimental ?? {};
    const [clientWidth, clientHeight] = clientSize;
    const last = React.useRef();
    const lastX = React.useRef();
    const lastY = React.useRef();
    const lastSize = React.useRef();
    const width = nonGrowWidth + Math.max(0, overscrollX ?? 0);
    let height = enableGroups ? headerHeight + groupHeaderHeight : headerHeight;
    if (typeof rowHeight === "number" && getRowDetailHeight === undefined) {
        height += rows * rowHeight;
    }
    else {
        height += rowOffsets[rows];
    }
    if (overscrollY !== undefined) {
        height += overscrollY;
    }
    const lastArgs = React.useRef();
    const processArgs = React.useCallback(() => {
        if (lastArgs.current === undefined)
            return;
        const args = { ...lastArgs.current };
        let x = 0;
        let tx = args.x < 0 ? -args.x : 0;
        let cellRight = 0;
        let cellX = 0;
        args.x = args.x < 0 ? 0 : args.x;
        let stickyColWidth = 0;
        for (let i = 0; i < freezeColumns; i++) {
            stickyColWidth += columns[i].width;
        }
        for (const c of columns) {
            const cx = x - stickyColWidth;
            if (args.x >= cx + c.width) {
                x += c.width;
                cellX++;
                cellRight++;
            }
            else if (args.x > cx) {
                x += c.width;
                if (smoothScrollX) {
                    tx += cx - args.x;
                }
                else {
                    cellX++;
                }
                cellRight++;
            }
            else if (args.x + args.width > cx) {
                x += c.width;
                cellRight++;
            }
            else {
                break;
            }
        }
        let ty = 0;
        let cellY = 0;
        let cellBottom = 0;
        if (typeof rowHeight === "number" && getRowDetailHeight === undefined) {
            if (smoothScrollY) {
                cellY = Math.floor(args.y / rowHeight);
                ty = cellY * rowHeight - args.y;
            }
            else {
                cellY = Math.ceil(args.y / rowHeight);
            }
            cellBottom = Math.ceil(args.height / rowHeight) + cellY;
            if (ty < 0)
                cellBottom++;
        }
        else if (rows > 0) {
            /* fork: row-detail aware scan (RM-465) over cached row offsets.
               Detail rows scroll continuously (never snapped past their detail
               region); snap mode still rounds body-only rows past their half. */
            let row = -1;
            if (args.y < rowOffsets[rows]) {
                let lo = 0;
                let hi = rows - 1;
                while (lo < hi) {
                    const mid = (lo + hi + 1) >> 1;
                    if (rowOffsets[mid] <= args.y)
                        lo = mid;
                    else
                        hi = mid - 1;
                }
                row = lo;
                const top = rowOffsets[row];
                const body = rowBodyOf(row);
                const detail = rowDetailOf(row);
                if (detail === 0 && !smoothScrollY && args.y > top + body / 2) {
                    row++;
                    if (row >= rows)
                        row = -1;
                }
            }
            if (row < 0) {
                cellY = rows - 1;
                ty = 0;
                cellBottom = rows;
            }
            else {
                const top = rowOffsets[row];
                const detail = rowDetailOf(row);
                cellY = row;
                ty = smoothScrollY || detail > 0 ? top - args.y : 0;
                const startTop = top - ty;
                cellBottom = row + 1;
                for (let next = row + 1; next < rows; next++) {
                    if (rowOffsets[next] - startTop < args.height)
                        cellBottom = next + 1;
                    else
                        break;
                }
            }
        }
        // Ensure cellY and cellBottom never exceed the actual row count
        // This is a safeguard to prevent unexpected out-of-bounds access with large datasets
        cellY = Math.max(0, Math.min(cellY, rows - 1));
        cellBottom = Math.max(cellY, Math.min(cellBottom, rows));
        const rect = {
            x: cellX,
            y: cellY,
            width: cellRight - cellX,
            height: cellBottom - cellY,
        };
        const oldRect = last.current;
        if (oldRect === undefined ||
            oldRect.y !== rect.y ||
            oldRect.x !== rect.x ||
            oldRect.height !== rect.height ||
            oldRect.width !== rect.width ||
            lastX.current !== tx ||
            lastY.current !== ty ||
            args.width !== lastSize.current?.[0] ||
            args.height !== lastSize.current?.[1]) {
            onVisibleRegionChanged?.({
                x: cellX,
                y: cellY,
                width: cellRight - cellX,
                height: cellBottom - cellY,
            }, args.width, args.height, args.paddingRight ?? 0, tx, ty);
            last.current = rect;
            lastX.current = tx;
            lastY.current = ty;
            lastSize.current = [args.width, args.height];
        }
    }, [columns, rowHeight, getRowDetailHeight, rows, rowOffsets, onVisibleRegionChanged, freezeColumns, smoothScrollX, smoothScrollY]);
    const onScrollUpdate = React.useCallback((args) => {
        lastArgs.current = args;
        processArgs();
    }, [processArgs]);
    React.useEffect(() => {
        processArgs();
    }, [processArgs]);
    return (React.createElement(InfiniteScroller, { scrollRef: scrollRef, className: className, kineticScrollPerfHack: experimental?.kineticScrollPerfHack, preventDiagonalScrolling: preventDiagonalScrolling, draggable: isDraggable === true || typeof isDraggable === "string", scrollWidth: width + (paddingRight ?? 0), scrollHeight: height + (paddingBottom ?? 0), clientHeight: clientHeight, rightElement: rightElement, paddingBottom: paddingBottom, paddingRight: paddingRight, rightElementProps: rightElementProps, update: onScrollUpdate, initialSize: initialSize },
        React.createElement(DataGridDnd, { eventTargetRef: scrollRef, width: clientWidth, height: clientHeight, accessibilityHeight: p.accessibilityHeight, canvasRef: p.canvasRef, cellXOffset: p.cellXOffset, cellYOffset: p.cellYOffset, columns: p.columns, disabledRows: p.disabledRows, enableGroups: p.enableGroups, fillHandle: p.fillHandle, firstColAccessible: p.firstColAccessible, fixedShadowX: p.fixedShadowX, fixedShadowY: p.fixedShadowY, freezeColumns: p.freezeColumns, getCellContent: p.getCellContent, getCellRenderer: p.getCellRenderer, getGroupDetails: p.getGroupDetails, getRowThemeOverride: p.getRowThemeOverride, groupHeaderHeight: p.groupHeaderHeight, headerHeight: p.headerHeight, highlightRegions: p.highlightRegions, imageWindowLoader: p.imageWindowLoader, isFilling: p.isFilling, isFocused: p.isFocused, lockColumns: p.lockColumns, maxColumnWidth: p.maxColumnWidth, minColumnWidth: p.minColumnWidth, onHeaderMenuClick: p.onHeaderMenuClick, onHeaderIndicatorClick: p.onHeaderIndicatorClick, onMouseMove: p.onMouseMove, prelightCells: p.prelightCells, rowHeight: p.rowHeight, getRowDetailHeight: p.getRowDetailHeight, rows: p.rows, selection: p.selection, theme: p.theme, freezeTrailingRows: p.freezeTrailingRows, hasAppendRow: p.hasAppendRow, translateX: p.translateX, translateY: p.translateY, onColumnProposeMove: p.onColumnProposeMove, verticalBorder: p.verticalBorder, drawFocusRing: p.drawFocusRing, drawHeader: p.drawHeader, drawCell: p.drawCell, experimental: p.experimental, gridRef: p.gridRef, headerIcons: p.headerIcons, isDraggable: p.isDraggable, onCanvasBlur: p.onCanvasBlur, onCanvasFocused: p.onCanvasFocused, onCellFocused: p.onCellFocused, onColumnMoved: p.onColumnMoved, onColumnResize: p.onColumnResize, onColumnResizeEnd: p.onColumnResizeEnd, onColumnResizeStart: p.onColumnResizeStart, onContextMenu: p.onContextMenu, onDragEnd: p.onDragEnd, onDragLeave: p.onDragLeave, onDragOverCell: p.onDragOverCell, onDragStart: p.onDragStart, onDrop: p.onDrop, onItemHovered: p.onItemHovered, onKeyDown: p.onKeyDown, onKeyUp: p.onKeyUp, onMouseDown: p.onMouseDown, onMouseUp: p.onMouseUp, onRowMoved: p.onRowMoved, smoothScrollX: p.smoothScrollX, smoothScrollY: p.smoothScrollY, resizeIndicator: p.resizeIndicator })));
};
export default GridScroller;
