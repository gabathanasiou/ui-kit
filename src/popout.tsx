"use client";
import { createContext, useContext, type ProviderProps } from 'react';
import { ensureModalInvokerTracking } from './modalFocus';

const PopoutWindowContextBase = createContext<Window | null>(null);
const BaseProvider = PopoutWindowContextBase.Provider;

/* Wrap the Provider so the popout document gets the modal invoker tracker the
   moment the popout tree mounts — before any user click — even if the popout
   only renders plain DOM until a modal opens. (The hook below also ensures it
   for any kit surface that reads the context.) */
function PopoutWindowTrackingProvider({ value, children }: ProviderProps<Window | null>) {
  if (value?.document) ensureModalInvokerTracking(value.document);
  return <BaseProvider value={value}>{children}</BaseProvider>;
}

export const PopoutWindowContext = Object.assign(PopoutWindowContextBase, {
  Provider: PopoutWindowTrackingProvider as unknown as typeof PopoutWindowContextBase.Provider,
});

export function usePopoutWindow(): Window | null {
  const popout = useContext(PopoutWindowContextBase);
  /* Install the modal invoker tracker for the popout document as soon as any
     kit surface renders in that window — before the user clicks a trigger, so
     the opening pointer/click/focus is captured cross-realm. */
  if (popout?.document) ensureModalInvokerTracking(popout.document);
  return popout;
}

export function usePortalTarget(): HTMLElement | null {
  const popout = usePopoutWindow();
  if (popout) return popout.document.body;
  return null;
}

export function useCurrentDocument(): Document | null {
  const popout = usePopoutWindow();
  if (popout) return popout.document;
  return typeof document !== 'undefined' ? document : null;
}

export function useCurrentWindow(): Window | null {
  const popout = usePopoutWindow();
  return popout ?? (typeof window !== 'undefined' ? window : null);
}
