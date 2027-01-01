import React from 'react';
import { type CoarseTokens } from './coarseTokens';
export type MenuDensity = 'default' | 'compact';
export interface MenuDensityProviderProps {
    /** Requested density (default `'default'`). Compact applies only on fine
     *  pointers; coarse pointers always receive `'default'` + coarse tokens. */
    density?: MenuDensity;
    children?: React.ReactNode;
}
/** Provides the requested density to the menu/Glide hooks below. */
export declare function MenuDensityProvider({ density, children }: MenuDensityProviderProps): React.JSX.Element;
/** Effective density for the current device: compact only on fine pointers. */
export declare function useMenuDensity(): MenuDensity;
/** Canonical coarse tokens for menus, inputs, rows/groups, icons, buttons,
 *  modal footer actions and touch targets. The provider's compact density is
 *  applied only on fine pointers; coarse pointers keep the coarse tokens. */
export declare function useMenuTokens(): CoarseTokens;
/** Canonical icon-button recipe (`iconButton`): field/row small icon buttons
 *  (clear, submit, chevrons, disclosures) — box + glyph, interpolated by the
 *  knob and honouring compact density. */
export declare function useIconButtonSize(): {
    box: number;
    icon: number;
};
