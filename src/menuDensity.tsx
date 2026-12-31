"use client";
import React, { createContext, useContext } from 'react';
import { IS_COARSE } from './device';
import { useCoarseTokens, type CoarseTokens } from './coarseTokens';

/* Menu / Glide density seam (roadmap 331/534-539).
 *
 * `MenuDensityProvider` carries the consumer's density preference for the
 * menu/Glide surfaces that are wired to it. Compact is a FINE-pointer intent:
 * coarse pointers ignore the request and keep the canonical coarse tokens
 * (touch-sized rows, inputs, buttons and footer actions). One provider and two
 * hooks are the whole API — consumers read the effective density or the
 * resolved tokens directly. */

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
  return requested === 'compact' && !IS_COARSE ? 'compact' : 'default';
}

/** Canonical coarse tokens for menus, inputs, rows/groups, icons, buttons,
 *  modal footer actions and touch targets. The provider's compact density is
 *  applied only on fine pointers; coarse pointers keep the coarse tokens. */
export function useMenuTokens(): CoarseTokens {
  const density = useMenuDensity();
  return useCoarseTokens({ compact: density === 'compact' });
}
