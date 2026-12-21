import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import {
  clampSelection,
  normalizeDirection,
  readSelectionFrom,
  type FormulaSelection,
  type FormulaSelectionDirection,
} from './formulaInputModel';

export interface UseFormulaWrapFieldOptions {
  wrap: boolean;
  maxLines: number;
  draft: string;
  inputRef: RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
  fieldBoxRef: RefObject<HTMLDivElement | null>;
  focusedRef: RefObject<boolean>;
  selectionRef: RefObject<FormulaSelection>;
  selectionDirRef: RefObject<FormulaSelectionDirection>;
  inputClassName: string;
  bare: boolean;
  hasBrowserButton: boolean;
  syncMirrorScroll: () => void;
}

/**
 * Opt-in auto-grow/wrap mode: swaps input ↔ textarea based on real layout
 * (single-line overflow / textarea single-line fit), grows the textarea up to
 * `maxLines` then scrolls, and restores focus/selection across the swap.
 */
export interface FormulaWrapField {
  useTextarea: boolean;
  /** True while an input↔textarea swap is pending (ignore the detached node's blur). */
  isSwapping(): boolean;
}

export function useFormulaWrapField({
  wrap,
  maxLines,
  draft,
  inputRef,
  fieldBoxRef,
  focusedRef,
  selectionRef,
  selectionDirRef,
  inputClassName,
  bare,
  hasBrowserButton,
  syncMirrorScroll,
}: UseFormulaWrapFieldOptions): FormulaWrapField {
  const [wrapTextarea, setWrapTextarea] = useState(false);
  const [fieldWidthTick, setFieldWidthTick] = useState(0);
  const swappingRef = useRef(false);
  const activeKindRef = useRef<'input' | 'textarea' | null>(null);
  const useTextarea = wrap && wrapTextarea;

  // Observe container width so an input↔textarea swap re-evaluates when a
  // host overlay grows/shrinks.
  useLayoutEffect(() => {
    if (!wrap) return;
    const box = fieldBoxRef.current;
    if (!box || typeof ResizeObserver === 'undefined') return;
    let lastWidth = box.getBoundingClientRect().width;
    const observer = new ResizeObserver(entries => {
      const width = entries[0]?.contentRect.width ?? box.getBoundingClientRect().width;
      if (Math.abs(width - lastWidth) <= 0.5) return;
      lastWidth = width;
      setFieldWidthTick(tick => tick + 1);
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [wrap, fieldBoxRef]);

  // Swap input ↔ textarea based on real layout, capturing the selection first.
  useLayoutEffect(() => {
    if (!wrap) return;
    const el = inputRef.current;
    if (!el) return;
    const capture = () => {
      selectionRef.current = readSelectionFrom(el);
      selectionDirRef.current = normalizeDirection(el.selectionDirection);
    };
    if (el instanceof HTMLTextAreaElement) {
      const style = getComputedStyle(el);
      const lineH = parseFloat(style.lineHeight) || 16;
      const padY = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
      // Measure the natural content height: an explicit auto-grow height makes
      // WebKit report the box height as scrollHeight even for one line.
      const previousHeight = el.style.height;
      const previousOverflow = el.style.overflowY;
      el.style.height = 'auto';
      const naturalHeight = el.scrollHeight;
      el.style.height = previousHeight;
      el.style.overflowY = previousOverflow;
      if (naturalHeight <= lineH + padY + 1) {
        capture();
        swappingRef.current = true;
        setWrapTextarea(false);
      }
    } else if (el.scrollWidth > el.clientWidth + 1) {
      capture();
      swappingRef.current = true;
      setWrapTextarea(true);
    }
  }, [wrap, draft, useTextarea, fieldWidthTick, maxLines, inputClassName, bare, hasBrowserButton, inputRef, selectionRef, selectionDirRef]);

  // Auto-grow the textarea up to maxLines, then scroll.
  useLayoutEffect(() => {
    if (!wrap) return;
    const el = inputRef.current;
    if (!(el instanceof HTMLTextAreaElement)) return;
    el.style.height = 'auto';
    const style = getComputedStyle(el);
    const lineH = parseFloat(style.lineHeight) || 16;
    const padY = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
    const maxH = lineH * Math.max(1, maxLines) + padY;
    const scrollH = el.scrollHeight;
    const nextH = Math.min(maxH, Math.max(lineH + padY, scrollH));
    el.style.height = `${nextH}px`;
    el.style.overflowY = scrollH > maxH ? 'auto' : 'hidden';
    syncMirrorScroll();
    const frame = requestAnimationFrame(syncMirrorScroll);
    return () => cancelAnimationFrame(frame);
  }, [wrap, useTextarea, draft, maxLines, inputClassName, bare, hasBrowserButton, syncMirrorScroll, inputRef]);

  // Restore focus/selection after the swap. Keep the pending flag until the
  // element kind actually changes — the swap-check effect and this effect can
  // run in the same commit.
  useLayoutEffect(() => {
    const el = inputRef.current;
    const kind = el instanceof HTMLTextAreaElement ? 'textarea' : 'input';
    const previous = activeKindRef.current;
    activeKindRef.current = kind;
    if (!wrap) {
      swappingRef.current = false;
      return;
    }
    if (previous === kind) return;
    const wasSwapping = swappingRef.current;
    swappingRef.current = false;
    if (!wasSwapping || !el || !focusedRef.current) return;
    const live = clampSelection(selectionRef.current, el.value.length);
    el.focus();
    const direction = selectionDirRef.current;
    if (direction === 'none') el.setSelectionRange(live.start, live.end);
    else el.setSelectionRange(live.start, live.end, direction);
  }, [wrap, useTextarea, draft, inputRef, focusedRef, selectionRef, selectionDirRef]);

  return {
    useTextarea,
    isSwapping: () => swappingRef.current,
  };
}
