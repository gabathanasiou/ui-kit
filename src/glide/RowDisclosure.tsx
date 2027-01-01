import React from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useIconButtonSize } from '../menuDensity';

export interface RowDisclosureButtonProps {
  /** Whether the controlled region is currently open. */
  expanded: boolean;
  /** Id of the region this button controls (`aria-controls`). */
  controlsId: string;
  /** Row's accessible name — used as “Expand <name>” / “Collapse <name>”. */
  label: string;
  onToggle: () => void;
  /** Optional test id. */
  testId?: string;
  /** Optional DOM id (a host may focus it after restoring a collapsed row). */
  id?: string;
  /** Optional ref (a host may restore focus here after an external collapse). */
  buttonRef?: React.Ref<HTMLButtonElement>;
  className?: string;
}

/**
 * The one disclosure control for expandable Glide row details (RM-465).
 * A real button: accessible name, `aria-expanded` and `aria-controls` for the
 * controlled region; focus ring, hover and pressed feedback are un-gated so
 * pen, finger and mouse all get the same affordance. Never a painted canvas
 * glyph — it must be reachable by Tab and announced as a disclosure.
 */
export const RowDisclosureButton: React.FC<RowDisclosureButtonProps> = ({
  expanded,
  controlsId,
  label,
  onToggle,
  testId,
  id,
  buttonRef,
  className = '',
}) => {
  const { box, icon } = useIconButtonSize();
  return (
  <button
    ref={buttonRef}
    id={id}
    type="button"
    aria-expanded={expanded}
    aria-controls={expanded ? controlsId : undefined}
    aria-label={`${expanded ? 'Collapse' : 'Expand'} ${label}`}
    data-row-disclosure=""
    data-testid={testId}
    onClick={(e) => {
      e.stopPropagation();
      onToggle();
    }}
    style={{ width: box, height: box }}
    className={`pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${className}`}
  >
    {expanded
      ? <ChevronDown width={icon} height={icon} aria-hidden="true" />
      : <ChevronRight width={icon} height={icon} aria-hidden="true" />}
  </button>
  );
};

export default RowDisclosureButton;
