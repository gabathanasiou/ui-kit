import React from 'react';
import { DemoCard } from '../shell/chrome';
import { ButtonTypesDemo, CapabilityNotes, CellLayoutsDemo, CellGalleryDemo, CrewCardDemo } from '../glideDemo';
import { RolesDemo } from '../glideRolesDemo';
import { ColumnViewDemo } from '../glideColumnManagerDemo';
import { ColoredCellsDemo } from '../glideColoredCellsDemo';
import { TableOutlineDemo } from '../glideTableOutlineDemo';
import { GlideHeightModesDemo } from '../glideHeightModesDemo';
import { RowDetailsDemo } from '../glideDetailsDemo';
import { PeekFocusAnnotationsDemo } from '../glideInteractionsDemo';

/* Glide data grid: the canvas spreadsheet primitives. The crew card is the
   Day Manager's real card rebuilt on the kit's GlideSheet; the gallery is the
   cell-kind menu (read-only / editable / locked / toggle / canvas button /
   badge / kit picker). */
export const GlideSection: React.FC = () => (
  <>
    <DemoCard
      id="table-outline"
      wide
      label="Table outline"
      testId="glide-table-outline-card"
    >
      <TableOutlineDemo />
    </DemoCard>

    <DemoCard
      id="glide-height-modes"
      wide
      label="Height modes & vertical spacing"
      testId="glide-height-modes-card"
    >
      <GlideHeightModesDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Column manager, View menu & personal presets"
      hint="Roadmap 402 / 433 / 441: one shared View menu + Manage columns… Columns dialog with a compact View row (ItemManagerDropdown current-view trigger; built-ins selectable only, personal views created/renamed/deleted inline with reserved/duplicate name guards) and one merged list (grouped Always / Frozen / Columns zones, hidden rows muted in place, visibility checkboxes, grip drag reorder, freeze toggles, search, compact reset actions). View → Column views quick-applies the same built-ins and personal views. The preview updates live as columns change."
      testId="glide-column-view-demo"
    >
      <ColumnViewDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Crew card — recreated on Glide"
      hint="The Day Manager crew card: kit Checkbox / PickerField / Button in the DOM chrome, the roster on a canvas grid. Role is read-only, Person and Report To open the kit PickerField in the cell, Call is a plain text edit, the trash is a single-click canvas cell, and every operation (edit, fill, paste, add, remove) is ONE commit — undo proves it."
      testId="glide-crew-demo"
    >
      <CrewCardDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Expandable row details — measured heights (RM-465)"
      hint="An expansion opens one full-width React detail region below its row body: placement summary + wrapping scene chips (Uncle Billy), measured with ResizeObserver and pinned to the row through scroll. Expand several, Expand all, open the narrow dark sheet and resize; arrows skip detail space, Tab reaches the disclosure and controls, Escape inside a detail collapses it and returns focus to its disclosure."
      testId="glide-details-demo"
    >
      <RowDetailsDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Cell peek, row focus mode and shared annotations (RM-473)"
      hint="Hold Space on a focused read-only cell for a read-only peek; release, Escape, blur or virtualizing the row closes it. Errors sort first in the annotation lane, repeated warnings carry a count, and hover/screen-reader/keyboard peek all show the same summary. Focus row quiets unrelated rows with a background-only wash while errors, selection and DOM controls keep contrast. Typing in the editable Stage cell and closing an editor never intercept Space; the edit count stays 0 for peek/focus."
      testId="glide-interactions-demo"
    >
      <PeekFocusAnnotationsDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Cell gallery"
      hint="Read-only, editable, locked, boolean toggle, canvas button (fires on a single click — no editor), badge and a kit picker, side by side in one grid. Try the hover row, the fill handle, and copying a block into another selection."
      testId="glide-gallery-demo"
    >
      <CellGalleryDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Coloured cells — selection keeps the tint"
      hint="A cell with its own background (withGlideCellTint / themeOverride.bgCell) keeps its hue when selected: the fork paints a low-alpha wash of the selection accent over the fill instead of the opaque grey/blue slab. Light and dark side by side — click the purple Custom value cell and the default cell."
      testId="glide-colored-cells-demo"
    >
      <ColoredCellsDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Semantic roles & hover policy"
      hint="Roadmap 400: editable, calculated, read-only, structural and action cells share one role model across the kit and app. Switch hover None / Cell / Row live — None removes decorative hover only; focus, clicks and glyph actions keep working."
      testId="glide-roles-demo"
    >
      <RolesDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Cell layouts — the cell as a container"
      hint="Real DOM cells are boxes the size of the cell: arrange a row of buttons, a morph field beside an adder, a picker plus Apply, a Seg — anything a panel can hold. No overlay editor, no floating panel; the controls live in the row."
      testId="glide-layouts-demo"
    >
      <CellLayoutsDemo />
    </DemoCard>

    <DemoCard
      wide
      label="Button & field cells"
      hint="Two ways to get a real control into a grid. Drawn buttons live ON the canvas: every variant/icon, with hover and focus painted (the canvas has no CSS). The last two columns are REAL kit components mounted over their cells (domCells): they keep focus, hover, animation and tab order, and morph in place — no floating editor."
      testId="glide-buttons-demo"
    >
      <ButtonTypesDemo />
    </DemoCard>

    <DemoCard
      wide
      label="What this can and cannot do"
      hint="The canvas model's boundary — and the plumbing that is already shared."
      testId="glide-notes"
    >
      <CapabilityNotes />
    </DemoCard>
  </>
);
