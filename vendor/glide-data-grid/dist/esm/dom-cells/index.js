/* fork: row details ---------------------------------------------------------
   Glide paints cells on a canvas, so a full-width React detail region cannot
   be part of the cell canvas. This wrapper mounts one click-through layer
   above the grid and keeps a real detail band below every expanded row.

   Row geometry lives in the editor (`getRowDetailHeight`): the band sits
   below the column headers and any pinned sticky ancestor band, spans the
   grid's visible width (never scrolling horizontally), and scrolls vertically
   with a compositor transform in lockstep with the canvas. Detail content is
   measured with ResizeObserver and the top visible row's content offset is
   anchored across geometry changes (expand/collapse/resize/reflow).

   API: pass `renderRowDetail(row) -> ReactNode | null` plus
   `getRowDetailKey`/`onRowDetailHeights`/`detailLayoutRevision` (and
   `rowDetailBottomInset` for a sticky trailing add row). There are no DOM
   cells or DOM headers.
 --------------------------------------------------------------------------- */
import * as React from "react";
import { DataEditorAll } from "../data-editor-all.js";

/* Rows rendered beyond the visible band, so a fast flick never reveals a
   detail that has not mounted yet. */
const ROW_OVERSCAN = 4;
/* A row is "relevant" once it is within this many rows of the visible band. */
const WINDOW_SLACK = 1;

export const DataEditorWithRowDetails = React.forwardRef(function DataEditorWithRowDetails(props, ref) {
    const {
        onVisibleRegionChanged,
        renderRowDetail,
        getRowDetailKey,
        onRowDetailHeights,
        detailLayoutRevision,
        rowDetailBottomInset = 0,
        ...rest
    } = props;
    const columnCount = props.columns != null ? props.columns.length : 0;

    /* Live props the scroll/measure passes read without re-creating them. */
    const rowsRef = React.useRef(props.rows);
    rowsRef.current = props.rows;
    const rowHeightRef = React.useRef(props.rowHeight);
    rowHeightRef.current = props.rowHeight;
    const smoothYRef = React.useRef(props.smoothScrollY === true);
    smoothYRef.current = props.smoothScrollY === true;
    const bottomInsetRef = React.useRef(rowDetailBottomInset);
    bottomInsetRef.current = rowDetailBottomInset;
    /* fork: expanding row details (RM-465) — a full-width React detail band
       below each expanded row, measured with ResizeObserver and anchored. */
    const getRowDetailHeightRef = React.useRef(props.getRowDetailHeight);
    getRowDetailHeightRef.current = props.getRowDetailHeight;
    const getRowDetailKeyRef = React.useRef(getRowDetailKey);
    getRowDetailKeyRef.current = getRowDetailKey;
    const onRowDetailHeightsRef = React.useRef(onRowDetailHeights);
    onRowDetailHeightsRef.current = onRowDetailHeights;
    const detailBandRef = React.useRef(null);
    const detailMoverRef = React.useRef(null);
    const measuredDetailHeightsRef = React.useRef(new Map());
    const pendingDetailHeightsRef = React.useRef(new Map());
    const detailReportFrameRef = React.useRef(0);
    const detailObserverRef = React.useRef(null);
    const observedDetailElsRef = React.useRef(new Set());
    const detailLayoutKeyRef = React.useRef(detailLayoutRevision);
    const prevDetailHeightRef = React.useRef(props.getRowDetailHeight);
    const anchorRef = React.useRef(null);
    const detailOfRow = row => {
        const fn = getRowDetailHeightRef.current;
        if (fn == null || row < 0)
            return 0;
        const h = fn(row);
        return typeof h === "number" && Number.isFinite(h) && h > 0 ? h : 0;
    };
    const bodyOfRow = row => {
        const rh = rowHeightRef.current;
        return typeof rh === "number" ? rh : rh(row);
    };

    const innerRef = React.useRef(null);
    React.useImperativeHandle(ref, () => innerRef.current, []);
    const wrapRef = React.useRef(null);
    const scrollerRef = React.useRef(null);
    /* The element the scroll listener is bound to, and that listener. Safari
       does not deliver element scrolls through an ancestor's capture phase, so
       the listener goes on the scroller itself and is re-bound whenever the
       grid replaces it (width 0 → sized). */
    const scrollBindingRef = React.useRef(null);
    const visibleRef = React.useRef(null);
    /* The rendered row window: { y0, y1 } inclusive. */
    const windowRef = React.useRef(null);
    const layoutKeyRef = React.useRef(null);
    const [rowWindow, setRowWindow] = React.useState(null);

    /* Move the detail band to the current scroll offset. Glide paints from
       the SAME offsets in its own layout effect, so the canvas and the band
       land in the same frame. */
    const applyScroll = React.useCallback(() => {
        const scroller = scrollerRef.current;
        const scrollY = scroller != null ? scroller.scrollTop : 0;
        let y = scrollY;
        if (!smoothYRef.current && getRowDetailHeightRef.current === undefined) {
            /* Non-smooth scrolling snaps to whole rows (Glide's own rule).
               Detail rows scroll continuously (the fork's own scan). */
            const rowHeight = rowHeightRef.current;
            const rowCount = rowsRef.current;
            if (typeof rowHeight === "number" && rowHeight > 0 && rowCount > 0) {
                y = Math.min(rowCount - 1, Math.max(0, Math.ceil(scrollY / rowHeight))) * rowHeight;
            }
        }
        if (detailMoverRef.current != null)
            detailMoverRef.current.style.transform = "translate3d(0," + -y + "px,0)";
    }, []);

    /* Lay the detail band out for the current sizes and pin each mounted
       detail to its content position. Runs before paint on every render, on
       resize, and on scroll (details don't move on scroll — only the mover
       does). */
    const measure = React.useCallback(() => {
        const wrap = wrapRef.current;
        const grid = innerRef.current;
        if (wrap == null || grid == null) return;
        const canvas = wrap.querySelector('canvas[data-testid="data-grid-canvas"]');
        const scroller = wrap.querySelector(".dvn-scroller");
        scrollerRef.current = scroller;
        const binding = scrollBindingRef.current;
        if (binding == null || binding.el !== scroller) {
            if (binding != null) binding.el.removeEventListener("scroll", binding.fn);
            scrollBindingRef.current = null;
            if (scroller != null) {
                const fn = () => applyScroll();
                scroller.addEventListener("scroll", fn, { passive: true });
                scrollBindingRef.current = { el: scroller, fn };
            }
        }
        const wrapRect = wrap.getBoundingClientRect();
        const rawCanvasRect = canvas != null ? canvas.getBoundingClientRect() : wrapRect;
        /* fork: a framed surface canvas carries an outline bleed; the detail
           band starts at the grid area (inset by the outline margin). */
        const outlineMargin = canvas != null ? Number(canvas.getAttribute("data-glide-outline-margin") || 0) || 0 : 0;
        const canvasScale = canvas != null && canvas.offsetWidth > 0 ? rawCanvasRect.width / canvas.offsetWidth : 1;
        const canvasLeft = rawCanvasRect.left + outlineMargin * canvasScale - wrapRect.left;
        const canvasTop = rawCanvasRect.top + outlineMargin * canvasScale - wrapRect.top;
        const headerBounds = grid.getContentBounds(0, -1);
        const headerHeight = headerBounds != null ? Math.round(headerBounds.y + headerBounds.height) : 0;
        const stickyBandEl = wrap.querySelector("[data-glide-sticky-band]");
        const stickyBandHeight = stickyBandEl != null ? Math.max(0, Number(stickyBandEl.getAttribute("data-glide-sticky-band")) || 0) : 0;
        const bottomInset = Math.max(0, bottomInsetRef.current);
        /* Detail band: full viewport width once across frozen panes, pinned
           horizontally and clipped below the column headers (and any pinned
           sticky ancestor band). */
        const detailBand = detailBandRef.current;
        if (detailBand != null) {
            detailBand.style.left = canvasLeft + "px";
            detailBand.style.top = canvasTop + headerHeight + stickyBandHeight + "px";
            detailBand.style.right = "0px";
            detailBand.style.bottom = bottomInset + "px";
            for (const el of detailBand.querySelectorAll("[data-glide-row-detail]")) {
                const row = Number(el.getAttribute("data-glide-row-detail"));
                if (!Number.isFinite(row))
                    continue;
                const bounds = grid.getContentBounds(0, row);
                if (bounds == null)
                    continue;
                const top = bounds.y - headerHeight + bodyOfRow(row) - stickyBandHeight;
                el.style.left = "0px";
                el.style.top = Math.round(top) + "px";
                el.style.width = "100%";
                el.style.height = Math.round(detailOfRow(row)) + "px";
            }
        }
        applyScroll();
    }, [applyScroll]);

    /* Measure detail content (ResizeObserver, batched one callback per frame).
       The host keeps the height cache by row KEY; row indices stay stable. */
    const reportDetailHeight = React.useCallback((row, height) => {
        if (!Number.isFinite(row) || !Number.isFinite(height))
            return;
        const rounded = Math.max(0, Math.round(height));
        if (measuredDetailHeightsRef.current.get(row) === rounded)
            return;
        measuredDetailHeightsRef.current.set(row, rounded);
        pendingDetailHeightsRef.current.set(row, rounded);
        if (detailReportFrameRef.current !== 0)
            return;
        detailReportFrameRef.current = requestAnimationFrame(() => {
            detailReportFrameRef.current = 0;
            const entries = Array.from(pendingDetailHeightsRef.current, ([r, h]) => ({ row: r, height: h }));
            pendingDetailHeightsRef.current.clear();
            onRowDetailHeightsRef.current?.(entries);
        });
    }, []);
    React.useEffect(() => {
        if (typeof ResizeObserver === "undefined")
            return undefined;
        const ro = new ResizeObserver(entries => {
            for (const entry of entries) {
                const el = entry.target;
                const row = Number(el.getAttribute("data-glide-row-detail-content"));
                if (Number.isFinite(row))
                    reportDetailHeight(row, el.offsetHeight);
            }
        });
        detailObserverRef.current = ro;
        return () => {
            ro.disconnect();
            detailObserverRef.current = null;
            observedDetailElsRef.current.clear();
            if (detailReportFrameRef.current !== 0) {
                cancelAnimationFrame(detailReportFrameRef.current);
                detailReportFrameRef.current = 0;
            }
        };
    }, [reportDetailHeight]);
    const contentTopOf = React.useCallback((grid, row) => {
        const b = grid.getContentBounds(0, row);
        if (b == null)
            return null;
        const hb = grid.getContentBounds(0, -1);
        const header = hb != null ? hb.y + hb.height : 0;
        return b.y - header;
    }, []);
    const updateWindow = React.useCallback(range => {
        const rowCount = rowsRef.current;
        if (rowCount == null) return;
        const visibleY0 = Math.max(0, Math.floor(range.y) - WINDOW_SLACK);
        const visibleY1 = Math.min(rowCount - 1, Math.ceil(range.y + range.height) + WINDOW_SLACK);
        const current = windowRef.current;
        if (current != null && visibleY0 >= current.y0 && visibleY1 <= current.y1) {
            return;
        }
        const y0 = Math.max(0, visibleY0 - ROW_OVERSCAN);
        const y1 = Math.min(rowCount - 1, visibleY1 + ROW_OVERSCAN);
        const next = { y0, y1 };
        windowRef.current = next;
        setRowWindow(prev => prev && prev.y0 === y0 && prev.y1 === y1 ? prev : next);
    }, []);

    const layoutKey = props.rows + ":" + columnCount;

    // Any layout change can move rows: re-pin before paint.
    React.useLayoutEffect(() => {
        // A data change (add/remove row or column) can leave the mounted
        // window stale: rows that just appeared would have no detail, rows
        // that just went away would keep a dead one. Rebuild it.
        if (layoutKeyRef.current !== layoutKey) {
            layoutKeyRef.current = layoutKey;
            windowRef.current = null;
        }
        if (detailLayoutKeyRef.current !== detailLayoutRevision) {
            detailLayoutKeyRef.current = detailLayoutRevision;
            measuredDetailHeightsRef.current.clear();
            pendingDetailHeightsRef.current.clear();
        }
        const grid = innerRef.current;
        const scroller = scrollerRef.current;
        // Preserve the top visible row's content offset when measured detail
        // heights change the geometry (expand/collapse/resize/reflow).
        const detailHeightFn = props.getRowDetailHeight;
        if (prevDetailHeightRef.current !== detailHeightFn) {
            prevDetailHeightRef.current = detailHeightFn;
            const anchor = anchorRef.current;
            if (grid != null && scroller != null && anchor != null) {
                const newTop = contentTopOf(grid, anchor.row);
                if (newTop != null && Number.isFinite(newTop)) {
                    const delta = newTop - anchor.contentTop;
                    if (Math.abs(delta) > 0.25)
                        scroller.scrollTop = scroller.scrollTop + delta;
                }
            }
        }
        if (visibleRef.current != null && windowRef.current == null) updateWindow(visibleRef.current);
        // Measure mounted detail content (layout size, before paint) and
        // observe it for later reflow (width changes, wrapping, content edits).
        const band = detailBandRef.current;
        if (band != null) {
            const els = [];
            for (const el of band.querySelectorAll("[data-glide-row-detail-content]")) {
                const row = Number(el.getAttribute("data-glide-row-detail-content"));
                if (Number.isFinite(row)) {
                    els.push(el);
                    reportDetailHeight(row, el.offsetHeight);
                }
            }
            const ro = detailObserverRef.current;
            if (ro != null) {
                const seen = new Set(els);
                for (const el of observedDetailElsRef.current) {
                    if (!seen.has(el)) {
                        ro.unobserve(el);
                        observedDetailElsRef.current.delete(el);
                    }
                }
                for (const el of els) {
                    if (!observedDetailElsRef.current.has(el)) {
                        ro.observe(el);
                        observedDetailElsRef.current.add(el);
                    }
                }
            }
        }
        measure();
        if (grid != null && visibleRef.current != null) {
            const row = Math.max(0, Math.min(rowsRef.current - 1, visibleRef.current.y));
            const top = contentTopOf(grid, row);
            if (top != null)
                anchorRef.current = { row, contentTop: top };
        }
    });

    // The scroller is replaced when the grid re-measures (width 0 → sized), so
    // discover it here rather than trusting a ref captured at mount.
    React.useEffect(() => {
        const wrap = wrapRef.current;
        if (wrap == null) return undefined;
        const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measure()) : null;
        if (resizeObserver != null) resizeObserver.observe(wrap);
        return () => {
            if (resizeObserver != null) resizeObserver.disconnect();
            const binding = scrollBindingRef.current;
            if (binding != null) binding.el.removeEventListener("scroll", binding.fn);
            scrollBindingRef.current = null;
        };
    }, [applyScroll, measure]);

    /* fork: expanding row details (RM-465) — scroll pass-through. The detail
       band is a sibling of the grid's own scroll element, so wheel/touch
       gestures over real detail content would never reach the scroller. Forward
       them unless a nested scroll region inside the detail consumes the delta. */
    React.useEffect(() => {
        const band = detailBandRef.current;
        if (band == null)
            return undefined;
        const nestedScroller = target => {
            let node = target instanceof Element ? target : null;
            while (node != null && node !== band) {
                const style = window.getComputedStyle(node);
                const yScroll = /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1;
                const xScroll = /(auto|scroll)/.test(style.overflowX) && node.scrollWidth > node.clientWidth + 1;
                if (yScroll || xScroll)
                    return { node, yScroll, xScroll };
                node = node.parentElement;
            }
            return null;
        };
        const canNestedScroll = (info, dx, dy) => {
            if (info == null)
                return false;
            const { node, yScroll, xScroll } = info;
            if (dy !== 0 && yScroll) {
                const atTop = node.scrollTop <= 0 && dy < 0;
                const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1 && dy > 0;
                if (!atTop && !atBottom)
                    return true;
            }
            if (dx !== 0 && xScroll) {
                const atLeft = node.scrollLeft <= 0 && dx < 0;
                const atRight = node.scrollLeft + node.clientWidth >= node.scrollWidth - 1 && dx > 0;
                if (!atLeft && !atRight)
                    return true;
            }
            return false;
        };
        const onWheel = e => {
            if (e.ctrlKey)
                return;
            const scroller = scrollerRef.current;
            if (scroller == null)
                return;
            const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? scroller.clientHeight : 1;
            const dx = e.deltaX * unit;
            const dy = e.deltaY * unit;
            if (dx === 0 && dy === 0)
                return;
            if (canNestedScroll(nestedScroller(e.target), dx, dy))
                return;
            e.preventDefault();
            scroller.scrollTop += dy;
            scroller.scrollLeft += dx;
        };
        let touch = null;
        const onTouchStart = e => {
            if (e.touches.length !== 1) {
                touch = null;
                return;
            }
            const info = nestedScroller(e.target);
            if (info != null && (info.yScroll || info.xScroll)) {
                touch = { nested: info };
                return;
            }
            const scroller = scrollerRef.current;
            if (scroller == null)
                return;
            const t = e.touches[0];
            touch = { nested: null, x: t.clientX, y: t.clientY, top: scroller.scrollTop, left: scroller.scrollLeft, active: false };
        };
        const onTouchMove = e => {
            if (touch == null || touch.nested != null)
                return;
            if (e.touches.length !== 1)
                return;
            const t = e.touches[0];
            const dy = touch.y - t.clientY;
            const dx = touch.x - t.clientX;
            if (!touch.active && Math.abs(dy) < 4 && Math.abs(dx) < 4)
                return;
            const scroller = scrollerRef.current;
            if (scroller == null)
                return;
            touch.active = true;
            e.preventDefault();
            scroller.scrollTop = touch.top + dy;
            scroller.scrollLeft = touch.left + dx;
        };
        const onTouchEnd = () => {
            touch = null;
        };
        band.addEventListener("wheel", onWheel, { passive: false });
        band.addEventListener("touchstart", onTouchStart, { passive: true });
        band.addEventListener("touchmove", onTouchMove, { passive: false });
        band.addEventListener("touchend", onTouchEnd);
        band.addEventListener("touchcancel", onTouchEnd);
        return () => {
            band.removeEventListener("wheel", onWheel);
            band.removeEventListener("touchstart", onTouchStart);
            band.removeEventListener("touchmove", onTouchMove);
            band.removeEventListener("touchend", onTouchEnd);
            band.removeEventListener("touchcancel", onTouchEnd);
        };
    }, []);

    const handleVisible = React.useCallback((range, tx, ty, extras) => {
        visibleRef.current = range;
        /* Capture the top visible row's content offset BEFORE any geometry
           change so measured detail heights can preserve the view anchor. */
        const grid = innerRef.current;
        if (grid != null && range != null && rowsRef.current > 0) {
            const anchorRow = Math.max(0, Math.min(rowsRef.current - 1, range.y));
            const top = contentTopOf(grid, anchorRow);
            if (top != null && Number.isFinite(top))
                anchorRef.current = { row: anchorRow, contentTop: top };
        }
        updateWindow(range);
        applyScroll();
        onVisibleRegionChanged?.(range, tx, ty, extras);
    }, [updateWindow, applyScroll, onVisibleRegionChanged, contentTopOf]);

    /* ── detail nodes ──────────────────────────────────────────────────────── */
    const rowCount = props.rows;
    const detailBoxes = [];
    if (renderRowDetail != null && rowWindow != null) {
        const from = Math.max(0, rowWindow.y0);
        const to = Math.min(rowWindow.y1, rowCount - 1);
        for (let row = from; row <= to; row++) {
            if (!(detailOfRow(row) > 0))
                continue;
            const node = renderRowDetail(row);
            if (node == null || node === false)
                continue;
            detailBoxes.push(React.createElement(
                "div",
                {
                    key: "d:" + (getRowDetailKeyRef.current?.(row) ?? String(row)),
                    "data-glide-row-detail": String(row),
                    style: {
                        position: "absolute",
                        left: 0,
                        top: 0,
                        width: "100%",
                        boxSizing: "border-box",
                        pointerEvents: "auto",
                        touchAction: "none",
                    },
                },
                React.createElement(
                    "div",
                    { "data-glide-row-detail-content": String(row), style: { width: "100%" } },
                    node
                )
            ));
        }
    }
    const bandStyle = {
        position: "absolute",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 1,
    };
    const moverStyle = {
        position: "absolute",
        inset: 0,
        willChange: "transform",
    };

    return React.createElement(
        "div",
        {
            ref: wrapRef,
            style: { position: "relative", width: "100%" },
            "data-glide-row-detail-wrap": "",
        },
        React.createElement(DataEditorAll, Object.assign({}, rest, {
            ref: innerRef,
            onVisibleRegionChanged: handleVisible,
        })),
        React.createElement(
            "div",
            { ref: detailBandRef, style: bandStyle, "data-glide-row-detail-band": "" },
            React.createElement("div", { ref: detailMoverRef, style: moverStyle }, detailBoxes)
        )
    );
});
