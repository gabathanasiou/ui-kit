"use client";
/**
 * `@gabriel/ui-kit/glide-sheet` — the GridSheet surface for full-page hosts.
 * The root entry never pulls the Glide runtime (the host owns it); hosts that
 * want the kit's sheet component import this entry instead. `@glideapps/glide-data-grid`
 * stays EXTERNAL and resolves to the host's vendored fork.
 */
export { GlideSheet } from './glide/GlideSheet';
export {
  GLIDE_DEFAULT_ROW_HEIGHT,
  GLIDE_DEFAULT_HEADER_HEIGHT,
  GLIDE_DEFAULT_FONT_SIZE,
  glideRowCap,
  glideVerticalMetrics,
} from './glide/verticalMetrics';
export { GlideTableSection } from './glide/GlideTableSection';
export { glideHeaderChrome } from './glide/chrome';
export type { GlideHeaderChrome } from './glide/chrome';
export type { GlideSheetProps, GlideDomCellSpec, GlideSheetApi } from './glide/GlideSheet';
export type { GlideHeightMode } from './glide/verticalMetrics';
export type { GlideVerticalMetrics, GlideVerticalMetricsInput } from './glide/verticalMetrics';
export type { GlideTableSectionProps, GlideTableSectionBand } from './glide/GlideTableSection';
export type { GlideSheetColumn, GlideSheetEdit, GlideRange } from './glide/types';
export { RowDisclosureButton } from './glide/RowDisclosure';
export type { RowDisclosureButtonProps } from './glide/RowDisclosure';
export {
  GLIDE_ANNOTATION_KINDS,
  GLIDE_ANNOTATION_SEVERITIES,
  GLIDE_ANNOTATION_LANE,
  GLIDE_ANNOTATION_FILL_GUARD,
  glideAnnotationSeverity,
  normalizeGlideAnnotationCount,
  summarizeGlideAnnotations,
  formatGlideAnnotationCount,
  glideAnnotationColor,
  glideAnnotationLaneGeometry,
  drawGlideAnnotationLane,
} from './glide/annotations';
export type {
  GlideAnnotationKind,
  GlideAnnotationSeverity,
  GlideCellAnnotation,
  GlideAnnotationSummaryItem,
  GlideAnnotationSummary,
  GlideAnnotationLaneGeometry,
} from './glide/annotations';
export {
  GLIDE_FOCUS_QUIET_FILL,
  resolveGlideFocusRow,
  isGlideFocusQuietRow,
  glideFocusQuietFill,
} from './glide/focus';
export type { GlideFocusQuietArgs } from './glide/focus';
export {
  GlideAnnotationIcon,
  GlideAnnotationSummaryView,
  GlidePeekOverlay,
} from './glide/GlideInteractions';
export type {
  GlideAnnotationSummaryProps,
  GlidePeekOverlayProps,
} from './glide/GlideInteractions';
export { GridCellKind } from '@glideapps/glide-data-grid';
export type { GridCell, GridSelection, EditableGridCell, Item, Theme, TableOutline, CustomCell, CustomRenderer } from '@glideapps/glide-data-grid';
export {
  glideCellActionLabels,
  resolveGlideActionKey,
  withGlideActionFocus,
} from './glide/actionFocus';
export type { GlideCellActionFocus, GlideActionKeyInput, GlideActionKeyEffect } from './glide/actionFocus';
export { useGlideCellActionFocus } from './glide/useGlideCellActionFocus';
export type {
  GlideCellLocation,
  GlideActionKeyEvent,
  UseGlideCellActionFocusOptions,
  GlideCellActionFocusController,
} from './glide/useGlideCellActionFocus';
export { wrapGlyphGroupActivation } from './glide/controlCells';
export {
  textCell, staticCell, withGlideCellTint, withGlideCellSelectable, seededTextCell,
} from './glide/index';
export {
  pendingDraftTextCell, pendingDraftActionCell, pendingDraftRowTheme,
} from './glide/index';
export type { PendingDraftTextCellOptions, PendingDraftActionCellOptions } from './glide/index';
export {
  PENDING_DRAFT_ROW_FLAG, PENDING_DRAFT_ROW_KEY, pendingDraftRowPalette,
  normalizePendingDraftValidation, summarizePendingDraftIssues,
  composePendingDraftRows, isPendingDraftRow, pendingDraftKeyOf,
  createPendingDraftRows,
} from './glide/index';
export type {
  PendingDraftRowValues, PendingDraftMode, PendingDraftRowColumn,
  PendingDraftRowPalette, PendingDraftRowContext, PendingDraftRowValidationOk,
  PendingDraftRowValidationError, PendingDraftRowValidation,
  PendingDraftRowValidationResult, PendingDraftRowCommit,
  PendingDraftRowsOptions, PendingDraftRowState, PendingDraftConfirmed,
  PendingDraftFailed, PendingDraftConfirmResult, PendingDraftDisplayRows,
  PendingDraftIssueSummary, PendingDraftRowsController,
} from './glide/index';
export { createGlideOverlayBridge, scrollPageToReveal } from './glide/overlayBridge';
export type { GlideOverlayBridge, GlideOverlayPlacement, GlideClientRect } from './glide/overlayBridge';
export { mountGlideEditorLayer } from './glide/editorLayer';
export type { GlideEditorLayerMount, MountGlideEditorLayerOptions } from './glide/editorLayer';
export { glideKeyboardBand, glideKeyboardRevealDelta, GLIDE_KEYBOARD_MARGIN_PX } from './glide/keyboardReveal';
export type { GlideKeyboardBand } from './glide/keyboardReveal';
