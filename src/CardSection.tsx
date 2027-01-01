"use client";
import React from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useCoarseTokens } from './coarseTokens';
import { useCoarseItemTap } from './coarseItemTap';

/**
 * Collapsible section card for a modal/panel body — the "one card per item,
 * rows inside" pattern (day-type sections, rules, cast groups). The card fill
 * comes from its OWN surface token (--ui-card-bg), deliberately distinct from
 * text-field fills (--ui-input-bg), so sections read as raised panels, not
 * inputs. Dark + light themes via the kit tokens; touch devices get the coarse
 * header/toggle bump.
 *
 * Header: chevron + icon + title + count, with an optional right-aligned
 * `trailing` action (e.g. "Add Rule") OUTSIDE the toggle button (never nest a
 * button inside the toggle). Body renders the dark band (`.ui-card-band`,
 * `border-t p-1.5 space-y-1` — rows sit with gaps, no dividers) unless
 * `bodyClass` overrides it.
 */
export interface CardSectionProps {
  /** Header title (label or node). */
  title: React.ReactNode;
  /** Leading icon (day-type icon, section icon). */
  icon?: React.ReactNode;
  /** Trailing count badge (e.g. "3 days" or "2 rules"). */
  count?: React.ReactNode;
  /** Section tone — `danger` tints the header + a left accent bar with the
     danger token. Pass `className` for any custom color (e.g. a blue
     section via inline style / Tailwind). */
  tone?: 'default' | 'danger';
  collapsed: boolean;
  onToggle: () => void;
  /** Right-aligned header actions (e.g. "Add Rule"). */
  trailing?: React.ReactNode;
  /** Body wrapper classes (default = the card band). */
  bodyClass?: string;
  /** Extra classes on the card shell (custom colors, spacing). */
  className?: string;
  /** data-* attributes for tests/agents (e.g. `{ 'data-kind': 'travel' }`). */
  dataProps?: Record<string, string>;
  children?: React.ReactNode;
}

export function CardSection({ title, icon, count, tone = 'default', collapsed, onToggle, trailing, bodyClass, className = '', dataProps, children }: CardSectionProps) {
  /* Proportional coarse scaling: header padding/font + chevron come from the
     canonical coarse tokens (inline — Tailwind can't JIT runtime classes). */
  const { cardSection } = useCoarseTokens();
  const headSize = { padding: `${cardSection.headPy}px ${cardSection.headPx}px`, fontSize: cardSection.headFs };
  const chevronStyle = { width: cardSection.chevron, height: cardSection.chevron };
  const countFs = cardSection.countFs;
  const headGap = cardSection.gap;
  const bodyStyle: React.CSSProperties = { padding: cardSection.bodyPad, display: 'flex', flexDirection: 'column', gap: cardSection.bodyGap };
  const countStyle: React.CSSProperties = { fontSize: countFs, padding: `0 ${cardSection.countPadX}px` };
  const toggleTap = useCoarseItemTap(() => {}, false);
  return (
    <div {...dataProps} className={`ui-card ${tone === 'danger' ? 'ui-card-danger' : ''} ${className}`}>
      {/* Transparent-ish hover (white/5) so it reads on ANY card color — the
         old ui-row gray clash showed on tinted cards. Title + chevron stay
         neutral/white regardless of tone (the tone is the background). */}
      <div className="flex flex-wrap items-center bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors" style={{ ...headSize, rowGap: headGap, columnGap: headGap }}>
        <button
          type="button"
          onClick={onToggle}
          onPointerDown={toggleTap.onPointerDown}
          onPointerUp={toggleTap.onPointerUp}
          onPointerCancel={toggleTap.onPointerCancel}
          className="flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer"
        >
          {collapsed ? <ChevronRight className="text-[color:var(--ui-card-header-muted)] shrink-0" style={chevronStyle} /> : <ChevronDown className="text-[color:var(--ui-card-header-muted)] shrink-0" style={chevronStyle} />}
          {icon && <span className="text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex">{icon}</span>}
          <span className="font-semibold text-[color:var(--ui-card-header-text)] truncate">{title}</span>
          {count && <span className="ui-card-count shrink-0" style={countStyle}>{count}</span>}
        </button>
        {trailing && <div className="shrink-0">{trailing}</div>}
      </div>
      {!collapsed && children && (
        <div className={bodyClass || 'ui-card-band border-t'} style={bodyClass ? undefined : bodyStyle}>{children}</div>
      )}
    </div>
  );
}

export default CardSection;
