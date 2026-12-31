import { type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
export interface KeyboardViewportPageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    children?: ReactNode;
    /** Classes/styles for the inner content box that keeps the natural page. */
    contentClassName?: string;
    contentStyle?: CSSProperties;
}
/**
 * Full-screen page shell for editors that raise the on-screen keyboard.
 *
 * At rest the shell is the page's ordinary full-viewport box (no sizing
 * change). While the keyboard actually occludes the active editor, the outer
 * box (marked `data-keyboard-viewport-page`) becomes a real scrollport sized
 * to the measured keyboard-visible viewport, while the inner box keeps the
 * page's natural full layout height. The page — toolbar and grid included —
 * therefore scrolls as one real page; the Glide bridge owns the scroll target
 * and its root-UA reconciliation. Pure zoom (no occlusion) and modals never
 * activate it.
 */
export declare function KeyboardViewportPage({ children, className, style, contentClassName, contentStyle, ...rest }: KeyboardViewportPageProps): import("react").JSX.Element;
