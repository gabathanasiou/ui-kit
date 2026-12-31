import React, { useCallback, useMemo, useState } from 'react';
import { Plus, Undo2 } from 'lucide-react';
import { Button, Checkbox, NumberInput, PickerField, Seg } from '../../src/index';
import {
  GlideSheet,
  GlideTableSection,
  seededTextCell,
  useGlideTheme,
  type GlideSheetApi,
  type GlideSheetColumn,
  type GlideSheetEdit,
} from '../../src/glide';
import { LOCATIONS } from './demoData';

/**
 * Table outline — the opt-in native Glide outer border, styled live.
 * Fringes stays a bare GlideSheet (native canvas `tableOutline`); Accounts
 * uses the embedded GlideTableSection (header + grid + footer under one
 * section outline, no native stroke on the inner sheet).
 */

type GlideOutlineStyle = 'solid' | 'dashed' | 'dotted';

const STROKE_OPTIONS = [
  { v: 'solid', l: 'Solid' },
  { v: 'dashed', l: 'Dashed' },
  { v: 'dotted', l: 'Dotted' },
];

/* ── Fringes: one compact editable row ──────────────────────────────────── */

const FRINGE_COLUMNS: GlideSheetColumn[] = [
  { key: 'name', label: 'Name', width: 190 },
  { key: 'rate', label: 'Rate', width: 78, align: 'right' },
  { key: 'amount', label: 'Amount', width: 92, align: 'right' },
];

const FRINGE_EDITABLE = new Set(['name', 'rate', 'amount']);

interface Fringe {
  id: string;
  name: string;
  rate: string;
  amount: string;
}

const INITIAL_FRINGES: Fringe[] = [
  { id: 'fringe-1', name: 'Holiday pay', rate: '10%', amount: '£65' },
  { id: 'fringe-2', name: 'Employer NI', rate: '8%', amount: '£52' },
];

/* ── Accounts: a scrollable multi-row editable sheet ────────────────────── */

const ACCOUNT_COLUMNS: GlideSheetColumn[] = [
  { key: 'account', label: 'Account', width: 190 },
  { key: 'number', label: 'Number', width: 86, align: 'right' },
  { key: 'cost', label: 'Cost', width: 100, align: 'right' },
];

const ACCOUNT_EDITABLE = new Set(['account', 'number', 'cost']);

interface Account {
  id: string;
  account: string;
  number: string;
  cost: string;
}

const REPORT_TO_ITEMS = LOCATIONS.map(l => ({ id: l.name, label: l.name, group: l.group }));
const PRECALL_ITEMS = ['06:30', '07:00', '07:30', '08:00', '08:30', '09:00'].map(t => ({ id: t, label: t }));

let accountSeq = 0;

const INITIAL_ACCOUNTS: Account[] = [
  { id: 'acc-01', account: 'Camera crew', number: '5000', cost: '£18,400' },
  { id: 'acc-02', account: 'Grip & electric', number: '5100', cost: '£9,650' },
  { id: 'acc-03', account: 'Art department', number: '5200', cost: '£7,200' },
  { id: 'acc-04', account: 'Location fees', number: '5300', cost: '£4,800' },
  { id: 'acc-05', account: 'Transport', number: '5400', cost: '£2,150' },
  { id: 'acc-06', account: 'Catering', number: '5500', cost: '£3,420' },
  { id: 'acc-07', account: 'Post production', number: '5600', cost: '£11,900' },
  { id: 'acc-08', account: 'Contingency', number: '5700', cost: '£5,000' },
  { id: 'acc-09', account: 'Insurance', number: '5800', cost: '£1,850' },
  { id: 'acc-10', account: 'Equipment hire', number: '5900', cost: '£6,300' },
];

const editableCell = (col: GlideSheetColumn, row: Record<string, string>) =>
  seededTextCell(row[col.key] ?? '', {
    displayData: row[col.key] || '—',
    align: col.align,
  });

const MICRO_LABEL = 'whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.08em] text-[color:var(--ui-text-faint)]';

/* The playground demo */
export const TableOutlineDemo: React.FC = () => {
  const { theme } = useGlideTheme(12);
  const [enabled, setEnabled] = useState(true);
  const [color, setColor] = useState<string | null>(null);
  const [width, setWidth] = useState(1);
  const [radius, setRadius] = useState(8);
  const [stroke, setStroke] = useState<GlideOutlineStyle>('solid');
  const [fringes, setFringes] = useState<Fringe[]>(INITIAL_FRINGES);
  const [accounts, setAccounts] = useState<Account[]>(INITIAL_ACCOUNTS);
  const [accountsHistory, setAccountsHistory] = useState<Account[][]>([]);
  const [accountsStatus, setAccountsStatus] = useState('10 accounts');
  const [accountsOn, setAccountsOn] = useState(true);
  const [reportTo, setReportTo] = useState<string[]>(['Unit base — Lot 4']);
  const [precall, setPrecall] = useState<string[]>(['07:30']);
  const accountsApi = React.useRef<GlideSheetApi | null>(null);

  const fringeRows = useMemo<Record<string, string>[]>(
    () => fringes.map(({ id, name, rate, amount }) => ({ id, name, rate, amount })),
    [fringes],
  );

  const accountRows = useMemo<Record<string, string>[]>(
    () => accounts.map(({ id, account, number, cost }) => ({ id, account, number, cost })),
    [accounts],
  );

  const onFringeCommit = useCallback((edits: GlideSheetEdit[]) => {
    if (edits.length === 0) return;
    setFringes(prev => {
      const next = prev.map(row => ({ ...row }));
      for (const edit of edits) {
        const target = next[edit.row];
        if (!target) continue;
        if (edit.colKey === 'name') target.name = edit.value;
        else if (edit.colKey === 'rate') target.rate = edit.value;
        else if (edit.colKey === 'amount') target.amount = edit.value;
      }
      return next;
    });
  }, []);

  const commitAccounts = useCallback((next: Account[], nextStatus: string) => {
    setAccountsHistory(h => [...h.slice(-19), accounts]);
    setAccounts(next);
    setAccountsStatus(nextStatus);
  }, [accounts]);

  const onAccountCommit = useCallback((edits: GlideSheetEdit[]) => {
    if (edits.length === 0) return;
    const next = accounts.map(row => ({ ...row }));
    let changed = 0;
    for (const edit of edits) {
      const target = next[edit.row];
      if (!target) continue;
      if (edit.colKey === 'account') { target.account = edit.value; changed++; }
      else if (edit.colKey === 'number') { target.number = edit.value; changed++; }
      else if (edit.colKey === 'cost') { target.cost = edit.value; changed++; }
    }
    if (changed === 0) return;
    commitAccounts(next, `${changed} edit${changed === 1 ? '' : 's'} · ${next.length} accounts`);
  }, [accounts, commitAccounts]);

  const addAccount = useCallback(() => {
    const rowIndex = accounts.length;
    const next = [...accounts, {
      id: `acc-new-${++accountSeq}`,
      account: 'New account',
      number: '',
      cost: '',
    }];
    commitAccounts(next, `Added account · ${next.length} accounts`);
    requestAnimationFrame(() => accountsApi.current?.selectCell(rowIndex, 'account'));
  }, [accounts, commitAccounts]);

  const undoAccounts = useCallback(() => {
    if (accountsHistory.length === 0) return;
    const previous = accountsHistory[accountsHistory.length - 1];
    setAccountsHistory(accountsHistory.slice(0, -1));
    setAccounts(previous);
    setAccountsStatus(`Undid · ${previous.length} accounts`);
  }, [accountsHistory]);

  const getFringeCell = useCallback(
    (col: GlideSheetColumn, row: Record<string, string>) => editableCell(col, row),
    [],
  );
  const getAccountCell = useCallback(
    (col: GlideSheetColumn, row: Record<string, string>) => editableCell(col, row),
    [],
  );

  const outlineColor = color ?? theme.borderColor;
  const tableOutline = enabled
    ? { color: outlineColor, width, radius, style: stroke }
    : undefined;

  return (
    <div
      className="pg-stack"
      data-testid="glide-table-outline-demo"
      data-outline={enabled ? 'on' : 'off'}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Checkbox
          variant="plain"
          label="Outline"
          checked={enabled}
          onChange={setEnabled}
        />
        <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${enabled ? '' : 'opacity-50'}`}>
          <span className="inline-flex items-center gap-1.5">
            <span className={MICRO_LABEL}>Color</span>
            <input
              type="color"
              aria-label="Outline color"
              data-testid="glide-outline-color"
              value={outlineColor}
              disabled={!enabled}
              onChange={e => setColor(e.target.value)}
              className="h-7 w-8 cursor-pointer rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-transparent p-0.5 disabled:cursor-not-allowed"
            />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className={MICRO_LABEL}>Width</span>
            <NumberInput
              value={width}
              min={1}
              max={6}
              fallback={1}
              step={1}
              disabled={!enabled}
              onCommit={setWidth}
              ariaLabel="Outline width"
            />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className={MICRO_LABEL}>Radius</span>
            <NumberInput
              value={radius}
              min={0}
              max={16}
              fallback={8}
              step={1}
              disabled={!enabled}
              onCommit={setRadius}
              ariaLabel="Outline radius"
            />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className={MICRO_LABEL}>Style</span>
            <Seg
              dense
              value={stroke}
              options={STROKE_OPTIONS}
              onChange={v => setStroke(v as GlideOutlineStyle)}
              disabled={!enabled}
              ariaLabel="Outline style"
            />
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: 12,
          alignItems: 'start',
          paddingInline: 6,
        }}
      >
        <div style={{ minWidth: 0 }} data-testid="glide-outline-fringes">
          <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[color:var(--ui-text-faint)]">
            Fringes
          </div>
          <GlideSheet
            tableOutline={tableOutline}
            dataAttr="data-glide-outline-fringes"
            columns={FRINGE_COLUMNS}
            rows={fringeRows}
            getCellContent={getFringeCell}
            onCommit={onFringeCommit}
            editableKeys={FRINGE_EDITABLE}
            selectionKey="pg:glide:outline-fringes"
            baseRowHeight={30}
            baseHeaderHeight={30}
            fontSize={12}
          />
        </div>

        <div style={{ minWidth: 0 }}>
          <GlideTableSection
            testId="glide-outline-accounts"
            tableOutline={enabled ? tableOutline : null}
            header={{
              start: (
                <Checkbox
                  variant="plain"
                  checked={accountsOn}
                  onChange={setAccountsOn}
                  label={<span className="text-[11px] font-semibold text-[color:var(--ui-text)]">Accounts</span>}
                />
              ),
              end: (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className={MICRO_LABEL}>Report to</span>
                    <PickerField
                      appearance="chip"
                      mode="single"
                      values={reportTo}
                      onChange={setReportTo}
                      items={REPORT_TO_ITEMS}
                      placeholder="Select…"
                      panelWidth={260}
                      className="w-[154px]"
                    />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className={MICRO_LABEL}>Pre-call</span>
                    <PickerField
                      appearance="chip"
                      mode="single"
                      values={precall}
                      onChange={setPrecall}
                      items={PRECALL_ITEMS}
                      placeholder="Time"
                      panelWidth={120}
                      className="w-[96px]"
                    />
                  </span>
                </>
              ),
            }}
            footer={{
              start: (
                <Button
                  variant="subtle"
                  onClick={addAccount}
                  disabled={!accountsOn}
                  data-testid="glide-outline-add-account"
                >
                  <Plus className="w-3 h-3" /> Add account
                </Button>
              ),
              end: (
                <>
                  <span
                    className="text-[11px] text-[color:var(--ui-text-faint)]"
                    data-testid="glide-outline-status"
                  >
                    {accountsStatus}
                  </span>
                  <Button
                    variant="subtle"
                    onClick={undoAccounts}
                    disabled={!accountsOn || accountsHistory.length === 0}
                    data-testid="glide-outline-undo"
                  >
                    <Undo2 className="w-3 h-3" /> Undo
                  </Button>
                </>
              ),
            }}
          >
            <GlideSheet
              apiRef={accountsApi}
              dataAttr="data-glide-outline-accounts"
              columns={ACCOUNT_COLUMNS}
              rows={accountRows}
              getCellContent={getAccountCell}
              onCommit={onAccountCommit}
              editableKeys={ACCOUNT_EDITABLE}
              readOnly={!accountsOn}
                selectionKey="pg:glide:outline-accounts"
              baseRowHeight={30}
              baseHeaderHeight={30}
              fontSize={12}
              visibleRows={5}
            />
          </GlideTableSection>
        </div>
      </div>
    </div>
  );
};
