/**
 * Generic compound-token helpers (roadmap 480).
 *
 * A compound reference is a run of adjacent token atoms in one inline parent
 * where the CONSUMER's relationship predicate says each neighbour extends the
 * previous one (e.g. `crew.bob` followed by `crew.bob.phone`). The kit owns
 * the geometry/selection rules; the consumer owns what "related" means and
 * what each stored key resolves to.
 *
 * Pure over ProseMirror documents/positions so unit tests cover chain
 * detection, arrow crossing, Shift selection, Enter activation and link flags
 * without a browser.
 */

import type { Node as PMNode } from '@tiptap/pm/model';

/** Consumer predicate: does `rightKey` extend/attach to `leftKey`? */
export type TokenRelated = (leftKey: string, rightKey: string) => boolean;

export interface TokenChain {
  /** Document position before the first linked atom. */
  start: number;
  /** Document position after the last linked atom. */
  end: number;
  /** Document position of each atom in the chain (start first). */
  positions: number[];
  keys: string[];
}

export interface TokenLinkFlags {
  linkedPrev: boolean;
  linkedNext: boolean;
}

export type CompoundSelection =
  | { kind: 'node'; pos: number }
  | { kind: 'text'; anchor: number; head: number; from: number; to: number; empty: boolean };

export type CompoundArrowResult =
  | { kind: 'node'; pos: number }
  | { kind: 'text'; anchor: number; head: number };

export function isTokenNode(node: PMNode | null | undefined): node is PMNode {
  return !!node && node.type?.name === 'token';
}

export function tokenKey(node: PMNode | null | undefined): string {
  return isTokenNode(node) ? String(node.attrs?.field ?? '') : '';
}

/** Find the token atom beginning exactly at `pos` inside its inline parent. */
export function tokenIndexAt(
  doc: PMNode,
  pos: number,
): { parent: PMNode; index: number; node: PMNode } | null {
  const $pos = doc.resolve(pos);
  if (!isTokenNode($pos.nodeAfter)) return null;
  const parent = $pos.parent;
  let offset = $pos.parentOffset;
  let index = 0;
  while (index < parent.childCount) {
    if (offset === 0) break;
    const child = parent.child(index);
    if (offset < child.nodeSize) return null;
    offset -= child.nodeSize;
    index++;
  }
  if (offset !== 0) return null;
  const node = parent.maybeChild(index);
  if (!isTokenNode(node)) return null;
  return { parent, index, node };
}

function isLinkedPair(left: PMNode | null | undefined, right: PMNode | null | undefined, related: TokenRelated): boolean {
  return isTokenNode(left) && isTokenNode(right) && related(tokenKey(left), tokenKey(right));
}

/** The maximal linked sibling chain containing the token at `tokenPos`. */
export function tokenChainAt(doc: PMNode, tokenPos: number, related: TokenRelated): TokenChain | null {
  const found = tokenIndexAt(doc, tokenPos);
  if (!found) return null;
  const { parent, index } = found;
  let first = index;
  let last = index;
  while (first > 0) {
    const left = parent.maybeChild(first - 1);
    const right = parent.maybeChild(first);
    if (!isLinkedPair(left, right, related)) break;
    first--;
  }
  while (last + 1 < parent.childCount) {
    const left = parent.maybeChild(last);
    const right = parent.maybeChild(last + 1);
    if (!isLinkedPair(left, right, related)) break;
    last++;
  }
  let start = tokenPos;
  for (let i = index - 1; i >= first; i--) start -= parent.child(i).nodeSize;
  let end = tokenPos + parent.child(index).nodeSize;
  for (let i = index + 1; i <= last; i++) end += parent.child(i).nodeSize;
  const positions: number[] = [];
  const keys: string[] = [];
  let cursor = start;
  for (let i = first; i <= last; i++) {
    positions.push(cursor);
    keys.push(tokenKey(parent.child(i)));
    cursor += parent.child(i).nodeSize;
  }
  return { start, end, positions, keys };
}

/** A caret position directly between two linked atoms. */
export function isLinkedBoundary(doc: PMNode, pos: number, related: TokenRelated): boolean {
  const $pos = doc.resolve(pos);
  if ($pos.parentOffset <= 0 || $pos.parentOffset >= $pos.parent.content.size) return false;
  return isLinkedPair($pos.nodeBefore, $pos.nodeAfter, related);
}

/** Chain touching a boundary position (internal seam or immediately beside one). */
export function tokenChainAtBoundary(doc: PMNode, pos: number, related: TokenRelated): TokenChain | null {
  const $pos = doc.resolve(pos);
  const before = $pos.nodeBefore;
  const after = $pos.nodeAfter;
  if (isLinkedPair(before, after, related)) {
    return tokenChainAt(doc, pos - (before as PMNode).nodeSize, related);
  }
  if (isTokenNode(after)) return tokenChainAt(doc, pos, related);
  if (isTokenNode(before)) return tokenChainAt(doc, pos - before.nodeSize, related);
  return null;
}

/** Parent key when the token at `tokenPos` is the trailing linked part of a
 *  compound pair; null for standalone tokens and chain anchors. */
export function linkedParentOf(doc: PMNode, tokenPos: number, related: TokenRelated): string | null {
  const $pos = doc.resolve(tokenPos);
  const node = $pos.nodeAfter;
  const before = $pos.nodeBefore;
  if (!isTokenNode(node) || !isLinkedPair(before, node, related)) return null;
  return tokenKey(before);
}

/** Link flags for every token atom (keyed by its document position) — drives
 *  the chip DOM attributes and the painted linked pill. */
export function tokenLinkFlags(doc: PMNode, related: TokenRelated): Map<number, TokenLinkFlags> {
  const flags = new Map<number, TokenLinkFlags>();
  doc.descendants((node, pos, parent, index) => {
    if (node.type.name !== 'token') return;
    const prev = parent?.maybeChild(index - 1);
    const next = parent?.maybeChild(index + 1);
    flags.set(pos, {
      linkedPrev: isLinkedPair(prev, node, related),
      linkedNext: isLinkedPair(node, next, related),
    });
    return false;
  });
  return flags;
}

/** Nearest outer edge of a chain to a pointer x (or its start when unknown). */
export function nearestChainEdge(
  chain: TokenChain,
  clientX: number | null,
  first: { left: number; right: number } | null,
  last: { left: number; right: number } | null,
): number {
  if (clientX == null || !first || !last) return chain.start;
  if (first.left === 0 && first.right === 0 && last.left === 0 && last.right === 0) return chain.start;
  const left = Math.min(first.left, last.left);
  const right = Math.max(first.right, last.right);
  return clientX < (left + right) / 2 ? chain.start : chain.end;
}

/**
 * Resolve Left/Right (optionally Shift) against the compound rules.
 * Returns null when ProseMirror should handle the key natively.
 */
export function resolveCompoundArrow(
  doc: PMNode,
  selection: CompoundSelection,
  key: 'ArrowLeft' | 'ArrowRight',
  shift: boolean,
  related: TokenRelated,
): CompoundArrowResult | null {
  if (selection.kind === 'node') {
    const node = doc.nodeAt(selection.pos);
    if (!isTokenNode(node)) return null;
    const chain = tokenChainAt(doc, selection.pos, related);
    if (!chain || chain.positions.length <= 1) return null;
    const index = chain.positions.indexOf(selection.pos);
    if (index < 0) return null;

    if (!shift) {
      if (key === 'ArrowLeft') {
        if (index > 0) return { kind: 'node', pos: chain.positions[index - 1] };
        return { kind: 'text', anchor: chain.start, head: chain.start };
      }
      if (index < chain.positions.length - 1) return { kind: 'node', pos: chain.positions[index + 1] };
      return { kind: 'text', anchor: chain.end, head: chain.end };
    }

    // Extend from the selected atom to the chain edge (never an internal seam).
    if (key === 'ArrowLeft') {
      return { kind: 'text', anchor: selection.pos + node.nodeSize, head: chain.start };
    }
    return { kind: 'text', anchor: selection.pos, head: chain.end };
  }

  const { anchor, head } = selection;
  if (!shift) {
    if (!selection.empty) return null;
    const pos = selection.from;
    let target: number | null = null;
    if (key === 'ArrowLeft') {
      if (isLinkedBoundary(doc, pos, related)) {
        target = tokenChainAtBoundary(doc, pos, related)?.start ?? null;
      } else {
        const before = doc.resolve(pos).nodeBefore;
        if (isTokenNode(before)) {
          const chain = tokenChainAt(doc, pos - before.nodeSize, related);
          if (chain && chain.positions.length > 1 && chain.end === pos) target = chain.start;
        }
      }
    } else if (isLinkedBoundary(doc, pos, related)) {
      target = tokenChainAtBoundary(doc, pos, related)?.end ?? null;
    } else {
      const after = doc.resolve(pos).nodeAfter;
      if (isTokenNode(after)) {
        const chain = tokenChainAt(doc, pos, related);
        if (chain && chain.positions.length > 1 && chain.start === pos) target = chain.end;
      }
    }
    if (target == null) return null;
    return { kind: 'text', anchor: target, head: target };
  }

  // Shift+Arrow: move the selection head across a chain in one step; leave
  // ordinary character extension to ProseMirror when no chain is crossed.
  let newHead: number | null = null;
  if (key === 'ArrowLeft') {
    if (isLinkedBoundary(doc, head, related)) {
      newHead = tokenChainAtBoundary(doc, head, related)?.start ?? null;
    } else {
      const before = doc.resolve(head).nodeBefore;
      if (isTokenNode(before)) {
        const chain = tokenChainAt(doc, head - before.nodeSize, related);
        if (chain && chain.positions.length > 1 && chain.end === head) newHead = chain.start;
      }
    }
  } else if (isLinkedBoundary(doc, head, related)) {
    newHead = tokenChainAtBoundary(doc, head, related)?.end ?? null;
  } else {
    const after = doc.resolve(head).nodeAfter;
    if (isTokenNode(after)) {
      const chain = tokenChainAt(doc, head, related);
      if (chain && chain.positions.length > 1 && chain.start === head) newHead = chain.end;
    }
  }
  if (newHead == null || newHead === head) return null;
  return { kind: 'text', anchor, head: newHead };
}

/** The linked attribute node position Enter should activate, or null for
 *  ordinary prose / standalone tokens. */
export function enterTarget(doc: PMNode, selection: CompoundSelection, related: TokenRelated): number | null {
  if (selection.kind === 'node') {
    const node = doc.nodeAt(selection.pos);
    if (!isTokenNode(node)) return null;
    return linkedParentOf(doc, selection.pos, related) != null ? selection.pos : null;
  }
  if (selection.empty) return null;
  const { from, to } = selection;
  if (from >= to) return null;
  const node = doc.nodeAt(from);
  if (!isTokenNode(node)) return null;

  // One token selected as text: activate it when it is an attached attribute.
  if (from + node.nodeSize === to) {
    return linkedParentOf(doc, from, related) != null ? from : null;
  }
  // An entire compound reference selected: activate its trailing attribute.
  const chain = tokenChainAt(doc, from, related);
  if (chain && chain.start === from && chain.end === to && chain.positions.length > 1) {
    return chain.positions[chain.positions.length - 1];
  }
  return null;
}

export interface SpaceMarkerRange {
  /** Inclusive start document position of the real space character. */
  from: number;
  /** Exclusive end (from + 1). */
  to: number;
}

/**
 * Editing-only marker ranges for real space characters immediately adjacent
 * to a token atom whose boundary is active (caret at a token edge, a selected
 * token, or a range touching/covering it). Only the actual space character is
 * marked — padding is CSS, never a text node, so it can never match.
 */
export function tokenSpaceMarkerRanges(
  doc: PMNode,
  selection: CompoundSelection | null,
  enabled = true,
): SpaceMarkerRange[] {
  if (!enabled || !selection) return [];
  const ranges = new Map<string, SpaceMarkerRange>();
  const add = (from: number, to: number) => ranges.set(`${from}:${to}`, { from, to });
  doc.descendants((node, pos) => {
    if (node.type?.name !== 'token') return;
    const end = pos + node.nodeSize;
    let active = false;
    if (selection.kind === 'node') {
      active = selection.pos === pos;
    } else if (selection.empty) {
      active = selection.from === pos || selection.from === end;
    } else {
      active = selection.from === pos
        || selection.to === pos
        || selection.from === end
        || selection.to === end
        || (selection.from <= pos && selection.to >= end);
    }
    if (active) {
      const before = doc.resolve(pos).nodeBefore;
      if (before?.isText && String(before.text ?? '').endsWith(' ')) add(pos - 1, pos);
      const after = doc.resolve(end).nodeAfter;
      if (after?.isText && String(after.text ?? '').startsWith(' ')) add(end, end + 1);
    }
    return false;
  });
  return [...ranges.values()];
}
