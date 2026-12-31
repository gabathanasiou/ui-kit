// @vitest-environment jsdom
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  glideCellActionLabels,
  resolveGlideActionKey,
  withGlideActionFocus,
} from '../glide/actionFocus';
import { useGlideCellActionFocus, type GlideCellActionFocusController, type UseGlideCellActionFocusOptions } from '../glide/useGlideCellActionFocus';
import {
  kitActionFieldCell,
  kitGlyphCell,
  kitGlyphGroupCell,
  wrapGlyphGroupActivation,
} from '../glide/controls';

const groupCell = () => kitGlyphGroupCell({
  lane: 'full',
  buttons: [
    { icon: 'plus', label: 'Add scene' },
    { icon: 'trash', label: 'Remove scene' },
  ],
});

describe('painted cell action labels + focus stamping', () => {
  it('reads ordered labels for action-only glyph cells and excludes action-field/data-bearing cells', () => {
    expect(glideCellActionLabels(groupCell())).toEqual(['Add scene', 'Remove scene']);
    expect(glideCellActionLabels(kitGlyphCell({ icon: 'trash', label: 'Remove row' }))).toEqual(['Remove row']);
    // Action-only app glyph controls publishing labels still work (glideRole action, no data).
    expect(glideCellActionLabels({
      glideRole: 'action',
      glideActionLabels: ['Row info'],
      data: { kind: 'lemon-info', label: 'Row info' },
    })).toEqual(['Row info']);
    // Data-bearing action lanes never join the keyboard action model.
    const field = kitActionFieldCell({
      value: 'Line',
      action: { icon: 'info', label: 'Line details' },
    });
    expect(glideCellActionLabels(field)).toEqual([]);
    expect(glideCellActionLabels(kitActionFieldCell({ value: 'Plain' }))).toEqual([]);
    expect(glideCellActionLabels(kitActionFieldCell({
      value: '18',
      role: 'action',
      action: { icon: 'info', label: 'Link details' },
    }))).toEqual([]);
    expect(glideCellActionLabels({
      glideRole: 'action',
      glideActionLabels: ['Open'],
      data: { kind: 'lemon-multi-action-field', value: '18', actions: [{ label: 'Open' }] },
    })).toEqual([]);
    expect(glideCellActionLabels({
      glideRole: 'editable',
      glideActionLabels: ['Open'],
      data: { kind: 'lemon-multi-action-field', value: '' },
    })).toEqual([]);
    expect(glideCellActionLabels({ kind: 'text', data: 'not a control' })).toEqual([]);
  });

  it('returns no actions for inert cells even when they are painted controls', () => {
    const inert = { ...groupCell(), selectable: false };
    expect(glideCellActionLabels(inert)).toEqual([]);
    const inertGlyph = { ...kitGlyphCell({ icon: 'trash', label: 'Remove' }), selectable: false };
    expect(glideCellActionLabels(inertGlyph)).toEqual([]);
  });

  it('stamps the active action for paint + ARIA without mutating the source cell', () => {
    const cell = groupCell();
    const focused = withGlideActionFocus(cell, { activeIndex: 1, focused: true });
    expect((focused as any).data.actionFocus).toEqual({ activeIndex: 1, focused: true });
    expect((focused as any).glideActionLabel).toBe('Remove scene (2 of 2)');
    expect((cell as any).data.actionFocus).toBeUndefined();
    expect((cell as any).glideActionLabel).toBeUndefined();
    expect(focused.data.buttons.map(b => b.label)).toEqual(['Add scene', 'Remove scene']);
  });

  it('keeps focused:false stamped so an unfocused selection never falls back to highlighted paint', () => {
    const stamped = withGlideActionFocus(groupCell(), { activeIndex: 0, focused: false });
    expect((stamped as any).data.actionFocus).toEqual({ activeIndex: 0, focused: false });
    expect((stamped as any).glideActionLabel).toBe('Add scene (1 of 2)');
    const cleared = withGlideActionFocus(stamped, null);
    expect((cleared as any).data.actionFocus).toBeUndefined();
    expect((cleared as any).glideActionLabel).toBeUndefined();
  });

  it('clamps an out-of-range active index and passes action-field cells through untouched', () => {
    const stamped = withGlideActionFocus(groupCell(), { activeIndex: 99, focused: true });
    expect((stamped as any).data.actionFocus.activeIndex).toBe(1);
    expect((stamped as any).glideActionLabel).toBe('Remove scene (2 of 2)');

    // Data-bearing action-field (even with role:'action'): original cell
    // reference, no actionFocus, existing glideActionLabel untouched.
    const field = kitActionFieldCell({ value: 'Line', action: { icon: 'info', label: 'Line details' } });
    expect(withGlideActionFocus(field, { activeIndex: 0, focused: true })).toBe(field);
    expect((field as any).data.actionFocus).toBeUndefined();
    expect((field as any).glideActionLabel).toBe('Line details');
    const roleActionField = kitActionFieldCell({
      value: '18',
      role: 'action',
      action: { icon: 'info', label: 'Link details' },
    });
    expect(withGlideActionFocus(roleActionField, { activeIndex: 0, focused: true })).toBe(roleActionField);
    expect((roleActionField as any).data.actionFocus).toBeUndefined();

    // App multi-action data-bearing cell: untouched, including its base label.
    const multiField = {
      glideRole: 'action',
      glideActionLabel: 'Pinned / Open',
      glideActionLabels: ['Pinned', 'Open'],
      data: { kind: 'lemon-multi-action-field', value: '18', actions: [{ label: 'Open' }] },
    };
    const result = withGlideActionFocus(multiField, { activeIndex: 1, focused: true });
    expect(result).toBe(multiField);
    expect((result as any).data.actionFocus).toBeUndefined();
    expect((result as any).glideActionLabel).toBe('Pinned / Open');
  });

  it('leaves non-control cells untouched', () => {
    const plain = { kind: 'text', data: 'hello' };
    expect(withGlideActionFocus(plain, { activeIndex: 0, focused: true })).toBe(plain);
  });

  it('wraps group segments so pointer sync runs before the action, exactly once', () => {
    const first = vi.fn();
    const second = vi.fn();
    const cell = kitGlyphGroupCell({
      buttons: [
        { icon: 'plus', label: 'Add', onActivate: first },
        { icon: 'trash', label: 'Remove', onActivate: second },
      ],
    });
    const before = vi.fn();
    const wrapped = wrapGlyphGroupActivation(cell, before);
    wrapped.data.buttons[1].onActivate?.();
    expect(before).toHaveBeenCalledTimes(1);
    expect(before.mock.calls[0][0]).toBe(1);
    expect(before.mock.calls[0][1].label).toBe('Remove');
    expect(second).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();
    // The source cell stays untouched.
    expect(wrapped.data.buttons[1]).not.toBe(cell.data.buttons[1]);
    cell.data.buttons[0].onActivate?.();
    expect(before).toHaveBeenCalledTimes(1);
    expect(first).toHaveBeenCalledTimes(1);
  });
});

describe('resolveGlideActionKey', () => {
  const base = { actionCount: 2, activeIndex: 0 };

  it('releases Left at the first action and Right at the last (ordinary grid navigation)', () => {
    expect(resolveGlideActionKey({ ...base, key: 'ArrowLeft' })).toEqual({ kind: 'none', consume: false });
    expect(resolveGlideActionKey({ ...base, activeIndex: 1, key: 'ArrowRight' })).toEqual({ kind: 'none', consume: false });
  });

  it('moves between actions inside the cell with Left/Right and consumes them', () => {
    expect(resolveGlideActionKey({ ...base, key: 'ArrowRight' })).toEqual({ kind: 'move', consume: true, index: 1 });
    expect(resolveGlideActionKey({ ...base, activeIndex: 1, key: 'ArrowLeft' })).toEqual({ kind: 'move', consume: true, index: 0 });
    expect(resolveGlideActionKey({ actionCount: 3, activeIndex: 1, key: 'ArrowRight' })).toEqual({ kind: 'move', consume: true, index: 2 });
  });

  it('leaves Up/Down to the grid but resets the active action', () => {
    expect(resolveGlideActionKey({ ...base, activeIndex: 1, key: 'ArrowDown' })).toEqual({ kind: 'reset', consume: false, index: 0 });
    expect(resolveGlideActionKey({ ...base, activeIndex: 1, key: 'ArrowUp' })).toEqual({ kind: 'reset', consume: false, index: 0 });
  });

  it('activates the active action on Enter / Space only without conflicting modifiers', () => {
    expect(resolveGlideActionKey({ ...base, activeIndex: 1, key: 'Enter' })).toEqual({ kind: 'activate', consume: true, index: 1 });
    expect(resolveGlideActionKey({ ...base, activeIndex: 1, key: ' ' })).toEqual({ kind: 'activate', consume: true, index: 1 });
    expect(resolveGlideActionKey({ ...base, activeIndex: 1, key: 'Enter', shiftKey: true })).toEqual({ kind: 'activate', consume: true, index: 1 });
    expect(resolveGlideActionKey({ ...base, key: 'Enter', altKey: true })).toEqual({ kind: 'none', consume: false });
    expect(resolveGlideActionKey({ ...base, key: ' ', shiftKey: true })).toEqual({ kind: 'none', consume: false });
    expect(resolveGlideActionKey({ ...base, key: ' ', ctrlKey: true })).toEqual({ kind: 'none', consume: false });
  });

  it('Escape resets only when active > 0; at primary the existing grid Escape remains', () => {
    expect(resolveGlideActionKey({ ...base, activeIndex: 1, key: 'Escape' })).toEqual({ kind: 'escape', consume: true, index: 0 });
    expect(resolveGlideActionKey({ ...base, activeIndex: 0, key: 'Escape' })).toEqual({ kind: 'none', consume: false });
  });

  it('never intercepts Tab and leaves single-action cells on ordinary navigation', () => {
    expect(resolveGlideActionKey({ ...base, key: 'Tab' })).toEqual({ kind: 'none', consume: false });
    expect(resolveGlideActionKey({ ...base, key: 'Tab', shiftKey: true })).toEqual({ kind: 'none', consume: false });
    for (const key of ['ArrowLeft', 'ArrowRight', 'Enter', ' ', 'Escape', 'ArrowUp', 'ArrowDown']) {
      expect(resolveGlideActionKey({ key, actionCount: 1, activeIndex: 0 })).toEqual({ kind: 'none', consume: false });
    }
  });

  it('does not steal modified arrows (range / retain-selection / first-last shortcuts)', () => {
    expect(resolveGlideActionKey({ ...base, activeIndex: 1, key: 'ArrowLeft', shiftKey: true })).toEqual({ kind: 'none', consume: false });
    expect(resolveGlideActionKey({ ...base, key: 'ArrowRight', altKey: true })).toEqual({ kind: 'none', consume: false });
    expect(resolveGlideActionKey({ ...base, key: 'ArrowRight', metaKey: true })).toEqual({ kind: 'none', consume: false });
  });
});

describe('useGlideCellActionFocus', () => {
  const roots: Array<{ root: ReturnType<typeof createRoot>; container: HTMLDivElement }> = [];
  const previousAct = (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT;

  const mountHook = (initial: UseGlideCellActionFocusOptions) => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    let options = initial;
    let controller!: GlideCellActionFocusController;
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    const Harness: React.FC<{ options: UseGlideCellActionFocusOptions }> = ({ options: opts }) => {
      controller = useGlideCellActionFocus(opts);
      return null;
    };
    const render = () => {
      act(() => {
        root.render(React.createElement(Harness, { options }));
      });
    };
    render();
    roots.push({ root, container });
    return {
      get controller() { return controller; },
      update(next: UseGlideCellActionFocusOptions) {
        options = next;
        render();
      },
      unmount() {
        act(() => root.unmount());
        container.remove();
      },
    };
  };

  afterEach(() => {
    while (roots.length > 0) {
      const entry = roots.pop()!;
      act(() => entry.root.unmount());
      entry.container.remove();
    }
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = previousAct;
  });

  const actions = ['Add scene', 'Remove scene'] as const;

  it('moves with arrows, activates Enter/Space, resets on Up/Down and Escape, and updates the announcement', () => {
    const onActivate = vi.fn();
    const hook = mountHook({ cell: [0, 0], actions, resetKey: 'r1', onActivate });
    expect(hook.controller.multi).toBe(true);
    expect(hook.controller.activeIndex).toBe(0);
    expect(hook.controller.announcement).toBe('Add scene, action 1 of 2');

    act(() => {
      expect(hook.controller.handleKeyDown({ key: 'ArrowRight' })).toBe(true);
    });
    expect(hook.controller.activeIndex).toBe(1);
    expect(hook.controller.activeLabel).toBe('Remove scene');
    expect(hook.controller.announcement).toBe('Remove scene, action 2 of 2');

    // Last action: Right releases to the grid; Left still moves inside.
    act(() => {
      expect(hook.controller.handleKeyDown({ key: 'ArrowRight' })).toBe(false);
      expect(hook.controller.handleKeyDown({ key: 'ArrowLeft' })).toBe(true);
    });
    expect(hook.controller.activeIndex).toBe(0);
    act(() => {
      expect(hook.controller.handleKeyDown({ key: 'ArrowLeft' })).toBe(false);
    });

    // Enter/Space activate the active action without changing it.
    act(() => {
      expect(hook.controller.handleKeyDown({ key: 'ArrowRight' })).toBe(true);
      expect(hook.controller.handleKeyDown({ key: 'Enter' })).toBe(true);
      expect(hook.controller.handleKeyDown({ key: ' ' })).toBe(true);
    });
    expect(onActivate.mock.calls.map(call => [call[0], call[1], call[2]])).toEqual([
      [1, 'Remove scene', 'Enter'],
      [1, 'Remove scene', ' '],
    ]);
    expect(hook.controller.activeIndex).toBe(1);

    // Escape at active > 0 resets without touching activation.
    act(() => {
      expect(hook.controller.handleKeyDown({ key: 'Escape' })).toBe(true);
    });
    expect(hook.controller.activeIndex).toBe(0);
    expect(onActivate).toHaveBeenCalledTimes(2);

    // Up/Down are not consumed (grid moves) but reset the active action.
    act(() => {
      hook.controller.handleKeyDown({ key: 'ArrowRight' });
      expect(hook.controller.handleKeyDown({ key: 'ArrowDown' })).toBe(false);
    });
    expect(hook.controller.activeIndex).toBe(0);

    // Tab is never consumed.
    act(() => {
      hook.controller.handleKeyDown({ key: 'ArrowRight' });
      expect(hook.controller.handleKeyDown({ key: 'Tab' })).toBe(false);
    });
    expect(hook.controller.activeIndex).toBe(1);
  });

  it('resets on selection change, resetKey (data) change, blur reset() and single-action cells never engage', () => {
    const hook = mountHook({ cell: [0, 0], actions, resetKey: 'r1' });
    act(() => { hook.controller.handleKeyDown({ key: 'ArrowRight' }); });
    expect(hook.controller.activeIndex).toBe(1);

    hook.update({ cell: [1, 0], actions, resetKey: 'r1' });
    expect(hook.controller.activeIndex).toBe(0);
    act(() => { hook.controller.handleKeyDown({ key: 'ArrowRight' }); });
    expect(hook.controller.activeIndex).toBe(1);

    hook.update({ cell: [1, 0], actions, resetKey: 'r2' });
    expect(hook.controller.activeIndex).toBe(0);

    act(() => { hook.controller.handleKeyDown({ key: 'ArrowRight' }); });
    expect(hook.controller.activeIndex).toBe(1);
    act(() => { hook.controller.reset(); });
    expect(hook.controller.activeIndex).toBe(0);

    hook.update({ cell: [1, 0], actions: ['Only action'], resetKey: 'r2' });
    expect(hook.controller.multi).toBe(false);
    expect(hook.controller.announcement).toBe('');
    act(() => {
      expect(hook.controller.handleKeyDown({ key: 'Enter' })).toBe(false);
      expect(hook.controller.handleKeyDown({ key: 'ArrowRight' })).toBe(false);
      expect(hook.controller.handleKeyDown({ key: 'Escape' })).toBe(false);
    });
  });

  it('syncs active from a pointer segment click, including a cell selected in the same gesture', () => {
    const hook = mountHook({ cell: [0, 0], actions, resetKey: 'r1' });
    act(() => { hook.controller.syncFromPointer(1, [0, 0]); });
    expect(hook.controller.activeIndex).toBe(1);

    // Clicking a different row's segment before its selection commits: state
    // follows the clicked cell, then the selection update keeps that index.
    act(() => { hook.controller.syncFromPointer(1, [0, 2]); });
    hook.update({ cell: [0, 2], actions, resetKey: 'r1' });
    expect(hook.controller.activeIndex).toBe(1);
    expect(hook.controller.announcement).toBe('Remove scene, action 2 of 2');
  });
});
