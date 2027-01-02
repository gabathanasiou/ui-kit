import { type RefObject } from 'react';
/** Focus synchronously within the gesture. Wait for the keyboard's viewport
 * changes before measuring suggestions, without delaying text entry. */
export declare function usePanelAfterFocus(open: boolean, readOnly: boolean, input: RefObject<HTMLElement | null>): boolean;
