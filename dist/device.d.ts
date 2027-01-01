import { IS_COARSE, getCoarseScale, setCoarseScale, subscribeCoarseScale, isCoarseBumped, useCoarseScale, coarsePx, useCoarseSize } from './coarseState';
export { IS_COARSE, getCoarseScale, setCoarseScale, subscribeCoarseScale, isCoarseBumped, useCoarseScale, coarsePx, useCoarseSize };
export declare const IS_TOUCH_CAPABLE: boolean;
/** Phone-class viewport (≤600px, the app's phone-shell breakpoint). Nested
 *  menus use the in-place card on phones and the accordion on wider coarse
 *  devices (iPad); see `DropdownSubmenu`'s `touchPresentation` default. */
export declare function isPhoneViewport(): boolean;
/** Apple Pencil events report pointerType 'pen' but must behave exactly like a finger. */
export declare function isTouchLike(pointerType?: string | null): boolean;
export declare function getLastPointerType(): string | null;
export declare function useLastPointerType(): string | null;
/** Reactive hardware-keyboard detection (media queries + keydown heuristic). */
export declare function getHardwareKeyboard(): boolean;
export declare function useHardwareKeyboard(): boolean;
