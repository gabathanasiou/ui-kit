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
 * `withGlideCellTint`) beside a normal default-bg cell. Click either cell:
 * the tinted cell keeps its purple hue under a low-alpha selection wash (never
 * the flat grey/blue slab), while the default cell keeps the existing opaque
 * `accentLight` selection tint.
 */

const COLUMNS: GlideSheetColumn[] = [
  { key: 'value', label: 'Value', width: 132 },
  { key: 'plain', label: 'Default', width: 132 },
];
const EDITABLE = new Set(['value']);

const TINTS: Record<GlideMode, { bg: string; text: string; label: string; testId: string }> = {
  light: { bg: '#f5f3ff', text: '#5b21b6', label: 'Light', testId: 'glide-colored-light' },
  dark: { bg: '#231d33', text: '#e9d5ff', label: 'Dark', testId: 'glide-colored-dark' },
};

interface ColoredRow extends Record<string, string> {
  value: string;
  plain: string;
}

const INITIAL_ROW: ColoredRow = { value: 'Custom value', plain: 'Default cell' };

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
    // A normal default-bg cell (no own tint) keeps the stock opaque selection tint.
    return staticCell(r.plain);
  }, [tint.bg, tint.text]);

  return (
    <div className="min-w-[260px] flex-1" data-testid={tint.testId}>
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
      turning the flat grey/blue slab. Click <b>Default cell</b> to see the unchanged opaque
      selection tint.
    </p>
  </div>
);
