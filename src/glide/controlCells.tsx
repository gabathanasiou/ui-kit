import React from 'react';
import {
  GridCellKind,
  drawTextCell,
  type CustomCell,
  type CustomRenderer,
  type Item,
  type Theme,
} from '@glideapps/glide-data-grid';
import { drawIcon, isDark } from './paint';
import type { GlideCellRole } from './roles';
import type { GlideCellActionFocus } from './actionFocus';
import {
  ACTION_LANE,
  ACTION_LANE_GAP,
  CONTROL_LANE,
  GLYPH_LANE,
  PRESS_MS,
  actionFieldLaneGeometry,
  isActionFieldLaneHit,
  isControlHit,
  resolveControlLane,
  type ActionFieldPlacement,
  type ControlLane,
} from './controlGeometry';

function themedGlyph(theme: Theme, fallback: number): number {
  return (theme as { glideGlyphSize?: number }).glideGlyphSize ?? fallback;
}

/**
 * Canvas-native CONTROL cells — affordances painted, hit-tested and focused
 * exactly like the cell itself (no `domCells`, no DOM box).
 *
 *  - `kitPickerCell` — a value with a 24px chevron lane. The lane opens the
 *    SAME overlay `PickerField` a double-click does; the body only selects.
 *  - `kitGlyphCell` — a trash/plus/chevron/check button. Lane-only hover, a
 *    ~90ms painted press flash, `pointer` over the lane.
 *  - `kitGlyphGroupCell` — 2+ glyph buttons inside ONE cell (split lanes), so
 *    row actions do not need a column each.
 *
 * The hover fill is the WHOLE target rectangle (never an inset pill) and its
 * colour is configurable (`hoverBg`, painted as given — pass a translucent
 * tint); the default is the tone's wash. Glide gives custom renderers the
 * pointer position (`needsHoverPosition` → `hoverX/hoverY`), the click with
 * cell-local coordinates (`onClick`), and a per-frame repaint request
 * (`requestAnimationFrame`). The grid keeps owning selection, keyboard
 * navigation, copy/paste and the focus rectangle.
 *
 * The picker's editor is the column's existing `select` editor
 * (`createGlideCellEditor` → `PickerField`); pair a picker column with an
 * `editors`/`getEditor` entry. Glyph cells are read-only and fire through the
 * host's `onCellActivated` (Enter/Space → the FIRST button) or their click.
 */

/* ── Picker ─────────────────────────────────────────────────────────────── */

export interface KitPickerCellData {
  kind: 'kit-picker';
  /** Painted value (what the cell shows). */
  value: string;
  /** Accessible name / ARIA mirror. Also the press-flash key — keep it unique
   *  per row ("Cast for scene 3"). */
  label?: string;
  /** Painted when `value` is empty. */
  placeholder?: string;
  /** What the overlay PickerField seeds with when it differs from the painted
   *  value (an id-keyed picker whose cell shows a name). */
  seedValue?: string;
  /** Chevron-lane hover fill (painted as given; use a translucent tint). */
  hoverBg?: string;
  /** Single click on the chevron lane (the host opens the overlay editor). */
  onOpen?: () => void;
  /** Roadmap 463: opt-in inert cell. */
  selectable?: boolean;
}

export type KitPickerCell = CustomCell<KitPickerCellData>;

export function kitPickerCell(data: Omit<KitPickerCellData, 'kind'> & { align?: 'left' | 'center' | 'right' }): KitPickerCell {
  const { align, ...payload } = data;
  return {
    kind: GridCellKind.Custom,
    allowOverlay: true,
    readonly: false,
    glideRole: 'editable' as GlideCellRole,
    copyData: payload.label ?? payload.value,
    contentAlign: align,
    ...(payload.selectable !== undefined ? { selectable: payload.selectable } : {}),
    data: { kind: 'kit-picker', ...payload },
  } as KitPickerCell;
}

/* ── Glyph buttons ──────────────────────────────────────────────────────── */

export const KIT_GLYPH_ICONS = ['trash', 'plus', 'chevron', 'check', 'x', 'info', 'lock', 'unlock'] as const;
export type KitGlyphIcon = (typeof KIT_GLYPH_ICONS)[number];
export type KitGlyphTone = 'neutral' | 'danger' | 'accent';

export interface KitGlyphButton {
  icon: KitGlyphIcon;
  /** Accessible name; unique per row (the press-flash key). */
  label: string;
  tone?: KitGlyphTone;
  /** Hover fill for this button's rectangle, painted as given. Pass a
   *  translucent tint (`rgba(…)`); the default is the tone's wash. */
  hoverBg?: string;
  onActivate?: () => void;
}

export interface KitGlyphCellData extends KitGlyphButton {
  kind: 'kit-glyph';
  /** Target strip: `'full'` (default — the whole cell is the button) or a
   *  pixel width at the cell's right edge (a chevron inside a field cell). */
  lane?: ControlLane;
  /** Roadmap 463: opt-in inert cell (disables the painted control). */
  selectable?: boolean;
  /** Host-stamped keyboard focus state (transient render data; see
   *  `withGlideActionFocus`). */
  actionFocus?: GlideCellActionFocus;
}

export type KitGlyphCell = CustomCell<KitGlyphCellData>;

export function kitGlyphCell(data: Omit<KitGlyphCellData, 'kind'>): KitGlyphCell {
  return {
    kind: GridCellKind.Custom,
    allowOverlay: false,
    readonly: true,
    glideRole: 'action' as GlideCellRole,
    copyData: data.label,
    ...(data.selectable !== undefined ? { selectable: data.selectable } : {}),
    data: { kind: 'kit-glyph', lane: GLYPH_LANE, ...data },
  } as KitGlyphCell;
}

export interface KitGlyphGroupCellData {
  kind: 'kit-glyph-group';
  /** Left-to-right buttons; the FIRST is the primary (Enter/Space fires the
   *  active one — primary until Left/Right moves focus inside the cell). */
  buttons: KitGlyphButton[];
  lane?: ControlLane;
  /** Roadmap 463: opt-in inert cell (disables every painted button). */
  selectable?: boolean;
  /** Host-stamped keyboard focus state (transient render data; see
   *  `withGlideActionFocus`). */
  actionFocus?: GlideCellActionFocus;
}

export type KitGlyphGroupCell = CustomCell<KitGlyphGroupCellData>;

/** 2+ glyph buttons in one cell, split into equal lanes — one row-action
 *  column instead of one column per button. */
export function kitGlyphGroupCell(data: { buttons: KitGlyphButton[]; lane?: ControlLane; selectable?: boolean }): KitGlyphGroupCell {
  return {
    kind: GridCellKind.Custom,
    allowOverlay: false,
    readonly: true,
    glideRole: 'action' as GlideCellRole,
    copyData: data.buttons.map(b => b.label).join(' / '),
    ...(data.selectable !== undefined ? { selectable: data.selectable } : {}),
    data: { kind: 'kit-glyph-group', lane: GLYPH_LANE, ...data },
  } as KitGlyphGroupCell;
}

/* ── Value/text + in-cell action lane (roadmap 416) ─────────────────────── */

export interface KitActionFieldCellData {
  kind: 'kit-action-field';
  /** Stored value (edited/copied; never includes the action lane). */
  value: string;
  /** Painted text when it differs from the stored value. */
  displayValue?: string;
  placeholder?: string;
  /** The ONE trailing action (info/details, …); absent = plain text cell. */
  action?: KitGlyphButton;
  /** Lane width (default `ACTION_LANE`). */
  lane?: ControlLane;
  /** Lane placement: `trailing` (right edge, editable rows) or `after-text`
   *  (immediately after the label — structural heading spans). Defaults to
   *  `after-text` for `role: 'structural'`, otherwise `trailing`. */
  actionPlacement?: ActionFieldPlacement;
}

export type KitActionFieldCell = CustomCell<KitActionFieldCellData>;

export interface KitActionFieldCellOptions {
  value: string;
  displayValue?: string;
  placeholder?: string;
  align?: 'left' | 'center' | 'right';
  readonly?: boolean;
  allowOverlay?: boolean;
  /** Explicit semantic role (structural band heading, calculated, …). */
  role?: GlideCellRole;
  span?: readonly [number, number];
  cursor?: React.CSSProperties['cursor'];
  themeOverride?: { bgCell?: string; bgCellMedium?: string; textDark?: string; textMedium?: string; textLight?: string };
  action?: KitGlyphButton;
  lane?: ControlLane;
  /** Override the default placement (`after-text` for structural headings,
   *  `trailing` otherwise). */
  actionPlacement?: ActionFieldPlacement;
  /** Roadmap 463: opt-in inert cell (display only, disables action/edit). */
  selectable?: boolean;
}

/**
 * A text/value cell with ONE painted action glyph in a trailing lane (the
 * info/details pattern — roadmap 416). The lane is a hover hit-test, never a
 * second column and never clipboard data: `copyData`/`value` hold only the
 * text. The glyph is ALWAYS painted (quiet at rest, emphasised on hover /
 * selection) so the action stays discoverable on touch and never vanishes
 * under keyboard focus or span repaint. An editable host pairs this custom
 * cell with its text editor (typing/double-click/Enter keep editing the text).
 */
export function kitActionFieldCell(opts: KitActionFieldCellOptions): KitActionFieldCell {
  const { align, readonly = false, allowOverlay, role, span, cursor, themeOverride, action, lane, actionPlacement, selectable, ...payload } = opts;
  // Structural heading spans keep the glyph beside the label (`after-text`);
  // editable/plain rows use the standard trailing lane.
  const placement: ActionFieldPlacement = actionPlacement ?? (role === 'structural' ? 'after-text' : 'trailing');
  return {
    kind: GridCellKind.Custom,
    allowOverlay: allowOverlay ?? !readonly,
    readonly,
    copyData: payload.value,
    contentAlign: align,
    cursor,
    themeOverride,
    ...(span ? { span } : {}),
    ...(role ? { glideRole: role } : {}),
    ...(selectable !== undefined ? { selectable } : {}),
    ...(action ? { glideActionLabel: action.label } as object : {}),
    data: {
      kind: 'kit-action-field',
      value: payload.value,
      ...(payload.displayValue !== undefined ? { displayValue: payload.displayValue } : {}),
      ...(payload.placeholder !== undefined ? { placeholder: payload.placeholder } : {}),
      ...(action ? { action } : {}),
      lane: lane ?? ACTION_LANE,
      actionPlacement: placement,
    },
  } as KitActionFieldCell;
}

export function isKitActionFieldCell(cell: unknown): cell is KitActionFieldCell {
  return (cell as { data?: { kind?: string } } | null | undefined)?.data?.kind === 'kit-action-field';
}

/** Wrap an action-field cell's action so the host can select its cell before
 *  opening the details modal (the shared "select then act" contract). */
export function wrapActionFieldActivation<T extends KitActionFieldCell>(cell: T, beforeActivate: () => void): T {
  const action = cell.data.action;
  if (!action) return cell;
  return {
    ...cell,
    data: {
      ...cell.data,
      action: {
        ...action,
        onActivate: () => {
          beforeActivate();
          action.onActivate?.();
        },
      },
    },
  } as T;
}

/** Wrap every glyph-group button so the host can sync its active action (and
 *  select its cell) BEFORE the segment's own `onActivate` runs. The pointer
 *  click still activates exactly once; hover never calls it. */
export function wrapGlyphGroupActivation<T extends KitGlyphGroupCell>(
  cell: T,
  beforeActivate: (index: number, button: KitGlyphButton) => void,
): T {
  const buttons = cell.data.buttons.map((button, index) => ({
    ...button,
    onActivate: () => {
      beforeActivate(index, button);
      button.onActivate?.();
    },
  }));
  return { ...cell, data: { ...cell.data, buttons } } as T;
}

/** The edited text of an action-field cell (for grid-host commit extraction). */
export function actionFieldCellText(cell: unknown): string | undefined {
  return isKitActionFieldCell(cell) ? cell.data.value : undefined;
}

/** A cleared action-field cell (Delete/Backspace): empty value/display/copy,
 *  keeping the action payload, lane and placement intact. */
export function clearActionFieldCell<T extends KitActionFieldCell>(cell: T): T {
  return {
    ...cell,
    copyData: '',
    data: {
      ...cell.data,
      value: '',
      displayValue: '',
    },
  } as T;
}

/* ── Cell guards (the host resolves a cell by kind) ─────────────────────── */

type ControlKind = 'kit-picker' | 'kit-glyph' | 'kit-glyph-group';

function controlKind(cell: unknown): ControlKind | undefined {
  const kind = (cell as { data?: { kind?: string } } | null | undefined)?.data?.kind;
  return kind === 'kit-picker' || kind === 'kit-glyph' || kind === 'kit-glyph-group' ? kind : undefined;
}

export function isKitPickerCell(cell: unknown): cell is KitPickerCell {
  return controlKind(cell) === 'kit-picker';
}

export function isKitGlyphCell(cell: unknown): cell is KitGlyphCell {
  return controlKind(cell) === 'kit-glyph';
}

export function isKitGlyphGroupCell(cell: unknown): cell is KitGlyphGroupCell {
  return controlKind(cell) === 'kit-glyph-group';
}

/** True for any painted control cell (the host schedules its press repaint). */
export function isControlCell(cell: unknown): boolean {
  return controlKind(cell) !== undefined;
}

/* ── Painted press flash ────────────────────────────────────────────────── */

/* Keyed by row + accessible label: `onClick` receives Glide's RAW location
 * (the row-marker column is included), while `draw` gets the data column, so
 * the column index cannot be part of a shared key. Labels are row actions. */
const PRESSED = new Map<string, number>();

function pressKey(row: number, label: string | undefined): string {
  return `${label ?? ''}#${row}`;
}

/** Start the ~90ms press flash for a control cell (the keyboard activation
 *  path; pointer clicks record it inside the renderer's `onClick`). */
export function pressControlCell(cell: Item, label?: string): void {
  PRESSED.set(pressKey(cell[1], label), performance.now());
}

/** 1 → 0 across the flash, 0 when idle. Requests the next frame while live. */
function pressAmount(row: number, label: string | undefined, frameTime: number, requestAnimationFrame: () => void): number {
  const key = pressKey(row, label);
  const at = PRESSED.get(key);
  if (at === undefined) return 0;
  const elapsed = frameTime - at;
  if (elapsed >= PRESS_MS || elapsed < -1000) {
    PRESSED.delete(key);
    return 0;
  }
  requestAnimationFrame();
  return 1 - Math.max(0, elapsed) / PRESS_MS;
}

/* ── Shared paint ───────────────────────────────────────────────────────── */

type Rect = { x: number; y: number; width: number; height: number };

function controlRect(rect: Rect, lane: ControlLane): Rect {
  const width = lane === 'full' ? rect.width : Math.min(rect.width, Math.max(0, lane));
  return { x: rect.x + rect.width - width, y: rect.y, width, height: rect.height };
}

/** `#rrggbb` + alpha → `#rrggbbaa`; other colour syntaxes pass through. */
function withAlpha(color: string, alpha: number): string {
  if (/^#[0-9a-f]{6}$/i.test(color)) {
    return `${color}${Math.round(Math.max(0, Math.min(1, alpha)) * 255).toString(16).padStart(2, '0')}`;
  }
  return color;
}

/** The tone's default hover fill — a translucent tint over the whole cell. */
function toneHoverBg(tone: KitGlyphTone | undefined, theme: Theme, dark: boolean): string {
  if (tone === 'danger') return dark ? 'rgba(248,113,113,0.24)' : 'rgba(220,38,38,0.14)';
  if (tone === 'accent') return withAlpha(theme.accentColor, 0.14);
  return dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.055)';
}

/** Fill the target rectangle edge to edge. The grid's damage repaint restores
 *  the full painted cell and redraws its gridlines on top, so control fills
 *  need no inset and leave nothing behind when the pointer leaves. */
function paintFill(ctx: CanvasRenderingContext2D, rect: Rect, color: string, alpha = 1): void {
  if (rect.width <= 0 || rect.height <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
  ctx.restore();
}

/** A short neutral flash over the pressed rectangle. */
function paintPress(ctx: CanvasRenderingContext2D, rect: Rect, dark: boolean, amount: number): void {
  if (amount <= 0) return;
  paintFill(ctx, rect, dark ? '#ffffff' : '#000000', (dark ? 0.16 : 0.10) * amount);
}

/** Resolve a control cell's focus state: the host-stamped state wins when
 *  present (even `focused: false`); un-stamped hosts (direct renderer use)
 *  keep the legacy `args.highlighted` fallback. */
function cellFocusState(
  data: { actionFocus?: GlideCellActionFocus },
  highlighted: boolean | undefined,
): { focused: boolean; activeIndex: number } {
  if (data.actionFocus) return { focused: data.actionFocus.focused, activeIndex: data.actionFocus.activeIndex };
  return { focused: !!highlighted, activeIndex: 0 };
}

function glyphColor(tone: KitGlyphTone | undefined, theme: Theme, dark: boolean, hovered: boolean): string {
  if (tone === 'danger') return dark ? (hovered ? '#fca5a5' : '#f87171') : hovered ? '#b91c1c' : '#dc2626';
  if (tone === 'accent') return theme.accentColor;
  return hovered ? theme.textDark : theme.textMedium;
}

/** The hovered button index in a split lane, or -1 outside it. */
function segmentIndex(startX: number, laneWidth: number, count: number, localX: number | undefined): number {
  if (localX === undefined || count <= 0 || laneWidth <= 0) return -1;
  if (localX < startX || localX > startX + laneWidth) return -1;
  const width = laneWidth / count;
  if (width <= 0) return -1;
  return Math.min(count - 1, Math.max(0, Math.floor((localX - startX) / width)));
}

/** The control strip's left edge in CELL-LOCAL coordinates. */
function laneStart(width: number, lane: ControlLane): number {
  return lane === 'full' ? 0 : width - Math.min(width, Math.max(0, lane));
}

function segmentRect(lane: Rect, count: number, index: number): Rect {
  const width = lane.width / count;
  return { x: lane.x + width * index, y: lane.y, width, height: lane.height };
}

/* ── Renderers ──────────────────────────────────────────────────────────── */

const kitPickerRenderer: CustomRenderer<KitPickerCell> = {
  kind: GridCellKind.Custom,
  isMatch: isKitPickerCell,
  needsHover: true,
  needsHoverPosition: true,
  getControlRects: (_cell, bounds, theme) => bounds.width > 0 && bounds.height > 0
    ? [controlRect(bounds, resolveControlLane(undefined, CONTROL_LANE, theme))]
    : [],
  draw: (args, cell) => {
    const { ctx, rect, theme, hoverX } = args;
    const data = cell.data;
    const dark = isDark(theme);
    const laneSpec = resolveControlLane(undefined, CONTROL_LANE, theme);
    const lane = controlRect(rect, laneSpec);
    const bodyWidth = Math.max(0, rect.width - lane.width);
    const inLane = hoverX !== undefined && isControlHit(hoverX, rect.width, laneSpec);
    const hoverActive = (theme as { glideHoverMode?: string }).glideHoverMode !== 'none';
    const hoverLit = inLane && hoverActive;
    const flash = pressAmount(args.row, data.label, args.frameTime, args.requestAnimationFrame);

    // The value keeps Glide's own text metrics/padding/origin: the SAME
    // drawTextCell the text cell uses, clipped before the chevron lane.
    if (bodyWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(rect.x, rect.y, bodyWidth, rect.height);
      ctx.clip();
      const text = data.value || data.placeholder || '';
      drawTextCell(
        {
          ...args,
          rect: { ...rect, width: bodyWidth },
          // A placeholder is the grid's faint text, not the value colour.
          theme: data.value ? theme : { ...theme, textDark: theme.textLight },
        },
        text,
        cell.contentAlign,
      );
      ctx.restore();
    }

    if (hoverLit) paintFill(ctx, lane, data.hoverBg ?? toneHoverBg('neutral', theme, dark));
    paintPress(ctx, lane, dark, flash);

    const iconSize = Math.max(10, Math.min(themedGlyph(theme, 14), rect.height - 12));
    const cx = lane.x + lane.width / 2;
    const cy = rect.y + rect.height / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 2); // drawIcon's chevron points right; a picker points down
    drawIcon(ctx, 'chevron', -iconSize / 2, -iconSize / 2, iconSize, hoverLit ? theme.textDark : theme.textMedium);
    ctx.restore();

    if (hoverX !== undefined) args.overrideCursor?.(inLane ? 'pointer' : 'default');
  },
  onClick: ({ cell, posX, bounds, preventDefault, location, theme }) => {
    if (!isControlHit(posX, bounds.width, resolveControlLane(undefined, CONTROL_LANE, theme))) return undefined;
    PRESSED.set(pressKey(location[1], cell.data.label), performance.now());
    cell.data.onOpen?.();
    // The lane owns this click: never let it also activate the editor.
    preventDefault();
    return undefined;
  },
};

const kitGlyphRenderer: CustomRenderer<KitGlyphCell> = {
  kind: GridCellKind.Custom,
  isMatch: isKitGlyphCell,
  needsHover: true,
  needsHoverPosition: true,
  getControlRects: (cell, bounds, theme) => bounds.width > 0 && bounds.height > 0
    ? [controlRect(bounds, resolveControlLane(cell.data.lane ?? 'full', GLYPH_LANE, theme))]
    : [],
  draw: (args, cell) => {
    const { ctx, rect, theme, hoverX } = args;
    const data = cell.data;
    const dark = isDark(theme);
    const laneSpec = resolveControlLane(data.lane ?? 'full', GLYPH_LANE, theme);
    const lane = controlRect(rect, laneSpec);
    const inLane = hoverX !== undefined && isControlHit(hoverX, rect.width, laneSpec);
    const hoverActive = (theme as { glideHoverMode?: string }).glideHoverMode !== 'none';
    // Action controls have no persistent selection ring; hover (when enabled),
    // keyboard focus (stamped by the host / args.highlighted fallback) or the
    // short press flash lights them with the SAME tone wash as pointer hover
    // (plus the grid's existing cell focus outline) — no custom inner ring,
    // and focus stays visible under hoverMode none.
    const focus = cellFocusState(data, args.highlighted);
    const hovered = inLane && hoverActive;
    const lit = hovered || focus.focused;
    const flash = pressAmount(args.row, data.label, args.frameTime, args.requestAnimationFrame);

    if (lit) paintFill(ctx, lane, data.hoverBg ?? toneHoverBg(data.tone, theme, dark));
    paintPress(ctx, lane, dark, flash);

    const iconSize = Math.max(12, Math.min(Math.max(12, themedGlyph(theme, 16)), rect.height - 12));
    drawIcon(
      ctx,
      data.icon,
      lane.x + (lane.width - iconSize) / 2,
      rect.y + (rect.height - iconSize) / 2,
      iconSize,
      glyphColor(data.tone, theme, dark, lit),
    );

    if (hoverX !== undefined) args.overrideCursor?.(inLane ? 'pointer' : 'default');
  },
  onSelect: ({ preventDefault }) => {
    // Action controls get pressed feedback, never a persistent data rectangle.
    preventDefault();
  },
  onClick: ({ cell, posX, bounds, preventDefault, location, theme }) => {
    const laneSpec = resolveControlLane(cell.data.lane ?? 'full', GLYPH_LANE, theme);
    if (!isControlHit(posX, bounds.width, laneSpec)) return undefined;
    PRESSED.set(pressKey(location[1], cell.data.label), performance.now());
    cell.data.onActivate?.();
    // Exactly once: the same click must not also reach activation (Enter and
    // double-click go through the host's onCellActivated instead).
    preventDefault();
    return undefined;
  },
};

/* Shared measurement context for action-field click hit-testing: geometry is
 * recomputed from the cell + current theme (no process-global label cache, so
 * rename / column resize / font / zoom can never leave a stale lane). */
let actionMeasureCtx: CanvasRenderingContext2D | null | undefined;

function measureActionFieldText(theme: Theme & { baseFontFull?: string }, text: string): number {
  if (!text || typeof document === 'undefined') return 0;
  if (actionMeasureCtx === undefined) actionMeasureCtx = document.createElement('canvas').getContext('2d');
  if (!actionMeasureCtx) return 0;
  actionMeasureCtx.font = theme.baseFontFull ?? `${theme.baseFontStyle} ${theme.fontFamily}`;
  return actionMeasureCtx.measureText(text).width;
}

function actionFieldText(data: KitActionFieldCellData): string {
  const painted = data.displayValue !== undefined ? data.displayValue : data.value;
  return painted || data.placeholder || '';
}

/** Painted action lane rect (cell-local) from the same geometry helper the
 *  renderer draws and click-tests; also feeds touch-handle hit carving. */
function actionFieldControlRects(
  data: KitActionFieldCellData,
  bounds: Rect,
  theme: Theme & { baseFontFull?: string },
): Rect[] {
  if (!data.action || !(bounds.width > 0) || !(bounds.height > 0)) return [];
  const laneSpec = resolveControlLane(data.lane ?? ACTION_LANE, ACTION_LANE, theme);
  const placement = data.actionPlacement ?? 'trailing';
  const textWidth = placement === 'after-text' ? measureActionFieldText(theme, actionFieldText(data)) : 0;
  const geometry = actionFieldLaneGeometry(bounds.width, laneSpec, placement, textWidth, {
    padding: theme.cellHorizontalPadding ?? 8,
    gap: ACTION_LANE_GAP,
  });
  return geometry.laneWidth > 0
    ? [{ x: bounds.x + geometry.laneStart, y: bounds.y, width: geometry.laneWidth, height: bounds.height }]
    : [];
}

/** Ellipsize a painted action-field label so long text clips with `…` before
 *  the lane instead of cutting mid-word (geometry/hit-test unchanged). */
function fitActionFieldText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (!text || maxWidth <= 0) return '';
  if (ctx.measureText(text).width <= maxWidth) return text;
  const ellipsis = '…';
  if (ctx.measureText(ellipsis).width > maxWidth) return '';
  let lo = 0;
  let hi = text.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (ctx.measureText(`${text.slice(0, mid)}${ellipsis}`).width <= maxWidth) lo = mid;
    else hi = mid - 1;
  }
  return lo > 0 ? `${text.slice(0, lo).replace(/\s+$/, '')}${ellipsis}` : ellipsis;
}

const kitActionFieldRenderer: CustomRenderer<KitActionFieldCell> = {
  kind: GridCellKind.Custom,
  isMatch: isKitActionFieldCell,
  needsHover: true,
  needsHoverPosition: true,
  getControlRects: (cell, bounds, theme) => actionFieldControlRects(cell.data, bounds, theme),
  draw: (args, cell) => {
    const { ctx, rect, theme, hoverX } = args;
    const data = cell.data;
    const dark = isDark(theme);
    const action = data.action;
    const laneSpec = resolveControlLane(data.lane ?? ACTION_LANE, ACTION_LANE, theme);
    const placement = data.actionPlacement ?? 'trailing';
    const padding = theme.cellHorizontalPadding ?? 8;
    const painted = data.displayValue !== undefined ? data.displayValue : data.value;
    const text = actionFieldText(data);
    const hoverActive = (theme as { glideHoverMode?: string }).glideHoverMode !== 'none';

    // Measure once for the label (after-text lane geometry + ellipsis);
    // trailing lanes use the fixed right-edge lane geometry.
    let textWidth = 0;
    if (text) {
      ctx.save();
      ctx.font = theme.baseFontFull;
      textWidth = ctx.measureText(text).width;
      ctx.restore();
    }
    const geometry = action
      ? actionFieldLaneGeometry(rect.width, laneSpec, placement, placement === 'after-text' ? textWidth : 0, { padding, gap: ACTION_LANE_GAP })
      : { laneStart: rect.width, laneWidth: 0, bodyWidth: rect.width };
    const bodyWidth = geometry.bodyWidth;
    const lane: Rect = { x: rect.x + geometry.laneStart, y: rect.y, width: geometry.laneWidth, height: rect.height };
    const inLane = !!action && hoverX !== undefined
      && isActionFieldLaneHit(hoverX, rect.width, laneSpec, placement, placement === 'after-text' ? textWidth : 0, { padding, gap: ACTION_LANE_GAP });
    const flash = action ? pressAmount(args.row, action.label, args.frameTime, args.requestAnimationFrame) : 0;

    // The value keeps the same metrics/padding/alignment as the plain text
    // cell, clipped before the action lane so long text never sits under it.
    if (bodyWidth > 0) {
      const maxTextWidth = Math.max(0, bodyWidth - padding - ACTION_LANE_GAP);
      ctx.save();
      ctx.font = theme.baseFontFull;
      const fitted = fitActionFieldText(ctx, text, maxTextWidth);
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.rect(rect.x, rect.y, bodyWidth, rect.height);
      ctx.clip();
      drawTextCell(
        {
          ...args,
          rect: { ...rect, width: bodyWidth },
          theme: painted ? theme : { ...theme, textDark: theme.textLight },
        },
        fitted,
        cell.contentAlign,
      );
      ctx.restore();
    }

    if (!action) return;

    // Data-bearing action lanes keep their pre-existing hover/selection wash
    // only — no host-stamped per-action focus paint (action-only glyphs own
    // the keyboard focus wash).
    const lit = (inLane && hoverActive) || args.highlighted;
    if (lit) paintFill(ctx, lane, action.hoverBg ?? toneHoverBg(action.tone, theme, dark));
    paintPress(ctx, lane, dark, flash);

    // ALWAYS paint the glyph (quiet at rest, stronger when hovered/selected):
    // an essential action is never hover-only and cannot vanish on keyboard
    // focus, selection or span repaint.
    const iconSize = Math.max(10, Math.min(themedGlyph(theme, 14), rect.height - 12));
    const cx = lane.x + lane.width / 2;
    const cy = rect.y + rect.height / 2;
    ctx.save();
    ctx.translate(cx, cy);
    // drawIcon's chevron points right; a lane chevron points down. Other
    // icons (info ring, plus, trash, check) stay upright.
    if (action.icon === 'chevron') ctx.rotate(Math.PI / 2);
    drawIcon(
      ctx,
      action.icon,
      -iconSize / 2,
      -iconSize / 2,
      iconSize,
      glyphColor(action.tone, theme, dark, lit),
    );
    ctx.restore();

    if (hoverX !== undefined) args.overrideCursor?.(inLane ? 'pointer' : 'default');
  },
  onClick: ({ cell, posX, bounds, preventDefault, location, theme }) => {
    const data = cell.data;
    const action = data.action;
    if (!action) return undefined;
    const laneSpec = resolveControlLane(data.lane ?? ACTION_LANE, ACTION_LANE, theme);
    const placement = data.actionPlacement ?? 'trailing';
    const hit = placement === 'after-text'
      ? isActionFieldLaneHit(posX, bounds.width, laneSpec, placement, measureActionFieldText(theme, actionFieldText(data)), {
        padding: theme.cellHorizontalPadding ?? 8,
        gap: ACTION_LANE_GAP,
      })
      : isControlHit(posX, bounds.width, laneSpec);
    if (!hit) return undefined;
    PRESSED.set(pressKey(location[1], action.label), performance.now());
    action.onActivate?.();
    // Only the lane owns this click; a body click keeps normal cell selection
    // and editing (double-click/Enter/type-to-edit).
    preventDefault();
    return undefined;
  },
  onDelete: cell => clearActionFieldCell(cell),
};

const kitGlyphGroupRenderer: CustomRenderer<KitGlyphGroupCell> = {
  kind: GridCellKind.Custom,
  isMatch: isKitGlyphGroupCell,
  needsHover: true,
  needsHoverPosition: true,
  getControlRects: (cell, bounds, theme) => bounds.width > 0 && bounds.height > 0
    ? [controlRect(bounds, resolveControlLane(cell.data.lane ?? 'full', GLYPH_LANE, theme))]
    : [],
  draw: (args, cell) => {
    const { ctx, rect, theme, hoverX } = args;
    const data = cell.data;
    const dark = isDark(theme);
    const laneSpec = resolveControlLane(data.lane ?? 'full', GLYPH_LANE, theme);
    const lane = controlRect(rect, laneSpec);
    const count = Math.max(1, data.buttons.length);
    const hoverActive = (theme as { glideHoverMode?: string }).glideHoverMode !== 'none';
    // `hoverX` is CELL-LOCAL; the lane is canvas-absolute. Compare in cell space.
    const hovered = segmentIndex(laneStart(rect.width, laneSpec), lane.width, count, hoverX);
    const focus = cellFocusState(data, args.highlighted);
    const focusIndex = focus.focused
      ? Math.min(count - 1, Math.max(0, Math.floor(focus.activeIndex) || 0))
      : -1;

    data.buttons.forEach((button, index) => {
      const segment = segmentRect(lane, count, index);
      const flash = pressAmount(args.row, button.label, args.frameTime, args.requestAnimationFrame);
      const hoveredSegment = hoverActive && index === hovered;
      const focusedSegment = index === focusIndex;
      const lit = focusedSegment || hoveredSegment;
      // Keyboard focus on the active segment uses the same tone/hoverBg wash
      // as pointer hover (the grid's cell outline supplies focus framing; no
      // custom inner ring).
      if (lit) paintFill(ctx, segment, button.hoverBg ?? toneHoverBg(button.tone, theme, dark));
      paintPress(ctx, segment, dark, flash);
      const iconSize = Math.max(10, Math.min(Math.max(12, themedGlyph(theme, 16)), Math.min(segment.width - 8, rect.height - 12)));
      if (iconSize <= 0) return;
      drawIcon(
        ctx,
        button.icon,
        segment.x + (segment.width - iconSize) / 2,
        rect.y + (rect.height - iconSize) / 2,
        iconSize,
        glyphColor(button.tone, theme, dark, lit),
      );
    });

    if (hoverX !== undefined) args.overrideCursor?.(hovered >= 0 ? 'pointer' : 'default');
  },
  onSelect: ({ preventDefault }) => {
    preventDefault();
  },
  onClick: ({ cell, posX, bounds, preventDefault, location, theme }) => {
    const data = cell.data;
    const laneSpec = resolveControlLane(data.lane ?? 'full', GLYPH_LANE, theme);
    if (!isControlHit(posX, bounds.width, laneSpec)) return undefined;
    const startX = laneStart(bounds.width, laneSpec);
    const laneWidth = bounds.width - startX;
    const index = segmentIndex(startX, laneWidth, Math.max(1, data.buttons.length), posX);
    if (index < 0) return undefined;
    const button = data.buttons[index];
    PRESSED.set(pressKey(location[1], button.label), performance.now());
    button.onActivate?.();
    preventDefault();
    return undefined;
  },
};

/** The control renderers `GlideSheet` registers by default. */
export const controlCellRenderers: readonly CustomRenderer<any>[] = [
  kitPickerRenderer as CustomRenderer<any>,
  kitGlyphRenderer as CustomRenderer<any>,
  kitGlyphGroupRenderer as CustomRenderer<any>,
  kitActionFieldRenderer as CustomRenderer<any>,
];
