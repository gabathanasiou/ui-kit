"use client";
var Ys = Object.defineProperty;
var Xs = (e, t, n) => t in e ? Ys(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var $r = (e, t, n) => Xs(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as h, jsxs as U, Fragment as st } from "react/jsx-runtime";
import qt, { useState as fe, useEffect as he, useMemo as Ge, useContext as Ut, createContext as Qt, useRef as $, useLayoutEffect as Oe, useCallback as ce, useSyncExternalStore as Us, useId as ki, useImperativeHandle as Qs } from "react";
import * as gt from "@radix-ui/react-dropdown-menu";
import { o as Gn, b as Ro, m as Wr, d as Pr, t as Zs, k as Js, n as ec } from "./glide-overlay-Dzv5-G4w.js";
import { Minus as tc, Check as jr, Search as Rr, X as lr, Pencil as nc, CopyPlus as rc, Trash2 as oo, RotateCcw as ic, Plus as Gr, ChevronRight as hi, ChevronLeft as oc, ChevronDown as tr, Info as sc, Anchor as cc } from "lucide-react";
import { createPortal as xi, flushSync as ac } from "react-dom";
import { computePosition as Ir, offset as Fr, flip as Hr, shift as zr, size as Io, platform as so, autoUpdate as lc, arrow as co } from "@floating-ui/react-dom";
import { z as uc, F as dc, B as fc, H as hc, x as gc, v as mc } from "./roles-CVhqGQUB.js";
const pc = typeof window < "u", kt = pc && window.matchMedia("(pointer: coarse)").matches;
let Si = 0.5;
const rr = /* @__PURE__ */ new Set();
function hu(e) {
  Si = Math.max(0, Math.min(1, e)), rr.forEach((t) => t());
}
function Fo() {
  return Si;
}
function yc(e) {
  return rr.add(e), () => {
    rr.delete(e);
  };
}
function Ho(e, t) {
  return e && t > 0;
}
function Ei() {
  const [, e] = fe(0);
  return he(() => {
    const t = () => e((n) => n + 1);
    return rr.add(t), () => {
      rr.delete(t);
    };
  }, []), Si;
}
function Lr(e, t, n) {
  return kt ? Math.round(e + (t - e) * n) : e;
}
function gu(e, t) {
  const n = Ei();
  return kt && n > 0 ? {
    padding: `${Lr(e.py, t.py, n)}px ${Lr(e.px, t.px, n)}px`,
    fontSize: `${Lr(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
const zo = "max(16px, 1rem)";
function Ko(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0;
}
function Bo(e, t, n, r) {
  const i = r && !Ho(n, t), o = (f, u) => ({
    px: e(f.px, u.px),
    py: e(f.py, u.py),
    fs: e(f.fs, u.fs),
    lineHeight: e(f.lineHeight, u.lineHeight)
  }), s = (f, u) => ({
    px: e(f.px, u.px),
    py: e(f.py, u.py),
    fs: e(f.fs, u.fs)
  }), l = e(24, 36), a = e(20, 36), d = e(28, 40), g = e(24, 40);
  return {
    scale: t,
    coarse: n,
    compact: i,
    input: {
      md: o(
        i ? { px: 10, py: 5, fs: 12, lineHeight: 16 } : { px: 12, py: 6, fs: 12, lineHeight: 16 },
        { px: 16, py: 9, fs: 14, lineHeight: 20 }
      ),
      sm: o(
        i ? { px: 6, py: 4, fs: 11, lineHeight: 15 } : { px: 8, py: 6, fs: 12, lineHeight: 16 },
        { px: 12, py: 8, fs: 14, lineHeight: 20 }
      )
    },
    button: {
      subtle: s(i ? { px: 8, py: 4, fs: 11 } : { px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }),
      primary: s(i ? { px: 10, py: 4, fs: 11 } : { px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }),
      tab: s(i ? { px: 10, py: 4, fs: 11 } : { px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }),
      minimal: o(
        i ? { px: 6, py: 4, fs: 11, lineHeight: 15 } : { px: 8, py: 6, fs: 12, lineHeight: 16 },
        { px: 12, py: 8, fs: 14, lineHeight: 20 }
      ),
      gap: e(i ? 4 : 6, 8),
      iconOnly: e(i ? 24 : 28, 40)
    },
    toolbar: {
      toggle: e(28, 40),
      controlHeight: e(28, 40),
      controlPx: e(10, 14),
      controlFs: e(10, 14),
      inputPx: e(8, 10),
      inputFs: e(10, 14),
      numW: e(40, 56),
      numH: e(24, 36),
      numFs: e(11, 14),
      dividerH: e(20, 28),
      dividerMargin: e(2, 4),
      pickerHeight: e(28, 40),
      pickerPx: e(10, 12),
      pickerFs: e(10, 14),
      pickerGap: e(4, 4),
      btnIconPx: e(8, 12),
      rowLabelFs: e(9, 12),
      rowLabelW: e(64, 96),
      sectionHeaderFs: e(9, 12),
      icon: e(10, 12),
      glyph: e(12, 14),
      btnGap: e(6, 8),
      btnIconGap: e(2, 4)
    },
    seg: {
      trackHeight: l + 6,
      trackDenseHeight: a + 6,
      trackSegmentHeight: l,
      trackDenseSegmentHeight: a,
      trackPaddingX: e(12, 16),
      trackFs: e(12, 14),
      trackGap: e(6, 8),
      chromeHeight: d,
      chromeDenseHeight: g
    },
    modalFooter: s(
      i ? { px: 18, py: 6, fs: 11 } : { px: 24, py: 8, fs: 12 },
      { px: 28, py: 10, fs: 14 }
    ),
    menu: {
      row: o(
        i ? { px: 10, py: 5, fs: 11, lineHeight: 16 } : { px: 12, py: 8, fs: 12, lineHeight: 18 },
        { px: 16, py: 12, fs: 14, lineHeight: 22 }
      ),
      indent: e(i ? 8 : 10, 14),
      group: {
        px: e(i ? 10 : 12, 16),
        pyTop: e(i ? 4 : 6, 9),
        pyBottom: e(2, 3),
        fs: e(i ? 9 : 10, 11),
        lineHeight: e(i ? 12 : 14, 16)
      },
      input: o(
        i ? { px: 6, py: 2, fs: 12, lineHeight: 16 } : { px: 6, py: 2, fs: 12, lineHeight: 16 },
        { px: 12, py: 8, fs: 14, lineHeight: 20 }
      ),
      header: {
        /* Matches the legacy headerText recipe at both endpoints: px 12,
           pt 8/12, pb 4/8, fs 10/12, lh 14/16. */
        px: e(i ? 10 : 12, 12),
        pyTop: e(i ? 6 : 8, 12),
        pyBottom: e(i ? 2 : 4, 8),
        fs: e(i ? 9 : 10, 12),
        lineHeight: e(i ? 12 : 14, 16)
      },
      icon: {
        box: e(i ? 18 : 20, 36),
        glyph: e(i ? 12 : 14, 20)
      },
      actionButton: {
        /* Legacy btnSize/btnIcon endpoints: 24px desktop → 32px coarse; 14px
           glyph (compact 20/12 on fine pointers). */
        box: e(i ? 20 : 24, 32),
        glyph: e(i ? 12 : 14, 20)
      },
      editLane: {
        box: e(i ? 18 : 20, 44),
        glyph: e(i ? 12 : 14, 20)
      },
      touchTarget: e(24, 44),
      pad: e(4, 6),
      scrollMargin: e(16, 20)
    },
    pickerField: {
      chip: {
        px: e(9, 12),
        py: e(5, 7),
        fs: e(12, 14)
      },
      badge: {
        px: e(6, 8),
        py: e(2, 3),
        fs: e(10, 12)
      }
    },
    iconButton: {
      box: e(i ? 18 : 20, 36),
      icon: e(i ? 12 : 14, 20)
    },
    check: {
      checkboxBox: e(16, 20),
      mark: e(12, 14),
      labelFs: e(12, 14),
      pillPadX: e(12, 16),
      pillPadY: e(10, 12),
      gap: e(8, 10),
      checklistPadX: e(12, 16),
      checklistPadY: e(8, 12),
      checklistFs: e(12, 14),
      checkDim: e(16, 20),
      radioPadX: e(i ? 10 : 12, 16),
      radioPadY: e(i ? 6 : 8, 12),
      radioFs: e(12, 14),
      radioCircle: e(i ? 14 : 16, 20),
      selectionCheck: e(14, 18),
      selectionFooterPadX: e(10, 14),
      selectionFooterPadY: e(6, 9),
      selectionFooterFs: e(11, 13),
      listHeaderFs: e(10, 12),
      toggleAllFs: e(10, 12),
      emptyFs: e(12, 14),
      radioDot: e(4, 6)
    },
    datePicker: {
      navPad: e(4, 8),
      navIcon: e(16, 20),
      dayHeaderFs: e(10, 11),
      dayHeaderPy: e(6, 8),
      cellFs: e(12, 14),
      cellPy: e(6, 10),
      monthCellFs: e(12, 14),
      monthCellPy: e(8, 12),
      chipFs: e(10, 12),
      chipPx: e(6, 10),
      chipPy: e(2, 6),
      yearW: e(64, 80),
      headerPadX: e(12, 16),
      headerPadY: e(8, 10),
      footerFs: e(10, 12),
      dot: e(4, 6)
    },
    cardSection: {
      headPx: e(12, 14),
      headPy: e(8, 12),
      headFs: e(12, 14),
      chevron: e(14, 16),
      countFs: e(10, 12),
      gap: e(8, 10),
      bodyPad: e(6, 8),
      bodyGap: e(4, 6),
      countPadX: e(7, 9)
    },
    numberInput: {
      stepperW: e(22, 30),
      bareStepperW: e(16, 22),
      chevron: e(14, 18),
      bareChevron: e(11, 15),
      minHeight: e(28, 36),
      stepOverhang: e(11, 5)
    },
    formulaBrowser: {
      rowHeight: e(34, 44),
      categoryHeight: e(32, 40),
      simpleRowPadX: e(8, 12),
      simpleRowPadY: e(6, 8),
      rowFs: e(12, 14),
      categoryFs: e(12, 14),
      labelFs: e(12, 14),
      titleFs: e(13, 15),
      metaFs: e(10, 12),
      detailFs: e(12, 14),
      railWidth: e(150, 180),
      detailsWidth: e(260, 320),
      panePad: e(16, 20),
      previewMaxHeight: e(220, 260)
    },
    modal: {
      headerPx: e(20, 24),
      headerPy: e(10, 12),
      headerFs: e(12, 14),
      flatPx: e(20, 24),
      flatPy: e(20, 24),
      flatFs: e(14, 16),
      flatGap: e(16, 16),
      footerPx: e(20, 24),
      footerPy: e(8, 12),
      resetPx: e(8, 10),
      resetPy: e(4, 6),
      resetFs: e(10, 12),
      resetGlyph: e(12, 14)
    },
    dialog: { gap: e(16, 20), descFs: e(12, 14) },
    tooltip: { px: e(10, 12), py: e(6, 6), fs: e(10, 12) },
    meta: {
      fs: e(10, 12),
      xsFs: e(9, 11),
      mdFs: e(11, 13),
      lineHeight: e(14, 16),
      gap: e(8, 10)
    },
    chrome: { pad: e(8, 12), radius: e(8, 8) },
    editor: { padX: e(8, 12), padY: e(6, 8), tokenPadX: e(6, 8), suggestionW: e(280, 320), suggestionH: e(240, 280) },
    glide: {
      rowHeight: e(28, 34),
      headerHeight: e(30, 36),
      fontSize: e(12, 14),
      headerFontSize: e(11, 13),
      cellPadX: e(8, 10),
      cellPadY: e(4, 6),
      glyph: e(14, 18),
      metaFs: e(10, 12),
      smallFs: e(9, 11),
      annotationLane: e(26, 46),
      annotationIcon: e(14, 18),
      sectionPad: e(6, 8),
      sectionGap: e(10, 12)
    },
    formatSwatch: e(28, 40),
    formatSwatchGlyph: e(14, 18),
    dragGrip: {
      pad: e(4, 8),
      icon: e(14, 18)
    }
  };
}
const Ci = "--ui-";
function gi(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/_/g, "-").toLowerCase();
}
function Oo(e, t, n) {
  if (typeof e == "number") {
    n[`${Ci}${t}`] = `${e}px`;
    return;
  }
  if (!(!e || typeof e != "object"))
    for (const [r, i] of Object.entries(e))
      r === "scale" || r === "coarse" || r === "compact" || Oo(i, t ? `${t}-${gi(r)}` : gi(r), n);
}
function vc(e = Fo(), t = {}) {
  const n = Ko(e), r = bc(n, { coarse: t.coarse ?? kt, compact: t.compact ?? !1 }), i = { [`${Ci}coarse-scale`]: String(n) };
  return Oo(r, "", i), i;
}
function mu(e) {
  return `${Ci}${e.split(".").map(gi).join("-")}`;
}
function ao() {
  if (typeof document > "u" || !document.documentElement) return;
  const e = document.documentElement, t = Fo(), n = vc(t);
  for (const [r, i] of Object.entries(n)) e.style.setProperty(r, i);
  kt && t > 0 ? e.setAttribute("data-ui-touch-floor", "") : e.removeAttribute("data-ui-touch-floor");
}
function bc(e, t = {}) {
  const n = Ko(e), r = t.coarse ?? kt;
  return Bo((o, s) => r ? Math.round(o + (s - o) * n) : o, n, r, t.compact ?? !1);
}
function ur(e = {}) {
  const t = Ei(), n = e.compact ?? !1;
  return Ge(
    () => Bo((r, i) => Lr(r, i, t), t, kt, n),
    [t, n]
  );
}
typeof document < "u" && (ao(), yc(() => ao()));
const Vo = Qt("default");
function pu({ density: e = "default", children: t }) {
  return /* @__PURE__ */ h(Vo.Provider, { value: e, children: t });
}
function wc() {
  const e = Ut(Vo), t = Ei();
  return e === "compact" && !Ho(kt, t) ? "compact" : "default";
}
function ut() {
  const e = wc();
  return ur({ compact: e === "compact" });
}
function kc() {
  const { iconButton: e } = ut();
  return { box: e.box, icon: e.icon };
}
const xc = "[data-modal-stack]", Sc = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', mi = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Ec = 2, Cc = 4, Kr = /* @__PURE__ */ new WeakMap();
function ir(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Yt(e) {
  if (!ir(e)) return !1;
  const t = e.ownerDocument.defaultView;
  if (t && typeof t.HTMLElement == "function")
    try {
      return e instanceof t.HTMLElement;
    } catch {
      return !1;
    }
  const n = e;
  return typeof n.focus == "function" && "style" in n;
}
function ln(e) {
  var r;
  if (!Yt(e) || !e.isConnected) return !1;
  const t = e.ownerDocument;
  if (!t || e === t.body || e === t.documentElement) return !1;
  try {
    if (e.matches(":disabled") || e.closest('[hidden], [inert], [aria-hidden="true"]')) return !1;
  } catch {
    return !1;
  }
  const n = (r = t.defaultView) == null ? void 0 : r.getComputedStyle(e);
  return n && (n.display === "none" || n.visibility === "hidden") ? !1 : e.getClientRects().length > 0;
}
function Dn(e, t) {
  if (!ln(e)) return !1;
  try {
    e.focus({ preventScroll: !0 });
  } catch {
    try {
      e.focus();
    } catch {
      return !1;
    }
  }
  return t.activeElement === e;
}
function or(e) {
  if (!Yt(e) || !e.isConnected) return { next: [], prev: [] };
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(mi)).filter((o) => Yt(o) && o !== e && !e.contains(o) && ln(o)), r = [], i = [];
  for (const o of n) {
    const s = e.compareDocumentPosition(o);
    s & Cc ? r.push(o) : s & Ec && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Tc(e) {
  let t = null;
  if (ir(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    ir(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(Sc);
  return Yt(n) ? n : Yt(t) ? t : null;
}
function Dc(e) {
  return Kr.get(e);
}
function $c() {
  return {
    installed: !1,
    seq: 0,
    openSeq: 0,
    pointer: null,
    focused: null,
    lastRestore: null,
    cleanup: null
  };
}
function dr(e) {
  let t = e ? Dc(e) : void 0;
  if (t || (t = $c(), e && Kr.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (l) => ({
    el: l,
    seq: ++t.seq,
    ...or(l)
  }), r = (l) => {
    t.lastRestore = null;
    const a = Tc(l.target);
    t.pointer = a ? n(a) : null;
  }, i = (l) => {
    const a = l.target;
    Yt(a) && a !== e.body && (t.lastRestore = null, t.focused = n(a));
  }, o = () => Nc(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", i, !0);
  const s = e.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, t;
}
function Nc(e) {
  var n;
  if (!e) return;
  const t = Kr.get(e);
  if (t)
    try {
      (n = t.cleanup) == null || n.call(t);
    } finally {
      t.cleanup = null, t.installed = !1, t.pointer = null, t.focused = null, t.lastRestore = null, Kr.delete(e);
    }
}
typeof document < "u" && dr(document);
function yu(e, t) {
  var f, u;
  const n = dr(e), r = (m) => Yt(m) && Yt(t) && t.contains(m), i = Yt(e.activeElement) && !r(e.activeElement) ? e.activeElement : null, o = i && ln(i) ? i : null, s = i ? ((f = n.focused) == null ? void 0 : f.el) === i ? n.focused.seq : ((u = n.pointer) == null ? void 0 : u.el) === i ? n.pointer.seq : 0 : 0, l = [n.pointer, n.focused].filter((m) => !!m && !r(m.el)).sort((m, b) => b.seq - m.seq)[0];
  let a = null, d = [], g = [];
  return l && l.seq > s ? ln(l.el) ? (a = l.el, { next: d, prev: g } = or(a)) : (d = l.next, g = l.prev) : o ? (a = o, { next: d, prev: g } = or(a)) : l && (d = l.next, g = l.prev), { doc: e, opener: a, next: d, prev: g, openSeq: ++n.openSeq };
}
function vu(e, t) {
  const n = e.doc, r = dr(n), i = Yt(n.activeElement) ? n.activeElement : null, o = !!i && ir(t) && t.contains(i), s = !!i && ir(i) && i.matches('[role="dialog"], [data-modal-stack]'), l = i && !o && !s && ln(i) ? i : null;
  if (l) {
    const m = r.lastRestore;
    if (!(!!m && m.el === l && e.openSeq < m.openSeq)) return "kept";
  }
  const a = (m) => (r.lastRestore = { el: m, openSeq: e.openSeq }, "restored");
  if (Dn(e.opener, n)) return a(e.opener);
  for (const m of e.next)
    if (Dn(m, n)) return a(m);
  for (const m of e.prev)
    if (Dn(m, n)) return a(m);
  const d = Array.from(n.querySelectorAll(xc)).filter((m) => Yt(m) && m.getAttribute("data-state") === "open" && !!m.ownerDocument && m.ownerDocument === n), g = d[d.length - 1] ?? null;
  if (g) {
    const m = Array.from(g.querySelectorAll(mi)).find(ln) ?? null;
    if (Dn(m, n)) return a(m);
    if (ln(g) && Dn(g, n)) return a(g);
  }
  const f = n.querySelector('main, [role="main"]');
  if (Yt(f) && ln(f)) {
    if (Dn(f, n)) return a(f);
    const b = !f.hasAttribute("tabindex");
    b && (f.setAttribute("tabindex", "-1"), f.setAttribute("data-focus-fallback", ""));
    let x = !1;
    try {
      f.focus({ preventScroll: !0 }), x = n.activeElement === f;
    } catch {
      try {
        f.focus(), x = n.activeElement === f;
      } catch {
        x = !1;
      }
    }
    if (x)
      return b && f.addEventListener("blur", () => {
        f.removeAttribute("tabindex"), f.removeAttribute("data-focus-fallback");
      }, { once: !0 }), a(f);
    b && (f.removeAttribute("tabindex"), f.removeAttribute("data-focus-fallback"));
  }
  const u = Array.from(n.querySelectorAll(mi)).find(ln) ?? null;
  return Dn(u, n) ? a(u) : "none";
}
const Ti = Qt(null), Ac = Ti.Provider;
function Mc({ value: e, children: t }) {
  return e != null && e.document && dr(e.document), /* @__PURE__ */ h(Ac, { value: e, children: t });
}
const bu = Object.assign(Ti, {
  Provider: Mc
});
function Di() {
  const e = Ut(Ti);
  return e != null && e.document && dr(e.document), e;
}
function Yn() {
  const e = Di();
  return e ? e.document.body : null;
}
function wn() {
  const e = Di();
  return e ? e.document : typeof document < "u" ? document : null;
}
function _o() {
  return Di() ?? (typeof window < "u" ? window : null);
}
const Br = 100;
function $i(e, t = 0, n = 0) {
  return { x: e.left + t, y: e.top + n };
}
function Ni(e, t, n = { x: 1, y: 1 }) {
  return {
    x: (e.x - t.x) / (n.x || 1),
    y: (e.y - t.y) / (n.y || 1)
  };
}
function wu(e, t, n = { x: 1, y: 1 }) {
  return {
    x: t.x + e.x * (n.x || 1),
    y: t.y + e.y * (n.y || 1)
  };
}
function Lc(e, t = Br, n = 0, r = 0) {
  const i = t > 0 ? t : Br, o = e.width > 0 && Number.isFinite(e.width / i) ? e.width / i : 1, s = e.height > 0 && Number.isFinite(e.height / i) ? e.height / i : 1;
  return {
    origin: $i(e, n, r),
    scale: { x: o || 1, y: s || 1 }
  };
}
function qo(e, t) {
  var o;
  const n = (o = t == null ? void 0 : t.getComputedStyle) == null ? void 0 : o.call(t, e);
  if (!n) return !1;
  const r = n.position || "static", i = n.transform || "none";
  return r !== "static" || i !== "none" || !!n.filter && n.filter !== "none" || !!n.perspective && n.perspective !== "none" || !!n.contain && /paint|layout|strict|content/.test(n.contain);
}
function Pc(e, t) {
  return qo(e, t) ? $i(e.getBoundingClientRect(), e.clientLeft, e.clientTop) : null;
}
function Rc(e, t) {
  return `position:${e};left:0;top:0;width:${t}px;height:${t}px;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;`;
}
function Wo(e, t, n, r) {
  const i = t == null ? void 0 : t.body;
  if (!t || !i || typeof t.createElement != "function") return null;
  const o = e && e.isConnected && e !== t.documentElement ? e : i, s = t.createElement("div");
  return s.setAttribute("aria-hidden", "true"), s.setAttribute("data-overlay-origin-probe", ""), s.style.cssText = Rc(n, r), o.appendChild(s), s;
}
function jo(e) {
  const t = Wo(null, e, "fixed", 0);
  if (!t) return { x: 0, y: 0 };
  try {
    return $i(t.getBoundingClientRect(), t.clientLeft, t.clientTop);
  } finally {
    t.remove();
  }
}
function Ic(e, t, n) {
  const r = Wo(t, e, n, Br);
  if (!r) return { origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } };
  try {
    return Lc(r.getBoundingClientRect(), Br, r.clientLeft, r.clientTop);
  } finally {
    r.remove();
  }
}
function fr(e, t) {
  return (e == null ? void 0 : e.ownerDocument) ?? t ?? (typeof document < "u" ? document : null);
}
function Go(e, t) {
  const n = fr(e, t);
  if (e) {
    const r = Pc(e, (n == null ? void 0 : n.defaultView) ?? null);
    return r || Yr(e, n, "fixed").origin;
  }
  return jo(n);
}
function Fc(e) {
  return Go(e, null);
}
function ku(e) {
  return jo(fr(null, e));
}
function xu(e, t) {
  return Ni(e, Fc(t));
}
function Yr(e, t, n = "fixed") {
  const r = fr(e, t), i = e && e.isConnected ? e : null;
  return Ic(r, i, n);
}
function Hc(e, t) {
  const n = t.visualViewport;
  if (!n || !n.offsetLeft && !n.offsetTop) return !1;
  const r = e.documentElement;
  if (!r || typeof r.getBoundingClientRect != "function") return !1;
  const i = r.getBoundingClientRect(), o = i.left + (t.scrollX || 0), s = i.top + (t.scrollY || 0);
  return Math.abs(o + n.offsetLeft) <= 1 && Math.abs(s + n.offsetTop) <= 1;
}
function zc(e, t, n, r) {
  let i = t;
  if (n && r && Hc(n, r)) {
    const d = r.visualViewport;
    i = { ...t, x: t.x - d.offsetLeft, y: t.y - d.offsetTop };
  }
  const o = e.origin.x, s = e.origin.y, l = e.scale.x || 1, a = e.scale.y || 1;
  return {
    x: (i.x - o) / l,
    y: (i.y - s) / a,
    width: i.width / l,
    height: i.height / a
  };
}
const Yo = typeof window < "u" ? Oe : he;
function Kc(e, t, n) {
  const r = /* @__PURE__ */ new Set();
  e && e.isConnected && r.add(e);
  let i = e && e.isConnected ? e.parentElement : null;
  for (; i; )
    qo(i, n) && r.add(i), i = i.parentElement;
  const o = t == null ? void 0 : t.body, s = t == null ? void 0 : t.documentElement;
  return o && r.add(o), s && r.add(s), [...r];
}
function Xo(e, t, n, r) {
  if (!t) return null;
  const i = (n == null ? void 0 : n.ResizeObserver) ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
  if (!i) return null;
  const o = Kc(e, t, n);
  if (o.length === 0) return null;
  const s = new i(() => r());
  for (const l of o) s.observe(l);
  return s;
}
function Su(e, t) {
  const [n, r] = fe(() => ({ x: 0, y: 0 })), i = $(n);
  return Yo(() => {
    const o = fr(e, t), s = (o == null ? void 0 : o.defaultView) ?? null, l = () => {
      const g = Go(e, t), f = i.current;
      f.x === g.x && f.y === g.y || (i.current = g, r(g));
    };
    if (l(), !o) return;
    const a = s ? Gn(s, o, { onChange: l }) : null, d = Xo(e, o, s, l);
    return () => {
      a == null || a(), d == null || d.disconnect();
    };
  }, [e, t]), n;
}
function Bc(e, t, n = "fixed") {
  const [r, i] = fe(() => ({ origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } })), o = $(r);
  return Yo(() => {
    const s = fr(e, t), l = (s == null ? void 0 : s.defaultView) ?? null, a = () => {
      const f = Yr(e, t, n), u = o.current;
      u.origin.x === f.origin.x && u.origin.y === f.origin.y && u.scale.x === f.scale.x && u.scale.y === f.scale.y || (o.current = f, i(f));
    };
    if (a(), !s) return;
    const d = l ? Gn(l, s, { onChange: a }) : null, g = Xo(e, s, l, a);
    return () => {
      d == null || d(), g == null || g.disconnect();
    };
  }, [e, t, n]), r;
}
const nn = 220, Xr = "cubic-bezier(0.32, 0.72, 0, 1)", Ai = 170, Nn = 0.94, Oc = ["data-theme", "data-mode", "data-accent", "data-surface", "data-context"];
function Uo(e) {
  if (!e || e === "none") return [1, 0, 0, 1, 0, 0];
  const t = e.match(/^matrix\(([^)]+)\)$/);
  if (!t) return [1, 0, 0, 1, 0, 0];
  const n = t[1].split(",").map(Number);
  return n.length !== 6 || n.some((r) => !Number.isFinite(r)) ? [1, 0, 0, 1, 0, 0] : n;
}
function Qo(e) {
  if (!e || e === "none") return !0;
  const [t, n, r, i, o, s] = Uo(e);
  return Math.abs(t - 1) < 5e-4 && Math.abs(n) < 5e-4 && Math.abs(r) < 5e-4 && Math.abs(i - 1) < 5e-4 && Math.abs(o) < 5e-4 && Math.abs(s) < 5e-4;
}
function er(e) {
  if (!e) return null;
  try {
    const t = e();
    return t ? { left: t.left, top: t.top, width: t.width, height: t.height } : null;
  } catch {
    return null;
  }
}
function Vc(e) {
  const t = e.offsetWidth, n = e.offsetHeight;
  if (t <= 0 && n <= 0) return null;
  const r = getComputedStyle(e);
  if (r.visibility === "hidden") return null;
  const i = e.getBoundingClientRect();
  if (i.width <= 0 && i.height <= 0) return null;
  const [o, s, l, a, d, g] = Uo(r.transform), f = r.transformOrigin.split(" ").map(parseFloat), u = Number.isFinite(f[0]) ? f[0] : 0, m = Number.isFinite(f[1]) ? f[1] : 0, b = u - (o * u + l * m) + d, x = m - (s * u + a * m) + g;
  return {
    left: i.left - b,
    top: i.top - x,
    width: t,
    height: n
  };
}
function _c(e) {
  const t = e.parentElement, n = {};
  let r = t;
  for (; r && r !== e.ownerDocument.documentElement; ) {
    for (const i of Oc)
      !(i in n) && r.hasAttribute(i) && (n[i] = r.getAttribute(i) ?? "");
    r = r.parentElement;
  }
  return {
    ancestorClass: (t == null ? void 0 : t.getAttribute("class")) ?? "",
    ancestorAttrs: n
  };
}
function li(e, t) {
  if (!e.isConnected) return null;
  const n = Vc(e);
  if (!n) return null;
  const r = getComputedStyle(e), i = parseFloat(r.opacity), o = Array.from(e.querySelectorAll("input, textarea")).map((l, a) => {
    const d = l, g = l.tagName === "INPUT" && (d.type === "checkbox" || d.type === "radio");
    return {
      index: a,
      value: l.value,
      ...g ? { checked: d.checked } : {}
    };
  }), s = _c(e);
  return {
    rect: n,
    transform: r.transform || "none",
    opacity: Number.isFinite(i) ? i : 1,
    transformOrigin: r.transformOrigin,
    anchor: t,
    ancestorClass: s.ancestorClass,
    ancestorAttrs: s.ancestorAttrs,
    fields: o,
    scroll: []
  };
}
function qc(e, t, n) {
  if (n.size === 0) return t;
  const r = Array.from(e.querySelectorAll("*")), i = [];
  for (const [o, s] of n) {
    if (!s.top && !s.left) continue;
    const l = o === e ? -1 : r.indexOf(o);
    (l >= 0 || o === e) && i.push({ index: l, top: s.top, left: s.left });
  }
  return i.length ? { ...t, scroll: i } : t;
}
function Wc(e, t) {
  return `translate(${t.left - e.left}px, ${t.top - e.top}px) scale(${t.width / e.width}, ${t.height / e.height})`;
}
function qn(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function lo(e, t, n, r) {
  const i = ++e.current, o = t.getBoundingClientRect();
  t.style.transition = "none", t.style.transform = Wc(o, n), t.style.transformOrigin = "0 0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      e.current === i && (t.style.transition = `transform ${nn}ms ${Xr}, opacity 180ms ease`, t.style.transform = "none", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", r == null || r());
      }, nn + 80));
    });
  });
}
function Zo(e, t) {
  const n = t.left + t.width / 2, r = t.top + t.height / 2;
  return {
    x: n < e.left ? 0 : n > e.left + e.width ? 1 : 0.5,
    y: r < e.top ? 0 : r > e.top + e.height ? 1 : 0.5
  };
}
function Jo(e, t) {
  const n = (t == null ? void 0 : t()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = e.getBoundingClientRect();
  return Zo({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function jc(e, t, n, r) {
  const i = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${Nn})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === i && requestAnimationFrame(() => {
      if (e.current !== i) return;
      const o = Jo(t, n);
      t.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, t.style.transition = `transform ${nn}ms ${Xr}, opacity ${Ai}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "", r == null || r());
      }, nn + 60);
    });
  });
}
function Gc(e, t, n, r) {
  const i = ++e.current, o = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, s = getComputedStyle(t), l = parseFloat(s.opacity), a = !Qo(s.transform) || Number.isFinite(l) && l < 0.999, d = Jo(t, n);
  t.style.transition = `transform ${nn}ms ${Xr}, opacity ${Ai}ms ease`, a || (t.style.transformOrigin = `${d.x * 100}% ${d.y * 100}%`), t.style.transform = a ? `matrix(${Nn}, 0, 0, ${Nn}, 0, 0)` : `scale(${Nn})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === i && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== i || t.isConnected || (t.style.transition = o.transition, t.style.transform = o.transform, t.style.transformOrigin = o.transformOrigin, t.style.opacity = o.opacity, t.style.pointerEvents = o.pointerEvents, t.style.visibility = o.visibility);
    }));
  }, nn + 60);
}
function Yc(e, t, n, r) {
  const i = e.cloneNode(!0), o = e.getBoundingClientRect(), s = r ?? null, l = s ? s.rect : o.width > 0 || o.height > 0 ? o : n ?? o, a = { left: l.left, top: l.top, width: l.width, height: l.height };
  let d = (s == null ? void 0 : s.anchor) ?? null;
  !d && (!s || e.isConnected) && (d = er(t));
  const g = d ? Zo({ left: a.left, top: a.top, width: a.width, height: a.height }, d) : { x: 0.5, y: 0.5 }, f = s ? s.opacity : 1, u = s ? !Qo(s.transform) || Number.isFinite(f) && f < 0.999 : !1;
  i.setAttribute("data-morph-clone", ""), i.setAttribute("aria-hidden", "true"), i.style.pointerEvents = "none", i.style.position = "fixed", i.style.margin = "0", i.style.visibility = "visible", i.style.transition = "none", s && (i.style.width = `${a.width}px`, i.style.height = `${a.height}px`, i.style.boxSizing = "border-box"), s && u ? (i.style.transformOrigin = s.transformOrigin, i.style.transform = s.transform, i.style.opacity = String(Number.isFinite(f) ? f : 1)) : (i.style.transformOrigin = `${g.x * 100}% ${g.y * 100}%`, i.style.transform = "none", i.style.opacity = s ? String(Number.isFinite(f) ? f : 1) : "");
  const m = e.ownerDocument, b = m.createElement("div");
  if (b.setAttribute("data-morph-clone-shell", ""), b.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;margin:0;border:0;padding:0;pointer-events:none;", s != null && s.ancestorClass && b.setAttribute("class", s.ancestorClass), s != null && s.ancestorAttrs)
    for (const [k, v] of Object.entries(s.ancestorAttrs)) b.setAttribute(k, v);
  b.appendChild(i), m.body.appendChild(b);
  const x = Yr(b.parentElement, m);
  s && (i.style.width = `${a.width / (x.scale.x || 1)}px`, i.style.height = `${a.height / (x.scale.y || 1)}px`);
  const y = Ni({ x: a.left, y: a.top }, x.origin, x.scale);
  if (i.style.left = `${y.x}px`, i.style.top = `${y.y}px`, s) {
    const k = Array.from(i.querySelectorAll("*"));
    for (const T of s.scroll) {
      const A = T.index === -1 ? i : k[T.index];
      A && (A.scrollTop = T.top, A.scrollLeft = T.left);
    }
    const v = i.querySelectorAll("input, textarea");
    for (const T of s.fields) {
      const A = v[T.index];
      A && (T.checked !== void 0 ? A.checked = T.checked : A.value = T.value);
    }
  }
  i.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      i.isConnected && (i.style.transition = `transform ${nn}ms ${Xr}, opacity ${Ai}ms ease`, i.style.transform = u ? `matrix(${Nn}, 0, 0, ${Nn}, 0, 0)` : `scale(${Nn})`, i.style.opacity = "0", window.setTimeout(() => {
        i.isConnected && i.remove(), b.isConnected && b.remove();
      }, nn + 60));
    });
  });
}
function hr(e) {
  const t = $(null), [n, r] = fe(!1), i = $(null), o = $(null), s = $(null), l = $(/* @__PURE__ */ new Map()), a = $(!1), d = $(0), g = ce((v) => {
    if (e.ref && (e.ref.current = v), v) {
      d.current = 0, t.current = v, a.current = !1, o.current = null, l.current.clear();
      const _ = er(b.current);
      _ && (s.current = _);
      const V = v.getBoundingClientRect();
      (V.width > 0 || V.height > 0) && (i.current = { left: V.left, top: V.top, width: V.width, height: V.height });
      const oe = li(v, s.current);
      oe && (o.current = oe), r(!0);
      return;
    }
    const T = t.current, A = ++d.current;
    queueMicrotask(() => {
      if (A !== d.current || t.current !== T || (t.current = null, r(!1), !T || !e.cloneOnUnmount) || T.style.visibility === "hidden" || !qn(y.current) || !u.current && !a.current) return;
      const _ = o.current;
      a.current = !1, _ && Yc(
        T,
        b.current,
        i.current,
        qc(T, _, l.current)
      );
    });
  }, []), f = ce(() => {
    const v = t.current;
    if (!v || !v.isConnected) return;
    const T = er(b.current);
    T && (s.current = T);
    const A = li(v, s.current);
    if (A && (o.current = A), getComputedStyle(v).transform === "none") {
      const V = v.getBoundingClientRect();
      (V.width > 0 || V.height > 0) && (i.current = { left: V.left, top: V.top, width: V.width, height: V.height });
    }
  }, []), u = $(e.visible);
  u.current = e.visible;
  const m = $(e.visible), b = $(e.anchor ?? null);
  b.current = e.anchor ?? null;
  const x = $(e.onClosed);
  x.current = e.onClosed;
  const y = $(e.morph !== !1);
  y.current = e.morph !== !1;
  const k = $(0);
  return Oe(() => {
    if (!n || !u.current || !qn(y.current)) return;
    const v = t.current;
    v && (a.current = !1, jc(k, v, b.current));
  }, [n, e.visible]), he(() => {
    if (!n) return;
    let v = 0;
    const T = () => {
      v = 0, f(), v = requestAnimationFrame(T);
    };
    return v = requestAnimationFrame(T), () => {
      v && cancelAnimationFrame(v);
    };
  }, [n, f]), he(() => {
    if (!n) return;
    const v = t.current;
    if (!v) return;
    const T = (A) => {
      const _ = A.target;
      if (!_ || _.nodeType !== 1) return;
      const V = _;
      l.current.set(V, { top: V.scrollTop, left: V.scrollLeft });
    };
    return v.addEventListener("scroll", T, !0), () => v.removeEventListener("scroll", T, !0);
  }, [n]), Oe(() => {
    var oe;
    const v = m.current;
    if (m.current = e.visible, e.visible || !v) return;
    const T = t.current;
    if (!T || !qn(y.current)) {
      a.current = !1, (oe = x.current) == null || oe.call(x);
      return;
    }
    a.current = !0;
    const A = er(b.current);
    A && (s.current = A);
    const _ = li(T, s.current);
    _ && (o.current = _), Gc(k, T, () => s.current ?? er(b.current), () => {
      var te;
      a.current = !1, (te = x.current) == null || te.call(x);
    });
  }, [e.visible]), he(() => {
    if (!n || !u.current) return;
    const v = (T) => {
      const A = t.current;
      A && A.contains(T.target) && T.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", v, { capture: !0 }), () => document.removeEventListener("wheel", v, { capture: !0 });
  }, [n]), he(() => {
    if (!n || !u.current) return;
    const v = (T) => {
      const A = t.current;
      A && A.contains(T.target) && T.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", v, { capture: !0 }), () => document.removeEventListener("touchmove", v, { capture: !0 });
  }, [n]), g;
}
const Xc = "ui-kit:floating-engine", es = Qt(void 0);
function Eu({ mode: e = "legacy", children: t }) {
  return /* @__PURE__ */ h(es.Provider, { value: e, children: t });
}
function Xn() {
  const e = Ut(es);
  if (e !== void 0) return e;
  try {
    if (typeof localStorage < "u" && localStorage.getItem(Xc) === "next")
      return "next";
  } catch {
  }
  return "legacy";
}
const uo = /* @__PURE__ */ new WeakMap(), Uc = "position:fixed;left:0;top:0;width:0;height:0;overflow:visible;pointer-events:none;z-index:2147483000;margin:0;border:0;padding:0;box-sizing:border-box;";
function Qc(e, t) {
  e.setAttribute("data-floating-layer", ""), e.style.cssText = Uc;
  const n = t.body ?? t.documentElement;
  return n && !e.isConnected && n.appendChild(e), e;
}
function Xt(e) {
  var o;
  const t = e ?? (typeof document < "u" ? document : null);
  if (!t) return null;
  const n = uo.get(t);
  if (n && n.isConnected) return n;
  const i = ((o = t.querySelector) == null ? void 0 : o.call(t, "[data-floating-layer]")) ?? t.createElement("div");
  return uo.set(t, i), Qc(i, t);
}
function Cu(e) {
  const t = wn(), n = e === void 0 ? t : e;
  return n ? Xt(n) : null;
}
const Zc = "[data-menu-items], [data-im-list], [data-search-scroller]", fo = 0.01;
function Jc(e) {
  const t = /* @__PURE__ */ new Map(), n = (r, i) => {
    if (t.has(r)) return;
    const o = r.scrollTop, s = r.scrollLeft;
    !Number.isFinite(o) || !Number.isFinite(s) || (i || o !== 0 || s !== 0) && t.set(r, { element: r, top: o, left: s });
  };
  n(e, !0);
  for (const r of e.querySelectorAll(Zc))
    n(r, !0);
  for (const r of e.querySelectorAll("*"))
    n(r, !1);
  return [...t.values()];
}
function ts(e, t) {
  const n = `${t}px`;
  if (e.style.maxHeight === n) return;
  const r = Jc(e);
  e.style.maxHeight = n, ea(r);
}
function ea(e) {
  const t = [];
  for (const n of e) {
    const r = n.element;
    if (!r.isConnected) continue;
    const i = Number.isFinite(r.scrollHeight) ? r.scrollHeight : 0, o = Number.isFinite(r.clientHeight) ? r.clientHeight : 0, s = Number.isFinite(r.scrollWidth) ? r.scrollWidth : 0, l = Number.isFinite(r.clientWidth) ? r.clientWidth : 0, a = Math.max(0, i - o), d = Math.max(0, s - l), g = Math.min(n.top, a), f = Math.min(n.left, d), u = Math.abs(r.scrollTop - g) > fo, m = Math.abs(r.scrollLeft - f) > fo;
    (u || m) && t.push({ element: r, top: g, left: f, writeTop: u, writeLeft: m });
  }
  for (const n of t)
    n.writeTop && (n.element.scrollTop = n.top), n.writeLeft && (n.element.scrollLeft = n.left);
}
const ui = typeof window < "u" ? Oe : he;
function Mi(e) {
  return typeof e == "object" && e !== null && "current" in e;
}
function ns(e) {
  if (typeof e == "function") return null;
  const t = Mi(e) ? e.current : e;
  return t && typeof t.getBoundingClientRect == "function" ? t : null;
}
function ho(e, t) {
  if (t) {
    const n = Mi(t) ? t.current : t;
    if (n && typeof n.getBoundingClientRect == "function") return n;
  }
  return ns(e);
}
function go(e) {
  return Number.isFinite(e.left) && Number.isFinite(e.top) && Number.isFinite(e.width) && Number.isFinite(e.height);
}
function mo(e) {
  return Number.isFinite(e.x) && Number.isFinite(e.y) && Number.isFinite(e.width) && Number.isFinite(e.height);
}
function ta(e, t) {
  if (typeof e == "function") {
    const o = e();
    if (!o) return null;
    const s = { left: o.x, top: o.y, width: o.width, height: o.height };
    return go(s) ? s : null;
  }
  const n = Mi(e) ? e.current : e;
  if (!n || !n.isConnected || n.ownerDocument !== t) return null;
  const r = n.getBoundingClientRect(), i = { left: r.left, top: r.top, width: r.width, height: r.height };
  return go(i) ? i : null;
}
function na(e) {
  const t = e.split("-")[0];
  return t === "top" || t === "right" || t === "bottom" || t === "left" ? t : "bottom";
}
function rs(e) {
  return {
    x: e.x,
    y: e.y,
    left: e.x,
    top: e.y,
    right: e.x + e.width,
    bottom: e.y + e.height,
    width: e.width,
    height: e.height
  };
}
function ra(e) {
  var a;
  const t = e;
  if (!t) return { width: 0, height: 0 };
  const n = ((a = t.ownerDocument) == null ? void 0 : a.defaultView) ?? null;
  let r = 0, i = 0;
  if (n)
    try {
      const d = n.getComputedStyle(t);
      r = Number.parseFloat(d.width) || 0, i = Number.parseFloat(d.height) || 0;
    } catch {
      r = 0, i = 0;
    }
  const o = !!(n && t instanceof n.HTMLElement), s = o ? t.offsetWidth : r, l = o ? t.offsetHeight : i;
  return (Math.round(r) !== s || Math.round(i) !== l) && (r = s, i = l), { width: r, height: i };
}
function is(e, t, n) {
  const r = e.layer.ownerDocument;
  let i = null, o = null;
  const s = (l) => {
    var g;
    const a = ra(l), d = (g = n == null ? void 0 : n.floatingHeight) == null ? void 0 : g.call(n, l);
    return d == null ? a : { width: a.width, height: d };
  };
  return {
    getElementRects: ({ reference: l, floating: a }) => (i = l, o = a, {
      reference: t,
      floating: { x: 0, y: 0, ...s(a) }
    }),
    getClippingRect: () => e.viewport,
    getDimensions: (l) => l === i ? { width: t.width, height: t.height } : s(l),
    getOffsetParent: () => null,
    isElement: () => !1,
    getDocumentElement: () => r.documentElement,
    getClientRects: (l) => [
      rs(
        l === o ? { x: 0, y: 0, ...s(l) } : t
      )
    ],
    isRTL: (l) => {
      const a = r.defaultView;
      if (!a) return !1;
      try {
        return a.getComputedStyle(l).direction === "rtl";
      } catch {
        return !1;
      }
    },
    getScale: () => ({ x: 1, y: 1 }),
    convertOffsetParentRelativeRectToViewportRelativeRect: ({ rect: l }) => l
  };
}
function Ur({
  open: e,
  anchor: t,
  panelRef: n,
  contentRef: r,
  layer: i,
  placement: o = "bottom-start",
  gap: s = 4,
  padding: l = 8,
  maxHeight: a,
  minHeight: d = 32,
  refreshKey: g,
  anchorElement: f,
  onPosition: u
}) {
  const m = $(t);
  m.current = t;
  const b = $(f);
  b.current = f;
  const x = $(u);
  x.current = u;
  const y = typeof t == "function" ? null : t, k = $(null), v = $(null), T = $(null);
  ui(() => {
    if (!e) return;
    const A = n.current, _ = (i == null ? void 0 : i.ownerDocument) ?? (A == null ? void 0 : A.ownerDocument) ?? (typeof document < "u" ? document : null), V = (_ == null ? void 0 : _.defaultView) ?? null;
    if (!_ || !V || !(i ?? Xt(_))) return;
    let te = 0, p = !1, D = 0, C = /* @__PURE__ */ new Set(), M = null;
    const R = (W) => typeof V.requestAnimationFrame == "function" ? V.requestAnimationFrame(W) : V.setTimeout(() => W(Date.now()), 16), Q = (W) => {
      typeof V.cancelAnimationFrame == "function" ? V.cancelAnimationFrame(W) : V.clearTimeout(W);
    }, H = () => {
      if (p) return;
      const W = n.current;
      if (!W || !W.isConnected) return;
      const E = (r == null ? void 0 : r.current) ?? W, ae = W.ownerDocument, ie = i && i.ownerDocument === ae ? i : Xt(ae);
      if (!ie || !ie.isConnected) return;
      const se = ta(m.current, ae);
      if (!se) return;
      const Z = Wr(ie), Me = Z.viewport, Se = Pr(se, Z.origin, Z.scale);
      if (!mo(Se) || !mo(Me)) return;
      const Pe = a ?? Number.POSITIVE_INFINITY, le = Math.min(d, Pe), De = Math.max(0, W.offsetHeight - E.offsetHeight), Y = Math.max(le, Math.ceil(E.scrollHeight + De)), xe = Math.min(Y, Pe);
      let ke = xe, _e = !0;
      const Te = ns(m.current), Ie = Te && Te.ownerDocument === ae ? Te : void 0, Ke = {
        getBoundingClientRect: () => rs(Se),
        contextElement: Ie
      }, K = is(Z, Se, {
        floatingHeight: (me) => _e && me === W ? xe : null
      }), de = ++D;
      Ir(Ke, W, {
        strategy: "absolute",
        placement: o,
        platform: K,
        middleware: [
          Fr(s),
          Hr({ padding: l, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          zr({ padding: l }),
          Io({
            padding: l,
            apply({ availableHeight: me }) {
              _e = !1, ke = Math.max(le, Math.floor(Math.min(Pe, me))), ts(W, ke);
            }
          })
        ]
      }).then(({ x: me, y: ye, placement: Ze }) => {
        p || de !== D || n.current !== W || !Number.isFinite(me) || !Number.isFinite(ye) || x.current({
          left: Math.round(me),
          top: Math.round(ye),
          maxH: ke,
          side: na(Ze),
          ready: !0
        });
      }).catch(() => {
      });
    }, G = () => {
      p || te || (te = R(() => {
        te = 0, p || H();
      }));
    }, L = Ro(
      V,
      () => {
        const W = ho(m.current, b.current);
        return W && W.ownerDocument === _ ? W : null;
      },
      G
    ), re = V.ResizeObserver ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0), ee = () => {
      let W = L.sync();
      if (!M) return W;
      const E = /* @__PURE__ */ new Set(), ae = n.current;
      ae && ae.ownerDocument === _ && E.add(ae);
      const ie = r == null ? void 0 : r.current;
      ie && ie.ownerDocument === _ && E.add(ie);
      const se = ho(m.current, b.current);
      se && se.ownerDocument === _ && E.add(se);
      for (const Z of C)
        E.has(Z) || (M.unobserve(Z), W = !0);
      for (const Z of E)
        C.has(Z) || (M.observe(Z), W = !0);
      return C = E, W;
    };
    re && (M = new re(G)), k.current = G, v.current = () => {
      ee() && G();
    };
    const ne = Gn(V, _, {
      onChange: G,
      ignoreScrollTarget: (W) => {
        var ae, ie;
        const E = W;
        return !E || typeof E.nodeType != "number" ? !1 : !!((ae = n.current) != null && ae.contains(E) || (ie = r == null ? void 0 : r.current) != null && ie.contains(E));
      }
    });
    return ee(), H(), () => {
      p = !0, D += 1, te && Q(te), ne(), L.stop(), M == null || M.disconnect(), C = /* @__PURE__ */ new Set(), k.current === G && (k.current = null), v.current && (v.current = null);
    };
  }, [e, i, o, s, l, a, d, n, r, y]), ui(() => {
    var A;
    (A = v.current) == null || A.call(v);
  }), ui(() => {
    var A, _;
    if (!e) {
      T.current = null;
      return;
    }
    if (T.current !== !0) {
      T.current = !0;
      return;
    }
    (A = v.current) == null || A.call(v), (_ = k.current) == null || _.call(k);
  }, [g, e]);
}
const ia = /* @__PURE__ */ new Set([
  "checkbox",
  "radio",
  "range",
  "color",
  "file",
  "image",
  "button",
  "submit",
  "reset",
  "hidden"
]), oa = 8, Jn = 0.01, sa = { x: 0, y: 0, width: 0, height: 0 }, Or = {
  viewport: sa,
  keyboardInset: 0,
  editableActive: !1
};
function ca(e) {
  if (!e) return !1;
  const t = e;
  return t.tagName === "TEXTAREA" ? !t.readOnly && !t.disabled : t.tagName === "INPUT" ? !t.readOnly && !t.disabled && !ia.has((t.type || "text").toLowerCase()) : t.isContentEditable === !0;
}
function aa(e, t) {
  return e.editableActive === t.editableActive && Math.abs(e.keyboardInset - t.keyboardInset) < Jn && Math.abs(e.viewport.x - t.viewport.x) < Jn && Math.abs(e.viewport.y - t.viewport.y) < Jn && Math.abs(e.viewport.width - t.viewport.width) < Jn && Math.abs(e.viewport.height - t.viewport.height) < Jn;
}
function os(e) {
  return e.nodeType === 9 ? e : e.ownerDocument ?? null;
}
function la(e) {
  return e.body ?? e.documentElement ?? null;
}
function ua(e) {
  var d;
  const t = os(e), n = (t == null ? void 0 : t.defaultView) ?? null;
  if (!t || !n) return Or;
  const r = la(t), i = r ? Wr(r) : null, o = i ? {
    x: i.origin.x + i.viewport.x * i.scale.x,
    y: i.origin.y + i.viewport.y * i.scale.y,
    width: i.viewport.width * i.scale.x,
    height: i.viewport.height * i.scale.y
  } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight }, s = ((d = n.visualViewport) == null ? void 0 : d.scale) ?? 1, l = n.innerHeight, a = Js(l, o.height, s);
  return {
    viewport: o,
    keyboardInset: a,
    editableActive: ca(t.activeElement)
  };
}
function da(e) {
  const t = e.ownerDocument, n = t.defaultView;
  if (!n) return null;
  let r = e.parentElement;
  for (; r && r !== t.body && r !== t.documentElement; ) {
    const i = n.getComputedStyle(r).overflowY;
    if (/(auto|scroll|overlay)/.test(i) && r.scrollHeight > r.clientHeight + 1)
      return r;
    r = r.parentElement;
  }
  return null;
}
function ss(e, t, n = oa) {
  if (!e || !e.isConnected || t.width <= 0 || t.height <= 0) return;
  const r = e.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return;
  const i = t.y + n, o = t.y + t.height - n;
  if (o <= i || r.top >= i && r.bottom <= o) return;
  const s = r.top - i, l = r.bottom - o, a = o - i;
  let d = 0;
  if (r.height > a ? d = Math.abs(s) <= Math.abs(l) ? s : l : l > 0 ? d = l : s < 0 && (d = s), Math.abs(d) < 1) return;
  const g = da(e);
  g && g.scrollBy({ top: d });
}
function fa(e) {
  const t = os(e), n = (t == null ? void 0 : t.defaultView) ?? null;
  let r = Or;
  const i = /* @__PURE__ */ new Set();
  let o = null, s = null, l = !1;
  const a = () => {
    if (!t || !n) return;
    const f = ua(t);
    if (!aa(r, f)) {
      r = f;
      for (const u of [...i]) u();
    }
  }, d = () => {
    if (!(!n || s))
      if (typeof n.requestAnimationFrame == "function") {
        const f = n.requestAnimationFrame(() => {
          s = null, a();
        });
        s = () => n.cancelAnimationFrame(f);
      } else {
        const f = n.setTimeout(() => {
          s = null, a();
        }, 16);
        s = () => n.clearTimeout(f);
      }
  };
  return {
    getSnapshot: () => r,
    subscribe: (f) => (l || (l = !0, n && t && (a(), o = Gn(n, t, { onChange: d }))), i.add(f), () => {
      i.delete(f) && (i.size > 0 || !l || (l = !1, o == null || o(), o = null, s == null || s(), s = null, r = Or));
    }),
    refresh: a
  };
}
const po = /* @__PURE__ */ new WeakMap();
function ha(e) {
  let t = po.get(e);
  return t || (t = fa(e), po.set(e, t)), t;
}
const ga = () => () => {
}, yo = () => Or, ma = [
  "[data-glide-overlay]",
  "[data-glide-overlay-layer]",
  "[data-glide-sheet]",
  "[data-glide-cell-rect]",
  "[data-modal-stack]",
  '[role="dialog"]',
  '[aria-modal="true"]',
  "dialog[open]"
].join(", ");
function pa(e) {
  return !e || typeof e.closest != "function" ? !1 : e.closest(ma) !== null;
}
function gr(e = {}) {
  const t = wn(), n = e.layer ?? null, r = e.doc ?? t ?? (n == null ? void 0 : n.ownerDocument) ?? null, i = e.enabled ?? !0, o = Ge(() => !i || !r ? null : ha(r), [i, r]), s = o ? o.subscribe : ga, l = o ? o.getSnapshot : yo, a = Us(s, l, yo), d = ce((g, f) => {
    !o || Zs(g == null ? void 0 : g.ownerDocument.defaultView) || ss(g, o.getSnapshot().viewport, f == null ? void 0 : f.margin);
  }, [o]);
  return Ge(() => ({ ...a, revealElement: d }), [a, d]);
}
function ya(e, t = {}) {
  const { margin: n, ...r } = t, { viewport: i, revealElement: o } = gr(r), s = ce((a) => {
    const d = a ?? e.current;
    !d || pa(d) || o(d, { margin: n });
  }, [o, e, n]), l = ce(() => s(), [s]);
  return he(() => {
    const a = e.current;
    if (!a) return;
    const d = a.ownerDocument.activeElement;
    d && (d === a || a.contains(d)) && s(a);
  }, [i, s, e]), Ge(() => ({ reveal: s, onFocus: l }), [s, l]);
}
let Kn = null;
function cs(e) {
  return Kn == null || Kn(), Kn = e, () => {
    Kn === e && (Kn = null);
  };
}
const mr = typeof window < "u", Tu = mr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Du() {
  return mr && window.matchMedia("(max-width: 600px)").matches;
}
function $u(e) {
  return e === "touch" || e === "pen";
}
let Vn = null;
const pi = /* @__PURE__ */ new Set();
mr && window.addEventListener("pointerdown", (e) => {
  Vn = e.pointerType, pi.forEach((t) => t());
}, !0);
function Nu() {
  return Vn;
}
function Au() {
  const [, e] = fe(0), t = $(Vn);
  return he(() => {
    const n = () => {
      t.current !== Vn && (t.current = Vn, e((r) => r + 1));
    };
    return pi.add(n), () => {
      pi.delete(n);
    };
  }, []), Vn;
}
const as = ["(any-hover: hover)", "(any-pointer: fine)"];
function ls() {
  return mr ? as.some((e) => window.matchMedia(e).matches) : !1;
}
let Vr = ls();
const yi = /* @__PURE__ */ new Set();
function vo(e) {
  Vr !== e && (Vr = e, yi.forEach((t) => t()));
}
var Po;
if (mr) {
  const e = () => vo(ls());
  for (const s of as) {
    const l = window.matchMedia(s);
    (Po = l.addEventListener) == null || Po.call(l, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || vo(!0));
  });
  let n = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (s) => {
    s.pointerType !== "pen" || s.button !== 0 || (n = { x: s.clientX, y: s.clientY });
  }, !0), window.addEventListener("pointerup", (s) => {
    if (s.pointerType !== "pen") return;
    const l = n;
    if (n = null, !l || Math.hypot(s.clientX - l.x, s.clientY - l.y) > 8) return;
    const a = s.target;
    if (!a || !a.isConnected) return;
    if (a instanceof HTMLInputElement && o.has(a.type)) {
      try {
        a.showPicker();
      } catch {
      }
      return;
    }
    const d = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    d[i] = !0, r = { x: s.clientX, y: s.clientY, time: Date.now() }, a.dispatchEvent(d);
  }, !0), window.addEventListener("click", (s) => {
    s[i] || r && Date.now() - r.time < 1e3 && Math.hypot(s.clientX - r.x, s.clientY - r.y) < 12 && (s.preventDefault(), s.stopPropagation());
  }, !0);
}
function va() {
  return Vr;
}
function Mu() {
  const [, e] = fe(0);
  return he(() => {
    const t = () => e((n) => n + 1);
    return yi.add(t), () => {
      yi.delete(t);
    };
  }, []), Vr;
}
const ba = 14, wa = 900, us = 1e3;
let Bn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  Bn = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const ka = 12;
function ds(e, t) {
  const n = Date.now() - Bn.at < us, r = Math.hypot(t.clientX - Bn.x, t.clientY - Bn.y) <= ka, i = !!Bn.target && e.contains(Bn.target);
  return kt && n && r && !i;
}
function xa() {
  const e = $(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && ds(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function Mn(e, t = !1) {
  const n = xa(), r = $(null), i = $(0), o = (g, f, u) => {
    let m = 0;
    const b = () => {
      g.removeEventListener("click", x, !0), g.removeEventListener("pointerdown", y, !0), m && window.clearTimeout(m);
    }, x = (k) => {
      if (Math.hypot(k.clientX - f, k.clientY - u) > 14) {
        b();
        return;
      }
      k.preventDefault(), k.stopImmediatePropagation(), b();
    }, y = () => b();
    g.addEventListener("click", x, !0), g.addEventListener("pointerdown", y, !0), m = window.setTimeout(b, 600);
  }, s = (g) => {
    !kt || t || g.pointerType !== "touch" || (r.current = { x: g.clientX, y: g.clientY, t: Date.now(), doc: g.currentTarget.ownerDocument });
  }, l = (g) => {
    if (!kt || t || g.pointerType !== "touch") return;
    const f = r.current;
    if (r.current = null, !f) return;
    if (Math.hypot(g.clientX - f.x, g.clientY - f.y) > ba) {
      o(f.doc, g.clientX, g.clientY);
      return;
    }
    if (Date.now() - f.t > wa) return;
    i.current = Date.now();
    const u = g.currentTarget;
    e(), u.click(), o(f.doc, g.clientX, g.clientY);
  }, a = () => {
    r.current = null;
  }, d = () => Date.now() - i.current < us;
  return {
    onPointerDown: s,
    onPointerUp: l,
    onPointerCancel: a,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: d
  };
}
function _t({
  type: e = "button",
  disabled: t,
  onClick: n,
  onPointerDown: r,
  onPointerUp: i,
  onPointerCancel: o,
  children: s,
  ...l
}) {
  const a = Mn(() => {
  }, !!t);
  return /* @__PURE__ */ h(
    "button",
    {
      ...l,
      type: e,
      disabled: t,
      onPointerDown: (d) => {
        a.onPointerDown(d), r == null || r(d);
      },
      onPointerUp: (d) => {
        a.onPointerUp(d), i == null || i(d);
      },
      onPointerCancel: (d) => {
        a.onPointerCancel(), o == null || o(d);
      },
      onClick: (d) => {
        if (a.onClick(d), a.takeGhost()) {
          d.preventDefault();
          return;
        }
        n == null || n(d);
      },
      children: s
    }
  );
}
function Sa(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function Nr(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function Ea(e) {
  return e ? {
    left: Nr(e, "--ui-safe-area-left"),
    right: Nr(e, "--ui-safe-area-right"),
    top: Nr(e, "--ui-safe-area-top"),
    bottom: Nr(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function Ca(e, t, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, o = Math.max(e.x, i.x), s = Math.max(e.y, i.y), l = Math.min(e.x + e.width, i.x + i.width), a = Math.min(e.y + e.height, i.y + i.height), d = {
    x: o,
    y: s,
    width: Math.max(0, l - o),
    height: Math.max(0, a - s)
  };
  return { visual: e, layout: t, safe: n, usable: d, scale: r > 0 ? r : 1 };
}
function Wn(e) {
  var o;
  const t = Sa(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = Ea(e.document), i = typeof ((o = e.visualViewport) == null ? void 0 : o.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return Ca(t, n, r, i);
}
function fs(e) {
  const t = (l) => Math.round(l), n = (l) => Math.round(l * 100) / 100, { visual: r, layout: i, safe: o, usable: s } = e;
  return [
    t(r.x),
    t(r.y),
    t(r.width),
    t(r.height),
    t(i.width),
    t(i.height),
    t(o.left),
    t(o.right),
    t(o.top),
    t(o.bottom),
    t(s.x),
    t(s.y),
    t(s.width),
    t(s.height),
    n(e.scale)
  ].join("|");
}
const nr = /* @__PURE__ */ new WeakMap();
function Ta(e, t) {
  const n = nr.get(e);
  if (!n) return;
  n.raf = 0;
  const r = Wn(e), i = fs(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const o of [...t]) o(r);
  }
}
function Da(e) {
  const t = /* @__PURE__ */ new Set(), n = Wn(e), r = {
    refs: 0,
    callbacks: t,
    lastKey: fs(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const l = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (a) => setTimeout(() => a(Date.now()), 0);
    r.raf = l(() => Ta(e, t));
  }, o = e.visualViewport, s = e.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), e.addEventListener("resize", i), e.addEventListener("orientationchange", i), e.addEventListener("pageshow", i), s == null || s.addEventListener("focusin", i, !0), s == null || s.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), e.removeEventListener("resize", i), e.removeEventListener("orientationchange", i), e.removeEventListener("pageshow", i), s == null || s.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("focusout", i, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, nr.set(e, r), r;
}
function $a(e, t) {
  let n = nr.get(e);
  return n || (n = Da(e)), n.refs += 1, n.callbacks.add(t), t(Wn(e)), () => {
    const r = nr.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), nr.delete(e)));
  };
}
const Na = 384;
function Li({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: s = 8,
  maxHeight: l,
  minHeight: a = 32,
  onPosition: d
}) {
  const g = _o(), f = $(g);
  f.current = g;
  const u = $(d);
  u.current = d;
  const m = $(null);
  Oe(() => {
    if (!n) return;
    let b = 0, x = !1;
    const y = () => {
      b || (b = requestAnimationFrame(k));
    }, k = () => {
      if (b = 0, x) return;
      const C = f.current, M = e.current, R = t.current;
      if (!C || !M || !R || !R.isConnected || R.ownerDocument !== C.document || M.ownerDocument !== C.document) return;
      const Q = (r == null ? void 0 : r.current) ?? R, H = Wn(C).usable, G = l ?? Number.POSITIVE_INFINITY, L = Math.min(a, G), re = Math.max(0, R.offsetHeight - Q.offsetHeight), ee = Math.max(L, Math.ceil(Q.scrollHeight + re)), ne = Math.min(ee, G);
      let W = ne, E = !0;
      const ae = {
        ...so,
        getElementRects: async (Z) => {
          const Me = await so.getElementRects(Z);
          return E ? { ...Me, floating: { ...Me.floating, height: ne } } : Me;
        }
      }, ie = i == null ? void 0 : i.current;
      Ir(ie ? {
        getBoundingClientRect: () => ({
          left: ie.left,
          top: ie.top,
          width: ie.width,
          height: ie.height,
          right: ie.left + ie.width,
          bottom: ie.top + ie.height,
          x: ie.left,
          y: ie.top,
          toJSON: () => {
          }
        })
      } : M, R, {
        strategy: "fixed",
        placement: "bottom-start",
        platform: ae,
        middleware: [
          Fr(o),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Hr({ boundary: H, padding: s, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          zr({ boundary: H, padding: s }),
          Io({
            boundary: H,
            padding: s,
            apply({ availableHeight: Z }) {
              E = !1, W = Math.max(L, Math.floor(Math.min(G, Z))), ts(R, W);
            }
          })
        ]
      }).then(({ x: Z, y: Me, placement: Se }) => {
        x || t.current !== R || !Number.isFinite(Z) || !Number.isFinite(Me) || u.current({
          top: Math.round(Me),
          left: Math.round(Z),
          maxH: W,
          side: Se.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    k();
    const v = f.current, T = (v == null ? void 0 : v.document) ?? null, A = (C) => {
      const M = C ?? (v ? Wn(v) : null);
      M && M.scale > 1 || y();
    }, _ = (C) => {
      var R, Q;
      const M = C.target;
      M && ((R = t.current) != null && R.contains(M) || (Q = r == null ? void 0 : r.current) != null && Q.contains(M)) || y();
    }, V = v ? $a(v, A) : () => {
    };
    T == null || T.addEventListener("scroll", _, { capture: !0, passive: !0 });
    const oe = v ? Ro(v, () => {
      var R;
      const C = e.current, M = (R = f.current) == null ? void 0 : R.document;
      return C && M && C.ownerDocument === M ? C : null;
    }, y) : null;
    let te = null, p = /* @__PURE__ */ new Set();
    const D = () => {
      var L;
      let C = (oe == null ? void 0 : oe.sync()) ?? !1;
      if (!te) return C;
      const M = (L = f.current) == null ? void 0 : L.document;
      if (!M) return C;
      const R = /* @__PURE__ */ new Set(), Q = e.current;
      Q && Q.ownerDocument === M && R.add(Q);
      const H = t.current;
      H && H.ownerDocument === M && R.add(H);
      const G = r == null ? void 0 : r.current;
      G && G.ownerDocument === M && R.add(G);
      for (const re of p)
        R.has(re) || (te.unobserve(re), C = !0);
      for (const re of R)
        p.has(re) || (te.observe(re), C = !0);
      return p = R, C;
    };
    return typeof ResizeObserver < "u" && (te = new ResizeObserver(() => y())), m.current = () => {
      D() && y();
    }, D(), () => {
      x = !0, b && cancelAnimationFrame(b), V(), T == null || T.removeEventListener("scroll", _, { capture: !0 }), oe == null || oe.stop(), te == null || te.disconnect(), p = /* @__PURE__ */ new Set(), m.current && (m.current = null);
    };
  }, [n, e, t, r, i, o, s, l, a]), Oe(() => {
    var b;
    (b = m.current) == null || b.call(m);
  });
}
const hs = Qt(null);
function gs(e, t) {
  const n = e.mode ?? (t == null ? void 0 : t.mode) ?? "dark", r = e.surface ?? (t == null ? void 0 : t.surface) ?? "neutral", i = e.context ?? (t == null ? void 0 : t.context) ?? "surface", o = e.accent ?? (t == null ? void 0 : t.identityAccent) ?? "zinc", s = e.accent !== void 0 && e.surface === void 0 && e.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function ms({ theme: e, children: t }) {
  return /* @__PURE__ */ h(hs.Provider, { value: e, children: t });
}
function Lu({ mode: e, accent: t, surface: n, context: r, children: i }) {
  const o = un();
  return /* @__PURE__ */ h(ms, { theme: gs({ mode: e, accent: t, surface: n, context: r }, o), children: i });
}
function Pu({ mode: e, accent: t, surface: n, context: r, children: i, className: o, style: s }) {
  const l = un(), a = gs({ mode: e, accent: t, surface: n, context: r }, l);
  return /* @__PURE__ */ h(ms, { theme: a, children: /* @__PURE__ */ h(
    "div",
    {
      "data-mode": a.mode,
      "data-accent": a.accent,
      "data-surface": a.surface,
      "data-context": a.context,
      className: o,
      style: s,
      children: i
    }
  ) });
}
function un() {
  return Ut(hs);
}
function Aa(e, t = "dark") {
  return e ? e.context === "surface" ? e.mode : e.mode === "light" ? "light" : e.accent === "emerald" ? "emerald" : e.accent === "blue" ? "blue" : "dark" : t;
}
function ps(e, t) {
  if (e)
    return (e === "light" || e === "dark") && t ? {
      theme: e,
      attrs: { "data-theme": e, "data-mode": e, "data-accent": t.accent }
    } : { theme: e, attrs: { "data-theme": e } };
  if (!t) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (t.context === "chrome") {
    const n = Aa(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function Ru(e, t = "light") {
  return (e == null ? void 0 : e.mode) ?? t;
}
function Ma(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function La(e) {
  const t = e.getBoundingClientRect(), n = parseFloat(getComputedStyle(e).paddingTop || "0") || 0;
  return { top: t.top + e.clientTop + n, bottom: t.top + e.clientTop + e.clientHeight };
}
function Pa(e, t, n, r) {
  let i = t;
  const o = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const l = s.getBoundingClientRect();
    l.width <= 0 || l.height <= 0 || l.top <= t + 1 && l.bottom > t && (i = Math.max(i, Math.min(l.bottom, n)));
  }
  return i;
}
function Ra(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function Ia(e) {
  let t = e.parentElement;
  for (; t; ) {
    if (t.scrollHeight > t.clientHeight) {
      const n = getComputedStyle(t).overflowY;
      if (n === "auto" || n === "scroll" || n === "overlay") return t;
    }
    t = t.parentElement;
  }
  return null;
}
function An(e, t = "nearest", n) {
  var y;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((y = r.visualViewport) == null ? void 0 : y.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? Ia(e);
  if (!i || !i.contains(e)) return;
  const o = La(i), s = Ra(e, i), l = () => s ? o.top : Pa(i, o.top, o.bottom, e);
  if (t === "center") {
    const k = e.getBoundingClientRect();
    i.scrollTop += k.top + k.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let v = 0; v < 3; v++) {
      const T = e.getBoundingClientRect(), A = l();
      if (T.top < A - 0.5) i.scrollTop -= A - T.top;
      else if (T.bottom > o.bottom + 0.5) i.scrollTop += T.bottom - o.bottom;
      else break;
    }
    return;
  }
  const a = getComputedStyle(e), d = parseFloat(a.scrollMarginBlockStart || a.scrollMarginTop || "0") || 0, g = parseFloat(a.scrollMarginBlockEnd || a.scrollMarginBottom || "0") || 0, f = () => ({ r: e.getBoundingClientRect(), occluded: l() }), { r: u, occluded: m } = f(), b = !!s && u.top <= o.top + 1 && u.bottom > o.top;
  let x = 0;
  if (!b && u.top - d < m)
    x = u.top - (m + d);
  else if (u.bottom + g > o.bottom) {
    x = u.bottom + g - o.bottom;
    const k = u.height + d + g <= o.bottom - m, v = m + (k ? d : 0);
    u.top - x < v && (x = u.top - v);
  }
  if (x !== 0) {
    i.scrollTop += x;
    for (let k = 0; k < 2; k++) {
      const v = f();
      if (!(!!s && v.r.top <= o.top + 1 && v.r.bottom > o.top) && v.r.top < v.occluded - 0.5)
        i.scrollTop += v.r.top - v.occluded;
      else break;
    }
  }
}
function ys({
  open: e,
  row: t,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const o = $(!1), s = $(!1), l = $(!1), a = $({ row: t, scroller: r, block: n });
  a.current = { row: t, scroller: r, block: n };
  const d = ce(() => {
    o.current = !0;
  }, []);
  return Oe(() => {
    if (!e) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: g, scroller: f, block: u } = a.current, m = g();
    m && (An(m, u, (f == null ? void 0 : f()) ?? null), l.current = !0);
  }, [e]), he(() => {
    if (!e || i !== !0 || !l.current) return;
    const g = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: f, scroller: u } = a.current;
      An(f(), "nearest", (u == null ? void 0 : u()) ?? null);
    });
    return () => cancelAnimationFrame(g);
  }, [e, i]), { engagedRef: o, engage: d };
}
const vs = "[data-sticky-header]";
function Fa(e) {
  const t = e.querySelectorAll(vs);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let o = null;
  for (const s of t) {
    const l = getComputedStyle(s), a = r + (parseFloat(l.top) || 0), d = s.getBoundingClientRect();
    i && l.position === "sticky" && d.width > 0 && d.height > 0 && d.top <= a + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Pi(e) {
  const t = () => Fa(e);
  t(), e.addEventListener("scroll", t, { passive: !0 });
  let n = 0;
  const r = () => {
    n || (n = requestAnimationFrame(() => {
      n = 0, t();
    }));
  }, i = typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
  i == null || i.observe(e);
  const o = typeof MutationObserver < "u" ? new MutationObserver(r) : null;
  return o == null || o.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }), r(), () => {
    e.removeEventListener("scroll", t), n && cancelAnimationFrame(n), i == null || i.disconnect(), o == null || o.disconnect();
    for (const s of e.querySelectorAll(`${vs}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const Ha = [];
function Ht(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((s, l) => n.set(s, l));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of e)
    o.has(s) || (o.add(s), n.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, l) => n.get(s) - n.get(l)), [...r, ...i];
}
function vn(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function za(e, t, n, r = {}) {
  var o;
  const i = Ht(e, n);
  return (o = r.disabledIds) != null && o.includes(t) ? i : i.includes(t) ? i.filter((s) => s !== t) : r.max !== void 0 && i.length >= r.max ? i : Ht([...i, t], n);
}
function bo(e, t, n, r, i = {}) {
  const o = Ht(e, r), s = new Set(t);
  if (!n) return o.filter((f) => !s.has(f));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), d = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), g = Ht([...s], r).filter((f) => l.has(f) && !o.includes(f) && !a.has(f)).slice(0, d);
  return g.length === 0 ? o : Ht([...o, ...g], r);
}
function wo(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((i, o) => i + (n.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function Ka(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), i = new Set(n);
  return e.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function bs(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: s,
    indicator: l = "box",
    onChange: a,
    onCommit: d,
    onToggle: g,
    onDraftChange: f
  } = e, [u, m] = fe(() => Ht(n, r)), b = Ge(() => new Set(s ?? []), [s]), x = Ge(() => new Set(u), [u]), y = o !== void 0 && u.length >= o, k = !vn(u, n), v = ce((D) => {
    if (b.has(D)) return;
    const C = x.has(D), M = za(u, D, r, { max: o, disabledIds: s });
    vn(M, u) || (m(M), f == null || f(M), g == null || g(D, !C));
  }, [u, x, b, r, o, s, g, f]), T = ce((D) => {
    const C = D.filter((Q) => !b.has(Q)), M = wo(u, C), R = bo(u, C, M !== "all", r, { max: o, disabledIds: s });
    vn(R, u) || (m(R), f == null || f(R));
  }, [u, b, r, o, s, f]), A = ce((D, C = i ?? r) => {
    const M = bo(u, C, D, r, { max: o, disabledIds: s });
    vn(M, u) || (m(M), f == null || f(M));
  }, [u, i, r, o, s, f]), _ = ce(() => {
    u.length !== 0 && (m([]), f == null || f([]));
  }, [u, f]), V = ce((D) => {
    m(Ht(D ?? n, r));
  }, [n, r]), oe = ce(() => !d || vn(u, n) ? !1 : (d(Ht(u, r)), !0), [d, u, n, r]), te = ce(() => !a || vn(u, n) ? !1 : (a(Ht(u, r)), !0), [a, u, n, r]), p = ce((D) => wo(u, D), [u]);
  return {
    mode: t,
    indicator: l,
    draft: u,
    count: u.length,
    max: o,
    atMax: y,
    dirty: k,
    hiddenCount: Ka(u, r, i),
    isSelected: (D) => x.has(D),
    isDisabled: (D) => b.has(D),
    canToggle: (D) => !b.has(D) && (x.has(D) || !y),
    toggle: v,
    toggleGroup: T,
    setAll: A,
    clear: _,
    reset: V,
    commit: oe,
    flush: te,
    cancel: V,
    groupState: p
  };
}
const ws = Qt(null), Ba = () => Ut(ws), ks = Ha;
function xs({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ h(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ U("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ U("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ h("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function Iu({ checked: e, onChange: t, disabled: n = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: d = "accent", block: g = !1 }) {
  const f = a !== "plain", { check: u } = ut(), m = u.checkboxBox, b = u.mark, x = u.labelFs, y = u.pillPadX, k = u.pillPadY, v = u.gap;
  return /* @__PURE__ */ U(
    "label",
    {
      className: `ui-press ui-checkbox ${f ? "ui-checkbox-pill rounded-lg" : ""} ${d === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${o}`,
      style: { display: g ? "flex" : "inline-flex", alignItems: "center", gap: v, padding: f ? `${k}px ${y}px` : void 0 },
      onClick: (A) => A.stopPropagation(),
      ...l ? { "data-theme": l } : {},
      children: [
        /* @__PURE__ */ h(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: e,
            disabled: n,
            onChange: (A) => t(A.target.checked),
            className: "sr-only"
          }
        ),
        f ? /* @__PURE__ */ h(xs, { checked: e, size: m, tone: d }) : /* @__PURE__ */ h("span", { className: "ui-checkbox-box", style: { width: m, height: m }, "aria-hidden": !0, children: e && /* @__PURE__ */ h("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: b, height: b }, "aria-hidden": !0, children: /* @__PURE__ */ h("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ h("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: x }, children: r })
      ]
    }
  );
}
const ko = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Oa = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Va = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", _a = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", qa = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Wa = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", ja = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function Ga(e) {
  if (!qt.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Ya({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const { iconButton: d, button: g } = ur(), f = i ?? g.gap, u = !!e, m = l && kt, b = m ? " delay-200" : "", x = m ? qa : Oa, y = m ? Wa : Va, k = m ? ja : _a, v = u && !n, T = !!t, A = r || !T, _ = !v || T && !r, V = Ga(e), [oe, te] = fe({ sig: V, node: e }), [p, D] = fe(null);
  V !== oe.sig && (te({ sig: V, node: e }), D(oe.node)), he(() => {
    if (p == null) return;
    const R = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(R);
  }, [p]);
  const C = p == null ? e : /* @__PURE__ */ U("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ h("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: p }, `out:${oe.sig}`),
    /* @__PURE__ */ h("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${V}`)
  ] });
  if (!u) return /* @__PURE__ */ h(st, { children: a });
  const M = /* @__PURE__ */ h(
    "span",
    {
      className: "inline-flex shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full",
      style: { width: d.icon, height: d.icon },
      children: C
    }
  );
  return /* @__PURE__ */ U(st, { children: [
    v ? /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: `grid min-w-0 ${ko}${b} ${_ ? `grid-cols-[1fr] ${y}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ h("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: M }) }) : /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: M }),
    /* @__PURE__ */ h("span", { "data-kit-label": !0, className: `grid min-w-0 ${ko}${b} ${A ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${x}`}`, children: /* @__PURE__ */ h("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ h(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${A ? "opacity-100" : `opacity-0 ${k}`} ${v ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${m ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${A ? "pl-0!" : ""}` : ""}`,
        style: v ? { "--kit-collapse-gap": `${f}px` } : { paddingLeft: f },
        children: o ? /* @__PURE__ */ U("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ h("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ h("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] });
}
const Fu = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function sr({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: o = !1,
  size: s = "default",
  revealOnHover: l = !1,
  keepLabelOnActive: a = !1,
  reserveLabel: d,
  iconRoll: g = "up",
  icon: f,
  collapse: u = !1,
  iconWithLabel: m = !0,
  touchReveal: b = !0,
  className: x = "",
  type: y = "button",
  children: k,
  onClick: v,
  onPointerDown: T,
  onPointerUp: A,
  onPointerCancel: _,
  disabled: V,
  ...oe
}) {
  const te = un(), p = t ?? (te == null ? void 0 : te.mode) ?? "light", D = n ?? Ma(te), C = ut(), { button: M } = C, R = (S) => ({
    padding: `${S.py}px ${S.px}px`,
    fontSize: S.fs
  }), Q = R(M.subtle), H = R(M.primary), G = R(M.tab), L = "", re = "", ee = `${l ? "ui-reveal " : ""}ui-press ui-focus-fill inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ne = "rounded", W = "rounded-[var(--ui-radius-btn)]", E = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900 focus-visible:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200 focus-visible:text-zinc-200"
    }
  }, ae = {
    blue: {
      active: "text-[color:var(--ui-tab-pill-accent-text)]",
      inactiveLight: "text-[color:var(--ui-tab-inactive-light)] hover:bg-[var(--ui-tab-hover-light)] hover:text-[color:var(--ui-tab-inactive-light)] focus-visible:bg-[var(--ui-tab-hover-light)] focus-visible:text-[color:var(--ui-tab-inactive-light)]",
      inactiveDark: "text-[color:var(--ui-tab-inactive-dark)] hover:text-white hover:bg-[var(--ui-tab-hover-dark)] focus-visible:text-white focus-visible:bg-[var(--ui-tab-hover-dark)]"
    },
    emerald: {
      active: "text-[color:var(--ui-tab-pill-accent-text)]",
      inactiveLight: "text-[color:var(--ui-tab-inactive-light)] hover:bg-[var(--ui-tab-hover-light)] hover:text-[color:var(--ui-tab-inactive-light)] focus-visible:bg-[var(--ui-tab-hover-light)] focus-visible:text-[color:var(--ui-tab-inactive-light)]",
      inactiveDark: "text-[color:var(--ui-tab-inactive-dark)] hover:text-white hover:bg-[var(--ui-tab-hover-dark)] focus-visible:text-white focus-visible:bg-[var(--ui-tab-hover-dark)]"
    }
  }, ie = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 focus-visible:text-zinc-200 focus-visible:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, se = {
    blue: {
      active: "text-[color:var(--ui-tab-pill-accent-text)]",
      inactive: "text-[color:var(--ui-tab-inactive-dark)] hover:text-white hover:bg-[var(--ui-tab-hover-dark)] focus-visible:text-white focus-visible:bg-[var(--ui-tab-hover-dark)]",
      open: "bg-[var(--ui-tab-open-bg)]! text-white"
    },
    emerald: {
      active: "text-[color:var(--ui-tab-pill-accent-text)]",
      inactive: "text-[color:var(--ui-tab-inactive-dark)] hover:text-white hover:bg-[var(--ui-tab-hover-dark)] focus-visible:text-white focus-visible:bg-[var(--ui-tab-hover-dark)]",
      open: "bg-[var(--ui-tab-open-bg)]! text-white"
    }
  }, Z = { base: `${re} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] focus-visible:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] focus-visible:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Me = {
    light: {
      subtle: { base: `${L} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Z,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${L} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${L} text-rose-600 hover:bg-rose-50 focus-visible:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${L} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-200 focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Z,
      outline: {
        base: `${L} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${L} text-red-400 hover:bg-rose-950/40 focus-visible:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Se = oe["data-state"] === "open", Pe = Me[p][e], le = e === "primary" || e === "solid" ? H : e.startsWith("tab") ? G : Q, De = M.minimal, Y = {
    padding: `${De.py}px ${De.px}px`,
    fontSize: De.fs,
    lineHeight: `${De.lineHeight}px`,
    border: "1px solid transparent"
  }, xe = M.gap, ke = M.iconOnly, _e = Math.round(ke * 0.5), Te = D === "emerald" ? "emerald" : D ? "blue" : null, Ie = n === "emerald" ? "emerald" : n ? "blue" : (te == null ? void 0 : te.identityAccent) ?? "zinc", Ke = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", K = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let de;
  if (e === "tab") {
    const S = E[p];
    de = `${ne} ${r ? Te ? ae[Te].active : S.active : Te ? ae[Te][p === "light" ? "inactiveLight" : "inactiveDark"] : S.inactive}`;
  } else if (e === "tab-header") {
    const S = Te ? r ? se[Te].active : se[Te].inactive : r ? ie.active : ie.inactive;
    de = `${ne} ${S} ${Se ? Te ? se[Te].open : ie.open : ""}`;
  } else
    de = `${W} ${Pe.base} ${Se ? Pe.open : ""}`, r && (de = `${de} ${i === "neutral" ? Ke : K[i]}`);
  const me = !!f && !o, ye = o ? { width: ke, height: ke, padding: 0, gap: 0 } : s === "minimal" ? { ...Y, gap: me ? 0 : xe } : { ...le, gap: me ? 0 : xe }, Ze = Mn(() => {
  }, V);
  return /* @__PURE__ */ h(
    "button",
    {
      type: y,
      "data-mode": p,
      "data-accent": te == null ? void 0 : te.accent,
      "data-surface": te == null ? void 0 : te.surface,
      "data-identity-accent": Ie,
      className: `${ee} ${o ? "justify-center" : ""} ${me ? "group" : ""} ${de} ${x}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: ye,
      disabled: V,
      onPointerDown: (S) => {
        Ze.onPointerDown(S), T == null || T(S);
      },
      onPointerUp: (S) => {
        Ze.onPointerUp(S), A == null || A(S);
      },
      onPointerCancel: (S) => {
        Ze.onPointerCancel(), _ == null || _(S);
      },
      onClick: (S) => v == null ? void 0 : v(S),
      ...oe,
      children: o ? /* @__PURE__ */ h(
        "span",
        {
          className: "inline-flex shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full",
          style: { width: _e, height: _e },
          children: k
        }
      ) : /* @__PURE__ */ h(
        Ya,
        {
          icon: f,
          collapse: u,
          iconWithLabel: m,
          coarseReveal: b,
          active: r && (e.startsWith("tab") || a),
          gap: xe,
          reserve: d,
          roll: g,
          children: k
        }
      )
    }
  );
}
function _r({
  checked: e,
  indeterminate: t = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const { check: s } = ut(), l = i ?? s.selectionCheck;
  return r === "check" ? /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ h(tc, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ h(jr, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ h(xs, { checked: e, indeterminate: t, size: l })
    }
  );
}
function Ss({
  count: e,
  max: t,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const { check: a } = ut(), d = a.selectionFooterPadX, g = a.selectionFooterPadY, f = a.selectionFooterFs, u = s === "light" ? "light" : "dark", m = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, b = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ U(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${l}`,
      style: {
        padding: `${g}px ${d}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ U(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: f },
            children: [
              b,
              n > 0 && /* @__PURE__ */ U("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ h(
          sr,
          {
            variant: "subtle",
            size: "minimal",
            theme: u,
            cloud: m,
            onMouseDown: (x) => x.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ h(
          sr,
          {
            variant: "primary",
            size: "minimal",
            theme: u,
            cloud: m,
            onMouseDown: (x) => x.preventDefault(),
            onClick: i.onClick,
            disabled: i.disabled ?? e === 0,
            "data-selection-hero": !0,
            children: i.label
          }
        )
      ]
    }
  );
}
function tn(e) {
  return !!e.isComposing || e.keyCode === 229;
}
function di(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function Es(e) {
  return e.pointerType !== "touch";
}
class Xa {
  constructor() {
    $r(this, "coords", /* @__PURE__ */ new Map());
    $r(this, "seed", null);
    $r(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(t) {
    this.seed = { x: t.x, y: t.y, pointerId: t.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(t) {
    this.coords.set(di(t), { x: t.clientX, y: t.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(t) {
    this.coords.delete(di(t));
  }
  /** Sample a pointermove and cache whether it is a genuine movement. */
  handleMove(t) {
    const n = this.computeMove(t);
    return this.decisions.set(t, n), n;
  }
  /** Consume the decision for this event, computing it if it was not sampled. */
  acceptsMove(t) {
    const n = this.decisions.get(t);
    return n !== void 0 ? n : this.handleMove(t);
  }
  computeMove(t) {
    if (!Es(t)) return !1;
    const n = di(t), r = { x: t.clientX, y: t.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof t.movementX == "number" ? t.movementX : 0, s = typeof t.movementY == "number" ? t.movementY : 0;
    return o !== 0 || s !== 0;
  }
}
const jn = /* @__PURE__ */ new WeakMap(), Ri = /* @__PURE__ */ new WeakMap();
function Ua(e) {
  const t = new Xa(), n = Ri.get(e);
  n && t.seedAt(n);
  const r = (s) => {
    t.handleMove(s);
  }, i = (s) => {
    t.handleDown(s);
  }, o = (s) => {
    t.handleCancel(s);
  };
  return e.addEventListener("pointermove", r, { capture: !0, passive: !0 }), e.addEventListener("pointerdown", i, { capture: !0, passive: !0 }), e.addEventListener("pointercancel", o, { capture: !0, passive: !0 }), {
    refs: 1,
    guard: t,
    cleanup: () => {
      e.removeEventListener("pointermove", r, { capture: !0 }), e.removeEventListener("pointerdown", i, { capture: !0 }), e.removeEventListener("pointercancel", o, { capture: !0 });
    }
  };
}
function Qa(e) {
  const t = jn.get(e);
  if (t)
    return t.refs += 1, t;
  const n = Ua(e);
  return jn.set(e, n), n;
}
function Za(e) {
  const t = jn.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), jn.delete(e), Ri.delete(e)));
}
function Cs(e, t) {
  if (!e) return;
  const n = {
    x: t.clientX,
    y: t.clientY,
    ...typeof t.pointerId == "number" ? { pointerId: t.pointerId } : {}
  };
  Ri.set(e, n);
  const r = jn.get(e);
  r && r.guard.seedAt(n);
}
function Qr(e, t) {
  he(() => {
    if (e)
      return Qa(e), () => Za(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  he(() => {
    !e || n === void 0 || r === void 0 || Cs(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function Zr(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !Es(t)) return !1;
  const i = jn.get(r);
  if (i) return i.guard.acceptsMove(e);
  const o = typeof t.movementX == "number" ? t.movementX : 0, s = typeof t.movementY == "number" ? t.movementY : 0;
  return o !== 0 || s !== 0;
}
function Ja(e) {
  let t = e.parentElement;
  for (; t && t !== e.ownerDocument.body; ) {
    if (t.scrollHeight > t.clientHeight + 1) {
      const n = getComputedStyle(t).overflowY;
      if (n === "auto" || n === "scroll" || n === "overlay") return t;
    }
    t = t.parentElement;
  }
  return null;
}
function el(e) {
  const t = Ja(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, i = r + t.clientHeight, o = e.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function Ii(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && el(n) && e.preventDefault();
}
const tl = 100;
let _n = null;
function nl(e) {
  _n && _n !== e && _n(), _n = e;
}
function xo(e) {
  _n === e && (_n = null);
}
function rl(e, t) {
  if (!t || !qt.isValidElement(e)) return {};
  const n = e.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = t.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const So = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, il = ({
  content: e,
  children: t,
  placement: n = "top"
}) => {
  const { tooltip: r } = ur(), i = r.px, o = r.py, s = r.fs, l = { padding: `${o}px ${i}px`, fontSize: s }, a = Yn(), d = wn(), f = Xn() === "next", [u, m] = fe(!1), b = u && f && d ? Xt(d) : null, x = un(), y = ki(), [k, v] = fe(null), [T, A] = fe(!1), _ = $(null), V = $(null), oe = $(null), te = $(null), p = $(!1), D = $(!1);
  he(() => {
    A(!0);
  }, []);
  const C = () => {
    te.current && (clearTimeout(te.current), te.current = null);
  }, M = $(null);
  M.current || (M.current = () => {
    C(), p.current = !1, D.current = !1, m(!1), v(null), xo(M.current);
  });
  const R = M.current, Q = () => {
    C(), m(!0), nl(R);
  }, H = () => {
    C(), te.current = setTimeout(() => {
      te.current = null, !p.current && !D.current && R();
    }, tl);
  };
  he(() => () => {
    te.current && clearTimeout(te.current), xo(R);
  }, [R]), he(() => {
    if (f) return;
    const E = _.current, ae = V.current, ie = oe.current;
    if (!u || !E || !ae || !ie) return;
    let se = 0;
    const Z = lc(E, ae, () => {
      const Me = ++se;
      Ir(E, ae, {
        strategy: "fixed",
        placement: n,
        middleware: [
          Fr(8),
          Hr({ padding: 8, fallbackPlacements: [So[n]] }),
          zr({ padding: 8 }),
          co({ element: ie, padding: 4 })
        ]
      }).then(({ x: Se, y: Pe, placement: le, middlewareData: De }) => {
        var xe, ke;
        if (Me !== se) return;
        const Y = le.split("-")[0];
        v({ x: Se, y: Pe, side: Y, arrowX: (xe = De.arrow) == null ? void 0 : xe.x, arrowY: (ke = De.arrow) == null ? void 0 : ke.y });
      });
    });
    return () => {
      se++, Z();
    };
  }, [u, T, a, n, f]), he(() => {
    if (!f) return;
    const E = _.current, ae = V.current, ie = oe.current;
    if (!u || !E || !ae || !ie) return;
    const se = E.ownerDocument, Z = se.defaultView;
    if (!Z) return;
    const Me = Xt(se);
    if (!Me || !Me.isConnected) return;
    let Se = !1, Pe = 0, le = 0;
    const De = (Ke) => typeof Z.requestAnimationFrame == "function" ? Z.requestAnimationFrame(Ke) : Z.setTimeout(() => Ke(Date.now()), 16), Y = (Ke) => {
      typeof Z.cancelAnimationFrame == "function" ? Z.cancelAnimationFrame(Ke) : Z.clearTimeout(Ke);
    }, xe = () => {
      if (Se || !ae.isConnected) return;
      const Ke = Wr(Me), K = E.getBoundingClientRect(), de = Pr(
        { left: K.left, top: K.top, width: K.width, height: K.height },
        Ke.origin,
        Ke.scale
      );
      if (![de.x, de.y, de.width, de.height].every(Number.isFinite)) return;
      const me = {
        getBoundingClientRect: () => ({
          x: de.x,
          y: de.y,
          left: de.x,
          top: de.y,
          right: de.x + de.width,
          bottom: de.y + de.height,
          width: de.width,
          height: de.height
        }),
        contextElement: E
      }, ye = is(Ke, de), Ze = ++le;
      Ir(me, ae, {
        strategy: "absolute",
        placement: n,
        platform: ye,
        middleware: [
          Fr(8),
          Hr({ padding: 8, fallbackPlacements: [So[n]] }),
          zr({ padding: 8 }),
          co({ element: ie, padding: 4 })
        ]
      }).then(({ x: S, y: J, placement: I, middlewareData: Ce }) => {
        var He, Ne;
        if (Se || Ze !== le || !Number.isFinite(S) || !Number.isFinite(J)) return;
        const Le = I.split("-")[0];
        v({ x: S, y: J, side: Le, arrowX: (He = Ce.arrow) == null ? void 0 : He.x, arrowY: (Ne = Ce.arrow) == null ? void 0 : Ne.y });
      }).catch(() => {
      });
    }, ke = () => {
      Se || Pe || (Pe = De(() => {
        Pe = 0, Se || xe();
      }));
    };
    xe();
    const _e = Gn(Z, se, { onChange: ke }), Te = Z.ResizeObserver ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
    let Ie = null;
    return Te && (Ie = new Te(ke), Ie.observe(E), Ie.observe(ae)), () => {
      Se = !0, le += 1, Pe && Y(Pe), _e(), Ie == null || Ie.disconnect();
    };
  }, [u, T, n, f]);
  const G = k ? k.side === "top" ? { top: "100%", left: k.arrowX, borderTopColor: "var(--ui-tooltip-bg)" } : k.side === "bottom" ? { bottom: "100%", left: k.arrowX, borderBottomColor: "var(--ui-tooltip-bg)" } : k.side === "left" ? { left: "100%", top: k.arrowY, borderLeftColor: "var(--ui-tooltip-bg)" } : { right: "100%", top: k.arrowY, borderRightColor: "var(--ui-tooltip-bg)" } : {};
  he(() => {
    var ie;
    if (!u) return;
    const E = ((ie = _.current) == null ? void 0 : ie.ownerDocument) ?? document, ae = (se) => {
      var Me, Se;
      const Z = se.target;
      Z && ((Me = _.current) != null && Me.contains(Z) || (Se = V.current) != null && Se.contains(Z) || R());
    };
    return E.addEventListener("pointerdown", ae, !0), () => E.removeEventListener("pointerdown", ae, !0);
  }, [u, R]);
  const L = rl(t, e), re = qt.isValidElement(t) ? t.props : null, ee = e && Object.keys(L).length === 0 && !(re != null && re["aria-describedby"]) ? { "aria-describedby": y } : {}, ne = qt.isValidElement(t) ? qt.cloneElement(t, { ...L, ...ee }) : t, W = /* @__PURE__ */ U(
    "div",
    {
      ref: V,
      id: y,
      role: "tooltip",
      hidden: !u,
      "data-mode": "dark",
      "data-accent": x == null ? void 0 : x.accent,
      className: `ui-tooltip ${f ? "absolute" : "fixed"} rounded shadow-xl leading-relaxed border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none`,
      style: f ? {
        ...l,
        left: (k == null ? void 0 : k.x) ?? 0,
        top: (k == null ? void 0 : k.y) ?? 0,
        visibility: k ? "visible" : "hidden",
        width: "max-content",
        maxWidth: "min(20rem, 100vw - 16px)",
        whiteSpace: "normal",
        overflowWrap: "anywhere",
        zIndex: 99999,
        position: "absolute"
      } : {
        ...l,
        left: (k == null ? void 0 : k.x) ?? 0,
        top: (k == null ? void 0 : k.y) ?? 0,
        visibility: k ? "visible" : "hidden",
        width: "max-content",
        maxWidth: "min(20rem, 100vw - 16px)",
        whiteSpace: "normal",
        overflowWrap: "anywhere",
        zIndex: 99999
      },
      children: [
        e.split(`
• `).map((E, ae) => /* @__PURE__ */ h("div", { className: ae > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: E }, ae)),
        /* @__PURE__ */ h("div", { ref: oe, className: "absolute border-4 border-transparent", style: G })
      ]
    }
  );
  return /* @__PURE__ */ U(
    "div",
    {
      ref: _,
      className: "inline-flex",
      onMouseEnter: () => {
        p.current = !0, Q();
      },
      onMouseLeave: () => {
        p.current = !1, D.current = !1, H();
      },
      onFocusCapture: (E) => {
        E.target !== E.currentTarget && (D.current = !0, Q());
      },
      onBlurCapture: (E) => {
        E.relatedTarget && E.currentTarget.contains(E.relatedTarget) || (D.current = !1, H());
      },
      onKeyDown: (E) => {
        E.key !== "Escape" || E.defaultPrevented || R();
      },
      children: [
        ne,
        T && xi(
          W,
          f ? b ?? a ?? document.body : a ?? document.body
        )
      ]
    }
  );
}, Fi = Qt("dark"), Ts = () => Ut(Fi), Hi = Qt({ "data-theme": "dark" }), ol = () => Ut(Hi);
function pr() {
  const { menu: e } = ut();
  return {
    padding: `${e.row.py}px ${e.row.px}px`,
    fontSize: `${e.row.fs}px`,
    lineHeight: `${e.row.lineHeight}px`
  };
}
function sl() {
  const { menu: e } = ut();
  return {
    paddingLeft: `${e.row.px + e.indent}px`
  };
}
function Ds() {
  const { menu: e } = ut();
  return {
    padding: `${e.group.pyTop}px ${e.group.px}px ${e.group.pyBottom}px`,
    fontSize: `${e.group.fs}px`,
    lineHeight: `${e.group.lineHeight}px`
  };
}
function cl() {
  const { menu: e } = ut();
  return {
    padding: `${e.header.pyTop}px ${e.header.px}px ${e.header.pyBottom}px`,
    fontSize: `${e.header.fs}px`,
    lineHeight: `${e.header.lineHeight}px`
  };
}
function zi(e) {
  return {
    // Item text & hover
    itemDefault: "ui-item",
    itemDanger: "ui-item ui-item-danger",
    // Icon
    icon: "ui-icon",
    // Right-action button
    rightAction: "ui-icon-btn",
    // Separator
    separator: "ui-sep my-1",
    // Header (legacy keys — kept for unchanged consumers)
    headerPad: "ui-dd-header-pad",
    headerText: "ui-dd-header-text ui-label font-semibold uppercase tracking-wider",
    // Item padding
    itemPad: "ui-dd-item-pad",
    // Input
    input: "ui-dd-input ui-input",
    // Item manager row
    rowHoverBg: "ui-row",
    rowActiveBg: "ui-row ui-row-active",
    rowActiveText: "ui-row-active-text font-medium",
    rowText: "ui-text",
    rowTextHover: "ui-row-hover-text",
    // Buttons (item-manager specific)
    btnBase: "ui-icon-btn",
    btnActive: "ui-icon-btn ui-icon-btn-active",
    btnDanger: "ui-icon-btn ui-icon-btn-danger",
    btnDangerActive: "ui-icon-btn ui-icon-btn-danger ui-icon-btn-active",
    btnDisabled: "ui-disabled",
    // Edit confirm buttons
    editConfirm: "ui-icon-btn ui-icon-btn-confirm",
    editCancel: "ui-icon-btn ui-icon-btn-cancel",
    // Sizes (item-manager specific — legacy keys)
    btnSize: "ui-dd-btn",
    btnIcon: "ui-dd-btn-icon"
  };
}
function $s(e) {
  const t = [];
  return qt.Children.forEach(e, (n) => {
    if (typeof n == "string" || typeof n == "number")
      t.push(String(n));
    else if (qt.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && t.push(String(r));
    }
  }), t.join(" ").trim();
}
const Ki = Qt({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Jr = Qt(null), Bi = () => Ut(Jr), Ns = Qt({ query: "", setQuery: () => {
} }), al = () => Ut(Ns), As = Qt(null), ll = () => Ut(As), ul = () => !0;
function Oi(e) {
  const t = $([]), [n, r] = fe(-1), [i, o] = fe(!1), [s, l] = fe(0), a = ce((b) => (t.current = [...t.current, b], l((x) => x + 1), () => {
    t.current = t.current.filter((x) => x !== b), l((x) => x + 1);
  }), []), d = $(-1), g = $(!1), f = ce((b, x) => {
    const y = x === "pointer";
    d.current === b && g.current === y || (d.current = b, g.current = y, r(b), o(y));
  }, []), u = ce(() => {
    g.current && (g.current = !1, d.current = -1, o(!1), r(-1));
  }, []);
  return Ge(() => ({
    /* A `filter` (the searchable query) narrows the exposed items — hidden
       rows drop out of indexing entirely, so the single highlight, the
       arrows and the typeahead all operate on the VISIBLE set only. */
    items: e ? t.current.filter(e) : t.current,
    /* The unfiltered registration order — multi-select commits in catalogue
       order even when the query hides some selected rows. */
    allItems: t.current,
    highlightedIndex: n,
    pointerDriven: i,
    register: a,
    setHighlighted: f,
    pointerLeave: u
  }), [n, i, s, a, f, u, e]);
}
function dl(e) {
  const t = Bi(), n = $(t);
  n.current = t;
  const r = $(null);
  he(() => {
    var d, g;
    const a = { label: e.label(), activate: e.activate, group: ((d = e.group) == null ? void 0 : d.trim()) || void 0, itemId: e.itemId };
    return r.current = a, (g = n.current) == null ? void 0 : g.register(a);
  }, []);
  const i = t && r.current ? t.items.indexOf(r.current) : -1, o = !!t && !e.disabled && i >= 0 && i === t.highlightedIndex;
  return { api: t, myIndex: i, highlighted: o, setPointer: (a) => {
    !e.disabled && t && a >= 0 && t.setHighlighted(a, "pointer");
  }, pointerMove: (a) => {
    !e.disabled && t && i >= 0 && Zr(a.nativeEvent) && t.setHighlighted(i, "pointer");
  } };
}
function Vi(e, t, n, r) {
  const i = $(-1);
  i.current = t.highlightedIndex;
  const o = $(t);
  o.current = t;
  const s = $(e);
  s.current = e;
  const l = $(r);
  l.current = r;
  const a = $({ text: "", time: 0 }), d = $(!1);
  d.current || (d.current = !0, n.current = (g) => {
    var x, y, k, v, T, A;
    if (!s.current) return;
    const f = (x = l.current) == null ? void 0 : x.onSelectAll;
    if (f && (g.metaKey || g.ctrlKey) && g.key.toLowerCase() === "a") {
      g.preventDefault(), g.stopImmediatePropagation(), f();
      return;
    }
    const u = g.target;
    if (!!u && !!u.closest("input, textarea, [contenteditable]") && (g.key.length === 1 || g.key === "Enter" || g.key === "Escape")) {
      const _ = (k = (y = l.current) == null ? void 0 : y.onFieldKey) == null ? void 0 : k.call(y, g);
      (!!((v = l.current) != null && v.onFieldKey) || o.current.items.length > 0) && (g.stopImmediatePropagation(), _ && g.preventDefault());
      return;
    }
    const b = o.current.items;
    if (b.length !== 0) {
      if (g.key === "ArrowDown" || g.key === "ArrowUp") {
        g.preventDefault(), g.stopImmediatePropagation();
        const _ = g.key === "ArrowDown" ? 1 : -1, V = (i.current + _ + b.length) % b.length;
        o.current.setHighlighted(V, "keyboard");
      } else if (g.key === "ArrowRight") {
        g.preventDefault(), g.stopImmediatePropagation();
        const _ = i.current;
        _ >= 0 && _ < b.length && b[_].submenu && b[_].activate();
      } else if (g.key === "ArrowLeft")
        g.preventDefault(), g.stopImmediatePropagation(), (A = (T = l.current) == null ? void 0 : T.onCloseSub) == null || A.call(T);
      else if (g.key === "Enter" || g.key === " ") {
        g.preventDefault(), g.stopImmediatePropagation();
        const _ = i.current;
        _ >= 0 && _ < b.length && b[_].activate();
      } else if (g.key.length === 1 && !g.ctrlKey && !g.metaKey && !g.altKey) {
        g.preventDefault(), g.stopImmediatePropagation();
        const _ = Date.now(), V = (_ - a.current.time > 500 ? "" : a.current.text) + g.key.toLowerCase();
        if (a.current = { text: V, time: _ }, !V) return;
        const oe = i.current + 1;
        for (let te = 0; te < b.length; te++) {
          const p = (oe + te) % b.length;
          if (b[p].label.toLowerCase().startsWith(V)) {
            o.current.setHighlighted(p, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function _i(e, t, n, r, i, o, s) {
  const l = $(t);
  l.current = t;
  const a = $(e);
  a.current = e;
  const d = $(i);
  d.current = i;
  const g = $(s == null ? void 0 : s.ignoreFields);
  g.current = s == null ? void 0 : s.ignoreFields;
  const f = $(s == null ? void 0 : s.selectAll);
  f.current = s == null ? void 0 : s.selectAll;
  const u = $(!1);
  u.current || (u.current = !0, o.current = (m) => {
    if (!a.current || d.current) return;
    const b = r.current;
    if (b && b.contains(m.target)) return;
    if (f.current && (m.metaKey || m.ctrlKey) && m.key.toLowerCase() === "a") {
      m.preventDefault(), m.stopImmediatePropagation(), n.current(m);
      return;
    }
    if (g.current) {
      const y = m.target;
      if (y && y.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(m.key === "ArrowDown" || m.key === "ArrowUp" || m.key === "ArrowLeft" || m.key === "ArrowRight" || m.key === "Enter" || m.key === " " || m.key.length === 1 && !m.ctrlKey && !m.metaKey && !m.altKey) || (m.preventDefault(), m.stopImmediatePropagation(), n.current(m));
  });
}
function qi(e, t) {
  const n = $(e);
  n.current = e;
  const r = $(!1);
  r.current || (r.current = !0, t.current = (i) => {
    if (!n.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function cr(e, t, n) {
  if (!e || !t || (An(e, "nearest", t), n.width <= 0 || n.height <= 0)) return;
  const r = t.getBoundingClientRect(), i = Math.max(r.top + t.clientTop, n.y), o = Math.min(r.top + t.clientTop + t.clientHeight, n.y + n.height);
  o <= i || ss(e, { x: n.x, y: i, width: n.width, height: o - i });
}
function Ar({ edge: e, show: t }) {
  return /* @__PURE__ */ h(
    "div",
    {
      "data-menu-scroll-cue": e,
      "data-show": t ? "true" : "false",
      className: `ui-menu-scroll-cue${e === "top" ? " ui-menu-scroll-cue--top" : ""}`,
      "aria-hidden": !0
    }
  );
}
function fl({
  open: e,
  onClose: t,
  onOpenChange: n,
  trigger: r,
  align: i = "left",
  width: o,
  theme: s,
  children: l,
  morph: a = !0,
  contentClassName: d,
  maxMenuHeight: g,
  initialHighlightIndex: f,
  searchable: u = !1,
  searchPlaceholder: m,
  searchIcon: b,
  searchFilter: x,
  searchValue: y,
  onSearchValueChange: k,
  multiple: v,
  onEscapeKeyDown: T
}) {
  const A = un(), _ = ps(s, A), V = _.theme, [oe, te] = fe([]), [p, D] = fe(null), C = Yn(), M = wn(), R = Xn(), Q = R === "next", [H, G] = fe(e), L = (e || H) && Q && M ? Xt(M) : null, re = Q ? L ?? void 0 : C ?? void 0;
  Qr(M);
  const ee = $(null), ne = $(null), W = $(e);
  W.current = e;
  const [E, ae] = fe(""), ie = u && y !== void 0, se = ie ? y : E, Z = ie ? k ?? (() => {
  }) : ae, Me = $(y ?? "");
  he(() => {
    e || (Me.current = y ?? "");
  }, [e, y]);
  const Se = ie && se === Me.current ? "" : se, Pe = ki(), le = $(null), De = ut(), Y = De.menu.input, xe = {
    padding: `${Y.py}px ${Y.px}px`,
    fontSize: `${Y.fs}px`,
    lineHeight: `${Y.lineHeight}px`
  }, ke = De.iconButton, [_e, Te] = fe(0), Ie = u && !ie;
  he(() => {
    var Ee;
    if (!Ie || !e) return;
    const P = (Ee = ne.current) == null ? void 0 : Ee.querySelector("[data-menu-items]");
    if (!P) return;
    const j = () => Te(P.offsetWidth - P.clientWidth);
    j();
    const ve = new ResizeObserver(j);
    return ve.observe(P), () => ve.disconnect();
  }, [e, Ie, se]);
  const Ke = Ge(() => {
    if (!u) return;
    const P = Se.trim().toLowerCase();
    return P ? (j) => {
      var ve;
      return x ? x(P, j.label, j.group) : j.label.toLowerCase().includes(P) || (((ve = j.group) == null ? void 0 : ve.toLowerCase().includes(P)) ?? !1);
    } : ul;
  }, [Se, u, x]), K = Oi(Ke), de = u && Se.trim() !== "" && K.items.length === 0, me = !!v, ye = Ie || me, Ze = K.allItems.map((P) => P.itemId).filter((P) => !!P), S = K.items.map((P) => P.itemId).filter((P) => !!P), J = bs({
    mode: "draft",
    selectedIds: (v == null ? void 0 : v.selectedIds) ?? ks,
    itemIds: Ze,
    visibleIds: S,
    max: v == null ? void 0 : v.max,
    disabledIds: v == null ? void 0 : v.disabledIds,
    indicator: v == null ? void 0 : v.indicator,
    onCommit: v == null ? void 0 : v.onCommit
  }), I = $(J.reset);
  I.current = J.reset;
  const Ce = typeof (v == null ? void 0 : v.commitLabel) == "function" ? v.commitLabel(J.count) : (v == null ? void 0 : v.commitLabel) ?? `Select ${J.count}`;
  he(() => {
    if (e)
      return G(!0), ie || ae(""), K.setHighlighted(f ?? -1, "keyboard"), I.current(), cs(() => {
        n == null || n(!1), t == null || t();
      });
    te([]);
  }, [e, f, n, t]), he(() => {
    if (!e || !M) return;
    const P = (j) => {
      if (j.pointerType !== "touch") return;
      const ve = j.target;
      ve && (ne.current && ne.current.contains(ve) || ee.current && ee.current.contains(ve) || ve instanceof Element && ve.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), t == null || t()));
    };
    return M.addEventListener("pointerdown", P, { capture: !0 }), () => M.removeEventListener("pointerdown", P, { capture: !0 });
  }, [e, M, n, t]);
  const Le = ce(() => {
    const P = ee.current;
    if (!P || !P.isConnected) return null;
    const j = P.getBoundingClientRect();
    return { left: j.left, top: j.top, width: j.width, height: j.height };
  }, []), He = hr({
    visible: e,
    morph: a,
    anchor: Le,
    onClosed: () => G(!1)
  }), Ne = $(() => {
  }), B = $(() => {
  }), q = $(() => {
  }), ge = ce((P) => {
    if (P.key === "Enter") {
      if (tn(P)) return !0;
      const j = K.highlightedIndex, ve = K.items[j >= 0 ? j : 0];
      return ve == null || ve.activate(), !0;
    }
    return P.key === "Escape" ? (n == null || n(!1), t == null || t(), !0) : !1;
  }, [K, n, t]);
  Vi(e && oe.length === 0, K, Ne, {
    onFieldKey: ge,
    onSelectAll: me ? () => J.setAll(!0) : void 0
  }), qi(e, B), _i(e, K, Ne, ne, oe.length > 0, q, {
    ignoreFields: ie,
    selectAll: me
  });
  const pe = $(null), $e = ce((P) => {
    var j;
    if (P) {
      P.addEventListener("keydown", Ne.current, { capture: !0 }), P.addEventListener("wheel", B.current, { passive: !1 });
      const ve = P.ownerDocument;
      pe.current = ve, ve.addEventListener("keydown", q.current, { capture: !0 }), It(!0);
    } else
      (j = pe.current) == null || j.removeEventListener("keydown", q.current, { capture: !0 }), pe.current = null, It(!1);
    ne.current = P, He(P);
  }, [He]), [ze, tt] = fe({ top: 0, left: 0, maxH: Na, side: "bottom", ready: !1 }), [mt, nt] = fe(0), [Ae, It] = fe(!1);
  he(() => {
    e && ee.current && nt(ee.current.getBoundingClientRect().width);
  }, [e]), Li({
    anchorRef: ee,
    panelRef: ne,
    open: e && Ae && R === "legacy",
    maxHeight: g,
    onPosition: tt
  }), Ur({
    anchor: ee,
    panelRef: ne,
    layer: L,
    open: e && Ae && R === "next",
    maxHeight: g,
    placement: "bottom-start",
    gap: 4,
    padding: 8,
    onPosition: tt
  });
  const Ye = gr({ enabled: e });
  he(() => {
    if (!e) return;
    const P = M == null ? void 0 : M.activeElement;
    !P || typeof P.closest != "function" || P.closest("input, textarea, [contenteditable]") && Ye.revealElement(P);
  }, [e, Ye, M]);
  const [Ct, dn] = fe({ top: !1, bottom: !1 });
  he(() => {
    if (!e || !Ae) {
      dn((rt) => rt.top || rt.bottom ? { top: !1, bottom: !1 } : rt);
      return;
    }
    const P = ne.current;
    if (!P) return;
    const j = ye ? P.querySelector("[data-menu-items]") : P;
    if (!j) return;
    const ve = (rt, Zt) => {
      dn((on) => on.top === rt && on.bottom === Zt ? on : { top: rt, bottom: Zt });
    }, Ee = () => {
      ve(
        j.scrollTop > 1,
        j.scrollTop + j.clientHeight < j.scrollHeight - 1
      );
    };
    Ee(), j.addEventListener("scroll", Ee, { passive: !0 });
    const we = typeof ResizeObserver < "u" ? new ResizeObserver(Ee) : null;
    we == null || we.observe(j);
    const qe = typeof MutationObserver < "u" ? new MutationObserver(Ee) : null;
    qe == null || qe.observe(j, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Je = j.ownerDocument.defaultView;
    return Je == null || Je.addEventListener("resize", Ee), () => {
      j.removeEventListener("scroll", Ee), we == null || we.disconnect(), qe == null || qe.disconnect(), Je == null || Je.removeEventListener("resize", Ee);
    };
  }, [e, Ae, ye, ze.maxH, ze.ready, ze.top, ze.left, E]), he(() => {
    var P;
    if (ze.ready && e) {
      if (u) {
        (P = le.current ?? ee.current) == null || P.focus({ preventScroll: !0 });
        return;
      }
      const j = ne.current;
      j && j.ownerDocument.activeElement !== j && !j.contains(j.ownerDocument.activeElement) && j.focus({ preventScroll: !0 });
    }
  }, [ze.ready, e, u]), he(() => {
    if (!e || !u) return;
    if (K.items.length === 0) {
      K.highlightedIndex !== -1 && K.setHighlighted(-1, "keyboard");
      return;
    }
    const P = K.highlightedIndex;
    (P < 0 || P >= K.items.length) && K.setHighlighted(0, "keyboard");
  }, [e, se, u, K.items.length]), Oe(() => {
    if (!e || !Ae) return;
    const P = ne.current;
    if (!P) return;
    const j = ye ? P.querySelector("[data-menu-items]") ?? P : P, ve = () => {
      if (K.highlightedIndex < 0 || K.pointerDriven) return;
      const we = P.querySelector(`[data-ei="${K.highlightedIndex}"]`);
      cr(we, j, Ye.viewport);
    };
    if (ve(), typeof ResizeObserver > "u") return;
    const Ee = new ResizeObserver(ve);
    return Ee.observe(j), () => Ee.disconnect();
  }, [e, Ae, ye, K.highlightedIndex, K.pointerDriven, Ye.viewport, ze]);
  const dt = ce((P) => {
    if (!(!P && !W.current)) {
      if (!P && pt.current) {
        if (ie) return;
        yt.current = !0;
      }
      n ? n(P) : P || t == null || t();
    }
  }, [n, t]), zt = $(H);
  zt.current = H;
  const pt = $(!1), yt = $(!1), vt = ce(() => {
    if (!W.current && zt.current) {
      if (yt.current) {
        yt.current = !1, pt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), bt = qt.isValidElement(r) ? r : null, Mt = $(!1), wt = ce(() => {
    const P = ee.current;
    P && (Mt.current = !0, P.focus({ preventScroll: !0 }), setTimeout(() => {
      Mt.current = !1;
    }, 0));
  }, []), Kt = bt ? qt.cloneElement(bt, {
    ref: (P) => {
      ee.current = P;
      const j = bt.props.ref;
      typeof j == "function" ? j(P) : j && (j.current = P);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...ie ? { type: bt.props.type ?? "text" } : {},
    ...ie ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": e ? `${Pe}-content` : void 0,
      "aria-activedescendant": e && K.highlightedIndex >= 0 ? `${Pe}-opt-${K.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (P) => {
      var j, ve;
      (ve = (j = bt.props).onPointerDownCapture) == null || ve.call(j, P), pt.current = !0, yt.current = !1, setTimeout(() => {
        pt.current = !1;
      }, 0);
    },
    onPointerDown: (P) => {
      var j, ve, Ee;
      if ((ve = (j = bt.props).onPointerDown) == null || ve.call(j, P), Cs(((Ee = P.currentTarget) == null ? void 0 : Ee.ownerDocument) ?? M, P), ie) {
        P.preventDefault();
        const we = W.current;
        we || n == null || n(!0);
        const qe = ee.current;
        qe == null || qe.focus(), !we && qe instanceof HTMLInputElement && qe.select();
      } else !W.current && zt.current && !yt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (P) => {
      var j, ve;
      (ve = (j = bt.props).onKeyDownCapture) == null || ve.call(j, P), ie && P.key === " " && P.stopPropagation();
    },
    onClick: (P) => {
      var j, ve;
      (ve = (j = bt.props).onClick) == null || ve.call(j, P), vt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (P) => {
      var j, ve;
      if (Mt.current) {
        Mt.current = !1;
        return;
      }
      (ve = (j = bt.props).onFocus) == null || ve.call(j, P);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (P) => {
      var ve, Ee, we, qe;
      if ((Ee = (ve = bt.props).onBlur) == null || Ee.call(ve, P), !ie || !W.current) return;
      const j = P.relatedTarget;
      j && ((we = ne.current) != null && we.contains(j) || (qe = ee.current) != null && qe.contains(j)) || setTimeout(() => {
        var Zt;
        const Je = ee.current;
        if (!Je || !W.current) return;
        const rt = Je.ownerDocument.activeElement;
        rt && (Je.contains(rt) || (Zt = ne.current) != null && Zt.contains(rt)) || (n == null || n(!1), t == null || t());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (P) => {
      var j, ve;
      if ((ve = (j = bt.props).onKeyDown) == null || ve.call(j, P), !(!ie || !W.current)) {
        if (P.key === "ArrowDown" || P.key === "ArrowUp") {
          P.preventDefault();
          const Ee = K.items;
          if (Ee.length === 0) return;
          const we = P.key === "ArrowDown" ? 1 : -1, qe = (K.highlightedIndex + we + Ee.length) % Ee.length;
          K.setHighlighted(qe, "keyboard");
        } else if (P.key === "Enter") {
          if (P.preventDefault(), tn(P)) return;
          const Ee = K.highlightedIndex, we = K.items[Ee >= 0 ? Ee : 0];
          we == null || we.activate();
        }
      }
    }
  }) : r, rn = /* @__PURE__ */ U("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ U("div", { style: { fontSize: De.menu.row.fs }, className: "font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Se.trim(),
      "”"
    ] }),
    /* @__PURE__ */ h("div", { style: { fontSize: De.meta.fs }, className: "mt-0.5 text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), fn = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${ye ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return he(() => {
    if (!e || !Ae) return;
    const P = ne.current;
    if (!P) return;
    const j = P.querySelector("[data-menu-items]") ?? P;
    return Pi(j);
  }, [e, Ae, ye]), /* @__PURE__ */ U(gt.Root, { open: e || H, onOpenChange: dt, modal: !1, children: [
    /* @__PURE__ */ h(gt.Trigger, { asChild: !0, children: Kt }),
    /* @__PURE__ */ h(gt.Portal, { container: re, children: /* @__PURE__ */ h(Fi.Provider, { value: V, children: /* @__PURE__ */ h(Hi.Provider, { value: _.attrs, children: /* @__PURE__ */ h(Ki.Provider, { value: { chain: oe, setChain: te, morph: a, keyboardOpened: p, setKeyboardOpened: D }, children: /* @__PURE__ */ h(Jr.Provider, { value: K, children: /* @__PURE__ */ h(Ns.Provider, { value: { query: se, setQuery: Z }, children: /* @__PURE__ */ h(ws.Provider, { value: me ? J : null, children: /* @__PURE__ */ h(As.Provider, { value: Pe, children: /* @__PURE__ */ U(
      gt.Content,
      {
        id: `${Pe}-content`,
        ref: $e,
        onEscapeKeyDown: T,
        onPointerMoveCapture: Ii,
        tabIndex: ie ? void 0 : -1,
        ..._.attrs,
        "data-ui-fixed": !0,
        className: `${fn} ${o || ""} ${d || ""}`,
        style: {
          touchAction: "manipulation",
          position: Q ? "absolute" : "fixed",
          left: ze.left,
          top: ze.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : mt || void 0,
          maxHeight: ze.maxH,
          visibility: ze.ready ? "visible" : "hidden"
        },
        onPointerLeave: K.pointerLeave,
        onPointerDownOutside: (P) => {
          const j = P.target;
          j != null && j.closest('[role="menu"], [data-radix-menu-content]') && P.preventDefault(), j && ee.current && ee.current.contains(j) && P.preventDefault();
        },
        onInteractOutside: (P) => {
          P.type === "dismissableLayer.focusOutside" && oe.length > 0 && P.preventDefault();
        },
        onFocusCapture: ie ? (P) => {
          P.target === P.currentTarget && (P.stopPropagation(), wt());
        } : void 0,
        onFocusOutside: (P) => {
          const j = P.target, ve = j instanceof Element ? j : (j == null ? void 0 : j.parentElement) ?? null, Ee = ee.current;
          if (ve && Ee && (ve === Ee || Ee.contains(ve) || ve.contains(Ee))) {
            P.preventDefault();
            return;
          }
          ve != null && ve.closest(
            '[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]'
          ) && P.preventDefault();
        },
        onCloseAutoFocus: ie ? (P) => {
          P.preventDefault(), wt();
        } : void 0,
        children: [
          Ie && /* @__PURE__ */ h("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: _e }, children: /* @__PURE__ */ U("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: xe, children: [
            b !== null && /* @__PURE__ */ h(
              "span",
              {
                "data-menu-search-icon": !0,
                className: "ui-icon shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
                style: { width: ke.icon, height: ke.icon },
                children: b === void 0 ? /* @__PURE__ */ h(Rr, {}) : b
              }
            ),
            /* @__PURE__ */ h(
              "input",
              {
                ref: le,
                value: se,
                onChange: (P) => Z(P.target.value),
                placeholder: m ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            se ? /* @__PURE__ */ h(
              _t,
              {
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center",
                style: { width: ke.box, height: ke.box },
                onPointerDown: (P) => P.stopPropagation(),
                onClick: () => {
                  var P;
                  Z(""), (P = le.current) == null || P.focus();
                },
                children: /* @__PURE__ */ h(lr, { style: { width: ke.icon, height: ke.icon } })
              }
            ) : /* @__PURE__ */ h("span", { className: "shrink-0", style: { width: ke.icon, height: ke.icon } })
          ] }) }),
          ye ? /* @__PURE__ */ U("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ h(Ar, { edge: "top", show: Ct.top }),
            l,
            de && rn,
            /* @__PURE__ */ h(Ar, { edge: "bottom", show: Ct.bottom })
          ] }) : /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h(Ar, { edge: "top", show: Ct.top }),
            l,
            de && rn,
            /* @__PURE__ */ h(Ar, { edge: "bottom", show: Ct.bottom })
          ] }),
          me && (v == null ? void 0 : v.footer) !== !1 && /* @__PURE__ */ h(
            Ss,
            {
              count: J.count,
              max: v == null ? void 0 : v.max,
              hiddenCount: (v == null ? void 0 : v.hiddenNote) === !1 ? 0 : J.hiddenCount,
              clear: (v == null ? void 0 : v.clear) !== !1,
              theme: V,
              onClear: J.clear,
              hero: {
                label: Ce,
                onClick: () => {
                  J.commit(), dt(!1);
                },
                disabled: J.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function hl({
  item: e,
  isActive: t,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = Mn(() => o(e.id));
  return /* @__PURE__ */ h(
    gt.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${s.rowText} ${t ? "" : s.rowTextHover}`,
      onSelect: (a) => {
        if (l.takeGhost()) {
          a.preventDefault();
          return;
        }
        if (l.suppressSelect()) {
          i || a.preventDefault();
          return;
        }
        i || a.preventDefault(), o(e.id);
      },
      onClick: l.onClick,
      onPointerDown: l.onPointerDown,
      onPointerUp: l.onPointerUp,
      onPointerCancel: l.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ h("span", { className: `truncate ${t ? s.rowActiveText : ""}`, children: r ? r(e) : e.name })
    }
  );
}
function Gt({ onActivate: e, disabled: t, className: n, style: r, children: i, ...o }) {
  const s = Mn(e, !!t);
  return /* @__PURE__ */ h(
    gt.Item,
    {
      ...o,
      disabled: t,
      style: r,
      className: n,
      onSelect: (l) => {
        l.preventDefault(), !s.takeGhost() && (s.suppressSelect() || t || e());
      },
      onClick: s.onClick,
      onPointerDown: s.onPointerDown,
      onPointerUp: s.onPointerUp,
      onPointerCancel: s.onPointerCancel,
      onTouchStart: () => {
      },
      children: i
    }
  );
}
function Hu({
  open: e,
  onClose: t,
  items: n,
  activeId: r,
  onSelect: i,
  onRename: o,
  onDuplicate: s,
  onDelete: l,
  onCreate: a,
  onImport: d,
  onExport: g,
  onReset: f,
  onTrash: u,
  closeOnSelect: m,
  readOnly: b = !1,
  theme: x,
  align: y,
  label: k,
  header: v,
  itemLabel: T,
  trigger: A,
  minItems: _ = 1,
  itemRender: V,
  morph: oe = !0,
  contentClassName: te,
  itemActions: p,
  footerActions: D
}) {
  const C = zi(), M = ut(), R = pr(), Q = cl(), H = M.menu.actionButton, G = { width: H.box, height: H.box }, [L, re] = fe(null), [ee, ne] = fe(""), [W, E] = fe(null), ae = $(ee);
  ae.current = ee;
  const ie = $(null), se = $(null), [Z, Me] = fe(null), Se = ce((S) => {
    se.current = S, Me(S);
  }, []), Pe = gr({ enabled: L !== null }), le = $(Pe.viewport);
  Pe.viewport.width > 0 && Pe.viewport.height > 0 && (le.current = Pe.viewport);
  const De = $(null), Y = ce(() => {
    cr(ie.current, se.current, le.current);
  }, []), xe = ys({
    open: e,
    scroller: () => se.current,
    row: () => {
      var S;
      return ((S = se.current) == null ? void 0 : S.querySelector('[data-active="1"]')) ?? null;
    }
  });
  he(() => {
    if (!e) return;
    const S = (I) => {
      var ge, pe;
      const Ce = I.target;
      if (Ce && Ce.closest("input, textarea, [contenteditable]")) {
        if (L && Ce === ie.current)
          if (I.key === "Enter") {
            if (I.preventDefault(), I.stopImmediatePropagation(), tn(I)) return;
            _e();
          } else I.key === "Escape" && (I.preventDefault(), I.stopImmediatePropagation(), Te());
        return;
      }
      const Le = (ge = se.current) == null ? void 0 : ge.closest(".ui-menu");
      if (!Le || !Le.contains(I.target)) return;
      const He = Le.ownerDocument, Ne = [...Le.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], B = [...Le.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], q = [...Ne, ...B];
      if (I.key === "ArrowDown" || I.key === "ArrowUp") {
        I.preventDefault(), I.stopImmediatePropagation();
        const $e = He.activeElement;
        let ze = $e ? q.indexOf($e) : -1;
        if (ze < 0 && $e) {
          const Ae = $e.closest("[data-im-row]"), It = Ae == null ? void 0 : Ae.querySelector('[role="menuitem"]:first-child');
          It && (ze = Ne.indexOf(It));
        }
        const tt = I.key === "ArrowDown" ? 1 : -1, mt = ze < 0 ? tt === 1 ? 0 : q.length - 1 : (ze + tt + q.length) % q.length, nt = q[mt];
        nt == null || nt.focus({ preventScroll: !0 }), An((nt == null ? void 0 : nt.closest("[data-im-row]")) ?? nt, "nearest", se.current);
        return;
      }
      if (I.key === "ArrowLeft" || I.key === "ArrowRight") {
        const $e = He.activeElement, ze = $e == null ? void 0 : $e.closest("[data-im-row]");
        if (!ze) return;
        I.preventDefault(), I.stopImmediatePropagation();
        const tt = [...ze.querySelectorAll('[role="menuitem"]')].slice(1);
        if (tt.length === 0) return;
        const mt = $e && ze.contains($e) ? tt.indexOf($e) : -1, nt = I.key === "ArrowRight" ? 1 : -1, Ae = mt < 0 ? 0 : (mt + nt + tt.length) % tt.length;
        (pe = tt[Ae]) == null || pe.focus({ preventScroll: !0 });
        return;
      }
    }, J = (Z == null ? void 0 : Z.ownerDocument) ?? null;
    return J == null || J.addEventListener("keydown", S, { capture: !0 }), () => J == null ? void 0 : J.removeEventListener("keydown", S, { capture: !0 });
  }, [e, L, Z]), Oe(() => {
    if (!L) return;
    De.current = L;
    const S = ie.current;
    S && (S.focus({ preventScroll: !0 }), S.select(), Y());
  }, [L, Y]), Oe(() => {
    if (!L) return;
    Y();
    const S = se.current;
    if (!S || typeof ResizeObserver > "u") return;
    const J = new ResizeObserver(() => Y());
    return J.observe(S), () => J.disconnect();
  }, [L, Z, Pe.viewport, Y]), he(() => {
    if (!L) return;
    const S = n.find((Le) => Le.id === L);
    S && !ee && ne(S.name);
    const J = requestAnimationFrame(() => {
      const Le = ie.current;
      Le && (Le.focus({ preventScroll: !0 }), Le.select(), Y());
    });
    let I = 0;
    const Ce = window.setInterval(() => {
      const Le = ie.current;
      if (I++, !Le || I > 12) {
        clearInterval(Ce);
        return;
      }
      Le.ownerDocument.activeElement !== Le && (Le.focus({ preventScroll: !0 }), Le.select(), Y());
    }, 50);
    return () => {
      cancelAnimationFrame(J), clearInterval(Ce);
    };
  }, [L, Y]), he(() => {
    if (L) return;
    const S = De.current;
    if (!S) return;
    De.current = null;
    const J = se.current, I = J == null ? void 0 : J.closest('[role="menu"]');
    if (!I || !J) return;
    const Ce = Array.from(J.querySelectorAll("[data-im-row]")).find((He) => He.getAttribute("data-im-row") === S) ?? null, Le = (Ce == null ? void 0 : Ce.querySelector('[role="menuitem"]')) ?? I;
    Le.isConnected && (Le.focus({ preventScroll: !0 }), Ce && cr(Ce, J, le.current));
  }, [L]), he(() => {
    if (L) {
      const S = n.find((J) => J.id === L);
      S && !ee && ne(S.name);
    }
  }, [L, n]);
  const ke = (S, J) => {
    E(null), re(S), ne(J);
  }, _e = () => {
    if (!L) return;
    const S = ae.current.trim(), J = n.some((Ce) => Ce.id === L);
    if (!S) {
      if (!J) {
        const Ce = o(L, S);
        if (typeof Ce == "string" && Ce) {
          E(Ce);
          return;
        }
      }
      re(null), ne(""), E(null);
      return;
    }
    const I = o(L, S);
    if (typeof I == "string" && I) {
      E(I);
      return;
    }
    E(null), re(null), ne("");
  }, Te = () => {
    re(null), ne(""), E(null);
  }, Ie = T || v.replace(/S$/, "").replace(/s$/, ""), Ke = () => {
    re(null), ne(""), E(null), t(!1);
  }, K = () => {
    if (!a) return;
    const S = a();
    if (!S) return;
    const J = typeof S == "string" ? S : S.id, I = typeof S == "string" ? "" : S.name ?? "";
    J && ke(J, I);
  }, de = !!L && !n.some((S) => S.id === L), me = `new ${Ie}`, ye = (S, J) => /* @__PURE__ */ U(st, { children: [
    /* @__PURE__ */ h("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ h(
      "input",
      {
        ref: ie,
        value: ee,
        "aria-label": S ? `Name new ${Ie}` : `Rename ${J}`,
        onFocus: Y,
        onChange: (I) => {
          ne(I.target.value), W && E(null);
        },
        onKeyDown: (I) => {
          if (I.key === "Enter") {
            if (I.preventDefault(), I.stopPropagation(), tn(I)) return;
            _e();
          }
          I.key === "Escape" && (I.preventDefault(), I.stopPropagation(), Te());
        },
        className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
        style: {
          ...R,
          ...S && !(M.coarse && M.scale > 0) ? { lineHeight: "16px" } : null,
          ...M.coarse && M.scale > 0 ? { fontSize: zo, lineHeight: `${Math.max(20, M.menu.row.lineHeight)}px` } : null
        }
      }
    ) }),
    /* @__PURE__ */ h(
      Gt,
      {
        "aria-label": S ? `Create ${Ie}` : `Confirm rename ${J}`,
        title: S ? `Create ${Ie}` : `Confirm rename ${J}`,
        className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${C.editConfirm}`,
        style: G,
        onActivate: () => _e(),
        children: /* @__PURE__ */ h(jr, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
      }
    ),
    /* @__PURE__ */ h(
      Gt,
      {
        "aria-label": S ? `Cancel new ${Ie}` : `Cancel rename ${J}`,
        title: S ? `Cancel new ${Ie}` : `Cancel rename ${J}`,
        className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${C.editCancel}`,
        style: G,
        onActivate: () => Te(),
        children: /* @__PURE__ */ h(lr, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
      }
    )
  ] }), Ze = W ? /* @__PURE__ */ h(
    "p",
    {
      role: "alert",
      "data-im-error": !0,
      style: { fontSize: M.meta.xsFs },
      className: "px-3 pb-1 leading-tight text-[color:var(--ui-danger-text)]",
      children: W
    }
  ) : null;
  return /* @__PURE__ */ U(
    fl,
    {
      open: e,
      onOpenChange: (S) => {
        if (S)
          re(null), ne(""), E(null);
        else {
          const J = !!L && n.some((I) => I.id === L);
          L && J && ee.trim() && o(L, ee.trim()), re(null), ne(""), E(null);
        }
        (!S || !b) && t(S);
      },
      width: "w-80",
      theme: x,
      align: y,
      trigger: A,
      morph: oe,
      contentClassName: te,
      onEscapeKeyDown: (S) => {
        const J = S.target;
        L && J && J.closest("input, textarea, [contenteditable]") && S.preventDefault();
      },
      children: [
        /* @__PURE__ */ h("div", { style: Q, className: "shrink-0 font-semibold uppercase tracking-wider ui-label", children: v }),
        /* @__PURE__ */ h("div", { ref: Se, "data-im-list": !0, onPointerEnter: xe.engage, onPointerDown: xe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: n.map((S) => {
          const J = S.id === r, I = L === S.id, Ce = S.name.trim() || "item", Le = !!S.builtin, He = (p == null ? void 0 : p(S)) ?? [];
          return /* @__PURE__ */ U(qt.Fragment, { children: [
            /* @__PURE__ */ h("div", { "data-im-row": S.id, "data-active": J ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${J || I ? C.rowActiveBg : C.rowHoverBg} ${L && !I ? "opacity-40 pointer-events-none" : ""}`, children: I ? ye(!1, Ce) : /* @__PURE__ */ U(st, { children: [
              /* @__PURE__ */ h(
                hl,
                {
                  item: S,
                  isActive: J,
                  itemSize: R,
                  itemRender: V,
                  closeOnSelect: m,
                  onSelect: i,
                  d: C
                }
              ),
              He.map((Ne, B) => {
                const q = b || !!Ne.disabled, ge = Le && B === He.length - 1;
                return /* @__PURE__ */ h("span", { className: "shrink-0 inline-flex", children: /* @__PURE__ */ h(il, { content: Ne.tooltip ?? Ne.label, children: /* @__PURE__ */ h(
                  Gt,
                  {
                    "aria-label": Ne.label,
                    "data-im-action": Ne.id,
                    style: G,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${J ? C.btnActive : C.btnBase}${ge ? " mr-1" : ""}${q ? ` ${C.btnDisabled}` : ""}`,
                    onActivate: () => {
                      Ne.onSelect(S), Ne.closeOnSelect !== !1 && Ke();
                    },
                    disabled: q,
                    children: Ne.icon
                  }
                ) }) }, Ne.id);
              }),
              !Le && /* @__PURE__ */ U(st, { children: [
                /* @__PURE__ */ h(
                  Gt,
                  {
                    "aria-label": `Rename ${Ce}`,
                    title: `Rename ${Ce}`,
                    style: G,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${J ? C.btnActive : C.btnBase}`,
                    onActivate: () => ke(S.id, S.name),
                    disabled: b,
                    children: /* @__PURE__ */ h(nc, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
                  }
                ),
                s && /* @__PURE__ */ h(
                  Gt,
                  {
                    "aria-label": `Duplicate ${Ce}`,
                    title: `Duplicate ${Ce}`,
                    style: G,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${J ? C.btnActive : C.btnBase}`,
                    onActivate: () => {
                      const Ne = s(S.id);
                      Ne && ke(Ne, `${S.name} Copy`);
                    },
                    disabled: b,
                    children: /* @__PURE__ */ h(rc, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
                  }
                ),
                /* @__PURE__ */ h(
                  Gt,
                  {
                    "aria-label": `Delete ${Ce}`,
                    title: `Delete ${Ce}`,
                    style: G,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= _ ? C.btnDisabled : J ? C.btnDangerActive : C.btnDanger}`,
                    onActivate: () => l(S.id),
                    disabled: b || n.length <= _,
                    children: /* @__PURE__ */ h(oo, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
                  }
                )
              ] })
            ] }) }),
            I && Ze
          ] }, S.id);
        }) }),
        /* @__PURE__ */ U("div", { className: "shrink-0", children: [
          f && /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h(gt.Separator, { className: C.separator }),
            /* @__PURE__ */ U(
              Gt,
              {
                style: R,
                className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${C.itemDefault} ui-row`,
                onActivate: f,
                disabled: b,
                children: [
                  /* @__PURE__ */ h(ic, { width: H.glyph, height: H.glyph, className: C.icon }),
                  "Reset to Default"
                ]
              }
            )
          ] }),
          (a || d || g || u || de && !a) && /* @__PURE__ */ h(gt.Separator, { className: C.separator }),
          de && !a && /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: ye(!0, me) }),
            Ze
          ] }),
          a && (de ? /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: ye(!0, me) }),
            Ze
          ] }) : /* @__PURE__ */ U(
            Gt,
            {
              style: R,
              className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${C.itemDefault} ui-row`,
              onActivate: K,
              disabled: b,
              children: [
                /* @__PURE__ */ h(Gr, { width: H.glyph, height: H.glyph, className: C.icon }),
                "New ",
                Ie
              ]
            }
          )),
          d && /* @__PURE__ */ U(
            Gt,
            {
              style: R,
              className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${C.itemDefault} ui-row`,
              onActivate: d,
              disabled: b,
              children: [
                /* @__PURE__ */ U("svg", { width: H.glyph, height: H.glyph, className: C.icon, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ h("polyline", { points: "7 10 12 15 17 10" }),
                  /* @__PURE__ */ h("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
                ] }),
                "Import"
              ]
            }
          ),
          g && /* @__PURE__ */ U(
            Gt,
            {
              style: R,
              className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${C.itemDefault} ui-row`,
              onActivate: g,
              disabled: b,
              children: [
                /* @__PURE__ */ U("svg", { width: H.glyph, height: H.glyph, className: C.icon, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ h("polyline", { points: "17 8 12 3 7 8" }),
                  /* @__PURE__ */ h("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
                ] }),
                "Export"
              ]
            }
          ),
          u && /* @__PURE__ */ U(
            Gt,
            {
              style: R,
              className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${C.itemDefault} ui-row`,
              onActivate: u,
              disabled: b,
              children: [
                /* @__PURE__ */ h(oo, { width: H.glyph, height: H.glyph, className: C.icon }),
                "Trash"
              ]
            }
          ),
          D && D.length > 0 && /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h(gt.Separator, { className: C.separator }),
            D.map((S) => {
              const J = b || !!S.disabled;
              return /* @__PURE__ */ U(
                Gt,
                {
                  "data-im-footer-action": S.id,
                  style: R,
                  className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.danger ? C.itemDanger : C.itemDefault} ui-row`,
                  onActivate: () => {
                    S.onSelect(), S.closeOnSelect !== !1 && Ke();
                  },
                  disabled: J,
                  children: [
                    S.icon,
                    S.label
                  ]
                },
                S.id
              );
            })
          ] })
        ] })
      ]
    }
  );
}
function gl({
  onClick: e,
  icon: t,
  disabled: n = !1,
  variant: r = "default",
  className: i = "",
  children: o,
  keepOpen: s = !1,
  selected: l = !1,
  rightAction: a,
  trailing: d,
  group: g,
  itemId: f
}) {
  var E;
  Ts();
  const u = zi(), m = pr(), b = Ds(), x = ut(), { menu: y } = x, k = Math.min(x.check.selectionCheck, y.group.lineHeight), v = $(!1), T = $(null), A = Ba(), _ = !!A && f !== void 0, V = A && f !== void 0 ? A.isSelected(f) : l, oe = n || (A && f !== void 0 ? !A.canToggle(f) : !1), te = () => {
    oe || (A && f !== void 0 ? A.toggle(f) : e());
  }, p = Mn(te, oe), { myIndex: D, highlighted: C, pointerMove: M, api: R } = dl({
    label: () => $s(o),
    activate: te,
    disabled: oe,
    group: g,
    itemId: f
  }), { query: Q } = al(), H = Q.trim() !== "" && D < 0, G = ll(), L = g == null ? void 0 : g.trim(), re = !!L && D >= 0 && (D === 0 || ((E = R == null ? void 0 : R.items[D - 1]) == null ? void 0 : E.group) !== L), ee = L && A ? ((R == null ? void 0 : R.items) ?? []).filter((ae) => ae.group === L && ae.itemId).map((ae) => ae.itemId).filter((ae) => !A.isDisabled(ae)) : [], ne = A && ee.length > 0 ? A.groupState(ee) : "none", W = r === "danger" ? u.itemDanger : u.itemDefault;
  return /* @__PURE__ */ U(st, { children: [
    re && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ h(
      "div",
      {
        "data-menu-group": L,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${A && ee.length > 0 ? "" : "pointer-events-none"}`,
        style: b,
        children: A && ee.length > 0 ? /* @__PURE__ */ U("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h(
            _t,
            {
              tabIndex: -1,
              "aria-label": `Select all ${L}`,
              onMouseDown: (ae) => ae.preventDefault(),
              onClick: () => A.toggleGroup(ee),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ h(
                _r,
                {
                  checked: ne === "all",
                  indeterminate: ne === "some",
                  indicator: A.indicator,
                  size: k
                }
              )
            }
          ),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: L })
        ] }) : L
      }
    ) }),
    /* @__PURE__ */ U(
      gt.Item,
      {
        ref: T,
        id: G && D >= 0 ? `${G}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ..._ ? { role: "menuitemcheckbox", "aria-checked": V } : {},
        style: { ...m, display: H ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${W} ${_ ? "" : l ? "ui-item-selected" : ""} ${C ? "ui-item-highlighted" : ""} ${oe ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (ae) => {
          if (v.current) {
            v.current = !1;
            return;
          }
          if (p.takeGhost()) {
            ae.preventDefault();
            return;
          }
          if (p.suppressSelect()) {
            (s || _) && ae.preventDefault();
            return;
          }
          if (_) {
            ae.preventDefault(), A && f !== void 0 && A.toggle(f);
            return;
          }
          s && ae.preventDefault(), e();
        },
        onClick: p.onClick,
        onPointerDown: p.onPointerDown,
        onPointerUp: p.onPointerUp,
        onPointerCancel: p.onPointerCancel,
        onPointerMove: M,
        onTouchStart: () => {
        },
        disabled: oe,
        children: [
          _ && /* @__PURE__ */ h(_r, { checked: V, disabled: oe, indicator: A.indicator }),
          t && /* @__PURE__ */ h(
            "span",
            {
              className: `${u.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`,
              style: { width: y.icon.glyph, height: y.icon.glyph },
              children: t
            }
          ),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: o }),
          d && /* @__PURE__ */ h("span", { className: "shrink-0 ml-1 flex items-center", children: d }),
          a && /* @__PURE__ */ h(
            "span",
            {
              className: `shrink-0 ml-1 rounded flex items-center justify-center ${u.rightAction}`,
              style: { width: y.actionButton.box, height: y.actionButton.box },
              title: a.title,
              onPointerDown: (ae) => {
                ae.stopPropagation(), ae.preventDefault(), v.current = !0, a.onClick();
              },
              onPointerUp: (ae) => ae.stopPropagation(),
              onClick: (ae) => {
                ae.stopPropagation(), ae.preventDefault();
              },
              children: /* @__PURE__ */ h(
                "span",
                {
                  className: "inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full",
                  style: { width: y.actionButton.glyph, height: y.actionButton.glyph },
                  children: a.icon
                }
              )
            }
          )
        ]
      }
    )
  ] });
}
function ml({ id: e, label: t, icon: n, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: d, morph: g, keyboardOpened: f, setKeyboardOpened: u } = Ut(Ki), { menu: m, iconButton: b } = ut(), x = m.pad, y = a.includes(e), k = l ?? "replace", v = kt && k === "accordion", T = kt && k === "replace", A = a[a.length - 1] === e;
  Ts();
  const _ = ol(), V = Yn(), oe = wn(), p = Xn() === "next", [D, C] = fe(y), M = (y || D) && p && oe ? Xt(oe) : null, R = p ? M ?? void 0 : V ?? void 0;
  Qr((V == null ? void 0 : V.ownerDocument) ?? oe);
  const Q = $(null), H = $(null), G = $(null), L = $(null), re = $(0), ee = $(0), ne = $(null), W = $(null), [E, ae] = fe(!1), ie = !y && D;
  he(() => {
    y && C(!0);
  }, [y]), he(() => () => {
    W.current != null && window.clearTimeout(W.current), W.current = null;
  }, []);
  const se = () => d((B) => {
    const q = B.indexOf(e);
    return q >= 0 ? B.slice(0, q) : B;
  }), Z = (B, q) => {
    var mt;
    const ge = (mt = Q.current) == null ? void 0 : mt.ownerDocument;
    if (!ge) return;
    let pe = 0;
    const $e = () => {
      ge.removeEventListener("click", ze, !0), ge.removeEventListener("pointerdown", tt, !0), pe && window.clearTimeout(pe);
    }, ze = (nt) => {
      if (Math.hypot(nt.clientX - B, nt.clientY - q) > 14) {
        $e();
        return;
      }
      const Ae = nt.target;
      if (Ae != null && Ae.closest('[role="menuitem"]')) {
        $e();
        return;
      }
      nt.preventDefault(), nt.stopImmediatePropagation(), $e();
    }, tt = () => $e();
    ge.addEventListener("click", ze, !0), ge.addEventListener("pointerdown", tt, !0), pe = window.setTimeout($e, 600);
  }, Me = () => {
    if (T && qn(g)) {
      const B = H.current, q = L.current;
      if (B && q && B.isConnected && q.isConnected) {
        const ge = B.getBoundingClientRect();
        delete q.dataset.submenuOpen, delete q.dataset.submenuInert, B.style.visibility = "hidden", lo(ee, q, ge);
      }
    }
    se();
  }, Se = Oi(), Pe = Bi(), le = $(Pe);
  le.current = Pe;
  const De = $(null);
  he(() => {
    var q;
    const B = {
      label: t,
      activate: () => {
        u(e), d((ge) => ge.includes(e) ? ge : [...ge, e]);
      },
      submenu: !0
    };
    return De.current = B, (q = le.current) == null ? void 0 : q.register(B);
  }, []);
  const Y = Pe && De.current ? Pe.items.indexOf(De.current) : -1, xe = Y >= 0 && Y === Pe.highlightedIndex, ke = ce(() => {
    const B = Q.current;
    if (!B || !B.isConnected) return null;
    const q = B.getBoundingClientRect();
    return { left: q.left, top: q.top, width: q.width, height: q.height };
  }, []), _e = hr({
    visible: y,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: g && !T,
    anchor: ke,
    onClosed: () => C(!1)
  }), Te = $(() => {
  }), Ie = $(() => {
  }), Ke = $(() => {
  });
  Vi(y && A, Se, Te, {
    onCloseSub: () => {
      Me(), Pe && Y >= 0 && Pe.setHighlighted(Y, "keyboard");
    }
  });
  const K = $(f);
  K.current = f, he(() => {
    y && (K.current === e ? (Se.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var B;
      return (B = H.current) == null ? void 0 : B.focus();
    }), u(null)) : Se.setHighlighted(-1, "keyboard"));
  }, [y]), qi(y, Ie), _i(y, Se, Te, H, !A, Ke), he(() => {
    if (!v || !y) return;
    const B = Q.current, q = (B == null ? void 0 : B.closest("[data-submenu-panel]")) ?? (B == null ? void 0 : B.closest('[role="menu"]'));
    if (q)
      return q.dataset.submenuOpen = "accordion", () => {
        delete q.dataset.submenuOpen;
      };
  }, [v, y]);
  const [de, me] = fe(null), [ye, Ze] = fe(null), S = ce(() => {
    const B = Q.current;
    if (!B || !B.isConnected) return null;
    const q = B.getBoundingClientRect(), ge = de ? de.alignOffset : -4;
    return { x: q.left, y: q.top + ge, width: q.width, height: q.height };
  }, [de]);
  Ur({
    anchor: S,
    panelRef: H,
    layer: M,
    open: y && E && p,
    placement: i === "left" ? "left-start" : "right-start",
    gap: de ? de.sideOffset : 8,
    padding: 8,
    onPosition: Ze
  }), Oe(() => {
    const B = H.current;
    if (!B) return;
    const q = () => {
      const $e = G.current;
      if (!$e) {
        B.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ze = getComputedStyle($e), tt = (parseFloat(ze.top) || 0) + $e.getBoundingClientRect().height + (parseFloat(ze.marginBottom) || 0);
      B.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, tt)}px`);
    };
    q();
    const ge = G.current;
    if (!ge) return () => {
      B.style.removeProperty("--ui-submenu-sticky-top");
    };
    const pe = new ResizeObserver(q);
    return pe.observe(ge), () => {
      pe.disconnect(), B.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [y, de, E]), he(() => {
    if (!y || !E) return;
    const B = H.current;
    if (B)
      return Pi(B);
  }, [y, E, de]), Oe(() => {
    if (!y || !kt || v) {
      me(null);
      return;
    }
    const B = Q.current, q = B == null ? void 0 : B.closest('[role="menu"]');
    if (!B || !q) return;
    L.current = q;
    const ge = B.getBoundingClientRect(), pe = q.getBoundingClientRect(), $e = parseInt(getComputedStyle(q).zIndex, 10) || 0;
    me({
      presentation: "replace",
      sideOffset: pe.left - ge.right,
      alignOffset: pe.top - ge.top,
      width: pe.width,
      childZ: $e + 2
    }), q.dataset.submenuOpen = "replace", H.current && qn(g) && (H.current.style.visibility = "hidden");
    const ze = window.setTimeout(() => {
      q.isConnected && (q.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ze), delete q.dataset.submenuOpen, delete q.dataset.submenuInert, L.current === q && (L.current = null);
    };
  }, [y, k]), Oe(() => {
    if (!y || !T || !de || !E || !qn(g)) return;
    const B = H.current, q = L.current;
    if (!B || !q) return;
    B.style.visibility = "hidden";
    let ge = 0, pe = 0;
    return ge = requestAnimationFrame(() => {
      pe = requestAnimationFrame(() => {
        if (!B.isConnected || !q.isConnected) return;
        const $e = q.getBoundingClientRect();
        !$e.width || !$e.height || (B.style.visibility = "visible", lo(re, B, $e));
      });
    }), () => {
      cancelAnimationFrame(ge), cancelAnimationFrame(pe);
    };
  }, [y, T, de, E]), qt.useLayoutEffect(() => {
    var q;
    if (!y || Se.highlightedIndex < 0 || Se.pointerDriven) return;
    const B = (q = H.current) == null ? void 0 : q.querySelector(`[data-ei="${Se.highlightedIndex}"]`);
    An(B, "nearest", H.current);
  }, [y, Se.highlightedIndex, Se.pointerDriven]);
  const J = $(null), I = ce((B) => {
    var q;
    if (B) {
      B.addEventListener("keydown", Te.current, { capture: !0 }), B.addEventListener("wheel", Ie.current, { passive: !1 });
      const ge = B.ownerDocument;
      J.current = ge, ge.addEventListener("keydown", Ke.current, { capture: !0 });
    } else
      (q = J.current) == null || q.removeEventListener("keydown", Ke.current, { capture: !0 }), J.current = null;
    H.current = B, ae(!!B), _e(B);
  }, [_e]), Ce = pr(), Le = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${xe ? " ui-item-highlighted" : ""}${ie ? " ui-sub-closing" : ""}`, He = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`, Ne = de || p ? {
    ...de ? { width: de.width, zIndex: de.childZ } : {},
    ...p ? {
      position: "absolute",
      left: (ye == null ? void 0 : ye.left) ?? 0,
      top: (ye == null ? void 0 : ye.top) ?? 0,
      visibility: ye ? "visible" : "hidden"
    } : {}
  } : void 0;
  return /* @__PURE__ */ U(gt.Sub, { open: y || D, onOpenChange: (B) => d((q) => {
    if (!B) {
      const ge = q.indexOf(e);
      return ge >= 0 ? q.slice(0, ge) : q;
    }
    return q.includes(e) ? q : [...q, e];
  }), children: [
    /* @__PURE__ */ U(
      gt.SubTrigger,
      {
        ref: Q,
        "data-ei": Y >= 0 ? Y : void 0,
        "data-submenu-header": kt ? "true" : void 0,
        style: Ce,
        className: Le,
        onTouchStart: () => {
        },
        onPointerMove: (B) => {
          const q = Zr(B.nativeEvent);
          Pe && Y >= 0 && q && Pe.setHighlighted(Y, "pointer"), q && B.defaultPrevented && B.pointerType !== "touch" && !y && !v && W.current == null && (W.current = window.setTimeout(() => {
            W.current = null, u(null), d((ge) => ge.includes(e) ? ge : [...ge, e]);
          }, 100));
        },
        onPointerLeave: () => {
          W.current != null && (window.clearTimeout(W.current), W.current = null);
        },
        onPointerDown: (B) => {
          B.pointerType === "pen" ? (B.preventDefault(), d((q) => y ? q.slice(0, q.indexOf(e)) : [...q, e])) : T && B.pointerType === "touch" && (ne.current = { x: B.clientX, y: B.clientY });
        },
        onPointerUp: (B) => {
          if (!T || B.pointerType !== "touch") return;
          const q = ne.current;
          ne.current = null, !(!q || y) && (Math.hypot(B.clientX - q.x, B.clientY - q.y) > 8 || (u(null), Z(B.clientX, B.clientY), d((ge) => ge.includes(e) ? ge : [...ge, e])));
        },
        onPointerCancel: () => {
          ne.current = null;
        },
        onClick: (B) => {
          if (ds(B.currentTarget, B)) {
            B.preventDefault();
            return;
          }
          !v || !y || (B.preventDefault(), B.stopPropagation(), Me());
        },
        children: [
          i === "left" && /* @__PURE__ */ h(hi, { style: { width: m.icon.glyph, height: m.icon.glyph }, className: "ui-icon shrink-0 rotate-180 order-first" }),
          /* @__PURE__ */ U("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ h("span", { className: "ui-icon shrink-0", children: n }),
            t
          ] }),
          i === "right" && /* @__PURE__ */ h(hi, { style: { width: m.icon.glyph, height: m.icon.glyph }, className: "ui-icon shrink-0" })
        ]
      }
    ),
    v && y && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ h("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !v && /* @__PURE__ */ h(gt.Portal, { container: R, children: /* @__PURE__ */ h(
      gt.SubContent,
      {
        ref: I,
        ..._,
        onPointerMoveCapture: Ii,
        "data-submenu-content": !0,
        "data-submenu-presentation": de == null ? void 0 : de.presentation,
        ...p ? { "data-side": i } : {},
        className: He,
        align: de ? "start" : void 0,
        sideOffset: de ? de.sideOffset : 8,
        alignOffset: de ? de.alignOffset : -4,
        collisionPadding: 8,
        style: Ne,
        onPointerLeave: Se.pointerLeave,
        onFocusOutside: (B) => {
          const q = B.target, ge = H.current;
          if (!q || !ge) return;
          const pe = q.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!pe) return;
          if (ge.contains(q) || ge.contains(pe)) {
            B.preventDefault();
            return;
          }
          const $e = pe.getAttribute("aria-labelledby"), ze = $e ? q.ownerDocument.getElementById($e) : null;
          ze && ge.contains(ze) && B.preventDefault();
        },
        children: /* @__PURE__ */ U(Jr.Provider, { value: Se, children: [
          de && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ h(
            "div",
            {
              ref: G,
              "data-submenu-back": !0,
              style: { top: -x, marginLeft: -x, marginTop: -x, marginBottom: x, boxShadow: `0 ${x}px 0 0 var(--ui-menu-bg)` },
              className: "sticky z-10 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ h(
                gl,
                {
                  keepOpen: !0,
                  onClick: Me,
                  icon: /* @__PURE__ */ h(oc, { style: { width: b.icon, height: b.icon }, className: "shrink-0" }),
                  children: t
                }
              )
            }
          ),
          o
        ] })
      }
    ) })
  ] });
}
const yn = 8, pl = { body: null }, zu = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const d = un(), g = l ? { theme: l, attrs: { "data-theme": l } } : d ? ps(void 0, d) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: f } = g, m = ut().menu.row.fs, b = $(null), x = _o(), y = Yn(), k = wn(), T = Xn() === "next", A = e && T && k ? Xt(k) : null, [_, V] = fe(!1), [oe, te] = fe(null), p = Bc(
    T ? null : oe,
    T ? pl : (x == null ? void 0 : x.document) ?? null
  ), [D, C] = fe([]), [M, R] = fe(null), Q = Oi();
  Qr((x == null ? void 0 : x.document) ?? null, e ? { x: t, y: n } : null), he(() => {
    if (e)
      return Q.setHighlighted(-1, "keyboard"), cs(r);
  }, [e, r]);
  const H = $({ left: t, top: n });
  e && (H.current = { left: t, top: n });
  const G = ce(() => ({ left: H.current.left, top: H.current.top, width: 0, height: 0 }), []), L = hr({
    visible: !0,
    morph: a,
    anchor: G,
    cloneOnUnmount: !0
  }), re = $(() => {
  }), ee = $(() => {
  }), ne = $(() => {
  });
  Vi(e, Q, re), Oe(() => {
    if (!e || Q.highlightedIndex < 0 || Q.pointerDriven) return;
    const le = b.current;
    An(
      le == null ? void 0 : le.querySelector(`[data-ei="${Q.highlightedIndex}"]`),
      "nearest",
      le
    );
  }, [e, Q.highlightedIndex, Q.pointerDriven]), qi(e, ee), _i(e, Q, re, b, D.length > 0, ne);
  const W = $(null), E = ce((le) => {
    var De;
    if (le) {
      le.addEventListener("keydown", re.current, { capture: !0 }), le.addEventListener("wheel", ee.current, { passive: !1 });
      const Y = le.ownerDocument;
      W.current = Y, Y.addEventListener("keydown", ne.current, { capture: !0 });
    } else
      (De = W.current) == null || De.removeEventListener("keydown", ne.current, { capture: !0 }), W.current = null;
    b.current = le, te((le == null ? void 0 : le.parentElement) ?? null), V(!!le), L(le);
  }, [L]), [ae, ie] = fe(null), [se, Z] = fe(null);
  if (Oe(() => {
    var B;
    if (T || !e || !_ || !b.current) return;
    const le = b.current, De = x ?? null, Y = (De == null ? void 0 : De.document) ?? le.ownerDocument, xe = le.parentElement ?? Y.body, ke = Yr(xe, Y), _e = De ? Wn(De) : { usable: { x: 0, y: 0, width: 0, height: 0 } }, Te = zc(ke, _e.usable, Y, De), Ie = ke.scale.x || 1, Ke = ke.scale.y || 1, K = {
      left: ke.origin.x + Te.x * Ie,
      top: ke.origin.y + Te.y * Ke,
      right: ke.origin.x + (Te.x + Te.width) * Ie,
      bottom: ke.origin.y + (Te.y + Te.height) * Ke
    }, de = le.offsetWidth * Ie, me = le.offsetHeight * Ke, ye = yn * Ie, Ze = yn * Ke, S = (B = o == null ? void 0 : o.current) == null ? void 0 : B.getBoundingClientRect(), J = S ? Math.min(S.right, K.right) : K.right, I = S ? Math.min(S.bottom, K.bottom) : K.bottom, Ce = S ? Math.max(S.left, K.left) : K.left, Le = S ? Math.max(S.top, K.top) : K.top;
    let He = Math.max(Le + Ze, H.current.top), Ne = Math.max(Ce + ye, H.current.left);
    Ne + de > J && (Ne = Math.max(Ce + ye, J - de - ye)), He + me > I && (He = Math.max(Le + Ze, I - me - Ze)), ie({ left: Ne, top: He });
  }, [e, _, t, n, o, x, T]), he(() => {
    !T || e || Z((le) => le === null ? le : null);
  }, [T, e]), Oe(() => {
    if (!T || !e || !_ || !b.current) return;
    const le = b.current, De = (x == null ? void 0 : x.document) ?? le.ownerDocument, Y = De.defaultView, xe = Xt(De);
    if (!Y || !xe || !xe.isConnected) return;
    let ke = !1, _e = 0;
    const Te = (me) => typeof Y.requestAnimationFrame == "function" ? Y.requestAnimationFrame(me) : Y.setTimeout(() => me(Date.now()), 16), Ie = (me) => {
      typeof Y.cancelAnimationFrame == "function" ? Y.cancelAnimationFrame(me) : Y.clearTimeout(me);
    }, Ke = () => {
      var pe;
      if (ke || !le.isConnected) return;
      const me = Wr(xe), ye = me.viewport, Ze = Pr(
        { left: H.current.left, top: H.current.top, width: 0, height: 0 },
        me.origin,
        me.scale
      );
      if (![Ze.x, Ze.y, ye.x, ye.y, ye.width, ye.height].every(Number.isFinite)) return;
      const S = (pe = o == null ? void 0 : o.current) == null ? void 0 : pe.getBoundingClientRect(), J = S ? Pr(
        { left: S.left, top: S.top, width: S.width, height: S.height },
        me.origin,
        me.scale
      ) : null, I = J ? Math.max(J.x, ye.x) : ye.x, Ce = J ? Math.max(J.y, ye.y) : ye.y, Le = J ? Math.min(J.x + J.width, ye.x + ye.width) : ye.x + ye.width, He = J ? Math.min(J.y + J.height, ye.y + ye.height) : ye.y + ye.height, Ne = le.offsetWidth, B = le.offsetHeight;
      let q = Math.max(Ce + yn, Ze.y), ge = Math.max(I + yn, Ze.x);
      ge + Ne > Le && (ge = Math.max(I + yn, Le - Ne - yn)), q + B > He && (q = Math.max(Ce + yn, He - B - yn)), Z(($e) => $e && $e.left === ge && $e.top === q ? $e : { left: ge, top: q });
    }, K = () => {
      ke || _e || (_e = Te(() => {
        _e = 0, ke || Ke();
      }));
    };
    Ke();
    const de = Gn(Y, De, {
      onChange: K,
      ignoreScrollTarget: () => !0
    });
    return () => {
      ke = !0, _e && Ie(_e), de();
    };
  }, [e, _, t, n, o, x, T]), !e) return null;
  const Me = ae ?? H.current, Se = T ? { x: (se == null ? void 0 : se.left) ?? 0, y: (se == null ? void 0 : se.top) ?? 0 } : Ni(
    { x: Me.left, y: Me.top },
    p.origin,
    p.scale
  ), Pe = T ? {
    fontSize: m,
    left: Se.x,
    top: Se.y,
    touchAction: "manipulation",
    visibility: se ? "visible" : "hidden"
  } : {
    fontSize: m,
    left: Se.x,
    top: Se.y,
    touchAction: "manipulation"
  };
  return /* @__PURE__ */ U(gt.Root, { open: e, onOpenChange: (le) => {
    le || r();
  }, modal: !1, children: [
    /* @__PURE__ */ h(gt.Trigger, { asChild: !0, children: /* @__PURE__ */ h("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ h(gt.Portal, { container: T ? A ?? void 0 : y ?? void 0, children: /* @__PURE__ */ h(Fi.Provider, { value: f, children: /* @__PURE__ */ h(Hi.Provider, { value: g.attrs, children: /* @__PURE__ */ h(Ki.Provider, { value: { chain: D, setChain: C, morph: a, keyboardOpened: M, setKeyboardOpened: R }, children: /* @__PURE__ */ h(Jr.Provider, { value: Q, children: /* @__PURE__ */ h(
      gt.Content,
      {
        ref: E,
        onPointerMoveCapture: Ii,
        ...g.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: `${T ? "absolute" : "fixed"} ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom`,
        style: Pe,
        onPointerLeave: Q.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] });
}, Ku = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = pr(), { menu: a } = ut(), d = Bi(), g = $(d);
  g.current = d;
  const f = $(null), u = Mn(() => {
    r || e();
  }, r);
  he(() => {
    var y;
    const x = { label: $s(s), activate: () => {
      r || e();
    } };
    return f.current = x, (y = g.current) == null ? void 0 : y.register(x);
  }, []);
  const m = d && f.current ? d.items.indexOf(f.current) : -1, b = !r && m >= 0 && m === d.highlightedIndex;
  return /* @__PURE__ */ U(
    gt.Item,
    {
      "data-ei": m >= 0 ? m : void 0,
      onClick: (x) => {
        if (u.onClick(x), !r) {
          if (u.takeGhost()) {
            x.preventDefault();
            return;
          }
          u.suppressSelect() || e();
        }
      },
      onPointerDown: u.onPointerDown,
      onPointerUp: u.onPointerUp,
      onPointerCancel: u.onPointerCancel,
      onPointerMove: (x) => {
        !r && d && m >= 0 && Zr(x.nativeEvent) && d.setHighlighted(m, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: l,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${b ? "ui-item-highlighted" : ""}`,
      children: [
        n && /* @__PURE__ */ h(
          "span",
          {
            className: "ui-icon shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full",
            style: { width: a.icon.glyph, height: a.icon.glyph },
            children: n
          }
        ),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ h("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, Bu = () => /* @__PURE__ */ h(gt.Separator, { className: "ui-sep my-1" }), Ou = (e) => /* @__PURE__ */ h(ml, { ...e, width: e.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), yl = ["validation", "override", "link", "note"], vl = ["error", "warning", "info"], Ms = 26, bl = 8, wl = {
  validation: "error",
  override: "warning",
  link: "info",
  note: "info"
}, Eo = { error: 3, warning: 2, info: 1 }, Co = { validation: 4, override: 3, link: 2, note: 1 };
function kl(e) {
  return e.severity && vl.includes(e.severity) ? e.severity : wl[e.kind] ?? "info";
}
function Ls(e) {
  if (e == null || !Number.isFinite(e)) return 1;
  const t = Math.floor(e);
  return t <= 0 ? 0 : t;
}
function xl(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  for (const m of e ?? []) {
    if (!m) continue;
    const b = String(m.label ?? "").trim(), x = Ls(m.count);
    if (!b || x <= 0) continue;
    const y = yl.includes(m.kind) ? m.kind : "note", k = kl({ kind: y, severity: m.severity }), v = m.detail == null ? void 0 : String(m.detail).trim() || void 0, T = `${y}\0${k}\0${b}\0${v ?? ""}`, A = n.get(T);
    if (A !== void 0) {
      t[A] = { ...t[A], count: t[A].count + x };
      continue;
    }
    n.set(T, t.length), t.push({ kind: y, severity: k, label: b, count: x, ...v ? { detail: v } : {} });
  }
  t.sort((m, b) => Eo[b.severity] - Eo[m.severity] || Co[b.kind] - Co[m.kind] || m.label.localeCompare(b.label));
  let r = 0, i = 0, o = 0, s = 0;
  for (const m of t)
    s += m.count, m.severity === "error" ? r += m.count : m.severity === "warning" ? i += m.count : o += m.count;
  const l = t[0] ?? null, a = [];
  r > 0 && a.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && a.push(`${i} ${i === 1 ? "warning" : "warnings"}`), o > 0 && a.push(`${o} ${o === 1 ? "note" : "notes"}`);
  const d = t.map((m) => {
    const b = m.count > 1 ? ` (×${m.count})` : "", x = m.detail ? ` — ${m.detail}` : "";
    return `${m.label}${b}${x}`;
  }).join("; "), g = a.length > 0 ? `${a.join(", ")}${d ? ` · ${d}` : ""}` : "", f = l ? `${l.label}${l.count > 1 ? ` ×${l.count}` : ""}` : "", u = t.length > 1 ? ` +${t.length - 1} more` : "";
  return {
    items: t,
    primary: l,
    errorCount: r,
    warningCount: i,
    infoCount: o,
    totalCount: s,
    hasErrors: r > 0,
    text: g,
    shortText: `${f}${u}`.trim()
  };
}
function Sl(e) {
  const t = Ls(e);
  return t > 9 ? "9+" : String(t);
}
function El(e, t = "light") {
  return e === "error" ? t === "dark" ? "#fca5a5" : "#b91c1c" : e === "warning" ? t === "dark" ? "#fbbf24" : "#b45309" : t === "dark" ? "#93c5fd" : "#1d4ed8";
}
function Cl(e, t = Ms) {
  const n = Math.max(0, e.width), r = Math.max(0, e.height), i = Math.min(n, Math.max(0, t)), o = Math.min(bl, Math.max(0, r * 0.35)), s = Math.max(0, r - o), l = Math.max(8, Math.min(14, s - 8)), d = i >= l + 11 ? n - i + 2 : n - i + Math.max(0, (i - l) / 2), g = Math.max(0, (s - l) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: d,
    markerY: g,
    markerSize: l,
    bottomGuard: o
  };
}
function To(e, t, n, r, i, o) {
  const s = Math.min(o, r / 2, i / 2);
  e.beginPath(), e.moveTo(t + s, n), e.lineTo(t + r - s, n), e.quadraticCurveTo(t + r, n, t + r, n + s), e.lineTo(t + r, n + i - s), e.quadraticCurveTo(t + r, n + i, t + r - s, n + i), e.lineTo(t + s, n + i), e.quadraticCurveTo(t, n + i, t, n + i - s), e.lineTo(t, n + s), e.quadraticCurveTo(t, n, t + s, n), e.closePath();
}
function Vu(e, t, n, r = "light", i = Ms) {
  const o = n.primary;
  if (!o) return;
  const { rect: s, theme: l } = t, a = Cl(s, i);
  if (a.laneWidth < 12) return;
  const d = El(o.severity, r), g = s.x + a.laneX, f = s.x + a.markerX, u = s.y + a.markerY, m = a.markerSize, b = !!t.highlighted || (t.hoverAmount ?? 0) > 0.05;
  e.save(), e.globalAlpha = 1, b && (e.fillStyle = d, e.globalAlpha = 0.13, To(e, g + 1, s.y + 2, a.laneWidth - 2, s.height - a.bottomGuard - 4, 4), e.fill(), e.globalAlpha = 1), e.strokeStyle = d, e.fillStyle = d, e.lineWidth = 1.25, e.lineCap = "round", e.lineJoin = "round";
  const x = f + m / 2, y = u + m / 2, k = m * 0.42;
  if (o.kind === "validation" ? (o.severity === "error" ? (e.beginPath(), e.arc(x, y, k, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), e.moveTo(x, y - k), e.lineTo(x + k, y + k * 0.86), e.lineTo(x - k, y + k * 0.86), e.closePath(), e.stroke()), e.beginPath(), e.moveTo(x, y - k * 0.46), e.lineTo(x, y + k * 0.12), e.stroke(), e.beginPath(), e.arc(x, y + k * 0.52, 0.75, 0, Math.PI * 2), e.fill()) : o.kind === "override" ? (e.beginPath(), e.moveTo(x, y - k), e.lineTo(x + k, y), e.lineTo(x, y + k), e.lineTo(x - k, y), e.closePath(), e.stroke(), e.beginPath(), e.arc(x, y, 1.25, 0, Math.PI * 2), e.fill()) : o.kind === "link" ? (e.beginPath(), e.arc(x - k * 0.38, y, k * 0.56, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(x + k * 0.38, y, k * 0.56, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), To(e, x - k, y - k * 0.86, k * 2, k * 1.72, 2), e.stroke(), e.beginPath(), e.moveTo(x - k * 0.48, y - k * 0.34), e.lineTo(x + k * 0.48, y - k * 0.34), e.moveTo(x - k * 0.48, y + k * 0.16), e.lineTo(x + k * 0.22, y + k * 0.16), e.stroke()), o.count > 1) {
    const v = Sl(o.count), T = Math.max(9, Math.min(12, Math.round((s.height - a.bottomGuard) * 0.4)));
    e.font = `600 ${T}px ${l.fontFamily}`, e.textAlign = "left", e.textBaseline = "middle", e.fillText(v, f + a.markerSize + 1, y + 0.5);
  }
  e.restore();
}
const Tl = {
  light: "rgba(24, 24, 27, 0.03)",
  dark: "rgba(0, 0, 0, 0.22)"
};
function _u(e, t) {
  return e !== void 0 ? e ?? null : t ?? null;
}
function qu(e) {
  return !(!e.focusMode || e.focusRow == null || e.row === e.focusRow || e.highlighted || e.priority);
}
function Wu(e = "light") {
  return Tl[e];
}
const Dl = {
  validation: "Validation",
  override: "Override",
  link: "Link",
  note: "Note"
};
function $l(e) {
  return e === "error" ? "text-[color:var(--ui-danger-text)]" : e === "warning" ? "text-[color:var(--ui-warning-text,var(--ui-text-strong))]" : "text-[color:var(--ui-text-muted)]";
}
function Nl({
  kind: e,
  severity: t,
  size: n = 14
}) {
  const r = {
    width: n,
    height: n,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": !0,
    focusable: !1
  };
  return e === "validation" ? /* @__PURE__ */ U("svg", { ...r, children: [
    t === "error" ? /* @__PURE__ */ h("circle", { cx: "12", cy: "12", r: "8.5" }) : /* @__PURE__ */ h("path", { d: "M12 4 20.5 19H3.5Z" }),
    /* @__PURE__ */ h("path", { d: "M12 8.2v4.4" }),
    /* @__PURE__ */ h("path", { d: "M12 15.7h.01" })
  ] }) : e === "override" ? /* @__PURE__ */ U("svg", { ...r, children: [
    /* @__PURE__ */ h("path", { d: "M12 3.5 20.5 12 12 20.5 3.5 12Z" }),
    /* @__PURE__ */ h("path", { d: "M12 12h.01" })
  ] }) : e === "link" ? /* @__PURE__ */ U("svg", { ...r, children: [
    /* @__PURE__ */ h("circle", { cx: "9", cy: "12", r: "4.2" }),
    /* @__PURE__ */ h("circle", { cx: "15", cy: "12", r: "4.2" })
  ] }) : /* @__PURE__ */ U("svg", { ...r, children: [
    /* @__PURE__ */ h("rect", { x: "4", y: "5", width: "16", height: "12", rx: "2" }),
    /* @__PURE__ */ h("path", { d: "M7.5 9h9M7.5 12.5h6" })
  ] });
}
function ju({
  annotations: e,
  summary: t,
  compact: n = !1,
  className: r = "",
  testId: i
}) {
  const o = Ge(() => t ?? xl(e), [t, e]), { meta: s, menu: l, glide: a } = ut();
  return o.items.length === 0 ? null : /* @__PURE__ */ h(
    "ul",
    {
      "data-glide-annotation-summary": "",
      "data-testid": i,
      "aria-label": o.text,
      className: `flex min-w-0 flex-col ${n ? "gap-1" : "gap-1.5"} ${r}`,
      children: o.items.map((d, g) => /* @__PURE__ */ U(
        "li",
        {
          "data-annotation-kind": d.kind,
          "data-annotation-severity": d.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ h("span", { className: `mt-[1px] shrink-0 ${$l(d.severity)}`, children: /* @__PURE__ */ h(Nl, { kind: d.kind, severity: d.severity, size: n ? Math.max(12, a.annotationIcon - 2) : a.annotationIcon }) }),
            /* @__PURE__ */ U("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ U("span", { style: { fontSize: n ? s.mdFs : l.row.fs }, className: "flex flex-wrap items-baseline gap-x-1.5 gap-y-0", children: [
                /* @__PURE__ */ h("span", { style: { fontSize: s.fs }, className: "shrink-0 font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: Dl[d.kind] ?? d.kind }),
                /* @__PURE__ */ h("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: d.label }),
                d.count > 1 && /* @__PURE__ */ U(
                  "span",
                  {
                    "data-annotation-count": d.count,
                    style: { fontSize: s.fs },
                    className: "shrink-0 rounded bg-[var(--ui-card-bg)] px-1 font-semibold tabular-nums text-[color:var(--ui-text-muted)]",
                    children: [
                      "×",
                      d.count
                    ]
                  }
                )
              ] }),
              d.detail && /* @__PURE__ */ h("span", { style: { fontSize: s.mdFs }, className: "mt-0.5 block break-words leading-4 text-[color:var(--ui-text-muted)]", children: d.detail })
            ] })
          ]
        },
        `${d.kind}:${d.severity}:${d.label}:${g}`
      ))
    }
  );
}
function Gu({
  open: e,
  anchorRect: t,
  anchorRef: n,
  label: r,
  interactive: i = !1,
  onClose: o,
  children: s,
  dataAttr: l = "data-glide-peek",
  panelRef: a,
  role: d,
  testId: g,
  mode: f
}) {
  const [u, m] = fe(null), b = $(null), x = a ?? b, y = $(null), k = wn(), v = Yn(), T = Xn(), A = e && T === "next" && k ? Xt(k) : null, _ = T === "next" ? A : v ?? (k == null ? void 0 : k.body) ?? null, V = un(), oe = ut(), te = oe.menu.actionButton.box, p = oe.menu.actionButton.glyph, D = t ? `${t.left},${t.top},${t.width},${t.height}` : "", C = Ge(
    () => ({ current: t }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [D]
  );
  C.current = t, he(() => {
    e || m(null);
  }, [e]);
  const M = $(e);
  Oe(() => {
    e && !M.current && m((L) => L && null), M.current = e;
  }, [e]);
  const R = ce(() => {
    const L = C.current;
    return L ? { x: L.left, y: L.top, width: L.width, height: L.height } : null;
  }, [C]);
  Li({
    anchorRef: n,
    panelRef: x,
    open: e && T === "legacy",
    anchorRectRef: C,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: m
  }), Ur({
    anchor: R,
    panelRef: x,
    layer: A,
    open: e && t !== null && T === "next",
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    refreshKey: D,
    onPosition: (L) => m({
      top: L.top,
      left: L.left,
      maxH: L.maxH,
      side: L.side === "top" ? "top" : "bottom",
      ready: L.ready
    })
  });
  const Q = hr({
    visible: e,
    anchor: () => t,
    ref: x,
    cloneOnUnmount: !1
  });
  if (he(() => {
    if (!e || !i) return;
    const L = requestAnimationFrame(() => {
      var re;
      return (re = y.current) == null ? void 0 : re.focus();
    });
    return () => cancelAnimationFrame(L);
  }, [e, i]), !e || !t || !_) return null;
  const H = d ?? (i ? "region" : "tooltip"), G = Math.min(360, Math.max(180, t.width));
  return xi(
    /* @__PURE__ */ U(
      "div",
      {
        ref: Q,
        "data-mode": f ?? (V == null ? void 0 : V.mode),
        "data-accent": V == null ? void 0 : V.accent,
        "data-surface": V == null ? void 0 : V.surface,
        "data-context": V == null ? void 0 : V.context,
        "data-testid": g,
        [l]: "",
        role: H,
        "aria-label": r,
        style: {
          position: T === "next" ? "absolute" : "fixed",
          top: (u == null ? void 0 : u.top) ?? 0,
          left: (u == null ? void 0 : u.left) ?? 8,
          width: "max-content",
          minWidth: Math.min(G, 320),
          maxWidth: "min(360px, calc(100vw - 16px))",
          maxHeight: (u == null ? void 0 : u.maxH) ?? 320,
          zIndex: 10001,
          pointerEvents: i ? "auto" : "none",
          visibility: u != null && u.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore flex flex-col overflow-hidden rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] text-[color:var(--ui-text)] shadow-2xl",
        onPointerDown: (L) => L.stopPropagation(),
        onMouseDown: (L) => {
          i && L.preventDefault(), L.stopPropagation();
        },
        onClick: (L) => L.stopPropagation(),
        children: [
          i && /* @__PURE__ */ U("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
            /* @__PURE__ */ h("span", { style: { fontSize: oe.meta.mdFs }, className: "min-w-0 truncate font-semibold text-[color:var(--ui-text-strong)]", children: r }),
            /* @__PURE__ */ h(
              _t,
              {
                ref: y,
                "aria-label": "Close preview",
                "data-glide-peek-close": "",
                onClick: () => o == null ? void 0 : o(),
                style: { width: te, height: te },
                className: "inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
                children: /* @__PURE__ */ h("svg", { width: p, height: p, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ h("path", { d: "M6 6l12 12M18 6 6 18" }) })
              }
            )
          ] }),
          /* @__PURE__ */ h("div", { className: "scrollbar-custom min-h-0 flex-1 overflow-y-auto px-2.5 py-2", children: s })
        ]
      }
    ),
    _
  );
}
const Al = "position:fixed;left:0;top:0;width:0;height:0;overflow:visible;", Ml = "position:fixed;left:0;top:0;width:0;height:0;overflow:visible;z-index:9999;";
function Do(e, t) {
  const n = e.createElement("div");
  return n.setAttribute("data-glide-overlay-layer", ""), n.style.cssText = t, n;
}
function Yu(e) {
  var s;
  const { host: t, doc: n } = e;
  if (!n) return null;
  const r = (s = t == null ? void 0 : t.closest) == null ? void 0 : s.call(t, '[role="dialog"]');
  if (r && r.isConnected) {
    const l = Do(n, Al);
    return r.appendChild(l), {
      layer: l,
      dispose: () => {
        l.parentNode && l.parentNode.removeChild(l);
      }
    };
  }
  if (e.resolvePortal) {
    const l = e.resolvePortal(n);
    return l ? { layer: l, dispose: () => {
    } } : null;
  }
  const i = n.body ?? n.documentElement;
  if (!i) return null;
  const o = Do(n, Ml);
  return i.appendChild(o), {
    layer: o,
    dispose: () => {
      o.parentNode && o.parentNode.removeChild(o);
    }
  };
}
function qr(e = "md") {
  return `${e === "sm" ? "px-2 py-1.5 text-xs leading-4" : "px-3 py-1.5 text-xs leading-4"} ui-input ui-touch-editable`;
}
function Wi(e = "md") {
  const t = ut(), n = t.input[e], r = t.coarse && t.scale > 0;
  return {
    padding: `${n.py}px ${n.px}px`,
    fontSize: r ? zo : `${n.fs}px`,
    lineHeight: `${r ? Math.max(20, n.lineHeight) : n.lineHeight}px`
  };
}
const Ll = "a[href], area[href], button, input, select, textarea, [tabindex]";
function $o(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function Ps(e) {
  if (!e) return !0;
  const t = e.ownerDocument, n = t.activeElement;
  return !n || n === t.body || n === t.documentElement ? !0 : e.contains(n);
}
function Rs(e, t) {
  if (t && $o(t)) {
    t.focus({ preventScroll: !0 });
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(Ll))
      if ($o(r)) {
        r.focus({ preventScroll: !0 });
        return;
      }
  }
}
function vi(e) {
  const { button: t, coarse: n } = ur();
  return n ? Math.max(e, Math.round(e * (t.minimal.fs / 12))) : e;
}
function ji({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: s = !1,
  stretch: l = !1,
  className: a = "",
  style: d,
  ...g
}) {
  const f = $(null), u = vi(n), m = vi(t === "auto" ? 0 : t), b = t === "auto" ? "auto" : m, x = $(null), [y, k] = fe(null), v = (p) => {
    f.current = p, typeof o == "function" ? o(p) : o && (o.current = p);
  };
  Oe(() => {
    if (e) return;
    const p = f.current;
    if (!p || (x.current = p.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const D = new ResizeObserver(() => {
      x.current = p.getBoundingClientRect().width;
    });
    return D.observe(p), () => D.disconnect();
  }, [e]), Oe(() => {
    if (!e || b !== "auto") {
      k(null);
      return;
    }
    k(x.current);
    const p = requestAnimationFrame(() => k(null));
    return () => cancelAnimationFrame(p);
  }, [e, b]);
  const [T, A] = fe(!1), [_, V] = fe(null), oe = $(!1);
  Oe(() => {
    if (e) {
      oe.current = !0, A(!1), V(null);
      return;
    }
    if (!oe.current || b !== "auto") return;
    oe.current = !1, A(!0);
    let p = 0, D = 0;
    return (() => {
      var Q;
      const M = (Q = f.current) == null ? void 0 : Q.firstElementChild, R = (M == null ? void 0 : M.getBoundingClientRect().width) ?? 0;
      R > 0 ? (p = requestAnimationFrame(() => V(R)), D = window.setTimeout(() => {
        A(!1), V(null);
      }, nn + 30)) : A(!1);
    })(), () => {
      cancelAnimationFrame(p), window.clearTimeout(D);
    };
  }, [e, b]);
  const te = e ? y ?? u : T ? _ ?? u : b === "auto" ? "auto" : b;
  return /* @__PURE__ */ U(
    "div",
    {
      ...g,
      ref: v,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${a}`,
      style: {
        ...d,
        width: l ? "100%" : te,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ h(
          "div",
          {
            className: `${l ? "w-full" : b === "auto" ? "w-auto" : "w-full"} origin-left ${e ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
            style: {
              transform: e ? "scaleX(0.98)" : "scaleX(1)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": e,
            inert: e,
            children: r
          }
        ),
        /* @__PURE__ */ h(
          "div",
          {
            className: `absolute inset-0 origin-left ${e ? "opacity-100" : "opacity-0 pointer-events-none"} motion-reduce:transition-none`,
            style: {
              transform: e ? "scaleX(1)" : "scaleX(0.96)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": !e,
            inert: !e,
            children: i
          }
        )
      ]
    }
  );
}
function Pl(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function Rl(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function Il(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function Fl(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function Hl(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), i = (e.detail || "").toLowerCase(), o = ((t == null ? void 0 : t.label) || "").toLowerCase(), s = e.fields || [], l = [
    r,
    i,
    o,
    e.keywords || "",
    ...s.map((a) => a.value.toLowerCase())
  ].join(`
`);
  if (!n.every((a) => l.includes(a))) return { matched: !1 };
  if (n.every((a) => r.includes(a) || o.includes(a))) return { matched: !0 };
  for (const a of n) {
    const d = s.find((g) => g.value.toLowerCase().includes(a));
    if (d) {
      const g = d.value.trim();
      return { matched: !0, detail: `${d.label}: ${g.length > 48 ? `${g.slice(0, 47)}…` : g}` };
    }
    if (i.includes(a)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function Is(e, t, n) {
  const r = Fl(n), i = r.length > 0, o = new Map(t.map((d) => [d.key, d])), s = [];
  for (const d of e) {
    const { matched: g, detail: f } = Hl(d, d.group ? o.get(d.group) : void 0, r);
    g && s.push({ item: d, detail: f });
  }
  const l = new Set(s.map((d) => d.item.group).filter(Boolean)), a = i ? t.filter((d) => l.has(d.key) || d.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function zl(e) {
  var g;
  const { hits: t, visibleGroups: n, hasQuery: r } = Is(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const o = e.items.filter((f) => f.pinned), s = e.items.filter((f) => !f.pinned), l = t.filter((f) => f.item.pinned), a = t.filter((f) => !f.item.pinned);
  if (!r) {
    for (const f of o) i.push({ kind: "item", hit: { item: f } });
    if (e.browseAll) {
      for (const f of s) i.push({ kind: "item", hit: { item: f } });
      return i;
    }
    if (e.browseGroups !== !1)
      for (const f of n) {
        i.push({ kind: "group", group: f });
        const u = ((g = e.expandedGroups) == null ? void 0 : g.has(f.key)) ?? !1;
        if (e.includeGroupItems)
          for (const m of s)
            m.group === f.key && i.push({ kind: "item", hit: { item: m }, hidden: !u });
        else if (u)
          for (const m of s)
            m.group === f.key && i.push({ kind: "item", hit: { item: m } });
      }
    return i;
  }
  for (const f of l) i.push({ kind: "item", hit: f });
  const d = /* @__PURE__ */ new Set();
  for (const f of n) {
    i.push({ kind: "group", group: f }), d.add(f.key);
    for (const u of a)
      u.item.group === f.key && i.push({ kind: "item", hit: u });
  }
  for (const f of a)
    (!f.item.group || !d.has(f.item.group)) && i.push({ kind: "item", hit: f });
  return i.length === 0 && (i.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((f, u) => {
    i.push({ kind: "action", label: f, actionIndex: u });
  })), i;
}
const Kl = qt.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: l, onActivate: a, onEscape: d, onTab: g }, f) {
  const u = Mn(() => {
  }, !1), m = ce((b) => {
    l == null || l(b), typeof f == "function" ? f(b) : f && (f.current = b);
  }, [l, f]);
  return /* @__PURE__ */ h(
    "button",
    {
      ref: m,
      type: "button",
      tabIndex: o,
      "data-search-edit": t,
      "aria-label": n,
      title: n,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Alt+Enter",
      className: "ui-press pointer-events-auto flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
      style: { width: r, height: r, ...s },
      onMouseDown: (b) => {
        b.preventDefault(), b.stopPropagation();
      },
      onPointerDown: (b) => {
        b.stopPropagation(), u.onPointerDown(b);
      },
      onPointerUp: (b) => {
        b.stopPropagation(), u.onPointerUp(b);
      },
      onPointerCancel: (b) => {
        b.stopPropagation(), u.onPointerCancel();
      },
      onClick: (b) => {
        b.preventDefault(), b.stopPropagation(), u.onClick(b), !u.takeGhost() && a();
      },
      onKeyDown: (b) => {
        b.key === "Escape" ? (b.preventDefault(), b.stopPropagation(), d()) : b.key === "Tab" && (b.preventDefault(), b.stopPropagation(), g(b.shiftKey));
      },
      children: /* @__PURE__ */ h(sc, { size: i, "aria-hidden": "true" })
    }
  );
});
function Bl({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: o,
  triggerVariant: s = "primary",
  triggerClassName: l,
  placeholder: a = "Search…",
  query: d,
  onQueryChange: g,
  onSelect: f,
  onSelectGroup: u,
  onClose: m,
  closeOnSelect: b = !0,
  openOnFocus: x = !0,
  expandableGroups: y = !1,
  browseExpanded: k = !1,
  groupExpandMode: v = "multiple",
  browseAll: T = !1,
  selectedId: A,
  autoFocus: _ = !0,
  collapsedWidth: V = 128,
  expandedWidth: oe = 288,
  panelWidth: te,
  panelMinWidth: p,
  keepAllRows: D = !1,
  maxMenuHeight: C = 420,
  theme: M = "light",
  morph: R = !0,
  emptyTitle: Q,
  emptyHint: H,
  renderEmpty: G,
  emptyActions: L,
  leadingActions: re,
  hideLeadingOnEmpty: ee = !1,
  footerActions: ne,
  fieldActions: W,
  multiple: E,
  open: ae,
  onOpenChange: ie,
  hideTrigger: se = !1,
  anchorRef: Z,
  portalTarget: Me,
  renderTrigger: Se,
  renderItem: Pe,
  editRecord: le,
  onEditPendingChange: De,
  onEditExitTab: Y,
  highlightOnOpen: xe = !0,
  ref: ke
}) {
  const _e = d !== void 0, Te = ki(), [Ie, Ke] = fe(""), K = _e ? d : Ie, de = ce((c) => {
    _e || Ke(c), g == null || g(c);
  }, [_e, g]), me = ae !== void 0, [ye, Ze] = fe(!1), S = me ? ae : ye, J = ce((c) => {
    me || Ze(c), ie == null || ie(c);
  }, [me, ie]), [I, Ce] = fe(n === "inline"), Le = Ge(() => t.map((c) => c.key).join("\0"), [t]), He = Ge(() => new Set(Le ? Le.split("\0") : []), [Le]), [Ne, B] = fe(() => k ? He : /* @__PURE__ */ new Set()), [q, ge] = fe(!1), [pe, $e] = fe(0), ze = $(0), tt = $(!1), mt = $(null), nt = $(null), Ae = ce((c, w = "keyboard") => {
    const F = w === "pointer";
    ze.current === c && tt.current === F || (ze.current = c, tt.current = F, $e(c));
  }, []), It = ce((c, w) => {
    Zr(w.nativeEvent) && Ae(c, "pointer");
  }, [Ae]), Ye = $(null), Ct = $(null), dn = $(null), dt = $(null), zt = $(null), pt = $(0), yt = wn();
  Qr(yt);
  const vt = gr({ enabled: S }), bt = $(vt.viewport);
  bt.current = vt.viewport;
  const Mt = Yn(), wt = Xn(), [Kt, rn] = fe(!1), fn = (S || Kt) && wt === "next" && yt ? Xt(yt) : null, P = $(wt);
  P.current = wt;
  const j = $(S), ve = $(S);
  j.current = S;
  const Ee = zi(), we = ut(), qe = pr(), Je = sl(), rt = Ds(), Zt = Wi("sm"), on = vi(oe), xt = we.iconButton, yr = Math.min(we.check.selectionCheck, we.menu.group.lineHeight), kn = Math.max(we.meta.mdFs, we.menu.group.lineHeight), $t = we.menu.editLane.box, Ln = we.menu.editLane.glyph, hn = 8 + (((W == null ? void 0 : W.length) || 0) + (K ? 1 : 0)) * (xt.box + 2), [Bt, Wt] = fe({ top: 0, left: 0, maxH: 288, ready: !1 }), [Lt, ei] = fe(0), ti = se && te == null, Ot = S && (!ti || Lt > 0), vr = ce(() => {
    var be;
    const c = zt.current;
    if (c) return c;
    const w = (Z == null ? void 0 : Z.current) ?? Ye.current;
    if (!w || !w.isConnected) return null;
    const F = (be = w.closest) == null ? void 0 : be.call(w, "[data-glide-overlay]"), X = (F && F.isConnected ? F : w).getBoundingClientRect();
    return { left: X.left, top: X.top, width: X.width, height: X.height };
  }, [Z]), xn = ce(() => {
    const c = vr();
    return c ? { x: c.left, y: c.top, width: c.width, height: c.height } : null;
  }, [vr]), Pn = Ge(() => ({
    get current() {
      var X;
      const c = zt.current;
      if (c) return c;
      const w = (Z == null ? void 0 : Z.current) ?? Ye.current;
      if (!w || !w.isConnected) return null;
      const F = (X = w.closest) == null ? void 0 : X.call(w, "[data-glide-overlay]");
      if (!F || !F.isConnected) return null;
      const z = F.getBoundingClientRect();
      return { left: z.left, top: z.top, width: z.width, height: z.height };
    }
  }), [Z]), [br, Jt] = fe(0);
  Li({
    anchorRef: Z ?? Ye,
    panelRef: dt,
    open: Ot && wt === "legacy",
    maxHeight: C,
    anchorRectRef: Pn,
    onPosition: (c) => Wt({ top: c.top, left: c.left, maxH: c.maxH, ready: c.ready })
  }), Ur({
    anchor: xn,
    anchorElement: Z ?? Ye,
    panelRef: dt,
    layer: fn,
    open: Ot && wt === "next",
    maxHeight: C,
    refreshKey: br,
    onPosition: (c) => Wt({ top: c.top, left: c.left, maxH: c.maxH, ready: c.ready })
  }), Oe(() => {
    S && !ve.current && Wt((c) => c.ready ? { ...c, ready: !1 } : c), ve.current = S;
  }, [S]), Oe(() => {
    const c = (Z == null ? void 0 : Z.current) ?? Ye.current;
    !S || !c || ei(c.getBoundingClientRect().width);
  }, [S, I, Z]), he(() => {
    S && rn(!0);
  }, [S]);
  const wr = hr({
    visible: S,
    morph: R,
    anchor: () => {
      const c = (Z == null ? void 0 : Z.current) ?? Ye.current;
      if (!c || !c.isConnected) return null;
      const w = c.getBoundingClientRect();
      return { left: w.left, top: w.top, width: w.width, height: w.height };
    },
    ref: dt,
    cloneOnUnmount: !0,
    onClosed: () => {
      rn(!1), Wt((c) => c.ready ? { ...c, ready: !1 } : c);
    }
  });
  he(() => {
    var w;
    if (!Kt) return;
    const c = (w = dt.current) == null ? void 0 : w.querySelector("[data-search-scroller]");
    if (c)
      return Pi(c);
  }, [Kt]);
  const kr = (L || []).map(
    (c) => typeof c.label == "function" ? c.label(K) : c.label
  ), We = Ge(
    () => zl({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: D ? "" : K,
      browseGroups: x || k || y,
      browseAll: T,
      expandedGroups: Ne,
      emptyActionLabels: kr
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, K, D, x, k, y, T, Ne, kr.join("\0")]
  ), Sn = Ge(
    () => (re || []).map((c, w) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(K) : c.label,
      actionIndex: w,
      source: "leading"
    })),
    [re, K]
  ), Pt = Ge(
    () => (ne || []).map((c, w) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(K) : c.label,
      actionIndex: w,
      source: "footer"
    })),
    [ne, K]
  ), ni = We.some((c) => c.kind === "empty"), gn = Sn.length > 0 && !(ee && ni), ct = gn ? Sn.length : 0, Nt = Ge(
    () => [...gn ? Sn : [], ...We, ...Pt],
    [gn, Sn, We, Pt]
  ), mn = !!u || y && !K.trim(), Vt = Ge(
    () => Nt.map((c, w) => ({ row: c, index: w })).filter((c) => !(c.row.kind === "empty" || c.row.kind === "item" && c.row.hidden || c.row.kind === "group" && !mn)),
    [Nt, mn]
  ), xr = (y || k) && !K.trim(), Sr = S && pe >= 0 && Vt.some((c) => c.index === pe) ? `${Te}-opt-${pe}` : void 0, ft = !!E, En = Ge(
    () => e.filter((c) => c.checkable !== !1).map((c) => c.id),
    [e]
  ), Tt = Ge(() => K.trim() ? Is(e, t, K).hits.filter((c) => c.item.checkable !== !1).map((c) => c.item.id) : En, [e, t, K, En]), pn = Ge(() => new Set(Tt), [Tt]), Qn = Ge(() => {
    const c = new Set((E == null ? void 0 : E.disabledIds) ?? []);
    for (const w of e) w.disabled && c.add(w.id);
    return Array.from(c);
  }, [e, E == null ? void 0 : E.disabledIds]), Xe = bs({
    mode: (E == null ? void 0 : E.mode) ?? "draft",
    selectedIds: (E == null ? void 0 : E.selectedIds) ?? ks,
    itemIds: En,
    visibleIds: Tt,
    max: E == null ? void 0 : E.max,
    disabledIds: Qn,
    indicator: E == null ? void 0 : E.indicator,
    onCommit: E == null ? void 0 : E.onCommit,
    onDraftChange: E == null ? void 0 : E.onDraftChange,
    onToggle: E == null ? void 0 : E.onToggle
  }), Cn = $(Xe.reset);
  Cn.current = Xe.reset;
  const Rn = typeof (E == null ? void 0 : E.commitLabel) == "function" ? E.commitLabel(Xe.count) : (E == null ? void 0 : E.commitLabel) ?? `Select ${Xe.count}`, [St, Zn] = fe(null), Dt = $(null), In = $(!0), Rt = $(De);
  Rt.current = De, he(() => (In.current = !0, () => {
    var c;
    In.current = !1, Dt.current && (Dt.current = null, (c = Rt.current) == null || c.call(Rt, !1));
  }), []);
  const N = $(/* @__PURE__ */ new Map()), O = $(null), [ue, Fe] = fe({}), [Re, je] = fe(null), ot = Ge(
    () => new Set((E == null ? void 0 : E.disabledIds) ?? []),
    [E == null ? void 0 : E.disabledIds]
  ), Ue = ce((c) => !!c.disabled || ft && ot.has(c.id), [ft, ot]), at = ce((c) => {
    if (!c || c.kind !== "item" || c.hidden) return null;
    const w = c.hit.item;
    if (!Pl(w) || Ue(w)) return null;
    const F = Rl(w, le);
    return F ? { item: w, action: F } : null;
  }, [le, Ue]), Et = Ge(() => {
    if (!le || St) return [];
    const c = [];
    return We.forEach((w, F) => {
      const z = at(w);
      z && c.push({ item: z.item, rowIndex: ct + F, action: z.action });
    }), c;
  }, [le, St, We, ct, at]), Ft = Ge(
    () => kt ? Et : Et.filter((c) => c.rowIndex === pe),
    [Et, pe]
  ), sn = ce(() => {
    const c = dt.current;
    if (!c) return;
    const w = c.getBoundingClientRect(), F = c.querySelector("[data-search-scroller]"), z = (F == null ? void 0 : F.getBoundingClientRect()) ?? w;
    let X = z.top;
    for (const Qe of c.querySelectorAll("[data-sticky-header]"))
      for (const et of Array.from(Qe.children)) {
        const lt = et.getBoundingClientRect();
        lt.height > 0 && lt.top <= z.top + 1 && lt.bottom > X && lt.bottom < z.bottom && (X = Math.min(lt.bottom, z.bottom));
      }
    const be = {
      top: Math.round(Math.max(0, X - w.top)),
      right: Math.round(Math.max(0, w.right - z.right)),
      bottom: Math.round(Math.max(0, w.bottom - z.bottom)),
      left: Math.round(Math.max(0, z.left - w.left))
    };
    je((Qe) => JSON.stringify(Qe) === JSON.stringify(be) ? Qe : be);
    const Be = new Set(Ft.map((Qe) => Qe.item.id)), Ve = {};
    for (const Qe of Et) {
      if (!Be.has(Qe.item.id)) continue;
      const et = c.querySelector(`[data-search-row="${Qe.rowIndex}"]`);
      if (!et) continue;
      const lt = et.querySelector("[data-search-edit-slot]"), ht = et.getBoundingClientRect(), an = lt ? lt.getBoundingClientRect() : null, jt = an ?? {
        top: ht.top + (ht.height - $t) / 2,
        bottom: ht.top + (ht.height + $t) / 2,
        left: ht.right - $t - 4,
        width: $t,
        height: $t
      };
      jt.bottom <= X || jt.top >= z.bottom || (Ve[Qe.item.id] = {
        top: Math.round(jt.top - w.top),
        left: Math.round(jt.left - w.left),
        width: Math.round(an ? jt.width : $t),
        height: Math.round(an ? jt.height : $t)
      });
    }
    Fe((Qe) => JSON.stringify(Qe) === JSON.stringify(Ve) ? Qe : Ve);
  }, [Et, Ft, $t]);
  Oe(() => {
    !S || St || !le || sn();
  }, [S, St, le, sn, We, Ne, pe, K, Bt.ready, Bt.left, Bt.top, e, Xe.count]), he(() => {
    var X, be;
    if (!S || St || !le) return;
    const c = (X = dt.current) == null ? void 0 : X.querySelector("[data-search-scroller]");
    if (!c) return;
    let w = 0;
    const F = () => {
      w || (w = requestAnimationFrame(() => {
        w = 0, sn();
      }));
    };
    c.addEventListener("scroll", F, { passive: !0 }), window.addEventListener("resize", F);
    let z = null;
    if (typeof ResizeObserver < "u") {
      z = new ResizeObserver(F), z.observe(c);
      for (const Be of ((be = dt.current) == null ? void 0 : be.querySelectorAll("[data-search-group-items]")) ?? [])
        z.observe(Be);
    }
    return () => {
      c.removeEventListener("scroll", F), window.removeEventListener("resize", F), z == null || z.disconnect(), w && cancelAnimationFrame(w);
    };
  }, [S, St, le, sn, Ne]);
  const en = ce(() => {
    const c = (Z == null ? void 0 : Z.current) ?? Ye.current;
    if (!c) return null;
    const w = [];
    Ct.current && w.push(Ct.current), w.push(...Array.from(c.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const F of w) {
      if (!F.isConnected || F.getAttribute("tabindex") === "-1" || F.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const z = F.ownerDocument.defaultView;
      if (z) {
        const X = z.getComputedStyle(F);
        if (X.display === "none" || X.visibility === "hidden") continue;
      }
      return F;
    }
    return null;
  }, [Z]), Fn = ce(() => {
    var c;
    (c = en()) == null || c.focus({ preventScroll: !0 });
  }, [en]), Er = ce((c) => {
    var Be;
    if (Dt.current) return;
    const w = We.find((Ve) => Ve.kind === "item" && !Ve.hidden && Ve.hit.item.id === c), F = at(w);
    if (!F) return;
    const { item: z, action: X } = F;
    Dt.current = c, Zn(c), (Be = Rt.current) == null || Be.call(Rt, !0);
    let be;
    try {
      be = Promise.resolve(X.open());
    } catch {
      be = Promise.resolve("unavailable");
    }
    be.catch(() => "unavailable").then(() => {
      var ht, an, jt;
      if (!In.current) return;
      Dt.current = null, Zn(null), (ht = Rt.current) == null || ht.call(Rt, !1);
      const Ve = ((an = (Z == null ? void 0 : Z.current) ?? Ye.current) == null ? void 0 : an.ownerDocument) ?? document, Qe = Ve.activeElement, et = Qe instanceof Element ? Qe : null;
      (!et || et === Ve.body || et === Ve.documentElement || !!((jt = et.closest) != null && jt.call(et, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Fn();
    });
  }, [We, at, Fn, Z]), ri = ce((c) => {
    const w = N.current.get(c);
    return !w || !w.isConnected ? !1 : (w.focus({ preventScroll: !0 }), !0);
  }, []), Bs = ce(() => {
    Fn();
  }, [Fn]), Os = ce((c) => {
    if (Y) {
      Y(c);
      return;
    }
    const w = en();
    if (w) {
      const F = or(w), z = c ? F.prev[0] : F.next[0];
      z ? z.focus() : w.blur();
    }
  }, [Y, en]), At = ce((c = !0) => {
    var w;
    Dt.current || (J(!1), n === "expandable" && ((w = Ct.current) == null || w.blur(), Ce(!1), c && requestAnimationFrame(() => {
      Ps(Ye.current) && Rs(Ye.current, dn.current);
    })), me || de(""), Ae(0), B(k ? He : /* @__PURE__ */ new Set()), m == null || m());
  }, [n, m, de, k, He, me, J]);
  he(() => {
    if (K.trim() || !k) {
      B((c) => c.size ? /* @__PURE__ */ new Set() : c);
      return;
    }
    B((c) => c.size === He.size && [...He].every((w) => c.has(w)) ? c : He);
  }, [K, k, He]);
  const Cr = $(!1), Hn = $(!1);
  Oe(() => {
    if (!S) {
      Cr.current = !1, Hn.current = !1, ge(!1), k || B((X) => X.size ? /* @__PURE__ */ new Set() : X);
      return;
    }
    if (Cr.current || !y || K.trim()) return;
    const c = A ? [A] : [...(E == null ? void 0 : E.selectedIds) ?? []], w = new Set(c), F = w.size ? t.filter((X) => e.some((be) => be.group === X.key && w.has(be.id))).map((X) => X.key) : [];
    if (F.length === 0) {
      Cr.current = !0;
      return;
    }
    const z = v === "single" ? F.slice(0, 1) : F;
    if (!z.every((X) => Ne.has(X))) {
      Hn.current = !0, ge(!0), B(new Set(z));
      return;
    }
    if (xe && A) {
      const X = Nt.findIndex((be) => be.kind === "item" && be.hit.item.id === A);
      X >= 0 && Ae(X);
    }
    Cr.current = !0;
  }, [S, y, K, t, e, A, E == null ? void 0 : E.selectedIds, v, Ne, Nt, xe, Ae, k]);
  const Tn = ce((c) => {
    B((w) => {
      const F = new Set(w);
      return F.has(c) ? F.delete(c) : (v === "single" && F.clear(), F.add(c)), F;
    });
  }, [v]), cn = ce(() => {
    var w;
    if (S) {
      (w = Ct.current) == null || w.focus({ preventScroll: !0 });
      return;
    }
    if (Cn.current(), n === "expandable" && !I) {
      const F = Ye.current;
      if (F) {
        const z = F.style.transition, X = F.style.width;
        F.style.transition = "none", F.style.width = `${on}px`;
        const be = F.getBoundingClientRect();
        zt.current = { left: be.left, top: be.top, width: be.width, height: be.height }, P.current === "next" && Jt((Be) => Be + 1), F.style.width = X, F.offsetWidth, F.style.transition = z, window.clearTimeout(pt.current), pt.current = window.setTimeout(() => {
          zt.current !== null && (zt.current = null, P.current === "next" && j.current && Jt((Be) => Be + 1));
        }, nn + 80);
      }
    }
    Ce(!0), J(!0);
    const c = A ? We.findIndex((F) => F.kind === "item" && F.hit.item.id === A) : -1;
    Ae(c >= 0 ? ct + c : xe ? ct : -1);
  }, [S, n, I, on, ct, We, A, xe]);
  he(() => () => {
    window.clearTimeout(pt.current), zt.current = null;
  }, []), he(() => {
    S || (mt.current = null), nt.current = null;
  }, [S, K]), Oe(() => {
    var c;
    n !== "expandable" || !I || !S || !_ || (c = Ct.current) == null || c.focus({ preventScroll: !0 });
  }, [n, I, S, _]);
  const Gi = $(At);
  Gi.current = At;
  const Yi = S && !se && (n === "inline" || I);
  he(() => {
    var z;
    if (!Yi) return;
    const c = ((z = Ye.current) == null ? void 0 : z.ownerDocument) ?? document, w = c.defaultView;
    if (!w) return;
    const F = (X) => {
      if (X.key !== "Escape" || X.defaultPrevented || Dt.current) return;
      const be = X.target, Be = c.activeElement, Ve = (et) => {
        var lt, ht;
        return !!et && (et instanceof Element || et.nodeType === 1) && (((lt = et.closest) == null ? void 0 : lt.call(et, "[data-search-edit]")) || ((ht = O.current) == null ? void 0 : ht.contains(et)));
      };
      if (Ve(Be) || Ve(be)) return;
      const Qe = (et) => {
        var lt, ht;
        return !!et && (((lt = Ye.current) == null ? void 0 : lt.contains(et)) || ((ht = dt.current) == null ? void 0 : ht.contains(et)));
      };
      !Qe(Be) && !Qe(be) || (X.preventDefault(), X.stopImmediatePropagation(), Gi.current());
    };
    return w.addEventListener("keydown", F, !0), () => w.removeEventListener("keydown", F, !0);
  }, [Yi]), he(() => {
    var F;
    if (!S) return;
    const c = ((F = Ye.current) == null ? void 0 : F.ownerDocument) ?? yt;
    if (!c) return;
    const w = (z) => {
      var be, Be, Ve, Qe;
      if (Dt.current) return;
      const X = ((be = z.composedPath) == null ? void 0 : be.call(z)[0]) ?? z.target;
      !X || typeof X.nodeType != "number" || (Be = Ye.current) != null && Be.contains(X) || (Ve = dt.current) != null && Ve.contains(X) || (Qe = Z == null ? void 0 : Z.current) != null && Qe.contains(X) || At(!1);
    };
    return c.addEventListener("pointerdown", w, !0), () => c.removeEventListener("pointerdown", w, !0);
  }, [S, At, yt, Z]);
  const zn = ce((c) => {
    var w;
    if (!Dt.current && !(c.kind === "item" && Ue(c.hit.item))) {
      if (c.kind === "item" ? mt.current = c.hit.item.id : (c.kind === "group" || c.kind === "action") && (mt.current = null), c.kind === "group") {
        if (ft) {
          const F = (w = E == null ? void 0 : E.groupToken) == null ? void 0 : w.call(E, c.group.key);
          if (F) {
            Xe.canToggle(F) && Xe.toggle(F);
            return;
          }
          const z = e.filter((X) => X.group === c.group.key && X.checkable !== !1 && pn.has(X.id) && !Xe.isDisabled(X.id)).map((X) => X.id);
          z.length && Xe.toggleGroup(z);
          return;
        }
        u ? (u(c.group), b && At()) : mn && Tn(c.group.key);
        return;
      }
      if (c.kind === "item") {
        if (ft) {
          if (Xe.canToggle(c.hit.item.id)) {
            const F = Vt.findIndex((X) => X.row === c), z = (X) => {
              const be = Vt[X];
              return (be == null ? void 0 : be.row.kind) === "item" ? be.row.hit.item.id : null;
            };
            nt.current = F < 0 ? null : { up: z(F - 1), down: z(F + 1) }, Xe.toggle(c.hit.item.id), Ae(-1, "keyboard");
          }
          return;
        }
        f(c.hit.item), b && At();
        return;
      }
      if (c.kind === "action") {
        const F = c.source === "leading" ? re : c.source === "footer" ? ne : L, z = F == null ? void 0 : F[c.actionIndex];
        z && z.onClick(K), b && At();
      }
    }
  }, [At, b, L, ne, mn, Ue, e, re, E, ft, Vt, f, u, K, Xe, Ae, Tn, pn]), ii = (c) => {
    if (Vt.length === 0) return;
    const w = nt.current, F = c === 1 ? w == null ? void 0 : w.down : w == null ? void 0 : w.up;
    if (F != null) {
      const Be = Vt.find(
        (Ve) => Ve.row.kind === "item" && Ve.row.hit.item.id === F
      );
      if (Be) {
        nt.current = null, Ae(Be.index);
        return;
      }
    }
    let z = pe;
    if (z < 0 && mt.current) {
      const Be = Vt.find(
        (Ve) => Ve.row.kind === "item" && Ve.row.hit.item.id === mt.current
      );
      Be && (z = Be.index);
    }
    const X = Vt.findIndex((Be) => Be.index === z), be = X < 0 ? 0 : (X + c + Vt.length) % Vt.length;
    Ae(Vt[be].index);
  };
  Qs(ke, () => ({
    moveHighlight: ii,
    activateHighlighted: () => {
      if (tt.current) return !1;
      const c = pe >= 0 ? Nt[pe] : void 0;
      return c ? (zn(c), Ae(-1, "keyboard"), !0) : !1;
    },
    close: At,
    selectAll: () => {
      ft && Xe.setAll(!0);
    },
    setSelection: (c) => {
      Xe.reset(c);
    },
    editHighlighted: () => {
      if (Dt.current) return !1;
      const c = at(pe >= 0 ? Nt[pe] : void 0);
      return c ? (Er(c.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const c = at(pe >= 0 ? Nt[pe] : void 0);
      return c ? ri(c.item.id) : !1;
    },
    isEditing: () => !!Dt.current
  }), [Nt, pe, zn, At, at, Er, ri]);
  const Xi = (c) => {
    if (!Dt.current) {
      if (le && c.key === "F2" && S) {
        if (tn(c)) return;
        c.preventDefault(), c.stopPropagation();
        const w = at(pe >= 0 ? Nt[pe] : void 0);
        w && ri(w.item.id);
        return;
      }
      if (le && c.key === "Enter" && c.altKey && S) {
        if (tn(c)) return;
        c.preventDefault(), c.stopPropagation();
        const w = at(pe >= 0 ? Nt[pe] : void 0);
        w && Er(w.item.id);
        return;
      }
      if (ft && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
        c.preventDefault(), c.stopPropagation(), Xe.setAll(!0);
        return;
      }
      if (c.key === "ArrowDown")
        c.preventDefault(), S ? ii(1) : cn();
      else if (c.key === "ArrowUp")
        c.preventDefault(), ii(-1);
      else if ((c.key === "ArrowRight" || c.key === "ArrowLeft") && y && S && !K.trim()) {
        const w = Nt[pe];
        if ((w == null ? void 0 : w.kind) === "group") {
          const F = Ne.has(w.group.key);
          (c.key === "ArrowRight" || F) && (c.preventDefault(), Tn(w.group.key));
        } else if ((w == null ? void 0 : w.kind) === "item" && c.key === "ArrowLeft" && w.hit.item.group) {
          c.preventDefault();
          const F = w.hit.item.group;
          Ne.has(F) && Tn(F);
          const z = Nt.findIndex((X) => X.kind === "group" && X.group.key === F);
          z >= 0 && Ae(z);
        }
      } else if (c.key === "Enter") {
        if (c.preventDefault(), tn(c)) return;
        const w = Nt[pe] ?? Nt[0];
        w && zn(w);
      } else c.key === "Escape" && (c.preventDefault(), At());
    }
  }, Ui = (c) => {
    Dt.current || n === "expandable" && !I || (de(c), S || J(!0));
  };
  he(() => {
    if (D) {
      const w = K.trim().toLowerCase();
      if (!w) {
        const z = A ? We.findIndex((X) => X.kind === "item" && X.hit.item.id === A) : -1;
        Ae(z >= 0 ? ct + z : -1);
        return;
      }
      const F = We.findIndex((z) => z.kind === "item" && z.hit.item.label.toLowerCase().includes(w));
      Ae(F >= 0 ? ct + F : -1);
      return;
    }
    if (me) {
      const w = K.trim().toLowerCase();
      if (!!w && e.some((X) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (X.tone !== "create" || !ft) && (X.id.toLowerCase() === w || X.label.toLowerCase() === w)
      ))) {
        Ae(-1);
        return;
      }
      const z = We.findIndex((X) => X.kind === "item" && X.hit.item.tone !== "create");
      if (z >= 0) {
        Ae(ct + z);
        return;
      }
    }
    const c = We.findIndex((w) => w.kind === "item");
    Ae(c >= 0 ? ct + c : ct);
  }, [K]), he(() => {
    if (!S || K.trim()) return;
    const c = A ? We.findIndex((w) => w.kind === "item" && w.hit.item.id === A) : -1;
    Ae(c >= 0 ? ct + c : xe ? ct : -1);
  }, [S]), Oe(() => {
    S && Cn.current();
  }, [S]);
  const Qi = (c) => /* @__PURE__ */ U("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    W == null ? void 0 : W.map((w) => /* @__PURE__ */ h(
      _t,
      {
        "aria-label": w.label,
        title: w.label,
        tabIndex: I ? 0 : -1,
        onMouseDown: (F) => F.preventDefault(),
        onClick: () => {
          w.onClick(K, { close: At }), w.keepOpen || At();
        },
        style: { width: xt.box, height: xt.box },
        className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
        "data-search-field-action": w.key,
        children: /* @__PURE__ */ h(
          "span",
          {
            style: { width: xt.icon, height: xt.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: w.icon
          }
        )
      },
      w.key
    )),
    K && /* @__PURE__ */ h(
      _t,
      {
        "aria-label": "Clear search",
        tabIndex: I ? 0 : -1,
        onMouseDown: (w) => w.preventDefault(),
        onClick: c,
        style: { width: xt.box, height: xt.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ h(lr, { size: xt.icon })
      }
    )
  ] }), Zi = i === void 0 ? /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5" }) : i, Ji = o === void 0 ? Zi : o, Tr = Ji ? /* @__PURE__ */ h(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: xt.icon, height: xt.icon },
      children: Ji
    }
  ) : null, Vs = /* @__PURE__ */ U("div", { className: "relative w-full", children: [
    Tr,
    /* @__PURE__ */ h(
      "input",
      {
        ref: Ct,
        value: K,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": S && !St,
        "aria-controls": `${Te}-listbox`,
        "aria-activedescendant": St ? void 0 : Sr,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": le ? "Alt+Enter F2" : void 0,
        onChange: (c) => Ui(c.target.value),
        onFocus: (c) => {
          x && cn(), vt.revealElement(c.currentTarget);
        },
        onClick: () => {
          x && cn();
        },
        onKeyDown: Xi,
        placeholder: a,
        style: { ...Zt, paddingLeft: Tr ? 12 + xt.icon + 6 : void 0, paddingRight: hn },
        className: `${qr("sm")} w-full`
      }
    ),
    Qi(() => {
      de(""), S || cn();
    })
  ] }), _s = /* @__PURE__ */ U("div", { className: "absolute inset-0", children: [
    Tr,
    /* @__PURE__ */ h(
      "input",
      {
        ref: Ct,
        value: K,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": S && !St,
        "aria-controls": `${Te}-listbox`,
        "aria-activedescendant": St ? void 0 : Sr,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": le ? "Alt+Enter F2" : void 0,
        onChange: (c) => Ui(c.target.value),
        onFocus: (c) => {
          x && I && cn(), vt.revealElement(c.currentTarget);
        },
        onClick: () => {
          x && I && cn();
        },
        onKeyDown: Xi,
        placeholder: a,
        tabIndex: I ? 0 : -1,
        style: { ...Zt, paddingLeft: Tr ? 12 + xt.icon + 6 : void 0, paddingRight: hn },
        className: `${qr("sm")} h-full w-full`
      }
    ),
    Qi(() => {
      de(""), !S && I && cn();
    })
  ] });
  he(() => {
    if (!S || tt.current || pe <= 0) return;
    const c = dt.current;
    cr(
      c == null ? void 0 : c.querySelector(`[data-search-row="${pe}"]`),
      (c == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null,
      vt.viewport
    );
  }, [S, pe, vt.viewport, Bt]), Oe(() => {
    if (!S) return;
    const c = dt.current, w = c == null ? void 0 : c.querySelector("[data-search-scroller]");
    if (!w || typeof ResizeObserver > "u") return;
    const F = new ResizeObserver(() => {
      if (tt.current || ze.current <= 0) return;
      const z = dt.current;
      cr(
        z == null ? void 0 : z.querySelector(`[data-search-row="${ze.current}"]`),
        (z == null ? void 0 : z.querySelector("[data-search-scroller]")) ?? null,
        bt.current
      );
    });
    return F.observe(w), () => F.disconnect();
  }, [S]), he(() => {
    if (!S) return;
    const c = Ct.current;
    if (!c) return;
    const w = c.ownerDocument.activeElement;
    w && (w === c || c.contains(w)) && vt.revealElement(c);
  }, [S, vt]);
  const oi = $(We);
  oi.current = We;
  const eo = $(A);
  eo.current = A;
  const to = $(E == null ? void 0 : E.selectedIds);
  to.current = E == null ? void 0 : E.selectedIds, Oe(() => {
    if (!S || !Hn.current || !q) return;
    const c = dt.current;
    if (!c) return;
    const w = A ? [A] : [...(E == null ? void 0 : E.selectedIds) ?? []];
    if (!w.length) {
      Hn.current = !1;
      return;
    }
    const F = new Set(w), z = We.findIndex((be) => be.kind === "item" && F.has(be.hit.item.id));
    if (z < 0) {
      Hn.current = !1;
      return;
    }
    const X = c.querySelector(`[data-search-row="${ct + z}"]`);
    X && (An(X, "center", c.querySelector("[data-search-scroller]") ?? null), Hn.current = !1);
  }, [S, Ne, We, A, E == null ? void 0 : E.selectedIds, q, ct]), Oe(() => {
    q && ge(!1);
  }, [q]);
  const no = ys({
    open: S,
    block: "center",
    ready: Bt.ready,
    scroller: () => {
      var c;
      return ((c = dt.current) == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var F;
      let c = -1;
      const w = eo.current;
      if (w)
        c = oi.current.findIndex((z) => z.kind === "item" && z.hit.item.id === w);
      else {
        const z = to.current;
        if (z && z.length) {
          const X = new Set(z);
          c = oi.current.findIndex((be) => be.kind === "item" && X.has(be.hit.item.id));
        }
      }
      return c < 0 ? null : ((F = dt.current) == null ? void 0 : F.querySelector(`[data-search-row="${c}"]`)) ?? null;
    }
  }), si = (c, w, F = !1) => {
    const z = pe === w, X = !ft && A !== void 0 && c.hit.item.id === A, be = ft ? Xe.isSelected(c.hit.item.id) : X, Be = Ue(c.hit.item), Ve = ft && !Xe.canToggle(c.hit.item.id), Qe = c.hit.item.tone === "create" ? M === "light" ? { background: z ? "#d1fae5" : "#ecfdf5", color: z ? "#065f46" : "#047857" } : { background: z ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: z ? "#d1fae5" : "#6ee7b7" } : void 0, lt = !!le && c.hit.item.tone !== "create" && c.hit.item.checkable !== !1 && !Be ? /* @__PURE__ */ h(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: $t, height: $t }
      }
    ) : void 0;
    return /* @__PURE__ */ U(
      _t,
      {
        role: "option",
        id: `${Te}-opt-${w}`,
        "aria-selected": be,
        "aria-disabled": Be || Ve ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": c.hit.item.id,
        "data-search-row": w,
        "data-search-create": c.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (ht) => ht.preventDefault(),
        onPointerMove: (ht) => It(w, ht),
        onClick: () => zn(c),
        style: { ...qe, ...F ? Je : null, ...c.hit.item.rowStyle, ...Qe },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ee.itemDefault} ${c.hit.item.rowClassName ?? ""} ${X ? "ui-item-selected" : ""} ${z ? "ui-item-highlighted" : ""} ${Be ? "opacity-30 pointer-events-none" : Ve ? "opacity-50" : ""}`,
        children: [
          ft && c.hit.item.checkable !== !1 && /* @__PURE__ */ h(_r, { checked: be, disabled: Be || Ve, indicator: E == null ? void 0 : E.indicator }),
          Pe ? /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Pe(c.hit.item, { checked: be, disabled: Be }) }),
            lt
          ] }) : /* @__PURE__ */ U(st, { children: [
            c.hit.item.icon && /* @__PURE__ */ h("span", { className: `${Ee.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`, style: { width: we.menu.icon.glyph, height: we.menu.icon.glyph }, children: c.hit.item.icon }),
            /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: c.hit.item.label }),
            lt,
            (c.hit.detail || c.hit.item.detail) && /* @__PURE__ */ h("span", { style: { fontSize: we.meta.fs }, className: "shrink-0 max-w-[55%] truncate text-zinc-400", children: c.hit.detail || c.hit.item.detail }),
            X && /* @__PURE__ */ h(jr, { width: we.menu.icon.glyph, height: we.menu.icon.glyph, className: "ui-icon shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${c.hit.item.id}`
    );
  }, qs = (c, w) => {
    var io;
    const F = Ne.has(c.group.key), z = y && !K.trim(), X = mn, be = X && pe === w, Be = ft ? e.filter((it) => it.group === c.group.key && pn.has(it.id) && it.checkable !== !1) : [], Ve = Be.filter((it) => !Xe.isDisabled(it.id)).map((it) => it.id), Qe = ft ? (io = E == null ? void 0 : E.groupToken) == null ? void 0 : io.call(E, c.group.key) : void 0, et = !!Qe && Xe.isSelected(Qe), lt = et ? "all" : Ve.length > 0 ? Xe.groupState(Ve) : "none", ht = et ? Be.length : Be.reduce((it, Gs) => it + (Xe.isSelected(Gs.id) ? 1 : 0), 0), an = ft && /* @__PURE__ */ h(
      _t,
      {
        tabIndex: -1,
        "aria-label": `Select all ${c.group.label}`,
        onMouseDown: (it) => it.preventDefault(),
        onClick: (it) => {
          it.stopPropagation(), Qe ? Xe.toggle(Qe) : Ve.length && Xe.toggleGroup(Ve);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Qe || Ve.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ h(
          _r,
          {
            checked: lt === "all",
            indeterminate: lt === "some",
            disabled: !Qe && Ve.length === 0,
            indicator: E == null ? void 0 : E.indicator,
            size: yr
          }
        )
      }
    ), jt = ft ? /* @__PURE__ */ U("span", { style: { fontSize: we.menu.group.fs }, className: `shrink-0 tabular-nums ${X ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      ht,
      "/",
      Be.length
    ] }) : c.group.count !== void 0 && /* @__PURE__ */ h("span", { style: { fontSize: we.menu.group.fs }, className: `shrink-0 tabular-nums ${X ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: c.group.count });
    return X ? /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ U(
      "div",
      {
        role: "option",
        id: `${Te}-opt-${w}`,
        "aria-selected": !1,
        "aria-expanded": z ? F : void 0,
        "data-search-group": c.group.key,
        "data-search-row": w,
        onMouseDown: (it) => it.preventDefault(),
        onPointerMove: (it) => It(w, it),
        onClick: () => {
          z && Tn(c.group.key);
        },
        style: rt,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-semibold uppercase tracking-wider ui-label ${be ? "ui-item-highlighted" : ""}`,
        children: [
          an,
          /* @__PURE__ */ U(
            _t,
            {
              tabIndex: -1,
              onMouseDown: (it) => it.preventDefault(),
              onClick: (it) => {
                it.stopPropagation(), zn(c);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                c.group.icon && /* @__PURE__ */ h("span", { className: `${Ee.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`, style: { width: we.menu.icon.glyph, height: we.menu.icon.glyph }, children: c.group.icon }),
                /* @__PURE__ */ h("span", { className: "truncate", children: c.group.label })
              ]
            }
          ),
          /* @__PURE__ */ h("span", { className: "min-w-0 flex-1" }),
          jt,
          z && /* @__PURE__ */ h(
            _t,
            {
              tabIndex: -1,
              "aria-label": `${F ? "Collapse" : "Expand"} ${c.group.label}`,
              "aria-expanded": F,
              onMouseDown: (it) => it.preventDefault(),
              onClick: (it) => {
                it.stopPropagation(), Tn(c.group.key);
              },
              style: { width: kn, height: kn },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ h(
                tr,
                {
                  style: { width: kn, height: kn },
                  className: `transition-transform duration-200 ${F ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${c.group.key}`) : /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ U(
      "div",
      {
        role: "presentation",
        "data-search-group": c.group.key,
        "data-search-row": w,
        style: rt,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          an,
          c.group.icon && /* @__PURE__ */ h("span", { className: `${Ee.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`, style: { width: we.menu.icon.glyph, height: we.menu.icon.glyph }, children: c.group.icon }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: c.group.label }),
          jt
        ]
      }
    ) }, `group:${c.group.key}`);
  }, ci = (c, w) => {
    var X;
    const F = pe === w, z = c.source === "leading" ? re : c.source === "footer" ? ne : L;
    return /* @__PURE__ */ U(
      _t,
      {
        role: "option",
        id: `${Te}-opt-${w}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": c.source || "empty",
        "data-search-row": w,
        onMouseDown: (be) => be.preventDefault(),
        onPointerMove: (be) => It(w, be),
        onClick: () => zn(c),
        style: qe,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ee.itemDefault} ${F ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ h("span", { className: `${Ee.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`, style: { width: we.menu.icon.glyph, height: we.menu.icon.glyph }, children: ((X = z == null ? void 0 : z[c.actionIndex]) == null ? void 0 : X.icon) || /* @__PURE__ */ h(Gr, { width: we.menu.icon.glyph, height: we.menu.icon.glyph }) }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: c.label })
        ]
      },
      `${c.source || "empty"}:${c.actionIndex}`
    );
  }, Ws = () => /* @__PURE__ */ h("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: G ? G({ query: K, close: At }) : /* @__PURE__ */ U(st, { children: [
    /* @__PURE__ */ h("div", { style: { height: xt.box, width: xt.box }, className: "mx-auto mb-1.5 flex items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ h(Rr, { style: { width: xt.icon, height: xt.icon } }) }),
    /* @__PURE__ */ h("div", { style: { fontSize: we.menu.row.fs }, className: "font-medium text-zinc-500", children: Q || `No matches for “${K.trim()}”` }),
    /* @__PURE__ */ h("div", { style: { fontSize: we.meta.fs }, className: "mt-0.5 text-zinc-400", children: H || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Dr = [];
  for (let c = 0; c < We.length; c++) {
    const w = We[c];
    if (w.kind === "group") {
      const F = [];
      let z = c + 1;
      for (; z < We.length && We[z].kind === "item" && We[z].hit.item.group === w.group.key; )
        F.push({ row: We[z], index: z }), z++;
      Dr.push({ group: w, index: c, items: F }), c = z - 1;
    } else w.kind === "item" ? Dr.push({ row: w, index: c }) : Dr.push({ row: w, index: c });
  }
  const js = le && !St && Et.length > 0, ro = wt === "next" ? fn : Me ?? Mt ?? (yt == null ? void 0 : yt.body) ?? document.body, ai = (S || Kt) && ro ? xi(
    /* @__PURE__ */ U(
      "div",
      {
        ref: wr,
        id: `${Te}-panel`,
        "data-search-panel": !0,
        "data-theme": M,
        "data-search-editing": St ? "" : void 0,
        "aria-hidden": St ? !0 : void 0,
        inert: St ? !0 : void 0,
        onPointerEnter: no.engage,
        onPointerDown: (c) => {
          c.stopPropagation(), no.engage();
        },
        onMouseDown: (c) => c.stopPropagation(),
        onClick: (c) => c.stopPropagation(),
        onTransitionEnd: (c) => {
          c.target instanceof Element && c.target.matches("[data-search-group-items]") && sn();
        },
        onPointerLeave: () => {
          tt.current && Ae(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: wt === "next" ? "absolute" : "fixed",
          left: Bt.left,
          top: Bt.top,
          width: te ?? (n === "expandable" ? on : Lt || void 0),
          minWidth: p,
          maxHeight: Bt.maxH,
          visibility: Bt.ready && !St ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ U(
            "div",
            {
              id: `${Te}-listbox`,
              role: "listbox",
              "aria-label": a,
              "aria-multiselectable": ft ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                gn && /* @__PURE__ */ U("div", { className: "shrink-0 pb-1", children: [
                  Sn.map((c, w) => ci(c, w)),
                  We.length > 0 && /* @__PURE__ */ h("div", { className: Ee.separator })
                ] }),
                /* @__PURE__ */ U("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  We.length === 0 && /* @__PURE__ */ h("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: G ? G({ query: K, close: At }) : /* @__PURE__ */ h(st, { children: "Type to search…" }) }),
                  Dr.map((c) => {
                    if (c.group) {
                      const z = Ne.has(c.group.group.key), X = c.items || [];
                      return /* @__PURE__ */ U(qt.Fragment, { children: [
                        qs(c.group, ct + c.index),
                        xr && /* @__PURE__ */ h(
                          "div",
                          {
                            "data-search-group-items": c.group.group.key,
                            "aria-hidden": !z,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: z ? "1fr" : "0fr",
                              opacity: z ? 1 : 0,
                              transition: q ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ h("div", { className: "overflow-hidden flex flex-col", children: X.map((be) => si(be.row, ct + be.index, !0)) })
                          }
                        ),
                        !xr && X.map((be) => si(be.row, ct + be.index, !0))
                      ] }, `group:${c.group.group.key}`);
                    }
                    const w = c.row, F = ct + c.index;
                    return w.kind === "empty" ? Ws() : w.kind === "action" ? ci(w, F) : w.kind === "item" ? si(w, F) : null;
                  })
                ] }),
                Pt.length > 0 && /* @__PURE__ */ U("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ h("div", { className: Ee.separator }),
                  Pt.map((c, w) => ci(c, ct + We.length + w))
                ] }),
                ft && (E == null ? void 0 : E.footer) !== !1 && /* @__PURE__ */ h(
                  Ss,
                  {
                    count: Xe.count,
                    max: E == null ? void 0 : E.max,
                    hiddenCount: (E == null ? void 0 : E.hiddenNote) === !1 ? 0 : Xe.hiddenCount,
                    clear: (E == null ? void 0 : E.clear) !== !1,
                    theme: M,
                    onClear: Xe.clear,
                    hero: (E == null ? void 0 : E.mode) === "live" ? void 0 : {
                      label: Rn,
                      onClick: () => {
                        Xe.commit(), At();
                      },
                      disabled: Xe.count === 0
                    }
                  }
                )
              ]
            }
          ),
          js && /* @__PURE__ */ h(
            "div",
            {
              ref: O,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Re ? { clipPath: `inset(${Re.top}px ${Re.right}px ${Re.bottom}px ${Re.left}px)` } : void 0,
              children: Ft.map(({ item: c, action: w }) => {
                const F = ue[c.id];
                return F ? /* @__PURE__ */ h(
                  Kl,
                  {
                    itemId: c.id,
                    label: w.label,
                    box: $t,
                    iconSize: Ln,
                    tabIndex: kt ? 0 : -1,
                    buttonRef: (z) => {
                      z ? N.current.set(c.id, z) : N.current.delete(c.id);
                    },
                    style: { position: "absolute", top: F.top, left: F.left, width: Math.max(F.width, $t), height: Math.max(F.height, $t) },
                    onActivate: () => Er(c.id),
                    onEscape: Bs,
                    onTab: Os
                  },
                  c.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    ro
  ) : null;
  return se ? /* @__PURE__ */ U(st, { children: [
    /* @__PURE__ */ h("div", { ref: Ye, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    ai
  ] }) : n === "inline" ? /* @__PURE__ */ U("div", { ref: Ye, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    Vs,
    ai
  ] }) : /* @__PURE__ */ h(
    ji,
    {
      expanded: I,
      collapsedWidth: V,
      expandedWidth: oe,
      rootRef: Ye,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Se ? Se({ open: S, expanded: I, toggle: cn }) : /* @__PURE__ */ h(
        sr,
        {
          ref: dn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: M === "dark" ? "dark" : "light",
          icon: Zi,
          onClick: cn,
          className: `w-full justify-start ${I ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: I ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ U(st, { children: [
        _s,
        ai
      ] })
    }
  );
}
function Ol(e, t, n) {
  const [r, i] = fe(!1);
  return Oe(() => {
    var u;
    if (!e) {
      i(!1);
      return;
    }
    const o = (u = n.current) == null ? void 0 : u.ownerDocument.defaultView, s = o == null ? void 0 : o.visualViewport;
    if (!kt || t || !o || !s || va()) {
      i(!0);
      return;
    }
    let l = 0;
    const a = () => {
      o.clearTimeout(l), o.clearTimeout(f), s.removeEventListener("resize", g), s.removeEventListener("scroll", g), o.removeEventListener("resize", g);
    }, d = () => {
      a(), i(!0);
    }, g = () => {
      o.clearTimeout(l), l = o.setTimeout(d, 110);
    }, f = o.setTimeout(d, 650);
    return s.addEventListener("resize", g), s.addEventListener("scroll", g), o.addEventListener("resize", g), a;
  }, [e, t, n]), !kt || t || r;
}
function bn(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function Fs(e, t, n = "id") {
  const r = t.find((i) => bn(i, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function Vl(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function bi(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function $n(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const i = t.find((l) => bn(l, n) === r);
  if (i) return bn(i, n);
  const o = r.toLowerCase(), s = t.find((l) => l.label.toLowerCase() === o);
  return s ? bn(s, n) : r;
}
function No(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Vl(e)) {
    const s = $n(o, t, n);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function _l(e, t, n, r, i) {
  if (i) return No(e, t, n);
  const o = new Set(t.map((l) => bn(l, n))), s = No(e, t, n).filter((l) => o.has(l));
  return s.length === 0 && e.trim() !== "" ? [...r] : s;
}
function ql(e, t, n = "id") {
  const r = e.split(",").map((l) => l.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = $n(l, t, n);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function Wl(e, t, n, r) {
  const i = t.split(",").map((u) => u.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: bi(e), usable: !1 };
  const s = e.split(",").map((u) => u.trim()), l = e.trimEnd().endsWith(",");
  let a = -1;
  for (let u = 0; u < s.length; u += 1)
    s[u] && (a = u);
  const d = [], g = /* @__PURE__ */ new Set();
  let f = "";
  for (let u = 0; u < s.length; u += 1) {
    const m = s[u];
    if (!m) continue;
    const b = u === a && !l, x = u < i.length && i[u] === m && u < n.length;
    if (b && !x) {
      f = m;
      continue;
    }
    const y = x ? n[u] : r(m);
    y && !g.has(y) && (g.add(y), d.push(y));
  }
  return { keys: d, query: f, usable: !0 };
}
function jl(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return t.some((o) => bn(o, n).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Gl(e, t, n = "id") {
  const r = new Set(t.map((i) => bn(i, n)));
  return e.filter((i) => !r.has(i));
}
function Ao(e, t, n, r, i) {
  return i ? i([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((o) => Fs(o, t, n)).join(", ");
}
const Yl = () => {
};
function Xu({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: o = "multiple",
  appearance: s = "inline",
  display: l = "names",
  formatDisplay: a,
  formatEditing: d,
  renderTrigger: g,
  renderItem: f,
  editRecord: u,
  badge: m,
  trailing: b,
  anchoredKeys: x,
  anchoredLabel: y = "Element link anchor",
  placeholder: k = "Select…",
  readOnly: v = !1,
  inputReadOnly: T = !1,
  disabled: A = !1,
  autoFocus: _ = !1,
  defaultOpen: V = !1,
  selectAllOnOpen: oe = !0,
  uppercase: te = !1,
  allowFreeText: p = !0,
  theme: D,
  className: C = "",
  style: M,
  panelWidth: R,
  panelMinWidth: Q,
  initialQuery: H,
  keepAllRows: G = !1,
  maxMenuHeight: L,
  portalTarget: re,
  autoGrow: ee = !1,
  skipComma: ne = !1,
  collapsedWidth: W = 140,
  expandedWidth: E = 280,
  createLabel: ae,
  onCreateItem: ie,
  onExit: se,
  onEscape: Z,
  onTabExit: Me,
  loadItems: Se,
  emptyTitle: Pe,
  emptyHint: le,
  sortItems: De,
  max: Y,
  disabledIds: xe,
  indicator: ke,
  browse: _e,
  groupToken: Te
}) {
  const Ie = un(), Ke = D ?? (Ie == null ? void 0 : Ie.mode) ?? "light", K = ut(), de = Wi("sm"), me = ce((N) => bn(N, i), [i]), ye = Ge(() => n.map(me), [n, me]), Ze = Ge(() => new Map(n.map((N) => [me(N), N])), [n, me]), S = ce((N) => Fs(N, n, i), [n, i]), J = Ge(() => new Set([...x ?? []].map((N) => N.toLowerCase())), [x]), [I, Ce] = fe(!1), [Le, He] = fe(""), [Ne, B] = fe(() => H ?? ""), [q, ge] = fe(Ne), [pe, $e] = fe(() => [...e]), [ze, tt] = fe(null), [mt, nt] = fe(!1), Ae = $(null), It = $(null), Ye = $(null), Ct = gr({ enabled: I }), dn = $(null), dt = ce((N) => {
    if (Ae.current = N, !ee) return;
    const O = N == null ? void 0 : N.closest(".gdg-pad");
    if (dn.current = O ?? (N == null ? void 0 : N.closest("[data-picker-field]")) ?? null, O && N) {
      const ue = O.getBoundingClientRect().left, Fe = N.getBoundingClientRect().left - ue;
      N.style.maxWidth = `min(400px, calc(100vw - ${ue + 2 * Fe + 8}px))`;
    }
  }, [ee]), zt = $(null), pt = $(null), yt = $(e.join("\0")), vt = $(!1), bt = $(/* @__PURE__ */ new Set()), Mt = $(!1), wt = $(!1), Kt = $(!1), rn = $(!1), fn = $(0), P = $(""), j = $([...e]), ve = e.join("\0"), Ee = $(!1), we = $(null), qe = $(null), Je = $(null), rt = $(""), [Zt, on] = fe(0), [xt, yr] = fe(!1), kn = $(n);
  kn.current = n;
  const $t = $(q);
  $t.current = q;
  const Ln = !!u && i === "id", Un = Ge(() => /* @__PURE__ */ new Set([
    ...xe ?? [],
    ...n.filter((N) => N.disabled).map((N) => me(N))
  ]), [xe, n, me]), hn = ce((N, O) => {
    const ue = new Set(O), Fe = [], Re = /* @__PURE__ */ new Set();
    for (const Ue of N)
      !Ue || Re.has(Ue) || (Re.add(Ue), Fe.push(Ue));
    let je = Y === void 0 ? 1 / 0 : Math.max(0, Y - Fe.filter((Ue) => ue.has(Ue)).length);
    const ot = [];
    for (const Ue of Fe) {
      if (ue.has(Ue)) {
        ot.push(Ue);
        continue;
      }
      Un.has(Ue) || je <= 0 || (je -= 1, ot.push(Ue));
    }
    return ot;
  }, [Y, Un]), Bt = ce((N) => N ? e.includes(N) ? !0 : !(Un.has(N) || Y !== void 0 && e.length >= Y) : !1, [e, Un, Y]), Wt = Ge(
    () => Ao(e, n, i, l, a),
    [e, n, i, l, a]
  ), Lt = ce((N) => {
    if (d) return d([...N], n);
    if (o === "single") return N[0] ? S(N[0]) : "";
    const O = N.map(S).join(", ");
    return ne ? O : N.length ? `${O}, ` : "";
  }, [d, n, o, S, ne]), ei = ce((N) => {
    if (N) {
      Ee.current = !0;
      const O = P.current;
      let ue = "";
      if (o === "multiple") {
        if (qe.current === O && Je.current)
          ue = rt.current.trim();
        else if (O.trim() && !O.trimEnd().endsWith(",")) {
          const Re = bi(O), je = $n(Re, kn.current, i);
          j.current.includes(je) || (ue = Re);
        }
      }
      const Fe = o === "single" && j.current[0] ? Lt([j.current[0]]) : null;
      we.current = {
        liveQuery: ue,
        previousText: O,
        previousSingleDisplay: Fe,
        previousSingleQuery: o === "single" ? $t.current : ""
      };
    } else
      Ee.current = !1, yr(!1), on((O) => O + 1);
    N && yr(!0);
  }, [o, i, Lt]), ti = Ge(
    () => n.map((N) => `${me(N)}${N.label}`).join("\0"),
    [n, me]
  );
  he(() => {
    const N = we.current;
    if (!(!N || Ee.current || !I))
      if (o === "multiple") {
        const O = Ht(j.current, ye), ue = O.length ? Lt(O) : "", Fe = Il(ue, N.liveQuery, ne);
        Fe !== P.current && (P.current = Fe, He(Fe)), Fe === P.current && (qe.current = Fe, Je.current = O, rt.current = N.liveQuery), Fe !== N.previousText && (we.current = null);
      } else {
        const O = j.current[0];
        if (!O || N.previousSingleDisplay === null) return;
        const ue = Lt([O]);
        P.current === N.previousSingleDisplay && (ue !== P.current && (P.current = ue, He(ue), N.previousSingleQuery.trim() && ge(ue), we.current = null), qe.current = ue, Je.current = [O], rt.current = "");
      }
  }, [ti, Zt, I, o, ye, Lt, ne]), he(() => {
    I || ($e([...e]), j.current = [...e], yt.current = ve);
  }, [ve, I]);
  const Ot = ce(() => {
    if (I || v || A) return;
    vt.current = !1, we.current = null, Mt.current = !0;
    const N = Lt(e);
    P.current = N, j.current = [...e], $e([...e]), He(N), qe.current = N, Je.current = [...e], rt.current = "", ge(Ne), B(""), Ce(!0);
  }, [I, v, A, e, Lt, Ne]);
  he(() => {
    if (!I) return;
    const N = Ae.current;
    if (!N) return;
    const O = N.ownerDocument.activeElement;
    O && (O === N || N.contains(O)) && Ct.revealElement(N);
  }, [I, Ct]);
  const vr = Ol(I, T, Ae);
  Oe(() => {
    if (!I) return;
    const N = Ae.current ?? It.current;
    N && (N.focus({ preventScroll: T || !ec(N) }), (N instanceof HTMLInputElement || N instanceof HTMLTextAreaElement) && (o === "single" && oe ? N.setSelectionRange(0, N.value.length) : N.setSelectionRange(N.value.length, N.value.length)));
  }, [I]), Oe(() => {
    if (!rn.current) return;
    rn.current = !1;
    const N = Ae.current;
    N && (N.focus({ preventScroll: !0 }), N.setSelectionRange(N.value.length, N.value.length));
  }, [Le]), Oe(() => {
    if (I) {
      Kt.current = !1;
      return;
    }
    Kt.current && (Kt.current = !1, s === "morph" && Ps(Ye.current) && Rs(Ye.current, It.current));
  }, [I, s]), he(() => {
    (V || _) && Ot();
  }, []);
  const xn = o === "single" ? q : bi(Le), Pn = Se ? ze ?? [] : n, br = Ge(
    () => De ? De(Pn, pe) : Pn,
    [Pn, De, pe]
  ), Jt = te ? xn.trim().toUpperCase() : xn.trim(), wr = !!ie && p && !mt && !!Jt && !jl(Jt, Pn, i);
  he(() => {
    if (!Se || !I) return;
    const N = xn.trim();
    if (!N) {
      tt(null), nt(!1);
      return;
    }
    nt(!0);
    const O = ++fn.current, ue = setTimeout(() => {
      Se(N).then((Fe) => {
        fn.current === O && (tt(Fe), nt(!1));
      }).catch(() => {
        fn.current === O && (tt([]), nt(!1));
      });
    }, 400);
    return () => clearTimeout(ue);
  }, [Se, I, xn]);
  const kr = Ge(() => {
    const N = br.filter((O) => !O.hidden).map((O) => ({
      id: me(O),
      label: O.label,
      group: O.group,
      detail: O.detail,
      icon: O.icon,
      disabled: !!O.disabled || !!(xe != null && xe.includes(me(O))),
      fields: O.fields,
      keywords: O.keywords,
      rowClassName: O.rowClassName,
      rowStyle: O.rowStyle
    }));
    return wr && N.unshift({
      id: Jt,
      label: ae ? ae(Jt) : `Add “${Jt}”…`,
      keywords: Jt,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), N;
  }, [br, me, xe, wr, Jt, ae]), We = ce((N) => {
    const O = N.join("\0");
    if (O !== yt.current) {
      if (vn(N, e)) {
        yt.current = O;
        return;
      }
      if (yt.current = O, t(N), ie)
        for (const ue of Gl(N, n, i))
          bt.current.has(ue) || (bt.current.add(ue), ie(ue));
    }
  }, [e, t, ie, n, i]), Sn = ce((N, O) => {
    !O || !ie || !p || n.some((ue) => me(ue) === N) || bt.current.has(N) || (bt.current.add(N), ie(N));
  }, [ie, p, n, me]), Pt = ce((N = !0, O = !1) => {
    if (Ee.current || !Mt.current || (we.current = null, O && s === "morph" && (Kt.current = !0), Mt.current = !1, v || A)) return;
    if (vt.current) {
      vt.current = !1;
      return;
    }
    const ue = P.current, Fe = te ? ue.toUpperCase() : ue, Re = new Set(ye), je = qe.current === ue && !!Je.current, ot = o === "single" ? (() => {
      if (je && Je.current) {
        const Et = Je.current[0] ?? "";
        return Et ? !p && !Re.has(Et) || !Bt(Et) ? e : [Et] : p ? [] : e;
      }
      const Ue = Fe.trim();
      if (!Ue) return p ? [] : e;
      const at = $n(Ue, n, i);
      return !p && !Re.has(at) || !Bt(at) ? e : [at];
    })() : (() => {
      if (je && Je.current) {
        const Ue = Je.current, at = [...Ue], Et = rt.current.trim();
        if (Et) {
          const en = $n(Et, n, i);
          en && at.push(en);
        }
        const Ft = Array.from(new Set(at.filter(Boolean)));
        let sn = Ht(Ft, ye);
        if (!p) {
          const en = sn.filter((Fn) => Re.has(Fn));
          if (en.length === 0 && Fe.trim() !== "" && Ft.length > 0) return [...e];
          sn = en;
        }
        return hn(sn, Ue);
      }
      return hn(
        Ht(
          _l(Fe, n, i, e, p),
          ye
        ),
        e
      );
    })();
    qe.current = null, Je.current = null, rt.current = "", j.current = ot, $e(ot), ge(""), Ce(!1), We(ot), N && !wt.current && (se == null || se());
  }, [v, A, o, n, i, ye, p, e, We, se, s, hn, Bt, te]), ni = ce((N) => {
    Ee.current || (Ce(N), N || Pt());
  }, [Pt]), gn = ce(() => {
    if (Ee.current) return;
    we.current = null, s === "morph" && I && (Kt.current = !0), vt.current = !0, Mt.current = !1;
    const N = Lt(e);
    P.current = N, j.current = [...e], $e([...e]), He(N), qe.current = N, Je.current = [...e], rt.current = "", ge(""), Ce(!1), Z == null || Z();
  }, [e, Lt, Z, s, I]);
  he(() => {
    var Fe;
    if (!I) return;
    const N = ((Fe = Ye.current) == null ? void 0 : Fe.ownerDocument) ?? document, O = N.defaultView;
    if (!O) return;
    const ue = (Re) => {
      var Ue, at;
      if (Re.key !== "Escape" || Ee.current) return;
      const je = N.activeElement, ot = Re.target;
      (Ue = je == null ? void 0 : je.closest) != null && Ue.call(je, "[data-search-edit]") || (at = ot == null ? void 0 : ot.closest) != null && at.call(ot, "[data-search-edit]") || (Re.preventDefault(), Re.stopImmediatePropagation(), gn());
    };
    return O.addEventListener("keydown", ue, !0), () => O.removeEventListener("keydown", ue, !0);
  }, [I, gn]);
  const ct = ce((N) => {
    we.current = null;
    const O = Ht(N, ye), ue = Lt(O);
    j.current = O, P.current = ue, qe.current = ue, Je.current = O, rt.current = "", $e(O), rn.current = !0, He(ue);
  }, [ye, Lt]), Nt = ce((N) => {
    if (Ee.current) return;
    we.current = null;
    const O = N.id;
    s === "morph" && (Kt.current = !0), Mt.current = !1;
    const ue = S(O);
    j.current = [O], P.current = ue, qe.current = ue, Je.current = [O], rt.current = "", $e([O]), He(ue), ge(""), Ce(!1), We([O]), wt.current || se == null || se();
  }, [S, We, se, s]), mn = (N) => {
    var O, ue, Fe, Re, je, ot;
    if (!Ee.current) {
      if (N.key === "Escape") {
        N.preventDefault(), gn();
        return;
      }
      if (N.key === "Tab") {
        if (Me) {
          if (N.preventDefault(), o === "single" && I) {
            wt.current = !0;
            const Ue = (O = pt.current) == null ? void 0 : O.activateHighlighted();
            if (wt.current = !1, Ue) {
              Me(Ae.current ?? void 0);
              return;
            }
          }
          I && Pt(!1, !0), Me(Ae.current ?? void 0);
          return;
        }
        if (o === "single" && I) {
          wt.current = !0;
          const Ue = (ue = pt.current) == null ? void 0 : ue.activateHighlighted();
          if (wt.current = !1, Ue) {
            se == null || se();
            return;
          }
        }
        I && Pt(!1, !0), se == null || se();
        return;
      }
      if (Ln && N.key === "F2" && I) {
        N.preventDefault(), N.stopPropagation(), (Fe = pt.current) == null || Fe.focusEditHighlighted();
        return;
      }
      if (Ln && N.key === "Enter" && N.altKey) {
        if (tn(N)) {
          N.preventDefault();
          return;
        }
        if (I) {
          N.preventDefault(), N.stopPropagation(), (Re = pt.current) == null || Re.editHighlighted();
          return;
        }
      }
      if (N.key === "ArrowDown" || N.key === "ArrowUp") {
        if (N.preventDefault(), !I) {
          Ot();
          return;
        }
        (je = pt.current) == null || je.moveHighlight(N.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (N.key === "Enter") {
        if (N.preventDefault(), N.stopPropagation(), tn(N) || I && ((ot = pt.current) != null && ot.activateHighlighted())) return;
        Pt(!0, !0);
        return;
      }
    }
  }, Vt = (N) => {
    var Fe, Re;
    if (Ee.current) return;
    we.current = null;
    const O = N.target.value, ue = P.current;
    if (o === "multiple" && Je.current && qe.current === ue) {
      const je = Je.current, ot = Lt(je), Ue = te ? ot.toUpperCase() : ot, at = te ? O.toUpperCase() : O, Et = Wl(at, Ue, je, (Ft) => $n(Ft, n, i));
      if (Et.usable) {
        const Ft = hn(Et.keys, je);
        P.current = O, He(O), qe.current = O, Je.current = Ft, rt.current = Et.query, I || (Mt.current = !0, vt.current = !1, Ce(!0)), vn(Ft, j.current) || (j.current = Ft, $e(Ft), (Fe = pt.current) == null || Fe.setSelection(Ft));
        return;
      }
    }
    if (qe.current = null, Je.current = null, rt.current = "", P.current = O, He(O), o === "single" && ge(O), I || (Mt.current = !0, vt.current = !1, Ce(!0)), o === "multiple") {
      const je = hn(
        Ht(ql(te ? O.toUpperCase() : O, n, i), ye),
        e
      );
      j.current = je, $e(je), (Re = pt.current) == null || Re.setSelection(je);
    }
  }, xr = (N) => {
    var ue, Fe;
    if (Ee.current) return;
    const O = N == null ? void 0 : N.relatedTarget;
    if (!((ue = O == null ? void 0 : O.closest) != null && ue.call(O, "[data-search-edit]") || (Fe = O == null ? void 0 : O.closest) != null && Fe.call(O, "[data-search-edit-layer]")) && Mt.current) {
      if (vt.current) {
        vt.current = !1;
        return;
      }
      Pt();
    }
  }, Sr = ce((N) => {
    const O = Ae.current ?? It.current, ue = O ? or(O) : { next: [], prev: [] }, Fe = () => {
      var je;
      if (o === "single" && I) {
        wt.current = !0;
        const ot = (je = pt.current) == null ? void 0 : je.activateHighlighted();
        return wt.current = !1, !!ot;
      }
      return !1;
    };
    if (Me) {
      if (Fe()) {
        Me(O ?? void 0);
        return;
      }
      I && Pt(!1, !0), Me(O ?? void 0);
      return;
    }
    if (Fe()) {
      se == null || se();
      const je = N ? ue.prev[0] : ue.next[0];
      je == null || je.focus();
      return;
    }
    I && Pt(!1, !0), se == null || se();
    const Re = N ? ue.prev[0] : ue.next[0];
    Re == null || Re.focus();
  }, [o, I, Me, Pt, se]), ft = ce((N, O) => {
    const ue = Ze.get(N.id);
    if (!ue)
      return /* @__PURE__ */ U(st, { children: [
        /* @__PURE__ */ h(Gr, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "shrink-0" }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: N.label })
      ] });
    const Fe = !!x && (i === "label" ? J.has(ue.label.toLowerCase()) : x.has(me(ue))), Re = (m == null ? void 0 : m(ue)) ?? ue.badge ?? null;
    return /* @__PURE__ */ U(st, { children: [
      f ? /* @__PURE__ */ h(st, { children: f(ue, O.checked) }) : /* @__PURE__ */ U(st, { children: [
        ue.icon && /* @__PURE__ */ h("span", { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full", children: ue.icon }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: ue.label }),
        Re && /* @__PURE__ */ h("span", { style: { fontSize: K.meta.xsFs }, className: "shrink-0 text-[color:var(--ui-text-faint)]", children: Re }),
        b == null ? void 0 : b(ue)
      ] }),
      Fe && /* @__PURE__ */ h("span", { className: "shrink-0 inline-flex", title: y, "aria-label": y, children: /* @__PURE__ */ h(cc, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "text-amber-500" }) })
    ] });
  }, [Ze, x, J, i, me, m, f, b, y, K]), En = /* @__PURE__ */ h(
    Bl,
    {
      ref: pt,
      mode: "inline",
      hideTrigger: !0,
      open: I && vr,
      onOpenChange: ni,
      anchorRef: s === "morph" ? zt : ee ? dn : Ye,
      items: kr,
      groups: r,
      query: xn,
      onSelect: Nt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && pe[0] !== void 0 ? $n(pe[0], n, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: pe,
        mode: "live",
        onDraftChange: ct,
        onToggle: Sn,
        onCommit: Yl,
        max: Y,
        disabledIds: xe,
        indicator: ke,
        groupToken: Te
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (_e ?? "open") === "open",
      expandableGroups: r.length > 0 && _e === "accordion",
      groupExpandMode: "single",
      renderItem: ft,
      editRecord: Ln ? (N) => {
        const O = Ze.get(N.id);
        return O ? u(O) : void 0;
      } : void 0,
      onEditPendingChange: ei,
      onEditExitTab: Sr,
      emptyTitle: mt ? "Searching…" : Pe,
      emptyHint: mt ? "Fetching matching records." : le,
      theme: Ke,
      panelWidth: R,
      panelMinWidth: Q,
      keepAllRows: G,
      maxMenuHeight: L,
      portalTarget: re
    }
  ), Tt = s === "chip", pn = s === "wrap", Qn = !Tt && !pn && ee, Xe = !I && !Wt, Cn = I ? Le : Wt, Rn = {
    ref: dt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: I ? Le : Tt ? e.join(", ") : Wt,
    disabled: A,
    readOnly: T,
    placeholder: "",
    onFocus: (N) => {
      Ot(), Ct.revealElement(N.currentTarget);
    },
    onClick: Ot,
    onChange: Vt,
    onBlur: xr,
    onKeyDown: mn,
    autoComplete: "off",
    spellCheck: !1,
    ...Ln ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, St = K.pickerField.chip.py, Zn = K.pickerField.chip.px, Dt = K.pickerField.chip.fs;
  if (s === "button") {
    const N = (Re) => mn(Re), O = I ? pe : e, ue = Ao(O, n, i, l, a), Fe = !ue;
    return /* @__PURE__ */ U(
      "div",
      {
        ref: Ye,
        "data-picker-field": !0,
        className: `relative ${C}`,
        style: M,
        onMouseDown: (Re) => Re.stopPropagation(),
        onContextMenu: (Re) => {
          Re.preventDefault(), Re.stopPropagation();
        },
        children: [
          g ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: g({ values: [...O], items: n, display: ue, open: I, toggle: Ot }) }) : /* @__PURE__ */ U(
            sr,
            {
              ref: It,
              variant: "outline",
              theme: Ke === "dark" ? "dark" : "light",
              disabled: A,
              onClick: v ? void 0 : () => I ? Pt() : Ot(),
              onKeyDown: N,
              "data-search-trigger": !0,
              "data-state": I ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": I && !xt,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && O.length > 0 ? /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: O.map((Re) => /* @__PURE__ */ h(
                  "span",
                  {
                    style: { padding: `${K.pickerField.badge.py}px ${K.pickerField.badge.px}px`, fontSize: K.pickerField.badge.fs },
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] text-[color:var(--ui-text)]",
                    children: S(Re)
                  },
                  Re
                )) }) : /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate text-left ${Fe ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: ue || k }),
                /* @__PURE__ */ h(tr, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          En
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ h(
      ji,
      {
        expanded: I,
        collapsedWidth: W,
        expandedWidth: E,
        rootRef: Ye,
        "data-picker-field": !0,
        className: C,
        style: M,
        trigger: g ? g({ values: [...e], items: n, display: Wt, open: I, toggle: Ot }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ U(
            _t,
            {
              disabled: A,
              tabIndex: I ? -1 : 0,
              onClick: Ot,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${St}px ${Zn}px`, fontSize: Dt },
              children: [
                /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate ${Xe ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Wt || k }),
                /* @__PURE__ */ h(tr, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "pointer-events-none shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ U("div", { ref: zt, className: "relative h-full", children: [
          /* @__PURE__ */ h(
            "input",
            {
              ...Rn,
              tabIndex: I ? 0 : -1,
              className: `${qr("sm")} h-full w-full`,
              style: de
            }
          ),
          En
        ] })
      }
    );
  const In = Tt ? St : 0, Rt = Tt ? Zn : 0;
  return v ? /* @__PURE__ */ h(
    "div",
    {
      ref: Ye,
      "data-picker-field": !0,
      className: `relative ${Tt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : pn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${C}`,
      style: Tt ? { padding: `${In}px ${Rt}px`, fontSize: Dt, ...M } : M,
      children: /* @__PURE__ */ h(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Wt,
          className: Tt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ U(
    "div",
    {
      ref: Ye,
      "data-picker-field": !0,
      className: `relative ${Tt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : pn ? "flex min-h-[1lh] w-full" : Qn ? "w-max max-w-[400px]" : "h-[1lh] w-full"} ${C}`,
      style: Tt ? { padding: `${In}px ${Rt}px`, fontSize: Dt, ...M } : Qn ? { minWidth: "100%", ...M } : M,
      onMouseDown: (N) => N.stopPropagation(),
      onContextMenu: (N) => {
        N.preventDefault(), N.stopPropagation();
      },
      onAuxClick: Ot,
      children: [
        Tt && g ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: g({ values: [...e], items: n, display: Wt, open: I, toggle: Ot }) }) : pn ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ U("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ h("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Cn || k}​` }),
            /* @__PURE__ */ h(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${Xe ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Cn || k
              }
            ),
            /* @__PURE__ */ h(
              "textarea",
              {
                ...Rn,
                rows: 1,
                className: "col-start-1 row-start-1 m-0 block h-full w-full resize-none overflow-hidden border-0 bg-transparent px-0 pt-0 pb-[1lh] text-transparent outline-none whitespace-pre-wrap break-words",
                style: {
                  caretColor: "#2563eb",
                  color: "transparent",
                  font: "inherit",
                  lineHeight: "inherit",
                  letterSpacing: "inherit"
                }
              }
            )
          ] })
        ) : Qn ? /* @__PURE__ */ h(
          "input",
          {
            ...Rn,
            placeholder: k,
            className: "block max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", minWidth: "100%", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ U(st, { children: [
          l === "chips" && !I ? /* @__PURE__ */ U("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((N) => /* @__PURE__ */ h(
              "span",
              {
                style: { padding: `${K.pickerField.badge.py}px ${K.pickerField.badge.px}px`, fontSize: K.pickerField.badge.fs },
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] text-[color:var(--ui-text)]",
                children: S(N)
              },
              N
            )),
            e.length === 0 && /* @__PURE__ */ h("span", { className: "italic text-[color:var(--ui-text-muted)]", children: k })
          ] }) : /* @__PURE__ */ h(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${Tt ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Xe ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Cn || k
            }
          ),
          /* @__PURE__ */ h(
            "input",
            {
              ...Rn,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: Tt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Rt, paddingRight: Rt + K.iconButton.icon + 2 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        Tt && /* @__PURE__ */ h(tr, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "pointer-events-none shrink-0 text-[color:var(--ui-text-faint)]" }),
        En
      ]
    }
  );
}
function Xl({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: o = 88,
  expandedWidth: s = 200,
  variant: l = "subtle",
  triggerCollapse: a = !1,
  iconWithLabel: d = !0,
  triggerReveal: g = !1,
  theme: f,
  active: u = !1,
  autoFocus: m = !1,
  onExpandedChange: b,
  stretch: x = !1,
  actions: y,
  leadingIcon: k,
  showClear: v = !0,
  onSubmit: T,
  onCancel: A,
  cancelOnEscape: _ = !1,
  cancelOnOutside: V = !1,
  className: oe = "",
  "aria-label": te
}) {
  const [p, D] = fe(m), C = $(p);
  C.current = p;
  const M = $(null), R = $(null), Q = $(null), { reveal: H } = ya(R), G = ut(), L = G.iconButton, re = Wi("sm"), ee = G.button.minimal.px + 1, ne = ce((Y) => {
    C.current !== Y && (C.current = Y, D(Y), b == null || b(Y));
  }, [b]), W = ce((Y = !1) => {
    var xe;
    ne(!1), (xe = R.current) == null || xe.blur(), Y && requestAnimationFrame(() => {
      var ke;
      return (ke = Q.current) == null ? void 0 : ke.focus({ preventScroll: !0 });
    });
  }, [ne]), E = ce(() => {
    const Y = R.current;
    if (!Y) return;
    Y.focus({ preventScroll: !0 });
    const xe = Y.value.length;
    Y.setSelectionRange(xe, xe), H();
  }, [H]), ae = ce(() => {
    C.current || ac(() => ne(!0)), E();
  }, [ne, E]);
  he(() => {
    m && !C.current && ne(!0);
  }, [m, ne]), Oe(() => {
    m && p && E();
  }, [m, p, E]), he(() => {
    var ke;
    if (!p) return;
    const Y = ((ke = M.current) == null ? void 0 : ke.ownerDocument) ?? document, xe = (_e) => {
      var Ie;
      const Te = _e.target;
      Te && ((Ie = M.current) != null && Ie.contains(Te) || (V && (A == null || A()), W()));
    };
    return Y.addEventListener("pointerdown", xe, !0), () => Y.removeEventListener("pointerdown", xe, !0);
  }, [p, W, V, A]);
  const ie = ce((Y) => {
    var ke;
    if (!p) return;
    const xe = Y.relatedTarget;
    xe && ((ke = M.current) != null && ke.contains(xe)) || (V && (A == null || A()), W());
  }, [p, W, V, A]), se = ce((Y) => {
    if (Y.key === "Enter") {
      if (Y.preventDefault(), tn(Y)) return;
      T == null || T(e), W(!0);
      return;
    }
    Y.key === "Escape" && (Y.preventDefault(), Y.stopPropagation(), _ ? A == null || A() : t(""), W(!0));
  }, [t, W, _, A, T, e]), Z = r === void 0 ? /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5" }) : r, Me = k === void 0 ? Z : k, le = 8 + (((y == null ? void 0 : y.length) || 0) + (v && e ? 1 : 0)) * (L.box + 2), De = (Y) => /* @__PURE__ */ h(
    "span",
    {
      style: { width: L.icon, height: L.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: Y
    }
  );
  return /* @__PURE__ */ h(
    ji,
    {
      expanded: p,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: M,
      shrink: !0,
      stretch: x,
      "data-morph-search": !0,
      "data-theme": f,
      "data-expanded": p ? "true" : "false",
      className: oe,
      onBlur: ie,
      trigger: /* @__PURE__ */ h(
        sr,
        {
          ref: Q,
          type: "button",
          variant: l,
          size: "minimal",
          theme: f,
          icon: Z,
          collapse: a,
          iconWithLabel: d,
          revealOnHover: g,
          active: u,
          keepLabelOnActive: !0,
          onClick: ae,
          className: `${a ? "w-auto" : "w-full"} ${x ? "justify-center" : "justify-start"} ${p ? "pointer-events-none" : ""}`,
          tabIndex: p ? -1 : 0,
          "aria-expanded": p,
          "aria-label": te || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ U(st, { children: [
        Me && /* @__PURE__ */ h(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ee, width: L.icon, height: L.icon },
            children: De(Me)
          }
        ),
        /* @__PURE__ */ h(
          "input",
          {
            ref: R,
            value: e,
            onChange: (Y) => t(Y.target.value),
            onKeyDown: se,
            placeholder: i,
            "aria-label": te || i,
            tabIndex: p ? 0 : -1,
            "data-morph-search-input": !0,
            style: { ...re, paddingLeft: Me ? ee + L.icon + 6 : 10, paddingRight: le },
            className: `${qr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ U("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          y == null ? void 0 : y.map((Y) => /* @__PURE__ */ h(
            _t,
            {
              "aria-label": Y.label,
              title: Y.label,
              tabIndex: p ? 0 : -1,
              onMouseDown: (xe) => xe.preventDefault(),
              onClick: () => {
                Y.onClick(e, { close: () => W(!0) }), Y.keepOpen || W(!0);
              },
              style: { width: L.box, height: L.box },
              className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
              "data-morph-search-action": Y.key,
              children: De(Y.icon)
            },
            Y.key
          )),
          v && e && /* @__PURE__ */ h(
            _t,
            {
              "aria-label": "Clear",
              tabIndex: p ? 0 : -1,
              onClick: () => {
                var Y;
                t(""), (Y = R.current) == null || Y.focus({ preventScroll: !0 });
              },
              style: { width: L.box, height: L.box },
              className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ h(lr, { size: L.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Uu({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ h(Gr, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: s = !0,
  clearOnCancel: l = !0,
  onChange: a,
  value: d,
  variant: g = "primary",
  triggerCollapse: f = !1,
  iconWithLabel: u = !0,
  ...m
}) {
  const b = (k) => {
    i == null || i(k), s && a("");
  }, x = () => {
    o == null || o(), l && a("");
  }, y = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ h(jr, { className: "w-3.5 h-3.5" }),
      onClick: b
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ h(lr, { className: "w-3.5 h-3.5" }),
      onClick: x
    }] : []
  ];
  return /* @__PURE__ */ h(
    Xl,
    {
      ...m,
      value: d,
      onChange: a,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: f,
      iconWithLabel: u,
      leadingIcon: n,
      actions: y,
      showClear: !1,
      variant: g,
      onSubmit: i ? b : void 0,
      onCancel: o ? x : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
const Ul = 28, Ql = 30, Zl = 12;
function Qu(e) {
  return e !== void 0 && Number.isFinite(e) && e > 0 ? Math.max(1, Math.floor(e)) : void 0;
}
function Zu({
  baseRowHeight: e = Ul,
  baseHeaderHeight: t = Ql,
  fontSize: n = Zl,
  baseFontSize: r,
  heightScale: i,
  minRowHeight: o,
  minHeaderHeight: s
} = {}) {
  const l = r !== void 0 && r > 0 ? n / r : 1, a = i !== void 0 && Number.isFinite(i) && i > 0 ? i : l, d = Math.max(1, Math.round(e * a)), g = Math.max(0, Math.round(t * a));
  return {
    scale: a,
    rowHeight: o !== void 0 ? Math.max(d, o) : d,
    headerHeight: s !== void 0 ? Math.max(g, s) : g
  };
}
function ar(e) {
  return `${e.rowKey}\0${e.colKey}`;
}
function wi(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e.rowKeys], r = e.columns.map((l) => ({ ...l })), i = e.locked, o = new Set(n), s = new Map(r.map((l) => [l.key, l]));
  return {
    revision: e.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(l, a) {
      const d = ar({ rowKey: l, colKey: a });
      if (t.has(d)) return t.get(d);
      const g = o.has(l) && s.has(a) ? e.readValue(l, a) : void 0;
      return t.set(d, g), g;
    }
  };
}
function On(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = ar(n);
    t.has(r) && t.delete(r), t.set(r, n);
  }
  return [...t.values()];
}
function Hs(e, t) {
  const n = (d, g, f) => ({
    rowKey: d.rowKey,
    colKey: d.colKey,
    rawValue: g,
    provenance: f
  });
  if (e.kind === "edit")
    return [n(e, e.rawValue, "edit")];
  if (e.kind === "clear")
    return On(e.cells.map((d) => n(d, "", "clear")));
  if (e.kind === "cut")
    return On(e.cells.map((d) => n(d, "", "cut")));
  if (e.kind === "fill")
    return On(e.cells.map((d) => n(d, e.rawValue, "fill")));
  if (e.kind === "relative")
    return On(e.entries.map((d) => n(d, d.rawValue, "relative")));
  if (e.values.length === 0) return [];
  const r = t.rowKeys.indexOf(e.start.rowKey), i = t.columns.findIndex((d) => d.key === e.start.colKey);
  if (r < 0 || i < 0) return [];
  const o = Math.max(...e.values.map((d) => d.length)), s = e.rows !== void 0 ? Math.max(0, Math.trunc(e.rows)) : e.values.length, l = e.cols !== void 0 ? Math.max(0, Math.trunc(e.cols)) : o;
  if (s === 0 || l === 0) return [];
  const a = [];
  for (let d = 0; d < s; d++) {
    const g = r + d;
    if (g >= t.rowKeys.length) continue;
    const f = e.values[d % e.values.length] ?? [], u = f.length || 1;
    for (let m = 0; m < l; m++) {
      const b = i + m, x = t.columns[b];
      x && a.push({
        rowKey: t.rowKeys[g],
        colKey: x.key,
        rawValue: f[m % u] ?? "",
        provenance: "paste"
      });
    }
  }
  return On(a);
}
function Jl(e) {
  const t = e.drafts.map((s) => s.target), n = t.filter((s) => s.status === "valid"), r = t.filter((s) => s.status === "invalid"), i = t.filter((s) => s.status === "protected"), o = e.batchError === null && r.length === 0 && n.length > 0;
  return {
    kind: e.kind,
    revision: e.revision,
    targets: t,
    validTargets: n,
    invalidTargets: r,
    protectedTargets: i,
    diagnostics: e.diagnostics,
    batchError: e.batchError,
    ok: o
  };
}
function zs(e, t, n, r, i = (o) => t.readValue(o.rowKey, o.colKey)) {
  const o = new Set(t.rowKeys), s = new Map(t.columns.map((u) => [u.key, u])), l = { kind: r, revision: t.revision, drafts: [], batchError: null, diagnostics: [] }, a = On(e);
  for (const u of a) {
    const m = ar(u), b = i(u), x = s.get(u.colKey), y = {
      rowKey: u.rowKey,
      colKey: u.colKey,
      key: m,
      rawValue: u.rawValue,
      provenance: u.provenance,
      baseline: b,
      status: "valid"
    };
    if (!o.has(u.rowKey) || !x) {
      const T = "Cell is no longer present.";
      l.drafts.push({
        target: { ...y, status: "invalid", code: "missing-target", message: T }
      }), l.diagnostics.push({ rowKey: u.rowKey, colKey: u.colKey, code: "missing-target", message: T, rawValue: u.rawValue });
      continue;
    }
    if (t.locked) {
      l.drafts.push({
        target: { ...y, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (x.editable === !1) {
      l.drafts.push({
        target: { ...y, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (n.canEdit) {
      let T;
      try {
        T = n.canEdit(u, t);
      } catch {
        T = !1;
      }
      if (!(typeof T == "boolean" ? T : T.allowed)) {
        const _ = typeof T == "boolean" ? "protected" : T.code ?? "protected", V = typeof T == "boolean" ? "This cell is protected." : T.message ?? "This cell is protected.";
        l.drafts.push({ target: { ...y, status: "protected", code: _, message: V } });
        continue;
      }
    }
    const k = {
      rowKey: u.rowKey,
      colKey: u.colKey,
      rawValue: u.rawValue,
      provenance: u.provenance,
      baseline: b,
      snapshot: t
    }, v = n.parse ? n.parse(u.rawValue, k) : { ok: !0, value: u.rawValue };
    if (!v.ok) {
      const T = v.code ?? "invalid-value";
      l.drafts.push({
        target: { ...y, status: "invalid", code: T, message: v.error }
      }), l.diagnostics.push({ rowKey: u.rowKey, colKey: u.colKey, code: T, message: v.error, rawValue: u.rawValue });
      continue;
    }
    l.drafts.push({
      target: { ...y, status: "valid", value: v.value },
      parsedEntry: { ...k, value: v.value }
    });
  }
  const d = l.drafts.flatMap((u) => u.parsedEntry ? [u.parsedEntry] : []);
  if (n.validateBatch && d.length > 0) {
    let u;
    try {
      u = n.validateBatch(d, { snapshot: t, kind: r });
    } catch (m) {
      u = { ok: !1, message: m instanceof Error ? m.message : String(m) };
    }
    if (u && !u.ok) {
      const m = u.issues ?? [];
      let b = !1;
      for (const x of m) {
        const y = x.rowKey ?? null, k = x.colKey ?? null, v = y !== null && k !== null ? l.drafts.find((T) => T.parsedEntry && T.target.rowKey === y && T.target.colKey === k) : void 0;
        if (v && v.parsedEntry) {
          b = !0;
          const T = x.code ?? "rejected";
          v.target.status = "invalid", v.target.code = T, v.target.message = x.message, v.parsedEntry = void 0, l.diagnostics.push({
            rowKey: v.target.rowKey,
            colKey: v.target.colKey,
            code: T,
            message: x.message,
            rawValue: v.target.rawValue
          });
        } else
          l.batchError = u.message ?? x.message;
      }
      !b && !u.message && m.length === 0 ? l.batchError = "Edit operation rejected." : !b && u.message && (l.batchError = u.message);
    }
  }
  const g = Jl(l), f = l.drafts.flatMap((u) => u.parsedEntry ? [u.parsedEntry] : []);
  return n.preview && f.length > 0 && g.batchError === null && (g.preview = n.preview(g, f)), g;
}
function eu(e, t, n = {}) {
  const r = wi(t), i = Hs(e, r);
  return zs(i, r, n, e.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function Ks(e) {
  return {
    revision: e.revision,
    kind: e.kind,
    protectedSkipped: e.protectedTargets.length,
    entries: e.validTargets.map((t) => ({
      rowKey: t.rowKey,
      colKey: t.colKey,
      rawValue: t.rawValue,
      value: t.value,
      baseline: t.baseline,
      provenance: t.provenance
    }))
  };
}
function Ju(e, t, n) {
  var i;
  const r = eu(e, t, n);
  return r.ok ? (n.commit(Ks(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function fi(e, t) {
  return {
    kind: t,
    revision: e,
    targets: [],
    validTargets: [],
    invalidTargets: [],
    protectedTargets: [],
    diagnostics: [],
    batchError: null,
    ok: !1
  };
}
function tu(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function nu(e, t) {
  let n = wi(e);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, s = [], l = !1, a;
  const d = () => r.size === 0 ? fi(n.revision, o ?? "edit") : zs(
    [...r.values()],
    n,
    t,
    o ?? "edit",
    (y) => n.readValue(y.rowKey, y.colKey)
  ), g = (y) => {
    const k = [];
    for (const v of y.targets)
      v.status !== "protected" && k.push(v.key);
    return k;
  }, f = (y) => {
    var v;
    const k = g(y);
    return tu(k, s) ? s : (s = k, (v = t.onDirtyChange) == null || v.call(t, [...k]), k);
  }, u = () => {
    for (const y of [...i]) y();
  }, m = (y) => {
    a = { ...a, ...y };
  }, b = (y = a.status, k = a.conflict) => {
    const v = d(), T = f(v);
    return m({ plan: v, status: y, conflict: k, revision: n.revision, dirtyKeys: [...T] }), u(), v;
  };
  a = {
    status: "editing",
    revision: n.revision,
    plan: fi(n.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const x = (y) => ({
    ok: !1,
    reason: y,
    plan: a.plan,
    ...a.plan.batchError ? { error: a.plan.batchError } : {}
  });
  return {
    getState: () => a,
    subscribe(y) {
      return i.add(y), () => {
        i.delete(y);
      };
    },
    stage(y) {
      if (a.status === "committed" || a.status === "cancelled")
        throw new Error("Edit session is finished.");
      const k = Hs(y, n);
      for (const v of k) {
        const T = ar(v);
        r.has(T) && r.delete(T), r.set(T, v);
      }
      return o = o === null || o === y.kind ? y.kind : "mixed", b();
    },
    remove(y) {
      return a.status === "committed" || a.status === "cancelled" || !r.delete(ar(y)) ? !1 : (b(), !0);
    },
    refresh(y) {
      return a.status === "committed" || a.status === "cancelled" ? a.plan : (n = wi(y), b("editing", null));
    },
    confirm(y) {
      var R, Q;
      if (l)
        return { ok: !1, reason: "busy", plan: a.plan };
      if (a.status === "committed")
        return { ok: !1, reason: "duplicate", plan: a.plan };
      if (a.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: a.plan };
      const k = a.plan;
      if (k.invalidTargets.length > 0 || k.batchError !== null) return x("invalid");
      if (k.validTargets.length === 0) return x("empty");
      const v = k.validTargets.map((H) => ({ rowKey: H.rowKey, colKey: H.colKey })), T = (H, G, L = v, re) => ({
        kind: H,
        message: G,
        targets: L,
        expectedRevision: n.revision,
        ...re !== void 0 ? { actualRevision: re } : {}
      });
      let A, _ = !1;
      try {
        A = y ?? ((R = t.getSnapshot) == null ? void 0 : R.call(t));
      } catch {
        _ = !0;
      }
      if (!A) {
        const H = T(
          "unavailable",
          _ ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), G = a.status === "stale" && a.conflict ? a.conflict : H;
        return a = { ...a, status: "stale", conflict: G }, u(), { ok: !1, reason: "conflict", conflict: G, plan: k };
      }
      const V = new Set(A.rowKeys), oe = new Map(A.columns.map((H) => [H.key, H]));
      if (A.locked) {
        const H = T("locked", "This version is locked.", v, A.revision);
        return a = { ...a, status: "stale", conflict: H }, u(), { ok: !1, reason: "conflict", conflict: H, plan: k };
      }
      const te = [], p = [], D = [];
      for (const H of k.validTargets) {
        const G = { rowKey: H.rowKey, colKey: H.colKey }, L = oe.get(H.colKey);
        if (!V.has(H.rowKey) || !L) {
          te.push(G);
          continue;
        }
        if (L.editable === !1) {
          p.push(G);
          continue;
        }
        if (t.canEdit) {
          let ee;
          try {
            ee = t.canEdit(G, A);
          } catch {
            ee = !1;
          }
          if (!(typeof ee == "boolean" ? ee : ee.allowed)) {
            p.push(G);
            continue;
          }
        }
        const re = A.readValue(H.rowKey, H.colKey);
        Object.is(re, H.baseline) || D.push(G);
      }
      let C = null;
      if (te.length > 0 ? C = T("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", te, A.revision) : p.length > 0 ? C = T("permission", "Some target cells are no longer editable.", p, A.revision) : D.length > 0 ? C = T("baseline", "The underlying values changed since this edit began.", D, A.revision) : A.revision !== n.revision && (C = T("revision", "The grid changed since this edit began. Review the refreshed draft.", v, A.revision)), C)
        return a = { ...a, status: "stale", conflict: C }, u(), { ok: !1, reason: "conflict", conflict: C, plan: k };
      const M = Ks(k);
      l = !0;
      try {
        t.commit(M);
      } catch (H) {
        l = !1;
        const G = H instanceof Error ? H.message : String(H);
        return a = { ...a, error: G }, u(), { ok: !1, reason: "commit-failed", error: G, plan: k };
      }
      return l = !1, s = [], (Q = t.onDirtyChange) == null || Q.call(t, []), a = {
        ...a,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, u(), { ok: !0, batch: M, plan: k };
    },
    cancel() {
      var k;
      if (a.status === "committed" || a.status === "cancelled") return;
      r.clear(), o = null;
      const y = s.length > 0;
      s = [], y && ((k = t.onDirtyChange) == null || k.call(t, [])), a = {
        status: "cancelled",
        revision: n.revision,
        plan: fi(n.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, u();
    }
  };
}
function ed(e) {
  const t = e.columns.map((p) => ({ ...p })), n = new Map(t.map((p) => [p.key, p])), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  let a = 0, d = !1;
  const g = (p, D) => {
    var C;
    return ((C = e.getRowKey) == null ? void 0 : C.call(e, p, D)) ?? p.key ?? String(D);
  }, f = () => {
    var D;
    const p = e.getRows();
    return {
      rows: p,
      rowKeys: p.map((C, M) => g(C, M)),
      columns: t,
      locked: !!((D = e.isLocked) != null && D.call(e))
    };
  }, u = () => {
    var p;
    if (!d) {
      for (const D of [...s]) D();
      (p = e.onChange) == null || p.call(e);
    }
  }, m = () => {
    if (!e.onDirtyChange) return;
    const p = [];
    for (const D of l.values()) p.push(...D);
    e.onDirtyChange(p);
  }, b = (p, D) => e.validate ? fc(e.validate(p, D), p) : { ok: !0, errors: {}, messages: [], value: p }, x = (p, D, C) => {
    const M = n.get(p);
    if (!M || M.editable === !1) return !1;
    if (!e.cellAccess) return !0;
    const R = e.cellAccess({ colKey: p, values: D }, C);
    return typeof R == "boolean" ? R : R.allowed;
  }, y = (p, D) => t.filter((C) => C.editable !== !1 && x(C.key, p, D)).map((C) => C.key), k = (p, D) => {
    var R;
    if (e.draftLabel) return e.draftLabel(p, D);
    const C = (R = t[0]) == null ? void 0 : R.key;
    return (C ? String(p[C] ?? "").trim() : "") || `Draft ${D + 1}`;
  }, v = (p, D = f()) => {
    var G;
    const C = D.rows.map((L, re) => ({
      key: D.rowKeys[re],
      row: L
    })), M = /* @__PURE__ */ new Map(), R = [];
    for (const L of C)
      L.key !== p.key && (M.set(L.key, L.row), R.push(L.key));
    M.set(p.key, p.baselineValues), R.push(p.key);
    const Q = t.map((L) => ({ key: L.key, editable: L.editable !== !1 }));
    return {
      revision: ((G = e.getRevision) == null ? void 0 : G.call(e, D, p.key, p.baselineValues)) ?? (() => {
        const L = [`locked:${D.locked ? "1" : "0"}`];
        for (const re of Q) L.push(`c:${re.key}:${re.editable ? "1" : "0"}`);
        for (const re of R) {
          L.push(`r:${re}`);
          const ee = M.get(re);
          for (const ne of Q) L.push(`${(ee == null ? void 0 : ee[ne.key]) ?? ""}`);
        }
        return dc(L);
      })(),
      rowKeys: R,
      columns: Q,
      locked: D.locked,
      readValue(L, re) {
        var ee;
        return (ee = M.get(L)) == null ? void 0 : ee[re];
      }
    };
  }, T = (p, D = f()) => {
    if (!D.rowKeys.includes(p.key)) return null;
    const C = p.session.getState();
    return {
      kind: "revision",
      message: "A live row now uses this draft key. Discard this draft and create a new one.",
      targets: C.plan.targets.map((M) => ({ rowKey: M.rowKey, colKey: M.colKey })),
      expectedRevision: C.revision
    };
  }, A = (p, D) => {
    const C = { ...p };
    for (const M of D)
      C[M.colKey] = typeof M.value == "string" ? M.value : String(M.rawValue ?? "");
    return C;
  }, _ = (p, D, C) => {
    var H;
    const M = ((H = e.createValues) == null ? void 0 : H.call(e, { columns: t })) ?? Object.fromEntries(t.map((G) => [G.key, ""])), R = {
      key: p,
      sequence: D,
      baselineValues: { ...M },
      currentValues: { ...M },
      insertAfterKey: C,
      touched: /* @__PURE__ */ new Set(),
      attempted: !1,
      session: null,
      createdKey: null
    }, Q = nu(v(R), {
      getSnapshot: () => v(R),
      canEdit(G, L) {
        if (G.rowKey !== R.key) return { allowed: !1, code: "missing-target", message: "Draft row is no longer present." };
        if (L.locked) return { allowed: !1, code: "version-locked", message: "This version is locked." };
        const re = n.get(G.colKey);
        if (!re || re.editable === !1) return { allowed: !1, code: "column-readonly", message: "This column is protected." };
        if (!e.cellAccess) return !0;
        const ee = f(), ne = e.cellAccess({ colKey: G.colKey, values: R.currentValues }, ee);
        return ne;
      },
      validateBatch(G) {
        const L = f(), re = A(R.baselineValues, G), ee = b(re, L);
        if (ee.ok) return { ok: !0 };
        const ne = Object.entries(ee.errors).map(([W, E]) => ({
          rowKey: R.key,
          colKey: W,
          code: "pending-draft-invalid",
          message: E
        }));
        return {
          ok: !1,
          message: ee.messages[0],
          ...ne.length > 0 ? { issues: ne } : {}
        };
      },
      commit(G) {
        const L = { ...R.baselineValues };
        for (const W of G.entries) {
          if (W.rowKey !== R.key) continue;
          const E = W.rawValue;
          L[W.colKey] = typeof E == "string" ? E : String(E ?? "");
        }
        const re = f(), ee = b(L, re);
        if (!ee.ok || ee.value === void 0)
          throw new Error(ee.messages[0] || "Enter the draft row details.");
        const ne = e.commit({
          draftKey: R.key,
          values: { ...L },
          value: ee.value,
          insertAfterKey: R.insertAfterKey
        });
        R.createdKey = typeof ne == "string" ? ne : null, R.committedValue = ee.value, R.committedValues = { ...L }, R.committedBatch = G, i.set(R.key, R.createdKey), o.set(R.key, {
          value: ee.value,
          values: { ...L },
          batch: G
        });
      },
      onDirtyChange(G) {
        l.set(R.key, G), m(), u();
      }
    });
    return R.session = Q, R;
  }, V = (p, D) => {
    const C = f(), M = { ...p.currentValues }, R = b(M, C), Q = p.session.getState(), H = {};
    for (const [re, ee] of Object.entries(R.errors))
      (p.attempted || p.touched.has(re)) && (H[re] = ee);
    const G = y(M, C), L = p.touched.size > 0 || Object.keys(M).some((re) => M[re] !== p.baselineValues[re]);
    return {
      key: p.key,
      values: M,
      baselineValues: { ...p.baselineValues },
      insertAfterKey: p.insertAfterKey,
      touched: [...p.touched],
      attempted: p.attempted,
      validation: R,
      visibleErrors: H,
      conflict: T(p, C) ?? Q.conflict,
      error: Q.error,
      status: Q.status,
      dirty: L,
      label: k(M, D),
      editableColKeys: G,
      firstEditableColKey: G[0] ?? null
    };
  }, oe = (p) => r.get(p);
  return {
    columns: t,
    createDraft(p) {
      var G;
      if (d || f().locked) return null;
      if (!e.allowMultiple && r.size > 0) return r.keys().next().value ?? null;
      a += 1;
      const D = ((G = e.createDraftKey) == null ? void 0 : G.call(e, a)) ?? `draft:row:${a}`, C = f(), M = /* @__PURE__ */ new Set([
        ...C.rowKeys,
        ...r.keys(),
        ...i.keys()
      ]);
      for (const L of i.values()) L && M.add(L);
      let R = D, Q = 1;
      for (; M.has(R); )
        Q += 1, R = `${D}:${Q}`;
      const H = _(R, a, (p == null ? void 0 : p.insertAfterKey) ?? null);
      return r.set(R, H), u(), R;
    },
    stageEdit(p, D, C) {
      const M = oe(p);
      if (!M || !n.has(D)) return null;
      const R = M.session.getState().status;
      if (R === "committed" || R === "cancelled") return null;
      const Q = f();
      !Q.locked && x(D, M.currentValues, Q) && (M.currentValues[D] = C, M.touched.add(D));
      const H = M.session.stage({ kind: "edit", rowKey: p, colKey: D, rawValue: C });
      return u(), H;
    },
    stageEdits(p, D, C = "paste") {
      var ne;
      const M = oe(p);
      if (!M) return null;
      const R = M.session.getState().status;
      if (R === "committed" || R === "cancelled") return null;
      const Q = [], H = f();
      for (const W of D)
        n.has(W.colKey) && (!H.locked && x(W.colKey, M.currentValues, H) && (M.currentValues[W.colKey] = W.rawValue, M.touched.add(W.colKey)), Q.push({ rowKey: p, colKey: W.colKey, rawValue: W.rawValue }));
      if (Q.length === 0) return M.session.getState().plan;
      const G = ((ne = Q[0]) == null ? void 0 : ne.rawValue) ?? "", L = Q.every((W) => W.rawValue === G), re = C === "fill" && L ? { kind: "fill", cells: Q.map((W) => ({ rowKey: W.rowKey, colKey: W.colKey })), rawValue: G } : { kind: "relative", entries: Q }, ee = M.session.stage(re);
      return u(), ee;
    },
    removeEdit(p, D) {
      const C = oe(p);
      return !C || !C.session.remove({ rowKey: p, colKey: D }) ? !1 : (Object.prototype.hasOwnProperty.call(C.baselineValues, D) ? C.currentValues[D] = C.baselineValues[D] : delete C.currentValues[D], C.touched.delete(D), u(), !0);
    },
    confirm(p) {
      const D = oe(p);
      if (!D)
        return {
          ok: !1,
          draftKey: p,
          reason: "missing-draft",
          plan: { kind: "edit", revision: "", targets: [], validTargets: [], invalidTargets: [], protectedTargets: [], diagnostics: [], batchError: null, ok: !1 }
        };
      const C = f(), M = T(D, C);
      if (M) {
        D.attempted = !0;
        const G = D.session.getState();
        return u(), {
          ok: !1,
          draftKey: p,
          reason: "conflict",
          plan: G.plan,
          conflict: M
        };
      }
      const R = D.session.confirm(v(D, C));
      if (!R.ok) {
        D.attempted = !0, u();
        const G = R;
        return {
          ok: !1,
          draftKey: p,
          reason: G.reason,
          plan: G.plan,
          ...G.conflict ? { conflict: G.conflict } : {},
          ...G.error ? { error: G.error } : {}
        };
      }
      const Q = o.get(p), H = D.createdKey;
      return r.delete(p), l.delete(p), m(), u(), {
        ok: !0,
        draftKey: p,
        rowKey: H,
        value: (Q == null ? void 0 : Q.value) ?? void 0,
        values: (Q == null ? void 0 : Q.values) ?? { ...D.currentValues },
        batch: (Q == null ? void 0 : Q.batch) ?? R.batch,
        plan: R.plan
      };
    },
    refresh(p) {
      const D = oe(p);
      if (!D) return null;
      const C = D.session.refresh(v(D));
      return D.attempted = !1, u(), C;
    },
    discard(p) {
      const D = oe(p);
      return D ? (D.session.cancel(), r.delete(p), l.delete(p), m(), u(), !0) : !1;
    },
    discardAll() {
      for (const p of r.values()) p.session.cancel();
      r.clear(), l.clear(), m(), u();
    },
    getDrafts() {
      return [...r.values()].map((p, D) => V(p, D));
    },
    getDraft(p) {
      const D = oe(p);
      if (!D) return null;
      const C = [...r.keys()].indexOf(p);
      return V(D, C);
    },
    getDisplayRows(p) {
      const D = p ?? e.getRows();
      return uc({
        rows: D,
        ...e.getRowKey ? { getRowKey: e.getRowKey } : {},
        drafts: [...r.values()].map((C) => ({
          key: C.key,
          values: { ...C.currentValues },
          insertAfterKey: C.insertAfterKey
        }))
      });
    },
    hasDirtyDrafts() {
      return [...r.values()].some((p) => p.touched.size > 0 || Object.keys(p.currentValues).some((C) => p.currentValues[C] !== p.baselineValues[C]) || p.session.getState().dirtyKeys.length > 0);
    },
    getDirtyKeys() {
      const p = [];
      for (const D of r.values()) p.push(...D.session.getState().dirtyKeys);
      return p;
    },
    getCreatedKey(p) {
      return i.get(p) ?? null;
    },
    isDraftKey(p) {
      return r.has(p);
    },
    subscribe(p) {
      return s.add(p), () => {
        s.delete(p);
      };
    },
    dispose() {
      if (!d) {
        for (const p of r.values()) p.session.cancel();
        r.clear(), l.clear(), s.clear(), d = !0, m();
      }
    }
  };
}
const ru = 8, iu = 6, Mr = "flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5", Mo = 'button, a[href], input:not([type="hidden"]), select, textarea, [role="button"], [data-picker-field]';
function Lo(e) {
  return e ? Array.from(e.querySelectorAll(Mo)).filter((t) => {
    var r;
    const n = (r = t.parentElement) == null ? void 0 : r.closest(Mo);
    return !n || !e.contains(n);
  }) : [];
}
const td = ({
  header: e,
  footer: t,
  tableOutline: n,
  themeOverrides: r,
  className: i = "",
  testId: o,
  children: s
}) => {
  const l = (e == null ? void 0 : e.start) != null || (e == null ? void 0 : e.end) != null, a = (t == null ? void 0 : t.start) != null || (t == null ? void 0 : t.end) != null, d = un(), { glide: g } = ur(), f = { padding: g.sectionPad, columnGap: g.sectionGap }, u = (d == null ? void 0 : d.mode) ?? "light", m = hc({ mode: u, accent: (d == null ? void 0 : d.accent) ?? "zinc", overrides: r }), b = gc(m.header.bgHeader) ?? u === "dark" ? "dark" : "light", x = d ? {
    "data-mode": b,
    "data-accent": d.accent,
    "data-surface": d.surface,
    "data-context": d.context
  } : { "data-mode": b }, y = n === null ? null : {
    color: (n == null ? void 0 : n.color) ?? "var(--ui-border)",
    width: (n == null ? void 0 : n.width) ?? 1,
    radius: (n == null ? void 0 : n.radius) ?? ru,
    style: (n == null ? void 0 : n.style) ?? "solid"
  }, k = (y == null ? void 0 : y.radius) ?? 0, v = (y == null ? void 0 : y.width) ?? 0, T = k, A = y ? v + iu : 0, _ = Math.max(0, T - A), V = {
    ...mc(m.header, m.accentColor),
    "--glide-table-radius": `${k}px`,
    "--glide-table-stroke": `${v}px`,
    "--glide-table-outer-radius": `${T}px`,
    "--glide-table-slot-inset": `${A}px`,
    "--glide-table-control-radius": `${_}px`,
    boxSizing: "border-box",
    borderStyle: (y == null ? void 0 : y.style) ?? "solid",
    borderWidth: y ? v : 0,
    borderColor: (y == null ? void 0 : y.color) ?? "transparent",
    borderRadius: k,
    /* Solid frames back the border-box (including rounded AA corners) with
       the stroke tone, so no page/panel seam appears between border + child. */
    backgroundColor: y && y.style === "solid" ? y.color : "var(--ui-panel-bg)"
  }, oe = $(null), te = $(null);
  return Oe(() => {
    const p = Lo(oe.current)[0] ?? null, D = Lo(te.current), C = D[D.length - 1] ?? null;
    return p && (p.style.borderBottomLeftRadius = "var(--glide-table-control-radius)"), C && (C.style.borderBottomRightRadius = "var(--glide-table-control-radius)"), () => {
      p && (p.style.borderBottomLeftRadius = ""), C && (C.style.borderBottomRightRadius = "");
    };
  }, [t]), /* @__PURE__ */ U(
    "div",
    {
      className: `relative overflow-hidden bg-[var(--ui-panel-bg)] ${i}`,
      style: V,
      ...o ? { "data-testid": o } : {},
      children: [
        l && /* @__PURE__ */ U(
          "div",
          {
            ...x,
            "data-glide-table-section-band": "header",
            style: f,
            className: "flex flex-wrap items-center gap-y-1.5 border-b border-[color:var(--ui-border)] bg-[var(--glide-header-bg)] text-[color:var(--glide-header-fg)]",
            children: [
              (e == null ? void 0 : e.start) != null && /* @__PURE__ */ h("div", { className: Mr, children: e.start }),
              (e == null ? void 0 : e.end) != null && /* @__PURE__ */ h("div", { className: `ml-auto justify-end ${Mr}`, children: e.end })
            ]
          }
        ),
        s,
        a && /* @__PURE__ */ U(
          "div",
          {
            "data-glide-table-section-band": "footer",
            style: f,
            className: "flex flex-wrap items-center gap-y-1.5 border-t border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)]",
            children: [
              (t == null ? void 0 : t.start) != null && /* @__PURE__ */ h("div", { ref: oe, className: Mr, children: t.start }),
              (t == null ? void 0 : t.end) != null && /* @__PURE__ */ h("div", { ref: te, className: `ml-auto justify-end ${Mr}`, children: t.end })
            ]
          }
        )
      ]
    }
  );
}, nd = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: i,
  id: o,
  buttonRef: s,
  className: l = ""
}) => {
  const { box: a, icon: d } = kc();
  return /* @__PURE__ */ h(
    "button",
    {
      ref: s,
      id: o,
      type: "button",
      "aria-expanded": e,
      "aria-controls": e ? t : void 0,
      "aria-label": `${e ? "Collapse" : "Expand"} ${n}`,
      "data-row-disclosure": "",
      "data-testid": i,
      onClick: (g) => {
        g.stopPropagation(), r();
      },
      style: { width: a, height: a },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${l}`,
      children: e ? /* @__PURE__ */ h(tr, { width: d, height: d, "aria-hidden": "true" }) : /* @__PURE__ */ h(hi, { width: d, height: d, "aria-hidden": "true" })
    }
  );
};
export {
  kc as $,
  Tl as A,
  Nl as B,
  zu as C,
  td as D,
  ed as E,
  Sl as F,
  Ul as G,
  El as H,
  Tu as I,
  Cl as J,
  kl as K,
  Ls as L,
  pu as M,
  Xt as N,
  Ur as O,
  Xu as P,
  gr as Q,
  nd as R,
  Yn as S,
  _t as T,
  Xn as U,
  Li as V,
  hr as W,
  Wi as X,
  zo as Y,
  tn as Z,
  qr as _,
  ur as a,
  Ma as a$,
  il as a0,
  Aa as a1,
  Bl as a2,
  ut as a3,
  ya as a4,
  Wc as a5,
  nn as a6,
  Xr as a7,
  gs as a8,
  _o as a9,
  Di as aA,
  fl as aB,
  gl as aC,
  sr as aD,
  Hu as aE,
  ml as aF,
  Ts as aG,
  Ou as aH,
  Na as aI,
  Fi as aJ,
  Xc as aK,
  Eu as aL,
  Ai as aM,
  Ns as aN,
  ks as aO,
  Br as aP,
  bu as aQ,
  _r as aR,
  ws as aS,
  Ss as aT,
  Ki as aU,
  Fu as aV,
  Lu as aW,
  Pu as aX,
  Nn as aY,
  Ks as aZ,
  zl as a_,
  yu as aa,
  vu as ab,
  lo as ac,
  $a as ad,
  Wn as ae,
  ms as af,
  kt as ag,
  Yt as ah,
  ln as ai,
  Mn as aj,
  Iu as ak,
  $u as al,
  Bc as am,
  xs as an,
  wc as ao,
  is as ap,
  Ru as aq,
  Ya as ar,
  Cu as as,
  Oi as at,
  Qr as au,
  An as av,
  Jr as aw,
  dl as ax,
  pr as ay,
  zi as az,
  wn as b,
  Ds as b$,
  Pl as b0,
  Hc as b1,
  Yc as b2,
  mu as b3,
  Lr as b4,
  vc as b5,
  Ju as b6,
  Il as b7,
  Ka as b8,
  nu as b9,
  Fs as bA,
  Vl as bB,
  eu as bC,
  Gc as bD,
  jc as bE,
  ku as bF,
  Fc as bG,
  Yr as bH,
  bc as bI,
  $n as bJ,
  No as bK,
  Rl as bL,
  ss as bM,
  Ea as bN,
  vn as bO,
  Is as bP,
  hu as bQ,
  bo as bR,
  yc as bS,
  ao as bT,
  za as bU,
  Gl as bV,
  sl as bW,
  Ei as bX,
  gu as bY,
  Mu as bZ,
  Au as b_,
  ar as ba,
  Ao as bb,
  Ca as bc,
  Fo as bd,
  va as be,
  wo as bf,
  jl as bg,
  Ho as bh,
  ca as bi,
  Du as bj,
  bi as bk,
  zc as bl,
  Hl as bm,
  ua as bn,
  ps as bo,
  Zo as bp,
  Hs as bq,
  Ht as br,
  xu as bs,
  qn as bt,
  $i as bu,
  Lc as bv,
  wu as bw,
  Fl as bx,
  ql as by,
  bn as bz,
  Xl as c,
  cl as c0,
  Bi as c1,
  al as c2,
  ys as c3,
  bs as c4,
  Ba as c5,
  Sa as c6,
  Uu as d,
  Ql as e,
  Zl as f,
  Zu as g,
  Wu as h,
  qu as i,
  Ms as j,
  Vu as k,
  Su as l,
  Yu as m,
  Ni as n,
  Gu as o,
  ju as p,
  Ku as q,
  Bu as r,
  xl as s,
  _u as t,
  un as u,
  Nu as v,
  Qu as w,
  bl as x,
  yl as y,
  vl as z
};
