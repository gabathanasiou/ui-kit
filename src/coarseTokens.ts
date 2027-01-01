"use client";
import { useMemo } from 'react';
import { IS_COARSE, coarsePx, getCoarseScale, subscribeCoarseScale, isCoarseBumped, useCoarseScale } from './coarseState';

/* Canonical coarse-size tokens.
 *
 * Every size in the kit is a desktop → coarse pair interpolated by the global
 * `coarseScale` knob (0…1): scale 0 is the imperative desktop geometry, scale
 * 1 is the full touch size, and 0.5 is the midpoint. On FINE pointers the
 * desktop value always wins (the knob never resizes a desktop).
 *
 * THREE FAMILIES (docs/CONTROLS.md §1):
 *  - form: dialog/panel text inputs. Editable text on a coarse primary pointer
 *    keeps the iOS focus-zoom floor (16px) at every scale — the only token that
 *    does not return to 30px at scale 0.
 *  - compact toolbar: editor-chrome controls, Seg, buttons, icon buttons.
 *  - touch minimum: tap targets (menu rows/groups/icons, modal footer).
 *
 * At coarseScale 0 a coarse device resolves every token to its desktop
 * endpoint, honours compact density, and turns OFF the editable-text floor
 * (compact/desktop parity). At scale > 0 the floor safeguard stays on.
 *
 * Every resolved numeric leaf is also published as a native CSS custom
 * property `--ui-<path>` on document.documentElement (e.g. menu.row.px →
 * `--ui-menu-row-px`, menu.row.lineHeight → `--ui-menu-row-line-height`),
 * plus `--ui-coarse-scale` (unitless). `syncCoarseCssVars()` refreshes them
 * and the root `data-ui-touch-floor` attribute (present only on coarse
 * pointers with scale > 0). App CSS can consume them directly without
 * media queries: `padding: var(--ui-menu-row-py) var(--ui-menu-row-px)`.
 *
 * Values are numbers; components apply them as inline styles/widths (Tailwind
 * can't JIT runtime classes). `resolveCoarseTokens` is the pure resolver for
 * tests/static helpers; `useCoarseTokens` is the reactive hook derived from
 * `useCoarseScale` + `coarsePx`.
 */

/** iOS focus-zoom floor for editable text on a coarse primary pointer. */
export const TOUCH_EDITABLE_FONT = 'max(16px, 1rem)';

export interface CoarseSize {
  px: number;
  py: number;
  fs: number;
}

export interface CoarseLineSize extends CoarseSize {
  lineHeight: number;
}

export interface CoarseTokens {
  /** Current knob position (0…1) and resolved device flags — useful for
   *  consumers deciding typography floors without re-reading device.ts. */
  scale: number;
  coarse: boolean;
  compact: boolean;
  /** Text inputs (md = dialog/form body, sm = compact chrome). */
  input: { md: CoarseLineSize; sm: CoarseLineSize };
  /** Buttons (variants + icon-only/minimal shapes). */
  button: {
    subtle: CoarseSize;
    primary: CoarseSize;
    tab: CoarseSize;
    minimal: CoarseLineSize;
    gap: number;
    iconOnly: number;
  };
  /** Editor-chrome / inspector toolbar family. */
  toolbar: {
    toggle: number;
    controlHeight: number;
    controlPx: number;
    controlFs: number;
    inputPx: number;
    inputFs: number;
    numW: number;
    numH: number;
    numFs: number;
    dividerH: number;
    dividerMargin: number;
    pickerHeight: number;
    pickerPx: number;
    pickerFs: number;
    pickerGap: number;
    /** Icon-button toolbar variant horizontal padding (legacy TB_BTN_ICON). */
    btnIconPx: number;
    rowLabelFs: number;
    rowLabelW: number;
    sectionHeaderFs: number;
    icon: number;
    glyph: number;
    btnGap: number;
    btnIconGap: number;
  };
  /** Segmented control (track + chrome variants). */
  seg: {
    trackHeight: number;
    trackDenseHeight: number;
    trackSegmentHeight: number;
    trackDenseSegmentHeight: number;
    trackPaddingX: number;
    trackFs: number;
    trackGap: number;
    chromeHeight: number;
    chromeDenseHeight: number;
  };
  /** Modal footer buttons. */
  modalFooter: CoarseSize;
  /** Menu rows/groups/icons — the canonical catalogue for menu & Glide
   *  integration (see menuDensity.tsx). Values match DropdownMenu's current
   *  useItemSize at both endpoints. */
  menu: {
    row: CoarseLineSize;
    /** Accordion child-row indent added after the row's left padding. */
    indent: number;
    group: { px: number; pyTop: number; pyBottom: number; fs: number; lineHeight: number };
    /** Compact menu search input (getDropdownClasses.input legacy recipe). */
    input: CoarseLineSize;
    /** Item-manager header (its own recipe, one step above the group label). */
    header: { px: number; pyTop: number; pyBottom: number; fs: number; lineHeight: number };
    icon: { box: number; glyph: number };
    /** Inline row action buttons (item manager rename/duplicate/delete). */
    actionButton: { box: number; glyph: number };
    /** Record-edit lane overlaid on a searchable row. */
    editLane: { box: number; glyph: number };
    /** Painted Glide lane hit target / menu tap-target floor. */
    touchTarget: number;
    /** Menu card padding (drives sticky back/header offsets). */
    pad: number;
    /** Breathing room for revealed/pinned menu rows. */
    scrollMargin: number;
  };
  /** PickerField chip trigger (closed face). */
  pickerField: {
    chip: { px: number; py: number; fs: number };
    badge: { px: number; py: number; fs: number };
  };
  /** Field/row icon buttons (clear, submit, formula browser). */
  iconButton: { box: number; icon: number };
  /** Checkbox, Checklist, RadioList and selection footer/check. */
  check: {
    checkboxBox: number;
    mark: number;
    labelFs: number;
    pillPadX: number;
    pillPadY: number;
    gap: number;
    checklistPadX: number;
    checklistPadY: number;
    checklistFs: number;
    checkDim: number;
    radioPadX: number;
    radioPadY: number;
    radioFs: number;
    radioCircle: number;
    selectionCheck: number;
    selectionFooterPadX: number;
    selectionFooterPadY: number;
    selectionFooterFs: number;
    listHeaderFs: number;
    toggleAllFs: number;
    emptyFs: number;
    radioDot: number;
  };
  /** DatePicker cells, nav and chips. */
  datePicker: {
    navPad: number;
    navIcon: number;
    dayHeaderFs: number;
    dayHeaderPy: number;
    cellFs: number;
    cellPy: number;
    monthCellFs: number;
    monthCellPy: number;
    chipFs: number;
    chipPx: number;
    chipPy: number;
    yearW: number;
    headerPadX: number;
    headerPadY: number;
    footerFs: number;
    dot: number;
  };
  /** CardSection header/toggle. */
  cardSection: { headPx: number; headPy: number; headFs: number; chevron: number; countFs: number; gap: number; bodyPad: number; bodyGap: number; countPadX: number };
  /** NumberInput steppers and box floor. */
  numberInput: {
    stepperW: number;
    bareStepperW: number;
    chevron: number;
    bareChevron: number;
    minHeight: number;
    stepOverhang: number;
  };
  /** Modal chrome (header/flat/footer/reset) — replaces hand-written pairs. */
  modal: {
    headerPx: number;
    headerPy: number;
    headerFs: number;
    flatPx: number;
    flatPy: number;
    flatFs: number;
    flatGap: number;
    footerPx: number;
    footerPy: number;
    resetPx: number;
    resetPy: number;
    resetFs: number;
    resetGlyph: number;
  };
  /** Confirm/prompt/alert dialog body rhythm. */
  dialog: { gap: number; descFs: number };
  /** Tooltip bubble chrome. */
  tooltip: { px: number; py: number; fs: number };
  /** Meta text (counts, details, empty states, chips) + small gaps. */
  meta: { fs: number; xsFs: number; mdFs: number; lineHeight: number; gap: number };
  /** Floating editor chrome panel (.ui-chrome). */
  chrome: { pad: number; radius: number };
  /** Rich-text editor surface padding. */
  editor: { padX: number; padY: number; tokenPadX: number; suggestionW: number; suggestionH: number };
  /** FormulaBrowser rows/categories. */
  formulaBrowser: {
    rowHeight: number;
    categoryHeight: number;
    simpleRowPadX: number;
    simpleRowPadY: number;
    rowFs: number;
    categoryFs: number;
    labelFs: number;
    titleFs: number;
    metaFs: number;
    detailFs: number;
    railWidth: number;
    detailsWidth: number;
    panePad: number;
    previewMaxHeight: number;
  };
  /** Glide grid vertical track + painted chrome (at scale 0 = desktop). */
  glide: {
    rowHeight: number;
    headerHeight: number;
    fontSize: number;
    headerFontSize: number;
    cellPadX: number;
    cellPadY: number;
    glyph: number;
    metaFs: number;
    smallFs: number;
    annotationLane: number;
    annotationIcon: number;
    sectionPad: number;
    sectionGap: number;
  };
  /** Format toolbar color swatch + its glyph. */
  formatSwatch: number;
  formatSwatchGlyph: number;
  /** DragGrip handle. */
  dragGrip: { pad: number; icon: number };
}

export interface CoarseTokenOptions {
  /** Request compact menu/input/button density. Honoured only on fine
   *  pointers; coarse pointers always keep the coarse tokens. */
  compact?: boolean;
}

function clampScale(scale: number): number {
  return Number.isFinite(scale) ? Math.max(0, Math.min(1, scale)) : 0;
}

type PxResolver = (desktop: number, coarse: number) => number;

function buildCoarseTokens(px: PxResolver, scale: number, coarse: boolean, compactRequested: boolean): CoarseTokens {
  /* Compact is a fine-pointer property: coarse pointers keep the coarse
     tokens (docs/CONTROLS.md §1 / menuDensity.tsx). */
  const compact = compactRequested && !isCoarseBumped(coarse, scale);
  const line = (d: CoarseLineSize, c: CoarseLineSize): CoarseLineSize => ({
    px: px(d.px, c.px),
    py: px(d.py, c.py),
    fs: px(d.fs, c.fs),
    lineHeight: px(d.lineHeight, c.lineHeight),
  });
  const size = (d: CoarseSize, c: CoarseSize): CoarseSize => ({
    px: px(d.px, c.px),
    py: px(d.py, c.py),
    fs: px(d.fs, c.fs),
  });

  const trackSegmentHeight = px(24, 36);
  const trackDenseSegmentHeight = px(20, 36);
  const chromeHeight = px(28, 40);
  const chromeDenseHeight = px(24, 40);

  return {
    scale,
    coarse,
    compact,
    input: {
      md: line(
        compact ? { px: 10, py: 5, fs: 12, lineHeight: 16 } : { px: 12, py: 6, fs: 12, lineHeight: 16 },
        { px: 16, py: 9, fs: 14, lineHeight: 20 },
      ),
      sm: line(
        compact ? { px: 6, py: 4, fs: 11, lineHeight: 15 } : { px: 8, py: 6, fs: 12, lineHeight: 16 },
        { px: 12, py: 8, fs: 14, lineHeight: 20 },
      ),
    },
    button: {
      subtle: size(compact ? { px: 8, py: 4, fs: 11 } : { px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }),
      primary: size(compact ? { px: 10, py: 4, fs: 11 } : { px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }),
      tab: size(compact ? { px: 10, py: 4, fs: 11 } : { px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }),
      minimal: line(
        compact ? { px: 6, py: 4, fs: 11, lineHeight: 15 } : { px: 8, py: 6, fs: 12, lineHeight: 16 },
        { px: 12, py: 8, fs: 14, lineHeight: 20 },
      ),
      gap: px(compact ? 4 : 6, 8),
      iconOnly: px(compact ? 24 : 28, 40),
    },
    toolbar: {
      toggle: px(28, 40),
      controlHeight: px(28, 40),
      controlPx: px(10, 14),
      controlFs: px(10, 14),
      inputPx: px(8, 10),
      inputFs: px(10, 14),
      numW: px(40, 56),
      numH: px(24, 36),
      numFs: px(11, 14),
      dividerH: px(20, 28),
      dividerMargin: px(2, 4),
      pickerHeight: px(28, 40),
      pickerPx: px(10, 12),
      pickerFs: px(10, 14),
      pickerGap: px(4, 4),
      btnIconPx: px(8, 12),
      rowLabelFs: px(9, 12),
      rowLabelW: px(64, 96),
      sectionHeaderFs: px(9, 12),
      icon: px(10, 12),
      glyph: px(12, 14),
      btnGap: px(6, 8),
      btnIconGap: px(2, 4),
    },
    seg: {
      trackHeight: trackSegmentHeight + 6,
      trackDenseHeight: trackDenseSegmentHeight + 6,
      trackSegmentHeight,
      trackDenseSegmentHeight,
      trackPaddingX: px(12, 16),
      trackFs: px(12, 14),
      trackGap: px(6, 8),
      chromeHeight,
      chromeDenseHeight,
    },
    modalFooter: size(
      compact ? { px: 18, py: 6, fs: 11 } : { px: 24, py: 8, fs: 12 },
      { px: 28, py: 10, fs: 14 },
    ),
    menu: {
      row: line(
        compact ? { px: 10, py: 5, fs: 11, lineHeight: 16 } : { px: 12, py: 8, fs: 12, lineHeight: 18 },
        { px: 16, py: 12, fs: 14, lineHeight: 22 },
      ),
      indent: px(compact ? 8 : 10, 14),
      group: {
        px: px(compact ? 10 : 12, 16),
        pyTop: px(compact ? 4 : 6, 9),
        pyBottom: px(2, 3),
        fs: px(compact ? 9 : 10, 11),
        lineHeight: px(compact ? 12 : 14, 16),
      },
      input: line(
        compact ? { px: 6, py: 2, fs: 12, lineHeight: 16 } : { px: 6, py: 2, fs: 12, lineHeight: 16 },
        { px: 12, py: 8, fs: 14, lineHeight: 20 },
      ),
      header: {
        /* Matches the legacy headerText recipe at both endpoints: px 12,
           pt 8/12, pb 4/8, fs 10/12, lh 14/16. */
        px: px(compact ? 10 : 12, 12),
        pyTop: px(compact ? 6 : 8, 12),
        pyBottom: px(compact ? 2 : 4, 8),
        fs: px(compact ? 9 : 10, 12),
        lineHeight: px(compact ? 12 : 14, 16),
      },
      icon: {
        box: px(compact ? 18 : 20, 36),
        glyph: px(compact ? 12 : 14, 20),
      },
      actionButton: {
        /* Legacy btnSize/btnIcon endpoints: 24px desktop → 32px coarse; 14px
           glyph (compact 20/12 on fine pointers). */
        box: px(compact ? 20 : 24, 32),
        glyph: px(compact ? 12 : 14, 20),
      },
      editLane: {
        box: px(compact ? 18 : 20, 44),
        glyph: px(compact ? 12 : 14, 20),
      },
      touchTarget: px(24, 44),
      pad: px(4, 6),
      scrollMargin: px(16, 20),
    },
    pickerField: {
      chip: {
        px: px(9, 12),
        py: px(5, 7),
        fs: px(12, 14),
      },
      badge: {
        px: px(6, 8),
        py: px(2, 3),
        fs: px(10, 12),
      },
    },
    iconButton: {
      box: px(compact ? 18 : 20, 36),
      icon: px(compact ? 12 : 14, 20),
    },
    check: {
      checkboxBox: px(16, 20),
      mark: px(12, 14),
      labelFs: px(12, 14),
      pillPadX: px(12, 16),
      pillPadY: px(10, 12),
      gap: px(8, 10),
      checklistPadX: px(12, 16),
      checklistPadY: px(8, 12),
      checklistFs: px(12, 14),
      checkDim: px(16, 20),
      radioPadX: px(compact ? 10 : 12, 16),
      radioPadY: px(compact ? 6 : 8, 12),
      radioFs: px(12, 14),
      radioCircle: px(compact ? 14 : 16, 20),
      selectionCheck: px(14, 18),
      selectionFooterPadX: px(10, 14),
      selectionFooterPadY: px(6, 9),
      selectionFooterFs: px(11, 13),
      listHeaderFs: px(10, 12),
      toggleAllFs: px(10, 12),
      emptyFs: px(12, 14),
      radioDot: px(4, 6),
    },
    datePicker: {
      navPad: px(4, 8),
      navIcon: px(16, 20),
      dayHeaderFs: px(10, 11),
      dayHeaderPy: px(6, 8),
      cellFs: px(12, 14),
      cellPy: px(6, 10),
      monthCellFs: px(12, 14),
      monthCellPy: px(8, 12),
      chipFs: px(10, 12),
      chipPx: px(6, 10),
      chipPy: px(2, 6),
      yearW: px(64, 80),
      headerPadX: px(12, 16),
      headerPadY: px(8, 10),
      footerFs: px(10, 12),
      dot: px(4, 6),
    },
    cardSection: {
      headPx: px(12, 14),
      headPy: px(8, 12),
      headFs: px(12, 14),
      chevron: px(14, 16),
      countFs: px(10, 12),
      gap: px(8, 10),
      bodyPad: px(6, 8),
      bodyGap: px(4, 6),
      countPadX: px(7, 9),
    },
    numberInput: {
      stepperW: px(22, 30),
      bareStepperW: px(16, 22),
      chevron: px(14, 18),
      bareChevron: px(11, 15),
      minHeight: px(28, 36),
      stepOverhang: px(11, 5),
    },
    formulaBrowser: {
      rowHeight: px(34, 44),
      categoryHeight: px(32, 40),
      simpleRowPadX: px(8, 12),
      simpleRowPadY: px(6, 8),
      rowFs: px(12, 14),
      categoryFs: px(12, 14),
      labelFs: px(12, 14),
      titleFs: px(13, 15),
      metaFs: px(10, 12),
      detailFs: px(12, 14),
      railWidth: px(150, 180),
      detailsWidth: px(260, 320),
      panePad: px(16, 20),
      previewMaxHeight: px(220, 260),
    },
    modal: {
      headerPx: px(20, 24),
      headerPy: px(10, 12),
      headerFs: px(12, 14),
      flatPx: px(20, 24),
      flatPy: px(20, 24),
      flatFs: px(14, 16),
      flatGap: px(16, 16),
      footerPx: px(20, 24),
      footerPy: px(8, 12),
      resetPx: px(8, 10),
      resetPy: px(4, 6),
      resetFs: px(10, 12),
      resetGlyph: px(12, 14),
    },
    dialog: { gap: px(16, 20), descFs: px(12, 14) },
    tooltip: { px: px(10, 12), py: px(6, 6), fs: px(10, 12) },
    meta: {
      fs: px(10, 12),
      xsFs: px(9, 11),
      mdFs: px(11, 13),
      lineHeight: px(14, 16),
      gap: px(8, 10),
    },
    chrome: { pad: px(8, 12), radius: px(8, 8) },
    editor: { padX: px(8, 12), padY: px(6, 8), tokenPadX: px(6, 8), suggestionW: px(280, 320), suggestionH: px(240, 280) },
    glide: {
      rowHeight: px(28, 34),
      headerHeight: px(30, 36),
      fontSize: px(12, 14),
      headerFontSize: px(11, 13),
      cellPadX: px(8, 10),
      cellPadY: px(4, 6),
      glyph: px(14, 18),
      metaFs: px(10, 12),
      smallFs: px(9, 11),
      annotationLane: px(26, 46),
      annotationIcon: px(14, 18),
      sectionPad: px(6, 8),
      sectionGap: px(10, 12),
    },
    formatSwatch: px(28, 40),
    formatSwatchGlyph: px(14, 18),
    dragGrip: {
      pad: px(4, 8),
      icon: px(14, 18),
    },
  };
}

/* ── Native CSS custom properties for app consumers ──────────────────────
 * Flatten the resolved token tree into `--ui-<kebab-path>` px variables +
 * `--ui-coarse-scale`. App CSS can consume the current geometry/proportional
 * coarse sizes directly (no JS hook, no @media coarse block, no duplicate
 * recipes):
 *
 *   padding: var(--ui-menu-row-py) var(--ui-menu-row-px);
 *   font-size: var(--ui-menu-row-fs);
 *   min-height: var(--ui-menu-touch-target);
 *
 * At a fine pointer (or coarse scale 0) the variables resolve to the desktop
 * endpoints; compact/desktop parity is therefore automatic. The root
 * `data-ui-touch-floor` attribute is present only when the editable-text floor
 * safeguard is active (coarse pointer AND scale > 0). */
const CSS_VAR_PREFIX = '--ui-';
function kebab(key: string): string {
  return key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/_/g, '-').toLowerCase();
}
function flattenTokenCssVars(value: unknown, path: string, out: Record<string, string>): void {
  if (typeof value === 'number') {
    out[`${CSS_VAR_PREFIX}${path}`] = `${value}px`;
    return;
  }
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    if (key === 'scale' || key === 'coarse' || key === 'compact') continue;
    flattenTokenCssVars(child, path ? `${path}-${kebab(key)}` : kebab(key), out);
  }
}

/** The resolved CSS variable map for a scale/device (pure; unit-testable). */
export function coarseTokenCssVars(
  scale: number = getCoarseScale(),
  options: { coarse?: boolean; compact?: boolean } = {},
): Record<string, string> {
  const s = clampScale(scale);
  const tokens = resolveCoarseTokens(s, { coarse: options.coarse ?? IS_COARSE, compact: options.compact ?? false });
  const out: Record<string, string> = { [`${CSS_VAR_PREFIX}coarse-scale`]: String(s) };
  flattenTokenCssVars(tokens, '', out);
  return out;
}

/** Canonical CSS variable name for a token path (`'menu.row.px'` →
 *  `'--ui-menu-row-px'`). */
export function coarseCssVar(path: string): string {
  return `${CSS_VAR_PREFIX}${path.split('.').map(kebab).join('-')}`;
}

/** Publish the resolved tokens + touch-floor flag to the document root. Safe
 *  to call repeatedly (setCoarseScale triggers it automatically). */
export function syncCoarseCssVars(): void {
  if (typeof document === 'undefined' || !document.documentElement) return;
  const root = document.documentElement;
  const scale = getCoarseScale();
  const vars = coarseTokenCssVars(scale);
  for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value);
  if (IS_COARSE && scale > 0) root.setAttribute('data-ui-touch-floor', '');
  else root.removeAttribute('data-ui-touch-floor');
}

/** Pure token resolver — the same interpolation `coarsePx` applies, with an
 *  explicit coarse flag so Node tests can pin every endpoint/stop. */
export function resolveCoarseTokens(
  scale: number,
  options: { coarse?: boolean; compact?: boolean } = {},
): CoarseTokens {
  const s = clampScale(scale);
  const coarse = options.coarse ?? IS_COARSE;
  const px: PxResolver = (desktop, wide) => (coarse ? Math.round(desktop + (wide - desktop) * s) : desktop);
  return buildCoarseTokens(px, s, coarse, options.compact ?? false);
}

/** Reactive canonical coarse tokens for the current component tree. Derived
 *  from `useCoarseScale` + `coarsePx`, so a live `setCoarseScale()` change
 *  re-renders with the interpolated values. */
export function useCoarseTokens(options: CoarseTokenOptions = {}): CoarseTokens {
  const scale = useCoarseScale();
  const compact = options.compact ?? false;
  return useMemo(
    () => buildCoarseTokens((desktop, wide) => coarsePx(desktop, wide, scale), scale, IS_COARSE, compact),
    [scale, compact],
  );
}

if (typeof document !== 'undefined') {
  syncCoarseCssVars();
  subscribeCoarseScale(() => syncCoarseCssVars());
}
