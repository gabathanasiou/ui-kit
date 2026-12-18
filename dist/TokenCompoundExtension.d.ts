/**
 * Compound token behaviour for the kit RichTextEditor (roadmap 480).
 *
 * A consumer supplies `related(leftKey, rightKey)`; linked adjacent token
 * atoms then behave as one painted reference with keyboard-editable parts:
 * - Left/Right cross a chain in one step; Shift+Left/Right select the chain.
 * - A selected part steps with arrows; Enter activates a linked attribute.
 * - Second tap/click on a selected linked part activates it too.
 * - Backspace/Delete stay on the native history path (peel one part).
 * - Clicking the painted seam resolves to the nearest outer chain edge.
 * - Linked chips get `data-linked-prev` / `data-linked-next` for the shared
 *   pill CSS (no structural `:has()` sibling guesses).
 *
 * Editor commands `activateTokenPart`, `cancelTokenActivation` and
 * `replaceTokenPart` let hosts open/close their picker and commit a new key
 * without DOM custom events or direct NodeView adapters. Activation is
 * reported through `onActivate({ pos, key, parentKey, anchor, rect })`.
 */
import { Extension, type Editor } from '@tiptap/core';
import { type TokenRelated } from './tokenCompoundModel';
export interface TokenPartActivation {
    /** Document position of the activated token atom. */
    pos: number;
    /** Stored key of the activated part. */
    key: string;
    /** Stored key of the linked predecessor that anchors the reference. */
    parentKey: string;
    /** The chip element (click anchor for a host picker), when mounted. */
    anchor: HTMLElement | null;
    /** Anchor rect at activation time (null when unmounted/headless). */
    rect: DOMRect | null;
}
export interface TokenCompoundsOptions {
    /** Consumer relationship predicate; defaults to no links. */
    related: TokenRelated | null;
    /** A linked attribute part requested activation (Enter, second tap, command). */
    onActivate: ((part: TokenPartActivation) => void) | null;
    /** Activation was cancelled (Escape/command) and selection restored. */
    onCancel: (() => void) | null;
    /** RM-481 trial: paint the active boundary's real adjacent space(s) as an
     *  editing-only low underline (never stored/copied/printed). */
    spaceMarkers: boolean | (() => boolean) | null;
}
export declare const TokenCompounds: Extension<TokenCompoundsOptions, any>;
declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        tokenCompounds: {
            /** Activate a linked attribute part (explicit pos or current selection). */
            activateTokenPart: (pos?: number) => ReturnType;
            /** Cancel activation and restore the selection/focus saved at activation. */
            cancelTokenActivation: () => ReturnType;
            /** Replace the active/selected/target token's stored key in one undo step. */
            replaceTokenPart: (key: string, pos?: number) => ReturnType;
        };
    }
}
export type { Editor };
