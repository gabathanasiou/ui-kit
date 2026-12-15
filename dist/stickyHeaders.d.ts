/** Mark each sticky header inside `scroller` with `data-stuck` while pinned. */
export declare function syncStuckStickyHeaders(scroller: HTMLElement): void;
/** Observe one scroll root; returns the cleanup. */
export declare function observeStuckStickyHeaders(scroller: HTMLElement): () => void;
