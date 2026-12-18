import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  Button, DropdownMenu, DropdownItem, DropdownSubmenu, SearchMenu, PickerField, MorphSearchField, MorphActionField, Seg, Checkbox, useInputSize,
} from '../../../src/index';
import type { SearchMenuItem, MorphFieldAction, RecordEdit, RecordEditOutcome, PickerItem } from '../../../src/index';
import { Filter, MapPin, Plus, Search } from 'lucide-react';
import {
  ACCORDION_PREVIEW_LOCATIONS, ACCORDION_PREVIEW_LOCATION_GROUPS, ACCORDION_PREVIEW_ROLES, ACCORDION_PREVIEW_ROLE_GROUPS,
  DEEP_CATEGORIES, DEEP_RECORDS, FLAT_ITEMS, LOCATIONS, MORPH_GROUPS, MORPH_ITEMS, MULTI_ROLES, STICKY_GROUPS, STICKY_RECORDS, TIMEZONES,
  PICKER_CAST, PICKER_LOCATIONS, PICKER_LOCATION_GROUPS, PICKER_PROPS, PICKER_PROP_GROUPS, PICKER_ROLE_GROUPS,
} from '../demoData';
import { DemoCard } from '../shell/chrome';

/* Search & pickers: the shared SearchMenu (browse / flat / expandable modes),
   the DropdownMenu search modes (in-panel box, grouped, trigger-as-search) and
   the two morph fields the app's toolbars use. */

/* ── SearchMenu (the app's record picker) ─────────────────────────────────── */

function DeepSearchDemo() {
  /* The shared SearchMenu in BOTH modes: inline (the manager textbox that
     opens on click/focus) and expandable (a "Search" button that morphs into
     a field). Categories are clickable icon+count rows; no matches shows a
     custom empty state plus an "Add …" action. */
  const [records, setRecords] = useState<SearchMenuItem[]>(DEEP_RECORDS);
  const [active, setActive] = useState<string | null>(null);
  const [pick, setPick] = useState<string | null>(null);
  const [groupMode, setGroupMode] = useState<'multiple' | 'single'>('multiple');
  const [filter, setFilter] = useState('');
  const [iconFilter, setIconFilter] = useState('');
  const [swapFilter, setSwapFilter] = useState('');
  const [flatPick, setFlatPick] = useState(FLAT_ITEMS[40].id);
  const [customPick, setCustomPick] = useState('Custom picker');
  const [svgPick, setSvgPick] = useState('SVG picker');
  const groups = DEEP_CATEGORIES.map(c => ({ ...c, count: records.filter(r => r.group === c.key).length }));
  const common = {
    items: records,
    groups,
    onSelect: (item: SearchMenuItem) => { setPick(item.id); setActive(item.group || null); },
    onSelectGroup: (group: { key: string }) => setActive(group.key),
    expandableGroups: true,
    groupExpandMode: groupMode,
    emptyActions: [
      {
        label: (q: string) => `Search all for “${q.trim()}”`,
        icon: <Search className="w-3.5 h-3.5" />,
        onClick: (q: string) => setPick(`search:${q.trim()}`),
      },
      {
        label: (q: string) => `Add “${q.trim()}”`,
        icon: <Plus className="w-3.5 h-3.5" />,
        onClick: (q: string) => {
          const group = active || 'cast';
          const id = `new-${Date.now()}`;
          setRecords(prev => [...prev, { id, group, label: q.trim(), detail: 'New record' }]);
          setPick(id);
          setActive(group);
        },
      },
    ],
  };
  return (
    <div className="row" id="deep-search" data-testid="deep-search-demo">
      <div data-testid="search-menu-inline" className="w-72">
        <SearchMenu mode="inline" {...common} placeholder="Inline search — click to open…" />
      </div>
      <div data-testid="search-menu-inline-no-icon" className="w-72">
        <SearchMenu mode="inline" {...common} leadingIcon={null} placeholder="Inline search — no icon…" />
      </div>
      <div data-testid="search-menu-inline-pin-icon" className="w-72">
        <SearchMenu mode="inline" {...common} leadingIcon={<MapPin className="w-3.5 h-3.5" />} placeholder="Inline search — pin icon…" />
      </div>
      <div data-testid="search-menu-expandable">
        <SearchMenu
          {...common}
          triggerLabel="Search"
          placeholder="Search records or categories…"
          fieldActions={[{
            key: 'add',
            label: 'Add from search',
            icon: <Plus className="w-3.5 h-3.5" />,
            keepOpen: true,
            onClick: (q: string) => {
              const label = q.trim();
              if (!label) return;
              const id = `new-${Date.now()}`;
              const group = active || 'cast';
              setRecords(prev => [...prev, { id, group, label, detail: 'New record' }]);
              setPick(id);
              setActive(group);
            },
          }]}
        />
      </div>
      <div data-testid="search-menu-browse-expanded">
        <SearchMenu {...common} expandableGroups={false} browseExpanded triggerLabel="Browse all" placeholder="Browse records…" />
      </div>
      <div data-testid="search-menu-flat-picker">
        {/* Flat value picker: browseAll = no category rows (one-kind catalogue),
            selectedId = the current value is checked + scrolled into view on
            open. Arrow keys walk all 60 rows and keep the highlight in view. */}
        <SearchMenu
          items={FLAT_ITEMS}
          browseAll
          selectedId={flatPick}
          onSelect={(item: SearchMenuItem) => setFlatPick(item.id)}
          triggerLabel={FLAT_ITEMS.find(i => i.id === flatPick)?.label || 'Choose…'}
          triggerIcon={<MapPin className="w-3.5 h-3.5" />}
          placeholder="Search 60 rows…"
          collapsedWidth={190}
          expandedWidth={240}
          panelWidth={300}
          maxMenuHeight={260}
        />
      </div>
      <span className="label" data-testid="flat-picker-status">flat pick: {flatPick}</span>
      <div data-testid="morph-search-field">
        <MorphSearchField
          value={filter}
          onChange={setFilter}
          triggerLabel={filter.trim() || 'Filter'}
          triggerIcon={filter.trim() ? <Filter className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
          placeholder="Filter rows…"
          collapsedWidth={88}
          expandedWidth={190}
        />
      </div>
      <span className="label" data-testid="morph-search-status">filter: {filter || '—'}</span>
      <div className="flex flex-wrap items-center gap-3">
        <div data-testid="morph-search-icon">
          <MorphSearchField
            value={iconFilter}
            onChange={setIconFilter}
            triggerLabel="Search"
            variant="outline"
            triggerCollapse
            collapsedWidth="auto"
            expandedWidth={200}
            placeholder="Search…"
          />
        </div>
        <div data-testid="morph-search-reveal">
          <MorphSearchField
            value={swapFilter}
            onChange={setSwapFilter}
            triggerLabel="Search"
            variant="outline"
            triggerCollapse
            triggerReveal
            collapsedWidth="auto"
            expandedWidth={200}
            placeholder="Search…"
          />
        </div>
        <div data-testid="morph-search-swap">
          <MorphSearchField
            value={swapFilter}
            onChange={setSwapFilter}
            triggerLabel="Search"
            variant="outline"
            triggerCollapse
            iconWithLabel={false}
            collapsedWidth="auto"
            expandedWidth={200}
            placeholder="Search…"
          />
        </div>
      </div>
      <span className="label" data-testid="morph-search-icon-status">icon: {iconFilter || '—'} · swap: {swapFilter || '—'}</span>
      <div data-testid="search-menu-group-mode">
        <Seg
          value={groupMode}
          options={[{ v: 'multiple', l: 'Many open' }, { v: 'single', l: 'One open' }]}
          onChange={v => setGroupMode(v as 'multiple' | 'single')}
          variant="track"
        />
      </div>
      <span className="label" data-testid="deep-search-status">active: {active || '—'} · pick: {pick || '—'}</span>
      <div data-testid="search-menu-custom-trigger" className="flex flex-wrap items-center gap-2">
        <SearchMenu
          mode="expandable"
          items={FLAT_ITEMS.slice(0, 5)}
          placeholder="Search custom…"
          collapsedWidth="auto"
          expandedWidth={220}
          panelWidth={260}
          onSelect={item => setCustomPick(item.label)}
          renderTrigger={({ toggle, open }) => (
            <button
              type="button"
              data-testid="custom-search-trigger"
              aria-haspopup="listbox"
              aria-expanded={open}
              onClick={toggle}
              className="rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-xs text-[color:var(--ui-text)]"
            >
              {customPick}
            </button>
          )}
        />
        <input data-testid="custom-search-outside" placeholder="Outside target" className="ui-input h-[30px] w-32" />
        <span className="label" data-testid="custom-search-status">custom: {customPick}</span>
      </div>
      <div data-testid="search-menu-svg-trigger" className="flex items-center gap-2">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <symbol id="pg-search-trigger-glyph" viewBox="0 0 12 12"><circle cx="6" cy="6" r="5" /></symbol>
        </svg>
        <SearchMenu
          mode="expandable"
          items={FLAT_ITEMS.slice(0, 5)}
          placeholder="Search svg trigger…"
          collapsedWidth="auto"
          expandedWidth={220}
          panelWidth={260}
          onSelect={item => setSvgPick(item.label)}
          renderTrigger={({ toggle, open }) => (
            <>
              <svg width="12" height="12" aria-hidden="true" className="shrink-0">
                <use href="#pg-search-trigger-glyph" />
              </svg>
              <button
                type="button"
                data-testid="svg-search-trigger"
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={toggle}
                className="rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-xs text-[color:var(--ui-text)]"
              >
                {svgPick}
              </button>
            </>
          )}
        />
        <span className="label" data-testid="svg-search-status">svg: {svgPick}</span>
      </div>
    </div>
  );
}

/* ── DropdownMenu search modes ────────────────────────────────────────────── */

function SearchableMenuDemo() {
  /* `searchable`: a search input auto-focuses at the top of the panel; typing
     filters the rows by label (non-matches hide), arrows move the single
     highlight over the VISIBLE rows, Enter/click selects. The typeahead
     letter-jump yields to the input (letters go into the field). Two variants:
     dark (default) + light theme — the search box is theme-aware. */
  const [open, setOpen] = useState(false);
  const [lightOpen, setLightOpen] = useState(false);
  const [plainOpen, setPlainOpen] = useState(false);
  const [pinOpen, setPinOpen] = useState(false);
  const [pick, setPick] = useState<string | null>(null);
  return (
    <div className="row" data-testid="searchable-menu">
      <DropdownMenu open={open} onOpenChange={setOpen} width="w-64"
        searchable searchPlaceholder="Search timezones…"
        trigger={<Button data-testid="searchable-trigger">Searchable menu {pick ? `— ${pick}` : ''}</Button>}
      >
        {TIMEZONES.map(tz => (
          <DropdownItem key={tz} selected={pick === tz} onClick={() => { setPick(tz); setOpen(false); }}>
            {tz}
          </DropdownItem>
        ))}
      </DropdownMenu>
      <DropdownMenu open={lightOpen} onOpenChange={setLightOpen} width="w-64" theme="light"
        searchable searchPlaceholder="Search (light)…"
        trigger={<Button theme="light" variant="primary" data-testid="searchable-light-trigger">Searchable menu (light) {pick ? `— ${pick}` : ''}</Button>}
      >
        {TIMEZONES.map(tz => (
          <DropdownItem key={tz} selected={pick === tz} onClick={() => { setPick(tz); setLightOpen(false); }}>
            {tz}
          </DropdownItem>
        ))}
      </DropdownMenu>
      <DropdownMenu open={plainOpen} onOpenChange={setPlainOpen} width="w-64"
        searchable searchPlaceholder="Search — no icon…" searchIcon={null}
        trigger={<Button data-testid="searchable-no-icon-trigger">Searchable menu (no icon) {pick ? `— ${pick}` : ''}</Button>}
      >
        {TIMEZONES.map(tz => (
          <DropdownItem key={tz} selected={pick === tz} onClick={() => { setPick(tz); setPlainOpen(false); }}>
            {tz}
          </DropdownItem>
        ))}
      </DropdownMenu>
      <DropdownMenu open={pinOpen} onOpenChange={setPinOpen} width="w-64"
        searchable searchPlaceholder="Search — pin icon…" searchIcon={<MapPin className="w-3.5 h-3.5" />}
        trigger={<Button data-testid="searchable-pin-trigger">Searchable menu (pin icon) {pick ? `— ${pick}` : ''}</Button>}
      >
        {TIMEZONES.map(tz => (
          <DropdownItem key={tz} selected={pick === tz} onClick={() => { setPick(tz); setPinOpen(false); }}>
            {tz}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </div>
  );
}

function GroupedSearchableMenuDemo() {
  /* Grouped menus: rows carry a `group` (locations by type). A category header
     renders on the first VISIBLE row of its group; a searchable menu's query
     matches the group label too, so "set" lists the whole Set category. The
     same headers render in a plain (non-searchable) menu — grouping is a
     DropdownItem concern, not a search feature. */
  const [open, setOpen] = useState(false);
  const [plainOpen, setPlainOpen] = useState(false);
  const [pick, setPick] = useState<string | null>(null);
  const [plainPick, setPlainPick] = useState<string | null>(null);
  return (
    <div className="row" data-testid="grouped-searchable-menu">
      <DropdownMenu open={open} onOpenChange={setOpen} width="w-72"
        searchable searchPlaceholder="Search locations or categories…"
        trigger={<Button data-testid="grouped-searchable-trigger">Grouped searchable {pick ? `— ${pick}` : ''}</Button>}
      >
        {LOCATIONS.map(loc => (
          <DropdownItem key={loc.name} group={loc.group} selected={pick === loc.name}
            onClick={() => { setPick(loc.name); setOpen(false); }}
          >
            {loc.name}
          </DropdownItem>
        ))}
      </DropdownMenu>
      <DropdownMenu open={plainOpen} onOpenChange={setPlainOpen} width="w-72"
        trigger={<Button data-testid="grouped-trigger">Grouped menu {plainPick ? `— ${plainPick}` : ''}</Button>}
      >
        {LOCATIONS.map(loc => (
          <DropdownItem key={loc.name} group={loc.group} selected={plainPick === loc.name}
            onClick={() => { setPlainPick(loc.name); setPlainOpen(false); }}
          >
            {loc.name}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </div>
  );
}

function SearchableTriggerDemo() {
  /* Trigger-as-search (combobox): the trigger field IS the search box. The
     query is CONTROLLED (`searchValue`/`onSearchValueChange`) — the menu
     filters by it and renders NO box inside the panel. The field's own
     keystrokes are never hijacked by the menu's key-lock. */
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const inputSize = useInputSize();
  return (
    <div className="row" data-testid="searchable-trigger-demo">
      <DropdownMenu open={open} onOpenChange={setOpen} width="w-72"
        searchable searchValue={q} onSearchValueChange={setQ}
        trigger={
          <input
            data-testid="searchable-trigger-input"
            value={q}
            placeholder="Type to search timezones…"
            onFocus={() => setOpen(true)}
            onChange={e => { setQ(e.target.value); setOpen(true); }}
            className="w-72 ui-input"
            style={inputSize}
          />
        }
      >
        {TIMEZONES.map(tz => (
          <DropdownItem key={tz} onClick={() => { setQ(tz); setOpen(false); }}>{tz}</DropdownItem>
        ))}
      </DropdownMenu>
    </div>
  );
}

/* ── Multiple selection (roadmap 322) ─────────────────────────────────────── */

function MultipleSearchDemo() {
  /* Records toggle and the panel stays open; categories still expand, and the
     category row's check selects its VISIBLE rows. The footer hero commits;
     Escape/click-away/trigger close cancel. Search to see the hidden-by-filter
     note (selected rows the query hides stay selected). The same committed
     value feeds the accordion and the plain-header variant. */
  const [selected, setSelected] = useState<string[]>(['camera-op']);
  const [commits, setCommits] = useState(0);
  const [indicator, setIndicator] = useState<'box' | 'check'>('box');
  const groups = useMemo(() => MULTI_ROLES
    .map(role => role.group)
    .filter((group, index, all) => all.indexOf(group) === index)
    .map(group => ({ key: group, label: group, count: MULTI_ROLES.filter(role => role.group === group).length })), []);
  const items = useMemo(() => MULTI_ROLES.map(role => ({ id: role.id, label: role.label, group: role.group })), []);
  const multiple = {
    selectedIds: selected,
    onCommit: (ids: string[]) => { setSelected(ids); setCommits(n => n + 1); },
    commitLabel: (n: number) => `Add ${n} ${n === 1 ? 'role' : 'roles'}`,
    indicator,
  };
  return (
    <div className="row" data-testid="multi-search-demo">
      <Seg
        value={indicator}
        options={[{ v: 'box', l: 'Checkbox' }, { v: 'check', l: 'Check icon' }]}
        onChange={v => setIndicator(v as 'box' | 'check')}
        variant="track"
      />
      <div data-testid="multi-search-accordion">
        <SearchMenu
          items={items}
          groups={groups}
          multiple={multiple}
          expandableGroups
          groupExpandMode="single"
          triggerLabel={`Pick roles${selected.length ? ` — ${selected.length}` : ''}`}
          triggerIcon={<Plus className="w-3.5 h-3.5" />}
          placeholder="Search roles…"
          collapsedWidth={140}
          expandedWidth={240}
          panelWidth={300}
        />
      </div>
      <div data-testid="multi-search-browse">
        <SearchMenu
          items={items}
          groups={groups}
          multiple={multiple}
          browseExpanded
          triggerLabel={`Browse roles${selected.length ? ` — ${selected.length}` : ''}`}
          triggerIcon={<Plus className="w-3.5 h-3.5" />}
          placeholder="Browse roles…"
          collapsedWidth={160}
          expandedWidth={240}
          panelWidth={300}
        />
      </div>
      <span className="label" data-testid="multi-search-status">
        committed: {selected.join(', ') || '—'} · commits: {commits} · indicator: {indicator}
      </span>
    </div>
  );
}

/* ── PickerField — the value layer (roadmap 322, phase 5) ─────────────────── */

function RecordEditDemo() {
  /* Roadmap 449 kit fixture: a multi-value PickerField with opt-in record
     edit descriptors. Tick/draft semantics stay normal; the lane opens the
     shared editor (here a small modal) without selecting, toggling or
     closing the picker. Saving renames by stable id; Cancel/Fail must keep
     the draft and leave the panel open. */
  const [items, setItems] = React.useState<PickerItem[]>([
    { id: 'pension', label: 'Pension' },
    { id: 'health', label: 'Health' },
    { id: 'overtime', label: 'Overtime' },
    { id: 'locked', label: 'Locked', disabled: true },
    { id: 'noeditor', label: 'No editor' },
  ]);
  const [values, setValues] = React.useState<string[]>(['pension']);
  const [commits, setCommits] = React.useState(0);
  const [skipValues, setSkipValues] = React.useState<string[]>(['health']);
  const [skipCommits, setSkipCommits] = React.useState(0);
  const [singleValues, setSingleValues] = React.useState<string[]>(['health']);
  const [singleCommits, setSingleCommits] = React.useState(0);
  const [limitValues, setLimitValues] = React.useState<string[]>(['pension']);
  const [typedMaxValues, setTypedMaxValues] = React.useState<string[]>(['pension']);
  const [typedMaxCommits, setTypedMaxCommits] = React.useState(0);
  const [typedDisabledValues, setTypedDisabledValues] = React.useState<string[]>(['pension']);
  const [typedDisabledCommits, setTypedDisabledCommits] = React.useState(0);
  const [searchSinglePick, setSearchSinglePick] = React.useState('—');
  const [searchMultiSelected, setSearchMultiSelected] = React.useState<string[]>([]);
  const [openCount, setOpenCount] = React.useState(0);
  const [editor, setEditor] = React.useState<{
    itemId: string;
    name: string;
    resolve: (outcome: RecordEditOutcome) => void;
    reject: (reason?: unknown) => void;
  } | null>(null);

  const editRecord = useCallback<RecordEdit<PickerItem>>((item) => {
    if (item.id === 'locked' || item.id === 'noeditor') return undefined;
    return {
      label: `Edit shared fringe: ${item.label}`,
      open: () => new Promise<RecordEditOutcome>((resolve, reject) => {
        setOpenCount(n => n + 1);
        setEditor({ itemId: item.id, name: item.label, resolve, reject });
      }),
    };
  }, []);

  const finish = (outcome: RecordEditOutcome) => {
    if (!editor) return;
    if (outcome === 'saved' && editor.name.trim()) {
      const name = editor.name.trim();
      setItems(prev => prev.map(item => (item.id === editor.itemId ? { ...item, label: name } : item)));
    }
    const resolve = editor.resolve;
    setEditor(null);
    resolve(outcome);
  };

  return (
    <div className="pg-stack" data-testid="picker-edit-demo" style={{ maxWidth: 420 }}>
      <span className="label">Fringes — multi, edit shared records without leaving the picker</span>
      <PickerField
        appearance="chip"
        mode="multiple"
        values={values}
        onChange={next => { setValues(next); setCommits(c => c + 1); }}
        items={items}
        editRecord={editRecord}
        placeholder="Add fringes…"
        panelWidth={320}
      />
      <span className="label" data-testid="picker-edit-values">values: {values.join(', ') || '—'}</span>
      <span className="label" data-testid="picker-edit-stats">commits: {commits} · opens: {openCount}</span>
      <button type="button" data-testid="picker-edit-next" className="label" style={{ alignSelf: 'flex-start' }}>
        Next field after picker
      </button>
      <div data-testid="picker-edit-skipcomma">
        <span className="label">No-comma chip — skipComma opens as raw values</span>
        <PickerField
          appearance="chip"
          mode="multiple"
          skipComma
          values={skipValues}
          onChange={next => { setSkipValues(next); setSkipCommits(c => c + 1); }}
          items={items}
          editRecord={editRecord}
          placeholder="No-comma fringes…"
          panelWidth={320}
        />
        <span className="label" data-testid="picker-edit-skip-status">skip values: {skipValues.join(', ') || '—'} · commits: {skipCommits}</span>
        <button type="button" data-testid="picker-edit-skip-next" className="label" style={{ alignSelf: 'flex-start' }}>
          Next field after no-comma picker
        </button>
      </div>
      <div data-testid="picker-edit-single">
        <span className="label">Single mode — rename updates the live filter</span>
        <PickerField
          appearance="chip"
          mode="single"
          values={singleValues}
          onChange={next => { setSingleValues(next); setSingleCommits(c => c + 1); }}
          items={items}
          editRecord={editRecord}
          placeholder="Single fringe…"
          panelWidth={320}
        />
        <span className="label" data-testid="picker-edit-single-status">single values: {singleValues.join(', ') || '—'} · commits: {singleCommits}</span>
      </div>
      <div data-testid="picker-edit-button">
        <span className="label">Button face — focus returns to the trigger</span>
        <PickerField
          appearance="button"
          mode="multiple"
          values={values}
          onChange={next => { setValues(next); setCommits(c => c + 1); }}
          items={items}
          editRecord={editRecord}
          placeholder="Button fringes…"
          panelWidth={320}
        />
      </div>
      <span className="label">Standalone SearchMenu — same editRecord contract</span>
      <div data-testid="search-edit-demo" className="w-72">
        <SearchMenu
          mode="inline"
          items={items.filter(item => !item.disabled).map(item => ({ id: item.id, label: item.label }))}
          browseAll
          placeholder="Standalone search…"
          editRecord={editRecord}
          onSelect={() => {}}
        />
      </div>
      <span className="label">Multi SearchMenu — max capacity keeps hover/edit; disabledIds never gets lanes</span>
      <div data-testid="search-edit-limit" className="w-72">
        <SearchMenu
          mode="inline"
          items={items.filter(item => !item.disabled).map(item => ({ id: item.id, label: item.label }))}
          browseAll
          placeholder="Limited search…"
          editRecord={editRecord}
          onSelect={() => {}}
          multiple={{
            selectedIds: limitValues,
            mode: 'live',
            onDraftChange: next => setLimitValues(next),
            onCommit: () => {},
            max: 1,
            disabledIds: ['health'],
          }}
        />
        <span className="label" data-testid="search-edit-limit-status">limit values: {limitValues.join(', ') || '—'}</span>
      </div>
      <span className="label">Expandable SearchMenu — edit and focus return on the expanded field</span>
      <div data-testid="search-edit-expandable" className="w-72">
        <SearchMenu
          mode="expandable"
          items={items.filter(item => !item.disabled && item.id !== 'noeditor').map(item => ({ id: item.id, label: item.label }))}
          browseAll
          triggerLabel="Expand search"
          placeholder="Expandable search…"
          editRecord={editRecord}
          onSelect={() => {}}
        />
        <button type="button" data-testid="search-edit-after" className="label" style={{ alignSelf: 'flex-start' }}>
          After expandable search
        </button>
      </div>
      <span className="label">Typed additions — max and disabledIds guard Tab and blur</span>
      <div data-testid="picker-typed-max">
        <PickerField
          appearance="chip"
          mode="multiple"
          values={typedMaxValues}
          onChange={next => { setTypedMaxValues(next); setTypedMaxCommits(c => c + 1); }}
          items={items.filter(item => !item.disabled)}
          max={1}
          allowFreeText={false}
          placeholder="Max one…"
          panelWidth={320}
        />
        <span className="label" data-testid="picker-typed-max-status">values: {typedMaxValues.join(', ') || '—'} · commits: {typedMaxCommits}</span>
        <button type="button" data-testid="picker-typed-max-after" className="label" style={{ alignSelf: 'flex-start' }}>
          After max picker
        </button>
      </div>
      <div data-testid="picker-typed-disabled">
        <PickerField
          appearance="chip"
          mode="multiple"
          values={typedDisabledValues}
          onChange={next => { setTypedDisabledValues(next); setTypedDisabledCommits(c => c + 1); }}
          items={items.filter(item => !item.disabled)}
          disabledIds={['health']}
          placeholder="Disabled typed…"
          panelWidth={320}
        />
        <span className="label" data-testid="picker-typed-disabled-status">values: {typedDisabledValues.join(', ') || '—'} · commits: {typedDisabledCommits}</span>
      </div>
      <span className="label">Standalone SearchMenu — item.disabled blocks Enter and select-all</span>
      <div data-testid="search-disabled-item" className="w-72">
        <SearchMenu
          mode="inline"
          items={[
            { id: 'pension', label: 'Pension' },
            { id: 'health', label: 'Health', disabled: true },
            { id: 'overtime', label: 'Overtime' },
          ]}
          browseAll
          placeholder="Disabled item search…"
          onSelect={item => setSearchSinglePick(item.id)}
        />
        <span className="label" data-testid="search-disabled-item-status">single pick: {searchSinglePick}</span>
      </div>
      <div data-testid="search-disabled-multi" className="w-72">
        <SearchMenu
          mode="inline"
          items={[
            { id: 'pension', label: 'Pension', group: 'team' },
            { id: 'health', label: 'Health', group: 'team', disabled: true },
            { id: 'overtime', label: 'Overtime', group: 'team' },
          ]}
          groups={[{ key: 'team', label: 'Team' }]}
          expandableGroups
          browseExpanded
          multiple={{
            selectedIds: searchMultiSelected,
            mode: 'live',
            onDraftChange: next => setSearchMultiSelected(next),
            onCommit: () => {},
          }}
          placeholder="Disabled group search…"
          onSelect={() => {}}
        />
        <span className="label" data-testid="search-disabled-multi-status">selected: {searchMultiSelected.join(', ') || '—'}</span>
      </div>
      {editor && (
        <div
          role="dialog"
          aria-label="Edit shared fringe"
          data-testid="record-edit-dialog"
          style={{ position: 'fixed', inset: 0, zIndex: 20000, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.35)' }}
        >
          <div className="pg-stack" style={{ background: '#fff', color: '#111', padding: 16, borderRadius: 10, minWidth: 280 }}>
            <span className="label">Edit shared fringe (applies to every line)</span>
            <input
              data-testid="record-edit-name"
              value={editor.name}
              onChange={e => setEditor(prev => (prev ? { ...prev, name: e.target.value } : prev))}
              onKeyDown={e => {
                if (e.key === 'Escape') {
                  e.preventDefault();
                  e.stopPropagation();
                  finish('cancelled');
                }
              }}
              autoFocus
            />
            <div className="row" style={{ margin: 0, gap: 8 }}>
              <button type="button" data-testid="record-edit-save" onClick={() => finish('saved')}>Save</button>
              <button type="button" data-testid="record-edit-cancel" onClick={() => finish('cancelled')}>Cancel</button>
              <button type="button" data-testid="record-edit-fail" onClick={() => finish('unavailable')}>Unavailable</button>
              <button
                type="button"
                data-testid="record-edit-reject"
                onClick={() => {
                  if (!editor) return;
                  const reject = editor.reject;
                  setEditor(null);
                  reject(new Error('editor failed'));
                }}
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PickerFieldDemo() {
  const [castItems, setCastItems] = useState(PICKER_CAST);
  const [propItems, setPropItems] = useState(PICKER_PROPS);
  const [cast, setCast] = useState<string[]>(['1', '2']);
  const [props, setProps] = useState<string[]>(['Mug']);
  const [wrapProps, setWrapProps] = useState<string[]>(['Desk lamp', 'Family portrait']);
  const [upperVal, setUpperVal] = useState<string[]>(['INT']);
  const [inlineProp, setInlineProp] = useState<string[]>(['Prop Gun']);
  const [location, setLocation] = useState<string[]>([]);
  const [accordionLoc, setAccordionLoc] = useState<string[]>(['loc-hospital']);
  const [roles, setRoles] = useState<string[]>(['camera-op']);
  const [buttonRoles, setButtonRoles] = useState<string[]>([]);
  const [dropdownRoles, setDropdownRoles] = useState<string[]>(['camera-op']);
  const [dropdownCustom, setDropdownCustom] = useState<string[]>(['gaffer', 'grip']);
  const [dropdownSingle, setDropdownSingle] = useState<string[]>([]);
  const [asyncTz, setAsyncTz] = useState<string[]>([]);
  const [longTz, setLongTz] = useState<string[]>(['Pacific/Auckland']);
  const [morphSingle, setMorphSingle] = useState<string[]>(['camera-op']);
  const [hostPick, setHostPick] = useState<string[]>(['camera-op']);
  const [hostTabs, setHostTabs] = useState(0);
  const [exitPick, setExitPick] = useState<string[]>(['camera-op']);
  const [exitMoves, setExitMoves] = useState(0);
  const [escapeMoves, setEscapeMoves] = useState(0);
  const hostTargetRef = useRef<HTMLButtonElement>(null);
  const exitTargetRef = useRef<HTMLButtonElement>(null);
  const escapeTargetRef = useRef<HTMLButtonElement>(null);
  const [display, setDisplay] = useState<'names' | 'chips' | 'count'>('names');
  const [indicator, setIndicator] = useState<'box' | 'check'>('box');
  const [commits, setCommits] = useState(0);
  const bump = () => setCommits(n => n + 1);

  const loadTzs = useCallback(async (query: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return TIMEZONES
      .filter(tz => tz.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 12)
      .map(tz => ({ id: tz, label: tz }));
  }, []);

  const locationLabel = PICKER_LOCATIONS.find(l => l.id === location[0])?.label;
  const accordionLabel = PICKER_LOCATIONS.find(l => l.id === accordionLoc[0])?.label;
  const roleLabels = roles.map(key => MULTI_ROLES.find(r => r.id === key)?.label || key);

  return (
    <div className="pg-stack" data-testid="picker-field-demo" style={{ maxWidth: 860 }}>
      <div className="row" style={{ margin: 0, flexWrap: 'wrap' }}>
        <span className="label">Display</span>
        <Seg
          value={display}
          options={[{ v: 'names', l: 'Names' }, { v: 'chips', l: 'Chips' }, { v: 'count', l: 'Count' }]}
          onChange={v => setDisplay(v as 'names' | 'chips' | 'count')}
          variant="track"
        />
        <span className="label">Check</span>
        <Seg
          value={indicator}
          options={[{ v: 'box', l: 'Checkbox' }, { v: 'check', l: 'Check icon' }]}
          onChange={v => setIndicator(v as 'box' | 'check')}
          variant="track"
        />
        <span className="label" data-testid="picker-commits">commits: {commits}</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div data-testid="picker-cast">
          <span className="label">Cast — ids stored, names shown, badge + anchor, typed create</span>
          <PickerField
            appearance="chip"
            mode="multiple"
            values={cast}
            onChange={values => { setCast(values); bump(); }}
            items={castItems}
            display={display}
            indicator={indicator}
            anchoredKeys={new Set(['2'])}
            createLabel={q => `Add “${q.trim()}” to cast…`}
            onCreateItem={value => setCastItems(prev => (
              prev.some(i => i.id === value || i.label.toLowerCase() === value.toLowerCase())
                ? prev
                : [...prev, { id: value, label: value }]
            ))}
            placeholder="Add cast…"
            panelWidth={300}
          />
          <span className="label" data-testid="picker-cast-status">cast: {cast.join(', ') || '—'}</span>
        </div>

        <div data-testid="picker-props">
          <span className="label">Props — name-keyed, grouped, create from typed</span>
          <PickerField
            appearance="chip"
            mode="multiple"
            values={props}
            onChange={values => { setProps(values); bump(); }}
            items={propItems}
            groups={PICKER_PROP_GROUPS}
            resolveBy="label"
            display={display}
            indicator={indicator}
            createLabel={q => `Add “${q.trim()}” prop…`}
            onCreateItem={value => setPropItems(prev => (
              prev.some(i => i.label === value) ? prev : [...prev, { id: value, label: value, group: 'Hand props' }]
            ))}
            placeholder="Add props…"
            panelWidth={300}
          />
          <span className="label" data-testid="picker-props-status">props: {props.join(', ') || '—'}</span>
        </div>

        <div data-testid="picker-location">
          <span className="label">Location — single, id-keyed, accordion categories</span>
          <PickerField
            appearance="chip"
            mode="single"
            values={location}
            onChange={values => { setLocation(values); bump(); }}
            items={PICKER_LOCATIONS}
            groups={PICKER_LOCATION_GROUPS}
            browse="open"
            placeholder="Choose location…"
            panelWidth={300}
          />
          <span className="label" data-testid="picker-location-status">location: {locationLabel || '—'}</span>
        </div>

        <div data-testid="picker-accordion-single">
          <span className="label">Accordion single — opens ON the current value</span>
          <PickerField
            appearance="chip"
            mode="single"
            values={accordionLoc}
            onChange={values => { setAccordionLoc(values); bump(); }}
            items={PICKER_LOCATIONS}
            groups={PICKER_LOCATION_GROUPS}
            browse="accordion"
            placeholder="Choose location…"
            panelWidth={300}
            maxMenuHeight={220}
          />
          <span className="label" data-testid="picker-accordion-status">accordion: {accordionLabel || '—'}</span>
        </div>

        <div data-testid="picker-roles">
          <span className="label">Crew roles — morph face, grouped, count display</span>
          <PickerField
            appearance="morph"
            mode="multiple"
            values={roles}
            onChange={values => { setRoles(values); bump(); }}
            items={MULTI_ROLES}
            groups={PICKER_ROLE_GROUPS}
            browse="accordion"
            display="count"
            indicator={indicator}
            collapsedWidth={150}
            expandedWidth={280}
            panelWidth={300}
            placeholder="Add roles…"
          />
          <span className="label" data-testid="picker-roles-status">roles: {roleLabels.join(', ') || '—'}</span>
        </div>

        <div data-testid="picker-button">
          <span className="label">Morph button — count face, expands into the search field</span>
          <PickerField
            appearance="morph"
            mode="multiple"
            display="count"
            values={buttonRoles}
            onChange={values => { setButtonRoles(values); bump(); }}
            items={[
              ...MULTI_ROLES,
              ...PICKER_ROLE_GROUPS.map(g => ({ id: `all:${g.key}`, label: `All ${g.label}`, group: g.key, hidden: true })),
            ]}
            groups={PICKER_ROLE_GROUPS}
            groupToken={group => `all:${group}`}
            browse="accordion"
            placeholder="No roles"
            collapsedWidth={180}
            expandedWidth={300}
            panelWidth={300}
          />
          <span className="label" data-testid="picker-button-status">button: {buttonRoles.join(', ') || '—'}</span>
        </div>

        <div data-testid="picker-dropdown-button">
          <span className="label">Dropdown button — no typing; closed face follows Display (names / chips / count)</span>
          <PickerField
            appearance="button"
            mode="multiple"
            values={dropdownRoles}
            onChange={values => { setDropdownRoles(values); bump(); }}
            items={MULTI_ROLES}
            groups={PICKER_ROLE_GROUPS}
            browse="open"
            display={display}
            indicator="check"
            placeholder="Select roles…"
            panelWidth={300}
          />
          <span className="label" data-testid="picker-dropdown-button-status">dropdown: {dropdownRoles.join(', ') || '—'}</span>
        </div>

        <div data-testid="picker-dropdown-custom">
          <span className="label">Dropdown button — custom closed text (formatDisplay)</span>
          <PickerField
            appearance="button"
            mode="multiple"
            values={dropdownCustom}
            onChange={values => { setDropdownCustom(values); bump(); }}
            items={MULTI_ROLES}
            groups={PICKER_ROLE_GROUPS}
            indicator={indicator}
            formatDisplay={values => (values.length ? `${values.length} of ${MULTI_ROLES.length} roles` : 'No roles selected')}
            placeholder="No roles selected"
            panelWidth={300}
          />
          <span className="label" data-testid="picker-dropdown-custom-status">custom: {dropdownCustom.join(', ') || '—'}</span>
        </div>

        <div data-testid="picker-dropdown-single">
          <span className="label">Dropdown button — single pick (closes on select)</span>
          <PickerField
            appearance="button"
            mode="single"
            values={dropdownSingle}
            onChange={values => { setDropdownSingle(values); bump(); }}
            items={PICKER_LOCATIONS}
            groups={PICKER_LOCATION_GROUPS}
            browse="open"
            placeholder="Choose location…"
            panelWidth={300}
          />
          <span className="label" data-testid="picker-dropdown-single-status">single: {dropdownSingle[0] || '—'}</span>
        </div>

        <div data-testid="picker-inline" className="rounded border border-zinc-700 px-2 py-1.5">
          <span className="label">Inline cell — single, name-keyed</span>
          <div className="flex items-center gap-2">
            <span className="text-xs">Prop</span>
            <div className="min-w-0 flex-1">
              <PickerField
                appearance="inline"
                mode="single"
                values={inlineProp}
                onChange={values => { setInlineProp(values); bump(); }}
                items={propItems}
                resolveBy="label"
                placeholder="Type a prop…"
                panelWidth={260}
              />
            </div>
          </div>
          <span className="label" data-testid="picker-inline-status">inline: {inlineProp[0] || '—'}</span>
        </div>

        <div data-testid="picker-wrap" className="max-w-[200px]">
          <span className="label">Wrap — multiple, multi-line cell</span>
          <PickerField
            appearance="wrap"
            mode="multiple"
            values={wrapProps}
            onChange={values => { setWrapProps(values); bump(); }}
            items={propItems}
            resolveBy="label"
            className="p-1 text-xs"
            placeholder="Type props…"
            panelWidth={300}
          />
          <span className="label" data-testid="picker-wrap-status">wrap: {wrapProps.join(', ') || '—'}</span>
        </div>

        <div data-testid="picker-uppercase">
          <span className="label">Uppercase — literal draft until commit, case-insensitive match</span>
          <PickerField
            appearance="inline"
            mode="single"
            values={upperVal}
            onChange={values => { setUpperVal(values); bump(); }}
            items={[{ id: 'INT', label: 'INT' }, { id: 'EXT', label: 'EXT' }]}
            resolveBy="label"
            allowFreeText
            uppercase
            placeholder="INT/EXT"
            panelWidth={220}
          />
          <span className="label" data-testid="picker-uppercase-status">upper: {upperVal[0] || '—'}</span>
        </div>

        <div data-testid="picker-async">
          <span className="label">Async source — debounced typeahead</span>
          <PickerField
            appearance="chip"
            mode="single"
            values={asyncTz}
            onChange={values => { setAsyncTz(values); bump(); }}
            items={[]}
            loadItems={loadTzs}
            placeholder="Type to search timezones…"
            panelWidth={320}
          />
          <span className="label" data-testid="picker-async-status">tz: {asyncTz[0] || '—'}</span>
        </div>

        <div data-testid="picker-long-single">
          <span className="label">Long single — opens ON the current value, scrolled</span>
          <PickerField
            appearance="chip"
            mode="single"
            values={longTz}
            onChange={values => { setLongTz(values); bump(); }}
            items={TIMEZONES.map(tz => ({ id: tz, label: tz }))}
            browseAll
            placeholder="Choose timezone…"
            panelWidth={320}
            maxMenuHeight={220}
          />
          <span className="label" data-testid="picker-long-status">tz: {longTz[0] || '—'}</span>
        </div>

        <div data-testid="picker-morph-single">
          <span className="label">Morph single — native Tab completes to the lit match and exits</span>
          <div className="flex items-center gap-2">
            <PickerField
              appearance="morph"
              mode="single"
              values={morphSingle}
              onChange={values => { setMorphSingle(values); bump(); }}
              items={MULTI_ROLES}
              collapsedWidth={150}
              expandedWidth={260}
              panelWidth={280}
              placeholder="Choose role…"
            />
            <input data-testid="picker-morph-single-next" placeholder="After picker" className="ui-input h-[30px] w-24" />
          </div>
          <span className="label" data-testid="picker-morph-single-status">single: {morphSingle[0] || '—'}</span>
        </div>

        <div data-testid="picker-morph-host">
          <span className="label">Morph + host onTabExit — Tab hands off to the host target</span>
          <PickerField
            appearance="morph"
            mode="single"
            values={hostPick}
            onChange={values => { setHostPick(values); bump(); }}
            items={MULTI_ROLES}
            onTabExit={() => { setHostTabs(n => n + 1); hostTargetRef.current?.focus(); }}
            collapsedWidth={150}
            expandedWidth={260}
            panelWidth={280}
            placeholder="Choose role…"
          />
          <button type="button" ref={hostTargetRef} data-testid="picker-host-target" className="ml-2 rounded border border-zinc-600 px-2 py-1 text-xs">Host target</button>
          <span className="label" data-testid="picker-morph-host-status">host: {hostPick[0] || '—'} · tabs: {hostTabs}</span>
        </div>

        <div data-testid="picker-morph-exit-focus">
          <span className="label">Morph exit handlers — onExit/onEscape focus moves are not overridden</span>
          <PickerField
            appearance="morph"
            mode="multiple"
            display="count"
            values={exitPick}
            onChange={values => { setExitPick(values); bump(); }}
            items={MULTI_ROLES}
            onExit={() => { setExitMoves(n => n + 1); exitTargetRef.current?.focus(); }}
            onEscape={() => { setEscapeMoves(n => n + 1); escapeTargetRef.current?.focus(); }}
            collapsedWidth={150}
            expandedWidth={260}
            panelWidth={280}
            placeholder="No roles"
          />
          <button type="button" ref={exitTargetRef} data-testid="picker-exit-target" className="ml-2 rounded border border-zinc-600 px-2 py-1 text-xs">Exit target</button>
          <button type="button" ref={escapeTargetRef} data-testid="picker-escape-target" className="ml-2 rounded border border-zinc-600 px-2 py-1 text-xs">Escape target</button>
          <span className="label" data-testid="picker-exit-status">exit: {exitMoves} · escape: {escapeMoves} · value: {exitPick.join(', ') || '—'}</span>
        </div>
      </div>
    </div>
  );
}

/** Accordion preview: child rows sit slightly indented under their category
 *  opener, and a picker holding a value opens on it — the category expanded
 *  and the list already scrolled to the selected row. */
function AccordionPreview() {
  const [previewLoc, setPreviewLoc] = useState(['preview-loc-school-3']);
  const [previewRoles, setPreviewRoles] = useState(['preview-role-transport-2', 'preview-role-transport-4']);
  return (
    <div className="row" data-testid="accordion-preview">
      <div data-testid="accordion-preview-single">
        <span className="label">Single — value deep in a category (opens it, scrolled to it)</span>
        <PickerField
          appearance="chip"
          mode="single"
          values={previewLoc}
          onChange={setPreviewLoc}
          items={ACCORDION_PREVIEW_LOCATIONS}
          groups={ACCORDION_PREVIEW_LOCATION_GROUPS}
          browse="accordion"
          placeholder="Choose location…"
          panelWidth={300}
          maxMenuHeight={220}
        />
        <span className="label" data-testid="accordion-preview-single-status">selected: {previewLoc[0] || '—'}</span>
      </div>
      <div data-testid="accordion-preview-multi">
        <span className="label">Multi — selected rows in the last category</span>
        <PickerField
          appearance="morph"
          mode="multiple"
          values={previewRoles}
          onChange={setPreviewRoles}
          items={ACCORDION_PREVIEW_ROLES}
          groups={ACCORDION_PREVIEW_ROLE_GROUPS}
          browse="accordion"
          display="count"
          collapsedWidth={170}
          expandedWidth={280}
          panelWidth={300}
          maxMenuHeight={220}
          placeholder="Add roles…"
        />
        <span className="label" data-testid="accordion-preview-multi-status">roles: {previewRoles.join(', ') || '—'}</span>
      </div>
    </div>
  );
}

/* ── Sticky category headers — long grouped catalogue ───────────────────── */

function StickyHeadersDemo() {
  /* 5 categories × 5 records (25 rows): every surface scrolls inside its cap
     so the category header pins at the top and the next header takes over at
     the boundary. Browse-all shows plain headers immediately; the accordion
     starts collapsed (click categories to expand). Also shows selection mode's
     per-group select-all checkbox staying usable on a pinned header. */
  const items = useMemo(() => STICKY_RECORDS.map(r => ({ id: r.id, label: r.label, group: r.group })), []);
  const groups = useMemo(() => STICKY_GROUPS.map(g => ({ ...g })), []);
  const [accordionPick, setAccordionPick] = useState('—');
  const [browsePick, setBrowsePick] = useState('—');
  const [plainPick, setPlainPick] = useState<string | null>(null);
  const [searchPick, setSearchPick] = useState<string | null>(null);
  const [plainOpen, setPlainOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [multiOpen, setMultiOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [commits, setCommits] = useState(0);
  return (
    <div className="row" data-testid="sticky-headers-demo">
      <div data-testid="sticky-search-accordion">
        <span className="label">SearchMenu accordion — expand categories, then scroll</span>
        <SearchMenu
          items={items}
          groups={groups}
          expandableGroups
          triggerLabel="Sticky accordion"
          triggerIcon={<MapPin className="w-3.5 h-3.5" />}
          placeholder="Search locations…"
          collapsedWidth={170}
          expandedWidth={260}
          panelWidth={300}
          maxMenuHeight={240}
          onSelect={item => setAccordionPick(item.label)}
        />
        <span className="label">pick: {accordionPick}</span>
      </div>
      <div data-testid="sticky-search-browse">
        <span className="label">SearchMenu browse-all — plain headers, every row visible</span>
        <SearchMenu
          items={items}
          groups={groups}
          browseExpanded
          triggerLabel="Sticky browse"
          triggerIcon={<MapPin className="w-3.5 h-3.5" />}
          placeholder="Search locations…"
          collapsedWidth={170}
          expandedWidth={260}
          panelWidth={300}
          maxMenuHeight={240}
          onSelect={item => setBrowsePick(item.label)}
        />
        <span className="label">pick: {browsePick}</span>
      </div>
      <div data-testid="sticky-dropdown-plain">
        <span className="label">DropdownMenu grouped — plain scrolling list</span>
        <DropdownMenu
          open={plainOpen}
          onOpenChange={setPlainOpen}
          width="w-64"
          maxMenuHeight={220}
          trigger={<Button data-testid="sticky-dropdown-trigger">Sticky grouped menu {plainPick ? `— ${plainPick}` : ''}</Button>}
        >
          {STICKY_RECORDS.map(rec => (
            <DropdownItem
              key={rec.id}
              group={rec.group}
              selected={plainPick === rec.label}
              onClick={() => { setPlainPick(rec.label); setPlainOpen(false); }}
            >
              {rec.label}
            </DropdownItem>
          ))}
        </DropdownMenu>
      </div>
      <div data-testid="sticky-dropdown-searchable">
        <span className="label">DropdownMenu searchable — grouped, typed filter</span>
        <DropdownMenu
          open={searchOpen}
          onOpenChange={setSearchOpen}
          width="w-64"
          maxMenuHeight={220}
          searchable
          searchPlaceholder="Search locations or categories…"
          trigger={<Button data-testid="sticky-dropdown-searchable-trigger">Sticky searchable grouped {searchPick ? `— ${searchPick}` : ''}</Button>}
        >
          {STICKY_RECORDS.map(rec => (
            <DropdownItem
              key={rec.id}
              group={rec.group}
              selected={searchPick === rec.label}
              onClick={() => { setSearchPick(rec.label); setSearchOpen(false); }}
            >
              {rec.label}
            </DropdownItem>
          ))}
        </DropdownMenu>
      </div>
      <div data-testid="sticky-dropdown-multi">
        <span className="label">DropdownMenu multi-select — pinned category select-all</span>
        <DropdownMenu
          open={multiOpen}
          onOpenChange={setMultiOpen}
          width="w-64"
          maxMenuHeight={220}
          multiple={{
            selectedIds: selected,
            onCommit: ids => { setSelected(ids); setCommits(n => n + 1); },
            commitLabel: n => `Add ${n} locations`,
          }}
          trigger={<Button data-testid="sticky-dropdown-multi-trigger">Sticky multi group {selected.length ? `— ${selected.length}` : ''}</Button>}
        >
          {STICKY_RECORDS.map(rec => (
            <DropdownItem key={rec.id} itemId={rec.id} group={rec.group} onClick={() => {}}>
              {rec.label}
            </DropdownItem>
          ))}
        </DropdownMenu>
      </div>
      <div data-testid="sticky-dropdown-submenu">
        <span className="label">DropdownSubmenu — grouped submenu cards scroll too</span>
        {/* Explicit cap keeps the 25-row sticky demo scrollable enough to pin
            every category even with the viewport-height default. */}
        <DropdownMenu
          open={submenuOpen}
          onOpenChange={setSubmenuOpen}
          width="w-64"
          maxMenuHeight={160}
          initialHighlightIndex={0}
          trigger={<Button data-testid="sticky-submenu-trigger">Sticky grouped submenu</Button>}
        >
          <DropdownSubmenu id="sticky-locations" label="Grouped locations…" width="w-64" contentClassName="max-h-[24rem]!">
            {STICKY_RECORDS.map(rec => (
              <DropdownItem key={rec.id} group={rec.group} onClick={() => { setPlainPick(rec.label); setSubmenuOpen(false); }}>
                {rec.label}
              </DropdownItem>
            ))}
          </DropdownSubmenu>
          {STICKY_RECORDS.map(rec => (
            <DropdownItem key={rec.id} group={rec.group} onClick={() => { setSubmenuOpen(false); }}>
              {rec.label}
            </DropdownItem>
          ))}
        </DropdownMenu>
      </div>
      <span className="label" data-testid="sticky-headers-status">
        accordion: {accordionPick} · browse: {browsePick} · menu: {plainPick || '—'} · search: {searchPick || '—'} · multi: {selected.length} selected · commits: {commits}
      </span>
    </div>
  );
}

/* ── Morph fields ─────────────────────────────────────────────────────────── */

/** Morph-anchor repro: the three app layouts that move the trigger's left
 *  edge (right-aligned master row, right-aligned dept group, justify-between
 *  empty-state row). Toggle the empty catalogue to match the reported case. */
function SearchMenuMorphDemo() {
  const [empty, setEmpty] = useState(true);
  const [pick, setPick] = useState('—');
  const items = empty ? [] : MORPH_ITEMS;
  const groups = empty ? [] : MORPH_GROUPS;
  const common = {
    items,
    groups,
    onSelect: (item: SearchMenuItem) => setPick(item.label),
    expandableGroups: true as const,
    groupExpandMode: 'single' as const,
    panelWidth: 320,
    placeholder: 'Search locations…',
    emptyHint: 'Try a name, type, address, contact or phone.',
    emptyActions: [{
      label: 'Add new location…',
      icon: <Plus className="w-3.5 h-3.5" />,
      onClick: () => {},
    }],
  };
  return (
    <div className="pg-stack" data-testid="search-menu-morph-demo" style={{ maxWidth: 720 }}>
      <div className="row" style={{ margin: 0 }}>
        <span className="label" style={{ width: 'auto' }}>SearchMenu morph anchor — empty catalogue toggle</span>
        <label className="row" data-testid="morph-empty-toggle" style={{ margin: 0 }}>
          <Checkbox checked={empty} onChange={setEmpty} /> Empty catalogue
        </label>
      </div>
      <div className="flex items-center gap-2 rounded border border-zinc-700 p-2" data-testid="morph-master-row">
        <span className="text-xs">Report to</span>
        <span className="text-[10px] uppercase tracking-wider">All crew</span>
        <div className="ml-auto" data-testid="morph-master-menu">
          <SearchMenu {...common} triggerLabel={pick} triggerIcon={<MapPin className="w-3.5 h-3.5" />} collapsedWidth={224} expandedWidth={280} />
        </div>
      </div>
      <div className="flex items-center gap-2 rounded border border-zinc-700 p-2" data-testid="morph-dept-row">
        <span className="text-xs">Report to</span>
        <div className="ml-auto flex items-center gap-1.5" data-testid="morph-dept-menu">
          <SearchMenu {...common} triggerLabel={pick} triggerIcon={<MapPin className="w-3.5 h-3.5" />} collapsedWidth={176} expandedWidth={240} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 rounded border border-zinc-700 p-2" data-testid="morph-add-row">
        <span className="text-xs">No locations on this day.</span>
        <div data-testid="morph-add-menu">
          <SearchMenu {...common} triggerLabel="Add location" triggerIcon={<Plus className="w-3.5 h-3.5" />} collapsedWidth={140} expandedWidth={280} />
        </div>
      </div>
      <span className="label" data-testid="morph-status">pick: {pick} · {empty ? 'empty' : `${MORPH_ITEMS.length} records`}</span>
    </div>
  );
}

function MorphActionFieldDemo() {
  const [role, setRole] = useState('');
  const [roles, setRoles] = useState<string[]>([]);
  const [location, setLocation] = useState('');
  const [plain, setPlain] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [mapDraft, setMapDraft] = useState('');
  const mapAction: MorphFieldAction = {
    key: 'map',
    label: 'Pick on map',
    icon: <MapPin className="w-3.5 h-3.5" />,
    keepOpen: true,
    onClick: value => setMapDraft(value),
  };
  return (
    <div className="pg-stack" data-testid="morph-action-demo" style={{ maxWidth: 720 }}>
      <div className="flex items-center gap-3 rounded border border-zinc-700 p-2" data-testid="morph-action-role">
        <span className="text-xs">Crew</span>
        <div className="ml-auto">
          <MorphActionField
            triggerLabel="Add role"
            placeholder="Role name…"
            value={role}
            onChange={setRole}
            onSubmit={value => { setRoles(prev => [...prev, value]); setSubmitted(value); }}
            onCancel={() => {}}
            collapsedWidth={110}
            expandedWidth={280}
            fieldIcon={<Plus className="w-3.5 h-3.5" />}
            theme="light"
          />
        </div>
      </div>
      <div className="flex items-center gap-3 rounded border border-zinc-700 p-2" data-testid="morph-action-location">
        <span className="text-xs">Location</span>
        <div className="ml-auto">
          <MorphActionField
            triggerLabel="Add location"
            placeholder="Location name…"
            value={location}
            onChange={setLocation}
            onSubmit={value => setSubmitted(value)}
            onCancel={() => {}}
            actions={[mapAction]}
            collapsedWidth={140}
            expandedWidth={300}
            fieldIcon={<MapPin className="w-3.5 h-3.5" />}
            theme="light"
          />
        </div>
      </div>
      <div className="flex items-center gap-3 rounded border border-zinc-700 p-2" data-testid="morph-action-plain">
        <span className="text-xs">Plain field</span>
        <div className="ml-auto">
          <MorphActionField
            triggerLabel="Add note"
            placeholder="Note…"
            value={plain}
            onChange={setPlain}
            onSubmit={value => setSubmitted(value)}
            onCancel={() => {}}
            collapsedWidth={100}
            expandedWidth={260}
            theme="light"
          />
        </div>
      </div>
      <span className="label" data-testid="morph-action-status">
        roles: {roles.join(', ') || '—'} · last: {submitted || '—'} · map: {mapDraft || '—'}
      </span>
    </div>
  );
}

export function SearchSection() {
  return (
    <>
      <DemoCard
        wide
        label="SearchMenu — every mode"
        hint="Inline textbox, expandable button→field, browse-all, flat value picker (60 rows, opens on the current value), filter morph and the group accordion. Status readouts sit beside each surface."
      >
        <DeepSearchDemo />
      </DemoCard>
      <DemoCard label="In-panel search" hint="The search box is pinned above the list; typing filters rows and group labels.">
        <SearchableMenuDemo />
      </DemoCard>
      <DemoCard label="Grouped menus" hint="Category headers follow the visible rows; plain menus group too.">
        <GroupedSearchableMenuDemo />
      </DemoCard>
      <DemoCard
        wide
        label="Sticky category headers — long grouped lists"
        hint="Scroll any of these long grouped lists: the category header pins to the top of the panel with a subtle elevation shadow (only the active pinned header lifts) and the next category takes over as it reaches the top. Browse-all shows plain headers immediately; expand categories in the accordion (several can stay open). Scrolling pins the category header in the dropdowns too — plain, searchable, multi-select (the pinned group's select-all stays clickable) and the submenu card. Keyboard arrows still walk rows in logical order and reveal clear of a pinned header."
      >
        <StickyHeadersDemo />
      </DemoCard>
      <DemoCard
        label="Multiple — draft + hero"
        hint="Records toggle and the panel stays open; categories still expand and their check selects the group's visible rows. The footer hero commits; search to see the hidden-by-filter note. Toggle Checkbox / Check icon to compare the row indicator."
      >
        <MultipleSearchDemo />
      </DemoCard>
      <DemoCard
        wide
        label="PickerField — the value picker"
        hint="The EntityDropdown replacement: chip / inline / wrap / morph faces; cast ids → names, name-keyed props, grouped locations; typed create; async; names/chips/count triggers. Escape cancels, blur/Tab commits."
      >
        <PickerFieldDemo />
      </DemoCard>
      <DemoCard
        wide
        label="Record edit — shared-definition lane (RM-449)"
        hint="PickerField opt-in editRecord: hover/keyboard highlights reveal the neutral info lane; opening the editor suspends blur/close commits, never toggles the row, and rebases a rename by stable ID while keeping the draft and live query."
      >
        <RecordEditDemo />
      </DemoCard>
      <DemoCard
        wide
        label="Accordion preview — indented items + open on value"
        hint="Category items sit a small step right of their opener, and category headers pin while you scroll. Both pickers hold deep values: opening one expands the category holding the selection and scrolls straight to it (single and multi)."
      >
        <AccordionPreview />
      </DemoCard>
      <DemoCard label="Trigger-as-search" hint="The trigger field itself is the search box (combobox); focus stays in the field.">
        <SearchableTriggerDemo />
      </DemoCard>
      <DemoCard wide label="Morph anchor" hint="The panel must open at its FINAL position while the trigger width animates. Toggle the empty catalogue to reproduce each app row.">
        <SearchMenuMorphDemo />
      </DemoCard>
      <DemoCard wide label="Create / rename field" hint="MorphActionField: a button morphs into a text field with inline actions; Enter submits, Escape cancels.">
        <MorphActionFieldDemo />
      </DemoCard>
    </>
  );
}
