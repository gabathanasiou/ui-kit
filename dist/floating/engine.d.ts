import { type ReactNode } from 'react';
export type FloatingEngineMode = 'legacy' | 'next';
export declare const FLOATING_ENGINE_STORAGE_KEY = "ui-kit:floating-engine";
export interface FloatingEngineProviderProps {
    mode?: FloatingEngineMode;
    children?: ReactNode;
}
/** Opt a subtree into the legacy or next floating engine (default legacy). */
export declare function FloatingEngineProvider({ mode, children }: FloatingEngineProviderProps): import("react").JSX.Element;
/**
 * The active engine mode. With no provider, a localStorage opt-in
 * (`ui-kit:floating-engine = next`) switches to the new engine for local
 * testing; everything else stays on legacy.
 */
export declare function useFloatingEngineMode(): FloatingEngineMode;
