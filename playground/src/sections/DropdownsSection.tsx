import React, { useState } from 'react';
import {
  Button, DropdownMenu, DropdownItem, DropdownSubmenu, ItemManagerDropdown, Seg,
} from '../../../src/index';
import type { DropdownTheme } from '../../../src/index';
import { Check, Copy, Pencil, Trash2 } from 'lucide-react';
import { MENU_ITEMS, MULTI_ROLES } from '../demoData';
import { DemoCard } from '../shell/chrome';

/* Dropdown menus: the app's controlled pattern, the theme palettes, the plain
   data variants (long / capped / grouped / submenu / item manager) and the row
   options (icon, selected tick, right action, danger). The two viewport-edge
   repros live in their own debug card at the end. */

const MENU_PICKS = ['Hold', 'Travel', 'Prep'];

function CtrlMenu({ theme = 'dark', label = 'Ctrl menu', testId = 'ctrl-menu-trigger' }: { theme?: DropdownTheme; label?: string; testId?: string }) {
  /* The app's controlled pattern (DayEventsModal "Add event type"): parent
     owns `open`, trigger is a Button. THE repro surface for the
     trigger-click-dismiss flicker/stuck bug. */
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<string | null>(null);
  return (
    <div className="row" data-testid="ctrl-menu">
      <DropdownMenu open={open} onOpenChange={setOpen} theme={theme} width="w-44"
        trigger={
          <Button theme={theme} variant="primary" data-testid={testId}>
            {label} {pick ? `— ${pick}` : ''}
          </Button>
        }
      >
        {MENU_ITEMS.map(it => (
          <DropdownItem key={it} selected={pick === it} onClick={() => { setPick(it); setOpen(false); }}>
            <span>{it}</span>
          </DropdownItem>
        ))}
      </DropdownMenu>
    </div>
  );
}

function ThemeMenu({ theme, label }: { theme: 'blue' | 'emerald'; label: string }) {
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<string | null>(null);
  return (
    <DropdownMenu
      open={open}
      onOpenChange={setOpen}
      theme={theme}
      width="w-44"
      trigger={<Button variant="primary" cloud={theme === 'emerald' ? 'emerald' : true} data-testid={`theme-menu-${theme}-trigger`}>{label}</Button>}
    >
      {MENU_PICKS.map(v => (
        <DropdownItem key={v} selected={pick === v} onClick={() => { setPick(v); setOpen(false); }}>{v}</DropdownItem>
      ))}
    </DropdownMenu>
  );
}

function InitialHighlightMenu() {
  /* initialHighlightIndex: opens with the row pre-lit (the panel's
     single-mode "highlight the current" — CategoryDropdown's pattern). */
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<string | null>('Travel');
  return (
    <div className="row" data-testid="initial-highlight">
      <DropdownMenu open={open} onOpenChange={setOpen} width="w-44" initialHighlightIndex={1}
        trigger={<Button data-testid="initial-trigger">Initial highlight {pick ? `— ${pick}` : ''}</Button>}
      >
        {MENU_ITEMS.map(it => (
          <DropdownItem key={it} selected={pick === it} onClick={() => { setPick(it); setOpen(false); }}>{it}</DropdownItem>
        ))}
      </DropdownMenu>
    </div>
  );
}

function LongMenuDemo() {
  /* A 30-item menu — overflows the viewport, exercises the manual wheel
     scroll + the max-height clamp. The capped variant proves maxMenuHeight
     feeds the engine (the cap holds AND the menu still flips). */
  const [open, setOpen] = useState(false);
  const [cappedOpen, setCappedOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className="row" data-testid="long-menu">
      <DropdownMenu open={open} onOpenChange={setOpen}
        trigger={<Button data-testid="long-trigger">Long menu (30 items)</Button>}
      >
        {Array.from({ length: 30 }, (_, i) => (
          <DropdownItem key={i} onClick={() => { setPicked(`Item ${i + 1}`); setOpen(false); }}>Item {i + 1}</DropdownItem>
        ))}
      </DropdownMenu>
      <DropdownMenu open={cappedOpen} onOpenChange={setCappedOpen} maxMenuHeight={160}
        trigger={<Button data-testid="capped-trigger">Capped (160px)</Button>}
      >
        {Array.from({ length: 30 }, (_, i) => (
          <DropdownItem key={i} onClick={() => setCappedOpen(false)}>Item {i + 1}</DropdownItem>
        ))}
      </DropdownMenu>
      <span className="label" data-testid="long-picked">{picked || '—'}</span>
    </div>
  );
}

function RightEdgeMenu() {
  /* The Schedule version-manager pattern: a fixed-width (w-80) menu whose
     trigger sits at the viewport's right edge. The viewport clamp must use
     the CONTENT's width (320px), not the trigger's — a clamp against the
     trigger width leaves the menu cropped at the right edge. */
  const [open, setOpen] = useState(false);
  return (
    <DropdownMenu open={open} onOpenChange={setOpen} width="w-80"
      trigger={
        <button data-testid="right-edge-trigger"
          style={{ position: 'fixed', right: 8, top: 210, zIndex: 50, padding: '8px 14px', borderRadius: 8, border: '1px solid #71717a', background: '#18181b', color: '#fafafa', cursor: 'pointer' }}>
          Edge w-80 menu
        </button>
      }
    >
      {['Edge A', 'Edge B', 'Edge C'].map(it => (
        <DropdownItem key={it} onClick={() => setOpen(false)}>{it}</DropdownItem>
      ))}
    </DropdownMenu>
  );
}

/* Icon-only trigger that expands to a labelled button on hover and opens the
   menu on click (`Button collapse revealOnHover` — the same face as the
   toolbars). Radix writes `data-state=open`, which the reveal treats as an
   interaction state, so the open menu keeps the button expanded. */
function IconDropdownDemo() {
  const [pick, setPick] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  return (
    <div className="row" data-testid="icon-dropdown">
      <DropdownMenu
        open={open}
        onOpenChange={setOpen}
        width="w-40"
        trigger={<Button variant="outline" icon={<Pencil className="w-3.5 h-3.5" />} collapse revealOnHover aria-label="Edit actions">Actions</Button>}
      >
        <DropdownItem onClick={() => setPick('Rename')}>Rename</DropdownItem>
        <DropdownItem onClick={() => setPick('Duplicate')}>Duplicate</DropdownItem>
        <DropdownItem variant="danger" onClick={() => setPick('Delete')}>Delete</DropdownItem>
      </DropdownMenu>
      <span className="label" data-testid="icon-dropdown-status">{pick || '—'}</span>
    </div>
  );
}

function SubmenuDemo() {
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<string | null>(null);
  return (
    <div className="row" data-testid="submenu-demo">
      <DropdownMenu open={open} onOpenChange={setOpen} width="w-40"
        trigger={<Button data-testid="submenu-trigger">Submenu {pick ? `— ${pick}` : ''}</Button>}
      >
        <DropdownItem onClick={() => { setPick('Plain item'); setOpen(false); }}>Plain item</DropdownItem>
        <DropdownSubmenu id="more" label="More…">
          <DropdownItem onClick={() => { setPick('Nested A'); setOpen(false); }}>Nested A</DropdownItem>
          <DropdownItem onClick={() => { setPick('Nested B'); setOpen(false); }}>Nested B</DropdownItem>
          <DropdownSubmenu id="deeper" label="Deeper…">
            <DropdownItem onClick={() => { setPick('Level 3 A'); setOpen(false); }}>Level 3 A</DropdownItem>
            <DropdownItem onClick={() => { setPick('Level 3 B'); setOpen(false); }}>Level 3 B</DropdownItem>
          </DropdownSubmenu>
        </DropdownSubmenu>
        <DropdownSubmenu id="danger" label="Danger zone…">
          <DropdownItem variant="danger" onClick={() => { setPick('Delete everything'); setOpen(false); }}>Delete everything</DropdownItem>
          <DropdownItem variant="danger" onClick={() => { setPick('Wipe'); setOpen(false); }}>Wipe</DropdownItem>
        </DropdownSubmenu>
        <DropdownItem onClick={() => { setPick('Last item'); setOpen(false); }}>Last item</DropdownItem>
      </DropdownMenu>
    </div>
  );
}

function ItemManagerDemo() {
  const [open, setOpen] = useState(false);
  /* Enough rows to overflow the menu's height cap: the keyboard highlight has
     to be revealed inside the list (real focus + preventScroll = nothing
     scrolls it for free). */
  const [items, setItems] = useState([
    { id: '1', name: 'Alpha' },
    { id: '2', name: 'Beta' },
    { id: '3', name: 'Gamma' },
    ...Array.from({ length: 27 }, (_, i) => ({ id: String(i + 4), name: `Item ${i + 4}` })),
  ]);
  const [active, setActive] = useState('1');
  return (
    <div className="row" data-testid="item-manager">
      <ItemManagerDropdown
        open={open}
        onClose={setOpen}
        items={items}
        activeId={active}
        onSelect={setActive}
        onRename={(id, name) => setItems(prev => prev.map(i => i.id === id ? { ...i, name } : i))}
        onDuplicate={id => { const it = items.find(i => i.id === id)!; const nid = String(items.length + 1); setItems(prev => [...prev, { id: nid, name: it.name + ' Copy' }]); return nid; }}
        onDelete={id => setItems(prev => prev.filter(i => i.id !== id))}
        onCreate={() => { const nid = String(items.length + 1); setItems(prev => [...prev, { id: nid, name: 'New' }]); return nid; }}
        label="item"
        header="Items"
        trigger={<Button data-testid="itemmanager-trigger">Item manager</Button>}
      />
    </div>
  );
}

function MenuRowsDemo() {
  /* Every row option in one panel: leading icon, selected tint + tick, a
     trailing right-action button (keepOpen), disabled and danger rows. */
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState('Selected row');
  const [renames, setRenames] = useState(0);
  return (
    <div className="row" data-testid="menu-rows-demo">
      <DropdownMenu open={open} onOpenChange={setOpen} width="w-64"
        trigger={<Button data-testid="menu-rows-trigger">Row options</Button>}
      >
        <DropdownItem icon={<Copy className="w-3.5 h-3.5" />} onClick={() => { setPick('Icon row'); setOpen(false); }}>
          Icon + label
        </DropdownItem>
        <DropdownItem
          selected={pick === 'Selected row'}
          trailing={pick === 'Selected row' ? <Check className="w-3.5 h-3.5" /> : undefined}
          onClick={() => { setPick('Selected row'); setOpen(false); }}
        >
          Selected + tick
        </DropdownItem>
        <DropdownItem
          keepOpen
          rightAction={{ icon: <Pencil className="w-3.5 h-3.5" />, onClick: () => setRenames(n => n + 1), title: 'Rename' }}
          onClick={() => { setPick('Right-action row'); setOpen(false); }}
        >
          Right action
        </DropdownItem>
        <DropdownItem disabled onClick={() => {}}>Disabled row</DropdownItem>
        <DropdownItem variant="danger" icon={<Trash2 className="w-3.5 h-3.5" />} onClick={() => { setPick('Delete'); setOpen(false); }}>
          Danger row
        </DropdownItem>
      </DropdownMenu>
      <span className="label" data-testid="menu-rows-status">pick: {pick} · right-action clicks: {renames}</span>
    </div>
  );
}

function MultipleMenuDemo() {
  /* Roadmap 322 — rows TOGGLE and stay open; the footer hero commits ONE
     draft. Escape / click-away / a trigger click cancel. The capped menu
     proves the max rule: at the cap the unchecked rows disable, checked rows
     stay clickable to uncheck. Sound Mixer is a disabled row. */
  const [open, setOpen] = useState(false);
  const [cappedOpen, setCappedOpen] = useState(false);
  const [lightOpen, setLightOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>(['grip-key']);
  const [capped, setCapped] = useState<string[]>([]);
  const [commits, setCommits] = useState(0);
  const [indicator, setIndicator] = useState<'box' | 'check'>('box');
  return (
    <div className="row" data-testid="multi-menu-demo">
      <Seg
        value={indicator}
        options={[{ v: 'box', l: 'Checkbox' }, { v: 'check', l: 'Check icon' }]}
        onChange={v => setIndicator(v as 'box' | 'check')}
        variant="track"
      />
      <DropdownMenu
        open={open}
        onOpenChange={setOpen}
        width="w-64"
        multiple={{
          selectedIds: selected,
          onCommit: ids => { setSelected(ids); setCommits(n => n + 1); },
          commitLabel: n => `Add ${n} ${n === 1 ? 'role' : 'roles'}`,
          disabledIds: ['sound-mixer'],
          indicator,
        }}
        trigger={<Button data-testid="multi-menu-trigger">Add roles {selected.length ? `— ${selected.length}` : ''}</Button>}
      >
        {MULTI_ROLES.map(role => (
          <DropdownItem key={role.id} itemId={role.id} group={role.group} onClick={() => {}}>
            {role.label}
          </DropdownItem>
        ))}
      </DropdownMenu>
      <DropdownMenu
        open={cappedOpen}
        onOpenChange={setCappedOpen}
        width="w-64"
        multiple={{
          selectedIds: capped,
          onCommit: setCapped,
          commitLabel: n => `Take ${n}`,
          max: 3,
          indicator,
        }}
        trigger={<Button data-testid="multi-capped-trigger">Capped at 3 {capped.length ? `— ${capped.length}` : ''}</Button>}
      >
        {MULTI_ROLES.map(role => (
          <DropdownItem key={role.id} itemId={role.id} group={role.group} onClick={() => {}}>
            {role.label}
          </DropdownItem>
        ))}
      </DropdownMenu>
      <DropdownMenu
        open={lightOpen}
        onOpenChange={setLightOpen}
        theme="light"
        width="w-64"
        multiple={{
          selectedIds: selected,
          onCommit: ids => { setSelected(ids); setCommits(n => n + 1); },
          commitLabel: n => `Add ${n} ${n === 1 ? 'role' : 'roles'}`,
          indicator,
        }}
        trigger={<Button theme="light" variant="primary" data-testid="multi-light-trigger">Light roles {selected.length ? `— ${selected.length}` : ''}</Button>}
      >
        {MULTI_ROLES.map(role => (
          <DropdownItem key={role.id} itemId={role.id} group={role.group} onClick={() => {}}>
            {role.label}
          </DropdownItem>
        ))}
      </DropdownMenu>
      <span className="label" data-testid="multi-menu-status">
        committed: {selected.join(', ') || '—'} · commits: {commits} · capped: {capped.join(', ') || '—'} · indicator: {indicator}
      </span>
    </div>
  );
}

export function DropdownsSection() {
  return (
    <>
      <DemoCard
        label="Controlled — dark"
        hint="Parent owns open; click the SAME trigger to dismiss (the buggy path)."
      >
        <CtrlMenu />
      </DemoCard>
      <DemoCard label="Controlled — light" hint="The same surface with the light palette.">
        <CtrlMenu theme="light" label="Ctrl menu light" testId="ctrl-menu-light-trigger" />
      </DemoCard>
      <DemoCard label="Theme palettes" hint="blue / emerald are the project-chrome menu themes.">
        <div className="row">
          <ThemeMenu theme="blue" label="Blue menu" />
          <ThemeMenu theme="emerald" label="Emerald menu" />
        </div>
      </DemoCard>
      <DemoCard label="Initial highlight" hint="Opens with the current row pre-lit (the CategoryDropdown pattern).">
        <InitialHighlightMenu />
      </DemoCard>
      <DemoCard label="Long + capped" hint="Wheel scroll, max-height clamp, and the flip decision below/above.">
        <LongMenuDemo />
      </DemoCard>
      <DemoCard label="Row options" hint="Icon, selected tint + tick, right action, disabled, danger.">
        <MenuRowsDemo />
      </DemoCard>
      <DemoCard
        label="Multiple — draft + hero"
        hint="Rows toggle and the panel stays open; the footer hero commits one draft. Escape, click-away or the trigger cancels. Sound Mixer is disabled; the capped menu disables unchecked rows at 3. Toggle Checkbox / Check icon to compare the row indicator."
      >
        <MultipleMenuDemo />
      </DemoCard>
      <DemoCard label="Icon trigger — expands on hover" hint="A bare icon button grows into a labelled button on hover (and while the menu is open), then opens the menu on click.">
        <IconDropdownDemo />
      </DemoCard>
      <DemoCard label="Submenus" hint="Nested subs coexist; each level owns its own highlight.">
        <SubmenuDemo />
      </DemoCard>
      <DemoCard label="Item manager" hint="Rename / duplicate / delete inside the panel.">
        <ItemManagerDemo />
      </DemoCard>
      <DemoCard label="Edge repro" hint="The right-edge trigger is fixed on screen — open the w-80 menu to check the clamp." className="pg-card--debug">
        <RightEdgeMenu />
      </DemoCard>
    </>
  );
}
