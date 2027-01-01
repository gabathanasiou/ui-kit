import type { Theme } from '@glideapps/glide-data-grid';

type CanvasRect = { x: number; y: number; width: number; height: number };

/**
 * Shared Glide cell annotations (RM-473): notes, validation, overrides and
 * links. Pure model + canvas lane geometry/paint — no host domain rules, no
 * persistence, no data edits. Hosts supply annotation objects per cell; the
 * shared UI prioritises errors, groups repeated identical warnings with counts
 * and exposes one accessible summary.
 */

export type GlideAnnotationKind = 'validation' | 'override' | 'link' | 'note';
export type GlideAnnotationSeverity = 'error' | 'warning' | 'info';

export interface GlideCellAnnotation {
  kind: GlideAnnotationKind;
  /** Defaults: validation → error, override → warning, link/note → info. */
  severity?: GlideAnnotationSeverity;
  /** Short accessible label (never colour-only). */
  label: string;
  /** Optional longer explanation / recovery text. */
  detail?: string;
  /** Repeated occurrences of the same annotation (default 1, >= 1). Zero or
   *  negative counts are ignored; non-finite counts fall back to 1. */
  count?: number;
}

export interface GlideAnnotationSummaryItem extends GlideCellAnnotation {
  severity: GlideAnnotationSeverity;
  kind: GlideAnnotationKind;
  count: number;
}

export interface GlideAnnotationSummary {
  /** Grouped, priority-ordered items (errors first). Empty when no visible
   *  annotation exists (empty labels / zero counts are dropped). */
  items: GlideAnnotationSummaryItem[];
  primary: GlideAnnotationSummaryItem | null;
  errorCount: number;
  warningCount: number;
  infoCount: number;
  /** Total occurrences across all grouped items. */
  totalCount: number;
  hasErrors: boolean;
  /** Accessible full sentence, e.g. "2 warnings · Unscheduled scenes (×2) — SC 60". */
  text: string;
  /** Compact visual summary, e.g. "Unscheduled scenes ×2 +1 more". */
  shortText: string;
}

export const GLIDE_ANNOTATION_KINDS: readonly GlideAnnotationKind[] = ['validation', 'override', 'link', 'note'];
export const GLIDE_ANNOTATION_SEVERITIES: readonly GlideAnnotationSeverity[] = ['error', 'warning', 'info'];

/** Reserved trailing lane (px) clipped off a text cell when it carries
 *  annotations. Kept equal to the action lane so labels/baselines stay aligned. */
export const GLIDE_ANNOTATION_LANE = 26;
/** Bottom-right band kept clear for Glide's fill handle (px at base height). */
export const GLIDE_ANNOTATION_FILL_GUARD = 8;

const DEFAULT_SEVERITY: Record<GlideAnnotationKind, GlideAnnotationSeverity> = {
  validation: 'error',
  override: 'warning',
  link: 'info',
  note: 'info',
};

const SEVERITY_RANK: Record<GlideAnnotationSeverity, number> = { error: 3, warning: 2, info: 1 };
const KIND_RANK: Record<GlideAnnotationKind, number> = { validation: 4, override: 3, link: 2, note: 1 };

export function glideAnnotationSeverity(
  annotation: Pick<GlideCellAnnotation, 'kind' | 'severity'>,
): GlideAnnotationSeverity {
  if (annotation.severity && GLIDE_ANNOTATION_SEVERITIES.includes(annotation.severity)) return annotation.severity;
  return DEFAULT_SEVERITY[annotation.kind] ?? 'info';
}

export function normalizeGlideAnnotationCount(count: number | undefined): number {
  if (count == null) return 1;
  if (!Number.isFinite(count)) return 1;
  const floor = Math.floor(count);
  return floor <= 0 ? 0 : floor;
}

/**
 * Normalise, group repeated identical annotations and sort by priority:
 * severity first (error > warning > info), then validation > override >
 * link > note, then original order. Labels are trimmed; blank labels and
 * zero-count entries are dropped.
 */
export function summarizeGlideAnnotations(
  input: readonly GlideCellAnnotation[] | null | undefined,
): GlideAnnotationSummary {
  const grouped: GlideAnnotationSummaryItem[] = [];
  const indexByKey = new Map<string, number>();
  for (const raw of input ?? []) {
    if (!raw) continue;
    const label = String(raw.label ?? '').trim();
    const count = normalizeGlideAnnotationCount(raw.count);
    if (!label || count <= 0) continue;
    const kind: GlideAnnotationKind = GLIDE_ANNOTATION_KINDS.includes(raw.kind) ? raw.kind : 'note';
    const severity = glideAnnotationSeverity({ kind, severity: raw.severity });
    const detail = raw.detail == null ? undefined : String(raw.detail).trim() || undefined;
    const key = `${kind}\u0000${severity}\u0000${label}\u0000${detail ?? ''}`;
    const at = indexByKey.get(key);
    if (at !== undefined) {
      grouped[at] = { ...grouped[at], count: grouped[at].count + count };
      continue;
    }
    indexByKey.set(key, grouped.length);
    grouped.push({ kind, severity, label, count, ...(detail ? { detail } : {}) });
  }
  grouped.sort((a, b) =>
    SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity]
    || KIND_RANK[b.kind] - KIND_RANK[a.kind]
    || a.label.localeCompare(b.label));

  let errorCount = 0;
  let warningCount = 0;
  let infoCount = 0;
  let totalCount = 0;
  for (const item of grouped) {
    totalCount += item.count;
    if (item.severity === 'error') errorCount += item.count;
    else if (item.severity === 'warning') warningCount += item.count;
    else infoCount += item.count;
  }
  const primary = grouped[0] ?? null;
  const parts: string[] = [];
  if (errorCount > 0) parts.push(`${errorCount} ${errorCount === 1 ? 'error' : 'errors'}`);
  if (warningCount > 0) parts.push(`${warningCount} ${warningCount === 1 ? 'warning' : 'warnings'}`);
  if (infoCount > 0) parts.push(`${infoCount} ${infoCount === 1 ? 'note' : 'notes'}`);
  const details = grouped.map(item => {
    const count = item.count > 1 ? ` (×${item.count})` : '';
    const detail = item.detail ? ` — ${item.detail}` : '';
    return `${item.label}${count}${detail}`;
  }).join('; ');
  const text = parts.length > 0 ? `${parts.join(', ')}${details ? ` · ${details}` : ''}` : '';
  const head = primary
    ? `${primary.label}${primary.count > 1 ? ` ×${primary.count}` : ''}`
    : '';
  const extra = grouped.length > 1 ? ` +${grouped.length - 1} more` : '';
  return {
    items: grouped,
    primary,
    errorCount,
    warningCount,
    infoCount,
    totalCount,
    hasErrors: errorCount > 0,
    text,
    shortText: `${head}${extra}`.trim(),
  };
}

/** Compact canvas badge text (exact counts stay in the accessible summary). */
export function formatGlideAnnotationCount(count: number): string {
  const n = normalizeGlideAnnotationCount(count);
  return n > 9 ? '9+' : String(n);
}

/** Canvas-safe severity ink (WCAG >= 4.5:1 on the kit cell surfaces). */
export function glideAnnotationColor(
  severity: GlideAnnotationSeverity,
  mode: 'light' | 'dark' = 'light',
): string {
  if (severity === 'error') return mode === 'dark' ? '#fca5a5' : '#b91c1c';
  if (severity === 'warning') return mode === 'dark' ? '#fbbf24' : '#b45309';
  return mode === 'dark' ? '#93c5fd' : '#1d4ed8';
}

export interface GlideAnnotationLaneGeometry {
  /** Full reserved lane at the trailing edge. */
  laneX: number;
  laneWidth: number;
  /** Marker glyph box (kept above the fill-handle guard). */
  markerX: number;
  markerY: number;
  markerSize: number;
  /** Fill-handle guard height kept clear at the bottom-right corner. */
  bottomGuard: number;
}

/** Pure lane geometry: the annotation marker sits in the trailing lane,
 *  vertically centred inside the region ABOVE the bottom-right fill-handle
 *  guard so the two never overlap at standard or dense row heights. */
export function glideAnnotationLaneGeometry(
  rect: Pick<CanvasRect, 'width' | 'height'>,
  lane = GLIDE_ANNOTATION_LANE,
): GlideAnnotationLaneGeometry {
  const width = Math.max(0, rect.width);
  const height = Math.max(0, rect.height);
  const laneWidth = Math.min(width, Math.max(0, lane));
  const bottomGuard = Math.min(GLIDE_ANNOTATION_FILL_GUARD, Math.max(0, height * 0.35));
  const usableHeight = Math.max(0, height - bottomGuard);
  const markerSize = Math.max(8, Math.min(14, usableHeight - 8));
  const hasCount = laneWidth >= markerSize + 11;
  const markerX = hasCount ? width - laneWidth + 2 : width - laneWidth + Math.max(0, (laneWidth - markerSize) / 2);
  const markerY = Math.max(0, (usableHeight - markerSize) / 2);
  return {
    laneX: width - laneWidth,
    laneWidth,
    markerX,
    markerY,
    markerSize,
    bottomGuard,
  };
}

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/** Paint the trailing annotation marker lane on the canvas. Priority item
 *  only (errors first); repeated counts appear compactly beside it. */
export function drawGlideAnnotationLane(
  ctx: CanvasRenderingContext2D,
  args: { rect: CanvasRect; theme: Theme; hoverAmount?: number; highlighted?: boolean },
  summary: GlideAnnotationSummary,
  mode: 'light' | 'dark' = 'light',
  lane = GLIDE_ANNOTATION_LANE,
): void {
  const primary = summary.primary;
  if (!primary) return;
  const { rect, theme } = args;
  const geometry = glideAnnotationLaneGeometry(rect, lane);
  if (geometry.laneWidth < 12) return;
  const color = glideAnnotationColor(primary.severity, mode);
  // Geometry is cell-local; translate to the cell rect.
  const baseX = rect.x + geometry.laneX;
  const markerX = rect.x + geometry.markerX;
  const markerY = rect.y + geometry.markerY;
  const size = geometry.markerSize;
  const emphasized = !!args.highlighted || (args.hoverAmount ?? 0) > 0.05;
  ctx.save();
  ctx.globalAlpha = 1;
  if (emphasized) {
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.13;
    roundRectPath(ctx, baseX + 1, rect.y + 2, geometry.laneWidth - 2, rect.height - geometry.bottomGuard - 4, 4);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.25;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const cx = markerX + size / 2;
  const cy = markerY + size / 2;
  const r = size * 0.42;
  if (primary.kind === 'validation') {
    if (primary.severity === 'error') {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx + r, cy + r * 0.86);
      ctx.lineTo(cx - r, cy + r * 0.86);
      ctx.closePath();
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.46);
    ctx.lineTo(cx, cy + r * 0.12);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.52, 0.75, 0, Math.PI * 2);
    ctx.fill();
  } else if (primary.kind === 'override') {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 1.25, 0, Math.PI * 2);
    ctx.fill();
  } else if (primary.kind === 'link') {
    ctx.beginPath();
    ctx.arc(cx - r * 0.38, cy, r * 0.56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + r * 0.38, cy, r * 0.56, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    roundRectPath(ctx, cx - r, cy - r * 0.86, r * 2, r * 1.72, 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.48, cy - r * 0.34);
    ctx.lineTo(cx + r * 0.48, cy - r * 0.34);
    ctx.moveTo(cx - r * 0.48, cy + r * 0.16);
    ctx.lineTo(cx + r * 0.22, cy + r * 0.16);
    ctx.stroke();
  }
  if (primary.count > 1) {
    const label = formatGlideAnnotationCount(primary.count);
    const countFs = Math.max(9, Math.min(12, Math.round((rect.height - geometry.bottomGuard) * 0.4)));
    ctx.font = `600 ${countFs}px ${theme.fontFamily}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, markerX + geometry.markerSize + 1, cy + 0.5);
  }
  ctx.restore();
}
