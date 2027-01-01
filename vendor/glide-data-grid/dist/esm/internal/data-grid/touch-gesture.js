/* fork: touch gesture lifecycle (RM-550).
   Touch and pen (Apple Pencil) share this one gesture lifecycle: isTouchPointerEvent
   is the single touch/pen predicate consumed by the grid and the touch-selection
   handle owner, while mouse stays on its own path.
   One touch/pen gesture owns the interval between pointerdown and pointerup:
   - native scrolling and pinch stay with the browser: touch moves are never
     prevented and a gesture past TOUCH_MOVE_THRESHOLD, a second touch, cancel
     or blur aborts with no callbacks and no transient selection/hover;
   - a qualified single-contact release delivers down + up synchronously at
     release (never at contact-down), so activation still runs inside the
     gesture for the iOS keyboard;
   - a stationary hold on a selected cell/range calls onHold once while the
     pointer is still down. A consumed hold releases nothing and suppresses the
     browser's duplicate contextmenu and the trailing click; an unselected
     hold releases as an ordinary tap so the editor's unselected semantics
     stay unchanged;
   - targets inside [data-glide-touch-handle] belong to the separate handle
     owner and never start a grid touch gesture;
   - only an eligible primary touch/pen is held as the active gesture.
     Ineligible outside pointers are never tracked (a stopped pointerup
     elsewhere cannot wedge future taps), a concurrent pointer of another
     type (pen + finger) aborts as multi-touch, and native
     touchend/touchcancel/blur plus a passive capture touchstart abort recover
     the gesture; click/contextmenu suppression is bounded to the owning
     grid's target.
   Pen pan fallback lives in createStylusPanScroll at the bottom of this file. */
export const TOUCH_HOLD_MS = 500;
export const TOUCH_MOVE_THRESHOLD = 10;
export const TOUCH_CLICK_SUPPRESS_MS = 600;
export const TOUCH_CONTEXT_SUPPRESS_MS = 800;
export const TOUCH_HANDLE_ATTR = "data-glide-touch-handle";
export const TOUCH_HANDLE_SELECTOR = `[${TOUCH_HANDLE_ATTR}]`;

/* fork: realm-safe touch/pen predicate shared by the grid's pointer handlers
   and the touch-selection handle owner. Touch and pen (Apple Pencil) are one
   class of touch-like pointer; mouse is never included. Popout windows own
   their event constructors, so never use instanceof here. */
export function isTouchPointerEvent(ev) {
    const pointerType = ev && typeof ev.pointerType === "string" ? ev.pointerType : null;
    if (pointerType === "touch" || pointerType === "pen")
        return true;
    if (pointerType !== null)
        return false;
    const hasChangedTouches = !!ev && ev.changedTouches !== undefined && ev.changedTouches !== null;
    return hasChangedTouches ||
        (!!ev && typeof ev.touches !== "undefined" && typeof ev.button !== "number");
}

export function isTouchHandleTarget(target) {
    if (target === null || target === undefined)
        return false;
    return typeof target.closest === "function" &&
        target.closest(TOUCH_HANDLE_SELECTOR) !== null;
}

function rangeHasItem(range, col, row) {
    return range !== undefined && range !== null &&
        col >= range.x && col < range.x + range.width &&
        row >= range.y && row < range.y + range.height;
}

/* fork: a touch hold only becomes a context menu for an already-selected
   cell/range (or a selected header column). Unselected targets fall through
   the normal tap path in the editor. Coordinates are the grid's mangled ones
   (the same coordinates the selection prop uses). */
export function isTouchSelectedLocation(selection, args) {
    if (selection === undefined || selection === null || args === undefined || args === null)
        return false;
    const [col, row] = args.location;
    if (args.kind === "cell") {
        const current = selection.current;
        if (current === undefined || current === null)
            return false;
        if (current.cell[0] === col && current.cell[1] === row)
            return true;
        if (rangeHasItem(current.range, col, row))
            return true;
        const stack = current.rangeStack;
        if (Array.isArray(stack)) {
            for (const range of stack) {
                if (rangeHasItem(range, col, row))
                    return true;
            }
        }
        return false;
    }
    if (args.kind === "header") {
        return selection.columns !== undefined && selection.columns !== null &&
            typeof selection.columns.hasIndex === "function" &&
            selection.columns.hasIndex(col);
    }
    return false;
}

function pointerIdOf(ev) {
    if (ev === null || ev === undefined || ev.pointerId === undefined || ev.pointerId === null)
        return 0;
    return ev.pointerId;
}

export function createTouchGesture(options = {}) {
    const holdMs = options.holdMs ?? TOUCH_HOLD_MS;
    const moveThreshold = options.moveThreshold ?? TOUCH_MOVE_THRESHOLD;
    const clickSuppressMs = options.clickSuppressMs ?? TOUCH_CLICK_SUPPRESS_MS;
    const contextSuppressMs = options.contextSuppressMs ?? TOUCH_CONTEXT_SUPPRESS_MS;
    const now = options.now ?? (() => Date.now());
    const setTimer = options.setTimer ?? ((fn, ms) => setTimeout(fn, ms));
    const clearTimer = options.clearTimer ?? (id => clearTimeout(id));
    const onHold = options.onHold;
    const onTap = options.onTap;
    const onAbort = options.onAbort;
    const isOwnedTarget = options.isOwnedTarget;
    const moveLimitSquared = moveThreshold * moveThreshold;
    /* Fractional viewport/device-pixel coordinates can turn an exact
       threshold-length tap jiggle into 10.000000000000114px after subtraction.
       Absorb only floating-point noise; real scroll movement still aborts. */
    const beyondMoveThreshold = (dx, dy) => dx * dx + dy * dy > moveLimitSquared + 1e-6;

    let active = null;
    let clickSuppression = null;
    let contextSuppression = null;

    const ownsEvent = ev => {
        if (isOwnedTarget === undefined)
            return true;
        const target = ev === null || ev === undefined ? undefined : ev.target;
        return target !== undefined && isOwnedTarget(target) === true;
    };

    const matchesActive = ev => active !== null &&
        (ev === null || ev === undefined || ev.pointerId === undefined || ev.pointerId === null ||
            pointerIdOf(ev) === active.id);

    const clearHoldTimer = gesture => {
        if (gesture !== null && gesture !== undefined && gesture.timer !== null) {
            clearTimer(gesture.timer);
            gesture.timer = null;
        }
    };

    const suppressAt = (x, y) => {
        const t = now();
        clickSuppression = { x, y, until: t + clickSuppressMs };
        contextSuppression = { x, y, until: t + contextSuppressMs };
    };

    const abortActive = (reason, ev) => {
        if (active === null)
            return null;
        const gesture = active;
        clearHoldTimer(gesture);
        active = null;
        const x = ev !== null && ev !== undefined && typeof ev.clientX === "number" ? ev.clientX : gesture.startX;
        const y = ev !== null && ev !== undefined && typeof ev.clientY === "number" ? ev.clientY : gesture.startY;
        /* A cancelled/dragged touch may still produce a synthetic click; keep it
           from landing as an activation. */
        clickSuppression = { x, y, until: now() + clickSuppressMs };
        if (gesture.holdFired) {
            contextSuppression = { x: gesture.startX, y: gesture.startY, until: now() + contextSuppressMs };
        }
        const detail = {
            pointerId: gesture.id,
            startX: gesture.startX,
            startY: gesture.startY,
            x,
            y,
            downEvent: gesture.downEvent,
            event: ev,
            elapsed: now() - gesture.startTime,
            reason,
        };
        onAbort?.(detail);
        return detail;
    };

    const fireHold = gesture => {
        if (gesture.holdFired)
            return gesture.consumed;
        gesture.holdFired = true;
        const consumed = !!(onHold && onHold({
            pointerId: gesture.id,
            x: gesture.startX,
            y: gesture.startY,
            downEvent: gesture.downEvent,
            elapsed: now() - gesture.startTime,
        }));
        if (consumed) {
            gesture.consumed = true;
            suppressAt(gesture.startX, gesture.startY);
        }
        return consumed;
    };

    const scheduleHold = gesture => {
        if (gesture !== active || gesture.timer !== null || gesture.consumed)
            return;
        const remaining = Math.max(0, holdMs - (now() - gesture.startTime));
        gesture.timer = setTimer(() => {
            if (gesture !== active)
                return;
            gesture.timer = null;
            const elapsed = now() - gesture.startTime;
            if (elapsed < holdMs) {
                scheduleHold(gesture);
                return;
            }
            fireHold(gesture);
        }, remaining);
    };

    const gesture = {
        /* fork: only an ELIGIBLE PRIMARY touch is tracked. Ineligible touches
           (outside controls, menus, handle-owner targets) are deliberately
           ignored here: a component that stops their pointerup propagation
           must never leave an id behind that wedges future taps. Pinch/second
           fingers are handled by pointerDown(isPrimary:false) + a passive
           capture touchstart abort. */
        pointerDown(ev, eligible = true) {
            const isPrimary = !(ev !== null && ev !== undefined && ev.isPrimary === false);
            if (!isPrimary) {
                if (active !== null)
                    abortActive("multi-touch", ev);
                return false;
            }
            /* A fresh primary touch/pen invalidates prior suppression. */
            clickSuppression = null;
            contextSuppression = null;
            if (!eligible)
                return false;
            const pointerType = ev !== null && ev !== undefined && typeof ev.pointerType === "string"
                ? ev.pointerType
                : null;
            if (active !== null) {
                /* A concurrent primary pointer of another type (pen + finger)
                   is a multi-pointer gesture: abort and do not start a second
                   tap from the newcomer. */
                if (active.pointerType !== null && pointerType !== null &&
                    active.pointerType !== pointerType) {
                    abortActive("multi-touch", ev);
                    return false;
                }
                /* If a terminal event was swallowed (or a browser dropped it),
                   the new primary pointer supersedes the stale gesture instead
                   of being blocked by it forever. */
                abortActive("superseded", ev);
                clickSuppression = null;
                contextSuppression = null;
            }
            const id = pointerIdOf(ev);
            const x = typeof ev.clientX === "number" ? ev.clientX : 0;
            const y = typeof ev.clientY === "number" ? ev.clientY : 0;
            active = {
                id,
                pointerType,
                startX: x,
                startY: y,
                downEvent: ev,
                startTime: now(),
                timer: null,
                holdFired: false,
                consumed: false,
            };
            scheduleHold(active);
            return true;
        },
        pointerMove(ev) {
            if (active === null || !matchesActive(ev) || active.consumed)
                return;
            const x = typeof ev.clientX === "number" ? ev.clientX : active.startX;
            const y = typeof ev.clientY === "number" ? ev.clientY : active.startY;
            const dx = x - active.startX;
            const dy = y - active.startY;
            if (beyondMoveThreshold(dx, dy)) {
                abortActive("move", ev);
            }
        },
        pointerUp(ev) {
            if (active === null || !matchesActive(ev))
                return { type: "ignored" };
            const gesture = active;
            clearHoldTimer(gesture);
            const x = typeof ev.clientX === "number" ? ev.clientX : gesture.startX;
            const y = typeof ev.clientY === "number" ? ev.clientY : gesture.startY;
            const dx = x - gesture.startX;
            const dy = y - gesture.startY;
            if (beyondMoveThreshold(dx, dy)) {
                active = null;
                clickSuppression = { x, y, until: now() + clickSuppressMs };
                if (gesture.holdFired) {
                    contextSuppression = { x: gesture.startX, y: gesture.startY, until: now() + contextSuppressMs };
                }
                onAbort?.({
                    pointerId: gesture.id,
                    startX: gesture.startX,
                    startY: gesture.startY,
                    x,
                    y,
                    downEvent: gesture.downEvent,
                    event: ev,
                    elapsed: now() - gesture.startTime,
                    reason: "move",
                });
                return { type: "aborted", reason: "move" };
            }
            if (isTouchHandleTarget(ev.target)) {
                active = null;
                return { type: "ignored" };
            }
            const elapsed = now() - gesture.startTime;
            if (!gesture.holdFired && elapsed >= holdMs) {
                fireHold(gesture);
            }
            if (gesture.consumed) {
                active = null;
                /* Update the suppression window from the release instant too:
                   some browsers dispatch contextmenu right after pointerup. */
                suppressAt(gesture.startX, gesture.startY);
                return { type: "consumed" };
            }
            active = null;
            if (gesture.holdFired) {
                contextSuppression = {
                    x: gesture.startX,
                    y: gesture.startY,
                    until: now() + contextSuppressMs,
                };
            }
            onTap?.({
                pointerId: gesture.id,
                startX: gesture.startX,
                startY: gesture.startY,
                x,
                y,
                downEvent: gesture.downEvent,
                upEvent: ev,
                elapsed,
                holdFired: gesture.holdFired,
            });
            return { type: "tap" };
        },
        pointerCancel(ev) {
            if (active !== null && matchesActive(ev)) {
                abortActive("cancel", ev);
                return true;
            }
            return false;
        },
        /* Abort an in-flight gesture from an auxiliary native event (a second
           finger's touchstart/pinch, touchend with no remaining finger, or
           blur). No callbacks for the tap/release path; only the abort
           notification runs. Suppression is preserved: touchend fires before
           the browser's synthetic click on a consumed hold. */
        abort(reason = "cancel", ev, _clearTracked = false) {
            if (active !== null) {
                abortActive(reason, ev);
                return true;
            }
            return false;
        },
        isActive() {
            return active !== null;
        },
        hasActivePointer(ev) {
            return active !== null && matchesActive(ev);
        },
        isTrackedPointer(ev) {
            return active !== null && matchesActive(ev);
        },
        hasTouchPointers() {
            return active !== null;
        },
        consumeClick(ev) {
            if (clickSuppression === null)
                return false;
            if (now() > clickSuppression.until) {
                clickSuppression = null;
                return false;
            }
            /* Click suppression belongs to THIS grid only. Another grid/menu
               at the same viewport point must never have its click swallowed. */
            if (!ownsEvent(ev))
                return false;
            const x = ev !== null && ev !== undefined && typeof ev.clientX === "number" ? ev.clientX : clickSuppression.x;
            const y = ev !== null && ev !== undefined && typeof ev.clientY === "number" ? ev.clientY : clickSuppression.y;
            const dx = x - clickSuppression.x;
            const dy = y - clickSuppression.y;
            if (dx * dx + dy * dy > 48 * 48 && !(x === 0 && y === 0))
                return false;
            clickSuppression = null;
            return true;
        },
        shouldSuppressContextMenu(ev) {
            const pointerType = ev !== null && ev !== undefined && typeof ev.pointerType === "string"
                ? ev.pointerType
                : "";
            if (pointerType === "mouse")
                return false;
            if (isOwnedTarget !== undefined && !ownsEvent(ev))
                return false;
            if (active !== null)
                return true;
            if (contextSuppression === null)
                return false;
            if (now() > contextSuppression.until) {
                contextSuppression = null;
                return false;
            }
            const x = ev !== null && ev !== undefined && typeof ev.clientX === "number" ? ev.clientX : contextSuppression.x;
            const y = ev !== null && ev !== undefined && typeof ev.clientY === "number" ? ev.clientY : contextSuppression.y;
            const dx = x - contextSuppression.x;
            const dy = y - contextSuppression.y;
            return dx * dx + dy * dy <= 64 * 64 || (x === 0 && y === 0);
        },
        cancel() {
            if (active !== null) {
                clearHoldTimer(active);
                active = null;
            }
            clickSuppression = null;
            contextSuppression = null;
        },
    };
    return gesture;
}

/* fork: shared weak membership of scrollers with an active pen pan fallback
   (RM-550). Scroll consumers (the touch-selection handle layer) read this via
   isStylusPanActive(scroller) to defer scroll-settle work while the fallback
   gesture is still driving the scroller, and settle normally after release. */
const activeStylusPanScrollers = new WeakSet();
function setStylusPanActive(scroller, active) {
    if (scroller === null || scroller === undefined || typeof scroller !== "object")
        return;
    if (active)
        activeStylusPanScrollers.add(scroller);
    else
        activeStylusPanScrollers.delete(scroller);
}
export function isStylusPanActive(scroller) {
    return scroller !== null && scroller !== undefined && typeof scroller === "object" &&
        activeStylusPanScrollers.has(scroller);
}

/* fork: pen/stylus pan fallback (RM-550). Touch pans the grid scroller
   natively, but a browser that does not pan a `pen` pointer still sends its
   movement as pointer events. Track a pen drag on the grid's scroller and pan
   it manually ONLY while the scroller's real scroll position has not moved on
   its own (native pan). No user-agent/browser checks: an observed scroll
   change disables the fallback for that gesture, so a browser that pans
   natively is never double-scrolled; when the browser does not pan, manual
   panning takes over after the touch movement threshold. Movement below the
   threshold stays a tap and never scrolls, and the slop up to the threshold
   is anchored out of the pan delta (the first qualifying move does not jump). */
export function createStylusPanScroll(options = {}) {
    const moveThreshold = options.moveThreshold ?? TOUCH_MOVE_THRESHOLD;
    const moveLimitSquared = moveThreshold * moveThreshold;
    const beyondMoveThreshold = (dx, dy) => dx * dx + dy * dy > moveLimitSquared + 1e-6;
    let active = null;

    const readNumber = (value, fallback = 0) =>
        typeof value === "number" && Number.isFinite(value) ? value : fallback;
    const matches = ev => active !== null &&
        (ev === null || ev === undefined || ev.pointerId === undefined || ev.pointerId === null ||
            pointerIdOf(ev) === active.id);
    const axisMax = (size, client) => {
        const total = readNumber(size, NaN);
        const visible = readNumber(client, NaN);
        return Number.isFinite(total) && Number.isFinite(visible)
            ? Math.max(0, total - visible)
            : Infinity;
    };
    const clampAxis = (value, max) => {
        const positive = Math.max(0, value);
        return Number.isFinite(max) ? Math.min(positive, max) : positive;
    };
    const observeNative = pan => {
        const left = readNumber(pan.scroller.scrollLeft, 0);
        const top = readNumber(pan.scroller.scrollTop, 0);
        if (Math.abs(left - pan.lastLeft) > 0.01 || Math.abs(top - pan.lastTop) > 0.01) {
            pan.native = true;
            pan.armed = false;
            pan.lastLeft = left;
            pan.lastTop = top;
            setStylusPanActive(pan.scroller, false);
            return true;
        }
        return false;
    };
    const apply = (pan, x, y) => {
        const scroller = pan.scroller;
        const left = clampAxis(pan.baseLeft - (x - pan.originX), pan.maxLeft);
        const top = clampAxis(pan.baseTop - (y - pan.originY), pan.maxTop);
        const beforeLeft = readNumber(scroller.scrollLeft, pan.lastLeft);
        const beforeTop = readNumber(scroller.scrollTop, pan.lastTop);
        if (beforeLeft !== left)
            scroller.scrollLeft = left;
        if (beforeTop !== top)
            scroller.scrollTop = top;
        const actualLeft = readNumber(scroller.scrollLeft, left);
        const actualTop = readNumber(scroller.scrollTop, top);
        pan.lastLeft = actualLeft;
        pan.lastTop = actualTop;
        const changed = beforeLeft !== actualLeft || beforeTop !== actualTop;
        if (changed)
            pan.applied = true;
        return changed;
    };
    /* Anchor the pan at the touch movement threshold along the drag vector:
       the slop that qualifies a drag never scrolls content (matching native
       touch scroll's dead zone), so only movement past the threshold pans. */
    const arm = (pan, x, y) => {
        const dx = x - pan.startX;
        const dy = y - pan.startY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const ratio = distance > 0 ? Math.min(1, moveThreshold / distance) : 0;
        pan.originX = pan.startX + dx * ratio;
        pan.originY = pan.startY + dy * ratio;
        pan.armed = true;
        setStylusPanActive(pan.scroller, true);
    };
    const release = pan => {
        if (pan !== null)
            setStylusPanActive(pan.scroller, false);
    };
    const coordinates = (ev, pan) => ({
        x: ev !== null && ev !== undefined && typeof ev.clientX === "number" ? ev.clientX : pan.lastX,
        y: ev !== null && ev !== undefined && typeof ev.clientY === "number" ? ev.clientY : pan.lastY,
    });

    return {
        start(ev, scroller) {
            release(active);
            active = null;
            if (ev === null || ev === undefined || ev.pointerType !== "pen")
                return false;
            if (ev.isPrimary === false)
                return false;
            if (scroller === null || scroller === undefined || typeof scroller !== "object")
                return false;
            if (typeof scroller.scrollLeft !== "number" && typeof scroller.scrollTop !== "number")
                return false;
            const maxLeft = axisMax(scroller.scrollWidth, scroller.clientWidth);
            const maxTop = axisMax(scroller.scrollHeight, scroller.clientHeight);
            /* Both axes measured and not overflowing -> nothing to pan. */
            if (Number.isFinite(maxLeft) && maxLeft <= 0 &&
                Number.isFinite(maxTop) && maxTop <= 0)
                return false;
            const left = readNumber(scroller.scrollLeft, 0);
            const top = readNumber(scroller.scrollTop, 0);
            const x = typeof ev.clientX === "number" ? ev.clientX : 0;
            const y = typeof ev.clientY === "number" ? ev.clientY : 0;
            active = {
                id: pointerIdOf(ev),
                scroller,
                startX: x,
                startY: y,
                originX: x,
                originY: y,
                lastX: x,
                lastY: y,
                baseLeft: left,
                baseTop: top,
                lastLeft: left,
                lastTop: top,
                maxLeft,
                maxTop,
                armed: false,
                native: false,
                applied: false,
            };
            return true;
        },
        move(ev) {
            if (active === null || !matches(ev))
                return false;
            const pan = active;
            if (pan.native)
                return false;
            if (observeNative(pan))
                return false;
            const { x, y } = coordinates(ev, pan);
            pan.lastX = x;
            pan.lastY = y;
            if (!pan.armed) {
                if (!beyondMoveThreshold(x - pan.startX, y - pan.startY))
                    return false;
                /* Armed on the first move past the threshold; wait for the next
                   move/end to see whether the browser pans it natively. */
                arm(pan, x, y);
                return false;
            }
            return apply(pan, x, y);
        },
        end(ev) {
            if (active === null || !matches(ev))
                return false;
            const pan = active;
            if (!pan.native && !observeNative(pan)) {
                const { x, y } = coordinates(ev, pan);
                if (beyondMoveThreshold(x - pan.startX, y - pan.startY)) {
                    if (!pan.armed)
                        arm(pan, x, y);
                    apply(pan, x, y);
                }
            }
            const applied = pan.applied;
            release(pan);
            active = null;
            return applied;
        },
        cancel(ev) {
            if (active === null || !matches(ev))
                return false;
            release(active);
            active = null;
            return true;
        },
        reset() {
            release(active);
            active = null;
        },
        isTracking() {
            return active !== null;
        },
    };
}
