import * as React from "react";
import { isTouchPointerEvent } from "../internal/data-grid/touch-gesture.js";

/* fork: clear a grid's selection on a genuine outside tap/click (RM-550).
   One document-capture listener per mounted DataEditor while it has a
   selection; owned overlays, menus, editors and touch handles keep it, and
   scroll / pinch / cancelled gestures are ignored. Pop-out windows resolve
   their listeners from the canvas's own document. */
const OWNED_OVERLAY_SELECTOR = [
    '[role="menu"]',
    '[role="listbox"]',
    '[data-radix-menu-content]',
    '[data-radix-popper-content-wrapper]',
    '[data-context-menu]',
    '[data-search-panel]',
    '.click-outside-ignore',
    '[data-glide-overlay]',
    '[data-glide-overlay-layer]',
    '[data-glide-touch-handles]',
    '[data-glide-touch-handle]',
    '.gdg-search-bar',
    '[data-testid="group-rename-input"]',
].join(", ");
const DIALOG_SELECTOR = '[role="dialog"], [data-modal-stack]';
const MOUSE_SLOP = 6;
const TOUCH_SLOP = 10;

function targetElement(target) {
    if (target !== null && target !== undefined && typeof target.closest === "function")
        return target;
    const parent = target?.parentElement;
    return parent !== null && parent !== undefined && typeof parent.closest === "function" ? parent : null;
}

/* Stable Glide ancestor: the row-details wrap when present, else the scroll
   region that owns both `.dvn-underlay` (canvases) and `.dvn-scroller`. */
function ownRootOf(canvas) {
    if (canvas === null || canvas === undefined || typeof canvas.closest !== "function")
        return canvas ?? null;
    const wrap = canvas.closest("[data-glide-row-detail-wrap]");
    if (wrap !== null)
        return wrap;
    const underlay = canvas.closest(".dvn-underlay");
    if (underlay !== null && underlay.parentElement !== null)
        return underlay.parentElement;
    return canvas;
}

/* Portals and popups are owned only when they belong to this grid. A dialog
   containing the canvas is the grid's own surface (a click on its background
   still clears); a different dialog over the grid is an owned overlay. */
function isOwnedOverlay(target, canvas) {
    if (typeof target.closest !== "function")
        return false;
    if (target.closest(OWNED_OVERLAY_SELECTOR) !== null)
        return true;
    const dialog = target.closest(DIALOG_SELECTOR);
    if (dialog !== null) {
        const ownDialog = canvas !== null && canvas !== undefined && typeof canvas.closest === "function"
            ? canvas.closest(DIALOG_SELECTOR)
            : null;
        return dialog !== ownDialog;
    }
    return false;
}

function isEnabledFor(enabled, target) {
    if (enabled === false)
        return false;
    if (typeof enabled === "function") {
        try {
            return Boolean(enabled(target));
        }
        catch {
            return false;
        }
    }
    return true;
}

function isOutsideOwnGrid(canvas, target) {
    const root = ownRootOf(canvas);
    if (root !== null && (root === target || root.contains(target)))
        return false;
    if (isOwnedOverlay(target, canvas))
        return false;
    return true;
}

/**
 * Clear a grid selection on a genuine outside tap/click.
 *
 * `enabled` accepts `false` (retain forever / no active selection), `true` or
 * undefined (every genuine outside tap/click), or a predicate receiving the
 * pressed target and returning whether that target should clear. `editorOpen`
 * defers an outside click until an open editor has closed, so an invalid
 * draft keeps both the editor and the selection.
 */
export function useOutsideSelection({ canvasRef, enabled = true, onClear, editorOpen = false }) {
    const enabledRef = React.useRef(enabled);
    enabledRef.current = enabled;
    const onClearRef = React.useRef(onClear);
    onClearRef.current = onClear;
    const editorOpenRef = React.useRef(editorOpen);
    editorOpenRef.current = editorOpen;
    const deferredRef = React.useRef(null);
    const active = enabled !== false;

    /* An outside gesture that began while an editor was open clears once that
       editor actually closes. Invalid drafts keep it open, so the pending
       clear is dropped rather than applied over uncommitted input. */
    React.useEffect(() => {
        if (editorOpen || deferredRef.current === null)
            return;
        const target = deferredRef.current;
        deferredRef.current = null;
        const canvas = canvasRef.current;
        if (canvas === null || canvas === undefined)
            return;
        if (!isOutsideOwnGrid(canvas, target))
            return;
        if (!isEnabledFor(enabledRef.current, target))
            return;
        onClearRef.current?.();
    }, [editorOpen, canvasRef]);

    React.useEffect(() => {
        if (!active)
            return undefined;
        const canvas = canvasRef.current;
        const doc = canvas?.ownerDocument
            ?? (typeof document !== "undefined" ? document : null);
        if (doc === null)
            return undefined;
        const win = doc.defaultView;
        let gesture = null;

        const cancel = () => { gesture = null; };

        const onPointerDown = (event) => {
            deferredRef.current = null;
            gesture = null;
            /* A second pointer is a pinch/gesture, never a tap. */
            if (event.isPrimary === false)
                return;
            if ((event.pointerType === "mouse" || !event.pointerType)
                && typeof event.button === "number" && event.button !== 0)
                return;
            const target = targetElement(event.target);
            if (target === null)
                return;
            if (!isOutsideOwnGrid(canvasRef.current, target))
                return;
            if (!isEnabledFor(enabledRef.current, target))
                return;
            gesture = {
                pointerId: event.pointerId,
                slop: isTouchPointerEvent(event) ? TOUCH_SLOP : MOUSE_SLOP,
                x: event.clientX ?? 0,
                y: event.clientY ?? 0,
                target,
            };
        };

        const onPointerMove = (event) => {
            if (gesture === null || event.pointerId !== gesture.pointerId)
                return;
            const { slop } = gesture;
            const dx = (event.clientX ?? 0) - gesture.x;
            const dy = (event.clientY ?? 0) - gesture.y;
            if ((dx * dx + dy * dy) > slop * slop)
                gesture = null;
        };

        const onPointerUp = (event) => {
            const current = gesture;
            if (current === null || event.pointerId !== current.pointerId)
                return;
            gesture = null;
            if (event.isPrimary === false)
                return;
            const target = targetElement(event.target);
            if (target === null || target !== current.target)
                return;
            if (!isOutsideOwnGrid(canvasRef.current, target))
                return;
            if (!isEnabledFor(enabledRef.current, target))
                return;
            if (editorOpenRef.current) {
                deferredRef.current = target;
                return;
            }
            onClearRef.current?.();
        };

        const onPointerCancel = (event) => {
            if (gesture !== null && event.pointerId === gesture.pointerId)
                gesture = null;
        };

        const onTouchStart = (event) => {
            if (event.touches !== undefined && event.touches.length > 1)
                gesture = null;
        };

        const onBlur = () => {
            gesture = null;
        };

        doc.addEventListener("pointerdown", onPointerDown, true);
        doc.addEventListener("pointermove", onPointerMove, true);
        doc.addEventListener("pointerup", onPointerUp, true);
        doc.addEventListener("pointercancel", onPointerCancel, true);
        doc.addEventListener("scroll", cancel, true);
        doc.addEventListener("wheel", cancel, { capture: true, passive: true });
        doc.addEventListener("touchstart", onTouchStart, { capture: true, passive: true });
        doc.addEventListener("gesturestart", cancel, { capture: true, passive: true });
        win?.addEventListener("scroll", cancel, true);
        win?.addEventListener("blur", onBlur);
        return () => {
            deferredRef.current = null;
            gesture = null;
            doc.removeEventListener("pointerdown", onPointerDown, true);
            doc.removeEventListener("pointermove", onPointerMove, true);
            doc.removeEventListener("pointerup", onPointerUp, true);
            doc.removeEventListener("pointercancel", onPointerCancel, true);
            doc.removeEventListener("scroll", cancel, true);
            doc.removeEventListener("wheel", cancel, true);
            doc.removeEventListener("touchstart", onTouchStart, true);
            doc.removeEventListener("gesturestart", cancel, true);
            win?.removeEventListener("scroll", cancel, true);
            win?.removeEventListener("blur", onBlur);
        };
    }, [active, canvasRef]);
}
