import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../vendor/glide-data-grid/dist/index.css';
import './playground.css';
import {
  Modal,
  ModalFooter,
  ModalFooterButton,
  ThemeScope,
} from '../../src/index';
import {
  GlideSheet,
  GlideTableSection,
  seededTextCell,
  staticCell,
  type GlideColumnEditor,
  type GlideSheetApi,
  type GlideSheetColumn,
  type GlideSheetEdit,
} from '../../src/glide';

interface Row { id: string; role: string; note: string }

const ROWS: Row[] = [
  { id: 'r0', role: 'Unit Production Manager', note: 'Call sheet' },
  { id: 'r1', role: '1st AD', note: 'Call sheet' },
  { id: 'r2', role: 'Gaffer', note: 'Call sheet' },
];
const COLUMNS: GlideSheetColumn[] = [
  { key: 'role', label: 'Role', width: 180 },
  { key: 'note', label: 'Note', width: 220 },
];
const EDITABLE = new Set(['note']);

declare global {
  interface Window {
    __editorLayerFixture?: {
      openEditor: (row?: number, col?: string) => void;
      bounds: (row: number, col: string) => { x: number; y: number; width: number; height: number } | null;
    };
  }
}

/** Test-only page: a parent modal with an open Glide overlay editor and a
 *  child modal whose action overlaps the editor. Engine comes from the shared
 *  localStorage switch (no provider override) so specs exercise both engines. */
function EditorLayerFixture() {
  const [parentOpen, setParentOpen] = useState(true);
  const [childOpen, setChildOpen] = useState(false);
  const [childResult, setChildResult] = useState('—');
  const [status, setStatus] = useState('idle');
  const [rows, setRows] = useState<Row[]>(ROWS);
  const apiRef = useRef<GlideSheetApi | null>(null);

  useEffect(() => {
    window.__editorLayerFixture = {
      openEditor: (row = 0, col = 'note') => apiRef.current?.openCellEditor(row, col),
      bounds: (row, col) => apiRef.current?.getCellBounds(row, col) ?? null,
    };
    return () => { delete window.__editorLayerFixture; };
  }, []);

  const getCellContent = useCallback((col: GlideSheetColumn, row: Row) => {
    if (col.key === 'role') return staticCell(row.role, { themeOverride: { textDark: '#a1a1aa' } });
    return seededTextCell(row.note, { displayData: row.note || '—' });
  }, []);

  const getEditor = useCallback((_row: number, colKey: string): GlideColumnEditor | undefined => (
    colKey === 'note' ? { kind: 'text', placeholder: 'Note' } : undefined
  ), []);

  const onCommit = useCallback((edits: GlideSheetEdit[]) => {
    setRows(prev => {
      const next = prev.map(r => ({ ...r }));
      for (const e of edits) if (e.colKey === 'note' && next[e.row]) next[e.row].note = e.value;
      return next;
    });
    setStatus(`${edits.length} commit`);
  }, []);

  return (
    <div className="p-6" data-testid="editor-layer-fixture">
      <Modal
        open={parentOpen}
        onClose={() => setParentOpen(false)}
        title="Parent — Glide editor"
        width="max-w-xl"
        footer={
          <ModalFooter>
            <ModalFooterButton className="click-outside-ignore" data-testid="fixture-open-child" onClick={() => setChildOpen(true)}>
              Open child modal
            </ModalFooterButton>
            <ModalFooterButton variant="ghost" onClick={() => setParentOpen(false)}>Close parent</ModalFooterButton>
          </ModalFooter>
        }
      >
        <div className="p-4 space-y-3">
          <p className="text-xs">Parent body. Open the Note editor, then open the child modal.</p>
          <GlideTableSection testId="fixture-glide-card">
            <GlideSheet
              dataAttr="data-fixture-glide"
              columns={COLUMNS}
              rows={rows}
              getCellContent={getCellContent}
              getEditor={getEditor}
              onCommit={onCommit}
              editableKeys={EDITABLE}
              apiRef={apiRef}
              selectionKey="fixture:glide"
              baseRowHeight={38}
              baseHeaderHeight={34}
              fontSize={12.5}
              hoverMode="cell"
            />
          </GlideTableSection>
          <div className="text-xs" data-testid="fixture-parent-status">status: {status}</div>
        </div>
      </Modal>

      <Modal
        open={childOpen}
        onClose={() => setChildOpen(false)}
        title="Child modal"
        width="max-w-md"
        footer={
          <ModalFooter>
            <ModalFooterButton variant="ghost" data-testid="fixture-child-cancel" onClick={() => setChildOpen(false)}>Cancel</ModalFooterButton>
            <ModalFooterButton data-testid="fixture-child-confirm" onClick={() => setChildResult('confirmed')}>
              Confirm child
            </ModalFooterButton>
          </ModalFooter>
        }
      >
        <div className="p-4 space-y-3">
          <button
            type="button"
            data-testid="fixture-child-action"
            onClick={() => setChildResult('child-action')}
            className="w-full rounded-md border border-white/20 bg-white/10 text-sm font-semibold"
            style={{ height: 120 }}
          >
            Child action (big target)
          </button>
          <p className="text-xs">Child content that overlaps the parent modal and its open Glide editor.</p>
          <p className="text-xs">Child result: <span data-testid="fixture-child-result">{childResult}</span></p>
        </div>
      </Modal>
    </div>
  );
}

createRoot(document.getElementById('editor-layer-fixture-root')!).render(
  <React.StrictMode>
    <ThemeScope mode="dark" accent="emerald" surface="accent">
      <EditorLayerFixture />
    </ThemeScope>
  </React.StrictMode>,
);
