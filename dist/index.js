"use client";
import { jsx as f, jsxs as A, Fragment as ot } from "react/jsx-runtime";
import it, { useContext as un, createContext as dn, useState as te, useEffect as pe, useRef as k, useCallback as oe, useLayoutEffect as Qe, useMemo as Ye, useId as sr, useImperativeHandle as Ks } from "react";
import * as Xe from "@radix-ui/react-dropdown-menu";
import { Minus as tc, Check as An, Search as Er, X as jn, Pencil as js, CopyPlus as Ws, Trash2 as oi, RotateCcw as Mr, Plus as Si, ChevronRight as si, ChevronLeft as qs, ArrowUp as Vs, ArrowDown as Js, ChevronDown as ln, Underline as nc, Strikethrough as rc, RemoveFormatting as ic, Link as oc, ChevronUp as sc, Anchor as lc, Eye as ei, EyeOff as ac, Lock as Vo, PinOff as Jo, Pin as Yo, Columns3 as Ys } from "lucide-react";
import { computePosition as cc, offset as Us, flip as Gs, shift as Xs, size as uc, useFloating as dc, autoUpdate as fc } from "@floating-ui/react-dom";
import * as zn from "@radix-ui/react-dialog";
import { createPortal as Ni, flushSync as hc } from "react-dom";
import { mergeAttributes as pc, ReactNodeViewRenderer as mc, NodeViewWrapper as gc, useEditor as yc, EditorContent as bc } from "@tiptap/react";
import { PluginKey as sn, Plugin as vn, Selection as tr, TextSelection as Gt, NodeSelection as lr, AllSelection as vc } from "@tiptap/pm/state";
import { DecorationSet as jr, Decoration as xc } from "@tiptap/pm/view";
import wc from "@tiptap/starter-kit";
import kc from "@tiptap/extension-placeholder";
import { TextStyle as Sc, FontFamily as Nc, FontSize as Cc } from "@tiptap/extension-text-style";
import Tc from "@tiptap/extension-color";
import Ec from "@tiptap/extension-link";
import Mc from "@tiptap/extension-underline";
import Ac from "@tiptap/suggestion";
import { Mention as Rc } from "@tiptap/extension-mention";
import { createRoot as Ic } from "react-dom/client";
const $c = "[data-modal-stack]", Dc = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Yi = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Pc = 2, zc = 4, li = /* @__PURE__ */ new WeakMap();
function ai(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function Kt(n) {
  if (!ai(n)) return !1;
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
function Pn(n, e) {
  if (!gn(n)) return !1;
  try {
    n.focus();
  } catch {
    return !1;
  }
  return e.activeElement === n;
}
function Ui(n) {
  if (!Kt(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Yi)).filter((o) => Kt(o) && o !== n && !n.contains(o) && gn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & zc ? r.push(o) : s & Pc && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Lc(n) {
  let e = null;
  if (ai(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    ai(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(Dc);
  return Kt(t) ? t : Kt(e) ? e : null;
}
function Oc(n) {
  return li.get(n);
}
function Fc() {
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
function Lr(n) {
  let e = n ? Oc(n) : void 0;
  if (e || (e = Fc(), n && li.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Ui(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = Lc(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    Kt(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
  }, o = () => Bc(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Bc(n) {
  var t;
  if (!n) return;
  const e = li.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, li.delete(n);
    }
}
typeof document < "u" && Lr(document);
function Hc(n, e) {
  var d, h;
  const t = Lr(n), r = (p) => Kt(p) && Kt(e) && e.contains(p), i = Kt(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && gn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((h = t.pointer) == null ? void 0 : h.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((p) => !!p && !r(p.el)).sort((p, m) => m.seq - p.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? gn(l.el) ? (a = l.el, { next: u, prev: c } = Ui(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Ui(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function _c(n, e) {
  const t = n.doc, r = Lr(t), i = Kt(t.activeElement) ? t.activeElement : null, o = !!i && ai(e) && e.contains(i), s = i && !o && gn(i) ? i : null;
  if (s) {
    const h = r.lastRestore;
    if (!(!!h && h.el === s && n.openSeq < h.openSeq)) return "kept";
  }
  const l = (h) => (r.lastRestore = { el: h, openSeq: n.openSeq }, "restored");
  if (Pn(n.opener, t)) return l(n.opener);
  for (const h of n.next)
    if (Pn(h, t)) return l(h);
  for (const h of n.prev)
    if (Pn(h, t)) return l(h);
  const a = Array.from(t.querySelectorAll($c)).filter((h) => Kt(h) && h.getAttribute("data-state") === "open" && !!h.ownerDocument && h.ownerDocument === t), u = a[a.length - 1] ?? null;
  if (u) {
    const h = Array.from(u.querySelectorAll(Yi)).find(gn) ?? null;
    if (Pn(h, t)) return l(h);
    if (gn(u) && Pn(u, t)) return l(u);
  }
  const c = t.querySelector('main, [role="main"]');
  if (Kt(c) && gn(c)) {
    if (Pn(c, t)) return l(c);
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
  const d = Array.from(t.querySelectorAll(Yi)).find(gn) ?? null;
  return Pn(d, t) ? l(d) : "none";
}
const ao = dn(null), Kc = ao.Provider;
function jc({ value: n, children: e }) {
  return n != null && n.document && Lr(n.document), /* @__PURE__ */ f(Kc, { value: n, children: e });
}
const lm = Object.assign(ao, {
  Provider: jc
});
function co() {
  const n = un(ao);
  return n != null && n.document && Lr(n.document), n;
}
function hr() {
  const n = co();
  return n ? n.document.body : null;
}
function uo() {
  const n = co();
  return n ? n.document : typeof document < "u" ? document : null;
}
function Or() {
  return co() ?? (typeof window < "u" ? window : null);
}
const pr = typeof window < "u", Ge = pr && window.matchMedia("(pointer: coarse)").matches, Wc = pr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function am() {
  return pr && window.matchMedia("(max-width: 600px)").matches;
}
let Ci = 0.5;
const Ar = /* @__PURE__ */ new Set();
function cm(n) {
  Ci = Math.max(0, Math.min(1, n)), Ar.forEach((e) => e());
}
function Qs() {
  return Ci;
}
function um() {
  const [, n] = te(0);
  return pe(() => {
    const e = () => n((t) => t + 1);
    return Ar.add(e), () => {
      Ar.delete(e);
    };
  }, []), Ge && Ci > 0;
}
function Ze() {
  const [, n] = te(0);
  return pe(() => {
    const e = () => n((t) => t + 1);
    return Ar.add(e), () => {
      Ar.delete(e);
    };
  }, []), Ci;
}
function W(n, e, t) {
  return Ge ? Math.round(n + (e - n) * t) : n;
}
function En(n, e) {
  const t = Ze();
  return Ge && t > 0 ? {
    padding: `${W(n.py, e.py, t)}px ${W(n.px, e.px, t)}px`,
    fontSize: `${W(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function Zs() {
  const n = Ze(), e = Ge && n > 0;
  return {
    box: e ? W(28, 36, n) : 20,
    icon: e ? W(16, 20, n) : 14
  };
}
function Gi(n) {
  return n === "touch" || n === "pen";
}
let Qn = null;
const Xi = /* @__PURE__ */ new Set();
pr && window.addEventListener("pointerdown", (n) => {
  Qn = n.pointerType, Xi.forEach((e) => e());
}, !0);
function dm() {
  return Qn;
}
function qc() {
  const [, n] = te(0), e = k(Qn);
  return pe(() => {
    const t = () => {
      e.current !== Qn && (e.current = Qn, n((r) => r + 1));
    };
    return Xi.add(t), () => {
      Xi.delete(t);
    };
  }, []), Qn;
}
const el = ["(any-hover: hover)", "(any-pointer: fine)"];
function tl() {
  return pr ? el.some((n) => window.matchMedia(n).matches) : !1;
}
let ci = tl();
const Qi = /* @__PURE__ */ new Set();
function Uo(n) {
  ci !== n && (ci = n, Qi.forEach((e) => e()));
}
var _s;
if (pr) {
  const n = () => Uo(tl());
  for (const s of el) {
    const l = window.matchMedia(s);
    (_s = l.addEventListener) == null || _s.call(l, "change", n);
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
function fm() {
  return ci;
}
function hm() {
  const [, n] = te(0);
  return pe(() => {
    const e = () => n((t) => t + 1);
    return Qi.add(e), () => {
      Qi.delete(e);
    };
  }, []), ci;
}
const At = 220, Rn = "cubic-bezier(0.32, 0.72, 0, 1)", fo = 170, ho = 0.94;
function nl(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function nr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ui(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = nl(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${At}ms ${Rn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, At + 80));
    });
  });
}
function rl(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function il(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return rl({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function Vc(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${ho})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = il(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${At}ms ${Rn}, opacity ${fo}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, At + 60);
    });
  });
}
function Jc(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = il(e, t);
  e.style.transition = `transform ${At}ms ${Rn}, opacity ${fo}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${ho})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, At + 60);
}
function Yc(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? rl({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${At}ms ${Rn}, opacity ${fo}ms ease`, r.style.transform = `scale(${ho})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, At + 60));
    });
  });
}
function Ti(n) {
  const e = k(null), [t, r] = te(!1), i = k(null), o = k(0), s = oe((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const b = m.getBoundingClientRect();
      (b.width > 0 || b.height > 0) && (i.current = { left: b.left, top: b.top, width: b.width, height: b.height }), r(!0);
      return;
    }
    const g = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !a.current) && g.style.visibility !== "hidden" && nr(h.current) && Yc(g, c.current, i.current));
    });
  }, []), l = oe(() => {
    const m = e.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const g = m.getBoundingClientRect();
    (g.width > 0 || g.height > 0) && (i.current = { left: g.left, top: g.top, width: g.width, height: g.height });
  }, []), a = k(n.visible);
  a.current = n.visible;
  const u = k(n.visible), c = k(n.anchor ?? null);
  c.current = n.anchor ?? null;
  const d = k(n.onClosed);
  d.current = n.onClosed;
  const h = k(n.morph !== !1);
  h.current = n.morph !== !1;
  const p = k(0);
  return Qe(() => {
    if (!t || !a.current || !nr(h.current)) return;
    const m = e.current;
    m && Vc(p, m, c.current);
  }, [t, n.visible]), pe(() => {
    if (!t || !a.current) return;
    let m = 0;
    const g = () => {
      m = 0, l(), m = requestAnimationFrame(g);
    };
    return m = requestAnimationFrame(g), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, l]), Qe(() => {
    var v;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const g = e.current;
    if (!g || !nr(h.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    Jc(p, g, c.current, () => {
      var b;
      return (b = d.current) == null ? void 0 : b.call(d);
    });
  }, [n.visible]), pe(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), pe(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function ol(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function Wr(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function sl(n) {
  return n ? {
    left: Wr(n, "--ui-safe-area-left"),
    right: Wr(n, "--ui-safe-area-right"),
    top: Wr(n, "--ui-safe-area-top"),
    bottom: Wr(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const ll = 384, Uc = ol;
function al({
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
  const c = Or(), d = k(c);
  d.current = c;
  const h = k(u);
  h.current = u, Qe(() => {
    if (!t) return;
    let p = 0, m = !1;
    const g = () => {
      p || (p = requestAnimationFrame(v));
    }, v = () => {
      if (p = 0, m) return;
      const P = d.current, j = n.current, x = e.current;
      if (!P || !j || !x || !x.isConnected) return;
      const _ = (r == null ? void 0 : r.current) ?? x, O = Uc(P), Y = sl(P.document), U = {
        x: O.x + Y.left,
        y: O.y + Y.top,
        width: Math.max(0, O.width - Y.left - Y.right),
        height: Math.max(0, O.height - Y.top - Y.bottom)
      }, ne = l ?? ll, de = Math.min(a, ne), fe = Math.max(0, x.offsetHeight - _.offsetHeight), le = Math.max(de, Math.ceil(_.scrollHeight + fe)), $ = Math.min(le, ne);
      x.style.maxHeight = `${$}px`;
      let I = $;
      const F = i == null ? void 0 : i.current;
      cc(F ? {
        getBoundingClientRect: () => ({
          left: F.left,
          top: F.top,
          width: F.width,
          height: F.height,
          right: F.left + F.width,
          bottom: F.top + F.height,
          x: F.left,
          y: F.top,
          toJSON: () => {
          }
        })
      } : j, x, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Us(o),
          Gs({ boundary: U, padding: s, fallbackStrategy: "bestFit" }),
          Xs({ boundary: U, padding: s, mainAxis: !1 }),
          uc({
            boundary: U,
            padding: s,
            apply({ availableHeight: C }) {
              I = Math.max(de, Math.floor(Math.min(ne, C))), x.style.maxHeight = `${I}px`;
            }
          })
        ]
      }).then(({ x: C, y: X, placement: me }) => {
        m || !Number.isFinite(C) || !Number.isFinite(X) || h.current({
          top: Math.round(X),
          left: Math.round(C),
          maxH: I,
          side: me.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const b = d.current, S = (b == null ? void 0 : b.document) ?? null, E = (b == null ? void 0 : b.visualViewport) ?? null, w = () => g(), T = (P) => {
      var x, _;
      const j = P.target;
      j && ((x = e.current) != null && x.contains(j) || (_ = r == null ? void 0 : r.current) != null && _.contains(j)) || g();
    };
    E == null || E.addEventListener("resize", w), E == null || E.addEventListener("scroll", w), b == null || b.addEventListener("resize", w), S == null || S.addEventListener("scroll", T, { capture: !0, passive: !0 });
    let M = null;
    return typeof ResizeObserver < "u" && (M = new ResizeObserver(w), n.current && M.observe(n.current), e.current && M.observe(e.current), r != null && r.current && M.observe(r.current)), () => {
      m = !0, p && cancelAnimationFrame(p), E == null || E.removeEventListener("resize", w), E == null || E.removeEventListener("scroll", w), b == null || b.removeEventListener("resize", w), S == null || S.removeEventListener("scroll", T, { capture: !0 }), M == null || M.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const Gc = 14, Xc = 900, cl = 1e3;
let Un = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Un = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const Qc = 12;
function ul(n, e) {
  const t = Date.now() - Un.at < cl, r = Math.hypot(e.clientX - Un.x, e.clientY - Un.y) <= Qc, i = !!Un.target && n.contains(Un.target);
  return Ge && t && r && !i;
}
function dl() {
  const n = k(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && ul(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function po(n, e = !1) {
  const t = dl(), r = k(null), i = k(0), o = (c, d, h) => {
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
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > Gc) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > Xc) return;
    i.current = Date.now();
    const h = c.currentTarget;
    n(), h.click(), o(d.doc, c.clientX, c.clientY);
  }, a = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < cl;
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
function fl(n) {
  return qn == null || qn(), qn = n, () => {
    qn === n && (qn = null);
  };
}
const hl = dn(null);
function mo(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function go({ theme: n, children: e }) {
  return /* @__PURE__ */ f(hl.Provider, { value: n, children: e });
}
function pm({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Ht();
  return /* @__PURE__ */ f(go, { theme: mo({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function mm({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = Ht(), a = mo({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ f(go, { theme: a, children: /* @__PURE__ */ f(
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
  return un(hl);
}
function Ei(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function pl(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = Ei(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function Zc(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function eu(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function tu(n) {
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
  const r = t ?? tu(n);
  if (!r || !r.contains(n)) return;
  const i = n.getBoundingClientRect(), o = r.getBoundingClientRect();
  if (e === "center") {
    r.scrollTop += i.top + i.height / 2 - (o.top + o.height / 2);
    return;
  }
  const s = getComputedStyle(n), l = parseFloat(s.scrollMarginBlockStart || s.scrollMarginTop || "0") || 0, a = parseFloat(s.scrollMarginBlockEnd || s.scrollMarginBottom || "0") || 0;
  i.top - l < o.top ? r.scrollTop -= o.top - (i.top - l) : i.bottom + a > o.bottom && (r.scrollTop += i.bottom + a - o.bottom);
}
function ml({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = k(!1), s = k(!1), l = k(!1), a = k({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = oe(() => {
    o.current = !0;
  }, []);
  return Qe(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: c, scroller: d, block: h } = a.current, p = c();
    p && (bn(p, h, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), pe(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: h } = a.current;
      bn(d(), "nearest", (h == null ? void 0 : h()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const nu = [];
function Ut(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, l) => t.set(s, l));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, l) => t.get(s) - t.get(l)), [...r, ...i];
}
function Ln(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function ru(n, e, t, r = {}) {
  var o;
  const i = Ut(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Ut([...i, e], t);
}
function Go(n, e, t, r, i = {}) {
  const o = Ut(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Ut([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Ut([...o, ...c], r);
}
function Xo(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function iu(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function gl(n) {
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
  } = n, [h, p] = te(() => Ut(t, r)), m = Ye(() => new Set(s ?? []), [s]), g = Ye(() => new Set(h), [h]), v = o !== void 0 && h.length >= o, b = !Ln(h, t), S = oe((_) => {
    if (m.has(_)) return;
    const O = g.has(_), Y = ru(h, _, r, { max: o, disabledIds: s });
    Ln(Y, h) || (p(Y), d == null || d(Y), c == null || c(_, !O));
  }, [h, g, m, r, o, s, c, d]), E = oe((_) => {
    const O = _.filter((ne) => !m.has(ne)), Y = Xo(h, O), U = Go(h, O, Y !== "all", r, { max: o, disabledIds: s });
    Ln(U, h) || (p(U), d == null || d(U));
  }, [h, m, r, o, s, d]), w = oe((_, O = i ?? r) => {
    const Y = Go(h, O, _, r, { max: o, disabledIds: s });
    Ln(Y, h) || (p(Y), d == null || d(Y));
  }, [h, i, r, o, s, d]), T = oe(() => {
    h.length !== 0 && (p([]), d == null || d([]));
  }, [h, d]), M = oe((_) => {
    p(Ut(_ ?? t, r));
  }, [t, r]), P = oe(() => !u || Ln(h, t) ? !1 : (u(Ut(h, r)), !0), [u, h, t, r]), j = oe(() => !a || Ln(h, t) ? !1 : (a(Ut(h, r)), !0), [a, h, t, r]), x = oe((_) => Xo(h, _), [h]);
  return {
    mode: e,
    indicator: l,
    draft: h,
    count: h.length,
    max: o,
    atMax: v,
    dirty: b,
    hiddenCount: iu(h, r, i),
    isSelected: (_) => g.has(_),
    isDisabled: (_) => m.has(_),
    canToggle: (_) => !m.has(_) && (g.has(_) || !v),
    toggle: S,
    toggleGroup: E,
    setAll: w,
    clear: T,
    reset: M,
    commit: P,
    flush: j,
    cancel: M,
    groupState: x
  };
}
const yl = dn(null), ou = () => un(yl), bl = nu;
function yo({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ f(
    "span",
    {
      className: `ui-check-indicator ${n || r ? "ui-check-indicator-checked" : ""} ${t === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ f("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ f("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ f("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function vl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", h = Ze(), p = W(16, 20, h), m = W(12, 14, h), g = W(12, 14, h), v = W(12, 16, h), b = W(10, 12, h), S = W(8, 10, h);
  return /* @__PURE__ */ A(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: S, padding: d ? `${b}px ${v}px` : void 0 },
      onClick: (w) => w.stopPropagation(),
      ...l ? { "data-theme": l } : {},
      children: [
        /* @__PURE__ */ f(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: n,
            disabled: t,
            onChange: (w) => e(w.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ f(yo, { checked: n, size: p, tone: u }) : /* @__PURE__ */ f("span", { className: "ui-checkbox-box", style: { width: p, height: p }, "aria-hidden": !0, children: n && /* @__PURE__ */ f("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ f("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ f("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Qo = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", su = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", lu = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", au = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", cu = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", uu = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", du = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function fu(n) {
  if (!it.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function xl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && Ge, d = c ? " delay-200" : "", h = c ? cu : su, p = c ? uu : lu, m = c ? du : au, g = u && !t, v = !!e, b = r || !v, S = !g || v && !r, E = fu(n), [w, T] = te({ sig: E, node: n }), [M, P] = te(null);
  E !== w.sig && (T({ sig: E, node: n }), P(w.node)), pe(() => {
    if (M == null) return;
    const x = window.setTimeout(() => P(null), 200);
    return () => window.clearTimeout(x);
  }, [M]);
  const j = M == null ? n : /* @__PURE__ */ A("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ f("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: M }, `out:${w.sig}`),
    /* @__PURE__ */ f("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${E}`)
  ] });
  return u ? /* @__PURE__ */ A(ot, { children: [
    g ? /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Qo}${d} ${S ? `grid-cols-[1fr] ${p}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ f("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: j }) }) : /* @__PURE__ */ f("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: j }),
    /* @__PURE__ */ f("span", { "data-kit-label": !0, className: `grid min-w-0 ${Qo}${d} ${b ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${h}`}`, children: /* @__PURE__ */ f("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ f(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${b ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${b ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ A("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ f("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ f("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ f(ot, { children: a });
}
const gm = {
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
  onClick: S,
  onPointerDown: E,
  onPointerUp: w,
  onPointerCancel: T,
  disabled: M,
  ...P
}) {
  const j = Ht(), x = e ?? (j == null ? void 0 : j.mode) ?? "light", _ = t ?? eu(j), O = En({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), Y = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), U = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), ne = "", de = "", fe = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, le = "rounded", $ = "rounded-[var(--ui-radius-btn)]", I = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, F = {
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
  }, ue = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, C = {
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
  }, X = { base: `${de} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, me = {
    light: {
      subtle: { base: `${ne} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${de} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: X,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${ne} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${ne} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${ne} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${de} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: X,
      outline: {
        base: `${ne} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${ne} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Me = P["data-state"] === "open", N = me[x][n], G = n === "primary" || n === "solid" ? Y : n.startsWith("tab") ? U : O, V = Ge ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, q = W(6, 8, Ze()), D = W(28, 40, Ze()), be = _ === "emerald" ? "emerald" : _ ? "blue" : null, se = t === "emerald" ? "emerald" : t ? "blue" : (j == null ? void 0 : j.identityAccent) ?? "zinc", Ae = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Ee = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Pe;
  if (n === "tab") {
    const z = I[x];
    Pe = `${le} ${r ? be ? F[be].active : z.active : be ? F[be][x === "light" ? "inactiveLight" : "inactiveDark"] : z.inactive}`;
  } else if (n === "tab-header") {
    const z = be ? r ? C[be].active : C[be].inactive : r ? ue.active : ue.inactive;
    Pe = `${le} ${z} ${Me ? be ? C[be].open : ue.open : ""}`;
  } else
    Pe = `${$} ${N.base} ${Me ? N.open : ""}`, r && (Pe = `${Pe} ${i === "neutral" ? Ae : Ee[i]}`);
  const xe = !!d && !o, Te = o ? { width: D, height: D, padding: 0, gap: 0 } : s === "minimal" ? { ...V, gap: xe ? 0 : q } : { ...G, gap: xe ? 0 : q }, H = po(() => {
  }, M);
  return /* @__PURE__ */ f(
    "button",
    {
      type: v,
      "data-mode": x,
      "data-accent": j == null ? void 0 : j.accent,
      "data-surface": j == null ? void 0 : j.surface,
      "data-identity-accent": se,
      className: `${fe} ${o ? "justify-center" : ""} ${xe ? "group" : ""} ${Pe} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: Te,
      disabled: M,
      onPointerDown: (z) => {
        H.onPointerDown(z), E == null || E(z);
      },
      onPointerUp: (z) => {
        H.onPointerUp(z), w == null || w(z);
      },
      onPointerCancel: (z) => {
        H.onPointerCancel(), T == null || T(z);
      },
      onClick: (z) => S == null ? void 0 : S(z),
      ...P,
      children: o ? b : /* @__PURE__ */ f(
        xl,
        {
          icon: d,
          collapse: h,
          iconWithLabel: p,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: q,
          reserve: u,
          roll: c,
          children: b
        }
      )
    }
  );
}
function di({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = Ze(), l = i ?? W(14, 18, s);
  return r === "check" ? /* @__PURE__ */ f(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ f(tc, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ f(An, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ f(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ f(yo, { checked: n, indeterminate: e, size: l })
    }
  );
}
function wl({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = Ze(), u = W(10, 14, a), c = W(6, 9, a), d = W(11, 13, a), h = s === "light" ? "light" : "dark", p = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
  return /* @__PURE__ */ A(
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
        /* @__PURE__ */ A(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              m,
              t > 0 && /* @__PURE__ */ A("span", { className: "text-[color:var(--ui-text-faint)]", children: [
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
function on(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const bo = dn("dark"), vo = () => un(bo), xo = dn({ "data-theme": "dark" }), hu = () => un(xo);
function wo() {
  const n = Ze();
  return {
    padding: `${W(8, 12, n)}px ${W(12, 16, n)}px`,
    fontSize: `${W(12, 14, n)}px`,
    lineHeight: `${W(18, 22, n)}px`
  };
}
function pu() {
  const n = Ze();
  return {
    paddingLeft: `${W(12, 16, n) + W(10, 14, n)}px`
  };
}
function kl() {
  const n = Ze();
  return {
    padding: `${W(6, 9, n)}px ${W(12, 16, n)}px ${W(2, 3, n)}px`,
    fontSize: `${W(10, 11, n)}px`,
    lineHeight: `${W(14, 16, n)}px`
  };
}
const mu = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Zo = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", gu = (n) => n ? "text-xs" : "text-[10px]";
function Fr(n) {
  const e = Ge && Qs() > 0;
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
    headerPad: Zo(e),
    headerText: `${Zo(e)} font-semibold uppercase tracking-wider ${gu(e)} ui-label`,
    // Item padding
    itemPad: mu(e),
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
function Sl(n) {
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
const ko = dn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Br = dn(null), So = () => un(Br), Nl = dn({ query: "", setQuery: () => {
} }), yu = () => un(Nl), Cl = dn(null), bu = () => un(Cl), vu = () => !0;
function Mi(n) {
  const e = k([]), [t, r] = te(-1), [i, o] = te(!1), [s, l] = te(0), a = oe((h) => (e.current = [...e.current, h], l((p) => p + 1), () => {
    e.current = e.current.filter((p) => p !== h), l((p) => p + 1);
  }), []), u = oe((h, p) => {
    r(h), o(p === "pointer");
  }, []), c = oe(() => {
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
function Tl(n) {
  const e = So(), t = k(e);
  t.current = e;
  const r = k(null);
  pe(() => {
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
  const i = k(-1);
  i.current = e.highlightedIndex;
  const o = k(e);
  o.current = e;
  const s = k(n);
  s.current = n;
  const l = k(r);
  l.current = r;
  const a = k({ text: "", time: 0 }), u = k(!1);
  u.current || (u.current = !0, t.current = (c) => {
    var g, v, b, S, E, w;
    if (!s.current) return;
    const d = (g = l.current) == null ? void 0 : g.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const h = c.target;
    if (!!h && !!h.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const T = (b = (v = l.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : b.call(v, c);
      (!!((S = l.current) != null && S.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), T && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = c.key === "ArrowDown" ? 1 : -1, M = (i.current + T + m.length) % m.length;
        o.current.setHighlighted(M, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = i.current;
        T >= 0 && T < m.length && m[T].submenu && m[T].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (w = (E = l.current) == null ? void 0 : E.onCloseSub) == null || w.call(E);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = i.current;
        T >= 0 && T < m.length && m[T].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const T = Date.now(), M = (T - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: M, time: T }, !M) return;
        const P = i.current + 1;
        for (let j = 0; j < m.length; j++) {
          const x = (P + j) % m.length;
          if (m[x].label.toLowerCase().startsWith(M)) {
            o.current.setHighlighted(x, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Co(n, e, t, r, i, o, s) {
  const l = k(e);
  l.current = e;
  const a = k(n);
  a.current = n;
  const u = k(i);
  u.current = i;
  const c = k(s == null ? void 0 : s.ignoreFields);
  c.current = s == null ? void 0 : s.ignoreFields;
  const d = k(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const h = k(!1);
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
function To(n, e) {
  const t = k(n);
  t.current = n;
  const r = k(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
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
  searchValue: v,
  onSearchValueChange: b,
  multiple: S
}) {
  const E = Ht(), w = pl(s, E), T = w.theme, [M, P] = te([]), [j, x] = te(null), _ = hr(), O = uo(), Y = k(null), U = k(null), ne = k(n);
  ne.current = n;
  const [de, fe] = te(n), [le, $] = te(""), I = h && v !== void 0, F = I ? v : le, ue = I ? b ?? (() => {
  }) : $, C = k(v ?? "");
  pe(() => {
    n || (C.current = v ?? "");
  }, [n, v]);
  const X = I && F === C.current ? "" : F, me = sr(), Me = k(null), N = Ze(), G = {
    padding: `${W(8, 12, N)}px ${W(12, 16, N)}px`,
    fontSize: `${W(12, 14, N)}px`
  }, [V, q] = te(0), D = h && !I;
  pe(() => {
    var Fe;
    if (!D || !n) return;
    const L = (Fe = U.current) == null ? void 0 : Fe.querySelector("[data-menu-items]");
    if (!L) return;
    const ee = () => q(L.offsetWidth - L.clientWidth);
    ee();
    const ve = new ResizeObserver(ee);
    return ve.observe(L), () => ve.disconnect();
  }, [n, D, F]);
  const be = Ye(() => {
    if (!h) return;
    const L = X.trim().toLowerCase();
    return L ? (ee) => {
      var ve;
      return g ? g(L, ee.label, ee.group) : ee.label.toLowerCase().includes(L) || (((ve = ee.group) == null ? void 0 : ve.toLowerCase().includes(L)) ?? !1);
    } : vu;
  }, [X, h, g]), se = Mi(be), Ae = h && X.trim() !== "" && se.items.length === 0, Ee = !!S, Pe = se.allItems.map((L) => L.itemId).filter((L) => !!L), xe = se.items.map((L) => L.itemId).filter((L) => !!L), Te = gl({
    mode: "draft",
    selectedIds: (S == null ? void 0 : S.selectedIds) ?? bl,
    itemIds: Pe,
    visibleIds: xe,
    max: S == null ? void 0 : S.max,
    disabledIds: S == null ? void 0 : S.disabledIds,
    indicator: S == null ? void 0 : S.indicator,
    onCommit: S == null ? void 0 : S.onCommit
  }), H = k(Te.reset);
  H.current = Te.reset;
  const z = typeof (S == null ? void 0 : S.commitLabel) == "function" ? S.commitLabel(Te.count) : (S == null ? void 0 : S.commitLabel) ?? `Select ${Te.count}`;
  pe(() => {
    if (n)
      return fe(!0), I || $(""), se.setHighlighted(d ?? -1, "keyboard"), H.current(), fl(() => {
        t == null || t(!1), e == null || e();
      });
    P([]);
  }, [n, d, t, e]), pe(() => {
    if (!n || !O) return;
    const L = (ee) => {
      if (ee.pointerType !== "touch") return;
      const ve = ee.target;
      ve && (U.current && U.current.contains(ve) || Y.current && Y.current.contains(ve) || ve instanceof Element && ve.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return O.addEventListener("pointerdown", L, { capture: !0 }), () => O.removeEventListener("pointerdown", L, { capture: !0 });
  }, [n, O, t, e]);
  const Ne = oe(() => {
    const L = Y.current;
    if (!L) return null;
    const ee = L.getBoundingClientRect();
    return { left: ee.left, top: ee.top, width: ee.width, height: ee.height };
  }, []), ae = Ti({
    visible: n,
    morph: a,
    anchor: Ne,
    onClosed: () => fe(!1)
  }), $e = k(() => {
  }), Ce = k(() => {
  }), ke = k(() => {
  }), st = oe((L) => {
    if (L.key === "Enter") {
      if (on(L)) return !0;
      const ee = se.highlightedIndex, ve = se.items[ee >= 0 ? ee : 0];
      return ve == null || ve.activate(), !0;
    }
    return L.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [se, t, e]);
  No(n && M.length === 0, se, $e, {
    onFieldKey: st,
    onSelectAll: Ee ? () => Te.setAll(!0) : void 0
  }), To(n, Ce), Co(n, se, $e, U, M.length > 0, ke, {
    ignoreFields: I,
    selectAll: Ee
  });
  const Ke = k(null), je = oe((L) => {
    var ee;
    if (L) {
      L.addEventListener("keydown", $e.current, { capture: !0 }), L.addEventListener("wheel", Ce.current, { passive: !1 });
      const ve = L.ownerDocument;
      Ke.current = ve, ve.addEventListener("keydown", ke.current, { capture: !0 }), Re(!0);
    } else
      (ee = Ke.current) == null || ee.removeEventListener("keydown", ke.current, { capture: !0 }), Ke.current = null, Re(!1);
    U.current = L, ae(L);
  }, [ae]), [et, Rt] = te({ top: 0, left: 0, maxH: ll, side: "bottom", ready: !1 }), [K, Z] = te(0), [He, Re] = te(!1);
  pe(() => {
    n && Y.current && Z(Y.current.getBoundingClientRect().width);
  }, [n]), al({
    anchorRef: Y,
    panelRef: U,
    open: n && He,
    maxHeight: c,
    onPosition: Rt
  }), pe(() => {
    var L;
    if (et.ready && n) {
      if (h) {
        (L = Me.current ?? Y.current) == null || L.focus();
        return;
      }
      const ee = U.current;
      ee && ee.ownerDocument.activeElement !== ee && !ee.contains(ee.ownerDocument.activeElement) && ee.focus();
    }
  }, [et.ready, n, h]), pe(() => {
    if (!n || !h) return;
    if (se.items.length === 0) {
      se.highlightedIndex !== -1 && se.setHighlighted(-1, "keyboard");
      return;
    }
    const L = se.highlightedIndex;
    (L < 0 || L >= se.items.length) && se.setHighlighted(0, "keyboard");
  }, [n, F, h, se.items.length]), Qe(() => {
    var ee;
    if (!n || se.highlightedIndex < 0 || se.pointerDriven) return;
    const L = (ee = U.current) == null ? void 0 : ee.querySelector(`[data-ei="${se.highlightedIndex}"]`);
    bn(L, "nearest");
  }, [n, se.highlightedIndex, se.pointerDriven]);
  const yt = oe((L) => {
    if (!(!L && !ne.current)) {
      if (!L && We.current) {
        if (I) return;
        tt.current = !0;
      }
      t ? t(L) : L || e == null || e();
    }
  }, [t, e]), bt = k(de);
  bt.current = de;
  const We = k(!1), tt = k(!1), It = oe(() => {
    if (!ne.current && bt.current) {
      if (tt.current) {
        tt.current = !1, We.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), ht = it.isValidElement(r) ? r : null, nt = k(!1), zt = oe(() => {
    const L = Y.current;
    L && (nt.current = !0, L.focus(), setTimeout(() => {
      nt.current = !1;
    }, 0));
  }, []), Nt = ht ? it.cloneElement(ht, {
    ref: (L) => {
      Y.current = L;
      const ee = ht.props.ref;
      typeof ee == "function" ? ee(L) : ee && (ee.current = L);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...I ? { type: ht.props.type ?? "text" } : {},
    ...I ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${me}-content` : void 0,
      "aria-activedescendant": n && se.highlightedIndex >= 0 ? `${me}-opt-${se.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (L) => {
      var ee, ve;
      (ve = (ee = ht.props).onPointerDownCapture) == null || ve.call(ee, L), We.current = !0, tt.current = !1, setTimeout(() => {
        We.current = !1;
      }, 0);
    },
    onPointerDown: (L) => {
      var ee, ve;
      if ((ve = (ee = ht.props).onPointerDown) == null || ve.call(ee, L), I) {
        L.preventDefault();
        const Fe = ne.current;
        Fe || t == null || t(!0);
        const dt = Y.current;
        dt == null || dt.focus(), !Fe && dt instanceof HTMLInputElement && dt.select();
      } else !ne.current && bt.current && !tt.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (L) => {
      var ee, ve;
      (ve = (ee = ht.props).onKeyDownCapture) == null || ve.call(ee, L), I && L.key === " " && L.stopPropagation();
    },
    onClick: (L) => {
      var ee, ve;
      (ve = (ee = ht.props).onClick) == null || ve.call(ee, L), It();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (L) => {
      var ee, ve;
      if (nt.current) {
        nt.current = !1;
        return;
      }
      (ve = (ee = ht.props).onFocus) == null || ve.call(ee, L);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (L) => {
      var ve, Fe, dt, Et;
      if ((Fe = (ve = ht.props).onBlur) == null || Fe.call(ve, L), !I || !ne.current) return;
      const ee = L.relatedTarget;
      ee && ((dt = U.current) != null && dt.contains(ee) || (Et = Y.current) != null && Et.contains(ee)) || setTimeout(() => {
        var $t;
        const vt = Y.current;
        if (!vt || !ne.current) return;
        const Qt = vt.ownerDocument.activeElement;
        Qt && (vt.contains(Qt) || ($t = U.current) != null && $t.contains(Qt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (L) => {
      var ee, ve;
      if ((ve = (ee = ht.props).onKeyDown) == null || ve.call(ee, L), !(!I || !ne.current)) {
        if (L.key === "ArrowDown" || L.key === "ArrowUp") {
          L.preventDefault();
          const Fe = se.items;
          if (Fe.length === 0) return;
          const dt = L.key === "ArrowDown" ? 1 : -1, Et = (se.highlightedIndex + dt + Fe.length) % Fe.length;
          se.setHighlighted(Et, "keyboard");
        } else if (L.key === "Enter") {
          if (L.preventDefault(), on(L)) return;
          const Fe = se.highlightedIndex, dt = se.items[Fe >= 0 ? Fe : 0];
          dt == null || dt.activate();
        }
      }
    }
  }) : r, Lt = /* @__PURE__ */ A("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ A("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      X.trim(),
      "”"
    ] }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Ot = D || Ee, pt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] min-w-0 ${Ot ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return /* @__PURE__ */ A(Xe.Root, { open: n || de, onOpenChange: yt, modal: !1, children: [
    /* @__PURE__ */ f(Xe.Trigger, { asChild: !0, children: Nt }),
    /* @__PURE__ */ f(Xe.Portal, { container: _ ?? void 0, children: /* @__PURE__ */ f(bo.Provider, { value: T, children: /* @__PURE__ */ f(xo.Provider, { value: w.attrs, children: /* @__PURE__ */ f(ko.Provider, { value: { chain: M, setChain: P, morph: a, keyboardOpened: j, setKeyboardOpened: x }, children: /* @__PURE__ */ f(Br.Provider, { value: se, children: /* @__PURE__ */ f(Nl.Provider, { value: { query: F, setQuery: ue }, children: /* @__PURE__ */ f(yl.Provider, { value: Ee ? Te : null, children: /* @__PURE__ */ f(Cl.Provider, { value: me, children: /* @__PURE__ */ A(
      Xe.Content,
      {
        id: `${me}-content`,
        ref: je,
        tabIndex: I ? void 0 : -1,
        ...w.attrs,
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
          minWidth: o ? void 0 : K || void 0,
          maxHeight: et.maxH,
          visibility: et.ready ? "visible" : "hidden"
        },
        onPointerLeave: se.pointerLeave,
        onPointerDownOutside: (L) => {
          const ee = L.target;
          ee != null && ee.closest('[role="menu"], [data-radix-menu-content]') && L.preventDefault(), ee && Y.current && Y.current.contains(ee) && L.preventDefault();
        },
        onInteractOutside: (L) => {
          L.type === "dismissableLayer.focusOutside" && M.length > 0 && L.preventDefault();
        },
        onFocusCapture: I ? (L) => {
          L.target === L.currentTarget && (L.stopPropagation(), zt());
        } : void 0,
        onFocusOutside: I ? (L) => {
          var ve;
          const ee = L.target;
          ee && (ee === Y.current || (ve = Y.current) != null && ve.contains(ee)) && L.preventDefault();
        } : void 0,
        onCloseAutoFocus: I ? (L) => {
          L.preventDefault(), zt();
        } : void 0,
        children: [
          D && /* @__PURE__ */ f("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: V }, children: /* @__PURE__ */ A("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: G, children: [
            m !== null && /* @__PURE__ */ f("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ f(Er, {}) : m }),
            /* @__PURE__ */ f(
              "input",
              {
                ref: Me,
                value: F,
                onChange: (L) => ue(L.target.value),
                placeholder: p ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            F ? /* @__PURE__ */ f(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (L) => L.stopPropagation(),
                onClick: () => {
                  var L;
                  ue(""), (L = Me.current) == null || L.focus();
                },
                children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ f("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ot ? /* @__PURE__ */ A("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            l,
            Ae && Lt
          ] }) : /* @__PURE__ */ A(ot, { children: [
            l,
            Ae && Lt
          ] }),
          Ee && (S == null ? void 0 : S.footer) !== !1 && /* @__PURE__ */ f(
            wl,
            {
              count: Te.count,
              max: S == null ? void 0 : S.max,
              hiddenCount: (S == null ? void 0 : S.hiddenNote) === !1 ? 0 : Te.hiddenCount,
              clear: (S == null ? void 0 : S.clear) !== !1,
              theme: T,
              onClear: Te.clear,
              hero: {
                label: z,
                onClick: () => {
                  Te.commit(), yt(!1);
                },
                disabled: Te.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function xu({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = po(() => o(n.id));
  return /* @__PURE__ */ f(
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
      children: /* @__PURE__ */ f("span", { className: `truncate ${e ? s.rowActiveText : ""}`, children: r ? r(n) : n.name })
    }
  );
}
function ym({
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
  header: S,
  itemLabel: E,
  trigger: w,
  minItems: T = 1,
  itemRender: M,
  morph: P = !0,
  contentClassName: j
}) {
  const x = Fr(), _ = wo(), [O, Y] = te(null), [U, ne] = te(""), de = k(U);
  de.current = U;
  const fe = k(null), le = k(null), [$, I] = te(null), F = oe((N) => {
    le.current = N, I(N);
  }, []), ue = ml({
    open: n,
    scroller: () => le.current,
    row: () => {
      var N;
      return ((N = le.current) == null ? void 0 : N.querySelector('[data-active="1"]')) ?? null;
    }
  });
  pe(() => {
    if (!n) return;
    const N = (V) => {
      var Pe, xe;
      const q = V.target;
      if (q && q.closest("input, textarea, [contenteditable]")) {
        if (O && q === fe.current)
          if (V.key === "Enter") {
            if (V.preventDefault(), V.stopImmediatePropagation(), on(V)) return;
            X();
          } else V.key === "Escape" && (V.preventDefault(), V.stopImmediatePropagation(), me());
        return;
      }
      const D = (Pe = le.current) == null ? void 0 : Pe.closest(".ui-menu");
      if (!D || !D.contains(V.target)) return;
      const be = D.ownerDocument, se = [...D.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], Ae = [...D.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Ee = [...se, ...Ae];
      if (V.key === "ArrowDown" || V.key === "ArrowUp") {
        V.preventDefault(), V.stopImmediatePropagation();
        const Te = be.activeElement;
        let H = Te ? Ee.indexOf(Te) : -1;
        if (H < 0 && Te) {
          const $e = Te.closest("[data-im-row]"), Ce = $e == null ? void 0 : $e.querySelector('[role="menuitem"]:first-child');
          Ce && (H = se.indexOf(Ce));
        }
        const z = V.key === "ArrowDown" ? 1 : -1, Ne = H < 0 ? z === 1 ? 0 : Ee.length - 1 : (H + z + Ee.length) % Ee.length, ae = Ee[Ne];
        ae == null || ae.focus({ preventScroll: !0 }), bn((ae == null ? void 0 : ae.closest("[data-im-row]")) ?? ae, "nearest", le.current);
        return;
      }
      if (V.key === "ArrowLeft" || V.key === "ArrowRight") {
        const Te = be.activeElement, H = Te == null ? void 0 : Te.closest("[data-im-row]");
        if (!H) return;
        V.preventDefault(), V.stopImmediatePropagation();
        const z = [...H.querySelectorAll('[role="menuitem"]')].slice(1);
        if (z.length === 0) return;
        const Ne = Te && H.contains(Te) ? z.indexOf(Te) : -1, ae = V.key === "ArrowRight" ? 1 : -1, $e = Ne < 0 ? 0 : (Ne + ae + z.length) % z.length;
        (xe = z[$e]) == null || xe.focus({ preventScroll: !0 });
        return;
      }
    }, G = ($ == null ? void 0 : $.ownerDocument) ?? null;
    return G == null || G.addEventListener("keydown", N, { capture: !0 }), () => G == null ? void 0 : G.removeEventListener("keydown", N, { capture: !0 });
  }, [n, O, $]), pe(() => {
    if (!O) return;
    const N = t.find((D) => D.id === O);
    N && !U && ne(N.name);
    const G = requestAnimationFrame(() => {
      const D = fe.current;
      D && (D.focus(), D.select());
    });
    let V = 0;
    const q = window.setInterval(() => {
      const D = fe.current;
      if (V++, !D || V > 12) {
        clearInterval(q);
        return;
      }
      D.ownerDocument.activeElement !== D && (D.focus(), D.select());
    }, 50);
    return () => {
      cancelAnimationFrame(G), clearInterval(q);
    };
  }, [O]), pe(() => {
    if (O) {
      const N = t.find((G) => G.id === O);
      N && !U && ne(N.name);
    }
  }, [O, t]);
  const C = (N, G) => {
    Y(N), ne(G);
  }, X = () => {
    O && de.current.trim() && o(O, de.current.trim()), Y(null);
  }, me = () => {
    Y(null);
  }, Me = E || S.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ A(Hr, { open: n, onOpenChange: (N) => {
    N ? (Y(null), ne("")) : (O && U.trim() && o(O, U.trim()), Y(null), ne("")), (!N || !m) && e(N);
  }, width: "w-80", theme: g, align: v, trigger: w, morph: P, contentClassName: j, children: [
    /* @__PURE__ */ f("div", { className: `shrink-0 ${x.headerText}`, children: S }),
    /* @__PURE__ */ f("div", { ref: F, "data-im-list": !0, onPointerEnter: ue.engage, onPointerDown: ue.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((N) => {
      const G = N.id === r, V = O === N.id;
      return /* @__PURE__ */ f("div", { "data-im-row": N.id, "data-active": G ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${G || V ? x.rowActiveBg : x.rowHoverBg} ${O && !V ? "opacity-40 pointer-events-none" : ""}`, children: V ? /* @__PURE__ */ A(ot, { children: [
        /* @__PURE__ */ f("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ f(
          "input",
          {
            ref: fe,
            autoFocus: !0,
            value: U,
            onChange: (q) => ne(q.target.value),
            onKeyDown: (q) => {
              if (q.key === "Enter") {
                if (q.preventDefault(), q.stopPropagation(), on(q)) return;
                X();
              }
              q.key === "Escape" && (q.preventDefault(), q.stopPropagation(), me());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: _
          }
        ) }),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${x.editConfirm}`,
            onSelect: (q) => {
              q.preventDefault(), X();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ f(An, { className: x.btnIcon })
          }
        ),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${x.editCancel}`,
            onSelect: (q) => {
              q.preventDefault(), me();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ f(jn, { className: x.btnIcon })
          }
        )
      ] }) : /* @__PURE__ */ A(ot, { children: [
        /* @__PURE__ */ f(
          xu,
          {
            item: N,
            isActive: G,
            itemSize: _,
            itemRender: M,
            closeOnSelect: p,
            onSelect: i,
            d: x
          }
        ),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${G ? x.btnActive : x.btnBase}`,
            onSelect: (q) => {
              q.preventDefault(), C(N.id, N.name);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ f(js, { className: x.btnIcon })
          }
        ),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${G ? x.btnActive : x.btnBase}`,
            onSelect: (q) => {
              q.preventDefault();
              const D = s(N.id);
              D && C(D, `${N.name} Copy`);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ f(Ws, { className: x.btnIcon })
          }
        ),
        /* @__PURE__ */ f(
          Xe.Item,
          {
            className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= T ? x.btnDisabled : G ? x.btnDangerActive : x.btnDanger}`,
            onSelect: (q) => {
              q.preventDefault(), l(N.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= T,
            children: /* @__PURE__ */ f(oi, { className: x.btnIcon })
          }
        )
      ] }) }, N.id);
    }) }),
    /* @__PURE__ */ A("div", { className: `shrink-0 ${O ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ A(ot, { children: [
        /* @__PURE__ */ f(Xe.Separator, { className: x.separator }),
        /* @__PURE__ */ A(
          Xe.Item,
          {
            className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
            onSelect: (N) => {
              N.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ f(Mr, { className: `${x.btnIcon} ${x.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || h) && /* @__PURE__ */ f(Xe.Separator, { className: x.separator }),
      a && /* @__PURE__ */ A(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (N) => {
            N.preventDefault();
            const G = a();
            G && C(G, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ f(Si, { className: `${x.btnIcon} ${x.icon}` }),
            "New ",
            Me
          ]
        }
      ),
      u && /* @__PURE__ */ A(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (N) => {
            N.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${x.btnIcon} ${x.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ A(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (N) => {
            N.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${x.btnIcon} ${x.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ f("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ f("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ f("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      h && /* @__PURE__ */ A(
        Xe.Item,
        {
          className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
          onSelect: (N) => {
            N.preventDefault(), h();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ f(oi, { className: `${x.btnIcon} ${x.icon}` }),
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
  var I;
  vo();
  const h = Fr(), p = wo(), m = kl(), g = k(!1), v = k(null), b = ou(), S = !!b && d !== void 0, E = b && d !== void 0 ? b.isSelected(d) : l, w = t || (b && d !== void 0 ? !b.canToggle(d) : !1), T = () => {
    w || (b && d !== void 0 ? b.toggle(d) : n());
  }, M = po(T, w), { myIndex: P, highlighted: j, setPointer: x, api: _ } = Tl({
    label: () => Sl(o),
    activate: T,
    disabled: w,
    group: c,
    itemId: d
  }), { query: O } = yu(), Y = O.trim() !== "" && P < 0, U = bu(), ne = c == null ? void 0 : c.trim(), de = !!ne && P >= 0 && (P === 0 || ((I = _ == null ? void 0 : _.items[P - 1]) == null ? void 0 : I.group) !== ne), fe = ne && b ? ((_ == null ? void 0 : _.items) ?? []).filter((F) => F.group === ne && F.itemId).map((F) => F.itemId).filter((F) => !b.isDisabled(F)) : [], le = b && fe.length > 0 ? b.groupState(fe) : "none", $ = r === "danger" ? h.itemDanger : h.itemDefault;
  return /* @__PURE__ */ A(ot, { children: [
    de && /* @__PURE__ */ f(
      "div",
      {
        "data-menu-group": ne,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${b && fe.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: b && fe.length > 0 ? /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${ne}`,
              onMouseDown: (F) => F.preventDefault(),
              onClick: () => b.toggleGroup(fe),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ f(
                di,
                {
                  checked: le === "all",
                  indeterminate: le === "some",
                  indicator: b.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: ne })
        ] }) : ne
      }
    ),
    /* @__PURE__ */ A(
      Xe.Item,
      {
        ref: v,
        id: U && P >= 0 ? `${U}-opt-${P}` : void 0,
        "data-ei": P >= 0 ? P : void 0,
        ...S ? { role: "menuitemcheckbox", "aria-checked": E } : {},
        style: { ...p, display: Y ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$} ${S ? "" : l ? "ui-item-selected" : ""} ${j ? "ui-item-highlighted" : ""} ${w ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (F) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (M.takeGhost()) {
            F.preventDefault();
            return;
          }
          if (M.suppressSelect()) {
            (s || S) && F.preventDefault();
            return;
          }
          if (S) {
            F.preventDefault(), b && d !== void 0 && b.toggle(d);
            return;
          }
          s && F.preventDefault(), n();
        },
        onClick: M.onClick,
        onPointerDown: M.onPointerDown,
        onPointerUp: M.onPointerUp,
        onPointerCancel: M.onPointerCancel,
        onPointerEnter: () => {
          x(P);
        },
        onTouchStart: () => {
        },
        disabled: w,
        children: [
          S && /* @__PURE__ */ f(di, { checked: E, disabled: w, indicator: b.indicator }),
          e && /* @__PURE__ */ f("span", { className: `${h.icon} shrink-0`, children: e }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ f("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ f(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${h.rightAction}`,
              title: a.title,
              onPointerDown: (F) => {
                F.stopPropagation(), F.preventDefault(), g.current = !0, a.onClick();
              },
              onPointerUp: (F) => F.stopPropagation(),
              onClick: (F) => {
                F.stopPropagation(), F.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function wu({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: h } = un(ko), p = a.includes(n), m = l ?? "replace", g = Ge && m === "accordion", v = Ge && m === "replace", b = a[a.length - 1] === n;
  vo();
  const S = hu(), E = hr(), w = k(null), T = k(null), M = k(null), P = k(0), j = k(0), x = k(null), [_, O] = te(p), [Y, U] = te(!1), ne = !p && _;
  pe(() => {
    p && O(!0);
  }, [p]);
  const de = () => u((H) => {
    const z = H.indexOf(n);
    return z >= 0 ? H.slice(0, z) : H;
  }), fe = (H, z) => {
    var st;
    const Ne = (st = w.current) == null ? void 0 : st.ownerDocument;
    if (!Ne) return;
    let ae = 0;
    const $e = () => {
      Ne.removeEventListener("click", Ce, !0), Ne.removeEventListener("pointerdown", ke, !0), ae && window.clearTimeout(ae);
    }, Ce = (Ke) => {
      if (Math.hypot(Ke.clientX - H, Ke.clientY - z) > 14) {
        $e();
        return;
      }
      const je = Ke.target;
      if (je != null && je.closest('[role="menuitem"]')) {
        $e();
        return;
      }
      Ke.preventDefault(), Ke.stopImmediatePropagation(), $e();
    }, ke = () => $e();
    Ne.addEventListener("click", Ce, !0), Ne.addEventListener("pointerdown", ke, !0), ae = window.setTimeout($e, 600);
  }, le = () => {
    if (v && nr(c)) {
      const H = T.current, z = M.current;
      if (H && z && H.isConnected && z.isConnected) {
        const Ne = H.getBoundingClientRect();
        delete z.dataset.submenuOpen, delete z.dataset.submenuInert, H.style.visibility = "hidden", ui(j, z, Ne);
      }
    }
    de();
  }, $ = Mi(), I = So(), F = k(I);
  F.current = I;
  const ue = k(null);
  pe(() => {
    var z;
    const H = {
      label: e,
      activate: () => {
        h(n), u((Ne) => Ne.includes(n) ? Ne : [...Ne, n]);
      },
      submenu: !0
    };
    return ue.current = H, (z = F.current) == null ? void 0 : z.register(H);
  }, []);
  const C = I && ue.current ? I.items.indexOf(ue.current) : -1, X = C >= 0 && C === I.highlightedIndex, me = oe(() => {
    const H = w.current;
    if (!H) return null;
    const z = H.getBoundingClientRect();
    return { left: z.left, top: z.top, width: z.width, height: z.height };
  }, []), Me = Ti({
    visible: p,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !v,
    anchor: me,
    onClosed: () => O(!1)
  }), N = k(() => {
  }), G = k(() => {
  }), V = k(() => {
  });
  No(p && b, $, N, {
    onCloseSub: () => {
      le(), I && C >= 0 && I.setHighlighted(C, "keyboard");
    }
  });
  const q = k(d);
  q.current = d, pe(() => {
    p && (q.current === n ? ($.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var H;
      return (H = T.current) == null ? void 0 : H.focus();
    }), h(null)) : $.setHighlighted(-1, "keyboard"));
  }, [p]), To(p, G), Co(p, $, N, T, !b, V), pe(() => {
    if (!g || !p) return;
    const H = w.current, z = (H == null ? void 0 : H.closest("[data-submenu-panel]")) ?? (H == null ? void 0 : H.closest('[role="menu"]'));
    if (z)
      return z.dataset.submenuOpen = "accordion", () => {
        delete z.dataset.submenuOpen;
      };
  }, [g, p]);
  const [D, be] = te(null);
  Qe(() => {
    if (!p || !Ge || g) {
      be(null);
      return;
    }
    const H = w.current, z = H == null ? void 0 : H.closest('[role="menu"]');
    if (!H || !z) return;
    M.current = z;
    const Ne = H.getBoundingClientRect(), ae = z.getBoundingClientRect(), $e = parseInt(getComputedStyle(z).zIndex, 10) || 0;
    be({
      presentation: "replace",
      sideOffset: ae.left - Ne.right,
      alignOffset: ae.top - Ne.top,
      width: ae.width,
      childZ: $e + 2
    }), z.dataset.submenuOpen = "replace", T.current && nr(c) && (T.current.style.visibility = "hidden");
    const Ce = window.setTimeout(() => {
      z.isConnected && (z.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Ce), delete z.dataset.submenuOpen, delete z.dataset.submenuInert, M.current === z && (M.current = null);
    };
  }, [p, m]), Qe(() => {
    if (!p || !v || !D || !Y || !nr(c)) return;
    const H = T.current, z = M.current;
    if (!H || !z) return;
    H.style.visibility = "hidden";
    let Ne = 0, ae = 0;
    return Ne = requestAnimationFrame(() => {
      ae = requestAnimationFrame(() => {
        if (!H.isConnected || !z.isConnected) return;
        const $e = z.getBoundingClientRect();
        !$e.width || !$e.height || (H.style.visibility = "visible", ui(P, H, $e));
      });
    }), () => {
      cancelAnimationFrame(Ne), cancelAnimationFrame(ae);
    };
  }, [p, v, D, Y]), it.useLayoutEffect(() => {
    var z;
    if (!p || $.highlightedIndex < 0 || $.pointerDriven) return;
    const H = (z = T.current) == null ? void 0 : z.querySelector(`[data-ei="${$.highlightedIndex}"]`);
    bn(H, "nearest", T.current);
  }, [p, $.highlightedIndex, $.pointerDriven]);
  const se = k(null), Ae = oe((H) => {
    var z;
    if (H) {
      H.addEventListener("keydown", N.current, { capture: !0 }), H.addEventListener("wheel", G.current, { passive: !1 });
      const Ne = H.ownerDocument;
      se.current = Ne, Ne.addEventListener("keydown", V.current, { capture: !0 });
    } else
      (z = se.current) == null || z.removeEventListener("keydown", V.current, { capture: !0 }), se.current = null;
    T.current = H, U(!!H), Me(H);
  }, [Me]), Ee = Ze(), Pe = { padding: `${W(8, 12, Ee)}px ${W(12, 16, Ee)}px`, fontSize: W(12, 14, Ee) }, xe = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${X ? " ui-item-highlighted" : ""}${ne ? " ui-sub-closing" : ""}`, Te = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ A(Xe.Sub, { open: p || _, onOpenChange: (H) => u((z) => {
    if (!H) {
      const Ne = z.indexOf(n);
      return Ne >= 0 ? z.slice(0, Ne) : z;
    }
    return z.includes(n) ? z : [...z, n];
  }), children: [
    /* @__PURE__ */ A(
      Xe.SubTrigger,
      {
        ref: w,
        "data-ei": C >= 0 ? C : void 0,
        "data-submenu-header": Ge ? "true" : void 0,
        style: Pe,
        className: xe,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          I && C >= 0 && I.setHighlighted(C, "pointer");
        },
        onPointerDown: (H) => {
          H.pointerType === "pen" ? (H.preventDefault(), u((z) => p ? z.slice(0, z.indexOf(n)) : [...z, n])) : v && H.pointerType === "touch" && (x.current = { x: H.clientX, y: H.clientY });
        },
        onPointerUp: (H) => {
          if (!v || H.pointerType !== "touch") return;
          const z = x.current;
          x.current = null, !(!z || p) && (Math.hypot(H.clientX - z.x, H.clientY - z.y) > 8 || (h(null), fe(H.clientX, H.clientY), u((Ne) => Ne.includes(n) ? Ne : [...Ne, n])));
        },
        onPointerCancel: () => {
          x.current = null;
        },
        onClick: (H) => {
          if (ul(H.currentTarget, H)) {
            H.preventDefault();
            return;
          }
          !g || !p || (H.preventDefault(), H.stopPropagation(), le());
        },
        children: [
          i === "left" && /* @__PURE__ */ f(si, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ f("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ f(si, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && p && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ f("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ f(Xe.Portal, { container: E ?? void 0, children: /* @__PURE__ */ f(
      Xe.SubContent,
      {
        ref: Ae,
        ...S,
        "data-submenu-presentation": D == null ? void 0 : D.presentation,
        className: Te,
        align: D ? "start" : void 0,
        sideOffset: D ? D.sideOffset : 8,
        alignOffset: D ? D.alignOffset : -4,
        collisionPadding: 8,
        style: D ? { width: D.width, zIndex: D.childZ } : void 0,
        onPointerLeave: $.pointerLeave,
        onFocusOutside: (H) => {
          const z = H.target, Ne = T.current;
          if (!z || !Ne) return;
          const ae = z.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ae) return;
          if (Ne.contains(z) || Ne.contains(ae)) {
            H.preventDefault();
            return;
          }
          const $e = ae.getAttribute("aria-labelledby"), Ce = $e ? z.ownerDocument.getElementById($e) : null;
          Ce && Ne.contains(Ce) && H.preventDefault();
        },
        children: /* @__PURE__ */ A(Br.Provider, { value: $, children: [
          D && /* Back is a NORMAL menu item (same row height/padding as every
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
                  onClick: le,
                  icon: /* @__PURE__ */ f(qs, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Vn = 8, bm = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = Ht(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? pl(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, h = Ze(), p = W(12, 14, h), m = k(null), g = Or(), [v, b] = te(!1), [S, E] = te([]), [w, T] = te(null), M = Mi();
  pe(() => {
    if (n)
      return M.setHighlighted(-1, "keyboard"), fl(r);
  }, [n, r]);
  const P = k({ left: e, top: t });
  n && (P.current = { left: e, top: t });
  const j = oe(() => ({ left: P.current.left, top: P.current.top, width: 0, height: 0 }), []), x = Ti({
    visible: !0,
    morph: a,
    anchor: j,
    cloneOnUnmount: !0
  }), _ = k(() => {
  }), O = k(() => {
  }), Y = k(() => {
  });
  No(n, M, _), Qe(() => {
    if (!n || M.highlightedIndex < 0 || M.pointerDriven) return;
    const le = m.current;
    bn(
      le == null ? void 0 : le.querySelector(`[data-ei="${M.highlightedIndex}"]`),
      "nearest",
      le
    );
  }, [n, M.highlightedIndex, M.pointerDriven]), To(n, O), Co(n, M, _, m, S.length > 0, Y);
  const U = k(null), ne = oe((le) => {
    var $;
    if (le) {
      le.addEventListener("keydown", _.current, { capture: !0 }), le.addEventListener("wheel", O.current, { passive: !1 });
      const I = le.ownerDocument;
      U.current = I, I.addEventListener("keydown", Y.current, { capture: !0 });
    } else
      ($ = U.current) == null || $.removeEventListener("keydown", Y.current, { capture: !0 }), U.current = null;
    m.current = le, b(!!le), x(le);
  }, [x]), [de, fe] = te(null);
  return Qe(() => {
    var D;
    if (!n || !v || !m.current) return;
    const le = m.current, $ = le.offsetWidth, I = le.offsetHeight, F = g ?? null, ue = F ? ol(F) : { x: 0, y: 0, width: 0, height: 0 }, C = F ? sl(F.document) : { left: 0, right: 0, top: 0, bottom: 0 }, X = (D = o == null ? void 0 : o.current) == null ? void 0 : D.getBoundingClientRect(), me = (X ? X.right : ue.x + ue.width) - C.right, Me = (X ? X.bottom : ue.y + ue.height) - C.bottom, N = (X ? X.left : ue.x) + C.left, G = (X ? X.top : ue.y) + C.top;
    let V = Math.max(G + Vn, P.current.top), q = Math.max(N + Vn, P.current.left);
    q + $ > me && (q = Math.max(N + Vn, me - $ - Vn)), V + I > Me && (V = Math.max(G + Vn, Me - I - Vn)), fe({ left: q, top: V });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ A(Xe.Root, { open: n, onOpenChange: (le) => {
    le || r();
  }, modal: !1, children: [
    /* @__PURE__ */ f(Xe.Trigger, { asChild: !0, children: /* @__PURE__ */ f("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ f(Xe.Portal, { children: /* @__PURE__ */ f(bo.Provider, { value: d, children: /* @__PURE__ */ f(xo.Provider, { value: c.attrs, children: /* @__PURE__ */ f(ko.Provider, { value: { chain: S, setChain: E, morph: a, keyboardOpened: w, setKeyboardOpened: T }, children: /* @__PURE__ */ f(Br.Provider, { value: M, children: /* @__PURE__ */ f(
      Xe.Content,
      {
        ref: ne,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: p,
          left: (de == null ? void 0 : de.left) ?? P.current.left,
          top: (de == null ? void 0 : de.top) ?? P.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: M.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, vm = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = Ze(), a = { padding: `${W(8, 12, l)}px ${W(12, 16, l)}px`, fontSize: W(12, 14, l) }, u = So(), c = k(u);
  c.current = u;
  const d = k(null), h = dl();
  pe(() => {
    var v;
    const g = { label: Sl(s), activate: () => {
      r || n();
    } };
    return d.current = g, (v = c.current) == null ? void 0 : v.register(g);
  }, []);
  const p = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && p >= 0 && p === u.highlightedIndex;
  return /* @__PURE__ */ A(
    Xe.Item,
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
}, xm = () => /* @__PURE__ */ f(Xe.Separator, { className: "ui-sep my-1" }), wm = (n) => /* @__PURE__ */ f(wu, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Ue = 8, El = "[data-modal-stack]", ti = 0.94;
function es({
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
function Jn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Sn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function ku(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${ti})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${At}ms ${Rn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, At + 60));
    });
  });
}
function ts(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - ti, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * ti, height: i.height * ti };
  e.style.transition = `transform ${At}ms ${Rn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = nl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, At + 60);
}
function Bi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Kt(t) && t !== n && t.matches(El) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function qr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Kt(t) && t !== n && t.matches(El) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Ml({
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
  const g = Ht(), v = mo(
    { mode: h, accent: m, surface: p, context: "surface" },
    g
  ), b = v.mode, S = v.surface, E = v.accent, w = k(null), T = k(null), M = k(null), P = Ze(), j = W(20, 24, P), x = W(10, 12, P), _ = W(12, 14, P), O = W(14, 16, P), Y = W(20, 24, P), U = W(20, 24, P), ne = W(20, 24, P), de = W(14, 16, P), fe = W(16, 20, P), le = W(36, 44, P), $ = -(le - Math.round(_ * 1.42)) / 2, I = -(le - Math.round(O * 1.42)) / 2, F = -(le - de) / 2, ue = -(le - fe) / 2, C = W(10, 12, P), X = W(12, 14, P), me = W(8, 10, P), Me = W(4, 6, P), N = { padding: `${x}px ${j}px` }, G = { fontSize: _ }, V = { padding: `${U}px ${Y}px 16px ${Y}px` }, q = { fontSize: O }, D = { padding: `0 ${Y}px 16px` }, be = { padding: `${ne}px ${Y}px` }, se = { fontSize: C, padding: `${Me}px ${me}px` }, [Ae, Ee] = te(!1), Pe = k(null), xe = oe((R) => {
    w.current = R, R && (Pe.current = R), Ee(R !== null);
  }, []), Te = hr(), H = Or(), z = k(H);
  z.current = H;
  const Ne = k(null), ae = k(!1), [$e, Ce] = te(null), ke = k(null), st = k(!1), Ke = k(!1), je = k(0), et = k({ w: 0, h: 0 }), Rt = k(!1), [K, Z] = te(!1), [He, Re] = te(!1), yt = k(0), bt = k(!1), [We, tt] = te(!1), It = k(a);
  It.current = a;
  const ht = k(!1), nt = k(!1), zt = () => {
    nt.current = !0, Z(!0);
  }, Nt = () => {
    nt.current = !1, Z(!1);
  };
  pe(() => {
    n || (Ce(null), Rt.current = !1, st.current = !1, Re(!1));
  }, [n]), Qe(() => {
    if (n && !ae.current) {
      const R = z.current ?? (typeof window < "u" ? window : null), ce = (R == null ? void 0 : R.document) ?? (typeof document < "u" ? document : null);
      ce && (Pe.current = null, Ne.current = Hc(ce, w.current));
    }
    ae.current = n;
  }, [n]);
  const Lt = oe((R) => {
    R.preventDefault();
    const ce = Ne.current;
    if (!ce) return;
    const ge = Pe.current;
    ge && (ge.isConnected || (Ne.current = null, _c(ce, ge)));
  }, []);
  Qe(() => {
    if (!n || Rt.current || !Ae || !w.current) return;
    Rt.current = !0;
    const R = w.current.getBoundingClientRect(), ce = z.current ?? null, ge = (ce == null ? void 0 : ce.innerWidth) ?? 0, Le = Sn(ce);
    Ce({
      left: Math.max(Ue, Math.min((ge - R.width) / 2, ge - R.width - Ue)),
      top: Math.max(Le.top + Ue, Math.min(Le.top + (Le.height - R.height) / 2, Le.bottom - R.height - Ue))
    });
  }, [n, Ae]), Qe(() => {
    if (!n || !Ae || !a || Jn() || !w.current) return;
    const R = w.current, ce = Bi(R), ge = ce[ce.length - 1];
    zt(), ge ? ui(yt, R, ge.getBoundingClientRect(), Nt) : ku(yt, R, Nt);
  }, [n, Ae]);
  const Ot = oe(() => {
    if (!c || bt.current) return;
    const R = w.current, ce = !!R && Bi(R).length > 0;
    if (!R || !a || Jn() || ce) {
      e();
      return;
    }
    bt.current = !0, tt(!0), ht.current = !0, zt(), ts(yt, R, () => {
      bt.current = !1, tt(!1), Nt(), e();
    });
  }, [a, e, c]), pt = oe(() => {
    const R = w.current;
    if (!R || ht.current || !It.current || Jn() || Bi(R).length > 0) return;
    const ce = R.ownerDocument, ge = R.cloneNode(!0);
    ge.removeAttribute("data-modal-stack"), ge.removeAttribute("data-state"), ge.removeAttribute("role"), ge.removeAttribute("data-aria-hidden"), ge.removeAttribute("tabindex"), ge.setAttribute("aria-hidden", "true"), ge.style.pointerEvents = "none", ce.body.appendChild(ge), ts({ current: 0 }, ge, () => {
      ge.isConnected && ge.remove();
    });
  }, []);
  Qe(() => () => pt(), [pt]);
  const L = k(n);
  Qe(() => {
    const R = L.current;
    L.current = n, R && !n && pt();
  }, [n, Ae, pt]), pe(() => {
    if (!n || !Ae || !a || !w.current) return;
    const R = w.current, ce = R.parentNode;
    if (!ce) return;
    let ge = 0, Le = null, Se = !1;
    const Oe = () => {
      ge = 0;
      const Be = qr(R);
      if (Be.length > 0)
        R.style.opacity = "", R.style.pointerEvents = "", Le = Be[Be.length - 1].getBoundingClientRect(), Se = !0, ge = requestAnimationFrame(Oe);
      else if (Se) {
        Se = !1, Le && !Jn() && (zt(), ui(yt, R, Le, Nt)), Le = null;
        const mt = z.current ?? null;
        mt == null || mt.setTimeout(() => {
          !R || !R.isConnected || getComputedStyle(R).opacity !== "1" && (R.style.opacity = "1", R.style.pointerEvents = "");
        }, 240);
      }
    }, qe = new MutationObserver(() => {
      !ge && qr(R).length > 0 && (ge = requestAnimationFrame(Oe));
    });
    return qe.observe(ce, { childList: !0 }), () => {
      qe.disconnect(), ge && cancelAnimationFrame(ge);
    };
  }, [n, Ae]), pe(() => {
    if (!Ae || !a || Jn() || !w.current) return;
    const R = w.current;
    let ce = Math.round(R.getBoundingClientRect().height), ge = !1;
    const Le = new ResizeObserver(() => {
      if (!R.isConnected) return;
      const Se = Math.round(R.getBoundingClientRect().height);
      if (!ge) {
        ge = !0, ce = Se;
        return;
      }
      if (Math.abs(Se - ce) < 1) return;
      if (ke.current || bt.current || qr(R).length > 0) {
        ce = Se;
        return;
      }
      if (nt.current) return;
      const Oe = ce;
      ce = Se, zt();
      const qe = R.getBoundingClientRect(), Be = Sn(z.current ?? null), mt = !st.current && !Ke.current, Jt = mt ? Be.top + (Be.height - Oe) / 2 : qe.top, Ve = mt ? Be.top + (Be.height - Se) / 2 : qe.top;
      R.style.transition = "none", R.style.height = `${Oe}px`, mt && (R.style.top = `${Jt}px`), T.current && (T.current.style.overflow = "hidden"), R.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          R.style.height === `${Oe}px` && (R.style.transition = `height ${At}ms ${Rn}${mt ? `, top ${At}ms ${Rn}` : ""}`, R.style.height = `${Se}px`, mt && (R.style.top = `${Ve}px`), window.setTimeout(() => {
            R.style.height === `${Se}px` && (R.style.transition = "", R.style.height = "", T.current && (T.current.style.overflow = ""), mt && Ce({ left: qe.left, top: Ve }), Nt());
          }, At + 60));
        });
      });
    });
    return Le.observe(R), () => Le.disconnect();
  }, [Ae]), pe(() => {
    if (!Ae || !w.current || a && !Jn()) return;
    const R = w.current, ce = new ResizeObserver(() => {
      if (!R.isConnected || ke.current || bt.current || Ke.current || qr(R).length > 0) return;
      const ge = z.current ?? null, Le = Sn(ge), Se = (ge == null ? void 0 : ge.innerWidth) ?? 0, Oe = R.getBoundingClientRect(), qe = Math.max(Le.top + Ue, Math.min(Oe.top, Le.bottom - Oe.height - Ue)), Be = Math.max(Ue, Math.min(Oe.left, Se - Oe.width - Ue));
      (Math.abs(qe - Oe.top) > 0.5 || Math.abs(Be - Oe.left) > 0.5) && Ce({ left: Be, top: qe });
    });
    return ce.observe(R), () => ce.disconnect();
  }, [Ae, a]);
  const ee = oe(() => {
    const R = w.current;
    if (!R) return null;
    const ce = R.getBoundingClientRect();
    return { left: ce.left, top: ce.top, width: ce.width, height: ce.height };
  }, []), ve = oe((R, ce) => {
    const ge = z.current ?? null, Le = (ge == null ? void 0 : ge.innerWidth) ?? 0, Se = Sn(ge), Oe = ee(), qe = Oe ? Oe.width : Math.min(Le - Ue * 2, 576), Be = Oe ? Oe.height : Math.min(Se.height - Ue * 2, 400);
    return {
      left: Math.max(Ue, Math.min(R, Le - qe - Ue)),
      top: Math.max(Se.top + Ue, Math.min(ce, Se.bottom - Be - Ue))
    };
  }, [ee]);
  pe(() => {
    if (!n) return;
    const R = z.current ?? null, ce = (R == null ? void 0 : R.visualViewport) ?? null;
    if (!R || !ce) return;
    const ge = 120;
    Ke.current = !1, et.current = { w: R.innerWidth, h: R.innerHeight };
    let Le = 0;
    const Se = () => {
      if (bt.current || ke.current) return;
      const qe = (R == null ? void 0 : R.innerHeight) ?? 0, Be = (R == null ? void 0 : R.innerWidth) ?? 0, Jt = Sn(R).height < qe - ge, Ve = qe < et.current.h - ge && Be === et.current.w;
      Jt || Ve ? (Ke.current = !0, je.current && (clearTimeout(je.current), je.current = 0)) : je.current || (je.current = (R == null ? void 0 : R.setTimeout(() => {
        Ke.current = !1, je.current = 0, Re(!1);
      }, 600)) ?? 0), Re(Ke.current), !Le && (Le = requestAnimationFrame(() => {
        var qt;
        Le = 0;
        const kn = w.current;
        if (!kn) return;
        const jt = Sn(z.current ?? null), Ct = kn.getBoundingClientRect(), Ie = ((qt = z.current) == null ? void 0 : qt.innerWidth) ?? 0, Wt = (R == null ? void 0 : R.innerHeight) ?? 0, $n = jt.height < Wt - ge || Wt < et.current.h - ge && (R == null ? void 0 : R.innerWidth) === et.current.w;
        et.current = { w: (R == null ? void 0 : R.innerWidth) ?? 0, h: Wt };
        const lt = Ct.top >= jt.top + Ue && Ct.bottom <= jt.bottom - Ue, hn = () => {
          Ce({
            left: Math.max(Ue, Math.min((Ie - Ct.width) / 2, Ie - Ct.width - Ue)),
            top: Math.max(jt.top + Ue, Math.min(jt.top + (jt.height - Ct.height) / 2, jt.bottom - Ct.height - Ue))
          });
        };
        if ($n && !Ge) {
          if (st.current) {
            lt || Ce(ve(Ct.left, Ct.top));
            return;
          }
          if (lt) return;
          hn();
          return;
        }
        if (!Ke.current) {
          if (st.current) {
            lt || Ce(ve(Ct.left, Ct.top));
            return;
          }
          lt || hn();
        }
      }));
    };
    ce.addEventListener("resize", Se), ce.addEventListener("scroll", Se);
    const Oe = () => {
      bt.current || ke.current || Le || (Le = requestAnimationFrame(() => {
        Le = 0;
        const qe = w.current;
        if (!qe) return;
        const Be = z.current ?? null, mt = Sn(Be), Jt = (Be == null ? void 0 : Be.innerWidth) ?? 0, Ve = qe.getBoundingClientRect();
        if (st.current) {
          Ce(ve(Ve.left, Ve.top));
          return;
        }
        Ce({
          left: Math.max(Ue, Math.min((Jt - Ve.width) / 2, Jt - Ve.width - Ue)),
          top: Math.max(mt.top + Ue, Math.min(mt.top + (mt.height - Ve.height) / 2, mt.bottom - Ve.height - Ue))
        });
      }));
    };
    return R.addEventListener("orientationchange", Oe), () => {
      ce.removeEventListener("resize", Se), ce.removeEventListener("scroll", Se), R.removeEventListener("orientationchange", Oe), Le && cancelAnimationFrame(Le), je.current && clearTimeout(je.current);
    };
  }, [n, ve]);
  const Fe = oe((R) => {
    if (R.target.closest("button")) return;
    st.current = !0;
    const ce = ee();
    ce && (Ce(ve(ce.left, ce.top)), ke.current = { startX: R.clientX, startY: R.clientY, posX: ce.left, posY: ce.top }, R.target.setPointerCapture(R.pointerId));
  }, [ee, ve]), dt = oe((R) => {
    const ce = ke.current;
    ce && (R.preventDefault(), Ce(ve(ce.posX + R.clientX - ce.startX, ce.posY + R.clientY - ce.startY)));
  }, [ve]), Et = oe(() => {
    ke.current = null;
  }, []), vt = ke.current !== null, Qt = oe(() => {
    st.current = !1;
    const R = z.current ?? null, ce = Sn(R), ge = (R == null ? void 0 : R.innerWidth) ?? 0, Le = w.current, Se = Le ? Le.getBoundingClientRect() : { width: 0, height: 0 };
    Ce({
      left: Math.max(Ue, Math.min((ge - Se.width) / 2, ge - Se.width - Ue)),
      top: Math.max(ce.top + Ue, Math.min(ce.top + (ce.height - Se.height) / 2, ce.bottom - Se.height - Ue))
    });
  }, []), $t = k(0), Zt = oe(() => {
    const R = Date.now();
    R - $t.current < 300 ? ($t.current = 0, Qt()) : $t.current = R;
  }, [Qt]), Ft = $e !== null, fn = Ft ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", xn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, wn = {
    ...Ft ? { left: $e.left, top: $e.top } : {},
    width: `min(100%, calc(100dvw - ${Ue * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...He ? {} : { maxHeight: `calc(100dvh - ${Ue * 2}px)` }
  }, _e = oe((R) => {
    if (R.key !== "Enter" || R.shiftKey || R.metaKey || R.ctrlKey || R.altKey) return;
    const ce = R.target, ge = M.current;
    if (!(!!ce.closest("[data-modal-close]") || !!ge && ge.contains(ce) && !!ce.closest('button, a, [role="button"]')) && ce.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ge) return;
    const Se = Array.from(ge.querySelectorAll("button[data-modal-confirm]")), Oe = Se.length > 0 ? Se : Array.from(ge.querySelectorAll("button")), qe = Oe[Oe.length - 1];
    !qe || qe.disabled || (R.preventDefault(), qe.click());
  }, []);
  return /* @__PURE__ */ f(go, { theme: v, children: /* @__PURE__ */ f(zn.Root, { open: n, onOpenChange: (R) => {
    R || Ot();
  }, children: /* @__PURE__ */ A(zn.Portal, { container: Te ?? void 0, children: [
    /* @__PURE__ */ f(
      zn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${We ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (R) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (R.preventDefault(), d && Ot());
        }
      }
    ),
    /* @__PURE__ */ A(
      zn.Content,
      {
        ref: xe,
        onCloseAutoFocus: Lt,
        onKeyDown: _e,
        onInteractOutside: (R) => {
          d || R.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": b,
        "data-accent": E,
        "data-surface": S,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${fn} ${xn}`,
        style: { touchAction: "manipulation", colorScheme: b, ...Object.keys(wn).length > 0 ? wn : {} },
        children: [
          u ? /* @__PURE__ */ A(
            "div",
            {
              style: V,
              className: `flex items-center justify-between ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                K || Fe(R);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: Zt,
              children: [
                /* @__PURE__ */ f(zn.Title, { style: q, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ f(
                  es,
                  {
                    iconSize: fe,
                    boxSize: le,
                    marginY: I,
                    marginRight: ue
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ A(
            "div",
            {
              style: N,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${vt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (R) => {
                K || Fe(R);
              },
              onPointerMove: dt,
              onPointerUp: Et,
              onClick: Zt,
              children: [
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ f("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ f(zn.Title, { style: G, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ A("button", { onClick: l, style: se, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ f(Mr, { style: { width: X, height: X } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ f(
                    es,
                    {
                      iconSize: de,
                      boxSize: le,
                      marginY: $,
                      marginRight: F
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ f("div", { ref: T, "data-testid": "modal-body", style: u ? D : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ f("div", { ref: M, style: u ? be : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ f("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function Su({ children: n }) {
  const e = Ze(), t = W(20, 24, e), r = W(8, 12, e);
  return /* @__PURE__ */ f("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Nu = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Cu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Tu = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function wr({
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
      className: `${Nu} ${n === "hero" ? Cu[e] : Tu[n]} ${t}`,
      ...i
    }
  );
}
function Fn(n = "md") {
  const e = Ge && Qs() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function Al(n = "md") {
  return n === "sm" ? En({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : En({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const Rl = dn(null);
function km() {
  const n = un(Rl);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Sm({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = te(null), [s, l] = te(!1), a = k(null), u = Ze(), c = W(16, 20, u), d = W(12, 14, u), h = Al(), p = k(i);
  p.current = i;
  const m = oe(() => {
    const T = p.current;
    T && (T.kind === "confirm" ? T.resolve(!1) : T.kind === "prompt" ? T.resolve(null) : T.resolve());
  }, []), g = oe((T) => {
    if (T.suppressKey) {
      const M = localStorage.getItem(T.suppressKey);
      if (M && Date.now() < parseInt(M, 10))
        return Promise.resolve(!0);
    }
    return new Promise((M) => {
      m(), l(!1), o({ kind: "confirm", options: T, resolve: M });
    });
  }, [m]), v = oe((T) => new Promise((M) => {
    m(), o({ kind: "prompt", options: T, resolve: M });
  }), [m]), b = oe((T) => new Promise((M) => {
    m(), o({ kind: "alert", options: T, resolve: M });
  }), [m]);
  pe(() => {
    if (i) {
      const T = setTimeout(() => {
        var M;
        return (M = a.current) == null ? void 0 : M.focus();
      }, 50);
      return () => clearTimeout(T);
    }
  }, [i]);
  const S = oe(() => {
    var T, M;
    if (i) {
      if (i.kind === "confirm") {
        const P = i.options;
        P.suppressKey && s && localStorage.setItem(P.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((M = (T = a.current) == null ? void 0 : T.value) == null ? void 0 : M.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), E = i !== null;
  pe(() => {
    if (!E) return;
    const T = (M) => {
      M.key !== "Enter" || M.shiftKey || M.metaKey || M.ctrlKey || M.altKey || (M.preventDefault(), M.stopImmediatePropagation(), !on(M) && S());
    };
    return document.addEventListener("keydown", T, !0), () => document.removeEventListener("keydown", T, !0);
  }, [E, S]);
  const w = oe(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ A(Rl.Provider, { value: { confirm: g, prompt: v, alert: b }, children: [
    n,
    E && /* @__PURE__ */ f(
      Ml,
      {
        open: !0,
        onClose: w,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ A(ot, { children: [
          i.kind !== "alert" && /* @__PURE__ */ f(wr, { variant: "ghost", onClick: w, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ f(wr, { onClick: S, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ f(
            wr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: S,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ f(wr, { "data-modal-confirm": !0, onClick: S, children: "Save" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ f("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ f(
            vl,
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
const Eu = 500, Mu = 250, Au = 5, Yt = 88, ns = 4;
function Ru(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Iu({ x: n, y: e, ms: t }) {
  const r = k(null), i = hr();
  return pe(() => {
    r.current && Ru(r.current, t);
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
        children: /* @__PURE__ */ A("svg", { ref: r, width: Yt, height: Yt, viewBox: `0 0 ${Yt} ${Yt}`, children: [
          /* @__PURE__ */ f(
            "circle",
            {
              cx: Yt / 2,
              cy: Yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: ns + 2,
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
              strokeWidth: ns,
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
function Nm() {
  return { "data-no-longpress": "true" };
}
function $u(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Cm({
  children: n,
  showRing: e = !0,
  longPressMs: t = Eu,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = te(null), a = uo(), u = k(null), c = k(null), d = k({ x: 0, y: 0, target: null }), h = k(!1), p = Math.min(Mu, t * 0.5), m = k(i);
  m.current = i;
  const g = k(o);
  return g.current = o, pe(() => {
    if (!Ge || !a) return;
    const v = (w) => {
      if (!Gi(w.pointerType) || w.button !== 0) return;
      const T = w.target;
      if (!T.closest(r) || (m.current ? !m.current(T) : $u(T))) return;
      const M = w.clientX, P = w.clientY;
      d.current = { x: M, y: P, target: w.target }, h.current = !0, e && (c.current = setTimeout(() => l({ x: M, y: P }), p)), u.current = setTimeout(() => {
        if (!h.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const j = d.current.target;
        if (!j) return;
        const x = g.current;
        if (x) {
          x(j, M, P);
          return;
        }
        const _ = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: M,
          clientY: P,
          button: 2,
          view: window
        });
        j.dispatchEvent(_);
      }, t);
    }, b = (w) => {
      if (!h.current || u.current === null) return;
      const T = w.clientX - d.current.x, M = w.clientY - d.current.y;
      Math.sqrt(T * T + M * M) > Au && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    }, S = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null);
    }, E = (w) => {
      Gi(w.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), h.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", v), a.addEventListener("pointermove", b), a.addEventListener("pointerup", S), a.addEventListener("pointercancel", S), a.addEventListener("pointerleave", E), () => {
      a.removeEventListener("pointerdown", v), a.removeEventListener("pointermove", b), a.removeEventListener("pointerup", S), a == null || a.removeEventListener("pointercancel", S), a == null || a.removeEventListener("pointerleave", E), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, p, r]), /* @__PURE__ */ A(ot, { children: [
    n,
    e && s && /* @__PURE__ */ f(Iu, { x: s.x, y: s.y, ms: t - p })
  ] });
}
function Tm() {
  const n = qc();
  return Wc ? n === null || Gi(n) : !1;
}
const Du = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Pu = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, zu = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Em({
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
        ...e ? zu : n ? Pu : Du,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const ar = 1900, cr = 2100;
function fi(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Nn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Nr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > fi(t, r) ? null : { year: t, month: r, day: i };
}
function Il(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < ar && (i = ar, o = 0), i > cr && (i = cr, o = 11), { year: i, month: o };
}
function Yn(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < ar || r.year > cr ? null : r;
}
function rs(n, e) {
  const t = Il(n.year, n.month, e);
  if (t.year < ar || t.year > cr) return null;
  const r = Math.min(n.day, fi(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Lu(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Ou(n, e, t = {}) {
  const r = Nr(n);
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
      i = rs(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = rs(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Nn(i.year, i.month, i.day) : n;
}
const Fu = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function $l(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Fu);
}
function Bu(n, e) {
  const t = Nr(n);
  return t ? $l(t.year, t.month, t.day, e) : n;
}
function xr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Hu(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function _u(n, e, t, r = {}) {
  const i = $l(n, e, t, r.locale);
  return r.today ? `${i}, ${Hu(r.locale)}` : i;
}
const Ku = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ju = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Mm({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Ht(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const K = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(K.getTime()) ? a : K;
  })(), c = Nn(a.getFullYear(), a.getMonth(), a.getDate()), [d, h] = te(u.getFullYear()), [p, m] = te(u.getMonth()), [g, v] = te("days"), [b, S] = te(null), [E, w] = te(() => Nn(u.getFullYear(), u.getMonth(), u.getDate())), T = k(/* @__PURE__ */ new Map()), M = k(/* @__PURE__ */ new Map()), P = k(/* @__PURE__ */ new Map()), j = k(null), x = k(null), _ = k(null), O = Ye(() => new Set(n), [n]), Y = (K) => {
    O.has(K) ? e(n.filter((Z) => Z !== K)) : e([...n, K]);
  }, U = (K) => {
    const Z = n.indexOf(K);
    _.current = { index: Math.max(Z, 0), removedKey: K }, Y(K);
  }, ne = Ye(() => {
    const K = fi(d, p), Z = new Date(d, p, 1).getDay(), He = [];
    for (let Re = 0; Re < Z; Re++) He.push({ key: `pad-${Re}`, day: 0, empty: !0 });
    for (let Re = 1; Re <= K; Re++) He.push({ key: Nn(d, p, Re), day: Re, empty: !1 });
    return He;
  }, [d, p]), de = `${d}-${String(p + 1).padStart(2, "0")}-`, fe = (K) => K.startsWith(de), le = n.find(fe), $ = fe(E) ? E : fe(c) ? c : le ?? Nn(d, p, 1), I = (K) => {
    const Z = T.current.get(K);
    return Z ? (Z.focus(), !0) : !1;
  };
  pe(() => {
    if (g !== "days") return;
    const K = j.current;
    if (!K) return;
    const Z = T.current.get(K);
    Z && (j.current = null, Z.focus());
  }, [g, d, p, ne]), pe(() => {
    if (g !== "months") return;
    const K = x.current;
    if (K == null) return;
    const Z = M.current.get(K);
    Z && (x.current = null, Z.focus());
  }, [g, d, p]), pe(() => {
    const K = _.current;
    if (!K || n.includes(K.removedKey)) return;
    _.current = null;
    const Z = n[Math.min(K.index, n.length - 1)], He = Z != null ? P.current.get(Z) : void 0;
    if (He) {
      He.focus();
      return;
    }
    if (g === "days") {
      const Re = fe(K.removedKey) ? K.removedKey : $;
      Re !== E && w(Re);
      const yt = T.current.get(Re);
      yt && yt.focus();
    } else {
      const Re = M.current.get(p);
      Re && Re.focus();
    }
  }, [n, g, d, p, E, $]);
  const F = (K) => h((Z) => Math.max(ar, Math.min(cr, Z + K))), ue = (K) => {
    const Z = Il(d, p, K);
    if (Z.year === d && Z.month === p) return;
    const He = Nr($), Re = Math.min((He == null ? void 0 : He.day) ?? 1, fi(Z.year, Z.month));
    h(Z.year), m(Z.month), w(Nn(Z.year, Z.month, Re));
  }, C = () => {
    if (b === null) return;
    const K = parseInt(b, 10);
    !isNaN(K) && K >= ar && K <= cr && h(K), S(null);
  }, X = () => {
    x.current = p, v("months");
  }, me = (K) => {
    m(K), v("days");
    const Z = `${d}-${String(K + 1).padStart(2, "0")}-`;
    let Re = n.find((yt) => yt.startsWith(Z)) ?? (d === a.getFullYear() && K === a.getMonth() ? c : Nn(d, K, 1));
    Nr(Re) || (Re = Nn(d, K, 1)), w(Re), j.current = Re;
  }, Me = () => {
    h(a.getFullYear()), m(a.getMonth()), v("days"), w(c), j.current = c;
  }, N = (K) => {
    const Z = Nr(K);
    Z && (w(K), Z.year !== d || Z.month !== p ? (j.current = K, h(Z.year), m(Z.month)) : I(K));
  }, G = (K, Z) => {
    if (K.altKey || K.ctrlKey || K.metaKey || !Lu(K.key)) return;
    K.preventDefault();
    const He = Ou(Z, K.key, { shiftKey: K.shiftKey });
    He !== Z && N(He);
  }, V = (K) => n.some((Z) => Z.startsWith(`${d}-${String(K + 1).padStart(2, "0")}`)), q = Ze(), D = W(4, 8, q), be = W(16, 20, q), se = W(10, 11, q), Ae = W(6, 8, q), Ee = W(12, 14, q), Pe = W(6, 10, q), xe = W(12, 14, q), Te = W(8, 12, q), H = W(10, 12, q), z = W(6, 10, q), Ne = W(2, 6, q), ae = W(64, 80, q), $e = { padding: D }, Ce = { width: be, height: be }, ke = { fontSize: se, paddingTop: Ae, paddingBottom: Ae }, st = { fontSize: Ee, paddingTop: Pe, paddingBottom: Pe }, Ke = { fontSize: xe, paddingTop: Te, paddingBottom: Te }, je = { fontSize: H, padding: `${Ne}px ${z}px` }, et = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Rt = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ A("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ A("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? F(-1) : ue(-1),
          style: $e,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ f(qs, { style: Ce })
        }
      ),
      g === "days" ? /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: X,
          "aria-label": `${xr(d, p)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: xr(d, p)
        }
      ) : /* @__PURE__ */ f(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: b ?? String(d),
          onChange: (K) => S(K.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (K) => K.target.select(),
          onBlur: C,
          onKeyDown: (K) => {
            K.key === "Enter" && (K.preventDefault(), C()), K.key === "Escape" && S(null);
          },
          style: { width: ae },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? F(1) : ue(1),
          style: $e,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ f(si, { style: Ce })
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: xr(d, p) }),
    g === "months" ? /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ f("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: ju.map((K, Z) => /* @__PURE__ */ A(
        "button",
        {
          ref: (He) => {
            He ? M.current.set(Z, He) : M.current.delete(Z);
          },
          type: "button",
          onClick: () => me(Z),
          "aria-label": xr(d, Z),
          "aria-current": Z === p ? "true" : void 0,
          style: Ke,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${Z === p ? et : Rt}`,
          children: [
            K,
            V(Z) && /* @__PURE__ */ f("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${Z === p ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        K
      )) }),
      /* @__PURE__ */ f("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          onClick: Me,
          style: { paddingTop: Pe, paddingBottom: Pe, fontSize: Ee },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ A(
      "div",
      {
        role: "group",
        "aria-label": xr(d, p),
        className: "grid grid-cols-7 text-center",
        children: [
          Ku.map((K) => /* @__PURE__ */ f("div", { "aria-hidden": "true", style: ke, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: K }, K)),
          ne.map((K) => K.empty ? /* @__PURE__ */ f("div", {}, K.key) : /* @__PURE__ */ f(
            "button",
            {
              ref: (Z) => {
                Z ? T.current.set(K.key, Z) : T.current.delete(K.key);
              },
              type: "button",
              onClick: () => Y(K.key),
              onFocus: () => w(K.key),
              onKeyDown: (Z) => G(Z, K.key),
              tabIndex: K.key === $ ? 0 : -1,
              "aria-pressed": O.has(K.key),
              "aria-current": K.key === c ? "date" : void 0,
              "aria-label": _u(d, p, K.day, { today: K.key === c }),
              style: st,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${O.has(K.key) ? et : Rt}`,
              children: K.day
            },
            K.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ A("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ A("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ f("div", { className: "flex flex-wrap gap-1", children: n.map((K) => {
        const Z = /* @__PURE__ */ new Date(K + "T00:00:00"), He = Z.getFullYear() === a.getFullYear() ? Z.toLocaleString("default", { month: "short", day: "numeric" }) : Z.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (Re) => {
              Re ? P.current.set(K, Re) : P.current.delete(K);
            },
            type: "button",
            onClick: () => U(K),
            "aria-label": `Remove ${He} — ${Bu(K)}`,
            style: je,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              He,
              /* @__PURE__ */ f("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          K
        );
      }) })
    ] })
  ] });
}
function Am({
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
  const p = (w) => e instanceof Set ? e.has(w) : e.includes(w), m = Ze(), g = W(12, 16, m), v = W(8, 12, m), b = W(12, 14, m), S = W(16, 20, m), E = r != null || i != null;
  return /* @__PURE__ */ A("div", { className: h, ...d ? { "data-theme": d } : {}, children: [
    E && /* @__PURE__ */ A("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ f("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ f("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ A(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const T = p(w.id), M = /* @__PURE__ */ f(yo, { checked: T, size: S });
            return /* @__PURE__ */ A(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(w.id),
                "aria-pressed": T,
                className: `ui-checklist-item ${T ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: b },
                ...w.dataProps,
                children: [
                  c === "leading" && M,
                  w.leading != null && /* @__PURE__ */ f("span", { className: "ui-checklist-leading", children: w.leading }),
                  /* @__PURE__ */ f("span", { className: "ui-checklist-label", children: w.label }),
                  w.secondary != null && /* @__PURE__ */ f("span", { className: "ui-checklist-secondary", children: w.secondary }),
                  c === "trailing" && /* @__PURE__ */ f("span", { className: "ml-auto flex shrink-0", children: M })
                ]
              },
              w.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ f("div", { className: "ui-checklist-empty", children: l })
        ]
      }
    )
  ] });
}
function Rm({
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
  const h = Ze(), p = a ? 10 : W(12, 16, h), m = a ? 6 : W(8, 12, h), g = a ? 12 : W(12, 14, h), v = a ? 14 : W(16, 20, h), b = sr(), S = sr(), E = o ?? (r != null ? S : void 0);
  return /* @__PURE__ */ A("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ f("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ f("span", { id: S, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ A(
      "div",
      {
        role: "radiogroup",
        "aria-label": E ? void 0 : i,
        "aria-labelledby": E,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const T = e === w.id;
            return /* @__PURE__ */ A(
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
                      name: b,
                      value: String(w.id),
                      checked: T,
                      disabled: u,
                      onChange: () => t(w.id)
                    }
                  ),
                  /* @__PURE__ */ f("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: T && /* @__PURE__ */ f("span", { className: "ui-radio-dot" }) }),
                  w.leading != null && /* @__PURE__ */ f("span", { className: "ui-checklist-leading", children: w.leading }),
                  /* @__PURE__ */ f("span", { className: "ui-checklist-label", children: w.label }),
                  w.secondary != null && /* @__PURE__ */ f("span", { className: "ui-checklist-secondary", children: w.secondary })
                ]
              },
              w.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ f("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const Im = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Or(), { refs: l, floatingStyles: a } = dc({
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
          var S;
          if (i !== "visible") return {};
          const c = (S = u.elements.floating.ownerDocument) == null ? void 0 : S.defaultView;
          if (!c) return {};
          const d = u.rects.reference, h = Math.max(d.x, 0), p = Math.max(d.y, 0), m = Math.min(d.x + d.width, c.innerWidth), g = Math.min(d.y + d.height, c.innerHeight);
          if (m <= h || g <= p) return {};
          const v = r === "left" ? m - (d.x + d.width) : r === "right" ? h - d.x : 0, b = r === "top" ? p - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: u.x + v, y: u.y + b };
        }
      },
      Us(o),
      Gs({ padding: 8 }),
      Xs({ padding: 8 }),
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
    whileElementsMounted: fc
  });
  return Qe(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ A(ot, { children: [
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
}, Wu = 100;
let er = null;
function qu(n) {
  er && er !== n && er(), er = n;
}
function is(n) {
  er === n && (er = null);
}
function Vu(n, e) {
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
  const t = Ht(), r = Ze(), i = W(10, 12, r), o = W(6, 6, r), s = W(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = hr(), u = Or(), c = sr(), [d, h] = te(!1), [p, m] = te({ x: 0, y: 0 }), [g, v] = te(!1), b = k(null), S = k(null), E = k(null), w = k(!1), T = k(!1);
  pe(() => {
    v(!0);
  }, []);
  const M = () => {
    if (!b.current) return;
    const fe = b.current.getBoundingClientRect();
    m({ x: fe.left + fe.width / 2, y: fe.top });
  }, P = () => {
    E.current && (clearTimeout(E.current), E.current = null);
  }, j = k(null);
  j.current || (j.current = () => {
    P(), w.current = !1, T.current = !1, h(!1), is(j.current);
  });
  const x = j.current, _ = () => {
    P(), M(), h(!0), qu(x);
  }, O = () => {
    P(), E.current = setTimeout(() => {
      E.current = null, !w.current && !T.current && x();
    }, Wu);
  };
  pe(() => () => {
    E.current && clearTimeout(E.current), is(x);
  }, [x]), pe(() => (d && u && (M(), u.addEventListener("scroll", M, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", M, !0)), [d]), pe(() => {
    var $;
    if (!d) return;
    const fe = (($ = b.current) == null ? void 0 : $.ownerDocument) ?? document, le = (I) => {
      var ue, C;
      const F = I.target;
      F && ((ue = b.current) != null && ue.contains(F) || (C = S.current) != null && C.contains(F) || x());
    };
    return fe.addEventListener("pointerdown", le, !0), () => fe.removeEventListener("pointerdown", le, !0);
  }, [d, x]);
  const Y = Vu(e, n), U = it.isValidElement(e) ? e.props : null, ne = n && Object.keys(Y).length === 0 && !(U != null && U["aria-describedby"]) ? { "aria-describedby": c } : {}, de = it.isValidElement(e) ? it.cloneElement(e, { ...Y, ...ne }) : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ref: b,
      className: "inline-flex",
      onMouseEnter: () => {
        w.current = !0, _();
      },
      onMouseLeave: () => {
        w.current = !1, T.current = !1, O();
      },
      onFocusCapture: (fe) => {
        fe.target !== fe.currentTarget && (T.current = !0, _());
      },
      onBlurCapture: (fe) => {
        fe.relatedTarget && fe.currentTarget.contains(fe.relatedTarget) || (T.current = !1, O());
      },
      onKeyDown: (fe) => {
        fe.key !== "Escape" || fe.defaultPrevented || x();
      },
      children: [
        de,
        g && Ni(
          /* @__PURE__ */ A(
            "div",
            {
              ref: S,
              id: c,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...l, left: p.x, top: p.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((fe, le) => /* @__PURE__ */ f("div", { className: le > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: fe }, le)),
                /* @__PURE__ */ f("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, Ju = 250;
function Yu(n, e, t) {
  const [r, i] = it.useState(null), [o, s] = it.useState(!1), l = it.useRef(null), a = it.useRef(t);
  a.current = t;
  const u = it.useCallback(() => {
    var h;
    const d = (h = e.current) == null ? void 0 : h[a.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  it.useLayoutEffect(() => {
    u();
  }, [t, u]), it.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const h = () => {
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), Ju), u();
    }, p = new ResizeObserver(h);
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
function Ai() {
  const n = Ze(), e = Ge, t = e ? W(28, 40, n) : 28, r = e ? W(28, 40, n) : 28, i = e ? W(10, 14, n) : 10, o = e ? W(10, 14, n) : 10, s = e ? W(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const $m = Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Uu = Ge ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Vr = Ge ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Gu = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Dm = Ge ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Pm = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", zm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Xu = Ge ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Lm = Ge ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Dl = Ge ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Qu = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Zu = Ge ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Jr = ({ onClick: n, disabled: e, title: t, className: r = Uu, children: i }) => {
  const o = Ai();
  return /* @__PURE__ */ f(Gn, { content: t, children: /* @__PURE__ */ f("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Yr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Om = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: h }) => {
  const p = Ht(), m = a ?? Zc(p), g = a === "blue" || a === "emerald" ? a : (p == null ? void 0 : p.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, b = Ai(), S = Ze(), E = s && !Ge ? 24 : b.control.height, w = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), T = Ge ? w : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, M = (O) => i ? i(O) : n === O, P = it.useRef(null), j = it.useRef([]), x = Math.max(0, e.findIndex((O) => M(O.v))), _ = Yu(P, j, x);
  return l === "track" ? /* @__PURE__ */ A(
    "div",
    {
      ref: P,
      role: u ? "tablist" : "group",
      "aria-label": h,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Ge ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Yr.wrap}`,
      children: [
        _.style && /* @__PURE__ */ f(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Yr.pill} ${_.motionClass}`,
            style: { ..._.style, top: 2, bottom: 2 }
          }
        ),
        e.map((O, Y) => {
          const U = M(O.v), ne = c && !!O.icon;
          return /* @__PURE__ */ f(
            "button",
            {
              ref: (de) => {
                j.current[Y] = de;
              },
              ...O.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(O.v),
              title: O.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? U : void 0,
              "aria-pressed": u ? void 0 : U,
              "aria-label": O.ariaLabel ?? (O.l ? void 0 : O.title),
              style: T,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${ne ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${U ? Yr.active : Yr.idle}`,
              children: /* @__PURE__ */ f(
                xl,
                {
                  icon: O.icon,
                  collapse: ne,
                  iconWithLabel: d,
                  active: U,
                  gap: W(6, 8, S),
                  children: O.l
                }
              )
            },
            O.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ A("div", { ref: P, ...v, className: `relative ${Qu} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      _.style && /* @__PURE__ */ f(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${_.motionClass}`,
          style: { ..._.style, top: 0, bottom: 0 }
        }
      ),
      e.map((O, Y) => {
        const U = M(O.v);
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (ne) => {
              j.current[Y] = ne;
            },
            ...O.dataProps,
            disabled: r,
            onClick: () => t(O.v),
            title: O.title,
            style: { ...b.control, height: E },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${U ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${O.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              O.icon,
              O.l
            ]
          },
          O.v
        );
      })
    ] })
  );
}, Fm = ({ children: n }) => /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ f("span", { className: Ge ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ f("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), ed = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", td = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Bm = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ A("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ f("span", { className: t ? ed : td, children: n }),
  e
] }), Hm = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ f("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), _m = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ A("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ f(Jr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Vr, children: /* @__PURE__ */ f(Vs, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f(Jr, { onClick: () => r(1), disabled: n, title: "Move down", className: Vr, children: /* @__PURE__ */ f(Js, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f(Jr, { onClick: e, disabled: n, title: "Duplicate", className: Vr, children: /* @__PURE__ */ f(Ws, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ f("div", { className: Dl }),
    /* @__PURE__ */ f(Jr, { onClick: t, disabled: n, title: "Delete", className: `${Vr} ${Gu}`, children: /* @__PURE__ */ f(oi, { className: "w-2.5 h-2.5" }) })
  ] })
);
var ss = Object.defineProperty, nd = (n, e) => {
  let t = {};
  for (var r in n) ss(t, r, {
    get: n[r],
    enumerable: !0
  });
  return ss(t, Symbol.toStringTag, { value: "Module" }), t;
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
function Pl(n, e, t) {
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
      return a && a < s.length && a < l.length && Ol(s.charCodeAt(a - 1)) && Ll(s.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = Pl(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function zl(n, e, t, r) {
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
      return d && h && d < u.length && Ol(u.charCodeAt(d - 1)) && Ll(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = zl(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function Ll(n) {
  return n >= 56320 && n < 57344;
}
function Ol(n) {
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
    return Pl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return zl(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Ur(0, e);
    if (e == this.size)
      return Ur(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Ur(t + 1, o) : Ur(t, r);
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
const Hi = { index: 0, offset: 0 };
function Ur(n, e) {
  return Hi.index = n, Hi.offset = e, Hi;
}
function hi(n, e) {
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
      if (!hi(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !hi(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let at = class Zi {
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
    return this == e || this.type == e.type && hi(this.attrs, e.attrs);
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
      return Zi.none;
    if (e instanceof Zi)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
at.none = [];
class Rr extends Error {
}
class ye {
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
    let r = Bl(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new ye(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new ye(Fl(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return ye.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new ye(Q.fromJSON(e, t.content), r, i);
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
    return new ye(e, r, i);
  }
}
ye.empty = new ye(Q.empty, 0, 0);
function Fl(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: l } = n.findIndex(t);
  if (i == e || o.isText) {
    if (l != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(Fl(o.content, e - i - 1, t - i - 1)));
}
function Bl(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), a = n.maybeChild(s);
  if (l == e || a.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = Bl(a.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(s, a.copy(u));
}
function rd(n, e, t) {
  if (t.openStart > n.depth)
    throw new Rr("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Rr("Inconsistent open depths");
  return Hl(n, e, t, 0);
}
function Hl(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = Hl(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, l = s.content;
      return Hn(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = id(t, n);
      return Hn(o, Kl(n, s, l, e, r));
    }
  else return Hn(o, pi(n, e, r));
}
function _l(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Rr("Cannot join " + e.type.name + " onto " + n.type.name);
}
function eo(n, e, t) {
  let r = n.node(t);
  return _l(r, e.node(t)), r;
}
function Bn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Cr(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (Bn(n.nodeAfter, r), o++));
  for (let l = o; l < s; l++)
    Bn(i.child(l), r);
  e && e.depth == t && e.textOffset && Bn(e.nodeBefore, r);
}
function Hn(n, e) {
  if (!n.type.validContent(e))
    throw new Rr("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Kl(n, e, t, r, i) {
  let o = n.depth > i && eo(n, e, i + 1), s = r.depth > i && eo(t, r, i + 1), l = [];
  return Cr(null, n, i, l), o && s && e.index(i) == t.index(i) ? (_l(o, s), Bn(Hn(o, Kl(n, e, t, r, i + 1)), l)) : (o && Bn(Hn(o, pi(n, e, i + 1)), l), Cr(e, t, i, l), s && Bn(Hn(s, pi(t, r, i + 1)), l)), Cr(r, null, i, l), new Q(l);
}
function pi(n, e, t) {
  let r = [];
  if (Cr(null, n, t, r), n.depth > t) {
    let i = eo(n, e, t + 1);
    Bn(Hn(i, pi(n, e, t + 1)), r);
  }
  return Cr(e, null, t, r), new Q(r);
}
function id(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(Q.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class Ir {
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
        return new mi(this, e, r);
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
    return new Ir(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = ls.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      ls.set(e, r = new od());
    let i = r.elts[r.i] = Ir.resolve(e, t);
    return r.i = (r.i + 1) % sd, i;
  }
}
class od {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const sd = 12, ls = /* @__PURE__ */ new WeakMap();
class mi {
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
const ld = /* @__PURE__ */ Object.create(null);
let rr = class to {
  /**
  @internal
  */
  constructor(e, t, r, i = at.none) {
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
    return this.type == e && hi(this.attrs, t || e.defaultAttrs || ld) && at.sameSet(this.marks, r || at.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new to(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new to(this.type, this.attrs, this.content, e);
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
      return ye.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
    return new ye(u, i.depth - s, o.depth - s);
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
    return rd(this.resolve(e), this.resolve(t), r);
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
    return Ir.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Ir.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), jl(this.marks, e);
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
    this.type.checkContent(this.content), as(this.type.attrs, this.attrs, "node", this.type.name);
    let e = at.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      as(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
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
    let i = Q.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
rr.prototype.text = void 0;
class gi extends rr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : jl(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new gi(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new gi(this.type, this.attrs, e, this.marks);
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
function jl(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function as(n, e, t, r) {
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
    let r = new ad(e, t);
    if (r.next == null)
      return _n.empty;
    let i = Wl(r);
    r.next && r.err("Unexpected trailing text");
    let o = md(pd(i));
    return gd(o, r), o;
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
_n.empty = new _n(!0);
class ad {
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
function Wl(n) {
  let e = [];
  do
    e.push(cd(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function cd(n) {
  let e = [];
  do
    e.push(ud(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function ud(n) {
  let e = hd(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = dd(n, e);
    else
      break;
  return e;
}
function cs(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function dd(n, e) {
  let t = cs(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = cs(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function fd(n, e) {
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
function hd(n) {
  if (n.eat("(")) {
    let e = Wl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = fd(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function pd(n) {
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
function ql(n, e) {
  return e - n;
}
function us(n, e) {
  let t = [];
  return r(e), t.sort(ql);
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
function md(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(us(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        us(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new _n(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(ql);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function gd(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: u } = i.next[l];
      s.push(a.name), o && !(a.isText || a.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Vl(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Jl(n, e) {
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
function Yl(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new bd(n, r, e[r]);
  return t;
}
class yi {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Yl(e, r.attrs), this.defaultAttrs = Vl(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Jl(this.attrs, e);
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
    return new rr(this, this.computeAttrs(e), Q.from(t), at.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = Q.from(t), this.checkContent(t), new rr(this, this.computeAttrs(e), t, at.setFrom(r));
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
    e.forEach((o, s) => r[o] = new yi(o, t, s));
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
function yd(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class bd {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? yd(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Ri {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Yl(e, i.attrs), this.excluded = null;
    let o = Vl(this.attrs);
    this.instance = o ? new at(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new at(this, Jl(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Ri(o, i++, t, s)), r;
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
class vd {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = Mt.from(e.nodes), t.marks = Mt.from(e.marks || {}), this.nodes = yi.compile(this.spec.nodes, this), this.marks = Ri.compile(this.spec.marks, this);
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
      o.markSet = l == "_" ? null : l ? ds(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : ds(this, s.split(" "));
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
    else if (e instanceof yi) {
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
    return new gi(r, r.defaultAttrs, e, at.setFrom(t));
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
function ds(n, e) {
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
function xd(n) {
  return n.tag != null;
}
function wd(n) {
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
      if (xd(i))
        this.tags.push(i);
      else if (wd(i)) {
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
    let r = new hs(this, t, !1);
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
    let r = new hs(this, t, !0);
    return r.addAll(e, at.none, t.from, t.to), ye.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Nd(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
        r(s = ps(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = ps(s)), s.node || s.ignore || s.mark || (s.node = i);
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
const Ul = {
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
}, kd = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Gl = { ol: !0, ul: !0 }, $r = 1, no = 2, Tr = 4;
function fs(n, e, t) {
  return e != null ? (e ? $r : 0) | (e === "full" ? no : 0) : n && n.whitespace == "pre" ? $r | no : t & ~Tr;
}
class Gr {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = at.none, this.match = o || (s & Tr ? null : e.contentMatch);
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
    if (!(this.options & $r)) {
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Ul.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class hs {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = fs(null, t.preserveWhitespace, 0) | (r ? Tr : 0);
    i ? o = new Gr(i.type, i.attrs, at.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Gr(null, null, at.none, !0, null, s) : o = new Gr(e.schema.topNodeType, null, at.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & no ? "full" : this.localPreserveWS || (i.options & $r) > 0, { schema: s } = this.parser;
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
    Gl.hasOwnProperty(s) && this.parser.normalizeLists && Sd(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : kd.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (Ul.hasOwnProperty(s))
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
        (o.type ? o.type.allowsMarkType(l.type) : ms(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = fs(e, o, s.options);
    s.options & Tr && s.content.length == 0 && (l |= Tr);
    let a = at.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : ms(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new Gr(e, t, a, i, null, l)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= $r);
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
function Sd(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Gl.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Nd(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function ps(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function ms(n, e) {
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
const Xl = 65535, Ql = Math.pow(2, 16);
function Cd(n, e) {
  return n + e * Ql;
}
function gs(n) {
  return n & Xl;
}
function Td(n) {
  return (n - (n & Xl)) / Ql;
}
const Zl = 1, ea = 2, ni = 4, ta = 8;
class ro {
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
    return (this.delInfo & ta) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Zl | ni)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (ea | ni)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & ni) > 0;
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
    let t = 0, r = gs(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + Td(e);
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
        let m = e == (t < 0 ? a : d) ? null : Cd(l / 3, e - a), g = e == a ? ea : e == d ? Zl : ni;
        return (t < 0 ? e != a : e != d) && (g |= ta), new ro(p, g, m);
      }
      i += c - u;
    }
    return r ? e + i : new ro(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = gs(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
class bi {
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
    return new bi(this._maps, this.mirror, e, t);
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
    let e = new bi();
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
    return r ? e : new ro(e, i, null);
  }
}
const _i = /* @__PURE__ */ Object.create(null);
class Pt {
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
    let r = _i[t.stepType];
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
    if (e in _i)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return _i[e] = t, t.prototype.jsonID = e, t;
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
      if (o instanceof Rr)
        return St.fail(o.message);
      throw o;
    }
  }
}
function Eo(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Eo(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return Q.fromArray(r);
}
class Cn extends Pt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new ye(Eo(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return St.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new nn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Cn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Cn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Cn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Cn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Pt.jsonID("addMark", Cn);
class nn extends Pt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new ye(Eo(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return St.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Cn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new nn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof nn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new nn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new nn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Pt.jsonID("removeMark", nn);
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
      return St.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return St.fromReplace(e, this.pos, this.pos + 1, new ye(Q.from(r), 0, t.isLeaf ? 0 : 1));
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
      return St.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return St.fromReplace(e, this.pos, this.pos + 1, new ye(Q.from(r), 0, t.isLeaf ? 0 : 1));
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
class kt extends Pt {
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
    return this.structure && io(e, this.from, this.to) ? St.fail("Structure replace would overwrite content") : St.fromReplace(e, this.from, this.to, this.slice);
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
      let t = this.slice.size + e.slice.size == 0 ? ye.empty : new ye(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new kt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? ye.empty : new ye(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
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
    return new kt(t.from, t.to, ye.fromJSON(e, t.slice), !!t.structure);
  }
}
kt.MAP_BIAS = 1;
Pt.jsonID("replace", kt);
class Tt extends Pt {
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
    if (this.structure && (io(e, this.from, this.gapFrom) || io(e, this.gapTo, this.to)))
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
    return new Tt(t.from, t.to, t.gapFrom, t.gapTo, ye.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Pt.jsonID("replaceAround", Tt);
function io(n, e, t) {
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
function Ed(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (a, u, c) => {
    if (!a.isInline)
      return;
    let d = a.marks;
    if (!r.isInSet(d) && c.type.allowsMarkType(r.type)) {
      let h = Math.max(u, e), p = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == h && s.mark.eq(d[g]) ? s.to = p : i.push(s = new nn(h, p, d[g])));
      l && l.to == h ? l.to = p : o.push(l = new Cn(h, p, r));
    }
  }), i.forEach((a) => n.step(a)), o.forEach((a) => n.step(a));
}
function Md(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, l) => {
    if (!s.isInline)
      return;
    o++;
    let a = null;
    if (r instanceof Ri) {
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
  }), i.forEach((s) => n.step(new nn(s.from, s.to, s.style)));
}
function Mo(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new kt(l, c, ye.empty));
    else {
      r = d;
      for (let h = 0; h < u.marks.length; h++)
        t.allowsMarkType(u.marks[h].type) || n.step(new nn(l, c, u.marks[h]));
      if (i && u.isText && t.whitespace != "pre") {
        let h, p = /\r?\n|\r/g, m;
        for (; h = p.exec(u.text); )
          m || (m = new ye(Q.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new kt(l + h.index, l + h.index + h[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(Q.empty, !0);
    n.replace(l, l, new ye(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function Ad(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function mr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Ad(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function Rd(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = Q.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, c = Q.from(r.node(m).copy(c)), d++) : a--;
  let h = Q.empty, p = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, h = Q.from(i.node(m).copy(h)), p++) : u++;
  n.step(new Tt(a, u, s, l, new ye(c.append(h), d, p), c.size - d, !0));
}
function na(n, e, t = null, r = n) {
  let i = Id(n, e), o = i && $d(r, e);
  return o ? i.map(ys).concat({ type: e, attrs: t }).concat(o.map(ys)) : null;
}
function ys(n) {
  return { type: n, attrs: null };
}
function Id(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function $d(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function Dd(n, e, t) {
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
  n.step(new Tt(i, o, i, o, new ye(r, 0, 0), t.length, !0));
}
function Pd(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && zd(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let p = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        p && !m ? u = !1 : !p && m && (u = !0);
      }
      u === !1 && ia(n, s, l, o), Mo(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), h = c.map(l + s.nodeSize, 1);
      return n.step(new Tt(d, h, d + 1, h - 1, new ye(Q.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && ra(n, s, l, o), !1;
    }
  });
}
function ra(n, e, t, r) {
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
function ia(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function zd(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Ld(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Tt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new ye(Q.from(s), 0, 0), 1, !0));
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
function Od(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = Q.empty, s = Q.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = Q.from(i.node(l).copy(o));
    let c = r && r[u];
    s = Q.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new kt(e, e, new ye(o.append(s), t, t), !0));
}
function Wn(n, e) {
  let t = n.resolve(e), r = t.index();
  return oa(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Fd(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function oa(n, e) {
  return !!(n && e && !n.isLeaf && Fd(n, e));
}
function Ii(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && oa(o, s) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Bd(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let c = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    c && !d ? r = !1 : !c && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let c = n.doc.resolve(e + t);
    ia(n, c.node(), c.before(), l);
  }
  s.inlineContent && Mo(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new kt(u, a.map(e + t, -1), ye.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    ra(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function Hd(n, e, t) {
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
function $i(n, e, t = e, r = ye.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return sa(i, o, r) ? new kt(e, t, r) : new _d(i, o, r).fit();
}
function sa(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class _d {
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
    let a = new ye(o, s, l);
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
        r ? (o = Ki(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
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
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Ki(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new ye(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Ki(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new ye(kr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new ye(kr(e, t, 1), t, r);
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
      u++, (u > 1 || a == 0 || g.content.size) && (d = v, c.push(la(g.mark(h.allowedMarks(g.marks)), u == 1 ? a : 0, u == l.childCount ? p : -1)));
    }
    let m = u == l.childCount;
    m || (p = -1), this.placed = Sr(this.placed, t, Q.from(c)), this.frontier[t].match = d, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = l; g < p; g++) {
      let b = v.lastChild;
      this.frontier.push({ type: b.type, match: b.contentMatchAt(b.childCount) }), v = b.content;
    }
    this.unplaced = m ? e == 0 ? ye.empty : new ye(kr(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new ye(kr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !ji(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = ji(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = ji(e, l, u, a, !0);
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
    t.fit.childCount && (this.placed = Sr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = Sr(this.placed, this.depth, Q.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(Q.empty, !0);
    t.childCount && (this.placed = Sr(this.placed, this.frontier.length, t));
  }
}
function kr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(kr(n.firstChild.content, e - 1, t)));
}
function Sr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Sr(n.lastChild.content, e - 1, t)));
}
function Ki(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function la(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, la(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(Q.empty, !0)))), n.copy(r);
}
function ji(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !Kd(t, o.content, s) ? l : null;
}
function Kd(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function jd(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Wd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (sa(i, o, r))
    return n.step(new kt(e, t, r));
  let s = ca(i, o);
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
    let p = u[h], m = jd(p.type);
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
        let S = i.node(v - 1), E = i.index(v - 1);
        if (S.canReplaceWith(E, E, m.type, m.marks))
          return n.replace(i.before(v), b ? o.after(v) : t, new ye(aa(r.content, 0, r.openStart, p), p, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let h = s.length - 1; h >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); h--) {
    let p = s[h];
    p < 0 || (e = i.before(p), t = o.after(p));
  }
}
function aa(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(aa(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(Q.empty, !0));
  }
  return n;
}
function qd(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = Hd(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new ye(Q.from(r), 0, 0));
}
function Vd(n, e, t) {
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
  let o = ca(r, i);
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
function ca(n, e) {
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
      return St.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return St.fromReplace(e, this.pos, this.pos + 1, new ye(Q.from(i), 0, t.isLeaf ? 0 : 1));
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
Pt.jsonID("attr", or);
class Dr extends Pt {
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
    return new Dr(this.attr, e.attrs[this.attr]);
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
    return new Dr(t.attr, t.value);
  }
}
Pt.jsonID("docAttr", Dr);
let ur = class extends Error {
};
ur = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
ur.prototype = Object.create(Error.prototype);
ur.prototype.constructor = ur;
ur.prototype.name = "TransformError";
class Jd {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new bi();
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
  replace(e, t = e, r = ye.empty) {
    let i = $i(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new ye(Q.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, ye.empty);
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
    return Wd(this, e, t, r), this;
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
    return qd(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Vd(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Rd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Bd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Dd(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Pd(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Ld(this, e, t, r, i), this;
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
    return this.step(new Dr(e, t)), this;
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
    return Od(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return Ed(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return Md(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Mo(this, e, t, r), this;
  }
}
const Wi = /* @__PURE__ */ Object.create(null);
class ft {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Yd(e.min(t), e.max(t))];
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
  replace(e, t = ye.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? ye.empty : t), l == 0 && xs(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), xs(e, r, t.isInline ? -1 : 1));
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new rn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Xn(e, e, 0, 0, 1) || new rn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Xn(e, e, e.content.size, e.childCount, -1) || new rn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = Wi[t.type];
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
    if (e in Wi)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Wi[e] = t, t.prototype.jsonID = e, t;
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
class Yd {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let bs = !1;
function vs(n) {
  !bs && !n.parent.inlineContent && (bs = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class _t extends ft {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    vs(e), vs(t), super(e, t);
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
  replace(e, t = ye.empty) {
    if (super.replace(e, t), t == ye.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof _t && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Di(this.anchor, this.head);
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
class Di {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Di(e.map(this.anchor), e.map(this.head));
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
    return new ye(Q.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ct && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Ao(this.anchor);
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
class Ao {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Di(r, r) : new Ao(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && ct.isSelectable(r) ? new ct(t) : ft.near(t);
  }
}
class rn extends ft {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = ye.empty) {
    if (t == ye.empty) {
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
    return new rn(e);
  }
  map(e) {
    return new rn(e);
  }
  eq(e) {
    return e instanceof rn;
  }
  getBookmark() {
    return Ud;
  }
}
ft.jsonID("all", rn);
const Ud = {
  map() {
    return this;
  },
  resolve(n) {
    return new rn(n);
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
function xs(n, e, t) {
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
function ws(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Xr {
  constructor(e, t, r) {
    this.name = e, this.init = ws(t.init, r), this.apply = ws(t.apply, r);
  }
}
new Xr("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Xr("selection", {
  init(n, e) {
    return n.selection || ft.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Xr("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Xr("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const ua = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function da(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const fa = (n, e, t) => {
  let r = da(n, t);
  if (!r)
    return !1;
  let i = Ro(r);
  if (!i) {
    let s = r.blockRange(), l = s && mr(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (wa(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "end") || ct.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = $i(n.doc, r.before(s), r.after(s), ye.empty);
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
}, Gd = (n, e, t) => {
  let r = da(n, t);
  if (!r)
    return !1;
  let i = Ro(r);
  return i ? ha(n, i, e) : !1;
}, Xd = (n, e, t) => {
  let r = ma(n, t);
  if (!r)
    return !1;
  let i = Io(r);
  return i ? ha(n, i, e) : !1;
};
function ha(n, e, t) {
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
  let u = $i(n.doc, o, a, ye.empty);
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
const pa = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = Ro(r);
  }
  let s = o && o.nodeBefore;
  return !s || !ct.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ct.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Ro(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function ma(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const ga = (n, e, t) => {
  let r = ma(n, t);
  if (!r)
    return !1;
  let i = Io(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (wa(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "start") || ct.isSelectable(o))) {
    let s = $i(n.doc, r.before(), r.after(), ye.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(dr(o, "start") ? ft.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : ct.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, ya = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = Io(r);
  }
  let s = o && o.nodeAfter;
  return !s || !ct.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ct.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function Io(n) {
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
const Qd = (n, e) => {
  let t = n.selection, r = t instanceof ct, i;
  if (r) {
    if (t.node.isTextblock || !Wn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Ii(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(ct.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, Zd = (n, e) => {
  let t = n.selection, r;
  if (t instanceof ct) {
    if (t.node.isTextblock || !Wn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Ii(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, ef = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && mr(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, ba = (n, e) => {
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
const tf = (n, e) => {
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
}, va = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof rn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = $o(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(_t.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, xa = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (yn(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && mr(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function nf(n) {
  return (e, t) => {
    if (e.selection instanceof ct && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !yn(e.doc, p.pos) ? !1 : (t && t(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof _t || e.selection instanceof rn) && r.deleteSelection();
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
const rf = nf(), of = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(ct.create(n.doc, i))), !0);
};
function sf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Wn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function wa(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && sf(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let p = e.pos + o.nodeSize, m = Q.empty;
      for (let b = s.length - 1; b >= 0; b--)
        m = Q.from(s[b].create(null, m));
      m = Q.from(i.copy(m));
      let g = n.tr.step(new Tt(e.pos - 1, p, e.pos, p, new ye(m, 1, 0), s.length, !0)), v = g.doc.resolve(p + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && Wn(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : ft.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), h = d && mr(d);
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
        let b = Q.empty;
        for (let E = m.length - 1; E >= 0; E--)
          b = Q.from(m[E].copy(b));
        let S = n.tr.step(new Tt(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new ye(b, m.length, 0), 0, !0));
        t(S.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function ka(n) {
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
const lf = ka(-1), af = ka(1);
function cf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && na(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function ks(n, e = null) {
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
function Do(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Do(ua, fa, pa);
Do(ua, ga, ya);
Do(ba, va, xa, rf);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function uf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return df(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function df(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new mi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new mi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = na(o, t, r, e);
  return l ? (n && ff(n, e, l, i, t), !0) : !1;
}
function ff(n, e, t, r, i) {
  let o = Q.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = Q.from(t[c].type.create(t[c].attrs, o));
  n.step(new Tt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new ye(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, h = !0; c < d; c++, h = !1)
    !h && yn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function hf(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? pf(e, t, n, o) : mf(e, t, o) : !0 : !1;
  };
}
function pf(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Tt(o - 1, s, o, s, new ye(Q.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new mi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = mr(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Wn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function mf(n, e, t) {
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
  return r.step(new Tt(d - (l ? 1 : 0), h + (a ? 1 : 0), d + 1, h - 1, new ye((l ? Q.empty : Q.from(i.copy(Q.empty))).append(a ? Q.empty : Q.from(i.copy(Q.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function gf(n) {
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
      let u = a.lastChild && a.lastChild.type == l.type, c = Q.from(u ? n.create() : null), d = new ye(Q.from(n.create(null, Q.from(l.type.create(null, c)))), u ? 3 : 1, 0), h = o.start, p = o.end;
      t(e.tr.step(new Tt(h - (u ? 3 : 1), p, h, p, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Sa(n) {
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
var yf = class Na {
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
    const e = Na.createFakeChain();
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
      state: Sa({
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
const bf = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), vf = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), xf = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: u, mapping: c } = e, d = u.resolve(c.map(a)), h = u.resolve(c.map(a + l.nodeSize)), p = d.blockRange(h);
      if (!p) return;
      const m = mr(p);
      if (l.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(p.start, g);
      }
      (m || m === 0) && e.lift(p, m);
    });
  }), !0;
}, wf = (n) => (e) => n(e), kf = () => ({ state: n, dispatch: e }) => va(n, e), Sf = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Gt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Nf = () => ({ tr: n, dispatch: e }) => {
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
function Dt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const Cf = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = Dt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Tf = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, Ef = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Ss = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Ef(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Mf = (n, e, t) => ({
  from: Ss(n, t, "left"),
  to: Ss(e, t, "right")
}), Af = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = Mf(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(Gt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Rf = () => ({ commands: n }) => n.keyboardShortcut("Enter"), If = () => ({ state: n, dispatch: e }) => tf(n, e);
function $f(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function vi(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : $f(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ca(n, e, t = {}) {
  return n.find((r) => r.type === e && vi(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Ns(n, e, t = {}) {
  return !!Ca(n, e, t);
}
function Ta(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((a) => a.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((a) => a.type === e)) return;
  if (!t) {
    const a = r.node.marks.find((u) => u.type === e);
    a && (t = a.attrs);
  }
  if (!Ca([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, l = o + r.node.nodeSize;
  for (; i > 0 && Ns([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && Ns([...n.parent.child(s).marks], e, t); )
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
const Df = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = In(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = Ta(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const h = Gt.create(s, d.from, d.to);
      t.setSelection(h);
    }
  }
  return !0;
}, Pf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Ea(n) {
  return n instanceof Gt;
}
function On(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function zf(n, e = null) {
  if (!e) return null;
  const t = tr.atStart(n), r = tr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Gt.create(n, On(0, i, o), On(n.content.size, i, o)) : Gt.create(n, On(e, i, o), On(e, i, o));
}
function Cs() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function xi() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Lf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Of = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (xi() || Cs()) && r.dom.focus(), Lf() && !xi() && !Cs() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !Ea(t.state.selection))
    return s(), !0;
  const l = zf(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Ff = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Bf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Ma = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Ma(r);
  }
  return n;
};
function Qr(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Ma(t);
}
function Aa(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function fr(n, e, t) {
  if (Aa(n)) return n;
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
      const a = new vd({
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
      if (t.slice ? ir.fromSchema(a).parseSlice(Qr(n), t.parseOptions) : ir.fromSchema(a).parse(Qr(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = ir.fromSchema(e);
    return t.slice ? o.parseSlice(Qr(n), t.parseOptions).content : o.parse(Qr(n), t.parseOptions);
  }
  return fr("", e, t);
}
function Ra(n) {
  return !("type" in n);
}
function Ia(n, e, t) {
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
const Hf = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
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
    const m = Ra(l) ? l.content : [l];
    if (m.forEach((v) => {
      v.check(), h = h ? v.isText && v.marks.length === 0 : !1, p = p ? v.isBlock : !1;
    }), c === d && p) {
      const { parent: v } = r.doc.resolve(c);
      v.isTextblock && !v.type.spec.code && !v.childCount && (c -= 1, d += 1);
    }
    let g;
    if (h)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : Aa(e) ? g = m.map((v) => {
        var b;
        return (b = v.text) !== null && b !== void 0 ? b : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, c, d);
    else {
      g = Q.from(m);
      const v = r.doc.resolve(c), b = v.node(), S = v.parentOffset === 0, E = b.isText || b.isTextblock, w = b.content.size > 0;
      S && E && w && p && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
    }
    t.updateSelection && Ia(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: c,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: c,
      text: g
    });
  }
  return !0;
};
function $a(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const _f = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = $a(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([p]) => c.includes(p))) : {};
  let h;
  if (s) {
    const p = fr(s, r.schema);
    h = u.createAndFill(d, p);
  } else h = u.createAndFill(d);
  return h ? (t && (e.insert(a.pos, h), l && Ia(e, e.steps.length - 1, -1)), !0) : !1;
}, Kf = () => ({ state: n, dispatch: e }) => Qd(n, e), jf = () => ({ state: n, dispatch: e }) => Zd(n, e), Wf = () => ({ state: n, dispatch: e }) => fa(n, e), qf = () => ({ state: n, dispatch: e }) => ga(n, e), Vf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Ii(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Jf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Ii(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Yf = () => ({ state: n, dispatch: e }) => Gd(n, e), Uf = () => ({ state: n, dispatch: e }) => Xd(n, e);
function Da() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Gf(n) {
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
      xi() || Da() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const Xf = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = Gf(n).split(/-(?!$)/), s = o.find((u) => ![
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
  const { from: r, to: i, empty: o } = n.selection, s = e ? Dt(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const h = Math.max(r, d), p = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: h,
      to: p
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => vi(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const Qf = (n, e = {}) => ({ state: t, dispatch: r }) => Po(t, Dt(n, t.schema), e) ? ef(t, r) : !1, Zf = () => ({ state: n, dispatch: e }) => xa(n, e), eh = (n) => ({ state: e, dispatch: t }) => {
  const r = Dt(n, e.schema);
  return hf(r)(e, t);
}, th = () => ({ state: n, dispatch: e }) => ba(n, e);
function Pa(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Ts(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const nh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Pa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Dt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, Ts(c.attrs, e))), s && c.marks.length && c.marks.forEach((h) => {
        s === h.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(Ts(h.attrs, e))));
      });
    });
  }), a;
}, rh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), ih = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new vc(n.doc);
    n.setSelection(t);
  }
  return !0;
}, oh = () => ({ state: n, dispatch: e }) => pa(n, e), sh = () => ({ state: n, dispatch: e }) => ya(n, e), lh = () => ({ state: n, dispatch: e }) => of(n, e), ah = () => ({ state: n, dispatch: e }) => af(n, e), ch = () => ({ state: n, dispatch: e }) => lf(n, e);
function uh(n, e, t = {}, r = {}) {
  return fr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const dh = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = uh(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const c = Ra(u) ? u.content : [u];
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
function fh(n, e) {
  const t = In(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function hh(n, e) {
  const t = new Jd(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function ph(n, e) {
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
function zo(n) {
  return (e) => ph(e.$from, n);
}
function Pr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Pr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Pr(n.parent, e, t) : null
  }) : n.config[e];
}
function mh(n) {
  return typeof n == "function";
}
function oo(n, e = void 0, ...t) {
  return mh(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function za(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function gh(n, e, t) {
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
function yh(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function bh(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function vh(n) {
  const e = bh(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function xh(n) {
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
  }), vh(r);
}
function ri(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function wh(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? In(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => vi(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const h = c.pos, p = d.pos;
    n.doc.nodesBetween(h, p, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(h, g), b = Math.min(p, g + m.nodeSize), S = b - v;
      s += S, l.push(...m.marks.map((E) => ({
        mark: E,
        from: v,
        to: b
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => vi(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function qi(n, e) {
  const { nodeExtensions: t } = za(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = oo(Pr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function La(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (La(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function kh(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Ea(r) && (i = r.$cursor), i) {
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
const Sh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = In(n, r.schema);
  if (i)
    if (s) {
      const u = fh(r, a);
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
  return kh(r, t, a);
}, Nh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Ch = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = Dt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => ks(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => ks(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Th = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = On(n, 0, r.content.size), o = lr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Eh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, Mh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Gt.atStart(r).from, l = Gt.atEnd(r).to, a = On(i, s, l), u = On(o, s, l), c = Gt.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, Ah = (n) => ({ state: e, dispatch: t }) => {
  const r = Dt(n, e.schema);
  return gf(r)(e, t);
};
function Es(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Rh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = ri(u, l.node().type.name, l.node().attrs);
  if (o instanceof lr && o.node.isBlock)
    return !l.parentOffset || !yn(s, l.pos) ? !1 : (r && (n && Es(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, h = l.depth === 0 ? void 0 : $a(l.node(-1).contentMatchAt(l.indexAfter(-1)));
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
    n && Es(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Ih = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = Dt(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var h;
      let b = Q.empty;
      const S = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let j = l.depth - S; j >= l.depth - 3; j -= 1) b = Q.from(l.node(j).copy(b));
      const E = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, w = {
        ...ri(d, l.node().type.name, l.node().attrs),
        ...e
      }, T = ((h = s.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(w)) || void 0;
      b = b.append(Q.from(s.createAndFill(null, T) || void 0));
      const M = l.before(l.depth - (S - 1));
      t.replace(M, l.after(-E), new ye(b, 4 - S, 0));
      let P = -1;
      t.doc.nodesBetween(M, t.doc.content.size, (j, x) => {
        if (P > -1) return !1;
        j.isTextblock && j.content.size === 0 && (P = x + 1);
      }), P > -1 && t.setSelection(Gt.near(t.doc.resolve(P))), t.scrollIntoView();
    }
    return !0;
  }
  const p = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, m = {
    ...ri(d, c.type.name, c.attrs),
    ...e
  }, g = {
    ...ri(d, l.node().type.name, l.node().attrs),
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
    const { selection: b, storedMarks: S } = r, { splittableMarks: E } = o.extensionManager, w = S || b.$to.parentOffset && b.$from.marks();
    if (t.split(l.pos, 2, v).scrollIntoView(), !w || !i) return !0;
    const T = w.filter((M) => E.includes(M.type.name));
    t.ensureMarks(T);
  }
  return !0;
};
function Ms(n) {
  return !n || n === "1" ? null : n;
}
function Oa(n, e) {
  return Ms(n) === Ms(e);
}
const Vi = (n, e) => {
  const t = zo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, t.pos)) || !Oa(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Ji = (n, e) => {
  const t = zo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, r)) || !Oa(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function $h(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Gt.between(r, i);
}
const Dh = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: h } = i.extensionManager, p = Dt(n, s.schema), m = Dt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: b, $to: S } = g, E = b.blockRange(S), w = v || g.$to.parentOffset && g.$from.marks();
  if (!E) return !1;
  const T = zo((U) => qi(U.type.name, d))(g), M = g.from === 0 && g.to === s.doc.content.size, P = s.doc.content.content, j = P.length === 1 ? P[0] : null, x = M && j && qi(j.type.name, d) ? {
    node: j,
    pos: 0
  } : null, _ = T ?? x, O = !!T && E.depth >= 1 && E.depth - T.depth <= 1, Y = !!x;
  if ((O || Y) && _) {
    if (_.node.type === p)
      return M && Y ? a().command(({ tr: U, dispatch: ne }) => {
        const de = $h(U);
        return de ? (U.setSelection(de), ne && ne(U), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (qi(_.node.type.name, d) && p.validContent(_.node.content)) return a().command(() => (o.setNodeMarkup(_.pos, p), !0)).command(() => Vi(o, p)).command(() => Ji(o, p)).run();
  }
  return !t || !w || !l ? a().command(() => c().wrapInList(p, r) ? !0 : u.clearNodes()).wrapInList(p, r).command(() => Vi(o, p)).command(() => Ji(o, p)).run() : a().command(() => {
    const U = c().wrapInList(p, r), ne = w.filter((de) => h.includes(de.type.name));
    return o.ensureMarks(ne), U ? !0 : u.clearNodes();
  }).wrapInList(p, r).command(() => Vi(o, p)).command(() => Ji(o, p)).run();
}, Ph = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = In(n, r.schema);
  return wh(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, zh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = Dt(n, r.schema), s = Dt(e, r.schema), l = Po(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, Lh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = Dt(n, t.schema);
  return Po(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Oh = () => ({ state: n, dispatch: e }) => {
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
}, Fh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, Bh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = In(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: h, to: p } = s;
    const m = Ta(a, l, (d = a.marks().find((g) => g.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (h = m.from, p = m.to), t.removeMark(h, p, l);
  } else c.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, Hh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, _h = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Pa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = Dt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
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
      })), s && v.marks.length && v.marks.forEach((S) => {
        if (s === S.type && (a = !0, i)) {
          const E = Math.max(b, c), w = Math.min(b + v.nodeSize, d);
          t.addMark(E, w, s.create({
            ...S.attrs,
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
}, Kh = new sn("__tiptap_decorations__"), jh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Kh, {
  type: "force",
  name: n
}), !0), Wh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Dt(n, t.schema);
  return cf(i, e)(t, r);
}, qh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = Dt(n, t.schema);
  return uf(i, e)(t, r);
};
var Vh = /* @__PURE__ */ nd({
  blur: () => bf,
  clearContent: () => vf,
  clearNodes: () => xf,
  command: () => wf,
  createParagraphNear: () => kf,
  cut: () => Sf,
  deleteCurrentNode: () => Nf,
  deleteNode: () => Cf,
  deleteRange: () => Tf,
  deleteSelection: () => Af,
  enter: () => Rf,
  exitCode: () => If,
  extendMarkRange: () => Df,
  first: () => Pf,
  focus: () => Of,
  forEach: () => Ff,
  insertContent: () => Bf,
  insertContentAt: () => Hf,
  insertDefaultBlock: () => _f,
  joinBackward: () => Wf,
  joinDown: () => jf,
  joinForward: () => qf,
  joinItemBackward: () => Vf,
  joinItemForward: () => Jf,
  joinTextblockBackward: () => Yf,
  joinTextblockForward: () => Uf,
  joinUp: () => Kf,
  keyboardShortcut: () => Xf,
  lift: () => Qf,
  liftEmptyBlock: () => Zf,
  liftListItem: () => eh,
  newlineInCode: () => th,
  resetAttributes: () => nh,
  scrollIntoView: () => rh,
  selectAll: () => ih,
  selectNodeBackward: () => oh,
  selectNodeForward: () => sh,
  selectParentNode: () => lh,
  selectTextblockEnd: () => ah,
  selectTextblockStart: () => ch,
  setContent: () => dh,
  setMark: () => Sh,
  setMeta: () => Nh,
  setNode: () => Ch,
  setNodeSelection: () => Th,
  setTextDirection: () => Eh,
  setTextSelection: () => Mh,
  sinkListItem: () => Ah,
  splitBlock: () => Rh,
  splitListItem: () => Ih,
  toggleList: () => Dh,
  toggleMark: () => Ph,
  toggleNode: () => zh,
  toggleWrap: () => Lh,
  undoInputRule: () => Oh,
  unsetAllMarks: () => Fh,
  unsetMark: () => Bh,
  unsetTextDirection: () => Hh,
  updateAttributes: () => _h,
  updateDecorations: () => jh,
  wrapIn: () => Wh,
  wrapInList: () => qh
});
typeof process < "u" && process.env.NODE_ENV;
function Jh(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Zr(n) {
  return Jh(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Fa(n, e) {
  const t = { ...n };
  return Zr(n) && Zr(e) && Object.keys(e).forEach((r) => {
    Zr(e[r]) && Zr(n[r]) ? t[r] = Fa(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Ba = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...oo(Pr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...oo(Pr(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Fa(this.options, n)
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
}, Yh = class Ha extends Ba {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ha(t);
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
}, Xt = class _a extends Ba {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new _a(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
Xt.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new sn("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = yh(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => gh(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
Xt.create({
  name: "commands",
  addCommands() {
    return { ...Vh };
  }
});
Xt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = hh(n.before, [n, ...e]);
      xh(a).forEach((c) => {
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
        if (c instanceof nn) {
          var h, p;
          const m = u.slice(d).map(c.from, -1), g = u.slice(d).map(c.to), v = u.invert().map(m, -1), b = u.invert().map(g), S = m > 0 ? (h = a.doc.nodeAt(m - 1)) === null || h === void 0 ? void 0 : h.marks.some((w) => w.eq(c.mark)) : !1, E = (p = a.doc.nodeAt(g)) === null || p === void 0 ? void 0 : p.marks.some((w) => w.eq(c.mark));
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
            partial: !!(E || S),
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
Xt.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new vn({
      key: new sn("tiptapDrop"),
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
Xt.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new vn({
      key: new sn("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Uh = new sn("focusEvents");
Xt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new vn({
      key: Uh,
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
Xt.create({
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
    return xi() || Da() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new sn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((p) => p.getMeta("composition"))) return;
        const r = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), i = n.some((p) => p.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = tr.atStart(e.doc).from, u = tr.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !La(t.doc)) return;
        const c = t.tr, d = Sa({
          state: t,
          transaction: c
        }), { commands: h } = new yf({
          editor: this.editor,
          state: d
        });
        if (h.clearNodes(), !!c.steps.length)
          return c;
      }
    })];
  }
});
Xt.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new vn({
      key: new sn("tiptapPaste"),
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
Xt.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new sn("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
Xt.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = za(this.extensions);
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
      key: new sn("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const Gh = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Xh = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Qh = /^(https?:\/\/|mailto:)/i;
function Zh(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    Xh.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function so(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const a of Array.from(e.childNodes)) l.appendChild(so(a));
    return l;
  };
  if (!Gh.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!Qh.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = Zh(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), a = e.getAttribute("rel");
    l && i.setAttribute("target", l), a && i.setAttribute("rel", a);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(so(l));
  return i;
}
function Ka(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function ep(n) {
  const e = Ka(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(so(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Km(n) {
  const e = Ka(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function jm(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function tp(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function As(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const np = { text: "#52525b" }, rp = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var h;
  const s = n.attrs.field ?? "", l = t.options, a = ((h = l.resolve) == null ? void 0 : h.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? np, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ f(
    gc,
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
}, ip = Rc.extend({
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
    return mc(rp);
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
    return ["span", pc({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), op = 240, sp = 280, lp = ({ props: n, onApi: e }) => {
  const t = Mi(), r = k(e);
  r.current = e, pe(() => {
    r.current(t);
  }, [t]);
  const i = k(null);
  pe(() => {
    var s;
    t.pointerDriven || bn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), pe(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = Fr();
  return /* @__PURE__ */ f(Br.Provider, { value: t, children: /* @__PURE__ */ f(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: sp, maxHeight: op },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ f("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ f(
        ap,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, ap = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = Tl({
    label: () => n.label,
    activate: t
  }), s = Ze(), l = { padding: `${W(8, 12, s)}px ${W(12, 16, s)}px`, fontSize: W(12, 14, s) };
  return /* @__PURE__ */ A(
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
}, Rs = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ f(lp, { props: r, onApi: (i) => {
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
      const o = Ic(i);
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
        if (l === "Enter" && on(r)) return !1;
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
}, cp = Yh.create({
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
}), ii = new sn("retainedSelectionHighlight"), up = Xt.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new vn({
        key: ii,
        state: {
          init: () => ({ held: !1, decorations: jr.empty }),
          apply(n, e) {
            const t = n.getMeta(ii), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: jr.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? jr.empty : jr.create(n.doc, [xc.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = ii.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Wm = {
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
function ja(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function dp(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = ja(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const fp = it.forwardRef(({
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
  const m = Ht(), g = (m == null ? void 0 : m.mode) ?? "dark", v = (m == null ? void 0 : m.accent) ?? "zinc", b = k(a);
  b.current = a;
  const S = k(u);
  S.current = u;
  const E = k(c);
  E.current = c;
  const w = k(d);
  w.current = d;
  const T = k(h);
  T.current = h;
  const M = k(null), P = k(null), j = k(e);
  j.current = e;
  const x = k(r);
  x.current = r;
  const _ = k(l);
  _.current = l;
  const O = k(null), Y = (I) => {
    var D;
    const F = I.getAttributes("textStyle"), ue = I.getAttributes("reportTextStyle"), { from: C, to: X, empty: me } = I.state.selection;
    let Me = !1, N = !1, G = !1;
    if (!me) {
      const be = /* @__PURE__ */ new Set(), se = /* @__PURE__ */ new Set(), Ae = /* @__PURE__ */ new Set();
      I.state.doc.nodesBetween(C, X, (Ee) => {
        if (!Ee.isText) return;
        const Pe = Ee.marks.find((Te) => Te.type.name === "textStyle");
        be.add((Pe == null ? void 0 : Pe.attrs.fontFamily) || ""), se.add((Pe == null ? void 0 : Pe.attrs.fontSize) || "");
        const xe = Ee.marks.find((Te) => Te.type.name === "reportTextStyle");
        Ae.add((xe == null ? void 0 : xe.attrs.styleId) || "");
      }), Me = be.size > 1, N = se.size > 1, G = Ae.size > 1;
    }
    const V = {
      bold: I.isActive("bold"),
      italic: I.isActive("italic"),
      underline: I.isActive("underline"),
      strike: I.isActive("strike"),
      link: I.isActive("link"),
      color: F.color || "",
      fontFamily: F.fontFamily || "",
      fontSize: F.fontSize || "",
      textStyle: ue.styleId || "",
      hasSelection: !me,
      fontFamilyMixed: Me,
      fontSizeMixed: N,
      textStyleMixed: G
    }, q = O.current;
    q && q.bold === V.bold && q.italic === V.italic && q.underline === V.underline && q.strike === V.strike && q.link === V.link && q.color === V.color && q.fontFamily === V.fontFamily && q.fontSize === V.fontSize && q.textStyle === V.textStyle && q.hasSelection === V.hasSelection && q.fontFamilyMixed === V.fontFamilyMixed && q.fontSizeMixed === V.fontSizeMixed && q.textStyleMixed === V.textStyleMixed || (O.current = V, (D = _.current) == null || D.call(_, V));
  }, U = (I) => {
    var me;
    const F = I.state.selection;
    let ue = null;
    F instanceof lr && F.node.type.name === "token" ? (ue = { key: F.node.attrs.field ?? "", pos: F.from }, M.current = F.from) : M.current != null && (M.current = I.state.tr.mapping.map(M.current));
    const C = P.current, X = C && ue && C.key === ue.key && C.pos === ue.pos;
    !C && !ue || X || (P.current = ue, (me = T.current) == null || me.call(T, ue));
  }, ne = (I) => {
    const F = ep(tp(I));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(F) ? "" : F;
  }, de = it.useMemo(() => {
    const I = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: C }) => {
        var X;
        return ((X = S.current) == null ? void 0 : X.call(S, C)) ?? [];
      },
      command: ({ editor: C, range: X, props: me }) => {
        C.chain().focus().insertContentAt(X, { type: "token", attrs: { field: me.field } }).run();
      },
      render: Rs
    }, F = ip.configure({
      resolve: b.current ?? null,
      suggestion: I,
      onTokenClick: (C, X, me) => {
        var Me;
        M.current = me, (Me = w.current) == null || Me.call(w, C, X, me);
      }
    }), ue = Xt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Ac({
            pluginKey: new sn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: C, range: X }) => ja(C, X.from) != null,
            items: ({ editor: C, query: X }) => {
              var Me;
              const me = dp(C);
              return me ? ((Me = E.current) == null ? void 0 : Me.call(E, me.chipKey, X)) ?? [] : [];
            },
            command: ({ editor: C, range: X, props: me }) => {
              C.chain().focus().insertContentAt(X, { type: "token", attrs: { field: me.field } }).run();
            },
            render: Rs
          })
        ];
      }
    });
    return [F, ue];
  }, []), fe = it.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), le = it.useMemo(
    () => fe ? { attributes: fe } : void 0,
    [fe]
  ), $ = yc({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...le ? { editorProps: le } : {},
    extensions: [
      wc,
      kc.configure({ placeholder: t }),
      Sc,
      Nc,
      Cc,
      cp,
      up,
      Tc,
      Mc,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Ec.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...de
    ],
    content: As(n || ""),
    editable: !r,
    onUpdate: ({ editor: I }) => {
      j.current(ne(I.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: I }) => {
      Y(I), U(I);
    }
  });
  return pe(() => {
    if (!$ || $.isFocused) return;
    ne($.getHTML()) !== n && (O.current = null, $.commands.setContent(As(n || ""), { emitUpdate: !1 }), Y($));
  }, [n, $]), pe(() => {
    $ && $.setEditable(!r);
  }, [r, $]), pe(() => {
    $ && (O.current = null, Y($), U($));
  }, [$]), Ks(p, () => ({
    exec: (I, F, ue) => {
      if (!$ || x.current) return;
      const C = $.chain(), X = (ue == null ? void 0 : ue.focus) === !1 ? C : C.focus();
      switch (I) {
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
          F && X.setColor(F).run();
          break;
        case "unsetColor":
          X.unsetColor().run();
          break;
        case "fontFamily":
          F && X.setFontFamily(F).run();
          break;
        case "unsetFontFamily":
          X.unsetFontFamily().run();
          break;
        case "fontSize":
          F && X.setFontSize(F).run();
          break;
        case "unsetFontSize":
          X.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          F && X.setMark("reportTextStyle", { styleId: F }).unsetFontFamily().unsetFontSize().run();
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
          F && X.extendMarkRange("link").setLink({ href: F }).run();
          break;
        case "unlink":
          X.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (I) => $ == null ? void 0 : $.commands.focus(I),
    insertToken: (I) => {
      !$ || x.current || $.chain().focus().insertContent({ type: "token", attrs: { field: I } }).run();
    },
    replaceToken: (I) => {
      if (!$ || x.current) return;
      const F = M.current;
      F != null && $.commands.command(({ tr: ue }) => {
        const C = ue.doc.nodeAt(F);
        if (!C || C.type.name !== "token") return !1;
        ue.setNodeMarkup(F, void 0, { field: I });
        const X = ue.doc.resolve(F);
        return X.nodeAfter && X.nodeAfter.type.name === "token" && ue.setSelection(new lr(X)), !0;
      });
    },
    holdSelectionHighlight: (I) => {
      !$ || $.isDestroyed || $.view.dispatch($.state.tr.setMeta(ii, { held: I }));
    }
  }), [$]), /* @__PURE__ */ f("div", { "data-mode": g, "data-accent": v, className: "contents", children: /* @__PURE__ */ f(bc, { editor: $, className: `richtext-editor ${i || ""}` }) });
});
fp.displayName = "RichTextEditor";
const hp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], pp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Is = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ f("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ f("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), mp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = te(!1), s = Ht();
  s == null || s.mode;
  const l = Ei(s);
  return /* @__PURE__ */ f(
    Hr,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ A("button", { type: "button", disabled: e, className: `${Zu} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ f("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ f("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ f(ln, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: hp.map((a) => /* @__PURE__ */ f(Zn, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ f("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, gp = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = te(!1), o = Ai(), s = Ht(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Ei(s), [u, c] = te(""), d = () => {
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
          children: /* @__PURE__ */ f(oc, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ A("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ f(
          "input",
          {
            value: u,
            onChange: (h) => c(h.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (h) => {
              if (h.key === "Enter") {
                if (h.preventDefault(), on(h)) return;
                d();
              }
            },
            style: o.input,
            className: Xu + " w-full"
          }
        ),
        /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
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
}, qm = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = te(!1), d = (E, w) => {
    var T;
    return (T = n.current) == null ? void 0 : T.exec(E, w);
  }, h = Ai(), p = Ht(), m = (p == null ? void 0 : p.mode) ?? "dark", g = Ei(p), v = (E) => !!(r != null && r[E]), b = "flex items-center gap-1 shrink-0", S = a ? /* @__PURE__ */ f("div", { className: Dl }) : null;
  return /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ A("div", { className: b, children: [
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (E) => E.preventDefault(), onClick: () => d("bold"), style: { ...h.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ f(Gn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (E) => E.preventDefault(), onClick: () => d("italic"), style: { ...h.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ f(Gn, { content: "Underline", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (E) => E.preventDefault(), onClick: () => d("underline"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(nc, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ f(Gn, { content: "Strikethrough", children: /* @__PURE__ */ f(Je, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (E) => E.preventDefault(), onClick: () => d("strikeThrough"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ f(rc, { className: "w-3 h-3" }) }) })
    ] }),
    S,
    /* @__PURE__ */ f("div", { className: b, children: /* @__PURE__ */ f(gp, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    S,
    /* @__PURE__ */ f("div", { className: b, children: /* @__PURE__ */ f(
      Hr,
      {
        open: u,
        onOpenChange: c,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ A(Je, { theme: m, disabled: e, style: h.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ f("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ f(Is, {}),
          /* @__PURE__ */ f(ln, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ f(
            "button",
            {
              onClick: () => {
                d("unsetColor"), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ f(Is, { className: "w-3.5 h-3.5" })
            }
          ),
          pp.map((E) => /* @__PURE__ */ f(
            "button",
            {
              onClick: () => {
                d("foreColor", E), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${E === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: E },
              title: E
            },
            E
          ))
        ] })
      }
    ) }),
    (o || s || l) && /* @__PURE__ */ A(ot, { children: [
      S,
      /* @__PURE__ */ A("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ f(mp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ A("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ f(Gn, { content: "Clear formatting", children: /* @__PURE__ */ f(
            Je,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (E) => E.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...h.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ f(ic, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ A(ot, { children: [
      S,
      /* @__PURE__ */ f("div", { className: b, children: i })
    ] })
  ] });
};
function Lo(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function yp(n, e, t, r, i) {
  return Lo(n + e * i, t, r);
}
const bp = 2;
function vp(n, e, t, r, i) {
  return Lo(n + Math.trunc(e / bp) * i, t, r);
}
const xp = 3;
function Vm({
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
  const [p, m] = te(null), [g, v] = te(!1), b = k(!1), S = k(null), E = k(null), w = k(null), T = Ze(), M = Al(), P = u === void 0;
  pe(() => () => {
    var $;
    return ($ = S.current) == null ? void 0 : $.call(S);
  }, []), Qe(() => {
    const $ = w.current, I = E.current;
    !P && $ && I && (I.style.color = getComputedStyle($).color);
  }, [P, u]), pe(() => {
    b.current || m(null);
  }, [n]);
  const j = n ?? r, x = p !== null ? p : n != null ? String(n) : d ? "" : String(r), _ = ($) => Lo($, e, t), O = ($) => {
    const I = yp(j, $, e, t, o);
    I !== j && (b.current && m(String(I)), i(I));
  }, Y = ($) => {
    if (l || s || $.pointerType !== "mouse" || $.button !== 0) return;
    const I = $.currentTarget, F = $.clientY, ue = j;
    let C = ue, X = !1;
    const me = (N) => {
      const G = F - N.clientY;
      if (!X) {
        if (Math.abs(G) < xp) return;
        X = !0, I.blur(), I.style.userSelect = "none";
      }
      const V = vp(ue, G, e, t, o);
      V !== C && (C = V, i(V));
    }, Me = () => {
      S.current = null, window.removeEventListener("pointermove", me), window.removeEventListener("pointerup", Me), window.removeEventListener("pointercancel", Me), I.style.userSelect = "", X && I.blur();
    };
    S.current = Me, window.addEventListener("pointermove", me), window.addEventListener("pointerup", Me), window.addEventListener("pointercancel", Me);
  }, U = ($) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": $ === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || ($ === 1 ? j >= t : j <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (I) => I.preventDefault(),
    onClick: () => O($)
  }), ne = P ? W(22, 30, T) : W(16, 22, T), de = P ? W(14, 18, T) : W(11, 15, T), fe = Math.max(0, Math.ceil((24 - (ne - 2)) / 2)), le = Math.round(W(11, 5, T));
  return /* @__PURE__ */ A(
    "span",
    {
      ref: E,
      className: `ui-number ${P ? "ui-number-box" : ""}`,
      ...h ? { "data-theme": h } : {},
      children: [
        /* @__PURE__ */ f(
          "input",
          {
            ref: w,
            type: "number",
            "aria-label": a,
            title: c,
            placeholder: d,
            value: x,
            readOnly: s,
            disabled: l,
            className: u ?? "ui-input w-20",
            style: {
              ...P ? { ...M, minHeight: W(28, 36, T) } : {},
              paddingRight: ne + 2,
              cursor: l || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              b.current = !0, v(!0);
            },
            onChange: ($) => {
              const I = $.target.value;
              m(I);
              const F = parseInt(I, 10);
              I !== "" && !Number.isNaN(F) && i(_(F));
            },
            onBlur: () => {
              if (b.current = !1, v(!1), p === null) return;
              const $ = parseInt(p, 10);
              Number.isNaN($) || i(_($)), m(null);
            },
            onKeyDown: ($) => {
              if ($.key === "Enter") {
                if (on($)) return;
                $.target.blur();
              }
              $.key === "Escape" && (m(null), $.target.blur()), !s && !l && ($.key === "ArrowUp" || $.key === "ArrowDown") && ($.preventDefault(), O($.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: Y
          }
        ),
        /* @__PURE__ */ A(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: ne,
              "--ui-number-step-hit-x": `${fe}px`,
              "--ui-number-step-overhang": `${le}px`
            },
            children: [
              /* @__PURE__ */ f("button", { ...U(1), className: "ui-number-step", children: /* @__PURE__ */ f(sc, { style: { width: de, height: de } }) }),
              /* @__PURE__ */ f("button", { ...U(-1), className: "ui-number-step", children: /* @__PURE__ */ f(ln, { style: { width: de, height: de } }) })
            ]
          }
        )
      ]
    }
  );
}
function Jm({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = Ze(), h = En({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), p = W(14, 16, d), m = { width: p, height: p }, g = W(10, 12, d);
  return /* @__PURE__ */ A("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: h, children: [
      /* @__PURE__ */ A(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ f(si, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ f(ln, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
const wp = "a[href], area[href], button, input, select, textarea, [tabindex]";
function $s(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function Wa(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function qa(n, e) {
  if (e && $s(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(wp))
      if ($s(r)) {
        r.focus();
        return;
      }
  }
}
function Oo({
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
  const d = k(null), h = k(null), [p, m] = te(null), g = (M) => {
    d.current = M, typeof o == "function" ? o(M) : o && (o.current = M);
  };
  Qe(() => {
    if (n) return;
    const M = d.current;
    if (!M || (h.current = M.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const P = new ResizeObserver(() => {
      h.current = M.getBoundingClientRect().width;
    });
    return P.observe(M), () => P.disconnect();
  }, [n]), Qe(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(h.current);
    const M = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(M);
  }, [n, e]);
  const [v, b] = te(!1), [S, E] = te(null), w = k(!1);
  Qe(() => {
    if (n) {
      w.current = !0, b(!1), E(null);
      return;
    }
    if (!w.current || e !== "auto") return;
    w.current = !1, b(!0);
    let M = 0, P = 0;
    return (() => {
      var O;
      const x = (O = d.current) == null ? void 0 : O.firstElementChild, _ = (x == null ? void 0 : x.getBoundingClientRect().width) ?? 0;
      _ > 0 ? (M = requestAnimationFrame(() => E(_)), P = window.setTimeout(() => {
        b(!1), E(null);
      }, At + 30)) : b(!1);
    })(), () => {
      cancelAnimationFrame(M), window.clearTimeout(P);
    };
  }, [n, e]);
  const T = n ? p ?? t : v ? S ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ A(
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
function kp({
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
  showClear: S = !0,
  onSubmit: E,
  onCancel: w,
  cancelOnEscape: T = !1,
  cancelOnOutside: M = !1,
  className: P = "",
  "aria-label": j
}) {
  const [x, _] = te(p), O = k(x);
  O.current = x;
  const Y = k(null), U = k(null), ne = k(null), de = Zs(), fe = Ze(), le = W(9, 13, fe), $ = oe((D) => {
    O.current !== D && (O.current = D, _(D), m == null || m(D));
  }, [m]), I = oe((D = !1) => {
    var be;
    $(!1), (be = U.current) == null || be.blur(), D && requestAnimationFrame(() => {
      var se;
      return (se = ne.current) == null ? void 0 : se.focus();
    });
  }, [$]), F = oe(() => {
    const D = U.current;
    if (!D) return;
    D.focus({ preventScroll: !0 });
    const be = D.value.length;
    D.setSelectionRange(be, be);
  }, []), ue = oe(() => {
    O.current || hc(() => $(!0)), F();
  }, [$, F]);
  pe(() => {
    p && !O.current && $(!0);
  }, [p, $]), Qe(() => {
    p && x && F();
  }, [p, x, F]), pe(() => {
    var se;
    if (!x) return;
    const D = ((se = Y.current) == null ? void 0 : se.ownerDocument) ?? document, be = (Ae) => {
      var Pe;
      const Ee = Ae.target;
      Ee && ((Pe = Y.current) != null && Pe.contains(Ee) || (M && (w == null || w()), I()));
    };
    return D.addEventListener("pointerdown", be, !0), () => D.removeEventListener("pointerdown", be, !0);
  }, [x, I, M, w]);
  const C = oe((D) => {
    var se;
    if (!x) return;
    const be = D.relatedTarget;
    be && ((se = Y.current) != null && se.contains(be)) || (M && (w == null || w()), I());
  }, [x, I, M, w]), X = oe((D) => {
    if (D.key === "Enter") {
      if (D.preventDefault(), on(D)) return;
      E == null || E(n), I(!0);
      return;
    }
    D.key === "Escape" && (D.preventDefault(), D.stopPropagation(), T ? w == null || w() : e(""), I(!0));
  }, [e, I, T, w, E, n]), me = r === void 0 ? /* @__PURE__ */ f(Er, { className: "w-3.5 h-3.5" }) : r, Me = b === void 0 ? me : b, V = 8 + (((v == null ? void 0 : v.length) || 0) + (S && n ? 1 : 0)) * (de.box + 2), q = (D) => /* @__PURE__ */ f(
    "span",
    {
      style: { width: de.icon, height: de.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: D
    }
  );
  return /* @__PURE__ */ f(
    Oo,
    {
      expanded: x,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: Y,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": x ? "true" : "false",
      className: P,
      onBlur: C,
      trigger: /* @__PURE__ */ f(
        Je,
        {
          ref: ne,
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
          onClick: ue,
          className: `${a ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${x ? "pointer-events-none" : ""}`,
          tabIndex: x ? -1 : 0,
          "aria-expanded": x,
          "aria-label": j || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ A(ot, { children: [
        Me && /* @__PURE__ */ f(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: le, width: de.icon, height: de.icon },
            children: q(Me)
          }
        ),
        /* @__PURE__ */ f(
          "input",
          {
            ref: U,
            value: n,
            onChange: (D) => e(D.target.value),
            onKeyDown: X,
            placeholder: i,
            "aria-label": j || i,
            tabIndex: x ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Me ? le + de.icon + 6 : 10, paddingRight: V },
            className: `${Fn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((D) => /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": D.label,
              title: D.label,
              tabIndex: x ? 0 : -1,
              onMouseDown: (be) => be.preventDefault(),
              onClick: () => {
                D.onClick(n, { close: () => I(!0) }), D.keepOpen || I(!0);
              },
              style: { width: de.box, height: de.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": D.key,
              children: q(D.icon)
            },
            D.key
          )),
          S && n && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: x ? 0 : -1,
              onClick: () => {
                var D;
                e(""), (D = U.current) == null || D.focus({ preventScroll: !0 });
              },
              style: { width: de.box, height: de.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ f(jn, { size: de.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Ym({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ f(Si, { className: "w-3.5 h-3.5" }),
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
    kp,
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
function Sp(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function Np(n, e, t) {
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
function Va(n, e, t) {
  const r = Sp(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = Np(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function Cp(n) {
  var c;
  const { hits: e, visibleGroups: t, hasQuery: r } = Va(n.items, n.groups, n.query), i = [];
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
function Tp({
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
  groupExpandMode: S = "multiple",
  browseAll: E = !1,
  selectedId: w,
  autoFocus: T = !0,
  collapsedWidth: M = 128,
  expandedWidth: P = 288,
  panelWidth: j,
  panelMinWidth: x,
  keepAllRows: _ = !1,
  maxMenuHeight: O = 420,
  theme: Y = "light",
  morph: U = !0,
  emptyTitle: ne,
  emptyHint: de,
  renderEmpty: fe,
  emptyActions: le,
  leadingActions: $,
  hideLeadingOnEmpty: I = !1,
  footerActions: F,
  fieldActions: ue,
  multiple: C,
  open: X,
  onOpenChange: me,
  hideTrigger: Me = !1,
  anchorRef: N,
  portalTarget: G,
  renderTrigger: V,
  renderItem: q,
  highlightOnOpen: D = !0,
  ref: be
}) {
  const se = u !== void 0, Ae = sr(), [Ee, Pe] = te(""), xe = se ? u : Ee, Te = oe((y) => {
    se || Pe(y), c == null || c(y);
  }, [se, c]), H = X !== void 0, [z, Ne] = te(!1), ae = H ? X : z, $e = oe((y) => {
    H || Ne(y), me == null || me(y);
  }, [H, me]), [Ce, ke] = te(t === "inline"), st = Ye(() => e.map((y) => y.key).join("\0"), [e]), Ke = Ye(() => new Set(st ? st.split("\0") : []), [st]), [je, et] = te(() => b ? Ke : /* @__PURE__ */ new Set()), [Rt, K] = te(!1), [Z, He] = te(0), Re = k(!1), yt = k(null), bt = k(null), We = oe((y, B = "keyboard") => {
    Re.current = B === "pointer", He(y);
  }, []), tt = k(null), It = k(null), ht = k(null), nt = k(null), zt = k(null), Nt = k(0), Lt = uo(), Ot = hr(), pt = Fr(), L = wo(), ee = pu(), ve = kl(), Fe = Zs(), Et = 8 + (((ue == null ? void 0 : ue.length) || 0) + (xe ? 1 : 0)) * (Fe.box + 2), [vt, Qt] = te({ top: 0, left: 0, maxH: 288, ready: !1 }), [$t, Zt] = te(0);
  al({
    anchorRef: N ?? tt,
    panelRef: nt,
    open: ae,
    maxHeight: O,
    anchorRectRef: zt,
    onPosition: (y) => Qt({ top: y.top, left: y.left, maxH: y.maxH, ready: y.ready })
  }), pe(() => {
    const y = (N == null ? void 0 : N.current) ?? tt.current;
    !ae || !y || Zt(y.getBoundingClientRect().width);
  }, [ae, Ce, N]);
  const [Ft, fn] = te(!1);
  pe(() => {
    ae && fn(!0);
  }, [ae]);
  const xn = Ti({
    visible: ae,
    morph: U,
    anchor: () => {
      var y;
      return ((y = (N == null ? void 0 : N.current) ?? tt.current) == null ? void 0 : y.getBoundingClientRect()) ?? null;
    },
    ref: nt,
    cloneOnUnmount: !0,
    onClosed: () => fn(!1)
  }), wn = (le || []).map(
    (y) => typeof y.label == "function" ? y.label(xe) : y.label
  ), _e = Ye(
    () => Cp({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: _ ? "" : xe,
      browseGroups: g || b || v,
      browseAll: E,
      expandedGroups: je,
      emptyActionLabels: wn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, xe, _, g, b, v, E, je, wn.join("\0")]
  ), R = Ye(
    () => ($ || []).map((y, B) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(xe) : y.label,
      actionIndex: B,
      source: "leading"
    })),
    [$, xe]
  ), ce = Ye(
    () => (F || []).map((y, B) => ({
      kind: "action",
      label: typeof y.label == "function" ? y.label(xe) : y.label,
      actionIndex: B,
      source: "footer"
    })),
    [F, xe]
  ), ge = _e.some((y) => y.kind === "empty"), Le = R.length > 0 && !(I && ge), Se = Le ? R.length : 0, Oe = Ye(
    () => [...Le ? R : [], ..._e, ...ce],
    [Le, R, _e, ce]
  ), qe = !!h || v && !xe.trim(), Be = Ye(
    () => Oe.map((y, B) => ({ row: y, index: B })).filter((y) => !(y.row.kind === "empty" || y.row.kind === "item" && y.row.hidden || y.row.kind === "group" && !qe)),
    [Oe, qe]
  ), mt = (v || b) && !xe.trim(), Jt = ae && Z >= 0 && Be.some((y) => y.index === Z) ? `${Ae}-opt-${Z}` : void 0, Ve = !!C, kn = Ye(
    () => n.filter((y) => y.checkable !== !1).map((y) => y.id),
    [n]
  ), jt = Ye(() => xe.trim() ? Va(n, e, xe).hits.filter((y) => y.item.checkable !== !1).map((y) => y.item.id) : kn, [n, e, xe, kn]), Ct = Ye(() => new Set(jt), [jt]), Ie = gl({
    mode: (C == null ? void 0 : C.mode) ?? "draft",
    selectedIds: (C == null ? void 0 : C.selectedIds) ?? bl,
    itemIds: kn,
    visibleIds: jt,
    max: C == null ? void 0 : C.max,
    disabledIds: C == null ? void 0 : C.disabledIds,
    indicator: C == null ? void 0 : C.indicator,
    onCommit: C == null ? void 0 : C.onCommit,
    onDraftChange: C == null ? void 0 : C.onDraftChange,
    onToggle: C == null ? void 0 : C.onToggle
  }), Wt = k(Ie.reset);
  Wt.current = Ie.reset;
  const $n = typeof (C == null ? void 0 : C.commitLabel) == "function" ? C.commitLabel(Ie.count) : (C == null ? void 0 : C.commitLabel) ?? `Select ${Ie.count}`, lt = oe((y = !0) => {
    var B;
    $e(!1), t === "expandable" && ((B = It.current) == null || B.blur(), ke(!1), y && requestAnimationFrame(() => {
      Wa(tt.current) && qa(tt.current, ht.current);
    })), H || Te(""), We(0), et(b ? Ke : /* @__PURE__ */ new Set()), p == null || p();
  }, [t, p, Te, b, Ke, H, $e]);
  pe(() => {
    if (xe.trim() || !b) {
      et((y) => y.size ? /* @__PURE__ */ new Set() : y);
      return;
    }
    et((y) => y.size === Ke.size && [...Ke].every((B) => y.has(B)) ? y : Ke);
  }, [xe, b, Ke]);
  const hn = k(!1), qt = k(!1);
  Qe(() => {
    if (!ae) {
      hn.current = !1, qt.current = !1, K(!1), b || et((he) => he.size ? /* @__PURE__ */ new Set() : he);
      return;
    }
    if (hn.current || !v || xe.trim()) return;
    const y = w ? [w] : [...(C == null ? void 0 : C.selectedIds) ?? []], B = new Set(y), ie = B.size ? e.filter((he) => n.some((ze) => ze.group === he.key && B.has(ze.id))).map((he) => he.key) : [];
    if (ie.length === 0) {
      hn.current = !0;
      return;
    }
    const re = S === "single" ? ie.slice(0, 1) : ie;
    if (!re.every((he) => je.has(he))) {
      qt.current = !0, K(!0), et(new Set(re));
      return;
    }
    if (D && w) {
      const he = Oe.findIndex((ze) => ze.kind === "item" && ze.hit.item.id === w);
      he >= 0 && We(he);
    }
    hn.current = !0;
  }, [ae, v, xe, e, n, w, C == null ? void 0 : C.selectedIds, S, je, Oe, D, We, b]);
  const pn = oe((y) => {
    et((B) => {
      const ie = new Set(B);
      return ie.has(y) ? ie.delete(y) : (S === "single" && ie.clear(), ie.add(y)), ie;
    });
  }, [S]), en = oe(() => {
    var B;
    if (ae) {
      (B = It.current) == null || B.focus();
      return;
    }
    if (Wt.current(), t === "expandable" && !Ce) {
      const ie = tt.current;
      if (ie) {
        const re = ie.style.transition, he = ie.style.width;
        ie.style.transition = "none", ie.style.width = `${P}px`;
        const ze = ie.getBoundingClientRect();
        zt.current = { left: ze.left, top: ze.top, width: ze.width, height: ze.height }, ie.style.width = he, ie.offsetWidth, ie.style.transition = re, window.clearTimeout(Nt.current), Nt.current = window.setTimeout(() => {
          zt.current = null;
        }, At + 80);
      }
    }
    ke(!0), $e(!0);
    const y = w ? _e.findIndex((ie) => ie.kind === "item" && ie.hit.item.id === w) : -1;
    We(y >= 0 ? Se + y : D ? Se : -1);
  }, [ae, t, Ce, P, Se, _e, w, D]);
  pe(() => () => {
    window.clearTimeout(Nt.current), zt.current = null;
  }, []), pe(() => {
    ae || (yt.current = null), bt.current = null;
  }, [ae, xe]), Qe(() => {
    var y;
    t !== "expandable" || !Ce || !ae || !T || (y = It.current) == null || y.focus({ preventScroll: !0 });
  }, [t, Ce, ae, T]);
  const gr = k(lt);
  gr.current = lt;
  const yr = ae && !Me && (t === "inline" || Ce);
  pe(() => {
    var re;
    if (!yr) return;
    const y = ((re = tt.current) == null ? void 0 : re.ownerDocument) ?? document, B = y.defaultView;
    if (!B) return;
    const ie = (he) => {
      if (he.key !== "Escape" || he.defaultPrevented) return;
      const ze = he.target, gt = y.activeElement, wt = (Bt) => {
        var br, vr;
        return !!Bt && (((br = tt.current) == null ? void 0 : br.contains(Bt)) || ((vr = nt.current) == null ? void 0 : vr.contains(Bt)));
      };
      !wt(gt) && !wt(ze) || (he.preventDefault(), he.stopImmediatePropagation(), gr.current());
    };
    return B.addEventListener("keydown", ie, !0), () => B.removeEventListener("keydown", ie, !0);
  }, [yr]), pe(() => {
    var ie;
    if (!ae) return;
    const y = ((ie = tt.current) == null ? void 0 : ie.ownerDocument) ?? Lt;
    if (!y) return;
    const B = (re) => {
      var ze, gt, wt, Bt;
      const he = ((ze = re.composedPath) == null ? void 0 : ze.call(re)[0]) ?? re.target;
      !he || typeof he.nodeType != "number" || (gt = tt.current) != null && gt.contains(he) || (wt = nt.current) != null && wt.contains(he) || (Bt = N == null ? void 0 : N.current) != null && Bt.contains(he) || lt(!1);
    };
    return y.addEventListener("pointerdown", B, !0), () => y.removeEventListener("pointerdown", B, !0);
  }, [ae, lt, Lt, N]);
  const tn = oe((y) => {
    var B;
    if (y.kind === "item" ? yt.current = y.hit.item.id : (y.kind === "group" || y.kind === "action") && (yt.current = null), y.kind === "group") {
      if (Ve) {
        const ie = (B = C == null ? void 0 : C.groupToken) == null ? void 0 : B.call(C, y.group.key);
        if (ie) {
          Ie.canToggle(ie) && Ie.toggle(ie);
          return;
        }
        const re = n.filter((he) => he.group === y.group.key && he.checkable !== !1 && Ct.has(he.id) && !Ie.isDisabled(he.id)).map((he) => he.id);
        re.length && Ie.toggleGroup(re);
        return;
      }
      h ? (h(y.group), m && lt()) : qe && pn(y.group.key);
      return;
    }
    if (y.kind === "item") {
      if (Ve) {
        if (Ie.canToggle(y.hit.item.id)) {
          const ie = Be.findIndex((he) => he.row === y), re = (he) => {
            const ze = Be[he];
            return (ze == null ? void 0 : ze.row.kind) === "item" ? ze.row.hit.item.id : null;
          };
          bt.current = ie < 0 ? null : { up: re(ie - 1), down: re(ie + 1) }, Ie.toggle(y.hit.item.id), We(-1, "keyboard");
        }
        return;
      }
      d(y.hit.item), m && lt();
      return;
    }
    if (y.kind === "action") {
      const ie = y.source === "leading" ? $ : y.source === "footer" ? F : le, re = ie == null ? void 0 : ie[y.actionIndex];
      re && re.onClick(xe), m && lt();
    }
  }, [lt, m, le, F, qe, n, $, C, Ve, Be, d, h, xe, Ie, We, pn, Ct]), J = (y) => {
    if (Be.length === 0) return;
    const B = bt.current, ie = y === 1 ? B == null ? void 0 : B.down : B == null ? void 0 : B.up;
    if (ie != null) {
      const gt = Be.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === ie
      );
      if (gt) {
        bt.current = null, We(gt.index);
        return;
      }
    }
    let re = Z;
    if (re < 0 && yt.current) {
      const gt = Be.find(
        (wt) => wt.row.kind === "item" && wt.row.hit.item.id === yt.current
      );
      gt && (re = gt.index);
    }
    const he = Be.findIndex((gt) => gt.index === re), ze = he < 0 ? 0 : (he + y + Be.length) % Be.length;
    We(Be[ze].index);
  };
  Ks(be, () => ({
    moveHighlight: J,
    activateHighlighted: () => {
      if (Re.current) return !1;
      const y = Z >= 0 ? Oe[Z] : void 0;
      return y ? (tn(y), We(-1, "keyboard"), !0) : !1;
    },
    close: lt,
    selectAll: () => {
      Ve && Ie.setAll(!0);
    },
    setSelection: (y) => {
      Ie.reset(y);
    }
  }), [Oe, Z, tn, lt, Ve, Ie]);
  const we = (y) => {
    if (Ve && (y.metaKey || y.ctrlKey) && y.key.toLowerCase() === "a") {
      y.preventDefault(), y.stopPropagation(), Ie.setAll(!0);
      return;
    }
    if (y.key === "ArrowDown")
      y.preventDefault(), ae ? J(1) : en();
    else if (y.key === "ArrowUp")
      y.preventDefault(), J(-1);
    else if ((y.key === "ArrowRight" || y.key === "ArrowLeft") && v && ae && !xe.trim()) {
      const B = Oe[Z];
      if ((B == null ? void 0 : B.kind) === "group") {
        const ie = je.has(B.group.key);
        (y.key === "ArrowRight" || ie) && (y.preventDefault(), pn(B.group.key));
      } else if ((B == null ? void 0 : B.kind) === "item" && y.key === "ArrowLeft" && B.hit.item.group) {
        y.preventDefault();
        const ie = B.hit.item.group;
        je.has(ie) && pn(ie);
        const re = Oe.findIndex((he) => he.kind === "group" && he.group.key === ie);
        re >= 0 && We(re);
      }
    } else if (y.key === "Enter") {
      if (y.preventDefault(), on(y)) return;
      const B = Oe[Z] ?? Oe[0];
      B && tn(B);
    } else y.key === "Escape" && (y.preventDefault(), lt());
  }, De = (y) => {
    t === "expandable" && !Ce || (Te(y), ae || $e(!0));
  };
  pe(() => {
    if (_) {
      const B = xe.trim().toLowerCase();
      if (!B) {
        const re = w ? _e.findIndex((he) => he.kind === "item" && he.hit.item.id === w) : -1;
        We(re >= 0 ? Se + re : -1);
        return;
      }
      const ie = _e.findIndex((re) => re.kind === "item" && re.hit.item.label.toLowerCase().includes(B));
      We(ie >= 0 ? Se + ie : -1);
      return;
    }
    if (H) {
      const B = xe.trim().toLowerCase();
      if (!!B && n.some((re) => re.id.toLowerCase() === B || re.label.toLowerCase() === B)) {
        We(-1);
        return;
      }
      if (!Ve) {
        const re = _e.findIndex((he) => he.kind === "item" && he.hit.item.tone !== "create");
        if (re >= 0) {
          We(Se + re);
          return;
        }
      }
    }
    const y = _e.findIndex((B) => B.kind === "item");
    We(y >= 0 ? Se + y : Se);
  }, [xe]), pe(() => {
    if (!ae || xe.trim()) return;
    const y = w ? _e.findIndex((B) => B.kind === "item" && B.hit.item.id === w) : -1;
    We(y >= 0 ? Se + y : D ? Se : -1);
  }, [ae]), Qe(() => {
    ae && Wt.current();
  }, [ae]);
  const xt = (y) => /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ue == null ? void 0 : ue.map((B) => /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": B.label,
        title: B.label,
        tabIndex: Ce ? 0 : -1,
        onMouseDown: (ie) => ie.preventDefault(),
        onClick: () => {
          B.onClick(xe, { close: lt }), B.keepOpen || lt();
        },
        style: { width: Fe.box, height: Fe.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": B.key,
        children: /* @__PURE__ */ f(
          "span",
          {
            style: { width: Fe.icon, height: Fe.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: B.icon
          }
        )
      },
      B.key
    )),
    xe && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Ce ? 0 : -1,
        onMouseDown: (B) => B.preventDefault(),
        onClick: y,
        style: { width: Fe.box, height: Fe.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ f(jn, { size: Fe.icon })
      }
    )
  ] }), rt = i === void 0 ? /* @__PURE__ */ f(Er, { className: "w-3.5 h-3.5" }) : i, mn = o === void 0 ? rt : o, Dn = mn ? /* @__PURE__ */ f(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Fe.icon, height: Fe.icon },
      children: mn
    }
  ) : null, Ua = /* @__PURE__ */ A("div", { className: "relative w-full", children: [
    Dn,
    /* @__PURE__ */ f(
      "input",
      {
        ref: It,
        value: xe,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ae,
        "aria-controls": `${Ae}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (y) => De(y.target.value),
        onFocus: () => {
          g && en();
        },
        onClick: () => {
          g && en();
        },
        onKeyDown: we,
        placeholder: a,
        style: { paddingRight: Et },
        className: `${Fn("sm")} w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Te(""), ae || en();
    })
  ] }), Ga = /* @__PURE__ */ A("div", { className: "absolute inset-0", children: [
    Dn,
    /* @__PURE__ */ f(
      "input",
      {
        ref: It,
        value: xe,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ae,
        "aria-controls": `${Ae}-panel`,
        "aria-activedescendant": Jt,
        "aria-autocomplete": "list",
        onChange: (y) => De(y.target.value),
        onFocus: () => {
          g && Ce && en();
        },
        onClick: () => {
          g && Ce && en();
        },
        onKeyDown: we,
        placeholder: a,
        tabIndex: Ce ? 0 : -1,
        style: { paddingRight: Et },
        className: `${Fn("sm")} h-full w-full ${Dn ? "pl-8" : ""}`
      }
    ),
    xt(() => {
      Te(""), !ae && Ce && en();
    })
  ] });
  pe(() => {
    if (!ae || Re.current) return;
    const y = nt.current;
    bn(
      y == null ? void 0 : y.querySelector(`[data-search-row="${Z}"]`),
      "nearest",
      (y == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ae, Z]);
  const zi = k(_e);
  zi.current = _e;
  const Ho = k(w);
  Ho.current = w;
  const _o = k(C == null ? void 0 : C.selectedIds);
  _o.current = C == null ? void 0 : C.selectedIds, Qe(() => {
    if (!ae || !qt.current || !Rt) return;
    const y = nt.current;
    if (!y) return;
    const B = w ? [w] : [...(C == null ? void 0 : C.selectedIds) ?? []];
    if (!B.length) {
      qt.current = !1;
      return;
    }
    const ie = new Set(B), re = _e.findIndex((ze) => ze.kind === "item" && ie.has(ze.hit.item.id));
    if (re < 0) {
      qt.current = !1;
      return;
    }
    const he = y.querySelector(`[data-search-row="${Se + re}"]`);
    he && (bn(he, "center", y.querySelector("[data-search-scroller]") ?? null), qt.current = !1);
  }, [ae, je, _e, w, C == null ? void 0 : C.selectedIds, Rt, Se]), Qe(() => {
    Rt && K(!1);
  }, [Rt]);
  const Ko = ml({
    open: ae,
    block: "center",
    ready: vt.ready,
    scroller: () => {
      var y;
      return ((y = nt.current) == null ? void 0 : y.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var ie;
      let y = -1;
      const B = Ho.current;
      if (B)
        y = zi.current.findIndex((re) => re.kind === "item" && re.hit.item.id === B);
      else {
        const re = _o.current;
        if (re && re.length) {
          const he = new Set(re);
          y = zi.current.findIndex((ze) => ze.kind === "item" && he.has(ze.hit.item.id));
        }
      }
      return y < 0 ? null : ((ie = nt.current) == null ? void 0 : ie.querySelector(`[data-search-row="${y}"]`)) ?? null;
    }
  }), Li = (y, B, ie = !1) => {
    const re = Z === B, he = !Ve && w !== void 0 && y.hit.item.id === w, ze = Ve ? Ie.isSelected(y.hit.item.id) : he, gt = !!y.hit.item.disabled || Ve && !Ie.canToggle(y.hit.item.id), wt = y.hit.item.tone === "create" ? Y === "light" ? { background: re ? "#d1fae5" : "#ecfdf5", color: re ? "#065f46" : "#047857" } : { background: re ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: re ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ae}-opt-${B}`,
        "aria-selected": ze,
        tabIndex: -1,
        "data-search-item": y.hit.item.id,
        "data-search-row": B,
        "data-search-create": y.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Bt) => Bt.preventDefault(),
        onMouseEnter: () => We(B, "pointer"),
        onClick: () => tn(y),
        style: { ...L, ...ie ? ee : null, ...y.hit.item.rowStyle, ...wt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${y.hit.item.rowClassName ?? ""} ${he ? "ui-item-selected" : ""} ${re ? "ui-item-highlighted" : ""} ${gt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          Ve && y.hit.item.checkable !== !1 && /* @__PURE__ */ f(di, { checked: ze, disabled: gt, indicator: C == null ? void 0 : C.indicator }),
          q ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: q(y.hit.item, { checked: ze, disabled: gt }) }) : /* @__PURE__ */ A(ot, { children: [
            y.hit.item.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.hit.item.icon }),
            /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.hit.item.label }),
            (y.hit.detail || y.hit.item.detail) && /* @__PURE__ */ f("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: y.hit.detail || y.hit.item.detail }),
            he && /* @__PURE__ */ f(An, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${y.hit.item.id}`
    );
  }, Xa = (y, B) => {
    var qo;
    const ie = je.has(y.group.key), re = v && !xe.trim(), he = qe, ze = he && Z === B, gt = Ve ? n.filter((ut) => ut.group === y.group.key && Ct.has(ut.id) && ut.checkable !== !1) : [], wt = gt.filter((ut) => !Ie.isDisabled(ut.id)).map((ut) => ut.id), Bt = Ve ? (qo = C == null ? void 0 : C.groupToken) == null ? void 0 : qo.call(C, y.group.key) : void 0, br = !!Bt && Ie.isSelected(Bt), vr = br ? "all" : wt.length > 0 ? Ie.groupState(wt) : "none", Za = br ? gt.length : gt.reduce((ut, ec) => ut + (Ie.isSelected(ec.id) ? 1 : 0), 0), jo = Ve && /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${y.group.label}`,
        onMouseDown: (ut) => ut.preventDefault(),
        onClick: (ut) => {
          ut.stopPropagation(), Bt ? Ie.toggle(Bt) : wt.length && Ie.toggleGroup(wt);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Bt || wt.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ f(
          di,
          {
            checked: vr === "all",
            indeterminate: vr === "some",
            disabled: !Bt && wt.length === 0,
            indicator: C == null ? void 0 : C.indicator
          }
        )
      }
    ), Wo = Ve ? /* @__PURE__ */ A("span", { className: `shrink-0 tabular-nums text-[10px] ${he ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Za,
      "/",
      gt.length
    ] }) : y.group.count !== void 0 && /* @__PURE__ */ f("span", { className: `shrink-0 tabular-nums ${he ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: y.group.count });
    return he ? /* @__PURE__ */ A(
      "div",
      {
        role: "option",
        id: `${Ae}-opt-${B}`,
        "aria-selected": !1,
        "aria-expanded": re ? ie : void 0,
        "data-search-group": y.group.key,
        onMouseDown: (ut) => ut.preventDefault(),
        onMouseEnter: () => We(B, "pointer"),
        onClick: () => {
          re && pn(y.group.key);
        },
        style: L,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${pt.itemDefault} ${ze ? "ui-item-highlighted" : ""}`,
        children: [
          jo,
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (ut) => ut.preventDefault(),
              onClick: (ut) => {
                ut.stopPropagation(), tn(y);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                y.group.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.group.icon }),
                /* @__PURE__ */ f("span", { className: "truncate", children: y.group.label })
              ]
            }
          ),
          /* @__PURE__ */ f("span", { className: "min-w-0 flex-1" }),
          Wo,
          re && /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${ie ? "Collapse" : "Expand"} ${y.group.label}`,
              "aria-expanded": ie,
              onMouseDown: (ut) => ut.preventDefault(),
              onClick: (ut) => {
                ut.stopPropagation(), pn(y.group.key);
              },
              style: { width: Fe.box, height: Fe.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ f(
                ln,
                {
                  size: Fe.icon,
                  className: `transition-transform duration-200 ${ie ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      },
      `group:${y.group.key}`
    ) : /* @__PURE__ */ A(
      "div",
      {
        role: "presentation",
        "data-search-group": y.group.key,
        "data-search-row": B,
        style: ve,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          jo,
          y.group.icon && /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: y.group.icon }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.group.label }),
          Wo
        ]
      },
      `group:${y.group.key}`
    );
  }, Oi = (y, B) => {
    var he;
    const ie = Z === B, re = y.source === "leading" ? $ : y.source === "footer" ? F : le;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${Ae}-opt-${B}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": y.source || "empty",
        "data-search-row": B,
        onMouseDown: (ze) => ze.preventDefault(),
        onMouseEnter: () => We(B, "pointer"),
        onClick: () => tn(y),
        style: L,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${pt.itemDefault} ${ie ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ f("span", { className: `${pt.icon} shrink-0`, children: ((he = re == null ? void 0 : re[y.actionIndex]) == null ? void 0 : he.icon) || /* @__PURE__ */ f(Si, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: y.label })
        ]
      },
      `${y.source || "empty"}:${y.actionIndex}`
    );
  }, Qa = () => /* @__PURE__ */ f("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: fe ? fe({ query: xe, close: lt }) : /* @__PURE__ */ A(ot, { children: [
    /* @__PURE__ */ f("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ f(Er, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ f("div", { className: "text-xs font-medium text-zinc-500", children: ne || `No matches for “${xe.trim()}”` }),
    /* @__PURE__ */ f("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: de || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Kr = [];
  for (let y = 0; y < _e.length; y++) {
    const B = _e[y];
    if (B.kind === "group") {
      const ie = [];
      let re = y + 1;
      for (; re < _e.length && _e[re].kind === "item" && _e[re].hit.item.group === B.group.key; )
        ie.push({ row: _e[re], index: re }), re++;
      Kr.push({ group: B, index: y, items: ie }), y = re - 1;
    } else B.kind === "item" ? Kr.push({ row: B, index: y }) : Kr.push({ row: B, index: y });
  }
  const Fi = ae || Ft ? Ni(
    /* @__PURE__ */ A(
      "div",
      {
        ref: xn,
        id: `${Ae}-panel`,
        "data-search-panel": !0,
        "data-theme": Y,
        role: "listbox",
        "aria-label": a,
        "aria-multiselectable": Ve ? !0 : void 0,
        onPointerEnter: Ko.engage,
        onPointerDown: (y) => {
          y.stopPropagation(), Ko.engage();
        },
        onMouseDown: (y) => y.stopPropagation(),
        onClick: (y) => y.stopPropagation(),
        onPointerLeave: () => {
          Re.current && We(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: vt.left,
          top: vt.top,
          width: j ?? (t === "expandable" ? P : $t || void 0),
          minWidth: x,
          maxHeight: vt.maxH,
          visibility: vt.ready ? "visible" : "hidden"
        },
        children: [
          Le && /* @__PURE__ */ A("div", { className: "shrink-0 pb-1", children: [
            R.map((y, B) => Oi(y, B)),
            _e.length > 0 && /* @__PURE__ */ f("div", { className: pt.separator })
          ] }),
          /* @__PURE__ */ A("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            _e.length === 0 && /* @__PURE__ */ f("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: fe ? fe({ query: xe, close: lt }) : /* @__PURE__ */ f(ot, { children: "Type to search…" }) }),
            Kr.map((y) => {
              if (y.group) {
                const re = je.has(y.group.group.key), he = y.items || [];
                return /* @__PURE__ */ A(it.Fragment, { children: [
                  Xa(y.group, Se + y.index),
                  mt && /* @__PURE__ */ f(
                    "div",
                    {
                      "data-search-group-items": y.group.group.key,
                      "aria-hidden": !re,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: re ? "1fr" : "0fr",
                        opacity: re ? 1 : 0,
                        transition: Rt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ f("div", { className: "overflow-hidden flex flex-col", children: he.map((ze) => Li(ze.row, Se + ze.index, !0)) })
                    }
                  ),
                  !mt && he.map((ze) => Li(ze.row, Se + ze.index, !0))
                ] }, `group:${y.group.group.key}`);
              }
              const B = y.row, ie = Se + y.index;
              return B.kind === "empty" ? Qa() : B.kind === "action" ? Oi(B, ie) : B.kind === "item" ? Li(B, ie) : null;
            })
          ] }),
          ce.length > 0 && /* @__PURE__ */ A("div", { className: "shrink-0", children: [
            /* @__PURE__ */ f("div", { className: pt.separator }),
            ce.map((y, B) => Oi(y, Se + _e.length + B))
          ] }),
          Ve && (C == null ? void 0 : C.footer) !== !1 && /* @__PURE__ */ f(
            wl,
            {
              count: Ie.count,
              max: C == null ? void 0 : C.max,
              hiddenCount: (C == null ? void 0 : C.hiddenNote) === !1 ? 0 : Ie.hiddenCount,
              clear: (C == null ? void 0 : C.clear) !== !1,
              theme: Y,
              onClear: Ie.clear,
              hero: (C == null ? void 0 : C.mode) === "live" ? void 0 : {
                label: $n,
                onClick: () => {
                  Ie.commit(), lt();
                },
                disabled: Ie.count === 0
              }
            }
          )
        ]
      }
    ),
    G ?? Ot ?? (Lt == null ? void 0 : Lt.body) ?? document.body
  ) : null;
  return Me ? /* @__PURE__ */ A(ot, { children: [
    /* @__PURE__ */ f("div", { ref: tt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Fi
  ] }) : t === "inline" ? /* @__PURE__ */ A("div", { ref: tt, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Ua,
    Fi
  ] }) : /* @__PURE__ */ f(
    Oo,
    {
      expanded: Ce,
      collapsedWidth: M,
      expandedWidth: P,
      rootRef: tt,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: V ? V({ open: ae, expanded: Ce, toggle: en }) : /* @__PURE__ */ f(
        Je,
        {
          ref: ht,
          type: "button",
          variant: s,
          size: "minimal",
          theme: Y === "dark" ? "dark" : "light",
          icon: rt,
          onClick: en,
          className: `w-full justify-start ${Ce ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Ce ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ f("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ A(ot, { children: [
        Ga,
        Fi
      ] })
    }
  );
}
function Mn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function Ja(n, e, t = "id") {
  const r = e.find((i) => Mn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function Ep(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function Mp(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function wi(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => Mn(l, t) === r);
  if (i) return Mn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? Mn(s, t) : r;
}
function Ds(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Ep(n)) {
    const s = wi(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function Ap(n, e, t, r, i) {
  if (i) return Ds(n, e, t);
  const o = new Set(e.map((l) => Mn(l, t))), s = Ds(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Rp(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = wi(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function Ip(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Mn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function $p(n, e, t = "id") {
  const r = new Set(e.map((i) => Mn(i, t)));
  return n.filter((i) => !r.has(i));
}
function Ps(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Ja(o, e, t)).join(", ");
}
const Dp = () => {
};
function Um({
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
  inputReadOnly: S = !1,
  disabled: E = !1,
  autoFocus: w = !1,
  defaultOpen: T = !1,
  selectAllOnOpen: M = !0,
  uppercase: P = !1,
  allowFreeText: j = !0,
  theme: x,
  className: _ = "",
  style: O,
  panelWidth: Y,
  panelMinWidth: U,
  initialQuery: ne,
  keepAllRows: de = !1,
  maxMenuHeight: fe,
  portalTarget: le,
  autoGrow: $ = !1,
  skipComma: I = !1,
  collapsedWidth: F = 140,
  expandedWidth: ue = 280,
  createLabel: C,
  onCreateItem: X,
  onExit: me,
  onEscape: Me,
  onTabExit: N,
  loadItems: G,
  emptyTitle: V,
  emptyHint: q,
  sortItems: D,
  max: be,
  disabledIds: se,
  indicator: Ae,
  browse: Ee,
  groupToken: Pe
}) {
  const xe = Ht(), Te = x ?? (xe == null ? void 0 : xe.mode) ?? "light", H = Ze(), z = oe((J) => Mn(J, i), [i]), Ne = Ye(() => t.map(z), [t, z]), ae = Ye(() => new Map(t.map((J) => [z(J), J])), [t, z]), $e = oe((J) => Ja(J, t, i), [t, i]), Ce = Ye(() => new Set([...m ?? []].map((J) => J.toLowerCase())), [m]), [ke, st] = te(!1), [Ke, je] = te(""), [et, Rt] = te(() => {
    const J = ne ?? "";
    return P ? J.toUpperCase() : J;
  }), [K, Z] = te(et), [He, Re] = te(() => [...n]), [yt, bt] = te(null), [We, tt] = te(!1), It = k(null), ht = k(null), nt = k(null), zt = k(null), Nt = k(null), Lt = k(n.join("\0")), Ot = k(!1), pt = k(/* @__PURE__ */ new Set()), L = k(!1), ee = k(!1), ve = k(!1), Fe = k(!1), dt = k(0), Et = k(""), vt = k([...n]), Qt = n.join("\0"), $t = Ye(
    () => Ps(n, t, i, l, a),
    [n, t, i, l, a]
  ), Zt = oe((J) => {
    if (u) return u([...J], t);
    if (o === "single") return J[0] ? $e(J[0]) : "";
    const we = J.map($e).join(", ");
    return I ? we : J.length ? `${we}, ` : "";
  }, [u, t, o, $e, I]);
  pe(() => {
    ke || (Re([...n]), vt.current = [...n], Lt.current = Qt);
  }, [Qt, ke]);
  const Ft = oe(() => {
    if (ke || b || E) return;
    Ot.current = !1, L.current = !0;
    const J = Zt(n);
    Et.current = J, vt.current = [...n], Re([...n]), je(J), Z(et), Rt(""), st(!0);
  }, [ke, b, E, n, Zt, et]);
  Qe(() => {
    if (!ke) return;
    const J = It.current ?? ht.current;
    J && (J.focus(), (J instanceof HTMLInputElement || J instanceof HTMLTextAreaElement) && (o === "single" && M ? J.setSelectionRange(0, J.value.length) : J.setSelectionRange(J.value.length, J.value.length)));
  }, [ke]), Qe(() => {
    if (!Fe.current) return;
    Fe.current = !1;
    const J = It.current;
    J && (J.focus(), J.setSelectionRange(J.value.length, J.value.length));
  }, [Ke]), Qe(() => {
    if (ke) {
      ve.current = !1;
      return;
    }
    ve.current && (ve.current = !1, s === "morph" && Wa(nt.current) && qa(nt.current, ht.current));
  }, [ke, s]), pe(() => {
    (T || w) && Ft();
  }, []);
  const fn = o === "single" ? K : Mp(Ke), xn = G ? yt ?? [] : t, wn = Ye(
    () => D ? D(xn, He) : xn,
    [xn, D, He]
  ), _e = fn.trim(), R = !!X && j && !We && !!_e && !Ip(_e, xn, i);
  pe(() => {
    if (!G || !ke) return;
    const J = fn.trim();
    if (!J) {
      bt(null), tt(!1);
      return;
    }
    tt(!0);
    const we = ++dt.current, De = setTimeout(() => {
      G(J).then((xt) => {
        dt.current === we && (bt(xt), tt(!1));
      }).catch(() => {
        dt.current === we && (bt([]), tt(!1));
      });
    }, 400);
    return () => clearTimeout(De);
  }, [G, ke, fn]);
  const ce = Ye(() => {
    const J = wn.filter((we) => !we.hidden).map((we) => ({
      id: z(we),
      label: we.label,
      group: we.group,
      detail: we.detail,
      icon: we.icon,
      disabled: !!we.disabled || !!(se != null && se.includes(z(we))),
      fields: we.fields,
      keywords: we.keywords,
      rowClassName: we.rowClassName,
      rowStyle: we.rowStyle
    }));
    return R && J.unshift({
      id: _e,
      label: C ? C(_e) : `Add “${_e}”…`,
      keywords: _e,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), J;
  }, [wn, z, se, R, _e, C]), ge = oe((J) => {
    const we = J.join("\0");
    if (we !== Lt.current) {
      if (Ln(J, n)) {
        Lt.current = we;
        return;
      }
      if (Lt.current = we, e(J), X)
        for (const De of $p(J, t, i))
          pt.current.has(De) || (pt.current.add(De), X(De));
    }
  }, [n, e, X, t, i]), Le = oe((J, we) => {
    !we || !X || !j || t.some((De) => z(De) === J) || pt.current.has(J) || (pt.current.add(J), X(J));
  }, [X, j, t, z]), Se = oe((J = !0, we = !1) => {
    if (!L.current || (we && s === "morph" && (ve.current = !0), L.current = !1, b || E)) return;
    if (Ot.current) {
      Ot.current = !1;
      return;
    }
    const De = Et.current, xt = new Set(Ne), rt = o === "single" ? (() => {
      const mn = De.trim();
      if (!mn) return j ? [] : n;
      const Dn = wi(mn, t, i);
      return !j && !xt.has(Dn) ? n : [Dn];
    })() : Ut(
      Ap(De, t, i, n, j),
      Ne
    );
    vt.current = rt, Re(rt), Z(""), st(!1), ge(rt), J && !ee.current && (me == null || me());
  }, [b, E, o, t, i, Ne, j, n, ge, me, s]), Oe = oe((J) => {
    st(J), J || Se();
  }, [Se]), qe = oe(() => {
    s === "morph" && ke && (ve.current = !0), Ot.current = !0, L.current = !1;
    const J = Zt(n);
    Et.current = J, vt.current = [...n], Re([...n]), je(J), Z(""), st(!1), Me == null || Me();
  }, [n, Zt, Me, s, ke]);
  pe(() => {
    var xt;
    if (!ke) return;
    const we = (((xt = nt.current) == null ? void 0 : xt.ownerDocument) ?? document).defaultView;
    if (!we) return;
    const De = (rt) => {
      rt.key === "Escape" && (rt.preventDefault(), rt.stopImmediatePropagation(), qe());
    };
    return we.addEventListener("keydown", De, !0), () => we.removeEventListener("keydown", De, !0);
  }, [ke, qe]);
  const Be = oe((J) => {
    const we = Ut(J, Ne), De = Zt(we);
    vt.current = we, Et.current = De, Re(we), Fe.current = !0, je(De);
  }, [Ne, Zt]), mt = oe((J) => {
    const we = J.id;
    s === "morph" && (ve.current = !0), L.current = !1;
    const De = $e(we);
    vt.current = [we], Et.current = De, Re([we]), je(De), Z(""), st(!1), ge([we]), ee.current || me == null || me();
  }, [$e, ge, me, s]), Jt = (J) => {
    var we, De, xt, rt;
    if (J.key === "Escape") {
      J.preventDefault(), qe();
      return;
    }
    if (J.key === "Tab") {
      if (N) {
        if (J.preventDefault(), o === "single" && ke) {
          ee.current = !0;
          const mn = (we = Nt.current) == null ? void 0 : we.activateHighlighted();
          if (ee.current = !1, mn) {
            N(It.current ?? void 0);
            return;
          }
        }
        ke && Se(!1, !0), N(It.current ?? void 0);
        return;
      }
      if (o === "single" && ke) {
        ee.current = !0;
        const mn = (De = Nt.current) == null ? void 0 : De.activateHighlighted();
        if (ee.current = !1, mn) {
          me == null || me();
          return;
        }
      }
      ke && Se(!1, !0), me == null || me();
      return;
    }
    if (J.key === "ArrowDown" || J.key === "ArrowUp") {
      if (J.preventDefault(), !ke) {
        Ft();
        return;
      }
      (xt = Nt.current) == null || xt.moveHighlight(J.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (J.key === "Enter") {
      if (J.preventDefault(), J.stopPropagation(), on(J) || ke && ((rt = Nt.current) != null && rt.activateHighlighted())) return;
      Se(!0, !0);
      return;
    }
  }, Ve = (J) => {
    var De;
    const we = P ? J.target.value.toUpperCase() : J.target.value;
    if (Et.current = we, je(we), o === "single" && Z(we), ke || (L.current = !0, Ot.current = !1, st(!0)), o === "multiple") {
      const xt = Ut(Rp(we, t, i), Ne);
      vt.current = xt, Re(xt), (De = Nt.current) == null || De.setSelection(xt);
    }
  }, kn = () => {
    if (L.current) {
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      Se();
    }
  }, jt = oe((J, we) => {
    const De = ae.get(J.id);
    if (!De)
      return /* @__PURE__ */ A(ot, { children: [
        /* @__PURE__ */ f(Si, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: J.label })
      ] });
    const xt = !!m && (i === "label" ? Ce.has(De.label.toLowerCase()) : m.has(z(De))), rt = (h == null ? void 0 : h(De)) ?? De.badge ?? null;
    return /* @__PURE__ */ A(ot, { children: [
      d ? d(De, we.checked) : /* @__PURE__ */ A(ot, { children: [
        De.icon && /* @__PURE__ */ f("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: De.icon }),
        /* @__PURE__ */ f("span", { className: "flex-1 truncate", children: De.label }),
        rt && /* @__PURE__ */ f("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: rt }),
        p == null ? void 0 : p(De)
      ] }),
      xt && /* @__PURE__ */ f("span", { className: "shrink-0 inline-flex", title: g, "aria-label": g, children: /* @__PURE__ */ f(lc, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ae, m, Ce, i, z, h, d, p, g]), Ct = /* @__PURE__ */ f(
    Tp,
    {
      ref: Nt,
      mode: "inline",
      hideTrigger: !0,
      open: ke,
      onOpenChange: Oe,
      anchorRef: s === "morph" ? zt : nt,
      items: ce,
      groups: r,
      query: fn,
      onSelect: mt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && He[0] !== void 0 ? wi(He[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: He,
        mode: "live",
        onDraftChange: Be,
        onToggle: Le,
        onCommit: Dp,
        max: be,
        disabledIds: se,
        indicator: Ae,
        groupToken: Pe
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Ee ?? "open") === "open",
      expandableGroups: r.length > 0 && Ee === "accordion",
      groupExpandMode: "single",
      renderItem: jt,
      emptyTitle: We ? "Searching…" : V,
      emptyHint: We ? "Fetching matching records." : q,
      theme: Te,
      panelWidth: Y,
      panelMinWidth: U,
      keepAllRows: de,
      maxMenuHeight: fe,
      portalTarget: le
    }
  ), Ie = s === "chip", Wt = s === "wrap", $n = !Ie && !Wt && $, lt = !ke && !$t, hn = ke ? Ke : $t, qt = {
    ref: It,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ke ? Ke : Ie ? n.join(", ") : $t,
    disabled: E,
    readOnly: S,
    placeholder: "",
    onFocus: Ft,
    onClick: Ft,
    onChange: Ve,
    onBlur: kn,
    onKeyDown: Jt,
    autoComplete: "off",
    spellCheck: !1
  }, pn = W(5, 7, H), en = W(9, 12, H), gr = W(12, 14, H);
  if (s === "button") {
    const J = (rt) => Jt(rt), we = ke ? He : n, De = Ps(we, t, i, l, a), xt = !De;
    return /* @__PURE__ */ A(
      "div",
      {
        ref: nt,
        "data-picker-field": !0,
        className: `relative ${_}`,
        style: O,
        onMouseDown: (rt) => rt.stopPropagation(),
        onContextMenu: (rt) => {
          rt.preventDefault(), rt.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...we], items: t, display: De, open: ke, toggle: Ft }) }) : /* @__PURE__ */ A(
            Je,
            {
              ref: ht,
              variant: "outline",
              theme: Te === "dark" ? "dark" : "light",
              disabled: E,
              onClick: b ? void 0 : () => ke ? Se() : Ft(),
              onKeyDown: J,
              "data-state": ke ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ke,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && we.length > 0 ? /* @__PURE__ */ f("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: we.map((rt) => /* @__PURE__ */ f(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: $e(rt)
                  },
                  rt
                )) }) : /* @__PURE__ */ f("span", { className: `min-w-0 flex-1 truncate text-left ${xt ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: De || v }),
                /* @__PURE__ */ f(ln, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Ct
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ f(
      Oo,
      {
        expanded: ke,
        collapsedWidth: F,
        expandedWidth: ue,
        rootRef: nt,
        "data-picker-field": !0,
        className: _,
        style: O,
        trigger: c ? c({ values: [...n], items: t, display: $t, open: ke, toggle: Ft }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              disabled: E,
              tabIndex: ke ? -1 : 0,
              onClick: Ft,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${pn}px ${en}px`, fontSize: gr },
              children: [
                /* @__PURE__ */ f("span", { className: `min-w-0 flex-1 truncate ${lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: $t || v }),
                /* @__PURE__ */ f(ln, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ A("div", { ref: zt, className: "relative h-full", children: [
          /* @__PURE__ */ f(
            "input",
            {
              ...qt,
              tabIndex: ke ? 0 : -1,
              className: `${Fn("sm")} h-full w-full`
            }
          ),
          Ct
        ] })
      }
    );
  const yr = Ie ? W(5, 7, H) : 0, tn = Ie ? W(9, 12, H) : 0;
  return b ? /* @__PURE__ */ f(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${Ie ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${_}`,
      style: Ie ? { padding: `${yr}px ${tn}px`, fontSize: W(12, 14, H), ...O } : O,
      children: /* @__PURE__ */ f(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: $t,
          className: Ie ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ A(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${Ie ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Wt ? "min-h-[1lh] w-full pb-[1lh]" : $n ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${_}`,
      style: Ie ? { padding: `${yr}px ${tn}px`, fontSize: gr, ...O } : O,
      onMouseDown: (J) => J.stopPropagation(),
      onContextMenu: (J) => {
        J.preventDefault(), J.stopPropagation();
      },
      onAuxClick: Ft,
      children: [
        Ie && c ? /* @__PURE__ */ f("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: $t, open: ke, toggle: Ft }) }) : l === "chips" && !ke ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((J) => /* @__PURE__ */ f(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: $e(J)
            },
            J
          )),
          n.length === 0 && /* @__PURE__ */ f("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
        ] }) : /* @__PURE__ */ f(
          "span",
          {
            className: `pointer-events-none text-left ${Ie ? "min-w-0 flex-1 truncate" : Wt ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${lt ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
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
            style: $n ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : Ie ? { caretColor: "#2563eb", color: "transparent", paddingLeft: tn, paddingRight: tn + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        Ie && /* @__PURE__ */ f(ln, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Ct
      ]
    }
  );
}
const an = "all", Pp = "All columns", Fo = 1, zp = "glide-column-view:v1";
function Bo(n) {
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
function zr(n) {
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
function ki(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function zs(n) {
  const e = Bo(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function cn(n, e, t) {
  const r = Bo(n), i = new Map(r.map((x) => [x.key, x])), o = r.map((x) => x.key), s = new Set(o), l = r.filter((x) => x.locked).map((x) => x.key), a = new Set(l), u = new Set(r.filter((x) => x.identity && !x.locked).map((x) => x.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? zs(r), d = (x, _, O, Y, U) => {
    const ne = o.filter((I) => !a.has(I)), de = ne.filter((I) => Y.includes(I) && u.has(I)), fe = ne.filter((I) => !de.includes(I)), le = [...l, ...de, ...fe], $ = [...le];
    return Ls(
      r,
      i,
      l,
      u,
      $,
      le,
      de,
      { mode: x, order: [], visible: null, frozen: de, ...U ? { widths: U } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const x = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((O) => typeof O == "string") : [], _ = zr(c == null ? void 0 : c.widths);
    return d("all", [], null, x, _);
  }
  const h = Array.isArray(c.order) ? c.order.filter((x) => typeof x == "string") : [], p = Array.isArray(c.visible) ? c.visible.filter((x) => typeof x == "string") : [], m = Array.isArray(c.frozen) ? c.frozen.filter((x) => typeof x == "string") : [], g = zr(c.widths), v = /* @__PURE__ */ new Set([...h, ...p]), b = [], S = /* @__PURE__ */ new Set();
  for (const x of h)
    s.has(x) && !S.has(x) && (b.push(x), S.add(x));
  for (const x of p)
    s.has(x) && !S.has(x) && (b.push(x), S.add(x));
  for (const x of o)
    S.has(x) || (b.push(x), S.add(x), v.has(x) || v.add(x));
  const E = /* @__PURE__ */ new Set();
  for (const x of p) s.has(x) && E.add(x);
  for (const x of l) E.add(x);
  if (E.size === 0)
    return cn(r, zs(r));
  const w = /* @__PURE__ */ new Set();
  for (const x of m)
    u.has(x) && E.has(x) && w.add(x);
  const T = Lp(b, l, E, w, u), M = T.filter((x) => E.has(x)), P = T.filter((x) => w.has(x) && E.has(x) && !a.has(x)), j = T;
  return Ls(
    r,
    i,
    l,
    u,
    M,
    j,
    P,
    {
      mode: "custom",
      order: j,
      visible: M,
      frozen: P,
      ...g ? { widths: g } : {}
    }
  );
}
function Lp(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), a = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !a.has(d) && (l.push(d), a.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), c = n.filter((d) => !u.has(d));
  return [...o, ...l, ...c];
}
function Ls(n, e, t, r, i, o, s, l) {
  const a = new Set(i), u = new Set(s), c = new Set(t), d = o.map((b, S) => {
    const E = e.get(b);
    return E ? {
      spec: E,
      visible: a.has(b),
      frozen: u.has(b) && !c.has(b),
      orderIndex: S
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
function Gm(n, e) {
  const t = zr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function _r(n, e, t, r, i) {
  return cn(n, {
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
function Xm(n, e, t, r) {
  const i = cn(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const l = new Set(i.visibleKeys);
  s ? l.add(t) : l.delete(t);
  const a = Pi(i), u = a.filter((c) => l.has(c));
  return _r(e, a, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function Qm(n, e, t) {
  const r = cn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = Pi(r), a = l.filter((u) => o.has(u));
  return _r(e, l, a, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Op(n, e) {
  const t = cn(e, n);
  return cn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Zm(n, e, t, r) {
  const i = cn(e, n), o = i.ordered.find((S) => S.spec.key === t);
  if (!o || !o.visible || o.spec.locked) return n ?? i.layout;
  const s = new Set(i.frozenKeys), l = i.visibleKeys.filter((S) => !i.lockedKeys.includes(S) && s.has(S) === s.has(t)), a = l.indexOf(t), u = a + r;
  if (a < 0 || u < 0 || u >= l.length) return n ?? i.layout;
  const c = l[u], d = [...i.visibleKeys], h = d.indexOf(t), p = d.indexOf(c);
  if (h < 0 || p < 0) return n ?? i.layout;
  d[h] = c, d[p] = t;
  const m = Pi(i), g = new Set(i.visibleKeys);
  let v = 0;
  const b = m.map((S) => g.has(S) ? d[v++] : S);
  return _r(e, b, d, i.frozenKeys, n == null ? void 0 : n.widths);
}
function eg(n, e, t, r) {
  const i = cn(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = Pi(i);
  return _r(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function tg(n, e) {
  const t = cn(e, n), r = Bo(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return _r(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Fp() {
  return {
    id: an,
    name: Pp,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Bp(n) {
  return [Fp(), ...n.presets.map((e) => ({ ...e, layout: ki(e.layout) }))];
}
function Ya(n) {
  return Bp({ presets: [...n] });
}
let Os = 0;
function Hp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Os += 1, t = `preset-${Date.now().toString(36)}-${Os.toString(36)}`;
  while (e.has(t));
  return t;
}
function ng(n, e, t, r) {
  const i = e.trim();
  if (!i) return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((c) => c.name.trim().toLowerCase() === o), a = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== an && !n.presets.some((c) => c.id === r) ? r : Hp(n)),
    name: i,
    layout: ki(t)
  }, u = s ? n.presets.map((c) => c.id === s.id ? a : c) : [...n.presets, a];
  return { store: { ...n, presets: u }, preset: a };
}
function rg(n, e, t) {
  const r = t.trim();
  if (!r || e === an) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function ig(n, e) {
  return e === an || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function og(n, e, t) {
  if (e === an) {
    const o = Op(n.layout, t);
    return { ...n, layout: Fs(o), activePresetId: an };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = cn(t, r.layout).layout;
  return { ...n, layout: Fs(i), activePresetId: e };
}
function Fs(n) {
  const { widths: e, ...t } = n;
  return t;
}
function sg(n) {
  if (!n || n.builtin) return;
  const e = zr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function _p(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function Kp(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const lo = () => ({
  version: Fo,
  layout: null,
  activePresetId: null,
  presets: []
});
function lg() {
  return lo();
}
function Bs(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (a) => Array.isArray(a) ? a.filter((u) => typeof u == "string" && u.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), l = zr(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...l ? { widths: l } : {}
  };
}
function ag(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return lo();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return lo();
  const t = e, r = Bs(t.layout), i = [], o = /* @__PURE__ */ new Set([an]);
  if (Array.isArray(t.presets))
    for (const a of t.presets) {
      if (!a || typeof a != "object") continue;
      const u = a;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim()) continue;
      const c = Bs(u.layout);
      c && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: c }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === an || i.some((a) => a.id === s)) ? s : null;
  return { version: Fo, layout: r, activePresetId: l, presets: i };
}
function cg(n) {
  const e = {
    version: Fo,
    layout: n.layout ? ki(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: ki(t.layout) }))
  };
  return JSON.stringify(e);
}
function ug(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${zp}:${t}:${r}:${i}`;
}
function dg(n, e, t) {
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
function jp({ open: n, onClose: e, model: t }) {
  const { specs: r, resolved: i, presets: o, activePresetId: s, canResetWidths: l } = t, [a, u] = te("columns"), [c, d] = te(""), [h, p] = te(""), [m, g] = te(null), [v, b] = te(""), S = k({ columns: null, order: null, presets: null }), E = k(null), w = sr(), T = s ?? (i.layout.mode === "all" ? an : null), M = Ye(() => Ya(o), [o]);
  pe(() => {
    n && (d(""), p(""), g(null), b(""));
  }, [n]);
  const P = Ye(() => {
    const N = i.ordered.map((G) => G.spec);
    return c.trim() ? _p(N, c) : N;
  }, [i.ordered, c]), j = Ye(() => Kp(P), [P]), x = Ye(() => new Set(i.visibleKeys), [i.visibleKeys]), _ = Ye(
    () => P.filter((N) => !x.has(N.key)).map((N) => N.key),
    [P, x]
  ), O = i.hiddenCount, Y = i.visibleKeys.length, U = [
    { id: "columns", label: `Columns (${r.length})` },
    { id: "order", label: "Order" },
    { id: "presets", label: "Presets" }
  ], ne = oe((N, G) => {
    var D;
    if (N.key !== "ArrowRight" && N.key !== "ArrowLeft" && N.key !== "Home" && N.key !== "End") return;
    N.preventDefault();
    let V = G;
    N.key === "ArrowRight" ? V = (G + 1) % U.length : N.key === "ArrowLeft" ? V = (G - 1 + U.length) % U.length : N.key === "Home" ? V = 0 : V = U.length - 1;
    const q = U[V].id;
    u(q), (D = S.current[q]) == null || D.focus();
  }, [U.length]), de = oe(() => {
    _.length !== 0 && t.revealColumns(_);
  }, [_, t]), fe = oe(() => {
    const N = h.trim();
    N && (t.savePreset(N), p(""));
  }, [t, h]), le = oe((N) => {
    g(N.id), b(N.name);
  }, []), $ = oe(() => {
    if (!m) return;
    const N = v.trim();
    N && t.renamePreset(m, N), g(null), b("");
  }, [t, v, m]), I = i.visible, F = Ye(() => new Set(i.frozenKeys), [i.frozenKeys]), ue = Ye(() => new Set(i.lockedKeys), [i.lockedKeys]), C = (N) => ue.has(N.spec.key) ? "locked" : F.has(N.spec.key) ? "frozen" : "rest", X = Ye(() => {
    const N = { locked: 0, frozen: 0, rest: 0 };
    for (const G of I) N[C(G)] += 1;
    return N;
  }, [I, ue, F]), me = (N, G) => {
    if (ue.has(N.spec.key)) return !1;
    const V = C(N), q = I.filter((se) => C(se) === V), be = q.findIndex((se) => se.spec.key === N.spec.key) + G;
    return be >= 0 && be < q.length;
  }, Me = /* @__PURE__ */ A(Su, { children: [
    /* @__PURE__ */ f(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": O,
        children: O > 0 ? `${O} hidden · ${Y} of ${r.length} columns shown` : `${r.length} column${r.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ f(wr, { variant: "hero", onClick: e, children: "Done" })
  ] });
  return /* @__PURE__ */ f(
    Ml,
    {
      open: n,
      onClose: e,
      title: "Manage columns",
      icon: /* @__PURE__ */ f(Ys, { className: "w-4 h-4" }),
      width: "max-w-[720px]",
      footer: Me,
      children: /* @__PURE__ */ A("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, "data-glide-manager-tab": a, children: [
        /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ f(
            Je,
            {
              variant: "outline",
              onClick: () => t.showAll(),
              disabled: O === 0 && i.layout.mode === "all",
              icon: /* @__PURE__ */ f(ei, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all"
            }
          ),
          /* @__PURE__ */ f(
            Je,
            {
              variant: "outline",
              onClick: () => t.resetOrder(),
              icon: /* @__PURE__ */ f(Mr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset order"
            }
          ),
          l && /* @__PURE__ */ f(
            Je,
            {
              variant: "outline",
              onClick: () => t.resetWidths(),
              icon: /* @__PURE__ */ f(Mr, { className: "w-3.5 h-3.5 shrink-0" }),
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
            children: U.map((N, G) => {
              const V = a === N.id;
              return /* @__PURE__ */ f(
                "button",
                {
                  ref: (q) => {
                    S.current[N.id] = q;
                  },
                  type: "button",
                  role: "tab",
                  id: `${w}-tab-${N.id}`,
                  "aria-selected": V,
                  "aria-controls": `${w}-panel-${N.id}`,
                  tabIndex: V ? 0 : -1,
                  onClick: () => u(N.id),
                  onKeyDown: (q) => ne(q, G),
                  className: `rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${V ? "bg-[var(--ui-item-active-bg)] text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                  children: N.label
                },
                N.id
              );
            })
          }
        ),
        a === "columns" && /* @__PURE__ */ A(
          "div",
          {
            role: "tabpanel",
            id: `${w}-panel-columns`,
            "aria-labelledby": `${w}-tab-columns`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ A("div", { className: "relative min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f(Er, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      ref: E,
                      type: "text",
                      inputMode: "search",
                      value: c,
                      onChange: (N) => d(N.target.value),
                      placeholder: "Search columns, groups…",
                      "aria-label": "Search columns",
                      className: `w-full pl-8 pr-8 ${Fn("sm")}`,
                      "data-glide-column-search": !0
                    }
                  ),
                  c && /* @__PURE__ */ f(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Clear column search",
                      title: "Clear search",
                      onClick: () => {
                        var N;
                        d(""), (N = E.current) == null || N.focus();
                      },
                      className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
                      children: /* @__PURE__ */ f(jn, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                _.length > 0 && /* @__PURE__ */ A(
                  Je,
                  {
                    variant: "subtle",
                    size: "minimal",
                    onClick: de,
                    icon: /* @__PURE__ */ f(ac, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: [
                      "Reveal ",
                      _.length,
                      " hidden match",
                      _.length === 1 ? "" : "es"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ f("div", { className: "max-h-[min(48vh,460px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)]", children: j.length === 0 ? /* @__PURE__ */ A("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: [
                "No columns match “",
                c.trim(),
                "”."
              ] }) : j.map((N) => /* @__PURE__ */ A("div", { role: "group", "aria-label": N.group, "data-glide-column-group": N.group, children: [
                /* @__PURE__ */ A("div", { className: "sticky top-0 z-[1] border-b border-[color:var(--ui-border)] bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: [
                  N.group,
                  /* @__PURE__ */ f("span", { className: "ml-1.5 font-normal normal-case tracking-normal text-[color:var(--ui-text-faint)]", children: N.columns.length })
                ] }),
                N.columns.map((G) => {
                  const V = i.ordered.find((Pe) => Pe.spec.key === G.key), q = !!(V != null && V.visible), D = !!G.locked, be = !!(V != null && V.frozen), se = q && Y <= 1 && !D, Ae = D || se, Ee = !q && c.trim().length > 0;
                  return /* @__PURE__ */ A(
                    "div",
                    {
                      "data-glide-column-row": G.key,
                      "data-column-visible": q ? "true" : "false",
                      style: Ee ? { boxShadow: "inset 2px 0 0 var(--ui-accent-solid)" } : void 0,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ f(
                          vl,
                          {
                            variant: "plain",
                            checked: q,
                            disabled: Ae,
                            onChange: (Pe) => t.toggleColumn(G.key, Pe),
                            label: /* @__PURE__ */ f("span", { className: "truncate", title: G.label, children: G.label }),
                            className: "min-w-0 flex-1"
                          }
                        ),
                        !q && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" }),
                        D && /* @__PURE__ */ A("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", title: "Always shown", children: [
                          /* @__PURE__ */ f(Vo, { className: "w-3 h-3" }),
                          " Always shown"
                        ] }),
                        Ee && /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "outline",
                            size: "minimal",
                            onClick: () => t.revealColumns([G.key]),
                            "aria-label": `Reveal ${G.label}`,
                            children: "Reveal"
                          }
                        ),
                        G.identity && !D && /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            disabled: !q,
                            active: be,
                            onClick: () => t.setFrozen(G.key, !be),
                            "aria-label": be ? `Unfreeze ${G.label}` : `Freeze ${G.label}`,
                            title: be ? `Unfreeze ${G.label}` : `Freeze ${G.label}`,
                            children: be ? /* @__PURE__ */ f(Jo, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Yo, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ]
                    },
                    G.key
                  );
                })
              ] }, N.group)) }),
              c.trim() && /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Hidden fields are searched too — use Reveal to show a hidden match without moving the selected cell." })
            ]
          }
        ),
        a === "order" && /* @__PURE__ */ A(
          "div",
          {
            role: "tabpanel",
            id: `${w}-panel-order`,
            "aria-labelledby": `${w}-tab-order`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Reorder visible columns. Frozen identity columns stay pinned to the leading edge; use the pin to freeze or unfreeze." }),
              /* @__PURE__ */ f("div", { className: "max-h-[min(52vh,500px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: I.length === 0 ? /* @__PURE__ */ f("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", children: "No visible columns." }) : I.map((N, G) => {
                const V = C(N), q = G > 0 ? I[G - 1] : null, D = [];
                G === 0 ? D.push({ key: "start", label: V === "locked" ? "Always shown" : V === "frozen" ? "Frozen columns" : "Columns" }) : q && C(q) !== V && D.push({ key: V, label: V === "frozen" ? "Frozen columns" : V === "rest" ? "Columns" : "Always shown" });
                const be = N.spec.key, se = ue.has(be), Ae = F.has(be), Ee = N.spec.label, Pe = me(N, -1), xe = me(N, 1);
                return /* @__PURE__ */ A(it.Fragment, { children: [
                  D.map((Te) => /* @__PURE__ */ A(
                    "div",
                    {
                      className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
                      children: [
                        Te.label,
                        Te.key === "frozen" && X.frozen > 0 ? ` (${X.frozen})` : ""
                      ]
                    },
                    Te.key
                  )),
                  /* @__PURE__ */ A(
                    "div",
                    {
                      "data-glide-order-row": be,
                      "data-column-zone": V,
                      className: "flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)]",
                      children: [
                        /* @__PURE__ */ A("span", { className: "min-w-0 flex-1 truncate font-medium text-[color:var(--ui-text-strong)]", title: Ee, children: [
                          Ee,
                          N.spec.group && /* @__PURE__ */ f("span", { className: "ml-1.5 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: N.spec.group })
                        ] }),
                        se ? /* @__PURE__ */ A("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                          /* @__PURE__ */ f(Vo, { className: "w-3 h-3" }),
                          " Pinned"
                        ] }) : /* @__PURE__ */ A(ot, { children: [
                          N.spec.identity && /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              active: Ae,
                              onClick: () => t.setFrozen(be, !Ae),
                              "aria-label": Ae ? `Unfreeze ${Ee}` : `Freeze ${Ee}`,
                              title: Ae ? `Unfreeze ${Ee}` : `Freeze ${Ee}`,
                              children: Ae ? /* @__PURE__ */ f(Jo, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ f(Yo, { className: "w-3.5 h-3.5" })
                            }
                          ),
                          /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              disabled: !Pe,
                              onClick: () => t.moveColumn(be, -1),
                              "aria-label": `Move ${Ee} up`,
                              title: `Move ${Ee} up`,
                              children: /* @__PURE__ */ f(Vs, { className: "w-3.5 h-3.5" })
                            }
                          ),
                          /* @__PURE__ */ f(
                            Je,
                            {
                              variant: "subtle",
                              size: "minimal",
                              iconOnly: !0,
                              disabled: !xe,
                              onClick: () => t.moveColumn(be, 1),
                              "aria-label": `Move ${Ee} down`,
                              title: `Move ${Ee} down`,
                              children: /* @__PURE__ */ f(Js, { className: "w-3.5 h-3.5" })
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ] }, be);
              }) })
            ]
          }
        ),
        a === "presets" && /* @__PURE__ */ A(
          "div",
          {
            role: "tabpanel",
            id: `${w}-panel-presets`,
            "aria-labelledby": `${w}-tab-presets`,
            className: "space-y-3",
            children: [
              /* @__PURE__ */ A("div", { className: "flex flex-wrap items-end gap-2", children: [
                /* @__PURE__ */ A("label", { className: "min-w-[180px] flex-1", children: [
                  /* @__PURE__ */ f("span", { className: "mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Save current layout as" }),
                  /* @__PURE__ */ f(
                    "input",
                    {
                      type: "text",
                      value: h,
                      onChange: (N) => p(N.target.value),
                      onKeyDown: (N) => {
                        N.key === "Enter" && (N.preventDefault(), fe());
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
                    onClick: fe,
                    disabled: !h.trim(),
                    icon: /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }),
                    children: "Save preset"
                  }
                )
              ] }),
              /* @__PURE__ */ f("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Presets are personal to you and this grid (this project), stored locally — outside project history and sync. Saving with an existing preset name updates it. Widths are captured with the column layout." }),
              /* @__PURE__ */ f("div", { className: "rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: M.map((N) => {
                const G = T === N.id, V = m === N.id, q = !!N.builtin;
                return /* @__PURE__ */ f(
                  "div",
                  {
                    "data-glide-preset-row": N.id,
                    "data-preset-active": G ? "true" : "false",
                    className: "flex flex-wrap items-center gap-2 px-3 py-2 text-xs",
                    children: V ? /* @__PURE__ */ A(ot, { children: [
                      /* @__PURE__ */ f(
                        "input",
                        {
                          type: "text",
                          value: v,
                          onChange: (D) => b(D.target.value),
                          onKeyDown: (D) => {
                            D.key === "Enter" && (D.preventDefault(), $()), D.key === "Escape" && (D.preventDefault(), D.stopPropagation(), g(null));
                          },
                          "aria-label": `Rename ${N.name}`,
                          className: `min-w-[140px] flex-1 ${Fn("sm")}`,
                          autoFocus: !0
                        }
                      ),
                      /* @__PURE__ */ f(Je, { variant: "solid", size: "minimal", onClick: $, disabled: !v.trim(), children: "Save" }),
                      /* @__PURE__ */ f(Je, { variant: "subtle", size: "minimal", onClick: () => g(null), children: "Cancel" })
                    ] }) : /* @__PURE__ */ A(ot, { children: [
                      /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 items-center gap-1.5", children: [
                        /* @__PURE__ */ f("span", { className: "truncate font-medium text-[color:var(--ui-text-strong)]", children: N.name }),
                        q && /* @__PURE__ */ f("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Built-in" }),
                        G && /* @__PURE__ */ f("span", { className: "shrink-0 rounded bg-[var(--ui-item-active-bg)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]", children: "Active" })
                      ] }),
                      /* @__PURE__ */ f(
                        Je,
                        {
                          variant: G ? "subtle" : "outline",
                          size: "minimal",
                          onClick: () => t.applyPreset(N.id),
                          disabled: G,
                          icon: G ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                          children: G ? "Applied" : "Apply"
                        }
                      ),
                      !q && /* @__PURE__ */ A(ot, { children: [
                        /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => le(N),
                            "aria-label": `Rename ${N.name}`,
                            title: `Rename ${N.name}`,
                            children: /* @__PURE__ */ f(js, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ f(
                          Je,
                          {
                            variant: "danger-ghost",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => t.deletePreset(N.id),
                            "aria-label": `Delete ${N.name}`,
                            title: `Delete ${N.name}`,
                            children: /* @__PURE__ */ f(oi, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ] })
                  },
                  N.id
                );
              }) })
            ]
          }
        )
      ] })
    }
  );
}
function Hs() {
  const n = Fr(vo());
  return /* @__PURE__ */ f(Xe.Separator, { className: n.separator });
}
function fg({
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
  const c = Ht(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), h = d === "dark" ? "dark" : "light", [p, m] = te(!1), [g, v] = te(!1), { resolved: b, presets: S, activePresetId: E, canResetWidths: w } = n, T = b.hiddenCount, M = Ye(() => Ya(S), [S]), P = E ?? (b.layout.mode === "all" ? an : null), j = T > 0 ? /* @__PURE__ */ f(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: T
    }
  ) : null, x = T > 0 ? `${a} — ${T} hidden` : a, _ = oe(() => {
    m(!1), v(!0);
  }, []), O = t ? /* @__PURE__ */ A(
    Je,
    {
      theme: h,
      variant: "subtle",
      title: x,
      "aria-label": x,
      icon: /* @__PURE__ */ f(ei, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: T === 0,
      revealOnHover: T === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        j,
        /* @__PURE__ */ f(ln, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ A(
    Je,
    {
      theme: h,
      variant: "subtle",
      size: "minimal",
      title: x,
      "aria-label": x,
      icon: /* @__PURE__ */ f(ei, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        j,
        /* @__PURE__ */ f(ln, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ A("span", { className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ A(
      Hr,
      {
        open: p,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: O,
        children: [
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: _,
              icon: /* @__PURE__ */ f(Ys, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: T > 0 ? /* @__PURE__ */ A("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                T,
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
              disabled: T === 0 && b.layout.mode === "all",
              icon: /* @__PURE__ */ f(ei, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ f(
            Zn,
            {
              onClick: () => {
                n.resetOrder(), w && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ f(Mr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: w ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ f(Hs, {}),
          M.map((Y) => {
            const U = P === Y.id;
            return /* @__PURE__ */ f(
              Zn,
              {
                group: "Column views",
                selected: U,
                onClick: () => {
                  n.applyPreset(Y.id), m(!1);
                },
                trailing: U ? /* @__PURE__ */ f(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: Y.name
              },
              Y.id
            );
          }),
          e ? /* @__PURE__ */ A(ot, { children: [
            /* @__PURE__ */ f(Hs, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ f(jp, { open: g, onClose: () => v(!1), model: n })
  ] });
}
export {
  an as ALL_COLUMNS_PRESET_ID,
  Pp as ALL_COLUMNS_PRESET_NAME,
  Je as Button,
  Jm as CardSection,
  yo as CheckMark,
  vl as Checkbox,
  Am as Checklist,
  Hm as ChromeHeader,
  Bm as ContentRow,
  bm as ContextMenu,
  xm as ContextMenuDivider,
  vm as ContextMenuItem,
  wm as ContextMenuSub,
  ll as DROPDOWN_MAX_HEIGHT,
  Mm as DatePicker,
  Sm as DialogProvider,
  Zn as DropdownItem,
  Hr as DropdownMenu,
  wu as DropdownSubmenu,
  bo as DropdownThemeContext,
  hp as FONTS,
  Im as FloatingChrome,
  Em as FloatingToggle,
  mp as FontMenu,
  qm as FormatToolbar,
  zp as GLIDE_COLUMN_STORE_PREFIX,
  Fo as GLIDE_COLUMN_STORE_VERSION,
  jp as GlideColumnManagerDialog,
  fg as GlideViewMenu,
  Ge as IS_COARSE,
  Wc as IS_TOUCH_CAPABLE,
  ym as ItemManagerDropdown,
  Cm as LongPressMenuProvider,
  Rn as MORPH_EASE,
  At as MORPH_MS,
  fo as MORPH_OPACITY_MS,
  Br as MenuHighlightContext,
  Nl as MenuSearchContext,
  Ml as Modal,
  Su as ModalFooter,
  wr as ModalFooterButton,
  Ym as MorphActionField,
  kp as MorphSearchField,
  bl as NO_SELECTION_IDS,
  Vm as NumberInput,
  Um as PickerField,
  lm as PopoutWindowContext,
  Wm as RICH_TEXT_STATE_IDLE,
  Rm as RadioList,
  fp as RichTextEditor,
  bp as SCRUB_PX_PER_STEP,
  Tp as SearchMenu,
  Fm as SectionHeader,
  Om as Seg,
  di as SelectionCheck,
  yl as SelectionContext,
  wl as SelectionFooter,
  _m as StructureControls,
  ko as SubmenuContext,
  gm as TAB_PILL,
  Uu as TB_BTN,
  Vr as TB_BTN_ICON,
  Gu as TB_DANGER,
  Dl as TB_DIVIDER,
  Xu as TB_INPUT,
  Lm as TB_NUM,
  Zu as TB_PICKER,
  $m as TB_ROW_LABEL,
  Qu as TB_SEG,
  Dm as TB_TOGGLE,
  zm as TB_TOGGLE_OFF,
  Pm as TB_TOGGLE_ON,
  xl as TabFace,
  pm as ThemeProvider,
  mm as ThemeScope,
  ip as Token,
  rp as TokenChipView,
  Jr as ToolButton,
  Gn as Tooltip,
  ho as ZOOM_FROM,
  og as applyGlideColumnPreset,
  Cp as buildSearchMenuRows,
  Fp as builtInAllColumnsPreset,
  eu as buttonCloudOf,
  Lo as clampNumber,
  Yc as cloneOverlayClose,
  W as coarsePx,
  iu as countHidden,
  zs as defaultGlideColumnLayout,
  ig as deleteGlideColumnPreset,
  lg as emptyGlideColumnStore,
  jm as escapeHtml,
  Ps as formatPickerValues,
  Qs as getCoarseScale,
  Fr as getDropdownClasses,
  fm as getHardwareKeyboard,
  dm as getLastPointerType,
  Bp as glideColumnPresetList,
  ug as glideColumnStoreKey,
  sg as glidePresetWidths,
  Kp as groupGlideColumns,
  Xo as groupSelectionState,
  Ip as hasPickerMatch,
  Fn as inputCls,
  on as isImeConfirm,
  $u as isInteractiveElement,
  am as isPhoneViewport,
  Gi as isTouchLike,
  Mp as lastPickerSegment,
  Np as matchSearchItem,
  pl as menuAttributesOf,
  Ei as menuThemeOf,
  Zm as moveGlideColumn,
  rl as nearestOverlayOrigin,
  Bo as normalizeGlideColumnSpecs,
  Ka as normalizeSpaces,
  Ut as orderByCatalogue,
  nr as overlayMorphEnabled,
  ag as parseGlideColumnStore,
  Sp as parseSearchTags,
  Rp as pickerCommittedKeys,
  Mn as pickerItemKey,
  Ja as pickerItemLabel,
  Ep as pickerSegments,
  Jc as playOverlayClose,
  Vc as playOverlayOpen,
  As as preprocessTokenHtml,
  Ya as presetListFor,
  dg as remapGlideSpan,
  rg as renameGlideColumnPreset,
  tg as resetGlideColumnOrder,
  cn as resolveGlideColumns,
  wi as resolvePickerSegment,
  Ds as resolvePickerText,
  Qm as revealGlideColumns,
  bn as revealRowInScroller,
  sl as safeAreaInsets,
  Ln as sameSelection,
  ep as sanitizeRichText,
  ng as saveGlideColumnPreset,
  vp as scrubbedValue,
  _p as searchGlideColumns,
  Va as searchMenuContent,
  Zc as segModeOf,
  cg as serializeGlideColumnStore,
  cm as setCoarseScale,
  eg as setGlideColumnFrozen,
  Go as setSelected,
  Op as showAllGlideColumns,
  Gm as snapshotGlideColumnLayout,
  yp as steppedValue,
  Km as stripRichText,
  tp as stripTokenWrappers,
  Xm as toggleGlideColumn,
  ru as toggleSelected,
  $p as unknownPickerValues,
  um as useCoarse,
  po as useCoarseItemTap,
  Ze as useCoarseScale,
  En as useCoarseSize,
  uo as useCurrentDocument,
  Or as useCurrentWindow,
  km as useDialog,
  al as useDropdownPosition,
  vo as useDropdownTheme,
  hm as useHardwareKeyboard,
  Al as useInputSize,
  wo as useItemSize,
  Ht as useKitTheme,
  qc as useLastPointerType,
  Nm as useLongPressOptOut,
  So as useMenuHighlight,
  yu as useMenuSearch,
  Ti as useOverlayMorph,
  co as usePopoutWindow,
  hr as usePortalTarget,
  ml as useRevealRowOnOpen,
  gl as useSelection,
  ou as useSelectionContext,
  Yu as useSlidingPill,
  Tm as useTouchMode,
  ol as visualViewportBox
};
