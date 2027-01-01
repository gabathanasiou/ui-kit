/* fork: touch selection handles ------------------------------------------------
   Touch-only resizing for Glide's canvas selection. Resting strokes (16x3,
   translucent) sit just outside the edges; pressing immediately morphs the
   stroke into a solid 20px dot in place (no stem or outward offset, clamped
   into the visible viewport), restored on release/cancel. No per-cell DOM or
   document styles.

   Visibility: ONLY a touch-originated selection on this grid (touch tap on its
   own container); mouse/pen/keyboard hide handles. Desktop mouse selection has
   zero handle DOM/geometry/listeners; hybrid iPads switch naturally. Cell
   ranges use all four edges; native contiguous whole-row selections use only
   top/bottom, whole-column selections only left/right, and select-all none.
   Edges are gated by true logical bounds (marker gutter/action columns/add row
   excluded).

   Pipeline: real pointer targets in the grid container (fixed, inherits
   `--gdg-*` vars), one Pointer Events pipeline (`touch-action: pinch-zoom` +
   pointer capture), disjoint corner-safe 44x22 hit bands independent of the
   active visual and carved around painted control rects; second pointer/cancel/
   lostcapture/Escape rolls back. Real `.dvn-scroller` scroll fades the layer
   out (hits off) through momentum, then measures fresh and fades back at settle.

   Props (marker-inclusive internal contract with the DataEditor owner):
     canvasRef, selection, onChange, columns (incl. marker), rows, getBounds
     (marker-inclusive col -> viewport rect), rangeSelect, markerOffset,
     visibleRegion, hidden.
   `onChange(nextGridSelection)` receives the next marker-inclusive selection
   (resized current range, active cell kept inside; rows/columns selections and
   rangeStack preserved).
------------------------------------------------------------------------------- */
import * as React from "react";
import { isStylusPanActive, isTouchPointerEvent } from "../internal/data-grid/touch-gesture.js";
import {
    TOUCH_HANDLE_DIRECTIONS,
    normalizeHandleOptions,
    normalizeHandleSelection,
    selectionRectFromBounds,
    clipFrozenSelection,
    intersectRects,
    handleEligibility,
    handleHitRects,
    handleLayout,
    cellColumnAtX,
    cellRowAtY,
    resizeRangeByDrag,
    resizeSpanByDrag,
    spansEqual,
    selectionWithRange,
    selectionWithRowSpan,
    selectionWithColumnSpan,
    rangesEqual,
} from "./touch-selection-handles-geometry.js";
import { gridScroller, gridBodyRect, frozenPaneInfo, viewportLocalRect, measureTouchControlRects } from "./touch-selection-handles-dom.js";

const LAYER_Z_INDEX = 9998;
const HANDLE_TRANSITION = "box-shadow 120ms ease";
const SCROLL_FADE_MS = 120;
const SCROLL_SETTLE_MS = 180;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function TouchSelectionHandles(props) {
    const {
        canvasRef,
        selection,
        onChange,
        columns,
        rows,
        getBounds,
        rangeSelect,
        markerOffset = 0,
        visibleRegion,
        hidden = false,
        getControlRects,
    } = props;

    const latestRef = React.useRef(null);
    latestRef.current = { canvasRef, selection, onChange, columns, rows, getBounds, getControlRects, rangeSelect, markerOffset, visibleRegion, hidden };

    const [geometry, setGeometry] = React.useState(null);
    const [dragHandle, setDragHandle] = React.useState(null);
    const [pendingSelection, setPendingSelection] = React.useState(null);
    const [touchActive, setTouchActive] = React.useState(false);
    const [scrolling, setScrolling] = React.useState(false);

    const layerRef = React.useRef(null);
    const geometryRef = React.useRef(null);
    const signatureRef = React.useRef("");
    const pendingRef = React.useRef(null);
    const dragRef = React.useRef(null);
    const touchActiveRef = React.useRef(false);
    const touchPointersRef = React.useRef(new Set());
    const scrollingRef = React.useRef(false);
    const scrollTimerRef = React.useRef(null);

    const measure = React.useCallback(() => {
        const latest = latestRef.current;
        const reset = () => {
            if (geometryRef.current !== null) {
                geometryRef.current = null;
                signatureRef.current = "";
                setGeometry(null);
            }
        };
        /* Desktop/mouse selection: no DOM reads, no getBounds calls. */
        if (!touchActiveRef.current || latest.hidden) return reset();
        /* While the grid scrolls (incl. momentum), keep the layer faded out
           and re-measure once, fresh, at settle. */
        if (scrollingRef.current) return;
        const canvas = latest.canvasRef && latest.canvasRef.current ? latest.canvasRef.current : null;
        const layer = layerRef.current;
        if (!canvas || !layer) return reset();
        const opts = normalizeHandleOptions(latest);
        if (opts.columns <= opts.markerOffset || opts.rows <= 0) return reset();
        const activeSelection = pendingRef.current || latest.selection;
        const resolved = normalizeHandleSelection(activeSelection, latest);
        if (!resolved) return reset();
        const { mode, range } = resolved;
        const rawRect = selectionRectFromBounds(range, latest.getBounds);
        const frozen = range ? frozenPaneInfo(latest.getBounds, latest.visibleRegion, latest.markerOffset, clamp(range.y, 0, opts.maxRow)) : null;
        const paneRect = rawRect && frozen && range.x > frozen.frozenEndCol
            ? clipFrozenSelection(rawRect, frozen.boundary)
            : rawRect;
        const body = gridBodyRect(canvas);
        const visible = paneRect && body ? intersectRects(paneRect, body) : null;
        if (!visible) return reset();
        const layerRect = layer.getBoundingClientRect();
        const canvasRect = canvas.getBoundingClientRect();
        let sx = canvas.offsetWidth > 0 ? canvasRect.width / canvas.offsetWidth : 1;
        let sy = canvas.offsetHeight > 0 ? canvasRect.height / canvas.offsetHeight : 1;
        if (!Number.isFinite(sx) || sx <= 0) sx = 1;
        if (!Number.isFinite(sy) || sy <= 0) sy = 1;
        const localRect = {
            x: (visible.x - layerRect.left) / sx,
            y: (visible.y - layerRect.top) / sy,
            width: visible.width / sx,
            height: visible.height / sy,
        };
        const docWin = (canvas.ownerDocument && canvas.ownerDocument.defaultView) || (typeof window !== "undefined" ? window : null);
        const viewportLocal = viewportLocalRect(docWin, layerRect, sx, sy);
        const active = dragRef.current ? dragRef.current.handle : null;
        const handles = handleLayout(localRect, active, handleEligibility(range, opts, mode), viewportLocal);
        if (TOUCH_HANDLE_DIRECTIONS.every((dir) => handles[dir] == null)) return reset();
        const r = (n) => Math.round(n * 100) / 100;
        const controlRects = measureTouchControlRects({
            handles,
            localRect,
            opts,
            range,
            visibleRegion: latest.visibleRegion,
            getBounds: latest.getBounds,
            getControlRects: latest.getControlRects,
            body,
            layerRect,
            sx,
            sy,
        });
        const controlSignature = controlRects.map((rect) => `${r(rect.x)}:${r(rect.y)}:${r(rect.width)}:${r(rect.height)}`).join(",");
        const signature = [
            r(visible.x), r(visible.y), r(visible.width), r(visible.height),
            r(layerRect.left), r(layerRect.top), r(sx), r(sy),
            TOUCH_HANDLE_DIRECTIONS.map((dir) => {
                const h = handles[dir];
                return h ? `${dir}:${r(h.x)}:${r(h.y)}:${h.width}:${h.height}:${h.active ? 1 : 0}` : dir;
            }).join(","),
            controlSignature,
        ].join("|");
        if (geometryRef.current !== null && signatureRef.current === signature) return;
        const next = { visible, localRect, handles, controlRects };
        geometryRef.current = next;
        signatureRef.current = signature;
        setGeometry(next);
    }, []);

    React.useLayoutEffect(() => {
        measure();
    });

    /* Scroll / viewport / resize invalidation only while touch handles are
       live — zero listeners and zero geometry work for mouse-only grids. */
    const handleSelectionAvailable = normalizeHandleSelection(selection, { rangeSelect, columns, rows, markerOffset }) != null;
    const invalidate = touchActive && !hidden && handleSelectionAvailable;
    React.useEffect(() => {
        if (!invalidate) return undefined;
        const canvas = latestRef.current.canvasRef && latestRef.current.canvasRef.current;
        if (!canvas) return undefined;
        const doc = canvas.ownerDocument;
        const win = doc && doc.defaultView ? doc.defaultView : window;
        const scroller = gridScroller(canvas);
        const host = layerRef.current ? layerRef.current.parentElement : canvas.parentElement;
        let frame = null;
        const schedule = () => {
            if (frame !== null) return;
            const run = () => {
                frame = null;
                measure();
            };
            if (typeof win.requestAnimationFrame === "function") {
                const id = win.requestAnimationFrame(run);
                frame = { cancel: () => win.cancelAnimationFrame(id) };
            }
            else {
                const id = win.setTimeout(run, 16);
                frame = { cancel: () => win.clearTimeout(id) };
            }
        };
        const clearScrollTimer = () => {
            if (scrollTimerRef.current !== null) {
                win.clearTimeout(scrollTimerRef.current);
                scrollTimerRef.current = null;
            }
        };
        const settleScroll = () => {
            clearScrollTimer();
            if (!scrollingRef.current) return;
            /* A stylus fallback pan is a continuous scroll gesture, but each
               programmatic scroll assignment fires scrollend (and the quiet
               timer can fire during a pause) before the pen lifts. Defer the
               settle while the fallback pan is active; retry until release. */
            if (scroller && isStylusPanActive(scroller)) {
                scrollTimerRef.current = win.setTimeout(settleScroll, SCROLL_SETTLE_MS);
                return;
            }
            scrollingRef.current = false;
            /* Measure FIRST so the fade-in paints at the settled geometry. */
            measure();
            setScrolling(false);
        };
        const onGridScroll = () => {
            /* Scroll while dragging a handle or pinching belongs to that
               gesture: never fade/cancel it. */
            if (dragRef.current || touchPointersRef.current.size > 1) return;
            if (!scrollingRef.current) {
                scrollingRef.current = true;
                setScrolling(true);
            }
            /* Bounded quiet fallback when scrollend is unavailable / synthetic
               scroll events never dispatch it; reset by real momentum frames. */
            clearScrollTimer();
            scrollTimerRef.current = win.setTimeout(settleScroll, SCROLL_SETTLE_MS);
        };
        const onGridScrollEnd = () => {
            if (dragRef.current || touchPointersRef.current.size > 1) return;
            settleScroll();
        };
        const onWindowScroll = (event) => {
            if (scroller && event.target === scroller) return;
            schedule();
        };
        if (scroller) {
            scroller.addEventListener("scroll", onGridScroll, { passive: true });
            scroller.addEventListener("scrollend", onGridScrollEnd, { passive: true });
        }
        win.addEventListener("scroll", onWindowScroll, { capture: true, passive: true });
        win.addEventListener("resize", schedule, { passive: true });
        win.addEventListener("orientationchange", schedule, { passive: true });
        const vv = win.visualViewport || null;
        if (vv) {
            vv.addEventListener("resize", schedule, { passive: true });
            vv.addEventListener("scroll", schedule, { passive: true });
        }
        const ResizeObserverCtor = win.ResizeObserver || (typeof ResizeObserver !== "undefined" ? ResizeObserver : null);
        let observer = null;
        if (ResizeObserverCtor) {
            observer = new ResizeObserverCtor(schedule);
            for (const target of [canvas, scroller, host, canvas.parentElement, doc.documentElement, doc.body]) {
                if (target) observer.observe(target);
            }
        }
        return () => {
            if (scroller) {
                scroller.removeEventListener("scroll", onGridScroll);
                scroller.removeEventListener("scrollend", onGridScrollEnd);
            }
            win.removeEventListener("scroll", onWindowScroll, true);
            win.removeEventListener("resize", schedule);
            win.removeEventListener("orientationchange", schedule);
            if (vv) {
                vv.removeEventListener("resize", schedule);
                vv.removeEventListener("scroll", schedule);
            }
            if (observer) observer.disconnect();
            if (frame !== null) {
                frame.cancel();
                frame = null;
            }
            clearScrollTimer();
        };
    }, [invalidate, measure]);

    /* Leaving touch mode/hiding resets any in-flight scroll fade. */
    React.useEffect(() => {
        if (invalidate) return;
        if (scrollingRef.current || scrolling) {
            const canvas = latestRef.current.canvasRef && latestRef.current.canvasRef.current;
            const win = (canvas && canvas.ownerDocument && canvas.ownerDocument.defaultView) || window;
            if (scrollTimerRef.current !== null) {
                win.clearTimeout(scrollTimerRef.current);
                scrollTimerRef.current = null;
            }
            scrollingRef.current = false;
            setScrolling(false);
        }
    }, [invalidate, scrolling]);

    const cellAtPoint = React.useCallback((clientX, clientY, drag, latest) => {
        const opts = normalizeHandleOptions(latest);
        const canvas = latest.canvasRef && latest.canvasRef.current ? latest.canvasRef.current : null;
        const body = gridBodyRect(canvas);
        if (!body || opts.columns <= opts.markerOffset || opts.rows <= 0) {
            return { col: drag.fingerCol ?? opts.minCol, row: drag.fingerRow ?? 0 };
        }
        const x = clamp(clientX, body.x + 0.01, body.x + Math.max(0.02, body.width) - 0.01);
        const y = clamp(clientY, body.y + 0.01, body.y + Math.max(0.02, body.height) - 0.01);
        const vr = latest.visibleRegion || {};
        const hintCol = Number.isFinite(drag.fingerCol)
            ? drag.fingerCol
            : clamp(Math.floor(vr.x || 0) + opts.markerOffset, opts.minCol, opts.maxCol);
        const hintRow = Number.isFinite(drag.fingerRow)
            ? drag.fingerRow
            : clamp(Math.floor(vr.y || 0), 0, opts.maxRow);
        const refRow = clamp(drag.startRange.y, 0, opts.maxRow);
        const refCol = clamp(drag.startRange.x, opts.minCol, opts.maxCol);
        const extras = vr.extras || {};
        const freezeRegion = extras.freezeRegion;
        const freezeCount = freezeRegion && Number.isFinite(freezeRegion.width) ? Math.floor(freezeRegion.width) : 0;
        const frozenEndCol = freezeCount > 0 ? opts.markerOffset + freezeCount - 1 : opts.markerOffset - 1;
        return {
            col: cellColumnAtX(x, refRow, hintCol, opts, latest.getBounds, frozenEndCol),
            row: cellRowAtY(y, refCol, hintRow, opts, latest.getBounds),
        };
    }, []);

    const finishDrag = React.useCallback((reason) => {
        const drag = dragRef.current;
        if (!drag) return;
        dragRef.current = null;
        pendingRef.current = null;
        if (typeof drag.detach === "function") drag.detach();
        try {
            drag.captureEl.releasePointerCapture(drag.pointerId);
        }
        catch {
            /* capture already released by the browser */
        }
        setPendingSelection(null);
        setDragHandle(null);
        if (reason === "cancel" && drag.changed) {
            const latest = latestRef.current;
            if (typeof latest.onChange === "function") latest.onChange(drag.startSelection);
        }
    }, []);

    const updateDrag = React.useCallback((clientX, clientY) => {
        const drag = dragRef.current;
        if (!drag) return;
        const latest = latestRef.current;
        if (latest.hidden || !touchActiveRef.current) {
            finishDrag("cancel");
            return;
        }
        const cell = cellAtPoint(clientX, clientY, drag, latest);
        drag.fingerCol = cell.col;
        drag.fingerRow = cell.row;
        const opts = normalizeHandleOptions(latest);
        const commit = (nextSelection) => {
            drag.changed = true;
            pendingRef.current = nextSelection;
            setPendingSelection(nextSelection);
            if (typeof latest.onChange === "function") latest.onChange(nextSelection);
        };
        if (drag.mode === "rows" || drag.mode === "columns") {
            const rows = drag.mode === "rows";
            const nextSpan = resizeSpanByDrag({
                start: drag.startSpan.start,
                end: drag.startSpan.end,
                min: rows ? 0 : opts.markerOffset,
                max: rows ? opts.maxRow : opts.maxCol,
                handle: drag.handle,
                finger: rows ? cell.row : cell.col,
                startFinger: rows ? drag.startFingerRow : drag.startFingerCol,
                clipped: drag.clipped,
            });
            if (!nextSpan || spansEqual(nextSpan, drag.lastSpan)) return;
            drag.lastSpan = nextSpan;
            commit(rows
                ? selectionWithRowSpan(drag.startSelection, nextSpan)
                : selectionWithColumnSpan(drag.startSelection, nextSpan));
            return;
        }
        const nextRange = resizeRangeByDrag({
            startRange: drag.startRange,
            handle: drag.handle,
            fingerCol: cell.col,
            fingerRow: cell.row,
            startFingerCol: drag.startFingerCol,
            startFingerRow: drag.startFingerRow,
            clipped: drag.clipped,
            options: latest,
        });
        if (!nextRange || rangesEqual(nextRange, drag.lastRange)) return;
        drag.lastRange = nextRange;
        commit(selectionWithRange(drag.startSelection, nextRange));
    }, [cellAtPoint, finishDrag]);

    const activateTouch = React.useCallback(() => {
        if (touchActiveRef.current) return;
        touchActiveRef.current = true;
        setTouchActive(true);
    }, []);

    const hideTouch = React.useCallback(() => {
        touchPointersRef.current.clear();
        scrollingRef.current = false;
        setScrolling(false);
        if (!touchActiveRef.current) return;
        touchActiveRef.current = false;
        if (dragRef.current) finishDrag("cancel");
        geometryRef.current = null;
        signatureRef.current = "";
        setGeometry(null);
        setTouchActive(false);
    }, [finishDrag]);

    /* Own-grid touch/pen pointers: a completed touch or Pencil tap/selection
       activates the handles; browser pointercancel on a scroll never does. */
    React.useEffect(() => {
        const layer = layerRef.current;
        const container = layer && layer.parentElement;
        if (!container) return undefined;
        const onDown = (event) => {
            if (isTouchPointerEvent(event)) touchPointersRef.current.add(event.pointerId);
        };
        const onUp = (event) => {
            if (!isTouchPointerEvent(event)) return;
            if (!touchPointersRef.current.has(event.pointerId)) return;
            touchPointersRef.current.delete(event.pointerId);
            activateTouch();
        };
        const onCancel = (event) => {
            if (isTouchPointerEvent(event)) touchPointersRef.current.delete(event.pointerId);
        };
        /* Swallow only synthetic clicks/contextmenus on the handles themselves.
           Keeping these listeners off the handle elements avoids Blink touch
           adjustment snapping nearby cell-centre taps onto the handle. */
        const onHandleEventCapture = (event) => {
            const target = event.target;
            if (target && typeof target.closest === "function" && target.closest("[data-glide-touch-handle]")) {
                if (event.cancelable) event.preventDefault();
                event.stopPropagation();
            }
        };
        container.addEventListener("pointerdown", onDown, true);
        container.addEventListener("pointerup", onUp, true);
        container.addEventListener("pointercancel", onCancel, true);
        container.addEventListener("click", onHandleEventCapture, true);
        container.addEventListener("contextmenu", onHandleEventCapture, true);
        return () => {
            container.removeEventListener("pointerdown", onDown, true);
            container.removeEventListener("pointerup", onUp, true);
            container.removeEventListener("pointercancel", onCancel, true);
            container.removeEventListener("click", onHandleEventCapture, true);
            container.removeEventListener("contextmenu", onHandleEventCapture, true);
            touchPointersRef.current.clear();
        };
    }, [activateTouch]);

    /* While touch/pen handles are live, mouse or keyboard input hides them
       (event-driven; no listeners exist for mouse-only desktop grids). */
    React.useEffect(() => {
        if (!touchActive) return undefined;
        const canvas = latestRef.current.canvasRef && latestRef.current.canvasRef.current;
        const doc = canvas && canvas.ownerDocument ? canvas.ownerDocument : (typeof document !== "undefined" ? document : null);
        if (!doc) return undefined;
        const onPointerDown = (event) => {
            if (event.pointerType === "mouse") hideTouch();
        };
        const onKeyDown = () => hideTouch();
        doc.addEventListener("pointerdown", onPointerDown, true);
        doc.addEventListener("keydown", onKeyDown, true);
        return () => {
            doc.removeEventListener("pointerdown", onPointerDown, true);
            doc.removeEventListener("keydown", onKeyDown, true);
        };
    }, [touchActive, hideTouch]);

    const onHandlePointerDown = React.useCallback((handle, event) => {
        if (!isTouchPointerEvent(event)) return;
        if (typeof event.button === "number" && event.button !== 0) return;
        if (!touchActiveRef.current || scrollingRef.current) return;
        if (dragRef.current) {
            finishDrag("cancel");
            return;
        }
        const latest = latestRef.current;
        if (latest.hidden) return;
        const sel = latest.selection;
        if (sel == null) return;
        const opts = normalizeHandleOptions(latest);
        if (opts.columns <= opts.markerOffset || opts.rows <= 0) return;
        const resolved = normalizeHandleSelection(sel, latest);
        if (!resolved) return;
        const startRange = resolved.range;
        const canvas = latest.canvasRef && latest.canvasRef.current ? latest.canvasRef.current : null;
        const body = gridBodyRect(canvas);
        const rawRect = selectionRectFromBounds(startRange, latest.getBounds);
        const frozen = frozenPaneInfo(latest.getBounds, latest.visibleRegion, latest.markerOffset, clamp(startRange.y, 0, opts.maxRow));
        let clipped = false;
        if (rawRect && body) {
            if (handle === "left") {
                clipped = rawRect.x < body.x - 1
                    || (frozen != null && startRange.x > frozen.frozenEndCol && rawRect.x < frozen.boundary - 0.5);
            }
            else if (handle === "right") clipped = rawRect.x + rawRect.width > body.x + body.width + 1;
            else if (handle === "top") clipped = rawRect.y < body.y - 1;
            else clipped = rawRect.y + rawRect.height > body.y + body.height + 1;
        }
        const drag = {
            handle,
            mode: resolved.mode,
            pointerId: event.pointerId,
            startSelection: sel,
            startRange,
            startSpan: resolved.span ?? null,
            clipped,
            startFingerCol: null,
            startFingerRow: null,
            fingerCol: null,
            fingerRow: null,
            lastRange: startRange,
            lastSpan: resolved.span ?? null,
            changed: false,
            captureEl: event.currentTarget,
            detach: null,
        };
        const startCell = cellAtPoint(event.clientX, event.clientY, drag, latest);
        drag.startFingerCol = startCell.col;
        drag.startFingerRow = startCell.row;
        drag.fingerCol = startCell.col;
        drag.fingerRow = startCell.row;

        const win = (canvas && canvas.ownerDocument && canvas.ownerDocument.defaultView) || window;
        const onOtherPointer = (ev) => {
            if (ev.pointerId === drag.pointerId) return;
            if (ev.pointerType === "mouse") return;
            if (dragRef.current === drag) {
                finishDrag("cancel");
                /* Do not let this second finger start a new handle drag; leave
                   the gesture to native pinch-zoom. */
                ev.stopPropagation();
            }
        };
        const onKey = (ev) => {
            if (ev.key !== "Escape" && ev.key !== "Esc") return;
            if (dragRef.current !== drag) return;
            ev.preventDefault();
            ev.stopImmediatePropagation();
            finishDrag("cancel");
        };
        /* Owner-window fallback when touch capture is absent/lost: matching end once. */
        const onPointerEnd = (ev) => {
            if (ev.pointerId !== drag.pointerId || dragRef.current !== drag) return;
            touchPointersRef.current.delete(ev.pointerId);
            if (ev.type === "pointerup") {
                ev.preventDefault();
                ev.stopPropagation();
            }
            finishDrag(ev.type === "pointerup" ? "commit" : "cancel");
        };
        const windowListeners = [["pointerdown", onOtherPointer], ["pointerup", onPointerEnd], ["pointercancel", onPointerEnd], ["keydown", onKey]];
        for (const [type, listener] of windowListeners) win.addEventListener(type, listener, true);
        drag.detach = () => {
            for (const [type, listener] of windowListeners) win.removeEventListener(type, listener, true);
        };

        dragRef.current = drag;
        pendingRef.current = null;
        setPendingSelection(null);
        setDragHandle(handle);
        event.preventDefault();
        event.stopPropagation();
        try {
            event.currentTarget.setPointerCapture(event.pointerId);
        }
        catch {
            /* synthetic pointer without an active pointer id */
        }
    }, [cellAtPoint, finishDrag]);

    const onHandlePointerMove = React.useCallback((event) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        updateDrag(event.clientX, event.clientY);
    }, [updateDrag]);

    const onHandlePointerUp = React.useCallback((event) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        event.preventDefault();
        event.stopPropagation();
        finishDrag("commit");
    }, [finishDrag]);

    const onHandlePointerCancel = React.useCallback((event) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        finishDrag("cancel");
    }, [finishDrag]);

    const resizable = !hidden && normalizeHandleSelection(selection, { rangeSelect, columns, rows, markerOffset }) != null;
    React.useEffect(() => {
        if (!resizable && dragRef.current) finishDrag("cancel");
    }, [resizable, finishDrag]);

    React.useEffect(() => () => {
        const drag = dragRef.current;
        if (drag) {
            dragRef.current = null;
            if (typeof drag.detach === "function") drag.detach();
        }
    }, []);

    const handles = geometry && touchActive && !hidden ? geometry.handles : null;
    const rect = geometry ? geometry.localRect : null;
    const viewWin = (layerRef.current && layerRef.current.ownerDocument && layerRef.current.ownerDocument.defaultView)
        || (typeof window !== "undefined" ? window : null);
    const reducedMotion = !!(viewWin && typeof viewWin.matchMedia === "function"
        && viewWin.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const handleNodes = [];
    if (handles && rect) {
        for (const dir of TOUCH_HANDLE_DIRECTIONS) {
            const h = handles[dir];
            if (!h) continue;
            const parentLeft = h.x - h.width / 2;
            const parentTop = h.y - h.height / 2;
            const hitNodes = handleHitRects(dir, rect, geometry.controlRects).map((hit, index) => React.createElement("div", {
                key: `${dir}-hit-${index}`,
                "data-glide-touch-hit": dir,
                "aria-hidden": "true",
                style: {
                    position: "absolute",
                    left: `${hit.x - parentLeft}px`,
                    top: `${hit.y - parentTop}px`,
                    width: `${hit.width}px`,
                    height: `${hit.height}px`,
                    background: "transparent",
                    pointerEvents: scrolling ? "none" : "auto",
                    touchAction: "pinch-zoom",
                },
            }));
            handleNodes.push(React.createElement("div", {
                key: dir,
                "data-glide-touch-handle": dir,
                "data-glide-touch-handle-active": h.active ? "true" : undefined,
                "aria-hidden": "true",
                style: {
                    position: "absolute",
                    left: `${parentLeft}px`,
                    top: `${parentTop}px`,
                    width: `${h.width}px`,
                    height: `${h.height}px`,
                    boxSizing: "border-box",
                    borderRadius: h.active ? "50%" : "999px",
                    background: h.active ? "var(--gdg-accent-color, #2563eb)" : "var(--gdg-text-dark, #18181b)",
                    opacity: h.active ? 1 : 0.5,
                    boxShadow: h.active ? "inset 0 0 0 1.5px var(--gdg-accent-fg, #ffffff)" : "none",
                    pointerEvents: scrolling ? "none" : "auto",
                    touchAction: "pinch-zoom",
                    userSelect: "none",
                    WebkitUserSelect: "none",
                    WebkitTapHighlightColor: "transparent",
                    transition: reducedMotion ? "none" : HANDLE_TRANSITION,
                },
                onPointerDown: (event) => onHandlePointerDown(dir, event),
                onPointerMove: onHandlePointerMove,
                onPointerUp: onHandlePointerUp,
                onPointerCancel: onHandlePointerCancel,
                onLostPointerCapture: onHandlePointerCancel,
            }, hitNodes));
        }
    }
    return React.createElement("div", {
        ref: layerRef,
        "data-glide-touch-handles": "",
        "aria-hidden": "true",
        style: {
            position: "fixed",
            left: 0,
            top: 0,
            width: 0,
            height: 0,
            overflow: "visible",
            pointerEvents: "none",
            zIndex: LAYER_Z_INDEX,
            opacity: scrolling ? 0 : 1,
            transition: reducedMotion ? "none" : `opacity ${SCROLL_FADE_MS}ms ease`,
        },
    }, handleNodes);
}
