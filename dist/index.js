"use client";
import { jsx as f, jsxs as M, Fragment as st } from "react/jsx-runtime";
import ot, { useContext as dn, createContext as fn, useState as ne, useEffect as fe, useRef as N, useCallback as te, useLayoutEffect as et, useMemo as We, useId as sr, useImperativeHandle as Ws } from "react";
import * as Qe from "@radix-ui/react-dropdown-menu";
import { Minus as lc, Check as An, Search as Ar, X as jn, Pencil as qs, CopyPlus as Vs, Trash2 as li, RotateCcw as Rr, Plus as Ni, ChevronRight as ai, ChevronLeft as Ys, ArrowUp as Us, ArrowDown as Js, ChevronDown as un, Underline as ac, Strikethrough as cc, RemoveFormatting as uc, Link as dc, ChevronUp as fc, GripVertical as hc, Anchor as pc, Lock as Gs, PinOff as Xs, Pin as Qs, Eye as ni, EyeOff as mc, Columns3 as Zs } from "lucide-react";
import { computePosition as gc, offset as el, flip as tl, shift as nl, size as yc, useFloating as bc, autoUpdate as vc } from "@floating-ui/react-dom";
import * as zn from "@radix-ui/react-dialog";
import { createPortal as Ti, flushSync as xc } from "react-dom";
import { mergeAttributes as wc, ReactNodeViewRenderer as kc, NodeViewWrapper as Sc, useEditor as Cc, EditorContent as Nc } from "@tiptap/react";
import { PluginKey as cn, Plugin as vn, Selection as tr, TextSelection as Zt, NodeSelection as lr, AllSelection as Tc } from "@tiptap/pm/state";
import { DecorationSet as Wr, Decoration as Ec } from "@tiptap/pm/view";
import Mc from "@tiptap/starter-kit";
import Ac from "@tiptap/extension-placeholder";
import { TextStyle as Rc, FontFamily as Ic, FontSize as Dc } from "@tiptap/extension-text-style";
import $c from "@tiptap/extension-color";
import Lc from "@tiptap/extension-link";
import zc from "@tiptap/extension-underline";
import Pc from "@tiptap/suggestion";
import { Mention as Oc } from "@tiptap/extension-mention";
import { createRoot as Fc } from "react-dom/client";
const Bc = "[data-modal-stack]", _c = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Gi = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Hc = 2, Kc = 4, ci = /* @__PURE__ */ new WeakMap();
function ui(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function Wt(n) {
  if (!ui(n)) return !1;
  const e = n.ownerDocument.defaultView;
  if (e && typeof e.HTMLElement == "function")
    try {
      return n instanceof e.HTMLElement;
    } catch {
      return !1;
    }
  const t = n;
  return typeof t.focus == "function" && "style" in t;
}
function gn(n) {
  var r;
  if (!Wt(n) || !n.isConnected) return !1;
  const e = n.ownerDocument;
  if (!e || n === e.body || n === e.documentElement) return !1;
  try {
    if (n.matches(":disabled") || n.closest('[hidden], [inert], [aria-hidden="true"]')) return !1;
  } catch {
    return !1;
  }
  const t = (r = e.defaultView) == null ? void 0 : r.getComputedStyle(n);
  return t && (t.display === "none" || t.visibility === "hidden") ? !1 : n.getClientRects().length > 0;
}
function Ln(n, e) {
  if (!gn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function Xi(n) {
  if (!Wt(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Gi)).filter((o) => Wt(o) && o !== n && !n.contains(o) && gn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & Kc ? r.push(o) : s & Hc && i.unshift(o);
  }
  return { next: r, prev: i };
}
function jc(n) {
  let e = null;
  if (ui(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    ui(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(_c);
  return Wt(t) ? t : Wt(e) ? e : null;
}
function Wc(n) {
  return ci.get(n);
}
function qc() {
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
function Or(n) {
  let e = n ? Wc(n) : void 0;
  if (e || (e = qc(), n && ci.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Xi(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = jc(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    Wt(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
  }, o = () => Vc(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Vc(n) {
  var t;
  if (!n) return;
  const e = ci.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, ci.delete(n);
    }
}
typeof document < "u" && Or(document);
function Yc(n, e) {
  var d, h;
  const t = Or(n), r = (p) => Wt(p) && Wt(e) && e.contains(p), i = Wt(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && gn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((h = t.pointer) == null ? void 0 : h.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((p) => !!p && !r(p.el)).sort((p, m) => m.seq - p.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? gn(l.el) ? (a = l.el, { next: u, prev: c } = Xi(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Xi(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function Uc(n, e) {
  const t = n.doc, r = Or(t), i = Wt(t.activeElement) ? t.activeElement : null, o = !!i && ui(e) && e.contains(i), s = i && !o && gn(i) ? i : null;
  if (s) {
    const h = r.lastRestore;
    if (!(!!h && h.el === s && n.openSeq < h.openSeq)) return "kept";
  }
  const l = (h) => (r.lastRestore = { el: h, openSeq: n.openSeq }, "restored");
  if (Ln(n.opener, t)) return l(n.opener);
  for (const h of n.next)
    if (Ln(h, t)) return l(h);
  for (const h of n.prev)
    if (Ln(h, t)) return l(h);
  const a = Array.from(t.querySelectorAll(Bc)).filter((h) => Wt(h) && h.getAttribute("data-state") === "open" && !!h.ownerDocument && h.ownerDocument === t), u = a[a.length - 1] ?? null;
  if (u) {
    const h = Array.from(u.querySelectorAll(Gi)).find(gn) ?? null;
    if (Ln(h, t)) return l(h);
    if (gn(u) && Ln(u, t)) return l(u);
  }
  const c = t.querySelector('main, [role="main"]');
  if (Wt(c) && gn(c)) {
    if (Ln(c, t)) return l(c);
    const h = c.hasAttribute("tabindex");
    h || c.setAttribute("tabindex", "-1");
    let p = !1;
    try {
      c.focus(), p = t.activeElement === c;
    } catch {
      p = !1;
    }
    if (p)
      return h || c.addEventListener("blur", () => c.removeAttribute("tabindex"), { once: !0 }), l(c);
    h || c.removeAttribute("tabindex");
  }
  const d = Array.from(t.querySelectorAll(Gi)).find(gn) ?? null;
  return Ln(d, t) ? l(d) : "none";
}
const uo = fn(null), Jc = uo.Provider;
function Gc({ value: n, children: e }) {
  return n != null && n.document && Or(n.document), /* @__PURE__ */ f(Jc, { value: n, children: e });
}
const wm = Object.assign(uo, {
  Provider: Gc
});
function fo() {
  const n = dn(uo);
  return n != null && n.document && Or(n.document), n;
}
function mr() {
  const n = fo();
  return n ? n.document.body : null;
}
function ho() {
  const n = fo();
  return n ? n.document : typeof document < "u" ? document : null;
}
function Fr() {
  return fo() ?? (typeof window < "u" ? window : null);
}
const gr = typeof window < "u", Ge = gr && window.matchMedia("(pointer: coarse)").matches, Xc = gr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function km() {
  return gr && window.matchMedia("(max-width: 600px)").matches;
}
let Ei = 0.5;
const Ir = /* @__PURE__ */ new Set();
function Sm(n) {
  Ei = Math.max(0, Math.min(1, n)), Ir.forEach((e) => e());
}
function rl() {
  return Ei;
}
function Cm() {
  const [, n] = ne(0);
  return fe(() => {
    const e = () => n((t) => t + 1);
    return Ir.add(e), () => {
      Ir.delete(e);
    };
  }, []), Ge && Ei > 0;
}
function tt() {
  const [, n] = ne(0);
  return fe(() => {
    const e = () => n((t) => t + 1);
    return Ir.add(e), () => {
      Ir.delete(e);
    };
  }, []), Ei;
}
function Y(n, e, t) {
  return Ge ? Math.round(n + (e - n) * t) : n;
}
function En(n, e) {
  const t = tt();
  return Ge && t > 0 ? {
    padding: `${Y(n.py, e.py, t)}px ${Y(n.px, e.px, t)}px`,
    fontSize: `${Y(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function il() {
  const n = tt(), e = Ge && n > 0;
  return {
    box: e ? Y(28, 36, n) : 20,
    icon: e ? Y(16, 20, n) : 14
  };
}
function Qi(n) {
  return n === "touch" || n === "pen";
}
let Qn = null;
const Zi = /* @__PURE__ */ new Set();
gr && window.addEventListener("pointerdown", (n) => {
  Qn = n.pointerType, Zi.forEach((e) => e());
}, !0);
function Nm() {
  return Qn;
}
function Qc() {
  const [, n] = ne(0), e = N(Qn);
  return fe(() => {
    const t = () => {
      e.current !== Qn && (e.current = Qn, n((r) => r + 1));
    };
    return Zi.add(t), () => {
      Zi.delete(t);
    };
  }, []), Qn;
}
const ol = ["(any-hover: hover)", "(any-pointer: fine)"];
function sl() {
  return gr ? ol.some((n) => window.matchMedia(n).matches) : !1;
}
let di = sl();
const eo = /* @__PURE__ */ new Set();
function Uo(n) {
  di !== n && (di = n, eo.forEach((e) => e()));
}
var js;
if (gr) {
  const n = () => Uo(sl());
  for (const s of ol) {
    const l = window.matchMedia(s);
    (js = l.addEventListener) == null || js.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Uo(!0));
  });
  let t = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (s) => {
    s.pointerType !== "pen" || s.button !== 0 || (t = { x: s.clientX, y: s.clientY });
  }, !0), window.addEventListener("pointerup", (s) => {
    if (s.pointerType !== "pen") return;
    const l = t;
    if (t = null, !l || Math.hypot(s.clientX - l.x, s.clientY - l.y) > 8) return;
    const a = s.target;
    if (!a || !a.isConnected) return;
    if (a instanceof HTMLInputElement && o.has(a.type)) {
      try {
        a.showPicker();
      } catch {
      }
      return;
    }
    const u = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    u[i] = !0, r = { x: s.clientX, y: s.clientY, time: Date.now() }, a.dispatchEvent(u);
  }, !0), window.addEventListener("click", (s) => {
    s[i] || r && Date.now() - r.time < 1e3 && Math.hypot(s.clientX - r.x, s.clientY - r.y) < 12 && (s.preventDefault(), s.stopPropagation());
  }, !0);
}
function Tm() {
  return di;
}
function Em() {
  const [, n] = ne(0);
  return fe(() => {
    const e = () => n((t) => t + 1);
    return eo.add(e), () => {
      eo.delete(e);
    };
  }, []), di;
}
const Lt = 220, Rn = "cubic-bezier(0.32, 0.72, 0, 1)", po = 170, mo = 0.94;
function ll(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function nr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function fi(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = ll(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Lt}ms ${Rn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Lt + 80));
    });
  });
}
function al(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function cl(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return al({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function Zc(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${mo})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = cl(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Lt}ms ${Rn}, opacity ${po}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Lt + 60);
    });
  });
}
function eu(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = cl(e, t);
  e.style.transition = `transform ${Lt}ms ${Rn}, opacity ${po}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${mo})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Lt + 60);
}
function tu(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? al({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Lt}ms ${Rn}, opacity ${po}ms ease`, r.style.transform = `scale(${mo})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Lt + 60));
    });
  });
}
function Mi(n) {
  const e = N(null), [t, r] = ne(!1), i = N(null), o = N(0), s = te((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const v = m.getBoundingClientRect();
      (v.width > 0 || v.height > 0) && (i.current = { left: v.left, top: v.top, width: v.width, height: v.height }), r(!0);
      return;
    }
    const g = e.current, b = ++o.current;
    queueMicrotask(() => {
      b === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !a.current) && g.style.visibility !== "hidden" && nr(h.current) && tu(g, c.current, i.current));
    });
  }, []), l = te(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), a = N(n.visible);
  a.current = n.visible;
  const u = N(n.visible), c = N(n.anchor ?? null);
  c.current = n.anchor ?? null;
  const d = N(n.onClosed);
  d.current = n.onClosed;
  const h = N(n.morph !== !1);
  h.current = n.morph !== !1;
  const p = N(0);
  return et(() => {
    if (!t || !a.current || !nr(h.current)) return;
    const m = e.current;
    m && Zc(p, m, c.current);
  }, [t, n.visible]), fe(() => {
    if (!t || !a.current) return;
    let m = 0;
    const g = () => {
      m = 0, l(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, l]), et(() => {
    var b;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const g = e.current;
    if (!g || !nr(h.current)) {
      (b = d.current) == null || b.call(d);
      return;
    }
    eu(p, g, c.current, () => {
      var v;
      return (v = d.current) == null ? void 0 : v.call(d);
    });
  }, [n.visible]), fe(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const b = e.current;
      b && b.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), fe(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const b = e.current;
      b && b.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function ul(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function qr(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function dl(n) {
  return n ? {
    left: qr(n, "--ui-safe-area-left"),
    right: qr(n, "--ui-safe-area-right"),
    top: qr(n, "--ui-safe-area-top"),
    bottom: qr(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const nu = 384, ru = ul;
function fl({
  anchorRef: n,
  panelRef: e,
  open: t,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: s = 8,
  maxHeight: l,
  minHeight: a = 32,
  onPosition: u
}) {
  const c = Fr(), d = N(c);
  d.current = c;
  const h = N(u);
  h.current = u, et(() => {
    if (!t) return;
    let p = 0, m = !1;
    const g = () => {
      p || (p = requestAnimationFrame(b));
    }, b = () => {
      if (p = 0, m) return;
      const I = d.current, B = n.current, w = e.current;
      if (!I || !B || !w || !w.isConnected) return;
      const O = (r == null ? void 0 : r.current) ?? w, R = ru(I), _ = dl(I.document), V = {
        x: R.x + _.left,
        y: R.y + _.top,
        width: Math.max(0, R.width - _.left - _.right),
        height: Math.max(0, R.height - _.top - _.bottom)
      }, W = l ?? Number.POSITIVE_INFINITY, re = Math.min(a, W), le = Math.max(0, w.offsetHeight - O.offsetHeight), oe = Math.max(re, Math.ceil(O.scrollHeight + le)), D = Math.min(oe, W);
      w.style.maxHeight = `${D}px`;
      let $ = D;
      const K = i == null ? void 0 : i.current;
      gc(K ? {
        getBoundingClientRect: () => ({
          left: K.left,
          top: K.top,
          width: K.width,
          height: K.height,
          right: K.left + K.width,
          bottom: K.top + K.height,
          x: K.left,
          y: K.top,
          toJSON: () => {
          }
        })
      } : B, w, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          el(o),
          tl({ boundary: V, padding: s, fallbackStrategy: "bestFit" }),
          nl({ boundary: V, padding: s, mainAxis: !1 }),
          yc({
            boundary: V,
            padding: s,
            apply({ availableHeight: E }) {
              $ = Math.max(re, Math.floor(Math.min(W, E))), w.style.maxHeight = `${$}px`;
            }
          })
        ]
      }).then(({ x: E, y: X, placement: L }) => {
        m || !Number.isFinite(E) || !Number.isFinite(X) || h.current({
          top: Math.round(X),
          left: Math.round(E),
          maxH: $,
          side: L.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    b();
    const v = d.current, x = (v == null ? void 0 : v.document) ?? null, C = (v == null ? void 0 : v.visualViewport) ?? null, S = () => g(), T = (I) => {
      var w, O;
      const B = I.target;
      B && ((w = e.current) != null && w.contains(B) || (O = r == null ? void 0 : r.current) != null && O.contains(B)) || g();
    };
    C == null || C.addEventListener("resize", S), C == null || C.addEventListener("scroll", S), v == null || v.addEventListener("resize", S), x == null || x.addEventListener("scroll", T, { capture: !0, passive: !0 });
    let k = null;
    return typeof ResizeObserver < "u" && (k = new ResizeObserver(S), n.current && k.observe(n.current), e.current && k.observe(e.current), r != null && r.current && k.observe(r.current)), () => {
      m = !0, p && cancelAnimationFrame(p), C == null || C.removeEventListener("resize", S), C == null || C.removeEventListener("scroll", S), v == null || v.removeEventListener("resize", S), x == null || x.removeEventListener("scroll", T, { capture: !0 }), k == null || k.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const iu = 14, ou = 900, hl = 1e3;
let Jn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Jn = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const su = 12;
function pl(n, e) {
  const t = Date.now() - Jn.at < hl, r = Math.hypot(e.clientX - Jn.x, e.clientY - Jn.y) <= su, i = !!Jn.target && n.contains(Jn.target);
  return Ge && t && r && !i;
}
function ml() {
  const n = N(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && pl(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function go(n, e = !1) {
  const t = ml(), r = N(null), i = N(0), o = (c, d, h) => {
    let p = 0;
    const m = () => {
      c.removeEventListener("click", g, !0), c.removeEventListener("pointerdown", b, !0), p && window.clearTimeout(p);
    }, g = (v) => {
      if (Math.hypot(v.clientX - d, v.clientY - h) > 14) {
        m();
        return;
      }
      v.preventDefault(), v.stopImmediatePropagation(), m();
    }, b = () => m();
    c.addEventListener("click", g, !0), c.addEventListener("pointerdown", b, !0), p = window.setTimeout(m, 600);
  }, s = (c) => {
    !Ge || e || c.pointerType !== "touch" || (r.current = { x: c.clientX, y: c.clientY, t: Date.now(), doc: c.currentTarget.ownerDocument });
  }, l = (c) => {
    if (!Ge || e || c.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > iu) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > ou) return;
    i.current = Date.now();
    const h = c.currentTarget;
    n(), h.click(), o(d.doc, c.clientX, c.clientY);
  }, a = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < hl;
  return {
    onPointerDown: s,
    onPointerUp: l,
    onPointerCancel: a,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: u
  };
}
let qn = null;
function gl(n) {
  return qn == null || qn(), qn = n, () => {
    qn === n && (qn = null);
  };
}
const yl = fn(null);
function yo(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function bo({ theme: n, children: e }) {
  return /* @__PURE__ */ f(yl.Provider, { value: n, children: e });
}
function Mm({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = _t();
  return /* @__PURE__ */ f(bo, { theme: yo({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function Am({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = _t(), a = yo({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ f(bo, { theme: a, children: /* @__PURE__ */ f(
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
function _t() {
  return dn(yl);
}
function Ai(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function bl(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = Ai(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function lu(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function au(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function cu(n) {
  let e = n.parentElement;
  for (; e; ) {
    if (e.scrollHeight > e.clientHeight) {
      const t = getComputedStyle(e).overflowY;
      if (t === "auto" || t === "scroll" || t === "overlay") return e;
    }
    e = e.parentElement;
  }
  return null;
}
function bn(n, e = "nearest", t) {
  if (!n) return;
  const r = t ?? cu(n);
  if (!r || !r.contains(n)) return;
  const i = n.getBoundingClientRect(), o = r.getBoundingClientRect();
  if (e === "center") {
    r.scrollTop += i.top + i.height / 2 - (o.top + o.height / 2);
    return;
  }
  const s = getComputedStyle(n), l = parseFloat(s.scrollMarginBlockStart || s.scrollMarginTop || "0") || 0, a = parseFloat(s.scrollMarginBlockEnd || s.scrollMarginBottom || "0") || 0;
  i.top - l < o.top ? r.scrollTop -= o.top - (i.top - l) : i.bottom + a > o.bottom && (r.scrollTop += i.bottom + a - o.bottom);
}
function vl({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = N(!1), s = N(!1), l = N(!1), a = N({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = te(() => {
    o.current = !0;
  }, []);
  return et(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: c, scroller: d, block: h } = a.current, p = c();
    p && (bn(p, h, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), fe(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: h } = a.current;
      bn(d(), "nearest", (h == null ? void 0 : h()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const uu = [];
function Qt(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, l) => t.set(s, l));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, l) => t.get(s) - t.get(l)), [...r, ...i];
}
function Pn(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function du(n, e, t, r = {}) {
  var o;
  const i = Qt(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Qt([...i, e], t);
}
function Jo(n, e, t, r, i = {}) {
  const o = Qt(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Qt([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Qt([...o, ...c], r);
}
function Go(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function fu(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function xl(n) {
  const {
    mode: e = "draft",
    selectedIds: t,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: s,
    indicator: l = "box",
    onChange: a,
    onCommit: u,
    onToggle: c,
    onDraftChange: d
  } = n, [h, p] = ne(() => Qt(t, r)), m = We(() => new Set(s ?? []), [s]), g = We(() => new Set(h), [h]), b = o !== void 0 && h.length >= o, v = !Pn(h, t), x = te((O) => {
    if (m.has(O)) return;
    const R = g.has(O), _ = du(h, O, r, { max: o, disabledIds: s });
    Pn(_, h) || (p(_), d == null || d(_), c == null || c(O, !R));
  }, [h, g, m, r, o, s, c, d]), C = te((O) => {
    const R = O.filter((W) => !m.has(W)), _ = Go(h, R), V = Jo(h, R, _ !== "all", r, { max: o, disabledIds: s });
    Pn(V, h) || (p(V), d == null || d(V));
  }, [h, m, r, o, s, d]), S = te((O, R = i ?? r) => {
    const _ = Jo(h, R, O, r, { max: o, disabledIds: s });
    Pn(_, h) || (p(_), d == null || d(_));
  }, [h, i, r, o, s, d]), T = te(() => {
    h.length !== 0 && (p([]), d == null || d([]));
  }, [h, d]), k = te((O) => {
    p(Qt(O ?? t, r));
  }, [t, r]), I = te(() => !u || Pn(h, t) ? !1 : (u(Qt(h, r)), !0), [u, h, t, r]), B = te(() => !a || Pn(h, t) ? !1 : (a(Qt(h, r)), !0), [a, h, t, r]), w = te((O) => Go(h, O), [h]);
  return {
    mode: e,
    indicator: l,
    draft: h,
    count: h.length,
    max: o,
    atMax: b,
    dirty: v,
    hiddenCount: fu(h, r, i),
    isSelected: (O) => g.has(O),
    isDisabled: (O) => m.has(O),
    canToggle: (O) => !m.has(O) && (g.has(O) || !b),
    toggle: x,
    toggleGroup: C,
    setAll: S,
    clear: T,
    reset: k,
    commit: I,
    flush: B,
    cancel: k,
    groupState: w
  };
}
const wl = fn(null), hu = () => dn(wl), kl = uu;
function vo({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ f(
    "span",
    {
      className: `ui-check-indicator ${n || r ? "ui-check-indicator-checked" : ""} ${t === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ M("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ M("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ f("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function Sl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", h = tt(), p = Y(16, 20, h), m = Y(12, 14, h), g = Y(12, 14, h), b = Y(12, 16, h), v = Y(10, 12, h), x = Y(8, 10, h);
  return /* @__PURE__ */ M(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${v}px ${b}px` : void 0 },
      onClick: (S) => S.stopPropagation(),
      ...l ? { "data-theme": l } : {},
      children: [
        /* @__PURE__ */ f(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: n,
            disabled: t,
            onChange: (S) => e(S.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ f(vo, { checked: n, size: p, tone: u }) : /* @__PURE__ */ f("span", { className: "ui-checkbox-box", style: { width: p, height: p }, "aria-hidden": !0, children: n && /* @__PURE__ */ f("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ f("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ f("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Xo = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", pu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", mu = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", gu = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", yu = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", bu = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", vu = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function xu(n) {
  if (!ot.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Cl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && Ge, d = c ? " delay-200" : "", h = c ? yu : pu, p = c ? bu : mu, m = c ? vu : gu, g = u && !t, b = !!e, v = r || !b, x = !g || b && !r, C = xu(n), [S, T] = ne({ sig: C, node: n }), [k, I] = ne(null);
  C !== S.sig && (T({ sig: C, node: n }), I(S.node)), fe(() => {
    if (k == null) return;
    const w = window.setTimeout(() => I(null), 200);
    return () => window.clearTimeout(w);
  }, [k]);
  const B = k == null ? n : /* @__PURE__ */ M("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ f("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: k }, `out:${S.sig}`),
    /* @__PURE__ */ f("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${C}`)
  ] });
  return u ? /* @__PURE__ */ M(st, { children: [
    g ? /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Xo}${d} ${x ? `grid-cols-[1fr] ${p}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ f("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: B }) }) : /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: B }),
    /* @__PURE__ */ f("span", { "data-kit-label": !0, className: `grid min-w-0 ${Xo}${d} ${v ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${h}`}`, children: /* @__PURE__ */ f("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ f(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${v ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${v ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ M("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ f("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ f("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ f(st, { children: a });
}
const Rm = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Ye({
  variant: n = "subtle",
  theme: e,
  cloud: t,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: o = !1,
  size: s = "default",
  revealOnHover: l = !1,
  keepLabelOnActive: a = !1,
  reserveLabel: u,
  iconRoll: c = "up",
  icon: d,
  collapse: h = !1,
  iconWithLabel: p = !0,
  touchReveal: m = !0,
  className: g = "",
  type: b = "button",
  children: v,
  onClick: x,
  onPointerDown: C,
  onPointerUp: S,
  onPointerCancel: T,
  disabled: k,
  ...I
}) {
  const B = _t(), w = e ?? (B == null ? void 0 : B.mode) ?? "light", O = t ?? au(B), R = En({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), _ = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), V = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), W = "", re = "", le = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, oe = "rounded", D = "rounded-[var(--ui-radius-btn)]", $ = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, K = {
    blue: {
      active: "text-[color:var(--ui-tab-pill-accent-text)]",
      inactiveLight: "text-[color:var(--ui-tab-inactive-light)] hover:bg-[var(--ui-tab-hover-light)] hover:text-[color:var(--ui-tab-inactive-light)]",
      inactiveDark: "text-[color:var(--ui-tab-inactive-dark)] hover:text-white hover:bg-[var(--ui-tab-hover-dark)]"
    },
    emerald: {
      active: "text-[color:var(--ui-tab-pill-accent-text)]",
      inactiveLight: "text-[color:var(--ui-tab-inactive-light)] hover:bg-[var(--ui-tab-hover-light)] hover:text-[color:var(--ui-tab-inactive-light)]",
      inactiveDark: "text-[color:var(--ui-tab-inactive-dark)] hover:text-white hover:bg-[var(--ui-tab-hover-dark)]"
    }
  }, he = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, E = {
    blue: {
      active: "text-[color:var(--ui-tab-pill-accent-text)]",
      inactive: "text-[color:var(--ui-tab-inactive-dark)] hover:text-white hover:bg-[var(--ui-tab-hover-dark)]",
      open: "bg-[var(--ui-tab-open-bg)]! text-white"
    },
    emerald: {
      active: "text-[color:var(--ui-tab-pill-accent-text)]",
      inactive: "text-[color:var(--ui-tab-inactive-dark)] hover:text-white hover:bg-[var(--ui-tab-hover-dark)]",
      open: "bg-[var(--ui-tab-open-bg)]! text-white"
    }
  }, X = { base: `${re} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, L = {
    light: {
      subtle: { base: `${W} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: X,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${W} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${W} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${W} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: X,
      outline: {
        base: `${W} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${W} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, ie = I["data-state"] === "open", U = L[w][n], ge = n === "primary" || n === "solid" ? _ : n.startsWith("tab") ? V : R, Z = Ge ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, ce = Y(6, 8, tt()), P = Y(28, 40, tt()), Te = O === "emerald" ? "emerald" : O ? "blue" : null, pe = t === "emerald" ? "emerald" : t ? "blue" : (B == null ? void 0 : B.identityAccent) ?? "zinc", Ie = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Be = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let $e;
  if (n === "tab") {
    const F = $[w];
    $e = `${oe} ${r ? Te ? K[Te].active : F.active : Te ? K[Te][w === "light" ? "inactiveLight" : "inactiveDark"] : F.inactive}`;
  } else if (n === "tab-header") {
    const F = Te ? r ? E[Te].active : E[Te].inactive : r ? he.active : he.inactive;
    $e = `${oe} ${F} ${ie ? Te ? E[Te].open : he.open : ""}`;
  } else
    $e = `${D} ${U.base} ${ie ? U.open : ""}`, r && ($e = `${$e} ${i === "neutral" ? Ie : Be[i]}`);
  const xe = !!d && !o, Fe = o ? { width: P, height: P, padding: 0, gap: 0 } : s === "minimal" ? { ...Z, gap: xe ? 0 : ce } : { ...ge, gap: xe ? 0 : ce }, H = go(() => {
  }, k);
  return /* @__PURE__ */ f(
    "button",
    {
      type: b,
      "data-mode": w,
      "data-accent": B == null ? void 0 : B.accent,
      "data-surface": B == null ? void 0 : B.surface,
      "data-identity-accent": pe,
      className: `${le} ${o ? "justify-center" : ""} ${xe ? "group" : ""} ${$e} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: Fe,
      disabled: k,
      onPointerDown: (F) => {
        H.onPointerDown(F), C == null || C(F);
      },
      onPointerUp: (F) => {
        H.onPointerUp(F), S == null || S(F);
      },
      onPointerCancel: (F) => {
        H.onPointerCancel(), T == null || T(F);
      },
      onClick: (F) => x == null ? void 0 : x(F),
      ...I,
      children: o ? v : /* @__PURE__ */ f(
        Cl,
        {
          icon: d,
          collapse: h,
          iconWithLabel: p,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: ce,
          reserve: u,
          roll: c,
          children: v
        }
      )
    }
  );
}
function hi({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = tt(), l = i ?? Y(14, 18, s);
  return r === "check" ? /* @__PURE__ */ f(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ f(lc, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ f(An, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ f(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ f(vo, { checked: n, indeterminate: e, size: l })
    }
  );
}
function Nl({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = tt(), u = Y(10, 14, a), c = Y(6, 9, a), d = Y(11, 13, a), h = s === "light" ? "light" : "dark", p = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
  return /* @__PURE__ */ M(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${l}`,
      style: {
        padding: `${c}px ${u}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ M(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              m,
              t > 0 && /* @__PURE__ */ M("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                t,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ f(
          Ye,
          {
            variant: "subtle",
            size: "minimal",
            theme: h,
            cloud: p,
            onMouseDown: (g) => g.preventDefault(),
            onClick: r,
            disabled: n === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ f(
          Ye,
          {
            variant: "primary",
            size: "minimal",
            theme: h,
            cloud: p,
            onMouseDown: (g) => g.preventDefault(),
            onClick: i.onClick,
            disabled: i.disabled ?? n === 0,
            "data-selection-hero": !0,
            children: i.label
          }
        )
      ]
    }
  );
}
function an(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const xo = fn("dark"), wo = () => dn(xo), ko = fn({ "data-theme": "dark" }), wu = () => dn(ko);
function So() {
  const n = tt();
  return {
    padding: `${Y(8, 12, n)}px ${Y(12, 16, n)}px`,
    fontSize: `${Y(12, 14, n)}px`,
    lineHeight: `${Y(18, 22, n)}px`
  };
}
function ku() {
  const n = tt();
  return {
    paddingLeft: `${Y(12, 16, n) + Y(10, 14, n)}px`
  };
}
function Tl() {
  const n = tt();
  return {
    padding: `${Y(6, 9, n)}px ${Y(12, 16, n)}px ${Y(2, 3, n)}px`,
    fontSize: `${Y(10, 11, n)}px`,
    lineHeight: `${Y(14, 16, n)}px`
  };
}
const Su = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Qo = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Cu = (n) => n ? "text-xs" : "text-[10px]";
function Br(n) {
  const e = Ge && rl() > 0;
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
    // Header
    headerPad: Qo(e),
    headerText: `${Qo(e)} font-semibold uppercase tracking-wider ${Cu(e)} ui-label`,
    // Item padding
    itemPad: Su(e),
    // Input
    input: e ? "px-3 py-2 text-sm ui-input" : "px-1.5 py-0.5 text-xs ui-input",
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
    // Sizes (item-manager specific)
    btnSize: e ? "w-8 h-8" : "w-6 h-6",
    btnIcon: "w-3.5 h-3.5"
  };
}
function El(n) {
  const e = [];
  return ot.Children.forEach(n, (t) => {
    if (typeof t == "string" || typeof t == "number")
      e.push(String(t));
    else if (ot.isValidElement(t)) {
      const r = t.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const Co = fn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), _r = fn(null), No = () => dn(_r), Ml = fn({ query: "", setQuery: () => {
} }), Nu = () => dn(Ml), Al = fn(null), Tu = () => dn(Al), Eu = () => !0;
function Ri(n) {
  const e = N([]), [t, r] = ne(-1), [i, o] = ne(!1), [s, l] = ne(0), a = te((h) => (e.current = [...e.current, h], l((p) => p + 1), () => {
    e.current = e.current.filter((p) => p !== h), l((p) => p + 1);
  }), []), u = te((h, p) => {
    r(h), o(p === "pointer");
  }, []), c = te(() => {
    o((h) => h && (r(-1), !1));
  }, []);
  return We(() => ({
    /* A `filter` (the searchable query) narrows the exposed items — hidden
       rows drop out of indexing entirely, so the single highlight, the
       arrows and the typeahead all operate on the VISIBLE set only. */
    items: n ? e.current.filter(n) : e.current,
    /* The unfiltered registration order — multi-select commits in catalogue
       order even when the query hides some selected rows. */
    allItems: e.current,
    highlightedIndex: t,
    pointerDriven: i,
    register: a,
    setHighlighted: u,
    pointerLeave: c
  }), [t, i, s, a, u, c, n]);
}
function Rl(n) {
  const e = No(), t = N(e);
  t.current = e;
  const r = N(null);
  fe(() => {
    var a, u;
    const l = { label: n.label(), activate: n.activate, group: ((a = n.group) == null ? void 0 : a.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  } };
}
function To(n, e, t, r) {
  const i = N(-1);
  i.current = e.highlightedIndex;
  const o = N(e);
  o.current = e;
  const s = N(n);
  s.current = n;
  const l = N(r);
  l.current = r;
  const a = N({ text: "", time: 0 }), u = N(!1);
  u.current || (u.current = !0, t.current = (c) => {
    var g, b, v, x, C, S;
    if (!s.current) return;
    const d = (g = l.current) == null ? void 0 : g.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const h = c.target;
    if (!!h && !!h.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const T = (v = (b = l.current) == null ? void 0 : b.onFieldKey) == null ? void 0 : v.call(b, c);
      (!!((x = l.current) != null && x.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), T && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = c.key === "ArrowDown" ? 1 : -1, k = (i.current + T + m.length) % m.length;
        o.current.setHighlighted(k, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = i.current;
        T >= 0 && T < m.length && m[T].submenu && m[T].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (S = (C = l.current) == null ? void 0 : C.onCloseSub) == null || S.call(C);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = i.current;
        T >= 0 && T < m.length && m[T].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = Date.now(), k = (T - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: k, time: T }, !k) return;
        const I = i.current + 1;
        for (let B = 0; B < m.length; B++) {
          const w = (I + B) % m.length;
          if (m[w].label.toLowerCase().startsWith(k)) {
            o.current.setHighlighted(w, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Eo(n, e, t, r, i, o, s) {
  const l = N(e);
  l.current = e;
  const a = N(n);
  a.current = n;
  const u = N(i);
  u.current = i;
  const c = N(s == null ? void 0 : s.ignoreFields);
  c.current = s == null ? void 0 : s.ignoreFields;
  const d = N(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const h = N(!1);
  h.current || (h.current = !0, o.current = (p) => {
    if (!a.current || u.current) return;
    const m = r.current;
    if (m && m.contains(p.target)) return;
    if (d.current && (p.metaKey || p.ctrlKey) && p.key.toLowerCase() === "a") {
      p.preventDefault(), p.stopImmediatePropagation(), t.current(p);
      return;
    }
    if (c.current) {
      const b = p.target;
      if (b && b.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(p.key === "ArrowDown" || p.key === "ArrowUp" || p.key === "ArrowLeft" || p.key === "ArrowRight" || p.key === "Enter" || p.key === " " || p.key.length === 1 && !p.ctrlKey && !p.metaKey && !p.altKey) || (p.preventDefault(), p.stopImmediatePropagation(), t.current(p));
  });
}
function Mo(n, e) {
  const t = N(n);
  t.current = n;
  const r = N(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function Vr({ edge: n, show: e }) {
  return /* @__PURE__ */ f(
    "div",
    {
      "data-menu-scroll-cue": n,
      "data-show": e ? "true" : "false",
      className: `ui-menu-scroll-cue${n === "top" ? " ui-menu-scroll-cue--top" : ""}`,
      "aria-hidden": !0
    }
  );
}
function Hr({
  open: n,
  onClose: e,
  onOpenChange: t,
  trigger: r,
  align: i = "left",
  width: o,
  theme: s,
  children: l,
  morph: a = !0,
  contentClassName: u,
  maxMenuHeight: c,
  initialHighlightIndex: d,
  searchable: h = !1,
  searchPlaceholder: p,
  searchIcon: m,
  searchFilter: g,
  searchValue: b,
  onSearchValueChange: v,
  multiple: x
}) {
  const C = _t(), S = bl(s, C), T = S.theme, [k, I] = ne([]), [B, w] = ne(null), O = mr(), R = ho(), _ = N(null), V = N(null), W = N(n);
  W.current = n;
  const [re, le] = ne(n), [oe, D] = ne(""), $ = h && b !== void 0, K = $ ? b : oe, he = $ ? v ?? (() => {
  }) : D, E = N(b ?? "");
  fe(() => {
    n || (E.current = b ?? "");
  }, [n, b]);
  const X = $ && K === E.current ? "" : K, L = sr(), ie = N(null), U = tt(), ge = {
    padding: `${Y(8, 12, U)}px ${Y(12, 16, U)}px`,
    fontSize: `${Y(12, 14, U)}px`
  }, [Z, ce] = ne(0), P = h && !$;
  fe(() => {
    var Oe;
    if (!P || !n) return;
    const z = (Oe = V.current) == null ? void 0 : Oe.querySelector("[data-menu-items]");
    if (!z) return;
    const J = () => ce(z.offsetWidth - z.clientWidth);
    J();
    const Ce = new ResizeObserver(J);
    return Ce.observe(z), () => Ce.disconnect();
  }, [n, P, K]);
  const Te = We(() => {
    if (!h) return;
    const z = X.trim().toLowerCase();
    return z ? (J) => {
      var Ce;
      return g ? g(z, J.label, J.group) : J.label.toLowerCase().includes(z) || (((Ce = J.group) == null ? void 0 : Ce.toLowerCase().includes(z)) ?? !1);
    } : Eu;
  }, [X, h, g]), pe = Ri(Te), Ie = h && X.trim() !== "" && pe.items.length === 0, Be = !!x, $e = P || Be, xe = pe.allItems.map((z) => z.itemId).filter((z) => !!z), Fe = pe.items.map((z) => z.itemId).filter((z) => !!z), H = xl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? kl,
    itemIds: xe,
    visibleIds: Fe,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), F = N(H.reset);
  F.current = H.reset;
  const Se = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(H.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${H.count}`;
  fe(() => {
    if (n)
      return le(!0), $ || D(""), pe.setHighlighted(d ?? -1, "keyboard"), F.current(), gl(() => {
        t == null || t(!1), e == null || e();
      });
    I([]);
  }, [n, d, t, e]), fe(() => {
    if (!n || !R) return;
    const z = (J) => {
      if (J.pointerType !== "touch") return;
      const Ce = J.target;
      Ce && (V.current && V.current.contains(Ce) || _.current && _.current.contains(Ce) || Ce instanceof Element && Ce.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return R.addEventListener("pointerdown", z, { capture: !0 }), () => R.removeEventListener("pointerdown", z, { capture: !0 });
  }, [n, R, t, e]);
  const ue = te(() => {
    const z = _.current;
    if (!z) return null;
    const J = z.getBoundingClientRect();
    return { left: J.left, top: J.top, width: J.width, height: J.height };
  }, []), Ae = Mi({
    visible: n,
    morph: a,
    anchor: ue,
    onClosed: () => le(!1)
  }), Ne = N(() => {
  }), we = N(() => {
  }), nt = N(() => {
  }), Ue = te((z) => {
    if (z.key === "Enter") {
      if (an(z)) return !0;
      const J = pe.highlightedIndex, Ce = pe.items[J >= 0 ? J : 0];
      return Ce == null || Ce.activate(), !0;
    }
    return z.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [pe, t, e]);
  To(n && k.length === 0, pe, Ne, {
    onFieldKey: Ue,
    onSelectAll: Be ? () => H.setAll(!0) : void 0
  }), Mo(n, we), Eo(n, pe, Ne, V, k.length > 0, nt, {
    ignoreFields: $,
    selectAll: Be
  });
  const _e = N(null), pt = te((z) => {
    var J;
    if (z) {
      z.addEventListener("keydown", Ne.current, { capture: !0 }), z.addEventListener("wheel", we.current, { passive: !1 });
      const Ce = z.ownerDocument;
      _e.current = Ce, Ce.addEventListener("keydown", nt.current, { capture: !0 }), kt(!0);
    } else
      (J = _e.current) == null || J.removeEventListener("keydown", nt.current, { capture: !0 }), _e.current = null, kt(!1);
    V.current = z, Ae(z);
  }, [Ae]), [lt, q] = ne({ top: 0, left: 0, maxH: nu, side: "bottom", ready: !1 }), [ee, Ke] = ne(0), [Ee, kt] = ne(!1);
  fe(() => {
    n && _.current && Ke(_.current.getBoundingClientRect().width);
  }, [n]), fl({
    anchorRef: _,
    panelRef: V,
    open: n && Ee,
    maxHeight: c,
    onPosition: q
  });
  const [yt, Xe] = ne({ top: !1, bottom: !1 });
  fe(() => {
    if (!n || !Ee) {
      Xe((mt) => mt.top || mt.bottom ? { top: !1, bottom: !1 } : mt);
      return;
    }
    const z = V.current;
    if (!z) return;
    const J = $e ? z.querySelector("[data-menu-items]") : z;
    if (!J) return;
    const Ce = (mt, vt) => {
      Xe((qt) => qt.top === mt && qt.bottom === vt ? qt : { top: mt, bottom: vt });
    }, Oe = () => {
      Ce(
        J.scrollTop > 1,
        J.scrollTop + J.clientHeight < J.scrollHeight - 1
      );
    };
    Oe(), J.addEventListener("scroll", Oe, { passive: !0 });
    const Le = typeof ResizeObserver < "u" ? new ResizeObserver(Oe) : null;
    Le == null || Le.observe(J);
    const Et = typeof MutationObserver < "u" ? new MutationObserver(Oe) : null;
    Et == null || Et.observe(J, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const ct = J.ownerDocument.defaultView;
    return ct == null || ct.addEventListener("resize", Oe), () => {
      J.removeEventListener("scroll", Oe), Le == null || Le.disconnect(), Et == null || Et.disconnect(), ct == null || ct.removeEventListener("resize", Oe);
    };
  }, [n, Ee, $e, lt.maxH, lt.ready, lt.top, lt.left, oe]), fe(() => {
    var z;
    if (lt.ready && n) {
      if (h) {
        (z = ie.current ?? _.current) == null || z.focus();
        return;
      }
      const J = V.current;
      J && J.ownerDocument.activeElement !== J && !J.contains(J.ownerDocument.activeElement) && J.focus();
    }
  }, [lt.ready, n, h]), fe(() => {
    if (!n || !h) return;
    if (pe.items.length === 0) {
      pe.highlightedIndex !== -1 && pe.setHighlighted(-1, "keyboard");
      return;
    }
    const z = pe.highlightedIndex;
    (z < 0 || z >= pe.items.length) && pe.setHighlighted(0, "keyboard");
  }, [n, K, h, pe.items.length]), et(() => {
    var J;
    if (!n || pe.highlightedIndex < 0 || pe.pointerDriven) return;
    const z = (J = V.current) == null ? void 0 : J.querySelector(`[data-ei="${pe.highlightedIndex}"]`);
    bn(z, "nearest");
  }, [n, pe.highlightedIndex, pe.pointerDriven]);
  const at = te((z) => {
    if (!(!z && !W.current)) {
      if (!z && Ht.current) {
        if ($) return;
        rt.current = !0;
      }
      t ? t(z) : z || e == null || e();
    }
  }, [t, e]), Mt = N(re);
  Mt.current = re;
  const Ht = N(!1), rt = N(!1), Kt = te(() => {
    if (!W.current && Mt.current) {
      if (rt.current) {
        rt.current = !1, Ht.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), Ze = ot.isValidElement(r) ? r : null, It = N(!1), Ot = te(() => {
    const z = _.current;
    z && (It.current = !0, z.focus(), setTimeout(() => {
      It.current = !1;
    }, 0));
  }, []), bt = Ze ? ot.cloneElement(Ze, {
    ref: (z) => {
      _.current = z;
      const J = Ze.props.ref;
      typeof J == "function" ? J(z) : J && (J.current = z);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...$ ? { type: Ze.props.type ?? "text" } : {},
    ...$ ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${L}-content` : void 0,
      "aria-activedescendant": n && pe.highlightedIndex >= 0 ? `${L}-opt-${pe.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (z) => {
      var J, Ce;
      (Ce = (J = Ze.props).onPointerDownCapture) == null || Ce.call(J, z), Ht.current = !0, rt.current = !1, setTimeout(() => {
        Ht.current = !1;
      }, 0);
    },
    onPointerDown: (z) => {
      var J, Ce;
      if ((Ce = (J = Ze.props).onPointerDown) == null || Ce.call(J, z), $) {
        z.preventDefault();
        const Oe = W.current;
        Oe || t == null || t(!0);
        const Le = _.current;
        Le == null || Le.focus(), !Oe && Le instanceof HTMLInputElement && Le.select();
      } else !W.current && Mt.current && !rt.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (z) => {
      var J, Ce;
      (Ce = (J = Ze.props).onKeyDownCapture) == null || Ce.call(J, z), $ && z.key === " " && z.stopPropagation();
    },
    onClick: (z) => {
      var J, Ce;
      (Ce = (J = Ze.props).onClick) == null || Ce.call(J, z), Kt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (z) => {
      var J, Ce;
      if (It.current) {
        It.current = !1;
        return;
      }
      (Ce = (J = Ze.props).onFocus) == null || Ce.call(J, z);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (z) => {
      var Ce, Oe, Le, Et;
      if ((Oe = (Ce = Ze.props).onBlur) == null || Oe.call(Ce, z), !$ || !W.current) return;
      const J = z.relatedTarget;
      J && ((Le = V.current) != null && Le.contains(J) || (Et = _.current) != null && Et.contains(J)) || setTimeout(() => {
        var vt;
        const ct = _.current;
        if (!ct || !W.current) return;
        const mt = ct.ownerDocument.activeElement;
        mt && (ct.contains(mt) || (vt = V.current) != null && vt.contains(mt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (z) => {
      var J, Ce;
      if ((Ce = (J = Ze.props).onKeyDown) == null || Ce.call(J, z), !(!$ || !W.current)) {
        if (z.key === "ArrowDown" || z.key === "ArrowUp") {
          z.preventDefault();
          const Oe = pe.items;
          if (Oe.length === 0) return;
          const Le = z.key === "ArrowDown" ? 1 : -1, Et = (pe.highlightedIndex + Le + Oe.length) % Oe.length;
          pe.setHighlighted(Et, "keyboard");
        } else if (z.key === "Enter") {
          if (z.preventDefault(), an(z)) return;
          const Oe = pe.highlightedIndex, Le = pe.items[Oe >= 0 ? Oe : 0];
          Le == null || Le.activate();
        }
      }
    }
  }) : r, Dt = /* @__PURE__ */ M("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ M("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      X.trim(),
      "”"
    ] }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Ft = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${$e ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return /* @__PURE__ */ M(Qe.Root, { open: n || re, onOpenChange: at, modal: !1, children: [
    /* @__PURE__ */ f(Qe.Trigger, { asChild: !0, children: bt }),
    /* @__PURE__ */ f(Qe.Portal, { container: O ?? void 0, children: /* @__PURE__ */ f(xo.Provider, { value: T, children: /* @__PURE__ */ f(ko.Provider, { value: S.attrs, children: /* @__PURE__ */ f(Co.Provider, { value: { chain: k, setChain: I, morph: a, keyboardOpened: B, setKeyboardOpened: w }, children: /* @__PURE__ */ f(_r.Provider, { value: pe, children: /* @__PURE__ */ f(Ml.Provider, { value: { query: K, setQuery: he }, children: /* @__PURE__ */ f(wl.Provider, { value: Be ? H : null, children: /* @__PURE__ */ f(Al.Provider, { value: L, children: /* @__PURE__ */ M(
      Qe.Content,
      {
        id: `${L}-content`,
        ref: pt,
        tabIndex: $ ? void 0 : -1,
        ...S.attrs,
        "data-ui-fixed": !0,
        className: `${Ft} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: lt.left,
          top: lt.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : ee || void 0,
          maxHeight: lt.maxH,
          visibility: lt.ready ? "visible" : "hidden"
        },
        onPointerLeave: pe.pointerLeave,
        onPointerDownOutside: (z) => {
          const J = z.target;
          J != null && J.closest('[role="menu"], [data-radix-menu-content]') && z.preventDefault(), J && _.current && _.current.contains(J) && z.preventDefault();
        },
        onInteractOutside: (z) => {
          z.type === "dismissableLayer.focusOutside" && k.length > 0 && z.preventDefault();
        },
        onFocusCapture: $ ? (z) => {
          z.target === z.currentTarget && (z.stopPropagation(), Ot());
        } : void 0,
        onFocusOutside: $ ? (z) => {
          var Ce;
          const J = z.target;
          J && (J === _.current || (Ce = _.current) != null && Ce.contains(J)) && z.preventDefault();
        } : void 0,
        onCloseAutoFocus: $ ? (z) => {
          z.preventDefault(), Ot();
        } : void 0,
        children: [
          P && /* @__PURE__ */ f("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Z }, children: /* @__PURE__ */ M("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: ge, children: [
            m !== null && /* @__PURE__ */ f("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ f(Ar, {}) : m }),
            /* @__PURE__ */ f(
              "input",
              {
                ref: ie,
                value: K,
                onChange: (z) => he(z.target.value),
                placeholder: p ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            K ? /* @__PURE__ */ f(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (z) => z.stopPropagation(),
                onClick: () => {
                  var z;
                  he(""), (z = ie.current) == null || z.focus();
                },
                children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ f("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          $e ? /* @__PURE__ */ M("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ f(Vr, { edge: "top", show: yt.top }),
            l,
            Ie && Dt,
            /* @__PURE__ */ f(Vr, { edge: "bottom", show: yt.bottom })
          ] }) : /* @__PURE__ */ M(st, { children: [
            /* @__PURE__ */ f(Vr, { edge: "top", show: yt.top }),
            l,
            Ie && Dt,
            /* @__PURE__ */ f(Vr, { edge: "bottom", show: yt.bottom })
          ] }),
          Be && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ f(
            Nl,
            {
              count: H.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : H.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: T,
              onClear: H.clear,
              hero: {
                label: Se,
                onClick: () => {
                  H.commit(), at(!1);
                },
                disabled: H.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Mu({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = go(() => o(n.id));
  return /* @__PURE__ */ f(
    Qe.Item,
    {
      style: t,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${s.rowText} ${e ? "" : s.rowTextHover}`,
      onSelect: (a) => {
        if (l.takeGhost()) {
          a.preventDefault();
          return;
        }
        if (l.suppressSelect()) {
          i || a.preventDefault();
          return;
        }
        i || a.preventDefault(), o(n.id);
      },
      onClick: l.onClick,
      onPointerDown: l.onPointerDown,
      onPointerUp: l.onPointerUp,
      onPointerCancel: l.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ f("span", { className: `truncate ${e ? s.rowActiveText : ""}`, children: r ? r(n) : n.name })
    }
  );
}
function Im({
  open: n,
  onClose: e,
  items: t,
  activeId: r,
  onSelect: i,
  onRename: o,
  onDuplicate: s,
  onDelete: l,
  onCreate: a,
  onImport: u,
  onExport: c,
  onReset: d,
  onTrash: h,
  closeOnSelect: p,
  readOnly: m = !1,
  theme: g,
  align: b,
  label: v,
  header: x,
  itemLabel: C,
  trigger: S,
  minItems: T = 1,
  itemRender: k,
  morph: I = !0,
  contentClassName: B
}) {
  const w = Br(), O = So(), [R, _] = ne(null), [V, W] = ne(""), re = N(V);
  re.current = V;
  const le = N(null), oe = N(null), [D, $] = ne(null), K = te((U) => {
    oe.current = U, $(U);
  }, []), he = vl({
    open: n,
    scroller: () => oe.current,
    row: () => {
      var U;
      return ((U = oe.current) == null ? void 0 : U.querySelector('[data-active="1"]')) ?? null;
    }
  });
  fe(() => {
    if (!n) return;
    const U = (Z) => {
      var $e, xe;
      const ce = Z.target;
      if (ce && ce.closest("input, textarea, [contenteditable]")) {
        if (R && ce === le.current)
          if (Z.key === "Enter") {
            if (Z.preventDefault(), Z.stopImmediatePropagation(), an(Z)) return;
            X();
          } else Z.key === "Escape" && (Z.preventDefault(), Z.stopImmediatePropagation(), L());
        return;
      }
      const P = ($e = oe.current) == null ? void 0 : $e.closest(".ui-menu");
      if (!P || !P.contains(Z.target)) return;
      const Te = P.ownerDocument, pe = [...P.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], Ie = [...P.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Be = [...pe, ...Ie];
      if (Z.key === "ArrowDown" || Z.key === "ArrowUp") {
        Z.preventDefault(), Z.stopImmediatePropagation();
        const Fe = Te.activeElement;
        let H = Fe ? Be.indexOf(Fe) : -1;
        if (H < 0 && Fe) {
          const Ae = Fe.closest("[data-im-row]"), Ne = Ae == null ? void 0 : Ae.querySelector('[role="menuitem"]:first-child');
          Ne && (H = pe.indexOf(Ne));
        }
        const F = Z.key === "ArrowDown" ? 1 : -1, Se = H < 0 ? F === 1 ? 0 : Be.length - 1 : (H + F + Be.length) % Be.length, ue = Be[Se];
        ue == null || ue.focus({ preventScroll: !0 }), bn((ue == null ? void 0 : ue.closest("[data-im-row]")) ?? ue, "nearest", oe.current);
        return;
      }
      if (Z.key === "ArrowLeft" || Z.key === "ArrowRight") {
        const Fe = Te.activeElement, H = Fe == null ? void 0 : Fe.closest("[data-im-row]");
        if (!H) return;
        Z.preventDefault(), Z.stopImmediatePropagation();
        const F = [...H.querySelectorAll('[role="menuitem"]')].slice(1);
        if (F.length === 0) return;
        const Se = Fe && H.contains(Fe) ? F.indexOf(Fe) : -1, ue = Z.key === "ArrowRight" ? 1 : -1, Ae = Se < 0 ? 0 : (Se + ue + F.length) % F.length;
        (xe = F[Ae]) == null || xe.focus({ preventScroll: !0 });
        return;
      }
    }, ge = (D == null ? void 0 : D.ownerDocument) ?? null;
    return ge == null || ge.addEventListener("keydown", U, { capture: !0 }), () => ge == null ? void 0 : ge.removeEventListener("keydown", U, { capture: !0 });
  }, [n, R, D]), fe(() => {
    if (!R) return;
    const U = t.find((P) => P.id === R);
    U && !V && W(U.name);
    const ge = requestAnimationFrame(() => {
      const P = le.current;
      P && (P.focus(), P.select());
    });
    let Z = 0;
    const ce = window.setInterval(() => {
      const P = le.current;
      if (Z++, !P || Z > 12) {
        clearInterval(ce);
        return;
      }
      P.ownerDocument.activeElement !== P && (P.focus(), P.select());
    }, 50);
    return () => {
      cancelAnimationFrame(ge), clearInterval(ce);
    };
  }, [R]), fe(() => {
    if (R) {
      const U = t.find((ge) => ge.id === R);
      U && !V && W(U.name);
    }
  }, [R, t]);
  const E = (U, ge) => {
    _(U), W(ge);
  }, X = () => {
    R && re.current.trim() && o(R, re.current.trim()), _(null);
  }, L = () => {
    _(null);
  }, ie = C || x.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ M(Hr, { open: n, onOpenChange: (U) => {
    U ? (_(null), W("")) : (R && V.trim() && o(R, V.trim()), _(null), W("")), (!U || !m) && e(U);
  }, width: "w-80", theme: g, align: b, trigger: S, morph: I, contentClassName: B, children: [
    /* @__PURE__ */ f("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ f("div", { ref: K, "data-im-list": !0, onPointerEnter: he.engage, onPointerDown: he.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((U) => {
      const ge = U.id === r, Z = R === U.id, ce = U.name.trim() || "item";
      return /* @__PURE__ */ f("div", { "data-im-row": U.id, "data-active": ge ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${ge || Z ? w.rowActiveBg : w.rowHoverBg} ${R && !Z ? "opacity-40 pointer-events-none" : ""}`, children: Z ? /* @__PURE__ */ M(st, { children: [
        /* @__PURE__ */ f("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ f(
          "input",
          {
            ref: le,
            autoFocus: !0,
            value: V,
            onChange: (P) => W(P.target.value),
            onKeyDown: (P) => {
              if (P.key === "Enter") {
                if (P.preventDefault(), P.stopPropagation(), an(P)) return;
                X();
              }
              P.key === "Escape" && (P.preventDefault(), P.stopPropagation(), L());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: O
          }
        ) }),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            "aria-label": `Confirm rename ${ce}`,
            title: `Confirm rename ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
            onSelect: (P) => {
              P.preventDefault(), X();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ f(An, { className: w.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            "aria-label": `Cancel rename ${ce}`,
            title: `Cancel rename ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
            onSelect: (P) => {
              P.preventDefault(), L();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ f(jn, { className: w.btnIcon, "aria-hidden": !0 })
          }
        )
      ] }) : /* @__PURE__ */ M(st, { children: [
        /* @__PURE__ */ f(
          Mu,
          {
            item: U,
            isActive: ge,
            itemSize: O,
            itemRender: k,
            closeOnSelect: p,
            onSelect: i,
            d: w
          }
        ),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            "aria-label": `Rename ${ce}`,
            title: `Rename ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ge ? w.btnActive : w.btnBase}`,
            onSelect: (P) => {
              P.preventDefault(), E(U.id, U.name);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ f(qs, { className: w.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            "aria-label": `Duplicate ${ce}`,
            title: `Duplicate ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ge ? w.btnActive : w.btnBase}`,
            onSelect: (P) => {
              P.preventDefault();
              const Te = s(U.id);
              Te && E(Te, `${U.name} Copy`);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ f(Vs, { className: w.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            "aria-label": `Delete ${ce}`,
            title: `Delete ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= T ? w.btnDisabled : ge ? w.btnDangerActive : w.btnDanger}`,
            onSelect: (P) => {
              P.preventDefault(), l(U.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= T,
            children: /* @__PURE__ */ f(li, { className: w.btnIcon, "aria-hidden": !0 })
          }
        )
      ] }) }, U.id);
    }) }),
    /* @__PURE__ */ M("div", { className: `shrink-0 ${R ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ M(st, { children: [
        /* @__PURE__ */ f(Qe.Separator, { className: w.separator }),
        /* @__PURE__ */ M(
          Qe.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (U) => {
              U.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ f(Rr, { className: `${w.btnIcon} ${w.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || h) && /* @__PURE__ */ f(Qe.Separator, { className: w.separator }),
      a && /* @__PURE__ */ M(
        Qe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault();
            const ge = a();
            ge && E(ge, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ f(Ni, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            ie
          ]
        }
      ),
      u && /* @__PURE__ */ M(
        Qe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ M("svg", { className: `${w.btnIcon} ${w.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ M(
        Qe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ M("svg", { className: `${w.btnIcon} ${w.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      h && /* @__PURE__ */ M(
        Qe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), h();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ f(li, { className: `${w.btnIcon} ${w.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Zn({
  onClick: n,
  icon: e,
  disabled: t = !1,
  variant: r = "default",
  className: i = "",
  children: o,
  keepOpen: s = !1,
  selected: l = !1,
  rightAction: a,
  trailing: u,
  group: c,
  itemId: d
}) {
  var $;
  wo();
  const h = Br(), p = So(), m = Tl(), g = N(!1), b = N(null), v = hu(), x = !!v && d !== void 0, C = v && d !== void 0 ? v.isSelected(d) : l, S = t || (v && d !== void 0 ? !v.canToggle(d) : !1), T = () => {
    S || (v && d !== void 0 ? v.toggle(d) : n());
  }, k = go(T, S), { myIndex: I, highlighted: B, setPointer: w, api: O } = Rl({
    label: () => El(o),
    activate: T,
    disabled: S,
    group: c,
    itemId: d
  }), { query: R } = Nu(), _ = R.trim() !== "" && I < 0, V = Tu(), W = c == null ? void 0 : c.trim(), re = !!W && I >= 0 && (I === 0 || (($ = O == null ? void 0 : O.items[I - 1]) == null ? void 0 : $.group) !== W), le = W && v ? ((O == null ? void 0 : O.items) ?? []).filter((K) => K.group === W && K.itemId).map((K) => K.itemId).filter((K) => !v.isDisabled(K)) : [], oe = v && le.length > 0 ? v.groupState(le) : "none", D = r === "danger" ? h.itemDanger : h.itemDefault;
  return /* @__PURE__ */ M(st, { children: [
    re && /* @__PURE__ */ f(
      "div",
      {
        "data-menu-group": W,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${v && le.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: v && le.length > 0 ? /* @__PURE__ */ M("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${W}`,
              onMouseDown: (K) => K.preventDefault(),
              onClick: () => v.toggleGroup(le),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ f(
                hi,
                {
                  checked: oe === "all",
                  indeterminate: oe === "some",
                  indicator: v.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: W })
        ] }) : W
      }
    ),
    /* @__PURE__ */ M(
      Qe.Item,
      {
        ref: b,
        id: V && I >= 0 ? `${V}-opt-${I}` : void 0,
        "data-ei": I >= 0 ? I : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...p, display: _ ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${D} ${x ? "" : l ? "ui-item-selected" : ""} ${B ? "ui-item-highlighted" : ""} ${S ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (K) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (k.takeGhost()) {
            K.preventDefault();
            return;
          }
          if (k.suppressSelect()) {
            (s || x) && K.preventDefault();
            return;
          }
          if (x) {
            K.preventDefault(), v && d !== void 0 && v.toggle(d);
            return;
          }
          s && K.preventDefault(), n();
        },
        onClick: k.onClick,
        onPointerDown: k.onPointerDown,
        onPointerUp: k.onPointerUp,
        onPointerCancel: k.onPointerCancel,
        onPointerEnter: () => {
          w(I);
        },
        onTouchStart: () => {
        },
        disabled: S,
        children: [
          x && /* @__PURE__ */ f(hi, { checked: C, disabled: S, indicator: v.indicator }),
          e && /* @__PURE__ */ f("span", { className: `${h.icon} shrink-0`, children: e }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ f("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ f(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${h.rightAction}`,
              title: a.title,
              onPointerDown: (K) => {
                K.stopPropagation(), K.preventDefault(), g.current = !0, a.onClick();
              },
              onPointerUp: (K) => K.stopPropagation(),
              onClick: (K) => {
                K.stopPropagation(), K.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function Il({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: h } = dn(Co), p = a.includes(n), m = l ?? "replace", g = Ge && m === "accordion", b = Ge && m === "replace", v = a[a.length - 1] === n;
  wo();
  const x = wu(), C = mr(), S = N(null), T = N(null), k = N(null), I = N(0), B = N(0), w = N(null), [O, R] = ne(p), [_, V] = ne(!1), W = !p && O;
  fe(() => {
    p && R(!0);
  }, [p]);
  const re = () => u((H) => {
    const F = H.indexOf(n);
    return F >= 0 ? H.slice(0, F) : H;
  }), le = (H, F) => {
    var nt;
    const Se = (nt = S.current) == null ? void 0 : nt.ownerDocument;
    if (!Se) return;
    let ue = 0;
    const Ae = () => {
      Se.removeEventListener("click", Ne, !0), Se.removeEventListener("pointerdown", we, !0), ue && window.clearTimeout(ue);
    }, Ne = (Ue) => {
      if (Math.hypot(Ue.clientX - H, Ue.clientY - F) > 14) {
        Ae();
        return;
      }
      const _e = Ue.target;
      if (_e != null && _e.closest('[role="menuitem"]')) {
        Ae();
        return;
      }
      Ue.preventDefault(), Ue.stopImmediatePropagation(), Ae();
    }, we = () => Ae();
    Se.addEventListener("click", Ne, !0), Se.addEventListener("pointerdown", we, !0), ue = window.setTimeout(Ae, 600);
  }, oe = () => {
    if (b && nr(c)) {
      const H = T.current, F = k.current;
      if (H && F && H.isConnected && F.isConnected) {
        const Se = H.getBoundingClientRect();
        delete F.dataset.submenuOpen, delete F.dataset.submenuInert, H.style.visibility = "hidden", fi(B, F, Se);
      }
    }
    re();
  }, D = Ri(), $ = No(), K = N($);
  K.current = $;
  const he = N(null);
  fe(() => {
    var F;
    const H = {
      label: e,
      activate: () => {
        h(n), u((Se) => Se.includes(n) ? Se : [...Se, n]);
      },
      submenu: !0
    };
    return he.current = H, (F = K.current) == null ? void 0 : F.register(H);
  }, []);
  const E = $ && he.current ? $.items.indexOf(he.current) : -1, X = E >= 0 && E === $.highlightedIndex, L = te(() => {
    const H = S.current;
    if (!H) return null;
    const F = H.getBoundingClientRect();
    return { left: F.left, top: F.top, width: F.width, height: F.height };
  }, []), ie = Mi({
    visible: p,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !b,
    anchor: L,
    onClosed: () => R(!1)
  }), U = N(() => {
  }), ge = N(() => {
  }), Z = N(() => {
  });
  To(p && v, D, U, {
    onCloseSub: () => {
      oe(), $ && E >= 0 && $.setHighlighted(E, "keyboard");
    }
  });
  const ce = N(d);
  ce.current = d, fe(() => {
    p && (ce.current === n ? (D.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var H;
      return (H = T.current) == null ? void 0 : H.focus();
    }), h(null)) : D.setHighlighted(-1, "keyboard"));
  }, [p]), Mo(p, ge), Eo(p, D, U, T, !v, Z), fe(() => {
    if (!g || !p) return;
    const H = S.current, F = (H == null ? void 0 : H.closest("[data-submenu-panel]")) ?? (H == null ? void 0 : H.closest('[role="menu"]'));
    if (F)
      return F.dataset.submenuOpen = "accordion", () => {
        delete F.dataset.submenuOpen;
      };
  }, [g, p]);
  const [P, Te] = ne(null);
  et(() => {
    if (!p || !Ge || g) {
      Te(null);
      return;
    }
    const H = S.current, F = H == null ? void 0 : H.closest('[role="menu"]');
    if (!H || !F) return;
    k.current = F;
    const Se = H.getBoundingClientRect(), ue = F.getBoundingClientRect(), Ae = parseInt(getComputedStyle(F).zIndex, 10) || 0;
    Te({
      presentation: "replace",
      sideOffset: ue.left - Se.right,
      alignOffset: ue.top - Se.top,
      width: ue.width,
      childZ: Ae + 2
    }), F.dataset.submenuOpen = "replace", T.current && nr(c) && (T.current.style.visibility = "hidden");
    const Ne = window.setTimeout(() => {
      F.isConnected && (F.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Ne), delete F.dataset.submenuOpen, delete F.dataset.submenuInert, k.current === F && (k.current = null);
    };
  }, [p, m]), et(() => {
    if (!p || !b || !P || !_ || !nr(c)) return;
    const H = T.current, F = k.current;
    if (!H || !F) return;
    H.style.visibility = "hidden";
    let Se = 0, ue = 0;
    return Se = requestAnimationFrame(() => {
      ue = requestAnimationFrame(() => {
        if (!H.isConnected || !F.isConnected) return;
        const Ae = F.getBoundingClientRect();
        !Ae.width || !Ae.height || (H.style.visibility = "visible", fi(I, H, Ae));
      });
    }), () => {
      cancelAnimationFrame(Se), cancelAnimationFrame(ue);
    };
  }, [p, b, P, _]), ot.useLayoutEffect(() => {
    var F;
    if (!p || D.highlightedIndex < 0 || D.pointerDriven) return;
    const H = (F = T.current) == null ? void 0 : F.querySelector(`[data-ei="${D.highlightedIndex}"]`);
    bn(H, "nearest", T.current);
  }, [p, D.highlightedIndex, D.pointerDriven]);
  const pe = N(null), Ie = te((H) => {
    var F;
    if (H) {
      H.addEventListener("keydown", U.current, { capture: !0 }), H.addEventListener("wheel", ge.current, { passive: !1 });
      const Se = H.ownerDocument;
      pe.current = Se, Se.addEventListener("keydown", Z.current, { capture: !0 });
    } else
      (F = pe.current) == null || F.removeEventListener("keydown", Z.current, { capture: !0 }), pe.current = null;
    T.current = H, V(!!H), ie(H);
  }, [ie]), Be = tt(), $e = { padding: `${Y(8, 12, Be)}px ${Y(12, 16, Be)}px`, fontSize: Y(12, 14, Be) }, xe = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${X ? " ui-item-highlighted" : ""}${W ? " ui-sub-closing" : ""}`, Fe = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ M(Qe.Sub, { open: p || O, onOpenChange: (H) => u((F) => {
    if (!H) {
      const Se = F.indexOf(n);
      return Se >= 0 ? F.slice(0, Se) : F;
    }
    return F.includes(n) ? F : [...F, n];
  }), children: [
    /* @__PURE__ */ M(
      Qe.SubTrigger,
      {
        ref: S,
        "data-ei": E >= 0 ? E : void 0,
        "data-submenu-header": Ge ? "true" : void 0,
        style: $e,
        className: xe,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          $ && E >= 0 && $.setHighlighted(E, "pointer");
        },
        onPointerDown: (H) => {
          H.pointerType === "pen" ? (H.preventDefault(), u((F) => p ? F.slice(0, F.indexOf(n)) : [...F, n])) : b && H.pointerType === "touch" && (w.current = { x: H.clientX, y: H.clientY });
        },
        onPointerUp: (H) => {
          if (!b || H.pointerType !== "touch") return;
          const F = w.current;
          w.current = null, !(!F || p) && (Math.hypot(H.clientX - F.x, H.clientY - F.y) > 8 || (h(null), le(H.clientX, H.clientY), u((Se) => Se.includes(n) ? Se : [...Se, n])));
        },
        onPointerCancel: () => {
          w.current = null;
        },
        onClick: (H) => {
          if (pl(H.currentTarget, H)) {
            H.preventDefault();
            return;
          }
          !g || !p || (H.preventDefault(), H.stopPropagation(), oe());
        },
        children: [
          i === "left" && /* @__PURE__ */ f(ai, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ M("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ f("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ f(ai, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && p && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ f("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ f(Qe.Portal, { container: C ?? void 0, children: /* @__PURE__ */ f(
      Qe.SubContent,
      {
        ref: Ie,
        ...x,
        "data-submenu-presentation": P == null ? void 0 : P.presentation,
        className: Fe,
        align: P ? "start" : void 0,
        sideOffset: P ? P.sideOffset : 8,
        alignOffset: P ? P.alignOffset : -4,
        collisionPadding: 8,
        style: P ? { width: P.width, zIndex: P.childZ } : void 0,
        onPointerLeave: D.pointerLeave,
        onFocusOutside: (H) => {
          const F = H.target, Se = T.current;
          if (!F || !Se) return;
          const ue = F.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ue) return;
          if (Se.contains(F) || Se.contains(ue)) {
            H.preventDefault();
            return;
          }
          const Ae = ue.getAttribute("aria-labelledby"), Ne = Ae ? F.ownerDocument.getElementById(Ae) : null;
          Ne && Se.contains(Ne) && H.preventDefault();
        },
        children: /* @__PURE__ */ M(_r.Provider, { value: D, children: [
          P && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ f(
            "div",
            {
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ f(
                Zn,
                {
                  keepOpen: !0,
                  onClick: oe,
                  icon: /* @__PURE__ */ f(Ys, { className: "h-3.5 w-3.5 shrink-0" }),
                  children: e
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
const Vn = 8, Dm = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = _t(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? bl(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, h = tt(), p = Y(12, 14, h), m = N(null), g = Fr(), [b, v] = ne(!1), [x, C] = ne([]), [S, T] = ne(null), k = Ri();
  fe(() => {
    if (n)
      return k.setHighlighted(-1, "keyboard"), gl(r);
  }, [n, r]);
  const I = N({ left: e, top: t });
  n && (I.current = { left: e, top: t });
  const B = te(() => ({ left: I.current.left, top: I.current.top, width: 0, height: 0 }), []), w = Mi({
    visible: !0,
    morph: a,
    anchor: B,
    cloneOnUnmount: !0
  }), O = N(() => {
  }), R = N(() => {
  }), _ = N(() => {
  });
  To(n, k, O), et(() => {
    if (!n || k.highlightedIndex < 0 || k.pointerDriven) return;
    const oe = m.current;
    bn(
      oe == null ? void 0 : oe.querySelector(`[data-ei="${k.highlightedIndex}"]`),
      "nearest",
      oe
    );
  }, [n, k.highlightedIndex, k.pointerDriven]), Mo(n, R), Eo(n, k, O, m, x.length > 0, _);
  const V = N(null), W = te((oe) => {
    var D;
    if (oe) {
      oe.addEventListener("keydown", O.current, { capture: !0 }), oe.addEventListener("wheel", R.current, { passive: !1 });
      const $ = oe.ownerDocument;
      V.current = $, $.addEventListener("keydown", _.current, { capture: !0 });
    } else
      (D = V.current) == null || D.removeEventListener("keydown", _.current, { capture: !0 }), V.current = null;
    m.current = oe, v(!!oe), w(oe);
  }, [w]), [re, le] = ne(null);
  return et(() => {
    var P;
    if (!n || !b || !m.current) return;
    const oe = m.current, D = oe.offsetWidth, $ = oe.offsetHeight, K = g ?? null, he = K ? ul(K) : { x: 0, y: 0, width: 0, height: 0 }, E = K ? dl(K.document) : { left: 0, right: 0, top: 0, bottom: 0 }, X = (P = o == null ? void 0 : o.current) == null ? void 0 : P.getBoundingClientRect(), L = (X ? X.right : he.x + he.width) - E.right, ie = (X ? X.bottom : he.y + he.height) - E.bottom, U = (X ? X.left : he.x) + E.left, ge = (X ? X.top : he.y) + E.top;
    let Z = Math.max(ge + Vn, I.current.top), ce = Math.max(U + Vn, I.current.left);
    ce + D > L && (ce = Math.max(U + Vn, L - D - Vn)), Z + $ > ie && (Z = Math.max(ge + Vn, ie - $ - Vn)), le({ left: ce, top: Z });
  }, [n, b, e, t, o]), n ? /* @__PURE__ */ M(Qe.Root, { open: n, onOpenChange: (oe) => {
    oe || r();
  }, modal: !1, children: [
    /* @__PURE__ */ f(Qe.Trigger, { asChild: !0, children: /* @__PURE__ */ f("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ f(Qe.Portal, { children: /* @__PURE__ */ f(xo.Provider, { value: d, children: /* @__PURE__ */ f(ko.Provider, { value: c.attrs, children: /* @__PURE__ */ f(Co.Provider, { value: { chain: x, setChain: C, morph: a, keyboardOpened: S, setKeyboardOpened: T }, children: /* @__PURE__ */ f(_r.Provider, { value: k, children: /* @__PURE__ */ f(
      Qe.Content,
      {
        ref: W,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: p,
          left: (re == null ? void 0 : re.left) ?? I.current.left,
          top: (re == null ? void 0 : re.top) ?? I.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: k.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, $m = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = tt(), a = { padding: `${Y(8, 12, l)}px ${Y(12, 16, l)}px`, fontSize: Y(12, 14, l) }, u = No(), c = N(u);
  c.current = u;
  const d = N(null), h = ml();
  fe(() => {
    var b;
    const g = { label: El(s), activate: () => {
      r || n();
    } };
    return d.current = g, (b = c.current) == null ? void 0 : b.register(g);
  }, []);
  const p = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && p >= 0 && p === u.highlightedIndex;
  return /* @__PURE__ */ M(
    Qe.Item,
    {
      "data-ei": p >= 0 ? p : void 0,
      onClick: (g) => {
        if (!r) {
          if (h.takeGhost()) {
            g.preventDefault();
            return;
          }
          n();
        }
      },
      onPointerEnter: () => {
        !r && u && p >= 0 && u.setHighlighted(p, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: a,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : e === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        t,
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ f("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, Lm = () => /* @__PURE__ */ f(Qe.Separator, { className: "ui-sep my-1" }), zm = (n) => /* @__PURE__ */ f(Il, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Je = 8, Dl = "[data-modal-stack]", ri = 0.94;
function Zo({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ f(
    zn.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ f(jn, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function Yn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Sn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function Au(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${ri})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Lt}ms ${Rn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Lt + 60));
    });
  });
}
function es(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - ri, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * ri, height: i.height * ri };
  e.style.transition = `transform ${Lt}ms ${Rn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = ll(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Lt + 60);
}
function Hi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Wt(t) && t !== n && t.matches(Dl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Yr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Wt(t) && t !== n && t.matches(Dl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function $l({
  open: n,
  onClose: e,
  title: t,
  icon: r,
  width: i,
  footer: o,
  children: s,
  onReset: l,
  morph: a = !0,
  flat: u = !1,
  closable: c = !0,
  dismissOnBackdrop: d = !0,
  theme: h,
  surface: p,
  accent: m
}) {
  const g = _t(), b = yo(
    { mode: h, accent: m, surface: p, context: "surface" },
    g
  ), v = b.mode, x = b.surface, C = b.accent, S = N(null), T = N(null), k = N(null), I = tt(), B = Y(20, 24, I), w = Y(10, 12, I), O = Y(12, 14, I), R = Y(14, 16, I), _ = Y(20, 24, I), V = Y(20, 24, I), W = Y(20, 24, I), re = Y(14, 16, I), le = Y(16, 20, I), oe = Y(36, 44, I), D = -(oe - Math.round(O * 1.42)) / 2, $ = -(oe - Math.round(R * 1.42)) / 2, K = -(oe - re) / 2, he = -(oe - le) / 2, E = Y(10, 12, I), X = Y(12, 14, I), L = Y(8, 10, I), ie = Y(4, 6, I), U = { padding: `${w}px ${B}px` }, ge = { fontSize: O }, Z = { padding: `${V}px ${_}px 16px ${_}px` }, ce = { fontSize: R }, P = { padding: `0 ${_}px 16px` }, Te = { padding: `${W}px ${_}px` }, pe = { fontSize: E, padding: `${ie}px ${L}px` }, [Ie, Be] = ne(!1), $e = N(null), xe = te((A) => {
    S.current = A, A && ($e.current = A), Be(A !== null);
  }, []), Fe = mr(), H = Fr(), F = N(H);
  F.current = H;
  const Se = N(null), ue = N(!1), [Ae, Ne] = ne(null), we = N(null), nt = N(!1), Ue = N(!1), _e = N(0), pt = N({ w: 0, h: 0 }), lt = N(!1), [q, ee] = ne(!1), [Ke, Ee] = ne(!1), kt = N(0), yt = N(!1), [Xe, at] = ne(!1), Mt = N(a);
  Mt.current = a;
  const Ht = N(!1), rt = N(!1), Kt = () => {
    rt.current = !0, ee(!0);
  }, Ze = () => {
    rt.current = !1, ee(!1);
  };
  fe(() => {
    n || (Ne(null), lt.current = !1, nt.current = !1, Ee(!1));
  }, [n]), et(() => {
    if (n && !ue.current) {
      const A = F.current ?? (typeof window < "u" ? window : null), de = (A == null ? void 0 : A.document) ?? (typeof document < "u" ? document : null);
      de && ($e.current = null, Se.current = Yc(de, S.current));
    }
    ue.current = n;
  }, [n]);
  const It = te((A) => {
    A.preventDefault();
    const de = Se.current;
    if (!de) return;
    const ye = $e.current;
    ye && (ye.isConnected || (Se.current = null, Uc(de, ye)));
  }, []);
  et(() => {
    if (!n || lt.current || !Ie || !S.current) return;
    lt.current = !0;
    const A = S.current.getBoundingClientRect(), de = F.current ?? null, ye = (de == null ? void 0 : de.innerWidth) ?? 0, ze = Sn(de);
    Ne({
      left: Math.max(Je, Math.min((ye - A.width) / 2, ye - A.width - Je)),
      top: Math.max(ze.top + Je, Math.min(ze.top + (ze.height - A.height) / 2, ze.bottom - A.height - Je))
    });
  }, [n, Ie]), et(() => {
    if (!n || !Ie || !a || Yn() || !S.current) return;
    const A = S.current, de = Hi(A), ye = de[de.length - 1];
    Kt(), ye ? fi(kt, A, ye.getBoundingClientRect(), Ze) : Au(kt, A, Ze);
  }, [n, Ie]);
  const Ot = te(() => {
    if (!c || yt.current) return;
    const A = S.current, de = !!A && Hi(A).length > 0;
    if (!A || !a || Yn() || de) {
      e();
      return;
    }
    yt.current = !0, at(!0), Ht.current = !0, Kt(), es(kt, A, () => {
      yt.current = !1, at(!1), Ze(), e();
    });
  }, [a, e, c]), bt = te(() => {
    const A = S.current;
    if (!A || Ht.current || !Mt.current || Yn() || Hi(A).length > 0) return;
    const de = A.ownerDocument, ye = A.cloneNode(!0);
    ye.removeAttribute("data-modal-stack"), ye.removeAttribute("data-state"), ye.removeAttribute("role"), ye.removeAttribute("data-aria-hidden"), ye.removeAttribute("tabindex"), ye.setAttribute("aria-hidden", "true"), ye.style.pointerEvents = "none", de.body.appendChild(ye), es({ current: 0 }, ye, () => {
      ye.isConnected && ye.remove();
    });
  }, []);
  et(() => () => bt(), [bt]);
  const Dt = N(n);
  et(() => {
    const A = Dt.current;
    Dt.current = n, A && !n && bt();
  }, [n, Ie, bt]), fe(() => {
    if (!n || !Ie || !a || !S.current) return;
    const A = S.current, de = A.parentNode;
    if (!de) return;
    let ye = 0, ze = null, ke = !1;
    const Pe = () => {
      ye = 0;
      const He = Yr(A);
      if (He.length > 0)
        A.style.opacity = "", A.style.pointerEvents = "", ze = He[He.length - 1].getBoundingClientRect(), ke = !0, ye = requestAnimationFrame(Pe);
      else if (ke) {
        ke = !1, ze && !Yn() && (Kt(), fi(kt, A, ze, Ze)), ze = null;
        const xt = F.current ?? null;
        xt == null || xt.setTimeout(() => {
          !A || !A.isConnected || getComputedStyle(A).opacity !== "1" && (A.style.opacity = "1", A.style.pointerEvents = "");
        }, 240);
      }
    }, qe = new MutationObserver(() => {
      !ye && Yr(A).length > 0 && (ye = requestAnimationFrame(Pe));
    });
    return qe.observe(de, { childList: !0 }), () => {
      qe.disconnect(), ye && cancelAnimationFrame(ye);
    };
  }, [n, Ie]), fe(() => {
    if (!Ie || !a || Yn() || !S.current) return;
    const A = S.current;
    let de = Math.round(A.getBoundingClientRect().height), ye = !1;
    const ze = new ResizeObserver(() => {
      if (!A.isConnected) return;
      const ke = Math.round(A.getBoundingClientRect().height);
      if (!ye) {
        ye = !0, de = ke;
        return;
      }
      if (Math.abs(ke - de) < 1) return;
      if (we.current || yt.current || Yr(A).length > 0) {
        de = ke;
        return;
      }
      if (rt.current) return;
      const Pe = de;
      de = ke, Kt();
      const qe = A.getBoundingClientRect(), He = Sn(F.current ?? null), xt = !nt.current && !Ue.current, Gt = xt ? He.top + (He.height - Pe) / 2 : qe.top, Ve = xt ? He.top + (He.height - ke) / 2 : qe.top;
      A.style.transition = "none", A.style.height = `${Pe}px`, xt && (A.style.top = `${Gt}px`), T.current && (T.current.style.overflow = "hidden"), A.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          A.style.height === `${Pe}px` && (A.style.transition = `height ${Lt}ms ${Rn}${xt ? `, top ${Lt}ms ${Rn}` : ""}`, A.style.height = `${ke}px`, xt && (A.style.top = `${Ve}px`), window.setTimeout(() => {
            A.style.height === `${ke}px` && (A.style.transition = "", A.style.height = "", T.current && (T.current.style.overflow = ""), xt && Ne({ left: qe.left, top: Ve }), Ze());
          }, Lt + 60));
        });
      });
    });
    return ze.observe(A), () => ze.disconnect();
  }, [Ie]), fe(() => {
    if (!Ie || !S.current || a && !Yn()) return;
    const A = S.current, de = new ResizeObserver(() => {
      if (!A.isConnected || we.current || yt.current || Ue.current || Yr(A).length > 0) return;
      const ye = F.current ?? null, ze = Sn(ye), ke = (ye == null ? void 0 : ye.innerWidth) ?? 0, Pe = A.getBoundingClientRect(), qe = Math.max(ze.top + Je, Math.min(Pe.top, ze.bottom - Pe.height - Je)), He = Math.max(Je, Math.min(Pe.left, ke - Pe.width - Je));
      (Math.abs(qe - Pe.top) > 0.5 || Math.abs(He - Pe.left) > 0.5) && Ne({ left: He, top: qe });
    });
    return de.observe(A), () => de.disconnect();
  }, [Ie, a]);
  const Ft = te(() => {
    const A = S.current;
    if (!A) return null;
    const de = A.getBoundingClientRect();
    return { left: de.left, top: de.top, width: de.width, height: de.height };
  }, []), z = te((A, de) => {
    const ye = F.current ?? null, ze = (ye == null ? void 0 : ye.innerWidth) ?? 0, ke = Sn(ye), Pe = Ft(), qe = Pe ? Pe.width : Math.min(ze - Je * 2, 576), He = Pe ? Pe.height : Math.min(ke.height - Je * 2, 400);
    return {
      left: Math.max(Je, Math.min(A, ze - qe - Je)),
      top: Math.max(ke.top + Je, Math.min(de, ke.bottom - He - Je))
    };
  }, [Ft]);
  fe(() => {
    if (!n) return;
    const A = F.current ?? null, de = (A == null ? void 0 : A.visualViewport) ?? null;
    if (!A || !de) return;
    const ye = 120;
    Ue.current = !1, pt.current = { w: A.innerWidth, h: A.innerHeight };
    let ze = 0;
    const ke = () => {
      if (yt.current || we.current) return;
      const qe = (A == null ? void 0 : A.innerHeight) ?? 0, He = (A == null ? void 0 : A.innerWidth) ?? 0, Gt = Sn(A).height < qe - ye, Ve = qe < pt.current.h - ye && He === pt.current.w;
      Gt || Ve ? (Ue.current = !0, _e.current && (clearTimeout(_e.current), _e.current = 0)) : _e.current || (_e.current = (A == null ? void 0 : A.setTimeout(() => {
        Ue.current = !1, _e.current = 0, Ee(!1);
      }, 600)) ?? 0), Ee(Ue.current), !ze && (ze = requestAnimationFrame(() => {
        var Ut;
        ze = 0;
        const kn = S.current;
        if (!kn) return;
        const Vt = Sn(F.current ?? null), At = kn.getBoundingClientRect(), Me = ((Ut = F.current) == null ? void 0 : Ut.innerWidth) ?? 0, Yt = (A == null ? void 0 : A.innerHeight) ?? 0, Dn = Vt.height < Yt - ye || Yt < pt.current.h - ye && (A == null ? void 0 : A.innerWidth) === pt.current.w;
        pt.current = { w: (A == null ? void 0 : A.innerWidth) ?? 0, h: Yt };
        const ut = At.top >= Vt.top + Je && At.bottom <= Vt.bottom - Je, hn = () => {
          Ne({
            left: Math.max(Je, Math.min((Me - At.width) / 2, Me - At.width - Je)),
            top: Math.max(Vt.top + Je, Math.min(Vt.top + (Vt.height - At.height) / 2, Vt.bottom - At.height - Je))
          });
        };
        if (Dn && !Ge) {
          if (nt.current) {
            ut || Ne(z(At.left, At.top));
            return;
          }
          if (ut) return;
          hn();
          return;
        }
        if (!Ue.current) {
          if (nt.current) {
            ut || Ne(z(At.left, At.top));
            return;
          }
          ut || hn();
        }
      }));
    };
    de.addEventListener("resize", ke), de.addEventListener("scroll", ke);
    const Pe = () => {
      yt.current || we.current || ze || (ze = requestAnimationFrame(() => {
        ze = 0;
        const qe = S.current;
        if (!qe) return;
        const He = F.current ?? null, xt = Sn(He), Gt = (He == null ? void 0 : He.innerWidth) ?? 0, Ve = qe.getBoundingClientRect();
        if (nt.current) {
          Ne(z(Ve.left, Ve.top));
          return;
        }
        Ne({
          left: Math.max(Je, Math.min((Gt - Ve.width) / 2, Gt - Ve.width - Je)),
          top: Math.max(xt.top + Je, Math.min(xt.top + (xt.height - Ve.height) / 2, xt.bottom - Ve.height - Je))
        });
      }));
    };
    return A.addEventListener("orientationchange", Pe), () => {
      de.removeEventListener("resize", ke), de.removeEventListener("scroll", ke), A.removeEventListener("orientationchange", Pe), ze && cancelAnimationFrame(ze), _e.current && clearTimeout(_e.current);
    };
  }, [n, z]);
  const J = te((A) => {
    if (A.target.closest("button")) return;
    nt.current = !0;
    const de = Ft();
    de && (Ne(z(de.left, de.top)), we.current = { startX: A.clientX, startY: A.clientY, posX: de.left, posY: de.top }, A.target.setPointerCapture(A.pointerId));
  }, [Ft, z]), Ce = te((A) => {
    const de = we.current;
    de && (A.preventDefault(), Ne(z(de.posX + A.clientX - de.startX, de.posY + A.clientY - de.startY)));
  }, [z]), Oe = te(() => {
    we.current = null;
  }, []), Le = we.current !== null, Et = te(() => {
    nt.current = !1;
    const A = F.current ?? null, de = Sn(A), ye = (A == null ? void 0 : A.innerWidth) ?? 0, ze = S.current, ke = ze ? ze.getBoundingClientRect() : { width: 0, height: 0 };
    Ne({
      left: Math.max(Je, Math.min((ye - ke.width) / 2, ye - ke.width - Je)),
      top: Math.max(de.top + Je, Math.min(de.top + (de.height - ke.height) / 2, de.bottom - ke.height - Je))
    });
  }, []), ct = N(0), mt = te(() => {
    const A = Date.now();
    A - ct.current < 300 ? (ct.current = 0, Et()) : ct.current = A;
  }, [Et]), vt = Ae !== null, qt = vt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", xn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, wn = {
    ...vt ? { left: Ae.left, top: Ae.top } : {},
    width: `min(100%, calc(100dvw - ${Je * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...Ke ? {} : { maxHeight: `calc(100dvh - ${Je * 2}px)` }
  }, je = te((A) => {
    if (A.key !== "Enter" || A.shiftKey || A.metaKey || A.ctrlKey || A.altKey) return;
    const de = A.target, ye = k.current;
    if (!(!!de.closest("[data-modal-close]") || !!ye && ye.contains(de) && !!de.closest('button, a, [role="button"]')) && de.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ye) return;
    const ke = Array.from(ye.querySelectorAll("button[data-modal-confirm]")), Pe = ke.length > 0 ? ke : Array.from(ye.querySelectorAll("button")), qe = Pe[Pe.length - 1];
    !qe || qe.disabled || (A.preventDefault(), qe.click());
  }, []);
  return /* @__PURE__ */ f(bo, { theme: b, children: /* @__PURE__ */ f(zn.Root, { open: n, onOpenChange: (A) => {
    A || Ot();
  }, children: /* @__PURE__ */ M(zn.Portal, { container: Fe ?? void 0, children: [
    /* @__PURE__ */ f(
      zn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${Xe ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (A) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (A.preventDefault(), d && Ot());
        }
      }
    ),
    /* @__PURE__ */ M(
      zn.Content,
      {
        ref: xe,
        "aria-modal": "true",
        onCloseAutoFocus: It,
        onKeyDown: je,
        onInteractOutside: (A) => {
          d || A.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": v,
        "data-accent": C,
        "data-surface": x,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${qt} ${xn}`,
        style: { touchAction: "manipulation", colorScheme: v, ...Object.keys(wn).length > 0 ? wn : {} },
        children: [
          u ? /* @__PURE__ */ M(
            "div",
            {
              style: Z,
              className: `flex items-center justify-between ${Le ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (A) => {
                q || J(A);
              },
              onPointerMove: Ce,
              onPointerUp: Oe,
              onClick: mt,
              children: [
                /* @__PURE__ */ f(zn.Title, { style: ce, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ f(
                  Zo,
                  {
                    iconSize: le,
                    boxSize: oe,
                    marginY: $,
                    marginRight: he
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ M(
            "div",
            {
              style: U,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Le ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (A) => {
                q || J(A);
              },
              onPointerMove: Ce,
              onPointerUp: Oe,
              onClick: mt,
              children: [
                /* @__PURE__ */ M("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ f("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ f(zn.Title, { style: ge, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ M("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ M("button", { onClick: l, style: pe, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ f(Rr, { style: { width: X, height: X } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ f(
                    Zo,
                    {
                      iconSize: re,
                      boxSize: oe,
                      marginY: D,
                      marginRight: K
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ f("div", { ref: T, "data-testid": "modal-body", style: u ? P : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ f("div", { ref: k, style: u ? Te : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ f("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function Ru({ children: n }) {
  const e = tt(), t = Y(20, 24, e), r = Y(8, 12, e);
  return /* @__PURE__ */ f("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Iu = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Du = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, $u = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function Sr({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...i
}) {
  const o = En({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ f(
    "button",
    {
      type: r,
      style: o,
      className: `${Iu} ${n === "hero" ? Du[e] : $u[n]} ${t}`,
      ...i
    }
  );
}
function Fn(n = "md") {
  const e = Ge && rl() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function Ll(n = "md") {
  return n === "sm" ? En({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : En({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const zl = fn(null);
function Pm() {
  const n = dn(zl);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Om({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ne(null), [s, l] = ne(!1), a = N(null), u = tt(), c = Y(16, 20, u), d = Y(12, 14, u), h = Ll(), p = N(i);
  p.current = i;
  const m = te(() => {
    const T = p.current;
    T && (T.kind === "confirm" ? T.resolve(!1) : T.kind === "prompt" ? T.resolve(null) : T.resolve());
  }, []), g = te((T) => {
    if (T.suppressKey) {
      const k = localStorage.getItem(T.suppressKey);
      if (k && Date.now() < parseInt(k, 10))
        return Promise.resolve(!0);
    }
    return new Promise((k) => {
      m(), l(!1), o({ kind: "confirm", options: T, resolve: k });
    });
  }, [m]), b = te((T) => new Promise((k) => {
    m(), o({ kind: "prompt", options: T, resolve: k });
  }), [m]), v = te((T) => new Promise((k) => {
    m(), o({ kind: "alert", options: T, resolve: k });
  }), [m]);
  fe(() => {
    if (i) {
      const T = setTimeout(() => {
        var k;
        return (k = a.current) == null ? void 0 : k.focus();
      }, 50);
      return () => clearTimeout(T);
    }
  }, [i]);
  const x = te(() => {
    var T, k;
    if (i) {
      if (i.kind === "confirm") {
        const I = i.options;
        I.suppressKey && s && localStorage.setItem(I.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((k = (T = a.current) == null ? void 0 : T.value) == null ? void 0 : k.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), C = i !== null;
  fe(() => {
    if (!C) return;
    const T = (k) => {
      k.key !== "Enter" || k.shiftKey || k.metaKey || k.ctrlKey || k.altKey || (k.preventDefault(), k.stopImmediatePropagation(), !an(k) && x());
    };
    return document.addEventListener("keydown", T, !0), () => document.removeEventListener("keydown", T, !0);
  }, [C, x]);
  const S = te(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ M(zl.Provider, { value: { confirm: g, prompt: b, alert: v }, children: [
    n,
    C && /* @__PURE__ */ f(
      $l,
      {
        open: !0,
        onClose: S,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ M(st, { children: [
          i.kind !== "alert" && /* @__PURE__ */ f(Sr, { variant: "ghost", onClick: S, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ f(Sr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ f(
            Sr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ f(Sr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ M("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ f("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ f(
            Sl,
            {
              block: !0,
              checked: s,
              onChange: l,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (i == null ? void 0 : i.kind) === "prompt" && /* @__PURE__ */ f(
            "input",
            {
              ref: a,
              type: "text",
              defaultValue: i.options.defaultValue || "",
              placeholder: i.options.placeholder,
              style: h,
              className: "w-full ui-input"
            }
          )
        ] })
      }
    )
  ] });
}
const Lu = 500, zu = 250, Pu = 5, Xt = 88, ts = 4;
function Ou(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Fu({ x: n, y: e, ms: t }) {
  const r = N(null), i = mr();
  return fe(() => {
    r.current && Ou(r.current, t);
  }, [t]), Ti(
    /* @__PURE__ */ f(
      "div",
      {
        style: {
          position: "fixed",
          left: n - Xt / 2,
          top: e - Xt / 2,
          width: Xt,
          height: Xt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ M("svg", { ref: r, width: Xt, height: Xt, viewBox: `0 0 ${Xt} ${Xt}`, children: [
          /* @__PURE__ */ f(
            "circle",
            {
              cx: Xt / 2,
              cy: Xt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: ts + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ f(
            "circle",
            {
              cx: Xt / 2,
              cy: Xt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: ts,
              strokeLinecap: "round",
              style: { transform: "rotate(-90deg)", transformOrigin: "center" }
            }
          )
        ] })
      }
    ),
    i ?? document.body
  );
}
function Fm() {
  return { "data-no-longpress": "true" };
}
function Bu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Bm({
  children: n,
  showRing: e = !0,
  longPressMs: t = Lu,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = ne(null), a = ho(), u = N(null), c = N(null), d = N({ x: 0, y: 0, target: null }), h = N(!1), p = Math.min(zu, t * 0.5), m = N(i);
  m.current = i;
  const g = N(o);
  return g.current = o, fe(() => {
    if (!Ge || !a) return;
    const b = (S) => {
      if (!Qi(S.pointerType) || S.button !== 0) return;
      const T = S.target;
      if (!T.closest(r) || (m.current ? !m.current(T) : Bu(T))) return;
      const k = S.clientX, I = S.clientY;
      d.current = { x: k, y: I, target: S.target }, h.current = !0, e && (c.current = setTimeout(() => l({ x: k, y: I }), p)), u.current = setTimeout(() => {
        if (!h.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const B = d.current.target;
        if (!B) return;
        const w = g.current;
        if (w) {
          w(B, k, I);
          return;
        }
        const O = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: k,
          clientY: I,
          button: 2,
          view: window
        });
        B.dispatchEvent(O);
      }, t);
    }, v = (S) => {
      if (!h.current || u.current === null) return;
      const T = S.clientX - d.current.x, k = S.clientY - d.current.y;
      Math.sqrt(T * T + k * k) > Pu && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    }, x = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null);
    }, C = (S) => {
      Qi(S.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", b), a.addEventListener("pointermove", v), a.addEventListener("pointerup", x), a.addEventListener("pointercancel", x), a.addEventListener("pointerleave", C), () => {
      a.removeEventListener("pointerdown", b), a.removeEventListener("pointermove", v), a.removeEventListener("pointerup", x), a == null || a.removeEventListener("pointercancel", x), a == null || a.removeEventListener("pointerleave", C), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, p, r]), /* @__PURE__ */ M(st, { children: [
    n,
    e && s && /* @__PURE__ */ f(Fu, { x: s.x, y: s.y, ms: t - p })
  ] });
}
function _m() {
  const n = Qc();
  return Xc ? n === null || Qi(n) : !1;
}
const _u = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Hu = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Ku = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Hm({
  active: n = !1,
  warn: e = !1,
  style: t,
  className: r = "",
  type: i = "button",
  children: o,
  ...s
}) {
  return /* @__PURE__ */ f(
    "button",
    {
      type: i,
      className: `fixed z-[100] flex cursor-pointer items-center justify-center ${r}`,
      style: {
        width: 48,
        height: 48,
        borderRadius: 24,
        touchAction: "manipulation",
        backdropFilter: "blur(8px)",
        ...e ? Ku : n ? Hu : _u,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const ar = 1900, cr = 2100;
function pi(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Cn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Tr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > pi(t, r) ? null : { year: t, month: r, day: i };
}
function Pl(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < ar && (i = ar, o = 0), i > cr && (i = cr, o = 11), { year: i, month: o };
}
function Un(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < ar || r.year > cr ? null : r;
}
function ns(n, e) {
  const t = Pl(n.year, n.month, e);
  if (t.year < ar || t.year > cr) return null;
  const r = Math.min(n.day, pi(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function ju(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Wu(n, e, t = {}) {
  const r = Tr(n);
  if (!r) return n;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = Un(r, -1);
      break;
    case "ArrowRight":
      i = Un(r, 1);
      break;
    case "ArrowUp":
      i = Un(r, -7);
      break;
    case "ArrowDown":
      i = Un(r, 7);
      break;
    case "Home":
      i = Un(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = Un(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = ns(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = ns(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Cn(i.year, i.month, i.day) : n;
}
const qu = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Ol(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, qu);
}
function Vu(n, e) {
  const t = Tr(n);
  return t ? Ol(t.year, t.month, t.day, e) : n;
}
function kr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Yu(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Uu(n, e, t, r = {}) {
  const i = Ol(n, e, t, r.locale);
  return r.today ? `${i}, ${Yu(r.locale)}` : i;
}
const Ju = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Gu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Km({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = _t(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const q = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(q.getTime()) ? a : q;
  })(), c = Cn(a.getFullYear(), a.getMonth(), a.getDate()), [d, h] = ne(u.getFullYear()), [p, m] = ne(u.getMonth()), [g, b] = ne("days"), [v, x] = ne(null), [C, S] = ne(() => Cn(u.getFullYear(), u.getMonth(), u.getDate())), T = N(/* @__PURE__ */ new Map()), k = N(/* @__PURE__ */ new Map()), I = N(/* @__PURE__ */ new Map()), B = N(null), w = N(null), O = N(null), R = We(() => new Set(n), [n]), _ = (q) => {
    R.has(q) ? e(n.filter((ee) => ee !== q)) : e([...n, q]);
  }, V = (q) => {
    const ee = n.indexOf(q);
    O.current = { index: Math.max(ee, 0), removedKey: q }, _(q);
  }, W = We(() => {
    const q = pi(d, p), ee = new Date(d, p, 1).getDay(), Ke = [];
    for (let Ee = 0; Ee < ee; Ee++) Ke.push({ key: `pad-${Ee}`, day: 0, empty: !0 });
    for (let Ee = 1; Ee <= q; Ee++) Ke.push({ key: Cn(d, p, Ee), day: Ee, empty: !1 });
    return Ke;
  }, [d, p]), re = `${d}-${String(p + 1).padStart(2, "0")}-`, le = (q) => q.startsWith(re), oe = n.find(le), D = le(C) ? C : le(c) ? c : oe ?? Cn(d, p, 1), $ = (q) => {
    const ee = T.current.get(q);
    return ee ? (ee.focus(), !0) : !1;
  };
  fe(() => {
    if (g !== "days") return;
    const q = B.current;
    if (!q) return;
    const ee = T.current.get(q);
    ee && (B.current = null, ee.focus());
  }, [g, d, p, W]), fe(() => {
    if (g !== "months") return;
    const q = w.current;
    if (q == null) return;
    const ee = k.current.get(q);
    ee && (w.current = null, ee.focus());
  }, [g, d, p]), fe(() => {
    const q = O.current;
    if (!q || n.includes(q.removedKey)) return;
    O.current = null;
    const ee = n[Math.min(q.index, n.length - 1)], Ke = ee != null ? I.current.get(ee) : void 0;
    if (Ke) {
      Ke.focus();
      return;
    }
    if (g === "days") {
      const Ee = le(q.removedKey) ? q.removedKey : D;
      Ee !== C && S(Ee);
      const kt = T.current.get(Ee);
      kt && kt.focus();
    } else {
      const Ee = k.current.get(p);
      Ee && Ee.focus();
    }
  }, [n, g, d, p, C, D]);
  const K = (q) => h((ee) => Math.max(ar, Math.min(cr, ee + q))), he = (q) => {
    const ee = Pl(d, p, q);
    if (ee.year === d && ee.month === p) return;
    const Ke = Tr(D), Ee = Math.min((Ke == null ? void 0 : Ke.day) ?? 1, pi(ee.year, ee.month));
    h(ee.year), m(ee.month), S(Cn(ee.year, ee.month, Ee));
  }, E = () => {
    if (v === null) return;
    const q = parseInt(v, 10);
    !isNaN(q) && q >= ar && q <= cr && h(q), x(null);
  }, X = () => {
    w.current = p, b("months");
  }, L = (q) => {
    m(q), b("days");
    const ee = `${d}-${String(q + 1).padStart(2, "0")}-`;
    let Ee = n.find((kt) => kt.startsWith(ee)) ?? (d === a.getFullYear() && q === a.getMonth() ? c : Cn(d, q, 1));
    Tr(Ee) || (Ee = Cn(d, q, 1)), S(Ee), B.current = Ee;
  }, ie = () => {
    h(a.getFullYear()), m(a.getMonth()), b("days"), S(c), B.current = c;
  }, U = (q) => {
    const ee = Tr(q);
    ee && (S(q), ee.year !== d || ee.month !== p ? (B.current = q, h(ee.year), m(ee.month)) : $(q));
  }, ge = (q, ee) => {
    if (q.altKey || q.ctrlKey || q.metaKey || !ju(q.key)) return;
    q.preventDefault();
    const Ke = Wu(ee, q.key, { shiftKey: q.shiftKey });
    Ke !== ee && U(Ke);
  }, Z = (q) => n.some((ee) => ee.startsWith(`${d}-${String(q + 1).padStart(2, "0")}`)), ce = tt(), P = Y(4, 8, ce), Te = Y(16, 20, ce), pe = Y(10, 11, ce), Ie = Y(6, 8, ce), Be = Y(12, 14, ce), $e = Y(6, 10, ce), xe = Y(12, 14, ce), Fe = Y(8, 12, ce), H = Y(10, 12, ce), F = Y(6, 10, ce), Se = Y(2, 6, ce), ue = Y(64, 80, ce), Ae = { padding: P }, Ne = { width: Te, height: Te }, we = { fontSize: pe, paddingTop: Ie, paddingBottom: Ie }, nt = { fontSize: Be, paddingTop: $e, paddingBottom: $e }, Ue = { fontSize: xe, paddingTop: Fe, paddingBottom: Fe }, _e = { fontSize: H, padding: `${Se}px ${F}px` }, pt = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", lt = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ M("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ M("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? K(-1) : he(-1),
          style: Ae,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ f(Ys, { style: Ne })
        }
      ),
      g === "days" ? /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: X,
          "aria-label": `${kr(d, p)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: kr(d, p)
        }
      ) : /* @__PURE__ */ f(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: v ?? String(d),
          onChange: (q) => x(q.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (q) => q.target.select(),
          onBlur: E,
          onKeyDown: (q) => {
            q.key === "Enter" && (q.preventDefault(), E()), q.key === "Escape" && x(null);
          },
          style: { width: ue },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? K(1) : he(1),
          style: Ae,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ f(ai, { style: Ne })
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: kr(d, p) }),
    g === "months" ? /* @__PURE__ */ M("div", { children: [
      /* @__PURE__ */ f("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Gu.map((q, ee) => /* @__PURE__ */ M(
        "button",
        {
          ref: (Ke) => {
            Ke ? k.current.set(ee, Ke) : k.current.delete(ee);
          },
          type: "button",
          onClick: () => L(ee),
          "aria-label": kr(d, ee),
          "aria-current": ee === p ? "true" : void 0,
          style: Ue,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${ee === p ? pt : lt}`,
          children: [
            q,
            Z(ee) && /* @__PURE__ */ f("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${ee === p ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        q
      )) }),
      /* @__PURE__ */ f("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: ie,
          style: { paddingTop: $e, paddingBottom: $e, fontSize: Be },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ M(
      "div",
      {
        role: "group",
        "aria-label": kr(d, p),
        className: "grid grid-cols-7 text-center",
        children: [
          Ju.map((q) => /* @__PURE__ */ f("div", { "aria-hidden": "true", style: we, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: q }, q)),
          W.map((q) => q.empty ? /* @__PURE__ */ f("div", {}, q.key) : /* @__PURE__ */ f(
            "button",
            {
              ref: (ee) => {
                ee ? T.current.set(q.key, ee) : T.current.delete(q.key);
              },
              type: "button",
              onClick: () => _(q.key),
              onFocus: () => S(q.key),
              onKeyDown: (ee) => ge(ee, q.key),
              tabIndex: q.key === D ? 0 : -1,
              "aria-pressed": R.has(q.key),
              "aria-current": q.key === c ? "date" : void 0,
              "aria-label": Uu(d, p, q.day, { today: q.key === c }),
              style: nt,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${R.has(q.key) ? pt : lt}`,
              children: q.day
            },
            q.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ M("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ M("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ f("div", { className: "flex flex-wrap gap-1", children: n.map((q) => {
        const ee = /* @__PURE__ */ new Date(q + "T00:00:00"), Ke = ee.getFullYear() === a.getFullYear() ? ee.toLocaleString("default", { month: "short", day: "numeric" }) : ee.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ M(
          "button",
          {
            ref: (Ee) => {
              Ee ? I.current.set(q, Ee) : I.current.delete(q);
            },
            type: "button",
            onClick: () => V(q),
            "aria-label": `Remove ${Ke} — ${Vu(q)}`,
            style: _e,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              Ke,
              /* @__PURE__ */ f("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          q
        );
      }) })
    ] })
  ] });
}
function jm({
  items: n,
  selected: e,
  onToggle: t,
  title: r,
  onToggleAll: i,
  allSelected: o = !1,
  toggleAllLabel: s,
  emptyHint: l = "Nothing here",
  maxHeight: a,
  disabled: u = !1,
  checkPosition: c = "leading",
  theme: d,
  className: h = ""
}) {
  const p = (S) => e instanceof Set ? e.has(S) : e.includes(S), m = tt(), g = Y(12, 16, m), b = Y(8, 12, m), v = Y(12, 14, m), x = Y(16, 20, m), C = r != null || i != null;
  return /* @__PURE__ */ M("div", { className: h, ...d ? { "data-theme": d } : {}, children: [
    C && /* @__PURE__ */ M("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ f("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ f("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ M(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((S) => {
            const T = p(S.id), k = /* @__PURE__ */ f(vo, { checked: T, size: x });
            return /* @__PURE__ */ M(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(S.id),
                "aria-pressed": T,
                className: `ui-checklist-item ${T ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${b}px ${g}px`, fontSize: v },
                ...S.dataProps,
                children: [
                  c === "leading" && k,
                  S.leading != null && /* @__PURE__ */ f("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ f("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ f("span", { className: "ui-checklist-secondary", children: S.secondary }),
                  c === "trailing" && /* @__PURE__ */ f("span", { className: "ml-auto flex shrink-0", children: k })
                ]
              },
              S.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ f("div", { className: "ui-checklist-empty", children: l })
        ]
      }
    )
  ] });
}
function Wm({
  items: n,
  value: e,
  onChange: t,
  title: r,
  "aria-label": i,
  "aria-labelledby": o,
  emptyHint: s = "Nothing here",
  maxHeight: l,
  compact: a = !1,
  disabled: u = !1,
  theme: c,
  className: d = ""
}) {
  const h = tt(), p = a ? 10 : Y(12, 16, h), m = a ? 6 : Y(8, 12, h), g = a ? 12 : Y(12, 14, h), b = a ? 14 : Y(16, 20, h), v = sr(), x = sr(), C = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ M("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ f("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ f("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ M(
      "div",
      {
        role: "radiogroup",
        "aria-label": C ? void 0 : i,
        "aria-labelledby": C,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((S) => {
            const T = e === S.id;
            return /* @__PURE__ */ M(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${T ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${p}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ f(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: v,
                      value: String(S.id),
                      checked: T,
                      disabled: u,
                      onChange: () => t(S.id)
                    }
                  ),
                  /* @__PURE__ */ f("span", { className: "ui-radio-circle", style: { width: b, height: b }, "aria-hidden": !0, children: T && /* @__PURE__ */ f("span", { className: "ui-radio-dot" }) }),
                  S.leading != null && /* @__PURE__ */ f("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ f("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ f("span", { className: "ui-checklist-secondary", children: S.secondary })
                ]
              },
              S.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ f("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const qm = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Fr(), { refs: l, floatingStyles: a } = bc({
    placement: r,
    strategy: "fixed",
    // transform: false — positioning via left/top so the panel never becomes
    // a containing block for `position: fixed` descendants (e.g. the token
    // autocomplete popover inside the block editor), which would double-offset
    // them and clip them against the window.
    transform: !1,
    middleware: [
      // Clip the anchor rect to the viewport FIRST so every subsequent
      // middleware (offset/flip/shift) positions against the visible part.
      {
        name: "visibleAnchor",
        fn: (u) => {
          var x;
          if (i !== "visible") return {};
          const c = (x = u.elements.floating.ownerDocument) == null ? void 0 : x.defaultView;
          if (!c) return {};
          const d = u.rects.reference, h = Math.max(d.x, 0), p = Math.max(d.y, 0), m = Math.min(d.x + d.width, c.innerWidth), g = Math.min(d.y + d.height, c.innerHeight);
          if (m <= h || g <= p) return {};
          const b = r === "left" ? m - (d.x + d.width) : r === "right" ? h - d.x : 0, v = r === "top" ? p - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: u.x + b, y: u.y + v };
        }
      },
      el(o),
      tl({ padding: 8 }),
      nl({ padding: 8 }),
      // Final hard clamp into the viewport. Floating UI's shift measures the
      // panel's *current* DOM rect (one update behind), so a large scroll jump
      // can leave it off-screen next to a scrolled-out reference — this clamp
      // uses the freshly computed coords + measured size and always wins.
      {
        name: "viewportClamp",
        fn: (u) => {
          var g;
          const c = (g = u.elements.floating.ownerDocument) == null ? void 0 : g.defaultView;
          if (!c) return {};
          const d = u.rects.floating.width, h = u.rects.floating.height, p = Math.max(8, Math.min(u.x, c.innerWidth - d - 8)), m = Math.max(8, Math.min(u.y, c.innerHeight - h - 8));
          return { x: p, y: m };
        }
      }
    ],
    whileElementsMounted: vc
  });
  return et(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ M(st, { children: [
    !t && /* @__PURE__ */ f("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Ti(
      /* @__PURE__ */ f(
        "div",
        {
          ref: l.setFloating,
          className: `ui-chrome ${n}`,
          style: a,
          onMouseDown: (u) => u.stopPropagation(),
          onClick: (u) => u.stopPropagation(),
          onDragStart: (u) => u.preventDefault(),
          children: e
        }
      ),
      s.document.body
    )
  ] });
}, Xu = 100;
let er = null;
function Qu(n) {
  er && er !== n && er(), er = n;
}
function rs(n) {
  er === n && (er = null);
}
function Zu(n, e) {
  if (!e || !ot.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const Gn = ({ content: n, children: e }) => {
  const t = _t(), r = tt(), i = Y(10, 12, r), o = Y(6, 6, r), s = Y(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = mr(), u = Fr(), c = sr(), [d, h] = ne(!1), [p, m] = ne({ x: 0, y: 0 }), [g, b] = ne(!1), v = N(null), x = N(null), C = N(null), S = N(!1), T = N(!1);
  fe(() => {
    b(!0);
  }, []);
  const k = () => {
    if (!v.current) return;
    const le = v.current.getBoundingClientRect();
    m({ x: le.left + le.width / 2, y: le.top });
  }, I = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, B = N(null);
  B.current || (B.current = () => {
    I(), S.current = !1, T.current = !1, h(!1), rs(B.current);
  });
  const w = B.current, O = () => {
    I(), k(), h(!0), Qu(w);
  }, R = () => {
    I(), C.current = setTimeout(() => {
      C.current = null, !S.current && !T.current && w();
    }, Xu);
  };
  fe(() => () => {
    C.current && clearTimeout(C.current), rs(w);
  }, [w]), fe(() => (d && u && (k(), u.addEventListener("scroll", k, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", k, !0)), [d]), fe(() => {
    var D;
    if (!d) return;
    const le = ((D = v.current) == null ? void 0 : D.ownerDocument) ?? document, oe = ($) => {
      var he, E;
      const K = $.target;
      K && ((he = v.current) != null && he.contains(K) || (E = x.current) != null && E.contains(K) || w());
    };
    return le.addEventListener("pointerdown", oe, !0), () => le.removeEventListener("pointerdown", oe, !0);
  }, [d, w]);
  const _ = Zu(e, n), V = ot.isValidElement(e) ? e.props : null, W = n && Object.keys(_).length === 0 && !(V != null && V["aria-describedby"]) ? { "aria-describedby": c } : {}, re = ot.isValidElement(e) ? ot.cloneElement(e, { ..._, ...W }) : e;
  return /* @__PURE__ */ M(
    "div",
    {
      ref: v,
      className: "inline-flex",
      onMouseEnter: () => {
        S.current = !0, O();
      },
      onMouseLeave: () => {
        S.current = !1, T.current = !1, R();
      },
      onFocusCapture: (le) => {
        le.target !== le.currentTarget && (T.current = !0, O());
      },
      onBlurCapture: (le) => {
        le.relatedTarget && le.currentTarget.contains(le.relatedTarget) || (T.current = !1, R());
      },
      onKeyDown: (le) => {
        le.key !== "Escape" || le.defaultPrevented || w();
      },
      children: [
        re,
        g && Ti(
          /* @__PURE__ */ M(
            "div",
            {
              ref: x,
              id: c,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...l, left: p.x, top: p.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((le, oe) => /* @__PURE__ */ f("div", { className: oe > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: le }, oe)),
                /* @__PURE__ */ f("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, ed = 250;
function td(n, e, t) {
  const [r, i] = ot.useState(null), [o, s] = ot.useState(!1), l = ot.useRef(null), a = ot.useRef(t);
  a.current = t;
  const u = ot.useCallback(() => {
    var h;
    const d = (h = e.current) == null ? void 0 : h[a.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  ot.useLayoutEffect(() => {
    u();
  }, [t, u]), ot.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const h = () => {
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), ed), u();
    }, p = new ResizeObserver(h);
    p.observe(d);
    for (const m of e.current ?? []) m && p.observe(m);
    return () => {
      p.disconnect(), l.current && (clearTimeout(l.current), l.current = null);
    };
  }, [n, e, u]);
  const c = ot.useMemo(
    () => {
      var d;
      return typeof window < "u" && !!((d = window.matchMedia) != null && d.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: c || o ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function Ii() {
  const n = tt(), e = Ge, t = e ? Y(28, 40, n) : 28, r = e ? Y(28, 40, n) : 28, i = e ? Y(10, 14, n) : 10, o = e ? Y(10, 14, n) : 10, s = e ? Y(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const Vm = Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", nd = Ge ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Ur = Ge ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", rd = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Ym = Ge ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Um = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Jm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", id = Ge ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Gm = Ge ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Fl = Ge ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", od = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", sd = Ge ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Jr = ({ onClick: n, disabled: e, title: t, className: r = nd, children: i }) => {
  const o = Ii();
  return /* @__PURE__ */ f(Gn, { content: t, children: /* @__PURE__ */ f("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Gr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Xm = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: h }) => {
  const p = _t(), m = a ?? lu(p), g = a === "blue" || a === "emerald" ? a : (p == null ? void 0 : p.accent) ?? "zinc", b = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, v = Ii(), x = tt(), C = s && !Ge ? 24 : v.control.height, S = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), T = Ge ? S : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, k = (R) => i ? i(R) : n === R, I = ot.useRef(null), B = ot.useRef([]), w = Math.max(0, e.findIndex((R) => k(R.v))), O = td(I, B, w);
  return l === "track" ? /* @__PURE__ */ M(
    "div",
    {
      ref: I,
      role: u ? "tablist" : "group",
      "aria-label": h,
      ...b,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Ge ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Gr.wrap}`,
      children: [
        O.style && /* @__PURE__ */ f(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Gr.pill} ${O.motionClass}`,
            style: { ...O.style, top: 2, bottom: 2 }
          }
        ),
        e.map((R, _) => {
          const V = k(R.v), W = c && !!R.icon;
          return /* @__PURE__ */ f(
            "button",
            {
              ref: (re) => {
                B.current[_] = re;
              },
              ...R.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(R.v),
              title: R.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? V : void 0,
              "aria-pressed": u ? void 0 : V,
              "aria-label": R.ariaLabel ?? (R.l ? void 0 : R.title),
              style: T,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${W ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${V ? Gr.active : Gr.idle}`,
              children: /* @__PURE__ */ f(
                Cl,
                {
                  icon: R.icon,
                  collapse: W,
                  iconWithLabel: d,
                  active: V,
                  gap: Y(6, 8, x),
                  children: R.l
                }
              )
            },
            R.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ M("div", { ref: I, ...b, className: `relative ${od} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      O.style && /* @__PURE__ */ f(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${O.motionClass}`,
          style: { ...O.style, top: 0, bottom: 0 }
        }
      ),
      e.map((R, _) => {
        const V = k(R.v);
        return /* @__PURE__ */ M(
          "button",
          {
            ref: (W) => {
              B.current[_] = W;
            },
            ...R.dataProps,
            disabled: r,
            onClick: () => t(R.v),
            title: R.title,
            style: { ...v.control, height: C },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${V ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${R.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              R.icon,
              R.l
            ]
          },
          R.v
        );
      })
    ] })
  );
}, Qm = ({ children: n }) => /* @__PURE__ */ M("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ f("span", { className: Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ f("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), ld = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", ad = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Zm = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ M("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ f("span", { className: t ? ld : ad, children: n }),
  e
] }), eg = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ M("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ f("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), tg = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ M("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ f(Jr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Ur, children: /* @__PURE__ */ f(Us, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f(Jr, { onClick: () => r(1), disabled: n, title: "Move down", className: Ur, children: /* @__PURE__ */ f(Js, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f(Jr, { onClick: e, disabled: n, title: "Duplicate", className: Ur, children: /* @__PURE__ */ f(Vs, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f("div", { className: Fl }),
    /* @__PURE__ */ f(Jr, { onClick: t, disabled: n, title: "Delete", className: `${Ur} ${rd}`, children: /* @__PURE__ */ f(li, { className: "w-2.5 h-2.5" }) })
  ] })
);
var is = Object.defineProperty, cd = (n, e) => {
  let t = {};
  for (var r in n) is(t, r, {
    get: n[r],
    enumerable: !0
  });
  return is(t, Symbol.toStringTag, { value: "Module" }), t;
};
function $t(n) {
  this.content = n;
}
$t.prototype = {
  constructor: $t,
  find: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      if (this.content[e] === n) return e;
    return -1;
  },
  // :: (string) → ?any
  // Retrieve the value stored under `key`, or return undefined when
  // no such key exists.
  get: function(n) {
    var e = this.find(n);
    return e == -1 ? void 0 : this.content[e + 1];
  },
  // :: (string, any, ?string) → OrderedMap
  // Create a new map by replacing the value of `key` with a new
  // value, or adding a binding to the end of the map. If `newKey` is
  // given, the key of the binding will be replaced with that key.
  update: function(n, e, t) {
    var r = t && t != n ? this.remove(t) : this, i = r.find(n), o = r.content.slice();
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new $t(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new $t(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new $t([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new $t(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new $t(i);
  },
  // :: ((key: string, value: any))
  // Call the given function for each key/value pair in the map, in
  // order.
  forEach: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      n(this.content[e], this.content[e + 1]);
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by prepending the keys in this map that don't
  // appear in `map` before the keys in `map`.
  prepend: function(n) {
    return n = $t.from(n), n.size ? new $t(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = $t.from(n), n.size ? new $t(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = $t.from(n);
    for (var t = 0; t < n.content.length; t += 2)
      e = e.remove(n.content[t]);
    return e;
  },
  // :: () → Object
  // Turn ordered map into a plain object.
  toObject: function() {
    var n = {};
    return this.forEach(function(e, t) {
      n[e] = t;
    }), n;
  },
  // :: number
  // The amount of keys in this map.
  get size() {
    return this.content.length >> 1;
  }
};
$t.from = function(n) {
  if (n instanceof $t) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new $t(e);
};
function Bl(n, e, t) {
  for (let r = 0; ; r++) {
    if (r == n.childCount || r == e.childCount)
      return n.childCount == e.childCount ? null : t;
    let i = n.child(r), o = e.child(r);
    if (i == o) {
      t += i.nodeSize;
      continue;
    }
    if (!i.sameMarkup(o))
      return t;
    if (i.isText && i.text != o.text) {
      let s = i.text, l = o.text, a = 0;
      for (; s[a] == l[a]; a++)
        t++;
      return a && a < s.length && a < l.length && Kl(s.charCodeAt(a - 1)) && Hl(s.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = Bl(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function _l(n, e, t, r) {
  for (let i = n.childCount, o = e.childCount; ; ) {
    if (i == 0 || o == 0)
      return i == o ? null : { a: t, b: r };
    let s = n.child(--i), l = e.child(--o), a = s.nodeSize;
    if (s == l) {
      t -= a, r -= a;
      continue;
    }
    if (!s.sameMarkup(l))
      return { a: t, b: r };
    if (s.isText && s.text != l.text) {
      let u = s.text, c = l.text, d = u.length, h = c.length;
      for (; d > 0 && h > 0 && u[d - 1] == c[h - 1]; )
        d--, h--, t--, r--;
      return d && h && d < u.length && Kl(u.charCodeAt(d - 1)) && Hl(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = _l(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function Hl(n) {
  return n >= 56320 && n < 57344;
}
function Kl(n) {
  return n >= 55296 && n < 56320;
}
class Q {
  /**
  @internal
  */
  constructor(e, t) {
    if (this.content = e, this.size = t || 0, t == null)
      for (let r = 0; r < e.length; r++)
        this.size += e[r].nodeSize;
  }
  /**
  Invoke a callback for all descendant nodes between the given two
  positions (relative to start of this fragment). Doesn't descend
  into a node when the callback returns `false`.
  */
  nodesBetween(e, t, r, i = 0, o) {
    for (let s = 0, l = 0; l < t; s++) {
      let a = this.content[s], u = l + a.nodeSize;
      if (u > e && r(a, i + l, o || null, s) !== !1 && a.content.size) {
        let c = l + 1;
        a.nodesBetween(Math.max(0, e - c), Math.min(a.content.size, t - c), r, i + c);
      }
      l = u;
    }
  }
  /**
  Call the given callback for every descendant node. `pos` will be
  relative to the start of the fragment. The callback may return
  `false` to prevent traversal of a given node's children.
  */
  descendants(e) {
    this.nodesBetween(0, this.size, e);
  }
  /**
  Extract the text between `from` and `to`. See the same method on
  [`Node`](https://prosemirror.net/docs/ref/#model.Node.textBetween).
  */
  textBetween(e, t, r, i) {
    let o = "", s = !0;
    return this.nodesBetween(e, t, (l, a) => {
      let u = l.isText ? l.text.slice(Math.max(e, a) - a, t - a) : l.isLeaf ? i ? typeof i == "function" ? i(l) : i : l.type.spec.leafText ? l.type.spec.leafText(l) : "" : "";
      l.isBlock && (l.isLeaf && u || l.isTextblock) && r && (s ? s = !1 : o += r), o += u;
    }, 0), o;
  }
  /**
  Create a new fragment containing the combined content of this
  fragment and the other.
  */
  append(e) {
    if (!e.size)
      return this;
    if (!this.size)
      return e;
    let t = this.lastChild, r = e.firstChild, i = this.content.slice(), o = 0;
    for (t.isText && t.sameMarkup(r) && (i[i.length - 1] = t.withText(t.text + r.text), o = 1); o < e.content.length; o++)
      i.push(e.content[o]);
    return new Q(i, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, t = this.size) {
    if (e == 0 && t == this.size)
      return this;
    let r = [], i = 0;
    if (t > e)
      for (let o = 0, s = 0; s < t; o++) {
        let l = this.content[o], a = s + l.nodeSize;
        a > e && ((s < e || a > t) && (l.isText ? l = l.cut(Math.max(0, e - s), Math.min(l.text.length, t - s)) : l = l.cut(Math.max(0, e - s - 1), Math.min(l.content.size, t - s - 1))), r.push(l), i += l.nodeSize), s = a;
      }
    return new Q(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? Q.empty : e == 0 && t == this.content.length ? this : new Q(this.content.slice(e, t));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(e, t) {
    let r = this.content[e];
    if (r == t)
      return this;
    let i = this.content.slice(), o = this.size + t.nodeSize - r.nodeSize;
    return i[e] = t, new Q(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new Q([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new Q(this.content.concat(e), this.size + e.nodeSize);
  }
  /**
  Compare this fragment to another one.
  */
  eq(e) {
    if (this.content.length != e.content.length)
      return !1;
    for (let t = 0; t < this.content.length; t++)
      if (!this.content[t].eq(e.content[t]))
        return !1;
    return !0;
  }
  /**
  The first child of the fragment, or `null` if it is empty.
  */
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  /**
  The last child of the fragment, or `null` if it is empty.
  */
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  /**
  The number of child nodes in this fragment.
  */
  get childCount() {
    return this.content.length;
  }
  /**
  Get the child node at the given index. Raise an error when the
  index is out of range.
  */
  child(e) {
    let t = this.content[e];
    if (!t)
      throw new RangeError("Index " + e + " out of range for " + this);
    return t;
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content[e] || null;
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    for (let t = 0, r = 0; t < this.content.length; t++) {
      let i = this.content[t];
      e(i, r, t), r += i.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, t = 0) {
    return Bl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return _l(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Xr(0, e);
    if (e == this.size)
      return Xr(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Xr(t + 1, o) : Xr(t, r);
      r = o;
    }
  }
  /**
  Return a debugging string that describes this fragment.
  */
  toString() {
    return "<" + this.toStringInner() + ">";
  }
  /**
  @internal
  */
  toStringInner() {
    return this.content.join(", ");
  }
  /**
  Create a JSON-serializeable representation of this fragment.
  */
  toJSON() {
    return this.content.length ? this.content.map((e) => e.toJSON()) : null;
  }
  /**
  Deserialize a fragment from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      return Q.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return Q.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return Q.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new Q(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return Q.empty;
    if (e instanceof Q)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new Q([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
Q.empty = new Q([], 0);
const Ki = { index: 0, offset: 0 };
function Xr(n, e) {
  return Ki.index = n, Ki.offset = e, Ki;
}
function mi(n, e) {
  if (n === e)
    return !0;
  if (!(n && typeof n == "object") || !(e && typeof e == "object"))
    return !1;
  let t = Array.isArray(n);
  if (Array.isArray(e) != t)
    return !1;
  if (t) {
    if (n.length != e.length)
      return !1;
    for (let r = 0; r < n.length; r++)
      if (!mi(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !mi(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let dt = class to {
  /**
  @internal
  */
  constructor(e, t) {
    this.type = e, this.attrs = t;
  }
  /**
  Given a set of marks, create a new set which contains this one as
  well, in the right position. If this mark is already in the set,
  the set itself is returned. If any marks that are set to be
  [exclusive](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) with this mark are present,
  those are replaced by this one.
  */
  addToSet(e) {
    let t, r = !1;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      if (this.eq(o))
        return e;
      if (this.type.excludes(o.type))
        t || (t = e.slice(0, i));
      else {
        if (o.type.excludes(this.type))
          return e;
        !r && o.type.rank > this.type.rank && (t || (t = e.slice(0, i)), t.push(this), r = !0), t && t.push(o);
      }
    }
    return t || (t = e.slice()), r || t.push(this), t;
  }
  /**
  Remove this mark from the given set, returning a new set. If this
  mark is not in the set, the set itself is returned.
  */
  removeFromSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return e.slice(0, t).concat(e.slice(t + 1));
    return e;
  }
  /**
  Test whether this mark is in the given set of marks.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return !0;
    return !1;
  }
  /**
  Test whether this mark has the same type and attributes as
  another mark.
  */
  eq(e) {
    return this == e || this.type == e.type && mi(this.attrs, e.attrs);
  }
  /**
  Convert this mark to a JSON-serializeable representation.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  /**
  Deserialize a mark from JSON.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Mark.fromJSON");
    let r = e.marks[t.type];
    if (!r)
      throw new RangeError(`There is no mark type ${t.type} in this schema`);
    return r.create(t.attrs);
  }
  /**
  Test whether two sets of marks are identical.
  */
  static sameSet(e, t) {
    if (e == t)
      return !0;
    if (e.length != t.length)
      return !1;
    for (let r = 0; r < e.length; r++)
      if (!e[r].eq(t[r]))
        return !1;
    return !0;
  }
  /**
  Create a properly sorted mark set from null, a single mark, or an
  unsorted array of marks.
  */
  static setFrom(e) {
    if (!e || Array.isArray(e) && e.length == 0)
      return to.none;
    if (e instanceof to)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
dt.none = [];
class Dr extends Error {
}
class be {
  /**
  Create a slice. When specifying a non-zero open depth, you must
  make sure that there are nodes of at least that depth at the
  appropriate side of the fragment—i.e. if the fragment is an
  empty paragraph node, `openStart` and `openEnd` can't be greater
  than 1.
  
  It is not necessary for the content of open nodes to conform to
  the schema's content constraints, though it should be a valid
  start/end/middle for such a node, depending on which sides are
  open.
  */
  constructor(e, t, r) {
    this.content = e, this.openStart = t, this.openEnd = r;
  }
  /**
  The size this slice would add when inserted into a document.
  */
  get size() {
    return this.content.size - this.openStart - this.openEnd;
  }
  /**
  @internal
  */
  insertAt(e, t) {
    let r = Wl(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new be(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new be(jl(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
  }
  /**
  Tests whether this slice is equal to another slice.
  */
  eq(e) {
    return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
  }
  /**
  @internal
  */
  toString() {
    return this.content + "(" + this.openStart + "," + this.openEnd + ")";
  }
  /**
  Convert a slice to a JSON-serializable representation.
  */
  toJSON() {
    if (!this.content.size)
      return null;
    let e = { content: this.content.toJSON() };
    return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e;
  }
  /**
  Deserialize a slice from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      return be.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new be(Q.fromJSON(e, t.content), r, i);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, t = !0) {
    let r = 0, i = 0;
    for (let o = e.firstChild; o && !o.isLeaf && (t || !o.type.spec.isolating); o = o.firstChild)
      r++;
    for (let o = e.lastChild; o && !o.isLeaf && (t || !o.type.spec.isolating); o = o.lastChild)
      i++;
    return new be(e, r, i);
  }
}
be.empty = new be(Q.empty, 0, 0);
function jl(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: l } = n.findIndex(t);
  if (i == e || o.isText) {
    if (l != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(jl(o.content, e - i - 1, t - i - 1)));
}
function Wl(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), a = n.maybeChild(s);
  if (l == e || a.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = Wl(a.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(s, a.copy(u));
}
function ud(n, e, t) {
  if (t.openStart > n.depth)
    throw new Dr("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Dr("Inconsistent open depths");
  return ql(n, e, t, 0);
}
function ql(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = ql(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, l = s.content;
      return _n(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = dd(t, n);
      return _n(o, Yl(n, s, l, e, r));
    }
  else return _n(o, gi(n, e, r));
}
function Vl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Dr("Cannot join " + e.type.name + " onto " + n.type.name);
}
function no(n, e, t) {
  let r = n.node(t);
  return Vl(r, e.node(t)), r;
}
function Bn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Er(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (Bn(n.nodeAfter, r), o++));
  for (let l = o; l < s; l++)
    Bn(i.child(l), r);
  e && e.depth == t && e.textOffset && Bn(e.nodeBefore, r);
}
function _n(n, e) {
  if (!n.type.validContent(e))
    throw new Dr("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Yl(n, e, t, r, i) {
  let o = n.depth > i && no(n, e, i + 1), s = r.depth > i && no(t, r, i + 1), l = [];
  return Er(null, n, i, l), o && s && e.index(i) == t.index(i) ? (Vl(o, s), Bn(_n(o, Yl(n, e, t, r, i + 1)), l)) : (o && Bn(_n(o, gi(n, e, i + 1)), l), Er(e, t, i, l), s && Bn(_n(s, gi(t, r, i + 1)), l)), Er(r, null, i, l), new Q(l);
}
function gi(n, e, t) {
  let r = [];
  if (Er(null, n, t, r), n.depth > t) {
    let i = no(n, e, t + 1);
    Bn(_n(i, gi(n, e, t + 1)), r);
  }
  return Er(e, null, t, r), new Q(r);
}
function dd(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(Q.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class $r {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.pos = e, this.path = t, this.parentOffset = r, this.depth = t.length / 3 - 1;
  }
  /**
  @internal
  */
  resolveDepth(e) {
    return e == null ? this.depth : e < 0 ? this.depth + e : e;
  }
  /**
  The parent node that the position points into. Note that even if
  a position points into a text node, that node is not considered
  the parent—text nodes are ‘flat’ in this model, and have no content.
  */
  get parent() {
    return this.node(this.depth);
  }
  /**
  The root node in which the position was resolved.
  */
  get doc() {
    return this.node(0);
  }
  /**
  The ancestor node at the given level. `p.node(p.depth)` is the
  same as `p.parent`.
  */
  node(e) {
    return this.path[this.resolveDepth(e) * 3];
  }
  /**
  The index into the ancestor at the given level. If this points
  at the 3rd node in the 2nd paragraph on the top level, for
  example, `p.index(0)` is 1 and `p.index(1)` is 2.
  */
  index(e) {
    return this.path[this.resolveDepth(e) * 3 + 1];
  }
  /**
  The index pointing after this position into the ancestor at the
  given level.
  */
  indexAfter(e) {
    return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1);
  }
  /**
  The (absolute) position at the start of the node at the given
  level.
  */
  start(e) {
    return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1;
  }
  /**
  The (absolute) position at the end of the node at the given
  level.
  */
  end(e) {
    return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size;
  }
  /**
  The (absolute) position directly before the wrapping node at the
  given level, or, when `depth` is `this.depth + 1`, the original
  position.
  */
  before(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position before the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
  }
  /**
  The (absolute) position directly after the wrapping node at the
  given level, or the original position when `depth` is `this.depth + 1`.
  */
  after(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position after the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
  }
  /**
  When this position points into a text node, this returns the
  distance between the position and the start of the text node.
  Will be zero for positions that point between nodes.
  */
  get textOffset() {
    return this.pos - this.path[this.path.length - 1];
  }
  /**
  Get the node directly after the position, if any. If the position
  points into a text node, only the part of that node after the
  position is returned.
  */
  get nodeAfter() {
    let e = this.parent, t = this.index(this.depth);
    if (t == e.childCount)
      return null;
    let r = this.pos - this.path[this.path.length - 1], i = e.child(t);
    return r ? e.child(t).cut(r) : i;
  }
  /**
  Get the node directly before the position, if any. If the
  position points into a text node, only the part of that node
  before the position is returned.
  */
  get nodeBefore() {
    let e = this.index(this.depth), t = this.pos - this.path[this.path.length - 1];
    return t ? this.parent.child(e).cut(0, t) : e == 0 ? null : this.parent.child(e - 1);
  }
  /**
  Get the position at the given index in the parent node at the
  given depth (which defaults to `this.depth`).
  */
  posAtIndex(e, t) {
    t = this.resolveDepth(t);
    let r = this.path[t * 3], i = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
    for (let o = 0; o < e; o++)
      i += r.child(o).nodeSize;
    return i;
  }
  /**
  Get the marks at this position, factoring in the surrounding
  marks' [`inclusive`](https://prosemirror.net/docs/ref/#model.MarkSpec.inclusive) property. If the
  position is at the start of a non-empty node, the marks of the
  node after it (if any) are returned.
  */
  marks() {
    let e = this.parent, t = this.index();
    if (e.content.size == 0)
      return dt.none;
    if (this.textOffset)
      return e.child(t).marks;
    let r = e.maybeChild(t - 1), i = e.maybeChild(t);
    if (!r) {
      let l = r;
      r = i, i = l;
    }
    let o = r.marks;
    for (var s = 0; s < o.length; s++)
      o[s].type.spec.inclusive === !1 && (!i || !o[s].isInSet(i.marks)) && (o = o[s--].removeFromSet(o));
    return o;
  }
  /**
  Get the marks after the current position, if any, except those
  that are non-inclusive and not present at position `$end`. This
  is mostly useful for getting the set of marks to preserve after a
  deletion. Will return `null` if this position is at the end of
  its parent node or its parent node isn't a textblock (in which
  case no marks should be preserved).
  */
  marksAcross(e) {
    let t = this.parent.maybeChild(this.index());
    if (!t || !t.isInline)
      return null;
    let r = t.marks, i = e.parent.maybeChild(e.index());
    for (var o = 0; o < r.length; o++)
      r[o].type.spec.inclusive === !1 && (!i || !r[o].isInSet(i.marks)) && (r = r[o--].removeFromSet(r));
    return r;
  }
  /**
  The depth up to which this position and the given (non-resolved)
  position share the same parent nodes.
  */
  sharedDepth(e) {
    for (let t = this.depth; t > 0; t--)
      if (this.start(t) <= e && this.end(t) >= e)
        return t;
    return 0;
  }
  /**
  Returns a range based on the place where this position and the
  given position diverge around block content. If both point into
  the same textblock, for example, a range around that textblock
  will be returned. If they point into different blocks, the range
  around those blocks in their shared ancestor is returned. You can
  pass in an optional predicate that will be called with a parent
  node to see if a range into that parent is acceptable.
  */
  blockRange(e = this, t) {
    if (e.pos < this.pos)
      return e.blockRange(this);
    for (let r = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); r >= 0; r--)
      if (e.pos <= this.end(r) && (!t || t(this.node(r))))
        return new yi(this, e, r);
    return null;
  }
  /**
  Query whether the given position shares the same parent node.
  */
  sameParent(e) {
    return this.pos - this.parentOffset == e.pos - e.parentOffset;
  }
  /**
  Return the greater of this and the given position.
  */
  max(e) {
    return e.pos > this.pos ? e : this;
  }
  /**
  Return the smaller of this and the given position.
  */
  min(e) {
    return e.pos < this.pos ? e : this;
  }
  /**
  @internal
  */
  toString() {
    let e = "";
    for (let t = 1; t <= this.depth; t++)
      e += (e ? "/" : "") + this.node(t).type.name + "_" + this.index(t - 1);
    return e + ":" + this.parentOffset;
  }
  /**
  @internal
  */
  static resolve(e, t) {
    if (!(t >= 0 && t <= e.content.size))
      throw new RangeError("Position " + t + " out of range");
    let r = [], i = 0, o = t;
    for (let s = e; ; ) {
      let { index: l, offset: a } = s.content.findIndex(o), u = o - a;
      if (r.push(s, l, i + a), !u || (s = s.child(l), s.isText))
        break;
      o = u - 1, i += a + 1;
    }
    return new $r(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = ss.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      ss.set(e, r = new fd());
    let i = r.elts[r.i] = $r.resolve(e, t);
    return r.i = (r.i + 1) % hd, i;
  }
}
class fd {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const hd = 12, ss = /* @__PURE__ */ new WeakMap();
class yi {
  /**
  Construct a node range. `$from` and `$to` should point into the
  same node until at least the given `depth`, since a node range
  denotes an adjacent set of nodes in a single parent node.
  */
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.depth = r;
  }
  /**
  The position at the start of the range.
  */
  get start() {
    return this.$from.before(this.depth + 1);
  }
  /**
  The position at the end of the range.
  */
  get end() {
    return this.$to.after(this.depth + 1);
  }
  /**
  The parent node that the range points into.
  */
  get parent() {
    return this.$from.node(this.depth);
  }
  /**
  The start index of the range in the parent node.
  */
  get startIndex() {
    return this.$from.index(this.depth);
  }
  /**
  The end index of the range in the parent node.
  */
  get endIndex() {
    return this.$to.indexAfter(this.depth);
  }
}
const pd = /* @__PURE__ */ Object.create(null);
let rr = class ro {
  /**
  @internal
  */
  constructor(e, t, r, i = dt.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || Q.empty;
  }
  /**
  The array of this node's child nodes.
  */
  get children() {
    return this.content.content;
  }
  /**
  The size of this node, as defined by the integer-based [indexing
  scheme](https://prosemirror.net/docs/guide/#doc.indexing). For text nodes, this is the
  amount of characters. For other leaf nodes, it is one. For
  non-leaf nodes, it is the size of the content plus two (the
  start and end token).
  */
  get nodeSize() {
    return this.isLeaf ? 1 : 2 + this.content.size;
  }
  /**
  The number of children that the node has.
  */
  get childCount() {
    return this.content.childCount;
  }
  /**
  Get the child node at the given index. Raises an error when the
  index is out of range.
  */
  child(e) {
    return this.content.child(e);
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content.maybeChild(e);
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    this.content.forEach(e);
  }
  /**
  Invoke a callback for all descendant nodes recursively overlapping
  the given two positions that are relative to start of this
  node's content. This includes all ancestors of the nodes
  containing the two positions. The callback is invoked with the
  node, its position relative to the original node (method receiver),
  its parent node, and its child index. When the callback returns
  false for a given node, that node's children will not be
  recursed over. The last parameter can be used to specify a
  starting position to count from.
  */
  nodesBetween(e, t, r, i = 0) {
    this.content.nodesBetween(e, t, r, i, this);
  }
  /**
  Call the given callback for every descendant node. Doesn't
  descend into a node when the callback returns `false`.
  */
  descendants(e) {
    this.nodesBetween(0, this.content.size, e);
  }
  /**
  Concatenates all the text nodes found in this fragment and its
  children.
  */
  get textContent() {
    return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
  }
  /**
  Get all text between positions `from` and `to`. When
  `blockSeparator` is given, it will be inserted to separate text
  from different block nodes. If `leafText` is given, it'll be
  inserted for every non-text leaf node encountered, otherwise
  [`leafText`](https://prosemirror.net/docs/ref/#model.NodeSpec.leafText) will be used.
  */
  textBetween(e, t, r, i) {
    return this.content.textBetween(e, t, r, i);
  }
  /**
  Returns this node's first child, or `null` if there are no
  children.
  */
  get firstChild() {
    return this.content.firstChild;
  }
  /**
  Returns this node's last child, or `null` if there are no
  children.
  */
  get lastChild() {
    return this.content.lastChild;
  }
  /**
  Test whether two nodes represent the same piece of document.
  */
  eq(e) {
    return this == e || this.sameMarkup(e) && this.content.eq(e.content);
  }
  /**
  Compare the markup (type, attributes, and marks) of this node to
  those of another. Returns `true` if both have the same markup.
  */
  sameMarkup(e) {
    return this.hasMarkup(e.type, e.attrs, e.marks);
  }
  /**
  Check whether this node's markup correspond to the given type,
  attributes, and marks.
  */
  hasMarkup(e, t, r) {
    return this.type == e && mi(this.attrs, t || e.defaultAttrs || pd) && dt.sameSet(this.marks, r || dt.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new ro(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new ro(this.type, this.attrs, this.content, e);
  }
  /**
  Create a copy of this node with only the content between the
  given positions. If `to` is not given, it defaults to the end of
  the node.
  */
  cut(e, t = this.content.size) {
    return e == 0 && t == this.content.size ? this : this.copy(this.content.cut(e, t));
  }
  /**
  Cut out the part of the document between the given positions, and
  return it as a `Slice` object.
  */
  slice(e, t = this.content.size, r = !1) {
    if (e == t)
      return be.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
    return new be(u, i.depth - s, o.depth - s);
  }
  /**
  Replace the part of the document between the given positions with
  the given slice. The slice must 'fit', meaning its open sides
  must be able to connect to the surrounding content, and its
  content nodes must be valid children for the node they are placed
  into. If any of this is violated, an error of type
  [`ReplaceError`](https://prosemirror.net/docs/ref/#model.ReplaceError) is thrown.
  */
  replace(e, t, r) {
    return ud(this.resolve(e), this.resolve(t), r);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let t = this; ; ) {
      let { index: r, offset: i } = t.content.findIndex(e);
      if (t = t.maybeChild(r), !t)
        return null;
      if (i == e || t.isText)
        return t;
      e -= i + 1;
    }
  }
  /**
  Find the (direct) child node after the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childAfter(e) {
    let { index: t, offset: r } = this.content.findIndex(e);
    return { node: this.content.maybeChild(t), index: t, offset: r };
  }
  /**
  Find the (direct) child node before the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childBefore(e) {
    if (e == 0)
      return { node: null, index: 0, offset: 0 };
    let { index: t, offset: r } = this.content.findIndex(e);
    if (r < e)
      return { node: this.content.child(t), index: t, offset: r };
    let i = this.content.child(t - 1);
    return { node: i, index: t - 1, offset: r - i.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return $r.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return $r.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, t, r) {
    let i = !1;
    return t > e && this.nodesBetween(e, t, (o) => (r.isInSet(o.marks) && (i = !0), !i)), i;
  }
  /**
  True when this is a block (non-inline node)
  */
  get isBlock() {
    return this.type.isBlock;
  }
  /**
  True when this is a textblock node, a block node with inline
  content.
  */
  get isTextblock() {
    return this.type.isTextblock;
  }
  /**
  True when this node allows inline content.
  */
  get inlineContent() {
    return this.type.inlineContent;
  }
  /**
  True when this is an inline node (a text node or a node that can
  appear among text).
  */
  get isInline() {
    return this.type.isInline;
  }
  /**
  True when this is a text node.
  */
  get isText() {
    return this.type.isText;
  }
  /**
  True when this is a leaf node.
  */
  get isLeaf() {
    return this.type.isLeaf;
  }
  /**
  True when this is an atom, i.e. when it does not have directly
  editable content. This is usually the same as `isLeaf`, but can
  be configured with the [`atom` property](https://prosemirror.net/docs/ref/#model.NodeSpec.atom)
  on a node's spec (typically used when the node is displayed as
  an uneditable [node view](https://prosemirror.net/docs/ref/#view.NodeView)).
  */
  get isAtom() {
    return this.type.isAtom;
  }
  /**
  Return a string representation of this node for debugging
  purposes.
  */
  toString() {
    if (this.type.spec.toDebugString)
      return this.type.spec.toDebugString(this);
    let e = this.type.name;
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Ul(this.marks, e);
  }
  /**
  Get the content match in this node at the given index.
  */
  contentMatchAt(e) {
    let t = this.type.contentMatch.matchFragment(this.content, 0, e);
    if (!t)
      throw new Error("Called contentMatchAt on a node with invalid content");
    return t;
  }
  /**
  Test whether replacing the range between `from` and `to` (by
  child index) with the given replacement fragment (which defaults
  to the empty fragment) would leave the node's content valid. You
  can optionally pass `start` and `end` indices into the
  replacement fragment.
  */
  canReplace(e, t, r = Q.empty, i = 0, o = r.childCount) {
    let s = this.contentMatchAt(e).matchFragment(r, i, o), l = s && s.matchFragment(this.content, t);
    if (!l || !l.validEnd)
      return !1;
    for (let a = i; a < o; a++)
      if (!this.type.allowsMarks(r.child(a).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(e, t, r, i) {
    if (i && !this.type.allowsMarks(i))
      return !1;
    let o = this.contentMatchAt(e).matchType(r), s = o && o.matchFragment(this.content, t);
    return s ? s.validEnd : !1;
  }
  /**
  Test whether the given node's content could be appended to this
  node. If that node is empty, this will only return true if there
  is at least one node type that can appear in both nodes (to avoid
  merging completely incompatible nodes).
  */
  canAppend(e) {
    return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
  }
  /**
  Check whether this node and its descendants conform to the
  schema, and raise an exception when they do not.
  */
  check() {
    this.type.checkContent(this.content), ls(this.type.attrs, this.attrs, "node", this.type.name);
    let e = dt.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      ls(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!dt.sameSet(e, this.marks))
      throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((t) => t.type.name)}`);
    this.content.forEach((t) => t.check());
  }
  /**
  Return a JSON-serializeable representation of this node.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((t) => t.toJSON())), e;
  }
  /**
  Deserialize a node from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Node.fromJSON");
    let r;
    if (t.marks) {
      if (!Array.isArray(t.marks))
        throw new RangeError("Invalid mark data for Node.fromJSON");
      r = t.marks.map(e.markFromJSON);
    }
    if (t.type == "text") {
      if (typeof t.text != "string")
        throw new RangeError("Invalid text node in JSON");
      return e.text(t.text, r);
    }
    let i = Q.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
rr.prototype.text = void 0;
class bi extends rr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Ul(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(e, t) {
    return this.text.slice(e, t);
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(e) {
    return e == this.marks ? this : new bi(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new bi(this.type, this.attrs, e, this.marks);
  }
  cut(e = 0, t = this.text.length) {
    return e == 0 && t == this.text.length ? this : this.withText(this.text.slice(e, t));
  }
  eq(e) {
    return this.sameMarkup(e) && this.text == e.text;
  }
  toJSON() {
    let e = super.toJSON();
    return e.text = this.text, e;
  }
}
function Ul(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function ls(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class Hn {
  /**
  @internal
  */
  constructor(e) {
    this.validEnd = e, this.next = [], this.wrapCache = [];
  }
  /**
  @internal
  */
  static parse(e, t) {
    let r = new md(e, t);
    if (r.next == null)
      return Hn.empty;
    let i = Jl(r);
    r.next && r.err("Unexpected trailing text");
    let o = kd(wd(i));
    return Sd(o, r), o;
  }
  /**
  Match a node type, returning a match after that node if
  successful.
  */
  matchType(e) {
    for (let t = 0; t < this.next.length; t++)
      if (this.next[t].type == e)
        return this.next[t].next;
    return null;
  }
  /**
  Try to match a fragment. Returns the resulting match when
  successful.
  */
  matchFragment(e, t = 0, r = e.childCount) {
    let i = this;
    for (let o = t; i && o < r; o++)
      i = i.matchType(e.child(o).type);
    return i;
  }
  /**
  @internal
  */
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  /**
  Get the first matching node type at this match position that can
  be generated.
  */
  get defaultType() {
    for (let e = 0; e < this.next.length; e++) {
      let { type: t } = this.next[e];
      if (!(t.isText || t.hasRequiredAttrs()))
        return t;
    }
    return null;
  }
  /**
  @internal
  */
  compatible(e) {
    for (let t = 0; t < this.next.length; t++)
      for (let r = 0; r < e.next.length; r++)
        if (this.next[t].type == e.next[r].type)
          return !0;
    return !1;
  }
  /**
  Try to match the given fragment, and if that fails, see if it can
  be made to match by inserting nodes in front of it. When
  successful, return a fragment of inserted nodes (which may be
  empty if nothing had to be inserted). When `toEnd` is true, only
  return a fragment if the resulting match goes to the end of the
  content expression.
  */
  fillBefore(e, t = !1, r = 0) {
    let i = [this];
    function o(s, l) {
      let a = s.matchFragment(e, r);
      if (a && (!t || a.validEnd))
        return Q.from(l.map((u) => u.createAndFill()));
      for (let u = 0; u < s.next.length; u++) {
        let { type: c, next: d } = s.next[u];
        if (!(c.isText || c.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let h = o(d, l.concat(c));
          if (h)
            return h;
        }
      }
      return null;
    }
    return o(this, []);
  }
  /**
  Find a set of wrapping node types that would allow a node of the
  given type to appear at this position. The result may be empty
  (when it fits directly) and will be null when no such wrapping
  exists.
  */
  findWrapping(e) {
    for (let r = 0; r < this.wrapCache.length; r += 2)
      if (this.wrapCache[r] == e)
        return this.wrapCache[r + 1];
    let t = this.computeWrapping(e);
    return this.wrapCache.push(e, t), t;
  }
  /**
  @internal
  */
  computeWrapping(e) {
    let t = /* @__PURE__ */ Object.create(null), r = [{ match: this, type: null, via: null }];
    for (; r.length; ) {
      let i = r.shift(), o = i.match;
      if (o.matchType(e)) {
        let s = [];
        for (let l = i; l.type; l = l.via)
          s.push(l.type);
        return s.reverse();
      }
      for (let s = 0; s < o.next.length; s++) {
        let { type: l, next: a } = o.next[s];
        !l.isLeaf && !l.hasRequiredAttrs() && !(l.name in t) && (!i.type || a.validEnd) && (r.push({ match: l.contentMatch, type: l, via: i }), t[l.name] = !0);
      }
    }
    return null;
  }
  /**
  The number of outgoing edges this node has in the finite
  automaton that describes the content expression.
  */
  get edgeCount() {
    return this.next.length;
  }
  /**
  Get the _n_​th outgoing edge from this node in the finite
  automaton that describes the content expression.
  */
  edge(e) {
    if (e >= this.next.length)
      throw new RangeError(`There's no ${e}th edge in this content match`);
    return this.next[e];
  }
  /**
  @internal
  */
  toString() {
    let e = [];
    function t(r) {
      e.push(r);
      for (let i = 0; i < r.next.length; i++)
        e.indexOf(r.next[i].next) == -1 && t(r.next[i].next);
    }
    return t(this), e.map((r, i) => {
      let o = i + (r.validEnd ? "*" : " ") + " ";
      for (let s = 0; s < r.next.length; s++)
        o += (s ? ", " : "") + r.next[s].type.name + "->" + e.indexOf(r.next[s].next);
      return o;
    }).join(`
`);
  }
}
Hn.empty = new Hn(!0);
class md {
  constructor(e, t) {
    this.string = e, this.nodeTypes = t, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
  }
  get next() {
    return this.tokens[this.pos];
  }
  eat(e) {
    return this.next == e && (this.pos++ || !0);
  }
  err(e) {
    throw new SyntaxError(e + " (in content expression '" + this.string + "')");
  }
}
function Jl(n) {
  let e = [];
  do
    e.push(gd(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function gd(n) {
  let e = [];
  do
    e.push(yd(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function yd(n) {
  let e = xd(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = bd(n, e);
    else
      break;
  return e;
}
function as(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function bd(n, e) {
  let t = as(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = as(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function vd(n, e) {
  let t = n.nodeTypes, r = t[e];
  if (r)
    return [r];
  let i = [];
  for (let o in t) {
    let s = t[o];
    s.isInGroup(e) && i.push(s);
  }
  return i.length == 0 && n.err("No node type or group '" + e + "' found"), i;
}
function xd(n) {
  if (n.eat("(")) {
    let e = Jl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = vd(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function wd(n) {
  let e = [[]];
  return i(o(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function r(s, l, a) {
    let u = { term: a, to: l };
    return e[s].push(u), u;
  }
  function i(s, l) {
    s.forEach((a) => a.to = l);
  }
  function o(s, l) {
    if (s.type == "choice")
      return s.exprs.reduce((a, u) => a.concat(o(u, l)), []);
    if (s.type == "seq")
      for (let a = 0; ; a++) {
        let u = o(s.exprs[a], l);
        if (a == s.exprs.length - 1)
          return u;
        i(u, l = t());
      }
    else if (s.type == "star") {
      let a = t();
      return r(l, a), i(o(s.expr, a), a), [r(a)];
    } else if (s.type == "plus") {
      let a = t();
      return i(o(s.expr, l), a), i(o(s.expr, a), a), [r(a)];
    } else {
      if (s.type == "opt")
        return [r(l)].concat(o(s.expr, l));
      if (s.type == "range") {
        let a = l;
        for (let u = 0; u < s.min; u++) {
          let c = t();
          i(o(s.expr, a), c), a = c;
        }
        if (s.max == -1)
          i(o(s.expr, a), a);
        else
          for (let u = s.min; u < s.max; u++) {
            let c = t();
            r(a, c), i(o(s.expr, a), c), a = c;
          }
        return [r(a)];
      } else {
        if (s.type == "name")
          return [r(l, void 0, s.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function Gl(n, e) {
  return e - n;
}
function cs(n, e) {
  let t = [];
  return r(e), t.sort(Gl);
  function r(i) {
    let o = n[i];
    if (o.length == 1 && !o[0].term)
      return r(o[0].to);
    t.push(i);
    for (let s = 0; s < o.length; s++) {
      let { term: l, to: a } = o[s];
      !l && t.indexOf(a) == -1 && r(a);
    }
  }
}
function kd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(cs(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        cs(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new Hn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(Gl);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function Sd(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: u } = i.next[l];
      s.push(a.name), o && !(a.isText || a.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Xl(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Ql(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let r in n) {
    let i = n[r], o = e && e[r];
    if (o === void 0)
      if (i.hasDefault)
        o = i.default;
      else
        throw new RangeError("No value supplied for attribute " + r);
    else i.validate && i.validate(o);
    t[r] = o;
  }
  return t;
}
function Zl(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new Nd(n, r, e[r]);
  return t;
}
class vi {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Zl(e, r.attrs), this.defaultAttrs = Xl(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
  }
  /**
  True if this is an inline type.
  */
  get isInline() {
    return !this.isBlock;
  }
  /**
  True if this is a textblock type, a block that contains inline
  content.
  */
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  /**
  True for node types that allow no content.
  */
  get isLeaf() {
    return this.contentMatch == Hn.empty;
  }
  /**
  True when this node is an atom, i.e. when it does not have
  directly editable content.
  */
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  /**
  Return true when this node type is part of the given
  [group](https://prosemirror.net/docs/ref/#model.NodeSpec.group).
  */
  isInGroup(e) {
    return this.groups.indexOf(e) > -1;
  }
  /**
  The node type's [whitespace](https://prosemirror.net/docs/ref/#model.NodeSpec.whitespace) option.
  */
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
  }
  /**
  Tells you whether this node type has any required attributes.
  */
  hasRequiredAttrs() {
    for (let e in this.attrs)
      if (this.attrs[e].isRequired)
        return !0;
    return !1;
  }
  /**
  Indicates whether this node allows some of the same content as
  the given node type.
  */
  compatibleContent(e) {
    return this == e || this.contentMatch.compatible(e.contentMatch);
  }
  /**
  @internal
  */
  computeAttrs(e) {
    return !e && this.defaultAttrs ? this.defaultAttrs : Ql(this.attrs, e);
  }
  /**
  Create a `Node` of this type. The given attributes are
  checked and defaulted (you can pass `null` to use the type's
  defaults entirely, if no required attributes exist). `content`
  may be a `Fragment`, a node, an array of nodes, or
  `null`. Similarly `marks` may be `null` to default to the empty
  set of marks.
  */
  create(e = null, t, r) {
    if (this.isText)
      throw new Error("NodeType.create can't construct text nodes");
    return new rr(this, this.computeAttrs(e), Q.from(t), dt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = Q.from(t), this.checkContent(t), new rr(this, this.computeAttrs(e), t, dt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but see if it is
  necessary to add nodes to the start or end of the given fragment
  to make it fit the node. If no fitting wrapping can be found,
  return null. Note that, due to the fact that required nodes can
  always be created, this will always succeed if you pass null or
  `Fragment.empty` as content.
  */
  createAndFill(e = null, t, r) {
    if (e = this.computeAttrs(e), t = Q.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(Q.empty, !0);
    return o ? new rr(this, e, t.append(o), dt.setFrom(r)) : null;
  }
  /**
  Returns true if the given fragment is valid content for this node
  type.
  */
  validContent(e) {
    let t = this.contentMatch.matchFragment(e);
    if (!t || !t.validEnd)
      return !1;
    for (let r = 0; r < e.childCount; r++)
      if (!this.allowsMarks(e.child(r).marks))
        return !1;
    return !0;
  }
  /**
  Throws a RangeError if the given fragment is not valid content for this
  node type.
  @internal
  */
  checkContent(e) {
    if (!this.validContent(e))
      throw new RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
  }
  /**
  @internal no longer useful, but called by old prosemirror-view versions
  */
  checkAttrs(e) {
  }
  /**
  Check whether the given mark type is allowed in this node.
  */
  allowsMarkType(e) {
    return this.markSet == null || this.markSet.indexOf(e) > -1;
  }
  /**
  Test whether the given set of marks are allowed in this node.
  */
  allowsMarks(e) {
    if (this.markSet == null)
      return !0;
    for (let t = 0; t < e.length; t++)
      if (!this.allowsMarkType(e[t].type))
        return !1;
    return !0;
  }
  /**
  Removes the marks that are not allowed in this node from the given set.
  */
  allowedMarks(e) {
    if (this.markSet == null)
      return e;
    let t;
    for (let r = 0; r < e.length; r++)
      this.allowsMarkType(e[r].type) ? t && t.push(e[r]) : t || (t = e.slice(0, r));
    return t ? t.length ? t : dt.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new vi(o, t, s));
    let i = t.spec.topNode || "doc";
    if (!r[i])
      throw new RangeError("Schema is missing its top node type ('" + i + "')");
    if (!r.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let o in r.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return r;
  }
}
function Cd(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class Nd {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Cd(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Di {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Zl(e, i.attrs), this.excluded = null;
    let o = Xl(this.attrs);
    this.instance = o ? new dt(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new dt(this, Ql(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Di(o, i++, t, s)), r;
  }
  /**
  When there is a mark of this type in the given set, a new set
  without it is returned. Otherwise, the input set is returned.
  */
  removeFromSet(e) {
    for (var t = 0; t < e.length; t++)
      e[t].type == this && (e = e.slice(0, t).concat(e.slice(t + 1)), t--);
    return e;
  }
  /**
  Tests whether there is a mark of this type in the given set.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (e[t].type == this)
        return e[t];
  }
  /**
  Queries whether a given mark type is
  [excluded](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) by this one.
  */
  excludes(e) {
    return this.excluded.indexOf(e) > -1;
  }
}
class Td {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = $t.from(e.nodes), t.marks = $t.from(e.marks || {}), this.nodes = vi.compile(this.spec.nodes, this), this.marks = Di.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = Hn.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = l == "_" ? null : l ? us(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : us(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => rr.fromJSON(this, i), this.markFromJSON = (i) => dt.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, t = null, r, i) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof vi) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(t, r, i);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, t) {
    let r = this.nodes.text;
    return new bi(r, r.defaultAttrs, e, dt.setFrom(t));
  }
  /**
  Create a mark with the given type and attributes.
  */
  mark(e, t) {
    return typeof e == "string" && (e = this.marks[e]), e.create(t);
  }
  /**
  @internal
  */
  nodeType(e) {
    let t = this.nodes[e];
    if (!t)
      throw new RangeError("Unknown node type: " + e);
    return t;
  }
}
function us(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], o = n.marks[i], s = o;
    if (o)
      t.push(o);
    else
      for (let l in n.marks) {
        let a = n.marks[l];
        (i == "_" || a.spec.group && a.spec.group.split(" ").indexOf(i) > -1) && t.push(s = a);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function Ed(n) {
  return n.tag != null;
}
function Md(n) {
  return n.style != null;
}
class ir {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (Ed(i))
        this.tags.push(i);
      else if (Md(i)) {
        let o = /[^=]*/.exec(i.style)[0];
        r.indexOf(o) < 0 && r.push(o), this.styles.push(i);
      }
    }), this.normalizeLists = !this.tags.some((i) => {
      if (!/^(ul|ol)\b/.test(i.tag) || !i.node)
        return !1;
      let o = e.nodes[i.node];
      return o.contentMatch.matchType(o);
    });
  }
  /**
  Parse a document from the content of a DOM node.
  */
  parse(e, t = {}) {
    let r = new fs(this, t, !1);
    return r.addAll(e, dt.none, t.from, t.to), r.finish();
  }
  /**
  Parses the content of the given DOM node, like
  [`parse`](https://prosemirror.net/docs/ref/#model.DOMParser.parse), and takes the same set of
  options. But unlike that method, which produces a whole node,
  this one returns a slice that is open at the sides, meaning that
  the schema constraints aren't applied to the start of nodes to
  the left of the input and the end of nodes at the end.
  */
  parseSlice(e, t = {}) {
    let r = new fs(this, t, !0);
    return r.addAll(e, dt.none, t.from, t.to), be.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Id(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
        if (o.getAttrs) {
          let s = o.getAttrs(e);
          if (s === !1)
            continue;
          o.attrs = s || void 0;
        }
        return o;
      }
    }
  }
  /**
  @internal
  */
  matchStyle(e, t, r, i) {
    for (let o = i ? this.styles.indexOf(i) + 1 : 0; o < this.styles.length; o++) {
      let s = this.styles[o], l = s.style;
      if (!(l.indexOf(e) != 0 || s.context && !r.matchesContext(s.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      l.length > e.length && (l.charCodeAt(e.length) != 61 || l.slice(e.length + 1) != t))) {
        if (s.getAttrs) {
          let a = s.getAttrs(t);
          if (a === !1)
            continue;
          s.attrs = a || void 0;
        }
        return s;
      }
    }
  }
  /**
  @internal
  */
  static schemaRules(e) {
    let t = [];
    function r(i) {
      let o = i.priority == null ? 50 : i.priority, s = 0;
      for (; s < t.length; s++) {
        let l = t[s];
        if ((l.priority == null ? 50 : l.priority) < o)
          break;
      }
      t.splice(s, 0, i);
    }
    for (let i in e.marks) {
      let o = e.marks[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = hs(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = hs(s)), s.node || s.ignore || s.mark || (s.node = i);
      });
    }
    return t;
  }
  /**
  Construct a DOM parser using the parsing rules listed in a
  schema's [node specs](https://prosemirror.net/docs/ref/#model.NodeSpec.parseDOM), reordered by
  [priority](https://prosemirror.net/docs/ref/#model.GenericParseRule.priority).
  */
  static fromSchema(e) {
    return e.cached.domParser || (e.cached.domParser = new ir(e, ir.schemaRules(e)));
  }
}
const ea = {
  address: !0,
  article: !0,
  aside: !0,
  blockquote: !0,
  body: !0,
  canvas: !0,
  dd: !0,
  div: !0,
  dl: !0,
  fieldset: !0,
  figcaption: !0,
  figure: !0,
  footer: !0,
  form: !0,
  h1: !0,
  h2: !0,
  h3: !0,
  h4: !0,
  h5: !0,
  h6: !0,
  header: !0,
  hgroup: !0,
  hr: !0,
  li: !0,
  noscript: !0,
  ol: !0,
  output: !0,
  p: !0,
  pre: !0,
  section: !0,
  table: !0,
  tfoot: !0,
  ul: !0
}, Ad = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, ta = { ol: !0, ul: !0 }, Lr = 1, io = 2, Mr = 4;
function ds(n, e, t) {
  return e != null ? (e ? Lr : 0) | (e === "full" ? io : 0) : n && n.whitespace == "pre" ? Lr | io : t & ~Mr;
}
class Qr {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = dt.none, this.match = o || (s & Mr ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(Q.from(e));
      if (t)
        this.match = this.type.contentMatch.matchFragment(t);
      else {
        let r = this.type.contentMatch, i;
        return (i = r.findWrapping(e.type)) ? (this.match = r, i) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & Lr)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = Q.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(Q.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !ea.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class fs {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = ds(null, t.preserveWhitespace, 0) | (r ? Mr : 0);
    i ? o = new Qr(i.type, i.attrs, dt.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Qr(null, null, dt.none, !0, null, s) : o = new Qr(e.schema.topNodeType, null, dt.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  // Add a DOM node to the content. Text is inserted as text node,
  // otherwise, the node is passed to `addElement` or, if it has a
  // `style` attribute, `addElementWithStyles`.
  addDOM(e, t) {
    e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
  }
  addTextNode(e, t) {
    let r = e.nodeValue, i = this.top, o = i.options & io ? "full" : this.localPreserveWS || (i.options & Lr) > 0, { schema: s } = this.parser;
    if (o === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (o)
        if (o === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (s.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(s.linebreakReplacement.create())) {
          let l = r.split(/\r?\n|\r/);
          for (let a = 0; a < l.length; a++)
            a && this.insertNode(s.linebreakReplacement.create(), t, !0), l[a] && this.insertNode(s.text(l[a]), t, !/\S/.test(l[a]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let l = i.content[i.content.length - 1], a = e.previousSibling;
        (!l || a && a.nodeName == "BR" || l.isText && /[ \t\r\n\u000c]$/.test(l.text)) && (r = r.slice(1));
      }
      r && this.insertNode(s.text(r), t, !/\S/.test(r)), this.findInText(e);
    } else
      this.findInside(e);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, t, r) {
    let i = this.localPreserveWS, o = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let s = e.nodeName.toLowerCase(), l;
    ta.hasOwnProperty(s) && this.parser.normalizeLists && Rd(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Ad.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (ea.hasOwnProperty(s))
        o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), u = !0, o.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let d = a && a.skip ? t : this.readStyles(e, t);
      d && this.addAll(e, d), u && this.sync(o), this.needsBlock = c;
    } else {
      let u = this.readStyles(e, t);
      u && this.addElementByRule(e, a, u, a.consuming === !1 ? l : void 0);
    }
    this.localPreserveWS = i;
  }
  // Called for leaf DOM nodes that would otherwise be ignored
  leafFallback(e, t) {
    e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), t);
  }
  // Called for ignored nodes
  ignoreFallback(e, t) {
    e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), t, !0);
  }
  // Run any style parser associated with the node's styles. Either
  // return an updated array of marks, or null to indicate some of the
  // styles had a rule with `ignore` set.
  readStyles(e, t) {
    let r = e.style;
    if (r && r.length)
      for (let i = 0; i < this.parser.matchedStyles.length; i++) {
        let o = this.parser.matchedStyles[i], s = r.getPropertyValue(o);
        if (s)
          for (let l = void 0; ; ) {
            let a = this.parser.matchStyle(o, s, this, l);
            if (!a)
              break;
            if (a.ignore)
              return null;
            if (a.clearMark ? t = t.filter((u) => !a.clearMark(u)) : t = t.concat(this.parser.schema.marks[a.mark].create(a.attrs)), a.consuming === !1)
              l = a;
            else
              break;
          }
      }
    return t;
  }
  // Look up a handler for the given node. If none are found, return
  // false. Otherwise, apply it, use its return value to drive the way
  // the node's content is wrapped, and return true.
  addElementByRule(e, t, r, i) {
    let o, s;
    if (t.node)
      if (s = this.parser.schema.nodes[t.node], s.isLeaf)
        this.insertNode(s.create(t.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else {
        let a = this.enter(s, t.attrs || null, r, t.preserveWhitespace);
        a && (o = !0, r = a);
      }
    else {
      let a = this.parser.schema.marks[t.mark];
      r = r.concat(a.create(t.attrs));
    }
    let l = this.top;
    if (s && s.isLeaf)
      this.findInside(e);
    else if (i)
      this.addElement(e, r, i);
    else if (t.getContent)
      this.findInside(e), t.getContent(e, this.parser.schema).forEach((a) => this.insertNode(a, r, !1));
    else {
      let a = e;
      typeof t.contentElement == "string" ? a = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? a = t.contentElement(e) : t.contentElement && (a = t.contentElement), this.findAround(e, a, !0), this.addAll(a, r), this.findAround(e, a, !1);
    }
    o && this.sync(l) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, t, r, i) {
    let o = r || 0;
    for (let s = r ? e.childNodes[r] : e.firstChild, l = i == null ? null : e.childNodes[i]; s != l; s = s.nextSibling, ++o)
      this.findAtPoint(e, o), this.addDOM(s, t);
    this.findAtPoint(e, o);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, t, r) {
    let i, o;
    for (let s = this.open, l = 0; s >= 0; s--) {
      let a = this.nodes[s], u = a.findWrapping(e);
      if (u && (!i || i.length > u.length + l) && (i = u, o = a, !u.length))
        break;
      if (a.solid) {
        if (r)
          break;
        l += 2;
      }
    }
    if (!i)
      return null;
    this.sync(o);
    for (let s = 0; s < i.length; s++)
      t = this.enterInner(i[s], null, t, !1);
    return t;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(e, t, r) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let o = this.textblockFromContext();
      o && (t = this.enterInner(o, null, t));
    }
    let i = this.findPlace(e, t, r);
    if (i) {
      this.closeExtra();
      let o = this.top;
      o.match && (o.match = o.match.matchType(e.type));
      let s = dt.none;
      for (let l of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(l.type) : ps(l.type, e.type)) && (s = l.addToSet(s));
      return o.content.push(e.mark(s)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, t, r, i) {
    let o = this.findPlace(e.create(t), r, !1);
    return o && (o = this.enterInner(e, t, r, !0, i)), o;
  }
  // Open a node of the given type
  enterInner(e, t, r, i = !1, o) {
    this.closeExtra();
    let s = this.top;
    s.match = s.match && s.match.matchType(e);
    let l = ds(e, o, s.options);
    s.options & Mr && s.content.length == 0 && (l |= Mr);
    let a = dt.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : ps(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new Qr(e, t, a, i, null, l)), this.open++, r;
  }
  // Make sure all nodes above this.open are finished and added to
  // their parents
  closeExtra(e = !1) {
    let t = this.nodes.length - 1;
    if (t > this.open) {
      for (; t > this.open; t--)
        this.nodes[t - 1].content.push(this.nodes[t].finish(e));
      this.nodes.length = this.open + 1;
    }
  }
  finish() {
    return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
  }
  sync(e) {
    for (let t = this.open; t >= 0; t--) {
      if (this.nodes[t] == e)
        return this.open = t, !0;
      this.localPreserveWS && (this.nodes[t].options |= Lr);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let t = this.open; t >= 0; t--) {
      let r = this.nodes[t].content;
      for (let i = r.length - 1; i >= 0; i--)
        e += r[i].nodeSize;
      t && e++;
    }
    return e;
  }
  findAtPoint(e, t) {
    if (this.find)
      for (let r = 0; r < this.find.length; r++)
        this.find[r].node == e && this.find[r].offset == t && (this.find[r].pos = this.currentPos);
  }
  findInside(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
  }
  findAround(e, t, r) {
    if (e != t && this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].pos == null && e.nodeType == 1 && e.contains(this.find[i].node) && t.compareDocumentPosition(this.find[i].node) & (r ? 2 : 4) && (this.find[i].pos = this.currentPos);
  }
  findInText(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
  }
  // Determines whether the given context string matches this context.
  matchesContext(e) {
    if (e.indexOf("|") > -1)
      return e.split(/\s*\|\s*/).some(this.matchesContext, this);
    let t = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), o = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), s = (l, a) => {
      for (; l >= 0; l--) {
        let u = t[l];
        if (u == "") {
          if (l == t.length - 1 || l == 0)
            continue;
          for (; a >= o; a--)
            if (s(l - 1, a))
              return !0;
          return !1;
        } else {
          let c = a > 0 || a == 0 && i ? this.nodes[a].type : r && a >= o ? r.node(a - o).type : null;
          if (!c || c.name != u && !c.isInGroup(u))
            return !1;
          a--;
        }
      }
      return !0;
    };
    return s(t.length - 1, this.open);
  }
  textblockFromContext() {
    let e = this.options.context;
    if (e)
      for (let t = e.depth; t >= 0; t--) {
        let r = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
        if (r && r.isTextblock && r.defaultAttrs)
          return r;
      }
    for (let t in this.parser.schema.nodes) {
      let r = this.parser.schema.nodes[t];
      if (r.isTextblock && r.defaultAttrs)
        return r;
    }
  }
}
function Rd(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && ta.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Id(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function hs(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function ps(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let i = t[r];
    if (!i.allowsMarkType(n))
      continue;
    let o = [], s = (l) => {
      o.push(l);
      for (let a = 0; a < l.edgeCount; a++) {
        let { type: u, next: c } = l.edge(a);
        if (u == e || o.indexOf(c) < 0 && s(c))
          return !0;
      }
    };
    if (s(i.contentMatch))
      return !0;
  }
}
const na = 65535, ra = Math.pow(2, 16);
function Dd(n, e) {
  return n + e * ra;
}
function ms(n) {
  return n & na;
}
function $d(n) {
  return (n - (n & na)) / ra;
}
const ia = 1, oa = 2, ii = 4, sa = 8;
class oo {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.pos = e, this.delInfo = t, this.recover = r;
  }
  /**
  Tells you whether the position was deleted, that is, whether the
  step removed the token on the side queried (via the `assoc`)
  argument from the document.
  */
  get deleted() {
    return (this.delInfo & sa) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (ia | ii)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (oa | ii)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & ii) > 0;
  }
}
class Jt {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && Jt.empty)
      return Jt.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = ms(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + $d(e);
  }
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  map(e, t = 1) {
    return this._map(e, t, !0);
  }
  /**
  @internal
  */
  _map(e, t, r) {
    let i = 0, o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? i : 0);
      if (a > e)
        break;
      let u = this.ranges[l + o], c = this.ranges[l + s], d = a + u;
      if (e <= d) {
        let h = u ? e == a ? -1 : e == d ? 1 : t : t, p = a + i + (h < 0 ? 0 : c);
        if (r)
          return p;
        let m = e == (t < 0 ? a : d) ? null : Dd(l / 3, e - a), g = e == a ? oa : e == d ? ia : ii;
        return (t < 0 ? e != a : e != d) && (g |= sa), new oo(p, g, m);
      }
      i += c - u;
    }
    return r ? e + i : new oo(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = ms(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? r : 0);
      if (a > e)
        break;
      let u = this.ranges[l + o], c = a + u;
      if (e <= c && l == i * 3)
        return !0;
      r += this.ranges[l + s] - u;
    }
    return !1;
  }
  /**
  Calls the given function on each of the changed ranges included in
  this map.
  */
  forEach(e) {
    let t = this.inverted ? 2 : 1, r = this.inverted ? 1 : 2;
    for (let i = 0, o = 0; i < this.ranges.length; i += 3) {
      let s = this.ranges[i], l = s - (this.inverted ? o : 0), a = s + (this.inverted ? 0 : o), u = this.ranges[i + t], c = this.ranges[i + r];
      e(l, l + u, a, a + c), o += c - u;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new Jt(this.ranges, !this.inverted);
  }
  /**
  @internal
  */
  toString() {
    return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
  }
  /**
  Create a map that moves all positions by offset `n` (which may be
  negative). This can be useful when applying steps meant for a
  sub-document to a larger document, or vice-versa.
  */
  static offset(e) {
    return e == 0 ? Jt.empty : new Jt(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Jt.empty = new Jt([]);
class xi {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, t, r = 0, i = e ? e.length : 0) {
    this.mirror = t, this.from = r, this.to = i, this._maps = e || [], this.ownData = !(e || t);
  }
  /**
  The step maps in this mapping.
  */
  get maps() {
    return this._maps;
  }
  /**
  Create a mapping that maps only through a part of this one.
  */
  slice(e = 0, t = this.maps.length) {
    return new xi(this._maps, this.mirror, e, t);
  }
  /**
  Add a step map to the end of this mapping. If `mirrors` is
  given, it should be the index of the step map that is the mirror
  image of this one.
  */
  appendMap(e, t) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), t != null && this.setMirror(this._maps.length - 1, t);
  }
  /**
  Add all the step maps in a given mapping to this one (preserving
  mirroring information).
  */
  appendMapping(e) {
    for (let t = 0, r = this._maps.length; t < e._maps.length; t++) {
      let i = e.getMirror(t);
      this.appendMap(e._maps[t], i != null && i < t ? r + i : void 0);
    }
  }
  /**
  Finds the offset of the step map that mirrors the map at the
  given offset, in this mapping (as per the second argument to
  `appendMap`).
  */
  getMirror(e) {
    if (this.mirror) {
      for (let t = 0; t < this.mirror.length; t++)
        if (this.mirror[t] == e)
          return this.mirror[t + (t % 2 ? -1 : 1)];
    }
  }
  /**
  @internal
  */
  setMirror(e, t) {
    this.mirror || (this.mirror = []), this.mirror.push(e, t);
  }
  /**
  Append the inverse of the given mapping to this one.
  */
  appendMappingInverted(e) {
    for (let t = e.maps.length - 1, r = this._maps.length + e._maps.length; t >= 0; t--) {
      let i = e.getMirror(t);
      this.appendMap(e._maps[t].invert(), i != null && i > t ? r - i - 1 : void 0);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new xi();
    return e.appendMappingInverted(this), e;
  }
  /**
  Map a position through this mapping.
  */
  map(e, t = 1) {
    if (this.mirror)
      return this._map(e, t, !0);
    for (let r = this.from; r < this.to; r++)
      e = this._maps[r].map(e, t);
    return e;
  }
  /**
  Map a position through this mapping, returning a mapping
  result.
  */
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  /**
  @internal
  */
  _map(e, t, r) {
    let i = 0;
    for (let o = this.from; o < this.to; o++) {
      let s = this._maps[o], l = s.mapResult(e, t);
      if (l.recover != null) {
        let a = this.getMirror(o);
        if (a != null && a > o && a < this.to) {
          o = a, e = this._maps[a].recover(l.recover);
          continue;
        }
      }
      i |= l.delInfo, e = l.pos;
    }
    return r ? e : new oo(e, i, null);
  }
}
const ji = /* @__PURE__ */ Object.create(null);
class Pt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Jt.empty;
  }
  /**
  Try to merge this step with another one, to be applied directly
  after it. Returns the merged step when possible, null if the
  steps can't be merged.
  */
  merge(e) {
    return null;
  }
  /**
  Deserialize a step from its JSON representation. Will call
  through to the step class' own implementation of this method.
  */
  static fromJSON(e, t) {
    if (!t || !t.stepType)
      throw new RangeError("Invalid input for Step.fromJSON");
    let r = ji[t.stepType];
    if (!r)
      throw new RangeError(`No step type ${t.stepType} defined`);
    return r.fromJSON(e, t);
  }
  /**
  To be able to serialize steps to JSON, each step needs a string
  ID to attach to its JSON representation. Use this method to
  register an ID for your step classes. Try to pick something
  that's unlikely to clash with steps from other modules.
  */
  static jsonID(e, t) {
    if (e in ji)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return ji[e] = t, t.prototype.jsonID = e, t;
  }
}
class Tt {
  /**
  @internal
  */
  constructor(e, t) {
    this.doc = e, this.failed = t;
  }
  /**
  Create a successful step result.
  */
  static ok(e) {
    return new Tt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new Tt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return Tt.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof Dr)
        return Tt.fail(o.message);
      throw o;
    }
  }
}
function Ao(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Ao(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return Q.fromArray(r);
}
class Nn extends Pt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new be(Ao(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return Tt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new sn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Nn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Nn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Nn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "addMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new Nn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Pt.jsonID("addMark", Nn);
class sn extends Pt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new be(Ao(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return Tt.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Nn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new sn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof sn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new sn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "removeMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new sn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Pt.jsonID("removeMark", sn);
class Tn extends Pt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Tt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return Tt.fromReplace(e, this.pos, this.pos + 1, new be(Q.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new Tn(this.pos, t.marks[i]);
        return new Tn(this.pos, this.mark);
      }
    }
    return new Kn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Tn(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new Tn(t.pos, e.markFromJSON(t.mark));
  }
}
Pt.jsonID("addNodeMark", Tn);
class Kn extends Pt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Tt.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return Tt.fromReplace(e, this.pos, this.pos + 1, new be(Q.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Tn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Kn(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new Kn(t.pos, e.markFromJSON(t.mark));
  }
}
Pt.jsonID("removeNodeMark", Kn);
class Nt extends Pt {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(e, t, r, i = !1) {
    super(), this.from = e, this.to = t, this.slice = r, this.structure = i;
  }
  apply(e) {
    return this.structure && so(e, this.from, this.to) ? Tt.fail("Structure replace would overwrite content") : Tt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Jt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Nt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && Nt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new Nt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Nt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? be.empty : new be(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Nt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? be.empty : new be(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Nt(e.from, this.to, t, this.structure);
    } else
      return null;
  }
  toJSON() {
    let e = { stepType: "replace", from: this.from, to: this.to };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new Nt(t.from, t.to, be.fromJSON(e, t.slice), !!t.structure);
  }
}
Nt.MAP_BIAS = 1;
Pt.jsonID("replace", Nt);
class Rt extends Pt {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, t, r, i, o, s, l = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = i, this.slice = o, this.insert = s, this.structure = l;
  }
  apply(e) {
    if (this.structure && (so(e, this.from, this.gapFrom) || so(e, this.gapTo, this.to)))
      return Tt.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return Tt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? Tt.fromReplace(e, this.from, this.to, r) : Tt.fail("Content does not fit in gap");
  }
  getMap() {
    return new Jt([
      this.from,
      this.gapFrom - this.from,
      this.insert,
      this.gapTo,
      this.to - this.gapTo,
      this.slice.size - this.insert
    ]);
  }
  invert(e) {
    let t = this.gapTo - this.gapFrom;
    return new Rt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new Rt(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = {
      stepType: "replaceAround",
      from: this.from,
      to: this.to,
      gapFrom: this.gapFrom,
      gapTo: this.gapTo,
      insert: this.insert
    };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number" || typeof t.gapFrom != "number" || typeof t.gapTo != "number" || typeof t.insert != "number")
      throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new Rt(t.from, t.to, t.gapFrom, t.gapTo, be.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Pt.jsonID("replaceAround", Rt);
function so(n, e, t) {
  let r = n.resolve(e), i = t - e, o = r.depth;
  for (; i > 0 && o > 0 && r.indexAfter(o) == r.node(o).childCount; )
    o--, i--;
  if (i > 0) {
    let s = r.node(o).maybeChild(r.indexAfter(o));
    for (; i > 0; ) {
      if (!s || s.isLeaf)
        return !0;
      s = s.firstChild, i--;
    }
  }
  return !1;
}
function Ld(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (a, u, c) => {
    if (!a.isInline)
      return;
    let d = a.marks;
    if (!r.isInSet(d) && c.type.allowsMarkType(r.type)) {
      let h = Math.max(u, e), p = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == h && s.mark.eq(d[g]) ? s.to = p : i.push(s = new sn(h, p, d[g])));
      l && l.to == h ? l.to = p : o.push(l = new Nn(h, p, r));
    }
  }), i.forEach((a) => n.step(a)), o.forEach((a) => n.step(a));
}
function zd(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, l) => {
    if (!s.isInline)
      return;
    o++;
    let a = null;
    if (r instanceof Di) {
      let u = s.marks, c;
      for (; c = r.isInSet(u); )
        (a || (a = [])).push(c), u = c.removeFromSet(u);
    } else r ? r.isInSet(s.marks) && (a = [r]) : a = s.marks;
    if (a && a.length) {
      let u = Math.min(l + s.nodeSize, t);
      for (let c = 0; c < a.length; c++) {
        let d = a[c], h;
        for (let p = 0; p < i.length; p++) {
          let m = i[p];
          m.step == o - 1 && d.eq(i[p].style) && (h = m);
        }
        h ? (h.to = u, h.step = o) : i.push({ style: d, from: Math.max(l, e), to: u, step: o });
      }
    }
  }), i.forEach((s) => n.step(new sn(s.from, s.to, s.style)));
}
function Ro(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new Nt(l, c, be.empty));
    else {
      r = d;
      for (let h = 0; h < u.marks.length; h++)
        t.allowsMarkType(u.marks[h].type) || n.step(new sn(l, c, u.marks[h]));
      if (i && u.isText && t.whitespace != "pre") {
        let h, p = /\r?\n|\r/g, m;
        for (; h = p.exec(u.text); )
          m || (m = new be(Q.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new Nt(l + h.index, l + h.index + h[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(Q.empty, !0);
    n.replace(l, l, new be(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function Pd(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function yr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Pd(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function Od(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = Q.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, c = Q.from(r.node(m).copy(c)), d++) : a--;
  let h = Q.empty, p = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, h = Q.from(i.node(m).copy(h)), p++) : u++;
  n.step(new Rt(a, u, s, l, new be(c.append(h), d, p), c.size - d, !0));
}
function la(n, e, t = null, r = n) {
  let i = Fd(n, e), o = i && Bd(r, e);
  return o ? i.map(gs).concat({ type: e, attrs: t }).concat(o.map(gs)) : null;
}
function gs(n) {
  return { type: n, attrs: null };
}
function Fd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Bd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function _d(n, e, t) {
  let r = Q.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let l = t[s].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = Q.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Rt(i, o, i, o, new be(r, 0, 0), t.length, !0));
}
function Hd(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && Kd(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let p = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        p && !m ? u = !1 : !p && m && (u = !0);
      }
      u === !1 && ca(n, s, l, o), Ro(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), h = c.map(l + s.nodeSize, 1);
      return n.step(new Rt(d, h, d + 1, h - 1, new be(Q.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && aa(n, s, l, o), !1;
    }
  });
}
function aa(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.isText) {
      let s, l = /\r?\n|\r/g;
      for (; s = l.exec(i.text); ) {
        let a = n.mapping.slice(r).map(t + 1 + o + s.index);
        n.replaceWith(a, a + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function ca(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Kd(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function jd(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Rt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new be(Q.from(s), 0, 0), 1, !0));
}
function yn(n, e, t = 1, r) {
  let i = n.resolve(e), o = i.depth - t, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let u = i.depth - 1, c = t - 2; u > o; u--, c--) {
    let d = i.node(u), h = i.index(u);
    if (d.type.spec.isolating)
      return !1;
    let p = d.content.cutByIndex(h, d.childCount), m = r && r[c + 1];
    m && (p = p.replaceChild(0, m.type.create(m.attrs)));
    let g = r && r[c] || d;
    if (!d.canReplace(h + 1, d.childCount) || !g.type.validContent(p))
      return !1;
  }
  let l = i.indexAfter(o), a = r && r[0];
  return i.node(o).canReplaceWith(l, l, a ? a.type : i.node(o + 1).type);
}
function Wd(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = Q.empty, s = Q.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = Q.from(i.node(l).copy(o));
    let c = r && r[u];
    s = Q.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new Nt(e, e, new be(o.append(s), t, t), !0));
}
function Wn(n, e) {
  let t = n.resolve(e), r = t.index();
  return ua(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function qd(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function ua(n, e) {
  return !!(n && e && !n.isLeaf && qd(n, e));
}
function $i(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && ua(o, s) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Vd(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let c = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    c && !d ? r = !1 : !c && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let c = n.doc.resolve(e + t);
    ca(n, c.node(), c.before(), l);
  }
  s.inlineContent && Ro(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new Nt(u, a.map(e + t, -1), be.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    aa(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function Yd(n, e, t) {
  let r = n.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), t))
    return e;
  if (r.parentOffset == 0)
    for (let i = r.depth - 1; i >= 0; i--) {
      let o = r.index(i);
      if (r.node(i).canReplaceWith(o, o, t))
        return r.before(i + 1);
      if (o > 0)
        return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let i = r.depth - 1; i >= 0; i--) {
      let o = r.indexAfter(i);
      if (r.node(i).canReplaceWith(o, o, t))
        return r.after(i + 1);
      if (o < r.node(i).childCount)
        return null;
    }
  return null;
}
function Li(n, e, t = e, r = be.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return da(i, o, r) ? new Nt(e, t, r) : new Ud(i, o, r).fit();
}
function da(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Ud {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = Q.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = Q.from(e.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let u = this.findFittable();
      u ? this.placeNodes(u) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!i)
      return null;
    let o = this.placed, s = r.depth, l = i.depth;
    for (; s && l && o.childCount == 1; )
      o = o.firstChild.content, s--, l--;
    let a = new be(o, s, l);
    return e > -1 ? new Rt(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new Nt(r.pos, i.pos, a) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let e = this.unplaced.openStart;
    for (let t = this.unplaced.content, r = 0, i = this.unplaced.openEnd; r < e; r++) {
      let o = t.firstChild;
      if (t.childCount > 1 && (i = 0), o.type.spec.isolating && i <= r) {
        e = r;
        break;
      }
      t = o.content;
    }
    for (let t = 1; t <= 2; t++)
      for (let r = t == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let i, o = null;
        r ? (o = Wi(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: u } = this.frontier[l], c, d = null;
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(Q.from(s), !1)) : o && a.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, inject: d };
          if (t == 2 && s && (c = u.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, wrap: c };
          if (o && u.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Wi(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new be(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Wi(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new be(Cr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new be(Cr(e, t, 1), t, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: i, wrap: o }) {
    for (; this.depth > t; )
      this.closeFrontierNode();
    if (o)
      for (let g = 0; g < o.length; g++)
        this.openFrontierNode(o[g]);
    let s = this.unplaced, l = r ? r.content : s.content, a = s.openStart - e, u = 0, c = [], { match: d, type: h } = this.frontier[t];
    if (i) {
      for (let g = 0; g < i.childCount; g++)
        c.push(i.child(g));
      d = d.matchFragment(i);
    }
    let p = l.size + e - (s.content.size - s.openEnd);
    for (; u < l.childCount; ) {
      let g = l.child(u), b = d.matchType(g.type);
      if (!b)
        break;
      u++, (u > 1 || a == 0 || g.content.size) && (d = b, c.push(fa(g.mark(h.allowedMarks(g.marks)), u == 1 ? a : 0, u == l.childCount ? p : -1)));
    }
    let m = u == l.childCount;
    m || (p = -1), this.placed = Nr(this.placed, t, Q.from(c)), this.frontier[t].match = d, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, b = l; g < p; g++) {
      let v = b.lastChild;
      this.frontier.push({ type: v.type, match: v.contentMatchAt(v.childCount) }), b = v.content;
    }
    this.unplaced = m ? e == 0 ? be.empty : new be(Cr(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new be(Cr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !qi(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = qi(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = qi(e, l, u, a, !0);
          if (!c || c.childCount)
            continue e;
        }
        return { depth: t, fit: s, move: o ? e.doc.resolve(e.after(t + 1)) : e };
      }
    }
  }
  close(e) {
    let t = this.findCloseLevel(e);
    if (!t)
      return null;
    for (; this.depth > t.depth; )
      this.closeFrontierNode();
    t.fit.childCount && (this.placed = Nr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = Nr(this.placed, this.depth, Q.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(Q.empty, !0);
    t.childCount && (this.placed = Nr(this.placed, this.frontier.length, t));
  }
}
function Cr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(Cr(n.firstChild.content, e - 1, t)));
}
function Nr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Nr(n.lastChild.content, e - 1, t)));
}
function Wi(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function fa(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, fa(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(Q.empty, !0)))), n.copy(r);
}
function qi(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !Jd(t, o.content, s) ? l : null;
}
function Jd(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Gd(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Xd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (da(i, o, r))
    return n.step(new Nt(e, t, r));
  let s = pa(i, o);
  s[s.length - 1] == 0 && s.pop();
  let l = -(i.depth + 1);
  s.unshift(l);
  for (let h = i.depth, p = i.pos - 1; h > 0; h--, p--) {
    let m = i.node(h).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(h) > -1 ? l = h : i.before(h) == p && s.splice(1, 0, -h);
  }
  let a = s.indexOf(l), u = [], c = r.openStart;
  for (let h = r.content, p = 0; ; p++) {
    let m = h.firstChild;
    if (u.push(m), p == r.openStart)
      break;
    h = m.content;
  }
  for (let h = c - 1; h >= 0; h--) {
    let p = u[h], m = Gd(p.type);
    if (m && !p.sameMarkup(i.node(Math.abs(l) - 1)))
      c = h;
    else if (m || !p.type.isTextblock)
      break;
  }
  for (let h = r.openStart; h >= 0; h--) {
    let p = (h + c + 1) % (r.openStart + 1), m = u[p];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let b = s[(g + a) % s.length], v = !0;
        b < 0 && (v = !1, b = -b);
        let x = i.node(b - 1), C = i.index(b - 1);
        if (x.canReplaceWith(C, C, m.type, m.marks))
          return n.replace(i.before(b), v ? o.after(b) : t, new be(ha(r.content, 0, r.openStart, p), p, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let h = s.length - 1; h >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); h--) {
    let p = s[h];
    p < 0 || (e = i.before(p), t = o.after(p));
  }
}
function ha(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(ha(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(Q.empty, !0));
  }
  return n;
}
function Qd(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = Yd(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new be(Q.from(r), 0, 0));
}
function Zd(n, e, t) {
  let r = n.doc.resolve(e), i = n.doc.resolve(t);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let s = r.sharedDepth(t), l = !1;
    for (let a = r.depth; a > s; a--)
      r.node(a).type.spec.isolating && (l = !0);
    for (let a = i.depth; a > s; a--)
      i.node(a).type.spec.isolating && (l = !0);
    if (!l) {
      for (let a = r.depth; a > 0 && e == r.start(a); a--)
        e = r.before(a);
      for (let a = i.depth; a > 0 && t == i.start(a); a--)
        t = i.before(a);
      r = n.doc.resolve(e), i = n.doc.resolve(t);
    }
  }
  let o = pa(r, i);
  for (let s = 0; s < o.length; s++) {
    let l = o[s], a = s == o.length - 1;
    if (a && l == 0 || r.node(l).type.contentMatch.validEnd)
      return n.delete(r.start(l), i.end(l));
    if (l > 0 && (a || r.node(l - 1).canReplace(r.index(l - 1), i.indexAfter(l - 1))))
      return n.delete(r.before(l), i.after(l));
  }
  for (let s = 1; s <= r.depth && s <= i.depth; s++)
    if (e - r.start(s) == r.depth - s && t > r.end(s) && i.end(s) - t != i.depth - s && r.start(s - 1) == i.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), i.index(s - 1)))
      return n.delete(r.before(s), t);
  n.delete(e, t);
}
function pa(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class or extends Pt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return Tt.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return Tt.fromReplace(e, this.pos, this.pos + 1, new be(Q.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Jt.empty;
  }
  invert(e) {
    return new or(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new or(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new or(t.pos, t.attr, t.value);
  }
}
Pt.jsonID("attr", or);
class zr extends Pt {
  /**
  Construct an attribute step.
  */
  constructor(e, t) {
    super(), this.attr = e, this.value = t;
  }
  apply(e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let i in e.attrs)
      t[i] = e.attrs[i];
    t[this.attr] = this.value;
    let r = e.type.create(t, e.content, e.marks);
    return Tt.ok(r);
  }
  getMap() {
    return Jt.empty;
  }
  invert(e) {
    return new zr(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.attr != "string")
      throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new zr(t.attr, t.value);
  }
}
Pt.jsonID("docAttr", zr);
let ur = class extends Error {
};
ur = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
ur.prototype = Object.create(Error.prototype);
ur.prototype.constructor = ur;
ur.prototype.name = "TransformError";
class ef {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new xi();
  }
  /**
  The starting document.
  */
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  /**
  Apply a new step in this transform, saving the result. Throws an
  error when the step fails.
  */
  step(e) {
    let t = this.maybeStep(e);
    if (t.failed)
      throw new ur(t.failed);
    return this;
  }
  /**
  Try to apply a step in this transformation, ignoring it if it
  fails. Returns the step result.
  */
  maybeStep(e) {
    let t = e.apply(this.doc);
    return t.failed || this.addStep(e, t.doc), t;
  }
  /**
  True when the document has been changed (when there are any
  steps).
  */
  get docChanged() {
    return this.steps.length > 0;
  }
  /**
  Return a single range, in post-transform document positions,
  that covers all content changed by this transform. Returns null
  if no replacements are made. Note that this will ignore changes
  that add/remove marks without replacing the underlying content.
  */
  changedRange() {
    let e = 1e9, t = -1e9;
    for (let r = 0; r < this.mapping.maps.length; r++) {
      let i = this.mapping.maps[r];
      r && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((o, s, l, a) => {
        e = Math.min(e, l), t = Math.max(t, a);
      });
    }
    return e == 1e9 ? null : { from: e, to: t };
  }
  /**
  @internal
  */
  addStep(e, t) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
  }
  /**
  Replace the part of the document between `from` and `to` with the
  given `slice`.
  */
  replace(e, t = e, r = be.empty) {
    let i = Li(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new be(Q.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, be.empty);
  }
  /**
  Insert the given content at the given position.
  */
  insert(e, t) {
    return this.replaceWith(e, e, t);
  }
  /**
  Replace a range of the document with a given slice, using
  `from`, `to`, and the slice's
  [`openStart`](https://prosemirror.net/docs/ref/#model.Slice.openStart) property as hints, rather
  than fixed start and end points. This method may grow the
  replaced area or close open nodes in the slice in order to get a
  fit that is more in line with WYSIWYG expectations, by dropping
  fully covered parent nodes of the replaced region when they are
  marked [non-defining as
  context](https://prosemirror.net/docs/ref/#model.NodeSpec.definingAsContext), or including an
  open parent node from the slice that _is_ marked as [defining
  its content](https://prosemirror.net/docs/ref/#model.NodeSpec.definingForContent).
  
  This is the method, for example, to handle paste. The similar
  [`replace`](https://prosemirror.net/docs/ref/#transform.Transform.replace) method is a more
  primitive tool which will _not_ move the start and end of its given
  range, and is useful in situations where you need more precise
  control over what happens.
  */
  replaceRange(e, t, r) {
    return Xd(this, e, t, r), this;
  }
  /**
  Replace the given range with a node, but use `from` and `to` as
  hints, rather than precise positions. When from and to are the same
  and are at the start or end of a parent node in which the given
  node doesn't fit, this method may _move_ them out towards a parent
  that does allow the given node to be placed. When the given range
  completely covers a parent node, this method may completely replace
  that parent node.
  */
  replaceRangeWith(e, t, r) {
    return Qd(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Zd(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Od(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Vd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return _d(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Hd(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return jd(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new or(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new zr(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Tn(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof dt)
      t.isInSet(r.marks) && this.step(new Kn(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new Kn(e, o)), i = o.removeFromSet(i);
      for (let l = s.length - 1; l >= 0; l--)
        this.step(s[l]);
    }
    return this;
  }
  /**
  Split the node at the given position, and optionally, if `depth` is
  greater than one, any number of nodes above that. By default, the
  parts split off will inherit the node type of the original node.
  This can be changed by passing an array of types and attributes to
  use after the split (with the outermost nodes coming first).
  */
  split(e, t = 1, r) {
    return Wd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return Ld(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return zd(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Ro(this, e, t, r), this;
  }
}
const Vi = /* @__PURE__ */ Object.create(null);
class gt {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new tf(e.min(t), e.max(t))];
  }
  /**
  The selection's anchor, as an unresolved position.
  */
  get anchor() {
    return this.$anchor.pos;
  }
  /**
  The selection's head.
  */
  get head() {
    return this.$head.pos;
  }
  /**
  The lower bound of the selection's main range.
  */
  get from() {
    return this.$from.pos;
  }
  /**
  The upper bound of the selection's main range.
  */
  get to() {
    return this.$to.pos;
  }
  /**
  The resolved lower  bound of the selection's main range.
  */
  get $from() {
    return this.ranges[0].$from;
  }
  /**
  The resolved upper bound of the selection's main range.
  */
  get $to() {
    return this.ranges[0].$to;
  }
  /**
  Indicates whether the selection contains any content.
  */
  get empty() {
    let e = this.ranges;
    for (let t = 0; t < e.length; t++)
      if (e[t].$from.pos != e[t].$to.pos)
        return !1;
    return !0;
  }
  /**
  Get the content of this selection as a slice.
  */
  content() {
    return this.$from.doc.slice(this.from, this.to, !0);
  }
  /**
  Replace the selection with a slice or, if no slice is given,
  delete the selection. Will append to the given transaction.
  */
  replace(e, t = be.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? be.empty : t), l == 0 && vs(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let r = e.steps.length, i = this.ranges;
    for (let o = 0; o < i.length; o++) {
      let { $from: s, $to: l } = i[o], a = e.mapping.slice(r), u = a.map(s.pos), c = a.map(l.pos);
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), vs(e, r, t.isInline ? -1 : 1));
    }
  }
  /**
  Find a valid cursor or leaf node selection starting at the given
  position and searching back if `dir` is negative, and forward if
  positive. When `textOnly` is true, only consider cursor
  selections. Will return null when no valid selection position is
  found.
  */
  static findFrom(e, t, r = !1) {
    let i = e.parent.inlineContent ? new jt(e) : Xn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? Xn(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : Xn(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
      if (s)
        return s;
    }
    return null;
  }
  /**
  Find a valid cursor or leaf node selection near the given
  position. Searches forward first by default, but if `bias` is
  negative, it will search backwards first.
  */
  static near(e, t = 1) {
    return this.findFrom(e, t) || this.findFrom(e, -t) || new ln(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Xn(e, e, 0, 0, 1) || new ln(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Xn(e, e, e.content.size, e.childCount, -1) || new ln(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = Vi[t.type];
    if (!r)
      throw new RangeError(`No selection type ${t.type} defined`);
    return r.fromJSON(e, t);
  }
  /**
  To be able to deserialize selections from JSON, custom selection
  classes must register themselves with an ID string, so that they
  can be disambiguated. Try to pick something that's unlikely to
  clash with classes from other modules.
  */
  static jsonID(e, t) {
    if (e in Vi)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Vi[e] = t, t.prototype.jsonID = e, t;
  }
  /**
  Get a [bookmark](https://prosemirror.net/docs/ref/#state.SelectionBookmark) for this selection,
  which is a value that can be mapped without having access to a
  current document, and later resolved to a real selection for a
  given document again. (This is used mostly by the history to
  track and restore old selections.) The default implementation of
  this method just converts the selection to a text selection and
  returns the bookmark for that.
  */
  getBookmark() {
    return jt.between(this.$anchor, this.$head).getBookmark();
  }
}
gt.prototype.visible = !0;
class tf {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let ys = !1;
function bs(n) {
  !ys && !n.parent.inlineContent && (ys = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class jt extends gt {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    bs(e), bs(t), super(e, t);
  }
  /**
  Returns a resolved position if this is a cursor selection (an
  empty text selection), and null otherwise.
  */
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, t) {
    let r = e.resolve(t.map(this.head));
    if (!r.parent.inlineContent)
      return gt.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new jt(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = be.empty) {
    if (super.replace(e, t), t == be.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof jt && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new zi(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number" || typeof t.head != "number")
      throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new jt(e.resolve(t.anchor), e.resolve(t.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(e, t, r = t) {
    let i = e.resolve(t);
    return new this(i, r == t ? i : e.resolve(r));
  }
  /**
  Return a text selection that spans the given positions or, if
  they aren't text positions, find a text selection near them.
  `bias` determines whether the method searches forward (default)
  or backwards (negative number) first. Will fall back to calling
  [`Selection.near`](https://prosemirror.net/docs/ref/#state.Selection^near) when the document
  doesn't contain a valid text position.
  */
  static between(e, t, r) {
    let i = e.pos - t.pos;
    if ((!r || i) && (r = i >= 0 ? 1 : -1), !t.parent.inlineContent) {
      let o = gt.findFrom(t, r, !0) || gt.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return gt.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (gt.findFrom(e, -r, !0) || gt.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new jt(e, t);
  }
}
gt.jsonID("text", jt);
class zi {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new zi(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return jt.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class ft extends gt {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor(e) {
    let t = e.nodeAfter, r = e.node(0).resolve(e.pos + t.nodeSize);
    super(e, r), this.node = t;
  }
  map(e, t) {
    let { deleted: r, pos: i } = t.mapResult(this.anchor), o = e.resolve(i);
    return r ? gt.near(o) : new ft(o);
  }
  content() {
    return new be(Q.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ft && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Io(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new ft(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new ft(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
ft.prototype.visible = !1;
gt.jsonID("node", ft);
class Io {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new zi(r, r) : new Io(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && ft.isSelectable(r) ? new ft(t) : gt.near(t);
  }
}
class ln extends gt {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = be.empty) {
    if (t == be.empty) {
      e.delete(0, e.doc.content.size);
      let r = gt.atStart(e.doc);
      r.eq(e.selection) || e.setSelection(r);
    } else
      super.replace(e, t);
  }
  toJSON() {
    return { type: "all" };
  }
  /**
  @internal
  */
  static fromJSON(e) {
    return new ln(e);
  }
  map(e) {
    return new ln(e);
  }
  eq(e) {
    return e instanceof ln;
  }
  getBookmark() {
    return nf;
  }
}
gt.jsonID("all", ln);
const nf = {
  map() {
    return this;
  },
  resolve(n) {
    return new ln(n);
  }
};
function Xn(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return jt.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let l = e.child(s);
    if (l.isAtom) {
      if (!o && ft.isSelectable(l))
        return ft.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let a = Xn(n, l, t + i, i < 0 ? l.childCount : 0, i, o);
      if (a)
        return a;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function vs(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof Nt || i instanceof Rt))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, a, u, c) => {
    s == null && (s = c);
  }), n.setSelection(gt.near(n.doc.resolve(s), t));
}
function xs(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Zr {
  constructor(e, t, r) {
    this.name = e, this.init = xs(t.init, r), this.apply = xs(t.apply, r);
  }
}
new Zr("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Zr("selection", {
  init(n, e) {
    return n.selection || gt.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Zr("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Zr("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const ma = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function ga(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const ya = (n, e, t) => {
  let r = ga(n, t);
  if (!r)
    return !1;
  let i = Do(r);
  if (!i) {
    let s = r.blockRange(), l = s && yr(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Ta(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "end") || ft.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = Li(n.doc, r.before(s), r.after(s), be.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(dr(o, "end") ? gt.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : ft.create(a.doc, i.pos - o.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, rf = (n, e, t) => {
  let r = ga(n, t);
  if (!r)
    return !1;
  let i = Do(r);
  return i ? ba(n, i, e) : !1;
}, of = (n, e, t) => {
  let r = xa(n, t);
  if (!r)
    return !1;
  let i = $o(r);
  return i ? ba(n, i, e) : !1;
};
function ba(n, e, t) {
  let r = e.nodeBefore, i = r, o = e.pos - 1;
  for (; !i.isTextblock; o--) {
    if (i.type.spec.isolating)
      return !1;
    let c = i.lastChild;
    if (!c)
      return !1;
    i = c;
  }
  let s = e.nodeAfter, l = s, a = e.pos + 1;
  for (; !l.isTextblock; a++) {
    if (l.type.spec.isolating)
      return !1;
    let c = l.firstChild;
    if (!c)
      return !1;
    l = c;
  }
  let u = Li(n.doc, o, a, be.empty);
  if (!u || u.from != o || u instanceof Nt && u.slice.size >= a - o)
    return !1;
  if (t) {
    let c = n.tr.step(u);
    c.setSelection(jt.create(c.doc, o)), t(c.scrollIntoView());
  }
  return !0;
}
function dr(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const va = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = Do(r);
  }
  let s = o && o.nodeBefore;
  return !s || !ft.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ft.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Do(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function xa(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const wa = (n, e, t) => {
  let r = xa(n, t);
  if (!r)
    return !1;
  let i = $o(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Ta(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "start") || ft.isSelectable(o))) {
    let s = Li(n.doc, r.before(), r.after(), be.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(dr(o, "start") ? gt.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : ft.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, ka = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = $o(r);
  }
  let s = o && o.nodeAfter;
  return !s || !ft.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ft.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function $o(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      let t = n.node(e);
      if (n.index(e) + 1 < t.childCount)
        return n.doc.resolve(n.after(e + 1));
      if (t.type.spec.isolating)
        break;
    }
  return null;
}
const sf = (n, e) => {
  let t = n.selection, r = t instanceof ft, i;
  if (r) {
    if (t.node.isTextblock || !Wn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = $i(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(ft.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, lf = (n, e) => {
  let t = n.selection, r;
  if (t instanceof ft) {
    if (t.node.isTextblock || !Wn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = $i(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, af = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && yr(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, Sa = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Lo(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const cf = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = Lo(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(gt.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, Ca = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof ln || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = Lo(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(jt.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, Na = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (yn(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && yr(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function uf(n) {
  return (e, t) => {
    if (e.selection instanceof ft && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !yn(e.doc, p.pos) ? !1 : (t && t(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof jt || e.selection instanceof ln) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], l, a, u = !1, c = !1;
    for (let p = i.depth; ; p--)
      if (i.node(p).isBlock) {
        u = i.end(p) == i.pos + (i.depth - p), c = i.start(p) == i.pos - (i.depth - p), a = Lo(i.node(p - 1).contentMatchAt(i.indexAfter(p - 1))), s.unshift(u && a ? { type: a } : null), l = p;
        break;
      } else {
        if (p == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, h = yn(r.doc, d, s.length, s);
    if (h || (s[0] = a ? { type: a } : null, h = yn(r.doc, d, s.length, s)), !h)
      return !1;
    if (r.split(d, s.length, s), !u && c && i.node(l).type != a) {
      let p = r.mapping.slice(o), m = p.map(i.before(l)), g = r.doc.resolve(m);
      a && i.node(l - 1).canReplaceWith(g.index(), g.index() + 1, a) && r.setNodeMarkup(p.map(i.before(l)), a);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const df = uf(), ff = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(ft.create(n.doc, i))), !0);
};
function hf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Wn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Ta(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && hf(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let p = e.pos + o.nodeSize, m = Q.empty;
      for (let v = s.length - 1; v >= 0; v--)
        m = Q.from(s[v].create(null, m));
      m = Q.from(i.copy(m));
      let g = n.tr.step(new Rt(e.pos - 1, p, e.pos, p, new be(m, 1, 0), s.length, !0)), b = g.doc.resolve(p + 2 * s.length);
      b.nodeAfter && b.nodeAfter.type == i.type && Wn(g.doc, b.pos) && g.join(b.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : gt.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), h = d && yr(d);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(d, h).scrollIntoView()), !0;
  if (u && dr(o, "start", !0) && dr(i, "end")) {
    let p = i, m = [];
    for (; m.push(p), !p.isTextblock; )
      p = p.lastChild;
    let g = o, b = 1;
    for (; !g.isTextblock; g = g.firstChild)
      b++;
    if (p.canReplace(p.childCount, p.childCount, g.content)) {
      if (t) {
        let v = Q.empty;
        for (let C = m.length - 1; C >= 0; C--)
          v = Q.from(m[C].copy(v));
        let x = n.tr.step(new Rt(e.pos - m.length, e.pos + o.nodeSize, e.pos + b, e.pos + o.nodeSize - b, new be(v, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Ea(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(jt.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const pf = Ea(-1), mf = Ea(1);
function gf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && la(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function ws(n, e = null) {
  return function(t, r) {
    let i = !1;
    for (let o = 0; o < t.selection.ranges.length && !i; o++) {
      let { $from: { pos: s }, $to: { pos: l } } = t.selection.ranges[o];
      t.doc.nodesBetween(s, l, (a, u) => {
        if (i)
          return !1;
        if (!(!a.isTextblock || a.hasMarkup(n, e)))
          if (a.type == n)
            i = !0;
          else {
            let c = t.doc.resolve(u), d = c.index();
            i = c.parent.canReplaceWith(d, d + 1, n);
          }
      });
    }
    if (!i)
      return !1;
    if (r) {
      let o = t.tr;
      for (let s = 0; s < t.selection.ranges.length; s++) {
        let { $from: { pos: l }, $to: { pos: a } } = t.selection.ranges[s];
        o.setBlockType(l, a, n, e);
      }
      r(o.scrollIntoView());
    }
    return !0;
  };
}
function zo(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
zo(ma, ya, va);
zo(ma, wa, ka);
zo(Sa, Ca, Na, df);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function yf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return bf(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function bf(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new yi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new yi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = la(o, t, r, e);
  return l ? (n && vf(n, e, l, i, t), !0) : !1;
}
function vf(n, e, t, r, i) {
  let o = Q.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = Q.from(t[c].type.create(t[c].attrs, o));
  n.step(new Rt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new be(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, h = !0; c < d; c++, h = !1)
    !h && yn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function xf(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? wf(e, t, n, o) : kf(e, t, o) : !0 : !1;
  };
}
function wf(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Rt(o - 1, s, o, s, new be(Q.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new yi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = yr(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Wn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function kf(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let p = t.end, m = t.endIndex - 1, g = t.startIndex; m > g; m--)
    p -= i.child(m).nodeSize, r.delete(p - 1, p + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? Q.empty : Q.from(i))))
    return !1;
  let d = o.pos, h = d + s.nodeSize;
  return r.step(new Rt(d - (l ? 1 : 0), h + (a ? 1 : 0), d + 1, h - 1, new be((l ? Q.empty : Q.from(i.copy(Q.empty))).append(a ? Q.empty : Q.from(i.copy(Q.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Sf(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (u) => u.childCount > 0 && u.firstChild.type == n);
    if (!o)
      return !1;
    let s = o.startIndex;
    if (s == 0)
      return !1;
    let l = o.parent, a = l.child(s - 1);
    if (a.type != n)
      return !1;
    if (t) {
      let u = a.lastChild && a.lastChild.type == l.type, c = Q.from(u ? n.create() : null), d = new be(Q.from(n.create(null, Q.from(l.type.create(null, c)))), u ? 3 : 1, 0), h = o.start, p = o.end;
      t(e.tr.step(new Rt(h - (u ? 3 : 1), p, h, p, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Ma(n) {
  const { state: e, transaction: t } = n;
  let { selection: r } = t, { doc: i } = t, { storedMarks: o } = t;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return o;
    },
    get selection() {
      return r;
    },
    get doc() {
      return i;
    },
    get tr() {
      return r = t.selection, i = t.doc, o = t.storedMarks, t;
    }
  };
}
var Cf = class Aa {
  constructor(e) {
    this.editor = e.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e.state;
  }
  get hasCustomState() {
    return !!this.customState;
  }
  get state() {
    return this.customState || this.editor.state;
  }
  get commands() {
    const { rawCommands: e, editor: t, state: r } = this, { view: i } = t, { tr: o } = r, s = this.buildProps(o);
    return Object.fromEntries(Object.entries(e).map(([l, a]) => [l, (...c) => {
      const d = a(...c)(s);
      return !o.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(o), d;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, t = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, l = [], a = !!e, u = e || o.tr, c = () => (!a && t && !u.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(u), l.every((h) => h === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([h, p]) => [h, (...g) => {
        const b = this.buildProps(u, t), v = p(...g)(b);
        return l.push(v), d;
      }])),
      run: c
    };
    return d;
  }
  /**
  * Creates a chain that safely returns `false` when run.
  * @returns A non-dispatching command chain.
  * @example
  * const chain = CommandManager.createFakeChain()
  * chain.focus().run() // false
  */
  static createFakeChain() {
    const e = new Proxy({}, { get: (t, r) => {
      if (r !== "then")
        return r === "run" ? () => !1 : () => e;
    } });
    return e;
  }
  createCan(e) {
    const { rawCommands: t, state: r } = this, i = !1, o = e || r.tr, s = this.buildProps(o, i);
    return {
      ...Object.fromEntries(Object.entries(t).map(([l, a]) => [l, (...u) => a(...u)({
        ...s,
        dispatch: void 0
      })])),
      chain: () => this.createChain(o, i)
    };
  }
  /**
  * Creates capability checks that safely return `false`.
  * @returns A non-dispatching capability checker.
  * @example
  * const can = CommandManager.createFallbackCan()
  * can.focus() // false
  */
  static createFallbackCan() {
    const e = Aa.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, r) => {
      if (r !== "then")
        return r === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, l = {
      tr: e,
      editor: i,
      view: s,
      state: Ma({
        state: o,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(r).map(([a, u]) => [a, (...c) => u(...c)(l)]));
      }
    };
    return l;
  }
};
const Nf = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), Tf = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Ef = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: u, mapping: c } = e, d = u.resolve(c.map(a)), h = u.resolve(c.map(a + l.nodeSize)), p = d.blockRange(h);
      if (!p) return;
      const m = yr(p);
      if (l.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(p.start, g);
      }
      (m || m === 0) && e.lift(p, m);
    });
  }), !0;
}, Mf = (n) => (e) => n(e), Af = () => ({ state: n, dispatch: e }) => Ca(n, e), Rf = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Zt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, If = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, r = t.$anchor.node();
  if (r.content.size > 0) return !1;
  const i = n.selection.$anchor;
  for (let o = i.depth; o > 0; o -= 1) if (i.node(o).type === r.type) {
    if (e) {
      const s = i.before(o), l = i.after(o);
      n.delete(s, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function zt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Df = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = zt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, $f = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, Lf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, ks = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Lf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, zf = (n, e, t) => ({
  from: ks(n, t, "left"),
  to: ks(e, t, "right")
}), Pf = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = zf(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(Zt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Of = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Ff = () => ({ state: n, dispatch: e }) => cf(n, e);
function Bf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function wi(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Bf(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ra(n, e, t = {}) {
  return n.find((r) => r.type === e && wi(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Ss(n, e, t = {}) {
  return !!Ra(n, e, t);
}
function Ia(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((a) => a.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((a) => a.type === e)) return;
  if (!t) {
    const a = r.node.marks.find((u) => u.type === e);
    a && (t = a.attrs);
  }
  if (!Ra([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, l = o + r.node.nodeSize;
  for (; i > 0 && Ss([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && Ss([...n.parent.child(s).marks], e, t); )
    l += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: l
  };
}
function In(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const _f = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = In(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = Ia(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const h = Zt.create(s, d.from, d.to);
      t.setSelection(h);
    }
  }
  return !0;
}, Hf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Da(n) {
  return n instanceof Zt;
}
function On(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Kf(n, e = null) {
  if (!e) return null;
  const t = tr.atStart(n), r = tr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Zt.create(n, On(0, i, o), On(n.content.size, i, o)) : Zt.create(n, On(e, i, o), On(e, i, o));
}
function Cs() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function ki() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function jf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Wf = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (ki() || Cs()) && r.dom.focus(), jf() && !ki() && !Cs() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !Da(t.state.selection))
    return s(), !0;
  const l = Kf(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, qf = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Vf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), $a = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && $a(r);
  }
  return n;
};
function ei(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return $a(t);
}
function La(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function fr(n, e, t) {
  if (La(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return Q.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), fr("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, l = "";
      const a = new Td({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
          content: "inline*",
          group: "block",
          parseDOM: [{
            tag: "*",
            getAttrs: (u) => (s = !0, l = typeof u == "string" ? u : u.outerHTML, null)
          }]
        } })
      });
      if (t.slice ? ir.fromSchema(a).parseSlice(ei(n), t.parseOptions) : ir.fromSchema(a).parse(ei(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = ir.fromSchema(e);
    return t.slice ? o.parseSlice(ei(n), t.parseOptions).content : o.parse(ei(n), t.parseOptions);
  }
  return fr("", e, t);
}
function za(n) {
  return !("type" in n);
}
function Pa(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof Nt || i instanceof Rt)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((l, a, u, c) => {
    s === 0 && (s = c);
  }), n.setSelection(tr.near(n.doc.resolve(s), t));
}
const Yf = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    t = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let l;
    const a = (b) => {
      o.emit("contentError", {
        editor: o,
        error: b,
        disableCollaboration: () => {
          "collaboration" in o.storage && typeof o.storage.collaboration == "object" && o.storage.collaboration && (o.storage.collaboration.isDisabled = !0);
        }
      });
    }, u = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      fr(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: !0
      });
    } catch (b) {
      a(b);
    }
    try {
      var s;
      l = fr(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (b) {
      return a(b), !1;
    }
    let { from: c, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, h = !0, p = !0;
    const m = za(l) ? l.content : [l];
    if (m.forEach((b) => {
      b.check(), h = h ? b.isText && b.marks.length === 0 : !1, p = p ? b.isBlock : !1;
    }), c === d && p) {
      const { parent: b } = r.doc.resolve(c);
      b.isTextblock && !b.type.spec.code && !b.childCount && (c -= 1, d += 1);
    }
    let g;
    if (h)
      Array.isArray(e) ? g = e.map((b) => b.text || "").join("") : La(e) ? g = m.map((b) => {
        var v;
        return (v = b.text) !== null && v !== void 0 ? v : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, c, d);
    else {
      g = Q.from(m);
      const b = r.doc.resolve(c), v = b.node(), x = b.parentOffset === 0, C = v.isText || v.isTextblock, S = v.content.size > 0;
      x && C && S && p && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
    }
    t.updateSelection && Pa(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: c,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: c,
      text: g
    });
  }
  return !0;
};
function Oa(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Uf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = Oa(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([p]) => c.includes(p))) : {};
  let h;
  if (s) {
    const p = fr(s, r.schema);
    h = u.createAndFill(d, p);
  } else h = u.createAndFill(d);
  return h ? (t && (e.insert(a.pos, h), l && Pa(e, e.steps.length - 1, -1)), !0) : !1;
}, Jf = () => ({ state: n, dispatch: e }) => sf(n, e), Gf = () => ({ state: n, dispatch: e }) => lf(n, e), Xf = () => ({ state: n, dispatch: e }) => ya(n, e), Qf = () => ({ state: n, dispatch: e }) => wa(n, e), Zf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = $i(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, eh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = $i(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, th = () => ({ state: n, dispatch: e }) => rf(n, e), nh = () => ({ state: n, dispatch: e }) => of(n, e);
function Fa() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function rh(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, i, o, s;
  for (let l = 0; l < e.length - 1; l += 1) {
    const a = e[l];
    if (/^(cmd|meta|m)$/i.test(a)) s = !0;
    else if (/^a(lt)?$/i.test(a)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(a)) i = !0;
    else if (/^s(hift)?$/i.test(a)) o = !0;
    else if (/^mod$/i.test(a))
      ki() || Fa() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const ih = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = rh(n).split(/-(?!$)/), s = o.find((u) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(u)), l = new KeyboardEvent("keydown", {
    key: s === "Space" ? " " : s,
    altKey: o.includes("Alt"),
    ctrlKey: o.includes("Ctrl"),
    metaKey: o.includes("Meta"),
    shiftKey: o.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), a = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (u) => u(t, l));
  });
  return a == null || a.steps.forEach((u) => {
    const c = u.map(r.mapping);
    c && i && r.maybeStep(c);
  }), !0;
};
function Po(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? zt(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const h = Math.max(r, d), p = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: h,
      to: p
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => wi(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const oh = (n, e = {}) => ({ state: t, dispatch: r }) => Po(t, zt(n, t.schema), e) ? af(t, r) : !1, sh = () => ({ state: n, dispatch: e }) => Na(n, e), lh = (n) => ({ state: e, dispatch: t }) => {
  const r = zt(n, e.schema);
  return xf(r)(e, t);
}, ah = () => ({ state: n, dispatch: e }) => Sa(n, e);
function Ba(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Ns(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const ch = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Ba(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = zt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, Ns(c.attrs, e))), s && c.marks.length && c.marks.forEach((h) => {
        s === h.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(Ns(h.attrs, e))));
      });
    });
  }), a;
}, uh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), dh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Tc(n.doc);
    n.setSelection(t);
  }
  return !0;
}, fh = () => ({ state: n, dispatch: e }) => va(n, e), hh = () => ({ state: n, dispatch: e }) => ka(n, e), ph = () => ({ state: n, dispatch: e }) => ff(n, e), mh = () => ({ state: n, dispatch: e }) => mf(n, e), gh = () => ({ state: n, dispatch: e }) => pf(n, e);
function yh(n, e, t = {}, r = {}) {
  return fr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const bh = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = yh(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const c = za(u) ? u.content : [u];
      o.replaceWith(0, a.content.size, c).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return s && o.setMeta("preventUpdate", !t), l.insertContentAt({
    from: 0,
    to: a.content.size
  }, n, {
    parseOptions: r,
    errorOnInvalidContent: e ?? i.options.enableContentCheck
  });
};
function vh(n, e) {
  const t = In(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function xh(n, e) {
  const t = new ef(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function wh(n, e) {
  for (let t = n.depth; t > 0; t -= 1) {
    const r = n.node(t);
    if (e(r)) return {
      pos: t > 0 ? n.before(t) : 0,
      start: n.start(t),
      depth: t,
      node: r
    };
  }
}
function Oo(n) {
  return (e) => wh(e.$from, n);
}
function Pr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Pr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Pr(n.parent, e, t) : null
  }) : n.config[e];
}
function kh(n) {
  return typeof n == "function";
}
function lo(n, e = void 0, ...t) {
  return kh(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function _a(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function Sh(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = t || {};
  let l = "";
  return n.nodesBetween(r, i, (a, u, c, d) => {
    a.isBlock && u > r && (l += o);
    const h = s == null ? void 0 : s[a.type.name];
    if (h)
      return c && (l += h({
        node: a,
        pos: u,
        parent: c,
        index: d,
        range: e
      })), !1;
    if (a.isText) {
      var p;
      l += a == null || (p = a.text) === null || p === void 0 ? void 0 : p.slice(Math.max(r, u) - u, i - u);
    }
  }), l;
}
function Ch(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Nh(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function Th(n) {
  const e = Nh(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function Eh(n) {
  const { mapping: e, steps: t } = n, r = [];
  return e.maps.forEach((i, o) => {
    const s = [];
    if (i.ranges.length)
      i.forEach((l, a) => {
        s.push({
          from: l,
          to: a
        });
      });
    else {
      const { from: l, to: a } = t[o];
      if (l === void 0 || a === void 0) return;
      s.push({
        from: l,
        to: a
      });
    }
    s.forEach(({ from: l, to: a }) => {
      const u = e.slice(o).map(l, -1), c = e.slice(o).map(a), d = e.invert().map(u, -1), h = e.invert().map(c);
      r.push({
        oldRange: {
          from: d,
          to: h
        },
        newRange: {
          from: u,
          to: c
        }
      });
    });
  }), Th(r);
}
function oi(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Mh(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? In(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => wi(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const h = c.pos, p = d.pos;
    n.doc.nodesBetween(h, p, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const b = Math.max(h, g), v = Math.min(p, g + m.nodeSize), x = v - b;
      s += x, l.push(...m.marks.map((C) => ({
        mark: C,
        from: b,
        to: v
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => wi(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function Yi(n, e) {
  const { nodeExtensions: t } = _a(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = lo(Pr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function Ha(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
  if (t) {
    if (n.type.name === "hardBreak") return !0;
    if (n.isText) {
      var r;
      return !/\S/.test((r = n.text) !== null && r !== void 0 ? r : "");
    }
  }
  if (n.isText) return !n.text;
  if (n.isAtom || n.isLeaf) return !1;
  if (n.content.childCount === 0) return !0;
  if (e) {
    let i = !0;
    return n.content.forEach((o) => {
      i !== !1 && (Ha(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Ah(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Da(r) && (i = r.$cursor), i) {
    var o;
    const l = (o = n.storedMarks) !== null && o !== void 0 ? o : i.marks();
    return i.parent.type.allowsMarkType(t) && (!!t.isInSet(l) || !l.some((a) => a.type.excludes(t)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: l, $to: a }) => {
    let u = l.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(l.pos, a.pos, (c, d, h) => {
      if (u) return !1;
      if (c.isInline) {
        const p = !h || h.type.allowsMarkType(t), m = !!t.isInSet(c.marks) || !c.marks.some((g) => g.type.excludes(t));
        u = p && m;
      }
      return !u;
    }), u;
  });
}
const Rh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = In(n, r.schema);
  if (i)
    if (s) {
      const u = vh(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(c, d, (h, p) => {
        const m = Math.max(p, c), g = Math.min(p + h.nodeSize, d);
        h.marks.find((b) => b.type === a) ? h.marks.forEach((b) => {
          a === b.type && t.addMark(m, g, a.create({
            ...b.attrs,
            ...e
          }));
        }) : t.addMark(m, g, a.create(e));
      });
    });
  return Ah(r, t, a);
}, Ih = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Dh = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = zt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => ws(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => ws(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, $h = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = On(n, 0, r.content.size), o = lr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Lh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, zh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Zt.atStart(r).from, l = Zt.atEnd(r).to, a = On(i, s, l), u = On(o, s, l), c = Zt.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, Ph = (n) => ({ state: e, dispatch: t }) => {
  const r = zt(n, e.schema);
  return Sf(r)(e, t);
};
function Ts(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Oh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = oi(u, l.node().type.name, l.node().attrs);
  if (o instanceof lr && o.node.isBlock)
    return !l.parentOffset || !yn(s, l.pos) ? !1 : (r && (n && Ts(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, h = l.depth === 0 ? void 0 : Oa(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let p = d && h ? [{
    type: h,
    attrs: c
  }] : void 0, m = yn(e.doc, e.mapping.map(l.pos), 1, p);
  if (!p && !m && yn(e.doc, e.mapping.map(l.pos), 1, h ? [{ type: h }] : void 0) && (m = !0, p = h ? [{
    type: h,
    attrs: c
  }] : void 0), r) {
    if (m && (o instanceof Zt && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, p), h && !d && !l.parentOffset && l.parent.type !== h)) {
      const g = e.mapping.map(l.before()), b = e.doc.resolve(g);
      l.node(-1).canReplaceWith(b.index(), b.index() + 1, h) && e.setNodeMarkup(e.mapping.map(l.before()), h);
    }
    n && Ts(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Fh = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = zt(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var h;
      let v = Q.empty;
      const x = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let B = l.depth - x; B >= l.depth - 3; B -= 1) v = Q.from(l.node(B).copy(v));
      const C = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, S = {
        ...oi(d, l.node().type.name, l.node().attrs),
        ...e
      }, T = ((h = s.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(S)) || void 0;
      v = v.append(Q.from(s.createAndFill(null, T) || void 0));
      const k = l.before(l.depth - (x - 1));
      t.replace(k, l.after(-C), new be(v, 4 - x, 0));
      let I = -1;
      t.doc.nodesBetween(k, t.doc.content.size, (B, w) => {
        if (I > -1) return !1;
        B.isTextblock && B.content.size === 0 && (I = w + 1);
      }), I > -1 && t.setSelection(Zt.near(t.doc.resolve(I))), t.scrollIntoView();
    }
    return !0;
  }
  const p = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, m = {
    ...oi(d, c.type.name, c.attrs),
    ...e
  }, g = {
    ...oi(d, l.node().type.name, l.node().attrs),
    ...e
  };
  t.delete(l.pos, a.pos);
  const b = p ? [{
    type: s,
    attrs: m
  }, {
    type: p,
    attrs: g
  }] : [{
    type: s,
    attrs: m
  }];
  if (!yn(t.doc, l.pos, 2)) return !1;
  if (i) {
    const { selection: v, storedMarks: x } = r, { splittableMarks: C } = o.extensionManager, S = x || v.$to.parentOffset && v.$from.marks();
    if (t.split(l.pos, 2, b).scrollIntoView(), !S || !i) return !0;
    const T = S.filter((k) => C.includes(k.type.name));
    t.ensureMarks(T);
  }
  return !0;
};
function Es(n) {
  return !n || n === "1" ? null : n;
}
function Ka(n, e) {
  return Es(n) === Es(e);
}
const Ui = (n, e) => {
  const t = Oo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, t.pos)) || !Ka(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Ji = (n, e) => {
  const t = Oo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, r)) || !Ka(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Bh(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Zt.between(r, i);
}
const _h = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: h } = i.extensionManager, p = zt(n, s.schema), m = zt(e, s.schema), { selection: g, storedMarks: b } = s, { $from: v, $to: x } = g, C = v.blockRange(x), S = b || g.$to.parentOffset && g.$from.marks();
  if (!C) return !1;
  const T = Oo((V) => Yi(V.type.name, d))(g), k = g.from === 0 && g.to === s.doc.content.size, I = s.doc.content.content, B = I.length === 1 ? I[0] : null, w = k && B && Yi(B.type.name, d) ? {
    node: B,
    pos: 0
  } : null, O = T ?? w, R = !!T && C.depth >= 1 && C.depth - T.depth <= 1, _ = !!w;
  if ((R || _) && O) {
    if (O.node.type === p)
      return k && _ ? a().command(({ tr: V, dispatch: W }) => {
        const re = Bh(V);
        return re ? (V.setSelection(re), W && W(V), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Yi(O.node.type.name, d) && p.validContent(O.node.content)) return a().command(() => (o.setNodeMarkup(O.pos, p), !0)).command(() => Ui(o, p)).command(() => Ji(o, p)).run();
  }
  return !t || !S || !l ? a().command(() => c().wrapInList(p, r) ? !0 : u.clearNodes()).wrapInList(p, r).command(() => Ui(o, p)).command(() => Ji(o, p)).run() : a().command(() => {
    const V = c().wrapInList(p, r), W = S.filter((re) => h.includes(re.type.name));
    return o.ensureMarks(W), V ? !0 : u.clearNodes();
  }).wrapInList(p, r).command(() => Ui(o, p)).command(() => Ji(o, p)).run();
}, Hh = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = In(n, r.schema);
  return Mh(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Kh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = zt(n, r.schema), s = zt(e, r.schema), l = Po(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, jh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = zt(n, t.schema);
  return Po(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Wh = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const i = t[r];
    let o;
    if (i.spec.isInputRules && (o = i.getState(n))) {
      if (e) {
        const s = n.tr, l = o.transform;
        for (let a = l.steps.length - 1; a >= 0; a -= 1) s.step(l.steps[a].invert(l.docs[a]));
        if (o.text) {
          const a = s.doc.resolve(o.from).marks();
          s.replaceWith(o.from, o.to, n.schema.text(o.text, a));
        } else s.delete(o.from, o.to);
      }
      return !0;
    }
  }
  return !1;
}, qh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: i = !1 } = n, { selection: o } = e, { empty: s, ranges: l } = o;
  if (s) return !0;
  const { nonClearableMarks: a } = r.extensionManager;
  if (t) {
    const u = Object.values(r.schema.marks).filter((c) => i || !a.includes(c.name));
    l.forEach((c) => {
      for (const d of u) e.removeMark(c.$from.pos, c.$to.pos, d);
    });
  }
  return !0;
}, Vh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = In(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: h, to: p } = s;
    const m = Ia(a, l, (d = a.marks().find((g) => g.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (h = m.from, p = m.to), t.removeMark(h, p, l);
  } else c.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, Yh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, Uh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Ba(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = zt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, d = u.$to.pos;
    let h, p, m, g;
    t.selection.empty ? r.doc.nodesBetween(c, d, (b, v) => {
      o && o === b.type && (a = !0, m = Math.max(v, c), g = Math.min(v + b.nodeSize, d), h = v, p = b);
    }) : r.doc.nodesBetween(c, d, (b, v) => {
      v < c && o && o === b.type && (a = !0, m = Math.max(v, c), g = Math.min(v + b.nodeSize, d), h = v, p = b), v >= c && v <= d && (o && o === b.type && (a = !0, i && t.setNodeMarkup(v, void 0, {
        ...b.attrs,
        ...e
      })), s && b.marks.length && b.marks.forEach((x) => {
        if (s === x.type && (a = !0, i)) {
          const C = Math.max(v, c), S = Math.min(v + b.nodeSize, d);
          t.addMark(C, S, s.create({
            ...x.attrs,
            ...e
          }));
        }
      }));
    }), p && (h !== void 0 && i && t.setNodeMarkup(h, void 0, {
      ...p.attrs,
      ...e
    }), s && p.marks.length && p.marks.forEach((b) => {
      s === b.type && i && t.addMark(m, g, s.create({
        ...b.attrs,
        ...e
      }));
    }));
  }), a;
}, Jh = new cn("__tiptap_decorations__"), Gh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Jh, {
  type: "force",
  name: n
}), !0), Xh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = zt(n, t.schema);
  return gf(i, e)(t, r);
}, Qh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = zt(n, t.schema);
  return yf(i, e)(t, r);
};
var Zh = /* @__PURE__ */ cd({
  blur: () => Nf,
  clearContent: () => Tf,
  clearNodes: () => Ef,
  command: () => Mf,
  createParagraphNear: () => Af,
  cut: () => Rf,
  deleteCurrentNode: () => If,
  deleteNode: () => Df,
  deleteRange: () => $f,
  deleteSelection: () => Pf,
  enter: () => Of,
  exitCode: () => Ff,
  extendMarkRange: () => _f,
  first: () => Hf,
  focus: () => Wf,
  forEach: () => qf,
  insertContent: () => Vf,
  insertContentAt: () => Yf,
  insertDefaultBlock: () => Uf,
  joinBackward: () => Xf,
  joinDown: () => Gf,
  joinForward: () => Qf,
  joinItemBackward: () => Zf,
  joinItemForward: () => eh,
  joinTextblockBackward: () => th,
  joinTextblockForward: () => nh,
  joinUp: () => Jf,
  keyboardShortcut: () => ih,
  lift: () => oh,
  liftEmptyBlock: () => sh,
  liftListItem: () => lh,
  newlineInCode: () => ah,
  resetAttributes: () => ch,
  scrollIntoView: () => uh,
  selectAll: () => dh,
  selectNodeBackward: () => fh,
  selectNodeForward: () => hh,
  selectParentNode: () => ph,
  selectTextblockEnd: () => mh,
  selectTextblockStart: () => gh,
  setContent: () => bh,
  setMark: () => Rh,
  setMeta: () => Ih,
  setNode: () => Dh,
  setNodeSelection: () => $h,
  setTextDirection: () => Lh,
  setTextSelection: () => zh,
  sinkListItem: () => Ph,
  splitBlock: () => Oh,
  splitListItem: () => Fh,
  toggleList: () => _h,
  toggleMark: () => Hh,
  toggleNode: () => Kh,
  toggleWrap: () => jh,
  undoInputRule: () => Wh,
  unsetAllMarks: () => qh,
  unsetMark: () => Vh,
  unsetTextDirection: () => Yh,
  updateAttributes: () => Uh,
  updateDecorations: () => Gh,
  wrapIn: () => Xh,
  wrapInList: () => Qh
});
typeof process < "u" && process.env.NODE_ENV;
function ep(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function ti(n) {
  return ep(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function ja(n, e) {
  const t = { ...n };
  return ti(n) && ti(e) && Object.keys(e).forEach((r) => {
    ti(e[r]) && ti(n[r]) ? t[r] = ja(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Wa = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...lo(Pr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...lo(Pr(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => ja(this.options, n)
    });
    return e.name = this.name, e.parent = this.parent, this.child = null, e;
  }
  extend(n = {}) {
    const e = new this.constructor({
      ...this.config,
      ...n
    });
    return e.parent = this, this.child = e, e.name = "name" in n ? n.name : e.parent.name, e;
  }
}, tp = class qa extends Wa {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new qa(t);
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const o = i.marks();
      if (!o.find((l) => (l == null ? void 0 : l.type.name) === t.name)) return !1;
      const s = o.find((l) => (l == null ? void 0 : l.type.name) === t.name);
      return s && r.removeStoredMark(s), r.insertText(" ", i.pos), e.view.dispatch(r), !0;
    }
    return !1;
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
}, nn = class Va extends Wa {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Va(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
nn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new cn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = Ch(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => Sh(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
nn.create({
  name: "commands",
  addCommands() {
    return { ...Zh };
  }
});
nn.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = xh(n.before, [n, ...e]);
      Eh(a).forEach((c) => {
        a.mapping.mapResult(c.oldRange.from).deletedAfter && a.mapping.mapResult(c.oldRange.to).deletedBefore && a.before.nodesBetween(c.oldRange.from, c.oldRange.to, (d, h) => {
          const p = h + d.nodeSize - 2, m = c.oldRange.from <= h && p <= c.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: h,
            to: p,
            newFrom: a.mapping.map(h),
            newTo: a.mapping.map(p),
            deletedRange: c.oldRange,
            newRange: c.newRange,
            partial: !m,
            editor: this.editor,
            transaction: n,
            combinedTransform: a
          });
        });
      });
      const u = a.mapping;
      a.steps.forEach((c, d) => {
        if (c instanceof sn) {
          var h, p;
          const m = u.slice(d).map(c.from, -1), g = u.slice(d).map(c.to), b = u.invert().map(m, -1), v = u.invert().map(g), x = m > 0 ? (h = a.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some((S) => S.eq(c.mark)) : !1, C = (p = a.doc.nodeAt(g)) === null || p === void 0 ? void 0 : p.marks.some((S) => S.eq(c.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: c.mark,
            from: c.from,
            to: c.to,
            deletedRange: {
              from: b,
              to: v
            },
            newRange: {
              from: m,
              to: g
            },
            partial: !!(C || x),
            editor: this.editor,
            transaction: n,
            combinedTransform: a
          });
        }
      });
    };
    !((t = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && t !== void 0) || t ? setTimeout(i, 0) : i();
  }
});
nn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new vn({
      key: new cn("tiptapDrop"),
      props: { handleDrop: (n, e, t, r) => {
        this.editor.emit("drop", {
          editor: this.editor,
          event: e,
          slice: t,
          moved: r
        });
      } }
    })];
  }
});
nn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new vn({
      key: new cn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const np = new cn("focusEvents");
nn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new vn({
      key: np,
      props: { handleDOMEvents: {
        focus: (e, t) => {
          n.isFocused = !0;
          const r = n.state.tr.setMeta("focus", { event: t }).setMeta("addToHistory", !1);
          return e.dispatch(r), !1;
        },
        blur: (e, t) => {
          n.isFocused = !1;
          const r = n.state.tr.setMeta("blur", { event: t }).setMeta("addToHistory", !1);
          return e.dispatch(r), !1;
        }
      } }
    })];
  }
});
nn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: l }) => {
        const { selection: a, doc: u } = l, { empty: c, $anchor: d } = a, { pos: h, parent: p } = d, m = d.parent.isTextblock && h > 0 ? l.doc.resolve(h - 1) : d, g = m.parent.type.spec.isolating, b = d.pos - d.parentOffset, v = g && m.parent.childCount === 1 ? b === d.pos : tr.atStart(u).from === h;
        return !c || !p.type.isTextblock || p.textContent.length || !v || v && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
      }),
      () => s.deleteSelection(),
      () => s.joinBackward(),
      () => s.selectNodeBackward()
    ]), e = () => this.editor.commands.first(({ commands: s }) => [
      () => s.deleteSelection(),
      () => s.deleteCurrentNode(),
      () => s.joinForward(),
      () => s.selectNodeForward()
    ]), r = {
      Enter: () => this.editor.commands.first(({ commands: s }) => [
        () => s.newlineInCode(),
        () => s.createParagraphNear(),
        () => s.liftEmptyBlock(),
        () => s.splitBlock()
      ]),
      "Mod-Enter": () => this.editor.commands.exitCode(),
      Backspace: n,
      "Mod-Backspace": n,
      "Shift-Backspace": n,
      Delete: e,
      "Mod-Delete": e,
      "Mod-a": () => this.editor.commands.selectAll()
    }, i = { ...r }, o = {
      ...r,
      "Ctrl-h": n,
      "Alt-Backspace": n,
      "Ctrl-d": e,
      "Ctrl-Alt-Backspace": e,
      "Alt-Delete": e,
      "Alt-d": e,
      "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
      "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
    };
    return ki() || Fa() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new cn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((p) => p.getMeta("composition"))) return;
        const r = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), i = n.some((p) => p.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = tr.atStart(e.doc).from, u = tr.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !Ha(t.doc)) return;
        const c = t.tr, d = Ma({
          state: t,
          transaction: c
        }), { commands: h } = new Cf({
          editor: this.editor,
          state: d
        });
        if (h.clearNodes(), !!c.steps.length)
          return c;
      }
    })];
  }
});
nn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new vn({
      key: new cn("tiptapPaste"),
      props: { handlePaste: (n, e, t) => {
        this.editor.emit("paste", {
          editor: this.editor,
          event: e,
          slice: t
        });
      } }
    })];
  }
});
nn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new cn("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
nn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = _a(this.extensions);
    return [{
      types: n.filter((e) => e.name !== "text").map((e) => e.name),
      attributes: { dir: {
        default: this.options.direction,
        parseHTML: (e) => {
          const t = e.getAttribute("dir");
          return t && (t === "ltr" || t === "rtl" || t === "auto") ? t : this.options.direction;
        },
        renderHTML: (e) => e.dir ? { dir: e.dir } : {}
      } }
    }];
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new cn("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const rp = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), ip = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), op = /^(https?:\/\/|mailto:)/i;
function sp(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    ip.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function ao(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const a of Array.from(e.childNodes)) l.appendChild(ao(a));
    return l;
  };
  if (!rp.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!op.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = sp(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), a = e.getAttribute("rel");
    l && i.setAttribute("target", l), a && i.setAttribute("rel", a);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(ao(l));
  return i;
}
function Ya(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function lp(n) {
  const e = Ya(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(ao(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function ng(n) {
  const e = Ya(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function rg(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function ap(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Ms(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const cp = { text: "#52525b" }, up = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var h;
  const s = n.attrs.field ?? "", l = t.options, a = ((h = l.resolve) == null ? void 0 : h.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? cp, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ f(
    Sc,
    {
      as: "span",
      "data-type": "token",
      className: `rt-token inline-block ${e ? "rt-token-selected" : ""}`,
      style: {
        background: u.text,
        color: "#fff",
        borderRadius: 10,
        padding: "0 6px",
        margin: "0 2px",
        fontWeight: 600,
        whiteSpace: "nowrap",
        fontSize: "inherit",
        lineHeight: "inherit"
      },
      onMouseDown: (p) => {
        var v;
        if (p.button !== 0 || !r.isEditable) return;
        p.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = i.state.doc.resolve(m), b = g.nodeAfter;
        b && lr.isSelectable(b) && i.dispatch(i.state.tr.setSelection(new lr(g))), (v = l.onTokenClick) == null || v.call(l, s, p.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ f("span", { className: "rt-token-nested", children: c }) : c
    }
  );
}, dp = Oc.extend({
  name: "token",
  selectable: !0,
  addOptions() {
    var n;
    return {
      ...(n = this.parent) == null ? void 0 : n.call(this),
      resolve: null,
      onTokenClick: null
    };
  },
  addNodeView() {
    return kc(up);
  },
  addAttributes() {
    return {
      field: {
        default: null,
        parseHTML: (n) => n.getAttribute("data-field"),
        renderHTML: (n) => n.field ? { "data-field": n.field } : {}
      },
      label: {
        default: null,
        parseHTML: (n) => n.getAttribute("data-label"),
        renderHTML: (n) => n.label ? { "data-label": n.label } : {}
      }
    };
  },
  parseHTML() {
    return [{ tag: 'span[data-type="token"]' }];
  },
  // Span wrapper + save-strip: this PM version has no bare-string spec
  // shortcut, so the atom serializes as `<span data-type="token">` and
  // `stripTokenWrappers` regex-strips it back to plain `{{key}}` on save —
  // the stripped output is the storage contract.
  renderHTML({ node: n, HTMLAttributes: e }) {
    return ["span", wc({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), fp = 240, hp = 280, pp = ({ props: n, onApi: e }) => {
  const t = Ri(), r = N(e);
  r.current = e, fe(() => {
    r.current(t);
  }, [t]);
  const i = N(null);
  fe(() => {
    var s;
    t.pointerDriven || bn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), fe(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = Br();
  return /* @__PURE__ */ f(_r.Provider, { value: t, children: /* @__PURE__ */ f(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: hp, maxHeight: fp },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ f("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ f(
        mp,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, mp = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = Rl({
    label: () => n.label,
    activate: t
  }), s = tt(), l = { padding: `${Y(8, 12, s)}px ${Y(12, 16, s)}px`, fontSize: Y(12, 14, s) };
  return /* @__PURE__ */ M(
    "div",
    {
      role: "option",
      "aria-selected": i,
      style: l,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${i ? "ui-item-highlighted" : ""}`,
      onPointerEnter: () => o(r),
      onClick: t,
      children: [
        /* @__PURE__ */ f("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ f("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ f("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
}, As = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ f(pp, { props: r, onApi: (i) => {
        n.api = i;
      } })
    ));
  }, t = () => {
    var r;
    n != null && n.props && ((r = n.unmount) == null || r.call(n), n.unmount = n.props.mount(n.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: i, y: o, placement: s, strategy: l }) => {
        var c, d;
        if (!n) return;
        const a = (d = (c = n.props) == null ? void 0 : c.clientRect) == null ? void 0 : d.call(c), u = a && !s.endsWith("-end") ? a.width : 0;
        n.holder.style.position = l, n.holder.style.left = `${i + u}px`, n.holder.style.top = `${o}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const i = document.createElement("div");
      i.style.zIndex = "10002";
      const o = Fc(i);
      n = { holder: i, root: o, unmount: null, props: r, api: null }, t(), e(r);
    },
    onUpdate(r) {
      n && (e(r), t());
    },
    onKeyDown({ event: r }) {
      if (!(n != null && n.props) || !n.api) return !1;
      const { items: i, command: o } = n.props;
      if (i.length === 0) return !1;
      const s = n.api, l = r.key;
      if (l === "ArrowDown" || l === "ArrowUp") {
        r.preventDefault();
        const a = s.highlightedIndex, u = l === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((a + u + i.length) % i.length, "keyboard"), !0;
      }
      if (l === "Enter" || l === "Tab") {
        if (l === "Enter" && an(r)) return !1;
        r.preventDefault();
        const a = s.highlightedIndex, u = a >= 0 ? a : 0, c = s.items[u];
        return c ? c.activate() : i[u] && o({ field: i[u].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      n && ((r = n.unmount) == null || r.call(n), n.root.unmount(), n.holder.remove(), n = null);
    }
  };
}, gp = tp.create({
  name: "reportTextStyle",
  priority: 102,
  addAttributes() {
    return {
      styleId: {
        default: null,
        parseHTML: (n) => n.getAttribute("data-text-style"),
        renderHTML: (n) => n.styleId ? { "data-text-style": n.styleId } : {}
      }
    };
  },
  parseHTML() {
    return [{ tag: "span[data-text-style]" }];
  },
  renderHTML({ HTMLAttributes: n }) {
    return ["span", n, 0];
  }
}), si = new cn("retainedSelectionHighlight"), yp = nn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new vn({
        key: si,
        state: {
          init: () => ({ held: !1, decorations: Wr.empty }),
          apply(n, e) {
            const t = n.getMeta(si), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Wr.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Wr.empty : Wr.create(n.doc, [Ec.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = si.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), ig = {
  bold: !1,
  italic: !1,
  underline: !1,
  strike: !1,
  link: !1,
  color: "",
  fontFamily: "",
  fontSize: "",
  textStyle: "",
  hasSelection: !1,
  fontFamilyMixed: !1,
  fontSizeMixed: !1,
  textStyleMixed: !1
};
function Ua(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function bp(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Ua(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const vp = ot.forwardRef(({
  value: n,
  onChange: e,
  placeholder: t,
  disabled: r,
  className: i,
  label: o,
  labelledBy: s,
  onStateChange: l,
  resolveToken: a,
  suggestionItems: u,
  attributeItems: c,
  onTokenClick: d,
  onSelectionChange: h
}, p) => {
  const m = _t(), g = (m == null ? void 0 : m.mode) ?? "dark", b = (m == null ? void 0 : m.accent) ?? "zinc", v = N(a);
  v.current = a;
  const x = N(u);
  x.current = u;
  const C = N(c);
  C.current = c;
  const S = N(d);
  S.current = d;
  const T = N(h);
  T.current = h;
  const k = N(null), I = N(null), B = N(e);
  B.current = e;
  const w = N(r);
  w.current = r;
  const O = N(l);
  O.current = l;
  const R = N(null), _ = ($) => {
    var P;
    const K = $.getAttributes("textStyle"), he = $.getAttributes("reportTextStyle"), { from: E, to: X, empty: L } = $.state.selection;
    let ie = !1, U = !1, ge = !1;
    if (!L) {
      const Te = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set(), Ie = /* @__PURE__ */ new Set();
      $.state.doc.nodesBetween(E, X, (Be) => {
        if (!Be.isText) return;
        const $e = Be.marks.find((Fe) => Fe.type.name === "textStyle");
        Te.add(($e == null ? void 0 : $e.attrs.fontFamily) || ""), pe.add(($e == null ? void 0 : $e.attrs.fontSize) || "");
        const xe = Be.marks.find((Fe) => Fe.type.name === "reportTextStyle");
        Ie.add((xe == null ? void 0 : xe.attrs.styleId) || "");
      }), ie = Te.size > 1, U = pe.size > 1, ge = Ie.size > 1;
    }
    const Z = {
      bold: $.isActive("bold"),
      italic: $.isActive("italic"),
      underline: $.isActive("underline"),
      strike: $.isActive("strike"),
      link: $.isActive("link"),
      color: K.color || "",
      fontFamily: K.fontFamily || "",
      fontSize: K.fontSize || "",
      textStyle: he.styleId || "",
      hasSelection: !L,
      fontFamilyMixed: ie,
      fontSizeMixed: U,
      textStyleMixed: ge
    }, ce = R.current;
    ce && ce.bold === Z.bold && ce.italic === Z.italic && ce.underline === Z.underline && ce.strike === Z.strike && ce.link === Z.link && ce.color === Z.color && ce.fontFamily === Z.fontFamily && ce.fontSize === Z.fontSize && ce.textStyle === Z.textStyle && ce.hasSelection === Z.hasSelection && ce.fontFamilyMixed === Z.fontFamilyMixed && ce.fontSizeMixed === Z.fontSizeMixed && ce.textStyleMixed === Z.textStyleMixed || (R.current = Z, (P = O.current) == null || P.call(O, Z));
  }, V = ($) => {
    var L;
    const K = $.state.selection;
    let he = null;
    K instanceof lr && K.node.type.name === "token" ? (he = { key: K.node.attrs.field ?? "", pos: K.from }, k.current = K.from) : k.current != null && (k.current = $.state.tr.mapping.map(k.current));
    const E = I.current, X = E && he && E.key === he.key && E.pos === he.pos;
    !E && !he || X || (I.current = he, (L = T.current) == null || L.call(T, he));
  }, W = ($) => {
    const K = lp(ap($));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(K) ? "" : K;
  }, re = ot.useMemo(() => {
    const $ = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: E }) => {
        var X;
        return ((X = x.current) == null ? void 0 : X.call(x, E)) ?? [];
      },
      command: ({ editor: E, range: X, props: L }) => {
        E.chain().focus().insertContentAt(X, { type: "token", attrs: { field: L.field } }).run();
      },
      render: As
    }, K = dp.configure({
      resolve: v.current ?? null,
      suggestion: $,
      onTokenClick: (E, X, L) => {
        var ie;
        k.current = L, (ie = S.current) == null || ie.call(S, E, X, L);
      }
    }), he = nn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Pc({
            pluginKey: new cn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: E, range: X }) => Ua(E, X.from) != null,
            items: ({ editor: E, query: X }) => {
              var ie;
              const L = bp(E);
              return L ? ((ie = C.current) == null ? void 0 : ie.call(C, L.chipKey, X)) ?? [] : [];
            },
            command: ({ editor: E, range: X, props: L }) => {
              E.chain().focus().insertContentAt(X, { type: "token", attrs: { field: L.field } }).run();
            },
            render: As
          })
        ];
      }
    });
    return [K, he];
  }, []), le = ot.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), oe = ot.useMemo(
    () => le ? { attributes: le } : void 0,
    [le]
  ), D = Cc({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...oe ? { editorProps: oe } : {},
    extensions: [
      Mc,
      Ac.configure({ placeholder: t }),
      Rc,
      Ic,
      Dc,
      gp,
      yp,
      $c,
      zc,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Lc.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...re
    ],
    content: Ms(n || ""),
    editable: !r,
    onUpdate: ({ editor: $ }) => {
      B.current(W($.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: $ }) => {
      _($), V($);
    }
  });
  return fe(() => {
    if (!D || D.isFocused) return;
    W(D.getHTML()) !== n && (R.current = null, D.commands.setContent(Ms(n || ""), { emitUpdate: !1 }), _(D));
  }, [n, D]), fe(() => {
    D && D.setEditable(!r);
  }, [r, D]), fe(() => {
    D && (R.current = null, _(D), V(D));
  }, [D]), Ws(p, () => ({
    exec: ($, K, he) => {
      if (!D || w.current) return;
      const E = D.chain(), X = (he == null ? void 0 : he.focus) === !1 ? E : E.focus();
      switch ($) {
        case "bold":
          X.toggleBold().run();
          break;
        case "italic":
          X.toggleItalic().run();
          break;
        case "underline":
          X.toggleUnderline().run();
          break;
        case "strikeThrough":
          X.toggleStrike().run();
          break;
        case "foreColor":
          K && X.setColor(K).run();
          break;
        case "unsetColor":
          X.unsetColor().run();
          break;
        case "fontFamily":
          K && X.setFontFamily(K).run();
          break;
        case "unsetFontFamily":
          X.unsetFontFamily().run();
          break;
        case "fontSize":
          K && X.setFontSize(K).run();
          break;
        case "unsetFontSize":
          X.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          K && X.setMark("reportTextStyle", { styleId: K }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          X.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          X.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          K && X.extendMarkRange("link").setLink({ href: K }).run();
          break;
        case "unlink":
          X.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: ($) => D == null ? void 0 : D.commands.focus($),
    insertToken: ($) => {
      !D || w.current || D.chain().focus().insertContent({ type: "token", attrs: { field: $ } }).run();
    },
    replaceToken: ($) => {
      if (!D || w.current) return;
      const K = k.current;
      K != null && D.commands.command(({ tr: he }) => {
        const E = he.doc.nodeAt(K);
        if (!E || E.type.name !== "token") return !1;
        he.setNodeMarkup(K, void 0, { field: $ });
        const X = he.doc.resolve(K);
        return X.nodeAfter && X.nodeAfter.type.name === "token" && he.setSelection(new lr(X)), !0;
      });
    },
    holdSelectionHighlight: ($) => {
      !D || D.isDestroyed || D.view.dispatch(D.state.tr.setMeta(si, { held: $ }));
    }
  }), [D]), /* @__PURE__ */ f("div", { "data-mode": g, "data-accent": b, className: "contents", children: /* @__PURE__ */ f(Nc, { editor: D, className: `richtext-editor ${i || ""}` }) });
});
vp.displayName = "RichTextEditor";
const xp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], wp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Rs = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ f("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ f("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), kp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ne(!1), s = _t();
  s == null || s.mode;
  const l = Ai(s);
  return /* @__PURE__ */ f(
    Hr,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ M("button", { type: "button", disabled: e, className: `${sd} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ f("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ f("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ f(un, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: xp.map((a) => /* @__PURE__ */ f(Zn, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ f("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, Sp = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ne(!1), o = Ii(), s = _t(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Ai(s), [u, c] = ne(""), d = () => {
    var p;
    const h = u.trim();
    h && ((p = n.current) == null || p.exec("link", h), i(!1));
  };
  return /* @__PURE__ */ f(
    Hr,
    {
      open: r,
      onOpenChange: i,
      theme: a,
      width: "w-64",
      trigger: /* @__PURE__ */ f(
        Ye,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (h) => h.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ f(dc, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ M("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ f(
          "input",
          {
            value: u,
            onChange: (h) => c(h.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (h) => {
              if (h.key === "Enter") {
                if (h.preventDefault(), an(h)) return;
                d();
              }
            },
            style: o.input,
            className: id + " w-full"
          }
        ),
        /* @__PURE__ */ M("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ f(Ye, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ f(
            Ye,
            {
              theme: l,
              onClick: () => {
                var h;
                (h = n.current) == null || h.exec("unlink"), i(!1);
              },
              style: o.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, og = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = ne(!1), d = (C, S) => {
    var T;
    return (T = n.current) == null ? void 0 : T.exec(C, S);
  }, h = Ii(), p = _t(), m = (p == null ? void 0 : p.mode) ?? "dark", g = Ai(p), b = (C) => !!(r != null && r[C]), v = "flex items-center gap-1 shrink-0", x = a ? /* @__PURE__ */ f("div", { className: Fl }) : null;
  return /* @__PURE__ */ M("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ M("div", { className: v, children: [
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ f(Ye, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || b("bold"), disabled: e || b("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("bold"), style: { ...h.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ f(Ye, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || b("italic"), disabled: e || b("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("italic"), style: { ...h.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ f(Gn, { content: "Underline", children: /* @__PURE__ */ f(Ye, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("underline"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(ac, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ f(Gn, { content: "Strikethrough", children: /* @__PURE__ */ f(Ye, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("strikeThrough"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(cc, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ f("div", { className: v, children: /* @__PURE__ */ f(Sp, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ f("div", { className: v, children: /* @__PURE__ */ f(
      Hr,
      {
        open: u,
        onOpenChange: c,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ M(Ye, { theme: m, disabled: e, style: h.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ f("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ f(Rs, {}),
          /* @__PURE__ */ f(un, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ M("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ f(
            "button",
            {
              onClick: () => {
                d("unsetColor"), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ f(Rs, { className: "w-3.5 h-3.5" })
            }
          ),
          wp.map((C) => /* @__PURE__ */ f(
            "button",
            {
              onClick: () => {
                d("foreColor", C), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${C === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: C },
              title: C
            },
            C
          ))
        ] })
      }
    ) }),
    (o || s || l) && /* @__PURE__ */ M(st, { children: [
      x,
      /* @__PURE__ */ M("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ f(kp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ M("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ f(Gn, { content: "Clear formatting", children: /* @__PURE__ */ f(
            Ye,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...h.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ f(uc, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ M(st, { children: [
      x,
      /* @__PURE__ */ f("div", { className: v, children: i })
    ] })
  ] });
};
function Fo(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Cp(n, e, t, r, i) {
  return Fo(n + e * i, t, r);
}
const Np = 2;
function Tp(n, e, t, r, i) {
  return Fo(n + Math.trunc(e / Np) * i, t, r);
}
const Ep = 3;
function sg({
  value: n,
  min: e,
  max: t,
  fallback: r,
  onCommit: i,
  step: o = 1,
  readOnly: s,
  disabled: l,
  ariaLabel: a,
  className: u,
  title: c,
  placeholder: d,
  theme: h
}) {
  const [p, m] = ne(null), [g, b] = ne(!1), v = N(!1), x = N(null), C = N(null), S = N(null), T = tt(), k = Ll(), I = u === void 0;
  fe(() => () => {
    var D;
    return (D = x.current) == null ? void 0 : D.call(x);
  }, []), et(() => {
    const D = S.current, $ = C.current;
    !I && D && $ && ($.style.color = getComputedStyle(D).color);
  }, [I, u]), fe(() => {
    v.current || m(null);
  }, [n]);
  const B = n ?? r, w = p !== null ? p : n != null ? String(n) : d ? "" : String(r), O = (D) => Fo(D, e, t), R = (D) => {
    const $ = Cp(B, D, e, t, o);
    $ !== B && (v.current && m(String($)), i($));
  }, _ = (D) => {
    if (l || s || D.pointerType !== "mouse" || D.button !== 0) return;
    const $ = D.currentTarget, K = D.clientY, he = B;
    let E = he, X = !1;
    const L = (U) => {
      const ge = K - U.clientY;
      if (!X) {
        if (Math.abs(ge) < Ep) return;
        X = !0, $.blur(), $.style.userSelect = "none";
      }
      const Z = Tp(he, ge, e, t, o);
      Z !== E && (E = Z, i(Z));
    }, ie = () => {
      x.current = null, window.removeEventListener("pointermove", L), window.removeEventListener("pointerup", ie), window.removeEventListener("pointercancel", ie), $.style.userSelect = "", X && $.blur();
    };
    x.current = ie, window.addEventListener("pointermove", L), window.addEventListener("pointerup", ie), window.addEventListener("pointercancel", ie);
  }, V = (D) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": D === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || (D === 1 ? B >= t : B <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: ($) => $.preventDefault(),
    onClick: () => R(D)
  }), W = I ? Y(22, 30, T) : Y(16, 22, T), re = I ? Y(14, 18, T) : Y(11, 15, T), le = Math.max(0, Math.ceil((24 - (W - 2)) / 2)), oe = Math.round(Y(11, 5, T));
  return /* @__PURE__ */ M(
    "span",
    {
      ref: C,
      className: `ui-number ${I ? "ui-number-box" : ""}`,
      ...h ? { "data-theme": h } : {},
      children: [
        /* @__PURE__ */ f(
          "input",
          {
            ref: S,
            type: "number",
            "aria-label": a,
            title: c,
            placeholder: d,
            value: w,
            readOnly: s,
            disabled: l,
            className: u ?? "ui-input w-20",
            style: {
              ...I ? { ...k, minHeight: Y(28, 36, T) } : {},
              paddingRight: W + 2,
              cursor: l || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              v.current = !0, b(!0);
            },
            onChange: (D) => {
              const $ = D.target.value;
              m($);
              const K = parseInt($, 10);
              $ !== "" && !Number.isNaN(K) && i(O(K));
            },
            onBlur: () => {
              if (v.current = !1, b(!1), p === null) return;
              const D = parseInt(p, 10);
              Number.isNaN(D) || i(O(D)), m(null);
            },
            onKeyDown: (D) => {
              if (D.key === "Enter") {
                if (an(D)) return;
                D.target.blur();
              }
              D.key === "Escape" && (m(null), D.target.blur()), !s && !l && (D.key === "ArrowUp" || D.key === "ArrowDown") && (D.preventDefault(), R(D.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: _
          }
        ),
        /* @__PURE__ */ M(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: W,
              "--ui-number-step-hit-x": `${le}px`,
              "--ui-number-step-overhang": `${oe}px`
            },
            children: [
              /* @__PURE__ */ f("button", { ...V(1), className: "ui-number-step", children: /* @__PURE__ */ f(fc, { style: { width: re, height: re } }) }),
              /* @__PURE__ */ f("button", { ...V(-1), className: "ui-number-step", children: /* @__PURE__ */ f(un, { style: { width: re, height: re } }) })
            ]
          }
        )
      ]
    }
  );
}
function lg({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = tt(), h = En({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), p = Y(14, 16, d), m = { width: p, height: p }, g = Y(10, 12, d);
  return /* @__PURE__ */ M("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: h, children: [
      /* @__PURE__ */ M(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ f(ai, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ f(un, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ f("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ f("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ f("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ f("div", { className: "shrink-0", children: s })
    ] }),
    !i && c && /* @__PURE__ */ f("div", { className: l || "ui-card-band border-t p-1.5 space-y-1", children: c })
  ] });
}
function Mp({
  label: n,
  disabled: e = !1,
  title: t = "Drag to reorder",
  className: r = "",
  style: i,
  ref: o,
  ...s
}) {
  return /* @__PURE__ */ f(
    "button",
    {
      ...s,
      ref: o,
      type: "button",
      disabled: e,
      "aria-label": `Drag ${n} to reorder`,
      "aria-keyshortcuts": e ? void 0 : "ArrowUp ArrowDown",
      title: t,
      "data-drag-grip": "",
      style: { touchAction: "none", ...i },
      className: `flex shrink-0 mx-auto p-1 rounded text-[color:var(--ui-text-faint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${e ? "cursor-not-allowed opacity-40" : "cursor-grab active:cursor-grabbing hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]"} ${r}`,
      children: /* @__PURE__ */ f(hc, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Ja = 4;
function Ap(n, e, t = Ja) {
  return Math.hypot(n, e) >= t;
}
function Is(n, e, t) {
  const r = n.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let i = null, o = 1 / 0;
  for (const s of n) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const l = s.top + s.height / 2, a = Math.abs(l - t);
    a < o && (o = a, i = s.key);
  }
  return i;
}
function Rp(n, e, t, r, i) {
  const o = /* @__PURE__ */ new Map(), s = n.find((c) => c.key === e);
  if (!s || !s.draggable) return o;
  o.set(e, { translateY: r, kind: "active" });
  const l = n.filter((c) => c.draggable && c.zone === s.zone).map((c) => c.key), a = l.indexOf(e), u = l.indexOf(t);
  if (a < 0 || u < 0 || a === u) return o;
  if (a < u)
    for (let c = a + 1; c <= u; c++) o.set(l[c], { translateY: -i, kind: "shifted" });
  else
    for (let c = u; c < a; c++) o.set(l[c], { translateY: i, kind: "shifted" });
  return o;
}
function Ip({
  rows: n,
  rowElement: e,
  onReorder: t
}) {
  const r = N(n);
  r.current = n;
  const i = N(e);
  i.current = e;
  const o = N(t);
  o.current = t;
  const s = N(null), [l, a] = ne(null), u = te((h) => {
    const p = h.grip.ownerDocument.defaultView ?? window;
    p.removeEventListener("pointermove", h.onMove, !0), p.removeEventListener("pointerup", h.onUp, !0), p.removeEventListener("pointercancel", h.onCancel, !0), p.removeEventListener("keydown", h.onKey, !0), h.grip.removeEventListener("lostpointercapture", h.onLost), h.activated && h.doc && (h.doc.body.style.userSelect = h.prevUserSelect);
    try {
      h.grip.hasPointerCapture(h.pointerId) && h.grip.releasePointerCapture(h.pointerId);
    } catch {
    }
    s.current === h && (s.current = null), a(null);
  }, []);
  fe(() => () => {
    const h = s.current;
    h && u(h);
  }, [u]);
  const c = te((h) => ({
    onPointerDown: (p) => {
      if (s.current || !p.isPrimary || p.pointerType === "mouse" && p.button !== 0) return;
      const m = r.current.find((C) => C.key === h);
      if (!m || m.draggable === !1) return;
      const g = p.currentTarget, b = g.ownerDocument, v = b.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const x = {
        pointerId: p.pointerId,
        key: h,
        grip: g,
        startX: p.clientX,
        startY: p.clientY,
        rows: r.current,
        activated: !1,
        geometry: null,
        doc: null,
        prevUserSelect: ""
      };
      x.onMove = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        const S = C.clientX - x.startX, T = C.clientY - x.startY;
        if (!x.activated) {
          if (!Ap(S, T, Ja)) return;
          const O = x.rows.map((_) => {
            var re;
            if (!(_.draggable !== !1)) return { key: _.key, zone: _.zone, draggable: !1, top: 0, height: 0 };
            const W = (re = i.current(_.key)) == null ? void 0 : re.getBoundingClientRect();
            return {
              key: _.key,
              zone: _.zone,
              draggable: !0,
              top: (W == null ? void 0 : W.top) ?? 0,
              height: (W == null ? void 0 : W.height) ?? 0
            };
          }), R = O.find((_) => _.key === x.key);
          if (!R || R.height <= 0) {
            u(x);
            return;
          }
          x.activated = !0, x.geometry = O, x.doc = b, x.prevUserSelect = b.body.style.userSelect, b.body.style.userSelect = "none";
        }
        C.preventDefault();
        const k = x.geometry, I = k.find((O) => O.key === x.key), B = I.top + I.height / 2 + (C.clientY - x.startY), w = Is(k, x.key, B) ?? x.key;
        a({ key: x.key, overKey: w, deltaY: C.clientY - x.startY, geometry: k });
      }, x.onUp = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        if (!x.activated) {
          u(x);
          return;
        }
        C.preventDefault();
        const S = x.geometry, T = S.find((B) => B.key === x.key), k = T ? Is(S, x.key, T.top + T.height / 2 + (C.clientY - x.startY)) ?? x.key : x.key, I = x.key;
        u(x), k !== I && o.current(I, k);
      }, x.onCancel = (C) => {
        s.current !== x || C.pointerId !== x.pointerId || u(x);
      }, x.onKey = (C) => {
        C.key !== "Escape" || s.current !== x || (C.preventDefault(), C.stopPropagation(), C.stopImmediatePropagation(), u(x));
      }, x.onLost = () => {
        s.current === x && u(x);
      }, s.current = x, v.addEventListener("pointermove", x.onMove, !0), v.addEventListener("pointerup", x.onUp, !0), v.addEventListener("pointercancel", x.onCancel, !0), v.addEventListener("keydown", x.onKey, !0), g.addEventListener("lostpointercapture", x.onLost);
      try {
        g.setPointerCapture(p.pointerId);
      } catch {
      }
    }
  }), [u]), d = te((h) => {
    if (!l) return;
    const p = l.geometry.find((b) => b.key === l.key);
    if (!p) return;
    if (h === l.key)
      return {
        transform: `translateY(${Math.round(l.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = Rp(
      l.geometry,
      l.key,
      l.overKey,
      l.deltaY,
      p.height
    ).get(h);
    if (!(!g || g.kind !== "shifted"))
      return {
        transform: `translateY(${Math.round(g.translateY)}px)`,
        transition: "transform 160ms ease",
        position: "relative",
        zIndex: 1
      };
  }, [l]);
  return {
    draggingKey: (l == null ? void 0 : l.key) ?? null,
    overKey: (l == null ? void 0 : l.overKey) ?? null,
    gripProps: c,
    rowStyle: d
  };
}
const Dp = "a[href], area[href], button, input, select, textarea, [tabindex]";
function Ds(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function Ga(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function Xa(n, e) {
  if (e && Ds(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(Dp))
      if (Ds(r)) {
        r.focus();
        return;
      }
  }
}
function Bo({
  expanded: n,
  collapsedWidth: e,
  expandedWidth: t,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: s = !1,
  stretch: l = !1,
  className: a = "",
  style: u,
  ...c
}) {
  const d = N(null), h = N(null), [p, m] = ne(null), g = (k) => {
    d.current = k, typeof o == "function" ? o(k) : o && (o.current = k);
  };
  et(() => {
    if (n) return;
    const k = d.current;
    if (!k || (h.current = k.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const I = new ResizeObserver(() => {
      h.current = k.getBoundingClientRect().width;
    });
    return I.observe(k), () => I.disconnect();
  }, [n]), et(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(h.current);
    const k = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(k);
  }, [n, e]);
  const [b, v] = ne(!1), [x, C] = ne(null), S = N(!1);
  et(() => {
    if (n) {
      S.current = !0, v(!1), C(null);
      return;
    }
    if (!S.current || e !== "auto") return;
    S.current = !1, v(!0);
    let k = 0, I = 0;
    return (() => {
      var R;
      const w = (R = d.current) == null ? void 0 : R.firstElementChild, O = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      O > 0 ? (k = requestAnimationFrame(() => C(O)), I = window.setTimeout(() => {
        v(!1), C(null);
      }, Lt + 30)) : v(!1);
    })(), () => {
      cancelAnimationFrame(k), window.clearTimeout(I);
    };
  }, [n, e]);
  const T = n ? p ?? t : b ? x ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ M(
    "div",
    {
      ...c,
      ref: g,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${a}`,
      style: {
        ...u,
        width: l ? "100%" : T,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ f(
          "div",
          {
            className: `${l ? "w-full" : e === "auto" ? "w-auto" : "w-full"} origin-left ${n ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
            style: {
              transform: n ? "scaleX(0.98)" : "scaleX(1)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": n,
            inert: n,
            children: r
          }
        ),
        /* @__PURE__ */ f(
          "div",
          {
            className: `absolute inset-0 origin-left ${n ? "opacity-100" : "opacity-0 pointer-events-none"} motion-reduce:transition-none`,
            style: {
              transform: n ? "scaleX(1)" : "scaleX(0.96)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": !n,
            inert: !n,
            children: i
          }
        )
      ]
    }
  );
}
function $p({
  value: n,
  onChange: e,
  triggerLabel: t = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: o = 88,
  expandedWidth: s = 200,
  variant: l = "subtle",
  triggerCollapse: a = !1,
  iconWithLabel: u = !0,
  triggerReveal: c = !1,
  theme: d,
  active: h = !1,
  autoFocus: p = !1,
  onExpandedChange: m,
  stretch: g = !1,
  actions: b,
  leadingIcon: v,
  showClear: x = !0,
  onSubmit: C,
  onCancel: S,
  cancelOnEscape: T = !1,
  cancelOnOutside: k = !1,
  className: I = "",
  "aria-label": B
}) {
  const [w, O] = ne(p), R = N(w);
  R.current = w;
  const _ = N(null), V = N(null), W = N(null), re = il(), le = tt(), oe = Y(9, 13, le), D = te((P) => {
    R.current !== P && (R.current = P, O(P), m == null || m(P));
  }, [m]), $ = te((P = !1) => {
    var Te;
    D(!1), (Te = V.current) == null || Te.blur(), P && requestAnimationFrame(() => {
      var pe;
      return (pe = W.current) == null ? void 0 : pe.focus();
    });
  }, [D]), K = te(() => {
    const P = V.current;
    if (!P) return;
    P.focus({ preventScroll: !0 });
    const Te = P.value.length;
    P.setSelectionRange(Te, Te);
  }, []), he = te(() => {
    R.current || xc(() => D(!0)), K();
  }, [D, K]);
  fe(() => {
    p && !R.current && D(!0);
  }, [p, D]), et(() => {
    p && w && K();
  }, [p, w, K]), fe(() => {
    var pe;
    if (!w) return;
    const P = ((pe = _.current) == null ? void 0 : pe.ownerDocument) ?? document, Te = (Ie) => {
      var $e;
      const Be = Ie.target;
      Be && (($e = _.current) != null && $e.contains(Be) || (k && (S == null || S()), $()));
    };
    return P.addEventListener("pointerdown", Te, !0), () => P.removeEventListener("pointerdown", Te, !0);
  }, [w, $, k, S]);
  const E = te((P) => {
    var pe;
    if (!w) return;
    const Te = P.relatedTarget;
    Te && ((pe = _.current) != null && pe.contains(Te)) || (k && (S == null || S()), $());
  }, [w, $, k, S]), X = te((P) => {
    if (P.key === "Enter") {
      if (P.preventDefault(), an(P)) return;
      C == null || C(n), $(!0);
      return;
    }
    P.key === "Escape" && (P.preventDefault(), P.stopPropagation(), T ? S == null || S() : e(""), $(!0));
  }, [e, $, T, S, C, n]), L = r === void 0 ? /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) : r, ie = v === void 0 ? L : v, Z = 8 + (((b == null ? void 0 : b.length) || 0) + (x && n ? 1 : 0)) * (re.box + 2), ce = (P) => /* @__PURE__ */ f(
    "span",
    {
      style: { width: re.icon, height: re.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: P
    }
  );
  return /* @__PURE__ */ f(
    Bo,
    {
      expanded: w,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: _,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": w ? "true" : "false",
      className: I,
      onBlur: E,
      trigger: /* @__PURE__ */ f(
        Ye,
        {
          ref: W,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: L,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: h,
          keepLabelOnActive: !0,
          onClick: he,
          className: `${a ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": B || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ M(st, { children: [
        ie && /* @__PURE__ */ f(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: oe, width: re.icon, height: re.icon },
            children: ce(ie)
          }
        ),
        /* @__PURE__ */ f(
          "input",
          {
            ref: V,
            value: n,
            onChange: (P) => e(P.target.value),
            onKeyDown: X,
            placeholder: i,
            "aria-label": B || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: ie ? oe + re.icon + 6 : 10, paddingRight: Z },
            className: `${Fn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ M("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          b == null ? void 0 : b.map((P) => /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": P.label,
              title: P.label,
              tabIndex: w ? 0 : -1,
              onMouseDown: (Te) => Te.preventDefault(),
              onClick: () => {
                P.onClick(n, { close: () => $(!0) }), P.keepOpen || $(!0);
              },
              style: { width: re.box, height: re.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": P.key,
              children: ce(P.icon)
            },
            P.key
          )),
          x && n && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: w ? 0 : -1,
              onClick: () => {
                var P;
                e(""), (P = V.current) == null || P.focus({ preventScroll: !0 });
              },
              style: { width: re.box, height: re.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ f(jn, { size: re.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function ag({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ f(Ni, { className: "w-3.5 h-3.5" }),
  fieldIcon: t = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: s = !0,
  clearOnCancel: l = !0,
  onChange: a,
  value: u,
  variant: c = "primary",
  triggerCollapse: d = !1,
  iconWithLabel: h = !0,
  ...p
}) {
  const m = (v) => {
    i == null || i(v), s && a("");
  }, g = () => {
    o == null || o(), l && a("");
  }, b = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ f(
    $p,
    {
      ...p,
      value: u,
      onChange: a,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: h,
      leadingIcon: t,
      actions: b,
      showClear: !1,
      variant: c,
      onSubmit: i ? m : void 0,
      onCancel: o ? g : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function Lp(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function zp(n, e, t) {
  if (t.length === 0) return { matched: !1 };
  const r = n.label.toLowerCase(), i = (n.detail || "").toLowerCase(), o = ((e == null ? void 0 : e.label) || "").toLowerCase(), s = n.fields || [], l = [
    r,
    i,
    o,
    n.keywords || "",
    ...s.map((a) => a.value.toLowerCase())
  ].join(`
`);
  if (!t.every((a) => l.includes(a))) return { matched: !1 };
  if (t.every((a) => r.includes(a) || o.includes(a))) return { matched: !0 };
  for (const a of t) {
    const u = s.find((c) => c.value.toLowerCase().includes(a));
    if (u) {
      const c = u.value.trim();
      return { matched: !0, detail: `${u.label}: ${c.length > 48 ? `${c.slice(0, 47)}…` : c}` };
    }
    if (i.includes(a)) return { matched: !0, detail: n.detail };
  }
  return { matched: !0 };
}
function Qa(n, e, t) {
  const r = Lp(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = zp(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function Pp(n) {
  var c;
  const { hits: e, visibleGroups: t, hasQuery: r } = Qa(n.items, n.groups, n.query), i = [];
  n.query.trim();
  const o = n.items.filter((d) => d.pinned), s = n.items.filter((d) => !d.pinned), l = e.filter((d) => d.item.pinned), a = e.filter((d) => !d.item.pinned);
  if (!r) {
    for (const d of o) i.push({ kind: "item", hit: { item: d } });
    if (n.browseAll) {
      for (const d of s) i.push({ kind: "item", hit: { item: d } });
      return i;
    }
    if (n.browseGroups !== !1)
      for (const d of t) {
        i.push({ kind: "group", group: d });
        const h = ((c = n.expandedGroups) == null ? void 0 : c.has(d.key)) ?? !1;
        if (n.includeGroupItems)
          for (const p of s)
            p.group === d.key && i.push({ kind: "item", hit: { item: p }, hidden: !h });
        else if (h)
          for (const p of s)
            p.group === d.key && i.push({ kind: "item", hit: { item: p } });
      }
    return i;
  }
  for (const d of l) i.push({ kind: "item", hit: d });
  const u = /* @__PURE__ */ new Set();
  for (const d of t) {
    i.push({ kind: "group", group: d }), u.add(d.key);
    for (const h of a)
      h.item.group === d.key && i.push({ kind: "item", hit: h });
  }
  for (const d of a)
    (!d.item.group || !u.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (n.emptyActionLabels || []).forEach((d, h) => {
    i.push({ kind: "action", label: d, actionIndex: h });
  })), i;
}
function Op({
  items: n,
  groups: e = [],
  mode: t = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: o,
  triggerVariant: s = "primary",
  triggerClassName: l,
  placeholder: a = "Search…",
  query: u,
  onQueryChange: c,
  onSelect: d,
  onSelectGroup: h,
  onClose: p,
  closeOnSelect: m = !0,
  openOnFocus: g = !0,
  expandableGroups: b = !1,
  browseExpanded: v = !1,
  groupExpandMode: x = "multiple",
  browseAll: C = !1,
  selectedId: S,
  autoFocus: T = !0,
  collapsedWidth: k = 128,
  expandedWidth: I = 288,
  panelWidth: B,
  panelMinWidth: w,
  keepAllRows: O = !1,
  maxMenuHeight: R = 420,
  theme: _ = "light",
  morph: V = !0,
  emptyTitle: W,
  emptyHint: re,
  renderEmpty: le,
  emptyActions: oe,
  leadingActions: D,
  hideLeadingOnEmpty: $ = !1,
  footerActions: K,
  fieldActions: he,
  multiple: E,
  open: X,
  onOpenChange: L,
  hideTrigger: ie = !1,
  anchorRef: U,
  portalTarget: ge,
  renderTrigger: Z,
  renderItem: ce,
  highlightOnOpen: P = !0,
  ref: Te
}) {
  const pe = u !== void 0, Ie = sr(), [Be, $e] = ne(""), xe = pe ? u : Be, Fe = te((y) => {
    pe || $e(y), c == null || c(y);
  }, [pe, c]), H = X !== void 0, [F, Se] = ne(!1), ue = H ? X : F, Ae = te((y) => {
    H || Se(y), L == null || L(y);
  }, [H, L]), [Ne, we] = ne(t === "inline"), nt = We(() => e.map((y) => y.key).join("\0"), [e]), Ue = We(() => new Set(nt ? nt.split("\0") : []), [nt]), [_e, pt] = ne(() => v ? Ue : /* @__PURE__ */ new Set()), [lt, q] = ne(!1), [ee, Ke] = ne(0), Ee = N(!1), kt = N(null), yt = N(null), Xe = te((y, j = "keyboard") => {
    Ee.current = j === "pointer", Ke(y);
  }, []), at = N(null), Mt = N(null), Ht = N(null), rt = N(null), Kt = N(null), Ze = N(0), It = ho(), Ot = mr(), bt = Br(), Dt = So(), Ft = ku(), z = Tl(), J = il(), Oe = 8 + (((he == null ? void 0 : he.length) || 0) + (xe ? 1 : 0)) * (J.box + 2), [Le, Et] = ne({ top: 0, left: 0, maxH: 288, ready: !1 }), [ct, mt] = ne(0);
  fl({
    anchorRef: U ?? at,
    panelRef: rt,
    open: ue,
    maxHeight: R,
    anchorRectRef: Kt,
    onPosition: (y) => Et({ top: y.top, left: y.left, maxH: y.maxH, ready: y.ready })
  }), fe(() => {
    const y = (U == null ? void 0 : U.current) ?? at.current;
    !ue || !y || mt(y.getBoundingClientRect().width);
  }, [ue, Ne, U]);
  const [vt, qt] = ne(!1);
  fe(() => {
    ue && qt(!0);
  }, [ue]);
  const xn = Mi({
    visible: ue,
    morph: V,
    anchor: () => {
      var y;
      return ((y = (U == null ? void 0 : U.current) ?? at.current) == null ? void 0 : y.getBoundingClientRect()) ?? null;
    },
    ref: rt,
    cloneOnUnmount: !0,
    onClosed: () => qt(!1)
  }), wn = (oe || []).map(
    (y) => typeof y.label == "function" ? y.label(xe) : y.label
  ), je = We(
    () => Pp({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: O ? "" : xe,
      browseGroups: g || v || b,
      browseAll: C,
      expandedGroups: _e,
      emptyActionLabels: wn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, xe, O, g, v, b, C, _e, wn.join("\0")]
  ), A = We(
    () => (D || []).map((y, j) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(xe) : y.label,
      actionIndex: j,
      source: "leading"
    })),
    [D, xe]
  ), de = We(
    () => (K || []).map((y, j) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(xe) : y.label,
      actionIndex: j,
      source: "footer"
    })),
    [K, xe]
  ), ye = je.some((y) => y.kind === "empty"), ze = A.length > 0 && !($ && ye), ke = ze ? A.length : 0, Pe = We(
    () => [...ze ? A : [], ...je, ...de],
    [ze, A, je, de]
  ), qe = !!h || b && !xe.trim(), He = We(
    () => Pe.map((y, j) => ({ row: y, index: j })).filter((y) => !(y.row.kind === "empty" || y.row.kind === "item" && y.row.hidden || y.row.kind === "group" && !qe)),
    [Pe, qe]
  ), xt = (b || v) && !xe.trim(), Gt = ue && ee >= 0 && He.some((y) => y.index === ee) ? `${Ie}-opt-${ee}` : void 0, Ve = !!E, kn = We(
    () => n.filter((y) => y.checkable !== !1).map((y) => y.id),
    [n]
  ), Vt = We(() => xe.trim() ? Qa(n, e, xe).hits.filter((y) => y.item.checkable !== !1).map((y) => y.item.id) : kn, [n, e, xe, kn]), At = We(() => new Set(Vt), [Vt]), Me = xl({
    mode: (E == null ? void 0 : E.mode) ?? "draft",
    selectedIds: (E == null ? void 0 : E.selectedIds) ?? kl,
    itemIds: kn,
    visibleIds: Vt,
    max: E == null ? void 0 : E.max,
    disabledIds: E == null ? void 0 : E.disabledIds,
    indicator: E == null ? void 0 : E.indicator,
    onCommit: E == null ? void 0 : E.onCommit,
    onDraftChange: E == null ? void 0 : E.onDraftChange,
    onToggle: E == null ? void 0 : E.onToggle
  }), Yt = N(Me.reset);
  Yt.current = Me.reset;
  const Dn = typeof (E == null ? void 0 : E.commitLabel) == "function" ? E.commitLabel(Me.count) : (E == null ? void 0 : E.commitLabel) ?? `Select ${Me.count}`, ut = te((y = !0) => {
    var j;
    Ae(!1), t === "expandable" && ((j = Mt.current) == null || j.blur(), we(!1), y && requestAnimationFrame(() => {
      Ga(at.current) && Xa(at.current, Ht.current);
    })), H || Fe(""), Xe(0), pt(v ? Ue : /* @__PURE__ */ new Set()), p == null || p();
  }, [t, p, Fe, v, Ue, H, Ae]);
  fe(() => {
    if (xe.trim() || !v) {
      pt((y) => y.size ? /* @__PURE__ */ new Set() : y);
      return;
    }
    pt((y) => y.size === Ue.size && [...Ue].every((j) => y.has(j)) ? y : Ue);
  }, [xe, v, Ue]);
  const hn = N(!1), Ut = N(!1);
  et(() => {
    if (!ue) {
      hn.current = !1, Ut.current = !1, q(!1), v || pt((me) => me.size ? /* @__PURE__ */ new Set() : me);
      return;
    }
    if (hn.current || !b || xe.trim()) return;
    const y = S ? [S] : [...(E == null ? void 0 : E.selectedIds) ?? []], j = new Set(y), ae = j.size ? e.filter((me) => n.some((De) => De.group === me.key && j.has(De.id))).map((me) => me.key) : [];
    if (ae.length === 0) {
      hn.current = !0;
      return;
    }
    const se = x === "single" ? ae.slice(0, 1) : ae;
    if (!se.every((me) => _e.has(me))) {
      Ut.current = !0, q(!0), pt(new Set(se));
      return;
    }
    if (P && S) {
      const me = Pe.findIndex((De) => De.kind === "item" && De.hit.item.id === S);
      me >= 0 && Xe(me);
    }
    hn.current = !0;
  }, [ue, b, xe, e, n, S, E == null ? void 0 : E.selectedIds, x, _e, Pe, P, Xe, v]);
  const pn = te((y) => {
    pt((j) => {
      const ae = new Set(j);
      return ae.has(y) ? ae.delete(y) : (x === "single" && ae.clear(), ae.add(y)), ae;
    });
  }, [x]), rn = te(() => {
    var j;
    if (ue) {
      (j = Mt.current) == null || j.focus();
      return;
    }
    if (Yt.current(), t === "expandable" && !Ne) {
      const ae = at.current;
      if (ae) {
        const se = ae.style.transition, me = ae.style.width;
        ae.style.transition = "none", ae.style.width = `${I}px`;
        const De = ae.getBoundingClientRect();
        Kt.current = { left: De.left, top: De.top, width: De.width, height: De.height }, ae.style.width = me, ae.offsetWidth, ae.style.transition = se, window.clearTimeout(Ze.current), Ze.current = window.setTimeout(() => {
          Kt.current = null;
        }, Lt + 80);
      }
    }
    we(!0), Ae(!0);
    const y = S ? je.findIndex((ae) => ae.kind === "item" && ae.hit.item.id === S) : -1;
    Xe(y >= 0 ? ke + y : P ? ke : -1);
  }, [ue, t, Ne, I, ke, je, S, P]);
  fe(() => () => {
    window.clearTimeout(Ze.current), Kt.current = null;
  }, []), fe(() => {
    ue || (kt.current = null), yt.current = null;
  }, [ue, xe]), et(() => {
    var y;
    t !== "expandable" || !Ne || !ue || !T || (y = Mt.current) == null || y.focus({ preventScroll: !0 });
  }, [t, Ne, ue, T]);
  const br = N(ut);
  br.current = ut;
  const vr = ue && !ie && (t === "inline" || Ne);
  fe(() => {
    var se;
    if (!vr) return;
    const y = ((se = at.current) == null ? void 0 : se.ownerDocument) ?? document, j = y.defaultView;
    if (!j) return;
    const ae = (me) => {
      if (me.key !== "Escape" || me.defaultPrevented) return;
      const De = me.target, wt = y.activeElement, Ct = (Bt) => {
        var xr, wr;
        return !!Bt && (((xr = at.current) == null ? void 0 : xr.contains(Bt)) || ((wr = rt.current) == null ? void 0 : wr.contains(Bt)));
      };
      !Ct(wt) && !Ct(De) || (me.preventDefault(), me.stopImmediatePropagation(), br.current());
    };
    return j.addEventListener("keydown", ae, !0), () => j.removeEventListener("keydown", ae, !0);
  }, [vr]), fe(() => {
    var ae;
    if (!ue) return;
    const y = ((ae = at.current) == null ? void 0 : ae.ownerDocument) ?? It;
    if (!y) return;
    const j = (se) => {
      var De, wt, Ct, Bt;
      const me = ((De = se.composedPath) == null ? void 0 : De.call(se)[0]) ?? se.target;
      !me || typeof me.nodeType != "number" || (wt = at.current) != null && wt.contains(me) || (Ct = rt.current) != null && Ct.contains(me) || (Bt = U == null ? void 0 : U.current) != null && Bt.contains(me) || ut(!1);
    };
    return y.addEventListener("pointerdown", j, !0), () => y.removeEventListener("pointerdown", j, !0);
  }, [ue, ut, It, U]);
  const on = te((y) => {
    var j;
    if (y.kind === "item" ? kt.current = y.hit.item.id : (y.kind === "group" || y.kind === "action") && (kt.current = null), y.kind === "group") {
      if (Ve) {
        const ae = (j = E == null ? void 0 : E.groupToken) == null ? void 0 : j.call(E, y.group.key);
        if (ae) {
          Me.canToggle(ae) && Me.toggle(ae);
          return;
        }
        const se = n.filter((me) => me.group === y.group.key && me.checkable !== !1 && At.has(me.id) && !Me.isDisabled(me.id)).map((me) => me.id);
        se.length && Me.toggleGroup(se);
        return;
      }
      h ? (h(y.group), m && ut()) : qe && pn(y.group.key);
      return;
    }
    if (y.kind === "item") {
      if (Ve) {
        if (Me.canToggle(y.hit.item.id)) {
          const ae = He.findIndex((me) => me.row === y), se = (me) => {
            const De = He[me];
            return (De == null ? void 0 : De.row.kind) === "item" ? De.row.hit.item.id : null;
          };
          yt.current = ae < 0 ? null : { up: se(ae - 1), down: se(ae + 1) }, Me.toggle(y.hit.item.id), Xe(-1, "keyboard");
        }
        return;
      }
      d(y.hit.item), m && ut();
      return;
    }
    if (y.kind === "action") {
      const ae = y.source === "leading" ? D : y.source === "footer" ? K : oe, se = ae == null ? void 0 : ae[y.actionIndex];
      se && se.onClick(xe), m && ut();
    }
  }, [ut, m, oe, K, qe, n, D, E, Ve, He, d, h, xe, Me, Xe, pn, At]), G = (y) => {
    if (He.length === 0) return;
    const j = yt.current, ae = y === 1 ? j == null ? void 0 : j.down : j == null ? void 0 : j.up;
    if (ae != null) {
      const wt = He.find(
        (Ct) => Ct.row.kind === "item" && Ct.row.hit.item.id === ae
      );
      if (wt) {
        yt.current = null, Xe(wt.index);
        return;
      }
    }
    let se = ee;
    if (se < 0 && kt.current) {
      const wt = He.find(
        (Ct) => Ct.row.kind === "item" && Ct.row.hit.item.id === kt.current
      );
      wt && (se = wt.index);
    }
    const me = He.findIndex((wt) => wt.index === se), De = me < 0 ? 0 : (me + y + He.length) % He.length;
    Xe(He[De].index);
  };
  Ws(Te, () => ({
    moveHighlight: G,
    activateHighlighted: () => {
      if (Ee.current) return !1;
      const y = ee >= 0 ? Pe[ee] : void 0;
      return y ? (on(y), Xe(-1, "keyboard"), !0) : !1;
    },
    close: ut,
    selectAll: () => {
      Ve && Me.setAll(!0);
    },
    setSelection: (y) => {
      Me.reset(y);
    }
  }), [Pe, ee, on, ut, Ve, Me]);
  const ve = (y) => {
    if (Ve && (y.metaKey || y.ctrlKey) && y.key.toLowerCase() === "a") {
      y.preventDefault(), y.stopPropagation(), Me.setAll(!0);
      return;
    }
    if (y.key === "ArrowDown")
      y.preventDefault(), ue ? G(1) : rn();
    else if (y.key === "ArrowUp")
      y.preventDefault(), G(-1);
    else if ((y.key === "ArrowRight" || y.key === "ArrowLeft") && b && ue && !xe.trim()) {
      const j = Pe[ee];
      if ((j == null ? void 0 : j.kind) === "group") {
        const ae = _e.has(j.group.key);
        (y.key === "ArrowRight" || ae) && (y.preventDefault(), pn(j.group.key));
      } else if ((j == null ? void 0 : j.kind) === "item" && y.key === "ArrowLeft" && j.hit.item.group) {
        y.preventDefault();
        const ae = j.hit.item.group;
        _e.has(ae) && pn(ae);
        const se = Pe.findIndex((me) => me.kind === "group" && me.group.key === ae);
        se >= 0 && Xe(se);
      }
    } else if (y.key === "Enter") {
      if (y.preventDefault(), an(y)) return;
      const j = Pe[ee] ?? Pe[0];
      j && on(j);
    } else y.key === "Escape" && (y.preventDefault(), ut());
  }, Re = (y) => {
    t === "expandable" && !Ne || (Fe(y), ue || Ae(!0));
  };
  fe(() => {
    if (O) {
      const j = xe.trim().toLowerCase();
      if (!j) {
        const se = S ? je.findIndex((me) => me.kind === "item" && me.hit.item.id === S) : -1;
        Xe(se >= 0 ? ke + se : -1);
        return;
      }
      const ae = je.findIndex((se) => se.kind === "item" && se.hit.item.label.toLowerCase().includes(j));
      Xe(ae >= 0 ? ke + ae : -1);
      return;
    }
    if (H) {
      const j = xe.trim().toLowerCase();
      if (!!j && n.some((se) => se.id.toLowerCase() === j || se.label.toLowerCase() === j)) {
        Xe(-1);
        return;
      }
      if (!Ve) {
        const se = je.findIndex((me) => me.kind === "item" && me.hit.item.tone !== "create");
        if (se >= 0) {
          Xe(ke + se);
          return;
        }
      }
    }
    const y = je.findIndex((j) => j.kind === "item");
    Xe(y >= 0 ? ke + y : ke);
  }, [xe]), fe(() => {
    if (!ue || xe.trim()) return;
    const y = S ? je.findIndex((j) => j.kind === "item" && j.hit.item.id === S) : -1;
    Xe(y >= 0 ? ke + y : P ? ke : -1);
  }, [ue]), et(() => {
    ue && Yt.current();
  }, [ue]);
  const St = (y) => /* @__PURE__ */ M("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    he == null ? void 0 : he.map((j) => /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": j.label,
        title: j.label,
        tabIndex: Ne ? 0 : -1,
        onMouseDown: (ae) => ae.preventDefault(),
        onClick: () => {
          j.onClick(xe, { close: ut }), j.keepOpen || ut();
        },
        style: { width: J.box, height: J.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": j.key,
        children: /* @__PURE__ */ f(
          "span",
          {
            style: { width: J.icon, height: J.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: j.icon
          }
        )
      },
      j.key
    )),
    xe && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Ne ? 0 : -1,
        onMouseDown: (j) => j.preventDefault(),
        onClick: y,
        style: { width: J.box, height: J.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ f(jn, { size: J.icon })
      }
    )
  ] }), it = i === void 0 ? /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) : i, mn = o === void 0 ? it : o, $n = mn ? /* @__PURE__ */ f(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: J.icon, height: J.icon },
      children: mn
    }
  ) : null, tc = /* @__PURE__ */ M("div", { className: "relative w-full", children: [
    $n,
    /* @__PURE__ */ f(
      "input",
      {
        ref: Mt,
        value: xe,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue,
        "aria-controls": `${Ie}-panel`,
        "aria-activedescendant": Gt,
        "aria-autocomplete": "list",
        onChange: (y) => Re(y.target.value),
        onFocus: () => {
          g && rn();
        },
        onClick: () => {
          g && rn();
        },
        onKeyDown: ve,
        placeholder: a,
        style: { paddingRight: Oe },
        className: `${Fn("sm")} w-full ${$n ? "pl-8" : ""}`
      }
    ),
    St(() => {
      Fe(""), ue || rn();
    })
  ] }), nc = /* @__PURE__ */ M("div", { className: "absolute inset-0", children: [
    $n,
    /* @__PURE__ */ f(
      "input",
      {
        ref: Mt,
        value: xe,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue,
        "aria-controls": `${Ie}-panel`,
        "aria-activedescendant": Gt,
        "aria-autocomplete": "list",
        onChange: (y) => Re(y.target.value),
        onFocus: () => {
          g && Ne && rn();
        },
        onClick: () => {
          g && Ne && rn();
        },
        onKeyDown: ve,
        placeholder: a,
        tabIndex: Ne ? 0 : -1,
        style: { paddingRight: Oe },
        className: `${Fn("sm")} h-full w-full ${$n ? "pl-8" : ""}`
      }
    ),
    St(() => {
      Fe(""), !ue && Ne && rn();
    })
  ] });
  fe(() => {
    if (!ue || Ee.current) return;
    const y = rt.current;
    bn(
      y == null ? void 0 : y.querySelector(`[data-search-row="${ee}"]`),
      "nearest",
      (y == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ue, ee]);
  const Oi = N(je);
  Oi.current = je;
  const Ko = N(S);
  Ko.current = S;
  const jo = N(E == null ? void 0 : E.selectedIds);
  jo.current = E == null ? void 0 : E.selectedIds, et(() => {
    if (!ue || !Ut.current || !lt) return;
    const y = rt.current;
    if (!y) return;
    const j = S ? [S] : [...(E == null ? void 0 : E.selectedIds) ?? []];
    if (!j.length) {
      Ut.current = !1;
      return;
    }
    const ae = new Set(j), se = je.findIndex((De) => De.kind === "item" && ae.has(De.hit.item.id));
    if (se < 0) {
      Ut.current = !1;
      return;
    }
    const me = y.querySelector(`[data-search-row="${ke + se}"]`);
    me && (bn(me, "center", y.querySelector("[data-search-scroller]") ?? null), Ut.current = !1);
  }, [ue, _e, je, S, E == null ? void 0 : E.selectedIds, lt, ke]), et(() => {
    lt && q(!1);
  }, [lt]);
  const Wo = vl({
    open: ue,
    block: "center",
    ready: Le.ready,
    scroller: () => {
      var y;
      return ((y = rt.current) == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var ae;
      let y = -1;
      const j = Ko.current;
      if (j)
        y = Oi.current.findIndex((se) => se.kind === "item" && se.hit.item.id === j);
      else {
        const se = jo.current;
        if (se && se.length) {
          const me = new Set(se);
          y = Oi.current.findIndex((De) => De.kind === "item" && me.has(De.hit.item.id));
        }
      }
      return y < 0 ? null : ((ae = rt.current) == null ? void 0 : ae.querySelector(`[data-search-row="${y}"]`)) ?? null;
    }
  }), Fi = (y, j, ae = !1) => {
    const se = ee === j, me = !Ve && S !== void 0 && y.hit.item.id === S, De = Ve ? Me.isSelected(y.hit.item.id) : me, wt = !!y.hit.item.disabled || Ve && !Me.canToggle(y.hit.item.id), Ct = y.hit.item.tone === "create" ? _ === "light" ? { background: se ? "#d1fae5" : "#ecfdf5", color: se ? "#065f46" : "#047857" } : { background: se ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: se ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ie}-opt-${j}`,
        "aria-selected": De,
        tabIndex: -1,
        "data-search-item": y.hit.item.id,
        "data-search-row": j,
        "data-search-create": y.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Bt) => Bt.preventDefault(),
        onMouseEnter: () => Xe(j, "pointer"),
        onClick: () => on(y),
        style: { ...Dt, ...ae ? Ft : null, ...y.hit.item.rowStyle, ...Ct },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${bt.itemDefault} ${y.hit.item.rowClassName ?? ""} ${me ? "ui-item-selected" : ""} ${se ? "ui-item-highlighted" : ""} ${wt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          Ve && y.hit.item.checkable !== !1 && /* @__PURE__ */ f(hi, { checked: De, disabled: wt, indicator: E == null ? void 0 : E.indicator }),
          ce ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: ce(y.hit.item, { checked: De, disabled: wt }) }) : /* @__PURE__ */ M(st, { children: [
            y.hit.item.icon && /* @__PURE__ */ f("span", { className: `${bt.icon} shrink-0`, children: y.hit.item.icon }),
            /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.hit.item.label }),
            (y.hit.detail || y.hit.item.detail) && /* @__PURE__ */ f("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: y.hit.detail || y.hit.item.detail }),
            me && /* @__PURE__ */ f(An, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${y.hit.item.id}`
    );
  }, rc = (y, j) => {
    var Yo;
    const ae = _e.has(y.group.key), se = b && !xe.trim(), me = qe, De = me && ee === j, wt = Ve ? n.filter((ht) => ht.group === y.group.key && At.has(ht.id) && ht.checkable !== !1) : [], Ct = wt.filter((ht) => !Me.isDisabled(ht.id)).map((ht) => ht.id), Bt = Ve ? (Yo = E == null ? void 0 : E.groupToken) == null ? void 0 : Yo.call(E, y.group.key) : void 0, xr = !!Bt && Me.isSelected(Bt), wr = xr ? "all" : Ct.length > 0 ? Me.groupState(Ct) : "none", oc = xr ? wt.length : wt.reduce((ht, sc) => ht + (Me.isSelected(sc.id) ? 1 : 0), 0), qo = Ve && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${y.group.label}`,
        onMouseDown: (ht) => ht.preventDefault(),
        onClick: (ht) => {
          ht.stopPropagation(), Bt ? Me.toggle(Bt) : Ct.length && Me.toggleGroup(Ct);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Bt || Ct.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ f(
          hi,
          {
            checked: wr === "all",
            indeterminate: wr === "some",
            disabled: !Bt && Ct.length === 0,
            indicator: E == null ? void 0 : E.indicator
          }
        )
      }
    ), Vo = Ve ? /* @__PURE__ */ M("span", { className: `shrink-0 tabular-nums text-[10px] ${me ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      oc,
      "/",
      wt.length
    ] }) : y.group.count !== void 0 && /* @__PURE__ */ f("span", { className: `shrink-0 tabular-nums ${me ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: y.group.count });
    return me ? /* @__PURE__ */ M(
      "div",
      {
        role: "option",
        id: `${Ie}-opt-${j}`,
        "aria-selected": !1,
        "aria-expanded": se ? ae : void 0,
        "data-search-group": y.group.key,
        onMouseDown: (ht) => ht.preventDefault(),
        onMouseEnter: () => Xe(j, "pointer"),
        onClick: () => {
          se && pn(y.group.key);
        },
        style: Dt,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${bt.itemDefault} ${De ? "ui-item-highlighted" : ""}`,
        children: [
          qo,
          /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (ht) => ht.preventDefault(),
              onClick: (ht) => {
                ht.stopPropagation(), on(y);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                y.group.icon && /* @__PURE__ */ f("span", { className: `${bt.icon} shrink-0`, children: y.group.icon }),
                /* @__PURE__ */ f("span", { className: "truncate", children: y.group.label })
              ]
            }
          ),
          /* @__PURE__ */ f("span", { className: "min-w-0 flex-1" }),
          Vo,
          se && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${ae ? "Collapse" : "Expand"} ${y.group.label}`,
              "aria-expanded": ae,
              onMouseDown: (ht) => ht.preventDefault(),
              onClick: (ht) => {
                ht.stopPropagation(), pn(y.group.key);
              },
              style: { width: J.box, height: J.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ f(
                un,
                {
                  size: J.icon,
                  className: `transition-transform duration-200 ${ae ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      },
      `group:${y.group.key}`
    ) : /* @__PURE__ */ M(
      "div",
      {
        role: "presentation",
        "data-search-group": y.group.key,
        "data-search-row": j,
        style: z,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          qo,
          y.group.icon && /* @__PURE__ */ f("span", { className: `${bt.icon} shrink-0`, children: y.group.icon }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.group.label }),
          Vo
        ]
      },
      `group:${y.group.key}`
    );
  }, Bi = (y, j) => {
    var me;
    const ae = ee === j, se = y.source === "leading" ? D : y.source === "footer" ? K : oe;
    return /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ie}-opt-${j}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": y.source || "empty",
        "data-search-row": j,
        onMouseDown: (De) => De.preventDefault(),
        onMouseEnter: () => Xe(j, "pointer"),
        onClick: () => on(y),
        style: Dt,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${bt.itemDefault} ${ae ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ f("span", { className: `${bt.icon} shrink-0`, children: ((me = se == null ? void 0 : se[y.actionIndex]) == null ? void 0 : me.icon) || /* @__PURE__ */ f(Ni, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.label })
        ]
      },
      `${y.source || "empty"}:${y.actionIndex}`
    );
  }, ic = () => /* @__PURE__ */ f("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: le ? le({ query: xe, close: ut }) : /* @__PURE__ */ M(st, { children: [
    /* @__PURE__ */ f("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ f("div", { className: "text-xs font-medium text-zinc-500", children: W || `No matches for “${xe.trim()}”` }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: re || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), jr = [];
  for (let y = 0; y < je.length; y++) {
    const j = je[y];
    if (j.kind === "group") {
      const ae = [];
      let se = y + 1;
      for (; se < je.length && je[se].kind === "item" && je[se].hit.item.group === j.group.key; )
        ae.push({ row: je[se], index: se }), se++;
      jr.push({ group: j, index: y, items: ae }), y = se - 1;
    } else j.kind === "item" ? jr.push({ row: j, index: y }) : jr.push({ row: j, index: y });
  }
  const _i = ue || vt ? Ti(
    /* @__PURE__ */ M(
      "div",
      {
        ref: xn,
        id: `${Ie}-panel`,
        "data-search-panel": !0,
        "data-theme": _,
        role: "listbox",
        "aria-label": a,
        "aria-multiselectable": Ve ? !0 : void 0,
        onPointerEnter: Wo.engage,
        onPointerDown: (y) => {
          y.stopPropagation(), Wo.engage();
        },
        onMouseDown: (y) => y.stopPropagation(),
        onClick: (y) => y.stopPropagation(),
        onPointerLeave: () => {
          Ee.current && Xe(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: Le.left,
          top: Le.top,
          width: B ?? (t === "expandable" ? I : ct || void 0),
          minWidth: w,
          maxHeight: Le.maxH,
          visibility: Le.ready ? "visible" : "hidden"
        },
        children: [
          ze && /* @__PURE__ */ M("div", { className: "shrink-0 pb-1", children: [
            A.map((y, j) => Bi(y, j)),
            je.length > 0 && /* @__PURE__ */ f("div", { className: bt.separator })
          ] }),
          /* @__PURE__ */ M("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            je.length === 0 && /* @__PURE__ */ f("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: le ? le({ query: xe, close: ut }) : /* @__PURE__ */ f(st, { children: "Type to search…" }) }),
            jr.map((y) => {
              if (y.group) {
                const se = _e.has(y.group.group.key), me = y.items || [];
                return /* @__PURE__ */ M(ot.Fragment, { children: [
                  rc(y.group, ke + y.index),
                  xt && /* @__PURE__ */ f(
                    "div",
                    {
                      "data-search-group-items": y.group.group.key,
                      "aria-hidden": !se,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: se ? "1fr" : "0fr",
                        opacity: se ? 1 : 0,
                        transition: lt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ f("div", { className: "overflow-hidden flex flex-col", children: me.map((De) => Fi(De.row, ke + De.index, !0)) })
                    }
                  ),
                  !xt && me.map((De) => Fi(De.row, ke + De.index, !0))
                ] }, `group:${y.group.group.key}`);
              }
              const j = y.row, ae = ke + y.index;
              return j.kind === "empty" ? ic() : j.kind === "action" ? Bi(j, ae) : j.kind === "item" ? Fi(j, ae) : null;
            })
          ] }),
          de.length > 0 && /* @__PURE__ */ M("div", { className: "shrink-0", children: [
            /* @__PURE__ */ f("div", { className: bt.separator }),
            de.map((y, j) => Bi(y, ke + je.length + j))
          ] }),
          Ve && (E == null ? void 0 : E.footer) !== !1 && /* @__PURE__ */ f(
            Nl,
            {
              count: Me.count,
              max: E == null ? void 0 : E.max,
              hiddenCount: (E == null ? void 0 : E.hiddenNote) === !1 ? 0 : Me.hiddenCount,
              clear: (E == null ? void 0 : E.clear) !== !1,
              theme: _,
              onClear: Me.clear,
              hero: (E == null ? void 0 : E.mode) === "live" ? void 0 : {
                label: Dn,
                onClick: () => {
                  Me.commit(), ut();
                },
                disabled: Me.count === 0
              }
            }
          )
        ]
      }
    ),
    ge ?? Ot ?? (It == null ? void 0 : It.body) ?? document.body
  ) : null;
  return ie ? /* @__PURE__ */ M(st, { children: [
    /* @__PURE__ */ f("div", { ref: at, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    _i
  ] }) : t === "inline" ? /* @__PURE__ */ M("div", { ref: at, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    tc,
    _i
  ] }) : /* @__PURE__ */ f(
    Bo,
    {
      expanded: Ne,
      collapsedWidth: k,
      expandedWidth: I,
      rootRef: at,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: Z ? Z({ open: ue, expanded: Ne, toggle: rn }) : /* @__PURE__ */ f(
        Ye,
        {
          ref: Ht,
          type: "button",
          variant: s,
          size: "minimal",
          theme: _ === "dark" ? "dark" : "light",
          icon: it,
          onClick: rn,
          className: `w-full justify-start ${Ne ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Ne ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ M(st, { children: [
        nc,
        _i
      ] })
    }
  );
}
function Mn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function Za(n, e, t = "id") {
  const r = e.find((i) => Mn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function Fp(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function Bp(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function Si(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => Mn(l, t) === r);
  if (i) return Mn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? Mn(s, t) : r;
}
function $s(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Fp(n)) {
    const s = Si(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function _p(n, e, t, r, i) {
  if (i) return $s(n, e, t);
  const o = new Set(e.map((l) => Mn(l, t))), s = $s(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Hp(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = Si(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function Kp(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Mn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function jp(n, e, t = "id") {
  const r = new Set(e.map((i) => Mn(i, t)));
  return n.filter((i) => !r.has(i));
}
function Ls(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Za(o, e, t)).join(", ");
}
const Wp = () => {
};
function cg({
  values: n,
  onChange: e,
  items: t,
  groups: r = [],
  resolveBy: i = "id",
  mode: o = "multiple",
  appearance: s = "inline",
  display: l = "names",
  formatDisplay: a,
  formatEditing: u,
  renderTrigger: c,
  renderItem: d,
  badge: h,
  trailing: p,
  anchoredKeys: m,
  anchoredLabel: g = "Element link anchor",
  placeholder: b = "Select…",
  readOnly: v = !1,
  inputReadOnly: x = !1,
  disabled: C = !1,
  autoFocus: S = !1,
  defaultOpen: T = !1,
  selectAllOnOpen: k = !0,
  uppercase: I = !1,
  allowFreeText: B = !0,
  theme: w,
  className: O = "",
  style: R,
  panelWidth: _,
  panelMinWidth: V,
  initialQuery: W,
  keepAllRows: re = !1,
  maxMenuHeight: le,
  portalTarget: oe,
  autoGrow: D = !1,
  skipComma: $ = !1,
  collapsedWidth: K = 140,
  expandedWidth: he = 280,
  createLabel: E,
  onCreateItem: X,
  onExit: L,
  onEscape: ie,
  onTabExit: U,
  loadItems: ge,
  emptyTitle: Z,
  emptyHint: ce,
  sortItems: P,
  max: Te,
  disabledIds: pe,
  indicator: Ie,
  browse: Be,
  groupToken: $e
}) {
  const xe = _t(), Fe = w ?? (xe == null ? void 0 : xe.mode) ?? "light", H = tt(), F = te((G) => Mn(G, i), [i]), Se = We(() => t.map(F), [t, F]), ue = We(() => new Map(t.map((G) => [F(G), G])), [t, F]), Ae = te((G) => Za(G, t, i), [t, i]), Ne = We(() => new Set([...m ?? []].map((G) => G.toLowerCase())), [m]), [we, nt] = ne(!1), [Ue, _e] = ne(""), [pt, lt] = ne(() => {
    const G = W ?? "";
    return I ? G.toUpperCase() : G;
  }), [q, ee] = ne(pt), [Ke, Ee] = ne(() => [...n]), [kt, yt] = ne(null), [Xe, at] = ne(!1), Mt = N(null), Ht = N(null), rt = N(null), Kt = N(null), Ze = N(null), It = N(n.join("\0")), Ot = N(!1), bt = N(/* @__PURE__ */ new Set()), Dt = N(!1), Ft = N(!1), z = N(!1), J = N(!1), Ce = N(0), Oe = N(""), Le = N([...n]), Et = n.join("\0"), ct = We(
    () => Ls(n, t, i, l, a),
    [n, t, i, l, a]
  ), mt = te((G) => {
    if (u) return u([...G], t);
    if (o === "single") return G[0] ? Ae(G[0]) : "";
    const ve = G.map(Ae).join(", ");
    return $ ? ve : G.length ? `${ve}, ` : "";
  }, [u, t, o, Ae, $]);
  fe(() => {
    we || (Ee([...n]), Le.current = [...n], It.current = Et);
  }, [Et, we]);
  const vt = te(() => {
    if (we || v || C) return;
    Ot.current = !1, Dt.current = !0;
    const G = mt(n);
    Oe.current = G, Le.current = [...n], Ee([...n]), _e(G), ee(pt), lt(""), nt(!0);
  }, [we, v, C, n, mt, pt]);
  et(() => {
    if (!we) return;
    const G = Mt.current ?? Ht.current;
    G && (G.focus(), (G instanceof HTMLInputElement || G instanceof HTMLTextAreaElement) && (o === "single" && k ? G.setSelectionRange(0, G.value.length) : G.setSelectionRange(G.value.length, G.value.length)));
  }, [we]), et(() => {
    if (!J.current) return;
    J.current = !1;
    const G = Mt.current;
    G && (G.focus(), G.setSelectionRange(G.value.length, G.value.length));
  }, [Ue]), et(() => {
    if (we) {
      z.current = !1;
      return;
    }
    z.current && (z.current = !1, s === "morph" && Ga(rt.current) && Xa(rt.current, Ht.current));
  }, [we, s]), fe(() => {
    (T || S) && vt();
  }, []);
  const qt = o === "single" ? q : Bp(Ue), xn = ge ? kt ?? [] : t, wn = We(
    () => P ? P(xn, Ke) : xn,
    [xn, P, Ke]
  ), je = qt.trim(), A = !!X && B && !Xe && !!je && !Kp(je, xn, i);
  fe(() => {
    if (!ge || !we) return;
    const G = qt.trim();
    if (!G) {
      yt(null), at(!1);
      return;
    }
    at(!0);
    const ve = ++Ce.current, Re = setTimeout(() => {
      ge(G).then((St) => {
        Ce.current === ve && (yt(St), at(!1));
      }).catch(() => {
        Ce.current === ve && (yt([]), at(!1));
      });
    }, 400);
    return () => clearTimeout(Re);
  }, [ge, we, qt]);
  const de = We(() => {
    const G = wn.filter((ve) => !ve.hidden).map((ve) => ({
      id: F(ve),
      label: ve.label,
      group: ve.group,
      detail: ve.detail,
      icon: ve.icon,
      disabled: !!ve.disabled || !!(pe != null && pe.includes(F(ve))),
      fields: ve.fields,
      keywords: ve.keywords,
      rowClassName: ve.rowClassName,
      rowStyle: ve.rowStyle
    }));
    return A && G.unshift({
      id: je,
      label: E ? E(je) : `Add “${je}”…`,
      keywords: je,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), G;
  }, [wn, F, pe, A, je, E]), ye = te((G) => {
    const ve = G.join("\0");
    if (ve !== It.current) {
      if (Pn(G, n)) {
        It.current = ve;
        return;
      }
      if (It.current = ve, e(G), X)
        for (const Re of jp(G, t, i))
          bt.current.has(Re) || (bt.current.add(Re), X(Re));
    }
  }, [n, e, X, t, i]), ze = te((G, ve) => {
    !ve || !X || !B || t.some((Re) => F(Re) === G) || bt.current.has(G) || (bt.current.add(G), X(G));
  }, [X, B, t, F]), ke = te((G = !0, ve = !1) => {
    if (!Dt.current || (ve && s === "morph" && (z.current = !0), Dt.current = !1, v || C)) return;
    if (Ot.current) {
      Ot.current = !1;
      return;
    }
    const Re = Oe.current, St = new Set(Se), it = o === "single" ? (() => {
      const mn = Re.trim();
      if (!mn) return B ? [] : n;
      const $n = Si(mn, t, i);
      return !B && !St.has($n) ? n : [$n];
    })() : Qt(
      _p(Re, t, i, n, B),
      Se
    );
    Le.current = it, Ee(it), ee(""), nt(!1), ye(it), G && !Ft.current && (L == null || L());
  }, [v, C, o, t, i, Se, B, n, ye, L, s]), Pe = te((G) => {
    nt(G), G || ke();
  }, [ke]), qe = te(() => {
    s === "morph" && we && (z.current = !0), Ot.current = !0, Dt.current = !1;
    const G = mt(n);
    Oe.current = G, Le.current = [...n], Ee([...n]), _e(G), ee(""), nt(!1), ie == null || ie();
  }, [n, mt, ie, s, we]);
  fe(() => {
    var St;
    if (!we) return;
    const ve = (((St = rt.current) == null ? void 0 : St.ownerDocument) ?? document).defaultView;
    if (!ve) return;
    const Re = (it) => {
      it.key === "Escape" && (it.preventDefault(), it.stopImmediatePropagation(), qe());
    };
    return ve.addEventListener("keydown", Re, !0), () => ve.removeEventListener("keydown", Re, !0);
  }, [we, qe]);
  const He = te((G) => {
    const ve = Qt(G, Se), Re = mt(ve);
    Le.current = ve, Oe.current = Re, Ee(ve), J.current = !0, _e(Re);
  }, [Se, mt]), xt = te((G) => {
    const ve = G.id;
    s === "morph" && (z.current = !0), Dt.current = !1;
    const Re = Ae(ve);
    Le.current = [ve], Oe.current = Re, Ee([ve]), _e(Re), ee(""), nt(!1), ye([ve]), Ft.current || L == null || L();
  }, [Ae, ye, L, s]), Gt = (G) => {
    var ve, Re, St, it;
    if (G.key === "Escape") {
      G.preventDefault(), qe();
      return;
    }
    if (G.key === "Tab") {
      if (U) {
        if (G.preventDefault(), o === "single" && we) {
          Ft.current = !0;
          const mn = (ve = Ze.current) == null ? void 0 : ve.activateHighlighted();
          if (Ft.current = !1, mn) {
            U(Mt.current ?? void 0);
            return;
          }
        }
        we && ke(!1, !0), U(Mt.current ?? void 0);
        return;
      }
      if (o === "single" && we) {
        Ft.current = !0;
        const mn = (Re = Ze.current) == null ? void 0 : Re.activateHighlighted();
        if (Ft.current = !1, mn) {
          L == null || L();
          return;
        }
      }
      we && ke(!1, !0), L == null || L();
      return;
    }
    if (G.key === "ArrowDown" || G.key === "ArrowUp") {
      if (G.preventDefault(), !we) {
        vt();
        return;
      }
      (St = Ze.current) == null || St.moveHighlight(G.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (G.key === "Enter") {
      if (G.preventDefault(), G.stopPropagation(), an(G) || we && ((it = Ze.current) != null && it.activateHighlighted())) return;
      ke(!0, !0);
      return;
    }
  }, Ve = (G) => {
    var Re;
    const ve = I ? G.target.value.toUpperCase() : G.target.value;
    if (Oe.current = ve, _e(ve), o === "single" && ee(ve), we || (Dt.current = !0, Ot.current = !1, nt(!0)), o === "multiple") {
      const St = Qt(Hp(ve, t, i), Se);
      Le.current = St, Ee(St), (Re = Ze.current) == null || Re.setSelection(St);
    }
  }, kn = () => {
    if (Dt.current) {
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      ke();
    }
  }, Vt = te((G, ve) => {
    const Re = ue.get(G.id);
    if (!Re)
      return /* @__PURE__ */ M(st, { children: [
        /* @__PURE__ */ f(Ni, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: G.label })
      ] });
    const St = !!m && (i === "label" ? Ne.has(Re.label.toLowerCase()) : m.has(F(Re))), it = (h == null ? void 0 : h(Re)) ?? Re.badge ?? null;
    return /* @__PURE__ */ M(st, { children: [
      d ? d(Re, ve.checked) : /* @__PURE__ */ M(st, { children: [
        Re.icon && /* @__PURE__ */ f("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Re.icon }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: Re.label }),
        it && /* @__PURE__ */ f("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: it }),
        p == null ? void 0 : p(Re)
      ] }),
      St && /* @__PURE__ */ f("span", { className: "shrink-0 inline-flex", title: g, "aria-label": g, children: /* @__PURE__ */ f(pc, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ue, m, Ne, i, F, h, d, p, g]), At = /* @__PURE__ */ f(
    Op,
    {
      ref: Ze,
      mode: "inline",
      hideTrigger: !0,
      open: we,
      onOpenChange: Pe,
      anchorRef: s === "morph" ? Kt : rt,
      items: de,
      groups: r,
      query: qt,
      onSelect: xt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Ke[0] !== void 0 ? Si(Ke[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Ke,
        mode: "live",
        onDraftChange: He,
        onToggle: ze,
        onCommit: Wp,
        max: Te,
        disabledIds: pe,
        indicator: Ie,
        groupToken: $e
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Be ?? "open") === "open",
      expandableGroups: r.length > 0 && Be === "accordion",
      groupExpandMode: "single",
      renderItem: Vt,
      emptyTitle: Xe ? "Searching…" : Z,
      emptyHint: Xe ? "Fetching matching records." : ce,
      theme: Fe,
      panelWidth: _,
      panelMinWidth: V,
      keepAllRows: re,
      maxMenuHeight: le,
      portalTarget: oe
    }
  ), Me = s === "chip", Yt = s === "wrap", Dn = !Me && !Yt && D, ut = !we && !ct, hn = we ? Ue : ct, Ut = {
    ref: Mt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: we ? Ue : Me ? n.join(", ") : ct,
    disabled: C,
    readOnly: x,
    placeholder: "",
    onFocus: vt,
    onClick: vt,
    onChange: Ve,
    onBlur: kn,
    onKeyDown: Gt,
    autoComplete: "off",
    spellCheck: !1
  }, pn = Y(5, 7, H), rn = Y(9, 12, H), br = Y(12, 14, H);
  if (s === "button") {
    const G = (it) => Gt(it), ve = we ? Ke : n, Re = Ls(ve, t, i, l, a), St = !Re;
    return /* @__PURE__ */ M(
      "div",
      {
        ref: rt,
        "data-picker-field": !0,
        className: `relative ${O}`,
        style: R,
        onMouseDown: (it) => it.stopPropagation(),
        onContextMenu: (it) => {
          it.preventDefault(), it.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...ve], items: t, display: Re, open: we, toggle: vt }) }) : /* @__PURE__ */ M(
            Ye,
            {
              ref: Ht,
              variant: "outline",
              theme: Fe === "dark" ? "dark" : "light",
              disabled: C,
              onClick: v ? void 0 : () => we ? ke() : vt(),
              onKeyDown: G,
              "data-state": we ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": we,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && ve.length > 0 ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: ve.map((it) => /* @__PURE__ */ f(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Ae(it)
                  },
                  it
                )) }) : /* @__PURE__ */ f("span", { className: `min-w-0 flex-1 truncate text-left ${St ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Re || b }),
                /* @__PURE__ */ f(un, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          At
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ f(
      Bo,
      {
        expanded: we,
        collapsedWidth: K,
        expandedWidth: he,
        rootRef: rt,
        "data-picker-field": !0,
        className: O,
        style: R,
        trigger: c ? c({ values: [...n], items: t, display: ct, open: we, toggle: vt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              disabled: C,
              tabIndex: we ? -1 : 0,
              onClick: vt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${pn}px ${rn}px`, fontSize: br },
              children: [
                /* @__PURE__ */ f("span", { className: `min-w-0 flex-1 truncate ${ut ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: ct || b }),
                /* @__PURE__ */ f(un, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ M("div", { ref: Kt, className: "relative h-full", children: [
          /* @__PURE__ */ f(
            "input",
            {
              ...Ut,
              tabIndex: we ? 0 : -1,
              className: `${Fn("sm")} h-full w-full`
            }
          ),
          At
        ] })
      }
    );
  const vr = Me ? Y(5, 7, H) : 0, on = Me ? Y(9, 12, H) : 0;
  return v ? /* @__PURE__ */ f(
    "div",
    {
      ref: rt,
      "data-picker-field": !0,
      className: `relative ${Me ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Yt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${O}`,
      style: Me ? { padding: `${vr}px ${on}px`, fontSize: Y(12, 14, H), ...R } : R,
      children: /* @__PURE__ */ f(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: ct,
          className: Me ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ M(
    "div",
    {
      ref: rt,
      "data-picker-field": !0,
      className: `relative ${Me ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Yt ? "min-h-[1lh] w-full pb-[1lh]" : Dn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${O}`,
      style: Me ? { padding: `${vr}px ${on}px`, fontSize: br, ...R } : R,
      onMouseDown: (G) => G.stopPropagation(),
      onContextMenu: (G) => {
        G.preventDefault(), G.stopPropagation();
      },
      onAuxClick: vt,
      children: [
        Me && c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: ct, open: we, toggle: vt }) }) : l === "chips" && !we ? /* @__PURE__ */ M("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((G) => /* @__PURE__ */ f(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: Ae(G)
            },
            G
          )),
          n.length === 0 && /* @__PURE__ */ f("span", { className: "italic text-[color:var(--ui-text-muted)]", children: b })
        ] }) : /* @__PURE__ */ f(
          "span",
          {
            className: `pointer-events-none text-left ${Me ? "min-w-0 flex-1 truncate" : Yt ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${ut ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: hn || b
          }
        ),
        Yt ? /* @__PURE__ */ f(
          "textarea",
          {
            ...Ut,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ f(
          "input",
          {
            ...Ut,
            className: Dn ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: Dn ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : Me ? { caretColor: "#2563eb", color: "transparent", paddingLeft: on, paddingRight: on + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        Me && /* @__PURE__ */ f(un, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        At
      ]
    }
  );
}
const en = "all", hr = "All columns", _o = 1, qp = "glide-column-view:v1";
function Ho(n) {
  const e = /* @__PURE__ */ new Set(), t = [];
  for (const r of n) {
    if (!r || typeof r.key != "string") continue;
    const i = r.key.trim();
    !i || e.has(i) || (e.add(i), t.push({
      ...r,
      key: i,
      label: r.label && r.label.trim() ? r.label : i
    }));
  }
  return t;
}
function pr(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return;
  const e = {};
  let t = !1;
  for (const [r, i] of Object.entries(n)) {
    if (!r || typeof i != "number" || !Number.isFinite(i)) continue;
    const o = Math.max(40, Math.round(i));
    e[r] = o, t = !0;
  }
  return t ? e : void 0;
}
function Ci(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function zs(n) {
  const e = Ho(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function tn(n, e, t) {
  const r = Ho(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), l = r.filter((w) => w.locked).map((w) => w.key), a = new Set(l), u = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? zs(r), d = (w, O, R, _, V) => {
    const W = o.filter(($) => !a.has($)), re = W.filter(($) => _.includes($) && u.has($)), le = W.filter(($) => !re.includes($)), oe = [...l, ...re, ...le], D = [...oe];
    return Ps(
      r,
      i,
      l,
      u,
      D,
      oe,
      re,
      { mode: w, order: [], visible: null, frozen: re, ...V ? { widths: V } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const w = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((R) => typeof R == "string") : [], O = pr(c == null ? void 0 : c.widths);
    return d("all", [], null, w, O);
  }
  const h = Array.isArray(c.order) ? c.order.filter((w) => typeof w == "string") : [], p = Array.isArray(c.visible) ? c.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(c.frozen) ? c.frozen.filter((w) => typeof w == "string") : [], g = pr(c.widths), b = /* @__PURE__ */ new Set([...h, ...p]), v = [], x = /* @__PURE__ */ new Set();
  for (const w of h)
    s.has(w) && !x.has(w) && (v.push(w), x.add(w));
  for (const w of p)
    s.has(w) && !x.has(w) && (v.push(w), x.add(w));
  for (const w of o)
    x.has(w) || (v.push(w), x.add(w), b.has(w) || b.add(w));
  const C = /* @__PURE__ */ new Set();
  for (const w of p) s.has(w) && C.add(w);
  for (const w of l) C.add(w);
  if (C.size === 0)
    return tn(r, zs(r));
  const S = /* @__PURE__ */ new Set();
  for (const w of m)
    u.has(w) && C.has(w) && S.add(w);
  const T = Vp(v, l, C, S, u), k = T.filter((w) => C.has(w)), I = T.filter((w) => S.has(w) && C.has(w) && !a.has(w)), B = T;
  return Ps(
    r,
    i,
    l,
    u,
    k,
    B,
    I,
    {
      mode: "custom",
      order: B,
      visible: k,
      frozen: I,
      ...g ? { widths: g } : {}
    }
  );
}
function Vp(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), a = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !a.has(d) && (l.push(d), a.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), c = n.filter((d) => !u.has(d));
  return [...o, ...l, ...c];
}
function Ps(n, e, t, r, i, o, s, l) {
  const a = new Set(i), u = new Set(s), c = new Set(t), d = o.map((v, x) => {
    const C = e.get(v);
    return C ? {
      spec: C,
      visible: a.has(v),
      frozen: u.has(v) && !c.has(v),
      orderIndex: x
    } : null;
  }).filter((v) => v != null), h = d.filter((v) => v.visible), p = d.filter((v) => !v.visible), m = t.filter((v) => a.has(v)), g = s.filter((v) => a.has(v)), b = [...m, ...g];
  return {
    specs: n,
    ordered: d,
    visible: h,
    visibleKeys: h.map((v) => v.spec.key),
    hidden: p,
    hiddenKeys: p.map((v) => v.spec.key),
    hiddenCount: p.length,
    lockedKeys: m,
    frozenKeys: g,
    pinnedKeys: b,
    pinnedCount: b.length,
    layout: l
  };
}
function ug(n, e) {
  const t = pr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function Kr(n, e, t, r, i) {
  return tn(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function Pi(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function dg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const l = new Set(i.visibleKeys);
  s ? l.add(t) : l.delete(t);
  const a = Pi(i), u = a.filter((c) => l.has(c));
  return Kr(e, a, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function fg(n, e, t) {
  const r = tn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = Pi(r), a = l.filter((u) => o.has(u));
  return Kr(e, l, a, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Yp(n, e) {
  const t = tn(e, n);
  return tn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Up(n, e, t, r) {
  const i = tn(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = i.ordered.find((b) => b.spec.key === t), s = i.ordered.find((b) => b.spec.key === r);
  if (!o || !s || !o.visible || !s.visible || o.spec.locked || s.spec.locked) return n ?? i.layout;
  const l = new Set(i.lockedKeys);
  if (l.has(t) || l.has(r)) return n ?? i.layout;
  const a = new Set(i.frozenKeys);
  if (a.has(t) !== a.has(r)) return n ?? i.layout;
  const u = i.visibleKeys.indexOf(t), c = i.visibleKeys.indexOf(r);
  if (u < 0 || c < 0 || u === c) return n ?? i.layout;
  const d = [...i.visibleKeys];
  d.splice(u, 1), d.splice(c, 0, t);
  const h = Pi(i), p = new Set(i.visibleKeys);
  let m = 0;
  const g = h.map((b) => p.has(b) ? d[m++] : b);
  return Kr(e, g, d, i.frozenKeys, n == null ? void 0 : n.widths);
}
function hg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o || !o.visible || o.spec.locked) return n ?? i.layout;
  const s = new Set(i.frozenKeys), l = i.visibleKeys.filter((c) => !i.lockedKeys.includes(c) && s.has(c) === s.has(t)), a = l.indexOf(t), u = a + r;
  return a < 0 || u < 0 || u >= l.length ? n ?? i.layout : Up(n, e, t, l[u]);
}
function pg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = Pi(i);
  return Kr(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function mg(n, e) {
  const t = tn(e, n), r = Ho(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Kr(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Jp() {
  return {
    id: en,
    name: hr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Gp(n) {
  return [Jp(), ...n.presets.map((e) => ({ ...e, layout: Ci(e.layout) }))];
}
function ec(n) {
  return Gp({ presets: [...n] });
}
let Os = 0;
function Xp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Os += 1, t = `preset-${Date.now().toString(36)}-${Os.toString(36)}`;
  while (e.has(t));
  return t;
}
function Fs(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === hr.toLowerCase())
    return `“${hr}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const o = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function gg(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === hr.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((c) => c.name.trim().toLowerCase() === o), a = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== en && !n.presets.some((c) => c.id === r) ? r : Xp(n)),
    name: i,
    layout: Ci(t)
  }, u = s ? n.presets.map((c) => c.id === s.id ? a : c) : [...n.presets, a];
  return { store: { ...n, presets: u }, preset: a };
}
function yg(n, e, t) {
  const r = t.trim();
  if (!r || e === en || r.toLowerCase() === hr.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function bg(n, e) {
  return e === en || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function vg(n, e, t) {
  if (e === en) {
    const o = Yp(n.layout, t);
    return { ...n, layout: Bs(o), activePresetId: en };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = tn(t, r.layout).layout;
  return { ...n, layout: Bs(i), activePresetId: e };
}
function Bs(n) {
  const { widths: e, ...t } = n;
  return t;
}
function Qp(n) {
  if (!n || n.builtin) return;
  const e = pr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function Zp(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function _s(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function xg(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return en;
  const o = _s(i), s = pr(r);
  for (const l of e) {
    if (l.builtin || l.id === en) continue;
    const a = tn(t, l.layout).layout;
    if (a.mode === "custom" && _s(a) === o && Zp(Qp(l), s))
      return l.id;
  }
  return null;
}
function em(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function tm(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const co = () => ({
  version: _o,
  layout: null,
  activePresetId: null,
  presets: []
});
function wg() {
  return co();
}
function Hs(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (a) => Array.isArray(a) ? a.filter((u) => typeof u == "string" && u.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), l = pr(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...l ? { widths: l } : {}
  };
}
function kg(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return co();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return co();
  const t = e, r = Hs(t.layout), i = [], o = /* @__PURE__ */ new Set([en]);
  if (Array.isArray(t.presets))
    for (const a of t.presets) {
      if (!a || typeof a != "object") continue;
      const u = a;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === hr.toLowerCase()) continue;
      const c = Hs(u.layout);
      c && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: c }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === en || i.some((a) => a.id === s)) ? s : null;
  return { version: _o, layout: r, activePresetId: l, presets: i };
}
function Sg(n) {
  const e = {
    version: _o,
    layout: n.layout ? Ci(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Ci(t.layout) }))
  };
  return JSON.stringify(e);
}
function Cg(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${qp}:${t}:${r}:${i}`;
}
function Ng(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), o = Math.min(r, i), s = Math.max(r, i), l = new Set(e.slice(o, s + 1)), a = [];
  if (t.forEach((d, h) => {
    l.has(d) && a.push(h);
  }), a.length === 0) return;
  const u = a[0], c = a[a.length - 1];
  if (c - u + 1 === a.length) {
    for (let d = u; d <= c; d++)
      if (!l.has(t[d])) return;
    return [u, c];
  }
}
function nm({
  model: n,
  orderedItems: e,
  panelId: t,
  labelledBy: r
}) {
  const { resolved: i, moveColumn: o, reorderColumn: s } = n, l = We(() => new Set(i.frozenKeys), [i.frozenKeys]), a = We(() => new Set(i.lockedKeys), [i.lockedKeys]), u = te(
    (k) => a.has(k.spec.key) ? "locked" : l.has(k.spec.key) ? "frozen" : "rest",
    [a, l]
  ), c = We(() => {
    const k = { locked: 0, frozen: 0, rest: 0 };
    for (const I of e) k[u(I)] += 1;
    return k;
  }, [e, u]), d = te((k, I) => {
    if (a.has(k.spec.key)) return !1;
    const B = u(k), w = e.filter((_) => u(_) === B), R = w.findIndex((_) => _.spec.key === k.spec.key) + I;
    return R >= 0 && R < w.length;
  }, [e, a, u]), h = N(/* @__PURE__ */ new Map()), p = N(/* @__PURE__ */ new Map()), m = te((k) => h.current.get(k) ?? null, []), [g, b] = ne(null), v = te((k, I) => {
    if (s) {
      s(k, I);
      return;
    }
    b({ key: k, overKey: I, lastLayout: null });
  }, [s]);
  fe(() => {
    if (!g || g.lastLayout === i.layout) return;
    const k = new Set(i.lockedKeys), I = new Set(i.frozenKeys), B = (V) => k.has(V) ? "locked" : I.has(V) ? "frozen" : "rest", w = B(g.key), O = i.visibleKeys.filter((V) => B(V) === w), R = O.indexOf(g.key), _ = O.indexOf(g.overKey);
    if (R < 0 || _ < 0 || R === _) {
      b(null);
      return;
    }
    b((V) => V && { ...V, lastLayout: i.layout }), o(g.key, _ > R ? 1 : -1);
  }, [g, i, o]);
  const [x, C] = ne(null);
  fe(() => {
    if (!x) return;
    const k = p.current.get(x);
    k && (k.focus({ preventScroll: !0 }), C(null));
  }, [x, i.visibleKeys]);
  const S = We(() => e.map((k) => ({
    key: k.spec.key,
    zone: u(k),
    draggable: !a.has(k.spec.key)
  })), [e, u, a]), T = Ip({
    rows: S,
    rowElement: m,
    onReorder: v
  });
  return /* @__PURE__ */ M(
    "div",
    {
      role: "tabpanel",
      id: t,
      "aria-labelledby": r,
      className: "space-y-3",
      children: [
        /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Drag the grip to reorder within a zone, or focus it and press ↑/↓. Frozen identity columns stay pinned to the leading edge; use the pin to freeze or unfreeze. Escape cancels a drag." }),
        /* @__PURE__ */ f("div", { className: "max-h-[min(52vh,500px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: e.length === 0 ? /* @__PURE__ */ f("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", children: "No visible columns." }) : e.map((k, I) => {
          const B = u(k), w = I > 0 ? e[I - 1] : null, O = [];
          I === 0 ? O.push({ key: "start", label: B === "locked" ? "Always shown" : B === "frozen" ? "Frozen columns" : "Columns" }) : w && u(w) !== B && O.push({ key: B, label: B === "frozen" ? "Frozen columns" : B === "rest" ? "Columns" : "Always shown" });
          const R = k.spec.key, _ = a.has(R), V = l.has(R), W = k.spec.label, re = d(k, -1), le = d(k, 1), oe = T.draggingKey === R;
          return /* @__PURE__ */ M(ot.Fragment, { children: [
            O.map((D) => /* @__PURE__ */ M(
              "div",
              {
                className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
                children: [
                  D.label,
                  D.key === "frozen" && c.frozen > 0 ? ` (${c.frozen})` : ""
                ]
              },
              D.key
            )),
            /* @__PURE__ */ M(
              "div",
              {
                ref: (D) => {
                  D ? h.current.set(R, D) : h.current.delete(R);
                },
                "data-glide-order-row": R,
                "data-column-zone": B,
                "data-dragging": oe ? "true" : void 0,
                "data-drop-target": T.draggingKey && T.overKey === R ? "true" : void 0,
                style: T.rowStyle(R),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${oe ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : ""}`,
                children: [
                  /* @__PURE__ */ f(
                    Mp,
                    {
                      ref: (D) => {
                        D ? p.current.set(R, D) : p.current.delete(R);
                      },
                      label: W,
                      disabled: _,
                      title: _ ? "Pinned — cannot be reordered" : "Drag to reorder",
                      ..._ ? {} : T.gripProps(R),
                      onKeyDown: (D) => {
                        if (_ || D.key !== "ArrowUp" && D.key !== "ArrowDown") return;
                        D.preventDefault(), D.stopPropagation();
                        const $ = D.key === "ArrowUp" ? -1 : 1;
                        d(k, $) && (o(R, $), C(R));
                      }
                    }
                  ),
                  /* @__PURE__ */ M("span", { className: "min-w-0 flex-1 truncate font-medium text-[color:var(--ui-text-strong)]", title: W, children: [
                    W,
                    k.spec.group && /* @__PURE__ */ f("span", { className: "ml-1.5 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: k.spec.group })
                  ] }),
                  _ ? /* @__PURE__ */ M("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ f(Gs, { className: "w-3 h-3" }),
                    " Pinned"
                  ] }) : /* @__PURE__ */ M(st, { children: [
                    k.spec.identity && /* @__PURE__ */ f(
                      Ye,
                      {
                        variant: "subtle",
                        size: "minimal",
                        iconOnly: !0,
                        active: V,
                        onClick: () => n.setFrozen(R, !V),
                        "aria-label": V ? `Unfreeze ${W}` : `Freeze ${W}`,
                        title: V ? `Unfreeze ${W}` : `Freeze ${W}`,
                        children: V ? /* @__PURE__ */ f(Xs, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Qs, { className: "w-3.5 h-3.5" })
                      }
                    ),
                    /* @__PURE__ */ f(
                      Ye,
                      {
                        variant: "subtle",
                        size: "minimal",
                        iconOnly: !0,
                        disabled: !re,
                        onClick: () => n.moveColumn(R, -1),
                        "aria-label": `Move ${W} up`,
                        title: `Move ${W} up`,
                        children: /* @__PURE__ */ f(Us, { className: "w-3.5 h-3.5" })
                      }
                    ),
                    /* @__PURE__ */ f(
                      Ye,
                      {
                        variant: "subtle",
                        size: "minimal",
                        iconOnly: !0,
                        disabled: !le,
                        onClick: () => n.moveColumn(R, 1),
                        "aria-label": `Move ${W} down`,
                        title: `Move ${W} down`,
                        children: /* @__PURE__ */ f(Js, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ] })
                ]
              }
            )
          ] }, R);
        }) })
      ]
    }
  );
}
function rm({ open: n, onClose: e, model: t, theme: r }) {
  const { specs: i, resolved: o, presets: s, activePresetId: l, canResetWidths: a } = t, [u, c] = ne("columns"), [d, h] = ne(""), [p, m] = ne(""), [g, b] = ne(null), [v, x] = ne(null), [C, S] = ne(""), T = N({ columns: null, order: null, presets: null }), k = N(null), I = sr(), B = l ?? (o.layout.mode === "all" ? en : null), w = We(() => ec(s), [s]);
  fe(() => {
    n && (h(""), m(""), b(null), x(null), S(""));
  }, [n]);
  const O = We(() => {
    const L = o.ordered.map((ie) => ie.spec);
    return d.trim() ? em(L, d) : L;
  }, [o.ordered, d]), R = We(() => tm(O), [O]), _ = We(() => new Set(o.visibleKeys), [o.visibleKeys]), V = We(
    () => O.filter((L) => !_.has(L.key)).map((L) => L.key),
    [O, _]
  ), W = o.hiddenCount, re = o.visibleKeys.length, le = [
    { id: "columns", label: `Columns (${i.length})` },
    { id: "order", label: "Order" },
    { id: "presets", label: "Presets" }
  ], oe = te((L, ie) => {
    var Z;
    if (L.key !== "ArrowRight" && L.key !== "ArrowLeft" && L.key !== "Home" && L.key !== "End") return;
    L.preventDefault();
    let U = ie;
    L.key === "ArrowRight" ? U = (ie + 1) % le.length : L.key === "ArrowLeft" ? U = (ie - 1 + le.length) % le.length : L.key === "Home" ? U = 0 : U = le.length - 1;
    const ge = le[U].id;
    c(ge), (Z = T.current[ge]) == null || Z.focus();
  }, [le.length]), D = te(() => {
    V.length !== 0 && t.revealColumns(V);
  }, [V, t]), $ = te(() => {
    const L = p.trim(), ie = Fs(L, s, { allowExistingUpdate: !0 });
    if (ie) {
      b(ie);
      return;
    }
    t.savePreset(L), b(null), m("");
  }, [t, p, s]), K = te((L) => {
    b(null), x(L.id), S(L.name);
  }, []), he = te(() => {
    x(null), S(""), b(null);
  }, []), E = te(() => {
    if (!v) return;
    const L = Fs(C, s, { excludeId: v });
    if (L) {
      b(L);
      return;
    }
    t.renamePreset(v, C.trim()), b(null), x(null), S("");
  }, [t, s, C, v]), X = /* @__PURE__ */ M(Ru, { children: [
    /* @__PURE__ */ f(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": W,
        children: W > 0 ? `${W} hidden · ${re} of ${i.length} columns shown` : `${i.length} column${i.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ f(Sr, { variant: "hero", onClick: e, children: "Done" })
  ] });
  return /* @__PURE__ */ f(
    $l,
    {
      open: n,
      onClose: e,
      title: "Manage columns",
      icon: /* @__PURE__ */ f(Zs, { className: "w-4 h-4" }),
      width: "max-w-[720px]",
      theme: r,
      footer: X,
      children: /* @__PURE__ */ M("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, "data-glide-manager-tab": u, children: [
        /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ f(
            Ye,
            {
              variant: "outline",
              onClick: () => t.showAll(),
              disabled: W === 0 && o.layout.mode === "all",
              icon: /* @__PURE__ */ f(ni, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all"
            }
          ),
          /* @__PURE__ */ f(
            Ye,
            {
              variant: "outline",
              onClick: () => t.resetOrder(),
              icon: /* @__PURE__ */ f(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset order"
            }
          ),
          a && /* @__PURE__ */ f(
            Ye,
            {
              variant: "outline",
              onClick: () => t.resetWidths(),
              icon: /* @__PURE__ */ f(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset widths"
            }
          )
        ] }),
        /* @__PURE__ */ f(
          "div",
          {
            role: "tablist",
            "aria-label": "Column settings",
            className: "flex items-center gap-1 border-b border-[color:var(--ui-border)] pb-1",
            children: le.map((L, ie) => {
              const U = u === L.id;
              return /* @__PURE__ */ f(
                "button",
                {
                  ref: (ge) => {
                    T.current[L.id] = ge;
                  },
                  type: "button",
                  role: "tab",
                  id: `${I}-tab-${L.id}`,
                  "aria-selected": U,
                  "aria-controls": `${I}-panel-${L.id}`,
                  tabIndex: U ? 0 : -1,
                  onClick: () => c(L.id),
                  onKeyDown: (ge) => oe(ge, ie),
                  className: `rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${U ? "bg-[var(--ui-item-active-bg)] text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                  children: L.label
                },
                L.id
              );
            })
          }
        ),
        u === "columns" && /* @__PURE__ */ M(
          "div",
          {
            role: "tabpanel",
            id: `${I}-panel-columns`,
            "aria-labelledby": `${I}-tab-columns`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ M("div", { className: "relative min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f(Ar, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      ref: k,
                      type: "text",
                      inputMode: "search",
                      value: d,
                      onChange: (L) => h(L.target.value),
                      placeholder: "Search columns, groups…",
                      "aria-label": "Search columns",
                      className: `w-full pl-8 pr-8 ${Fn("sm")}`,
                      "data-glide-column-search": !0
                    }
                  ),
                  d && /* @__PURE__ */ f(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Clear column search",
                      title: "Clear search",
                      onClick: () => {
                        var L;
                        h(""), (L = k.current) == null || L.focus();
                      },
                      className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
                      children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                V.length > 0 && /* @__PURE__ */ M(
                  Ye,
                  {
                    variant: "subtle",
                    size: "minimal",
                    onClick: D,
                    icon: /* @__PURE__ */ f(mc, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: [
                      "Reveal ",
                      V.length,
                      " hidden match",
                      V.length === 1 ? "" : "es"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ f("div", { className: "max-h-[min(48vh,460px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)]", children: R.length === 0 ? /* @__PURE__ */ M("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: [
                "No columns match “",
                d.trim(),
                "”."
              ] }) : R.map((L) => /* @__PURE__ */ M("div", { role: "group", "aria-label": L.group, "data-glide-column-group": L.group, children: [
                /* @__PURE__ */ M("div", { className: "sticky top-0 z-[1] border-b border-[color:var(--ui-border)] bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: [
                  L.group,
                  /* @__PURE__ */ f("span", { className: "ml-1.5 font-normal normal-case tracking-normal text-[color:var(--ui-text-faint)]", children: L.columns.length })
                ] }),
                L.columns.map((ie) => {
                  const U = o.ordered.find((Ie) => Ie.spec.key === ie.key), ge = !!(U != null && U.visible), Z = !!ie.locked, ce = !!(U != null && U.frozen), P = ge && re <= 1 && !Z, Te = Z || P, pe = !ge && d.trim().length > 0;
                  return /* @__PURE__ */ M(
                    "div",
                    {
                      "data-glide-column-row": ie.key,
                      "data-column-visible": ge ? "true" : "false",
                      style: pe ? { boxShadow: "inset 2px 0 0 var(--ui-accent-solid)" } : void 0,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ f(
                          Sl,
                          {
                            variant: "plain",
                            checked: ge,
                            disabled: Te,
                            onChange: (Ie) => t.toggleColumn(ie.key, Ie),
                            label: /* @__PURE__ */ f("span", { className: "truncate", title: ie.label, children: ie.label }),
                            className: "min-w-0 flex-1"
                          }
                        ),
                        !ge && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" }),
                        Z && /* @__PURE__ */ M("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", title: "Always shown", children: [
                          /* @__PURE__ */ f(Gs, { className: "w-3 h-3" }),
                          " Always shown"
                        ] }),
                        pe && /* @__PURE__ */ f(
                          Ye,
                          {
                            variant: "outline",
                            size: "minimal",
                            onClick: () => t.revealColumns([ie.key]),
                            "aria-label": `Reveal ${ie.label}`,
                            children: "Reveal"
                          }
                        ),
                        ie.identity && !Z && /* @__PURE__ */ f(
                          Ye,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            disabled: !ge,
                            active: ce,
                            onClick: () => t.setFrozen(ie.key, !ce),
                            "aria-label": ce ? `Unfreeze ${ie.label}` : `Freeze ${ie.label}`,
                            title: ce ? `Unfreeze ${ie.label}` : `Freeze ${ie.label}`,
                            children: ce ? /* @__PURE__ */ f(Xs, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Qs, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ]
                    },
                    ie.key
                  );
                })
              ] }, L.group)) }),
              d.trim() && /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Hidden fields are searched too — use Reveal to show a hidden match without moving the selected cell." })
            ]
          }
        ),
        u === "order" && /* @__PURE__ */ f(
          nm,
          {
            model: t,
            orderedItems: o.visible,
            panelId: `${I}-panel-order`,
            labelledBy: `${I}-tab-order`
          }
        ),
        u === "presets" && /* @__PURE__ */ M(
          "div",
          {
            role: "tabpanel",
            id: `${I}-panel-presets`,
            "aria-labelledby": `${I}-tab-presets`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ M("div", { className: "flex flex-wrap items-end gap-2", children: [
                /* @__PURE__ */ M("label", { className: "min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f("span", { className: "mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Save current layout as" }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      type: "text",
                      value: p,
                      onChange: (L) => {
                        m(L.target.value), g && b(null);
                      },
                      onKeyDown: (L) => {
                        L.key === "Enter" && (L.preventDefault(), $());
                      },
                      placeholder: "e.g. Essential columns",
                      "aria-label": "Preset name",
                      className: `w-full ${Fn("sm")}`,
                      "data-glide-preset-name": !0
                    }
                  )
                ] }),
                /* @__PURE__ */ f(
                  Ye,
                  {
                    variant: "solid",
                    onClick: $,
                    disabled: !p.trim(),
                    icon: /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: "Save preset"
                  }
                )
              ] }),
              g && /* @__PURE__ */ f(
                "p",
                {
                  role: "alert",
                  "data-glide-preset-error": !0,
                  className: "text-[11px] text-[color:var(--ui-danger-text)]",
                  children: g
                }
              ),
              /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Presets are personal to you and this grid (this project), stored locally — outside project history and sync. Saving with an existing preset name updates it. Widths are captured with the column layout." }),
              /* @__PURE__ */ f("div", { className: "rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: w.map((L) => {
                const ie = B === L.id, U = v === L.id, ge = !!L.builtin;
                return /* @__PURE__ */ f(
                  "div",
                  {
                    "data-glide-preset-row": L.id,
                    "data-preset-active": ie ? "true" : "false",
                    className: "flex flex-wrap items-center gap-2 px-3 py-2 text-xs",
                    children: U ? /* @__PURE__ */ M(st, { children: [
                      /* @__PURE__ */ f(
                        "input",
                        {
                          type: "text",
                          value: C,
                          onChange: (Z) => {
                            S(Z.target.value), g && b(null);
                          },
                          onKeyDown: (Z) => {
                            Z.key === "Enter" && (Z.preventDefault(), E()), Z.key === "Escape" && (Z.preventDefault(), Z.stopPropagation(), he());
                          },
                          "aria-label": `Rename ${L.name}`,
                          className: `min-w-[140px] flex-1 ${Fn("sm")}`,
                          autoFocus: !0
                        }
                      ),
                      /* @__PURE__ */ f(Ye, { variant: "solid", size: "minimal", onClick: E, disabled: !C.trim(), children: "Save" }),
                      /* @__PURE__ */ f(Ye, { variant: "subtle", size: "minimal", onClick: he, children: "Cancel" })
                    ] }) : /* @__PURE__ */ M(st, { children: [
                      /* @__PURE__ */ M("span", { className: "flex min-w-0 flex-1 items-center gap-1.5", children: [
                        /* @__PURE__ */ f("span", { className: "truncate font-medium text-[color:var(--ui-text-strong)]", children: L.name }),
                        ge && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Built-in" }),
                        ie && /* @__PURE__ */ f("span", { className: "shrink-0 rounded bg-[var(--ui-item-active-bg)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]", children: "Active" })
                      ] }),
                      /* @__PURE__ */ f(
                        Ye,
                        {
                          variant: ie ? "subtle" : "outline",
                          size: "minimal",
                          onClick: () => t.applyPreset(L.id),
                          disabled: ie,
                          icon: ie ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                          children: ie ? "Applied" : "Apply"
                        }
                      ),
                      !ge && /* @__PURE__ */ M(st, { children: [
                        /* @__PURE__ */ f(
                          Ye,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => K(L),
                            "aria-label": `Rename ${L.name}`,
                            title: `Rename ${L.name}`,
                            children: /* @__PURE__ */ f(qs, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ f(
                          Ye,
                          {
                            variant: "danger-ghost",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => t.deletePreset(L.id),
                            "aria-label": `Delete ${L.name}`,
                            title: `Delete ${L.name}`,
                            children: /* @__PURE__ */ f(li, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ] })
                  },
                  L.id
                );
              }) })
            ]
          }
        )
      ] })
    }
  );
}
function Ks() {
  const n = Br(wo());
  return /* @__PURE__ */ f(Qe.Separator, { className: n.separator });
}
function Tg({
  model: n,
  extraItems: e,
  reveal: t = !1,
  compact: r = !1,
  theme: i,
  align: o = "left",
  presenceAnchor: s,
  className: l = "",
  label: a = "View columns",
  testId: u
}) {
  const c = _t(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), h = d === "dark" ? "dark" : "light", [p, m] = ne(!1), [g, b] = ne(!1), v = N(null), { resolved: x, presets: C, activePresetId: S, canResetWidths: T } = n, k = x.hiddenCount, I = We(() => ec(C), [C]), B = S ?? (x.layout.mode === "all" ? en : null), w = k > 0 ? /* @__PURE__ */ f(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, O = k > 0 ? `${a} — ${k} hidden` : a, R = te(() => {
    m(!1), b(!0);
  }, []), _ = te(() => {
    var re;
    const W = (re = v.current) == null ? void 0 : re.querySelector('button, [role="button"]');
    W == null || W.focus(), R();
  }, [R]), V = t ? /* @__PURE__ */ M(
    Ye,
    {
      theme: h,
      variant: "subtle",
      title: O,
      "aria-label": O,
      icon: /* @__PURE__ */ f(ni, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        w,
        /* @__PURE__ */ f(un, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ M(
    Ye,
    {
      theme: h,
      variant: "subtle",
      size: "minimal",
      title: O,
      "aria-label": O,
      icon: /* @__PURE__ */ f(ni, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        w,
        /* @__PURE__ */ f(un, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ M("span", { ref: v, className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ M(
      Hr,
      {
        open: p,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: V,
        children: [
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: _,
              icon: /* @__PURE__ */ f(Zs, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ M("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: k === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ f(ni, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: () => {
                n.resetOrder(), T && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ f(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: T ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ f(Ks, {}),
          /* @__PURE__ */ f(Il, { id: "glide-column-views", label: "Column views", width: "w-64", children: I.map((W) => {
            const re = B === W.id;
            return /* @__PURE__ */ f(
              Zn,
              {
                selected: re,
                onClick: () => {
                  n.applyPreset(W.id), m(!1);
                },
                trailing: re ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: W.name
              },
              W.id
            );
          }) }),
          e ? /* @__PURE__ */ M(st, { children: [
            /* @__PURE__ */ f(Ks, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ f(
      rm,
      {
        open: g,
        onClose: () => b(!1),
        model: n,
        theme: h
      }
    )
  ] });
}
export {
  en as ALL_COLUMNS_PRESET_ID,
  hr as ALL_COLUMNS_PRESET_NAME,
  Ye as Button,
  lg as CardSection,
  vo as CheckMark,
  Sl as Checkbox,
  jm as Checklist,
  eg as ChromeHeader,
  Zm as ContentRow,
  Dm as ContextMenu,
  Lm as ContextMenuDivider,
  $m as ContextMenuItem,
  zm as ContextMenuSub,
  Ja as DRAG_ACTIVATION_DISTANCE,
  nu as DROPDOWN_MAX_HEIGHT,
  Km as DatePicker,
  Om as DialogProvider,
  Mp as DragGrip,
  Zn as DropdownItem,
  Hr as DropdownMenu,
  Il as DropdownSubmenu,
  xo as DropdownThemeContext,
  xp as FONTS,
  qm as FloatingChrome,
  Hm as FloatingToggle,
  kp as FontMenu,
  og as FormatToolbar,
  qp as GLIDE_COLUMN_STORE_PREFIX,
  _o as GLIDE_COLUMN_STORE_VERSION,
  rm as GlideColumnManagerDialog,
  Tg as GlideViewMenu,
  Ge as IS_COARSE,
  Xc as IS_TOUCH_CAPABLE,
  Im as ItemManagerDropdown,
  Bm as LongPressMenuProvider,
  Rn as MORPH_EASE,
  Lt as MORPH_MS,
  po as MORPH_OPACITY_MS,
  _r as MenuHighlightContext,
  Ml as MenuSearchContext,
  $l as Modal,
  Ru as ModalFooter,
  Sr as ModalFooterButton,
  ag as MorphActionField,
  $p as MorphSearchField,
  kl as NO_SELECTION_IDS,
  sg as NumberInput,
  cg as PickerField,
  wm as PopoutWindowContext,
  ig as RICH_TEXT_STATE_IDLE,
  Wm as RadioList,
  vp as RichTextEditor,
  Np as SCRUB_PX_PER_STEP,
  Op as SearchMenu,
  Qm as SectionHeader,
  Xm as Seg,
  hi as SelectionCheck,
  wl as SelectionContext,
  Nl as SelectionFooter,
  tg as StructureControls,
  Co as SubmenuContext,
  Rm as TAB_PILL,
  nd as TB_BTN,
  Ur as TB_BTN_ICON,
  rd as TB_DANGER,
  Fl as TB_DIVIDER,
  id as TB_INPUT,
  Gm as TB_NUM,
  sd as TB_PICKER,
  Vm as TB_ROW_LABEL,
  od as TB_SEG,
  Ym as TB_TOGGLE,
  Jm as TB_TOGGLE_OFF,
  Um as TB_TOGGLE_ON,
  Cl as TabFace,
  Mm as ThemeProvider,
  Am as ThemeScope,
  dp as Token,
  up as TokenChipView,
  Jr as ToolButton,
  Gn as Tooltip,
  mo as ZOOM_FROM,
  xg as activeGlideColumnPresetId,
  vg as applyGlideColumnPreset,
  Pp as buildSearchMenuRows,
  Jp as builtInAllColumnsPreset,
  au as buttonCloudOf,
  Fo as clampNumber,
  tu as cloneOverlayClose,
  Y as coarsePx,
  fu as countHidden,
  zs as defaultGlideColumnLayout,
  bg as deleteGlideColumnPreset,
  wg as emptyGlideColumnStore,
  rg as escapeHtml,
  Ls as formatPickerValues,
  rl as getCoarseScale,
  Br as getDropdownClasses,
  Tm as getHardwareKeyboard,
  Nm as getLastPointerType,
  Gp as glideColumnPresetList,
  Cg as glideColumnStoreKey,
  Fs as glidePresetNameError,
  Qp as glidePresetWidths,
  tm as groupGlideColumns,
  Go as groupSelectionState,
  Kp as hasPickerMatch,
  Fn as inputCls,
  Ap as isDragActivated,
  an as isImeConfirm,
  Bu as isInteractiveElement,
  km as isPhoneViewport,
  Qi as isTouchLike,
  Bp as lastPickerSegment,
  zp as matchSearchItem,
  bl as menuAttributesOf,
  Ai as menuThemeOf,
  hg as moveGlideColumn,
  Is as nearestDragTarget,
  al as nearestOverlayOrigin,
  Ho as normalizeGlideColumnSpecs,
  Ya as normalizeSpaces,
  Qt as orderByCatalogue,
  nr as overlayMorphEnabled,
  kg as parseGlideColumnStore,
  Lp as parseSearchTags,
  Hp as pickerCommittedKeys,
  Mn as pickerItemKey,
  Za as pickerItemLabel,
  Fp as pickerSegments,
  eu as playOverlayClose,
  Zc as playOverlayOpen,
  Ms as preprocessTokenHtml,
  ec as presetListFor,
  Ng as remapGlideSpan,
  yg as renameGlideColumnPreset,
  Up as reorderGlideColumn,
  mg as resetGlideColumnOrder,
  tn as resolveGlideColumns,
  Si as resolvePickerSegment,
  $s as resolvePickerText,
  fg as revealGlideColumns,
  bn as revealRowInScroller,
  dl as safeAreaInsets,
  Pn as sameSelection,
  lp as sanitizeRichText,
  gg as saveGlideColumnPreset,
  Tp as scrubbedValue,
  em as searchGlideColumns,
  Qa as searchMenuContent,
  lu as segModeOf,
  Sg as serializeGlideColumnStore,
  Sm as setCoarseScale,
  pg as setGlideColumnFrozen,
  Jo as setSelected,
  Yp as showAllGlideColumns,
  ug as snapshotGlideColumnLayout,
  Cp as steppedValue,
  ng as stripRichText,
  ap as stripTokenWrappers,
  dg as toggleGlideColumn,
  du as toggleSelected,
  jp as unknownPickerValues,
  Cm as useCoarse,
  go as useCoarseItemTap,
  tt as useCoarseScale,
  En as useCoarseSize,
  ho as useCurrentDocument,
  Fr as useCurrentWindow,
  Pm as useDialog,
  fl as useDropdownPosition,
  wo as useDropdownTheme,
  Em as useHardwareKeyboard,
  Ll as useInputSize,
  So as useItemSize,
  _t as useKitTheme,
  Qc as useLastPointerType,
  Fm as useLongPressOptOut,
  No as useMenuHighlight,
  Nu as useMenuSearch,
  Mi as useOverlayMorph,
  fo as usePopoutWindow,
  mr as usePortalTarget,
  vl as useRevealRowOnOpen,
  xl as useSelection,
  hu as useSelectionContext,
  td as useSlidingPill,
  _m as useTouchMode,
  Ip as useVerticalDragReorder,
  Rp as verticalDragTransforms,
  ul as visualViewportBox
};
