# Floating engine — layer-local positioning

Status: canonical for the isolated `src/floating/` engine. Read this before using or changing floating-surface positioning.

One zero-size `position:fixed;left:0;top:0` layer per document (`data-floating-layer`, `pointer-events:none`, high z-index). Surfaces portal absolute children into it. Placement runs entirely in the layer's measured local CSS space, so pinch zoom, visual-viewport panning, CSS `zoom` and layer transforms cancel through geometry — no UA sniffing, no `offsetLeft` guesses, no `scale > 1` pause.

- `measureFloatingSpace(layer)` appends synchronous hidden probes and removes them in the same task: fixed 0×0 origin, fixed inset-0 size, and a 100×100 layer probe (origin + scale). Local = `(client − origin) / scale`.
- `visibleViewportClientRect(...)` turns probes + `visualViewport` into the visible client rect: WebKit main (`fixedOrigin ≈ −offset`) and live-zoom Safari (`fixedInsetSize ≈ vv.size`) use `[0,0,vv.width,vv.height]`; layout-coordinate browsers use `[offsetLeft, offsetTop, vv.width, vv.height]`.
- `useFloatingSurface` feeds Floating UI a custom platform of local rects only (reference, floating `{x:0,y:0,w,h}`, boundary = local viewport, dims, RTL). Middleware: offset → flip (`crossAxis:false`, bestFit) → shift → size. Flip/size read the measured natural content height from the platform; the live panel only receives the final cap (no destructive natural-height pre-write), so list scroll is preserved and caps grow when room increases.
- Re-measure is rAF-coalesced from window resize, `visualViewport` resize/scroll, document scroll capture (panel/content scrollers ignored), anchor/panel/content ResizeObserver, and open toggle. Swapped/late ref anchor, panel and content elements are re-observed after each commit without rebuilding listeners; cross-document anchors are ignored. A trailing 120ms/350ms/650ms settle re-runs after the last trigger.

## API

- `FloatingEngineProvider mode="legacy" | "next"`, `useFloatingEngineMode()`; no provider defaults to `legacy`, with opt-in `localStorage['ui-kit:floating-engine'] = 'next'`.
- `getFloatingLayer(doc?)`, `useFloatingLayer(doc?)`.
- `useFloatingSurface({ open, anchor, panelRef, contentRef?, layer?, placement?, gap?, padding?, maxHeight?, minHeight?, refreshKey?, onPosition })` — `anchor` is an Element, a ref to one, or `() => LocalRect | null` in client coordinates. `onPosition` receives `{ left, top, maxH, side, ready }` in local CSS px. Change `refreshKey` (e.g. a counter) when a stable virtual anchor callback's bounds change without a DOM event; no proxy ref or listener teardown is needed.
- `createLocalPlatform(space, referenceLocal, options?)` — the same local Floating UI platform for `computePosition`/`useFloating` consumers (e.g. Tooltip/FloatingChrome); `options.floatingHeight` can feed a natural floating height while flip/size decide.
- `<FloatingSurface open anchor …>{children}</FloatingSurface>` — minimal absolute portal wrapper (`pointerEvents:auto`); callers style the panel.
- `<KeyboardViewportPage>` (root export, `src/floating/KeyboardViewportPage.tsx`) — full-screen page shell for keyboard editors. At rest it is the ordinary fixed full-viewport box (no sizing change). While the on-screen keyboard actually occludes the active editor (shared `keyboardOcclusion`; pure zoom returns 0, modal boundaries never activate), the outer `[data-keyboard-viewport-page]` becomes a real scrollport sized to the measured keyboard-visible viewport while its inner box keeps the natural layout height — so toolbar + grid + cell scroll together. It never scrolls or reveals anything itself (the Glide bridge owns the page scroll target and root-UA reconciliation).
- `useViewportFrame(layer?, padding?)` and `<ViewportFrame>` — reactive absolute box covering the visible viewport in local px, centring children; callers supply any backdrop/content.

SSR: import is safe; layer accessors return `null` when no document exists. The layer must stay free of `transform`/`filter`/`contain`. Probes are synchronous and removed immediately. Unit truth table: `src/__tests__/floatingSpace.test.ts`.

## Keyboard viewport (`useKeyboardViewport`)

`useKeyboardViewport({ doc?, layer?, enabled? })` returns `{ viewport, keyboardInset, editableActive, revealElement }`:

- `viewport` — visible visual viewport in client CSS pixels (`getBoundingClientRect` space), measured via `measureFloatingSpace`.
- `keyboardInset` — layout height hidden by the keyboard (`0` while pinch-zoomed, since a smaller visual viewport is zoom rather than occlusion). No UA sniffing or fixed offsets.
- `editableActive` — focus is on a text input, textarea or contenteditable.
- `revealElement(el, { margin? })` — scrolls the element's nearest real vertical scroller so it sits inside the measured visible band; never scrolls the document and no-ops when it already fits.

One shared source per floating layer backs every hook consumer (one `observeFloatingViewport` subscription), rAF-coalesced, re-reading on the observer's trailing settles and stopping/cancelling on the last unsubscribe. `useKeyboardReveal(ref, { margin? })` wraps it with standard focus wiring (`onFocus` + re-reveal when the viewport settles while the ref owns focus). Truth table: `src/__tests__/keyboardViewport.test.ts`.

## Glide adoption

- `createGlideOverlayBridge(layer)` (root + `glide-sheet` + pure leaf `@gabriel/ui-kit/glide-overlay`): `measure()` returns `{ viewport, toLocal(rect) }` in the layer's measured local space; `observe(onChange)` wires the shared `observeFloatingViewport` observer. Hosts pass it as `DataEditor.overlayBridge`; the vendored overlay editor uses it for placement, visible-viewport clamping and live cell-target re-anchoring (fork patch 20). The fixed full-screen playground engine pages (`#glide-native-cells`, `#breakdown`, `#glide-single-cell`) wrap in `KeyboardViewportPage`; `findPageScrollContainer` prefers the nearest real scrollable container (embedded scrolling panes still win) and otherwise the explicit `[data-keyboard-viewport-page]` before the document root.
- `createGlideOverlayBridge(layer, hostRef)` (root + `glide-sheet` + pure leaf `@gabriel/ui-kit/glide-overlay`) is the active-editor coordinator for Glide: `observe(onChange)` follows the cell during a visualViewport burst, settles quietly, then `coordinate(readTarget)` scrolls ONLY the page/document scroller (never the grid's `.dvn-scroller`; respects a locked modal boundary) by the minimal upward shortfall, remeasures the live cell synchronously and applies the residual above-keyboard clamp with ONE gap (12px). No reverse/top correction during the keyboard session; same-geometry trailing events are ignored. `glideKeyboardBand`/`glideKeyboardRevealDelta` are the pure helpers.
- Raw `DataEditor` callers (no host `overlayBridge` prop) get a default bridge automatically: `data-editor.js` imports `createGlideOverlayBridge` from `@gabriel/ui-kit/glide-overlay`, requires a connected portal in the grid's document, creates `createGlideOverlayBridge(portal, scrollRef)` once per editor (stable identity) and uses the scroller ref as owner host (bridge starts at its parent, never scrolls `.dvn-scroller`; a body portal inside a modal boundary never scrolls the page behind it). An explicit `overlayBridge` (including `null`) wins; invalid portals keep the legacy placement.
