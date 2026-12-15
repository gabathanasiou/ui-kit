"use client";
import { jsx as f, jsxs as E, Fragment as st } from "react/jsx-runtime";
import ot, { useContext as un, createContext as dn, useState as re, useEffect as fe, useRef as S, useCallback as se, useLayoutEffect as Ze, useMemo as Ye, useId as sr, useImperativeHandle as Vs } from "react";
import * as Qe from "@radix-ui/react-dropdown-menu";
import { Minus as sc, Check as An, Search as Ar, X as jn, Pencil as Js, CopyPlus as Ys, Trash2 as si, RotateCcw as Rr, Plus as Ci, ChevronRight as li, ChevronLeft as Us, ArrowUp as Gs, ArrowDown as Xs, ChevronDown as cn, Underline as lc, Strikethrough as ac, RemoveFormatting as cc, Link as uc, ChevronUp as dc, Anchor as fc, Eye as ti, EyeOff as hc, Lock as Yo, PinOff as Uo, Pin as Go, Columns3 as Qs } from "lucide-react";
import { computePosition as pc, offset as Zs, flip as el, shift as tl, size as mc, useFloating as gc, autoUpdate as yc } from "@floating-ui/react-dom";
import * as Pn from "@radix-ui/react-dialog";
import { createPortal as Ni, flushSync as bc } from "react-dom";
import { mergeAttributes as vc, ReactNodeViewRenderer as xc, NodeViewWrapper as wc, useEditor as kc, EditorContent as Sc } from "@tiptap/react";
import { PluginKey as an, Plugin as vn, Selection as tr, TextSelection as Gt, NodeSelection as lr, AllSelection as Cc } from "@tiptap/pm/state";
import { DecorationSet as Wr, Decoration as Nc } from "@tiptap/pm/view";
import Tc from "@tiptap/starter-kit";
import Ec from "@tiptap/extension-placeholder";
import { TextStyle as Mc, FontFamily as Ac, FontSize as Rc } from "@tiptap/extension-text-style";
import Ic from "@tiptap/extension-color";
import $c from "@tiptap/extension-link";
import Dc from "@tiptap/extension-underline";
import Lc from "@tiptap/suggestion";
import { Mention as Pc } from "@tiptap/extension-mention";
import { createRoot as zc } from "react-dom/client";
const Oc = "[data-modal-stack]", Fc = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Ui = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Bc = 2, Hc = 4, ai = /* @__PURE__ */ new WeakMap();
function ci(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function Kt(n) {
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
  if (!Kt(n) || !n.isConnected) return !1;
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
function Gi(n) {
  if (!Kt(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Ui)).filter((o) => Kt(o) && o !== n && !n.contains(o) && gn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & Hc ? r.push(o) : s & Bc && i.unshift(o);
  }
  return { next: r, prev: i };
}
function _c(n) {
  let e = null;
  if (ci(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    ci(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(Fc);
  return Kt(t) ? t : Kt(e) ? e : null;
}
function Kc(n) {
  return ai.get(n);
}
function jc() {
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
  let e = n ? Kc(n) : void 0;
  if (e || (e = jc(), n && ai.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Gi(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = _c(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    Kt(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
  }, o = () => Wc(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Wc(n) {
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
function qc(n, e) {
  var d, h;
  const t = Or(n), r = (p) => Kt(p) && Kt(e) && e.contains(p), i = Kt(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && gn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((h = t.pointer) == null ? void 0 : h.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((p) => !!p && !r(p.el)).sort((p, m) => m.seq - p.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? gn(l.el) ? (a = l.el, { next: u, prev: c } = Gi(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Gi(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function Vc(n, e) {
  const t = n.doc, r = Or(t), i = Kt(t.activeElement) ? t.activeElement : null, o = !!i && ci(e) && e.contains(i), s = i && !o && gn(i) ? i : null;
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
  const a = Array.from(t.querySelectorAll(Oc)).filter((h) => Kt(h) && h.getAttribute("data-state") === "open" && !!h.ownerDocument && h.ownerDocument === t), u = a[a.length - 1] ?? null;
  if (u) {
    const h = Array.from(u.querySelectorAll(Ui)).find(gn) ?? null;
    if (Ln(h, t)) return l(h);
    if (gn(u) && Ln(u, t)) return l(u);
  }
  const c = t.querySelector('main, [role="main"]');
  if (Kt(c) && gn(c)) {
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
  const d = Array.from(t.querySelectorAll(Ui)).find(gn) ?? null;
  return Ln(d, t) ? l(d) : "none";
}
const co = dn(null), Jc = co.Provider;
function Yc({ value: n, children: e }) {
  return n != null && n.document && Or(n.document), /* @__PURE__ */ f(Jc, { value: n, children: e });
}
const ym = Object.assign(co, {
  Provider: Yc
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
const gr = typeof window < "u", Ge = gr && window.matchMedia("(pointer: coarse)").matches, Uc = gr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function bm() {
  return gr && window.matchMedia("(max-width: 600px)").matches;
}
let Ti = 0.5;
const Ir = /* @__PURE__ */ new Set();
function vm(n) {
  Ti = Math.max(0, Math.min(1, n)), Ir.forEach((e) => e());
}
function nl() {
  return Ti;
}
function xm() {
  const [, n] = re(0);
  return fe(() => {
    const e = () => n((t) => t + 1);
    return Ir.add(e), () => {
      Ir.delete(e);
    };
  }, []), Ge && Ti > 0;
}
function et() {
  const [, n] = re(0);
  return fe(() => {
    const e = () => n((t) => t + 1);
    return Ir.add(e), () => {
      Ir.delete(e);
    };
  }, []), Ti;
}
function _(n, e, t) {
  return Ge ? Math.round(n + (e - n) * t) : n;
}
function En(n, e) {
  const t = et();
  return Ge && t > 0 ? {
    padding: `${_(n.py, e.py, t)}px ${_(n.px, e.px, t)}px`,
    fontSize: `${_(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function rl() {
  const n = et(), e = Ge && n > 0;
  return {
    box: e ? _(28, 36, n) : 20,
    icon: e ? _(16, 20, n) : 14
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
function wm() {
  return Qn;
}
function Gc() {
  const [, n] = re(0), e = S(Qn);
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
function Xo(n) {
  ui !== n && (ui = n, Zi.forEach((e) => e()));
}
var qs;
if (gr) {
  const n = () => Xo(ol());
  for (const s of il) {
    const l = window.matchMedia(s);
    (qs = l.addEventListener) == null || qs.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Xo(!0));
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
function km() {
  return ui;
}
function Sm() {
  const [, n] = re(0);
  return fe(() => {
    const e = () => n((t) => t + 1);
    return Zi.add(e), () => {
      Zi.delete(e);
    };
  }, []), ui;
}
const Rt = 220, Rn = "cubic-bezier(0.32, 0.72, 0, 1)", ho = 170, po = 0.94;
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
      n.current === i && (e.style.transition = `transform ${Rt}ms ${Rn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Rt + 80));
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
function Xc(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${po})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = al(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Rt}ms ${Rn}, opacity ${ho}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Rt + 60);
    });
  });
}
function Qc(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = al(e, t);
  e.style.transition = `transform ${Rt}ms ${Rn}, opacity ${ho}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${po})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Rt + 60);
}
function Zc(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? ll({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Rt}ms ${Rn}, opacity ${ho}ms ease`, r.style.transform = `scale(${po})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Rt + 60));
    });
  });
}
function Ei(n) {
  const e = S(null), [t, r] = re(!1), i = S(null), o = S(0), s = se((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const b = m.getBoundingClientRect();
      (b.width > 0 || b.height > 0) && (i.current = { left: b.left, top: b.top, width: b.width, height: b.height }), r(!0);
      return;
    }
    const g = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !a.current) && g.style.visibility !== "hidden" && nr(h.current) && Zc(g, c.current, i.current));
    });
  }, []), l = se(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), a = S(n.visible);
  a.current = n.visible;
  const u = S(n.visible), c = S(n.anchor ?? null);
  c.current = n.anchor ?? null;
  const d = S(n.onClosed);
  d.current = n.onClosed;
  const h = S(n.morph !== !1);
  h.current = n.morph !== !1;
  const p = S(0);
  return Ze(() => {
    if (!t || !a.current || !nr(h.current)) return;
    const m = e.current;
    m && Xc(p, m, c.current);
  }, [t, n.visible]), fe(() => {
    if (!t || !a.current) return;
    let m = 0;
    const g = () => {
      m = 0, l(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, l]), Ze(() => {
    var v;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const g = e.current;
    if (!g || !nr(h.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    Qc(p, g, c.current, () => {
      var b;
      return (b = d.current) == null ? void 0 : b.call(d);
    });
  }, [n.visible]), fe(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), fe(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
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
const dl = 384, eu = cl;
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
  const c = Fr(), d = S(c);
  d.current = c;
  const h = S(u);
  h.current = u, Ze(() => {
    if (!t) return;
    let p = 0, m = !1;
    const g = () => {
      p || (p = requestAnimationFrame(v));
    }, v = () => {
      if (p = 0, m) return;
      const D = d.current, K = n.current, w = e.current;
      if (!D || !K || !w || !w.isConnected) return;
      const B = (r == null ? void 0 : r.current) ?? w, F = eu(D), J = ul(D.document), U = {
        x: F.x + J.left,
        y: F.y + J.top,
        width: Math.max(0, F.width - J.left - J.right),
        height: Math.max(0, F.height - J.top - J.bottom)
      }, X = l ?? dl, ie = Math.min(a, X), ae = Math.max(0, w.offsetHeight - B.offsetHeight), de = Math.max(ie, Math.ceil(B.scrollHeight + ae)), z = Math.min(de, X);
      w.style.maxHeight = `${z}px`;
      let $ = z;
      const L = i == null ? void 0 : i.current;
      pc(L ? {
        getBoundingClientRect: () => ({
          left: L.left,
          top: L.top,
          width: L.width,
          height: L.height,
          right: L.left + L.width,
          bottom: L.top + L.height,
          x: L.left,
          y: L.top,
          toJSON: () => {
          }
        })
      } : K, w, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Zs(o),
          el({ boundary: U, padding: s, fallbackStrategy: "bestFit" }),
          tl({ boundary: U, padding: s, mainAxis: !1 }),
          mc({
            boundary: U,
            padding: s,
            apply({ availableHeight: A }) {
              $ = Math.max(ie, Math.floor(Math.min(X, A))), w.style.maxHeight = `${$}px`;
            }
          })
        ]
      }).then(({ x: A, y: W, placement: me }) => {
        m || !Number.isFinite(A) || !Number.isFinite(W) || h.current({
          top: Math.round(W),
          left: Math.round(A),
          maxH: $,
          side: me.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const b = d.current, k = (b == null ? void 0 : b.document) ?? null, T = (b == null ? void 0 : b.visualViewport) ?? null, x = () => g(), M = (D) => {
      var w, B;
      const K = D.target;
      K && ((w = e.current) != null && w.contains(K) || (B = r == null ? void 0 : r.current) != null && B.contains(K)) || g();
    };
    T == null || T.addEventListener("resize", x), T == null || T.addEventListener("scroll", x), b == null || b.addEventListener("resize", x), k == null || k.addEventListener("scroll", M, { capture: !0, passive: !0 });
    let N = null;
    return typeof ResizeObserver < "u" && (N = new ResizeObserver(x), n.current && N.observe(n.current), e.current && N.observe(e.current), r != null && r.current && N.observe(r.current)), () => {
      m = !0, p && cancelAnimationFrame(p), T == null || T.removeEventListener("resize", x), T == null || T.removeEventListener("scroll", x), b == null || b.removeEventListener("resize", x), k == null || k.removeEventListener("scroll", M, { capture: !0 }), N == null || N.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const tu = 14, nu = 900, hl = 1e3;
let Un = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Un = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const ru = 12;
function pl(n, e) {
  const t = Date.now() - Un.at < hl, r = Math.hypot(e.clientX - Un.x, e.clientY - Un.y) <= ru, i = !!Un.target && n.contains(Un.target);
  return Ge && t && r && !i;
}
function ml() {
  const n = S(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && pl(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function mo(n, e = !1) {
  const t = ml(), r = S(null), i = S(0), o = (c, d, h) => {
    let p = 0;
    const m = () => {
      c.removeEventListener("click", g, !0), c.removeEventListener("pointerdown", v, !0), p && window.clearTimeout(p);
    }, g = (b) => {
      if (Math.hypot(b.clientX - d, b.clientY - h) > 14) {
        m();
        return;
      }
      b.preventDefault(), b.stopImmediatePropagation(), m();
    }, v = () => m();
    c.addEventListener("click", g, !0), c.addEventListener("pointerdown", v, !0), p = window.setTimeout(m, 600);
  }, s = (c) => {
    !Ge || e || c.pointerType !== "touch" || (r.current = { x: c.clientX, y: c.clientY, t: Date.now(), doc: c.currentTarget.ownerDocument });
  }, l = (c) => {
    if (!Ge || e || c.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > tu) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > nu) return;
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
const yl = dn(null);
function go(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function yo({ theme: n, children: e }) {
  return /* @__PURE__ */ f(yl.Provider, { value: n, children: e });
}
function Cm({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Ht();
  return /* @__PURE__ */ f(yo, { theme: go({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function Nm({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = Ht(), a = go({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ f(yo, { theme: a, children: /* @__PURE__ */ f(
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
function Ht() {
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
function iu(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function ou(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function su(n) {
  const t = n.getBoundingClientRect().top + n.clientTop;
  return { top: t, bottom: t + n.clientHeight };
}
function lu(n, e, t, r) {
  let i = e;
  const o = n.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const l = s.getBoundingClientRect();
    l.width <= 0 || l.height <= 0 || l.top <= e + 1 && l.bottom > e && (i = Math.max(i, Math.min(l.bottom, t)));
  }
  return i;
}
function au(n, e) {
  const t = n.closest("[data-sticky-header]");
  return !t || !e.contains(t) ? null : getComputedStyle(t).position === "sticky" ? t : null;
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
  const i = su(r), o = au(n, r), s = () => o ? i.top : lu(r, i.top, i.bottom, n);
  if (e === "center") {
    const g = n.getBoundingClientRect();
    r.scrollTop += g.top + g.height / 2 - (i.top + (i.bottom - i.top) / 2);
    for (let v = 0; v < 3; v++) {
      const b = n.getBoundingClientRect(), k = s();
      if (b.top < k - 0.5) r.scrollTop -= k - b.top;
      else if (b.bottom > i.bottom + 0.5) r.scrollTop += b.bottom - i.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(n), a = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, u = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, c = () => ({ r: n.getBoundingClientRect(), occluded: s() }), { r: d, occluded: h } = c(), p = !!o && d.top <= i.top + 1 && d.bottom > i.top;
  let m = 0;
  if (!p && d.top - a < h)
    m = d.top - (h + a);
  else if (d.bottom + u > i.bottom) {
    m = d.bottom + u - i.bottom;
    const g = d.height + a + u <= i.bottom - h, v = h + (g ? a : 0);
    d.top - m < v && (m = d.top - v);
  }
  if (m !== 0) {
    r.scrollTop += m;
    for (let g = 0; g < 2; g++) {
      const v = c();
      if (!(!!o && v.r.top <= i.top + 1 && v.r.bottom > i.top) && v.r.top < v.occluded - 0.5)
        r.scrollTop += v.r.top - v.occluded;
      else break;
    }
  }
}
function vl({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = S(!1), s = S(!1), l = S(!1), a = S({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = se(() => {
    o.current = !0;
  }, []);
  return Ze(() => {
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
const xl = "[data-sticky-header]";
function uu(n) {
  const e = n.querySelectorAll(xl);
  if (e.length === 0) return;
  const t = getComputedStyle(n), r = n.getBoundingClientRect().top + n.clientTop + (parseFloat(t.paddingTop) || 0), i = n.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const l = getComputedStyle(s), a = r + (parseFloat(l.top) || 0), u = s.getBoundingClientRect();
    i && l.position === "sticky" && u.width > 0 && u.height > 0 && u.top <= a + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function bo(n) {
  const e = () => uu(n);
  e(), n.addEventListener("scroll", e, { passive: !0 });
  let t = 0;
  const r = () => {
    t || (t = requestAnimationFrame(() => {
      t = 0, e();
    }));
  }, i = typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
  i == null || i.observe(n);
  const o = typeof MutationObserver < "u" ? new MutationObserver(r) : null;
  return o == null || o.observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }), r(), () => {
    n.removeEventListener("scroll", e), t && cancelAnimationFrame(t), i == null || i.disconnect(), o == null || o.disconnect();
    for (const s of n.querySelectorAll(`${xl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const du = [];
function Ut(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, l) => t.set(s, l));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, l) => t.get(s) - t.get(l)), [...r, ...i];
}
function zn(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function fu(n, e, t, r = {}) {
  var o;
  const i = Ut(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Ut([...i, e], t);
}
function Qo(n, e, t, r, i = {}) {
  const o = Ut(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Ut([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Ut([...o, ...c], r);
}
function Zo(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function hu(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function wl(n) {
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
  } = n, [h, p] = re(() => Ut(t, r)), m = Ye(() => new Set(s ?? []), [s]), g = Ye(() => new Set(h), [h]), v = o !== void 0 && h.length >= o, b = !zn(h, t), k = se((B) => {
    if (m.has(B)) return;
    const F = g.has(B), J = fu(h, B, r, { max: o, disabledIds: s });
    zn(J, h) || (p(J), d == null || d(J), c == null || c(B, !F));
  }, [h, g, m, r, o, s, c, d]), T = se((B) => {
    const F = B.filter((X) => !m.has(X)), J = Zo(h, F), U = Qo(h, F, J !== "all", r, { max: o, disabledIds: s });
    zn(U, h) || (p(U), d == null || d(U));
  }, [h, m, r, o, s, d]), x = se((B, F = i ?? r) => {
    const J = Qo(h, F, B, r, { max: o, disabledIds: s });
    zn(J, h) || (p(J), d == null || d(J));
  }, [h, i, r, o, s, d]), M = se(() => {
    h.length !== 0 && (p([]), d == null || d([]));
  }, [h, d]), N = se((B) => {
    p(Ut(B ?? t, r));
  }, [t, r]), D = se(() => !u || zn(h, t) ? !1 : (u(Ut(h, r)), !0), [u, h, t, r]), K = se(() => !a || zn(h, t) ? !1 : (a(Ut(h, r)), !0), [a, h, t, r]), w = se((B) => Zo(h, B), [h]);
  return {
    mode: e,
    indicator: l,
    draft: h,
    count: h.length,
    max: o,
    atMax: v,
    dirty: b,
    hiddenCount: hu(h, r, i),
    isSelected: (B) => g.has(B),
    isDisabled: (B) => m.has(B),
    canToggle: (B) => !m.has(B) && (g.has(B) || !v),
    toggle: k,
    toggleGroup: T,
    setAll: x,
    clear: M,
    reset: N,
    commit: D,
    flush: K,
    cancel: N,
    groupState: w
  };
}
const kl = dn(null), pu = () => un(kl), Sl = du;
function vo({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ f(
    "span",
    {
      className: `ui-check-indicator ${n || r ? "ui-check-indicator-checked" : ""} ${t === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ E("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ E("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ f("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function Cl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", h = et(), p = _(16, 20, h), m = _(12, 14, h), g = _(12, 14, h), v = _(12, 16, h), b = _(10, 12, h), k = _(8, 10, h);
  return /* @__PURE__ */ E(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: k, padding: d ? `${b}px ${v}px` : void 0 },
      onClick: (x) => x.stopPropagation(),
      ...l ? { "data-theme": l } : {},
      children: [
        /* @__PURE__ */ f(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: n,
            disabled: t,
            onChange: (x) => e(x.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ f(vo, { checked: n, size: p, tone: u }) : /* @__PURE__ */ f("span", { className: "ui-checkbox-box", style: { width: p, height: p }, "aria-hidden": !0, children: n && /* @__PURE__ */ f("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ f("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ f("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const es = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", mu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", gu = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", yu = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", bu = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", vu = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", xu = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function wu(n) {
  if (!ot.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Nl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && Ge, d = c ? " delay-200" : "", h = c ? bu : mu, p = c ? vu : gu, m = c ? xu : yu, g = u && !t, v = !!e, b = r || !v, k = !g || v && !r, T = wu(n), [x, M] = re({ sig: T, node: n }), [N, D] = re(null);
  T !== x.sig && (M({ sig: T, node: n }), D(x.node)), fe(() => {
    if (N == null) return;
    const w = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(w);
  }, [N]);
  const K = N == null ? n : /* @__PURE__ */ E("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ f("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: N }, `out:${x.sig}`),
    /* @__PURE__ */ f("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${T}`)
  ] });
  return u ? /* @__PURE__ */ E(st, { children: [
    g ? /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: `grid min-w-0 ${es}${d} ${k ? `grid-cols-[1fr] ${p}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ f("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: K }) }) : /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: K }),
    /* @__PURE__ */ f("span", { "data-kit-label": !0, className: `grid min-w-0 ${es}${d} ${b ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${h}`}`, children: /* @__PURE__ */ f("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ f(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${b ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${b ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ E("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ f("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ f("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ f(st, { children: a });
}
const Tm = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Je({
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
  type: v = "button",
  children: b,
  onClick: k,
  onPointerDown: T,
  onPointerUp: x,
  onPointerCancel: M,
  disabled: N,
  ...D
}) {
  const K = Ht(), w = e ?? (K == null ? void 0 : K.mode) ?? "light", B = t ?? ou(K), F = En({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), J = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), U = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), X = "", ie = "", ae = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, de = "rounded", z = "rounded-[var(--ui-radius-btn)]", $ = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, L = {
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
  }, pe = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, A = {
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
  }, W = { base: `${ie} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, me = {
    light: {
      subtle: { base: `${X} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${ie} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: W,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${X} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${X} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${X} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${ie} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: W,
      outline: {
        base: `${X} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${X} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Re = D["data-state"] === "open", Q = me[w][n], Te = n === "primary" || n === "solid" ? J : n.startsWith("tab") ? U : F, ce = Ge ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, ne = _(6, 8, et()), C = _(28, 40, et()), j = B === "emerald" ? "emerald" : B ? "blue" : null, Y = t === "emerald" ? "emerald" : t ? "blue" : (K == null ? void 0 : K.identityAccent) ?? "zinc", be = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Ee = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Ne;
  if (n === "tab") {
    const I = $[w];
    Ne = `${de} ${r ? j ? L[j].active : I.active : j ? L[j][w === "light" ? "inactiveLight" : "inactiveDark"] : I.inactive}`;
  } else if (n === "tab-header") {
    const I = j ? r ? A[j].active : A[j].inactive : r ? pe.active : pe.inactive;
    Ne = `${de} ${I} ${Re ? j ? A[j].open : pe.open : ""}`;
  } else
    Ne = `${z} ${Q.base} ${Re ? Q.open : ""}`, r && (Ne = `${Ne} ${i === "neutral" ? be : Ee[i]}`);
  const ye = !!d && !o, Me = o ? { width: C, height: C, padding: 0, gap: 0 } : s === "minimal" ? { ...ce, gap: ye ? 0 : ne } : { ...Te, gap: ye ? 0 : ne }, Ae = mo(() => {
  }, N);
  return /* @__PURE__ */ f(
    "button",
    {
      type: v,
      "data-mode": w,
      "data-accent": K == null ? void 0 : K.accent,
      "data-surface": K == null ? void 0 : K.surface,
      "data-identity-accent": Y,
      className: `${ae} ${o ? "justify-center" : ""} ${ye ? "group" : ""} ${Ne} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: Me,
      disabled: N,
      onPointerDown: (I) => {
        Ae.onPointerDown(I), T == null || T(I);
      },
      onPointerUp: (I) => {
        Ae.onPointerUp(I), x == null || x(I);
      },
      onPointerCancel: (I) => {
        Ae.onPointerCancel(), M == null || M(I);
      },
      onClick: (I) => k == null ? void 0 : k(I),
      ...D,
      children: o ? b : /* @__PURE__ */ f(
        Nl,
        {
          icon: d,
          collapse: h,
          iconWithLabel: p,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: ne,
          reserve: u,
          roll: c,
          children: b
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
  const s = et(), l = i ?? _(14, 18, s);
  return r === "check" ? /* @__PURE__ */ f(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ f(sc, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ f(An, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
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
function Tl({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = et(), u = _(10, 14, a), c = _(6, 9, a), d = _(11, 13, a), h = s === "light" ? "light" : "dark", p = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
  return /* @__PURE__ */ E(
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
        /* @__PURE__ */ E(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              m,
              t > 0 && /* @__PURE__ */ E("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                t,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ f(
          Je,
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
          Je,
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
function sn(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const xo = dn("dark"), wo = () => un(xo), ko = dn({ "data-theme": "dark" }), ku = () => un(ko);
function So() {
  const n = et();
  return {
    padding: `${_(8, 12, n)}px ${_(12, 16, n)}px`,
    fontSize: `${_(12, 14, n)}px`,
    lineHeight: `${_(18, 22, n)}px`
  };
}
function Su() {
  const n = et();
  return {
    paddingLeft: `${_(12, 16, n) + _(10, 14, n)}px`
  };
}
function El() {
  const n = et();
  return {
    padding: `${_(6, 9, n)}px ${_(12, 16, n)}px ${_(2, 3, n)}px`,
    fontSize: `${_(10, 11, n)}px`,
    lineHeight: `${_(14, 16, n)}px`
  };
}
const Cu = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", ts = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Nu = (n) => n ? "text-xs" : "text-[10px]";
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
    headerPad: ts(e),
    headerText: `${ts(e)} font-semibold uppercase tracking-wider ${Nu(e)} ui-label`,
    // Item padding
    itemPad: Cu(e),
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
function Ml(n) {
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
const Co = dn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Hr = dn(null), No = () => un(Hr), Al = dn({ query: "", setQuery: () => {
} }), Tu = () => un(Al), Rl = dn(null), Eu = () => un(Rl), Mu = () => !0;
function Ai(n) {
  const e = S([]), [t, r] = re(-1), [i, o] = re(!1), [s, l] = re(0), a = se((h) => (e.current = [...e.current, h], l((p) => p + 1), () => {
    e.current = e.current.filter((p) => p !== h), l((p) => p + 1);
  }), []), u = se((h, p) => {
    r(h), o(p === "pointer");
  }, []), c = se(() => {
    o((h) => h && (r(-1), !1));
  }, []);
  return Ye(() => ({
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
function Il(n) {
  const e = No(), t = S(e);
  t.current = e;
  const r = S(null);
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
  const i = S(-1);
  i.current = e.highlightedIndex;
  const o = S(e);
  o.current = e;
  const s = S(n);
  s.current = n;
  const l = S(r);
  l.current = r;
  const a = S({ text: "", time: 0 }), u = S(!1);
  u.current || (u.current = !0, t.current = (c) => {
    var g, v, b, k, T, x;
    if (!s.current) return;
    const d = (g = l.current) == null ? void 0 : g.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const h = c.target;
    if (!!h && !!h.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const M = (b = (v = l.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : b.call(v, c);
      (!!((k = l.current) != null && k.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), M && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = c.key === "ArrowDown" ? 1 : -1, N = (i.current + M + m.length) % m.length;
        o.current.setHighlighted(N, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = i.current;
        M >= 0 && M < m.length && m[M].submenu && m[M].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (x = (T = l.current) == null ? void 0 : T.onCloseSub) == null || x.call(T);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = i.current;
        M >= 0 && M < m.length && m[M].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = Date.now(), N = (M - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: N, time: M }, !N) return;
        const D = i.current + 1;
        for (let K = 0; K < m.length; K++) {
          const w = (D + K) % m.length;
          if (m[w].label.toLowerCase().startsWith(N)) {
            o.current.setHighlighted(w, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Eo(n, e, t, r, i, o, s) {
  const l = S(e);
  l.current = e;
  const a = S(n);
  a.current = n;
  const u = S(i);
  u.current = i;
  const c = S(s == null ? void 0 : s.ignoreFields);
  c.current = s == null ? void 0 : s.ignoreFields;
  const d = S(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const h = S(!1);
  h.current || (h.current = !0, o.current = (p) => {
    if (!a.current || u.current) return;
    const m = r.current;
    if (m && m.contains(p.target)) return;
    if (d.current && (p.metaKey || p.ctrlKey) && p.key.toLowerCase() === "a") {
      p.preventDefault(), p.stopImmediatePropagation(), t.current(p);
      return;
    }
    if (c.current) {
      const v = p.target;
      if (v && v.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(p.key === "ArrowDown" || p.key === "ArrowUp" || p.key === "ArrowLeft" || p.key === "ArrowRight" || p.key === "Enter" || p.key === " " || p.key.length === 1 && !p.ctrlKey && !p.metaKey && !p.altKey) || (p.preventDefault(), p.stopImmediatePropagation(), t.current(p));
  });
}
function Mo(n, e) {
  const t = S(n);
  t.current = n;
  const r = S(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function _r({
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
  searchValue: v,
  onSearchValueChange: b,
  multiple: k
}) {
  const T = Ht(), x = bl(s, T), M = x.theme, [N, D] = re([]), [K, w] = re(null), B = mr(), F = fo(), J = S(null), U = S(null), X = S(n);
  X.current = n;
  const [ie, ae] = re(n), [de, z] = re(""), $ = h && v !== void 0, L = $ ? v : de, pe = $ ? b ?? (() => {
  }) : z, A = S(v ?? "");
  fe(() => {
    n || (A.current = v ?? "");
  }, [n, v]);
  const W = $ && L === A.current ? "" : L, me = sr(), Re = S(null), Q = et(), Te = {
    padding: `${_(8, 12, Q)}px ${_(12, 16, Q)}px`,
    fontSize: `${_(12, 14, Q)}px`
  }, [ce, ne] = re(0), C = h && !$;
  fe(() => {
    var Fe;
    if (!C || !n) return;
    const P = (Fe = U.current) == null ? void 0 : Fe.querySelector("[data-menu-items]");
    if (!P) return;
    const te = () => ne(P.offsetWidth - P.clientWidth);
    te();
    const ke = new ResizeObserver(te);
    return ke.observe(P), () => ke.disconnect();
  }, [n, C, L]);
  const j = Ye(() => {
    if (!h) return;
    const P = W.trim().toLowerCase();
    return P ? (te) => {
      var ke;
      return g ? g(P, te.label, te.group) : te.label.toLowerCase().includes(P) || (((ke = te.group) == null ? void 0 : ke.toLowerCase().includes(P)) ?? !1);
    } : Mu;
  }, [W, h, g]), Y = Ai(j), be = h && W.trim() !== "" && Y.items.length === 0, Ee = !!k, Ne = Y.allItems.map((P) => P.itemId).filter((P) => !!P), ye = Y.items.map((P) => P.itemId).filter((P) => !!P), Me = wl({
    mode: "draft",
    selectedIds: (k == null ? void 0 : k.selectedIds) ?? Sl,
    itemIds: Ne,
    visibleIds: ye,
    max: k == null ? void 0 : k.max,
    disabledIds: k == null ? void 0 : k.disabledIds,
    indicator: k == null ? void 0 : k.indicator,
    onCommit: k == null ? void 0 : k.onCommit
  }), Ae = S(Me.reset);
  Ae.current = Me.reset;
  const I = typeof (k == null ? void 0 : k.commitLabel) == "function" ? k.commitLabel(Me.count) : (k == null ? void 0 : k.commitLabel) ?? `Select ${Me.count}`;
  fe(() => {
    if (n)
      return ae(!0), $ || z(""), Y.setHighlighted(d ?? -1, "keyboard"), Ae.current(), gl(() => {
        t == null || t(!1), e == null || e();
      });
    D([]);
  }, [n, d, t, e]), fe(() => {
    if (!n || !F) return;
    const P = (te) => {
      if (te.pointerType !== "touch") return;
      const ke = te.target;
      ke && (U.current && U.current.contains(ke) || J.current && J.current.contains(ke) || ke instanceof Element && ke.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return F.addEventListener("pointerdown", P, { capture: !0 }), () => F.removeEventListener("pointerdown", P, { capture: !0 });
  }, [n, F, t, e]);
  const G = se(() => {
    const P = J.current;
    if (!P) return null;
    const te = P.getBoundingClientRect();
    return { left: te.left, top: te.top, width: te.width, height: te.height };
  }, []), V = Ei({
    visible: n,
    morph: a,
    anchor: G,
    onClosed: () => ae(!1)
  }), Ie = S(() => {
  }), xe = S(() => {
  }), ge = S(() => {
  }), tt = se((P) => {
    if (P.key === "Enter") {
      if (sn(P)) return !0;
      const te = Y.highlightedIndex, ke = Y.items[te >= 0 ? te : 0];
      return ke == null || ke.activate(), !0;
    }
    return P.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [Y, t, e]);
  To(n && N.length === 0, Y, Ie, {
    onFieldKey: tt,
    onSelectAll: Ee ? () => Me.setAll(!0) : void 0
  }), Mo(n, xe), Eo(n, Y, Ie, U, N.length > 0, ge, {
    ignoreFields: $,
    selectAll: Ee
  });
  const Xe = S(null), He = se((P) => {
    var te;
    if (P) {
      P.addEventListener("keydown", Ie.current, { capture: !0 }), P.addEventListener("wheel", xe.current, { passive: !1 });
      const ke = P.ownerDocument;
      Xe.current = ke, ke.addEventListener("keydown", ge.current, { capture: !0 }), $e(!0);
    } else
      (te = Xe.current) == null || te.removeEventListener("keydown", ge.current, { capture: !0 }), Xe.current = null, $e(!1);
    U.current = P, V(P);
  }, [V]), [je, It] = re({ top: 0, left: 0, maxH: dl, side: "bottom", ready: !1 }), [H, ee] = re(0), [Be, $e] = re(!1);
  fe(() => {
    n && J.current && ee(J.current.getBoundingClientRect().width);
  }, [n]), fl({
    anchorRef: J,
    panelRef: U,
    open: n && Be,
    maxHeight: c,
    onPosition: It
  }), fe(() => {
    var P;
    if (je.ready && n) {
      if (h) {
        (P = Re.current ?? J.current) == null || P.focus();
        return;
      }
      const te = U.current;
      te && te.ownerDocument.activeElement !== te && !te.contains(te.ownerDocument.activeElement) && te.focus();
    }
  }, [je.ready, n, h]), fe(() => {
    if (!n || !h) return;
    if (Y.items.length === 0) {
      Y.highlightedIndex !== -1 && Y.setHighlighted(-1, "keyboard");
      return;
    }
    const P = Y.highlightedIndex;
    (P < 0 || P >= Y.items.length) && Y.setHighlighted(0, "keyboard");
  }, [n, L, h, Y.items.length]), Ze(() => {
    var te;
    if (!n || Y.highlightedIndex < 0 || Y.pointerDriven) return;
    const P = (te = U.current) == null ? void 0 : te.querySelector(`[data-ei="${Y.highlightedIndex}"]`);
    bn(P, "nearest");
  }, [n, Y.highlightedIndex, Y.pointerDriven]);
  const yt = se((P) => {
    if (!(!P && !X.current)) {
      if (!P && We.current) {
        if ($) return;
        nt.current = !0;
      }
      t ? t(P) : P || e == null || e();
    }
  }, [t, e]), bt = S(ie);
  bt.current = ie;
  const We = S(!1), nt = S(!1), $t = se(() => {
    if (!X.current && bt.current) {
      if (nt.current) {
        nt.current = !1, We.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), ht = ot.isValidElement(r) ? r : null, rt = S(!1), Ot = se(() => {
    const P = J.current;
    P && (rt.current = !0, P.focus(), setTimeout(() => {
      rt.current = !1;
    }, 0));
  }, []), Ct = ht ? ot.cloneElement(ht, {
    ref: (P) => {
      J.current = P;
      const te = ht.props.ref;
      typeof te == "function" ? te(P) : te && (te.current = P);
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
      "aria-controls": n ? `${me}-content` : void 0,
      "aria-activedescendant": n && Y.highlightedIndex >= 0 ? `${me}-opt-${Y.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (P) => {
      var te, ke;
      (ke = (te = ht.props).onPointerDownCapture) == null || ke.call(te, P), We.current = !0, nt.current = !1, setTimeout(() => {
        We.current = !1;
      }, 0);
    },
    onPointerDown: (P) => {
      var te, ke;
      if ((ke = (te = ht.props).onPointerDown) == null || ke.call(te, P), $) {
        P.preventDefault();
        const Fe = X.current;
        Fe || t == null || t(!0);
        const dt = J.current;
        dt == null || dt.focus(), !Fe && dt instanceof HTMLInputElement && dt.select();
      } else !X.current && bt.current && !nt.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (P) => {
      var te, ke;
      (ke = (te = ht.props).onKeyDownCapture) == null || ke.call(te, P), $ && P.key === " " && P.stopPropagation();
    },
    onClick: (P) => {
      var te, ke;
      (ke = (te = ht.props).onClick) == null || ke.call(te, P), $t();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (P) => {
      var te, ke;
      if (rt.current) {
        rt.current = !1;
        return;
      }
      (ke = (te = ht.props).onFocus) == null || ke.call(te, P);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (P) => {
      var ke, Fe, dt, Et;
      if ((Fe = (ke = ht.props).onBlur) == null || Fe.call(ke, P), !$ || !X.current) return;
      const te = P.relatedTarget;
      te && ((dt = U.current) != null && dt.contains(te) || (Et = J.current) != null && Et.contains(te)) || setTimeout(() => {
        var Lt;
        const vt = J.current;
        if (!vt || !X.current) return;
        const Zt = vt.ownerDocument.activeElement;
        Zt && (vt.contains(Zt) || (Lt = U.current) != null && Lt.contains(Zt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (P) => {
      var te, ke;
      if ((ke = (te = ht.props).onKeyDown) == null || ke.call(te, P), !(!$ || !X.current)) {
        if (P.key === "ArrowDown" || P.key === "ArrowUp") {
          P.preventDefault();
          const Fe = Y.items;
          if (Fe.length === 0) return;
          const dt = P.key === "ArrowDown" ? 1 : -1, Et = (Y.highlightedIndex + dt + Fe.length) % Fe.length;
          Y.setHighlighted(Et, "keyboard");
        } else if (P.key === "Enter") {
          if (P.preventDefault(), sn(P)) return;
          const Fe = Y.highlightedIndex, dt = Y.items[Fe >= 0 ? Fe : 0];
          dt == null || dt.activate();
        }
      }
    }
  }) : r, Ft = /* @__PURE__ */ E("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ E("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      W.trim(),
      "”"
    ] }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Dt = C || Ee, pt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] min-w-0 ${Dt ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return fe(() => {
    if (!n || !Be) return;
    const P = U.current;
    if (!P) return;
    const te = P.querySelector("[data-menu-items]") ?? P;
    return bo(te);
  }, [n, Be, Dt]), /* @__PURE__ */ E(Qe.Root, { open: n || ie, onOpenChange: yt, modal: !1, children: [
    /* @__PURE__ */ f(Qe.Trigger, { asChild: !0, children: Ct }),
    /* @__PURE__ */ f(Qe.Portal, { container: B ?? void 0, children: /* @__PURE__ */ f(xo.Provider, { value: M, children: /* @__PURE__ */ f(ko.Provider, { value: x.attrs, children: /* @__PURE__ */ f(Co.Provider, { value: { chain: N, setChain: D, morph: a, keyboardOpened: K, setKeyboardOpened: w }, children: /* @__PURE__ */ f(Hr.Provider, { value: Y, children: /* @__PURE__ */ f(Al.Provider, { value: { query: L, setQuery: pe }, children: /* @__PURE__ */ f(kl.Provider, { value: Ee ? Me : null, children: /* @__PURE__ */ f(Rl.Provider, { value: me, children: /* @__PURE__ */ E(
      Qe.Content,
      {
        id: `${me}-content`,
        ref: He,
        tabIndex: $ ? void 0 : -1,
        ...x.attrs,
        "data-ui-fixed": !0,
        className: `${pt} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: je.left,
          top: je.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : H || void 0,
          maxHeight: je.maxH,
          visibility: je.ready ? "visible" : "hidden"
        },
        onPointerLeave: Y.pointerLeave,
        onPointerDownOutside: (P) => {
          const te = P.target;
          te != null && te.closest('[role="menu"], [data-radix-menu-content]') && P.preventDefault(), te && J.current && J.current.contains(te) && P.preventDefault();
        },
        onInteractOutside: (P) => {
          P.type === "dismissableLayer.focusOutside" && N.length > 0 && P.preventDefault();
        },
        onFocusCapture: $ ? (P) => {
          P.target === P.currentTarget && (P.stopPropagation(), Ot());
        } : void 0,
        onFocusOutside: $ ? (P) => {
          var ke;
          const te = P.target;
          te && (te === J.current || (ke = J.current) != null && ke.contains(te)) && P.preventDefault();
        } : void 0,
        onCloseAutoFocus: $ ? (P) => {
          P.preventDefault(), Ot();
        } : void 0,
        children: [
          C && /* @__PURE__ */ f("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: ce }, children: /* @__PURE__ */ E("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Te, children: [
            m !== null && /* @__PURE__ */ f("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ f(Ar, {}) : m }),
            /* @__PURE__ */ f(
              "input",
              {
                ref: Re,
                value: L,
                onChange: (P) => pe(P.target.value),
                placeholder: p ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            L ? /* @__PURE__ */ f(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (P) => P.stopPropagation(),
                onClick: () => {
                  var P;
                  pe(""), (P = Re.current) == null || P.focus();
                },
                children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ f("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Dt ? /* @__PURE__ */ E("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            l,
            be && Ft
          ] }) : /* @__PURE__ */ E(st, { children: [
            l,
            be && Ft
          ] }),
          Ee && (k == null ? void 0 : k.footer) !== !1 && /* @__PURE__ */ f(
            Tl,
            {
              count: Me.count,
              max: k == null ? void 0 : k.max,
              hiddenCount: (k == null ? void 0 : k.hiddenNote) === !1 ? 0 : Me.hiddenCount,
              clear: (k == null ? void 0 : k.clear) !== !1,
              theme: M,
              onClear: Me.clear,
              hero: {
                label: I,
                onClick: () => {
                  Me.commit(), yt(!1);
                },
                disabled: Me.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Au({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = mo(() => o(n.id));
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
function Em({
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
  align: v,
  label: b,
  header: k,
  itemLabel: T,
  trigger: x,
  minItems: M = 1,
  itemRender: N,
  morph: D = !0,
  contentClassName: K
}) {
  const w = Br(), B = So(), [F, J] = re(null), [U, X] = re(""), ie = S(U);
  ie.current = U;
  const ae = S(null), de = S(null), [z, $] = re(null), L = se((Q) => {
    de.current = Q, $(Q);
  }, []), pe = vl({
    open: n,
    scroller: () => de.current,
    row: () => {
      var Q;
      return ((Q = de.current) == null ? void 0 : Q.querySelector('[data-active="1"]')) ?? null;
    }
  });
  fe(() => {
    if (!n) return;
    const Q = (ce) => {
      var Ne, ye;
      const ne = ce.target;
      if (ne && ne.closest("input, textarea, [contenteditable]")) {
        if (F && ne === ae.current)
          if (ce.key === "Enter") {
            if (ce.preventDefault(), ce.stopImmediatePropagation(), sn(ce)) return;
            W();
          } else ce.key === "Escape" && (ce.preventDefault(), ce.stopImmediatePropagation(), me());
        return;
      }
      const C = (Ne = de.current) == null ? void 0 : Ne.closest(".ui-menu");
      if (!C || !C.contains(ce.target)) return;
      const j = C.ownerDocument, Y = [...C.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], be = [...C.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Ee = [...Y, ...be];
      if (ce.key === "ArrowDown" || ce.key === "ArrowUp") {
        ce.preventDefault(), ce.stopImmediatePropagation();
        const Me = j.activeElement;
        let Ae = Me ? Ee.indexOf(Me) : -1;
        if (Ae < 0 && Me) {
          const Ie = Me.closest("[data-im-row]"), xe = Ie == null ? void 0 : Ie.querySelector('[role="menuitem"]:first-child');
          xe && (Ae = Y.indexOf(xe));
        }
        const I = ce.key === "ArrowDown" ? 1 : -1, G = Ae < 0 ? I === 1 ? 0 : Ee.length - 1 : (Ae + I + Ee.length) % Ee.length, V = Ee[G];
        V == null || V.focus({ preventScroll: !0 }), bn((V == null ? void 0 : V.closest("[data-im-row]")) ?? V, "nearest", de.current);
        return;
      }
      if (ce.key === "ArrowLeft" || ce.key === "ArrowRight") {
        const Me = j.activeElement, Ae = Me == null ? void 0 : Me.closest("[data-im-row]");
        if (!Ae) return;
        ce.preventDefault(), ce.stopImmediatePropagation();
        const I = [...Ae.querySelectorAll('[role="menuitem"]')].slice(1);
        if (I.length === 0) return;
        const G = Me && Ae.contains(Me) ? I.indexOf(Me) : -1, V = ce.key === "ArrowRight" ? 1 : -1, Ie = G < 0 ? 0 : (G + V + I.length) % I.length;
        (ye = I[Ie]) == null || ye.focus({ preventScroll: !0 });
        return;
      }
    }, Te = (z == null ? void 0 : z.ownerDocument) ?? null;
    return Te == null || Te.addEventListener("keydown", Q, { capture: !0 }), () => Te == null ? void 0 : Te.removeEventListener("keydown", Q, { capture: !0 });
  }, [n, F, z]), fe(() => {
    if (!F) return;
    const Q = t.find((C) => C.id === F);
    Q && !U && X(Q.name);
    const Te = requestAnimationFrame(() => {
      const C = ae.current;
      C && (C.focus(), C.select());
    });
    let ce = 0;
    const ne = window.setInterval(() => {
      const C = ae.current;
      if (ce++, !C || ce > 12) {
        clearInterval(ne);
        return;
      }
      C.ownerDocument.activeElement !== C && (C.focus(), C.select());
    }, 50);
    return () => {
      cancelAnimationFrame(Te), clearInterval(ne);
    };
  }, [F]), fe(() => {
    if (F) {
      const Q = t.find((Te) => Te.id === F);
      Q && !U && X(Q.name);
    }
  }, [F, t]);
  const A = (Q, Te) => {
    J(Q), X(Te);
  }, W = () => {
    F && ie.current.trim() && o(F, ie.current.trim()), J(null);
  }, me = () => {
    J(null);
  }, Re = T || k.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ E(_r, { open: n, onOpenChange: (Q) => {
    Q ? (J(null), X("")) : (F && U.trim() && o(F, U.trim()), J(null), X("")), (!Q || !m) && e(Q);
  }, width: "w-80", theme: g, align: v, trigger: x, morph: D, contentClassName: K, children: [
    /* @__PURE__ */ f("div", { className: `shrink-0 ${w.headerText}`, children: k }),
    /* @__PURE__ */ f("div", { ref: L, "data-im-list": !0, onPointerEnter: pe.engage, onPointerDown: pe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((Q) => {
      const Te = Q.id === r, ce = F === Q.id;
      return /* @__PURE__ */ f("div", { "data-im-row": Q.id, "data-active": Te ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${Te || ce ? w.rowActiveBg : w.rowHoverBg} ${F && !ce ? "opacity-40 pointer-events-none" : ""}`, children: ce ? /* @__PURE__ */ E(st, { children: [
        /* @__PURE__ */ f("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ f(
          "input",
          {
            ref: ae,
            autoFocus: !0,
            value: U,
            onChange: (ne) => X(ne.target.value),
            onKeyDown: (ne) => {
              if (ne.key === "Enter") {
                if (ne.preventDefault(), ne.stopPropagation(), sn(ne)) return;
                W();
              }
              ne.key === "Escape" && (ne.preventDefault(), ne.stopPropagation(), me());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: B
          }
        ) }),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${w.editConfirm}`,
            onSelect: (ne) => {
              ne.preventDefault(), W();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ f(An, { className: w.btnIcon })
          }
        ),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${w.editCancel}`,
            onSelect: (ne) => {
              ne.preventDefault(), me();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ f(jn, { className: w.btnIcon })
          }
        )
      ] }) : /* @__PURE__ */ E(st, { children: [
        /* @__PURE__ */ f(
          Au,
          {
            item: Q,
            isActive: Te,
            itemSize: B,
            itemRender: N,
            closeOnSelect: p,
            onSelect: i,
            d: w
          }
        ),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Te ? w.btnActive : w.btnBase}`,
            onSelect: (ne) => {
              ne.preventDefault(), A(Q.id, Q.name);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ f(Js, { className: w.btnIcon })
          }
        ),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Te ? w.btnActive : w.btnBase}`,
            onSelect: (ne) => {
              ne.preventDefault();
              const C = s(Q.id);
              C && A(C, `${Q.name} Copy`);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ f(Ys, { className: w.btnIcon })
          }
        ),
        /* @__PURE__ */ f(
          Qe.Item,
          {
            className: `shrink-0 ${w.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= M ? w.btnDisabled : Te ? w.btnDangerActive : w.btnDanger}`,
            onSelect: (ne) => {
              ne.preventDefault(), l(Q.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= M,
            children: /* @__PURE__ */ f(si, { className: w.btnIcon })
          }
        )
      ] }) }, Q.id);
    }) }),
    /* @__PURE__ */ E("div", { className: `shrink-0 ${F ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ E(st, { children: [
        /* @__PURE__ */ f(Qe.Separator, { className: w.separator }),
        /* @__PURE__ */ E(
          Qe.Item,
          {
            className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
            onSelect: (Q) => {
              Q.preventDefault(), d();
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
      a && /* @__PURE__ */ E(
        Qe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (Q) => {
            Q.preventDefault();
            const Te = a();
            Te && A(Te, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ f(Ci, { className: `${w.btnIcon} ${w.icon}` }),
            "New ",
            Re
          ]
        }
      ),
      u && /* @__PURE__ */ E(
        Qe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (Q) => {
            Q.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ E("svg", { className: `${w.btnIcon} ${w.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ E(
        Qe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (Q) => {
            Q.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ E("svg", { className: `${w.btnIcon} ${w.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      h && /* @__PURE__ */ E(
        Qe.Item,
        {
          className: `w-full text-left ${w.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${w.itemDefault} ui-row`,
          onSelect: (Q) => {
            Q.preventDefault(), h();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ f(si, { className: `${w.btnIcon} ${w.icon}` }),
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
  const h = Br(), p = So(), m = El(), g = S(!1), v = S(null), b = pu(), k = !!b && d !== void 0, T = b && d !== void 0 ? b.isSelected(d) : l, x = t || (b && d !== void 0 ? !b.canToggle(d) : !1), M = () => {
    x || (b && d !== void 0 ? b.toggle(d) : n());
  }, N = mo(M, x), { myIndex: D, highlighted: K, setPointer: w, api: B } = Il({
    label: () => Ml(o),
    activate: M,
    disabled: x,
    group: c,
    itemId: d
  }), { query: F } = Tu(), J = F.trim() !== "" && D < 0, U = Eu(), X = c == null ? void 0 : c.trim(), ie = !!X && D >= 0 && (D === 0 || (($ = B == null ? void 0 : B.items[D - 1]) == null ? void 0 : $.group) !== X), ae = X && b ? ((B == null ? void 0 : B.items) ?? []).filter((L) => L.group === X && L.itemId).map((L) => L.itemId).filter((L) => !b.isDisabled(L)) : [], de = b && ae.length > 0 ? b.groupState(ae) : "none", z = r === "danger" ? h.itemDanger : h.itemDefault;
  return /* @__PURE__ */ E(st, { children: [
    ie && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ f("div", { "data-sticky-header": !0, children: /* @__PURE__ */ f(
      "div",
      {
        "data-menu-group": X,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${b && ae.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: b && ae.length > 0 ? /* @__PURE__ */ E("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${X}`,
              onMouseDown: (L) => L.preventDefault(),
              onClick: () => b.toggleGroup(ae),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ f(
                fi,
                {
                  checked: de === "all",
                  indeterminate: de === "some",
                  indicator: b.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: X })
        ] }) : X
      }
    ) }),
    /* @__PURE__ */ E(
      Qe.Item,
      {
        ref: v,
        id: U && D >= 0 ? `${U}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ...k ? { role: "menuitemcheckbox", "aria-checked": T } : {},
        style: { ...p, display: J ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${z} ${k ? "" : l ? "ui-item-selected" : ""} ${K ? "ui-item-highlighted" : ""} ${x ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (L) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (N.takeGhost()) {
            L.preventDefault();
            return;
          }
          if (N.suppressSelect()) {
            (s || k) && L.preventDefault();
            return;
          }
          if (k) {
            L.preventDefault(), b && d !== void 0 && b.toggle(d);
            return;
          }
          s && L.preventDefault(), n();
        },
        onClick: N.onClick,
        onPointerDown: N.onPointerDown,
        onPointerUp: N.onPointerUp,
        onPointerCancel: N.onPointerCancel,
        onPointerEnter: () => {
          w(D);
        },
        onTouchStart: () => {
        },
        disabled: x,
        children: [
          k && /* @__PURE__ */ f(fi, { checked: T, disabled: x, indicator: b.indicator }),
          e && /* @__PURE__ */ f("span", { className: `${h.icon} shrink-0`, children: e }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ f("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ f(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${h.rightAction}`,
              title: a.title,
              onPointerDown: (L) => {
                L.stopPropagation(), L.preventDefault(), g.current = !0, a.onClick();
              },
              onPointerUp: (L) => L.stopPropagation(),
              onClick: (L) => {
                L.stopPropagation(), L.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function Ru({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: h } = un(Co), p = a.includes(n), m = l ?? "replace", g = Ge && m === "accordion", v = Ge && m === "replace", b = a[a.length - 1] === n;
  wo();
  const k = ku(), T = mr(), x = S(null), M = S(null), N = S(null), D = S(null), K = S(0), w = S(0), B = S(null), [F, J] = re(p), [U, X] = re(!1), ie = !p && F;
  fe(() => {
    p && J(!0);
  }, [p]);
  const ae = () => u((I) => {
    const G = I.indexOf(n);
    return G >= 0 ? I.slice(0, G) : I;
  }), de = (I, G) => {
    var Xe;
    const V = (Xe = x.current) == null ? void 0 : Xe.ownerDocument;
    if (!V) return;
    let Ie = 0;
    const xe = () => {
      V.removeEventListener("click", ge, !0), V.removeEventListener("pointerdown", tt, !0), Ie && window.clearTimeout(Ie);
    }, ge = (He) => {
      if (Math.hypot(He.clientX - I, He.clientY - G) > 14) {
        xe();
        return;
      }
      const je = He.target;
      if (je != null && je.closest('[role="menuitem"]')) {
        xe();
        return;
      }
      He.preventDefault(), He.stopImmediatePropagation(), xe();
    }, tt = () => xe();
    V.addEventListener("click", ge, !0), V.addEventListener("pointerdown", tt, !0), Ie = window.setTimeout(xe, 600);
  }, z = () => {
    if (v && nr(c)) {
      const I = M.current, G = D.current;
      if (I && G && I.isConnected && G.isConnected) {
        const V = I.getBoundingClientRect();
        delete G.dataset.submenuOpen, delete G.dataset.submenuInert, I.style.visibility = "hidden", di(w, G, V);
      }
    }
    ae();
  }, $ = Ai(), L = No(), pe = S(L);
  pe.current = L;
  const A = S(null);
  fe(() => {
    var G;
    const I = {
      label: e,
      activate: () => {
        h(n), u((V) => V.includes(n) ? V : [...V, n]);
      },
      submenu: !0
    };
    return A.current = I, (G = pe.current) == null ? void 0 : G.register(I);
  }, []);
  const W = L && A.current ? L.items.indexOf(A.current) : -1, me = W >= 0 && W === L.highlightedIndex, Re = se(() => {
    const I = x.current;
    if (!I) return null;
    const G = I.getBoundingClientRect();
    return { left: G.left, top: G.top, width: G.width, height: G.height };
  }, []), Q = Ei({
    visible: p,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !v,
    anchor: Re,
    onClosed: () => J(!1)
  }), Te = S(() => {
  }), ce = S(() => {
  }), ne = S(() => {
  });
  To(p && b, $, Te, {
    onCloseSub: () => {
      z(), L && W >= 0 && L.setHighlighted(W, "keyboard");
    }
  });
  const C = S(d);
  C.current = d, fe(() => {
    p && (C.current === n ? ($.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var I;
      return (I = M.current) == null ? void 0 : I.focus();
    }), h(null)) : $.setHighlighted(-1, "keyboard"));
  }, [p]), Mo(p, ce), Eo(p, $, Te, M, !b, ne), fe(() => {
    if (!g || !p) return;
    const I = x.current, G = (I == null ? void 0 : I.closest("[data-submenu-panel]")) ?? (I == null ? void 0 : I.closest('[role="menu"]'));
    if (G)
      return G.dataset.submenuOpen = "accordion", () => {
        delete G.dataset.submenuOpen;
      };
  }, [g, p]);
  const [j, Y] = re(null);
  Ze(() => {
    const I = M.current;
    if (!I) return;
    const G = () => {
      const xe = N.current;
      if (!xe) {
        I.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ge = getComputedStyle(xe), tt = (parseFloat(ge.top) || 0) + xe.getBoundingClientRect().height + (parseFloat(ge.marginBottom) || 0);
      I.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, tt)}px`);
    };
    G();
    const V = N.current;
    if (!V) return () => {
      I.style.removeProperty("--ui-submenu-sticky-top");
    };
    const Ie = new ResizeObserver(G);
    return Ie.observe(V), () => {
      Ie.disconnect(), I.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [p, j, U]), fe(() => {
    if (!p || !U) return;
    const I = M.current;
    if (I)
      return bo(I);
  }, [p, U, j]), Ze(() => {
    if (!p || !Ge || g) {
      Y(null);
      return;
    }
    const I = x.current, G = I == null ? void 0 : I.closest('[role="menu"]');
    if (!I || !G) return;
    D.current = G;
    const V = I.getBoundingClientRect(), Ie = G.getBoundingClientRect(), xe = parseInt(getComputedStyle(G).zIndex, 10) || 0;
    Y({
      presentation: "replace",
      sideOffset: Ie.left - V.right,
      alignOffset: Ie.top - V.top,
      width: Ie.width,
      childZ: xe + 2
    }), G.dataset.submenuOpen = "replace", M.current && nr(c) && (M.current.style.visibility = "hidden");
    const ge = window.setTimeout(() => {
      G.isConnected && (G.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ge), delete G.dataset.submenuOpen, delete G.dataset.submenuInert, D.current === G && (D.current = null);
    };
  }, [p, m]), Ze(() => {
    if (!p || !v || !j || !U || !nr(c)) return;
    const I = M.current, G = D.current;
    if (!I || !G) return;
    I.style.visibility = "hidden";
    let V = 0, Ie = 0;
    return V = requestAnimationFrame(() => {
      Ie = requestAnimationFrame(() => {
        if (!I.isConnected || !G.isConnected) return;
        const xe = G.getBoundingClientRect();
        !xe.width || !xe.height || (I.style.visibility = "visible", di(K, I, xe));
      });
    }), () => {
      cancelAnimationFrame(V), cancelAnimationFrame(Ie);
    };
  }, [p, v, j, U]), ot.useLayoutEffect(() => {
    var G;
    if (!p || $.highlightedIndex < 0 || $.pointerDriven) return;
    const I = (G = M.current) == null ? void 0 : G.querySelector(`[data-ei="${$.highlightedIndex}"]`);
    bn(I, "nearest", M.current);
  }, [p, $.highlightedIndex, $.pointerDriven]);
  const be = S(null), Ee = se((I) => {
    var G;
    if (I) {
      I.addEventListener("keydown", Te.current, { capture: !0 }), I.addEventListener("wheel", ce.current, { passive: !1 });
      const V = I.ownerDocument;
      be.current = V, V.addEventListener("keydown", ne.current, { capture: !0 });
    } else
      (G = be.current) == null || G.removeEventListener("keydown", ne.current, { capture: !0 }), be.current = null;
    M.current = I, X(!!I), Q(I);
  }, [Q]), Ne = et(), ye = { padding: `${_(8, 12, Ne)}px ${_(12, 16, Ne)}px`, fontSize: _(12, 14, Ne) }, Me = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${me ? " ui-item-highlighted" : ""}${ie ? " ui-sub-closing" : ""}`, Ae = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ E(Qe.Sub, { open: p || F, onOpenChange: (I) => u((G) => {
    if (!I) {
      const V = G.indexOf(n);
      return V >= 0 ? G.slice(0, V) : G;
    }
    return G.includes(n) ? G : [...G, n];
  }), children: [
    /* @__PURE__ */ E(
      Qe.SubTrigger,
      {
        ref: x,
        "data-ei": W >= 0 ? W : void 0,
        "data-submenu-header": Ge ? "true" : void 0,
        style: ye,
        className: Me,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          L && W >= 0 && L.setHighlighted(W, "pointer");
        },
        onPointerDown: (I) => {
          I.pointerType === "pen" ? (I.preventDefault(), u((G) => p ? G.slice(0, G.indexOf(n)) : [...G, n])) : v && I.pointerType === "touch" && (B.current = { x: I.clientX, y: I.clientY });
        },
        onPointerUp: (I) => {
          if (!v || I.pointerType !== "touch") return;
          const G = B.current;
          B.current = null, !(!G || p) && (Math.hypot(I.clientX - G.x, I.clientY - G.y) > 8 || (h(null), de(I.clientX, I.clientY), u((V) => V.includes(n) ? V : [...V, n])));
        },
        onPointerCancel: () => {
          B.current = null;
        },
        onClick: (I) => {
          if (pl(I.currentTarget, I)) {
            I.preventDefault();
            return;
          }
          !g || !p || (I.preventDefault(), I.stopPropagation(), z());
        },
        children: [
          i === "left" && /* @__PURE__ */ f(li, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ E("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ f("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ f(li, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && p && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ f("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ f(Qe.Portal, { container: T ?? void 0, children: /* @__PURE__ */ f(
      Qe.SubContent,
      {
        ref: Ee,
        ...k,
        "data-submenu-content": !0,
        "data-submenu-presentation": j == null ? void 0 : j.presentation,
        className: Ae,
        align: j ? "start" : void 0,
        sideOffset: j ? j.sideOffset : 8,
        alignOffset: j ? j.alignOffset : -4,
        collisionPadding: 8,
        style: j ? { width: j.width, zIndex: j.childZ } : void 0,
        onPointerLeave: $.pointerLeave,
        onFocusOutside: (I) => {
          const G = I.target, V = M.current;
          if (!G || !V) return;
          const Ie = G.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!Ie) return;
          if (V.contains(G) || V.contains(Ie)) {
            I.preventDefault();
            return;
          }
          const xe = Ie.getAttribute("aria-labelledby"), ge = xe ? G.ownerDocument.getElementById(xe) : null;
          ge && V.contains(ge) && I.preventDefault();
        },
        children: /* @__PURE__ */ E(Hr.Provider, { value: $, children: [
          j && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ f(
            "div",
            {
              ref: N,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ f(
                Zn,
                {
                  keepOpen: !0,
                  onClick: z,
                  icon: /* @__PURE__ */ f(Us, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Vn = 8, Mm = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = Ht(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? bl(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, h = et(), p = _(12, 14, h), m = S(null), g = Fr(), [v, b] = re(!1), [k, T] = re([]), [x, M] = re(null), N = Ai();
  fe(() => {
    if (n)
      return N.setHighlighted(-1, "keyboard"), gl(r);
  }, [n, r]);
  const D = S({ left: e, top: t });
  n && (D.current = { left: e, top: t });
  const K = se(() => ({ left: D.current.left, top: D.current.top, width: 0, height: 0 }), []), w = Ei({
    visible: !0,
    morph: a,
    anchor: K,
    cloneOnUnmount: !0
  }), B = S(() => {
  }), F = S(() => {
  }), J = S(() => {
  });
  To(n, N, B), Ze(() => {
    if (!n || N.highlightedIndex < 0 || N.pointerDriven) return;
    const de = m.current;
    bn(
      de == null ? void 0 : de.querySelector(`[data-ei="${N.highlightedIndex}"]`),
      "nearest",
      de
    );
  }, [n, N.highlightedIndex, N.pointerDriven]), Mo(n, F), Eo(n, N, B, m, k.length > 0, J);
  const U = S(null), X = se((de) => {
    var z;
    if (de) {
      de.addEventListener("keydown", B.current, { capture: !0 }), de.addEventListener("wheel", F.current, { passive: !1 });
      const $ = de.ownerDocument;
      U.current = $, $.addEventListener("keydown", J.current, { capture: !0 });
    } else
      (z = U.current) == null || z.removeEventListener("keydown", J.current, { capture: !0 }), U.current = null;
    m.current = de, b(!!de), w(de);
  }, [w]), [ie, ae] = re(null);
  return Ze(() => {
    var C;
    if (!n || !v || !m.current) return;
    const de = m.current, z = de.offsetWidth, $ = de.offsetHeight, L = g ?? null, pe = L ? cl(L) : { x: 0, y: 0, width: 0, height: 0 }, A = L ? ul(L.document) : { left: 0, right: 0, top: 0, bottom: 0 }, W = (C = o == null ? void 0 : o.current) == null ? void 0 : C.getBoundingClientRect(), me = (W ? W.right : pe.x + pe.width) - A.right, Re = (W ? W.bottom : pe.y + pe.height) - A.bottom, Q = (W ? W.left : pe.x) + A.left, Te = (W ? W.top : pe.y) + A.top;
    let ce = Math.max(Te + Vn, D.current.top), ne = Math.max(Q + Vn, D.current.left);
    ne + z > me && (ne = Math.max(Q + Vn, me - z - Vn)), ce + $ > Re && (ce = Math.max(Te + Vn, Re - $ - Vn)), ae({ left: ne, top: ce });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ E(Qe.Root, { open: n, onOpenChange: (de) => {
    de || r();
  }, modal: !1, children: [
    /* @__PURE__ */ f(Qe.Trigger, { asChild: !0, children: /* @__PURE__ */ f("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ f(Qe.Portal, { children: /* @__PURE__ */ f(xo.Provider, { value: d, children: /* @__PURE__ */ f(ko.Provider, { value: c.attrs, children: /* @__PURE__ */ f(Co.Provider, { value: { chain: k, setChain: T, morph: a, keyboardOpened: x, setKeyboardOpened: M }, children: /* @__PURE__ */ f(Hr.Provider, { value: N, children: /* @__PURE__ */ f(
      Qe.Content,
      {
        ref: X,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: p,
          left: (ie == null ? void 0 : ie.left) ?? D.current.left,
          top: (ie == null ? void 0 : ie.top) ?? D.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: N.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Am = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = et(), a = { padding: `${_(8, 12, l)}px ${_(12, 16, l)}px`, fontSize: _(12, 14, l) }, u = No(), c = S(u);
  c.current = u;
  const d = S(null), h = ml();
  fe(() => {
    var v;
    const g = { label: Ml(s), activate: () => {
      r || n();
    } };
    return d.current = g, (v = c.current) == null ? void 0 : v.register(g);
  }, []);
  const p = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && p >= 0 && p === u.highlightedIndex;
  return /* @__PURE__ */ E(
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
}, Rm = () => /* @__PURE__ */ f(Qe.Separator, { className: "ui-sep my-1" }), Im = (n) => /* @__PURE__ */ f(Ru, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Ue = 8, $l = "[data-modal-stack]", ni = 0.94;
function ns({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ f(
    Pn.Close,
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
function Jn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Sn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function Iu(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${ni})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Rt}ms ${Rn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Rt + 60));
    });
  });
}
function rs(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - ni, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * ni, height: i.height * ni };
  e.style.transition = `transform ${Rt}ms ${Rn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = sl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Rt + 60);
}
function Hi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Kt(t) && t !== n && t.matches($l) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Vr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Kt(t) && t !== n && t.matches($l) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Dl({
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
  const g = Ht(), v = go(
    { mode: h, accent: m, surface: p, context: "surface" },
    g
  ), b = v.mode, k = v.surface, T = v.accent, x = S(null), M = S(null), N = S(null), D = et(), K = _(20, 24, D), w = _(10, 12, D), B = _(12, 14, D), F = _(14, 16, D), J = _(20, 24, D), U = _(20, 24, D), X = _(20, 24, D), ie = _(14, 16, D), ae = _(16, 20, D), de = _(36, 44, D), z = -(de - Math.round(B * 1.42)) / 2, $ = -(de - Math.round(F * 1.42)) / 2, L = -(de - ie) / 2, pe = -(de - ae) / 2, A = _(10, 12, D), W = _(12, 14, D), me = _(8, 10, D), Re = _(4, 6, D), Q = { padding: `${w}px ${K}px` }, Te = { fontSize: B }, ce = { padding: `${U}px ${J}px 16px ${J}px` }, ne = { fontSize: F }, C = { padding: `0 ${J}px 16px` }, j = { padding: `${X}px ${J}px` }, Y = { fontSize: A, padding: `${Re}px ${me}px` }, [be, Ee] = re(!1), Ne = S(null), ye = se((R) => {
    x.current = R, R && (Ne.current = R), Ee(R !== null);
  }, []), Me = mr(), Ae = Fr(), I = S(Ae);
  I.current = Ae;
  const G = S(null), V = S(!1), [Ie, xe] = re(null), ge = S(null), tt = S(!1), Xe = S(!1), He = S(0), je = S({ w: 0, h: 0 }), It = S(!1), [H, ee] = re(!1), [Be, $e] = re(!1), yt = S(0), bt = S(!1), [We, nt] = re(!1), $t = S(a);
  $t.current = a;
  const ht = S(!1), rt = S(!1), Ot = () => {
    rt.current = !0, ee(!0);
  }, Ct = () => {
    rt.current = !1, ee(!1);
  };
  fe(() => {
    n || (xe(null), It.current = !1, tt.current = !1, $e(!1));
  }, [n]), Ze(() => {
    if (n && !V.current) {
      const R = I.current ?? (typeof window < "u" ? window : null), ue = (R == null ? void 0 : R.document) ?? (typeof document < "u" ? document : null);
      ue && (Ne.current = null, G.current = qc(ue, x.current));
    }
    V.current = n;
  }, [n]);
  const Ft = se((R) => {
    R.preventDefault();
    const ue = G.current;
    if (!ue) return;
    const ve = Ne.current;
    ve && (ve.isConnected || (G.current = null, Vc(ue, ve)));
  }, []);
  Ze(() => {
    if (!n || It.current || !be || !x.current) return;
    It.current = !0;
    const R = x.current.getBoundingClientRect(), ue = I.current ?? null, ve = (ue == null ? void 0 : ue.innerWidth) ?? 0, ze = Sn(ue);
    xe({
      left: Math.max(Ue, Math.min((ve - R.width) / 2, ve - R.width - Ue)),
      top: Math.max(ze.top + Ue, Math.min(ze.top + (ze.height - R.height) / 2, ze.bottom - R.height - Ue))
    });
  }, [n, be]), Ze(() => {
    if (!n || !be || !a || Jn() || !x.current) return;
    const R = x.current, ue = Hi(R), ve = ue[ue.length - 1];
    Ot(), ve ? di(yt, R, ve.getBoundingClientRect(), Ct) : Iu(yt, R, Ct);
  }, [n, be]);
  const Dt = se(() => {
    if (!c || bt.current) return;
    const R = x.current, ue = !!R && Hi(R).length > 0;
    if (!R || !a || Jn() || ue) {
      e();
      return;
    }
    bt.current = !0, nt(!0), ht.current = !0, Ot(), rs(yt, R, () => {
      bt.current = !1, nt(!1), Ct(), e();
    });
  }, [a, e, c]), pt = se(() => {
    const R = x.current;
    if (!R || ht.current || !$t.current || Jn() || Hi(R).length > 0) return;
    const ue = R.ownerDocument, ve = R.cloneNode(!0);
    ve.removeAttribute("data-modal-stack"), ve.removeAttribute("data-state"), ve.removeAttribute("role"), ve.removeAttribute("data-aria-hidden"), ve.removeAttribute("tabindex"), ve.setAttribute("aria-hidden", "true"), ve.style.pointerEvents = "none", ue.body.appendChild(ve), rs({ current: 0 }, ve, () => {
      ve.isConnected && ve.remove();
    });
  }, []);
  Ze(() => () => pt(), [pt]);
  const P = S(n);
  Ze(() => {
    const R = P.current;
    P.current = n, R && !n && pt();
  }, [n, be, pt]), fe(() => {
    if (!n || !be || !a || !x.current) return;
    const R = x.current, ue = R.parentNode;
    if (!ue) return;
    let ve = 0, ze = null, Ce = !1;
    const Oe = () => {
      ve = 0;
      const _e = Vr(R);
      if (_e.length > 0)
        R.style.opacity = "", R.style.pointerEvents = "", ze = _e[_e.length - 1].getBoundingClientRect(), Ce = !0, ve = requestAnimationFrame(Oe);
      else if (Ce) {
        Ce = !1, ze && !Jn() && (Ot(), di(yt, R, ze, Ct)), ze = null;
        const mt = I.current ?? null;
        mt == null || mt.setTimeout(() => {
          !R || !R.isConnected || getComputedStyle(R).opacity !== "1" && (R.style.opacity = "1", R.style.pointerEvents = "");
        }, 240);
      }
    }, qe = new MutationObserver(() => {
      !ve && Vr(R).length > 0 && (ve = requestAnimationFrame(Oe));
    });
    return qe.observe(ue, { childList: !0 }), () => {
      qe.disconnect(), ve && cancelAnimationFrame(ve);
    };
  }, [n, be]), fe(() => {
    if (!be || !a || Jn() || !x.current) return;
    const R = x.current;
    let ue = Math.round(R.getBoundingClientRect().height), ve = !1;
    const ze = new ResizeObserver(() => {
      if (!R.isConnected) return;
      const Ce = Math.round(R.getBoundingClientRect().height);
      if (!ve) {
        ve = !0, ue = Ce;
        return;
      }
      if (Math.abs(Ce - ue) < 1) return;
      if (ge.current || bt.current || Vr(R).length > 0) {
        ue = Ce;
        return;
      }
      if (rt.current) return;
      const Oe = ue;
      ue = Ce, Ot();
      const qe = R.getBoundingClientRect(), _e = Sn(I.current ?? null), mt = !tt.current && !Xe.current, Jt = mt ? _e.top + (_e.height - Oe) / 2 : qe.top, Ve = mt ? _e.top + (_e.height - Ce) / 2 : qe.top;
      R.style.transition = "none", R.style.height = `${Oe}px`, mt && (R.style.top = `${Jt}px`), M.current && (M.current.style.overflow = "hidden"), R.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          R.style.height === `${Oe}px` && (R.style.transition = `height ${Rt}ms ${Rn}${mt ? `, top ${Rt}ms ${Rn}` : ""}`, R.style.height = `${Ce}px`, mt && (R.style.top = `${Ve}px`), window.setTimeout(() => {
            R.style.height === `${Ce}px` && (R.style.transition = "", R.style.height = "", M.current && (M.current.style.overflow = ""), mt && xe({ left: qe.left, top: Ve }), Ct());
          }, Rt + 60));
        });
      });
    });
    return ze.observe(R), () => ze.disconnect();
  }, [be]), fe(() => {
    if (!be || !x.current || a && !Jn()) return;
    const R = x.current, ue = new ResizeObserver(() => {
      if (!R.isConnected || ge.current || bt.current || Xe.current || Vr(R).length > 0) return;
      const ve = I.current ?? null, ze = Sn(ve), Ce = (ve == null ? void 0 : ve.innerWidth) ?? 0, Oe = R.getBoundingClientRect(), qe = Math.max(ze.top + Ue, Math.min(Oe.top, ze.bottom - Oe.height - Ue)), _e = Math.max(Ue, Math.min(Oe.left, Ce - Oe.width - Ue));
      (Math.abs(qe - Oe.top) > 0.5 || Math.abs(_e - Oe.left) > 0.5) && xe({ left: _e, top: qe });
    });
    return ue.observe(R), () => ue.disconnect();
  }, [be, a]);
  const te = se(() => {
    const R = x.current;
    if (!R) return null;
    const ue = R.getBoundingClientRect();
    return { left: ue.left, top: ue.top, width: ue.width, height: ue.height };
  }, []), ke = se((R, ue) => {
    const ve = I.current ?? null, ze = (ve == null ? void 0 : ve.innerWidth) ?? 0, Ce = Sn(ve), Oe = te(), qe = Oe ? Oe.width : Math.min(ze - Ue * 2, 576), _e = Oe ? Oe.height : Math.min(Ce.height - Ue * 2, 400);
    return {
      left: Math.max(Ue, Math.min(R, ze - qe - Ue)),
      top: Math.max(Ce.top + Ue, Math.min(ue, Ce.bottom - _e - Ue))
    };
  }, [te]);
  fe(() => {
    if (!n) return;
    const R = I.current ?? null, ue = (R == null ? void 0 : R.visualViewport) ?? null;
    if (!R || !ue) return;
    const ve = 120;
    Xe.current = !1, je.current = { w: R.innerWidth, h: R.innerHeight };
    let ze = 0;
    const Ce = () => {
      if (bt.current || ge.current) return;
      const qe = (R == null ? void 0 : R.innerHeight) ?? 0, _e = (R == null ? void 0 : R.innerWidth) ?? 0, Jt = Sn(R).height < qe - ve, Ve = qe < je.current.h - ve && _e === je.current.w;
      Jt || Ve ? (Xe.current = !0, He.current && (clearTimeout(He.current), He.current = 0)) : He.current || (He.current = (R == null ? void 0 : R.setTimeout(() => {
        Xe.current = !1, He.current = 0, $e(!1);
      }, 600)) ?? 0), $e(Xe.current), !ze && (ze = requestAnimationFrame(() => {
        var qt;
        ze = 0;
        const kn = x.current;
        if (!kn) return;
        const jt = Sn(I.current ?? null), Nt = kn.getBoundingClientRect(), De = ((qt = I.current) == null ? void 0 : qt.innerWidth) ?? 0, Wt = (R == null ? void 0 : R.innerHeight) ?? 0, $n = jt.height < Wt - ve || Wt < je.current.h - ve && (R == null ? void 0 : R.innerWidth) === je.current.w;
        je.current = { w: (R == null ? void 0 : R.innerWidth) ?? 0, h: Wt };
        const lt = Nt.top >= jt.top + Ue && Nt.bottom <= jt.bottom - Ue, hn = () => {
          xe({
            left: Math.max(Ue, Math.min((De - Nt.width) / 2, De - Nt.width - Ue)),
            top: Math.max(jt.top + Ue, Math.min(jt.top + (jt.height - Nt.height) / 2, jt.bottom - Nt.height - Ue))
          });
        };
        if ($n && !Ge) {
          if (tt.current) {
            lt || xe(ke(Nt.left, Nt.top));
            return;
          }
          if (lt) return;
          hn();
          return;
        }
        if (!Xe.current) {
          if (tt.current) {
            lt || xe(ke(Nt.left, Nt.top));
            return;
          }
          lt || hn();
        }
      }));
    };
    ue.addEventListener("resize", Ce), ue.addEventListener("scroll", Ce);
    const Oe = () => {
      bt.current || ge.current || ze || (ze = requestAnimationFrame(() => {
        ze = 0;
        const qe = x.current;
        if (!qe) return;
        const _e = I.current ?? null, mt = Sn(_e), Jt = (_e == null ? void 0 : _e.innerWidth) ?? 0, Ve = qe.getBoundingClientRect();
        if (tt.current) {
          xe(ke(Ve.left, Ve.top));
          return;
        }
        xe({
          left: Math.max(Ue, Math.min((Jt - Ve.width) / 2, Jt - Ve.width - Ue)),
          top: Math.max(mt.top + Ue, Math.min(mt.top + (mt.height - Ve.height) / 2, mt.bottom - Ve.height - Ue))
        });
      }));
    };
    return R.addEventListener("orientationchange", Oe), () => {
      ue.removeEventListener("resize", Ce), ue.removeEventListener("scroll", Ce), R.removeEventListener("orientationchange", Oe), ze && cancelAnimationFrame(ze), He.current && clearTimeout(He.current);
    };
  }, [n, ke]);
  const Fe = se((R) => {
    if (R.target.closest("button")) return;
    tt.current = !0;
    const ue = te();
    ue && (xe(ke(ue.left, ue.top)), ge.current = { startX: R.clientX, startY: R.clientY, posX: ue.left, posY: ue.top }, R.target.setPointerCapture(R.pointerId));
  }, [te, ke]), dt = se((R) => {
    const ue = ge.current;
    ue && (R.preventDefault(), xe(ke(ue.posX + R.clientX - ue.startX, ue.posY + R.clientY - ue.startY)));
  }, [ke]), Et = se(() => {
    ge.current = null;
  }, []), vt = ge.current !== null, Zt = se(() => {
    tt.current = !1;
    const R = I.current ?? null, ue = Sn(R), ve = (R == null ? void 0 : R.innerWidth) ?? 0, ze = x.current, Ce = ze ? ze.getBoundingClientRect() : { width: 0, height: 0 };
    xe({
      left: Math.max(Ue, Math.min((ve - Ce.width) / 2, ve - Ce.width - Ue)),
      top: Math.max(ue.top + Ue, Math.min(ue.top + (ue.height - Ce.height) / 2, ue.bottom - Ce.height - Ue))
    });
  }, []), Lt = S(0), en = se(() => {
    const R = Date.now();
    R - Lt.current < 300 ? (Lt.current = 0, Zt()) : Lt.current = R;
  }, [Zt]), Mt = Ie !== null, fn = Mt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", xn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, wn = {
    ...Mt ? { left: Ie.left, top: Ie.top } : {},
    width: `min(100%, calc(100dvw - ${Ue * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...Be ? {} : { maxHeight: `calc(100dvh - ${Ue * 2}px)` }
  }, Ke = se((R) => {
    if (R.key !== "Enter" || R.shiftKey || R.metaKey || R.ctrlKey || R.altKey) return;
    const ue = R.target, ve = N.current;
    if (!(!!ue.closest("[data-modal-close]") || !!ve && ve.contains(ue) && !!ue.closest('button, a, [role="button"]')) && ue.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ve) return;
    const Ce = Array.from(ve.querySelectorAll("button[data-modal-confirm]")), Oe = Ce.length > 0 ? Ce : Array.from(ve.querySelectorAll("button")), qe = Oe[Oe.length - 1];
    !qe || qe.disabled || (R.preventDefault(), qe.click());
  }, []);
  return /* @__PURE__ */ f(yo, { theme: v, children: /* @__PURE__ */ f(Pn.Root, { open: n, onOpenChange: (R) => {
    R || Dt();
  }, children: /* @__PURE__ */ E(Pn.Portal, { container: Me ?? void 0, children: [
    /* @__PURE__ */ f(
      Pn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${We ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (R) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (R.preventDefault(), d && Dt());
        }
      }
    ),
    /* @__PURE__ */ E(
      Pn.Content,
      {
        ref: ye,
        "aria-modal": "true",
        onCloseAutoFocus: Ft,
        onKeyDown: Ke,
        onInteractOutside: (R) => {
          d || R.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": b,
        "data-accent": T,
        "data-surface": k,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${fn} ${xn}`,
        style: { touchAction: "manipulation", colorScheme: b, ...Object.keys(wn).length > 0 ? wn : {} },
        children: [
          u ? /* @__PURE__ */ E(
            "div",
            {
              style: ce,
              className: `flex items-center justify-between ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                H || Fe(R);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: en,
              children: [
                /* @__PURE__ */ f(Pn.Title, { style: ne, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ f(
                  ns,
                  {
                    iconSize: ae,
                    boxSize: de,
                    marginY: $,
                    marginRight: pe
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ E(
            "div",
            {
              style: Q,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                H || Fe(R);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: en,
              children: [
                /* @__PURE__ */ E("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ f("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ f(Pn.Title, { style: Te, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ E("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ E("button", { onClick: l, style: Y, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ f(Rr, { style: { width: W, height: W } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ f(
                    ns,
                    {
                      iconSize: ie,
                      boxSize: de,
                      marginY: z,
                      marginRight: L
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ f("div", { ref: M, "data-testid": "modal-body", style: u ? C : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ f("div", { ref: N, style: u ? j : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ f("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function $u({ children: n }) {
  const e = et(), t = _(20, 24, e), r = _(8, 12, e);
  return /* @__PURE__ */ f("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Du = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Lu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Pu = {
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
      className: `${Du} ${n === "hero" ? Lu[e] : Pu[n]} ${t}`,
      ...i
    }
  );
}
function Fn(n = "md") {
  const e = Ge && nl() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function Ll(n = "md") {
  return n === "sm" ? En({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : En({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const Pl = dn(null);
function $m() {
  const n = un(Pl);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Dm({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = re(null), [s, l] = re(!1), a = S(null), u = et(), c = _(16, 20, u), d = _(12, 14, u), h = Ll(), p = S(i);
  p.current = i;
  const m = se(() => {
    const M = p.current;
    M && (M.kind === "confirm" ? M.resolve(!1) : M.kind === "prompt" ? M.resolve(null) : M.resolve());
  }, []), g = se((M) => {
    if (M.suppressKey) {
      const N = localStorage.getItem(M.suppressKey);
      if (N && Date.now() < parseInt(N, 10))
        return Promise.resolve(!0);
    }
    return new Promise((N) => {
      m(), l(!1), o({ kind: "confirm", options: M, resolve: N });
    });
  }, [m]), v = se((M) => new Promise((N) => {
    m(), o({ kind: "prompt", options: M, resolve: N });
  }), [m]), b = se((M) => new Promise((N) => {
    m(), o({ kind: "alert", options: M, resolve: N });
  }), [m]);
  fe(() => {
    if (i) {
      const M = setTimeout(() => {
        var N;
        return (N = a.current) == null ? void 0 : N.focus();
      }, 50);
      return () => clearTimeout(M);
    }
  }, [i]);
  const k = se(() => {
    var M, N;
    if (i) {
      if (i.kind === "confirm") {
        const D = i.options;
        D.suppressKey && s && localStorage.setItem(D.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((N = (M = a.current) == null ? void 0 : M.value) == null ? void 0 : N.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), T = i !== null;
  fe(() => {
    if (!T) return;
    const M = (N) => {
      N.key !== "Enter" || N.shiftKey || N.metaKey || N.ctrlKey || N.altKey || (N.preventDefault(), N.stopImmediatePropagation(), !sn(N) && k());
    };
    return document.addEventListener("keydown", M, !0), () => document.removeEventListener("keydown", M, !0);
  }, [T, k]);
  const x = se(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ E(Pl.Provider, { value: { confirm: g, prompt: v, alert: b }, children: [
    n,
    T && /* @__PURE__ */ f(
      Dl,
      {
        open: !0,
        onClose: x,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ E(st, { children: [
          i.kind !== "alert" && /* @__PURE__ */ f(Sr, { variant: "ghost", onClick: x, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ f(Sr, { onClick: k, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ f(
            Sr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: k,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ f(Sr, { "data-modal-confirm": !0, onClick: k, children: "Save" })
        ] }),
        children: /* @__PURE__ */ E("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ f("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ f(
            Cl,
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
const zu = 500, Ou = 250, Fu = 5, Yt = 88, is = 4;
function Bu(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Hu({ x: n, y: e, ms: t }) {
  const r = S(null), i = mr();
  return fe(() => {
    r.current && Bu(r.current, t);
  }, [t]), Ni(
    /* @__PURE__ */ f(
      "div",
      {
        style: {
          position: "fixed",
          left: n - Yt / 2,
          top: e - Yt / 2,
          width: Yt,
          height: Yt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ E("svg", { ref: r, width: Yt, height: Yt, viewBox: `0 0 ${Yt} ${Yt}`, children: [
          /* @__PURE__ */ f(
            "circle",
            {
              cx: Yt / 2,
              cy: Yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: is + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ f(
            "circle",
            {
              cx: Yt / 2,
              cy: Yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: is,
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
function Lm() {
  return { "data-no-longpress": "true" };
}
function _u(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Pm({
  children: n,
  showRing: e = !0,
  longPressMs: t = zu,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = re(null), a = fo(), u = S(null), c = S(null), d = S({ x: 0, y: 0, target: null }), h = S(!1), p = Math.min(Ou, t * 0.5), m = S(i);
  m.current = i;
  const g = S(o);
  return g.current = o, fe(() => {
    if (!Ge || !a) return;
    const v = (x) => {
      if (!Xi(x.pointerType) || x.button !== 0) return;
      const M = x.target;
      if (!M.closest(r) || (m.current ? !m.current(M) : _u(M))) return;
      const N = x.clientX, D = x.clientY;
      d.current = { x: N, y: D, target: x.target }, h.current = !0, e && (c.current = setTimeout(() => l({ x: N, y: D }), p)), u.current = setTimeout(() => {
        if (!h.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const K = d.current.target;
        if (!K) return;
        const w = g.current;
        if (w) {
          w(K, N, D);
          return;
        }
        const B = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: N,
          clientY: D,
          button: 2,
          view: window
        });
        K.dispatchEvent(B);
      }, t);
    }, b = (x) => {
      if (!h.current || u.current === null) return;
      const M = x.clientX - d.current.x, N = x.clientY - d.current.y;
      Math.sqrt(M * M + N * N) > Fu && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    }, k = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null);
    }, T = (x) => {
      Xi(x.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", v), a.addEventListener("pointermove", b), a.addEventListener("pointerup", k), a.addEventListener("pointercancel", k), a.addEventListener("pointerleave", T), () => {
      a.removeEventListener("pointerdown", v), a.removeEventListener("pointermove", b), a.removeEventListener("pointerup", k), a == null || a.removeEventListener("pointercancel", k), a == null || a.removeEventListener("pointerleave", T), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, p, r]), /* @__PURE__ */ E(st, { children: [
    n,
    e && s && /* @__PURE__ */ f(Hu, { x: s.x, y: s.y, ms: t - p })
  ] });
}
function zm() {
  const n = Gc();
  return Uc ? n === null || Xi(n) : !1;
}
const Ku = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, ju = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Wu = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Om({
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
        ...e ? Wu : n ? ju : Ku,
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
function zl(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < ar && (i = ar, o = 0), i > cr && (i = cr, o = 11), { year: i, month: o };
}
function Yn(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < ar || r.year > cr ? null : r;
}
function ss(n, e) {
  const t = zl(n.year, n.month, e);
  if (t.year < ar || t.year > cr) return null;
  const r = Math.min(n.day, hi(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function qu(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Vu(n, e, t = {}) {
  const r = Tr(n);
  if (!r) return n;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = Yn(r, -1);
      break;
    case "ArrowRight":
      i = Yn(r, 1);
      break;
    case "ArrowUp":
      i = Yn(r, -7);
      break;
    case "ArrowDown":
      i = Yn(r, 7);
      break;
    case "Home":
      i = Yn(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = Yn(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = ss(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = ss(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Cn(i.year, i.month, i.day) : n;
}
const Ju = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Ol(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Ju);
}
function Yu(n, e) {
  const t = Tr(n);
  return t ? Ol(t.year, t.month, t.day, e) : n;
}
function kr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Uu(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Gu(n, e, t, r = {}) {
  const i = Ol(n, e, t, r.locale);
  return r.today ? `${i}, ${Uu(r.locale)}` : i;
}
const Xu = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Qu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Fm({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Ht(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const H = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(H.getTime()) ? a : H;
  })(), c = Cn(a.getFullYear(), a.getMonth(), a.getDate()), [d, h] = re(u.getFullYear()), [p, m] = re(u.getMonth()), [g, v] = re("days"), [b, k] = re(null), [T, x] = re(() => Cn(u.getFullYear(), u.getMonth(), u.getDate())), M = S(/* @__PURE__ */ new Map()), N = S(/* @__PURE__ */ new Map()), D = S(/* @__PURE__ */ new Map()), K = S(null), w = S(null), B = S(null), F = Ye(() => new Set(n), [n]), J = (H) => {
    F.has(H) ? e(n.filter((ee) => ee !== H)) : e([...n, H]);
  }, U = (H) => {
    const ee = n.indexOf(H);
    B.current = { index: Math.max(ee, 0), removedKey: H }, J(H);
  }, X = Ye(() => {
    const H = hi(d, p), ee = new Date(d, p, 1).getDay(), Be = [];
    for (let $e = 0; $e < ee; $e++) Be.push({ key: `pad-${$e}`, day: 0, empty: !0 });
    for (let $e = 1; $e <= H; $e++) Be.push({ key: Cn(d, p, $e), day: $e, empty: !1 });
    return Be;
  }, [d, p]), ie = `${d}-${String(p + 1).padStart(2, "0")}-`, ae = (H) => H.startsWith(ie), de = n.find(ae), z = ae(T) ? T : ae(c) ? c : de ?? Cn(d, p, 1), $ = (H) => {
    const ee = M.current.get(H);
    return ee ? (ee.focus(), !0) : !1;
  };
  fe(() => {
    if (g !== "days") return;
    const H = K.current;
    if (!H) return;
    const ee = M.current.get(H);
    ee && (K.current = null, ee.focus());
  }, [g, d, p, X]), fe(() => {
    if (g !== "months") return;
    const H = w.current;
    if (H == null) return;
    const ee = N.current.get(H);
    ee && (w.current = null, ee.focus());
  }, [g, d, p]), fe(() => {
    const H = B.current;
    if (!H || n.includes(H.removedKey)) return;
    B.current = null;
    const ee = n[Math.min(H.index, n.length - 1)], Be = ee != null ? D.current.get(ee) : void 0;
    if (Be) {
      Be.focus();
      return;
    }
    if (g === "days") {
      const $e = ae(H.removedKey) ? H.removedKey : z;
      $e !== T && x($e);
      const yt = M.current.get($e);
      yt && yt.focus();
    } else {
      const $e = N.current.get(p);
      $e && $e.focus();
    }
  }, [n, g, d, p, T, z]);
  const L = (H) => h((ee) => Math.max(ar, Math.min(cr, ee + H))), pe = (H) => {
    const ee = zl(d, p, H);
    if (ee.year === d && ee.month === p) return;
    const Be = Tr(z), $e = Math.min((Be == null ? void 0 : Be.day) ?? 1, hi(ee.year, ee.month));
    h(ee.year), m(ee.month), x(Cn(ee.year, ee.month, $e));
  }, A = () => {
    if (b === null) return;
    const H = parseInt(b, 10);
    !isNaN(H) && H >= ar && H <= cr && h(H), k(null);
  }, W = () => {
    w.current = p, v("months");
  }, me = (H) => {
    m(H), v("days");
    const ee = `${d}-${String(H + 1).padStart(2, "0")}-`;
    let $e = n.find((yt) => yt.startsWith(ee)) ?? (d === a.getFullYear() && H === a.getMonth() ? c : Cn(d, H, 1));
    Tr($e) || ($e = Cn(d, H, 1)), x($e), K.current = $e;
  }, Re = () => {
    h(a.getFullYear()), m(a.getMonth()), v("days"), x(c), K.current = c;
  }, Q = (H) => {
    const ee = Tr(H);
    ee && (x(H), ee.year !== d || ee.month !== p ? (K.current = H, h(ee.year), m(ee.month)) : $(H));
  }, Te = (H, ee) => {
    if (H.altKey || H.ctrlKey || H.metaKey || !qu(H.key)) return;
    H.preventDefault();
    const Be = Vu(ee, H.key, { shiftKey: H.shiftKey });
    Be !== ee && Q(Be);
  }, ce = (H) => n.some((ee) => ee.startsWith(`${d}-${String(H + 1).padStart(2, "0")}`)), ne = et(), C = _(4, 8, ne), j = _(16, 20, ne), Y = _(10, 11, ne), be = _(6, 8, ne), Ee = _(12, 14, ne), Ne = _(6, 10, ne), ye = _(12, 14, ne), Me = _(8, 12, ne), Ae = _(10, 12, ne), I = _(6, 10, ne), G = _(2, 6, ne), V = _(64, 80, ne), Ie = { padding: C }, xe = { width: j, height: j }, ge = { fontSize: Y, paddingTop: be, paddingBottom: be }, tt = { fontSize: Ee, paddingTop: Ne, paddingBottom: Ne }, Xe = { fontSize: ye, paddingTop: Me, paddingBottom: Me }, He = { fontSize: Ae, padding: `${G}px ${I}px` }, je = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", It = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ E("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ E("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? L(-1) : pe(-1),
          style: Ie,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ f(Us, { style: xe })
        }
      ),
      g === "days" ? /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: W,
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
          value: b ?? String(d),
          onChange: (H) => k(H.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (H) => H.target.select(),
          onBlur: A,
          onKeyDown: (H) => {
            H.key === "Enter" && (H.preventDefault(), A()), H.key === "Escape" && k(null);
          },
          style: { width: V },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? L(1) : pe(1),
          style: Ie,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ f(li, { style: xe })
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: kr(d, p) }),
    g === "months" ? /* @__PURE__ */ E("div", { children: [
      /* @__PURE__ */ f("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Qu.map((H, ee) => /* @__PURE__ */ E(
        "button",
        {
          ref: (Be) => {
            Be ? N.current.set(ee, Be) : N.current.delete(ee);
          },
          type: "button",
          onClick: () => me(ee),
          "aria-label": kr(d, ee),
          "aria-current": ee === p ? "true" : void 0,
          style: Xe,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${ee === p ? je : It}`,
          children: [
            H,
            ce(ee) && /* @__PURE__ */ f("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${ee === p ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        H
      )) }),
      /* @__PURE__ */ f("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: Re,
          style: { paddingTop: Ne, paddingBottom: Ne, fontSize: Ee },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ E(
      "div",
      {
        role: "group",
        "aria-label": kr(d, p),
        className: "grid grid-cols-7 text-center",
        children: [
          Xu.map((H) => /* @__PURE__ */ f("div", { "aria-hidden": "true", style: ge, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: H }, H)),
          X.map((H) => H.empty ? /* @__PURE__ */ f("div", {}, H.key) : /* @__PURE__ */ f(
            "button",
            {
              ref: (ee) => {
                ee ? M.current.set(H.key, ee) : M.current.delete(H.key);
              },
              type: "button",
              onClick: () => J(H.key),
              onFocus: () => x(H.key),
              onKeyDown: (ee) => Te(ee, H.key),
              tabIndex: H.key === z ? 0 : -1,
              "aria-pressed": F.has(H.key),
              "aria-current": H.key === c ? "date" : void 0,
              "aria-label": Gu(d, p, H.day, { today: H.key === c }),
              style: tt,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${F.has(H.key) ? je : It}`,
              children: H.day
            },
            H.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ E("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ E("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ f("div", { className: "flex flex-wrap gap-1", children: n.map((H) => {
        const ee = /* @__PURE__ */ new Date(H + "T00:00:00"), Be = ee.getFullYear() === a.getFullYear() ? ee.toLocaleString("default", { month: "short", day: "numeric" }) : ee.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ E(
          "button",
          {
            ref: ($e) => {
              $e ? D.current.set(H, $e) : D.current.delete(H);
            },
            type: "button",
            onClick: () => U(H),
            "aria-label": `Remove ${Be} — ${Yu(H)}`,
            style: He,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              Be,
              /* @__PURE__ */ f("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          H
        );
      }) })
    ] })
  ] });
}
function Bm({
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
  const p = (x) => e instanceof Set ? e.has(x) : e.includes(x), m = et(), g = _(12, 16, m), v = _(8, 12, m), b = _(12, 14, m), k = _(16, 20, m), T = r != null || i != null;
  return /* @__PURE__ */ E("div", { className: h, ...d ? { "data-theme": d } : {}, children: [
    T && /* @__PURE__ */ E("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ f("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ f("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ E(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((x) => {
            const M = p(x.id), N = /* @__PURE__ */ f(vo, { checked: M, size: k });
            return /* @__PURE__ */ E(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(x.id),
                "aria-pressed": M,
                className: `ui-checklist-item ${M ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: b },
                ...x.dataProps,
                children: [
                  c === "leading" && N,
                  x.leading != null && /* @__PURE__ */ f("span", { className: "ui-checklist-leading", children: x.leading }),
                  /* @__PURE__ */ f("span", { className: "ui-checklist-label", children: x.label }),
                  x.secondary != null && /* @__PURE__ */ f("span", { className: "ui-checklist-secondary", children: x.secondary }),
                  c === "trailing" && /* @__PURE__ */ f("span", { className: "ml-auto flex shrink-0", children: N })
                ]
              },
              x.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ f("div", { className: "ui-checklist-empty", children: l })
        ]
      }
    )
  ] });
}
function Hm({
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
  const h = et(), p = a ? 10 : _(12, 16, h), m = a ? 6 : _(8, 12, h), g = a ? 12 : _(12, 14, h), v = a ? 14 : _(16, 20, h), b = sr(), k = sr(), T = o ?? (r != null ? k : void 0);
  return /* @__PURE__ */ E("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ f("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ f("span", { id: k, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ E(
      "div",
      {
        role: "radiogroup",
        "aria-label": T ? void 0 : i,
        "aria-labelledby": T,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((x) => {
            const M = e === x.id;
            return /* @__PURE__ */ E(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${M ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${p}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ f(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: b,
                      value: String(x.id),
                      checked: M,
                      disabled: u,
                      onChange: () => t(x.id)
                    }
                  ),
                  /* @__PURE__ */ f("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: M && /* @__PURE__ */ f("span", { className: "ui-radio-dot" }) }),
                  x.leading != null && /* @__PURE__ */ f("span", { className: "ui-checklist-leading", children: x.leading }),
                  /* @__PURE__ */ f("span", { className: "ui-checklist-label", children: x.label }),
                  x.secondary != null && /* @__PURE__ */ f("span", { className: "ui-checklist-secondary", children: x.secondary })
                ]
              },
              x.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ f("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const _m = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Fr(), { refs: l, floatingStyles: a } = gc({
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
          var k;
          if (i !== "visible") return {};
          const c = (k = u.elements.floating.ownerDocument) == null ? void 0 : k.defaultView;
          if (!c) return {};
          const d = u.rects.reference, h = Math.max(d.x, 0), p = Math.max(d.y, 0), m = Math.min(d.x + d.width, c.innerWidth), g = Math.min(d.y + d.height, c.innerHeight);
          if (m <= h || g <= p) return {};
          const v = r === "left" ? m - (d.x + d.width) : r === "right" ? h - d.x : 0, b = r === "top" ? p - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: u.x + v, y: u.y + b };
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
          const d = u.rects.floating.width, h = u.rects.floating.height, p = Math.max(8, Math.min(u.x, c.innerWidth - d - 8)), m = Math.max(8, Math.min(u.y, c.innerHeight - h - 8));
          return { x: p, y: m };
        }
      }
    ],
    whileElementsMounted: yc
  });
  return Ze(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ E(st, { children: [
    !t && /* @__PURE__ */ f("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Ni(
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
}, Zu = 100;
let er = null;
function ed(n) {
  er && er !== n && er(), er = n;
}
function ls(n) {
  er === n && (er = null);
}
function td(n, e) {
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
  const t = Ht(), r = et(), i = _(10, 12, r), o = _(6, 6, r), s = _(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = mr(), u = Fr(), c = sr(), [d, h] = re(!1), [p, m] = re({ x: 0, y: 0 }), [g, v] = re(!1), b = S(null), k = S(null), T = S(null), x = S(!1), M = S(!1);
  fe(() => {
    v(!0);
  }, []);
  const N = () => {
    if (!b.current) return;
    const ae = b.current.getBoundingClientRect();
    m({ x: ae.left + ae.width / 2, y: ae.top });
  }, D = () => {
    T.current && (clearTimeout(T.current), T.current = null);
  }, K = S(null);
  K.current || (K.current = () => {
    D(), x.current = !1, M.current = !1, h(!1), ls(K.current);
  });
  const w = K.current, B = () => {
    D(), N(), h(!0), ed(w);
  }, F = () => {
    D(), T.current = setTimeout(() => {
      T.current = null, !x.current && !M.current && w();
    }, Zu);
  };
  fe(() => () => {
    T.current && clearTimeout(T.current), ls(w);
  }, [w]), fe(() => (d && u && (N(), u.addEventListener("scroll", N, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", N, !0)), [d]), fe(() => {
    var z;
    if (!d) return;
    const ae = ((z = b.current) == null ? void 0 : z.ownerDocument) ?? document, de = ($) => {
      var pe, A;
      const L = $.target;
      L && ((pe = b.current) != null && pe.contains(L) || (A = k.current) != null && A.contains(L) || w());
    };
    return ae.addEventListener("pointerdown", de, !0), () => ae.removeEventListener("pointerdown", de, !0);
  }, [d, w]);
  const J = td(e, n), U = ot.isValidElement(e) ? e.props : null, X = n && Object.keys(J).length === 0 && !(U != null && U["aria-describedby"]) ? { "aria-describedby": c } : {}, ie = ot.isValidElement(e) ? ot.cloneElement(e, { ...J, ...X }) : e;
  return /* @__PURE__ */ E(
    "div",
    {
      ref: b,
      className: "inline-flex",
      onMouseEnter: () => {
        x.current = !0, B();
      },
      onMouseLeave: () => {
        x.current = !1, M.current = !1, F();
      },
      onFocusCapture: (ae) => {
        ae.target !== ae.currentTarget && (M.current = !0, B());
      },
      onBlurCapture: (ae) => {
        ae.relatedTarget && ae.currentTarget.contains(ae.relatedTarget) || (M.current = !1, F());
      },
      onKeyDown: (ae) => {
        ae.key !== "Escape" || ae.defaultPrevented || w();
      },
      children: [
        ie,
        g && Ni(
          /* @__PURE__ */ E(
            "div",
            {
              ref: k,
              id: c,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...l, left: p.x, top: p.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((ae, de) => /* @__PURE__ */ f("div", { className: de > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: ae }, de)),
                /* @__PURE__ */ f("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, nd = 250;
function rd(n, e, t) {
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
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), nd), u();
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
function Ri() {
  const n = et(), e = Ge, t = e ? _(28, 40, n) : 28, r = e ? _(28, 40, n) : 28, i = e ? _(10, 14, n) : 10, o = e ? _(10, 14, n) : 10, s = e ? _(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const Km = Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", id = Ge ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Jr = Ge ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", od = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", jm = Ge ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Wm = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", qm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", sd = Ge ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Vm = Ge ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Fl = Ge ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", ld = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", ad = Ge ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Yr = ({ onClick: n, disabled: e, title: t, className: r = id, children: i }) => {
  const o = Ri();
  return /* @__PURE__ */ f(Gn, { content: t, children: /* @__PURE__ */ f("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Ur = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Jm = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: h }) => {
  const p = Ht(), m = a ?? iu(p), g = a === "blue" || a === "emerald" ? a : (p == null ? void 0 : p.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, b = Ri(), k = et(), T = s && !Ge ? 24 : b.control.height, x = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), M = Ge ? x : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, N = (F) => i ? i(F) : n === F, D = ot.useRef(null), K = ot.useRef([]), w = Math.max(0, e.findIndex((F) => N(F.v))), B = rd(D, K, w);
  return l === "track" ? /* @__PURE__ */ E(
    "div",
    {
      ref: D,
      role: u ? "tablist" : "group",
      "aria-label": h,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Ge ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Ur.wrap}`,
      children: [
        B.style && /* @__PURE__ */ f(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Ur.pill} ${B.motionClass}`,
            style: { ...B.style, top: 2, bottom: 2 }
          }
        ),
        e.map((F, J) => {
          const U = N(F.v), X = c && !!F.icon;
          return /* @__PURE__ */ f(
            "button",
            {
              ref: (ie) => {
                K.current[J] = ie;
              },
              ...F.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(F.v),
              title: F.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? U : void 0,
              "aria-pressed": u ? void 0 : U,
              "aria-label": F.ariaLabel ?? (F.l ? void 0 : F.title),
              style: M,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${X ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${U ? Ur.active : Ur.idle}`,
              children: /* @__PURE__ */ f(
                Nl,
                {
                  icon: F.icon,
                  collapse: X,
                  iconWithLabel: d,
                  active: U,
                  gap: _(6, 8, k),
                  children: F.l
                }
              )
            },
            F.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ E("div", { ref: D, ...v, className: `relative ${ld} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      B.style && /* @__PURE__ */ f(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${B.motionClass}`,
          style: { ...B.style, top: 0, bottom: 0 }
        }
      ),
      e.map((F, J) => {
        const U = N(F.v);
        return /* @__PURE__ */ E(
          "button",
          {
            ref: (X) => {
              K.current[J] = X;
            },
            ...F.dataProps,
            disabled: r,
            onClick: () => t(F.v),
            title: F.title,
            style: { ...b.control, height: T },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${U ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${F.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              F.icon,
              F.l
            ]
          },
          F.v
        );
      })
    ] })
  );
}, Ym = ({ children: n }) => /* @__PURE__ */ E("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ f("span", { className: Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ f("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), cd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", ud = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Um = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ E("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ f("span", { className: t ? cd : ud, children: n }),
  e
] }), Gm = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ E("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ f("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Xm = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ E("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ f(Yr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Jr, children: /* @__PURE__ */ f(Gs, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f(Yr, { onClick: () => r(1), disabled: n, title: "Move down", className: Jr, children: /* @__PURE__ */ f(Xs, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f(Yr, { onClick: e, disabled: n, title: "Duplicate", className: Jr, children: /* @__PURE__ */ f(Ys, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f("div", { className: Fl }),
    /* @__PURE__ */ f(Yr, { onClick: t, disabled: n, title: "Delete", className: `${Jr} ${od}`, children: /* @__PURE__ */ f(si, { className: "w-2.5 h-2.5" }) })
  ] })
);
var as = Object.defineProperty, dd = (n, e) => {
  let t = {};
  for (var r in n) as(t, r, {
    get: n[r],
    enumerable: !0
  });
  return as(t, Symbol.toStringTag, { value: "Module" }), t;
};
function At(n) {
  this.content = n;
}
At.prototype = {
  constructor: At,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new At(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new At(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new At([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new At(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new At(i);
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
    return n = At.from(n), n.size ? new At(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = At.from(n), n.size ? new At(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = At.from(n);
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
At.from = function(n) {
  if (n instanceof At) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new At(e);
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
      return a && a < s.length && a < l.length && Kl(s.charCodeAt(a - 1)) && _l(s.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = Bl(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function Hl(n, e, t, r) {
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
      return d && h && d < u.length && Kl(u.charCodeAt(d - 1)) && _l(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = Hl(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function _l(n) {
  return n >= 56320 && n < 57344;
}
function Kl(n) {
  return n >= 55296 && n < 56320;
}
class Z {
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
    return new Z(i, this.size + e.size);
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
    return new Z(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? Z.empty : e == 0 && t == this.content.length ? this : new Z(this.content.slice(e, t));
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
    return i[e] = t, new Z(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new Z([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new Z(this.content.concat(e), this.size + e.nodeSize);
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
    return Hl(this, e, t, r);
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
      return Z.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return Z.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return Z.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new Z(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return Z.empty;
    if (e instanceof Z)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new Z([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
Z.empty = new Z([], 0);
const _i = { index: 0, offset: 0 };
function Gr(n, e) {
  return _i.index = n, _i.offset = e, _i;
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
class $r extends Error {
}
class we {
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
    return r && new we(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new we(jl(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return we.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new we(Z.fromJSON(e, t.content), r, i);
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
    return new we(e, r, i);
  }
}
we.empty = new we(Z.empty, 0, 0);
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
function fd(n, e, t) {
  if (t.openStart > n.depth)
    throw new $r("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new $r("Inconsistent open depths");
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
      return Hn(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = hd(t, n);
      return Hn(o, Jl(n, s, l, e, r));
    }
  else return Hn(o, mi(n, e, r));
}
function Vl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new $r("Cannot join " + e.type.name + " onto " + n.type.name);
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
function Hn(n, e) {
  if (!n.type.validContent(e))
    throw new $r("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Jl(n, e, t, r, i) {
  let o = n.depth > i && to(n, e, i + 1), s = r.depth > i && to(t, r, i + 1), l = [];
  return Er(null, n, i, l), o && s && e.index(i) == t.index(i) ? (Vl(o, s), Bn(Hn(o, Jl(n, e, t, r, i + 1)), l)) : (o && Bn(Hn(o, mi(n, e, i + 1)), l), Er(e, t, i, l), s && Bn(Hn(s, mi(t, r, i + 1)), l)), Er(r, null, i, l), new Z(l);
}
function mi(n, e, t) {
  let r = [];
  if (Er(null, n, t, r), n.depth > t) {
    let i = to(n, e, t + 1);
    Bn(Hn(i, mi(n, e, t + 1)), r);
  }
  return Er(e, null, t, r), new Z(r);
}
function hd(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(Z.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class Dr {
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
    return new Dr(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = cs.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      cs.set(e, r = new pd());
    let i = r.elts[r.i] = Dr.resolve(e, t);
    return r.i = (r.i + 1) % md, i;
  }
}
class pd {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const md = 12, cs = /* @__PURE__ */ new WeakMap();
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
const gd = /* @__PURE__ */ Object.create(null);
let rr = class no {
  /**
  @internal
  */
  constructor(e, t, r, i = at.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || Z.empty;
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
    return this.type == e && pi(this.attrs, t || e.defaultAttrs || gd) && at.sameSet(this.marks, r || at.none);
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
      return we.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
    return new we(u, i.depth - s, o.depth - s);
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
    return fd(this.resolve(e), this.resolve(t), r);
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
    return Dr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Dr.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Yl(this.marks, e);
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
  canReplace(e, t, r = Z.empty, i = 0, o = r.childCount) {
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
    this.type.checkContent(this.content), us(this.type.attrs, this.attrs, "node", this.type.name);
    let e = at.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      us(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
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
    let i = Z.fromJSON(e, t.content);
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
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Yl(this.marks, JSON.stringify(this.text));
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
function Yl(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function us(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class _n {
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
    let r = new yd(e, t);
    if (r.next == null)
      return _n.empty;
    let i = Ul(r);
    r.next && r.err("Unexpected trailing text");
    let o = Cd(Sd(i));
    return Nd(o, r), o;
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
        return Z.from(l.map((u) => u.createAndFill()));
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
_n.empty = new _n(!0);
class yd {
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
function Ul(n) {
  let e = [];
  do
    e.push(bd(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function bd(n) {
  let e = [];
  do
    e.push(vd(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function vd(n) {
  let e = kd(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = xd(n, e);
    else
      break;
  return e;
}
function ds(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function xd(n, e) {
  let t = ds(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = ds(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function wd(n, e) {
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
function kd(n) {
  if (n.eat("(")) {
    let e = Ul(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = wd(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Sd(n) {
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
function fs(n, e) {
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
function Cd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(fs(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        fs(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new _n(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(Gl);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function Nd(n, e) {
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
      t[r] = new Ed(n, r, e[r]);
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
    return this.contentMatch == _n.empty;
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
    return new rr(this, this.computeAttrs(e), Z.from(t), at.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = Z.from(t), this.checkContent(t), new rr(this, this.computeAttrs(e), t, at.setFrom(r));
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
    if (e = this.computeAttrs(e), t = Z.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(Z.empty, !0);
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
function Td(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class Ed {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Td(e, t, r.validate) : r.validate;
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
class Md {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = At.from(e.nodes), t.marks = At.from(e.marks || {}), this.nodes = bi.compile(this.spec.nodes, this), this.marks = Ii.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = _n.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = l == "_" ? null : l ? hs(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : hs(this, s.split(" "));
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
function hs(n, e) {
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
function Ad(n) {
  return n.tag != null;
}
function Rd(n) {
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
      if (Ad(i))
        this.tags.push(i);
      else if (Rd(i)) {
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
    let r = new ms(this, t, !1);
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
    let r = new ms(this, t, !0);
    return r.addAll(e, at.none, t.from, t.to), we.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Dd(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
        r(s = gs(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = gs(s)), s.node || s.ignore || s.mark || (s.node = i);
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
}, Id = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, ta = { ol: !0, ul: !0 }, Lr = 1, ro = 2, Mr = 4;
function ps(n, e, t) {
  return e != null ? (e ? Lr : 0) | (e === "full" ? ro : 0) : n && n.whitespace == "pre" ? Lr | ro : t & ~Mr;
}
class Xr {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = at.none, this.match = o || (s & Mr ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(Z.from(e));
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
    let t = Z.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(Z.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !ea.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ms {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = ps(null, t.preserveWhitespace, 0) | (r ? Mr : 0);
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
    let r = e.nodeValue, i = this.top, o = i.options & ro ? "full" : this.localPreserveWS || (i.options & Lr) > 0, { schema: s } = this.parser;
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
    ta.hasOwnProperty(s) && this.parser.normalizeLists && $d(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Id.hasOwnProperty(s))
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
        (o.type ? o.type.allowsMarkType(l.type) : ys(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = ps(e, o, s.options);
    s.options & Mr && s.content.length == 0 && (l |= Mr);
    let a = at.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : ys(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new Xr(e, t, a, i, null, l)), this.open++, r;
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
function $d(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && ta.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Dd(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function gs(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function ys(n, e) {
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
function Ld(n, e) {
  return n + e * ra;
}
function bs(n) {
  return n & na;
}
function Pd(n) {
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
    let t = 0, r = bs(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + Pd(e);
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
        let m = e == (t < 0 ? a : d) ? null : Ld(l / 3, e - a), g = e == a ? oa : e == d ? ia : ri;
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
    let r = 0, i = bs(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
const Ki = /* @__PURE__ */ Object.create(null);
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
    let r = Ki[t.stepType];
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
    if (e in Ki)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return Ki[e] = t, t.prototype.jsonID = e, t;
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
      if (o instanceof $r)
        return St.fail(o.message);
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
  return Z.fromArray(r);
}
class Nn extends zt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new we(Ao(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return St.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new rn(this.from, this.to, this.mark);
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
class rn extends zt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new we(Ao(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return St.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Nn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new rn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof rn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new rn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new rn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
zt.jsonID("removeMark", rn);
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
    return St.fromReplace(e, this.pos, this.pos + 1, new we(Z.from(r), 0, t.isLeaf ? 0 : 1));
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
zt.jsonID("addNodeMark", Tn);
class Kn extends zt {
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
    return St.fromReplace(e, this.pos, this.pos + 1, new we(Z.from(r), 0, t.isLeaf ? 0 : 1));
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
zt.jsonID("removeNodeMark", Kn);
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
      let t = this.slice.size + e.slice.size == 0 ? we.empty : new we(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new kt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? we.empty : new we(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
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
    return new kt(t.from, t.to, we.fromJSON(e, t.slice), !!t.structure);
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
    return new Tt(t.from, t.to, t.gapFrom, t.gapTo, we.fromJSON(e, t.slice), t.insert, !!t.structure);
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
function zd(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (a, u, c) => {
    if (!a.isInline)
      return;
    let d = a.marks;
    if (!r.isInSet(d) && c.type.allowsMarkType(r.type)) {
      let h = Math.max(u, e), p = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == h && s.mark.eq(d[g]) ? s.to = p : i.push(s = new rn(h, p, d[g])));
      l && l.to == h ? l.to = p : o.push(l = new Nn(h, p, r));
    }
  }), i.forEach((a) => n.step(a)), o.forEach((a) => n.step(a));
}
function Od(n, e, t, r) {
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
        let d = a[c], h;
        for (let p = 0; p < i.length; p++) {
          let m = i[p];
          m.step == o - 1 && d.eq(i[p].style) && (h = m);
        }
        h ? (h.to = u, h.step = o) : i.push({ style: d, from: Math.max(l, e), to: u, step: o });
      }
    }
  }), i.forEach((s) => n.step(new rn(s.from, s.to, s.style)));
}
function Ro(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new kt(l, c, we.empty));
    else {
      r = d;
      for (let h = 0; h < u.marks.length; h++)
        t.allowsMarkType(u.marks[h].type) || n.step(new rn(l, c, u.marks[h]));
      if (i && u.isText && t.whitespace != "pre") {
        let h, p = /\r?\n|\r/g, m;
        for (; h = p.exec(u.text); )
          m || (m = new we(Z.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new kt(l + h.index, l + h.index + h[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(Z.empty, !0);
    n.replace(l, l, new we(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function Fd(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function yr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Fd(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function Bd(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = Z.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, c = Z.from(r.node(m).copy(c)), d++) : a--;
  let h = Z.empty, p = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, h = Z.from(i.node(m).copy(h)), p++) : u++;
  n.step(new Tt(a, u, s, l, new we(c.append(h), d, p), c.size - d, !0));
}
function la(n, e, t = null, r = n) {
  let i = Hd(n, e), o = i && _d(r, e);
  return o ? i.map(vs).concat({ type: e, attrs: t }).concat(o.map(vs)) : null;
}
function vs(n) {
  return { type: n, attrs: null };
}
function Hd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function _d(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function Kd(n, e, t) {
  let r = Z.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let l = t[s].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = Z.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Tt(i, o, i, o, new we(r, 0, 0), t.length, !0));
}
function jd(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && Wd(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let p = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        p && !m ? u = !1 : !p && m && (u = !0);
      }
      u === !1 && ca(n, s, l, o), Ro(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), h = c.map(l + s.nodeSize, 1);
      return n.step(new Tt(d, h, d + 1, h - 1, new we(Z.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && aa(n, s, l, o), !1;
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
function Wd(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function qd(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Tt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new we(Z.from(s), 0, 0), 1, !0));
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
function Vd(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = Z.empty, s = Z.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = Z.from(i.node(l).copy(o));
    let c = r && r[u];
    s = Z.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new kt(e, e, new we(o.append(s), t, t), !0));
}
function Wn(n, e) {
  let t = n.resolve(e), r = t.index();
  return ua(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Jd(n, e) {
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
  return !!(n && e && !n.isLeaf && Jd(n, e));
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
function Yd(n, e, t) {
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
  if (n.step(new kt(u, a.map(e + t, -1), we.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    aa(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function Ud(n, e, t) {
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
function Di(n, e, t = e, r = we.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return da(i, o, r) ? new kt(e, t, r) : new Gd(i, o, r).fit();
}
function da(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Gd {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = Z.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = Z.from(e.node(i).copy(this.placed));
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
    let a = new we(o, s, l);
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
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(Z.from(s), !1)) : o && a.compatibleContent(o.type)))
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
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new we(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = ji(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new we(Cr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new we(Cr(e, t, 1), t, r);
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
      let g = l.child(u), v = d.matchType(g.type);
      if (!v)
        break;
      u++, (u > 1 || a == 0 || g.content.size) && (d = v, c.push(fa(g.mark(h.allowedMarks(g.marks)), u == 1 ? a : 0, u == l.childCount ? p : -1)));
    }
    let m = u == l.childCount;
    m || (p = -1), this.placed = Nr(this.placed, t, Z.from(c)), this.frontier[t].match = d, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = l; g < p; g++) {
      let b = v.lastChild;
      this.frontier.push({ type: b.type, match: b.contentMatchAt(b.childCount) }), v = b.content;
    }
    this.unplaced = m ? e == 0 ? we.empty : new we(Cr(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new we(Cr(s.content, e, u), s.openStart, s.openEnd);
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
    i.match = i.match.matchType(e), this.placed = Nr(this.placed, this.depth, Z.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(Z.empty, !0);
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
  return e > 1 && (r = r.replaceChild(0, fa(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(Z.empty, !0)))), n.copy(r);
}
function Wi(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !Xd(t, o.content, s) ? l : null;
}
function Xd(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Qd(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Zd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (da(i, o, r))
    return n.step(new kt(e, t, r));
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
    let p = u[h], m = Qd(p.type);
    if (m && !p.sameMarkup(i.node(Math.abs(l) - 1)))
      c = h;
    else if (m || !p.type.isTextblock)
      break;
  }
  for (let h = r.openStart; h >= 0; h--) {
    let p = (h + c + 1) % (r.openStart + 1), m = u[p];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let v = s[(g + a) % s.length], b = !0;
        v < 0 && (b = !1, v = -v);
        let k = i.node(v - 1), T = i.index(v - 1);
        if (k.canReplaceWith(T, T, m.type, m.marks))
          return n.replace(i.before(v), b ? o.after(v) : t, new we(ha(r.content, 0, r.openStart, p), p, r.openEnd));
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
    n = s.append(o.matchFragment(s).fillBefore(Z.empty, !0));
  }
  return n;
}
function ef(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = Ud(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new we(Z.from(r), 0, 0));
}
function tf(n, e, t) {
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
    return St.fromReplace(e, this.pos, this.pos + 1, new we(Z.from(i), 0, t.isLeaf ? 0 : 1));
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
class Pr extends zt {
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
    return new Pr(this.attr, e.attrs[this.attr]);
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
    return new Pr(t.attr, t.value);
  }
}
zt.jsonID("docAttr", Pr);
let ur = class extends Error {
};
ur = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
ur.prototype = Object.create(Error.prototype);
ur.prototype.constructor = ur;
ur.prototype.name = "TransformError";
class nf {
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
  replace(e, t = e, r = we.empty) {
    let i = Di(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new we(Z.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, we.empty);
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
    return Zd(this, e, t, r), this;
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
    return ef(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return tf(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Bd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Yd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Kd(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return jd(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return qd(this, e, t, r, i), this;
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
    return this.step(new Pr(e, t)), this;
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
    return Vd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return zd(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return Od(this, e, t, r), this;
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
const qi = /* @__PURE__ */ Object.create(null);
class ft {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new rf(e.min(t), e.max(t))];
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
  replace(e, t = we.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? we.empty : t), l == 0 && ks(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), ks(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new _t(e) : Xn(e.node(0), e.parent, e.pos, e.index(), t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new on(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Xn(e, e, 0, 0, 1) || new on(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Xn(e, e, e.content.size, e.childCount, -1) || new on(e);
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
    return _t.between(this.$anchor, this.$head).getBookmark();
  }
}
ft.prototype.visible = !0;
class rf {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let xs = !1;
function ws(n) {
  !xs && !n.parent.inlineContent && (xs = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class _t extends ft {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    ws(e), ws(t), super(e, t);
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
    return new _t(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = we.empty) {
    if (super.replace(e, t), t == we.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof _t && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Li(this.anchor, this.head);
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
    return new _t(e.resolve(t.anchor), e.resolve(t.head));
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
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (ft.findFrom(e, -r, !0) || ft.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new _t(e, t);
  }
}
ft.jsonID("text", _t);
class Li {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Li(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return _t.between(e.resolve(this.anchor), e.resolve(this.head));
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
    return new we(Z.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ct && e.anchor == this.anchor;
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
class Io {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Li(r, r) : new Io(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && ct.isSelectable(r) ? new ct(t) : ft.near(t);
  }
}
class on extends ft {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = we.empty) {
    if (t == we.empty) {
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
    return new on(e);
  }
  map(e) {
    return new on(e);
  }
  eq(e) {
    return e instanceof on;
  }
  getBookmark() {
    return of;
  }
}
ft.jsonID("all", on);
const of = {
  map() {
    return this;
  },
  resolve(n) {
    return new on(n);
  }
};
function Xn(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return _t.create(n, t);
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
function ks(n, e, t) {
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
function Ss(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Qr {
  constructor(e, t, r) {
    this.name = e, this.init = Ss(t.init, r), this.apply = Ss(t.apply, r);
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
  let i = $o(r);
  if (!i) {
    let s = r.blockRange(), l = s && yr(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Ta(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "end") || ct.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = Di(n.doc, r.before(s), r.after(s), we.empty);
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
}, sf = (n, e, t) => {
  let r = ga(n, t);
  if (!r)
    return !1;
  let i = $o(r);
  return i ? ba(n, i, e) : !1;
}, lf = (n, e, t) => {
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
  let u = Di(n.doc, o, a, we.empty);
  if (!u || u.from != o || u instanceof kt && u.slice.size >= a - o)
    return !1;
  if (t) {
    let c = n.tr.step(u);
    c.setSelection(_t.create(c.doc, o)), t(c.scrollIntoView());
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
    o = $o(r);
  }
  let s = o && o.nodeBefore;
  return !s || !ct.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ct.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function $o(n) {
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
    let s = Di(n.doc, r.before(), r.after(), we.empty);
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
const af = (n, e) => {
  let t = n.selection, r = t instanceof ct, i;
  if (r) {
    if (t.node.isTextblock || !Wn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = $i(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(ct.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, cf = (n, e) => {
  let t = n.selection, r;
  if (t instanceof ct) {
    if (t.node.isTextblock || !Wn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = $i(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, uf = (n, e) => {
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
const df = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = Lo(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(ft.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, Ca = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof on || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = Lo(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(_t.create(l.doc, s + 1)), e(l.scrollIntoView());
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
function ff(n) {
  return (e, t) => {
    if (e.selection instanceof ct && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !yn(e.doc, p.pos) ? !1 : (t && t(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof _t || e.selection instanceof on) && r.deleteSelection();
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
const hf = ff(), pf = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(ct.create(n.doc, i))), !0);
};
function mf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Wn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Ta(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && mf(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let p = e.pos + o.nodeSize, m = Z.empty;
      for (let b = s.length - 1; b >= 0; b--)
        m = Z.from(s[b].create(null, m));
      m = Z.from(i.copy(m));
      let g = n.tr.step(new Tt(e.pos - 1, p, e.pos, p, new we(m, 1, 0), s.length, !0)), v = g.doc.resolve(p + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && Wn(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : ft.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), h = d && yr(d);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(d, h).scrollIntoView()), !0;
  if (u && dr(o, "start", !0) && dr(i, "end")) {
    let p = i, m = [];
    for (; m.push(p), !p.isTextblock; )
      p = p.lastChild;
    let g = o, v = 1;
    for (; !g.isTextblock; g = g.firstChild)
      v++;
    if (p.canReplace(p.childCount, p.childCount, g.content)) {
      if (t) {
        let b = Z.empty;
        for (let T = m.length - 1; T >= 0; T--)
          b = Z.from(m[T].copy(b));
        let k = n.tr.step(new Tt(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new we(b, m.length, 0), 0, !0));
        t(k.scrollIntoView());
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
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(_t.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const gf = Ea(-1), yf = Ea(1);
function bf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && la(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function Cs(n, e = null) {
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
function Po(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Po(ma, ya, va);
Po(ma, wa, ka);
Po(Sa, Ca, Na, hf);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function vf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return xf(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function xf(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new gi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new gi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = la(o, t, r, e);
  return l ? (n && wf(n, e, l, i, t), !0) : !1;
}
function wf(n, e, t, r, i) {
  let o = Z.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = Z.from(t[c].type.create(t[c].attrs, o));
  n.step(new Tt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new we(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, h = !0; c < d; c++, h = !1)
    !h && yn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function kf(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? Sf(e, t, n, o) : Cf(e, t, o) : !0 : !1;
  };
}
function Sf(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Tt(o - 1, s, o, s, new we(Z.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new gi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = yr(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Wn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function Cf(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let p = t.end, m = t.endIndex - 1, g = t.startIndex; m > g; m--)
    p -= i.child(m).nodeSize, r.delete(p - 1, p + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? Z.empty : Z.from(i))))
    return !1;
  let d = o.pos, h = d + s.nodeSize;
  return r.step(new Tt(d - (l ? 1 : 0), h + (a ? 1 : 0), d + 1, h - 1, new we((l ? Z.empty : Z.from(i.copy(Z.empty))).append(a ? Z.empty : Z.from(i.copy(Z.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Nf(n) {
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
      let u = a.lastChild && a.lastChild.type == l.type, c = Z.from(u ? n.create() : null), d = new we(Z.from(n.create(null, Z.from(l.type.create(null, c)))), u ? 3 : 1, 0), h = o.start, p = o.end;
      t(e.tr.step(new Tt(h - (u ? 3 : 1), p, h, p, d, 1, !0)).scrollIntoView());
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
var Tf = class Aa {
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
        const v = this.buildProps(u, t), b = p(...g)(v);
        return l.push(b), d;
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
const Ef = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), Mf = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Af = () => ({ state: n, tr: e, dispatch: t }) => {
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
}, Rf = (n) => (e) => n(e), If = () => ({ state: n, dispatch: e }) => Ca(n, e), $f = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Gt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Df = () => ({ tr: n, dispatch: e }) => {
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
function Pt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Lf = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = Pt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Pf = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, zf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Ns = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return zf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Of = (n, e, t) => ({
  from: Ns(n, t, "left"),
  to: Ns(e, t, "right")
}), Ff = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = Of(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(Gt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Bf = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Hf = () => ({ state: n, dispatch: e }) => df(n, e);
function _f(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function xi(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : _f(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ra(n, e, t = {}) {
  return n.find((r) => r.type === e && xi(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Ts(n, e, t = {}) {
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
  for (; i > 0 && Ts([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && Ts([...n.parent.child(s).marks], e, t); )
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
const Kf = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = In(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = Ia(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const h = Gt.create(s, d.from, d.to);
      t.setSelection(h);
    }
  }
  return !0;
}, jf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function $a(n) {
  return n instanceof Gt;
}
function On(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Wf(n, e = null) {
  if (!e) return null;
  const t = tr.atStart(n), r = tr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Gt.create(n, On(0, i, o), On(n.content.size, i, o)) : Gt.create(n, On(e, i, o), On(e, i, o));
}
function Es() {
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
function qf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Vf = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (wi() || Es()) && r.dom.focus(), qf() && !wi() && !Es() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !$a(t.state.selection))
    return s(), !0;
  const l = Wf(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Jf = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Yf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Da = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Da(r);
  }
  return n;
};
function Zr(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Da(t);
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
    if (Array.isArray(n) && n.length > 0) return Z.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), fr("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, l = "";
      const a = new Md({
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
function Pa(n) {
  return !("type" in n);
}
function za(n, e, t) {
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
const Uf = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    t = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let l;
    const a = (v) => {
      o.emit("contentError", {
        editor: o,
        error: v,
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
    } catch (v) {
      a(v);
    }
    try {
      var s;
      l = fr(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (v) {
      return a(v), !1;
    }
    let { from: c, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, h = !0, p = !0;
    const m = Pa(l) ? l.content : [l];
    if (m.forEach((v) => {
      v.check(), h = h ? v.isText && v.marks.length === 0 : !1, p = p ? v.isBlock : !1;
    }), c === d && p) {
      const { parent: v } = r.doc.resolve(c);
      v.isTextblock && !v.type.spec.code && !v.childCount && (c -= 1, d += 1);
    }
    let g;
    if (h)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : La(e) ? g = m.map((v) => {
        var b;
        return (b = v.text) !== null && b !== void 0 ? b : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, c, d);
    else {
      g = Z.from(m);
      const v = r.doc.resolve(c), b = v.node(), k = v.parentOffset === 0, T = b.isText || b.isTextblock, x = b.content.size > 0;
      k && T && x && p && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
    }
    t.updateSelection && za(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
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
const Gf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
  return h ? (t && (e.insert(a.pos, h), l && za(e, e.steps.length - 1, -1)), !0) : !1;
}, Xf = () => ({ state: n, dispatch: e }) => af(n, e), Qf = () => ({ state: n, dispatch: e }) => cf(n, e), Zf = () => ({ state: n, dispatch: e }) => ya(n, e), eh = () => ({ state: n, dispatch: e }) => wa(n, e), th = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = $i(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, nh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = $i(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, rh = () => ({ state: n, dispatch: e }) => sf(n, e), ih = () => ({ state: n, dispatch: e }) => lf(n, e);
function Fa() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function oh(n) {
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
const sh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = oh(n).split(/-(?!$)/), s = o.find((u) => ![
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
function zo(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? Pt(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const h = Math.max(r, d), p = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: h,
      to: p
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => xi(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const lh = (n, e = {}) => ({ state: t, dispatch: r }) => zo(t, Pt(n, t.schema), e) ? uf(t, r) : !1, ah = () => ({ state: n, dispatch: e }) => Na(n, e), ch = (n) => ({ state: e, dispatch: t }) => {
  const r = Pt(n, e.schema);
  return kf(r)(e, t);
}, uh = () => ({ state: n, dispatch: e }) => Sa(n, e);
function Ba(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Ms(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const dh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Ba(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Pt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, Ms(c.attrs, e))), s && c.marks.length && c.marks.forEach((h) => {
        s === h.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(Ms(h.attrs, e))));
      });
    });
  }), a;
}, fh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), hh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Cc(n.doc);
    n.setSelection(t);
  }
  return !0;
}, ph = () => ({ state: n, dispatch: e }) => va(n, e), mh = () => ({ state: n, dispatch: e }) => ka(n, e), gh = () => ({ state: n, dispatch: e }) => pf(n, e), yh = () => ({ state: n, dispatch: e }) => yf(n, e), bh = () => ({ state: n, dispatch: e }) => gf(n, e);
function vh(n, e, t = {}, r = {}) {
  return fr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const xh = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = vh(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const c = Pa(u) ? u.content : [u];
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
function wh(n, e) {
  const t = In(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function kh(n, e) {
  const t = new nf(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function Sh(n, e) {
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
  return (e) => Sh(e.$from, n);
}
function zr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? zr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? zr(n.parent, e, t) : null
  }) : n.config[e];
}
function Ch(n) {
  return typeof n == "function";
}
function so(n, e = void 0, ...t) {
  return Ch(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Ha(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function Nh(n, e, t) {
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
function Th(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Eh(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function Mh(n) {
  const e = Eh(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function Ah(n) {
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
  }), Mh(r);
}
function ii(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Rh(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? In(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => xi(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const h = c.pos, p = d.pos;
    n.doc.nodesBetween(h, p, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(h, g), b = Math.min(p, g + m.nodeSize), k = b - v;
      s += k, l.push(...m.marks.map((T) => ({
        mark: T,
        from: v,
        to: b
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => xi(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function Vi(n, e) {
  const { nodeExtensions: t } = Ha(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = so(zr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function _a(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (_a(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Ih(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if ($a(r) && (i = r.$cursor), i) {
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
const $h = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = In(n, r.schema);
  if (i)
    if (s) {
      const u = wh(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(c, d, (h, p) => {
        const m = Math.max(p, c), g = Math.min(p + h.nodeSize, d);
        h.marks.find((v) => v.type === a) ? h.marks.forEach((v) => {
          a === v.type && t.addMark(m, g, a.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(m, g, a.create(e));
      });
    });
  return Ih(r, t, a);
}, Dh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Lh = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = Pt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => Cs(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => Cs(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Ph = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = On(n, 0, r.content.size), o = lr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, zh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, Oh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Gt.atStart(r).from, l = Gt.atEnd(r).to, a = On(i, s, l), u = On(o, s, l), c = Gt.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, Fh = (n) => ({ state: e, dispatch: t }) => {
  const r = Pt(n, e.schema);
  return Nf(r)(e, t);
};
function As(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Bh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = ii(u, l.node().type.name, l.node().attrs);
  if (o instanceof lr && o.node.isBlock)
    return !l.parentOffset || !yn(s, l.pos) ? !1 : (r && (n && As(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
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
    if (m && (o instanceof Gt && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, p), h && !d && !l.parentOffset && l.parent.type !== h)) {
      const g = e.mapping.map(l.before()), v = e.doc.resolve(g);
      l.node(-1).canReplaceWith(v.index(), v.index() + 1, h) && e.setNodeMarkup(e.mapping.map(l.before()), h);
    }
    n && As(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Hh = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = Pt(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var h;
      let b = Z.empty;
      const k = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let K = l.depth - k; K >= l.depth - 3; K -= 1) b = Z.from(l.node(K).copy(b));
      const T = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, x = {
        ...ii(d, l.node().type.name, l.node().attrs),
        ...e
      }, M = ((h = s.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(x)) || void 0;
      b = b.append(Z.from(s.createAndFill(null, M) || void 0));
      const N = l.before(l.depth - (k - 1));
      t.replace(N, l.after(-T), new we(b, 4 - k, 0));
      let D = -1;
      t.doc.nodesBetween(N, t.doc.content.size, (K, w) => {
        if (D > -1) return !1;
        K.isTextblock && K.content.size === 0 && (D = w + 1);
      }), D > -1 && t.setSelection(Gt.near(t.doc.resolve(D))), t.scrollIntoView();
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
  const v = p ? [{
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
    const { selection: b, storedMarks: k } = r, { splittableMarks: T } = o.extensionManager, x = k || b.$to.parentOffset && b.$from.marks();
    if (t.split(l.pos, 2, v).scrollIntoView(), !x || !i) return !0;
    const M = x.filter((N) => T.includes(N.type.name));
    t.ensureMarks(M);
  }
  return !0;
};
function Rs(n) {
  return !n || n === "1" ? null : n;
}
function Ka(n, e) {
  return Rs(n) === Rs(e);
}
const Ji = (n, e) => {
  const t = Oo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, t.pos)) || !Ka(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Yi = (n, e) => {
  const t = Oo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, r)) || !Ka(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function _h(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Gt.between(r, i);
}
const Kh = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: h } = i.extensionManager, p = Pt(n, s.schema), m = Pt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: b, $to: k } = g, T = b.blockRange(k), x = v || g.$to.parentOffset && g.$from.marks();
  if (!T) return !1;
  const M = Oo((U) => Vi(U.type.name, d))(g), N = g.from === 0 && g.to === s.doc.content.size, D = s.doc.content.content, K = D.length === 1 ? D[0] : null, w = N && K && Vi(K.type.name, d) ? {
    node: K,
    pos: 0
  } : null, B = M ?? w, F = !!M && T.depth >= 1 && T.depth - M.depth <= 1, J = !!w;
  if ((F || J) && B) {
    if (B.node.type === p)
      return N && J ? a().command(({ tr: U, dispatch: X }) => {
        const ie = _h(U);
        return ie ? (U.setSelection(ie), X && X(U), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Vi(B.node.type.name, d) && p.validContent(B.node.content)) return a().command(() => (o.setNodeMarkup(B.pos, p), !0)).command(() => Ji(o, p)).command(() => Yi(o, p)).run();
  }
  return !t || !x || !l ? a().command(() => c().wrapInList(p, r) ? !0 : u.clearNodes()).wrapInList(p, r).command(() => Ji(o, p)).command(() => Yi(o, p)).run() : a().command(() => {
    const U = c().wrapInList(p, r), X = x.filter((ie) => h.includes(ie.type.name));
    return o.ensureMarks(X), U ? !0 : u.clearNodes();
  }).wrapInList(p, r).command(() => Ji(o, p)).command(() => Yi(o, p)).run();
}, jh = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = In(n, r.schema);
  return Rh(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Wh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = Pt(n, r.schema), s = Pt(e, r.schema), l = zo(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, qh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = Pt(n, t.schema);
  return zo(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Vh = () => ({ state: n, dispatch: e }) => {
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
}, Jh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, Yh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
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
}, Uh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, Gh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Ba(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Pt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, d = u.$to.pos;
    let h, p, m, g;
    t.selection.empty ? r.doc.nodesBetween(c, d, (v, b) => {
      o && o === v.type && (a = !0, m = Math.max(b, c), g = Math.min(b + v.nodeSize, d), h = b, p = v);
    }) : r.doc.nodesBetween(c, d, (v, b) => {
      b < c && o && o === v.type && (a = !0, m = Math.max(b, c), g = Math.min(b + v.nodeSize, d), h = b, p = v), b >= c && b <= d && (o && o === v.type && (a = !0, i && t.setNodeMarkup(b, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((k) => {
        if (s === k.type && (a = !0, i)) {
          const T = Math.max(b, c), x = Math.min(b + v.nodeSize, d);
          t.addMark(T, x, s.create({
            ...k.attrs,
            ...e
          }));
        }
      }));
    }), p && (h !== void 0 && i && t.setNodeMarkup(h, void 0, {
      ...p.attrs,
      ...e
    }), s && p.marks.length && p.marks.forEach((v) => {
      s === v.type && i && t.addMark(m, g, s.create({
        ...v.attrs,
        ...e
      }));
    }));
  }), a;
}, Xh = new an("__tiptap_decorations__"), Qh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Xh, {
  type: "force",
  name: n
}), !0), Zh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Pt(n, t.schema);
  return bf(i, e)(t, r);
}, ep = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Pt(n, t.schema);
  return vf(i, e)(t, r);
};
var tp = /* @__PURE__ */ dd({
  blur: () => Ef,
  clearContent: () => Mf,
  clearNodes: () => Af,
  command: () => Rf,
  createParagraphNear: () => If,
  cut: () => $f,
  deleteCurrentNode: () => Df,
  deleteNode: () => Lf,
  deleteRange: () => Pf,
  deleteSelection: () => Ff,
  enter: () => Bf,
  exitCode: () => Hf,
  extendMarkRange: () => Kf,
  first: () => jf,
  focus: () => Vf,
  forEach: () => Jf,
  insertContent: () => Yf,
  insertContentAt: () => Uf,
  insertDefaultBlock: () => Gf,
  joinBackward: () => Zf,
  joinDown: () => Qf,
  joinForward: () => eh,
  joinItemBackward: () => th,
  joinItemForward: () => nh,
  joinTextblockBackward: () => rh,
  joinTextblockForward: () => ih,
  joinUp: () => Xf,
  keyboardShortcut: () => sh,
  lift: () => lh,
  liftEmptyBlock: () => ah,
  liftListItem: () => ch,
  newlineInCode: () => uh,
  resetAttributes: () => dh,
  scrollIntoView: () => fh,
  selectAll: () => hh,
  selectNodeBackward: () => ph,
  selectNodeForward: () => mh,
  selectParentNode: () => gh,
  selectTextblockEnd: () => yh,
  selectTextblockStart: () => bh,
  setContent: () => xh,
  setMark: () => $h,
  setMeta: () => Dh,
  setNode: () => Lh,
  setNodeSelection: () => Ph,
  setTextDirection: () => zh,
  setTextSelection: () => Oh,
  sinkListItem: () => Fh,
  splitBlock: () => Bh,
  splitListItem: () => Hh,
  toggleList: () => Kh,
  toggleMark: () => jh,
  toggleNode: () => Wh,
  toggleWrap: () => qh,
  undoInputRule: () => Vh,
  unsetAllMarks: () => Jh,
  unsetMark: () => Yh,
  unsetTextDirection: () => Uh,
  updateAttributes: () => Gh,
  updateDecorations: () => Qh,
  wrapIn: () => Zh,
  wrapInList: () => ep
});
typeof process < "u" && process.env.NODE_ENV;
function np(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function ei(n) {
  return np(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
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
    return { ...so(zr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...so(zr(this, "addStorage", {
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
}, rp = class qa extends Wa {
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
}, Qt = class Va extends Wa {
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
Qt.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = Th(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => Nh(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
Qt.create({
  name: "commands",
  addCommands() {
    return { ...tp };
  }
});
Qt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = kh(n.before, [n, ...e]);
      Ah(a).forEach((c) => {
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
        if (c instanceof rn) {
          var h, p;
          const m = u.slice(d).map(c.from, -1), g = u.slice(d).map(c.to), v = u.invert().map(m, -1), b = u.invert().map(g), k = m > 0 ? (h = a.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some((x) => x.eq(c.mark)) : !1, T = (p = a.doc.nodeAt(g)) === null || p === void 0 ? void 0 : p.marks.some((x) => x.eq(c.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: c.mark,
            from: c.from,
            to: c.to,
            deletedRange: {
              from: v,
              to: b
            },
            newRange: {
              from: m,
              to: g
            },
            partial: !!(T || k),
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
Qt.create({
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
Qt.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new vn({
      key: new an("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const ip = new an("focusEvents");
Qt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new vn({
      key: ip,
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
Qt.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: l }) => {
        const { selection: a, doc: u } = l, { empty: c, $anchor: d } = a, { pos: h, parent: p } = d, m = d.parent.isTextblock && h > 0 ? l.doc.resolve(h - 1) : d, g = m.parent.type.spec.isolating, v = d.pos - d.parentOffset, b = g && m.parent.childCount === 1 ? v === d.pos : tr.atStart(u).from === h;
        return !c || !p.type.isTextblock || p.textContent.length || !b || b && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
        if (o || !(s === a && l === u) || !_a(t.doc)) return;
        const c = t.tr, d = Ma({
          state: t,
          transaction: c
        }), { commands: h } = new Tf({
          editor: this.editor,
          state: d
        });
        if (h.clearNodes(), !!c.steps.length)
          return c;
      }
    })];
  }
});
Qt.create({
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
Qt.create({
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
Qt.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = Ha(this.extensions);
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
const op = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), sp = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), lp = /^(https?:\/\/|mailto:)/i;
function ap(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    sp.has(i) && o && e.push(`${i}: ${o}`);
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
  if (!op.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!lp.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = ap(o || "");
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
function Ja(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function cp(n) {
  const e = Ja(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(lo(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Qm(n) {
  const e = Ja(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Zm(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function up(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Is(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const dp = { text: "#52525b" }, fp = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var h;
  const s = n.attrs.field ?? "", l = t.options, a = ((h = l.resolve) == null ? void 0 : h.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? dp, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ f(
    wc,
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
        var b;
        if (p.button !== 0 || !r.isEditable) return;
        p.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = i.state.doc.resolve(m), v = g.nodeAfter;
        v && lr.isSelectable(v) && i.dispatch(i.state.tr.setSelection(new lr(g))), (b = l.onTokenClick) == null || b.call(l, s, p.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ f("span", { className: "rt-token-nested", children: c }) : c
    }
  );
}, hp = Pc.extend({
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
    return xc(fp);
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
    return ["span", vc({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), pp = 240, mp = 280, gp = ({ props: n, onApi: e }) => {
  const t = Ai(), r = S(e);
  r.current = e, fe(() => {
    r.current(t);
  }, [t]);
  const i = S(null);
  fe(() => {
    var s;
    t.pointerDriven || bn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), fe(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = Br();
  return /* @__PURE__ */ f(Hr.Provider, { value: t, children: /* @__PURE__ */ f(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: mp, maxHeight: pp },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ f("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ f(
        yp,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, yp = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = Il({
    label: () => n.label,
    activate: t
  }), s = et(), l = { padding: `${_(8, 12, s)}px ${_(12, 16, s)}px`, fontSize: _(12, 14, s) };
  return /* @__PURE__ */ E(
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
}, $s = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ f(gp, { props: r, onApi: (i) => {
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
      const o = zc(i);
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
        if (l === "Enter" && sn(r)) return !1;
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
}, bp = rp.create({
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
}), oi = new an("retainedSelectionHighlight"), vp = Qt.create({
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
              decorations: s ? Wr.empty : Wr.create(n.doc, [Nc.inline(i, o, { class: "rt-retained-selection" })])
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
}), eg = {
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
function Ya(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function xp(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Ya(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const wp = ot.forwardRef(({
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
  const m = Ht(), g = (m == null ? void 0 : m.mode) ?? "dark", v = (m == null ? void 0 : m.accent) ?? "zinc", b = S(a);
  b.current = a;
  const k = S(u);
  k.current = u;
  const T = S(c);
  T.current = c;
  const x = S(d);
  x.current = d;
  const M = S(h);
  M.current = h;
  const N = S(null), D = S(null), K = S(e);
  K.current = e;
  const w = S(r);
  w.current = r;
  const B = S(l);
  B.current = l;
  const F = S(null), J = ($) => {
    var C;
    const L = $.getAttributes("textStyle"), pe = $.getAttributes("reportTextStyle"), { from: A, to: W, empty: me } = $.state.selection;
    let Re = !1, Q = !1, Te = !1;
    if (!me) {
      const j = /* @__PURE__ */ new Set(), Y = /* @__PURE__ */ new Set(), be = /* @__PURE__ */ new Set();
      $.state.doc.nodesBetween(A, W, (Ee) => {
        if (!Ee.isText) return;
        const Ne = Ee.marks.find((Me) => Me.type.name === "textStyle");
        j.add((Ne == null ? void 0 : Ne.attrs.fontFamily) || ""), Y.add((Ne == null ? void 0 : Ne.attrs.fontSize) || "");
        const ye = Ee.marks.find((Me) => Me.type.name === "reportTextStyle");
        be.add((ye == null ? void 0 : ye.attrs.styleId) || "");
      }), Re = j.size > 1, Q = Y.size > 1, Te = be.size > 1;
    }
    const ce = {
      bold: $.isActive("bold"),
      italic: $.isActive("italic"),
      underline: $.isActive("underline"),
      strike: $.isActive("strike"),
      link: $.isActive("link"),
      color: L.color || "",
      fontFamily: L.fontFamily || "",
      fontSize: L.fontSize || "",
      textStyle: pe.styleId || "",
      hasSelection: !me,
      fontFamilyMixed: Re,
      fontSizeMixed: Q,
      textStyleMixed: Te
    }, ne = F.current;
    ne && ne.bold === ce.bold && ne.italic === ce.italic && ne.underline === ce.underline && ne.strike === ce.strike && ne.link === ce.link && ne.color === ce.color && ne.fontFamily === ce.fontFamily && ne.fontSize === ce.fontSize && ne.textStyle === ce.textStyle && ne.hasSelection === ce.hasSelection && ne.fontFamilyMixed === ce.fontFamilyMixed && ne.fontSizeMixed === ce.fontSizeMixed && ne.textStyleMixed === ce.textStyleMixed || (F.current = ce, (C = B.current) == null || C.call(B, ce));
  }, U = ($) => {
    var me;
    const L = $.state.selection;
    let pe = null;
    L instanceof lr && L.node.type.name === "token" ? (pe = { key: L.node.attrs.field ?? "", pos: L.from }, N.current = L.from) : N.current != null && (N.current = $.state.tr.mapping.map(N.current));
    const A = D.current, W = A && pe && A.key === pe.key && A.pos === pe.pos;
    !A && !pe || W || (D.current = pe, (me = M.current) == null || me.call(M, pe));
  }, X = ($) => {
    const L = cp(up($));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(L) ? "" : L;
  }, ie = ot.useMemo(() => {
    const $ = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: A }) => {
        var W;
        return ((W = k.current) == null ? void 0 : W.call(k, A)) ?? [];
      },
      command: ({ editor: A, range: W, props: me }) => {
        A.chain().focus().insertContentAt(W, { type: "token", attrs: { field: me.field } }).run();
      },
      render: $s
    }, L = hp.configure({
      resolve: b.current ?? null,
      suggestion: $,
      onTokenClick: (A, W, me) => {
        var Re;
        N.current = me, (Re = x.current) == null || Re.call(x, A, W, me);
      }
    }), pe = Qt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Lc({
            pluginKey: new an("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: A, range: W }) => Ya(A, W.from) != null,
            items: ({ editor: A, query: W }) => {
              var Re;
              const me = xp(A);
              return me ? ((Re = T.current) == null ? void 0 : Re.call(T, me.chipKey, W)) ?? [] : [];
            },
            command: ({ editor: A, range: W, props: me }) => {
              A.chain().focus().insertContentAt(W, { type: "token", attrs: { field: me.field } }).run();
            },
            render: $s
          })
        ];
      }
    });
    return [L, pe];
  }, []), ae = ot.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), de = ot.useMemo(
    () => ae ? { attributes: ae } : void 0,
    [ae]
  ), z = kc({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...de ? { editorProps: de } : {},
    extensions: [
      Tc,
      Ec.configure({ placeholder: t }),
      Mc,
      Ac,
      Rc,
      bp,
      vp,
      Ic,
      Dc,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      $c.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...ie
    ],
    content: Is(n || ""),
    editable: !r,
    onUpdate: ({ editor: $ }) => {
      K.current(X($.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: $ }) => {
      J($), U($);
    }
  });
  return fe(() => {
    if (!z || z.isFocused) return;
    X(z.getHTML()) !== n && (F.current = null, z.commands.setContent(Is(n || ""), { emitUpdate: !1 }), J(z));
  }, [n, z]), fe(() => {
    z && z.setEditable(!r);
  }, [r, z]), fe(() => {
    z && (F.current = null, J(z), U(z));
  }, [z]), Vs(p, () => ({
    exec: ($, L, pe) => {
      if (!z || w.current) return;
      const A = z.chain(), W = (pe == null ? void 0 : pe.focus) === !1 ? A : A.focus();
      switch ($) {
        case "bold":
          W.toggleBold().run();
          break;
        case "italic":
          W.toggleItalic().run();
          break;
        case "underline":
          W.toggleUnderline().run();
          break;
        case "strikeThrough":
          W.toggleStrike().run();
          break;
        case "foreColor":
          L && W.setColor(L).run();
          break;
        case "unsetColor":
          W.unsetColor().run();
          break;
        case "fontFamily":
          L && W.setFontFamily(L).run();
          break;
        case "unsetFontFamily":
          W.unsetFontFamily().run();
          break;
        case "fontSize":
          L && W.setFontSize(L).run();
          break;
        case "unsetFontSize":
          W.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          L && W.setMark("reportTextStyle", { styleId: L }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          W.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          W.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          L && W.extendMarkRange("link").setLink({ href: L }).run();
          break;
        case "unlink":
          W.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: ($) => z == null ? void 0 : z.commands.focus($),
    insertToken: ($) => {
      !z || w.current || z.chain().focus().insertContent({ type: "token", attrs: { field: $ } }).run();
    },
    replaceToken: ($) => {
      if (!z || w.current) return;
      const L = N.current;
      L != null && z.commands.command(({ tr: pe }) => {
        const A = pe.doc.nodeAt(L);
        if (!A || A.type.name !== "token") return !1;
        pe.setNodeMarkup(L, void 0, { field: $ });
        const W = pe.doc.resolve(L);
        return W.nodeAfter && W.nodeAfter.type.name === "token" && pe.setSelection(new lr(W)), !0;
      });
    },
    holdSelectionHighlight: ($) => {
      !z || z.isDestroyed || z.view.dispatch(z.state.tr.setMeta(oi, { held: $ }));
    }
  }), [z]), /* @__PURE__ */ f("div", { "data-mode": g, "data-accent": v, className: "contents", children: /* @__PURE__ */ f(Sc, { editor: z, className: `richtext-editor ${i || ""}` }) });
});
wp.displayName = "RichTextEditor";
const kp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Sp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Ds = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ f("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ f("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Cp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = re(!1), s = Ht();
  s == null || s.mode;
  const l = Mi(s);
  return /* @__PURE__ */ f(
    _r,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ E("button", { type: "button", disabled: e, className: `${ad} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ f("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ f("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ f(cn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: kp.map((a) => /* @__PURE__ */ f(Zn, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ f("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, Np = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = re(!1), o = Ri(), s = Ht(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Mi(s), [u, c] = re(""), d = () => {
    var p;
    const h = u.trim();
    h && ((p = n.current) == null || p.exec("link", h), i(!1));
  };
  return /* @__PURE__ */ f(
    _r,
    {
      open: r,
      onOpenChange: i,
      theme: a,
      width: "w-64",
      trigger: /* @__PURE__ */ f(
        Je,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (h) => h.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ f(uc, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ E("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ f(
          "input",
          {
            value: u,
            onChange: (h) => c(h.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (h) => {
              if (h.key === "Enter") {
                if (h.preventDefault(), sn(h)) return;
                d();
              }
            },
            style: o.input,
            className: sd + " w-full"
          }
        ),
        /* @__PURE__ */ E("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ f(Je, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ f(
            Je,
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
}, tg = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = re(!1), d = (T, x) => {
    var M;
    return (M = n.current) == null ? void 0 : M.exec(T, x);
  }, h = Ri(), p = Ht(), m = (p == null ? void 0 : p.mode) ?? "dark", g = Mi(p), v = (T) => !!(r != null && r[T]), b = "flex items-center gap-1 shrink-0", k = a ? /* @__PURE__ */ f("div", { className: Fl }) : null;
  return /* @__PURE__ */ E("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ E("div", { className: b, children: [
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (T) => T.preventDefault(), onClick: () => d("bold"), style: { ...h.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (T) => T.preventDefault(), onClick: () => d("italic"), style: { ...h.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ f(Gn, { content: "Underline", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (T) => T.preventDefault(), onClick: () => d("underline"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(lc, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ f(Gn, { content: "Strikethrough", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (T) => T.preventDefault(), onClick: () => d("strikeThrough"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(ac, { className: "w-3 h-3" }) }) })
    ] }),
    k,
    /* @__PURE__ */ f("div", { className: b, children: /* @__PURE__ */ f(Np, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    k,
    /* @__PURE__ */ f("div", { className: b, children: /* @__PURE__ */ f(
      _r,
      {
        open: u,
        onOpenChange: c,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ E(Je, { theme: m, disabled: e, style: h.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ f("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ f(Ds, {}),
          /* @__PURE__ */ f(cn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ E("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ f(
            "button",
            {
              onClick: () => {
                d("unsetColor"), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ f(Ds, { className: "w-3.5 h-3.5" })
            }
          ),
          Sp.map((T) => /* @__PURE__ */ f(
            "button",
            {
              onClick: () => {
                d("foreColor", T), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${T === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: T },
              title: T
            },
            T
          ))
        ] })
      }
    ) }),
    (o || s || l) && /* @__PURE__ */ E(st, { children: [
      k,
      /* @__PURE__ */ E("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ f(Cp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ E("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ f(Gn, { content: "Clear formatting", children: /* @__PURE__ */ f(
            Je,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (T) => T.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...h.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ f(cc, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ E(st, { children: [
      k,
      /* @__PURE__ */ f("div", { className: b, children: i })
    ] })
  ] });
};
function Fo(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Tp(n, e, t, r, i) {
  return Fo(n + e * i, t, r);
}
const Ep = 2;
function Mp(n, e, t, r, i) {
  return Fo(n + Math.trunc(e / Ep) * i, t, r);
}
const Ap = 3;
function ng({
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
  const [p, m] = re(null), [g, v] = re(!1), b = S(!1), k = S(null), T = S(null), x = S(null), M = et(), N = Ll(), D = u === void 0;
  fe(() => () => {
    var z;
    return (z = k.current) == null ? void 0 : z.call(k);
  }, []), Ze(() => {
    const z = x.current, $ = T.current;
    !D && z && $ && ($.style.color = getComputedStyle(z).color);
  }, [D, u]), fe(() => {
    b.current || m(null);
  }, [n]);
  const K = n ?? r, w = p !== null ? p : n != null ? String(n) : d ? "" : String(r), B = (z) => Fo(z, e, t), F = (z) => {
    const $ = Tp(K, z, e, t, o);
    $ !== K && (b.current && m(String($)), i($));
  }, J = (z) => {
    if (l || s || z.pointerType !== "mouse" || z.button !== 0) return;
    const $ = z.currentTarget, L = z.clientY, pe = K;
    let A = pe, W = !1;
    const me = (Q) => {
      const Te = L - Q.clientY;
      if (!W) {
        if (Math.abs(Te) < Ap) return;
        W = !0, $.blur(), $.style.userSelect = "none";
      }
      const ce = Mp(pe, Te, e, t, o);
      ce !== A && (A = ce, i(ce));
    }, Re = () => {
      k.current = null, window.removeEventListener("pointermove", me), window.removeEventListener("pointerup", Re), window.removeEventListener("pointercancel", Re), $.style.userSelect = "", W && $.blur();
    };
    k.current = Re, window.addEventListener("pointermove", me), window.addEventListener("pointerup", Re), window.addEventListener("pointercancel", Re);
  }, U = (z) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": z === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || (z === 1 ? K >= t : K <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: ($) => $.preventDefault(),
    onClick: () => F(z)
  }), X = D ? _(22, 30, M) : _(16, 22, M), ie = D ? _(14, 18, M) : _(11, 15, M), ae = Math.max(0, Math.ceil((24 - (X - 2)) / 2)), de = Math.round(_(11, 5, M));
  return /* @__PURE__ */ E(
    "span",
    {
      ref: T,
      className: `ui-number ${D ? "ui-number-box" : ""}`,
      ...h ? { "data-theme": h } : {},
      children: [
        /* @__PURE__ */ f(
          "input",
          {
            ref: x,
            type: "number",
            "aria-label": a,
            title: c,
            placeholder: d,
            value: w,
            readOnly: s,
            disabled: l,
            className: u ?? "ui-input w-20",
            style: {
              ...D ? { ...N, minHeight: _(28, 36, M) } : {},
              paddingRight: X + 2,
              cursor: l || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              b.current = !0, v(!0);
            },
            onChange: (z) => {
              const $ = z.target.value;
              m($);
              const L = parseInt($, 10);
              $ !== "" && !Number.isNaN(L) && i(B(L));
            },
            onBlur: () => {
              if (b.current = !1, v(!1), p === null) return;
              const z = parseInt(p, 10);
              Number.isNaN(z) || i(B(z)), m(null);
            },
            onKeyDown: (z) => {
              if (z.key === "Enter") {
                if (sn(z)) return;
                z.target.blur();
              }
              z.key === "Escape" && (m(null), z.target.blur()), !s && !l && (z.key === "ArrowUp" || z.key === "ArrowDown") && (z.preventDefault(), F(z.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: J
          }
        ),
        /* @__PURE__ */ E(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: X,
              "--ui-number-step-hit-x": `${ae}px`,
              "--ui-number-step-overhang": `${de}px`
            },
            children: [
              /* @__PURE__ */ f("button", { ...U(1), className: "ui-number-step", children: /* @__PURE__ */ f(dc, { style: { width: ie, height: ie } }) }),
              /* @__PURE__ */ f("button", { ...U(-1), className: "ui-number-step", children: /* @__PURE__ */ f(cn, { style: { width: ie, height: ie } }) })
            ]
          }
        )
      ]
    }
  );
}
function rg({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = et(), h = En({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), p = _(14, 16, d), m = { width: p, height: p }, g = _(10, 12, d);
  return /* @__PURE__ */ E("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ E("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: h, children: [
      /* @__PURE__ */ E(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ f(li, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ f(cn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
const Rp = "a[href], area[href], button, input, select, textarea, [tabindex]";
function Ls(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function Ua(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function Ga(n, e) {
  if (e && Ls(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(Rp))
      if (Ls(r)) {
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
  const d = S(null), h = S(null), [p, m] = re(null), g = (N) => {
    d.current = N, typeof o == "function" ? o(N) : o && (o.current = N);
  };
  Ze(() => {
    if (n) return;
    const N = d.current;
    if (!N || (h.current = N.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const D = new ResizeObserver(() => {
      h.current = N.getBoundingClientRect().width;
    });
    return D.observe(N), () => D.disconnect();
  }, [n]), Ze(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(h.current);
    const N = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(N);
  }, [n, e]);
  const [v, b] = re(!1), [k, T] = re(null), x = S(!1);
  Ze(() => {
    if (n) {
      x.current = !0, b(!1), T(null);
      return;
    }
    if (!x.current || e !== "auto") return;
    x.current = !1, b(!0);
    let N = 0, D = 0;
    return (() => {
      var F;
      const w = (F = d.current) == null ? void 0 : F.firstElementChild, B = (w == null ? void 0 : w.getBoundingClientRect().width) ?? 0;
      B > 0 ? (N = requestAnimationFrame(() => T(B)), D = window.setTimeout(() => {
        b(!1), T(null);
      }, Rt + 30)) : b(!1);
    })(), () => {
      cancelAnimationFrame(N), window.clearTimeout(D);
    };
  }, [n, e]);
  const M = n ? p ?? t : v ? k ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ E(
    "div",
    {
      ...c,
      ref: g,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${a}`,
      style: {
        ...u,
        width: l ? "100%" : M,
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
function Ip({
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
  actions: v,
  leadingIcon: b,
  showClear: k = !0,
  onSubmit: T,
  onCancel: x,
  cancelOnEscape: M = !1,
  cancelOnOutside: N = !1,
  className: D = "",
  "aria-label": K
}) {
  const [w, B] = re(p), F = S(w);
  F.current = w;
  const J = S(null), U = S(null), X = S(null), ie = rl(), ae = et(), de = _(9, 13, ae), z = se((C) => {
    F.current !== C && (F.current = C, B(C), m == null || m(C));
  }, [m]), $ = se((C = !1) => {
    var j;
    z(!1), (j = U.current) == null || j.blur(), C && requestAnimationFrame(() => {
      var Y;
      return (Y = X.current) == null ? void 0 : Y.focus();
    });
  }, [z]), L = se(() => {
    const C = U.current;
    if (!C) return;
    C.focus({ preventScroll: !0 });
    const j = C.value.length;
    C.setSelectionRange(j, j);
  }, []), pe = se(() => {
    F.current || bc(() => z(!0)), L();
  }, [z, L]);
  fe(() => {
    p && !F.current && z(!0);
  }, [p, z]), Ze(() => {
    p && w && L();
  }, [p, w, L]), fe(() => {
    var Y;
    if (!w) return;
    const C = ((Y = J.current) == null ? void 0 : Y.ownerDocument) ?? document, j = (be) => {
      var Ne;
      const Ee = be.target;
      Ee && ((Ne = J.current) != null && Ne.contains(Ee) || (N && (x == null || x()), $()));
    };
    return C.addEventListener("pointerdown", j, !0), () => C.removeEventListener("pointerdown", j, !0);
  }, [w, $, N, x]);
  const A = se((C) => {
    var Y;
    if (!w) return;
    const j = C.relatedTarget;
    j && ((Y = J.current) != null && Y.contains(j)) || (N && (x == null || x()), $());
  }, [w, $, N, x]), W = se((C) => {
    if (C.key === "Enter") {
      if (C.preventDefault(), sn(C)) return;
      T == null || T(n), $(!0);
      return;
    }
    C.key === "Escape" && (C.preventDefault(), C.stopPropagation(), M ? x == null || x() : e(""), $(!0));
  }, [e, $, M, x, T, n]), me = r === void 0 ? /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) : r, Re = b === void 0 ? me : b, ce = 8 + (((v == null ? void 0 : v.length) || 0) + (k && n ? 1 : 0)) * (ie.box + 2), ne = (C) => /* @__PURE__ */ f(
    "span",
    {
      style: { width: ie.icon, height: ie.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: C
    }
  );
  return /* @__PURE__ */ f(
    Bo,
    {
      expanded: w,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: J,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": w ? "true" : "false",
      className: D,
      onBlur: A,
      trigger: /* @__PURE__ */ f(
        Je,
        {
          ref: X,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: me,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: h,
          keepLabelOnActive: !0,
          onClick: pe,
          className: `${a ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${w ? "pointer-events-none" : ""}`,
          tabIndex: w ? -1 : 0,
          "aria-expanded": w,
          "aria-label": K || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ E(st, { children: [
        Re && /* @__PURE__ */ f(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: de, width: ie.icon, height: ie.icon },
            children: ne(Re)
          }
        ),
        /* @__PURE__ */ f(
          "input",
          {
            ref: U,
            value: n,
            onChange: (C) => e(C.target.value),
            onKeyDown: W,
            placeholder: i,
            "aria-label": K || i,
            tabIndex: w ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Re ? de + ie.icon + 6 : 10, paddingRight: ce },
            className: `${Fn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ E("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((C) => /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": C.label,
              title: C.label,
              tabIndex: w ? 0 : -1,
              onMouseDown: (j) => j.preventDefault(),
              onClick: () => {
                C.onClick(n, { close: () => $(!0) }), C.keepOpen || $(!0);
              },
              style: { width: ie.box, height: ie.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": C.key,
              children: ne(C.icon)
            },
            C.key
          )),
          k && n && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: w ? 0 : -1,
              onClick: () => {
                var C;
                e(""), (C = U.current) == null || C.focus({ preventScroll: !0 });
              },
              style: { width: ie.box, height: ie.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ f(jn, { size: ie.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function ig({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ f(Ci, { className: "w-3.5 h-3.5" }),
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
  const m = (b) => {
    i == null || i(b), s && a("");
  }, g = () => {
    o == null || o(), l && a("");
  }, v = [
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
    Ip,
    {
      ...p,
      value: u,
      onChange: a,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: h,
      leadingIcon: t,
      actions: v,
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
function Dp(n, e, t) {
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
function Xa(n, e, t) {
  const r = $p(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = Dp(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function Lp(n) {
  var c;
  const { hits: e, visibleGroups: t, hasQuery: r } = Xa(n.items, n.groups, n.query), i = [];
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
  onSelectGroup: h,
  onClose: p,
  closeOnSelect: m = !0,
  openOnFocus: g = !0,
  expandableGroups: v = !1,
  browseExpanded: b = !1,
  groupExpandMode: k = "multiple",
  browseAll: T = !1,
  selectedId: x,
  autoFocus: M = !0,
  collapsedWidth: N = 128,
  expandedWidth: D = 288,
  panelWidth: K,
  panelMinWidth: w,
  keepAllRows: B = !1,
  maxMenuHeight: F = 420,
  theme: J = "light",
  morph: U = !0,
  emptyTitle: X,
  emptyHint: ie,
  renderEmpty: ae,
  emptyActions: de,
  leadingActions: z,
  hideLeadingOnEmpty: $ = !1,
  footerActions: L,
  fieldActions: pe,
  multiple: A,
  open: W,
  onOpenChange: me,
  hideTrigger: Re = !1,
  anchorRef: Q,
  portalTarget: Te,
  renderTrigger: ce,
  renderItem: ne,
  highlightOnOpen: C = !0,
  ref: j
}) {
  const Y = u !== void 0, be = sr(), [Ee, Ne] = re(""), ye = Y ? u : Ee, Me = se((y) => {
    Y || Ne(y), c == null || c(y);
  }, [Y, c]), Ae = W !== void 0, [I, G] = re(!1), V = Ae ? W : I, Ie = se((y) => {
    Ae || G(y), me == null || me(y);
  }, [Ae, me]), [xe, ge] = re(t === "inline"), tt = Ye(() => e.map((y) => y.key).join("\0"), [e]), Xe = Ye(() => new Set(tt ? tt.split("\0") : []), [tt]), [He, je] = re(() => b ? Xe : /* @__PURE__ */ new Set()), [It, H] = re(!1), [ee, Be] = re(0), $e = S(!1), yt = S(null), bt = S(null), We = se((y, O = "keyboard") => {
    $e.current = O === "pointer", Be(y);
  }, []), nt = S(null), $t = S(null), ht = S(null), rt = S(null), Ot = S(null), Ct = S(0), Ft = fo(), Dt = mr(), pt = Br(), P = So(), te = Su(), ke = El(), Fe = rl(), Et = 8 + (((pe == null ? void 0 : pe.length) || 0) + (ye ? 1 : 0)) * (Fe.box + 2), [vt, Zt] = re({ top: 0, left: 0, maxH: 288, ready: !1 }), [Lt, en] = re(0);
  fl({
    anchorRef: Q ?? nt,
    panelRef: rt,
    open: V,
    maxHeight: F,
    anchorRectRef: Ot,
    onPosition: (y) => Zt({ top: y.top, left: y.left, maxH: y.maxH, ready: y.ready })
  }), fe(() => {
    const y = (Q == null ? void 0 : Q.current) ?? nt.current;
    !V || !y || en(y.getBoundingClientRect().width);
  }, [V, xe, Q]);
  const [Mt, fn] = re(!1);
  fe(() => {
    V && fn(!0);
  }, [V]);
  const xn = Ei({
    visible: V,
    morph: U,
    anchor: () => {
      var y;
      return ((y = (Q == null ? void 0 : Q.current) ?? nt.current) == null ? void 0 : y.getBoundingClientRect()) ?? null;
    },
    ref: rt,
    cloneOnUnmount: !0,
    onClosed: () => fn(!1)
  });
  fe(() => {
    var O;
    if (!Mt) return;
    const y = (O = rt.current) == null ? void 0 : O.querySelector("[data-search-scroller]");
    if (y)
      return bo(y);
  }, [Mt]);
  const wn = (de || []).map(
    (y) => typeof y.label == "function" ? y.label(ye) : y.label
  ), Ke = Ye(
    () => Lp({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: B ? "" : ye,
      browseGroups: g || b || v,
      browseAll: T,
      expandedGroups: He,
      emptyActionLabels: wn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, ye, B, g, b, v, T, He, wn.join("\0")]
  ), R = Ye(
    () => (z || []).map((y, O) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(ye) : y.label,
      actionIndex: O,
      source: "leading"
    })),
    [z, ye]
  ), ue = Ye(
    () => (L || []).map((y, O) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(ye) : y.label,
      actionIndex: O,
      source: "footer"
    })),
    [L, ye]
  ), ve = Ke.some((y) => y.kind === "empty"), ze = R.length > 0 && !($ && ve), Ce = ze ? R.length : 0, Oe = Ye(
    () => [...ze ? R : [], ...Ke, ...ue],
    [ze, R, Ke, ue]
  ), qe = !!h || v && !ye.trim(), _e = Ye(
    () => Oe.map((y, O) => ({ row: y, index: O })).filter((y) => !(y.row.kind === "empty" || y.row.kind === "item" && y.row.hidden || y.row.kind === "group" && !qe)),
    [Oe, qe]
  ), mt = (v || b) && !ye.trim(), Jt = V && ee >= 0 && _e.some((y) => y.index === ee) ? `${be}-opt-${ee}` : void 0, Ve = !!A, kn = Ye(
    () => n.filter((y) => y.checkable !== !1).map((y) => y.id),
    [n]
  ), jt = Ye(() => ye.trim() ? Xa(n, e, ye).hits.filter((y) => y.item.checkable !== !1).map((y) => y.item.id) : kn, [n, e, ye, kn]), Nt = Ye(() => new Set(jt), [jt]), De = wl({
    mode: (A == null ? void 0 : A.mode) ?? "draft",
    selectedIds: (A == null ? void 0 : A.selectedIds) ?? Sl,
    itemIds: kn,
    visibleIds: jt,
    max: A == null ? void 0 : A.max,
    disabledIds: A == null ? void 0 : A.disabledIds,
    indicator: A == null ? void 0 : A.indicator,
    onCommit: A == null ? void 0 : A.onCommit,
    onDraftChange: A == null ? void 0 : A.onDraftChange,
    onToggle: A == null ? void 0 : A.onToggle
  }), Wt = S(De.reset);
  Wt.current = De.reset;
  const $n = typeof (A == null ? void 0 : A.commitLabel) == "function" ? A.commitLabel(De.count) : (A == null ? void 0 : A.commitLabel) ?? `Select ${De.count}`, lt = se((y = !0) => {
    var O;
    Ie(!1), t === "expandable" && ((O = $t.current) == null || O.blur(), ge(!1), y && requestAnimationFrame(() => {
      Ua(nt.current) && Ga(nt.current, ht.current);
    })), Ae || Me(""), We(0), je(b ? Xe : /* @__PURE__ */ new Set()), p == null || p();
  }, [t, p, Me, b, Xe, Ae, Ie]);
  fe(() => {
    if (ye.trim() || !b) {
      je((y) => y.size ? /* @__PURE__ */ new Set() : y);
      return;
    }
    je((y) => y.size === Xe.size && [...Xe].every((O) => y.has(O)) ? y : Xe);
  }, [ye, b, Xe]);
  const hn = S(!1), qt = S(!1);
  Ze(() => {
    if (!V) {
      hn.current = !1, qt.current = !1, H(!1), b || je((he) => he.size ? /* @__PURE__ */ new Set() : he);
      return;
    }
    if (hn.current || !v || ye.trim()) return;
    const y = x ? [x] : [...(A == null ? void 0 : A.selectedIds) ?? []], O = new Set(y), le = O.size ? e.filter((he) => n.some((Pe) => Pe.group === he.key && O.has(Pe.id))).map((he) => he.key) : [];
    if (le.length === 0) {
      hn.current = !0;
      return;
    }
    const oe = k === "single" ? le.slice(0, 1) : le;
    if (!oe.every((he) => He.has(he))) {
      qt.current = !0, H(!0), je(new Set(oe));
      return;
    }
    if (C && x) {
      const he = Oe.findIndex((Pe) => Pe.kind === "item" && Pe.hit.item.id === x);
      he >= 0 && We(he);
    }
    hn.current = !0;
  }, [V, v, ye, e, n, x, A == null ? void 0 : A.selectedIds, k, He, Oe, C, We, b]);
  const pn = se((y) => {
    je((O) => {
      const le = new Set(O);
      return le.has(y) ? le.delete(y) : (k === "single" && le.clear(), le.add(y)), le;
    });
  }, [k]), tn = se(() => {
    var O;
    if (V) {
      (O = $t.current) == null || O.focus();
      return;
    }
    if (Wt.current(), t === "expandable" && !xe) {
      const le = nt.current;
      if (le) {
        const oe = le.style.transition, he = le.style.width;
        le.style.transition = "none", le.style.width = `${D}px`;
        const Pe = le.getBoundingClientRect();
        Ot.current = { left: Pe.left, top: Pe.top, width: Pe.width, height: Pe.height }, le.style.width = he, le.offsetWidth, le.style.transition = oe, window.clearTimeout(Ct.current), Ct.current = window.setTimeout(() => {
          Ot.current = null;
        }, Rt + 80);
      }
    }
    ge(!0), Ie(!0);
    const y = x ? Ke.findIndex((le) => le.kind === "item" && le.hit.item.id === x) : -1;
    We(y >= 0 ? Ce + y : C ? Ce : -1);
  }, [V, t, xe, D, Ce, Ke, x, C]);
  fe(() => () => {
    window.clearTimeout(Ct.current), Ot.current = null;
  }, []), fe(() => {
    V || (yt.current = null), bt.current = null;
  }, [V, ye]), Ze(() => {
    var y;
    t !== "expandable" || !xe || !V || !M || (y = $t.current) == null || y.focus({ preventScroll: !0 });
  }, [t, xe, V, M]);
  const br = S(lt);
  br.current = lt;
  const vr = V && !Re && (t === "inline" || xe);
  fe(() => {
    var oe;
    if (!vr) return;
    const y = ((oe = nt.current) == null ? void 0 : oe.ownerDocument) ?? document, O = y.defaultView;
    if (!O) return;
    const le = (he) => {
      if (he.key !== "Escape" || he.defaultPrevented) return;
      const Pe = he.target, gt = y.activeElement, wt = (Bt) => {
        var xr, wr;
        return !!Bt && (((xr = nt.current) == null ? void 0 : xr.contains(Bt)) || ((wr = rt.current) == null ? void 0 : wr.contains(Bt)));
      };
      !wt(gt) && !wt(Pe) || (he.preventDefault(), he.stopImmediatePropagation(), br.current());
    };
    return O.addEventListener("keydown", le, !0), () => O.removeEventListener("keydown", le, !0);
  }, [vr]), fe(() => {
    var le;
    if (!V) return;
    const y = ((le = nt.current) == null ? void 0 : le.ownerDocument) ?? Ft;
    if (!y) return;
    const O = (oe) => {
      var Pe, gt, wt, Bt;
      const he = ((Pe = oe.composedPath) == null ? void 0 : Pe.call(oe)[0]) ?? oe.target;
      !he || typeof he.nodeType != "number" || (gt = nt.current) != null && gt.contains(he) || (wt = rt.current) != null && wt.contains(he) || (Bt = Q == null ? void 0 : Q.current) != null && Bt.contains(he) || lt(!1);
    };
    return y.addEventListener("pointerdown", O, !0), () => y.removeEventListener("pointerdown", O, !0);
  }, [V, lt, Ft, Q]);
  const nn = se((y) => {
    var O;
    if (y.kind === "item" ? yt.current = y.hit.item.id : (y.kind === "group" || y.kind === "action") && (yt.current = null), y.kind === "group") {
      if (Ve) {
        const le = (O = A == null ? void 0 : A.groupToken) == null ? void 0 : O.call(A, y.group.key);
        if (le) {
          De.canToggle(le) && De.toggle(le);
          return;
        }
        const oe = n.filter((he) => he.group === y.group.key && he.checkable !== !1 && Nt.has(he.id) && !De.isDisabled(he.id)).map((he) => he.id);
        oe.length && De.toggleGroup(oe);
        return;
      }
      h ? (h(y.group), m && lt()) : qe && pn(y.group.key);
      return;
    }
    if (y.kind === "item") {
      if (Ve) {
        if (De.canToggle(y.hit.item.id)) {
          const le = _e.findIndex((he) => he.row === y), oe = (he) => {
            const Pe = _e[he];
            return (Pe == null ? void 0 : Pe.row.kind) === "item" ? Pe.row.hit.item.id : null;
          };
          bt.current = le < 0 ? null : { up: oe(le - 1), down: oe(le + 1) }, De.toggle(y.hit.item.id), We(-1, "keyboard");
        }
        return;
      }
      d(y.hit.item), m && lt();
      return;
    }
    if (y.kind === "action") {
      const le = y.source === "leading" ? z : y.source === "footer" ? L : de, oe = le == null ? void 0 : le[y.actionIndex];
      oe && oe.onClick(ye), m && lt();
    }
  }, [lt, m, de, L, qe, n, z, A, Ve, _e, d, h, ye, De, We, pn, Nt]), q = (y) => {
    if (_e.length === 0) return;
    const O = bt.current, le = y === 1 ? O == null ? void 0 : O.down : O == null ? void 0 : O.up;
    if (le != null) {
      const gt = _e.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === le
      );
      if (gt) {
        bt.current = null, We(gt.index);
        return;
      }
    }
    let oe = ee;
    if (oe < 0 && yt.current) {
      const gt = _e.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === yt.current
      );
      gt && (oe = gt.index);
    }
    const he = _e.findIndex((gt) => gt.index === oe), Pe = he < 0 ? 0 : (he + y + _e.length) % _e.length;
    We(_e[Pe].index);
  };
  Vs(j, () => ({
    moveHighlight: q,
    activateHighlighted: () => {
      if ($e.current) return !1;
      const y = ee >= 0 ? Oe[ee] : void 0;
      return y ? (nn(y), We(-1, "keyboard"), !0) : !1;
    },
    close: lt,
    selectAll: () => {
      Ve && De.setAll(!0);
    },
    setSelection: (y) => {
      De.reset(y);
    }
  }), [Oe, ee, nn, lt, Ve, De]);
  const Se = (y) => {
    if (Ve && (y.metaKey || y.ctrlKey) && y.key.toLowerCase() === "a") {
      y.preventDefault(), y.stopPropagation(), De.setAll(!0);
      return;
    }
    if (y.key === "ArrowDown")
      y.preventDefault(), V ? q(1) : tn();
    else if (y.key === "ArrowUp")
      y.preventDefault(), q(-1);
    else if ((y.key === "ArrowRight" || y.key === "ArrowLeft") && v && V && !ye.trim()) {
      const O = Oe[ee];
      if ((O == null ? void 0 : O.kind) === "group") {
        const le = He.has(O.group.key);
        (y.key === "ArrowRight" || le) && (y.preventDefault(), pn(O.group.key));
      } else if ((O == null ? void 0 : O.kind) === "item" && y.key === "ArrowLeft" && O.hit.item.group) {
        y.preventDefault();
        const le = O.hit.item.group;
        He.has(le) && pn(le);
        const oe = Oe.findIndex((he) => he.kind === "group" && he.group.key === le);
        oe >= 0 && We(oe);
      }
    } else if (y.key === "Enter") {
      if (y.preventDefault(), sn(y)) return;
      const O = Oe[ee] ?? Oe[0];
      O && nn(O);
    } else y.key === "Escape" && (y.preventDefault(), lt());
  }, Le = (y) => {
    t === "expandable" && !xe || (Me(y), V || Ie(!0));
  };
  fe(() => {
    if (B) {
      const O = ye.trim().toLowerCase();
      if (!O) {
        const oe = x ? Ke.findIndex((he) => he.kind === "item" && he.hit.item.id === x) : -1;
        We(oe >= 0 ? Ce + oe : -1);
        return;
      }
      const le = Ke.findIndex((oe) => oe.kind === "item" && oe.hit.item.label.toLowerCase().includes(O));
      We(le >= 0 ? Ce + le : -1);
      return;
    }
    if (Ae) {
      const O = ye.trim().toLowerCase();
      if (!!O && n.some((oe) => oe.id.toLowerCase() === O || oe.label.toLowerCase() === O)) {
        We(-1);
        return;
      }
      if (!Ve) {
        const oe = Ke.findIndex((he) => he.kind === "item" && he.hit.item.tone !== "create");
        if (oe >= 0) {
          We(Ce + oe);
          return;
        }
      }
    }
    const y = Ke.findIndex((O) => O.kind === "item");
    We(y >= 0 ? Ce + y : Ce);
  }, [ye]), fe(() => {
    if (!V || ye.trim()) return;
    const y = x ? Ke.findIndex((O) => O.kind === "item" && O.hit.item.id === x) : -1;
    We(y >= 0 ? Ce + y : C ? Ce : -1);
  }, [V]), Ze(() => {
    V && Wt.current();
  }, [V]);
  const xt = (y) => /* @__PURE__ */ E("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    pe == null ? void 0 : pe.map((O) => /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": O.label,
        title: O.label,
        tabIndex: xe ? 0 : -1,
        onMouseDown: (le) => le.preventDefault(),
        onClick: () => {
          O.onClick(ye, { close: lt }), O.keepOpen || lt();
        },
        style: { width: Fe.box, height: Fe.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": O.key,
        children: /* @__PURE__ */ f(
          "span",
          {
            style: { width: Fe.icon, height: Fe.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: O.icon
          }
        )
      },
      O.key
    )),
    ye && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: xe ? 0 : -1,
        onMouseDown: (O) => O.preventDefault(),
        onClick: y,
        style: { width: Fe.box, height: Fe.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ f(jn, { size: Fe.icon })
      }
    )
  ] }), it = i === void 0 ? /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) : i, mn = o === void 0 ? it : o, Dn = mn ? /* @__PURE__ */ f(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Fe.icon, height: Fe.icon },
      children: mn
    }
  ) : null, ec = /* @__PURE__ */ E("div", { className: "relative w-full", children: [
    Dn,
    /* @__PURE__ */ f(
      "input",
      {
        ref: $t,
        value: ye,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": V,
        "aria-controls": `${be}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (y) => Le(y.target.value),
        onFocus: () => {
          g && tn();
        },
        onClick: () => {
          g && tn();
        },
        onKeyDown: Se,
        placeholder: a,
        style: { paddingRight: Et },
        className: `${Fn("sm")} w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Me(""), V || tn();
    })
  ] }), tc = /* @__PURE__ */ E("div", { className: "absolute inset-0", children: [
    Dn,
    /* @__PURE__ */ f(
      "input",
      {
        ref: $t,
        value: ye,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": V,
        "aria-controls": `${be}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (y) => Le(y.target.value),
        onFocus: () => {
          g && xe && tn();
        },
        onClick: () => {
          g && xe && tn();
        },
        onKeyDown: Se,
        placeholder: a,
        tabIndex: xe ? 0 : -1,
        style: { paddingRight: Et },
        className: `${Fn("sm")} h-full w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Me(""), !V && xe && tn();
    })
  ] });
  fe(() => {
    if (!V || $e.current) return;
    const y = rt.current;
    bn(
      y == null ? void 0 : y.querySelector(`[data-search-row="${ee}"]`),
      "nearest",
      (y == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null
    );
  }, [V, ee]);
  const zi = S(Ke);
  zi.current = Ke;
  const Ko = S(x);
  Ko.current = x;
  const jo = S(A == null ? void 0 : A.selectedIds);
  jo.current = A == null ? void 0 : A.selectedIds, Ze(() => {
    if (!V || !qt.current || !It) return;
    const y = rt.current;
    if (!y) return;
    const O = x ? [x] : [...(A == null ? void 0 : A.selectedIds) ?? []];
    if (!O.length) {
      qt.current = !1;
      return;
    }
    const le = new Set(O), oe = Ke.findIndex((Pe) => Pe.kind === "item" && le.has(Pe.hit.item.id));
    if (oe < 0) {
      qt.current = !1;
      return;
    }
    const he = y.querySelector(`[data-search-row="${Ce + oe}"]`);
    he && (bn(he, "center", y.querySelector("[data-search-scroller]") ?? null), qt.current = !1);
  }, [V, He, Ke, x, A == null ? void 0 : A.selectedIds, It, Ce]), Ze(() => {
    It && H(!1);
  }, [It]);
  const Wo = vl({
    open: V,
    block: "center",
    ready: vt.ready,
    scroller: () => {
      var y;
      return ((y = rt.current) == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var le;
      let y = -1;
      const O = Ko.current;
      if (O)
        y = zi.current.findIndex((oe) => oe.kind === "item" && oe.hit.item.id === O);
      else {
        const oe = jo.current;
        if (oe && oe.length) {
          const he = new Set(oe);
          y = zi.current.findIndex((Pe) => Pe.kind === "item" && he.has(Pe.hit.item.id));
        }
      }
      return y < 0 ? null : ((le = rt.current) == null ? void 0 : le.querySelector(`[data-search-row="${y}"]`)) ?? null;
    }
  }), Oi = (y, O, le = !1) => {
    const oe = ee === O, he = !Ve && x !== void 0 && y.hit.item.id === x, Pe = Ve ? De.isSelected(y.hit.item.id) : he, gt = !!y.hit.item.disabled || Ve && !De.canToggle(y.hit.item.id), wt = y.hit.item.tone === "create" ? J === "light" ? { background: oe ? "#d1fae5" : "#ecfdf5", color: oe ? "#065f46" : "#047857" } : { background: oe ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: oe ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ E(
      "button",
      {
        type: "button",
        role: "option",
        id: `${be}-opt-${O}`,
        "aria-selected": Pe,
        tabIndex: -1,
        "data-search-item": y.hit.item.id,
        "data-search-row": O,
        "data-search-create": y.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Bt) => Bt.preventDefault(),
        onMouseEnter: () => We(O, "pointer"),
        onClick: () => nn(y),
        style: { ...P, ...le ? te : null, ...y.hit.item.rowStyle, ...wt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${y.hit.item.rowClassName ?? ""} ${he ? "ui-item-selected" : ""} ${oe ? "ui-item-highlighted" : ""} ${gt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          Ve && y.hit.item.checkable !== !1 && /* @__PURE__ */ f(fi, { checked: Pe, disabled: gt, indicator: A == null ? void 0 : A.indicator }),
          ne ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: ne(y.hit.item, { checked: Pe, disabled: gt }) }) : /* @__PURE__ */ E(st, { children: [
            y.hit.item.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.hit.item.icon }),
            /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.hit.item.label }),
            (y.hit.detail || y.hit.item.detail) && /* @__PURE__ */ f("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: y.hit.detail || y.hit.item.detail }),
            he && /* @__PURE__ */ f(An, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${y.hit.item.id}`
    );
  }, nc = (y, O) => {
    var Jo;
    const le = He.has(y.group.key), oe = v && !ye.trim(), he = qe, Pe = he && ee === O, gt = Ve ? n.filter((ut) => ut.group === y.group.key && Nt.has(ut.id) && ut.checkable !== !1) : [], wt = gt.filter((ut) => !De.isDisabled(ut.id)).map((ut) => ut.id), Bt = Ve ? (Jo = A == null ? void 0 : A.groupToken) == null ? void 0 : Jo.call(A, y.group.key) : void 0, xr = !!Bt && De.isSelected(Bt), wr = xr ? "all" : wt.length > 0 ? De.groupState(wt) : "none", ic = xr ? gt.length : gt.reduce((ut, oc) => ut + (De.isSelected(oc.id) ? 1 : 0), 0), qo = Ve && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${y.group.label}`,
        onMouseDown: (ut) => ut.preventDefault(),
        onClick: (ut) => {
          ut.stopPropagation(), Bt ? De.toggle(Bt) : wt.length && De.toggleGroup(wt);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Bt || wt.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ f(
          fi,
          {
            checked: wr === "all",
            indeterminate: wr === "some",
            disabled: !Bt && wt.length === 0,
            indicator: A == null ? void 0 : A.indicator
          }
        )
      }
    ), Vo = Ve ? /* @__PURE__ */ E("span", { className: `shrink-0 tabular-nums text-[10px] ${he ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      ic,
      "/",
      gt.length
    ] }) : y.group.count !== void 0 && /* @__PURE__ */ f("span", { className: `shrink-0 tabular-nums ${he ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: y.group.count });
    return he ? /* @__PURE__ */ f("div", { "data-sticky-header": !0, children: /* @__PURE__ */ E(
      "div",
      {
        role: "option",
        id: `${be}-opt-${O}`,
        "aria-selected": !1,
        "aria-expanded": oe ? le : void 0,
        "data-search-group": y.group.key,
        "data-search-row": O,
        onMouseDown: (ut) => ut.preventDefault(),
        onMouseEnter: () => We(O, "pointer"),
        onClick: () => {
          oe && pn(y.group.key);
        },
        style: P,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${pt.itemDefault} ${Pe ? "ui-item-highlighted" : ""}`,
        children: [
          qo,
          /* @__PURE__ */ E(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (ut) => ut.preventDefault(),
              onClick: (ut) => {
                ut.stopPropagation(), nn(y);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                y.group.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.group.icon }),
                /* @__PURE__ */ f("span", { className: "truncate", children: y.group.label })
              ]
            }
          ),
          /* @__PURE__ */ f("span", { className: "min-w-0 flex-1" }),
          Vo,
          oe && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${le ? "Collapse" : "Expand"} ${y.group.label}`,
              "aria-expanded": le,
              onMouseDown: (ut) => ut.preventDefault(),
              onClick: (ut) => {
                ut.stopPropagation(), pn(y.group.key);
              },
              style: { width: Fe.box, height: Fe.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ f(
                cn,
                {
                  size: Fe.icon,
                  className: `transition-transform duration-200 ${le ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${y.group.key}`) : /* @__PURE__ */ f("div", { "data-sticky-header": !0, children: /* @__PURE__ */ E(
      "div",
      {
        role: "presentation",
        "data-search-group": y.group.key,
        "data-search-row": O,
        style: ke,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          qo,
          y.group.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.group.icon }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.group.label }),
          Vo
        ]
      }
    ) }, `group:${y.group.key}`);
  }, Fi = (y, O) => {
    var he;
    const le = ee === O, oe = y.source === "leading" ? z : y.source === "footer" ? L : de;
    return /* @__PURE__ */ E(
      "button",
      {
        type: "button",
        role: "option",
        id: `${be}-opt-${O}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": y.source || "empty",
        "data-search-row": O,
        onMouseDown: (Pe) => Pe.preventDefault(),
        onMouseEnter: () => We(O, "pointer"),
        onClick: () => nn(y),
        style: P,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${le ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: ((he = oe == null ? void 0 : oe[y.actionIndex]) == null ? void 0 : he.icon) || /* @__PURE__ */ f(Ci, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.label })
        ]
      },
      `${y.source || "empty"}:${y.actionIndex}`
    );
  }, rc = () => /* @__PURE__ */ f("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: ae ? ae({ query: ye, close: lt }) : /* @__PURE__ */ E(st, { children: [
    /* @__PURE__ */ f("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ f(Ar, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ f("div", { className: "text-xs font-medium text-zinc-500", children: X || `No matches for “${ye.trim()}”` }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: ie || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), jr = [];
  for (let y = 0; y < Ke.length; y++) {
    const O = Ke[y];
    if (O.kind === "group") {
      const le = [];
      let oe = y + 1;
      for (; oe < Ke.length && Ke[oe].kind === "item" && Ke[oe].hit.item.group === O.group.key; )
        le.push({ row: Ke[oe], index: oe }), oe++;
      jr.push({ group: O, index: y, items: le }), y = oe - 1;
    } else O.kind === "item" ? jr.push({ row: O, index: y }) : jr.push({ row: O, index: y });
  }
  const Bi = V || Mt ? Ni(
    /* @__PURE__ */ E(
      "div",
      {
        ref: xn,
        id: `${be}-panel`,
        "data-search-panel": !0,
        "data-theme": J,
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
          $e.current && We(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: vt.left,
          top: vt.top,
          width: K ?? (t === "expandable" ? D : Lt || void 0),
          minWidth: w,
          maxHeight: vt.maxH,
          visibility: vt.ready ? "visible" : "hidden"
        },
        children: [
          ze && /* @__PURE__ */ E("div", { className: "shrink-0 pb-1", children: [
            R.map((y, O) => Fi(y, O)),
            Ke.length > 0 && /* @__PURE__ */ f("div", { className: pt.separator })
          ] }),
          /* @__PURE__ */ E("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            Ke.length === 0 && /* @__PURE__ */ f("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: ae ? ae({ query: ye, close: lt }) : /* @__PURE__ */ f(st, { children: "Type to search…" }) }),
            jr.map((y) => {
              if (y.group) {
                const oe = He.has(y.group.group.key), he = y.items || [];
                return /* @__PURE__ */ E(ot.Fragment, { children: [
                  nc(y.group, Ce + y.index),
                  mt && /* @__PURE__ */ f(
                    "div",
                    {
                      "data-search-group-items": y.group.group.key,
                      "aria-hidden": !oe,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: oe ? "1fr" : "0fr",
                        opacity: oe ? 1 : 0,
                        transition: It ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ f("div", { className: "overflow-hidden flex flex-col", children: he.map((Pe) => Oi(Pe.row, Ce + Pe.index, !0)) })
                    }
                  ),
                  !mt && he.map((Pe) => Oi(Pe.row, Ce + Pe.index, !0))
                ] }, `group:${y.group.group.key}`);
              }
              const O = y.row, le = Ce + y.index;
              return O.kind === "empty" ? rc() : O.kind === "action" ? Fi(O, le) : O.kind === "item" ? Oi(O, le) : null;
            })
          ] }),
          ue.length > 0 && /* @__PURE__ */ E("div", { className: "shrink-0", children: [
            /* @__PURE__ */ f("div", { className: pt.separator }),
            ue.map((y, O) => Fi(y, Ce + Ke.length + O))
          ] }),
          Ve && (A == null ? void 0 : A.footer) !== !1 && /* @__PURE__ */ f(
            Tl,
            {
              count: De.count,
              max: A == null ? void 0 : A.max,
              hiddenCount: (A == null ? void 0 : A.hiddenNote) === !1 ? 0 : De.hiddenCount,
              clear: (A == null ? void 0 : A.clear) !== !1,
              theme: J,
              onClear: De.clear,
              hero: (A == null ? void 0 : A.mode) === "live" ? void 0 : {
                label: $n,
                onClick: () => {
                  De.commit(), lt();
                },
                disabled: De.count === 0
              }
            }
          )
        ]
      }
    ),
    Te ?? Dt ?? (Ft == null ? void 0 : Ft.body) ?? document.body
  ) : null;
  return Re ? /* @__PURE__ */ E(st, { children: [
    /* @__PURE__ */ f("div", { ref: nt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Bi
  ] }) : t === "inline" ? /* @__PURE__ */ E("div", { ref: nt, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    ec,
    Bi
  ] }) : /* @__PURE__ */ f(
    Bo,
    {
      expanded: xe,
      collapsedWidth: N,
      expandedWidth: D,
      rootRef: nt,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: ce ? ce({ open: V, expanded: xe, toggle: tn }) : /* @__PURE__ */ f(
        Je,
        {
          ref: ht,
          type: "button",
          variant: s,
          size: "minimal",
          theme: J === "dark" ? "dark" : "light",
          icon: it,
          onClick: tn,
          className: `w-full justify-start ${xe ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: xe ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ E(st, { children: [
        tc,
        Bi
      ] })
    }
  );
}
function Mn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function Qa(n, e, t = "id") {
  const r = e.find((i) => Mn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function zp(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function Op(n) {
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
function Ps(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of zp(n)) {
    const s = ki(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function Fp(n, e, t, r, i) {
  if (i) return Ps(n, e, t);
  const o = new Set(e.map((l) => Mn(l, t))), s = Ps(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Bp(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = ki(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function Hp(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Mn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function _p(n, e, t = "id") {
  const r = new Set(e.map((i) => Mn(i, t)));
  return n.filter((i) => !r.has(i));
}
function zs(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Qa(o, e, t)).join(", ");
}
const Kp = () => {
};
function og({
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
  placeholder: v = "Select…",
  readOnly: b = !1,
  inputReadOnly: k = !1,
  disabled: T = !1,
  autoFocus: x = !1,
  defaultOpen: M = !1,
  selectAllOnOpen: N = !0,
  uppercase: D = !1,
  allowFreeText: K = !0,
  theme: w,
  className: B = "",
  style: F,
  panelWidth: J,
  panelMinWidth: U,
  initialQuery: X,
  keepAllRows: ie = !1,
  maxMenuHeight: ae,
  portalTarget: de,
  autoGrow: z = !1,
  skipComma: $ = !1,
  collapsedWidth: L = 140,
  expandedWidth: pe = 280,
  createLabel: A,
  onCreateItem: W,
  onExit: me,
  onEscape: Re,
  onTabExit: Q,
  loadItems: Te,
  emptyTitle: ce,
  emptyHint: ne,
  sortItems: C,
  max: j,
  disabledIds: Y,
  indicator: be,
  browse: Ee,
  groupToken: Ne
}) {
  const ye = Ht(), Me = w ?? (ye == null ? void 0 : ye.mode) ?? "light", Ae = et(), I = se((q) => Mn(q, i), [i]), G = Ye(() => t.map(I), [t, I]), V = Ye(() => new Map(t.map((q) => [I(q), q])), [t, I]), Ie = se((q) => Qa(q, t, i), [t, i]), xe = Ye(() => new Set([...m ?? []].map((q) => q.toLowerCase())), [m]), [ge, tt] = re(!1), [Xe, He] = re(""), [je, It] = re(() => {
    const q = X ?? "";
    return D ? q.toUpperCase() : q;
  }), [H, ee] = re(je), [Be, $e] = re(() => [...n]), [yt, bt] = re(null), [We, nt] = re(!1), $t = S(null), ht = S(null), rt = S(null), Ot = S(null), Ct = S(null), Ft = S(n.join("\0")), Dt = S(!1), pt = S(/* @__PURE__ */ new Set()), P = S(!1), te = S(!1), ke = S(!1), Fe = S(!1), dt = S(0), Et = S(""), vt = S([...n]), Zt = n.join("\0"), Lt = Ye(
    () => zs(n, t, i, l, a),
    [n, t, i, l, a]
  ), en = se((q) => {
    if (u) return u([...q], t);
    if (o === "single") return q[0] ? Ie(q[0]) : "";
    const Se = q.map(Ie).join(", ");
    return $ ? Se : q.length ? `${Se}, ` : "";
  }, [u, t, o, Ie, $]);
  fe(() => {
    ge || ($e([...n]), vt.current = [...n], Ft.current = Zt);
  }, [Zt, ge]);
  const Mt = se(() => {
    if (ge || b || T) return;
    Dt.current = !1, P.current = !0;
    const q = en(n);
    Et.current = q, vt.current = [...n], $e([...n]), He(q), ee(je), It(""), tt(!0);
  }, [ge, b, T, n, en, je]);
  Ze(() => {
    if (!ge) return;
    const q = $t.current ?? ht.current;
    q && (q.focus(), (q instanceof HTMLInputElement || q instanceof HTMLTextAreaElement) && (o === "single" && N ? q.setSelectionRange(0, q.value.length) : q.setSelectionRange(q.value.length, q.value.length)));
  }, [ge]), Ze(() => {
    if (!Fe.current) return;
    Fe.current = !1;
    const q = $t.current;
    q && (q.focus(), q.setSelectionRange(q.value.length, q.value.length));
  }, [Xe]), Ze(() => {
    if (ge) {
      ke.current = !1;
      return;
    }
    ke.current && (ke.current = !1, s === "morph" && Ua(rt.current) && Ga(rt.current, ht.current));
  }, [ge, s]), fe(() => {
    (M || x) && Mt();
  }, []);
  const fn = o === "single" ? H : Op(Xe), xn = Te ? yt ?? [] : t, wn = Ye(
    () => C ? C(xn, Be) : xn,
    [xn, C, Be]
  ), Ke = fn.trim(), R = !!W && K && !We && !!Ke && !Hp(Ke, xn, i);
  fe(() => {
    if (!Te || !ge) return;
    const q = fn.trim();
    if (!q) {
      bt(null), nt(!1);
      return;
    }
    nt(!0);
    const Se = ++dt.current, Le = setTimeout(() => {
      Te(q).then((xt) => {
        dt.current === Se && (bt(xt), nt(!1));
      }).catch(() => {
        dt.current === Se && (bt([]), nt(!1));
      });
    }, 400);
    return () => clearTimeout(Le);
  }, [Te, ge, fn]);
  const ue = Ye(() => {
    const q = wn.filter((Se) => !Se.hidden).map((Se) => ({
      id: I(Se),
      label: Se.label,
      group: Se.group,
      detail: Se.detail,
      icon: Se.icon,
      disabled: !!Se.disabled || !!(Y != null && Y.includes(I(Se))),
      fields: Se.fields,
      keywords: Se.keywords,
      rowClassName: Se.rowClassName,
      rowStyle: Se.rowStyle
    }));
    return R && q.unshift({
      id: Ke,
      label: A ? A(Ke) : `Add “${Ke}”…`,
      keywords: Ke,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), q;
  }, [wn, I, Y, R, Ke, A]), ve = se((q) => {
    const Se = q.join("\0");
    if (Se !== Ft.current) {
      if (zn(q, n)) {
        Ft.current = Se;
        return;
      }
      if (Ft.current = Se, e(q), W)
        for (const Le of _p(q, t, i))
          pt.current.has(Le) || (pt.current.add(Le), W(Le));
    }
  }, [n, e, W, t, i]), ze = se((q, Se) => {
    !Se || !W || !K || t.some((Le) => I(Le) === q) || pt.current.has(q) || (pt.current.add(q), W(q));
  }, [W, K, t, I]), Ce = se((q = !0, Se = !1) => {
    if (!P.current || (Se && s === "morph" && (ke.current = !0), P.current = !1, b || T)) return;
    if (Dt.current) {
      Dt.current = !1;
      return;
    }
    const Le = Et.current, xt = new Set(G), it = o === "single" ? (() => {
      const mn = Le.trim();
      if (!mn) return K ? [] : n;
      const Dn = ki(mn, t, i);
      return !K && !xt.has(Dn) ? n : [Dn];
    })() : Ut(
      Fp(Le, t, i, n, K),
      G
    );
    vt.current = it, $e(it), ee(""), tt(!1), ve(it), q && !te.current && (me == null || me());
  }, [b, T, o, t, i, G, K, n, ve, me, s]), Oe = se((q) => {
    tt(q), q || Ce();
  }, [Ce]), qe = se(() => {
    s === "morph" && ge && (ke.current = !0), Dt.current = !0, P.current = !1;
    const q = en(n);
    Et.current = q, vt.current = [...n], $e([...n]), He(q), ee(""), tt(!1), Re == null || Re();
  }, [n, en, Re, s, ge]);
  fe(() => {
    var xt;
    if (!ge) return;
    const Se = (((xt = rt.current) == null ? void 0 : xt.ownerDocument) ?? document).defaultView;
    if (!Se) return;
    const Le = (it) => {
      it.key === "Escape" && (it.preventDefault(), it.stopImmediatePropagation(), qe());
    };
    return Se.addEventListener("keydown", Le, !0), () => Se.removeEventListener("keydown", Le, !0);
  }, [ge, qe]);
  const _e = se((q) => {
    const Se = Ut(q, G), Le = en(Se);
    vt.current = Se, Et.current = Le, $e(Se), Fe.current = !0, He(Le);
  }, [G, en]), mt = se((q) => {
    const Se = q.id;
    s === "morph" && (ke.current = !0), P.current = !1;
    const Le = Ie(Se);
    vt.current = [Se], Et.current = Le, $e([Se]), He(Le), ee(""), tt(!1), ve([Se]), te.current || me == null || me();
  }, [Ie, ve, me, s]), Jt = (q) => {
    var Se, Le, xt, it;
    if (q.key === "Escape") {
      q.preventDefault(), qe();
      return;
    }
    if (q.key === "Tab") {
      if (Q) {
        if (q.preventDefault(), o === "single" && ge) {
          te.current = !0;
          const mn = (Se = Ct.current) == null ? void 0 : Se.activateHighlighted();
          if (te.current = !1, mn) {
            Q($t.current ?? void 0);
            return;
          }
        }
        ge && Ce(!1, !0), Q($t.current ?? void 0);
        return;
      }
      if (o === "single" && ge) {
        te.current = !0;
        const mn = (Le = Ct.current) == null ? void 0 : Le.activateHighlighted();
        if (te.current = !1, mn) {
          me == null || me();
          return;
        }
      }
      ge && Ce(!1, !0), me == null || me();
      return;
    }
    if (q.key === "ArrowDown" || q.key === "ArrowUp") {
      if (q.preventDefault(), !ge) {
        Mt();
        return;
      }
      (xt = Ct.current) == null || xt.moveHighlight(q.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (q.key === "Enter") {
      if (q.preventDefault(), q.stopPropagation(), sn(q) || ge && ((it = Ct.current) != null && it.activateHighlighted())) return;
      Ce(!0, !0);
      return;
    }
  }, Ve = (q) => {
    var Le;
    const Se = D ? q.target.value.toUpperCase() : q.target.value;
    if (Et.current = Se, He(Se), o === "single" && ee(Se), ge || (P.current = !0, Dt.current = !1, tt(!0)), o === "multiple") {
      const xt = Ut(Bp(Se, t, i), G);
      vt.current = xt, $e(xt), (Le = Ct.current) == null || Le.setSelection(xt);
    }
  }, kn = () => {
    if (P.current) {
      if (Dt.current) {
        Dt.current = !1;
        return;
      }
      Ce();
    }
  }, jt = se((q, Se) => {
    const Le = V.get(q.id);
    if (!Le)
      return /* @__PURE__ */ E(st, { children: [
        /* @__PURE__ */ f(Ci, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: q.label })
      ] });
    const xt = !!m && (i === "label" ? xe.has(Le.label.toLowerCase()) : m.has(I(Le))), it = (h == null ? void 0 : h(Le)) ?? Le.badge ?? null;
    return /* @__PURE__ */ E(st, { children: [
      d ? d(Le, Se.checked) : /* @__PURE__ */ E(st, { children: [
        Le.icon && /* @__PURE__ */ f("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Le.icon }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: Le.label }),
        it && /* @__PURE__ */ f("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: it }),
        p == null ? void 0 : p(Le)
      ] }),
      xt && /* @__PURE__ */ f("span", { className: "shrink-0 inline-flex", title: g, "aria-label": g, children: /* @__PURE__ */ f(fc, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [V, m, xe, i, I, h, d, p, g]), Nt = /* @__PURE__ */ f(
    Pp,
    {
      ref: Ct,
      mode: "inline",
      hideTrigger: !0,
      open: ge,
      onOpenChange: Oe,
      anchorRef: s === "morph" ? Ot : rt,
      items: ue,
      groups: r,
      query: fn,
      onSelect: mt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Be[0] !== void 0 ? ki(Be[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Be,
        mode: "live",
        onDraftChange: _e,
        onToggle: ze,
        onCommit: Kp,
        max: j,
        disabledIds: Y,
        indicator: be,
        groupToken: Ne
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Ee ?? "open") === "open",
      expandableGroups: r.length > 0 && Ee === "accordion",
      groupExpandMode: "single",
      renderItem: jt,
      emptyTitle: We ? "Searching…" : ce,
      emptyHint: We ? "Fetching matching records." : ne,
      theme: Me,
      panelWidth: J,
      panelMinWidth: U,
      keepAllRows: ie,
      maxMenuHeight: ae,
      portalTarget: de
    }
  ), De = s === "chip", Wt = s === "wrap", $n = !De && !Wt && z, lt = !ge && !Lt, hn = ge ? Xe : Lt, qt = {
    ref: $t,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ge ? Xe : De ? n.join(", ") : Lt,
    disabled: T,
    readOnly: k,
    placeholder: "",
    onFocus: Mt,
    onClick: Mt,
    onChange: Ve,
    onBlur: kn,
    onKeyDown: Jt,
    autoComplete: "off",
    spellCheck: !1
  }, pn = _(5, 7, Ae), tn = _(9, 12, Ae), br = _(12, 14, Ae);
  if (s === "button") {
    const q = (it) => Jt(it), Se = ge ? Be : n, Le = zs(Se, t, i, l, a), xt = !Le;
    return /* @__PURE__ */ E(
      "div",
      {
        ref: rt,
        "data-picker-field": !0,
        className: `relative ${B}`,
        style: F,
        onMouseDown: (it) => it.stopPropagation(),
        onContextMenu: (it) => {
          it.preventDefault(), it.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...Se], items: t, display: Le, open: ge, toggle: Mt }) }) : /* @__PURE__ */ E(
            Je,
            {
              ref: ht,
              variant: "outline",
              theme: Me === "dark" ? "dark" : "light",
              disabled: T,
              onClick: b ? void 0 : () => ge ? Ce() : Mt(),
              onKeyDown: q,
              "data-state": ge ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ge,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && Se.length > 0 ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: Se.map((it) => /* @__PURE__ */ f(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Ie(it)
                  },
                  it
                )) }) : /* @__PURE__ */ f("span", { className: `min-w-0 flex-1 truncate text-left ${xt ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Le || v }),
                /* @__PURE__ */ f(cn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Nt
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ f(
      Bo,
      {
        expanded: ge,
        collapsedWidth: L,
        expandedWidth: pe,
        rootRef: rt,
        "data-picker-field": !0,
        className: B,
        style: F,
        trigger: c ? c({ values: [...n], items: t, display: Lt, open: ge, toggle: Mt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ E(
            "button",
            {
              type: "button",
              disabled: T,
              tabIndex: ge ? -1 : 0,
              onClick: Mt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${pn}px ${tn}px`, fontSize: br },
              children: [
                /* @__PURE__ */ f("span", { className: `min-w-0 flex-1 truncate ${lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Lt || v }),
                /* @__PURE__ */ f(cn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ E("div", { ref: Ot, className: "relative h-full", children: [
          /* @__PURE__ */ f(
            "input",
            {
              ...qt,
              tabIndex: ge ? 0 : -1,
              className: `${Fn("sm")} h-full w-full`
            }
          ),
          Nt
        ] })
      }
    );
  const vr = De ? _(5, 7, Ae) : 0, nn = De ? _(9, 12, Ae) : 0;
  return b ? /* @__PURE__ */ f(
    "div",
    {
      ref: rt,
      "data-picker-field": !0,
      className: `relative ${De ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${B}`,
      style: De ? { padding: `${vr}px ${nn}px`, fontSize: _(12, 14, Ae), ...F } : F,
      children: /* @__PURE__ */ f(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Lt,
          className: De ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ E(
    "div",
    {
      ref: rt,
      "data-picker-field": !0,
      className: `relative ${De ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : $n ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${B}`,
      style: De ? { padding: `${vr}px ${nn}px`, fontSize: br, ...F } : F,
      onMouseDown: (q) => q.stopPropagation(),
      onContextMenu: (q) => {
        q.preventDefault(), q.stopPropagation();
      },
      onAuxClick: Mt,
      children: [
        De && c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: Lt, open: ge, toggle: Mt }) }) : l === "chips" && !ge ? /* @__PURE__ */ E("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((q) => /* @__PURE__ */ f(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: Ie(q)
            },
            q
          )),
          n.length === 0 && /* @__PURE__ */ f("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
        ] }) : /* @__PURE__ */ f(
          "span",
          {
            className: `pointer-events-none text-left ${De ? "min-w-0 flex-1 truncate" : Wt ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: hn || v
          }
        ),
        Wt ? /* @__PURE__ */ f(
          "textarea",
          {
            ...qt,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ f(
          "input",
          {
            ...qt,
            className: $n ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: $n ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : De ? { caretColor: "#2563eb", color: "transparent", paddingLeft: nn, paddingRight: nn + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        De && /* @__PURE__ */ f(cn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Nt
      ]
    }
  );
}
const Xt = "all", hr = "All columns", Ho = 1, jp = "glide-column-view:v1";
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
function Os(n) {
  const e = _o(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function ln(n, e, t) {
  const r = _o(n), i = new Map(r.map((w) => [w.key, w])), o = r.map((w) => w.key), s = new Set(o), l = r.filter((w) => w.locked).map((w) => w.key), a = new Set(l), u = new Set(r.filter((w) => w.identity && !w.locked).map((w) => w.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? Os(r), d = (w, B, F, J, U) => {
    const X = o.filter(($) => !a.has($)), ie = X.filter(($) => J.includes($) && u.has($)), ae = X.filter(($) => !ie.includes($)), de = [...l, ...ie, ...ae], z = [...de];
    return Fs(
      r,
      i,
      l,
      u,
      z,
      de,
      ie,
      { mode: w, order: [], visible: null, frozen: ie, ...U ? { widths: U } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const w = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((F) => typeof F == "string") : [], B = pr(c == null ? void 0 : c.widths);
    return d("all", [], null, w, B);
  }
  const h = Array.isArray(c.order) ? c.order.filter((w) => typeof w == "string") : [], p = Array.isArray(c.visible) ? c.visible.filter((w) => typeof w == "string") : [], m = Array.isArray(c.frozen) ? c.frozen.filter((w) => typeof w == "string") : [], g = pr(c.widths), v = /* @__PURE__ */ new Set([...h, ...p]), b = [], k = /* @__PURE__ */ new Set();
  for (const w of h)
    s.has(w) && !k.has(w) && (b.push(w), k.add(w));
  for (const w of p)
    s.has(w) && !k.has(w) && (b.push(w), k.add(w));
  for (const w of o)
    k.has(w) || (b.push(w), k.add(w), v.has(w) || v.add(w));
  const T = /* @__PURE__ */ new Set();
  for (const w of p) s.has(w) && T.add(w);
  for (const w of l) T.add(w);
  if (T.size === 0)
    return ln(r, Os(r));
  const x = /* @__PURE__ */ new Set();
  for (const w of m)
    u.has(w) && T.has(w) && x.add(w);
  const M = Wp(b, l, T, x, u), N = M.filter((w) => T.has(w)), D = M.filter((w) => x.has(w) && T.has(w) && !a.has(w)), K = M;
  return Fs(
    r,
    i,
    l,
    u,
    N,
    K,
    D,
    {
      mode: "custom",
      order: K,
      visible: N,
      frozen: D,
      ...g ? { widths: g } : {}
    }
  );
}
function Wp(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), a = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !a.has(d) && (l.push(d), a.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), c = n.filter((d) => !u.has(d));
  return [...o, ...l, ...c];
}
function Fs(n, e, t, r, i, o, s, l) {
  const a = new Set(i), u = new Set(s), c = new Set(t), d = o.map((b, k) => {
    const T = e.get(b);
    return T ? {
      spec: T,
      visible: a.has(b),
      frozen: u.has(b) && !c.has(b),
      orderIndex: k
    } : null;
  }).filter((b) => b != null), h = d.filter((b) => b.visible), p = d.filter((b) => !b.visible), m = t.filter((b) => a.has(b)), g = s.filter((b) => a.has(b)), v = [...m, ...g];
  return {
    specs: n,
    ordered: d,
    visible: h,
    visibleKeys: h.map((b) => b.spec.key),
    hidden: p,
    hiddenKeys: p.map((b) => b.spec.key),
    hiddenCount: p.length,
    lockedKeys: m,
    frozenKeys: g,
    pinnedKeys: v,
    pinnedCount: v.length,
    layout: l
  };
}
function sg(n, e) {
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
  return ln(n, {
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
function lg(n, e, t, r) {
  const i = ln(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const l = new Set(i.visibleKeys);
  s ? l.add(t) : l.delete(t);
  const a = Pi(i), u = a.filter((c) => l.has(c));
  return Kr(e, a, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function ag(n, e, t) {
  const r = ln(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = Pi(r), a = l.filter((u) => o.has(u));
  return Kr(e, l, a, r.frozenKeys, n == null ? void 0 : n.widths);
}
function qp(n, e) {
  const t = ln(e, n);
  return ln(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function cg(n, e, t, r) {
  const i = ln(e, n), o = i.ordered.find((k) => k.spec.key === t);
  if (!o || !o.visible || o.spec.locked) return n ?? i.layout;
  const s = new Set(i.frozenKeys), l = i.visibleKeys.filter((k) => !i.lockedKeys.includes(k) && s.has(k) === s.has(t)), a = l.indexOf(t), u = a + r;
  if (a < 0 || u < 0 || u >= l.length) return n ?? i.layout;
  const c = l[u], d = [...i.visibleKeys], h = d.indexOf(t), p = d.indexOf(c);
  if (h < 0 || p < 0) return n ?? i.layout;
  d[h] = c, d[p] = t;
  const m = Pi(i), g = new Set(i.visibleKeys);
  let v = 0;
  const b = m.map((k) => g.has(k) ? d[v++] : k);
  return Kr(e, b, d, i.frozenKeys, n == null ? void 0 : n.widths);
}
function ug(n, e, t, r) {
  const i = ln(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = Pi(i);
  return Kr(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function dg(n, e) {
  const t = ln(e, n), r = _o(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Kr(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Vp() {
  return {
    id: Xt,
    name: hr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Jp(n) {
  return [Vp(), ...n.presets.map((e) => ({ ...e, layout: Si(e.layout) }))];
}
function Za(n) {
  return Jp({ presets: [...n] });
}
let Bs = 0;
function Yp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Bs += 1, t = `preset-${Date.now().toString(36)}-${Bs.toString(36)}`;
  while (e.has(t));
  return t;
}
function Hs(n, e, t = {}) {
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
function fg(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === hr.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((c) => c.name.trim().toLowerCase() === o), a = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== Xt && !n.presets.some((c) => c.id === r) ? r : Yp(n)),
    name: i,
    layout: Si(t)
  }, u = s ? n.presets.map((c) => c.id === s.id ? a : c) : [...n.presets, a];
  return { store: { ...n, presets: u }, preset: a };
}
function hg(n, e, t) {
  const r = t.trim();
  if (!r || e === Xt || r.toLowerCase() === hr.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function pg(n, e) {
  return e === Xt || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function mg(n, e, t) {
  if (e === Xt) {
    const o = qp(n.layout, t);
    return { ...n, layout: _s(o), activePresetId: Xt };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = ln(t, r.layout).layout;
  return { ...n, layout: _s(i), activePresetId: e };
}
function _s(n) {
  const { widths: e, ...t } = n;
  return t;
}
function Up(n) {
  if (!n || n.builtin) return;
  const e = pr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function Gp(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function Ks(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function gg(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return Xt;
  const o = Ks(i), s = pr(r);
  for (const l of e) {
    if (l.builtin || l.id === Xt) continue;
    const a = ln(t, l.layout).layout;
    if (a.mode === "custom" && Ks(a) === o && Gp(Up(l), s))
      return l.id;
  }
  return null;
}
function Xp(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function Qp(n) {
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
  version: Ho,
  layout: null,
  activePresetId: null,
  presets: []
});
function yg() {
  return ao();
}
function js(n) {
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
function bg(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return ao();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return ao();
  const t = e, r = js(t.layout), i = [], o = /* @__PURE__ */ new Set([Xt]);
  if (Array.isArray(t.presets))
    for (const a of t.presets) {
      if (!a || typeof a != "object") continue;
      const u = a;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === hr.toLowerCase()) continue;
      const c = js(u.layout);
      c && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: c }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === Xt || i.some((a) => a.id === s)) ? s : null;
  return { version: Ho, layout: r, activePresetId: l, presets: i };
}
function vg(n) {
  const e = {
    version: Ho,
    layout: n.layout ? Si(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Si(t.layout) }))
  };
  return JSON.stringify(e);
}
function xg(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${jp}:${t}:${r}:${i}`;
}
function wg(n, e, t) {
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
function Zp({ open: n, onClose: e, model: t, theme: r }) {
  const { specs: i, resolved: o, presets: s, activePresetId: l, canResetWidths: a } = t, [u, c] = re("columns"), [d, h] = re(""), [p, m] = re(""), [g, v] = re(null), [b, k] = re(null), [T, x] = re(""), M = S({ columns: null, order: null, presets: null }), N = S(null), D = sr(), K = l ?? (o.layout.mode === "all" ? Xt : null), w = Ye(() => Za(s), [s]);
  fe(() => {
    n && (h(""), m(""), v(null), k(null), x(""));
  }, [n]);
  const B = Ye(() => {
    const C = o.ordered.map((j) => j.spec);
    return d.trim() ? Xp(C, d) : C;
  }, [o.ordered, d]), F = Ye(() => Qp(B), [B]), J = Ye(() => new Set(o.visibleKeys), [o.visibleKeys]), U = Ye(
    () => B.filter((C) => !J.has(C.key)).map((C) => C.key),
    [B, J]
  ), X = o.hiddenCount, ie = o.visibleKeys.length, ae = [
    { id: "columns", label: `Columns (${i.length})` },
    { id: "order", label: "Order" },
    { id: "presets", label: "Presets" }
  ], de = se((C, j) => {
    var Ee;
    if (C.key !== "ArrowRight" && C.key !== "ArrowLeft" && C.key !== "Home" && C.key !== "End") return;
    C.preventDefault();
    let Y = j;
    C.key === "ArrowRight" ? Y = (j + 1) % ae.length : C.key === "ArrowLeft" ? Y = (j - 1 + ae.length) % ae.length : C.key === "Home" ? Y = 0 : Y = ae.length - 1;
    const be = ae[Y].id;
    c(be), (Ee = M.current[be]) == null || Ee.focus();
  }, [ae.length]), z = se(() => {
    U.length !== 0 && t.revealColumns(U);
  }, [U, t]), $ = se(() => {
    const C = p.trim(), j = Hs(C, s, { allowExistingUpdate: !0 });
    if (j) {
      v(j);
      return;
    }
    t.savePreset(C), v(null), m("");
  }, [t, p, s]), L = se((C) => {
    v(null), k(C.id), x(C.name);
  }, []), pe = se(() => {
    k(null), x(""), v(null);
  }, []), A = se(() => {
    if (!b) return;
    const C = Hs(T, s, { excludeId: b });
    if (C) {
      v(C);
      return;
    }
    t.renamePreset(b, T.trim()), v(null), k(null), x("");
  }, [t, s, T, b]), W = o.visible, me = Ye(() => new Set(o.frozenKeys), [o.frozenKeys]), Re = Ye(() => new Set(o.lockedKeys), [o.lockedKeys]), Q = (C) => Re.has(C.spec.key) ? "locked" : me.has(C.spec.key) ? "frozen" : "rest", Te = Ye(() => {
    const C = { locked: 0, frozen: 0, rest: 0 };
    for (const j of W) C[Q(j)] += 1;
    return C;
  }, [W, Re, me]), ce = (C, j) => {
    if (Re.has(C.spec.key)) return !1;
    const Y = Q(C), be = W.filter((ye) => Q(ye) === Y), Ne = be.findIndex((ye) => ye.spec.key === C.spec.key) + j;
    return Ne >= 0 && Ne < be.length;
  }, ne = /* @__PURE__ */ E($u, { children: [
    /* @__PURE__ */ f(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": X,
        children: X > 0 ? `${X} hidden · ${ie} of ${i.length} columns shown` : `${i.length} column${i.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ f(Sr, { variant: "hero", onClick: e, children: "Done" })
  ] });
  return /* @__PURE__ */ f(
    Dl,
    {
      open: n,
      onClose: e,
      title: "Manage columns",
      icon: /* @__PURE__ */ f(Qs, { className: "w-4 h-4" }),
      width: "max-w-[720px]",
      theme: r,
      footer: ne,
      children: /* @__PURE__ */ E("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, "data-glide-manager-tab": u, children: [
        /* @__PURE__ */ E("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ f(
            Je,
            {
              variant: "outline",
              onClick: () => t.showAll(),
              disabled: X === 0 && o.layout.mode === "all",
              icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all"
            }
          ),
          /* @__PURE__ */ f(
            Je,
            {
              variant: "outline",
              onClick: () => t.resetOrder(),
              icon: /* @__PURE__ */ f(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset order"
            }
          ),
          a && /* @__PURE__ */ f(
            Je,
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
            children: ae.map((C, j) => {
              const Y = u === C.id;
              return /* @__PURE__ */ f(
                "button",
                {
                  ref: (be) => {
                    M.current[C.id] = be;
                  },
                  type: "button",
                  role: "tab",
                  id: `${D}-tab-${C.id}`,
                  "aria-selected": Y,
                  "aria-controls": `${D}-panel-${C.id}`,
                  tabIndex: Y ? 0 : -1,
                  onClick: () => c(C.id),
                  onKeyDown: (be) => de(be, j),
                  className: `rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${Y ? "bg-[var(--ui-item-active-bg)] text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                  children: C.label
                },
                C.id
              );
            })
          }
        ),
        u === "columns" && /* @__PURE__ */ E(
          "div",
          {
            role: "tabpanel",
            id: `${D}-panel-columns`,
            "aria-labelledby": `${D}-tab-columns`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ E("div", { className: "flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ E("div", { className: "relative min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f(Ar, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      ref: N,
                      type: "text",
                      inputMode: "search",
                      value: d,
                      onChange: (C) => h(C.target.value),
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
                        var C;
                        h(""), (C = N.current) == null || C.focus();
                      },
                      className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
                      children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                U.length > 0 && /* @__PURE__ */ E(
                  Je,
                  {
                    variant: "subtle",
                    size: "minimal",
                    onClick: z,
                    icon: /* @__PURE__ */ f(hc, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: [
                      "Reveal ",
                      U.length,
                      " hidden match",
                      U.length === 1 ? "" : "es"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ f("div", { className: "max-h-[min(48vh,460px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)]", children: F.length === 0 ? /* @__PURE__ */ E("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: [
                "No columns match “",
                d.trim(),
                "”."
              ] }) : F.map((C) => /* @__PURE__ */ E("div", { role: "group", "aria-label": C.group, "data-glide-column-group": C.group, children: [
                /* @__PURE__ */ E("div", { className: "sticky top-0 z-[1] border-b border-[color:var(--ui-border)] bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: [
                  C.group,
                  /* @__PURE__ */ f("span", { className: "ml-1.5 font-normal normal-case tracking-normal text-[color:var(--ui-text-faint)]", children: C.columns.length })
                ] }),
                C.columns.map((j) => {
                  const Y = o.ordered.find((I) => I.spec.key === j.key), be = !!(Y != null && Y.visible), Ee = !!j.locked, Ne = !!(Y != null && Y.frozen), ye = be && ie <= 1 && !Ee, Me = Ee || ye, Ae = !be && d.trim().length > 0;
                  return /* @__PURE__ */ E(
                    "div",
                    {
                      "data-glide-column-row": j.key,
                      "data-column-visible": be ? "true" : "false",
                      style: Ae ? { boxShadow: "inset 2px 0 0 var(--ui-accent-solid)" } : void 0,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ f(
                          Cl,
                          {
                            variant: "plain",
                            checked: be,
                            disabled: Me,
                            onChange: (I) => t.toggleColumn(j.key, I),
                            label: /* @__PURE__ */ f("span", { className: "truncate", title: j.label, children: j.label }),
                            className: "min-w-0 flex-1"
                          }
                        ),
                        !be && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" }),
                        Ee && /* @__PURE__ */ E("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", title: "Always shown", children: [
                          /* @__PURE__ */ f(Yo, { className: "w-3 h-3" }),
                          " Always shown"
                        ] }),
                        Ae && /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "outline",
                            size: "minimal",
                            onClick: () => t.revealColumns([j.key]),
                            "aria-label": `Reveal ${j.label}`,
                            children: "Reveal"
                          }
                        ),
                        j.identity && !Ee && /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            disabled: !be,
                            active: Ne,
                            onClick: () => t.setFrozen(j.key, !Ne),
                            "aria-label": Ne ? `Unfreeze ${j.label}` : `Freeze ${j.label}`,
                            title: Ne ? `Unfreeze ${j.label}` : `Freeze ${j.label}`,
                            children: Ne ? /* @__PURE__ */ f(Uo, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Go, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ]
                    },
                    j.key
                  );
                })
              ] }, C.group)) }),
              d.trim() && /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Hidden fields are searched too — use Reveal to show a hidden match without moving the selected cell." })
            ]
          }
        ),
        u === "order" && /* @__PURE__ */ E(
          "div",
          {
            role: "tabpanel",
            id: `${D}-panel-order`,
            "aria-labelledby": `${D}-tab-order`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Reorder visible columns. Frozen identity columns stay pinned to the leading edge; use the pin to freeze or unfreeze." }),
              /* @__PURE__ */ f("div", { className: "max-h-[min(52vh,500px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: W.length === 0 ? /* @__PURE__ */ f("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", children: "No visible columns." }) : W.map((C, j) => {
                const Y = Q(C), be = j > 0 ? W[j - 1] : null, Ee = [];
                j === 0 ? Ee.push({ key: "start", label: Y === "locked" ? "Always shown" : Y === "frozen" ? "Frozen columns" : "Columns" }) : be && Q(be) !== Y && Ee.push({ key: Y, label: Y === "frozen" ? "Frozen columns" : Y === "rest" ? "Columns" : "Always shown" });
                const Ne = C.spec.key, ye = Re.has(Ne), Me = me.has(Ne), Ae = C.spec.label, I = ce(C, -1), G = ce(C, 1);
                return /* @__PURE__ */ E(ot.Fragment, { children: [
                  Ee.map((V) => /* @__PURE__ */ E(
                    "div",
                    {
                      className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
                      children: [
                        V.label,
                        V.key === "frozen" && Te.frozen > 0 ? ` (${Te.frozen})` : ""
                      ]
                    },
                    V.key
                  )),
                  /* @__PURE__ */ E(
                    "div",
                    {
                      "data-glide-order-row": Ne,
                      "data-column-zone": Y,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ E("span", { className: "min-w-0 flex-1 truncate font-medium text-[color:var(--ui-text-strong)]", title: Ae, children: [
                          Ae,
                          C.spec.group && /* @__PURE__ */ f("span", { className: "ml-1.5 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: C.spec.group })
                        ] }),
                        ye ? /* @__PURE__ */ E("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                          /* @__PURE__ */ f(Yo, { className: "w-3 h-3" }),
                          " Pinned"
                        ] }) : /* @__PURE__ */ E(st, { children: [
                          C.spec.identity && /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              active: Me,
                              onClick: () => t.setFrozen(Ne, !Me),
                              "aria-label": Me ? `Unfreeze ${Ae}` : `Freeze ${Ae}`,
                              title: Me ? `Unfreeze ${Ae}` : `Freeze ${Ae}`,
                              children: Me ? /* @__PURE__ */ f(Uo, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Go, { className: "w-3.5 h-3.5" })
                            }
                          ),
                          /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              disabled: !I,
                              onClick: () => t.moveColumn(Ne, -1),
                              "aria-label": `Move ${Ae} up`,
                              title: `Move ${Ae} up`,
                              children: /* @__PURE__ */ f(Gs, { className: "w-3.5 h-3.5" })
                            }
                          ),
                          /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              disabled: !G,
                              onClick: () => t.moveColumn(Ne, 1),
                              "aria-label": `Move ${Ae} down`,
                              title: `Move ${Ae} down`,
                              children: /* @__PURE__ */ f(Xs, { className: "w-3.5 h-3.5" })
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ] }, Ne);
              }) })
            ]
          }
        ),
        u === "presets" && /* @__PURE__ */ E(
          "div",
          {
            role: "tabpanel",
            id: `${D}-panel-presets`,
            "aria-labelledby": `${D}-tab-presets`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ E("div", { className: "flex flex-wrap items-end gap-2", children: [
                /* @__PURE__ */ E("label", { className: "min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f("span", { className: "mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Save current layout as" }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      type: "text",
                      value: p,
                      onChange: (C) => {
                        m(C.target.value), g && v(null);
                      },
                      onKeyDown: (C) => {
                        C.key === "Enter" && (C.preventDefault(), $());
                      },
                      placeholder: "e.g. Essential columns",
                      "aria-label": "Preset name",
                      className: `w-full ${Fn("sm")}`,
                      "data-glide-preset-name": !0
                    }
                  )
                ] }),
                /* @__PURE__ */ f(
                  Je,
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
              /* @__PURE__ */ f("div", { className: "rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: w.map((C) => {
                const j = K === C.id, Y = b === C.id, be = !!C.builtin;
                return /* @__PURE__ */ f(
                  "div",
                  {
                    "data-glide-preset-row": C.id,
                    "data-preset-active": j ? "true" : "false",
                    className: "flex flex-wrap items-center gap-2 px-3 py-2 text-xs",
                    children: Y ? /* @__PURE__ */ E(st, { children: [
                      /* @__PURE__ */ f(
                        "input",
                        {
                          type: "text",
                          value: T,
                          onChange: (Ee) => {
                            x(Ee.target.value), g && v(null);
                          },
                          onKeyDown: (Ee) => {
                            Ee.key === "Enter" && (Ee.preventDefault(), A()), Ee.key === "Escape" && (Ee.preventDefault(), Ee.stopPropagation(), pe());
                          },
                          "aria-label": `Rename ${C.name}`,
                          className: `min-w-[140px] flex-1 ${Fn("sm")}`,
                          autoFocus: !0
                        }
                      ),
                      /* @__PURE__ */ f(Je, { variant: "solid", size: "minimal", onClick: A, disabled: !T.trim(), children: "Save" }),
                      /* @__PURE__ */ f(Je, { variant: "subtle", size: "minimal", onClick: pe, children: "Cancel" })
                    ] }) : /* @__PURE__ */ E(st, { children: [
                      /* @__PURE__ */ E("span", { className: "flex min-w-0 flex-1 items-center gap-1.5", children: [
                        /* @__PURE__ */ f("span", { className: "truncate font-medium text-[color:var(--ui-text-strong)]", children: C.name }),
                        be && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Built-in" }),
                        j && /* @__PURE__ */ f("span", { className: "shrink-0 rounded bg-[var(--ui-item-active-bg)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]", children: "Active" })
                      ] }),
                      /* @__PURE__ */ f(
                        Je,
                        {
                          variant: j ? "subtle" : "outline",
                          size: "minimal",
                          onClick: () => t.applyPreset(C.id),
                          disabled: j,
                          icon: j ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                          children: j ? "Applied" : "Apply"
                        }
                      ),
                      !be && /* @__PURE__ */ E(st, { children: [
                        /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => L(C),
                            "aria-label": `Rename ${C.name}`,
                            title: `Rename ${C.name}`,
                            children: /* @__PURE__ */ f(Js, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "danger-ghost",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => t.deletePreset(C.id),
                            "aria-label": `Delete ${C.name}`,
                            title: `Delete ${C.name}`,
                            children: /* @__PURE__ */ f(si, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ] })
                  },
                  C.id
                );
              }) })
            ]
          }
        )
      ] })
    }
  );
}
function Ws() {
  const n = Br(wo());
  return /* @__PURE__ */ f(Qe.Separator, { className: n.separator });
}
function kg({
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
  const c = Ht(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), h = d === "dark" ? "dark" : "light", [p, m] = re(!1), [g, v] = re(!1), b = S(null), { resolved: k, presets: T, activePresetId: x, canResetWidths: M } = n, N = k.hiddenCount, D = Ye(() => Za(T), [T]), K = x ?? (k.layout.mode === "all" ? Xt : null), w = N > 0 ? /* @__PURE__ */ f(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: N
    }
  ) : null, B = N > 0 ? `${a} — ${N} hidden` : a, F = se(() => {
    m(!1), v(!0);
  }, []), J = se(() => {
    var ie;
    const X = (ie = b.current) == null ? void 0 : ie.querySelector('button, [role="button"]');
    X == null || X.focus(), F();
  }, [F]), U = t ? /* @__PURE__ */ E(
    Je,
    {
      theme: h,
      variant: "subtle",
      title: B,
      "aria-label": B,
      icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: N === 0,
      revealOnHover: N === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        w,
        /* @__PURE__ */ f(cn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ E(
    Je,
    {
      theme: h,
      variant: "subtle",
      size: "minimal",
      title: B,
      "aria-label": B,
      icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        w,
        /* @__PURE__ */ f(cn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ E("span", { ref: b, className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ E(
      _r,
      {
        open: p,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: U,
        children: [
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: J,
              icon: /* @__PURE__ */ f(Qs, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: N > 0 ? /* @__PURE__ */ E("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                N,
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
              disabled: N === 0 && k.layout.mode === "all",
              icon: /* @__PURE__ */ f(ti, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: () => {
                n.resetOrder(), M && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ f(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: M ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ f(Ws, {}),
          D.map((X) => {
            const ie = K === X.id;
            return /* @__PURE__ */ f(
              Zn,
              {
                group: "Column views",
                selected: ie,
                onClick: () => {
                  n.applyPreset(X.id), m(!1);
                },
                trailing: ie ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: X.name
              },
              X.id
            );
          }),
          e ? /* @__PURE__ */ E(st, { children: [
            /* @__PURE__ */ f(Ws, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ f(
      Zp,
      {
        open: g,
        onClose: () => v(!1),
        model: n,
        theme: h
      }
    )
  ] });
}
export {
  Xt as ALL_COLUMNS_PRESET_ID,
  hr as ALL_COLUMNS_PRESET_NAME,
  Je as Button,
  rg as CardSection,
  vo as CheckMark,
  Cl as Checkbox,
  Bm as Checklist,
  Gm as ChromeHeader,
  Um as ContentRow,
  Mm as ContextMenu,
  Rm as ContextMenuDivider,
  Am as ContextMenuItem,
  Im as ContextMenuSub,
  dl as DROPDOWN_MAX_HEIGHT,
  Fm as DatePicker,
  Dm as DialogProvider,
  Zn as DropdownItem,
  _r as DropdownMenu,
  Ru as DropdownSubmenu,
  xo as DropdownThemeContext,
  kp as FONTS,
  _m as FloatingChrome,
  Om as FloatingToggle,
  Cp as FontMenu,
  tg as FormatToolbar,
  jp as GLIDE_COLUMN_STORE_PREFIX,
  Ho as GLIDE_COLUMN_STORE_VERSION,
  Zp as GlideColumnManagerDialog,
  kg as GlideViewMenu,
  Ge as IS_COARSE,
  Uc as IS_TOUCH_CAPABLE,
  Em as ItemManagerDropdown,
  Pm as LongPressMenuProvider,
  Rn as MORPH_EASE,
  Rt as MORPH_MS,
  ho as MORPH_OPACITY_MS,
  Hr as MenuHighlightContext,
  Al as MenuSearchContext,
  Dl as Modal,
  $u as ModalFooter,
  Sr as ModalFooterButton,
  ig as MorphActionField,
  Ip as MorphSearchField,
  Sl as NO_SELECTION_IDS,
  ng as NumberInput,
  og as PickerField,
  ym as PopoutWindowContext,
  eg as RICH_TEXT_STATE_IDLE,
  Hm as RadioList,
  wp as RichTextEditor,
  Ep as SCRUB_PX_PER_STEP,
  Pp as SearchMenu,
  Ym as SectionHeader,
  Jm as Seg,
  fi as SelectionCheck,
  kl as SelectionContext,
  Tl as SelectionFooter,
  Xm as StructureControls,
  Co as SubmenuContext,
  Tm as TAB_PILL,
  id as TB_BTN,
  Jr as TB_BTN_ICON,
  od as TB_DANGER,
  Fl as TB_DIVIDER,
  sd as TB_INPUT,
  Vm as TB_NUM,
  ad as TB_PICKER,
  Km as TB_ROW_LABEL,
  ld as TB_SEG,
  jm as TB_TOGGLE,
  qm as TB_TOGGLE_OFF,
  Wm as TB_TOGGLE_ON,
  Nl as TabFace,
  Cm as ThemeProvider,
  Nm as ThemeScope,
  hp as Token,
  fp as TokenChipView,
  Yr as ToolButton,
  Gn as Tooltip,
  po as ZOOM_FROM,
  gg as activeGlideColumnPresetId,
  mg as applyGlideColumnPreset,
  Lp as buildSearchMenuRows,
  Vp as builtInAllColumnsPreset,
  ou as buttonCloudOf,
  Fo as clampNumber,
  Zc as cloneOverlayClose,
  _ as coarsePx,
  hu as countHidden,
  Os as defaultGlideColumnLayout,
  pg as deleteGlideColumnPreset,
  yg as emptyGlideColumnStore,
  Zm as escapeHtml,
  zs as formatPickerValues,
  nl as getCoarseScale,
  Br as getDropdownClasses,
  km as getHardwareKeyboard,
  wm as getLastPointerType,
  Jp as glideColumnPresetList,
  xg as glideColumnStoreKey,
  Hs as glidePresetNameError,
  Up as glidePresetWidths,
  Qp as groupGlideColumns,
  Zo as groupSelectionState,
  Hp as hasPickerMatch,
  Fn as inputCls,
  sn as isImeConfirm,
  _u as isInteractiveElement,
  bm as isPhoneViewport,
  Xi as isTouchLike,
  Op as lastPickerSegment,
  Dp as matchSearchItem,
  bl as menuAttributesOf,
  Mi as menuThemeOf,
  cg as moveGlideColumn,
  ll as nearestOverlayOrigin,
  _o as normalizeGlideColumnSpecs,
  Ja as normalizeSpaces,
  Ut as orderByCatalogue,
  nr as overlayMorphEnabled,
  bg as parseGlideColumnStore,
  $p as parseSearchTags,
  Bp as pickerCommittedKeys,
  Mn as pickerItemKey,
  Qa as pickerItemLabel,
  zp as pickerSegments,
  Qc as playOverlayClose,
  Xc as playOverlayOpen,
  Is as preprocessTokenHtml,
  Za as presetListFor,
  wg as remapGlideSpan,
  hg as renameGlideColumnPreset,
  dg as resetGlideColumnOrder,
  ln as resolveGlideColumns,
  ki as resolvePickerSegment,
  Ps as resolvePickerText,
  ag as revealGlideColumns,
  bn as revealRowInScroller,
  ul as safeAreaInsets,
  zn as sameSelection,
  cp as sanitizeRichText,
  fg as saveGlideColumnPreset,
  Mp as scrubbedValue,
  Xp as searchGlideColumns,
  Xa as searchMenuContent,
  iu as segModeOf,
  vg as serializeGlideColumnStore,
  vm as setCoarseScale,
  ug as setGlideColumnFrozen,
  Qo as setSelected,
  qp as showAllGlideColumns,
  sg as snapshotGlideColumnLayout,
  Tp as steppedValue,
  Qm as stripRichText,
  up as stripTokenWrappers,
  lg as toggleGlideColumn,
  fu as toggleSelected,
  _p as unknownPickerValues,
  xm as useCoarse,
  mo as useCoarseItemTap,
  et as useCoarseScale,
  En as useCoarseSize,
  fo as useCurrentDocument,
  Fr as useCurrentWindow,
  $m as useDialog,
  fl as useDropdownPosition,
  wo as useDropdownTheme,
  Sm as useHardwareKeyboard,
  Ll as useInputSize,
  So as useItemSize,
  Ht as useKitTheme,
  Gc as useLastPointerType,
  Lm as useLongPressOptOut,
  No as useMenuHighlight,
  Tu as useMenuSearch,
  Ei as useOverlayMorph,
  uo as usePopoutWindow,
  mr as usePortalTarget,
  vl as useRevealRowOnOpen,
  wl as useSelection,
  pu as useSelectionContext,
  rd as useSlidingPill,
  zm as useTouchMode,
  cl as visualViewportBox
};
