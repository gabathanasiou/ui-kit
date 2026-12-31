"use client";
var Ks = Object.defineProperty;
var zs = (e, t, n) => t in e ? Ks(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Nr = (e, t, n) => zs(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as h, jsxs as X, Fragment as lt } from "react/jsx-runtime";
import _t, { useState as ge, useEffect as he, useRef as D, useMemo as je, useContext as Ut, createContext as Qt, useLayoutEffect as Ve, useCallback as le, useSyncExternalStore as Os, useId as wi, useImperativeHandle as Bs } from "react";
import * as yt from "@radix-ui/react-dropdown-menu";
import { o as Gn, b as $o, m as qr, d as Lr } from "./glide-overlay-BfumWupD.js";
import { Minus as _s, Check as Wr, Search as Rr, X as gr, Pencil as Vs, CopyPlus as qs, Trash2 as to, RotateCcw as Ws, Plus as jr, ChevronRight as hi, ChevronLeft as js, ChevronDown as sr, Info as Ys, Anchor as Gs } from "lucide-react";
import { createPortal as xi, flushSync as Xs } from "react-dom";
import { computePosition as Pr, offset as Ir, flip as Fr, shift as Hr, size as Ao, platform as no, autoUpdate as Us, arrow as ro } from "@floating-ui/react-dom";
import { z as Qs, F as Zs, B as Js, H as ec, x as tc, v as nc } from "./roles-CVhqGQUB.js";
const Xn = typeof window < "u", kt = Xn && window.matchMedia("(pointer: coarse)").matches, Ul = Xn && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Ql() {
  return Xn && window.matchMedia("(max-width: 600px)").matches;
}
let Yr = 0.5;
const ar = /* @__PURE__ */ new Set();
function Zl(e) {
  Yr = Math.max(0, Math.min(1, e)), ar.forEach((t) => t());
}
function Jl() {
  return Yr;
}
function eu() {
  const [, e] = ge(0);
  return he(() => {
    const t = () => e((n) => n + 1);
    return ar.add(t), () => {
      ar.delete(t);
    };
  }, []), kt && Yr > 0;
}
function Gr() {
  const [, e] = ge(0);
  return he(() => {
    const t = () => e((n) => n + 1);
    return ar.add(t), () => {
      ar.delete(t);
    };
  }, []), Yr;
}
function dn(e, t, n) {
  return kt ? Math.round(e + (t - e) * n) : e;
}
function tu(e, t) {
  const n = Gr();
  return kt && n > 0 ? {
    padding: `${dn(e.py, t.py, n)}px ${dn(e.px, t.px, n)}px`,
    fontSize: `${dn(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
function rc() {
  const e = Gr(), t = kt && e > 0;
  return {
    box: t ? dn(28, 36, e) : 20,
    icon: t ? dn(16, 20, e) : 14
  };
}
function nu(e) {
  return e === "touch" || e === "pen";
}
let Vn = null;
const gi = /* @__PURE__ */ new Set();
Xn && window.addEventListener("pointerdown", (e) => {
  Vn = e.pointerType, gi.forEach((t) => t());
}, !0);
function ru() {
  return Vn;
}
function iu() {
  const [, e] = ge(0), t = D(Vn);
  return he(() => {
    const n = () => {
      t.current !== Vn && (t.current = Vn, e((r) => r + 1));
    };
    return gi.add(n), () => {
      gi.delete(n);
    };
  }, []), Vn;
}
const Mo = ["(any-hover: hover)", "(any-pointer: fine)"];
function Lo() {
  return Xn ? Mo.some((e) => window.matchMedia(e).matches) : !1;
}
let Kr = Lo();
const mi = /* @__PURE__ */ new Set();
function io(e) {
  Kr !== e && (Kr = e, mi.forEach((t) => t()));
}
var No;
if (Xn) {
  const e = () => io(Lo());
  for (const o of Mo) {
    const a = window.matchMedia(o);
    (No = a.addEventListener) == null || No.call(a, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (o) => {
    o.isComposing || o.keyCode !== 229 && (o.key === "Enter" || o.key === "Backspace" || o.key === "Process" || o.key === "Unidentified" || io(!0));
  });
  let n = null, r = null;
  const i = "__penClick", s = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (o) => {
    o.pointerType !== "pen" || o.button !== 0 || (n = { x: o.clientX, y: o.clientY });
  }, !0), window.addEventListener("pointerup", (o) => {
    if (o.pointerType !== "pen") return;
    const a = n;
    if (n = null, !a || Math.hypot(o.clientX - a.x, o.clientY - a.y) > 8) return;
    const l = o.target;
    if (!l || !l.isConnected) return;
    if (l instanceof HTMLInputElement && s.has(l.type)) {
      try {
        l.showPicker();
      } catch {
      }
      return;
    }
    const f = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    f[i] = !0, r = { x: o.clientX, y: o.clientY, time: Date.now() }, l.dispatchEvent(f);
  }, !0), window.addEventListener("click", (o) => {
    o[i] || r && Date.now() - r.time < 1e3 && Math.hypot(o.clientX - r.x, o.clientY - r.y) < 12 && (o.preventDefault(), o.stopPropagation());
  }, !0);
}
function ou() {
  return Kr;
}
function su() {
  const [, e] = ge(0);
  return he(() => {
    const t = () => e((n) => n + 1);
    return mi.add(t), () => {
      mi.delete(t);
    };
  }, []), Kr;
}
const Ro = "max(16px, 1rem)";
function ic(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0;
}
function Po(e, t, n, r) {
  const i = r && !n, s = (d, u) => ({
    px: e(d.px, u.px),
    py: e(d.py, u.py),
    fs: e(d.fs, u.fs),
    lineHeight: e(d.lineHeight, u.lineHeight)
  }), o = (d, u) => ({
    px: e(d.px, u.px),
    py: e(d.py, u.py),
    fs: e(d.fs, u.fs)
  }), a = e(24, 36), l = e(20, 36), f = e(28, 40), p = e(24, 40);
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
      tab: o(i ? { px: 10, py: 4, fs: 11 } : { px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }),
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
      trackHeight: a + 6,
      trackDenseHeight: l + 6,
      trackSegmentHeight: a,
      trackDenseSegmentHeight: l,
      trackPaddingX: e(12, 16),
      trackFs: e(12, 14),
      trackGap: e(6, 8),
      chromeHeight: f,
      chromeDenseHeight: p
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
        glyph: e(i ? 12 : 14, 14)
      },
      editLane: {
        box: e(i ? 18 : 20, 44),
        glyph: e(i ? 12 : 14, 20)
      },
      touchTarget: e(24, 44)
    },
    pickerField: {
      chip: {
        px: e(9, 12),
        py: e(5, 7),
        fs: e(12, 14)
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
      selectionFooterFs: e(11, 13)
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
      yearW: e(64, 80)
    },
    cardSection: {
      headPx: e(12, 14),
      headPy: e(8, 12),
      headFs: e(12, 14),
      chevron: e(14, 16),
      countFs: e(10, 12)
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
      simpleRowPadY: e(6, 8)
    },
    formatSwatch: e(28, 40),
    formatSwatchGlyph: e(14, 18),
    dragGrip: {
      pad: e(4, 8),
      icon: e(14, 18)
    },
    touchTarget: e(24, 44)
  };
}
function cu(e, t = {}) {
  const n = ic(e), r = t.coarse ?? kt;
  return Po((s, o) => r ? Math.round(s + (o - s) * n) : s, n, r, t.compact ?? !1);
}
function Xr(e = {}) {
  const t = Gr(), n = e.compact ?? !1;
  return je(
    () => Po((r, i) => dn(r, i, t), t, kt, n),
    [t, n]
  );
}
const Io = Qt("default");
function au({ density: e = "default", children: t }) {
  return /* @__PURE__ */ h(Io.Provider, { value: e, children: t });
}
function oc() {
  return Ut(Io) === "compact" && !kt ? "compact" : "default";
}
function Kt() {
  const e = oc();
  return Xr({ compact: e === "compact" });
}
const sc = "[data-modal-stack]", cc = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', pi = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', ac = 2, lc = 4, zr = /* @__PURE__ */ new WeakMap();
function lr(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Gt(e) {
  if (!lr(e)) return !1;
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
function un(e) {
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
function Cn(e, t) {
  if (!un(e)) return !1;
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
function ur(e) {
  if (!Gt(e) || !e.isConnected) return { next: [], prev: [] };
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(pi)).filter((s) => Gt(s) && s !== e && !e.contains(s) && un(s)), r = [], i = [];
  for (const s of n) {
    const o = e.compareDocumentPosition(s);
    o & lc ? r.push(s) : o & ac && i.unshift(s);
  }
  return { next: r, prev: i };
}
function uc(e) {
  let t = null;
  if (lr(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    lr(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(cc);
  return Gt(n) ? n : Gt(t) ? t : null;
}
function dc(e) {
  return zr.get(e);
}
function fc() {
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
function mr(e) {
  let t = e ? dc(e) : void 0;
  if (t || (t = fc(), e && zr.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (a) => ({
    el: a,
    seq: ++t.seq,
    ...ur(a)
  }), r = (a) => {
    t.lastRestore = null;
    const l = uc(a.target);
    t.pointer = l ? n(l) : null;
  }, i = (a) => {
    const l = a.target;
    Gt(l) && l !== e.body && (t.lastRestore = null, t.focused = n(l));
  }, s = () => hc(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", i, !0);
  const o = e.defaultView;
  return o == null || o.addEventListener("pagehide", s), o == null || o.addEventListener("beforeunload", s), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("pagehide", s), o == null || o.removeEventListener("beforeunload", s);
  }, t;
}
function hc(e) {
  var n;
  if (!e) return;
  const t = zr.get(e);
  if (t)
    try {
      (n = t.cleanup) == null || n.call(t);
    } finally {
      t.cleanup = null, t.installed = !1, t.pointer = null, t.focused = null, t.lastRestore = null, zr.delete(e);
    }
}
typeof document < "u" && mr(document);
function lu(e, t) {
  var d, u;
  const n = mr(e), r = (m) => Gt(m) && Gt(t) && t.contains(m), i = Gt(e.activeElement) && !r(e.activeElement) ? e.activeElement : null, s = i && un(i) ? i : null, o = i ? ((d = n.focused) == null ? void 0 : d.el) === i ? n.focused.seq : ((u = n.pointer) == null ? void 0 : u.el) === i ? n.pointer.seq : 0 : 0, a = [n.pointer, n.focused].filter((m) => !!m && !r(m.el)).sort((m, g) => g.seq - m.seq)[0];
  let l = null, f = [], p = [];
  return a && a.seq > o ? un(a.el) ? (l = a.el, { next: f, prev: p } = ur(l)) : (f = a.next, p = a.prev) : s ? (l = s, { next: f, prev: p } = ur(l)) : a && (f = a.next, p = a.prev), { doc: e, opener: l, next: f, prev: p, openSeq: ++n.openSeq };
}
function uu(e, t) {
  const n = e.doc, r = mr(n), i = Gt(n.activeElement) ? n.activeElement : null, s = !!i && lr(t) && t.contains(i), o = !!i && lr(i) && i.matches('[role="dialog"], [data-modal-stack]'), a = i && !s && !o && un(i) ? i : null;
  if (a) {
    const m = r.lastRestore;
    if (!(!!m && m.el === a && e.openSeq < m.openSeq)) return "kept";
  }
  const l = (m) => (r.lastRestore = { el: m, openSeq: e.openSeq }, "restored");
  if (Cn(e.opener, n)) return l(e.opener);
  for (const m of e.next)
    if (Cn(m, n)) return l(m);
  for (const m of e.prev)
    if (Cn(m, n)) return l(m);
  const f = Array.from(n.querySelectorAll(sc)).filter((m) => Gt(m) && m.getAttribute("data-state") === "open" && !!m.ownerDocument && m.ownerDocument === n), p = f[f.length - 1] ?? null;
  if (p) {
    const m = Array.from(p.querySelectorAll(pi)).find(un) ?? null;
    if (Cn(m, n)) return l(m);
    if (un(p) && Cn(p, n)) return l(p);
  }
  const d = n.querySelector('main, [role="main"]');
  if (Gt(d) && un(d)) {
    if (Cn(d, n)) return l(d);
    const g = !d.hasAttribute("tabindex");
    g && (d.setAttribute("tabindex", "-1"), d.setAttribute("data-focus-fallback", ""));
    let w = !1;
    try {
      d.focus({ preventScroll: !0 }), w = n.activeElement === d;
    } catch {
      try {
        d.focus(), w = n.activeElement === d;
      } catch {
        w = !1;
      }
    }
    if (w)
      return g && d.addEventListener("blur", () => {
        d.removeAttribute("tabindex"), d.removeAttribute("data-focus-fallback");
      }, { once: !0 }), l(d);
    g && (d.removeAttribute("tabindex"), d.removeAttribute("data-focus-fallback"));
  }
  const u = Array.from(n.querySelectorAll(pi)).find(un) ?? null;
  return Cn(u, n) ? l(u) : "none";
}
const ki = Qt(null), gc = ki.Provider;
function mc({ value: e, children: t }) {
  return e != null && e.document && mr(e.document), /* @__PURE__ */ h(gc, { value: e, children: t });
}
const du = Object.assign(ki, {
  Provider: mc
});
function Si() {
  const e = Ut(ki);
  return e != null && e.document && mr(e.document), e;
}
function Un() {
  const e = Si();
  return e ? e.document.body : null;
}
function vn() {
  const e = Si();
  return e ? e.document : typeof document < "u" ? document : null;
}
function Fo() {
  return Si() ?? (typeof window < "u" ? window : null);
}
const Or = 100;
function Ei(e, t = 0, n = 0) {
  return { x: e.left + t, y: e.top + n };
}
function Ti(e, t, n = { x: 1, y: 1 }) {
  return {
    x: (e.x - t.x) / (n.x || 1),
    y: (e.y - t.y) / (n.y || 1)
  };
}
function fu(e, t, n = { x: 1, y: 1 }) {
  return {
    x: t.x + e.x * (n.x || 1),
    y: t.y + e.y * (n.y || 1)
  };
}
function pc(e, t = Or, n = 0, r = 0) {
  const i = t > 0 ? t : Or, s = e.width > 0 && Number.isFinite(e.width / i) ? e.width / i : 1, o = e.height > 0 && Number.isFinite(e.height / i) ? e.height / i : 1;
  return {
    origin: Ei(e, n, r),
    scale: { x: s || 1, y: o || 1 }
  };
}
function Ho(e, t) {
  var s;
  const n = (s = t == null ? void 0 : t.getComputedStyle) == null ? void 0 : s.call(t, e);
  if (!n) return !1;
  const r = n.position || "static", i = n.transform || "none";
  return r !== "static" || i !== "none" || !!n.filter && n.filter !== "none" || !!n.perspective && n.perspective !== "none" || !!n.contain && /paint|layout|strict|content/.test(n.contain);
}
function yc(e, t) {
  return Ho(e, t) ? Ei(e.getBoundingClientRect(), e.clientLeft, e.clientTop) : null;
}
function vc(e, t) {
  return `position:${e};left:0;top:0;width:${t}px;height:${t}px;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;`;
}
function Ko(e, t, n, r) {
  const i = t == null ? void 0 : t.body;
  if (!t || !i || typeof t.createElement != "function") return null;
  const s = e && e.isConnected && e !== t.documentElement ? e : i, o = t.createElement("div");
  return o.setAttribute("aria-hidden", "true"), o.setAttribute("data-overlay-origin-probe", ""), o.style.cssText = vc(n, r), s.appendChild(o), o;
}
function zo(e) {
  const t = Ko(null, e, "fixed", 0);
  if (!t) return { x: 0, y: 0 };
  try {
    return Ei(t.getBoundingClientRect(), t.clientLeft, t.clientTop);
  } finally {
    t.remove();
  }
}
function bc(e, t, n) {
  const r = Ko(t, e, n, Or);
  if (!r) return { origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } };
  try {
    return pc(r.getBoundingClientRect(), Or, r.clientLeft, r.clientTop);
  } finally {
    r.remove();
  }
}
function pr(e, t) {
  return (e == null ? void 0 : e.ownerDocument) ?? t ?? (typeof document < "u" ? document : null);
}
function Oo(e, t) {
  const n = pr(e, t);
  if (e) {
    const r = yc(e, (n == null ? void 0 : n.defaultView) ?? null);
    return r || Ur(e, n, "fixed").origin;
  }
  return zo(n);
}
function wc(e) {
  return Oo(e, null);
}
function hu(e) {
  return zo(pr(null, e));
}
function gu(e, t) {
  return Ti(e, wc(t));
}
function Ur(e, t, n = "fixed") {
  const r = pr(e, t), i = e && e.isConnected ? e : null;
  return bc(r, i, n);
}
function xc(e, t) {
  const n = t.visualViewport;
  if (!n || !n.offsetLeft && !n.offsetTop) return !1;
  const r = e.documentElement;
  if (!r || typeof r.getBoundingClientRect != "function") return !1;
  const i = r.getBoundingClientRect(), s = i.left + (t.scrollX || 0), o = i.top + (t.scrollY || 0);
  return Math.abs(s + n.offsetLeft) <= 1 && Math.abs(o + n.offsetTop) <= 1;
}
function kc(e, t, n, r) {
  let i = t;
  if (n && r && xc(n, r)) {
    const f = r.visualViewport;
    i = { ...t, x: t.x - f.offsetLeft, y: t.y - f.offsetTop };
  }
  const s = e.origin.x, o = e.origin.y, a = e.scale.x || 1, l = e.scale.y || 1;
  return {
    x: (i.x - s) / a,
    y: (i.y - o) / l,
    width: i.width / a,
    height: i.height / l
  };
}
const Bo = typeof window < "u" ? Ve : he;
function Sc(e, t, n) {
  const r = /* @__PURE__ */ new Set();
  e && e.isConnected && r.add(e);
  let i = e && e.isConnected ? e.parentElement : null;
  for (; i; )
    Ho(i, n) && r.add(i), i = i.parentElement;
  const s = t == null ? void 0 : t.body, o = t == null ? void 0 : t.documentElement;
  return s && r.add(s), o && r.add(o), [...r];
}
function _o(e, t, n, r) {
  if (!t) return null;
  const i = (n == null ? void 0 : n.ResizeObserver) ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
  if (!i) return null;
  const s = Sc(e, t, n);
  if (s.length === 0) return null;
  const o = new i(() => r());
  for (const a of s) o.observe(a);
  return o;
}
function mu(e, t) {
  const [n, r] = ge(() => ({ x: 0, y: 0 })), i = D(n);
  return Bo(() => {
    const s = pr(e, t), o = (s == null ? void 0 : s.defaultView) ?? null, a = () => {
      const p = Oo(e, t), d = i.current;
      d.x === p.x && d.y === p.y || (i.current = p, r(p));
    };
    if (a(), !s) return;
    const l = o ? Gn(o, s, { onChange: a }) : null, f = _o(e, s, o, a);
    return () => {
      l == null || l(), f == null || f.disconnect();
    };
  }, [e, t]), n;
}
function Ec(e, t, n = "fixed") {
  const [r, i] = ge(() => ({ origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 } })), s = D(r);
  return Bo(() => {
    const o = pr(e, t), a = (o == null ? void 0 : o.defaultView) ?? null, l = () => {
      const d = Ur(e, t, n), u = s.current;
      u.origin.x === d.origin.x && u.origin.y === d.origin.y && u.scale.x === d.scale.x && u.scale.y === d.scale.y || (s.current = d, i(d));
    };
    if (l(), !o) return;
    const f = a ? Gn(a, o, { onChange: l }) : null, p = _o(e, o, a, l);
    return () => {
      f == null || f(), p == null || p.disconnect();
    };
  }, [e, t, n]), r;
}
const rn = 220, Qr = "cubic-bezier(0.32, 0.72, 0, 1)", Ci = 170, Nn = 0.94, Tc = ["data-theme", "data-mode", "data-accent", "data-surface", "data-context"];
function Vo(e) {
  if (!e || e === "none") return [1, 0, 0, 1, 0, 0];
  const t = e.match(/^matrix\(([^)]+)\)$/);
  if (!t) return [1, 0, 0, 1, 0, 0];
  const n = t[1].split(",").map(Number);
  return n.length !== 6 || n.some((r) => !Number.isFinite(r)) ? [1, 0, 0, 1, 0, 0] : n;
}
function qo(e) {
  if (!e || e === "none") return !0;
  const [t, n, r, i, s, o] = Vo(e);
  return Math.abs(t - 1) < 5e-4 && Math.abs(n) < 5e-4 && Math.abs(r) < 5e-4 && Math.abs(i - 1) < 5e-4 && Math.abs(s) < 5e-4 && Math.abs(o) < 5e-4;
}
function or(e) {
  if (!e) return null;
  try {
    const t = e();
    return t ? { left: t.left, top: t.top, width: t.width, height: t.height } : null;
  } catch {
    return null;
  }
}
function Cc(e) {
  const t = e.offsetWidth, n = e.offsetHeight;
  if (t <= 0 && n <= 0) return null;
  const r = getComputedStyle(e);
  if (r.visibility === "hidden") return null;
  const i = e.getBoundingClientRect();
  if (i.width <= 0 && i.height <= 0) return null;
  const [s, o, a, l, f, p] = Vo(r.transform), d = r.transformOrigin.split(" ").map(parseFloat), u = Number.isFinite(d[0]) ? d[0] : 0, m = Number.isFinite(d[1]) ? d[1] : 0, g = u - (s * u + a * m) + f, w = m - (o * u + l * m) + p;
  return {
    left: i.left - g,
    top: i.top - w,
    width: t,
    height: n
  };
}
function Dc(e) {
  const t = e.parentElement, n = {};
  let r = t;
  for (; r && r !== e.ownerDocument.documentElement; ) {
    for (const i of Tc)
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
  const n = Cc(e);
  if (!n) return null;
  const r = getComputedStyle(e), i = parseFloat(r.opacity), s = Array.from(e.querySelectorAll("input, textarea")).map((a, l) => {
    const f = a, p = a.tagName === "INPUT" && (f.type === "checkbox" || f.type === "radio");
    return {
      index: l,
      value: a.value,
      ...p ? { checked: f.checked } : {}
    };
  }), o = Dc(e);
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
function Nc(e, t, n) {
  if (n.size === 0) return t;
  const r = Array.from(e.querySelectorAll("*")), i = [];
  for (const [s, o] of n) {
    if (!o.top && !o.left) continue;
    const a = s === e ? -1 : r.indexOf(s);
    (a >= 0 || s === e) && i.push({ index: a, top: o.top, left: o.left });
  }
  return i.length ? { ...t, scroll: i } : t;
}
function $c(e, t) {
  return `translate(${t.left - e.left}px, ${t.top - e.top}px) scale(${t.width / e.width}, ${t.height / e.height})`;
}
function Wn(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function oo(e, t, n, r) {
  const i = ++e.current, s = t.getBoundingClientRect();
  t.style.transition = "none", t.style.transform = $c(s, n), t.style.transformOrigin = "0 0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      e.current === i && (t.style.transition = `transform ${rn}ms ${Qr}, opacity 180ms ease`, t.style.transform = "none", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", r == null || r());
      }, rn + 80));
    });
  });
}
function Wo(e, t) {
  const n = t.left + t.width / 2, r = t.top + t.height / 2;
  return {
    x: n < e.left ? 0 : n > e.left + e.width ? 1 : 0.5,
    y: r < e.top ? 0 : r > e.top + e.height ? 1 : 0.5
  };
}
function jo(e, t) {
  const n = (t == null ? void 0 : t()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = e.getBoundingClientRect();
  return Wo({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function Ac(e, t, n, r) {
  const i = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${Nn})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === i && requestAnimationFrame(() => {
      if (e.current !== i) return;
      const s = jo(t, n);
      t.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, t.style.transition = `transform ${rn}ms ${Qr}, opacity ${Ci}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "", r == null || r());
      }, rn + 60);
    });
  });
}
function Mc(e, t, n, r) {
  const i = ++e.current, s = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, o = getComputedStyle(t), a = parseFloat(o.opacity), l = !qo(o.transform) || Number.isFinite(a) && a < 0.999, f = jo(t, n);
  t.style.transition = `transform ${rn}ms ${Qr}, opacity ${Ci}ms ease`, l || (t.style.transformOrigin = `${f.x * 100}% ${f.y * 100}%`), t.style.transform = l ? `matrix(${Nn}, 0, 0, ${Nn}, 0, 0)` : `scale(${Nn})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === i && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== i || t.isConnected || (t.style.transition = s.transition, t.style.transform = s.transform, t.style.transformOrigin = s.transformOrigin, t.style.opacity = s.opacity, t.style.pointerEvents = s.pointerEvents, t.style.visibility = s.visibility);
    }));
  }, rn + 60);
}
function Lc(e, t, n, r) {
  const i = e.cloneNode(!0), s = e.getBoundingClientRect(), o = r ?? null, a = o ? o.rect : s.width > 0 || s.height > 0 ? s : n ?? s, l = { left: a.left, top: a.top, width: a.width, height: a.height };
  let f = (o == null ? void 0 : o.anchor) ?? null;
  !f && (!o || e.isConnected) && (f = or(t));
  const p = f ? Wo({ left: l.left, top: l.top, width: l.width, height: l.height }, f) : { x: 0.5, y: 0.5 }, d = o ? o.opacity : 1, u = o ? !qo(o.transform) || Number.isFinite(d) && d < 0.999 : !1;
  i.setAttribute("data-morph-clone", ""), i.setAttribute("aria-hidden", "true"), i.style.pointerEvents = "none", i.style.position = "fixed", i.style.margin = "0", i.style.visibility = "visible", i.style.transition = "none", o && (i.style.width = `${l.width}px`, i.style.height = `${l.height}px`, i.style.boxSizing = "border-box"), o && u ? (i.style.transformOrigin = o.transformOrigin, i.style.transform = o.transform, i.style.opacity = String(Number.isFinite(d) ? d : 1)) : (i.style.transformOrigin = `${p.x * 100}% ${p.y * 100}%`, i.style.transform = "none", i.style.opacity = o ? String(Number.isFinite(d) ? d : 1) : "");
  const m = e.ownerDocument, g = m.createElement("div");
  if (g.setAttribute("data-morph-clone-shell", ""), g.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;margin:0;border:0;padding:0;pointer-events:none;", o != null && o.ancestorClass && g.setAttribute("class", o.ancestorClass), o != null && o.ancestorAttrs)
    for (const [k, v] of Object.entries(o.ancestorAttrs)) g.setAttribute(k, v);
  g.appendChild(i), m.body.appendChild(g);
  const w = Ur(g.parentElement, m);
  o && (i.style.width = `${l.width / (w.scale.x || 1)}px`, i.style.height = `${l.height / (w.scale.y || 1)}px`);
  const x = Ti({ x: l.left, y: l.top }, w.origin, w.scale);
  if (i.style.left = `${x.x}px`, i.style.top = `${x.y}px`, o) {
    const k = Array.from(i.querySelectorAll("*"));
    for (const N of o.scroll) {
      const M = N.index === -1 ? i : k[N.index];
      M && (M.scrollTop = N.top, M.scrollLeft = N.left);
    }
    const v = i.querySelectorAll("input, textarea");
    for (const N of o.fields) {
      const M = v[N.index];
      M && (N.checked !== void 0 ? M.checked = N.checked : M.value = N.value);
    }
  }
  i.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      i.isConnected && (i.style.transition = `transform ${rn}ms ${Qr}, opacity ${Ci}ms ease`, i.style.transform = u ? `matrix(${Nn}, 0, 0, ${Nn}, 0, 0)` : `scale(${Nn})`, i.style.opacity = "0", window.setTimeout(() => {
        i.isConnected && i.remove(), g.isConnected && g.remove();
      }, rn + 60));
    });
  });
}
function yr(e) {
  const t = D(null), [n, r] = ge(!1), i = D(null), s = D(null), o = D(null), a = D(/* @__PURE__ */ new Map()), l = D(!1), f = D(0), p = le((v) => {
    if (e.ref && (e.ref.current = v), v) {
      f.current = 0, t.current = v, l.current = !1, s.current = null, a.current.clear();
      const V = or(g.current);
      V && (o.current = V);
      const O = v.getBoundingClientRect();
      (O.width > 0 || O.height > 0) && (i.current = { left: O.left, top: O.top, width: O.width, height: O.height });
      const ce = li(v, o.current);
      ce && (s.current = ce), r(!0);
      return;
    }
    const N = t.current, M = ++f.current;
    queueMicrotask(() => {
      if (M !== f.current || t.current !== N || (t.current = null, r(!1), !N || !e.cloneOnUnmount) || N.style.visibility === "hidden" || !Wn(x.current) || !u.current && !l.current) return;
      const V = s.current;
      l.current = !1, V && Lc(
        N,
        g.current,
        i.current,
        Nc(N, V, a.current)
      );
    });
  }, []), d = le(() => {
    const v = t.current;
    if (!v || !v.isConnected) return;
    const N = or(g.current);
    N && (o.current = N);
    const M = li(v, o.current);
    if (M && (s.current = M), getComputedStyle(v).transform === "none") {
      const O = v.getBoundingClientRect();
      (O.width > 0 || O.height > 0) && (i.current = { left: O.left, top: O.top, width: O.width, height: O.height });
    }
  }, []), u = D(e.visible);
  u.current = e.visible;
  const m = D(e.visible), g = D(e.anchor ?? null);
  g.current = e.anchor ?? null;
  const w = D(e.onClosed);
  w.current = e.onClosed;
  const x = D(e.morph !== !1);
  x.current = e.morph !== !1;
  const k = D(0);
  return Ve(() => {
    if (!n || !u.current || !Wn(x.current)) return;
    const v = t.current;
    v && (l.current = !1, Ac(k, v, g.current));
  }, [n, e.visible]), he(() => {
    if (!n) return;
    let v = 0;
    const N = () => {
      v = 0, d(), v = requestAnimationFrame(N);
    };
    return v = requestAnimationFrame(N), () => {
      v && cancelAnimationFrame(v);
    };
  }, [n, d]), he(() => {
    if (!n) return;
    const v = t.current;
    if (!v) return;
    const N = (M) => {
      const V = M.target;
      if (!V || V.nodeType !== 1) return;
      const O = V;
      a.current.set(O, { top: O.scrollTop, left: O.scrollLeft });
    };
    return v.addEventListener("scroll", N, !0), () => v.removeEventListener("scroll", N, !0);
  }, [n]), Ve(() => {
    var ce;
    const v = m.current;
    if (m.current = e.visible, e.visible || !v) return;
    const N = t.current;
    if (!N || !Wn(x.current)) {
      l.current = !1, (ce = w.current) == null || ce.call(w);
      return;
    }
    l.current = !0;
    const M = or(g.current);
    M && (o.current = M);
    const V = li(N, o.current);
    V && (s.current = V), Mc(k, N, () => o.current ?? or(g.current), () => {
      var ie;
      l.current = !1, (ie = w.current) == null || ie.call(w);
    });
  }, [e.visible]), he(() => {
    if (!n || !u.current) return;
    const v = (N) => {
      const M = t.current;
      M && M.contains(N.target) && N.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", v, { capture: !0 }), () => document.removeEventListener("wheel", v, { capture: !0 });
  }, [n]), he(() => {
    if (!n || !u.current) return;
    const v = (N) => {
      const M = t.current;
      M && M.contains(N.target) && N.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", v, { capture: !0 }), () => document.removeEventListener("touchmove", v, { capture: !0 });
  }, [n]), p;
}
const Rc = "ui-kit:floating-engine", Yo = Qt(void 0);
function pu({ mode: e = "legacy", children: t }) {
  return /* @__PURE__ */ h(Yo.Provider, { value: e, children: t });
}
function Qn() {
  const e = Ut(Yo);
  if (e !== void 0) return e;
  try {
    if (typeof localStorage < "u" && localStorage.getItem(Rc) === "next")
      return "next";
  } catch {
  }
  return "legacy";
}
const so = /* @__PURE__ */ new WeakMap(), Pc = "position:fixed;left:0;top:0;width:0;height:0;overflow:visible;pointer-events:none;z-index:2147483000;margin:0;border:0;padding:0;box-sizing:border-box;";
function Ic(e, t) {
  e.setAttribute("data-floating-layer", ""), e.style.cssText = Pc;
  const n = t.body ?? t.documentElement;
  return n && !e.isConnected && n.appendChild(e), e;
}
function Xt(e) {
  var s;
  const t = e ?? (typeof document < "u" ? document : null);
  if (!t) return null;
  const n = so.get(t);
  if (n && n.isConnected) return n;
  const i = ((s = t.querySelector) == null ? void 0 : s.call(t, "[data-floating-layer]")) ?? t.createElement("div");
  return so.set(t, i), Ic(i, t);
}
function yu(e) {
  const t = vn(), n = e === void 0 ? t : e;
  return n ? Xt(n) : null;
}
const Fc = "[data-menu-items], [data-im-list], [data-search-scroller]", co = 0.01;
function Hc(e) {
  const t = /* @__PURE__ */ new Map(), n = (r, i) => {
    if (t.has(r)) return;
    const s = r.scrollTop, o = r.scrollLeft;
    !Number.isFinite(s) || !Number.isFinite(o) || (i || s !== 0 || o !== 0) && t.set(r, { element: r, top: s, left: o });
  };
  n(e, !0);
  for (const r of e.querySelectorAll(Fc))
    n(r, !0);
  for (const r of e.querySelectorAll("*"))
    n(r, !1);
  return [...t.values()];
}
function Go(e, t) {
  const n = `${t}px`;
  if (e.style.maxHeight === n) return;
  const r = Hc(e);
  e.style.maxHeight = n, Kc(r);
}
function Kc(e) {
  const t = [];
  for (const n of e) {
    const r = n.element;
    if (!r.isConnected) continue;
    const i = Number.isFinite(r.scrollHeight) ? r.scrollHeight : 0, s = Number.isFinite(r.clientHeight) ? r.clientHeight : 0, o = Number.isFinite(r.scrollWidth) ? r.scrollWidth : 0, a = Number.isFinite(r.clientWidth) ? r.clientWidth : 0, l = Math.max(0, i - s), f = Math.max(0, o - a), p = Math.min(n.top, l), d = Math.min(n.left, f), u = Math.abs(r.scrollTop - p) > co, m = Math.abs(r.scrollLeft - d) > co;
    (u || m) && t.push({ element: r, top: p, left: d, writeTop: u, writeLeft: m });
  }
  for (const n of t)
    n.writeTop && (n.element.scrollTop = n.top), n.writeLeft && (n.element.scrollLeft = n.left);
}
const ui = typeof window < "u" ? Ve : he;
function Di(e) {
  return typeof e == "object" && e !== null && "current" in e;
}
function Xo(e) {
  if (typeof e == "function") return null;
  const t = Di(e) ? e.current : e;
  return t && typeof t.getBoundingClientRect == "function" ? t : null;
}
function ao(e, t) {
  if (t) {
    const n = Di(t) ? t.current : t;
    if (n && typeof n.getBoundingClientRect == "function") return n;
  }
  return Xo(e);
}
function lo(e) {
  return Number.isFinite(e.left) && Number.isFinite(e.top) && Number.isFinite(e.width) && Number.isFinite(e.height);
}
function uo(e) {
  return Number.isFinite(e.x) && Number.isFinite(e.y) && Number.isFinite(e.width) && Number.isFinite(e.height);
}
function zc(e, t) {
  if (typeof e == "function") {
    const s = e();
    if (!s) return null;
    const o = { left: s.x, top: s.y, width: s.width, height: s.height };
    return lo(o) ? o : null;
  }
  const n = Di(e) ? e.current : e;
  if (!n || !n.isConnected || n.ownerDocument !== t) return null;
  const r = n.getBoundingClientRect(), i = { left: r.left, top: r.top, width: r.width, height: r.height };
  return lo(i) ? i : null;
}
function Oc(e) {
  const t = e.split("-")[0];
  return t === "top" || t === "right" || t === "bottom" || t === "left" ? t : "bottom";
}
function Uo(e) {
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
function Bc(e) {
  var l;
  const t = e;
  if (!t) return { width: 0, height: 0 };
  const n = ((l = t.ownerDocument) == null ? void 0 : l.defaultView) ?? null;
  let r = 0, i = 0;
  if (n)
    try {
      const f = n.getComputedStyle(t);
      r = Number.parseFloat(f.width) || 0, i = Number.parseFloat(f.height) || 0;
    } catch {
      r = 0, i = 0;
    }
  const s = !!(n && t instanceof n.HTMLElement), o = s ? t.offsetWidth : r, a = s ? t.offsetHeight : i;
  return (Math.round(r) !== o || Math.round(i) !== a) && (r = o, i = a), { width: r, height: i };
}
function Qo(e, t, n) {
  const r = e.layer.ownerDocument;
  let i = null, s = null;
  const o = (a) => {
    var p;
    const l = Bc(a), f = (p = n == null ? void 0 : n.floatingHeight) == null ? void 0 : p.call(n, a);
    return f == null ? l : { width: l.width, height: f };
  };
  return {
    getElementRects: ({ reference: a, floating: l }) => (i = a, s = l, {
      reference: t,
      floating: { x: 0, y: 0, ...o(l) }
    }),
    getClippingRect: () => e.viewport,
    getDimensions: (a) => a === i ? { width: t.width, height: t.height } : o(a),
    getOffsetParent: () => null,
    isElement: () => !1,
    getDocumentElement: () => r.documentElement,
    getClientRects: (a) => [
      Uo(
        a === s ? { x: 0, y: 0, ...o(a) } : t
      )
    ],
    isRTL: (a) => {
      const l = r.defaultView;
      if (!l) return !1;
      try {
        return l.getComputedStyle(a).direction === "rtl";
      } catch {
        return !1;
      }
    },
    getScale: () => ({ x: 1, y: 1 }),
    convertOffsetParentRelativeRectToViewportRelativeRect: ({ rect: a }) => a
  };
}
function Zr({
  open: e,
  anchor: t,
  panelRef: n,
  contentRef: r,
  layer: i,
  placement: s = "bottom-start",
  gap: o = 4,
  padding: a = 8,
  maxHeight: l,
  minHeight: f = 32,
  refreshKey: p,
  anchorElement: d,
  onPosition: u
}) {
  const m = D(t);
  m.current = t;
  const g = D(d);
  g.current = d;
  const w = D(u);
  w.current = u;
  const x = typeof t == "function" ? null : t, k = D(null), v = D(null), N = D(null);
  ui(() => {
    if (!e) return;
    const M = n.current, V = (i == null ? void 0 : i.ownerDocument) ?? (M == null ? void 0 : M.ownerDocument) ?? (typeof document < "u" ? document : null), O = (V == null ? void 0 : V.defaultView) ?? null;
    if (!V || !O || !(i ?? Xt(V))) return;
    let ie = 0, y = !1, A = 0, E = /* @__PURE__ */ new Set(), T = null;
    const P = (U) => typeof O.requestAnimationFrame == "function" ? O.requestAnimationFrame(U) : O.setTimeout(() => U(Date.now()), 16), W = (U) => {
      typeof O.cancelAnimationFrame == "function" ? O.cancelAnimationFrame(U) : O.clearTimeout(U);
    }, _ = () => {
      if (y) return;
      const U = n.current;
      if (!U || !U.isConnected) return;
      const S = (r == null ? void 0 : r.current) ?? U, ke = U.ownerDocument, oe = i && i.ownerDocument === ke ? i : Xt(ke);
      if (!oe || !oe.isConnected) return;
      const re = zc(m.current, ke);
      if (!re) return;
      const j = qr(oe), $e = j.viewport, Ae = Lr(re, j.origin, j.scale);
      if (!uo(Ae) || !uo($e)) return;
      const Le = l ?? Number.POSITIVE_INFINITY, de = Math.min(f, Le), De = Math.max(0, U.offsetHeight - S.offsetHeight), Z = Math.max(de, Math.ceil(S.scrollHeight + De)), ye = Math.min(Z, Le);
      let Te = ye, Me = !0;
      const Re = Xo(m.current), J = Re && Re.ownerDocument === ke ? Re : void 0, ze = {
        getBoundingClientRect: () => Uo(Ae),
        contextElement: J
      }, se = Qo(j, Ae, {
        floatingHeight: (ve) => Me && ve === U ? ye : null
      }), Ee = ++A;
      Pr(ze, U, {
        strategy: "absolute",
        placement: s,
        platform: se,
        middleware: [
          Ir(o),
          Fr({ padding: a, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          Hr({ padding: a }),
          Ao({
            padding: a,
            apply({ availableHeight: ve }) {
              Me = !1, Te = Math.max(de, Math.floor(Math.min(Le, ve))), Go(U, Te);
            }
          })
        ]
      }).then(({ x: ve, y: we, placement: be }) => {
        y || Ee !== A || n.current !== U || !Number.isFinite(ve) || !Number.isFinite(we) || w.current({
          left: Math.round(ve),
          top: Math.round(we),
          maxH: Te,
          side: Oc(be),
          ready: !0
        });
      }).catch(() => {
      });
    }, q = () => {
      y || ie || (ie = P(() => {
        ie = 0, y || _();
      }));
    }, L = $o(
      O,
      () => {
        const U = ao(m.current, g.current);
        return U && U.ownerDocument === V ? U : null;
      },
      q
    ), ee = O.ResizeObserver ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0), ne = () => {
      let U = L.sync();
      if (!T) return U;
      const S = /* @__PURE__ */ new Set(), ke = n.current;
      ke && ke.ownerDocument === V && S.add(ke);
      const oe = r == null ? void 0 : r.current;
      oe && oe.ownerDocument === V && S.add(oe);
      const re = ao(m.current, g.current);
      re && re.ownerDocument === V && S.add(re);
      for (const j of E)
        S.has(j) || (T.unobserve(j), U = !0);
      for (const j of S)
        E.has(j) || (T.observe(j), U = !0);
      return E = S, U;
    };
    ee && (T = new ee(q)), k.current = q, v.current = () => {
      ne() && q();
    };
    const Y = Gn(O, V, {
      onChange: q,
      ignoreScrollTarget: (U) => {
        var ke, oe;
        const S = U;
        return !S || typeof S.nodeType != "number" ? !1 : !!((ke = n.current) != null && ke.contains(S) || (oe = r == null ? void 0 : r.current) != null && oe.contains(S));
      }
    });
    return ne(), _(), () => {
      y = !0, A += 1, ie && W(ie), Y(), L.stop(), T == null || T.disconnect(), E = /* @__PURE__ */ new Set(), k.current === q && (k.current = null), v.current && (v.current = null);
    };
  }, [e, i, s, o, a, l, f, n, r, x]), ui(() => {
    var M;
    (M = v.current) == null || M.call(v);
  }), ui(() => {
    var M, V;
    if (!e) {
      N.current = null;
      return;
    }
    if (N.current !== !0) {
      N.current = !0;
      return;
    }
    (M = v.current) == null || M.call(v), (V = k.current) == null || V.call(k);
  }, [p, e]);
}
const _c = /* @__PURE__ */ new Set([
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
]), Vc = 8, ir = 0.01, qc = { x: 0, y: 0, width: 0, height: 0 }, Br = {
  viewport: qc,
  keyboardInset: 0,
  editableActive: !1
};
function Wc(e) {
  if (!e) return !1;
  const t = e;
  return t.tagName === "TEXTAREA" ? !t.readOnly && !t.disabled : t.tagName === "INPUT" ? !t.readOnly && !t.disabled && !_c.has((t.type || "text").toLowerCase()) : t.isContentEditable === !0;
}
function jc(e, t) {
  return e.editableActive === t.editableActive && Math.abs(e.keyboardInset - t.keyboardInset) < ir && Math.abs(e.viewport.x - t.viewport.x) < ir && Math.abs(e.viewport.y - t.viewport.y) < ir && Math.abs(e.viewport.width - t.viewport.width) < ir && Math.abs(e.viewport.height - t.viewport.height) < ir;
}
function Zo(e) {
  return e.nodeType === 9 ? e : e.ownerDocument ?? null;
}
function Yc(e) {
  return e.body ?? e.documentElement ?? null;
}
function Gc(e) {
  var f;
  const t = Zo(e), n = (t == null ? void 0 : t.defaultView) ?? null;
  if (!t || !n) return Br;
  const r = Yc(t), i = r ? qr(r) : null, s = i ? {
    x: i.origin.x + i.viewport.x * i.scale.x,
    y: i.origin.y + i.viewport.y * i.scale.y,
    width: i.viewport.width * i.scale.x,
    height: i.viewport.height * i.scale.y
  } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight }, o = ((f = n.visualViewport) == null ? void 0 : f.scale) ?? 1, a = n.innerHeight, l = o > 1.001 || !Number.isFinite(a) ? 0 : Math.max(0, a - s.height);
  return {
    viewport: s,
    keyboardInset: l,
    editableActive: Wc(t.activeElement)
  };
}
function Xc(e) {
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
function Jo(e, t, n = Vc) {
  if (!e || !e.isConnected || t.width <= 0 || t.height <= 0) return;
  const r = e.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return;
  const i = t.y + n, s = t.y + t.height - n;
  if (s <= i || r.top >= i && r.bottom <= s) return;
  const o = r.top - i, a = r.bottom - s, l = s - i;
  let f = 0;
  if (r.height > l ? f = Math.abs(o) <= Math.abs(a) ? o : a : a > 0 ? f = a : o < 0 && (f = o), Math.abs(f) < 1) return;
  const p = Xc(e);
  p && p.scrollBy({ top: f });
}
function Uc(e) {
  const t = Zo(e), n = (t == null ? void 0 : t.defaultView) ?? null;
  let r = Br;
  const i = /* @__PURE__ */ new Set();
  let s = null, o = null, a = !1;
  const l = () => {
    if (!t || !n) return;
    const d = Gc(t);
    if (!jc(r, d)) {
      r = d;
      for (const u of [...i]) u();
    }
  }, f = () => {
    if (!(!n || o))
      if (typeof n.requestAnimationFrame == "function") {
        const d = n.requestAnimationFrame(() => {
          o = null, l();
        });
        o = () => n.cancelAnimationFrame(d);
      } else {
        const d = n.setTimeout(() => {
          o = null, l();
        }, 16);
        o = () => n.clearTimeout(d);
      }
  };
  return {
    getSnapshot: () => r,
    subscribe: (d) => (a || (a = !0, n && t && (l(), s = Gn(n, t, { onChange: f }))), i.add(d), () => {
      i.delete(d) && (i.size > 0 || !a || (a = !1, s == null || s(), s = null, o == null || o(), o = null, r = Br));
    }),
    refresh: l
  };
}
const fo = /* @__PURE__ */ new WeakMap();
function Qc(e) {
  let t = fo.get(e);
  return t || (t = Uc(e), fo.set(e, t)), t;
}
const Zc = () => () => {
}, ho = () => Br, Jc = [
  "[data-glide-overlay]",
  "[data-glide-overlay-layer]",
  "[data-glide-sheet]",
  "[data-glide-cell-rect]",
  "[data-glide-dom-cell]",
  "[data-modal-stack]",
  '[role="dialog"]',
  '[aria-modal="true"]',
  "dialog[open]"
].join(", ");
function ea(e) {
  return !e || typeof e.closest != "function" ? !1 : e.closest(Jc) !== null;
}
function vr(e = {}) {
  const t = vn(), n = e.layer ?? null, r = e.doc ?? t ?? (n == null ? void 0 : n.ownerDocument) ?? null, i = e.enabled ?? !0, s = je(() => !i || !r ? null : Qc(r), [i, r]), o = s ? s.subscribe : Zc, a = s ? s.getSnapshot : ho, l = Os(o, a, ho), f = le((p, d) => {
    s && Jo(p, s.getSnapshot().viewport, d == null ? void 0 : d.margin);
  }, [s]);
  return je(() => ({ ...l, revealElement: f }), [l, f]);
}
function ta(e, t = {}) {
  const { margin: n, ...r } = t, { viewport: i, revealElement: s } = vr(r), o = le((l) => {
    const f = l ?? e.current;
    !f || ea(f) || s(f, { margin: n });
  }, [s, e, n]), a = le(() => o(), [o]);
  return he(() => {
    const l = e.current;
    if (!l) return;
    const f = l.ownerDocument.activeElement;
    f && (f === l || l.contains(f)) && o(l);
  }, [i, o, e]), je(() => ({ reveal: o, onFocus: a }), [o, a]);
}
let On = null;
function es(e) {
  return On == null || On(), On = e, () => {
    On === e && (On = null);
  };
}
const na = 14, ra = 900, ts = 1e3;
let Bn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  Bn = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const ia = 12;
function ns(e, t) {
  const n = Date.now() - Bn.at < ts, r = Math.hypot(t.clientX - Bn.x, t.clientY - Bn.y) <= ia, i = !!Bn.target && e.contains(Bn.target);
  return kt && n && r && !i;
}
function oa() {
  const e = D(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && ns(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function An(e, t = !1) {
  const n = oa(), r = D(null), i = D(0), s = (p, d, u) => {
    let m = 0;
    const g = () => {
      p.removeEventListener("click", w, !0), p.removeEventListener("pointerdown", x, !0), m && window.clearTimeout(m);
    }, w = (k) => {
      if (Math.hypot(k.clientX - d, k.clientY - u) > 14) {
        g();
        return;
      }
      k.preventDefault(), k.stopImmediatePropagation(), g();
    }, x = () => g();
    p.addEventListener("click", w, !0), p.addEventListener("pointerdown", x, !0), m = window.setTimeout(g, 600);
  }, o = (p) => {
    !kt || t || p.pointerType !== "touch" || (r.current = { x: p.clientX, y: p.clientY, t: Date.now(), doc: p.currentTarget.ownerDocument });
  }, a = (p) => {
    if (!kt || t || p.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(p.clientX - d.x, p.clientY - d.y) > na) {
      s(d.doc, p.clientX, p.clientY);
      return;
    }
    if (Date.now() - d.t > ra) return;
    i.current = Date.now();
    const u = p.currentTarget;
    e(), u.click(), s(d.doc, p.clientX, p.clientY);
  }, l = () => {
    r.current = null;
  }, f = () => Date.now() - i.current < ts;
  return {
    onPointerDown: o,
    onPointerUp: a,
    onPointerCancel: l,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: f
  };
}
function Bt({
  type: e = "button",
  disabled: t,
  onClick: n,
  onPointerDown: r,
  onPointerUp: i,
  onPointerCancel: s,
  children: o,
  ...a
}) {
  const l = An(() => {
  }, !!t);
  return /* @__PURE__ */ h(
    "button",
    {
      ...a,
      type: e,
      disabled: t,
      onPointerDown: (f) => {
        l.onPointerDown(f), r == null || r(f);
      },
      onPointerUp: (f) => {
        l.onPointerUp(f), i == null || i(f);
      },
      onPointerCancel: (f) => {
        l.onPointerCancel(), s == null || s(f);
      },
      onClick: (f) => {
        if (l.onClick(f), l.takeGhost()) {
          f.preventDefault();
          return;
        }
        n == null || n(f);
      },
      children: o
    }
  );
}
function sa(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function $r(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function ca(e) {
  return e ? {
    left: $r(e, "--ui-safe-area-left"),
    right: $r(e, "--ui-safe-area-right"),
    top: $r(e, "--ui-safe-area-top"),
    bottom: $r(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function aa(e, t, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, s = Math.max(e.x, i.x), o = Math.max(e.y, i.y), a = Math.min(e.x + e.width, i.x + i.width), l = Math.min(e.y + e.height, i.y + i.height), f = {
    x: s,
    y: o,
    width: Math.max(0, a - s),
    height: Math.max(0, l - o)
  };
  return { visual: e, layout: t, safe: n, usable: f, scale: r > 0 ? r : 1 };
}
function jn(e) {
  var s;
  const t = sa(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = ca(e.document), i = typeof ((s = e.visualViewport) == null ? void 0 : s.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return aa(t, n, r, i);
}
function rs(e) {
  const t = (a) => Math.round(a), n = (a) => Math.round(a * 100) / 100, { visual: r, layout: i, safe: s, usable: o } = e;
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
const cr = /* @__PURE__ */ new WeakMap();
function la(e, t) {
  const n = cr.get(e);
  if (!n) return;
  n.raf = 0;
  const r = jn(e), i = rs(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const s of [...t]) s(r);
  }
}
function ua(e) {
  const t = /* @__PURE__ */ new Set(), n = jn(e), r = {
    refs: 0,
    callbacks: t,
    lastKey: rs(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const a = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = a(() => la(e, t));
  }, s = e.visualViewport, o = e.document;
  return s == null || s.addEventListener("resize", i), s == null || s.addEventListener("scroll", i), e.addEventListener("resize", i), e.addEventListener("orientationchange", i), e.addEventListener("pageshow", i), o == null || o.addEventListener("focusin", i, !0), o == null || o.addEventListener("focusout", i, !0), r.cleanup = () => {
    s == null || s.removeEventListener("resize", i), s == null || s.removeEventListener("scroll", i), e.removeEventListener("resize", i), e.removeEventListener("orientationchange", i), e.removeEventListener("pageshow", i), o == null || o.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("focusout", i, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, cr.set(e, r), r;
}
function da(e, t) {
  let n = cr.get(e);
  return n || (n = ua(e)), n.refs += 1, n.callbacks.add(t), t(jn(e)), () => {
    const r = cr.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), cr.delete(e)));
  };
}
const fa = 384;
function Ni({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: s = 4,
  padding: o = 8,
  maxHeight: a,
  minHeight: l = 32,
  onPosition: f
}) {
  const p = Fo(), d = D(p);
  d.current = p;
  const u = D(f);
  u.current = f;
  const m = D(null);
  Ve(() => {
    if (!n) return;
    let g = 0, w = !1;
    const x = () => {
      g || (g = requestAnimationFrame(k));
    }, k = () => {
      if (g = 0, w) return;
      const E = d.current, T = e.current, P = t.current;
      if (!E || !T || !P || !P.isConnected || P.ownerDocument !== E.document || T.ownerDocument !== E.document) return;
      const W = (r == null ? void 0 : r.current) ?? P, _ = jn(E).usable, q = a ?? Number.POSITIVE_INFINITY, L = Math.min(l, q), ee = Math.max(0, P.offsetHeight - W.offsetHeight), ne = Math.max(L, Math.ceil(W.scrollHeight + ee)), Y = Math.min(ne, q);
      let U = Y, S = !0;
      const ke = {
        ...no,
        getElementRects: async (j) => {
          const $e = await no.getElementRects(j);
          return S ? { ...$e, floating: { ...$e.floating, height: Y } } : $e;
        }
      }, oe = i == null ? void 0 : i.current;
      Pr(oe ? {
        getBoundingClientRect: () => ({
          left: oe.left,
          top: oe.top,
          width: oe.width,
          height: oe.height,
          right: oe.left + oe.width,
          bottom: oe.top + oe.height,
          x: oe.left,
          y: oe.top,
          toJSON: () => {
          }
        })
      } : T, P, {
        strategy: "fixed",
        placement: "bottom-start",
        platform: ke,
        middleware: [
          Ir(s),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Fr({ boundary: _, padding: o, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          Hr({ boundary: _, padding: o }),
          Ao({
            boundary: _,
            padding: o,
            apply({ availableHeight: j }) {
              S = !1, U = Math.max(L, Math.floor(Math.min(q, j))), Go(P, U);
            }
          })
        ]
      }).then(({ x: j, y: $e, placement: Ae }) => {
        w || t.current !== P || !Number.isFinite(j) || !Number.isFinite($e) || u.current({
          top: Math.round($e),
          left: Math.round(j),
          maxH: U,
          side: Ae.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    k();
    const v = d.current, N = (v == null ? void 0 : v.document) ?? null, M = (E) => {
      const T = E ?? (v ? jn(v) : null);
      T && T.scale > 1 || x();
    }, V = (E) => {
      var P, W;
      const T = E.target;
      T && ((P = t.current) != null && P.contains(T) || (W = r == null ? void 0 : r.current) != null && W.contains(T)) || x();
    }, O = v ? da(v, M) : () => {
    };
    N == null || N.addEventListener("scroll", V, { capture: !0, passive: !0 });
    const ce = v ? $o(v, () => {
      var P;
      const E = e.current, T = (P = d.current) == null ? void 0 : P.document;
      return E && T && E.ownerDocument === T ? E : null;
    }, x) : null;
    let ie = null, y = /* @__PURE__ */ new Set();
    const A = () => {
      var L;
      let E = (ce == null ? void 0 : ce.sync()) ?? !1;
      if (!ie) return E;
      const T = (L = d.current) == null ? void 0 : L.document;
      if (!T) return E;
      const P = /* @__PURE__ */ new Set(), W = e.current;
      W && W.ownerDocument === T && P.add(W);
      const _ = t.current;
      _ && _.ownerDocument === T && P.add(_);
      const q = r == null ? void 0 : r.current;
      q && q.ownerDocument === T && P.add(q);
      for (const ee of y)
        P.has(ee) || (ie.unobserve(ee), E = !0);
      for (const ee of P)
        y.has(ee) || (ie.observe(ee), E = !0);
      return y = P, E;
    };
    return typeof ResizeObserver < "u" && (ie = new ResizeObserver(() => x())), m.current = () => {
      A() && x();
    }, A(), () => {
      w = !0, g && cancelAnimationFrame(g), O(), N == null || N.removeEventListener("scroll", V, { capture: !0 }), ce == null || ce.stop(), ie == null || ie.disconnect(), y = /* @__PURE__ */ new Set(), m.current && (m.current = null);
    };
  }, [n, e, t, r, i, s, o, a, l]), Ve(() => {
    var g;
    (g = m.current) == null || g.call(m);
  });
}
const is = Qt(null);
function os(e, t) {
  const n = e.mode ?? (t == null ? void 0 : t.mode) ?? "dark", r = e.surface ?? (t == null ? void 0 : t.surface) ?? "neutral", i = e.context ?? (t == null ? void 0 : t.context) ?? "surface", s = e.accent ?? (t == null ? void 0 : t.identityAccent) ?? "zinc", o = e.accent !== void 0 && e.surface === void 0 && e.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || o ? s : "zinc", identityAccent: s, surface: r, context: i };
}
function ss({ theme: e, children: t }) {
  return /* @__PURE__ */ h(is.Provider, { value: e, children: t });
}
function vu({ mode: e, accent: t, surface: n, context: r, children: i }) {
  const s = fn();
  return /* @__PURE__ */ h(ss, { theme: os({ mode: e, accent: t, surface: n, context: r }, s), children: i });
}
function bu({ mode: e, accent: t, surface: n, context: r, children: i, className: s, style: o }) {
  const a = fn(), l = os({ mode: e, accent: t, surface: n, context: r }, a);
  return /* @__PURE__ */ h(ss, { theme: l, children: /* @__PURE__ */ h(
    "div",
    {
      "data-mode": l.mode,
      "data-accent": l.accent,
      "data-surface": l.surface,
      "data-context": l.context,
      className: s,
      style: o,
      children: i
    }
  ) });
}
function fn() {
  return Ut(is);
}
function ha(e, t = "dark") {
  return e ? e.context === "surface" ? e.mode : e.mode === "light" ? "light" : e.accent === "emerald" ? "emerald" : e.accent === "blue" ? "blue" : "dark" : t;
}
function cs(e, t) {
  if (e)
    return (e === "light" || e === "dark") && t ? {
      theme: e,
      attrs: { "data-theme": e, "data-mode": e, "data-accent": t.accent }
    } : { theme: e, attrs: { "data-theme": e } };
  if (!t) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (t.context === "chrome") {
    const n = ha(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function wu(e, t = "light") {
  return (e == null ? void 0 : e.mode) ?? t;
}
function ga(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function ma(e) {
  const n = e.getBoundingClientRect().top + e.clientTop;
  return { top: n, bottom: n + e.clientHeight };
}
function pa(e, t, n, r) {
  let i = t;
  const s = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const o of s) {
    if (o === r || o.contains(r) || r.contains(o) || getComputedStyle(o).position !== "sticky") continue;
    const a = o.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= t + 1 && a.bottom > t && (i = Math.max(i, Math.min(a.bottom, n)));
  }
  return i;
}
function ya(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function va(e) {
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
function $n(e, t = "nearest", n) {
  var x;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((x = r.visualViewport) == null ? void 0 : x.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? va(e);
  if (!i || !i.contains(e)) return;
  const s = ma(i), o = ya(e, i), a = () => o ? s.top : pa(i, s.top, s.bottom, e);
  if (t === "center") {
    const k = e.getBoundingClientRect();
    i.scrollTop += k.top + k.height / 2 - (s.top + (s.bottom - s.top) / 2);
    for (let v = 0; v < 3; v++) {
      const N = e.getBoundingClientRect(), M = a();
      if (N.top < M - 0.5) i.scrollTop -= M - N.top;
      else if (N.bottom > s.bottom + 0.5) i.scrollTop += N.bottom - s.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(e), f = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, p = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, d = () => ({ r: e.getBoundingClientRect(), occluded: a() }), { r: u, occluded: m } = d(), g = !!o && u.top <= s.top + 1 && u.bottom > s.top;
  let w = 0;
  if (!g && u.top - f < m)
    w = u.top - (m + f);
  else if (u.bottom + p > s.bottom) {
    w = u.bottom + p - s.bottom;
    const k = u.height + f + p <= s.bottom - m, v = m + (k ? f : 0);
    u.top - w < v && (w = u.top - v);
  }
  if (w !== 0) {
    i.scrollTop += w;
    for (let k = 0; k < 2; k++) {
      const v = d();
      if (!(!!o && v.r.top <= s.top + 1 && v.r.bottom > s.top) && v.r.top < v.occluded - 0.5)
        i.scrollTop += v.r.top - v.occluded;
      else break;
    }
  }
}
function as({
  open: e,
  row: t,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const s = D(!1), o = D(!1), a = D(!1), l = D({ row: t, scroller: r, block: n });
  l.current = { row: t, scroller: r, block: n };
  const f = le(() => {
    s.current = !0;
  }, []);
  return Ve(() => {
    if (!e) {
      o.current = !1, a.current = !1, s.current = !1;
      return;
    }
    if (o.current) return;
    o.current = !0;
    const { row: p, scroller: d, block: u } = l.current, m = p();
    m && ($n(m, u, (d == null ? void 0 : d()) ?? null), a.current = !0);
  }, [e]), he(() => {
    if (!e || i !== !0 || !a.current) return;
    const p = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, s.current)) return;
      const { row: d, scroller: u } = l.current;
      $n(d(), "nearest", (u == null ? void 0 : u()) ?? null);
    });
    return () => cancelAnimationFrame(p);
  }, [e, i]), { engagedRef: s, engage: f };
}
const ls = "[data-sticky-header]";
function ba(e) {
  const t = e.querySelectorAll(ls);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let s = null;
  for (const o of t) {
    const a = getComputedStyle(o), l = r + (parseFloat(a.top) || 0), f = o.getBoundingClientRect();
    i && a.position === "sticky" && f.width > 0 && f.height > 0 && f.top <= l + 1 ? (s && s.removeAttribute("data-stuck"), s = o) : o.removeAttribute("data-stuck");
  }
  s && s.setAttribute("data-stuck", "");
}
function $i(e) {
  const t = () => ba(e);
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
    for (const o of e.querySelectorAll(`${ls}[data-stuck]`))
      o.removeAttribute("data-stuck");
  };
}
const wa = [];
function Ht(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((o, a) => n.set(o, a));
  const r = [], i = [], s = /* @__PURE__ */ new Set();
  for (const o of e)
    s.has(o) || (s.add(o), n.has(o) ? r.push(o) : i.push(o));
  return r.sort((o, a) => n.get(o) - n.get(a)), [...r, ...i];
}
function pn(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function xa(e, t, n, r = {}) {
  var s;
  const i = Ht(e, n);
  return (s = r.disabledIds) != null && s.includes(t) ? i : i.includes(t) ? i.filter((o) => o !== t) : r.max !== void 0 && i.length >= r.max ? i : Ht([...i, t], n);
}
function go(e, t, n, r, i = {}) {
  const s = Ht(e, r), o = new Set(t);
  if (!n) return s.filter((d) => !o.has(d));
  const a = new Set(r), l = new Set(i.disabledIds ?? []), f = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - s.length), p = Ht([...o], r).filter((d) => a.has(d) && !s.includes(d) && !l.has(d)).slice(0, f);
  return p.length === 0 ? s : Ht([...s, ...p], r);
}
function mo(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((i, s) => i + (n.has(s) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function ka(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), i = new Set(n);
  return e.reduce((s, o) => s + (r.has(o) && !i.has(o) ? 1 : 0), 0);
}
function us(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: s,
    disabledIds: o,
    indicator: a = "box",
    onChange: l,
    onCommit: f,
    onToggle: p,
    onDraftChange: d
  } = e, [u, m] = ge(() => Ht(n, r)), g = je(() => new Set(o ?? []), [o]), w = je(() => new Set(u), [u]), x = s !== void 0 && u.length >= s, k = !pn(u, n), v = le((A) => {
    if (g.has(A)) return;
    const E = w.has(A), T = xa(u, A, r, { max: s, disabledIds: o });
    pn(T, u) || (m(T), d == null || d(T), p == null || p(A, !E));
  }, [u, w, g, r, s, o, p, d]), N = le((A) => {
    const E = A.filter((W) => !g.has(W)), T = mo(u, E), P = go(u, E, T !== "all", r, { max: s, disabledIds: o });
    pn(P, u) || (m(P), d == null || d(P));
  }, [u, g, r, s, o, d]), M = le((A, E = i ?? r) => {
    const T = go(u, E, A, r, { max: s, disabledIds: o });
    pn(T, u) || (m(T), d == null || d(T));
  }, [u, i, r, s, o, d]), V = le(() => {
    u.length !== 0 && (m([]), d == null || d([]));
  }, [u, d]), O = le((A) => {
    m(Ht(A ?? n, r));
  }, [n, r]), ce = le(() => !f || pn(u, n) ? !1 : (f(Ht(u, r)), !0), [f, u, n, r]), ie = le(() => !l || pn(u, n) ? !1 : (l(Ht(u, r)), !0), [l, u, n, r]), y = le((A) => mo(u, A), [u]);
  return {
    mode: t,
    indicator: a,
    draft: u,
    count: u.length,
    max: s,
    atMax: x,
    dirty: k,
    hiddenCount: ka(u, r, i),
    isSelected: (A) => w.has(A),
    isDisabled: (A) => g.has(A),
    canToggle: (A) => !g.has(A) && (w.has(A) || !x),
    toggle: v,
    toggleGroup: N,
    setAll: M,
    clear: V,
    reset: O,
    commit: ce,
    flush: ie,
    cancel: O,
    groupState: y
  };
}
const ds = Qt(null), Sa = () => Ut(ds), fs = wa;
function hs({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ h(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ X("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ X("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ h("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function xu({ checked: e, onChange: t, disabled: n = !1, label: r, id: i, className: s = "", labelClassName: o = "", theme: a, variant: l = "pill", tone: f = "accent", block: p = !1 }) {
  const d = l !== "plain", { check: u } = Xr(), m = u.checkboxBox, g = u.mark, w = u.labelFs, x = u.pillPadX, k = u.pillPadY, v = u.gap;
  return /* @__PURE__ */ X(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${f === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${s}`,
      style: { display: p ? "flex" : "inline-flex", alignItems: "center", gap: v, padding: d ? `${k}px ${x}px` : void 0 },
      onClick: (M) => M.stopPropagation(),
      ...a ? { "data-theme": a } : {},
      children: [
        /* @__PURE__ */ h(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: e,
            disabled: n,
            onChange: (M) => t(M.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ h(hs, { checked: e, size: m, tone: f }) : /* @__PURE__ */ h("span", { className: "ui-checkbox-box", style: { width: m, height: m }, "aria-hidden": !0, children: e && /* @__PURE__ */ h("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: g, height: g }, "aria-hidden": !0, children: /* @__PURE__ */ h("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ h("span", { className: `ui-checkbox-label ${o}`, style: { fontSize: w }, children: r })
      ]
    }
  );
}
const po = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Ea = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Ta = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Ca = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Da = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Na = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", $a = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function Aa(e) {
  if (!_t.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Ma({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: s, roll: o = "up", coarseReveal: a = !1, children: l }) {
  const f = !!e, p = a && kt, d = p ? " delay-200" : "", u = p ? Da : Ea, m = p ? Na : Ta, g = p ? $a : Ca, w = f && !n, x = !!t, k = r || !x, v = !w || x && !r, N = Aa(e), [M, V] = ge({ sig: N, node: e }), [O, ce] = ge(null);
  N !== M.sig && (V({ sig: N, node: e }), ce(M.node)), he(() => {
    if (O == null) return;
    const y = window.setTimeout(() => ce(null), 200);
    return () => window.clearTimeout(y);
  }, [O]);
  const ie = O == null ? e : /* @__PURE__ */ X("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ h("span", { "aria-hidden": !0, className: `ui-icon-roll-out${o === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: O }, `out:${M.sig}`),
    /* @__PURE__ */ h("span", { className: `ui-icon-roll-in${o === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${N}`)
  ] });
  return f ? /* @__PURE__ */ X(lt, { children: [
    w ? /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: `grid min-w-0 ${po}${d} ${v ? `grid-cols-[1fr] ${m}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ h("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: ie }) }) : /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: ie }),
    /* @__PURE__ */ h("span", { "data-kit-label": !0, className: `grid min-w-0 ${po}${d} ${k ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${u}`}`, children: /* @__PURE__ */ h("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ h(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${k ? "opacity-100" : `opacity-0 ${g}`} ${w ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${p ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${k ? "pl-0!" : ""}` : ""}`,
        style: w ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: s ? /* @__PURE__ */ X("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ h("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: s }),
          /* @__PURE__ */ h("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ h(lt, { children: l });
}
const ku = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function dr({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: s = !1,
  size: o = "default",
  revealOnHover: a = !1,
  keepLabelOnActive: l = !1,
  reserveLabel: f,
  iconRoll: p = "up",
  icon: d,
  collapse: u = !1,
  iconWithLabel: m = !0,
  touchReveal: g = !0,
  className: w = "",
  type: x = "button",
  children: k,
  onClick: v,
  onPointerDown: N,
  onPointerUp: M,
  onPointerCancel: V,
  disabled: O,
  ...ce
}) {
  const ie = fn(), y = t ?? (ie == null ? void 0 : ie.mode) ?? "light", A = n ?? ga(ie), E = Kt(), { button: T } = E, P = (be) => ({
    padding: `${be.py}px ${be.px}px`,
    fontSize: be.fs
  }), W = P(T.subtle), _ = P(T.primary), q = P(T.tab), L = "", ee = "", ne = `${a ? "ui-reveal " : ""}ui-press ui-focus-fill inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, Y = "rounded", U = "rounded-[var(--ui-radius-btn)]", S = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900 focus-visible:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200 focus-visible:text-zinc-200"
    }
  }, ke = {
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
  }, oe = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 focus-visible:text-zinc-200 focus-visible:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, re = {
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
  }, j = { base: `${ee} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] focus-visible:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] focus-visible:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, $e = {
    light: {
      subtle: { base: `${L} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${ee} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: j,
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
      primary: { base: `${ee} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: j,
      outline: {
        base: `${L} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${L} text-red-400 hover:bg-rose-950/40 focus-visible:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ae = ce["data-state"] === "open", Le = $e[y][e], de = e === "primary" || e === "solid" ? _ : e.startsWith("tab") ? q : W, De = T.minimal, Z = {
    padding: `${De.py}px ${De.px}px`,
    fontSize: De.fs,
    lineHeight: `${De.lineHeight}px`,
    border: "1px solid transparent"
  }, ye = T.gap, Te = T.iconOnly, Me = A === "emerald" ? "emerald" : A ? "blue" : null, Re = n === "emerald" ? "emerald" : n ? "blue" : (ie == null ? void 0 : ie.identityAccent) ?? "zinc", J = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", ze = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let se;
  if (e === "tab") {
    const be = S[y];
    se = `${Y} ${r ? Me ? ke[Me].active : be.active : Me ? ke[Me][y === "light" ? "inactiveLight" : "inactiveDark"] : be.inactive}`;
  } else if (e === "tab-header") {
    const be = Me ? r ? re[Me].active : re[Me].inactive : r ? oe.active : oe.inactive;
    se = `${Y} ${be} ${Ae ? Me ? re[Me].open : oe.open : ""}`;
  } else
    se = `${U} ${Le.base} ${Ae ? Le.open : ""}`, r && (se = `${se} ${i === "neutral" ? J : ze[i]}`);
  const Ee = !!d && !s, ve = s ? { width: Te, height: Te, padding: 0, gap: 0 } : o === "minimal" ? { ...Z, gap: Ee ? 0 : ye } : { ...de, gap: Ee ? 0 : ye }, we = An(() => {
  }, O);
  return /* @__PURE__ */ h(
    "button",
    {
      type: x,
      "data-mode": y,
      "data-accent": ie == null ? void 0 : ie.accent,
      "data-surface": ie == null ? void 0 : ie.surface,
      "data-identity-accent": Re,
      className: `${ne} ${s ? "justify-center" : ""} ${Ee ? "group" : ""} ${se} ${w}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: ve,
      disabled: O,
      onPointerDown: (be) => {
        we.onPointerDown(be), N == null || N(be);
      },
      onPointerUp: (be) => {
        we.onPointerUp(be), M == null || M(be);
      },
      onPointerCancel: (be) => {
        we.onPointerCancel(), V == null || V(be);
      },
      onClick: (be) => v == null ? void 0 : v(be),
      ...ce,
      children: s ? k : /* @__PURE__ */ h(
        Ma,
        {
          icon: d,
          collapse: u,
          iconWithLabel: m,
          coarseReveal: g,
          active: r && (e.startsWith("tab") || l),
          gap: ye,
          reserve: f,
          roll: p,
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
  className: s = ""
}) {
  const { check: o } = Xr(), a = i ?? o.selectionCheck;
  return r === "check" ? /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ h(_s, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ h(Wr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ h(hs, { checked: e, indeterminate: t, size: a })
    }
  );
}
function gs({
  count: e,
  max: t,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: s = !0,
  theme: o,
  className: a = ""
}) {
  const { check: l } = Kt(), f = l.selectionFooterPadX, p = l.selectionFooterPadY, d = l.selectionFooterFs, u = o === "light" ? "light" : "dark", m = o === "emerald" ? "emerald" : o === "blue" ? !0 : void 0, g = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ X(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${a}`,
      style: {
        padding: `${p}px ${f}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ X(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              g,
              n > 0 && /* @__PURE__ */ X("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        s && /* @__PURE__ */ h(
          dr,
          {
            variant: "subtle",
            size: "minimal",
            theme: u,
            cloud: m,
            onMouseDown: (w) => w.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ h(
          dr,
          {
            variant: "primary",
            size: "minimal",
            theme: u,
            cloud: m,
            onMouseDown: (w) => w.preventDefault(),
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
function nn(e) {
  return !!e.isComposing || e.keyCode === 229;
}
function di(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function ms(e) {
  return e.pointerType !== "touch";
}
class La {
  constructor() {
    Nr(this, "coords", /* @__PURE__ */ new Map());
    Nr(this, "seed", null);
    Nr(this, "decisions", /* @__PURE__ */ new WeakMap());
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
    if (!ms(t)) return !1;
    const n = di(t), r = { x: t.clientX, y: t.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
    return s !== 0 || o !== 0;
  }
}
const Yn = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakMap();
function Ra(e) {
  const t = new La(), n = Ai.get(e);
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
function Pa(e) {
  const t = Yn.get(e);
  if (t)
    return t.refs += 1, t;
  const n = Ra(e);
  return Yn.set(e, n), n;
}
function Ia(e) {
  const t = Yn.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), Yn.delete(e), Ai.delete(e)));
}
function ps(e, t) {
  if (!e) return;
  const n = {
    x: t.clientX,
    y: t.clientY,
    ...typeof t.pointerId == "number" ? { pointerId: t.pointerId } : {}
  };
  Ai.set(e, n);
  const r = Yn.get(e);
  r && r.guard.seedAt(n);
}
function Jr(e, t) {
  he(() => {
    if (e)
      return Pa(e), () => Ia(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  he(() => {
    !e || n === void 0 || r === void 0 || ps(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function ei(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !ms(t)) return !1;
  const i = Yn.get(r);
  if (i) return i.guard.acceptsMove(e);
  const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
  return s !== 0 || o !== 0;
}
function Fa(e) {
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
function Ha(e) {
  const t = Fa(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, i = r + t.clientHeight, s = e.getBoundingClientRect();
  return s.top < r - 0.5 || s.bottom > i + 0.5;
}
function Mi(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && Ha(n) && e.preventDefault();
}
const Ka = 100;
let qn = null;
function za(e) {
  qn && qn !== e && qn(), qn = e;
}
function yo(e) {
  qn === e && (qn = null);
}
function Oa(e, t) {
  if (!t || !_t.isValidElement(e)) return {};
  const n = e.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((o) => typeof o == "string" && o.trim().length > 0) : !1) return {};
  const s = t.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return s ? { "aria-label": s } : {};
}
const vo = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, Ba = ({
  content: e,
  children: t,
  placement: n = "top"
}) => {
  const r = Gr(), i = dn(10, 12, r), s = dn(6, 6, r), o = dn(10, 12, r), a = { padding: `${s}px ${i}px`, fontSize: o }, l = Un(), f = vn(), d = Qn() === "next", [u, m] = ge(!1), g = u && d && f ? Xt(f) : null, w = fn(), x = wi(), [k, v] = ge(null), [N, M] = ge(!1), V = D(null), O = D(null), ce = D(null), ie = D(null), y = D(!1), A = D(!1);
  he(() => {
    M(!0);
  }, []);
  const E = () => {
    ie.current && (clearTimeout(ie.current), ie.current = null);
  }, T = D(null);
  T.current || (T.current = () => {
    E(), y.current = !1, A.current = !1, m(!1), v(null), yo(T.current);
  });
  const P = T.current, W = () => {
    E(), m(!0), za(P);
  }, _ = () => {
    E(), ie.current = setTimeout(() => {
      ie.current = null, !y.current && !A.current && P();
    }, Ka);
  };
  he(() => () => {
    ie.current && clearTimeout(ie.current), yo(P);
  }, [P]), he(() => {
    if (d) return;
    const S = V.current, ke = O.current, oe = ce.current;
    if (!u || !S || !ke || !oe) return;
    let re = 0;
    const j = Us(S, ke, () => {
      const $e = ++re;
      Pr(S, ke, {
        strategy: "fixed",
        placement: n,
        middleware: [
          Ir(8),
          Fr({ padding: 8, fallbackPlacements: [vo[n]] }),
          Hr({ padding: 8 }),
          ro({ element: oe, padding: 4 })
        ]
      }).then(({ x: Ae, y: Le, placement: de, middlewareData: De }) => {
        var ye, Te;
        if ($e !== re) return;
        const Z = de.split("-")[0];
        v({ x: Ae, y: Le, side: Z, arrowX: (ye = De.arrow) == null ? void 0 : ye.x, arrowY: (Te = De.arrow) == null ? void 0 : Te.y });
      });
    });
    return () => {
      re++, j();
    };
  }, [u, N, l, n, d]), he(() => {
    if (!d) return;
    const S = V.current, ke = O.current, oe = ce.current;
    if (!u || !S || !ke || !oe) return;
    const re = S.ownerDocument, j = re.defaultView;
    if (!j) return;
    const $e = Xt(re);
    if (!$e || !$e.isConnected) return;
    let Ae = !1, Le = 0, de = 0;
    const De = (ze) => typeof j.requestAnimationFrame == "function" ? j.requestAnimationFrame(ze) : j.setTimeout(() => ze(Date.now()), 16), Z = (ze) => {
      typeof j.cancelAnimationFrame == "function" ? j.cancelAnimationFrame(ze) : j.clearTimeout(ze);
    }, ye = () => {
      if (Ae || !ke.isConnected) return;
      const ze = qr($e), se = S.getBoundingClientRect(), Ee = Lr(
        { left: se.left, top: se.top, width: se.width, height: se.height },
        ze.origin,
        ze.scale
      );
      if (![Ee.x, Ee.y, Ee.width, Ee.height].every(Number.isFinite)) return;
      const ve = {
        getBoundingClientRect: () => ({
          x: Ee.x,
          y: Ee.y,
          left: Ee.x,
          top: Ee.y,
          right: Ee.x + Ee.width,
          bottom: Ee.y + Ee.height,
          width: Ee.width,
          height: Ee.height
        }),
        contextElement: S
      }, we = Qo(ze, Ee), be = ++de;
      Pr(ve, ke, {
        strategy: "absolute",
        placement: n,
        platform: we,
        middleware: [
          Ir(8),
          Fr({ padding: 8, fallbackPlacements: [vo[n]] }),
          Hr({ padding: 8 }),
          ro({ element: oe, padding: 4 })
        ]
      }).then(({ x: C, y: ae, placement: F, middlewareData: xe }) => {
        var z, te;
        if (Ae || be !== de || !Number.isFinite(C) || !Number.isFinite(ae)) return;
        const R = F.split("-")[0];
        v({ x: C, y: ae, side: R, arrowX: (z = xe.arrow) == null ? void 0 : z.x, arrowY: (te = xe.arrow) == null ? void 0 : te.y });
      }).catch(() => {
      });
    }, Te = () => {
      Ae || Le || (Le = De(() => {
        Le = 0, Ae || ye();
      }));
    };
    ye();
    const Me = Gn(j, re, { onChange: Te }), Re = j.ResizeObserver ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
    let J = null;
    return Re && (J = new Re(Te), J.observe(S), J.observe(ke)), () => {
      Ae = !0, de += 1, Le && Z(Le), Me(), J == null || J.disconnect();
    };
  }, [u, N, n, d]);
  const q = k ? k.side === "top" ? { top: "100%", left: k.arrowX, borderTopColor: "var(--ui-tooltip-bg)" } : k.side === "bottom" ? { bottom: "100%", left: k.arrowX, borderBottomColor: "var(--ui-tooltip-bg)" } : k.side === "left" ? { left: "100%", top: k.arrowY, borderLeftColor: "var(--ui-tooltip-bg)" } : { right: "100%", top: k.arrowY, borderRightColor: "var(--ui-tooltip-bg)" } : {};
  he(() => {
    var oe;
    if (!u) return;
    const S = ((oe = V.current) == null ? void 0 : oe.ownerDocument) ?? document, ke = (re) => {
      var $e, Ae;
      const j = re.target;
      j && (($e = V.current) != null && $e.contains(j) || (Ae = O.current) != null && Ae.contains(j) || P());
    };
    return S.addEventListener("pointerdown", ke, !0), () => S.removeEventListener("pointerdown", ke, !0);
  }, [u, P]);
  const L = Oa(t, e), ee = _t.isValidElement(t) ? t.props : null, ne = e && Object.keys(L).length === 0 && !(ee != null && ee["aria-describedby"]) ? { "aria-describedby": x } : {}, Y = _t.isValidElement(t) ? _t.cloneElement(t, { ...L, ...ne }) : t, U = /* @__PURE__ */ X(
    "div",
    {
      ref: O,
      id: x,
      role: "tooltip",
      hidden: !u,
      "data-mode": "dark",
      "data-accent": w == null ? void 0 : w.accent,
      className: `ui-tooltip ${d ? "absolute" : "fixed"} rounded shadow-xl leading-relaxed border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none`,
      style: d ? {
        ...a,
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
        ...a,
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
• `).map((S, ke) => /* @__PURE__ */ h("div", { className: ke > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: S }, ke)),
        /* @__PURE__ */ h("div", { ref: ce, className: "absolute border-4 border-transparent", style: q })
      ]
    }
  );
  return /* @__PURE__ */ X(
    "div",
    {
      ref: V,
      className: "inline-flex",
      onMouseEnter: () => {
        y.current = !0, W();
      },
      onMouseLeave: () => {
        y.current = !1, A.current = !1, _();
      },
      onFocusCapture: (S) => {
        S.target !== S.currentTarget && (A.current = !0, W());
      },
      onBlurCapture: (S) => {
        S.relatedTarget && S.currentTarget.contains(S.relatedTarget) || (A.current = !1, _());
      },
      onKeyDown: (S) => {
        S.key !== "Escape" || S.defaultPrevented || P();
      },
      children: [
        Y,
        N && xi(
          U,
          d ? g ?? l ?? document.body : l ?? document.body
        )
      ]
    }
  );
}, Li = Qt("dark"), ys = () => Ut(Li), Ri = Qt({ "data-theme": "dark" }), _a = () => Ut(Ri);
function br() {
  const { menu: e } = Kt();
  return {
    padding: `${e.row.py}px ${e.row.px}px`,
    fontSize: `${e.row.fs}px`,
    lineHeight: `${e.row.lineHeight}px`
  };
}
function Va() {
  const { menu: e } = Kt();
  return {
    paddingLeft: `${e.row.px + e.indent}px`
  };
}
function vs() {
  const { menu: e } = Kt();
  return {
    padding: `${e.group.pyTop}px ${e.group.px}px ${e.group.pyBottom}px`,
    fontSize: `${e.group.fs}px`,
    lineHeight: `${e.group.lineHeight}px`
  };
}
function qa() {
  const { menu: e } = Kt();
  return {
    padding: `${e.header.pyTop}px ${e.header.px}px ${e.header.pyBottom}px`,
    fontSize: `${e.header.fs}px`,
    lineHeight: `${e.header.lineHeight}px`
  };
}
function Pi(e) {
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
function bs(e) {
  const t = [];
  return _t.Children.forEach(e, (n) => {
    if (typeof n == "string" || typeof n == "number")
      t.push(String(n));
    else if (_t.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && t.push(String(r));
    }
  }), t.join(" ").trim();
}
const Ii = Qt({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), ti = Qt(null), Fi = () => Ut(ti), ws = Qt({ query: "", setQuery: () => {
} }), Wa = () => Ut(ws), xs = Qt(null), ja = () => Ut(xs), Ya = () => !0;
function Hi(e) {
  const t = D([]), [n, r] = ge(-1), [i, s] = ge(!1), [o, a] = ge(0), l = le((g) => (t.current = [...t.current, g], a((w) => w + 1), () => {
    t.current = t.current.filter((w) => w !== g), a((w) => w + 1);
  }), []), f = D(-1), p = D(!1), d = le((g, w) => {
    const x = w === "pointer";
    f.current === g && p.current === x || (f.current = g, p.current = x, r(g), s(x));
  }, []), u = le(() => {
    p.current && (p.current = !1, f.current = -1, s(!1), r(-1));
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
    register: l,
    setHighlighted: d,
    pointerLeave: u
  }), [n, i, o, l, d, u, e]);
}
function Ga(e) {
  const t = Fi(), n = D(t);
  n.current = t;
  const r = D(null);
  he(() => {
    var f, p;
    const l = { label: e.label(), activate: e.activate, group: ((f = e.group) == null ? void 0 : f.trim()) || void 0, itemId: e.itemId };
    return r.current = l, (p = n.current) == null ? void 0 : p.register(l);
  }, []);
  const i = t && r.current ? t.items.indexOf(r.current) : -1, s = !!t && !e.disabled && i >= 0 && i === t.highlightedIndex;
  return { api: t, myIndex: i, highlighted: s, setPointer: (l) => {
    !e.disabled && t && l >= 0 && t.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !e.disabled && t && i >= 0 && ei(l.nativeEvent) && t.setHighlighted(i, "pointer");
  } };
}
function Ki(e, t, n, r) {
  const i = D(-1);
  i.current = t.highlightedIndex;
  const s = D(t);
  s.current = t;
  const o = D(e);
  o.current = e;
  const a = D(r);
  a.current = r;
  const l = D({ text: "", time: 0 }), f = D(!1);
  f.current || (f.current = !0, n.current = (p) => {
    var w, x, k, v, N, M;
    if (!o.current) return;
    const d = (w = a.current) == null ? void 0 : w.onSelectAll;
    if (d && (p.metaKey || p.ctrlKey) && p.key.toLowerCase() === "a") {
      p.preventDefault(), p.stopImmediatePropagation(), d();
      return;
    }
    const u = p.target;
    if (!!u && !!u.closest("input, textarea, [contenteditable]") && (p.key.length === 1 || p.key === "Enter" || p.key === "Escape")) {
      const V = (k = (x = a.current) == null ? void 0 : x.onFieldKey) == null ? void 0 : k.call(x, p);
      (!!((v = a.current) != null && v.onFieldKey) || s.current.items.length > 0) && (p.stopImmediatePropagation(), V && p.preventDefault());
      return;
    }
    const g = s.current.items;
    if (g.length !== 0) {
      if (p.key === "ArrowDown" || p.key === "ArrowUp") {
        p.preventDefault(), p.stopImmediatePropagation();
        const V = p.key === "ArrowDown" ? 1 : -1, O = (i.current + V + g.length) % g.length;
        s.current.setHighlighted(O, "keyboard");
      } else if (p.key === "ArrowRight") {
        p.preventDefault(), p.stopImmediatePropagation();
        const V = i.current;
        V >= 0 && V < g.length && g[V].submenu && g[V].activate();
      } else if (p.key === "ArrowLeft")
        p.preventDefault(), p.stopImmediatePropagation(), (M = (N = a.current) == null ? void 0 : N.onCloseSub) == null || M.call(N);
      else if (p.key === "Enter" || p.key === " ") {
        p.preventDefault(), p.stopImmediatePropagation();
        const V = i.current;
        V >= 0 && V < g.length && g[V].activate();
      } else if (p.key.length === 1 && !p.ctrlKey && !p.metaKey && !p.altKey) {
        p.preventDefault(), p.stopImmediatePropagation();
        const V = Date.now(), O = (V - l.current.time > 500 ? "" : l.current.text) + p.key.toLowerCase();
        if (l.current = { text: O, time: V }, !O) return;
        const ce = i.current + 1;
        for (let ie = 0; ie < g.length; ie++) {
          const y = (ce + ie) % g.length;
          if (g[y].label.toLowerCase().startsWith(O)) {
            s.current.setHighlighted(y, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function zi(e, t, n, r, i, s, o) {
  const a = D(t);
  a.current = t;
  const l = D(e);
  l.current = e;
  const f = D(i);
  f.current = i;
  const p = D(o == null ? void 0 : o.ignoreFields);
  p.current = o == null ? void 0 : o.ignoreFields;
  const d = D(o == null ? void 0 : o.selectAll);
  d.current = o == null ? void 0 : o.selectAll;
  const u = D(!1);
  u.current || (u.current = !0, s.current = (m) => {
    if (!l.current || f.current) return;
    const g = r.current;
    if (g && g.contains(m.target)) return;
    if (d.current && (m.metaKey || m.ctrlKey) && m.key.toLowerCase() === "a") {
      m.preventDefault(), m.stopImmediatePropagation(), n.current(m);
      return;
    }
    if (p.current) {
      const x = m.target;
      if (x && x.closest("input, textarea, [contenteditable]")) return;
    }
    a.current.items.length === 0 || !(m.key === "ArrowDown" || m.key === "ArrowUp" || m.key === "ArrowLeft" || m.key === "ArrowRight" || m.key === "Enter" || m.key === " " || m.key.length === 1 && !m.ctrlKey && !m.metaKey && !m.altKey) || (m.preventDefault(), m.stopImmediatePropagation(), n.current(m));
  });
}
function Oi(e, t) {
  const n = D(e);
  n.current = e;
  const r = D(!1);
  r.current || (r.current = !0, t.current = (i) => {
    if (!n.current) return;
    const s = i.currentTarget, o = s.querySelector("[data-menu-items]") ?? s;
    o.scrollHeight > o.clientHeight && (i.preventDefault(), o.scrollTop += i.deltaY);
  });
}
function fr(e, t, n) {
  if (!e || !t || ($n(e, "nearest", t), n.width <= 0 || n.height <= 0)) return;
  const r = t.getBoundingClientRect(), i = Math.max(r.top + t.clientTop, n.y), s = Math.min(r.top + t.clientTop + t.clientHeight, n.y + n.height);
  s <= i || Jo(e, { x: n.x, y: i, width: n.width, height: s - i });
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
function Xa({
  open: e,
  onClose: t,
  onOpenChange: n,
  trigger: r,
  align: i = "left",
  width: s,
  theme: o,
  children: a,
  morph: l = !0,
  contentClassName: f,
  maxMenuHeight: p,
  initialHighlightIndex: d,
  searchable: u = !1,
  searchPlaceholder: m,
  searchIcon: g,
  searchFilter: w,
  searchValue: x,
  onSearchValueChange: k,
  multiple: v,
  onEscapeKeyDown: N
}) {
  const M = fn(), V = cs(o, M), O = V.theme, [ce, ie] = ge([]), [y, A] = ge(null), E = Un(), T = vn(), P = Qn(), W = P === "next", [_, q] = ge(e), L = (e || _) && W && T ? Xt(T) : null, ee = W ? L ?? void 0 : E ?? void 0;
  Jr(T);
  const ne = D(null), Y = D(null), U = D(e);
  U.current = e;
  const [S, ke] = ge(""), oe = u && x !== void 0, re = oe ? x : S, j = oe ? k ?? (() => {
  }) : ke, $e = D(x ?? "");
  he(() => {
    e || ($e.current = x ?? "");
  }, [e, x]);
  const Ae = oe && re === $e.current ? "" : re, Le = wi(), de = D(null), De = Kt(), Z = {
    padding: `${De.menu.row.py}px ${De.menu.row.px}px`,
    fontSize: `${De.menu.row.fs}px`
  }, [ye, Te] = ge(0), Me = u && !oe;
  he(() => {
    var Se;
    if (!Me || !e) return;
    const I = (Se = Y.current) == null ? void 0 : Se.querySelector("[data-menu-items]");
    if (!I) return;
    const Q = () => Te(I.offsetWidth - I.clientWidth);
    Q();
    const ue = new ResizeObserver(Q);
    return ue.observe(I), () => ue.disconnect();
  }, [e, Me, re]);
  const Re = je(() => {
    if (!u) return;
    const I = Ae.trim().toLowerCase();
    return I ? (Q) => {
      var ue;
      return w ? w(I, Q.label, Q.group) : Q.label.toLowerCase().includes(I) || (((ue = Q.group) == null ? void 0 : ue.toLowerCase().includes(I)) ?? !1);
    } : Ya;
  }, [Ae, u, w]), J = Hi(Re), ze = u && Ae.trim() !== "" && J.items.length === 0, se = !!v, Ee = Me || se, ve = J.allItems.map((I) => I.itemId).filter((I) => !!I), we = J.items.map((I) => I.itemId).filter((I) => !!I), be = us({
    mode: "draft",
    selectedIds: (v == null ? void 0 : v.selectedIds) ?? fs,
    itemIds: ve,
    visibleIds: we,
    max: v == null ? void 0 : v.max,
    disabledIds: v == null ? void 0 : v.disabledIds,
    indicator: v == null ? void 0 : v.indicator,
    onCommit: v == null ? void 0 : v.onCommit
  }), C = D(be.reset);
  C.current = be.reset;
  const ae = typeof (v == null ? void 0 : v.commitLabel) == "function" ? v.commitLabel(be.count) : (v == null ? void 0 : v.commitLabel) ?? `Select ${be.count}`;
  he(() => {
    if (e)
      return q(!0), oe || ke(""), J.setHighlighted(d ?? -1, "keyboard"), C.current(), es(() => {
        n == null || n(!1), t == null || t();
      });
    ie([]);
  }, [e, d, n, t]), he(() => {
    if (!e || !T) return;
    const I = (Q) => {
      if (Q.pointerType !== "touch") return;
      const ue = Q.target;
      ue && (Y.current && Y.current.contains(ue) || ne.current && ne.current.contains(ue) || ue instanceof Element && ue.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), t == null || t()));
    };
    return T.addEventListener("pointerdown", I, { capture: !0 }), () => T.removeEventListener("pointerdown", I, { capture: !0 });
  }, [e, T, n, t]);
  const F = le(() => {
    const I = ne.current;
    if (!I || !I.isConnected) return null;
    const Q = I.getBoundingClientRect();
    return { left: Q.left, top: Q.top, width: Q.width, height: Q.height };
  }, []), xe = yr({
    visible: e,
    morph: l,
    anchor: F,
    onClosed: () => q(!1)
  }), R = D(() => {
  }), z = D(() => {
  }), te = D(() => {
  }), Fe = le((I) => {
    if (I.key === "Enter") {
      if (nn(I)) return !0;
      const Q = J.highlightedIndex, ue = J.items[Q >= 0 ? Q : 0];
      return ue == null || ue.activate(), !0;
    }
    return I.key === "Escape" ? (n == null || n(!1), t == null || t(), !0) : !1;
  }, [J, n, t]);
  Ki(e && ce.length === 0, J, R, {
    onFieldKey: Fe,
    onSelectAll: se ? () => be.setAll(!0) : void 0
  }), Oi(e, z), zi(e, J, R, Y, ce.length > 0, te, {
    ignoreFields: oe,
    selectAll: se
  });
  const Ce = D(null), qe = le((I) => {
    var Q;
    if (I) {
      I.addEventListener("keydown", R.current, { capture: !0 }), I.addEventListener("wheel", z.current, { passive: !1 });
      const ue = I.ownerDocument;
      Ce.current = ue, ue.addEventListener("keydown", te.current, { capture: !0 }), ut(!0);
    } else
      (Q = Ce.current) == null || Q.removeEventListener("keydown", te.current, { capture: !0 }), Ce.current = null, ut(!1);
    Y.current = I, xe(I);
  }, [xe]), [pe, We] = ge({ top: 0, left: 0, maxH: fa, side: "bottom", ready: !1 }), [st, nt] = ge(0), [ct, ut] = ge(!1);
  he(() => {
    e && ne.current && nt(ne.current.getBoundingClientRect().width);
  }, [e]), Ni({
    anchorRef: ne,
    panelRef: Y,
    open: e && ct && P === "legacy",
    maxHeight: p,
    onPosition: We
  }), Zr({
    anchor: ne,
    panelRef: Y,
    layer: L,
    open: e && ct && P === "next",
    maxHeight: p,
    placement: "bottom-start",
    gap: 4,
    padding: 8,
    onPosition: We
  });
  const He = vr({ enabled: e });
  he(() => {
    if (!e) return;
    const I = T == null ? void 0 : T.activeElement;
    !I || typeof I.closest != "function" || I.closest("input, textarea, [contenteditable]") && He.revealElement(I);
  }, [e, He, T]);
  const [St, Xe] = ge({ top: !1, bottom: !1 });
  he(() => {
    if (!e || !ct) {
      Xe((Je) => Je.top || Je.bottom ? { top: !1, bottom: !1 } : Je);
      return;
    }
    const I = Y.current;
    if (!I) return;
    const Q = Ee ? I.querySelector("[data-menu-items]") : I;
    if (!Q) return;
    const ue = (Je, it) => {
      Xe((wt) => wt.top === Je && wt.bottom === it ? wt : { top: Je, bottom: it });
    }, Se = () => {
      ue(
        Q.scrollTop > 1,
        Q.scrollTop + Q.clientHeight < Q.scrollHeight - 1
      );
    };
    Se(), Q.addEventListener("scroll", Se, { passive: !0 });
    const tt = typeof ResizeObserver < "u" ? new ResizeObserver(Se) : null;
    tt == null || tt.observe(Q);
    const Pe = typeof MutationObserver < "u" ? new MutationObserver(Se) : null;
    Pe == null || Pe.observe(Q, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Qe = Q.ownerDocument.defaultView;
    return Qe == null || Qe.addEventListener("resize", Se), () => {
      Q.removeEventListener("scroll", Se), tt == null || tt.disconnect(), Pe == null || Pe.disconnect(), Qe == null || Qe.removeEventListener("resize", Se);
    };
  }, [e, ct, Ee, pe.maxH, pe.ready, pe.top, pe.left, S]), he(() => {
    var I;
    if (pe.ready && e) {
      if (u) {
        (I = de.current ?? ne.current) == null || I.focus({ preventScroll: !0 });
        return;
      }
      const Q = Y.current;
      Q && Q.ownerDocument.activeElement !== Q && !Q.contains(Q.ownerDocument.activeElement) && Q.focus({ preventScroll: !0 });
    }
  }, [pe.ready, e, u]), he(() => {
    if (!e || !u) return;
    if (J.items.length === 0) {
      J.highlightedIndex !== -1 && J.setHighlighted(-1, "keyboard");
      return;
    }
    const I = J.highlightedIndex;
    (I < 0 || I >= J.items.length) && J.setHighlighted(0, "keyboard");
  }, [e, re, u, J.items.length]), Ve(() => {
    if (!e || !ct) return;
    const I = Y.current;
    if (!I) return;
    const Q = Ee ? I.querySelector("[data-menu-items]") ?? I : I, ue = () => {
      if (J.highlightedIndex < 0 || J.pointerDriven) return;
      const tt = I.querySelector(`[data-ei="${J.highlightedIndex}"]`);
      fr(tt, Q, He.viewport);
    };
    if (ue(), typeof ResizeObserver > "u") return;
    const Se = new ResizeObserver(ue);
    return Se.observe(Q), () => Se.disconnect();
  }, [e, ct, Ee, J.highlightedIndex, J.pointerDriven, He.viewport, pe]);
  const At = le((I) => {
    if (!(!I && !U.current)) {
      if (!I && dt.current) {
        if (oe) return;
        Mt.current = !0;
      }
      n ? n(I) : I || t == null || t();
    }
  }, [n, t]), on = D(_);
  on.current = _;
  const dt = D(!1), Mt = D(!1), Et = le(() => {
    if (!U.current && on.current) {
      if (Mt.current) {
        Mt.current = !1, dt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), rt = _t.isValidElement(r) ? r : null, ft = D(!1), Zt = le(() => {
    const I = ne.current;
    I && (ft.current = !0, I.focus({ preventScroll: !0 }), setTimeout(() => {
      ft.current = !1;
    }, 0));
  }, []), Vt = rt ? _t.cloneElement(rt, {
    ref: (I) => {
      ne.current = I;
      const Q = rt.props.ref;
      typeof Q == "function" ? Q(I) : Q && (Q.current = I);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...oe ? { type: rt.props.type ?? "text" } : {},
    ...oe ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": e ? `${Le}-content` : void 0,
      "aria-activedescendant": e && J.highlightedIndex >= 0 ? `${Le}-opt-${J.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (I) => {
      var Q, ue;
      (ue = (Q = rt.props).onPointerDownCapture) == null || ue.call(Q, I), dt.current = !0, Mt.current = !1, setTimeout(() => {
        dt.current = !1;
      }, 0);
    },
    onPointerDown: (I) => {
      var Q, ue, Se;
      if ((ue = (Q = rt.props).onPointerDown) == null || ue.call(Q, I), ps(((Se = I.currentTarget) == null ? void 0 : Se.ownerDocument) ?? T, I), oe) {
        I.preventDefault();
        const tt = U.current;
        tt || n == null || n(!0);
        const Pe = ne.current;
        Pe == null || Pe.focus(), !tt && Pe instanceof HTMLInputElement && Pe.select();
      } else !U.current && on.current && !Mt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (I) => {
      var Q, ue;
      (ue = (Q = rt.props).onKeyDownCapture) == null || ue.call(Q, I), oe && I.key === " " && I.stopPropagation();
    },
    onClick: (I) => {
      var Q, ue;
      (ue = (Q = rt.props).onClick) == null || ue.call(Q, I), Et();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (I) => {
      var Q, ue;
      if (ft.current) {
        ft.current = !1;
        return;
      }
      (ue = (Q = rt.props).onFocus) == null || ue.call(Q, I);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (I) => {
      var ue, Se, tt, Pe;
      if ((Se = (ue = rt.props).onBlur) == null || Se.call(ue, I), !oe || !U.current) return;
      const Q = I.relatedTarget;
      Q && ((tt = Y.current) != null && tt.contains(Q) || (Pe = ne.current) != null && Pe.contains(Q)) || setTimeout(() => {
        var it;
        const Qe = ne.current;
        if (!Qe || !U.current) return;
        const Je = Qe.ownerDocument.activeElement;
        Je && (Qe.contains(Je) || (it = Y.current) != null && it.contains(Je)) || (n == null || n(!1), t == null || t());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (I) => {
      var Q, ue;
      if ((ue = (Q = rt.props).onKeyDown) == null || ue.call(Q, I), !(!oe || !U.current)) {
        if (I.key === "ArrowDown" || I.key === "ArrowUp") {
          I.preventDefault();
          const Se = J.items;
          if (Se.length === 0) return;
          const tt = I.key === "ArrowDown" ? 1 : -1, Pe = (J.highlightedIndex + tt + Se.length) % Se.length;
          J.setHighlighted(Pe, "keyboard");
        } else if (I.key === "Enter") {
          if (I.preventDefault(), nn(I)) return;
          const Se = J.highlightedIndex, tt = J.items[Se >= 0 ? Se : 0];
          tt == null || tt.activate();
        }
      }
    }
  }) : r, vt = /* @__PURE__ */ X("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ X("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Ae.trim(),
      "”"
    ] }),
    /* @__PURE__ */ h("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), zt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Ee ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return he(() => {
    if (!e || !ct) return;
    const I = Y.current;
    if (!I) return;
    const Q = I.querySelector("[data-menu-items]") ?? I;
    return $i(Q);
  }, [e, ct, Ee]), /* @__PURE__ */ X(yt.Root, { open: e || _, onOpenChange: At, modal: !1, children: [
    /* @__PURE__ */ h(yt.Trigger, { asChild: !0, children: Vt }),
    /* @__PURE__ */ h(yt.Portal, { container: ee, children: /* @__PURE__ */ h(Li.Provider, { value: O, children: /* @__PURE__ */ h(Ri.Provider, { value: V.attrs, children: /* @__PURE__ */ h(Ii.Provider, { value: { chain: ce, setChain: ie, morph: l, keyboardOpened: y, setKeyboardOpened: A }, children: /* @__PURE__ */ h(ti.Provider, { value: J, children: /* @__PURE__ */ h(ws.Provider, { value: { query: re, setQuery: j }, children: /* @__PURE__ */ h(ds.Provider, { value: se ? be : null, children: /* @__PURE__ */ h(xs.Provider, { value: Le, children: /* @__PURE__ */ X(
      yt.Content,
      {
        id: `${Le}-content`,
        ref: qe,
        onEscapeKeyDown: N,
        onPointerMoveCapture: Mi,
        tabIndex: oe ? void 0 : -1,
        ...V.attrs,
        "data-ui-fixed": !0,
        className: `${zt} ${s || ""} ${f || ""}`,
        style: {
          touchAction: "manipulation",
          position: W ? "absolute" : "fixed",
          left: pe.left,
          top: pe.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: s ? void 0 : st || void 0,
          maxHeight: pe.maxH,
          visibility: pe.ready ? "visible" : "hidden"
        },
        onPointerLeave: J.pointerLeave,
        onPointerDownOutside: (I) => {
          const Q = I.target;
          Q != null && Q.closest('[role="menu"], [data-radix-menu-content]') && I.preventDefault(), Q && ne.current && ne.current.contains(Q) && I.preventDefault();
        },
        onInteractOutside: (I) => {
          I.type === "dismissableLayer.focusOutside" && ce.length > 0 && I.preventDefault();
        },
        onFocusCapture: oe ? (I) => {
          I.target === I.currentTarget && (I.stopPropagation(), Zt());
        } : void 0,
        onFocusOutside: (I) => {
          const Q = I.target, ue = Q instanceof Element ? Q : (Q == null ? void 0 : Q.parentElement) ?? null, Se = ne.current;
          if (ue && Se && (ue === Se || Se.contains(ue) || ue.contains(Se))) {
            I.preventDefault();
            return;
          }
          ue != null && ue.closest(
            '[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]'
          ) && I.preventDefault();
        },
        onCloseAutoFocus: oe ? (I) => {
          I.preventDefault(), Zt();
        } : void 0,
        children: [
          Me && /* @__PURE__ */ h("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: ye }, children: /* @__PURE__ */ X("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Z, children: [
            g !== null && /* @__PURE__ */ h("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: g === void 0 ? /* @__PURE__ */ h(Rr, {}) : g }),
            /* @__PURE__ */ h(
              "input",
              {
                ref: de,
                value: re,
                onChange: (I) => j(I.target.value),
                placeholder: m ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            re ? /* @__PURE__ */ h(
              Bt,
              {
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (I) => I.stopPropagation(),
                onClick: () => {
                  var I;
                  j(""), (I = de.current) == null || I.focus();
                },
                children: /* @__PURE__ */ h(gr, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ h("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ee ? /* @__PURE__ */ X("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ h(Ar, { edge: "top", show: St.top }),
            a,
            ze && vt,
            /* @__PURE__ */ h(Ar, { edge: "bottom", show: St.bottom })
          ] }) : /* @__PURE__ */ X(lt, { children: [
            /* @__PURE__ */ h(Ar, { edge: "top", show: St.top }),
            a,
            ze && vt,
            /* @__PURE__ */ h(Ar, { edge: "bottom", show: St.bottom })
          ] }),
          se && (v == null ? void 0 : v.footer) !== !1 && /* @__PURE__ */ h(
            gs,
            {
              count: be.count,
              max: v == null ? void 0 : v.max,
              hiddenCount: (v == null ? void 0 : v.hiddenNote) === !1 ? 0 : be.hiddenCount,
              clear: (v == null ? void 0 : v.clear) !== !1,
              theme: O,
              onClear: be.clear,
              hero: {
                label: ae,
                onClick: () => {
                  be.commit(), At(!1);
                },
                disabled: be.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Ua({
  item: e,
  isActive: t,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: s,
  d: o
}) {
  const a = An(() => s(e.id));
  return /* @__PURE__ */ h(
    yt.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${o.rowText} ${t ? "" : o.rowTextHover}`,
      onSelect: (l) => {
        if (a.takeGhost()) {
          l.preventDefault();
          return;
        }
        if (a.suppressSelect()) {
          i || l.preventDefault();
          return;
        }
        i || l.preventDefault(), s(e.id);
      },
      onClick: a.onClick,
      onPointerDown: a.onPointerDown,
      onPointerUp: a.onPointerUp,
      onPointerCancel: a.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ h("span", { className: `truncate ${t ? o.rowActiveText : ""}`, children: r ? r(e) : e.name })
    }
  );
}
function Yt({ onActivate: e, disabled: t, className: n, style: r, children: i, ...s }) {
  const o = An(e, !!t);
  return /* @__PURE__ */ h(
    yt.Item,
    {
      ...s,
      disabled: t,
      style: r,
      className: n,
      onSelect: (a) => {
        a.preventDefault(), !o.takeGhost() && (o.suppressSelect() || t || e());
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
function Su({
  open: e,
  onClose: t,
  items: n,
  activeId: r,
  onSelect: i,
  onRename: s,
  onDuplicate: o,
  onDelete: a,
  onCreate: l,
  onImport: f,
  onExport: p,
  onReset: d,
  onTrash: u,
  closeOnSelect: m,
  readOnly: g = !1,
  theme: w,
  align: x,
  label: k,
  header: v,
  itemLabel: N,
  trigger: M,
  minItems: V = 1,
  itemRender: O,
  morph: ce = !0,
  contentClassName: ie,
  itemActions: y,
  footerActions: A
}) {
  const E = Pi(), T = Kt(), P = br(), W = qa(), _ = T.menu.actionButton, q = { width: _.box, height: _.box }, [L, ee] = ge(null), [ne, Y] = ge(""), [U, S] = ge(null), ke = D(ne);
  ke.current = ne;
  const oe = D(null), re = D(null), [j, $e] = ge(null), Ae = le((C) => {
    re.current = C, $e(C);
  }, []), Le = vr({ enabled: L !== null }), de = D(Le.viewport);
  Le.viewport.width > 0 && Le.viewport.height > 0 && (de.current = Le.viewport);
  const De = D(null), Z = le(() => {
    fr(oe.current, re.current, de.current);
  }, []), ye = as({
    open: e,
    scroller: () => re.current,
    row: () => {
      var C;
      return ((C = re.current) == null ? void 0 : C.querySelector('[data-active="1"]')) ?? null;
    }
  });
  he(() => {
    if (!e) return;
    const C = (F) => {
      var qe, pe;
      const xe = F.target;
      if (xe && xe.closest("input, textarea, [contenteditable]")) {
        if (L && xe === oe.current)
          if (F.key === "Enter") {
            if (F.preventDefault(), F.stopImmediatePropagation(), nn(F)) return;
            Me();
          } else F.key === "Escape" && (F.preventDefault(), F.stopImmediatePropagation(), Re());
        return;
      }
      const R = (qe = re.current) == null ? void 0 : qe.closest(".ui-menu");
      if (!R || !R.contains(F.target)) return;
      const z = R.ownerDocument, te = [...R.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], Fe = [...R.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Ce = [...te, ...Fe];
      if (F.key === "ArrowDown" || F.key === "ArrowUp") {
        F.preventDefault(), F.stopImmediatePropagation();
        const We = z.activeElement;
        let st = We ? Ce.indexOf(We) : -1;
        if (st < 0 && We) {
          const He = We.closest("[data-im-row]"), St = He == null ? void 0 : He.querySelector('[role="menuitem"]:first-child');
          St && (st = te.indexOf(St));
        }
        const nt = F.key === "ArrowDown" ? 1 : -1, ct = st < 0 ? nt === 1 ? 0 : Ce.length - 1 : (st + nt + Ce.length) % Ce.length, ut = Ce[ct];
        ut == null || ut.focus({ preventScroll: !0 }), $n((ut == null ? void 0 : ut.closest("[data-im-row]")) ?? ut, "nearest", re.current);
        return;
      }
      if (F.key === "ArrowLeft" || F.key === "ArrowRight") {
        const We = z.activeElement, st = We == null ? void 0 : We.closest("[data-im-row]");
        if (!st) return;
        F.preventDefault(), F.stopImmediatePropagation();
        const nt = [...st.querySelectorAll('[role="menuitem"]')].slice(1);
        if (nt.length === 0) return;
        const ct = We && st.contains(We) ? nt.indexOf(We) : -1, ut = F.key === "ArrowRight" ? 1 : -1, He = ct < 0 ? 0 : (ct + ut + nt.length) % nt.length;
        (pe = nt[He]) == null || pe.focus({ preventScroll: !0 });
        return;
      }
    }, ae = (j == null ? void 0 : j.ownerDocument) ?? null;
    return ae == null || ae.addEventListener("keydown", C, { capture: !0 }), () => ae == null ? void 0 : ae.removeEventListener("keydown", C, { capture: !0 });
  }, [e, L, j]), Ve(() => {
    if (!L) return;
    De.current = L;
    const C = oe.current;
    C && (C.focus({ preventScroll: !0 }), C.select(), Z());
  }, [L, Z]), Ve(() => {
    if (!L) return;
    Z();
    const C = re.current;
    if (!C || typeof ResizeObserver > "u") return;
    const ae = new ResizeObserver(() => Z());
    return ae.observe(C), () => ae.disconnect();
  }, [L, j, Le.viewport, Z]), he(() => {
    if (!L) return;
    const C = n.find((R) => R.id === L);
    C && !ne && Y(C.name);
    const ae = requestAnimationFrame(() => {
      const R = oe.current;
      R && (R.focus({ preventScroll: !0 }), R.select(), Z());
    });
    let F = 0;
    const xe = window.setInterval(() => {
      const R = oe.current;
      if (F++, !R || F > 12) {
        clearInterval(xe);
        return;
      }
      R.ownerDocument.activeElement !== R && (R.focus({ preventScroll: !0 }), R.select(), Z());
    }, 50);
    return () => {
      cancelAnimationFrame(ae), clearInterval(xe);
    };
  }, [L, Z]), he(() => {
    if (L) return;
    const C = De.current;
    if (!C) return;
    De.current = null;
    const ae = re.current, F = ae == null ? void 0 : ae.closest('[role="menu"]');
    if (!F || !ae) return;
    const xe = Array.from(ae.querySelectorAll("[data-im-row]")).find((z) => z.getAttribute("data-im-row") === C) ?? null, R = (xe == null ? void 0 : xe.querySelector('[role="menuitem"]')) ?? F;
    R.isConnected && (R.focus({ preventScroll: !0 }), xe && fr(xe, ae, de.current));
  }, [L]), he(() => {
    if (L) {
      const C = n.find((ae) => ae.id === L);
      C && !ne && Y(C.name);
    }
  }, [L, n]);
  const Te = (C, ae) => {
    S(null), ee(C), Y(ae);
  }, Me = () => {
    if (!L) return;
    const C = ke.current.trim(), ae = n.some((xe) => xe.id === L);
    if (!C) {
      if (!ae) {
        const xe = s(L, C);
        if (typeof xe == "string" && xe) {
          S(xe);
          return;
        }
      }
      ee(null), Y(""), S(null);
      return;
    }
    const F = s(L, C);
    if (typeof F == "string" && F) {
      S(F);
      return;
    }
    S(null), ee(null), Y("");
  }, Re = () => {
    ee(null), Y(""), S(null);
  }, J = N || v.replace(/S$/, "").replace(/s$/, ""), ze = () => {
    ee(null), Y(""), S(null), t(!1);
  }, se = () => {
    if (!l) return;
    const C = l();
    if (!C) return;
    const ae = typeof C == "string" ? C : C.id, F = typeof C == "string" ? "" : C.name ?? "";
    ae && Te(ae, F);
  }, Ee = !!L && !n.some((C) => C.id === L), ve = `new ${J}`, we = (C, ae) => /* @__PURE__ */ X(lt, { children: [
    /* @__PURE__ */ h("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ h(
      "input",
      {
        ref: oe,
        value: ne,
        "aria-label": C ? `Name new ${J}` : `Rename ${ae}`,
        onFocus: Z,
        onChange: (F) => {
          Y(F.target.value), U && S(null);
        },
        onKeyDown: (F) => {
          if (F.key === "Enter") {
            if (F.preventDefault(), F.stopPropagation(), nn(F)) return;
            Me();
          }
          F.key === "Escape" && (F.preventDefault(), F.stopPropagation(), Re());
        },
        className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
        style: {
          ...P,
          ...C && !T.coarse ? { lineHeight: "16px" } : null,
          ...T.coarse ? { fontSize: Ro, lineHeight: `${Math.max(20, T.menu.row.lineHeight)}px` } : null
        }
      }
    ) }),
    /* @__PURE__ */ h(
      Yt,
      {
        "aria-label": C ? `Create ${J}` : `Confirm rename ${ae}`,
        title: C ? `Create ${J}` : `Confirm rename ${ae}`,
        className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${E.editConfirm}`,
        style: q,
        onActivate: () => Me(),
        children: /* @__PURE__ */ h(Wr, { width: _.glyph, height: _.glyph, "aria-hidden": !0 })
      }
    ),
    /* @__PURE__ */ h(
      Yt,
      {
        "aria-label": C ? `Cancel new ${J}` : `Cancel rename ${ae}`,
        title: C ? `Cancel new ${J}` : `Cancel rename ${ae}`,
        className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${E.editCancel}`,
        style: q,
        onActivate: () => Re(),
        children: /* @__PURE__ */ h(gr, { width: _.glyph, height: _.glyph, "aria-hidden": !0 })
      }
    )
  ] }), be = U ? /* @__PURE__ */ h(
    "p",
    {
      role: "alert",
      "data-im-error": !0,
      className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
      children: U
    }
  ) : null;
  return /* @__PURE__ */ X(
    Xa,
    {
      open: e,
      onOpenChange: (C) => {
        if (C)
          ee(null), Y(""), S(null);
        else {
          const ae = !!L && n.some((F) => F.id === L);
          L && ae && ne.trim() && s(L, ne.trim()), ee(null), Y(""), S(null);
        }
        (!C || !g) && t(C);
      },
      width: "w-80",
      theme: w,
      align: x,
      trigger: M,
      morph: ce,
      contentClassName: ie,
      onEscapeKeyDown: (C) => {
        const ae = C.target;
        L && ae && ae.closest("input, textarea, [contenteditable]") && C.preventDefault();
      },
      children: [
        /* @__PURE__ */ h("div", { style: W, className: "shrink-0 font-semibold uppercase tracking-wider ui-label", children: v }),
        /* @__PURE__ */ h("div", { ref: Ae, "data-im-list": !0, onPointerEnter: ye.engage, onPointerDown: ye.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: n.map((C) => {
          const ae = C.id === r, F = L === C.id, xe = C.name.trim() || "item", R = !!C.builtin, z = (y == null ? void 0 : y(C)) ?? [];
          return /* @__PURE__ */ X(_t.Fragment, { children: [
            /* @__PURE__ */ h("div", { "data-im-row": C.id, "data-active": ae ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${ae || F ? E.rowActiveBg : E.rowHoverBg} ${L && !F ? "opacity-40 pointer-events-none" : ""}`, children: F ? we(!1, xe) : /* @__PURE__ */ X(lt, { children: [
              /* @__PURE__ */ h(
                Ua,
                {
                  item: C,
                  isActive: ae,
                  itemSize: P,
                  itemRender: O,
                  closeOnSelect: m,
                  onSelect: i,
                  d: E
                }
              ),
              z.map((te, Fe) => {
                const Ce = g || !!te.disabled, qe = R && Fe === z.length - 1;
                return /* @__PURE__ */ h("span", { className: "shrink-0 inline-flex", children: /* @__PURE__ */ h(Ba, { content: te.tooltip ?? te.label, children: /* @__PURE__ */ h(
                  Yt,
                  {
                    "aria-label": te.label,
                    "data-im-action": te.id,
                    style: q,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${ae ? E.btnActive : E.btnBase}${qe ? " mr-1" : ""}${Ce ? ` ${E.btnDisabled}` : ""}`,
                    onActivate: () => {
                      te.onSelect(C), te.closeOnSelect !== !1 && ze();
                    },
                    disabled: Ce,
                    children: te.icon
                  }
                ) }) }, te.id);
              }),
              !R && /* @__PURE__ */ X(lt, { children: [
                /* @__PURE__ */ h(
                  Yt,
                  {
                    "aria-label": `Rename ${xe}`,
                    title: `Rename ${xe}`,
                    style: q,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${ae ? E.btnActive : E.btnBase}`,
                    onActivate: () => Te(C.id, C.name),
                    disabled: g,
                    children: /* @__PURE__ */ h(Vs, { width: _.glyph, height: _.glyph, "aria-hidden": !0 })
                  }
                ),
                o && /* @__PURE__ */ h(
                  Yt,
                  {
                    "aria-label": `Duplicate ${xe}`,
                    title: `Duplicate ${xe}`,
                    style: q,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer ${ae ? E.btnActive : E.btnBase}`,
                    onActivate: () => {
                      const te = o(C.id);
                      te && Te(te, `${C.name} Copy`);
                    },
                    disabled: g,
                    children: /* @__PURE__ */ h(qs, { width: _.glyph, height: _.glyph, "aria-hidden": !0 })
                  }
                ),
                /* @__PURE__ */ h(
                  Yt,
                  {
                    "aria-label": `Delete ${xe}`,
                    title: `Delete ${xe}`,
                    style: q,
                    className: `shrink-0 rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= V ? E.btnDisabled : ae ? E.btnDangerActive : E.btnDanger}`,
                    onActivate: () => a(C.id),
                    disabled: g || n.length <= V,
                    children: /* @__PURE__ */ h(to, { width: _.glyph, height: _.glyph, "aria-hidden": !0 })
                  }
                )
              ] })
            ] }) }),
            F && be
          ] }, C.id);
        }) }),
        /* @__PURE__ */ X("div", { className: "shrink-0", children: [
          d && /* @__PURE__ */ X(lt, { children: [
            /* @__PURE__ */ h(yt.Separator, { className: E.separator }),
            /* @__PURE__ */ X(
              Yt,
              {
                style: P,
                className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
                onActivate: d,
                disabled: g,
                children: [
                  /* @__PURE__ */ h(Ws, { width: _.glyph, height: _.glyph, className: E.icon }),
                  "Reset to Default"
                ]
              }
            )
          ] }),
          (l || f || p || u || Ee && !l) && /* @__PURE__ */ h(yt.Separator, { className: E.separator }),
          Ee && !l && /* @__PURE__ */ X(lt, { children: [
            /* @__PURE__ */ h("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: we(!0, ve) }),
            be
          ] }),
          l && (Ee ? /* @__PURE__ */ X(lt, { children: [
            /* @__PURE__ */ h("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: we(!0, ve) }),
            be
          ] }) : /* @__PURE__ */ X(
            Yt,
            {
              style: P,
              className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
              onActivate: se,
              disabled: g,
              children: [
                /* @__PURE__ */ h(jr, { width: _.glyph, height: _.glyph, className: E.icon }),
                "New ",
                J
              ]
            }
          )),
          f && /* @__PURE__ */ X(
            Yt,
            {
              style: P,
              className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
              onActivate: f,
              disabled: g,
              children: [
                /* @__PURE__ */ X("svg", { width: _.glyph, height: _.glyph, className: E.icon, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ h("polyline", { points: "7 10 12 15 17 10" }),
                  /* @__PURE__ */ h("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
                ] }),
                "Import"
              ]
            }
          ),
          p && /* @__PURE__ */ X(
            Yt,
            {
              style: P,
              className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
              onActivate: p,
              disabled: g,
              children: [
                /* @__PURE__ */ X("svg", { width: _.glyph, height: _.glyph, className: E.icon, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ h("polyline", { points: "17 8 12 3 7 8" }),
                  /* @__PURE__ */ h("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
                ] }),
                "Export"
              ]
            }
          ),
          u && /* @__PURE__ */ X(
            Yt,
            {
              style: P,
              className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
              onActivate: u,
              disabled: g,
              children: [
                /* @__PURE__ */ h(to, { width: _.glyph, height: _.glyph, className: E.icon }),
                "Trash"
              ]
            }
          ),
          A && A.length > 0 && /* @__PURE__ */ X(lt, { children: [
            /* @__PURE__ */ h(yt.Separator, { className: E.separator }),
            A.map((C) => {
              const ae = g || !!C.disabled;
              return /* @__PURE__ */ X(
                Yt,
                {
                  "data-im-footer-action": C.id,
                  style: P,
                  className: `w-full text-left rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${C.danger ? E.itemDanger : E.itemDefault} ui-row`,
                  onActivate: () => {
                    C.onSelect(), C.closeOnSelect !== !1 && ze();
                  },
                  disabled: ae,
                  children: [
                    C.icon,
                    C.label
                  ]
                },
                C.id
              );
            })
          ] })
        ] })
      ]
    }
  );
}
function Qa({
  onClick: e,
  icon: t,
  disabled: n = !1,
  variant: r = "default",
  className: i = "",
  children: s,
  keepOpen: o = !1,
  selected: a = !1,
  rightAction: l,
  trailing: f,
  group: p,
  itemId: d
}) {
  var ne;
  ys();
  const u = Pi(), m = br(), g = vs(), w = D(!1), x = D(null), k = Sa(), v = !!k && d !== void 0, N = k && d !== void 0 ? k.isSelected(d) : a, M = n || (k && d !== void 0 ? !k.canToggle(d) : !1), V = () => {
    M || (k && d !== void 0 ? k.toggle(d) : e());
  }, O = An(V, M), { myIndex: ce, highlighted: ie, pointerMove: y, api: A } = Ga({
    label: () => bs(s),
    activate: V,
    disabled: M,
    group: p,
    itemId: d
  }), { query: E } = Wa(), T = E.trim() !== "" && ce < 0, P = ja(), W = p == null ? void 0 : p.trim(), _ = !!W && ce >= 0 && (ce === 0 || ((ne = A == null ? void 0 : A.items[ce - 1]) == null ? void 0 : ne.group) !== W), q = W && k ? ((A == null ? void 0 : A.items) ?? []).filter((Y) => Y.group === W && Y.itemId).map((Y) => Y.itemId).filter((Y) => !k.isDisabled(Y)) : [], L = k && q.length > 0 ? k.groupState(q) : "none", ee = r === "danger" ? u.itemDanger : u.itemDefault;
  return /* @__PURE__ */ X(lt, { children: [
    _ && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ h(
      "div",
      {
        "data-menu-group": W,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${k && q.length > 0 ? "" : "pointer-events-none"}`,
        style: g,
        children: k && q.length > 0 ? /* @__PURE__ */ X("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h(
            Bt,
            {
              tabIndex: -1,
              "aria-label": `Select all ${W}`,
              onMouseDown: (Y) => Y.preventDefault(),
              onClick: () => k.toggleGroup(q),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ h(
                _r,
                {
                  checked: L === "all",
                  indeterminate: L === "some",
                  indicator: k.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: W })
        ] }) : W
      }
    ) }),
    /* @__PURE__ */ X(
      yt.Item,
      {
        ref: x,
        id: P && ce >= 0 ? `${P}-opt-${ce}` : void 0,
        "data-ei": ce >= 0 ? ce : void 0,
        ...v ? { role: "menuitemcheckbox", "aria-checked": N } : {},
        style: { ...m, display: T ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${ee} ${v ? "" : a ? "ui-item-selected" : ""} ${ie ? "ui-item-highlighted" : ""} ${M ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (Y) => {
          if (w.current) {
            w.current = !1;
            return;
          }
          if (O.takeGhost()) {
            Y.preventDefault();
            return;
          }
          if (O.suppressSelect()) {
            (o || v) && Y.preventDefault();
            return;
          }
          if (v) {
            Y.preventDefault(), k && d !== void 0 && k.toggle(d);
            return;
          }
          o && Y.preventDefault(), e();
        },
        onClick: O.onClick,
        onPointerDown: O.onPointerDown,
        onPointerUp: O.onPointerUp,
        onPointerCancel: O.onPointerCancel,
        onPointerMove: y,
        onTouchStart: () => {
        },
        disabled: M,
        children: [
          v && /* @__PURE__ */ h(_r, { checked: N, disabled: M, indicator: k.indicator }),
          t && /* @__PURE__ */ h("span", { className: `${u.icon} shrink-0`, children: t }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: s }),
          f && /* @__PURE__ */ h("span", { className: "shrink-0 ml-1 flex items-center", children: f }),
          l && /* @__PURE__ */ h(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${u.rightAction}`,
              title: l.title,
              onPointerDown: (Y) => {
                Y.stopPropagation(), Y.preventDefault(), w.current = !0, l.onClick();
              },
              onPointerUp: (Y) => Y.stopPropagation(),
              onClick: (Y) => {
                Y.stopPropagation(), Y.preventDefault();
              },
              children: l.icon
            }
          )
        ]
      }
    )
  ] });
}
function Za({ id: e, label: t, icon: n, width: r, side: i = "right", children: s, contentClassName: o, touchPresentation: a }) {
  const { chain: l, setChain: f, morph: p, keyboardOpened: d, setKeyboardOpened: u } = Ut(Ii), m = l.includes(e), g = a ?? "replace", w = kt && g === "accordion", x = kt && g === "replace", k = l[l.length - 1] === e;
  ys();
  const v = _a(), N = Un(), M = vn(), O = Qn() === "next", [ce, ie] = ge(m), y = (m || ce) && O && M ? Xt(M) : null, A = O ? y ?? void 0 : N ?? void 0;
  Jr((N == null ? void 0 : N.ownerDocument) ?? M);
  const E = D(null), T = D(null), P = D(null), W = D(null), _ = D(0), q = D(0), L = D(null), ee = D(null), [ne, Y] = ge(!1), U = !m && ce;
  he(() => {
    m && ie(!0);
  }, [m]), he(() => () => {
    ee.current != null && window.clearTimeout(ee.current), ee.current = null;
  }, []);
  const S = () => f((R) => {
    const z = R.indexOf(e);
    return z >= 0 ? R.slice(0, z) : R;
  }), ke = (R, z) => {
    var We;
    const te = (We = E.current) == null ? void 0 : We.ownerDocument;
    if (!te) return;
    let Fe = 0;
    const Ce = () => {
      te.removeEventListener("click", qe, !0), te.removeEventListener("pointerdown", pe, !0), Fe && window.clearTimeout(Fe);
    }, qe = (st) => {
      if (Math.hypot(st.clientX - R, st.clientY - z) > 14) {
        Ce();
        return;
      }
      const nt = st.target;
      if (nt != null && nt.closest('[role="menuitem"]')) {
        Ce();
        return;
      }
      st.preventDefault(), st.stopImmediatePropagation(), Ce();
    }, pe = () => Ce();
    te.addEventListener("click", qe, !0), te.addEventListener("pointerdown", pe, !0), Fe = window.setTimeout(Ce, 600);
  }, oe = () => {
    if (x && Wn(p)) {
      const R = T.current, z = W.current;
      if (R && z && R.isConnected && z.isConnected) {
        const te = R.getBoundingClientRect();
        delete z.dataset.submenuOpen, delete z.dataset.submenuInert, R.style.visibility = "hidden", oo(q, z, te);
      }
    }
    S();
  }, re = Hi(), j = Fi(), $e = D(j);
  $e.current = j;
  const Ae = D(null);
  he(() => {
    var z;
    const R = {
      label: t,
      activate: () => {
        u(e), f((te) => te.includes(e) ? te : [...te, e]);
      },
      submenu: !0
    };
    return Ae.current = R, (z = $e.current) == null ? void 0 : z.register(R);
  }, []);
  const Le = j && Ae.current ? j.items.indexOf(Ae.current) : -1, de = Le >= 0 && Le === j.highlightedIndex, De = le(() => {
    const R = E.current;
    if (!R || !R.isConnected) return null;
    const z = R.getBoundingClientRect();
    return { left: z.left, top: z.top, width: z.width, height: z.height };
  }, []), Z = yr({
    visible: m,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: p && !x,
    anchor: De,
    onClosed: () => ie(!1)
  }), ye = D(() => {
  }), Te = D(() => {
  }), Me = D(() => {
  });
  Ki(m && k, re, ye, {
    onCloseSub: () => {
      oe(), j && Le >= 0 && j.setHighlighted(Le, "keyboard");
    }
  });
  const Re = D(d);
  Re.current = d, he(() => {
    m && (Re.current === e ? (re.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var R;
      return (R = T.current) == null ? void 0 : R.focus();
    }), u(null)) : re.setHighlighted(-1, "keyboard"));
  }, [m]), Oi(m, Te), zi(m, re, ye, T, !k, Me), he(() => {
    if (!w || !m) return;
    const R = E.current, z = (R == null ? void 0 : R.closest("[data-submenu-panel]")) ?? (R == null ? void 0 : R.closest('[role="menu"]'));
    if (z)
      return z.dataset.submenuOpen = "accordion", () => {
        delete z.dataset.submenuOpen;
      };
  }, [w, m]);
  const [J, ze] = ge(null), [se, Ee] = ge(null), ve = le(() => {
    const R = E.current;
    if (!R || !R.isConnected) return null;
    const z = R.getBoundingClientRect(), te = J ? J.alignOffset : -4;
    return { x: z.left, y: z.top + te, width: z.width, height: z.height };
  }, [J]);
  Zr({
    anchor: ve,
    panelRef: T,
    layer: y,
    open: m && ne && O,
    placement: i === "left" ? "left-start" : "right-start",
    gap: J ? J.sideOffset : 8,
    padding: 8,
    onPosition: Ee
  }), Ve(() => {
    const R = T.current;
    if (!R) return;
    const z = () => {
      const Ce = P.current;
      if (!Ce) {
        R.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const qe = getComputedStyle(Ce), pe = (parseFloat(qe.top) || 0) + Ce.getBoundingClientRect().height + (parseFloat(qe.marginBottom) || 0);
      R.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, pe)}px`);
    };
    z();
    const te = P.current;
    if (!te) return () => {
      R.style.removeProperty("--ui-submenu-sticky-top");
    };
    const Fe = new ResizeObserver(z);
    return Fe.observe(te), () => {
      Fe.disconnect(), R.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [m, J, ne]), he(() => {
    if (!m || !ne) return;
    const R = T.current;
    if (R)
      return $i(R);
  }, [m, ne, J]), Ve(() => {
    if (!m || !kt || w) {
      ze(null);
      return;
    }
    const R = E.current, z = R == null ? void 0 : R.closest('[role="menu"]');
    if (!R || !z) return;
    W.current = z;
    const te = R.getBoundingClientRect(), Fe = z.getBoundingClientRect(), Ce = parseInt(getComputedStyle(z).zIndex, 10) || 0;
    ze({
      presentation: "replace",
      sideOffset: Fe.left - te.right,
      alignOffset: Fe.top - te.top,
      width: Fe.width,
      childZ: Ce + 2
    }), z.dataset.submenuOpen = "replace", T.current && Wn(p) && (T.current.style.visibility = "hidden");
    const qe = window.setTimeout(() => {
      z.isConnected && (z.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(qe), delete z.dataset.submenuOpen, delete z.dataset.submenuInert, W.current === z && (W.current = null);
    };
  }, [m, g]), Ve(() => {
    if (!m || !x || !J || !ne || !Wn(p)) return;
    const R = T.current, z = W.current;
    if (!R || !z) return;
    R.style.visibility = "hidden";
    let te = 0, Fe = 0;
    return te = requestAnimationFrame(() => {
      Fe = requestAnimationFrame(() => {
        if (!R.isConnected || !z.isConnected) return;
        const Ce = z.getBoundingClientRect();
        !Ce.width || !Ce.height || (R.style.visibility = "visible", oo(_, R, Ce));
      });
    }), () => {
      cancelAnimationFrame(te), cancelAnimationFrame(Fe);
    };
  }, [m, x, J, ne]), _t.useLayoutEffect(() => {
    var z;
    if (!m || re.highlightedIndex < 0 || re.pointerDriven) return;
    const R = (z = T.current) == null ? void 0 : z.querySelector(`[data-ei="${re.highlightedIndex}"]`);
    $n(R, "nearest", T.current);
  }, [m, re.highlightedIndex, re.pointerDriven]);
  const we = D(null), be = le((R) => {
    var z;
    if (R) {
      R.addEventListener("keydown", ye.current, { capture: !0 }), R.addEventListener("wheel", Te.current, { passive: !1 });
      const te = R.ownerDocument;
      we.current = te, te.addEventListener("keydown", Me.current, { capture: !0 });
    } else
      (z = we.current) == null || z.removeEventListener("keydown", Me.current, { capture: !0 }), we.current = null;
    T.current = R, Y(!!R), Z(R);
  }, [Z]), C = br(), ae = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${de ? " ui-item-highlighted" : ""}${U ? " ui-sub-closing" : ""}`, F = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${o || ""}`, xe = J || O ? {
    ...J ? { width: J.width, zIndex: J.childZ } : {},
    ...O ? {
      position: "absolute",
      left: (se == null ? void 0 : se.left) ?? 0,
      top: (se == null ? void 0 : se.top) ?? 0,
      visibility: se ? "visible" : "hidden"
    } : {}
  } : void 0;
  return /* @__PURE__ */ X(yt.Sub, { open: m || ce, onOpenChange: (R) => f((z) => {
    if (!R) {
      const te = z.indexOf(e);
      return te >= 0 ? z.slice(0, te) : z;
    }
    return z.includes(e) ? z : [...z, e];
  }), children: [
    /* @__PURE__ */ X(
      yt.SubTrigger,
      {
        ref: E,
        "data-ei": Le >= 0 ? Le : void 0,
        "data-submenu-header": kt ? "true" : void 0,
        style: C,
        className: ae,
        onTouchStart: () => {
        },
        onPointerMove: (R) => {
          const z = ei(R.nativeEvent);
          j && Le >= 0 && z && j.setHighlighted(Le, "pointer"), z && R.defaultPrevented && R.pointerType !== "touch" && !m && !w && ee.current == null && (ee.current = window.setTimeout(() => {
            ee.current = null, u(null), f((te) => te.includes(e) ? te : [...te, e]);
          }, 100));
        },
        onPointerLeave: () => {
          ee.current != null && (window.clearTimeout(ee.current), ee.current = null);
        },
        onPointerDown: (R) => {
          R.pointerType === "pen" ? (R.preventDefault(), f((z) => m ? z.slice(0, z.indexOf(e)) : [...z, e])) : x && R.pointerType === "touch" && (L.current = { x: R.clientX, y: R.clientY });
        },
        onPointerUp: (R) => {
          if (!x || R.pointerType !== "touch") return;
          const z = L.current;
          L.current = null, !(!z || m) && (Math.hypot(R.clientX - z.x, R.clientY - z.y) > 8 || (u(null), ke(R.clientX, R.clientY), f((te) => te.includes(e) ? te : [...te, e])));
        },
        onPointerCancel: () => {
          L.current = null;
        },
        onClick: (R) => {
          if (ns(R.currentTarget, R)) {
            R.preventDefault();
            return;
          }
          !w || !m || (R.preventDefault(), R.stopPropagation(), oe());
        },
        children: [
          i === "left" && /* @__PURE__ */ h(hi, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ X("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ h("span", { className: "ui-icon shrink-0", children: n }),
            t
          ] }),
          i === "right" && /* @__PURE__ */ h(hi, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    w && m && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ h("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: s }),
    !w && /* @__PURE__ */ h(yt.Portal, { container: A, children: /* @__PURE__ */ h(
      yt.SubContent,
      {
        ref: be,
        ...v,
        onPointerMoveCapture: Mi,
        "data-submenu-content": !0,
        "data-submenu-presentation": J == null ? void 0 : J.presentation,
        ...O ? { "data-side": i } : {},
        className: F,
        align: J ? "start" : void 0,
        sideOffset: J ? J.sideOffset : 8,
        alignOffset: J ? J.alignOffset : -4,
        collisionPadding: 8,
        style: xe,
        onPointerLeave: re.pointerLeave,
        onFocusOutside: (R) => {
          const z = R.target, te = T.current;
          if (!z || !te) return;
          const Fe = z.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!Fe) return;
          if (te.contains(z) || te.contains(Fe)) {
            R.preventDefault();
            return;
          }
          const Ce = Fe.getAttribute("aria-labelledby"), qe = Ce ? z.ownerDocument.getElementById(Ce) : null;
          qe && te.contains(qe) && R.preventDefault();
        },
        children: /* @__PURE__ */ X(ti.Provider, { value: re, children: [
          J && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ h(
            "div",
            {
              ref: P,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ h(
                Qa,
                {
                  keepOpen: !0,
                  onClick: oe,
                  icon: /* @__PURE__ */ h(js, { className: "h-3.5 w-3.5 shrink-0" }),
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
const mn = 8, Ja = { body: null }, Eu = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: s, label: o = "Context menu", theme: a, morph: l = !0 }) => {
  const f = fn(), p = a ? { theme: a, attrs: { "data-theme": a } } : f ? cs(void 0, f) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = p, m = Kt().menu.row.fs, g = D(null), w = Fo(), x = Un(), k = vn(), N = Qn() === "next", M = e && N && k ? Xt(k) : null, [V, O] = ge(!1), [ce, ie] = ge(null), y = Ec(
    N ? null : ce,
    N ? Ja : (w == null ? void 0 : w.document) ?? null
  ), [A, E] = ge([]), [T, P] = ge(null), W = Hi();
  Jr((w == null ? void 0 : w.document) ?? null, e ? { x: t, y: n } : null), he(() => {
    if (e)
      return W.setHighlighted(-1, "keyboard"), es(r);
  }, [e, r]);
  const _ = D({ left: t, top: n });
  e && (_.current = { left: t, top: n });
  const q = le(() => ({ left: _.current.left, top: _.current.top, width: 0, height: 0 }), []), L = yr({
    visible: !0,
    morph: l,
    anchor: q,
    cloneOnUnmount: !0
  }), ee = D(() => {
  }), ne = D(() => {
  }), Y = D(() => {
  });
  Ki(e, W, ee), Ve(() => {
    if (!e || W.highlightedIndex < 0 || W.pointerDriven) return;
    const de = g.current;
    $n(
      de == null ? void 0 : de.querySelector(`[data-ei="${W.highlightedIndex}"]`),
      "nearest",
      de
    );
  }, [e, W.highlightedIndex, W.pointerDriven]), Oi(e, ne), zi(e, W, ee, g, A.length > 0, Y);
  const U = D(null), S = le((de) => {
    var De;
    if (de) {
      de.addEventListener("keydown", ee.current, { capture: !0 }), de.addEventListener("wheel", ne.current, { passive: !1 });
      const Z = de.ownerDocument;
      U.current = Z, Z.addEventListener("keydown", Y.current, { capture: !0 });
    } else
      (De = U.current) == null || De.removeEventListener("keydown", Y.current, { capture: !0 }), U.current = null;
    g.current = de, ie((de == null ? void 0 : de.parentElement) ?? null), O(!!de), L(de);
  }, [L]), [ke, oe] = ge(null), [re, j] = ge(null);
  if (Ve(() => {
    var Fe;
    if (N || !e || !V || !g.current) return;
    const de = g.current, De = w ?? null, Z = (De == null ? void 0 : De.document) ?? de.ownerDocument, ye = de.parentElement ?? Z.body, Te = Ur(ye, Z), Me = De ? jn(De) : { usable: { x: 0, y: 0, width: 0, height: 0 } }, Re = kc(Te, Me.usable, Z, De), J = Te.scale.x || 1, ze = Te.scale.y || 1, se = {
      left: Te.origin.x + Re.x * J,
      top: Te.origin.y + Re.y * ze,
      right: Te.origin.x + (Re.x + Re.width) * J,
      bottom: Te.origin.y + (Re.y + Re.height) * ze
    }, Ee = de.offsetWidth * J, ve = de.offsetHeight * ze, we = mn * J, be = mn * ze, C = (Fe = s == null ? void 0 : s.current) == null ? void 0 : Fe.getBoundingClientRect(), ae = C ? Math.min(C.right, se.right) : se.right, F = C ? Math.min(C.bottom, se.bottom) : se.bottom, xe = C ? Math.max(C.left, se.left) : se.left, R = C ? Math.max(C.top, se.top) : se.top;
    let z = Math.max(R + be, _.current.top), te = Math.max(xe + we, _.current.left);
    te + Ee > ae && (te = Math.max(xe + we, ae - Ee - we)), z + ve > F && (z = Math.max(R + be, F - ve - be)), oe({ left: te, top: z });
  }, [e, V, t, n, s, w, N]), he(() => {
    !N || e || j((de) => de === null ? de : null);
  }, [N, e]), Ve(() => {
    if (!N || !e || !V || !g.current) return;
    const de = g.current, De = (w == null ? void 0 : w.document) ?? de.ownerDocument, Z = De.defaultView, ye = Xt(De);
    if (!Z || !ye || !ye.isConnected) return;
    let Te = !1, Me = 0;
    const Re = (ve) => typeof Z.requestAnimationFrame == "function" ? Z.requestAnimationFrame(ve) : Z.setTimeout(() => ve(Date.now()), 16), J = (ve) => {
      typeof Z.cancelAnimationFrame == "function" ? Z.cancelAnimationFrame(ve) : Z.clearTimeout(ve);
    }, ze = () => {
      var pe;
      if (Te || !de.isConnected) return;
      const ve = qr(ye), we = ve.viewport, be = Lr(
        { left: _.current.left, top: _.current.top, width: 0, height: 0 },
        ve.origin,
        ve.scale
      );
      if (![be.x, be.y, we.x, we.y, we.width, we.height].every(Number.isFinite)) return;
      const C = (pe = s == null ? void 0 : s.current) == null ? void 0 : pe.getBoundingClientRect(), ae = C ? Lr(
        { left: C.left, top: C.top, width: C.width, height: C.height },
        ve.origin,
        ve.scale
      ) : null, F = ae ? Math.max(ae.x, we.x) : we.x, xe = ae ? Math.max(ae.y, we.y) : we.y, R = ae ? Math.min(ae.x + ae.width, we.x + we.width) : we.x + we.width, z = ae ? Math.min(ae.y + ae.height, we.y + we.height) : we.y + we.height, te = de.offsetWidth, Fe = de.offsetHeight;
      let Ce = Math.max(xe + mn, be.y), qe = Math.max(F + mn, be.x);
      qe + te > R && (qe = Math.max(F + mn, R - te - mn)), Ce + Fe > z && (Ce = Math.max(xe + mn, z - Fe - mn)), j((We) => We && We.left === qe && We.top === Ce ? We : { left: qe, top: Ce });
    }, se = () => {
      Te || Me || (Me = Re(() => {
        Me = 0, Te || ze();
      }));
    };
    ze();
    const Ee = Gn(Z, De, {
      onChange: se,
      ignoreScrollTarget: () => !0
    });
    return () => {
      Te = !0, Me && J(Me), Ee();
    };
  }, [e, V, t, n, s, w, N]), !e) return null;
  const $e = ke ?? _.current, Ae = N ? { x: (re == null ? void 0 : re.left) ?? 0, y: (re == null ? void 0 : re.top) ?? 0 } : Ti(
    { x: $e.left, y: $e.top },
    y.origin,
    y.scale
  ), Le = N ? {
    fontSize: m,
    left: Ae.x,
    top: Ae.y,
    touchAction: "manipulation",
    visibility: re ? "visible" : "hidden"
  } : {
    fontSize: m,
    left: Ae.x,
    top: Ae.y,
    touchAction: "manipulation"
  };
  return /* @__PURE__ */ X(yt.Root, { open: e, onOpenChange: (de) => {
    de || r();
  }, modal: !1, children: [
    /* @__PURE__ */ h(yt.Trigger, { asChild: !0, children: /* @__PURE__ */ h("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ h(yt.Portal, { container: N ? M ?? void 0 : x ?? void 0, children: /* @__PURE__ */ h(Li.Provider, { value: d, children: /* @__PURE__ */ h(Ri.Provider, { value: p.attrs, children: /* @__PURE__ */ h(Ii.Provider, { value: { chain: A, setChain: E, morph: l, keyboardOpened: T, setKeyboardOpened: P }, children: /* @__PURE__ */ h(ti.Provider, { value: W, children: /* @__PURE__ */ h(
      yt.Content,
      {
        ref: S,
        onPointerMoveCapture: Mi,
        ...p.attrs,
        "aria-label": o,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: `${N ? "absolute" : "fixed"} ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom`,
        style: Le,
        onPointerLeave: W.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] });
}, Tu = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: s, children: o }) => {
  const a = br(), l = Fi(), f = D(l);
  f.current = l;
  const p = D(null), d = An(() => {
    r || e();
  }, r);
  he(() => {
    var w;
    const g = { label: bs(o), activate: () => {
      r || e();
    } };
    return p.current = g, (w = f.current) == null ? void 0 : w.register(g);
  }, []);
  const u = l && p.current ? l.items.indexOf(p.current) : -1, m = !r && u >= 0 && u === l.highlightedIndex;
  return /* @__PURE__ */ X(
    yt.Item,
    {
      "data-ei": u >= 0 ? u : void 0,
      onClick: (g) => {
        if (d.onClick(g), !r) {
          if (d.takeGhost()) {
            g.preventDefault();
            return;
          }
          d.suppressSelect() || e();
        }
      },
      onPointerDown: d.onPointerDown,
      onPointerUp: d.onPointerUp,
      onPointerCancel: d.onPointerCancel,
      onPointerMove: (g) => {
        !r && l && u >= 0 && ei(g.nativeEvent) && l.setHighlighted(u, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: a,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: o }),
        s && /* @__PURE__ */ h("span", { className: "shrink-0 ml-1 flex items-center", children: s })
      ]
    }
  );
}, Cu = () => /* @__PURE__ */ h(yt.Separator, { className: "ui-sep my-1" }), Du = (e) => /* @__PURE__ */ h(Za, { ...e, width: e.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), el = ["validation", "override", "link", "note"], tl = ["error", "warning", "info"], nl = 26, rl = 8, il = {
  validation: "error",
  override: "warning",
  link: "info",
  note: "info"
}, bo = { error: 3, warning: 2, info: 1 }, wo = { validation: 4, override: 3, link: 2, note: 1 };
function ol(e) {
  return e.severity && tl.includes(e.severity) ? e.severity : il[e.kind] ?? "info";
}
function ks(e) {
  if (e == null || !Number.isFinite(e)) return 1;
  const t = Math.floor(e);
  return t <= 0 ? 0 : t;
}
function sl(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  for (const m of e ?? []) {
    if (!m) continue;
    const g = String(m.label ?? "").trim(), w = ks(m.count);
    if (!g || w <= 0) continue;
    const x = el.includes(m.kind) ? m.kind : "note", k = ol({ kind: x, severity: m.severity }), v = m.detail == null ? void 0 : String(m.detail).trim() || void 0, N = `${x}\0${k}\0${g}\0${v ?? ""}`, M = n.get(N);
    if (M !== void 0) {
      t[M] = { ...t[M], count: t[M].count + w };
      continue;
    }
    n.set(N, t.length), t.push({ kind: x, severity: k, label: g, count: w, ...v ? { detail: v } : {} });
  }
  t.sort((m, g) => bo[g.severity] - bo[m.severity] || wo[g.kind] - wo[m.kind] || m.label.localeCompare(g.label));
  let r = 0, i = 0, s = 0, o = 0;
  for (const m of t)
    o += m.count, m.severity === "error" ? r += m.count : m.severity === "warning" ? i += m.count : s += m.count;
  const a = t[0] ?? null, l = [];
  r > 0 && l.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && l.push(`${i} ${i === 1 ? "warning" : "warnings"}`), s > 0 && l.push(`${s} ${s === 1 ? "note" : "notes"}`);
  const f = t.map((m) => {
    const g = m.count > 1 ? ` (×${m.count})` : "", w = m.detail ? ` — ${m.detail}` : "";
    return `${m.label}${g}${w}`;
  }).join("; "), p = l.length > 0 ? `${l.join(", ")}${f ? ` · ${f}` : ""}` : "", d = a ? `${a.label}${a.count > 1 ? ` ×${a.count}` : ""}` : "", u = t.length > 1 ? ` +${t.length - 1} more` : "";
  return {
    items: t,
    primary: a,
    errorCount: r,
    warningCount: i,
    infoCount: s,
    totalCount: o,
    hasErrors: r > 0,
    text: p,
    shortText: `${d}${u}`.trim()
  };
}
function cl(e) {
  const t = ks(e);
  return t > 9 ? "9+" : String(t);
}
function al(e, t = "light") {
  return e === "error" ? t === "dark" ? "#fca5a5" : "#b91c1c" : e === "warning" ? t === "dark" ? "#fbbf24" : "#b45309" : t === "dark" ? "#93c5fd" : "#1d4ed8";
}
function ll(e, t = nl) {
  const n = Math.max(0, e.width), r = Math.max(0, e.height), i = Math.min(n, Math.max(0, t)), s = Math.min(rl, Math.max(0, r * 0.35)), o = Math.max(0, r - s), a = Math.max(8, Math.min(12, o - 4)), f = i >= a + 11 ? n - i + 2 : n - i + Math.max(0, (i - a) / 2), p = Math.max(0, (o - a) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: f,
    markerY: p,
    markerSize: a,
    bottomGuard: s
  };
}
function xo(e, t, n, r, i, s) {
  const o = Math.min(s, r / 2, i / 2);
  e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + r - o, n), e.quadraticCurveTo(t + r, n, t + r, n + o), e.lineTo(t + r, n + i - o), e.quadraticCurveTo(t + r, n + i, t + r - o, n + i), e.lineTo(t + o, n + i), e.quadraticCurveTo(t, n + i, t, n + i - o), e.lineTo(t, n + o), e.quadraticCurveTo(t, n, t + o, n), e.closePath();
}
function Nu(e, t, n, r = "light") {
  const i = n.primary;
  if (!i) return;
  const { rect: s, theme: o } = t, a = ll(s);
  if (a.laneWidth < 12) return;
  const l = al(i.severity, r), f = s.x + a.laneX, p = s.x + a.markerX, d = s.y + a.markerY, u = a.markerSize, m = !!t.highlighted || (t.hoverAmount ?? 0) > 0.05;
  e.save(), e.globalAlpha = 1, m && (e.fillStyle = l, e.globalAlpha = 0.13, xo(e, f + 1, s.y + 2, a.laneWidth - 2, s.height - a.bottomGuard - 4, 4), e.fill(), e.globalAlpha = 1), e.strokeStyle = l, e.fillStyle = l, e.lineWidth = 1.25, e.lineCap = "round", e.lineJoin = "round";
  const g = p + u / 2, w = d + u / 2, x = u * 0.42;
  if (i.kind === "validation" ? (i.severity === "error" ? (e.beginPath(), e.arc(g, w, x, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), e.moveTo(g, w - x), e.lineTo(g + x, w + x * 0.86), e.lineTo(g - x, w + x * 0.86), e.closePath(), e.stroke()), e.beginPath(), e.moveTo(g, w - x * 0.46), e.lineTo(g, w + x * 0.12), e.stroke(), e.beginPath(), e.arc(g, w + x * 0.52, 0.75, 0, Math.PI * 2), e.fill()) : i.kind === "override" ? (e.beginPath(), e.moveTo(g, w - x), e.lineTo(g + x, w), e.lineTo(g, w + x), e.lineTo(g - x, w), e.closePath(), e.stroke(), e.beginPath(), e.arc(g, w, 1.25, 0, Math.PI * 2), e.fill()) : i.kind === "link" ? (e.beginPath(), e.arc(g - x * 0.38, w, x * 0.56, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(g + x * 0.38, w, x * 0.56, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), xo(e, g - x, w - x * 0.86, x * 2, x * 1.72, 2), e.stroke(), e.beginPath(), e.moveTo(g - x * 0.48, w - x * 0.34), e.lineTo(g + x * 0.48, w - x * 0.34), e.moveTo(g - x * 0.48, w + x * 0.16), e.lineTo(g + x * 0.22, w + x * 0.16), e.stroke()), i.count > 1) {
    const k = cl(i.count);
    e.font = `600 9px ${o.fontFamily}`, e.textAlign = "left", e.textBaseline = "middle", e.fillText(k, p + a.markerSize + 1, w + 0.5);
  }
  e.restore();
}
const ul = {
  light: "rgba(24, 24, 27, 0.03)",
  dark: "rgba(0, 0, 0, 0.22)"
};
function $u(e, t) {
  return e !== void 0 ? e ?? null : t ?? null;
}
function Au(e) {
  return !(!e.focusMode || e.focusRow == null || e.row === e.focusRow || e.highlighted || e.priority);
}
function Mu(e = "light") {
  return ul[e];
}
const dl = {
  validation: "Validation",
  override: "Override",
  link: "Link",
  note: "Note"
};
function fl(e) {
  return e === "error" ? "text-[color:var(--ui-danger-text)]" : e === "warning" ? "text-[color:var(--ui-warning-text,var(--ui-text-strong))]" : "text-[color:var(--ui-text-muted)]";
}
function hl({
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
  return e === "validation" ? /* @__PURE__ */ X("svg", { ...r, children: [
    t === "error" ? /* @__PURE__ */ h("circle", { cx: "12", cy: "12", r: "8.5" }) : /* @__PURE__ */ h("path", { d: "M12 4 20.5 19H3.5Z" }),
    /* @__PURE__ */ h("path", { d: "M12 8.2v4.4" }),
    /* @__PURE__ */ h("path", { d: "M12 15.7h.01" })
  ] }) : e === "override" ? /* @__PURE__ */ X("svg", { ...r, children: [
    /* @__PURE__ */ h("path", { d: "M12 3.5 20.5 12 12 20.5 3.5 12Z" }),
    /* @__PURE__ */ h("path", { d: "M12 12h.01" })
  ] }) : e === "link" ? /* @__PURE__ */ X("svg", { ...r, children: [
    /* @__PURE__ */ h("circle", { cx: "9", cy: "12", r: "4.2" }),
    /* @__PURE__ */ h("circle", { cx: "15", cy: "12", r: "4.2" })
  ] }) : /* @__PURE__ */ X("svg", { ...r, children: [
    /* @__PURE__ */ h("rect", { x: "4", y: "5", width: "16", height: "12", rx: "2" }),
    /* @__PURE__ */ h("path", { d: "M7.5 9h9M7.5 12.5h6" })
  ] });
}
function Lu({
  annotations: e,
  summary: t,
  compact: n = !1,
  className: r = "",
  testId: i
}) {
  const s = je(() => t ?? sl(e), [t, e]);
  return s.items.length === 0 ? null : /* @__PURE__ */ h(
    "ul",
    {
      "data-glide-annotation-summary": "",
      "data-testid": i,
      "aria-label": s.text,
      className: `flex min-w-0 flex-col ${n ? "gap-1" : "gap-1.5"} ${r}`,
      children: s.items.map((o, a) => /* @__PURE__ */ X(
        "li",
        {
          "data-annotation-kind": o.kind,
          "data-annotation-severity": o.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ h("span", { className: `mt-[1px] shrink-0 ${fl(o.severity)}`, children: /* @__PURE__ */ h(hl, { kind: o.kind, severity: o.severity, size: n ? 13 : 14 }) }),
            /* @__PURE__ */ X("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ X("span", { className: `flex flex-wrap items-baseline gap-x-1.5 gap-y-0 ${n ? "text-[11px]" : "text-xs"}`, children: [
                /* @__PURE__ */ h("span", { className: "shrink-0 text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: dl[o.kind] ?? o.kind }),
                /* @__PURE__ */ h("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: o.label }),
                o.count > 1 && /* @__PURE__ */ X(
                  "span",
                  {
                    "data-annotation-count": o.count,
                    className: "shrink-0 rounded bg-[var(--ui-card-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-muted)]",
                    children: [
                      "×",
                      o.count
                    ]
                  }
                )
              ] }),
              o.detail && /* @__PURE__ */ h("span", { className: "mt-0.5 block break-words text-[11px] leading-4 text-[color:var(--ui-text-muted)]", children: o.detail })
            ] })
          ]
        },
        `${o.kind}:${o.severity}:${o.label}:${a}`
      ))
    }
  );
}
function Ru({
  open: e,
  anchorRect: t,
  anchorRef: n,
  label: r,
  interactive: i = !1,
  onClose: s,
  children: o,
  dataAttr: a = "data-glide-peek",
  panelRef: l,
  role: f,
  testId: p,
  mode: d
}) {
  const [u, m] = ge(null), g = D(null), w = l ?? g, x = D(null), k = vn(), v = Un(), N = Qn(), M = e && N === "next" && k ? Xt(k) : null, V = N === "next" ? M : v ?? (k == null ? void 0 : k.body) ?? null, O = fn(), ce = Kt(), ie = ce.menu.actionButton.box, y = ce.menu.actionButton.glyph, A = t ? `${t.left},${t.top},${t.width},${t.height}` : "", E = je(
    () => ({ current: t }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [A]
  );
  E.current = t, he(() => {
    e || m(null);
  }, [e]);
  const T = D(e);
  Ve(() => {
    e && !T.current && m((L) => L && null), T.current = e;
  }, [e]);
  const P = le(() => {
    const L = E.current;
    return L ? { x: L.left, y: L.top, width: L.width, height: L.height } : null;
  }, [E]);
  Ni({
    anchorRef: n,
    panelRef: w,
    open: e && N === "legacy",
    anchorRectRef: E,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: m
  }), Zr({
    anchor: P,
    panelRef: w,
    layer: M,
    open: e && t !== null && N === "next",
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    refreshKey: A,
    onPosition: (L) => m({
      top: L.top,
      left: L.left,
      maxH: L.maxH,
      side: L.side === "top" ? "top" : "bottom",
      ready: L.ready
    })
  });
  const W = yr({
    visible: e,
    anchor: () => t,
    ref: w,
    cloneOnUnmount: !1
  });
  if (he(() => {
    if (!e || !i) return;
    const L = requestAnimationFrame(() => {
      var ee;
      return (ee = x.current) == null ? void 0 : ee.focus();
    });
    return () => cancelAnimationFrame(L);
  }, [e, i]), !e || !t || !V) return null;
  const _ = f ?? (i ? "region" : "tooltip"), q = Math.min(360, Math.max(180, t.width));
  return xi(
    /* @__PURE__ */ X(
      "div",
      {
        ref: W,
        "data-mode": d ?? (O == null ? void 0 : O.mode),
        "data-accent": O == null ? void 0 : O.accent,
        "data-surface": O == null ? void 0 : O.surface,
        "data-context": O == null ? void 0 : O.context,
        "data-testid": p,
        [a]: "",
        role: _,
        "aria-label": r,
        style: {
          position: N === "next" ? "absolute" : "fixed",
          top: (u == null ? void 0 : u.top) ?? 0,
          left: (u == null ? void 0 : u.left) ?? 8,
          width: "max-content",
          minWidth: Math.min(q, 320),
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
          i && /* @__PURE__ */ X("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
            /* @__PURE__ */ h("span", { className: "min-w-0 truncate text-[11px] font-semibold text-[color:var(--ui-text-strong)]", children: r }),
            /* @__PURE__ */ h(
              Bt,
              {
                ref: x,
                "aria-label": "Close preview",
                "data-glide-peek-close": "",
                onClick: () => s == null ? void 0 : s(),
                style: { width: ie, height: ie },
                className: "inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
                children: /* @__PURE__ */ h("svg", { width: y, height: y, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ h("path", { d: "M6 6l12 12M18 6 6 18" }) })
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
const gl = "position:fixed;left:0;top:0;width:0;height:0;overflow:visible;", ml = "position:fixed;left:0;top:0;width:0;height:0;overflow:visible;z-index:9999;";
function ko(e, t) {
  const n = e.createElement("div");
  return n.setAttribute("data-glide-overlay-layer", ""), n.style.cssText = t, n;
}
function Pu(e) {
  var o;
  const { host: t, doc: n } = e;
  if (!n) return null;
  const r = (o = t == null ? void 0 : t.closest) == null ? void 0 : o.call(t, '[role="dialog"]');
  if (r && r.isConnected) {
    const a = ko(n, gl);
    return r.appendChild(a), {
      layer: a,
      dispose: () => {
        a.parentNode && a.parentNode.removeChild(a);
      }
    };
  }
  if (e.resolvePortal) {
    const a = e.resolvePortal(n);
    return a ? { layer: a, dispose: () => {
    } } : null;
  }
  const i = n.body ?? n.documentElement;
  if (!i) return null;
  const s = ko(n, ml);
  return i.appendChild(s), {
    layer: s,
    dispose: () => {
      s.parentNode && s.parentNode.removeChild(s);
    }
  };
}
function Vr(e = "md") {
  return `${e === "sm" ? "px-2 py-1.5 text-xs leading-4" : "px-3 py-1.5 text-xs leading-4"} [@media(pointer:coarse)]:leading-5 ui-input ui-touch-editable`;
}
function Bi(e = "md") {
  const t = Kt(), n = t.input[e];
  return {
    padding: `${n.py}px ${n.px}px`,
    fontSize: t.coarse ? Ro : `${n.fs}px`,
    lineHeight: `${t.coarse ? Math.max(20, n.lineHeight) : n.lineHeight}px`
  };
}
const pl = "a[href], area[href], button, input, select, textarea, [tabindex]";
function So(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function Ss(e) {
  if (!e) return !0;
  const t = e.ownerDocument, n = t.activeElement;
  return !n || n === t.body || n === t.documentElement ? !0 : e.contains(n);
}
function Es(e, t) {
  if (t && So(t)) {
    t.focus({ preventScroll: !0 });
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(pl))
      if (So(r)) {
        r.focus({ preventScroll: !0 });
        return;
      }
  }
}
function yi(e) {
  const { button: t, coarse: n } = Xr();
  return n ? Math.max(e, Math.round(e * (t.minimal.fs / 12))) : e;
}
function _i({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: s,
  shrink: o = !1,
  stretch: a = !1,
  className: l = "",
  style: f,
  ...p
}) {
  const d = D(null), u = yi(n), m = yi(t === "auto" ? 0 : t), g = t === "auto" ? "auto" : m, w = D(null), [x, k] = ge(null), v = (y) => {
    d.current = y, typeof s == "function" ? s(y) : s && (s.current = y);
  };
  Ve(() => {
    if (e) return;
    const y = d.current;
    if (!y || (w.current = y.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const A = new ResizeObserver(() => {
      w.current = y.getBoundingClientRect().width;
    });
    return A.observe(y), () => A.disconnect();
  }, [e]), Ve(() => {
    if (!e || g !== "auto") {
      k(null);
      return;
    }
    k(w.current);
    const y = requestAnimationFrame(() => k(null));
    return () => cancelAnimationFrame(y);
  }, [e, g]);
  const [N, M] = ge(!1), [V, O] = ge(null), ce = D(!1);
  Ve(() => {
    if (e) {
      ce.current = !0, M(!1), O(null);
      return;
    }
    if (!ce.current || g !== "auto") return;
    ce.current = !1, M(!0);
    let y = 0, A = 0;
    return (() => {
      var W;
      const T = (W = d.current) == null ? void 0 : W.firstElementChild, P = (T == null ? void 0 : T.getBoundingClientRect().width) ?? 0;
      P > 0 ? (y = requestAnimationFrame(() => O(P)), A = window.setTimeout(() => {
        M(!1), O(null);
      }, rn + 30)) : M(!1);
    })(), () => {
      cancelAnimationFrame(y), window.clearTimeout(A);
    };
  }, [e, g]);
  const ie = e ? x ?? u : N ? V ?? u : g === "auto" ? "auto" : g;
  return /* @__PURE__ */ X(
    "div",
    {
      ...p,
      ref: v,
      className: `relative ${a ? "flex" : "inline-flex"} ${o ? "shrink-0" : ""} ${l}`,
      style: {
        ...f,
        width: a ? "100%" : ie,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ h(
          "div",
          {
            className: `${a ? "w-full" : g === "auto" ? "w-auto" : "w-full"} origin-left ${e ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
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
function yl(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function vl(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function bl(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function wl(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function xl(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), i = (e.detail || "").toLowerCase(), s = ((t == null ? void 0 : t.label) || "").toLowerCase(), o = e.fields || [], a = [
    r,
    i,
    s,
    e.keywords || "",
    ...o.map((l) => l.value.toLowerCase())
  ].join(`
`);
  if (!n.every((l) => a.includes(l))) return { matched: !1 };
  if (n.every((l) => r.includes(l) || s.includes(l))) return { matched: !0 };
  for (const l of n) {
    const f = o.find((p) => p.value.toLowerCase().includes(l));
    if (f) {
      const p = f.value.trim();
      return { matched: !0, detail: `${f.label}: ${p.length > 48 ? `${p.slice(0, 47)}…` : p}` };
    }
    if (i.includes(l)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function Ts(e, t, n) {
  const r = wl(n), i = r.length > 0, s = new Map(t.map((f) => [f.key, f])), o = [];
  for (const f of e) {
    const { matched: p, detail: d } = xl(f, f.group ? s.get(f.group) : void 0, r);
    p && o.push({ item: f, detail: d });
  }
  const a = new Set(o.map((f) => f.item.group).filter(Boolean)), l = i ? t.filter((f) => a.has(f.key) || f.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: o, visibleGroups: l, hasQuery: i };
}
function kl(e) {
  var p;
  const { hits: t, visibleGroups: n, hasQuery: r } = Ts(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const s = e.items.filter((d) => d.pinned), o = e.items.filter((d) => !d.pinned), a = t.filter((d) => d.item.pinned), l = t.filter((d) => !d.item.pinned);
  if (!r) {
    for (const d of s) i.push({ kind: "item", hit: { item: d } });
    if (e.browseAll) {
      for (const d of o) i.push({ kind: "item", hit: { item: d } });
      return i;
    }
    if (e.browseGroups !== !1)
      for (const d of n) {
        i.push({ kind: "group", group: d });
        const u = ((p = e.expandedGroups) == null ? void 0 : p.has(d.key)) ?? !1;
        if (e.includeGroupItems)
          for (const m of o)
            m.group === d.key && i.push({ kind: "item", hit: { item: m }, hidden: !u });
        else if (u)
          for (const m of o)
            m.group === d.key && i.push({ kind: "item", hit: { item: m } });
      }
    return i;
  }
  for (const d of a) i.push({ kind: "item", hit: d });
  const f = /* @__PURE__ */ new Set();
  for (const d of n) {
    i.push({ kind: "group", group: d }), f.add(d.key);
    for (const u of l)
      u.item.group === d.key && i.push({ kind: "item", hit: u });
  }
  for (const d of l)
    (!d.item.group || !f.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((d, u) => {
    i.push({ kind: "action", label: d, actionIndex: u });
  })), i;
}
const Sl = _t.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: s, style: o, buttonRef: a, onActivate: l, onEscape: f, onTab: p }, d) {
  const u = An(() => {
  }, !1), m = le((g) => {
    a == null || a(g), typeof d == "function" ? d(g) : d && (d.current = g);
  }, [a, d]);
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
      onMouseDown: (g) => {
        g.preventDefault(), g.stopPropagation();
      },
      onPointerDown: (g) => {
        g.stopPropagation(), u.onPointerDown(g);
      },
      onPointerUp: (g) => {
        g.stopPropagation(), u.onPointerUp(g);
      },
      onPointerCancel: (g) => {
        g.stopPropagation(), u.onPointerCancel();
      },
      onClick: (g) => {
        g.preventDefault(), g.stopPropagation(), u.onClick(g), !u.takeGhost() && l();
      },
      onKeyDown: (g) => {
        g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), f()) : g.key === "Tab" && (g.preventDefault(), g.stopPropagation(), p(g.shiftKey));
      },
      children: /* @__PURE__ */ h(Ys, { size: i, "aria-hidden": "true" })
    }
  );
});
function El({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: s,
  triggerVariant: o = "primary",
  triggerClassName: a,
  placeholder: l = "Search…",
  query: f,
  onQueryChange: p,
  onSelect: d,
  onSelectGroup: u,
  onClose: m,
  closeOnSelect: g = !0,
  openOnFocus: w = !0,
  expandableGroups: x = !1,
  browseExpanded: k = !1,
  groupExpandMode: v = "multiple",
  browseAll: N = !1,
  selectedId: M,
  autoFocus: V = !0,
  collapsedWidth: O = 128,
  expandedWidth: ce = 288,
  panelWidth: ie,
  panelMinWidth: y,
  keepAllRows: A = !1,
  maxMenuHeight: E = 420,
  theme: T = "light",
  morph: P = !0,
  emptyTitle: W,
  emptyHint: _,
  renderEmpty: q,
  emptyActions: L,
  leadingActions: ee,
  hideLeadingOnEmpty: ne = !1,
  footerActions: Y,
  fieldActions: U,
  multiple: S,
  open: ke,
  onOpenChange: oe,
  hideTrigger: re = !1,
  anchorRef: j,
  portalTarget: $e,
  renderTrigger: Ae,
  renderItem: Le,
  editRecord: de,
  onEditPendingChange: De,
  onEditExitTab: Z,
  highlightOnOpen: ye = !0,
  ref: Te
}) {
  const Me = f !== void 0, Re = wi(), [J, ze] = ge(""), se = Me ? f : J, Ee = le((c) => {
    Me || ze(c), p == null || p(c);
  }, [Me, p]), ve = ke !== void 0, [we, be] = ge(!1), C = ve ? ke : we, ae = le((c) => {
    ve || be(c), oe == null || oe(c);
  }, [ve, oe]), [F, xe] = ge(n === "inline"), R = je(() => t.map((c) => c.key).join("\0"), [t]), z = je(() => new Set(R ? R.split("\0") : []), [R]), [te, Fe] = ge(() => k ? z : /* @__PURE__ */ new Set()), [Ce, qe] = ge(!1), [pe, We] = ge(0), st = D(0), nt = D(!1), ct = D(null), ut = D(null), He = le((c, b = "keyboard") => {
    const H = b === "pointer";
    st.current === c && nt.current === H || (st.current = c, nt.current = H, We(c));
  }, []), St = le((c, b) => {
    ei(b.nativeEvent) && He(c, "pointer");
  }, [He]), Xe = D(null), At = D(null), on = D(null), dt = D(null), Mt = D(null), Et = D(0), rt = vn();
  Jr(rt);
  const ft = vr({ enabled: C }), Zt = D(ft.viewport);
  Zt.current = ft.viewport;
  const Vt = Un(), vt = Qn(), [zt, I] = ge(!1), Q = (C || zt) && vt === "next" && rt ? Xt(rt) : null, ue = D(vt);
  ue.current = vt;
  const Se = D(C), tt = D(C);
  Se.current = C;
  const Pe = Pi(), Qe = Kt(), Je = br(), it = Va(), wt = vs(), wr = Bi("sm"), Zn = yi(ce), Lt = Qe.iconButton, Tt = Qe.menu.editLane.box, xr = Qe.menu.editLane.glyph, bn = 8 + (((U == null ? void 0 : U.length) || 0) + (se ? 1 : 0)) * (Lt.box + 2), [Pt, Jt] = ge({ top: 0, left: 0, maxH: 288, ready: !1 }), [Mn, sn] = ge(0), It = re && ie == null, kr = C && (!It || Mn > 0), Sr = le(() => {
    var me;
    const c = Mt.current;
    if (c) return c;
    const b = (j == null ? void 0 : j.current) ?? Xe.current;
    if (!b || !b.isConnected) return null;
    const H = (me = b.closest) == null ? void 0 : me.call(b, "[data-glide-overlay]"), G = (H && H.isConnected ? H : b).getBoundingClientRect();
    return { left: G.left, top: G.top, width: G.width, height: G.height };
  }, [j]), qt = le(() => {
    const c = Sr();
    return c ? { x: c.left, y: c.top, width: c.width, height: c.height } : null;
  }, [Sr]), wn = je(() => ({
    get current() {
      var G;
      const c = Mt.current;
      if (c) return c;
      const b = (j == null ? void 0 : j.current) ?? Xe.current;
      if (!b || !b.isConnected) return null;
      const H = (G = b.closest) == null ? void 0 : G.call(b, "[data-glide-overlay]");
      if (!H || !H.isConnected) return null;
      const K = H.getBoundingClientRect();
      return { left: K.left, top: K.top, width: K.width, height: K.height };
    }
  }), [j]), [Ln, Jn] = ge(0);
  Ni({
    anchorRef: j ?? Xe,
    panelRef: dt,
    open: kr && vt === "legacy",
    maxHeight: E,
    anchorRectRef: wn,
    onPosition: (c) => Jt({ top: c.top, left: c.left, maxH: c.maxH, ready: c.ready })
  }), Zr({
    anchor: qt,
    anchorElement: j ?? Xe,
    panelRef: dt,
    layer: Q,
    open: kr && vt === "next",
    maxHeight: E,
    refreshKey: Ln,
    onPosition: (c) => Jt({ top: c.top, left: c.left, maxH: c.maxH, ready: c.ready })
  }), Ve(() => {
    C && !tt.current && Jt((c) => c.ready ? { ...c, ready: !1 } : c), tt.current = C;
  }, [C]), Ve(() => {
    const c = (j == null ? void 0 : j.current) ?? Xe.current;
    !C || !c || sn(c.getBoundingClientRect().width);
  }, [C, F, j]), he(() => {
    C && I(!0);
  }, [C]);
  const cn = yr({
    visible: C,
    morph: P,
    anchor: () => {
      const c = (j == null ? void 0 : j.current) ?? Xe.current;
      if (!c || !c.isConnected) return null;
      const b = c.getBoundingClientRect();
      return { left: b.left, top: b.top, width: b.width, height: b.height };
    },
    ref: dt,
    cloneOnUnmount: !0,
    onClosed: () => {
      I(!1), Jt((c) => c.ready ? { ...c, ready: !1 } : c);
    }
  });
  he(() => {
    var b;
    if (!zt) return;
    const c = (b = dt.current) == null ? void 0 : b.querySelector("[data-search-scroller]");
    if (c)
      return $i(c);
  }, [zt]);
  const er = (L || []).map(
    (c) => typeof c.label == "function" ? c.label(se) : c.label
  ), Ue = je(
    () => kl({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: A ? "" : se,
      browseGroups: w || k || x,
      browseAll: N,
      expandedGroups: te,
      emptyActionLabels: er
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, se, A, w, k, x, N, te, er.join("\0")]
  ), en = je(
    () => (ee || []).map((c, b) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(se) : c.label,
      actionIndex: b,
      source: "leading"
    })),
    [ee, se]
  ), Rn = je(
    () => (Y || []).map((c, b) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(se) : c.label,
      actionIndex: b,
      source: "footer"
    })),
    [Y, se]
  ), Wt = Ue.some((c) => c.kind === "empty"), Pn = en.length > 0 && !(ne && Wt), at = Pn ? en.length : 0, Ct = je(
    () => [...Pn ? en : [], ...Ue, ...Rn],
    [Pn, en, Ue, Rn]
  ), xn = !!u || x && !se.trim(), Ft = je(
    () => Ct.map((c, b) => ({ row: c, index: b })).filter((c) => !(c.row.kind === "empty" || c.row.kind === "item" && c.row.hidden || c.row.kind === "group" && !xn)),
    [Ct, xn]
  ), Er = (x || k) && !se.trim(), Tr = C && pe >= 0 && Ft.some((c) => c.index === pe) ? `${Re}-opt-${pe}` : void 0, gt = !!S, tr = je(
    () => e.filter((c) => c.checkable !== !1).map((c) => c.id),
    [e]
  ), kn = je(() => se.trim() ? Ts(e, t, se).hits.filter((c) => c.item.checkable !== !1).map((c) => c.item.id) : tr, [e, t, se, tr]), xt = je(() => new Set(kn), [kn]), In = je(() => {
    const c = new Set((S == null ? void 0 : S.disabledIds) ?? []);
    for (const b of e) b.disabled && c.add(b.id);
    return Array.from(c);
  }, [e, S == null ? void 0 : S.disabledIds]), Ye = us({
    mode: (S == null ? void 0 : S.mode) ?? "draft",
    selectedIds: (S == null ? void 0 : S.selectedIds) ?? fs,
    itemIds: tr,
    visibleIds: kn,
    max: S == null ? void 0 : S.max,
    disabledIds: In,
    indicator: S == null ? void 0 : S.indicator,
    onCommit: S == null ? void 0 : S.onCommit,
    onDraftChange: S == null ? void 0 : S.onDraftChange,
    onToggle: S == null ? void 0 : S.onToggle
  }), Sn = D(Ye.reset);
  Sn.current = Ye.reset;
  const nr = typeof (S == null ? void 0 : S.commitLabel) == "function" ? S.commitLabel(Ye.count) : (S == null ? void 0 : S.commitLabel) ?? `Select ${Ye.count}`, [mt, rr] = ge(null), Dt = D(null), En = D(!0), Ot = D(De);
  Ot.current = De, he(() => (En.current = !0, () => {
    var c;
    En.current = !1, Dt.current && (Dt.current = null, (c = Ot.current) == null || c.call(Ot, !1));
  }), []);
  const hn = D(/* @__PURE__ */ new Map()), $ = D(null), [B, fe] = ge({}), [Ne, Ie] = ge(null), Be = je(
    () => new Set((S == null ? void 0 : S.disabledIds) ?? []),
    [S == null ? void 0 : S.disabledIds]
  ), et = le((c) => !!c.disabled || gt && Be.has(c.id), [gt, Be]), Ke = le((c) => {
    if (!c || c.kind !== "item" || c.hidden) return null;
    const b = c.hit.item;
    if (!yl(b) || et(b)) return null;
    const H = vl(b, de);
    return H ? { item: b, action: H } : null;
  }, [de, et]), bt = je(() => {
    if (!de || mt) return [];
    const c = [];
    return Ue.forEach((b, H) => {
      const K = Ke(b);
      K && c.push({ item: K.item, rowIndex: at + H, action: K.action });
    }), c;
  }, [de, mt, Ue, at, Ke]), Rt = je(
    () => kt ? bt : bt.filter((c) => c.rowIndex === pe),
    [bt, pe]
  ), Nt = le(() => {
    const c = dt.current;
    if (!c) return;
    const b = c.getBoundingClientRect(), H = c.querySelector("[data-search-scroller]"), K = (H == null ? void 0 : H.getBoundingClientRect()) ?? b;
    let G = K.top;
    for (const Ge of c.querySelectorAll("[data-sticky-header]"))
      for (const Ze of Array.from(Ge.children)) {
        const ht = Ze.getBoundingClientRect();
        ht.height > 0 && ht.top <= K.top + 1 && ht.bottom > G && ht.bottom < K.bottom && (G = Math.min(ht.bottom, K.bottom));
      }
    const me = {
      top: Math.round(Math.max(0, G - b.top)),
      right: Math.round(Math.max(0, b.right - K.right)),
      bottom: Math.round(Math.max(0, b.bottom - K.bottom)),
      left: Math.round(Math.max(0, K.left - b.left))
    };
    Ie((Ge) => JSON.stringify(Ge) === JSON.stringify(me) ? Ge : me);
    const Oe = new Set(Rt.map((Ge) => Ge.item.id)), _e = {};
    for (const Ge of bt) {
      if (!Oe.has(Ge.item.id)) continue;
      const Ze = c.querySelector(`[data-search-row="${Ge.rowIndex}"]`);
      if (!Ze) continue;
      const ht = Ze.querySelector("[data-search-edit-slot]"), pt = Ze.getBoundingClientRect(), ln = ht ? ht.getBoundingClientRect() : null, jt = ln ?? {
        top: pt.top + (pt.height - Tt) / 2,
        bottom: pt.top + (pt.height + Tt) / 2,
        left: pt.right - Tt - 4,
        width: Tt,
        height: Tt
      };
      jt.bottom <= G || jt.top >= K.bottom || (_e[Ge.item.id] = {
        top: Math.round(jt.top - b.top),
        left: Math.round(jt.left - b.left),
        width: Math.round(ln ? jt.width : Tt),
        height: Math.round(ln ? jt.height : Tt)
      });
    }
    fe((Ge) => JSON.stringify(Ge) === JSON.stringify(_e) ? Ge : _e);
  }, [bt, Rt, Tt]);
  Ve(() => {
    !C || mt || !de || Nt();
  }, [C, mt, de, Nt, Ue, te, pe, se, Pt.ready, Pt.left, Pt.top, e, Ye.count]), he(() => {
    var G, me;
    if (!C || mt || !de) return;
    const c = (G = dt.current) == null ? void 0 : G.querySelector("[data-search-scroller]");
    if (!c) return;
    let b = 0;
    const H = () => {
      b || (b = requestAnimationFrame(() => {
        b = 0, Nt();
      }));
    };
    c.addEventListener("scroll", H, { passive: !0 }), window.addEventListener("resize", H);
    let K = null;
    if (typeof ResizeObserver < "u") {
      K = new ResizeObserver(H), K.observe(c);
      for (const Oe of ((me = dt.current) == null ? void 0 : me.querySelectorAll("[data-search-group-items]")) ?? [])
        K.observe(Oe);
    }
    return () => {
      c.removeEventListener("scroll", H), window.removeEventListener("resize", H), K == null || K.disconnect(), b && cancelAnimationFrame(b);
    };
  }, [C, mt, de, Nt, te]);
  const gn = le(() => {
    const c = (j == null ? void 0 : j.current) ?? Xe.current;
    if (!c) return null;
    const b = [];
    At.current && b.push(At.current), b.push(...Array.from(c.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const H of b) {
      if (!H.isConnected || H.getAttribute("tabindex") === "-1" || H.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const K = H.ownerDocument.defaultView;
      if (K) {
        const G = K.getComputedStyle(H);
        if (G.display === "none" || G.visibility === "hidden") continue;
      }
      return H;
    }
    return null;
  }, [j]), tn = le(() => {
    var c;
    (c = gn()) == null || c.focus({ preventScroll: !0 });
  }, [gn]), Fn = le((c) => {
    var Oe;
    if (Dt.current) return;
    const b = Ue.find((_e) => _e.kind === "item" && !_e.hidden && _e.hit.item.id === c), H = Ke(b);
    if (!H) return;
    const { item: K, action: G } = H;
    Dt.current = c, rr(c), (Oe = Ot.current) == null || Oe.call(Ot, !0);
    let me;
    try {
      me = Promise.resolve(G.open());
    } catch {
      me = Promise.resolve("unavailable");
    }
    me.catch(() => "unavailable").then(() => {
      var pt, ln, jt;
      if (!En.current) return;
      Dt.current = null, rr(null), (pt = Ot.current) == null || pt.call(Ot, !1);
      const _e = ((ln = (j == null ? void 0 : j.current) ?? Xe.current) == null ? void 0 : ln.ownerDocument) ?? document, Ge = _e.activeElement, Ze = Ge instanceof Element ? Ge : null;
      (!Ze || Ze === _e.body || Ze === _e.documentElement || !!((jt = Ze.closest) != null && jt.call(Ze, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && tn();
    });
  }, [Ue, Ke, tn, j]), ri = le((c) => {
    const b = hn.current.get(c);
    return !b || !b.isConnected ? !1 : (b.focus({ preventScroll: !0 }), !0);
  }, []), As = le(() => {
    tn();
  }, [tn]), Ms = le((c) => {
    if (Z) {
      Z(c);
      return;
    }
    const b = gn();
    if (b) {
      const H = ur(b), K = c ? H.prev[0] : H.next[0];
      K ? K.focus() : b.blur();
    }
  }, [Z, gn]), $t = le((c = !0) => {
    var b;
    Dt.current || (ae(!1), n === "expandable" && ((b = At.current) == null || b.blur(), xe(!1), c && requestAnimationFrame(() => {
      Ss(Xe.current) && Es(Xe.current, on.current);
    })), ve || Ee(""), He(0), Fe(k ? z : /* @__PURE__ */ new Set()), m == null || m());
  }, [n, m, Ee, k, z, ve, ae]);
  he(() => {
    if (se.trim() || !k) {
      Fe((c) => c.size ? /* @__PURE__ */ new Set() : c);
      return;
    }
    Fe((c) => c.size === z.size && [...z].every((b) => c.has(b)) ? c : z);
  }, [se, k, z]);
  const Cr = D(!1), Hn = D(!1);
  Ve(() => {
    if (!C) {
      Cr.current = !1, Hn.current = !1, qe(!1), k || Fe((G) => G.size ? /* @__PURE__ */ new Set() : G);
      return;
    }
    if (Cr.current || !x || se.trim()) return;
    const c = M ? [M] : [...(S == null ? void 0 : S.selectedIds) ?? []], b = new Set(c), H = b.size ? t.filter((G) => e.some((me) => me.group === G.key && b.has(me.id))).map((G) => G.key) : [];
    if (H.length === 0) {
      Cr.current = !0;
      return;
    }
    const K = v === "single" ? H.slice(0, 1) : H;
    if (!K.every((G) => te.has(G))) {
      Hn.current = !0, qe(!0), Fe(new Set(K));
      return;
    }
    if (ye && M) {
      const G = Ct.findIndex((me) => me.kind === "item" && me.hit.item.id === M);
      G >= 0 && He(G);
    }
    Cr.current = !0;
  }, [C, x, se, t, e, M, S == null ? void 0 : S.selectedIds, v, te, Ct, ye, He, k]);
  const Tn = le((c) => {
    Fe((b) => {
      const H = new Set(b);
      return H.has(c) ? H.delete(c) : (v === "single" && H.clear(), H.add(c)), H;
    });
  }, [v]), an = le(() => {
    var b;
    if (C) {
      (b = At.current) == null || b.focus({ preventScroll: !0 });
      return;
    }
    if (Sn.current(), n === "expandable" && !F) {
      const H = Xe.current;
      if (H) {
        const K = H.style.transition, G = H.style.width;
        H.style.transition = "none", H.style.width = `${Zn}px`;
        const me = H.getBoundingClientRect();
        Mt.current = { left: me.left, top: me.top, width: me.width, height: me.height }, ue.current === "next" && Jn((Oe) => Oe + 1), H.style.width = G, H.offsetWidth, H.style.transition = K, window.clearTimeout(Et.current), Et.current = window.setTimeout(() => {
          Mt.current !== null && (Mt.current = null, ue.current === "next" && Se.current && Jn((Oe) => Oe + 1));
        }, rn + 80);
      }
    }
    xe(!0), ae(!0);
    const c = M ? Ue.findIndex((H) => H.kind === "item" && H.hit.item.id === M) : -1;
    He(c >= 0 ? at + c : ye ? at : -1);
  }, [C, n, F, Zn, at, Ue, M, ye]);
  he(() => () => {
    window.clearTimeout(Et.current), Mt.current = null;
  }, []), he(() => {
    C || (ct.current = null), ut.current = null;
  }, [C, se]), Ve(() => {
    var c;
    n !== "expandable" || !F || !C || !V || (c = At.current) == null || c.focus({ preventScroll: !0 });
  }, [n, F, C, V]);
  const Vi = D($t);
  Vi.current = $t;
  const qi = C && !re && (n === "inline" || F);
  he(() => {
    var K;
    if (!qi) return;
    const c = ((K = Xe.current) == null ? void 0 : K.ownerDocument) ?? document, b = c.defaultView;
    if (!b) return;
    const H = (G) => {
      if (G.key !== "Escape" || G.defaultPrevented || Dt.current) return;
      const me = G.target, Oe = c.activeElement, _e = (Ze) => {
        var ht, pt;
        return !!Ze && (Ze instanceof Element || Ze.nodeType === 1) && (((ht = Ze.closest) == null ? void 0 : ht.call(Ze, "[data-search-edit]")) || ((pt = $.current) == null ? void 0 : pt.contains(Ze)));
      };
      if (_e(Oe) || _e(me)) return;
      const Ge = (Ze) => {
        var ht, pt;
        return !!Ze && (((ht = Xe.current) == null ? void 0 : ht.contains(Ze)) || ((pt = dt.current) == null ? void 0 : pt.contains(Ze)));
      };
      !Ge(Oe) && !Ge(me) || (G.preventDefault(), G.stopImmediatePropagation(), Vi.current());
    };
    return b.addEventListener("keydown", H, !0), () => b.removeEventListener("keydown", H, !0);
  }, [qi]), he(() => {
    var H;
    if (!C) return;
    const c = ((H = Xe.current) == null ? void 0 : H.ownerDocument) ?? rt;
    if (!c) return;
    const b = (K) => {
      var me, Oe, _e, Ge;
      if (Dt.current) return;
      const G = ((me = K.composedPath) == null ? void 0 : me.call(K)[0]) ?? K.target;
      !G || typeof G.nodeType != "number" || (Oe = Xe.current) != null && Oe.contains(G) || (_e = dt.current) != null && _e.contains(G) || (Ge = j == null ? void 0 : j.current) != null && Ge.contains(G) || $t(!1);
    };
    return c.addEventListener("pointerdown", b, !0), () => c.removeEventListener("pointerdown", b, !0);
  }, [C, $t, rt, j]);
  const Kn = le((c) => {
    var b;
    if (!Dt.current && !(c.kind === "item" && et(c.hit.item))) {
      if (c.kind === "item" ? ct.current = c.hit.item.id : (c.kind === "group" || c.kind === "action") && (ct.current = null), c.kind === "group") {
        if (gt) {
          const H = (b = S == null ? void 0 : S.groupToken) == null ? void 0 : b.call(S, c.group.key);
          if (H) {
            Ye.canToggle(H) && Ye.toggle(H);
            return;
          }
          const K = e.filter((G) => G.group === c.group.key && G.checkable !== !1 && xt.has(G.id) && !Ye.isDisabled(G.id)).map((G) => G.id);
          K.length && Ye.toggleGroup(K);
          return;
        }
        u ? (u(c.group), g && $t()) : xn && Tn(c.group.key);
        return;
      }
      if (c.kind === "item") {
        if (gt) {
          if (Ye.canToggle(c.hit.item.id)) {
            const H = Ft.findIndex((G) => G.row === c), K = (G) => {
              const me = Ft[G];
              return (me == null ? void 0 : me.row.kind) === "item" ? me.row.hit.item.id : null;
            };
            ut.current = H < 0 ? null : { up: K(H - 1), down: K(H + 1) }, Ye.toggle(c.hit.item.id), He(-1, "keyboard");
          }
          return;
        }
        d(c.hit.item), g && $t();
        return;
      }
      if (c.kind === "action") {
        const H = c.source === "leading" ? ee : c.source === "footer" ? Y : L, K = H == null ? void 0 : H[c.actionIndex];
        K && K.onClick(se), g && $t();
      }
    }
  }, [$t, g, L, Y, xn, et, e, ee, S, gt, Ft, d, u, se, Ye, He, Tn, xt]), ii = (c) => {
    if (Ft.length === 0) return;
    const b = ut.current, H = c === 1 ? b == null ? void 0 : b.down : b == null ? void 0 : b.up;
    if (H != null) {
      const Oe = Ft.find(
        (_e) => _e.row.kind === "item" && _e.row.hit.item.id === H
      );
      if (Oe) {
        ut.current = null, He(Oe.index);
        return;
      }
    }
    let K = pe;
    if (K < 0 && ct.current) {
      const Oe = Ft.find(
        (_e) => _e.row.kind === "item" && _e.row.hit.item.id === ct.current
      );
      Oe && (K = Oe.index);
    }
    const G = Ft.findIndex((Oe) => Oe.index === K), me = G < 0 ? 0 : (G + c + Ft.length) % Ft.length;
    He(Ft[me].index);
  };
  Bs(Te, () => ({
    moveHighlight: ii,
    activateHighlighted: () => {
      if (nt.current) return !1;
      const c = pe >= 0 ? Ct[pe] : void 0;
      return c ? (Kn(c), He(-1, "keyboard"), !0) : !1;
    },
    close: $t,
    selectAll: () => {
      gt && Ye.setAll(!0);
    },
    setSelection: (c) => {
      Ye.reset(c);
    },
    editHighlighted: () => {
      if (Dt.current) return !1;
      const c = Ke(pe >= 0 ? Ct[pe] : void 0);
      return c ? (Fn(c.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const c = Ke(pe >= 0 ? Ct[pe] : void 0);
      return c ? ri(c.item.id) : !1;
    },
    isEditing: () => !!Dt.current
  }), [Ct, pe, Kn, $t, Ke, Fn, ri]);
  const Wi = (c) => {
    if (!Dt.current) {
      if (de && c.key === "F2" && C) {
        if (nn(c)) return;
        c.preventDefault(), c.stopPropagation();
        const b = Ke(pe >= 0 ? Ct[pe] : void 0);
        b && ri(b.item.id);
        return;
      }
      if (de && c.key === "Enter" && c.altKey && C) {
        if (nn(c)) return;
        c.preventDefault(), c.stopPropagation();
        const b = Ke(pe >= 0 ? Ct[pe] : void 0);
        b && Fn(b.item.id);
        return;
      }
      if (gt && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
        c.preventDefault(), c.stopPropagation(), Ye.setAll(!0);
        return;
      }
      if (c.key === "ArrowDown")
        c.preventDefault(), C ? ii(1) : an();
      else if (c.key === "ArrowUp")
        c.preventDefault(), ii(-1);
      else if ((c.key === "ArrowRight" || c.key === "ArrowLeft") && x && C && !se.trim()) {
        const b = Ct[pe];
        if ((b == null ? void 0 : b.kind) === "group") {
          const H = te.has(b.group.key);
          (c.key === "ArrowRight" || H) && (c.preventDefault(), Tn(b.group.key));
        } else if ((b == null ? void 0 : b.kind) === "item" && c.key === "ArrowLeft" && b.hit.item.group) {
          c.preventDefault();
          const H = b.hit.item.group;
          te.has(H) && Tn(H);
          const K = Ct.findIndex((G) => G.kind === "group" && G.group.key === H);
          K >= 0 && He(K);
        }
      } else if (c.key === "Enter") {
        if (c.preventDefault(), nn(c)) return;
        const b = Ct[pe] ?? Ct[0];
        b && Kn(b);
      } else c.key === "Escape" && (c.preventDefault(), $t());
    }
  }, ji = (c) => {
    Dt.current || n === "expandable" && !F || (Ee(c), C || ae(!0));
  };
  he(() => {
    if (A) {
      const b = se.trim().toLowerCase();
      if (!b) {
        const K = M ? Ue.findIndex((G) => G.kind === "item" && G.hit.item.id === M) : -1;
        He(K >= 0 ? at + K : -1);
        return;
      }
      const H = Ue.findIndex((K) => K.kind === "item" && K.hit.item.label.toLowerCase().includes(b));
      He(H >= 0 ? at + H : -1);
      return;
    }
    if (ve) {
      const b = se.trim().toLowerCase();
      if (!!b && e.some((G) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (G.tone !== "create" || !gt) && (G.id.toLowerCase() === b || G.label.toLowerCase() === b)
      ))) {
        He(-1);
        return;
      }
      const K = Ue.findIndex((G) => G.kind === "item" && G.hit.item.tone !== "create");
      if (K >= 0) {
        He(at + K);
        return;
      }
    }
    const c = Ue.findIndex((b) => b.kind === "item");
    He(c >= 0 ? at + c : at);
  }, [se]), he(() => {
    if (!C || se.trim()) return;
    const c = M ? Ue.findIndex((b) => b.kind === "item" && b.hit.item.id === M) : -1;
    He(c >= 0 ? at + c : ye ? at : -1);
  }, [C]), Ve(() => {
    C && Sn.current();
  }, [C]);
  const Yi = (c) => /* @__PURE__ */ X("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    U == null ? void 0 : U.map((b) => /* @__PURE__ */ h(
      Bt,
      {
        "aria-label": b.label,
        title: b.label,
        tabIndex: F ? 0 : -1,
        onMouseDown: (H) => H.preventDefault(),
        onClick: () => {
          b.onClick(se, { close: $t }), b.keepOpen || $t();
        },
        style: { width: Lt.box, height: Lt.box },
        className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
        "data-search-field-action": b.key,
        children: /* @__PURE__ */ h(
          "span",
          {
            style: { width: Lt.icon, height: Lt.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: b.icon
          }
        )
      },
      b.key
    )),
    se && /* @__PURE__ */ h(
      Bt,
      {
        "aria-label": "Clear search",
        tabIndex: F ? 0 : -1,
        onMouseDown: (b) => b.preventDefault(),
        onClick: c,
        style: { width: Lt.box, height: Lt.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ h(gr, { size: Lt.icon })
      }
    )
  ] }), Gi = i === void 0 ? /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5" }) : i, Xi = s === void 0 ? Gi : s, zn = Xi ? /* @__PURE__ */ h(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Lt.icon, height: Lt.icon },
      children: Xi
    }
  ) : null, Ls = /* @__PURE__ */ X("div", { className: "relative w-full", children: [
    zn,
    /* @__PURE__ */ h(
      "input",
      {
        ref: At,
        value: se,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": C && !mt,
        "aria-controls": `${Re}-listbox`,
        "aria-activedescendant": mt ? void 0 : Tr,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": de ? "Alt+Enter F2" : void 0,
        onChange: (c) => ji(c.target.value),
        onFocus: (c) => {
          w && an(), ft.revealElement(c.currentTarget);
        },
        onClick: () => {
          w && an();
        },
        onKeyDown: Wi,
        placeholder: l,
        style: { ...wr, paddingLeft: zn ? 32 : void 0, paddingRight: bn },
        className: `${Vr("sm")} w-full ${zn ? "pl-8" : ""}`
      }
    ),
    Yi(() => {
      Ee(""), C || an();
    })
  ] }), Rs = /* @__PURE__ */ X("div", { className: "absolute inset-0", children: [
    zn,
    /* @__PURE__ */ h(
      "input",
      {
        ref: At,
        value: se,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": C && !mt,
        "aria-controls": `${Re}-listbox`,
        "aria-activedescendant": mt ? void 0 : Tr,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": de ? "Alt+Enter F2" : void 0,
        onChange: (c) => ji(c.target.value),
        onFocus: (c) => {
          w && F && an(), ft.revealElement(c.currentTarget);
        },
        onClick: () => {
          w && F && an();
        },
        onKeyDown: Wi,
        placeholder: l,
        tabIndex: F ? 0 : -1,
        style: { ...wr, paddingLeft: zn ? 32 : void 0, paddingRight: bn },
        className: `${Vr("sm")} h-full w-full ${zn ? "pl-8" : ""}`
      }
    ),
    Yi(() => {
      Ee(""), !C && F && an();
    })
  ] });
  he(() => {
    if (!C || nt.current || pe <= 0) return;
    const c = dt.current;
    fr(
      c == null ? void 0 : c.querySelector(`[data-search-row="${pe}"]`),
      (c == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null,
      ft.viewport
    );
  }, [C, pe, ft.viewport, Pt]), Ve(() => {
    if (!C) return;
    const c = dt.current, b = c == null ? void 0 : c.querySelector("[data-search-scroller]");
    if (!b || typeof ResizeObserver > "u") return;
    const H = new ResizeObserver(() => {
      if (nt.current || st.current <= 0) return;
      const K = dt.current;
      fr(
        K == null ? void 0 : K.querySelector(`[data-search-row="${st.current}"]`),
        (K == null ? void 0 : K.querySelector("[data-search-scroller]")) ?? null,
        Zt.current
      );
    });
    return H.observe(b), () => H.disconnect();
  }, [C]), he(() => {
    if (!C) return;
    const c = At.current;
    if (!c) return;
    const b = c.ownerDocument.activeElement;
    b && (b === c || c.contains(b)) && ft.revealElement(c);
  }, [C, ft]);
  const oi = D(Ue);
  oi.current = Ue;
  const Ui = D(M);
  Ui.current = M;
  const Qi = D(S == null ? void 0 : S.selectedIds);
  Qi.current = S == null ? void 0 : S.selectedIds, Ve(() => {
    if (!C || !Hn.current || !Ce) return;
    const c = dt.current;
    if (!c) return;
    const b = M ? [M] : [...(S == null ? void 0 : S.selectedIds) ?? []];
    if (!b.length) {
      Hn.current = !1;
      return;
    }
    const H = new Set(b), K = Ue.findIndex((me) => me.kind === "item" && H.has(me.hit.item.id));
    if (K < 0) {
      Hn.current = !1;
      return;
    }
    const G = c.querySelector(`[data-search-row="${at + K}"]`);
    G && ($n(G, "center", c.querySelector("[data-search-scroller]") ?? null), Hn.current = !1);
  }, [C, te, Ue, M, S == null ? void 0 : S.selectedIds, Ce, at]), Ve(() => {
    Ce && qe(!1);
  }, [Ce]);
  const Zi = as({
    open: C,
    block: "center",
    ready: Pt.ready,
    scroller: () => {
      var c;
      return ((c = dt.current) == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var H;
      let c = -1;
      const b = Ui.current;
      if (b)
        c = oi.current.findIndex((K) => K.kind === "item" && K.hit.item.id === b);
      else {
        const K = Qi.current;
        if (K && K.length) {
          const G = new Set(K);
          c = oi.current.findIndex((me) => me.kind === "item" && G.has(me.hit.item.id));
        }
      }
      return c < 0 ? null : ((H = dt.current) == null ? void 0 : H.querySelector(`[data-search-row="${c}"]`)) ?? null;
    }
  }), si = (c, b, H = !1) => {
    const K = pe === b, G = !gt && M !== void 0 && c.hit.item.id === M, me = gt ? Ye.isSelected(c.hit.item.id) : G, Oe = et(c.hit.item), _e = gt && !Ye.canToggle(c.hit.item.id), Ge = c.hit.item.tone === "create" ? T === "light" ? { background: K ? "#d1fae5" : "#ecfdf5", color: K ? "#065f46" : "#047857" } : { background: K ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: K ? "#d1fae5" : "#6ee7b7" } : void 0, ht = !!de && c.hit.item.tone !== "create" && c.hit.item.checkable !== !1 && !Oe ? /* @__PURE__ */ h(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Tt, height: Tt }
      }
    ) : void 0;
    return /* @__PURE__ */ X(
      Bt,
      {
        role: "option",
        id: `${Re}-opt-${b}`,
        "aria-selected": me,
        "aria-disabled": Oe || _e ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": c.hit.item.id,
        "data-search-row": b,
        "data-search-create": c.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (pt) => pt.preventDefault(),
        onPointerMove: (pt) => St(b, pt),
        onClick: () => Kn(c),
        style: { ...Je, ...H ? it : null, ...c.hit.item.rowStyle, ...Ge },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Pe.itemDefault} ${c.hit.item.rowClassName ?? ""} ${G ? "ui-item-selected" : ""} ${K ? "ui-item-highlighted" : ""} ${Oe ? "opacity-30 pointer-events-none" : _e ? "opacity-50" : ""}`,
        children: [
          gt && c.hit.item.checkable !== !1 && /* @__PURE__ */ h(_r, { checked: me, disabled: Oe || _e, indicator: S == null ? void 0 : S.indicator }),
          Le ? /* @__PURE__ */ X(lt, { children: [
            /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Le(c.hit.item, { checked: me, disabled: Oe }) }),
            ht
          ] }) : /* @__PURE__ */ X(lt, { children: [
            c.hit.item.icon && /* @__PURE__ */ h("span", { className: `${Pe.icon} shrink-0`, children: c.hit.item.icon }),
            /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: c.hit.item.label }),
            ht,
            (c.hit.detail || c.hit.item.detail) && /* @__PURE__ */ h("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: c.hit.detail || c.hit.item.detail }),
            G && /* @__PURE__ */ h(Wr, { width: Qe.menu.icon.glyph, height: Qe.menu.icon.glyph, className: "ui-icon shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${c.hit.item.id}`
    );
  }, Ps = (c, b) => {
    var eo;
    const H = te.has(c.group.key), K = x && !se.trim(), G = xn, me = G && pe === b, Oe = gt ? e.filter((ot) => ot.group === c.group.key && xt.has(ot.id) && ot.checkable !== !1) : [], _e = Oe.filter((ot) => !Ye.isDisabled(ot.id)).map((ot) => ot.id), Ge = gt ? (eo = S == null ? void 0 : S.groupToken) == null ? void 0 : eo.call(S, c.group.key) : void 0, Ze = !!Ge && Ye.isSelected(Ge), ht = Ze ? "all" : _e.length > 0 ? Ye.groupState(_e) : "none", pt = Ze ? Oe.length : Oe.reduce((ot, Hs) => ot + (Ye.isSelected(Hs.id) ? 1 : 0), 0), ln = gt && /* @__PURE__ */ h(
      Bt,
      {
        tabIndex: -1,
        "aria-label": `Select all ${c.group.label}`,
        onMouseDown: (ot) => ot.preventDefault(),
        onClick: (ot) => {
          ot.stopPropagation(), Ge ? Ye.toggle(Ge) : _e.length && Ye.toggleGroup(_e);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Ge || _e.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ h(
          _r,
          {
            checked: ht === "all",
            indeterminate: ht === "some",
            disabled: !Ge && _e.length === 0,
            indicator: S == null ? void 0 : S.indicator
          }
        )
      }
    ), jt = gt ? /* @__PURE__ */ X("span", { className: `shrink-0 tabular-nums text-[10px] ${G ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      pt,
      "/",
      Oe.length
    ] }) : c.group.count !== void 0 && /* @__PURE__ */ h("span", { className: `shrink-0 tabular-nums ${G ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: c.group.count });
    return G ? /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ X(
      "div",
      {
        role: "option",
        id: `${Re}-opt-${b}`,
        "aria-selected": !1,
        "aria-expanded": K ? H : void 0,
        "data-search-group": c.group.key,
        "data-search-row": b,
        onMouseDown: (ot) => ot.preventDefault(),
        onPointerMove: (ot) => St(b, ot),
        onClick: () => {
          K && Tn(c.group.key);
        },
        style: Je,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Pe.itemDefault} ${me ? "ui-item-highlighted" : ""}`,
        children: [
          ln,
          /* @__PURE__ */ X(
            Bt,
            {
              tabIndex: -1,
              onMouseDown: (ot) => ot.preventDefault(),
              onClick: (ot) => {
                ot.stopPropagation(), Kn(c);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                c.group.icon && /* @__PURE__ */ h("span", { className: `${Pe.icon} shrink-0`, children: c.group.icon }),
                /* @__PURE__ */ h("span", { className: "truncate", children: c.group.label })
              ]
            }
          ),
          /* @__PURE__ */ h("span", { className: "min-w-0 flex-1" }),
          jt,
          K && /* @__PURE__ */ h(
            Bt,
            {
              tabIndex: -1,
              "aria-label": `${H ? "Collapse" : "Expand"} ${c.group.label}`,
              "aria-expanded": H,
              onMouseDown: (ot) => ot.preventDefault(),
              onClick: (ot) => {
                ot.stopPropagation(), Tn(c.group.key);
              },
              style: { width: Lt.box, height: Lt.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ h(
                sr,
                {
                  size: Lt.icon,
                  className: `transition-transform duration-200 ${H ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${c.group.key}`) : /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ X(
      "div",
      {
        role: "presentation",
        "data-search-group": c.group.key,
        "data-search-row": b,
        style: wt,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          ln,
          c.group.icon && /* @__PURE__ */ h("span", { className: `${Pe.icon} shrink-0`, children: c.group.icon }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: c.group.label }),
          jt
        ]
      }
    ) }, `group:${c.group.key}`);
  }, ci = (c, b) => {
    var G;
    const H = pe === b, K = c.source === "leading" ? ee : c.source === "footer" ? Y : L;
    return /* @__PURE__ */ X(
      Bt,
      {
        role: "option",
        id: `${Re}-opt-${b}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": c.source || "empty",
        "data-search-row": b,
        onMouseDown: (me) => me.preventDefault(),
        onPointerMove: (me) => St(b, me),
        onClick: () => Kn(c),
        style: Je,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Pe.itemDefault} ${H ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ h("span", { className: `${Pe.icon} shrink-0`, children: ((G = K == null ? void 0 : K[c.actionIndex]) == null ? void 0 : G.icon) || /* @__PURE__ */ h(jr, { width: Qe.menu.icon.glyph, height: Qe.menu.icon.glyph }) }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: c.label })
        ]
      },
      `${c.source || "empty"}:${c.actionIndex}`
    );
  }, Is = () => /* @__PURE__ */ h("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: q ? q({ query: se, close: $t }) : /* @__PURE__ */ X(lt, { children: [
    /* @__PURE__ */ h("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ h("div", { className: "text-xs font-medium text-zinc-500", children: W || `No matches for “${se.trim()}”` }),
    /* @__PURE__ */ h("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: _ || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Dr = [];
  for (let c = 0; c < Ue.length; c++) {
    const b = Ue[c];
    if (b.kind === "group") {
      const H = [];
      let K = c + 1;
      for (; K < Ue.length && Ue[K].kind === "item" && Ue[K].hit.item.group === b.group.key; )
        H.push({ row: Ue[K], index: K }), K++;
      Dr.push({ group: b, index: c, items: H }), c = K - 1;
    } else b.kind === "item" ? Dr.push({ row: b, index: c }) : Dr.push({ row: b, index: c });
  }
  const Fs = de && !mt && bt.length > 0, Ji = vt === "next" ? Q : $e ?? Vt ?? (rt == null ? void 0 : rt.body) ?? document.body, ai = (C || zt) && Ji ? xi(
    /* @__PURE__ */ X(
      "div",
      {
        ref: cn,
        id: `${Re}-panel`,
        "data-search-panel": !0,
        "data-theme": T,
        "data-search-editing": mt ? "" : void 0,
        "aria-hidden": mt ? !0 : void 0,
        inert: mt ? !0 : void 0,
        onPointerEnter: Zi.engage,
        onPointerDown: (c) => {
          c.stopPropagation(), Zi.engage();
        },
        onMouseDown: (c) => c.stopPropagation(),
        onClick: (c) => c.stopPropagation(),
        onTransitionEnd: (c) => {
          c.target instanceof Element && c.target.matches("[data-search-group-items]") && Nt();
        },
        onPointerLeave: () => {
          nt.current && He(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: vt === "next" ? "absolute" : "fixed",
          left: Pt.left,
          top: Pt.top,
          width: ie ?? (n === "expandable" ? Zn : Mn || void 0),
          minWidth: y,
          maxHeight: Pt.maxH,
          visibility: Pt.ready && !mt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ X(
            "div",
            {
              id: `${Re}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": gt ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Pn && /* @__PURE__ */ X("div", { className: "shrink-0 pb-1", children: [
                  en.map((c, b) => ci(c, b)),
                  Ue.length > 0 && /* @__PURE__ */ h("div", { className: Pe.separator })
                ] }),
                /* @__PURE__ */ X("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ue.length === 0 && /* @__PURE__ */ h("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: q ? q({ query: se, close: $t }) : /* @__PURE__ */ h(lt, { children: "Type to search…" }) }),
                  Dr.map((c) => {
                    if (c.group) {
                      const K = te.has(c.group.group.key), G = c.items || [];
                      return /* @__PURE__ */ X(_t.Fragment, { children: [
                        Ps(c.group, at + c.index),
                        Er && /* @__PURE__ */ h(
                          "div",
                          {
                            "data-search-group-items": c.group.group.key,
                            "aria-hidden": !K,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: K ? "1fr" : "0fr",
                              opacity: K ? 1 : 0,
                              transition: Ce ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ h("div", { className: "overflow-hidden flex flex-col", children: G.map((me) => si(me.row, at + me.index, !0)) })
                          }
                        ),
                        !Er && G.map((me) => si(me.row, at + me.index, !0))
                      ] }, `group:${c.group.group.key}`);
                    }
                    const b = c.row, H = at + c.index;
                    return b.kind === "empty" ? Is() : b.kind === "action" ? ci(b, H) : b.kind === "item" ? si(b, H) : null;
                  })
                ] }),
                Rn.length > 0 && /* @__PURE__ */ X("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ h("div", { className: Pe.separator }),
                  Rn.map((c, b) => ci(c, at + Ue.length + b))
                ] }),
                gt && (S == null ? void 0 : S.footer) !== !1 && /* @__PURE__ */ h(
                  gs,
                  {
                    count: Ye.count,
                    max: S == null ? void 0 : S.max,
                    hiddenCount: (S == null ? void 0 : S.hiddenNote) === !1 ? 0 : Ye.hiddenCount,
                    clear: (S == null ? void 0 : S.clear) !== !1,
                    theme: T,
                    onClear: Ye.clear,
                    hero: (S == null ? void 0 : S.mode) === "live" ? void 0 : {
                      label: nr,
                      onClick: () => {
                        Ye.commit(), $t();
                      },
                      disabled: Ye.count === 0
                    }
                  }
                )
              ]
            }
          ),
          Fs && /* @__PURE__ */ h(
            "div",
            {
              ref: $,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Ne ? { clipPath: `inset(${Ne.top}px ${Ne.right}px ${Ne.bottom}px ${Ne.left}px)` } : void 0,
              children: Rt.map(({ item: c, action: b }) => {
                const H = B[c.id];
                return H ? /* @__PURE__ */ h(
                  Sl,
                  {
                    itemId: c.id,
                    label: b.label,
                    box: Tt,
                    iconSize: xr,
                    tabIndex: kt ? 0 : -1,
                    buttonRef: (K) => {
                      K ? hn.current.set(c.id, K) : hn.current.delete(c.id);
                    },
                    style: { position: "absolute", top: H.top, left: H.left, width: Math.max(H.width, Tt), height: Math.max(H.height, Tt) },
                    onActivate: () => Fn(c.id),
                    onEscape: As,
                    onTab: Ms
                  },
                  c.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    Ji
  ) : null;
  return re ? /* @__PURE__ */ X(lt, { children: [
    /* @__PURE__ */ h("div", { ref: Xe, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    ai
  ] }) : n === "inline" ? /* @__PURE__ */ X("div", { ref: Xe, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    Ls,
    ai
  ] }) : /* @__PURE__ */ h(
    _i,
    {
      expanded: F,
      collapsedWidth: O,
      expandedWidth: ce,
      rootRef: Xe,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Ae ? Ae({ open: C, expanded: F, toggle: an }) : /* @__PURE__ */ h(
        dr,
        {
          ref: on,
          type: "button",
          variant: o,
          size: "minimal",
          theme: T === "dark" ? "dark" : "light",
          icon: Gi,
          onClick: an,
          className: `w-full justify-start ${F ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: F ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ X(lt, { children: [
        Rs,
        ai
      ] })
    }
  );
}
function yn(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function Cs(e, t, n = "id") {
  const r = t.find((i) => yn(i, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function Tl(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function vi(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function Dn(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const i = t.find((a) => yn(a, n) === r);
  if (i) return yn(i, n);
  const s = r.toLowerCase(), o = t.find((a) => a.label.toLowerCase() === s);
  return o ? yn(o, n) : r;
}
function Eo(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const s of Tl(e)) {
    const o = Dn(s, t, n);
    !o || r.has(o) || (r.add(o), i.push(o));
  }
  return i;
}
function Cl(e, t, n, r, i) {
  if (i) return Eo(e, t, n);
  const s = new Set(t.map((a) => yn(a, n))), o = Eo(e, t, n).filter((a) => s.has(a));
  return o.length === 0 && e.trim() !== "" ? [...r] : o;
}
function Dl(e, t, n = "id") {
  const r = e.split(",").map((a) => a.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), s = /* @__PURE__ */ new Set(), o = [];
  for (const a of i) {
    const l = Dn(a, t, n);
    !l || s.has(l) || (s.add(l), o.push(l));
  }
  return o;
}
function Nl(e, t, n, r) {
  const i = t.split(",").map((u) => u.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: vi(e), usable: !1 };
  const o = e.split(",").map((u) => u.trim()), a = e.trimEnd().endsWith(",");
  let l = -1;
  for (let u = 0; u < o.length; u += 1)
    o[u] && (l = u);
  const f = [], p = /* @__PURE__ */ new Set();
  let d = "";
  for (let u = 0; u < o.length; u += 1) {
    const m = o[u];
    if (!m) continue;
    const g = u === l && !a, w = u < i.length && i[u] === m && u < n.length;
    if (g && !w) {
      d = m;
      continue;
    }
    const x = w ? n[u] : r(m);
    x && !p.has(x) && (p.add(x), f.push(x));
  }
  return { keys: f, query: d, usable: !0 };
}
function $l(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return t.some((s) => yn(s, n).toLowerCase() === i || s.label.toLowerCase() === i);
}
function Al(e, t, n = "id") {
  const r = new Set(t.map((i) => yn(i, n)));
  return e.filter((i) => !r.has(i));
}
function To(e, t, n, r, i) {
  return i ? i([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((s) => Cs(s, t, n)).join(", ");
}
const Ml = () => {
};
function Iu({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: s = "multiple",
  appearance: o = "inline",
  display: a = "names",
  formatDisplay: l,
  formatEditing: f,
  renderTrigger: p,
  renderItem: d,
  editRecord: u,
  badge: m,
  trailing: g,
  anchoredKeys: w,
  anchoredLabel: x = "Element link anchor",
  placeholder: k = "Select…",
  readOnly: v = !1,
  inputReadOnly: N = !1,
  disabled: M = !1,
  autoFocus: V = !1,
  defaultOpen: O = !1,
  selectAllOnOpen: ce = !0,
  uppercase: ie = !1,
  allowFreeText: y = !0,
  theme: A,
  className: E = "",
  style: T,
  panelWidth: P,
  panelMinWidth: W,
  initialQuery: _,
  keepAllRows: q = !1,
  maxMenuHeight: L,
  portalTarget: ee,
  autoGrow: ne = !1,
  skipComma: Y = !1,
  collapsedWidth: U = 140,
  expandedWidth: S = 280,
  createLabel: ke,
  onCreateItem: oe,
  onExit: re,
  onEscape: j,
  onTabExit: $e,
  loadItems: Ae,
  emptyTitle: Le,
  emptyHint: de,
  sortItems: De,
  max: Z,
  disabledIds: ye,
  indicator: Te,
  browse: Me,
  groupToken: Re
}) {
  const J = fn(), ze = A ?? (J == null ? void 0 : J.mode) ?? "light", se = Kt(), Ee = Bi("sm"), ve = le(($) => yn($, i), [i]), we = je(() => n.map(ve), [n, ve]), be = je(() => new Map(n.map(($) => [ve($), $])), [n, ve]), C = le(($) => Cs($, n, i), [n, i]), ae = je(() => new Set([...w ?? []].map(($) => $.toLowerCase())), [w]), [F, xe] = ge(!1), [R, z] = ge(""), [te, Fe] = ge(() => _ ?? ""), [Ce, qe] = ge(te), [pe, We] = ge(() => [...e]), [st, nt] = ge(null), [ct, ut] = ge(!1), He = D(null), St = D(null), Xe = D(null), At = vr({ enabled: F }), on = D(null), dt = le(($) => {
    if (He.current = $, !ne) return;
    const B = $ == null ? void 0 : $.closest(".gdg-pad");
    if (on.current = B ?? ($ == null ? void 0 : $.closest("[data-picker-field]")) ?? null, B && $) {
      const fe = B.getBoundingClientRect().left, Ne = $.getBoundingClientRect().left - fe;
      $.style.maxWidth = `min(400px, calc(100vw - ${fe + 2 * Ne + 8}px))`;
    }
  }, [ne]), Mt = D(null), Et = D(null), rt = D(e.join("\0")), ft = D(!1), Zt = D(/* @__PURE__ */ new Set()), Vt = D(!1), vt = D(!1), zt = D(!1), I = D(!1), Q = D(0), ue = D(""), Se = D([...e]), tt = e.join("\0"), Pe = D(!1), Qe = D(null), Je = D(null), it = D(null), wt = D(""), [wr, Zn] = ge(0), [Lt, Tt] = ge(!1), xr = D(n);
  xr.current = n;
  const ni = D(Ce);
  ni.current = Ce;
  const bn = !!u && i === "id", Pt = je(() => /* @__PURE__ */ new Set([
    ...ye ?? [],
    ...n.filter(($) => $.disabled).map(($) => ve($))
  ]), [ye, n, ve]), Jt = le(($, B) => {
    const fe = new Set(B), Ne = [], Ie = /* @__PURE__ */ new Set();
    for (const Ke of $)
      !Ke || Ie.has(Ke) || (Ie.add(Ke), Ne.push(Ke));
    let Be = Z === void 0 ? 1 / 0 : Math.max(0, Z - Ne.filter((Ke) => fe.has(Ke)).length);
    const et = [];
    for (const Ke of Ne) {
      if (fe.has(Ke)) {
        et.push(Ke);
        continue;
      }
      Pt.has(Ke) || Be <= 0 || (Be -= 1, et.push(Ke));
    }
    return et;
  }, [Z, Pt]), Mn = le(($) => $ ? e.includes($) ? !0 : !(Pt.has($) || Z !== void 0 && e.length >= Z) : !1, [e, Pt, Z]), sn = je(
    () => To(e, n, i, a, l),
    [e, n, i, a, l]
  ), It = le(($) => {
    if (f) return f([...$], n);
    if (s === "single") return $[0] ? C($[0]) : "";
    const B = $.map(C).join(", ");
    return Y ? B : $.length ? `${B}, ` : "";
  }, [f, n, s, C, Y]), kr = le(($) => {
    if ($) {
      Pe.current = !0;
      const B = ue.current;
      let fe = "";
      if (s === "multiple") {
        if (Je.current === B && it.current)
          fe = wt.current.trim();
        else if (B.trim() && !B.trimEnd().endsWith(",")) {
          const Ie = vi(B), Be = Dn(Ie, xr.current, i);
          Se.current.includes(Be) || (fe = Ie);
        }
      }
      const Ne = s === "single" && Se.current[0] ? It([Se.current[0]]) : null;
      Qe.current = {
        liveQuery: fe,
        previousText: B,
        previousSingleDisplay: Ne,
        previousSingleQuery: s === "single" ? ni.current : ""
      };
    } else
      Pe.current = !1, Tt(!1), Zn((B) => B + 1);
    $ && Tt(!0);
  }, [s, i, It]), Sr = je(
    () => n.map(($) => `${ve($)}${$.label}`).join("\0"),
    [n, ve]
  );
  he(() => {
    const $ = Qe.current;
    if (!(!$ || Pe.current || !F))
      if (s === "multiple") {
        const B = Ht(Se.current, we), fe = B.length ? It(B) : "", Ne = bl(fe, $.liveQuery, Y);
        Ne !== ue.current && (ue.current = Ne, z(Ne)), Ne === ue.current && (Je.current = Ne, it.current = B, wt.current = $.liveQuery), Ne !== $.previousText && (Qe.current = null);
      } else {
        const B = Se.current[0];
        if (!B || $.previousSingleDisplay === null) return;
        const fe = It([B]);
        ue.current === $.previousSingleDisplay && (fe !== ue.current && (ue.current = fe, z(fe), $.previousSingleQuery.trim() && qe(fe), Qe.current = null), Je.current = fe, it.current = [B], wt.current = "");
      }
  }, [Sr, wr, F, s, we, It, Y]), he(() => {
    F || (We([...e]), Se.current = [...e], rt.current = tt);
  }, [tt, F]);
  const qt = le(() => {
    if (F || v || M) return;
    ft.current = !1, Qe.current = null, Vt.current = !0;
    const $ = It(e);
    ue.current = $, Se.current = [...e], We([...e]), z($), Je.current = $, it.current = [...e], wt.current = "", qe(te), Fe(""), xe(!0);
  }, [F, v, M, e, It, te]);
  he(() => {
    if (!F) return;
    const $ = He.current;
    if (!$) return;
    const B = $.ownerDocument.activeElement;
    B && (B === $ || $.contains(B)) && At.revealElement($);
  }, [F, At]), Ve(() => {
    if (!F) return;
    const $ = He.current ?? St.current;
    $ && ($.focus({ preventScroll: !0 }), ($ instanceof HTMLInputElement || $ instanceof HTMLTextAreaElement) && (s === "single" && ce ? $.setSelectionRange(0, $.value.length) : $.setSelectionRange($.value.length, $.value.length)));
  }, [F]), Ve(() => {
    if (!I.current) return;
    I.current = !1;
    const $ = He.current;
    $ && ($.focus({ preventScroll: !0 }), $.setSelectionRange($.value.length, $.value.length));
  }, [R]), Ve(() => {
    if (F) {
      zt.current = !1;
      return;
    }
    zt.current && (zt.current = !1, o === "morph" && Ss(Xe.current) && Es(Xe.current, St.current));
  }, [F, o]), he(() => {
    (O || V) && qt();
  }, []);
  const wn = s === "single" ? Ce : vi(R), Ln = Ae ? st ?? [] : n, Jn = je(
    () => De ? De(Ln, pe) : Ln,
    [Ln, De, pe]
  ), cn = ie ? wn.trim().toUpperCase() : wn.trim(), er = !!oe && y && !ct && !!cn && !$l(cn, Ln, i);
  he(() => {
    if (!Ae || !F) return;
    const $ = wn.trim();
    if (!$) {
      nt(null), ut(!1);
      return;
    }
    ut(!0);
    const B = ++Q.current, fe = setTimeout(() => {
      Ae($).then((Ne) => {
        Q.current === B && (nt(Ne), ut(!1));
      }).catch(() => {
        Q.current === B && (nt([]), ut(!1));
      });
    }, 400);
    return () => clearTimeout(fe);
  }, [Ae, F, wn]);
  const Ue = je(() => {
    const $ = Jn.filter((B) => !B.hidden).map((B) => ({
      id: ve(B),
      label: B.label,
      group: B.group,
      detail: B.detail,
      icon: B.icon,
      disabled: !!B.disabled || !!(ye != null && ye.includes(ve(B))),
      fields: B.fields,
      keywords: B.keywords,
      rowClassName: B.rowClassName,
      rowStyle: B.rowStyle
    }));
    return er && $.unshift({
      id: cn,
      label: ke ? ke(cn) : `Add “${cn}”…`,
      keywords: cn,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), $;
  }, [Jn, ve, ye, er, cn, ke]), en = le(($) => {
    const B = $.join("\0");
    if (B !== rt.current) {
      if (pn($, e)) {
        rt.current = B;
        return;
      }
      if (rt.current = B, t($), oe)
        for (const fe of Al($, n, i))
          Zt.current.has(fe) || (Zt.current.add(fe), oe(fe));
    }
  }, [e, t, oe, n, i]), Rn = le(($, B) => {
    !B || !oe || !y || n.some((fe) => ve(fe) === $) || Zt.current.has($) || (Zt.current.add($), oe($));
  }, [oe, y, n, ve]), Wt = le(($ = !0, B = !1) => {
    if (Pe.current || !Vt.current || (Qe.current = null, B && o === "morph" && (zt.current = !0), Vt.current = !1, v || M)) return;
    if (ft.current) {
      ft.current = !1;
      return;
    }
    const fe = ue.current, Ne = ie ? fe.toUpperCase() : fe, Ie = new Set(we), Be = Je.current === fe && !!it.current, et = s === "single" ? (() => {
      if (Be && it.current) {
        const Rt = it.current[0] ?? "";
        return Rt ? !y && !Ie.has(Rt) || !Mn(Rt) ? e : [Rt] : y ? [] : e;
      }
      const Ke = Ne.trim();
      if (!Ke) return y ? [] : e;
      const bt = Dn(Ke, n, i);
      return !y && !Ie.has(bt) || !Mn(bt) ? e : [bt];
    })() : (() => {
      if (Be && it.current) {
        const Ke = it.current, bt = [...Ke], Rt = wt.current.trim();
        if (Rt) {
          const tn = Dn(Rt, n, i);
          tn && bt.push(tn);
        }
        const Nt = Array.from(new Set(bt.filter(Boolean)));
        let gn = Ht(Nt, we);
        if (!y) {
          const tn = gn.filter((Fn) => Ie.has(Fn));
          if (tn.length === 0 && Ne.trim() !== "" && Nt.length > 0) return [...e];
          gn = tn;
        }
        return Jt(gn, Ke);
      }
      return Jt(
        Ht(
          Cl(Ne, n, i, e, y),
          we
        ),
        e
      );
    })();
    Je.current = null, it.current = null, wt.current = "", Se.current = et, We(et), qe(""), xe(!1), en(et), $ && !vt.current && (re == null || re());
  }, [v, M, s, n, i, we, y, e, en, re, o, Jt, Mn, ie]), Pn = le(($) => {
    Pe.current || (xe($), $ || Wt());
  }, [Wt]), at = le(() => {
    if (Pe.current) return;
    Qe.current = null, o === "morph" && F && (zt.current = !0), ft.current = !0, Vt.current = !1;
    const $ = It(e);
    ue.current = $, Se.current = [...e], We([...e]), z($), Je.current = $, it.current = [...e], wt.current = "", qe(""), xe(!1), j == null || j();
  }, [e, It, j, o, F]);
  he(() => {
    var Ne;
    if (!F) return;
    const $ = ((Ne = Xe.current) == null ? void 0 : Ne.ownerDocument) ?? document, B = $.defaultView;
    if (!B) return;
    const fe = (Ie) => {
      var Ke, bt;
      if (Ie.key !== "Escape" || Pe.current) return;
      const Be = $.activeElement, et = Ie.target;
      (Ke = Be == null ? void 0 : Be.closest) != null && Ke.call(Be, "[data-search-edit]") || (bt = et == null ? void 0 : et.closest) != null && bt.call(et, "[data-search-edit]") || (Ie.preventDefault(), Ie.stopImmediatePropagation(), at());
    };
    return B.addEventListener("keydown", fe, !0), () => B.removeEventListener("keydown", fe, !0);
  }, [F, at]);
  const Ct = le(($) => {
    Qe.current = null;
    const B = Ht($, we), fe = It(B);
    Se.current = B, ue.current = fe, Je.current = fe, it.current = B, wt.current = "", We(B), I.current = !0, z(fe);
  }, [we, It]), xn = le(($) => {
    if (Pe.current) return;
    Qe.current = null;
    const B = $.id;
    o === "morph" && (zt.current = !0), Vt.current = !1;
    const fe = C(B);
    Se.current = [B], ue.current = fe, Je.current = fe, it.current = [B], wt.current = "", We([B]), z(fe), qe(""), xe(!1), en([B]), vt.current || re == null || re();
  }, [C, en, re, o]), Ft = ($) => {
    var B, fe, Ne, Ie, Be, et;
    if (!Pe.current) {
      if ($.key === "Escape") {
        $.preventDefault(), at();
        return;
      }
      if ($.key === "Tab") {
        if ($e) {
          if ($.preventDefault(), s === "single" && F) {
            vt.current = !0;
            const Ke = (B = Et.current) == null ? void 0 : B.activateHighlighted();
            if (vt.current = !1, Ke) {
              $e(He.current ?? void 0);
              return;
            }
          }
          F && Wt(!1, !0), $e(He.current ?? void 0);
          return;
        }
        if (s === "single" && F) {
          vt.current = !0;
          const Ke = (fe = Et.current) == null ? void 0 : fe.activateHighlighted();
          if (vt.current = !1, Ke) {
            re == null || re();
            return;
          }
        }
        F && Wt(!1, !0), re == null || re();
        return;
      }
      if (bn && $.key === "F2" && F) {
        $.preventDefault(), $.stopPropagation(), (Ne = Et.current) == null || Ne.focusEditHighlighted();
        return;
      }
      if (bn && $.key === "Enter" && $.altKey) {
        if (nn($)) {
          $.preventDefault();
          return;
        }
        if (F) {
          $.preventDefault(), $.stopPropagation(), (Ie = Et.current) == null || Ie.editHighlighted();
          return;
        }
      }
      if ($.key === "ArrowDown" || $.key === "ArrowUp") {
        if ($.preventDefault(), !F) {
          qt();
          return;
        }
        (Be = Et.current) == null || Be.moveHighlight($.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if ($.key === "Enter") {
        if ($.preventDefault(), $.stopPropagation(), nn($) || F && ((et = Et.current) != null && et.activateHighlighted())) return;
        Wt(!0, !0);
        return;
      }
    }
  }, Er = ($) => {
    var Ne, Ie;
    if (Pe.current) return;
    Qe.current = null;
    const B = $.target.value, fe = ue.current;
    if (s === "multiple" && it.current && Je.current === fe) {
      const Be = it.current, et = It(Be), Ke = ie ? et.toUpperCase() : et, bt = ie ? B.toUpperCase() : B, Rt = Nl(bt, Ke, Be, (Nt) => Dn(Nt, n, i));
      if (Rt.usable) {
        const Nt = Jt(Rt.keys, Be);
        ue.current = B, z(B), Je.current = B, it.current = Nt, wt.current = Rt.query, F || (Vt.current = !0, ft.current = !1, xe(!0)), pn(Nt, Se.current) || (Se.current = Nt, We(Nt), (Ne = Et.current) == null || Ne.setSelection(Nt));
        return;
      }
    }
    if (Je.current = null, it.current = null, wt.current = "", ue.current = B, z(B), s === "single" && qe(B), F || (Vt.current = !0, ft.current = !1, xe(!0)), s === "multiple") {
      const Be = Jt(
        Ht(Dl(ie ? B.toUpperCase() : B, n, i), we),
        e
      );
      Se.current = Be, We(Be), (Ie = Et.current) == null || Ie.setSelection(Be);
    }
  }, Tr = ($) => {
    var fe, Ne;
    if (Pe.current) return;
    const B = $ == null ? void 0 : $.relatedTarget;
    if (!((fe = B == null ? void 0 : B.closest) != null && fe.call(B, "[data-search-edit]") || (Ne = B == null ? void 0 : B.closest) != null && Ne.call(B, "[data-search-edit-layer]")) && Vt.current) {
      if (ft.current) {
        ft.current = !1;
        return;
      }
      Wt();
    }
  }, gt = le(($) => {
    const B = He.current ?? St.current, fe = B ? ur(B) : { next: [], prev: [] }, Ne = () => {
      var Be;
      if (s === "single" && F) {
        vt.current = !0;
        const et = (Be = Et.current) == null ? void 0 : Be.activateHighlighted();
        return vt.current = !1, !!et;
      }
      return !1;
    };
    if ($e) {
      if (Ne()) {
        $e(B ?? void 0);
        return;
      }
      F && Wt(!1, !0), $e(B ?? void 0);
      return;
    }
    if (Ne()) {
      re == null || re();
      const Be = $ ? fe.prev[0] : fe.next[0];
      Be == null || Be.focus();
      return;
    }
    F && Wt(!1, !0), re == null || re();
    const Ie = $ ? fe.prev[0] : fe.next[0];
    Ie == null || Ie.focus();
  }, [s, F, $e, Wt, re]), tr = le(($, B) => {
    const fe = be.get($.id);
    if (!fe)
      return /* @__PURE__ */ X(lt, { children: [
        /* @__PURE__ */ h(jr, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: $.label })
      ] });
    const Ne = !!w && (i === "label" ? ae.has(fe.label.toLowerCase()) : w.has(ve(fe))), Ie = (m == null ? void 0 : m(fe)) ?? fe.badge ?? null;
    return /* @__PURE__ */ X(lt, { children: [
      d ? /* @__PURE__ */ h(lt, { children: d(fe, B.checked) }) : /* @__PURE__ */ X(lt, { children: [
        fe.icon && /* @__PURE__ */ h("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: fe.icon }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: fe.label }),
        Ie && /* @__PURE__ */ h("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Ie }),
        g == null ? void 0 : g(fe)
      ] }),
      Ne && /* @__PURE__ */ h("span", { className: "shrink-0 inline-flex", title: x, "aria-label": x, children: /* @__PURE__ */ h(Gs, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [be, w, ae, i, ve, m, d, g, x]), kn = /* @__PURE__ */ h(
    El,
    {
      ref: Et,
      mode: "inline",
      hideTrigger: !0,
      open: F,
      onOpenChange: Pn,
      anchorRef: o === "morph" ? Mt : ne ? on : Xe,
      items: Ue,
      groups: r,
      query: wn,
      onSelect: xn,
      closeOnSelect: s === "single",
      selectedId: s === "single" && pe[0] !== void 0 ? Dn(pe[0], n, i) : void 0,
      multiple: s === "multiple" ? {
        selectedIds: pe,
        mode: "live",
        onDraftChange: Ct,
        onToggle: Rn,
        onCommit: Ml,
        max: Z,
        disabledIds: ye,
        indicator: Te,
        groupToken: Re
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: s === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Me ?? "open") === "open",
      expandableGroups: r.length > 0 && Me === "accordion",
      groupExpandMode: "single",
      renderItem: tr,
      editRecord: bn ? ($) => {
        const B = be.get($.id);
        return B ? u(B) : void 0;
      } : void 0,
      onEditPendingChange: kr,
      onEditExitTab: gt,
      emptyTitle: ct ? "Searching…" : Le,
      emptyHint: ct ? "Fetching matching records." : de,
      theme: ze,
      panelWidth: P,
      panelMinWidth: W,
      keepAllRows: q,
      maxMenuHeight: L,
      portalTarget: ee
    }
  ), xt = o === "chip", In = o === "wrap", Ye = !xt && !In && ne, Sn = !F && !sn, nr = F ? R : sn, mt = {
    ref: dt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: F ? R : xt ? e.join(", ") : sn,
    disabled: M,
    readOnly: N,
    placeholder: "",
    onFocus: ($) => {
      qt(), At.revealElement($.currentTarget);
    },
    onClick: qt,
    onChange: Er,
    onBlur: Tr,
    onKeyDown: Ft,
    autoComplete: "off",
    spellCheck: !1,
    ...bn ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, rr = se.pickerField.chip.py, Dt = se.pickerField.chip.px, En = se.pickerField.chip.fs;
  if (o === "button") {
    const $ = (Ie) => Ft(Ie), B = F ? pe : e, fe = To(B, n, i, a, l), Ne = !fe;
    return /* @__PURE__ */ X(
      "div",
      {
        ref: Xe,
        "data-picker-field": !0,
        className: `relative ${E}`,
        style: T,
        onMouseDown: (Ie) => Ie.stopPropagation(),
        onContextMenu: (Ie) => {
          Ie.preventDefault(), Ie.stopPropagation();
        },
        children: [
          p ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: p({ values: [...B], items: n, display: fe, open: F, toggle: qt }) }) : /* @__PURE__ */ X(
            dr,
            {
              ref: St,
              variant: "outline",
              theme: ze === "dark" ? "dark" : "light",
              disabled: M,
              onClick: v ? void 0 : () => F ? Wt() : qt(),
              onKeyDown: $,
              "data-search-trigger": !0,
              "data-state": F ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": F && !Lt,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && B.length > 0 ? /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: B.map((Ie) => /* @__PURE__ */ h(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: C(Ie)
                  },
                  Ie
                )) }) : /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate text-left ${Ne ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: fe || k }),
                /* @__PURE__ */ h(sr, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          kn
        ]
      }
    );
  }
  if (o === "morph")
    return /* @__PURE__ */ h(
      _i,
      {
        expanded: F,
        collapsedWidth: U,
        expandedWidth: S,
        rootRef: Xe,
        "data-picker-field": !0,
        className: E,
        style: T,
        trigger: p ? p({ values: [...e], items: n, display: sn, open: F, toggle: qt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ X(
            Bt,
            {
              disabled: M,
              tabIndex: F ? -1 : 0,
              onClick: qt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${rr}px ${Dt}px`, fontSize: En },
              children: [
                /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate ${Sn ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: sn || k }),
                /* @__PURE__ */ h(sr, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ X("div", { ref: Mt, className: "relative h-full", children: [
          /* @__PURE__ */ h(
            "input",
            {
              ...mt,
              tabIndex: F ? 0 : -1,
              className: `${Vr("sm")} h-full w-full`,
              style: Ee
            }
          ),
          kn
        ] })
      }
    );
  const Ot = xt ? rr : 0, hn = xt ? Dt : 0;
  return v ? /* @__PURE__ */ h(
    "div",
    {
      ref: Xe,
      "data-picker-field": !0,
      className: `relative ${xt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : In ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${E}`,
      style: xt ? { padding: `${Ot}px ${hn}px`, fontSize: En, ...T } : T,
      children: /* @__PURE__ */ h(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: sn,
          className: xt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ X(
    "div",
    {
      ref: Xe,
      "data-picker-field": !0,
      className: `relative ${xt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : In ? "flex min-h-[1lh] w-full" : Ye ? "w-max max-w-[400px]" : "h-[1lh] w-full"} ${E}`,
      style: xt ? { padding: `${Ot}px ${hn}px`, fontSize: En, ...T } : Ye ? { minWidth: "100%", ...T } : T,
      onMouseDown: ($) => $.stopPropagation(),
      onContextMenu: ($) => {
        $.preventDefault(), $.stopPropagation();
      },
      onAuxClick: qt,
      children: [
        xt && p ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: p({ values: [...e], items: n, display: sn, open: F, toggle: qt }) }) : In ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ X("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ h("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${nr || k}​` }),
            /* @__PURE__ */ h(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${Sn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: nr || k
              }
            ),
            /* @__PURE__ */ h(
              "textarea",
              {
                ...mt,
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
        ) : Ye ? /* @__PURE__ */ h(
          "input",
          {
            ...mt,
            placeholder: k,
            className: "block max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", minWidth: "100%", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ X(lt, { children: [
          a === "chips" && !F ? /* @__PURE__ */ X("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map(($) => /* @__PURE__ */ h(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: C($)
              },
              $
            )),
            e.length === 0 && /* @__PURE__ */ h("span", { className: "italic text-[color:var(--ui-text-muted)]", children: k })
          ] }) : /* @__PURE__ */ h(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${xt ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Sn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: nr || k
            }
          ),
          /* @__PURE__ */ h(
            "input",
            {
              ...mt,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: xt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: hn, paddingRight: hn + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        xt && /* @__PURE__ */ h(sr, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        kn
      ]
    }
  );
}
function Ll({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: s = 88,
  expandedWidth: o = 200,
  variant: a = "subtle",
  triggerCollapse: l = !1,
  iconWithLabel: f = !0,
  triggerReveal: p = !1,
  theme: d,
  active: u = !1,
  autoFocus: m = !1,
  onExpandedChange: g,
  stretch: w = !1,
  actions: x,
  leadingIcon: k,
  showClear: v = !0,
  onSubmit: N,
  onCancel: M,
  cancelOnEscape: V = !1,
  cancelOnOutside: O = !1,
  className: ce = "",
  "aria-label": ie
}) {
  const [y, A] = ge(m), E = D(y);
  E.current = y;
  const T = D(null), P = D(null), W = D(null), { reveal: _ } = ta(P), q = Kt(), L = q.iconButton, ee = Bi("sm"), ne = q.button.minimal.px + 1, Y = le((Z) => {
    E.current !== Z && (E.current = Z, A(Z), g == null || g(Z));
  }, [g]), U = le((Z = !1) => {
    var ye;
    Y(!1), (ye = P.current) == null || ye.blur(), Z && requestAnimationFrame(() => {
      var Te;
      return (Te = W.current) == null ? void 0 : Te.focus({ preventScroll: !0 });
    });
  }, [Y]), S = le(() => {
    const Z = P.current;
    if (!Z) return;
    Z.focus({ preventScroll: !0 });
    const ye = Z.value.length;
    Z.setSelectionRange(ye, ye), _();
  }, [_]), ke = le(() => {
    E.current || Xs(() => Y(!0)), S();
  }, [Y, S]);
  he(() => {
    m && !E.current && Y(!0);
  }, [m, Y]), Ve(() => {
    m && y && S();
  }, [m, y, S]), he(() => {
    var Te;
    if (!y) return;
    const Z = ((Te = T.current) == null ? void 0 : Te.ownerDocument) ?? document, ye = (Me) => {
      var J;
      const Re = Me.target;
      Re && ((J = T.current) != null && J.contains(Re) || (O && (M == null || M()), U()));
    };
    return Z.addEventListener("pointerdown", ye, !0), () => Z.removeEventListener("pointerdown", ye, !0);
  }, [y, U, O, M]);
  const oe = le((Z) => {
    var Te;
    if (!y) return;
    const ye = Z.relatedTarget;
    ye && ((Te = T.current) != null && Te.contains(ye)) || (O && (M == null || M()), U());
  }, [y, U, O, M]), re = le((Z) => {
    if (Z.key === "Enter") {
      if (Z.preventDefault(), nn(Z)) return;
      N == null || N(e), U(!0);
      return;
    }
    Z.key === "Escape" && (Z.preventDefault(), Z.stopPropagation(), V ? M == null || M() : t(""), U(!0));
  }, [t, U, V, M, N, e]), j = r === void 0 ? /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5" }) : r, $e = k === void 0 ? j : k, de = 8 + (((x == null ? void 0 : x.length) || 0) + (v && e ? 1 : 0)) * (L.box + 2), De = (Z) => /* @__PURE__ */ h(
    "span",
    {
      style: { width: L.icon, height: L.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: Z
    }
  );
  return /* @__PURE__ */ h(
    _i,
    {
      expanded: y,
      collapsedWidth: s,
      expandedWidth: o,
      rootRef: T,
      shrink: !0,
      stretch: w,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": y ? "true" : "false",
      className: ce,
      onBlur: oe,
      trigger: /* @__PURE__ */ h(
        dr,
        {
          ref: W,
          type: "button",
          variant: a,
          size: "minimal",
          theme: d,
          icon: j,
          collapse: l,
          iconWithLabel: f,
          revealOnHover: p,
          active: u,
          keepLabelOnActive: !0,
          onClick: ke,
          className: `${l ? "w-auto" : "w-full"} ${w ? "justify-center" : "justify-start"} ${y ? "pointer-events-none" : ""}`,
          tabIndex: y ? -1 : 0,
          "aria-expanded": y,
          "aria-label": ie || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ X(lt, { children: [
        $e && /* @__PURE__ */ h(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ne, width: L.icon, height: L.icon },
            children: De($e)
          }
        ),
        /* @__PURE__ */ h(
          "input",
          {
            ref: P,
            value: e,
            onChange: (Z) => t(Z.target.value),
            onKeyDown: re,
            placeholder: i,
            "aria-label": ie || i,
            tabIndex: y ? 0 : -1,
            "data-morph-search-input": !0,
            style: { ...ee, paddingLeft: $e ? ne + L.icon + 6 : 10, paddingRight: de },
            className: `${Vr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ X("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          x == null ? void 0 : x.map((Z) => /* @__PURE__ */ h(
            Bt,
            {
              "aria-label": Z.label,
              title: Z.label,
              tabIndex: y ? 0 : -1,
              onMouseDown: (ye) => ye.preventDefault(),
              onClick: () => {
                Z.onClick(e, { close: () => U(!0) }), Z.keepOpen || U(!0);
              },
              style: { width: L.box, height: L.box },
              className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
              "data-morph-search-action": Z.key,
              children: De(Z.icon)
            },
            Z.key
          )),
          v && e && /* @__PURE__ */ h(
            Bt,
            {
              "aria-label": "Clear",
              tabIndex: y ? 0 : -1,
              onClick: () => {
                var Z;
                t(""), (Z = P.current) == null || Z.focus({ preventScroll: !0 });
              },
              style: { width: L.box, height: L.box },
              className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ h(gr, { size: L.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Fu({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ h(jr, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: s,
  clearOnSubmit: o = !0,
  clearOnCancel: a = !0,
  onChange: l,
  value: f,
  variant: p = "primary",
  triggerCollapse: d = !1,
  iconWithLabel: u = !0,
  ...m
}) {
  const g = (k) => {
    i == null || i(k), o && l("");
  }, w = () => {
    s == null || s(), a && l("");
  }, x = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ h(Wr, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : [],
    ...s ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ h(gr, { className: "w-3.5 h-3.5" }),
      onClick: w
    }] : []
  ];
  return /* @__PURE__ */ h(
    Ll,
    {
      ...m,
      value: f,
      onChange: l,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: d,
      iconWithLabel: u,
      leadingIcon: n,
      actions: x,
      showClear: !1,
      variant: p,
      onSubmit: i ? g : void 0,
      onCancel: s ? w : void 0,
      cancelOnEscape: !!s,
      cancelOnOutside: !!s
    }
  );
}
const Rl = 28, Pl = 30, Il = 12;
function Hu(e) {
  return e !== void 0 && Number.isFinite(e) && e > 0 ? Math.max(1, Math.floor(e)) : void 0;
}
function Ku({
  baseRowHeight: e = Rl,
  baseHeaderHeight: t = Pl,
  fontSize: n = Il,
  baseFontSize: r,
  heightScale: i
} = {}) {
  const s = r !== void 0 && r > 0 ? n / r : 1, o = i !== void 0 && Number.isFinite(i) && i > 0 ? i : s;
  return {
    scale: o,
    rowHeight: Math.max(1, Math.round(e * o)),
    headerHeight: Math.max(0, Math.round(t * o))
  };
}
function hr(e) {
  return `${e.rowKey}\0${e.colKey}`;
}
function bi(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e.rowKeys], r = e.columns.map((a) => ({ ...a })), i = e.locked, s = new Set(n), o = new Map(r.map((a) => [a.key, a]));
  return {
    revision: e.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(a, l) {
      const f = hr({ rowKey: a, colKey: l });
      if (t.has(f)) return t.get(f);
      const p = s.has(a) && o.has(l) ? e.readValue(a, l) : void 0;
      return t.set(f, p), p;
    }
  };
}
function _n(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = hr(n);
    t.has(r) && t.delete(r), t.set(r, n);
  }
  return [...t.values()];
}
function Ds(e, t) {
  const n = (f, p, d) => ({
    rowKey: f.rowKey,
    colKey: f.colKey,
    rawValue: p,
    provenance: d
  });
  if (e.kind === "edit")
    return [n(e, e.rawValue, "edit")];
  if (e.kind === "clear")
    return _n(e.cells.map((f) => n(f, "", "clear")));
  if (e.kind === "cut")
    return _n(e.cells.map((f) => n(f, "", "cut")));
  if (e.kind === "fill")
    return _n(e.cells.map((f) => n(f, e.rawValue, "fill")));
  if (e.kind === "relative")
    return _n(e.entries.map((f) => n(f, f.rawValue, "relative")));
  if (e.values.length === 0) return [];
  const r = t.rowKeys.indexOf(e.start.rowKey), i = t.columns.findIndex((f) => f.key === e.start.colKey);
  if (r < 0 || i < 0) return [];
  const s = Math.max(...e.values.map((f) => f.length)), o = e.rows !== void 0 ? Math.max(0, Math.trunc(e.rows)) : e.values.length, a = e.cols !== void 0 ? Math.max(0, Math.trunc(e.cols)) : s;
  if (o === 0 || a === 0) return [];
  const l = [];
  for (let f = 0; f < o; f++) {
    const p = r + f;
    if (p >= t.rowKeys.length) continue;
    const d = e.values[f % e.values.length] ?? [], u = d.length || 1;
    for (let m = 0; m < a; m++) {
      const g = i + m, w = t.columns[g];
      w && l.push({
        rowKey: t.rowKeys[p],
        colKey: w.key,
        rawValue: d[m % u] ?? "",
        provenance: "paste"
      });
    }
  }
  return _n(l);
}
function Fl(e) {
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
function Ns(e, t, n, r, i = (s) => t.readValue(s.rowKey, s.colKey)) {
  const s = new Set(t.rowKeys), o = new Map(t.columns.map((u) => [u.key, u])), a = { kind: r, revision: t.revision, drafts: [], batchError: null, diagnostics: [] }, l = _n(e);
  for (const u of l) {
    const m = hr(u), g = i(u), w = o.get(u.colKey), x = {
      rowKey: u.rowKey,
      colKey: u.colKey,
      key: m,
      rawValue: u.rawValue,
      provenance: u.provenance,
      baseline: g,
      status: "valid"
    };
    if (!s.has(u.rowKey) || !w) {
      const N = "Cell is no longer present.";
      a.drafts.push({
        target: { ...x, status: "invalid", code: "missing-target", message: N }
      }), a.diagnostics.push({ rowKey: u.rowKey, colKey: u.colKey, code: "missing-target", message: N, rawValue: u.rawValue });
      continue;
    }
    if (t.locked) {
      a.drafts.push({
        target: { ...x, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (w.editable === !1) {
      a.drafts.push({
        target: { ...x, status: "protected", code: "column-readonly", message: "This column is protected." }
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
        const V = typeof N == "boolean" ? "protected" : N.code ?? "protected", O = typeof N == "boolean" ? "This cell is protected." : N.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...x, status: "protected", code: V, message: O } });
        continue;
      }
    }
    const k = {
      rowKey: u.rowKey,
      colKey: u.colKey,
      rawValue: u.rawValue,
      provenance: u.provenance,
      baseline: g,
      snapshot: t
    }, v = n.parse ? n.parse(u.rawValue, k) : { ok: !0, value: u.rawValue };
    if (!v.ok) {
      const N = v.code ?? "invalid-value";
      a.drafts.push({
        target: { ...x, status: "invalid", code: N, message: v.error }
      }), a.diagnostics.push({ rowKey: u.rowKey, colKey: u.colKey, code: N, message: v.error, rawValue: u.rawValue });
      continue;
    }
    a.drafts.push({
      target: { ...x, status: "valid", value: v.value },
      parsedEntry: { ...k, value: v.value }
    });
  }
  const f = a.drafts.flatMap((u) => u.parsedEntry ? [u.parsedEntry] : []);
  if (n.validateBatch && f.length > 0) {
    let u;
    try {
      u = n.validateBatch(f, { snapshot: t, kind: r });
    } catch (m) {
      u = { ok: !1, message: m instanceof Error ? m.message : String(m) };
    }
    if (u && !u.ok) {
      const m = u.issues ?? [];
      let g = !1;
      for (const w of m) {
        const x = w.rowKey ?? null, k = w.colKey ?? null, v = x !== null && k !== null ? a.drafts.find((N) => N.parsedEntry && N.target.rowKey === x && N.target.colKey === k) : void 0;
        if (v && v.parsedEntry) {
          g = !0;
          const N = w.code ?? "rejected";
          v.target.status = "invalid", v.target.code = N, v.target.message = w.message, v.parsedEntry = void 0, a.diagnostics.push({
            rowKey: v.target.rowKey,
            colKey: v.target.colKey,
            code: N,
            message: w.message,
            rawValue: v.target.rawValue
          });
        } else
          a.batchError = u.message ?? w.message;
      }
      !g && !u.message && m.length === 0 ? a.batchError = "Edit operation rejected." : !g && u.message && (a.batchError = u.message);
    }
  }
  const p = Fl(a), d = a.drafts.flatMap((u) => u.parsedEntry ? [u.parsedEntry] : []);
  return n.preview && d.length > 0 && p.batchError === null && (p.preview = n.preview(p, d)), p;
}
function Hl(e, t, n = {}) {
  const r = bi(t), i = Ds(e, r);
  return Ns(i, r, n, e.kind, (s) => r.readValue(s.rowKey, s.colKey));
}
function $s(e) {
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
function zu(e, t, n) {
  var i;
  const r = Hl(e, t, n);
  return r.ok ? (n.commit($s(r)), { plan: r, committed: !0 }) : {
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
function Kl(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function zl(e, t) {
  let n = bi(e);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let s = null, o = [], a = !1, l;
  const f = () => r.size === 0 ? fi(n.revision, s ?? "edit") : Ns(
    [...r.values()],
    n,
    t,
    s ?? "edit",
    (x) => n.readValue(x.rowKey, x.colKey)
  ), p = (x) => {
    const k = [];
    for (const v of x.targets)
      v.status !== "protected" && k.push(v.key);
    return k;
  }, d = (x) => {
    var v;
    const k = p(x);
    return Kl(k, o) ? o : (o = k, (v = t.onDirtyChange) == null || v.call(t, [...k]), k);
  }, u = () => {
    for (const x of [...i]) x();
  }, m = (x) => {
    l = { ...l, ...x };
  }, g = (x = l.status, k = l.conflict) => {
    const v = f(), N = d(v);
    return m({ plan: v, status: x, conflict: k, revision: n.revision, dirtyKeys: [...N] }), u(), v;
  };
  l = {
    status: "editing",
    revision: n.revision,
    plan: fi(n.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const w = (x) => ({
    ok: !1,
    reason: x,
    plan: l.plan,
    ...l.plan.batchError ? { error: l.plan.batchError } : {}
  });
  return {
    getState: () => l,
    subscribe(x) {
      return i.add(x), () => {
        i.delete(x);
      };
    },
    stage(x) {
      if (l.status === "committed" || l.status === "cancelled")
        throw new Error("Edit session is finished.");
      const k = Ds(x, n);
      for (const v of k) {
        const N = hr(v);
        r.has(N) && r.delete(N), r.set(N, v);
      }
      return s = s === null || s === x.kind ? x.kind : "mixed", g();
    },
    remove(x) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(hr(x)) ? !1 : (g(), !0);
    },
    refresh(x) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (n = bi(x), g("editing", null));
    },
    confirm(x) {
      var P, W;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const k = l.plan;
      if (k.invalidTargets.length > 0 || k.batchError !== null) return w("invalid");
      if (k.validTargets.length === 0) return w("empty");
      const v = k.validTargets.map((_) => ({ rowKey: _.rowKey, colKey: _.colKey })), N = (_, q, L = v, ee) => ({
        kind: _,
        message: q,
        targets: L,
        expectedRevision: n.revision,
        ...ee !== void 0 ? { actualRevision: ee } : {}
      });
      let M, V = !1;
      try {
        M = x ?? ((P = t.getSnapshot) == null ? void 0 : P.call(t));
      } catch {
        V = !0;
      }
      if (!M) {
        const _ = N(
          "unavailable",
          V ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), q = l.status === "stale" && l.conflict ? l.conflict : _;
        return l = { ...l, status: "stale", conflict: q }, u(), { ok: !1, reason: "conflict", conflict: q, plan: k };
      }
      const O = new Set(M.rowKeys), ce = new Map(M.columns.map((_) => [_.key, _]));
      if (M.locked) {
        const _ = N("locked", "This version is locked.", v, M.revision);
        return l = { ...l, status: "stale", conflict: _ }, u(), { ok: !1, reason: "conflict", conflict: _, plan: k };
      }
      const ie = [], y = [], A = [];
      for (const _ of k.validTargets) {
        const q = { rowKey: _.rowKey, colKey: _.colKey }, L = ce.get(_.colKey);
        if (!O.has(_.rowKey) || !L) {
          ie.push(q);
          continue;
        }
        if (L.editable === !1) {
          y.push(q);
          continue;
        }
        if (t.canEdit) {
          let ne;
          try {
            ne = t.canEdit(q, M);
          } catch {
            ne = !1;
          }
          if (!(typeof ne == "boolean" ? ne : ne.allowed)) {
            y.push(q);
            continue;
          }
        }
        const ee = M.readValue(_.rowKey, _.colKey);
        Object.is(ee, _.baseline) || A.push(q);
      }
      let E = null;
      if (ie.length > 0 ? E = N("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", ie, M.revision) : y.length > 0 ? E = N("permission", "Some target cells are no longer editable.", y, M.revision) : A.length > 0 ? E = N("baseline", "The underlying values changed since this edit began.", A, M.revision) : M.revision !== n.revision && (E = N("revision", "The grid changed since this edit began. Review the refreshed draft.", v, M.revision)), E)
        return l = { ...l, status: "stale", conflict: E }, u(), { ok: !1, reason: "conflict", conflict: E, plan: k };
      const T = $s(k);
      a = !0;
      try {
        t.commit(T);
      } catch (_) {
        a = !1;
        const q = _ instanceof Error ? _.message : String(_);
        return l = { ...l, error: q }, u(), { ok: !1, reason: "commit-failed", error: q, plan: k };
      }
      return a = !1, o = [], (W = t.onDirtyChange) == null || W.call(t, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, u(), { ok: !0, batch: T, plan: k };
    },
    cancel() {
      var k;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), s = null;
      const x = o.length > 0;
      o = [], x && ((k = t.onDirtyChange) == null || k.call(t, [])), l = {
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
function Ou(e) {
  const t = e.columns.map((y) => ({ ...y })), n = new Map(t.map((y) => [y.key, y])), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  let l = 0, f = !1;
  const p = (y, A) => {
    var E;
    return ((E = e.getRowKey) == null ? void 0 : E.call(e, y, A)) ?? y.key ?? String(A);
  }, d = () => {
    var A;
    const y = e.getRows();
    return {
      rows: y,
      rowKeys: y.map((E, T) => p(E, T)),
      columns: t,
      locked: !!((A = e.isLocked) != null && A.call(e))
    };
  }, u = () => {
    var y;
    if (!f) {
      for (const A of [...o]) A();
      (y = e.onChange) == null || y.call(e);
    }
  }, m = () => {
    if (!e.onDirtyChange) return;
    const y = [];
    for (const A of a.values()) y.push(...A);
    e.onDirtyChange(y);
  }, g = (y, A) => e.validate ? Js(e.validate(y, A), y) : { ok: !0, errors: {}, messages: [], value: y }, w = (y, A, E) => {
    const T = n.get(y);
    if (!T || T.editable === !1) return !1;
    if (!e.cellAccess) return !0;
    const P = e.cellAccess({ colKey: y, values: A }, E);
    return typeof P == "boolean" ? P : P.allowed;
  }, x = (y, A) => t.filter((E) => E.editable !== !1 && w(E.key, y, A)).map((E) => E.key), k = (y, A) => {
    var P;
    if (e.draftLabel) return e.draftLabel(y, A);
    const E = (P = t[0]) == null ? void 0 : P.key;
    return (E ? String(y[E] ?? "").trim() : "") || `Draft ${A + 1}`;
  }, v = (y, A = d()) => {
    var q;
    const E = A.rows.map((L, ee) => ({
      key: A.rowKeys[ee],
      row: L
    })), T = /* @__PURE__ */ new Map(), P = [];
    for (const L of E)
      L.key !== y.key && (T.set(L.key, L.row), P.push(L.key));
    T.set(y.key, y.baselineValues), P.push(y.key);
    const W = t.map((L) => ({ key: L.key, editable: L.editable !== !1 }));
    return {
      revision: ((q = e.getRevision) == null ? void 0 : q.call(e, A, y.key, y.baselineValues)) ?? (() => {
        const L = [`locked:${A.locked ? "1" : "0"}`];
        for (const ee of W) L.push(`c:${ee.key}:${ee.editable ? "1" : "0"}`);
        for (const ee of P) {
          L.push(`r:${ee}`);
          const ne = T.get(ee);
          for (const Y of W) L.push(`${(ne == null ? void 0 : ne[Y.key]) ?? ""}`);
        }
        return Zs(L);
      })(),
      rowKeys: P,
      columns: W,
      locked: A.locked,
      readValue(L, ee) {
        var ne;
        return (ne = T.get(L)) == null ? void 0 : ne[ee];
      }
    };
  }, N = (y, A = d()) => {
    if (!A.rowKeys.includes(y.key)) return null;
    const E = y.session.getState();
    return {
      kind: "revision",
      message: "A live row now uses this draft key. Discard this draft and create a new one.",
      targets: E.plan.targets.map((T) => ({ rowKey: T.rowKey, colKey: T.colKey })),
      expectedRevision: E.revision
    };
  }, M = (y, A) => {
    const E = { ...y };
    for (const T of A)
      E[T.colKey] = typeof T.value == "string" ? T.value : String(T.rawValue ?? "");
    return E;
  }, V = (y, A, E) => {
    var _;
    const T = ((_ = e.createValues) == null ? void 0 : _.call(e, { columns: t })) ?? Object.fromEntries(t.map((q) => [q.key, ""])), P = {
      key: y,
      sequence: A,
      baselineValues: { ...T },
      currentValues: { ...T },
      insertAfterKey: E,
      touched: /* @__PURE__ */ new Set(),
      attempted: !1,
      session: null,
      createdKey: null
    }, W = zl(v(P), {
      getSnapshot: () => v(P),
      canEdit(q, L) {
        if (q.rowKey !== P.key) return { allowed: !1, code: "missing-target", message: "Draft row is no longer present." };
        if (L.locked) return { allowed: !1, code: "version-locked", message: "This version is locked." };
        const ee = n.get(q.colKey);
        if (!ee || ee.editable === !1) return { allowed: !1, code: "column-readonly", message: "This column is protected." };
        if (!e.cellAccess) return !0;
        const ne = d(), Y = e.cellAccess({ colKey: q.colKey, values: P.currentValues }, ne);
        return Y;
      },
      validateBatch(q) {
        const L = d(), ee = M(P.baselineValues, q), ne = g(ee, L);
        if (ne.ok) return { ok: !0 };
        const Y = Object.entries(ne.errors).map(([U, S]) => ({
          rowKey: P.key,
          colKey: U,
          code: "pending-draft-invalid",
          message: S
        }));
        return {
          ok: !1,
          message: ne.messages[0],
          ...Y.length > 0 ? { issues: Y } : {}
        };
      },
      commit(q) {
        const L = { ...P.baselineValues };
        for (const U of q.entries) {
          if (U.rowKey !== P.key) continue;
          const S = U.rawValue;
          L[U.colKey] = typeof S == "string" ? S : String(S ?? "");
        }
        const ee = d(), ne = g(L, ee);
        if (!ne.ok || ne.value === void 0)
          throw new Error(ne.messages[0] || "Enter the draft row details.");
        const Y = e.commit({
          draftKey: P.key,
          values: { ...L },
          value: ne.value,
          insertAfterKey: P.insertAfterKey
        });
        P.createdKey = typeof Y == "string" ? Y : null, P.committedValue = ne.value, P.committedValues = { ...L }, P.committedBatch = q, i.set(P.key, P.createdKey), s.set(P.key, {
          value: ne.value,
          values: { ...L },
          batch: q
        });
      },
      onDirtyChange(q) {
        a.set(P.key, q), m(), u();
      }
    });
    return P.session = W, P;
  }, O = (y, A) => {
    const E = d(), T = { ...y.currentValues }, P = g(T, E), W = y.session.getState(), _ = {};
    for (const [ee, ne] of Object.entries(P.errors))
      (y.attempted || y.touched.has(ee)) && (_[ee] = ne);
    const q = x(T, E), L = y.touched.size > 0 || Object.keys(T).some((ee) => T[ee] !== y.baselineValues[ee]);
    return {
      key: y.key,
      values: T,
      baselineValues: { ...y.baselineValues },
      insertAfterKey: y.insertAfterKey,
      touched: [...y.touched],
      attempted: y.attempted,
      validation: P,
      visibleErrors: _,
      conflict: N(y, E) ?? W.conflict,
      error: W.error,
      status: W.status,
      dirty: L,
      label: k(T, A),
      editableColKeys: q,
      firstEditableColKey: q[0] ?? null
    };
  }, ce = (y) => r.get(y);
  return {
    columns: t,
    createDraft(y) {
      var q;
      if (f || d().locked) return null;
      if (!e.allowMultiple && r.size > 0) return r.keys().next().value ?? null;
      l += 1;
      const A = ((q = e.createDraftKey) == null ? void 0 : q.call(e, l)) ?? `draft:row:${l}`, E = d(), T = /* @__PURE__ */ new Set([
        ...E.rowKeys,
        ...r.keys(),
        ...i.keys()
      ]);
      for (const L of i.values()) L && T.add(L);
      let P = A, W = 1;
      for (; T.has(P); )
        W += 1, P = `${A}:${W}`;
      const _ = V(P, l, (y == null ? void 0 : y.insertAfterKey) ?? null);
      return r.set(P, _), u(), P;
    },
    stageEdit(y, A, E) {
      const T = ce(y);
      if (!T || !n.has(A)) return null;
      const P = T.session.getState().status;
      if (P === "committed" || P === "cancelled") return null;
      const W = d();
      !W.locked && w(A, T.currentValues, W) && (T.currentValues[A] = E, T.touched.add(A));
      const _ = T.session.stage({ kind: "edit", rowKey: y, colKey: A, rawValue: E });
      return u(), _;
    },
    stageEdits(y, A, E = "paste") {
      var Y;
      const T = ce(y);
      if (!T) return null;
      const P = T.session.getState().status;
      if (P === "committed" || P === "cancelled") return null;
      const W = [], _ = d();
      for (const U of A)
        n.has(U.colKey) && (!_.locked && w(U.colKey, T.currentValues, _) && (T.currentValues[U.colKey] = U.rawValue, T.touched.add(U.colKey)), W.push({ rowKey: y, colKey: U.colKey, rawValue: U.rawValue }));
      if (W.length === 0) return T.session.getState().plan;
      const q = ((Y = W[0]) == null ? void 0 : Y.rawValue) ?? "", L = W.every((U) => U.rawValue === q), ee = E === "fill" && L ? { kind: "fill", cells: W.map((U) => ({ rowKey: U.rowKey, colKey: U.colKey })), rawValue: q } : { kind: "relative", entries: W }, ne = T.session.stage(ee);
      return u(), ne;
    },
    removeEdit(y, A) {
      const E = ce(y);
      return !E || !E.session.remove({ rowKey: y, colKey: A }) ? !1 : (Object.prototype.hasOwnProperty.call(E.baselineValues, A) ? E.currentValues[A] = E.baselineValues[A] : delete E.currentValues[A], E.touched.delete(A), u(), !0);
    },
    confirm(y) {
      const A = ce(y);
      if (!A)
        return {
          ok: !1,
          draftKey: y,
          reason: "missing-draft",
          plan: { kind: "edit", revision: "", targets: [], validTargets: [], invalidTargets: [], protectedTargets: [], diagnostics: [], batchError: null, ok: !1 }
        };
      const E = d(), T = N(A, E);
      if (T) {
        A.attempted = !0;
        const q = A.session.getState();
        return u(), {
          ok: !1,
          draftKey: y,
          reason: "conflict",
          plan: q.plan,
          conflict: T
        };
      }
      const P = A.session.confirm(v(A, E));
      if (!P.ok) {
        A.attempted = !0, u();
        const q = P;
        return {
          ok: !1,
          draftKey: y,
          reason: q.reason,
          plan: q.plan,
          ...q.conflict ? { conflict: q.conflict } : {},
          ...q.error ? { error: q.error } : {}
        };
      }
      const W = s.get(y), _ = A.createdKey;
      return r.delete(y), a.delete(y), m(), u(), {
        ok: !0,
        draftKey: y,
        rowKey: _,
        value: (W == null ? void 0 : W.value) ?? void 0,
        values: (W == null ? void 0 : W.values) ?? { ...A.currentValues },
        batch: (W == null ? void 0 : W.batch) ?? P.batch,
        plan: P.plan
      };
    },
    refresh(y) {
      const A = ce(y);
      if (!A) return null;
      const E = A.session.refresh(v(A));
      return A.attempted = !1, u(), E;
    },
    discard(y) {
      const A = ce(y);
      return A ? (A.session.cancel(), r.delete(y), a.delete(y), m(), u(), !0) : !1;
    },
    discardAll() {
      for (const y of r.values()) y.session.cancel();
      r.clear(), a.clear(), m(), u();
    },
    getDrafts() {
      return [...r.values()].map((y, A) => O(y, A));
    },
    getDraft(y) {
      const A = ce(y);
      if (!A) return null;
      const E = [...r.keys()].indexOf(y);
      return O(A, E);
    },
    getDisplayRows(y) {
      const A = y ?? e.getRows();
      return Qs({
        rows: A,
        ...e.getRowKey ? { getRowKey: e.getRowKey } : {},
        drafts: [...r.values()].map((E) => ({
          key: E.key,
          values: { ...E.currentValues },
          insertAfterKey: E.insertAfterKey
        }))
      });
    },
    hasDirtyDrafts() {
      return [...r.values()].some((y) => y.touched.size > 0 || Object.keys(y.currentValues).some((E) => y.currentValues[E] !== y.baselineValues[E]) || y.session.getState().dirtyKeys.length > 0);
    },
    getDirtyKeys() {
      const y = [];
      for (const A of r.values()) y.push(...A.session.getState().dirtyKeys);
      return y;
    },
    getCreatedKey(y) {
      return i.get(y) ?? null;
    },
    isDraftKey(y) {
      return r.has(y);
    },
    subscribe(y) {
      return o.add(y), () => {
        o.delete(y);
      };
    },
    dispose() {
      if (!f) {
        for (const y of r.values()) y.session.cancel();
        r.clear(), a.clear(), o.clear(), f = !0, m();
      }
    }
  };
}
const Ol = 8, Bl = 6, Mr = "flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5", Co = 'button, a[href], input:not([type="hidden"]), select, textarea, [role="button"], [data-picker-field]';
function Do(e) {
  return e ? Array.from(e.querySelectorAll(Co)).filter((t) => {
    var r;
    const n = (r = t.parentElement) == null ? void 0 : r.closest(Co);
    return !n || !e.contains(n);
  }) : [];
}
const Bu = ({
  header: e,
  footer: t,
  tableOutline: n,
  themeOverrides: r,
  className: i = "",
  testId: s,
  children: o
}) => {
  const a = (e == null ? void 0 : e.start) != null || (e == null ? void 0 : e.end) != null, l = (t == null ? void 0 : t.start) != null || (t == null ? void 0 : t.end) != null, f = fn(), p = (f == null ? void 0 : f.mode) ?? "light", d = ec({ mode: p, accent: (f == null ? void 0 : f.accent) ?? "zinc", overrides: r }), u = tc(d.header.bgHeader) ?? p === "dark" ? "dark" : "light", m = f ? {
    "data-mode": u,
    "data-accent": f.accent,
    "data-surface": f.surface,
    "data-context": f.context
  } : { "data-mode": u }, g = n === null ? null : {
    color: (n == null ? void 0 : n.color) ?? "var(--ui-border)",
    width: (n == null ? void 0 : n.width) ?? 1,
    radius: (n == null ? void 0 : n.radius) ?? Ol,
    style: (n == null ? void 0 : n.style) ?? "solid"
  }, w = (g == null ? void 0 : g.radius) ?? 0, x = (g == null ? void 0 : g.width) ?? 0, k = w, v = g ? x + Bl : 0, N = Math.max(0, k - v), M = {
    ...nc(d.header, d.accentColor),
    "--glide-table-radius": `${w}px`,
    "--glide-table-stroke": `${x}px`,
    "--glide-table-outer-radius": `${k}px`,
    "--glide-table-slot-inset": `${v}px`,
    "--glide-table-control-radius": `${N}px`,
    boxSizing: "border-box",
    borderStyle: (g == null ? void 0 : g.style) ?? "solid",
    borderWidth: g ? x : 0,
    borderColor: (g == null ? void 0 : g.color) ?? "transparent",
    borderRadius: w,
    /* Solid frames back the border-box (including rounded AA corners) with
       the stroke tone, so no page/panel seam appears between border + child. */
    backgroundColor: g && g.style === "solid" ? g.color : "var(--ui-panel-bg)"
  }, V = D(null), O = D(null);
  return Ve(() => {
    const ce = Do(V.current)[0] ?? null, ie = Do(O.current), y = ie[ie.length - 1] ?? null;
    return ce && (ce.style.borderBottomLeftRadius = "var(--glide-table-control-radius)"), y && (y.style.borderBottomRightRadius = "var(--glide-table-control-radius)"), () => {
      ce && (ce.style.borderBottomLeftRadius = ""), y && (y.style.borderBottomRightRadius = "");
    };
  }, [t]), /* @__PURE__ */ X(
    "div",
    {
      className: `relative overflow-hidden bg-[var(--ui-panel-bg)] ${i}`,
      style: M,
      ...s ? { "data-testid": s } : {},
      children: [
        a && /* @__PURE__ */ X(
          "div",
          {
            ...m,
            "data-glide-table-section-band": "header",
            className: "flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[color:var(--ui-border)] bg-[var(--glide-header-bg)] px-1.5 py-1.5 text-[color:var(--glide-header-fg)]",
            children: [
              (e == null ? void 0 : e.start) != null && /* @__PURE__ */ h("div", { className: Mr, children: e.start }),
              (e == null ? void 0 : e.end) != null && /* @__PURE__ */ h("div", { className: `ml-auto justify-end ${Mr}`, children: e.end })
            ]
          }
        ),
        o,
        l && /* @__PURE__ */ X(
          "div",
          {
            "data-glide-table-section-band": "footer",
            className: "flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] px-1.5 py-1.5",
            children: [
              (t == null ? void 0 : t.start) != null && /* @__PURE__ */ h("div", { ref: V, className: Mr, children: t.start }),
              (t == null ? void 0 : t.end) != null && /* @__PURE__ */ h("div", { ref: O, className: `ml-auto justify-end ${Mr}`, children: t.end })
            ]
          }
        )
      ]
    }
  );
}, _u = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: i,
  id: s,
  buttonRef: o,
  className: a = ""
}) => {
  const { box: l, icon: f } = rc();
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
      onClick: (p) => {
        p.stopPropagation(), r();
      },
      style: { width: l, height: l },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${a}`,
      children: e ? /* @__PURE__ */ h(sr, { width: f, height: f, "aria-hidden": "true" }) : /* @__PURE__ */ h(hi, { width: f, height: f, "aria-hidden": "true" })
    }
  );
};
export {
  Vr as $,
  ul as A,
  hl as B,
  Eu as C,
  Bu as D,
  Ou as E,
  cl as F,
  Rl as G,
  al as H,
  Ul as I,
  ll as J,
  ol as K,
  ks as L,
  au as M,
  Xt as N,
  Zr as O,
  Iu as P,
  vr as Q,
  _u as R,
  Un as S,
  Qn as T,
  Ni as U,
  yr as V,
  Ro as W,
  nn as X,
  rc as Y,
  Ba as Z,
  Bi as _,
  Xr as a,
  $s as a$,
  Bt as a0,
  ha as a1,
  El as a2,
  Kt as a3,
  ta as a4,
  $c as a5,
  rn as a6,
  Qr as a7,
  os as a8,
  Gr as a9,
  br as aA,
  Pi as aB,
  Si as aC,
  Xa as aD,
  Qa as aE,
  dr as aF,
  Su as aG,
  Za as aH,
  ys as aI,
  Du as aJ,
  fa as aK,
  Li as aL,
  Rc as aM,
  pu as aN,
  Ci as aO,
  ws as aP,
  fs as aQ,
  Or as aR,
  du as aS,
  _r as aT,
  ds as aU,
  gs as aV,
  Ii as aW,
  ku as aX,
  vu as aY,
  bu as aZ,
  Nn as a_,
  Fo as aa,
  lu as ab,
  uu as ac,
  oo as ad,
  da as ae,
  jn as af,
  ss as ag,
  dn as ah,
  kt as ai,
  Gt as aj,
  un as ak,
  An as al,
  xu as am,
  nu as an,
  Ec as ao,
  iu as ap,
  hs as aq,
  Qo as ar,
  wu as as,
  Ma as at,
  yu as au,
  Hi as av,
  Jr as aw,
  $n as ax,
  ti as ay,
  Ga as az,
  vn as b,
  as as b$,
  kl as b0,
  ga as b1,
  yl as b2,
  xc as b3,
  Lc as b4,
  zu as b5,
  bl as b6,
  ka as b7,
  zl as b8,
  hr as b9,
  Hl as bA,
  Mc as bB,
  Ac as bC,
  hu as bD,
  wc as bE,
  Ur as bF,
  cu as bG,
  Dn as bH,
  Eo as bI,
  vl as bJ,
  Jo as bK,
  ca as bL,
  pn as bM,
  Ts as bN,
  Zl as bO,
  go as bP,
  xa as bQ,
  Al as bR,
  Va as bS,
  eu as bT,
  tu as bU,
  su as bV,
  oc as bW,
  vs as bX,
  qa as bY,
  Fi as bZ,
  Wa as b_,
  To as ba,
  aa as bb,
  Jl as bc,
  ou as bd,
  mo as be,
  $l as bf,
  Wc as bg,
  Ql as bh,
  vi as bi,
  kc as bj,
  xl as bk,
  Gc as bl,
  cs as bm,
  Wo as bn,
  Ds as bo,
  Ht as bp,
  gu as bq,
  Wn as br,
  Ei as bs,
  pc as bt,
  fu as bu,
  wl as bv,
  Dl as bw,
  yn as bx,
  Cs as by,
  Tl as bz,
  Ll as c,
  us as c0,
  Sa as c1,
  sa as c2,
  Fu as d,
  Pl as e,
  Il as f,
  Ku as g,
  Mu as h,
  Au as i,
  nl as j,
  Nu as k,
  mu as l,
  Pu as m,
  Ti as n,
  Ru as o,
  Lu as p,
  Tu as q,
  Cu as r,
  sl as s,
  $u as t,
  fn as u,
  ru as v,
  Hu as w,
  rl as x,
  el as y,
  tl as z
};
