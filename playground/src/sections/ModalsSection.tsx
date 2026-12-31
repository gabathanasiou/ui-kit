import React, { useState } from 'react';
import {
  Button, Modal, ModalFooter, ModalFooterButton, DropdownMenu, DropdownItem, SearchMenu, PickerField,
  RichTextEditor, FormatToolbar, LongPressMenuProvider, ContextMenu, ContextMenuItem,
  ContextMenuDivider, RICH_TEXT_STATE_IDLE, CardSection, useInputSize,
} from '../../../src/index';
import type { RichTextEditorHandle, RichTextState, SearchMenuItem } from '../../../src/index';
import { FLAT_ITEMS } from '../demoData';
import { filterRTTokens, resolveRTToken } from '../richTextDemo';
import { DemoCard } from '../shell/chrome';

/* Modals: the basic shell, the iPad keyboard test, stacking, menus + SearchMenu
   portaled over a modal, a rich-text editor inside one, and the CardSection
   field pattern. Each card owns one trigger. */

const MENU_ITEMS = ['Hold', 'Travel', 'Day Off', 'Rehearsal'];

function BasicModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="row" data-testid="basic-modal-demo">
      <Button data-testid="modal-open" onClick={() => setOpen(true)}>Open basic modal</Button>
      {open && (
        <Modal open onClose={() => setOpen(false)} title="Basic modal" width="max-w-md"
          footer={
            <ModalFooter>
              <ModalFooterButton variant="ghost" onClick={() => setOpen(false)}>Cancel</ModalFooterButton>
              <ModalFooterButton onClick={() => setOpen(false)}>OK</ModalFooterButton>
            </ModalFooter>
          }
        >
          <div className="p-6 space-y-5">
            <ModalFooterButton variant="danger-solid" onClick={() => setOpen(false)}>Danger confirm</ModalFooterButton>
          </div>
        </Modal>
      )}
    </div>
  );
}

function KeyboardModalDemo() {
  /* iPad virtual-keyboard repro: open this on the iPad and focus the input.
     The readout shows the layout viewport (never resized by the keyboard) vs
     the visual viewport (shrinks when the keyboard opens + pans via offsetTop).
     The kit Modal re-centers into the visual viewport on vv resize/scroll. */
  const [open, setOpen] = useState(false);
  const [vp, setVp] = useState(() => ({
    vh: typeof window !== 'undefined' ? window.visualViewport?.height ?? window.innerHeight : 0,
    top: typeof window !== 'undefined' ? window.visualViewport?.offsetTop ?? 0 : 0,
    ih: typeof window !== 'undefined' ? window.innerHeight : 0,
    focused: false,
  }));
  const [input, setInput] = useState('');
  React.useEffect(() => {
    const vv = window.visualViewport;
    const update = () => setVp({
      vh: vv?.height ?? window.innerHeight,
      top: vv?.offsetTop ?? 0,
      ih: window.innerHeight,
      focused: document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA',
    });
    if (!vv) return;
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => { vv.removeEventListener('resize', update); vv.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return (
    <div className="row" data-testid="keyboard-modal-demo">
      <Button data-testid="kb-modal-open" onClick={() => setOpen(true)}>Keyboard test (iPad)</Button>
      {open && (
        <Modal open onClose={() => setOpen(false)} onReset={() => setInput('')} title="Keyboard test" width="max-w-md"
          footer={
            <ModalFooter>
              <ModalFooterButton variant="ghost" onClick={() => setOpen(false)}>Cancel</ModalFooterButton>
              <ModalFooterButton onClick={() => setOpen(false)}>Save</ModalFooterButton>
            </ModalFooter>
          }
        >
          <div className="p-6 space-y-4">
            <div data-testid="kb-vp-readout" style={{ fontSize: 12, fontFamily: 'monospace', color: 'var(--ui-text-muted)', lineHeight: 1.6 }}>
              innerHeight (layout): {vp.ih}
              <br />
              visualViewport.height: {vp.vh}
              <br />
              visualViewport.offsetTop: {vp.top}
              <br />
              focused: {String(vp.focused)}
            </div>
            <input
              data-testid="kb-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onFocus={() => setVp(s => ({ ...s, focused: true }))}
              onBlur={() => setVp(s => ({ ...s, focused: false }))}
              placeholder="Tap me — watch the readout + modal position"
              className="w-full px-3 py-2 text-sm ui-input"
            />
            <textarea
              data-testid="kb-textarea"
              placeholder="And this textarea…"
              rows={4}
              className="w-full px-3 py-2 text-sm ui-input"
            />
          </div>
        </Modal>
      )}
    </div>
  );
}

function KeyboardPickerModalDemo() {
  /* PickerField opened from an input inside a modal — the keyboard/viewport
     case: the panel and the focused field must stay above the visible
     viewport while the visual viewport shrinks/pans. */
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState('');
  return (
    <div className="row" data-testid="kb-picker-modal-demo">
      <Button data-testid="kb-picker-modal-open" onClick={() => setOpen(true)}>Picker in modal</Button>
      {open && (
        <Modal open onClose={() => setOpen(false)} title="Picker in modal" width="max-w-md"
          footer={
            <ModalFooter>
              <ModalFooterButton variant="ghost" onClick={() => setOpen(false)}>Close</ModalFooterButton>
            </ModalFooter>
          }
        >
          <div className="p-6 space-y-4">
            <div data-testid="inmodal-picker">
              <PickerField
                appearance="chip"
                mode="single"
                values={pick ? [pick] : []}
                onChange={values => setPick(values[0] ?? '')}
                items={FLAT_ITEMS}
                browseAll
                placeholder="Pick a city…"
                panelWidth={300}
                maxMenuHeight={240}
              />
            </div>
            <span className="label" data-testid="inmodal-picker-status">pick: {pick || '—'}</span>
          </div>
        </Modal>
      )}
    </div>
  );
}

function FitModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="row" data-testid="fit-modal-demo">
      <Button data-testid="fit-modal-open" onClick={() => setOpen(true)}>Open fit modal</Button>
      {open && (
        <Modal open onClose={() => setOpen(false)} title="Fit visible modal" width="max-w-md" fit="visible-if-needed"
          footer={
            <ModalFooter>
              <ModalFooterButton variant="ghost" onClick={() => setOpen(false)}>Cancel</ModalFooterButton>
              <ModalFooterButton data-testid="fit-modal-save" onClick={() => setOpen(false)}>Save</ModalFooterButton>
            </ModalFooter>
          }
        >
          <div className="p-4 space-y-3" data-testid="fit-modal-content">
            {Array.from({ length: 24 }, (_, i) => (
              <p key={i} className="text-xs">Row {i + 1} — scrollable body content that must stay reachable inside the visible frame.</p>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

function StackedModalDemo() {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  return (
    <div className="row" data-testid="stacked-modal-demo">
      <Button data-testid="stacked-open" onClick={() => setOpen1(true)}>Open stacked modals</Button>
      {open1 && (
        <Modal open onClose={() => setOpen1(false)} title="Modal 1" width="max-w-md"
          footer={
            <ModalFooter>
              <ModalFooterButton onClick={() => setOpen2(true)}>Open Modal 2</ModalFooterButton>
              <ModalFooterButton variant="ghost" onClick={() => setOpen1(false)}>Close</ModalFooterButton>
            </ModalFooter>
          }
        >
          <div className="p-6 space-y-5"><p>Bottom modal.</p></div>
        </Modal>
      )}
      {open2 && (
        <Modal open onClose={() => setOpen2(false)} title="Modal 2" width="max-w-sm"
          footer={
            <ModalFooter>
              <ModalFooterButton variant="ghost" onClick={() => setOpen2(false)}>Close</ModalFooterButton>
            </ModalFooter>
          }
        >
          <div className="p-6 space-y-5"><p>Top modal.</p></div>
        </Modal>
      )}
    </div>
  );
}

function MenuInsideModal() {
  /* The app's portal surface: a DropdownMenu inside a Modal. Radix portals
     the menu content to the body — this exercises portal target, z-order,
     Escape (must close ONLY the menu), the morph anchor, and wheel scroll
     for a LONG list portaled over the modal. */
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [longMenuOpen, setLongMenuOpen] = useState(false);
  /* Roadmap 318: the app's real case — a SearchMenu (button→field morph) whose
     panel portals OUTSIDE the modal's dialog. Selecting a row must close the
     panel and update the field; the modal's focus trap must not eat the click. */
  const [searchPick, setSearchPick] = useState(FLAT_ITEMS[2].id);
  return (
    <div className="row" data-testid="menu-in-modal">
      <Button data-testid="menu-modal-open" onClick={() => setOpen(true)}>Menus over a modal</Button>
      {open && (
        <Modal open onClose={() => setOpen(false)} title="Modal + menu" width="max-w-md"
          footer={
            <ModalFooter>
              <ModalFooterButton variant="ghost" onClick={() => setOpen(false)}>Close</ModalFooterButton>
            </ModalFooter>
          }
        >
          <div className="p-6 space-y-5">
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen} theme="dark" width="w-44"
              trigger={
                <Button theme="dark" variant="primary" data-testid="inmodal-menu-trigger">In-modal menu</Button>
              }
            >
              {MENU_ITEMS.map(it => <DropdownItem key={it} onClick={() => setMenuOpen(false)}>{it}</DropdownItem>)}
            </DropdownMenu>
            <DropdownMenu open={longMenuOpen} onOpenChange={setLongMenuOpen} theme="dark"
              trigger={
                <Button theme="dark" variant="primary" data-testid="inmodal-long-trigger">Long menu in modal</Button>
              }
            >
              {Array.from({ length: 30 }, (_, i) => (
                <DropdownItem key={i} onClick={() => setLongMenuOpen(false)}>Item {i + 1}</DropdownItem>
              ))}
            </DropdownMenu>
            <SearchMenu
              items={FLAT_ITEMS}
              browseAll
              selectedId={searchPick}
              onSelect={(item: SearchMenuItem) => setSearchPick(item.id)}
              triggerLabel={FLAT_ITEMS.find(i => i.id === searchPick)?.label || 'Choose…'}
              theme="dark"
              placeholder="Search rows…"
              collapsedWidth={220}
              expandedWidth={240}
              panelWidth={300}
              maxMenuHeight={240}
            />
            <span className="label" data-testid="inmodal-search-pick">pick: {searchPick}</span>
          </div>
        </Modal>
      )}
    </div>
  );
}

function RichTextModalDemo() {
  const [open, setOpen] = useState(false);
  const editorRef = React.useRef<RichTextEditorHandle>(null);
  const [value, setValue] = useState('');
  const [active, setActive] = useState<RichTextState>(RICH_TEXT_STATE_IDLE);
  const [ctx, setCtx] = useState<{ x: number; y: number } | null>(null);
  const [pick, setPick] = useState('—');
  return (
    <div className="row" data-testid="rt-modal-demo">
      <Button data-testid="rt-modal-open" onClick={() => setOpen(true)}>Rich text + long-press modal</Button>
      {open && (
        <Modal open onClose={() => setOpen(false)} title="Rich text + long-press" width="max-w-lg"
          footer={
            <ModalFooter>
              <ModalFooterButton variant="ghost" onClick={() => setOpen(false)}>Cancel</ModalFooterButton>
              <ModalFooterButton onClick={() => setOpen(false)}>Save</ModalFooterButton>
            </ModalFooter>
          }
        >
          <div className="p-5 space-y-4">
            <FormatToolbar editorRef={editorRef} disabled={false} active={active} />
            <div className="rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-card-band)] p-4" data-testid="rt-modal-editor">
              <RichTextEditor
                ref={editorRef}
                value={value}
                onChange={setValue}
                onStateChange={setActive}
                placeholder="Write… @ = token"
                resolveToken={resolveRTToken}
                suggestionItems={filterRTTokens}
              />
            </div>
            <LongPressMenuProvider shouldStartLongPress={(target) => !!target.closest('[data-context-menu]')}>
              <Button
                variant="outline"
                data-context-menu
                data-testid="rt-lp-target"
                className="w-full justify-center"
                onContextMenu={(e) => { e.preventDefault(); setCtx({ x: e.clientX, y: e.clientY }); }}
              >
                Long-press for a menu
              </Button>
            </LongPressMenuProvider>
            <ContextMenu open={!!ctx} x={ctx?.x ?? 0} y={ctx?.y ?? 0} onClose={() => setCtx(null)}>
              <ContextMenuItem onClick={() => { setPick('Inline action'); setCtx(null); }}>Inline action</ContextMenuItem>
              <ContextMenuDivider />
              <ContextMenuItem variant="danger" onClick={() => { setPick('Delete'); setCtx(null); }}>Delete</ContextMenuItem>
            </ContextMenu>
            <span className="label">pick: {pick}</span>
          </div>
        </Modal>
      )}
    </div>
  );
}

function CardSectionDemo() {
  const inputSize = useInputSize();
  const [open, setOpen] = useState(false);
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const [c, setC] = useState(false);
  return (
    <div className="row" data-testid="card-section-demo">
      <Button data-testid="card-open" onClick={() => setOpen(true)}>Sections + fields</Button>
      {open && (
        <Modal open onClose={() => setOpen(false)} title="Sections + fields" width="max-w-lg"
          footer={
            <ModalFooter>
              <ModalFooterButton variant="ghost" onClick={() => setOpen(false)}>Cancel</ModalFooterButton>
              <ModalFooterButton onClick={() => setOpen(false)}>Save</ModalFooterButton>
            </ModalFooter>
          }
        >
          <div className="p-5 space-y-4">
            <CardSection title="Project details" count="2" collapsed={a} onToggle={() => setA(!a)}>
              <input style={inputSize} className="w-full ui-input" placeholder="Title…" />
              <input style={inputSize} className="w-full ui-input" placeholder="Studio…" />
            </CardSection>
            <CardSection title="Dates" count="3" collapsed={b} onToggle={() => setB(!b)}>
              <div className="flex items-center gap-2 px-1 py-1">
                <span className="text-[10px] text-[color:var(--ui-text-muted)] w-20 shrink-0">Shooting</span>
                <input style={inputSize} className="flex-1 ui-input" defaultValue="Jun 3" />
              </div>
              <div className="flex items-center gap-2 px-1 py-1">
                <span className="text-[10px] text-[color:var(--ui-text-muted)] w-20 shrink-0">Prep</span>
                <input style={inputSize} className="flex-1 ui-input" defaultValue="May 20" />
              </div>
            </CardSection>
            <CardSection title="Danger zone" count="1" tone="danger" collapsed={c} onToggle={() => setC(!c)}>
              <Button variant="danger-ghost" className="w-full justify-start">Delete project…</Button>
            </CardSection>
          </div>
        </Modal>
      )}
    </div>
  );
}

export function ModalsSection() {
  return (
    <>
      <DemoCard label="Basic modal">
        <BasicModalDemo />
      </DemoCard>
      <DemoCard label="Stacked">
        <StackedModalDemo />
      </DemoCard>
      <DemoCard label="Portals over a modal">
        <MenuInsideModal />
      </DemoCard>
      <DemoCard label="Keyboard test">
        <KeyboardModalDemo />
      </DemoCard>
      <DemoCard label="Picker in modal (keyboard)">
        <KeyboardPickerModalDemo />
      </DemoCard>
      <DemoCard label="Sections & fields">
        <CardSectionDemo />
      </DemoCard>
      <DemoCard label="Rich text in a modal">
        <RichTextModalDemo />
      </DemoCard>
      <DemoCard label="Visible-frame fit">
        <FitModalDemo />
      </DemoCard>
    </>
  );
}
