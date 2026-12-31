"use client";

import { createContext, useContext, type ReactNode } from 'react';

export type FloatingEngineMode = 'legacy' | 'next';

export const FLOATING_ENGINE_STORAGE_KEY = 'ui-kit:floating-engine';

const FloatingEngineContext = createContext<FloatingEngineMode | undefined>(undefined);

export interface FloatingEngineProviderProps {
  mode?: FloatingEngineMode;
  children?: ReactNode;
}

/** Opt a subtree into the legacy or next floating engine (default legacy). */
export function FloatingEngineProvider({ mode = 'legacy', children }: FloatingEngineProviderProps) {
  return <FloatingEngineContext.Provider value={mode}>{children}</FloatingEngineContext.Provider>;
}

/**
 * The active engine mode. With no provider, a localStorage opt-in
 * (`ui-kit:floating-engine = next`) switches to the new engine for local
 * testing; everything else stays on legacy.
 */
export function useFloatingEngineMode(): FloatingEngineMode {
  const mode = useContext(FloatingEngineContext);
  if (mode !== undefined) return mode;
  try {
    if (typeof localStorage !== 'undefined' && localStorage.getItem(FLOATING_ENGINE_STORAGE_KEY) === 'next') {
      return 'next';
    }
  } catch {
    // Storage can be blocked in private/sandboxed contexts — stay on legacy.
  }
  return 'legacy';
}
