export function touchViewport(win: Window | null | undefined): boolean {
  return !!win?.matchMedia?.('(pointer: coarse)').matches;
}

/** Touch browsers pan to a focused page field. A dialog owns its own reveal. */
export function nativeFocusScroll(field: Element): boolean {
  return touchViewport(field.ownerDocument.defaultView)
    && !field.closest('[data-modal-stack], [role="dialog"], dialog[open]');
}
