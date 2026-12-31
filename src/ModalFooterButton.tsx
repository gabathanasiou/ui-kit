"use client";
import React from 'react';
import { IS_COARSE } from './device';
import { useMenuTokens } from './menuDensity';
import { useCoarseItemTap } from './coarseItemTap';

/**
 * Modal footer button — the canonical "one hero, rest ghost" recipe so
 * consumer modal footers stop hand-writing bespoke styles.
 *
 * Variants:
 *  - `hero`          — the ONE primary action (the registered `solid` recipe:
 *                      raised, bordered; mode-aware zinc, project accent on an
 *                      accent surface). Same tokens as `Button variant="solid"`.
 *  - `ghost`         — every other button (Cancel, secondary actions, Import)
 *  - `danger`        — destructive action in text+ghost form (Delete, left-aligned)
 *  - `danger-solid`  — destructive CONFIRM (red solid; Delete Selected, Wipe)
 *
 * Defaults to `hero`: in a single-button footer that one button IS the
 * primary action. Pass `className` for extras (mr-auto to left-align a
 * danger button, icon spacing is baked in). Hover styles are Tailwind
 * `hover:` variants — the consuming app's any-hover gate applies.
 */
export interface ModalFooterButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'hero' | 'ghost' | 'danger' | 'danger-solid';
  /** Hero accent color — how the ONE primary action reads (default zinc).
   *  Color the Save/OK/Add button per context (e.g. `tone="accent"` blue). */
  tone?: 'zinc' | 'accent' | 'danger';
}

const BASE = `ui-focus-fill inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]`;

/* The hero primary-action fill, colorable by tone. The border is kept lighter
   than the fill on hover so the button never loses its edge (bg-zinc-700 on
   a zinc-700 border used to vanish). */
const HERO_TONES: Record<NonNullable<ModalFooterButtonProps['tone']>, string> = {
  zinc: 'bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] focus-visible:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] focus-visible:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed',
  accent: 'bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] focus-visible:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed',
  danger: 'bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] focus-visible:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed',
};

const VARIANTS: Record<Exclude<NonNullable<ModalFooterButtonProps['variant']>, 'hero'>, string> = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: 'border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] focus-visible:bg-[var(--ui-footer-ghost-hover-bg)] focus-visible:text-[color:var(--ui-text-strong)] disabled:opacity-50',
  danger: 'border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] focus-visible:bg-[var(--ui-danger-hover-bg)] focus-visible:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50',
  'danger-solid':
    'border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] focus-visible:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed',
};

export default function ModalFooterButton({
  variant = 'hero',
  tone = 'zinc',
  className = '',
  type = 'button',
  disabled,
  onClick,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  ...rest
}: ModalFooterButtonProps) {
  const { modalFooter } = useMenuTokens();
  const size = { padding: `${modalFooter.py}px ${modalFooter.px}px`, fontSize: modalFooter.fs };
  /* Touch footers act on the tap itself (coarseItemTap.ts) — iOS may drop the
     synthesised click when a modal starts closing under the finger. */
  const coarseTap = useCoarseItemTap(() => {}, !!disabled);
  return (
    <button
      type={type}
      style={size}
      disabled={disabled}
      className={`${BASE} ${variant === 'hero' ? HERO_TONES[tone] : VARIANTS[variant]} ${className}`}
      onPointerDown={(e) => {
        /* Footer actions commonly close their modal on pointerup. Cancel the
           touch pointerdown default so the browser suppresses compatibility
           mouse events (mousedown/mouseup/click) for this gesture; otherwise
           a later mousedown lands on the page under the removed dialog and
           blurs focus that the closing surface just restored. */
        if (IS_COARSE && !disabled && e.pointerType === 'touch' && e.cancelable) e.preventDefault();
        coarseTap.onPointerDown(e);
        onPointerDown?.(e);
      }}
      onPointerUp={(e) => { coarseTap.onPointerUp(e); onPointerUp?.(e); }}
      onPointerCancel={(e) => { coarseTap.onPointerCancel(); onPointerCancel?.(e); }}
      onClick={(e) => onClick?.(e)}
      {...rest}
    />
  );
}
