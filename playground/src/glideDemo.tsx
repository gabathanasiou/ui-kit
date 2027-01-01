import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Plus, RotateCcw, Undo2 } from 'lucide-react';
import {
  Button,
  Checkbox,
  PickerField,
  useKitTheme,
} from '../../src/index';
import {
  GlideSheet,
  GridCellKind,
  CONTROL_LANE,
  kitBadgeCell,
  kitFieldCell,
  kitGlyphCell,
  kitGlyphGroupCell,
  glideCellColors,
  kitPickerCell,
  staticCell,
  seededTextCell,
  textCell,
  type GlideSheetColumn,
  type GlideSheetEdit,
  type GlideColumnEditor,
  type GlideSheetApi,
} from '../../src/glide';
import { inputCls } from '../../src/input';

/**
 * Glide showcase demos — all interactive cells are NATIVE to the canvas:
 *  - `CrewCardDemo` rebuilds the Day Manager crew card with DOM chrome
 *    (kit Checkbox / PickerField / Button) around a GlideSheet whose cells are
 *    painted pickers, a painted trash glyph and plain editable text.
 *  - `CellGalleryDemo` shows every cell kind side by side: read-only, editable,
 *    locked, toggle, painted picker, painted glyph action and badge.
 *  - `CellLayoutsDemo` lays native actions, morph fields and pickers out as
 *    columns — no DOM boxes pinned over cells.
 *  - `ButtonTypesDemo` pairs painted glyph actions with one-click morph field
 *    cells (the real kit MorphSearchField / MorphActionField open in the
 *    built-in overlay editor).
 */

type DemoSheetName = 'crew' | 'gallery' | 'layouts' | 'buttons';
interface DemoRect { x: number; y: number; width: number; height: number }
interface DemoPoint { x: number; y: number }
interface GlideDemoBridge {
  cellBounds(sheet: DemoSheetName, row: number, colKey: string): DemoRect | null;
  chevronCenter(sheet: DemoSheetName, row: number, colKey: string): DemoPoint | null;
  glyphCenter(sheet: DemoSheetName, row: number, colKey: string, index?: number, count?: number): DemoPoint | null;
}

declare global {
  interface Window { __glideDemo?: GlideDemoBridge }
}

/* Dev-only geometry bridge: the canvas is not queryable, so specs resolve
   cell/lane points from each sheet's own `getCellBounds` (the same contract
   as `window.__glideNativeCells`). */
const DEMO_SHEETS: Partial<Record<DemoSheetName, React.RefObject<GlideSheetApi | null>>> = {};

function demoCellRect(sheet: DemoSheetName, row: number, colKey: string): DemoRect | null {
  const api = DEMO_SHEETS[sheet]?.current;
  const bounds = api?.getCellBounds(row, colKey);
  return bounds ? { x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height } : null;
}

function useDemoSheet(sheet: DemoSheetName, apiRef: React.RefObject<GlideSheetApi | null>): void {
  useEffect(() => {
    DEMO_SHEETS[sheet] = apiRef;
    if (typeof window !== 'undefined') {
      window.__glideDemo = {
        cellBounds: (s, row, colKey) => demoCellRect(s, row, colKey),
        chevronCenter: (s, row, colKey) => {
          const bounds = demoCellRect(s, row, colKey);
          if (!bounds) return null;
          const lane = Math.min(CONTROL_LANE, bounds.width);
          return { x: bounds.x + bounds.width - lane / 2, y: bounds.y + bounds.height / 2 };
        },
        glyphCenter: (s, row, colKey, index = 0, count = 1) => {
          const bounds = demoCellRect(s, row, colKey);
          if (!bounds) return null;
          if (count > 1) {
            const segment = bounds.width / count;
            return { x: bounds.x + segment * (index + 0.5), y: bounds.y + bounds.height / 2 };
          }
          // Single glyph buttons use the full-cell lane: the painted icon is centred.
          return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
        },
      };
    }
    return () => {
      if (DEMO_SHEETS[sheet] === apiRef) delete DEMO_SHEETS[sheet];
      if (typeof window !== 'undefined' && Object.keys(DEMO_SHEETS).length === 0) delete window.__glideDemo;
    };
  }, [sheet, apiRef]);
}

/* ── Fixtures (the reference card's content) ─────────────────────────────── */

interface Location { id: string; name: string }

const LOCATIONS: Location[] = [
  { id: 'loc-piccadilly', name: "Piccadilly Circus, St. James's, East" },
  { id: 'loc-unit', name: 'Unit Base — Battersea' },
  { id: 'loc-stage', name: 'Stage 4 — Pinewood' },
];

const PEOPLE = {
  john: 'JOHN DOE',
  makis: 'MAKIS GOUDOUMIS',
  arthur: 'ARTHUR S. BLACK',
} as const;

const ROLES = ['Unit Production Manager', '1st AD'] as const;
type CrewRole = typeof ROLES[number];

interface CrewRow {
  id: string;
  role: CrewRole | 'Camera Operator';
  person: string;
  reportToId: string;
  call: string;
}

let rowSeq = 0;
const nextRowId = () => `crew-${++rowSeq}`;

const INITIAL_ROWS: CrewRow[] = [
  { id: 'crew-a', role: 'Unit Production Manager', person: PEOPLE.john, reportToId: 'loc-piccadilly', call: '08:00' },
  { id: 'crew-b', role: 'Unit Production Manager', person: PEOPLE.makis, reportToId: 'loc-piccadilly', call: '08:00' },
  { id: 'crew-c', role: '1st AD', person: PEOPLE.arthur, reportToId: 'loc-piccadilly', call: '08:00' },
];

const locationName = (id: string) => LOCATIONS.find(l => l.id === id)?.name ?? '';

/** Flattens the domain rows into the string map GlideSheet reads. */
function toGridRows(rows: CrewRow[]): Record<string, string>[] {
  return rows.map(row => ({
    id: row.id,
    role: row.role,
    person: row.person,
    reportToId: row.reportToId,
    reportTo: locationName(row.reportToId),
    call: row.call,
  }));
}

/* ── 1. Crew card ────────────────────────────────────────────────────────── */

const CREW_COLUMNS: GlideSheetColumn[] = [
  { key: 'role', label: 'Role', width: 210 },
  { key: 'person', label: 'Person', width: 190 },
  { key: 'reportTo', label: 'Report To', width: 220 },
  { key: 'call', label: 'Call', width: 80, align: 'center' },
  { key: 'actions', label: '', width: 44 },
];

const CREW_EDITABLE = new Set(['person', 'reportTo', 'call']);

export const CrewCardDemo: React.FC = () => {
  const kit = useKitTheme();
  const colors = useMemo(() => glideCellColors(kit?.mode ?? 'light'), [kit?.mode]);
  const sheetApi = React.useRef<GlideSheetApi | null>(null);
  useDemoSheet('crew', sheetApi);
  const [rows, setRows] = useState<CrewRow[]>(INITIAL_ROWS);
  const [history, setHistory] = useState<CrewRow[][]>([]);
  const [readOnly, setReadOnly] = useState(false);
  const [deptIncluded, setDeptIncluded] = useState(true);
  const [deptReportTo, setDeptReportTo] = useState('loc-piccadilly');
  const [precall, setPrecall] = useState('');
  const [status, setStatus] = useState('no edits yet');
  const [commitCount, setCommitCount] = useState(0);

  const gridRows = useMemo(() => toGridRows(rows), [rows]);

  const commit = useCallback((next: CrewRow[]) => {
    setHistory(h => [...h.slice(-19), rows]);
    setRows(next);
    setCommitCount(c => c + 1);
  }, [rows]);

  const onCommit = useCallback((edits: GlideSheetEdit[]) => {
    // ONE state update for the whole operation: a commit is one undo entry.
    const next = rows.map(r => ({ ...r }));
    const byId = new Map(next.map(r => [r.id, r]));
    let changed = 0;
    for (const edit of edits) {
      const target = byId.get(gridRows[edit.row]?.id ?? '');
      if (!target) continue;
      // `person` and `reportTo` display labels but store ids/names themselves;
      // this demo stores the person NAME (resolveBy: 'label').
      if (edit.colKey === 'person') { target.person = edit.value; changed++; }
      else if (edit.colKey === 'reportTo') { target.reportToId = edit.value; changed++; }
      else if (edit.colKey === 'call') { target.call = edit.value; changed++; }
    }
    if (changed === 0) return;
    setStatus(`${edits.length} cell${edits.length === 1 ? '' : 's'} in one commit`);
    commit(next);
  }, [rows, gridRows, commit]);

  const openEditor = useCallback((row: number, colKey: string) => {
    sheetApi.current?.openCellEditor(row, colKey);
  }, []);

  const removeRow = useCallback((id: string) => {
    setStatus('row removed');
    commit(rows.filter(r => r.id !== id));
  }, [rows, commit]);

  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>, rowIndex: number) => {
    if (col.key === 'role') return staticCell(row.role, { themeOverride: { textDark: colors.muted } });
    if (col.key === 'person') {
      return kitPickerCell({
        value: row.person,
        label: `Person for ${row.role}`,
        placeholder: '—',
        onOpen: () => openEditor(rowIndex, 'person'),
      });
    }
    if (col.key === 'reportTo') {
      return kitPickerCell({
        value: row.reportTo,
        seedValue: row.reportToId,
        label: `Report to for ${row.person || row.role}`,
        placeholder: '—',
        onOpen: () => openEditor(rowIndex, 'reportTo'),
      });
    }
    if (col.key === 'actions') {
      return kitGlyphCell({
        icon: 'trash',
        label: `Remove ${row.person || row.role}`,
        tone: 'danger',
        lane: 'full',
        onActivate: () => removeRow(row.id),
      });
    }
    return seededTextCell(row.call, { displayData: row.call || '—', align: 'center' });
  }, [colors.muted, openEditor, removeRow]);

  const getEditor = useCallback((row: number, colKey: string): GlideColumnEditor | undefined => {
    if (colKey === 'person') {
      return {
        kind: 'select',
        items: Object.values(PEOPLE).map(name => ({ id: name, label: name })),
        resolveBy: 'label',
        placeholder: 'Select…',
        panelMinWidth: 220,
      };
    }
    if (colKey === 'reportTo') {
      return {
        kind: 'select',
        items: LOCATIONS.map(l => ({ id: l.id, label: l.name })),
        resolveBy: 'id',
        seedValue: gridRows[row]?.reportToId ?? '',
        placeholder: 'Select…',
        panelMinWidth: 320,
        browse: 'open',
      };
    }
    return undefined;
  }, [gridRows]);

  const undo = () => {
    setHistory(h => {
      if (h.length === 0) return h;
      setRows(h[h.length - 1]);
      setStatus('undone');
      return h.slice(0, -1);
    });
  };

  const addRole = () => {
    const role: CrewRole | 'Camera Operator' = 'Camera Operator';
    const next: CrewRow = { id: nextRowId(), role, person: '', reportToId: deptReportTo, call: '' };
    setStatus('role added');
    commit([...rows, next]);
  };

  return (
    <div
      className={`rounded-lg border border-[color:var(--ui-border)] overflow-hidden bg-[var(--ui-panel-bg)] ${deptIncluded ? '' : 'opacity-60'}`}
      data-testid="glide-crew-card"
    >
      {/* Department band — plain DOM chrome, exactly like the app's crew card. */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-2.5 py-1.5 bg-[var(--ui-card-bg)] border-b border-[color:var(--ui-border)]">
        <span data-testid="glide-crew-include">
          <Checkbox checked={deptIncluded} onChange={setDeptIncluded} variant="plain" />
        </span>
        <span className="text-[11px] font-semibold text-[color:var(--ui-text)]">Production</span>
        <span className="ml-auto flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-wider text-[color:var(--ui-text-faint)]">Report to</span>
            <span data-testid="glide-crew-report-to">
              <PickerField
                appearance="chip"
                mode="single"
                values={deptReportTo ? [deptReportTo] : []}
                items={LOCATIONS.map(l => ({ id: l.id, label: l.name }))}
                resolveBy="id"
                display="names"
                onChange={values => setDeptReportTo(values[0] ?? '')}
                panelMinWidth={320}
                placeholder="—"
              />
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-wider text-[color:var(--ui-text-faint)]">Pre-call</span>
            <input
              className={`${inputCls('sm')} w-24`}
              value={precall}
              placeholder="-"
              onChange={e => setPrecall(e.target.value)}
              data-testid="glide-crew-precall"
            />
          </span>
        </span>
      </div>

      <GlideSheet
        dataAttr="data-glide-crew"
        columns={CREW_COLUMNS}
        rows={gridRows}
        getCellContent={getCellContent}
        getEditor={getEditor}
        onCommit={onCommit}
        editableKeys={CREW_EDITABLE}
        readOnly={readOnly}
        apiRef={sheetApi}
        selectionKey="pg:glide:crew"
        baseRowHeight={38}
        baseHeaderHeight={34}
        fontSize={12.5}
        emptyLabel="No crew yet — add a role."
      />

      {/* Footer — kit Button, outside the canvas (a real DOM control). */}
      <div className="flex items-center gap-2 px-2 py-1.5 border-t border-[color:var(--ui-border)]">
        <Button variant="subtle" onClick={addRole} disabled={readOnly} data-testid="glide-crew-add-role">
          <Plus className="w-3 h-3" /> Add role
        </Button>
        <span className="ml-auto flex items-center gap-3 text-[11px] text-[color:var(--ui-text-faint)]">
          <span data-testid="glide-crew-status">{status}</span>
          <span data-testid="glide-crew-commits">{commitCount} commits</span>
          <Button
            variant="outline"
            onClick={undo}
            disabled={history.length === 0}
            data-testid="glide-crew-undo"
          >
            <Undo2 className="w-3 h-3" /> Undo
          </Button>
        </span>
      </div>
    </div>
  );
};

/* ── 2. Cell gallery ─────────────────────────────────────────────────────── */

const GALLERY_COLUMNS: GlideSheetColumn[] = [
  { key: 'kind', label: 'Cell', width: 110 },
  { key: 'editable', label: 'Editable', width: 150 },
  { key: 'locked', label: 'Locked', width: 120 },
  { key: 'toggle', label: 'Toggle', width: 80, align: 'center' },
  { key: 'picker', label: 'Picker', width: 150 },
  { key: 'button', label: 'Painted action', width: 170 },
  { key: 'badge', label: 'Badge', width: 130 },
];

const GALLERY_EDITABLE = new Set(['editable', 'toggle', 'picker']);

interface GalleryRow {
  id: string;
  kind: string;
  editable: string;
  locked: string;
  toggle: boolean;
  picker: string;
}

const GALLERY_ROWS: GalleryRow[] = [
  { id: 'g1', kind: 'primary', editable: 'Type here', locked: 'Locked', toggle: true, picker: 'Production' },
  { id: 'g2', kind: 'subtle', editable: 'Multi-cell select', locked: 'Locked', toggle: false, picker: 'Camera' },
  { id: 'g3', kind: 'outline', editable: 'Fill down', locked: 'Locked', toggle: true, picker: 'Art' },
  { id: 'g4', kind: 'danger', editable: 'Paste a block', locked: 'Locked', toggle: false, picker: 'Sound' },
  { id: 'g5', kind: 'primary', editable: '', locked: 'Locked', toggle: false, picker: '' },
];

const PICKER_OPTIONS = ['Production', 'Camera', 'Art', 'Sound'];
const BADGE_LABELS = ['INT DAY', 'EXT NIGHT', 'MORNING', 'HOLD', 'DONE'];
const BADGE_TONES = ['accent', 'neutral', 'warning', 'danger', 'success'] as const;
const GALLERY_ACTIONS = [
  { icon: 'check', label: 'Approve', tone: 'accent' },
  { icon: 'chevron', label: 'Open…', tone: 'neutral' },
  { icon: 'plus', label: 'Select', tone: 'neutral' },
  { icon: 'trash', label: 'Delete', tone: 'danger' },
  { icon: 'info', label: 'Info', tone: 'neutral' },
] as const;

export const CellGalleryDemo: React.FC = () => {
  const sheetApi = React.useRef<GlideSheetApi | null>(null);
  useDemoSheet('gallery', sheetApi);
  const kit = useKitTheme();
  const colors = useMemo(() => glideCellColors(kit?.mode ?? 'light'), [kit?.mode]);
  const [rows, setRows] = useState<GalleryRow[]>(GALLERY_ROWS);
  const [clicks, setClicks] = useState(0);
  const [lastClick, setLastClick] = useState('—');

  const gridRows = useMemo(
    () => rows.map(r => ({ ...r, toggle: String(r.toggle), badge: BADGE_LABELS[Number(r.id.slice(1)) - 1] ?? 'OK' })),
    [rows],
  );

  const onCommit = useCallback((edits: GlideSheetEdit[]) => {
    setRows(prev => prev.map((row, i) => {
      const rowEdits = edits.filter(e => e.row === i);
      if (rowEdits.length === 0) return row;
      const next = { ...row };
      for (const edit of rowEdits) {
        if (edit.colKey === 'editable') next.editable = edit.value;
        else if (edit.colKey === 'picker') next.picker = edit.value;
        else if (edit.colKey === 'toggle') next.toggle = edit.value === 'true';
      }
      return next;
    }));
  }, []);

  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>, rowIndex: number) => {
    if (col.key === 'kind') return staticCell(row.kind, { themeOverride: { textDark: colors.faint } });
    if (col.key === 'editable') return textCell(row.editable);
    if (col.key === 'locked') return staticCell('🔒 locked', { themeOverride: { textDark: colors.faint } });
    if (col.key === 'toggle') {
      return {
        kind: GridCellKind.Boolean,
        data: row.toggle === 'true',
        allowOverlay: false,
      };
    }
    if (col.key === 'picker') {
      return kitPickerCell({
        value: row.picker,
        label: `Department for row ${rowIndex + 1}`,
        placeholder: '—',
        onOpen: () => sheetApi.current?.openCellEditor(rowIndex, 'picker'),
      });
    }
    if (col.key === 'button') {
      const action = GALLERY_ACTIONS[rowIndex % GALLERY_ACTIONS.length];
      return kitGlyphCell({
        icon: action.icon,
        label: action.label,
        tone: action.tone,
        lane: 'full',
        onActivate: () => {
          setClicks(c => c + 1);
          setLastClick(`row ${rowIndex + 1} · ${action.label}`);
        },
      });
    }
    return kitBadgeCell({
      label: row.badge,
      tone: BADGE_TONES[rowIndex % BADGE_TONES.length],
    });
  }, [colors.faint]);

  const getEditor = useCallback((_row: number, colKey: string): GlideColumnEditor | undefined =>
    colKey === 'picker'
      ? { kind: 'select', items: PICKER_OPTIONS.map(v => ({ id: v, label: v })), resolveBy: 'label', placeholder: 'Department…', panelMinWidth: 200 }
      : undefined, []);

  return (
    <div className="pg-stack" data-testid="glide-gallery">
      <div className="row">
        <span className="label">Painted cells throughout: text and toggle edits use Glide’s built-in editor; the picker, action and badge are canvas paint.</span>
        <span className="text-[11px] text-[color:var(--ui-text-muted)]" data-testid="glide-gallery-clicks">
          clicks: {clicks}
        </span>
        <span className="text-[11px] text-[color:var(--ui-text-muted)]" data-testid="glide-gallery-last">
          last: {lastClick}
        </span>
        <Button
          variant="subtle"
          onClick={() => { setRows(GALLERY_ROWS); setClicks(0); setLastClick('—'); }}
          data-testid="glide-gallery-reset"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </Button>
      </div>
      <GlideSheet
        dataAttr="data-glide-gallery-sheet"
        columns={GALLERY_COLUMNS}
        rows={gridRows}
        getCellContent={getCellContent}
        getEditor={getEditor}
        onCommit={onCommit}
        editableKeys={GALLERY_EDITABLE}
        apiRef={sheetApi}
        selectionKey="pg:glide:gallery"
        baseRowHeight={34}
        baseHeaderHeight={32}
      />
    </div>
  );
};

/* ── 3. Cell layouts (native actions, morph fields and pickers in columns) ─ */

const LAYOUT_COLUMNS: GlideSheetColumn[] = [
  { key: 'label', label: 'Workflow', width: 150 },
  { key: 'actions', label: 'Painted actions', width: 150 },
  { key: 'field', label: 'Morph field', width: 210 },
  { key: 'picker', label: 'Value picker', width: 210 },
];

const LAYOUT_ROWS = [
  { id: 'l1', label: 'Row actions' },
  { id: 'l2', label: 'Search' },
  { id: 'l3', label: 'Create + assign' },
  { id: 'l4', label: 'Mode switch' },
];

const LAYOUT_EDITABLE = new Set(['field', 'picker']);
const MODE_OPTIONS = [
  { id: 'day', label: 'Day' },
  { id: 'night', label: 'Night' },
  { id: 'magic', label: 'Magic hour' },
];

/** Native cells line up like any other columns: painted action groups,
 *  one-click morph fields and painted pickers — nothing pinned over the grid. */
export const CellLayoutsDemo: React.FC = () => {
  const sheetApi = React.useRef<GlideSheetApi | null>(null);
  useDemoSheet('layouts', sheetApi);
  const [status, setStatus] = useState('—');
  const [dept, setDept] = useState('');
  const [terms, setTerms] = useState<Record<string, string>>({});
  const [added, setAdded] = useState<Record<string, string>>({});
  const [modeValue, setModeValue] = useState('day');

  const rows = useMemo(
    () => LAYOUT_ROWS.map(r => ({ id: r.id, label: r.label })),
    [],
  );

  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>, rowIndex: number) => {
    if (col.key === 'label') return staticCell(row.label);
    if (col.key === 'actions') {
      if (row.id !== 'l1') return staticCell('');
      return kitGlyphGroupCell({
        lane: 'full',
        buttons: [
          { icon: 'check', label: 'Approve', tone: 'accent', onActivate: () => setStatus('approved row 1') },
          { icon: 'x', label: 'Hold', tone: 'neutral', onActivate: () => setStatus('held row 1') },
          { icon: 'trash', label: 'Delete', tone: 'danger', onActivate: () => setStatus('deleted row 1') },
        ],
      });
    }
    if (col.key === 'field') {
      if (row.id === 'l2') {
        return kitFieldCell({
          mode: 'search',
          label: 'Search',
          value: terms.l2 ?? '',
          placeholder: 'Search…',
          onSubmit: value => {
            setTerms(t => ({ ...t, l2: value }));
            setStatus(`search “${value}”`);
          },
        });
      }
      if (row.id === 'l3') {
        return kitFieldCell({
          mode: 'action',
          label: 'Add',
          value: added.l3 ?? '',
          placeholder: 'New value…',
          onSubmit: value => {
            setAdded(a => ({ ...a, l3: value }));
            setStatus(`added “${value}”`);
          },
        });
      }
      return staticCell('');
    }
    if (col.key === 'picker') {
      if (row.id === 'l3') {
        return kitPickerCell({
          value: dept,
          label: 'Assign department',
          placeholder: 'Assign…',
          onOpen: () => sheetApi.current?.openCellEditor(rowIndex, 'picker'),
        });
      }
      if (row.id === 'l4') {
        return kitPickerCell({
          value: MODE_OPTIONS.find(o => o.id === modeValue)?.label ?? modeValue,
          label: 'Mode',
          placeholder: 'Mode…',
          onOpen: () => sheetApi.current?.openCellEditor(rowIndex, 'picker'),
        });
      }
      return staticCell('');
    }
    return staticCell('');
  }, [terms, added, dept, modeValue]);

  const getEditor = useCallback((row: number, colKey: string): GlideColumnEditor | undefined => {
    if (colKey !== 'picker') return undefined;
    const id = LAYOUT_ROWS[row]?.id;
    if (id === 'l3') {
      return {
        kind: 'select',
        items: PICKER_OPTIONS.map(v => ({ id: v, label: v })),
        resolveBy: 'label',
        placeholder: 'Department…',
        panelMinWidth: 220,
      };
    }
    if (id === 'l4') {
      return {
        kind: 'select',
        items: MODE_OPTIONS,
        resolveBy: 'id',
        placeholder: 'Mode…',
        panelMinWidth: 180,
      };
    }
    return undefined;
  }, []);

  const onCommit = useCallback((edits: GlideSheetEdit[]) => {
    for (const edit of edits) {
      if (edit.colKey !== 'picker') continue;
      const id = LAYOUT_ROWS[edit.row]?.id;
      if (id === 'l3') {
        setDept(edit.value);
        setStatus(`assigned ${edit.value}`);
      } else if (id === 'l4') {
        setModeValue(edit.value);
        setStatus(`mode ${edit.value}`);
      }
    }
  }, []);

  return (
    <div className="pg-stack" data-testid="glide-layouts">
      <div className="row">
        <span className="label">
          Rows pair a painted action group, morph fields and picker lanes with their built-in editors.
        </span>
        <span className="text-[11px] text-[color:var(--ui-text-muted)]" data-testid="glide-layout-status">
          last: {status}
        </span>
      </div>
      <GlideSheet
        dataAttr="data-glide-layout-sheet"
        columns={LAYOUT_COLUMNS}
        rows={rows}
        getCellContent={getCellContent}
        getEditor={getEditor}
        onCommit={onCommit}
        editableKeys={LAYOUT_EDITABLE}
        apiRef={sheetApi}
        selectionKey="pg:glide:layouts"
        baseRowHeight={44}
        baseHeaderHeight={32}
      />
    </div>
  );
};

/* ── 4. Button & field cells ─────────────────────────────────────────────── */

const BUTTON_COLUMNS: GlideSheetColumn[] = [
  { key: 'step', label: 'Step', width: 110 },
  { key: 'drawn', label: 'Painted action', width: 170 },
  { key: 'search', label: 'Morph to search', width: 220 },
  { key: 'add', label: 'Text box', width: 220 },
];

const BUTTON_ROWS = [
  { id: 'b1', label: 'Approve', variant: 'primary', icon: 'check', tone: 'accent' },
  { id: 'b2', label: 'Open…', variant: 'subtle', icon: 'chevron', tone: 'neutral' },
  { id: 'b3', label: 'Select', variant: 'outline', icon: 'plus', tone: 'neutral' },
  { id: 'b4', label: 'Delete', variant: 'danger-ghost', icon: 'trash', tone: 'danger' },
] as const;

const BUTTON_EDITABLE = new Set(['search', 'add']);

/** Painted glyph actions beside one-click morph fields: the cell is the closed
 *  button face; clicking it opens the real kit MorphSearchField /
 *  MorphActionField in Glide's built-in overlay editor. */
export const ButtonTypesDemo: React.FC = () => {
  const sheetApi = React.useRef<GlideSheetApi | null>(null);
  useDemoSheet('buttons', sheetApi);
  const [terms, setTerms] = useState<Record<string, string>>({});
  const [added, setAdded] = useState<Record<string, string>>({});
  const [status, setStatus] = useState('—');

  const gridRows = useMemo(
    () => BUTTON_ROWS.map(r => ({
      id: r.id,
      step: r.variant,
      label: r.label,
    })),
    [],
  );

  const onCommit = useCallback(() => {}, []);

  const getCellContent = useCallback((col: GlideSheetColumn, row: Record<string, string>, rowIndex: number) => {
    const def = BUTTON_ROWS[rowIndex];
    if (!def) return staticCell('');
    if (col.key === 'step') return staticCell(row.step);
    if (col.key === 'drawn') {
      return kitGlyphCell({
        icon: def.icon,
        label: def.label,
        tone: def.tone,
        lane: 'full',
        onActivate: () => setStatus(`clicked ${def.label}`),
      });
    }
    if (col.key === 'search') {
      return kitFieldCell({
        mode: 'search',
        label: 'Search',
        value: terms[def.id] ?? '',
        placeholder: 'Search…',
        onSubmit: value => {
          setTerms(t => ({ ...t, [def.id]: value }));
          setStatus(`search “${value}”`);
        },
      });
    }
    return kitFieldCell({
      mode: 'action',
      label: 'Add',
      value: added[def.id] ?? '',
      placeholder: 'New value…',
      onSubmit: value => {
        setAdded(a => ({ ...a, [def.id]: value }));
        setStatus(`added “${value}”`);
      },
    });
  }, [terms, added]);

  return (
    <div className="pg-stack" data-testid="glide-buttons">
      <div className="row">
        <span className="label">
          The action column is painted on the canvas; Search and Add open the kit morph field in the overlay editor.
        </span>
        <span className="text-[11px] text-[color:var(--ui-text-muted)]" data-testid="glide-buttons-status">
          last: {status}
        </span>
      </div>
      <GlideSheet
        dataAttr="data-glide-button-sheet"
        columns={BUTTON_COLUMNS}
        rows={gridRows}
        getCellContent={getCellContent}
        onCommit={onCommit}
        editableKeys={BUTTON_EDITABLE}
        apiRef={sheetApi}
        selectionKey="pg:glide:buttons"
        baseRowHeight={38}
        baseHeaderHeight={32}
      />
    </div>
  );
};

/* ── Capability notes ────────────────────────────────────────────────────── */

export const CapabilityNotes: React.FC = () => (
  <ul className="pg-stack" style={{ margin: 0, paddingLeft: 16, fontSize: 11.5, lineHeight: 1.6, color: 'var(--ui-text-muted)' }}>
    <li><b>Per-cell lock</b> — a cell's own <code>readonly</code> flag. Mix locked and editable cells in one row; the editable wash only paints the ones you can write.</li>
    <li><b>Painted controls</b> — icon actions are native <code>kitGlyphCell</code> / <code>kitGlyphGroupCell</code> cells: full-cell hit lanes, tone hover wash, press flash, keyboard focus paint and Enter/Space activation all live on the canvas.</li>
    <li><b>Built-in editing</b> — text, boolean and numeric cells use Glide's own overlay editor; pickers are <code>kitPickerCell</code> (value + painted chevron lane) over the column's <code>select</code> editor; morph faces are <code>kitFieldCell</code>, whose one click opens the real kit <code>MorphSearchField</code> or <code>MorphActionField</code> in that same overlay editor.</li>
    <li><b>Kit panels in overlay editors</b> — <code>PickerField</code> / <code>SearchMenu</code> / morph fields are real DOM inside the editor, not boxes pinned to cells: Enter commits, Escape cancels, Tab moves on and coarse sizes apply.</li>
    <li><b>DOM chrome stays DOM</b> — the crew card's department band, Add role and Undo live outside the canvas as real kit controls; kit buttons there keep native focus, hover and tab order.</li>
    <li><b>Canvas cells</b> — Glide paints and hit-tests cells on one canvas with its own ARIA mirror; there is no per-cell DOM or CSS. Anything interactive is either a painted control cell or an overlay editor.</li>
    <li><b>Plumbing included</b> — range select, fill-down, copy/cut/paste/clear each commit ONCE via <code>onCommit</code> (one undo entry), with the app's paste interception so Glide never pastes twice.</li>
  </ul>
);
