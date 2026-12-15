"use client";
import { jsx as h, jsxs as R, Fragment as at } from "react/jsx-runtime";
import ot, { useContext as dn, createContext as fn, useState as ee, useEffect as ce, useRef as N, useCallback as oe, useLayoutEffect as Ze, useMemo as Xe, useId as sr, useImperativeHandle as Ys } from "react";
import * as Ge from "@radix-ui/react-dropdown-menu";
import { Minus as sc, Check as An, Search as Ar, X as jn, Pencil as Us, CopyPlus as Js, Trash2 as ui, RotateCcw as Ir, Plus as Mi, ChevronRight as di, ChevronLeft as Gs, ArrowUp as lc, ArrowDown as ac, ChevronDown as un, Underline as cc, Strikethrough as uc, RemoveFormatting as dc, Link as fc, ChevronUp as hc, GripVertical as pc, Anchor as mc, Lock as gc, PinOff as yc, Pin as bc, Eye as oi, Columns3 as Xs } from "lucide-react";
import { computePosition as vc, offset as Zs, flip as Qs, shift as el, size as xc, useFloating as wc, autoUpdate as kc } from "@floating-ui/react-dom";
import * as zn from "@radix-ui/react-dialog";
import { createPortal as Ri, flushSync as Sc } from "react-dom";
import { mergeAttributes as Cc, ReactNodeViewRenderer as Nc, NodeViewWrapper as Tc, useEditor as Ec, EditorContent as Mc } from "@tiptap/react";
import { PluginKey as cn, Plugin as vn, Selection as tr, TextSelection as Qt, NodeSelection as lr, AllSelection as Rc } from "@tiptap/pm/state";
import { DecorationSet as Yr, Decoration as Ac } from "@tiptap/pm/view";
import Ic from "@tiptap/starter-kit";
import Dc from "@tiptap/extension-placeholder";
import { TextStyle as $c, FontFamily as Lc, FontSize as zc } from "@tiptap/extension-text-style";
import Pc from "@tiptap/extension-color";
import Oc from "@tiptap/extension-link";
import Fc from "@tiptap/extension-underline";
import Bc from "@tiptap/suggestion";
import { Mention as Kc } from "@tiptap/extension-mention";
import { createRoot as Hc } from "react-dom/client";
const _c = "[data-modal-stack]", jc = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Zi = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Wc = 2, qc = 4, fi = /* @__PURE__ */ new WeakMap();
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
    s & qc ? r.push(o) : s & Wc && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Vc(n) {
  let e = null;
  if (hi(n))
    e = n;
  else if (n && typeof n == "object") {
    const r = n.parentElement;
    hi(r) && (e = r);
  }
  if (!e) return null;
  const t = e.closest(jc);
  return Wt(t) ? t : Wt(e) ? e : null;
}
function Yc(n) {
  return fi.get(n);
}
function Uc() {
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
  let e = n ? Yc(n) : void 0;
  if (e || (e = Uc(), n && fi.set(n, e)), !n || typeof n.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const t = (l) => ({
    el: l,
    seq: ++e.seq,
    ...Qi(l)
  }), r = (l) => {
    e.lastRestore = null;
    const a = Vc(l.target);
    e.pointer = a ? t(a) : null;
  }, i = (l) => {
    const a = l.target;
    Wt(a) && a !== n.body && (e.lastRestore = null, e.focused = t(a));
  }, o = () => Jc(n);
  n.addEventListener("pointerdown", r, !0), n.addEventListener("click", r, !0), n.addEventListener("focusin", i, !0);
  const s = n.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    n.removeEventListener("pointerdown", r, !0), n.removeEventListener("click", r, !0), n.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Jc(n) {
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
function Gc(n, e) {
  var d, f;
  const t = Br(n), r = (p) => Wt(p) && Wt(e) && e.contains(p), i = Wt(n.activeElement) && !r(n.activeElement) ? n.activeElement : null, o = i && gn(i) ? i : null, s = i ? ((d = t.focused) == null ? void 0 : d.el) === i ? t.focused.seq : ((f = t.pointer) == null ? void 0 : f.el) === i ? t.pointer.seq : 0 : 0, l = [t.pointer, t.focused].filter((p) => !!p && !r(p.el)).sort((p, m) => m.seq - p.seq)[0];
  let a = null, u = [], c = [];
  return l && l.seq > s ? gn(l.el) ? (a = l.el, { next: u, prev: c } = Qi(a)) : (u = l.next, c = l.prev) : o ? (a = o, { next: u, prev: c } = Qi(a)) : l && (u = l.next, c = l.prev), { doc: n, opener: a, next: u, prev: c, openSeq: ++t.openSeq };
}
function Xc(n, e) {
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
  const a = Array.from(t.querySelectorAll(_c)).filter((f) => Wt(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === t), u = a[a.length - 1] ?? null;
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
const ho = fn(null), Zc = ho.Provider;
function Qc({ value: n, children: e }) {
  return n != null && n.document && Br(n.document), /* @__PURE__ */ h(Zc, { value: n, children: e });
}
const Am = Object.assign(ho, {
  Provider: Qc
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
const yr = typeof window < "u", Ye = yr && window.matchMedia("(pointer: coarse)").matches, eu = yr && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Im() {
  return yr && window.matchMedia("(max-width: 600px)").matches;
}
let Ai = 0.5;
const Dr = /* @__PURE__ */ new Set();
function Dm(n) {
  Ai = Math.max(0, Math.min(1, n)), Dr.forEach((e) => e());
}
function tl() {
  return Ai;
}
function $m() {
  const [, n] = ee(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return Dr.add(e), () => {
      Dr.delete(e);
    };
  }, []), Ye && Ai > 0;
}
function tt() {
  const [, n] = ee(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return Dr.add(e), () => {
      Dr.delete(e);
    };
  }, []), Ai;
}
function Y(n, e, t) {
  return Ye ? Math.round(n + (e - n) * t) : n;
}
function En(n, e) {
  const t = tt();
  return Ye && t > 0 ? {
    padding: `${Y(n.py, e.py, t)}px ${Y(n.px, e.px, t)}px`,
    fontSize: `${Y(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function nl() {
  const n = tt(), e = Ye && n > 0;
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
function Lm() {
  return Zn;
}
function tu() {
  const [, n] = ee(0), e = N(Zn);
  return ce(() => {
    const t = () => {
      e.current !== Zn && (e.current = Zn, n((r) => r + 1));
    };
    return to.add(t), () => {
      to.delete(t);
    };
  }, []), Zn;
}
const rl = ["(any-hover: hover)", "(any-pointer: fine)"];
function il() {
  return yr ? rl.some((n) => window.matchMedia(n).matches) : !1;
}
let pi = il();
const no = /* @__PURE__ */ new Set();
function Xo(n) {
  pi !== n && (pi = n, no.forEach((e) => e()));
}
var Vs;
if (yr) {
  const n = () => Xo(il());
  for (const s of rl) {
    const l = window.matchMedia(s);
    (Vs = l.addEventListener) == null || Vs.call(l, "change", n);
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
function zm() {
  return pi;
}
function Pm() {
  const [, n] = ee(0);
  return ce(() => {
    const e = () => n((t) => t + 1);
    return no.add(e), () => {
      no.delete(e);
    };
  }, []), pi;
}
const Lt = 220, Rn = "cubic-bezier(0.32, 0.72, 0, 1)", go = 170, yo = 0.94;
function ol(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function nr(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function mi(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = ol(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Lt}ms ${Rn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Lt + 80));
    });
  });
}
function sl(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function ll(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return sl({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function nu(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${yo})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = ll(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Lt}ms ${Rn}, opacity ${go}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Lt + 60);
    });
  });
}
function ru(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = ll(e, t);
  e.style.transition = `transform ${Lt}ms ${Rn}, opacity ${go}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${yo})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Lt + 60);
}
function iu(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? sl({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Lt}ms ${Rn}, opacity ${go}ms ease`, r.style.transform = `scale(${yo})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Lt + 60));
    });
  });
}
function Ii(n) {
  const e = N(null), [t, r] = ee(!1), i = N(null), o = N(0), s = oe((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const y = m.getBoundingClientRect();
      (y.width > 0 || y.height > 0) && (i.current = { left: y.left, top: y.top, width: y.width, height: y.height }), r(!0);
      return;
    }
    const g = e.current, v = ++o.current;
    queueMicrotask(() => {
      v === o.current && e.current === g && (e.current = null, r(!1), !(!g || !n.cloneOnUnmount || !a.current) && g.style.visibility !== "hidden" && nr(f.current) && iu(g, c.current, i.current));
    });
  }, []), l = oe(() => {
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
  return Ze(() => {
    if (!t || !a.current || !nr(f.current)) return;
    const m = e.current;
    m && nu(p, m, c.current);
  }, [t, n.visible]), ce(() => {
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
    if (!g || !nr(f.current)) {
      (v = d.current) == null || v.call(d);
      return;
    }
    ru(p, g, c.current, () => {
      var y;
      return (y = d.current) == null ? void 0 : y.call(d);
    });
  }, [n.visible]), ce(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), ce(() => {
    if (!t || !a.current) return;
    const m = (g) => {
      const v = e.current;
      v && v.contains(g.target) && g.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function al(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function Ur(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function cl(n) {
  return n ? {
    left: Ur(n, "--ui-safe-area-left"),
    right: Ur(n, "--ui-safe-area-right"),
    top: Ur(n, "--ui-safe-area-top"),
    bottom: Ur(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const ou = 384, su = al;
function ul({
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
  f.current = u, Ze(() => {
    if (!t) return;
    let p = 0, m = !1;
    const g = () => {
      p || (p = requestAnimationFrame(v));
    }, v = () => {
      if (p = 0, m) return;
      const D = d.current, _ = n.current, k = e.current;
      if (!D || !_ || !k || !k.isConnected) return;
      const K = (r == null ? void 0 : r.current) ?? k, P = su(D), j = cl(D.document), L = {
        x: P.x + j.left,
        y: P.y + j.top,
        width: Math.max(0, P.width - j.left - j.right),
        height: Math.max(0, P.height - j.top - j.bottom)
      }, F = l ?? Number.POSITIVE_INFINITY, H = Math.min(a, F), re = Math.max(0, k.offsetHeight - K.offsetHeight), te = Math.max(H, Math.ceil(K.scrollHeight + re)), O = Math.min(te, F);
      k.style.maxHeight = `${O}px`;
      let $ = O;
      const E = i == null ? void 0 : i.current;
      vc(E ? {
        getBoundingClientRect: () => ({
          left: E.left,
          top: E.top,
          width: E.width,
          height: E.height,
          right: E.left + E.width,
          bottom: E.top + E.height,
          x: E.left,
          y: E.top,
          toJSON: () => {
          }
        })
      } : _, k, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Zs(o),
          Qs({ boundary: L, padding: s, fallbackStrategy: "bestFit" }),
          el({ boundary: L, padding: s, mainAxis: !1 }),
          xc({
            boundary: L,
            padding: s,
            apply({ availableHeight: T }) {
              $ = Math.max(H, Math.floor(Math.min(F, T))), k.style.maxHeight = `${$}px`;
            }
          })
        ]
      }).then(({ x: T, y: V, placement: ae }) => {
        m || !Number.isFinite(T) || !Number.isFinite(V) || f.current({
          top: Math.round(V),
          left: Math.round(T),
          maxH: $,
          side: ae.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    v();
    const y = d.current, x = (y == null ? void 0 : y.document) ?? null, C = (y == null ? void 0 : y.visualViewport) ?? null, w = () => g(), M = (D) => {
      var k, K;
      const _ = D.target;
      _ && ((k = e.current) != null && k.contains(_) || (K = r == null ? void 0 : r.current) != null && K.contains(_)) || g();
    };
    C == null || C.addEventListener("resize", w), C == null || C.addEventListener("scroll", w), y == null || y.addEventListener("resize", w), x == null || x.addEventListener("scroll", M, { capture: !0, passive: !0 });
    let S = null;
    return typeof ResizeObserver < "u" && (S = new ResizeObserver(w), n.current && S.observe(n.current), e.current && S.observe(e.current), r != null && r.current && S.observe(r.current)), () => {
      m = !0, p && cancelAnimationFrame(p), C == null || C.removeEventListener("resize", w), C == null || C.removeEventListener("scroll", w), y == null || y.removeEventListener("resize", w), x == null || x.removeEventListener("scroll", M, { capture: !0 }), S == null || S.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const lu = 14, au = 900, dl = 1e3;
let Jn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Jn = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const cu = 12;
function fl(n, e) {
  const t = Date.now() - Jn.at < dl, r = Math.hypot(e.clientX - Jn.x, e.clientY - Jn.y) <= cu, i = !!Jn.target && n.contains(Jn.target);
  return Ye && t && r && !i;
}
function hl() {
  const n = N(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && fl(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function bo(n, e = !1) {
  const t = hl(), r = N(null), i = N(0), o = (c, d, f) => {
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
    !Ye || e || c.pointerType !== "touch" || (r.current = { x: c.clientX, y: c.clientY, t: Date.now(), doc: c.currentTarget.ownerDocument });
  }, l = (c) => {
    if (!Ye || e || c.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > lu) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > au) return;
    i.current = Date.now();
    const f = c.currentTarget;
    n(), f.click(), o(d.doc, c.clientX, c.clientY);
  }, a = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < dl;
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
function pl(n) {
  return qn == null || qn(), qn = n, () => {
    qn === n && (qn = null);
  };
}
const ml = fn(null);
function vo(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function xo({ theme: n, children: e }) {
  return /* @__PURE__ */ h(ml.Provider, { value: n, children: e });
}
function Om({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Kt();
  return /* @__PURE__ */ h(xo, { theme: vo({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function Fm({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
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
  return dn(ml);
}
function Di(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function gl(n, e) {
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
function uu(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function du(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function fu(n) {
  const t = n.getBoundingClientRect().top + n.clientTop;
  return { top: t, bottom: t + n.clientHeight };
}
function hu(n, e, t, r) {
  let i = e;
  const o = n.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const l = s.getBoundingClientRect();
    l.width <= 0 || l.height <= 0 || l.top <= e + 1 && l.bottom > e && (i = Math.max(i, Math.min(l.bottom, t)));
  }
  return i;
}
function pu(n, e) {
  const t = n.closest("[data-sticky-header]");
  return !t || !e.contains(t) ? null : getComputedStyle(t).position === "sticky" ? t : null;
}
function mu(n) {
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
  const r = t ?? mu(n);
  if (!r || !r.contains(n)) return;
  const i = fu(r), o = pu(n, r), s = () => o ? i.top : hu(r, i.top, i.bottom, n);
  if (e === "center") {
    const g = n.getBoundingClientRect();
    r.scrollTop += g.top + g.height / 2 - (i.top + (i.bottom - i.top) / 2);
    for (let v = 0; v < 3; v++) {
      const y = n.getBoundingClientRect(), x = s();
      if (y.top < x - 0.5) r.scrollTop -= x - y.top;
      else if (y.bottom > i.bottom + 0.5) r.scrollTop += y.bottom - i.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(n), a = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, u = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, c = () => ({ r: n.getBoundingClientRect(), occluded: s() }), { r: d, occluded: f } = c(), p = !!o && d.top <= i.top + 1 && d.bottom > i.top;
  let m = 0;
  if (!p && d.top - a < f)
    m = d.top - (f + a);
  else if (d.bottom + u > i.bottom) {
    m = d.bottom + u - i.bottom;
    const g = d.height + a + u <= i.bottom - f, v = f + (g ? a : 0);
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
function yl({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = N(!1), s = N(!1), l = N(!1), a = N({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = oe(() => {
    o.current = !0;
  }, []);
  return Ze(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: c, scroller: d, block: f } = a.current, p = c();
    p && (bn(p, f, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), ce(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: f } = a.current;
      bn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const bl = "[data-sticky-header]";
function gu(n) {
  const e = n.querySelectorAll(bl);
  if (e.length === 0) return;
  const t = getComputedStyle(n), r = n.getBoundingClientRect().top + n.clientTop + (parseFloat(t.paddingTop) || 0), i = n.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const l = getComputedStyle(s), a = r + (parseFloat(l.top) || 0), u = s.getBoundingClientRect();
    i && l.position === "sticky" && u.width > 0 && u.height > 0 && u.top <= a + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function wo(n) {
  const e = () => gu(n);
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
    for (const s of n.querySelectorAll(`${bl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const yu = [];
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
function bu(n, e, t, r = {}) {
  var o;
  const i = Zt(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Zt([...i, e], t);
}
function Zo(n, e, t, r, i = {}) {
  const o = Zt(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Zt([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Zt([...o, ...c], r);
}
function Qo(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function vu(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function vl(n) {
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
  } = n, [f, p] = ee(() => Zt(t, r)), m = Xe(() => new Set(s ?? []), [s]), g = Xe(() => new Set(f), [f]), v = o !== void 0 && f.length >= o, y = !Pn(f, t), x = oe((K) => {
    if (m.has(K)) return;
    const P = g.has(K), j = bu(f, K, r, { max: o, disabledIds: s });
    Pn(j, f) || (p(j), d == null || d(j), c == null || c(K, !P));
  }, [f, g, m, r, o, s, c, d]), C = oe((K) => {
    const P = K.filter((F) => !m.has(F)), j = Qo(f, P), L = Zo(f, P, j !== "all", r, { max: o, disabledIds: s });
    Pn(L, f) || (p(L), d == null || d(L));
  }, [f, m, r, o, s, d]), w = oe((K, P = i ?? r) => {
    const j = Zo(f, P, K, r, { max: o, disabledIds: s });
    Pn(j, f) || (p(j), d == null || d(j));
  }, [f, i, r, o, s, d]), M = oe(() => {
    f.length !== 0 && (p([]), d == null || d([]));
  }, [f, d]), S = oe((K) => {
    p(Zt(K ?? t, r));
  }, [t, r]), D = oe(() => !u || Pn(f, t) ? !1 : (u(Zt(f, r)), !0), [u, f, t, r]), _ = oe(() => !a || Pn(f, t) ? !1 : (a(Zt(f, r)), !0), [a, f, t, r]), k = oe((K) => Qo(f, K), [f]);
  return {
    mode: e,
    indicator: l,
    draft: f,
    count: f.length,
    max: o,
    atMax: v,
    dirty: y,
    hiddenCount: vu(f, r, i),
    isSelected: (K) => g.has(K),
    isDisabled: (K) => m.has(K),
    canToggle: (K) => !m.has(K) && (g.has(K) || !v),
    toggle: x,
    toggleGroup: C,
    setAll: w,
    clear: M,
    reset: S,
    commit: D,
    flush: _,
    cancel: S,
    groupState: k
  };
}
const xl = fn(null), xu = () => dn(xl), wl = yu;
function ko({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ h(
    "span",
    {
      className: `ui-check-indicator ${n || r ? "ui-check-indicator-checked" : ""} ${t === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ R("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : n ? /* @__PURE__ */ R("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ h("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ h("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ h("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function kl({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", f = tt(), p = Y(16, 20, f), m = Y(12, 14, f), g = Y(12, 14, f), v = Y(12, 16, f), y = Y(10, 12, f), x = Y(8, 10, f);
  return /* @__PURE__ */ R(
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
        d ? /* @__PURE__ */ h(ko, { checked: n, size: p, tone: u }) : /* @__PURE__ */ h("span", { className: "ui-checkbox-box", style: { width: p, height: p }, "aria-hidden": !0, children: n && /* @__PURE__ */ h("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ h("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ h("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const es = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", wu = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", ku = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Su = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Cu = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Nu = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Tu = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function Eu(n) {
  if (!ot.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Sl({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && Ye, d = c ? " delay-200" : "", f = c ? Cu : wu, p = c ? Nu : ku, m = c ? Tu : Su, g = u && !t, v = !!e, y = r || !v, x = !g || v && !r, C = Eu(n), [w, M] = ee({ sig: C, node: n }), [S, D] = ee(null);
  C !== w.sig && (M({ sig: C, node: n }), D(w.node)), ce(() => {
    if (S == null) return;
    const k = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(k);
  }, [S]);
  const _ = S == null ? n : /* @__PURE__ */ R("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ h("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: S }, `out:${w.sig}`),
    /* @__PURE__ */ h("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${C}`)
  ] });
  return u ? /* @__PURE__ */ R(at, { children: [
    g ? /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: `grid min-w-0 ${es}${d} ${x ? `grid-cols-[1fr] ${p}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ h("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: _ }) }) : /* @__PURE__ */ h("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: _ }),
    /* @__PURE__ */ h("span", { "data-kit-label": !0, className: `grid min-w-0 ${es}${d} ${y ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ h("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ h(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${y ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${c ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${y ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ R("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ h("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ h("span", { className: "col-start-1 row-start-1", children: a })
        ] }) : a
      }
    ) }) })
  ] }) : /* @__PURE__ */ h(at, { children: a });
}
const Bm = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function st({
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
  onPointerCancel: M,
  disabled: S,
  ...D
}) {
  const _ = Kt(), k = e ?? (_ == null ? void 0 : _.mode) ?? "light", K = t ?? du(_), P = En({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), j = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), L = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), F = "", H = "", re = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, te = "rounded", O = "rounded-[var(--ui-radius-btn)]", $ = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, E = {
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
  }, ne = {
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
  }, V = { base: `${H} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, ae = {
    light: {
      subtle: { base: `${F} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${H} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: V,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${F} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${F} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${F} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${H} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: V,
      outline: {
        base: `${F} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${F} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Re = D["data-state"] === "open", ie = ae[k][n], Ce = n === "primary" || n === "solid" ? j : n.startsWith("tab") ? L : P, fe = Ye ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, de = Y(6, 8, tt()), W = Y(28, 40, tt()), ve = K === "emerald" ? "emerald" : K ? "blue" : null, pe = t === "emerald" ? "emerald" : t ? "blue" : (_ == null ? void 0 : _.identityAccent) ?? "zinc", $e = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", je = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Ie;
  if (n === "tab") {
    const I = $[k];
    Ie = `${te} ${r ? ve ? E[ve].active : I.active : ve ? E[ve][k === "light" ? "inactiveLight" : "inactiveDark"] : I.inactive}`;
  } else if (n === "tab-header") {
    const I = ve ? r ? T[ve].active : T[ve].inactive : r ? ne.active : ne.inactive;
    Ie = `${te} ${I} ${Re ? ve ? T[ve].open : ne.open : ""}`;
  } else
    Ie = `${O} ${ie.base} ${Re ? ie.open : ""}`, r && (Ie = `${Ie} ${i === "neutral" ? $e : je[i]}`);
  const we = !!d && !o, Be = o ? { width: W, height: W, padding: 0, gap: 0 } : s === "minimal" ? { ...fe, gap: we ? 0 : de } : { ...Ce, gap: we ? 0 : de }, Ee = bo(() => {
  }, S);
  return /* @__PURE__ */ h(
    "button",
    {
      type: v,
      "data-mode": k,
      "data-accent": _ == null ? void 0 : _.accent,
      "data-surface": _ == null ? void 0 : _.surface,
      "data-identity-accent": pe,
      className: `${re} ${o ? "justify-center" : ""} ${we ? "group" : ""} ${Ie} ${g}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: Be,
      disabled: S,
      onPointerDown: (I) => {
        Ee.onPointerDown(I), C == null || C(I);
      },
      onPointerUp: (I) => {
        Ee.onPointerUp(I), w == null || w(I);
      },
      onPointerCancel: (I) => {
        Ee.onPointerCancel(), M == null || M(I);
      },
      onClick: (I) => x == null ? void 0 : x(I),
      ...D,
      children: o ? y : /* @__PURE__ */ h(
        Sl,
        {
          icon: d,
          collapse: f,
          iconWithLabel: p,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: de,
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
  const s = tt(), l = i ?? Y(14, 18, s);
  return r === "check" ? /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ h(sc, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ h(An, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ h(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ h(ko, { checked: n, indeterminate: e, size: l })
    }
  );
}
function Cl({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = tt(), u = Y(10, 14, a), c = Y(6, 9, a), d = Y(11, 13, a), f = s === "light" ? "light" : "dark", p = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
  return /* @__PURE__ */ R(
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
        /* @__PURE__ */ R(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              m,
              t > 0 && /* @__PURE__ */ R("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                t,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ h(
          st,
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
          st,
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
const So = fn("dark"), Co = () => dn(So), No = fn({ "data-theme": "dark" }), Mu = () => dn(No);
function To() {
  const n = tt();
  return {
    padding: `${Y(8, 12, n)}px ${Y(12, 16, n)}px`,
    fontSize: `${Y(12, 14, n)}px`,
    lineHeight: `${Y(18, 22, n)}px`
  };
}
function Ru() {
  const n = tt();
  return {
    paddingLeft: `${Y(12, 16, n) + Y(10, 14, n)}px`
  };
}
function Nl() {
  const n = tt();
  return {
    padding: `${Y(6, 9, n)}px ${Y(12, 16, n)}px ${Y(2, 3, n)}px`,
    fontSize: `${Y(10, 11, n)}px`,
    lineHeight: `${Y(14, 16, n)}px`
  };
}
const Au = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", ts = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Iu = (n) => n ? "text-xs" : "text-[10px]";
function Hr(n) {
  const e = Ye && tl() > 0;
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
    headerText: `${ts(e)} font-semibold uppercase tracking-wider ${Iu(e)} ui-label`,
    // Item padding
    itemPad: Au(e),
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
function Tl(n) {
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
const Eo = fn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), _r = fn(null), Mo = () => dn(_r), El = fn({ query: "", setQuery: () => {
} }), Du = () => dn(El), Ml = fn(null), $u = () => dn(Ml), Lu = () => !0;
function $i(n) {
  const e = N([]), [t, r] = ee(-1), [i, o] = ee(!1), [s, l] = ee(0), a = oe((f) => (e.current = [...e.current, f], l((p) => p + 1), () => {
    e.current = e.current.filter((p) => p !== f), l((p) => p + 1);
  }), []), u = oe((f, p) => {
    r(f), o(p === "pointer");
  }, []), c = oe(() => {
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
function Rl(n) {
  const e = Mo(), t = N(e);
  t.current = e;
  const r = N(null);
  ce(() => {
    var a, u;
    const l = { label: n.label(), activate: n.activate, group: ((a = n.group) == null ? void 0 : a.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  } };
}
function Ro(n, e, t, r) {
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
      const M = (y = (v = l.current) == null ? void 0 : v.onFieldKey) == null ? void 0 : y.call(v, c);
      (!!((x = l.current) != null && x.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), M && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = c.key === "ArrowDown" ? 1 : -1, S = (i.current + M + m.length) % m.length;
        o.current.setHighlighted(S, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = i.current;
        M >= 0 && M < m.length && m[M].submenu && m[M].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (w = (C = l.current) == null ? void 0 : C.onCloseSub) == null || w.call(C);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = i.current;
        M >= 0 && M < m.length && m[M].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = Date.now(), S = (M - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: S, time: M }, !S) return;
        const D = i.current + 1;
        for (let _ = 0; _ < m.length; _++) {
          const k = (D + _) % m.length;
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
  const C = Kt(), w = gl(s, C), M = w.theme, [S, D] = ee([]), [_, k] = ee(null), K = gr(), P = mo(), j = N(null), L = N(null), F = N(n);
  F.current = n;
  const [H, re] = ee(n), [te, O] = ee(""), $ = f && v !== void 0, E = $ ? v : te, ne = $ ? y ?? (() => {
  }) : O, T = N(v ?? "");
  ce(() => {
    n || (T.current = v ?? "");
  }, [n, v]);
  const V = $ && E === T.current ? "" : E, ae = sr(), Re = N(null), ie = tt(), Ce = {
    padding: `${Y(8, 12, ie)}px ${Y(12, 16, ie)}px`,
    fontSize: `${Y(12, 14, ie)}px`
  }, [fe, de] = ee(0), W = f && !$;
  ce(() => {
    var Fe;
    if (!W || !n) return;
    const z = (Fe = L.current) == null ? void 0 : Fe.querySelector("[data-menu-items]");
    if (!z) return;
    const U = () => de(z.offsetWidth - z.clientWidth);
    U();
    const Se = new ResizeObserver(U);
    return Se.observe(z), () => Se.disconnect();
  }, [n, W, E]);
  const ve = Xe(() => {
    if (!f) return;
    const z = V.trim().toLowerCase();
    return z ? (U) => {
      var Se;
      return g ? g(z, U.label, U.group) : U.label.toLowerCase().includes(z) || (((Se = U.group) == null ? void 0 : Se.toLowerCase().includes(z)) ?? !1);
    } : Lu;
  }, [V, f, g]), pe = $i(ve), $e = f && V.trim() !== "" && pe.items.length === 0, je = !!x, Ie = W || je, we = pe.allItems.map((z) => z.itemId).filter((z) => !!z), Be = pe.items.map((z) => z.itemId).filter((z) => !!z), Ee = vl({
    mode: "draft",
    selectedIds: (x == null ? void 0 : x.selectedIds) ?? wl,
    itemIds: we,
    visibleIds: Be,
    max: x == null ? void 0 : x.max,
    disabledIds: x == null ? void 0 : x.disabledIds,
    indicator: x == null ? void 0 : x.indicator,
    onCommit: x == null ? void 0 : x.onCommit
  }), I = N(Ee.reset);
  I.current = Ee.reset;
  const X = typeof (x == null ? void 0 : x.commitLabel) == "function" ? x.commitLabel(Ee.count) : (x == null ? void 0 : x.commitLabel) ?? `Select ${Ee.count}`;
  ce(() => {
    if (n)
      return re(!0), $ || O(""), pe.setHighlighted(d ?? -1, "keyboard"), I.current(), pl(() => {
        t == null || t(!1), e == null || e();
      });
    D([]);
  }, [n, d, t, e]), ce(() => {
    if (!n || !P) return;
    const z = (U) => {
      if (U.pointerType !== "touch") return;
      const Se = U.target;
      Se && (L.current && L.current.contains(Se) || j.current && j.current.contains(Se) || Se instanceof Element && Se.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return P.addEventListener("pointerdown", z, { capture: !0 }), () => P.removeEventListener("pointerdown", z, { capture: !0 });
  }, [n, P, t, e]);
  const G = oe(() => {
    const z = j.current;
    if (!z) return null;
    const U = z.getBoundingClientRect();
    return { left: U.left, top: U.top, width: U.width, height: U.height };
  }, []), Te = Ii({
    visible: n,
    morph: a,
    anchor: G,
    onClosed: () => re(!1)
  }), ge = N(() => {
  }), me = N(() => {
  }), Ue = N(() => {
  }), nt = oe((z) => {
    if (z.key === "Enter") {
      if (an(z)) return !0;
      const U = pe.highlightedIndex, Se = pe.items[U >= 0 ? U : 0];
      return Se == null || Se.activate(), !0;
    }
    return z.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [pe, t, e]);
  Ro(n && S.length === 0, pe, ge, {
    onFieldKey: nt,
    onSelectAll: je ? () => Ee.setAll(!0) : void 0
  }), Io(n, me), Ao(n, pe, ge, L, S.length > 0, Ue, {
    ignoreFields: $,
    selectAll: je
  });
  const Oe = N(null), rt = oe((z) => {
    var U;
    if (z) {
      z.addEventListener("keydown", ge.current, { capture: !0 }), z.addEventListener("wheel", me.current, { passive: !1 });
      const Se = z.ownerDocument;
      Oe.current = Se, Se.addEventListener("keydown", Ue.current, { capture: !0 }), kt(!0);
    } else
      (U = Oe.current) == null || U.removeEventListener("keydown", Ue.current, { capture: !0 }), Oe.current = null, kt(!1);
    L.current = z, Te(z);
  }, [Te]), [lt, q] = ee({ top: 0, left: 0, maxH: ou, side: "bottom", ready: !1 }), [Q, He] = ee(0), [Ne, kt] = ee(!1);
  ce(() => {
    n && j.current && He(j.current.getBoundingClientRect().width);
  }, [n]), ul({
    anchorRef: j,
    panelRef: L,
    open: n && Ne,
    maxHeight: c,
    onPosition: q
  });
  const [bt, Je] = ee({ top: !1, bottom: !1 });
  ce(() => {
    if (!n || !Ne) {
      Je((gt) => gt.top || gt.bottom ? { top: !1, bottom: !1 } : gt);
      return;
    }
    const z = L.current;
    if (!z) return;
    const U = Ie ? z.querySelector("[data-menu-items]") : z;
    if (!U) return;
    const Se = (gt, pt) => {
      Je((qt) => qt.top === gt && qt.bottom === pt ? qt : { top: gt, bottom: pt });
    }, Fe = () => {
      Se(
        U.scrollTop > 1,
        U.scrollTop + U.clientHeight < U.scrollHeight - 1
      );
    };
    Fe(), U.addEventListener("scroll", Fe, { passive: !0 });
    const Le = typeof ResizeObserver < "u" ? new ResizeObserver(Fe) : null;
    Le == null || Le.observe(U);
    const Et = typeof MutationObserver < "u" ? new MutationObserver(Fe) : null;
    Et == null || Et.observe(U, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const ut = U.ownerDocument.defaultView;
    return ut == null || ut.addEventListener("resize", Fe), () => {
      U.removeEventListener("scroll", Fe), Le == null || Le.disconnect(), Et == null || Et.disconnect(), ut == null || ut.removeEventListener("resize", Fe);
    };
  }, [n, Ne, Ie, lt.maxH, lt.ready, lt.top, lt.left, te]), ce(() => {
    var z;
    if (lt.ready && n) {
      if (f) {
        (z = Re.current ?? j.current) == null || z.focus();
        return;
      }
      const U = L.current;
      U && U.ownerDocument.activeElement !== U && !U.contains(U.ownerDocument.activeElement) && U.focus();
    }
  }, [lt.ready, n, f]), ce(() => {
    if (!n || !f) return;
    if (pe.items.length === 0) {
      pe.highlightedIndex !== -1 && pe.setHighlighted(-1, "keyboard");
      return;
    }
    const z = pe.highlightedIndex;
    (z < 0 || z >= pe.items.length) && pe.setHighlighted(0, "keyboard");
  }, [n, E, f, pe.items.length]), Ze(() => {
    var U;
    if (!n || pe.highlightedIndex < 0 || pe.pointerDriven) return;
    const z = (U = L.current) == null ? void 0 : U.querySelector(`[data-ei="${pe.highlightedIndex}"]`);
    bn(z, "nearest");
  }, [n, pe.highlightedIndex, pe.pointerDriven]);
  const ct = oe((z) => {
    if (!(!z && !F.current)) {
      if (!z && Ht.current) {
        if ($) return;
        Qe.current = !0;
      }
      t ? t(z) : z || e == null || e();
    }
  }, [t, e]), Mt = N(H);
  Mt.current = H;
  const Ht = N(!1), Qe = N(!1), _t = oe(() => {
    if (!F.current && Mt.current) {
      if (Qe.current) {
        Qe.current = !1, Ht.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), et = ot.isValidElement(r) ? r : null, It = N(!1), Ot = oe(() => {
    const z = j.current;
    z && (It.current = !0, z.focus(), setTimeout(() => {
      It.current = !1;
    }, 0));
  }, []), vt = et ? ot.cloneElement(et, {
    ref: (z) => {
      j.current = z;
      const U = et.props.ref;
      typeof U == "function" ? U(z) : U && (U.current = z);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...$ ? { type: et.props.type ?? "text" } : {},
    ...$ ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${ae}-content` : void 0,
      "aria-activedescendant": n && pe.highlightedIndex >= 0 ? `${ae}-opt-${pe.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (z) => {
      var U, Se;
      (Se = (U = et.props).onPointerDownCapture) == null || Se.call(U, z), Ht.current = !0, Qe.current = !1, setTimeout(() => {
        Ht.current = !1;
      }, 0);
    },
    onPointerDown: (z) => {
      var U, Se;
      if ((Se = (U = et.props).onPointerDown) == null || Se.call(U, z), $) {
        z.preventDefault();
        const Fe = F.current;
        Fe || t == null || t(!0);
        const Le = j.current;
        Le == null || Le.focus(), !Fe && Le instanceof HTMLInputElement && Le.select();
      } else !F.current && Mt.current && !Qe.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (z) => {
      var U, Se;
      (Se = (U = et.props).onKeyDownCapture) == null || Se.call(U, z), $ && z.key === " " && z.stopPropagation();
    },
    onClick: (z) => {
      var U, Se;
      (Se = (U = et.props).onClick) == null || Se.call(U, z), _t();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (z) => {
      var U, Se;
      if (It.current) {
        It.current = !1;
        return;
      }
      (Se = (U = et.props).onFocus) == null || Se.call(U, z);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (z) => {
      var Se, Fe, Le, Et;
      if ((Fe = (Se = et.props).onBlur) == null || Fe.call(Se, z), !$ || !F.current) return;
      const U = z.relatedTarget;
      U && ((Le = L.current) != null && Le.contains(U) || (Et = j.current) != null && Et.contains(U)) || setTimeout(() => {
        var pt;
        const ut = j.current;
        if (!ut || !F.current) return;
        const gt = ut.ownerDocument.activeElement;
        gt && (ut.contains(gt) || (pt = L.current) != null && pt.contains(gt)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (z) => {
      var U, Se;
      if ((Se = (U = et.props).onKeyDown) == null || Se.call(U, z), !(!$ || !F.current)) {
        if (z.key === "ArrowDown" || z.key === "ArrowUp") {
          z.preventDefault();
          const Fe = pe.items;
          if (Fe.length === 0) return;
          const Le = z.key === "ArrowDown" ? 1 : -1, Et = (pe.highlightedIndex + Le + Fe.length) % Fe.length;
          pe.setHighlighted(Et, "keyboard");
        } else if (z.key === "Enter") {
          if (z.preventDefault(), an(z)) return;
          const Fe = pe.highlightedIndex, Le = pe.items[Fe >= 0 ? Fe : 0];
          Le == null || Le.activate();
        }
      }
    }
  }) : r, Dt = /* @__PURE__ */ R("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ R("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      V.trim(),
      "”"
    ] }),
    /* @__PURE__ */ h("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Ft = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Ie ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return ce(() => {
    if (!n || !Ne) return;
    const z = L.current;
    if (!z) return;
    const U = z.querySelector("[data-menu-items]") ?? z;
    return wo(U);
  }, [n, Ne, Ie]), /* @__PURE__ */ R(Ge.Root, { open: n || H, onOpenChange: ct, modal: !1, children: [
    /* @__PURE__ */ h(Ge.Trigger, { asChild: !0, children: vt }),
    /* @__PURE__ */ h(Ge.Portal, { container: K ?? void 0, children: /* @__PURE__ */ h(So.Provider, { value: M, children: /* @__PURE__ */ h(No.Provider, { value: w.attrs, children: /* @__PURE__ */ h(Eo.Provider, { value: { chain: S, setChain: D, morph: a, keyboardOpened: _, setKeyboardOpened: k }, children: /* @__PURE__ */ h(_r.Provider, { value: pe, children: /* @__PURE__ */ h(El.Provider, { value: { query: E, setQuery: ne }, children: /* @__PURE__ */ h(xl.Provider, { value: je ? Ee : null, children: /* @__PURE__ */ h(Ml.Provider, { value: ae, children: /* @__PURE__ */ R(
      Ge.Content,
      {
        id: `${ae}-content`,
        ref: rt,
        tabIndex: $ ? void 0 : -1,
        ...w.attrs,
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
          minWidth: o ? void 0 : Q || void 0,
          maxHeight: lt.maxH,
          visibility: lt.ready ? "visible" : "hidden"
        },
        onPointerLeave: pe.pointerLeave,
        onPointerDownOutside: (z) => {
          const U = z.target;
          U != null && U.closest('[role="menu"], [data-radix-menu-content]') && z.preventDefault(), U && j.current && j.current.contains(U) && z.preventDefault();
        },
        onInteractOutside: (z) => {
          z.type === "dismissableLayer.focusOutside" && S.length > 0 && z.preventDefault();
        },
        onFocusCapture: $ ? (z) => {
          z.target === z.currentTarget && (z.stopPropagation(), Ot());
        } : void 0,
        onFocusOutside: $ ? (z) => {
          var Se;
          const U = z.target;
          U && (U === j.current || (Se = j.current) != null && Se.contains(U)) && z.preventDefault();
        } : void 0,
        onCloseAutoFocus: $ ? (z) => {
          z.preventDefault(), Ot();
        } : void 0,
        children: [
          W && /* @__PURE__ */ h("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: fe }, children: /* @__PURE__ */ R("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Ce, children: [
            m !== null && /* @__PURE__ */ h("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ h(Ar, {}) : m }),
            /* @__PURE__ */ h(
              "input",
              {
                ref: Re,
                value: E,
                onChange: (z) => ne(z.target.value),
                placeholder: p ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            E ? /* @__PURE__ */ h(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (z) => z.stopPropagation(),
                onClick: () => {
                  var z;
                  ne(""), (z = Re.current) == null || z.focus();
                },
                children: /* @__PURE__ */ h(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ h("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Ie ? /* @__PURE__ */ R("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ h(Jr, { edge: "top", show: bt.top }),
            l,
            $e && Dt,
            /* @__PURE__ */ h(Jr, { edge: "bottom", show: bt.bottom })
          ] }) : /* @__PURE__ */ R(at, { children: [
            /* @__PURE__ */ h(Jr, { edge: "top", show: bt.top }),
            l,
            $e && Dt,
            /* @__PURE__ */ h(Jr, { edge: "bottom", show: bt.bottom })
          ] }),
          je && (x == null ? void 0 : x.footer) !== !1 && /* @__PURE__ */ h(
            Cl,
            {
              count: Ee.count,
              max: x == null ? void 0 : x.max,
              hiddenCount: (x == null ? void 0 : x.hiddenNote) === !1 ? 0 : Ee.hiddenCount,
              clear: (x == null ? void 0 : x.clear) !== !1,
              theme: M,
              onClear: Ee.clear,
              hero: {
                label: X,
                onClick: () => {
                  Ee.commit(), ct(!1);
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
function zu({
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
function Km({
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
  minItems: M = 1,
  itemRender: S,
  morph: D = !0,
  contentClassName: _
}) {
  const k = Hr(), K = To(), [P, j] = ee(null), [L, F] = ee(""), H = N(L);
  H.current = L;
  const re = N(null), te = N(null), [O, $] = ee(null), E = oe((ie) => {
    te.current = ie, $(ie);
  }, []), ne = yl({
    open: n,
    scroller: () => te.current,
    row: () => {
      var ie;
      return ((ie = te.current) == null ? void 0 : ie.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ce(() => {
    if (!n) return;
    const ie = (fe) => {
      var Ie, we;
      const de = fe.target;
      if (de && de.closest("input, textarea, [contenteditable]")) {
        if (P && de === re.current)
          if (fe.key === "Enter") {
            if (fe.preventDefault(), fe.stopImmediatePropagation(), an(fe)) return;
            V();
          } else fe.key === "Escape" && (fe.preventDefault(), fe.stopImmediatePropagation(), ae());
        return;
      }
      const W = (Ie = te.current) == null ? void 0 : Ie.closest(".ui-menu");
      if (!W || !W.contains(fe.target)) return;
      const ve = W.ownerDocument, pe = [...W.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], $e = [...W.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], je = [...pe, ...$e];
      if (fe.key === "ArrowDown" || fe.key === "ArrowUp") {
        fe.preventDefault(), fe.stopImmediatePropagation();
        const Be = ve.activeElement;
        let Ee = Be ? je.indexOf(Be) : -1;
        if (Ee < 0 && Be) {
          const Te = Be.closest("[data-im-row]"), ge = Te == null ? void 0 : Te.querySelector('[role="menuitem"]:first-child');
          ge && (Ee = pe.indexOf(ge));
        }
        const I = fe.key === "ArrowDown" ? 1 : -1, X = Ee < 0 ? I === 1 ? 0 : je.length - 1 : (Ee + I + je.length) % je.length, G = je[X];
        G == null || G.focus({ preventScroll: !0 }), bn((G == null ? void 0 : G.closest("[data-im-row]")) ?? G, "nearest", te.current);
        return;
      }
      if (fe.key === "ArrowLeft" || fe.key === "ArrowRight") {
        const Be = ve.activeElement, Ee = Be == null ? void 0 : Be.closest("[data-im-row]");
        if (!Ee) return;
        fe.preventDefault(), fe.stopImmediatePropagation();
        const I = [...Ee.querySelectorAll('[role="menuitem"]')].slice(1);
        if (I.length === 0) return;
        const X = Be && Ee.contains(Be) ? I.indexOf(Be) : -1, G = fe.key === "ArrowRight" ? 1 : -1, Te = X < 0 ? 0 : (X + G + I.length) % I.length;
        (we = I[Te]) == null || we.focus({ preventScroll: !0 });
        return;
      }
    }, Ce = (O == null ? void 0 : O.ownerDocument) ?? null;
    return Ce == null || Ce.addEventListener("keydown", ie, { capture: !0 }), () => Ce == null ? void 0 : Ce.removeEventListener("keydown", ie, { capture: !0 });
  }, [n, P, O]), ce(() => {
    if (!P) return;
    const ie = t.find((W) => W.id === P);
    ie && !L && F(ie.name);
    const Ce = requestAnimationFrame(() => {
      const W = re.current;
      W && (W.focus(), W.select());
    });
    let fe = 0;
    const de = window.setInterval(() => {
      const W = re.current;
      if (fe++, !W || fe > 12) {
        clearInterval(de);
        return;
      }
      W.ownerDocument.activeElement !== W && (W.focus(), W.select());
    }, 50);
    return () => {
      cancelAnimationFrame(Ce), clearInterval(de);
    };
  }, [P]), ce(() => {
    if (P) {
      const ie = t.find((Ce) => Ce.id === P);
      ie && !L && F(ie.name);
    }
  }, [P, t]);
  const T = (ie, Ce) => {
    j(ie), F(Ce);
  }, V = () => {
    P && H.current.trim() && o(P, H.current.trim()), j(null);
  }, ae = () => {
    j(null);
  }, Re = C || x.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ R(jr, { open: n, onOpenChange: (ie) => {
    ie ? (j(null), F("")) : (P && L.trim() && o(P, L.trim()), j(null), F("")), (!ie || !m) && e(ie);
  }, width: "w-80", theme: g, align: v, trigger: w, morph: D, contentClassName: _, children: [
    /* @__PURE__ */ h("div", { className: `shrink-0 ${k.headerText}`, children: x }),
    /* @__PURE__ */ h("div", { ref: E, "data-im-list": !0, onPointerEnter: ne.engage, onPointerDown: ne.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((ie) => {
      const Ce = ie.id === r, fe = P === ie.id, de = ie.name.trim() || "item";
      return /* @__PURE__ */ h("div", { "data-im-row": ie.id, "data-active": Ce ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${Ce || fe ? k.rowActiveBg : k.rowHoverBg} ${P && !fe ? "opacity-40 pointer-events-none" : ""}`, children: fe ? /* @__PURE__ */ R(at, { children: [
        /* @__PURE__ */ h("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ h(
          "input",
          {
            ref: re,
            autoFocus: !0,
            value: L,
            onChange: (W) => F(W.target.value),
            onKeyDown: (W) => {
              if (W.key === "Enter") {
                if (W.preventDefault(), W.stopPropagation(), an(W)) return;
                V();
              }
              W.key === "Escape" && (W.preventDefault(), W.stopPropagation(), ae());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: K
          }
        ) }),
        /* @__PURE__ */ h(
          Ge.Item,
          {
            "aria-label": `Confirm rename ${de}`,
            title: `Confirm rename ${de}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${k.editConfirm}`,
            onSelect: (W) => {
              W.preventDefault(), V();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ h(An, { className: k.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ h(
          Ge.Item,
          {
            "aria-label": `Cancel rename ${de}`,
            title: `Cancel rename ${de}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${k.editCancel}`,
            onSelect: (W) => {
              W.preventDefault(), ae();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ h(jn, { className: k.btnIcon, "aria-hidden": !0 })
          }
        )
      ] }) : /* @__PURE__ */ R(at, { children: [
        /* @__PURE__ */ h(
          zu,
          {
            item: ie,
            isActive: Ce,
            itemSize: K,
            itemRender: S,
            closeOnSelect: p,
            onSelect: i,
            d: k
          }
        ),
        /* @__PURE__ */ h(
          Ge.Item,
          {
            "aria-label": `Rename ${de}`,
            title: `Rename ${de}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Ce ? k.btnActive : k.btnBase}`,
            onSelect: (W) => {
              W.preventDefault(), T(ie.id, ie.name);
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
            "aria-label": `Duplicate ${de}`,
            title: `Duplicate ${de}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${Ce ? k.btnActive : k.btnBase}`,
            onSelect: (W) => {
              W.preventDefault();
              const ve = s(ie.id);
              ve && T(ve, `${ie.name} Copy`);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ h(Js, { className: k.btnIcon, "aria-hidden": !0 })
          }
        ),
        /* @__PURE__ */ h(
          Ge.Item,
          {
            "aria-label": `Delete ${de}`,
            title: `Delete ${de}`,
            className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= M ? k.btnDisabled : Ce ? k.btnDangerActive : k.btnDanger}`,
            onSelect: (W) => {
              W.preventDefault(), l(ie.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= M,
            children: /* @__PURE__ */ h(ui, { className: k.btnIcon, "aria-hidden": !0 })
          }
        )
      ] }) }, ie.id);
    }) }),
    /* @__PURE__ */ R("div", { className: `shrink-0 ${P ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ R(at, { children: [
        /* @__PURE__ */ h(Ge.Separator, { className: k.separator }),
        /* @__PURE__ */ R(
          Ge.Item,
          {
            className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
            onSelect: (ie) => {
              ie.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ h(Ir, { className: `${k.btnIcon} ${k.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || f) && /* @__PURE__ */ h(Ge.Separator, { className: k.separator }),
      a && /* @__PURE__ */ R(
        Ge.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (ie) => {
            ie.preventDefault();
            const Ce = a();
            Ce && T(Ce, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ h(Mi, { className: `${k.btnIcon} ${k.icon}` }),
            "New ",
            Re
          ]
        }
      ),
      u && /* @__PURE__ */ R(
        Ge.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (ie) => {
            ie.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ R("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ h("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ h("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ R(
        Ge.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (ie) => {
            ie.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ R("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ h("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ h("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ R(
        Ge.Item,
        {
          className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
          onSelect: (ie) => {
            ie.preventDefault(), f();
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
  var $;
  Co();
  const f = Hr(), p = To(), m = Nl(), g = N(!1), v = N(null), y = xu(), x = !!y && d !== void 0, C = y && d !== void 0 ? y.isSelected(d) : l, w = t || (y && d !== void 0 ? !y.canToggle(d) : !1), M = () => {
    w || (y && d !== void 0 ? y.toggle(d) : n());
  }, S = bo(M, w), { myIndex: D, highlighted: _, setPointer: k, api: K } = Rl({
    label: () => Tl(o),
    activate: M,
    disabled: w,
    group: c,
    itemId: d
  }), { query: P } = Du(), j = P.trim() !== "" && D < 0, L = $u(), F = c == null ? void 0 : c.trim(), H = !!F && D >= 0 && (D === 0 || (($ = K == null ? void 0 : K.items[D - 1]) == null ? void 0 : $.group) !== F), re = F && y ? ((K == null ? void 0 : K.items) ?? []).filter((E) => E.group === F && E.itemId).map((E) => E.itemId).filter((E) => !y.isDisabled(E)) : [], te = y && re.length > 0 ? y.groupState(re) : "none", O = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ R(at, { children: [
    H && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ h(
      "div",
      {
        "data-menu-group": F,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${y && re.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: y && re.length > 0 ? /* @__PURE__ */ R("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${F}`,
              onMouseDown: (E) => E.preventDefault(),
              onClick: () => y.toggleGroup(re),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ h(
                gi,
                {
                  checked: te === "all",
                  indeterminate: te === "some",
                  indicator: y.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: F })
        ] }) : F
      }
    ) }),
    /* @__PURE__ */ R(
      Ge.Item,
      {
        ref: v,
        id: L && D >= 0 ? `${L}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ...x ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...p, display: j ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${O} ${x ? "" : l ? "ui-item-selected" : ""} ${_ ? "ui-item-highlighted" : ""} ${w ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (E) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (S.takeGhost()) {
            E.preventDefault();
            return;
          }
          if (S.suppressSelect()) {
            (s || x) && E.preventDefault();
            return;
          }
          if (x) {
            E.preventDefault(), y && d !== void 0 && y.toggle(d);
            return;
          }
          s && E.preventDefault(), n();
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
              onPointerDown: (E) => {
                E.stopPropagation(), E.preventDefault(), g.current = !0, a.onClick();
              },
              onPointerUp: (E) => E.stopPropagation(),
              onClick: (E) => {
                E.stopPropagation(), E.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function Al({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: f } = dn(Eo), p = a.includes(n), m = l ?? "replace", g = Ye && m === "accordion", v = Ye && m === "replace", y = a[a.length - 1] === n;
  Co();
  const x = Mu(), C = gr(), w = N(null), M = N(null), S = N(null), D = N(null), _ = N(0), k = N(0), K = N(null), [P, j] = ee(p), [L, F] = ee(!1), H = !p && P;
  ce(() => {
    p && j(!0);
  }, [p]);
  const re = () => u((I) => {
    const X = I.indexOf(n);
    return X >= 0 ? I.slice(0, X) : I;
  }), te = (I, X) => {
    var nt;
    const G = (nt = w.current) == null ? void 0 : nt.ownerDocument;
    if (!G) return;
    let Te = 0;
    const ge = () => {
      G.removeEventListener("click", me, !0), G.removeEventListener("pointerdown", Ue, !0), Te && window.clearTimeout(Te);
    }, me = (Oe) => {
      if (Math.hypot(Oe.clientX - I, Oe.clientY - X) > 14) {
        ge();
        return;
      }
      const rt = Oe.target;
      if (rt != null && rt.closest('[role="menuitem"]')) {
        ge();
        return;
      }
      Oe.preventDefault(), Oe.stopImmediatePropagation(), ge();
    }, Ue = () => ge();
    G.addEventListener("click", me, !0), G.addEventListener("pointerdown", Ue, !0), Te = window.setTimeout(ge, 600);
  }, O = () => {
    if (v && nr(c)) {
      const I = M.current, X = D.current;
      if (I && X && I.isConnected && X.isConnected) {
        const G = I.getBoundingClientRect();
        delete X.dataset.submenuOpen, delete X.dataset.submenuInert, I.style.visibility = "hidden", mi(k, X, G);
      }
    }
    re();
  }, $ = $i(), E = Mo(), ne = N(E);
  ne.current = E;
  const T = N(null);
  ce(() => {
    var X;
    const I = {
      label: e,
      activate: () => {
        f(n), u((G) => G.includes(n) ? G : [...G, n]);
      },
      submenu: !0
    };
    return T.current = I, (X = ne.current) == null ? void 0 : X.register(I);
  }, []);
  const V = E && T.current ? E.items.indexOf(T.current) : -1, ae = V >= 0 && V === E.highlightedIndex, Re = oe(() => {
    const I = w.current;
    if (!I) return null;
    const X = I.getBoundingClientRect();
    return { left: X.left, top: X.top, width: X.width, height: X.height };
  }, []), ie = Ii({
    visible: p,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !v,
    anchor: Re,
    onClosed: () => j(!1)
  }), Ce = N(() => {
  }), fe = N(() => {
  }), de = N(() => {
  });
  Ro(p && y, $, Ce, {
    onCloseSub: () => {
      O(), E && V >= 0 && E.setHighlighted(V, "keyboard");
    }
  });
  const W = N(d);
  W.current = d, ce(() => {
    p && (W.current === n ? ($.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var I;
      return (I = M.current) == null ? void 0 : I.focus();
    }), f(null)) : $.setHighlighted(-1, "keyboard"));
  }, [p]), Io(p, fe), Ao(p, $, Ce, M, !y, de), ce(() => {
    if (!g || !p) return;
    const I = w.current, X = (I == null ? void 0 : I.closest("[data-submenu-panel]")) ?? (I == null ? void 0 : I.closest('[role="menu"]'));
    if (X)
      return X.dataset.submenuOpen = "accordion", () => {
        delete X.dataset.submenuOpen;
      };
  }, [g, p]);
  const [ve, pe] = ee(null);
  Ze(() => {
    const I = M.current;
    if (!I) return;
    const X = () => {
      const ge = S.current;
      if (!ge) {
        I.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const me = getComputedStyle(ge), Ue = (parseFloat(me.top) || 0) + ge.getBoundingClientRect().height + (parseFloat(me.marginBottom) || 0);
      I.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, Ue)}px`);
    };
    X();
    const G = S.current;
    if (!G) return () => {
      I.style.removeProperty("--ui-submenu-sticky-top");
    };
    const Te = new ResizeObserver(X);
    return Te.observe(G), () => {
      Te.disconnect(), I.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [p, ve, L]), ce(() => {
    if (!p || !L) return;
    const I = M.current;
    if (I)
      return wo(I);
  }, [p, L, ve]), Ze(() => {
    if (!p || !Ye || g) {
      pe(null);
      return;
    }
    const I = w.current, X = I == null ? void 0 : I.closest('[role="menu"]');
    if (!I || !X) return;
    D.current = X;
    const G = I.getBoundingClientRect(), Te = X.getBoundingClientRect(), ge = parseInt(getComputedStyle(X).zIndex, 10) || 0;
    pe({
      presentation: "replace",
      sideOffset: Te.left - G.right,
      alignOffset: Te.top - G.top,
      width: Te.width,
      childZ: ge + 2
    }), X.dataset.submenuOpen = "replace", M.current && nr(c) && (M.current.style.visibility = "hidden");
    const me = window.setTimeout(() => {
      X.isConnected && (X.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(me), delete X.dataset.submenuOpen, delete X.dataset.submenuInert, D.current === X && (D.current = null);
    };
  }, [p, m]), Ze(() => {
    if (!p || !v || !ve || !L || !nr(c)) return;
    const I = M.current, X = D.current;
    if (!I || !X) return;
    I.style.visibility = "hidden";
    let G = 0, Te = 0;
    return G = requestAnimationFrame(() => {
      Te = requestAnimationFrame(() => {
        if (!I.isConnected || !X.isConnected) return;
        const ge = X.getBoundingClientRect();
        !ge.width || !ge.height || (I.style.visibility = "visible", mi(_, I, ge));
      });
    }), () => {
      cancelAnimationFrame(G), cancelAnimationFrame(Te);
    };
  }, [p, v, ve, L]), ot.useLayoutEffect(() => {
    var X;
    if (!p || $.highlightedIndex < 0 || $.pointerDriven) return;
    const I = (X = M.current) == null ? void 0 : X.querySelector(`[data-ei="${$.highlightedIndex}"]`);
    bn(I, "nearest", M.current);
  }, [p, $.highlightedIndex, $.pointerDriven]);
  const $e = N(null), je = oe((I) => {
    var X;
    if (I) {
      I.addEventListener("keydown", Ce.current, { capture: !0 }), I.addEventListener("wheel", fe.current, { passive: !1 });
      const G = I.ownerDocument;
      $e.current = G, G.addEventListener("keydown", de.current, { capture: !0 });
    } else
      (X = $e.current) == null || X.removeEventListener("keydown", de.current, { capture: !0 }), $e.current = null;
    M.current = I, F(!!I), ie(I);
  }, [ie]), Ie = tt(), we = { padding: `${Y(8, 12, Ie)}px ${Y(12, 16, Ie)}px`, fontSize: Y(12, 14, Ie) }, Be = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${ae ? " ui-item-highlighted" : ""}${H ? " ui-sub-closing" : ""}`, Ee = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ R(Ge.Sub, { open: p || P, onOpenChange: (I) => u((X) => {
    if (!I) {
      const G = X.indexOf(n);
      return G >= 0 ? X.slice(0, G) : X;
    }
    return X.includes(n) ? X : [...X, n];
  }), children: [
    /* @__PURE__ */ R(
      Ge.SubTrigger,
      {
        ref: w,
        "data-ei": V >= 0 ? V : void 0,
        "data-submenu-header": Ye ? "true" : void 0,
        style: we,
        className: Be,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          E && V >= 0 && E.setHighlighted(V, "pointer");
        },
        onPointerDown: (I) => {
          I.pointerType === "pen" ? (I.preventDefault(), u((X) => p ? X.slice(0, X.indexOf(n)) : [...X, n])) : v && I.pointerType === "touch" && (K.current = { x: I.clientX, y: I.clientY });
        },
        onPointerUp: (I) => {
          if (!v || I.pointerType !== "touch") return;
          const X = K.current;
          K.current = null, !(!X || p) && (Math.hypot(I.clientX - X.x, I.clientY - X.y) > 8 || (f(null), te(I.clientX, I.clientY), u((G) => G.includes(n) ? G : [...G, n])));
        },
        onPointerCancel: () => {
          K.current = null;
        },
        onClick: (I) => {
          if (fl(I.currentTarget, I)) {
            I.preventDefault();
            return;
          }
          !g || !p || (I.preventDefault(), I.stopPropagation(), O());
        },
        children: [
          i === "left" && /* @__PURE__ */ h(di, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ R("span", { className: "flex items-center gap-2", children: [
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
        ref: je,
        ...x,
        "data-submenu-content": !0,
        "data-submenu-presentation": ve == null ? void 0 : ve.presentation,
        className: Ee,
        align: ve ? "start" : void 0,
        sideOffset: ve ? ve.sideOffset : 8,
        alignOffset: ve ? ve.alignOffset : -4,
        collisionPadding: 8,
        style: ve ? { width: ve.width, zIndex: ve.childZ } : void 0,
        onPointerLeave: $.pointerLeave,
        onFocusOutside: (I) => {
          const X = I.target, G = M.current;
          if (!X || !G) return;
          const Te = X.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!Te) return;
          if (G.contains(X) || G.contains(Te)) {
            I.preventDefault();
            return;
          }
          const ge = Te.getAttribute("aria-labelledby"), me = ge ? X.ownerDocument.getElementById(ge) : null;
          me && G.contains(me) && I.preventDefault();
        },
        children: /* @__PURE__ */ R(_r.Provider, { value: $, children: [
          ve && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ h(
            "div",
            {
              ref: S,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ h(
                Qn,
                {
                  keepOpen: !0,
                  onClick: O,
                  icon: /* @__PURE__ */ h(Gs, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Vn = 8, Hm = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = Kt(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? gl(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, f = tt(), p = Y(12, 14, f), m = N(null), g = Kr(), [v, y] = ee(!1), [x, C] = ee([]), [w, M] = ee(null), S = $i();
  ce(() => {
    if (n)
      return S.setHighlighted(-1, "keyboard"), pl(r);
  }, [n, r]);
  const D = N({ left: e, top: t });
  n && (D.current = { left: e, top: t });
  const _ = oe(() => ({ left: D.current.left, top: D.current.top, width: 0, height: 0 }), []), k = Ii({
    visible: !0,
    morph: a,
    anchor: _,
    cloneOnUnmount: !0
  }), K = N(() => {
  }), P = N(() => {
  }), j = N(() => {
  });
  Ro(n, S, K), Ze(() => {
    if (!n || S.highlightedIndex < 0 || S.pointerDriven) return;
    const te = m.current;
    bn(
      te == null ? void 0 : te.querySelector(`[data-ei="${S.highlightedIndex}"]`),
      "nearest",
      te
    );
  }, [n, S.highlightedIndex, S.pointerDriven]), Io(n, P), Ao(n, S, K, m, x.length > 0, j);
  const L = N(null), F = oe((te) => {
    var O;
    if (te) {
      te.addEventListener("keydown", K.current, { capture: !0 }), te.addEventListener("wheel", P.current, { passive: !1 });
      const $ = te.ownerDocument;
      L.current = $, $.addEventListener("keydown", j.current, { capture: !0 });
    } else
      (O = L.current) == null || O.removeEventListener("keydown", j.current, { capture: !0 }), L.current = null;
    m.current = te, y(!!te), k(te);
  }, [k]), [H, re] = ee(null);
  return Ze(() => {
    var W;
    if (!n || !v || !m.current) return;
    const te = m.current, O = te.offsetWidth, $ = te.offsetHeight, E = g ?? null, ne = E ? al(E) : { x: 0, y: 0, width: 0, height: 0 }, T = E ? cl(E.document) : { left: 0, right: 0, top: 0, bottom: 0 }, V = (W = o == null ? void 0 : o.current) == null ? void 0 : W.getBoundingClientRect(), ae = (V ? V.right : ne.x + ne.width) - T.right, Re = (V ? V.bottom : ne.y + ne.height) - T.bottom, ie = (V ? V.left : ne.x) + T.left, Ce = (V ? V.top : ne.y) + T.top;
    let fe = Math.max(Ce + Vn, D.current.top), de = Math.max(ie + Vn, D.current.left);
    de + O > ae && (de = Math.max(ie + Vn, ae - O - Vn)), fe + $ > Re && (fe = Math.max(Ce + Vn, Re - $ - Vn)), re({ left: de, top: fe });
  }, [n, v, e, t, o]), n ? /* @__PURE__ */ R(Ge.Root, { open: n, onOpenChange: (te) => {
    te || r();
  }, modal: !1, children: [
    /* @__PURE__ */ h(Ge.Trigger, { asChild: !0, children: /* @__PURE__ */ h("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ h(Ge.Portal, { children: /* @__PURE__ */ h(So.Provider, { value: d, children: /* @__PURE__ */ h(No.Provider, { value: c.attrs, children: /* @__PURE__ */ h(Eo.Provider, { value: { chain: x, setChain: C, morph: a, keyboardOpened: w, setKeyboardOpened: M }, children: /* @__PURE__ */ h(_r.Provider, { value: S, children: /* @__PURE__ */ h(
      Ge.Content,
      {
        ref: F,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: p,
          left: (H == null ? void 0 : H.left) ?? D.current.left,
          top: (H == null ? void 0 : H.top) ?? D.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: S.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, _m = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = tt(), a = { padding: `${Y(8, 12, l)}px ${Y(12, 16, l)}px`, fontSize: Y(12, 14, l) }, u = Mo(), c = N(u);
  c.current = u;
  const d = N(null), f = hl();
  ce(() => {
    var v;
    const g = { label: Tl(s), activate: () => {
      r || n();
    } };
    return d.current = g, (v = c.current) == null ? void 0 : v.register(g);
  }, []);
  const p = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && p >= 0 && p === u.highlightedIndex;
  return /* @__PURE__ */ R(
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
}, jm = () => /* @__PURE__ */ h(Ge.Separator, { className: "ui-sep my-1" }), Wm = (n) => /* @__PURE__ */ h(Al, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Ve = 8, Il = "[data-modal-stack]", si = 0.94;
function ns({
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
function Pu(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${si})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Lt}ms ${Rn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Lt + 60));
    });
  });
}
function rs(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - si, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * si, height: i.height * si };
  e.style.transition = `transform ${Lt}ms ${Rn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = ol(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Lt + 60);
}
function ji(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Wt(t) && t !== n && t.matches(Il) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Gr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Wt(t) && t !== n && t.matches(Il) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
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
  theme: f,
  surface: p,
  accent: m
}) {
  const g = Kt(), v = vo(
    { mode: f, accent: m, surface: p, context: "surface" },
    g
  ), y = v.mode, x = v.surface, C = v.accent, w = N(null), M = N(null), S = N(null), D = tt(), _ = Y(20, 24, D), k = Y(10, 12, D), K = Y(12, 14, D), P = Y(14, 16, D), j = Y(20, 24, D), L = Y(20, 24, D), F = Y(20, 24, D), H = Y(14, 16, D), re = Y(16, 20, D), te = Y(36, 44, D), O = -(te - Math.round(K * 1.42)) / 2, $ = -(te - Math.round(P * 1.42)) / 2, E = -(te - H) / 2, ne = -(te - re) / 2, T = Y(10, 12, D), V = Y(12, 14, D), ae = Y(8, 10, D), Re = Y(4, 6, D), ie = { padding: `${k}px ${_}px` }, Ce = { fontSize: K }, fe = { padding: `${L}px ${j}px 16px ${j}px` }, de = { fontSize: P }, W = { padding: `0 ${j}px 16px` }, ve = { padding: `${F}px ${j}px` }, pe = { fontSize: T, padding: `${Re}px ${ae}px` }, [$e, je] = ee(!1), Ie = N(null), we = oe((A) => {
    w.current = A, A && (Ie.current = A), je(A !== null);
  }, []), Be = gr(), Ee = Kr(), I = N(Ee);
  I.current = Ee;
  const X = N(null), G = N(!1), [Te, ge] = ee(null), me = N(null), Ue = N(!1), nt = N(!1), Oe = N(0), rt = N({ w: 0, h: 0 }), lt = N(!1), [q, Q] = ee(!1), [He, Ne] = ee(!1), kt = N(0), bt = N(!1), [Je, ct] = ee(!1), Mt = N(a);
  Mt.current = a;
  const Ht = N(!1), Qe = N(!1), _t = () => {
    Qe.current = !0, Q(!0);
  }, et = () => {
    Qe.current = !1, Q(!1);
  };
  ce(() => {
    n || (ge(null), lt.current = !1, Ue.current = !1, Ne(!1));
  }, [n]), Ze(() => {
    if (n && !G.current) {
      const A = I.current ?? (typeof window < "u" ? window : null), ue = (A == null ? void 0 : A.document) ?? (typeof document < "u" ? document : null);
      ue && (Ie.current = null, X.current = Gc(ue, w.current));
    }
    G.current = n;
  }, [n]);
  const It = oe((A) => {
    A.preventDefault();
    const ue = X.current;
    if (!ue) return;
    const ye = Ie.current;
    ye && (ye.isConnected || (X.current = null, Xc(ue, ye)));
  }, []);
  Ze(() => {
    if (!n || lt.current || !$e || !w.current) return;
    lt.current = !0;
    const A = w.current.getBoundingClientRect(), ue = I.current ?? null, ye = (ue == null ? void 0 : ue.innerWidth) ?? 0, ze = Sn(ue);
    ge({
      left: Math.max(Ve, Math.min((ye - A.width) / 2, ye - A.width - Ve)),
      top: Math.max(ze.top + Ve, Math.min(ze.top + (ze.height - A.height) / 2, ze.bottom - A.height - Ve))
    });
  }, [n, $e]), Ze(() => {
    if (!n || !$e || !a || Yn() || !w.current) return;
    const A = w.current, ue = ji(A), ye = ue[ue.length - 1];
    _t(), ye ? mi(kt, A, ye.getBoundingClientRect(), et) : Pu(kt, A, et);
  }, [n, $e]);
  const Ot = oe(() => {
    if (!c || bt.current) return;
    const A = w.current, ue = !!A && ji(A).length > 0;
    if (!A || !a || Yn() || ue) {
      e();
      return;
    }
    bt.current = !0, ct(!0), Ht.current = !0, _t(), rs(kt, A, () => {
      bt.current = !1, ct(!1), et(), e();
    });
  }, [a, e, c]), vt = oe(() => {
    const A = w.current;
    if (!A || Ht.current || !Mt.current || Yn() || ji(A).length > 0) return;
    const ue = A.ownerDocument, ye = A.cloneNode(!0);
    ye.removeAttribute("data-modal-stack"), ye.removeAttribute("data-state"), ye.removeAttribute("role"), ye.removeAttribute("data-aria-hidden"), ye.removeAttribute("tabindex"), ye.setAttribute("aria-hidden", "true"), ye.style.pointerEvents = "none", ue.body.appendChild(ye), rs({ current: 0 }, ye, () => {
      ye.isConnected && ye.remove();
    });
  }, []);
  Ze(() => () => vt(), [vt]);
  const Dt = N(n);
  Ze(() => {
    const A = Dt.current;
    Dt.current = n, A && !n && vt();
  }, [n, $e, vt]), ce(() => {
    if (!n || !$e || !a || !w.current) return;
    const A = w.current, ue = A.parentNode;
    if (!ue) return;
    let ye = 0, ze = null, ke = !1;
    const Pe = () => {
      ye = 0;
      const Ke = Gr(A);
      if (Ke.length > 0)
        A.style.opacity = "", A.style.pointerEvents = "", ze = Ke[Ke.length - 1].getBoundingClientRect(), ke = !0, ye = requestAnimationFrame(Pe);
      else if (ke) {
        ke = !1, ze && !Yn() && (_t(), mi(kt, A, ze, et)), ze = null;
        const xt = I.current ?? null;
        xt == null || xt.setTimeout(() => {
          !A || !A.isConnected || getComputedStyle(A).opacity !== "1" && (A.style.opacity = "1", A.style.pointerEvents = "");
        }, 240);
      }
    }, We = new MutationObserver(() => {
      !ye && Gr(A).length > 0 && (ye = requestAnimationFrame(Pe));
    });
    return We.observe(ue, { childList: !0 }), () => {
      We.disconnect(), ye && cancelAnimationFrame(ye);
    };
  }, [n, $e]), ce(() => {
    if (!$e || !a || Yn() || !w.current) return;
    const A = w.current;
    let ue = Math.round(A.getBoundingClientRect().height), ye = !1;
    const ze = new ResizeObserver(() => {
      if (!A.isConnected) return;
      const ke = Math.round(A.getBoundingClientRect().height);
      if (!ye) {
        ye = !0, ue = ke;
        return;
      }
      if (Math.abs(ke - ue) < 1) return;
      if (me.current || bt.current || Gr(A).length > 0) {
        ue = ke;
        return;
      }
      if (Qe.current) return;
      const Pe = ue;
      ue = ke, _t();
      const We = A.getBoundingClientRect(), Ke = Sn(I.current ?? null), xt = !Ue.current && !nt.current, Gt = xt ? Ke.top + (Ke.height - Pe) / 2 : We.top, qe = xt ? Ke.top + (Ke.height - ke) / 2 : We.top;
      A.style.transition = "none", A.style.height = `${Pe}px`, xt && (A.style.top = `${Gt}px`), M.current && (M.current.style.overflow = "hidden"), A.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          A.style.height === `${Pe}px` && (A.style.transition = `height ${Lt}ms ${Rn}${xt ? `, top ${Lt}ms ${Rn}` : ""}`, A.style.height = `${ke}px`, xt && (A.style.top = `${qe}px`), window.setTimeout(() => {
            A.style.height === `${ke}px` && (A.style.transition = "", A.style.height = "", M.current && (M.current.style.overflow = ""), xt && ge({ left: We.left, top: qe }), et());
          }, Lt + 60));
        });
      });
    });
    return ze.observe(A), () => ze.disconnect();
  }, [$e]), ce(() => {
    if (!$e || !w.current || a && !Yn()) return;
    const A = w.current, ue = new ResizeObserver(() => {
      if (!A.isConnected || me.current || bt.current || nt.current || Gr(A).length > 0) return;
      const ye = I.current ?? null, ze = Sn(ye), ke = (ye == null ? void 0 : ye.innerWidth) ?? 0, Pe = A.getBoundingClientRect(), We = Math.max(ze.top + Ve, Math.min(Pe.top, ze.bottom - Pe.height - Ve)), Ke = Math.max(Ve, Math.min(Pe.left, ke - Pe.width - Ve));
      (Math.abs(We - Pe.top) > 0.5 || Math.abs(Ke - Pe.left) > 0.5) && ge({ left: Ke, top: We });
    });
    return ue.observe(A), () => ue.disconnect();
  }, [$e, a]);
  const Ft = oe(() => {
    const A = w.current;
    if (!A) return null;
    const ue = A.getBoundingClientRect();
    return { left: ue.left, top: ue.top, width: ue.width, height: ue.height };
  }, []), z = oe((A, ue) => {
    const ye = I.current ?? null, ze = (ye == null ? void 0 : ye.innerWidth) ?? 0, ke = Sn(ye), Pe = Ft(), We = Pe ? Pe.width : Math.min(ze - Ve * 2, 576), Ke = Pe ? Pe.height : Math.min(ke.height - Ve * 2, 400);
    return {
      left: Math.max(Ve, Math.min(A, ze - We - Ve)),
      top: Math.max(ke.top + Ve, Math.min(ue, ke.bottom - Ke - Ve))
    };
  }, [Ft]);
  ce(() => {
    if (!n) return;
    const A = I.current ?? null, ue = (A == null ? void 0 : A.visualViewport) ?? null;
    if (!A || !ue) return;
    const ye = 120;
    nt.current = !1, rt.current = { w: A.innerWidth, h: A.innerHeight };
    let ze = 0;
    const ke = () => {
      if (bt.current || me.current) return;
      const We = (A == null ? void 0 : A.innerHeight) ?? 0, Ke = (A == null ? void 0 : A.innerWidth) ?? 0, Gt = Sn(A).height < We - ye, qe = We < rt.current.h - ye && Ke === rt.current.w;
      Gt || qe ? (nt.current = !0, Oe.current && (clearTimeout(Oe.current), Oe.current = 0)) : Oe.current || (Oe.current = (A == null ? void 0 : A.setTimeout(() => {
        nt.current = !1, Oe.current = 0, Ne(!1);
      }, 600)) ?? 0), Ne(nt.current), !ze && (ze = requestAnimationFrame(() => {
        var Ut;
        ze = 0;
        const kn = w.current;
        if (!kn) return;
        const Vt = Sn(I.current ?? null), Rt = kn.getBoundingClientRect(), Me = ((Ut = I.current) == null ? void 0 : Ut.innerWidth) ?? 0, Yt = (A == null ? void 0 : A.innerHeight) ?? 0, Dn = Vt.height < Yt - ye || Yt < rt.current.h - ye && (A == null ? void 0 : A.innerWidth) === rt.current.w;
        rt.current = { w: (A == null ? void 0 : A.innerWidth) ?? 0, h: Yt };
        const dt = Rt.top >= Vt.top + Ve && Rt.bottom <= Vt.bottom - Ve, hn = () => {
          ge({
            left: Math.max(Ve, Math.min((Me - Rt.width) / 2, Me - Rt.width - Ve)),
            top: Math.max(Vt.top + Ve, Math.min(Vt.top + (Vt.height - Rt.height) / 2, Vt.bottom - Rt.height - Ve))
          });
        };
        if (Dn && !Ye) {
          if (Ue.current) {
            dt || ge(z(Rt.left, Rt.top));
            return;
          }
          if (dt) return;
          hn();
          return;
        }
        if (!nt.current) {
          if (Ue.current) {
            dt || ge(z(Rt.left, Rt.top));
            return;
          }
          dt || hn();
        }
      }));
    };
    ue.addEventListener("resize", ke), ue.addEventListener("scroll", ke);
    const Pe = () => {
      bt.current || me.current || ze || (ze = requestAnimationFrame(() => {
        ze = 0;
        const We = w.current;
        if (!We) return;
        const Ke = I.current ?? null, xt = Sn(Ke), Gt = (Ke == null ? void 0 : Ke.innerWidth) ?? 0, qe = We.getBoundingClientRect();
        if (Ue.current) {
          ge(z(qe.left, qe.top));
          return;
        }
        ge({
          left: Math.max(Ve, Math.min((Gt - qe.width) / 2, Gt - qe.width - Ve)),
          top: Math.max(xt.top + Ve, Math.min(xt.top + (xt.height - qe.height) / 2, xt.bottom - qe.height - Ve))
        });
      }));
    };
    return A.addEventListener("orientationchange", Pe), () => {
      ue.removeEventListener("resize", ke), ue.removeEventListener("scroll", ke), A.removeEventListener("orientationchange", Pe), ze && cancelAnimationFrame(ze), Oe.current && clearTimeout(Oe.current);
    };
  }, [n, z]);
  const U = oe((A) => {
    if (A.target.closest("button")) return;
    Ue.current = !0;
    const ue = Ft();
    ue && (ge(z(ue.left, ue.top)), me.current = { startX: A.clientX, startY: A.clientY, posX: ue.left, posY: ue.top }, A.target.setPointerCapture(A.pointerId));
  }, [Ft, z]), Se = oe((A) => {
    const ue = me.current;
    ue && (A.preventDefault(), ge(z(ue.posX + A.clientX - ue.startX, ue.posY + A.clientY - ue.startY)));
  }, [z]), Fe = oe(() => {
    me.current = null;
  }, []), Le = me.current !== null, Et = oe(() => {
    Ue.current = !1;
    const A = I.current ?? null, ue = Sn(A), ye = (A == null ? void 0 : A.innerWidth) ?? 0, ze = w.current, ke = ze ? ze.getBoundingClientRect() : { width: 0, height: 0 };
    ge({
      left: Math.max(Ve, Math.min((ye - ke.width) / 2, ye - ke.width - Ve)),
      top: Math.max(ue.top + Ve, Math.min(ue.top + (ue.height - ke.height) / 2, ue.bottom - ke.height - Ve))
    });
  }, []), ut = N(0), gt = oe(() => {
    const A = Date.now();
    A - ut.current < 300 ? (ut.current = 0, Et()) : ut.current = A;
  }, [Et]), pt = Te !== null, qt = pt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", xn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, wn = {
    ...pt ? { left: Te.left, top: Te.top } : {},
    width: `min(100%, calc(100dvw - ${Ve * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...He ? {} : { maxHeight: `calc(100dvh - ${Ve * 2}px)` }
  }, _e = oe((A) => {
    if (A.key !== "Enter" || A.shiftKey || A.metaKey || A.ctrlKey || A.altKey) return;
    const ue = A.target, ye = S.current;
    if (!(!!ue.closest("[data-modal-close]") || !!ye && ye.contains(ue) && !!ue.closest('button, a, [role="button"]')) && ue.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ye) return;
    const ke = Array.from(ye.querySelectorAll("button[data-modal-confirm]")), Pe = ke.length > 0 ? ke : Array.from(ye.querySelectorAll("button")), We = Pe[Pe.length - 1];
    !We || We.disabled || (A.preventDefault(), We.click());
  }, []);
  return /* @__PURE__ */ h(xo, { theme: v, children: /* @__PURE__ */ h(zn.Root, { open: n, onOpenChange: (A) => {
    A || Ot();
  }, children: /* @__PURE__ */ R(zn.Portal, { container: Be ?? void 0, children: [
    /* @__PURE__ */ h(
      zn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${Je ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (A) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (A.preventDefault(), d && Ot());
        }
      }
    ),
    /* @__PURE__ */ R(
      zn.Content,
      {
        ref: we,
        "aria-modal": "true",
        onCloseAutoFocus: It,
        onKeyDown: _e,
        onInteractOutside: (A) => {
          d || A.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": y,
        "data-accent": C,
        "data-surface": x,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${qt} ${xn}`,
        style: { touchAction: "manipulation", colorScheme: y, ...Object.keys(wn).length > 0 ? wn : {} },
        children: [
          u ? /* @__PURE__ */ R(
            "div",
            {
              style: fe,
              className: `flex items-center justify-between ${Le ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (A) => {
                q || U(A);
              },
              onPointerMove: Se,
              onPointerUp: Fe,
              onClick: gt,
              children: [
                /* @__PURE__ */ h(zn.Title, { style: de, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ h(
                  ns,
                  {
                    iconSize: re,
                    boxSize: te,
                    marginY: $,
                    marginRight: ne
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ R(
            "div",
            {
              style: ie,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Le ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (A) => {
                q || U(A);
              },
              onPointerMove: Se,
              onPointerUp: Fe,
              onClick: gt,
              children: [
                /* @__PURE__ */ R("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ h("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ h(zn.Title, { style: Ce, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ R("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ R("button", { onClick: l, style: pe, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ h(Ir, { style: { width: V, height: V } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ h(
                    ns,
                    {
                      iconSize: H,
                      boxSize: te,
                      marginY: O,
                      marginRight: E
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ h("div", { ref: M, "data-testid": "modal-body", style: u ? W : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ h("div", { ref: S, style: u ? ve : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ h("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function Ou({ children: n }) {
  const e = tt(), t = Y(20, 24, e), r = Y(8, 12, e);
  return /* @__PURE__ */ h("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Fu = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Bu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Ku = {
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
      className: `${Fu} ${n === "hero" ? Bu[e] : Ku[n]} ${t}`,
      ...i
    }
  );
}
function Kn(n = "md") {
  const e = Ye && tl() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function $l(n = "md") {
  return n === "sm" ? En({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : En({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const Ll = fn(null);
function qm() {
  const n = dn(Ll);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Vm({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = ee(null), [s, l] = ee(!1), a = N(null), u = tt(), c = Y(16, 20, u), d = Y(12, 14, u), f = $l(), p = N(i);
  p.current = i;
  const m = oe(() => {
    const M = p.current;
    M && (M.kind === "confirm" ? M.resolve(!1) : M.kind === "prompt" ? M.resolve(null) : M.resolve());
  }, []), g = oe((M) => {
    if (M.suppressKey) {
      const S = localStorage.getItem(M.suppressKey);
      if (S && Date.now() < parseInt(S, 10))
        return Promise.resolve(!0);
    }
    return new Promise((S) => {
      m(), l(!1), o({ kind: "confirm", options: M, resolve: S });
    });
  }, [m]), v = oe((M) => new Promise((S) => {
    m(), o({ kind: "prompt", options: M, resolve: S });
  }), [m]), y = oe((M) => new Promise((S) => {
    m(), o({ kind: "alert", options: M, resolve: S });
  }), [m]);
  ce(() => {
    if (i) {
      const M = setTimeout(() => {
        var S;
        return (S = a.current) == null ? void 0 : S.focus();
      }, 50);
      return () => clearTimeout(M);
    }
  }, [i]);
  const x = oe(() => {
    var M, S;
    if (i) {
      if (i.kind === "confirm") {
        const D = i.options;
        D.suppressKey && s && localStorage.setItem(D.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((S = (M = a.current) == null ? void 0 : M.value) == null ? void 0 : S.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), C = i !== null;
  ce(() => {
    if (!C) return;
    const M = (S) => {
      S.key !== "Enter" || S.shiftKey || S.metaKey || S.ctrlKey || S.altKey || (S.preventDefault(), S.stopImmediatePropagation(), !an(S) && x());
    };
    return document.addEventListener("keydown", M, !0), () => document.removeEventListener("keydown", M, !0);
  }, [C, x]);
  const w = oe(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ R(Ll.Provider, { value: { confirm: g, prompt: v, alert: y }, children: [
    n,
    C && /* @__PURE__ */ h(
      Dl,
      {
        open: !0,
        onClose: w,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ R(at, { children: [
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
        children: /* @__PURE__ */ R("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ h("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ h(
            kl,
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
const Hu = 500, _u = 250, ju = 5, Xt = 88, is = 4;
function Wu(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function qu({ x: n, y: e, ms: t }) {
  const r = N(null), i = gr();
  return ce(() => {
    r.current && Wu(r.current, t);
  }, [t]), Ri(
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
        children: /* @__PURE__ */ R("svg", { ref: r, width: Xt, height: Xt, viewBox: `0 0 ${Xt} ${Xt}`, children: [
          /* @__PURE__ */ h(
            "circle",
            {
              cx: Xt / 2,
              cy: Xt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: is + 2,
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
function Ym() {
  return { "data-no-longpress": "true" };
}
function Vu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Um({
  children: n,
  showRing: e = !0,
  longPressMs: t = Hu,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = ee(null), a = mo(), u = N(null), c = N(null), d = N({ x: 0, y: 0, target: null }), f = N(!1), p = Math.min(_u, t * 0.5), m = N(i);
  m.current = i;
  const g = N(o);
  return g.current = o, ce(() => {
    if (!Ye || !a) return;
    const v = (w) => {
      if (!eo(w.pointerType) || w.button !== 0) return;
      const M = w.target;
      if (!M.closest(r) || (m.current ? !m.current(M) : Vu(M))) return;
      const S = w.clientX, D = w.clientY;
      d.current = { x: S, y: D, target: w.target }, f.current = !0, e && (c.current = setTimeout(() => l({ x: S, y: D }), p)), u.current = setTimeout(() => {
        if (!f.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const _ = d.current.target;
        if (!_) return;
        const k = g.current;
        if (k) {
          k(_, S, D);
          return;
        }
        const K = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: S,
          clientY: D,
          button: 2,
          view: window
        });
        _.dispatchEvent(K);
      }, t);
    }, y = (w) => {
      if (!f.current || u.current === null) return;
      const M = w.clientX - d.current.x, S = w.clientY - d.current.y;
      Math.sqrt(M * M + S * S) > ju && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    }, x = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null);
    }, C = (w) => {
      eo(w.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", v), a.addEventListener("pointermove", y), a.addEventListener("pointerup", x), a.addEventListener("pointercancel", x), a.addEventListener("pointerleave", C), () => {
      a.removeEventListener("pointerdown", v), a.removeEventListener("pointermove", y), a.removeEventListener("pointerup", x), a == null || a.removeEventListener("pointercancel", x), a == null || a.removeEventListener("pointerleave", C), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, p, r]), /* @__PURE__ */ R(at, { children: [
    n,
    e && s && /* @__PURE__ */ h(qu, { x: s.x, y: s.y, ms: t - p })
  ] });
}
function Jm() {
  const n = tu();
  return eu ? n === null || eo(n) : !1;
}
const Yu = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Uu = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Ju = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Gm({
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
        ...e ? Ju : n ? Uu : Yu,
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
function zl(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < ar && (i = ar, o = 0), i > cr && (i = cr, o = 11), { year: i, month: o };
}
function Un(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < ar || r.year > cr ? null : r;
}
function ss(n, e) {
  const t = zl(n.year, n.month, e);
  if (t.year < ar || t.year > cr) return null;
  const r = Math.min(n.day, yi(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Gu(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Xu(n, e, t = {}) {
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
      i = ss(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = ss(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Cn(i.year, i.month, i.day) : n;
}
const Zu = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Pl(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Zu);
}
function Qu(n, e) {
  const t = Er(n);
  return t ? Pl(t.year, t.month, t.day, e) : n;
}
function Sr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function ed(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function td(n, e, t, r = {}) {
  const i = Pl(n, e, t, r.locale);
  return r.today ? `${i}, ${ed(r.locale)}` : i;
}
const nd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], rd = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Xm({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Kt(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const q = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(q.getTime()) ? a : q;
  })(), c = Cn(a.getFullYear(), a.getMonth(), a.getDate()), [d, f] = ee(u.getFullYear()), [p, m] = ee(u.getMonth()), [g, v] = ee("days"), [y, x] = ee(null), [C, w] = ee(() => Cn(u.getFullYear(), u.getMonth(), u.getDate())), M = N(/* @__PURE__ */ new Map()), S = N(/* @__PURE__ */ new Map()), D = N(/* @__PURE__ */ new Map()), _ = N(null), k = N(null), K = N(null), P = Xe(() => new Set(n), [n]), j = (q) => {
    P.has(q) ? e(n.filter((Q) => Q !== q)) : e([...n, q]);
  }, L = (q) => {
    const Q = n.indexOf(q);
    K.current = { index: Math.max(Q, 0), removedKey: q }, j(q);
  }, F = Xe(() => {
    const q = yi(d, p), Q = new Date(d, p, 1).getDay(), He = [];
    for (let Ne = 0; Ne < Q; Ne++) He.push({ key: `pad-${Ne}`, day: 0, empty: !0 });
    for (let Ne = 1; Ne <= q; Ne++) He.push({ key: Cn(d, p, Ne), day: Ne, empty: !1 });
    return He;
  }, [d, p]), H = `${d}-${String(p + 1).padStart(2, "0")}-`, re = (q) => q.startsWith(H), te = n.find(re), O = re(C) ? C : re(c) ? c : te ?? Cn(d, p, 1), $ = (q) => {
    const Q = M.current.get(q);
    return Q ? (Q.focus(), !0) : !1;
  };
  ce(() => {
    if (g !== "days") return;
    const q = _.current;
    if (!q) return;
    const Q = M.current.get(q);
    Q && (_.current = null, Q.focus());
  }, [g, d, p, F]), ce(() => {
    if (g !== "months") return;
    const q = k.current;
    if (q == null) return;
    const Q = S.current.get(q);
    Q && (k.current = null, Q.focus());
  }, [g, d, p]), ce(() => {
    const q = K.current;
    if (!q || n.includes(q.removedKey)) return;
    K.current = null;
    const Q = n[Math.min(q.index, n.length - 1)], He = Q != null ? D.current.get(Q) : void 0;
    if (He) {
      He.focus();
      return;
    }
    if (g === "days") {
      const Ne = re(q.removedKey) ? q.removedKey : O;
      Ne !== C && w(Ne);
      const kt = M.current.get(Ne);
      kt && kt.focus();
    } else {
      const Ne = S.current.get(p);
      Ne && Ne.focus();
    }
  }, [n, g, d, p, C, O]);
  const E = (q) => f((Q) => Math.max(ar, Math.min(cr, Q + q))), ne = (q) => {
    const Q = zl(d, p, q);
    if (Q.year === d && Q.month === p) return;
    const He = Er(O), Ne = Math.min((He == null ? void 0 : He.day) ?? 1, yi(Q.year, Q.month));
    f(Q.year), m(Q.month), w(Cn(Q.year, Q.month, Ne));
  }, T = () => {
    if (y === null) return;
    const q = parseInt(y, 10);
    !isNaN(q) && q >= ar && q <= cr && f(q), x(null);
  }, V = () => {
    k.current = p, v("months");
  }, ae = (q) => {
    m(q), v("days");
    const Q = `${d}-${String(q + 1).padStart(2, "0")}-`;
    let Ne = n.find((kt) => kt.startsWith(Q)) ?? (d === a.getFullYear() && q === a.getMonth() ? c : Cn(d, q, 1));
    Er(Ne) || (Ne = Cn(d, q, 1)), w(Ne), _.current = Ne;
  }, Re = () => {
    f(a.getFullYear()), m(a.getMonth()), v("days"), w(c), _.current = c;
  }, ie = (q) => {
    const Q = Er(q);
    Q && (w(q), Q.year !== d || Q.month !== p ? (_.current = q, f(Q.year), m(Q.month)) : $(q));
  }, Ce = (q, Q) => {
    if (q.altKey || q.ctrlKey || q.metaKey || !Gu(q.key)) return;
    q.preventDefault();
    const He = Xu(Q, q.key, { shiftKey: q.shiftKey });
    He !== Q && ie(He);
  }, fe = (q) => n.some((Q) => Q.startsWith(`${d}-${String(q + 1).padStart(2, "0")}`)), de = tt(), W = Y(4, 8, de), ve = Y(16, 20, de), pe = Y(10, 11, de), $e = Y(6, 8, de), je = Y(12, 14, de), Ie = Y(6, 10, de), we = Y(12, 14, de), Be = Y(8, 12, de), Ee = Y(10, 12, de), I = Y(6, 10, de), X = Y(2, 6, de), G = Y(64, 80, de), Te = { padding: W }, ge = { width: ve, height: ve }, me = { fontSize: pe, paddingTop: $e, paddingBottom: $e }, Ue = { fontSize: je, paddingTop: Ie, paddingBottom: Ie }, nt = { fontSize: we, paddingTop: Be, paddingBottom: Be }, Oe = { fontSize: Ee, padding: `${X}px ${I}px` }, rt = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", lt = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ R("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ R("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? E(-1) : ne(-1),
          style: Te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ h(Gs, { style: ge })
        }
      ),
      g === "days" ? /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: V,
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
          onChange: (q) => x(q.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (q) => q.target.select(),
          onBlur: T,
          onKeyDown: (q) => {
            q.key === "Enter" && (q.preventDefault(), T()), q.key === "Escape" && x(null);
          },
          style: { width: G },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? E(1) : ne(1),
          style: Te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ h(di, { style: ge })
        }
      )
    ] }),
    /* @__PURE__ */ h("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: Sr(d, p) }),
    g === "months" ? /* @__PURE__ */ R("div", { children: [
      /* @__PURE__ */ h("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: rd.map((q, Q) => /* @__PURE__ */ R(
        "button",
        {
          ref: (He) => {
            He ? S.current.set(Q, He) : S.current.delete(Q);
          },
          type: "button",
          onClick: () => ae(Q),
          "aria-label": Sr(d, Q),
          "aria-current": Q === p ? "true" : void 0,
          style: nt,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${Q === p ? rt : lt}`,
          children: [
            q,
            fe(Q) && /* @__PURE__ */ h("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${Q === p ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        q
      )) }),
      /* @__PURE__ */ h("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: Re,
          style: { paddingTop: Ie, paddingBottom: Ie, fontSize: je },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ R(
      "div",
      {
        role: "group",
        "aria-label": Sr(d, p),
        className: "grid grid-cols-7 text-center",
        children: [
          nd.map((q) => /* @__PURE__ */ h("div", { "aria-hidden": "true", style: me, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: q }, q)),
          F.map((q) => q.empty ? /* @__PURE__ */ h("div", {}, q.key) : /* @__PURE__ */ h(
            "button",
            {
              ref: (Q) => {
                Q ? M.current.set(q.key, Q) : M.current.delete(q.key);
              },
              type: "button",
              onClick: () => j(q.key),
              onFocus: () => w(q.key),
              onKeyDown: (Q) => Ce(Q, q.key),
              tabIndex: q.key === O ? 0 : -1,
              "aria-pressed": P.has(q.key),
              "aria-current": q.key === c ? "date" : void 0,
              "aria-label": td(d, p, q.day, { today: q.key === c }),
              style: Ue,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${P.has(q.key) ? rt : lt}`,
              children: q.day
            },
            q.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ R("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ R("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ h("div", { className: "flex flex-wrap gap-1", children: n.map((q) => {
        const Q = /* @__PURE__ */ new Date(q + "T00:00:00"), He = Q.getFullYear() === a.getFullYear() ? Q.toLocaleString("default", { month: "short", day: "numeric" }) : Q.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ R(
          "button",
          {
            ref: (Ne) => {
              Ne ? D.current.set(q, Ne) : D.current.delete(q);
            },
            type: "button",
            onClick: () => L(q),
            "aria-label": `Remove ${He} — ${Qu(q)}`,
            style: Oe,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              He,
              /* @__PURE__ */ h("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          q
        );
      }) })
    ] })
  ] });
}
function Zm({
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
  const p = (w) => e instanceof Set ? e.has(w) : e.includes(w), m = tt(), g = Y(12, 16, m), v = Y(8, 12, m), y = Y(12, 14, m), x = Y(16, 20, m), C = r != null || i != null;
  return /* @__PURE__ */ R("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    C && /* @__PURE__ */ R("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ h("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ h("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ R(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const M = p(w.id), S = /* @__PURE__ */ h(ko, { checked: M, size: x });
            return /* @__PURE__ */ R(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(w.id),
                "aria-pressed": M,
                className: `ui-checklist-item ${M ? "ui-checklist-item-checked" : ""}`,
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
function Qm({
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
  const f = tt(), p = a ? 10 : Y(12, 16, f), m = a ? 6 : Y(8, 12, f), g = a ? 12 : Y(12, 14, f), v = a ? 14 : Y(16, 20, f), y = sr(), x = sr(), C = o ?? (r != null ? x : void 0);
  return /* @__PURE__ */ R("div", { className: d, ...c ? { "data-theme": c } : {}, children: [
    r != null && /* @__PURE__ */ h("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ h("span", { id: x, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ R(
      "div",
      {
        role: "radiogroup",
        "aria-label": C ? void 0 : i,
        "aria-labelledby": C,
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((w) => {
            const M = e === w.id;
            return /* @__PURE__ */ R(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${M ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${p}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ h(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: y,
                      value: String(w.id),
                      checked: M,
                      disabled: u,
                      onChange: () => t(w.id)
                    }
                  ),
                  /* @__PURE__ */ h("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: M && /* @__PURE__ */ h("span", { className: "ui-radio-dot" }) }),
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
const eg = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Kr(), { refs: l, floatingStyles: a } = wc({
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
      Zs(o),
      Qs({ padding: 8 }),
      el({ padding: 8 }),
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
    whileElementsMounted: kc
  });
  return Ze(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ R(at, { children: [
    !t && /* @__PURE__ */ h("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Ri(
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
}, id = 100;
let er = null;
function od(n) {
  er && er !== n && er(), er = n;
}
function ls(n) {
  er === n && (er = null);
}
function sd(n, e) {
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
  const t = Kt(), r = tt(), i = Y(10, 12, r), o = Y(6, 6, r), s = Y(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = gr(), u = Kr(), c = sr(), [d, f] = ee(!1), [p, m] = ee({ x: 0, y: 0 }), [g, v] = ee(!1), y = N(null), x = N(null), C = N(null), w = N(!1), M = N(!1);
  ce(() => {
    v(!0);
  }, []);
  const S = () => {
    if (!y.current) return;
    const re = y.current.getBoundingClientRect();
    m({ x: re.left + re.width / 2, y: re.top });
  }, D = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, _ = N(null);
  _.current || (_.current = () => {
    D(), w.current = !1, M.current = !1, f(!1), ls(_.current);
  });
  const k = _.current, K = () => {
    D(), S(), f(!0), od(k);
  }, P = () => {
    D(), C.current = setTimeout(() => {
      C.current = null, !w.current && !M.current && k();
    }, id);
  };
  ce(() => () => {
    C.current && clearTimeout(C.current), ls(k);
  }, [k]), ce(() => (d && u && (S(), u.addEventListener("scroll", S, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", S, !0)), [d]), ce(() => {
    var O;
    if (!d) return;
    const re = ((O = y.current) == null ? void 0 : O.ownerDocument) ?? document, te = ($) => {
      var ne, T;
      const E = $.target;
      E && ((ne = y.current) != null && ne.contains(E) || (T = x.current) != null && T.contains(E) || k());
    };
    return re.addEventListener("pointerdown", te, !0), () => re.removeEventListener("pointerdown", te, !0);
  }, [d, k]);
  const j = sd(e, n), L = ot.isValidElement(e) ? e.props : null, F = n && Object.keys(j).length === 0 && !(L != null && L["aria-describedby"]) ? { "aria-describedby": c } : {}, H = ot.isValidElement(e) ? ot.cloneElement(e, { ...j, ...F }) : e;
  return /* @__PURE__ */ R(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        w.current = !0, K();
      },
      onMouseLeave: () => {
        w.current = !1, M.current = !1, P();
      },
      onFocusCapture: (re) => {
        re.target !== re.currentTarget && (M.current = !0, K());
      },
      onBlurCapture: (re) => {
        re.relatedTarget && re.currentTarget.contains(re.relatedTarget) || (M.current = !1, P());
      },
      onKeyDown: (re) => {
        re.key !== "Escape" || re.defaultPrevented || k();
      },
      children: [
        H,
        g && Ri(
          /* @__PURE__ */ R(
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
• `).map((re, te) => /* @__PURE__ */ h("div", { className: te > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: re }, te)),
                /* @__PURE__ */ h("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, ld = 250;
function ad(n, e, t) {
  const [r, i] = ot.useState(null), [o, s] = ot.useState(!1), l = ot.useRef(null), a = ot.useRef(t);
  a.current = t;
  const u = ot.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[a.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  ot.useLayoutEffect(() => {
    u();
  }, [t, u]), ot.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), ld), u();
    }, p = new ResizeObserver(f);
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
function Li() {
  const n = tt(), e = Ye, t = e ? Y(28, 40, n) : 28, r = e ? Y(28, 40, n) : 28, i = e ? Y(10, 14, n) : 10, o = e ? Y(10, 14, n) : 10, s = e ? Y(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const tg = Ye ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", cd = Ye ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Xr = Ye ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", ud = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", ng = Ye ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", rg = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", ig = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", dd = Ye ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", og = Ye ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Ol = Ye ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", fd = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", hd = Ye ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Zr = ({ onClick: n, disabled: e, title: t, className: r = cd, children: i }) => {
  const o = Li();
  return /* @__PURE__ */ h(Gn, { content: t, children: /* @__PURE__ */ h("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Qr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, sg = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const p = Kt(), m = a ?? uu(p), g = a === "blue" || a === "emerald" ? a : (p == null ? void 0 : p.accent) ?? "zinc", v = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, y = Li(), x = tt(), C = s && !Ye ? 24 : y.control.height, w = En({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), M = Ye ? w : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, S = (P) => i ? i(P) : n === P, D = ot.useRef(null), _ = ot.useRef([]), k = Math.max(0, e.findIndex((P) => S(P.v))), K = ad(D, _, k);
  return l === "track" ? /* @__PURE__ */ R(
    "div",
    {
      ref: D,
      role: u ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Ye ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Qr.wrap}`,
      children: [
        K.style && /* @__PURE__ */ h(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Qr.pill} ${K.motionClass}`,
            style: { ...K.style, top: 2, bottom: 2 }
          }
        ),
        e.map((P, j) => {
          const L = S(P.v), F = c && !!P.icon;
          return /* @__PURE__ */ h(
            "button",
            {
              ref: (H) => {
                _.current[j] = H;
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
              style: M,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${F ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${L ? Qr.active : Qr.idle}`,
              children: /* @__PURE__ */ h(
                Sl,
                {
                  icon: P.icon,
                  collapse: F,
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
    /* @__PURE__ */ R("div", { ref: D, ...v, className: `relative ${fd} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      K.style && /* @__PURE__ */ h(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${K.motionClass}`,
          style: { ...K.style, top: 0, bottom: 0 }
        }
      ),
      e.map((P, j) => {
        const L = S(P.v);
        return /* @__PURE__ */ R(
          "button",
          {
            ref: (F) => {
              _.current[j] = F;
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
}, lg = ({ children: n }) => /* @__PURE__ */ R("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ h("span", { className: Ye ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ h("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), pd = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", md = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", ag = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ R("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ h("span", { className: t ? pd : md, children: n }),
  e
] }), cg = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ h("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), ug = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ R("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ h(Zr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Xr, children: /* @__PURE__ */ h(lc, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ h(Zr, { onClick: () => r(1), disabled: n, title: "Move down", className: Xr, children: /* @__PURE__ */ h(ac, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ h(Zr, { onClick: e, disabled: n, title: "Duplicate", className: Xr, children: /* @__PURE__ */ h(Js, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ h("div", { className: Ol }),
    /* @__PURE__ */ h(Zr, { onClick: t, disabled: n, title: "Delete", className: `${Xr} ${ud}`, children: /* @__PURE__ */ h(ui, { className: "w-2.5 h-2.5" }) })
  ] })
);
var as = Object.defineProperty, gd = (n, e) => {
  let t = {};
  for (var r in n) as(t, r, {
    get: n[r],
    enumerable: !0
  });
  return as(t, Symbol.toStringTag, { value: "Module" }), t;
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
function Fl(n, e, t) {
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
      let s = Fl(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function Bl(n, e, t, r) {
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
      let u = Bl(s.content, l.content, t - 1, r - 1);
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
    return Fl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Bl(this, e, t, r);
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
let ft = class ro {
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
ft.none = [];
class $r extends Error {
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
    let r = jl(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new be(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new be(_l(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
    return new be(Z.fromJSON(e, t.content), r, i);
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
be.empty = new be(Z.empty, 0, 0);
function _l(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: l } = n.findIndex(t);
  if (i == e || o.isText) {
    if (l != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(_l(o.content, e - i - 1, t - i - 1)));
}
function jl(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), a = n.maybeChild(s);
  if (l == e || a.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = jl(a.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(s, a.copy(u));
}
function yd(n, e, t) {
  if (t.openStart > n.depth)
    throw new $r("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new $r("Inconsistent open depths");
  return Wl(n, e, t, 0);
}
function Wl(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = Wl(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, l = s.content;
      return Bn(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = bd(t, n);
      return Bn(o, Vl(n, s, l, e, r));
    }
  else return Bn(o, vi(n, e, r));
}
function ql(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new $r("Cannot join " + e.type.name + " onto " + n.type.name);
}
function io(n, e, t) {
  let r = n.node(t);
  return ql(r, e.node(t)), r;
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
function Vl(n, e, t, r, i) {
  let o = n.depth > i && io(n, e, i + 1), s = r.depth > i && io(t, r, i + 1), l = [];
  return Mr(null, n, i, l), o && s && e.index(i) == t.index(i) ? (ql(o, s), Fn(Bn(o, Vl(n, e, t, r, i + 1)), l)) : (o && Fn(Bn(o, vi(n, e, i + 1)), l), Mr(e, t, i, l), s && Fn(Bn(s, vi(t, r, i + 1)), l)), Mr(r, null, i, l), new Z(l);
}
function vi(n, e, t) {
  let r = [];
  if (Mr(null, n, t, r), n.depth > t) {
    let i = io(n, e, t + 1);
    Fn(Bn(i, vi(n, e, t + 1)), r);
  }
  return Mr(e, null, t, r), new Z(r);
}
function bd(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(Z.from(i));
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
      return ft.none;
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
    let r = cs.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      cs.set(e, r = new vd());
    let i = r.elts[r.i] = Lr.resolve(e, t);
    return r.i = (r.i + 1) % xd, i;
  }
}
class vd {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const xd = 12, cs = /* @__PURE__ */ new WeakMap();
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
const wd = /* @__PURE__ */ Object.create(null);
let rr = class oo {
  /**
  @internal
  */
  constructor(e, t, r, i = ft.none) {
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
    return this.type == e && bi(this.attrs, t || e.defaultAttrs || wd) && ft.sameSet(this.marks, r || ft.none);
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
    return yd(this.resolve(e), this.resolve(t), r);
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
    let e = ft.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      us(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!ft.sameSet(e, this.marks))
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
    let r = new kd(e, t);
    if (r.next == null)
      return Hn.empty;
    let i = Ul(r);
    r.next && r.err("Unexpected trailing text");
    let o = Rd(Md(i));
    return Ad(o, r), o;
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
Hn.empty = new Hn(!0);
class kd {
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
    e.push(Sd(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Sd(n) {
  let e = [];
  do
    e.push(Cd(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Cd(n) {
  let e = Ed(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Nd(n, e);
    else
      break;
  return e;
}
function ds(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Nd(n, e) {
  let t = ds(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = ds(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Td(n, e) {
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
function Ed(n) {
  if (n.eat("(")) {
    let e = Ul(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Td(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Md(n) {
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
function Jl(n, e) {
  return e - n;
}
function fs(n, e) {
  let t = [];
  return r(e), t.sort(Jl);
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
function Rd(n) {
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
    let o = e[r.join(",")] = new Hn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(Jl);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function Ad(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: u } = i.next[l];
      s.push(a.name), o && !(a.isText || a.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Gl(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Xl(n, e) {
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
      t[r] = new Dd(n, r, e[r]);
  return t;
}
class ki {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Zl(e, r.attrs), this.defaultAttrs = Gl(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Xl(this.attrs, e);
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
    return new rr(this, this.computeAttrs(e), Z.from(t), ft.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = Z.from(t), this.checkContent(t), new rr(this, this.computeAttrs(e), t, ft.setFrom(r));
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
    return o ? new rr(this, e, t.append(o), ft.setFrom(r)) : null;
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
    return t ? t.length ? t : ft.none : e;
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
function Id(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class Dd {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Id(e, t, r.validate) : r.validate;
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
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = Zl(e, i.attrs), this.excluded = null;
    let o = Gl(this.attrs);
    this.instance = o ? new ft(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new ft(this, Xl(this.attrs, e));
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
class $d {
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
      if (o.contentMatch = r[s] || (r[s] = Hn.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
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
    this.nodeFromJSON = (i) => rr.fromJSON(this, i), this.markFromJSON = (i) => ft.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    return new wi(r, r.defaultAttrs, e, ft.setFrom(t));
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
function Ld(n) {
  return n.tag != null;
}
function zd(n) {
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
      if (Ld(i))
        this.tags.push(i);
      else if (zd(i)) {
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
    return r.addAll(e, ft.none, t.from, t.to), r.finish();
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
    return r.addAll(e, ft.none, t.from, t.to), be.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (Fd(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
const Ql = {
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
}, Pd = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, ea = { ol: !0, ul: !0 }, zr = 1, so = 2, Rr = 4;
function ps(n, e, t) {
  return e != null ? (e ? zr : 0) | (e === "full" ? so : 0) : n && n.whitespace == "pre" ? zr | so : t & ~Rr;
}
class ti {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = ft.none, this.match = o || (s & Rr ? null : e.contentMatch);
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
    if (!(this.options & zr)) {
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Ql.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ms {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = ps(null, t.preserveWhitespace, 0) | (r ? Rr : 0);
    i ? o = new ti(i.type, i.attrs, ft.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new ti(null, null, ft.none, !0, null, s) : o = new ti(e.schema.topNodeType, null, ft.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    ea.hasOwnProperty(s) && this.parser.normalizeLists && Od(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Pd.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (Ql.hasOwnProperty(s))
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
      let s = ft.none;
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
    s.options & Rr && s.content.length == 0 && (l |= Rr);
    let a = ft.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : ys(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new ti(e, t, a, i, null, l)), this.open++, r;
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
function Od(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && ea.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Fd(n, e) {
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
const ta = 65535, na = Math.pow(2, 16);
function Bd(n, e) {
  return n + e * na;
}
function bs(n) {
  return n & ta;
}
function Kd(n) {
  return (n - (n & ta)) / na;
}
const ra = 1, ia = 2, li = 4, oa = 8;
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
    return (this.delInfo & oa) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (ra | li)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (ia | li)) > 0;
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
    let t = 0, r = bs(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + Kd(e);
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
        let m = e == (t < 0 ? a : d) ? null : Bd(l / 3, e - a), g = e == a ? ia : e == d ? ra : li;
        return (t < 0 ? e != a : e != d) && (g |= oa), new lo(p, g, m);
      }
      i += c - u;
    }
    return r ? e + i : new lo(e + i, 0, null);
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
function Do(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Do(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return Z.fromArray(r);
}
class Nn extends Pt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new be(Do(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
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
    let t = e.slice(this.from, this.to), r = new be(Do(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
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
    return Tt.fromReplace(e, this.pos, this.pos + 1, new be(Z.from(r), 0, t.isLeaf ? 0 : 1));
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
    return new _n(this.pos, this.mark);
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
class _n extends Pt {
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
    return Tt.fromReplace(e, this.pos, this.pos + 1, new be(Z.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Tn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new _n(t.pos, this.mark);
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
    return new _n(t.pos, e.markFromJSON(t.mark));
  }
}
Pt.jsonID("removeNodeMark", _n);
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
class At extends Pt {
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
    return new At(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new At(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new At(t.from, t.to, t.gapFrom, t.gapTo, be.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Pt.jsonID("replaceAround", At);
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
function Hd(n, e, t, r) {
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
function _d(n, e, t, r) {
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
function $o(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new Nt(l, c, be.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        t.allowsMarkType(u.marks[f].type) || n.step(new sn(l, c, u.marks[f]));
      if (i && u.isText && t.whitespace != "pre") {
        let f, p = /\r?\n|\r/g, m;
        for (; f = p.exec(u.text); )
          m || (m = new be(Z.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new Nt(l + f.index, l + f.index + f[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(Z.empty, !0);
    n.replace(l, l, new be(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function jd(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function br(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !jd(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function Wd(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = Z.empty, d = 0;
  for (let m = o, g = !1; m > t; m--)
    g || r.index(m) > 0 ? (g = !0, c = Z.from(r.node(m).copy(c)), d++) : a--;
  let f = Z.empty, p = 0;
  for (let m = o, g = !1; m > t; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = Z.from(i.node(m).copy(f)), p++) : u++;
  n.step(new At(a, u, s, l, new be(c.append(f), d, p), c.size - d, !0));
}
function sa(n, e, t = null, r = n) {
  let i = qd(n, e), o = i && Vd(r, e);
  return o ? i.map(vs).concat({ type: e, attrs: t }).concat(o.map(vs)) : null;
}
function vs(n) {
  return { type: n, attrs: null };
}
function qd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Vd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function Yd(n, e, t) {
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
  n.step(new At(i, o, i, o, new be(r, 0, 0), t.length, !0));
}
function Ud(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && Jd(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let p = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        p && !m ? u = !1 : !p && m && (u = !0);
      }
      u === !1 && aa(n, s, l, o), $o(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), f = c.map(l + s.nodeSize, 1);
      return n.step(new At(d, f, d + 1, f - 1, new be(Z.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && la(n, s, l, o), !1;
    }
  });
}
function la(n, e, t, r) {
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
function aa(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Jd(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Gd(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new At(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new be(Z.from(s), 0, 0), 1, !0));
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
function Xd(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = Z.empty, s = Z.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = Z.from(i.node(l).copy(o));
    let c = r && r[u];
    s = Z.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new Nt(e, e, new be(o.append(s), t, t), !0));
}
function Wn(n, e) {
  let t = n.resolve(e), r = t.index();
  return ca(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Zd(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function ca(n, e) {
  return !!(n && e && !n.isLeaf && Zd(n, e));
}
function Pi(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && ca(o, s) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Qd(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let c = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    c && !d ? r = !1 : !c && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let c = n.doc.resolve(e + t);
    aa(n, c.node(), c.before(), l);
  }
  s.inlineContent && $o(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new Nt(u, a.map(e + t, -1), be.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    la(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function ef(n, e, t) {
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
function Oi(n, e, t = e, r = be.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return ua(i, o, r) ? new Nt(e, t, r) : new tf(i, o, r).fit();
}
function ua(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class tf {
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
    let a = new be(o, s, l);
    return e > -1 ? new At(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new Nt(r.pos, i.pos, a) : null;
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
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Vi(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new be(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Vi(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new be(Nr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new be(Nr(e, t, 1), t, r);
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
      u++, (u > 1 || a == 0 || g.content.size) && (d = v, c.push(da(g.mark(f.allowedMarks(g.marks)), u == 1 ? a : 0, u == l.childCount ? p : -1)));
    }
    let m = u == l.childCount;
    m || (p = -1), this.placed = Tr(this.placed, t, Z.from(c)), this.frontier[t].match = d, m && p < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = l; g < p; g++) {
      let y = v.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), v = y.content;
    }
    this.unplaced = m ? e == 0 ? be.empty : new be(Nr(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new be(Nr(s.content, e, u), s.openStart, s.openEnd);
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
    i.match = i.match.matchType(e), this.placed = Tr(this.placed, this.depth, Z.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(Z.empty, !0);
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
function da(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, da(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(Z.empty, !0)))), n.copy(r);
}
function Yi(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !nf(t, o.content, s) ? l : null;
}
function nf(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function rf(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function of(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (ua(i, o, r))
    return n.step(new Nt(e, t, r));
  let s = ha(i, o);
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
    let p = u[f], m = rf(p.type);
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
          return n.replace(i.before(v), y ? o.after(v) : t, new be(fa(r.content, 0, r.openStart, p), p, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let p = s[f];
    p < 0 || (e = i.before(p), t = o.after(p));
  }
}
function fa(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(fa(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(Z.empty, !0));
  }
  return n;
}
function sf(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = ef(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new be(Z.from(r), 0, 0));
}
function lf(n, e, t) {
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
  let o = ha(r, i);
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
function ha(n, e) {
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
    return Tt.fromReplace(e, this.pos, this.pos + 1, new be(Z.from(i), 0, t.isLeaf ? 0 : 1));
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
class af {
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
  replace(e, t = e, r = be.empty) {
    let i = Oi(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new be(Z.from(r), 0, 0));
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
    return of(this, e, t, r), this;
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
    return sf(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return lf(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Wd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Qd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Yd(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Ud(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Gd(this, e, t, r, i), this;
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
    if (t instanceof ft)
      t.isInSet(r.marks) && this.step(new _n(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new _n(e, o)), i = o.removeFromSet(i);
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
    return Xd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return Hd(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return _d(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return $o(this, e, t, r), this;
  }
}
const Ui = /* @__PURE__ */ Object.create(null);
class yt {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new cf(e.min(t), e.max(t))];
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
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? be.empty : t), l == 0 && ks(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
yt.prototype.visible = !0;
class cf {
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
class jt extends yt {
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
      return yt.near(r);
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
      let o = yt.findFrom(t, r, !0) || yt.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return yt.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (yt.findFrom(e, -r, !0) || yt.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new jt(e, t);
  }
}
yt.jsonID("text", jt);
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
class ht extends yt {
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
    return r ? yt.near(o) : new ht(o);
  }
  content() {
    return new be(Z.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ht && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Lo(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new ht(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new ht(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
ht.prototype.visible = !1;
yt.jsonID("node", ht);
class Lo {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Fi(r, r) : new Lo(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && ht.isSelectable(r) ? new ht(t) : yt.near(t);
  }
}
class ln extends yt {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = be.empty) {
    if (t == be.empty) {
      e.delete(0, e.doc.content.size);
      let r = yt.atStart(e.doc);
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
    return uf;
  }
}
yt.jsonID("all", ln);
const uf = {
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
      if (!o && ht.isSelectable(l))
        return ht.create(n, t - (i < 0 ? l.nodeSize : 0));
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
  if (!(i instanceof Nt || i instanceof At))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, a, u, c) => {
    s == null && (s = c);
  }), n.setSelection(yt.near(n.doc.resolve(s), t));
}
function Ss(n, e) {
  return !e || !n ? n : n.bind(e);
}
class ni {
  constructor(e, t, r) {
    this.name = e, this.init = Ss(t.init, r), this.apply = Ss(t.apply, r);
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
    return n.selection || yt.atStart(e.doc);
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
const pa = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function ma(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const ga = (n, e, t) => {
  let r = ma(n, t);
  if (!r)
    return !1;
  let i = zo(r);
  if (!i) {
    let s = r.blockRange(), l = s && br(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Na(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "end") || ht.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = Oi(n.doc, r.before(s), r.after(s), be.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(dr(o, "end") ? yt.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : ht.create(a.doc, i.pos - o.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, df = (n, e, t) => {
  let r = ma(n, t);
  if (!r)
    return !1;
  let i = zo(r);
  return i ? ya(n, i, e) : !1;
}, ff = (n, e, t) => {
  let r = va(n, t);
  if (!r)
    return !1;
  let i = Po(r);
  return i ? ya(n, i, e) : !1;
};
function ya(n, e, t) {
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
  let u = Oi(n.doc, o, a, be.empty);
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
const ba = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = zo(r);
  }
  let s = o && o.nodeBefore;
  return !s || !ht.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ht.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function zo(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function va(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const xa = (n, e, t) => {
  let r = va(n, t);
  if (!r)
    return !1;
  let i = Po(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Na(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (dr(o, "start") || ht.isSelectable(o))) {
    let s = Oi(n.doc, r.before(), r.after(), be.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(dr(o, "start") ? yt.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : ht.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, wa = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = Po(r);
  }
  let s = o && o.nodeAfter;
  return !s || !ht.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ht.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function Po(n) {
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
const hf = (n, e) => {
  let t = n.selection, r = t instanceof ht, i;
  if (r) {
    if (t.node.isTextblock || !Wn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Pi(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(ht.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, pf = (n, e) => {
  let t = n.selection, r;
  if (t instanceof ht) {
    if (t.node.isTextblock || !Wn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Pi(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, mf = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && br(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, ka = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Oo(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const gf = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = Oo(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(yt.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, Sa = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof ln || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = Oo(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(jt.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, Ca = (n, e) => {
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
function yf(n) {
  return (e, t) => {
    if (e.selection instanceof ht && e.selection.node.isBlock) {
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
        u = i.end(p) == i.pos + (i.depth - p), c = i.start(p) == i.pos - (i.depth - p), a = Oo(i.node(p - 1).contentMatchAt(i.indexAfter(p - 1))), s.unshift(u && a ? { type: a } : null), l = p;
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
const bf = yf(), vf = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(ht.create(n.doc, i))), !0);
};
function xf(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Wn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Na(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && xf(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let p = e.pos + o.nodeSize, m = Z.empty;
      for (let y = s.length - 1; y >= 0; y--)
        m = Z.from(s[y].create(null, m));
      m = Z.from(i.copy(m));
      let g = n.tr.step(new At(e.pos - 1, p, e.pos, p, new be(m, 1, 0), s.length, !0)), v = g.doc.resolve(p + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && Wn(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : yt.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), f = d && br(d);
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
        let y = Z.empty;
        for (let C = m.length - 1; C >= 0; C--)
          y = Z.from(m[C].copy(y));
        let x = n.tr.step(new At(e.pos - m.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new be(y, m.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Ta(n) {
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
const wf = Ta(-1), kf = Ta(1);
function Sf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && sa(s, n, e);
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
function Fo(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Fo(pa, ga, ba);
Fo(pa, xa, wa);
Fo(ka, Sa, Ca, bf);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Cf(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return Nf(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function Nf(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new xi(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new xi(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = sa(o, t, r, e);
  return l ? (n && Tf(n, e, l, i, t), !0) : !1;
}
function Tf(n, e, t, r, i) {
  let o = Z.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = Z.from(t[c].type.create(t[c].attrs, o));
  n.step(new At(e.start - (r ? 2 : 0), e.end, e.start, e.end, new be(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, f = !0; c < d; c++, f = !1)
    !f && yn(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function Ef(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? Mf(e, t, n, o) : Rf(e, t, o) : !0 : !1;
  };
}
function Mf(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new At(o - 1, s, o, s, new be(Z.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new xi(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = br(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Wn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function Rf(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let p = t.end, m = t.endIndex - 1, g = t.startIndex; m > g; m--)
    p -= i.child(m).nodeSize, r.delete(p - 1, p + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? Z.empty : Z.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new At(d - (l ? 1 : 0), f + (a ? 1 : 0), d + 1, f - 1, new be((l ? Z.empty : Z.from(i.copy(Z.empty))).append(a ? Z.empty : Z.from(i.copy(Z.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Af(n) {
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
      let u = a.lastChild && a.lastChild.type == l.type, c = Z.from(u ? n.create() : null), d = new be(Z.from(n.create(null, Z.from(l.type.create(null, c)))), u ? 3 : 1, 0), f = o.start, p = o.end;
      t(e.tr.step(new At(f - (u ? 3 : 1), p, f, p, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Ea(n) {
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
var If = class Ma {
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
    const e = Ma.createFakeChain();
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
      state: Ea({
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
const Df = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), $f = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Lf = () => ({ state: n, tr: e, dispatch: t }) => {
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
}, zf = (n) => (e) => n(e), Pf = () => ({ state: n, dispatch: e }) => Sa(n, e), Of = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Qt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Ff = () => ({ tr: n, dispatch: e }) => {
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
const Bf = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = zt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Kf = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, Hf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Ns = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Hf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, _f = (n, e, t) => ({
  from: Ns(n, t, "left"),
  to: Ns(e, t, "right")
}), jf = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = _f(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(Qt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Wf = () => ({ commands: n }) => n.keyboardShortcut("Enter"), qf = () => ({ state: n, dispatch: e }) => gf(n, e);
function Vf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Ci(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Vf(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ra(n, e, t = {}) {
  return n.find((r) => r.type === e && Ci(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Ts(n, e, t = {}) {
  return !!Ra(n, e, t);
}
function Aa(n, e, t) {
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
const Yf = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = In(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = Aa(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const f = Qt.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Uf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Ia(n) {
  return n instanceof Qt;
}
function On(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Jf(n, e = null) {
  if (!e) return null;
  const t = tr.atStart(n), r = tr.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Qt.create(n, On(0, i, o), On(n.content.size, i, o)) : Qt.create(n, On(e, i, o), On(e, i, o));
}
function Es() {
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
function Gf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Xf = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Ni() || Es()) && r.dom.focus(), Gf() && !Ni() && !Es() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !Ia(t.state.selection))
    return s(), !0;
  const l = Jf(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Zf = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Qf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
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
function ri(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Da(t);
}
function $a(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function fr(n, e, t) {
  if ($a(n)) return n;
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
      const a = new $d({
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
function La(n) {
  return !("type" in n);
}
function za(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof Nt || i instanceof At)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((l, a, u, c) => {
    s === 0 && (s = c);
  }), n.setSelection(tr.near(n.doc.resolve(s), t));
}
const eh = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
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
    const m = La(l) ? l.content : [l];
    if (m.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, p = p ? v.isBlock : !1;
    }), c === d && p) {
      const { parent: v } = r.doc.resolve(c);
      v.isTextblock && !v.type.spec.code && !v.childCount && (c -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : $a(e) ? g = m.map((v) => {
        var y;
        return (y = v.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, c, d);
    else {
      g = Z.from(m);
      const v = r.doc.resolve(c), y = v.node(), x = v.parentOffset === 0, C = y.isText || y.isTextblock, w = y.content.size > 0;
      x && C && w && p && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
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
function Pa(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const th = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = Pa(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([p]) => c.includes(p))) : {};
  let f;
  if (s) {
    const p = fr(s, r.schema);
    f = u.createAndFill(d, p);
  } else f = u.createAndFill(d);
  return f ? (t && (e.insert(a.pos, f), l && za(e, e.steps.length - 1, -1)), !0) : !1;
}, nh = () => ({ state: n, dispatch: e }) => hf(n, e), rh = () => ({ state: n, dispatch: e }) => pf(n, e), ih = () => ({ state: n, dispatch: e }) => ga(n, e), oh = () => ({ state: n, dispatch: e }) => xa(n, e), sh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Pi(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, lh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Pi(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, ah = () => ({ state: n, dispatch: e }) => df(n, e), ch = () => ({ state: n, dispatch: e }) => ff(n, e);
function Oa() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function uh(n) {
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
      Ni() || Oa() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const dh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = uh(n).split(/-(?!$)/), s = o.find((u) => ![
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
function Bo(n, e, t = {}) {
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
const fh = (n, e = {}) => ({ state: t, dispatch: r }) => Bo(t, zt(n, t.schema), e) ? mf(t, r) : !1, hh = () => ({ state: n, dispatch: e }) => Ca(n, e), ph = (n) => ({ state: e, dispatch: t }) => {
  const r = zt(n, e.schema);
  return Ef(r)(e, t);
}, mh = () => ({ state: n, dispatch: e }) => ka(n, e);
function Fa(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Ms(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const gh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Fa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = zt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, Ms(c.attrs, e))), s && c.marks.length && c.marks.forEach((f) => {
        s === f.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(Ms(f.attrs, e))));
      });
    });
  }), a;
}, yh = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), bh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Rc(n.doc);
    n.setSelection(t);
  }
  return !0;
}, vh = () => ({ state: n, dispatch: e }) => ba(n, e), xh = () => ({ state: n, dispatch: e }) => wa(n, e), wh = () => ({ state: n, dispatch: e }) => vf(n, e), kh = () => ({ state: n, dispatch: e }) => kf(n, e), Sh = () => ({ state: n, dispatch: e }) => wf(n, e);
function Ch(n, e, t = {}, r = {}) {
  return fr(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Nh = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = Ch(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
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
function Th(n, e) {
  const t = In(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function Eh(n, e) {
  const t = new af(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function Mh(n, e) {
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
function Ko(n) {
  return (e) => Mh(e.$from, n);
}
function Or(n, e, t) {
  return n.config[e] === void 0 && n.parent ? Or(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? Or(n.parent, e, t) : null
  }) : n.config[e];
}
function Rh(n) {
  return typeof n == "function";
}
function co(n, e = void 0, ...t) {
  return Rh(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Ba(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function Ah(n, e, t) {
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
function Ih(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Dh(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function $h(n) {
  const e = Dh(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function Lh(n) {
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
  }), $h(r);
}
function ai(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function zh(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? In(e, n.schema) : null;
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
  const { nodeExtensions: t } = Ba(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = co(Or(r, "group", {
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
function Ph(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Ia(r) && (i = r.$cursor), i) {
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
const Oh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = In(n, r.schema);
  if (i)
    if (s) {
      const u = Th(r, a);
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
  return Ph(r, t, a);
}, Fh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Bh = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = zt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => Cs(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => Cs(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Kh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = On(n, 0, r.content.size), o = lr.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, Hh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, _h = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Qt.atStart(r).from, l = Qt.atEnd(r).to, a = On(i, s, l), u = On(o, s, l), c = Qt.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, jh = (n) => ({ state: e, dispatch: t }) => {
  const r = zt(n, e.schema);
  return Af(r)(e, t);
};
function Rs(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const Wh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = ai(u, l.node().type.name, l.node().attrs);
  if (o instanceof lr && o.node.isBlock)
    return !l.parentOffset || !yn(s, l.pos) ? !1 : (r && (n && Rs(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, f = l.depth === 0 ? void 0 : Pa(l.node(-1).contentMatchAt(l.indexAfter(-1)));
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
    n && Rs(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, qh = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = zt(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let y = Z.empty;
      const x = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let _ = l.depth - x; _ >= l.depth - 3; _ -= 1) y = Z.from(l.node(_).copy(y));
      const C = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, w = {
        ...ai(d, l.node().type.name, l.node().attrs),
        ...e
      }, M = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(w)) || void 0;
      y = y.append(Z.from(s.createAndFill(null, M) || void 0));
      const S = l.before(l.depth - (x - 1));
      t.replace(S, l.after(-C), new be(y, 4 - x, 0));
      let D = -1;
      t.doc.nodesBetween(S, t.doc.content.size, (_, k) => {
        if (D > -1) return !1;
        _.isTextblock && _.content.size === 0 && (D = k + 1);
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
    const M = w.filter((S) => C.includes(S.type.name));
    t.ensureMarks(M);
  }
  return !0;
};
function As(n) {
  return !n || n === "1" ? null : n;
}
function Ha(n, e) {
  return As(n) === As(e);
}
const Gi = (n, e) => {
  const t = Ko((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, t.pos)) || !Ha(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, Xi = (n, e) => {
  const t = Ko((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Wn(n.doc, r)) || !Ha(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Vh(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Qt.between(r, i);
}
const Yh = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, p = zt(n, s.schema), m = zt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: y, $to: x } = g, C = y.blockRange(x), w = v || g.$to.parentOffset && g.$from.marks();
  if (!C) return !1;
  const M = Ko((L) => Ji(L.type.name, d))(g), S = g.from === 0 && g.to === s.doc.content.size, D = s.doc.content.content, _ = D.length === 1 ? D[0] : null, k = S && _ && Ji(_.type.name, d) ? {
    node: _,
    pos: 0
  } : null, K = M ?? k, P = !!M && C.depth >= 1 && C.depth - M.depth <= 1, j = !!k;
  if ((P || j) && K) {
    if (K.node.type === p)
      return S && j ? a().command(({ tr: L, dispatch: F }) => {
        const H = Vh(L);
        return H ? (L.setSelection(H), F && F(L), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (Ji(K.node.type.name, d) && p.validContent(K.node.content)) return a().command(() => (o.setNodeMarkup(K.pos, p), !0)).command(() => Gi(o, p)).command(() => Xi(o, p)).run();
  }
  return !t || !w || !l ? a().command(() => c().wrapInList(p, r) ? !0 : u.clearNodes()).wrapInList(p, r).command(() => Gi(o, p)).command(() => Xi(o, p)).run() : a().command(() => {
    const L = c().wrapInList(p, r), F = w.filter((H) => f.includes(H.type.name));
    return o.ensureMarks(F), L ? !0 : u.clearNodes();
  }).wrapInList(p, r).command(() => Gi(o, p)).command(() => Xi(o, p)).run();
}, Uh = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = In(n, r.schema);
  return zh(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Jh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = zt(n, r.schema), s = zt(e, r.schema), l = Bo(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, Gh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = zt(n, t.schema);
  return Bo(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Xh = () => ({ state: n, dispatch: e }) => {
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
}, Zh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, Qh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = In(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: f, to: p } = s;
    const m = Aa(a, l, (d = a.marks().find((g) => g.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, p = m.to), t.removeMark(f, p, l);
  } else c.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, ep = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, tp = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Fa(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = zt(n, r.schema)), l === "mark" && (s = In(n, r.schema));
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
}, np = new cn("__tiptap_decorations__"), rp = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(np, {
  type: "force",
  name: n
}), !0), ip = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = zt(n, t.schema);
  return Sf(i, e)(t, r);
}, op = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = zt(n, t.schema);
  return Cf(i, e)(t, r);
};
var sp = /* @__PURE__ */ gd({
  blur: () => Df,
  clearContent: () => $f,
  clearNodes: () => Lf,
  command: () => zf,
  createParagraphNear: () => Pf,
  cut: () => Of,
  deleteCurrentNode: () => Ff,
  deleteNode: () => Bf,
  deleteRange: () => Kf,
  deleteSelection: () => jf,
  enter: () => Wf,
  exitCode: () => qf,
  extendMarkRange: () => Yf,
  first: () => Uf,
  focus: () => Xf,
  forEach: () => Zf,
  insertContent: () => Qf,
  insertContentAt: () => eh,
  insertDefaultBlock: () => th,
  joinBackward: () => ih,
  joinDown: () => rh,
  joinForward: () => oh,
  joinItemBackward: () => sh,
  joinItemForward: () => lh,
  joinTextblockBackward: () => ah,
  joinTextblockForward: () => ch,
  joinUp: () => nh,
  keyboardShortcut: () => dh,
  lift: () => fh,
  liftEmptyBlock: () => hh,
  liftListItem: () => ph,
  newlineInCode: () => mh,
  resetAttributes: () => gh,
  scrollIntoView: () => yh,
  selectAll: () => bh,
  selectNodeBackward: () => vh,
  selectNodeForward: () => xh,
  selectParentNode: () => wh,
  selectTextblockEnd: () => kh,
  selectTextblockStart: () => Sh,
  setContent: () => Nh,
  setMark: () => Oh,
  setMeta: () => Fh,
  setNode: () => Bh,
  setNodeSelection: () => Kh,
  setTextDirection: () => Hh,
  setTextSelection: () => _h,
  sinkListItem: () => jh,
  splitBlock: () => Wh,
  splitListItem: () => qh,
  toggleList: () => Yh,
  toggleMark: () => Uh,
  toggleNode: () => Jh,
  toggleWrap: () => Gh,
  undoInputRule: () => Xh,
  unsetAllMarks: () => Zh,
  unsetMark: () => Qh,
  unsetTextDirection: () => ep,
  updateAttributes: () => tp,
  updateDecorations: () => rp,
  wrapIn: () => ip,
  wrapInList: () => op
});
typeof process < "u" && process.env.NODE_ENV;
function lp(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function ii(n) {
  return lp(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function _a(n, e) {
  const t = { ...n };
  return ii(n) && ii(e) && Object.keys(e).forEach((r) => {
    ii(e[r]) && ii(n[r]) ? t[r] = _a(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var ja = class {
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
      addOptions: () => _a(this.options, n)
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
}, ap = class Wa extends ja {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Wa(t);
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
}, nn = class qa extends ja {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new qa(t);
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
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = Ih(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => Ah(r, {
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
    return { ...sp };
  }
});
nn.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = Eh(n.before, [n, ...e]);
      Lh(a).forEach((c) => {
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
const cp = new cn("focusEvents");
nn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new vn({
      key: cp,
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
    return Ni() || Oa() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new vn({
      key: new cn("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((p) => p.getMeta("composition"))) return;
        const r = n.some((p) => p.docChanged) && !e.doc.eq(t.doc), i = n.some((p) => p.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = tr.atStart(e.doc).from, u = tr.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !Ka(t.doc)) return;
        const c = t.tr, d = Ea({
          state: t,
          transaction: c
        }), { commands: f } = new If({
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
    const { nodeExtensions: n } = Ba(this.extensions);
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
const up = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), dp = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), fp = /^(https?:\/\/|mailto:)/i;
function hp(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    dp.has(i) && o && e.push(`${i}: ${o}`);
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
  if (!up.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!fp.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = hp(o || "");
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
function Va(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function pp(n) {
  const e = Va(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(uo(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function dg(n) {
  const e = Va(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function fg(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function mp(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Is(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const gp = { text: "#52525b" }, yp = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", l = t.options, a = ((f = l.resolve) == null ? void 0 : f.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? gp, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ h(
    Tc,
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
}, bp = Kc.extend({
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
    return Nc(yp);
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
    return ["span", Cc({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), vp = 240, xp = 280, wp = ({ props: n, onApi: e }) => {
  const t = $i(), r = N(e);
  r.current = e, ce(() => {
    r.current(t);
  }, [t]);
  const i = N(null);
  ce(() => {
    var s;
    t.pointerDriven || bn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), ce(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = Hr();
  return /* @__PURE__ */ h(_r.Provider, { value: t, children: /* @__PURE__ */ h(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: xp, maxHeight: vp },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ h("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ h(
        kp,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, kp = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = Rl({
    label: () => n.label,
    activate: t
  }), s = tt(), l = { padding: `${Y(8, 12, s)}px ${Y(12, 16, s)}px`, fontSize: Y(12, 14, s) };
  return /* @__PURE__ */ R(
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
}, Ds = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ h(wp, { props: r, onApi: (i) => {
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
      const o = Hc(i);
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
}, Sp = ap.create({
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
}), ci = new cn("retainedSelectionHighlight"), Cp = nn.create({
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
              decorations: s ? Yr.empty : Yr.create(n.doc, [Ac.inline(i, o, { class: "rt-retained-selection" })])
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
}), hg = {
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
function Np(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Ya(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const Tp = ot.forwardRef(({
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
  const M = N(f);
  M.current = f;
  const S = N(null), D = N(null), _ = N(e);
  _.current = e;
  const k = N(r);
  k.current = r;
  const K = N(l);
  K.current = l;
  const P = N(null), j = ($) => {
    var W;
    const E = $.getAttributes("textStyle"), ne = $.getAttributes("reportTextStyle"), { from: T, to: V, empty: ae } = $.state.selection;
    let Re = !1, ie = !1, Ce = !1;
    if (!ae) {
      const ve = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set(), $e = /* @__PURE__ */ new Set();
      $.state.doc.nodesBetween(T, V, (je) => {
        if (!je.isText) return;
        const Ie = je.marks.find((Be) => Be.type.name === "textStyle");
        ve.add((Ie == null ? void 0 : Ie.attrs.fontFamily) || ""), pe.add((Ie == null ? void 0 : Ie.attrs.fontSize) || "");
        const we = je.marks.find((Be) => Be.type.name === "reportTextStyle");
        $e.add((we == null ? void 0 : we.attrs.styleId) || "");
      }), Re = ve.size > 1, ie = pe.size > 1, Ce = $e.size > 1;
    }
    const fe = {
      bold: $.isActive("bold"),
      italic: $.isActive("italic"),
      underline: $.isActive("underline"),
      strike: $.isActive("strike"),
      link: $.isActive("link"),
      color: E.color || "",
      fontFamily: E.fontFamily || "",
      fontSize: E.fontSize || "",
      textStyle: ne.styleId || "",
      hasSelection: !ae,
      fontFamilyMixed: Re,
      fontSizeMixed: ie,
      textStyleMixed: Ce
    }, de = P.current;
    de && de.bold === fe.bold && de.italic === fe.italic && de.underline === fe.underline && de.strike === fe.strike && de.link === fe.link && de.color === fe.color && de.fontFamily === fe.fontFamily && de.fontSize === fe.fontSize && de.textStyle === fe.textStyle && de.hasSelection === fe.hasSelection && de.fontFamilyMixed === fe.fontFamilyMixed && de.fontSizeMixed === fe.fontSizeMixed && de.textStyleMixed === fe.textStyleMixed || (P.current = fe, (W = K.current) == null || W.call(K, fe));
  }, L = ($) => {
    var ae;
    const E = $.state.selection;
    let ne = null;
    E instanceof lr && E.node.type.name === "token" ? (ne = { key: E.node.attrs.field ?? "", pos: E.from }, S.current = E.from) : S.current != null && (S.current = $.state.tr.mapping.map(S.current));
    const T = D.current, V = T && ne && T.key === ne.key && T.pos === ne.pos;
    !T && !ne || V || (D.current = ne, (ae = M.current) == null || ae.call(M, ne));
  }, F = ($) => {
    const E = pp(mp($));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(E) ? "" : E;
  }, H = ot.useMemo(() => {
    const $ = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: T }) => {
        var V;
        return ((V = x.current) == null ? void 0 : V.call(x, T)) ?? [];
      },
      command: ({ editor: T, range: V, props: ae }) => {
        T.chain().focus().insertContentAt(V, { type: "token", attrs: { field: ae.field } }).run();
      },
      render: Ds
    }, E = bp.configure({
      resolve: y.current ?? null,
      suggestion: $,
      onTokenClick: (T, V, ae) => {
        var Re;
        S.current = ae, (Re = w.current) == null || Re.call(w, T, V, ae);
      }
    }), ne = nn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Bc({
            pluginKey: new cn("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: T, range: V }) => Ya(T, V.from) != null,
            items: ({ editor: T, query: V }) => {
              var Re;
              const ae = Np(T);
              return ae ? ((Re = C.current) == null ? void 0 : Re.call(C, ae.chipKey, V)) ?? [] : [];
            },
            command: ({ editor: T, range: V, props: ae }) => {
              T.chain().focus().insertContentAt(V, { type: "token", attrs: { field: ae.field } }).run();
            },
            render: Ds
          })
        ];
      }
    });
    return [E, ne];
  }, []), re = ot.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), te = ot.useMemo(
    () => re ? { attributes: re } : void 0,
    [re]
  ), O = Ec({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...te ? { editorProps: te } : {},
    extensions: [
      Ic,
      Dc.configure({ placeholder: t }),
      $c,
      Lc,
      zc,
      Sp,
      Cp,
      Pc,
      Fc,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Oc.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...H
    ],
    content: Is(n || ""),
    editable: !r,
    onUpdate: ({ editor: $ }) => {
      _.current(F($.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: $ }) => {
      j($), L($);
    }
  });
  return ce(() => {
    if (!O || O.isFocused) return;
    F(O.getHTML()) !== n && (P.current = null, O.commands.setContent(Is(n || ""), { emitUpdate: !1 }), j(O));
  }, [n, O]), ce(() => {
    O && O.setEditable(!r);
  }, [r, O]), ce(() => {
    O && (P.current = null, j(O), L(O));
  }, [O]), Ys(p, () => ({
    exec: ($, E, ne) => {
      if (!O || k.current) return;
      const T = O.chain(), V = (ne == null ? void 0 : ne.focus) === !1 ? T : T.focus();
      switch ($) {
        case "bold":
          V.toggleBold().run();
          break;
        case "italic":
          V.toggleItalic().run();
          break;
        case "underline":
          V.toggleUnderline().run();
          break;
        case "strikeThrough":
          V.toggleStrike().run();
          break;
        case "foreColor":
          E && V.setColor(E).run();
          break;
        case "unsetColor":
          V.unsetColor().run();
          break;
        case "fontFamily":
          E && V.setFontFamily(E).run();
          break;
        case "unsetFontFamily":
          V.unsetFontFamily().run();
          break;
        case "fontSize":
          E && V.setFontSize(E).run();
          break;
        case "unsetFontSize":
          V.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          E && V.setMark("reportTextStyle", { styleId: E }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          V.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          V.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          E && V.extendMarkRange("link").setLink({ href: E }).run();
          break;
        case "unlink":
          V.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: ($) => O == null ? void 0 : O.commands.focus($),
    insertToken: ($) => {
      !O || k.current || O.chain().focus().insertContent({ type: "token", attrs: { field: $ } }).run();
    },
    replaceToken: ($) => {
      if (!O || k.current) return;
      const E = S.current;
      E != null && O.commands.command(({ tr: ne }) => {
        const T = ne.doc.nodeAt(E);
        if (!T || T.type.name !== "token") return !1;
        ne.setNodeMarkup(E, void 0, { field: $ });
        const V = ne.doc.resolve(E);
        return V.nodeAfter && V.nodeAfter.type.name === "token" && ne.setSelection(new lr(V)), !0;
      });
    },
    holdSelectionHighlight: ($) => {
      !O || O.isDestroyed || O.view.dispatch(O.state.tr.setMeta(ci, { held: $ }));
    }
  }), [O]), /* @__PURE__ */ h("div", { "data-mode": g, "data-accent": v, className: "contents", children: /* @__PURE__ */ h(Mc, { editor: O, className: `richtext-editor ${i || ""}` }) });
});
Tp.displayName = "RichTextEditor";
const Ep = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Mp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], $s = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ h("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ h("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Rp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = ee(!1), s = Kt();
  s == null || s.mode;
  const l = Di(s);
  return /* @__PURE__ */ h(
    jr,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ R("button", { type: "button", disabled: e, className: `${hd} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ h("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ h("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ h(un, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: Ep.map((a) => /* @__PURE__ */ h(Qn, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ h(An, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ h("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, Ap = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = ee(!1), o = Li(), s = Kt(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Di(s), [u, c] = ee(""), d = () => {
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
        st,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ h(fc, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ R("div", { className: "p-2 flex flex-col gap-2", children: [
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
            className: dd + " w-full"
          }
        ),
        /* @__PURE__ */ R("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h(st, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ h(
            st,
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
}, pg = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = ee(!1), d = (C, w) => {
    var M;
    return (M = n.current) == null ? void 0 : M.exec(C, w);
  }, f = Li(), p = Kt(), m = (p == null ? void 0 : p.mode) ?? "dark", g = Di(p), v = (C) => !!(r != null && r[C]), y = "flex items-center gap-1 shrink-0", x = a ? /* @__PURE__ */ h("div", { className: Ol }) : null;
  return /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ R("div", { className: y, children: [
      /* @__PURE__ */ h(Gn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ h(st, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ h(Gn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ h(st, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ h(Gn, { content: "Underline", children: /* @__PURE__ */ h(st, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ h(cc, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ h(Gn, { content: "Strikethrough", children: /* @__PURE__ */ h(st, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ h(uc, { className: "w-3 h-3" }) }) })
    ] }),
    x,
    /* @__PURE__ */ h("div", { className: y, children: /* @__PURE__ */ h(Ap, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    x,
    /* @__PURE__ */ h("div", { className: y, children: /* @__PURE__ */ h(
      jr,
      {
        open: u,
        onOpenChange: c,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ R(st, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ h("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ h($s, {}),
          /* @__PURE__ */ h(un, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ R("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ h(
            "button",
            {
              onClick: () => {
                d("unsetColor"), c(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ h($s, { className: "w-3.5 h-3.5" })
            }
          ),
          Mp.map((C) => /* @__PURE__ */ h(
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
    (o || s || l) && /* @__PURE__ */ R(at, { children: [
      x,
      /* @__PURE__ */ R("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ h(Rp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ R("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ h(Gn, { content: "Clear formatting", children: /* @__PURE__ */ h(
            st,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ h(dc, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ R(at, { children: [
      x,
      /* @__PURE__ */ h("div", { className: y, children: i })
    ] })
  ] });
};
function Ho(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Ip(n, e, t, r, i) {
  return Ho(n + e * i, t, r);
}
const Dp = 2;
function $p(n, e, t, r, i) {
  return Ho(n + Math.trunc(e / Dp) * i, t, r);
}
const Lp = 3;
function mg({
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
  const [p, m] = ee(null), [g, v] = ee(!1), y = N(!1), x = N(null), C = N(null), w = N(null), M = tt(), S = $l(), D = u === void 0;
  ce(() => () => {
    var O;
    return (O = x.current) == null ? void 0 : O.call(x);
  }, []), Ze(() => {
    const O = w.current, $ = C.current;
    !D && O && $ && ($.style.color = getComputedStyle(O).color);
  }, [D, u]), ce(() => {
    y.current || m(null);
  }, [n]);
  const _ = n ?? r, k = p !== null ? p : n != null ? String(n) : d ? "" : String(r), K = (O) => Ho(O, e, t), P = (O) => {
    const $ = Ip(_, O, e, t, o);
    $ !== _ && (y.current && m(String($)), i($));
  }, j = (O) => {
    if (l || s || O.pointerType !== "mouse" || O.button !== 0) return;
    const $ = O.currentTarget, E = O.clientY, ne = _;
    let T = ne, V = !1;
    const ae = (ie) => {
      const Ce = E - ie.clientY;
      if (!V) {
        if (Math.abs(Ce) < Lp) return;
        V = !0, $.blur(), $.style.userSelect = "none";
      }
      const fe = $p(ne, Ce, e, t, o);
      fe !== T && (T = fe, i(fe));
    }, Re = () => {
      x.current = null, window.removeEventListener("pointermove", ae), window.removeEventListener("pointerup", Re), window.removeEventListener("pointercancel", Re), $.style.userSelect = "", V && $.blur();
    };
    x.current = Re, window.addEventListener("pointermove", ae), window.addEventListener("pointerup", Re), window.addEventListener("pointercancel", Re);
  }, L = (O) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": O === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || (O === 1 ? _ >= t : _ <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: ($) => $.preventDefault(),
    onClick: () => P(O)
  }), F = D ? Y(22, 30, M) : Y(16, 22, M), H = D ? Y(14, 18, M) : Y(11, 15, M), re = Math.max(0, Math.ceil((24 - (F - 2)) / 2)), te = Math.round(Y(11, 5, M));
  return /* @__PURE__ */ R(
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
              ...D ? { ...S, minHeight: Y(28, 36, M) } : {},
              paddingRight: F + 2,
              cursor: l || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              y.current = !0, v(!0);
            },
            onChange: (O) => {
              const $ = O.target.value;
              m($);
              const E = parseInt($, 10);
              $ !== "" && !Number.isNaN(E) && i(K(E));
            },
            onBlur: () => {
              if (y.current = !1, v(!1), p === null) return;
              const O = parseInt(p, 10);
              Number.isNaN(O) || i(K(O)), m(null);
            },
            onKeyDown: (O) => {
              if (O.key === "Enter") {
                if (an(O)) return;
                O.target.blur();
              }
              O.key === "Escape" && (m(null), O.target.blur()), !s && !l && (O.key === "ArrowUp" || O.key === "ArrowDown") && (O.preventDefault(), P(O.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: j
          }
        ),
        /* @__PURE__ */ R(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: F,
              "--ui-number-step-hit-x": `${re}px`,
              "--ui-number-step-overhang": `${te}px`
            },
            children: [
              /* @__PURE__ */ h("button", { ...L(1), className: "ui-number-step", children: /* @__PURE__ */ h(hc, { style: { width: H, height: H } }) }),
              /* @__PURE__ */ h("button", { ...L(-1), className: "ui-number-step", children: /* @__PURE__ */ h(un, { style: { width: H, height: H } }) })
            ]
          }
        )
      ]
    }
  );
}
function gg({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = tt(), f = En({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), p = Y(14, 16, d), m = { width: p, height: p }, g = Y(10, 12, d);
  return /* @__PURE__ */ R("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ R(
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
function zp({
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
      children: /* @__PURE__ */ h(pc, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Ua = 4;
function Pp(n, e, t = Ua) {
  return Math.hypot(n, e) >= t;
}
function Ls(n, e, t) {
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
function Op(n, e, t, r, i) {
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
function Fp({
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
  const s = N(null), [l, a] = ee(null), u = oe((f) => {
    const p = f.grip.ownerDocument.defaultView ?? window;
    p.removeEventListener("pointermove", f.onMove, !0), p.removeEventListener("pointerup", f.onUp, !0), p.removeEventListener("pointercancel", f.onCancel, !0), p.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), a(null);
  }, []);
  ce(() => () => {
    const f = s.current;
    f && u(f);
  }, [u]);
  const c = oe((f) => ({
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
        const w = C.clientX - x.startX, M = C.clientY - x.startY;
        if (!x.activated) {
          if (!Pp(w, M, Ua)) return;
          const K = x.rows.map((j) => {
            var H;
            if (!(j.draggable !== !1)) return { key: j.key, zone: j.zone, draggable: !1, top: 0, height: 0 };
            const F = (H = i.current(j.key)) == null ? void 0 : H.getBoundingClientRect();
            return {
              key: j.key,
              zone: j.zone,
              draggable: !0,
              top: (F == null ? void 0 : F.top) ?? 0,
              height: (F == null ? void 0 : F.height) ?? 0
            };
          }), P = K.find((j) => j.key === x.key);
          if (!P || P.height <= 0) {
            u(x);
            return;
          }
          x.activated = !0, x.geometry = K, x.doc = v, x.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        C.preventDefault();
        const S = x.geometry, D = S.find((K) => K.key === x.key), _ = D.top + D.height / 2 + (C.clientY - x.startY), k = Ls(S, x.key, _) ?? x.key;
        a({ key: x.key, overKey: k, deltaY: C.clientY - x.startY, geometry: S });
      }, x.onUp = (C) => {
        if (s.current !== x || C.pointerId !== x.pointerId) return;
        if (!x.activated) {
          u(x);
          return;
        }
        C.preventDefault();
        const w = x.geometry, M = w.find((_) => _.key === x.key), S = M ? Ls(w, x.key, M.top + M.height / 2 + (C.clientY - x.startY)) ?? x.key : x.key, D = x.key;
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
  }), [u]), d = oe((f) => {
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
    const g = Op(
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
const Bp = "a[href], area[href], button, input, select, textarea, [tabindex]";
function zs(n) {
  const e = n.ownerDocument.defaultView;
  if (!e || !(n instanceof e.HTMLElement) || n.matches(":disabled") || n.getAttribute("aria-disabled") === "true" || n.closest("[inert]") || n.hidden) return !1;
  const t = n.getAttribute("tabindex");
  if (t !== null && Number(t) < 0) return !1;
  const r = e.getComputedStyle(n);
  return r.display === "none" || r.visibility === "hidden" ? !1 : n.getClientRects().length > 0;
}
function Ja(n) {
  if (!n) return !0;
  const e = n.ownerDocument, t = e.activeElement;
  return !t || t === e.body || t === e.documentElement ? !0 : n.contains(t);
}
function Ga(n, e) {
  if (e && zs(e)) {
    e.focus();
    return;
  }
  const t = n == null ? void 0 : n.firstElementChild;
  if (t) {
    for (const r of t.querySelectorAll(Bp))
      if (zs(r)) {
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
  const d = N(null), f = N(null), [p, m] = ee(null), g = (S) => {
    d.current = S, typeof o == "function" ? o(S) : o && (o.current = S);
  };
  Ze(() => {
    if (n) return;
    const S = d.current;
    if (!S || (f.current = S.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const D = new ResizeObserver(() => {
      f.current = S.getBoundingClientRect().width;
    });
    return D.observe(S), () => D.disconnect();
  }, [n]), Ze(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const S = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(S);
  }, [n, e]);
  const [v, y] = ee(!1), [x, C] = ee(null), w = N(!1);
  Ze(() => {
    if (n) {
      w.current = !0, y(!1), C(null);
      return;
    }
    if (!w.current || e !== "auto") return;
    w.current = !1, y(!0);
    let S = 0, D = 0;
    return (() => {
      var P;
      const k = (P = d.current) == null ? void 0 : P.firstElementChild, K = (k == null ? void 0 : k.getBoundingClientRect().width) ?? 0;
      K > 0 ? (S = requestAnimationFrame(() => C(K)), D = window.setTimeout(() => {
        y(!1), C(null);
      }, Lt + 30)) : y(!1);
    })(), () => {
      cancelAnimationFrame(S), window.clearTimeout(D);
    };
  }, [n, e]);
  const M = n ? p ?? t : v ? x ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ R(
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
function Kp({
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
  cancelOnEscape: M = !1,
  cancelOnOutside: S = !1,
  className: D = "",
  "aria-label": _
}) {
  const [k, K] = ee(p), P = N(k);
  P.current = k;
  const j = N(null), L = N(null), F = N(null), H = nl(), re = tt(), te = Y(9, 13, re), O = oe((W) => {
    P.current !== W && (P.current = W, K(W), m == null || m(W));
  }, [m]), $ = oe((W = !1) => {
    var ve;
    O(!1), (ve = L.current) == null || ve.blur(), W && requestAnimationFrame(() => {
      var pe;
      return (pe = F.current) == null ? void 0 : pe.focus();
    });
  }, [O]), E = oe(() => {
    const W = L.current;
    if (!W) return;
    W.focus({ preventScroll: !0 });
    const ve = W.value.length;
    W.setSelectionRange(ve, ve);
  }, []), ne = oe(() => {
    P.current || Sc(() => O(!0)), E();
  }, [O, E]);
  ce(() => {
    p && !P.current && O(!0);
  }, [p, O]), Ze(() => {
    p && k && E();
  }, [p, k, E]), ce(() => {
    var pe;
    if (!k) return;
    const W = ((pe = j.current) == null ? void 0 : pe.ownerDocument) ?? document, ve = ($e) => {
      var Ie;
      const je = $e.target;
      je && ((Ie = j.current) != null && Ie.contains(je) || (S && (w == null || w()), $()));
    };
    return W.addEventListener("pointerdown", ve, !0), () => W.removeEventListener("pointerdown", ve, !0);
  }, [k, $, S, w]);
  const T = oe((W) => {
    var pe;
    if (!k) return;
    const ve = W.relatedTarget;
    ve && ((pe = j.current) != null && pe.contains(ve)) || (S && (w == null || w()), $());
  }, [k, $, S, w]), V = oe((W) => {
    if (W.key === "Enter") {
      if (W.preventDefault(), an(W)) return;
      C == null || C(n), $(!0);
      return;
    }
    W.key === "Escape" && (W.preventDefault(), W.stopPropagation(), M ? w == null || w() : e(""), $(!0));
  }, [e, $, M, w, C, n]), ae = r === void 0 ? /* @__PURE__ */ h(Ar, { className: "w-3.5 h-3.5" }) : r, Re = y === void 0 ? ae : y, fe = 8 + (((v == null ? void 0 : v.length) || 0) + (x && n ? 1 : 0)) * (H.box + 2), de = (W) => /* @__PURE__ */ h(
    "span",
    {
      style: { width: H.icon, height: H.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: W
    }
  );
  return /* @__PURE__ */ h(
    _o,
    {
      expanded: k,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: j,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": k ? "true" : "false",
      className: D,
      onBlur: T,
      trigger: /* @__PURE__ */ h(
        st,
        {
          ref: F,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: ae,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: f,
          keepLabelOnActive: !0,
          onClick: ne,
          className: `${a ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${k ? "pointer-events-none" : ""}`,
          tabIndex: k ? -1 : 0,
          "aria-expanded": k,
          "aria-label": _ || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ R(at, { children: [
        Re && /* @__PURE__ */ h(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: te, width: H.icon, height: H.icon },
            children: de(Re)
          }
        ),
        /* @__PURE__ */ h(
          "input",
          {
            ref: L,
            value: n,
            onChange: (W) => e(W.target.value),
            onKeyDown: V,
            placeholder: i,
            "aria-label": _ || i,
            tabIndex: k ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Re ? te + H.icon + 6 : 10, paddingRight: fe },
            className: `${Kn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ R("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          v == null ? void 0 : v.map((W) => /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              "aria-label": W.label,
              title: W.label,
              tabIndex: k ? 0 : -1,
              onMouseDown: (ve) => ve.preventDefault(),
              onClick: () => {
                W.onClick(n, { close: () => $(!0) }), W.keepOpen || $(!0);
              },
              style: { width: H.box, height: H.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": W.key,
              children: de(W.icon)
            },
            W.key
          )),
          x && n && /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: k ? 0 : -1,
              onClick: () => {
                var W;
                e(""), (W = L.current) == null || W.focus({ preventScroll: !0 });
              },
              style: { width: H.box, height: H.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ h(jn, { size: H.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function yg({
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
    Kp,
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
function Hp(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function _p(n, e, t) {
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
  const r = Hp(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = _p(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function jp(n) {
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
function Wp({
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
  autoFocus: M = !0,
  collapsedWidth: S = 128,
  expandedWidth: D = 288,
  panelWidth: _,
  panelMinWidth: k,
  keepAllRows: K = !1,
  maxMenuHeight: P = 420,
  theme: j = "light",
  morph: L = !0,
  emptyTitle: F,
  emptyHint: H,
  renderEmpty: re,
  emptyActions: te,
  leadingActions: O,
  hideLeadingOnEmpty: $ = !1,
  footerActions: E,
  fieldActions: ne,
  multiple: T,
  open: V,
  onOpenChange: ae,
  hideTrigger: Re = !1,
  anchorRef: ie,
  portalTarget: Ce,
  renderTrigger: fe,
  renderItem: de,
  highlightOnOpen: W = !0,
  ref: ve
}) {
  const pe = u !== void 0, $e = sr(), [je, Ie] = ee(""), we = pe ? u : je, Be = oe((b) => {
    pe || Ie(b), c == null || c(b);
  }, [pe, c]), Ee = V !== void 0, [I, X] = ee(!1), G = Ee ? V : I, Te = oe((b) => {
    Ee || X(b), ae == null || ae(b);
  }, [Ee, ae]), [ge, me] = ee(t === "inline"), Ue = Xe(() => e.map((b) => b.key).join("\0"), [e]), nt = Xe(() => new Set(Ue ? Ue.split("\0") : []), [Ue]), [Oe, rt] = ee(() => y ? nt : /* @__PURE__ */ new Set()), [lt, q] = ee(!1), [Q, He] = ee(0), Ne = N(!1), kt = N(null), bt = N(null), Je = oe((b, B = "keyboard") => {
    Ne.current = B === "pointer", He(b);
  }, []), ct = N(null), Mt = N(null), Ht = N(null), Qe = N(null), _t = N(null), et = N(0), It = mo(), Ot = gr(), vt = Hr(), Dt = To(), Ft = Ru(), z = Nl(), U = nl(), Fe = 8 + (((ne == null ? void 0 : ne.length) || 0) + (we ? 1 : 0)) * (U.box + 2), [Le, Et] = ee({ top: 0, left: 0, maxH: 288, ready: !1 }), [ut, gt] = ee(0);
  ul({
    anchorRef: ie ?? ct,
    panelRef: Qe,
    open: G,
    maxHeight: P,
    anchorRectRef: _t,
    onPosition: (b) => Et({ top: b.top, left: b.left, maxH: b.maxH, ready: b.ready })
  }), ce(() => {
    const b = (ie == null ? void 0 : ie.current) ?? ct.current;
    !G || !b || gt(b.getBoundingClientRect().width);
  }, [G, ge, ie]);
  const [pt, qt] = ee(!1);
  ce(() => {
    G && qt(!0);
  }, [G]);
  const xn = Ii({
    visible: G,
    morph: L,
    anchor: () => {
      var b;
      return ((b = (ie == null ? void 0 : ie.current) ?? ct.current) == null ? void 0 : b.getBoundingClientRect()) ?? null;
    },
    ref: Qe,
    cloneOnUnmount: !0,
    onClosed: () => qt(!1)
  });
  ce(() => {
    var B;
    if (!pt) return;
    const b = (B = Qe.current) == null ? void 0 : B.querySelector("[data-search-scroller]");
    if (b)
      return wo(b);
  }, [pt]);
  const wn = (te || []).map(
    (b) => typeof b.label == "function" ? b.label(we) : b.label
  ), _e = Xe(
    () => jp({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: K ? "" : we,
      browseGroups: g || y || v,
      browseAll: C,
      expandedGroups: Oe,
      emptyActionLabels: wn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, we, K, g, y, v, C, Oe, wn.join("\0")]
  ), A = Xe(
    () => (O || []).map((b, B) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(we) : b.label,
      actionIndex: B,
      source: "leading"
    })),
    [O, we]
  ), ue = Xe(
    () => (E || []).map((b, B) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(we) : b.label,
      actionIndex: B,
      source: "footer"
    })),
    [E, we]
  ), ye = _e.some((b) => b.kind === "empty"), ze = A.length > 0 && !($ && ye), ke = ze ? A.length : 0, Pe = Xe(
    () => [...ze ? A : [], ..._e, ...ue],
    [ze, A, _e, ue]
  ), We = !!f || v && !we.trim(), Ke = Xe(
    () => Pe.map((b, B) => ({ row: b, index: B })).filter((b) => !(b.row.kind === "empty" || b.row.kind === "item" && b.row.hidden || b.row.kind === "group" && !We)),
    [Pe, We]
  ), xt = (v || y) && !we.trim(), Gt = G && Q >= 0 && Ke.some((b) => b.index === Q) ? `${$e}-opt-${Q}` : void 0, qe = !!T, kn = Xe(
    () => n.filter((b) => b.checkable !== !1).map((b) => b.id),
    [n]
  ), Vt = Xe(() => we.trim() ? Xa(n, e, we).hits.filter((b) => b.item.checkable !== !1).map((b) => b.item.id) : kn, [n, e, we, kn]), Rt = Xe(() => new Set(Vt), [Vt]), Me = vl({
    mode: (T == null ? void 0 : T.mode) ?? "draft",
    selectedIds: (T == null ? void 0 : T.selectedIds) ?? wl,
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
  const Dn = typeof (T == null ? void 0 : T.commitLabel) == "function" ? T.commitLabel(Me.count) : (T == null ? void 0 : T.commitLabel) ?? `Select ${Me.count}`, dt = oe((b = !0) => {
    var B;
    Te(!1), t === "expandable" && ((B = Mt.current) == null || B.blur(), me(!1), b && requestAnimationFrame(() => {
      Ja(ct.current) && Ga(ct.current, Ht.current);
    })), Ee || Be(""), Je(0), rt(y ? nt : /* @__PURE__ */ new Set()), p == null || p();
  }, [t, p, Be, y, nt, Ee, Te]);
  ce(() => {
    if (we.trim() || !y) {
      rt((b) => b.size ? /* @__PURE__ */ new Set() : b);
      return;
    }
    rt((b) => b.size === nt.size && [...nt].every((B) => b.has(B)) ? b : nt);
  }, [we, y, nt]);
  const hn = N(!1), Ut = N(!1);
  Ze(() => {
    if (!G) {
      hn.current = !1, Ut.current = !1, q(!1), y || rt((he) => he.size ? /* @__PURE__ */ new Set() : he);
      return;
    }
    if (hn.current || !v || we.trim()) return;
    const b = w ? [w] : [...(T == null ? void 0 : T.selectedIds) ?? []], B = new Set(b), le = B.size ? e.filter((he) => n.some((De) => De.group === he.key && B.has(De.id))).map((he) => he.key) : [];
    if (le.length === 0) {
      hn.current = !0;
      return;
    }
    const se = x === "single" ? le.slice(0, 1) : le;
    if (!se.every((he) => Oe.has(he))) {
      Ut.current = !0, q(!0), rt(new Set(se));
      return;
    }
    if (W && w) {
      const he = Pe.findIndex((De) => De.kind === "item" && De.hit.item.id === w);
      he >= 0 && Je(he);
    }
    hn.current = !0;
  }, [G, v, we, e, n, w, T == null ? void 0 : T.selectedIds, x, Oe, Pe, W, Je, y]);
  const pn = oe((b) => {
    rt((B) => {
      const le = new Set(B);
      return le.has(b) ? le.delete(b) : (x === "single" && le.clear(), le.add(b)), le;
    });
  }, [x]), rn = oe(() => {
    var B;
    if (G) {
      (B = Mt.current) == null || B.focus();
      return;
    }
    if (Yt.current(), t === "expandable" && !ge) {
      const le = ct.current;
      if (le) {
        const se = le.style.transition, he = le.style.width;
        le.style.transition = "none", le.style.width = `${D}px`;
        const De = le.getBoundingClientRect();
        _t.current = { left: De.left, top: De.top, width: De.width, height: De.height }, le.style.width = he, le.offsetWidth, le.style.transition = se, window.clearTimeout(et.current), et.current = window.setTimeout(() => {
          _t.current = null;
        }, Lt + 80);
      }
    }
    me(!0), Te(!0);
    const b = w ? _e.findIndex((le) => le.kind === "item" && le.hit.item.id === w) : -1;
    Je(b >= 0 ? ke + b : W ? ke : -1);
  }, [G, t, ge, D, ke, _e, w, W]);
  ce(() => () => {
    window.clearTimeout(et.current), _t.current = null;
  }, []), ce(() => {
    G || (kt.current = null), bt.current = null;
  }, [G, we]), Ze(() => {
    var b;
    t !== "expandable" || !ge || !G || !M || (b = Mt.current) == null || b.focus({ preventScroll: !0 });
  }, [t, ge, G, M]);
  const vr = N(dt);
  vr.current = dt;
  const xr = G && !Re && (t === "inline" || ge);
  ce(() => {
    var se;
    if (!xr) return;
    const b = ((se = ct.current) == null ? void 0 : se.ownerDocument) ?? document, B = b.defaultView;
    if (!B) return;
    const le = (he) => {
      if (he.key !== "Escape" || he.defaultPrevented) return;
      const De = he.target, wt = b.activeElement, Ct = (Bt) => {
        var wr, kr;
        return !!Bt && (((wr = ct.current) == null ? void 0 : wr.contains(Bt)) || ((kr = Qe.current) == null ? void 0 : kr.contains(Bt)));
      };
      !Ct(wt) && !Ct(De) || (he.preventDefault(), he.stopImmediatePropagation(), vr.current());
    };
    return B.addEventListener("keydown", le, !0), () => B.removeEventListener("keydown", le, !0);
  }, [xr]), ce(() => {
    var le;
    if (!G) return;
    const b = ((le = ct.current) == null ? void 0 : le.ownerDocument) ?? It;
    if (!b) return;
    const B = (se) => {
      var De, wt, Ct, Bt;
      const he = ((De = se.composedPath) == null ? void 0 : De.call(se)[0]) ?? se.target;
      !he || typeof he.nodeType != "number" || (wt = ct.current) != null && wt.contains(he) || (Ct = Qe.current) != null && Ct.contains(he) || (Bt = ie == null ? void 0 : ie.current) != null && Bt.contains(he) || dt(!1);
    };
    return b.addEventListener("pointerdown", B, !0), () => b.removeEventListener("pointerdown", B, !0);
  }, [G, dt, It, ie]);
  const on = oe((b) => {
    var B;
    if (b.kind === "item" ? kt.current = b.hit.item.id : (b.kind === "group" || b.kind === "action") && (kt.current = null), b.kind === "group") {
      if (qe) {
        const le = (B = T == null ? void 0 : T.groupToken) == null ? void 0 : B.call(T, b.group.key);
        if (le) {
          Me.canToggle(le) && Me.toggle(le);
          return;
        }
        const se = n.filter((he) => he.group === b.group.key && he.checkable !== !1 && Rt.has(he.id) && !Me.isDisabled(he.id)).map((he) => he.id);
        se.length && Me.toggleGroup(se);
        return;
      }
      f ? (f(b.group), m && dt()) : We && pn(b.group.key);
      return;
    }
    if (b.kind === "item") {
      if (qe) {
        if (Me.canToggle(b.hit.item.id)) {
          const le = Ke.findIndex((he) => he.row === b), se = (he) => {
            const De = Ke[he];
            return (De == null ? void 0 : De.row.kind) === "item" ? De.row.hit.item.id : null;
          };
          bt.current = le < 0 ? null : { up: se(le - 1), down: se(le + 1) }, Me.toggle(b.hit.item.id), Je(-1, "keyboard");
        }
        return;
      }
      d(b.hit.item), m && dt();
      return;
    }
    if (b.kind === "action") {
      const le = b.source === "leading" ? O : b.source === "footer" ? E : te, se = le == null ? void 0 : le[b.actionIndex];
      se && se.onClick(we), m && dt();
    }
  }, [dt, m, te, E, We, n, O, T, qe, Ke, d, f, we, Me, Je, pn, Rt]), J = (b) => {
    if (Ke.length === 0) return;
    const B = bt.current, le = b === 1 ? B == null ? void 0 : B.down : B == null ? void 0 : B.up;
    if (le != null) {
      const wt = Ke.find(
        (Ct) => Ct.row.kind === "item" && Ct.row.hit.item.id === le
      );
      if (wt) {
        bt.current = null, Je(wt.index);
        return;
      }
    }
    let se = Q;
    if (se < 0 && kt.current) {
      const wt = Ke.find(
        (Ct) => Ct.row.kind === "item" && Ct.row.hit.item.id === kt.current
      );
      wt && (se = wt.index);
    }
    const he = Ke.findIndex((wt) => wt.index === se), De = he < 0 ? 0 : (he + b + Ke.length) % Ke.length;
    Je(Ke[De].index);
  };
  Ys(ve, () => ({
    moveHighlight: J,
    activateHighlighted: () => {
      if (Ne.current) return !1;
      const b = Q >= 0 ? Pe[Q] : void 0;
      return b ? (on(b), Je(-1, "keyboard"), !0) : !1;
    },
    close: dt,
    selectAll: () => {
      qe && Me.setAll(!0);
    },
    setSelection: (b) => {
      Me.reset(b);
    }
  }), [Pe, Q, on, dt, qe, Me]);
  const xe = (b) => {
    if (qe && (b.metaKey || b.ctrlKey) && b.key.toLowerCase() === "a") {
      b.preventDefault(), b.stopPropagation(), Me.setAll(!0);
      return;
    }
    if (b.key === "ArrowDown")
      b.preventDefault(), G ? J(1) : rn();
    else if (b.key === "ArrowUp")
      b.preventDefault(), J(-1);
    else if ((b.key === "ArrowRight" || b.key === "ArrowLeft") && v && G && !we.trim()) {
      const B = Pe[Q];
      if ((B == null ? void 0 : B.kind) === "group") {
        const le = Oe.has(B.group.key);
        (b.key === "ArrowRight" || le) && (b.preventDefault(), pn(B.group.key));
      } else if ((B == null ? void 0 : B.kind) === "item" && b.key === "ArrowLeft" && B.hit.item.group) {
        b.preventDefault();
        const le = B.hit.item.group;
        Oe.has(le) && pn(le);
        const se = Pe.findIndex((he) => he.kind === "group" && he.group.key === le);
        se >= 0 && Je(se);
      }
    } else if (b.key === "Enter") {
      if (b.preventDefault(), an(b)) return;
      const B = Pe[Q] ?? Pe[0];
      B && on(B);
    } else b.key === "Escape" && (b.preventDefault(), dt());
  }, Ae = (b) => {
    t === "expandable" && !ge || (Be(b), G || Te(!0));
  };
  ce(() => {
    if (K) {
      const B = we.trim().toLowerCase();
      if (!B) {
        const se = w ? _e.findIndex((he) => he.kind === "item" && he.hit.item.id === w) : -1;
        Je(se >= 0 ? ke + se : -1);
        return;
      }
      const le = _e.findIndex((se) => se.kind === "item" && se.hit.item.label.toLowerCase().includes(B));
      Je(le >= 0 ? ke + le : -1);
      return;
    }
    if (Ee) {
      const B = we.trim().toLowerCase();
      if (!!B && n.some((se) => se.id.toLowerCase() === B || se.label.toLowerCase() === B)) {
        Je(-1);
        return;
      }
      if (!qe) {
        const se = _e.findIndex((he) => he.kind === "item" && he.hit.item.tone !== "create");
        if (se >= 0) {
          Je(ke + se);
          return;
        }
      }
    }
    const b = _e.findIndex((B) => B.kind === "item");
    Je(b >= 0 ? ke + b : ke);
  }, [we]), ce(() => {
    if (!G || we.trim()) return;
    const b = w ? _e.findIndex((B) => B.kind === "item" && B.hit.item.id === w) : -1;
    Je(b >= 0 ? ke + b : W ? ke : -1);
  }, [G]), Ze(() => {
    G && Yt.current();
  }, [G]);
  const St = (b) => /* @__PURE__ */ R("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ne == null ? void 0 : ne.map((B) => /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        "aria-label": B.label,
        title: B.label,
        tabIndex: ge ? 0 : -1,
        onMouseDown: (le) => le.preventDefault(),
        onClick: () => {
          B.onClick(we, { close: dt }), B.keepOpen || dt();
        },
        style: { width: U.box, height: U.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": B.key,
        children: /* @__PURE__ */ h(
          "span",
          {
            style: { width: U.icon, height: U.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: B.icon
          }
        )
      },
      B.key
    )),
    we && /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: ge ? 0 : -1,
        onMouseDown: (B) => B.preventDefault(),
        onClick: b,
        style: { width: U.box, height: U.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ h(jn, { size: U.icon })
      }
    )
  ] }), it = i === void 0 ? /* @__PURE__ */ h(Ar, { className: "w-3.5 h-3.5" }) : i, mn = o === void 0 ? it : o, $n = mn ? /* @__PURE__ */ h(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: U.icon, height: U.icon },
      children: mn
    }
  ) : null, ec = /* @__PURE__ */ R("div", { className: "relative w-full", children: [
    $n,
    /* @__PURE__ */ h(
      "input",
      {
        ref: Mt,
        value: we,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": G,
        "aria-controls": `${$e}-panel`,
        "aria-activedescendant": Gt,
        "aria-autocomplete": "list",
        onChange: (b) => Ae(b.target.value),
        onFocus: () => {
          g && rn();
        },
        onClick: () => {
          g && rn();
        },
        onKeyDown: xe,
        placeholder: a,
        style: { paddingRight: Fe },
        className: `${Kn("sm")} w-full ${$n ? "pl-8" : ""}`
      }
    ),
    St(() => {
      Be(""), G || rn();
    })
  ] }), tc = /* @__PURE__ */ R("div", { className: "absolute inset-0", children: [
    $n,
    /* @__PURE__ */ h(
      "input",
      {
        ref: Mt,
        value: we,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": G,
        "aria-controls": `${$e}-panel`,
        "aria-activedescendant": Gt,
        "aria-autocomplete": "list",
        onChange: (b) => Ae(b.target.value),
        onFocus: () => {
          g && ge && rn();
        },
        onClick: () => {
          g && ge && rn();
        },
        onKeyDown: xe,
        placeholder: a,
        tabIndex: ge ? 0 : -1,
        style: { paddingRight: Fe },
        className: `${Kn("sm")} h-full w-full ${$n ? "pl-8" : ""}`
      }
    ),
    St(() => {
      Be(""), !G && ge && rn();
    })
  ] });
  ce(() => {
    if (!G || Ne.current) return;
    const b = Qe.current;
    bn(
      b == null ? void 0 : b.querySelector(`[data-search-row="${Q}"]`),
      "nearest",
      (b == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null
    );
  }, [G, Q]);
  const Bi = N(_e);
  Bi.current = _e;
  const qo = N(w);
  qo.current = w;
  const Vo = N(T == null ? void 0 : T.selectedIds);
  Vo.current = T == null ? void 0 : T.selectedIds, Ze(() => {
    if (!G || !Ut.current || !lt) return;
    const b = Qe.current;
    if (!b) return;
    const B = w ? [w] : [...(T == null ? void 0 : T.selectedIds) ?? []];
    if (!B.length) {
      Ut.current = !1;
      return;
    }
    const le = new Set(B), se = _e.findIndex((De) => De.kind === "item" && le.has(De.hit.item.id));
    if (se < 0) {
      Ut.current = !1;
      return;
    }
    const he = b.querySelector(`[data-search-row="${ke + se}"]`);
    he && (bn(he, "center", b.querySelector("[data-search-scroller]") ?? null), Ut.current = !1);
  }, [G, Oe, _e, w, T == null ? void 0 : T.selectedIds, lt, ke]), Ze(() => {
    lt && q(!1);
  }, [lt]);
  const Yo = yl({
    open: G,
    block: "center",
    ready: Le.ready,
    scroller: () => {
      var b;
      return ((b = Qe.current) == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var le;
      let b = -1;
      const B = qo.current;
      if (B)
        b = Bi.current.findIndex((se) => se.kind === "item" && se.hit.item.id === B);
      else {
        const se = Vo.current;
        if (se && se.length) {
          const he = new Set(se);
          b = Bi.current.findIndex((De) => De.kind === "item" && he.has(De.hit.item.id));
        }
      }
      return b < 0 ? null : ((le = Qe.current) == null ? void 0 : le.querySelector(`[data-search-row="${b}"]`)) ?? null;
    }
  }), Ki = (b, B, le = !1) => {
    const se = Q === B, he = !qe && w !== void 0 && b.hit.item.id === w, De = qe ? Me.isSelected(b.hit.item.id) : he, wt = !!b.hit.item.disabled || qe && !Me.canToggle(b.hit.item.id), Ct = b.hit.item.tone === "create" ? j === "light" ? { background: se ? "#d1fae5" : "#ecfdf5", color: se ? "#065f46" : "#047857" } : { background: se ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: se ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ R(
      "button",
      {
        type: "button",
        role: "option",
        id: `${$e}-opt-${B}`,
        "aria-selected": De,
        tabIndex: -1,
        "data-search-item": b.hit.item.id,
        "data-search-row": B,
        "data-search-create": b.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Bt) => Bt.preventDefault(),
        onMouseEnter: () => Je(B, "pointer"),
        onClick: () => on(b),
        style: { ...Dt, ...le ? Ft : null, ...b.hit.item.rowStyle, ...Ct },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${vt.itemDefault} ${b.hit.item.rowClassName ?? ""} ${he ? "ui-item-selected" : ""} ${se ? "ui-item-highlighted" : ""} ${wt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          qe && b.hit.item.checkable !== !1 && /* @__PURE__ */ h(gi, { checked: De, disabled: wt, indicator: T == null ? void 0 : T.indicator }),
          de ? /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: de(b.hit.item, { checked: De, disabled: wt }) }) : /* @__PURE__ */ R(at, { children: [
            b.hit.item.icon && /* @__PURE__ */ h("span", { className: `${vt.icon} shrink-0`, children: b.hit.item.icon }),
            /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: b.hit.item.label }),
            (b.hit.detail || b.hit.item.detail) && /* @__PURE__ */ h("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: b.hit.detail || b.hit.item.detail }),
            he && /* @__PURE__ */ h(An, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${b.hit.item.id}`
    );
  }, nc = (b, B) => {
    var Go;
    const le = Oe.has(b.group.key), se = v && !we.trim(), he = We, De = he && Q === B, wt = qe ? n.filter((mt) => mt.group === b.group.key && Rt.has(mt.id) && mt.checkable !== !1) : [], Ct = wt.filter((mt) => !Me.isDisabled(mt.id)).map((mt) => mt.id), Bt = qe ? (Go = T == null ? void 0 : T.groupToken) == null ? void 0 : Go.call(T, b.group.key) : void 0, wr = !!Bt && Me.isSelected(Bt), kr = wr ? "all" : Ct.length > 0 ? Me.groupState(Ct) : "none", ic = wr ? wt.length : wt.reduce((mt, oc) => mt + (Me.isSelected(oc.id) ? 1 : 0), 0), Uo = qe && /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${b.group.label}`,
        onMouseDown: (mt) => mt.preventDefault(),
        onClick: (mt) => {
          mt.stopPropagation(), Bt ? Me.toggle(Bt) : Ct.length && Me.toggleGroup(Ct);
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
    ), Jo = qe ? /* @__PURE__ */ R("span", { className: `shrink-0 tabular-nums text-[10px] ${he ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      ic,
      "/",
      wt.length
    ] }) : b.group.count !== void 0 && /* @__PURE__ */ h("span", { className: `shrink-0 tabular-nums ${he ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: b.group.count });
    return he ? /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ R(
      "div",
      {
        role: "option",
        id: `${$e}-opt-${B}`,
        "aria-selected": !1,
        "aria-expanded": se ? le : void 0,
        "data-search-group": b.group.key,
        "data-search-row": B,
        onMouseDown: (mt) => mt.preventDefault(),
        onMouseEnter: () => Je(B, "pointer"),
        onClick: () => {
          se && pn(b.group.key);
        },
        style: Dt,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${vt.itemDefault} ${De ? "ui-item-highlighted" : ""}`,
        children: [
          Uo,
          /* @__PURE__ */ R(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (mt) => mt.preventDefault(),
              onClick: (mt) => {
                mt.stopPropagation(), on(b);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                b.group.icon && /* @__PURE__ */ h("span", { className: `${vt.icon} shrink-0`, children: b.group.icon }),
                /* @__PURE__ */ h("span", { className: "truncate", children: b.group.label })
              ]
            }
          ),
          /* @__PURE__ */ h("span", { className: "min-w-0 flex-1" }),
          Jo,
          se && /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${le ? "Collapse" : "Expand"} ${b.group.label}`,
              "aria-expanded": le,
              onMouseDown: (mt) => mt.preventDefault(),
              onClick: (mt) => {
                mt.stopPropagation(), pn(b.group.key);
              },
              style: { width: U.box, height: U.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ h(
                un,
                {
                  size: U.icon,
                  className: `transition-transform duration-200 ${le ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${b.group.key}`) : /* @__PURE__ */ h("div", { "data-sticky-header": !0, children: /* @__PURE__ */ R(
      "div",
      {
        role: "presentation",
        "data-search-group": b.group.key,
        "data-search-row": B,
        style: z,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Uo,
          b.group.icon && /* @__PURE__ */ h("span", { className: `${vt.icon} shrink-0`, children: b.group.icon }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: b.group.label }),
          Jo
        ]
      }
    ) }, `group:${b.group.key}`);
  }, Hi = (b, B) => {
    var he;
    const le = Q === B, se = b.source === "leading" ? O : b.source === "footer" ? E : te;
    return /* @__PURE__ */ R(
      "button",
      {
        type: "button",
        role: "option",
        id: `${$e}-opt-${B}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": b.source || "empty",
        "data-search-row": B,
        onMouseDown: (De) => De.preventDefault(),
        onMouseEnter: () => Je(B, "pointer"),
        onClick: () => on(b),
        style: Dt,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${vt.itemDefault} ${le ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ h("span", { className: `${vt.icon} shrink-0`, children: ((he = se == null ? void 0 : se[b.actionIndex]) == null ? void 0 : he.icon) || /* @__PURE__ */ h(Mi, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: b.label })
        ]
      },
      `${b.source || "empty"}:${b.actionIndex}`
    );
  }, rc = () => /* @__PURE__ */ h("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: re ? re({ query: we, close: dt }) : /* @__PURE__ */ R(at, { children: [
    /* @__PURE__ */ h("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ h(Ar, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ h("div", { className: "text-xs font-medium text-zinc-500", children: F || `No matches for “${we.trim()}”` }),
    /* @__PURE__ */ h("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: H || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Vr = [];
  for (let b = 0; b < _e.length; b++) {
    const B = _e[b];
    if (B.kind === "group") {
      const le = [];
      let se = b + 1;
      for (; se < _e.length && _e[se].kind === "item" && _e[se].hit.item.group === B.group.key; )
        le.push({ row: _e[se], index: se }), se++;
      Vr.push({ group: B, index: b, items: le }), b = se - 1;
    } else B.kind === "item" ? Vr.push({ row: B, index: b }) : Vr.push({ row: B, index: b });
  }
  const _i = G || pt ? Ri(
    /* @__PURE__ */ R(
      "div",
      {
        ref: xn,
        id: `${$e}-panel`,
        "data-search-panel": !0,
        "data-theme": j,
        role: "listbox",
        "aria-label": a,
        "aria-multiselectable": qe ? !0 : void 0,
        onPointerEnter: Yo.engage,
        onPointerDown: (b) => {
          b.stopPropagation(), Yo.engage();
        },
        onMouseDown: (b) => b.stopPropagation(),
        onClick: (b) => b.stopPropagation(),
        onPointerLeave: () => {
          Ne.current && Je(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: Le.left,
          top: Le.top,
          width: _ ?? (t === "expandable" ? D : ut || void 0),
          minWidth: k,
          maxHeight: Le.maxH,
          visibility: Le.ready ? "visible" : "hidden"
        },
        children: [
          ze && /* @__PURE__ */ R("div", { className: "shrink-0 pb-1", children: [
            A.map((b, B) => Hi(b, B)),
            _e.length > 0 && /* @__PURE__ */ h("div", { className: vt.separator })
          ] }),
          /* @__PURE__ */ R("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            _e.length === 0 && /* @__PURE__ */ h("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: re ? re({ query: we, close: dt }) : /* @__PURE__ */ h(at, { children: "Type to search…" }) }),
            Vr.map((b) => {
              if (b.group) {
                const se = Oe.has(b.group.group.key), he = b.items || [];
                return /* @__PURE__ */ R(ot.Fragment, { children: [
                  nc(b.group, ke + b.index),
                  xt && /* @__PURE__ */ h(
                    "div",
                    {
                      "data-search-group-items": b.group.group.key,
                      "aria-hidden": !se,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: se ? "1fr" : "0fr",
                        opacity: se ? 1 : 0,
                        transition: lt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ h("div", { className: "overflow-hidden flex flex-col", children: he.map((De) => Ki(De.row, ke + De.index, !0)) })
                    }
                  ),
                  !xt && he.map((De) => Ki(De.row, ke + De.index, !0))
                ] }, `group:${b.group.group.key}`);
              }
              const B = b.row, le = ke + b.index;
              return B.kind === "empty" ? rc() : B.kind === "action" ? Hi(B, le) : B.kind === "item" ? Ki(B, le) : null;
            })
          ] }),
          ue.length > 0 && /* @__PURE__ */ R("div", { className: "shrink-0", children: [
            /* @__PURE__ */ h("div", { className: vt.separator }),
            ue.map((b, B) => Hi(b, ke + _e.length + B))
          ] }),
          qe && (T == null ? void 0 : T.footer) !== !1 && /* @__PURE__ */ h(
            Cl,
            {
              count: Me.count,
              max: T == null ? void 0 : T.max,
              hiddenCount: (T == null ? void 0 : T.hiddenNote) === !1 ? 0 : Me.hiddenCount,
              clear: (T == null ? void 0 : T.clear) !== !1,
              theme: j,
              onClear: Me.clear,
              hero: (T == null ? void 0 : T.mode) === "live" ? void 0 : {
                label: Dn,
                onClick: () => {
                  Me.commit(), dt();
                },
                disabled: Me.count === 0
              }
            }
          )
        ]
      }
    ),
    Ce ?? Ot ?? (It == null ? void 0 : It.body) ?? document.body
  ) : null;
  return Re ? /* @__PURE__ */ R(at, { children: [
    /* @__PURE__ */ h("div", { ref: ct, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    _i
  ] }) : t === "inline" ? /* @__PURE__ */ R("div", { ref: ct, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    ec,
    _i
  ] }) : /* @__PURE__ */ h(
    _o,
    {
      expanded: ge,
      collapsedWidth: S,
      expandedWidth: D,
      rootRef: ct,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: fe ? fe({ open: G, expanded: ge, toggle: rn }) : /* @__PURE__ */ h(
        st,
        {
          ref: Ht,
          type: "button",
          variant: s,
          size: "minimal",
          theme: j === "dark" ? "dark" : "light",
          icon: it,
          onClick: rn,
          className: `w-full justify-start ${ge ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: ge ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ h("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ R(at, { children: [
        tc,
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
function qp(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function Vp(n) {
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
function Ps(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of qp(n)) {
    const s = Ti(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function Yp(n, e, t, r, i) {
  if (i) return Ps(n, e, t);
  const o = new Set(e.map((l) => Mn(l, t))), s = Ps(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function Up(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = Ti(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function Jp(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => Mn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Gp(n, e, t = "id") {
  const r = new Set(e.map((i) => Mn(i, t)));
  return n.filter((i) => !r.has(i));
}
function Os(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => Za(o, e, t)).join(", ");
}
const Xp = () => {
};
function bg({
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
  defaultOpen: M = !1,
  selectAllOnOpen: S = !0,
  uppercase: D = !1,
  allowFreeText: _ = !0,
  theme: k,
  className: K = "",
  style: P,
  panelWidth: j,
  panelMinWidth: L,
  initialQuery: F,
  keepAllRows: H = !1,
  maxMenuHeight: re,
  portalTarget: te,
  autoGrow: O = !1,
  skipComma: $ = !1,
  collapsedWidth: E = 140,
  expandedWidth: ne = 280,
  createLabel: T,
  onCreateItem: V,
  onExit: ae,
  onEscape: Re,
  onTabExit: ie,
  loadItems: Ce,
  emptyTitle: fe,
  emptyHint: de,
  sortItems: W,
  max: ve,
  disabledIds: pe,
  indicator: $e,
  browse: je,
  groupToken: Ie
}) {
  const we = Kt(), Be = k ?? (we == null ? void 0 : we.mode) ?? "light", Ee = tt(), I = oe((J) => Mn(J, i), [i]), X = Xe(() => t.map(I), [t, I]), G = Xe(() => new Map(t.map((J) => [I(J), J])), [t, I]), Te = oe((J) => Za(J, t, i), [t, i]), ge = Xe(() => new Set([...m ?? []].map((J) => J.toLowerCase())), [m]), [me, Ue] = ee(!1), [nt, Oe] = ee(""), [rt, lt] = ee(() => {
    const J = F ?? "";
    return D ? J.toUpperCase() : J;
  }), [q, Q] = ee(rt), [He, Ne] = ee(() => [...n]), [kt, bt] = ee(null), [Je, ct] = ee(!1), Mt = N(null), Ht = N(null), Qe = N(null), _t = N(null), et = N(null), It = N(n.join("\0")), Ot = N(!1), vt = N(/* @__PURE__ */ new Set()), Dt = N(!1), Ft = N(!1), z = N(!1), U = N(!1), Se = N(0), Fe = N(""), Le = N([...n]), Et = n.join("\0"), ut = Xe(
    () => Os(n, t, i, l, a),
    [n, t, i, l, a]
  ), gt = oe((J) => {
    if (u) return u([...J], t);
    if (o === "single") return J[0] ? Te(J[0]) : "";
    const xe = J.map(Te).join(", ");
    return $ ? xe : J.length ? `${xe}, ` : "";
  }, [u, t, o, Te, $]);
  ce(() => {
    me || (Ne([...n]), Le.current = [...n], It.current = Et);
  }, [Et, me]);
  const pt = oe(() => {
    if (me || y || C) return;
    Ot.current = !1, Dt.current = !0;
    const J = gt(n);
    Fe.current = J, Le.current = [...n], Ne([...n]), Oe(J), Q(rt), lt(""), Ue(!0);
  }, [me, y, C, n, gt, rt]);
  Ze(() => {
    if (!me) return;
    const J = Mt.current ?? Ht.current;
    J && (J.focus(), (J instanceof HTMLInputElement || J instanceof HTMLTextAreaElement) && (o === "single" && S ? J.setSelectionRange(0, J.value.length) : J.setSelectionRange(J.value.length, J.value.length)));
  }, [me]), Ze(() => {
    if (!U.current) return;
    U.current = !1;
    const J = Mt.current;
    J && (J.focus(), J.setSelectionRange(J.value.length, J.value.length));
  }, [nt]), Ze(() => {
    if (me) {
      z.current = !1;
      return;
    }
    z.current && (z.current = !1, s === "morph" && Ja(Qe.current) && Ga(Qe.current, Ht.current));
  }, [me, s]), ce(() => {
    (M || w) && pt();
  }, []);
  const qt = o === "single" ? q : Vp(nt), xn = Ce ? kt ?? [] : t, wn = Xe(
    () => W ? W(xn, He) : xn,
    [xn, W, He]
  ), _e = qt.trim(), A = !!V && _ && !Je && !!_e && !Jp(_e, xn, i);
  ce(() => {
    if (!Ce || !me) return;
    const J = qt.trim();
    if (!J) {
      bt(null), ct(!1);
      return;
    }
    ct(!0);
    const xe = ++Se.current, Ae = setTimeout(() => {
      Ce(J).then((St) => {
        Se.current === xe && (bt(St), ct(!1));
      }).catch(() => {
        Se.current === xe && (bt([]), ct(!1));
      });
    }, 400);
    return () => clearTimeout(Ae);
  }, [Ce, me, qt]);
  const ue = Xe(() => {
    const J = wn.filter((xe) => !xe.hidden).map((xe) => ({
      id: I(xe),
      label: xe.label,
      group: xe.group,
      detail: xe.detail,
      icon: xe.icon,
      disabled: !!xe.disabled || !!(pe != null && pe.includes(I(xe))),
      fields: xe.fields,
      keywords: xe.keywords,
      rowClassName: xe.rowClassName,
      rowStyle: xe.rowStyle
    }));
    return A && J.unshift({
      id: _e,
      label: T ? T(_e) : `Add “${_e}”…`,
      keywords: _e,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), J;
  }, [wn, I, pe, A, _e, T]), ye = oe((J) => {
    const xe = J.join("\0");
    if (xe !== It.current) {
      if (Pn(J, n)) {
        It.current = xe;
        return;
      }
      if (It.current = xe, e(J), V)
        for (const Ae of Gp(J, t, i))
          vt.current.has(Ae) || (vt.current.add(Ae), V(Ae));
    }
  }, [n, e, V, t, i]), ze = oe((J, xe) => {
    !xe || !V || !_ || t.some((Ae) => I(Ae) === J) || vt.current.has(J) || (vt.current.add(J), V(J));
  }, [V, _, t, I]), ke = oe((J = !0, xe = !1) => {
    if (!Dt.current || (xe && s === "morph" && (z.current = !0), Dt.current = !1, y || C)) return;
    if (Ot.current) {
      Ot.current = !1;
      return;
    }
    const Ae = Fe.current, St = new Set(X), it = o === "single" ? (() => {
      const mn = Ae.trim();
      if (!mn) return _ ? [] : n;
      const $n = Ti(mn, t, i);
      return !_ && !St.has($n) ? n : [$n];
    })() : Zt(
      Yp(Ae, t, i, n, _),
      X
    );
    Le.current = it, Ne(it), Q(""), Ue(!1), ye(it), J && !Ft.current && (ae == null || ae());
  }, [y, C, o, t, i, X, _, n, ye, ae, s]), Pe = oe((J) => {
    Ue(J), J || ke();
  }, [ke]), We = oe(() => {
    s === "morph" && me && (z.current = !0), Ot.current = !0, Dt.current = !1;
    const J = gt(n);
    Fe.current = J, Le.current = [...n], Ne([...n]), Oe(J), Q(""), Ue(!1), Re == null || Re();
  }, [n, gt, Re, s, me]);
  ce(() => {
    var St;
    if (!me) return;
    const xe = (((St = Qe.current) == null ? void 0 : St.ownerDocument) ?? document).defaultView;
    if (!xe) return;
    const Ae = (it) => {
      it.key === "Escape" && (it.preventDefault(), it.stopImmediatePropagation(), We());
    };
    return xe.addEventListener("keydown", Ae, !0), () => xe.removeEventListener("keydown", Ae, !0);
  }, [me, We]);
  const Ke = oe((J) => {
    const xe = Zt(J, X), Ae = gt(xe);
    Le.current = xe, Fe.current = Ae, Ne(xe), U.current = !0, Oe(Ae);
  }, [X, gt]), xt = oe((J) => {
    const xe = J.id;
    s === "morph" && (z.current = !0), Dt.current = !1;
    const Ae = Te(xe);
    Le.current = [xe], Fe.current = Ae, Ne([xe]), Oe(Ae), Q(""), Ue(!1), ye([xe]), Ft.current || ae == null || ae();
  }, [Te, ye, ae, s]), Gt = (J) => {
    var xe, Ae, St, it;
    if (J.key === "Escape") {
      J.preventDefault(), We();
      return;
    }
    if (J.key === "Tab") {
      if (ie) {
        if (J.preventDefault(), o === "single" && me) {
          Ft.current = !0;
          const mn = (xe = et.current) == null ? void 0 : xe.activateHighlighted();
          if (Ft.current = !1, mn) {
            ie(Mt.current ?? void 0);
            return;
          }
        }
        me && ke(!1, !0), ie(Mt.current ?? void 0);
        return;
      }
      if (o === "single" && me) {
        Ft.current = !0;
        const mn = (Ae = et.current) == null ? void 0 : Ae.activateHighlighted();
        if (Ft.current = !1, mn) {
          ae == null || ae();
          return;
        }
      }
      me && ke(!1, !0), ae == null || ae();
      return;
    }
    if (J.key === "ArrowDown" || J.key === "ArrowUp") {
      if (J.preventDefault(), !me) {
        pt();
        return;
      }
      (St = et.current) == null || St.moveHighlight(J.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (J.key === "Enter") {
      if (J.preventDefault(), J.stopPropagation(), an(J) || me && ((it = et.current) != null && it.activateHighlighted())) return;
      ke(!0, !0);
      return;
    }
  }, qe = (J) => {
    var Ae;
    const xe = D ? J.target.value.toUpperCase() : J.target.value;
    if (Fe.current = xe, Oe(xe), o === "single" && Q(xe), me || (Dt.current = !0, Ot.current = !1, Ue(!0)), o === "multiple") {
      const St = Zt(Up(xe, t, i), X);
      Le.current = St, Ne(St), (Ae = et.current) == null || Ae.setSelection(St);
    }
  }, kn = () => {
    if (Dt.current) {
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      ke();
    }
  }, Vt = oe((J, xe) => {
    const Ae = G.get(J.id);
    if (!Ae)
      return /* @__PURE__ */ R(at, { children: [
        /* @__PURE__ */ h(Mi, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: J.label })
      ] });
    const St = !!m && (i === "label" ? ge.has(Ae.label.toLowerCase()) : m.has(I(Ae))), it = (f == null ? void 0 : f(Ae)) ?? Ae.badge ?? null;
    return /* @__PURE__ */ R(at, { children: [
      d ? d(Ae, xe.checked) : /* @__PURE__ */ R(at, { children: [
        Ae.icon && /* @__PURE__ */ h("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Ae.icon }),
        /* @__PURE__ */ h("span", { className: "flex-1 truncate", children: Ae.label }),
        it && /* @__PURE__ */ h("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: it }),
        p == null ? void 0 : p(Ae)
      ] }),
      St && /* @__PURE__ */ h("span", { className: "shrink-0 inline-flex", title: g, "aria-label": g, children: /* @__PURE__ */ h(mc, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [G, m, ge, i, I, f, d, p, g]), Rt = /* @__PURE__ */ h(
    Wp,
    {
      ref: et,
      mode: "inline",
      hideTrigger: !0,
      open: me,
      onOpenChange: Pe,
      anchorRef: s === "morph" ? _t : Qe,
      items: ue,
      groups: r,
      query: qt,
      onSelect: xt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && He[0] !== void 0 ? Ti(He[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: He,
        mode: "live",
        onDraftChange: Ke,
        onToggle: ze,
        onCommit: Xp,
        max: ve,
        disabledIds: pe,
        indicator: $e,
        groupToken: Ie
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (je ?? "open") === "open",
      expandableGroups: r.length > 0 && je === "accordion",
      groupExpandMode: "single",
      renderItem: Vt,
      emptyTitle: Je ? "Searching…" : fe,
      emptyHint: Je ? "Fetching matching records." : de,
      theme: Be,
      panelWidth: j,
      panelMinWidth: L,
      keepAllRows: H,
      maxMenuHeight: re,
      portalTarget: te
    }
  ), Me = s === "chip", Yt = s === "wrap", Dn = !Me && !Yt && O, dt = !me && !ut, hn = me ? nt : ut, Ut = {
    ref: Mt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: me ? nt : Me ? n.join(", ") : ut,
    disabled: C,
    readOnly: x,
    placeholder: "",
    onFocus: pt,
    onClick: pt,
    onChange: qe,
    onBlur: kn,
    onKeyDown: Gt,
    autoComplete: "off",
    spellCheck: !1
  }, pn = Y(5, 7, Ee), rn = Y(9, 12, Ee), vr = Y(12, 14, Ee);
  if (s === "button") {
    const J = (it) => Gt(it), xe = me ? He : n, Ae = Os(xe, t, i, l, a), St = !Ae;
    return /* @__PURE__ */ R(
      "div",
      {
        ref: Qe,
        "data-picker-field": !0,
        className: `relative ${K}`,
        style: P,
        onMouseDown: (it) => it.stopPropagation(),
        onContextMenu: (it) => {
          it.preventDefault(), it.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...xe], items: t, display: Ae, open: me, toggle: pt }) }) : /* @__PURE__ */ R(
            st,
            {
              ref: Ht,
              variant: "outline",
              theme: Be === "dark" ? "dark" : "light",
              disabled: C,
              onClick: y ? void 0 : () => me ? ke() : pt(),
              onKeyDown: J,
              "data-state": me ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": me,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && xe.length > 0 ? /* @__PURE__ */ h("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: xe.map((it) => /* @__PURE__ */ h(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Te(it)
                  },
                  it
                )) }) : /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate text-left ${St ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Ae || v }),
                /* @__PURE__ */ h(un, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Rt
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ h(
      _o,
      {
        expanded: me,
        collapsedWidth: E,
        expandedWidth: ne,
        rootRef: Qe,
        "data-picker-field": !0,
        className: K,
        style: P,
        trigger: c ? c({ values: [...n], items: t, display: ut, open: me, toggle: pt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ R(
            "button",
            {
              type: "button",
              disabled: C,
              tabIndex: me ? -1 : 0,
              onClick: pt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${pn}px ${rn}px`, fontSize: vr },
              children: [
                /* @__PURE__ */ h("span", { className: `min-w-0 flex-1 truncate ${dt ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: ut || v }),
                /* @__PURE__ */ h(un, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ R("div", { ref: _t, className: "relative h-full", children: [
          /* @__PURE__ */ h(
            "input",
            {
              ...Ut,
              tabIndex: me ? 0 : -1,
              className: `${Kn("sm")} h-full w-full`
            }
          ),
          Rt
        ] })
      }
    );
  const xr = Me ? Y(5, 7, Ee) : 0, on = Me ? Y(9, 12, Ee) : 0;
  return y ? /* @__PURE__ */ h(
    "div",
    {
      ref: Qe,
      "data-picker-field": !0,
      className: `relative ${Me ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Yt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${K}`,
      style: Me ? { padding: `${xr}px ${on}px`, fontSize: Y(12, 14, Ee), ...P } : P,
      children: /* @__PURE__ */ h(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: ut,
          className: Me ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ R(
    "div",
    {
      ref: Qe,
      "data-picker-field": !0,
      className: `relative ${Me ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Yt ? "min-h-[1lh] w-full pb-[1lh]" : Dn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${K}`,
      style: Me ? { padding: `${xr}px ${on}px`, fontSize: vr, ...P } : P,
      onMouseDown: (J) => J.stopPropagation(),
      onContextMenu: (J) => {
        J.preventDefault(), J.stopPropagation();
      },
      onAuxClick: pt,
      children: [
        Me && c ? /* @__PURE__ */ h("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: ut, open: me, toggle: pt }) }) : l === "chips" && !me ? /* @__PURE__ */ R("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((J) => /* @__PURE__ */ h(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: Te(J)
            },
            J
          )),
          n.length === 0 && /* @__PURE__ */ h("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
        ] }) : /* @__PURE__ */ h(
          "span",
          {
            className: `pointer-events-none text-left ${Me ? "min-w-0 flex-1 truncate" : Yt ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${dt ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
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
        Rt
      ]
    }
  );
}
const en = "all", hr = "All columns", jo = 1, Zp = "glide-column-view:v1";
function Wo(n) {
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
function Fs(n) {
  const e = Wo(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function tn(n, e, t) {
  const r = Wo(n), i = new Map(r.map((k) => [k.key, k])), o = r.map((k) => k.key), s = new Set(o), l = r.filter((k) => k.locked).map((k) => k.key), a = new Set(l), u = new Set(r.filter((k) => k.identity && !k.locked).map((k) => k.key)), c = e ?? (t == null ? void 0 : t.defaultLayout) ?? Fs(r), d = (k, K, P, j, L) => {
    const F = o.filter(($) => !a.has($)), H = F.filter(($) => j.includes($) && u.has($)), re = F.filter(($) => !H.includes($)), te = [...l, ...H, ...re], O = [...te];
    return Bs(
      r,
      i,
      l,
      u,
      O,
      te,
      H,
      { mode: k, order: [], visible: null, frozen: H, ...L ? { widths: L } : {} }
    );
  };
  if (!c || c.mode !== "custom") {
    const k = Array.isArray(c == null ? void 0 : c.frozen) ? c.frozen.filter((P) => typeof P == "string") : [], K = pr(c == null ? void 0 : c.widths);
    return d("all", [], null, k, K);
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
    return tn(r, Fs(r));
  const w = /* @__PURE__ */ new Set();
  for (const k of m)
    u.has(k) && C.has(k) && w.add(k);
  const M = Qp(y, l, C, w, u), S = M.filter((k) => C.has(k)), D = M.filter((k) => w.has(k) && C.has(k) && !a.has(k)), _ = M;
  return Bs(
    r,
    i,
    l,
    u,
    S,
    _,
    D,
    {
      mode: "custom",
      order: _,
      visible: S,
      frozen: D,
      ...g ? { widths: g } : {}
    }
  );
}
function Qp(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), l = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), a = new Set(l);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !a.has(d) && (l.push(d), a.add(d));
  const u = /* @__PURE__ */ new Set([...o, ...l]), c = n.filter((d) => !u.has(d));
  return [...o, ...l, ...c];
}
function Bs(n, e, t, r, i, o, s, l) {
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
function vg(n, e) {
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
function xg(n, e, t, r) {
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
function wg(n, e, t) {
  const r = tn(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const u of r.ordered)
    u.spec.locked || !u.visible && i.has(u.spec.key) && (o.add(u.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const l = qr(r), a = l.filter((u) => o.has(u));
  return Wr(e, l, a, r.frozenKeys, n == null ? void 0 : n.widths);
}
function em(n, e) {
  const t = tn(e, n);
  return tn(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function tm(n) {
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
function nm(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = Fr(n, e), i = Fr(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = mr(n, e), s = o.indexOf(e), l = o.indexOf(t);
  return s < 0 || l < 0 || s === l ? -1 : l;
}
function rm(n, e, t) {
  const r = mr(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function im(n, e, t, r) {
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
function kg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = mr(i, t), l = s.indexOf(t), a = l + r;
  return l < 0 || a < 0 || a >= s.length ? n ?? i.layout : im(n, e, t, s[a]);
}
function Sg(n, e, t, r) {
  const i = tn(e, n), o = i.ordered.find((a) => a.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const l = qr(i);
  return Wr(e, l, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function Cg(n, e) {
  const t = tn(e, n), r = Wo(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return Wr(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function om() {
  return {
    id: en,
    name: hr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function sm(n) {
  return [om(), ...n.presets.map((e) => ({ ...e, layout: Ei(e.layout) }))];
}
function Qa(n) {
  return sm({ presets: [...n] });
}
let Ks = 0;
function lm(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Ks += 1, t = `preset-${Date.now().toString(36)}-${Ks.toString(36)}`;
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
function Ng(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === hr.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((c) => c.name.trim().toLowerCase() === o), a = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== en && !n.presets.some((c) => c.id === r) ? r : lm(n)),
    name: i,
    layout: Ei(t)
  }, u = s ? n.presets.map((c) => c.id === s.id ? a : c) : [...n.presets, a];
  return { store: { ...n, presets: u }, preset: a };
}
function Tg(n, e, t) {
  const r = t.trim();
  if (!r || e === en || r.toLowerCase() === hr.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Eg(n, e) {
  return e === en || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function Mg(n, e, t) {
  if (e === en) {
    const o = em(n.layout, t);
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
function am(n) {
  if (!n || n.builtin) return;
  const e = pr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function cm(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function js(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function Rg(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return en;
  const o = js(i), s = pr(r);
  for (const l of e) {
    if (l.builtin || l.id === en) continue;
    const a = tn(t, l.layout).layout;
    if (a.mode === "custom" && js(a) === o && cm(am(l), s))
      return l.id;
  }
  return null;
}
function um(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function Ag(n) {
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
  version: jo,
  layout: null,
  activePresetId: null,
  presets: []
});
function Ig() {
  return fo();
}
function Ws(n) {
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
function Dg(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return fo();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return fo();
  const t = e, r = Ws(t.layout), i = [], o = /* @__PURE__ */ new Set([en]);
  if (Array.isArray(t.presets))
    for (const a of t.presets) {
      if (!a || typeof a != "object") continue;
      const u = a;
      if (typeof u.id != "string" || !u.id || o.has(u.id) || typeof u.name != "string" || !u.name.trim() || u.name.trim().toLowerCase() === hr.toLowerCase()) continue;
      const c = Ws(u.layout);
      c && (o.add(u.id), i.push({ id: u.id, name: u.name.trim(), layout: c }));
    }
  const s = t.activePresetId, l = typeof s == "string" && (s === en || i.some((a) => a.id === s)) ? s : null;
  return { version: jo, layout: r, activePresetId: l, presets: i };
}
function $g(n) {
  const e = {
    version: jo,
    layout: n.layout ? Ei(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Ei(t.layout) }))
  };
  return JSON.stringify(e);
}
function Lg(n) {
  var o, s;
  const e = (l) => encodeURIComponent(l || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${Zp}:${t}:${r}:${i}`;
}
function zg(n, e, t) {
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
function dm({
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
  const { resolved: u, moveColumn: c, reorderColumn: d } = n, f = N(null), p = Xe(() => new Set(u.lockedKeys), [u.lockedKeys]), m = Xe(() => new Set(u.frozenKeys), [u.frozenKeys]), g = u.visibleKeys.length, v = Xe(() => tm(u), [u]), y = Xe(() => {
    if (!r.trim()) return v;
    const F = new Set(
      um(u.ordered.map((H) => H.spec), r).map((H) => H.key)
    );
    return v.map((H) => ({ ...H, columns: H.columns.filter((re) => F.has(re.spec.key)) })).filter((H) => H.columns.length > 0);
  }, [v, u.ordered, r]), x = oe((L, F) => {
    if (p.has(L)) return !1;
    const H = mr(u, L), re = H.indexOf(L), te = re + F;
    return re >= 0 && te >= 0 && te < H.length;
  }, [p, u]), C = N(/* @__PURE__ */ new Map()), w = N(/* @__PURE__ */ new Map()), M = oe((L) => C.current.get(L) ?? null, []), [S, D] = ee(null), _ = oe((L, F) => {
    if (d) {
      d(L, F);
      return;
    }
    const H = nm(u, L, F);
    H < 0 || D({ key: L, targetIndex: H, lastLayout: null, lastIndex: null });
  }, [d, u]);
  ce(() => {
    if (!S || S.lastLayout === u.layout) return;
    const F = mr(u, S.key).indexOf(S.key);
    if (F < 0) {
      D(null);
      return;
    }
    if (S.lastIndex !== null && F === S.lastIndex) {
      D(null);
      return;
    }
    const H = rm(u, S.key, S.targetIndex);
    if (H === 0) {
      D(null);
      return;
    }
    D({ ...S, lastLayout: u.layout, lastIndex: F }), c(S.key, H);
  }, [S, u, c]);
  const [k, K] = ee(null);
  ce(() => {
    if (!k) return;
    const L = w.current.get(k);
    if (!L) {
      K(null);
      return;
    }
    L.focus({ preventScroll: !0 }), K(null);
  }, [k, u.visibleKeys]);
  const P = Xe(() => y.flatMap(
    (L) => L.columns.map((F) => ({
      key: F.spec.key,
      zone: L.zone,
      draggable: !p.has(F.spec.key)
    }))
  ), [y, p]), j = Fp({
    rows: P,
    rowElement: M,
    onReorder: _
  });
  return /* @__PURE__ */ R(
    "div",
    {
      role: "tabpanel",
      id: e,
      "aria-labelledby": t,
      className: "space-y-3",
      children: [
        /* @__PURE__ */ h("p", { className: "text-[11px] text-[color:var(--ui-text-muted)]", children: "Drag the grip to reorder within a zone, or focus it and press ↑/↓. Check a column to show it; hidden columns stay listed here in place. Escape cancels a drag." }),
        /* @__PURE__ */ h("div", { className: "flex flex-wrap items-center gap-2", children: /* @__PURE__ */ R("div", { className: "relative min-w-[180px] flex-1", children: [
          /* @__PURE__ */ h(Ar, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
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
        /* @__PURE__ */ R("div", { className: "rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-band)] p-2.5 space-y-2", "data-glide-save-preset": !0, children: [
          /* @__PURE__ */ R("div", { className: "flex flex-wrap items-end gap-2", children: [
            /* @__PURE__ */ R("label", { className: "min-w-[180px] flex-1", children: [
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
              st,
              {
                variant: "solid",
                onClick: a,
                disabled: !o.trim(),
                icon: /* @__PURE__ */ h(An, { className: "w-3.5 h-3.5 shrink-0" }),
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
        /* @__PURE__ */ h("div", { className: "max-h-[min(46vh,440px)] overflow-y-auto rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", "data-glide-column-list": !0, children: y.length === 0 ? /* @__PURE__ */ h("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: r.trim() ? `No columns match “${r.trim()}”.` : "No columns." }) : y.map((L) => /* @__PURE__ */ R(ot.Fragment, { children: [
          /* @__PURE__ */ h(
            "div",
            {
              "data-glide-zone": L.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: L.label
            }
          ),
          L.columns.map((F) => {
            const H = F.spec.key, re = F.spec.label, te = F.visible, O = p.has(H), $ = m.has(H), E = te && g <= 1, ne = j.draggingKey === H;
            return /* @__PURE__ */ R(
              "div",
              {
                ref: (T) => {
                  T ? C.current.set(H, T) : C.current.delete(H);
                },
                "data-glide-order-row": H,
                "data-glide-column-row": H,
                "data-column-zone": L.zone,
                "data-column-visible": te ? "true" : "false",
                "data-dragging": ne ? "true" : void 0,
                "data-drop-target": j.draggingKey && j.overKey === H ? "true" : void 0,
                style: j.rowStyle(H),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${ne ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : te ? "" : "opacity-60"}`,
                children: [
                  O ? /* @__PURE__ */ h("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ h(
                    zp,
                    {
                      ref: (T) => {
                        T ? w.current.set(H, T) : w.current.delete(H);
                      },
                      label: re,
                      ...j.gripProps(H),
                      onKeyDown: (T) => {
                        if (T.key !== "ArrowUp" && T.key !== "ArrowDown") return;
                        T.preventDefault(), T.stopPropagation();
                        const V = T.key === "ArrowUp" ? -1 : 1;
                        x(H, V) && (c(H, V), K(H));
                      }
                    }
                  ),
                  O ? /* @__PURE__ */ R("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ h("span", { className: "truncate", title: re, children: re }),
                    F.spec.group && /* @__PURE__ */ h("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: F.spec.group })
                  ] }) : /* @__PURE__ */ h(
                    kl,
                    {
                      variant: "plain",
                      checked: te,
                      disabled: E,
                      onChange: (T) => n.toggleColumn(H, T),
                      label: /* @__PURE__ */ R("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ h("span", { className: `truncate ${te ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: re, children: re }),
                        F.spec.group && /* @__PURE__ */ h("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: F.spec.group }),
                        !te && /* @__PURE__ */ h("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  O ? /* @__PURE__ */ R("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ h(gc, { className: "w-3 h-3" }),
                    " Pinned"
                  ] }) : F.spec.identity && /* @__PURE__ */ h(
                    st,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: $,
                      disabled: !te,
                      onClick: () => n.setFrozen(H, !$),
                      "aria-label": $ ? `Unfreeze ${re}` : `Freeze ${re}`,
                      title: $ ? `Unfreeze ${re}` : `Freeze ${re}`,
                      children: $ ? /* @__PURE__ */ h(yc, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ h(bc, { className: "w-3.5 h-3.5" })
                    }
                  )
                ]
              },
              H
            );
          })
        ] }, L.zone)) })
      ]
    }
  );
}
function fm({ open: n, onClose: e, model: t, theme: r }) {
  const { specs: i, resolved: o, presets: s, activePresetId: l, canResetWidths: a } = t, [u, c] = ee("columns"), [d, f] = ee(""), [p, m] = ee(""), [g, v] = ee(null), [y, x] = ee(null), [C, w] = ee(""), [M, S] = ee(null), D = N({ columns: null, presets: null }), _ = sr(), k = l ?? (o.layout.mode === "all" ? en : null), K = Xe(() => Qa(s), [s]), P = o.hiddenCount, j = o.visibleKeys.length;
  ce(() => {
    n && (c("columns"), f(""), m(""), v(null), x(null), w(""), S(null));
  }, [n]);
  const L = [
    { id: "columns", label: "Columns" },
    { id: "presets", label: "Presets" }
  ], F = oe((E, ne) => {
    var ae;
    if (E.key !== "ArrowRight" && E.key !== "ArrowLeft" && E.key !== "Home" && E.key !== "End") return;
    E.preventDefault();
    let T = ne;
    E.key === "ArrowRight" ? T = (ne + 1) % L.length : E.key === "ArrowLeft" ? T = (ne - 1 + L.length) % L.length : E.key === "Home" ? T = 0 : T = L.length - 1;
    const V = L[T].id;
    c(V), (ae = D.current[V]) == null || ae.focus();
  }, [L.length]), H = oe(() => {
    const E = p.trim(), ne = Hs(E, s, { allowExistingUpdate: !0 });
    if (ne) {
      v(ne);
      return;
    }
    t.savePreset(E), v(null), m("");
  }, [t, s, p]), re = oe((E) => {
    S(null), x(E.id), w(E.name);
  }, []), te = oe(() => {
    x(null), w(""), S(null);
  }, []), O = oe(() => {
    if (!y) return;
    const E = Hs(C, s, { excludeId: y });
    if (E) {
      S(E);
      return;
    }
    t.renamePreset(y, C.trim()), S(null), x(null), w("");
  }, [t, s, C, y]), $ = /* @__PURE__ */ R(Ou, { children: [
    /* @__PURE__ */ h(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": P,
        children: P > 0 ? `${P} hidden · ${j} of ${i.length} columns shown` : `${i.length} column${i.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ h(Cr, { variant: "hero", onClick: e, children: "Done" })
  ] });
  return /* @__PURE__ */ h(
    Dl,
    {
      open: n,
      onClose: e,
      title: "Manage columns…",
      icon: /* @__PURE__ */ h(Xs, { className: "w-4 h-4" }),
      width: "max-w-[720px]",
      theme: r,
      footer: $,
      children: /* @__PURE__ */ R("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, "data-glide-manager-tab": u, children: [
        u === "columns" && /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ h(
            st,
            {
              variant: "outline",
              onClick: () => t.showAll(),
              disabled: P === 0 && o.layout.mode === "all",
              icon: /* @__PURE__ */ h(oi, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ h(
            st,
            {
              variant: "outline",
              onClick: () => t.resetOrder(),
              icon: /* @__PURE__ */ h(Ir, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Reset order"
            }
          ),
          a && /* @__PURE__ */ h(
            st,
            {
              variant: "outline",
              onClick: () => t.resetWidths(),
              icon: /* @__PURE__ */ h(Ir, { className: "w-3.5 h-3.5 shrink-0" }),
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
            children: L.map((E, ne) => {
              const T = u === E.id;
              return /* @__PURE__ */ h(
                "button",
                {
                  ref: (V) => {
                    D.current[E.id] = V;
                  },
                  type: "button",
                  role: "tab",
                  id: `${_}-tab-${E.id}`,
                  "aria-selected": T,
                  "aria-controls": `${_}-panel-${E.id}`,
                  tabIndex: T ? 0 : -1,
                  onClick: () => c(E.id),
                  onKeyDown: (V) => F(V, ne),
                  className: `rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${T ? "bg-[var(--ui-item-active-bg)] text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                  children: E.label
                },
                E.id
              );
            })
          }
        ),
        u === "columns" && /* @__PURE__ */ h(
          dm,
          {
            model: t,
            panelId: `${_}-panel-columns`,
            labelledBy: `${_}-tab-columns`,
            query: d,
            onQueryChange: f,
            presetName: p,
            onPresetNameChange: (E) => {
              m(E), g && v(null);
            },
            presetError: g,
            onSavePreset: H
          }
        ),
        u === "presets" && /* @__PURE__ */ R(
          "div",
          {
            role: "tabpanel",
            id: `${_}-panel-presets`,
            "aria-labelledby": `${_}-tab-presets`,
            className: "space-y-3",
            children: [
              M && /* @__PURE__ */ h(
                "p",
                {
                  role: "alert",
                  "data-glide-preset-error": !0,
                  className: "text-[11px] text-[color:var(--ui-danger-text)]",
                  children: M
                }
              ),
              /* @__PURE__ */ h("div", { className: "rounded-md border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]", children: K.map((E) => {
                const ne = k === E.id, T = y === E.id, V = !!E.builtin;
                return /* @__PURE__ */ h(
                  "div",
                  {
                    "data-glide-preset-row": E.id,
                    "data-preset-active": ne ? "true" : "false",
                    className: "flex flex-wrap items-center gap-2 px-3 py-2 text-xs",
                    children: T ? /* @__PURE__ */ R(at, { children: [
                      /* @__PURE__ */ h(
                        "input",
                        {
                          type: "text",
                          value: C,
                          onChange: (ae) => {
                            w(ae.target.value), M && S(null);
                          },
                          onKeyDown: (ae) => {
                            ae.key === "Enter" && (ae.preventDefault(), O()), ae.key === "Escape" && (ae.preventDefault(), ae.stopPropagation(), te());
                          },
                          "aria-label": `Rename ${E.name}`,
                          className: `min-w-[140px] flex-1 ${Kn("sm")}`,
                          autoFocus: !0
                        }
                      ),
                      /* @__PURE__ */ h(st, { variant: "solid", size: "minimal", onClick: O, disabled: !C.trim(), children: "Save" }),
                      /* @__PURE__ */ h(st, { variant: "subtle", size: "minimal", onClick: te, children: "Cancel" })
                    ] }) : /* @__PURE__ */ R(at, { children: [
                      /* @__PURE__ */ R("span", { className: "flex min-w-0 flex-1 items-center gap-1.5", children: [
                        /* @__PURE__ */ h("span", { className: "truncate font-medium text-[color:var(--ui-text-strong)]", children: E.name }),
                        V && /* @__PURE__ */ h("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Built-in" }),
                        ne && /* @__PURE__ */ h("span", { className: "shrink-0 rounded bg-[var(--ui-item-active-bg)] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-strong)]", children: "Active" })
                      ] }),
                      /* @__PURE__ */ h(
                        st,
                        {
                          variant: ne ? "subtle" : "outline",
                          size: "minimal",
                          onClick: () => t.applyPreset(E.id),
                          disabled: ne,
                          icon: ne ? /* @__PURE__ */ h(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                          children: ne ? "Applied" : "Apply"
                        }
                      ),
                      !V && /* @__PURE__ */ R(at, { children: [
                        /* @__PURE__ */ h(
                          st,
                          {
                            variant: "subtle",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => re(E),
                            "aria-label": `Rename ${E.name}`,
                            title: `Rename ${E.name}`,
                            children: /* @__PURE__ */ h(Us, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ h(
                          st,
                          {
                            variant: "danger-ghost",
                            size: "minimal",
                            iconOnly: !0,
                            onClick: () => t.deletePreset(E.id),
                            "aria-label": `Delete ${E.name}`,
                            title: `Delete ${E.name}`,
                            children: /* @__PURE__ */ h(ui, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ] })
                  },
                  E.id
                );
              }) })
            ]
          }
        )
      ] })
    }
  );
}
function qs() {
  const n = Hr(Co());
  return /* @__PURE__ */ h(Ge.Separator, { className: n.separator });
}
function Pg({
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
  const c = Kt(), d = i ?? ((c == null ? void 0 : c.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [p, m] = ee(!1), [g, v] = ee(!1), y = N(null), { resolved: x, presets: C, activePresetId: w, canResetWidths: M } = n, S = x.hiddenCount, D = Xe(() => Qa(C), [C]), _ = w ?? (x.layout.mode === "all" ? en : null), k = S > 0 ? /* @__PURE__ */ h(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: S
    }
  ) : null, K = S > 0 ? `${a} — ${S} hidden` : a, P = oe(() => {
    m(!1), v(!0);
  }, []), j = oe(() => {
    var H;
    const F = (H = y.current) == null ? void 0 : H.querySelector('button, [role="button"]');
    F == null || F.focus(), P();
  }, [P]), L = t ? /* @__PURE__ */ R(
    st,
    {
      theme: f,
      variant: "subtle",
      title: K,
      "aria-label": K,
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
  ) : /* @__PURE__ */ R(
    st,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: K,
      "aria-label": K,
      icon: /* @__PURE__ */ h(oi, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        k,
        /* @__PURE__ */ h(un, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ R("span", { ref: y, className: `inline-flex ${l}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": u, children: [
    /* @__PURE__ */ R(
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
              onClick: j,
              icon: /* @__PURE__ */ h(Xs, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: S > 0 ? /* @__PURE__ */ R("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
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
                n.resetOrder(), M && n.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ h(Ir, { className: "w-3.5 h-3.5 shrink-0" }),
              children: M ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ h(qs, {}),
          /* @__PURE__ */ h(Al, { id: "glide-column-views", label: "Column views", width: "w-64", children: D.map((F) => {
            const H = _ === F.id;
            return /* @__PURE__ */ h(
              Qn,
              {
                selected: H,
                onClick: () => {
                  n.applyPreset(F.id), m(!1);
                },
                trailing: H ? /* @__PURE__ */ h(An, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: F.name
              },
              F.id
            );
          }) }),
          e ? /* @__PURE__ */ R(at, { children: [
            /* @__PURE__ */ h(qs, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ h(
      fm,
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
  st as Button,
  gg as CardSection,
  ko as CheckMark,
  kl as Checkbox,
  Zm as Checklist,
  cg as ChromeHeader,
  ag as ContentRow,
  Hm as ContextMenu,
  jm as ContextMenuDivider,
  _m as ContextMenuItem,
  Wm as ContextMenuSub,
  Ua as DRAG_ACTIVATION_DISTANCE,
  ou as DROPDOWN_MAX_HEIGHT,
  Xm as DatePicker,
  Vm as DialogProvider,
  zp as DragGrip,
  Qn as DropdownItem,
  jr as DropdownMenu,
  Al as DropdownSubmenu,
  So as DropdownThemeContext,
  Ep as FONTS,
  eg as FloatingChrome,
  Gm as FloatingToggle,
  Rp as FontMenu,
  pg as FormatToolbar,
  Zp as GLIDE_COLUMN_STORE_PREFIX,
  jo as GLIDE_COLUMN_STORE_VERSION,
  fm as GlideColumnManagerDialog,
  Pg as GlideViewMenu,
  Ye as IS_COARSE,
  eu as IS_TOUCH_CAPABLE,
  Km as ItemManagerDropdown,
  Um as LongPressMenuProvider,
  Rn as MORPH_EASE,
  Lt as MORPH_MS,
  go as MORPH_OPACITY_MS,
  _r as MenuHighlightContext,
  El as MenuSearchContext,
  Dl as Modal,
  Ou as ModalFooter,
  Cr as ModalFooterButton,
  yg as MorphActionField,
  Kp as MorphSearchField,
  wl as NO_SELECTION_IDS,
  mg as NumberInput,
  bg as PickerField,
  Am as PopoutWindowContext,
  hg as RICH_TEXT_STATE_IDLE,
  Qm as RadioList,
  Tp as RichTextEditor,
  Dp as SCRUB_PX_PER_STEP,
  Wp as SearchMenu,
  lg as SectionHeader,
  sg as Seg,
  gi as SelectionCheck,
  xl as SelectionContext,
  Cl as SelectionFooter,
  ug as StructureControls,
  Eo as SubmenuContext,
  Bm as TAB_PILL,
  cd as TB_BTN,
  Xr as TB_BTN_ICON,
  ud as TB_DANGER,
  Ol as TB_DIVIDER,
  dd as TB_INPUT,
  og as TB_NUM,
  hd as TB_PICKER,
  tg as TB_ROW_LABEL,
  fd as TB_SEG,
  ng as TB_TOGGLE,
  ig as TB_TOGGLE_OFF,
  rg as TB_TOGGLE_ON,
  Sl as TabFace,
  Om as ThemeProvider,
  Fm as ThemeScope,
  bp as Token,
  yp as TokenChipView,
  Zr as ToolButton,
  Gn as Tooltip,
  yo as ZOOM_FROM,
  Rg as activeGlideColumnPresetId,
  Mg as applyGlideColumnPreset,
  jp as buildSearchMenuRows,
  om as builtInAllColumnsPreset,
  du as buttonCloudOf,
  Ho as clampNumber,
  iu as cloneOverlayClose,
  Y as coarsePx,
  vu as countHidden,
  Fs as defaultGlideColumnLayout,
  Eg as deleteGlideColumnPreset,
  Ig as emptyGlideColumnStore,
  fg as escapeHtml,
  Os as formatPickerValues,
  tl as getCoarseScale,
  Hr as getDropdownClasses,
  zm as getHardwareKeyboard,
  Lm as getLastPointerType,
  sm as glideColumnPresetList,
  nm as glideColumnReorderTargetIndex,
  Lg as glideColumnStoreKey,
  mr as glideColumnZoneKeys,
  Fr as glideColumnZoneOfKey,
  tm as glideColumnZones,
  Hs as glidePresetNameError,
  am as glidePresetWidths,
  Ag as groupGlideColumns,
  Qo as groupSelectionState,
  Jp as hasPickerMatch,
  Kn as inputCls,
  Pp as isDragActivated,
  an as isImeConfirm,
  Vu as isInteractiveElement,
  Im as isPhoneViewport,
  eo as isTouchLike,
  Vp as lastPickerSegment,
  _p as matchSearchItem,
  gl as menuAttributesOf,
  Di as menuThemeOf,
  kg as moveGlideColumn,
  Ls as nearestDragTarget,
  sl as nearestOverlayOrigin,
  rm as nextGlideColumnMove,
  Wo as normalizeGlideColumnSpecs,
  Va as normalizeSpaces,
  Zt as orderByCatalogue,
  nr as overlayMorphEnabled,
  Dg as parseGlideColumnStore,
  Hp as parseSearchTags,
  Up as pickerCommittedKeys,
  Mn as pickerItemKey,
  Za as pickerItemLabel,
  qp as pickerSegments,
  ru as playOverlayClose,
  nu as playOverlayOpen,
  Is as preprocessTokenHtml,
  Qa as presetListFor,
  zg as remapGlideSpan,
  Tg as renameGlideColumnPreset,
  im as reorderGlideColumn,
  Cg as resetGlideColumnOrder,
  tn as resolveGlideColumns,
  Ti as resolvePickerSegment,
  Ps as resolvePickerText,
  wg as revealGlideColumns,
  bn as revealRowInScroller,
  cl as safeAreaInsets,
  Pn as sameSelection,
  pp as sanitizeRichText,
  Ng as saveGlideColumnPreset,
  $p as scrubbedValue,
  um as searchGlideColumns,
  Xa as searchMenuContent,
  uu as segModeOf,
  $g as serializeGlideColumnStore,
  Dm as setCoarseScale,
  Sg as setGlideColumnFrozen,
  Zo as setSelected,
  em as showAllGlideColumns,
  vg as snapshotGlideColumnLayout,
  Ip as steppedValue,
  dg as stripRichText,
  mp as stripTokenWrappers,
  xg as toggleGlideColumn,
  bu as toggleSelected,
  Gp as unknownPickerValues,
  $m as useCoarse,
  bo as useCoarseItemTap,
  tt as useCoarseScale,
  En as useCoarseSize,
  mo as useCurrentDocument,
  Kr as useCurrentWindow,
  qm as useDialog,
  ul as useDropdownPosition,
  Co as useDropdownTheme,
  Pm as useHardwareKeyboard,
  $l as useInputSize,
  To as useItemSize,
  Kt as useKitTheme,
  tu as useLastPointerType,
  Ym as useLongPressOptOut,
  Mo as useMenuHighlight,
  Du as useMenuSearch,
  Ii as useOverlayMorph,
  po as usePopoutWindow,
  gr as usePortalTarget,
  yl as useRevealRowOnOpen,
  vl as useSelection,
  xu as useSelectionContext,
  ad as useSlidingPill,
  Jm as useTouchMode,
  Fp as useVerticalDragReorder,
  Op as verticalDragTransforms,
  al as visualViewportBox
};
