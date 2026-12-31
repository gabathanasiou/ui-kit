"use client";
import React, { useState } from 'react';
import { ChevronDown, Check, Underline as UnderlineIcon, Strikethrough, Link as LinkIcon, RemoveFormatting } from 'lucide-react';
import DropdownMenu from './DropdownMenu';
import DropdownItem from './DropdownItem';
import Button from './Button';
import { TB_DIVIDER, TB_INPUT, TB_PICKER, useToolbarChrome } from './EditorChrome';
import { useCoarseTokens } from './coarseTokens';
import { useCoarseItemTap } from './coarseItemTap';
import { Tooltip } from './Tooltip';
import { useKitTheme, menuThemeOf } from './ThemeScope';
import { isImeConfirm } from './ime';
import type { RichTextEditorHandle, RichTextState } from './RichTextEditor';

/** Raw toolbar button with the shared coarse tap contract (pointerup
 *  activation); used by the font trigger and the colour swatches. */
function TapButton({
  disabled, onClick, onPointerDown, onPointerUp, onPointerCancel, type = 'button', children, ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const tap = useCoarseItemTap(() => {}, !!disabled);
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onPointerDown={e => { tap.onPointerDown(e); onPointerDown?.(e); }}
      onPointerUp={e => { tap.onPointerUp(e); onPointerUp?.(e); }}
      onPointerCancel={e => { tap.onPointerCancel(); onPointerCancel?.(e); }}
    >
      {children}
    </button>
  );
}

// ---- rich-text formatting toolbar (selection-aware, via the editor ref) --------

export const FONTS = ['Helvetica', 'Arial', 'Times New Roman', 'Georgia', 'Courier New'];

// Palette WITHOUT black: default ink is black in print/preview, so the first
// entry is a "Default" (no color) swatch — unset text renders light in the
// dark editor and falls back to black ink on paper.
const RT_COLORS = ['#b91c1c', '#b45309', '#15803d', '#1d4ed8', '#7c3aed', '#6b7280'];

/** "Default" swatch glyph — circle with a diagonal slash (no color). */
const NoColorDot: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = 'w-3 h-3', style }) => (
  <span className={`${className} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`} style={style}>
    <span className="absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" />
  </span>
);

// ---- font picker (custom dropdown, options styled in their own typeface) ------

export const FontMenu: React.FC<{ value: string; disabled: boolean; onChange: (f: string) => void; mixed?: boolean }> = ({ value, disabled, onChange, mixed }) => {
  const [open, setOpen] = useState(false);
  const kitTheme = useKitTheme();
  const mode = kitTheme?.mode ?? 'dark';
  const theme = menuThemeOf(kitTheme);
  const { toolbar } = useCoarseTokens();
  return (
    <DropdownMenu
      open={open}
      onOpenChange={setOpen}
      theme={theme}
      width="w-44"
      trigger={
        <TapButton
          disabled={disabled}
          className={`${TB_PICKER} w-28 justify-between`}
          style={{ height: toolbar.pickerHeight, padding: `0 ${toolbar.pickerPx}px`, fontSize: toolbar.pickerFs, gap: toolbar.pickerGap }}
        >
          {mixed
            ? <span className="truncate italic text-[color:var(--ui-text-faint)]">Mixed</span>
            : <span className="truncate" style={{ fontFamily: value || 'Helvetica' }}>{value || 'Helvetica'}</span>}
          <ChevronDown className="w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" style={{ width: toolbar.glyph, height: toolbar.glyph }} />
        </TapButton>
      }
    >
      {FONTS.map(f => (
        <DropdownItem key={f} onClick={() => { onChange(f); setOpen(false); }} icon={!mixed && f === value ? <Check className="w-3.5 h-3.5" /> : undefined}>
          <span style={{ fontFamily: f }}>{f}</span>
        </DropdownItem>
      ))}
    </DropdownMenu>
  );
};

// ---- link menu: apply/remove a hyperlink to the selection ----------------------
const LinkMenu: React.FC<{ editorRef: React.RefObject<RichTextEditorHandle | null>; disabled: boolean; active: boolean }> = ({ editorRef, disabled, active }) => {
  const [open, setOpen] = useState(false);
  const chrome = useToolbarChrome();
  const { toolbar } = useCoarseTokens();
  const kitTheme = useKitTheme();
  const mode = kitTheme?.mode ?? 'dark';
  const theme = menuThemeOf(kitTheme);
  const [url, setUrl] = useState('');
  const apply = () => {
    const trimmed = url.trim();
    if (trimmed) {
      editorRef.current?.exec('link', trimmed);
      setOpen(false);
    }
  };
  return (
    <DropdownMenu
      open={open}
      onOpenChange={setOpen}
      theme={theme}
      width="w-64"
      trigger={
        <Button
          theme={mode}
          active={active}
          disabled={disabled}
          onMouseDown={e => e.preventDefault()}
          style={{ ...chrome.toggle, padding: 0 }}
          className="justify-center"
          title="Link"
          aria-label="Link"
        >
          <LinkIcon className="w-3 h-3" style={{ width: toolbar.glyph, height: toolbar.glyph }} />
        </Button>
      }
    >
      <div className="p-2 flex flex-col gap-2">
        <input
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="https://…"
          autoFocus
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (isImeConfirm(e)) return; apply(); } }}
          style={chrome.input} className={TB_INPUT + ' w-full ui-touch-editable'}
        />
        <div className="flex items-center gap-2">
          <Button theme={mode} onClick={apply} style={chrome.control} disabled={!url.trim()}>
            Apply
          </Button>
          <Button
            theme={mode}
            onClick={() => { editorRef.current?.exec('unlink'); setOpen(false); }}
            style={chrome.control}
          >
            Remove
          </Button>
        </div>
      </div>
    </DropdownMenu>
  );
};

export interface FormatToolbarProps {
  editorRef: React.RefObject<RichTextEditorHandle | null>;
  disabled: boolean;
  /** Formatting at the caret/selection — lights the toggles up (Word-style). */
  active?: RichTextState;
  /** Axes pinned by a named style (whole-block) — button renders lit-but-dimmed
   *  with the given tooltip. Undefined = free. */
  lockedFormatting?: { bold?: string; italic?: string };
  /** Extra controls appended after the divider (e.g. an attribute picker). */
  trailing?: React.ReactNode;
  /** Optional contextual font family picker (selection-level run override).
   *  The consumer owns the value (falling back to its object default); the
   *  toolbar only renders the control and reports the picked family. */
  font?: { value: string; onChange: (family: string) => void; mixed?: boolean };
  /** Size control slot (the consumer's own number input — the app uses its
   *  LiveNumberInput recipe). Rendered after the font picker. */
  fontSizeSlot?: React.ReactNode;
  /** Show the clear-formatting action (unsets every inline mark). */
  showClearFormatting?: boolean;
  /** Draw dividers between the clusters (default true). The docked inspector
   *  column passes false: its bar WRAPS, and a divider left stranded at a
   *  wrapped line end reads as junk — clusters are separated by gap there. */
  dividers?: boolean;
}

export const FormatToolbar: React.FC<FormatToolbarProps> = ({ editorRef, disabled, active, lockedFormatting, trailing, font, fontSizeSlot, showClearFormatting, dividers = true }) => {
  const [colorOpen, setColorOpen] = useState(false);
  const run = (cmd: string, value?: string) => editorRef.current?.exec(cmd, value);
  const chrome = useToolbarChrome();
  const tokens = useCoarseTokens();
  const { toolbar, formatSwatch, formatSwatchGlyph } = tokens;
  const kitTheme = useKitTheme();
  const mode = kitTheme?.mode ?? 'dark';
  const theme = menuThemeOf(kitTheme);
  const locked = (axis: 'bold' | 'italic') => !!lockedFormatting?.[axis];
  // The bar WRAPS when its surface is narrower than the controls (the docked
  // inspector column) — never clips. Related controls travel as one
  // unbreakable cluster (marks · link · color · font/size · trailing), so a
  // line break only ever lands between clusters. `dividers=false` drops the
  // separators for a wrapping surface (nothing can strand at a line end).
  const cluster = 'flex items-center gap-1 shrink-0';
  const glyphStyle = { width: toolbar.glyph, height: toolbar.glyph };
  const dividerStyle = { height: toolbar.dividerH, marginLeft: toolbar.dividerMargin, marginRight: toolbar.dividerMargin };
  const sep = dividers ? <div className={TB_DIVIDER} style={dividerStyle} /> : null;
  return (
    <div className={`flex flex-wrap items-center ${dividers ? 'gap-x-1' : 'gap-x-2'} gap-y-1.5`}>
      <div className={cluster}>
        <Tooltip content={lockedFormatting?.bold || 'Bold'}>
          <Button theme={mode} aria-label="Bold" active={(active?.bold ?? false) || locked('bold')} disabled={disabled || locked('bold')} onMouseDown={e => e.preventDefault()} onClick={() => run('bold')} style={{ ...chrome.toggle, padding: 0 }} className="justify-center font-bold">B</Button>
        </Tooltip>
        <Tooltip content={lockedFormatting?.italic || 'Italic'}>
          <Button theme={mode} aria-label="Italic" active={(active?.italic ?? false) || locked('italic')} disabled={disabled || locked('italic')} onMouseDown={e => e.preventDefault()} onClick={() => run('italic')} style={{ ...chrome.toggle, padding: 0 }} className="justify-center italic">I</Button>
        </Tooltip>
        <Tooltip content="Underline">
          <Button theme={mode} aria-label="Underline" active={active?.underline ?? false} disabled={disabled} onMouseDown={e => e.preventDefault()} onClick={() => run('underline')} style={{ ...chrome.toggle, padding: 0 }} className="justify-center"><UnderlineIcon className="w-3 h-3" style={glyphStyle} /></Button>
        </Tooltip>
        <Tooltip content="Strikethrough">
          <Button theme={mode} aria-label="Strikethrough" active={active?.strike ?? false} disabled={disabled} onMouseDown={e => e.preventDefault()} onClick={() => run('strikeThrough')} style={{ ...chrome.toggle, padding: 0 }} className="justify-center"><Strikethrough className="w-3 h-3" style={glyphStyle} /></Button>
        </Tooltip>
      </div>
      {sep}
      <div className={cluster}>
        <LinkMenu editorRef={editorRef} disabled={disabled} active={active?.link ?? false} />
      </div>
      {sep}
      <div className={cluster}>
        <DropdownMenu
          open={colorOpen}
          onOpenChange={setColorOpen}
          theme={theme}
          width="w-36"
          trigger={
            <Button theme={mode} disabled={disabled} style={chrome.control} className="justify-between min-w-0" title="Text color">
              {active?.color
                ? <span className="w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0" style={{ ...glyphStyle, background: active.color }} />
                : <NoColorDot style={glyphStyle} />}
              <ChevronDown className="w-3 h-3 text-[color:var(--ui-text-faint)]" style={glyphStyle} />
            </Button>
          }
        >
          <div className="grid grid-cols-4 gap-1 p-2">
            <TapButton
              onClick={() => { run('unsetColor'); setColorOpen(false); }}
              className={`rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${!active?.color ? 'ring-2 ring-[var(--ui-check-ring)]' : ''}`}
              style={{ width: formatSwatch, height: formatSwatch }}
              title="Default (black ink)"
            >
              <NoColorDot className="" style={{ width: formatSwatchGlyph, height: formatSwatchGlyph }} />
            </TapButton>
            {RT_COLORS.map(c => (
              <TapButton
                key={c}
                onClick={() => { run('foreColor', c); setColorOpen(false); }}
                className={`rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${c === active?.color ? 'ring-2 ring-[var(--ui-check-ring)]' : ''}`}
                style={{ width: formatSwatch, height: formatSwatch, background: c }}
                title={c}
              />
            ))}
          </div>
        </DropdownMenu>
      </div>
      {(font || fontSizeSlot || showClearFormatting) && (
        <>
          {sep}
          {/* Font picker + size/clear are one GROUP with two atomic sub-groups:
              at extremely narrow surfaces the size/clear pair drops below the
              font picker instead of overflowing the panel. */}
          <div className="flex min-w-0 flex-wrap items-center gap-1">
            {font && <FontMenu value={font.value || 'Helvetica'} mixed={font.mixed} disabled={disabled} onChange={font.onChange} />}
            <div className="flex shrink-0 items-center gap-1">
              {fontSizeSlot}
              {showClearFormatting && (
                <Tooltip content="Clear formatting">
                  <Button
                    theme={mode}
                    aria-label="Clear formatting"
                    disabled={disabled}
                    onMouseDown={e => e.preventDefault()}
                    onClick={() => run('clearFormatting')}
                    style={{ ...chrome.toggle, padding: 0 }}
                    className="justify-center"
                  >
                    <RemoveFormatting className="w-3 h-3" style={glyphStyle} />
                  </Button>
                </Tooltip>
              )}
            </div>
          </div>
        </>
      )}
      {trailing && (
        <>
          {sep}
          <div className={cluster}>{trailing}</div>
        </>
      )}
    </div>
  );
};
