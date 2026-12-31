import React, { useState } from 'react';
import {
  LongPressMenuProvider, Tooltip, ContextMenu, ContextMenuItem, ContextMenuDivider, ContextMenuSub, Button, FloatingChrome,
} from '../../../src/index';
import { DemoCard } from '../shell/chrome';

/* Shell utilities: tooltips, context menus (keyboard + nested subs + the
   right-edge clamp repro) and the touch long-press menu. */

function LongPressDemo() {
  const [ctx, setCtx] = useState<{ x: number; y: number } | null>(null);
  const [pick, setPick] = useState('—');
  return (
    <div className="row" data-testid="lp-demo">
      <LongPressMenuProvider shouldStartLongPress={(target) => !!target.closest('[data-context-menu]')}>
        <Button
          variant="outline"
          data-context-menu
          data-testid="lp-target"
          className="border-dashed"
          onContextMenu={(e) => { e.preventDefault(); setCtx({ x: e.clientX, y: e.clientY }); }}
        >
          Hold or right-click
        </Button>
      </LongPressMenuProvider>
      <ContextMenu open={!!ctx} x={ctx?.x ?? 0} y={ctx?.y ?? 0} onClose={() => setCtx(null)}>
        <ContextMenuItem selected={pick === 'Rename'} onClick={() => { setPick('Rename'); setCtx(null); }}>Rename</ContextMenuItem>
        <ContextMenuItem selected={pick === 'Duplicate'} onClick={() => { setPick('Duplicate'); setCtx(null); }}>Duplicate</ContextMenuItem>
        <ContextMenuDivider />
        <ContextMenuItem variant="danger" onClick={() => { setPick('Delete'); setCtx(null); }}>Delete</ContextMenuItem>
      </ContextMenu>
      <span className="label">pick: {pick}</span>
    </div>
  );
}

function ContextMenuDemo() {
  const [ctx, setCtx] = useState<{ x: number; y: number } | null>(null);
  const [pick, setPick] = useState<string | null>('Nested A');
  return (
    <div className="row" data-testid="ctx-demo">
      <ContextMenu
        open={!!ctx}
        x={ctx?.x ?? 0}
        y={ctx?.y ?? 0}
        onClose={() => setCtx(null)}
        label="Bench actions"
      >
        <ContextMenuItem selected={pick === 'Plain item'} onClick={() => { setPick('Plain item'); setCtx(null); }}>
          Plain item {pick === 'Plain item' ? '— current' : ''}
        </ContextMenuItem>
        <ContextMenuSub id="more" label="More…">
          <ContextMenuItem selected={pick === 'Nested A'} onClick={() => { setPick('Nested A'); setCtx(null); }}>
            Nested A {pick === 'Nested A' ? '— current' : ''}
          </ContextMenuItem>
          <ContextMenuItem onClick={() => { setPick('Nested B'); setCtx(null); }}>Nested B</ContextMenuItem>
          <ContextMenuSub id="deeper" label="Deeper…">
            <ContextMenuItem onClick={() => { setPick('Level 3 A'); setCtx(null); }}>Level 3 A</ContextMenuItem>
            <ContextMenuItem onClick={() => { setPick('Level 3 B'); setCtx(null); }}>Level 3 B</ContextMenuItem>
          </ContextMenuSub>
        </ContextMenuSub>
        <ContextMenuDivider />
        <ContextMenuItem variant="danger" onClick={() => { setPick('Delete'); setCtx(null); }}>Delete</ContextMenuItem>
      </ContextMenu>
      <Button
        variant="outline"
        data-testid="ctx-target"
        onClick={e => { const r = e.currentTarget.getBoundingClientRect(); setCtx({ x: r.left + r.width / 2, y: r.bottom + 4 }); }}
      >
        Open context menu
      </Button>
      <Button
        variant="outline"
        data-testid="ctx-right-edge"
        onClick={e => { const r = e.currentTarget.getBoundingClientRect(); setCtx({ x: window.innerWidth - 20, y: r.bottom + 4 }); }}
      >
        Open at right edge
      </Button>
      <span className="label" style={{ marginLeft: 8 }}>pick: {pick}</span>
    </div>
  );
}

/** Long menu: 30 rows overflow the 85vh cap. The highlight is detached from
 *  focus (the key lock routes arrows from anywhere), so the panel itself must
 *  scroll it into view — the shared reveal contract. */
function LongContextMenuDemo() {
  const [ctx, setCtx] = useState<{ x: number; y: number } | null>(null);
  return (
    <div className="row" data-testid="ctx-long-demo">
      <Button
        variant="outline"
        data-testid="ctx-long-target"
        onClick={e => { const r = e.currentTarget.getBoundingClientRect(); setCtx({ x: r.left, y: r.bottom + 4 }); }}
      >
        Long context menu (30 items)
      </Button>
      <ContextMenu open={!!ctx} x={ctx?.x ?? 0} y={ctx?.y ?? 0} onClose={() => setCtx(null)}>
        {Array.from({ length: 30 }, (_, i) => (
          <ContextMenuItem key={i} onClick={() => setCtx(null)}>Item {i + 1}</ContextMenuItem>
        ))}
      </ContextMenu>
    </div>
  );
}

/** Floating editor chrome anchored over a rich-text-like block: the toolbar
 *  portals to the window body (legacy) or the floating layer (next) and sits
 *  above the block. */
function FloatingChromeDemo() {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  return (
    <div className="row" data-testid="chrome-demo">
      <div
        data-testid="chrome-block"
        style={{
          position: 'relative',
          width: 320,
          minHeight: 96,
          padding: 12,
          borderRadius: 8,
          border: '1px solid var(--ui-border)',
          background: 'var(--ui-card-band)',
        }}
      >
        <div style={{ fontWeight: bold ? 700 : 400, fontStyle: italic ? 'italic' : 'normal' }} className="text-xs">
          Block editor content
        </div>
        <FloatingChrome className="z-[10000] chrome-toolbar-demo">
          <div role="toolbar" aria-label="Block formatting" data-testid="chrome-toolbar" className="flex items-center gap-1">
            <Button data-testid="chrome-bold" variant="subtle" aria-pressed={bold} onClick={() => setBold(v => !v)}>Bold</Button>
            <Button data-testid="chrome-italic" variant="subtle" aria-pressed={italic} onClick={() => setItalic(v => !v)}>Italic</Button>
          </div>
        </FloatingChrome>
      </div>
      <span className="label" data-testid="chrome-state">{`${bold ? 'bold' : 'plain'}/${italic ? 'italic' : 'plain'}`}</span>
    </div>
  );
}

/** Longer press window so the progress ring can be inspected before the
 *  long-press completes; the default 500ms provider is covered by LongPressDemo. */
function LongPressRingDemo() {
  return (
    <LongPressMenuProvider longPressMs={1200} shouldStartLongPress={(target) => !!target.closest('[data-context-menu]')}>
      <Button variant="outline" data-context-menu data-testid="lp-ring-target" className="border-dashed">
        Hold for the ring
      </Button>
    </LongPressMenuProvider>
  );
}

export function MiscSection() {
  return (
    <>
      <DemoCard label="Context menu">
        <ContextMenuDemo />
        <LongContextMenuDemo />
      </DemoCard>
      <DemoCard label="Long-press menu">
        <LongPressDemo />
        <LongPressRingDemo />
      </DemoCard>
      <DemoCard label="Tooltip">
        <div className="row" data-testid="tooltip-pair">
          <Tooltip content="A tooltip">
            <Button variant="outline">Hover me</Button>
          </Tooltip>
          <Tooltip content="Another tooltip">
            <Button variant="outline">Hover me too</Button>
          </Tooltip>
        </div>
      </DemoCard>
      <DemoCard label="Rich-text block chrome">
        <FloatingChromeDemo />
      </DemoCard>
    </>
  );
}
