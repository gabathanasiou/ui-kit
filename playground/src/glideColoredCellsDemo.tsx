import React, { useCallback, useMemo, useState } from 'react';
import { ThemeScope } from '../../src/index';
import {
  GlideSheet,
  GLIDE_SELECTION_WASH_ALPHA,
  staticCell,
  textCell,
  withGlideCellTint,
  type GlideSheetColumn,
  type GlideSheetEdit,
  type GlideMode,
} from '../../src/glide';

/**
 * Colour-aware selection specimen — one compact sheet in light mode and one
 * in dark mode. Each has a custom purple "Custom value" cell (the app's
 * `sourceStatusTheme('custom')` fills: `#f5f3ff` / `#231d33`, declared with
 * `withGlideCellTint`), a plain editable role-surface cell ("Editable", whose
 * `editableBg` is stamped by `GlideSheet` via `withGlideRoleSurface`) and a
 * static default-bg cell ("Default cell"). Clicking the tinted cell keeps its
 * purple hue under the low-alpha wash; the role-surface editable and default
 * cells both keep the existing opaque `accentLight` selection tint.
 */

const COLUMNS: GlideSheetColumn[] = [
  { key: 'value', label: 'Value', width: 110 },
  { key: 'editable', label: 'Editable', width: 110 },
  { key: 'plain', label: 'Default', width: 110 },
];
const EDITABLE = new Set(['value', 'editable']);

const TINTS: Record<GlideMode, { bg: string; text: string; label: string; testId: string }> = {
  light: { bg: '#f5f3ff', text: '#5b21b6', label: 'Light', testId: 'glide-colored-light' },
  dark: { bg: '#231d33', text: '#e9d5ff', label: 'Dark', testId: 'glide-colored-dark' },
};

interface ColoredRow extends Record<string, string> {
  value: string;
  editable: string;
  plain: string;
}

const INITIAL_ROW: ColoredRow = { value: 'Custom value', editable: 'Editable', plain: 'Default cell' };

const ModeSheet: React.FC<{ mode: GlideMode }> = ({ mode }) => {
  const tint = TINTS[mode];
  const [row, setRow] = useState<ColoredRow>(INITIAL_ROW);
  const rows = useMemo(() => [{ ...row }], [row]);

  const onCommit = useCallback((edits: GlideSheetEdit[]) => {
    if (!edits[0]) return;
    setRow(prev => ({ ...prev, [edits[0].colKey]: edits[0].value }));
  }, []);

  const getCellContent = useCallback((col: GlideSheetColumn, r: Record<string, string>) => {
    if (col.key === 'value') {
      return withGlideCellTint(textCell(r.value), { bg: tint.bg, text: tint.text });
    }
    // A plain editable cell gets GlideSheet's automatic editableBg role surface
    // (glideRoleBg marker) — selection keeps the opaque accentLight tint.
    if (col.key === 'editable') return textCell(r.editable);
    // A static default-bg cell (no role surface, no tint) keeps it too.
    return staticCell(r.plain);
  }, [tint.bg, tint.text]);

  return (
    <div className="min-w-[360px] flex-1" data-testid={tint.testId}>
      <ThemeScope mode={mode} className={`pg-surface-${mode}`}>
        <div className="label mb-1 text-[11px] font-semibold uppercase tracking-wider">{tint.label}</div>
        <GlideSheet
          columns={COLUMNS}
          rows={rows}
          getCellContent={getCellContent}
          onCommit={onCommit}
          editableKeys={EDITABLE}
          scrollable
          selectionKey={`pg:glide:colored:${mode}`}
          baseRowHeight={32}
          baseHeaderHeight={28}
          fontSize={12}
        />
      </ThemeScope>
    </div>
  );
};

export const ColoredCellsDemo: React.FC = () => (
  <div className="flex flex-wrap gap-3" data-testid="glide-colored-demo">
    <ModeSheet mode="light" />
    <ModeSheet mode="dark" />
    <p className="w-full text-[11px] leading-snug text-[color:var(--ui-text-muted)]">
      Click the purple <b>Custom value</b> cell: its fill keeps the purple hue under a
      low-alpha selection wash ({Math.round(GLIDE_SELECTION_WASH_ALPHA * 100)}% accent) instead of
      turning the flat grey/blue slab. <b>Editable</b> (an automatic role surface) and{' '}
      <b>Default cell</b> keep the unchanged opaque selection tint.
    </p>
  </div>
);
