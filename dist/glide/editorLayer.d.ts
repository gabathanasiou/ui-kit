/**
 * Shared host for Glide's overlay editor layer.
 *
 * Inside a dialog the layer mounts as a direct child of that dialog: the
 * editor then lives in the dialog's own Radix focus scope and stacking
 * context, so a later child modal (and its actions) naturally sits above the
 * parent grid's open editor, and the faded/hidden parent hides its editor too.
 * The shared overlay bridge measures the layer's local CSS space (including
 * dialog transforms/scale), so fixed zero-size layer coordinates stay aligned.
 * No body-level z-index boost and no focus-event forwarding are needed.
 *
 * Outside a dialog the existing portals are preserved: callers can resolve
 * their own portal (e.g. `#portal`), or the default fixed body layer is created
 * for standalone sheets.
 */
export interface MountGlideEditorLayerOptions {
    /** Grid wrapper element; its closest `[role="dialog"]` owns the modal layer. */
    host: HTMLElement | null;
    /** Document owning the grid (popout-aware). */
    doc: Document | null;
    /**
     * Non-modal portal resolver, called only when `host` is not inside a dialog.
     * Return an existing portal element, or `null` when the host has none.
     * Omit to create the default fixed body layer (`data-glide-overlay-layer`).
     */
    resolvePortal?: (doc: Document) => HTMLElement | null;
}
export interface GlideEditorLayerMount {
    layer: HTMLElement;
    /** Detach the layer this helper created; pre-existing portals stay put. */
    dispose: () => void;
}
export declare function mountGlideEditorLayer(options: MountGlideEditorLayerOptions): GlideEditorLayerMount | null;
