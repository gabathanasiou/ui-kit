"use client";
import { jsx as h, jsxs as A, Fragment as lt } from "react/jsx-runtime";
import it, { useContext as dn, createContext as fn, useState as te, useEffect as ue, useRef as N, useCallback as ie, useLayoutEffect as Qe, useMemo as Xe, useId as sr, useImperativeHandle as Vs } from "react";
import * as Ge from "@radix-ui/react-dropdown-menu";
import { Minus as ic, Check as In, Search as Ir, X as jn, Pencil as Ys, CopyPlus as Us, Trash2 as ui, RotateCcw as Rr, Plus as Mi, ChevronRight as di, ChevronLeft as Js, ArrowUp as oc, ArrowDown as sc, ChevronDown as un, Underline as lc, Strikethrough as ac, RemoveFormatting as cc, Link as uc, ChevronUp as dc, GripVertical as fc, Anchor as hc, Lock as pc, PinOff as mc, Pin as gc, Eye as oi, Columns3 as Gs } from "lucide-react";
import { computePosition as yc, offset as Xs, flip as Zs, shift as Qs, size as bc, useFloating as vc, autoUpdate as xc } from "@floating-ui/react-dom";
import * as zn from "@radix-ui/react-dialog";
import { createPortal as Ai, flushSync as wc } from "react-dom";
import { mergeAttributes as kc, ReactNodeViewRenderer as Sc, NodeViewWrapper as Cc, useEditor as Nc, EditorContent as Tc } from "@tiptap/react";
import { PluginKey as cn, Plugin as vn, Selection as tr, TextSelection as Qt, NodeSelection as lr, AllSelection as Ec } from "@tiptap/pm/state";
import { DecorationSet as Yr, Decoration as Mc } from "@tiptap/pm/view";
import Ac from "@tiptap/starter-kit";
import Ic from "@tiptap/extension-placeholder";
import { TextStyle as Rc, FontFamily as Dc, FontSize as $c } from "@tiptap/extension-text-style";
import Lc from "@tiptap/extension-color";
import zc from "@tiptap/extension-link";
import Pc from "@tiptap/extension-underline";
import Oc from "@tiptap/suggestion";
import { Mention as Fc } from "@tiptap/extension-mention";
import { createRoot as Bc } from "react-dom/client";
const Kc = "[data-modal-stack]", _c = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Zi = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Hc = 2, jc = 4, fi = /* @__PURE__ */ new WeakMap();
function hi(n) {
  if (!n || typeof n != "object") return !1;
  const e = n;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function Wt(n) {
  if (!hi(n)) return !1;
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
function Qi(n) {
  if (!Wt(n) || !n.isConnected) return { next: [], prev: [] };
  const e = n.ownerDocument, t = Array.from(e.querySelectorAll(Zi)).filter((o) => Wt(o) && o !== n && !n.contains(o) && gn(o)), r = [], i = [];
  for (const o of t) {
    const s = n.compareDocumentPosition(o);
    s & jc ? r.push(o) : s & Hc && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Wc(n) {
  let e = null;
  if (hi(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    hi(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(_c);
  return Wt(t) ? t : Wt(e) ? e : null;
}
function qc(n) {
  return fi.get(n);
}
function Vc() {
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
function Br(n) {
  let e = n ? qc(n) : void 0;
  if (e || (e = Vc(), n && fi.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Qi(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = Wc(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    Wt(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
  }, o = () => Yc(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Yc(n) {
  var t;
  if (!n) return;
  const e = fi.get(n);
  if (e)
    try {
      (t = e.cleanup) == null || t.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, fi.delete(n);
    }
}
typeof document < "u" && Br(document);
function Uc(n, e) {
  var d, f;
  const t = Br(n), r = (p) => Wt(p) && Wt(e) && e.contains(p), i = Wt(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && gn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((p) => !!p && !r(p.el)).sort((p, m) => m.seq - p.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? gn(l.el) ? (a = l.el, { next: u, prev: c } = Qi(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Qi(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function Jc(n, e) {
  const t = n.doc, r = Br(t), i = Wt(t.activeElement) ? t.activeElement : null, o = !!i && hi(e) && e.contains(i), s = i && !o && gn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && n.openSeq < f.openSeq)) return "kept";
  }
  const l = (f) => (r.lastRestore = { el: f, openSeq: n.openSeq }, "restored");
  if (Ln(n.opener, t)) return l(n.opener);
  for (const f of n.next)
    if (Ln(f, t)) return l(f);
  for (const f of n.prev)
    if (Ln(f, t)) return l(f);
  const a = Array.from(t.querySelectorAll(Kc)).filter((f) => Wt(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), u = a[a.length - 1] ?? null;
  if (u) {
    const f = Array.from(u.querySelectorAll(Zi)).find(gn) ?? null;
    if (Ln(f, t)) return l(f);
    if (gn(u) && Ln(u, t)) return l(u);
  }
  const c = t.querySelector('main, [role="main"]');
  if (Wt(c) && gn(c)) {
    if (Ln(c, t)) return l(c);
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
  const d = Array.from(t.querySelectorAll(Zi)).find(gn) ?? null;
  return Ln(d, t) ? l(d) : "none";
}
const ho = fn(null), Gc = ho.Provider;
function Xc({ value: n, children: e }) {
  return n != null && n.document && Br(n.document), /* @__PURE__ */ h(Gc, { value: n, children: e });
}
const Cm = Object.assign(ho, {
  Provider: Xc
});
function po() {
  const n = dn(ho);
  return n != null && n.document && Br(n.document), n;
}
function gr() {
  const n = po();
  return n ? n.document.body : null;
}
function mo() {
  const n = po();
  return n ? n.document : typeof document < "u" ? document : null;
}
function Kr() {
  return po() ?? (typeof window < "u" ? window : null);
}
const yr = typeof window < "u", Ue = yr && window.matchMedia("(pointer: coarse)").matches, Zc = yr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Nm() {
  return yr && window.matchMedia("(max-width: 600px)").matches;
}
let Ii = 0.5;
const Dr = /* @__PURE__ */ new Set();
function Tm(n) {
  Ii = Math.max(0, Math.min(1, n)), Dr.forEach((e) => e());
}
function el() {
  return Ii;
}
function Em() {
  const [, n] = te(0);
  return ue(() => {
    const e = () => n((t) => t + 1);
    return Dr.add(e), () => {
      Dr.delete(e);
    };
  }, []), Ue && Ii > 0;
}
function et() {
  const [, n] = te(0);
  return ue(() => {
    const e = () => n((t) => t + 1);
    return Dr.add(e), () => {
      Dr.delete(e);
    };
  }, []), Ii;
}
function Y(n, e, t) {
  return Ue ? Math.round(n + (e - n) * t) : n;
}
function En(n, e) {
  const t = et();
  return Ue && t > 0 ? {
    padding: `${Y(n.py, e.py, t)}px ${Y(n.px, e.px, t)}px`,
    fontSize: `${Y(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function tl() {
  const n = et(), e = Ue && n > 0;
  return {
    box: e ? Y(28, 36, n) : 20,
    icon: e ? Y(16, 20, n) : 14
  };
}
function eo(n) {
  return n === "touch" || n === "pen";
}
let Zn = null;
const to = /* @__PURE__ */ new Set();
yr && window.addEventListener("pointerdown", (n) => {
  Zn = n.pointerType, to.forEach((e) => e());
}, !0);
function Mm() {
  return Zn;
}
function Qc() {
  const [, n] = te(0), e = N(Zn);
  return ue(() => {
    const t = () => {
      e.current !== Zn && (e.current = Zn, n((r) => r + 1));
    };
    return to.add(t), () => {
      to.delete(t);
    };
  }, []), Zn;
}
const nl = ["(any-hover: hover)", "(any-pointer: fine)"];
function rl() {
  return yr ? nl.some((n) => window.matchMedia(n).matches) : !1;
}
let pi = rl();
const no = /* @__PURE__ */ new Set();
function Go(n) {
  pi !== n && (pi = n, no.forEach((e) => e()));
}
var qs;
if (yr) {
  const n = () => Go(rl());
  for (const s of nl) {
    const l = window.matchMedia(s);
    (qs = l.addEventListener) == null || qs.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Go(!0));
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
function Am() {
  return pi;
}
function Im() {
  const [, n] = te(0);
  return ue(() => {
    const e = () => n((t) => t + 1);
    return no.add(e), () => {
      no.delete(e);
    };
  }, []), pi;
}
const Lt = 220, An = "cubic-bezier(0.32, 0.72, 0, 1)", go = 170, yo = 0.94;
function il(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function nr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function mi(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = il(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Lt}ms ${An}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Lt + 80));
    });
  });
}
function ol(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function sl(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return ol({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function eu(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${yo})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = sl(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Lt}ms ${An}, opacity ${go}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Lt + 60);
    });
  });
}
function tu(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = sl(e, t);
  e.style.transition = `transform ${Lt}ms ${An}, opacity ${go}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${yo})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Lt + 60);
}
function nu(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? ol({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Lt}ms ${An}, opacity ${go}ms ease`, r.style.transform = `scale(${yo})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Lt + 60));
    });
  });
}
function Ri(n) {
  const e = N(null), [t, r] = te(!1), i = N(null), o = N(0), s = ie((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const y = m.getBoundingClientRect();
      (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height }), r(!0);
      return;
    }
    const g = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !a.current) && g.style.visibility !== "hidden" && nr(f.current) && nu(g, c.current, i.current));
    });
  }, []), l = ie(() => {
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
    m && eu(p, m, c.current);
  }, [t, n.visible]), ue(() => {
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
    if (!g || !nr(f.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    tu(p, g, c.current, () => {
      var y;
      return (y = d.current) == null ? void 0 : y.call(d);
    });
  }, [n.visible]), ue(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), ue(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function ll(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function Ur(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function al(n) {
  return n ? {
    left: Ur(n, "--ui-safe-area-left"),
    right: Ur(n, "--ui-safe-area-right"),
    top: Ur(n, "--ui-safe-area-top"),
    bottom: Ur(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const ru = 384, iu = ll;
function cl({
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
  const c = Kr(), d = N(c);
  d.current = c;
  const f = N(u);
  f.current = u, Qe(() => {
    if (!t) return;
    let p = 0, m = !1;
    const g = () => {
      p || (p = requestAnimationFrame(v));
    }, v = () => {
      if (p = 0, m) return;
      const D = d.current, j = n.current, k = e.current;
      if (!D || !j || !k || !k.isConnected) return;
      const H = (r == null ? void 0 : r.current) ?? k, P = iu(D), q = al(D.document), L = {
        x: P.x + q.left,
        y: P.y + q.top,
        width: Math.max(0, P.width - q.left - q.right),
        height: Math.max(0, P.height - q.top - q.bottom)
      }, B = l ?? Number.POSITIVE_INFINITY, _ = Math.min(a, B), re = Math.max(0, k.offsetHeight - H.offsetHeight), Z = Math.max(_, Math.ceil(H.scrollHeight + re)), $ = Math.min(Z, B);
      k.style.maxHeight = `${$}px`;
      let R = $;
      const M = i == null ? void 0 : i.current;
      yc(M ? {
        getBoundingClientRect: () => ({
          left: M.left,
          top: M.top,
          width: M.width,
          height: M.height,
          right: M.left + M.width,
          bottom: M.top + M.height,
          x: M.left,
          y: M.top,
          toJSON: () => {
          }
        })
      } : j, k, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Xs(o),
          Zs({ boundary: L, padding: s, fallbackStrategy: "bestFit" }),
          Qs({ boundary: L, padding: s, mainAxis: !1 }),
          bc({
            boundary: L,
            padding: s,
            apply({ availableHeight: T }) {
              R = Math.max(_, Math.floor(Math.min(B, T))), k.style.maxHeight = `${R}px`;
            }
          })
        ]
      }).then(({ x: T, y: G, placement: le }) => {
        m || !Number.isFinite(T) || !Number.isFinite(G) || f.current({
          top: Math.round(G),
          left: Math.round(T),
          maxH: R,
          side: le.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const y = d.current, x = (y == null ? void 0 : y.document) ?? null, C = (y == null ? void 0 : y.visualViewport) ?? null, w = () => g(), E = (D) => {
      var k, H;
      const j = D.target;
      j && ((k = e.current) != null && k.contains(j) || (H = r == null ? void 0 : r.current) != null && H.contains(j)) || g();
    };
    C == null || C.addEventListener("resize", w), C == null || C.addEventListener("scroll", w), y == null || y.addEventListener("resize", w), x == null || x.addEventListener("scroll", E, { capture: !0, passive: !0 });
    let S = null;
    return typeof ResizeObserver < "u" && (S = new ResizeObserver(w), n.current && S.observe(n.current), e.current && S.observe(e.current), r != null && r.current && S.observe(r.current)), () => {
      m = !0, p && cancelAnimationFrame(p), C == null || C.removeEventListener("resize", w), C == null || C.removeEventListener("scroll", w), y == null || y.removeEventListener("resize", w), x == null || x.removeEventListener("scroll", E, { capture: !0 }), S == null || S.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const ou = 14, su = 900, ul = 1e3;
let Jn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Jn = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const lu = 12;
function dl(n, e) {
  const t = Date.now() - Jn.at < ul, r = Math.hypot(e.clientX - Jn.x, e.clientY - Jn.y) <= lu, i = !!Jn.target && n.contains(Jn.target);
  return Ue && t && r && !i;
}
function fl() {
  const n = N(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && dl(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function bo(n, e = !1) {
  const t = fl(), r = N(null), i = N(0), o = (c, d, f) => {
    let p = 0;
    const m = () => {
      c.removeEventListener("click", g, !0), c.removeEventListener("pointerdown", v, !0), p && window.clearTimeout(p);
    }, g = (y) => {
      if (Math.hypot(y.clientX - d, y.clientY - f) > 14) {
        m();
        return;
      }
      y.preventDefault(), y.stopImmediatePropagation(), m();
    }, v = () => m();
    c.addEventListener("click", g, !0), c.addEventListener("pointerdown", v, !0), p = window.setTimeout(m, 600);
  }, s = (c) => {
    !Ue || e || c.pointerType !== "touch" || (r.current = { x: c.clientX, y: c.clientY, t: Date.now(), doc: c.currentTarget.ownerDocument });
  }, l = (c) => {
    if (!Ue || e || c.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > ou) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > su) return;
    i.current = Date.now();
    const f = c.currentTarget;
    n(), f.click(), o(d.doc, c.clientX, c.clientY);
  }, a = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < ul;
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
function hl(n) {
  return qn == null || qn(), qn = n, () => {
    qn === n && (qn = null);
  };
}
const pl = fn(null);
function vo(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function xo({ theme: n, children: e }) {
  return /* @__PURE__ */ h(pl.Provider, { value: n, children: e });
}
function Rm({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Kt();
  return /* @__PURE__ */ h(xo, { theme: vo({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function Dm({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = Kt(), a = vo({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ h(xo, { theme: a, children: /* @__PURE__ */ h(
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
function Kt() {
  return dn(pl);
}
function Di(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function ml(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = Di(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function au(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function cu(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function uu(n) {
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
  const r = t ?? uu(n);
  if (!r || !r.contains(n)) return;
  const i = n.getBoundingClientRect(), o = r.getBoundingClientRect();
  if (e === "center") {
    r.scrollTop += i.top + i.height / 2 - (o.top + o.height / 2);
    return;
  }
  const s = getComputedStyle(n), l = parseFloat(s.scrollMarginBlockStart || s.scrollMarginTop || "0") || 0, a = parseFloat(s.scrollMarginBlockEnd || s.scrollMarginBottom || "0") || 0;
  i.top - l < o.top ? r.scrollTop -= o.top - (i.top - l) : i.bottom + a > o.bottom && (r.scrollTop += i.bottom + a - o.bottom);
}
function gl({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = N(!1), s = N(!1), l = N(!1), a = N({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = ie(() => {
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
  }, [n]), ue(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: f } = a.current;
      bn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const du = [];
function Zt(n, e) {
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
function fu(n, e, t, r = {}) {
  var o;
  const i = Zt(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Zt([...i, e], t);
}
function Xo(n, e, t, r, i = {}) {
  const o = Zt(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Zt([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Zt([...o, ...c], r);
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
function yl(n) {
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
  } = n, [f, p] = te(() => Zt(t, r)), m = Xe(() => new Set(s ?? []), [s]), g = Xe(() => new Set(f), [f]), v = o !== void 0 && f.length >= o, y = !Pn(f, t), x = ie((H) => {
    if (m.has(H)) return;
    const P = g.has(H), q = fu(f, H, r, { max: o, disabledIds: s });
    Pn(q, f) || (p(q), d == null || d(q), c == null || c(H, !P));
  }, [f, g, m, r, o, s, c, d]), C = ie((H) => {
    const P = H.filter((B) => !m.has(B)), q = Zo(f, P), L = Xo(f, P, q !== "all", r, { max: o, disabledIds: s });
    Pn(L, f) || (p(L), d == null || d(L));
  }, [f, m, r, o, s, d]), w = ie((H, P = i ?? r) => {
    const q = Xo(f, P, H, r, { max: o, disabledIds: s });
    Pn(q, f) || (p(q), d == null || d(q));
  }, [f, i, r, o, s, d]), E = ie(() => {
    f.length !== 0 && (p([]), d == null || d([]));
  }, [f, d]), S = ie((H) => {
    p(Zt(H ?? t, r));
  }, [t, r]), D = ie(() => !u || Pn(f, t) ? !1 : (u(Zt(f, r)), !0), [u, f, t, r]), j = ie(() => !a || Pn(f, t) ? !1 : (a(Zt(f, r)), !0), [a, f, t, r]), k = ie((H) => Zo(f, H), [f]);
  return {
    mode: e,
    indicator: l,
    draft: f,
    count: f.length,
    max: o,
    atMax: v,
    dirty: y,
    hiddenCount: hu(f, r, i),
    isSelected: (H) => g.has(H),
    isDisabled: (H) => m.has(H),
    canToggle: (H) => !m.has(H) && (g.has(H) || !v),
    toggle: x,
    toggleGroup: C,
    setAll: w,
    clear: E,
    reset: S,
    commit: D,
    flush: j,
    cancel: S,
    groupState: k
  };
}
const bl = fn(null), pu = () => dn(bl), vl = du;
function wo({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ h(
    "span",
    {
      className: `ui-check-indicator ${n || r ? "ui-check-indicator-checked" : ""} ${t === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ A("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ h("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function xl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", f = et(), p = Y(16, 20, f), m = Y(12, 14, f), g = Y(12, 14, f), v = Y(12, 16, f), y = Y(10, 12, f), x = Y(8, 10, f);
  return /* @__PURE__ */ A(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: x, padding: d ? `${y}px ${v}px` : void 0 },
      onClick: (w) => w.stopPropagation(),
      ...l ? { "data-theme": l } : {},
      children: [
        /* @__PURE__ */ h(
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
        d ? /* @__PURE__ */ h(wo, { checked: n, size: p, tone: u }) : /* @__PURE__ */ h("span", { className: "ui-checkbox-box", style: { width: p, height: p }, "aria-hidden": !0, children: n && /* @__PURE__ */ h("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ h("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ h("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Qo = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", mu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", gu = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", yu = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", bu = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", vu = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", xu = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function wu(n) {
  if (!it.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function wl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && Ue, d = c ? " delay-200" : "", f = c ? bu : mu, p = c ? vu : gu, m = c ? xu : yu, g = u && !t, v = !!e, y = r || !v, x = !g || v && !r, C = wu(n), [w, E] = te({ sig: C, node: n }), [S, D] = te(null);
  C !== w.sig && (E({ sig: C, node: n }), D(w.node)), ue(() => {
    if (S == null) return;
    const k = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(k);
  }, [S]);
  const j = S == null ? n : /* @__PURE__ */ A("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ h("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: S }, `out:${w.sig}`),
    /* @__PURE__ */ h("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${C}`)
  ] });
  return u ? /* @__PURE__ */ A(lt, { children: [
    g ? /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Qo}${d} ${x ? `grid-cols-[1fr] ${p}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ h("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: j }) }) : /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: j }),
    /* @__PURE__ */ h("span", { "data-kit-label": !0, className: `grid min-w-0 ${Qo}${d} ${y ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ h("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ h(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${y ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${y ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ A("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ h("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ h("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ h(lt, { children: a });
}
const $m = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function ot({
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
  type: v = "button",
  children: y,
  onClick: x,
  onPointerDown: C,
  onPointerUp: w,
  onPointerCancel: E,
  disabled: S,
  ...D
}) {
  const j = Kt(), k = e ?? (j == null ? void 0 : j.mode) ?? "light", H = t ?? cu(j), P = En({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), q = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), L = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), B = "", _ = "", re = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, Z = "rounded", $ = "rounded-[var(--ui-radius-btn)]", R = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, M = {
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
  }, ee = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, T = {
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
  }, G = { base: `${_} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, le = {
    light: {
      subtle: { base: `${B} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${_} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: G,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${B} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${B} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${B} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${_} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: G,
      outline: {
        base: `${B} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${B} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ee = D["data-state"] === "open", ne = le[k][n], Ce = n === "primary" || n === "solid" ? q : n.startsWith("tab") ? L : P, de = Ue ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, fe = Y(6, 8, et()), O = Y(28, 40, et()), Ne = H === "emerald" ? "emerald" : H ? "blue" : null, pe = t === "emerald" ? "emerald" : t ? "blue" : (j == null ? void 0 : j.identityAccent) ?? "zinc", $e = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Be = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let De;
  if (n === "tab") {
    const F = R[k];
    De = `${Z} ${r ? Ne ? M[Ne].active : F.active : Ne ? M[Ne][k === "light" ? "inactiveLight" : "inactiveDark"] : F.inactive}`;
  } else if (n === "tab-header") {
    const F = Ne ? r ? T[Ne].active : T[Ne].inactive : r ? ee.active : ee.inactive;
    De = `${Z} ${F} ${Ee ? Ne ? T[Ne].open : ee.open : ""}`;
  } else
    De = `${$} ${ne.base} ${Ee ? ne.open : ""}`, r && (De = `${De} ${i === "neutral" ? $e : Be[i]}`);
  const be = !!d && !o, Fe = o ? { width: O, height: O, padding: 0, gap: 0 } : s === "minimal" ? { ...de, gap: be ? 0 : fe } : { ...Ce, gap: be ? 0 : fe }, K = bo(() => {
  }, S);
  return /* @__PURE__ */ h(
    "button",
    {
      type: v,
      "data-mode": k,
      "data-accent": j == null ? void 0 : j.accent,
      "data-surface": j == null ? void 0 : j.surface,
      "data-identity-accent": pe,
      className: `${re} ${o ? "justify-center" : ""} ${be ? "group" : ""} ${De} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: Fe,
      disabled: S,
      onPointerDown: (F) => {
        K.onPointerDown(F), C == null || C(F);
      },
      onPointerUp: (F) => {
        K.onPointerUp(F), w == null || w(F);
      },
      onPointerCancel: (F) => {
        K.onPointerCancel(), E == null || E(F);
      },
      onClick: (F) => x == null ? void 0 : x(F),
      ...D,
      children: o ? y : /* @__PURE__ */ h(
        wl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: p,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: fe,
          reserve: u,
          roll: c,
          children: y
        }
      )
    }
  );
}
function gi({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = et(), l = i ?? Y(14, 18, s);
  return r === "check" ? /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ h(ic, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ h(In, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ h(wo, { checked: n, indeterminate: e, size: l })
    }
  );
}
function kl({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = et(), u = Y(10, 14, a), c = Y(6, 9, a), d = Y(11, 13, a), f = s === "light" ? "light" : "dark", p = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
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
        o && /* @__PURE__ */ h(
          ot,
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
          ot,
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
function an(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const ko = fn("dark"), So = () => dn(ko), Co = fn({ "data-theme": "dark" }), ku = () => dn(Co);
function No() {
  const n = et();
  return {
    padding: `${Y(8, 12, n)}px ${Y(12, 16, n)}px`,
    fontSize: `${Y(12, 14, n)}px`,
    lineHeight: `${Y(18, 22, n)}px`
  };
}
function Su() {
  const n = et();
  return {
    paddingLeft: `${Y(12, 16, n) + Y(10, 14, n)}px`
  };
}
function Sl() {
  const n = et();
  return {
    padding: `${Y(6, 9, n)}px ${Y(12, 16, n)}px ${Y(2, 3, n)}px`,
    fontSize: `${Y(10, 11, n)}px`,
    lineHeight: `${Y(14, 16, n)}px`
  };
}
const Cu = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", es = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Nu = (n) => n ? "text-xs" : "text-[10px]";
function _r(n) {
  const e = Ue && el() > 0;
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
    headerPad: es(e),
    headerText: `${es(e)} font-semibold uppercase tracking-wider ${Nu(e)} ui-label`,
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
function Cl(n) {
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
const To = fn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Hr = fn(null), Eo = () => dn(Hr), Nl = fn({ query: "", setQuery: () => {
} }), Tu = () => dn(Nl), Tl = fn(null), Eu = () => dn(Tl), Mu = () => !0;
function $i(n) {
  const e = N([]), [t, r] = te(-1), [i, o] = te(!1), [s, l] = te(0), a = ie((f) => (e.current = [...e.current, f], l((p) => p + 1), () => {
    e.current = e.current.filter((p) => p !== f), l((p) => p + 1);
  }), []), u = ie((f, p) => {
    r(f), o(p === "pointer");
  }, []), c = ie(() => {
    o((f) => f && (r(-1), !1));
  }, []);
  return Xe(() => ({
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
function El(n) {
  const e = Eo(), t = N(e);
  t.current = e;
  const r = N(null);
  ue(() => {
    var a, u;
    const l = { label: n.label(), activate: n.activate, group: ((a = n.group) == null ? void 0 : a.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  } };
}
function Mo(n, e, t, r) {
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
    var g, v, y, x, C, w;
    if (!s.current) return;
    const d = (g = l.current) == null ? void 0 : g.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const f = c.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const E = (y = (v = l.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : y.call(v, c);
      (!!((x = l.current) != null && x.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), E && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const E = c.key === "ArrowDown" ? 1 : -1, S = (i.current + E + m.length) % m.length;
        o.current.setHighlighted(S, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const E = i.current;
        E >= 0 && E < m.length && m[E].submenu && m[E].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (w = (C = l.current) == null ? void 0 : C.onCloseSub) == null || w.call(C);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const E = i.current;
        E >= 0 && E < m.length && m[E].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const E = Date.now(), S = (E - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: S, time: E }, !S) return;
        const D = i.current + 1;
        for (let j = 0; j < m.length; j++) {
          const k = (D + j) % m.length;
          if (m[k].label.toLowerCase().startsWith(S)) {
            o.current.setHighlighted(k, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Ao(n, e, t, r, i, o, s) {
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
      const v = p.target;
      if (v && v.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(p.key === "ArrowDown" || p.key === "ArrowUp" || p.key === "ArrowLeft" || p.key === "ArrowRight" || p.key === "Enter" || p.key === " " || p.key.length === 1 && !p.ctrlKey && !p.metaKey && !p.altKey) || (p.preventDefault(), p.stopImmediatePropagation(), t.current(p));
  });
}
function Io(n, e) {
  const t = N(n);
  t.current = n;
  const r = N(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function Jr({ edge: n, show: e }) {
  return /* @__PURE__ */ h(
    "div",
    {
      "data-menu-scroll-cue": n,
      "data-show": e ? "true" : "false",
      className: `ui-menu-scroll-cue${n === "top" ? " ui-menu-scroll-cue--top" : ""}`,
      "aria-hidden": !0
    }
  );
}
function jr({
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
  searchValue: v,
  onSearchValueChange: y,
  multiple: x
}) {
  const C = Kt(), w = ml(s, C), E = w.theme, [S, D] = te([]), [j, k] = te(null), H = gr(), P = mo(), q = N(null), L = N(null), B = N(n);
  B.current = n;
  const [_, re] = te(n), [Z, $] = te(""), R = f && v !== void 0, M = R ? v : Z, ee = R ? y ?? (() => {
  }) : $, T = N(v ?? "");
  ue(() => {
    n || (T.current = v ?? "");
  }, [n, v]);
  const G = R && M === T.current ? "" : M, le = sr(), Ee = N(null), ne = et(), Ce = {
    padding: `${Y(8, 12, ne)}px ${Y(12, 16, ne)}px`,
    fontSize: `${Y(12, 14, ne)}px`
  }, [de, fe] = te(0), O = f && !R;
  ue(() => {
    var Oe;
    if (!O || !n) return;
    const z = (Oe = L.current) == null ? void 0 : Oe.querySelector("[data-menu-items]");
    if (!z) return;
    const U = () => fe(z.offsetWidth - z.clientWidth);
    U();
    const ke = new ResizeObserver(U);
    return ke.observe(z), () => ke.disconnect();
  }, [n, O, M]);
  const Ne = Xe(() => {
    if (!f) return;
    const z = G.trim().toLowerCase();
    return z ? (U) => {
      var ke;
      return g ? g(z, U.label, U.group) : U.label.toLowerCase().includes(z) || (((ke = U.group) == null ? void 0 : ke.toLowerCase().includes(z)) ?? !1);
    } : Mu;
  }, [G, f, g]), pe = $i(Ne), $e = f && G.trim() !== "" && pe.items.length === 0, Be = !!x, De = O || Be, be = pe.allItems.map((z) => z.itemId).filter((z) => !!z), Fe = pe.items.map((z) => z.itemId).filter((z) => !!z), K = yl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? vl,
    itemIds: be,
    visibleIds: Fe,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), F = N(K.reset);
  F.current = K.reset;
  const we = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(K.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${K.count}`;
  ue(() => {
    if (n)
      return re(!0), R || $(""), pe.setHighlighted(d ?? -1, "keyboard"), F.current(), hl(() => {
        t == null || t(!1), e == null || e();
      });
    D([]);
  }, [n, d, t, e]), ue(() => {
    if (!n || !P) return;
    const z = (U) => {
      if (U.pointerType !== "touch") return;
      const ke = U.target;
      ke && (L.current && L.current.contains(ke) || q.current && q.current.contains(ke) || ke instanceof Element && ke.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return P.addEventListener("pointerdown", z, { capture: !0 }), () => P.removeEventListener("pointerdown", z, { capture: !0 });
  }, [n, P, t, e]);
  const ae = ie(() => {
    const z = q.current;
    if (!z) return null;
    const U = z.getBoundingClientRect();
    return { left: U.left, top: U.top, width: U.width, height: U.height };
  }, []), Ae = Ri({
    visible: n,
    morph: a,
    anchor: ae,
    onClosed: () => re(!1)
  }), Se = N(() => {
  }), ve = N(() => {
  }), tt = N(() => {
  }), Ve = ie((z) => {
    if (z.key === "Enter") {
      if (an(z)) return !0;
      const U = pe.highlightedIndex, ke = pe.items[U >= 0 ? U : 0];
      return ke == null || ke.activate(), !0;
    }
    return z.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [pe, t, e]);
  Mo(n && S.length === 0, pe, Se, {
    onFieldKey: Ve,
    onSelectAll: Be ? () => K.setAll(!0) : void 0
  }), Io(n, ve), Ao(n, pe, Se, L, S.length > 0, tt, {
    ignoreFields: R,
    selectAll: Be
  });
  const Ke = N(null), pt = ie((z) => {
    var U;
    if (z) {
      z.addEventListener("keydown", Se.current, { capture: !0 }), z.addEventListener("wheel", ve.current, { passive: !1 });
      const ke = z.ownerDocument;
      Ke.current = ke, ke.addEventListener("keydown", tt.current, { capture: !0 }), kt(!0);
    } else
      (U = Ke.current) == null || U.removeEventListener("keydown", tt.current, { capture: !0 }), Ke.current = null, kt(!1);
    L.current = z, Ae(z);
  }, [Ae]), [st, V] = te({ top: 0, left: 0, maxH: ru, side: "bottom", ready: !1 }), [Q, He] = te(0), [Te, kt] = te(!1);
  ue(() => {
    n && q.current && He(q.current.getBoundingClientRect().width);
  }, [n]), cl({
    anchorRef: q,
    panelRef: L,
    open: n && Te,
    maxHeight: c,
    onPosition: V
  });
  const [yt, Je] = te({ top: !1, bottom: !1 });
  ue(() => {
    if (!n || !Te) {
      Je((mt) => mt.top || mt.bottom ? { top: !1, bottom: !1 } : mt);
      return;
    }
    const z = L.current;
    if (!z) return;
    const U = De ? z.querySelector("[data-menu-items]") : z;
    if (!U) return;
    const ke = (mt, vt) => {
      Je((qt) => qt.top === mt && qt.bottom === vt ? qt : { top: mt, bottom: vt });
    }, Oe = () => {
      ke(
        U.scrollTop > 1,
        U.scrollTop + U.clientHeight < U.scrollHeight - 1
      );
    };
    Oe(), U.addEventListener("scroll", Oe, { passive: !0 });
    const Le = typeof ResizeObserver < "u" ? new ResizeObserver(Oe) : null;
    Le == null || Le.observe(U);
    const Et = typeof MutationObserver < "u" ? new MutationObserver(Oe) : null;
    Et == null || Et.observe(U, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const ct = U.ownerDocument.defaultView;
    return ct == null || ct.addEventListener("resize", Oe), () => {
      U.removeEventListener("scroll", Oe), Le == null || Le.disconnect(), Et == null || Et.disconnect(), ct == null || ct.removeEventListener("resize", Oe);
    };
  }, [n, Te, De, st.maxH, st.ready, st.top, st.left, Z]), ue(() => {
    var z;
    if (st.ready && n) {
      if (f) {
        (z = Ee.current ?? q.current) == null || z.focus();
        return;
      }
      const U = L.current;
      U && U.ownerDocument.activeElement !== U && !U.contains(U.ownerDocument.activeElement) && U.focus();
    }
  }, [st.ready, n, f]), ue(() => {
    if (!n || !f) return;
    if (pe.items.length === 0) {
      pe.highlightedIndex !== -1 && pe.setHighlighted(-1, "keyboard");
      return;
    }
    const z = pe.highlightedIndex;
    (z < 0 || z >= pe.items.length) && pe.setHighlighted(0, "keyboard");
  }, [n, M, f, pe.items.length]), Qe(() => {
    var U;
    if (!n || pe.highlightedIndex < 0 || pe.pointerDriven) return;
    const z = (U = L.current) == null ? void 0 : U.querySelector(`[data-ei="${pe.highlightedIndex}"]`);
    bn(z, "nearest");
  }, [n, pe.highlightedIndex, pe.pointerDriven]);
  const at = ie((z) => {
    if (!(!z && !B.current)) {
      if (!z && _t.current) {
        if (R) return;
        nt.current = !0;
      }
      t ? t(z) : z || e == null || e();
    }
  }, [t, e]), Mt = N(_);
  Mt.current = _;
  const _t = N(!1), nt = N(!1), Ht = ie(() => {
    if (!B.current && Mt.current) {
      if (nt.current) {
        nt.current = !1, _t.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), Ze = it.isValidElement(r) ? r : null, Rt = N(!1), Ot = ie(() => {
    const z = q.current;
    z && (Rt.current = !0, z.focus(), setTimeout(() => {
      Rt.current = !1;
    }, 0));
  }, []), bt = Ze ? it.cloneElement(Ze, {
    ref: (z) => {
      q.current = z;
      const U = Ze.props.ref;
      typeof U == "function" ? U(z) : U && (U.current = z);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...R ? { type: Ze.props.type ?? "text" } : {},
    ...R ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${le}-content` : void 0,
      "aria-activedescendant": n && pe.highlightedIndex >= 0 ? `${le}-opt-${pe.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (z) => {
      var U, ke;
      (ke = (U = Ze.props).onPointerDownCapture) == null || ke.call(U, z), _t.current = !0, nt.current = !1, setTimeout(() => {
        _t.current = !1;
      }, 0);
    },
    onPointerDown: (z) => {
      var U, ke;
      if ((ke = (U = Ze.props).onPointerDown) == null || ke.call(U, z), R) {
        z.preventDefault();
        const Oe = B.current;
        Oe || t == null || t(!0);
        const Le = q.current;
        Le == null || Le.focus(), !Oe && Le instanceof HTMLInputElement && Le.select();
      } else !B.current && Mt.current && !nt.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (z) => {
      var U, ke;
      (ke = (U = Ze.props).onKeyDownCapture) == null || ke.call(U, z), R && z.key === " " && z.stopPropagation();
    },
    onClick: (z) => {
      var U, ke;
      (ke = (U = Ze.props).onClick) == null || ke.call(U, z), Ht();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (z) => {
      var U, ke;
      if (Rt.current) {
        Rt.current = !1;
        return;
      }
      (ke = (U = Ze.props).onFocus) == null || ke.call(U, z);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (z) => {
      var ke, Oe, Le, Et;
      if ((Oe = (ke = Ze.props).onBlur) == null || Oe.call(ke, z), !R || !B.current) return;
      const U = z.relatedTarget;
      U && ((Le = L.current) != null && Le.contains(U) || (Et = q.current) != null && Et.contains(U)) || setTimeout(() => {
        var vt;
        const ct = q.current;
        if (!ct || !B.current) return;
        const mt = ct.ownerDocument.activeElement;
        mt && (ct.contains(mt) || (vt = L.current) != null && vt.contains(mt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (z) => {
      var U, ke;
      if ((ke = (U = Ze.props).onKeyDown) == null || ke.call(U, z), !(!R || !B.current)) {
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
  }) : r, Dt = /* @__PURE__ */ A("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ A("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      G.trim(),
      "”"
    ] }),
    /* @__PURE__ */ h("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Ft = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${De ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return /* @__PURE__ */ A(Ge.Root, { open: n || _, onOpenChange: at, modal: !1, children: [
    /* @__PURE__ */ h(Ge.Trigger, { asChild: !0, children: bt }),
    /* @__PURE__ */ h(Ge.Portal, { container: H ?? void 0, children: /* @__PURE__ */ h(ko.Provider, { value: E, children: /* @__PURE__ */ h(Co.Provider, { value: w.attrs, children: /* @__PURE__ */ h(To.Provider, { value: { chain: S, setChain: D, morph: a, keyboardOpened: j, setKeyboardOpened: k }, children: /* @__PURE__ */ h(Hr.Provider, { value: pe, children: /* @__PURE__ */ h(Nl.Provider, { value: { query: M, setQuery: ee }, children: /* @__PURE__ */ h(bl.Provider, { value: Be ? K : null, children: /* @__PURE__ */ h(Tl.Provider, { value: le, children: /* @__PURE__ */ A(
      Ge.Content,
      {
        id: `${le}-content`,
        ref: pt,
        tabIndex: R ? void 0 : -1,
        ...w.attrs,
        "data-ui-fixed": !0,
        className: `${Ft} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: st.left,
          top: st.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : Q || void 0,
          maxHeight: st.maxH,
          visibility: st.ready ? "visible" : "hidden"
        },
        onPointerLeave: pe.pointerLeave,
        onPointerDownOutside: (z) => {
          const U = z.target;
          U != null && U.closest('[role="menu"], [data-radix-menu-content]') && z.preventDefault(), U && q.current && q.current.contains(U) && z.preventDefault();
        },
        onInteractOutside: (z) => {
          z.type === "dismissableLayer.focusOutside" && S.length > 0 && z.preventDefault();
        },
        onFocusCapture: R ? (z) => {
          z.target === z.currentTarget && (z.stopPropagation(), Ot());
        } : void 0,
        onFocusOutside: R ? (z) => {
          var ke;
          const U = z.target;
          U && (U === q.current || (ke = q.current) != null && ke.contains(U)) && z.preventDefault();
        } : void 0,
        onCloseAutoFocus: R ? (z) => {
          z.preventDefault(), Ot();
        } : void 0,
        children: [
          O && /* @__PURE__ */ h("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: de }, children: /* @__PURE__ */ A("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Ce, children: [
            m !== null && /* @__PURE__ */ h("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ h(Ir, {}) : m }),
            /* @__PURE__ */ h(
              "input",
              {
                ref: Ee,
                value: M,
                onChange: (z) => ee(z.target.value),
                placeholder: p ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            M ? /* @__PURE__ */ h(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (z) => z.stopPropagation(),
                onClick: () => {
                  var z;
                  ee(""), (z = Ee.current) == null || z.focus();
                },
                children: /* @__PURE__ */ h(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ h("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          De ? /* @__PURE__ */ A("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ h(Jr, { edge: "top", show: yt.top }),
            l,
            $e && Dt,
            /* @__PURE__ */ h(Jr, { edge: "bottom", show: yt.bottom })
          ] }) : /* @__PURE__ */ A(lt, { children: [
            /* @__PURE__ */ h(Jr, { edge: "top", show: yt.top }),
            l,
            $e && Dt,
            /* @__PURE__ */ h(Jr, { edge: "bottom", show: yt.bottom })
          ] }),
          Be && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ h(
            kl,
            {
              count: K.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : K.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: E,
              onClear: K.clear,
              hero: {
                label: we,
                onClick: () => {
                  K.commit(), at(!1);
                },
                disabled: K.count === 0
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
  const l = bo(() => o(n.id));
  return /* @__PURE__ */ h(
    Ge.Item,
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
function Lm({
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
  align: v,
  label: y,
  header: x,
  itemLabel: C,
  trigger: w,
  minItems: E = 1,
  itemRender: S,
  morph: D = !0,
  contentClassName: j
}) {
  const k = _r(), H = No(), [P, q] = te(null), [L, B] = te(""), _ = N(L);
  _.current = L;
  const re = N(null), Z = N(null), [$, R] = te(null), M = ie((ne) => {
    Z.current = ne, R(ne);
  }, []), ee = gl({
    open: n,
    scroller: () => Z.current,
    row: () => {
      var ne;
      return ((ne = Z.current) == null ? void 0 : ne.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ue(() => {
    if (!n) return;
    const ne = (de) => {
      var De, be;
      const fe = de.target;
      if (fe && fe.closest("input, textarea, [contenteditable]")) {
        if (P && fe === re.current)
          if (de.key === "Enter") {
            if (de.preventDefault(), de.stopImmediatePropagation(), an(de)) return;
            G();
          } else de.key === "Escape" && (de.preventDefault(), de.stopImmediatePropagation(), le());
        return;
      }
      const O = (De = Z.current) == null ? void 0 : De.closest(".ui-menu");
      if (!O || !O.contains(de.target)) return;
      const Ne = O.ownerDocument, pe = [...O.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], $e = [...O.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Be = [...pe, ...$e];
      if (de.key === "ArrowDown" || de.key === "ArrowUp") {
        de.preventDefault(), de.stopImmediatePropagation();
        const Fe = Ne.activeElement;
        let K = Fe ? Be.indexOf(Fe) : -1;
        if (K < 0 && Fe) {
          const Ae = Fe.closest("[data-im-row]"), Se = Ae == null ? void 0 : Ae.querySelector('[role="menuitem"]:first-child');
          Se && (K = pe.indexOf(Se));
        }
        const F = de.key === "ArrowDown" ? 1 : -1, we = K < 0 ? F === 1 ? 0 : Be.length - 1 : (K + F + Be.length) % Be.length, ae = Be[we];
        ae == null || ae.focus({ preventScroll: !0 }), bn((ae == null ? void 0 : ae.closest("[data-im-row]")) ?? ae, "nearest", Z.current);
        return;
      }
      if (de.key === "ArrowLeft" || de.key === "ArrowRight") {
        const Fe = Ne.activeElement, K = Fe == null ? void 0 : Fe.closest("[data-im-row]");
        if (!K) return;
        de.preventDefault(), de.stopImmediatePropagation();
        const F = [...K.querySelectorAll('[role="menuitem"]')].slice(1);
        if (F.length === 0) return;
        const we = Fe && K.contains(Fe) ? F.indexOf(Fe) : -1, ae = de.key === "ArrowRight" ? 1 : -1, Ae = we < 0 ? 0 : (we + ae + F.length) % F.length;
        (be = F[Ae]) == null || be.focus({ preventScroll: !0 });
        return;
      }
    }, Ce = ($ == null ? void 0 : $.ownerDocument) ?? null;
    return Ce == null || Ce.addEventListener("keydown", ne, { capture: !0 }), () => Ce == null ? void 0 : Ce.removeEventListener("keydown", ne, { capture: !0 });
  }, [n, P, $]), ue(() => {
    if (!P) return;
    const ne = t.find((O) => O.id === P);
    ne && !L && B(ne.name);
    const Ce = requestAnimationFrame(() => {
      const O = re.current;
      O && (O.focus(), O.select());
    });
    let de = 0;
    const fe = window.setInterval(() => {
      const O = re.current;
      if (de++, !O || de > 12) {
        clearInterval(fe);
        return;
      }
      O.ownerDocument.activeElement !== O && (O.focus(), O.select());
    }, 50);
    return () => {
      cancelAnimationFrame(Ce), clearInterval(fe);
    };
  }, [P]), ue(() => {
    if (P) {
      const ne = t.find((Ce) => Ce.id === P);
      ne && !L && B(ne.name);
    }
  }, [P, t]);
  const T = (ne, Ce) => {
    q(ne), B(Ce);
  }, G = () => {
    P && _.current.trim() && o(P, _.current.trim()), q(null);
  }, le = () => {
    q(null);
  }, Ee = C || x.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ A(jr, { open: n, onOpenChange: (ne) => {
    ne ? (q(null), B("")) : (P && L.trim() && o(P, L.trim()), q(null), B("")), (!ne || !m) && e(ne);
  }, width: "w-80", theme: g, align: v, trigger: w, morph: D, contentClassName: j, children: [
    /* @__PURE__ */ h("div", { className: `shrink-0 ${k.headerText}`, children: x }),
    /* @__PURE__ */ h("div", { ref: M, "data-im-list": !0, onPointerEnter: ee.engage, onPointerDown: ee.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((ne) => {
      const Ce = ne.id === r, de = P === ne.id, fe = ne.name.trim() || "item";
      return /* @__PURE__ */ h("div", { "data-im-row": ne.id, "data-active": Ce ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${Ce || de ? k.rowActiveBg : k.rowHoverBg} ${P && !de ? "opacity-40 pointer-events-none" : ""}`, children: de ? /* @__PURE__ */ A(lt, { children: [
        /* @__PURE__ */ h("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ h(
          "input",
          {
            ref: re,
            autoFocus: !0,
            value: L,
            onChange: (O) => B(O.target.value),
            onKeyDown: (O) => {
              if (O.key === "Enter") {
                if (O.preventDefault(), O.stopPropagation(), an(O)) return;
                G();
              }
              O.key === "Escape" && (O.preventDefault(), O.stopPropagation(), le());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: H
          }
        ) }),
        /* @__PURE__ */ h(
          Ge.Item,
          {
            "aria-label": `Confirm rename ${fe}`,
            title: `Confirm rename ${fe}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${k.editConfirm}`,
            onSelect: (O) => {
              O.preventDefault(), G();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ h(In, { className: k.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ h(
          Ge.Item,
          {
            "aria-label": `Cancel rename ${fe}`,
            title: `Cancel rename ${fe}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${k.editCancel}`,
            onSelect: (O) => {
              O.preventDefault(), le();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ h(jn, { className: k.btnIcon, "aria-hidden": !0 })
          }
        )
      ] }) : /* @__PURE__ */ A(lt, { children: [
        /* @__PURE__ */ h(
          Au,
          {
            item: ne,
            isActive: Ce,
            itemSize: H,
            itemRender: S,
            closeOnSelect: p,
            onSelect: i,
            d: k
          }
        ),
        /* @__PURE__ */ h(
          Ge.Item,
          {
            "aria-label": `Rename ${fe}`,
            title: `Rename ${fe}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Ce ? k.btnActive : k.btnBase}`,
            onSelect: (O) => {
              O.preventDefault(), T(ne.id, ne.name);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ h(Ys, { className: k.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ h(
          Ge.Item,
          {
            "aria-label": `Duplicate ${fe}`,
            title: `Duplicate ${fe}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Ce ? k.btnActive : k.btnBase}`,
            onSelect: (O) => {
              O.preventDefault();
              const Ne = s(ne.id);
              Ne && T(Ne, `${ne.name} Copy`);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ h(Us, { className: k.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ h(
          Ge.Item,
          {
            "aria-label": `Delete ${fe}`,
            title: `Delete ${fe}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= E ? k.btnDisabled : Ce ? k.btnDangerActive : k.btnDanger}`,
            onSelect: (O) => {
              O.preventDefault(), l(ne.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= E,
            children: /* @__PURE__ */ h(ui, { className: k.btnIcon, "aria-hidden": !0 })
          }
        )
      ] }) }, ne.id);
    }) }),
    /* @__PURE__ */ A("div", { className: `shrink-0 ${P ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ A(lt, { children: [
        /* @__PURE__ */ h(Ge.Separator, { className: k.separator }),
        /* @__PURE__ */ A(
          Ge.Item,
          {
            className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
            onSelect: (ne) => {
              ne.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ h(Rr, { className: `${k.btnIcon} ${k.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || f) && /* @__PURE__ */ h(Ge.Separator, { className: k.separator }),
      a && /* @__PURE__ */ A(
        Ge.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (ne) => {
            ne.preventDefault();
            const Ce = a();
            Ce && T(Ce, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ h(Mi, { className: `${k.btnIcon} ${k.icon}` }),
            "New ",
            Ee
          ]
        }
      ),
      u && /* @__PURE__ */ A(
        Ge.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (ne) => {
            ne.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ h("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ h("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ A(
        Ge.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (ne) => {
            ne.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ A("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ h("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ h("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ A(
        Ge.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (ne) => {
            ne.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ h(ui, { className: `${k.btnIcon} ${k.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Qn({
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
  var R;
  So();
  const f = _r(), p = No(), m = Sl(), g = N(!1), v = N(null), y = pu(), x = !!y && d !== void 0, C = y && d !== void 0 ? y.isSelected(d) : l, w = t || (y && d !== void 0 ? !y.canToggle(d) : !1), E = () => {
    w || (y && d !== void 0 ? y.toggle(d) : n());
  }, S = bo(E, w), { myIndex: D, highlighted: j, setPointer: k, api: H } = El({
    label: () => Cl(o),
    activate: E,
    disabled: w,
    group: c,
    itemId: d
  }), { query: P } = Tu(), q = P.trim() !== "" && D < 0, L = Eu(), B = c == null ? void 0 : c.trim(), _ = !!B && D >= 0 && (D === 0 || ((R = H == null ? void 0 : H.items[D - 1]) == null ? void 0 : R.group) !== B), re = B && y ? ((H == null ? void 0 : H.items) ?? []).filter((M) => M.group === B && M.itemId).map((M) => M.itemId).filter((M) => !y.isDisabled(M)) : [], Z = y && re.length > 0 ? y.groupState(re) : "none", $ = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ A(lt, { children: [
    _ && /* @__PURE__ */ h(
      "div",
      {
        "data-menu-group": B,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${y && re.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: y && re.length > 0 ? /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${B}`,
              onMouseDown: (M) => M.preventDefault(),
              onClick: () => y.toggleGroup(re),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ h(
                gi,
                {
                  checked: Z === "all",
                  indeterminate: Z === "some",
                  indicator: y.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: B })
        ] }) : B
      }
    ),
    /* @__PURE__ */ A(
      Ge.Item,
      {
        ref: v,
        id: L && D >= 0 ? `${L}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...p, display: q ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$} ${x ? "" : l ? "ui-item-selected" : ""} ${j ? "ui-item-highlighted" : ""} ${w ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (M) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (S.takeGhost()) {
            M.preventDefault();
            return;
          }
          if (S.suppressSelect()) {
            (s || x) && M.preventDefault();
            return;
          }
          if (x) {
            M.preventDefault(), y && d !== void 0 && y.toggle(d);
            return;
          }
          s && M.preventDefault(), n();
        },
        onClick: S.onClick,
        onPointerDown: S.onPointerDown,
        onPointerUp: S.onPointerUp,
        onPointerCancel: S.onPointerCancel,
        onPointerEnter: () => {
          k(D);
        },
        onTouchStart: () => {
        },
        disabled: w,
        children: [
          x && /* @__PURE__ */ h(gi, { checked: C, disabled: w, indicator: y.indicator }),
          e && /* @__PURE__ */ h("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ h("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ h(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: a.title,
              onPointerDown: (M) => {
                M.stopPropagation(), M.preventDefault(), g.current = !0, a.onClick();
              },
              onPointerUp: (M) => M.stopPropagation(),
              onClick: (M) => {
                M.stopPropagation(), M.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function Ml({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: f } = dn(To), p = a.includes(n), m = l ?? "replace", g = Ue && m === "accordion", v = Ue && m === "replace", y = a[a.length - 1] === n;
  So();
  const x = ku(), C = gr(), w = N(null), E = N(null), S = N(null), D = N(0), j = N(0), k = N(null), [H, P] = te(p), [q, L] = te(!1), B = !p && H;
  ue(() => {
    p && P(!0);
  }, [p]);
  const _ = () => u((K) => {
    const F = K.indexOf(n);
    return F >= 0 ? K.slice(0, F) : K;
  }), re = (K, F) => {
    var tt;
    const we = (tt = w.current) == null ? void 0 : tt.ownerDocument;
    if (!we) return;
    let ae = 0;
    const Ae = () => {
      we.removeEventListener("click", Se, !0), we.removeEventListener("pointerdown", ve, !0), ae && window.clearTimeout(ae);
    }, Se = (Ve) => {
      if (Math.hypot(Ve.clientX - K, Ve.clientY - F) > 14) {
        Ae();
        return;
      }
      const Ke = Ve.target;
      if (Ke != null && Ke.closest('[role="menuitem"]')) {
        Ae();
        return;
      }
      Ve.preventDefault(), Ve.stopImmediatePropagation(), Ae();
    }, ve = () => Ae();
    we.addEventListener("click", Se, !0), we.addEventListener("pointerdown", ve, !0), ae = window.setTimeout(Ae, 600);
  }, Z = () => {
    if (v && nr(c)) {
      const K = E.current, F = S.current;
      if (K && F && K.isConnected && F.isConnected) {
        const we = K.getBoundingClientRect();
        delete F.dataset.submenuOpen, delete F.dataset.submenuInert, K.style.visibility = "hidden", mi(j, F, we);
      }
    }
    _();
  }, $ = $i(), R = Eo(), M = N(R);
  M.current = R;
  const ee = N(null);
  ue(() => {
    var F;
    const K = {
      label: e,
      activate: () => {
        f(n), u((we) => we.includes(n) ? we : [...we, n]);
      },
      submenu: !0
    };
    return ee.current = K, (F = M.current) == null ? void 0 : F.register(K);
  }, []);
  const T = R && ee.current ? R.items.indexOf(ee.current) : -1, G = T >= 0 && T === R.highlightedIndex, le = ie(() => {
    const K = w.current;
    if (!K) return null;
    const F = K.getBoundingClientRect();
    return { left: F.left, top: F.top, width: F.width, height: F.height };
  }, []), Ee = Ri({
    visible: p,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !v,
    anchor: le,
    onClosed: () => P(!1)
  }), ne = N(() => {
  }), Ce = N(() => {
  }), de = N(() => {
  });
  Mo(p && y, $, ne, {
    onCloseSub: () => {
      Z(), R && T >= 0 && R.setHighlighted(T, "keyboard");
    }
  });
  const fe = N(d);
  fe.current = d, ue(() => {
    p && (fe.current === n ? ($.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var K;
      return (K = E.current) == null ? void 0 : K.focus();
    }), f(null)) : $.setHighlighted(-1, "keyboard"));
  }, [p]), Io(p, Ce), Ao(p, $, ne, E, !y, de), ue(() => {
    if (!g || !p) return;
    const K = w.current, F = (K == null ? void 0 : K.closest("[data-submenu-panel]")) ?? (K == null ? void 0 : K.closest('[role="menu"]'));
    if (F)
      return F.dataset.submenuOpen = "accordion", () => {
        delete F.dataset.submenuOpen;
      };
  }, [g, p]);
  const [O, Ne] = te(null);
  Qe(() => {
    if (!p || !Ue || g) {
      Ne(null);
      return;
    }
    const K = w.current, F = K == null ? void 0 : K.closest('[role="menu"]');
    if (!K || !F) return;
    S.current = F;
    const we = K.getBoundingClientRect(), ae = F.getBoundingClientRect(), Ae = parseInt(getComputedStyle(F).zIndex, 10) || 0;
    Ne({
      presentation: "replace",
      sideOffset: ae.left - we.right,
      alignOffset: ae.top - we.top,
      width: ae.width,
      childZ: Ae + 2
    }), F.dataset.submenuOpen = "replace", E.current && nr(c) && (E.current.style.visibility = "hidden");
    const Se = window.setTimeout(() => {
      F.isConnected && (F.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(Se), delete F.dataset.submenuOpen, delete F.dataset.submenuInert, S.current === F && (S.current = null);
    };
  }, [p, m]), Qe(() => {
    if (!p || !v || !O || !q || !nr(c)) return;
    const K = E.current, F = S.current;
    if (!K || !F) return;
    K.style.visibility = "hidden";
    let we = 0, ae = 0;
    return we = requestAnimationFrame(() => {
      ae = requestAnimationFrame(() => {
        if (!K.isConnected || !F.isConnected) return;
        const Ae = F.getBoundingClientRect();
        !Ae.width || !Ae.height || (K.style.visibility = "visible", mi(D, K, Ae));
      });
    }), () => {
      cancelAnimationFrame(we), cancelAnimationFrame(ae);
    };
  }, [p, v, O, q]), it.useLayoutEffect(() => {
    var F;
    if (!p || $.highlightedIndex < 0 || $.pointerDriven) return;
    const K = (F = E.current) == null ? void 0 : F.querySelector(`[data-ei="${$.highlightedIndex}"]`);
    bn(K, "nearest", E.current);
  }, [p, $.highlightedIndex, $.pointerDriven]);
  const pe = N(null), $e = ie((K) => {
    var F;
    if (K) {
      K.addEventListener("keydown", ne.current, { capture: !0 }), K.addEventListener("wheel", Ce.current, { passive: !1 });
      const we = K.ownerDocument;
      pe.current = we, we.addEventListener("keydown", de.current, { capture: !0 });
    } else
      (F = pe.current) == null || F.removeEventListener("keydown", de.current, { capture: !0 }), pe.current = null;
    E.current = K, L(!!K), Ee(K);
  }, [Ee]), Be = et(), De = { padding: `${Y(8, 12, Be)}px ${Y(12, 16, Be)}px`, fontSize: Y(12, 14, Be) }, be = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${G ? " ui-item-highlighted" : ""}${B ? " ui-sub-closing" : ""}`, Fe = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ A(Ge.Sub, { open: p || H, onOpenChange: (K) => u((F) => {
    if (!K) {
      const we = F.indexOf(n);
      return we >= 0 ? F.slice(0, we) : F;
    }
    return F.includes(n) ? F : [...F, n];
  }), children: [
    /* @__PURE__ */ A(
      Ge.SubTrigger,
      {
        ref: w,
        "data-ei": T >= 0 ? T : void 0,
        "data-submenu-header": Ue ? "true" : void 0,
        style: De,
        className: be,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          R && T >= 0 && R.setHighlighted(T, "pointer");
        },
        onPointerDown: (K) => {
          K.pointerType === "pen" ? (K.preventDefault(), u((F) => p ? F.slice(0, F.indexOf(n)) : [...F, n])) : v && K.pointerType === "touch" && (k.current = { x: K.clientX, y: K.clientY });
        },
        onPointerUp: (K) => {
          if (!v || K.pointerType !== "touch") return;
          const F = k.current;
          k.current = null, !(!F || p) && (Math.hypot(K.clientX - F.x, K.clientY - F.y) > 8 || (f(null), re(K.clientX, K.clientY), u((we) => we.includes(n) ? we : [...we, n])));
        },
        onPointerCancel: () => {
          k.current = null;
        },
        onClick: (K) => {
          if (dl(K.currentTarget, K)) {
            K.preventDefault();
            return;
          }
          !g || !p || (K.preventDefault(), K.stopPropagation(), Z());
        },
        children: [
          i === "left" && /* @__PURE__ */ h(di, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ A("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ h("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ h(di, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && p && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ h("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ h(Ge.Portal, { container: C ?? void 0, children: /* @__PURE__ */ h(
      Ge.SubContent,
      {
        ref: $e,
        ...x,
        "data-submenu-presentation": O == null ? void 0 : O.presentation,
        className: Fe,
        align: O ? "start" : void 0,
        sideOffset: O ? O.sideOffset : 8,
        alignOffset: O ? O.alignOffset : -4,
        collisionPadding: 8,
        style: O ? { width: O.width, zIndex: O.childZ } : void 0,
        onPointerLeave: $.pointerLeave,
        onFocusOutside: (K) => {
          const F = K.target, we = E.current;
          if (!F || !we) return;
          const ae = F.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ae) return;
          if (we.contains(F) || we.contains(ae)) {
            K.preventDefault();
            return;
          }
          const Ae = ae.getAttribute("aria-labelledby"), Se = Ae ? F.ownerDocument.getElementById(Ae) : null;
          Se && we.contains(Se) && K.preventDefault();
        },
        children: /* @__PURE__ */ A(Hr.Provider, { value: $, children: [
          O && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ h(
            "div",
            {
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ h(
                Qn,
                {
                  keepOpen: !0,
                  onClick: Z,
                  icon: /* @__PURE__ */ h(Js, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Vn = 8, zm = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = Kt(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? ml(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, f = et(), p = Y(12, 14, f), m = N(null), g = Kr(), [v, y] = te(!1), [x, C] = te([]), [w, E] = te(null), S = $i();
  ue(() => {
    if (n)
      return S.setHighlighted(-1, "keyboard"), hl(r);
  }, [n, r]);
  const D = N({ left: e, top: t });
  n && (D.current = { left: e, top: t });
  const j = ie(() => ({ left: D.current.left, top: D.current.top, width: 0, height: 0 }), []), k = Ri({
    visible: !0,
    morph: a,
    anchor: j,
    cloneOnUnmount: !0
  }), H = N(() => {
  }), P = N(() => {
  }), q = N(() => {
  });
  Mo(n, S, H), Qe(() => {
    if (!n || S.highlightedIndex < 0 || S.pointerDriven) return;
    const Z = m.current;
    bn(
      Z == null ? void 0 : Z.querySelector(`[data-ei="${S.highlightedIndex}"]`),
      "nearest",
      Z
    );
  }, [n, S.highlightedIndex, S.pointerDriven]), Io(n, P), Ao(n, S, H, m, x.length > 0, q);
  const L = N(null), B = ie((Z) => {
    var $;
    if (Z) {
      Z.addEventListener("keydown", H.current, { capture: !0 }), Z.addEventListener("wheel", P.current, { passive: !1 });
      const R = Z.ownerDocument;
      L.current = R, R.addEventListener("keydown", q.current, { capture: !0 });
    } else
      ($ = L.current) == null || $.removeEventListener("keydown", q.current, { capture: !0 }), L.current = null;
    m.current = Z, y(!!Z), k(Z);
  }, [k]), [_, re] = te(null);
  return Qe(() => {
    var O;
    if (!n || !v || !m.current) return;
    const Z = m.current, $ = Z.offsetWidth, R = Z.offsetHeight, M = g ?? null, ee = M ? ll(M) : { x: 0, y: 0, width: 0, height: 0 }, T = M ? al(M.document) : { left: 0, right: 0, top: 0, bottom: 0 }, G = (O = o == null ? void 0 : o.current) == null ? void 0 : O.getBoundingClientRect(), le = (G ? G.right : ee.x + ee.width) - T.right, Ee = (G ? G.bottom : ee.y + ee.height) - T.bottom, ne = (G ? G.left : ee.x) + T.left, Ce = (G ? G.top : ee.y) + T.top;
    let de = Math.max(Ce + Vn, D.current.top), fe = Math.max(ne + Vn, D.current.left);
    fe + $ > le && (fe = Math.max(ne + Vn, le - $ - Vn)), de + R > Ee && (de = Math.max(Ce + Vn, Ee - R - Vn)), re({ left: fe, top: de });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ A(Ge.Root, { open: n, onOpenChange: (Z) => {
    Z || r();
  }, modal: !1, children: [
    /* @__PURE__ */ h(Ge.Trigger, { asChild: !0, children: /* @__PURE__ */ h("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ h(Ge.Portal, { children: /* @__PURE__ */ h(ko.Provider, { value: d, children: /* @__PURE__ */ h(Co.Provider, { value: c.attrs, children: /* @__PURE__ */ h(To.Provider, { value: { chain: x, setChain: C, morph: a, keyboardOpened: w, setKeyboardOpened: E }, children: /* @__PURE__ */ h(Hr.Provider, { value: S, children: /* @__PURE__ */ h(
      Ge.Content,
      {
        ref: B,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: p,
          left: (_ == null ? void 0 : _.left) ?? D.current.left,
          top: (_ == null ? void 0 : _.top) ?? D.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: S.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Pm = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = et(), a = { padding: `${Y(8, 12, l)}px ${Y(12, 16, l)}px`, fontSize: Y(12, 14, l) }, u = Eo(), c = N(u);
  c.current = u;
  const d = N(null), f = fl();
  ue(() => {
    var v;
    const g = { label: Cl(s), activate: () => {
      r || n();
    } };
    return d.current = g, (v = c.current) == null ? void 0 : v.register(g);
  }, []);
  const p = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && p >= 0 && p === u.highlightedIndex;
  return /* @__PURE__ */ A(
    Ge.Item,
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
}, Om = () => /* @__PURE__ */ h(Ge.Separator, { className: "ui-sep my-1" }), Fm = (n) => /* @__PURE__ */ h(Ml, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Ye = 8, Al = "[data-modal-stack]", si = 0.94;
function ts({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ h(
    zn.Close,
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
function Iu(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${si})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Lt}ms ${An}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Lt + 60));
    });
  });
}
function ns(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - si, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * si, height: i.height * si };
  e.style.transition = `transform ${Lt}ms ${An}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = il(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Lt + 60);
}
function ji(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Wt(t) && t !== n && t.matches(Al) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Gr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Wt(t) && t !== n && t.matches(Al) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Il({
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
  const g = Kt(), v = vo(
    { mode: f, accent: m, surface: p, context: "surface" },
    g
  ), y = v.mode, x = v.surface, C = v.accent, w = N(null), E = N(null), S = N(null), D = et(), j = Y(20, 24, D), k = Y(10, 12, D), H = Y(12, 14, D), P = Y(14, 16, D), q = Y(20, 24, D), L = Y(20, 24, D), B = Y(20, 24, D), _ = Y(14, 16, D), re = Y(16, 20, D), Z = Y(36, 44, D), $ = -(Z - Math.round(H * 1.42)) / 2, R = -(Z - Math.round(P * 1.42)) / 2, M = -(Z - _) / 2, ee = -(Z - re) / 2, T = Y(10, 12, D), G = Y(12, 14, D), le = Y(8, 10, D), Ee = Y(4, 6, D), ne = { padding: `${k}px ${j}px` }, Ce = { fontSize: H }, de = { padding: `${L}px ${q}px 16px ${q}px` }, fe = { fontSize: P }, O = { padding: `0 ${q}px 16px` }, Ne = { padding: `${B}px ${q}px` }, pe = { fontSize: T, padding: `${Ee}px ${le}px` }, [$e, Be] = te(!1), De = N(null), be = ie((I) => {
    w.current = I, I && (De.current = I), Be(I !== null);
  }, []), Fe = gr(), K = Kr(), F = N(K);
  F.current = K;
  const we = N(null), ae = N(!1), [Ae, Se] = te(null), ve = N(null), tt = N(!1), Ve = N(!1), Ke = N(0), pt = N({ w: 0, h: 0 }), st = N(!1), [V, Q] = te(!1), [He, Te] = te(!1), kt = N(0), yt = N(!1), [Je, at] = te(!1), Mt = N(a);
  Mt.current = a;
  const _t = N(!1), nt = N(!1), Ht = () => {
    nt.current = !0, Q(!0);
  }, Ze = () => {
    nt.current = !1, Q(!1);
  };
  ue(() => {
    n || (Se(null), st.current = !1, tt.current = !1, Te(!1));
  }, [n]), Qe(() => {
    if (n && !ae.current) {
      const I = F.current ?? (typeof window < "u" ? window : null), ce = (I == null ? void 0 : I.document) ?? (typeof document < "u" ? document : null);
      ce && (De.current = null, we.current = Uc(ce, w.current));
    }
    ae.current = n;
  }, [n]);
  const Rt = ie((I) => {
    I.preventDefault();
    const ce = we.current;
    if (!ce) return;
    const me = De.current;
    me && (me.isConnected || (we.current = null, Jc(ce, me)));
  }, []);
  Qe(() => {
    if (!n || st.current || !$e || !w.current) return;
    st.current = !0;
    const I = w.current.getBoundingClientRect(), ce = F.current ?? null, me = (ce == null ? void 0 : ce.innerWidth) ?? 0, ze = Sn(ce);
    Se({
      left: Math.max(Ye, Math.min((me - I.width) / 2, me - I.width - Ye)),
      top: Math.max(ze.top + Ye, Math.min(ze.top + (ze.height - I.height) / 2, ze.bottom - I.height - Ye))
    });
  }, [n, $e]), Qe(() => {
    if (!n || !$e || !a || Yn() || !w.current) return;
    const I = w.current, ce = ji(I), me = ce[ce.length - 1];
    Ht(), me ? mi(kt, I, me.getBoundingClientRect(), Ze) : Iu(kt, I, Ze);
  }, [n, $e]);
  const Ot = ie(() => {
    if (!c || yt.current) return;
    const I = w.current, ce = !!I && ji(I).length > 0;
    if (!I || !a || Yn() || ce) {
      e();
      return;
    }
    yt.current = !0, at(!0), _t.current = !0, Ht(), ns(kt, I, () => {
      yt.current = !1, at(!1), Ze(), e();
    });
  }, [a, e, c]), bt = ie(() => {
    const I = w.current;
    if (!I || _t.current || !Mt.current || Yn() || ji(I).length > 0) return;
    const ce = I.ownerDocument, me = I.cloneNode(!0);
    me.removeAttribute("data-modal-stack"), me.removeAttribute("data-state"), me.removeAttribute("role"), me.removeAttribute("data-aria-hidden"), me.removeAttribute("tabindex"), me.setAttribute("aria-hidden", "true"), me.style.pointerEvents = "none", ce.body.appendChild(me), ns({ current: 0 }, me, () => {
      me.isConnected && me.remove();
    });
  }, []);
  Qe(() => () => bt(), [bt]);
  const Dt = N(n);
  Qe(() => {
    const I = Dt.current;
    Dt.current = n, I && !n && bt();
  }, [n, $e, bt]), ue(() => {
    if (!n || !$e || !a || !w.current) return;
    const I = w.current, ce = I.parentNode;
    if (!ce) return;
    let me = 0, ze = null, xe = !1;
    const Pe = () => {
      me = 0;
      const _e = Gr(I);
      if (_e.length > 0)
        I.style.opacity = "", I.style.pointerEvents = "", ze = _e[_e.length - 1].getBoundingClientRect(), xe = !0, me = requestAnimationFrame(Pe);
      else if (xe) {
        xe = !1, ze && !Yn() && (Ht(), mi(kt, I, ze, Ze)), ze = null;
        const xt = F.current ?? null;
        xt == null || xt.setTimeout(() => {
          !I || !I.isConnected || getComputedStyle(I).opacity !== "1" && (I.style.opacity = "1", I.style.pointerEvents = "");
        }, 240);
      }
    }, We = new MutationObserver(() => {
      !me && Gr(I).length > 0 && (me = requestAnimationFrame(Pe));
    });
    return We.observe(ce, { childList: !0 }), () => {
      We.disconnect(), me && cancelAnimationFrame(me);
    };
  }, [n, $e]), ue(() => {
    if (!$e || !a || Yn() || !w.current) return;
    const I = w.current;
    let ce = Math.round(I.getBoundingClientRect().height), me = !1;
    const ze = new ResizeObserver(() => {
      if (!I.isConnected) return;
      const xe = Math.round(I.getBoundingClientRect().height);
      if (!me) {
        me = !0, ce = xe;
        return;
      }
      if (Math.abs(xe - ce) < 1) return;
      if (ve.current || yt.current || Gr(I).length > 0) {
        ce = xe;
        return;
      }
      if (nt.current) return;
      const Pe = ce;
      ce = xe, Ht();
      const We = I.getBoundingClientRect(), _e = Sn(F.current ?? null), xt = !tt.current && !Ve.current, Gt = xt ? _e.top + (_e.height - Pe) / 2 : We.top, qe = xt ? _e.top + (_e.height - xe) / 2 : We.top;
      I.style.transition = "none", I.style.height = `${Pe}px`, xt && (I.style.top = `${Gt}px`), E.current && (E.current.style.overflow = "hidden"), I.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          I.style.height === `${Pe}px` && (I.style.transition = `height ${Lt}ms ${An}${xt ? `, top ${Lt}ms ${An}` : ""}`, I.style.height = `${xe}px`, xt && (I.style.top = `${qe}px`), window.setTimeout(() => {
            I.style.height === `${xe}px` && (I.style.transition = "", I.style.height = "", E.current && (E.current.style.overflow = ""), xt && Se({ left: We.left, top: qe }), Ze());
          }, Lt + 60));
        });
      });
    });
    return ze.observe(I), () => ze.disconnect();
  }, [$e]), ue(() => {
    if (!$e || !w.current || a && !Yn()) return;
    const I = w.current, ce = new ResizeObserver(() => {
      if (!I.isConnected || ve.current || yt.current || Ve.current || Gr(I).length > 0) return;
      const me = F.current ?? null, ze = Sn(me), xe = (me == null ? void 0 : me.innerWidth) ?? 0, Pe = I.getBoundingClientRect(), We = Math.max(ze.top + Ye, Math.min(Pe.top, ze.bottom - Pe.height - Ye)), _e = Math.max(Ye, Math.min(Pe.left, xe - Pe.width - Ye));
      (Math.abs(We - Pe.top) > 0.5 || Math.abs(_e - Pe.left) > 0.5) && Se({ left: _e, top: We });
    });
    return ce.observe(I), () => ce.disconnect();
  }, [$e, a]);
  const Ft = ie(() => {
    const I = w.current;
    if (!I) return null;
    const ce = I.getBoundingClientRect();
    return { left: ce.left, top: ce.top, width: ce.width, height: ce.height };
  }, []), z = ie((I, ce) => {
    const me = F.current ?? null, ze = (me == null ? void 0 : me.innerWidth) ?? 0, xe = Sn(me), Pe = Ft(), We = Pe ? Pe.width : Math.min(ze - Ye * 2, 576), _e = Pe ? Pe.height : Math.min(xe.height - Ye * 2, 400);
    return {
      left: Math.max(Ye, Math.min(I, ze - We - Ye)),
      top: Math.max(xe.top + Ye, Math.min(ce, xe.bottom - _e - Ye))
    };
  }, [Ft]);
  ue(() => {
    if (!n) return;
    const I = F.current ?? null, ce = (I == null ? void 0 : I.visualViewport) ?? null;
    if (!I || !ce) return;
    const me = 120;
    Ve.current = !1, pt.current = { w: I.innerWidth, h: I.innerHeight };
    let ze = 0;
    const xe = () => {
      if (yt.current || ve.current) return;
      const We = (I == null ? void 0 : I.innerHeight) ?? 0, _e = (I == null ? void 0 : I.innerWidth) ?? 0, Gt = Sn(I).height < We - me, qe = We < pt.current.h - me && _e === pt.current.w;
      Gt || qe ? (Ve.current = !0, Ke.current && (clearTimeout(Ke.current), Ke.current = 0)) : Ke.current || (Ke.current = (I == null ? void 0 : I.setTimeout(() => {
        Ve.current = !1, Ke.current = 0, Te(!1);
      }, 600)) ?? 0), Te(Ve.current), !ze && (ze = requestAnimationFrame(() => {
        var Ut;
        ze = 0;
        const kn = w.current;
        if (!kn) return;
        const Vt = Sn(F.current ?? null), At = kn.getBoundingClientRect(), Me = ((Ut = F.current) == null ? void 0 : Ut.innerWidth) ?? 0, Yt = (I == null ? void 0 : I.innerHeight) ?? 0, Dn = Vt.height < Yt - me || Yt < pt.current.h - me && (I == null ? void 0 : I.innerWidth) === pt.current.w;
        pt.current = { w: (I == null ? void 0 : I.innerWidth) ?? 0, h: Yt };
        const ut = At.top >= Vt.top + Ye && At.bottom <= Vt.bottom - Ye, hn = () => {
          Se({
            left: Math.max(Ye, Math.min((Me - At.width) / 2, Me - At.width - Ye)),
            top: Math.max(Vt.top + Ye, Math.min(Vt.top + (Vt.height - At.height) / 2, Vt.bottom - At.height - Ye))
          });
        };
        if (Dn && !Ue) {
          if (tt.current) {
            ut || Se(z(At.left, At.top));
            return;
          }
          if (ut) return;
          hn();
          return;
        }
        if (!Ve.current) {
          if (tt.current) {
            ut || Se(z(At.left, At.top));
            return;
          }
          ut || hn();
        }
      }));
    };
    ce.addEventListener("resize", xe), ce.addEventListener("scroll", xe);
    const Pe = () => {
      yt.current || ve.current || ze || (ze = requestAnimationFrame(() => {
        ze = 0;
        const We = w.current;
        if (!We) return;
        const _e = F.current ?? null, xt = Sn(_e), Gt = (_e == null ? void 0 : _e.innerWidth) ?? 0, qe = We.getBoundingClientRect();
        if (tt.current) {
          Se(z(qe.left, qe.top));
          return;
        }
        Se({
          left: Math.max(Ye, Math.min((Gt - qe.width) / 2, Gt - qe.width - Ye)),
          top: Math.max(xt.top + Ye, Math.min(xt.top + (xt.height - qe.height) / 2, xt.bottom - qe.height - Ye))
        });
      }));
    };
    return I.addEventListener("orientationchange", Pe), () => {
      ce.removeEventListener("resize", xe), ce.removeEventListener("scroll", xe), I.removeEventListener("orientationchange", Pe), ze && cancelAnimationFrame(ze), Ke.current && clearTimeout(Ke.current);
    };
  }, [n, z]);
  const U = ie((I) => {
    if (I.target.closest("button")) return;
    tt.current = !0;
    const ce = Ft();
    ce && (Se(z(ce.left, ce.top)), ve.current = { startX: I.clientX, startY: I.clientY, posX: ce.left, posY: ce.top }, I.target.setPointerCapture(I.pointerId));
  }, [Ft, z]), ke = ie((I) => {
    const ce = ve.current;
    ce && (I.preventDefault(), Se(z(ce.posX + I.clientX - ce.startX, ce.posY + I.clientY - ce.startY)));
  }, [z]), Oe = ie(() => {
    ve.current = null;
  }, []), Le = ve.current !== null, Et = ie(() => {
    tt.current = !1;
    const I = F.current ?? null, ce = Sn(I), me = (I == null ? void 0 : I.innerWidth) ?? 0, ze = w.current, xe = ze ? ze.getBoundingClientRect() : { width: 0, height: 0 };
    Se({
      left: Math.max(Ye, Math.min((me - xe.width) / 2, me - xe.width - Ye)),
      top: Math.max(ce.top + Ye, Math.min(ce.top + (ce.height - xe.height) / 2, ce.bottom - xe.height - Ye))
    });
  }, []), ct = N(0), mt = ie(() => {
    const I = Date.now();
    I - ct.current < 300 ? (ct.current = 0, Et()) : ct.current = I;
  }, [Et]), vt = Ae !== null, qt = vt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", xn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, wn = {
    ...vt ? { left: Ae.left, top: Ae.top } : {},
    width: `min(100%, calc(100dvw - ${Ye * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...He ? {} : { maxHeight: `calc(100dvh - ${Ye * 2}px)` }
  }, je = ie((I) => {
    if (I.key !== "Enter" || I.shiftKey || I.metaKey || I.ctrlKey || I.altKey) return;
    const ce = I.target, me = S.current;
    if (!(!!ce.closest("[data-modal-close]") || !!me && me.contains(ce) && !!ce.closest('button, a, [role="button"]')) && ce.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !me) return;
    const xe = Array.from(me.querySelectorAll("button[data-modal-confirm]")), Pe = xe.length > 0 ? xe : Array.from(me.querySelectorAll("button")), We = Pe[Pe.length - 1];
    !We || We.disabled || (I.preventDefault(), We.click());
  }, []);
  return /* @__PURE__ */ h(xo, { theme: v, children: /* @__PURE__ */ h(zn.Root, { open: n, onOpenChange: (I) => {
    I || Ot();
  }, children: /* @__PURE__ */ A(zn.Portal, { container: Fe ?? void 0, children: [
    /* @__PURE__ */ h(
      zn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${Je ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (I) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (I.preventDefault(), d && Ot());
        }
      }
    ),
    /* @__PURE__ */ A(
      zn.Content,
      {
        ref: be,
        "aria-modal": "true",
        onCloseAutoFocus: Rt,
        onKeyDown: je,
        onInteractOutside: (I) => {
          d || I.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": y,
        "data-accent": C,
        "data-surface": x,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${qt} ${xn}`,
        style: { touchAction: "manipulation", colorScheme: y, ...Object.keys(wn).length > 0 ? wn : {} },
        children: [
          u ? /* @__PURE__ */ A(
            "div",
            {
              style: de,
              className: `flex items-center justify-between ${Le ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (I) => {
                V || U(I);
              },
              onPointerMove: ke,
              onPointerUp: Oe,
              onClick: mt,
              children: [
                /* @__PURE__ */ h(zn.Title, { style: fe, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ h(
                  ts,
                  {
                    iconSize: re,
                    boxSize: Z,
                    marginY: R,
                    marginRight: ee
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ A(
            "div",
            {
              style: ne,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Le ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (I) => {
                V || U(I);
              },
              onPointerMove: ke,
              onPointerUp: Oe,
              onClick: mt,
              children: [
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ h("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ h(zn.Title, { style: Ce, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ A("button", { onClick: l, style: pe, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ h(Rr, { style: { width: G, height: G } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ h(
                    ts,
                    {
                      iconSize: _,
                      boxSize: Z,
                      marginY: $,
                      marginRight: M
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ h("div", { ref: E, "data-testid": "modal-body", style: u ? O : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ h("div", { ref: S, style: u ? Ne : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ h("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function Ru({ children: n }) {
  const e = et(), t = Y(20, 24, e), r = Y(8, 12, e);
  return /* @__PURE__ */ h("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Du = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", $u = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Lu = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function Cr({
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
      className: `${Du} ${n === "hero" ? $u[e] : Lu[n]} ${t}`,
      ...i
    }
  );
}
function Kn(n = "md") {
  const e = Ue && el() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function Rl(n = "md") {
  return n === "sm" ? En({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : En({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const Dl = fn(null);
function Bm() {
  const n = dn(Dl);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Km({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = te(null), [s, l] = te(!1), a = N(null), u = et(), c = Y(16, 20, u), d = Y(12, 14, u), f = Rl(), p = N(i);
  p.current = i;
  const m = ie(() => {
    const E = p.current;
    E && (E.kind === "confirm" ? E.resolve(!1) : E.kind === "prompt" ? E.resolve(null) : E.resolve());
  }, []), g = ie((E) => {
    if (E.suppressKey) {
      const S = localStorage.getItem(E.suppressKey);
      if (S && Date.now() < parseInt(S, 10))
        return Promise.resolve(!0);
    }
    return new Promise((S) => {
      m(), l(!1), o({ kind: "confirm", options: E, resolve: S });
    });
  }, [m]), v = ie((E) => new Promise((S) => {
    m(), o({ kind: "prompt", options: E, resolve: S });
  }), [m]), y = ie((E) => new Promise((S) => {
    m(), o({ kind: "alert", options: E, resolve: S });
  }), [m]);
  ue(() => {
    if (i) {
      const E = setTimeout(() => {
        var S;
        return (S = a.current) == null ? void 0 : S.focus();
      }, 50);
      return () => clearTimeout(E);
    }
  }, [i]);
  const x = ie(() => {
    var E, S;
    if (i) {
      if (i.kind === "confirm") {
        const D = i.options;
        D.suppressKey && s && localStorage.setItem(D.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((S = (E = a.current) == null ? void 0 : E.value) == null ? void 0 : S.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), C = i !== null;
  ue(() => {
    if (!C) return;
    const E = (S) => {
      S.key !== "Enter" || S.shiftKey || S.metaKey || S.ctrlKey || S.altKey || (S.preventDefault(), S.stopImmediatePropagation(), !an(S) && x());
    };
    return document.addEventListener("keydown", E, !0), () => document.removeEventListener("keydown", E, !0);
  }, [C, x]);
  const w = ie(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ A(Dl.Provider, { value: { confirm: g, prompt: v, alert: y }, children: [
    n,
    C && /* @__PURE__ */ h(
      Il,
      {
        open: !0,
        onClose: w,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ A(lt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ h(Cr, { variant: "ghost", onClick: w, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ h(Cr, { onClick: x, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ h(
            Cr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ h(Cr, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ h("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ h(
            xl,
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
const zu = 500, Pu = 250, Ou = 5, Xt = 88, rs = 4;
function Fu(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Bu({ x: n, y: e, ms: t }) {
  const r = N(null), i = gr();
  return ue(() => {
    r.current && Fu(r.current, t);
  }, [t]), Ai(
    /* @__PURE__ */ h(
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
        children: /* @__PURE__ */ A("svg", { ref: r, width: Xt, height: Xt, viewBox: `0 0 ${Xt} ${Xt}`, children: [
          /* @__PURE__ */ h(
            "circle",
            {
              cx: Xt / 2,
              cy: Xt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: rs + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ h(
            "circle",
            {
              cx: Xt / 2,
              cy: Xt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: rs,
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
function _m() {
  return { "data-no-longpress": "true" };
}
function Ku(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Hm({
  children: n,
  showRing: e = !0,
  longPressMs: t = zu,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = te(null), a = mo(), u = N(null), c = N(null), d = N({ x: 0, y: 0, target: null }), f = N(!1), p = Math.min(Pu, t * 0.5), m = N(i);
  m.current = i;
  const g = N(o);
  return g.current = o, ue(() => {
    if (!Ue || !a) return;
    const v = (w) => {
      if (!eo(w.pointerType) || w.button !== 0) return;
      const E = w.target;
      if (!E.closest(r) || (m.current ? !m.current(E) : Ku(E))) return;
      const S = w.clientX, D = w.clientY;
      d.current = { x: S, y: D, target: w.target }, f.current = !0, e && (c.current = setTimeout(() => l({ x: S, y: D }), p)), u.current = setTimeout(() => {
        if (!f.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const j = d.current.target;
        if (!j) return;
        const k = g.current;
        if (k) {
          k(j, S, D);
          return;
        }
        const H = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: S,
          clientY: D,
          button: 2,
          view: window
        });
        j.dispatchEvent(H);
      }, t);
    }, y = (w) => {
      if (!f.current || u.current === null) return;
      const E = w.clientX - d.current.x, S = w.clientY - d.current.y;
      Math.sqrt(E * E + S * S) > Ou && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    }, x = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null);
    }, C = (w) => {
      eo(w.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", v), a.addEventListener("pointermove", y), a.addEventListener("pointerup", x), a.addEventListener("pointercancel", x), a.addEventListener("pointerleave", C), () => {
      a.removeEventListener("pointerdown", v), a.removeEventListener("pointermove", y), a.removeEventListener("pointerup", x), a == null || a.removeEventListener("pointercancel", x), a == null || a.removeEventListener("pointerleave", C), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, p, r]), /* @__PURE__ */ A(lt, { children: [
    n,
    e && s && /* @__PURE__ */ h(Bu, { x: s.x, y: s.y, ms: t - p })
  ] });
}
function jm() {
  const n = Qc();
  return Zc ? n === null || eo(n) : !1;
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
}, ju = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Wm({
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
        ...e ? ju : n ? Hu : _u,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const ar = 1900, cr = 2100;
function yi(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Cn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Er(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > yi(t, r) ? null : { year: t, month: r, day: i };
}
function $l(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < ar && (i = ar, o = 0), i > cr && (i = cr, o = 11), { year: i, month: o };
}
function Un(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < ar || r.year > cr ? null : r;
}
function is(n, e) {
  const t = $l(n.year, n.month, e);
  if (t.year < ar || t.year > cr) return null;
  const r = Math.min(n.day, yi(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Wu(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function qu(n, e, t = {}) {
  const r = Er(n);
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
      i = is(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = is(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Cn(i.year, i.month, i.day) : n;
}
const Vu = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Ll(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Vu);
}
function Yu(n, e) {
  const t = Er(n);
  return t ? Ll(t.year, t.month, t.day, e) : n;
}
function Sr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Uu(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Ju(n, e, t, r = {}) {
  const i = Ll(n, e, t, r.locale);
  return r.today ? `${i}, ${Uu(r.locale)}` : i;
}
const Gu = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Xu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function qm({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Kt(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const V = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(V.getTime()) ? a : V;
  })(), c = Cn(a.getFullYear(), a.getMonth(), a.getDate()), [d, f] = te(u.getFullYear()), [p, m] = te(u.getMonth()), [g, v] = te("days"), [y, x] = te(null), [C, w] = te(() => Cn(u.getFullYear(), u.getMonth(), u.getDate())), E = N(/* @__PURE__ */ new Map()), S = N(/* @__PURE__ */ new Map()), D = N(/* @__PURE__ */ new Map()), j = N(null), k = N(null), H = N(null), P = Xe(() => new Set(n), [n]), q = (V) => {
    P.has(V) ? e(n.filter((Q) => Q !== V)) : e([...n, V]);
  }, L = (V) => {
    const Q = n.indexOf(V);
    H.current = { index: Math.max(Q, 0), removedKey: V }, q(V);
  }, B = Xe(() => {
    const V = yi(d, p), Q = new Date(d, p, 1).getDay(), He = [];
    for (let Te = 0; Te < Q; Te++) He.push({ key: `pad-${Te}`, day: 0, empty: !0 });
    for (let Te = 1; Te <= V; Te++) He.push({ key: Cn(d, p, Te), day: Te, empty: !1 });
    return He;
  }, [d, p]), _ = `${d}-${String(p + 1).padStart(2, "0")}-`, re = (V) => V.startsWith(_), Z = n.find(re), $ = re(C) ? C : re(c) ? c : Z ?? Cn(d, p, 1), R = (V) => {
    const Q = E.current.get(V);
    return Q ? (Q.focus(), !0) : !1;
  };
  ue(() => {
    if (g !== "days") return;
    const V = j.current;
    if (!V) return;
    const Q = E.current.get(V);
    Q && (j.current = null, Q.focus());
  }, [g, d, p, B]), ue(() => {
    if (g !== "months") return;
    const V = k.current;
    if (V == null) return;
    const Q = S.current.get(V);
    Q && (k.current = null, Q.focus());
  }, [g, d, p]), ue(() => {
    const V = H.current;
    if (!V || n.includes(V.removedKey)) return;
    H.current = null;
    const Q = n[Math.min(V.index, n.length - 1)], He = Q != null ? D.current.get(Q) : void 0;
    if (He) {
      He.focus();
      return;
    }
    if (g === "days") {
      const Te = re(V.removedKey) ? V.removedKey : $;
      Te !== C && w(Te);
      const kt = E.current.get(Te);
      kt && kt.focus();
    } else {
      const Te = S.current.get(p);
      Te && Te.focus();
    }
  }, [n, g, d, p, C, $]);
  const M = (V) => f((Q) => Math.max(ar, Math.min(cr, Q + V))), ee = (V) => {
    const Q = $l(d, p, V);
    if (Q.year === d && Q.month === p) return;
    const He = Er($), Te = Math.min((He == null ? void 0 : He.day) ?? 1, yi(Q.year, Q.month));
    f(Q.year), m(Q.month), w(Cn(Q.year, Q.month, Te));
  }, T = () => {
    if (y === null) return;
    const V = parseInt(y, 10);
    !isNaN(V) && V >= ar && V <= cr && f(V), x(null);
  }, G = () => {
    k.current = p, v("months");
  }, le = (V) => {
    m(V), v("days");
    const Q = `${d}-${String(V + 1).padStart(2, "0")}-`;
    let Te = n.find((kt) => kt.startsWith(Q)) ?? (d === a.getFullYear() && V === a.getMonth() ? c : Cn(d, V, 1));
    Er(Te) || (Te = Cn(d, V, 1)), w(Te), j.current = Te;
  }, Ee = () => {
    f(a.getFullYear()), m(a.getMonth()), v("days"), w(c), j.current = c;
  }, ne = (V) => {
    const Q = Er(V);
    Q && (w(V), Q.year !== d || Q.month !== p ? (j.current = V, f(Q.year), m(Q.month)) : R(V));
  }, Ce = (V, Q) => {
    if (V.altKey || V.ctrlKey || V.metaKey || !Wu(V.key)) return;
    V.preventDefault();
    const He = qu(Q, V.key, { shiftKey: V.shiftKey });
    He !== Q && ne(He);
  }, de = (V) => n.some((Q) => Q.startsWith(`${d}-${String(V + 1).padStart(2, "0")}`)), fe = et(), O = Y(4, 8, fe), Ne = Y(16, 20, fe), pe = Y(10, 11, fe), $e = Y(6, 8, fe), Be = Y(12, 14, fe), De = Y(6, 10, fe), be = Y(12, 14, fe), Fe = Y(8, 12, fe), K = Y(10, 12, fe), F = Y(6, 10, fe), we = Y(2, 6, fe), ae = Y(64, 80, fe), Ae = { padding: O }, Se = { width: Ne, height: Ne }, ve = { fontSize: pe, paddingTop: $e, paddingBottom: $e }, tt = { fontSize: Be, paddingTop: De, paddingBottom: De }, Ve = { fontSize: be, paddingTop: Fe, paddingBottom: Fe }, Ke = { fontSize: K, padding: `${we}px ${F}px` }, pt = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", st = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ A("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ A("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? M(-1) : ee(-1),
          style: Ae,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ h(Js, { style: Se })
        }
      ),
      g === "days" ? /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: G,
          "aria-label": `${Sr(d, p)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: Sr(d, p)
        }
      ) : /* @__PURE__ */ h(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: y ?? String(d),
          onChange: (V) => x(V.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (V) => V.target.select(),
          onBlur: T,
          onKeyDown: (V) => {
            V.key === "Enter" && (V.preventDefault(), T()), V.key === "Escape" && x(null);
          },
          style: { width: ae },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? M(1) : ee(1),
          style: Ae,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ h(di, { style: Se })
        }
      )
    ] }),
    /* @__PURE__ */ h("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: Sr(d, p) }),
    g === "months" ? /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ h("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Xu.map((V, Q) => /* @__PURE__ */ A(
        "button",
        {
          ref: (He) => {
            He ? S.current.set(Q, He) : S.current.delete(Q);
          },
          type: "button",
          onClick: () => le(Q),
          "aria-label": Sr(d, Q),
          "aria-current": Q === p ? "true" : void 0,
          style: Ve,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${Q === p ? pt : st}`,
          children: [
            V,
            de(Q) && /* @__PURE__ */ h("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${Q === p ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        V
      )) }),
      /* @__PURE__ */ h("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: Ee,
          style: { paddingTop: De, paddingBottom: De, fontSize: Be },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ A(
      "div",
      {
        role: "group",
        "aria-label": Sr(d, p),
        className: "grid grid-cols-7 text-center",
        children: [
          Gu.map((V) => /* @__PURE__ */ h("div", { "aria-hidden": "true", style: ve, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: V }, V)),
          B.map((V) => V.empty ? /* @__PURE__ */ h("div", {}, V.key) : /* @__PURE__ */ h(
            "button",
            {
              ref: (Q) => {
                Q ? E.current.set(V.key, Q) : E.current.delete(V.key);
              },
              type: "button",
              onClick: () => q(V.key),
              onFocus: () => w(V.key),
              onKeyDown: (Q) => Ce(Q, V.key),
              tabIndex: V.key === $ ? 0 : -1,
              "aria-pressed": P.has(V.key),
              "aria-current": V.key === c ? "date" : void 0,
              "aria-label": Ju(d, p, V.day, { today: V.key === c }),
              style: tt,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${P.has(V.key) ? pt : st}`,
              children: V.day
            },
            V.key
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
      /* @__PURE__ */ h("div", { className: "flex flex-wrap gap-1", children: n.map((V) => {
        const Q = /* @__PURE__ */ new Date(V + "T00:00:00"), He = Q.getFullYear() === a.getFullYear() ? Q.toLocaleString("default", { month: "short", day: "numeric" }) : Q.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (Te) => {
              Te ? D.current.set(V, Te) : D.current.delete(V);
            },
            type: "button",
            onClick: () => L(V),
            "aria-label": `Remove ${He} — ${Yu(V)}`,
            style: Ke,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              He,
              /* @__PURE__ */ h("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          V
        );
      }) })
    ] })
  ] });
}
function Vm({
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
  const p = (w) => e instanceof Set ? e.has(w) : e.includes(w), m = et(), g = Y(12, 16, m), v = Y(8, 12, m), y = Y(12, 14, m), x = Y(16, 20, m), C = r != null || i != null;
  return /* @__PURE__ */ A("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    C && /* @__PURE__ */ A("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ h("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ h("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ A(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const E = p(w.id), S = /* @__PURE__ */ h(wo, { checked: E, size: x });
            return /* @__PURE__ */ A(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(w.id),
                "aria-pressed": E,
                className: `ui-checklist-item ${E ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: y },
                ...w.dataProps,
                children: [
                  c === "leading" && S,
                  w.leading != null && /* @__PURE__ */ h("span", { className: "ui-checklist-leading", children: w.leading }),
                  /* @__PURE__ */ h("span", { className: "ui-checklist-label", children: w.label }),
                  w.secondary != null && /* @__PURE__ */ h("span", { className: "ui-checklist-secondary", children: w.secondary }),
                  c === "trailing" && /* @__PURE__ */ h("span", { className: "ml-auto flex shrink-0", children: S })
                ]
              },
              w.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ h("div", { className: "ui-checklist-empty", children: l })
        ]
      }
    )
  ] });
}
function Ym({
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
  const f = et(), p = a ? 10 : Y(12, 16, f), m = a ? 6 : Y(8, 12, f), g = a ? 12 : Y(12, 14, f), v = a ? 14 : Y(16, 20, f), y = sr(), x = sr(), C = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ A("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ h("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ h("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ A(
      "div",
      {
        role: "radiogroup",
        "aria-label": C ? void 0 : i,
        "aria-labelledby": C,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const E = e === w.id;
            return /* @__PURE__ */ A(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${E ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${p}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ h(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: y,
                      value: String(w.id),
                      checked: E,
                      disabled: u,
                      onChange: () => t(w.id)
                    }
                  ),
                  /* @__PURE__ */ h("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: E && /* @__PURE__ */ h("span", { className: "ui-radio-dot" }) }),
                  w.leading != null && /* @__PURE__ */ h("span", { className: "ui-checklist-leading", children: w.leading }),
                  /* @__PURE__ */ h("span", { className: "ui-checklist-label", children: w.label }),
                  w.secondary != null && /* @__PURE__ */ h("span", { className: "ui-checklist-secondary", children: w.secondary })
                ]
              },
              w.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ h("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const Um = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Kr(), { refs: l, floatingStyles: a } = vc({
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
          const v = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, y = r === "top" ? p - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: u.x + v, y: u.y + y };
        }
      },
      Xs(o),
      Zs({ padding: 8 }),
      Qs({ padding: 8 }),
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
    whileElementsMounted: xc
  });
  return Qe(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ A(lt, { children: [
    !t && /* @__PURE__ */ h("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Ai(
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
}, Zu = 100;
let er = null;
function Qu(n) {
  er && er !== n && er(), er = n;
}
function ss(n) {
  er === n && (er = null);
}
function ed(n, e) {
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
  const t = Kt(), r = et(), i = Y(10, 12, r), o = Y(6, 6, r), s = Y(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = gr(), u = Kr(), c = sr(), [d, f] = te(!1), [p, m] = te({ x: 0, y: 0 }), [g, v] = te(!1), y = N(null), x = N(null), C = N(null), w = N(!1), E = N(!1);
  ue(() => {
    v(!0);
  }, []);
  const S = () => {
    if (!y.current) return;
    const re = y.current.getBoundingClientRect();
    m({ x: re.left + re.width / 2, y: re.top });
  }, D = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, j = N(null);
  j.current || (j.current = () => {
    D(), w.current = !1, E.current = !1, f(!1), ss(j.current);
  });
  const k = j.current, H = () => {
    D(), S(), f(!0), Qu(k);
  }, P = () => {
    D(), C.current = setTimeout(() => {
      C.current = null, !w.current && !E.current && k();
    }, Zu);
  };
  ue(() => () => {
    C.current && clearTimeout(C.current), ss(k);
  }, [k]), ue(() => (d && u && (S(), u.addEventListener("scroll", S, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", S, !0)), [d]), ue(() => {
    var $;
    if (!d) return;
    const re = (($ = y.current) == null ? void 0 : $.ownerDocument) ?? document, Z = (R) => {
      var ee, T;
      const M = R.target;
      M && ((ee = y.current) != null && ee.contains(M) || (T = x.current) != null && T.contains(M) || k());
    };
    return re.addEventListener("pointerdown", Z, !0), () => re.removeEventListener("pointerdown", Z, !0);
  }, [d, k]);
  const q = ed(e, n), L = it.isValidElement(e) ? e.props : null, B = n && Object.keys(q).length === 0 && !(L != null && L["aria-describedby"]) ? { "aria-describedby": c } : {}, _ = it.isValidElement(e) ? it.cloneElement(e, { ...q, ...B }) : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        w.current = !0, H();
      },
      onMouseLeave: () => {
        w.current = !1, E.current = !1, P();
      },
      onFocusCapture: (re) => {
        re.target !== re.currentTarget && (E.current = !0, H());
      },
      onBlurCapture: (re) => {
        re.relatedTarget && re.currentTarget.contains(re.relatedTarget) || (E.current = !1, P());
      },
      onKeyDown: (re) => {
        re.key !== "Escape" || re.defaultPrevented || k();
      },
      children: [
        _,
        g && Ai(
          /* @__PURE__ */ A(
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
• `).map((re, Z) => /* @__PURE__ */ h("div", { className: Z > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: re }, Z)),
                /* @__PURE__ */ h("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, td = 250;
function nd(n, e, t) {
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
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), td), u();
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
function Li() {
  const n = et(), e = Ue, t = e ? Y(28, 40, n) : 28, r = e ? Y(28, 40, n) : 28, i = e ? Y(10, 14, n) : 10, o = e ? Y(10, 14, n) : 10, s = e ? Y(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const Jm = Ue ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", rd = Ue ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Xr = Ue ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", id = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Gm = Ue ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Xm = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Zm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", od = Ue ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Qm = Ue ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", zl = Ue ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", sd = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", ld = Ue ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Zr = ({ onClick: n, disabled: e, title: t, className: r = rd, children: i }) => {
  const o = Li();
  return /* @__PURE__ */ h(Gn, { content: t, children: /* @__PURE__ */ h("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Qr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, eg = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const p = Kt(), m = a ?? au(p), g = a === "blue" || a === "emerald" ? a : (p == null ? void 0 : p.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, y = Li(), x = et(), C = s && !Ue ? 24 : y.control.height, w = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), E = Ue ? w : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, S = (P) => i ? i(P) : n === P, D = it.useRef(null), j = it.useRef([]), k = Math.max(0, e.findIndex((P) => S(P.v))), H = nd(D, j, k);
  return l === "track" ? /* @__PURE__ */ A(
    "div",
    {
      ref: D,
      role: u ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Ue ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Qr.wrap}`,
      children: [
        H.style && /* @__PURE__ */ h(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Qr.pill} ${H.motionClass}`,
            style: { ...H.style, top: 2, bottom: 2 }
          }
        ),
        e.map((P, q) => {
          const L = S(P.v), B = c && !!P.icon;
          return /* @__PURE__ */ h(
            "button",
            {
              ref: (_) => {
                j.current[q] = _;
              },
              ...P.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(P.v),
              title: P.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? L : void 0,
              "aria-pressed": u ? void 0 : L,
              "aria-label": P.ariaLabel ?? (P.l ? void 0 : P.title),
              style: E,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${B ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${L ? Qr.active : Qr.idle}`,
              children: /* @__PURE__ */ h(
                wl,
                {
                  icon: P.icon,
                  collapse: B,
                  iconWithLabel: d,
                  active: L,
                  gap: Y(6, 8, x),
                  children: P.l
                }
              )
            },
            P.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ A("div", { ref: D, ...v, className: `relative ${sd} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      H.style && /* @__PURE__ */ h(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${H.motionClass}`,
          style: { ...H.style, top: 0, bottom: 0 }
        }
      ),
      e.map((P, q) => {
        const L = S(P.v);
        return /* @__PURE__ */ A(
          "button",
          {
            ref: (B) => {
              j.current[q] = B;
            },
            ...P.dataProps,
            disabled: r,
            onClick: () => t(P.v),
            title: P.title,
            style: { ...y.control, height: C },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${L ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${P.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              P.icon,
              P.l
            ]
          },
          P.v
        );
      })
    ] })
  );
}, tg = ({ children: n }) => /* @__PURE__ */ A("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ h("span", { className: Ue ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ h("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), ad = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", cd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", ng = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ A("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ h("span", { className: t ? ad : cd, children: n }),
  e
] }), rg = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ h("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), ig = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ A("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ h(Zr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Xr, children: /* @__PURE__ */ h(oc, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ h(Zr, { onClick: () => r(1), disabled: n, title: "Move down", className: Xr, children: /* @__PURE__ */ h(sc, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ h(Zr, { onClick: e, disabled: n, title: "Duplicate", className: Xr, children: /* @__PURE__ */ h(Us, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ h("div", { className: zl }),
    /* @__PURE__ */ h(Zr, { onClick: t, disabled: n, title: "Delete", className: `${Xr} ${id}`, children: /* @__PURE__ */ h(ui, { className: "w-2.5 h-2.5" }) })
  ] })
);
var ls = Object.defineProperty, ud = (n, e) => {
  let t = {};
  for (var r in n) ls(t, r, {
    get: n[r],
    enumerable: !0
  });
  return ls(t, Symbol.toStringTag, { value: "Module" }), t;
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
      return a && a < s.length && a < l.length && Bl(s.charCodeAt(a - 1)) && Fl(s.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = Pl(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function Ol(n, e, t, r) {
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
      return d && f && d < u.length && Bl(u.charCodeAt(d - 1)) && Fl(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = Ol(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function Fl(n) {
  return n >= 56320 && n < 57344;
}
function Bl(n) {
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
    return Pl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Ol(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return ei(0, e);
    if (e == this.size)
      return ei(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? ei(t + 1, o) : ei(t, r);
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
const Wi = { index: 0, offset: 0 };
function ei(n, e) {
  return Wi.index = n, Wi.offset = e, Wi;
}
function bi(n, e) {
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
      if (!bi(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !bi(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let dt = class ro {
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
    return this == e || this.type == e.type && bi(this.attrs, e.attrs);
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
      return ro.none;
    if (e instanceof ro)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
dt.none = [];
class $r extends Error {
}
class ge {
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
    let r = _l(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new ge(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new ge(Kl(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return ge.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new ge(X.fromJSON(e, t.content), r, i);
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
    return new ge(e, r, i);
  }
}
ge.empty = new ge(X.empty, 0, 0);
function Kl(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: l } = n.findIndex(t);
  if (i == e || o.isText) {
    if (l != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(Kl(o.content, e - i - 1, t - i - 1)));
}
function _l(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), a = n.maybeChild(s);
  if (l == e || a.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = _l(a.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(s, a.copy(u));
}
function dd(n, e, t) {
  if (t.openStart > n.depth)
    throw new $r("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new $r("Inconsistent open depths");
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
      return Bn(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = fd(t, n);
      return Bn(o, Wl(n, s, l, e, r));
    }
  else return Bn(o, vi(n, e, r));
}
function jl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new $r("Cannot join " + e.type.name + " onto " + n.type.name);
}
function io(n, e, t) {
  let r = n.node(t);
  return jl(r, e.node(t)), r;
}
function Fn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Mr(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (Fn(n.nodeAfter, r), o++));
  for (let l = o; l < s; l++)
    Fn(i.child(l), r);
  e && e.depth == t && e.textOffset && Fn(e.nodeBefore, r);
}
function Bn(n, e) {
  if (!n.type.validContent(e))
    throw new $r("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Wl(n, e, t, r, i) {
  let o = n.depth > i && io(n, e, i + 1), s = r.depth > i && io(t, r, i + 1), l = [];
  return Mr(null, n, i, l), o && s && e.index(i) == t.index(i) ? (jl(o, s), Fn(Bn(o, Wl(n, e, t, r, i + 1)), l)) : (o && Fn(Bn(o, vi(n, e, i + 1)), l), Mr(e, t, i, l), s && Fn(Bn(s, vi(t, r, i + 1)), l)), Mr(r, null, i, l), new X(l);
}
function vi(n, e, t) {
  let r = [];
  if (Mr(null, n, t, r), n.depth > t) {
    let i = io(n, e, t + 1);
    Fn(Bn(i, vi(n, e, t + 1)), r);
  }
  return Mr(e, null, t, r), new X(r);
}
function fd(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(X.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class Lr {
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
        return new xi(this, e, r);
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
    return new Lr(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = as.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      as.set(e, r = new hd());
    let i = r.elts[r.i] = Lr.resolve(e, t);
    return r.i = (r.i + 1) % pd, i;
  }
}
class hd {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const pd = 12, as = /* @__PURE__ */ new WeakMap();
class xi {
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
const md = /* @__PURE__ */ Object.create(null);
let rr = class oo {
  /**
  @internal
  */
  constructor(e, t, r, i = dt.none) {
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
    return this.type == e && bi(this.attrs, t || e.defaultAttrs || md) && dt.sameSet(this.marks, r || dt.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new oo(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new oo(this.type, this.attrs, this.content, e);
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
      return ge.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
    return new ge(u, i.depth - s, o.depth - s);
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
    return dd(this.resolve(e), this.resolve(t), r);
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
    return Lr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Lr.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), ql(this.marks, e);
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
    this.type.checkContent(this.content), cs(this.type.attrs, this.attrs, "node", this.type.name);
    let e = dt.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      cs(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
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
    let i = X.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
rr.prototype.text = void 0;
class wi extends rr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : ql(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new wi(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new wi(this.type, this.attrs, e, this.marks);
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
function ql(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function cs(n, e, t, r) {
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
    let r = new gd(e, t);
    if (r.next == null)
      return _n.empty;
    let i = Vl(r);
    r.next && r.err("Unexpected trailing text");
    let o = Sd(kd(i));
    return Cd(o, r), o;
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
_n.empty = new _n(!0);
class gd {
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
function Vl(n) {
  let e = [];
  do
    e.push(yd(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function yd(n) {
  let e = [];
  do
    e.push(bd(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function bd(n) {
  let e = wd(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = vd(n, e);
    else
      break;
  return e;
}
function us(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function vd(n, e) {
  let t = us(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = us(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function xd(n, e) {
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
function wd(n) {
  if (n.eat("(")) {
    let e = Vl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = xd(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function kd(n) {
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
function Yl(n, e) {
  return e - n;
}
function ds(n, e) {
  let t = [];
  return r(e), t.sort(Yl);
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
function Sd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(ds(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        ds(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new _n(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(Yl);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function Cd(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: u } = i.next[l];
      s.push(a.name), o && !(a.isText || a.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ul(n) {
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
function Gl(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new Td(n, r, e[r]);
  return t;
}
class ki {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Gl(e, r.attrs), this.defaultAttrs = Ul(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return new rr(this, this.computeAttrs(e), X.from(t), dt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = X.from(t), this.checkContent(t), new rr(this, this.computeAttrs(e), t, dt.setFrom(r));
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
    e.forEach((o, s) => r[o] = new ki(o, t, s));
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
function Nd(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class Td {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Nd(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class zi {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Gl(e, i.attrs), this.excluded = null;
    let o = Ul(this.attrs);
    this.instance = o ? new dt(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new dt(this, Jl(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new zi(o, i++, t, s)), r;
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
class Ed {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = $t.from(e.nodes), t.marks = $t.from(e.marks || {}), this.nodes = ki.compile(this.spec.nodes, this), this.marks = zi.compile(this.spec.marks, this);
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
      o.markSet = l == "_" ? null : l ? fs(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : fs(this, s.split(" "));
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
    else if (e instanceof ki) {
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
    return new wi(r, r.defaultAttrs, e, dt.setFrom(t));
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
function fs(n, e) {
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
function Md(n) {
  return n.tag != null;
}
function Ad(n) {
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
      if (Md(i))
        this.tags.push(i);
      else if (Ad(i)) {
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
    let r = new ps(this, t, !1);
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
    let r = new ps(this, t, !0);
    return r.addAll(e, dt.none, t.from, t.to), ge.maxOpen(r.finish());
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
        r(s = ms(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = ms(s)), s.node || s.ignore || s.mark || (s.node = i);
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
const Xl = {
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
}, Zl = { ol: !0, ul: !0 }, zr = 1, so = 2, Ar = 4;
function hs(n, e, t) {
  return e != null ? (e ? zr : 0) | (e === "full" ? so : 0) : n && n.whitespace == "pre" ? zr | so : t & ~Ar;
}
class ti {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = dt.none, this.match = o || (s & Ar ? null : e.contentMatch);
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Xl.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ps {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = hs(null, t.preserveWhitespace, 0) | (r ? Ar : 0);
    i ? o = new ti(i.type, i.attrs, dt.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new ti(null, null, dt.none, !0, null, s) : o = new ti(e.schema.topNodeType, null, dt.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & so ? "full" : this.localPreserveWS || (i.options & zr) > 0, { schema: s } = this.parser;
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
    Zl.hasOwnProperty(s) && this.parser.normalizeLists && Rd(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Id.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (Xl.hasOwnProperty(s))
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
        (o.type ? o.type.allowsMarkType(l.type) : gs(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = hs(e, o, s.options);
    s.options & Ar && s.content.length == 0 && (l |= Ar);
    let a = dt.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : gs(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new ti(e, t, a, i, null, l)), this.open++, r;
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
function Rd(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Zl.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Dd(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function ms(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function gs(n, e) {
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
const Ql = 65535, ea = Math.pow(2, 16);
function $d(n, e) {
  return n + e * ea;
}
function ys(n) {
  return n & Ql;
}
function Ld(n) {
  return (n - (n & Ql)) / ea;
}
const ta = 1, na = 2, li = 4, ra = 8;
class lo {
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
    return (this.delInfo & ra) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (ta | li)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (na | li)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & li) > 0;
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
    let t = 0, r = ys(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + Ld(e);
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
        let m = e == (t < 0 ? a : d) ? null : $d(l / 3, e - a), g = e == a ? na : e == d ? ta : li;
        return (t < 0 ? e != a : e != d) && (g |= ra), new lo(p, g, m);
      }
      i += c - u;
    }
    return r ? e + i : new lo(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = ys(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
class Si {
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
    return new Si(this._maps, this.mirror, e, t);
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
    let e = new Si();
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
    return r ? e : new lo(e, i, null);
  }
}
const qi = /* @__PURE__ */ Object.create(null);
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
    let r = qi[t.stepType];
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
    if (e in qi)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return qi[e] = t, t.prototype.jsonID = e, t;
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
      if (o instanceof $r)
        return Tt.fail(o.message);
      throw o;
    }
  }
}
function Ro(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Ro(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return X.fromArray(r);
}
class Nn extends Pt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new ge(Ro(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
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
    let t = e.slice(this.from, this.to), r = new ge(Ro(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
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
    return Tt.fromReplace(e, this.pos, this.pos + 1, new ge(X.from(r), 0, t.isLeaf ? 0 : 1));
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
Pt.jsonID("addNodeMark", Tn);
class Hn extends Pt {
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
    return Tt.fromReplace(e, this.pos, this.pos + 1, new ge(X.from(r), 0, t.isLeaf ? 0 : 1));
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
Pt.jsonID("removeNodeMark", Hn);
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
    return this.structure && ao(e, this.from, this.to) ? Tt.fail("Structure replace would overwrite content") : Tt.fromReplace(e, this.from, this.to, this.slice);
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
      let t = this.slice.size + e.slice.size == 0 ? ge.empty : new ge(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Nt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? ge.empty : new ge(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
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
    return new Nt(t.from, t.to, ge.fromJSON(e, t.slice), !!t.structure);
  }
}
Nt.MAP_BIAS = 1;
Pt.jsonID("replace", Nt);
class It extends Pt {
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
    if (this.structure && (ao(e, this.from, this.gapFrom) || ao(e, this.gapTo, this.to)))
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
    return new It(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new It(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new It(t.from, t.to, t.gapFrom, t.gapTo, ge.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Pt.jsonID("replaceAround", It);
function ao(n, e, t) {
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
      let f = Math.max(u, e), p = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = p : i.push(s = new sn(f, p, d[g])));
      l && l.to == f ? l.to = p : o.push(l = new Nn(f, p, r));
    }
  }), i.forEach((a) => n.step(a)), o.forEach((a) => n.step(a));
}
function Pd(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, l) => {
    if (!s.isInline)
      return;
    o++;
    let a = null;
    if (r instanceof zi) {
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
  }), i.forEach((s) => n.step(new sn(s.from, s.to, s.style)));
}
function Do(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new Nt(l, c, ge.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        t.allowsMarkType(u.marks[f].type) || n.step(new sn(l, c, u.marks[f]));
      if (i && u.isText && t.whitespace != "pre") {
        let f, p = /\r?\n|\r/g, m;
        for (; f = p.exec(u.text); )
          m || (m = new ge(X.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new Nt(l + f.index, l + f.index + f[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(X.empty, !0);
    n.replace(l, l, new ge(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function Od(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function br(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Od(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function Fd(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = X.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, c = X.from(r.node(m).copy(c)), d++) : a--;
  let f = X.empty, p = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = X.from(i.node(m).copy(f)), p++) : u++;
  n.step(new It(a, u, s, l, new ge(c.append(f), d, p), c.size - d, !0));
}
function ia(n, e, t = null, r = n) {
  let i = Bd(n, e), o = i && Kd(r, e);
  return o ? i.map(bs).concat({ type: e, attrs: t }).concat(o.map(bs)) : null;
}
function bs(n) {
  return { type: n, attrs: null };
}
function Bd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Kd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function _d(n, e, t) {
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
  n.step(new It(i, o, i, o, new ge(r, 0, 0), t.length, !0));
}
function Hd(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && jd(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let p = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        p && !m ? u = !1 : !p && m && (u = !0);
      }
      u === !1 && sa(n, s, l, o), Do(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), f = c.map(l + s.nodeSize, 1);
      return n.step(new It(d, f, d + 1, f - 1, new ge(X.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && oa(n, s, l, o), !1;
    }
  });
}
function oa(n, e, t, r) {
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
function sa(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function jd(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Wd(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new It(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new ge(X.from(s), 0, 0), 1, !0));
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
function qd(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = X.empty, s = X.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = X.from(i.node(l).copy(o));
    let c = r && r[u];
    s = X.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new Nt(e, e, new ge(o.append(s), t, t), !0));
}
function Wn(n, e) {
  let t = n.resolve(e), r = t.index();
  return la(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Vd(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function la(n, e) {
  return !!(n && e && !n.isLeaf && Vd(n, e));
}
function Pi(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && la(o, s) && r.node(i).canReplace(l, l + 1))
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
    sa(n, c.node(), c.before(), l);
  }
  s.inlineContent && Do(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new Nt(u, a.map(e + t, -1), ge.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    oa(n, c.node(), c.before(), n.steps.length);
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
function Oi(n, e, t = e, r = ge.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return aa(i, o, r) ? new Nt(e, t, r) : new Jd(i, o, r).fit();
}
function aa(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Jd {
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
    let a = new ge(o, s, l);
    return e > -1 ? new It(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new Nt(r.pos, i.pos, a) : null;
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
        r ? (o = Vi(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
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
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Vi(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new ge(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Vi(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new ge(Nr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new ge(Nr(e, t, 1), t, r);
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
      let g = l.child(u), v = d.matchType(g.type);
      if (!v)
        break;
      u++, (u > 1 || a == 0 || g.content.size) && (d = v, c.push(ca(g.mark(f.allowedMarks(g.marks)), u == 1 ? a : 0, u == l.childCount ? p : -1)));
    }
    let m = u == l.childCount;
    m || (p = -1), this.placed = Tr(this.placed, t, X.from(c)), this.frontier[t].match = d, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = l; g < p; g++) {
      let y = v.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), v = y.content;
    }
    this.unplaced = m ? e == 0 ? ge.empty : new ge(Nr(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new ge(Nr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !Yi(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = Yi(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = Yi(e, l, u, a, !0);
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
    t.fit.childCount && (this.placed = Tr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = Tr(this.placed, this.depth, X.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(X.empty, !0);
    t.childCount && (this.placed = Tr(this.placed, this.frontier.length, t));
  }
}
function Nr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(Nr(n.firstChild.content, e - 1, t)));
}
function Tr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Tr(n.lastChild.content, e - 1, t)));
}
function Vi(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function ca(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, ca(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(X.empty, !0)))), n.copy(r);
}
function Yi(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !Gd(t, o.content, s) ? l : null;
}
function Gd(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Xd(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Zd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (aa(i, o, r))
    return n.step(new Nt(e, t, r));
  let s = da(i, o);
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
    let p = u[f], m = Xd(p.type);
    if (m && !p.sameMarkup(i.node(Math.abs(l) - 1)))
      c = f;
    else if (m || !p.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let p = (f + c + 1) % (r.openStart + 1), m = u[p];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let v = s[(g + a) % s.length], y = !0;
        v < 0 && (y = !1, v = -v);
        let x = i.node(v - 1), C = i.index(v - 1);
        if (x.canReplaceWith(C, C, m.type, m.marks))
          return n.replace(i.before(v), y ? o.after(v) : t, new ge(ua(r.content, 0, r.openStart, p), p, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let p = s[f];
    p < 0 || (e = i.before(p), t = o.after(p));
  }
}
function ua(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(ua(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(X.empty, !0));
  }
  return n;
}
function Qd(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = Ud(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new ge(X.from(r), 0, 0));
}
function ef(n, e, t) {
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
  let o = da(r, i);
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
function da(n, e) {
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
    return Tt.fromReplace(e, this.pos, this.pos + 1, new ge(X.from(i), 0, t.isLeaf ? 0 : 1));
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
class Pr extends Pt {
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
Pt.jsonID("docAttr", Pr);
let ur = class extends Error {
};
ur = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
ur.prototype = Object.create(Error.prototype);
ur.prototype.constructor = ur;
ur.prototype.name = "TransformError";
class tf {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Si();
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
  replace(e, t = e, r = ge.empty) {
    let i = Oi(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new ge(X.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, ge.empty);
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
    return Qd(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return ef(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Fd(this, e, t), this;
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
    return Wd(this, e, t, r, i), this;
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
    if (t instanceof dt)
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
    return qd(this, e, t, r), this;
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
    return Pd(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Do(this, e, t, r), this;
  }
}
const Ui = /* @__PURE__ */ Object.create(null);
class gt {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new nf(e.min(t), e.max(t))];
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
  replace(e, t = ge.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? ge.empty : t), l == 0 && ws(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), ws(e, r, t.isInline ? -1 : 1));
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
    let r = Ui[t.type];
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
    if (e in Ui)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Ui[e] = t, t.prototype.jsonID = e, t;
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
class nf {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let vs = !1;
function xs(n) {
  !vs && !n.parent.inlineContent && (vs = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class jt extends gt {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    xs(e), xs(t), super(e, t);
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
  replace(e, t = ge.empty) {
    if (super.replace(e, t), t == ge.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof jt && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Fi(this.anchor, this.head);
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
class Fi {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Fi(e.map(this.anchor), e.map(this.head));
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
    return new ge(X.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ft && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new $o(this.anchor);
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
class $o {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Fi(r, r) : new $o(r);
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
  replace(e, t = ge.empty) {
    if (t == ge.empty) {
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
    return rf;
  }
}
gt.jsonID("all", ln);
const rf = {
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
function ws(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof Nt || i instanceof It))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, a, u, c) => {
    s == null && (s = c);
  }), n.setSelection(gt.near(n.doc.resolve(s), t));
}
function ks(n, e) {
  return !e || !n ? n : n.bind(e);
}
class ni {
  constructor(e, t, r) {
    this.name = e, this.init = ks(t.init, r), this.apply = ks(t.apply, r);
  }
}
new ni("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new ni("selection", {
  init(n, e) {
    return n.selection || gt.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new ni("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new ni("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const fa = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function ha(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const pa = (n, e, t) => {
  let r = ha(n, t);
  if (!r)
    return !1;
  let i = Lo(r);
  if (!i) {
    let s = r.blockRange(), l = s && br(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Sa(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "end") || ft.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = Oi(n.doc, r.before(s), r.after(s), ge.empty);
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
}, of = (n, e, t) => {
  let r = ha(n, t);
  if (!r)
    return !1;
  let i = Lo(r);
  return i ? ma(n, i, e) : !1;
}, sf = (n, e, t) => {
  let r = ya(n, t);
  if (!r)
    return !1;
  let i = zo(r);
  return i ? ma(n, i, e) : !1;
};
function ma(n, e, t) {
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
  let u = Oi(n.doc, o, a, ge.empty);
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
const ga = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = Lo(r);
  }
  let s = o && o.nodeBefore;
  return !s || !ft.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ft.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Lo(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function ya(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const ba = (n, e, t) => {
  let r = ya(n, t);
  if (!r)
    return !1;
  let i = zo(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Sa(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "start") || ft.isSelectable(o))) {
    let s = Oi(n.doc, r.before(), r.after(), ge.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(dr(o, "start") ? gt.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : ft.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, va = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = zo(r);
  }
  let s = o && o.nodeAfter;
  return !s || !ft.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ft.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function zo(n) {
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
const lf = (n, e) => {
  let t = n.selection, r = t instanceof ft, i;
  if (r) {
    if (t.node.isTextblock || !Wn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Pi(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(ft.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, af = (n, e) => {
  let t = n.selection, r;
  if (t instanceof ft) {
    if (t.node.isTextblock || !Wn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Pi(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, cf = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && br(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, xa = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Po(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const uf = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = Po(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(gt.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, wa = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof ln || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = Po(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(jt.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, ka = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (yn(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && br(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function df(n) {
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
        u = i.end(p) == i.pos + (i.depth - p), c = i.start(p) == i.pos - (i.depth - p), a = Po(i.node(p - 1).contentMatchAt(i.indexAfter(p - 1))), s.unshift(u && a ? { type: a } : null), l = p;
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
const ff = df(), hf = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(ft.create(n.doc, i))), !0);
};
function pf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Wn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Sa(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && pf(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let p = e.pos + o.nodeSize, m = X.empty;
      for (let y = s.length - 1; y >= 0; y--)
        m = X.from(s[y].create(null, m));
      m = X.from(i.copy(m));
      let g = n.tr.step(new It(e.pos - 1, p, e.pos, p, new ge(m, 1, 0), s.length, !0)), v = g.doc.resolve(p + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && Wn(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : gt.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), f = d && br(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (u && dr(o, "start", !0) && dr(i, "end")) {
    let p = i, m = [];
    for (; m.push(p), !p.isTextblock; )
      p = p.lastChild;
    let g = o, v = 1;
    for (; !g.isTextblock; g = g.firstChild)
      v++;
    if (p.canReplace(p.childCount, p.childCount, g.content)) {
      if (t) {
        let y = X.empty;
        for (let C = m.length - 1; C >= 0; C--)
          y = X.from(m[C].copy(y));
        let x = n.tr.step(new It(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new ge(y, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Ca(n) {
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
const mf = Ca(-1), gf = Ca(1);
function yf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && ia(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function Ss(n, e = null) {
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
function Oo(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Oo(fa, pa, ga);
Oo(fa, ba, va);
Oo(xa, wa, ka, ff);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function bf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return vf(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function vf(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new xi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new xi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = ia(o, t, r, e);
  return l ? (n && xf(n, e, l, i, t), !0) : !1;
}
function xf(n, e, t, r, i) {
  let o = X.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = X.from(t[c].type.create(t[c].attrs, o));
  n.step(new It(e.start - (r ? 2 : 0), e.end, e.start, e.end, new ge(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, f = !0; c < d; c++, f = !1)
    !f && yn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function wf(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? kf(e, t, n, o) : Sf(e, t, o) : !0 : !1;
  };
}
function kf(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new It(o - 1, s, o, s, new ge(X.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new xi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = br(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Wn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function Sf(n, e, t) {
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
  return r.step(new It(d - (l ? 1 : 0), f + (a ? 1 : 0), d + 1, f - 1, new ge((l ? X.empty : X.from(i.copy(X.empty))).append(a ? X.empty : X.from(i.copy(X.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Cf(n) {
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
      let u = a.lastChild && a.lastChild.type == l.type, c = X.from(u ? n.create() : null), d = new ge(X.from(n.create(null, X.from(l.type.create(null, c)))), u ? 3 : 1, 0), f = o.start, p = o.end;
      t(e.tr.step(new It(f - (u ? 3 : 1), p, f, p, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Na(n) {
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
var Nf = class Ta {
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
        const v = this.buildProps(u, t), y = p(...g)(v);
        return l.push(y), d;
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
    const e = Ta.createFakeChain();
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
      state: Na({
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
const Tf = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), Ef = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Mf = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: u, mapping: c } = e, d = u.resolve(c.map(a)), f = u.resolve(c.map(a + l.nodeSize)), p = d.blockRange(f);
      if (!p) return;
      const m = br(p);
      if (l.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(p.start, g);
      }
      (m || m === 0) && e.lift(p, m);
    });
  }), !0;
}, Af = (n) => (e) => n(e), If = () => ({ state: n, dispatch: e }) => wa(n, e), Rf = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Qt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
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
function zt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const $f = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = zt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Lf = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, zf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Cs = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return zf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Pf = (n, e, t) => ({
  from: Cs(n, t, "left"),
  to: Cs(e, t, "right")
}), Of = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = Pf(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(Qt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Ff = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Bf = () => ({ state: n, dispatch: e }) => uf(n, e);
function Kf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Ci(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Kf(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ea(n, e, t = {}) {
  return n.find((r) => r.type === e && Ci(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Ns(n, e, t = {}) {
  return !!Ea(n, e, t);
}
function Ma(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((a) => a.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((a) => a.type === e)) return;
  if (!t) {
    const a = r.node.marks.find((u) => u.type === e);
    a && (t = a.attrs);
  }
  if (!Ea([...r.node.marks], e, t)) return;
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
function Rn(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const _f = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = Rn(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = Ma(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const f = Qt.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Hf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Aa(n) {
  return n instanceof Qt;
}
function On(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function jf(n, e = null) {
  if (!e) return null;
  const t = tr.atStart(n), r = tr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Qt.create(n, On(0, i, o), On(n.content.size, i, o)) : Qt.create(n, On(e, i, o), On(e, i, o));
}
function Ts() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Ni() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Wf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const qf = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Ni() || Ts()) && r.dom.focus(), Wf() && !Ni() && !Ts() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !Aa(t.state.selection))
    return s(), !0;
  const l = jf(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Vf = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Yf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Ia = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Ia(r);
  }
  return n;
};
function ri(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Ia(t);
}
function Ra(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function fr(n, e, t) {
  if (Ra(n)) return n;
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
      const a = new Ed({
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
      if (t.slice ? ir.fromSchema(a).parseSlice(ri(n), t.parseOptions) : ir.fromSchema(a).parse(ri(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = ir.fromSchema(e);
    return t.slice ? o.parseSlice(ri(n), t.parseOptions).content : o.parse(ri(n), t.parseOptions);
  }
  return fr("", e, t);
}
function Da(n) {
  return !("type" in n);
}
function $a(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof Nt || i instanceof It)) return;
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
    }, f = !0, p = !0;
    const m = Da(l) ? l.content : [l];
    if (m.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, p = p ? v.isBlock : !1;
    }), c === d && p) {
      const { parent: v } = r.doc.resolve(c);
      v.isTextblock && !v.type.spec.code && !v.childCount && (c -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : Ra(e) ? g = m.map((v) => {
        var y;
        return (y = v.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, c, d);
    else {
      g = X.from(m);
      const v = r.doc.resolve(c), y = v.node(), x = v.parentOffset === 0, C = y.isText || y.isTextblock, w = y.content.size > 0;
      x && C && w && p && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
    }
    t.updateSelection && $a(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: c,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: c,
      text: g
    });
  }
  return !0;
};
function La(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Jf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = La(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([p]) => c.includes(p))) : {};
  let f;
  if (s) {
    const p = fr(s, r.schema);
    f = u.createAndFill(d, p);
  } else f = u.createAndFill(d);
  return f ? (t && (e.insert(a.pos, f), l && $a(e, e.steps.length - 1, -1)), !0) : !1;
}, Gf = () => ({ state: n, dispatch: e }) => lf(n, e), Xf = () => ({ state: n, dispatch: e }) => af(n, e), Zf = () => ({ state: n, dispatch: e }) => pa(n, e), Qf = () => ({ state: n, dispatch: e }) => ba(n, e), eh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Pi(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, th = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Pi(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, nh = () => ({ state: n, dispatch: e }) => of(n, e), rh = () => ({ state: n, dispatch: e }) => sf(n, e);
function za() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function ih(n) {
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
      Ni() || za() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const oh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = ih(n).split(/-(?!$)/), s = o.find((u) => ![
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
function Fo(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? zt(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const f = Math.max(r, d), p = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: f,
      to: p
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => Ci(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const sh = (n, e = {}) => ({ state: t, dispatch: r }) => Fo(t, zt(n, t.schema), e) ? cf(t, r) : !1, lh = () => ({ state: n, dispatch: e }) => ka(n, e), ah = (n) => ({ state: e, dispatch: t }) => {
  const r = zt(n, e.schema);
  return wf(r)(e, t);
}, ch = () => ({ state: n, dispatch: e }) => xa(n, e);
function Pa(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Es(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const uh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Pa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = zt(n, r.schema)), l === "mark" && (s = Rn(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, Es(c.attrs, e))), s && c.marks.length && c.marks.forEach((f) => {
        s === f.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(Es(f.attrs, e))));
      });
    });
  }), a;
}, dh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), fh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Ec(n.doc);
    n.setSelection(t);
  }
  return !0;
}, hh = () => ({ state: n, dispatch: e }) => ga(n, e), ph = () => ({ state: n, dispatch: e }) => va(n, e), mh = () => ({ state: n, dispatch: e }) => hf(n, e), gh = () => ({ state: n, dispatch: e }) => gf(n, e), yh = () => ({ state: n, dispatch: e }) => mf(n, e);
function bh(n, e, t = {}, r = {}) {
  return fr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const vh = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = bh(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const c = Da(u) ? u.content : [u];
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
function xh(n, e) {
  const t = Rn(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function wh(n, e) {
  const t = new tf(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function kh(n, e) {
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
function Bo(n) {
  return (e) => kh(e.$from, n);
}
function Or(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Or(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Or(n.parent, e, t) : null
  }) : n.config[e];
}
function Sh(n) {
  return typeof n == "function";
}
function co(n, e = void 0, ...t) {
  return Sh(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Oa(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function Ch(n, e, t) {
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
function Nh(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Th(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function Eh(n) {
  const e = Th(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function Mh(n) {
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
  }), Eh(r);
}
function ai(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Ah(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? Rn(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => Ci(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const f = c.pos, p = d.pos;
    n.doc.nodesBetween(f, p, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const v = Math.max(f, g), y = Math.min(p, g + m.nodeSize), x = y - v;
      s += x, l.push(...m.marks.map((C) => ({
        mark: C,
        from: v,
        to: y
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => Ci(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function Ji(n, e) {
  const { nodeExtensions: t } = Oa(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = co(Or(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function Fa(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (Fa(o, {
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
  if (Aa(r) && (i = r.$cursor), i) {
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
const Rh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = Rn(n, r.schema);
  if (i)
    if (s) {
      const u = xh(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(c, d, (f, p) => {
        const m = Math.max(p, c), g = Math.min(p + f.nodeSize, d);
        f.marks.find((v) => v.type === a) ? f.marks.forEach((v) => {
          a === v.type && t.addMark(m, g, a.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(m, g, a.create(e));
      });
    });
  return Ih(r, t, a);
}, Dh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), $h = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = zt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => Ss(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => Ss(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Lh = (n) => ({ tr: e, dispatch: t }) => {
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
}, Ph = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Qt.atStart(r).from, l = Qt.atEnd(r).to, a = On(i, s, l), u = On(o, s, l), c = Qt.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, Oh = (n) => ({ state: e, dispatch: t }) => {
  const r = zt(n, e.schema);
  return Cf(r)(e, t);
};
function Ms(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Fh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = ai(u, l.node().type.name, l.node().attrs);
  if (o instanceof lr && o.node.isBlock)
    return !l.parentOffset || !yn(s, l.pos) ? !1 : (r && (n && Ms(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, f = l.depth === 0 ? void 0 : La(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let p = d && f ? [{
    type: f,
    attrs: c
  }] : void 0, m = yn(e.doc, e.mapping.map(l.pos), 1, p);
  if (!p && !m && yn(e.doc, e.mapping.map(l.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, p = f ? [{
    type: f,
    attrs: c
  }] : void 0), r) {
    if (m && (o instanceof Qt && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, p), f && !d && !l.parentOffset && l.parent.type !== f)) {
      const g = e.mapping.map(l.before()), v = e.doc.resolve(g);
      l.node(-1).canReplaceWith(v.index(), v.index() + 1, f) && e.setNodeMarkup(e.mapping.map(l.before()), f);
    }
    n && Ms(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Bh = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = zt(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let y = X.empty;
      const x = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let j = l.depth - x; j >= l.depth - 3; j -= 1) y = X.from(l.node(j).copy(y));
      const C = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, w = {
        ...ai(d, l.node().type.name, l.node().attrs),
        ...e
      }, E = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(w)) || void 0;
      y = y.append(X.from(s.createAndFill(null, E) || void 0));
      const S = l.before(l.depth - (x - 1));
      t.replace(S, l.after(-C), new ge(y, 4 - x, 0));
      let D = -1;
      t.doc.nodesBetween(S, t.doc.content.size, (j, k) => {
        if (D > -1) return !1;
        j.isTextblock && j.content.size === 0 && (D = k + 1);
      }), D > -1 && t.setSelection(Qt.near(t.doc.resolve(D))), t.scrollIntoView();
    }
    return !0;
  }
  const p = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, m = {
    ...ai(d, c.type.name, c.attrs),
    ...e
  }, g = {
    ...ai(d, l.node().type.name, l.node().attrs),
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
    const { selection: y, storedMarks: x } = r, { splittableMarks: C } = o.extensionManager, w = x || y.$to.parentOffset && y.$from.marks();
    if (t.split(l.pos, 2, v).scrollIntoView(), !w || !i) return !0;
    const E = w.filter((S) => C.includes(S.type.name));
    t.ensureMarks(E);
  }
  return !0;
};
function As(n) {
  return !n || n === "1" ? null : n;
}
function Ba(n, e) {
  return As(n) === As(e);
}
const Gi = (n, e) => {
  const t = Bo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, t.pos)) || !Ba(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Xi = (n, e) => {
  const t = Bo((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, r)) || !Ba(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Kh(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Qt.between(r, i);
}
const _h = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, p = zt(n, s.schema), m = zt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: y, $to: x } = g, C = y.blockRange(x), w = v || g.$to.parentOffset && g.$from.marks();
  if (!C) return !1;
  const E = Bo((L) => Ji(L.type.name, d))(g), S = g.from === 0 && g.to === s.doc.content.size, D = s.doc.content.content, j = D.length === 1 ? D[0] : null, k = S && j && Ji(j.type.name, d) ? {
    node: j,
    pos: 0
  } : null, H = E ?? k, P = !!E && C.depth >= 1 && C.depth - E.depth <= 1, q = !!k;
  if ((P || q) && H) {
    if (H.node.type === p)
      return S && q ? a().command(({ tr: L, dispatch: B }) => {
        const _ = Kh(L);
        return _ ? (L.setSelection(_), B && B(L), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Ji(H.node.type.name, d) && p.validContent(H.node.content)) return a().command(() => (o.setNodeMarkup(H.pos, p), !0)).command(() => Gi(o, p)).command(() => Xi(o, p)).run();
  }
  return !t || !w || !l ? a().command(() => c().wrapInList(p, r) ? !0 : u.clearNodes()).wrapInList(p, r).command(() => Gi(o, p)).command(() => Xi(o, p)).run() : a().command(() => {
    const L = c().wrapInList(p, r), B = w.filter((_) => f.includes(_.type.name));
    return o.ensureMarks(B), L ? !0 : u.clearNodes();
  }).wrapInList(p, r).command(() => Gi(o, p)).command(() => Xi(o, p)).run();
}, Hh = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = Rn(n, r.schema);
  return Ah(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, jh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = zt(n, r.schema), s = zt(e, r.schema), l = Fo(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, Wh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = zt(n, t.schema);
  return Fo(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, qh = () => ({ state: n, dispatch: e }) => {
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
}, Vh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = Rn(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: f, to: p } = s;
    const m = Ma(a, l, (d = a.marks().find((g) => g.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, p = m.to), t.removeMark(f, p, l);
  } else c.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, l);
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
}, Jh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Pa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = zt(n, r.schema)), l === "mark" && (s = Rn(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, d = u.$to.pos;
    let f, p, m, g;
    t.selection.empty ? r.doc.nodesBetween(c, d, (v, y) => {
      o && o === v.type && (a = !0, m = Math.max(y, c), g = Math.min(y + v.nodeSize, d), f = y, p = v);
    }) : r.doc.nodesBetween(c, d, (v, y) => {
      y < c && o && o === v.type && (a = !0, m = Math.max(y, c), g = Math.min(y + v.nodeSize, d), f = y, p = v), y >= c && y <= d && (o && o === v.type && (a = !0, i && t.setNodeMarkup(y, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((x) => {
        if (s === x.type && (a = !0, i)) {
          const C = Math.max(y, c), w = Math.min(y + v.nodeSize, d);
          t.addMark(C, w, s.create({
            ...x.attrs,
            ...e
          }));
        }
      }));
    }), p && (f !== void 0 && i && t.setNodeMarkup(f, void 0, {
      ...p.attrs,
      ...e
    }), s && p.marks.length && p.marks.forEach((v) => {
      s === v.type && i && t.addMark(m, g, s.create({
        ...v.attrs,
        ...e
      }));
    }));
  }), a;
}, Gh = new cn("__tiptap_decorations__"), Xh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Gh, {
  type: "force",
  name: n
}), !0), Zh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = zt(n, t.schema);
  return yf(i, e)(t, r);
}, Qh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = zt(n, t.schema);
  return bf(i, e)(t, r);
};
var ep = /* @__PURE__ */ ud({
  blur: () => Tf,
  clearContent: () => Ef,
  clearNodes: () => Mf,
  command: () => Af,
  createParagraphNear: () => If,
  cut: () => Rf,
  deleteCurrentNode: () => Df,
  deleteNode: () => $f,
  deleteRange: () => Lf,
  deleteSelection: () => Of,
  enter: () => Ff,
  exitCode: () => Bf,
  extendMarkRange: () => _f,
  first: () => Hf,
  focus: () => qf,
  forEach: () => Vf,
  insertContent: () => Yf,
  insertContentAt: () => Uf,
  insertDefaultBlock: () => Jf,
  joinBackward: () => Zf,
  joinDown: () => Xf,
  joinForward: () => Qf,
  joinItemBackward: () => eh,
  joinItemForward: () => th,
  joinTextblockBackward: () => nh,
  joinTextblockForward: () => rh,
  joinUp: () => Gf,
  keyboardShortcut: () => oh,
  lift: () => sh,
  liftEmptyBlock: () => lh,
  liftListItem: () => ah,
  newlineInCode: () => ch,
  resetAttributes: () => uh,
  scrollIntoView: () => dh,
  selectAll: () => fh,
  selectNodeBackward: () => hh,
  selectNodeForward: () => ph,
  selectParentNode: () => mh,
  selectTextblockEnd: () => gh,
  selectTextblockStart: () => yh,
  setContent: () => vh,
  setMark: () => Rh,
  setMeta: () => Dh,
  setNode: () => $h,
  setNodeSelection: () => Lh,
  setTextDirection: () => zh,
  setTextSelection: () => Ph,
  sinkListItem: () => Oh,
  splitBlock: () => Fh,
  splitListItem: () => Bh,
  toggleList: () => _h,
  toggleMark: () => Hh,
  toggleNode: () => jh,
  toggleWrap: () => Wh,
  undoInputRule: () => qh,
  unsetAllMarks: () => Vh,
  unsetMark: () => Yh,
  unsetTextDirection: () => Uh,
  updateAttributes: () => Jh,
  updateDecorations: () => Xh,
  wrapIn: () => Zh,
  wrapInList: () => Qh
});
typeof process < "u" && process.env.NODE_ENV;
function tp(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function ii(n) {
  return tp(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Ka(n, e) {
  const t = { ...n };
  return ii(n) && ii(e) && Object.keys(e).forEach((r) => {
    ii(e[r]) && ii(n[r]) ? t[r] = Ka(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var _a = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...co(Or(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...co(Or(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Ka(this.options, n)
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
}, np = class Ha extends _a {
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
}, nn = class ja extends _a {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new ja(t);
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
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = Nh(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => Ch(r, {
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
    return { ...ep };
  }
});
nn.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = wh(n.before, [n, ...e]);
      Mh(a).forEach((c) => {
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
        if (c instanceof sn) {
          var f, p;
          const m = u.slice(d).map(c.from, -1), g = u.slice(d).map(c.to), v = u.invert().map(m, -1), y = u.invert().map(g), x = m > 0 ? (f = a.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((w) => w.eq(c.mark)) : !1, C = (p = a.doc.nodeAt(g)) === null || p === void 0 ? void 0 : p.marks.some((w) => w.eq(c.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: c.mark,
            from: c.from,
            to: c.to,
            deletedRange: {
              from: v,
              to: y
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
const rp = new cn("focusEvents");
nn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new vn({
      key: rp,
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
        const { selection: a, doc: u } = l, { empty: c, $anchor: d } = a, { pos: f, parent: p } = d, m = d.parent.isTextblock && f > 0 ? l.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, v = d.pos - d.parentOffset, y = g && m.parent.childCount === 1 ? v === d.pos : tr.atStart(u).from === f;
        return !c || !p.type.isTextblock || p.textContent.length || !y || y && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return Ni() || za() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new cn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((p) => p.getMeta("composition"))) return;
        const r = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), i = n.some((p) => p.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = tr.atStart(e.doc).from, u = tr.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !Fa(t.doc)) return;
        const c = t.tr, d = Na({
          state: t,
          transaction: c
        }), { commands: f } = new Nf({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!c.steps.length)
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
    const { nodeExtensions: n } = Oa(this.extensions);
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
const ip = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), op = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), sp = /^(https?:\/\/|mailto:)/i;
function lp(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    op.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function uo(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const a of Array.from(e.childNodes)) l.appendChild(uo(a));
    return l;
  };
  if (!ip.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!sp.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = lp(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), a = e.getAttribute("rel");
    l && i.setAttribute("target", l), a && i.setAttribute("rel", a);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(uo(l));
  return i;
}
function Wa(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function ap(n) {
  const e = Wa(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(uo(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function og(n) {
  const e = Wa(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function sg(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function cp(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Is(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const up = { text: "#52525b" }, dp = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", l = t.options, a = ((f = l.resolve) == null ? void 0 : f.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? up, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ h(
    Cc,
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
        var y;
        if (p.button !== 0 || !r.isEditable) return;
        p.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = i.state.doc.resolve(m), v = g.nodeAfter;
        v && lr.isSelectable(v) && i.dispatch(i.state.tr.setSelection(new lr(g))), (y = l.onTokenClick) == null || y.call(l, s, p.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ h("span", { className: "rt-token-nested", children: c }) : c
    }
  );
}, fp = Fc.extend({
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
    return Sc(dp);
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
    return ["span", kc({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), hp = 240, pp = 280, mp = ({ props: n, onApi: e }) => {
  const t = $i(), r = N(e);
  r.current = e, ue(() => {
    r.current(t);
  }, [t]);
  const i = N(null);
  ue(() => {
    var s;
    t.pointerDriven || bn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), ue(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = _r();
  return /* @__PURE__ */ h(Hr.Provider, { value: t, children: /* @__PURE__ */ h(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: pp, maxHeight: hp },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ h("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ h(
        gp,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, gp = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = El({
    label: () => n.label,
    activate: t
  }), s = et(), l = { padding: `${Y(8, 12, s)}px ${Y(12, 16, s)}px`, fontSize: Y(12, 14, s) };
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
        /* @__PURE__ */ h("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ h("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ h("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
}, Rs = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ h(mp, { props: r, onApi: (i) => {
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
      const o = Bc(i);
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
}, yp = np.create({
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
}), ci = new cn("retainedSelectionHighlight"), bp = nn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new vn({
        key: ci,
        state: {
          init: () => ({ held: !1, decorations: Yr.empty }),
          apply(n, e) {
            const t = n.getMeta(ci), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Yr.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Yr.empty : Yr.create(n.doc, [Mc.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = ci.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), lg = {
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
function qa(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function vp(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = qa(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const xp = it.forwardRef(({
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
  const m = Kt(), g = (m == null ? void 0 : m.mode) ?? "dark", v = (m == null ? void 0 : m.accent) ?? "zinc", y = N(a);
  y.current = a;
  const x = N(u);
  x.current = u;
  const C = N(c);
  C.current = c;
  const w = N(d);
  w.current = d;
  const E = N(f);
  E.current = f;
  const S = N(null), D = N(null), j = N(e);
  j.current = e;
  const k = N(r);
  k.current = r;
  const H = N(l);
  H.current = l;
  const P = N(null), q = (R) => {
    var O;
    const M = R.getAttributes("textStyle"), ee = R.getAttributes("reportTextStyle"), { from: T, to: G, empty: le } = R.state.selection;
    let Ee = !1, ne = !1, Ce = !1;
    if (!le) {
      const Ne = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set(), $e = /* @__PURE__ */ new Set();
      R.state.doc.nodesBetween(T, G, (Be) => {
        if (!Be.isText) return;
        const De = Be.marks.find((Fe) => Fe.type.name === "textStyle");
        Ne.add((De == null ? void 0 : De.attrs.fontFamily) || ""), pe.add((De == null ? void 0 : De.attrs.fontSize) || "");
        const be = Be.marks.find((Fe) => Fe.type.name === "reportTextStyle");
        $e.add((be == null ? void 0 : be.attrs.styleId) || "");
      }), Ee = Ne.size > 1, ne = pe.size > 1, Ce = $e.size > 1;
    }
    const de = {
      bold: R.isActive("bold"),
      italic: R.isActive("italic"),
      underline: R.isActive("underline"),
      strike: R.isActive("strike"),
      link: R.isActive("link"),
      color: M.color || "",
      fontFamily: M.fontFamily || "",
      fontSize: M.fontSize || "",
      textStyle: ee.styleId || "",
      hasSelection: !le,
      fontFamilyMixed: Ee,
      fontSizeMixed: ne,
      textStyleMixed: Ce
    }, fe = P.current;
    fe && fe.bold === de.bold && fe.italic === de.italic && fe.underline === de.underline && fe.strike === de.strike && fe.link === de.link && fe.color === de.color && fe.fontFamily === de.fontFamily && fe.fontSize === de.fontSize && fe.textStyle === de.textStyle && fe.hasSelection === de.hasSelection && fe.fontFamilyMixed === de.fontFamilyMixed && fe.fontSizeMixed === de.fontSizeMixed && fe.textStyleMixed === de.textStyleMixed || (P.current = de, (O = H.current) == null || O.call(H, de));
  }, L = (R) => {
    var le;
    const M = R.state.selection;
    let ee = null;
    M instanceof lr && M.node.type.name === "token" ? (ee = { key: M.node.attrs.field ?? "", pos: M.from }, S.current = M.from) : S.current != null && (S.current = R.state.tr.mapping.map(S.current));
    const T = D.current, G = T && ee && T.key === ee.key && T.pos === ee.pos;
    !T && !ee || G || (D.current = ee, (le = E.current) == null || le.call(E, ee));
  }, B = (R) => {
    const M = ap(cp(R));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(M) ? "" : M;
  }, _ = it.useMemo(() => {
    const R = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: T }) => {
        var G;
        return ((G = x.current) == null ? void 0 : G.call(x, T)) ?? [];
      },
      command: ({ editor: T, range: G, props: le }) => {
        T.chain().focus().insertContentAt(G, { type: "token", attrs: { field: le.field } }).run();
      },
      render: Rs
    }, M = fp.configure({
      resolve: y.current ?? null,
      suggestion: R,
      onTokenClick: (T, G, le) => {
        var Ee;
        S.current = le, (Ee = w.current) == null || Ee.call(w, T, G, le);
      }
    }), ee = nn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Oc({
            pluginKey: new cn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: T, range: G }) => qa(T, G.from) != null,
            items: ({ editor: T, query: G }) => {
              var Ee;
              const le = vp(T);
              return le ? ((Ee = C.current) == null ? void 0 : Ee.call(C, le.chipKey, G)) ?? [] : [];
            },
            command: ({ editor: T, range: G, props: le }) => {
              T.chain().focus().insertContentAt(G, { type: "token", attrs: { field: le.field } }).run();
            },
            render: Rs
          })
        ];
      }
    });
    return [M, ee];
  }, []), re = it.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), Z = it.useMemo(
    () => re ? { attributes: re } : void 0,
    [re]
  ), $ = Nc({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Z ? { editorProps: Z } : {},
    extensions: [
      Ac,
      Ic.configure({ placeholder: t }),
      Rc,
      Dc,
      $c,
      yp,
      bp,
      Lc,
      Pc,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      zc.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ..._
    ],
    content: Is(n || ""),
    editable: !r,
    onUpdate: ({ editor: R }) => {
      j.current(B(R.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: R }) => {
      q(R), L(R);
    }
  });
  return ue(() => {
    if (!$ || $.isFocused) return;
    B($.getHTML()) !== n && (P.current = null, $.commands.setContent(Is(n || ""), { emitUpdate: !1 }), q($));
  }, [n, $]), ue(() => {
    $ && $.setEditable(!r);
  }, [r, $]), ue(() => {
    $ && (P.current = null, q($), L($));
  }, [$]), Vs(p, () => ({
    exec: (R, M, ee) => {
      if (!$ || k.current) return;
      const T = $.chain(), G = (ee == null ? void 0 : ee.focus) === !1 ? T : T.focus();
      switch (R) {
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
          M && G.setColor(M).run();
          break;
        case "unsetColor":
          G.unsetColor().run();
          break;
        case "fontFamily":
          M && G.setFontFamily(M).run();
          break;
        case "unsetFontFamily":
          G.unsetFontFamily().run();
          break;
        case "fontSize":
          M && G.setFontSize(M).run();
          break;
        case "unsetFontSize":
          G.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          M && G.setMark("reportTextStyle", { styleId: M }).unsetFontFamily().unsetFontSize().run();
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
          M && G.extendMarkRange("link").setLink({ href: M }).run();
          break;
        case "unlink":
          G.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (R) => $ == null ? void 0 : $.commands.focus(R),
    insertToken: (R) => {
      !$ || k.current || $.chain().focus().insertContent({ type: "token", attrs: { field: R } }).run();
    },
    replaceToken: (R) => {
      if (!$ || k.current) return;
      const M = S.current;
      M != null && $.commands.command(({ tr: ee }) => {
        const T = ee.doc.nodeAt(M);
        if (!T || T.type.name !== "token") return !1;
        ee.setNodeMarkup(M, void 0, { field: R });
        const G = ee.doc.resolve(M);
        return G.nodeAfter && G.nodeAfter.type.name === "token" && ee.setSelection(new lr(G)), !0;
      });
    },
    holdSelectionHighlight: (R) => {
      !$ || $.isDestroyed || $.view.dispatch($.state.tr.setMeta(ci, { held: R }));
    }
  }), [$]), /* @__PURE__ */ h("div", { "data-mode": g, "data-accent": v, className: "contents", children: /* @__PURE__ */ h(Tc, { editor: $, className: `richtext-editor ${i || ""}` }) });
});
xp.displayName = "RichTextEditor";
const wp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], kp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Ds = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ h("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ h("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Sp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = te(!1), s = Kt();
  s == null || s.mode;
  const l = Di(s);
  return /* @__PURE__ */ h(
    jr,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ A("button", { type: "button", disabled: e, className: `${ld} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ h("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ h("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ h(un, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: wp.map((a) => /* @__PURE__ */ h(Qn, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ h(In, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ h("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, Cp = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = te(!1), o = Li(), s = Kt(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Di(s), [u, c] = te(""), d = () => {
    var p;
    const f = u.trim();
    f && ((p = n.current) == null || p.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ h(
    jr,
    {
      open: r,
      onOpenChange: i,
      theme: a,
      width: "w-64",
      trigger: /* @__PURE__ */ h(
        ot,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ h(uc, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ A("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ h(
          "input",
          {
            value: u,
            onChange: (f) => c(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), an(f)) return;
                d();
              }
            },
            style: o.input,
            className: od + " w-full"
          }
        ),
        /* @__PURE__ */ A("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h(ot, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ h(
            ot,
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
}, ag = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = te(!1), d = (C, w) => {
    var E;
    return (E = n.current) == null ? void 0 : E.exec(C, w);
  }, f = Li(), p = Kt(), m = (p == null ? void 0 : p.mode) ?? "dark", g = Di(p), v = (C) => !!(r != null && r[C]), y = "flex items-center gap-1 shrink-0", x = a ? /* @__PURE__ */ h("div", { className: zl }) : null;
  return /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ A("div", { className: y, children: [
      /* @__PURE__ */ h(Gn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ h(ot, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ h(Gn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ h(ot, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ h(Gn, { content: "Underline", children: /* @__PURE__ */ h(ot, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ h(lc, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ h(Gn, { content: "Strikethrough", children: /* @__PURE__ */ h(ot, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ h(ac, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ h("div", { className: y, children: /* @__PURE__ */ h(Cp, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ h("div", { className: y, children: /* @__PURE__ */ h(
      jr,
      {
        open: u,
        onOpenChange: c,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ A(ot, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ h("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ h(Ds, {}),
          /* @__PURE__ */ h(un, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ A("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ h(
            "button",
            {
              onClick: () => {
                d("unsetColor"), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ h(Ds, { className: "w-3.5 h-3.5" })
            }
          ),
          kp.map((C) => /* @__PURE__ */ h(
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
    (o || s || l) && /* @__PURE__ */ A(lt, { children: [
      x,
      /* @__PURE__ */ A("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ h(Sp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ A("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ h(Gn, { content: "Clear formatting", children: /* @__PURE__ */ h(
            ot,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ h(cc, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ A(lt, { children: [
      x,
      /* @__PURE__ */ h("div", { className: y, children: i })
    ] })
  ] });
};
function Ko(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Np(n, e, t, r, i) {
  return Ko(n + e * i, t, r);
}
const Tp = 2;
function Ep(n, e, t, r, i) {
  return Ko(n + Math.trunc(e / Tp) * i, t, r);
}
const Mp = 3;
function cg({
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
  const [p, m] = te(null), [g, v] = te(!1), y = N(!1), x = N(null), C = N(null), w = N(null), E = et(), S = Rl(), D = u === void 0;
  ue(() => () => {
    var $;
    return ($ = x.current) == null ? void 0 : $.call(x);
  }, []), Qe(() => {
    const $ = w.current, R = C.current;
    !D && $ && R && (R.style.color = getComputedStyle($).color);
  }, [D, u]), ue(() => {
    y.current || m(null);
  }, [n]);
  const j = n ?? r, k = p !== null ? p : n != null ? String(n) : d ? "" : String(r), H = ($) => Ko($, e, t), P = ($) => {
    const R = Np(j, $, e, t, o);
    R !== j && (y.current && m(String(R)), i(R));
  }, q = ($) => {
    if (l || s || $.pointerType !== "mouse" || $.button !== 0) return;
    const R = $.currentTarget, M = $.clientY, ee = j;
    let T = ee, G = !1;
    const le = (ne) => {
      const Ce = M - ne.clientY;
      if (!G) {
        if (Math.abs(Ce) < Mp) return;
        G = !0, R.blur(), R.style.userSelect = "none";
      }
      const de = Ep(ee, Ce, e, t, o);
      de !== T && (T = de, i(de));
    }, Ee = () => {
      x.current = null, window.removeEventListener("pointermove", le), window.removeEventListener("pointerup", Ee), window.removeEventListener("pointercancel", Ee), R.style.userSelect = "", G && R.blur();
    };
    x.current = Ee, window.addEventListener("pointermove", le), window.addEventListener("pointerup", Ee), window.addEventListener("pointercancel", Ee);
  }, L = ($) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": $ === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || ($ === 1 ? j >= t : j <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (R) => R.preventDefault(),
    onClick: () => P($)
  }), B = D ? Y(22, 30, E) : Y(16, 22, E), _ = D ? Y(14, 18, E) : Y(11, 15, E), re = Math.max(0, Math.ceil((24 - (B - 2)) / 2)), Z = Math.round(Y(11, 5, E));
  return /* @__PURE__ */ A(
    "span",
    {
      ref: C,
      className: `ui-number ${D ? "ui-number-box" : ""}`,
      ...f ? { "data-theme": f } : {},
      children: [
        /* @__PURE__ */ h(
          "input",
          {
            ref: w,
            type: "number",
            "aria-label": a,
            title: c,
            placeholder: d,
            value: k,
            readOnly: s,
            disabled: l,
            className: u ?? "ui-input w-20",
            style: {
              ...D ? { ...S, minHeight: Y(28, 36, E) } : {},
              paddingRight: B + 2,
              cursor: l || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              y.current = !0, v(!0);
            },
            onChange: ($) => {
              const R = $.target.value;
              m(R);
              const M = parseInt(R, 10);
              R !== "" && !Number.isNaN(M) && i(H(M));
            },
            onBlur: () => {
              if (y.current = !1, v(!1), p === null) return;
              const $ = parseInt(p, 10);
              Number.isNaN($) || i(H($)), m(null);
            },
            onKeyDown: ($) => {
              if ($.key === "Enter") {
                if (an($)) return;
                $.target.blur();
              }
              $.key === "Escape" && (m(null), $.target.blur()), !s && !l && ($.key === "ArrowUp" || $.key === "ArrowDown") && ($.preventDefault(), P($.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: q
          }
        ),
        /* @__PURE__ */ A(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: B,
              "--ui-number-step-hit-x": `${re}px`,
              "--ui-number-step-overhang": `${Z}px`
            },
            children: [
              /* @__PURE__ */ h("button", { ...L(1), className: "ui-number-step", children: /* @__PURE__ */ h(dc, { style: { width: _, height: _ } }) }),
              /* @__PURE__ */ h("button", { ...L(-1), className: "ui-number-step", children: /* @__PURE__ */ h(un, { style: { width: _, height: _ } }) })
            ]
          }
        )
      ]
    }
  );
}
function ug({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = et(), f = En({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), p = Y(14, 16, d), m = { width: p, height: p }, g = Y(10, 12, d);
  return /* @__PURE__ */ A("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ A(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ h(di, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ h(un, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
function Ap({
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
      children: /* @__PURE__ */ h(fc, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Va = 4;
function Ip(n, e, t = Va) {
  return Math.hypot(n, e) >= t;
}
function $s(n, e, t) {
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
function Dp({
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
  const s = N(null), [l, a] = te(null), u = ie((f) => {
    const p = f.grip.ownerDocument.defaultView ?? window;
    p.removeEventListener("pointermove", f.onMove, !0), p.removeEventListener("pointerup", f.onUp, !0), p.removeEventListener("pointercancel", f.onCancel, !0), p.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), a(null);
  }, []);
  ue(() => () => {
    const f = s.current;
    f && u(f);
  }, [u]);
  const c = ie((f) => ({
    onPointerDown: (p) => {
      if (s.current || !p.isPrimary || p.pointerType === "mouse" && p.button !== 0) return;
      const m = r.current.find((C) => C.key === f);
      if (!m || m.draggable === !1) return;
      const g = p.currentTarget, v = g.ownerDocument, y = v.defaultView ?? window;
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
        const w = C.clientX - x.startX, E = C.clientY - x.startY;
        if (!x.activated) {
          if (!Ip(w, E, Va)) return;
          const H = x.rows.map((q) => {
            var _;
            if (!(q.draggable !== !1)) return { key: q.key, zone: q.zone, draggable: !1, top: 0, height: 0 };
            const B = (_ = i.current(q.key)) == null ? void 0 : _.getBoundingClientRect();
            return {
              key: q.key,
              zone: q.zone,
              draggable: !0,
              top: (B == null ? void 0 : B.top) ?? 0,
              height: (B == null ? void 0 : B.height) ?? 0
            };
          }), P = H.find((q) => q.key === x.key);
          if (!P || P.height <= 0) {
            u(x);
            return;
          }
          x.activated = !0, x.geometry = H, x.doc = v, x.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        C.preventDefault();
        const S = x.geometry, D = S.find((H) => H.key === x.key), j = D.top + D.height / 2 + (C.clientY - x.startY), k = $s(S, x.key, j) ?? x.key;
        a({ key: x.key, overKey: k, deltaY: C.clientY - x.startY, geometry: S });
      }, x.onUp = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        if (!x.activated) {
          u(x);
          return;
        }
        C.preventDefault();
        const w = x.geometry, E = w.find((j) => j.key === x.key), S = E ? $s(w, x.key, E.top + E.height / 2 + (C.clientY - x.startY)) ?? x.key : x.key, D = x.key;
        u(x), S !== D && o.current(D, S);
      }, x.onCancel = (C) => {
        s.current !== x || C.pointerId !== x.pointerId || u(x);
      }, x.onKey = (C) => {
        C.key !== "Escape" || s.current !== x || (C.preventDefault(), C.stopPropagation(), C.stopImmediatePropagation(), u(x));
      }, x.onLost = () => {
        s.current === x && u(x);
      }, s.current = x, y.addEventListener("pointermove", x.onMove, !0), y.addEventListener("pointerup", x.onUp, !0), y.addEventListener("pointercancel", x.onCancel, !0), y.addEventListener("keydown", x.onKey, !0), g.addEventListener("lostpointercapture", x.onLost);
      try {
        g.setPointerCapture(p.pointerId);
      } catch {
      }
    }
  }), [u]), d = ie((f) => {
    if (!l) return;
    const p = l.geometry.find((v) => v.key === l.key);
    if (!p) return;
    if (f === l.key)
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
const $p = "a[href], area[href], button, input, select, textarea, [tabindex]";
function Ls(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function Ya(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function Ua(n, e) {
  if (e && Ls(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll($p))
      if (Ls(r)) {
        r.focus();
        return;
      }
  }
}
function _o({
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
  const d = N(null), f = N(null), [p, m] = te(null), g = (S) => {
    d.current = S, typeof o == "function" ? o(S) : o && (o.current = S);
  };
  Qe(() => {
    if (n) return;
    const S = d.current;
    if (!S || (f.current = S.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const D = new ResizeObserver(() => {
      f.current = S.getBoundingClientRect().width;
    });
    return D.observe(S), () => D.disconnect();
  }, [n]), Qe(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const S = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(S);
  }, [n, e]);
  const [v, y] = te(!1), [x, C] = te(null), w = N(!1);
  Qe(() => {
    if (n) {
      w.current = !0, y(!1), C(null);
      return;
    }
    if (!w.current || e !== "auto") return;
    w.current = !1, y(!0);
    let S = 0, D = 0;
    return (() => {
      var P;
      const k = (P = d.current) == null ? void 0 : P.firstElementChild, H = (k == null ? void 0 : k.getBoundingClientRect().width) ?? 0;
      H > 0 ? (S = requestAnimationFrame(() => C(H)), D = window.setTimeout(() => {
        y(!1), C(null);
      }, Lt + 30)) : y(!1);
    })(), () => {
      cancelAnimationFrame(S), window.clearTimeout(D);
    };
  }, [n, e]);
  const E = n ? p ?? t : v ? x ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ A(
    "div",
    {
      ...c,
      ref: g,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${a}`,
      style: {
        ...u,
        width: l ? "100%" : E,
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
function Lp({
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
  actions: v,
  leadingIcon: y,
  showClear: x = !0,
  onSubmit: C,
  onCancel: w,
  cancelOnEscape: E = !1,
  cancelOnOutside: S = !1,
  className: D = "",
  "aria-label": j
}) {
  const [k, H] = te(p), P = N(k);
  P.current = k;
  const q = N(null), L = N(null), B = N(null), _ = tl(), re = et(), Z = Y(9, 13, re), $ = ie((O) => {
    P.current !== O && (P.current = O, H(O), m == null || m(O));
  }, [m]), R = ie((O = !1) => {
    var Ne;
    $(!1), (Ne = L.current) == null || Ne.blur(), O && requestAnimationFrame(() => {
      var pe;
      return (pe = B.current) == null ? void 0 : pe.focus();
    });
  }, [$]), M = ie(() => {
    const O = L.current;
    if (!O) return;
    O.focus({ preventScroll: !0 });
    const Ne = O.value.length;
    O.setSelectionRange(Ne, Ne);
  }, []), ee = ie(() => {
    P.current || wc(() => $(!0)), M();
  }, [$, M]);
  ue(() => {
    p && !P.current && $(!0);
  }, [p, $]), Qe(() => {
    p && k && M();
  }, [p, k, M]), ue(() => {
    var pe;
    if (!k) return;
    const O = ((pe = q.current) == null ? void 0 : pe.ownerDocument) ?? document, Ne = ($e) => {
      var De;
      const Be = $e.target;
      Be && ((De = q.current) != null && De.contains(Be) || (S && (w == null || w()), R()));
    };
    return O.addEventListener("pointerdown", Ne, !0), () => O.removeEventListener("pointerdown", Ne, !0);
  }, [k, R, S, w]);
  const T = ie((O) => {
    var pe;
    if (!k) return;
    const Ne = O.relatedTarget;
    Ne && ((pe = q.current) != null && pe.contains(Ne)) || (S && (w == null || w()), R());
  }, [k, R, S, w]), G = ie((O) => {
    if (O.key === "Enter") {
      if (O.preventDefault(), an(O)) return;
      C == null || C(n), R(!0);
      return;
    }
    O.key === "Escape" && (O.preventDefault(), O.stopPropagation(), E ? w == null || w() : e(""), R(!0));
  }, [e, R, E, w, C, n]), le = r === void 0 ? /* @__PURE__ */ h(Ir, { className: "w-3.5 h-3.5" }) : r, Ee = y === void 0 ? le : y, de = 8 + (((v == null ? void 0 : v.length) || 0) + (x && n ? 1 : 0)) * (_.box + 2), fe = (O) => /* @__PURE__ */ h(
    "span",
    {
      style: { width: _.icon, height: _.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: O
    }
  );
  return /* @__PURE__ */ h(
    _o,
    {
      expanded: k,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: q,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": k ? "true" : "false",
      className: D,
      onBlur: T,
      trigger: /* @__PURE__ */ h(
        ot,
        {
          ref: B,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: le,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: f,
          keepLabelOnActive: !0,
          onClick: ee,
          className: `${a ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${k ? "pointer-events-none" : ""}`,
          tabIndex: k ? -1 : 0,
          "aria-expanded": k,
          "aria-label": j || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ A(lt, { children: [
        Ee && /* @__PURE__ */ h(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: Z, width: _.icon, height: _.icon },
            children: fe(Ee)
          }
        ),
        /* @__PURE__ */ h(
          "input",
          {
            ref: L,
            value: n,
            onChange: (O) => e(O.target.value),
            onKeyDown: G,
            placeholder: i,
            "aria-label": j || i,
            tabIndex: k ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Ee ? Z + _.icon + 6 : 10, paddingRight: de },
            className: `${Kn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((O) => /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              "aria-label": O.label,
              title: O.label,
              tabIndex: k ? 0 : -1,
              onMouseDown: (Ne) => Ne.preventDefault(),
              onClick: () => {
                O.onClick(n, { close: () => R(!0) }), O.keepOpen || R(!0);
              },
              style: { width: _.box, height: _.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": O.key,
              children: fe(O.icon)
            },
            O.key
          )),
          x && n && /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: k ? 0 : -1,
              onClick: () => {
                var O;
                e(""), (O = L.current) == null || O.focus({ preventScroll: !0 });
              },
              style: { width: _.box, height: _.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ h(jn, { size: _.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function dg({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ h(Mi, { className: "w-3.5 h-3.5" }),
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
  const m = (y) => {
    i == null || i(y), s && a("");
  }, g = () => {
    o == null || o(), l && a("");
  }, v = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ h(In, { className: "w-3.5 h-3.5" }),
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
    Lp,
    {
      ...p,
      value: u,
      onChange: a,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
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
function zp(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function Pp(n, e, t) {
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
function Ja(n, e, t) {
  const r = zp(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = Pp(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function Op(n) {
  var c;
  const { hits: e, visibleGroups: t, hasQuery: r } = Ja(n.items, n.groups, n.query), i = [];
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
function Fp({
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
  expandableGroups: v = !1,
  browseExpanded: y = !1,
  groupExpandMode: x = "multiple",
  browseAll: C = !1,
  selectedId: w,
  autoFocus: E = !0,
  collapsedWidth: S = 128,
  expandedWidth: D = 288,
  panelWidth: j,
  panelMinWidth: k,
  keepAllRows: H = !1,
  maxMenuHeight: P = 420,
  theme: q = "light",
  morph: L = !0,
  emptyTitle: B,
  emptyHint: _,
  renderEmpty: re,
  emptyActions: Z,
  leadingActions: $,
  hideLeadingOnEmpty: R = !1,
  footerActions: M,
  fieldActions: ee,
  multiple: T,
  open: G,
  onOpenChange: le,
  hideTrigger: Ee = !1,
  anchorRef: ne,
  portalTarget: Ce,
  renderTrigger: de,
  renderItem: fe,
  highlightOnOpen: O = !0,
  ref: Ne
}) {
  const pe = u !== void 0, $e = sr(), [Be, De] = te(""), be = pe ? u : Be, Fe = ie((b) => {
    pe || De(b), c == null || c(b);
  }, [pe, c]), K = G !== void 0, [F, we] = te(!1), ae = K ? G : F, Ae = ie((b) => {
    K || we(b), le == null || le(b);
  }, [K, le]), [Se, ve] = te(t === "inline"), tt = Xe(() => e.map((b) => b.key).join("\0"), [e]), Ve = Xe(() => new Set(tt ? tt.split("\0") : []), [tt]), [Ke, pt] = te(() => y ? Ve : /* @__PURE__ */ new Set()), [st, V] = te(!1), [Q, He] = te(0), Te = N(!1), kt = N(null), yt = N(null), Je = ie((b, W = "keyboard") => {
    Te.current = W === "pointer", He(b);
  }, []), at = N(null), Mt = N(null), _t = N(null), nt = N(null), Ht = N(null), Ze = N(0), Rt = mo(), Ot = gr(), bt = _r(), Dt = No(), Ft = Su(), z = Sl(), U = tl(), Oe = 8 + (((ee == null ? void 0 : ee.length) || 0) + (be ? 1 : 0)) * (U.box + 2), [Le, Et] = te({ top: 0, left: 0, maxH: 288, ready: !1 }), [ct, mt] = te(0);
  cl({
    anchorRef: ne ?? at,
    panelRef: nt,
    open: ae,
    maxHeight: P,
    anchorRectRef: Ht,
    onPosition: (b) => Et({ top: b.top, left: b.left, maxH: b.maxH, ready: b.ready })
  }), ue(() => {
    const b = (ne == null ? void 0 : ne.current) ?? at.current;
    !ae || !b || mt(b.getBoundingClientRect().width);
  }, [ae, Se, ne]);
  const [vt, qt] = te(!1);
  ue(() => {
    ae && qt(!0);
  }, [ae]);
  const xn = Ri({
    visible: ae,
    morph: L,
    anchor: () => {
      var b;
      return ((b = (ne == null ? void 0 : ne.current) ?? at.current) == null ? void 0 : b.getBoundingClientRect()) ?? null;
    },
    ref: nt,
    cloneOnUnmount: !0,
    onClosed: () => qt(!1)
  }), wn = (Z || []).map(
    (b) => typeof b.label == "function" ? b.label(be) : b.label
  ), je = Xe(
    () => Op({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: H ? "" : be,
      browseGroups: g || y || v,
      browseAll: C,
      expandedGroups: Ke,
      emptyActionLabels: wn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, be, H, g, y, v, C, Ke, wn.join("\0")]
  ), I = Xe(
    () => ($ || []).map((b, W) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(be) : b.label,
      actionIndex: W,
      source: "leading"
    })),
    [$, be]
  ), ce = Xe(
    () => (M || []).map((b, W) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(be) : b.label,
      actionIndex: W,
      source: "footer"
    })),
    [M, be]
  ), me = je.some((b) => b.kind === "empty"), ze = I.length > 0 && !(R && me), xe = ze ? I.length : 0, Pe = Xe(
    () => [...ze ? I : [], ...je, ...ce],
    [ze, I, je, ce]
  ), We = !!f || v && !be.trim(), _e = Xe(
    () => Pe.map((b, W) => ({ row: b, index: W })).filter((b) => !(b.row.kind === "empty" || b.row.kind === "item" && b.row.hidden || b.row.kind === "group" && !We)),
    [Pe, We]
  ), xt = (v || y) && !be.trim(), Gt = ae && Q >= 0 && _e.some((b) => b.index === Q) ? `${$e}-opt-${Q}` : void 0, qe = !!T, kn = Xe(
    () => n.filter((b) => b.checkable !== !1).map((b) => b.id),
    [n]
  ), Vt = Xe(() => be.trim() ? Ja(n, e, be).hits.filter((b) => b.item.checkable !== !1).map((b) => b.item.id) : kn, [n, e, be, kn]), At = Xe(() => new Set(Vt), [Vt]), Me = yl({
    mode: (T == null ? void 0 : T.mode) ?? "draft",
    selectedIds: (T == null ? void 0 : T.selectedIds) ?? vl,
    itemIds: kn,
    visibleIds: Vt,
    max: T == null ? void 0 : T.max,
    disabledIds: T == null ? void 0 : T.disabledIds,
    indicator: T == null ? void 0 : T.indicator,
    onCommit: T == null ? void 0 : T.onCommit,
    onDraftChange: T == null ? void 0 : T.onDraftChange,
    onToggle: T == null ? void 0 : T.onToggle
  }), Yt = N(Me.reset);
  Yt.current = Me.reset;
  const Dn = typeof (T == null ? void 0 : T.commitLabel) == "function" ? T.commitLabel(Me.count) : (T == null ? void 0 : T.commitLabel) ?? `Select ${Me.count}`, ut = ie((b = !0) => {
    var W;
    Ae(!1), t === "expandable" && ((W = Mt.current) == null || W.blur(), ve(!1), b && requestAnimationFrame(() => {
      Ya(at.current) && Ua(at.current, _t.current);
    })), K || Fe(""), Je(0), pt(y ? Ve : /* @__PURE__ */ new Set()), p == null || p();
  }, [t, p, Fe, y, Ve, K, Ae]);
  ue(() => {
    if (be.trim() || !y) {
      pt((b) => b.size ? /* @__PURE__ */ new Set() : b);
      return;
    }
    pt((b) => b.size === Ve.size && [...Ve].every((W) => b.has(W)) ? b : Ve);
  }, [be, y, Ve]);
  const hn = N(!1), Ut = N(!1);
  Qe(() => {
    if (!ae) {
      hn.current = !1, Ut.current = !1, V(!1), y || pt((he) => he.size ? /* @__PURE__ */ new Set() : he);
      return;
    }
    if (hn.current || !v || be.trim()) return;
    const b = w ? [w] : [...(T == null ? void 0 : T.selectedIds) ?? []], W = new Set(b), se = W.size ? e.filter((he) => n.some((Re) => Re.group === he.key && W.has(Re.id))).map((he) => he.key) : [];
    if (se.length === 0) {
      hn.current = !0;
      return;
    }
    const oe = x === "single" ? se.slice(0, 1) : se;
    if (!oe.every((he) => Ke.has(he))) {
      Ut.current = !0, V(!0), pt(new Set(oe));
      return;
    }
    if (O && w) {
      const he = Pe.findIndex((Re) => Re.kind === "item" && Re.hit.item.id === w);
      he >= 0 && Je(he);
    }
    hn.current = !0;
  }, [ae, v, be, e, n, w, T == null ? void 0 : T.selectedIds, x, Ke, Pe, O, Je, y]);
  const pn = ie((b) => {
    pt((W) => {
      const se = new Set(W);
      return se.has(b) ? se.delete(b) : (x === "single" && se.clear(), se.add(b)), se;
    });
  }, [x]), rn = ie(() => {
    var W;
    if (ae) {
      (W = Mt.current) == null || W.focus();
      return;
    }
    if (Yt.current(), t === "expandable" && !Se) {
      const se = at.current;
      if (se) {
        const oe = se.style.transition, he = se.style.width;
        se.style.transition = "none", se.style.width = `${D}px`;
        const Re = se.getBoundingClientRect();
        Ht.current = { left: Re.left, top: Re.top, width: Re.width, height: Re.height }, se.style.width = he, se.offsetWidth, se.style.transition = oe, window.clearTimeout(Ze.current), Ze.current = window.setTimeout(() => {
          Ht.current = null;
        }, Lt + 80);
      }
    }
    ve(!0), Ae(!0);
    const b = w ? je.findIndex((se) => se.kind === "item" && se.hit.item.id === w) : -1;
    Je(b >= 0 ? xe + b : O ? xe : -1);
  }, [ae, t, Se, D, xe, je, w, O]);
  ue(() => () => {
    window.clearTimeout(Ze.current), Ht.current = null;
  }, []), ue(() => {
    ae || (kt.current = null), yt.current = null;
  }, [ae, be]), Qe(() => {
    var b;
    t !== "expandable" || !Se || !ae || !E || (b = Mt.current) == null || b.focus({ preventScroll: !0 });
  }, [t, Se, ae, E]);
  const vr = N(ut);
  vr.current = ut;
  const xr = ae && !Ee && (t === "inline" || Se);
  ue(() => {
    var oe;
    if (!xr) return;
    const b = ((oe = at.current) == null ? void 0 : oe.ownerDocument) ?? document, W = b.defaultView;
    if (!W) return;
    const se = (he) => {
      if (he.key !== "Escape" || he.defaultPrevented) return;
      const Re = he.target, wt = b.activeElement, Ct = (Bt) => {
        var wr, kr;
        return !!Bt && (((wr = at.current) == null ? void 0 : wr.contains(Bt)) || ((kr = nt.current) == null ? void 0 : kr.contains(Bt)));
      };
      !Ct(wt) && !Ct(Re) || (he.preventDefault(), he.stopImmediatePropagation(), vr.current());
    };
    return W.addEventListener("keydown", se, !0), () => W.removeEventListener("keydown", se, !0);
  }, [xr]), ue(() => {
    var se;
    if (!ae) return;
    const b = ((se = at.current) == null ? void 0 : se.ownerDocument) ?? Rt;
    if (!b) return;
    const W = (oe) => {
      var Re, wt, Ct, Bt;
      const he = ((Re = oe.composedPath) == null ? void 0 : Re.call(oe)[0]) ?? oe.target;
      !he || typeof he.nodeType != "number" || (wt = at.current) != null && wt.contains(he) || (Ct = nt.current) != null && Ct.contains(he) || (Bt = ne == null ? void 0 : ne.current) != null && Bt.contains(he) || ut(!1);
    };
    return b.addEventListener("pointerdown", W, !0), () => b.removeEventListener("pointerdown", W, !0);
  }, [ae, ut, Rt, ne]);
  const on = ie((b) => {
    var W;
    if (b.kind === "item" ? kt.current = b.hit.item.id : (b.kind === "group" || b.kind === "action") && (kt.current = null), b.kind === "group") {
      if (qe) {
        const se = (W = T == null ? void 0 : T.groupToken) == null ? void 0 : W.call(T, b.group.key);
        if (se) {
          Me.canToggle(se) && Me.toggle(se);
          return;
        }
        const oe = n.filter((he) => he.group === b.group.key && he.checkable !== !1 && At.has(he.id) && !Me.isDisabled(he.id)).map((he) => he.id);
        oe.length && Me.toggleGroup(oe);
        return;
      }
      f ? (f(b.group), m && ut()) : We && pn(b.group.key);
      return;
    }
    if (b.kind === "item") {
      if (qe) {
        if (Me.canToggle(b.hit.item.id)) {
          const se = _e.findIndex((he) => he.row === b), oe = (he) => {
            const Re = _e[he];
            return (Re == null ? void 0 : Re.row.kind) === "item" ? Re.row.hit.item.id : null;
          };
          yt.current = se < 0 ? null : { up: oe(se - 1), down: oe(se + 1) }, Me.toggle(b.hit.item.id), Je(-1, "keyboard");
        }
        return;
      }
      d(b.hit.item), m && ut();
      return;
    }
    if (b.kind === "action") {
      const se = b.source === "leading" ? $ : b.source === "footer" ? M : Z, oe = se == null ? void 0 : se[b.actionIndex];
      oe && oe.onClick(be), m && ut();
    }
  }, [ut, m, Z, M, We, n, $, T, qe, _e, d, f, be, Me, Je, pn, At]), J = (b) => {
    if (_e.length === 0) return;
    const W = yt.current, se = b === 1 ? W == null ? void 0 : W.down : W == null ? void 0 : W.up;
    if (se != null) {
      const wt = _e.find(
        (Ct) => Ct.row.kind === "item" && Ct.row.hit.item.id === se
      );
      if (wt) {
        yt.current = null, Je(wt.index);
        return;
      }
    }
    let oe = Q;
    if (oe < 0 && kt.current) {
      const wt = _e.find(
        (Ct) => Ct.row.kind === "item" && Ct.row.hit.item.id === kt.current
      );
      wt && (oe = wt.index);
    }
    const he = _e.findIndex((wt) => wt.index === oe), Re = he < 0 ? 0 : (he + b + _e.length) % _e.length;
    Je(_e[Re].index);
  };
  Vs(Ne, () => ({
    moveHighlight: J,
    activateHighlighted: () => {
      if (Te.current) return !1;
      const b = Q >= 0 ? Pe[Q] : void 0;
      return b ? (on(b), Je(-1, "keyboard"), !0) : !1;
    },
    close: ut,
    selectAll: () => {
      qe && Me.setAll(!0);
    },
    setSelection: (b) => {
      Me.reset(b);
    }
  }), [Pe, Q, on, ut, qe, Me]);
  const ye = (b) => {
    if (qe && (b.metaKey || b.ctrlKey) && b.key.toLowerCase() === "a") {
      b.preventDefault(), b.stopPropagation(), Me.setAll(!0);
      return;
    }
    if (b.key === "ArrowDown")
      b.preventDefault(), ae ? J(1) : rn();
    else if (b.key === "ArrowUp")
      b.preventDefault(), J(-1);
    else if ((b.key === "ArrowRight" || b.key === "ArrowLeft") && v && ae && !be.trim()) {
      const W = Pe[Q];
      if ((W == null ? void 0 : W.kind) === "group") {
        const se = Ke.has(W.group.key);
        (b.key === "ArrowRight" || se) && (b.preventDefault(), pn(W.group.key));
      } else if ((W == null ? void 0 : W.kind) === "item" && b.key === "ArrowLeft" && W.hit.item.group) {
        b.preventDefault();
        const se = W.hit.item.group;
        Ke.has(se) && pn(se);
        const oe = Pe.findIndex((he) => he.kind === "group" && he.group.key === se);
        oe >= 0 && Je(oe);
      }
    } else if (b.key === "Enter") {
      if (b.preventDefault(), an(b)) return;
      const W = Pe[Q] ?? Pe[0];
      W && on(W);
    } else b.key === "Escape" && (b.preventDefault(), ut());
  }, Ie = (b) => {
    t === "expandable" && !Se || (Fe(b), ae || Ae(!0));
  };
  ue(() => {
    if (H) {
      const W = be.trim().toLowerCase();
      if (!W) {
        const oe = w ? je.findIndex((he) => he.kind === "item" && he.hit.item.id === w) : -1;
        Je(oe >= 0 ? xe + oe : -1);
        return;
      }
      const se = je.findIndex((oe) => oe.kind === "item" && oe.hit.item.label.toLowerCase().includes(W));
      Je(se >= 0 ? xe + se : -1);
      return;
    }
    if (K) {
      const W = be.trim().toLowerCase();
      if (!!W && n.some((oe) => oe.id.toLowerCase() === W || oe.label.toLowerCase() === W)) {
        Je(-1);
        return;
      }
      if (!qe) {
        const oe = je.findIndex((he) => he.kind === "item" && he.hit.item.tone !== "create");
        if (oe >= 0) {
          Je(xe + oe);
          return;
        }
      }
    }
    const b = je.findIndex((W) => W.kind === "item");
    Je(b >= 0 ? xe + b : xe);
  }, [be]), ue(() => {
    if (!ae || be.trim()) return;
    const b = w ? je.findIndex((W) => W.kind === "item" && W.hit.item.id === w) : -1;
    Je(b >= 0 ? xe + b : O ? xe : -1);
  }, [ae]), Qe(() => {
    ae && Yt.current();
  }, [ae]);
  const St = (b) => /* @__PURE__ */ A("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ee == null ? void 0 : ee.map((W) => /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        "aria-label": W.label,
        title: W.label,
        tabIndex: Se ? 0 : -1,
        onMouseDown: (se) => se.preventDefault(),
        onClick: () => {
          W.onClick(be, { close: ut }), W.keepOpen || ut();
        },
        style: { width: U.box, height: U.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": W.key,
        children: /* @__PURE__ */ h(
          "span",
          {
            style: { width: U.icon, height: U.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: W.icon
          }
        )
      },
      W.key
    )),
    be && /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: Se ? 0 : -1,
        onMouseDown: (W) => W.preventDefault(),
        onClick: b,
        style: { width: U.box, height: U.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ h(jn, { size: U.icon })
      }
    )
  ] }), rt = i === void 0 ? /* @__PURE__ */ h(Ir, { className: "w-3.5 h-3.5" }) : i, mn = o === void 0 ? rt : o, $n = mn ? /* @__PURE__ */ h(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: U.icon, height: U.icon },
      children: mn
    }
  ) : null, Za = /* @__PURE__ */ A("div", { className: "relative w-full", children: [
    $n,
    /* @__PURE__ */ h(
      "input",
      {
        ref: Mt,
        value: be,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ae,
        "aria-controls": `${$e}-panel`,
        "aria-activedescendant": Gt,
        "aria-autocomplete": "list",
        onChange: (b) => Ie(b.target.value),
        onFocus: () => {
          g && rn();
        },
        onClick: () => {
          g && rn();
        },
        onKeyDown: ye,
        placeholder: a,
        style: { paddingRight: Oe },
        className: `${Kn("sm")} w-full ${$n ? "pl-8" : ""}`
      }
    ),
    St(() => {
      Fe(""), ae || rn();
    })
  ] }), Qa = /* @__PURE__ */ A("div", { className: "absolute inset-0", children: [
    $n,
    /* @__PURE__ */ h(
      "input",
      {
        ref: Mt,
        value: be,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ae,
        "aria-controls": `${$e}-panel`,
        "aria-activedescendant": Gt,
        "aria-autocomplete": "list",
        onChange: (b) => Ie(b.target.value),
        onFocus: () => {
          g && Se && rn();
        },
        onClick: () => {
          g && Se && rn();
        },
        onKeyDown: ye,
        placeholder: a,
        tabIndex: Se ? 0 : -1,
        style: { paddingRight: Oe },
        className: `${Kn("sm")} h-full w-full ${$n ? "pl-8" : ""}`
      }
    ),
    St(() => {
      Fe(""), !ae && Se && rn();
    })
  ] });
  ue(() => {
    if (!ae || Te.current) return;
    const b = nt.current;
    bn(
      b == null ? void 0 : b.querySelector(`[data-search-row="${Q}"]`),
      "nearest",
      (b == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ae, Q]);
  const Bi = N(je);
  Bi.current = je;
  const Wo = N(w);
  Wo.current = w;
  const qo = N(T == null ? void 0 : T.selectedIds);
  qo.current = T == null ? void 0 : T.selectedIds, Qe(() => {
    if (!ae || !Ut.current || !st) return;
    const b = nt.current;
    if (!b) return;
    const W = w ? [w] : [...(T == null ? void 0 : T.selectedIds) ?? []];
    if (!W.length) {
      Ut.current = !1;
      return;
    }
    const se = new Set(W), oe = je.findIndex((Re) => Re.kind === "item" && se.has(Re.hit.item.id));
    if (oe < 0) {
      Ut.current = !1;
      return;
    }
    const he = b.querySelector(`[data-search-row="${xe + oe}"]`);
    he && (bn(he, "center", b.querySelector("[data-search-scroller]") ?? null), Ut.current = !1);
  }, [ae, Ke, je, w, T == null ? void 0 : T.selectedIds, st, xe]), Qe(() => {
    st && V(!1);
  }, [st]);
  const Vo = gl({
    open: ae,
    block: "center",
    ready: Le.ready,
    scroller: () => {
      var b;
      return ((b = nt.current) == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var se;
      let b = -1;
      const W = Wo.current;
      if (W)
        b = Bi.current.findIndex((oe) => oe.kind === "item" && oe.hit.item.id === W);
      else {
        const oe = qo.current;
        if (oe && oe.length) {
          const he = new Set(oe);
          b = Bi.current.findIndex((Re) => Re.kind === "item" && he.has(Re.hit.item.id));
        }
      }
      return b < 0 ? null : ((se = nt.current) == null ? void 0 : se.querySelector(`[data-search-row="${b}"]`)) ?? null;
    }
  }), Ki = (b, W, se = !1) => {
    const oe = Q === W, he = !qe && w !== void 0 && b.hit.item.id === w, Re = qe ? Me.isSelected(b.hit.item.id) : he, wt = !!b.hit.item.disabled || qe && !Me.canToggle(b.hit.item.id), Ct = b.hit.item.tone === "create" ? q === "light" ? { background: oe ? "#d1fae5" : "#ecfdf5", color: oe ? "#065f46" : "#047857" } : { background: oe ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: oe ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${$e}-opt-${W}`,
        "aria-selected": Re,
        tabIndex: -1,
        "data-search-item": b.hit.item.id,
        "data-search-row": W,
        "data-search-create": b.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Bt) => Bt.preventDefault(),
        onMouseEnter: () => Je(W, "pointer"),
        onClick: () => on(b),
        style: { ...Dt, ...se ? Ft : null, ...b.hit.item.rowStyle, ...Ct },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${bt.itemDefault} ${b.hit.item.rowClassName ?? ""} ${he ? "ui-item-selected" : ""} ${oe ? "ui-item-highlighted" : ""} ${wt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          qe && b.hit.item.checkable !== !1 && /* @__PURE__ */ h(gi, { checked: Re, disabled: wt, indicator: T == null ? void 0 : T.indicator }),
          fe ? /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: fe(b.hit.item, { checked: Re, disabled: wt }) }) : /* @__PURE__ */ A(lt, { children: [
            b.hit.item.icon && /* @__PURE__ */ h("span", { className: `${bt.icon} shrink-0`, children: b.hit.item.icon }),
            /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: b.hit.item.label }),
            (b.hit.detail || b.hit.item.detail) && /* @__PURE__ */ h("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: b.hit.detail || b.hit.item.detail }),
            he && /* @__PURE__ */ h(In, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${b.hit.item.id}`
    );
  }, ec = (b, W) => {
    var Jo;
    const se = Ke.has(b.group.key), oe = v && !be.trim(), he = We, Re = he && Q === W, wt = qe ? n.filter((ht) => ht.group === b.group.key && At.has(ht.id) && ht.checkable !== !1) : [], Ct = wt.filter((ht) => !Me.isDisabled(ht.id)).map((ht) => ht.id), Bt = qe ? (Jo = T == null ? void 0 : T.groupToken) == null ? void 0 : Jo.call(T, b.group.key) : void 0, wr = !!Bt && Me.isSelected(Bt), kr = wr ? "all" : Ct.length > 0 ? Me.groupState(Ct) : "none", nc = wr ? wt.length : wt.reduce((ht, rc) => ht + (Me.isSelected(rc.id) ? 1 : 0), 0), Yo = qe && /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${b.group.label}`,
        onMouseDown: (ht) => ht.preventDefault(),
        onClick: (ht) => {
          ht.stopPropagation(), Bt ? Me.toggle(Bt) : Ct.length && Me.toggleGroup(Ct);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Bt || Ct.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ h(
          gi,
          {
            checked: kr === "all",
            indeterminate: kr === "some",
            disabled: !Bt && Ct.length === 0,
            indicator: T == null ? void 0 : T.indicator
          }
        )
      }
    ), Uo = qe ? /* @__PURE__ */ A("span", { className: `shrink-0 tabular-nums text-[10px] ${he ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      nc,
      "/",
      wt.length
    ] }) : b.group.count !== void 0 && /* @__PURE__ */ h("span", { className: `shrink-0 tabular-nums ${he ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: b.group.count });
    return he ? /* @__PURE__ */ A(
      "div",
      {
        role: "option",
        id: `${$e}-opt-${W}`,
        "aria-selected": !1,
        "aria-expanded": oe ? se : void 0,
        "data-search-group": b.group.key,
        onMouseDown: (ht) => ht.preventDefault(),
        onMouseEnter: () => Je(W, "pointer"),
        onClick: () => {
          oe && pn(b.group.key);
        },
        style: Dt,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${bt.itemDefault} ${Re ? "ui-item-highlighted" : ""}`,
        children: [
          Yo,
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (ht) => ht.preventDefault(),
              onClick: (ht) => {
                ht.stopPropagation(), on(b);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                b.group.icon && /* @__PURE__ */ h("span", { className: `${bt.icon} shrink-0`, children: b.group.icon }),
                /* @__PURE__ */ h("span", { className: "truncate", children: b.group.label })
              ]
            }
          ),
          /* @__PURE__ */ h("span", { className: "min-w-0 flex-1" }),
          Uo,
          oe && /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${se ? "Collapse" : "Expand"} ${b.group.label}`,
              "aria-expanded": se,
              onMouseDown: (ht) => ht.preventDefault(),
              onClick: (ht) => {
                ht.stopPropagation(), pn(b.group.key);
              },
              style: { width: U.box, height: U.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ h(
                un,
                {
                  size: U.icon,
                  className: `transition-transform duration-200 ${se ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      },
      `group:${b.group.key}`
    ) : /* @__PURE__ */ A(
      "div",
      {
        role: "presentation",
        "data-search-group": b.group.key,
        "data-search-row": W,
        style: z,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Yo,
          b.group.icon && /* @__PURE__ */ h("span", { className: `${bt.icon} shrink-0`, children: b.group.icon }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: b.group.label }),
          Uo
        ]
      },
      `group:${b.group.key}`
    );
  }, _i = (b, W) => {
    var he;
    const se = Q === W, oe = b.source === "leading" ? $ : b.source === "footer" ? M : Z;
    return /* @__PURE__ */ A(
      "button",
      {
        type: "button",
        role: "option",
        id: `${$e}-opt-${W}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": b.source || "empty",
        "data-search-row": W,
        onMouseDown: (Re) => Re.preventDefault(),
        onMouseEnter: () => Je(W, "pointer"),
        onClick: () => on(b),
        style: Dt,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${bt.itemDefault} ${se ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ h("span", { className: `${bt.icon} shrink-0`, children: ((he = oe == null ? void 0 : oe[b.actionIndex]) == null ? void 0 : he.icon) || /* @__PURE__ */ h(Mi, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: b.label })
        ]
      },
      `${b.source || "empty"}:${b.actionIndex}`
    );
  }, tc = () => /* @__PURE__ */ h("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: re ? re({ query: be, close: ut }) : /* @__PURE__ */ A(lt, { children: [
    /* @__PURE__ */ h("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ h(Ir, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ h("div", { className: "text-xs font-medium text-zinc-500", children: B || `No matches for “${be.trim()}”` }),
    /* @__PURE__ */ h("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: _ || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Vr = [];
  for (let b = 0; b < je.length; b++) {
    const W = je[b];
    if (W.kind === "group") {
      const se = [];
      let oe = b + 1;
      for (; oe < je.length && je[oe].kind === "item" && je[oe].hit.item.group === W.group.key; )
        se.push({ row: je[oe], index: oe }), oe++;
      Vr.push({ group: W, index: b, items: se }), b = oe - 1;
    } else W.kind === "item" ? Vr.push({ row: W, index: b }) : Vr.push({ row: W, index: b });
  }
  const Hi = ae || vt ? Ai(
    /* @__PURE__ */ A(
      "div",
      {
        ref: xn,
        id: `${$e}-panel`,
        "data-search-panel": !0,
        "data-theme": q,
        role: "listbox",
        "aria-label": a,
        "aria-multiselectable": qe ? !0 : void 0,
        onPointerEnter: Vo.engage,
        onPointerDown: (b) => {
          b.stopPropagation(), Vo.engage();
        },
        onMouseDown: (b) => b.stopPropagation(),
        onClick: (b) => b.stopPropagation(),
        onPointerLeave: () => {
          Te.current && Je(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: Le.left,
          top: Le.top,
          width: j ?? (t === "expandable" ? D : ct || void 0),
          minWidth: k,
          maxHeight: Le.maxH,
          visibility: Le.ready ? "visible" : "hidden"
        },
        children: [
          ze && /* @__PURE__ */ A("div", { className: "shrink-0 pb-1", children: [
            I.map((b, W) => _i(b, W)),
            je.length > 0 && /* @__PURE__ */ h("div", { className: bt.separator })
          ] }),
          /* @__PURE__ */ A("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            je.length === 0 && /* @__PURE__ */ h("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: re ? re({ query: be, close: ut }) : /* @__PURE__ */ h(lt, { children: "Type to search…" }) }),
            Vr.map((b) => {
              if (b.group) {
                const oe = Ke.has(b.group.group.key), he = b.items || [];
                return /* @__PURE__ */ A(it.Fragment, { children: [
                  ec(b.group, xe + b.index),
                  xt && /* @__PURE__ */ h(
                    "div",
                    {
                      "data-search-group-items": b.group.group.key,
                      "aria-hidden": !oe,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: oe ? "1fr" : "0fr",
                        opacity: oe ? 1 : 0,
                        transition: st ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ h("div", { className: "overflow-hidden flex flex-col", children: he.map((Re) => Ki(Re.row, xe + Re.index, !0)) })
                    }
                  ),
                  !xt && he.map((Re) => Ki(Re.row, xe + Re.index, !0))
                ] }, `group:${b.group.group.key}`);
              }
              const W = b.row, se = xe + b.index;
              return W.kind === "empty" ? tc() : W.kind === "action" ? _i(W, se) : W.kind === "item" ? Ki(W, se) : null;
            })
          ] }),
          ce.length > 0 && /* @__PURE__ */ A("div", { className: "shrink-0", children: [
            /* @__PURE__ */ h("div", { className: bt.separator }),
            ce.map((b, W) => _i(b, xe + je.length + W))
          ] }),
          qe && (T == null ? void 0 : T.footer) !== !1 && /* @__PURE__ */ h(
            kl,
            {
              count: Me.count,
              max: T == null ? void 0 : T.max,
              hiddenCount: (T == null ? void 0 : T.hiddenNote) === !1 ? 0 : Me.hiddenCount,
              clear: (T == null ? void 0 : T.clear) !== !1,
              theme: q,
              onClear: Me.clear,
              hero: (T == null ? void 0 : T.mode) === "live" ? void 0 : {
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
    Ce ?? Ot ?? (Rt == null ? void 0 : Rt.body) ?? document.body
  ) : null;
  return Ee ? /* @__PURE__ */ A(lt, { children: [
    /* @__PURE__ */ h("div", { ref: at, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Hi
  ] }) : t === "inline" ? /* @__PURE__ */ A("div", { ref: at, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    Za,
    Hi
  ] }) : /* @__PURE__ */ h(
    _o,
    {
      expanded: Se,
      collapsedWidth: S,
      expandedWidth: D,
      rootRef: at,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: de ? de({ open: ae, expanded: Se, toggle: rn }) : /* @__PURE__ */ h(
        ot,
        {
          ref: _t,
          type: "button",
          variant: s,
          size: "minimal",
          theme: q === "dark" ? "dark" : "light",
          icon: rt,
          onClick: rn,
          className: `w-full justify-start ${Se ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: Se ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ A(lt, { children: [
        Qa,
        Hi
      ] })
    }
  );
}
function Mn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function Ga(n, e, t = "id") {
  const r = e.find((i) => Mn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function Bp(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function Kp(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function Ti(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => Mn(l, t) === r);
  if (i) return Mn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? Mn(s, t) : r;
}
function zs(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of Bp(n)) {
    const s = Ti(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function _p(n, e, t, r, i) {
  if (i) return zs(n, e, t);
  const o = new Set(e.map((l) => Mn(l, t))), s = zs(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Hp(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = Ti(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function jp(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Mn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Wp(n, e, t = "id") {
  const r = new Set(e.map((i) => Mn(i, t)));
  return n.filter((i) => !r.has(i));
}
function Ps(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Ga(o, e, t)).join(", ");
}
const qp = () => {
};
function fg({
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
  placeholder: v = "Select…",
  readOnly: y = !1,
  inputReadOnly: x = !1,
  disabled: C = !1,
  autoFocus: w = !1,
  defaultOpen: E = !1,
  selectAllOnOpen: S = !0,
  uppercase: D = !1,
  allowFreeText: j = !0,
  theme: k,
  className: H = "",
  style: P,
  panelWidth: q,
  panelMinWidth: L,
  initialQuery: B,
  keepAllRows: _ = !1,
  maxMenuHeight: re,
  portalTarget: Z,
  autoGrow: $ = !1,
  skipComma: R = !1,
  collapsedWidth: M = 140,
  expandedWidth: ee = 280,
  createLabel: T,
  onCreateItem: G,
  onExit: le,
  onEscape: Ee,
  onTabExit: ne,
  loadItems: Ce,
  emptyTitle: de,
  emptyHint: fe,
  sortItems: O,
  max: Ne,
  disabledIds: pe,
  indicator: $e,
  browse: Be,
  groupToken: De
}) {
  const be = Kt(), Fe = k ?? (be == null ? void 0 : be.mode) ?? "light", K = et(), F = ie((J) => Mn(J, i), [i]), we = Xe(() => t.map(F), [t, F]), ae = Xe(() => new Map(t.map((J) => [F(J), J])), [t, F]), Ae = ie((J) => Ga(J, t, i), [t, i]), Se = Xe(() => new Set([...m ?? []].map((J) => J.toLowerCase())), [m]), [ve, tt] = te(!1), [Ve, Ke] = te(""), [pt, st] = te(() => {
    const J = B ?? "";
    return D ? J.toUpperCase() : J;
  }), [V, Q] = te(pt), [He, Te] = te(() => [...n]), [kt, yt] = te(null), [Je, at] = te(!1), Mt = N(null), _t = N(null), nt = N(null), Ht = N(null), Ze = N(null), Rt = N(n.join("\0")), Ot = N(!1), bt = N(/* @__PURE__ */ new Set()), Dt = N(!1), Ft = N(!1), z = N(!1), U = N(!1), ke = N(0), Oe = N(""), Le = N([...n]), Et = n.join("\0"), ct = Xe(
    () => Ps(n, t, i, l, a),
    [n, t, i, l, a]
  ), mt = ie((J) => {
    if (u) return u([...J], t);
    if (o === "single") return J[0] ? Ae(J[0]) : "";
    const ye = J.map(Ae).join(", ");
    return R ? ye : J.length ? `${ye}, ` : "";
  }, [u, t, o, Ae, R]);
  ue(() => {
    ve || (Te([...n]), Le.current = [...n], Rt.current = Et);
  }, [Et, ve]);
  const vt = ie(() => {
    if (ve || y || C) return;
    Ot.current = !1, Dt.current = !0;
    const J = mt(n);
    Oe.current = J, Le.current = [...n], Te([...n]), Ke(J), Q(pt), st(""), tt(!0);
  }, [ve, y, C, n, mt, pt]);
  Qe(() => {
    if (!ve) return;
    const J = Mt.current ?? _t.current;
    J && (J.focus(), (J instanceof HTMLInputElement || J instanceof HTMLTextAreaElement) && (o === "single" && S ? J.setSelectionRange(0, J.value.length) : J.setSelectionRange(J.value.length, J.value.length)));
  }, [ve]), Qe(() => {
    if (!U.current) return;
    U.current = !1;
    const J = Mt.current;
    J && (J.focus(), J.setSelectionRange(J.value.length, J.value.length));
  }, [Ve]), Qe(() => {
    if (ve) {
      z.current = !1;
      return;
    }
    z.current && (z.current = !1, s === "morph" && Ya(nt.current) && Ua(nt.current, _t.current));
  }, [ve, s]), ue(() => {
    (E || w) && vt();
  }, []);
  const qt = o === "single" ? V : Kp(Ve), xn = Ce ? kt ?? [] : t, wn = Xe(
    () => O ? O(xn, He) : xn,
    [xn, O, He]
  ), je = qt.trim(), I = !!G && j && !Je && !!je && !jp(je, xn, i);
  ue(() => {
    if (!Ce || !ve) return;
    const J = qt.trim();
    if (!J) {
      yt(null), at(!1);
      return;
    }
    at(!0);
    const ye = ++ke.current, Ie = setTimeout(() => {
      Ce(J).then((St) => {
        ke.current === ye && (yt(St), at(!1));
      }).catch(() => {
        ke.current === ye && (yt([]), at(!1));
      });
    }, 400);
    return () => clearTimeout(Ie);
  }, [Ce, ve, qt]);
  const ce = Xe(() => {
    const J = wn.filter((ye) => !ye.hidden).map((ye) => ({
      id: F(ye),
      label: ye.label,
      group: ye.group,
      detail: ye.detail,
      icon: ye.icon,
      disabled: !!ye.disabled || !!(pe != null && pe.includes(F(ye))),
      fields: ye.fields,
      keywords: ye.keywords,
      rowClassName: ye.rowClassName,
      rowStyle: ye.rowStyle
    }));
    return I && J.unshift({
      id: je,
      label: T ? T(je) : `Add “${je}”…`,
      keywords: je,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), J;
  }, [wn, F, pe, I, je, T]), me = ie((J) => {
    const ye = J.join("\0");
    if (ye !== Rt.current) {
      if (Pn(J, n)) {
        Rt.current = ye;
        return;
      }
      if (Rt.current = ye, e(J), G)
        for (const Ie of Wp(J, t, i))
          bt.current.has(Ie) || (bt.current.add(Ie), G(Ie));
    }
  }, [n, e, G, t, i]), ze = ie((J, ye) => {
    !ye || !G || !j || t.some((Ie) => F(Ie) === J) || bt.current.has(J) || (bt.current.add(J), G(J));
  }, [G, j, t, F]), xe = ie((J = !0, ye = !1) => {
    if (!Dt.current || (ye && s === "morph" && (z.current = !0), Dt.current = !1, y || C)) return;
    if (Ot.current) {
      Ot.current = !1;
      return;
    }
    const Ie = Oe.current, St = new Set(we), rt = o === "single" ? (() => {
      const mn = Ie.trim();
      if (!mn) return j ? [] : n;
      const $n = Ti(mn, t, i);
      return !j && !St.has($n) ? n : [$n];
    })() : Zt(
      _p(Ie, t, i, n, j),
      we
    );
    Le.current = rt, Te(rt), Q(""), tt(!1), me(rt), J && !Ft.current && (le == null || le());
  }, [y, C, o, t, i, we, j, n, me, le, s]), Pe = ie((J) => {
    tt(J), J || xe();
  }, [xe]), We = ie(() => {
    s === "morph" && ve && (z.current = !0), Ot.current = !0, Dt.current = !1;
    const J = mt(n);
    Oe.current = J, Le.current = [...n], Te([...n]), Ke(J), Q(""), tt(!1), Ee == null || Ee();
  }, [n, mt, Ee, s, ve]);
  ue(() => {
    var St;
    if (!ve) return;
    const ye = (((St = nt.current) == null ? void 0 : St.ownerDocument) ?? document).defaultView;
    if (!ye) return;
    const Ie = (rt) => {
      rt.key === "Escape" && (rt.preventDefault(), rt.stopImmediatePropagation(), We());
    };
    return ye.addEventListener("keydown", Ie, !0), () => ye.removeEventListener("keydown", Ie, !0);
  }, [ve, We]);
  const _e = ie((J) => {
    const ye = Zt(J, we), Ie = mt(ye);
    Le.current = ye, Oe.current = Ie, Te(ye), U.current = !0, Ke(Ie);
  }, [we, mt]), xt = ie((J) => {
    const ye = J.id;
    s === "morph" && (z.current = !0), Dt.current = !1;
    const Ie = Ae(ye);
    Le.current = [ye], Oe.current = Ie, Te([ye]), Ke(Ie), Q(""), tt(!1), me([ye]), Ft.current || le == null || le();
  }, [Ae, me, le, s]), Gt = (J) => {
    var ye, Ie, St, rt;
    if (J.key === "Escape") {
      J.preventDefault(), We();
      return;
    }
    if (J.key === "Tab") {
      if (ne) {
        if (J.preventDefault(), o === "single" && ve) {
          Ft.current = !0;
          const mn = (ye = Ze.current) == null ? void 0 : ye.activateHighlighted();
          if (Ft.current = !1, mn) {
            ne(Mt.current ?? void 0);
            return;
          }
        }
        ve && xe(!1, !0), ne(Mt.current ?? void 0);
        return;
      }
      if (o === "single" && ve) {
        Ft.current = !0;
        const mn = (Ie = Ze.current) == null ? void 0 : Ie.activateHighlighted();
        if (Ft.current = !1, mn) {
          le == null || le();
          return;
        }
      }
      ve && xe(!1, !0), le == null || le();
      return;
    }
    if (J.key === "ArrowDown" || J.key === "ArrowUp") {
      if (J.preventDefault(), !ve) {
        vt();
        return;
      }
      (St = Ze.current) == null || St.moveHighlight(J.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (J.key === "Enter") {
      if (J.preventDefault(), J.stopPropagation(), an(J) || ve && ((rt = Ze.current) != null && rt.activateHighlighted())) return;
      xe(!0, !0);
      return;
    }
  }, qe = (J) => {
    var Ie;
    const ye = D ? J.target.value.toUpperCase() : J.target.value;
    if (Oe.current = ye, Ke(ye), o === "single" && Q(ye), ve || (Dt.current = !0, Ot.current = !1, tt(!0)), o === "multiple") {
      const St = Zt(Hp(ye, t, i), we);
      Le.current = St, Te(St), (Ie = Ze.current) == null || Ie.setSelection(St);
    }
  }, kn = () => {
    if (Dt.current) {
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      xe();
    }
  }, Vt = ie((J, ye) => {
    const Ie = ae.get(J.id);
    if (!Ie)
      return /* @__PURE__ */ A(lt, { children: [
        /* @__PURE__ */ h(Mi, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: J.label })
      ] });
    const St = !!m && (i === "label" ? Se.has(Ie.label.toLowerCase()) : m.has(F(Ie))), rt = (f == null ? void 0 : f(Ie)) ?? Ie.badge ?? null;
    return /* @__PURE__ */ A(lt, { children: [
      d ? d(Ie, ye.checked) : /* @__PURE__ */ A(lt, { children: [
        Ie.icon && /* @__PURE__ */ h("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Ie.icon }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: Ie.label }),
        rt && /* @__PURE__ */ h("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: rt }),
        p == null ? void 0 : p(Ie)
      ] }),
      St && /* @__PURE__ */ h("span", { className: "shrink-0 inline-flex", title: g, "aria-label": g, children: /* @__PURE__ */ h(hc, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ae, m, Se, i, F, f, d, p, g]), At = /* @__PURE__ */ h(
    Fp,
    {
      ref: Ze,
      mode: "inline",
      hideTrigger: !0,
      open: ve,
      onOpenChange: Pe,
      anchorRef: s === "morph" ? Ht : nt,
      items: ce,
      groups: r,
      query: qt,
      onSelect: xt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && He[0] !== void 0 ? Ti(He[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: He,
        mode: "live",
        onDraftChange: _e,
        onToggle: ze,
        onCommit: qp,
        max: Ne,
        disabledIds: pe,
        indicator: $e,
        groupToken: De
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Be ?? "open") === "open",
      expandableGroups: r.length > 0 && Be === "accordion",
      groupExpandMode: "single",
      renderItem: Vt,
      emptyTitle: Je ? "Searching…" : de,
      emptyHint: Je ? "Fetching matching records." : fe,
      theme: Fe,
      panelWidth: q,
      panelMinWidth: L,
      keepAllRows: _,
      maxMenuHeight: re,
      portalTarget: Z
    }
  ), Me = s === "chip", Yt = s === "wrap", Dn = !Me && !Yt && $, ut = !ve && !ct, hn = ve ? Ve : ct, Ut = {
    ref: Mt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ve ? Ve : Me ? n.join(", ") : ct,
    disabled: C,
    readOnly: x,
    placeholder: "",
    onFocus: vt,
    onClick: vt,
    onChange: qe,
    onBlur: kn,
    onKeyDown: Gt,
    autoComplete: "off",
    spellCheck: !1
  }, pn = Y(5, 7, K), rn = Y(9, 12, K), vr = Y(12, 14, K);
  if (s === "button") {
    const J = (rt) => Gt(rt), ye = ve ? He : n, Ie = Ps(ye, t, i, l, a), St = !Ie;
    return /* @__PURE__ */ A(
      "div",
      {
        ref: nt,
        "data-picker-field": !0,
        className: `relative ${H}`,
        style: P,
        onMouseDown: (rt) => rt.stopPropagation(),
        onContextMenu: (rt) => {
          rt.preventDefault(), rt.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...ye], items: t, display: Ie, open: ve, toggle: vt }) }) : /* @__PURE__ */ A(
            ot,
            {
              ref: _t,
              variant: "outline",
              theme: Fe === "dark" ? "dark" : "light",
              disabled: C,
              onClick: y ? void 0 : () => ve ? xe() : vt(),
              onKeyDown: J,
              "data-state": ve ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ve,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && ye.length > 0 ? /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: ye.map((rt) => /* @__PURE__ */ h(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Ae(rt)
                  },
                  rt
                )) }) : /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate text-left ${St ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Ie || v }),
                /* @__PURE__ */ h(un, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          At
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ h(
      _o,
      {
        expanded: ve,
        collapsedWidth: M,
        expandedWidth: ee,
        rootRef: nt,
        "data-picker-field": !0,
        className: H,
        style: P,
        trigger: c ? c({ values: [...n], items: t, display: ct, open: ve, toggle: vt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ A(
            "button",
            {
              type: "button",
              disabled: C,
              tabIndex: ve ? -1 : 0,
              onClick: vt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${pn}px ${rn}px`, fontSize: vr },
              children: [
                /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate ${ut ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: ct || v }),
                /* @__PURE__ */ h(un, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ A("div", { ref: Ht, className: "relative h-full", children: [
          /* @__PURE__ */ h(
            "input",
            {
              ...Ut,
              tabIndex: ve ? 0 : -1,
              className: `${Kn("sm")} h-full w-full`
            }
          ),
          At
        ] })
      }
    );
  const xr = Me ? Y(5, 7, K) : 0, on = Me ? Y(9, 12, K) : 0;
  return y ? /* @__PURE__ */ h(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${Me ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Yt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${H}`,
      style: Me ? { padding: `${xr}px ${on}px`, fontSize: Y(12, 14, K), ...P } : P,
      children: /* @__PURE__ */ h(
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
  ) : /* @__PURE__ */ A(
    "div",
    {
      ref: nt,
      "data-picker-field": !0,
      className: `relative ${Me ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Yt ? "min-h-[1lh] w-full pb-[1lh]" : Dn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${H}`,
      style: Me ? { padding: `${xr}px ${on}px`, fontSize: vr, ...P } : P,
      onMouseDown: (J) => J.stopPropagation(),
      onContextMenu: (J) => {
        J.preventDefault(), J.stopPropagation();
      },
      onAuxClick: vt,
      children: [
        Me && c ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: ct, open: ve, toggle: vt }) }) : l === "chips" && !ve ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((J) => /* @__PURE__ */ h(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: Ae(J)
            },
            J
          )),
          n.length === 0 && /* @__PURE__ */ h("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
        ] }) : /* @__PURE__ */ h(
          "span",
          {
            className: `pointer-events-none text-left ${Me ? "min-w-0 flex-1 truncate" : Yt ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${ut ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: hn || v
          }
        ),
        Yt ? /* @__PURE__ */ h(
          "textarea",
          {
            ...Ut,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ h(
          "input",
          {
            ...Ut,
            className: Dn ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: Dn ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : Me ? { caretColor: "#2563eb", color: "transparent", paddingLeft: on, paddingRight: on + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        Me && /* @__PURE__ */ h(un, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        At
      ]
    }
  );
}
const en = "all", hr = "All columns", Ho = 1, Vp = "glide-column-view:v1";
function jo(n) {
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
function Ei(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function Os(n) {
  const e = jo(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function tn(n, e, t) {
  const r = jo(n), i = new Map(r.map((k) => [k.key, k])), o = r.map((k) => k.key), s = new Set(o), l = r.filter((k) => k.locked).map((k) => k.key), a = new Set(l), u = new Set(r.filter((k) => k.identity && !k.locked).map((k) => k.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? Os(r), d = (k, H, P, q, L) => {
    const B = o.filter((R) => !a.has(R)), _ = B.filter((R) => q.includes(R) && u.has(R)), re = B.filter((R) => !_.includes(R)), Z = [...l, ..._, ...re], $ = [...Z];
    return Fs(
      r,
      i,
      l,
      u,
      $,
      Z,
      _,
      { mode: k, order: [], visible: null, frozen: _, ...L ? { widths: L } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const k = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((P) => typeof P == "string") : [], H = pr(c == null ? void 0 : c.widths);
    return d("all", [], null, k, H);
  }
  const f = Array.isArray(c.order) ? c.order.filter((k) => typeof k == "string") : [], p = Array.isArray(c.visible) ? c.visible.filter((k) => typeof k == "string") : [], m = Array.isArray(c.frozen) ? c.frozen.filter((k) => typeof k == "string") : [], g = pr(c.widths), v = /* @__PURE__ */ new Set([...f, ...p]), y = [], x = /* @__PURE__ */ new Set();
  for (const k of f)
    s.has(k) && !x.has(k) && (y.push(k), x.add(k));
  for (const k of p)
    s.has(k) && !x.has(k) && (y.push(k), x.add(k));
  for (const k of o)
    x.has(k) || (y.push(k), x.add(k), v.has(k) || v.add(k));
  const C = /* @__PURE__ */ new Set();
  for (const k of p) s.has(k) && C.add(k);
  for (const k of l) C.add(k);
  if (C.size === 0)
    return tn(r, Os(r));
  const w = /* @__PURE__ */ new Set();
  for (const k of m)
    u.has(k) && C.has(k) && w.add(k);
  const E = Yp(y, l, C, w, u), S = E.filter((k) => C.has(k)), D = E.filter((k) => w.has(k) && C.has(k) && !a.has(k)), j = E;
  return Fs(
    r,
    i,
    l,
    u,
    S,
    j,
    D,
    {
      mode: "custom",
      order: j,
      visible: S,
      frozen: D,
      ...g ? { widths: g } : {}
    }
  );
}
function Yp(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), a = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !a.has(d) && (l.push(d), a.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), c = n.filter((d) => !u.has(d));
  return [...o, ...l, ...c];
}
function Fs(n, e, t, r, i, o, s, l) {
  const a = new Set(i), u = new Set(s), c = new Set(t), d = o.map((y, x) => {
    const C = e.get(y);
    return C ? {
      spec: C,
      visible: a.has(y),
      frozen: u.has(y) && !c.has(y),
      orderIndex: x
    } : null;
  }).filter((y) => y != null), f = d.filter((y) => y.visible), p = d.filter((y) => !y.visible), m = t.filter((y) => a.has(y)), g = s.filter((y) => a.has(y)), v = [...m, ...g];
  return {
    specs: n,
    ordered: d,
    visible: f,
    visibleKeys: f.map((y) => y.spec.key),
    hidden: p,
    hiddenKeys: p.map((y) => y.spec.key),
    hiddenCount: p.length,
    lockedKeys: m,
    frozenKeys: g,
    pinnedKeys: v,
    pinnedCount: v.length,
    layout: l
  };
}
function hg(n, e) {
  const t = pr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function Wr(n, e, t, r, i) {
  return tn(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function qr(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function pg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const l = new Set(i.visibleKeys);
  s ? l.add(t) : l.delete(t);
  const a = qr(i), u = a.filter((c) => l.has(c));
  return Wr(e, a, u, i.frozenKeys, n == null ? void 0 : n.widths);
}
function mg(n, e, t) {
  const r = tn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = qr(r), a = l.filter((u) => o.has(u));
  return Wr(e, l, a, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Up(n, e) {
  const t = tn(e, n);
  return tn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Jp(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], i = [], o = [];
  for (const l of n.ordered) {
    const a = l.spec.key;
    e.has(a) ? r.push(l) : t.has(a) ? i.push(l) : o.push(l);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function Fr(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function mr(n, e) {
  const t = Fr(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), i = new Set(n.frozenKeys), o = qr(n);
  return t === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function Gp(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = Fr(n, e), i = Fr(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = mr(n, e), s = o.indexOf(e), l = o.indexOf(t);
  return s < 0 || l < 0 || s === l ? -1 : l;
}
function Xp(n, e, t) {
  const r = mr(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function Zp(n, e, t, r) {
  const i = tn(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = Fr(i, t), s = Fr(i, r);
  if (!o || o !== s || o === "locked") return n ?? i.layout;
  const l = mr(i, t), a = l.indexOf(t), u = l.indexOf(r);
  if (a < 0 || u < 0 || a === u) return n ?? i.layout;
  const c = [...l];
  c.splice(a, 1), c.splice(u, 0, t);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let p = 0;
  const m = qr(i).map((y) => (o === "frozen" ? f.has(y) : !d.has(y) && !f.has(y)) ? c[p++] : y), g = new Set(i.visibleKeys), v = m.filter((y) => g.has(y));
  return Wr(e, m, v, i.frozenKeys, n == null ? void 0 : n.widths);
}
function gg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = mr(i, t), l = s.indexOf(t), a = l + r;
  return l < 0 || a < 0 || a >= s.length ? n ?? i.layout : Zp(n, e, t, s[a]);
}
function yg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = qr(i);
  return Wr(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function bg(n, e) {
  const t = tn(e, n), r = jo(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Wr(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Qp() {
  return {
    id: en,
    name: hr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function em(n) {
  return [Qp(), ...n.presets.map((e) => ({ ...e, layout: Ei(e.layout) }))];
}
function Xa(n) {
  return em({ presets: [...n] });
}
let Bs = 0;
function tm(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Bs += 1, t = `preset-${Date.now().toString(36)}-${Bs.toString(36)}`;
  while (e.has(t));
  return t;
}
function Ks(n, e, t = {}) {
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
function vg(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === hr.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((c) => c.name.trim().toLowerCase() === o), a = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== en && !n.presets.some((c) => c.id === r) ? r : tm(n)),
    name: i,
    layout: Ei(t)
  }, u = s ? n.presets.map((c) => c.id === s.id ? a : c) : [...n.presets, a];
  return { store: { ...n, presets: u }, preset: a };
}
function xg(n, e, t) {
  const r = t.trim();
  if (!r || e === en || r.toLowerCase() === hr.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function wg(n, e) {
  return e === en || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function kg(n, e, t) {
  if (e === en) {
    const o = Up(n.layout, t);
    return { ...n, layout: _s(o), activePresetId: en };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = tn(t, r.layout).layout;
  return { ...n, layout: _s(i), activePresetId: e };
}
function _s(n) {
  const { widths: e, ...t } = n;
  return t;
}
function nm(n) {
  if (!n || n.builtin) return;
  const e = pr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function rm(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function Hs(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function Sg(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return en;
  const o = Hs(i), s = pr(r);
  for (const l of e) {
    if (l.builtin || l.id === en) continue;
    const a = tn(t, l.layout).layout;
    if (a.mode === "custom" && Hs(a) === o && rm(nm(l), s))
      return l.id;
  }
  return null;
}
function im(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function Cg(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const fo = () => ({
  version: Ho,
  layout: null,
  activePresetId: null,
  presets: []
});
function Ng() {
  return fo();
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
function Tg(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return fo();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return fo();
  const t = e, r = js(t.layout), i = [], o = /* @__PURE__ */ new Set([en]);
  if (Array.isArray(t.presets))
    for (const a of t.presets) {
      if (!a || typeof a != "object") continue;
      const u = a;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === hr.toLowerCase()) continue;
      const c = js(u.layout);
      c && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: c }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === en || i.some((a) => a.id === s)) ? s : null;
  return { version: Ho, layout: r, activePresetId: l, presets: i };
}
function Eg(n) {
  const e = {
    version: Ho,
    layout: n.layout ? Ei(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Ei(t.layout) }))
  };
  return JSON.stringify(e);
}
function Mg(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${Vp}:${t}:${r}:${i}`;
}
function Ag(n, e, t) {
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
function om({
  model: n,
  panelId: e,
  labelledBy: t,
  query: r,
  onQueryChange: i,
  presetName: o,
  onPresetNameChange: s,
  presetError: l,
  onSavePreset: a
}) {
  const { resolved: u, moveColumn: c, reorderColumn: d } = n, f = N(null), p = Xe(() => new Set(u.lockedKeys), [u.lockedKeys]), m = Xe(() => new Set(u.frozenKeys), [u.frozenKeys]), g = u.visibleKeys.length, v = Xe(() => Jp(u), [u]), y = Xe(() => {
    if (!r.trim()) return v;
    const B = new Set(
      im(u.ordered.map((_) => _.spec), r).map((_) => _.key)
    );
    return v.map((_) => ({ ..._, columns: _.columns.filter((re) => B.has(re.spec.key)) })).filter((_) => _.columns.length > 0);
  }, [v, u.ordered, r]), x = ie((L, B) => {
    if (p.has(L)) return !1;
    const _ = mr(u, L), re = _.indexOf(L), Z = re + B;
    return re >= 0 && Z >= 0 && Z < _.length;
  }, [p, u]), C = N(/* @__PURE__ */ new Map()), w = N(/* @__PURE__ */ new Map()), E = ie((L) => C.current.get(L) ?? null, []), [S, D] = te(null), j = ie((L, B) => {
    if (d) {
      d(L, B);
      return;
    }
    const _ = Gp(u, L, B);
    _ < 0 || D({ key: L, targetIndex: _, lastLayout: null, lastIndex: null });
  }, [d, u]);
  ue(() => {
    if (!S || S.lastLayout === u.layout) return;
    const B = mr(u, S.key).indexOf(S.key);
    if (B < 0) {
      D(null);
      return;
    }
    if (S.lastIndex !== null && B === S.lastIndex) {
      D(null);
      return;
    }
    const _ = Xp(u, S.key, S.targetIndex);
    if (_ === 0) {
      D(null);
      return;
    }
    D({ ...S, lastLayout: u.layout, lastIndex: B }), c(S.key, _);
  }, [S, u, c]);
  const [k, H] = te(null);
  ue(() => {
    if (!k) return;
    const L = w.current.get(k);
    if (!L) {
      H(null);
      return;
    }
    L.focus({ preventScroll: !0 }), H(null);
  }, [k, u.visibleKeys]);
  const P = Xe(() => y.flatMap(
    (L) => L.columns.map((B) => ({
      key: B.spec.key,
      zone: L.zone,
      draggable: !p.has(B.spec.key)
    }))
  ), [y, p]), q = Dp({
    rows: P,
    rowElement: E,
    onReorder: j
  });
  return /* @__PURE__ */ A(
    "div",
    {
      role: "tabpanel",
      id: e,
      "aria-labelledby": t,
      className: "space-y-3",
      children: [
        /* @__PURE__ */ h("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Drag the grip to reorder within a zone, or focus it and press ↑/↓. Check a column to show it; hidden columns stay listed here in place. Escape cancels a drag." }),
        /* @__PURE__ */ h("div", { className: "flex flex-wrap items-center gap-2", children: /* @__PURE__ */ A("div", { className: "relative min-w-[180px] flex-1", children: [
          /* @__PURE__ */ h(Ir, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
          /* @__PURE__ */ h(
            "input",
            {
              ref: f,
              type: "text",
              inputMode: "search",
              value: r,
              onChange: (L) => i(L.target.value),
              placeholder: "Search columns, groups…",
              "aria-label": "Search columns",
              className: `w-full pl-8 pr-8 ${Kn("sm")}`,
              "data-glide-column-search": !0
            }
          ),
          r && /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              "aria-label": "Clear column search",
              title: "Clear search",
              onClick: () => {
                var L;
                i(""), (L = f.current) == null || L.focus();
              },
              className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
              children: /* @__PURE__ */ h(jn, { className: "w-3.5 h-3.5" })
            }
          )
        ] }) }),
        /* @__PURE__ */ A("div", { className: "rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-band)] p-2.5 space-y-2", "data-glide-save-preset": !0, children: [
          /* @__PURE__ */ A("div", { className: "flex flex-wrap items-end gap-2", children: [
            /* @__PURE__ */ A("label", { className: "min-w-[180px] flex-1", children: [
              /* @__PURE__ */ h("span", { className: "mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Save current layout as…" }),
              /* @__PURE__ */ h(
                "input",
                {
                  type: "text",
                  value: o,
                  onChange: (L) => s(L.target.value),
                  onKeyDown: (L) => {
                    L.key === "Enter" && (L.preventDefault(), a());
                  },
                  placeholder: "e.g. Essential columns",
                  "aria-label": "Preset name",
                  className: `w-full ${Kn("sm")}`,
                  "data-glide-preset-name": !0
                }
              )
            ] }),
            /* @__PURE__ */ h(
              ot,
              {
                variant: "solid",
                onClick: a,
                disabled: !o.trim(),
                icon: /* @__PURE__ */ h(In, { className: "w-3.5 h-3.5 shrink-0" }),
                children: "Save preset"
              }
            )
          ] }),
          l && /* @__PURE__ */ h(
            "p",
            {
              role: "alert",
              "data-glide-preset-error": !0,
              className: "text-[11px] text-[color:var(--ui-danger-text)]",
              children: l
            }
          ),
          /* @__PURE__ */ h("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Presets are personal to you and this grid (this project), stored locally — outside project history and sync. Saving with an existing preset name updates it. Widths are captured with the column layout." })
        ] }),
        /* @__PURE__ */ h("div", { className: "max-h-[min(46vh,440px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", "data-glide-column-list": !0, children: y.length === 0 ? /* @__PURE__ */ h("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: r.trim() ? `No columns match “${r.trim()}”.` : "No columns." }) : y.map((L) => /* @__PURE__ */ A(it.Fragment, { children: [
          /* @__PURE__ */ h(
            "div",
            {
              "data-glide-zone": L.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: L.label
            }
          ),
          L.columns.map((B) => {
            const _ = B.spec.key, re = B.spec.label, Z = B.visible, $ = p.has(_), R = m.has(_), M = Z && g <= 1, ee = q.draggingKey === _;
            return /* @__PURE__ */ A(
              "div",
              {
                ref: (T) => {
                  T ? C.current.set(_, T) : C.current.delete(_);
                },
                "data-glide-order-row": _,
                "data-glide-column-row": _,
                "data-column-zone": L.zone,
                "data-column-visible": Z ? "true" : "false",
                "data-dragging": ee ? "true" : void 0,
                "data-drop-target": q.draggingKey && q.overKey === _ ? "true" : void 0,
                style: q.rowStyle(_),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${ee ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : Z ? "" : "opacity-60"}`,
                children: [
                  $ ? /* @__PURE__ */ h("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ h(
                    Ap,
                    {
                      ref: (T) => {
                        T ? w.current.set(_, T) : w.current.delete(_);
                      },
                      label: re,
                      ...q.gripProps(_),
                      onKeyDown: (T) => {
                        if (T.key !== "ArrowUp" && T.key !== "ArrowDown") return;
                        T.preventDefault(), T.stopPropagation();
                        const G = T.key === "ArrowUp" ? -1 : 1;
                        x(_, G) && (c(_, G), H(_));
                      }
                    }
                  ),
                  $ ? /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ h("span", { className: "truncate", title: re, children: re }),
                    B.spec.group && /* @__PURE__ */ h("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: B.spec.group })
                  ] }) : /* @__PURE__ */ h(
                    xl,
                    {
                      variant: "plain",
                      checked: Z,
                      disabled: M,
                      onChange: (T) => n.toggleColumn(_, T),
                      label: /* @__PURE__ */ A("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ h("span", { className: `truncate ${Z ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: re, children: re }),
                        B.spec.group && /* @__PURE__ */ h("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: B.spec.group }),
                        !Z && /* @__PURE__ */ h("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  $ ? /* @__PURE__ */ A("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ h(pc, { className: "w-3 h-3" }),
                    " Pinned"
                  ] }) : B.spec.identity && /* @__PURE__ */ h(
                    ot,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: R,
                      disabled: !Z,
                      onClick: () => n.setFrozen(_, !R),
                      "aria-label": R ? `Unfreeze ${re}` : `Freeze ${re}`,
                      title: R ? `Unfreeze ${re}` : `Freeze ${re}`,
                      children: R ? /* @__PURE__ */ h(mc, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ h(gc, { className: "w-3.5 h-3.5" })
                    }
                  )
                ]
              },
              _
            );
          })
        ] }, L.zone)) })
      ]
    }
  );
}
function sm({ open: n, onClose: e, model: t, theme: r }) {
  const { specs: i, resolved: o, presets: s, activePresetId: l, canResetWidths: a } = t, [u, c] = te("columns"), [d, f] = te(""), [p, m] = te(""), [g, v] = te(null), [y, x] = te(null), [C, w] = te(""), [E, S] = te(null), D = N({ columns: null, presets: null }), j = sr(), k = l ?? (o.layout.mode === "all" ? en : null), H = Xe(() => Xa(s), [s]), P = o.hiddenCount, q = o.visibleKeys.length;
  ue(() => {
    n && (c("columns"), f(""), m(""), v(null), x(null), w(""), S(null));
  }, [n]);
  const L = [
    { id: "columns", label: "Columns" },
    { id: "presets", label: "Presets" }
  ], B = ie((M, ee) => {
    var le;
    if (M.key !== "ArrowRight" && M.key !== "ArrowLeft" && M.key !== "Home" && M.key !== "End") return;
    M.preventDefault();
    let T = ee;
    M.key === "ArrowRight" ? T = (ee + 1) % L.length : M.key === "ArrowLeft" ? T = (ee - 1 + L.length) % L.length : M.key === "Home" ? T = 0 : T = L.length - 1;
    const G = L[T].id;
    c(G), (le = D.current[G]) == null || le.focus();
  }, [L.length]), _ = ie(() => {
    const M = p.trim(), ee = Ks(M, s, { allowExistingUpdate: !0 });
    if (ee) {
      v(ee);
      return;
    }
    t.savePreset(M), v(null), m("");
  }, [t, s, p]), re = ie((M) => {
    S(null), x(M.id), w(M.name);
  }, []), Z = ie(() => {
    x(null), w(""), S(null);
  }, []), $ = ie(() => {
    if (!y) return;
    const M = Ks(C, s, { excludeId: y });
    if (M) {
      S(M);
      return;
    }
    t.renamePreset(y, C.trim()), S(null), x(null), w("");
  }, [t, s, C, y]), R = /* @__PURE__ */ A(Ru, { children: [
    /* @__PURE__ */ h(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": P,
        children: P > 0 ? `${P} hidden · ${q} of ${i.length} columns shown` : `${i.length} column${i.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ h(Cr, { variant: "hero", onClick: e, children: "Done" })
  ] });
  return /* @__PURE__ */ h(
    Il,
    {
      open: n,
      onClose: e,
      title: "Manage columns…",
      icon: /* @__PURE__ */ h(Gs, { className: "w-4 h-4" }),
      width: "max-w-[720px]",
      theme: r,
      footer: R,
      children: /* @__PURE__ */ A("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, "data-glide-manager-tab": u, children: [
        u === "columns" && /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ h(
            ot,
            {
              variant: "outline",
              onClick: () => t.showAll(),
              disabled: P === 0 && o.layout.mode === "all",
              icon: /* @__PURE__ */ h(oi, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ h(
            ot,
            {
              variant: "outline",
              onClick: () => t.resetOrder(),
              icon: /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset order"
            }
          ),
          a && /* @__PURE__ */ h(
            ot,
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
            children: L.map((M, ee) => {
              const T = u === M.id;
              return /* @__PURE__ */ h(
                "button",
                {
                  ref: (G) => {
                    D.current[M.id] = G;
                  },
                  type: "button",
                  role: "tab",
                  id: `${j}-tab-${M.id}`,
                  "aria-selected": T,
                  "aria-controls": `${j}-panel-${M.id}`,
                  tabIndex: T ? 0 : -1,
                  onClick: () => c(M.id),
                  onKeyDown: (G) => B(G, ee),
                  className: `rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${T ? "bg-[var(--ui-item-active-bg)] text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                  children: M.label
                },
                M.id
              );
            })
          }
        ),
        u === "columns" && /* @__PURE__ */ h(
          om,
          {
            model: t,
            panelId: `${j}-panel-columns`,
            labelledBy: `${j}-tab-columns`,
            query: d,
            onQueryChange: f,
            presetName: p,
            onPresetNameChange: (M) => {
              m(M), g && v(null);
            },
            presetError: g,
            onSavePreset: _
          }
        ),
        u === "presets" && /* @__PURE__ */ A(
          "div",
          {
            role: "tabpanel",
            id: `${j}-panel-presets`,
            "aria-labelledby": `${j}-tab-presets`,
            className: "space-y-3",
            children: [
              E && /* @__PURE__ */ h(
                "p",
                {
                  role: "alert",
                  "data-glide-preset-error": !0,
                  className: "text-[11px] text-[color:var(--ui-danger-text)]",
                  children: E
                }
              ),
              /* @__PURE__ */ h("div", { className: "rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: H.map((M) => {
                const ee = k === M.id, T = y === M.id, G = !!M.builtin;
                return /* @__PURE__ */ h(
                  "div",
                  {
                    "data-glide-preset-row": M.id,
                    "data-preset-active": ee ? "true" : "false",
                    className: "flex flex-wrap items-center gap-2 px-3 py-2 text-xs",
                    children: T ? /* @__PURE__ */ A(lt, { children: [
                      /* @__PURE__ */ h(
                        "input",
                        {
                          type: "text",
                          value: C,
                          onChange: (le) => {
                            w(le.target.value), E && S(null);
                          },
                          onKeyDown: (le) => {
                            le.key === "Enter" && (le.preventDefault(), $()), le.key === "Escape" && (le.preventDefault(), le.stopPropagation(), Z());
                          },
                          "aria-label": `Rename ${M.name}`,
                          className: `min-w-[140px] flex-1 ${Kn("sm")}`,
                          autoFocus: !0
                        }
                      ),
                      /* @__PURE__ */ h(ot, { variant: "solid", size: "minimal", onClick: $, disabled: !C.trim(), children: "Save" }),
                      /* @__PURE__ */ h(ot, { variant: "subtle", size: "minimal", onClick: Z, children: "Cancel" })
                    ] }) : /* @__PURE__ */ A(lt, { children: [
                      /* @__PURE__ */ A("span", { className: "flex min-w-0 flex-1 items-center gap-1.5", children: [
                        /* @__PURE__ */ h("span", { className: "truncate font-medium text-[color:var(--ui-text-strong)]", children: M.name }),
                        G && /* @__PURE__ */ h("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Built-in" }),
                        ee && /* @__PURE__ */ h("span", { className: "shrink-0 rounded bg-[var(--ui-item-active-bg)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]", children: "Active" })
                      ] }),
                      /* @__PURE__ */ h(
                        ot,
                        {
                          variant: ee ? "subtle" : "outline",
                          size: "minimal",
                          onClick: () => t.applyPreset(M.id),
                          disabled: ee,
                          icon: ee ? /* @__PURE__ */ h(In, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                          children: ee ? "Applied" : "Apply"
                        }
                      ),
                      !G && /* @__PURE__ */ A(lt, { children: [
                        /* @__PURE__ */ h(
                          ot,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => re(M),
                            "aria-label": `Rename ${M.name}`,
                            title: `Rename ${M.name}`,
                            children: /* @__PURE__ */ h(Ys, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ h(
                          ot,
                          {
                            variant: "danger-ghost",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => t.deletePreset(M.id),
                            "aria-label": `Delete ${M.name}`,
                            title: `Delete ${M.name}`,
                            children: /* @__PURE__ */ h(ui, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ] })
                  },
                  M.id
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
  const n = _r(So());
  return /* @__PURE__ */ h(Ge.Separator, { className: n.separator });
}
function Ig({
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
  const c = Kt(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [p, m] = te(!1), [g, v] = te(!1), y = N(null), { resolved: x, presets: C, activePresetId: w, canResetWidths: E } = n, S = x.hiddenCount, D = Xe(() => Xa(C), [C]), j = w ?? (x.layout.mode === "all" ? en : null), k = S > 0 ? /* @__PURE__ */ h(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: S
    }
  ) : null, H = S > 0 ? `${a} — ${S} hidden` : a, P = ie(() => {
    m(!1), v(!0);
  }, []), q = ie(() => {
    var _;
    const B = (_ = y.current) == null ? void 0 : _.querySelector('button, [role="button"]');
    B == null || B.focus(), P();
  }, [P]), L = t ? /* @__PURE__ */ A(
    ot,
    {
      theme: f,
      variant: "subtle",
      title: H,
      "aria-label": H,
      icon: /* @__PURE__ */ h(oi, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: S === 0,
      revealOnHover: S === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        k,
        /* @__PURE__ */ h(un, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ A(
    ot,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: H,
      "aria-label": H,
      icon: /* @__PURE__ */ h(oi, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        k,
        /* @__PURE__ */ h(un, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ A("span", { ref: y, className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ A(
      jr,
      {
        open: p,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: L,
        children: [
          /* @__PURE__ */ h(
            Qn,
            {
              onClick: q,
              icon: /* @__PURE__ */ h(Gs, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: S > 0 ? /* @__PURE__ */ A("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                S,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ h(
            Qn,
            {
              onClick: () => {
                n.showAll(), m(!1);
              },
              disabled: S === 0 && x.layout.mode === "all",
              icon: /* @__PURE__ */ h(oi, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ h(
            Qn,
            {
              onClick: () => {
                n.resetOrder(), E && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ h(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: E ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ h(Ws, {}),
          /* @__PURE__ */ h(Ml, { id: "glide-column-views", label: "Column views", width: "w-64", children: D.map((B) => {
            const _ = j === B.id;
            return /* @__PURE__ */ h(
              Qn,
              {
                selected: _,
                onClick: () => {
                  n.applyPreset(B.id), m(!1);
                },
                trailing: _ ? /* @__PURE__ */ h(In, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: B.name
              },
              B.id
            );
          }) }),
          e ? /* @__PURE__ */ A(lt, { children: [
            /* @__PURE__ */ h(Ws, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ h(
      sm,
      {
        open: g,
        onClose: () => v(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
export {
  en as ALL_COLUMNS_PRESET_ID,
  hr as ALL_COLUMNS_PRESET_NAME,
  ot as Button,
  ug as CardSection,
  wo as CheckMark,
  xl as Checkbox,
  Vm as Checklist,
  rg as ChromeHeader,
  ng as ContentRow,
  zm as ContextMenu,
  Om as ContextMenuDivider,
  Pm as ContextMenuItem,
  Fm as ContextMenuSub,
  Va as DRAG_ACTIVATION_DISTANCE,
  ru as DROPDOWN_MAX_HEIGHT,
  qm as DatePicker,
  Km as DialogProvider,
  Ap as DragGrip,
  Qn as DropdownItem,
  jr as DropdownMenu,
  Ml as DropdownSubmenu,
  ko as DropdownThemeContext,
  wp as FONTS,
  Um as FloatingChrome,
  Wm as FloatingToggle,
  Sp as FontMenu,
  ag as FormatToolbar,
  Vp as GLIDE_COLUMN_STORE_PREFIX,
  Ho as GLIDE_COLUMN_STORE_VERSION,
  sm as GlideColumnManagerDialog,
  Ig as GlideViewMenu,
  Ue as IS_COARSE,
  Zc as IS_TOUCH_CAPABLE,
  Lm as ItemManagerDropdown,
  Hm as LongPressMenuProvider,
  An as MORPH_EASE,
  Lt as MORPH_MS,
  go as MORPH_OPACITY_MS,
  Hr as MenuHighlightContext,
  Nl as MenuSearchContext,
  Il as Modal,
  Ru as ModalFooter,
  Cr as ModalFooterButton,
  dg as MorphActionField,
  Lp as MorphSearchField,
  vl as NO_SELECTION_IDS,
  cg as NumberInput,
  fg as PickerField,
  Cm as PopoutWindowContext,
  lg as RICH_TEXT_STATE_IDLE,
  Ym as RadioList,
  xp as RichTextEditor,
  Tp as SCRUB_PX_PER_STEP,
  Fp as SearchMenu,
  tg as SectionHeader,
  eg as Seg,
  gi as SelectionCheck,
  bl as SelectionContext,
  kl as SelectionFooter,
  ig as StructureControls,
  To as SubmenuContext,
  $m as TAB_PILL,
  rd as TB_BTN,
  Xr as TB_BTN_ICON,
  id as TB_DANGER,
  zl as TB_DIVIDER,
  od as TB_INPUT,
  Qm as TB_NUM,
  ld as TB_PICKER,
  Jm as TB_ROW_LABEL,
  sd as TB_SEG,
  Gm as TB_TOGGLE,
  Zm as TB_TOGGLE_OFF,
  Xm as TB_TOGGLE_ON,
  wl as TabFace,
  Rm as ThemeProvider,
  Dm as ThemeScope,
  fp as Token,
  dp as TokenChipView,
  Zr as ToolButton,
  Gn as Tooltip,
  yo as ZOOM_FROM,
  Sg as activeGlideColumnPresetId,
  kg as applyGlideColumnPreset,
  Op as buildSearchMenuRows,
  Qp as builtInAllColumnsPreset,
  cu as buttonCloudOf,
  Ko as clampNumber,
  nu as cloneOverlayClose,
  Y as coarsePx,
  hu as countHidden,
  Os as defaultGlideColumnLayout,
  wg as deleteGlideColumnPreset,
  Ng as emptyGlideColumnStore,
  sg as escapeHtml,
  Ps as formatPickerValues,
  el as getCoarseScale,
  _r as getDropdownClasses,
  Am as getHardwareKeyboard,
  Mm as getLastPointerType,
  em as glideColumnPresetList,
  Gp as glideColumnReorderTargetIndex,
  Mg as glideColumnStoreKey,
  mr as glideColumnZoneKeys,
  Fr as glideColumnZoneOfKey,
  Jp as glideColumnZones,
  Ks as glidePresetNameError,
  nm as glidePresetWidths,
  Cg as groupGlideColumns,
  Zo as groupSelectionState,
  jp as hasPickerMatch,
  Kn as inputCls,
  Ip as isDragActivated,
  an as isImeConfirm,
  Ku as isInteractiveElement,
  Nm as isPhoneViewport,
  eo as isTouchLike,
  Kp as lastPickerSegment,
  Pp as matchSearchItem,
  ml as menuAttributesOf,
  Di as menuThemeOf,
  gg as moveGlideColumn,
  $s as nearestDragTarget,
  ol as nearestOverlayOrigin,
  Xp as nextGlideColumnMove,
  jo as normalizeGlideColumnSpecs,
  Wa as normalizeSpaces,
  Zt as orderByCatalogue,
  nr as overlayMorphEnabled,
  Tg as parseGlideColumnStore,
  zp as parseSearchTags,
  Hp as pickerCommittedKeys,
  Mn as pickerItemKey,
  Ga as pickerItemLabel,
  Bp as pickerSegments,
  tu as playOverlayClose,
  eu as playOverlayOpen,
  Is as preprocessTokenHtml,
  Xa as presetListFor,
  Ag as remapGlideSpan,
  xg as renameGlideColumnPreset,
  Zp as reorderGlideColumn,
  bg as resetGlideColumnOrder,
  tn as resolveGlideColumns,
  Ti as resolvePickerSegment,
  zs as resolvePickerText,
  mg as revealGlideColumns,
  bn as revealRowInScroller,
  al as safeAreaInsets,
  Pn as sameSelection,
  ap as sanitizeRichText,
  vg as saveGlideColumnPreset,
  Ep as scrubbedValue,
  im as searchGlideColumns,
  Ja as searchMenuContent,
  au as segModeOf,
  Eg as serializeGlideColumnStore,
  Tm as setCoarseScale,
  yg as setGlideColumnFrozen,
  Xo as setSelected,
  Up as showAllGlideColumns,
  hg as snapshotGlideColumnLayout,
  Np as steppedValue,
  og as stripRichText,
  cp as stripTokenWrappers,
  pg as toggleGlideColumn,
  fu as toggleSelected,
  Wp as unknownPickerValues,
  Em as useCoarse,
  bo as useCoarseItemTap,
  et as useCoarseScale,
  En as useCoarseSize,
  mo as useCurrentDocument,
  Kr as useCurrentWindow,
  Bm as useDialog,
  cl as useDropdownPosition,
  So as useDropdownTheme,
  Im as useHardwareKeyboard,
  Rl as useInputSize,
  No as useItemSize,
  Kt as useKitTheme,
  Qc as useLastPointerType,
  _m as useLongPressOptOut,
  Eo as useMenuHighlight,
  Tu as useMenuSearch,
  Ri as useOverlayMorph,
  po as usePopoutWindow,
  gr as usePortalTarget,
  gl as useRevealRowOnOpen,
  yl as useSelection,
  pu as useSelectionContext,
  nd as useSlidingPill,
  jm as useTouchMode,
  Dp as useVerticalDragReorder,
  Rp as verticalDragTransforms,
  ll as visualViewportBox
};
