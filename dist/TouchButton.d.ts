import React from 'react';
/**
 * Native button carrying the shared coarse tap contract (roadmap 337/338):
 * on a coarse pointer a still tap activates on pointerup via the synthetic
 * click, the real click is swallowed once, and a late ghost click is ignored.
 * Use this for kit-internal raw buttons that cannot compose `Button` (menu
 * rows, field action lanes, the formula-book trigger). `Button` owns its own
 * tap wiring.
 */
export interface TouchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    ref?: React.Ref<HTMLButtonElement>;
}
export default function TouchButton({ type, disabled, onClick, onPointerDown, onPointerUp, onPointerCancel, children, ...rest }: TouchButtonProps): React.JSX.Element;
