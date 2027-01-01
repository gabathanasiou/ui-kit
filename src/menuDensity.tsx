"use client";
import React, { createContext, useContext } from 'react';
import { IS_COARSE, isCoarseBumped, useCoarseScale } from './coarseState';
import { useCoarseTokens, type CoarseTokens } from './coarseTokens';

/* Menu / Glide density seam (roadmap 331/534-539).
 *
 * `MenuDensityProvider` carries the consumer's density preference for the
 * menu/Glide surfaces that are wired to it. Compact applies on fine pointers
 * AND on a coarse device at coarseScale 0 (desktop parity); on a coarse device
 * with the knob > 0 it yields to the canonical coarse tokens (touch-sized
 * rows, inputs, buttons and footer actions). One provider and two hooks are
 * the whole API — consumers read the effective density or the resolved tokens
 * directly. */

export type MenuDensity = 'default' | 'compact';

const MenuDensityContext = createContext<MenuDensity>('default');

export interface MenuDensityProviderProps {
  /** Requested density (default `'default'`). Compact applies only on fine
   *  pointers; coarse pointers always receive `'default'` + coarse tokens. */
  density?: MenuDensity;
  children?: React.ReactNode;
}

/** Provides the requested density to the menu/Glide hooks below. */
export function MenuDensityProvider({ density = 'default', children }: MenuDensityProviderProps) {
  return <MenuDensityContext.Provider value={density}>{children}</MenuDensityContext.Provider>;
}

/** Effective density for the current device: compact only on fine pointers. */
export function useMenuDensity(): MenuDensity {
  const requested = useContext(MenuDensityContext);
  const scale = useCoarseScale();
  /* At scale 0 a coarse pointer is desktop-equivalent: compact keeps working. */
  return requested === 'compact' && !isCoarseBumped(IS_COARSE, scale) ? 'compact' : 'default';
}

/** Canonical coarse tokens for menus, inputs, rows/groups, icons, buttons,
 *  modal footer actions and touch targets. The provider's compact density is
 *  applied only on fine pointers; coarse pointers keep the coarse tokens. */
export function useMenuTokens(): CoarseTokens {
  const density = useMenuDensity();
  return useCoarseTokens({ compact: density === 'compact' });
}

/** Canonical icon-button recipe (`iconButton`): field/row small icon buttons
 *  (clear, submit, chevrons, disclosures) — box + glyph, interpolated by the
 *  knob and honouring compact density. */
export function useIconButtonSize(): { box: number; icon: number } {
  const { iconButton } = useMenuTokens();
  return { box: iconButton.box, icon: iconButton.icon };
}
