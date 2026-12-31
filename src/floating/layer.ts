"use client";

import { useCurrentDocument } from '../popout';

const layers = new WeakMap<Document, HTMLElement>();

const LAYER_STYLE =
  'position:fixed;left:0;top:0;width:0;height:0;overflow:visible;pointer-events:none;'
  + 'z-index:2147483000;margin:0;border:0;padding:0;box-sizing:border-box;';

function styleLayer(layer: HTMLElement, doc: Document): HTMLElement {
  layer.setAttribute('data-floating-layer', '');
  layer.style.cssText = LAYER_STYLE;
  const parent = doc.body ?? doc.documentElement;
  if (parent && !layer.isConnected) parent.appendChild(layer);
  return layer;
}

/**
 * One zero-size fixed layer per document. Positioned children are absolute in
 * this layer's local CSS space. Returns the layer element; on a server (no
 * document) the runtime value is null even though the DOM return type is kept
 * for client callers.
 */
export function getFloatingLayer(doc?: Document): HTMLElement {
  const targetDoc = doc ?? (typeof document !== 'undefined' ? document : null);
  if (!targetDoc) return null as unknown as HTMLElement;

  const cached = layers.get(targetDoc);
  if (cached && cached.isConnected) return cached;

  const existing = targetDoc.querySelector?.('[data-floating-layer]') as HTMLElement | null;
  const layer = existing ?? targetDoc.createElement('div');
  layers.set(targetDoc, layer);
  return styleLayer(layer, targetDoc);
}

/**
 * React-friendly accessor for the document's floating layer. Defaults to the
 * popout-aware current document; an explicit `null` stays null (and SSR stays
 * safe with no document).
 */
export function useFloatingLayer(doc?: Document | null): HTMLElement {
  const currentDocument = useCurrentDocument();
  const targetDoc = doc === undefined ? currentDocument : doc;
  if (!targetDoc) return null as unknown as HTMLElement;
  return getFloatingLayer(targetDoc);
}
