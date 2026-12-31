import React, { useCallback, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import '../../vendor/glide-data-grid/dist/index.css';
import DataEditor, {
  GridCellKind,
  type DataEditorRef,
  type GridCell,
  type GridColumn,
  type Item,
} from '@glideapps/glide-data-grid';

/* Raw, provider-free DataEditor fixture (no GlideSheet/ThemeScope/overlayBridge).
   `?portal=body&modal=1` renders the grid inside a dialog with the portal on
   document.body; the default portal is a fixed `#portal`. */
const COLUMNS: GridColumn[] = [
  { id: 'note', title: 'Note', width: 240 },
];
const ROWS = ['Alpha', 'Bravo', 'Charlie'];

declare global {
  interface Window {
    __rawEditorFixture?: {
      openEditor: (row?: number, col?: number) => void;
      close: () => void;
    };
  }
}

function RawEditorFixture() {
  const params = new URLSearchParams(location.search);
  const useBodyPortal = params.get('portal') === 'body';
  const inModal = params.get('modal') === '1';
  const apiRef = useRef<DataEditorRef | null>(null);
  const portalRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    portalRef.current = useBodyPortal ? document.body : document.getElementById('portal');
    window.__rawEditorFixture = {
      openEditor: (row = 0, col = 0) => apiRef.current?.openCellEditor(col, row),
      close: () => {
        const field = document.querySelector<HTMLElement>('[data-glide-overlay] textarea, [data-glide-overlay] input');
        field?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      },
    };
    return () => { delete window.__rawEditorFixture; };
  }, [useBodyPortal]);

  const getCellContent = useCallback((cell: Item): GridCell => {
    const [, row] = cell;
    const value = ROWS[row] ?? '';
    return {
      kind: GridCellKind.Text,
      data: value,
      displayData: value,
      allowOverlay: true,
    };
  }, []);

  const editor = (
    <div data-testid="raw-editor-grid" style={{ width: 420, height: 150 }}>
      <DataEditor
        ref={apiRef}
        width={420}
        height={150}
        columns={COLUMNS}
        rows={ROWS.length}
        getCellContent={getCellContent}
        portalElementRef={portalRef}
        rowHeight={34}
        headerHeight={32}
        cellActivationBehavior="double-click"
      />
    </div>
  );

  if (inModal) {
    return (
      <div data-testid="raw-editor-fixture" style={{ height: 2200 }}>
        <div
          role="dialog"
          aria-modal="true"
          style={{ position: 'fixed', left: 40, top: 340, width: 520, height: 300, background: '#fff', zIndex: 10 }}
        >
          {editor}
        </div>
      </div>
    );
  }

  return (
    <div data-testid="raw-editor-fixture" style={{ height: 2200, position: 'relative' }}>
      <div id="portal" style={{ position: 'fixed', left: 0, top: 0, width: 0, height: 0, overflow: 'visible', zIndex: 9999 }} />
      <div style={{ position: 'absolute', left: 20, top: 720 }}>{editor}</div>
    </div>
  );
}

createRoot(document.getElementById('raw-editor-fixture-root')!).render(
  <React.StrictMode>
    <RawEditorFixture />
  </React.StrictMode>,
);
