"use client";
import React from 'react';
import { useCoarseItemTap } from './coarseItemTap';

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

export default function TouchButton({
  type = 'button',
  disabled,
  onClick,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  children,
  ...rest
}: TouchButtonProps) {
  /* The synthetic click is the activation itself (the action lives in
     onClick), so the hook's own activate is empty. */
  const tap = useCoarseItemTap(() => {}, !!disabled);
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled}
      onPointerDown={e => { tap.onPointerDown(e); onPointerDown?.(e); }}
      onPointerUp={e => { tap.onPointerUp(e); onPointerUp?.(e); }}
      onPointerCancel={e => { tap.onPointerCancel(); onPointerCancel?.(e); }}
      onClick={e => {
        tap.onClick(e);
        if (tap.takeGhost()) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}
