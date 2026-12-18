import { describe, it, expect } from 'vitest';
import { Schema, type Node as PMNode } from '@tiptap/pm/model';
import {
  enterTarget,
  isLinkedBoundary,
  linkedParentOf,
  nearestChainEdge,
  resolveCompoundArrow,
  tokenChainAt,
  tokenChainAtBoundary,
  tokenLinkFlags,
  tokenSpaceMarkerRanges,
  type TokenRelated,
} from '../tokenCompoundModel';

/* Pure compound-token navigation rules (roadmap 480): linked adjacent token
   atoms behave as one reference while staying independent atoms in storage. */

const schema = new Schema({
  nodes: {
    doc: { content: 'block+' },
    paragraph: { content: 'inline*', group: 'block', toDOM: () => ['p', 0], parseDOM: [{ tag: 'p' }] },
    token: {
      inline: true,
      atom: true,
      group: 'inline',
      selectable: true,
      attrs: { field: { default: null } },
      toDOM: () => ['span', 0],
    },
    text: { group: 'inline' },
  },
});

const token = (field: string): PMNode => schema.node('token', { field });
const doc = (...inline: (PMNode | string)[]): PMNode => schema.node('doc', null, [
  schema.node('paragraph', null, inline.map(part => (typeof part === 'string' ? schema.text(part) : part))),
]);

const LINKS: Record<string, string[]> = { a: ['b'], b: ['c'] };
const related: TokenRelated = (left, right) => LINKS[left]?.includes(right) ?? false;
const none: TokenRelated = () => false;

describe('tokenChainAt / boundary helpers', () => {
  it('finds the maximal linked sibling chain and its document positions', () => {
    const d = doc(token('a'), token('b'), token('c'));
    expect(tokenChainAt(d, 1, related)).toEqual({
      start: 1,
      end: 4,
      positions: [1, 2, 3],
      keys: ['a', 'b', 'c'],
    });
    expect(tokenChainAt(d, 2, related)?.positions).toEqual([1, 2, 3]);
  });

  it('keeps unrelated, spaced and reversed neighbours as separate atoms', () => {
    expect(tokenChainAt(doc(token('a'), token('x')), 1, related)?.positions).toEqual([1]);
    expect(tokenChainAt(doc(token('b'), token('a')), 1, related)?.positions).toEqual([1]);
    expect(tokenChainAt(doc(token('a'), ' ', token('b')), 1, related)?.positions).toEqual([1]);
    expect(tokenChainAt(doc(token('a'), token('b')), 1, none)?.positions).toEqual([1]);
  });

  it('distinguishes an internal linked seam from outer boundaries', () => {
    const d = doc('Hi ', token('a'), token('b'), token('c'));
    // content starts at 1; "Hi " is 3 chars → tokens at 4, 5, 6.
    expect(isLinkedBoundary(d, 5, related)).toBe(true);
    expect(isLinkedBoundary(d, 6, related)).toBe(true);
    expect(isLinkedBoundary(d, 4, related)).toBe(false);
    expect(isLinkedBoundary(d, 7, related)).toBe(false);
    expect(tokenChainAtBoundary(d, 5, related)?.positions).toEqual([4, 5, 6]);
    expect(tokenChainAtBoundary(d, 4, related)?.positions).toEqual([4, 5, 6]);
    expect(tokenChainAtBoundary(d, 7, related)?.positions).toEqual([4, 5, 6]);
  });

  it('maps DOM link flags by token position', () => {
    const d = doc(token('a'), token('b'), token('c'), ' ', token('a'), token('x'));
    expect([...tokenLinkFlags(d, related)]).toEqual([
      [1, { linkedPrev: false, linkedNext: true }],
      [2, { linkedPrev: true, linkedNext: true }],
      [3, { linkedPrev: true, linkedNext: false }],
      [5, { linkedPrev: false, linkedNext: false }],
      [6, { linkedPrev: false, linkedNext: false }],
    ]);
  });

  it('reports the linked parent only for an attached attribute', () => {
    const d = doc(token('a'), token('b'), token('c'));
    expect(linkedParentOf(d, 1, related)).toBeNull();
    expect(linkedParentOf(d, 2, related)).toBe('a');
    expect(linkedParentOf(d, 3, related)).toBe('b');
    expect(linkedParentOf(doc(token('a'), token('x')), 2, related)).toBeNull();
  });

  it('picks the nearest outer edge of a chain from pointer x', () => {
    const chain = { start: 1, end: 4, positions: [1, 2, 3], keys: ['a', 'b', 'c'] };
    expect(nearestChainEdge(chain, null, null, null)).toBe(1);
    expect(nearestChainEdge(chain, 150, { left: 100, right: 140 }, { left: 140, right: 200 })).toBe(4);
    expect(nearestChainEdge(chain, 110, { left: 100, right: 140 }, { left: 140, right: 200 })).toBe(1);
  });
});

describe('resolveCompoundArrow', () => {
  it('crosses a whole chain from the outside in one step', () => {
    const d = doc('x ', token('a'), token('b'), token('c'));
    // "x " is 2 chars → tokens at 3, 4, 5; content ends 6.
    expect(resolveCompoundArrow(d, { kind: 'text', anchor: 6, head: 6, from: 6, to: 6, empty: true }, 'ArrowLeft', false, related))
      .toEqual({ kind: 'text', anchor: 3, head: 3 });
    expect(resolveCompoundArrow(d, { kind: 'text', anchor: 3, head: 3, from: 3, to: 3, empty: true }, 'ArrowRight', false, related))
      .toEqual({ kind: 'text', anchor: 6, head: 6 });
    // reverse directions from the inner edges cross back.
    expect(resolveCompoundArrow(d, { kind: 'text', anchor: 6, head: 6, from: 6, to: 6, empty: true }, 'ArrowRight', false, related)).toBeNull();
    expect(resolveCompoundArrow(d, { kind: 'text', anchor: 3, head: 3, from: 3, to: 3, empty: true }, 'ArrowLeft', false, related)).toBeNull();
  });

  it('does not cross unrelated or spaced tokens', () => {
    const unrelated = doc(token('a'), token('x'));
    expect(resolveCompoundArrow(unrelated, { kind: 'text', anchor: 3, head: 3, from: 3, to: 3, empty: true }, 'ArrowLeft', false, related)).toBeNull();
    expect(resolveCompoundArrow(unrelated, { kind: 'text', anchor: 1, head: 1, from: 1, to: 1, empty: true }, 'ArrowRight', false, related)).toBeNull();
    const spaced = doc(token('a'), ' ', token('b'));
    expect(resolveCompoundArrow(spaced, { kind: 'text', anchor: 4, head: 4, from: 4, to: 4, empty: true }, 'ArrowLeft', false, related)).toBeNull();
  });

  it('steps a selected part through the chain and seats it at the outer edge', () => {
    const d = doc(token('a'), token('b'), token('c'));
    expect(resolveCompoundArrow(d, { kind: 'node', pos: 2 }, 'ArrowLeft', false, related)).toEqual({ kind: 'node', pos: 1 });
    expect(resolveCompoundArrow(d, { kind: 'node', pos: 2 }, 'ArrowRight', false, related)).toEqual({ kind: 'node', pos: 3 });
    expect(resolveCompoundArrow(d, { kind: 'node', pos: 1 }, 'ArrowLeft', false, related)).toEqual({ kind: 'text', anchor: 1, head: 1 });
    expect(resolveCompoundArrow(d, { kind: 'node', pos: 3 }, 'ArrowRight', false, related)).toEqual({ kind: 'text', anchor: 4, head: 4 });
    expect(resolveCompoundArrow(doc(token('a')), { kind: 'node', pos: 1 }, 'ArrowLeft', false, related)).toBeNull();
  });

  it('extends a Shift selection to the chain edge, never to an internal seam', () => {
    const d = doc(token('a'), token('b'), token('c'));
    expect(resolveCompoundArrow(d, { kind: 'node', pos: 2 }, 'ArrowLeft', true, related))
      .toEqual({ kind: 'text', anchor: 3, head: 1 });
    expect(resolveCompoundArrow(d, { kind: 'node', pos: 2 }, 'ArrowRight', true, related))
      .toEqual({ kind: 'text', anchor: 2, head: 4 });
    expect(resolveCompoundArrow(d, { kind: 'text', anchor: 4, head: 4, from: 4, to: 4, empty: true }, 'ArrowLeft', true, related))
      .toEqual({ kind: 'text', anchor: 4, head: 1 });
    expect(resolveCompoundArrow(d, { kind: 'text', anchor: 1, head: 1, from: 1, to: 1, empty: true }, 'ArrowRight', true, related))
      .toEqual({ kind: 'text', anchor: 1, head: 4 });
    // An existing selection extends its head across the remaining chain
    // from a linked seam (anchor stays put); ordinary prose stays native.
    expect(resolveCompoundArrow(d, { kind: 'text', anchor: 1, head: 3, from: 1, to: 3, empty: false }, 'ArrowRight', true, related))
      .toEqual({ kind: 'text', anchor: 1, head: 4 });
    expect(resolveCompoundArrow(doc('hello'), { kind: 'text', anchor: 1, head: 2, from: 1, to: 2, empty: false }, 'ArrowRight', true, related)).toBeNull();
    expect(resolveCompoundArrow(d, { kind: 'text', anchor: 2, head: 2, from: 2, to: 2, empty: true }, 'ArrowLeft', true, related))
      .toEqual({ kind: 'text', anchor: 2, head: 1 });
  });
});

describe('enterTarget', () => {
  it('activates a selected linked attribute or a whole-compound range only', () => {
    const d = doc(token('a'), token('b'), token('c'));
    expect(enterTarget(d, { kind: 'node', pos: 2 }, related)).toBe(2);
    expect(enterTarget(d, { kind: 'node', pos: 1 }, related)).toBeNull();
    // selecting the trailing attribute as text
    expect(enterTarget(d, { kind: 'text', anchor: 2, head: 3, from: 2, to: 3, empty: false }, related)).toBe(2);
    // whole compound range activates its trailing attribute
    expect(enterTarget(d, { kind: 'text', anchor: 1, head: 4, from: 1, to: 4, empty: false }, related)).toBe(3);
    // collapsed caret and single base token never activate
    expect(enterTarget(d, { kind: 'text', anchor: 2, head: 2, from: 2, to: 2, empty: true }, related)).toBeNull();
    expect(enterTarget(d, { kind: 'text', anchor: 1, head: 2, from: 1, to: 2, empty: false }, related)).toBeNull();
    // unrelated attribute selection is ordinary text
    const unrelated = doc(token('a'), token('x'));
    expect(enterTarget(unrelated, { kind: 'node', pos: 2 }, related)).toBeNull();
  });
});

describe('tokenSpaceMarkerRanges (RM-481)', () => {
  const text = (value: string) => value;

  it('never marks non-space adjacency (A[token]B) or inactive carets', () => {
    const d = doc(text('A'), token('a'), text('B'));
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 2, head: 2, from: 2, to: 2, empty: true })).toEqual([]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 3, head: 3, from: 3, to: 3, empty: true })).toEqual([]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 1, head: 1, from: 1, to: 1, empty: true })).toEqual([]);
  });

  it('marks the real space before a token for A [token]B only while the token boundary is active', () => {
    const d = doc(text('A '), token('a'), text('B'));
    // "A " is pos 1..3, token at 3..4.
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 3, head: 3, from: 3, to: 3, empty: true })).toEqual([{ from: 2, to: 3 }]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 4, head: 4, from: 4, to: 4, empty: true })).toEqual([{ from: 2, to: 3 }]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 1, head: 1, from: 1, to: 1, empty: true })).toEqual([]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 2, head: 2, from: 2, to: 2, empty: true })).toEqual([]);
  });

  it('marks the real space after a token for A[token] B', () => {
    const d = doc(text('A'), token('a'), text(' B'));
    // token at 2..3, text " B" at 3..5.
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 3, head: 3, from: 3, to: 3, empty: true })).toEqual([{ from: 3, to: 4 }]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 2, head: 2, from: 2, to: 2, empty: true })).toEqual([{ from: 3, to: 4 }]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 5, head: 5, from: 5, to: 5, empty: true })).toEqual([]);
  });

  it('marks both real spaces around A [token] B once each and honours enabled/selection kinds', () => {
    const d = doc(text('A '), token('a'), text(' B'));
    // "A " 1..3, token 3..4, " B" 4..6.
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 3, head: 3, from: 3, to: 3, empty: true })).toEqual([
      { from: 2, to: 3 },
      { from: 4, to: 5 },
    ]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'node', pos: 3 })).toEqual([
      { from: 2, to: 3 },
      { from: 4, to: 5 },
    ]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'text', anchor: 3, head: 6, from: 3, to: 6, empty: false })).toEqual([
      { from: 2, to: 3 },
      { from: 4, to: 5 },
    ]);
    expect(tokenSpaceMarkerRanges(d, { kind: 'node', pos: 3 }, false)).toEqual([]);
    expect(tokenSpaceMarkerRanges(d, null)).toEqual([]);
  });

  it('marks a real space between two spaced tokens but never a CSS pad or adjacent linked pair', () => {
    const spaced = doc(token('a'), token('b'));
    expect(tokenSpaceMarkerRanges(spaced, { kind: 'node', pos: 1 })).toEqual([]);
    const withSpace = doc(token('a'), ' ', token('b'));
    // token a 1..2, space 2..3, token b 3..4.
    expect(tokenSpaceMarkerRanges(withSpace, { kind: 'node', pos: 1 })).toEqual([{ from: 2, to: 3 }]);
    expect(tokenSpaceMarkerRanges(withSpace, { kind: 'node', pos: 3 })).toEqual([{ from: 2, to: 3 }]);
  });
});
