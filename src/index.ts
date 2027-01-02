"use client";
export { default as DropdownMenu, ItemManagerDropdown, DropdownThemeContext, useDropdownTheme, getDropdownClasses, SubmenuContext, MenuHighlightContext, useMenuHighlight, MenuSearchContext, useMenuSearch, useItemSize, useMenuGroupSize, useMenuHeaderSize, useAccordionItemIndent } from './DropdownMenu';
export type { DropdownTheme, DropdownMenuProps, ItemManagerDropdownProps, ItemManagerItem, ItemManagerItemAction, ItemManagerFooterAction, ItemManagerCreateResult, MenuHighlightApi, MenuHighlightItem } from './DropdownMenu';
export { default as DropdownItem } from './DropdownItem';
export { default as DropdownSubmenu } from './DropdownSubmenu';
export { isPhoneViewport } from './device';
export { isImeConfirm } from './ime';
export { default as ContextMenu, ContextMenuItem, ContextMenuDivider, ContextMenuSub } from './ContextMenu';
export type { ContextMenuSubProps } from './ContextMenu';
export type { ContextMenuProps } from './ContextMenu';
export { DialogProvider, useDialog } from './Dialog';
export { default as Modal, ModalFooter } from './Modal';
export { useOverlayMorph, overlayMorphEnabled, nearestOverlayOrigin, playOverlayOpen, playOverlayClose, cloneOverlayClose, MORPH_MS, MORPH_EASE, MORPH_OPACITY_MS, ZOOM_FROM } from './overlayMorph';
export {
  OVERLAY_PROBE_SIZE, overlayOriginFromRect, overlaySpaceFromRect, localOverlayPoint, overlayViewportPoint,
  readOverlayOrigin, readFixedOrigin, useOverlayOrigin, overlayLocalPoint, readOverlaySpace, useOverlaySpace,
  clientRectsAreVisualRelative, localOverlayViewportBox,
} from './overlayGeometry';
export type { OverlayPoint, OverlayOrigin, OverlayOriginRect, OverlayScale, OverlaySpace, OverlayBox } from './overlayGeometry';
export { useCoarseItemTap } from './coarseItemTap';
export type { CoarseItemTap } from './coarseItemTap';
export type { OverlayRect } from './overlayMorph';
export type { ModalProps } from './Modal';
export { LongPressMenuProvider, useLongPressOptOut, isInteractiveElement } from './useLongPressMenu';
export { useDropdownPosition, DROPDOWN_MAX_HEIGHT } from './useDropdownPosition';
export type { DropdownPanelPos, UseDropdownPositionOptions } from './useDropdownPosition';
export { safeAreaInsets, visualViewportBox } from './menuMetrics';
export { readFrame, observeFrame, frameFromParts } from './frameMetrics';
export type { Frame, Insets, Rect } from './frameMetrics';
export { revealRowInScroller, useRevealRowOnOpen } from './revealInScroller';
export type { RevealBlock, RevealRowOnOpenOptions, RevealRowOnOpen } from './revealInScroller';
export { default as Button, TAB_PILL } from './Button';
export type { ButtonProps } from './Button';
export { ThemeScope, ThemeProvider, useKitTheme, menuThemeOf, menuAttributesOf, segModeOf, buttonCloudOf } from './ThemeScope';
export type { KitMode, KitAccent, KitSurface, KitContext, KitMenuTheme, KitTheme, ThemeProviderProps, ThemeScopeProps } from './ThemeScope';
export { default as FloatingToggle } from './FloatingToggle';
export type { FloatingToggleProps } from './FloatingToggle';
export { default as ModalFooterButton } from './ModalFooterButton';
export type { ModalFooterButtonProps } from './ModalFooterButton';
export { default as DatePicker } from './DatePicker';
export type { DatePickerProps } from './DatePicker';
export { default as Checkbox, CheckMark } from './Checkbox';
export type { CheckboxProps } from './Checkbox';
export { default as Checklist } from './Checklist';
export type { ChecklistProps, ChecklistItem } from './Checklist';
export { default as RadioList } from './RadioList';
export type { RadioListProps, RadioListItem } from './RadioList';
export {
  IS_COARSE,
  IS_TOUCH_CAPABLE,
  isTouchLike,
  getLastPointerType,
  useLastPointerType,
  getHardwareKeyboard,
  useHardwareKeyboard,
  setCoarseScale,
  getCoarseScale,
  useCoarseScale,
  useCoarseSize,
  coarsePx,
  subscribeCoarseScale,
  isCoarseBumped,
} from './device';
export {
  TOUCH_EDITABLE_FONT,
  resolveCoarseTokens,
  useCoarseTokens,
  coarseTokenCssVars,
  coarseCssVar,
  syncCoarseCssVars,
} from './coarseTokens';
export type {
  CoarseSize, CoarseLineSize, CoarseTokens, CoarseTokenOptions,
} from './coarseTokens';
export {
  MenuDensityProvider,
  useMenuDensity,
  useMenuTokens,
  useIconButtonSize,
} from './menuDensity';
export type { MenuDensity, MenuDensityProviderProps } from './menuDensity';
export { PopoutWindowContext, usePopoutWindow, usePortalTarget, useCurrentDocument, useCurrentWindow } from './popout';
export { default as FloatingChrome } from './FloatingChrome';
export type { FloatingChromeProps, AnchorMode } from './FloatingChrome';
export { default as Tooltip } from './Tooltip';
export type { TooltipPlacement } from './Tooltip';
export {
  ToolButton, Seg, SectionHeader, ContentRow, ChromeHeader, StructureControls,
  useToolbarChrome,
  TB_ROW_LABEL, TB_BTN, TB_BTN_ICON, TB_DANGER, TB_TOGGLE, TB_TOGGLE_ON, TB_TOGGLE_OFF,
  TB_INPUT, TB_NUM, TB_DIVIDER, TB_SEG, TB_PICKER,
} from './EditorChrome';
export type { StructureControlsProps, SegOption, SegTheme } from './EditorChrome';
export { useSlidingPill } from './slidingPill';
export type { SlidingPill } from './slidingPill';
export { TabFace } from './TabFace';
export type { TabFaceProps } from './TabFace';
export { default as RichTextEditor, RICH_TEXT_STATE_IDLE } from './RichTextEditor';
export type { RichTextEditorHandle, RichTextState, RichTextEditorProps } from './RichTextEditor';
export { Token, TokenChipView, stripTokenWrappers, preprocessTokenHtml } from './TokenExtension';
export type { TokenItem, TokenMeta, TokenExtensionOptions } from './TokenExtension';
export { TokenCompounds } from './TokenCompoundExtension';
export type { TokenPartActivation, TokenCompoundsOptions } from './TokenCompoundExtension';
export {
  tokenKey, tokenIndexAt, tokenChainAt, tokenChainAtBoundary, isLinkedBoundary,
  linkedParentOf, tokenLinkFlags, nearestChainEdge, resolveCompoundArrow, enterTarget,
  tokenSpaceMarkerRanges,
} from './tokenCompoundModel';
export type {
  TokenRelated, TokenChain, TokenLinkFlags, CompoundSelection, CompoundArrowResult,
  SpaceMarkerRange,
} from './tokenCompoundModel';
export { FormatToolbar, FontMenu, FONTS } from './FormatToolbar';
export type { FormatToolbarProps } from './FormatToolbar';
export { sanitizeRichText, stripRichText, escapeHtml, normalizeSpaces } from './richText';
export { inputCls, useInputSize } from './input';
export { default as NumberInput } from './NumberInput';
export type { NumberInputProps } from './NumberInput';
export { clampNumber, steppedValue, scrubbedValue, SCRUB_PX_PER_STEP } from './numberInputMath';
export { default as CardSection } from './CardSection';
export type { CardSectionProps } from './CardSection';
export { default as DragGrip } from './DragGrip';
export type { DragGripProps } from './DragGrip';
export { useVerticalDragReorder } from './useVerticalDragReorder';
export type {
  VerticalDragReorderRow,
  VerticalDragGripProps,
  UseVerticalDragReorderOptions,
  UseVerticalDragReorderResult,
} from './useVerticalDragReorder';
export {
  DRAG_ACTIVATION_DISTANCE,
  isDragActivated,
  nearestDragTarget,
  verticalDragTransforms,
} from './dragReorder';
export type { DragReorderGeometryRow, DragRowTransform } from './dragReorder';

export { MorphSearchField } from './MorphSearchField';
export type { MorphSearchFieldProps, MorphFieldAction } from './MorphSearchField';
export { MorphActionField } from './MorphActionField';
export type { MorphActionFieldProps } from './MorphActionField';
export { SearchMenu } from './SearchMenu';
export type { SearchMenuProps, SearchMenuMode, SearchMenuEmptyAction, SearchMenuHandle } from './SearchMenu';
export { canEditRecordItem, resolveRecordEdit, composeEditedMultiText } from './recordEdit';
export type { RecordEdit, RecordEditAction, RecordEditOutcome } from './recordEdit';
export { parseSearchTags, matchSearchItem, searchMenuContent, buildSearchMenuRows } from './searchMenuModel';
export type { SearchMenuItem, SearchMenuGroup, SearchMenuHit, SearchMenuRow } from './searchMenuModel';
export {
  PickerField,
} from './PickerField';
export type { PickerFieldProps, PickerAppearance, PickerTriggerContext } from './PickerField';
export {
  pickerItemKey, pickerItemLabel, pickerSegments, lastPickerSegment, resolvePickerSegment,
  resolvePickerText, pickerCommittedKeys, hasPickerMatch, unknownPickerValues, formatPickerValues,
} from './pickerModel';
export type { PickerItem, PickerDisplay, PickerResolveBy } from './pickerModel';
export {
  useSelection, SelectionContext, useSelectionContext, NO_SELECTION_IDS,
  orderByCatalogue, sameSelection, toggleSelected, setSelected, groupSelectionState, countHidden,
} from './selection';
export type {
  SelectionMode, SelectionGroupState, SelectionProps, MultipleSelectionProps, SelectionApi,
} from './selection';
export { SelectionCheck, SelectionFooter } from './SelectionControls';
export type { SelectionCheckProps, SelectionFooterProps, SelectionFooterHero } from './SelectionControls';
export {
  ALL_COLUMNS_PRESET_ID,
  ALL_COLUMNS_PRESET_NAME,
  GLIDE_COLUMN_STORE_VERSION,
  GLIDE_COLUMN_STORE_PREFIX,
  normalizeGlideColumnSpecs,
  defaultGlideColumnLayout,
  resolveGlideColumns,
  snapshotGlideColumnLayout,
  toggleGlideColumn,
  revealGlideColumns,
  showAllGlideColumns,
  moveGlideColumn,
  reorderGlideColumn,
  glideColumnZones,
  glideColumnZoneOfKey,
  glideColumnZoneKeys,
  glideColumnReorderTargetIndex,
  nextGlideColumnMove,
  setGlideColumnFrozen,
  resetGlideColumnOrder,
} from './glide/columns';
export {
  builtInAllColumnsPreset,
  glideColumnPresetList,
  presetListFor,
  glidePresetNameError,
  activeGlideColumnPresetId,
  saveGlideColumnPreset,
  renameGlideColumnPreset,
  deleteGlideColumnPreset,
  applyGlideColumnPreset,
  glidePresetWidths,
  searchGlideColumns,
  groupGlideColumns,
  emptyGlideColumnStore,
  parseGlideColumnStore,
  serializeGlideColumnStore,
  glideColumnStoreKey,
  remapGlideSpan,
} from './glide/columnStore';
export type {
  GlideColumnSpec,
  GlideColumnLayoutMode,
  GlideColumnLayout,
  GlideColumnPreset,
  GlideColumnStore,
  ResolvedGlideColumn,
  ResolvedGlideColumns,
  ResolveGlideColumnsOptions,
  GlideColumnViewState,
  GlideColumnViewActions,
  GlideColumnViewModel,
  GlideColumnZone,
  GlideColumnZoneGroup,
} from './glide/columns';
export type { GlideColumnGroup, GlideColumnStoreScope } from './glide/columnStore';
export { isGlideCellSelectable, withGlideCellSelectable } from './glide/roles';
export { GlideViewMenu } from './glide/ViewMenu';
export type { GlideViewMenuProps } from './glide/ViewMenu';
export { GlideColumnManagerDialog } from './glide/ColumnManager';
export type { GlideColumnManagerDialogProps } from './glide/ColumnManager';
export { RowDisclosureButton } from './glide/RowDisclosure';
export type { RowDisclosureButtonProps } from './glide/RowDisclosure';
/* Pure scene-colour row-theme mapper: no Glide runtime import — safe for
   hosts (and Lemon's Breakdown) to consume from the package root. */
export { glideRowTheme } from './glide/rowTheme';
export type { GlideRowTheme, GlideRowStyle } from './glide/rowTheme';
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

/* Glide's published entry is `@gabriel/ui-kit/glide-controls` (the painted
   control cells). `src/glide` itself is source-only — importing the root must
   never pull the grid runtime (the host owns it). */

/* Glide editing/data APIs (roadmaps 466/468/469/471/477) — pure helpers +
   optional controllers/components; hosts keep their store and policy. */
export {
  editCellKey, normalizeEditOperation, planEditOperation, buildEditCommitBatch,
  commitEditOperation, createEditSession,
} from './glide/editTransactions';
export type {
  EditProvenance, EditOperationKind, EditPlanKind, EditCellRef, EditColumn,
  EditSnapshot, EditAccess, EditParseSuccess, EditParseFailure, EditParseResult,
  EditTargetContext, EditParsedTarget, EditValidationIssue, EditValidationResult,
  EditOperationContext, EditHost, EditOperation, EditProposal, EditTargetPlan,
  EditDiagnostic, EditPlan, EditCommitEntry, EditCommitBatch, EditCommitter,
  OrdinaryEditResult, EditSessionStatus, EditConflict, EditSessionState,
  EditConfirmFailureReason, EditConfirmResult, EditSessionOptions, EditSession,
} from './glide/editTransactions';
export {
  DEFAULT_STAT_EXCLUDED_ROLES, selectionStatsRanges, iterateSelectionCells,
  computeSelectionStats, countReducer, sumReducer, meanReducer, minReducer,
  maxReducer, rangeReducer, medianReducer, uniqueCountReducer,
  defaultSelectionStatReducers, computeSelectionStatsChunked,
} from './glide/selectionStats';
export type {
  SelectionStatsCellKey, SelectionStatCellRole, SelectionStatsCell,
  SelectionStatsColumn, SelectionStatsBounds, SelectionStatsSelection,
  SelectionStatsSelectionInput, SelectionStatSample, SelectionStatStatus,
  SelectionStatFinish, SelectionStatReducer, SelectionStatResult,
  SelectionStatsStatus, SelectionStatsResult, SelectionStatsOptions,
  SelectionStatsInput, NumericReducerOptions, MedianReducerOptions,
  UniqueReducerOptions, ChunkedStatsOptions, GlideSelectionStatsStatus,
  GlideSelectionStatsState,
} from './glide/selectionStats';
export {
  SelectionStatsBar, useGlideSelectionStats, defaultSelectionStatView,
} from './glide/SelectionStatsBar';
export type {
  UseGlideSelectionStatsOptions, SelectionStatView, SelectionStatsBarProps,
} from './glide/SelectionStatsBar';
export {
  ghostValue, ghostValueFromLayer, ghostOriginLabel, ghostPresentation,
  ghostCanReset, ghostResetLabel,
} from './glide/ghostValues';
export type {
  GhostOrigin, GhostValue, GhostValueInput, GhostLayer, GhostPresentation,
} from './glide/ghostValues';
export { GhostValueText } from './glide/GhostValueText';
export type { GhostValueTextProps } from './glide/GhostValueText';
export {
  DATE_TIME_SUPPORTED_OPERATORS, parseDateInput, formatDateValue,
  parseCalendarOffset, applyCalendarOffset, parseClockInput, clockMinutes,
  formatClockTime, addClockMinutes, parseDurationInput, formatDurationValue,
  parseTypedMathInput, formatDateTimeOperator, previewTypedMath,
  createDateAdapter, createClockAdapter, createDurationAdapter,
  planDateTimeEntry, planDateTimePaste, planDateTimeMath,
  planDateTimeMathAcrossTargets, planDateTimeFieldEntry, dateTimeFieldPreview,
} from './glide/dateTimeEntry';
export { DateTimeEntryField } from './glide/DateTimeEntryField';
export type {
  DateTimeEntryMovement, DateTimeEntryCommit, DateTimeEntryFieldProps,
} from './glide/DateTimeEntryField';
export type {
  DateTimeKind, DateTimeOperator, ClockDisplayStyle, DurationDisplayStyle,
  DateDisplayStyle, DateTimeErrorCode, DateTimeError, DateTimeParseOutcome,
  DateTimeAdjustOutcome, DateTimeTarget, DateTimeAnchorPolicy, DateTimeAdapter,
  DateParseOptions, CalendarOffset, ClockShiftResult, DurationParseOptions,
  DurationFormatOptions, TypedMathInputState, TypedMathDisplay,
  TypedMathPreview, DateAdapterOptions, ClockAdapterOptions,
  DurationAdapterOptions, DateTimeEntryPlan, DateTimePasteCellPlan,
  DateTimePastePlan, DateTimeMathTargetPlan, DateTimeMathPlan,
  DateTimeFieldKind, DateTimeFieldStatus, DateTimeFieldPlanOptions,
  DateTimeFieldPlan, DateTimeFieldPreview,
} from './glide/dateTimeEntry';
export {
  stripFormulaEntryPrefix, splitFormulaEntry, formulaFragmentAt,
  insertFormulaText, formulaDecorationSegments, formulaCatalogCategory,
  searchFormulaCatalog, formulaCatalogGroups, createCatalogSuggestionProvider,
  resolveFormulaBrowserAction,
} from './formulaEditing';
export type {
  FormulaDraftKind, FormulaEntrySplit, FormulaFragment, FormulaInsertResult,
  FormulaReferenceDecoration, FormulaDecorationSegment, FormulaCatalogEntry,
  FormulaCatalogGroup, FormulaSuggestion, FormulaSuggestionGroup,
  FormulaSuggestionContext, FormulaSuggestionResult, FormulaSuggestionProvider,
  CatalogSuggestionOptions, FormulaTone, FormulaBrowserEntryAction,
} from './formulaEditing';
export { FormulaInput } from './FormulaInput';
export type {
  FormulaPreview, FormulaPreviewPlacement, FormulaSelection, FormulaSelectionDirection,
  FormulaSelectionChange, FormulaKeyContext, FormulaInputHandle, FormulaInputCommitInfo,
  FormulaInputProps,
} from './FormulaInput';
export { FormulaPreviewContent, FormulaPreviewPopover } from './FormulaPreviewPopover';
export type {
  FormulaPreviewContentProps, FormulaPreviewPopoverProps,
} from './FormulaPreviewPopover';
export {
  normalizeNumericExpression, formatNumericOperator, hasNumericSnapshotToken,
  substituteNumericSnapshotTokens, classifyNumericDraft, planNumericEntry,
  planNumericPaste, createNumericAdapter,
} from './glide/numericEntry';
export { NumericEntryField } from './glide/NumericEntryField';
export type {
  NumericDraftKind, NumericOperator, NumericErrorCode, NumericError,
  NumericClassifyOptions, NumericDraft, NumericEvaluationOk,
  NumericEvaluationFailure, NumericEvaluation, NumericConstrainContext,
  NumericAdapter, NumericAdapterOptions, NumericEquation, NumericTarget,
  NumericTargetStatus, NumericTargetPlan, NumericPlan, NumericPasteCell,
  NumericPasteCellPlan, NumericPastePlan, NumericPasteOptions,
} from './glide/numericEntry';
export type {
  NumericEntryMovement, NumericEntryCommit, NumericEntryFieldProps,
} from './glide/NumericEntryField';
export { FormulaBrowserDialog } from './FormulaBrowser';
export type { FormulaBrowserDialogProps } from './FormulaBrowser';

/* Pending draft rows (roadmap 467) — pure headless controller + palette;
   host grids compose the opt-in cells from glide-controls/glide-sheet. */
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
} from './glide/pendingDraftRows';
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
} from './glide/pendingDraftRows';
export { GlideTableSection } from './glide/GlideTableSection';
export type { GlideTableSectionProps, GlideTableSectionBand } from './glide/GlideTableSection';
/* Painted cell-action keyboard focus (shared pure helpers + host hook; no
   Glide runtime import — safe for host grids and Lemon's InlineGlideTable). */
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
export { glideHeaderChrome } from './glide/chrome';
export type { GlideHeaderChrome } from './glide/chrome';
export type { TableOutline } from '@glideapps/glide-data-grid';
export {
  GLIDE_DEFAULT_ROW_HEIGHT,
  GLIDE_DEFAULT_HEADER_HEIGHT,
  GLIDE_DEFAULT_FONT_SIZE,
  glideRowCap,
  glideVerticalMetrics,
} from './glide/verticalMetrics';
export type { GlideHeightMode, GlideVerticalMetrics, GlideVerticalMetricsInput } from './glide/verticalMetrics';

/* Floating engine — layer-local positioning with measured probes. */
export {
  FloatingEngineProvider,
  useFloatingEngineMode,
  FLOATING_ENGINE_STORAGE_KEY,
  getFloatingLayer,
  useFloatingLayer,
  visibleViewportClientRect,
  measureFloatingSpace,
  clientRectToLocal,
  useFloatingSurface,
  createLocalPlatform,
  FloatingSurface,
  ViewportFrame,
  useViewportFrame,
  KeyboardViewportPage,
  useKeyboardViewport,
  useKeyboardReveal,
  measureKeyboardViewport,
  revealElementInViewport,
  isEditableElement,
} from './floating';
export type {
  FloatingEngineMode,
  FloatingEngineProviderProps,
  LocalRect,
  FloatingSpace,
  VisualViewportLike,
  VisibleViewportInput,
  ClientRectLike,
  FloatingAnchor,
  FloatingSide,
  FloatingSurfacePosition,
  LocalPlatformOptions,
  UseFloatingSurfaceOptions,
  FloatingSurfaceProps,
  ViewportFrameProps,
  UseViewportFrameResult,
  KeyboardViewportPageProps,
  KeyboardViewport,
  KeyboardViewportState,
  KeyboardViewportSource,
  UseKeyboardViewportOptions,
  UseKeyboardRevealOptions,
  KeyboardReveal,
  RevealOptions,
} from './floating';

/* Glide overlay coordinator — shared floating-engine seam. */
export { createGlideOverlayBridge, mountModalGridLayer, scrollPageToReveal } from './glide/overlayBridge';
export type { GlideOverlayBridge, GlideOverlayPlacement, GlideClientRect } from './glide/overlayBridge';
export { mountGlideEditorLayer } from './glide/editorLayer';
export type { GlideEditorLayerMount, MountGlideEditorLayerOptions } from './glide/editorLayer';
export { glideKeyboardBand, glideKeyboardRevealDelta, GLIDE_KEYBOARD_MARGIN_PX } from './glide/keyboardReveal';
export type { GlideKeyboardBand } from './glide/keyboardReveal';
