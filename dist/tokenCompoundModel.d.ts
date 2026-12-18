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
export type CompoundSelection = {
    kind: 'node';
    pos: number;
} | {
    kind: 'text';
    anchor: number;
    head: number;
    from: number;
    to: number;
    empty: boolean;
};
export type CompoundArrowResult = {
    kind: 'node';
    pos: number;
} | {
    kind: 'text';
    anchor: number;
    head: number;
};
export declare function isTokenNode(node: PMNode | null | undefined): node is PMNode;
export declare function tokenKey(node: PMNode | null | undefined): string;
/** Find the token atom beginning exactly at `pos` inside its inline parent. */
export declare function tokenIndexAt(doc: PMNode, pos: number): {
    parent: PMNode;
    index: number;
    node: PMNode;
} | null;
/** The maximal linked sibling chain containing the token at `tokenPos`. */
export declare function tokenChainAt(doc: PMNode, tokenPos: number, related: TokenRelated): TokenChain | null;
/** A caret position directly between two linked atoms. */
export declare function isLinkedBoundary(doc: PMNode, pos: number, related: TokenRelated): boolean;
/** Chain touching a boundary position (internal seam or immediately beside one). */
export declare function tokenChainAtBoundary(doc: PMNode, pos: number, related: TokenRelated): TokenChain | null;
/** Parent key when the token at `tokenPos` is the trailing linked part of a
 *  compound pair; null for standalone tokens and chain anchors. */
export declare function linkedParentOf(doc: PMNode, tokenPos: number, related: TokenRelated): string | null;
/** Link flags for every token atom (keyed by its document position) — drives
 *  the chip DOM attributes and the painted linked pill. */
export declare function tokenLinkFlags(doc: PMNode, related: TokenRelated): Map<number, TokenLinkFlags>;
/** Nearest outer edge of a chain to a pointer x (or its start when unknown). */
export declare function nearestChainEdge(chain: TokenChain, clientX: number | null, first: {
    left: number;
    right: number;
} | null, last: {
    left: number;
    right: number;
} | null): number;
/**
 * Resolve Left/Right (optionally Shift) against the compound rules.
 * Returns null when ProseMirror should handle the key natively.
 */
export declare function resolveCompoundArrow(doc: PMNode, selection: CompoundSelection, key: 'ArrowLeft' | 'ArrowRight', shift: boolean, related: TokenRelated): CompoundArrowResult | null;
/** The linked attribute node position Enter should activate, or null for
 *  ordinary prose / standalone tokens. */
export declare function enterTarget(doc: PMNode, selection: CompoundSelection, related: TokenRelated): number | null;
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
export declare function tokenSpaceMarkerRanges(doc: PMNode, selection: CompoundSelection | null, enabled?: boolean): SpaceMarkerRange[];
