import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { GridCellKind, TextCellEntry, type Item } from '@glideapps/glide-data-grid';
import { PickerField } from '../PickerField';
import { nativeFocusScroll } from '../floating/focusScroll';
import type { PickerItem } from '../pickerModel';
import type { SearchMenuGroup } from '../searchMenuModel';
import { useCurrentDocument } from '../popout';
import { MenuDensityProvider } from '../menuDensity';

/**
 * Cell editors for `GlideSheet` — the seam where kit surfaces live INSIDE a
 * Glide cell.
 *
 * Glide's overlay editor is real DOM painted over the canvas while a cell is
 * open, so anything the kit ships can run in it (the rest of the grid stays
 * canvas). Two editor kinds are enough for spreadsheet-style grids:
 *
 *  - `text`  — a plain field (Enter commits, Escape cancels, Tab moves on);
 *  - `select` — a `PickerField` in its `inline` cell appearance, so the kit's
 *    ONE value picker (SearchMenu panel, groups, create-from-typed) is what
 *    opens in the cell + underneath it.
 *
 * `createGlideCellEditor` MUST be built once per grid lifetime (the caller
 * keeps config in a ref): recreating it builds new editor component types and
 * remounts an open overlay, which drops in-progress typing.
 */

export interface GlideTextEditor {
  kind: 'text';
  align?: 'left' | 'center' | 'right';
  uppercase?: boolean;
  placeholder?: string;
}

export interface GlideSelectEditor {
  kind: 'select';
  /** The catalogue. `resolveBy` decides whether the stored value is the id or
   *  the label. */
  items: PickerItem[];
  groups?: SearchMenuGroup[];
  resolveBy?: 'id' | 'label';
  placeholder?: string;
  /** Seed the panel with a value that differs from the rendered display text
   *  (an id-keyed picker whose cell shows a name). */
  seedValue?: string;
  /** `accordion` folds the groups, `open` lists them expanded. */
  browse?: 'open' | 'accordion';
  panelMinWidth?: number;
  /** Create-from-typed: label + hand-off for a value the catalogue lacks. */
  createLabel?: (typed: string) => string;
  onCreateItem?: (value: string) => void;
}

export type GlideColumnEditor = GlideTextEditor | GlideSelectEditor;

export interface GlideEditorOptions {
  readOnlyRef: React.MutableRefObject<boolean>;
  columns: { key: string; align?: 'left' | 'center' | 'right' }[];
  /** Reads the STORED cell value (used to decide whether a typed first key
   *  already replaced the value). */
  getValue: (row: number, colKey: string) => string;
  /** Per-column editors; columns without an entry use Glide's own editor. */
  editors?: Record<string, GlideColumnEditor>;
  /** Per-(row, column) editor — wins over `editors` when the options depend on
   *  the row. */
  getEditor?: (row: number, colKey: string) => GlideColumnEditor | undefined | null;
  /** Host for the picker panel (Glide's overlay layer). */
  portalRef: React.MutableRefObject<HTMLElement | null>;
  /** Glide's reported column → data column offset. Grids with a row-marker
   *  column use 1; marker-less grids use 0. */
  columnOffset?: number;
}

interface EditorBox {
  cfg: GlideColumnEditor | null;
  align?: 'left' | 'center' | 'right';
  /** Monotonic id: the SAME component instance is reused across sessions, so
   *  mount-only effects need to know a new session started. */
  activation: number;
  /** The first key was typed into the grid, not this field — do not select. */
  selectAllOnOpen: boolean;
  /** The host's stored value before any typed-key seed — select-only pickers
   *  must open on this actual value (never the typed character). */
  originalValue: string;
  portal: HTMLElement | null;
}

export function createGlideCellEditor(getOpts: () => GlideEditorOptions | null) {
  const boxes = new Map<string, { current: EditorBox | null }>();
  const components = new Map<string, React.FunctionComponent<any>>();
  let activationCounter = 0;

  const editorFor = (colKey: string) => {
    let box = boxes.get(colKey);
    if (!box) {
      box = { current: null };
      boxes.set(colKey, box);
    }
    let Editor = components.get(colKey);
    if (!Editor) {
      Editor = (props: any) => {
        const { value: cellValue, onChange, onBaselineChange, onFinishedEditing, isHighlighted, validatedSelection, initialValue, pickerInputMode } = props;
        const selectOnly = pickerInputMode === 'select-only';
        const current = box!.current as EditorBox;
        const { cfg, align, activation, selectAllOnOpen, originalValue, portal } = current;
        const latestRef = useRef(cellValue);
        const committedRef = useRef(false);
        const inputRef = useRef<HTMLInputElement>(null);
        const selectRootRef = useRef<HTMLDivElement>(null);
        const customData = cellValue?.kind === GridCellKind.Custom
          ? (cellValue.data as { kind?: string; value?: string } | undefined)
          : undefined;
        const isActionField = customData?.kind === 'kit-action-field';
        const fieldText = isActionField ? String(customData?.value ?? '') : String(cellValue?.data ?? '');

        const push = (next: string, asBaseline = false) => {
          // An action-field cell stays CUSTOM while typing (flipping kinds
          // mid-edit remounts the overlay); its payload carries the edited
          // value, and the host extracts it on commit.
          const base = latestRef.current?.kind === GridCellKind.Custom && (latestRef.current.data as { kind?: string } | undefined)?.kind === 'kit-action-field'
            ? latestRef.current
            : cellValue?.kind === GridCellKind.Custom && (cellValue.data as { kind?: string } | undefined)?.kind === 'kit-action-field'
              ? cellValue
              : null;
          const cell = base
            ? { ...base, copyData: next, data: { ...(base.data as Record<string, unknown>), value: next, displayValue: next } }
            : { kind: GridCellKind.Text, data: next, displayData: next, allowOverlay: true };
          latestRef.current = cell;
          if (asBaseline && onBaselineChange) onBaselineChange(cell);
          else onChange(cell);
        };
        const finish = () => onFinishedEditing(committedRef.current ? latestRef.current : undefined);
        const finishTab = () => onFinishedEditing(
          committedRef.current ? latestRef.current : undefined,
          [1, 0] as unknown as Item,
        );
        const cancel = () => onFinishedEditing(undefined, [0, 0] as unknown as Item);

        useLayoutEffect(() => {
          if (activation < 0) return;
          const selectEditor = cfg?.kind === 'select';
          if (initialValue !== undefined) {
            /* Select pickers never seed the typed key as a value. An
               action-field TEXT editor still takes the typed character as its
               opening edit; a select editor only treats the typed key as the
               initial search query (ignored in select-only mode). A raw Text
               cell (whose overlay content reselect seeded with the typed
               character) is restored to the host's stored value as a baseline
               (no edit) so nothing mutates it. A custom cell (painted picker
               or action field) keeps its stored content and tells the overlay
               it is only a baseline; untouched dismissal commits nothing. */
            if (isActionField && !selectEditor) {
              push(initialValue);
            } else if (selectEditor) {
              if (!isActionField && cellValue?.kind === GridCellKind.Text && cellValue.data !== originalValue) {
                push(originalValue, true);
              } else {
                onBaselineChange?.(cellValue);
              }
            }
          }
          const el = inputRef.current;
          if (!el) return;
          /* Focus synchronously in the commit (inside the tap/click gesture)
             and never let the browser scroll the grid/page to reveal it. */
          el.focus({ preventScroll: !nativeFocusScroll(el) });
          // Select ONCE per activation: re-running on every keystroke would
          // select the character that was just typed.
          if (selectAllOnOpen) el.select();
          else el.setSelectionRange(el.value.length, el.value.length);
          // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [activation]);

        /* Select/picker editor: focus its PickerField input synchronously in
           the commit (inside the gesture) so the picker opens and Safari
           raises the keyboard from the tap itself, not from a passive effect.
           PickerField's onFocus opens the panel; defaultOpen remains a no-op. */
        useLayoutEffect(() => {
          if (activation < 0 || cfg?.kind !== 'select') return;
          const root = selectRootRef.current;
          if (!root) return;
          const field = root.querySelector<HTMLElement>('input, textarea, [data-search-trigger]');
          if (!field || field.ownerDocument.activeElement === field) return;
          field.focus({ preventScroll: !nativeFocusScroll(field) });
          // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [activation]);

        if (cfg === null) {
          return (
            <TextCellEntry
              style={align ? { textAlign: align } : undefined}
              highlight={isHighlighted}
              autoFocus={cellValue?.readonly !== true}
              disabled={cellValue?.readonly === true}
              altNewline
              value={fieldText}
              validatedSelection={validatedSelection}
              onChange={e => push(e.target.value)}
            />
          );
        }

        if (cfg.kind === 'text') {
          const apply = (raw: string) => push(cfg.uppercase ? raw.toUpperCase() : raw);
          return (
            <input
              ref={inputRef}
              className="ui-input ui-touch-editable"
              value={fieldText}
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                borderRadius: 0,
                background: 'transparent',
                textAlign: cfg.align ?? align,
                outline: 'none',
              }}
              placeholder={cfg.placeholder}
              onChange={e => apply(e.target.value)}
              onKeyDown={e => {
                // Enter commits without moving the selection: the canvas keeps
                // focus so arrow keys keep navigating.
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  e.stopPropagation();
                  const value = latestRef.current;
                  window.setTimeout(() => onFinishedEditing(value), 0);
                }
              }}
            />
          );
        }

        // select — the kit's ONE value picker, in its inline cell appearance.
        // A painted picker cell carries its seed on the custom payload (the
        // painted value may be a name while the picker is id-keyed).
        const custom = cellValue?.kind === GridCellKind.Custom
          ? (cellValue.data as { seedValue?: string; value?: string } | undefined)
          : undefined;
        const seed = cfg.seedValue ?? (custom
          ? custom.seedValue ?? custom.value ?? ''
          : originalValue);
        const handleChange = (values: string[]) => {
          committedRef.current = true;
          push(values[0] ?? '');
        };
        return (
          <div ref={selectRootRef} style={{ width: '100%', height: '100%' }} onKeyDown={e => e.stopPropagation()}>
            <PickerField
              appearance="inline"
              mode="single"
              values={seed ? [seed] : []}
              items={cfg.items}
              groups={cfg.groups}
              resolveBy={cfg.resolveBy ?? 'id'}
              onChange={handleChange}
              onExit={() => {
                if (committedRef.current) finish();
                else cancel();
              }}
              onTabExit={() => finishTab()}
              onEscape={() => {
                committedRef.current = false;
                cancel();
              }}
              placeholder={cfg.placeholder}
              style={{ height: '100%' }}
              defaultOpen
              autoFocus
              /* Select-only (RM-550): open the panel on the first tap with no
                 text entry/search/new entry or soft keyboard; existing values
                 still select/commit/cancel and Escape + arrows/Enter navigate. */
              inputReadOnly={selectOnly}
              initialQuery={selectOnly ? undefined : initialValue}
              selectAllOnOpen={selectAllOnOpen}
              browse={cfg.browse}
              panelMinWidth={cfg.panelMinWidth}
              createLabel={selectOnly ? undefined : cfg.createLabel}
              onCreateItem={selectOnly ? undefined : cfg.onCreateItem}
              portalTarget={portal}
              allowFreeText={false}
            />
          </div>
        );
      };
      /* Glide cell editors are pickers/dropdowns: every menu they open
         (PickerField panel, create rows, nested menus) carries compact density
         through the React portal. Coarse pointers keep the coarse tokens. */
      const InnerEditor = Editor;
      Editor = (props: any) => (
        <MenuDensityProvider density="compact">
          <InnerEditor {...props} />
        </MenuDensityProvider>
      );
      components.set(colKey, Editor);
    }
    return { Editor, box };
  };

  return (cellData: any): { editor: React.FunctionComponent<any>; disablePadding?: boolean; styleOverride?: React.CSSProperties } | undefined => {
    const opts = getOpts();
    if (!opts) return undefined;
    const { readOnlyRef, columns, getValue, editors, getEditor, portalRef } = opts;
    const columnOffset = opts.columnOffset ?? 0;
    if (readOnlyRef.current) return undefined;
    const loc = cellData?.location as Item | undefined;
    // A painted picker cell opens the SAME column `select` editor as a text
    // picker: the cell is only the closed face (see controlCells.tsx).
    const customKind = cellData?.kind === GridCellKind.Custom
      ? (cellData.data as { kind?: string } | undefined)?.kind
      : undefined;
    const isKitPicker = customKind === 'kit-picker';
    const isKitActionField = customKind === 'kit-action-field';
    if (!loc || (cellData.kind !== GridCellKind.Text && !isKitPicker && !isKitActionField) || cellData.readonly === true) return undefined;
    const [col, row] = loc;
    const colDef = columns[col - columnOffset];
    if (!colDef) return undefined;
    const colKey = colDef.key;
    let cfg = getEditor ? getEditor(row, colKey) : editors?.[colKey];
    if (cfg?.kind === 'text' && cfg.align === undefined && colDef.align) cfg = { ...cfg, align: colDef.align };
    const alignedStock = !cfg && (colDef.align === 'center' || colDef.align === 'right');
    if (!cfg && !alignedStock && !isKitActionField) return undefined;

    const stored = String(getValue(row, colKey) ?? '');
    const pickerSeed = isKitPicker
      ? String((cellData.data as { seedValue?: string; value?: string }).seedValue
        ?? (cellData.data as { value?: string }).value ?? '')
      : String(cellData.data ?? '');
    const selectAllOnOpen = stored === pickerSeed;
    const { Editor, box } = editorFor(colKey);
    box.current = {
      cfg: cfg ?? null,
      align: colDef.align,
      activation: ++activationCounter,
      selectAllOnOpen,
      originalValue: stored,
      portal: portalRef.current,
    };
    if (!cfg || cfg.kind === 'text') return { editor: Editor };
    return { editor: Editor, disablePadding: true, styleOverride: { overflow: 'visible' } };
  };
}

/**
 * Escape while a cell editor is open cancels JUST that edit — an enclosing
 * dialog's Escape handler would otherwise close the whole modal before Glide
 * sees the key. Spread the result onto the DataEditor.
 */
export function useGlideEscapeCancel(): {
  onCellActivated: () => void;
  onFinishedEditing: () => void;
} {
  const currentDocument = useCurrentDocument();
  const guard = React.useMemo(() => {
    const win = (currentDocument ?? (typeof document !== 'undefined' ? document : null))?.defaultView;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') e.preventDefault();
    };
    return {
      onCellActivated: () => win?.addEventListener('keydown', onKey, true),
      onFinishedEditing: () => win?.removeEventListener('keydown', onKey, true),
    };
  }, [currentDocument]);
  useEffect(() => guard.onFinishedEditing, [guard]);
  return guard;
}
