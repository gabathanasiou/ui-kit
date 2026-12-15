"use client";
import { jsx as h, jsxs as M, Fragment as ot } from "react/jsx-runtime";
import it, { useContext as un, createContext as dn, useState as ne, useEffect as fe, useRef as N, useCallback as ee, useLayoutEffect as Qe, useMemo as We, useId as sr, useImperativeHandle as js } from "react";
import * as Xe from "@radix-ui/react-dropdown-menu";
import { Minus as lc, Check as An, Search as Ar, X as jn, Pencil as Ws, CopyPlus as qs, Trash2 as si, RotateCcw as Rr, Plus as Ci, ChevronRight as li, ChevronLeft as Vs, ArrowUp as Ys, ArrowDown as Us, ChevronDown as cn, Underline as ac, Strikethrough as cc, RemoveFormatting as uc, Link as dc, ChevronUp as fc, GripVertical as hc, Anchor as pc, Lock as Js, PinOff as Gs, Pin as Xs, Eye as ti, EyeOff as mc, Columns3 as Qs } from "lucide-react";
import { computePosition as gc, offset as Zs, flip as el, shift as tl, size as yc, useFloating as bc, autoUpdate as vc } from "@floating-ui/react-dom";
import * as Ln from "@radix-ui/react-dialog";
import { createPortal as Ni, flushSync as xc } from "react-dom";
import { mergeAttributes as wc, ReactNodeViewRenderer as kc, NodeViewWrapper as Sc, useEditor as Cc, EditorContent as Nc } from "@tiptap/react";
import { PluginKey as an, Plugin as vn, Selection as tr, TextSelection as Gt, NodeSelection as lr, AllSelection as Tc } from "@tiptap/pm/state";
import { DecorationSet as Wr, Decoration as Ec } from "@tiptap/pm/view";
import Mc from "@tiptap/starter-kit";
import Ac from "@tiptap/extension-placeholder";
import { TextStyle as Rc, FontFamily as Ic, FontSize as Dc } from "@tiptap/extension-text-style";
import $c from "@tiptap/extension-color";
import zc from "@tiptap/extension-link";
import Lc from "@tiptap/extension-underline";
import Pc from "@tiptap/suggestion";
import { Mention as Oc } from "@tiptap/extension-mention";
import { createRoot as Fc } from "react-dom/client";
const Bc = "[data-modal-stack]", _c = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Ji = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Kc = 2, Hc = 4, ai = /* @__PURE__ */ new WeakMap();
function ci(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function Ht(n) {
  if (!ci(n)) return !1;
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
  if (!Ht(n) || !n.isConnected) return !1;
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
function zn(n, e) {
  if (!gn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function Gi(n) {
  if (!Ht(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Ji)).filter((o) => Ht(o) && o !== n && !n.contains(o) && gn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & Hc ? r.push(o) : s & Kc && i.unshift(o);
  }
  return { next: r, prev: i };
}
function jc(n) {
  let e = null;
  if (ci(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    ci(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(_c);
  return Ht(t) ? t : Ht(e) ? e : null;
}
function Wc(n) {
  return ai.get(n);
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
  if (e || (e = qc(), n && ai.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Gi(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = jc(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    Ht(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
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
  const e = ai.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, ai.delete(n);
    }
}
typeof document < "u" && Or(document);
function Yc(n, e) {
  var d, f;
  const t = Or(n), r = (p) => Ht(p) && Ht(e) && e.contains(p), i = Ht(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && gn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((p) => !!p && !r(p.el)).sort((p, m) => m.seq - p.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? gn(l.el) ? (a = l.el, { next: u, prev: c } = Gi(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Gi(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function Uc(n, e) {
  const t = n.doc, r = Or(t), i = Ht(t.activeElement) ? t.activeElement : null, o = !!i && ci(e) && e.contains(i), s = i && !o && gn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && n.openSeq < f.openSeq)) return "kept";
  }
  const l = (f) => (r.lastRestore = { el: f, openSeq: n.openSeq }, "restored");
  if (zn(n.opener, t)) return l(n.opener);
  for (const f of n.next)
    if (zn(f, t)) return l(f);
  for (const f of n.prev)
    if (zn(f, t)) return l(f);
  const a = Array.from(t.querySelectorAll(Bc)).filter((f) => Ht(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), u = a[a.length - 1] ?? null;
  if (u) {
    const f = Array.from(u.querySelectorAll(Ji)).find(gn) ?? null;
    if (zn(f, t)) return l(f);
    if (gn(u) && zn(u, t)) return l(u);
  }
  const c = t.querySelector('main, [role="main"]');
  if (Ht(c) && gn(c)) {
    if (zn(c, t)) return l(c);
    const f = c.hasAttribute("tabindex");
    f || c.setAttribute("tabindex", "-1");
    let p = !1;
    try {
      c.focus(), p = t.activeElement === c;
    } catch {
      p = !1;
    }
    if (p)
      return f || c.addEventListener("blur", () => c.removeAttribute("tabindex"), { once: !0 }), l(c);
    f || c.removeAttribute("tabindex");
  }
  const d = Array.from(t.querySelectorAll(Ji)).find(gn) ?? null;
  return zn(d, t) ? l(d) : "none";
}
const co = dn(null), Jc = co.Provider;
function Gc({ value: n, children: e }) {
  return n != null && n.document && Or(n.document), /* @__PURE__ */ h(Jc, { value: n, children: e });
}
const xm = Object.assign(co, {
  Provider: Gc
});
function uo() {
  const n = un(co);
  return n != null && n.document && Or(n.document), n;
}
function mr() {
  const n = uo();
  return n ? n.document.body : null;
}
function fo() {
  const n = uo();
  return n ? n.document : typeof document < "u" ? document : null;
}
function Fr() {
  return uo() ?? (typeof window < "u" ? window : null);
}
const gr = typeof window < "u", Ge = gr && window.matchMedia("(pointer: coarse)").matches, Xc = gr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function wm() {
  return gr && window.matchMedia("(max-width: 600px)").matches;
}
let Ti = 0.5;
const Ir = /* @__PURE__ */ new Set();
function km(n) {
  Ti = Math.max(0, Math.min(1, n)), Ir.forEach((e) => e());
}
function nl() {
  return Ti;
}
function Sm() {
  const [, n] = ne(0);
  return fe(() => {
    const e = () => n((t) => t + 1);
    return Ir.add(e), () => {
      Ir.delete(e);
    };
  }, []), Ge && Ti > 0;
}
function Ze() {
  const [, n] = ne(0);
  return fe(() => {
    const e = () => n((t) => t + 1);
    return Ir.add(e), () => {
      Ir.delete(e);
    };
  }, []), Ti;
}
function Y(n, e, t) {
  return Ge ? Math.round(n + (e - n) * t) : n;
}
function En(n, e) {
  const t = Ze();
  return Ge && t > 0 ? {
    padding: `${Y(n.py, e.py, t)}px ${Y(n.px, e.px, t)}px`,
    fontSize: `${Y(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function rl() {
  const n = Ze(), e = Ge && n > 0;
  return {
    box: e ? Y(28, 36, n) : 20,
    icon: e ? Y(16, 20, n) : 14
  };
}
function Xi(n) {
  return n === "touch" || n === "pen";
}
let Qn = null;
const Qi = /* @__PURE__ */ new Set();
gr && window.addEventListener("pointerdown", (n) => {
  Qn = n.pointerType, Qi.forEach((e) => e());
}, !0);
function Cm() {
  return Qn;
}
function Qc() {
  const [, n] = ne(0), e = N(Qn);
  return fe(() => {
    const t = () => {
      e.current !== Qn && (e.current = Qn, n((r) => r + 1));
    };
    return Qi.add(t), () => {
      Qi.delete(t);
    };
  }, []), Qn;
}
const il = ["(any-hover: hover)", "(any-pointer: fine)"];
function ol() {
  return gr ? il.some((n) => window.matchMedia(n).matches) : !1;
}
let ui = ol();
const Zi = /* @__PURE__ */ new Set();
function Yo(n) {
  ui !== n && (ui = n, Zi.forEach((e) => e()));
}
var Hs;
if (gr) {
  const n = () => Yo(ol());
  for (const s of il) {
    const l = window.matchMedia(s);
    (Hs = l.addEventListener) == null || Hs.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Yo(!0));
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
function Nm() {
  return ui;
}
function Tm() {
  const [, n] = ne(0);
  return fe(() => {
    const e = () => n((t) => t + 1);
    return Zi.add(e), () => {
      Zi.delete(e);
    };
  }, []), ui;
}
const At = 220, Rn = "cubic-bezier(0.32, 0.72, 0, 1)", ho = 170, po = 0.94;
function sl(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function nr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function di(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = sl(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${At}ms ${Rn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, At + 80));
    });
  });
}
function ll(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function al(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return ll({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function Zc(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${po})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = al(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${At}ms ${Rn}, opacity ${ho}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, At + 60);
    });
  });
}
function eu(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = al(e, t);
  e.style.transition = `transform ${At}ms ${Rn}, opacity ${ho}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${po})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, At + 60);
}
function tu(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? ll({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${At}ms ${Rn}, opacity ${ho}ms ease`, r.style.transform = `scale(${po})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, At + 60));
    });
  });
}
function Ei(n) {
  const e = N(null), [t, r] = ne(!1), i = N(null), o = N(0), s = ee((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const v = m.getBoundingClientRect();
      (v.width > 0 || v.height > 0) && (i.current = { left: v.left, top: v.top, width: v.width, height: v.height }), r(!0);
      return;
    }
    const g = e.current, b = ++o.current;
    queueMicrotask(() => {
      b === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !a.current) && g.style.visibility !== "hidden" && nr(f.current) && tu(g, c.current, i.current));
    });
  }, []), l = ee(() => {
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
  const f = N(n.morph !== !1);
  f.current = n.morph !== !1;
  const p = N(0);
  return Qe(() => {
    if (!t || !a.current || !nr(f.current)) return;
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
  }, [t, l]), Qe(() => {
    var b;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const g = e.current;
    if (!g || !nr(f.current)) {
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
function cl(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function qr(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function ul(n) {
  return n ? {
    left: qr(n, "--ui-safe-area-left"),
    right: qr(n, "--ui-safe-area-right"),
    top: qr(n, "--ui-safe-area-top"),
    bottom: qr(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const dl = 384, nu = cl;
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
  const f = N(u);
  f.current = u, Qe(() => {
    if (!t) return;
    let p = 0, m = !1;
    const g = () => {
      p || (p = requestAnimationFrame(b));
    }, b = () => {
      if (p = 0, m) return;
      const I = d.current, O = n.current, w = e.current;
      if (!I || !O || !w || !w.isConnected) return;
      const P = (r == null ? void 0 : r.current) ?? w, R = nu(I), _ = ul(I.document), V = {
        x: R.x + _.left,
        y: R.y + _.top,
        width: Math.max(0, R.width - _.left - _.right),
        height: Math.max(0, R.height - _.top - _.bottom)
      }, j = l ?? dl, re = Math.min(a, j), se = Math.max(0, w.offsetHeight - P.offsetHeight), le = Math.max(re, Math.ceil(P.scrollHeight + se)), D = Math.min(le, j);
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
      } : O, w, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Zs(o),
          el({ boundary: V, padding: s, fallbackStrategy: "bestFit" }),
          tl({ boundary: V, padding: s, mainAxis: !1 }),
          yc({
            boundary: V,
            padding: s,
            apply({ availableHeight: E }) {
              $ = Math.max(re, Math.floor(Math.min(j, E))), w.style.maxHeight = `${$}px`;
            }
          })
        ]
      }).then(({ x: E, y: G, placement: z }) => {
        m || !Number.isFinite(E) || !Number.isFinite(G) || f.current({
          top: Math.round(G),
          left: Math.round(E),
          maxH: $,
          side: z.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    b();
    const v = d.current, x = (v == null ? void 0 : v.document) ?? null, C = (v == null ? void 0 : v.visualViewport) ?? null, S = () => g(), T = (I) => {
      var w, P;
      const O = I.target;
      O && ((w = e.current) != null && w.contains(O) || (P = r == null ? void 0 : r.current) != null && P.contains(O)) || g();
    };
    C == null || C.addEventListener("resize", S), C == null || C.addEventListener("scroll", S), v == null || v.addEventListener("resize", S), x == null || x.addEventListener("scroll", T, { capture: !0, passive: !0 });
    let k = null;
    return typeof ResizeObserver < "u" && (k = new ResizeObserver(S), n.current && k.observe(n.current), e.current && k.observe(e.current), r != null && r.current && k.observe(r.current)), () => {
      m = !0, p && cancelAnimationFrame(p), C == null || C.removeEventListener("resize", S), C == null || C.removeEventListener("scroll", S), v == null || v.removeEventListener("resize", S), x == null || x.removeEventListener("scroll", T, { capture: !0 }), k == null || k.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const ru = 14, iu = 900, hl = 1e3;
let Jn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Jn = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const ou = 12;
function pl(n, e) {
  const t = Date.now() - Jn.at < hl, r = Math.hypot(e.clientX - Jn.x, e.clientY - Jn.y) <= ou, i = !!Jn.target && n.contains(Jn.target);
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
function mo(n, e = !1) {
  const t = ml(), r = N(null), i = N(0), o = (c, d, f) => {
    let p = 0;
    const m = () => {
      c.removeEventListener("click", g, !0), c.removeEventListener("pointerdown", b, !0), p && window.clearTimeout(p);
    }, g = (v) => {
      if (Math.hypot(v.clientX - d, v.clientY - f) > 14) {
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
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > ru) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > iu) return;
    i.current = Date.now();
    const f = c.currentTarget;
    n(), f.click(), o(d.doc, c.clientX, c.clientY);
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
const yl = dn(null);
function go(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function yo({ theme: n, children: e }) {
  return /* @__PURE__ */ h(yl.Provider, { value: n, children: e });
}
function Em({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = _t();
  return /* @__PURE__ */ h(yo, { theme: go({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function Mm({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = _t(), a = go({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ h(yo, { theme: a, children: /* @__PURE__ */ h(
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
  return un(yl);
}
function Mi(n, e = "dark") {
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
    const t = Mi(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function su(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function lu(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function au(n) {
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
  const r = t ?? au(n);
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
  const u = ee(() => {
    o.current = !0;
  }, []);
  return Qe(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: c, scroller: d, block: f } = a.current, p = c();
    p && (bn(p, f, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), fe(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: f } = a.current;
      bn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const cu = [];
function Jt(n, e) {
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
function uu(n, e, t, r = {}) {
  var o;
  const i = Jt(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Jt([...i, e], t);
}
function Uo(n, e, t, r, i = {}) {
  const o = Jt(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Jt([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Jt([...o, ...c], r);
}
function Jo(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function du(n, e, t) {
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
  } = n, [f, p] = ne(() => Jt(t, r)), m = We(() => new Set(s ?? []), [s]), g = We(() => new Set(f), [f]), b = o !== void 0 && f.length >= o, v = !Pn(f, t), x = ee((P) => {
    if (m.has(P)) return;
    const R = g.has(P), _ = uu(f, P, r, { max: o, disabledIds: s });
    Pn(_, f) || (p(_), d == null || d(_), c == null || c(P, !R));
  }, [f, g, m, r, o, s, c, d]), C = ee((P) => {
    const R = P.filter((j) => !m.has(j)), _ = Jo(f, R), V = Uo(f, R, _ !== "all", r, { max: o, disabledIds: s });
    Pn(V, f) || (p(V), d == null || d(V));
  }, [f, m, r, o, s, d]), S = ee((P, R = i ?? r) => {
    const _ = Uo(f, R, P, r, { max: o, disabledIds: s });
    Pn(_, f) || (p(_), d == null || d(_));
  }, [f, i, r, o, s, d]), T = ee(() => {
    f.length !== 0 && (p([]), d == null || d([]));
  }, [f, d]), k = ee((P) => {
    p(Jt(P ?? t, r));
  }, [t, r]), I = ee(() => !u || Pn(f, t) ? !1 : (u(Jt(f, r)), !0), [u, f, t, r]), O = ee(() => !a || Pn(f, t) ? !1 : (a(Jt(f, r)), !0), [a, f, t, r]), w = ee((P) => Jo(f, P), [f]);
  return {
    mode: e,
    indicator: l,
    draft: f,
    count: f.length,
    max: o,
    atMax: b,
    dirty: v,
    hiddenCount: du(f, r, i),
    isSelected: (P) => g.has(P),
    isDisabled: (P) => m.has(P),
    canToggle: (P) => !m.has(P) && (g.has(P) || !b),
    toggle: x,
    toggleGroup: C,
    setAll: S,
    clear: T,
    reset: k,
    commit: I,
    flush: O,
    cancel: k,
    groupState: w
  };
}
const wl = dn(null), fu = () => un(wl), kl = cu;
function bo({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ h(
    "span",
    {
      className: `ui-check-indicator ${n || r ? "ui-check-indicator-checked" : ""} ${t === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ M("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ M("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ h("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function Sl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", f = Ze(), p = Y(16, 20, f), m = Y(12, 14, f), g = Y(12, 14, f), b = Y(12, 16, f), v = Y(10, 12, f), x = Y(8, 10, f);
  return /* @__PURE__ */ M(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${v}px ${b}px` : void 0 },
      onClick: (S) => S.stopPropagation(),
      ...l ? { "data-theme": l } : {},
      children: [
        /* @__PURE__ */ h(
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
        d ? /* @__PURE__ */ h(bo, { checked: n, size: p, tone: u }) : /* @__PURE__ */ h("span", { className: "ui-checkbox-box", style: { width: p, height: p }, "aria-hidden": !0, children: n && /* @__PURE__ */ h("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ h("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ h("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Go = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", hu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", pu = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", mu = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", gu = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", yu = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", bu = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function vu(n) {
  if (!it.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Cl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && Ge, d = c ? " delay-200" : "", f = c ? gu : hu, p = c ? yu : pu, m = c ? bu : mu, g = u && !t, b = !!e, v = r || !b, x = !g || b && !r, C = vu(n), [S, T] = ne({ sig: C, node: n }), [k, I] = ne(null);
  C !== S.sig && (T({ sig: C, node: n }), I(S.node)), fe(() => {
    if (k == null) return;
    const w = window.setTimeout(() => I(null), 200);
    return () => window.clearTimeout(w);
  }, [k]);
  const O = k == null ? n : /* @__PURE__ */ M("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ h("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: k }, `out:${S.sig}`),
    /* @__PURE__ */ h("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${C}`)
  ] });
  return u ? /* @__PURE__ */ M(ot, { children: [
    g ? /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Go}${d} ${x ? `grid-cols-[1fr] ${p}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ h("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: O }) }) : /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: O }),
    /* @__PURE__ */ h("span", { "data-kit-label": !0, className: `grid min-w-0 ${Go}${d} ${v ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ h("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ h(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${v ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${v ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ M("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ h("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ h("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ h(ot, { children: a });
}
const Am = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Ue({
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
  collapse: f = !1,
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
  const O = _t(), w = e ?? (O == null ? void 0 : O.mode) ?? "light", P = t ?? lu(O), R = En({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), _ = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), V = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), j = "", re = "", se = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, le = "rounded", D = "rounded-[var(--ui-radius-btn)]", $ = {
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
  }, G = { base: `${re} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, z = {
    light: {
      subtle: { base: `${j} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: G,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${j} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${j} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${j} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${re} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: G,
      outline: {
        base: `${j} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${j} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, ie = I["data-state"] === "open", U = z[w][n], ge = n === "primary" || n === "solid" ? _ : n.startsWith("tab") ? V : R, Q = Ge ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, ce = Y(6, 8, Ze()), L = Y(28, 40, Ze()), Te = P === "emerald" ? "emerald" : P ? "blue" : null, pe = t === "emerald" ? "emerald" : t ? "blue" : (O == null ? void 0 : O.identityAccent) ?? "zinc", De = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Fe = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Pe;
  if (n === "tab") {
    const F = $[w];
    Pe = `${le} ${r ? Te ? K[Te].active : F.active : Te ? K[Te][w === "light" ? "inactiveLight" : "inactiveDark"] : F.inactive}`;
  } else if (n === "tab-header") {
    const F = Te ? r ? E[Te].active : E[Te].inactive : r ? he.active : he.inactive;
    Pe = `${le} ${F} ${ie ? Te ? E[Te].open : he.open : ""}`;
  } else
    Pe = `${D} ${U.base} ${ie ? U.open : ""}`, r && (Pe = `${Pe} ${i === "neutral" ? De : Fe[i]}`);
  const ke = !!d && !o, Ee = o ? { width: L, height: L, padding: 0, gap: 0 } : s === "minimal" ? { ...Q, gap: ke ? 0 : ce } : { ...ge, gap: ke ? 0 : ce }, W = mo(() => {
  }, k);
  return /* @__PURE__ */ h(
    "button",
    {
      type: b,
      "data-mode": w,
      "data-accent": O == null ? void 0 : O.accent,
      "data-surface": O == null ? void 0 : O.surface,
      "data-identity-accent": pe,
      className: `${se} ${o ? "justify-center" : ""} ${ke ? "group" : ""} ${Pe} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: Ee,
      disabled: k,
      onPointerDown: (F) => {
        W.onPointerDown(F), C == null || C(F);
      },
      onPointerUp: (F) => {
        W.onPointerUp(F), S == null || S(F);
      },
      onPointerCancel: (F) => {
        W.onPointerCancel(), T == null || T(F);
      },
      onClick: (F) => x == null ? void 0 : x(F),
      ...I,
      children: o ? v : /* @__PURE__ */ h(
        Cl,
        {
          icon: d,
          collapse: f,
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
function fi({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = Ze(), l = i ?? Y(14, 18, s);
  return r === "check" ? /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ h(lc, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ h(An, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ h(bo, { checked: n, indeterminate: e, size: l })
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
  const a = Ze(), u = Y(10, 14, a), c = Y(6, 9, a), d = Y(11, 13, a), f = s === "light" ? "light" : "dark", p = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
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
        o && /* @__PURE__ */ h(
          Ue,
          {
            variant: "subtle",
            size: "minimal",
            theme: f,
            cloud: p,
            onMouseDown: (g) => g.preventDefault(),
            onClick: r,
            disabled: n === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ h(
          Ue,
          {
            variant: "primary",
            size: "minimal",
            theme: f,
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
function ln(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const vo = dn("dark"), xo = () => un(vo), wo = dn({ "data-theme": "dark" }), xu = () => un(wo);
function ko() {
  const n = Ze();
  return {
    padding: `${Y(8, 12, n)}px ${Y(12, 16, n)}px`,
    fontSize: `${Y(12, 14, n)}px`,
    lineHeight: `${Y(18, 22, n)}px`
  };
}
function wu() {
  const n = Ze();
  return {
    paddingLeft: `${Y(12, 16, n) + Y(10, 14, n)}px`
  };
}
function Tl() {
  const n = Ze();
  return {
    padding: `${Y(6, 9, n)}px ${Y(12, 16, n)}px ${Y(2, 3, n)}px`,
    fontSize: `${Y(10, 11, n)}px`,
    lineHeight: `${Y(14, 16, n)}px`
  };
}
const ku = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Xo = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Su = (n) => n ? "text-xs" : "text-[10px]";
function Br(n) {
  const e = Ge && nl() > 0;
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
    headerPad: Xo(e),
    headerText: `${Xo(e)} font-semibold uppercase tracking-wider ${Su(e)} ui-label`,
    // Item padding
    itemPad: ku(e),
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
  return it.Children.forEach(n, (t) => {
    if (typeof t == "string" || typeof t == "number")
      e.push(String(t));
    else if (it.isValidElement(t)) {
      const r = t.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const So = dn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), _r = dn(null), Co = () => un(_r), Ml = dn({ query: "", setQuery: () => {
} }), Cu = () => un(Ml), Al = dn(null), Nu = () => un(Al), Tu = () => !0;
function Ai(n) {
  const e = N([]), [t, r] = ne(-1), [i, o] = ne(!1), [s, l] = ne(0), a = ee((f) => (e.current = [...e.current, f], l((p) => p + 1), () => {
    e.current = e.current.filter((p) => p !== f), l((p) => p + 1);
  }), []), u = ee((f, p) => {
    r(f), o(p === "pointer");
  }, []), c = ee(() => {
    o((f) => f && (r(-1), !1));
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
  const e = Co(), t = N(e);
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
function No(n, e, t, r) {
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
    const f = c.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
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
        for (let O = 0; O < m.length; O++) {
          const w = (I + O) % m.length;
          if (m[w].label.toLowerCase().startsWith(k)) {
            o.current.setHighlighted(w, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function To(n, e, t, r, i, o, s) {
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
  const f = N(!1);
  f.current || (f.current = !0, o.current = (p) => {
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
function Eo(n, e) {
  const t = N(n);
  t.current = n;
  const r = N(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function Kr({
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
  searchable: f = !1,
  searchPlaceholder: p,
  searchIcon: m,
  searchFilter: g,
  searchValue: b,
  onSearchValueChange: v,
  multiple: x
}) {
  const C = _t(), S = bl(s, C), T = S.theme, [k, I] = ne([]), [O, w] = ne(null), P = mr(), R = fo(), _ = N(null), V = N(null), j = N(n);
  j.current = n;
  const [re, se] = ne(n), [le, D] = ne(""), $ = f && b !== void 0, K = $ ? b : le, he = $ ? v ?? (() => {
  }) : D, E = N(b ?? "");
  fe(() => {
    n || (E.current = b ?? "");
  }, [n, b]);
  const G = $ && K === E.current ? "" : K, z = sr(), ie = N(null), U = Ze(), ge = {
    padding: `${Y(8, 12, U)}px ${Y(12, 16, U)}px`,
    fontSize: `${Y(12, 14, U)}px`
  }, [Q, ce] = ne(0), L = f && !$;
  fe(() => {
    var Oe;
    if (!L || !n) return;
    const B = (Oe = V.current) == null ? void 0 : Oe.querySelector("[data-menu-items]");
    if (!B) return;
    const te = () => ce(B.offsetWidth - B.clientWidth);
    te();
    const ve = new ResizeObserver(te);
    return ve.observe(B), () => ve.disconnect();
  }, [n, L, K]);
  const Te = We(() => {
    if (!f) return;
    const B = G.trim().toLowerCase();
    return B ? (te) => {
      var ve;
      return g ? g(B, te.label, te.group) : te.label.toLowerCase().includes(B) || (((ve = te.group) == null ? void 0 : ve.toLowerCase().includes(B)) ?? !1);
    } : Tu;
  }, [G, f, g]), pe = Ai(Te), De = f && G.trim() !== "" && pe.items.length === 0, Fe = !!x, Pe = pe.allItems.map((B) => B.itemId).filter((B) => !!B), ke = pe.items.map((B) => B.itemId).filter((B) => !!B), Ee = xl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? kl,
    itemIds: Pe,
    visibleIds: ke,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), W = N(Ee.reset);
  W.current = Ee.reset;
  const F = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(Ee.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${Ee.count}`;
  fe(() => {
    if (n)
      return se(!0), $ || D(""), pe.setHighlighted(d ?? -1, "keyboard"), W.current(), gl(() => {
        t == null || t(!1), e == null || e();
      });
    I([]);
  }, [n, d, t, e]), fe(() => {
    if (!n || !R) return;
    const B = (te) => {
      if (te.pointerType !== "touch") return;
      const ve = te.target;
      ve && (V.current && V.current.contains(ve) || _.current && _.current.contains(ve) || ve instanceof Element && ve.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return R.addEventListener("pointerdown", B, { capture: !0 }), () => R.removeEventListener("pointerdown", B, { capture: !0 });
  }, [n, R, t, e]);
  const Ce = ee(() => {
    const B = _.current;
    if (!B) return null;
    const te = B.getBoundingClientRect();
    return { left: te.left, top: te.top, width: te.width, height: te.height };
  }, []), ue = Ei({
    visible: n,
    morph: a,
    anchor: Ce,
    onClosed: () => se(!1)
  }), Re = N(() => {
  }), Ne = N(() => {
  }), we = N(() => {
  }), st = ee((B) => {
    if (B.key === "Enter") {
      if (ln(B)) return !0;
      const te = pe.highlightedIndex, ve = pe.items[te >= 0 ? te : 0];
      return ve == null || ve.activate(), !0;
    }
    return B.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [pe, t, e]);
  No(n && k.length === 0, pe, Re, {
    onFieldKey: st,
    onSelectAll: Fe ? () => Ee.setAll(!0) : void 0
  }), Eo(n, Ne), To(n, pe, Re, V, k.length > 0, we, {
    ignoreFields: $,
    selectAll: Fe
  });
  const He = N(null), je = ee((B) => {
    var te;
    if (B) {
      B.addEventListener("keydown", Re.current, { capture: !0 }), B.addEventListener("wheel", Ne.current, { passive: !1 });
      const ve = B.ownerDocument;
      He.current = ve, ve.addEventListener("keydown", we.current, { capture: !0 }), Me(!0);
    } else
      (te = He.current) == null || te.removeEventListener("keydown", we.current, { capture: !0 }), He.current = null, Me(!1);
    V.current = B, ue(B);
  }, [ue]), [et, Rt] = ne({ top: 0, left: 0, maxH: dl, side: "bottom", ready: !1 }), [q, Z] = ne(0), [_e, Me] = ne(!1);
  fe(() => {
    n && _.current && Z(_.current.getBoundingClientRect().width);
  }, [n]), fl({
    anchorRef: _,
    panelRef: V,
    open: n && _e,
    maxHeight: c,
    onPosition: Rt
  }), fe(() => {
    var B;
    if (et.ready && n) {
      if (f) {
        (B = ie.current ?? _.current) == null || B.focus();
        return;
      }
      const te = V.current;
      te && te.ownerDocument.activeElement !== te && !te.contains(te.ownerDocument.activeElement) && te.focus();
    }
  }, [et.ready, n, f]), fe(() => {
    if (!n || !f) return;
    if (pe.items.length === 0) {
      pe.highlightedIndex !== -1 && pe.setHighlighted(-1, "keyboard");
      return;
    }
    const B = pe.highlightedIndex;
    (B < 0 || B >= pe.items.length) && pe.setHighlighted(0, "keyboard");
  }, [n, K, f, pe.items.length]), Qe(() => {
    var te;
    if (!n || pe.highlightedIndex < 0 || pe.pointerDriven) return;
    const B = (te = V.current) == null ? void 0 : te.querySelector(`[data-ei="${pe.highlightedIndex}"]`);
    bn(B, "nearest");
  }, [n, pe.highlightedIndex, pe.pointerDriven]);
  const yt = ee((B) => {
    if (!(!B && !j.current)) {
      if (!B && qe.current) {
        if ($) return;
        tt.current = !0;
      }
      t ? t(B) : B || e == null || e();
    }
  }, [t, e]), bt = N(re);
  bt.current = re;
  const qe = N(!1), tt = N(!1), It = ee(() => {
    if (!j.current && bt.current) {
      if (tt.current) {
        tt.current = !1, qe.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), ht = it.isValidElement(r) ? r : null, nt = N(!1), Lt = ee(() => {
    const B = _.current;
    B && (nt.current = !0, B.focus(), setTimeout(() => {
      nt.current = !1;
    }, 0));
  }, []), Ct = ht ? it.cloneElement(ht, {
    ref: (B) => {
      _.current = B;
      const te = ht.props.ref;
      typeof te == "function" ? te(B) : te && (te.current = B);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...$ ? { type: ht.props.type ?? "text" } : {},
    ...$ ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${z}-content` : void 0,
      "aria-activedescendant": n && pe.highlightedIndex >= 0 ? `${z}-opt-${pe.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (B) => {
      var te, ve;
      (ve = (te = ht.props).onPointerDownCapture) == null || ve.call(te, B), qe.current = !0, tt.current = !1, setTimeout(() => {
        qe.current = !1;
      }, 0);
    },
    onPointerDown: (B) => {
      var te, ve;
      if ((ve = (te = ht.props).onPointerDown) == null || ve.call(te, B), $) {
        B.preventDefault();
        const Oe = j.current;
        Oe || t == null || t(!0);
        const dt = _.current;
        dt == null || dt.focus(), !Oe && dt instanceof HTMLInputElement && dt.select();
      } else !j.current && bt.current && !tt.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (B) => {
      var te, ve;
      (ve = (te = ht.props).onKeyDownCapture) == null || ve.call(te, B), $ && B.key === " " && B.stopPropagation();
    },
    onClick: (B) => {
      var te, ve;
      (ve = (te = ht.props).onClick) == null || ve.call(te, B), It();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (B) => {
      var te, ve;
      if (nt.current) {
        nt.current = !1;
        return;
      }
      (ve = (te = ht.props).onFocus) == null || ve.call(te, B);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (B) => {
      var ve, Oe, dt, Et;
      if ((Oe = (ve = ht.props).onBlur) == null || Oe.call(ve, B), !$ || !j.current) return;
      const te = B.relatedTarget;
      te && ((dt = V.current) != null && dt.contains(te) || (Et = _.current) != null && Et.contains(te)) || setTimeout(() => {
        var Dt;
        const vt = _.current;
        if (!vt || !j.current) return;
        const en = vt.ownerDocument.activeElement;
        en && (vt.contains(en) || (Dt = V.current) != null && Dt.contains(en)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (B) => {
      var te, ve;
      if ((ve = (te = ht.props).onKeyDown) == null || ve.call(te, B), !(!$ || !j.current)) {
        if (B.key === "ArrowDown" || B.key === "ArrowUp") {
          B.preventDefault();
          const Oe = pe.items;
          if (Oe.length === 0) return;
          const dt = B.key === "ArrowDown" ? 1 : -1, Et = (pe.highlightedIndex + dt + Oe.length) % Oe.length;
          pe.setHighlighted(Et, "keyboard");
        } else if (B.key === "Enter") {
          if (B.preventDefault(), ln(B)) return;
          const Oe = pe.highlightedIndex, dt = pe.items[Oe >= 0 ? Oe : 0];
          dt == null || dt.activate();
        }
      }
    }
  }) : r, Pt = /* @__PURE__ */ M("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ M("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      G.trim(),
      "”"
    ] }),
    /* @__PURE__ */ h("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Ot = L || Fe, pt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] min-w-0 ${Ot ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return /* @__PURE__ */ M(Xe.Root, { open: n || re, onOpenChange: yt, modal: !1, children: [
    /* @__PURE__ */ h(Xe.Trigger, { asChild: !0, children: Ct }),
    /* @__PURE__ */ h(Xe.Portal, { container: P ?? void 0, children: /* @__PURE__ */ h(vo.Provider, { value: T, children: /* @__PURE__ */ h(wo.Provider, { value: S.attrs, children: /* @__PURE__ */ h(So.Provider, { value: { chain: k, setChain: I, morph: a, keyboardOpened: O, setKeyboardOpened: w }, children: /* @__PURE__ */ h(_r.Provider, { value: pe, children: /* @__PURE__ */ h(Ml.Provider, { value: { query: K, setQuery: he }, children: /* @__PURE__ */ h(wl.Provider, { value: Fe ? Ee : null, children: /* @__PURE__ */ h(Al.Provider, { value: z, children: /* @__PURE__ */ M(
      Xe.Content,
      {
        id: `${z}-content`,
        ref: je,
        tabIndex: $ ? void 0 : -1,
        ...S.attrs,
        "data-ui-fixed": !0,
        className: `${pt} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: et.left,
          top: et.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : q || void 0,
          maxHeight: et.maxH,
          visibility: et.ready ? "visible" : "hidden"
        },
        onPointerLeave: pe.pointerLeave,
        onPointerDownOutside: (B) => {
          const te = B.target;
          te != null && te.closest('[role="menu"], [data-radix-menu-content]') && B.preventDefault(), te && _.current && _.current.contains(te) && B.preventDefault();
        },
        onInteractOutside: (B) => {
          B.type === "dismissableLayer.focusOutside" && k.length > 0 && B.preventDefault();
        },
        onFocusCapture: $ ? (B) => {
          B.target === B.currentTarget && (B.stopPropagation(), Lt());
        } : void 0,
        onFocusOutside: $ ? (B) => {
          var ve;
          const te = B.target;
          te && (te === _.current || (ve = _.current) != null && ve.contains(te)) && B.preventDefault();
        } : void 0,
        onCloseAutoFocus: $ ? (B) => {
          B.preventDefault(), Lt();
        } : void 0,
        children: [
          L && /* @__PURE__ */ h("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Q }, children: /* @__PURE__ */ M("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: ge, children: [
            m !== null && /* @__PURE__ */ h("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ h(Ar, {}) : m }),
            /* @__PURE__ */ h(
              "input",
              {
                ref: ie,
                value: K,
                onChange: (B) => he(B.target.value),
                placeholder: p ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            K ? /* @__PURE__ */ h(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (B) => B.stopPropagation(),
                onClick: () => {
                  var B;
                  he(""), (B = ie.current) == null || B.focus();
                },
                children: /* @__PURE__ */ h(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ h("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ot ? /* @__PURE__ */ M("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            l,
            De && Pt
          ] }) : /* @__PURE__ */ M(ot, { children: [
            l,
            De && Pt
          ] }),
          Fe && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ h(
            Nl,
            {
              count: Ee.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : Ee.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: T,
              onClear: Ee.clear,
              hero: {
                label: F,
                onClick: () => {
                  Ee.commit(), yt(!1);
                },
                disabled: Ee.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Eu({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = mo(() => o(n.id));
  return /* @__PURE__ */ h(
    Xe.Item,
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
      children: /* @__PURE__ */ h("span", { className: `truncate ${e ? s.rowActiveText : ""}`, children: r ? r(n) : n.name })
    }
  );
}
function Rm({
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
  onTrash: f,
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
  contentClassName: O
}) {
  const w = Br(), P = ko(), [R, _] = ne(null), [V, j] = ne(""), re = N(V);
  re.current = V;
  const se = N(null), le = N(null), [D, $] = ne(null), K = ee((U) => {
    le.current = U, $(U);
  }, []), he = vl({
    open: n,
    scroller: () => le.current,
    row: () => {
      var U;
      return ((U = le.current) == null ? void 0 : U.querySelector('[data-active="1"]')) ?? null;
    }
  });
  fe(() => {
    if (!n) return;
    const U = (Q) => {
      var Pe, ke;
      const ce = Q.target;
      if (ce && ce.closest("input, textarea, [contenteditable]")) {
        if (R && ce === se.current)
          if (Q.key === "Enter") {
            if (Q.preventDefault(), Q.stopImmediatePropagation(), ln(Q)) return;
            G();
          } else Q.key === "Escape" && (Q.preventDefault(), Q.stopImmediatePropagation(), z());
        return;
      }
      const L = (Pe = le.current) == null ? void 0 : Pe.closest(".ui-menu");
      if (!L || !L.contains(Q.target)) return;
      const Te = L.ownerDocument, pe = [...L.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], De = [...L.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Fe = [...pe, ...De];
      if (Q.key === "ArrowDown" || Q.key === "ArrowUp") {
        Q.preventDefault(), Q.stopImmediatePropagation();
        const Ee = Te.activeElement;
        let W = Ee ? Fe.indexOf(Ee) : -1;
        if (W < 0 && Ee) {
          const Re = Ee.closest("[data-im-row]"), Ne = Re == null ? void 0 : Re.querySelector('[role="menuitem"]:first-child');
          Ne && (W = pe.indexOf(Ne));
        }
        const F = Q.key === "ArrowDown" ? 1 : -1, Ce = W < 0 ? F === 1 ? 0 : Fe.length - 1 : (W + F + Fe.length) % Fe.length, ue = Fe[Ce];
        ue == null || ue.focus({ preventScroll: !0 }), bn((ue == null ? void 0 : ue.closest("[data-im-row]")) ?? ue, "nearest", le.current);
        return;
      }
      if (Q.key === "ArrowLeft" || Q.key === "ArrowRight") {
        const Ee = Te.activeElement, W = Ee == null ? void 0 : Ee.closest("[data-im-row]");
        if (!W) return;
        Q.preventDefault(), Q.stopImmediatePropagation();
        const F = [...W.querySelectorAll('[role="menuitem"]')].slice(1);
        if (F.length === 0) return;
        const Ce = Ee && W.contains(Ee) ? F.indexOf(Ee) : -1, ue = Q.key === "ArrowRight" ? 1 : -1, Re = Ce < 0 ? 0 : (Ce + ue + F.length) % F.length;
        (ke = F[Re]) == null || ke.focus({ preventScroll: !0 });
        return;
      }
    }, ge = (D == null ? void 0 : D.ownerDocument) ?? null;
    return ge == null || ge.addEventListener("keydown", U, { capture: !0 }), () => ge == null ? void 0 : ge.removeEventListener("keydown", U, { capture: !0 });
  }, [n, R, D]), fe(() => {
    if (!R) return;
    const U = t.find((L) => L.id === R);
    U && !V && j(U.name);
    const ge = requestAnimationFrame(() => {
      const L = se.current;
      L && (L.focus(), L.select());
    });
    let Q = 0;
    const ce = window.setInterval(() => {
      const L = se.current;
      if (Q++, !L || Q > 12) {
        clearInterval(ce);
        return;
      }
      L.ownerDocument.activeElement !== L && (L.focus(), L.select());
    }, 50);
    return () => {
      cancelAnimationFrame(ge), clearInterval(ce);
    };
  }, [R]), fe(() => {
    if (R) {
      const U = t.find((ge) => ge.id === R);
      U && !V && j(U.name);
    }
  }, [R, t]);
  const E = (U, ge) => {
    _(U), j(ge);
  }, G = () => {
    R && re.current.trim() && o(R, re.current.trim()), _(null);
  }, z = () => {
    _(null);
  }, ie = C || x.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ M(Kr, { open: n, onOpenChange: (U) => {
    U ? (_(null), j("")) : (R && V.trim() && o(R, V.trim()), _(null), j("")), (!U || !m) && e(U);
  }, width: "w-80", theme: g, align: b, trigger: S, morph: I, contentClassName: O, children: [
    /* @__PURE__ */ h("div", { className: `shrink-0 ${w.headerText}`, children: x }),
    /* @__PURE__ */ h("div", { ref: K, "data-im-list": !0, onPointerEnter: he.engage, onPointerDown: he.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((U) => {
      const ge = U.id === r, Q = R === U.id, ce = U.name.trim() || "item";
      return /* @__PURE__ */ h("div", { "data-im-row": U.id, "data-active": ge ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${ge || Q ? w.rowActiveBg : w.rowHoverBg} ${R && !Q ? "opacity-40 pointer-events-none" : ""}`, children: Q ? /* @__PURE__ */ M(ot, { children: [
        /* @__PURE__ */ h("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ h(
          "input",
          {
            ref: se,
            autoFocus: !0,
            value: V,
            onChange: (L) => j(L.target.value),
            onKeyDown: (L) => {
              if (L.key === "Enter") {
                if (L.preventDefault(), L.stopPropagation(), ln(L)) return;
                G();
              }
              L.key === "Escape" && (L.preventDefault(), L.stopPropagation(), z());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: P
          }
        ) }),
        /* @__PURE__ */ h(
          Xe.Item,
          {
            "aria-label": `Confirm rename ${ce}`,
            title: `Confirm rename ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
            onSelect: (L) => {
              L.preventDefault(), G();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ h(An, { className: w.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ h(
          Xe.Item,
          {
            "aria-label": `Cancel rename ${ce}`,
            title: `Cancel rename ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
            onSelect: (L) => {
              L.preventDefault(), z();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ h(jn, { className: w.btnIcon, "aria-hidden": !0 })
          }
        )
      ] }) : /* @__PURE__ */ M(ot, { children: [
        /* @__PURE__ */ h(
          Eu,
          {
            item: U,
            isActive: ge,
            itemSize: P,
            itemRender: k,
            closeOnSelect: p,
            onSelect: i,
            d: w
          }
        ),
        /* @__PURE__ */ h(
          Xe.Item,
          {
            "aria-label": `Rename ${ce}`,
            title: `Rename ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ge ? w.btnActive : w.btnBase}`,
            onSelect: (L) => {
              L.preventDefault(), E(U.id, U.name);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ h(Ws, { className: w.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ h(
          Xe.Item,
          {
            "aria-label": `Duplicate ${ce}`,
            title: `Duplicate ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ge ? w.btnActive : w.btnBase}`,
            onSelect: (L) => {
              L.preventDefault();
              const Te = s(U.id);
              Te && E(Te, `${U.name} Copy`);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ h(qs, { className: w.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ h(
          Xe.Item,
          {
            "aria-label": `Delete ${ce}`,
            title: `Delete ${ce}`,
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= T ? w.btnDisabled : ge ? w.btnDangerActive : w.btnDanger}`,
            onSelect: (L) => {
              L.preventDefault(), l(U.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= T,
            children: /* @__PURE__ */ h(si, { className: w.btnIcon, "aria-hidden": !0 })
          }
        )
      ] }) }, U.id);
    }) }),
    /* @__PURE__ */ M("div", { className: `shrink-0 ${R ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ M(ot, { children: [
        /* @__PURE__ */ h(Xe.Separator, { className: w.separator }),
        /* @__PURE__ */ M(
          Xe.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (U) => {
              U.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ h(Rr, { className: `${w.btnIcon} ${w.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || f) && /* @__PURE__ */ h(Xe.Separator, { className: w.separator }),
      a && /* @__PURE__ */ M(
        Xe.Item,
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
            /* @__PURE__ */ h(Ci, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            ie
          ]
        }
      ),
      u && /* @__PURE__ */ M(
        Xe.Item,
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
              /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ h("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ h("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ M(
        Xe.Item,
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
              /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ h("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ h("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ M(
        Xe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (U) => {
            U.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ h(si, { className: `${w.btnIcon} ${w.icon}` }),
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
  xo();
  const f = Br(), p = ko(), m = Tl(), g = N(!1), b = N(null), v = fu(), x = !!v && d !== void 0, C = v && d !== void 0 ? v.isSelected(d) : l, S = t || (v && d !== void 0 ? !v.canToggle(d) : !1), T = () => {
    S || (v && d !== void 0 ? v.toggle(d) : n());
  }, k = mo(T, S), { myIndex: I, highlighted: O, setPointer: w, api: P } = Rl({
    label: () => El(o),
    activate: T,
    disabled: S,
    group: c,
    itemId: d
  }), { query: R } = Cu(), _ = R.trim() !== "" && I < 0, V = Nu(), j = c == null ? void 0 : c.trim(), re = !!j && I >= 0 && (I === 0 || (($ = P == null ? void 0 : P.items[I - 1]) == null ? void 0 : $.group) !== j), se = j && v ? ((P == null ? void 0 : P.items) ?? []).filter((K) => K.group === j && K.itemId).map((K) => K.itemId).filter((K) => !v.isDisabled(K)) : [], le = v && se.length > 0 ? v.groupState(se) : "none", D = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ M(ot, { children: [
    re && /* @__PURE__ */ h(
      "div",
      {
        "data-menu-group": j,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${v && se.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: v && se.length > 0 ? /* @__PURE__ */ M("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${j}`,
              onMouseDown: (K) => K.preventDefault(),
              onClick: () => v.toggleGroup(se),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ h(
                fi,
                {
                  checked: le === "all",
                  indeterminate: le === "some",
                  indicator: v.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: j })
        ] }) : j
      }
    ),
    /* @__PURE__ */ M(
      Xe.Item,
      {
        ref: b,
        id: V && I >= 0 ? `${V}-opt-${I}` : void 0,
        "data-ei": I >= 0 ? I : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...p, display: _ ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${D} ${x ? "" : l ? "ui-item-selected" : ""} ${O ? "ui-item-highlighted" : ""} ${S ? "opacity-30 pointer-events-none" : ""} ${i}`,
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
          x && /* @__PURE__ */ h(fi, { checked: C, disabled: S, indicator: v.indicator }),
          e && /* @__PURE__ */ h("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ h("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ h(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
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
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: f } = un(So), p = a.includes(n), m = l ?? "replace", g = Ge && m === "accordion", b = Ge && m === "replace", v = a[a.length - 1] === n;
  xo();
  const x = xu(), C = mr(), S = N(null), T = N(null), k = N(null), I = N(0), O = N(0), w = N(null), [P, R] = ne(p), [_, V] = ne(!1), j = !p && P;
  fe(() => {
    p && R(!0);
  }, [p]);
  const re = () => u((W) => {
    const F = W.indexOf(n);
    return F >= 0 ? W.slice(0, F) : W;
  }), se = (W, F) => {
    var st;
    const Ce = (st = S.current) == null ? void 0 : st.ownerDocument;
    if (!Ce) return;
    let ue = 0;
    const Re = () => {
      Ce.removeEventListener("click", Ne, !0), Ce.removeEventListener("pointerdown", we, !0), ue && window.clearTimeout(ue);
    }, Ne = (He) => {
      if (Math.hypot(He.clientX - W, He.clientY - F) > 14) {
        Re();
        return;
      }
      const je = He.target;
      if (je != null && je.closest('[role="menuitem"]')) {
        Re();
        return;
      }
      He.preventDefault(), He.stopImmediatePropagation(), Re();
    }, we = () => Re();
    Ce.addEventListener("click", Ne, !0), Ce.addEventListener("pointerdown", we, !0), ue = window.setTimeout(Re, 600);
  }, le = () => {
    if (b && nr(c)) {
      const W = T.current, F = k.current;
      if (W && F && W.isConnected && F.isConnected) {
        const Ce = W.getBoundingClientRect();
        delete F.dataset.submenuOpen, delete F.dataset.submenuInert, W.style.visibility = "hidden", di(O, F, Ce);
      }
    }
    re();
  }, D = Ai(), $ = Co(), K = N($);
  K.current = $;
  const he = N(null);
  fe(() => {
    var F;
    const W = {
      label: e,
      activate: () => {
        f(n), u((Ce) => Ce.includes(n) ? Ce : [...Ce, n]);
      },
      submenu: !0
    };
    return he.current = W, (F = K.current) == null ? void 0 : F.register(W);
  }, []);
  const E = $ && he.current ? $.items.indexOf(he.current) : -1, G = E >= 0 && E === $.highlightedIndex, z = ee(() => {
    const W = S.current;
    if (!W) return null;
    const F = W.getBoundingClientRect();
    return { left: F.left, top: F.top, width: F.width, height: F.height };
  }, []), ie = Ei({
    visible: p,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !b,
    anchor: z,
    onClosed: () => R(!1)
  }), U = N(() => {
  }), ge = N(() => {
  }), Q = N(() => {
  });
  No(p && v, D, U, {
    onCloseSub: () => {
      le(), $ && E >= 0 && $.setHighlighted(E, "keyboard");
    }
  });
  const ce = N(d);
  ce.current = d, fe(() => {
    p && (ce.current === n ? (D.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var W;
      return (W = T.current) == null ? void 0 : W.focus();
    }), f(null)) : D.setHighlighted(-1, "keyboard"));
  }, [p]), Eo(p, ge), To(p, D, U, T, !v, Q), fe(() => {
    if (!g || !p) return;
    const W = S.current, F = (W == null ? void 0 : W.closest("[data-submenu-panel]")) ?? (W == null ? void 0 : W.closest('[role="menu"]'));
    if (F)
      return F.dataset.submenuOpen = "accordion", () => {
        delete F.dataset.submenuOpen;
      };
  }, [g, p]);
  const [L, Te] = ne(null);
  Qe(() => {
    if (!p || !Ge || g) {
      Te(null);
      return;
    }
    const W = S.current, F = W == null ? void 0 : W.closest('[role="menu"]');
    if (!W || !F) return;
    k.current = F;
    const Ce = W.getBoundingClientRect(), ue = F.getBoundingClientRect(), Re = parseInt(getComputedStyle(F).zIndex, 10) || 0;
    Te({
      presentation: "replace",
      sideOffset: ue.left - Ce.right,
      alignOffset: ue.top - Ce.top,
      width: ue.width,
      childZ: Re + 2
    }), F.dataset.submenuOpen = "replace", T.current && nr(c) && (T.current.style.visibility = "hidden");
    const Ne = window.setTimeout(() => {
      F.isConnected && (F.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Ne), delete F.dataset.submenuOpen, delete F.dataset.submenuInert, k.current === F && (k.current = null);
    };
  }, [p, m]), Qe(() => {
    if (!p || !b || !L || !_ || !nr(c)) return;
    const W = T.current, F = k.current;
    if (!W || !F) return;
    W.style.visibility = "hidden";
    let Ce = 0, ue = 0;
    return Ce = requestAnimationFrame(() => {
      ue = requestAnimationFrame(() => {
        if (!W.isConnected || !F.isConnected) return;
        const Re = F.getBoundingClientRect();
        !Re.width || !Re.height || (W.style.visibility = "visible", di(I, W, Re));
      });
    }), () => {
      cancelAnimationFrame(Ce), cancelAnimationFrame(ue);
    };
  }, [p, b, L, _]), it.useLayoutEffect(() => {
    var F;
    if (!p || D.highlightedIndex < 0 || D.pointerDriven) return;
    const W = (F = T.current) == null ? void 0 : F.querySelector(`[data-ei="${D.highlightedIndex}"]`);
    bn(W, "nearest", T.current);
  }, [p, D.highlightedIndex, D.pointerDriven]);
  const pe = N(null), De = ee((W) => {
    var F;
    if (W) {
      W.addEventListener("keydown", U.current, { capture: !0 }), W.addEventListener("wheel", ge.current, { passive: !1 });
      const Ce = W.ownerDocument;
      pe.current = Ce, Ce.addEventListener("keydown", Q.current, { capture: !0 });
    } else
      (F = pe.current) == null || F.removeEventListener("keydown", Q.current, { capture: !0 }), pe.current = null;
    T.current = W, V(!!W), ie(W);
  }, [ie]), Fe = Ze(), Pe = { padding: `${Y(8, 12, Fe)}px ${Y(12, 16, Fe)}px`, fontSize: Y(12, 14, Fe) }, ke = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${G ? " ui-item-highlighted" : ""}${j ? " ui-sub-closing" : ""}`, Ee = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ M(Xe.Sub, { open: p || P, onOpenChange: (W) => u((F) => {
    if (!W) {
      const Ce = F.indexOf(n);
      return Ce >= 0 ? F.slice(0, Ce) : F;
    }
    return F.includes(n) ? F : [...F, n];
  }), children: [
    /* @__PURE__ */ M(
      Xe.SubTrigger,
      {
        ref: S,
        "data-ei": E >= 0 ? E : void 0,
        "data-submenu-header": Ge ? "true" : void 0,
        style: Pe,
        className: ke,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          $ && E >= 0 && $.setHighlighted(E, "pointer");
        },
        onPointerDown: (W) => {
          W.pointerType === "pen" ? (W.preventDefault(), u((F) => p ? F.slice(0, F.indexOf(n)) : [...F, n])) : b && W.pointerType === "touch" && (w.current = { x: W.clientX, y: W.clientY });
        },
        onPointerUp: (W) => {
          if (!b || W.pointerType !== "touch") return;
          const F = w.current;
          w.current = null, !(!F || p) && (Math.hypot(W.clientX - F.x, W.clientY - F.y) > 8 || (f(null), se(W.clientX, W.clientY), u((Ce) => Ce.includes(n) ? Ce : [...Ce, n])));
        },
        onPointerCancel: () => {
          w.current = null;
        },
        onClick: (W) => {
          if (pl(W.currentTarget, W)) {
            W.preventDefault();
            return;
          }
          !g || !p || (W.preventDefault(), W.stopPropagation(), le());
        },
        children: [
          i === "left" && /* @__PURE__ */ h(li, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ M("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ h("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ h(li, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && p && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ h("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ h(Xe.Portal, { container: C ?? void 0, children: /* @__PURE__ */ h(
      Xe.SubContent,
      {
        ref: De,
        ...x,
        "data-submenu-presentation": L == null ? void 0 : L.presentation,
        className: Ee,
        align: L ? "start" : void 0,
        sideOffset: L ? L.sideOffset : 8,
        alignOffset: L ? L.alignOffset : -4,
        collisionPadding: 8,
        style: L ? { width: L.width, zIndex: L.childZ } : void 0,
        onPointerLeave: D.pointerLeave,
        onFocusOutside: (W) => {
          const F = W.target, Ce = T.current;
          if (!F || !Ce) return;
          const ue = F.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ue) return;
          if (Ce.contains(F) || Ce.contains(ue)) {
            W.preventDefault();
            return;
          }
          const Re = ue.getAttribute("aria-labelledby"), Ne = Re ? F.ownerDocument.getElementById(Re) : null;
          Ne && Ce.contains(Ne) && W.preventDefault();
        },
        children: /* @__PURE__ */ M(_r.Provider, { value: D, children: [
          L && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ h(
            "div",
            {
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ h(
                Zn,
                {
                  keepOpen: !0,
                  onClick: le,
                  icon: /* @__PURE__ */ h(Vs, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Vn = 8, Im = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = _t(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? bl(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, f = Ze(), p = Y(12, 14, f), m = N(null), g = Fr(), [b, v] = ne(!1), [x, C] = ne([]), [S, T] = ne(null), k = Ai();
  fe(() => {
    if (n)
      return k.setHighlighted(-1, "keyboard"), gl(r);
  }, [n, r]);
  const I = N({ left: e, top: t });
  n && (I.current = { left: e, top: t });
  const O = ee(() => ({ left: I.current.left, top: I.current.top, width: 0, height: 0 }), []), w = Ei({
    visible: !0,
    morph: a,
    anchor: O,
    cloneOnUnmount: !0
  }), P = N(() => {
  }), R = N(() => {
  }), _ = N(() => {
  });
  No(n, k, P), Qe(() => {
    if (!n || k.highlightedIndex < 0 || k.pointerDriven) return;
    const le = m.current;
    bn(
      le == null ? void 0 : le.querySelector(`[data-ei="${k.highlightedIndex}"]`),
      "nearest",
      le
    );
  }, [n, k.highlightedIndex, k.pointerDriven]), Eo(n, R), To(n, k, P, m, x.length > 0, _);
  const V = N(null), j = ee((le) => {
    var D;
    if (le) {
      le.addEventListener("keydown", P.current, { capture: !0 }), le.addEventListener("wheel", R.current, { passive: !1 });
      const $ = le.ownerDocument;
      V.current = $, $.addEventListener("keydown", _.current, { capture: !0 });
    } else
      (D = V.current) == null || D.removeEventListener("keydown", _.current, { capture: !0 }), V.current = null;
    m.current = le, v(!!le), w(le);
  }, [w]), [re, se] = ne(null);
  return Qe(() => {
    var L;
    if (!n || !b || !m.current) return;
    const le = m.current, D = le.offsetWidth, $ = le.offsetHeight, K = g ?? null, he = K ? cl(K) : { x: 0, y: 0, width: 0, height: 0 }, E = K ? ul(K.document) : { left: 0, right: 0, top: 0, bottom: 0 }, G = (L = o == null ? void 0 : o.current) == null ? void 0 : L.getBoundingClientRect(), z = (G ? G.right : he.x + he.width) - E.right, ie = (G ? G.bottom : he.y + he.height) - E.bottom, U = (G ? G.left : he.x) + E.left, ge = (G ? G.top : he.y) + E.top;
    let Q = Math.max(ge + Vn, I.current.top), ce = Math.max(U + Vn, I.current.left);
    ce + D > z && (ce = Math.max(U + Vn, z - D - Vn)), Q + $ > ie && (Q = Math.max(ge + Vn, ie - $ - Vn)), se({ left: ce, top: Q });
  }, [n, b, e, t, o]), n ? /* @__PURE__ */ M(Xe.Root, { open: n, onOpenChange: (le) => {
    le || r();
  }, modal: !1, children: [
    /* @__PURE__ */ h(Xe.Trigger, { asChild: !0, children: /* @__PURE__ */ h("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ h(Xe.Portal, { children: /* @__PURE__ */ h(vo.Provider, { value: d, children: /* @__PURE__ */ h(wo.Provider, { value: c.attrs, children: /* @__PURE__ */ h(So.Provider, { value: { chain: x, setChain: C, morph: a, keyboardOpened: S, setKeyboardOpened: T }, children: /* @__PURE__ */ h(_r.Provider, { value: k, children: /* @__PURE__ */ h(
      Xe.Content,
      {
        ref: j,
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
}, Dm = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = Ze(), a = { padding: `${Y(8, 12, l)}px ${Y(12, 16, l)}px`, fontSize: Y(12, 14, l) }, u = Co(), c = N(u);
  c.current = u;
  const d = N(null), f = ml();
  fe(() => {
    var b;
    const g = { label: El(s), activate: () => {
      r || n();
    } };
    return d.current = g, (b = c.current) == null ? void 0 : b.register(g);
  }, []);
  const p = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && p >= 0 && p === u.highlightedIndex;
  return /* @__PURE__ */ M(
    Xe.Item,
    {
      "data-ei": p >= 0 ? p : void 0,
      onClick: (g) => {
        if (!r) {
          if (f.takeGhost()) {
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
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ h("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, $m = () => /* @__PURE__ */ h(Xe.Separator, { className: "ui-sep my-1" }), zm = (n) => /* @__PURE__ */ h(Il, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Je = 8, Dl = "[data-modal-stack]", ni = 0.94;
function Qo({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ h(
    Ln.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ h(jn, { "aria-hidden": "true", style: { width: n, height: n } })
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
function Mu(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${ni})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${At}ms ${Rn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, At + 60));
    });
  });
}
function Zo(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - ni, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * ni, height: i.height * ni };
  e.style.transition = `transform ${At}ms ${Rn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = sl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, At + 60);
}
function _i(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Ht(t) && t !== n && t.matches(Dl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Vr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Ht(t) && t !== n && t.matches(Dl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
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
  theme: f,
  surface: p,
  accent: m
}) {
  const g = _t(), b = go(
    { mode: f, accent: m, surface: p, context: "surface" },
    g
  ), v = b.mode, x = b.surface, C = b.accent, S = N(null), T = N(null), k = N(null), I = Ze(), O = Y(20, 24, I), w = Y(10, 12, I), P = Y(12, 14, I), R = Y(14, 16, I), _ = Y(20, 24, I), V = Y(20, 24, I), j = Y(20, 24, I), re = Y(14, 16, I), se = Y(16, 20, I), le = Y(36, 44, I), D = -(le - Math.round(P * 1.42)) / 2, $ = -(le - Math.round(R * 1.42)) / 2, K = -(le - re) / 2, he = -(le - se) / 2, E = Y(10, 12, I), G = Y(12, 14, I), z = Y(8, 10, I), ie = Y(4, 6, I), U = { padding: `${w}px ${O}px` }, ge = { fontSize: P }, Q = { padding: `${V}px ${_}px 16px ${_}px` }, ce = { fontSize: R }, L = { padding: `0 ${_}px 16px` }, Te = { padding: `${j}px ${_}px` }, pe = { fontSize: E, padding: `${ie}px ${z}px` }, [De, Fe] = ne(!1), Pe = N(null), ke = ee((A) => {
    S.current = A, A && (Pe.current = A), Fe(A !== null);
  }, []), Ee = mr(), W = Fr(), F = N(W);
  F.current = W;
  const Ce = N(null), ue = N(!1), [Re, Ne] = ne(null), we = N(null), st = N(!1), He = N(!1), je = N(0), et = N({ w: 0, h: 0 }), Rt = N(!1), [q, Z] = ne(!1), [_e, Me] = ne(!1), yt = N(0), bt = N(!1), [qe, tt] = ne(!1), It = N(a);
  It.current = a;
  const ht = N(!1), nt = N(!1), Lt = () => {
    nt.current = !0, Z(!0);
  }, Ct = () => {
    nt.current = !1, Z(!1);
  };
  fe(() => {
    n || (Ne(null), Rt.current = !1, st.current = !1, Me(!1));
  }, [n]), Qe(() => {
    if (n && !ue.current) {
      const A = F.current ?? (typeof window < "u" ? window : null), de = (A == null ? void 0 : A.document) ?? (typeof document < "u" ? document : null);
      de && (Pe.current = null, Ce.current = Yc(de, S.current));
    }
    ue.current = n;
  }, [n]);
  const Pt = ee((A) => {
    A.preventDefault();
    const de = Ce.current;
    if (!de) return;
    const ye = Pe.current;
    ye && (ye.isConnected || (Ce.current = null, Uc(de, ye)));
  }, []);
  Qe(() => {
    if (!n || Rt.current || !De || !S.current) return;
    Rt.current = !0;
    const A = S.current.getBoundingClientRect(), de = F.current ?? null, ye = (de == null ? void 0 : de.innerWidth) ?? 0, ze = Sn(de);
    Ne({
      left: Math.max(Je, Math.min((ye - A.width) / 2, ye - A.width - Je)),
      top: Math.max(ze.top + Je, Math.min(ze.top + (ze.height - A.height) / 2, ze.bottom - A.height - Je))
    });
  }, [n, De]), Qe(() => {
    if (!n || !De || !a || Yn() || !S.current) return;
    const A = S.current, de = _i(A), ye = de[de.length - 1];
    Lt(), ye ? di(yt, A, ye.getBoundingClientRect(), Ct) : Mu(yt, A, Ct);
  }, [n, De]);
  const Ot = ee(() => {
    if (!c || bt.current) return;
    const A = S.current, de = !!A && _i(A).length > 0;
    if (!A || !a || Yn() || de) {
      e();
      return;
    }
    bt.current = !0, tt(!0), ht.current = !0, Lt(), Zo(yt, A, () => {
      bt.current = !1, tt(!1), Ct(), e();
    });
  }, [a, e, c]), pt = ee(() => {
    const A = S.current;
    if (!A || ht.current || !It.current || Yn() || _i(A).length > 0) return;
    const de = A.ownerDocument, ye = A.cloneNode(!0);
    ye.removeAttribute("data-modal-stack"), ye.removeAttribute("data-state"), ye.removeAttribute("role"), ye.removeAttribute("data-aria-hidden"), ye.removeAttribute("tabindex"), ye.setAttribute("aria-hidden", "true"), ye.style.pointerEvents = "none", de.body.appendChild(ye), Zo({ current: 0 }, ye, () => {
      ye.isConnected && ye.remove();
    });
  }, []);
  Qe(() => () => pt(), [pt]);
  const B = N(n);
  Qe(() => {
    const A = B.current;
    B.current = n, A && !n && pt();
  }, [n, De, pt]), fe(() => {
    if (!n || !De || !a || !S.current) return;
    const A = S.current, de = A.parentNode;
    if (!de) return;
    let ye = 0, ze = null, Se = !1;
    const Le = () => {
      ye = 0;
      const Be = Vr(A);
      if (Be.length > 0)
        A.style.opacity = "", A.style.pointerEvents = "", ze = Be[Be.length - 1].getBoundingClientRect(), Se = !0, ye = requestAnimationFrame(Le);
      else if (Se) {
        Se = !1, ze && !Yn() && (Lt(), di(yt, A, ze, Ct)), ze = null;
        const mt = F.current ?? null;
        mt == null || mt.setTimeout(() => {
          !A || !A.isConnected || getComputedStyle(A).opacity !== "1" && (A.style.opacity = "1", A.style.pointerEvents = "");
        }, 240);
      }
    }, Ve = new MutationObserver(() => {
      !ye && Vr(A).length > 0 && (ye = requestAnimationFrame(Le));
    });
    return Ve.observe(de, { childList: !0 }), () => {
      Ve.disconnect(), ye && cancelAnimationFrame(ye);
    };
  }, [n, De]), fe(() => {
    if (!De || !a || Yn() || !S.current) return;
    const A = S.current;
    let de = Math.round(A.getBoundingClientRect().height), ye = !1;
    const ze = new ResizeObserver(() => {
      if (!A.isConnected) return;
      const Se = Math.round(A.getBoundingClientRect().height);
      if (!ye) {
        ye = !0, de = Se;
        return;
      }
      if (Math.abs(Se - de) < 1) return;
      if (we.current || bt.current || Vr(A).length > 0) {
        de = Se;
        return;
      }
      if (nt.current) return;
      const Le = de;
      de = Se, Lt();
      const Ve = A.getBoundingClientRect(), Be = Sn(F.current ?? null), mt = !st.current && !He.current, Yt = mt ? Be.top + (Be.height - Le) / 2 : Ve.top, Ye = mt ? Be.top + (Be.height - Se) / 2 : Ve.top;
      A.style.transition = "none", A.style.height = `${Le}px`, mt && (A.style.top = `${Yt}px`), T.current && (T.current.style.overflow = "hidden"), A.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          A.style.height === `${Le}px` && (A.style.transition = `height ${At}ms ${Rn}${mt ? `, top ${At}ms ${Rn}` : ""}`, A.style.height = `${Se}px`, mt && (A.style.top = `${Ye}px`), window.setTimeout(() => {
            A.style.height === `${Se}px` && (A.style.transition = "", A.style.height = "", T.current && (T.current.style.overflow = ""), mt && Ne({ left: Ve.left, top: Ye }), Ct());
          }, At + 60));
        });
      });
    });
    return ze.observe(A), () => ze.disconnect();
  }, [De]), fe(() => {
    if (!De || !S.current || a && !Yn()) return;
    const A = S.current, de = new ResizeObserver(() => {
      if (!A.isConnected || we.current || bt.current || He.current || Vr(A).length > 0) return;
      const ye = F.current ?? null, ze = Sn(ye), Se = (ye == null ? void 0 : ye.innerWidth) ?? 0, Le = A.getBoundingClientRect(), Ve = Math.max(ze.top + Je, Math.min(Le.top, ze.bottom - Le.height - Je)), Be = Math.max(Je, Math.min(Le.left, Se - Le.width - Je));
      (Math.abs(Ve - Le.top) > 0.5 || Math.abs(Be - Le.left) > 0.5) && Ne({ left: Be, top: Ve });
    });
    return de.observe(A), () => de.disconnect();
  }, [De, a]);
  const te = ee(() => {
    const A = S.current;
    if (!A) return null;
    const de = A.getBoundingClientRect();
    return { left: de.left, top: de.top, width: de.width, height: de.height };
  }, []), ve = ee((A, de) => {
    const ye = F.current ?? null, ze = (ye == null ? void 0 : ye.innerWidth) ?? 0, Se = Sn(ye), Le = te(), Ve = Le ? Le.width : Math.min(ze - Je * 2, 576), Be = Le ? Le.height : Math.min(Se.height - Je * 2, 400);
    return {
      left: Math.max(Je, Math.min(A, ze - Ve - Je)),
      top: Math.max(Se.top + Je, Math.min(de, Se.bottom - Be - Je))
    };
  }, [te]);
  fe(() => {
    if (!n) return;
    const A = F.current ?? null, de = (A == null ? void 0 : A.visualViewport) ?? null;
    if (!A || !de) return;
    const ye = 120;
    He.current = !1, et.current = { w: A.innerWidth, h: A.innerHeight };
    let ze = 0;
    const Se = () => {
      if (bt.current || we.current) return;
      const Ve = (A == null ? void 0 : A.innerHeight) ?? 0, Be = (A == null ? void 0 : A.innerWidth) ?? 0, Yt = Sn(A).height < Ve - ye, Ye = Ve < et.current.h - ye && Be === et.current.w;
      Yt || Ye ? (He.current = !0, je.current && (clearTimeout(je.current), je.current = 0)) : je.current || (je.current = (A == null ? void 0 : A.setTimeout(() => {
        He.current = !1, je.current = 0, Me(!1);
      }, 600)) ?? 0), Me(He.current), !ze && (ze = requestAnimationFrame(() => {
        var qt;
        ze = 0;
        const kn = S.current;
        if (!kn) return;
        const jt = Sn(F.current ?? null), Nt = kn.getBoundingClientRect(), Ae = ((qt = F.current) == null ? void 0 : qt.innerWidth) ?? 0, Wt = (A == null ? void 0 : A.innerHeight) ?? 0, Dn = jt.height < Wt - ye || Wt < et.current.h - ye && (A == null ? void 0 : A.innerWidth) === et.current.w;
        et.current = { w: (A == null ? void 0 : A.innerWidth) ?? 0, h: Wt };
        const lt = Nt.top >= jt.top + Je && Nt.bottom <= jt.bottom - Je, hn = () => {
          Ne({
            left: Math.max(Je, Math.min((Ae - Nt.width) / 2, Ae - Nt.width - Je)),
            top: Math.max(jt.top + Je, Math.min(jt.top + (jt.height - Nt.height) / 2, jt.bottom - Nt.height - Je))
          });
        };
        if (Dn && !Ge) {
          if (st.current) {
            lt || Ne(ve(Nt.left, Nt.top));
            return;
          }
          if (lt) return;
          hn();
          return;
        }
        if (!He.current) {
          if (st.current) {
            lt || Ne(ve(Nt.left, Nt.top));
            return;
          }
          lt || hn();
        }
      }));
    };
    de.addEventListener("resize", Se), de.addEventListener("scroll", Se);
    const Le = () => {
      bt.current || we.current || ze || (ze = requestAnimationFrame(() => {
        ze = 0;
        const Ve = S.current;
        if (!Ve) return;
        const Be = F.current ?? null, mt = Sn(Be), Yt = (Be == null ? void 0 : Be.innerWidth) ?? 0, Ye = Ve.getBoundingClientRect();
        if (st.current) {
          Ne(ve(Ye.left, Ye.top));
          return;
        }
        Ne({
          left: Math.max(Je, Math.min((Yt - Ye.width) / 2, Yt - Ye.width - Je)),
          top: Math.max(mt.top + Je, Math.min(mt.top + (mt.height - Ye.height) / 2, mt.bottom - Ye.height - Je))
        });
      }));
    };
    return A.addEventListener("orientationchange", Le), () => {
      de.removeEventListener("resize", Se), de.removeEventListener("scroll", Se), A.removeEventListener("orientationchange", Le), ze && cancelAnimationFrame(ze), je.current && clearTimeout(je.current);
    };
  }, [n, ve]);
  const Oe = ee((A) => {
    if (A.target.closest("button")) return;
    st.current = !0;
    const de = te();
    de && (Ne(ve(de.left, de.top)), we.current = { startX: A.clientX, startY: A.clientY, posX: de.left, posY: de.top }, A.target.setPointerCapture(A.pointerId));
  }, [te, ve]), dt = ee((A) => {
    const de = we.current;
    de && (A.preventDefault(), Ne(ve(de.posX + A.clientX - de.startX, de.posY + A.clientY - de.startY)));
  }, [ve]), Et = ee(() => {
    we.current = null;
  }, []), vt = we.current !== null, en = ee(() => {
    st.current = !1;
    const A = F.current ?? null, de = Sn(A), ye = (A == null ? void 0 : A.innerWidth) ?? 0, ze = S.current, Se = ze ? ze.getBoundingClientRect() : { width: 0, height: 0 };
    Ne({
      left: Math.max(Je, Math.min((ye - Se.width) / 2, ye - Se.width - Je)),
      top: Math.max(de.top + Je, Math.min(de.top + (de.height - Se.height) / 2, de.bottom - Se.height - Je))
    });
  }, []), Dt = N(0), tn = ee(() => {
    const A = Date.now();
    A - Dt.current < 300 ? (Dt.current = 0, en()) : Dt.current = A;
  }, [en]), Ft = Re !== null, fn = Ft ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", xn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, wn = {
    ...Ft ? { left: Re.left, top: Re.top } : {},
    width: `min(100%, calc(100dvw - ${Je * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ..._e ? {} : { maxHeight: `calc(100dvh - ${Je * 2}px)` }
  }, Ke = ee((A) => {
    if (A.key !== "Enter" || A.shiftKey || A.metaKey || A.ctrlKey || A.altKey) return;
    const de = A.target, ye = k.current;
    if (!(!!de.closest("[data-modal-close]") || !!ye && ye.contains(de) && !!de.closest('button, a, [role="button"]')) && de.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ye) return;
    const Se = Array.from(ye.querySelectorAll("button[data-modal-confirm]")), Le = Se.length > 0 ? Se : Array.from(ye.querySelectorAll("button")), Ve = Le[Le.length - 1];
    !Ve || Ve.disabled || (A.preventDefault(), Ve.click());
  }, []);
  return /* @__PURE__ */ h(yo, { theme: b, children: /* @__PURE__ */ h(Ln.Root, { open: n, onOpenChange: (A) => {
    A || Ot();
  }, children: /* @__PURE__ */ M(Ln.Portal, { container: Ee ?? void 0, children: [
    /* @__PURE__ */ h(
      Ln.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${qe ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (A) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (A.preventDefault(), d && Ot());
        }
      }
    ),
    /* @__PURE__ */ M(
      Ln.Content,
      {
        ref: ke,
        "aria-modal": "true",
        onCloseAutoFocus: Pt,
        onKeyDown: Ke,
        onInteractOutside: (A) => {
          d || A.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": v,
        "data-accent": C,
        "data-surface": x,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${fn} ${xn}`,
        style: { touchAction: "manipulation", colorScheme: v, ...Object.keys(wn).length > 0 ? wn : {} },
        children: [
          u ? /* @__PURE__ */ M(
            "div",
            {
              style: Q,
              className: `flex items-center justify-between ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (A) => {
                q || Oe(A);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: tn,
              children: [
                /* @__PURE__ */ h(Ln.Title, { style: ce, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ h(
                  Qo,
                  {
                    iconSize: se,
                    boxSize: le,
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
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (A) => {
                q || Oe(A);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: tn,
              children: [
                /* @__PURE__ */ M("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ h("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ h(Ln.Title, { style: ge, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ M("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ M("button", { onClick: l, style: pe, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ h(Rr, { style: { width: G, height: G } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ h(
                    Qo,
                    {
                      iconSize: re,
                      boxSize: le,
                      marginY: D,
                      marginRight: K
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ h("div", { ref: T, "data-testid": "modal-body", style: u ? L : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ h("div", { ref: k, style: u ? Te : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ h("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function Au({ children: n }) {
  const e = Ze(), t = Y(20, 24, e), r = Y(8, 12, e);
  return /* @__PURE__ */ h("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Ru = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Iu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Du = {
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
  return /* @__PURE__ */ h(
    "button",
    {
      type: r,
      style: o,
      className: `${Ru} ${n === "hero" ? Iu[e] : Du[n]} ${t}`,
      ...i
    }
  );
}
function Fn(n = "md") {
  const e = Ge && nl() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function zl(n = "md") {
  return n === "sm" ? En({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : En({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const Ll = dn(null);
function Lm() {
  const n = un(Ll);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Pm({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ne(null), [s, l] = ne(!1), a = N(null), u = Ze(), c = Y(16, 20, u), d = Y(12, 14, u), f = zl(), p = N(i);
  p.current = i;
  const m = ee(() => {
    const T = p.current;
    T && (T.kind === "confirm" ? T.resolve(!1) : T.kind === "prompt" ? T.resolve(null) : T.resolve());
  }, []), g = ee((T) => {
    if (T.suppressKey) {
      const k = localStorage.getItem(T.suppressKey);
      if (k && Date.now() < parseInt(k, 10))
        return Promise.resolve(!0);
    }
    return new Promise((k) => {
      m(), l(!1), o({ kind: "confirm", options: T, resolve: k });
    });
  }, [m]), b = ee((T) => new Promise((k) => {
    m(), o({ kind: "prompt", options: T, resolve: k });
  }), [m]), v = ee((T) => new Promise((k) => {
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
  const x = ee(() => {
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
      k.key !== "Enter" || k.shiftKey || k.metaKey || k.ctrlKey || k.altKey || (k.preventDefault(), k.stopImmediatePropagation(), !ln(k) && x());
    };
    return document.addEventListener("keydown", T, !0), () => document.removeEventListener("keydown", T, !0);
  }, [C, x]);
  const S = ee(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ M(Ll.Provider, { value: { confirm: g, prompt: b, alert: v }, children: [
    n,
    C && /* @__PURE__ */ h(
      $l,
      {
        open: !0,
        onClose: S,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ M(ot, { children: [
          i.kind !== "alert" && /* @__PURE__ */ h(Sr, { variant: "ghost", onClick: S, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ h(Sr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ h(
            Sr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ h(Sr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ M("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ h("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ h(
            Sl,
            {
              block: !0,
              checked: s,
              onChange: l,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (i == null ? void 0 : i.kind) === "prompt" && /* @__PURE__ */ h(
            "input",
            {
              ref: a,
              type: "text",
              defaultValue: i.options.defaultValue || "",
              placeholder: i.options.placeholder,
              style: f,
              className: "w-full ui-input"
            }
          )
        ] })
      }
    )
  ] });
}
const $u = 500, zu = 250, Lu = 5, Ut = 88, es = 4;
function Pu(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Ou({ x: n, y: e, ms: t }) {
  const r = N(null), i = mr();
  return fe(() => {
    r.current && Pu(r.current, t);
  }, [t]), Ni(
    /* @__PURE__ */ h(
      "div",
      {
        style: {
          position: "fixed",
          left: n - Ut / 2,
          top: e - Ut / 2,
          width: Ut,
          height: Ut,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ M("svg", { ref: r, width: Ut, height: Ut, viewBox: `0 0 ${Ut} ${Ut}`, children: [
          /* @__PURE__ */ h(
            "circle",
            {
              cx: Ut / 2,
              cy: Ut / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: es + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ h(
            "circle",
            {
              cx: Ut / 2,
              cy: Ut / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: es,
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
function Om() {
  return { "data-no-longpress": "true" };
}
function Fu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Fm({
  children: n,
  showRing: e = !0,
  longPressMs: t = $u,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = ne(null), a = fo(), u = N(null), c = N(null), d = N({ x: 0, y: 0, target: null }), f = N(!1), p = Math.min(zu, t * 0.5), m = N(i);
  m.current = i;
  const g = N(o);
  return g.current = o, fe(() => {
    if (!Ge || !a) return;
    const b = (S) => {
      if (!Xi(S.pointerType) || S.button !== 0) return;
      const T = S.target;
      if (!T.closest(r) || (m.current ? !m.current(T) : Fu(T))) return;
      const k = S.clientX, I = S.clientY;
      d.current = { x: k, y: I, target: S.target }, f.current = !0, e && (c.current = setTimeout(() => l({ x: k, y: I }), p)), u.current = setTimeout(() => {
        if (!f.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const O = d.current.target;
        if (!O) return;
        const w = g.current;
        if (w) {
          w(O, k, I);
          return;
        }
        const P = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: k,
          clientY: I,
          button: 2,
          view: window
        });
        O.dispatchEvent(P);
      }, t);
    }, v = (S) => {
      if (!f.current || u.current === null) return;
      const T = S.clientX - d.current.x, k = S.clientY - d.current.y;
      Math.sqrt(T * T + k * k) > Lu && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    }, x = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null);
    }, C = (S) => {
      Xi(S.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", b), a.addEventListener("pointermove", v), a.addEventListener("pointerup", x), a.addEventListener("pointercancel", x), a.addEventListener("pointerleave", C), () => {
      a.removeEventListener("pointerdown", b), a.removeEventListener("pointermove", v), a.removeEventListener("pointerup", x), a == null || a.removeEventListener("pointercancel", x), a == null || a.removeEventListener("pointerleave", C), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, p, r]), /* @__PURE__ */ M(ot, { children: [
    n,
    e && s && /* @__PURE__ */ h(Ou, { x: s.x, y: s.y, ms: t - p })
  ] });
}
function Bm() {
  const n = Qc();
  return Xc ? n === null || Xi(n) : !1;
}
const Bu = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, _u = {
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
function _m({
  active: n = !1,
  warn: e = !1,
  style: t,
  className: r = "",
  type: i = "button",
  children: o,
  ...s
}) {
  return /* @__PURE__ */ h(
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
        ...e ? Ku : n ? _u : Bu,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const ar = 1900, cr = 2100;
function hi(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Cn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Tr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > hi(t, r) ? null : { year: t, month: r, day: i };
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
function ts(n, e) {
  const t = Pl(n.year, n.month, e);
  if (t.year < ar || t.year > cr) return null;
  const r = Math.min(n.day, hi(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Hu(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function ju(n, e, t = {}) {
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
      i = ts(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = ts(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Cn(i.year, i.month, i.day) : n;
}
const Wu = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Ol(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Wu);
}
function qu(n, e) {
  const t = Tr(n);
  return t ? Ol(t.year, t.month, t.day, e) : n;
}
function kr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Vu(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Yu(n, e, t, r = {}) {
  const i = Ol(n, e, t, r.locale);
  return r.today ? `${i}, ${Vu(r.locale)}` : i;
}
const Uu = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Ju = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Km({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = _t(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const q = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(q.getTime()) ? a : q;
  })(), c = Cn(a.getFullYear(), a.getMonth(), a.getDate()), [d, f] = ne(u.getFullYear()), [p, m] = ne(u.getMonth()), [g, b] = ne("days"), [v, x] = ne(null), [C, S] = ne(() => Cn(u.getFullYear(), u.getMonth(), u.getDate())), T = N(/* @__PURE__ */ new Map()), k = N(/* @__PURE__ */ new Map()), I = N(/* @__PURE__ */ new Map()), O = N(null), w = N(null), P = N(null), R = We(() => new Set(n), [n]), _ = (q) => {
    R.has(q) ? e(n.filter((Z) => Z !== q)) : e([...n, q]);
  }, V = (q) => {
    const Z = n.indexOf(q);
    P.current = { index: Math.max(Z, 0), removedKey: q }, _(q);
  }, j = We(() => {
    const q = hi(d, p), Z = new Date(d, p, 1).getDay(), _e = [];
    for (let Me = 0; Me < Z; Me++) _e.push({ key: `pad-${Me}`, day: 0, empty: !0 });
    for (let Me = 1; Me <= q; Me++) _e.push({ key: Cn(d, p, Me), day: Me, empty: !1 });
    return _e;
  }, [d, p]), re = `${d}-${String(p + 1).padStart(2, "0")}-`, se = (q) => q.startsWith(re), le = n.find(se), D = se(C) ? C : se(c) ? c : le ?? Cn(d, p, 1), $ = (q) => {
    const Z = T.current.get(q);
    return Z ? (Z.focus(), !0) : !1;
  };
  fe(() => {
    if (g !== "days") return;
    const q = O.current;
    if (!q) return;
    const Z = T.current.get(q);
    Z && (O.current = null, Z.focus());
  }, [g, d, p, j]), fe(() => {
    if (g !== "months") return;
    const q = w.current;
    if (q == null) return;
    const Z = k.current.get(q);
    Z && (w.current = null, Z.focus());
  }, [g, d, p]), fe(() => {
    const q = P.current;
    if (!q || n.includes(q.removedKey)) return;
    P.current = null;
    const Z = n[Math.min(q.index, n.length - 1)], _e = Z != null ? I.current.get(Z) : void 0;
    if (_e) {
      _e.focus();
      return;
    }
    if (g === "days") {
      const Me = se(q.removedKey) ? q.removedKey : D;
      Me !== C && S(Me);
      const yt = T.current.get(Me);
      yt && yt.focus();
    } else {
      const Me = k.current.get(p);
      Me && Me.focus();
    }
  }, [n, g, d, p, C, D]);
  const K = (q) => f((Z) => Math.max(ar, Math.min(cr, Z + q))), he = (q) => {
    const Z = Pl(d, p, q);
    if (Z.year === d && Z.month === p) return;
    const _e = Tr(D), Me = Math.min((_e == null ? void 0 : _e.day) ?? 1, hi(Z.year, Z.month));
    f(Z.year), m(Z.month), S(Cn(Z.year, Z.month, Me));
  }, E = () => {
    if (v === null) return;
    const q = parseInt(v, 10);
    !isNaN(q) && q >= ar && q <= cr && f(q), x(null);
  }, G = () => {
    w.current = p, b("months");
  }, z = (q) => {
    m(q), b("days");
    const Z = `${d}-${String(q + 1).padStart(2, "0")}-`;
    let Me = n.find((yt) => yt.startsWith(Z)) ?? (d === a.getFullYear() && q === a.getMonth() ? c : Cn(d, q, 1));
    Tr(Me) || (Me = Cn(d, q, 1)), S(Me), O.current = Me;
  }, ie = () => {
    f(a.getFullYear()), m(a.getMonth()), b("days"), S(c), O.current = c;
  }, U = (q) => {
    const Z = Tr(q);
    Z && (S(q), Z.year !== d || Z.month !== p ? (O.current = q, f(Z.year), m(Z.month)) : $(q));
  }, ge = (q, Z) => {
    if (q.altKey || q.ctrlKey || q.metaKey || !Hu(q.key)) return;
    q.preventDefault();
    const _e = ju(Z, q.key, { shiftKey: q.shiftKey });
    _e !== Z && U(_e);
  }, Q = (q) => n.some((Z) => Z.startsWith(`${d}-${String(q + 1).padStart(2, "0")}`)), ce = Ze(), L = Y(4, 8, ce), Te = Y(16, 20, ce), pe = Y(10, 11, ce), De = Y(6, 8, ce), Fe = Y(12, 14, ce), Pe = Y(6, 10, ce), ke = Y(12, 14, ce), Ee = Y(8, 12, ce), W = Y(10, 12, ce), F = Y(6, 10, ce), Ce = Y(2, 6, ce), ue = Y(64, 80, ce), Re = { padding: L }, Ne = { width: Te, height: Te }, we = { fontSize: pe, paddingTop: De, paddingBottom: De }, st = { fontSize: Fe, paddingTop: Pe, paddingBottom: Pe }, He = { fontSize: ke, paddingTop: Ee, paddingBottom: Ee }, je = { fontSize: W, padding: `${Ce}px ${F}px` }, et = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Rt = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ M("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ M("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? K(-1) : he(-1),
          style: Re,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ h(Vs, { style: Ne })
        }
      ),
      g === "days" ? /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: G,
          "aria-label": `${kr(d, p)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: kr(d, p)
        }
      ) : /* @__PURE__ */ h(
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
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? K(1) : he(1),
          style: Re,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ h(li, { style: Ne })
        }
      )
    ] }),
    /* @__PURE__ */ h("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: kr(d, p) }),
    g === "months" ? /* @__PURE__ */ M("div", { children: [
      /* @__PURE__ */ h("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Ju.map((q, Z) => /* @__PURE__ */ M(
        "button",
        {
          ref: (_e) => {
            _e ? k.current.set(Z, _e) : k.current.delete(Z);
          },
          type: "button",
          onClick: () => z(Z),
          "aria-label": kr(d, Z),
          "aria-current": Z === p ? "true" : void 0,
          style: He,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${Z === p ? et : Rt}`,
          children: [
            q,
            Q(Z) && /* @__PURE__ */ h("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${Z === p ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        q
      )) }),
      /* @__PURE__ */ h("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: ie,
          style: { paddingTop: Pe, paddingBottom: Pe, fontSize: Fe },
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
          Uu.map((q) => /* @__PURE__ */ h("div", { "aria-hidden": "true", style: we, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: q }, q)),
          j.map((q) => q.empty ? /* @__PURE__ */ h("div", {}, q.key) : /* @__PURE__ */ h(
            "button",
            {
              ref: (Z) => {
                Z ? T.current.set(q.key, Z) : T.current.delete(q.key);
              },
              type: "button",
              onClick: () => _(q.key),
              onFocus: () => S(q.key),
              onKeyDown: (Z) => ge(Z, q.key),
              tabIndex: q.key === D ? 0 : -1,
              "aria-pressed": R.has(q.key),
              "aria-current": q.key === c ? "date" : void 0,
              "aria-label": Yu(d, p, q.day, { today: q.key === c }),
              style: st,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${R.has(q.key) ? et : Rt}`,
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
      /* @__PURE__ */ h("div", { className: "flex flex-wrap gap-1", children: n.map((q) => {
        const Z = /* @__PURE__ */ new Date(q + "T00:00:00"), _e = Z.getFullYear() === a.getFullYear() ? Z.toLocaleString("default", { month: "short", day: "numeric" }) : Z.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ M(
          "button",
          {
            ref: (Me) => {
              Me ? I.current.set(q, Me) : I.current.delete(q);
            },
            type: "button",
            onClick: () => V(q),
            "aria-label": `Remove ${_e} — ${qu(q)}`,
            style: je,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              _e,
              /* @__PURE__ */ h("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          q
        );
      }) })
    ] })
  ] });
}
function Hm({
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
  className: f = ""
}) {
  const p = (S) => e instanceof Set ? e.has(S) : e.includes(S), m = Ze(), g = Y(12, 16, m), b = Y(8, 12, m), v = Y(12, 14, m), x = Y(16, 20, m), C = r != null || i != null;
  return /* @__PURE__ */ M("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    C && /* @__PURE__ */ M("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ h("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ h("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ M(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((S) => {
            const T = p(S.id), k = /* @__PURE__ */ h(bo, { checked: T, size: x });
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
                  S.leading != null && /* @__PURE__ */ h("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ h("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ h("span", { className: "ui-checklist-secondary", children: S.secondary }),
                  c === "trailing" && /* @__PURE__ */ h("span", { className: "ml-auto flex shrink-0", children: k })
                ]
              },
              S.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ h("div", { className: "ui-checklist-empty", children: l })
        ]
      }
    )
  ] });
}
function jm({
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
  const f = Ze(), p = a ? 10 : Y(12, 16, f), m = a ? 6 : Y(8, 12, f), g = a ? 12 : Y(12, 14, f), b = a ? 14 : Y(16, 20, f), v = sr(), x = sr(), C = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ M("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ h("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ h("span", { id: x, className: "ui-checklist-title", children: r }) }),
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
                  /* @__PURE__ */ h(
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
                  /* @__PURE__ */ h("span", { className: "ui-radio-circle", style: { width: b, height: b }, "aria-hidden": !0, children: T && /* @__PURE__ */ h("span", { className: "ui-radio-dot" }) }),
                  S.leading != null && /* @__PURE__ */ h("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ h("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ h("span", { className: "ui-checklist-secondary", children: S.secondary })
                ]
              },
              S.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ h("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const Wm = ({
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
          const d = u.rects.reference, f = Math.max(d.x, 0), p = Math.max(d.y, 0), m = Math.min(d.x + d.width, c.innerWidth), g = Math.min(d.y + d.height, c.innerHeight);
          if (m <= f || g <= p) return {};
          const b = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, v = r === "top" ? p - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: u.x + b, y: u.y + v };
        }
      },
      Zs(o),
      el({ padding: 8 }),
      tl({ padding: 8 }),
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
          const d = u.rects.floating.width, f = u.rects.floating.height, p = Math.max(8, Math.min(u.x, c.innerWidth - d - 8)), m = Math.max(8, Math.min(u.y, c.innerHeight - f - 8));
          return { x: p, y: m };
        }
      }
    ],
    whileElementsMounted: vc
  });
  return Qe(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ M(ot, { children: [
    !t && /* @__PURE__ */ h("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Ni(
      /* @__PURE__ */ h(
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
}, Gu = 100;
let er = null;
function Xu(n) {
  er && er !== n && er(), er = n;
}
function ns(n) {
  er === n && (er = null);
}
function Qu(n, e) {
  if (!e || !it.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const Gn = ({ content: n, children: e }) => {
  const t = _t(), r = Ze(), i = Y(10, 12, r), o = Y(6, 6, r), s = Y(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = mr(), u = Fr(), c = sr(), [d, f] = ne(!1), [p, m] = ne({ x: 0, y: 0 }), [g, b] = ne(!1), v = N(null), x = N(null), C = N(null), S = N(!1), T = N(!1);
  fe(() => {
    b(!0);
  }, []);
  const k = () => {
    if (!v.current) return;
    const se = v.current.getBoundingClientRect();
    m({ x: se.left + se.width / 2, y: se.top });
  }, I = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, O = N(null);
  O.current || (O.current = () => {
    I(), S.current = !1, T.current = !1, f(!1), ns(O.current);
  });
  const w = O.current, P = () => {
    I(), k(), f(!0), Xu(w);
  }, R = () => {
    I(), C.current = setTimeout(() => {
      C.current = null, !S.current && !T.current && w();
    }, Gu);
  };
  fe(() => () => {
    C.current && clearTimeout(C.current), ns(w);
  }, [w]), fe(() => (d && u && (k(), u.addEventListener("scroll", k, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", k, !0)), [d]), fe(() => {
    var D;
    if (!d) return;
    const se = ((D = v.current) == null ? void 0 : D.ownerDocument) ?? document, le = ($) => {
      var he, E;
      const K = $.target;
      K && ((he = v.current) != null && he.contains(K) || (E = x.current) != null && E.contains(K) || w());
    };
    return se.addEventListener("pointerdown", le, !0), () => se.removeEventListener("pointerdown", le, !0);
  }, [d, w]);
  const _ = Qu(e, n), V = it.isValidElement(e) ? e.props : null, j = n && Object.keys(_).length === 0 && !(V != null && V["aria-describedby"]) ? { "aria-describedby": c } : {}, re = it.isValidElement(e) ? it.cloneElement(e, { ..._, ...j }) : e;
  return /* @__PURE__ */ M(
    "div",
    {
      ref: v,
      className: "inline-flex",
      onMouseEnter: () => {
        S.current = !0, P();
      },
      onMouseLeave: () => {
        S.current = !1, T.current = !1, R();
      },
      onFocusCapture: (se) => {
        se.target !== se.currentTarget && (T.current = !0, P());
      },
      onBlurCapture: (se) => {
        se.relatedTarget && se.currentTarget.contains(se.relatedTarget) || (T.current = !1, R());
      },
      onKeyDown: (se) => {
        se.key !== "Escape" || se.defaultPrevented || w();
      },
      children: [
        re,
        g && Ni(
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
• `).map((se, le) => /* @__PURE__ */ h("div", { className: le > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: se }, le)),
                /* @__PURE__ */ h("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, Zu = 250;
function ed(n, e, t) {
  const [r, i] = it.useState(null), [o, s] = it.useState(!1), l = it.useRef(null), a = it.useRef(t);
  a.current = t;
  const u = it.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[a.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  it.useLayoutEffect(() => {
    u();
  }, [t, u]), it.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), Zu), u();
    }, p = new ResizeObserver(f);
    p.observe(d);
    for (const m of e.current ?? []) m && p.observe(m);
    return () => {
      p.disconnect(), l.current && (clearTimeout(l.current), l.current = null);
    };
  }, [n, e, u]);
  const c = it.useMemo(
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
function Ri() {
  const n = Ze(), e = Ge, t = e ? Y(28, 40, n) : 28, r = e ? Y(28, 40, n) : 28, i = e ? Y(10, 14, n) : 10, o = e ? Y(10, 14, n) : 10, s = e ? Y(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const qm = Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", td = Ge ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Yr = Ge ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", nd = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Vm = Ge ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Ym = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Um = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", rd = Ge ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Jm = Ge ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Fl = Ge ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", id = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", od = Ge ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Ur = ({ onClick: n, disabled: e, title: t, className: r = td, children: i }) => {
  const o = Ri();
  return /* @__PURE__ */ h(Gn, { content: t, children: /* @__PURE__ */ h("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Jr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Gm = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const p = _t(), m = a ?? su(p), g = a === "blue" || a === "emerald" ? a : (p == null ? void 0 : p.accent) ?? "zinc", b = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, v = Ri(), x = Ze(), C = s && !Ge ? 24 : v.control.height, S = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), T = Ge ? S : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, k = (R) => i ? i(R) : n === R, I = it.useRef(null), O = it.useRef([]), w = Math.max(0, e.findIndex((R) => k(R.v))), P = ed(I, O, w);
  return l === "track" ? /* @__PURE__ */ M(
    "div",
    {
      ref: I,
      role: u ? "tablist" : "group",
      "aria-label": f,
      ...b,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Ge ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Jr.wrap}`,
      children: [
        P.style && /* @__PURE__ */ h(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Jr.pill} ${P.motionClass}`,
            style: { ...P.style, top: 2, bottom: 2 }
          }
        ),
        e.map((R, _) => {
          const V = k(R.v), j = c && !!R.icon;
          return /* @__PURE__ */ h(
            "button",
            {
              ref: (re) => {
                O.current[_] = re;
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
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${j ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${V ? Jr.active : Jr.idle}`,
              children: /* @__PURE__ */ h(
                Cl,
                {
                  icon: R.icon,
                  collapse: j,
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
    /* @__PURE__ */ M("div", { ref: I, ...b, className: `relative ${id} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      P.style && /* @__PURE__ */ h(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${P.motionClass}`,
          style: { ...P.style, top: 0, bottom: 0 }
        }
      ),
      e.map((R, _) => {
        const V = k(R.v);
        return /* @__PURE__ */ M(
          "button",
          {
            ref: (j) => {
              O.current[_] = j;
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
}, Xm = ({ children: n }) => /* @__PURE__ */ M("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ h("span", { className: Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ h("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), sd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", ld = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Qm = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ M("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ h("span", { className: t ? sd : ld, children: n }),
  e
] }), Zm = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ M("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ h("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), eg = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ M("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ h(Ur, { onClick: () => r(-1), disabled: n, title: "Move up", className: Yr, children: /* @__PURE__ */ h(Ys, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ h(Ur, { onClick: () => r(1), disabled: n, title: "Move down", className: Yr, children: /* @__PURE__ */ h(Us, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ h(Ur, { onClick: e, disabled: n, title: "Duplicate", className: Yr, children: /* @__PURE__ */ h(qs, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ h("div", { className: Fl }),
    /* @__PURE__ */ h(Ur, { onClick: t, disabled: n, title: "Delete", className: `${Yr} ${nd}`, children: /* @__PURE__ */ h(si, { className: "w-2.5 h-2.5" }) })
  ] })
);
var rs = Object.defineProperty, ad = (n, e) => {
  let t = {};
  for (var r in n) rs(t, r, {
    get: n[r],
    enumerable: !0
  });
  return rs(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Mt(n) {
  this.content = n;
}
Mt.prototype = {
  constructor: Mt,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new Mt(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Mt(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Mt([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Mt(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new Mt(i);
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
    return n = Mt.from(n), n.size ? new Mt(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Mt.from(n), n.size ? new Mt(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Mt.from(n);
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
Mt.from = function(n) {
  if (n instanceof Mt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Mt(e);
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
      return a && a < s.length && a < l.length && Hl(s.charCodeAt(a - 1)) && Kl(s.charCodeAt(a)) && t--, t;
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
      let u = s.text, c = l.text, d = u.length, f = c.length;
      for (; d > 0 && f > 0 && u[d - 1] == c[f - 1]; )
        d--, f--, t--, r--;
      return d && f && d < u.length && Hl(u.charCodeAt(d - 1)) && Kl(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = _l(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function Kl(n) {
  return n >= 56320 && n < 57344;
}
function Hl(n) {
  return n >= 55296 && n < 56320;
}
class X {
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
    return new X(i, this.size + e.size);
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
    return new X(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? X.empty : e == 0 && t == this.content.length ? this : new X(this.content.slice(e, t));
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
    return i[e] = t, new X(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new X([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new X(this.content.concat(e), this.size + e.nodeSize);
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
      return Gr(0, e);
    if (e == this.size)
      return Gr(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Gr(t + 1, o) : Gr(t, r);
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
      return X.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return X.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return X.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new X(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return X.empty;
    if (e instanceof X)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new X([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
X.empty = new X([], 0);
const Ki = { index: 0, offset: 0 };
function Gr(n, e) {
  return Ki.index = n, Ki.offset = e, Ki;
}
function pi(n, e) {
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
      if (!pi(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !pi(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let at = class eo {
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
    return this == e || this.type == e.type && pi(this.attrs, e.attrs);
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
      return eo.none;
    if (e instanceof eo)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
at.none = [];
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
    return new be(X.fromJSON(e, t.content), r, i);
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
be.empty = new be(X.empty, 0, 0);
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
function cd(n, e, t) {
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
      let { start: s, end: l } = ud(t, n);
      return _n(o, Yl(n, s, l, e, r));
    }
  else return _n(o, mi(n, e, r));
}
function Vl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Dr("Cannot join " + e.type.name + " onto " + n.type.name);
}
function to(n, e, t) {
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
  let o = n.depth > i && to(n, e, i + 1), s = r.depth > i && to(t, r, i + 1), l = [];
  return Er(null, n, i, l), o && s && e.index(i) == t.index(i) ? (Vl(o, s), Bn(_n(o, Yl(n, e, t, r, i + 1)), l)) : (o && Bn(_n(o, mi(n, e, i + 1)), l), Er(e, t, i, l), s && Bn(_n(s, mi(t, r, i + 1)), l)), Er(r, null, i, l), new X(l);
}
function mi(n, e, t) {
  let r = [];
  if (Er(null, n, t, r), n.depth > t) {
    let i = to(n, e, t + 1);
    Bn(_n(i, mi(n, e, t + 1)), r);
  }
  return Er(e, null, t, r), new X(r);
}
function ud(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(X.from(i));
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
      return at.none;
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
        return new gi(this, e, r);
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
    let r = is.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      is.set(e, r = new dd());
    let i = r.elts[r.i] = $r.resolve(e, t);
    return r.i = (r.i + 1) % fd, i;
  }
}
class dd {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const fd = 12, is = /* @__PURE__ */ new WeakMap();
class gi {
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
const hd = /* @__PURE__ */ Object.create(null);
let rr = class no {
  /**
  @internal
  */
  constructor(e, t, r, i = at.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || X.empty;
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
    return this.type == e && pi(this.attrs, t || e.defaultAttrs || hd) && at.sameSet(this.marks, r || at.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new no(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new no(this.type, this.attrs, this.content, e);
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
    return cd(this.resolve(e), this.resolve(t), r);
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
  canReplace(e, t, r = X.empty, i = 0, o = r.childCount) {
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
    this.type.checkContent(this.content), ss(this.type.attrs, this.attrs, "node", this.type.name);
    let e = at.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      ss(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!at.sameSet(e, this.marks))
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
    let i = X.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
rr.prototype.text = void 0;
class yi extends rr {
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
    return e == this.marks ? this : new yi(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new yi(this.type, this.attrs, e, this.marks);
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
function ss(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class Kn {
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
    let r = new pd(e, t);
    if (r.next == null)
      return Kn.empty;
    let i = Jl(r);
    r.next && r.err("Unexpected trailing text");
    let o = wd(xd(i));
    return kd(o, r), o;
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
        return X.from(l.map((u) => u.createAndFill()));
      for (let u = 0; u < s.next.length; u++) {
        let { type: c, next: d } = s.next[u];
        if (!(c.isText || c.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let f = o(d, l.concat(c));
          if (f)
            return f;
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
Kn.empty = new Kn(!0);
class pd {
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
    e.push(md(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function md(n) {
  let e = [];
  do
    e.push(gd(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function gd(n) {
  let e = vd(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = yd(n, e);
    else
      break;
  return e;
}
function ls(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function yd(n, e) {
  let t = ls(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = ls(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function bd(n, e) {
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
function vd(n) {
  if (n.eat("(")) {
    let e = Jl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = bd(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function xd(n) {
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
function as(n, e) {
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
function wd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(as(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        as(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new Kn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(Gl);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function kd(n, e) {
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
      t[r] = new Cd(n, r, e[r]);
  return t;
}
class bi {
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
    return this.contentMatch == Kn.empty;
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
    return new rr(this, this.computeAttrs(e), X.from(t), at.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = X.from(t), this.checkContent(t), new rr(this, this.computeAttrs(e), t, at.setFrom(r));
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
    if (e = this.computeAttrs(e), t = X.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(X.empty, !0);
    return o ? new rr(this, e, t.append(o), at.setFrom(r)) : null;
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
    return t ? t.length ? t : at.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new bi(o, t, s));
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
function Sd(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class Cd {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Sd(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Ii {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Zl(e, i.attrs), this.excluded = null;
    let o = Xl(this.attrs);
    this.instance = o ? new at(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new at(this, Ql(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Ii(o, i++, t, s)), r;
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
class Nd {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = Mt.from(e.nodes), t.marks = Mt.from(e.marks || {}), this.nodes = bi.compile(this.spec.nodes, this), this.marks = Ii.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = Kn.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = l == "_" ? null : l ? cs(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : cs(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => rr.fromJSON(this, i), this.markFromJSON = (i) => at.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof bi) {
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
    return new yi(r, r.defaultAttrs, e, at.setFrom(t));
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
function cs(n, e) {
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
function Td(n) {
  return n.tag != null;
}
function Ed(n) {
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
      if (Td(i))
        this.tags.push(i);
      else if (Ed(i)) {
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
    let r = new ds(this, t, !1);
    return r.addAll(e, at.none, t.from, t.to), r.finish();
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
    let r = new ds(this, t, !0);
    return r.addAll(e, at.none, t.from, t.to), be.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Rd(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
        r(s = fs(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = fs(s)), s.node || s.ignore || s.mark || (s.node = i);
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
}, Md = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, ta = { ol: !0, ul: !0 }, zr = 1, ro = 2, Mr = 4;
function us(n, e, t) {
  return e != null ? (e ? zr : 0) | (e === "full" ? ro : 0) : n && n.whitespace == "pre" ? zr | ro : t & ~Mr;
}
class Xr {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = at.none, this.match = o || (s & Mr ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(X.from(e));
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
    if (!(this.options & zr)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = X.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(X.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !ea.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ds {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = us(null, t.preserveWhitespace, 0) | (r ? Mr : 0);
    i ? o = new Xr(i.type, i.attrs, at.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Xr(null, null, at.none, !0, null, s) : o = new Xr(e.schema.topNodeType, null, at.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & ro ? "full" : this.localPreserveWS || (i.options & zr) > 0, { schema: s } = this.parser;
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
    ta.hasOwnProperty(s) && this.parser.normalizeLists && Ad(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Md.hasOwnProperty(s))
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
      let s = at.none;
      for (let l of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(l.type) : hs(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = us(e, o, s.options);
    s.options & Mr && s.content.length == 0 && (l |= Mr);
    let a = at.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : hs(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new Xr(e, t, a, i, null, l)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= zr);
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
function Ad(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && ta.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Rd(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function fs(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function hs(n, e) {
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
function Id(n, e) {
  return n + e * ra;
}
function ps(n) {
  return n & na;
}
function Dd(n) {
  return (n - (n & na)) / ra;
}
const ia = 1, oa = 2, ri = 4, sa = 8;
class io {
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
    return (this.delInfo & (ia | ri)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (oa | ri)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & ri) > 0;
  }
}
class Vt {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && Vt.empty)
      return Vt.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = ps(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + Dd(e);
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
        let f = u ? e == a ? -1 : e == d ? 1 : t : t, p = a + i + (f < 0 ? 0 : c);
        if (r)
          return p;
        let m = e == (t < 0 ? a : d) ? null : Id(l / 3, e - a), g = e == a ? oa : e == d ? ia : ri;
        return (t < 0 ? e != a : e != d) && (g |= sa), new io(p, g, m);
      }
      i += c - u;
    }
    return r ? e + i : new io(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = ps(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new Vt(this.ranges, !this.inverted);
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
    return e == 0 ? Vt.empty : new Vt(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Vt.empty = new Vt([]);
class vi {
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
    return new vi(this._maps, this.mirror, e, t);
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
    let e = new vi();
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
    return r ? e : new io(e, i, null);
  }
}
const Hi = /* @__PURE__ */ Object.create(null);
class zt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Vt.empty;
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
    let r = Hi[t.stepType];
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
    if (e in Hi)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Hi[e] = t, t.prototype.jsonID = e, t;
  }
}
class St {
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
    return new St(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new St(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return St.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof Dr)
        return St.fail(o.message);
      throw o;
    }
  }
}
function Mo(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Mo(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return X.fromArray(r);
}
class Nn extends zt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new be(Mo(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return St.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new on(this.from, this.to, this.mark);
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
zt.jsonID("addMark", Nn);
class on extends zt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new be(Mo(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return St.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Nn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new on(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof on && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new on(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new on(t.from, t.to, e.markFromJSON(t.mark));
  }
}
zt.jsonID("removeMark", on);
class Tn extends zt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return St.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return St.fromReplace(e, this.pos, this.pos + 1, new be(X.from(r), 0, t.isLeaf ? 0 : 1));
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
    return new Hn(this.pos, this.mark);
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
zt.jsonID("addNodeMark", Tn);
class Hn extends zt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return St.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return St.fromReplace(e, this.pos, this.pos + 1, new be(X.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Tn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Hn(t.pos, this.mark);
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
    return new Hn(t.pos, e.markFromJSON(t.mark));
  }
}
zt.jsonID("removeNodeMark", Hn);
class kt extends zt {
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
    return this.structure && oo(e, this.from, this.to) ? St.fail("Structure replace would overwrite content") : St.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Vt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new kt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && kt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new kt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof kt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? be.empty : new be(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new kt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? be.empty : new be(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new kt(e.from, this.to, t, this.structure);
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
    return new kt(t.from, t.to, be.fromJSON(e, t.slice), !!t.structure);
  }
}
kt.MAP_BIAS = 1;
zt.jsonID("replace", kt);
class Tt extends zt {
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
    if (this.structure && (oo(e, this.from, this.gapFrom) || oo(e, this.gapTo, this.to)))
      return St.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return St.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? St.fromReplace(e, this.from, this.to, r) : St.fail("Content does not fit in gap");
  }
  getMap() {
    return new Vt([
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
    return new Tt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new Tt(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new Tt(t.from, t.to, t.gapFrom, t.gapTo, be.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
zt.jsonID("replaceAround", Tt);
function oo(n, e, t) {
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
function $d(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (a, u, c) => {
    if (!a.isInline)
      return;
    let d = a.marks;
    if (!r.isInSet(d) && c.type.allowsMarkType(r.type)) {
      let f = Math.max(u, e), p = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = p : i.push(s = new on(f, p, d[g])));
      l && l.to == f ? l.to = p : o.push(l = new Nn(f, p, r));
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
    if (r instanceof Ii) {
      let u = s.marks, c;
      for (; c = r.isInSet(u); )
        (a || (a = [])).push(c), u = c.removeFromSet(u);
    } else r ? r.isInSet(s.marks) && (a = [r]) : a = s.marks;
    if (a && a.length) {
      let u = Math.min(l + s.nodeSize, t);
      for (let c = 0; c < a.length; c++) {
        let d = a[c], f;
        for (let p = 0; p < i.length; p++) {
          let m = i[p];
          m.step == o - 1 && d.eq(i[p].style) && (f = m);
        }
        f ? (f.to = u, f.step = o) : i.push({ style: d, from: Math.max(l, e), to: u, step: o });
      }
    }
  }), i.forEach((s) => n.step(new on(s.from, s.to, s.style)));
}
function Ao(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new kt(l, c, be.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        t.allowsMarkType(u.marks[f].type) || n.step(new on(l, c, u.marks[f]));
      if (i && u.isText && t.whitespace != "pre") {
        let f, p = /\r?\n|\r/g, m;
        for (; f = p.exec(u.text); )
          m || (m = new be(X.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new kt(l + f.index, l + f.index + f[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(X.empty, !0);
    n.replace(l, l, new be(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function Ld(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function yr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Ld(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function Pd(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = X.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, c = X.from(r.node(m).copy(c)), d++) : a--;
  let f = X.empty, p = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = X.from(i.node(m).copy(f)), p++) : u++;
  n.step(new Tt(a, u, s, l, new be(c.append(f), d, p), c.size - d, !0));
}
function la(n, e, t = null, r = n) {
  let i = Od(n, e), o = i && Fd(r, e);
  return o ? i.map(ms).concat({ type: e, attrs: t }).concat(o.map(ms)) : null;
}
function ms(n) {
  return { type: n, attrs: null };
}
function Od(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Fd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function Bd(n, e, t) {
  let r = X.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let l = t[s].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = X.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Tt(i, o, i, o, new be(r, 0, 0), t.length, !0));
}
function _d(n, e, t, r, i) {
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
      u === !1 && ca(n, s, l, o), Ao(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), f = c.map(l + s.nodeSize, 1);
      return n.step(new Tt(d, f, d + 1, f - 1, new be(X.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && aa(n, s, l, o), !1;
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
function Hd(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Tt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new be(X.from(s), 0, 0), 1, !0));
}
function yn(n, e, t = 1, r) {
  let i = n.resolve(e), o = i.depth - t, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let u = i.depth - 1, c = t - 2; u > o; u--, c--) {
    let d = i.node(u), f = i.index(u);
    if (d.type.spec.isolating)
      return !1;
    let p = d.content.cutByIndex(f, d.childCount), m = r && r[c + 1];
    m && (p = p.replaceChild(0, m.type.create(m.attrs)));
    let g = r && r[c] || d;
    if (!d.canReplace(f + 1, d.childCount) || !g.type.validContent(p))
      return !1;
  }
  let l = i.indexAfter(o), a = r && r[0];
  return i.node(o).canReplaceWith(l, l, a ? a.type : i.node(o + 1).type);
}
function jd(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = X.empty, s = X.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = X.from(i.node(l).copy(o));
    let c = r && r[u];
    s = X.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new kt(e, e, new be(o.append(s), t, t), !0));
}
function Wn(n, e) {
  let t = n.resolve(e), r = t.index();
  return ua(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Wd(n, e) {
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
  return !!(n && e && !n.isLeaf && Wd(n, e));
}
function Di(n, e, t = -1) {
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
function qd(n, e, t) {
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
  s.inlineContent && Ao(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new kt(u, a.map(e + t, -1), be.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    aa(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function Vd(n, e, t) {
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
function $i(n, e, t = e, r = be.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return da(i, o, r) ? new kt(e, t, r) : new Yd(i, o, r).fit();
}
function da(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Yd {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = X.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = X.from(e.node(i).copy(this.placed));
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
    return e > -1 ? new Tt(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new kt(r.pos, i.pos, a) : null;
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
        r ? (o = ji(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: u } = this.frontier[l], c, d = null;
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(X.from(s), !1)) : o && a.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, inject: d };
          if (t == 2 && s && (c = u.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, wrap: c };
          if (o && u.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = ji(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new be(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = ji(e, t);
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
    let s = this.unplaced, l = r ? r.content : s.content, a = s.openStart - e, u = 0, c = [], { match: d, type: f } = this.frontier[t];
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
      u++, (u > 1 || a == 0 || g.content.size) && (d = b, c.push(fa(g.mark(f.allowedMarks(g.marks)), u == 1 ? a : 0, u == l.childCount ? p : -1)));
    }
    let m = u == l.childCount;
    m || (p = -1), this.placed = Nr(this.placed, t, X.from(c)), this.frontier[t].match = d, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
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
    if (!e.type.isTextblock || !Wi(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = Wi(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = Wi(e, l, u, a, !0);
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
    i.match = i.match.matchType(e), this.placed = Nr(this.placed, this.depth, X.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(X.empty, !0);
    t.childCount && (this.placed = Nr(this.placed, this.frontier.length, t));
  }
}
function Cr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(Cr(n.firstChild.content, e - 1, t)));
}
function Nr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Nr(n.lastChild.content, e - 1, t)));
}
function ji(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function fa(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, fa(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(X.empty, !0)))), n.copy(r);
}
function Wi(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !Ud(t, o.content, s) ? l : null;
}
function Ud(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Jd(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Gd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (da(i, o, r))
    return n.step(new kt(e, t, r));
  let s = pa(i, o);
  s[s.length - 1] == 0 && s.pop();
  let l = -(i.depth + 1);
  s.unshift(l);
  for (let f = i.depth, p = i.pos - 1; f > 0; f--, p--) {
    let m = i.node(f).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(f) > -1 ? l = f : i.before(f) == p && s.splice(1, 0, -f);
  }
  let a = s.indexOf(l), u = [], c = r.openStart;
  for (let f = r.content, p = 0; ; p++) {
    let m = f.firstChild;
    if (u.push(m), p == r.openStart)
      break;
    f = m.content;
  }
  for (let f = c - 1; f >= 0; f--) {
    let p = u[f], m = Jd(p.type);
    if (m && !p.sameMarkup(i.node(Math.abs(l) - 1)))
      c = f;
    else if (m || !p.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let p = (f + c + 1) % (r.openStart + 1), m = u[p];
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
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let p = s[f];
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
    n = s.append(o.matchFragment(s).fillBefore(X.empty, !0));
  }
  return n;
}
function Xd(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = Vd(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new be(X.from(r), 0, 0));
}
function Qd(n, e, t) {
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
class or extends zt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return St.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return St.fromReplace(e, this.pos, this.pos + 1, new be(X.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Vt.empty;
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
zt.jsonID("attr", or);
class Lr extends zt {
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
    return St.ok(r);
  }
  getMap() {
    return Vt.empty;
  }
  invert(e) {
    return new Lr(this.attr, e.attrs[this.attr]);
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
    return new Lr(t.attr, t.value);
  }
}
zt.jsonID("docAttr", Lr);
let ur = class extends Error {
};
ur = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
ur.prototype = Object.create(Error.prototype);
ur.prototype.constructor = ur;
ur.prototype.name = "TransformError";
class Zd {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new vi();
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
    let i = $i(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new be(X.from(r), 0, 0));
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
    return Gd(this, e, t, r), this;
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
    return Xd(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Qd(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Pd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return qd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Bd(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return _d(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Hd(this, e, t, r, i), this;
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
    return this.step(new Lr(e, t)), this;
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
    if (t instanceof at)
      t.isInSet(r.marks) && this.step(new Hn(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new Hn(e, o)), i = o.removeFromSet(i);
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
    return jd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return $d(this, e, t, r), this;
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
    return Ao(this, e, t, r), this;
  }
}
const qi = /* @__PURE__ */ Object.create(null);
class ft {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new ef(e.min(t), e.max(t))];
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
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? be.empty : t), l == 0 && bs(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), bs(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new Kt(e) : Xn(e.node(0), e.parent, e.pos, e.index(), t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new sn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Xn(e, e, 0, 0, 1) || new sn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Xn(e, e, e.content.size, e.childCount, -1) || new sn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = qi[t.type];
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
    if (e in qi)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return qi[e] = t, t.prototype.jsonID = e, t;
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
    return Kt.between(this.$anchor, this.$head).getBookmark();
  }
}
ft.prototype.visible = !0;
class ef {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let gs = !1;
function ys(n) {
  !gs && !n.parent.inlineContent && (gs = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class Kt extends ft {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    ys(e), ys(t), super(e, t);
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
      return ft.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new Kt(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = be.empty) {
    if (super.replace(e, t), t == be.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof Kt && e.anchor == this.anchor && e.head == this.head;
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
    return new Kt(e.resolve(t.anchor), e.resolve(t.head));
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
      let o = ft.findFrom(t, r, !0) || ft.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return ft.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (ft.findFrom(e, -r, !0) || ft.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new Kt(e, t);
  }
}
ft.jsonID("text", Kt);
class zi {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new zi(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return Kt.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class ct extends ft {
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
    return r ? ft.near(o) : new ct(o);
  }
  content() {
    return new be(X.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ct && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Ro(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new ct(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new ct(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
ct.prototype.visible = !1;
ft.jsonID("node", ct);
class Ro {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new zi(r, r) : new Ro(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && ct.isSelectable(r) ? new ct(t) : ft.near(t);
  }
}
class sn extends ft {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = be.empty) {
    if (t == be.empty) {
      e.delete(0, e.doc.content.size);
      let r = ft.atStart(e.doc);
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
    return new sn(e);
  }
  map(e) {
    return new sn(e);
  }
  eq(e) {
    return e instanceof sn;
  }
  getBookmark() {
    return tf;
  }
}
ft.jsonID("all", sn);
const tf = {
  map() {
    return this;
  },
  resolve(n) {
    return new sn(n);
  }
};
function Xn(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return Kt.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let l = e.child(s);
    if (l.isAtom) {
      if (!o && ct.isSelectable(l))
        return ct.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let a = Xn(n, l, t + i, i < 0 ? l.childCount : 0, i, o);
      if (a)
        return a;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function bs(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof kt || i instanceof Tt))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, a, u, c) => {
    s == null && (s = c);
  }), n.setSelection(ft.near(n.doc.resolve(s), t));
}
function vs(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Qr {
  constructor(e, t, r) {
    this.name = e, this.init = vs(t.init, r), this.apply = vs(t.apply, r);
  }
}
new Qr("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Qr("selection", {
  init(n, e) {
    return n.selection || ft.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Qr("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Qr("scrollToSelection", {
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
  let i = Io(r);
  if (!i) {
    let s = r.blockRange(), l = s && yr(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Ta(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "end") || ct.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = $i(n.doc, r.before(s), r.after(s), be.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(dr(o, "end") ? ft.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : ct.create(a.doc, i.pos - o.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, nf = (n, e, t) => {
  let r = ga(n, t);
  if (!r)
    return !1;
  let i = Io(r);
  return i ? ba(n, i, e) : !1;
}, rf = (n, e, t) => {
  let r = xa(n, t);
  if (!r)
    return !1;
  let i = Do(r);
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
  let u = $i(n.doc, o, a, be.empty);
  if (!u || u.from != o || u instanceof kt && u.slice.size >= a - o)
    return !1;
  if (t) {
    let c = n.tr.step(u);
    c.setSelection(Kt.create(c.doc, o)), t(c.scrollIntoView());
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
    o = Io(r);
  }
  let s = o && o.nodeBefore;
  return !s || !ct.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ct.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Io(n) {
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
  let i = Do(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Ta(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "start") || ct.isSelectable(o))) {
    let s = $i(n.doc, r.before(), r.after(), be.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(dr(o, "start") ? ft.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : ct.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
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
    o = Do(r);
  }
  let s = o && o.nodeAfter;
  return !s || !ct.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ct.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function Do(n) {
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
const of = (n, e) => {
  let t = n.selection, r = t instanceof ct, i;
  if (r) {
    if (t.node.isTextblock || !Wn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Di(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(ct.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, sf = (n, e) => {
  let t = n.selection, r;
  if (t instanceof ct) {
    if (t.node.isTextblock || !Wn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Di(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, lf = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && yr(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, Sa = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function $o(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const af = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = $o(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(ft.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, Ca = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof sn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = $o(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(Kt.create(l.doc, s + 1)), e(l.scrollIntoView());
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
function cf(n) {
  return (e, t) => {
    if (e.selection instanceof ct && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !yn(e.doc, p.pos) ? !1 : (t && t(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof Kt || e.selection instanceof sn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], l, a, u = !1, c = !1;
    for (let p = i.depth; ; p--)
      if (i.node(p).isBlock) {
        u = i.end(p) == i.pos + (i.depth - p), c = i.start(p) == i.pos - (i.depth - p), a = $o(i.node(p - 1).contentMatchAt(i.indexAfter(p - 1))), s.unshift(u && a ? { type: a } : null), l = p;
        break;
      } else {
        if (p == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = yn(r.doc, d, s.length, s);
    if (f || (s[0] = a ? { type: a } : null, f = yn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !u && c && i.node(l).type != a) {
      let p = r.mapping.slice(o), m = p.map(i.before(l)), g = r.doc.resolve(m);
      a && i.node(l - 1).canReplaceWith(g.index(), g.index() + 1, a) && r.setNodeMarkup(p.map(i.before(l)), a);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const uf = cf(), df = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(ct.create(n.doc, i))), !0);
};
function ff(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Wn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Ta(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && ff(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let p = e.pos + o.nodeSize, m = X.empty;
      for (let v = s.length - 1; v >= 0; v--)
        m = X.from(s[v].create(null, m));
      m = X.from(i.copy(m));
      let g = n.tr.step(new Tt(e.pos - 1, p, e.pos, p, new be(m, 1, 0), s.length, !0)), b = g.doc.resolve(p + 2 * s.length);
      b.nodeAfter && b.nodeAfter.type == i.type && Wn(g.doc, b.pos) && g.join(b.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : ft.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), f = d && yr(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (u && dr(o, "start", !0) && dr(i, "end")) {
    let p = i, m = [];
    for (; m.push(p), !p.isTextblock; )
      p = p.lastChild;
    let g = o, b = 1;
    for (; !g.isTextblock; g = g.firstChild)
      b++;
    if (p.canReplace(p.childCount, p.childCount, g.content)) {
      if (t) {
        let v = X.empty;
        for (let C = m.length - 1; C >= 0; C--)
          v = X.from(m[C].copy(v));
        let x = n.tr.step(new Tt(e.pos - m.length, e.pos + o.nodeSize, e.pos + b, e.pos + o.nodeSize - b, new be(v, m.length, 0), 0, !0));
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
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(Kt.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const hf = Ea(-1), pf = Ea(1);
function mf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && la(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function xs(n, e = null) {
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
zo(Sa, Ca, Na, uf);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function gf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return yf(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function yf(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new gi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new gi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = la(o, t, r, e);
  return l ? (n && bf(n, e, l, i, t), !0) : !1;
}
function bf(n, e, t, r, i) {
  let o = X.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = X.from(t[c].type.create(t[c].attrs, o));
  n.step(new Tt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new be(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, f = !0; c < d; c++, f = !1)
    !f && yn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function vf(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? xf(e, t, n, o) : wf(e, t, o) : !0 : !1;
  };
}
function xf(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Tt(o - 1, s, o, s, new be(X.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new gi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = yr(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Wn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function wf(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let p = t.end, m = t.endIndex - 1, g = t.startIndex; m > g; m--)
    p -= i.child(m).nodeSize, r.delete(p - 1, p + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? X.empty : X.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new Tt(d - (l ? 1 : 0), f + (a ? 1 : 0), d + 1, f - 1, new be((l ? X.empty : X.from(i.copy(X.empty))).append(a ? X.empty : X.from(i.copy(X.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function kf(n) {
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
      let u = a.lastChild && a.lastChild.type == l.type, c = X.from(u ? n.create() : null), d = new be(X.from(n.create(null, X.from(l.type.create(null, c)))), u ? 3 : 1, 0), f = o.start, p = o.end;
      t(e.tr.step(new Tt(f - (u ? 3 : 1), p, f, p, d, 1, !0)).scrollIntoView());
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
var Sf = class Aa {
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
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, l = [], a = !!e, u = e || o.tr, c = () => (!a && t && !u.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(u), l.every((f) => f === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([f, p]) => [f, (...g) => {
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
const Cf = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), Nf = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Tf = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: u, mapping: c } = e, d = u.resolve(c.map(a)), f = u.resolve(c.map(a + l.nodeSize)), p = d.blockRange(f);
      if (!p) return;
      const m = yr(p);
      if (l.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(p.start, g);
      }
      (m || m === 0) && e.lift(p, m);
    });
  }), !0;
}, Ef = (n) => (e) => n(e), Mf = () => ({ state: n, dispatch: e }) => Ca(n, e), Af = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Gt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Rf = () => ({ tr: n, dispatch: e }) => {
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
function $t(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const If = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = $t(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Df = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, $f = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, ws = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return $f(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, zf = (n, e, t) => ({
  from: ws(n, t, "left"),
  to: ws(e, t, "right")
}), Lf = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = zf(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(Gt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Pf = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Of = () => ({ state: n, dispatch: e }) => af(n, e);
function Ff(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function xi(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Ff(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ra(n, e, t = {}) {
  return n.find((r) => r.type === e && xi(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function ks(n, e, t = {}) {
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
  for (; i > 0 && ks([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && ks([...n.parent.child(s).marks], e, t); )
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
const Bf = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = In(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = Ia(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const f = Gt.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, _f = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Da(n) {
  return n instanceof Gt;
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
  return e === "all" ? Gt.create(n, On(0, i, o), On(n.content.size, i, o)) : Gt.create(n, On(e, i, o), On(e, i, o));
}
function Ss() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function wi() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Hf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const jf = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (wi() || Ss()) && r.dom.focus(), Hf() && !wi() && !Ss() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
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
}, Wf = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), qf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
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
function Zr(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return $a(t);
}
function za(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function fr(n, e, t) {
  if (za(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return X.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), fr("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, l = "";
      const a = new Nd({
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
      if (t.slice ? ir.fromSchema(a).parseSlice(Zr(n), t.parseOptions) : ir.fromSchema(a).parse(Zr(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = ir.fromSchema(e);
    return t.slice ? o.parseSlice(Zr(n), t.parseOptions).content : o.parse(Zr(n), t.parseOptions);
  }
  return fr("", e, t);
}
function La(n) {
  return !("type" in n);
}
function Pa(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof kt || i instanceof Tt)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((l, a, u, c) => {
    s === 0 && (s = c);
  }), n.setSelection(tr.near(n.doc.resolve(s), t));
}
const Vf = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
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
    }, f = !0, p = !0;
    const m = La(l) ? l.content : [l];
    if (m.forEach((b) => {
      b.check(), f = f ? b.isText && b.marks.length === 0 : !1, p = p ? b.isBlock : !1;
    }), c === d && p) {
      const { parent: b } = r.doc.resolve(c);
      b.isTextblock && !b.type.spec.code && !b.childCount && (c -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((b) => b.text || "").join("") : za(e) ? g = m.map((b) => {
        var v;
        return (v = b.text) !== null && v !== void 0 ? v : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, c, d);
    else {
      g = X.from(m);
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
const Yf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = Oa(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([p]) => c.includes(p))) : {};
  let f;
  if (s) {
    const p = fr(s, r.schema);
    f = u.createAndFill(d, p);
  } else f = u.createAndFill(d);
  return f ? (t && (e.insert(a.pos, f), l && Pa(e, e.steps.length - 1, -1)), !0) : !1;
}, Uf = () => ({ state: n, dispatch: e }) => of(n, e), Jf = () => ({ state: n, dispatch: e }) => sf(n, e), Gf = () => ({ state: n, dispatch: e }) => ya(n, e), Xf = () => ({ state: n, dispatch: e }) => wa(n, e), Qf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Di(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Zf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Di(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, eh = () => ({ state: n, dispatch: e }) => nf(n, e), th = () => ({ state: n, dispatch: e }) => rf(n, e);
function Fa() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function nh(n) {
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
      wi() || Fa() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const rh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = nh(n).split(/-(?!$)/), s = o.find((u) => ![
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
function Lo(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? $t(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const f = Math.max(r, d), p = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: f,
      to: p
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => xi(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const ih = (n, e = {}) => ({ state: t, dispatch: r }) => Lo(t, $t(n, t.schema), e) ? lf(t, r) : !1, oh = () => ({ state: n, dispatch: e }) => Na(n, e), sh = (n) => ({ state: e, dispatch: t }) => {
  const r = $t(n, e.schema);
  return vf(r)(e, t);
}, lh = () => ({ state: n, dispatch: e }) => Sa(n, e);
function Ba(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Cs(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const ah = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Ba(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = $t(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, Cs(c.attrs, e))), s && c.marks.length && c.marks.forEach((f) => {
        s === f.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(Cs(f.attrs, e))));
      });
    });
  }), a;
}, ch = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), uh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Tc(n.doc);
    n.setSelection(t);
  }
  return !0;
}, dh = () => ({ state: n, dispatch: e }) => va(n, e), fh = () => ({ state: n, dispatch: e }) => ka(n, e), hh = () => ({ state: n, dispatch: e }) => df(n, e), ph = () => ({ state: n, dispatch: e }) => pf(n, e), mh = () => ({ state: n, dispatch: e }) => hf(n, e);
function gh(n, e, t = {}, r = {}) {
  return fr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const yh = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = gh(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const c = La(u) ? u.content : [u];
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
function bh(n, e) {
  const t = In(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function vh(n, e) {
  const t = new Zd(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function xh(n, e) {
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
function Po(n) {
  return (e) => xh(e.$from, n);
}
function Pr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Pr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Pr(n.parent, e, t) : null
  }) : n.config[e];
}
function wh(n) {
  return typeof n == "function";
}
function so(n, e = void 0, ...t) {
  return wh(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function _a(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function kh(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = t || {};
  let l = "";
  return n.nodesBetween(r, i, (a, u, c, d) => {
    a.isBlock && u > r && (l += o);
    const f = s == null ? void 0 : s[a.type.name];
    if (f)
      return c && (l += f({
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
function Sh(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Ch(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function Nh(n) {
  const e = Ch(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function Th(n) {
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
      const u = e.slice(o).map(l, -1), c = e.slice(o).map(a), d = e.invert().map(u, -1), f = e.invert().map(c);
      r.push({
        oldRange: {
          from: d,
          to: f
        },
        newRange: {
          from: u,
          to: c
        }
      });
    });
  }), Nh(r);
}
function ii(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Eh(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? In(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => xi(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const f = c.pos, p = d.pos;
    n.doc.nodesBetween(f, p, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const b = Math.max(f, g), v = Math.min(p, g + m.nodeSize), x = v - b;
      s += x, l.push(...m.marks.map((C) => ({
        mark: C,
        from: b,
        to: v
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => xi(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function Vi(n, e) {
  const { nodeExtensions: t } = _a(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = so(Pr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function Ka(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (Ka(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Mh(n, e, t) {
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
    return n.doc.nodesBetween(l.pos, a.pos, (c, d, f) => {
      if (u) return !1;
      if (c.isInline) {
        const p = !f || f.type.allowsMarkType(t), m = !!t.isInSet(c.marks) || !c.marks.some((g) => g.type.excludes(t));
        u = p && m;
      }
      return !u;
    }), u;
  });
}
const Ah = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = In(n, r.schema);
  if (i)
    if (s) {
      const u = bh(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(c, d, (f, p) => {
        const m = Math.max(p, c), g = Math.min(p + f.nodeSize, d);
        f.marks.find((b) => b.type === a) ? f.marks.forEach((b) => {
          a === b.type && t.addMark(m, g, a.create({
            ...b.attrs,
            ...e
          }));
        }) : t.addMark(m, g, a.create(e));
      });
    });
  return Mh(r, t, a);
}, Rh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Ih = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = $t(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => xs(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => xs(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Dh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = On(n, 0, r.content.size), o = lr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, $h = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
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
    } : n, s = Gt.atStart(r).from, l = Gt.atEnd(r).to, a = On(i, s, l), u = On(o, s, l), c = Gt.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, Lh = (n) => ({ state: e, dispatch: t }) => {
  const r = $t(n, e.schema);
  return kf(r)(e, t);
};
function Ns(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Ph = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = ii(u, l.node().type.name, l.node().attrs);
  if (o instanceof lr && o.node.isBlock)
    return !l.parentOffset || !yn(s, l.pos) ? !1 : (r && (n && Ns(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, f = l.depth === 0 ? void 0 : Oa(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let p = d && f ? [{
    type: f,
    attrs: c
  }] : void 0, m = yn(e.doc, e.mapping.map(l.pos), 1, p);
  if (!p && !m && yn(e.doc, e.mapping.map(l.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, p = f ? [{
    type: f,
    attrs: c
  }] : void 0), r) {
    if (m && (o instanceof Gt && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, p), f && !d && !l.parentOffset && l.parent.type !== f)) {
      const g = e.mapping.map(l.before()), b = e.doc.resolve(g);
      l.node(-1).canReplaceWith(b.index(), b.index() + 1, f) && e.setNodeMarkup(e.mapping.map(l.before()), f);
    }
    n && Ns(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Oh = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = $t(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let v = X.empty;
      const x = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let O = l.depth - x; O >= l.depth - 3; O -= 1) v = X.from(l.node(O).copy(v));
      const C = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, S = {
        ...ii(d, l.node().type.name, l.node().attrs),
        ...e
      }, T = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(S)) || void 0;
      v = v.append(X.from(s.createAndFill(null, T) || void 0));
      const k = l.before(l.depth - (x - 1));
      t.replace(k, l.after(-C), new be(v, 4 - x, 0));
      let I = -1;
      t.doc.nodesBetween(k, t.doc.content.size, (O, w) => {
        if (I > -1) return !1;
        O.isTextblock && O.content.size === 0 && (I = w + 1);
      }), I > -1 && t.setSelection(Gt.near(t.doc.resolve(I))), t.scrollIntoView();
    }
    return !0;
  }
  const p = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, m = {
    ...ii(d, c.type.name, c.attrs),
    ...e
  }, g = {
    ...ii(d, l.node().type.name, l.node().attrs),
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
function Ts(n) {
  return !n || n === "1" ? null : n;
}
function Ha(n, e) {
  return Ts(n) === Ts(e);
}
const Yi = (n, e) => {
  const t = Po((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, t.pos)) || !Ha(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Ui = (n, e) => {
  const t = Po((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, r)) || !Ha(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Fh(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Gt.between(r, i);
}
const Bh = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, p = $t(n, s.schema), m = $t(e, s.schema), { selection: g, storedMarks: b } = s, { $from: v, $to: x } = g, C = v.blockRange(x), S = b || g.$to.parentOffset && g.$from.marks();
  if (!C) return !1;
  const T = Po((V) => Vi(V.type.name, d))(g), k = g.from === 0 && g.to === s.doc.content.size, I = s.doc.content.content, O = I.length === 1 ? I[0] : null, w = k && O && Vi(O.type.name, d) ? {
    node: O,
    pos: 0
  } : null, P = T ?? w, R = !!T && C.depth >= 1 && C.depth - T.depth <= 1, _ = !!w;
  if ((R || _) && P) {
    if (P.node.type === p)
      return k && _ ? a().command(({ tr: V, dispatch: j }) => {
        const re = Fh(V);
        return re ? (V.setSelection(re), j && j(V), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Vi(P.node.type.name, d) && p.validContent(P.node.content)) return a().command(() => (o.setNodeMarkup(P.pos, p), !0)).command(() => Yi(o, p)).command(() => Ui(o, p)).run();
  }
  return !t || !S || !l ? a().command(() => c().wrapInList(p, r) ? !0 : u.clearNodes()).wrapInList(p, r).command(() => Yi(o, p)).command(() => Ui(o, p)).run() : a().command(() => {
    const V = c().wrapInList(p, r), j = S.filter((re) => f.includes(re.type.name));
    return o.ensureMarks(j), V ? !0 : u.clearNodes();
  }).wrapInList(p, r).command(() => Yi(o, p)).command(() => Ui(o, p)).run();
}, _h = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = In(n, r.schema);
  return Eh(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Kh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = $t(n, r.schema), s = $t(e, r.schema), l = Lo(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, Hh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = $t(n, t.schema);
  return Lo(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, jh = () => ({ state: n, dispatch: e }) => {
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
}, Wh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, qh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = In(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: f, to: p } = s;
    const m = Ia(a, l, (d = a.marks().find((g) => g.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, p = m.to), t.removeMark(f, p, l);
  } else c.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, Vh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, Yh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Ba(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = $t(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, d = u.$to.pos;
    let f, p, m, g;
    t.selection.empty ? r.doc.nodesBetween(c, d, (b, v) => {
      o && o === b.type && (a = !0, m = Math.max(v, c), g = Math.min(v + b.nodeSize, d), f = v, p = b);
    }) : r.doc.nodesBetween(c, d, (b, v) => {
      v < c && o && o === b.type && (a = !0, m = Math.max(v, c), g = Math.min(v + b.nodeSize, d), f = v, p = b), v >= c && v <= d && (o && o === b.type && (a = !0, i && t.setNodeMarkup(v, void 0, {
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
    }), p && (f !== void 0 && i && t.setNodeMarkup(f, void 0, {
      ...p.attrs,
      ...e
    }), s && p.marks.length && p.marks.forEach((b) => {
      s === b.type && i && t.addMark(m, g, s.create({
        ...b.attrs,
        ...e
      }));
    }));
  }), a;
}, Uh = new an("__tiptap_decorations__"), Jh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Uh, {
  type: "force",
  name: n
}), !0), Gh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = $t(n, t.schema);
  return mf(i, e)(t, r);
}, Xh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = $t(n, t.schema);
  return gf(i, e)(t, r);
};
var Qh = /* @__PURE__ */ ad({
  blur: () => Cf,
  clearContent: () => Nf,
  clearNodes: () => Tf,
  command: () => Ef,
  createParagraphNear: () => Mf,
  cut: () => Af,
  deleteCurrentNode: () => Rf,
  deleteNode: () => If,
  deleteRange: () => Df,
  deleteSelection: () => Lf,
  enter: () => Pf,
  exitCode: () => Of,
  extendMarkRange: () => Bf,
  first: () => _f,
  focus: () => jf,
  forEach: () => Wf,
  insertContent: () => qf,
  insertContentAt: () => Vf,
  insertDefaultBlock: () => Yf,
  joinBackward: () => Gf,
  joinDown: () => Jf,
  joinForward: () => Xf,
  joinItemBackward: () => Qf,
  joinItemForward: () => Zf,
  joinTextblockBackward: () => eh,
  joinTextblockForward: () => th,
  joinUp: () => Uf,
  keyboardShortcut: () => rh,
  lift: () => ih,
  liftEmptyBlock: () => oh,
  liftListItem: () => sh,
  newlineInCode: () => lh,
  resetAttributes: () => ah,
  scrollIntoView: () => ch,
  selectAll: () => uh,
  selectNodeBackward: () => dh,
  selectNodeForward: () => fh,
  selectParentNode: () => hh,
  selectTextblockEnd: () => ph,
  selectTextblockStart: () => mh,
  setContent: () => yh,
  setMark: () => Ah,
  setMeta: () => Rh,
  setNode: () => Ih,
  setNodeSelection: () => Dh,
  setTextDirection: () => $h,
  setTextSelection: () => zh,
  sinkListItem: () => Lh,
  splitBlock: () => Ph,
  splitListItem: () => Oh,
  toggleList: () => Bh,
  toggleMark: () => _h,
  toggleNode: () => Kh,
  toggleWrap: () => Hh,
  undoInputRule: () => jh,
  unsetAllMarks: () => Wh,
  unsetMark: () => qh,
  unsetTextDirection: () => Vh,
  updateAttributes: () => Yh,
  updateDecorations: () => Jh,
  wrapIn: () => Gh,
  wrapInList: () => Xh
});
typeof process < "u" && process.env.NODE_ENV;
function Zh(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function ei(n) {
  return Zh(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function ja(n, e) {
  const t = { ...n };
  return ei(n) && ei(e) && Object.keys(e).forEach((r) => {
    ei(e[r]) && ei(n[r]) ? t[r] = ja(n[r], e[r]) : t[r] = e[r];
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
    return { ...so(Pr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...so(Pr(this, "addStorage", {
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
}, ep = class qa extends Wa {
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
}, Zt = class Va extends Wa {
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
Zt.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = Sh(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => kh(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
Zt.create({
  name: "commands",
  addCommands() {
    return { ...Qh };
  }
});
Zt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = vh(n.before, [n, ...e]);
      Th(a).forEach((c) => {
        a.mapping.mapResult(c.oldRange.from).deletedAfter && a.mapping.mapResult(c.oldRange.to).deletedBefore && a.before.nodesBetween(c.oldRange.from, c.oldRange.to, (d, f) => {
          const p = f + d.nodeSize - 2, m = c.oldRange.from <= f && p <= c.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: f,
            to: p,
            newFrom: a.mapping.map(f),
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
        if (c instanceof on) {
          var f, p;
          const m = u.slice(d).map(c.from, -1), g = u.slice(d).map(c.to), b = u.invert().map(m, -1), v = u.invert().map(g), x = m > 0 ? (f = a.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((S) => S.eq(c.mark)) : !1, C = (p = a.doc.nodeAt(g)) === null || p === void 0 ? void 0 : p.marks.some((S) => S.eq(c.mark));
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
Zt.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("tiptapDrop"),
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
Zt.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const tp = new an("focusEvents");
Zt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new vn({
      key: tp,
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
Zt.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: l }) => {
        const { selection: a, doc: u } = l, { empty: c, $anchor: d } = a, { pos: f, parent: p } = d, m = d.parent.isTextblock && f > 0 ? l.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, b = d.pos - d.parentOffset, v = g && m.parent.childCount === 1 ? b === d.pos : tr.atStart(u).from === f;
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
    return wi() || Fa() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((p) => p.getMeta("composition"))) return;
        const r = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), i = n.some((p) => p.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = tr.atStart(e.doc).from, u = tr.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !Ka(t.doc)) return;
        const c = t.tr, d = Ma({
          state: t,
          transaction: c
        }), { commands: f } = new Sf({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!c.steps.length)
          return c;
      }
    })];
  }
});
Zt.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("tiptapPaste"),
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
Zt.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
Zt.create({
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
      key: new an("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const np = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), rp = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), ip = /^(https?:\/\/|mailto:)/i;
function op(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    rp.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function lo(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const a of Array.from(e.childNodes)) l.appendChild(lo(a));
    return l;
  };
  if (!np.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!ip.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = op(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), a = e.getAttribute("rel");
    l && i.setAttribute("target", l), a && i.setAttribute("rel", a);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(lo(l));
  return i;
}
function Ya(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function sp(n) {
  const e = Ya(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(lo(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function tg(n) {
  const e = Ya(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function ng(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function lp(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Es(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const ap = { text: "#52525b" }, cp = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", l = t.options, a = ((f = l.resolve) == null ? void 0 : f.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? ap, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ h(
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
      children: d ? /* @__PURE__ */ h("span", { className: "rt-token-nested", children: c }) : c
    }
  );
}, up = Oc.extend({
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
    return kc(cp);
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
}), dp = 240, fp = 280, hp = ({ props: n, onApi: e }) => {
  const t = Ai(), r = N(e);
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
  return /* @__PURE__ */ h(_r.Provider, { value: t, children: /* @__PURE__ */ h(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: fp, maxHeight: dp },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ h("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ h(
        pp,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, pp = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = Rl({
    label: () => n.label,
    activate: t
  }), s = Ze(), l = { padding: `${Y(8, 12, s)}px ${Y(12, 16, s)}px`, fontSize: Y(12, 14, s) };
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
        /* @__PURE__ */ h("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ h("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ h("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
}, Ms = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ h(hp, { props: r, onApi: (i) => {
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
        if (l === "Enter" && ln(r)) return !1;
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
}, mp = ep.create({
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
}), oi = new an("retainedSelectionHighlight"), gp = Zt.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new vn({
        key: oi,
        state: {
          init: () => ({ held: !1, decorations: Wr.empty }),
          apply(n, e) {
            const t = n.getMeta(oi), r = t ? t.held : e.held;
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
            return (e = oi.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), rg = {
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
function yp(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Ua(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const bp = it.forwardRef(({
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
  onSelectionChange: f
}, p) => {
  const m = _t(), g = (m == null ? void 0 : m.mode) ?? "dark", b = (m == null ? void 0 : m.accent) ?? "zinc", v = N(a);
  v.current = a;
  const x = N(u);
  x.current = u;
  const C = N(c);
  C.current = c;
  const S = N(d);
  S.current = d;
  const T = N(f);
  T.current = f;
  const k = N(null), I = N(null), O = N(e);
  O.current = e;
  const w = N(r);
  w.current = r;
  const P = N(l);
  P.current = l;
  const R = N(null), _ = ($) => {
    var L;
    const K = $.getAttributes("textStyle"), he = $.getAttributes("reportTextStyle"), { from: E, to: G, empty: z } = $.state.selection;
    let ie = !1, U = !1, ge = !1;
    if (!z) {
      const Te = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set(), De = /* @__PURE__ */ new Set();
      $.state.doc.nodesBetween(E, G, (Fe) => {
        if (!Fe.isText) return;
        const Pe = Fe.marks.find((Ee) => Ee.type.name === "textStyle");
        Te.add((Pe == null ? void 0 : Pe.attrs.fontFamily) || ""), pe.add((Pe == null ? void 0 : Pe.attrs.fontSize) || "");
        const ke = Fe.marks.find((Ee) => Ee.type.name === "reportTextStyle");
        De.add((ke == null ? void 0 : ke.attrs.styleId) || "");
      }), ie = Te.size > 1, U = pe.size > 1, ge = De.size > 1;
    }
    const Q = {
      bold: $.isActive("bold"),
      italic: $.isActive("italic"),
      underline: $.isActive("underline"),
      strike: $.isActive("strike"),
      link: $.isActive("link"),
      color: K.color || "",
      fontFamily: K.fontFamily || "",
      fontSize: K.fontSize || "",
      textStyle: he.styleId || "",
      hasSelection: !z,
      fontFamilyMixed: ie,
      fontSizeMixed: U,
      textStyleMixed: ge
    }, ce = R.current;
    ce && ce.bold === Q.bold && ce.italic === Q.italic && ce.underline === Q.underline && ce.strike === Q.strike && ce.link === Q.link && ce.color === Q.color && ce.fontFamily === Q.fontFamily && ce.fontSize === Q.fontSize && ce.textStyle === Q.textStyle && ce.hasSelection === Q.hasSelection && ce.fontFamilyMixed === Q.fontFamilyMixed && ce.fontSizeMixed === Q.fontSizeMixed && ce.textStyleMixed === Q.textStyleMixed || (R.current = Q, (L = P.current) == null || L.call(P, Q));
  }, V = ($) => {
    var z;
    const K = $.state.selection;
    let he = null;
    K instanceof lr && K.node.type.name === "token" ? (he = { key: K.node.attrs.field ?? "", pos: K.from }, k.current = K.from) : k.current != null && (k.current = $.state.tr.mapping.map(k.current));
    const E = I.current, G = E && he && E.key === he.key && E.pos === he.pos;
    !E && !he || G || (I.current = he, (z = T.current) == null || z.call(T, he));
  }, j = ($) => {
    const K = sp(lp($));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(K) ? "" : K;
  }, re = it.useMemo(() => {
    const $ = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: E }) => {
        var G;
        return ((G = x.current) == null ? void 0 : G.call(x, E)) ?? [];
      },
      command: ({ editor: E, range: G, props: z }) => {
        E.chain().focus().insertContentAt(G, { type: "token", attrs: { field: z.field } }).run();
      },
      render: Ms
    }, K = up.configure({
      resolve: v.current ?? null,
      suggestion: $,
      onTokenClick: (E, G, z) => {
        var ie;
        k.current = z, (ie = S.current) == null || ie.call(S, E, G, z);
      }
    }), he = Zt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Pc({
            pluginKey: new an("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: E, range: G }) => Ua(E, G.from) != null,
            items: ({ editor: E, query: G }) => {
              var ie;
              const z = yp(E);
              return z ? ((ie = C.current) == null ? void 0 : ie.call(C, z.chipKey, G)) ?? [] : [];
            },
            command: ({ editor: E, range: G, props: z }) => {
              E.chain().focus().insertContentAt(G, { type: "token", attrs: { field: z.field } }).run();
            },
            render: Ms
          })
        ];
      }
    });
    return [K, he];
  }, []), se = it.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), le = it.useMemo(
    () => se ? { attributes: se } : void 0,
    [se]
  ), D = Cc({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...le ? { editorProps: le } : {},
    extensions: [
      Mc,
      Ac.configure({ placeholder: t }),
      Rc,
      Ic,
      Dc,
      mp,
      gp,
      $c,
      Lc,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      zc.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...re
    ],
    content: Es(n || ""),
    editable: !r,
    onUpdate: ({ editor: $ }) => {
      O.current(j($.getHTML()));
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
    j(D.getHTML()) !== n && (R.current = null, D.commands.setContent(Es(n || ""), { emitUpdate: !1 }), _(D));
  }, [n, D]), fe(() => {
    D && D.setEditable(!r);
  }, [r, D]), fe(() => {
    D && (R.current = null, _(D), V(D));
  }, [D]), js(p, () => ({
    exec: ($, K, he) => {
      if (!D || w.current) return;
      const E = D.chain(), G = (he == null ? void 0 : he.focus) === !1 ? E : E.focus();
      switch ($) {
        case "bold":
          G.toggleBold().run();
          break;
        case "italic":
          G.toggleItalic().run();
          break;
        case "underline":
          G.toggleUnderline().run();
          break;
        case "strikeThrough":
          G.toggleStrike().run();
          break;
        case "foreColor":
          K && G.setColor(K).run();
          break;
        case "unsetColor":
          G.unsetColor().run();
          break;
        case "fontFamily":
          K && G.setFontFamily(K).run();
          break;
        case "unsetFontFamily":
          G.unsetFontFamily().run();
          break;
        case "fontSize":
          K && G.setFontSize(K).run();
          break;
        case "unsetFontSize":
          G.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          K && G.setMark("reportTextStyle", { styleId: K }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          G.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          G.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          K && G.extendMarkRange("link").setLink({ href: K }).run();
          break;
        case "unlink":
          G.extendMarkRange("link").unsetLink().run();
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
        const G = he.doc.resolve(K);
        return G.nodeAfter && G.nodeAfter.type.name === "token" && he.setSelection(new lr(G)), !0;
      });
    },
    holdSelectionHighlight: ($) => {
      !D || D.isDestroyed || D.view.dispatch(D.state.tr.setMeta(oi, { held: $ }));
    }
  }), [D]), /* @__PURE__ */ h("div", { "data-mode": g, "data-accent": b, className: "contents", children: /* @__PURE__ */ h(Nc, { editor: D, className: `richtext-editor ${i || ""}` }) });
});
bp.displayName = "RichTextEditor";
const vp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], xp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], As = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ h("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ h("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), wp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ne(!1), s = _t();
  s == null || s.mode;
  const l = Mi(s);
  return /* @__PURE__ */ h(
    Kr,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ M("button", { type: "button", disabled: e, className: `${od} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ h("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ h("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ h(cn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: vp.map((a) => /* @__PURE__ */ h(Zn, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ h(An, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ h("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, kp = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ne(!1), o = Ri(), s = _t(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Mi(s), [u, c] = ne(""), d = () => {
    var p;
    const f = u.trim();
    f && ((p = n.current) == null || p.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ h(
    Kr,
    {
      open: r,
      onOpenChange: i,
      theme: a,
      width: "w-64",
      trigger: /* @__PURE__ */ h(
        Ue,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ h(dc, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ M("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ h(
          "input",
          {
            value: u,
            onChange: (f) => c(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), ln(f)) return;
                d();
              }
            },
            style: o.input,
            className: rd + " w-full"
          }
        ),
        /* @__PURE__ */ M("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h(Ue, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ h(
            Ue,
            {
              theme: l,
              onClick: () => {
                var f;
                (f = n.current) == null || f.exec("unlink"), i(!1);
              },
              style: o.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, ig = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = ne(!1), d = (C, S) => {
    var T;
    return (T = n.current) == null ? void 0 : T.exec(C, S);
  }, f = Ri(), p = _t(), m = (p == null ? void 0 : p.mode) ?? "dark", g = Mi(p), b = (C) => !!(r != null && r[C]), v = "flex items-center gap-1 shrink-0", x = a ? /* @__PURE__ */ h("div", { className: Fl }) : null;
  return /* @__PURE__ */ M("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ M("div", { className: v, children: [
      /* @__PURE__ */ h(Gn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ h(Ue, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || b("bold"), disabled: e || b("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ h(Gn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ h(Ue, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || b("italic"), disabled: e || b("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ h(Gn, { content: "Underline", children: /* @__PURE__ */ h(Ue, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ h(ac, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ h(Gn, { content: "Strikethrough", children: /* @__PURE__ */ h(Ue, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ h(cc, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ h("div", { className: v, children: /* @__PURE__ */ h(kp, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ h("div", { className: v, children: /* @__PURE__ */ h(
      Kr,
      {
        open: u,
        onOpenChange: c,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ M(Ue, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ h("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ h(As, {}),
          /* @__PURE__ */ h(cn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ M("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ h(
            "button",
            {
              onClick: () => {
                d("unsetColor"), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ h(As, { className: "w-3.5 h-3.5" })
            }
          ),
          xp.map((C) => /* @__PURE__ */ h(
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
    (o || s || l) && /* @__PURE__ */ M(ot, { children: [
      x,
      /* @__PURE__ */ M("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ h(wp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ M("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ h(Gn, { content: "Clear formatting", children: /* @__PURE__ */ h(
            Ue,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ h(uc, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ M(ot, { children: [
      x,
      /* @__PURE__ */ h("div", { className: v, children: i })
    ] })
  ] });
};
function Oo(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Sp(n, e, t, r, i) {
  return Oo(n + e * i, t, r);
}
const Cp = 2;
function Np(n, e, t, r, i) {
  return Oo(n + Math.trunc(e / Cp) * i, t, r);
}
const Tp = 3;
function og({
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
  theme: f
}) {
  const [p, m] = ne(null), [g, b] = ne(!1), v = N(!1), x = N(null), C = N(null), S = N(null), T = Ze(), k = zl(), I = u === void 0;
  fe(() => () => {
    var D;
    return (D = x.current) == null ? void 0 : D.call(x);
  }, []), Qe(() => {
    const D = S.current, $ = C.current;
    !I && D && $ && ($.style.color = getComputedStyle(D).color);
  }, [I, u]), fe(() => {
    v.current || m(null);
  }, [n]);
  const O = n ?? r, w = p !== null ? p : n != null ? String(n) : d ? "" : String(r), P = (D) => Oo(D, e, t), R = (D) => {
    const $ = Sp(O, D, e, t, o);
    $ !== O && (v.current && m(String($)), i($));
  }, _ = (D) => {
    if (l || s || D.pointerType !== "mouse" || D.button !== 0) return;
    const $ = D.currentTarget, K = D.clientY, he = O;
    let E = he, G = !1;
    const z = (U) => {
      const ge = K - U.clientY;
      if (!G) {
        if (Math.abs(ge) < Tp) return;
        G = !0, $.blur(), $.style.userSelect = "none";
      }
      const Q = Np(he, ge, e, t, o);
      Q !== E && (E = Q, i(Q));
    }, ie = () => {
      x.current = null, window.removeEventListener("pointermove", z), window.removeEventListener("pointerup", ie), window.removeEventListener("pointercancel", ie), $.style.userSelect = "", G && $.blur();
    };
    x.current = ie, window.addEventListener("pointermove", z), window.addEventListener("pointerup", ie), window.addEventListener("pointercancel", ie);
  }, V = (D) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": D === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || (D === 1 ? O >= t : O <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: ($) => $.preventDefault(),
    onClick: () => R(D)
  }), j = I ? Y(22, 30, T) : Y(16, 22, T), re = I ? Y(14, 18, T) : Y(11, 15, T), se = Math.max(0, Math.ceil((24 - (j - 2)) / 2)), le = Math.round(Y(11, 5, T));
  return /* @__PURE__ */ M(
    "span",
    {
      ref: C,
      className: `ui-number ${I ? "ui-number-box" : ""}`,
      ...f ? { "data-theme": f } : {},
      children: [
        /* @__PURE__ */ h(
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
              paddingRight: j + 2,
              cursor: l || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              v.current = !0, b(!0);
            },
            onChange: (D) => {
              const $ = D.target.value;
              m($);
              const K = parseInt($, 10);
              $ !== "" && !Number.isNaN(K) && i(P(K));
            },
            onBlur: () => {
              if (v.current = !1, b(!1), p === null) return;
              const D = parseInt(p, 10);
              Number.isNaN(D) || i(P(D)), m(null);
            },
            onKeyDown: (D) => {
              if (D.key === "Enter") {
                if (ln(D)) return;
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
              width: j,
              "--ui-number-step-hit-x": `${se}px`,
              "--ui-number-step-overhang": `${le}px`
            },
            children: [
              /* @__PURE__ */ h("button", { ...V(1), className: "ui-number-step", children: /* @__PURE__ */ h(fc, { style: { width: re, height: re } }) }),
              /* @__PURE__ */ h("button", { ...V(-1), className: "ui-number-step", children: /* @__PURE__ */ h(cn, { style: { width: re, height: re } }) })
            ]
          }
        )
      ]
    }
  );
}
function sg({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = Ze(), f = En({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), p = Y(14, 16, d), m = { width: p, height: p }, g = Y(10, 12, d);
  return /* @__PURE__ */ M("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ M(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ h(li, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ h(cn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ h("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ h("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ h("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ h("div", { className: "shrink-0", children: s })
    ] }),
    !i && c && /* @__PURE__ */ h("div", { className: l || "ui-card-band border-t p-1.5 space-y-1", children: c })
  ] });
}
function Ep({
  label: n,
  disabled: e = !1,
  title: t = "Drag to reorder",
  className: r = "",
  style: i,
  ref: o,
  ...s
}) {
  return /* @__PURE__ */ h(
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
      children: /* @__PURE__ */ h(hc, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Ja = 4;
function Mp(n, e, t = Ja) {
  return Math.hypot(n, e) >= t;
}
function Rs(n, e, t) {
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
function Ap(n, e, t, r, i) {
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
function Rp({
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
  const s = N(null), [l, a] = ne(null), u = ee((f) => {
    const p = f.grip.ownerDocument.defaultView ?? window;
    p.removeEventListener("pointermove", f.onMove, !0), p.removeEventListener("pointerup", f.onUp, !0), p.removeEventListener("pointercancel", f.onCancel, !0), p.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), a(null);
  }, []);
  fe(() => () => {
    const f = s.current;
    f && u(f);
  }, [u]);
  const c = ee((f) => ({
    onPointerDown: (p) => {
      if (s.current || !p.isPrimary || p.pointerType === "mouse" && p.button !== 0) return;
      const m = r.current.find((C) => C.key === f);
      if (!m || m.draggable === !1) return;
      const g = p.currentTarget, b = g.ownerDocument, v = b.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const x = {
        pointerId: p.pointerId,
        key: f,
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
          if (!Mp(S, T, Ja)) return;
          const P = x.rows.map((_) => {
            var re;
            if (!(_.draggable !== !1)) return { key: _.key, zone: _.zone, draggable: !1, top: 0, height: 0 };
            const j = (re = i.current(_.key)) == null ? void 0 : re.getBoundingClientRect();
            return {
              key: _.key,
              zone: _.zone,
              draggable: !0,
              top: (j == null ? void 0 : j.top) ?? 0,
              height: (j == null ? void 0 : j.height) ?? 0
            };
          }), R = P.find((_) => _.key === x.key);
          if (!R || R.height <= 0) {
            u(x);
            return;
          }
          x.activated = !0, x.geometry = P, x.doc = b, x.prevUserSelect = b.body.style.userSelect, b.body.style.userSelect = "none";
        }
        C.preventDefault();
        const k = x.geometry, I = k.find((P) => P.key === x.key), O = I.top + I.height / 2 + (C.clientY - x.startY), w = Rs(k, x.key, O) ?? x.key;
        a({ key: x.key, overKey: w, deltaY: C.clientY - x.startY, geometry: k });
      }, x.onUp = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        if (!x.activated) {
          u(x);
          return;
        }
        C.preventDefault();
        const S = x.geometry, T = S.find((O) => O.key === x.key), k = T ? Rs(S, x.key, T.top + T.height / 2 + (C.clientY - x.startY)) ?? x.key : x.key, I = x.key;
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
  }), [u]), d = ee((f) => {
    if (!l) return;
    const p = l.geometry.find((b) => b.key === l.key);
    if (!p) return;
    if (f === l.key)
      return {
        transform: `translateY(${Math.round(l.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = Ap(
      l.geometry,
      l.key,
      l.overKey,
      l.deltaY,
      p.height
    ).get(f);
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
const Ip = "a[href], area[href], button, input, select, textarea, [tabindex]";
function Is(n) {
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
  if (e && Is(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(Ip))
      if (Is(r)) {
        r.focus();
        return;
      }
  }
}
function Fo({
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
  const d = N(null), f = N(null), [p, m] = ne(null), g = (k) => {
    d.current = k, typeof o == "function" ? o(k) : o && (o.current = k);
  };
  Qe(() => {
    if (n) return;
    const k = d.current;
    if (!k || (f.current = k.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const I = new ResizeObserver(() => {
      f.current = k.getBoundingClientRect().width;
    });
    return I.observe(k), () => I.disconnect();
  }, [n]), Qe(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const k = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(k);
  }, [n, e]);
  const [b, v] = ne(!1), [x, C] = ne(null), S = N(!1);
  Qe(() => {
    if (n) {
      S.current = !0, v(!1), C(null);
      return;
    }
    if (!S.current || e !== "auto") return;
    S.current = !1, v(!0);
    let k = 0, I = 0;
    return (() => {
      var R;
      const w = (R = d.current) == null ? void 0 : R.firstElementChild, P = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      P > 0 ? (k = requestAnimationFrame(() => C(P)), I = window.setTimeout(() => {
        v(!1), C(null);
      }, At + 30)) : v(!1);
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
        /* @__PURE__ */ h(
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
        /* @__PURE__ */ h(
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
function Dp({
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
  active: f = !1,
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
  "aria-label": O
}) {
  const [w, P] = ne(p), R = N(w);
  R.current = w;
  const _ = N(null), V = N(null), j = N(null), re = rl(), se = Ze(), le = Y(9, 13, se), D = ee((L) => {
    R.current !== L && (R.current = L, P(L), m == null || m(L));
  }, [m]), $ = ee((L = !1) => {
    var Te;
    D(!1), (Te = V.current) == null || Te.blur(), L && requestAnimationFrame(() => {
      var pe;
      return (pe = j.current) == null ? void 0 : pe.focus();
    });
  }, [D]), K = ee(() => {
    const L = V.current;
    if (!L) return;
    L.focus({ preventScroll: !0 });
    const Te = L.value.length;
    L.setSelectionRange(Te, Te);
  }, []), he = ee(() => {
    R.current || xc(() => D(!0)), K();
  }, [D, K]);
  fe(() => {
    p && !R.current && D(!0);
  }, [p, D]), Qe(() => {
    p && w && K();
  }, [p, w, K]), fe(() => {
    var pe;
    if (!w) return;
    const L = ((pe = _.current) == null ? void 0 : pe.ownerDocument) ?? document, Te = (De) => {
      var Pe;
      const Fe = De.target;
      Fe && ((Pe = _.current) != null && Pe.contains(Fe) || (k && (S == null || S()), $()));
    };
    return L.addEventListener("pointerdown", Te, !0), () => L.removeEventListener("pointerdown", Te, !0);
  }, [w, $, k, S]);
  const E = ee((L) => {
    var pe;
    if (!w) return;
    const Te = L.relatedTarget;
    Te && ((pe = _.current) != null && pe.contains(Te)) || (k && (S == null || S()), $());
  }, [w, $, k, S]), G = ee((L) => {
    if (L.key === "Enter") {
      if (L.preventDefault(), ln(L)) return;
      C == null || C(n), $(!0);
      return;
    }
    L.key === "Escape" && (L.preventDefault(), L.stopPropagation(), T ? S == null || S() : e(""), $(!0));
  }, [e, $, T, S, C, n]), z = r === void 0 ? /* @__PURE__ */ h(Ar, { className: "w-3.5 h-3.5" }) : r, ie = v === void 0 ? z : v, Q = 8 + (((b == null ? void 0 : b.length) || 0) + (x && n ? 1 : 0)) * (re.box + 2), ce = (L) => /* @__PURE__ */ h(
    "span",
    {
      style: { width: re.icon, height: re.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: L
    }
  );
  return /* @__PURE__ */ h(
    Fo,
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
      trigger: /* @__PURE__ */ h(
        Ue,
        {
          ref: j,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: z,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: f,
          keepLabelOnActive: !0,
          onClick: he,
          className: `${a ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": O || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ M(ot, { children: [
        ie && /* @__PURE__ */ h(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: le, width: re.icon, height: re.icon },
            children: ce(ie)
          }
        ),
        /* @__PURE__ */ h(
          "input",
          {
            ref: V,
            value: n,
            onChange: (L) => e(L.target.value),
            onKeyDown: G,
            placeholder: i,
            "aria-label": O || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: ie ? le + re.icon + 6 : 10, paddingRight: Q },
            className: `${Fn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ M("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          b == null ? void 0 : b.map((L) => /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              "aria-label": L.label,
              title: L.label,
              tabIndex: w ? 0 : -1,
              onMouseDown: (Te) => Te.preventDefault(),
              onClick: () => {
                L.onClick(n, { close: () => $(!0) }), L.keepOpen || $(!0);
              },
              style: { width: re.box, height: re.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": L.key,
              children: ce(L.icon)
            },
            L.key
          )),
          x && n && /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: w ? 0 : -1,
              onClick: () => {
                var L;
                e(""), (L = V.current) == null || L.focus({ preventScroll: !0 });
              },
              style: { width: re.box, height: re.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ h(jn, { size: re.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function lg({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ h(Ci, { className: "w-3.5 h-3.5" }),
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
  iconWithLabel: f = !0,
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
      icon: /* @__PURE__ */ h(An, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ h(jn, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ h(
    Dp,
    {
      ...p,
      value: u,
      onChange: a,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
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
function $p(n) {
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
  const r = $p(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = zp(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function Lp(n) {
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
        const f = ((c = n.expandedGroups) == null ? void 0 : c.has(d.key)) ?? !1;
        if (n.includeGroupItems)
          for (const p of s)
            p.group === d.key && i.push({ kind: "item", hit: { item: p }, hidden: !f });
        else if (f)
          for (const p of s)
            p.group === d.key && i.push({ kind: "item", hit: { item: p } });
      }
    return i;
  }
  for (const d of l) i.push({ kind: "item", hit: d });
  const u = /* @__PURE__ */ new Set();
  for (const d of t) {
    i.push({ kind: "group", group: d }), u.add(d.key);
    for (const f of a)
      f.item.group === d.key && i.push({ kind: "item", hit: f });
  }
  for (const d of a)
    (!d.item.group || !u.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (n.emptyActionLabels || []).forEach((d, f) => {
    i.push({ kind: "action", label: d, actionIndex: f });
  })), i;
}
function Pp({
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
  onSelectGroup: f,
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
  panelWidth: O,
  panelMinWidth: w,
  keepAllRows: P = !1,
  maxMenuHeight: R = 420,
  theme: _ = "light",
  morph: V = !0,
  emptyTitle: j,
  emptyHint: re,
  renderEmpty: se,
  emptyActions: le,
  leadingActions: D,
  hideLeadingOnEmpty: $ = !1,
  footerActions: K,
  fieldActions: he,
  multiple: E,
  open: G,
  onOpenChange: z,
  hideTrigger: ie = !1,
  anchorRef: U,
  portalTarget: ge,
  renderTrigger: Q,
  renderItem: ce,
  highlightOnOpen: L = !0,
  ref: Te
}) {
  const pe = u !== void 0, De = sr(), [Fe, Pe] = ne(""), ke = pe ? u : Fe, Ee = ee((y) => {
    pe || Pe(y), c == null || c(y);
  }, [pe, c]), W = G !== void 0, [F, Ce] = ne(!1), ue = W ? G : F, Re = ee((y) => {
    W || Ce(y), z == null || z(y);
  }, [W, z]), [Ne, we] = ne(t === "inline"), st = We(() => e.map((y) => y.key).join("\0"), [e]), He = We(() => new Set(st ? st.split("\0") : []), [st]), [je, et] = ne(() => v ? He : /* @__PURE__ */ new Set()), [Rt, q] = ne(!1), [Z, _e] = ne(0), Me = N(!1), yt = N(null), bt = N(null), qe = ee((y, H = "keyboard") => {
    Me.current = H === "pointer", _e(y);
  }, []), tt = N(null), It = N(null), ht = N(null), nt = N(null), Lt = N(null), Ct = N(0), Pt = fo(), Ot = mr(), pt = Br(), B = ko(), te = wu(), ve = Tl(), Oe = rl(), Et = 8 + (((he == null ? void 0 : he.length) || 0) + (ke ? 1 : 0)) * (Oe.box + 2), [vt, en] = ne({ top: 0, left: 0, maxH: 288, ready: !1 }), [Dt, tn] = ne(0);
  fl({
    anchorRef: U ?? tt,
    panelRef: nt,
    open: ue,
    maxHeight: R,
    anchorRectRef: Lt,
    onPosition: (y) => en({ top: y.top, left: y.left, maxH: y.maxH, ready: y.ready })
  }), fe(() => {
    const y = (U == null ? void 0 : U.current) ?? tt.current;
    !ue || !y || tn(y.getBoundingClientRect().width);
  }, [ue, Ne, U]);
  const [Ft, fn] = ne(!1);
  fe(() => {
    ue && fn(!0);
  }, [ue]);
  const xn = Ei({
    visible: ue,
    morph: V,
    anchor: () => {
      var y;
      return ((y = (U == null ? void 0 : U.current) ?? tt.current) == null ? void 0 : y.getBoundingClientRect()) ?? null;
    },
    ref: nt,
    cloneOnUnmount: !0,
    onClosed: () => fn(!1)
  }), wn = (le || []).map(
    (y) => typeof y.label == "function" ? y.label(ke) : y.label
  ), Ke = We(
    () => Lp({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: P ? "" : ke,
      browseGroups: g || v || b,
      browseAll: C,
      expandedGroups: je,
      emptyActionLabels: wn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, ke, P, g, v, b, C, je, wn.join("\0")]
  ), A = We(
    () => (D || []).map((y, H) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(ke) : y.label,
      actionIndex: H,
      source: "leading"
    })),
    [D, ke]
  ), de = We(
    () => (K || []).map((y, H) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(ke) : y.label,
      actionIndex: H,
      source: "footer"
    })),
    [K, ke]
  ), ye = Ke.some((y) => y.kind === "empty"), ze = A.length > 0 && !($ && ye), Se = ze ? A.length : 0, Le = We(
    () => [...ze ? A : [], ...Ke, ...de],
    [ze, A, Ke, de]
  ), Ve = !!f || b && !ke.trim(), Be = We(
    () => Le.map((y, H) => ({ row: y, index: H })).filter((y) => !(y.row.kind === "empty" || y.row.kind === "item" && y.row.hidden || y.row.kind === "group" && !Ve)),
    [Le, Ve]
  ), mt = (b || v) && !ke.trim(), Yt = ue && Z >= 0 && Be.some((y) => y.index === Z) ? `${De}-opt-${Z}` : void 0, Ye = !!E, kn = We(
    () => n.filter((y) => y.checkable !== !1).map((y) => y.id),
    [n]
  ), jt = We(() => ke.trim() ? Qa(n, e, ke).hits.filter((y) => y.item.checkable !== !1).map((y) => y.item.id) : kn, [n, e, ke, kn]), Nt = We(() => new Set(jt), [jt]), Ae = xl({
    mode: (E == null ? void 0 : E.mode) ?? "draft",
    selectedIds: (E == null ? void 0 : E.selectedIds) ?? kl,
    itemIds: kn,
    visibleIds: jt,
    max: E == null ? void 0 : E.max,
    disabledIds: E == null ? void 0 : E.disabledIds,
    indicator: E == null ? void 0 : E.indicator,
    onCommit: E == null ? void 0 : E.onCommit,
    onDraftChange: E == null ? void 0 : E.onDraftChange,
    onToggle: E == null ? void 0 : E.onToggle
  }), Wt = N(Ae.reset);
  Wt.current = Ae.reset;
  const Dn = typeof (E == null ? void 0 : E.commitLabel) == "function" ? E.commitLabel(Ae.count) : (E == null ? void 0 : E.commitLabel) ?? `Select ${Ae.count}`, lt = ee((y = !0) => {
    var H;
    Re(!1), t === "expandable" && ((H = It.current) == null || H.blur(), we(!1), y && requestAnimationFrame(() => {
      Ga(tt.current) && Xa(tt.current, ht.current);
    })), W || Ee(""), qe(0), et(v ? He : /* @__PURE__ */ new Set()), p == null || p();
  }, [t, p, Ee, v, He, W, Re]);
  fe(() => {
    if (ke.trim() || !v) {
      et((y) => y.size ? /* @__PURE__ */ new Set() : y);
      return;
    }
    et((y) => y.size === He.size && [...He].every((H) => y.has(H)) ? y : He);
  }, [ke, v, He]);
  const hn = N(!1), qt = N(!1);
  Qe(() => {
    if (!ue) {
      hn.current = !1, qt.current = !1, q(!1), v || et((me) => me.size ? /* @__PURE__ */ new Set() : me);
      return;
    }
    if (hn.current || !b || ke.trim()) return;
    const y = S ? [S] : [...(E == null ? void 0 : E.selectedIds) ?? []], H = new Set(y), ae = H.size ? e.filter((me) => n.some(($e) => $e.group === me.key && H.has($e.id))).map((me) => me.key) : [];
    if (ae.length === 0) {
      hn.current = !0;
      return;
    }
    const oe = x === "single" ? ae.slice(0, 1) : ae;
    if (!oe.every((me) => je.has(me))) {
      qt.current = !0, q(!0), et(new Set(oe));
      return;
    }
    if (L && S) {
      const me = Le.findIndex(($e) => $e.kind === "item" && $e.hit.item.id === S);
      me >= 0 && qe(me);
    }
    hn.current = !0;
  }, [ue, b, ke, e, n, S, E == null ? void 0 : E.selectedIds, x, je, Le, L, qe, v]);
  const pn = ee((y) => {
    et((H) => {
      const ae = new Set(H);
      return ae.has(y) ? ae.delete(y) : (x === "single" && ae.clear(), ae.add(y)), ae;
    });
  }, [x]), nn = ee(() => {
    var H;
    if (ue) {
      (H = It.current) == null || H.focus();
      return;
    }
    if (Wt.current(), t === "expandable" && !Ne) {
      const ae = tt.current;
      if (ae) {
        const oe = ae.style.transition, me = ae.style.width;
        ae.style.transition = "none", ae.style.width = `${I}px`;
        const $e = ae.getBoundingClientRect();
        Lt.current = { left: $e.left, top: $e.top, width: $e.width, height: $e.height }, ae.style.width = me, ae.offsetWidth, ae.style.transition = oe, window.clearTimeout(Ct.current), Ct.current = window.setTimeout(() => {
          Lt.current = null;
        }, At + 80);
      }
    }
    we(!0), Re(!0);
    const y = S ? Ke.findIndex((ae) => ae.kind === "item" && ae.hit.item.id === S) : -1;
    qe(y >= 0 ? Se + y : L ? Se : -1);
  }, [ue, t, Ne, I, Se, Ke, S, L]);
  fe(() => () => {
    window.clearTimeout(Ct.current), Lt.current = null;
  }, []), fe(() => {
    ue || (yt.current = null), bt.current = null;
  }, [ue, ke]), Qe(() => {
    var y;
    t !== "expandable" || !Ne || !ue || !T || (y = It.current) == null || y.focus({ preventScroll: !0 });
  }, [t, Ne, ue, T]);
  const br = N(lt);
  br.current = lt;
  const vr = ue && !ie && (t === "inline" || Ne);
  fe(() => {
    var oe;
    if (!vr) return;
    const y = ((oe = tt.current) == null ? void 0 : oe.ownerDocument) ?? document, H = y.defaultView;
    if (!H) return;
    const ae = (me) => {
      if (me.key !== "Escape" || me.defaultPrevented) return;
      const $e = me.target, gt = y.activeElement, wt = (Bt) => {
        var xr, wr;
        return !!Bt && (((xr = tt.current) == null ? void 0 : xr.contains(Bt)) || ((wr = nt.current) == null ? void 0 : wr.contains(Bt)));
      };
      !wt(gt) && !wt($e) || (me.preventDefault(), me.stopImmediatePropagation(), br.current());
    };
    return H.addEventListener("keydown", ae, !0), () => H.removeEventListener("keydown", ae, !0);
  }, [vr]), fe(() => {
    var ae;
    if (!ue) return;
    const y = ((ae = tt.current) == null ? void 0 : ae.ownerDocument) ?? Pt;
    if (!y) return;
    const H = (oe) => {
      var $e, gt, wt, Bt;
      const me = (($e = oe.composedPath) == null ? void 0 : $e.call(oe)[0]) ?? oe.target;
      !me || typeof me.nodeType != "number" || (gt = tt.current) != null && gt.contains(me) || (wt = nt.current) != null && wt.contains(me) || (Bt = U == null ? void 0 : U.current) != null && Bt.contains(me) || lt(!1);
    };
    return y.addEventListener("pointerdown", H, !0), () => y.removeEventListener("pointerdown", H, !0);
  }, [ue, lt, Pt, U]);
  const rn = ee((y) => {
    var H;
    if (y.kind === "item" ? yt.current = y.hit.item.id : (y.kind === "group" || y.kind === "action") && (yt.current = null), y.kind === "group") {
      if (Ye) {
        const ae = (H = E == null ? void 0 : E.groupToken) == null ? void 0 : H.call(E, y.group.key);
        if (ae) {
          Ae.canToggle(ae) && Ae.toggle(ae);
          return;
        }
        const oe = n.filter((me) => me.group === y.group.key && me.checkable !== !1 && Nt.has(me.id) && !Ae.isDisabled(me.id)).map((me) => me.id);
        oe.length && Ae.toggleGroup(oe);
        return;
      }
      f ? (f(y.group), m && lt()) : Ve && pn(y.group.key);
      return;
    }
    if (y.kind === "item") {
      if (Ye) {
        if (Ae.canToggle(y.hit.item.id)) {
          const ae = Be.findIndex((me) => me.row === y), oe = (me) => {
            const $e = Be[me];
            return ($e == null ? void 0 : $e.row.kind) === "item" ? $e.row.hit.item.id : null;
          };
          bt.current = ae < 0 ? null : { up: oe(ae - 1), down: oe(ae + 1) }, Ae.toggle(y.hit.item.id), qe(-1, "keyboard");
        }
        return;
      }
      d(y.hit.item), m && lt();
      return;
    }
    if (y.kind === "action") {
      const ae = y.source === "leading" ? D : y.source === "footer" ? K : le, oe = ae == null ? void 0 : ae[y.actionIndex];
      oe && oe.onClick(ke), m && lt();
    }
  }, [lt, m, le, K, Ve, n, D, E, Ye, Be, d, f, ke, Ae, qe, pn, Nt]), J = (y) => {
    if (Be.length === 0) return;
    const H = bt.current, ae = y === 1 ? H == null ? void 0 : H.down : H == null ? void 0 : H.up;
    if (ae != null) {
      const gt = Be.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === ae
      );
      if (gt) {
        bt.current = null, qe(gt.index);
        return;
      }
    }
    let oe = Z;
    if (oe < 0 && yt.current) {
      const gt = Be.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === yt.current
      );
      gt && (oe = gt.index);
    }
    const me = Be.findIndex((gt) => gt.index === oe), $e = me < 0 ? 0 : (me + y + Be.length) % Be.length;
    qe(Be[$e].index);
  };
  js(Te, () => ({
    moveHighlight: J,
    activateHighlighted: () => {
      if (Me.current) return !1;
      const y = Z >= 0 ? Le[Z] : void 0;
      return y ? (rn(y), qe(-1, "keyboard"), !0) : !1;
    },
    close: lt,
    selectAll: () => {
      Ye && Ae.setAll(!0);
    },
    setSelection: (y) => {
      Ae.reset(y);
    }
  }), [Le, Z, rn, lt, Ye, Ae]);
  const xe = (y) => {
    if (Ye && (y.metaKey || y.ctrlKey) && y.key.toLowerCase() === "a") {
      y.preventDefault(), y.stopPropagation(), Ae.setAll(!0);
      return;
    }
    if (y.key === "ArrowDown")
      y.preventDefault(), ue ? J(1) : nn();
    else if (y.key === "ArrowUp")
      y.preventDefault(), J(-1);
    else if ((y.key === "ArrowRight" || y.key === "ArrowLeft") && b && ue && !ke.trim()) {
      const H = Le[Z];
      if ((H == null ? void 0 : H.kind) === "group") {
        const ae = je.has(H.group.key);
        (y.key === "ArrowRight" || ae) && (y.preventDefault(), pn(H.group.key));
      } else if ((H == null ? void 0 : H.kind) === "item" && y.key === "ArrowLeft" && H.hit.item.group) {
        y.preventDefault();
        const ae = H.hit.item.group;
        je.has(ae) && pn(ae);
        const oe = Le.findIndex((me) => me.kind === "group" && me.group.key === ae);
        oe >= 0 && qe(oe);
      }
    } else if (y.key === "Enter") {
      if (y.preventDefault(), ln(y)) return;
      const H = Le[Z] ?? Le[0];
      H && rn(H);
    } else y.key === "Escape" && (y.preventDefault(), lt());
  }, Ie = (y) => {
    t === "expandable" && !Ne || (Ee(y), ue || Re(!0));
  };
  fe(() => {
    if (P) {
      const H = ke.trim().toLowerCase();
      if (!H) {
        const oe = S ? Ke.findIndex((me) => me.kind === "item" && me.hit.item.id === S) : -1;
        qe(oe >= 0 ? Se + oe : -1);
        return;
      }
      const ae = Ke.findIndex((oe) => oe.kind === "item" && oe.hit.item.label.toLowerCase().includes(H));
      qe(ae >= 0 ? Se + ae : -1);
      return;
    }
    if (W) {
      const H = ke.trim().toLowerCase();
      if (!!H && n.some((oe) => oe.id.toLowerCase() === H || oe.label.toLowerCase() === H)) {
        qe(-1);
        return;
      }
      if (!Ye) {
        const oe = Ke.findIndex((me) => me.kind === "item" && me.hit.item.tone !== "create");
        if (oe >= 0) {
          qe(Se + oe);
          return;
        }
      }
    }
    const y = Ke.findIndex((H) => H.kind === "item");
    qe(y >= 0 ? Se + y : Se);
  }, [ke]), fe(() => {
    if (!ue || ke.trim()) return;
    const y = S ? Ke.findIndex((H) => H.kind === "item" && H.hit.item.id === S) : -1;
    qe(y >= 0 ? Se + y : L ? Se : -1);
  }, [ue]), Qe(() => {
    ue && Wt.current();
  }, [ue]);
  const xt = (y) => /* @__PURE__ */ M("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    he == null ? void 0 : he.map((H) => /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        "aria-label": H.label,
        title: H.label,
        tabIndex: Ne ? 0 : -1,
        onMouseDown: (ae) => ae.preventDefault(),
        onClick: () => {
          H.onClick(ke, { close: lt }), H.keepOpen || lt();
        },
        style: { width: Oe.box, height: Oe.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": H.key,
        children: /* @__PURE__ */ h(
          "span",
          {
            style: { width: Oe.icon, height: Oe.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: H.icon
          }
        )
      },
      H.key
    )),
    ke && /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Ne ? 0 : -1,
        onMouseDown: (H) => H.preventDefault(),
        onClick: y,
        style: { width: Oe.box, height: Oe.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ h(jn, { size: Oe.icon })
      }
    )
  ] }), rt = i === void 0 ? /* @__PURE__ */ h(Ar, { className: "w-3.5 h-3.5" }) : i, mn = o === void 0 ? rt : o, $n = mn ? /* @__PURE__ */ h(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Oe.icon, height: Oe.icon },
      children: mn
    }
  ) : null, tc = /* @__PURE__ */ M("div", { className: "relative w-full", children: [
    $n,
    /* @__PURE__ */ h(
      "input",
      {
        ref: It,
        value: ke,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue,
        "aria-controls": `${De}-panel`,
        "aria-activedescendant": Yt,
        "aria-autocomplete": "list",
        onChange: (y) => Ie(y.target.value),
        onFocus: () => {
          g && nn();
        },
        onClick: () => {
          g && nn();
        },
        onKeyDown: xe,
        placeholder: a,
        style: { paddingRight: Et },
        className: `${Fn("sm")} w-full ${$n ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Ee(""), ue || nn();
    })
  ] }), nc = /* @__PURE__ */ M("div", { className: "absolute inset-0", children: [
    $n,
    /* @__PURE__ */ h(
      "input",
      {
        ref: It,
        value: ke,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ue,
        "aria-controls": `${De}-panel`,
        "aria-activedescendant": Yt,
        "aria-autocomplete": "list",
        onChange: (y) => Ie(y.target.value),
        onFocus: () => {
          g && Ne && nn();
        },
        onClick: () => {
          g && Ne && nn();
        },
        onKeyDown: xe,
        placeholder: a,
        tabIndex: Ne ? 0 : -1,
        style: { paddingRight: Et },
        className: `${Fn("sm")} h-full w-full ${$n ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Ee(""), !ue && Ne && nn();
    })
  ] });
  fe(() => {
    if (!ue || Me.current) return;
    const y = nt.current;
    bn(
      y == null ? void 0 : y.querySelector(`[data-search-row="${Z}"]`),
      "nearest",
      (y == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ue, Z]);
  const Pi = N(Ke);
  Pi.current = Ke;
  const Ko = N(S);
  Ko.current = S;
  const Ho = N(E == null ? void 0 : E.selectedIds);
  Ho.current = E == null ? void 0 : E.selectedIds, Qe(() => {
    if (!ue || !qt.current || !Rt) return;
    const y = nt.current;
    if (!y) return;
    const H = S ? [S] : [...(E == null ? void 0 : E.selectedIds) ?? []];
    if (!H.length) {
      qt.current = !1;
      return;
    }
    const ae = new Set(H), oe = Ke.findIndex(($e) => $e.kind === "item" && ae.has($e.hit.item.id));
    if (oe < 0) {
      qt.current = !1;
      return;
    }
    const me = y.querySelector(`[data-search-row="${Se + oe}"]`);
    me && (bn(me, "center", y.querySelector("[data-search-scroller]") ?? null), qt.current = !1);
  }, [ue, je, Ke, S, E == null ? void 0 : E.selectedIds, Rt, Se]), Qe(() => {
    Rt && q(!1);
  }, [Rt]);
  const jo = vl({
    open: ue,
    block: "center",
    ready: vt.ready,
    scroller: () => {
      var y;
      return ((y = nt.current) == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var ae;
      let y = -1;
      const H = Ko.current;
      if (H)
        y = Pi.current.findIndex((oe) => oe.kind === "item" && oe.hit.item.id === H);
      else {
        const oe = Ho.current;
        if (oe && oe.length) {
          const me = new Set(oe);
          y = Pi.current.findIndex(($e) => $e.kind === "item" && me.has($e.hit.item.id));
        }
      }
      return y < 0 ? null : ((ae = nt.current) == null ? void 0 : ae.querySelector(`[data-search-row="${y}"]`)) ?? null;
    }
  }), Oi = (y, H, ae = !1) => {
    const oe = Z === H, me = !Ye && S !== void 0 && y.hit.item.id === S, $e = Ye ? Ae.isSelected(y.hit.item.id) : me, gt = !!y.hit.item.disabled || Ye && !Ae.canToggle(y.hit.item.id), wt = y.hit.item.tone === "create" ? _ === "light" ? { background: oe ? "#d1fae5" : "#ecfdf5", color: oe ? "#065f46" : "#047857" } : { background: oe ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: oe ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        role: "option",
        id: `${De}-opt-${H}`,
        "aria-selected": $e,
        tabIndex: -1,
        "data-search-item": y.hit.item.id,
        "data-search-row": H,
        "data-search-create": y.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Bt) => Bt.preventDefault(),
        onMouseEnter: () => qe(H, "pointer"),
        onClick: () => rn(y),
        style: { ...B, ...ae ? te : null, ...y.hit.item.rowStyle, ...wt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${y.hit.item.rowClassName ?? ""} ${me ? "ui-item-selected" : ""} ${oe ? "ui-item-highlighted" : ""} ${gt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          Ye && y.hit.item.checkable !== !1 && /* @__PURE__ */ h(fi, { checked: $e, disabled: gt, indicator: E == null ? void 0 : E.indicator }),
          ce ? /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: ce(y.hit.item, { checked: $e, disabled: gt }) }) : /* @__PURE__ */ M(ot, { children: [
            y.hit.item.icon && /* @__PURE__ */ h("span", { className: `${pt.icon} shrink-0`, children: y.hit.item.icon }),
            /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: y.hit.item.label }),
            (y.hit.detail || y.hit.item.detail) && /* @__PURE__ */ h("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: y.hit.detail || y.hit.item.detail }),
            me && /* @__PURE__ */ h(An, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${y.hit.item.id}`
    );
  }, rc = (y, H) => {
    var Vo;
    const ae = je.has(y.group.key), oe = b && !ke.trim(), me = Ve, $e = me && Z === H, gt = Ye ? n.filter((ut) => ut.group === y.group.key && Nt.has(ut.id) && ut.checkable !== !1) : [], wt = gt.filter((ut) => !Ae.isDisabled(ut.id)).map((ut) => ut.id), Bt = Ye ? (Vo = E == null ? void 0 : E.groupToken) == null ? void 0 : Vo.call(E, y.group.key) : void 0, xr = !!Bt && Ae.isSelected(Bt), wr = xr ? "all" : wt.length > 0 ? Ae.groupState(wt) : "none", oc = xr ? gt.length : gt.reduce((ut, sc) => ut + (Ae.isSelected(sc.id) ? 1 : 0), 0), Wo = Ye && /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${y.group.label}`,
        onMouseDown: (ut) => ut.preventDefault(),
        onClick: (ut) => {
          ut.stopPropagation(), Bt ? Ae.toggle(Bt) : wt.length && Ae.toggleGroup(wt);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Bt || wt.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ h(
          fi,
          {
            checked: wr === "all",
            indeterminate: wr === "some",
            disabled: !Bt && wt.length === 0,
            indicator: E == null ? void 0 : E.indicator
          }
        )
      }
    ), qo = Ye ? /* @__PURE__ */ M("span", { className: `shrink-0 tabular-nums text-[10px] ${me ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      oc,
      "/",
      gt.length
    ] }) : y.group.count !== void 0 && /* @__PURE__ */ h("span", { className: `shrink-0 tabular-nums ${me ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: y.group.count });
    return me ? /* @__PURE__ */ M(
      "div",
      {
        role: "option",
        id: `${De}-opt-${H}`,
        "aria-selected": !1,
        "aria-expanded": oe ? ae : void 0,
        "data-search-group": y.group.key,
        onMouseDown: (ut) => ut.preventDefault(),
        onMouseEnter: () => qe(H, "pointer"),
        onClick: () => {
          oe && pn(y.group.key);
        },
        style: B,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${pt.itemDefault} ${$e ? "ui-item-highlighted" : ""}`,
        children: [
          Wo,
          /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (ut) => ut.preventDefault(),
              onClick: (ut) => {
                ut.stopPropagation(), rn(y);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                y.group.icon && /* @__PURE__ */ h("span", { className: `${pt.icon} shrink-0`, children: y.group.icon }),
                /* @__PURE__ */ h("span", { className: "truncate", children: y.group.label })
              ]
            }
          ),
          /* @__PURE__ */ h("span", { className: "min-w-0 flex-1" }),
          qo,
          oe && /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${ae ? "Collapse" : "Expand"} ${y.group.label}`,
              "aria-expanded": ae,
              onMouseDown: (ut) => ut.preventDefault(),
              onClick: (ut) => {
                ut.stopPropagation(), pn(y.group.key);
              },
              style: { width: Oe.box, height: Oe.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ h(
                cn,
                {
                  size: Oe.icon,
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
        "data-search-row": H,
        style: ve,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Wo,
          y.group.icon && /* @__PURE__ */ h("span", { className: `${pt.icon} shrink-0`, children: y.group.icon }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: y.group.label }),
          qo
        ]
      },
      `group:${y.group.key}`
    );
  }, Fi = (y, H) => {
    var me;
    const ae = Z === H, oe = y.source === "leading" ? D : y.source === "footer" ? K : le;
    return /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        role: "option",
        id: `${De}-opt-${H}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": y.source || "empty",
        "data-search-row": H,
        onMouseDown: ($e) => $e.preventDefault(),
        onMouseEnter: () => qe(H, "pointer"),
        onClick: () => rn(y),
        style: B,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${ae ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ h("span", { className: `${pt.icon} shrink-0`, children: ((me = oe == null ? void 0 : oe[y.actionIndex]) == null ? void 0 : me.icon) || /* @__PURE__ */ h(Ci, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: y.label })
        ]
      },
      `${y.source || "empty"}:${y.actionIndex}`
    );
  }, ic = () => /* @__PURE__ */ h("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: se ? se({ query: ke, close: lt }) : /* @__PURE__ */ M(ot, { children: [
    /* @__PURE__ */ h("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ h(Ar, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ h("div", { className: "text-xs font-medium text-zinc-500", children: j || `No matches for “${ke.trim()}”` }),
    /* @__PURE__ */ h("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: re || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), jr = [];
  for (let y = 0; y < Ke.length; y++) {
    const H = Ke[y];
    if (H.kind === "group") {
      const ae = [];
      let oe = y + 1;
      for (; oe < Ke.length && Ke[oe].kind === "item" && Ke[oe].hit.item.group === H.group.key; )
        ae.push({ row: Ke[oe], index: oe }), oe++;
      jr.push({ group: H, index: y, items: ae }), y = oe - 1;
    } else H.kind === "item" ? jr.push({ row: H, index: y }) : jr.push({ row: H, index: y });
  }
  const Bi = ue || Ft ? Ni(
    /* @__PURE__ */ M(
      "div",
      {
        ref: xn,
        id: `${De}-panel`,
        "data-search-panel": !0,
        "data-theme": _,
        role: "listbox",
        "aria-label": a,
        "aria-multiselectable": Ye ? !0 : void 0,
        onPointerEnter: jo.engage,
        onPointerDown: (y) => {
          y.stopPropagation(), jo.engage();
        },
        onMouseDown: (y) => y.stopPropagation(),
        onClick: (y) => y.stopPropagation(),
        onPointerLeave: () => {
          Me.current && qe(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: vt.left,
          top: vt.top,
          width: O ?? (t === "expandable" ? I : Dt || void 0),
          minWidth: w,
          maxHeight: vt.maxH,
          visibility: vt.ready ? "visible" : "hidden"
        },
        children: [
          ze && /* @__PURE__ */ M("div", { className: "shrink-0 pb-1", children: [
            A.map((y, H) => Fi(y, H)),
            Ke.length > 0 && /* @__PURE__ */ h("div", { className: pt.separator })
          ] }),
          /* @__PURE__ */ M("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            Ke.length === 0 && /* @__PURE__ */ h("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: se ? se({ query: ke, close: lt }) : /* @__PURE__ */ h(ot, { children: "Type to search…" }) }),
            jr.map((y) => {
              if (y.group) {
                const oe = je.has(y.group.group.key), me = y.items || [];
                return /* @__PURE__ */ M(it.Fragment, { children: [
                  rc(y.group, Se + y.index),
                  mt && /* @__PURE__ */ h(
                    "div",
                    {
                      "data-search-group-items": y.group.group.key,
                      "aria-hidden": !oe,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: oe ? "1fr" : "0fr",
                        opacity: oe ? 1 : 0,
                        transition: Rt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ h("div", { className: "overflow-hidden flex flex-col", children: me.map(($e) => Oi($e.row, Se + $e.index, !0)) })
                    }
                  ),
                  !mt && me.map(($e) => Oi($e.row, Se + $e.index, !0))
                ] }, `group:${y.group.group.key}`);
              }
              const H = y.row, ae = Se + y.index;
              return H.kind === "empty" ? ic() : H.kind === "action" ? Fi(H, ae) : H.kind === "item" ? Oi(H, ae) : null;
            })
          ] }),
          de.length > 0 && /* @__PURE__ */ M("div", { className: "shrink-0", children: [
            /* @__PURE__ */ h("div", { className: pt.separator }),
            de.map((y, H) => Fi(y, Se + Ke.length + H))
          ] }),
          Ye && (E == null ? void 0 : E.footer) !== !1 && /* @__PURE__ */ h(
            Nl,
            {
              count: Ae.count,
              max: E == null ? void 0 : E.max,
              hiddenCount: (E == null ? void 0 : E.hiddenNote) === !1 ? 0 : Ae.hiddenCount,
              clear: (E == null ? void 0 : E.clear) !== !1,
              theme: _,
              onClear: Ae.clear,
              hero: (E == null ? void 0 : E.mode) === "live" ? void 0 : {
                label: Dn,
                onClick: () => {
                  Ae.commit(), lt();
                },
                disabled: Ae.count === 0
              }
            }
          )
        ]
      }
    ),
    ge ?? Ot ?? (Pt == null ? void 0 : Pt.body) ?? document.body
  ) : null;
  return ie ? /* @__PURE__ */ M(ot, { children: [
    /* @__PURE__ */ h("div", { ref: tt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Bi
  ] }) : t === "inline" ? /* @__PURE__ */ M("div", { ref: tt, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    tc,
    Bi
  ] }) : /* @__PURE__ */ h(
    Fo,
    {
      expanded: Ne,
      collapsedWidth: k,
      expandedWidth: I,
      rootRef: tt,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: Q ? Q({ open: ue, expanded: Ne, toggle: nn }) : /* @__PURE__ */ h(
        Ue,
        {
          ref: ht,
          type: "button",
          variant: s,
          size: "minimal",
          theme: _ === "dark" ? "dark" : "light",
          icon: rt,
          onClick: nn,
          className: `w-full justify-start ${Ne ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Ne ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ M(ot, { children: [
        nc,
        Bi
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
function Op(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function Fp(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function ki(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => Mn(l, t) === r);
  if (i) return Mn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? Mn(s, t) : r;
}
function Ds(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Op(n)) {
    const s = ki(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function Bp(n, e, t, r, i) {
  if (i) return Ds(n, e, t);
  const o = new Set(e.map((l) => Mn(l, t))), s = Ds(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function _p(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = ki(l, e, t);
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
function Hp(n, e, t = "id") {
  const r = new Set(e.map((i) => Mn(i, t)));
  return n.filter((i) => !r.has(i));
}
function $s(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Za(o, e, t)).join(", ");
}
const jp = () => {
};
function ag({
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
  badge: f,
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
  allowFreeText: O = !0,
  theme: w,
  className: P = "",
  style: R,
  panelWidth: _,
  panelMinWidth: V,
  initialQuery: j,
  keepAllRows: re = !1,
  maxMenuHeight: se,
  portalTarget: le,
  autoGrow: D = !1,
  skipComma: $ = !1,
  collapsedWidth: K = 140,
  expandedWidth: he = 280,
  createLabel: E,
  onCreateItem: G,
  onExit: z,
  onEscape: ie,
  onTabExit: U,
  loadItems: ge,
  emptyTitle: Q,
  emptyHint: ce,
  sortItems: L,
  max: Te,
  disabledIds: pe,
  indicator: De,
  browse: Fe,
  groupToken: Pe
}) {
  const ke = _t(), Ee = w ?? (ke == null ? void 0 : ke.mode) ?? "light", W = Ze(), F = ee((J) => Mn(J, i), [i]), Ce = We(() => t.map(F), [t, F]), ue = We(() => new Map(t.map((J) => [F(J), J])), [t, F]), Re = ee((J) => Za(J, t, i), [t, i]), Ne = We(() => new Set([...m ?? []].map((J) => J.toLowerCase())), [m]), [we, st] = ne(!1), [He, je] = ne(""), [et, Rt] = ne(() => {
    const J = j ?? "";
    return I ? J.toUpperCase() : J;
  }), [q, Z] = ne(et), [_e, Me] = ne(() => [...n]), [yt, bt] = ne(null), [qe, tt] = ne(!1), It = N(null), ht = N(null), nt = N(null), Lt = N(null), Ct = N(null), Pt = N(n.join("\0")), Ot = N(!1), pt = N(/* @__PURE__ */ new Set()), B = N(!1), te = N(!1), ve = N(!1), Oe = N(!1), dt = N(0), Et = N(""), vt = N([...n]), en = n.join("\0"), Dt = We(
    () => $s(n, t, i, l, a),
    [n, t, i, l, a]
  ), tn = ee((J) => {
    if (u) return u([...J], t);
    if (o === "single") return J[0] ? Re(J[0]) : "";
    const xe = J.map(Re).join(", ");
    return $ ? xe : J.length ? `${xe}, ` : "";
  }, [u, t, o, Re, $]);
  fe(() => {
    we || (Me([...n]), vt.current = [...n], Pt.current = en);
  }, [en, we]);
  const Ft = ee(() => {
    if (we || v || C) return;
    Ot.current = !1, B.current = !0;
    const J = tn(n);
    Et.current = J, vt.current = [...n], Me([...n]), je(J), Z(et), Rt(""), st(!0);
  }, [we, v, C, n, tn, et]);
  Qe(() => {
    if (!we) return;
    const J = It.current ?? ht.current;
    J && (J.focus(), (J instanceof HTMLInputElement || J instanceof HTMLTextAreaElement) && (o === "single" && k ? J.setSelectionRange(0, J.value.length) : J.setSelectionRange(J.value.length, J.value.length)));
  }, [we]), Qe(() => {
    if (!Oe.current) return;
    Oe.current = !1;
    const J = It.current;
    J && (J.focus(), J.setSelectionRange(J.value.length, J.value.length));
  }, [He]), Qe(() => {
    if (we) {
      ve.current = !1;
      return;
    }
    ve.current && (ve.current = !1, s === "morph" && Ga(nt.current) && Xa(nt.current, ht.current));
  }, [we, s]), fe(() => {
    (T || S) && Ft();
  }, []);
  const fn = o === "single" ? q : Fp(He), xn = ge ? yt ?? [] : t, wn = We(
    () => L ? L(xn, _e) : xn,
    [xn, L, _e]
  ), Ke = fn.trim(), A = !!G && O && !qe && !!Ke && !Kp(Ke, xn, i);
  fe(() => {
    if (!ge || !we) return;
    const J = fn.trim();
    if (!J) {
      bt(null), tt(!1);
      return;
    }
    tt(!0);
    const xe = ++dt.current, Ie = setTimeout(() => {
      ge(J).then((xt) => {
        dt.current === xe && (bt(xt), tt(!1));
      }).catch(() => {
        dt.current === xe && (bt([]), tt(!1));
      });
    }, 400);
    return () => clearTimeout(Ie);
  }, [ge, we, fn]);
  const de = We(() => {
    const J = wn.filter((xe) => !xe.hidden).map((xe) => ({
      id: F(xe),
      label: xe.label,
      group: xe.group,
      detail: xe.detail,
      icon: xe.icon,
      disabled: !!xe.disabled || !!(pe != null && pe.includes(F(xe))),
      fields: xe.fields,
      keywords: xe.keywords,
      rowClassName: xe.rowClassName,
      rowStyle: xe.rowStyle
    }));
    return A && J.unshift({
      id: Ke,
      label: E ? E(Ke) : `Add “${Ke}”…`,
      keywords: Ke,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), J;
  }, [wn, F, pe, A, Ke, E]), ye = ee((J) => {
    const xe = J.join("\0");
    if (xe !== Pt.current) {
      if (Pn(J, n)) {
        Pt.current = xe;
        return;
      }
      if (Pt.current = xe, e(J), G)
        for (const Ie of Hp(J, t, i))
          pt.current.has(Ie) || (pt.current.add(Ie), G(Ie));
    }
  }, [n, e, G, t, i]), ze = ee((J, xe) => {
    !xe || !G || !O || t.some((Ie) => F(Ie) === J) || pt.current.has(J) || (pt.current.add(J), G(J));
  }, [G, O, t, F]), Se = ee((J = !0, xe = !1) => {
    if (!B.current || (xe && s === "morph" && (ve.current = !0), B.current = !1, v || C)) return;
    if (Ot.current) {
      Ot.current = !1;
      return;
    }
    const Ie = Et.current, xt = new Set(Ce), rt = o === "single" ? (() => {
      const mn = Ie.trim();
      if (!mn) return O ? [] : n;
      const $n = ki(mn, t, i);
      return !O && !xt.has($n) ? n : [$n];
    })() : Jt(
      Bp(Ie, t, i, n, O),
      Ce
    );
    vt.current = rt, Me(rt), Z(""), st(!1), ye(rt), J && !te.current && (z == null || z());
  }, [v, C, o, t, i, Ce, O, n, ye, z, s]), Le = ee((J) => {
    st(J), J || Se();
  }, [Se]), Ve = ee(() => {
    s === "morph" && we && (ve.current = !0), Ot.current = !0, B.current = !1;
    const J = tn(n);
    Et.current = J, vt.current = [...n], Me([...n]), je(J), Z(""), st(!1), ie == null || ie();
  }, [n, tn, ie, s, we]);
  fe(() => {
    var xt;
    if (!we) return;
    const xe = (((xt = nt.current) == null ? void 0 : xt.ownerDocument) ?? document).defaultView;
    if (!xe) return;
    const Ie = (rt) => {
      rt.key === "Escape" && (rt.preventDefault(), rt.stopImmediatePropagation(), Ve());
    };
    return xe.addEventListener("keydown", Ie, !0), () => xe.removeEventListener("keydown", Ie, !0);
  }, [we, Ve]);
  const Be = ee((J) => {
    const xe = Jt(J, Ce), Ie = tn(xe);
    vt.current = xe, Et.current = Ie, Me(xe), Oe.current = !0, je(Ie);
  }, [Ce, tn]), mt = ee((J) => {
    const xe = J.id;
    s === "morph" && (ve.current = !0), B.current = !1;
    const Ie = Re(xe);
    vt.current = [xe], Et.current = Ie, Me([xe]), je(Ie), Z(""), st(!1), ye([xe]), te.current || z == null || z();
  }, [Re, ye, z, s]), Yt = (J) => {
    var xe, Ie, xt, rt;
    if (J.key === "Escape") {
      J.preventDefault(), Ve();
      return;
    }
    if (J.key === "Tab") {
      if (U) {
        if (J.preventDefault(), o === "single" && we) {
          te.current = !0;
          const mn = (xe = Ct.current) == null ? void 0 : xe.activateHighlighted();
          if (te.current = !1, mn) {
            U(It.current ?? void 0);
            return;
          }
        }
        we && Se(!1, !0), U(It.current ?? void 0);
        return;
      }
      if (o === "single" && we) {
        te.current = !0;
        const mn = (Ie = Ct.current) == null ? void 0 : Ie.activateHighlighted();
        if (te.current = !1, mn) {
          z == null || z();
          return;
        }
      }
      we && Se(!1, !0), z == null || z();
      return;
    }
    if (J.key === "ArrowDown" || J.key === "ArrowUp") {
      if (J.preventDefault(), !we) {
        Ft();
        return;
      }
      (xt = Ct.current) == null || xt.moveHighlight(J.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (J.key === "Enter") {
      if (J.preventDefault(), J.stopPropagation(), ln(J) || we && ((rt = Ct.current) != null && rt.activateHighlighted())) return;
      Se(!0, !0);
      return;
    }
  }, Ye = (J) => {
    var Ie;
    const xe = I ? J.target.value.toUpperCase() : J.target.value;
    if (Et.current = xe, je(xe), o === "single" && Z(xe), we || (B.current = !0, Ot.current = !1, st(!0)), o === "multiple") {
      const xt = Jt(_p(xe, t, i), Ce);
      vt.current = xt, Me(xt), (Ie = Ct.current) == null || Ie.setSelection(xt);
    }
  }, kn = () => {
    if (B.current) {
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      Se();
    }
  }, jt = ee((J, xe) => {
    const Ie = ue.get(J.id);
    if (!Ie)
      return /* @__PURE__ */ M(ot, { children: [
        /* @__PURE__ */ h(Ci, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: J.label })
      ] });
    const xt = !!m && (i === "label" ? Ne.has(Ie.label.toLowerCase()) : m.has(F(Ie))), rt = (f == null ? void 0 : f(Ie)) ?? Ie.badge ?? null;
    return /* @__PURE__ */ M(ot, { children: [
      d ? d(Ie, xe.checked) : /* @__PURE__ */ M(ot, { children: [
        Ie.icon && /* @__PURE__ */ h("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Ie.icon }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: Ie.label }),
        rt && /* @__PURE__ */ h("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: rt }),
        p == null ? void 0 : p(Ie)
      ] }),
      xt && /* @__PURE__ */ h("span", { className: "shrink-0 inline-flex", title: g, "aria-label": g, children: /* @__PURE__ */ h(pc, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ue, m, Ne, i, F, f, d, p, g]), Nt = /* @__PURE__ */ h(
    Pp,
    {
      ref: Ct,
      mode: "inline",
      hideTrigger: !0,
      open: we,
      onOpenChange: Le,
      anchorRef: s === "morph" ? Lt : nt,
      items: de,
      groups: r,
      query: fn,
      onSelect: mt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && _e[0] !== void 0 ? ki(_e[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: _e,
        mode: "live",
        onDraftChange: Be,
        onToggle: ze,
        onCommit: jp,
        max: Te,
        disabledIds: pe,
        indicator: De,
        groupToken: Pe
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Fe ?? "open") === "open",
      expandableGroups: r.length > 0 && Fe === "accordion",
      groupExpandMode: "single",
      renderItem: jt,
      emptyTitle: qe ? "Searching…" : Q,
      emptyHint: qe ? "Fetching matching records." : ce,
      theme: Ee,
      panelWidth: _,
      panelMinWidth: V,
      keepAllRows: re,
      maxMenuHeight: se,
      portalTarget: le
    }
  ), Ae = s === "chip", Wt = s === "wrap", Dn = !Ae && !Wt && D, lt = !we && !Dt, hn = we ? He : Dt, qt = {
    ref: It,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: we ? He : Ae ? n.join(", ") : Dt,
    disabled: C,
    readOnly: x,
    placeholder: "",
    onFocus: Ft,
    onClick: Ft,
    onChange: Ye,
    onBlur: kn,
    onKeyDown: Yt,
    autoComplete: "off",
    spellCheck: !1
  }, pn = Y(5, 7, W), nn = Y(9, 12, W), br = Y(12, 14, W);
  if (s === "button") {
    const J = (rt) => Yt(rt), xe = we ? _e : n, Ie = $s(xe, t, i, l, a), xt = !Ie;
    return /* @__PURE__ */ M(
      "div",
      {
        ref: nt,
        "data-picker-field": !0,
        className: `relative ${P}`,
        style: R,
        onMouseDown: (rt) => rt.stopPropagation(),
        onContextMenu: (rt) => {
          rt.preventDefault(), rt.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...xe], items: t, display: Ie, open: we, toggle: Ft }) }) : /* @__PURE__ */ M(
            Ue,
            {
              ref: ht,
              variant: "outline",
              theme: Ee === "dark" ? "dark" : "light",
              disabled: C,
              onClick: v ? void 0 : () => we ? Se() : Ft(),
              onKeyDown: J,
              "data-state": we ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": we,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && xe.length > 0 ? /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: xe.map((rt) => /* @__PURE__ */ h(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Re(rt)
                  },
                  rt
                )) }) : /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate text-left ${xt ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Ie || b }),
                /* @__PURE__ */ h(cn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Nt
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ h(
      Fo,
      {
        expanded: we,
        collapsedWidth: K,
        expandedWidth: he,
        rootRef: nt,
        "data-picker-field": !0,
        className: P,
        style: R,
        trigger: c ? c({ values: [...n], items: t, display: Dt, open: we, toggle: Ft }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              disabled: C,
              tabIndex: we ? -1 : 0,
              onClick: Ft,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${pn}px ${nn}px`, fontSize: br },
              children: [
                /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate ${lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Dt || b }),
                /* @__PURE__ */ h(cn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ M("div", { ref: Lt, className: "relative h-full", children: [
          /* @__PURE__ */ h(
            "input",
            {
              ...qt,
              tabIndex: we ? 0 : -1,
              className: `${Fn("sm")} h-full w-full`
            }
          ),
          Nt
        ] })
      }
    );
  const vr = Ae ? Y(5, 7, W) : 0, rn = Ae ? Y(9, 12, W) : 0;
  return v ? /* @__PURE__ */ h(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${Ae ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${P}`,
      style: Ae ? { padding: `${vr}px ${rn}px`, fontSize: Y(12, 14, W), ...R } : R,
      children: /* @__PURE__ */ h(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Dt,
          className: Ae ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ M(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${Ae ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : Dn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${P}`,
      style: Ae ? { padding: `${vr}px ${rn}px`, fontSize: br, ...R } : R,
      onMouseDown: (J) => J.stopPropagation(),
      onContextMenu: (J) => {
        J.preventDefault(), J.stopPropagation();
      },
      onAuxClick: Ft,
      children: [
        Ae && c ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: Dt, open: we, toggle: Ft }) }) : l === "chips" && !we ? /* @__PURE__ */ M("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((J) => /* @__PURE__ */ h(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: Re(J)
            },
            J
          )),
          n.length === 0 && /* @__PURE__ */ h("span", { className: "italic text-[color:var(--ui-text-muted)]", children: b })
        ] }) : /* @__PURE__ */ h(
          "span",
          {
            className: `pointer-events-none text-left ${Ae ? "min-w-0 flex-1 truncate" : Wt ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: hn || b
          }
        ),
        Wt ? /* @__PURE__ */ h(
          "textarea",
          {
            ...qt,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ h(
          "input",
          {
            ...qt,
            className: Dn ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: Dn ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : Ae ? { caretColor: "#2563eb", color: "transparent", paddingLeft: rn, paddingRight: rn + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        Ae && /* @__PURE__ */ h(cn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Nt
      ]
    }
  );
}
const Xt = "all", hr = "All columns", Bo = 1, Wp = "glide-column-view:v1";
function _o(n) {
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
function Si(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function zs(n) {
  const e = _o(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function Qt(n, e, t) {
  const r = _o(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), l = r.filter((w) => w.locked).map((w) => w.key), a = new Set(l), u = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? zs(r), d = (w, P, R, _, V) => {
    const j = o.filter(($) => !a.has($)), re = j.filter(($) => _.includes($) && u.has($)), se = j.filter(($) => !re.includes($)), le = [...l, ...re, ...se], D = [...le];
    return Ls(
      r,
      i,
      l,
      u,
      D,
      le,
      re,
      { mode: w, order: [], visible: null, frozen: re, ...V ? { widths: V } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const w = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((R) => typeof R == "string") : [], P = pr(c == null ? void 0 : c.widths);
    return d("all", [], null, w, P);
  }
  const f = Array.isArray(c.order) ? c.order.filter((w) => typeof w == "string") : [], p = Array.isArray(c.visible) ? c.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(c.frozen) ? c.frozen.filter((w) => typeof w == "string") : [], g = pr(c.widths), b = /* @__PURE__ */ new Set([...f, ...p]), v = [], x = /* @__PURE__ */ new Set();
  for (const w of f)
    s.has(w) && !x.has(w) && (v.push(w), x.add(w));
  for (const w of p)
    s.has(w) && !x.has(w) && (v.push(w), x.add(w));
  for (const w of o)
    x.has(w) || (v.push(w), x.add(w), b.has(w) || b.add(w));
  const C = /* @__PURE__ */ new Set();
  for (const w of p) s.has(w) && C.add(w);
  for (const w of l) C.add(w);
  if (C.size === 0)
    return Qt(r, zs(r));
  const S = /* @__PURE__ */ new Set();
  for (const w of m)
    u.has(w) && C.has(w) && S.add(w);
  const T = qp(v, l, C, S, u), k = T.filter((w) => C.has(w)), I = T.filter((w) => S.has(w) && C.has(w) && !a.has(w)), O = T;
  return Ls(
    r,
    i,
    l,
    u,
    k,
    O,
    I,
    {
      mode: "custom",
      order: O,
      visible: k,
      frozen: I,
      ...g ? { widths: g } : {}
    }
  );
}
function qp(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), a = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !a.has(d) && (l.push(d), a.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), c = n.filter((d) => !u.has(d));
  return [...o, ...l, ...c];
}
function Ls(n, e, t, r, i, o, s, l) {
  const a = new Set(i), u = new Set(s), c = new Set(t), d = o.map((v, x) => {
    const C = e.get(v);
    return C ? {
      spec: C,
      visible: a.has(v),
      frozen: u.has(v) && !c.has(v),
      orderIndex: x
    } : null;
  }).filter((v) => v != null), f = d.filter((v) => v.visible), p = d.filter((v) => !v.visible), m = t.filter((v) => a.has(v)), g = s.filter((v) => a.has(v)), b = [...m, ...g];
  return {
    specs: n,
    ordered: d,
    visible: f,
    visibleKeys: f.map((v) => v.spec.key),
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
function cg(n, e) {
  const t = pr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function Hr(n, e, t, r, i) {
  return Qt(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function Li(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function ug(n, e, t, r) {
  const i = Qt(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const l = new Set(i.visibleKeys);
  s ? l.add(t) : l.delete(t);
  const a = Li(i), u = a.filter((c) => l.has(c));
  return Hr(e, a, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function dg(n, e, t) {
  const r = Qt(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = Li(r), a = l.filter((u) => o.has(u));
  return Hr(e, l, a, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Vp(n, e) {
  const t = Qt(e, n);
  return Qt(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Yp(n, e, t, r) {
  const i = Qt(e, n);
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
  const f = Li(i), p = new Set(i.visibleKeys);
  let m = 0;
  const g = f.map((b) => p.has(b) ? d[m++] : b);
  return Hr(e, g, d, i.frozenKeys, n == null ? void 0 : n.widths);
}
function fg(n, e, t, r) {
  const i = Qt(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o || !o.visible || o.spec.locked) return n ?? i.layout;
  const s = new Set(i.frozenKeys), l = i.visibleKeys.filter((c) => !i.lockedKeys.includes(c) && s.has(c) === s.has(t)), a = l.indexOf(t), u = a + r;
  return a < 0 || u < 0 || u >= l.length ? n ?? i.layout : Yp(n, e, t, l[u]);
}
function hg(n, e, t, r) {
  const i = Qt(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = Li(i);
  return Hr(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function pg(n, e) {
  const t = Qt(e, n), r = _o(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Hr(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Up() {
  return {
    id: Xt,
    name: hr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Jp(n) {
  return [Up(), ...n.presets.map((e) => ({ ...e, layout: Si(e.layout) }))];
}
function ec(n) {
  return Jp({ presets: [...n] });
}
let Ps = 0;
function Gp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Ps += 1, t = `preset-${Date.now().toString(36)}-${Ps.toString(36)}`;
  while (e.has(t));
  return t;
}
function Os(n, e, t = {}) {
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
function mg(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === hr.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((c) => c.name.trim().toLowerCase() === o), a = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== Xt && !n.presets.some((c) => c.id === r) ? r : Gp(n)),
    name: i,
    layout: Si(t)
  }, u = s ? n.presets.map((c) => c.id === s.id ? a : c) : [...n.presets, a];
  return { store: { ...n, presets: u }, preset: a };
}
function gg(n, e, t) {
  const r = t.trim();
  if (!r || e === Xt || r.toLowerCase() === hr.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function yg(n, e) {
  return e === Xt || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function bg(n, e, t) {
  if (e === Xt) {
    const o = Vp(n.layout, t);
    return { ...n, layout: Fs(o), activePresetId: Xt };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = Qt(t, r.layout).layout;
  return { ...n, layout: Fs(i), activePresetId: e };
}
function Fs(n) {
  const { widths: e, ...t } = n;
  return t;
}
function Xp(n) {
  if (!n || n.builtin) return;
  const e = pr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function Qp(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function Bs(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function vg(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return Xt;
  const o = Bs(i), s = pr(r);
  for (const l of e) {
    if (l.builtin || l.id === Xt) continue;
    const a = Qt(t, l.layout).layout;
    if (a.mode === "custom" && Bs(a) === o && Qp(Xp(l), s))
      return l.id;
  }
  return null;
}
function Zp(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function em(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const ao = () => ({
  version: Bo,
  layout: null,
  activePresetId: null,
  presets: []
});
function xg() {
  return ao();
}
function _s(n) {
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
function wg(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return ao();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return ao();
  const t = e, r = _s(t.layout), i = [], o = /* @__PURE__ */ new Set([Xt]);
  if (Array.isArray(t.presets))
    for (const a of t.presets) {
      if (!a || typeof a != "object") continue;
      const u = a;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === hr.toLowerCase()) continue;
      const c = _s(u.layout);
      c && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: c }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === Xt || i.some((a) => a.id === s)) ? s : null;
  return { version: Bo, layout: r, activePresetId: l, presets: i };
}
function kg(n) {
  const e = {
    version: Bo,
    layout: n.layout ? Si(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Si(t.layout) }))
  };
  return JSON.stringify(e);
}
function Sg(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${Wp}:${t}:${r}:${i}`;
}
function Cg(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), o = Math.min(r, i), s = Math.max(r, i), l = new Set(e.slice(o, s + 1)), a = [];
  if (t.forEach((d, f) => {
    l.has(d) && a.push(f);
  }), a.length === 0) return;
  const u = a[0], c = a[a.length - 1];
  if (c - u + 1 === a.length) {
    for (let d = u; d <= c; d++)
      if (!l.has(t[d])) return;
    return [u, c];
  }
}
function tm({
  model: n,
  orderedItems: e,
  panelId: t,
  labelledBy: r
}) {
  const { resolved: i, moveColumn: o, reorderColumn: s } = n, l = We(() => new Set(i.frozenKeys), [i.frozenKeys]), a = We(() => new Set(i.lockedKeys), [i.lockedKeys]), u = ee(
    (k) => a.has(k.spec.key) ? "locked" : l.has(k.spec.key) ? "frozen" : "rest",
    [a, l]
  ), c = We(() => {
    const k = { locked: 0, frozen: 0, rest: 0 };
    for (const I of e) k[u(I)] += 1;
    return k;
  }, [e, u]), d = ee((k, I) => {
    if (a.has(k.spec.key)) return !1;
    const O = u(k), w = e.filter((_) => u(_) === O), R = w.findIndex((_) => _.spec.key === k.spec.key) + I;
    return R >= 0 && R < w.length;
  }, [e, a, u]), f = N(/* @__PURE__ */ new Map()), p = N(/* @__PURE__ */ new Map()), m = ee((k) => f.current.get(k) ?? null, []), [g, b] = ne(null), v = ee((k, I) => {
    if (s) {
      s(k, I);
      return;
    }
    b({ key: k, overKey: I, lastLayout: null });
  }, [s]);
  fe(() => {
    if (!g || g.lastLayout === i.layout) return;
    const k = new Set(i.lockedKeys), I = new Set(i.frozenKeys), O = (V) => k.has(V) ? "locked" : I.has(V) ? "frozen" : "rest", w = O(g.key), P = i.visibleKeys.filter((V) => O(V) === w), R = P.indexOf(g.key), _ = P.indexOf(g.overKey);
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
  })), [e, u, a]), T = Rp({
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
        /* @__PURE__ */ h("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Drag the grip to reorder within a zone, or focus it and press ↑/↓. Frozen identity columns stay pinned to the leading edge; use the pin to freeze or unfreeze. Escape cancels a drag." }),
        /* @__PURE__ */ h("div", { className: "max-h-[min(52vh,500px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: e.length === 0 ? /* @__PURE__ */ h("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", children: "No visible columns." }) : e.map((k, I) => {
          const O = u(k), w = I > 0 ? e[I - 1] : null, P = [];
          I === 0 ? P.push({ key: "start", label: O === "locked" ? "Always shown" : O === "frozen" ? "Frozen columns" : "Columns" }) : w && u(w) !== O && P.push({ key: O, label: O === "frozen" ? "Frozen columns" : O === "rest" ? "Columns" : "Always shown" });
          const R = k.spec.key, _ = a.has(R), V = l.has(R), j = k.spec.label, re = d(k, -1), se = d(k, 1), le = T.draggingKey === R;
          return /* @__PURE__ */ M(it.Fragment, { children: [
            P.map((D) => /* @__PURE__ */ M(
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
                  D ? f.current.set(R, D) : f.current.delete(R);
                },
                "data-glide-order-row": R,
                "data-column-zone": O,
                "data-dragging": le ? "true" : void 0,
                "data-drop-target": T.draggingKey && T.overKey === R ? "true" : void 0,
                style: T.rowStyle(R),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${le ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : ""}`,
                children: [
                  /* @__PURE__ */ h(
                    Ep,
                    {
                      ref: (D) => {
                        D ? p.current.set(R, D) : p.current.delete(R);
                      },
                      label: j,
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
                  /* @__PURE__ */ M("span", { className: "min-w-0 flex-1 truncate font-medium text-[color:var(--ui-text-strong)]", title: j, children: [
                    j,
                    k.spec.group && /* @__PURE__ */ h("span", { className: "ml-1.5 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: k.spec.group })
                  ] }),
                  _ ? /* @__PURE__ */ M("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ h(Js, { className: "w-3 h-3" }),
                    " Pinned"
                  ] }) : /* @__PURE__ */ M(ot, { children: [
                    k.spec.identity && /* @__PURE__ */ h(
                      Ue,
                      {
                        variant: "subtle",
                        size: "minimal",
                        iconOnly: !0,
                        active: V,
                        onClick: () => n.setFrozen(R, !V),
                        "aria-label": V ? `Unfreeze ${j}` : `Freeze ${j}`,
                        title: V ? `Unfreeze ${j}` : `Freeze ${j}`,
                        children: V ? /* @__PURE__ */ h(Gs, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ h(Xs, { className: "w-3.5 h-3.5" })
                      }
                    ),
                    /* @__PURE__ */ h(
                      Ue,
                      {
                        variant: "subtle",
                        size: "minimal",
                        iconOnly: !0,
                        disabled: !re,
                        onClick: () => n.moveColumn(R, -1),
                        "aria-label": `Move ${j} up`,
                        title: `Move ${j} up`,
                        children: /* @__PURE__ */ h(Ys, { className: "w-3.5 h-3.5" })
                      }
                    ),
                    /* @__PURE__ */ h(
                      Ue,
                      {
                        variant: "subtle",
                        size: "minimal",
                        iconOnly: !0,
                        disabled: !se,
                        onClick: () => n.moveColumn(R, 1),
                        "aria-label": `Move ${j} down`,
                        title: `Move ${j} down`,
                        children: /* @__PURE__ */ h(Us, { className: "w-3.5 h-3.5" })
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
function nm({ open: n, onClose: e, model: t, theme: r }) {
  const { specs: i, resolved: o, presets: s, activePresetId: l, canResetWidths: a } = t, [u, c] = ne("columns"), [d, f] = ne(""), [p, m] = ne(""), [g, b] = ne(null), [v, x] = ne(null), [C, S] = ne(""), T = N({ columns: null, order: null, presets: null }), k = N(null), I = sr(), O = l ?? (o.layout.mode === "all" ? Xt : null), w = We(() => ec(s), [s]);
  fe(() => {
    n && (f(""), m(""), b(null), x(null), S(""));
  }, [n]);
  const P = We(() => {
    const z = o.ordered.map((ie) => ie.spec);
    return d.trim() ? Zp(z, d) : z;
  }, [o.ordered, d]), R = We(() => em(P), [P]), _ = We(() => new Set(o.visibleKeys), [o.visibleKeys]), V = We(
    () => P.filter((z) => !_.has(z.key)).map((z) => z.key),
    [P, _]
  ), j = o.hiddenCount, re = o.visibleKeys.length, se = [
    { id: "columns", label: `Columns (${i.length})` },
    { id: "order", label: "Order" },
    { id: "presets", label: "Presets" }
  ], le = ee((z, ie) => {
    var Q;
    if (z.key !== "ArrowRight" && z.key !== "ArrowLeft" && z.key !== "Home" && z.key !== "End") return;
    z.preventDefault();
    let U = ie;
    z.key === "ArrowRight" ? U = (ie + 1) % se.length : z.key === "ArrowLeft" ? U = (ie - 1 + se.length) % se.length : z.key === "Home" ? U = 0 : U = se.length - 1;
    const ge = se[U].id;
    c(ge), (Q = T.current[ge]) == null || Q.focus();
  }, [se.length]), D = ee(() => {
    V.length !== 0 && t.revealColumns(V);
  }, [V, t]), $ = ee(() => {
    const z = p.trim(), ie = Os(z, s, { allowExistingUpdate: !0 });
    if (ie) {
      b(ie);
      return;
    }
    t.savePreset(z), b(null), m("");
  }, [t, p, s]), K = ee((z) => {
    b(null), x(z.id), S(z.name);
  }, []), he = ee(() => {
    x(null), S(""), b(null);
  }, []), E = ee(() => {
    if (!v) return;
    const z = Os(C, s, { excludeId: v });
    if (z) {
      b(z);
      return;
    }
    t.renamePreset(v, C.trim()), b(null), x(null), S("");
  }, [t, s, C, v]), G = /* @__PURE__ */ M(Au, { children: [
    /* @__PURE__ */ h(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": j,
        children: j > 0 ? `${j} hidden · ${re} of ${i.length} columns shown` : `${i.length} column${i.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ h(Sr, { variant: "hero", onClick: e, children: "Done" })
  ] });
  return /* @__PURE__ */ h(
    $l,
    {
      open: n,
      onClose: e,
      title: "Manage columns",
      icon: /* @__PURE__ */ h(Qs, { className: "w-4 h-4" }),
      width: "max-w-[720px]",
      theme: r,
      footer: G,
      children: /* @__PURE__ */ M("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, "data-glide-manager-tab": u, children: [
        /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ h(
            Ue,
            {
              variant: "outline",
              onClick: () => t.showAll(),
              disabled: j === 0 && o.layout.mode === "all",
              icon: /* @__PURE__ */ h(ti, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all"
            }
          ),
          /* @__PURE__ */ h(
            Ue,
            {
              variant: "outline",
              onClick: () => t.resetOrder(),
              icon: /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset order"
            }
          ),
          a && /* @__PURE__ */ h(
            Ue,
            {
              variant: "outline",
              onClick: () => t.resetWidths(),
              icon: /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset widths"
            }
          )
        ] }),
        /* @__PURE__ */ h(
          "div",
          {
            role: "tablist",
            "aria-label": "Column settings",
            className: "flex items-center gap-1 border-b border-[color:var(--ui-border)] pb-1",
            children: se.map((z, ie) => {
              const U = u === z.id;
              return /* @__PURE__ */ h(
                "button",
                {
                  ref: (ge) => {
                    T.current[z.id] = ge;
                  },
                  type: "button",
                  role: "tab",
                  id: `${I}-tab-${z.id}`,
                  "aria-selected": U,
                  "aria-controls": `${I}-panel-${z.id}`,
                  tabIndex: U ? 0 : -1,
                  onClick: () => c(z.id),
                  onKeyDown: (ge) => le(ge, ie),
                  className: `rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${U ? "bg-[var(--ui-item-active-bg)] text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                  children: z.label
                },
                z.id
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
                  /* @__PURE__ */ h(Ar, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
                  /* @__PURE__ */ h(
                    "input",
                    {
                      ref: k,
                      type: "text",
                      inputMode: "search",
                      value: d,
                      onChange: (z) => f(z.target.value),
                      placeholder: "Search columns, groups…",
                      "aria-label": "Search columns",
                      className: `w-full pl-8 pr-8 ${Fn("sm")}`,
                      "data-glide-column-search": !0
                    }
                  ),
                  d && /* @__PURE__ */ h(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Clear column search",
                      title: "Clear search",
                      onClick: () => {
                        var z;
                        f(""), (z = k.current) == null || z.focus();
                      },
                      className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
                      children: /* @__PURE__ */ h(jn, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                V.length > 0 && /* @__PURE__ */ M(
                  Ue,
                  {
                    variant: "subtle",
                    size: "minimal",
                    onClick: D,
                    icon: /* @__PURE__ */ h(mc, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: [
                      "Reveal ",
                      V.length,
                      " hidden match",
                      V.length === 1 ? "" : "es"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ h("div", { className: "max-h-[min(48vh,460px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)]", children: R.length === 0 ? /* @__PURE__ */ M("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: [
                "No columns match “",
                d.trim(),
                "”."
              ] }) : R.map((z) => /* @__PURE__ */ M("div", { role: "group", "aria-label": z.group, "data-glide-column-group": z.group, children: [
                /* @__PURE__ */ M("div", { className: "sticky top-0 z-[1] border-b border-[color:var(--ui-border)] bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: [
                  z.group,
                  /* @__PURE__ */ h("span", { className: "ml-1.5 font-normal normal-case tracking-normal text-[color:var(--ui-text-faint)]", children: z.columns.length })
                ] }),
                z.columns.map((ie) => {
                  const U = o.ordered.find((De) => De.spec.key === ie.key), ge = !!(U != null && U.visible), Q = !!ie.locked, ce = !!(U != null && U.frozen), L = ge && re <= 1 && !Q, Te = Q || L, pe = !ge && d.trim().length > 0;
                  return /* @__PURE__ */ M(
                    "div",
                    {
                      "data-glide-column-row": ie.key,
                      "data-column-visible": ge ? "true" : "false",
                      style: pe ? { boxShadow: "inset 2px 0 0 var(--ui-accent-solid)" } : void 0,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ h(
                          Sl,
                          {
                            variant: "plain",
                            checked: ge,
                            disabled: Te,
                            onChange: (De) => t.toggleColumn(ie.key, De),
                            label: /* @__PURE__ */ h("span", { className: "truncate", title: ie.label, children: ie.label }),
                            className: "min-w-0 flex-1"
                          }
                        ),
                        !ge && /* @__PURE__ */ h("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" }),
                        Q && /* @__PURE__ */ M("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", title: "Always shown", children: [
                          /* @__PURE__ */ h(Js, { className: "w-3 h-3" }),
                          " Always shown"
                        ] }),
                        pe && /* @__PURE__ */ h(
                          Ue,
                          {
                            variant: "outline",
                            size: "minimal",
                            onClick: () => t.revealColumns([ie.key]),
                            "aria-label": `Reveal ${ie.label}`,
                            children: "Reveal"
                          }
                        ),
                        ie.identity && !Q && /* @__PURE__ */ h(
                          Ue,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            disabled: !ge,
                            active: ce,
                            onClick: () => t.setFrozen(ie.key, !ce),
                            "aria-label": ce ? `Unfreeze ${ie.label}` : `Freeze ${ie.label}`,
                            title: ce ? `Unfreeze ${ie.label}` : `Freeze ${ie.label}`,
                            children: ce ? /* @__PURE__ */ h(Gs, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ h(Xs, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ]
                    },
                    ie.key
                  );
                })
              ] }, z.group)) }),
              d.trim() && /* @__PURE__ */ h("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Hidden fields are searched too — use Reveal to show a hidden match without moving the selected cell." })
            ]
          }
        ),
        u === "order" && /* @__PURE__ */ h(
          tm,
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
                  /* @__PURE__ */ h("span", { className: "mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Save current layout as" }),
                  /* @__PURE__ */ h(
                    "input",
                    {
                      type: "text",
                      value: p,
                      onChange: (z) => {
                        m(z.target.value), g && b(null);
                      },
                      onKeyDown: (z) => {
                        z.key === "Enter" && (z.preventDefault(), $());
                      },
                      placeholder: "e.g. Essential columns",
                      "aria-label": "Preset name",
                      className: `w-full ${Fn("sm")}`,
                      "data-glide-preset-name": !0
                    }
                  )
                ] }),
                /* @__PURE__ */ h(
                  Ue,
                  {
                    variant: "solid",
                    onClick: $,
                    disabled: !p.trim(),
                    icon: /* @__PURE__ */ h(An, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: "Save preset"
                  }
                )
              ] }),
              g && /* @__PURE__ */ h(
                "p",
                {
                  role: "alert",
                  "data-glide-preset-error": !0,
                  className: "text-[11px] text-[color:var(--ui-danger-text)]",
                  children: g
                }
              ),
              /* @__PURE__ */ h("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Presets are personal to you and this grid (this project), stored locally — outside project history and sync. Saving with an existing preset name updates it. Widths are captured with the column layout." }),
              /* @__PURE__ */ h("div", { className: "rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: w.map((z) => {
                const ie = O === z.id, U = v === z.id, ge = !!z.builtin;
                return /* @__PURE__ */ h(
                  "div",
                  {
                    "data-glide-preset-row": z.id,
                    "data-preset-active": ie ? "true" : "false",
                    className: "flex flex-wrap items-center gap-2 px-3 py-2 text-xs",
                    children: U ? /* @__PURE__ */ M(ot, { children: [
                      /* @__PURE__ */ h(
                        "input",
                        {
                          type: "text",
                          value: C,
                          onChange: (Q) => {
                            S(Q.target.value), g && b(null);
                          },
                          onKeyDown: (Q) => {
                            Q.key === "Enter" && (Q.preventDefault(), E()), Q.key === "Escape" && (Q.preventDefault(), Q.stopPropagation(), he());
                          },
                          "aria-label": `Rename ${z.name}`,
                          className: `min-w-[140px] flex-1 ${Fn("sm")}`,
                          autoFocus: !0
                        }
                      ),
                      /* @__PURE__ */ h(Ue, { variant: "solid", size: "minimal", onClick: E, disabled: !C.trim(), children: "Save" }),
                      /* @__PURE__ */ h(Ue, { variant: "subtle", size: "minimal", onClick: he, children: "Cancel" })
                    ] }) : /* @__PURE__ */ M(ot, { children: [
                      /* @__PURE__ */ M("span", { className: "flex min-w-0 flex-1 items-center gap-1.5", children: [
                        /* @__PURE__ */ h("span", { className: "truncate font-medium text-[color:var(--ui-text-strong)]", children: z.name }),
                        ge && /* @__PURE__ */ h("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Built-in" }),
                        ie && /* @__PURE__ */ h("span", { className: "shrink-0 rounded bg-[var(--ui-item-active-bg)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]", children: "Active" })
                      ] }),
                      /* @__PURE__ */ h(
                        Ue,
                        {
                          variant: ie ? "subtle" : "outline",
                          size: "minimal",
                          onClick: () => t.applyPreset(z.id),
                          disabled: ie,
                          icon: ie ? /* @__PURE__ */ h(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                          children: ie ? "Applied" : "Apply"
                        }
                      ),
                      !ge && /* @__PURE__ */ M(ot, { children: [
                        /* @__PURE__ */ h(
                          Ue,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => K(z),
                            "aria-label": `Rename ${z.name}`,
                            title: `Rename ${z.name}`,
                            children: /* @__PURE__ */ h(Ws, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ h(
                          Ue,
                          {
                            variant: "danger-ghost",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => t.deletePreset(z.id),
                            "aria-label": `Delete ${z.name}`,
                            title: `Delete ${z.name}`,
                            children: /* @__PURE__ */ h(si, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ] })
                  },
                  z.id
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
  const n = Br(xo());
  return /* @__PURE__ */ h(Xe.Separator, { className: n.separator });
}
function Ng({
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
  const c = _t(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [p, m] = ne(!1), [g, b] = ne(!1), v = N(null), { resolved: x, presets: C, activePresetId: S, canResetWidths: T } = n, k = x.hiddenCount, I = We(() => ec(C), [C]), O = S ?? (x.layout.mode === "all" ? Xt : null), w = k > 0 ? /* @__PURE__ */ h(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, P = k > 0 ? `${a} — ${k} hidden` : a, R = ee(() => {
    m(!1), b(!0);
  }, []), _ = ee(() => {
    var re;
    const j = (re = v.current) == null ? void 0 : re.querySelector('button, [role="button"]');
    j == null || j.focus(), R();
  }, [R]), V = t ? /* @__PURE__ */ M(
    Ue,
    {
      theme: f,
      variant: "subtle",
      title: P,
      "aria-label": P,
      icon: /* @__PURE__ */ h(ti, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        w,
        /* @__PURE__ */ h(cn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ M(
    Ue,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: P,
      "aria-label": P,
      icon: /* @__PURE__ */ h(ti, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        w,
        /* @__PURE__ */ h(cn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ M("span", { ref: v, className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ M(
      Kr,
      {
        open: p,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: V,
        children: [
          /* @__PURE__ */ h(
            Zn,
            {
              onClick: _,
              icon: /* @__PURE__ */ h(Qs, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ M("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ h(
            Zn,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: k === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ h(ti, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ h(
            Zn,
            {
              onClick: () => {
                n.resetOrder(), T && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: T ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ h(Ks, {}),
          /* @__PURE__ */ h(Il, { id: "glide-column-views", label: "Column views", width: "w-64", children: I.map((j) => {
            const re = O === j.id;
            return /* @__PURE__ */ h(
              Zn,
              {
                selected: re,
                onClick: () => {
                  n.applyPreset(j.id), m(!1);
                },
                trailing: re ? /* @__PURE__ */ h(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: j.name
              },
              j.id
            );
          }) }),
          e ? /* @__PURE__ */ M(ot, { children: [
            /* @__PURE__ */ h(Ks, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ h(
      nm,
      {
        open: g,
        onClose: () => b(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
export {
  Xt as ALL_COLUMNS_PRESET_ID,
  hr as ALL_COLUMNS_PRESET_NAME,
  Ue as Button,
  sg as CardSection,
  bo as CheckMark,
  Sl as Checkbox,
  Hm as Checklist,
  Zm as ChromeHeader,
  Qm as ContentRow,
  Im as ContextMenu,
  $m as ContextMenuDivider,
  Dm as ContextMenuItem,
  zm as ContextMenuSub,
  Ja as DRAG_ACTIVATION_DISTANCE,
  dl as DROPDOWN_MAX_HEIGHT,
  Km as DatePicker,
  Pm as DialogProvider,
  Ep as DragGrip,
  Zn as DropdownItem,
  Kr as DropdownMenu,
  Il as DropdownSubmenu,
  vo as DropdownThemeContext,
  vp as FONTS,
  Wm as FloatingChrome,
  _m as FloatingToggle,
  wp as FontMenu,
  ig as FormatToolbar,
  Wp as GLIDE_COLUMN_STORE_PREFIX,
  Bo as GLIDE_COLUMN_STORE_VERSION,
  nm as GlideColumnManagerDialog,
  Ng as GlideViewMenu,
  Ge as IS_COARSE,
  Xc as IS_TOUCH_CAPABLE,
  Rm as ItemManagerDropdown,
  Fm as LongPressMenuProvider,
  Rn as MORPH_EASE,
  At as MORPH_MS,
  ho as MORPH_OPACITY_MS,
  _r as MenuHighlightContext,
  Ml as MenuSearchContext,
  $l as Modal,
  Au as ModalFooter,
  Sr as ModalFooterButton,
  lg as MorphActionField,
  Dp as MorphSearchField,
  kl as NO_SELECTION_IDS,
  og as NumberInput,
  ag as PickerField,
  xm as PopoutWindowContext,
  rg as RICH_TEXT_STATE_IDLE,
  jm as RadioList,
  bp as RichTextEditor,
  Cp as SCRUB_PX_PER_STEP,
  Pp as SearchMenu,
  Xm as SectionHeader,
  Gm as Seg,
  fi as SelectionCheck,
  wl as SelectionContext,
  Nl as SelectionFooter,
  eg as StructureControls,
  So as SubmenuContext,
  Am as TAB_PILL,
  td as TB_BTN,
  Yr as TB_BTN_ICON,
  nd as TB_DANGER,
  Fl as TB_DIVIDER,
  rd as TB_INPUT,
  Jm as TB_NUM,
  od as TB_PICKER,
  qm as TB_ROW_LABEL,
  id as TB_SEG,
  Vm as TB_TOGGLE,
  Um as TB_TOGGLE_OFF,
  Ym as TB_TOGGLE_ON,
  Cl as TabFace,
  Em as ThemeProvider,
  Mm as ThemeScope,
  up as Token,
  cp as TokenChipView,
  Ur as ToolButton,
  Gn as Tooltip,
  po as ZOOM_FROM,
  vg as activeGlideColumnPresetId,
  bg as applyGlideColumnPreset,
  Lp as buildSearchMenuRows,
  Up as builtInAllColumnsPreset,
  lu as buttonCloudOf,
  Oo as clampNumber,
  tu as cloneOverlayClose,
  Y as coarsePx,
  du as countHidden,
  zs as defaultGlideColumnLayout,
  yg as deleteGlideColumnPreset,
  xg as emptyGlideColumnStore,
  ng as escapeHtml,
  $s as formatPickerValues,
  nl as getCoarseScale,
  Br as getDropdownClasses,
  Nm as getHardwareKeyboard,
  Cm as getLastPointerType,
  Jp as glideColumnPresetList,
  Sg as glideColumnStoreKey,
  Os as glidePresetNameError,
  Xp as glidePresetWidths,
  em as groupGlideColumns,
  Jo as groupSelectionState,
  Kp as hasPickerMatch,
  Fn as inputCls,
  Mp as isDragActivated,
  ln as isImeConfirm,
  Fu as isInteractiveElement,
  wm as isPhoneViewport,
  Xi as isTouchLike,
  Fp as lastPickerSegment,
  zp as matchSearchItem,
  bl as menuAttributesOf,
  Mi as menuThemeOf,
  fg as moveGlideColumn,
  Rs as nearestDragTarget,
  ll as nearestOverlayOrigin,
  _o as normalizeGlideColumnSpecs,
  Ya as normalizeSpaces,
  Jt as orderByCatalogue,
  nr as overlayMorphEnabled,
  wg as parseGlideColumnStore,
  $p as parseSearchTags,
  _p as pickerCommittedKeys,
  Mn as pickerItemKey,
  Za as pickerItemLabel,
  Op as pickerSegments,
  eu as playOverlayClose,
  Zc as playOverlayOpen,
  Es as preprocessTokenHtml,
  ec as presetListFor,
  Cg as remapGlideSpan,
  gg as renameGlideColumnPreset,
  Yp as reorderGlideColumn,
  pg as resetGlideColumnOrder,
  Qt as resolveGlideColumns,
  ki as resolvePickerSegment,
  Ds as resolvePickerText,
  dg as revealGlideColumns,
  bn as revealRowInScroller,
  ul as safeAreaInsets,
  Pn as sameSelection,
  sp as sanitizeRichText,
  mg as saveGlideColumnPreset,
  Np as scrubbedValue,
  Zp as searchGlideColumns,
  Qa as searchMenuContent,
  su as segModeOf,
  kg as serializeGlideColumnStore,
  km as setCoarseScale,
  hg as setGlideColumnFrozen,
  Uo as setSelected,
  Vp as showAllGlideColumns,
  cg as snapshotGlideColumnLayout,
  Sp as steppedValue,
  tg as stripRichText,
  lp as stripTokenWrappers,
  ug as toggleGlideColumn,
  uu as toggleSelected,
  Hp as unknownPickerValues,
  Sm as useCoarse,
  mo as useCoarseItemTap,
  Ze as useCoarseScale,
  En as useCoarseSize,
  fo as useCurrentDocument,
  Fr as useCurrentWindow,
  Lm as useDialog,
  fl as useDropdownPosition,
  xo as useDropdownTheme,
  Tm as useHardwareKeyboard,
  zl as useInputSize,
  ko as useItemSize,
  _t as useKitTheme,
  Qc as useLastPointerType,
  Om as useLongPressOptOut,
  Co as useMenuHighlight,
  Cu as useMenuSearch,
  Ei as useOverlayMorph,
  uo as usePopoutWindow,
  mr as usePortalTarget,
  vl as useRevealRowOnOpen,
  xl as useSelection,
  fu as useSelectionContext,
  ed as useSlidingPill,
  Bm as useTouchMode,
  Rp as useVerticalDragReorder,
  Ap as verticalDragTransforms,
  cl as visualViewportBox
};
