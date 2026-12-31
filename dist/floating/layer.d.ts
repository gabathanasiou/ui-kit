/**
 * One zero-size fixed layer per document. Positioned children are absolute in
 * this layer's local CSS space. Returns the layer element; on a server (no
 * document) the runtime value is null even though the DOM return type is kept
 * for client callers.
 */
export declare function getFloatingLayer(doc?: Document): HTMLElement;
/**
 * React-friendly accessor for the document's floating layer. Defaults to the
 * popout-aware current document; an explicit `null` stays null (and SSR stays
 * safe with no document).
 */
export declare function useFloatingLayer(doc?: Document | null): HTMLElement;
