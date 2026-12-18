"use client";
export { default as DropdownMenu, ItemManagerDropdown, DropdownThemeContext, useDropdownTheme, getDropdownClasses, SubmenuContext, MenuHighlightContext, useMenuHighlight, MenuSearchContext, useMenuSearch, useItemSize } from './DropdownMenu';
export type { DropdownTheme, DropdownMenuProps, ItemManagerDropdownProps, MenuHighlightApi, MenuHighlightItem } from './DropdownMenu';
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
export { useTouchMode } from './useTouchMode';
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
  useCoarse,
  useCoarseScale,
  useCoarseSize,
  coarsePx,
} from './device';
export { PopoutWindowContext, usePopoutWindow, usePortalTarget, useCurrentDocument, useCurrentWindow } from './popout';
export { default as FloatingChrome } from './FloatingChrome';
export type { FloatingChromeProps, AnchorMode } from './FloatingChrome';
export { default as Tooltip } from './Tooltip';
export {
  ToolButton, Seg, SectionHeader, ContentRow, ChromeHeader, StructureControls,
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
export { GlideViewMenu } from './glide/ViewMenu';
export type { GlideViewMenuProps } from './glide/ViewMenu';
export { GlideColumnManagerDialog } from './glide/ColumnManager';
export type { GlideColumnManagerDialogProps } from './glide/ColumnManager';

/* Glide's published entry is `@gabriel/ui-kit/glide-controls` (the painted
   control cells). `src/glide` itself is source-only — importing the root must
   never pull the grid runtime (the host owns it). */

