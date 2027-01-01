"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { useCurrentDocument } from '../popout';
import { keyboardOcclusion } from '../glide/keyboardReveal';
import { useKeyboardViewport } from './useKeyboardViewport';

/** Same modal boundaries the Glide page-scroll coordinator refuses to cross. */
const MODAL_BOUNDARY_SELECTOR = [
  '[data-modal-stack]',
  '[role="dialog"]',
  '[aria-modal="true"]',
  'dialog[open]',
].join(', ');

/** Glide's editor layer portals outside the page DOM; an editor focused there
 *  still belongs to the page whose sheet opened it. */
const GLIDE_EDITOR_SELECTOR = '[data-glide-overlay], [data-glide-overlay-layer]';

/** Sub-pixel keyboard occlusion is not an inset (matches the bridge). */
const OCCLUSION_TOLERANCE = 1;

export interface KeyboardViewportPageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  children?: ReactNode;
  /** Classes/styles for the inner content box that keeps the natural page. */
  contentClassName?: string;
  contentStyle?: CSSProperties;
}

function ownsActiveEditor(root: HTMLElement, doc: Document): boolean {
  const active = doc.activeElement;
  if (!active || active === doc.body || active === doc.documentElement) return false;
  if (doc.querySelector(MODAL_BOUNDARY_SELECTOR)) return false;
  if (active.closest?.(MODAL_BOUNDARY_SELECTOR)) return false;
  if (root.contains(active)) return true;
  return active.closest?.(GLIDE_EDITOR_SELECTOR) != null;
}

/**
 * Full-screen page shell for editors that raise the on-screen keyboard.
 *
 * At rest the shell is the page's ordinary full-viewport box (no sizing
 * change). While the keyboard actually occludes the active editor, the outer
 * box (marked `data-keyboard-viewport-page`) becomes a real scrollport sized
 * to the measured keyboard-visible viewport, while the inner box keeps the
 * page's natural full layout height. The page — toolbar and grid included —
 * therefore scrolls as one real page; the Glide bridge owns the scroll target
 * and its root-UA reconciliation. Pure zoom (no occlusion) and modals never
 * activate it.
 */
export function KeyboardViewportPage({
  children,
  className,
  style,
  contentClassName,
  contentStyle,
  ...rest
}: KeyboardViewportPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const baselineLayoutHeightRef = useRef(0);
  const currentDocument = useCurrentDocument();
  const [doc, setDoc] = useState<Document | null>(null);
  useEffect(() => {
    const nextDoc = rootRef.current?.ownerDocument ?? currentDocument ?? null;
    setDoc(nextDoc);
    const nextWin = nextDoc?.defaultView ?? null;
    if (baselineLayoutHeightRef.current <= 0 && nextWin && Number.isFinite(nextWin.innerHeight) && nextWin.innerHeight > 0) {
      baselineLayoutHeightRef.current = nextWin.innerHeight;
    }
  }, [currentDocument]);

  const { viewport, editableActive } = useKeyboardViewport({ doc });
  const win = doc?.defaultView ?? null;
  const root = rootRef.current;
  const zoom = win?.visualViewport?.scale ?? 1;
  const liveLayoutHeight = win?.innerHeight ?? 0;
  const liveLayoutWidth = win?.innerWidth ?? 0;
  /* WKWebView can shrink innerHeight along with visualViewport when the
   * keyboard opens on a full-screen fixed page (1194 -> 854). Keep the
   * measured pre-keyboard layout height as the page's natural height and the
   * occlusion base; refresh it at rest / after rotation / on resize. */
  useEffect(() => {
    if (!win || editableActive) return;
    if (Number.isFinite(liveLayoutHeight) && liveLayoutHeight > 0) {
      baselineLayoutHeightRef.current = liveLayoutHeight;
    }
  }, [win, liveLayoutHeight, liveLayoutWidth, editableActive]);

  const layoutHeight = baselineLayoutHeightRef.current > 0 ? baselineLayoutHeightRef.current : liveLayoutHeight;
  const occlusion = doc && win && editableActive && viewport.height > 0
    ? keyboardOcclusion(layoutHeight, viewport.height, zoom)
    : 0;
  const active = Boolean(
    doc
    && win
    && root
    && editableActive
    && ownsActiveEditor(root, doc)
    && occlusion > OCCLUSION_TOLERANCE
    && Number.isFinite(layoutHeight)
    && layoutHeight > 0
    && viewport.width > 0
    && viewport.height > 0,
  );

  /* A pinch crops the layout. Keep its full width and subtract only the
   * keyboard loss. Safari may pan farther during focus; cover that band too. */
  const visibleBottom = (win?.visualViewport?.offsetTop ?? 0) + viewport.height;
  const outerStyle: CSSProperties | undefined = active
    ? {
        ...style,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 'auto',
        bottom: 'auto',
        width: liveLayoutWidth,
        height: zoom > 1
          ? Math.min(layoutHeight, Math.max(layoutHeight - occlusion, visibleBottom))
          : viewport.height,
      }
    : style;
  const innerStyle: CSSProperties | undefined = active
    ? { ...contentStyle, height: layoutHeight, minHeight: layoutHeight }
    : contentStyle;

  return (
    <div
      ref={rootRef}
      className={className ? `ui-keyboard-viewport-page ${className}` : 'ui-keyboard-viewport-page'}
      style={outerStyle}
      data-keyboard-viewport-page=""
      {...(active ? { 'data-keyboard-viewport-active': '' } : {})}
      {...rest}
    >
      <div
        className={contentClassName ? `ui-keyboard-viewport-page-content ${contentClassName}` : 'ui-keyboard-viewport-page-content'}
        style={innerStyle}
        data-keyboard-viewport-page-content=""
      >
        {children}
      </div>
    </div>
  );
}
