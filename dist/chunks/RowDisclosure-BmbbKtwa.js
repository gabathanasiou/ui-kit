"use client";
var Ys = Object.defineProperty;
var Xs = (e, t, n) => t in e ? Ys(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var $r = (e, t, n) => Xs(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as h, jsxs as U, Fragment as st } from "react/jsx-runtime";
import Vt, { useState as he, useEffect as fe, useMemo as je, useContext as Ut, createContext as Qt, useRef as $, useLayoutEffect as Ve, useCallback as ce, useSyncExternalStore as Us, useId as ki, useImperativeHandle as Qs } from "react";
import * as gt from "@radix-ui/react-dropdown-menu";
import { o as Gn, b as Ro, m as Wr, d as Lr, k as Zs } from "./glide-overlay-DGIzhI9Y.js";
import { Minus as Js, Check as jr, Search as Rr, X as ur, Pencil as ec, CopyPlus as tc, Trash2 as oo, RotateCcw as nc, Plus as Gr, ChevronRight as hi, ChevronLeft as rc, ChevronDown as nr, Info as ic, Anchor as oc } from "lucide-react";
import { createPortal as xi, flushSync as sc } from "react-dom";
import { computePosition as Ir, offset as Fr, flip as Hr, shift as zr, size as Io, platform as so, autoUpdate as cc, arrow as co } from "@floating-ui/react-dom";
import { z as ac, F as lc, B as uc, H as dc, x as fc, v as hc } from "./roles-CVhqGQUB.js";
const gc = typeof window < "u", $t = gc && window.matchMedia("(pointer: coarse)").matches;
let Si = 0.5;
const ir = /* @__PURE__ */ new Set();
function lu(e) {
  Si = Math.max(0, Math.min(1, e)), ir.forEach((t) => t());
}
function Fo() {
  return Si;
}
function mc(e) {
  return ir.add(e), () => {
    ir.delete(e);
  };
}
function Ho(e, t) {
  return e && t > 0;
}
function Ei() {
  const [, e] = he(0);
  return fe(() => {
    const t = () => e((n) => n + 1);
    return ir.add(t), () => {
      ir.delete(t);
    };
  }, []), Si;
}
function Pr(e, t, n) {
  return $t ? Math.round(e + (t - e) * n) : e;
}
function uu(e, t) {
  const n = Ei();
  return $t && n > 0 ? {
    padding: `${Pr(e.py, t.py, n)}px ${Pr(e.px, t.px, n)}px`,
    fontSize: `${Pr(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
const zo = "max(16px, 1rem)";
function Ko(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0;
}
function Oo(e, t, n, r) {
  const i = r && !Ho(n, t), s = (f, u) => ({
    px: e(f.px, u.px),
    py: e(f.py, u.py),
    fs: e(f.fs, u.fs),
    lineHeight: e(f.lineHeight, u.lineHeight)
  }), o = (f, u) => ({
    px: e(f.px, u.px),
    py: e(f.py, u.py),
    fs: e(f.fs, u.fs)
  }), l = e(24, 36), a = e(20, 36), d = e(28, 40), g = e(24, 40);
  return {
    scale: t,
    coarse: n,
    compact: i,
    input: {
      md: s(
        i ? { px: 10, py: 5, fs: 12, lineHeight: 16 } : { px: 12, py: 6, fs: 12, lineHeight: 16 },
        { px: 16, py: 9, fs: 14, lineHeight: 20 }
      ),
      sm: s(
        i ? { px: 6, py: 4, fs: 11, lineHeight: 15 } : { px: 8, py: 6, fs: 12, lineHeight: 16 },
        { px: 12, py: 8, fs: 14, lineHeight: 20 }
      )
    },
    button: {
      subtle: o(i ? { px: 8, py: 4, fs: 11 } : { px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }),
      primary: o(i ? { px: 10, py: 4, fs: 11 } : { px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }),
      tab: o(i ? { px: 10, py: 4, fs: 11 } : { px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }),
      minimal: s(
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
    modalFooter: o(
      i ? { px: 18, py: 6, fs: 11 } : { px: 24, py: 8, fs: 12 },
      { px: 28, py: 10, fs: 14 }
    ),
    menu: {
      row: s(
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
      input: s(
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
function Bo(e, t, n) {
  if (typeof e == "number") {
    n[`${Ci}${t}`] = `${e}px`;
    return;
  }
  if (!(!e || typeof e != "object"))
    for (const [r, i] of Object.entries(e))
      r === "scale" || r === "coarse" || r === "compact" || Bo(i, t ? `${t}-${gi(r)}` : gi(r), n);
}
function pc(e = Fo(), t = {}) {
  const n = Ko(e), r = yc(n, { coarse: t.coarse ?? $t, compact: t.compact ?? !1 }), i = { [`${Ci}coarse-scale`]: String(n) };
  return Bo(r, "", i), i;
}
function du(e) {
  return `${Ci}${e.split(".").map(gi).join("-")}`;
}
function ao() {
  if (typeof document > "u" || !document.documentElement) return;
  const e = document.documentElement, t = Fo(), n = pc(t);
  for (const [r, i] of Object.entries(n)) e.style.setProperty(r, i);
  $t && t > 0 ? e.setAttribute("data-ui-touch-floor", "") : e.removeAttribute("data-ui-touch-floor");
}
function yc(e, t = {}) {
  const n = Ko(e), r = t.coarse ?? $t;
  return Oo((s, o) => r ? Math.round(s + (o - s) * n) : s, n, r, t.compact ?? !1);
}
function dr(e = {}) {
  const t = Ei(), n = e.compact ?? !1;
  return je(
    () => Oo((r, i) => Pr(r, i, t), t, $t, n),
    [t, n]
  );
}
typeof document < "u" && (ao(), mc(() => ao()));
const _o = Qt("default");
function fu({ density: e = "default", children: t }) {
  return /* @__PURE__ */ h(_o.Provider, { value: e, children: t });
}
function vc() {
  const e = Ut(_o), t = Ei();
  return e === "compact" && !Ho($t, t) ? "compact" : "default";
}
function dt() {
  const e = vc();
  return dr({ compact: e === "compact" });
}
function bc() {
  const { iconButton: e } = dt();
  return { box: e.box, icon: e.icon };
}
const wc = "[data-modal-stack]", kc = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', mi = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', xc = 2, Sc = 4, Kr = /* @__PURE__ */ new WeakMap();
function or(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Gt(e) {
  if (!or(e)) return !1;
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
function cn(e) {
  var r;
  if (!Gt(e) || !e.isConnected) return !1;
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
function Tn(e, t) {
  if (!cn(e)) return !1;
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
function sr(e) {
  if (!Gt(e) || !e.isConnected) return { next: [], prev: [] };
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(mi)).filter((s) => Gt(s) && s !== e && !e.contains(s) && cn(s)), r = [], i = [];
  for (const s of n) {
    const o = e.compareDocumentPosition(s);
    o & Sc ? r.push(s) : o & xc && i.unshift(s);
  }
  return { next: r, prev: i };
}
function Ec(e) {
  let t = null;
  if (or(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    or(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(kc);
  return Gt(n) ? n : Gt(t) ? t : null;
}
function Cc(e) {
  return Kr.get(e);
}
function Tc() {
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
function fr(e) {
  let t = e ? Cc(e) : void 0;
  if (t || (t = Tc(), e && Kr.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (l) => ({
    el: l,
    seq: ++t.seq,
    ...sr(l)
  }), r = (l) => {
    t.lastRestore = null;
    const a = Ec(l.target);
    t.pointer = a ? n(a) : null;
  }, i = (l) => {
    const a = l.target;
    Gt(a) && a !== e.body && (t.lastRestore = null, t.focused = n(a));
  }, s = () => Dc(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", i, !0);
  const o = e.defaultView;
  return o == null || o.addEventListener("pagehide", s), o == null || o.addEventListener("beforeunload", s), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("pagehide", s), o == null || o.removeEventListener("beforeunload", s);
  }, t;
}
function Dc(e) {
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
typeof document < "u" && fr(document);
function hu(e, t) {
  var f, u;
  const n = fr(e), r = (m) => Gt(m) && Gt(t) && t.contains(m), i = Gt(e.activeElement) && !r(e.activeElement) ? e.activeElement : null, s = i && cn(i) ? i : null, o = i ? ((f = n.focused) == null ? void 0 : f.el) === i ? n.focused.seq : ((u = n.pointer) == null ? void 0 : u.el) === i ? n.pointer.seq : 0 : 0, l = [n.pointer, n.focused].filter((m) => !!m && !r(m.el)).sort((m, b) => b.seq - m.seq)[0];
  let a = null, d = [], g = [];
  return l && l.seq > o ? cn(l.el) ? (a = l.el, { next: d, prev: g } = sr(a)) : (d = l.next, g = l.prev) : s ? (a = s, { next: d, prev: g } = sr(a)) : l && (d = l.next, g = l.prev), { doc: e, opener: a, next: d, prev: g, openSeq: ++n.openSeq };
}
function gu(e, t) {
  const n = e.doc, r = fr(n), i = Gt(n.activeElement) ? n.activeElement : null, s = !!i && or(t) && t.contains(i), o = !!i && or(i) && i.matches('[role="dialog"], [data-modal-stack]'), l = i && !s && !o && cn(i) ? i : null;
  if (l) {
    const m = r.lastRestore;
    if (!(!!m && m.el === l && e.openSeq < m.openSeq)) return "kept";
  }
  const a = (m) => (r.lastRestore = { el: m, openSeq: e.openSeq }, "restored");
  if (Tn(e.opener, n)) return a(e.opener);
  for (const m of e.next)
    if (Tn(m, n)) return a(m);
  for (const m of e.prev)
    if (Tn(m, n)) return a(m);
  const d = Array.from(n.querySelectorAll(wc)).filter((m) => Gt(m) && m.getAttribute("data-state") === "open" && !!m.ownerDocument && m.ownerDocument === n), g = d[d.length - 1] ?? null;
  if (g) {
    const m = Array.from(g.querySelectorAll(mi)).find(cn) ?? null;
    if (Tn(m, n)) return a(m);
    if (cn(g) && Tn(g, n)) return a(g);
  }
  const f = n.querySelector('main, [role="main"]');
  if (Gt(f) && cn(f)) {
    if (Tn(f, n)) return a(f);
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
  const u = Array.from(n.querySelectorAll(mi)).find(cn) ?? null;
  return Tn(u, n) ? a(u) : "none";
}
const Ti = Qt(null), $c = Ti.Provider;
function Nc({ value: e, children: t }) {
  return e != null && e.document && fr(e.document), /* @__PURE__ */ h($c, { value: e, children: t });
}
const mu = Object.assign(Ti, {
  Provider: Nc
});
function Di() {
  const e = Ut(Ti);
  return e != null && e.document && fr(e.document), e;
}
function Yn() {
  const e = Di();
  return e ? e.document.body : null;
}
function bn() {
  const e = Di();
  return e ? e.document : typeof document < "u" ? document : null;
}
function Vo() {
  return Di() ?? (typeof window < "u" ? window : null);
}
const Or = 100;
function $i(e, t = 0, n = 0) {
  return { x: e.left + t, y: e.top + n };
}
function Ni(e, t, n = { x: 1, y: 1 }) {
  return {
    x: (e.x - t.x) / (n.x || 1),
    y: (e.y - t.y) / (n.y || 1)
  };
}
function pu(e, t, n = { x: 1, y: 1 }) {
  return {
    x: t.x + e.x * (n.x || 1),
    y: t.y + e.y * (n.y || 1)
  };
}
function Ac(e, t = Or, n = 0, r = 0) {
  const i = t > 0 ? t : Or, s = e.width > 0 && Number.isFinite(e.width / i) ? e.width / i : 1, o = e.height > 0 && Number.isFinite(e.height / i) ? e.height / i : 1;
  return {
    origin: $i(e, n, r),
    scale: { x: s || 1, y: o || 1 }
  };
}
function qo(e, t) {
  var s;
  const n = (s = t == null ? void 0 : t.getComputedStyle) == null ? void 0 : s.call(t, e);
  if (!n) return !1;
  const r = n.position || "static", i = n.transform || "none";
  return r !== "static" || i !== "none" || !!n.filter && n.filter !== "none" || !!n.perspective && n.perspective !== "none" || !!n.contain && /paint|layout|strict|content/.test(n.contain);
}
function Mc(e, t) {
  return qo(e, t) ? $i(e.getBoundingClientRect(), e.clientLeft, e.clientTop) : null;
}
function Pc(e, t) {
  return `position:${e};left:0;top:0;width:${t}px;height:${t}px;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;`;
}
function Wo(e, t, n, r) {
  const i = t == null ? void 0 : t.body;
  if (!t || !i || typeof t.createElement != "function") return null;
  const s = e && e.isConnected && e !== t.documentElement ? e : i, o = t.createElement("div");
  return o.setAttribute("aria-hidden", "true"), o.setAttribute("data-overlay-origin-probe", ""), o.style.cssText = Pc(n, r), s.appendChild(o), o;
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
function Lc(e, t, n) {
  const r = Wo(t, e, n, Or);
  if (!r) return { origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } };
  try {
    return Ac(r.getBoundingClientRect(), Or, r.clientLeft, r.clientTop);
  } finally {
    r.remove();
  }
}
function hr(e, t) {
  return (e == null ? void 0 : e.ownerDocument) ?? t ?? (typeof document < "u" ? document : null);
}
function Go(e, t) {
  const n = hr(e, t);
  if (e) {
    const r = Mc(e, (n == null ? void 0 : n.defaultView) ?? null);
    return r || Yr(e, n, "fixed").origin;
  }
  return jo(n);
}
function Rc(e) {
  return Go(e, null);
}
function yu(e) {
  return jo(hr(null, e));
}
function vu(e, t) {
  return Ni(e, Rc(t));
}
function Yr(e, t, n = "fixed") {
  const r = hr(e, t), i = e && e.isConnected ? e : null;
  return Lc(r, i, n);
}
function Ic(e, t) {
  const n = t.visualViewport;
  if (!n || !n.offsetLeft && !n.offsetTop) return !1;
  const r = e.documentElement;
  if (!r || typeof r.getBoundingClientRect != "function") return !1;
  const i = r.getBoundingClientRect(), s = i.left + (t.scrollX || 0), o = i.top + (t.scrollY || 0);
  return Math.abs(s + n.offsetLeft) <= 1 && Math.abs(o + n.offsetTop) <= 1;
}
function Fc(e, t, n, r) {
  let i = t;
  if (n && r && Ic(n, r)) {
    const d = r.visualViewport;
    i = { ...t, x: t.x - d.offsetLeft, y: t.y - d.offsetTop };
  }
  const s = e.origin.x, o = e.origin.y, l = e.scale.x || 1, a = e.scale.y || 1;
  return {
    x: (i.x - s) / l,
    y: (i.y - o) / a,
    width: i.width / l,
    height: i.height / a
  };
}
const Yo = typeof window < "u" ? Ve : fe;
function Hc(e, t, n) {
  const r = /* @__PURE__ */ new Set();
  e && e.isConnected && r.add(e);
  let i = e && e.isConnected ? e.parentElement : null;
  for (; i; )
    qo(i, n) && r.add(i), i = i.parentElement;
  const s = t == null ? void 0 : t.body, o = t == null ? void 0 : t.documentElement;
  return s && r.add(s), o && r.add(o), [...r];
}
function Xo(e, t, n, r) {
  if (!t) return null;
  const i = (n == null ? void 0 : n.ResizeObserver) ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
  if (!i) return null;
  const s = Hc(e, t, n);
  if (s.length === 0) return null;
  const o = new i(() => r());
  for (const l of s) o.observe(l);
  return o;
}
function bu(e, t) {
  const [n, r] = he(() => ({ x: 0, y: 0 })), i = $(n);
  return Yo(() => {
    const s = hr(e, t), o = (s == null ? void 0 : s.defaultView) ?? null, l = () => {
      const g = Go(e, t), f = i.current;
      f.x === g.x && f.y === g.y || (i.current = g, r(g));
    };
    if (l(), !s) return;
    const a = o ? Gn(o, s, { onChange: l }) : null, d = Xo(e, s, o, l);
    return () => {
      a == null || a(), d == null || d.disconnect();
    };
  }, [e, t]), n;
}
function zc(e, t, n = "fixed") {
  const [r, i] = he(() => ({ origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } })), s = $(r);
  return Yo(() => {
    const o = hr(e, t), l = (o == null ? void 0 : o.defaultView) ?? null, a = () => {
      const f = Yr(e, t, n), u = s.current;
      u.origin.x === f.origin.x && u.origin.y === f.origin.y && u.scale.x === f.scale.x && u.scale.y === f.scale.y || (s.current = f, i(f));
    };
    if (a(), !o) return;
    const d = l ? Gn(l, o, { onChange: a }) : null, g = Xo(e, o, l, a);
    return () => {
      d == null || d(), g == null || g.disconnect();
    };
  }, [e, t, n]), r;
}
const en = 220, Xr = "cubic-bezier(0.32, 0.72, 0, 1)", Ai = 170, $n = 0.94, Kc = ["data-theme", "data-mode", "data-accent", "data-surface", "data-context"];
function Uo(e) {
  if (!e || e === "none") return [1, 0, 0, 1, 0, 0];
  const t = e.match(/^matrix\(([^)]+)\)$/);
  if (!t) return [1, 0, 0, 1, 0, 0];
  const n = t[1].split(",").map(Number);
  return n.length !== 6 || n.some((r) => !Number.isFinite(r)) ? [1, 0, 0, 1, 0, 0] : n;
}
function Qo(e) {
  if (!e || e === "none") return !0;
  const [t, n, r, i, s, o] = Uo(e);
  return Math.abs(t - 1) < 5e-4 && Math.abs(n) < 5e-4 && Math.abs(r) < 5e-4 && Math.abs(i - 1) < 5e-4 && Math.abs(s) < 5e-4 && Math.abs(o) < 5e-4;
}
function tr(e) {
  if (!e) return null;
  try {
    const t = e();
    return t ? { left: t.left, top: t.top, width: t.width, height: t.height } : null;
  } catch {
    return null;
  }
}
function Oc(e) {
  const t = e.offsetWidth, n = e.offsetHeight;
  if (t <= 0 && n <= 0) return null;
  const r = getComputedStyle(e);
  if (r.visibility === "hidden") return null;
  const i = e.getBoundingClientRect();
  if (i.width <= 0 && i.height <= 0) return null;
  const [s, o, l, a, d, g] = Uo(r.transform), f = r.transformOrigin.split(" ").map(parseFloat), u = Number.isFinite(f[0]) ? f[0] : 0, m = Number.isFinite(f[1]) ? f[1] : 0, b = u - (s * u + l * m) + d, x = m - (o * u + a * m) + g;
  return {
    left: i.left - b,
    top: i.top - x,
    width: t,
    height: n
  };
}
function Bc(e) {
  const t = e.parentElement, n = {};
  let r = t;
  for (; r && r !== e.ownerDocument.documentElement; ) {
    for (const i of Kc)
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
  const n = Oc(e);
  if (!n) return null;
  const r = getComputedStyle(e), i = parseFloat(r.opacity), s = Array.from(e.querySelectorAll("input, textarea")).map((l, a) => {
    const d = l, g = l.tagName === "INPUT" && (d.type === "checkbox" || d.type === "radio");
    return {
      index: a,
      value: l.value,
      ...g ? { checked: d.checked } : {}
    };
  }), o = Bc(e);
  return {
    rect: n,
    transform: r.transform || "none",
    opacity: Number.isFinite(i) ? i : 1,
    transformOrigin: r.transformOrigin,
    anchor: t,
    ancestorClass: o.ancestorClass,
    ancestorAttrs: o.ancestorAttrs,
    fields: s,
    scroll: []
  };
}
function _c(e, t, n) {
  if (n.size === 0) return t;
  const r = Array.from(e.querySelectorAll("*")), i = [];
  for (const [s, o] of n) {
    if (!o.top && !o.left) continue;
    const l = s === e ? -1 : r.indexOf(s);
    (l >= 0 || s === e) && i.push({ index: l, top: o.top, left: o.left });
  }
  return i.length ? { ...t, scroll: i } : t;
}
function Vc(e, t) {
  return `translate(${t.left - e.left}px, ${t.top - e.top}px) scale(${t.width / e.width}, ${t.height / e.height})`;
}
function qn(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function lo(e, t, n, r) {
  const i = ++e.current, s = t.getBoundingClientRect();
  t.style.transition = "none", t.style.transform = Vc(s, n), t.style.transformOrigin = "0 0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      e.current === i && (t.style.transition = `transform ${en}ms ${Xr}, opacity 180ms ease`, t.style.transform = "none", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", r == null || r());
      }, en + 80));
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
function qc(e, t, n, r) {
  const i = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${$n})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === i && requestAnimationFrame(() => {
      if (e.current !== i) return;
      const s = Jo(t, n);
      t.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, t.style.transition = `transform ${en}ms ${Xr}, opacity ${Ai}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "", r == null || r());
      }, en + 60);
    });
  });
}
function Wc(e, t, n, r) {
  const i = ++e.current, s = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, o = getComputedStyle(t), l = parseFloat(o.opacity), a = !Qo(o.transform) || Number.isFinite(l) && l < 0.999, d = Jo(t, n);
  t.style.transition = `transform ${en}ms ${Xr}, opacity ${Ai}ms ease`, a || (t.style.transformOrigin = `${d.x * 100}% ${d.y * 100}%`), t.style.transform = a ? `matrix(${$n}, 0, 0, ${$n}, 0, 0)` : `scale(${$n})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === i && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== i || t.isConnected || (t.style.transition = s.transition, t.style.transform = s.transform, t.style.transformOrigin = s.transformOrigin, t.style.opacity = s.opacity, t.style.pointerEvents = s.pointerEvents, t.style.visibility = s.visibility);
    }));
  }, en + 60);
}
function jc(e, t, n, r) {
  const i = e.cloneNode(!0), s = e.getBoundingClientRect(), o = r ?? null, l = o ? o.rect : s.width > 0 || s.height > 0 ? s : n ?? s, a = { left: l.left, top: l.top, width: l.width, height: l.height };
  let d = (o == null ? void 0 : o.anchor) ?? null;
  !d && (!o || e.isConnected) && (d = tr(t));
  const g = d ? Zo({ left: a.left, top: a.top, width: a.width, height: a.height }, d) : { x: 0.5, y: 0.5 }, f = o ? o.opacity : 1, u = o ? !Qo(o.transform) || Number.isFinite(f) && f < 0.999 : !1;
  i.setAttribute("data-morph-clone", ""), i.setAttribute("aria-hidden", "true"), i.style.pointerEvents = "none", i.style.position = "fixed", i.style.margin = "0", i.style.visibility = "visible", i.style.transition = "none", o && (i.style.width = `${a.width}px`, i.style.height = `${a.height}px`, i.style.boxSizing = "border-box"), o && u ? (i.style.transformOrigin = o.transformOrigin, i.style.transform = o.transform, i.style.opacity = String(Number.isFinite(f) ? f : 1)) : (i.style.transformOrigin = `${g.x * 100}% ${g.y * 100}%`, i.style.transform = "none", i.style.opacity = o ? String(Number.isFinite(f) ? f : 1) : "");
  const m = e.ownerDocument, b = m.createElement("div");
  if (b.setAttribute("data-morph-clone-shell", ""), b.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;margin:0;border:0;padding:0;pointer-events:none;", o != null && o.ancestorClass && b.setAttribute("class", o.ancestorClass), o != null && o.ancestorAttrs)
    for (const [k, v] of Object.entries(o.ancestorAttrs)) b.setAttribute(k, v);
  b.appendChild(i), m.body.appendChild(b);
  const x = Yr(b.parentElement, m);
  o && (i.style.width = `${a.width / (x.scale.x || 1)}px`, i.style.height = `${a.height / (x.scale.y || 1)}px`);
  const y = Ni({ x: a.left, y: a.top }, x.origin, x.scale);
  if (i.style.left = `${y.x}px`, i.style.top = `${y.y}px`, o) {
    const k = Array.from(i.querySelectorAll("*"));
    for (const N of o.scroll) {
      const A = N.index === -1 ? i : k[N.index];
      A && (A.scrollTop = N.top, A.scrollLeft = N.left);
    }
    const v = i.querySelectorAll("input, textarea");
    for (const N of o.fields) {
      const A = v[N.index];
      A && (N.checked !== void 0 ? A.checked = N.checked : A.value = N.value);
    }
  }
  i.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      i.isConnected && (i.style.transition = `transform ${en}ms ${Xr}, opacity ${Ai}ms ease`, i.style.transform = u ? `matrix(${$n}, 0, 0, ${$n}, 0, 0)` : `scale(${$n})`, i.style.opacity = "0", window.setTimeout(() => {
        i.isConnected && i.remove(), b.isConnected && b.remove();
      }, en + 60));
    });
  });
}
function gr(e) {
  const t = $(null), [n, r] = he(!1), i = $(null), s = $(null), o = $(null), l = $(/* @__PURE__ */ new Map()), a = $(!1), d = $(0), g = ce((v) => {
    if (e.ref && (e.ref.current = v), v) {
      d.current = 0, t.current = v, a.current = !1, s.current = null, l.current.clear();
      const V = tr(b.current);
      V && (o.current = V);
      const _ = v.getBoundingClientRect();
      (_.width > 0 || _.height > 0) && (i.current = { left: _.left, top: _.top, width: _.width, height: _.height });
      const oe = li(v, o.current);
      oe && (s.current = oe), r(!0);
      return;
    }
    const N = t.current, A = ++d.current;
    queueMicrotask(() => {
      if (A !== d.current || t.current !== N || (t.current = null, r(!1), !N || !e.cloneOnUnmount) || N.style.visibility === "hidden" || !qn(y.current) || !u.current && !a.current) return;
      const V = s.current;
      a.current = !1, V && jc(
        N,
        b.current,
        i.current,
        _c(N, V, l.current)
      );
    });
  }, []), f = ce(() => {
    const v = t.current;
    if (!v || !v.isConnected) return;
    const N = tr(b.current);
    N && (o.current = N);
    const A = li(v, o.current);
    if (A && (s.current = A), getComputedStyle(v).transform === "none") {
      const _ = v.getBoundingClientRect();
      (_.width > 0 || _.height > 0) && (i.current = { left: _.left, top: _.top, width: _.width, height: _.height });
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
  return Ve(() => {
    if (!n || !u.current || !qn(y.current)) return;
    const v = t.current;
    v && (a.current = !1, qc(k, v, b.current));
  }, [n, e.visible]), fe(() => {
    if (!n) return;
    let v = 0;
    const N = () => {
      v = 0, f(), v = requestAnimationFrame(N);
    };
    return v = requestAnimationFrame(N), () => {
      v && cancelAnimationFrame(v);
    };
  }, [n, f]), fe(() => {
    if (!n) return;
    const v = t.current;
    if (!v) return;
    const N = (A) => {
      const V = A.target;
      if (!V || V.nodeType !== 1) return;
      const _ = V;
      l.current.set(_, { top: _.scrollTop, left: _.scrollLeft });
    };
    return v.addEventListener("scroll", N, !0), () => v.removeEventListener("scroll", N, !0);
  }, [n]), Ve(() => {
    var oe;
    const v = m.current;
    if (m.current = e.visible, e.visible || !v) return;
    const N = t.current;
    if (!N || !qn(y.current)) {
      a.current = !1, (oe = x.current) == null || oe.call(x);
      return;
    }
    a.current = !0;
    const A = tr(b.current);
    A && (o.current = A);
    const V = li(N, o.current);
    V && (s.current = V), Wc(k, N, () => o.current ?? tr(b.current), () => {
      var te;
      a.current = !1, (te = x.current) == null || te.call(x);
    });
  }, [e.visible]), fe(() => {
    if (!n || !u.current) return;
    const v = (N) => {
      const A = t.current;
      A && A.contains(N.target) && N.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", v, { capture: !0 }), () => document.removeEventListener("wheel", v, { capture: !0 });
  }, [n]), fe(() => {
    if (!n || !u.current) return;
    const v = (N) => {
      const A = t.current;
      A && A.contains(N.target) && N.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", v, { capture: !0 }), () => document.removeEventListener("touchmove", v, { capture: !0 });
  }, [n]), g;
}
const Gc = "ui-kit:floating-engine", es = Qt(void 0);
function wu({ mode: e = "legacy", children: t }) {
  return /* @__PURE__ */ h(es.Provider, { value: e, children: t });
}
function Xn() {
  const e = Ut(es);
  if (e !== void 0) return e;
  try {
    if (typeof localStorage < "u" && localStorage.getItem(Gc) === "next")
      return "next";
  } catch {
  }
  return "legacy";
}
const uo = /* @__PURE__ */ new WeakMap(), Yc = "position:fixed;left:0;top:0;width:0;height:0;overflow:visible;pointer-events:none;z-index:2147483000;margin:0;border:0;padding:0;box-sizing:border-box;";
function Xc(e, t) {
  e.setAttribute("data-floating-layer", ""), e.style.cssText = Yc;
  const n = t.body ?? t.documentElement;
  return n && !e.isConnected && n.appendChild(e), e;
}
function Xt(e) {
  var s;
  const t = e ?? (typeof document < "u" ? document : null);
  if (!t) return null;
  const n = uo.get(t);
  if (n && n.isConnected) return n;
  const i = ((s = t.querySelector) == null ? void 0 : s.call(t, "[data-floating-layer]")) ?? t.createElement("div");
  return uo.set(t, i), Xc(i, t);
}
function ku(e) {
  const t = bn(), n = e === void 0 ? t : e;
  return n ? Xt(n) : null;
}
const Uc = "[data-menu-items], [data-im-list], [data-search-scroller]", fo = 0.01;
function Qc(e) {
  const t = /* @__PURE__ */ new Map(), n = (r, i) => {
    if (t.has(r)) return;
    const s = r.scrollTop, o = r.scrollLeft;
    !Number.isFinite(s) || !Number.isFinite(o) || (i || s !== 0 || o !== 0) && t.set(r, { element: r, top: s, left: o });
  };
  n(e, !0);
  for (const r of e.querySelectorAll(Uc))
    n(r, !0);
  for (const r of e.querySelectorAll("*"))
    n(r, !1);
  return [...t.values()];
}
function ts(e, t) {
  const n = `${t}px`;
  if (e.style.maxHeight === n) return;
  const r = Qc(e);
  e.style.maxHeight = n, Zc(r);
}
function Zc(e) {
  const t = [];
  for (const n of e) {
    const r = n.element;
    if (!r.isConnected) continue;
    const i = Number.isFinite(r.scrollHeight) ? r.scrollHeight : 0, s = Number.isFinite(r.clientHeight) ? r.clientHeight : 0, o = Number.isFinite(r.scrollWidth) ? r.scrollWidth : 0, l = Number.isFinite(r.clientWidth) ? r.clientWidth : 0, a = Math.max(0, i - s), d = Math.max(0, o - l), g = Math.min(n.top, a), f = Math.min(n.left, d), u = Math.abs(r.scrollTop - g) > fo, m = Math.abs(r.scrollLeft - f) > fo;
    (u || m) && t.push({ element: r, top: g, left: f, writeTop: u, writeLeft: m });
  }
  for (const n of t)
    n.writeTop && (n.element.scrollTop = n.top), n.writeLeft && (n.element.scrollLeft = n.left);
}
const ui = typeof window < "u" ? Ve : fe;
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
function Jc(e, t) {
  if (typeof e == "function") {
    const s = e();
    if (!s) return null;
    const o = { left: s.x, top: s.y, width: s.width, height: s.height };
    return go(o) ? o : null;
  }
  const n = Mi(e) ? e.current : e;
  if (!n || !n.isConnected || n.ownerDocument !== t) return null;
  const r = n.getBoundingClientRect(), i = { left: r.left, top: r.top, width: r.width, height: r.height };
  return go(i) ? i : null;
}
function ea(e) {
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
function ta(e) {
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
  const s = !!(n && t instanceof n.HTMLElement), o = s ? t.offsetWidth : r, l = s ? t.offsetHeight : i;
  return (Math.round(r) !== o || Math.round(i) !== l) && (r = o, i = l), { width: r, height: i };
}
function is(e, t, n) {
  const r = e.layer.ownerDocument;
  let i = null, s = null;
  const o = (l) => {
    var g;
    const a = ta(l), d = (g = n == null ? void 0 : n.floatingHeight) == null ? void 0 : g.call(n, l);
    return d == null ? a : { width: a.width, height: d };
  };
  return {
    getElementRects: ({ reference: l, floating: a }) => (i = l, s = a, {
      reference: t,
      floating: { x: 0, y: 0, ...o(a) }
    }),
    getClippingRect: () => e.viewport,
    getDimensions: (l) => l === i ? { width: t.width, height: t.height } : o(l),
    getOffsetParent: () => null,
    isElement: () => !1,
    getDocumentElement: () => r.documentElement,
    getClientRects: (l) => [
      rs(
        l === s ? { x: 0, y: 0, ...o(l) } : t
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
  placement: s = "bottom-start",
  gap: o = 4,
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
  const y = typeof t == "function" ? null : t, k = $(null), v = $(null), N = $(null);
  ui(() => {
    if (!e) return;
    const A = n.current, V = (i == null ? void 0 : i.ownerDocument) ?? (A == null ? void 0 : A.ownerDocument) ?? (typeof document < "u" ? document : null), _ = (V == null ? void 0 : V.defaultView) ?? null;
    if (!V || !_ || !(i ?? Xt(V))) return;
    let te = 0, p = !1, D = 0, C = /* @__PURE__ */ new Set(), M = null;
    const R = (W) => typeof _.requestAnimationFrame == "function" ? _.requestAnimationFrame(W) : _.setTimeout(() => W(Date.now()), 16), Q = (W) => {
      typeof _.cancelAnimationFrame == "function" ? _.cancelAnimationFrame(W) : _.clearTimeout(W);
    }, H = () => {
      if (p) return;
      const W = n.current;
      if (!W || !W.isConnected) return;
      const E = (r == null ? void 0 : r.current) ?? W, ae = W.ownerDocument, ie = i && i.ownerDocument === ae ? i : Xt(ae);
      if (!ie || !ie.isConnected) return;
      const se = Jc(m.current, ae);
      if (!se) return;
      const Z = Wr(ie), Me = Z.viewport, Se = Lr(se, Z.origin, Z.scale);
      if (!mo(Se) || !mo(Me)) return;
      const Le = a ?? Number.POSITIVE_INFINITY, le = Math.min(d, Le), De = Math.max(0, W.offsetHeight - E.offsetHeight), Y = Math.max(le, Math.ceil(E.scrollHeight + De)), xe = Math.min(Y, Le);
      let ke = xe, qe = !0;
      const Te = ns(m.current), Re = Te && Te.ownerDocument === ae ? Te : void 0, Oe = {
        getBoundingClientRect: () => rs(Se),
        contextElement: Re
      }, K = is(Z, Se, {
        floatingHeight: (me) => qe && me === W ? xe : null
      }), de = ++D;
      Ir(Oe, W, {
        strategy: "absolute",
        placement: s,
        platform: K,
        middleware: [
          Fr(o),
          Hr({ padding: l, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          zr({ padding: l }),
          Io({
            padding: l,
            apply({ availableHeight: me }) {
              qe = !1, ke = Math.max(le, Math.floor(Math.min(Le, me))), ts(W, ke);
            }
          })
        ]
      }).then(({ x: me, y: ye, placement: Ue }) => {
        p || de !== D || n.current !== W || !Number.isFinite(me) || !Number.isFinite(ye) || x.current({
          left: Math.round(me),
          top: Math.round(ye),
          maxH: ke,
          side: ea(Ue),
          ready: !0
        });
      }).catch(() => {
      });
    }, G = () => {
      p || te || (te = R(() => {
        te = 0, p || H();
      }));
    }, P = Ro(
      _,
      () => {
        const W = ho(m.current, b.current);
        return W && W.ownerDocument === V ? W : null;
      },
      G
    ), re = _.ResizeObserver ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0), ee = () => {
      let W = P.sync();
      if (!M) return W;
      const E = /* @__PURE__ */ new Set(), ae = n.current;
      ae && ae.ownerDocument === V && E.add(ae);
      const ie = r == null ? void 0 : r.current;
      ie && ie.ownerDocument === V && E.add(ie);
      const se = ho(m.current, b.current);
      se && se.ownerDocument === V && E.add(se);
      for (const Z of C)
        E.has(Z) || (M.unobserve(Z), W = !0);
      for (const Z of E)
        C.has(Z) || (M.observe(Z), W = !0);
      return C = E, W;
    };
    re && (M = new re(G)), k.current = G, v.current = () => {
      ee() && G();
    };
    const ne = Gn(_, V, {
      onChange: G,
      ignoreScrollTarget: (W) => {
        var ae, ie;
        const E = W;
        return !E || typeof E.nodeType != "number" ? !1 : !!((ae = n.current) != null && ae.contains(E) || (ie = r == null ? void 0 : r.current) != null && ie.contains(E));
      }
    });
    return ee(), H(), () => {
      p = !0, D += 1, te && Q(te), ne(), P.stop(), M == null || M.disconnect(), C = /* @__PURE__ */ new Set(), k.current === G && (k.current = null), v.current && (v.current = null);
    };
  }, [e, i, s, o, l, a, d, n, r, y]), ui(() => {
    var A;
    (A = v.current) == null || A.call(v);
  }), ui(() => {
    var A, V;
    if (!e) {
      N.current = null;
      return;
    }
    if (N.current !== !0) {
      N.current = !0;
      return;
    }
    (A = v.current) == null || A.call(v), (V = k.current) == null || V.call(k);
  }, [g, e]);
}
const na = /* @__PURE__ */ new Set([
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
]), ra = 8, er = 0.01, ia = { x: 0, y: 0, width: 0, height: 0 }, Br = {
  viewport: ia,
  keyboardInset: 0,
  editableActive: !1
};
function oa(e) {
  if (!e) return !1;
  const t = e;
  return t.tagName === "TEXTAREA" ? !t.readOnly && !t.disabled : t.tagName === "INPUT" ? !t.readOnly && !t.disabled && !na.has((t.type || "text").toLowerCase()) : t.isContentEditable === !0;
}
function sa(e, t) {
  return e.editableActive === t.editableActive && Math.abs(e.keyboardInset - t.keyboardInset) < er && Math.abs(e.viewport.x - t.viewport.x) < er && Math.abs(e.viewport.y - t.viewport.y) < er && Math.abs(e.viewport.width - t.viewport.width) < er && Math.abs(e.viewport.height - t.viewport.height) < er;
}
function os(e) {
  return e.nodeType === 9 ? e : e.ownerDocument ?? null;
}
function ca(e) {
  return e.body ?? e.documentElement ?? null;
}
function aa(e) {
  var d;
  const t = os(e), n = (t == null ? void 0 : t.defaultView) ?? null;
  if (!t || !n) return Br;
  const r = ca(t), i = r ? Wr(r) : null, s = i ? {
    x: i.origin.x + i.viewport.x * i.scale.x,
    y: i.origin.y + i.viewport.y * i.scale.y,
    width: i.viewport.width * i.scale.x,
    height: i.viewport.height * i.scale.y
  } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight }, o = ((d = n.visualViewport) == null ? void 0 : d.scale) ?? 1, l = n.innerHeight, a = Zs(l, s.height, o);
  return {
    viewport: s,
    keyboardInset: a,
    editableActive: oa(t.activeElement)
  };
}
function la(e) {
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
function ss(e, t, n = ra) {
  if (!e || !e.isConnected || t.width <= 0 || t.height <= 0) return;
  const r = e.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return;
  const i = t.y + n, s = t.y + t.height - n;
  if (s <= i || r.top >= i && r.bottom <= s) return;
  const o = r.top - i, l = r.bottom - s, a = s - i;
  let d = 0;
  if (r.height > a ? d = Math.abs(o) <= Math.abs(l) ? o : l : l > 0 ? d = l : o < 0 && (d = o), Math.abs(d) < 1) return;
  const g = la(e);
  g && g.scrollBy({ top: d });
}
function ua(e) {
  const t = os(e), n = (t == null ? void 0 : t.defaultView) ?? null;
  let r = Br;
  const i = /* @__PURE__ */ new Set();
  let s = null, o = null, l = !1;
  const a = () => {
    if (!t || !n) return;
    const f = aa(t);
    if (!sa(r, f)) {
      r = f;
      for (const u of [...i]) u();
    }
  }, d = () => {
    if (!(!n || o))
      if (typeof n.requestAnimationFrame == "function") {
        const f = n.requestAnimationFrame(() => {
          o = null, a();
        });
        o = () => n.cancelAnimationFrame(f);
      } else {
        const f = n.setTimeout(() => {
          o = null, a();
        }, 16);
        o = () => n.clearTimeout(f);
      }
  };
  return {
    getSnapshot: () => r,
    subscribe: (f) => (l || (l = !0, n && t && (a(), s = Gn(n, t, { onChange: d }))), i.add(f), () => {
      i.delete(f) && (i.size > 0 || !l || (l = !1, s == null || s(), s = null, o == null || o(), o = null, r = Br));
    }),
    refresh: a
  };
}
const po = /* @__PURE__ */ new WeakMap();
function da(e) {
  let t = po.get(e);
  return t || (t = ua(e), po.set(e, t)), t;
}
const fa = () => () => {
}, yo = () => Br, ha = [
  "[data-glide-overlay]",
  "[data-glide-overlay-layer]",
  "[data-glide-sheet]",
  "[data-glide-cell-rect]",
  "[data-modal-stack]",
  '[role="dialog"]',
  '[aria-modal="true"]',
  "dialog[open]"
].join(", ");
function ga(e) {
  return !e || typeof e.closest != "function" ? !1 : e.closest(ha) !== null;
}
function mr(e = {}) {
  const t = bn(), n = e.layer ?? null, r = e.doc ?? t ?? (n == null ? void 0 : n.ownerDocument) ?? null, i = e.enabled ?? !0, s = je(() => !i || !r ? null : da(r), [i, r]), o = s ? s.subscribe : fa, l = s ? s.getSnapshot : yo, a = Us(o, l, yo), d = ce((g, f) => {
    s && ss(g, s.getSnapshot().viewport, f == null ? void 0 : f.margin);
  }, [s]);
  return je(() => ({ ...a, revealElement: d }), [a, d]);
}
function ma(e, t = {}) {
  const { margin: n, ...r } = t, { viewport: i, revealElement: s } = mr(r), o = ce((a) => {
    const d = a ?? e.current;
    !d || ga(d) || s(d, { margin: n });
  }, [s, e, n]), l = ce(() => o(), [o]);
  return fe(() => {
    const a = e.current;
    if (!a) return;
    const d = a.ownerDocument.activeElement;
    d && (d === a || a.contains(d)) && o(a);
  }, [i, o, e]), je(() => ({ reveal: o, onFocus: l }), [o, l]);
}
let Kn = null;
function cs(e) {
  return Kn == null || Kn(), Kn = e, () => {
    Kn === e && (Kn = null);
  };
}
const pr = typeof window < "u", xu = pr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Su() {
  return pr && window.matchMedia("(max-width: 600px)").matches;
}
function Eu(e) {
  return e === "touch" || e === "pen";
}
let _n = null;
const pi = /* @__PURE__ */ new Set();
pr && window.addEventListener("pointerdown", (e) => {
  _n = e.pointerType, pi.forEach((t) => t());
}, !0);
function Cu() {
  return _n;
}
function Tu() {
  const [, e] = he(0), t = $(_n);
  return fe(() => {
    const n = () => {
      t.current !== _n && (t.current = _n, e((r) => r + 1));
    };
    return pi.add(n), () => {
      pi.delete(n);
    };
  }, []), _n;
}
const as = ["(any-hover: hover)", "(any-pointer: fine)"];
function ls() {
  return pr ? as.some((e) => window.matchMedia(e).matches) : !1;
}
let _r = ls();
const yi = /* @__PURE__ */ new Set();
function vo(e) {
  _r !== e && (_r = e, yi.forEach((t) => t()));
}
var Lo;
if (pr) {
  const e = () => vo(ls());
  for (const o of as) {
    const l = window.matchMedia(o);
    (Lo = l.addEventListener) == null || Lo.call(l, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (o) => {
    o.isComposing || o.keyCode !== 229 && (o.key === "Enter" || o.key === "Backspace" || o.key === "Process" || o.key === "Unidentified" || vo(!0));
  });
  let n = null, r = null;
  const i = "__penClick", s = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (o) => {
    o.pointerType !== "pen" || o.button !== 0 || (n = { x: o.clientX, y: o.clientY });
  }, !0), window.addEventListener("pointerup", (o) => {
    if (o.pointerType !== "pen") return;
    const l = n;
    if (n = null, !l || Math.hypot(o.clientX - l.x, o.clientY - l.y) > 8) return;
    const a = o.target;
    if (!a || !a.isConnected) return;
    if (a instanceof HTMLInputElement && s.has(a.type)) {
      try {
        a.showPicker();
      } catch {
      }
      return;
    }
    const d = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    d[i] = !0, r = { x: o.clientX, y: o.clientY, time: Date.now() }, a.dispatchEvent(d);
  }, !0), window.addEventListener("click", (o) => {
    o[i] || r && Date.now() - r.time < 1e3 && Math.hypot(o.clientX - r.x, o.clientY - r.y) < 12 && (o.preventDefault(), o.stopPropagation());
  }, !0);
}
function Du() {
  return _r;
}
function $u() {
  const [, e] = he(0);
  return fe(() => {
    const t = () => e((n) => n + 1);
    return yi.add(t), () => {
      yi.delete(t);
    };
  }, []), _r;
}
const pa = 14, ya = 900, us = 1e3;
let On = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  On = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const va = 12;
function ds(e, t) {
  const n = Date.now() - On.at < us, r = Math.hypot(t.clientX - On.x, t.clientY - On.y) <= va, i = !!On.target && e.contains(On.target);
  return $t && n && r && !i;
}
function ba() {
  const e = $(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && ds(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function An(e, t = !1) {
  const n = ba(), r = $(null), i = $(0), s = (g, f, u) => {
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
  }, o = (g) => {
    !$t || t || g.pointerType !== "touch" || (r.current = { x: g.clientX, y: g.clientY, t: Date.now(), doc: g.currentTarget.ownerDocument });
  }, l = (g) => {
    if (!$t || t || g.pointerType !== "touch") return;
    const f = r.current;
    if (r.current = null, !f) return;
    if (Math.hypot(g.clientX - f.x, g.clientY - f.y) > pa) {
      s(f.doc, g.clientX, g.clientY);
      return;
    }
    if (Date.now() - f.t > ya) return;
    i.current = Date.now();
    const u = g.currentTarget;
    e(), u.click(), s(f.doc, g.clientX, g.clientY);
  }, a = () => {
    r.current = null;
  }, d = () => Date.now() - i.current < us;
  return {
    onPointerDown: o,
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
  onPointerCancel: s,
  children: o,
  ...l
}) {
  const a = An(() => {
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
        a.onPointerCancel(), s == null || s(d);
      },
      onClick: (d) => {
        if (a.onClick(d), a.takeGhost()) {
          d.preventDefault();
          return;
        }
        n == null || n(d);
      },
      children: o
    }
  );
}
function wa(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function Nr(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function ka(e) {
  return e ? {
    left: Nr(e, "--ui-safe-area-left"),
    right: Nr(e, "--ui-safe-area-right"),
    top: Nr(e, "--ui-safe-area-top"),
    bottom: Nr(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function xa(e, t, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, s = Math.max(e.x, i.x), o = Math.max(e.y, i.y), l = Math.min(e.x + e.width, i.x + i.width), a = Math.min(e.y + e.height, i.y + i.height), d = {
    x: s,
    y: o,
    width: Math.max(0, l - s),
    height: Math.max(0, a - o)
  };
  return { visual: e, layout: t, safe: n, usable: d, scale: r > 0 ? r : 1 };
}
function Wn(e) {
  var s;
  const t = wa(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = ka(e.document), i = typeof ((s = e.visualViewport) == null ? void 0 : s.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return xa(t, n, r, i);
}
function fs(e) {
  const t = (l) => Math.round(l), n = (l) => Math.round(l * 100) / 100, { visual: r, layout: i, safe: s, usable: o } = e;
  return [
    t(r.x),
    t(r.y),
    t(r.width),
    t(r.height),
    t(i.width),
    t(i.height),
    t(s.left),
    t(s.right),
    t(s.top),
    t(s.bottom),
    t(o.x),
    t(o.y),
    t(o.width),
    t(o.height),
    n(e.scale)
  ].join("|");
}
const rr = /* @__PURE__ */ new WeakMap();
function Sa(e, t) {
  const n = rr.get(e);
  if (!n) return;
  n.raf = 0;
  const r = Wn(e), i = fs(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const s of [...t]) s(r);
  }
}
function Ea(e) {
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
    r.raf = l(() => Sa(e, t));
  }, s = e.visualViewport, o = e.document;
  return s == null || s.addEventListener("resize", i), s == null || s.addEventListener("scroll", i), e.addEventListener("resize", i), e.addEventListener("orientationchange", i), e.addEventListener("pageshow", i), o == null || o.addEventListener("focusin", i, !0), o == null || o.addEventListener("focusout", i, !0), r.cleanup = () => {
    s == null || s.removeEventListener("resize", i), s == null || s.removeEventListener("scroll", i), e.removeEventListener("resize", i), e.removeEventListener("orientationchange", i), e.removeEventListener("pageshow", i), o == null || o.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("focusout", i, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, rr.set(e, r), r;
}
function Ca(e, t) {
  let n = rr.get(e);
  return n || (n = Ea(e)), n.refs += 1, n.callbacks.add(t), t(Wn(e)), () => {
    const r = rr.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), rr.delete(e)));
  };
}
const Ta = 384;
function Pi({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: s = 4,
  padding: o = 8,
  maxHeight: l,
  minHeight: a = 32,
  onPosition: d
}) {
  const g = Vo(), f = $(g);
  f.current = g;
  const u = $(d);
  u.current = d;
  const m = $(null);
  Ve(() => {
    if (!n) return;
    let b = 0, x = !1;
    const y = () => {
      b || (b = requestAnimationFrame(k));
    }, k = () => {
      if (b = 0, x) return;
      const C = f.current, M = e.current, R = t.current;
      if (!C || !M || !R || !R.isConnected || R.ownerDocument !== C.document || M.ownerDocument !== C.document) return;
      const Q = (r == null ? void 0 : r.current) ?? R, H = Wn(C).usable, G = l ?? Number.POSITIVE_INFINITY, P = Math.min(a, G), re = Math.max(0, R.offsetHeight - Q.offsetHeight), ee = Math.max(P, Math.ceil(Q.scrollHeight + re)), ne = Math.min(ee, G);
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
          Fr(s),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Hr({ boundary: H, padding: o, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          zr({ boundary: H, padding: o }),
          Io({
            boundary: H,
            padding: o,
            apply({ availableHeight: Z }) {
              E = !1, W = Math.max(P, Math.floor(Math.min(G, Z))), ts(R, W);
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
    const v = f.current, N = (v == null ? void 0 : v.document) ?? null, A = (C) => {
      const M = C ?? (v ? Wn(v) : null);
      M && M.scale > 1 || y();
    }, V = (C) => {
      var R, Q;
      const M = C.target;
      M && ((R = t.current) != null && R.contains(M) || (Q = r == null ? void 0 : r.current) != null && Q.contains(M)) || y();
    }, _ = v ? Ca(v, A) : () => {
    };
    N == null || N.addEventListener("scroll", V, { capture: !0, passive: !0 });
    const oe = v ? Ro(v, () => {
      var R;
      const C = e.current, M = (R = f.current) == null ? void 0 : R.document;
      return C && M && C.ownerDocument === M ? C : null;
    }, y) : null;
    let te = null, p = /* @__PURE__ */ new Set();
    const D = () => {
      var P;
      let C = (oe == null ? void 0 : oe.sync()) ?? !1;
      if (!te) return C;
      const M = (P = f.current) == null ? void 0 : P.document;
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
      x = !0, b && cancelAnimationFrame(b), _(), N == null || N.removeEventListener("scroll", V, { capture: !0 }), oe == null || oe.stop(), te == null || te.disconnect(), p = /* @__PURE__ */ new Set(), m.current && (m.current = null);
    };
  }, [n, e, t, r, i, s, o, l, a]), Ve(() => {
    var b;
    (b = m.current) == null || b.call(m);
  });
}
const hs = Qt(null);
function gs(e, t) {
  const n = e.mode ?? (t == null ? void 0 : t.mode) ?? "dark", r = e.surface ?? (t == null ? void 0 : t.surface) ?? "neutral", i = e.context ?? (t == null ? void 0 : t.context) ?? "surface", s = e.accent ?? (t == null ? void 0 : t.identityAccent) ?? "zinc", o = e.accent !== void 0 && e.surface === void 0 && e.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || o ? s : "zinc", identityAccent: s, surface: r, context: i };
}
function ms({ theme: e, children: t }) {
  return /* @__PURE__ */ h(hs.Provider, { value: e, children: t });
}
function Nu({ mode: e, accent: t, surface: n, context: r, children: i }) {
  const s = an();
  return /* @__PURE__ */ h(ms, { theme: gs({ mode: e, accent: t, surface: n, context: r }, s), children: i });
}
function Au({ mode: e, accent: t, surface: n, context: r, children: i, className: s, style: o }) {
  const l = an(), a = gs({ mode: e, accent: t, surface: n, context: r }, l);
  return /* @__PURE__ */ h(ms, { theme: a, children: /* @__PURE__ */ h(
    "div",
    {
      "data-mode": a.mode,
      "data-accent": a.accent,
      "data-surface": a.surface,
      "data-context": a.context,
      className: s,
      style: o,
      children: i
    }
  ) });
}
function an() {
  return Ut(hs);
}
function Da(e, t = "dark") {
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
    const n = Da(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function Mu(e, t = "light") {
  return (e == null ? void 0 : e.mode) ?? t;
}
function $a(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function Na(e) {
  const t = e.getBoundingClientRect(), n = parseFloat(getComputedStyle(e).paddingTop || "0") || 0;
  return { top: t.top + e.clientTop + n, bottom: t.top + e.clientTop + e.clientHeight };
}
function Aa(e, t, n, r) {
  let i = t;
  const s = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const o of s) {
    if (o === r || o.contains(r) || r.contains(o) || getComputedStyle(o).position !== "sticky") continue;
    const l = o.getBoundingClientRect();
    l.width <= 0 || l.height <= 0 || l.top <= t + 1 && l.bottom > t && (i = Math.max(i, Math.min(l.bottom, n)));
  }
  return i;
}
function Ma(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function Pa(e) {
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
function Nn(e, t = "nearest", n) {
  var y;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((y = r.visualViewport) == null ? void 0 : y.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? Pa(e);
  if (!i || !i.contains(e)) return;
  const s = Na(i), o = Ma(e, i), l = () => o ? s.top : Aa(i, s.top, s.bottom, e);
  if (t === "center") {
    const k = e.getBoundingClientRect();
    i.scrollTop += k.top + k.height / 2 - (s.top + (s.bottom - s.top) / 2);
    for (let v = 0; v < 3; v++) {
      const N = e.getBoundingClientRect(), A = l();
      if (N.top < A - 0.5) i.scrollTop -= A - N.top;
      else if (N.bottom > s.bottom + 0.5) i.scrollTop += N.bottom - s.bottom;
      else break;
    }
    return;
  }
  const a = getComputedStyle(e), d = parseFloat(a.scrollMarginBlockStart || a.scrollMarginTop || "0") || 0, g = parseFloat(a.scrollMarginBlockEnd || a.scrollMarginBottom || "0") || 0, f = () => ({ r: e.getBoundingClientRect(), occluded: l() }), { r: u, occluded: m } = f(), b = !!o && u.top <= s.top + 1 && u.bottom > s.top;
  let x = 0;
  if (!b && u.top - d < m)
    x = u.top - (m + d);
  else if (u.bottom + g > s.bottom) {
    x = u.bottom + g - s.bottom;
    const k = u.height + d + g <= s.bottom - m, v = m + (k ? d : 0);
    u.top - x < v && (x = u.top - v);
  }
  if (x !== 0) {
    i.scrollTop += x;
    for (let k = 0; k < 2; k++) {
      const v = f();
      if (!(!!o && v.r.top <= s.top + 1 && v.r.bottom > s.top) && v.r.top < v.occluded - 0.5)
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
  const s = $(!1), o = $(!1), l = $(!1), a = $({ row: t, scroller: r, block: n });
  a.current = { row: t, scroller: r, block: n };
  const d = ce(() => {
    s.current = !0;
  }, []);
  return Ve(() => {
    if (!e) {
      o.current = !1, l.current = !1, s.current = !1;
      return;
    }
    if (o.current) return;
    o.current = !0;
    const { row: g, scroller: f, block: u } = a.current, m = g();
    m && (Nn(m, u, (f == null ? void 0 : f()) ?? null), l.current = !0);
  }, [e]), fe(() => {
    if (!e || i !== !0 || !l.current) return;
    const g = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, s.current)) return;
      const { row: f, scroller: u } = a.current;
      Nn(f(), "nearest", (u == null ? void 0 : u()) ?? null);
    });
    return () => cancelAnimationFrame(g);
  }, [e, i]), { engagedRef: s, engage: d };
}
const vs = "[data-sticky-header]";
function La(e) {
  const t = e.querySelectorAll(vs);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let s = null;
  for (const o of t) {
    const l = getComputedStyle(o), a = r + (parseFloat(l.top) || 0), d = o.getBoundingClientRect();
    i && l.position === "sticky" && d.width > 0 && d.height > 0 && d.top <= a + 1 ? (s && s.removeAttribute("data-stuck"), s = o) : o.removeAttribute("data-stuck");
  }
  s && s.setAttribute("data-stuck", "");
}
function Li(e) {
  const t = () => La(e);
  t(), e.addEventListener("scroll", t, { passive: !0 });
  let n = 0;
  const r = () => {
    n || (n = requestAnimationFrame(() => {
      n = 0, t();
    }));
  }, i = typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
  i == null || i.observe(e);
  const s = typeof MutationObserver < "u" ? new MutationObserver(r) : null;
  return s == null || s.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }), r(), () => {
    e.removeEventListener("scroll", t), n && cancelAnimationFrame(n), i == null || i.disconnect(), s == null || s.disconnect();
    for (const o of e.querySelectorAll(`${vs}[data-stuck]`))
      o.removeAttribute("data-stuck");
  };
}
const Ra = [];
function Ft(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((o, l) => n.set(o, l));
  const r = [], i = [], s = /* @__PURE__ */ new Set();
  for (const o of e)
    s.has(o) || (s.add(o), n.has(o) ? r.push(o) : i.push(o));
  return r.sort((o, l) => n.get(o) - n.get(l)), [...r, ...i];
}
function yn(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function Ia(e, t, n, r = {}) {
  var s;
  const i = Ft(e, n);
  return (s = r.disabledIds) != null && s.includes(t) ? i : i.includes(t) ? i.filter((o) => o !== t) : r.max !== void 0 && i.length >= r.max ? i : Ft([...i, t], n);
}
function bo(e, t, n, r, i = {}) {
  const s = Ft(e, r), o = new Set(t);
  if (!n) return s.filter((f) => !o.has(f));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), d = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - s.length), g = Ft([...o], r).filter((f) => l.has(f) && !s.includes(f) && !a.has(f)).slice(0, d);
  return g.length === 0 ? s : Ft([...s, ...g], r);
}
function wo(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((i, s) => i + (n.has(s) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function Fa(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), i = new Set(n);
  return e.reduce((s, o) => s + (r.has(o) && !i.has(o) ? 1 : 0), 0);
}
function bs(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: s,
    disabledIds: o,
    indicator: l = "box",
    onChange: a,
    onCommit: d,
    onToggle: g,
    onDraftChange: f
  } = e, [u, m] = he(() => Ft(n, r)), b = je(() => new Set(o ?? []), [o]), x = je(() => new Set(u), [u]), y = s !== void 0 && u.length >= s, k = !yn(u, n), v = ce((D) => {
    if (b.has(D)) return;
    const C = x.has(D), M = Ia(u, D, r, { max: s, disabledIds: o });
    yn(M, u) || (m(M), f == null || f(M), g == null || g(D, !C));
  }, [u, x, b, r, s, o, g, f]), N = ce((D) => {
    const C = D.filter((Q) => !b.has(Q)), M = wo(u, C), R = bo(u, C, M !== "all", r, { max: s, disabledIds: o });
    yn(R, u) || (m(R), f == null || f(R));
  }, [u, b, r, s, o, f]), A = ce((D, C = i ?? r) => {
    const M = bo(u, C, D, r, { max: s, disabledIds: o });
    yn(M, u) || (m(M), f == null || f(M));
  }, [u, i, r, s, o, f]), V = ce(() => {
    u.length !== 0 && (m([]), f == null || f([]));
  }, [u, f]), _ = ce((D) => {
    m(Ft(D ?? n, r));
  }, [n, r]), oe = ce(() => !d || yn(u, n) ? !1 : (d(Ft(u, r)), !0), [d, u, n, r]), te = ce(() => !a || yn(u, n) ? !1 : (a(Ft(u, r)), !0), [a, u, n, r]), p = ce((D) => wo(u, D), [u]);
  return {
    mode: t,
    indicator: l,
    draft: u,
    count: u.length,
    max: s,
    atMax: y,
    dirty: k,
    hiddenCount: Fa(u, r, i),
    isSelected: (D) => x.has(D),
    isDisabled: (D) => b.has(D),
    canToggle: (D) => !b.has(D) && (x.has(D) || !y),
    toggle: v,
    toggleGroup: N,
    setAll: A,
    clear: V,
    reset: _,
    commit: oe,
    flush: te,
    cancel: _,
    groupState: p
  };
}
const ws = Qt(null), Ha = () => Ut(ws), ks = Ra;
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
function Pu({ checked: e, onChange: t, disabled: n = !1, label: r, id: i, className: s = "", labelClassName: o = "", theme: l, variant: a = "pill", tone: d = "accent", block: g = !1 }) {
  const f = a !== "plain", { check: u } = dt(), m = u.checkboxBox, b = u.mark, x = u.labelFs, y = u.pillPadX, k = u.pillPadY, v = u.gap;
  return /* @__PURE__ */ U(
    "label",
    {
      className: `ui-press ui-checkbox ${f ? "ui-checkbox-pill rounded-lg" : ""} ${d === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${s}`,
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
        r != null && /* @__PURE__ */ h("span", { className: `ui-checkbox-label ${o}`, style: { fontSize: x }, children: r })
      ]
    }
  );
}
const ko = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", za = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Ka = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Oa = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Ba = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", _a = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Va = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function qa(e) {
  if (!Vt.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Wa({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i, reserve: s, roll: o = "up", coarseReveal: l = !1, children: a }) {
  const { iconButton: d, button: g } = dr(), f = i ?? g.gap, u = !!e, m = l && $t, b = m ? " delay-200" : "", x = m ? Ba : za, y = m ? _a : Ka, k = m ? Va : Oa, v = u && !n, N = !!t, A = r || !N, V = !v || N && !r, _ = qa(e), [oe, te] = he({ sig: _, node: e }), [p, D] = he(null);
  _ !== oe.sig && (te({ sig: _, node: e }), D(oe.node)), fe(() => {
    if (p == null) return;
    const R = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(R);
  }, [p]);
  const C = p == null ? e : /* @__PURE__ */ U("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ h("span", { "aria-hidden": !0, className: `ui-icon-roll-out${o === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: p }, `out:${oe.sig}`),
    /* @__PURE__ */ h("span", { className: `ui-icon-roll-in${o === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${_}`)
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
    v ? /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: `grid min-w-0 ${ko}${b} ${V ? `grid-cols-[1fr] ${y}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ h("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: M }) }) : /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: M }),
    /* @__PURE__ */ h("span", { "data-kit-label": !0, className: `grid min-w-0 ${ko}${b} ${A ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${x}`}`, children: /* @__PURE__ */ h("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ h(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${A ? "opacity-100" : `opacity-0 ${k}`} ${v ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${m ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${A ? "pl-0!" : ""}` : ""}`,
        style: v ? { "--kit-collapse-gap": `${f}px` } : { paddingLeft: f },
        children: s ? /* @__PURE__ */ U("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ h("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: s }),
          /* @__PURE__ */ h("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] });
}
const Lu = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function cr({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: s = !1,
  size: o = "default",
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
  onPointerDown: N,
  onPointerUp: A,
  onPointerCancel: V,
  disabled: _,
  ...oe
}) {
  const te = an(), p = t ?? (te == null ? void 0 : te.mode) ?? "light", D = n ?? $a(te), C = dt(), { button: M } = C, R = (S) => ({
    padding: `${S.py}px ${S.px}px`,
    fontSize: S.fs
  }), Q = R(M.subtle), H = R(M.primary), G = R(M.tab), P = "", re = "", ee = `${l ? "ui-reveal " : ""}ui-press ui-focus-fill inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ne = "rounded", W = "rounded-[var(--ui-radius-btn)]", E = {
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
      subtle: { base: `${P} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Z,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${P} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${P} text-rose-600 hover:bg-rose-50 focus-visible:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${P} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-200 focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Z,
      outline: {
        base: `${P} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${P} text-red-400 hover:bg-rose-950/40 focus-visible:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Se = oe["data-state"] === "open", Le = Me[p][e], le = e === "primary" || e === "solid" ? H : e.startsWith("tab") ? G : Q, De = M.minimal, Y = {
    padding: `${De.py}px ${De.px}px`,
    fontSize: De.fs,
    lineHeight: `${De.lineHeight}px`,
    border: "1px solid transparent"
  }, xe = M.gap, ke = M.iconOnly, qe = Math.round(ke * 0.5), Te = D === "emerald" ? "emerald" : D ? "blue" : null, Re = n === "emerald" ? "emerald" : n ? "blue" : (te == null ? void 0 : te.identityAccent) ?? "zinc", Oe = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", K = {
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
    de = `${W} ${Le.base} ${Se ? Le.open : ""}`, r && (de = `${de} ${i === "neutral" ? Oe : K[i]}`);
  const me = !!f && !s, ye = s ? { width: ke, height: ke, padding: 0, gap: 0 } : o === "minimal" ? { ...Y, gap: me ? 0 : xe } : { ...le, gap: me ? 0 : xe }, Ue = An(() => {
  }, _);
  return /* @__PURE__ */ h(
    "button",
    {
      type: y,
      "data-mode": p,
      "data-accent": te == null ? void 0 : te.accent,
      "data-surface": te == null ? void 0 : te.surface,
      "data-identity-accent": Re,
      className: `${ee} ${s ? "justify-center" : ""} ${me ? "group" : ""} ${de} ${x}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: ye,
      disabled: _,
      onPointerDown: (S) => {
        Ue.onPointerDown(S), N == null || N(S);
      },
      onPointerUp: (S) => {
        Ue.onPointerUp(S), A == null || A(S);
      },
      onPointerCancel: (S) => {
        Ue.onPointerCancel(), V == null || V(S);
      },
      onClick: (S) => v == null ? void 0 : v(S),
      ...oe,
      children: s ? /* @__PURE__ */ h(
        "span",
        {
          className: "inline-flex shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full",
          style: { width: qe, height: qe },
          children: k
        }
      ) : /* @__PURE__ */ h(
        Wa,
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
function Vr({
  checked: e,
  indeterminate: t = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: s = ""
}) {
  const { check: o } = dt(), l = i ?? o.selectionCheck;
  return r === "check" ? /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ h(Js, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ h(jr, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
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
  clear: s = !0,
  theme: o,
  className: l = ""
}) {
  const { check: a } = dt(), d = a.selectionFooterPadX, g = a.selectionFooterPadY, f = a.selectionFooterFs, u = o === "light" ? "light" : "dark", m = o === "emerald" ? "emerald" : o === "blue" ? !0 : void 0, b = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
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
        s && /* @__PURE__ */ h(
          cr,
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
          cr,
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
function Jt(e) {
  return !!e.isComposing || e.keyCode === 229;
}
function di(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function Es(e) {
  return e.pointerType !== "touch";
}
class ja {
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
    const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
    return s !== 0 || o !== 0;
  }
}
const jn = /* @__PURE__ */ new WeakMap(), Ri = /* @__PURE__ */ new WeakMap();
function Ga(e) {
  const t = new ja(), n = Ri.get(e);
  n && t.seedAt(n);
  const r = (o) => {
    t.handleMove(o);
  }, i = (o) => {
    t.handleDown(o);
  }, s = (o) => {
    t.handleCancel(o);
  };
  return e.addEventListener("pointermove", r, { capture: !0, passive: !0 }), e.addEventListener("pointerdown", i, { capture: !0, passive: !0 }), e.addEventListener("pointercancel", s, { capture: !0, passive: !0 }), {
    refs: 1,
    guard: t,
    cleanup: () => {
      e.removeEventListener("pointermove", r, { capture: !0 }), e.removeEventListener("pointerdown", i, { capture: !0 }), e.removeEventListener("pointercancel", s, { capture: !0 });
    }
  };
}
function Ya(e) {
  const t = jn.get(e);
  if (t)
    return t.refs += 1, t;
  const n = Ga(e);
  return jn.set(e, n), n;
}
function Xa(e) {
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
  fe(() => {
    if (e)
      return Ya(e), () => Xa(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  fe(() => {
    !e || n === void 0 || r === void 0 || Cs(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function Zr(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !Es(t)) return !1;
  const i = jn.get(r);
  if (i) return i.guard.acceptsMove(e);
  const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
  return s !== 0 || o !== 0;
}
function Ua(e) {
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
function Qa(e) {
  const t = Ua(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, i = r + t.clientHeight, s = e.getBoundingClientRect();
  return s.top < r - 0.5 || s.bottom > i + 0.5;
}
function Ii(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && Qa(n) && e.preventDefault();
}
const Za = 100;
let Vn = null;
function Ja(e) {
  Vn && Vn !== e && Vn(), Vn = e;
}
function xo(e) {
  Vn === e && (Vn = null);
}
function el(e, t) {
  if (!t || !Vt.isValidElement(e)) return {};
  const n = e.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((o) => typeof o == "string" && o.trim().length > 0) : !1) return {};
  const s = t.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return s ? { "aria-label": s } : {};
}
const So = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, tl = ({
  content: e,
  children: t,
  placement: n = "top"
}) => {
  const { tooltip: r } = dr(), i = r.px, s = r.py, o = r.fs, l = { padding: `${s}px ${i}px`, fontSize: o }, a = Yn(), d = bn(), f = Xn() === "next", [u, m] = he(!1), b = u && f && d ? Xt(d) : null, x = an(), y = ki(), [k, v] = he(null), [N, A] = he(!1), V = $(null), _ = $(null), oe = $(null), te = $(null), p = $(!1), D = $(!1);
  fe(() => {
    A(!0);
  }, []);
  const C = () => {
    te.current && (clearTimeout(te.current), te.current = null);
  }, M = $(null);
  M.current || (M.current = () => {
    C(), p.current = !1, D.current = !1, m(!1), v(null), xo(M.current);
  });
  const R = M.current, Q = () => {
    C(), m(!0), Ja(R);
  }, H = () => {
    C(), te.current = setTimeout(() => {
      te.current = null, !p.current && !D.current && R();
    }, Za);
  };
  fe(() => () => {
    te.current && clearTimeout(te.current), xo(R);
  }, [R]), fe(() => {
    if (f) return;
    const E = V.current, ae = _.current, ie = oe.current;
    if (!u || !E || !ae || !ie) return;
    let se = 0;
    const Z = cc(E, ae, () => {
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
      }).then(({ x: Se, y: Le, placement: le, middlewareData: De }) => {
        var xe, ke;
        if (Me !== se) return;
        const Y = le.split("-")[0];
        v({ x: Se, y: Le, side: Y, arrowX: (xe = De.arrow) == null ? void 0 : xe.x, arrowY: (ke = De.arrow) == null ? void 0 : ke.y });
      });
    });
    return () => {
      se++, Z();
    };
  }, [u, N, a, n, f]), fe(() => {
    if (!f) return;
    const E = V.current, ae = _.current, ie = oe.current;
    if (!u || !E || !ae || !ie) return;
    const se = E.ownerDocument, Z = se.defaultView;
    if (!Z) return;
    const Me = Xt(se);
    if (!Me || !Me.isConnected) return;
    let Se = !1, Le = 0, le = 0;
    const De = (Oe) => typeof Z.requestAnimationFrame == "function" ? Z.requestAnimationFrame(Oe) : Z.setTimeout(() => Oe(Date.now()), 16), Y = (Oe) => {
      typeof Z.cancelAnimationFrame == "function" ? Z.cancelAnimationFrame(Oe) : Z.clearTimeout(Oe);
    }, xe = () => {
      if (Se || !ae.isConnected) return;
      const Oe = Wr(Me), K = E.getBoundingClientRect(), de = Lr(
        { left: K.left, top: K.top, width: K.width, height: K.height },
        Oe.origin,
        Oe.scale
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
      }, ye = is(Oe, de), Ue = ++le;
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
        var Fe, Ne;
        if (Se || Ue !== le || !Number.isFinite(S) || !Number.isFinite(J)) return;
        const Pe = I.split("-")[0];
        v({ x: S, y: J, side: Pe, arrowX: (Fe = Ce.arrow) == null ? void 0 : Fe.x, arrowY: (Ne = Ce.arrow) == null ? void 0 : Ne.y });
      }).catch(() => {
      });
    }, ke = () => {
      Se || Le || (Le = De(() => {
        Le = 0, Se || xe();
      }));
    };
    xe();
    const qe = Gn(Z, se, { onChange: ke }), Te = Z.ResizeObserver ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
    let Re = null;
    return Te && (Re = new Te(ke), Re.observe(E), Re.observe(ae)), () => {
      Se = !0, le += 1, Le && Y(Le), qe(), Re == null || Re.disconnect();
    };
  }, [u, N, n, f]);
  const G = k ? k.side === "top" ? { top: "100%", left: k.arrowX, borderTopColor: "var(--ui-tooltip-bg)" } : k.side === "bottom" ? { bottom: "100%", left: k.arrowX, borderBottomColor: "var(--ui-tooltip-bg)" } : k.side === "left" ? { left: "100%", top: k.arrowY, borderLeftColor: "var(--ui-tooltip-bg)" } : { right: "100%", top: k.arrowY, borderRightColor: "var(--ui-tooltip-bg)" } : {};
  fe(() => {
    var ie;
    if (!u) return;
    const E = ((ie = V.current) == null ? void 0 : ie.ownerDocument) ?? document, ae = (se) => {
      var Me, Se;
      const Z = se.target;
      Z && ((Me = V.current) != null && Me.contains(Z) || (Se = _.current) != null && Se.contains(Z) || R());
    };
    return E.addEventListener("pointerdown", ae, !0), () => E.removeEventListener("pointerdown", ae, !0);
  }, [u, R]);
  const P = el(t, e), re = Vt.isValidElement(t) ? t.props : null, ee = e && Object.keys(P).length === 0 && !(re != null && re["aria-describedby"]) ? { "aria-describedby": y } : {}, ne = Vt.isValidElement(t) ? Vt.cloneElement(t, { ...P, ...ee }) : t, W = /* @__PURE__ */ U(
    "div",
    {
      ref: _,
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
      ref: V,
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
        N && xi(
          W,
          f ? b ?? a ?? document.body : a ?? document.body
        )
      ]
    }
  );
}, Fi = Qt("dark"), Ts = () => Ut(Fi), Hi = Qt({ "data-theme": "dark" }), nl = () => Ut(Hi);
function yr() {
  const { menu: e } = dt();
  return {
    padding: `${e.row.py}px ${e.row.px}px`,
    fontSize: `${e.row.fs}px`,
    lineHeight: `${e.row.lineHeight}px`
  };
}
function rl() {
  const { menu: e } = dt();
  return {
    paddingLeft: `${e.row.px + e.indent}px`
  };
}
function Ds() {
  const { menu: e } = dt();
  return {
    padding: `${e.group.pyTop}px ${e.group.px}px ${e.group.pyBottom}px`,
    fontSize: `${e.group.fs}px`,
    lineHeight: `${e.group.lineHeight}px`
  };
}
function il() {
  const { menu: e } = dt();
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
  return Vt.Children.forEach(e, (n) => {
    if (typeof n == "string" || typeof n == "number")
      t.push(String(n));
    else if (Vt.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && t.push(String(r));
    }
  }), t.join(" ").trim();
}
const Ki = Qt({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Jr = Qt(null), Oi = () => Ut(Jr), Ns = Qt({ query: "", setQuery: () => {
} }), ol = () => Ut(Ns), As = Qt(null), sl = () => Ut(As), cl = () => !0;
function Bi(e) {
  const t = $([]), [n, r] = he(-1), [i, s] = he(!1), [o, l] = he(0), a = ce((b) => (t.current = [...t.current, b], l((x) => x + 1), () => {
    t.current = t.current.filter((x) => x !== b), l((x) => x + 1);
  }), []), d = $(-1), g = $(!1), f = ce((b, x) => {
    const y = x === "pointer";
    d.current === b && g.current === y || (d.current = b, g.current = y, r(b), s(y));
  }, []), u = ce(() => {
    g.current && (g.current = !1, d.current = -1, s(!1), r(-1));
  }, []);
  return je(() => ({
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
  }), [n, i, o, a, f, u, e]);
}
function al(e) {
  const t = Oi(), n = $(t);
  n.current = t;
  const r = $(null);
  fe(() => {
    var d, g;
    const a = { label: e.label(), activate: e.activate, group: ((d = e.group) == null ? void 0 : d.trim()) || void 0, itemId: e.itemId };
    return r.current = a, (g = n.current) == null ? void 0 : g.register(a);
  }, []);
  const i = t && r.current ? t.items.indexOf(r.current) : -1, s = !!t && !e.disabled && i >= 0 && i === t.highlightedIndex;
  return { api: t, myIndex: i, highlighted: s, setPointer: (a) => {
    !e.disabled && t && a >= 0 && t.setHighlighted(a, "pointer");
  }, pointerMove: (a) => {
    !e.disabled && t && i >= 0 && Zr(a.nativeEvent) && t.setHighlighted(i, "pointer");
  } };
}
function _i(e, t, n, r) {
  const i = $(-1);
  i.current = t.highlightedIndex;
  const s = $(t);
  s.current = t;
  const o = $(e);
  o.current = e;
  const l = $(r);
  l.current = r;
  const a = $({ text: "", time: 0 }), d = $(!1);
  d.current || (d.current = !0, n.current = (g) => {
    var x, y, k, v, N, A;
    if (!o.current) return;
    const f = (x = l.current) == null ? void 0 : x.onSelectAll;
    if (f && (g.metaKey || g.ctrlKey) && g.key.toLowerCase() === "a") {
      g.preventDefault(), g.stopImmediatePropagation(), f();
      return;
    }
    const u = g.target;
    if (!!u && !!u.closest("input, textarea, [contenteditable]") && (g.key.length === 1 || g.key === "Enter" || g.key === "Escape")) {
      const V = (k = (y = l.current) == null ? void 0 : y.onFieldKey) == null ? void 0 : k.call(y, g);
      (!!((v = l.current) != null && v.onFieldKey) || s.current.items.length > 0) && (g.stopImmediatePropagation(), V && g.preventDefault());
      return;
    }
    const b = s.current.items;
    if (b.length !== 0) {
      if (g.key === "ArrowDown" || g.key === "ArrowUp") {
        g.preventDefault(), g.stopImmediatePropagation();
        const V = g.key === "ArrowDown" ? 1 : -1, _ = (i.current + V + b.length) % b.length;
        s.current.setHighlighted(_, "keyboard");
      } else if (g.key === "ArrowRight") {
        g.preventDefault(), g.stopImmediatePropagation();
        const V = i.current;
        V >= 0 && V < b.length && b[V].submenu && b[V].activate();
      } else if (g.key === "ArrowLeft")
        g.preventDefault(), g.stopImmediatePropagation(), (A = (N = l.current) == null ? void 0 : N.onCloseSub) == null || A.call(N);
      else if (g.key === "Enter" || g.key === " ") {
        g.preventDefault(), g.stopImmediatePropagation();
        const V = i.current;
        V >= 0 && V < b.length && b[V].activate();
      } else if (g.key.length === 1 && !g.ctrlKey && !g.metaKey && !g.altKey) {
        g.preventDefault(), g.stopImmediatePropagation();
        const V = Date.now(), _ = (V - a.current.time > 500 ? "" : a.current.text) + g.key.toLowerCase();
        if (a.current = { text: _, time: V }, !_) return;
        const oe = i.current + 1;
        for (let te = 0; te < b.length; te++) {
          const p = (oe + te) % b.length;
          if (b[p].label.toLowerCase().startsWith(_)) {
            s.current.setHighlighted(p, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Vi(e, t, n, r, i, s, o) {
  const l = $(t);
  l.current = t;
  const a = $(e);
  a.current = e;
  const d = $(i);
  d.current = i;
  const g = $(o == null ? void 0 : o.ignoreFields);
  g.current = o == null ? void 0 : o.ignoreFields;
  const f = $(o == null ? void 0 : o.selectAll);
  f.current = o == null ? void 0 : o.selectAll;
  const u = $(!1);
  u.current || (u.current = !0, s.current = (m) => {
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
    const s = i.currentTarget, o = s.querySelector("[data-menu-items]") ?? s;
    o.scrollHeight > o.clientHeight && (i.preventDefault(), o.scrollTop += i.deltaY);
  });
}
function ar(e, t, n) {
  if (!e || !t || (Nn(e, "nearest", t), n.width <= 0 || n.height <= 0)) return;
  const r = t.getBoundingClientRect(), i = Math.max(r.top + t.clientTop, n.y), s = Math.min(r.top + t.clientTop + t.clientHeight, n.y + n.height);
  s <= i || ss(e, { x: n.x, y: i, width: n.width, height: s - i });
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
function ll({
  open: e,
  onClose: t,
  onOpenChange: n,
  trigger: r,
  align: i = "left",
  width: s,
  theme: o,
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
  onEscapeKeyDown: N
}) {
  const A = an(), V = ps(o, A), _ = V.theme, [oe, te] = he([]), [p, D] = he(null), C = Yn(), M = bn(), R = Xn(), Q = R === "next", [H, G] = he(e), P = (e || H) && Q && M ? Xt(M) : null, re = Q ? P ?? void 0 : C ?? void 0;
  Qr(M);
  const ee = $(null), ne = $(null), W = $(e);
  W.current = e;
  const [E, ae] = he(""), ie = u && y !== void 0, se = ie ? y : E, Z = ie ? k ?? (() => {
  }) : ae, Me = $(y ?? "");
  fe(() => {
    e || (Me.current = y ?? "");
  }, [e, y]);
  const Se = ie && se === Me.current ? "" : se, Le = ki(), le = $(null), De = dt(), Y = De.menu.input, xe = {
    padding: `${Y.py}px ${Y.px}px`,
    fontSize: `${Y.fs}px`,
    lineHeight: `${Y.lineHeight}px`
  }, ke = De.iconButton, [qe, Te] = he(0), Re = u && !ie;
  fe(() => {
    var Ee;
    if (!Re || !e) return;
    const L = (Ee = ne.current) == null ? void 0 : Ee.querySelector("[data-menu-items]");
    if (!L) return;
    const j = () => Te(L.offsetWidth - L.clientWidth);
    j();
    const ve = new ResizeObserver(j);
    return ve.observe(L), () => ve.disconnect();
  }, [e, Re, se]);
  const Oe = je(() => {
    if (!u) return;
    const L = Se.trim().toLowerCase();
    return L ? (j) => {
      var ve;
      return x ? x(L, j.label, j.group) : j.label.toLowerCase().includes(L) || (((ve = j.group) == null ? void 0 : ve.toLowerCase().includes(L)) ?? !1);
    } : cl;
  }, [Se, u, x]), K = Bi(Oe), de = u && Se.trim() !== "" && K.items.length === 0, me = !!v, ye = Re || me, Ue = K.allItems.map((L) => L.itemId).filter((L) => !!L), S = K.items.map((L) => L.itemId).filter((L) => !!L), J = bs({
    mode: "draft",
    selectedIds: (v == null ? void 0 : v.selectedIds) ?? ks,
    itemIds: Ue,
    visibleIds: S,
    max: v == null ? void 0 : v.max,
    disabledIds: v == null ? void 0 : v.disabledIds,
    indicator: v == null ? void 0 : v.indicator,
    onCommit: v == null ? void 0 : v.onCommit
  }), I = $(J.reset);
  I.current = J.reset;
  const Ce = typeof (v == null ? void 0 : v.commitLabel) == "function" ? v.commitLabel(J.count) : (v == null ? void 0 : v.commitLabel) ?? `Select ${J.count}`;
  fe(() => {
    if (e)
      return G(!0), ie || ae(""), K.setHighlighted(f ?? -1, "keyboard"), I.current(), cs(() => {
        n == null || n(!1), t == null || t();
      });
    te([]);
  }, [e, f, n, t]), fe(() => {
    if (!e || !M) return;
    const L = (j) => {
      if (j.pointerType !== "touch") return;
      const ve = j.target;
      ve && (ne.current && ne.current.contains(ve) || ee.current && ee.current.contains(ve) || ve instanceof Element && ve.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), t == null || t()));
    };
    return M.addEventListener("pointerdown", L, { capture: !0 }), () => M.removeEventListener("pointerdown", L, { capture: !0 });
  }, [e, M, n, t]);
  const Pe = ce(() => {
    const L = ee.current;
    if (!L || !L.isConnected) return null;
    const j = L.getBoundingClientRect();
    return { left: j.left, top: j.top, width: j.width, height: j.height };
  }, []), Fe = gr({
    visible: e,
    morph: a,
    anchor: Pe,
    onClosed: () => G(!1)
  }), Ne = $(() => {
  }), O = $(() => {
  }), q = $(() => {
  }), ge = ce((L) => {
    if (L.key === "Enter") {
      if (Jt(L)) return !0;
      const j = K.highlightedIndex, ve = K.items[j >= 0 ? j : 0];
      return ve == null || ve.activate(), !0;
    }
    return L.key === "Escape" ? (n == null || n(!1), t == null || t(), !0) : !1;
  }, [K, n, t]);
  _i(e && oe.length === 0, K, Ne, {
    onFieldKey: ge,
    onSelectAll: me ? () => J.setAll(!0) : void 0
  }), qi(e, O), Vi(e, K, Ne, ne, oe.length > 0, q, {
    ignoreFields: ie,
    selectAll: me
  });
  const pe = $(null), $e = ce((L) => {
    var j;
    if (L) {
      L.addEventListener("keydown", Ne.current, { capture: !0 }), L.addEventListener("wheel", O.current, { passive: !1 });
      const ve = L.ownerDocument;
      pe.current = ve, ve.addEventListener("keydown", q.current, { capture: !0 }), It(!0);
    } else
      (j = pe.current) == null || j.removeEventListener("keydown", q.current, { capture: !0 }), pe.current = null, It(!1);
    ne.current = L, Fe(L);
  }, [Fe]), [ze, tt] = he({ top: 0, left: 0, maxH: Ta, side: "bottom", ready: !1 }), [mt, nt] = he(0), [Ae, It] = he(!1);
  fe(() => {
    e && ee.current && nt(ee.current.getBoundingClientRect().width);
  }, [e]), Pi({
    anchorRef: ee,
    panelRef: ne,
    open: e && Ae && R === "legacy",
    maxHeight: g,
    onPosition: tt
  }), Ur({
    anchor: ee,
    panelRef: ne,
    layer: P,
    open: e && Ae && R === "next",
    maxHeight: g,
    placement: "bottom-start",
    gap: 4,
    padding: 8,
    onPosition: tt
  });
  const Ge = mr({ enabled: e });
  fe(() => {
    if (!e) return;
    const L = M == null ? void 0 : M.activeElement;
    !L || typeof L.closest != "function" || L.closest("input, textarea, [contenteditable]") && Ge.revealElement(L);
  }, [e, Ge, M]);
  const [St, ln] = he({ top: !1, bottom: !1 });
  fe(() => {
    if (!e || !Ae) {
      ln((rt) => rt.top || rt.bottom ? { top: !1, bottom: !1 } : rt);
      return;
    }
    const L = ne.current;
    if (!L) return;
    const j = ye ? L.querySelector("[data-menu-items]") : L;
    if (!j) return;
    const ve = (rt, Zt) => {
      ln((nn) => nn.top === rt && nn.bottom === Zt ? nn : { top: rt, bottom: Zt });
    }, Ee = () => {
      ve(
        j.scrollTop > 1,
        j.scrollTop + j.clientHeight < j.scrollHeight - 1
      );
    };
    Ee(), j.addEventListener("scroll", Ee, { passive: !0 });
    const we = typeof ResizeObserver < "u" ? new ResizeObserver(Ee) : null;
    we == null || we.observe(j);
    const We = typeof MutationObserver < "u" ? new MutationObserver(Ee) : null;
    We == null || We.observe(j, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Qe = j.ownerDocument.defaultView;
    return Qe == null || Qe.addEventListener("resize", Ee), () => {
      j.removeEventListener("scroll", Ee), we == null || we.disconnect(), We == null || We.disconnect(), Qe == null || Qe.removeEventListener("resize", Ee);
    };
  }, [e, Ae, ye, ze.maxH, ze.ready, ze.top, ze.left, E]), fe(() => {
    var L;
    if (ze.ready && e) {
      if (u) {
        (L = le.current ?? ee.current) == null || L.focus({ preventScroll: !0 });
        return;
      }
      const j = ne.current;
      j && j.ownerDocument.activeElement !== j && !j.contains(j.ownerDocument.activeElement) && j.focus({ preventScroll: !0 });
    }
  }, [ze.ready, e, u]), fe(() => {
    if (!e || !u) return;
    if (K.items.length === 0) {
      K.highlightedIndex !== -1 && K.setHighlighted(-1, "keyboard");
      return;
    }
    const L = K.highlightedIndex;
    (L < 0 || L >= K.items.length) && K.setHighlighted(0, "keyboard");
  }, [e, se, u, K.items.length]), Ve(() => {
    if (!e || !Ae) return;
    const L = ne.current;
    if (!L) return;
    const j = ye ? L.querySelector("[data-menu-items]") ?? L : L, ve = () => {
      if (K.highlightedIndex < 0 || K.pointerDriven) return;
      const we = L.querySelector(`[data-ei="${K.highlightedIndex}"]`);
      ar(we, j, Ge.viewport);
    };
    if (ve(), typeof ResizeObserver > "u") return;
    const Ee = new ResizeObserver(ve);
    return Ee.observe(j), () => Ee.disconnect();
  }, [e, Ae, ye, K.highlightedIndex, K.pointerDriven, Ge.viewport, ze]);
  const ft = ce((L) => {
    if (!(!L && !W.current)) {
      if (!L && pt.current) {
        if (ie) return;
        yt.current = !0;
      }
      n ? n(L) : L || t == null || t();
    }
  }, [n, t]), Ht = $(H);
  Ht.current = H;
  const pt = $(!1), yt = $(!1), vt = ce(() => {
    if (!W.current && Ht.current) {
      if (yt.current) {
        yt.current = !1, pt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), bt = Vt.isValidElement(r) ? r : null, Lt = $(!1), wt = ce(() => {
    const L = ee.current;
    L && (Lt.current = !0, L.focus({ preventScroll: !0 }), setTimeout(() => {
      Lt.current = !1;
    }, 0));
  }, []), zt = bt ? Vt.cloneElement(bt, {
    ref: (L) => {
      ee.current = L;
      const j = bt.props.ref;
      typeof j == "function" ? j(L) : j && (j.current = L);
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
      "aria-controls": e ? `${Le}-content` : void 0,
      "aria-activedescendant": e && K.highlightedIndex >= 0 ? `${Le}-opt-${K.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (L) => {
      var j, ve;
      (ve = (j = bt.props).onPointerDownCapture) == null || ve.call(j, L), pt.current = !0, yt.current = !1, setTimeout(() => {
        pt.current = !1;
      }, 0);
    },
    onPointerDown: (L) => {
      var j, ve, Ee;
      if ((ve = (j = bt.props).onPointerDown) == null || ve.call(j, L), Cs(((Ee = L.currentTarget) == null ? void 0 : Ee.ownerDocument) ?? M, L), ie) {
        L.preventDefault();
        const we = W.current;
        we || n == null || n(!0);
        const We = ee.current;
        We == null || We.focus(), !we && We instanceof HTMLInputElement && We.select();
      } else !W.current && Ht.current && !yt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (L) => {
      var j, ve;
      (ve = (j = bt.props).onKeyDownCapture) == null || ve.call(j, L), ie && L.key === " " && L.stopPropagation();
    },
    onClick: (L) => {
      var j, ve;
      (ve = (j = bt.props).onClick) == null || ve.call(j, L), vt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (L) => {
      var j, ve;
      if (Lt.current) {
        Lt.current = !1;
        return;
      }
      (ve = (j = bt.props).onFocus) == null || ve.call(j, L);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (L) => {
      var ve, Ee, we, We;
      if ((Ee = (ve = bt.props).onBlur) == null || Ee.call(ve, L), !ie || !W.current) return;
      const j = L.relatedTarget;
      j && ((we = ne.current) != null && we.contains(j) || (We = ee.current) != null && We.contains(j)) || setTimeout(() => {
        var Zt;
        const Qe = ee.current;
        if (!Qe || !W.current) return;
        const rt = Qe.ownerDocument.activeElement;
        rt && (Qe.contains(rt) || (Zt = ne.current) != null && Zt.contains(rt)) || (n == null || n(!1), t == null || t());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (L) => {
      var j, ve;
      if ((ve = (j = bt.props).onKeyDown) == null || ve.call(j, L), !(!ie || !W.current)) {
        if (L.key === "ArrowDown" || L.key === "ArrowUp") {
          L.preventDefault();
          const Ee = K.items;
          if (Ee.length === 0) return;
          const we = L.key === "ArrowDown" ? 1 : -1, We = (K.highlightedIndex + we + Ee.length) % Ee.length;
          K.setHighlighted(We, "keyboard");
        } else if (L.key === "Enter") {
          if (L.preventDefault(), Jt(L)) return;
          const Ee = K.highlightedIndex, we = K.items[Ee >= 0 ? Ee : 0];
          we == null || we.activate();
        }
      }
    }
  }) : r, tn = /* @__PURE__ */ U("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ U("div", { style: { fontSize: De.menu.row.fs }, className: "font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Se.trim(),
      "”"
    ] }),
    /* @__PURE__ */ h("div", { style: { fontSize: De.meta.fs }, className: "mt-0.5 text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), un = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${ye ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return fe(() => {
    if (!e || !Ae) return;
    const L = ne.current;
    if (!L) return;
    const j = L.querySelector("[data-menu-items]") ?? L;
    return Li(j);
  }, [e, Ae, ye]), /* @__PURE__ */ U(gt.Root, { open: e || H, onOpenChange: ft, modal: !1, children: [
    /* @__PURE__ */ h(gt.Trigger, { asChild: !0, children: zt }),
    /* @__PURE__ */ h(gt.Portal, { container: re, children: /* @__PURE__ */ h(Fi.Provider, { value: _, children: /* @__PURE__ */ h(Hi.Provider, { value: V.attrs, children: /* @__PURE__ */ h(Ki.Provider, { value: { chain: oe, setChain: te, morph: a, keyboardOpened: p, setKeyboardOpened: D }, children: /* @__PURE__ */ h(Jr.Provider, { value: K, children: /* @__PURE__ */ h(Ns.Provider, { value: { query: se, setQuery: Z }, children: /* @__PURE__ */ h(ws.Provider, { value: me ? J : null, children: /* @__PURE__ */ h(As.Provider, { value: Le, children: /* @__PURE__ */ U(
      gt.Content,
      {
        id: `${Le}-content`,
        ref: $e,
        onEscapeKeyDown: N,
        onPointerMoveCapture: Ii,
        tabIndex: ie ? void 0 : -1,
        ...V.attrs,
        "data-ui-fixed": !0,
        className: `${un} ${s || ""} ${d || ""}`,
        style: {
          touchAction: "manipulation",
          position: Q ? "absolute" : "fixed",
          left: ze.left,
          top: ze.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: s ? void 0 : mt || void 0,
          maxHeight: ze.maxH,
          visibility: ze.ready ? "visible" : "hidden"
        },
        onPointerLeave: K.pointerLeave,
        onPointerDownOutside: (L) => {
          const j = L.target;
          j != null && j.closest('[role="menu"], [data-radix-menu-content]') && L.preventDefault(), j && ee.current && ee.current.contains(j) && L.preventDefault();
        },
        onInteractOutside: (L) => {
          L.type === "dismissableLayer.focusOutside" && oe.length > 0 && L.preventDefault();
        },
        onFocusCapture: ie ? (L) => {
          L.target === L.currentTarget && (L.stopPropagation(), wt());
        } : void 0,
        onFocusOutside: (L) => {
          const j = L.target, ve = j instanceof Element ? j : (j == null ? void 0 : j.parentElement) ?? null, Ee = ee.current;
          if (ve && Ee && (ve === Ee || Ee.contains(ve) || ve.contains(Ee))) {
            L.preventDefault();
            return;
          }
          ve != null && ve.closest(
            '[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]'
          ) && L.preventDefault();
        },
        onCloseAutoFocus: ie ? (L) => {
          L.preventDefault(), wt();
        } : void 0,
        children: [
          Re && /* @__PURE__ */ h("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: qe }, children: /* @__PURE__ */ U("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: xe, children: [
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
                onChange: (L) => Z(L.target.value),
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
                onPointerDown: (L) => L.stopPropagation(),
                onClick: () => {
                  var L;
                  Z(""), (L = le.current) == null || L.focus();
                },
                children: /* @__PURE__ */ h(ur, { style: { width: ke.icon, height: ke.icon } })
              }
            ) : /* @__PURE__ */ h("span", { className: "shrink-0", style: { width: ke.icon, height: ke.icon } })
          ] }) }),
          ye ? /* @__PURE__ */ U("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ h(Ar, { edge: "top", show: St.top }),
            l,
            de && tn,
            /* @__PURE__ */ h(Ar, { edge: "bottom", show: St.bottom })
          ] }) : /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h(Ar, { edge: "top", show: St.top }),
            l,
            de && tn,
            /* @__PURE__ */ h(Ar, { edge: "bottom", show: St.bottom })
          ] }),
          me && (v == null ? void 0 : v.footer) !== !1 && /* @__PURE__ */ h(
            Ss,
            {
              count: J.count,
              max: v == null ? void 0 : v.max,
              hiddenCount: (v == null ? void 0 : v.hiddenNote) === !1 ? 0 : J.hiddenCount,
              clear: (v == null ? void 0 : v.clear) !== !1,
              theme: _,
              onClear: J.clear,
              hero: {
                label: Ce,
                onClick: () => {
                  J.commit(), ft(!1);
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
function ul({
  item: e,
  isActive: t,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: s,
  d: o
}) {
  const l = An(() => s(e.id));
  return /* @__PURE__ */ h(
    gt.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${o.rowText} ${t ? "" : o.rowTextHover}`,
      onSelect: (a) => {
        if (l.takeGhost()) {
          a.preventDefault();
          return;
        }
        if (l.suppressSelect()) {
          i || a.preventDefault();
          return;
        }
        i || a.preventDefault(), s(e.id);
      },
      onClick: l.onClick,
      onPointerDown: l.onPointerDown,
      onPointerUp: l.onPointerUp,
      onPointerCancel: l.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ h("span", { className: `truncate ${t ? o.rowActiveText : ""}`, children: r ? r(e) : e.name })
    }
  );
}
function jt({ onActivate: e, disabled: t, className: n, style: r, children: i, ...s }) {
  const o = An(e, !!t);
  return /* @__PURE__ */ h(
    gt.Item,
    {
      ...s,
      disabled: t,
      style: r,
      className: n,
      onSelect: (l) => {
        l.preventDefault(), !o.takeGhost() && (o.suppressSelect() || t || e());
      },
      onClick: o.onClick,
      onPointerDown: o.onPointerDown,
      onPointerUp: o.onPointerUp,
      onPointerCancel: o.onPointerCancel,
      onTouchStart: () => {
      },
      children: i
    }
  );
}
function Ru({
  open: e,
  onClose: t,
  items: n,
  activeId: r,
  onSelect: i,
  onRename: s,
  onDuplicate: o,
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
  itemLabel: N,
  trigger: A,
  minItems: V = 1,
  itemRender: _,
  morph: oe = !0,
  contentClassName: te,
  itemActions: p,
  footerActions: D
}) {
  const C = zi(), M = dt(), R = yr(), Q = il(), H = M.menu.actionButton, G = { width: H.box, height: H.box }, [P, re] = he(null), [ee, ne] = he(""), [W, E] = he(null), ae = $(ee);
  ae.current = ee;
  const ie = $(null), se = $(null), [Z, Me] = he(null), Se = ce((S) => {
    se.current = S, Me(S);
  }, []), Le = mr({ enabled: P !== null }), le = $(Le.viewport);
  Le.viewport.width > 0 && Le.viewport.height > 0 && (le.current = Le.viewport);
  const De = $(null), Y = ce(() => {
    ar(ie.current, se.current, le.current);
  }, []), xe = ys({
    open: e,
    scroller: () => se.current,
    row: () => {
      var S;
      return ((S = se.current) == null ? void 0 : S.querySelector('[data-active="1"]')) ?? null;
    }
  });
  fe(() => {
    if (!e) return;
    const S = (I) => {
      var ge, pe;
      const Ce = I.target;
      if (Ce && Ce.closest("input, textarea, [contenteditable]")) {
        if (P && Ce === ie.current)
          if (I.key === "Enter") {
            if (I.preventDefault(), I.stopImmediatePropagation(), Jt(I)) return;
            qe();
          } else I.key === "Escape" && (I.preventDefault(), I.stopImmediatePropagation(), Te());
        return;
      }
      const Pe = (ge = se.current) == null ? void 0 : ge.closest(".ui-menu");
      if (!Pe || !Pe.contains(I.target)) return;
      const Fe = Pe.ownerDocument, Ne = [...Pe.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], O = [...Pe.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], q = [...Ne, ...O];
      if (I.key === "ArrowDown" || I.key === "ArrowUp") {
        I.preventDefault(), I.stopImmediatePropagation();
        const $e = Fe.activeElement;
        let ze = $e ? q.indexOf($e) : -1;
        if (ze < 0 && $e) {
          const Ae = $e.closest("[data-im-row]"), It = Ae == null ? void 0 : Ae.querySelector('[role="menuitem"]:first-child');
          It && (ze = Ne.indexOf(It));
        }
        const tt = I.key === "ArrowDown" ? 1 : -1, mt = ze < 0 ? tt === 1 ? 0 : q.length - 1 : (ze + tt + q.length) % q.length, nt = q[mt];
        nt == null || nt.focus({ preventScroll: !0 }), Nn((nt == null ? void 0 : nt.closest("[data-im-row]")) ?? nt, "nearest", se.current);
        return;
      }
      if (I.key === "ArrowLeft" || I.key === "ArrowRight") {
        const $e = Fe.activeElement, ze = $e == null ? void 0 : $e.closest("[data-im-row]");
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
  }, [e, P, Z]), Ve(() => {
    if (!P) return;
    De.current = P;
    const S = ie.current;
    S && (S.focus({ preventScroll: !0 }), S.select(), Y());
  }, [P, Y]), Ve(() => {
    if (!P) return;
    Y();
    const S = se.current;
    if (!S || typeof ResizeObserver > "u") return;
    const J = new ResizeObserver(() => Y());
    return J.observe(S), () => J.disconnect();
  }, [P, Z, Le.viewport, Y]), fe(() => {
    if (!P) return;
    const S = n.find((Pe) => Pe.id === P);
    S && !ee && ne(S.name);
    const J = requestAnimationFrame(() => {
      const Pe = ie.current;
      Pe && (Pe.focus({ preventScroll: !0 }), Pe.select(), Y());
    });
    let I = 0;
    const Ce = window.setInterval(() => {
      const Pe = ie.current;
      if (I++, !Pe || I > 12) {
        clearInterval(Ce);
        return;
      }
      Pe.ownerDocument.activeElement !== Pe && (Pe.focus({ preventScroll: !0 }), Pe.select(), Y());
    }, 50);
    return () => {
      cancelAnimationFrame(J), clearInterval(Ce);
    };
  }, [P, Y]), fe(() => {
    if (P) return;
    const S = De.current;
    if (!S) return;
    De.current = null;
    const J = se.current, I = J == null ? void 0 : J.closest('[role="menu"]');
    if (!I || !J) return;
    const Ce = Array.from(J.querySelectorAll("[data-im-row]")).find((Fe) => Fe.getAttribute("data-im-row") === S) ?? null, Pe = (Ce == null ? void 0 : Ce.querySelector('[role="menuitem"]')) ?? I;
    Pe.isConnected && (Pe.focus({ preventScroll: !0 }), Ce && ar(Ce, J, le.current));
  }, [P]), fe(() => {
    if (P) {
      const S = n.find((J) => J.id === P);
      S && !ee && ne(S.name);
    }
  }, [P, n]);
  const ke = (S, J) => {
    E(null), re(S), ne(J);
  }, qe = () => {
    if (!P) return;
    const S = ae.current.trim(), J = n.some((Ce) => Ce.id === P);
    if (!S) {
      if (!J) {
        const Ce = s(P, S);
        if (typeof Ce == "string" && Ce) {
          E(Ce);
          return;
        }
      }
      re(null), ne(""), E(null);
      return;
    }
    const I = s(P, S);
    if (typeof I == "string" && I) {
      E(I);
      return;
    }
    E(null), re(null), ne("");
  }, Te = () => {
    re(null), ne(""), E(null);
  }, Re = N || v.replace(/S$/, "").replace(/s$/, ""), Oe = () => {
    re(null), ne(""), E(null), t(!1);
  }, K = () => {
    if (!a) return;
    const S = a();
    if (!S) return;
    const J = typeof S == "string" ? S : S.id, I = typeof S == "string" ? "" : S.name ?? "";
    J && ke(J, I);
  }, de = !!P && !n.some((S) => S.id === P), me = `new ${Re}`, ye = (S, J) => /* @__PURE__ */ U(st, { children: [
    /* @__PURE__ */ h("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ h(
      "input",
      {
        ref: ie,
        value: ee,
        "aria-label": S ? `Name new ${Re}` : `Rename ${J}`,
        onFocus: Y,
        onChange: (I) => {
          ne(I.target.value), W && E(null);
        },
        onKeyDown: (I) => {
          if (I.key === "Enter") {
            if (I.preventDefault(), I.stopPropagation(), Jt(I)) return;
            qe();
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
      jt,
      {
        "aria-label": S ? `Create ${Re}` : `Confirm rename ${J}`,
        title: S ? `Create ${Re}` : `Confirm rename ${J}`,
        className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${C.editConfirm}`,
        style: G,
        onActivate: () => qe(),
        children: /* @__PURE__ */ h(jr, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
      }
    ),
    /* @__PURE__ */ h(
      jt,
      {
        "aria-label": S ? `Cancel new ${Re}` : `Cancel rename ${J}`,
        title: S ? `Cancel new ${Re}` : `Cancel rename ${J}`,
        className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${C.editCancel}`,
        style: G,
        onActivate: () => Te(),
        children: /* @__PURE__ */ h(ur, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
      }
    )
  ] }), Ue = W ? /* @__PURE__ */ h(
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
    ll,
    {
      open: e,
      onOpenChange: (S) => {
        if (S)
          re(null), ne(""), E(null);
        else {
          const J = !!P && n.some((I) => I.id === P);
          P && J && ee.trim() && s(P, ee.trim()), re(null), ne(""), E(null);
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
        P && J && J.closest("input, textarea, [contenteditable]") && S.preventDefault();
      },
      children: [
        /* @__PURE__ */ h("div", { style: Q, className: "shrink-0 font-semibold uppercase tracking-wider ui-label", children: v }),
        /* @__PURE__ */ h("div", { ref: Se, "data-im-list": !0, onPointerEnter: xe.engage, onPointerDown: xe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: n.map((S) => {
          const J = S.id === r, I = P === S.id, Ce = S.name.trim() || "item", Pe = !!S.builtin, Fe = (p == null ? void 0 : p(S)) ?? [];
          return /* @__PURE__ */ U(Vt.Fragment, { children: [
            /* @__PURE__ */ h("div", { "data-im-row": S.id, "data-active": J ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${J || I ? C.rowActiveBg : C.rowHoverBg} ${P && !I ? "opacity-40 pointer-events-none" : ""}`, children: I ? ye(!1, Ce) : /* @__PURE__ */ U(st, { children: [
              /* @__PURE__ */ h(
                ul,
                {
                  item: S,
                  isActive: J,
                  itemSize: R,
                  itemRender: _,
                  closeOnSelect: m,
                  onSelect: i,
                  d: C
                }
              ),
              Fe.map((Ne, O) => {
                const q = b || !!Ne.disabled, ge = Pe && O === Fe.length - 1;
                return /* @__PURE__ */ h("span", { className: "shrink-0 inline-flex", children: /* @__PURE__ */ h(tl, { content: Ne.tooltip ?? Ne.label, children: /* @__PURE__ */ h(
                  jt,
                  {
                    "aria-label": Ne.label,
                    "data-im-action": Ne.id,
                    style: G,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${J ? C.btnActive : C.btnBase}${ge ? " mr-1" : ""}${q ? ` ${C.btnDisabled}` : ""}`,
                    onActivate: () => {
                      Ne.onSelect(S), Ne.closeOnSelect !== !1 && Oe();
                    },
                    disabled: q,
                    children: Ne.icon
                  }
                ) }) }, Ne.id);
              }),
              !Pe && /* @__PURE__ */ U(st, { children: [
                /* @__PURE__ */ h(
                  jt,
                  {
                    "aria-label": `Rename ${Ce}`,
                    title: `Rename ${Ce}`,
                    style: G,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${J ? C.btnActive : C.btnBase}`,
                    onActivate: () => ke(S.id, S.name),
                    disabled: b,
                    children: /* @__PURE__ */ h(ec, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
                  }
                ),
                o && /* @__PURE__ */ h(
                  jt,
                  {
                    "aria-label": `Duplicate ${Ce}`,
                    title: `Duplicate ${Ce}`,
                    style: G,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${J ? C.btnActive : C.btnBase}`,
                    onActivate: () => {
                      const Ne = o(S.id);
                      Ne && ke(Ne, `${S.name} Copy`);
                    },
                    disabled: b,
                    children: /* @__PURE__ */ h(tc, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
                  }
                ),
                /* @__PURE__ */ h(
                  jt,
                  {
                    "aria-label": `Delete ${Ce}`,
                    title: `Delete ${Ce}`,
                    style: G,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= V ? C.btnDisabled : J ? C.btnDangerActive : C.btnDanger}`,
                    onActivate: () => l(S.id),
                    disabled: b || n.length <= V,
                    children: /* @__PURE__ */ h(oo, { width: H.glyph, height: H.glyph, "aria-hidden": !0 })
                  }
                )
              ] })
            ] }) }),
            I && Ue
          ] }, S.id);
        }) }),
        /* @__PURE__ */ U("div", { className: "shrink-0", children: [
          f && /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h(gt.Separator, { className: C.separator }),
            /* @__PURE__ */ U(
              jt,
              {
                style: R,
                className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${C.itemDefault} ui-row`,
                onActivate: f,
                disabled: b,
                children: [
                  /* @__PURE__ */ h(nc, { width: H.glyph, height: H.glyph, className: C.icon }),
                  "Reset to Default"
                ]
              }
            )
          ] }),
          (a || d || g || u || de && !a) && /* @__PURE__ */ h(gt.Separator, { className: C.separator }),
          de && !a && /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: ye(!0, me) }),
            Ue
          ] }),
          a && (de ? /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: ye(!0, me) }),
            Ue
          ] }) : /* @__PURE__ */ U(
            jt,
            {
              style: R,
              className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${C.itemDefault} ui-row`,
              onActivate: K,
              disabled: b,
              children: [
                /* @__PURE__ */ h(Gr, { width: H.glyph, height: H.glyph, className: C.icon }),
                "New ",
                Re
              ]
            }
          )),
          d && /* @__PURE__ */ U(
            jt,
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
            jt,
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
            jt,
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
                jt,
                {
                  "data-im-footer-action": S.id,
                  style: R,
                  className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.danger ? C.itemDanger : C.itemDefault} ui-row`,
                  onActivate: () => {
                    S.onSelect(), S.closeOnSelect !== !1 && Oe();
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
function dl({
  onClick: e,
  icon: t,
  disabled: n = !1,
  variant: r = "default",
  className: i = "",
  children: s,
  keepOpen: o = !1,
  selected: l = !1,
  rightAction: a,
  trailing: d,
  group: g,
  itemId: f
}) {
  var E;
  Ts();
  const u = zi(), m = yr(), b = Ds(), x = dt(), { menu: y } = x, k = Math.min(x.check.selectionCheck, y.group.lineHeight), v = $(!1), N = $(null), A = Ha(), V = !!A && f !== void 0, _ = A && f !== void 0 ? A.isSelected(f) : l, oe = n || (A && f !== void 0 ? !A.canToggle(f) : !1), te = () => {
    oe || (A && f !== void 0 ? A.toggle(f) : e());
  }, p = An(te, oe), { myIndex: D, highlighted: C, pointerMove: M, api: R } = al({
    label: () => $s(s),
    activate: te,
    disabled: oe,
    group: g,
    itemId: f
  }), { query: Q } = ol(), H = Q.trim() !== "" && D < 0, G = sl(), P = g == null ? void 0 : g.trim(), re = !!P && D >= 0 && (D === 0 || ((E = R == null ? void 0 : R.items[D - 1]) == null ? void 0 : E.group) !== P), ee = P && A ? ((R == null ? void 0 : R.items) ?? []).filter((ae) => ae.group === P && ae.itemId).map((ae) => ae.itemId).filter((ae) => !A.isDisabled(ae)) : [], ne = A && ee.length > 0 ? A.groupState(ee) : "none", W = r === "danger" ? u.itemDanger : u.itemDefault;
  return /* @__PURE__ */ U(st, { children: [
    re && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ h(
      "div",
      {
        "data-menu-group": P,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${A && ee.length > 0 ? "" : "pointer-events-none"}`,
        style: b,
        children: A && ee.length > 0 ? /* @__PURE__ */ U("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h(
            _t,
            {
              tabIndex: -1,
              "aria-label": `Select all ${P}`,
              onMouseDown: (ae) => ae.preventDefault(),
              onClick: () => A.toggleGroup(ee),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ h(
                Vr,
                {
                  checked: ne === "all",
                  indeterminate: ne === "some",
                  indicator: A.indicator,
                  size: k
                }
              )
            }
          ),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: P })
        ] }) : P
      }
    ) }),
    /* @__PURE__ */ U(
      gt.Item,
      {
        ref: N,
        id: G && D >= 0 ? `${G}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ...V ? { role: "menuitemcheckbox", "aria-checked": _ } : {},
        style: { ...m, display: H ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${W} ${V ? "" : l ? "ui-item-selected" : ""} ${C ? "ui-item-highlighted" : ""} ${oe ? "opacity-30 pointer-events-none" : ""} ${i}`,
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
            (o || V) && ae.preventDefault();
            return;
          }
          if (V) {
            ae.preventDefault(), A && f !== void 0 && A.toggle(f);
            return;
          }
          o && ae.preventDefault(), e();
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
          V && /* @__PURE__ */ h(Vr, { checked: _, disabled: oe, indicator: A.indicator }),
          t && /* @__PURE__ */ h(
            "span",
            {
              className: `${u.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`,
              style: { width: y.icon.glyph, height: y.icon.glyph },
              children: t
            }
          ),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: s }),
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
function fl({ id: e, label: t, icon: n, width: r, side: i = "right", children: s, contentClassName: o, touchPresentation: l }) {
  const { chain: a, setChain: d, morph: g, keyboardOpened: f, setKeyboardOpened: u } = Ut(Ki), { menu: m, iconButton: b } = dt(), x = m.pad, y = a.includes(e), k = l ?? "replace", v = $t && k === "accordion", N = $t && k === "replace", A = a[a.length - 1] === e;
  Ts();
  const V = nl(), _ = Yn(), oe = bn(), p = Xn() === "next", [D, C] = he(y), M = (y || D) && p && oe ? Xt(oe) : null, R = p ? M ?? void 0 : _ ?? void 0;
  Qr((_ == null ? void 0 : _.ownerDocument) ?? oe);
  const Q = $(null), H = $(null), G = $(null), P = $(null), re = $(0), ee = $(0), ne = $(null), W = $(null), [E, ae] = he(!1), ie = !y && D;
  fe(() => {
    y && C(!0);
  }, [y]), fe(() => () => {
    W.current != null && window.clearTimeout(W.current), W.current = null;
  }, []);
  const se = () => d((O) => {
    const q = O.indexOf(e);
    return q >= 0 ? O.slice(0, q) : O;
  }), Z = (O, q) => {
    var mt;
    const ge = (mt = Q.current) == null ? void 0 : mt.ownerDocument;
    if (!ge) return;
    let pe = 0;
    const $e = () => {
      ge.removeEventListener("click", ze, !0), ge.removeEventListener("pointerdown", tt, !0), pe && window.clearTimeout(pe);
    }, ze = (nt) => {
      if (Math.hypot(nt.clientX - O, nt.clientY - q) > 14) {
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
    if (N && qn(g)) {
      const O = H.current, q = P.current;
      if (O && q && O.isConnected && q.isConnected) {
        const ge = O.getBoundingClientRect();
        delete q.dataset.submenuOpen, delete q.dataset.submenuInert, O.style.visibility = "hidden", lo(ee, q, ge);
      }
    }
    se();
  }, Se = Bi(), Le = Oi(), le = $(Le);
  le.current = Le;
  const De = $(null);
  fe(() => {
    var q;
    const O = {
      label: t,
      activate: () => {
        u(e), d((ge) => ge.includes(e) ? ge : [...ge, e]);
      },
      submenu: !0
    };
    return De.current = O, (q = le.current) == null ? void 0 : q.register(O);
  }, []);
  const Y = Le && De.current ? Le.items.indexOf(De.current) : -1, xe = Y >= 0 && Y === Le.highlightedIndex, ke = ce(() => {
    const O = Q.current;
    if (!O || !O.isConnected) return null;
    const q = O.getBoundingClientRect();
    return { left: q.left, top: q.top, width: q.width, height: q.height };
  }, []), qe = gr({
    visible: y,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: g && !N,
    anchor: ke,
    onClosed: () => C(!1)
  }), Te = $(() => {
  }), Re = $(() => {
  }), Oe = $(() => {
  });
  _i(y && A, Se, Te, {
    onCloseSub: () => {
      Me(), Le && Y >= 0 && Le.setHighlighted(Y, "keyboard");
    }
  });
  const K = $(f);
  K.current = f, fe(() => {
    y && (K.current === e ? (Se.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var O;
      return (O = H.current) == null ? void 0 : O.focus();
    }), u(null)) : Se.setHighlighted(-1, "keyboard"));
  }, [y]), qi(y, Re), Vi(y, Se, Te, H, !A, Oe), fe(() => {
    if (!v || !y) return;
    const O = Q.current, q = (O == null ? void 0 : O.closest("[data-submenu-panel]")) ?? (O == null ? void 0 : O.closest('[role="menu"]'));
    if (q)
      return q.dataset.submenuOpen = "accordion", () => {
        delete q.dataset.submenuOpen;
      };
  }, [v, y]);
  const [de, me] = he(null), [ye, Ue] = he(null), S = ce(() => {
    const O = Q.current;
    if (!O || !O.isConnected) return null;
    const q = O.getBoundingClientRect(), ge = de ? de.alignOffset : -4;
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
    onPosition: Ue
  }), Ve(() => {
    const O = H.current;
    if (!O) return;
    const q = () => {
      const $e = G.current;
      if (!$e) {
        O.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ze = getComputedStyle($e), tt = (parseFloat(ze.top) || 0) + $e.getBoundingClientRect().height + (parseFloat(ze.marginBottom) || 0);
      O.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, tt)}px`);
    };
    q();
    const ge = G.current;
    if (!ge) return () => {
      O.style.removeProperty("--ui-submenu-sticky-top");
    };
    const pe = new ResizeObserver(q);
    return pe.observe(ge), () => {
      pe.disconnect(), O.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [y, de, E]), fe(() => {
    if (!y || !E) return;
    const O = H.current;
    if (O)
      return Li(O);
  }, [y, E, de]), Ve(() => {
    if (!y || !$t || v) {
      me(null);
      return;
    }
    const O = Q.current, q = O == null ? void 0 : O.closest('[role="menu"]');
    if (!O || !q) return;
    P.current = q;
    const ge = O.getBoundingClientRect(), pe = q.getBoundingClientRect(), $e = parseInt(getComputedStyle(q).zIndex, 10) || 0;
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
      window.clearTimeout(ze), delete q.dataset.submenuOpen, delete q.dataset.submenuInert, P.current === q && (P.current = null);
    };
  }, [y, k]), Ve(() => {
    if (!y || !N || !de || !E || !qn(g)) return;
    const O = H.current, q = P.current;
    if (!O || !q) return;
    O.style.visibility = "hidden";
    let ge = 0, pe = 0;
    return ge = requestAnimationFrame(() => {
      pe = requestAnimationFrame(() => {
        if (!O.isConnected || !q.isConnected) return;
        const $e = q.getBoundingClientRect();
        !$e.width || !$e.height || (O.style.visibility = "visible", lo(re, O, $e));
      });
    }), () => {
      cancelAnimationFrame(ge), cancelAnimationFrame(pe);
    };
  }, [y, N, de, E]), Vt.useLayoutEffect(() => {
    var q;
    if (!y || Se.highlightedIndex < 0 || Se.pointerDriven) return;
    const O = (q = H.current) == null ? void 0 : q.querySelector(`[data-ei="${Se.highlightedIndex}"]`);
    Nn(O, "nearest", H.current);
  }, [y, Se.highlightedIndex, Se.pointerDriven]);
  const J = $(null), I = ce((O) => {
    var q;
    if (O) {
      O.addEventListener("keydown", Te.current, { capture: !0 }), O.addEventListener("wheel", Re.current, { passive: !1 });
      const ge = O.ownerDocument;
      J.current = ge, ge.addEventListener("keydown", Oe.current, { capture: !0 });
    } else
      (q = J.current) == null || q.removeEventListener("keydown", Oe.current, { capture: !0 }), J.current = null;
    H.current = O, ae(!!O), qe(O);
  }, [qe]), Ce = yr(), Pe = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${xe ? " ui-item-highlighted" : ""}${ie ? " ui-sub-closing" : ""}`, Fe = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${o || ""}`, Ne = de || p ? {
    ...de ? { width: de.width, zIndex: de.childZ } : {},
    ...p ? {
      position: "absolute",
      left: (ye == null ? void 0 : ye.left) ?? 0,
      top: (ye == null ? void 0 : ye.top) ?? 0,
      visibility: ye ? "visible" : "hidden"
    } : {}
  } : void 0;
  return /* @__PURE__ */ U(gt.Sub, { open: y || D, onOpenChange: (O) => d((q) => {
    if (!O) {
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
        "data-submenu-header": $t ? "true" : void 0,
        style: Ce,
        className: Pe,
        onTouchStart: () => {
        },
        onPointerMove: (O) => {
          const q = Zr(O.nativeEvent);
          Le && Y >= 0 && q && Le.setHighlighted(Y, "pointer"), q && O.defaultPrevented && O.pointerType !== "touch" && !y && !v && W.current == null && (W.current = window.setTimeout(() => {
            W.current = null, u(null), d((ge) => ge.includes(e) ? ge : [...ge, e]);
          }, 100));
        },
        onPointerLeave: () => {
          W.current != null && (window.clearTimeout(W.current), W.current = null);
        },
        onPointerDown: (O) => {
          O.pointerType === "pen" ? (O.preventDefault(), d((q) => y ? q.slice(0, q.indexOf(e)) : [...q, e])) : N && O.pointerType === "touch" && (ne.current = { x: O.clientX, y: O.clientY });
        },
        onPointerUp: (O) => {
          if (!N || O.pointerType !== "touch") return;
          const q = ne.current;
          ne.current = null, !(!q || y) && (Math.hypot(O.clientX - q.x, O.clientY - q.y) > 8 || (u(null), Z(O.clientX, O.clientY), d((ge) => ge.includes(e) ? ge : [...ge, e])));
        },
        onPointerCancel: () => {
          ne.current = null;
        },
        onClick: (O) => {
          if (ds(O.currentTarget, O)) {
            O.preventDefault();
            return;
          }
          !v || !y || (O.preventDefault(), O.stopPropagation(), Me());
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
    /* @__PURE__ */ h("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: s }),
    !v && /* @__PURE__ */ h(gt.Portal, { container: R, children: /* @__PURE__ */ h(
      gt.SubContent,
      {
        ref: I,
        ...V,
        onPointerMoveCapture: Ii,
        "data-submenu-content": !0,
        "data-submenu-presentation": de == null ? void 0 : de.presentation,
        ...p ? { "data-side": i } : {},
        className: Fe,
        align: de ? "start" : void 0,
        sideOffset: de ? de.sideOffset : 8,
        alignOffset: de ? de.alignOffset : -4,
        collisionPadding: 8,
        style: Ne,
        onPointerLeave: Se.pointerLeave,
        onFocusOutside: (O) => {
          const q = O.target, ge = H.current;
          if (!q || !ge) return;
          const pe = q.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!pe) return;
          if (ge.contains(q) || ge.contains(pe)) {
            O.preventDefault();
            return;
          }
          const $e = pe.getAttribute("aria-labelledby"), ze = $e ? q.ownerDocument.getElementById($e) : null;
          ze && ge.contains(ze) && O.preventDefault();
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
                dl,
                {
                  keepOpen: !0,
                  onClick: Me,
                  icon: /* @__PURE__ */ h(rc, { style: { width: b.icon, height: b.icon }, className: "shrink-0" }),
                  children: t
                }
              )
            }
          ),
          s
        ] })
      }
    ) })
  ] });
}
const pn = 8, hl = { body: null }, Iu = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: s, label: o = "Context menu", theme: l, morph: a = !0 }) => {
  const d = an(), g = l ? { theme: l, attrs: { "data-theme": l } } : d ? ps(void 0, d) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: f } = g, m = dt().menu.row.fs, b = $(null), x = Vo(), y = Yn(), k = bn(), N = Xn() === "next", A = e && N && k ? Xt(k) : null, [V, _] = he(!1), [oe, te] = he(null), p = zc(
    N ? null : oe,
    N ? hl : (x == null ? void 0 : x.document) ?? null
  ), [D, C] = he([]), [M, R] = he(null), Q = Bi();
  Qr((x == null ? void 0 : x.document) ?? null, e ? { x: t, y: n } : null), fe(() => {
    if (e)
      return Q.setHighlighted(-1, "keyboard"), cs(r);
  }, [e, r]);
  const H = $({ left: t, top: n });
  e && (H.current = { left: t, top: n });
  const G = ce(() => ({ left: H.current.left, top: H.current.top, width: 0, height: 0 }), []), P = gr({
    visible: !0,
    morph: a,
    anchor: G,
    cloneOnUnmount: !0
  }), re = $(() => {
  }), ee = $(() => {
  }), ne = $(() => {
  });
  _i(e, Q, re), Ve(() => {
    if (!e || Q.highlightedIndex < 0 || Q.pointerDriven) return;
    const le = b.current;
    Nn(
      le == null ? void 0 : le.querySelector(`[data-ei="${Q.highlightedIndex}"]`),
      "nearest",
      le
    );
  }, [e, Q.highlightedIndex, Q.pointerDriven]), qi(e, ee), Vi(e, Q, re, b, D.length > 0, ne);
  const W = $(null), E = ce((le) => {
    var De;
    if (le) {
      le.addEventListener("keydown", re.current, { capture: !0 }), le.addEventListener("wheel", ee.current, { passive: !1 });
      const Y = le.ownerDocument;
      W.current = Y, Y.addEventListener("keydown", ne.current, { capture: !0 });
    } else
      (De = W.current) == null || De.removeEventListener("keydown", ne.current, { capture: !0 }), W.current = null;
    b.current = le, te((le == null ? void 0 : le.parentElement) ?? null), _(!!le), P(le);
  }, [P]), [ae, ie] = he(null), [se, Z] = he(null);
  if (Ve(() => {
    var O;
    if (N || !e || !V || !b.current) return;
    const le = b.current, De = x ?? null, Y = (De == null ? void 0 : De.document) ?? le.ownerDocument, xe = le.parentElement ?? Y.body, ke = Yr(xe, Y), qe = De ? Wn(De) : { usable: { x: 0, y: 0, width: 0, height: 0 } }, Te = Fc(ke, qe.usable, Y, De), Re = ke.scale.x || 1, Oe = ke.scale.y || 1, K = {
      left: ke.origin.x + Te.x * Re,
      top: ke.origin.y + Te.y * Oe,
      right: ke.origin.x + (Te.x + Te.width) * Re,
      bottom: ke.origin.y + (Te.y + Te.height) * Oe
    }, de = le.offsetWidth * Re, me = le.offsetHeight * Oe, ye = pn * Re, Ue = pn * Oe, S = (O = s == null ? void 0 : s.current) == null ? void 0 : O.getBoundingClientRect(), J = S ? Math.min(S.right, K.right) : K.right, I = S ? Math.min(S.bottom, K.bottom) : K.bottom, Ce = S ? Math.max(S.left, K.left) : K.left, Pe = S ? Math.max(S.top, K.top) : K.top;
    let Fe = Math.max(Pe + Ue, H.current.top), Ne = Math.max(Ce + ye, H.current.left);
    Ne + de > J && (Ne = Math.max(Ce + ye, J - de - ye)), Fe + me > I && (Fe = Math.max(Pe + Ue, I - me - Ue)), ie({ left: Ne, top: Fe });
  }, [e, V, t, n, s, x, N]), fe(() => {
    !N || e || Z((le) => le === null ? le : null);
  }, [N, e]), Ve(() => {
    if (!N || !e || !V || !b.current) return;
    const le = b.current, De = (x == null ? void 0 : x.document) ?? le.ownerDocument, Y = De.defaultView, xe = Xt(De);
    if (!Y || !xe || !xe.isConnected) return;
    let ke = !1, qe = 0;
    const Te = (me) => typeof Y.requestAnimationFrame == "function" ? Y.requestAnimationFrame(me) : Y.setTimeout(() => me(Date.now()), 16), Re = (me) => {
      typeof Y.cancelAnimationFrame == "function" ? Y.cancelAnimationFrame(me) : Y.clearTimeout(me);
    }, Oe = () => {
      var pe;
      if (ke || !le.isConnected) return;
      const me = Wr(xe), ye = me.viewport, Ue = Lr(
        { left: H.current.left, top: H.current.top, width: 0, height: 0 },
        me.origin,
        me.scale
      );
      if (![Ue.x, Ue.y, ye.x, ye.y, ye.width, ye.height].every(Number.isFinite)) return;
      const S = (pe = s == null ? void 0 : s.current) == null ? void 0 : pe.getBoundingClientRect(), J = S ? Lr(
        { left: S.left, top: S.top, width: S.width, height: S.height },
        me.origin,
        me.scale
      ) : null, I = J ? Math.max(J.x, ye.x) : ye.x, Ce = J ? Math.max(J.y, ye.y) : ye.y, Pe = J ? Math.min(J.x + J.width, ye.x + ye.width) : ye.x + ye.width, Fe = J ? Math.min(J.y + J.height, ye.y + ye.height) : ye.y + ye.height, Ne = le.offsetWidth, O = le.offsetHeight;
      let q = Math.max(Ce + pn, Ue.y), ge = Math.max(I + pn, Ue.x);
      ge + Ne > Pe && (ge = Math.max(I + pn, Pe - Ne - pn)), q + O > Fe && (q = Math.max(Ce + pn, Fe - O - pn)), Z(($e) => $e && $e.left === ge && $e.top === q ? $e : { left: ge, top: q });
    }, K = () => {
      ke || qe || (qe = Te(() => {
        qe = 0, ke || Oe();
      }));
    };
    Oe();
    const de = Gn(Y, De, {
      onChange: K,
      ignoreScrollTarget: () => !0
    });
    return () => {
      ke = !0, qe && Re(qe), de();
    };
  }, [e, V, t, n, s, x, N]), !e) return null;
  const Me = ae ?? H.current, Se = N ? { x: (se == null ? void 0 : se.left) ?? 0, y: (se == null ? void 0 : se.top) ?? 0 } : Ni(
    { x: Me.left, y: Me.top },
    p.origin,
    p.scale
  ), Le = N ? {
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
    /* @__PURE__ */ h(gt.Portal, { container: N ? A ?? void 0 : y ?? void 0, children: /* @__PURE__ */ h(Fi.Provider, { value: f, children: /* @__PURE__ */ h(Hi.Provider, { value: g.attrs, children: /* @__PURE__ */ h(Ki.Provider, { value: { chain: D, setChain: C, morph: a, keyboardOpened: M, setKeyboardOpened: R }, children: /* @__PURE__ */ h(Jr.Provider, { value: Q, children: /* @__PURE__ */ h(
      gt.Content,
      {
        ref: E,
        onPointerMoveCapture: Ii,
        ...g.attrs,
        "aria-label": o,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: `${N ? "absolute" : "fixed"} ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom`,
        style: Le,
        onPointerLeave: Q.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] });
}, Fu = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: s, children: o }) => {
  const l = yr(), { menu: a } = dt(), d = Oi(), g = $(d);
  g.current = d;
  const f = $(null), u = An(() => {
    r || e();
  }, r);
  fe(() => {
    var y;
    const x = { label: $s(o), activate: () => {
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
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: o }),
        s && /* @__PURE__ */ h("span", { className: "shrink-0 ml-1 flex items-center", children: s })
      ]
    }
  );
}, Hu = () => /* @__PURE__ */ h(gt.Separator, { className: "ui-sep my-1" }), zu = (e) => /* @__PURE__ */ h(fl, { ...e, width: e.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), gl = ["validation", "override", "link", "note"], ml = ["error", "warning", "info"], Ms = 26, pl = 8, yl = {
  validation: "error",
  override: "warning",
  link: "info",
  note: "info"
}, Eo = { error: 3, warning: 2, info: 1 }, Co = { validation: 4, override: 3, link: 2, note: 1 };
function vl(e) {
  return e.severity && ml.includes(e.severity) ? e.severity : yl[e.kind] ?? "info";
}
function Ps(e) {
  if (e == null || !Number.isFinite(e)) return 1;
  const t = Math.floor(e);
  return t <= 0 ? 0 : t;
}
function bl(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  for (const m of e ?? []) {
    if (!m) continue;
    const b = String(m.label ?? "").trim(), x = Ps(m.count);
    if (!b || x <= 0) continue;
    const y = gl.includes(m.kind) ? m.kind : "note", k = vl({ kind: y, severity: m.severity }), v = m.detail == null ? void 0 : String(m.detail).trim() || void 0, N = `${y}\0${k}\0${b}\0${v ?? ""}`, A = n.get(N);
    if (A !== void 0) {
      t[A] = { ...t[A], count: t[A].count + x };
      continue;
    }
    n.set(N, t.length), t.push({ kind: y, severity: k, label: b, count: x, ...v ? { detail: v } : {} });
  }
  t.sort((m, b) => Eo[b.severity] - Eo[m.severity] || Co[b.kind] - Co[m.kind] || m.label.localeCompare(b.label));
  let r = 0, i = 0, s = 0, o = 0;
  for (const m of t)
    o += m.count, m.severity === "error" ? r += m.count : m.severity === "warning" ? i += m.count : s += m.count;
  const l = t[0] ?? null, a = [];
  r > 0 && a.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && a.push(`${i} ${i === 1 ? "warning" : "warnings"}`), s > 0 && a.push(`${s} ${s === 1 ? "note" : "notes"}`);
  const d = t.map((m) => {
    const b = m.count > 1 ? ` (×${m.count})` : "", x = m.detail ? ` — ${m.detail}` : "";
    return `${m.label}${b}${x}`;
  }).join("; "), g = a.length > 0 ? `${a.join(", ")}${d ? ` · ${d}` : ""}` : "", f = l ? `${l.label}${l.count > 1 ? ` ×${l.count}` : ""}` : "", u = t.length > 1 ? ` +${t.length - 1} more` : "";
  return {
    items: t,
    primary: l,
    errorCount: r,
    warningCount: i,
    infoCount: s,
    totalCount: o,
    hasErrors: r > 0,
    text: g,
    shortText: `${f}${u}`.trim()
  };
}
function wl(e) {
  const t = Ps(e);
  return t > 9 ? "9+" : String(t);
}
function kl(e, t = "light") {
  return e === "error" ? t === "dark" ? "#fca5a5" : "#b91c1c" : e === "warning" ? t === "dark" ? "#fbbf24" : "#b45309" : t === "dark" ? "#93c5fd" : "#1d4ed8";
}
function xl(e, t = Ms) {
  const n = Math.max(0, e.width), r = Math.max(0, e.height), i = Math.min(n, Math.max(0, t)), s = Math.min(pl, Math.max(0, r * 0.35)), o = Math.max(0, r - s), l = Math.max(8, Math.min(14, o - 8)), d = i >= l + 11 ? n - i + 2 : n - i + Math.max(0, (i - l) / 2), g = Math.max(0, (o - l) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: d,
    markerY: g,
    markerSize: l,
    bottomGuard: s
  };
}
function To(e, t, n, r, i, s) {
  const o = Math.min(s, r / 2, i / 2);
  e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + r - o, n), e.quadraticCurveTo(t + r, n, t + r, n + o), e.lineTo(t + r, n + i - o), e.quadraticCurveTo(t + r, n + i, t + r - o, n + i), e.lineTo(t + o, n + i), e.quadraticCurveTo(t, n + i, t, n + i - o), e.lineTo(t, n + o), e.quadraticCurveTo(t, n, t + o, n), e.closePath();
}
function Ku(e, t, n, r = "light", i = Ms) {
  const s = n.primary;
  if (!s) return;
  const { rect: o, theme: l } = t, a = xl(o, i);
  if (a.laneWidth < 12) return;
  const d = kl(s.severity, r), g = o.x + a.laneX, f = o.x + a.markerX, u = o.y + a.markerY, m = a.markerSize, b = !!t.highlighted || (t.hoverAmount ?? 0) > 0.05;
  e.save(), e.globalAlpha = 1, b && (e.fillStyle = d, e.globalAlpha = 0.13, To(e, g + 1, o.y + 2, a.laneWidth - 2, o.height - a.bottomGuard - 4, 4), e.fill(), e.globalAlpha = 1), e.strokeStyle = d, e.fillStyle = d, e.lineWidth = 1.25, e.lineCap = "round", e.lineJoin = "round";
  const x = f + m / 2, y = u + m / 2, k = m * 0.42;
  if (s.kind === "validation" ? (s.severity === "error" ? (e.beginPath(), e.arc(x, y, k, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), e.moveTo(x, y - k), e.lineTo(x + k, y + k * 0.86), e.lineTo(x - k, y + k * 0.86), e.closePath(), e.stroke()), e.beginPath(), e.moveTo(x, y - k * 0.46), e.lineTo(x, y + k * 0.12), e.stroke(), e.beginPath(), e.arc(x, y + k * 0.52, 0.75, 0, Math.PI * 2), e.fill()) : s.kind === "override" ? (e.beginPath(), e.moveTo(x, y - k), e.lineTo(x + k, y), e.lineTo(x, y + k), e.lineTo(x - k, y), e.closePath(), e.stroke(), e.beginPath(), e.arc(x, y, 1.25, 0, Math.PI * 2), e.fill()) : s.kind === "link" ? (e.beginPath(), e.arc(x - k * 0.38, y, k * 0.56, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(x + k * 0.38, y, k * 0.56, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), To(e, x - k, y - k * 0.86, k * 2, k * 1.72, 2), e.stroke(), e.beginPath(), e.moveTo(x - k * 0.48, y - k * 0.34), e.lineTo(x + k * 0.48, y - k * 0.34), e.moveTo(x - k * 0.48, y + k * 0.16), e.lineTo(x + k * 0.22, y + k * 0.16), e.stroke()), s.count > 1) {
    const v = wl(s.count), N = Math.max(9, Math.min(12, Math.round((o.height - a.bottomGuard) * 0.4)));
    e.font = `600 ${N}px ${l.fontFamily}`, e.textAlign = "left", e.textBaseline = "middle", e.fillText(v, f + a.markerSize + 1, y + 0.5);
  }
  e.restore();
}
const Sl = {
  light: "rgba(24, 24, 27, 0.03)",
  dark: "rgba(0, 0, 0, 0.22)"
};
function Ou(e, t) {
  return e !== void 0 ? e ?? null : t ?? null;
}
function Bu(e) {
  return !(!e.focusMode || e.focusRow == null || e.row === e.focusRow || e.highlighted || e.priority);
}
function _u(e = "light") {
  return Sl[e];
}
const El = {
  validation: "Validation",
  override: "Override",
  link: "Link",
  note: "Note"
};
function Cl(e) {
  return e === "error" ? "text-[color:var(--ui-danger-text)]" : e === "warning" ? "text-[color:var(--ui-warning-text,var(--ui-text-strong))]" : "text-[color:var(--ui-text-muted)]";
}
function Tl({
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
function Vu({
  annotations: e,
  summary: t,
  compact: n = !1,
  className: r = "",
  testId: i
}) {
  const s = je(() => t ?? bl(e), [t, e]), { meta: o, menu: l, glide: a } = dt();
  return s.items.length === 0 ? null : /* @__PURE__ */ h(
    "ul",
    {
      "data-glide-annotation-summary": "",
      "data-testid": i,
      "aria-label": s.text,
      className: `flex min-w-0 flex-col ${n ? "gap-1" : "gap-1.5"} ${r}`,
      children: s.items.map((d, g) => /* @__PURE__ */ U(
        "li",
        {
          "data-annotation-kind": d.kind,
          "data-annotation-severity": d.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ h("span", { className: `mt-[1px] shrink-0 ${Cl(d.severity)}`, children: /* @__PURE__ */ h(Tl, { kind: d.kind, severity: d.severity, size: n ? Math.max(12, a.annotationIcon - 2) : a.annotationIcon }) }),
            /* @__PURE__ */ U("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ U("span", { style: { fontSize: n ? o.mdFs : l.row.fs }, className: "flex flex-wrap items-baseline gap-x-1.5 gap-y-0", children: [
                /* @__PURE__ */ h("span", { style: { fontSize: o.fs }, className: "shrink-0 font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: El[d.kind] ?? d.kind }),
                /* @__PURE__ */ h("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: d.label }),
                d.count > 1 && /* @__PURE__ */ U(
                  "span",
                  {
                    "data-annotation-count": d.count,
                    style: { fontSize: o.fs },
                    className: "shrink-0 rounded bg-[var(--ui-card-bg)] px-1 font-semibold tabular-nums text-[color:var(--ui-text-muted)]",
                    children: [
                      "×",
                      d.count
                    ]
                  }
                )
              ] }),
              d.detail && /* @__PURE__ */ h("span", { style: { fontSize: o.mdFs }, className: "mt-0.5 block break-words leading-4 text-[color:var(--ui-text-muted)]", children: d.detail })
            ] })
          ]
        },
        `${d.kind}:${d.severity}:${d.label}:${g}`
      ))
    }
  );
}
function qu({
  open: e,
  anchorRect: t,
  anchorRef: n,
  label: r,
  interactive: i = !1,
  onClose: s,
  children: o,
  dataAttr: l = "data-glide-peek",
  panelRef: a,
  role: d,
  testId: g,
  mode: f
}) {
  const [u, m] = he(null), b = $(null), x = a ?? b, y = $(null), k = bn(), v = Yn(), N = Xn(), A = e && N === "next" && k ? Xt(k) : null, V = N === "next" ? A : v ?? (k == null ? void 0 : k.body) ?? null, _ = an(), oe = dt(), te = oe.menu.actionButton.box, p = oe.menu.actionButton.glyph, D = t ? `${t.left},${t.top},${t.width},${t.height}` : "", C = je(
    () => ({ current: t }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [D]
  );
  C.current = t, fe(() => {
    e || m(null);
  }, [e]);
  const M = $(e);
  Ve(() => {
    e && !M.current && m((P) => P && null), M.current = e;
  }, [e]);
  const R = ce(() => {
    const P = C.current;
    return P ? { x: P.left, y: P.top, width: P.width, height: P.height } : null;
  }, [C]);
  Pi({
    anchorRef: n,
    panelRef: x,
    open: e && N === "legacy",
    anchorRectRef: C,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: m
  }), Ur({
    anchor: R,
    panelRef: x,
    layer: A,
    open: e && t !== null && N === "next",
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    refreshKey: D,
    onPosition: (P) => m({
      top: P.top,
      left: P.left,
      maxH: P.maxH,
      side: P.side === "top" ? "top" : "bottom",
      ready: P.ready
    })
  });
  const Q = gr({
    visible: e,
    anchor: () => t,
    ref: x,
    cloneOnUnmount: !1
  });
  if (fe(() => {
    if (!e || !i) return;
    const P = requestAnimationFrame(() => {
      var re;
      return (re = y.current) == null ? void 0 : re.focus();
    });
    return () => cancelAnimationFrame(P);
  }, [e, i]), !e || !t || !V) return null;
  const H = d ?? (i ? "region" : "tooltip"), G = Math.min(360, Math.max(180, t.width));
  return xi(
    /* @__PURE__ */ U(
      "div",
      {
        ref: Q,
        "data-mode": f ?? (_ == null ? void 0 : _.mode),
        "data-accent": _ == null ? void 0 : _.accent,
        "data-surface": _ == null ? void 0 : _.surface,
        "data-context": _ == null ? void 0 : _.context,
        "data-testid": g,
        [l]: "",
        role: H,
        "aria-label": r,
        style: {
          position: N === "next" ? "absolute" : "fixed",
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
        onPointerDown: (P) => P.stopPropagation(),
        onMouseDown: (P) => {
          i && P.preventDefault(), P.stopPropagation();
        },
        onClick: (P) => P.stopPropagation(),
        children: [
          i && /* @__PURE__ */ U("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
            /* @__PURE__ */ h("span", { style: { fontSize: oe.meta.mdFs }, className: "min-w-0 truncate font-semibold text-[color:var(--ui-text-strong)]", children: r }),
            /* @__PURE__ */ h(
              _t,
              {
                ref: y,
                "aria-label": "Close preview",
                "data-glide-peek-close": "",
                onClick: () => s == null ? void 0 : s(),
                style: { width: te, height: te },
                className: "inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
                children: /* @__PURE__ */ h("svg", { width: p, height: p, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ h("path", { d: "M6 6l12 12M18 6 6 18" }) })
              }
            )
          ] }),
          /* @__PURE__ */ h("div", { className: "scrollbar-custom min-h-0 flex-1 overflow-y-auto px-2.5 py-2", children: o })
        ]
      }
    ),
    V
  );
}
const Dl = "position:fixed;left:0;top:0;width:0;height:0;overflow:visible;", $l = "position:fixed;left:0;top:0;width:0;height:0;overflow:visible;z-index:9999;";
function Do(e, t) {
  const n = e.createElement("div");
  return n.setAttribute("data-glide-overlay-layer", ""), n.style.cssText = t, n;
}
function Wu(e) {
  var o;
  const { host: t, doc: n } = e;
  if (!n) return null;
  const r = (o = t == null ? void 0 : t.closest) == null ? void 0 : o.call(t, '[role="dialog"]');
  if (r && r.isConnected) {
    const l = Do(n, Dl);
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
  const s = Do(n, $l);
  return i.appendChild(s), {
    layer: s,
    dispose: () => {
      s.parentNode && s.parentNode.removeChild(s);
    }
  };
}
function qr(e = "md") {
  return `${e === "sm" ? "px-2 py-1.5 text-xs leading-4" : "px-3 py-1.5 text-xs leading-4"} ui-input ui-touch-editable`;
}
function Wi(e = "md") {
  const t = dt(), n = t.input[e], r = t.coarse && t.scale > 0;
  return {
    padding: `${n.py}px ${n.px}px`,
    fontSize: r ? zo : `${n.fs}px`,
    lineHeight: `${r ? Math.max(20, n.lineHeight) : n.lineHeight}px`
  };
}
const Nl = "a[href], area[href], button, input, select, textarea, [tabindex]";
function $o(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function Ls(e) {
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
    for (const r of n.querySelectorAll(Nl))
      if ($o(r)) {
        r.focus({ preventScroll: !0 });
        return;
      }
  }
}
function vi(e) {
  const { button: t, coarse: n } = dr();
  return n ? Math.max(e, Math.round(e * (t.minimal.fs / 12))) : e;
}
function ji({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: s,
  shrink: o = !1,
  stretch: l = !1,
  className: a = "",
  style: d,
  ...g
}) {
  const f = $(null), u = vi(n), m = vi(t === "auto" ? 0 : t), b = t === "auto" ? "auto" : m, x = $(null), [y, k] = he(null), v = (p) => {
    f.current = p, typeof s == "function" ? s(p) : s && (s.current = p);
  };
  Ve(() => {
    if (e) return;
    const p = f.current;
    if (!p || (x.current = p.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const D = new ResizeObserver(() => {
      x.current = p.getBoundingClientRect().width;
    });
    return D.observe(p), () => D.disconnect();
  }, [e]), Ve(() => {
    if (!e || b !== "auto") {
      k(null);
      return;
    }
    k(x.current);
    const p = requestAnimationFrame(() => k(null));
    return () => cancelAnimationFrame(p);
  }, [e, b]);
  const [N, A] = he(!1), [V, _] = he(null), oe = $(!1);
  Ve(() => {
    if (e) {
      oe.current = !0, A(!1), _(null);
      return;
    }
    if (!oe.current || b !== "auto") return;
    oe.current = !1, A(!0);
    let p = 0, D = 0;
    return (() => {
      var Q;
      const M = (Q = f.current) == null ? void 0 : Q.firstElementChild, R = (M == null ? void 0 : M.getBoundingClientRect().width) ?? 0;
      R > 0 ? (p = requestAnimationFrame(() => _(R)), D = window.setTimeout(() => {
        A(!1), _(null);
      }, en + 30)) : A(!1);
    })(), () => {
      cancelAnimationFrame(p), window.clearTimeout(D);
    };
  }, [e, b]);
  const te = e ? y ?? u : N ? V ?? u : b === "auto" ? "auto" : b;
  return /* @__PURE__ */ U(
    "div",
    {
      ...g,
      ref: v,
      className: `relative ${l ? "flex" : "inline-flex"} ${o ? "shrink-0" : ""} ${a}`,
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
function Al(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function Ml(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function Pl(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function Ll(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function Rl(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), i = (e.detail || "").toLowerCase(), s = ((t == null ? void 0 : t.label) || "").toLowerCase(), o = e.fields || [], l = [
    r,
    i,
    s,
    e.keywords || "",
    ...o.map((a) => a.value.toLowerCase())
  ].join(`
`);
  if (!n.every((a) => l.includes(a))) return { matched: !1 };
  if (n.every((a) => r.includes(a) || s.includes(a))) return { matched: !0 };
  for (const a of n) {
    const d = o.find((g) => g.value.toLowerCase().includes(a));
    if (d) {
      const g = d.value.trim();
      return { matched: !0, detail: `${d.label}: ${g.length > 48 ? `${g.slice(0, 47)}…` : g}` };
    }
    if (i.includes(a)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function Is(e, t, n) {
  const r = Ll(n), i = r.length > 0, s = new Map(t.map((d) => [d.key, d])), o = [];
  for (const d of e) {
    const { matched: g, detail: f } = Rl(d, d.group ? s.get(d.group) : void 0, r);
    g && o.push({ item: d, detail: f });
  }
  const l = new Set(o.map((d) => d.item.group).filter(Boolean)), a = i ? t.filter((d) => l.has(d.key) || d.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: o, visibleGroups: a, hasQuery: i };
}
function Il(e) {
  var g;
  const { hits: t, visibleGroups: n, hasQuery: r } = Is(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const s = e.items.filter((f) => f.pinned), o = e.items.filter((f) => !f.pinned), l = t.filter((f) => f.item.pinned), a = t.filter((f) => !f.item.pinned);
  if (!r) {
    for (const f of s) i.push({ kind: "item", hit: { item: f } });
    if (e.browseAll) {
      for (const f of o) i.push({ kind: "item", hit: { item: f } });
      return i;
    }
    if (e.browseGroups !== !1)
      for (const f of n) {
        i.push({ kind: "group", group: f });
        const u = ((g = e.expandedGroups) == null ? void 0 : g.has(f.key)) ?? !1;
        if (e.includeGroupItems)
          for (const m of o)
            m.group === f.key && i.push({ kind: "item", hit: { item: m }, hidden: !u });
        else if (u)
          for (const m of o)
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
const Fl = Vt.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: s, style: o, buttonRef: l, onActivate: a, onEscape: d, onTab: g }, f) {
  const u = An(() => {
  }, !1), m = ce((b) => {
    l == null || l(b), typeof f == "function" ? f(b) : f && (f.current = b);
  }, [l, f]);
  return /* @__PURE__ */ h(
    "button",
    {
      ref: m,
      type: "button",
      tabIndex: s,
      "data-search-edit": t,
      "aria-label": n,
      title: n,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Alt+Enter",
      className: "ui-press pointer-events-auto flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
      style: { width: r, height: r, ...o },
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
      children: /* @__PURE__ */ h(ic, { size: i, "aria-hidden": "true" })
    }
  );
});
function Hl({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: s,
  triggerVariant: o = "primary",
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
  browseAll: N = !1,
  selectedId: A,
  autoFocus: V = !0,
  collapsedWidth: _ = 128,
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
  emptyActions: P,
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
  renderItem: Le,
  editRecord: le,
  onEditPendingChange: De,
  onEditExitTab: Y,
  highlightOnOpen: xe = !0,
  ref: ke
}) {
  const qe = d !== void 0, Te = ki(), [Re, Oe] = he(""), K = qe ? d : Re, de = ce((c) => {
    qe || Oe(c), g == null || g(c);
  }, [qe, g]), me = ae !== void 0, [ye, Ue] = he(!1), S = me ? ae : ye, J = ce((c) => {
    me || Ue(c), ie == null || ie(c);
  }, [me, ie]), [I, Ce] = he(n === "inline"), Pe = je(() => t.map((c) => c.key).join("\0"), [t]), Fe = je(() => new Set(Pe ? Pe.split("\0") : []), [Pe]), [Ne, O] = he(() => k ? Fe : /* @__PURE__ */ new Set()), [q, ge] = he(!1), [pe, $e] = he(0), ze = $(0), tt = $(!1), mt = $(null), nt = $(null), Ae = ce((c, w = "keyboard") => {
    const F = w === "pointer";
    ze.current === c && tt.current === F || (ze.current = c, tt.current = F, $e(c));
  }, []), It = ce((c, w) => {
    Zr(w.nativeEvent) && Ae(c, "pointer");
  }, [Ae]), Ge = $(null), St = $(null), ln = $(null), ft = $(null), Ht = $(null), pt = $(0), yt = bn();
  Qr(yt);
  const vt = mr({ enabled: S }), bt = $(vt.viewport);
  bt.current = vt.viewport;
  const Lt = Yn(), wt = Xn(), [zt, tn] = he(!1), un = (S || zt) && wt === "next" && yt ? Xt(yt) : null, L = $(wt);
  L.current = wt;
  const j = $(S), ve = $(S);
  j.current = S;
  const Ee = zi(), we = dt(), We = yr(), Qe = rl(), rt = Ds(), Zt = Wi("sm"), nn = vi(oe), kt = we.iconButton, vr = Math.min(we.check.selectionCheck, we.menu.group.lineHeight), wn = Math.max(we.meta.mdFs, we.menu.group.lineHeight), Nt = we.menu.editLane.box, Mn = we.menu.editLane.glyph, dn = 8 + (((W == null ? void 0 : W.length) || 0) + (K ? 1 : 0)) * (kt.box + 2), [Kt, qt] = he({ top: 0, left: 0, maxH: 288, ready: !1 }), [Rt, ei] = he(0), ti = se && te == null, Ot = S && (!ti || Rt > 0), fn = ce(() => {
    var be;
    const c = Ht.current;
    if (c) return c;
    const w = (Z == null ? void 0 : Z.current) ?? Ge.current;
    if (!w || !w.isConnected) return null;
    const F = (be = w.closest) == null ? void 0 : be.call(w, "[data-glide-overlay]"), X = (F && F.isConnected ? F : w).getBoundingClientRect();
    return { left: X.left, top: X.top, width: X.width, height: X.height };
  }, [Z]), Pn = ce(() => {
    const c = fn();
    return c ? { x: c.left, y: c.top, width: c.width, height: c.height } : null;
  }, [fn]), br = je(() => ({
    get current() {
      var X;
      const c = Ht.current;
      if (c) return c;
      const w = (Z == null ? void 0 : Z.current) ?? Ge.current;
      if (!w || !w.isConnected) return null;
      const F = (X = w.closest) == null ? void 0 : X.call(w, "[data-glide-overlay]");
      if (!F || !F.isConnected) return null;
      const z = F.getBoundingClientRect();
      return { left: z.left, top: z.top, width: z.width, height: z.height };
    }
  }), [Z]), [rn, Qn] = he(0);
  Pi({
    anchorRef: Z ?? Ge,
    panelRef: ft,
    open: Ot && wt === "legacy",
    maxHeight: C,
    anchorRectRef: br,
    onPosition: (c) => qt({ top: c.top, left: c.left, maxH: c.maxH, ready: c.ready })
  }), Ur({
    anchor: Pn,
    anchorElement: Z ?? Ge,
    panelRef: ft,
    layer: un,
    open: Ot && wt === "next",
    maxHeight: C,
    refreshKey: rn,
    onPosition: (c) => qt({ top: c.top, left: c.left, maxH: c.maxH, ready: c.ready })
  }), Ve(() => {
    S && !ve.current && qt((c) => c.ready ? { ...c, ready: !1 } : c), ve.current = S;
  }, [S]), Ve(() => {
    const c = (Z == null ? void 0 : Z.current) ?? Ge.current;
    !S || !c || ei(c.getBoundingClientRect().width);
  }, [S, I, Z]), fe(() => {
    S && tn(!0);
  }, [S]);
  const ni = gr({
    visible: S,
    morph: R,
    anchor: () => {
      const c = (Z == null ? void 0 : Z.current) ?? Ge.current;
      if (!c || !c.isConnected) return null;
      const w = c.getBoundingClientRect();
      return { left: w.left, top: w.top, width: w.width, height: w.height };
    },
    ref: ft,
    cloneOnUnmount: !0,
    onClosed: () => {
      tn(!1), qt((c) => c.ready ? { ...c, ready: !1 } : c);
    }
  });
  fe(() => {
    var w;
    if (!zt) return;
    const c = (w = ft.current) == null ? void 0 : w.querySelector("[data-search-scroller]");
    if (c)
      return Li(c);
  }, [zt]);
  const kn = (P || []).map(
    (c) => typeof c.label == "function" ? c.label(K) : c.label
  ), Ze = je(
    () => Il({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: D ? "" : K,
      browseGroups: x || k || y,
      browseAll: N,
      expandedGroups: Ne,
      emptyActionLabels: kn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, K, D, x, k, y, N, Ne, kn.join("\0")]
  ), At = je(
    () => (re || []).map((c, w) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(K) : c.label,
      actionIndex: w,
      source: "leading"
    })),
    [re, K]
  ), Ln = je(
    () => (ne || []).map((c, w) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(K) : c.label,
      actionIndex: w,
      source: "footer"
    })),
    [ne, K]
  ), Zn = Ze.some((c) => c.kind === "empty"), Rn = At.length > 0 && !(ee && Zn), at = Rn ? At.length : 0, Et = je(
    () => [...Rn ? At : [], ...Ze, ...Ln],
    [Rn, At, Ze, Ln]
  ), xn = !!u || y && !K.trim(), Bt = je(
    () => Et.map((c, w) => ({ row: c, index: w })).filter((c) => !(c.row.kind === "empty" || c.row.kind === "item" && c.row.hidden || c.row.kind === "group" && !xn)),
    [Et, xn]
  ), wr = (y || k) && !K.trim(), kr = S && pe >= 0 && Bt.some((c) => c.index === pe) ? `${Te}-opt-${pe}` : void 0, ct = !!E, Ct = je(
    () => e.filter((c) => c.checkable !== !1).map((c) => c.id),
    [e]
  ), hn = je(() => K.trim() ? Is(e, t, K).hits.filter((c) => c.item.checkable !== !1).map((c) => c.item.id) : Ct, [e, t, K, Ct]), Sn = je(() => new Set(hn), [hn]), Jn = je(() => {
    const c = new Set((E == null ? void 0 : E.disabledIds) ?? []);
    for (const w of e) w.disabled && c.add(w.id);
    return Array.from(c);
  }, [e, E == null ? void 0 : E.disabledIds]), Ye = bs({
    mode: (E == null ? void 0 : E.mode) ?? "draft",
    selectedIds: (E == null ? void 0 : E.selectedIds) ?? ks,
    itemIds: Ct,
    visibleIds: hn,
    max: E == null ? void 0 : E.max,
    disabledIds: Jn,
    indicator: E == null ? void 0 : E.indicator,
    onCommit: E == null ? void 0 : E.onCommit,
    onDraftChange: E == null ? void 0 : E.onDraftChange,
    onToggle: E == null ? void 0 : E.onToggle
  }), gn = $(Ye.reset);
  gn.current = Ye.reset;
  const xr = typeof (E == null ? void 0 : E.commitLabel) == "function" ? E.commitLabel(Ye.count) : (E == null ? void 0 : E.commitLabel) ?? `Select ${Ye.count}`, [xt, In] = he(null), Mt = $(null), mn = $(!0), T = $(De);
  T.current = De, fe(() => (mn.current = !0, () => {
    var c;
    mn.current = !1, Mt.current && (Mt.current = null, (c = T.current) == null || c.call(T, !1));
  }), []);
  const B = $(/* @__PURE__ */ new Map()), ue = $(null), [Ie, He] = he({}), [Ke, ot] = he(null), Je = je(
    () => new Set((E == null ? void 0 : E.disabledIds) ?? []),
    [E == null ? void 0 : E.disabledIds]
  ), Tt = ce((c) => !!c.disabled || ct && Je.has(c.id), [ct, Je]), lt = ce((c) => {
    if (!c || c.kind !== "item" || c.hidden) return null;
    const w = c.hit.item;
    if (!Al(w) || Tt(w)) return null;
    const F = Ml(w, le);
    return F ? { item: w, action: F } : null;
  }, [le, Tt]), Dt = je(() => {
    if (!le || xt) return [];
    const c = [];
    return Ze.forEach((w, F) => {
      const z = lt(w);
      z && c.push({ item: z.item, rowIndex: at + F, action: z.action });
    }), c;
  }, [le, xt, Ze, at, lt]), En = je(
    () => $t ? Dt : Dt.filter((c) => c.rowIndex === pe),
    [Dt, pe]
  ), Yt = ce(() => {
    const c = ft.current;
    if (!c) return;
    const w = c.getBoundingClientRect(), F = c.querySelector("[data-search-scroller]"), z = (F == null ? void 0 : F.getBoundingClientRect()) ?? w;
    let X = z.top;
    for (const Xe of c.querySelectorAll("[data-sticky-header]"))
      for (const et of Array.from(Xe.children)) {
        const ut = et.getBoundingClientRect();
        ut.height > 0 && ut.top <= z.top + 1 && ut.bottom > X && ut.bottom < z.bottom && (X = Math.min(ut.bottom, z.bottom));
      }
    const be = {
      top: Math.round(Math.max(0, X - w.top)),
      right: Math.round(Math.max(0, w.right - z.right)),
      bottom: Math.round(Math.max(0, w.bottom - z.bottom)),
      left: Math.round(Math.max(0, z.left - w.left))
    };
    ot((Xe) => JSON.stringify(Xe) === JSON.stringify(be) ? Xe : be);
    const Be = new Set(En.map((Xe) => Xe.item.id)), _e = {};
    for (const Xe of Dt) {
      if (!Be.has(Xe.item.id)) continue;
      const et = c.querySelector(`[data-search-row="${Xe.rowIndex}"]`);
      if (!et) continue;
      const ut = et.querySelector("[data-search-edit-slot]"), ht = et.getBoundingClientRect(), sn = ut ? ut.getBoundingClientRect() : null, Wt = sn ?? {
        top: ht.top + (ht.height - Nt) / 2,
        bottom: ht.top + (ht.height + Nt) / 2,
        left: ht.right - Nt - 4,
        width: Nt,
        height: Nt
      };
      Wt.bottom <= X || Wt.top >= z.bottom || (_e[Xe.item.id] = {
        top: Math.round(Wt.top - w.top),
        left: Math.round(Wt.left - w.left),
        width: Math.round(sn ? Wt.width : Nt),
        height: Math.round(sn ? Wt.height : Nt)
      });
    }
    He((Xe) => JSON.stringify(Xe) === JSON.stringify(_e) ? Xe : _e);
  }, [Dt, En, Nt]);
  Ve(() => {
    !S || xt || !le || Yt();
  }, [S, xt, le, Yt, Ze, Ne, pe, K, Kt.ready, Kt.left, Kt.top, e, Ye.count]), fe(() => {
    var X, be;
    if (!S || xt || !le) return;
    const c = (X = ft.current) == null ? void 0 : X.querySelector("[data-search-scroller]");
    if (!c) return;
    let w = 0;
    const F = () => {
      w || (w = requestAnimationFrame(() => {
        w = 0, Yt();
      }));
    };
    c.addEventListener("scroll", F, { passive: !0 }), window.addEventListener("resize", F);
    let z = null;
    if (typeof ResizeObserver < "u") {
      z = new ResizeObserver(F), z.observe(c);
      for (const Be of ((be = ft.current) == null ? void 0 : be.querySelectorAll("[data-search-group-items]")) ?? [])
        z.observe(Be);
    }
    return () => {
      c.removeEventListener("scroll", F), window.removeEventListener("resize", F), z == null || z.disconnect(), w && cancelAnimationFrame(w);
    };
  }, [S, xt, le, Yt, Ne]);
  const Fn = ce(() => {
    const c = (Z == null ? void 0 : Z.current) ?? Ge.current;
    if (!c) return null;
    const w = [];
    St.current && w.push(St.current), w.push(...Array.from(c.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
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
  }, [Z]), Sr = ce(() => {
    var c;
    (c = Fn()) == null || c.focus({ preventScroll: !0 });
  }, [Fn]), Er = ce((c) => {
    var Be;
    if (Mt.current) return;
    const w = Ze.find((_e) => _e.kind === "item" && !_e.hidden && _e.hit.item.id === c), F = lt(w);
    if (!F) return;
    const { item: z, action: X } = F;
    Mt.current = c, In(c), (Be = T.current) == null || Be.call(T, !0);
    let be;
    try {
      be = Promise.resolve(X.open());
    } catch {
      be = Promise.resolve("unavailable");
    }
    be.catch(() => "unavailable").then(() => {
      var ht, sn, Wt;
      if (!mn.current) return;
      Mt.current = null, In(null), (ht = T.current) == null || ht.call(T, !1);
      const _e = ((sn = (Z == null ? void 0 : Z.current) ?? Ge.current) == null ? void 0 : sn.ownerDocument) ?? document, Xe = _e.activeElement, et = Xe instanceof Element ? Xe : null;
      (!et || et === _e.body || et === _e.documentElement || !!((Wt = et.closest) != null && Wt.call(et, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Sr();
    });
  }, [Ze, lt, Sr, Z]), ri = ce((c) => {
    const w = B.current.get(c);
    return !w || !w.isConnected ? !1 : (w.focus({ preventScroll: !0 }), !0);
  }, []), Os = ce(() => {
    Sr();
  }, [Sr]), Bs = ce((c) => {
    if (Y) {
      Y(c);
      return;
    }
    const w = Fn();
    if (w) {
      const F = sr(w), z = c ? F.prev[0] : F.next[0];
      z ? z.focus() : w.blur();
    }
  }, [Y, Fn]), Pt = ce((c = !0) => {
    var w;
    Mt.current || (J(!1), n === "expandable" && ((w = St.current) == null || w.blur(), Ce(!1), c && requestAnimationFrame(() => {
      Ls(Ge.current) && Rs(Ge.current, ln.current);
    })), me || de(""), Ae(0), O(k ? Fe : /* @__PURE__ */ new Set()), m == null || m());
  }, [n, m, de, k, Fe, me, J]);
  fe(() => {
    if (K.trim() || !k) {
      O((c) => c.size ? /* @__PURE__ */ new Set() : c);
      return;
    }
    O((c) => c.size === Fe.size && [...Fe].every((w) => c.has(w)) ? c : Fe);
  }, [K, k, Fe]);
  const Cr = $(!1), Hn = $(!1);
  Ve(() => {
    if (!S) {
      Cr.current = !1, Hn.current = !1, ge(!1), k || O((X) => X.size ? /* @__PURE__ */ new Set() : X);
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
      Hn.current = !0, ge(!0), O(new Set(z));
      return;
    }
    if (xe && A) {
      const X = Et.findIndex((be) => be.kind === "item" && be.hit.item.id === A);
      X >= 0 && Ae(X);
    }
    Cr.current = !0;
  }, [S, y, K, t, e, A, E == null ? void 0 : E.selectedIds, v, Ne, Et, xe, Ae, k]);
  const Cn = ce((c) => {
    O((w) => {
      const F = new Set(w);
      return F.has(c) ? F.delete(c) : (v === "single" && F.clear(), F.add(c)), F;
    });
  }, [v]), on = ce(() => {
    var w;
    if (S) {
      (w = St.current) == null || w.focus({ preventScroll: !0 });
      return;
    }
    if (gn.current(), n === "expandable" && !I) {
      const F = Ge.current;
      if (F) {
        const z = F.style.transition, X = F.style.width;
        F.style.transition = "none", F.style.width = `${nn}px`;
        const be = F.getBoundingClientRect();
        Ht.current = { left: be.left, top: be.top, width: be.width, height: be.height }, L.current === "next" && Qn((Be) => Be + 1), F.style.width = X, F.offsetWidth, F.style.transition = z, window.clearTimeout(pt.current), pt.current = window.setTimeout(() => {
          Ht.current !== null && (Ht.current = null, L.current === "next" && j.current && Qn((Be) => Be + 1));
        }, en + 80);
      }
    }
    Ce(!0), J(!0);
    const c = A ? Ze.findIndex((F) => F.kind === "item" && F.hit.item.id === A) : -1;
    Ae(c >= 0 ? at + c : xe ? at : -1);
  }, [S, n, I, nn, at, Ze, A, xe]);
  fe(() => () => {
    window.clearTimeout(pt.current), Ht.current = null;
  }, []), fe(() => {
    S || (mt.current = null), nt.current = null;
  }, [S, K]), Ve(() => {
    var c;
    n !== "expandable" || !I || !S || !V || (c = St.current) == null || c.focus({ preventScroll: !0 });
  }, [n, I, S, V]);
  const Gi = $(Pt);
  Gi.current = Pt;
  const Yi = S && !se && (n === "inline" || I);
  fe(() => {
    var z;
    if (!Yi) return;
    const c = ((z = Ge.current) == null ? void 0 : z.ownerDocument) ?? document, w = c.defaultView;
    if (!w) return;
    const F = (X) => {
      if (X.key !== "Escape" || X.defaultPrevented || Mt.current) return;
      const be = X.target, Be = c.activeElement, _e = (et) => {
        var ut, ht;
        return !!et && (et instanceof Element || et.nodeType === 1) && (((ut = et.closest) == null ? void 0 : ut.call(et, "[data-search-edit]")) || ((ht = ue.current) == null ? void 0 : ht.contains(et)));
      };
      if (_e(Be) || _e(be)) return;
      const Xe = (et) => {
        var ut, ht;
        return !!et && (((ut = Ge.current) == null ? void 0 : ut.contains(et)) || ((ht = ft.current) == null ? void 0 : ht.contains(et)));
      };
      !Xe(Be) && !Xe(be) || (X.preventDefault(), X.stopImmediatePropagation(), Gi.current());
    };
    return w.addEventListener("keydown", F, !0), () => w.removeEventListener("keydown", F, !0);
  }, [Yi]), fe(() => {
    var F;
    if (!S) return;
    const c = ((F = Ge.current) == null ? void 0 : F.ownerDocument) ?? yt;
    if (!c) return;
    const w = (z) => {
      var be, Be, _e, Xe;
      if (Mt.current) return;
      const X = ((be = z.composedPath) == null ? void 0 : be.call(z)[0]) ?? z.target;
      !X || typeof X.nodeType != "number" || (Be = Ge.current) != null && Be.contains(X) || (_e = ft.current) != null && _e.contains(X) || (Xe = Z == null ? void 0 : Z.current) != null && Xe.contains(X) || Pt(!1);
    };
    return c.addEventListener("pointerdown", w, !0), () => c.removeEventListener("pointerdown", w, !0);
  }, [S, Pt, yt, Z]);
  const zn = ce((c) => {
    var w;
    if (!Mt.current && !(c.kind === "item" && Tt(c.hit.item))) {
      if (c.kind === "item" ? mt.current = c.hit.item.id : (c.kind === "group" || c.kind === "action") && (mt.current = null), c.kind === "group") {
        if (ct) {
          const F = (w = E == null ? void 0 : E.groupToken) == null ? void 0 : w.call(E, c.group.key);
          if (F) {
            Ye.canToggle(F) && Ye.toggle(F);
            return;
          }
          const z = e.filter((X) => X.group === c.group.key && X.checkable !== !1 && Sn.has(X.id) && !Ye.isDisabled(X.id)).map((X) => X.id);
          z.length && Ye.toggleGroup(z);
          return;
        }
        u ? (u(c.group), b && Pt()) : xn && Cn(c.group.key);
        return;
      }
      if (c.kind === "item") {
        if (ct) {
          if (Ye.canToggle(c.hit.item.id)) {
            const F = Bt.findIndex((X) => X.row === c), z = (X) => {
              const be = Bt[X];
              return (be == null ? void 0 : be.row.kind) === "item" ? be.row.hit.item.id : null;
            };
            nt.current = F < 0 ? null : { up: z(F - 1), down: z(F + 1) }, Ye.toggle(c.hit.item.id), Ae(-1, "keyboard");
          }
          return;
        }
        f(c.hit.item), b && Pt();
        return;
      }
      if (c.kind === "action") {
        const F = c.source === "leading" ? re : c.source === "footer" ? ne : P, z = F == null ? void 0 : F[c.actionIndex];
        z && z.onClick(K), b && Pt();
      }
    }
  }, [Pt, b, P, ne, xn, Tt, e, re, E, ct, Bt, f, u, K, Ye, Ae, Cn, Sn]), ii = (c) => {
    if (Bt.length === 0) return;
    const w = nt.current, F = c === 1 ? w == null ? void 0 : w.down : w == null ? void 0 : w.up;
    if (F != null) {
      const Be = Bt.find(
        (_e) => _e.row.kind === "item" && _e.row.hit.item.id === F
      );
      if (Be) {
        nt.current = null, Ae(Be.index);
        return;
      }
    }
    let z = pe;
    if (z < 0 && mt.current) {
      const Be = Bt.find(
        (_e) => _e.row.kind === "item" && _e.row.hit.item.id === mt.current
      );
      Be && (z = Be.index);
    }
    const X = Bt.findIndex((Be) => Be.index === z), be = X < 0 ? 0 : (X + c + Bt.length) % Bt.length;
    Ae(Bt[be].index);
  };
  Qs(ke, () => ({
    moveHighlight: ii,
    activateHighlighted: () => {
      if (tt.current) return !1;
      const c = pe >= 0 ? Et[pe] : void 0;
      return c ? (zn(c), Ae(-1, "keyboard"), !0) : !1;
    },
    close: Pt,
    selectAll: () => {
      ct && Ye.setAll(!0);
    },
    setSelection: (c) => {
      Ye.reset(c);
    },
    editHighlighted: () => {
      if (Mt.current) return !1;
      const c = lt(pe >= 0 ? Et[pe] : void 0);
      return c ? (Er(c.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const c = lt(pe >= 0 ? Et[pe] : void 0);
      return c ? ri(c.item.id) : !1;
    },
    isEditing: () => !!Mt.current
  }), [Et, pe, zn, Pt, lt, Er, ri]);
  const Xi = (c) => {
    if (!Mt.current) {
      if (le && c.key === "F2" && S) {
        if (Jt(c)) return;
        c.preventDefault(), c.stopPropagation();
        const w = lt(pe >= 0 ? Et[pe] : void 0);
        w && ri(w.item.id);
        return;
      }
      if (le && c.key === "Enter" && c.altKey && S) {
        if (Jt(c)) return;
        c.preventDefault(), c.stopPropagation();
        const w = lt(pe >= 0 ? Et[pe] : void 0);
        w && Er(w.item.id);
        return;
      }
      if (ct && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
        c.preventDefault(), c.stopPropagation(), Ye.setAll(!0);
        return;
      }
      if (c.key === "ArrowDown")
        c.preventDefault(), S ? ii(1) : on();
      else if (c.key === "ArrowUp")
        c.preventDefault(), ii(-1);
      else if ((c.key === "ArrowRight" || c.key === "ArrowLeft") && y && S && !K.trim()) {
        const w = Et[pe];
        if ((w == null ? void 0 : w.kind) === "group") {
          const F = Ne.has(w.group.key);
          (c.key === "ArrowRight" || F) && (c.preventDefault(), Cn(w.group.key));
        } else if ((w == null ? void 0 : w.kind) === "item" && c.key === "ArrowLeft" && w.hit.item.group) {
          c.preventDefault();
          const F = w.hit.item.group;
          Ne.has(F) && Cn(F);
          const z = Et.findIndex((X) => X.kind === "group" && X.group.key === F);
          z >= 0 && Ae(z);
        }
      } else if (c.key === "Enter") {
        if (c.preventDefault(), Jt(c)) return;
        const w = Et[pe] ?? Et[0];
        w && zn(w);
      } else c.key === "Escape" && (c.preventDefault(), Pt());
    }
  }, Ui = (c) => {
    Mt.current || n === "expandable" && !I || (de(c), S || J(!0));
  };
  fe(() => {
    if (D) {
      const w = K.trim().toLowerCase();
      if (!w) {
        const z = A ? Ze.findIndex((X) => X.kind === "item" && X.hit.item.id === A) : -1;
        Ae(z >= 0 ? at + z : -1);
        return;
      }
      const F = Ze.findIndex((z) => z.kind === "item" && z.hit.item.label.toLowerCase().includes(w));
      Ae(F >= 0 ? at + F : -1);
      return;
    }
    if (me) {
      const w = K.trim().toLowerCase();
      if (!!w && e.some((X) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (X.tone !== "create" || !ct) && (X.id.toLowerCase() === w || X.label.toLowerCase() === w)
      ))) {
        Ae(-1);
        return;
      }
      const z = Ze.findIndex((X) => X.kind === "item" && X.hit.item.tone !== "create");
      if (z >= 0) {
        Ae(at + z);
        return;
      }
    }
    const c = Ze.findIndex((w) => w.kind === "item");
    Ae(c >= 0 ? at + c : at);
  }, [K]), fe(() => {
    if (!S || K.trim()) return;
    const c = A ? Ze.findIndex((w) => w.kind === "item" && w.hit.item.id === A) : -1;
    Ae(c >= 0 ? at + c : xe ? at : -1);
  }, [S]), Ve(() => {
    S && gn.current();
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
          w.onClick(K, { close: Pt }), w.keepOpen || Pt();
        },
        style: { width: kt.box, height: kt.box },
        className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
        "data-search-field-action": w.key,
        children: /* @__PURE__ */ h(
          "span",
          {
            style: { width: kt.icon, height: kt.icon },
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
        style: { width: kt.box, height: kt.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ h(ur, { size: kt.icon })
      }
    )
  ] }), Zi = i === void 0 ? /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5" }) : i, Ji = s === void 0 ? Zi : s, Tr = Ji ? /* @__PURE__ */ h(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: kt.icon, height: kt.icon },
      children: Ji
    }
  ) : null, _s = /* @__PURE__ */ U("div", { className: "relative w-full", children: [
    Tr,
    /* @__PURE__ */ h(
      "input",
      {
        ref: St,
        value: K,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": S && !xt,
        "aria-controls": `${Te}-listbox`,
        "aria-activedescendant": xt ? void 0 : kr,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": le ? "Alt+Enter F2" : void 0,
        onChange: (c) => Ui(c.target.value),
        onFocus: (c) => {
          x && on(), vt.revealElement(c.currentTarget);
        },
        onClick: () => {
          x && on();
        },
        onKeyDown: Xi,
        placeholder: a,
        style: { ...Zt, paddingLeft: Tr ? 12 + kt.icon + 6 : void 0, paddingRight: dn },
        className: `${qr("sm")} w-full`
      }
    ),
    Qi(() => {
      de(""), S || on();
    })
  ] }), Vs = /* @__PURE__ */ U("div", { className: "absolute inset-0", children: [
    Tr,
    /* @__PURE__ */ h(
      "input",
      {
        ref: St,
        value: K,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": S && !xt,
        "aria-controls": `${Te}-listbox`,
        "aria-activedescendant": xt ? void 0 : kr,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": le ? "Alt+Enter F2" : void 0,
        onChange: (c) => Ui(c.target.value),
        onFocus: (c) => {
          x && I && on(), vt.revealElement(c.currentTarget);
        },
        onClick: () => {
          x && I && on();
        },
        onKeyDown: Xi,
        placeholder: a,
        tabIndex: I ? 0 : -1,
        style: { ...Zt, paddingLeft: Tr ? 12 + kt.icon + 6 : void 0, paddingRight: dn },
        className: `${qr("sm")} h-full w-full`
      }
    ),
    Qi(() => {
      de(""), !S && I && on();
    })
  ] });
  fe(() => {
    if (!S || tt.current || pe <= 0) return;
    const c = ft.current;
    ar(
      c == null ? void 0 : c.querySelector(`[data-search-row="${pe}"]`),
      (c == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null,
      vt.viewport
    );
  }, [S, pe, vt.viewport, Kt]), Ve(() => {
    if (!S) return;
    const c = ft.current, w = c == null ? void 0 : c.querySelector("[data-search-scroller]");
    if (!w || typeof ResizeObserver > "u") return;
    const F = new ResizeObserver(() => {
      if (tt.current || ze.current <= 0) return;
      const z = ft.current;
      ar(
        z == null ? void 0 : z.querySelector(`[data-search-row="${ze.current}"]`),
        (z == null ? void 0 : z.querySelector("[data-search-scroller]")) ?? null,
        bt.current
      );
    });
    return F.observe(w), () => F.disconnect();
  }, [S]), fe(() => {
    if (!S) return;
    const c = St.current;
    if (!c) return;
    const w = c.ownerDocument.activeElement;
    w && (w === c || c.contains(w)) && vt.revealElement(c);
  }, [S, vt]);
  const oi = $(Ze);
  oi.current = Ze;
  const eo = $(A);
  eo.current = A;
  const to = $(E == null ? void 0 : E.selectedIds);
  to.current = E == null ? void 0 : E.selectedIds, Ve(() => {
    if (!S || !Hn.current || !q) return;
    const c = ft.current;
    if (!c) return;
    const w = A ? [A] : [...(E == null ? void 0 : E.selectedIds) ?? []];
    if (!w.length) {
      Hn.current = !1;
      return;
    }
    const F = new Set(w), z = Ze.findIndex((be) => be.kind === "item" && F.has(be.hit.item.id));
    if (z < 0) {
      Hn.current = !1;
      return;
    }
    const X = c.querySelector(`[data-search-row="${at + z}"]`);
    X && (Nn(X, "center", c.querySelector("[data-search-scroller]") ?? null), Hn.current = !1);
  }, [S, Ne, Ze, A, E == null ? void 0 : E.selectedIds, q, at]), Ve(() => {
    q && ge(!1);
  }, [q]);
  const no = ys({
    open: S,
    block: "center",
    ready: Kt.ready,
    scroller: () => {
      var c;
      return ((c = ft.current) == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null;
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
      return c < 0 ? null : ((F = ft.current) == null ? void 0 : F.querySelector(`[data-search-row="${c}"]`)) ?? null;
    }
  }), si = (c, w, F = !1) => {
    const z = pe === w, X = !ct && A !== void 0 && c.hit.item.id === A, be = ct ? Ye.isSelected(c.hit.item.id) : X, Be = Tt(c.hit.item), _e = ct && !Ye.canToggle(c.hit.item.id), Xe = c.hit.item.tone === "create" ? M === "light" ? { background: z ? "#d1fae5" : "#ecfdf5", color: z ? "#065f46" : "#047857" } : { background: z ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: z ? "#d1fae5" : "#6ee7b7" } : void 0, ut = !!le && c.hit.item.tone !== "create" && c.hit.item.checkable !== !1 && !Be ? /* @__PURE__ */ h(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Nt, height: Nt }
      }
    ) : void 0;
    return /* @__PURE__ */ U(
      _t,
      {
        role: "option",
        id: `${Te}-opt-${w}`,
        "aria-selected": be,
        "aria-disabled": Be || _e ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": c.hit.item.id,
        "data-search-row": w,
        "data-search-create": c.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (ht) => ht.preventDefault(),
        onPointerMove: (ht) => It(w, ht),
        onClick: () => zn(c),
        style: { ...We, ...F ? Qe : null, ...c.hit.item.rowStyle, ...Xe },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ee.itemDefault} ${c.hit.item.rowClassName ?? ""} ${X ? "ui-item-selected" : ""} ${z ? "ui-item-highlighted" : ""} ${Be ? "opacity-30 pointer-events-none" : _e ? "opacity-50" : ""}`,
        children: [
          ct && c.hit.item.checkable !== !1 && /* @__PURE__ */ h(Vr, { checked: be, disabled: Be || _e, indicator: E == null ? void 0 : E.indicator }),
          Le ? /* @__PURE__ */ U(st, { children: [
            /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Le(c.hit.item, { checked: be, disabled: Be }) }),
            ut
          ] }) : /* @__PURE__ */ U(st, { children: [
            c.hit.item.icon && /* @__PURE__ */ h("span", { className: `${Ee.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`, style: { width: we.menu.icon.glyph, height: we.menu.icon.glyph }, children: c.hit.item.icon }),
            /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: c.hit.item.label }),
            ut,
            (c.hit.detail || c.hit.item.detail) && /* @__PURE__ */ h("span", { style: { fontSize: we.meta.fs }, className: "shrink-0 max-w-[55%] truncate text-zinc-400", children: c.hit.detail || c.hit.item.detail }),
            X && /* @__PURE__ */ h(jr, { width: we.menu.icon.glyph, height: we.menu.icon.glyph, className: "ui-icon shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${c.hit.item.id}`
    );
  }, qs = (c, w) => {
    var io;
    const F = Ne.has(c.group.key), z = y && !K.trim(), X = xn, be = X && pe === w, Be = ct ? e.filter((it) => it.group === c.group.key && Sn.has(it.id) && it.checkable !== !1) : [], _e = Be.filter((it) => !Ye.isDisabled(it.id)).map((it) => it.id), Xe = ct ? (io = E == null ? void 0 : E.groupToken) == null ? void 0 : io.call(E, c.group.key) : void 0, et = !!Xe && Ye.isSelected(Xe), ut = et ? "all" : _e.length > 0 ? Ye.groupState(_e) : "none", ht = et ? Be.length : Be.reduce((it, Gs) => it + (Ye.isSelected(Gs.id) ? 1 : 0), 0), sn = ct && /* @__PURE__ */ h(
      _t,
      {
        tabIndex: -1,
        "aria-label": `Select all ${c.group.label}`,
        onMouseDown: (it) => it.preventDefault(),
        onClick: (it) => {
          it.stopPropagation(), Xe ? Ye.toggle(Xe) : _e.length && Ye.toggleGroup(_e);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Xe || _e.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ h(
          Vr,
          {
            checked: ut === "all",
            indeterminate: ut === "some",
            disabled: !Xe && _e.length === 0,
            indicator: E == null ? void 0 : E.indicator,
            size: vr
          }
        )
      }
    ), Wt = ct ? /* @__PURE__ */ U("span", { style: { fontSize: we.menu.group.fs }, className: `shrink-0 tabular-nums ${X ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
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
          z && Cn(c.group.key);
        },
        style: rt,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-semibold uppercase tracking-wider ui-label ${be ? "ui-item-highlighted" : ""}`,
        children: [
          sn,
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
          Wt,
          z && /* @__PURE__ */ h(
            _t,
            {
              tabIndex: -1,
              "aria-label": `${F ? "Collapse" : "Expand"} ${c.group.label}`,
              "aria-expanded": F,
              onMouseDown: (it) => it.preventDefault(),
              onClick: (it) => {
                it.stopPropagation(), Cn(c.group.key);
              },
              style: { width: wn, height: wn },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ h(
                nr,
                {
                  style: { width: wn, height: wn },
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
          sn,
          c.group.icon && /* @__PURE__ */ h("span", { className: `${Ee.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`, style: { width: we.menu.icon.glyph, height: we.menu.icon.glyph }, children: c.group.icon }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: c.group.label }),
          Wt
        ]
      }
    ) }, `group:${c.group.key}`);
  }, ci = (c, w) => {
    var X;
    const F = pe === w, z = c.source === "leading" ? re : c.source === "footer" ? ne : P;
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
        style: We,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Ee.itemDefault} ${F ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ h("span", { className: `${Ee.icon} shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full`, style: { width: we.menu.icon.glyph, height: we.menu.icon.glyph }, children: ((X = z == null ? void 0 : z[c.actionIndex]) == null ? void 0 : X.icon) || /* @__PURE__ */ h(Gr, { width: we.menu.icon.glyph, height: we.menu.icon.glyph }) }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: c.label })
        ]
      },
      `${c.source || "empty"}:${c.actionIndex}`
    );
  }, Ws = () => /* @__PURE__ */ h("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: G ? G({ query: K, close: Pt }) : /* @__PURE__ */ U(st, { children: [
    /* @__PURE__ */ h("div", { style: { height: kt.box, width: kt.box }, className: "mx-auto mb-1.5 flex items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ h(Rr, { style: { width: kt.icon, height: kt.icon } }) }),
    /* @__PURE__ */ h("div", { style: { fontSize: we.menu.row.fs }, className: "font-medium text-zinc-500", children: Q || `No matches for “${K.trim()}”` }),
    /* @__PURE__ */ h("div", { style: { fontSize: we.meta.fs }, className: "mt-0.5 text-zinc-400", children: H || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Dr = [];
  for (let c = 0; c < Ze.length; c++) {
    const w = Ze[c];
    if (w.kind === "group") {
      const F = [];
      let z = c + 1;
      for (; z < Ze.length && Ze[z].kind === "item" && Ze[z].hit.item.group === w.group.key; )
        F.push({ row: Ze[z], index: z }), z++;
      Dr.push({ group: w, index: c, items: F }), c = z - 1;
    } else w.kind === "item" ? Dr.push({ row: w, index: c }) : Dr.push({ row: w, index: c });
  }
  const js = le && !xt && Dt.length > 0, ro = wt === "next" ? un : Me ?? Lt ?? (yt == null ? void 0 : yt.body) ?? document.body, ai = (S || zt) && ro ? xi(
    /* @__PURE__ */ U(
      "div",
      {
        ref: ni,
        id: `${Te}-panel`,
        "data-search-panel": !0,
        "data-theme": M,
        "data-search-editing": xt ? "" : void 0,
        "aria-hidden": xt ? !0 : void 0,
        inert: xt ? !0 : void 0,
        onPointerEnter: no.engage,
        onPointerDown: (c) => {
          c.stopPropagation(), no.engage();
        },
        onMouseDown: (c) => c.stopPropagation(),
        onClick: (c) => c.stopPropagation(),
        onTransitionEnd: (c) => {
          c.target instanceof Element && c.target.matches("[data-search-group-items]") && Yt();
        },
        onPointerLeave: () => {
          tt.current && Ae(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: wt === "next" ? "absolute" : "fixed",
          left: Kt.left,
          top: Kt.top,
          width: te ?? (n === "expandable" ? nn : Rt || void 0),
          minWidth: p,
          maxHeight: Kt.maxH,
          visibility: Kt.ready && !xt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ U(
            "div",
            {
              id: `${Te}-listbox`,
              role: "listbox",
              "aria-label": a,
              "aria-multiselectable": ct ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Rn && /* @__PURE__ */ U("div", { className: "shrink-0 pb-1", children: [
                  At.map((c, w) => ci(c, w)),
                  Ze.length > 0 && /* @__PURE__ */ h("div", { className: Ee.separator })
                ] }),
                /* @__PURE__ */ U("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ze.length === 0 && /* @__PURE__ */ h("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: G ? G({ query: K, close: Pt }) : /* @__PURE__ */ h(st, { children: "Type to search…" }) }),
                  Dr.map((c) => {
                    if (c.group) {
                      const z = Ne.has(c.group.group.key), X = c.items || [];
                      return /* @__PURE__ */ U(Vt.Fragment, { children: [
                        qs(c.group, at + c.index),
                        wr && /* @__PURE__ */ h(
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
                            children: /* @__PURE__ */ h("div", { className: "overflow-hidden flex flex-col", children: X.map((be) => si(be.row, at + be.index, !0)) })
                          }
                        ),
                        !wr && X.map((be) => si(be.row, at + be.index, !0))
                      ] }, `group:${c.group.group.key}`);
                    }
                    const w = c.row, F = at + c.index;
                    return w.kind === "empty" ? Ws() : w.kind === "action" ? ci(w, F) : w.kind === "item" ? si(w, F) : null;
                  })
                ] }),
                Ln.length > 0 && /* @__PURE__ */ U("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ h("div", { className: Ee.separator }),
                  Ln.map((c, w) => ci(c, at + Ze.length + w))
                ] }),
                ct && (E == null ? void 0 : E.footer) !== !1 && /* @__PURE__ */ h(
                  Ss,
                  {
                    count: Ye.count,
                    max: E == null ? void 0 : E.max,
                    hiddenCount: (E == null ? void 0 : E.hiddenNote) === !1 ? 0 : Ye.hiddenCount,
                    clear: (E == null ? void 0 : E.clear) !== !1,
                    theme: M,
                    onClear: Ye.clear,
                    hero: (E == null ? void 0 : E.mode) === "live" ? void 0 : {
                      label: xr,
                      onClick: () => {
                        Ye.commit(), Pt();
                      },
                      disabled: Ye.count === 0
                    }
                  }
                )
              ]
            }
          ),
          js && /* @__PURE__ */ h(
            "div",
            {
              ref: ue,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Ke ? { clipPath: `inset(${Ke.top}px ${Ke.right}px ${Ke.bottom}px ${Ke.left}px)` } : void 0,
              children: En.map(({ item: c, action: w }) => {
                const F = Ie[c.id];
                return F ? /* @__PURE__ */ h(
                  Fl,
                  {
                    itemId: c.id,
                    label: w.label,
                    box: Nt,
                    iconSize: Mn,
                    tabIndex: $t ? 0 : -1,
                    buttonRef: (z) => {
                      z ? B.current.set(c.id, z) : B.current.delete(c.id);
                    },
                    style: { position: "absolute", top: F.top, left: F.left, width: Math.max(F.width, Nt), height: Math.max(F.height, Nt) },
                    onActivate: () => Er(c.id),
                    onEscape: Os,
                    onTab: Bs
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
    /* @__PURE__ */ h("div", { ref: Ge, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    ai
  ] }) : n === "inline" ? /* @__PURE__ */ U("div", { ref: Ge, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    _s,
    ai
  ] }) : /* @__PURE__ */ h(
    ji,
    {
      expanded: I,
      collapsedWidth: _,
      expandedWidth: oe,
      rootRef: Ge,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Se ? Se({ open: S, expanded: I, toggle: on }) : /* @__PURE__ */ h(
        cr,
        {
          ref: ln,
          type: "button",
          variant: o,
          size: "minimal",
          theme: M === "dark" ? "dark" : "light",
          icon: Zi,
          onClick: on,
          className: `w-full justify-start ${I ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: I ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ U(st, { children: [
        Vs,
        ai
      ] })
    }
  );
}
function vn(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function Fs(e, t, n = "id") {
  const r = t.find((i) => vn(i, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function zl(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function bi(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function Dn(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const i = t.find((l) => vn(l, n) === r);
  if (i) return vn(i, n);
  const s = r.toLowerCase(), o = t.find((l) => l.label.toLowerCase() === s);
  return o ? vn(o, n) : r;
}
function No(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const s of zl(e)) {
    const o = Dn(s, t, n);
    !o || r.has(o) || (r.add(o), i.push(o));
  }
  return i;
}
function Kl(e, t, n, r, i) {
  if (i) return No(e, t, n);
  const s = new Set(t.map((l) => vn(l, n))), o = No(e, t, n).filter((l) => s.has(l));
  return o.length === 0 && e.trim() !== "" ? [...r] : o;
}
function Ol(e, t, n = "id") {
  const r = e.split(",").map((l) => l.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), s = /* @__PURE__ */ new Set(), o = [];
  for (const l of i) {
    const a = Dn(l, t, n);
    !a || s.has(a) || (s.add(a), o.push(a));
  }
  return o;
}
function Bl(e, t, n, r) {
  const i = t.split(",").map((u) => u.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: bi(e), usable: !1 };
  const o = e.split(",").map((u) => u.trim()), l = e.trimEnd().endsWith(",");
  let a = -1;
  for (let u = 0; u < o.length; u += 1)
    o[u] && (a = u);
  const d = [], g = /* @__PURE__ */ new Set();
  let f = "";
  for (let u = 0; u < o.length; u += 1) {
    const m = o[u];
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
function _l(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return t.some((s) => vn(s, n).toLowerCase() === i || s.label.toLowerCase() === i);
}
function Vl(e, t, n = "id") {
  const r = new Set(t.map((i) => vn(i, n)));
  return e.filter((i) => !r.has(i));
}
function Ao(e, t, n, r, i) {
  return i ? i([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((s) => Fs(s, t, n)).join(", ");
}
const ql = () => {
};
function ju({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: s = "multiple",
  appearance: o = "inline",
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
  inputReadOnly: N = !1,
  disabled: A = !1,
  autoFocus: V = !1,
  defaultOpen: _ = !1,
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
  maxMenuHeight: P,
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
  emptyTitle: Le,
  emptyHint: le,
  sortItems: De,
  max: Y,
  disabledIds: xe,
  indicator: ke,
  browse: qe,
  groupToken: Te
}) {
  const Re = an(), Oe = D ?? (Re == null ? void 0 : Re.mode) ?? "light", K = dt(), de = Wi("sm"), me = ce((T) => vn(T, i), [i]), ye = je(() => n.map(me), [n, me]), Ue = je(() => new Map(n.map((T) => [me(T), T])), [n, me]), S = ce((T) => Fs(T, n, i), [n, i]), J = je(() => new Set([...x ?? []].map((T) => T.toLowerCase())), [x]), [I, Ce] = he(!1), [Pe, Fe] = he(""), [Ne, O] = he(() => H ?? ""), [q, ge] = he(Ne), [pe, $e] = he(() => [...e]), [ze, tt] = he(null), [mt, nt] = he(!1), Ae = $(null), It = $(null), Ge = $(null), St = mr({ enabled: I }), ln = $(null), ft = ce((T) => {
    if (Ae.current = T, !ee) return;
    const B = T == null ? void 0 : T.closest(".gdg-pad");
    if (ln.current = B ?? (T == null ? void 0 : T.closest("[data-picker-field]")) ?? null, B && T) {
      const ue = B.getBoundingClientRect().left, Ie = T.getBoundingClientRect().left - ue;
      T.style.maxWidth = `min(400px, calc(100vw - ${ue + 2 * Ie + 8}px))`;
    }
  }, [ee]), Ht = $(null), pt = $(null), yt = $(e.join("\0")), vt = $(!1), bt = $(/* @__PURE__ */ new Set()), Lt = $(!1), wt = $(!1), zt = $(!1), tn = $(!1), un = $(0), L = $(""), j = $([...e]), ve = e.join("\0"), Ee = $(!1), we = $(null), We = $(null), Qe = $(null), rt = $(""), [Zt, nn] = he(0), [kt, vr] = he(!1), wn = $(n);
  wn.current = n;
  const Nt = $(q);
  Nt.current = q;
  const Mn = !!u && i === "id", Un = je(() => /* @__PURE__ */ new Set([
    ...xe ?? [],
    ...n.filter((T) => T.disabled).map((T) => me(T))
  ]), [xe, n, me]), dn = ce((T, B) => {
    const ue = new Set(B), Ie = [], He = /* @__PURE__ */ new Set();
    for (const Je of T)
      !Je || He.has(Je) || (He.add(Je), Ie.push(Je));
    let Ke = Y === void 0 ? 1 / 0 : Math.max(0, Y - Ie.filter((Je) => ue.has(Je)).length);
    const ot = [];
    for (const Je of Ie) {
      if (ue.has(Je)) {
        ot.push(Je);
        continue;
      }
      Un.has(Je) || Ke <= 0 || (Ke -= 1, ot.push(Je));
    }
    return ot;
  }, [Y, Un]), Kt = ce((T) => T ? e.includes(T) ? !0 : !(Un.has(T) || Y !== void 0 && e.length >= Y) : !1, [e, Un, Y]), qt = je(
    () => Ao(e, n, i, l, a),
    [e, n, i, l, a]
  ), Rt = ce((T) => {
    if (d) return d([...T], n);
    if (s === "single") return T[0] ? S(T[0]) : "";
    const B = T.map(S).join(", ");
    return ne ? B : T.length ? `${B}, ` : "";
  }, [d, n, s, S, ne]), ei = ce((T) => {
    if (T) {
      Ee.current = !0;
      const B = L.current;
      let ue = "";
      if (s === "multiple") {
        if (We.current === B && Qe.current)
          ue = rt.current.trim();
        else if (B.trim() && !B.trimEnd().endsWith(",")) {
          const He = bi(B), Ke = Dn(He, wn.current, i);
          j.current.includes(Ke) || (ue = He);
        }
      }
      const Ie = s === "single" && j.current[0] ? Rt([j.current[0]]) : null;
      we.current = {
        liveQuery: ue,
        previousText: B,
        previousSingleDisplay: Ie,
        previousSingleQuery: s === "single" ? Nt.current : ""
      };
    } else
      Ee.current = !1, vr(!1), nn((B) => B + 1);
    T && vr(!0);
  }, [s, i, Rt]), ti = je(
    () => n.map((T) => `${me(T)}${T.label}`).join("\0"),
    [n, me]
  );
  fe(() => {
    const T = we.current;
    if (!(!T || Ee.current || !I))
      if (s === "multiple") {
        const B = Ft(j.current, ye), ue = B.length ? Rt(B) : "", Ie = Pl(ue, T.liveQuery, ne);
        Ie !== L.current && (L.current = Ie, Fe(Ie)), Ie === L.current && (We.current = Ie, Qe.current = B, rt.current = T.liveQuery), Ie !== T.previousText && (we.current = null);
      } else {
        const B = j.current[0];
        if (!B || T.previousSingleDisplay === null) return;
        const ue = Rt([B]);
        L.current === T.previousSingleDisplay && (ue !== L.current && (L.current = ue, Fe(ue), T.previousSingleQuery.trim() && ge(ue), we.current = null), We.current = ue, Qe.current = [B], rt.current = "");
      }
  }, [ti, Zt, I, s, ye, Rt, ne]), fe(() => {
    I || ($e([...e]), j.current = [...e], yt.current = ve);
  }, [ve, I]);
  const Ot = ce(() => {
    if (I || v || A) return;
    vt.current = !1, we.current = null, Lt.current = !0;
    const T = Rt(e);
    L.current = T, j.current = [...e], $e([...e]), Fe(T), We.current = T, Qe.current = [...e], rt.current = "", ge(Ne), O(""), Ce(!0);
  }, [I, v, A, e, Rt, Ne]);
  fe(() => {
    if (!I) return;
    const T = Ae.current;
    if (!T) return;
    const B = T.ownerDocument.activeElement;
    B && (B === T || T.contains(B)) && St.revealElement(T);
  }, [I, St]), Ve(() => {
    if (!I) return;
    const T = Ae.current ?? It.current;
    T && (T.focus({ preventScroll: !0 }), (T instanceof HTMLInputElement || T instanceof HTMLTextAreaElement) && (s === "single" && oe ? T.setSelectionRange(0, T.value.length) : T.setSelectionRange(T.value.length, T.value.length)));
  }, [I]), Ve(() => {
    if (!tn.current) return;
    tn.current = !1;
    const T = Ae.current;
    T && (T.focus({ preventScroll: !0 }), T.setSelectionRange(T.value.length, T.value.length));
  }, [Pe]), Ve(() => {
    if (I) {
      zt.current = !1;
      return;
    }
    zt.current && (zt.current = !1, o === "morph" && Ls(Ge.current) && Rs(Ge.current, It.current));
  }, [I, o]), fe(() => {
    (_ || V) && Ot();
  }, []);
  const fn = s === "single" ? q : bi(Pe), Pn = Se ? ze ?? [] : n, br = je(
    () => De ? De(Pn, pe) : Pn,
    [Pn, De, pe]
  ), rn = te ? fn.trim().toUpperCase() : fn.trim(), Qn = !!ie && p && !mt && !!rn && !_l(rn, Pn, i);
  fe(() => {
    if (!Se || !I) return;
    const T = fn.trim();
    if (!T) {
      tt(null), nt(!1);
      return;
    }
    nt(!0);
    const B = ++un.current, ue = setTimeout(() => {
      Se(T).then((Ie) => {
        un.current === B && (tt(Ie), nt(!1));
      }).catch(() => {
        un.current === B && (tt([]), nt(!1));
      });
    }, 400);
    return () => clearTimeout(ue);
  }, [Se, I, fn]);
  const ni = je(() => {
    const T = br.filter((B) => !B.hidden).map((B) => ({
      id: me(B),
      label: B.label,
      group: B.group,
      detail: B.detail,
      icon: B.icon,
      disabled: !!B.disabled || !!(xe != null && xe.includes(me(B))),
      fields: B.fields,
      keywords: B.keywords,
      rowClassName: B.rowClassName,
      rowStyle: B.rowStyle
    }));
    return Qn && T.unshift({
      id: rn,
      label: ae ? ae(rn) : `Add “${rn}”…`,
      keywords: rn,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), T;
  }, [br, me, xe, Qn, rn, ae]), kn = ce((T) => {
    const B = T.join("\0");
    if (B !== yt.current) {
      if (yn(T, e)) {
        yt.current = B;
        return;
      }
      if (yt.current = B, t(T), ie)
        for (const ue of Vl(T, n, i))
          bt.current.has(ue) || (bt.current.add(ue), ie(ue));
    }
  }, [e, t, ie, n, i]), Ze = ce((T, B) => {
    !B || !ie || !p || n.some((ue) => me(ue) === T) || bt.current.has(T) || (bt.current.add(T), ie(T));
  }, [ie, p, n, me]), At = ce((T = !0, B = !1) => {
    if (Ee.current || !Lt.current || (we.current = null, B && o === "morph" && (zt.current = !0), Lt.current = !1, v || A)) return;
    if (vt.current) {
      vt.current = !1;
      return;
    }
    const ue = L.current, Ie = te ? ue.toUpperCase() : ue, He = new Set(ye), Ke = We.current === ue && !!Qe.current, ot = s === "single" ? (() => {
      if (Ke && Qe.current) {
        const lt = Qe.current[0] ?? "";
        return lt ? !p && !He.has(lt) || !Kt(lt) ? e : [lt] : p ? [] : e;
      }
      const Je = Ie.trim();
      if (!Je) return p ? [] : e;
      const Tt = Dn(Je, n, i);
      return !p && !He.has(Tt) || !Kt(Tt) ? e : [Tt];
    })() : (() => {
      if (Ke && Qe.current) {
        const Je = Qe.current, Tt = [...Je], lt = rt.current.trim();
        if (lt) {
          const Yt = Dn(lt, n, i);
          Yt && Tt.push(Yt);
        }
        const Dt = Array.from(new Set(Tt.filter(Boolean)));
        let En = Ft(Dt, ye);
        if (!p) {
          const Yt = En.filter((Fn) => He.has(Fn));
          if (Yt.length === 0 && Ie.trim() !== "" && Dt.length > 0) return [...e];
          En = Yt;
        }
        return dn(En, Je);
      }
      return dn(
        Ft(
          Kl(Ie, n, i, e, p),
          ye
        ),
        e
      );
    })();
    We.current = null, Qe.current = null, rt.current = "", j.current = ot, $e(ot), ge(""), Ce(!1), kn(ot), T && !wt.current && (se == null || se());
  }, [v, A, s, n, i, ye, p, e, kn, se, o, dn, Kt, te]), Ln = ce((T) => {
    Ee.current || (Ce(T), T || At());
  }, [At]), Zn = ce(() => {
    if (Ee.current) return;
    we.current = null, o === "morph" && I && (zt.current = !0), vt.current = !0, Lt.current = !1;
    const T = Rt(e);
    L.current = T, j.current = [...e], $e([...e]), Fe(T), We.current = T, Qe.current = [...e], rt.current = "", ge(""), Ce(!1), Z == null || Z();
  }, [e, Rt, Z, o, I]);
  fe(() => {
    var Ie;
    if (!I) return;
    const T = ((Ie = Ge.current) == null ? void 0 : Ie.ownerDocument) ?? document, B = T.defaultView;
    if (!B) return;
    const ue = (He) => {
      var Je, Tt;
      if (He.key !== "Escape" || Ee.current) return;
      const Ke = T.activeElement, ot = He.target;
      (Je = Ke == null ? void 0 : Ke.closest) != null && Je.call(Ke, "[data-search-edit]") || (Tt = ot == null ? void 0 : ot.closest) != null && Tt.call(ot, "[data-search-edit]") || (He.preventDefault(), He.stopImmediatePropagation(), Zn());
    };
    return B.addEventListener("keydown", ue, !0), () => B.removeEventListener("keydown", ue, !0);
  }, [I, Zn]);
  const Rn = ce((T) => {
    we.current = null;
    const B = Ft(T, ye), ue = Rt(B);
    j.current = B, L.current = ue, We.current = ue, Qe.current = B, rt.current = "", $e(B), tn.current = !0, Fe(ue);
  }, [ye, Rt]), at = ce((T) => {
    if (Ee.current) return;
    we.current = null;
    const B = T.id;
    o === "morph" && (zt.current = !0), Lt.current = !1;
    const ue = S(B);
    j.current = [B], L.current = ue, We.current = ue, Qe.current = [B], rt.current = "", $e([B]), Fe(ue), ge(""), Ce(!1), kn([B]), wt.current || se == null || se();
  }, [S, kn, se, o]), Et = (T) => {
    var B, ue, Ie, He, Ke, ot;
    if (!Ee.current) {
      if (T.key === "Escape") {
        T.preventDefault(), Zn();
        return;
      }
      if (T.key === "Tab") {
        if (Me) {
          if (T.preventDefault(), s === "single" && I) {
            wt.current = !0;
            const Je = (B = pt.current) == null ? void 0 : B.activateHighlighted();
            if (wt.current = !1, Je) {
              Me(Ae.current ?? void 0);
              return;
            }
          }
          I && At(!1, !0), Me(Ae.current ?? void 0);
          return;
        }
        if (s === "single" && I) {
          wt.current = !0;
          const Je = (ue = pt.current) == null ? void 0 : ue.activateHighlighted();
          if (wt.current = !1, Je) {
            se == null || se();
            return;
          }
        }
        I && At(!1, !0), se == null || se();
        return;
      }
      if (Mn && T.key === "F2" && I) {
        T.preventDefault(), T.stopPropagation(), (Ie = pt.current) == null || Ie.focusEditHighlighted();
        return;
      }
      if (Mn && T.key === "Enter" && T.altKey) {
        if (Jt(T)) {
          T.preventDefault();
          return;
        }
        if (I) {
          T.preventDefault(), T.stopPropagation(), (He = pt.current) == null || He.editHighlighted();
          return;
        }
      }
      if (T.key === "ArrowDown" || T.key === "ArrowUp") {
        if (T.preventDefault(), !I) {
          Ot();
          return;
        }
        (Ke = pt.current) == null || Ke.moveHighlight(T.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (T.key === "Enter") {
        if (T.preventDefault(), T.stopPropagation(), Jt(T) || I && ((ot = pt.current) != null && ot.activateHighlighted())) return;
        At(!0, !0);
        return;
      }
    }
  }, xn = (T) => {
    var Ie, He;
    if (Ee.current) return;
    we.current = null;
    const B = T.target.value, ue = L.current;
    if (s === "multiple" && Qe.current && We.current === ue) {
      const Ke = Qe.current, ot = Rt(Ke), Je = te ? ot.toUpperCase() : ot, Tt = te ? B.toUpperCase() : B, lt = Bl(Tt, Je, Ke, (Dt) => Dn(Dt, n, i));
      if (lt.usable) {
        const Dt = dn(lt.keys, Ke);
        L.current = B, Fe(B), We.current = B, Qe.current = Dt, rt.current = lt.query, I || (Lt.current = !0, vt.current = !1, Ce(!0)), yn(Dt, j.current) || (j.current = Dt, $e(Dt), (Ie = pt.current) == null || Ie.setSelection(Dt));
        return;
      }
    }
    if (We.current = null, Qe.current = null, rt.current = "", L.current = B, Fe(B), s === "single" && ge(B), I || (Lt.current = !0, vt.current = !1, Ce(!0)), s === "multiple") {
      const Ke = dn(
        Ft(Ol(te ? B.toUpperCase() : B, n, i), ye),
        e
      );
      j.current = Ke, $e(Ke), (He = pt.current) == null || He.setSelection(Ke);
    }
  }, Bt = (T) => {
    var ue, Ie;
    if (Ee.current) return;
    const B = T == null ? void 0 : T.relatedTarget;
    if (!((ue = B == null ? void 0 : B.closest) != null && ue.call(B, "[data-search-edit]") || (Ie = B == null ? void 0 : B.closest) != null && Ie.call(B, "[data-search-edit-layer]")) && Lt.current) {
      if (vt.current) {
        vt.current = !1;
        return;
      }
      At();
    }
  }, wr = ce((T) => {
    const B = Ae.current ?? It.current, ue = B ? sr(B) : { next: [], prev: [] }, Ie = () => {
      var Ke;
      if (s === "single" && I) {
        wt.current = !0;
        const ot = (Ke = pt.current) == null ? void 0 : Ke.activateHighlighted();
        return wt.current = !1, !!ot;
      }
      return !1;
    };
    if (Me) {
      if (Ie()) {
        Me(B ?? void 0);
        return;
      }
      I && At(!1, !0), Me(B ?? void 0);
      return;
    }
    if (Ie()) {
      se == null || se();
      const Ke = T ? ue.prev[0] : ue.next[0];
      Ke == null || Ke.focus();
      return;
    }
    I && At(!1, !0), se == null || se();
    const He = T ? ue.prev[0] : ue.next[0];
    He == null || He.focus();
  }, [s, I, Me, At, se]), kr = ce((T, B) => {
    const ue = Ue.get(T.id);
    if (!ue)
      return /* @__PURE__ */ U(st, { children: [
        /* @__PURE__ */ h(Gr, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "shrink-0" }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: T.label })
      ] });
    const Ie = !!x && (i === "label" ? J.has(ue.label.toLowerCase()) : x.has(me(ue))), He = (m == null ? void 0 : m(ue)) ?? ue.badge ?? null;
    return /* @__PURE__ */ U(st, { children: [
      f ? /* @__PURE__ */ h(st, { children: f(ue, B.checked) }) : /* @__PURE__ */ U(st, { children: [
        ue.icon && /* @__PURE__ */ h("span", { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "shrink-0 inline-flex items-center justify-center [&>svg]:h-full [&>svg]:w-full", children: ue.icon }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: ue.label }),
        He && /* @__PURE__ */ h("span", { style: { fontSize: K.meta.xsFs }, className: "shrink-0 text-[color:var(--ui-text-faint)]", children: He }),
        b == null ? void 0 : b(ue)
      ] }),
      Ie && /* @__PURE__ */ h("span", { className: "shrink-0 inline-flex", title: y, "aria-label": y, children: /* @__PURE__ */ h(oc, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "text-amber-500" }) })
    ] });
  }, [Ue, x, J, i, me, m, f, b, y, K]), ct = /* @__PURE__ */ h(
    Hl,
    {
      ref: pt,
      mode: "inline",
      hideTrigger: !0,
      open: I,
      onOpenChange: Ln,
      anchorRef: o === "morph" ? Ht : ee ? ln : Ge,
      items: ni,
      groups: r,
      query: fn,
      onSelect: at,
      closeOnSelect: s === "single",
      selectedId: s === "single" && pe[0] !== void 0 ? Dn(pe[0], n, i) : void 0,
      multiple: s === "multiple" ? {
        selectedIds: pe,
        mode: "live",
        onDraftChange: Rn,
        onToggle: Ze,
        onCommit: ql,
        max: Y,
        disabledIds: xe,
        indicator: ke,
        groupToken: Te
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: s === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (qe ?? "open") === "open",
      expandableGroups: r.length > 0 && qe === "accordion",
      groupExpandMode: "single",
      renderItem: kr,
      editRecord: Mn ? (T) => {
        const B = Ue.get(T.id);
        return B ? u(B) : void 0;
      } : void 0,
      onEditPendingChange: ei,
      onEditExitTab: wr,
      emptyTitle: mt ? "Searching…" : Le,
      emptyHint: mt ? "Fetching matching records." : le,
      theme: Oe,
      panelWidth: R,
      panelMinWidth: Q,
      keepAllRows: G,
      maxMenuHeight: P,
      portalTarget: re
    }
  ), Ct = o === "chip", hn = o === "wrap", Sn = !Ct && !hn && ee, Jn = !I && !qt, Ye = I ? Pe : qt, gn = {
    ref: ft,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: I ? Pe : Ct ? e.join(", ") : qt,
    disabled: A,
    readOnly: N,
    placeholder: "",
    onFocus: (T) => {
      Ot(), St.revealElement(T.currentTarget);
    },
    onClick: Ot,
    onChange: xn,
    onBlur: Bt,
    onKeyDown: Et,
    autoComplete: "off",
    spellCheck: !1,
    ...Mn ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, xr = K.pickerField.chip.py, xt = K.pickerField.chip.px, In = K.pickerField.chip.fs;
  if (o === "button") {
    const T = (He) => Et(He), B = I ? pe : e, ue = Ao(B, n, i, l, a), Ie = !ue;
    return /* @__PURE__ */ U(
      "div",
      {
        ref: Ge,
        "data-picker-field": !0,
        className: `relative ${C}`,
        style: M,
        onMouseDown: (He) => He.stopPropagation(),
        onContextMenu: (He) => {
          He.preventDefault(), He.stopPropagation();
        },
        children: [
          g ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: g({ values: [...B], items: n, display: ue, open: I, toggle: Ot }) }) : /* @__PURE__ */ U(
            cr,
            {
              ref: It,
              variant: "outline",
              theme: Oe === "dark" ? "dark" : "light",
              disabled: A,
              onClick: v ? void 0 : () => I ? At() : Ot(),
              onKeyDown: T,
              "data-search-trigger": !0,
              "data-state": I ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": I && !kt,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && B.length > 0 ? /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: B.map((He) => /* @__PURE__ */ h(
                  "span",
                  {
                    style: { padding: `${K.pickerField.badge.py}px ${K.pickerField.badge.px}px`, fontSize: K.pickerField.badge.fs },
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] text-[color:var(--ui-text)]",
                    children: S(He)
                  },
                  He
                )) }) : /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate text-left ${Ie ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: ue || k }),
                /* @__PURE__ */ h(nr, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          ct
        ]
      }
    );
  }
  if (o === "morph")
    return /* @__PURE__ */ h(
      ji,
      {
        expanded: I,
        collapsedWidth: W,
        expandedWidth: E,
        rootRef: Ge,
        "data-picker-field": !0,
        className: C,
        style: M,
        trigger: g ? g({ values: [...e], items: n, display: qt, open: I, toggle: Ot }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ U(
            _t,
            {
              disabled: A,
              tabIndex: I ? -1 : 0,
              onClick: Ot,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${xr}px ${xt}px`, fontSize: In },
              children: [
                /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate ${Jn ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: qt || k }),
                /* @__PURE__ */ h(nr, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "pointer-events-none shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ U("div", { ref: Ht, className: "relative h-full", children: [
          /* @__PURE__ */ h(
            "input",
            {
              ...gn,
              tabIndex: I ? 0 : -1,
              className: `${qr("sm")} h-full w-full`,
              style: de
            }
          ),
          ct
        ] })
      }
    );
  const Mt = Ct ? xr : 0, mn = Ct ? xt : 0;
  return v ? /* @__PURE__ */ h(
    "div",
    {
      ref: Ge,
      "data-picker-field": !0,
      className: `relative ${Ct ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : hn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${C}`,
      style: Ct ? { padding: `${Mt}px ${mn}px`, fontSize: In, ...M } : M,
      children: /* @__PURE__ */ h(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: qt,
          className: Ct ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ U(
    "div",
    {
      ref: Ge,
      "data-picker-field": !0,
      className: `relative ${Ct ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : hn ? "flex min-h-[1lh] w-full" : Sn ? "w-max max-w-[400px]" : "h-[1lh] w-full"} ${C}`,
      style: Ct ? { padding: `${Mt}px ${mn}px`, fontSize: In, ...M } : Sn ? { minWidth: "100%", ...M } : M,
      onMouseDown: (T) => T.stopPropagation(),
      onContextMenu: (T) => {
        T.preventDefault(), T.stopPropagation();
      },
      onAuxClick: Ot,
      children: [
        Ct && g ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: g({ values: [...e], items: n, display: qt, open: I, toggle: Ot }) }) : hn ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ U("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ h("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Ye || k}​` }),
            /* @__PURE__ */ h(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${Jn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Ye || k
              }
            ),
            /* @__PURE__ */ h(
              "textarea",
              {
                ...gn,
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
        ) : Sn ? /* @__PURE__ */ h(
          "input",
          {
            ...gn,
            placeholder: k,
            className: "block max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", minWidth: "100%", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ U(st, { children: [
          l === "chips" && !I ? /* @__PURE__ */ U("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((T) => /* @__PURE__ */ h(
              "span",
              {
                style: { padding: `${K.pickerField.badge.py}px ${K.pickerField.badge.px}px`, fontSize: K.pickerField.badge.fs },
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] text-[color:var(--ui-text)]",
                children: S(T)
              },
              T
            )),
            e.length === 0 && /* @__PURE__ */ h("span", { className: "italic text-[color:var(--ui-text-muted)]", children: k })
          ] }) : /* @__PURE__ */ h(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${Ct ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Jn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Ye || k
            }
          ),
          /* @__PURE__ */ h(
            "input",
            {
              ...gn,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: Ct ? { caretColor: "#2563eb", color: "transparent", paddingLeft: mn, paddingRight: mn + K.iconButton.icon + 2 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        Ct && /* @__PURE__ */ h(nr, { style: { width: K.iconButton.icon, height: K.iconButton.icon }, className: "pointer-events-none shrink-0 text-[color:var(--ui-text-faint)]" }),
        ct
      ]
    }
  );
}
function Wl({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: s = 88,
  expandedWidth: o = 200,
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
  onSubmit: N,
  onCancel: A,
  cancelOnEscape: V = !1,
  cancelOnOutside: _ = !1,
  className: oe = "",
  "aria-label": te
}) {
  const [p, D] = he(m), C = $(p);
  C.current = p;
  const M = $(null), R = $(null), Q = $(null), { reveal: H } = ma(R), G = dt(), P = G.iconButton, re = Wi("sm"), ee = G.button.minimal.px + 1, ne = ce((Y) => {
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
    C.current || sc(() => ne(!0)), E();
  }, [ne, E]);
  fe(() => {
    m && !C.current && ne(!0);
  }, [m, ne]), Ve(() => {
    m && p && E();
  }, [m, p, E]), fe(() => {
    var ke;
    if (!p) return;
    const Y = ((ke = M.current) == null ? void 0 : ke.ownerDocument) ?? document, xe = (qe) => {
      var Re;
      const Te = qe.target;
      Te && ((Re = M.current) != null && Re.contains(Te) || (_ && (A == null || A()), W()));
    };
    return Y.addEventListener("pointerdown", xe, !0), () => Y.removeEventListener("pointerdown", xe, !0);
  }, [p, W, _, A]);
  const ie = ce((Y) => {
    var ke;
    if (!p) return;
    const xe = Y.relatedTarget;
    xe && ((ke = M.current) != null && ke.contains(xe)) || (_ && (A == null || A()), W());
  }, [p, W, _, A]), se = ce((Y) => {
    if (Y.key === "Enter") {
      if (Y.preventDefault(), Jt(Y)) return;
      N == null || N(e), W(!0);
      return;
    }
    Y.key === "Escape" && (Y.preventDefault(), Y.stopPropagation(), V ? A == null || A() : t(""), W(!0));
  }, [t, W, V, A, N, e]), Z = r === void 0 ? /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5" }) : r, Me = k === void 0 ? Z : k, le = 8 + (((y == null ? void 0 : y.length) || 0) + (v && e ? 1 : 0)) * (P.box + 2), De = (Y) => /* @__PURE__ */ h(
    "span",
    {
      style: { width: P.icon, height: P.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: Y
    }
  );
  return /* @__PURE__ */ h(
    ji,
    {
      expanded: p,
      collapsedWidth: s,
      expandedWidth: o,
      rootRef: M,
      shrink: !0,
      stretch: x,
      "data-morph-search": !0,
      "data-theme": f,
      "data-expanded": p ? "true" : "false",
      className: oe,
      onBlur: ie,
      trigger: /* @__PURE__ */ h(
        cr,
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
            style: { left: ee, width: P.icon, height: P.icon },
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
            style: { ...re, paddingLeft: Me ? ee + P.icon + 6 : 10, paddingRight: le },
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
              style: { width: P.box, height: P.box },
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
              style: { width: P.box, height: P.box },
              className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ h(ur, { size: P.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Gu({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ h(Gr, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: s,
  clearOnSubmit: o = !0,
  clearOnCancel: l = !0,
  onChange: a,
  value: d,
  variant: g = "primary",
  triggerCollapse: f = !1,
  iconWithLabel: u = !0,
  ...m
}) {
  const b = (k) => {
    i == null || i(k), o && a("");
  }, x = () => {
    s == null || s(), l && a("");
  }, y = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ h(jr, { className: "w-3.5 h-3.5" }),
      onClick: b
    }] : [],
    ...s ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ h(ur, { className: "w-3.5 h-3.5" }),
      onClick: x
    }] : []
  ];
  return /* @__PURE__ */ h(
    Wl,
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
      onCancel: s ? x : void 0,
      cancelOnEscape: !!s,
      cancelOnOutside: !!s
    }
  );
}
const jl = 28, Gl = 30, Yl = 12;
function Yu(e) {
  return e !== void 0 && Number.isFinite(e) && e > 0 ? Math.max(1, Math.floor(e)) : void 0;
}
function Xu({
  baseRowHeight: e = jl,
  baseHeaderHeight: t = Gl,
  fontSize: n = Yl,
  baseFontSize: r,
  heightScale: i,
  minRowHeight: s,
  minHeaderHeight: o
} = {}) {
  const l = r !== void 0 && r > 0 ? n / r : 1, a = i !== void 0 && Number.isFinite(i) && i > 0 ? i : l, d = Math.max(1, Math.round(e * a)), g = Math.max(0, Math.round(t * a));
  return {
    scale: a,
    rowHeight: s !== void 0 ? Math.max(d, s) : d,
    headerHeight: o !== void 0 ? Math.max(g, o) : g
  };
}
function lr(e) {
  return `${e.rowKey}\0${e.colKey}`;
}
function wi(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e.rowKeys], r = e.columns.map((l) => ({ ...l })), i = e.locked, s = new Set(n), o = new Map(r.map((l) => [l.key, l]));
  return {
    revision: e.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(l, a) {
      const d = lr({ rowKey: l, colKey: a });
      if (t.has(d)) return t.get(d);
      const g = s.has(l) && o.has(a) ? e.readValue(l, a) : void 0;
      return t.set(d, g), g;
    }
  };
}
function Bn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = lr(n);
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
    return Bn(e.cells.map((d) => n(d, "", "clear")));
  if (e.kind === "cut")
    return Bn(e.cells.map((d) => n(d, "", "cut")));
  if (e.kind === "fill")
    return Bn(e.cells.map((d) => n(d, e.rawValue, "fill")));
  if (e.kind === "relative")
    return Bn(e.entries.map((d) => n(d, d.rawValue, "relative")));
  if (e.values.length === 0) return [];
  const r = t.rowKeys.indexOf(e.start.rowKey), i = t.columns.findIndex((d) => d.key === e.start.colKey);
  if (r < 0 || i < 0) return [];
  const s = Math.max(...e.values.map((d) => d.length)), o = e.rows !== void 0 ? Math.max(0, Math.trunc(e.rows)) : e.values.length, l = e.cols !== void 0 ? Math.max(0, Math.trunc(e.cols)) : s;
  if (o === 0 || l === 0) return [];
  const a = [];
  for (let d = 0; d < o; d++) {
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
  return Bn(a);
}
function Xl(e) {
  const t = e.drafts.map((o) => o.target), n = t.filter((o) => o.status === "valid"), r = t.filter((o) => o.status === "invalid"), i = t.filter((o) => o.status === "protected"), s = e.batchError === null && r.length === 0 && n.length > 0;
  return {
    kind: e.kind,
    revision: e.revision,
    targets: t,
    validTargets: n,
    invalidTargets: r,
    protectedTargets: i,
    diagnostics: e.diagnostics,
    batchError: e.batchError,
    ok: s
  };
}
function zs(e, t, n, r, i = (s) => t.readValue(s.rowKey, s.colKey)) {
  const s = new Set(t.rowKeys), o = new Map(t.columns.map((u) => [u.key, u])), l = { kind: r, revision: t.revision, drafts: [], batchError: null, diagnostics: [] }, a = Bn(e);
  for (const u of a) {
    const m = lr(u), b = i(u), x = o.get(u.colKey), y = {
      rowKey: u.rowKey,
      colKey: u.colKey,
      key: m,
      rawValue: u.rawValue,
      provenance: u.provenance,
      baseline: b,
      status: "valid"
    };
    if (!s.has(u.rowKey) || !x) {
      const N = "Cell is no longer present.";
      l.drafts.push({
        target: { ...y, status: "invalid", code: "missing-target", message: N }
      }), l.diagnostics.push({ rowKey: u.rowKey, colKey: u.colKey, code: "missing-target", message: N, rawValue: u.rawValue });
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
      let N;
      try {
        N = n.canEdit(u, t);
      } catch {
        N = !1;
      }
      if (!(typeof N == "boolean" ? N : N.allowed)) {
        const V = typeof N == "boolean" ? "protected" : N.code ?? "protected", _ = typeof N == "boolean" ? "This cell is protected." : N.message ?? "This cell is protected.";
        l.drafts.push({ target: { ...y, status: "protected", code: V, message: _ } });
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
      const N = v.code ?? "invalid-value";
      l.drafts.push({
        target: { ...y, status: "invalid", code: N, message: v.error }
      }), l.diagnostics.push({ rowKey: u.rowKey, colKey: u.colKey, code: N, message: v.error, rawValue: u.rawValue });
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
        const y = x.rowKey ?? null, k = x.colKey ?? null, v = y !== null && k !== null ? l.drafts.find((N) => N.parsedEntry && N.target.rowKey === y && N.target.colKey === k) : void 0;
        if (v && v.parsedEntry) {
          b = !0;
          const N = x.code ?? "rejected";
          v.target.status = "invalid", v.target.code = N, v.target.message = x.message, v.parsedEntry = void 0, l.diagnostics.push({
            rowKey: v.target.rowKey,
            colKey: v.target.colKey,
            code: N,
            message: x.message,
            rawValue: v.target.rawValue
          });
        } else
          l.batchError = u.message ?? x.message;
      }
      !b && !u.message && m.length === 0 ? l.batchError = "Edit operation rejected." : !b && u.message && (l.batchError = u.message);
    }
  }
  const g = Xl(l), f = l.drafts.flatMap((u) => u.parsedEntry ? [u.parsedEntry] : []);
  return n.preview && f.length > 0 && g.batchError === null && (g.preview = n.preview(g, f)), g;
}
function Ul(e, t, n = {}) {
  const r = wi(t), i = Hs(e, r);
  return zs(i, r, n, e.kind, (s) => r.readValue(s.rowKey, s.colKey));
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
function Uu(e, t, n) {
  var i;
  const r = Ul(e, t, n);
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
function Ql(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function Zl(e, t) {
  let n = wi(e);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let s = null, o = [], l = !1, a;
  const d = () => r.size === 0 ? fi(n.revision, s ?? "edit") : zs(
    [...r.values()],
    n,
    t,
    s ?? "edit",
    (y) => n.readValue(y.rowKey, y.colKey)
  ), g = (y) => {
    const k = [];
    for (const v of y.targets)
      v.status !== "protected" && k.push(v.key);
    return k;
  }, f = (y) => {
    var v;
    const k = g(y);
    return Ql(k, o) ? o : (o = k, (v = t.onDirtyChange) == null || v.call(t, [...k]), k);
  }, u = () => {
    for (const y of [...i]) y();
  }, m = (y) => {
    a = { ...a, ...y };
  }, b = (y = a.status, k = a.conflict) => {
    const v = d(), N = f(v);
    return m({ plan: v, status: y, conflict: k, revision: n.revision, dirtyKeys: [...N] }), u(), v;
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
        const N = lr(v);
        r.has(N) && r.delete(N), r.set(N, v);
      }
      return s = s === null || s === y.kind ? y.kind : "mixed", b();
    },
    remove(y) {
      return a.status === "committed" || a.status === "cancelled" || !r.delete(lr(y)) ? !1 : (b(), !0);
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
      const v = k.validTargets.map((H) => ({ rowKey: H.rowKey, colKey: H.colKey })), N = (H, G, P = v, re) => ({
        kind: H,
        message: G,
        targets: P,
        expectedRevision: n.revision,
        ...re !== void 0 ? { actualRevision: re } : {}
      });
      let A, V = !1;
      try {
        A = y ?? ((R = t.getSnapshot) == null ? void 0 : R.call(t));
      } catch {
        V = !0;
      }
      if (!A) {
        const H = N(
          "unavailable",
          V ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), G = a.status === "stale" && a.conflict ? a.conflict : H;
        return a = { ...a, status: "stale", conflict: G }, u(), { ok: !1, reason: "conflict", conflict: G, plan: k };
      }
      const _ = new Set(A.rowKeys), oe = new Map(A.columns.map((H) => [H.key, H]));
      if (A.locked) {
        const H = N("locked", "This version is locked.", v, A.revision);
        return a = { ...a, status: "stale", conflict: H }, u(), { ok: !1, reason: "conflict", conflict: H, plan: k };
      }
      const te = [], p = [], D = [];
      for (const H of k.validTargets) {
        const G = { rowKey: H.rowKey, colKey: H.colKey }, P = oe.get(H.colKey);
        if (!_.has(H.rowKey) || !P) {
          te.push(G);
          continue;
        }
        if (P.editable === !1) {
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
      if (te.length > 0 ? C = N("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", te, A.revision) : p.length > 0 ? C = N("permission", "Some target cells are no longer editable.", p, A.revision) : D.length > 0 ? C = N("baseline", "The underlying values changed since this edit began.", D, A.revision) : A.revision !== n.revision && (C = N("revision", "The grid changed since this edit began. Review the refreshed draft.", v, A.revision)), C)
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
      return l = !1, o = [], (Q = t.onDirtyChange) == null || Q.call(t, []), a = {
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
      r.clear(), s = null;
      const y = o.length > 0;
      o = [], y && ((k = t.onDirtyChange) == null || k.call(t, [])), a = {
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
function Qu(e) {
  const t = e.columns.map((p) => ({ ...p })), n = new Map(t.map((p) => [p.key, p])), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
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
      for (const D of [...o]) D();
      (p = e.onChange) == null || p.call(e);
    }
  }, m = () => {
    if (!e.onDirtyChange) return;
    const p = [];
    for (const D of l.values()) p.push(...D);
    e.onDirtyChange(p);
  }, b = (p, D) => e.validate ? uc(e.validate(p, D), p) : { ok: !0, errors: {}, messages: [], value: p }, x = (p, D, C) => {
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
    const C = D.rows.map((P, re) => ({
      key: D.rowKeys[re],
      row: P
    })), M = /* @__PURE__ */ new Map(), R = [];
    for (const P of C)
      P.key !== p.key && (M.set(P.key, P.row), R.push(P.key));
    M.set(p.key, p.baselineValues), R.push(p.key);
    const Q = t.map((P) => ({ key: P.key, editable: P.editable !== !1 }));
    return {
      revision: ((G = e.getRevision) == null ? void 0 : G.call(e, D, p.key, p.baselineValues)) ?? (() => {
        const P = [`locked:${D.locked ? "1" : "0"}`];
        for (const re of Q) P.push(`c:${re.key}:${re.editable ? "1" : "0"}`);
        for (const re of R) {
          P.push(`r:${re}`);
          const ee = M.get(re);
          for (const ne of Q) P.push(`${(ee == null ? void 0 : ee[ne.key]) ?? ""}`);
        }
        return lc(P);
      })(),
      rowKeys: R,
      columns: Q,
      locked: D.locked,
      readValue(P, re) {
        var ee;
        return (ee = M.get(P)) == null ? void 0 : ee[re];
      }
    };
  }, N = (p, D = f()) => {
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
  }, V = (p, D, C) => {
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
    }, Q = Zl(v(R), {
      getSnapshot: () => v(R),
      canEdit(G, P) {
        if (G.rowKey !== R.key) return { allowed: !1, code: "missing-target", message: "Draft row is no longer present." };
        if (P.locked) return { allowed: !1, code: "version-locked", message: "This version is locked." };
        const re = n.get(G.colKey);
        if (!re || re.editable === !1) return { allowed: !1, code: "column-readonly", message: "This column is protected." };
        if (!e.cellAccess) return !0;
        const ee = f(), ne = e.cellAccess({ colKey: G.colKey, values: R.currentValues }, ee);
        return ne;
      },
      validateBatch(G) {
        const P = f(), re = A(R.baselineValues, G), ee = b(re, P);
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
        const P = { ...R.baselineValues };
        for (const W of G.entries) {
          if (W.rowKey !== R.key) continue;
          const E = W.rawValue;
          P[W.colKey] = typeof E == "string" ? E : String(E ?? "");
        }
        const re = f(), ee = b(P, re);
        if (!ee.ok || ee.value === void 0)
          throw new Error(ee.messages[0] || "Enter the draft row details.");
        const ne = e.commit({
          draftKey: R.key,
          values: { ...P },
          value: ee.value,
          insertAfterKey: R.insertAfterKey
        });
        R.createdKey = typeof ne == "string" ? ne : null, R.committedValue = ee.value, R.committedValues = { ...P }, R.committedBatch = G, i.set(R.key, R.createdKey), s.set(R.key, {
          value: ee.value,
          values: { ...P },
          batch: G
        });
      },
      onDirtyChange(G) {
        l.set(R.key, G), m(), u();
      }
    });
    return R.session = Q, R;
  }, _ = (p, D) => {
    const C = f(), M = { ...p.currentValues }, R = b(M, C), Q = p.session.getState(), H = {};
    for (const [re, ee] of Object.entries(R.errors))
      (p.attempted || p.touched.has(re)) && (H[re] = ee);
    const G = y(M, C), P = p.touched.size > 0 || Object.keys(M).some((re) => M[re] !== p.baselineValues[re]);
    return {
      key: p.key,
      values: M,
      baselineValues: { ...p.baselineValues },
      insertAfterKey: p.insertAfterKey,
      touched: [...p.touched],
      attempted: p.attempted,
      validation: R,
      visibleErrors: H,
      conflict: N(p, C) ?? Q.conflict,
      error: Q.error,
      status: Q.status,
      dirty: P,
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
      for (const P of i.values()) P && M.add(P);
      let R = D, Q = 1;
      for (; M.has(R); )
        Q += 1, R = `${D}:${Q}`;
      const H = V(R, a, (p == null ? void 0 : p.insertAfterKey) ?? null);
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
      const G = ((ne = Q[0]) == null ? void 0 : ne.rawValue) ?? "", P = Q.every((W) => W.rawValue === G), re = C === "fill" && P ? { kind: "fill", cells: Q.map((W) => ({ rowKey: W.rowKey, colKey: W.colKey })), rawValue: G } : { kind: "relative", entries: Q }, ee = M.session.stage(re);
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
      const C = f(), M = N(D, C);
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
      const Q = s.get(p), H = D.createdKey;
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
      return [...r.values()].map((p, D) => _(p, D));
    },
    getDraft(p) {
      const D = oe(p);
      if (!D) return null;
      const C = [...r.keys()].indexOf(p);
      return _(D, C);
    },
    getDisplayRows(p) {
      const D = p ?? e.getRows();
      return ac({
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
      return o.add(p), () => {
        o.delete(p);
      };
    },
    dispose() {
      if (!d) {
        for (const p of r.values()) p.session.cancel();
        r.clear(), l.clear(), o.clear(), d = !0, m();
      }
    }
  };
}
const Jl = 8, eu = 6, Mr = "flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5", Mo = 'button, a[href], input:not([type="hidden"]), select, textarea, [role="button"], [data-picker-field]';
function Po(e) {
  return e ? Array.from(e.querySelectorAll(Mo)).filter((t) => {
    var r;
    const n = (r = t.parentElement) == null ? void 0 : r.closest(Mo);
    return !n || !e.contains(n);
  }) : [];
}
const Zu = ({
  header: e,
  footer: t,
  tableOutline: n,
  themeOverrides: r,
  className: i = "",
  testId: s,
  children: o
}) => {
  const l = (e == null ? void 0 : e.start) != null || (e == null ? void 0 : e.end) != null, a = (t == null ? void 0 : t.start) != null || (t == null ? void 0 : t.end) != null, d = an(), { glide: g } = dr(), f = { padding: g.sectionPad, columnGap: g.sectionGap }, u = (d == null ? void 0 : d.mode) ?? "light", m = dc({ mode: u, accent: (d == null ? void 0 : d.accent) ?? "zinc", overrides: r }), b = fc(m.header.bgHeader) ?? u === "dark" ? "dark" : "light", x = d ? {
    "data-mode": b,
    "data-accent": d.accent,
    "data-surface": d.surface,
    "data-context": d.context
  } : { "data-mode": b }, y = n === null ? null : {
    color: (n == null ? void 0 : n.color) ?? "var(--ui-border)",
    width: (n == null ? void 0 : n.width) ?? 1,
    radius: (n == null ? void 0 : n.radius) ?? Jl,
    style: (n == null ? void 0 : n.style) ?? "solid"
  }, k = (y == null ? void 0 : y.radius) ?? 0, v = (y == null ? void 0 : y.width) ?? 0, N = k, A = y ? v + eu : 0, V = Math.max(0, N - A), _ = {
    ...hc(m.header, m.accentColor),
    "--glide-table-radius": `${k}px`,
    "--glide-table-stroke": `${v}px`,
    "--glide-table-outer-radius": `${N}px`,
    "--glide-table-slot-inset": `${A}px`,
    "--glide-table-control-radius": `${V}px`,
    boxSizing: "border-box",
    borderStyle: (y == null ? void 0 : y.style) ?? "solid",
    borderWidth: y ? v : 0,
    borderColor: (y == null ? void 0 : y.color) ?? "transparent",
    borderRadius: k,
    /* Solid frames back the border-box (including rounded AA corners) with
       the stroke tone, so no page/panel seam appears between border + child. */
    backgroundColor: y && y.style === "solid" ? y.color : "var(--ui-panel-bg)"
  }, oe = $(null), te = $(null);
  return Ve(() => {
    const p = Po(oe.current)[0] ?? null, D = Po(te.current), C = D[D.length - 1] ?? null;
    return p && (p.style.borderBottomLeftRadius = "var(--glide-table-control-radius)"), C && (C.style.borderBottomRightRadius = "var(--glide-table-control-radius)"), () => {
      p && (p.style.borderBottomLeftRadius = ""), C && (C.style.borderBottomRightRadius = "");
    };
  }, [t]), /* @__PURE__ */ U(
    "div",
    {
      className: `relative overflow-hidden bg-[var(--ui-panel-bg)] ${i}`,
      style: _,
      ...s ? { "data-testid": s } : {},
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
        o,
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
}, Ju = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: i,
  id: s,
  buttonRef: o,
  className: l = ""
}) => {
  const { box: a, icon: d } = bc();
  return /* @__PURE__ */ h(
    "button",
    {
      ref: o,
      id: s,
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
      children: e ? /* @__PURE__ */ h(nr, { width: d, height: d, "aria-hidden": "true" }) : /* @__PURE__ */ h(hi, { width: d, height: d, "aria-hidden": "true" })
    }
  );
};
export {
  bc as $,
  Sl as A,
  Tl as B,
  Iu as C,
  Zu as D,
  Qu as E,
  wl as F,
  jl as G,
  kl as H,
  xu as I,
  xl as J,
  vl as K,
  Ps as L,
  fu as M,
  Xt as N,
  Ur as O,
  ju as P,
  mr as Q,
  Ju as R,
  Yn as S,
  _t as T,
  Xn as U,
  Pi as V,
  gr as W,
  Wi as X,
  zo as Y,
  Jt as Z,
  qr as _,
  dr as a,
  $a as a$,
  tl as a0,
  Da as a1,
  Hl as a2,
  dt as a3,
  ma as a4,
  Vc as a5,
  en as a6,
  Xr as a7,
  gs as a8,
  Vo as a9,
  Di as aA,
  ll as aB,
  dl as aC,
  cr as aD,
  Ru as aE,
  fl as aF,
  Ts as aG,
  zu as aH,
  Ta as aI,
  Fi as aJ,
  Gc as aK,
  wu as aL,
  Ai as aM,
  Ns as aN,
  ks as aO,
  Or as aP,
  mu as aQ,
  Vr as aR,
  ws as aS,
  Ss as aT,
  Ki as aU,
  Lu as aV,
  Nu as aW,
  Au as aX,
  $n as aY,
  Ks as aZ,
  Il as a_,
  hu as aa,
  gu as ab,
  lo as ac,
  Ca as ad,
  Wn as ae,
  ms as af,
  $t as ag,
  Gt as ah,
  cn as ai,
  An as aj,
  Pu as ak,
  Eu as al,
  zc as am,
  xs as an,
  vc as ao,
  is as ap,
  Mu as aq,
  Wa as ar,
  ku as as,
  Bi as at,
  Qr as au,
  Nn as av,
  Jr as aw,
  al as ax,
  yr as ay,
  zi as az,
  bn as b,
  Ds as b$,
  Al as b0,
  Ic as b1,
  jc as b2,
  du as b3,
  Pr as b4,
  pc as b5,
  Uu as b6,
  Pl as b7,
  Fa as b8,
  Zl as b9,
  Fs as bA,
  zl as bB,
  Ul as bC,
  Wc as bD,
  qc as bE,
  yu as bF,
  Rc as bG,
  Yr as bH,
  yc as bI,
  Dn as bJ,
  No as bK,
  Ml as bL,
  ss as bM,
  ka as bN,
  yn as bO,
  Is as bP,
  lu as bQ,
  bo as bR,
  mc as bS,
  ao as bT,
  Ia as bU,
  Vl as bV,
  rl as bW,
  Ei as bX,
  uu as bY,
  $u as bZ,
  Tu as b_,
  lr as ba,
  Ao as bb,
  xa as bc,
  Fo as bd,
  Du as be,
  wo as bf,
  _l as bg,
  Ho as bh,
  oa as bi,
  Su as bj,
  bi as bk,
  Fc as bl,
  Rl as bm,
  aa as bn,
  ps as bo,
  Zo as bp,
  Hs as bq,
  Ft as br,
  vu as bs,
  qn as bt,
  $i as bu,
  Ac as bv,
  pu as bw,
  Ll as bx,
  Ol as by,
  vn as bz,
  Wl as c,
  il as c0,
  Oi as c1,
  ol as c2,
  ys as c3,
  bs as c4,
  Ha as c5,
  wa as c6,
  Gu as d,
  Gl as e,
  Yl as f,
  Xu as g,
  _u as h,
  Bu as i,
  Ms as j,
  Ku as k,
  bu as l,
  Wu as m,
  Ni as n,
  qu as o,
  Vu as p,
  Fu as q,
  Hu as r,
  bl as s,
  Ou as t,
  an as u,
  Cu as v,
  Yu as w,
  pl as x,
  gl as y,
  ml as z
};
