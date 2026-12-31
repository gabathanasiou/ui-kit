import * as React from "react";
function useRefState() {
    const [refState, setRefState] = React.useState();
    return [refState ?? undefined, setRefState];
}
/* fork: visible viewport right edge in the same client space as
   getBoundingClientRect(). Layout `innerWidth` ignores Safari's visual
   viewport (software keyboard pan/zoom), so the clamp used to chase cells
   against the wrong width. Most engines return layout-relative client rects
   (subtract pan via offsetLeft); some WebKit builds report visual-relative
   rects, detected from <html> the same way as the kit's overlay geometry. */
function visibleViewportRight(ref) {
    const win = ref?.ownerDocument?.defaultView ?? (typeof window === "undefined" ? null : window);
    if (win === null || win === undefined)
        return 0;
    const vv = win.visualViewport;
    if (vv === null || vv === undefined)
        return win.innerWidth;
    if (vv.offsetLeft !== 0 || vv.offsetTop !== 0) {
        const html = ref.ownerDocument?.documentElement;
        if (html !== null && html !== undefined && typeof html.getBoundingClientRect === "function") {
            const r = html.getBoundingClientRect();
            const dx = r.left + (win.scrollX || 0);
            const dy = r.top + (win.scrollY || 0);
            if (Math.abs(dx + vv.offsetLeft) <= 1 && Math.abs(dy + vv.offsetTop) <= 1)
                return vv.width;
        }
    }
    return vv.offsetLeft + vv.width;
}
/* Keep the right edge 10px inside the visible viewport; never shift right
   past the target position. */
function clampXOffset(current, refRight, visibleRight) {
    const next = Math.min(current + visibleRight - refRight - 10, 0);
    if (next > -0.5)
        return 0;
    return Math.abs(next - current) < 0.01 ? current : next;
}
export function useStayOnScreen() {
    const [ref, setRef] = useRefState();
    const [xOffset, setXOffset] = React.useState(0);
    const [isIntersecting, setIsIntersecting] = React.useState(true);
    React.useLayoutEffect(() => {
        if (ref === undefined)
            return;
        if (!("IntersectionObserver" in window))
            return;
        const observer = new IntersectionObserver(ents => {
            if (ents.length === 0)
                return;
            setIsIntersecting(ents[0].isIntersecting);
        }, { threshold: 1 });
        observer.observe(ref);
        return () => observer.disconnect();
    }, [ref]);
    React.useEffect(() => {
        if (isIntersecting || ref === undefined)
            return;
        let rafHandle;
        const fn = () => {
            const { right: refRight } = ref.getBoundingClientRect();
            const visibleRight = visibleViewportRight(ref);
            setXOffset(cv => clampXOffset(cv, refRight, visibleRight));
            rafHandle = requestAnimationFrame(fn);
        };
        rafHandle = requestAnimationFrame(fn);
        return () => {
            if (rafHandle !== undefined) {
                cancelAnimationFrame(rafHandle);
            }
        };
    }, [ref, isIntersecting]);
    /* fork: the visible viewport moves under an open editor (Safari keyboard
       pan/resize, pinch zoom, focus reveal). Re-clamp on those transitions even
       when the layout IntersectionObserver already reports intersecting, and
       clear the offset back to 0 once the editor fits so no stale transform
       stays on a focused editor (WebKit mispositions the caret under one). */
    React.useEffect(() => {
        if (ref === undefined)
            return undefined;
        const doc = ref.ownerDocument;
        const win = doc?.defaultView;
        if (win === null || win === undefined)
            return undefined;
        const vv = win.visualViewport;
        let rafHandle;
        const update = () => {
            rafHandle = undefined;
            if (!ref.isConnected)
                return;
            const { right: refRight } = ref.getBoundingClientRect();
            const visibleRight = visibleViewportRight(ref);
            setXOffset(cv => clampXOffset(cv, refRight, visibleRight));
        };
        const schedule = () => {
            if (rafHandle !== undefined)
                return;
            rafHandle = requestAnimationFrame(update);
        };
        win.addEventListener("resize", schedule);
        doc.addEventListener("focusin", schedule, true);
        doc.addEventListener("focusout", schedule, true);
        vv?.addEventListener("scroll", schedule);
        vv?.addEventListener("resize", schedule);
        schedule();
        return () => {
            win.removeEventListener("resize", schedule);
            doc.removeEventListener("focusin", schedule, true);
            doc.removeEventListener("focusout", schedule, true);
            vv?.removeEventListener("scroll", schedule);
            vv?.removeEventListener("resize", schedule);
            if (rafHandle !== undefined)
                cancelAnimationFrame(rafHandle);
        };
    }, [ref]);
    const style = React.useMemo(() => {
        return xOffset === 0 ? {} : { transform: `translateX(${xOffset}px)` };
    }, [xOffset]);
    return {
        ref: setRef,
        style,
    };
}
