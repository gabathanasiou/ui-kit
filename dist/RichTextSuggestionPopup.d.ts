import { SuggestionOptions, SuggestionProps } from '@tiptap/suggestion';
import type { PluginKey } from '@tiptap/pm/state';
import type { TokenItem } from './TokenExtension';
import { type FloatingEngineMode } from './floating';
export type TokenSuggestionProps = SuggestionProps<TokenItem, {
    field: string;
}>;
type TokenSuggestionRender = NonNullable<SuggestionOptions<TokenItem, {
    field: string;
}>['render']>;
type TokenSuggestionRenderer = ReturnType<TokenSuggestionRender>;
export interface TokenSuggestionOptions {
    /** Resolve the active floating engine at trigger time. */
    engineMode?: () => FloatingEngineMode;
    /** Explicit popout document from the editor's React tree (isolated roots
     *  do not inherit context); editor DOM `ownerDocument` is the fallback. */
    popoutDocument?: () => Document | null;
    /** The suggestion plugin key (outside-dismiss in the Next path). */
    pluginKey?: PluginKey;
}
/** The suggestion renderer for the Token extension's `@` trigger. */
export declare function createTokenSuggestion(options?: TokenSuggestionOptions): TokenSuggestionRenderer;
/** Legacy/default renderer kept for direct callers. */
export declare const TokenSuggestion: TokenSuggestionRender;
export {};
