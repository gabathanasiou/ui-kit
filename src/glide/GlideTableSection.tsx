import React, { useLayoutEffect, useRef } from 'react';
import type { TableOutline, Theme } from '@glideapps/glide-data-grid';
import { useKitTheme } from '../ThemeScope';
import { useCoarseTokens } from '../coarseTokens';
import {
  glideChromeCssVars,
  glideHexIsDark,
  resolveGlideChrome,
  type GlideChromeCssVars,
  type GlideMode,
} from './chrome';

/**
 * GlideTableSection — the embedded card around a Glide sheet: an optional
 * compact header (`header.start` / `header.end`) and optional footer
 * (`footer.start` / `footer.end`) holding arbitrary ReactNode controls, with
 * the editable Glide sheet as children under ONE continuous rounded outline.
 *
 * The frame is a real DOM border on the section box (`box-sizing: border-box`,
 * radius = the outline's outer radius, matching Glide's native `tableOutline`
 * silhouette). The section clips its own rounded silhouette; the inner sheet
 * stays bare — pass the outline style here, not `tableOutline` on the
 * GlideSheet, to avoid a second stroke.
 *
 * `tableOutline`:
 *  - omitted → default 1px theme edge, radius 8
 *  - `null`  → no outline (bare/unframed section)
 *  - object  → `{ color?, width?, radius?, style? }` for the continuous edge
 *
 * Header controls keep their native kit radii. Only the corner-most actionable
 * control in each footer slot adapts its outer bottom corner to the frame
 * curvature: footer.start's first action gets bottom-left, footer.end's last
 * action gets bottom-right, using `max(0px, outerRadius - inset)` where inset
 * is the stroke + band padding. That radius is exposed as the inherited
 * `--glide-table-control-radius` custom property (alongside
 * `--glide-table-radius`, `--glide-table-stroke`, `--glide-table-outer-radius`
 * and `--glide-table-slot-inset`) for custom slotted controls if needed.
 *
 * Header band chrome: the band background and inherited text use the resolved
 * Glide canvas header palette (`--glide-header-bg` / `--glide-header-fg` and
 * the hover/focus/selected variants), resolved from the ambient ThemeScope
 * mode + accent plus optional `themeOverrides` — the same inputs as the
 * embedded `GlideSheet`. Pass the SAME `themeOverrides` object to this section
 * and its sheet when overriding `bgHeader`/`textHeader`, and the band stays
 * aligned. The band carries its matching mode/accent/surface token scope so
 * controls stay readable even without a surrounding ThemeScope.
 */
export interface GlideTableSectionBand {
  start?: React.ReactNode;
  end?: React.ReactNode;
}

export interface GlideTableSectionProps {
  /** Omit to render no header band (and no extra padding). */
  header?: GlideTableSectionBand;
  /** Omit to render no footer band. */
  footer?: GlideTableSectionBand;
  tableOutline?: TableOutline | null;
  /** Canvas theme overrides for the section chrome — pass the same object as
   *  the embedded `GlideSheet` so an overridden `bgHeader`/`textHeader` keeps
   *  the header band aligned with the painted grid. */
  themeOverrides?: Partial<Theme>;
  className?: string;
  testId?: string;
  children: React.ReactNode;
}

const DEFAULT_RADIUS = 8;
/** Horizontal padding inside header/footer bands (px-1.5 = 6px). */
const SLOT_PAD_X = 6;
const BAND_CLASS = 'flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5';
const ACTIONABLE = 'button, a[href], input:not([type="hidden"]), select, textarea, [role="button"], [data-picker-field]';

/** Top-level actionable controls in a slot (inner inputs of a picker excluded). */
function actionableControls(root: HTMLElement | null): HTMLElement[] {
  if (!root) return [];
  return Array.from(root.querySelectorAll<HTMLElement>(ACTIONABLE)).filter(el => {
    const outer = el.parentElement?.closest(ACTIONABLE);
    return !outer || !root.contains(outer);
  });
}

type SectionVars = React.CSSProperties & GlideChromeCssVars & Record<`--glide-table-${string}`, string>;

export const GlideTableSection: React.FC<GlideTableSectionProps> = ({
  header,
  footer,
  tableOutline,
  themeOverrides,
  className = '',
  testId,
  children,
}) => {
  const hasHeader = header?.start != null || header?.end != null;
  const hasFooter = footer?.start != null || footer?.end != null;
  const kit = useKitTheme();
  const { glide: glideTokens } = useCoarseTokens();
  const bandStyle: React.CSSProperties = { padding: glideTokens.sectionPad, columnGap: glideTokens.sectionGap };
  const mode: GlideMode = kit?.mode ?? 'light';
  const chrome = resolveGlideChrome({ mode, accent: kit?.accent ?? 'zinc', overrides: themeOverrides });
  const headerMode: GlideMode = (glideHexIsDark(chrome.header.bgHeader) ?? mode === 'dark') ? 'dark' : 'light';
  /* Match the header band's own token scope to the header surface so controls
     stay readable under an explicit bgHeader override or without a ThemeScope.
     Copying the resolved axes (never a re-resolved surface) keeps custom
     ThemeScope accent/surface states intact. */
  const headerTokenAttrs: Record<string, string> = kit
    ? {
      'data-mode': headerMode,
      'data-accent': kit.accent,
      'data-surface': kit.surface,
      'data-context': kit.context,
    }
    : { 'data-mode': headerMode };

  const frame = tableOutline === null
    ? null
    : {
      color: tableOutline?.color ?? 'var(--ui-border)',
      width: tableOutline?.width ?? 1,
      radius: tableOutline?.radius ?? DEFAULT_RADIUS,
      style: tableOutline?.style ?? 'solid' as const,
    };
  const radius = frame?.radius ?? 0;
  const stroke = frame?.width ?? 0;
  const outerRadius = radius;
  const slotInset = frame ? stroke + SLOT_PAD_X : 0;
  const controlRadius = Math.max(0, outerRadius - slotInset);

  const vars: SectionVars = {
    ...glideChromeCssVars(chrome.header, chrome.accentColor),
    '--glide-table-radius': `${radius}px`,
    '--glide-table-stroke': `${stroke}px`,
    '--glide-table-outer-radius': `${outerRadius}px`,
    '--glide-table-slot-inset': `${slotInset}px`,
    '--glide-table-control-radius': `${controlRadius}px`,
    boxSizing: 'border-box',
    borderStyle: frame?.style ?? 'solid',
    borderWidth: frame ? stroke : 0,
    borderColor: frame?.color ?? 'transparent',
    borderRadius: radius,
    /* Solid frames back the border-box (including rounded AA corners) with
       the stroke tone, so no page/panel seam appears between border + child. */
    backgroundColor: frame && frame.style === 'solid' ? frame.color : 'var(--ui-panel-bg)',
  };

  const footerStartRef = useRef<HTMLDivElement>(null);
  const footerEndRef = useRef<HTMLDivElement>(null);

  /* Only the corner-most footer actions adopt their adjacent frame corner;
     every other corner keeps the control's native kit radius. */
  useLayoutEffect(() => {
    const startEl = actionableControls(footerStartRef.current)[0] ?? null;
    const endControls = actionableControls(footerEndRef.current);
    const endEl = endControls[endControls.length - 1] ?? null;
    if (startEl) startEl.style.borderBottomLeftRadius = 'var(--glide-table-control-radius)';
    if (endEl) endEl.style.borderBottomRightRadius = 'var(--glide-table-control-radius)';
    return () => {
      if (startEl) startEl.style.borderBottomLeftRadius = '';
      if (endEl) endEl.style.borderBottomRightRadius = '';
    };
  }, [footer]);

  return (
    <div
      className={`relative overflow-hidden bg-[var(--ui-panel-bg)] ${className}`}
      style={vars}
      {...(testId ? { 'data-testid': testId } : {})}
    >
      {hasHeader && (
        <div
          {...headerTokenAttrs}
          data-glide-table-section-band="header"
          style={bandStyle} className="flex flex-wrap items-center gap-y-1.5 border-b border-[color:var(--ui-border)] bg-[var(--glide-header-bg)] text-[color:var(--glide-header-fg)]"
        >
          {header?.start != null && <div className={BAND_CLASS}>{header.start}</div>}
          {header?.end != null && (
            <div className={`ml-auto justify-end ${BAND_CLASS}`}>{header.end}</div>
          )}
        </div>
      )}

      {children}

      {hasFooter && (
        <div
          data-glide-table-section-band="footer"
          style={bandStyle} className="flex flex-wrap items-center gap-y-1.5 border-t border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)]"
        >
          {footer?.start != null && (
            <div ref={footerStartRef} className={BAND_CLASS}>{footer.start}</div>
          )}
          {footer?.end != null && (
            <div ref={footerEndRef} className={`ml-auto justify-end ${BAND_CLASS}`}>{footer.end}</div>
          )}
        </div>
      )}
    </div>
  );
};
