/**
 * `@gabriel/ui-kit/glide-controls` — the lean entry for hosts that run their
 * OWN Glide grid and only want the kit's canvas-native controls.
 *
 * It deliberately does not import `GlideSheet`, the kit's bundled fork or any
 * kit chrome: `@glideapps/glide-data-grid` stays EXTERNAL, so the host's
 * (single) grid runtime is the one the renderers paint into.
 */
export {
  kitPickerCell,
  kitGlyphCell,
  kitGlyphGroupCell,
  kitActionFieldCell,
  controlCellRenderers,
  isControlCell,
  isKitGlyphCell,
  isKitGlyphGroupCell,
  isKitPickerCell,
  isKitActionFieldCell,
  wrapActionFieldActivation,
  wrapGlyphGroupActivation,
  actionFieldCellText,
  clearActionFieldCell,
  pressControlCell,
} from './controlCells';
export {
  glideCellActionLabels,
  resolveGlideActionKey,
  withGlideActionFocus,
} from './actionFocus';
export type { GlideCellActionFocus, GlideActionKeyInput, GlideActionKeyEffect } from './actionFocus';
export { useGlideCellActionFocus } from './useGlideCellActionFocus';
export type {
  GlideCellLocation,
  GlideActionKeyEvent,
  UseGlideCellActionFocusOptions,
  GlideCellActionFocusController,
} from './useGlideCellActionFocus';
export { KIT_GLYPH_ICONS } from './controlCells';
export { glideHeaderChrome } from './chrome';
export type { GlideHeaderChrome, GlideMode } from './chrome';
export type {
  KitGlyphButton,
  KitGlyphCell,
  KitGlyphCellData,
  KitGlyphGroupCell,
  KitGlyphGroupCellData,
  KitGlyphIcon,
  KitGlyphTone,
  KitPickerCell,
  KitPickerCellData,
  KitActionFieldCell,
  KitActionFieldCellData,
  KitActionFieldCellOptions,
} from './controlCells';
export {
  ACTION_LANE,
  ACTION_LANE_GAP,
  CONTROL_LANE,
  GLYPH_LANE,
  PRESS_MS,
  actionFieldLaneGeometry,
  isActionFieldLaneHit,
  isControlHit,
} from './controlGeometry';
export type { ActionFieldLaneGeometry, ActionFieldPlacement, ControlLane } from './controlGeometry';
export {
  GLIDE_CELL_ROLES,
  GLIDE_HOVER_MODES,
  DEFAULT_GLIDE_HOVER_MODE,
  normalizeGlideHoverMode,
  glideHoverIsActive,
  isGlideCellHovered,
  resolveGlideCellRole,
  isGlideCellEditable,
  isGlideCellSelectable,
  withGlideCellSelectable,
  glideRoleAcceptsWrites,
  glideRoleShowsDataFocus,
  glideRoleAllowsFill,
  glideRoleDescription,
  withGlideCellRole,
  glideCellRoleOf,
  withGlideHoverMode,
} from './roles';
export type {
  GlideCellRole,
  GlideHoverMode,
  GlideRoleCarrier,
  GlideCellRoleContext,
} from './roles';
export {
  GLIDE_SELECTION_WASH_ALPHA,
  glideSelectionWash,
  withGlideCellTint,
  withGlideRoleSurface,
} from './cellTint';
export type { GlideCellTint, GlideCellTintOptions } from './cellTint';
export { remapGlideSelectionAfterRows } from './gridModel';

/* Pending draft row cells + palette (roadmap 467) — opt-in; no existing
   consumer changes. */
export {
  pendingDraftTextCell,
  pendingDraftActionCell,
  pendingDraftRowTheme,
} from './pendingDraftCells';
export type {
  PendingDraftTextCellOptions,
  PendingDraftActionCellOptions,
} from './pendingDraftCells';
export { pendingDraftRowPalette } from './pendingDraftRows';
export type { PendingDraftMode, PendingDraftRowPalette } from './pendingDraftRows';
