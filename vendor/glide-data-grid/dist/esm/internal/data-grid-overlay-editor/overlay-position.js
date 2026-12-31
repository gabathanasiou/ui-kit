/* fork: portal-local overlay geometry.
   Glide's editor is `position: absolute` inside a fixed portal layer (the
   kit's `data-glide-overlay-layer` and Lemon's `#portal` are both
   `position: fixed`, so the portal's padding box is the editor's containing
   block). `target` bounds come from getBoundingClientRect() in viewport
   coordinates; the editor's `left`/`top` are local to that containing block.
   Subtract the portal's actual border-box origin plus its client border
   (padding-box origin) so the editor lands on the cell even when the fixed
   containing block is offset (a positioned portal, or a visual viewport
   shift such as Safari pinch-zoom). A static portal is not a containing
   block — keep the legacy viewport-origin placement. */
export function localOverlayPosition(target, portalOrigin) {
    return {
        x: target.x - portalOrigin.x,
        y: target.y - portalOrigin.y,
    };
}
export function portalOriginFromRect(portalRect, clientLeft = 0, clientTop = 0) {
    return {
        x: portalRect.left + clientLeft,
        y: portalRect.top + clientTop,
    };
}
export function portalOverlayOrigin(portal) {
    if (portal === null || portal === undefined)
        return null;
    const win = portal.ownerDocument?.defaultView ?? (typeof window === "undefined" ? null : window);
    const style = win?.getComputedStyle?.(portal);
    if (style !== null && style !== undefined && style.position === "static" && style.transform === "none")
        return null;
    return portalOriginFromRect(portal.getBoundingClientRect(), portal.clientLeft, portal.clientTop);
}
