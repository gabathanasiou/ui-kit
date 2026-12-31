// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { mountGlideEditorLayer } from '../glide/editorLayer';

afterEach(() => {
  document.body.innerHTML = '';
});

function makeDialogWithGrid() {
  document.body.innerHTML = `
    <div id="outside"></div>
    <div id="portal"></div>
    <div role="dialog" data-testid="dialog">
      <div data-testid="body"><div data-testid="grid"></div></div>
    </div>
  `;
  return {
    dialog: document.querySelector('[data-testid="dialog"]') as HTMLElement,
    grid: document.querySelector('[data-testid="grid"]') as HTMLElement,
    body: document.querySelector('[data-testid="body"]') as HTMLElement,
  };
}

describe('mountGlideEditorLayer', () => {
  it('mounts a fixed zero-size layer as a direct child of the owning dialog', () => {
    const { dialog, grid } = makeDialogWithGrid();
    const mounted = mountGlideEditorLayer({ host: grid, doc: document });
    expect(mounted).not.toBeNull();
    const layer = mounted!.layer;
    expect(layer.parentElement).toBe(dialog);
    expect(layer.getAttribute('data-glide-overlay-layer')).toBe('');
    expect(layer.style.position).toBe('fixed');
    expect(layer.style.width).toBe('0px');
    expect(layer.style.height).toBe('0px');
    expect(layer.style.zIndex).toBe('');
    expect(layer.style.pointerEvents).toBe('');
  });

  it('removes the modal layer on dispose and leaves the owning dialog otherwise untouched', () => {
    const { dialog, grid } = makeDialogWithGrid();
    const before = dialog.innerHTML;
    const mounted = mountGlideEditorLayer({ host: grid, doc: document })!;
    const afterMount = dialog.innerHTML;
    expect(afterMount).not.toBe(before);
    mounted.dispose();
    expect(document.querySelector('[data-glide-overlay-layer]')).toBeNull();
    expect(dialog.innerHTML).toBe(before);
  });

  it('uses a nested dialog (nearest role=dialog) as the owner', () => {
    document.body.innerHTML = `
      <div role="dialog" data-testid="outer">
        <div role="dialog" data-testid="inner"><div data-testid="grid"></div></div>
      </div>
    `;
    const inner = document.querySelector('[data-testid="inner"]') as HTMLElement;
    const grid = document.querySelector('[data-testid="grid"]') as HTMLElement;
    const mounted = mountGlideEditorLayer({ host: grid, doc: document })!;
    expect(mounted.layer.parentElement).toBe(inner);
  });

  it('keeps the ordinary fixed body layer outside a dialog', () => {
    document.body.innerHTML = '<div data-testid="grid"></div>';
    const grid = document.querySelector('[data-testid="grid"]') as HTMLElement;
    const mounted = mountGlideEditorLayer({ host: grid, doc: document })!;
    expect(mounted.layer.parentElement).toBe(document.body);
    expect(mounted.layer.getAttribute('data-glide-overlay-layer')).toBe('');
    expect(mounted.layer.style.position).toBe('fixed');
    expect(mounted.layer.style.zIndex).toBe('9999');
    mounted.dispose();
    expect(document.querySelector('[data-glide-overlay-layer]')).toBeNull();
  });

  it('preserves a caller-resolved non-modal portal without removing it on dispose', () => {
    const { grid } = makeDialogWithGrid();
    // Put the grid outside the dialog so the non-modal resolver is used.
    const outside = document.getElementById('outside') as HTMLElement;
    outside.appendChild(grid);
    const portal = document.getElementById('portal') as HTMLElement;
    const mounted = mountGlideEditorLayer({
      host: grid,
      doc: document,
      resolvePortal: doc => doc.getElementById('portal'),
    })!;
    expect(mounted.layer).toBe(portal);
    expect(portal.getAttribute('data-glide-overlay-layer')).toBeNull();
    mounted.dispose();
    expect(document.getElementById('portal')).toBe(portal);
  });

  it('returns null when a non-modal resolver finds no portal', () => {
    document.body.innerHTML = '<div data-testid="grid"></div>';
    const grid = document.querySelector('[data-testid="grid"]') as HTMLElement;
    const mounted = mountGlideEditorLayer({
      host: grid,
      doc: document,
      resolvePortal: () => null,
    });
    expect(mounted).toBeNull();
    expect(document.querySelector('[data-glide-overlay-layer]')).toBeNull();
  });

  it('returns null without a document', () => {
    expect(mountGlideEditorLayer({ host: null, doc: null })).toBeNull();
  });

  it('owns the kit menu tier above modal content in tokens.css', () => {
    const css = readFileSync('src/styles/tokens.css', 'utf8');
    expect(css).toMatch(/\.ui-menu\s*\{[^}]*z-index:\s*10001;/s);
  });
});
