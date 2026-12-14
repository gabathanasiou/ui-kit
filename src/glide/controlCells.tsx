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
import {
  ACTION_LANE,
  ACTION_LANE_GAP,
  CONTROL_LANE,
  GLYPH_LANE,
  PRESS_MS,
  actionFieldLaneGeometry,
  isActionFieldLaneHit,
  isControlHit,
  type ActionFieldPlacement,
  type ControlLane,
} from './controlGeometry';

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
    data: { kind: 'kit-picker', ...payload },
  } as KitPickerCell;
}

/* ── Glyph buttons ──────────────────────────────────────────────────────── */

export type KitGlyphIcon = 'trash' | 'plus' | 'chevron' | 'check' | 'info';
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
}

export type KitGlyphCell = CustomCell<KitGlyphCellData>;

export function kitGlyphCell(data: Omit<KitGlyphCellData, 'kind'>): KitGlyphCell {
  return {
    kind: GridCellKind.Custom,
    allowOverlay: false,
    readonly: true,
    glideRole: 'action' as GlideCellRole,
    copyData: data.label,
    data: { kind: 'kit-glyph', lane: GLYPH_LANE, ...data },
  } as KitGlyphCell;
}

export interface KitGlyphGroupCellData {
  kind: 'kit-glyph-group';
  /** Left-to-right buttons; the FIRST is the primary (Enter/Space fires it). */
  buttons: KitGlyphButton[];
  lane?: ControlLane;
}

export type KitGlyphGroupCell = CustomCell<KitGlyphGroupCellData>;

/** 2+ glyph buttons in one cell, split into equal lanes — one row-action
 *  column instead of one column per button. */
export function kitGlyphGroupCell(data: { buttons: KitGlyphButton[]; lane?: ControlLane }): KitGlyphGroupCell {
  return {
    kind: GridCellKind.Custom,
    allowOverlay: false,
    readonly: true,
    glideRole: 'action' as GlideCellRole,
    copyData: data.buttons.map(b => b.label).join(' / '),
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
  const { align, readonly = false, allowOverlay, role, span, cursor, themeOverride, action, lane, actionPlacement, ...payload } = opts;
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

/** The edited text of an action-field cell (for grid-host commit extraction). */
export function actionFieldCellText(cell: unknown): string | undefined {
  return isKitActionFieldCell(cell) ? cell.data.value : undefined;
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

/* One pixel in from the cell edge: the grid's damage repaint clips the outer
 * pixel (and the border line), so a fill painted over it would never clear —
 * the "stuck red rectangle border". */
const FILL_INSET = 1;

/** Fill the target rectangle, stopping at the cell's own 1px border line. */
function paintFill(ctx: CanvasRenderingContext2D, rect: Rect, color: string, alpha = 1): void {
  const width = rect.width - FILL_INSET * 2;
  const height = rect.height - FILL_INSET * 2;
  if (width <= 0 || height <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(rect.x + FILL_INSET, rect.y + FILL_INSET, width, height);
  ctx.restore();
}

/** A short neutral flash over the pressed rectangle. */
function paintPress(ctx: CanvasRenderingContext2D, rect: Rect, dark: boolean, amount: number): void {
  if (amount <= 0) return;
  paintFill(ctx, rect, dark ? '#ffffff' : '#000000', (dark ? 0.16 : 0.10) * amount);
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
  draw: (args, cell) => {
    const { ctx, rect, theme, hoverX } = args;
    const data = cell.data;
    const dark = isDark(theme);
    const lane = controlRect(rect, CONTROL_LANE);
    const bodyWidth = Math.max(0, rect.width - lane.width);
    const inLane = hoverX !== undefined && isControlHit(hoverX, rect.width, CONTROL_LANE);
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

    const iconSize = Math.max(10, Math.min(14, rect.height - 14));
    const cx = lane.x + lane.width / 2;
    const cy = rect.y + rect.height / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 2); // drawIcon's chevron points right; a picker points down
    drawIcon(ctx, 'chevron', -iconSize / 2, -iconSize / 2, iconSize, hoverLit ? theme.textDark : theme.textMedium);
    ctx.restore();

    if (hoverX !== undefined) args.overrideCursor?.(inLane ? 'pointer' : 'default');
  },
  onClick: ({ cell, posX, bounds, preventDefault, location }) => {
    if (!isControlHit(posX, bounds.width, CONTROL_LANE)) return undefined;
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
  draw: (args, cell) => {
    const { ctx, rect, theme, hoverX } = args;
    const data = cell.data;
    const dark = isDark(theme);
    const laneSpec = data.lane ?? 'full';
    const lane = controlRect(rect, laneSpec);
    const inLane = hoverX !== undefined && isControlHit(hoverX, rect.width, laneSpec);
    const hoverActive = (theme as { glideHoverMode?: string }).glideHoverMode !== 'none';
    // Action controls have no persistent selection fill; only a real hover
    // (when enabled) or the short press flash lights them.
    const lit = (inLane && hoverActive) || (args.highlighted && hoverActive);
    const flash = pressAmount(args.row, data.label, args.frameTime, args.requestAnimationFrame);

    if (lit) paintFill(ctx, lane, data.hoverBg ?? toneHoverBg(data.tone, theme, dark));
    paintPress(ctx, lane, dark, flash);

    const iconSize = Math.max(12, Math.min(16, rect.height - 12));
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
  onClick: ({ cell, posX, bounds, preventDefault, location }) => {
    const laneSpec = cell.data.lane ?? 'full';
    if (!isControlHit(posX, bounds.width, laneSpec)) return undefined;
    PRESSED.set(pressKey(location[1], cell.data.label), performance.now());
    cell.data.onActivate?.();
    // Exactly once: the same click must not also reach activation (Enter and
    // double-click go through the host's onCellActivated instead).
    preventDefault();
    return undefined;
  },
};

/* The lane's after-text position depends on the measured label width; draw
 * records it so `onClick` (which has no canvas context) hit-tests the exact
 * same rectangle. Keyed by row + accessible label (unique per row, same key
 * family as the press flash); draw runs before any click and refreshes it. */
const MEASURED_ACTION_LABELS = new Map<string, number>();

function actionLabelKey(row: number, label: string): string {
  return `${label}#${row}`;
}

const kitActionFieldRenderer: CustomRenderer<KitActionFieldCell> = {
  kind: GridCellKind.Custom,
  isMatch: isKitActionFieldCell,
  needsHover: true,
  needsHoverPosition: true,
  draw: (args, cell) => {
    const { ctx, rect, theme, hoverX } = args;
    const data = cell.data;
    const dark = isDark(theme);
    const action = data.action;
    const laneSpec = data.lane ?? ACTION_LANE;
    const placement = data.actionPlacement ?? 'trailing';
    const padding = theme.cellHorizontalPadding ?? 8;
    const painted = data.displayValue !== undefined ? data.displayValue : data.value;
    const text = painted || data.placeholder || '';
    const hoverActive = (theme as { glideHoverMode?: string }).glideHoverMode !== 'none';

    ctx.save();
    ctx.font = theme.baseFontFull;
    const textWidth = text ? ctx.measureText(text).width : 0;
    ctx.restore();

    if (action) {
      if (MEASURED_ACTION_LABELS.size > 600) MEASURED_ACTION_LABELS.clear();
      MEASURED_ACTION_LABELS.set(actionLabelKey(args.row, action.label), textWidth);
    }
    const geometry = action
      ? actionFieldLaneGeometry(rect.width, laneSpec, placement, textWidth, { padding, gap: ACTION_LANE_GAP })
      : { laneStart: rect.width, laneWidth: 0, bodyWidth: rect.width };
    const bodyWidth = geometry.bodyWidth;
    const lane: Rect = { x: rect.x + geometry.laneStart, y: rect.y, width: geometry.laneWidth, height: rect.height };
    const inLane = !!action && hoverX !== undefined
      && isActionFieldLaneHit(hoverX, rect.width, laneSpec, placement, textWidth, { padding, gap: ACTION_LANE_GAP });
    const flash = action ? pressAmount(args.row, action.label, args.frameTime, args.requestAnimationFrame) : 0;

    // The value keeps the same metrics/padding/alignment as the plain text
    // cell, clipped before the action lane so long text never sits under it.
    if (bodyWidth > 0) {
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
        text,
        cell.contentAlign,
      );
      ctx.restore();
    }

    if (!action) return;

    const lit = (inLane && hoverActive) || (args.highlighted && hoverActive);
    if (lit) paintFill(ctx, lane, action.hoverBg ?? toneHoverBg(action.tone, theme, dark));
    paintPress(ctx, lane, dark, flash);

    // ALWAYS paint the glyph (quiet at rest, stronger when hovered/selected):
    // an essential action is never hover-only and cannot vanish on keyboard
    // focus, selection or span repaint.
    const iconSize = Math.max(10, Math.min(14, rect.height - 14));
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
    const laneSpec = data.lane ?? ACTION_LANE;
    const placement = data.actionPlacement ?? 'trailing';
    const measured = MEASURED_ACTION_LABELS.get(actionLabelKey(location[1], action.label));
    const hit = measured === undefined
      ? isControlHit(posX, bounds.width, laneSpec)
      : isActionFieldLaneHit(posX, bounds.width, laneSpec, placement, measured, {
        padding: theme.cellHorizontalPadding ?? 8,
        gap: ACTION_LANE_GAP,
      });
    if (!hit) return undefined;
    PRESSED.set(pressKey(location[1], action.label), performance.now());
    action.onActivate?.();
    // Only the lane owns this click; a body click keeps normal cell selection
    // and editing (double-click/Enter/type-to-edit).
    preventDefault();
    return undefined;
  },
};

const kitGlyphGroupRenderer: CustomRenderer<KitGlyphGroupCell> = {
  kind: GridCellKind.Custom,
  isMatch: isKitGlyphGroupCell,
  needsHover: true,
  needsHoverPosition: true,
  draw: (args, cell) => {
    const { ctx, rect, theme, hoverX } = args;
    const data = cell.data;
    const dark = isDark(theme);
    const laneSpec = data.lane ?? 'full';
    const lane = controlRect(rect, laneSpec);
    const count = Math.max(1, data.buttons.length);
    const hoverActive = (theme as { glideHoverMode?: string }).glideHoverMode !== 'none';
    // `hoverX` is CELL-LOCAL; the lane is canvas-absolute. Compare in cell space.
    const hovered = segmentIndex(laneStart(rect.width, laneSpec), lane.width, count, hoverX);

    data.buttons.forEach((button, index) => {
      const segment = segmentRect(lane, count, index);
      const flash = pressAmount(args.row, button.label, args.frameTime, args.requestAnimationFrame);
      const lit = hoverActive && (index === hovered || (args.highlighted && index === 0));
      if (lit) paintFill(ctx, segment, button.hoverBg ?? toneHoverBg(button.tone, theme, dark));
      paintPress(ctx, segment, dark, flash);
      const iconSize = Math.max(10, Math.min(16, Math.min(segment.width - 8, rect.height - 12)));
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
  onClick: ({ cell, posX, bounds, preventDefault, location }) => {
    const data = cell.data;
    const laneSpec = data.lane ?? 'full';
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
