import React, { useState } from 'react';
import { GridCellKind, type CustomCell, type CustomRenderer, type Theme } from '@glideapps/glide-data-grid';
import { MorphActionField } from '../MorphActionField';
import { MorphSearchField } from '../MorphSearchField';
import { useKitTheme } from '../ThemeScope';
import { isDark, roundRect, drawIcon } from './paint';
import type { GlideCellRole } from './roles';

/**
 * Custom Glide cells drawn by the kit.
 *
 * Two things a plain Glide cell cannot express:
 *  - a BADGE/PILL (a drawn status label with its own colours);
 *  - a FIELD cell: one click opens a REAL kit morph control — `SearchMenu`-style
 *    search or a create/text box (`MorphSearchField` / `MorphActionField`) —
 *    in Glide's overlay editor. The animation is the kit's; the cell is only
 *    the closed trigger face.
 *
 * Painted action buttons live in `controlCells.tsx` (`kitGlyphCell` /
 * `kitGlyphGroupCell`); there is no DOM cell overlay.
 *
 * All are `GridCellKind.Custom` cells resolved by `customRenderers` on the
 * DataEditor. Clicks are hit-tested by Glide and dispatched to the renderer,
 * so the cells keep working while the grid scrolls and recycles.
 */

export type KitButtonIcon = 'plus' | 'trash' | 'chevron' | 'check' | 'search';
export type KitButtonVariant = 'primary' | 'subtle' | 'outline' | 'danger';

export interface KitBadgeCellData {
  kind: 'kit-badge';
  label: string;
  /** Tailwind-ish tone names the renderer knows how to paint. */
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
  /** Roadmap 463: opt-in inert cell. */
  selectable?: boolean;
}

export type KitBadgeCell = CustomCell<KitBadgeCellData>;

export function kitBadgeCell(data: Omit<KitBadgeCellData, 'kind'>): KitBadgeCell {
  const payload: KitBadgeCellData = { kind: 'kit-badge', ...data };
  return {
    kind: GridCellKind.Custom,
    allowOverlay: false,
    readonly: true,
    glideRole: 'read-only' as GlideCellRole,
    copyData: payload.label,
    cursor: 'default',
    ...(payload.selectable !== undefined ? { selectable: payload.selectable } : {}),
    data: payload,
  } as KitBadgeCell;
}

export interface KitFieldCellData {
  kind: 'kit-field';
  /** `search` = one click opens the kit MorphSearchField (the filter face);
   *  `action` = one click opens MorphActionField (the create/text-box face). */
  mode: 'search' | 'action';
  /** The closed trigger's label — what the cell shows and what the morph
   *  button reads before it expands. */
  label: string;
  /** Current value (a committed search term / created text). */
  value?: string;
  icon?: KitButtonIcon;
  variant?: KitButtonVariant;
  placeholder?: string;
  /** Fired with the submitted text. */
  onSubmit?: (value: string) => void;
  /** Roadmap 463: opt-in inert cell. */
  selectable?: boolean;
}

export type KitFieldCell = CustomCell<KitFieldCellData>;

/** A button-face cell whose ONE click opens a real kit field (morph search or
 *  create/text box) in Glide's overlay editor. */
export function kitFieldCell(data: Omit<KitFieldCellData, 'kind'>): KitFieldCell {
  const payload: KitFieldCellData = { kind: 'kit-field', ...data };
  return {
    kind: GridCellKind.Custom,
    allowOverlay: true,
    readonly: false,
    glideRole: 'editable' as GlideCellRole,
    copyData: payload.value || payload.label,
    ...(payload.selectable !== undefined ? { selectable: payload.selectable } : {}),
    // Glide's per-cell activation switch: one click opens the overlay editor,
    // which is where the kit control mounts.
    activationBehaviorOverride: 'single-click',
    data: payload,
  } as KitFieldCell;
}

const BADGE_TONES: Record<NonNullable<KitBadgeCellData['tone']>, { bg: string; fg: string }> = {
  neutral: { bg: 'rgba(113, 113, 122, 0.16)', fg: '#52525b' },
  accent: { bg: 'rgba(37, 99, 235, 0.14)', fg: '#1d4ed8' },
  success: { bg: 'rgba(5, 150, 105, 0.14)', fg: '#047857' },
  warning: { bg: 'rgba(217, 119, 6, 0.16)', fg: '#b45309' },
  danger: { bg: 'rgba(220, 38, 38, 0.14)', fg: '#b91c1c' },
};

const DARK_BADGE_TONES: Record<NonNullable<KitBadgeCellData['tone']>, { bg: string; fg: string }> = {
  neutral: { bg: 'rgba(161, 161, 170, 0.18)', fg: '#d4d4d8' },
  accent: { bg: 'rgba(96, 165, 250, 0.2)', fg: '#bfdbfe' },
  success: { bg: 'rgba(52, 211, 153, 0.2)', fg: '#a7f3d0' },
  warning: { bg: 'rgba(251, 191, 36, 0.2)', fg: '#fde68a' },
  danger: { bg: 'rgba(248, 113, 113, 0.2)', fg: '#fecaca' },
};

/** Canvas theme dark/light discriminator (shared by every painted cell kind). */
export { isDark, roundRect, drawIcon } from './paint';

interface FaceOptions {
  label: string;
  icon?: KitButtonIcon;
  variant?: KitButtonVariant;
  disabled?: boolean;
  hoverAmount: number;
  highlighted: boolean;
}

/** Painted button-face box inside a cell rect — shared by draw and the
 *  touch-handle control-rect hook so the face owns exactly what it paints. */
function faceGeometry(rect: { x: number; y: number; width: number; height: number }): {
  boxX: number; boxY: number; boxW: number; boxH: number;
} {
  const boxH = Math.max(14, rect.height - 8);
  return {
    boxX: rect.x + 4,
    boxY: rect.y + (rect.height - boxH) / 2,
    boxW: rect.width - 8,
    boxH,
  };
}

/** Paints a kit-button face inside a cell rect. Shared by the button and field
 *  cells so both look identical at rest. */
function drawFace(ctx: CanvasRenderingContext2D, rect: { x: number; y: number; width: number; height: number }, theme: Theme, opts: FaceOptions): void {
  const dark = isDark(theme);
  const variant = opts.variant ?? 'subtle';
  const { boxX, boxY, boxW, boxH } = faceGeometry(rect);
  if (boxW <= 0) return;

  let bg: string | null = null;
  let border: string | null = null;
  let fg = theme.textDark;
  if (variant === 'primary') {
    bg = theme.accentColor;
    fg = theme.accentFg;
  } else if (variant === 'outline') {
    border = theme.borderColor;
  } else if (variant === 'danger') {
    fg = dark ? '#fca5a5' : '#b91c1c';
    border = dark ? 'rgba(248, 113, 113, 0.4)' : 'rgba(220, 38, 38, 0.35)';
  } else {
    bg = theme.bgBubble;
  }

  ctx.save();
  ctx.globalAlpha = opts.disabled ? 0.45 : 1;
  roundRect(ctx, boxX, boxY, boxW, boxH, 6);
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fill();
  }
  if (opts.hoverAmount > 0 && !opts.disabled) {
    ctx.fillStyle = variant === 'primary' ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.06)';
    ctx.globalAlpha *= Math.min(1, opts.hoverAmount);
    ctx.fill();
  }
  // A kit button has no canvas hover animation, so focus/selection is the only
  // other state we can paint: a faint ring, never a fake CSS hover.
  if (opts.highlighted && !opts.disabled) {
    ctx.strokeStyle = theme.accentColor;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  const themeFont = (theme as { glideMetaFontSize?: number }).glideMetaFontSize;
  const fontSize = Math.max(10, Math.min(themeFont ?? 12, boxH - 8));
  ctx.font = `600 ${fontSize}px ${theme.fontFamily}`;
  ctx.textBaseline = 'middle';
  const iconSize = Math.min((theme as { glideGlyphSize?: number }).glideGlyphSize ?? 14, boxH - 6);
  const gap = 5;
  const textW = ctx.measureText(opts.label).width;
  const totalW = textW + (opts.icon ? iconSize + gap : 0);
  let x = boxX + Math.max(6, (boxW - totalW) / 2);
  const cy = boxY + boxH / 2;
  if (opts.icon) {
    drawIcon(ctx, opts.icon, x, cy - iconSize / 2, iconSize, fg);
    x += iconSize + gap;
  }
  ctx.fillStyle = fg;
  ctx.textAlign = 'left';
  ctx.fillText(opts.label, x, cy);
  ctx.restore();
}

/** The overlay editor behind a field cell: the REAL kit morph control, already
 *  expanded. Glide opens it in one click because the cell opts into
 *  single-click activation. */
const KitFieldEditor: React.FC<any> = ({ value, onFinishedEditing }) => {
  const data = value?.data as KitFieldCellData | undefined;
  const kit = useKitTheme();
  const [text, setText] = useState(data?.value ?? '');
  if (!data) return null;
  const finish = (next: string | undefined) => {
    if (next !== undefined) data.onSubmit?.(next);
    onFinishedEditing(next === undefined ? undefined : value);
  };
  const common = {
    value: text,
    onChange: setText,
    triggerLabel: data.label,
    placeholder: data.placeholder ?? (data.mode === 'search' ? 'Search…' : 'Type…'),
    autoFocus: true,
    theme: kit?.mode ?? 'light',
    onCancel: () => finish(undefined),
    cancelOnEscape: true,
    cancelOnOutside: true,
  } as const;
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
      {data.mode === 'search' ? (
        <MorphSearchField {...common} onSubmit={v => finish(v)} expandedWidth={260} />
      ) : (
        <MorphActionField {...common} variant={data.variant === 'danger' ? 'outline' : data.variant ?? 'primary'} triggerIcon={undefined} clearOnSubmit={false} onSubmit={v => finish(v)} />
      )}
    </div>
  );
};

function baseRenderer<T extends CustomCell<{ kind: string }>>(kind: string, draw: CustomRenderer<T>['draw']): CustomRenderer<T> {
  return {
    kind: GridCellKind.Custom,
    isMatch: (cell): cell is T => (cell.data as { kind?: string } | undefined)?.kind === kind,
    draw,
    needsHover: true,
  };
}

const kitBadgeRenderer: CustomRenderer<KitBadgeCell> = {
  kind: GridCellKind.Custom,
  isMatch: (cell): cell is KitBadgeCell => (cell.data as KitBadgeCellData | undefined)?.kind === 'kit-badge',
  draw: ({ ctx, rect, theme }, cell) => {
    const tone = (cell.data.tone ?? 'neutral') as NonNullable<KitBadgeCellData['tone']>;
    const palette = isDark(theme) ? DARK_BADGE_TONES[tone] : BADGE_TONES[tone];
    const fontSize = Math.max(10, Math.min((theme as { glideSmallFontSize?: number }).glideSmallFontSize ?? 11, rect.height - 10));
    ctx.save();
    ctx.font = `600 ${fontSize}px ${theme.fontFamily}`;
    const textW = ctx.measureText(cell.data.label).width;
    const padX = 7;
    const boxW = Math.min(rect.width - 8, textW + padX * 2);
    const boxH = Math.min(rect.height - 8, fontSize + 8);
    const boxX = rect.x + (rect.width - boxW) / 2;
    const boxY = rect.y + (rect.height - boxH) / 2;
    roundRect(ctx, boxX, boxY, boxW, boxH, boxH / 2);
    ctx.fillStyle = palette.bg;
    ctx.fill();
    ctx.fillStyle = palette.fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cell.data.label, rect.x + rect.width / 2, boxY + boxH / 2);
    ctx.restore();
  },
};

const kitFieldRenderer: CustomRenderer<KitFieldCell> = {
  ...baseRenderer<KitFieldCell>('kit-field', (args, cell) => {
    drawFace(args.ctx, args.rect, args.theme, {
      label: cell.data.value ? `${cell.data.label}: ${cell.data.value}` : cell.data.label,
      icon: cell.data.icon ?? (cell.data.mode === 'search' ? 'search' : 'plus'),
      variant: cell.data.variant ?? (cell.data.mode === 'action' ? 'primary' : 'subtle'),
      hoverAmount: args.hoverAmount,
      highlighted: args.highlighted,
    });
  }),
  getControlRects: (_cell, bounds) => {
    if (!(bounds.width > 0) || !(bounds.height > 0)) return [];
    const { boxX, boxY, boxW, boxH } = faceGeometry(bounds);
    return boxW > 0 && boxH > 0
      ? [{ x: boxX, y: boxY, width: boxW, height: boxH }]
      : [];
  },
  provideEditor: () => ({ editor: KitFieldEditor, disablePadding: true, styleOverride: { overflow: 'visible' } }),
};

/** The renderer list `GlideSheet` always registers. */
export const kitCellRenderers: readonly CustomRenderer<any>[] = [
  kitBadgeRenderer as CustomRenderer<any>,
  kitFieldRenderer as CustomRenderer<any>,
];

/** Alias kept for hosts that prefer the upper-case constant. */
export const KIT_GLIDE_RENDERERS = kitCellRenderers;
