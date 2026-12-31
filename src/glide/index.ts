export { GlideSheet } from './GlideSheet';
export {
  GLIDE_DEFAULT_ROW_HEIGHT,
  GLIDE_DEFAULT_HEADER_HEIGHT,
  GLIDE_DEFAULT_FONT_SIZE,
  glideRowCap,
  glideVerticalMetrics,
} from './verticalMetrics';
export type { GlideHeightMode, GlideVerticalMetrics, GlideVerticalMetricsInput } from './verticalMetrics';
export { GlideTableSection } from './GlideTableSection';
/* Re-exported so hosts never import the grid library directly for the common
   bits (cell kinds, types). */
export { GridCellKind } from '@glideapps/glide-data-grid';
export type {
  GridCell,
  GridSelection,
  EditableGridCell,
  Item,
  Theme,
  TableOutline,
  CustomCell,
  CustomRenderer,
} from '@glideapps/glide-data-grid';
export type { GlideSheetProps, GlideDomCellSpec, GlideSheetApi } from './GlideSheet';
export type { GlideTableSectionProps, GlideTableSectionBand } from './GlideTableSection';
export type {
  GlideSheetColumn,
  GlideSheetEdit,
  GlideRange,
} from './types';
export {
  textCell,
  seededTextCell,
  staticCell,
  actionGlyphCell,
  isSeededNoop,
  buildCopyText,
  buildCutPlan,
} from './cells';
export type { TextCellOptions, CutCommit } from './cells';
export {
  GLIDE_SELECTION_WASH_ALPHA,
  glideSelectionWash,
  withGlideCellTint,
  withGlideRoleSurface,
} from './cellTint';
export type { GlideCellTint, GlideCellTintOptions } from './cellTint';
export {
  effectiveGridRange,
  expandRangeFill,
  planGridPaste,
  planGridClear,
  parseClipboardGrid,
  remapGlideSelectionAfterRows,
  resolveColumnMoveKeys,
} from './gridModel';
export type { PlannedEdit } from './gridModel';
export {
  kitBadgeCell,
  kitFieldCell,
  kitCellRenderers,
  KIT_GLIDE_RENDERERS,
} from './customCells';
export type {
  KitButtonIcon,
  KitButtonVariant,
  KitBadgeCell,
  KitBadgeCellData,
  KitFieldCell,
  KitFieldCellData,
} from './customCells';
export {
  KIT_GLYPH_ICONS,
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
export { createGlideCellEditor, useGlideEscapeCancel } from './editors';
export { PickerChevron, pickerDomCell } from './pickerCell';
export { RowDisclosureButton } from './RowDisclosure';
export type { RowDisclosureButtonProps } from './RowDisclosure';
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
} from './annotations';
export type {
  GlideAnnotationKind,
  GlideAnnotationSeverity,
  GlideCellAnnotation,
  GlideAnnotationSummaryItem,
  GlideAnnotationSummary,
  GlideAnnotationLaneGeometry,
} from './annotations';
export {
  GLIDE_FOCUS_QUIET_FILL,
  resolveGlideFocusRow,
  isGlideFocusQuietRow,
  glideFocusQuietFill,
} from './focus';
export type { GlideFocusQuietArgs } from './focus';
export {
  GlideAnnotationIcon,
  GlideAnnotationSummaryView,
  GlidePeekOverlay,
} from './GlideInteractions';
export type {
  GlideAnnotationSummaryProps,
  GlidePeekOverlayProps,
} from './GlideInteractions';
export type { PickerDomCellOptions } from './pickerCell';
export type {
  GlideColumnEditor,
  GlideEditorOptions,
  GlideTextEditor,
  GlideSelectEditor,
} from './editors';
export {
  createGlideTheme,
  glideCellColors,
  useGlideTheme,
} from './theme';
export type { GlideMode, GlideCellColors, GlideThemeOptions } from './theme';
export {
  GLIDE_HEADER_CHROME_KEYS,
  glideHeaderChrome,
  glideChromeCssVars,
  glideHexIsDark,
  readGlideAccent,
  resolveGlideChrome,
} from './chrome';
export type {
  GlideAccent,
  GlideChrome,
  GlideChromeCssVars,
  GlideHeaderChrome,
  GlideHeaderOverrides,
  ResolveGlideChromeOptions,
} from './chrome';
export {
  GLIDE_ROW_WASH_WEIGHT,
  glideRowTheme,
  mixGlideHexColors,
} from './rowTheme';
export type { GlideRowTheme, GlideRowStyle } from './rowTheme';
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
  normalizeNumericExpression,
  formatNumericOperator,
  hasNumericSnapshotToken,
  substituteNumericSnapshotTokens,
  classifyNumericDraft,
  planNumericEntry,
  planNumericPaste,
  createNumericAdapter,
} from './numericEntry';
export type {
  NumericDraftKind,
  NumericOperator,
  NumericErrorCode,
  NumericError,
  NumericClassifyOptions,
  NumericDraft,
  NumericEvaluationOk,
  NumericEvaluationFailure,
  NumericEvaluation,
  NumericConstrainContext,
  NumericAdapter,
  NumericAdapterOptions,
  NumericEquation,
  NumericTarget,
  NumericTargetStatus,
  NumericTargetPlan,
  NumericPlan,
  NumericPasteCell,
  NumericPasteCellPlan,
  NumericPastePlan,
  NumericPasteOptions,
} from './numericEntry';
export { NumericEntryField } from './NumericEntryField';
export type {
  NumericEntryMovement,
  NumericEntryCommit,
  NumericEntryFieldProps,
} from './NumericEntryField';
export {
  editCellKey,
  normalizeEditOperation,
  planEditOperation,
  buildEditCommitBatch,
  commitEditOperation,
  createEditSession,
} from './editTransactions';
export type {
  EditProvenance,
  EditOperationKind,
  EditPlanKind,
  EditCellRef,
  EditColumn,
  EditSnapshot,
  EditAccess,
  EditParseSuccess,
  EditParseFailure,
  EditParseResult,
  EditTargetContext,
  EditParsedTarget,
  EditValidationIssue,
  EditValidationResult,
  EditOperationContext,
  EditHost,
  EditOperation,
  EditProposal,
  EditTargetPlan,
  EditDiagnostic,
  EditPlan,
  EditCommitEntry,
  EditCommitBatch,
  EditCommitter,
  OrdinaryEditResult,
  EditSessionStatus,
  EditConflict,
  EditSessionState,
  EditConfirmFailureReason,
  EditConfirmResult,
  EditSessionOptions,
  EditSession,
} from './editTransactions';
export {
  DEFAULT_STAT_EXCLUDED_ROLES,
  selectionStatsRanges,
  iterateSelectionCells,
  computeSelectionStats,
  countReducer,
  sumReducer,
  meanReducer,
  minReducer,
  maxReducer,
  rangeReducer,
  medianReducer,
  uniqueCountReducer,
  defaultSelectionStatReducers,
  computeSelectionStatsChunked,
} from './selectionStats';
export type {
  SelectionStatsCellKey,
  SelectionStatCellRole,
  SelectionStatsCell,
  SelectionStatsColumn,
  SelectionStatsBounds,
  SelectionStatsSelection,
  SelectionStatsSelectionInput,
  SelectionStatSample,
  SelectionStatStatus,
  SelectionStatFinish,
  SelectionStatReducer,
  SelectionStatResult,
  SelectionStatsStatus,
  SelectionStatsResult,
  SelectionStatsOptions,
  SelectionStatsInput,
  NumericReducerOptions,
  MedianReducerOptions,
  UniqueReducerOptions,
  ChunkedStatsOptions,
  GlideSelectionStatsStatus,
  GlideSelectionStatsState,
} from './selectionStats';
export {
  SelectionStatsBar,
  useGlideSelectionStats,
  defaultSelectionStatView,
} from './SelectionStatsBar';
export type {
  UseGlideSelectionStatsOptions,
  SelectionStatView,
  SelectionStatsBarProps,
} from './SelectionStatsBar';
export {
  ghostValue,
  ghostValueFromLayer,
  ghostOriginLabel,
  ghostPresentation,
  ghostCanReset,
  ghostResetLabel,
} from './ghostValues';
export type {
  GhostOrigin,
  GhostValue,
  GhostValueInput,
  GhostLayer,
  GhostPresentation,
} from './ghostValues';
export { GhostValueText } from './GhostValueText';
export type { GhostValueTextProps } from './GhostValueText';
export {
  DATE_TIME_SUPPORTED_OPERATORS,
  parseDateInput,
  formatDateValue,
  parseCalendarOffset,
  applyCalendarOffset,
  parseClockInput,
  clockMinutes,
  formatClockTime,
  addClockMinutes,
  parseDurationInput,
  formatDurationValue,
  parseTypedMathInput,
  formatDateTimeOperator,
  previewTypedMath,
  createDateAdapter,
  createClockAdapter,
  createDurationAdapter,
  planDateTimeEntry,
  planDateTimePaste,
  planDateTimeMath,
  planDateTimeMathAcrossTargets,
  planDateTimeFieldEntry,
  dateTimeFieldPreview,
} from './dateTimeEntry';
export { DateTimeEntryField } from './DateTimeEntryField';
export type {
  DateTimeEntryMovement,
  DateTimeEntryCommit,
  DateTimeEntryFieldProps,
} from './DateTimeEntryField';
export type {
  DateTimeKind,
  DateTimeOperator,
  ClockDisplayStyle,
  DurationDisplayStyle,
  DateDisplayStyle,
  DateTimeErrorCode,
  DateTimeError,
  DateTimeParseOutcome,
  DateTimeAdjustOutcome,
  DateTimeTarget,
  DateTimeAnchorPolicy,
  DateTimeAdapter,
  DateParseOptions,
  CalendarOffset,
  ClockShiftResult,
  DurationParseOptions,
  DurationFormatOptions,
  TypedMathInputState,
  TypedMathDisplay,
  TypedMathPreview,
  DateAdapterOptions,
  ClockAdapterOptions,
  DurationAdapterOptions,
  DateTimeEntryPlan,
  DateTimePasteCellPlan,
  DateTimePastePlan,
  DateTimeMathTargetPlan,
  DateTimeMathPlan,
  DateTimeFieldKind,
  DateTimeFieldStatus,
  DateTimeFieldPlanOptions,
  DateTimeFieldPlan,
  DateTimeFieldPreview,
} from './dateTimeEntry';
export {
  stripFormulaEntryPrefix,
  splitFormulaEntry,
  formulaFragmentAt,
  insertFormulaText,
  formulaDecorationSegments,
  formulaCatalogCategory,
  searchFormulaCatalog,
  formulaCatalogGroups,
  createCatalogSuggestionProvider,
  resolveFormulaBrowserAction,
} from '../formulaEditing';
export type {
  FormulaDraftKind,
  FormulaEntrySplit,
  FormulaFragment,
  FormulaInsertResult,
  FormulaReferenceDecoration,
  FormulaDecorationSegment,
  FormulaCatalogEntry,
  FormulaCatalogGroup,
  FormulaSuggestion,
  FormulaSuggestionGroup,
  FormulaSuggestionContext,
  FormulaSuggestionResult,
  FormulaSuggestionProvider,
  CatalogSuggestionOptions,
  FormulaTone,
  FormulaBrowserEntryAction,
} from '../formulaEditing';
export { FormulaInput } from '../FormulaInput';
export type {
  FormulaPreview,
  FormulaPreviewPlacement,
  FormulaSelection,
  FormulaSelectionDirection,
  FormulaSelectionChange,
  FormulaKeyContext,
  FormulaInputHandle,
  FormulaInputCommitInfo,
  FormulaInputProps,
} from '../FormulaInput';
export { FormulaBrowserDialog } from '../FormulaBrowser';
export type { FormulaBrowserDialogProps } from '../FormulaBrowser';


/* Pending draft rows (roadmap 467): opt-in headless controller + cell helpers. */
export {
  PENDING_DRAFT_ROW_FLAG,
  PENDING_DRAFT_ROW_KEY,
  pendingDraftRowPalette,
  normalizePendingDraftValidation,
  summarizePendingDraftIssues,
  composePendingDraftRows,
  isPendingDraftRow,
  pendingDraftKeyOf,
  createPendingDraftRows,
} from './pendingDraftRows';
export type {
  PendingDraftRowValues,
  PendingDraftMode,
  PendingDraftRowColumn,
  PendingDraftRowPalette,
  PendingDraftRowContext,
  PendingDraftRowValidationOk,
  PendingDraftRowValidationError,
  PendingDraftRowValidation,
  PendingDraftRowValidationResult,
  PendingDraftRowCommit,
  PendingDraftRowsOptions,
  PendingDraftRowState,
  PendingDraftConfirmed,
  PendingDraftFailed,
  PendingDraftConfirmResult,
  PendingDraftDisplayRows,
  PendingDraftIssueSummary,
  PendingDraftRowsController,
} from './pendingDraftRows';
export {
  pendingDraftTextCell,
  pendingDraftActionCell,
  pendingDraftRowTheme,
} from './pendingDraftCells';
export type {
  PendingDraftTextCellOptions,
  PendingDraftActionCellOptions,
} from './pendingDraftCells';
export { createGlideOverlayBridge, scrollPageToReveal } from './overlayBridge';
export { mountGlideEditorLayer } from './editorLayer';
export type { GlideEditorLayerMount, MountGlideEditorLayerOptions } from './editorLayer';
export type { GlideOverlayBridge, GlideOverlayPlacement, GlideClientRect } from './overlayBridge';
export { glideKeyboardBand, glideKeyboardRevealDelta, GLIDE_KEYBOARD_MARGIN_PX } from './keyboardReveal';
export type { GlideKeyboardBand } from './keyboardReveal';
