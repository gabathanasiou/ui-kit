import React, { useRef, useState } from 'react';
import {
  Button, Checkbox, Checklist, RadioList, NumberInput, Seg, FloatingToggle, Modal, ModalFooter,
  ModalFooterButton, DropdownMenu, DropdownItem, DropdownSubmenu, ContextMenu, ContextMenuItem,
  SearchMenu, PickerField, Tooltip, MorphActionField, MorphSearchField, SelectionCheck,
  SelectionFooter, RichTextEditor, FormatToolbar, RICH_TEXT_STATE_IDLE, useDialog,
} from '../../../src/index';
import type { RichTextEditorHandle, RichTextState } from '../../../src/index';
import { ChevronRight, Pencil, Plus } from 'lucide-react';
import { DemoCard } from '../shell/chrome';

/* Touch audit matrix (roadmap 331) — one live case per kit primitive, each
   tagged `data-touch="<primitive>"` with a `data-touch-state` readout the
   Playwright `touch` spec asserts. The matrix is the checklist: every entry
   names its expected tap model, so a primitive that later starts needing two
   taps (or eats the first one) fails a named case instead of drifting.

   INTENTIONAL ONE-TAP exceptions (plain controls act on the FIRST tap — no
   hover affordance to discover): Button, Seg, Checkbox/Checklist/RadioList,
   NumberInput steppers, tab faces, SelectionCheck, FloatingToggle, the
   MorphActionField's collapsed trigger, and every menu ROW (a menu is already
   open; tapping a row selects). HOVER-DISCOVERED chrome (row action buttons,
   collapsed labels, tooltips) reveals on tap 1 and acts on tap 2. */

type CaseProps = {
  /** Stable id the touch spec drives. */
  id: string;
  label: string;
  state?: string;
  children: React.ReactNode;
};

function TouchCase({ id, label, state, children }: CaseProps) {
  return (
    <div data-touch={id} className="col-span-full rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] p-3 md:col-span-1">
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]">{label}</span>
        <code className="text-[10px] text-[color:var(--ui-text-muted)]">{id}</code>
      </div>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
      <div data-touch-state className="mt-2 min-h-4 text-[10px] text-[color:var(--ui-text)]">{state ?? ''}</div>
    </div>
  );
}

function MenuCases() {
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState('—');
  const [searchOpen, setSearchOpen] = useState(false);
  const [morphOpen, setMorphOpen] = useState(false);
  /* `replace` is the app's ONLY coarse presentation (roadmap 335); the
     accordion is a playground-only WIP switch. */
  const [presentation, setPresentation] = useState<'accordion' | 'replace'>('replace');
  return (
    <>
      <TouchCase id="dropdown" label="Dropdown menu" state={`pick: ${pick} · menu: ${presentation}`}>
        <Seg
          options={[{ v: 'accordion', l: 'Accordion (WIP)' }, { v: 'replace', l: 'In place' }]}
          value={presentation}
          onChange={(v) => setPresentation(v as 'accordion' | 'replace')}
          variant="track"
          dense
          ariaLabel="Nested menu presentation"
        />
        <DropdownMenu
          open={open}
          onOpenChange={setOpen}
          width="w-56"
          trigger={<Button variant="outline" data-touch-trigger>Menu</Button>}
        >
          <DropdownItem onClick={() => { setPick('First'); setOpen(false); }}>First item</DropdownItem>
          <DropdownItem onClick={() => { setPick('Second'); setOpen(false); }}>Second item</DropdownItem>
          <DropdownSubmenu id="touch-sub" label="More…" touchPresentation={presentation}>
            <DropdownItem onClick={() => { setPick('Nested A'); setOpen(false); }}>Nested A</DropdownItem>
            <DropdownItem onClick={() => { setPick('Nested B'); setOpen(false); }}>Nested B</DropdownItem>
            <DropdownSubmenu id="touch-sub-deep" label="Deeper…" touchPresentation={presentation}>
              <DropdownItem onClick={() => { setPick('Deep A'); setOpen(false); }}>Deep A</DropdownItem>
              <DropdownItem onClick={() => { setPick('Deep B'); setOpen(false); }}>Deep B</DropdownItem>
            </DropdownSubmenu>
          </DropdownSubmenu>
        </DropdownMenu>
      </TouchCase>

      <TouchCase id="morph-anchor" label="Morph trigger — right-aligned" state={`open: ${morphOpen ? 'yes' : 'no'}`}>
        <div style={{ display: 'flex', width: '100%', justifyContent: 'flex-end' }}>
          <DropdownMenu
            open={morphOpen}
            onOpenChange={setMorphOpen}
            width="w-28"
            trigger={<Button variant="outline" icon={<Pencil className="w-3.5 h-3.5" />} collapse revealOnHover aria-label="Edit actions">Actions</Button>}
          >
            <DropdownItem onClick={() => setMorphOpen(false)}>Rename</DropdownItem>
            <DropdownItem onClick={() => setMorphOpen(false)}>Duplicate</DropdownItem>
          </DropdownMenu>
        </div>
      </TouchCase>

      <TouchCase id="context-menu" label="Context menu" state={`root: ${searchOpen ? 'open' : 'closed'}`}>
        <Button
          variant="outline"
          data-touch-trigger
          onClick={() => setSearchOpen(true)}
        >
          Open context menu
        </Button>
        <ContextMenu open={searchOpen} x={160} y={140} onClose={() => setSearchOpen(false)}>
          <ContextMenuItem onClick={() => { setPick('Ctx'); setSearchOpen(false); }}>Context item</ContextMenuItem>
          <DropdownSubmenu id="ctx-sub" label="Nested…" width="min-w-[180px]!" touchPresentation={presentation}>
            <ContextMenuItem onClick={() => { setPick('Ctx nested'); setSearchOpen(false); }}>Ctx nested</ContextMenuItem>
          </DropdownSubmenu>
        </ContextMenu>
      </TouchCase>

      <TouchCase id="search-menu" label="SearchMenu" state={`query: ${''}`}>
        <SearchMenu
          mode="expandable"
          triggerLabel="Search items"
          placeholder="Search…"
          items={[
            { id: 'a', label: 'Alpha', group: 'g1' },
            { id: 'b', label: 'Bravo', group: 'g1' },
            { id: 'c', label: 'Charlie', group: 'g2' },
          ]}
          groups={[{ key: 'g1', label: 'Group one' }, { key: 'g2', label: 'Group two' }]}
          openOnFocus
          panelWidth={240}
          onSelect={(item) => setPick(item.label)}
        />
        <span className="text-[10px] text-[color:var(--ui-text-muted)]">picked: {pick}</span>
      </TouchCase>

      <TouchCase id="picker-field" label="PickerField" state={`pick: ${pick}`}>
        <PickerField
          mode="single"
          appearance="button"
          values={[]}
          items={[{ id: '1', label: 'One' }, { id: '2', label: 'Two' }, { id: '3', label: 'Three' }]}
          onChange={(v) => setPick(v[0] ?? '—')}
          placeholder="Pick one"
        />
      </TouchCase>
    </>
  );
}

function FormCases() {
  const [seg, setSeg] = useState('a');
  const [check, setCheck] = useState(false);
  const [list, setList] = useState<(string | number)[]>(['a']);
  const [radio, setRadio] = useState('one');
  const [n, setN] = useState(12);
  const [sel, setSel] = useState(true);
  const [float, setFloat] = useState(false);
  return (
    <>
      <TouchCase id="seg" label="Seg" state={`value: ${seg}`}>
        <Seg
          options={[{ v: 'a', l: 'Strips' }, { v: 'b', l: 'Events' }]}
          value={seg}
          onChange={setSeg}
          variant="track"
        />
      </TouchCase>

      <TouchCase id="checkbox" label="Checkbox / Checklist / RadioList" state={`check: ${check} · list: ${list.join(',')} · radio: ${radio}`}>
        <Checkbox checked={check} onChange={setCheck} label="Checkbox" />
        <Checklist
          items={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]}
          selected={list}
          onToggle={(id) => setList((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])}
        />
        <RadioList aria-label="Touch audit radio" items={[{ id: 'one', label: 'One' }, { id: 'two', label: 'Two' }]} value={radio} onChange={setRadio} />
      </TouchCase>

      <TouchCase id="number-input" label="NumberInput" state={`value: ${n}`}>
        <div className="pg-surface-dark rounded-lg p-2">
          <NumberInput value={n} min={0} max={24} fallback={8} onCommit={setN} ariaLabel="Touch audit number" theme="dark" />
        </div>
      </TouchCase>

      <TouchCase id="selection" label="SelectionCheck / SelectionFooter" state={`checked: ${sel}`}>
        <Button variant="outline" data-touch-selection-row onClick={() => setSel((s) => !s)}>
          <SelectionCheck checked={sel} />
          Row
        </Button>
        <SelectionFooter count={sel ? 1 : 0} onClear={() => setSel(false)} hero={{ label: 'Apply', onClick: () => setSel(true) }} />
      </TouchCase>

      <TouchCase id="floating-toggle" label="FloatingToggle" state={`active: ${String(float)}`}>
        <FloatingToggle active={float} onClick={() => setFloat((s) => !s)} style={{ position: 'static' }} aria-label="Toggle demo">
          <Pencil className="h-4 w-4" />
        </FloatingToggle>
      </TouchCase>

      <TouchCase id="press-hover" label="Press-to-reveal row" state={`row clicks: ${String(float)}`}>
        <div className="group relative inline-flex w-full">
          <Button
            variant="outline"
            data-touch-press-row
            onClick={() => setFloat((v) => !v)}
            className="w-full justify-between pr-14"
          >
            <span>Touch and hold this row</span>
          </Button>
          <Button
            variant="subtle"
            size="minimal"
            className="hover-reveal absolute right-1.5 top-1/2 -translate-y-1/2"
            onClick={(e) => { e.stopPropagation(); setFloat(true); }}
          >
            Edit
          </Button>
        </div>
      </TouchCase>
    </>
  );
}

function OverlayCases() {
  const [modalOpen, setModalOpen] = useState(false);
  const [morph, setMorph] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [morphSearch, setMorphSearch] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [tab, setTab] = useState<'first' | 'second'>('first');
  const dialog = useDialog();
  return (
    <>
      <TouchCase id="modal" label="Modal + footer" state={`open: ${modalOpen}`}>
        <Button variant="outline" data-touch-trigger onClick={() => setModalOpen(true)}>Open modal</Button>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Touch audit modal">
          <div className="p-4 text-xs text-[color:var(--ui-text)]">A modal is a plain surface — every button acts on tap 1.</div>
          <ModalFooter>
            <ModalFooterButton variant="ghost" onClick={() => setModalOpen(false)}>Cancel</ModalFooterButton>
            <ModalFooterButton onClick={() => setModalOpen(false)}>Save</ModalFooterButton>
          </ModalFooter>
        </Modal>
      </TouchCase>

      <TouchCase id="dialog" label="Dialog (useDialog)" state={`confirmed: ${confirmed}`}>
        <Button
          variant="outline"
          onClick={async () => {
            const ok = await dialog.confirm({ title: 'Touch audit', message: 'Tap Confirm.', confirmLabel: 'Confirm' });
            setConfirmed(ok);
          }}
        >
          Confirm…
        </Button>
      </TouchCase>

      <TouchCase id="tooltip" label="Tooltip" state={`confirmed: ${confirmed}`}>
        <Tooltip content="Revealed by tap 1">
          <Button variant="outline" data-touch-trigger className="border-dashed">Reveal tooltip</Button>
        </Tooltip>
        <Tooltip content="Second tip">
          <Button variant="outline" className="border-dashed">Second trigger</Button>
        </Tooltip>
      </TouchCase>

      <TouchCase id="morph-action" label="MorphActionField" state={`submitted: ${submitted}`}>
        <MorphActionField
          triggerLabel="Add item"
          value={morph}
          onChange={setMorph}
          onSubmit={(v) => setSubmitted(v)}
          onCancel={() => setMorph('')}
        />
      </TouchCase>

      <TouchCase id="morph-search" label="MorphSearchField" state={`value: ${morphSearch}`}>
        <MorphSearchField
          triggerLabel="Filter"
          value={morphSearch}
          onChange={setMorphSearch}
          placeholder="Filter…"
        />
      </TouchCase>

      <TouchCase id="tabs" label="TabFace tabs" state={`active: ${tab}`}>
        <div className="flex items-center gap-1">
          <Button variant="tab" active={tab === 'first'} icon={<Plus className="h-3.5 w-3.5" />} collapse iconWithLabel={false} onClick={() => setTab('first')}>First</Button>
          <Button variant="tab" active={tab === 'second'} icon={<ChevronRight className="h-3.5 w-3.5" />} collapse iconWithLabel={false} onClick={() => setTab('second')}>Second</Button>
        </div>
      </TouchCase>
    </>
  );
}

function RichTextCase() {
  const editorRef = useRef<RichTextEditorHandle>(null);
  const [value, setValue] = useState('Select all and tap B.');
  const [active, setActive] = useState<RichTextState>(RICH_TEXT_STATE_IDLE);
  return (
    <TouchCase id="rich-text" label="RichTextEditor / FormatToolbar" state={`bold: ${active.bold ? 'on' : 'off'}`}>
      <FormatToolbar editorRef={editorRef} disabled={false} active={active} />
      <RichTextEditor ref={editorRef} value={value} onChange={setValue} onStateChange={setActive} className="min-h-16 text-xs" />
    </TouchCase>
  );
}

export function TouchAuditSection() {
  return (
    <>
      <DemoCard
        label="Touch matrix"
      >
        <MenuCases />
        <FormCases />
        <OverlayCases />
        <RichTextCase />
      </DemoCard>
    </>
  );
}


/** Full-page route (#touch): the matrix leaves the showroom's section list so
    its extra selection footer / menu triggers never collide with the other
    sections' unscoped spec locators. */
export function TouchAuditPage({ onExit }: { onExit: () => void }) {
  return (
    <div className="pg-main" style={{ margin: '0 auto', padding: '18px 16px 60px', maxWidth: 900 }}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[color:var(--ui-text-muted)]">Foundations · touch</div>
          <h1 className="text-xl font-semibold text-[color:var(--ui-text-strong)]">Touch audit matrix</h1>
        </div>
        <Button variant="outline" onClick={onExit}>Back to the zoo</Button>
      </div>
      <TouchAuditSection />
    </div>
  );
}
