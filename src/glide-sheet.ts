"use client";
/**
 * `@gabriel/ui-kit/glide-sheet` — the GridSheet surface for full-page hosts.
 * The root entry never pulls the Glide runtime (the host owns it); hosts that
 * want the kit's sheet component import this entry instead. `@glideapps/glide-data-grid`
 * stays EXTERNAL and resolves to the host's vendored fork.
 */
export { GlideSheet } from './glide/GlideSheet';
export type { GlideSheetProps, GlideDomCellSpec, GlideSheetApi } from './glide/GlideSheet';
export type { GlideSheetColumn, GlideSheetEdit, GlideRange } from './glide/types';
export { RowDisclosureButton } from './glide/RowDisclosure';
export type { RowDisclosureButtonProps } from './glide/RowDisclosure';
export { GridCellKind } from '@glideapps/glide-data-grid';
export type { GridCell, GridSelection, EditableGridCell, Item, Theme, CustomCell, CustomRenderer } from '@glideapps/glide-data-grid';
export {
  textCell, staticCell, withGlideCellTint, withGlideCellSelectable, seededTextCell,
} from './glide/index';
