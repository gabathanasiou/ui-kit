export declare const IS_COARSE: boolean;
export declare function setCoarseScale(n: number): void;
export declare function getCoarseScale(): number;
/** Subscribe to knob changes (called live after setCoarseScale). */
export declare function subscribeCoarseScale(fn: () => void): () => void;
/** True only when a coarse pointer actually gets the touch bump (> 0).
 *  At scale 0 a coarse device is byte-identical to desktop: compact density
 *  is honoured and the editable-text floor is OFF. */
export declare function isCoarseBumped(coarse: boolean, scale: number): boolean;
/** Reactive numeric coarse scale (0…1) — for controllers/displays. */
export declare function useCoarseScale(): number;
/** Interpolate a desktop→coarse pixel pair by the coarse scale (0…1). On FINE
 *  devices (non-coarse pointer) this ALWAYS returns the desktop value — the
 *  knob only ever affects coarse devices, never desktops. */
export declare function coarsePx(desktop: number, coarse: number, scale: number): number;
/** A padding + font-size pair interpolated by the coarse scale — returned as
 *  an INLINE style (Tailwind can't JIT arbitrary classes generated at runtime,
 *  so true proportional % needs style objects). */
export declare function useCoarseSize(desktop: {
    px: number;
    py: number;
    fs: number;
}, coarse: {
    px: number;
    py: number;
    fs: number;
}): {
    padding: string;
    fontSize: string;
};
