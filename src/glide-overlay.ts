"use client";
/**
 * `@gabriel/ui-kit/glide-overlay` — the pure leaf entry for Glide's overlay
 * coordinator. Hosts and the vendored Glide overlay editor import
 * `createGlideOverlayBridge` from here without pulling the kit root or any
 * Glide runtime; the coordinator only reaches the shared floating helpers.
 */
export { createGlideOverlayBridge } from './glide/overlayBridge';
export { nativeFocusScroll } from './floating/focusScroll';
export type { GlideOverlayBridge, GlideOverlayPlacement, GlideClientRect } from './glide/overlayBridge';
