import { type RefObject } from 'react';
import { type LocalRect } from './space';
export interface KeyboardViewportState {
    /** Visible visual viewport in client CSS pixels (`getBoundingClientRect` space). */
    viewport: LocalRect;
    /**
     * Height of the layout viewport hidden behind the on-screen keyboard. 0 when
     * there is no keyboard and while pinch-zoom is active (the reduced visual
     * viewport is zoom, not occlusion).
     */
    keyboardInset: number;
    /** True while focus is on a field that raises the on-screen keyboard. */
    editableActive: boolean;
}
export interface RevealOptions {
    /** Gap kept between the field and the visible viewport edge. Default 8px. */
    margin?: number;
}
export interface UseKeyboardViewportOptions {
    /** Document to measure. Defaults to the current (popout-aware) document. */
    doc?: Document | null;
    /** Optional layer anchor; the keyboard viewport is measured in the owner
     *  document's client space, so no floating layer is created or required. */
    layer?: HTMLElement | null;
    /** Disable measuring and return the empty snapshot. Defaults to true. */
    enabled?: boolean;
}
export interface KeyboardViewport extends KeyboardViewportState {
    /**
     * Scroll the element's own scroller so the element sits inside the measured
     * visible viewport. A no-op when it already fits or when no scroller exists —
     * the document's own scroll position is never touched.
     */
    revealElement(element?: Element | null, options?: RevealOptions): void;
}
export interface UseKeyboardRevealOptions extends UseKeyboardViewportOptions {
    margin?: number;
}
export interface KeyboardReveal {
    /** Reveal a field (defaults to the referenced element). Automatic no-op
     *  inside Glide overlays/editors and managed modals. */
    reveal(element?: Element | null): void;
    /** Reveal the referenced field now — attach to the field's focus event. */
    onFocus(): void;
}
/** True for focused elements that raise the on-screen keyboard. */
export declare function isEditableElement(element: Element | null | undefined): element is HTMLElement;
/**
 * Measure the visible visual viewport in client CSS pixels plus the keyboard
 * occlusion and editable-focus state. Built on the shared client geometry
 * (`measureFloatingSpace` → `visibleViewportClientRect`) measured against the
 * document host, so WebKit's panned visual viewport and Chromium's layout
 * coordinates both map into the same client space as `getBoundingClientRect`.
 */
export declare function measureKeyboardViewport(anchor: HTMLElement | Document): KeyboardViewportState;
/**
 * Scroll the element's nearest real scroller just enough to place it inside
 * `viewport` (client CSS px). Pure DOM, no document scrolling.
 *
 * Elements that fit align the overflowing edge. Elements taller than the
 * visible band cannot fit both edges: choose whichever edge needs the smaller
 * adjustment (nearest-edge semantics), so revealing one edge can never make
 * the next call chase the other edge back and forth.
 */
export declare function revealElementInViewport(element: Element | null | undefined, viewport: LocalRect, margin?: number): void;
export interface KeyboardViewportSource {
    getSnapshot(): KeyboardViewportState;
    subscribe(listener: () => void): () => void;
    /** Re-measure immediately and notify subscribers when the snapshot changed. */
    refresh(): void;
}
/**
 * One shared measurement/observer source per owner document. Every consumer
 * subscribes to the same `observeFloatingViewport` instance; events are
 * rAF-coalesced and the observer's trailing settles re-read after the keyboard
 * animation. The last unsubscribe stops the observer and cancels pending work.
 */
export declare function createKeyboardViewportSource(layer: HTMLElement | Document): KeyboardViewportSource;
/**
 * Measured on-screen-keyboard viewport for input surfaces. SSR-safe, one
 * shared viewport observer per owner document, rAF-coalesced with the engine's
 * trailing settles. `revealElement` scrolls only the field's own scroller.
 */
export declare function useKeyboardViewport(options?: UseKeyboardViewportOptions): KeyboardViewport;
/**
 * Standard editable-field wiring on top of `useKeyboardViewport`: reveals the
 * referenced field on focus and again whenever the measured viewport settles
 * while the field still owns focus. Fields inside Glide overlays/editors or
 * managed modals are left to those owners' reveal handling.
 */
export declare function useKeyboardReveal<T extends HTMLElement>(ref: RefObject<T | null>, options?: UseKeyboardRevealOptions): KeyboardReveal;
