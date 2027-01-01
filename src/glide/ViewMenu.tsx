import React, { useCallback, useMemo, useRef, useState } from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import { Check, ChevronDown, Columns3, Eye, RotateCcw } from 'lucide-react';
import Button from '../Button';
import DropdownMenu, { getDropdownClasses, useDropdownTheme, type DropdownTheme } from '../DropdownMenu';
import DropdownItem from '../DropdownItem';
import DropdownSubmenu from '../DropdownSubmenu';
import { useKitTheme } from '../ThemeScope';
import { useMenuTokens } from '../menuDensity';
import type { GlideColumnViewModel } from './columns';
import { GlideColumnManagerDialog, resolveGlideCurrentView } from './ColumnManager';

/**
 * The shared View menu trigger + dropdown (roadmap 402): Manage columns… with
 * hidden count, Show all, Reset order (& widths), built-in All + personal
 * presets, and the host's `extraItems` (zoom / smooth scroll) after a divider.
 * The dialog lives in `ColumnManager.tsx`; the pure model in `columns.ts` /
 * `columnStore.ts`.
 */

function MenuDivider() {
  const d = getDropdownClasses(useDropdownTheme());
  return <RadixDropdownMenu.Separator className={d.separator} />;
}



export interface GlideViewMenuProps {
  model: GlideColumnViewModel;
  /** Grid-specific View menu rows (zoom, smooth scroll). Rendered after a divider. */
  extraItems?: React.ReactNode;
  /** Icon-first reveal trigger for page toolbars (default compact labelled). */
  reveal?: boolean;
  /** Always-visible labelled compact trigger (embedded grids). */
  compact?: boolean;
  theme?: 'light' | 'dark' | 'blue' | 'emerald';
  align?: 'left' | 'right';
  presenceAnchor?: string;
  className?: string;
  /** Accessible trigger label (default "View columns"). */
  label?: string;
  /** Extra data-testid on the wrapper. */
  testId?: string;
}

export function GlideViewMenu({
  model,
  extraItems,
  reveal = false,
  compact = false,
  theme,
  align = 'left',
  presenceAnchor,
  className = '',
  label = 'View columns',
  testId,
}: GlideViewMenuProps) {
  const kit = useKitTheme();
  const tokens = useMenuTokens();
  const glyph = tokens.menu.icon.glyph;
  const resolvedTheme: DropdownTheme = theme ?? (kit?.mode === 'dark' ? 'dark' : 'light');
  const buttonTheme: 'light' | 'dark' = resolvedTheme === 'dark' ? 'dark' : 'light';
  const [open, setOpen] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);
  const menuWrapRef = useRef<HTMLSpanElement>(null);
  const { resolved, canResetWidths } = model;
  const hiddenCount = resolved.hiddenCount;
  const current = useMemo(
    () => resolveGlideCurrentView(model),
    [model.resolved, model.presets, model.activePresetId],
  );
  const presetsAll = current.presets;
  const activeId = current.activeId;
  const hiddenBadge = hiddenCount > 0 ? (
    <span
      data-glide-hidden-count
      style={{ fontSize: tokens.menu.group.fs }}
      className="ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 font-semibold tabular-nums text-[color:var(--ui-text-strong)]"
    >
      {hiddenCount}
    </span>
  ) : null;
  const ariaLabel = hiddenCount > 0 ? `${label} — ${hiddenCount} hidden` : label;
  const openManager = useCallback(() => {
    setOpen(false);
    setManagerOpen(true);
  }, []);
  /* Returning focus to the View trigger before the Manager modal opens makes
     the modal's focus restore land on the trigger — never on the grid canvas
     (whose Glide focus handler would auto-select cell 0,0 and re-create a
     selection after hiding the cursor column — R3 #1). */
  const focusTriggerBeforeManager = useCallback(() => {
    const trigger = menuWrapRef.current?.querySelector<HTMLElement>('button, [role="button"]');
    trigger?.focus();
    openManager();
  }, [openManager]);
  const trigger = reveal ? (
    <Button
      theme={buttonTheme}
      variant="subtle"
      title={ariaLabel}
      aria-label={ariaLabel}
      icon={<Eye width={glyph} height={glyph} className="shrink-0" />}
      collapse={hiddenCount === 0}
      revealOnHover={hiddenCount === 0}
      {...(presenceAnchor ? { 'data-presence-anchor': presenceAnchor } : {})}
    >
      View
      {hiddenBadge}
      <ChevronDown style={{ width: glyph - 2, height: glyph - 2 }} className="shrink-0 text-[color:var(--ui-text-faint)]" />
    </Button>
  ) : (
    <Button
      theme={buttonTheme}
      variant="subtle"
      size="minimal"
      title={ariaLabel}
      aria-label={ariaLabel}
      icon={<Eye width={glyph} height={glyph} className="shrink-0" />}
      {...(presenceAnchor ? { 'data-presence-anchor': presenceAnchor } : {})}
    >
      View
      {hiddenBadge}
      <ChevronDown style={{ width: glyph - 2, height: glyph - 2 }} className="shrink-0 text-[color:var(--ui-text-faint)]" />
    </Button>
  );

  return (
    <span ref={menuWrapRef} className={`inline-flex ${className}`} data-glide-view-menu={compact ? 'compact' : undefined} data-testid={testId}>
      <DropdownMenu
        open={open}
        onOpenChange={setOpen}
        width="w-64"
        theme={resolvedTheme}
        align={align}
        trigger={trigger}
      >
        <DropdownItem
          onClick={focusTriggerBeforeManager}
          icon={<Columns3 width={glyph} height={glyph} className="shrink-0" />}
          trailing={hiddenCount > 0 ? (
            <span data-glide-hidden-count style={{ fontSize: tokens.menu.group.fs }} className="tabular-nums text-[color:var(--ui-text-faint)]">
              {hiddenCount} hidden
            </span>
          ) : undefined}
        >
          Manage columns…
        </DropdownItem>
        <DropdownItem
          onClick={() => { model.showAll(); setOpen(false); }}
          disabled={hiddenCount === 0 && resolved.layout.mode === 'all'}
          icon={<Eye width={glyph} height={glyph} className="shrink-0" />}
        >
          Show all columns
        </DropdownItem>
        <DropdownItem
          onClick={() => { model.resetOrder(); if (canResetWidths) model.resetWidths(); setOpen(false); }}
          icon={<RotateCcw width={glyph} height={glyph} className="shrink-0" />}
        >
          {canResetWidths ? 'Reset order & widths' : 'Reset order'}
        </DropdownItem>
        <MenuDivider />
        {/* Presets are grouped in ONE kit submenu (RM-433). The trigger label
            stays the constant "Column views" — never the active preset — and
            the outer View trigger keeps its stable "View columns" label. */}
        <DropdownSubmenu id="glide-column-views" label="Column views" width="w-64">
          {presetsAll.map(preset => {
            const active = activeId === preset.id;
            return (
              <DropdownItem
                key={preset.id}
                selected={active}
                onClick={() => { model.applyPreset(preset.id); setOpen(false); }}
                trailing={active ? <Check width={glyph} height={glyph} className="shrink-0" /> : undefined}
              >
                {preset.name}
              </DropdownItem>
            );
          })}
        </DropdownSubmenu>
        {extraItems ? (
          <>
            <MenuDivider />
            {extraItems}
          </>
        ) : null}
      </DropdownMenu>
      <GlideColumnManagerDialog
        open={managerOpen}
        onClose={() => setManagerOpen(false)}
        model={model}
        theme={buttonTheme}
      />
    </span>
  );
}
