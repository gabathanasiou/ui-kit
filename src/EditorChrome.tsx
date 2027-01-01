"use client";
import React from 'react';
import { ArrowUp, ArrowDown, CopyPlus, Trash2 } from 'lucide-react';
import { TOUCH_EDITABLE_FONT, useCoarseTokens } from './coarseTokens';
import { useCoarseItemTap } from './coarseItemTap';
import { Tooltip } from './Tooltip';
import { useSlidingPill } from './slidingPill';
import { TabFace } from './TabFace';
import { useKitTheme, segModeOf } from './ThemeScope';

// ---- editor-toolbox vocabulary (token-driven: follows mode + accent) --------

/** Proportional coarse sizes for the editor-chrome toolbar — derived from the
 *  canonical coarse tokens (inline sizes; Tailwind can't JIT runtime classes).
 *  Always returns the sizes (fine devices get the desktop values) so consumers
 *  spread them on their toggle/btn/input elements.
 *
 *  The exported `TB_*` class constants carry structure/colour + the shared
 *  `.ui-tb-*` semantic sizing classes (tokens.css, driven by the published
 *  `--ui-toolbar-*` custom properties — knob-aware, scale 0 = desktop) so
 *  external callers get proportional sizing without inline styles. Consumers
 *  that also spread these inline styles get live `coarseScale` reactivity —
 *  inline geometry wins over the class defaults. */
export function useToolbarChrome() {
  const tokens = useCoarseTokens();
  const { toolbar } = tokens;
  const touchFloor = tokens.coarse && tokens.scale > 0;
  return {
    toggle: { width: toolbar.toggle, height: toolbar.toggle },
    control: { height: toolbar.controlHeight, padding: `0 ${toolbar.controlPx}px`, fontSize: toolbar.controlFs, gap: toolbar.btnGap },
    input: {
      height: toolbar.controlHeight,
      padding: `0 ${toolbar.inputPx}px`,
      fontSize: touchFloor ? TOUCH_EDITABLE_FONT : `${toolbar.inputFs}px`,
      ...(touchFloor ? { lineHeight: '20px' } : {}),
      gap: toolbar.btnGap,
    },
  };
}

export const TB_ROW_LABEL = 'ui-tb-row-label font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0';
export const TB_BTN = 'ui-tb-btn font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center transition-colors';
export const TB_BTN_ICON = 'ui-tb-btn-icon font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center transition-colors';
export const TB_DANGER = 'hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]';
export const TB_TOGGLE = 'ui-tb-toggle rounded border flex items-center justify-center disabled:opacity-25 transition-colors';
export const TB_TOGGLE_ON = 'bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]';
export const TB_TOGGLE_OFF = 'bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]';
/* `h-7` is the legacy compact marker callers strip/replace (`compactOf(TB_INPUT)`
 * turns h-7 into h-6 on fine pointers). Keep it alongside the semantic class;
 * on coarse pointers the unlayered `.ui-tb-input` rule (token variables) wins
 * over both. */
export const TB_INPUT = 'ui-tb-input h-7 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30';
export const TB_NUM = 'ui-tb-num bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50';
export const TB_DIVIDER = 'ui-tb-divider w-px bg-[var(--ui-sep)]';
export const TB_SEG = 'inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]';
/** Dropdown trigger look shared by every picker — structure/colour + shared
 *  `.ui-tb-picker` sizing; `useToolbarChrome` supplies live geometry inline. */
export const TB_PICKER = 'ui-tb-picker rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1';

export const ToolButton: React.FC<{ onClick: () => void; disabled?: boolean; title: string; className?: string; children: React.ReactNode }> = ({ onClick, disabled, title, className = TB_BTN, children }) => {
  const chrome = useToolbarChrome();
  const coarseTap = useCoarseItemTap(() => {}, !!disabled);
  return (
    <Tooltip content={title}>
      <button
        onClick={onClick}
        disabled={disabled}
        aria-label={title}
        style={chrome.control}
        className={`${className} ${disabled ? 'disabled:opacity-30 disabled:pointer-events-none' : ''}`}
        onPointerDown={coarseTap.onPointerDown}
        onPointerUp={coarseTap.onPointerUp}
        onPointerCancel={coarseTap.onPointerCancel}
      >
        {children}
      </button>
    </Tooltip>
  );
};

/** Seg option button — owns the shared coarse tap contract (pointerup
 *  activation) for both track and chrome variants. */
interface SegButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'disabled' | 'style' | 'className' | 'onClick'> {
  onActivate: () => void;
  disabled?: boolean;
  style?: React.CSSProperties;
  className: string;
  btnRef?: (el: HTMLButtonElement | null) => void;
}
function SegButton({ onActivate, disabled, style, className, btnRef, children, ...rest }: SegButtonProps) {
  const coarseTap = useCoarseItemTap(() => {}, !!disabled);
  return (
    <button
      {...rest}
      ref={btnRef}
      type="button"
      disabled={disabled}
      onClick={onActivate}
      style={style}
      className={className}
      onPointerDown={coarseTap.onPointerDown}
      onPointerUp={coarseTap.onPointerUp}
      onPointerCancel={coarseTap.onPointerCancel}
    >
      {children}
    </button>
  );
}

export interface SegOption {
  v: string;
  l: string;
  title?: string;
  /** Segment icon (rendered before the label; label may be '' for an
   *  icon-only segment — `title` then carries the accessible name). */
  icon?: React.ReactNode;
  /** Explicit accessible name (overrides the label/title fallback) — for
   *  icon-only segments whose spoken name differs from their tooltip. */
  ariaLabel?: string;
  /** data-* attributes for tests/agents (e.g.
   *  `{ 'data-presence-anchor': 'toolbar:calendar:strips' }`). Spread on the
   *  segment button BEFORE the kit's own attributes, so the control's
   *  behavior/styling always wins. */
  dataProps?: Record<string, string>;
}

/** Track palettes: the light/dark surfaces plus the project-chrome accents. */
export type SegTheme = 'light' | 'dark' | 'blue' | 'emerald';

/** Track recipe — the outline and labels are NEUTRAL; the moving pill is the
 *  only themed fill (tokens: `--ui-seg-pill`, `--ui-seg-track-bg`,
 *  `--ui-seg-hover`). The `theme` prop still scopes legacy call sites. */
const TRACK = {
  wrap: 'border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]',
  pill: 'bg-[var(--ui-seg-pill)]',
  active: 'text-[color:var(--ui-accent-pill-text)]',
  idle: 'text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]',
};

/** Segmented control.
 *
 *  `chrome` (default) — the editor-chrome joined-cells look (Reports Designer).
 *  `track` — the padded-track look with a **sliding pill** (modal tab bars,
 *  toolbar view switches); `theme` picks the light-toolbar, dark-modal or
 *  colored project-chrome (`blue`/`emerald`) palette, `stretch` fills the
 *  container, `tablist` gives real tab semantics.
 *  The pill animates between segments (transform/width, ~200ms) and is skipped
 *  under `prefers-reduced-motion`. */
export const Seg: React.FC<{
  value: string;
  options: SegOption[];
  onChange: (v: string) => void;
  disabled?: boolean;
  active?: (v: string) => boolean;
  /** Fill the container with equal-width segments (labels centered) — the
   *  docked inspector column wants the control to span the full row. */
  stretch?: boolean;
  /** Ride a plain toolbar row (24px on fine pointers) instead of the editor
   *  chrome's 28px control height. Scales with the canonical coarse tokens
   *  (both variants taper into the coarse track size at full scale). */
  dense?: boolean;
  variant?: 'chrome' | 'track';
  /** Track palette. Ignored by `chrome`: `blue`/`emerald` are the colored
   *  project-chrome accents for light toolbars (Drive / shared projects). */
  theme?: SegTheme;
  /** Tab semantics: role=tablist/tab + aria-selected (segments switch
   *  panels). Default is a button group with aria-pressed. */
  tablist?: boolean;
  /** Track variant: icon-first collapsing labels (the tab face, roadmap 258).
   *  The label collapses to the icon and reveals on hover/focus; the SELECTED
   *  segment always shows its label. Requires an `icon` per option. */
  iconCollapse?: boolean;
  /** With `iconCollapse`: false swaps the pair (the icon collapses instead of
   *  the label). Default true. */
  iconWithLabel?: boolean;
  /** Accessible name for the container (group/tablist). */
  ariaLabel?: string;
}> = ({ value, options, onChange, disabled, active, stretch, dense, variant = 'chrome', theme: themeProp, tablist, iconCollapse = false, iconWithLabel = true, ariaLabel }) => {
  const kit = useKitTheme();
  const theme = themeProp ?? segModeOf(kit);
  /* Self-scope the track so the pill/outline tokens resolve even when the Seg
     is the first themed element (no ancestor scope). `blue`/`emerald` are the
     legacy LIGHT toolbar accents; dark stays dark. */
  const trackAccent = themeProp === 'blue' || themeProp === 'emerald' ? themeProp : kit?.accent ?? 'zinc';
  const trackAttrs = { 'data-mode': theme === 'dark' ? 'dark' : 'light', 'data-accent': trackAccent };
  const chrome = useToolbarChrome();
  const { seg: segTokens } = useCoarseTokens();
  const height = dense ? segTokens.chromeDenseHeight : segTokens.chromeHeight;
  const trackHeight = dense ? segTokens.trackDenseHeight : segTokens.trackHeight;
  /* Explicit segment height so text and icon segments agree (line-height vs
     icon glyph would otherwise differ by 4px). Every value interpolates with
     the global coarse scale via the canonical tokens. */
  const trackSegStyle: React.CSSProperties = {
    padding: `0 ${segTokens.trackPaddingX}px`,
    fontSize: segTokens.trackFs,
    height: dense ? segTokens.trackDenseSegmentHeight : segTokens.trackSegmentHeight,
  };
  const isOn = (v: string) => (active ? active(v) : value === v);

  /* Sliding pill: the shared measured-highlight mechanism (useSlidingPill —
     the app header's selected tab rides it too, roadmap 258). Layout-effect
     measure so the first paint already has the pill. */
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const btnRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = Math.max(0, options.findIndex(o => isOn(o.v)));
  const pill = useSlidingPill(wrapRef, btnRefs, activeIndex);

  if (variant === 'track') {
    return (
      <div
        ref={wrapRef}
        role={tablist ? 'tablist' : 'group'}
        aria-label={ariaLabel}
        {...trackAttrs}
        style={{ height: trackHeight }}
        className={`relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${stretch ? 'w-full' : ''} ${TRACK.wrap}`}
      >
        {pill.style && (
          <span
            aria-hidden
            className={`absolute rounded-[var(--ui-radius-inset)] ${TRACK.pill} ${pill.motionClass}`}
            style={{ ...pill.style, top: 2, bottom: 2 }}
          />
        )}
        {options.map((o, i) => {
          const on = isOn(o.v);
          const collapsible = iconCollapse && !!o.icon;
          return (
            <SegButton
              key={o.v}
              btnRef={el => { btnRefs.current[i] = el; }}
              {...o.dataProps}
              disabled={disabled}
              onActivate={() => onChange(o.v)}
              title={o.title}
              role={tablist ? 'tab' : undefined}
              aria-selected={tablist ? on : undefined}
              aria-pressed={tablist ? undefined : on}
              aria-label={o.ariaLabel ?? (o.l ? undefined : o.title)}
              style={{ ...trackSegStyle, gap: collapsible ? 0 : segTokens.trackGap }}
              className={`ui-focus-fill relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${collapsible ? 'group' : ''} ${stretch ? 'flex-1' : ''} ${on ? TRACK.active : `${TRACK.idle} focus-visible:bg-[var(--ui-accent-hover-bg)]`}`}
            >
              <TabFace
                icon={o.icon}
                collapse={collapsible}
                iconWithLabel={iconWithLabel}
                active={on}
                gap={segTokens.trackGap}
              >
                {o.l}
              </TabFace>
            </SegButton>
          );
        })}
      </div>
    );
  }

  return (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    <div ref={wrapRef} {...trackAttrs} className={`relative ${TB_SEG} bg-[var(--ui-seg-track-bg)]${stretch ? ' w-full' : ''}`}>
      {pill.style && (
        <span
          aria-hidden
          className={`absolute bg-[var(--ui-accent-pill-bg)] ${pill.motionClass}`}
          style={{ ...pill.style, top: 0, bottom: 0 }}
        />
      )}
      {options.map((o, i) => {
        const on = isOn(o.v);
        return (
          <SegButton
            key={o.v}
            btnRef={el => { btnRefs.current[i] = el; }}
            {...o.dataProps}
            disabled={disabled}
            onActivate={() => onChange(o.v)}
            title={o.title}
            style={{ ...chrome.control, height }}
            className={`ui-focus-fill relative z-10 font-medium transition-colors disabled:opacity-30 ${stretch ? 'flex-1' : ''} ${on ? 'text-[color:var(--ui-accent-pill-text)]' : 'text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)] focus-visible:bg-[var(--ui-accent-hover-bg)]'} ${o.v !== options[options.length - 1].v ? 'border-r border-[var(--ui-border)]' : ''}`}
          >
            {o.icon}
            {o.l}
          </SegButton>
        );
      })}
    </div>
  );
};

/** Section eyebrow: uppercase label with a hairline rule. */
export const SectionHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toolbar } = useCoarseTokens();
  return (
    <div className="flex items-center gap-2 min-w-max">
      <span className="font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" style={{ fontSize: toolbar.sectionHeaderFs }}>{children}</span>
      <div className="h-px bg-[var(--ui-sep)]" style={{ minWidth: 24, flex: 1 }} />
    </div>
  );
};

const CONTENT_LABEL_CLS = 'font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1';
const CONTENT_ROW_LABEL_CLS = 'font-medium text-[color:var(--ui-label)] uppercase tracking-wider shrink-0';

/** Labeled content row inside an editor panel (label above when `tall`). */
export const ContentRow: React.FC<{ label?: string; children: React.ReactNode; tall?: boolean }> = ({ label, children, tall }) => {
  const { toolbar } = useCoarseTokens();
  const labelStyle: React.CSSProperties = {
    fontSize: toolbar.rowLabelFs,
    ...(tall ? {} : { width: toolbar.rowLabelW }),
  };
  return (
    <div className={tall ? 'flex flex-col gap-1 py-0.5' : 'flex items-center gap-2 py-0.5'}>
      {label && <span className={tall ? CONTENT_LABEL_CLS : CONTENT_ROW_LABEL_CLS} style={labelStyle}>{label}</span>}
      {children}
    </div>
  );
};

/** Editor panel header bar: leading slot (icon + label) + right-aligned
 *  trailing actions. Wraps when its surface is narrower than the actions (the
 *  docked inspector column) — the trailing cluster then drops to its own line,
 *  still right-aligned via `ml-auto`, and wraps again internally if it is
 *  still wider than the panel. */
export const ChromeHeader: React.FC<{ leading?: React.ReactNode; trailing?: React.ReactNode; className?: string }> = ({ leading, trailing, className = '' }) => (
  <div className={`flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${className}`}>
    {leading}
    {trailing && <div className="ml-auto flex flex-wrap items-center justify-end gap-1">{trailing}</div>}
  </div>
);

/** Structure (move / duplicate / delete) actions for an editor panel. */
export interface StructureControlsProps {
  readOnly: boolean;
  onDuplicate: () => void;
  onRemove: () => void;
  onMove: (dir: -1 | 1) => void;
  compact?: boolean;
}

export const StructureControls: React.FC<StructureControlsProps> = ({ readOnly, onDuplicate, onRemove, onMove }) => {
  const { toolbar } = useCoarseTokens();
  const iconStyle = { width: toolbar.icon, height: toolbar.icon };
  const dividerStyle = { height: toolbar.dividerH, marginLeft: toolbar.dividerMargin, marginRight: toolbar.dividerMargin };
  return (
    // One unbreakable cluster: when a header's trailing wraps, the move pair and
    // the duplicate/delete pair stay together (no orphaned icons on a line).
    <div className="flex items-center gap-1 shrink-0">
      <ToolButton onClick={() => onMove(-1)} disabled={readOnly} title="Move up" className={TB_BTN_ICON}><ArrowUp className="w-2.5 h-2.5" style={iconStyle} /></ToolButton>
      <ToolButton onClick={() => onMove(1)} disabled={readOnly} title="Move down" className={TB_BTN_ICON}><ArrowDown className="w-2.5 h-2.5" style={iconStyle} /></ToolButton>
      <ToolButton onClick={onDuplicate} disabled={readOnly} title="Duplicate" className={TB_BTN_ICON}><CopyPlus className="w-2.5 h-2.5" style={iconStyle} /></ToolButton>
      <div className={TB_DIVIDER} style={dividerStyle} />
      <ToolButton onClick={onRemove} disabled={readOnly} title="Delete" className={`${TB_BTN_ICON} ${TB_DANGER}`}><Trash2 className="w-2.5 h-2.5" style={iconStyle} /></ToolButton>
    </div>
  );
};
