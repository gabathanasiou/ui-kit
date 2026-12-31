import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button, DROPDOWN_MAX_HEIGHT, useDropdownPosition, useOverlayMorph } from '../../../src/index';
import { MENU_ITEMS } from '../demoData';
import { DemoCard } from '../shell/chrome';

/* useOverlayMorph clone panels — the app's DropdownPanel pattern. */

function PanelDemo() {
  /* The app's DropdownPanel pattern: a conditional panel + the shared
     positioner (visual-viewport flip/shift/size) + the morph controller with
     cloneOnUnmount. The close plays on a pinned clone.

     The panel mounts hidden at its initial position state (0,0) and the shared
     engine moves it to the anchor's real spot — the close clone must pin the
     POSITIONED rect, never that first paint. */
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('—');
  const [pos, setPos] = useState({
    top: 0,
    left: 0,
    maxH: DROPDOWN_MAX_HEIGHT,
    side: 'bottom' as 'top' | 'bottom',
    ready: false,
  });
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const anchor = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }, []);
  const setPanelRef = useOverlayMorph({
    visible: true,
    morph: true,
    ref: panelRef,
    anchor,
    cloneOnUnmount: true,
  });
  useDropdownPosition({
    anchorRef: triggerRef,
    panelRef,
    open,
    maxHeight: 240,
    gap: 6,
    onPosition: setPos,
  });
  useEffect(() => {
    if (open) return;
    setPos(prev => (prev.ready || prev.top || prev.left || prev.maxH !== DROPDOWN_MAX_HEIGHT
      ? { top: 0, left: 0, maxH: DROPDOWN_MAX_HEIGHT, side: 'bottom', ready: false }
      : prev));
  }, [open]);
  useEffect(() => {
    if (!open || !pos.ready) return;
    itemRefs.current[0]?.focus({ preventScroll: true });
  }, [open, pos.ready]);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, [open]);

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const items = itemRefs.current.filter((el): el is HTMLButtonElement => !!el);
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    const next = e.key === 'Home'
      ? 0
      : e.key === 'End'
        ? items.length - 1
        : e.key === 'ArrowDown'
          ? (current + 1) % items.length
          : (current - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div className="row" data-testid="panel-demo">
      <Button
        ref={triggerRef}
        data-testid="panel-trigger"
        variant="outline"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
      >
        Panel trigger
      </Button>
      <span className="label" style={{ width: 'auto' }}>picked: {picked}</span>
      {open && (
        <div
          ref={setPanelRef}
          data-testid="panel"
          role="menu"
          aria-label="Panel actions"
          onKeyDown={onPanelKeyDown}
          data-side={pos.side}
          className="flex flex-col gap-0.5 overflow-y-auto rounded-lg border border-[color:var(--ui-menu-border)] bg-[var(--ui-menu-bg)] p-1.5 text-[color:var(--ui-text)] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.45)] backdrop-blur"
          style={{
            position: 'fixed',
            left: pos.left,
            top: pos.top,
            width: 220,
            maxHeight: pos.maxH,
            zIndex: 10000,
            visibility: pos.ready ? 'visible' : 'hidden',
          }}
        >
          {MENU_ITEMS.map((it, i) => (
            <button
              key={it}
              ref={el => { itemRefs.current[i] = el; }}
              type="button"
              role="menuitem"
              className="ui-focus-fill w-full cursor-pointer rounded-md px-2 py-1.5 text-left text-xs text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-item-hover-text)]"
              onClick={() => { setPicked(it); setOpen(false); triggerRef.current?.focus(); }}
            >
              {it}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function PanelsSection() {
  return (
    <DemoCard
      wide
      label="Clone-on-unmount panel"
      className="pg-card--debug"
    >
      <PanelDemo />
    </DemoCard>
  );
}
