"use client";
var rd = Object.defineProperty;
var id = (t, e, n) => e in t ? rd(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var eo = (t, e, n) => id(t, typeof e != "symbol" ? e + "" : e, n);
import { jsx as p, jsxs as $, Fragment as Nt } from "react/jsx-runtime";
import At, { useContext as Hn, createContext as _n, useState as oe, useEffect as fe, useRef as N, useCallback as te, useLayoutEffect as lt, useMemo as je, useId as Mr, useImperativeHandle as Ps } from "react";
import * as yt from "@radix-ui/react-dropdown-menu";
import { Minus as od, Check as hr, Search as Ni, X as $r, Pencil as sd, CopyPlus as Al, Trash2 as ps, RotateCcw as ei, Plus as Bo, ChevronRight as ko, ChevronLeft as Rl, ArrowUp as ad, ArrowDown as ld, ChevronDown as Pn, Underline as cd, Strikethrough as ud, RemoveFormatting as dd, Link as fd, ChevronUp as hd, GripVertical as pd, Info as md, Anchor as gd, Eye as yo, Lock as yd, PinOff as vd, Pin as bd, Columns3 as Il, Copy as $l, BookOpen as xd, CornerDownLeft as Aa } from "lucide-react";
import { computePosition as Dl, offset as zs, flip as Os, shift as Fs, size as wd, autoUpdate as Ll, arrow as kd, useFloating as Sd } from "@floating-ui/react-dom";
import { createPortal as zi, flushSync as Cd } from "react-dom";
import * as yr from "@radix-ui/react-dialog";
import { mergeAttributes as Nd, ReactNodeViewRenderer as Md, NodeViewWrapper as Td, useEditor as Ed, EditorContent as Ad } from "@tiptap/react";
import { PluginKey as $n, Plugin as Wn, Selection as Yr, TextSelection as sn, NodeSelection as mn, AllSelection as Rd } from "@tiptap/pm/state";
import { DecorationSet as yi, Decoration as Pl } from "@tiptap/pm/view";
import Id from "@tiptap/starter-kit";
import $d from "@tiptap/extension-placeholder";
import { TextStyle as Dd, FontFamily as Ld, FontSize as Pd } from "@tiptap/extension-text-style";
import zd from "@tiptap/extension-color";
import Od from "@tiptap/extension-link";
import Fd from "@tiptap/extension-underline";
import Bd from "@tiptap/suggestion";
import { Mention as Kd } from "@tiptap/extension-mention";
import { createRoot as Hd } from "react-dom/client";
const _d = "[data-modal-stack]", Wd = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', ms = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', jd = 2, qd = 4, So = /* @__PURE__ */ new WeakMap();
function Co(t) {
  if (!t || typeof t != "object") return !1;
  const e = t;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function kn(t) {
  if (!Co(t)) return !1;
  const e = t.ownerDocument.defaultView;
  if (e && typeof e.HTMLElement == "function")
    try {
      return t instanceof e.HTMLElement;
    } catch {
      return !1;
    }
  const n = t;
  return typeof n.focus == "function" && "style" in n;
}
function Jn(t) {
  var r;
  if (!kn(t) || !t.isConnected) return !1;
  const e = t.ownerDocument;
  if (!e || t === e.body || t === e.documentElement) return !1;
  try {
    if (t.matches(":disabled") || t.closest('[hidden], [inert], [aria-hidden="true"]')) return !1;
  } catch {
    return !1;
  }
  const n = (r = e.defaultView) == null ? void 0 : r.getComputedStyle(t);
  return n && (n.display === "none" || n.visibility === "hidden") ? !1 : t.getClientRects().length > 0;
}
function gr(t, e) {
  if (!Jn(t)) return !1;
  try {
    t.focus();
  } catch {
    return !1;
  }
  return e.activeElement === t;
}
function Mi(t) {
  if (!kn(t) || !t.isConnected) return { next: [], prev: [] };
  const e = t.ownerDocument, n = Array.from(e.querySelectorAll(ms)).filter((o) => kn(o) && o !== t && !t.contains(o) && Jn(o)), r = [], i = [];
  for (const o of n) {
    const s = t.compareDocumentPosition(o);
    s & qd ? r.push(o) : s & jd && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Vd(t) {
  let e = null;
  if (Co(t))
    e = t;
  else if (t && typeof t == "object") {
    const r = t.parentElement;
    Co(r) && (e = r);
  }
  if (!e) return null;
  const n = e.closest(Wd);
  return kn(n) ? n : kn(e) ? e : null;
}
function Yd(t) {
  return So.get(t);
}
function Ud() {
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
function Oi(t) {
  let e = t ? Yd(t) : void 0;
  if (e || (e = Ud(), t && So.set(t, e)), !t || typeof t.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const n = (a) => ({
    el: a,
    seq: ++e.seq,
    ...Mi(a)
  }), r = (a) => {
    e.lastRestore = null;
    const l = Vd(a.target);
    e.pointer = l ? n(l) : null;
  }, i = (a) => {
    const l = a.target;
    kn(l) && l !== t.body && (e.lastRestore = null, e.focused = n(l));
  }, o = () => Jd(t);
  t.addEventListener("pointerdown", r, !0), t.addEventListener("click", r, !0), t.addEventListener("focusin", i, !0);
  const s = t.defaultView;
  return s == null || s.addEventListener("pagehide", o), s == null || s.addEventListener("beforeunload", o), e.cleanup = () => {
    t.removeEventListener("pointerdown", r, !0), t.removeEventListener("click", r, !0), t.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("pagehide", o), s == null || s.removeEventListener("beforeunload", o);
  }, e;
}
function Jd(t) {
  var n;
  if (!t) return;
  const e = So.get(t);
  if (e)
    try {
      (n = e.cleanup) == null || n.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, So.delete(t);
    }
}
typeof document < "u" && Oi(document);
function Gd(t, e) {
  var d, f;
  const n = Oi(t), r = (h) => kn(h) && kn(e) && e.contains(h), i = kn(t.activeElement) && !r(t.activeElement) ? t.activeElement : null, o = i && Jn(i) ? i : null, s = i ? ((d = n.focused) == null ? void 0 : d.el) === i ? n.focused.seq : ((f = n.pointer) == null ? void 0 : f.el) === i ? n.pointer.seq : 0 : 0, a = [n.pointer, n.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, c = [], u = [];
  return a && a.seq > s ? Jn(a.el) ? (l = a.el, { next: c, prev: u } = Mi(l)) : (c = a.next, u = a.prev) : o ? (l = o, { next: c, prev: u } = Mi(l)) : a && (c = a.next, u = a.prev), { doc: t, opener: l, next: c, prev: u, openSeq: ++n.openSeq };
}
function Xd(t, e) {
  const n = t.doc, r = Oi(n), i = kn(n.activeElement) ? n.activeElement : null, o = !!i && Co(e) && e.contains(i), s = i && !o && Jn(i) ? i : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && t.openSeq < f.openSeq)) return "kept";
  }
  const a = (f) => (r.lastRestore = { el: f, openSeq: t.openSeq }, "restored");
  if (gr(t.opener, n)) return a(t.opener);
  for (const f of t.next)
    if (gr(f, n)) return a(f);
  for (const f of t.prev)
    if (gr(f, n)) return a(f);
  const l = Array.from(n.querySelectorAll(_d)).filter((f) => kn(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === n), c = l[l.length - 1] ?? null;
  if (c) {
    const f = Array.from(c.querySelectorAll(ms)).find(Jn) ?? null;
    if (gr(f, n)) return a(f);
    if (Jn(c) && gr(c, n)) return a(c);
  }
  const u = n.querySelector('main, [role="main"]');
  if (kn(u) && Jn(u)) {
    if (gr(u, n)) return a(u);
    const h = !u.hasAttribute("tabindex");
    h && (u.setAttribute("tabindex", "-1"), u.setAttribute("data-focus-fallback", ""));
    let m = !1;
    try {
      u.focus(), m = n.activeElement === u;
    } catch {
      m = !1;
    }
    if (m)
      return h && u.addEventListener("blur", () => {
        u.removeAttribute("tabindex"), u.removeAttribute("data-focus-fallback");
      }, { once: !0 }), a(u);
    h && (u.removeAttribute("tabindex"), u.removeAttribute("data-focus-fallback"));
  }
  const d = Array.from(n.querySelectorAll(ms)).find(Jn) ?? null;
  return gr(d, n) ? a(d) : "none";
}
const Bs = _n(null), Qd = Bs.Provider;
function Zd({ value: t, children: e }) {
  return t != null && t.document && Oi(t.document), /* @__PURE__ */ p(Qd, { value: t, children: e });
}
const eb = Object.assign(Bs, {
  Provider: Zd
});
function Ks() {
  const t = Hn(Bs);
  return t != null && t.document && Oi(t.document), t;
}
function Dr() {
  const t = Ks();
  return t ? t.document.body : null;
}
function Fi() {
  const t = Ks();
  return t ? t.document : typeof document < "u" ? document : null;
}
function Ko() {
  return Ks() ?? (typeof window < "u" ? window : null);
}
const li = typeof window < "u", nt = li && window.matchMedia("(pointer: coarse)").matches, ef = li && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function tb() {
  return li && window.matchMedia("(max-width: 600px)").matches;
}
let Ho = 0.5;
const Ti = /* @__PURE__ */ new Set();
function nb(t) {
  Ho = Math.max(0, Math.min(1, t)), Ti.forEach((e) => e());
}
function Hs() {
  return Ho;
}
function rb() {
  const [, t] = oe(0);
  return fe(() => {
    const e = () => t((n) => n + 1);
    return Ti.add(e), () => {
      Ti.delete(e);
    };
  }, []), nt && Ho > 0;
}
function Mt() {
  const [, t] = oe(0);
  return fe(() => {
    const e = () => t((n) => n + 1);
    return Ti.add(e), () => {
      Ti.delete(e);
    };
  }, []), Ho;
}
function ne(t, e, n) {
  return nt ? Math.round(t + (e - t) * n) : t;
}
function ur(t, e) {
  const n = Mt();
  return nt && n > 0 ? {
    padding: `${ne(t.py, e.py, n)}px ${ne(t.px, e.px, n)}px`,
    fontSize: `${ne(t.fs, e.fs, n)}px`
  } : { padding: `${t.py}px ${t.px}px`, fontSize: `${t.fs}px` };
}
function Bi() {
  const t = Mt(), e = nt && t > 0;
  return {
    box: e ? ne(28, 36, t) : 20,
    icon: e ? ne(16, 20, t) : 14
  };
}
function gs(t) {
  return t === "touch" || t === "pen";
}
let _r = null;
const ys = /* @__PURE__ */ new Set();
li && window.addEventListener("pointerdown", (t) => {
  _r = t.pointerType, ys.forEach((e) => e());
}, !0);
function ib() {
  return _r;
}
function tf() {
  const [, t] = oe(0), e = N(_r);
  return fe(() => {
    const n = () => {
      e.current !== _r && (e.current = _r, t((r) => r + 1));
    };
    return ys.add(n), () => {
      ys.delete(n);
    };
  }, []), _r;
}
const zl = ["(any-hover: hover)", "(any-pointer: fine)"];
function Ol() {
  return li ? zl.some((t) => window.matchMedia(t).matches) : !1;
}
let No = Ol();
const vs = /* @__PURE__ */ new Set();
function Ra(t) {
  No !== t && (No = t, vs.forEach((e) => e()));
}
var El;
if (li) {
  const t = () => Ra(Ol());
  for (const s of zl) {
    const a = window.matchMedia(s);
    (El = a.addEventListener) == null || El.call(a, "change", t);
  }
  window.addEventListener("focus", t), document.addEventListener("visibilitychange", t);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && t();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Ra(!0));
  });
  let n = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (s) => {
    s.pointerType !== "pen" || s.button !== 0 || (n = { x: s.clientX, y: s.clientY });
  }, !0), window.addEventListener("pointerup", (s) => {
    if (s.pointerType !== "pen") return;
    const a = n;
    if (n = null, !a || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 8) return;
    const l = s.target;
    if (!l || !l.isConnected) return;
    if (l instanceof HTMLInputElement && o.has(l.type)) {
      try {
        l.showPicker();
      } catch {
      }
      return;
    }
    const c = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    c[i] = !0, r = { x: s.clientX, y: s.clientY, time: Date.now() }, l.dispatchEvent(c);
  }, !0), window.addEventListener("click", (s) => {
    s[i] || r && Date.now() - r.time < 1e3 && Math.hypot(s.clientX - r.x, s.clientY - r.y) < 12 && (s.preventDefault(), s.stopPropagation());
  }, !0);
}
function ob() {
  return No;
}
function sb() {
  const [, t] = oe(0);
  return fe(() => {
    const e = () => t((n) => n + 1);
    return vs.add(e), () => {
      vs.delete(e);
    };
  }, []), No;
}
const an = 220, fr = "cubic-bezier(0.32, 0.72, 0, 1)", _s = 170, kr = 0.94, nf = ["data-theme", "data-mode", "data-accent", "data-surface", "data-context"];
function Fl(t) {
  if (!t || t === "none") return [1, 0, 0, 1, 0, 0];
  const e = t.match(/^matrix\(([^)]+)\)$/);
  if (!e) return [1, 0, 0, 1, 0, 0];
  const n = e[1].split(",").map(Number);
  return n.length !== 6 || n.some((r) => !Number.isFinite(r)) ? [1, 0, 0, 1, 0, 0] : n;
}
function Bl(t) {
  if (!t || t === "none") return !0;
  const [e, n, r, i, o, s] = Fl(t);
  return Math.abs(e - 1) < 5e-4 && Math.abs(n) < 5e-4 && Math.abs(r) < 5e-4 && Math.abs(i - 1) < 5e-4 && Math.abs(o) < 5e-4 && Math.abs(s) < 5e-4;
}
function vi(t) {
  if (!t) return null;
  try {
    const e = t();
    return e ? { left: e.left, top: e.top, width: e.width, height: e.height } : null;
  } catch {
    return null;
  }
}
function rf(t) {
  const e = t.offsetWidth, n = t.offsetHeight;
  if (e <= 0 && n <= 0) return null;
  const r = getComputedStyle(t);
  if (r.visibility === "hidden") return null;
  const i = t.getBoundingClientRect();
  if (i.width <= 0 && i.height <= 0) return null;
  const [o, s, a, l, c, u] = Fl(r.transform), d = r.transformOrigin.split(" ").map(parseFloat), f = Number.isFinite(d[0]) ? d[0] : 0, h = Number.isFinite(d[1]) ? d[1] : 0, m = f - (o * f + a * h) + c, g = h - (s * f + l * h) + u;
  return {
    left: i.left - m,
    top: i.top - g,
    width: e,
    height: n
  };
}
function of(t) {
  const e = t.parentElement, n = {};
  let r = e;
  for (; r && r !== t.ownerDocument.documentElement; ) {
    for (const i of nf)
      !(i in n) && r.hasAttribute(i) && (n[i] = r.getAttribute(i) ?? "");
    r = r.parentElement;
  }
  return {
    ancestorClass: (e == null ? void 0 : e.getAttribute("class")) ?? "",
    ancestorAttrs: n
  };
}
function es(t, e) {
  if (!t.isConnected) return null;
  const n = rf(t);
  if (!n) return null;
  const r = getComputedStyle(t), i = parseFloat(r.opacity), o = Array.from(t.querySelectorAll("input, textarea")).map((a, l) => {
    const c = a, u = a.tagName === "INPUT" && (c.type === "checkbox" || c.type === "radio");
    return {
      index: l,
      value: a.value,
      ...u ? { checked: c.checked } : {}
    };
  }), s = of(t);
  return {
    rect: n,
    transform: r.transform || "none",
    opacity: Number.isFinite(i) ? i : 1,
    transformOrigin: r.transformOrigin,
    anchor: e,
    ancestorClass: s.ancestorClass,
    ancestorAttrs: s.ancestorAttrs,
    fields: o,
    scroll: []
  };
}
function sf(t, e, n) {
  if (n.size === 0) return e;
  const r = Array.from(t.querySelectorAll("*")), i = [];
  for (const [o, s] of n) {
    if (!s.top && !s.left) continue;
    const a = o === t ? -1 : r.indexOf(o);
    (a >= 0 || o === t) && i.push({ index: a, top: s.top, left: s.left });
  }
  return i.length ? { ...e, scroll: i } : e;
}
function Kl(t, e) {
  return `translate(${e.left - t.left}px, ${e.top - t.top}px) scale(${e.width / t.width}, ${e.height / t.height})`;
}
function Ur(t) {
  return t === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Mo(t, e, n, r) {
  const i = ++t.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Kl(o, n), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === i && (e.style.transition = `transform ${an}ms ${fr}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, an + 80));
    });
  });
}
function Hl(t, e) {
  const n = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: n < t.left ? 0 : n > t.left + t.width ? 1 : 0.5,
    y: r < t.top ? 0 : r > t.top + t.height ? 1 : 0.5
  };
}
function _l(t, e) {
  const n = (e == null ? void 0 : e()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = t.getBoundingClientRect();
  return Hl({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function af(t, e, n, r) {
  const i = ++t.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${kr})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    t.current === i && requestAnimationFrame(() => {
      if (t.current !== i) return;
      const o = _l(e, n);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${an}ms ${fr}, opacity ${_s}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        t.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, an + 60);
    });
  });
}
function lf(t, e, n, r) {
  const i = ++t.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = getComputedStyle(e), a = parseFloat(s.opacity), l = !Bl(s.transform) || Number.isFinite(a) && a < 0.999, c = _l(e, n);
  e.style.transition = `transform ${an}ms ${fr}, opacity ${_s}ms ease`, l || (e.style.transformOrigin = `${c.x * 100}% ${c.y * 100}%`), e.style.transform = l ? `matrix(${kr}, 0, 0, ${kr}, 0, 0)` : `scale(${kr})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    t.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      t.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, an + 60);
}
function cf(t, e, n, r) {
  const i = t.cloneNode(!0), o = t.getBoundingClientRect(), s = r ?? null, a = s ? s.rect : o.width > 0 || o.height > 0 ? o : n ?? o, l = { left: a.left, top: a.top, width: a.width, height: a.height };
  let c = (s == null ? void 0 : s.anchor) ?? null;
  !c && (!s || t.isConnected) && (c = vi(e));
  const u = c ? Hl({ left: l.left, top: l.top, width: l.width, height: l.height }, c) : { x: 0.5, y: 0.5 }, d = s ? s.opacity : 1, f = s ? !Bl(s.transform) || Number.isFinite(d) && d < 0.999 : !1;
  i.setAttribute("data-morph-clone", ""), i.setAttribute("aria-hidden", "true"), i.style.pointerEvents = "none", i.style.position = "fixed", i.style.left = `${l.left}px`, i.style.top = `${l.top}px`, i.style.margin = "0", i.style.visibility = "visible", i.style.transition = "none", s && (i.style.width = `${l.width}px`, i.style.height = `${l.height}px`, i.style.boxSizing = "border-box"), s && f ? (i.style.transformOrigin = s.transformOrigin, i.style.transform = s.transform, i.style.opacity = String(Number.isFinite(d) ? d : 1)) : (i.style.transformOrigin = `${u.x * 100}% ${u.y * 100}%`, i.style.transform = "none", i.style.opacity = s ? String(Number.isFinite(d) ? d : 1) : "");
  const h = t.ownerDocument, m = h.createElement("div");
  if (m.setAttribute("data-morph-clone-shell", ""), m.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;", s != null && s.ancestorClass && m.setAttribute("class", s.ancestorClass), s != null && s.ancestorAttrs)
    for (const [g, x] of Object.entries(s.ancestorAttrs)) m.setAttribute(g, x);
  if (m.appendChild(i), h.body.appendChild(m), s) {
    const g = Array.from(i.querySelectorAll("*"));
    for (const v of s.scroll) {
      const y = v.index === -1 ? i : g[v.index];
      y && (y.scrollTop = v.top, y.scrollLeft = v.left);
    }
    const x = i.querySelectorAll("input, textarea");
    for (const v of s.fields) {
      const y = x[v.index];
      y && (v.checked !== void 0 ? y.checked = v.checked : y.value = v.value);
    }
  }
  i.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      i.isConnected && (i.style.transition = `transform ${an}ms ${fr}, opacity ${_s}ms ease`, i.style.transform = f ? `matrix(${kr}, 0, 0, ${kr}, 0, 0)` : `scale(${kr})`, i.style.opacity = "0", window.setTimeout(() => {
        i.isConnected && i.remove(), m.isConnected && m.remove();
      }, an + 60));
    });
  });
}
function Ki(t) {
  const e = N(null), [n, r] = oe(!1), i = N(null), o = N(null), s = N(null), a = N(/* @__PURE__ */ new Map()), l = N(!1), c = N(0), u = te((y) => {
    if (t.ref && (t.ref.current = y), y) {
      c.current = 0, e.current = y, l.current = !1, o.current = null, a.current.clear();
      const S = vi(m.current);
      S && (s.current = S);
      const C = y.getBoundingClientRect();
      (C.width > 0 || C.height > 0) && (i.current = { left: C.left, top: C.top, width: C.width, height: C.height });
      const D = es(y, s.current);
      D && (o.current = D), r(!0);
      return;
    }
    const w = e.current, k = ++c.current;
    queueMicrotask(() => {
      if (k !== c.current || e.current !== w || (e.current = null, r(!1), !w || !t.cloneOnUnmount) || w.style.visibility === "hidden" || !Ur(x.current) || !f.current && !l.current) return;
      const S = o.current;
      l.current = !1, S && cf(
        w,
        m.current,
        i.current,
        sf(w, S, a.current)
      );
    });
  }, []), d = te(() => {
    const y = e.current;
    if (!y || !y.isConnected) return;
    const w = vi(m.current);
    w && (s.current = w);
    const k = es(y, s.current);
    if (k && (o.current = k), getComputedStyle(y).transform === "none") {
      const C = y.getBoundingClientRect();
      (C.width > 0 || C.height > 0) && (i.current = { left: C.left, top: C.top, width: C.width, height: C.height });
    }
  }, []), f = N(t.visible);
  f.current = t.visible;
  const h = N(t.visible), m = N(t.anchor ?? null);
  m.current = t.anchor ?? null;
  const g = N(t.onClosed);
  g.current = t.onClosed;
  const x = N(t.morph !== !1);
  x.current = t.morph !== !1;
  const v = N(0);
  return lt(() => {
    if (!n || !f.current || !Ur(x.current)) return;
    const y = e.current;
    y && (l.current = !1, af(v, y, m.current));
  }, [n, t.visible]), fe(() => {
    if (!n) return;
    let y = 0;
    const w = () => {
      y = 0, d(), y = requestAnimationFrame(w);
    };
    return y = requestAnimationFrame(w), () => {
      y && cancelAnimationFrame(y);
    };
  }, [n, d]), fe(() => {
    if (!n) return;
    const y = e.current;
    if (!y) return;
    const w = (k) => {
      const S = k.target;
      if (!S || S.nodeType !== 1) return;
      const C = S;
      a.current.set(C, { top: C.scrollTop, left: C.scrollLeft });
    };
    return y.addEventListener("scroll", w, !0), () => y.removeEventListener("scroll", w, !0);
  }, [n]), lt(() => {
    var D;
    const y = h.current;
    if (h.current = t.visible, t.visible || !y) return;
    const w = e.current;
    if (!w || !Ur(x.current)) {
      l.current = !1, (D = g.current) == null || D.call(g);
      return;
    }
    l.current = !0;
    const k = vi(m.current);
    k && (s.current = k);
    const S = es(w, s.current);
    S && (o.current = S), lf(v, w, () => s.current ?? vi(m.current), () => {
      var M;
      l.current = !1, (M = g.current) == null || M.call(g);
    });
  }, [t.visible]), fe(() => {
    if (!n || !f.current) return;
    const y = (w) => {
      const k = e.current;
      k && k.contains(w.target) && w.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", y, { capture: !0 }), () => document.removeEventListener("wheel", y, { capture: !0 });
  }, [n]), fe(() => {
    if (!n || !f.current) return;
    const y = (w) => {
      const k = e.current;
      k && k.contains(w.target) && w.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", y, { capture: !0 }), () => document.removeEventListener("touchmove", y, { capture: !0 });
  }, [n]), u;
}
function uf(t) {
  const e = t.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight };
}
function to(t, e) {
  const n = getComputedStyle(t.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function df(t) {
  return t ? {
    left: to(t, "--ui-safe-area-left"),
    right: to(t, "--ui-safe-area-right"),
    top: to(t, "--ui-safe-area-top"),
    bottom: to(t, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function ff(t, e, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, e.width - n.left - n.right),
    height: Math.max(0, e.height - n.top - n.bottom)
  }, o = Math.max(t.x, i.x), s = Math.max(t.y, i.y), a = Math.min(t.x + t.width, i.x + i.width), l = Math.min(t.y + t.height, i.y + i.height), c = {
    x: o,
    y: s,
    width: Math.max(0, a - o),
    height: Math.max(0, l - s)
  };
  return { visual: t, layout: e, safe: n, usable: c, scale: r > 0 ? r : 1 };
}
function Tr(t) {
  var o;
  const e = uf(t), n = { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight }, r = df(t.document), i = typeof ((o = t.visualViewport) == null ? void 0 : o.scale) == "number" && t.visualViewport.scale > 0 ? t.visualViewport.scale : 1;
  return ff(e, n, r, i);
}
function Wl(t) {
  const e = (a) => Math.round(a), n = (a) => Math.round(a * 100) / 100, { visual: r, layout: i, safe: o, usable: s } = t;
  return [
    e(r.x),
    e(r.y),
    e(r.width),
    e(r.height),
    e(i.width),
    e(i.height),
    e(o.left),
    e(o.right),
    e(o.top),
    e(o.bottom),
    e(s.x),
    e(s.y),
    e(s.width),
    e(s.height),
    n(t.scale)
  ].join("|");
}
const ki = /* @__PURE__ */ new WeakMap();
function hf(t, e) {
  const n = ki.get(t);
  if (!n) return;
  n.raf = 0;
  const r = Tr(t), i = Wl(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const o of [...e]) o(r);
  }
}
function pf(t) {
  const e = /* @__PURE__ */ new Set(), n = Tr(t), r = {
    refs: 0,
    callbacks: e,
    lastKey: Wl(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const a = typeof t.requestAnimationFrame == "function" ? t.requestAnimationFrame.bind(t) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = a(() => hf(t, e));
  }, o = t.visualViewport, s = t.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), t.addEventListener("resize", i), t.addEventListener("orientationchange", i), t.addEventListener("pageshow", i), s == null || s.addEventListener("focusin", i, !0), s == null || s.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), t.removeEventListener("resize", i), t.removeEventListener("orientationchange", i), t.removeEventListener("pageshow", i), s == null || s.removeEventListener("focusin", i, !0), s == null || s.removeEventListener("focusout", i, !0), r.raf && (typeof t.cancelAnimationFrame == "function" ? t.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, ki.set(t, r), r;
}
function jl(t, e) {
  let n = ki.get(t);
  return n || (n = pf(t)), n.refs += 1, n.callbacks.add(e), e(Tr(t)), () => {
    const r = ki.get(t);
    r && (r.callbacks.delete(e), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), ki.delete(t)));
  };
}
const mf = 384;
function Ws({
  anchorRef: t,
  panelRef: e,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: s = 8,
  maxHeight: a,
  minHeight: l = 32,
  onPosition: c
}) {
  const u = Ko(), d = N(u);
  d.current = u;
  const f = N(c);
  f.current = c, lt(() => {
    if (!n) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(x));
    }, x = () => {
      if (h = 0, m) return;
      const D = d.current, M = t.current, T = e.current;
      if (!D || !M || !T || !T.isConnected) return;
      const A = (r == null ? void 0 : r.current) ?? T, E = Tr(D).usable, F = a ?? Number.POSITIVE_INFINITY, H = Math.min(l, F), q = Math.max(0, T.offsetHeight - A.offsetHeight), V = Math.max(H, Math.ceil(A.scrollHeight + q)), U = Math.min(V, F);
      T.style.maxHeight = `${U}px`;
      let G = U;
      const K = i == null ? void 0 : i.current;
      Dl(K ? {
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
      } : M, T, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          zs(o),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Os({ boundary: E, padding: s, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          Fs({ boundary: E, padding: s }),
          wd({
            boundary: E,
            padding: s,
            apply({ availableHeight: ie }) {
              G = Math.max(H, Math.floor(Math.min(F, ie))), T.style.maxHeight = `${G}px`;
            }
          })
        ]
      }).then(({ x: ie, y: ye, placement: I }) => {
        m || !Number.isFinite(ie) || !Number.isFinite(ye) || f.current({
          top: Math.round(ye),
          left: Math.round(ie),
          maxH: G,
          side: I.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    x();
    const v = d.current, y = (v == null ? void 0 : v.document) ?? null, w = (D) => {
      const M = D ?? (v ? Tr(v) : null);
      M && M.scale > 1 || g();
    }, k = (D) => {
      var T, A;
      const M = D.target;
      M && ((T = e.current) != null && T.contains(M) || (A = r == null ? void 0 : r.current) != null && A.contains(M)) || g();
    }, S = v ? jl(v, w) : () => {
    };
    y == null || y.addEventListener("scroll", k, { capture: !0, passive: !0 });
    let C = null;
    return typeof ResizeObserver < "u" && (C = new ResizeObserver(() => g()), t.current && C.observe(t.current), e.current && C.observe(e.current), r != null && r.current && C.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), S(), y == null || y.removeEventListener("scroll", k, { capture: !0 }), C == null || C.disconnect();
    };
  }, [n, t, e, r, i, o, s, a, l]);
}
const gf = 14, yf = 900, ql = 1e3;
let Br = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (t) => {
  Br = { at: Date.now(), target: t.target, x: t.clientX, y: t.clientY };
}, !0);
const vf = 12;
function Vl(t, e) {
  const n = Date.now() - Br.at < ql, r = Math.hypot(e.clientX - Br.x, e.clientY - Br.y) <= vf, i = !!Br.target && t.contains(Br.target);
  return nt && n && r && !i;
}
function Yl() {
  const t = N(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    t.current = !!i && Vl(i, r);
  }, takeGhost: () => {
    const r = t.current;
    return t.current = !1, r;
  } };
}
function _o(t, e = !1) {
  const n = Yl(), r = N(null), i = N(0), o = (u, d, f) => {
    let h = 0;
    const m = () => {
      u.removeEventListener("click", g, !0), u.removeEventListener("pointerdown", x, !0), h && window.clearTimeout(h);
    }, g = (v) => {
      if (Math.hypot(v.clientX - d, v.clientY - f) > 14) {
        m();
        return;
      }
      v.preventDefault(), v.stopImmediatePropagation(), m();
    }, x = () => m();
    u.addEventListener("click", g, !0), u.addEventListener("pointerdown", x, !0), h = window.setTimeout(m, 600);
  }, s = (u) => {
    !nt || e || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, a = (u) => {
    if (!nt || e || u.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(u.clientX - d.x, u.clientY - d.y) > gf) {
      o(d.doc, u.clientX, u.clientY);
      return;
    }
    if (Date.now() - d.t > yf) return;
    i.current = Date.now();
    const f = u.currentTarget;
    t(), f.click(), o(d.doc, u.clientX, u.clientY);
  }, l = () => {
    r.current = null;
  }, c = () => Date.now() - i.current < ql;
  return {
    onPointerDown: s,
    onPointerUp: a,
    onPointerCancel: l,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: c
  };
}
let zr = null;
function Ul(t) {
  return zr == null || zr(), zr = t, () => {
    zr === t && (zr = null);
  };
}
const Jl = _n(null);
function js(t, e) {
  const n = t.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = t.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = t.context ?? (e == null ? void 0 : e.context) ?? "surface", o = t.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = t.accent !== void 0 && t.surface === void 0 && t.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function qs({ theme: t, children: e }) {
  return /* @__PURE__ */ p(Jl.Provider, { value: t, children: e });
}
function ab({ mode: t, accent: e, surface: n, context: r, children: i }) {
  const o = cn();
  return /* @__PURE__ */ p(qs, { theme: js({ mode: t, accent: e, surface: n, context: r }, o), children: i });
}
function lb({ mode: t, accent: e, surface: n, context: r, children: i, className: o, style: s }) {
  const a = cn(), l = js({ mode: t, accent: e, surface: n, context: r }, a);
  return /* @__PURE__ */ p(qs, { theme: l, children: /* @__PURE__ */ p(
    "div",
    {
      "data-mode": l.mode,
      "data-accent": l.accent,
      "data-surface": l.surface,
      "data-context": l.context,
      className: o,
      style: s,
      children: i
    }
  ) });
}
function cn() {
  return Hn(Jl);
}
function Hi(t, e = "dark") {
  return t ? t.context === "surface" ? t.mode : t.mode === "light" ? "light" : t.accent === "emerald" ? "emerald" : t.accent === "blue" ? "blue" : "dark" : e;
}
function Gl(t, e) {
  if (t)
    return (t === "light" || t === "dark") && e ? {
      theme: t,
      attrs: { "data-theme": t, "data-mode": t, "data-accent": e.accent }
    } : { theme: t, attrs: { "data-theme": t } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const n = Hi(e);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function bf(t, e = "light") {
  return (t == null ? void 0 : t.mode) ?? e;
}
function xf(t) {
  return !t || t.context !== "chrome" && t.surface !== "accent" ? !1 : t.accent === "emerald" ? "emerald" : t.accent === "blue";
}
function wf(t) {
  const n = t.getBoundingClientRect().top + t.clientTop;
  return { top: n, bottom: n + t.clientHeight };
}
function kf(t, e, n, r) {
  let i = e;
  const o = t.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of o) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const a = s.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= e + 1 && a.bottom > e && (i = Math.max(i, Math.min(a.bottom, n)));
  }
  return i;
}
function Sf(t, e) {
  const n = t.closest("[data-sticky-header]");
  return !n || !e.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function Cf(t) {
  let e = t.parentElement;
  for (; e; ) {
    if (e.scrollHeight > e.clientHeight) {
      const n = getComputedStyle(e).overflowY;
      if (n === "auto" || n === "scroll" || n === "overlay") return e;
    }
    e = e.parentElement;
  }
  return null;
}
function Zn(t, e = "nearest", n) {
  var x;
  if (!t) return;
  const r = t.ownerDocument.defaultView;
  if (r && typeof ((x = r.visualViewport) == null ? void 0 : x.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? Cf(t);
  if (!i || !i.contains(t)) return;
  const o = wf(i), s = Sf(t, i), a = () => s ? o.top : kf(i, o.top, o.bottom, t);
  if (e === "center") {
    const v = t.getBoundingClientRect();
    i.scrollTop += v.top + v.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let y = 0; y < 3; y++) {
      const w = t.getBoundingClientRect(), k = a();
      if (w.top < k - 0.5) i.scrollTop -= k - w.top;
      else if (w.bottom > o.bottom + 0.5) i.scrollTop += w.bottom - o.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(t), c = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, u = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, d = () => ({ r: t.getBoundingClientRect(), occluded: a() }), { r: f, occluded: h } = d(), m = !!s && f.top <= o.top + 1 && f.bottom > o.top;
  let g = 0;
  if (!m && f.top - c < h)
    g = f.top - (h + c);
  else if (f.bottom + u > o.bottom) {
    g = f.bottom + u - o.bottom;
    const v = f.height + c + u <= o.bottom - h, y = h + (v ? c : 0);
    f.top - g < y && (g = f.top - y);
  }
  if (g !== 0) {
    i.scrollTop += g;
    for (let v = 0; v < 2; v++) {
      const y = d();
      if (!(!!s && y.r.top <= o.top + 1 && y.r.bottom > o.top) && y.r.top < y.occluded - 0.5)
        i.scrollTop += y.r.top - y.occluded;
      else break;
    }
  }
}
function Xl({
  open: t,
  row: e,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const o = N(!1), s = N(!1), a = N(!1), l = N({ row: e, scroller: r, block: n });
  l.current = { row: e, scroller: r, block: n };
  const c = te(() => {
    o.current = !0;
  }, []);
  return lt(() => {
    if (!t) {
      s.current = !1, a.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: u, scroller: d, block: f } = l.current, h = u();
    h && (Zn(h, f, (d == null ? void 0 : d()) ?? null), a.current = !0);
  }, [t]), fe(() => {
    if (!t || i !== !0 || !a.current) return;
    const u = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, o.current)) return;
      const { row: d, scroller: f } = l.current;
      Zn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [t, i]), { engagedRef: o, engage: c };
}
const Ql = "[data-sticky-header]";
function Nf(t) {
  const e = t.querySelectorAll(Ql);
  if (e.length === 0) return;
  const n = getComputedStyle(t), r = t.getBoundingClientRect().top + t.clientTop + (parseFloat(n.paddingTop) || 0), i = t.scrollTop > 0;
  let o = null;
  for (const s of e) {
    const a = getComputedStyle(s), l = r + (parseFloat(a.top) || 0), c = s.getBoundingClientRect();
    i && a.position === "sticky" && c.width > 0 && c.height > 0 && c.top <= l + 1 ? (o && o.removeAttribute("data-stuck"), o = s) : s.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Vs(t) {
  const e = () => Nf(t);
  e(), t.addEventListener("scroll", e, { passive: !0 });
  let n = 0;
  const r = () => {
    n || (n = requestAnimationFrame(() => {
      n = 0, e();
    }));
  }, i = typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
  i == null || i.observe(t);
  const o = typeof MutationObserver < "u" ? new MutationObserver(r) : null;
  return o == null || o.observe(t, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }), r(), () => {
    t.removeEventListener("scroll", e), n && cancelAnimationFrame(n), i == null || i.disconnect(), o == null || o.disconnect();
    for (const s of t.querySelectorAll(`${Ql}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const Mf = [];
function xn(t, e) {
  const n = /* @__PURE__ */ new Map();
  e.forEach((s, a) => n.set(s, a));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of t)
    o.has(s) || (o.add(s), n.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, a) => n.get(s) - n.get(a)), [...r, ...i];
}
function or(t, e) {
  if (t.length !== e.length) return !1;
  const n = new Set(t);
  return e.every((r) => n.has(r));
}
function Tf(t, e, n, r = {}) {
  var o;
  const i = xn(t, n);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : xn([...i, e], n);
}
function Ia(t, e, n, r, i = {}) {
  const o = xn(t, r), s = new Set(e);
  if (!n) return o.filter((d) => !s.has(d));
  const a = new Set(r), l = new Set(i.disabledIds ?? []), c = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), u = xn([...s], r).filter((d) => a.has(d) && !o.includes(d) && !l.has(d)).slice(0, c);
  return u.length === 0 ? o : xn([...o, ...u], r);
}
function $a(t, e) {
  if (e.length === 0) return "none";
  const n = new Set(t), r = e.reduce((i, o) => i + (n.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function Ef(t, e, n) {
  if (!n) return 0;
  const r = new Set(e), i = new Set(n);
  return t.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Zl(t) {
  const {
    mode: e = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: s,
    indicator: a = "box",
    onChange: l,
    onCommit: c,
    onToggle: u,
    onDraftChange: d
  } = t, [f, h] = oe(() => xn(n, r)), m = je(() => new Set(s ?? []), [s]), g = je(() => new Set(f), [f]), x = o !== void 0 && f.length >= o, v = !or(f, n), y = te((A) => {
    if (m.has(A)) return;
    const E = g.has(A), F = Tf(f, A, r, { max: o, disabledIds: s });
    or(F, f) || (h(F), d == null || d(F), u == null || u(A, !E));
  }, [f, g, m, r, o, s, u, d]), w = te((A) => {
    const E = A.filter((q) => !m.has(q)), F = $a(f, E), H = Ia(f, E, F !== "all", r, { max: o, disabledIds: s });
    or(H, f) || (h(H), d == null || d(H));
  }, [f, m, r, o, s, d]), k = te((A, E = i ?? r) => {
    const F = Ia(f, E, A, r, { max: o, disabledIds: s });
    or(F, f) || (h(F), d == null || d(F));
  }, [f, i, r, o, s, d]), S = te(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), C = te((A) => {
    h(xn(A ?? n, r));
  }, [n, r]), D = te(() => !c || or(f, n) ? !1 : (c(xn(f, r)), !0), [c, f, n, r]), M = te(() => !l || or(f, n) ? !1 : (l(xn(f, r)), !0), [l, f, n, r]), T = te((A) => $a(f, A), [f]);
  return {
    mode: e,
    indicator: a,
    draft: f,
    count: f.length,
    max: o,
    atMax: x,
    dirty: v,
    hiddenCount: Ef(f, r, i),
    isSelected: (A) => g.has(A),
    isDisabled: (A) => m.has(A),
    canToggle: (A) => !m.has(A) && (g.has(A) || !x),
    toggle: y,
    toggleGroup: w,
    setAll: k,
    clear: S,
    reset: C,
    commit: D,
    flush: M,
    cancel: C,
    groupState: T
  };
}
const ec = _n(null), Af = () => Hn(ec), tc = Mf;
function Ys({ checked: t, size: e, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ p(
    "span",
    {
      className: `ui-check-indicator ${t || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ $("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : t ? /* @__PURE__ */ $("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ p("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function nc({ checked: t, onChange: e, disabled: n = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: a, variant: l = "pill", tone: c = "accent", block: u = !1 }) {
  const d = l !== "plain", f = Mt(), h = ne(16, 20, f), m = ne(12, 14, f), g = ne(12, 14, f), x = ne(12, 16, f), v = ne(10, 12, f), y = ne(8, 10, f);
  return /* @__PURE__ */ $(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${c === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${o}`,
      style: { display: u ? "flex" : "inline-flex", alignItems: "center", gap: y, padding: d ? `${v}px ${x}px` : void 0 },
      onClick: (k) => k.stopPropagation(),
      ...a ? { "data-theme": a } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: t,
            disabled: n,
            onChange: (k) => e(k.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ p(Ys, { checked: t, size: h, tone: c }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: t && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Da = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Rf = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", If = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", $f = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Df = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Lf = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Pf = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function zf(t) {
  if (!At.isValidElement(t)) return String(t ?? "");
  const e = t.type, n = typeof e == "string" ? e : e.displayName || e.name || "icon", r = t.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function rc({ icon: t, collapse: e = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: a = !1, children: l }) {
  const c = !!t, u = a && nt, d = u ? " delay-200" : "", f = u ? Df : Rf, h = u ? Lf : If, m = u ? Pf : $f, g = c && !n, x = !!e, v = r || !x, y = !g || x && !r, w = zf(t), [k, S] = oe({ sig: w, node: t }), [C, D] = oe(null);
  w !== k.sig && (S({ sig: w, node: t }), D(k.node)), fe(() => {
    if (C == null) return;
    const T = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(T);
  }, [C]);
  const M = C == null ? t : /* @__PURE__ */ $("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: C }, `out:${k.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: t }, `in:${w}`)
  ] });
  return c ? /* @__PURE__ */ $(Nt, { children: [
    g ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Da}${d} ${y ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: M }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: M }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${Da}${d} ${v ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${v ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${u ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${v ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ $("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(Nt, { children: l });
}
const cb = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function jt({
  variant: t = "subtle",
  theme: e,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: o = !1,
  size: s = "default",
  revealOnHover: a = !1,
  keepLabelOnActive: l = !1,
  reserveLabel: c,
  iconRoll: u = "up",
  icon: d,
  collapse: f = !1,
  iconWithLabel: h = !0,
  touchReveal: m = !0,
  className: g = "",
  type: x = "button",
  children: v,
  onClick: y,
  onPointerDown: w,
  onPointerUp: k,
  onPointerCancel: S,
  disabled: C,
  ...D
}) {
  const M = cn(), T = e ?? (M == null ? void 0 : M.mode) ?? "light", A = n ?? xf(M), E = ur({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), F = ur({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), H = ur({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), q = "", V = "", U = `${a ? "ui-reveal " : ""}ui-press ui-focus-fill inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, G = "rounded", K = "rounded-[var(--ui-radius-btn)]", pe = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900 focus-visible:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200 focus-visible:text-zinc-200"
    }
  }, ie = {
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
  }, ye = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 focus-visible:text-zinc-200 focus-visible:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, I = {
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
  }, ze = { base: `${V} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] focus-visible:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] focus-visible:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, _e = {
    light: {
      subtle: { base: `${q} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${V} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: ze,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${q} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${q} text-rose-600 hover:bg-rose-50 focus-visible:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${q} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-200 focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${V} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: ze,
      outline: {
        base: `${q} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${q} text-red-400 hover:bg-rose-950/40 focus-visible:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Se = D["data-state"] === "open", he = _e[T][t], me = t === "primary" || t === "solid" ? F : t.startsWith("tab") ? H : E, we = nt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Me = ne(6, 8, Mt()), de = ne(28, 40, Mt()), le = A === "emerald" ? "emerald" : A ? "blue" : null, Ae = n === "emerald" ? "emerald" : n ? "blue" : (M == null ? void 0 : M.identityAccent) ?? "zinc", ce = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", We = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Oe;
  if (t === "tab") {
    const Y = pe[T];
    Oe = `${G} ${r ? le ? ie[le].active : Y.active : le ? ie[le][T === "light" ? "inactiveLight" : "inactiveDark"] : Y.inactive}`;
  } else if (t === "tab-header") {
    const Y = le ? r ? I[le].active : I[le].inactive : r ? ye.active : ye.inactive;
    Oe = `${G} ${Y} ${Se ? le ? I[le].open : ye.open : ""}`;
  } else
    Oe = `${K} ${he.base} ${Se ? he.open : ""}`, r && (Oe = `${Oe} ${i === "neutral" ? ce : We[i]}`);
  const W = !!d && !o, R = o ? { width: de, height: de, padding: 0, gap: 0 } : s === "minimal" ? { ...we, gap: W ? 0 : Me } : { ...me, gap: W ? 0 : Me }, X = _o(() => {
  }, C);
  return /* @__PURE__ */ p(
    "button",
    {
      type: x,
      "data-mode": T,
      "data-accent": M == null ? void 0 : M.accent,
      "data-surface": M == null ? void 0 : M.surface,
      "data-identity-accent": Ae,
      className: `${U} ${o ? "justify-center" : ""} ${W ? "group" : ""} ${Oe} ${g}`,
      "aria-pressed": r && !t.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: R,
      disabled: C,
      onPointerDown: (Y) => {
        X.onPointerDown(Y), w == null || w(Y);
      },
      onPointerUp: (Y) => {
        X.onPointerUp(Y), k == null || k(Y);
      },
      onPointerCancel: (Y) => {
        X.onPointerCancel(), S == null || S(Y);
      },
      onClick: (Y) => y == null ? void 0 : y(Y),
      ...D,
      children: o ? v : /* @__PURE__ */ p(
        rc,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (t.startsWith("tab") || l),
          gap: Me,
          reserve: c,
          roll: u,
          children: v
        }
      )
    }
  );
}
function To({
  checked: t,
  indeterminate: e = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = Mt(), a = i ?? ne(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(od, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : t ? /* @__PURE__ */ p(hr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(Ys, { checked: t, indeterminate: e, size: a })
    }
  );
}
function ic({
  count: t,
  max: e,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: a = ""
}) {
  const l = Mt(), c = ne(10, 14, l), u = ne(6, 9, l), d = ne(11, 13, l), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${t} of ${e} selected` : `${t} selected`;
  return /* @__PURE__ */ $(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${a}`,
      style: {
        padding: `${u}px ${c}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ $(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              m,
              n > 0 && /* @__PURE__ */ $("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        o && /* @__PURE__ */ p(
          jt,
          {
            variant: "subtle",
            size: "minimal",
            theme: f,
            cloud: h,
            onMouseDown: (g) => g.preventDefault(),
            onClick: r,
            disabled: t === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ p(
          jt,
          {
            variant: "primary",
            size: "minimal",
            theme: f,
            cloud: h,
            onMouseDown: (g) => g.preventDefault(),
            onClick: i.onClick,
            disabled: i.disabled ?? t === 0,
            "data-selection-hero": !0,
            children: i.label
          }
        )
      ]
    }
  );
}
function ln(t) {
  return !!t.isComposing || t.keyCode === 229;
}
function ts(t) {
  return typeof t.pointerId == "number" ? t.pointerId : 0;
}
function oc(t) {
  return t.pointerType !== "touch";
}
class Of {
  constructor() {
    eo(this, "coords", /* @__PURE__ */ new Map());
    eo(this, "seed", null);
    eo(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(e) {
    this.seed = { x: e.x, y: e.y, pointerId: e.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(e) {
    this.coords.set(ts(e), { x: e.clientX, y: e.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(e) {
    this.coords.delete(ts(e));
  }
  /** Sample a pointermove and cache whether it is a genuine movement. */
  handleMove(e) {
    const n = this.computeMove(e);
    return this.decisions.set(e, n), n;
  }
  /** Consume the decision for this event, computing it if it was not sampled. */
  acceptsMove(e) {
    const n = this.decisions.get(e);
    return n !== void 0 ? n : this.handleMove(e);
  }
  computeMove(e) {
    if (!oc(e)) return !1;
    const n = ts(e), r = { x: e.clientX, y: e.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
    return o !== 0 || s !== 0;
  }
}
const ti = /* @__PURE__ */ new WeakMap(), Us = /* @__PURE__ */ new WeakMap();
function Ff(t) {
  const e = new Of(), n = Us.get(t);
  n && e.seedAt(n);
  const r = (s) => {
    e.handleMove(s);
  }, i = (s) => {
    e.handleDown(s);
  }, o = (s) => {
    e.handleCancel(s);
  };
  return t.addEventListener("pointermove", r, { capture: !0, passive: !0 }), t.addEventListener("pointerdown", i, { capture: !0, passive: !0 }), t.addEventListener("pointercancel", o, { capture: !0, passive: !0 }), {
    refs: 1,
    guard: e,
    cleanup: () => {
      t.removeEventListener("pointermove", r, { capture: !0 }), t.removeEventListener("pointerdown", i, { capture: !0 }), t.removeEventListener("pointercancel", o, { capture: !0 });
    }
  };
}
function Bf(t) {
  const e = ti.get(t);
  if (e)
    return e.refs += 1, e;
  const n = Ff(t);
  return ti.set(t, n), n;
}
function Kf(t) {
  const e = ti.get(t);
  e && (e.refs -= 1, !(e.refs > 0) && (e.cleanup(), ti.delete(t), Us.delete(t)));
}
function sc(t, e) {
  if (!t) return;
  const n = {
    x: e.clientX,
    y: e.clientY,
    ...typeof e.pointerId == "number" ? { pointerId: e.pointerId } : {}
  };
  Us.set(t, n);
  const r = ti.get(t);
  r && r.guard.seedAt(n);
}
function _i(t, e) {
  fe(() => {
    if (t)
      return Bf(t), () => Kf(t);
  }, [t]);
  const n = e == null ? void 0 : e.x, r = e == null ? void 0 : e.y;
  fe(() => {
    !t || n === void 0 || r === void 0 || sc(t, { clientX: n, clientY: r });
  }, [t, n, r]);
}
function Wo(t) {
  const e = t, n = t.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !oc(e)) return !1;
  const i = ti.get(r);
  if (i) return i.guard.acceptsMove(t);
  const o = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
  return o !== 0 || s !== 0;
}
function Hf(t) {
  let e = t.parentElement;
  for (; e && e !== t.ownerDocument.body; ) {
    if (e.scrollHeight > e.clientHeight + 1) {
      const n = getComputedStyle(e).overflowY;
      if (n === "auto" || n === "scroll" || n === "overlay") return e;
    }
    e = e.parentElement;
  }
  return null;
}
function _f(t) {
  const e = Hf(t);
  if (!e) return !1;
  const r = e.getBoundingClientRect().top + e.clientTop, i = r + e.clientHeight, o = t.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function Js(t) {
  var r;
  if (t.pointerType === "touch") return;
  const e = t.target, n = (r = e == null ? void 0 : e.closest) == null ? void 0 : r.call(e, '[role="menuitem"]');
  n && _f(n) && t.preventDefault();
}
const Wf = 100;
let Wr = null;
function jf(t) {
  Wr && Wr !== t && Wr(), Wr = t;
}
function La(t) {
  Wr === t && (Wr = null);
}
function qf(t, e) {
  if (!e || !At.isValidElement(t)) return {};
  const n = t.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const Vf = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, sr = ({
  content: t,
  children: e,
  placement: n = "top"
}) => {
  const r = Mt(), i = ne(10, 12, r), o = ne(6, 6, r), s = ne(10, 12, r), a = { padding: `${o}px ${i}px`, fontSize: s }, l = Dr(), c = Mr(), [u, d] = oe(!1), [f, h] = oe(null), [m, g] = oe(!1), x = N(null), v = N(null), y = N(null), w = N(null), k = N(!1), S = N(!1);
  fe(() => {
    g(!0);
  }, []);
  const C = () => {
    w.current && (clearTimeout(w.current), w.current = null);
  }, D = N(null);
  D.current || (D.current = () => {
    C(), k.current = !1, S.current = !1, d(!1), h(null), La(D.current);
  });
  const M = D.current, T = () => {
    C(), d(!0), jf(M);
  }, A = () => {
    C(), w.current = setTimeout(() => {
      w.current = null, !k.current && !S.current && M();
    }, Wf);
  };
  fe(() => () => {
    w.current && clearTimeout(w.current), La(M);
  }, [M]), fe(() => {
    const U = x.current, G = v.current, K = y.current;
    if (!u || !U || !G || !K) return;
    let pe = 0;
    const ie = Ll(U, G, () => {
      const ye = ++pe;
      Dl(U, G, {
        strategy: "fixed",
        placement: n,
        middleware: [
          zs(8),
          Os({ padding: 8, fallbackPlacements: [Vf[n]] }),
          Fs({ padding: 8 }),
          kd({ element: K, padding: 4 })
        ]
      }).then(({ x: I, y: ze, placement: _e, middlewareData: Se }) => {
        var me, we;
        if (ye !== pe) return;
        const he = _e.split("-")[0];
        h({ x: I, y: ze, side: he, arrowX: (me = Se.arrow) == null ? void 0 : me.x, arrowY: (we = Se.arrow) == null ? void 0 : we.y });
      });
    });
    return () => {
      pe++, ie();
    };
  }, [u, m, l, n]);
  const E = f ? f.side === "top" ? { top: "100%", left: f.arrowX, borderTopColor: "var(--ui-tooltip-bg)" } : f.side === "bottom" ? { bottom: "100%", left: f.arrowX, borderBottomColor: "var(--ui-tooltip-bg)" } : f.side === "left" ? { left: "100%", top: f.arrowY, borderLeftColor: "var(--ui-tooltip-bg)" } : { right: "100%", top: f.arrowY, borderRightColor: "var(--ui-tooltip-bg)" } : {};
  fe(() => {
    var K;
    if (!u) return;
    const U = ((K = x.current) == null ? void 0 : K.ownerDocument) ?? document, G = (pe) => {
      var ye, I;
      const ie = pe.target;
      ie && ((ye = x.current) != null && ye.contains(ie) || (I = v.current) != null && I.contains(ie) || M());
    };
    return U.addEventListener("pointerdown", G, !0), () => U.removeEventListener("pointerdown", G, !0);
  }, [u, M]);
  const F = qf(e, t), H = At.isValidElement(e) ? e.props : null, q = t && Object.keys(F).length === 0 && !(H != null && H["aria-describedby"]) ? { "aria-describedby": c } : {}, V = At.isValidElement(e) ? At.cloneElement(e, { ...F, ...q }) : e;
  return /* @__PURE__ */ $(
    "div",
    {
      ref: x,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, T();
      },
      onMouseLeave: () => {
        k.current = !1, S.current = !1, A();
      },
      onFocusCapture: (U) => {
        U.target !== U.currentTarget && (S.current = !0, T());
      },
      onBlurCapture: (U) => {
        U.relatedTarget && U.currentTarget.contains(U.relatedTarget) || (S.current = !1, A());
      },
      onKeyDown: (U) => {
        U.key !== "Escape" || U.defaultPrevented || M();
      },
      children: [
        V,
        m && zi(
          /* @__PURE__ */ $(
            "div",
            {
              ref: v,
              id: c,
              role: "tooltip",
              hidden: !u,
              "data-mode": "dark",
              className: "ui-tooltip fixed rounded shadow-xl leading-relaxed border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: {
                ...a,
                left: (f == null ? void 0 : f.x) ?? 0,
                top: (f == null ? void 0 : f.y) ?? 0,
                visibility: f ? "visible" : "hidden",
                width: "max-content",
                maxWidth: "min(20rem, 100vw - 16px)",
                whiteSpace: "normal",
                overflowWrap: "anywhere",
                zIndex: 99999
              },
              children: [
                t.split(`
• `).map((U, G) => /* @__PURE__ */ p("div", { className: G > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: U }, G)),
                /* @__PURE__ */ p("div", { ref: y, className: "absolute border-4 border-transparent", style: E })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
}, Gs = _n("dark"), Xs = () => Hn(Gs), Qs = _n({ "data-theme": "dark" }), Yf = () => Hn(Qs);
function Zs() {
  const t = Mt();
  return {
    padding: `${ne(8, 12, t)}px ${ne(12, 16, t)}px`,
    fontSize: `${ne(12, 14, t)}px`,
    lineHeight: `${ne(18, 22, t)}px`
  };
}
function Uf() {
  const t = Mt();
  return {
    paddingLeft: `${ne(12, 16, t) + ne(10, 14, t)}px`
  };
}
function ac() {
  const t = Mt();
  return {
    padding: `${ne(6, 9, t)}px ${ne(12, 16, t)}px ${ne(2, 3, t)}px`,
    fontSize: `${ne(10, 11, t)}px`,
    lineHeight: `${ne(14, 16, t)}px`
  };
}
const Jf = (t) => t ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Pa = (t) => t ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Gf = (t) => t ? "text-xs" : "text-[10px]";
function Wi(t) {
  const e = nt && Hs() > 0;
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
    headerPad: Pa(e),
    headerText: `${Pa(e)} font-semibold uppercase tracking-wider ${Gf(e)} ui-label`,
    // Item padding
    itemPad: Jf(e),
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
function lc(t) {
  const e = [];
  return At.Children.forEach(t, (n) => {
    if (typeof n == "string" || typeof n == "number")
      e.push(String(n));
    else if (At.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const ea = _n({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), ji = _n(null), ta = () => Hn(ji), cc = _n({ query: "", setQuery: () => {
} }), Xf = () => Hn(cc), uc = _n(null), Qf = () => Hn(uc), Zf = () => !0;
function jo(t) {
  const e = N([]), [n, r] = oe(-1), [i, o] = oe(!1), [s, a] = oe(0), l = te((m) => (e.current = [...e.current, m], a((g) => g + 1), () => {
    e.current = e.current.filter((g) => g !== m), a((g) => g + 1);
  }), []), c = N(-1), u = N(!1), d = te((m, g) => {
    const x = g === "pointer";
    c.current === m && u.current === x || (c.current = m, u.current = x, r(m), o(x));
  }, []), f = te(() => {
    u.current && (u.current = !1, c.current = -1, o(!1), r(-1));
  }, []);
  return je(() => ({
    /* A `filter` (the searchable query) narrows the exposed items — hidden
       rows drop out of indexing entirely, so the single highlight, the
       arrows and the typeahead all operate on the VISIBLE set only. */
    items: t ? e.current.filter(t) : e.current,
    /* The unfiltered registration order — multi-select commits in catalogue
       order even when the query hides some selected rows. */
    allItems: e.current,
    highlightedIndex: n,
    pointerDriven: i,
    register: l,
    setHighlighted: d,
    pointerLeave: f
  }), [n, i, s, l, d, f, t]);
}
function dc(t) {
  const e = ta(), n = N(e);
  n.current = e;
  const r = N(null);
  fe(() => {
    var c, u;
    const l = { label: t.label(), activate: t.activate, group: ((c = t.group) == null ? void 0 : c.trim()) || void 0, itemId: t.itemId };
    return r.current = l, (u = n.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !t.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !t.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !t.disabled && e && i >= 0 && Wo(l.nativeEvent) && e.setHighlighted(i, "pointer");
  } };
}
function na(t, e, n, r) {
  const i = N(-1);
  i.current = e.highlightedIndex;
  const o = N(e);
  o.current = e;
  const s = N(t);
  s.current = t;
  const a = N(r);
  a.current = r;
  const l = N({ text: "", time: 0 }), c = N(!1);
  c.current || (c.current = !0, n.current = (u) => {
    var g, x, v, y, w, k;
    if (!s.current) return;
    const d = (g = a.current) == null ? void 0 : g.onSelectAll;
    if (d && (u.metaKey || u.ctrlKey) && u.key.toLowerCase() === "a") {
      u.preventDefault(), u.stopImmediatePropagation(), d();
      return;
    }
    const f = u.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (u.key.length === 1 || u.key === "Enter" || u.key === "Escape")) {
      const S = (v = (x = a.current) == null ? void 0 : x.onFieldKey) == null ? void 0 : v.call(x, u);
      (!!((y = a.current) != null && y.onFieldKey) || o.current.items.length > 0) && (u.stopImmediatePropagation(), S && u.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (u.key === "ArrowDown" || u.key === "ArrowUp") {
        u.preventDefault(), u.stopImmediatePropagation();
        const S = u.key === "ArrowDown" ? 1 : -1, C = (i.current + S + m.length) % m.length;
        o.current.setHighlighted(C, "keyboard");
      } else if (u.key === "ArrowRight") {
        u.preventDefault(), u.stopImmediatePropagation();
        const S = i.current;
        S >= 0 && S < m.length && m[S].submenu && m[S].activate();
      } else if (u.key === "ArrowLeft")
        u.preventDefault(), u.stopImmediatePropagation(), (k = (w = a.current) == null ? void 0 : w.onCloseSub) == null || k.call(w);
      else if (u.key === "Enter" || u.key === " ") {
        u.preventDefault(), u.stopImmediatePropagation();
        const S = i.current;
        S >= 0 && S < m.length && m[S].activate();
      } else if (u.key.length === 1 && !u.ctrlKey && !u.metaKey && !u.altKey) {
        u.preventDefault(), u.stopImmediatePropagation();
        const S = Date.now(), C = (S - l.current.time > 500 ? "" : l.current.text) + u.key.toLowerCase();
        if (l.current = { text: C, time: S }, !C) return;
        const D = i.current + 1;
        for (let M = 0; M < m.length; M++) {
          const T = (D + M) % m.length;
          if (m[T].label.toLowerCase().startsWith(C)) {
            o.current.setHighlighted(T, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function ra(t, e, n, r, i, o, s) {
  const a = N(e);
  a.current = e;
  const l = N(t);
  l.current = t;
  const c = N(i);
  c.current = i;
  const u = N(s == null ? void 0 : s.ignoreFields);
  u.current = s == null ? void 0 : s.ignoreFields;
  const d = N(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const f = N(!1);
  f.current || (f.current = !0, o.current = (h) => {
    if (!l.current || c.current) return;
    const m = r.current;
    if (m && m.contains(h.target)) return;
    if (d.current && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), n.current(h);
      return;
    }
    if (u.current) {
      const x = h.target;
      if (x && x.closest("input, textarea, [contenteditable]")) return;
    }
    a.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), n.current(h));
  });
}
function ia(t, e) {
  const n = N(t);
  n.current = t;
  const r = N(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!n.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function no({ edge: t, show: e }) {
  return /* @__PURE__ */ p(
    "div",
    {
      "data-menu-scroll-cue": t,
      "data-show": e ? "true" : "false",
      className: `ui-menu-scroll-cue${t === "top" ? " ui-menu-scroll-cue--top" : ""}`,
      "aria-hidden": !0
    }
  );
}
function qi({
  open: t,
  onClose: e,
  onOpenChange: n,
  trigger: r,
  align: i = "left",
  width: o,
  theme: s,
  children: a,
  morph: l = !0,
  contentClassName: c,
  maxMenuHeight: u,
  initialHighlightIndex: d,
  searchable: f = !1,
  searchPlaceholder: h,
  searchIcon: m,
  searchFilter: g,
  searchValue: x,
  onSearchValueChange: v,
  multiple: y,
  onEscapeKeyDown: w
}) {
  const k = cn(), S = Gl(s, k), C = S.theme, [D, M] = oe([]), [T, A] = oe(null), E = Dr(), F = Fi();
  _i(F);
  const H = N(null), q = N(null), V = N(t);
  V.current = t;
  const [U, G] = oe(t), [K, pe] = oe(""), ie = f && x !== void 0, ye = ie ? x : K, I = ie ? v ?? (() => {
  }) : pe, ze = N(x ?? "");
  fe(() => {
    t || (ze.current = x ?? "");
  }, [t, x]);
  const _e = ie && ye === ze.current ? "" : ye, Se = Mr(), he = N(null), me = Mt(), we = {
    padding: `${ne(8, 12, me)}px ${ne(12, 16, me)}px`,
    fontSize: `${ne(12, 14, me)}px`
  }, [Me, de] = oe(0), le = f && !ie;
  fe(() => {
    var rt;
    if (!le || !t) return;
    const z = (rt = q.current) == null ? void 0 : rt.querySelector("[data-menu-items]");
    if (!z) return;
    const ee = () => de(z.offsetWidth - z.clientWidth);
    ee();
    const $e = new ResizeObserver(ee);
    return $e.observe(z), () => $e.disconnect();
  }, [t, le, ye]);
  const Ae = je(() => {
    if (!f) return;
    const z = _e.trim().toLowerCase();
    return z ? (ee) => {
      var $e;
      return g ? g(z, ee.label, ee.group) : ee.label.toLowerCase().includes(z) || ((($e = ee.group) == null ? void 0 : $e.toLowerCase().includes(z)) ?? !1);
    } : Zf;
  }, [_e, f, g]), ce = jo(Ae), We = f && _e.trim() !== "" && ce.items.length === 0, Oe = !!y, W = le || Oe, R = ce.allItems.map((z) => z.itemId).filter((z) => !!z), X = ce.items.map((z) => z.itemId).filter((z) => !!z), Y = Zl({
    mode: "draft",
    selectedIds: (y == null ? void 0 : y.selectedIds) ?? tc,
    itemIds: R,
    visibleIds: X,
    max: y == null ? void 0 : y.max,
    disabledIds: y == null ? void 0 : y.disabledIds,
    indicator: y == null ? void 0 : y.indicator,
    onCommit: y == null ? void 0 : y.onCommit
  }), xe = N(Y.reset);
  xe.current = Y.reset;
  const j = typeof (y == null ? void 0 : y.commitLabel) == "function" ? y.commitLabel(Y.count) : (y == null ? void 0 : y.commitLabel) ?? `Select ${Y.count}`;
  fe(() => {
    if (t)
      return G(!0), ie || pe(""), ce.setHighlighted(d ?? -1, "keyboard"), xe.current(), Ul(() => {
        n == null || n(!1), e == null || e();
      });
    M([]);
  }, [t, d, n, e]), fe(() => {
    if (!t || !F) return;
    const z = (ee) => {
      if (ee.pointerType !== "touch") return;
      const $e = ee.target;
      $e && (q.current && q.current.contains($e) || H.current && H.current.contains($e) || $e instanceof Element && $e.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), e == null || e()));
    };
    return F.addEventListener("pointerdown", z, { capture: !0 }), () => F.removeEventListener("pointerdown", z, { capture: !0 });
  }, [t, F, n, e]);
  const J = te(() => {
    const z = H.current;
    if (!z || !z.isConnected) return null;
    const ee = z.getBoundingClientRect();
    return { left: ee.left, top: ee.top, width: ee.width, height: ee.height };
  }, []), be = Ki({
    visible: t,
    morph: l,
    anchor: J,
    onClosed: () => G(!1)
  }), se = N(() => {
  }), ue = N(() => {
  }), ke = N(() => {
  }), Je = te((z) => {
    if (z.key === "Enter") {
      if (ln(z)) return !0;
      const ee = ce.highlightedIndex, $e = ce.items[ee >= 0 ? ee : 0];
      return $e == null || $e.activate(), !0;
    }
    return z.key === "Escape" ? (n == null || n(!1), e == null || e(), !0) : !1;
  }, [ce, n, e]);
  na(t && D.length === 0, ce, se, {
    onFieldKey: Je,
    onSelectAll: Oe ? () => Y.setAll(!0) : void 0
  }), ia(t, ue), ra(t, ce, se, q, D.length > 0, ke, {
    ignoreFields: ie,
    selectAll: Oe
  });
  const Ge = N(null), qe = te((z) => {
    var ee;
    if (z) {
      z.addEventListener("keydown", se.current, { capture: !0 }), z.addEventListener("wheel", ue.current, { passive: !1 });
      const $e = z.ownerDocument;
      Ge.current = $e, $e.addEventListener("keydown", ke.current, { capture: !0 }), tn(!0);
    } else
      (ee = Ge.current) == null || ee.removeEventListener("keydown", ke.current, { capture: !0 }), Ge.current = null, tn(!1);
    q.current = z, be(z);
  }, [be]), [B, ae] = oe({ top: 0, left: 0, maxH: mf, side: "bottom", ready: !1 }), [Le, Be] = oe(0), [Fe, tn] = oe(!1);
  fe(() => {
    t && H.current && Be(H.current.getBoundingClientRect().width);
  }, [t]), Ws({
    anchorRef: H,
    panelRef: q,
    open: t && Fe,
    maxHeight: u,
    onPosition: ae
  });
  const [pt, nn] = oe({ top: !1, bottom: !1 });
  fe(() => {
    if (!t || !Fe) {
      nn((it) => it.top || it.bottom ? { top: !1, bottom: !1 } : it);
      return;
    }
    const z = q.current;
    if (!z) return;
    const ee = W ? z.querySelector("[data-menu-items]") : z;
    if (!ee) return;
    const $e = (it, It) => {
      nn((Ft) => Ft.top === it && Ft.bottom === It ? Ft : { top: it, bottom: It });
    }, rt = () => {
      $e(
        ee.scrollTop > 1,
        ee.scrollTop + ee.clientHeight < ee.scrollHeight - 1
      );
    };
    rt(), ee.addEventListener("scroll", rt, { passive: !0 });
    const St = typeof ResizeObserver < "u" ? new ResizeObserver(rt) : null;
    St == null || St.observe(ee);
    const Ke = typeof MutationObserver < "u" ? new MutationObserver(rt) : null;
    Ke == null || Ke.observe(ee, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Ve = ee.ownerDocument.defaultView;
    return Ve == null || Ve.addEventListener("resize", rt), () => {
      ee.removeEventListener("scroll", rt), St == null || St.disconnect(), Ke == null || Ke.disconnect(), Ve == null || Ve.removeEventListener("resize", rt);
    };
  }, [t, Fe, W, B.maxH, B.ready, B.top, B.left, K]), fe(() => {
    var z;
    if (B.ready && t) {
      if (f) {
        (z = he.current ?? H.current) == null || z.focus();
        return;
      }
      const ee = q.current;
      ee && ee.ownerDocument.activeElement !== ee && !ee.contains(ee.ownerDocument.activeElement) && ee.focus();
    }
  }, [B.ready, t, f]), fe(() => {
    if (!t || !f) return;
    if (ce.items.length === 0) {
      ce.highlightedIndex !== -1 && ce.setHighlighted(-1, "keyboard");
      return;
    }
    const z = ce.highlightedIndex;
    (z < 0 || z >= ce.items.length) && ce.setHighlighted(0, "keyboard");
  }, [t, ye, f, ce.items.length]), lt(() => {
    var ee;
    if (!t || ce.highlightedIndex < 0 || ce.pointerDriven) return;
    const z = (ee = q.current) == null ? void 0 : ee.querySelector(`[data-ei="${ce.highlightedIndex}"]`);
    Zn(z, "nearest");
  }, [t, ce.highlightedIndex, ce.pointerDriven]);
  const zt = te((z) => {
    if (!(!z && !V.current)) {
      if (!z && ot.current) {
        if (ie) return;
        Rt.current = !0;
      }
      n ? n(z) : z || e == null || e();
    }
  }, [n, e]), Ot = N(U);
  Ot.current = U;
  const ot = N(!1), Rt = N(!1), wt = te(() => {
    if (!V.current && Ot.current) {
      if (Rt.current) {
        Rt.current = !1, ot.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), kt = At.isValidElement(r) ? r : null, hn = N(!1), ft = te(() => {
    const z = H.current;
    z && (hn.current = !0, z.focus(), setTimeout(() => {
      hn.current = !1;
    }, 0));
  }, []), Qt = kt ? At.cloneElement(kt, {
    ref: (z) => {
      H.current = z;
      const ee = kt.props.ref;
      typeof ee == "function" ? ee(z) : ee && (ee.current = z);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...ie ? { type: kt.props.type ?? "text" } : {},
    ...ie ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": t ? `${Se}-content` : void 0,
      "aria-activedescendant": t && ce.highlightedIndex >= 0 ? `${Se}-opt-${ce.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (z) => {
      var ee, $e;
      ($e = (ee = kt.props).onPointerDownCapture) == null || $e.call(ee, z), ot.current = !0, Rt.current = !1, setTimeout(() => {
        ot.current = !1;
      }, 0);
    },
    onPointerDown: (z) => {
      var ee, $e, rt;
      if (($e = (ee = kt.props).onPointerDown) == null || $e.call(ee, z), sc(((rt = z.currentTarget) == null ? void 0 : rt.ownerDocument) ?? F, z), ie) {
        z.preventDefault();
        const St = V.current;
        St || n == null || n(!0);
        const Ke = H.current;
        Ke == null || Ke.focus(), !St && Ke instanceof HTMLInputElement && Ke.select();
      } else !V.current && Ot.current && !Rt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (z) => {
      var ee, $e;
      ($e = (ee = kt.props).onKeyDownCapture) == null || $e.call(ee, z), ie && z.key === " " && z.stopPropagation();
    },
    onClick: (z) => {
      var ee, $e;
      ($e = (ee = kt.props).onClick) == null || $e.call(ee, z), wt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (z) => {
      var ee, $e;
      if (hn.current) {
        hn.current = !1;
        return;
      }
      ($e = (ee = kt.props).onFocus) == null || $e.call(ee, z);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (z) => {
      var $e, rt, St, Ke;
      if ((rt = ($e = kt.props).onBlur) == null || rt.call($e, z), !ie || !V.current) return;
      const ee = z.relatedTarget;
      ee && ((St = q.current) != null && St.contains(ee) || (Ke = H.current) != null && Ke.contains(ee)) || setTimeout(() => {
        var It;
        const Ve = H.current;
        if (!Ve || !V.current) return;
        const it = Ve.ownerDocument.activeElement;
        it && (Ve.contains(it) || (It = q.current) != null && It.contains(it)) || (n == null || n(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (z) => {
      var ee, $e;
      if (($e = (ee = kt.props).onKeyDown) == null || $e.call(ee, z), !(!ie || !V.current)) {
        if (z.key === "ArrowDown" || z.key === "ArrowUp") {
          z.preventDefault();
          const rt = ce.items;
          if (rt.length === 0) return;
          const St = z.key === "ArrowDown" ? 1 : -1, Ke = (ce.highlightedIndex + St + rt.length) % rt.length;
          ce.setHighlighted(Ke, "keyboard");
        } else if (z.key === "Enter") {
          if (z.preventDefault(), ln(z)) return;
          const rt = ce.highlightedIndex, St = ce.items[rt >= 0 ? rt : 0];
          St == null || St.activate();
        }
      }
    }
  }) : r, qt = /* @__PURE__ */ $("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ $("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      _e.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Gt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${W ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return fe(() => {
    if (!t || !Fe) return;
    const z = q.current;
    if (!z) return;
    const ee = z.querySelector("[data-menu-items]") ?? z;
    return Vs(ee);
  }, [t, Fe, W]), /* @__PURE__ */ $(yt.Root, { open: t || U, onOpenChange: zt, modal: !1, children: [
    /* @__PURE__ */ p(yt.Trigger, { asChild: !0, children: Qt }),
    /* @__PURE__ */ p(yt.Portal, { container: E ?? void 0, children: /* @__PURE__ */ p(Gs.Provider, { value: C, children: /* @__PURE__ */ p(Qs.Provider, { value: S.attrs, children: /* @__PURE__ */ p(ea.Provider, { value: { chain: D, setChain: M, morph: l, keyboardOpened: T, setKeyboardOpened: A }, children: /* @__PURE__ */ p(ji.Provider, { value: ce, children: /* @__PURE__ */ p(cc.Provider, { value: { query: ye, setQuery: I }, children: /* @__PURE__ */ p(ec.Provider, { value: Oe ? Y : null, children: /* @__PURE__ */ p(uc.Provider, { value: Se, children: /* @__PURE__ */ $(
      yt.Content,
      {
        id: `${Se}-content`,
        ref: qe,
        onEscapeKeyDown: w,
        onPointerMoveCapture: Js,
        tabIndex: ie ? void 0 : -1,
        ...S.attrs,
        "data-ui-fixed": !0,
        className: `${Gt} ${o || ""} ${c || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: B.left,
          top: B.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : Le || void 0,
          maxHeight: B.maxH,
          visibility: B.ready ? "visible" : "hidden"
        },
        onPointerLeave: ce.pointerLeave,
        onPointerDownOutside: (z) => {
          const ee = z.target;
          ee != null && ee.closest('[role="menu"], [data-radix-menu-content]') && z.preventDefault(), ee && H.current && H.current.contains(ee) && z.preventDefault();
        },
        onInteractOutside: (z) => {
          z.type === "dismissableLayer.focusOutside" && D.length > 0 && z.preventDefault();
        },
        onFocusCapture: ie ? (z) => {
          z.target === z.currentTarget && (z.stopPropagation(), ft());
        } : void 0,
        onFocusOutside: ie ? (z) => {
          var $e;
          const ee = z.target;
          ee && (ee === H.current || ($e = H.current) != null && $e.contains(ee)) && z.preventDefault();
        } : void 0,
        onCloseAutoFocus: ie ? (z) => {
          z.preventDefault(), ft();
        } : void 0,
        children: [
          le && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Me }, children: /* @__PURE__ */ $("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: we, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Ni, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: he,
                value: ye,
                onChange: (z) => I(z.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            ye ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (z) => z.stopPropagation(),
                onClick: () => {
                  var z;
                  I(""), (z = he.current) == null || z.focus();
                },
                children: /* @__PURE__ */ p($r, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          W ? /* @__PURE__ */ $("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(no, { edge: "top", show: pt.top }),
            a,
            We && qt,
            /* @__PURE__ */ p(no, { edge: "bottom", show: pt.bottom })
          ] }) : /* @__PURE__ */ $(Nt, { children: [
            /* @__PURE__ */ p(no, { edge: "top", show: pt.top }),
            a,
            We && qt,
            /* @__PURE__ */ p(no, { edge: "bottom", show: pt.bottom })
          ] }),
          Oe && (y == null ? void 0 : y.footer) !== !1 && /* @__PURE__ */ p(
            ic,
            {
              count: Y.count,
              max: y == null ? void 0 : y.max,
              hiddenCount: (y == null ? void 0 : y.hiddenNote) === !1 ? 0 : Y.hiddenCount,
              clear: (y == null ? void 0 : y.clear) !== !1,
              theme: C,
              onClear: Y.clear,
              hero: {
                label: j,
                onClick: () => {
                  Y.commit(), zt(!1);
                },
                disabled: Y.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function eh({
  item: t,
  isActive: e,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const a = _o(() => o(t.id));
  return /* @__PURE__ */ p(
    yt.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${s.rowText} ${e ? "" : s.rowTextHover}`,
      onSelect: (l) => {
        if (a.takeGhost()) {
          l.preventDefault();
          return;
        }
        if (a.suppressSelect()) {
          i || l.preventDefault();
          return;
        }
        i || l.preventDefault(), o(t.id);
      },
      onClick: a.onClick,
      onPointerDown: a.onPointerDown,
      onPointerUp: a.onPointerUp,
      onPointerCancel: a.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ p("span", { className: `truncate ${e ? s.rowActiveText : ""}`, children: r ? r(t) : t.name })
    }
  );
}
function th({
  open: t,
  onClose: e,
  items: n,
  activeId: r,
  onSelect: i,
  onRename: o,
  onDuplicate: s,
  onDelete: a,
  onCreate: l,
  onImport: c,
  onExport: u,
  onReset: d,
  onTrash: f,
  closeOnSelect: h,
  readOnly: m = !1,
  theme: g,
  align: x,
  label: v,
  header: y,
  itemLabel: w,
  trigger: k,
  minItems: S = 1,
  itemRender: C,
  morph: D = !0,
  contentClassName: M,
  itemActions: T,
  footerActions: A
}) {
  const E = Wi(), F = Zs(), [H, q] = oe(null), [V, U] = oe(""), [G, K] = oe(null), pe = N(V);
  pe.current = V;
  const ie = N(null), ye = N(null), [I, ze] = oe(null), _e = te((W) => {
    ye.current = W, ze(W);
  }, []), Se = Xl({
    open: t,
    scroller: () => ye.current,
    row: () => {
      var W;
      return ((W = ye.current) == null ? void 0 : W.querySelector('[data-active="1"]')) ?? null;
    }
  });
  fe(() => {
    if (!t) return;
    const W = (X) => {
      var ue, ke;
      const Y = X.target;
      if (Y && Y.closest("input, textarea, [contenteditable]")) {
        if (H && Y === ie.current)
          if (X.key === "Enter") {
            if (X.preventDefault(), X.stopImmediatePropagation(), ln(X)) return;
            me();
          } else X.key === "Escape" && (X.preventDefault(), X.stopImmediatePropagation(), we());
        return;
      }
      const xe = (ue = ye.current) == null ? void 0 : ue.closest(".ui-menu");
      if (!xe || !xe.contains(X.target)) return;
      const j = xe.ownerDocument, J = [...xe.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], be = [...xe.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], se = [...J, ...be];
      if (X.key === "ArrowDown" || X.key === "ArrowUp") {
        X.preventDefault(), X.stopImmediatePropagation();
        const Je = j.activeElement;
        let Ge = Je ? se.indexOf(Je) : -1;
        if (Ge < 0 && Je) {
          const Le = Je.closest("[data-im-row]"), Be = Le == null ? void 0 : Le.querySelector('[role="menuitem"]:first-child');
          Be && (Ge = J.indexOf(Be));
        }
        const qe = X.key === "ArrowDown" ? 1 : -1, B = Ge < 0 ? qe === 1 ? 0 : se.length - 1 : (Ge + qe + se.length) % se.length, ae = se[B];
        ae == null || ae.focus({ preventScroll: !0 }), Zn((ae == null ? void 0 : ae.closest("[data-im-row]")) ?? ae, "nearest", ye.current);
        return;
      }
      if (X.key === "ArrowLeft" || X.key === "ArrowRight") {
        const Je = j.activeElement, Ge = Je == null ? void 0 : Je.closest("[data-im-row]");
        if (!Ge) return;
        X.preventDefault(), X.stopImmediatePropagation();
        const qe = [...Ge.querySelectorAll('[role="menuitem"]')].slice(1);
        if (qe.length === 0) return;
        const B = Je && Ge.contains(Je) ? qe.indexOf(Je) : -1, ae = X.key === "ArrowRight" ? 1 : -1, Le = B < 0 ? 0 : (B + ae + qe.length) % qe.length;
        (ke = qe[Le]) == null || ke.focus({ preventScroll: !0 });
        return;
      }
    }, R = (I == null ? void 0 : I.ownerDocument) ?? null;
    return R == null || R.addEventListener("keydown", W, { capture: !0 }), () => R == null ? void 0 : R.removeEventListener("keydown", W, { capture: !0 });
  }, [t, H, I]), fe(() => {
    if (!H) return;
    const W = n.find((xe) => xe.id === H);
    W && !V && U(W.name);
    const R = requestAnimationFrame(() => {
      const xe = ie.current;
      xe && (xe.focus(), xe.select());
    });
    let X = 0;
    const Y = window.setInterval(() => {
      const xe = ie.current;
      if (X++, !xe || X > 12) {
        clearInterval(Y);
        return;
      }
      xe.ownerDocument.activeElement !== xe && (xe.focus(), xe.select());
    }, 50);
    return () => {
      cancelAnimationFrame(R), clearInterval(Y);
    };
  }, [H]), fe(() => {
    if (H) {
      const W = n.find((R) => R.id === H);
      W && !V && U(W.name);
    }
  }, [H, n]);
  const he = (W, R) => {
    K(null), q(W), U(R);
  }, me = () => {
    if (!H) return;
    const W = pe.current.trim(), R = n.some((Y) => Y.id === H);
    if (!W) {
      if (!R) {
        const Y = o(H, W);
        if (typeof Y == "string" && Y) {
          K(Y);
          return;
        }
      }
      q(null), U(""), K(null);
      return;
    }
    const X = o(H, W);
    if (typeof X == "string" && X) {
      K(X);
      return;
    }
    K(null), q(null), U("");
  }, we = () => {
    q(null), U(""), K(null);
  }, Me = w || y.replace(/S$/, "").replace(/s$/, ""), de = () => {
    q(null), U(""), K(null), e(!1);
  }, le = () => {
    if (!l) return;
    const W = l();
    if (!W) return;
    const R = typeof W == "string" ? W : W.id, X = typeof W == "string" ? "" : W.name ?? "";
    R && he(R, X);
  }, Ae = !!H && !n.some((W) => W.id === H), ce = `new ${Me}`, We = (W, R) => /* @__PURE__ */ $(Nt, { children: [
    /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
      "input",
      {
        ref: ie,
        autoFocus: !0,
        value: V,
        "aria-label": W ? `Name new ${Me}` : `Rename ${R}`,
        onChange: (X) => {
          U(X.target.value), G && K(null);
        },
        onKeyDown: (X) => {
          if (X.key === "Enter") {
            if (X.preventDefault(), X.stopPropagation(), ln(X)) return;
            me();
          }
          X.key === "Escape" && (X.preventDefault(), X.stopPropagation(), we());
        },
        className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
        style: W ? {
          ...F,
          lineHeight: nt && Hs() > 0 ? "20px" : "16px",
          ...nt ? { fontSize: "max(16px, 1rem)" } : {}
        } : nt ? { ...F, fontSize: "max(16px, 1rem)" } : F
      }
    ) }),
    /* @__PURE__ */ p(
      yt.Item,
      {
        "aria-label": W ? `Create ${Me}` : `Confirm rename ${R}`,
        title: W ? `Create ${Me}` : `Confirm rename ${R}`,
        className: `shrink-0 ${E.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${E.editConfirm}`,
        onSelect: (X) => {
          X.preventDefault(), me();
        },
        onTouchStart: () => {
        },
        children: /* @__PURE__ */ p(hr, { className: E.btnIcon, "aria-hidden": !0 })
      }
    ),
    /* @__PURE__ */ p(
      yt.Item,
      {
        "aria-label": W ? `Cancel new ${Me}` : `Cancel rename ${R}`,
        title: W ? `Cancel new ${Me}` : `Cancel rename ${R}`,
        className: `shrink-0 ${E.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${E.editCancel}`,
        onSelect: (X) => {
          X.preventDefault(), we();
        },
        onTouchStart: () => {
        },
        children: /* @__PURE__ */ p($r, { className: E.btnIcon, "aria-hidden": !0 })
      }
    )
  ] }), Oe = G ? /* @__PURE__ */ p(
    "p",
    {
      role: "alert",
      "data-im-error": !0,
      className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
      children: G
    }
  ) : null;
  return /* @__PURE__ */ $(
    qi,
    {
      open: t,
      onOpenChange: (W) => {
        if (W)
          q(null), U(""), K(null);
        else {
          const R = !!H && n.some((X) => X.id === H);
          H && R && V.trim() && o(H, V.trim()), q(null), U(""), K(null);
        }
        (!W || !m) && e(W);
      },
      width: "w-80",
      theme: g,
      align: x,
      trigger: k,
      morph: D,
      contentClassName: M,
      onEscapeKeyDown: (W) => {
        const R = W.target;
        H && R && R.closest("input, textarea, [contenteditable]") && W.preventDefault();
      },
      children: [
        /* @__PURE__ */ p("div", { className: `shrink-0 ${E.headerText}`, children: y }),
        /* @__PURE__ */ p("div", { ref: _e, "data-im-list": !0, onPointerEnter: Se.engage, onPointerDown: Se.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: n.map((W) => {
          const R = W.id === r, X = H === W.id, Y = W.name.trim() || "item", xe = !!W.builtin, j = (T == null ? void 0 : T(W)) ?? [];
          return /* @__PURE__ */ $(At.Fragment, { children: [
            /* @__PURE__ */ p("div", { "data-im-row": W.id, "data-active": R ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${R || X ? E.rowActiveBg : E.rowHoverBg} ${H && !X ? "opacity-40 pointer-events-none" : ""}`, children: X ? We(!1, Y) : /* @__PURE__ */ $(Nt, { children: [
              /* @__PURE__ */ p(
                eh,
                {
                  item: W,
                  isActive: R,
                  itemSize: F,
                  itemRender: C,
                  closeOnSelect: h,
                  onSelect: i,
                  d: E
                }
              ),
              j.map((J, be) => {
                const se = m || !!J.disabled, ue = xe && be === j.length - 1;
                return /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", children: /* @__PURE__ */ p(sr, { content: J.tooltip ?? J.label, children: /* @__PURE__ */ p(
                  yt.Item,
                  {
                    "aria-label": J.label,
                    "data-im-action": J.id,
                    className: `shrink-0 ${E.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${R ? E.btnActive : E.btnBase}${ue ? " mr-1" : ""}${se ? ` ${E.btnDisabled}` : ""}`,
                    onSelect: (ke) => {
                      ke.preventDefault(), !se && (J.onSelect(W), J.closeOnSelect !== !1 && de());
                    },
                    onTouchStart: () => {
                    },
                    disabled: se,
                    children: J.icon
                  }
                ) }) }, J.id);
              }),
              !xe && /* @__PURE__ */ $(Nt, { children: [
                /* @__PURE__ */ p(
                  yt.Item,
                  {
                    "aria-label": `Rename ${Y}`,
                    title: `Rename ${Y}`,
                    className: `shrink-0 ${E.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${R ? E.btnActive : E.btnBase}`,
                    onSelect: (J) => {
                      J.preventDefault(), he(W.id, W.name);
                    },
                    onTouchStart: () => {
                    },
                    disabled: m,
                    children: /* @__PURE__ */ p(sd, { className: E.btnIcon, "aria-hidden": !0 })
                  }
                ),
                s && /* @__PURE__ */ p(
                  yt.Item,
                  {
                    "aria-label": `Duplicate ${Y}`,
                    title: `Duplicate ${Y}`,
                    className: `shrink-0 ${E.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${R ? E.btnActive : E.btnBase}`,
                    onSelect: (J) => {
                      J.preventDefault();
                      const be = s(W.id);
                      be && he(be, `${W.name} Copy`);
                    },
                    onTouchStart: () => {
                    },
                    disabled: m,
                    children: /* @__PURE__ */ p(Al, { className: E.btnIcon, "aria-hidden": !0 })
                  }
                ),
                /* @__PURE__ */ p(
                  yt.Item,
                  {
                    "aria-label": `Delete ${Y}`,
                    title: `Delete ${Y}`,
                    className: `shrink-0 ${E.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= S ? E.btnDisabled : R ? E.btnDangerActive : E.btnDanger}`,
                    onSelect: (J) => {
                      J.preventDefault(), a(W.id);
                    },
                    onTouchStart: () => {
                    },
                    disabled: m || n.length <= S,
                    children: /* @__PURE__ */ p(ps, { className: E.btnIcon, "aria-hidden": !0 })
                  }
                )
              ] })
            ] }) }),
            X && Oe
          ] }, W.id);
        }) }),
        /* @__PURE__ */ $("div", { className: "shrink-0", children: [
          d && /* @__PURE__ */ $(Nt, { children: [
            /* @__PURE__ */ p(yt.Separator, { className: E.separator }),
            /* @__PURE__ */ $(
              yt.Item,
              {
                className: `w-full text-left ${E.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
                onSelect: (W) => {
                  W.preventDefault(), d();
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: [
                  /* @__PURE__ */ p(ei, { className: `${E.btnIcon} ${E.icon}` }),
                  "Reset to Default"
                ]
              }
            )
          ] }),
          (l || c || u || f || Ae && !l) && /* @__PURE__ */ p(yt.Separator, { className: E.separator }),
          Ae && !l && /* @__PURE__ */ $(Nt, { children: [
            /* @__PURE__ */ p("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: We(!0, ce) }),
            Oe
          ] }),
          l && (Ae ? /* @__PURE__ */ $(Nt, { children: [
            /* @__PURE__ */ p("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: We(!0, ce) }),
            Oe
          ] }) : /* @__PURE__ */ $(
            yt.Item,
            {
              className: `w-full text-left ${E.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
              onSelect: (W) => {
                W.preventDefault(), le();
              },
              onTouchStart: () => {
              },
              disabled: m,
              children: [
                /* @__PURE__ */ p(Bo, { className: `${E.btnIcon} ${E.icon}` }),
                "New ",
                Me
              ]
            }
          )),
          c && /* @__PURE__ */ $(
            yt.Item,
            {
              className: `w-full text-left ${E.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
              onSelect: (W) => {
                W.preventDefault(), c();
              },
              onTouchStart: () => {
              },
              disabled: m,
              children: [
                /* @__PURE__ */ $("svg", { className: `${E.btnIcon} ${E.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
                  /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
                ] }),
                "Import"
              ]
            }
          ),
          u && /* @__PURE__ */ $(
            yt.Item,
            {
              className: `w-full text-left ${E.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
              onSelect: (W) => {
                W.preventDefault(), u();
              },
              onTouchStart: () => {
              },
              disabled: m,
              children: [
                /* @__PURE__ */ $("svg", { className: `${E.btnIcon} ${E.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
                  /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
                ] }),
                "Export"
              ]
            }
          ),
          f && /* @__PURE__ */ $(
            yt.Item,
            {
              className: `w-full text-left ${E.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${E.itemDefault} ui-row`,
              onSelect: (W) => {
                W.preventDefault(), f();
              },
              onTouchStart: () => {
              },
              disabled: m,
              children: [
                /* @__PURE__ */ p(ps, { className: `${E.btnIcon} ${E.icon}` }),
                "Trash"
              ]
            }
          ),
          A && A.length > 0 && /* @__PURE__ */ $(Nt, { children: [
            /* @__PURE__ */ p(yt.Separator, { className: E.separator }),
            A.map((W) => {
              const R = m || !!W.disabled;
              return /* @__PURE__ */ $(
                yt.Item,
                {
                  "data-im-footer-action": W.id,
                  className: `w-full text-left ${E.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${W.danger ? E.itemDanger : E.itemDefault} ui-row`,
                  onSelect: (X) => {
                    X.preventDefault(), !R && (W.onSelect(), W.closeOnSelect !== !1 && de());
                  },
                  onTouchStart: () => {
                  },
                  disabled: R,
                  children: [
                    W.icon,
                    W.label
                  ]
                },
                W.id
              );
            })
          ] })
        ] })
      ]
    }
  );
}
function jr({
  onClick: t,
  icon: e,
  disabled: n = !1,
  variant: r = "default",
  className: i = "",
  children: o,
  keepOpen: s = !1,
  selected: a = !1,
  rightAction: l,
  trailing: c,
  group: u,
  itemId: d
}) {
  var pe;
  Xs();
  const f = Wi(), h = Zs(), m = ac(), g = N(!1), x = N(null), v = Af(), y = !!v && d !== void 0, w = v && d !== void 0 ? v.isSelected(d) : a, k = n || (v && d !== void 0 ? !v.canToggle(d) : !1), S = () => {
    k || (v && d !== void 0 ? v.toggle(d) : t());
  }, C = _o(S, k), { myIndex: D, highlighted: M, pointerMove: T, api: A } = dc({
    label: () => lc(o),
    activate: S,
    disabled: k,
    group: u,
    itemId: d
  }), { query: E } = Xf(), F = E.trim() !== "" && D < 0, H = Qf(), q = u == null ? void 0 : u.trim(), V = !!q && D >= 0 && (D === 0 || ((pe = A == null ? void 0 : A.items[D - 1]) == null ? void 0 : pe.group) !== q), U = q && v ? ((A == null ? void 0 : A.items) ?? []).filter((ie) => ie.group === q && ie.itemId).map((ie) => ie.itemId).filter((ie) => !v.isDisabled(ie)) : [], G = v && U.length > 0 ? v.groupState(U) : "none", K = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ $(Nt, { children: [
    V && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": q,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${v && U.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: v && U.length > 0 ? /* @__PURE__ */ $("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${q}`,
              onMouseDown: (ie) => ie.preventDefault(),
              onClick: () => v.toggleGroup(U),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                To,
                {
                  checked: G === "all",
                  indeterminate: G === "some",
                  indicator: v.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: q })
        ] }) : q
      }
    ) }),
    /* @__PURE__ */ $(
      yt.Item,
      {
        ref: x,
        id: H && D >= 0 ? `${H}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ...y ? { role: "menuitemcheckbox", "aria-checked": w } : {},
        style: { ...h, display: F ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${K} ${y ? "" : a ? "ui-item-selected" : ""} ${M ? "ui-item-highlighted" : ""} ${k ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (ie) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (C.takeGhost()) {
            ie.preventDefault();
            return;
          }
          if (C.suppressSelect()) {
            (s || y) && ie.preventDefault();
            return;
          }
          if (y) {
            ie.preventDefault(), v && d !== void 0 && v.toggle(d);
            return;
          }
          s && ie.preventDefault(), t();
        },
        onClick: C.onClick,
        onPointerDown: C.onPointerDown,
        onPointerUp: C.onPointerUp,
        onPointerCancel: C.onPointerCancel,
        onPointerMove: T,
        onTouchStart: () => {
        },
        disabled: k,
        children: [
          y && /* @__PURE__ */ p(To, { checked: w, disabled: k, indicator: v.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          c && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: c }),
          l && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: l.title,
              onPointerDown: (ie) => {
                ie.stopPropagation(), ie.preventDefault(), g.current = !0, l.onClick();
              },
              onPointerUp: (ie) => ie.stopPropagation(),
              onClick: (ie) => {
                ie.stopPropagation(), ie.preventDefault();
              },
              children: l.icon
            }
          )
        ]
      }
    )
  ] });
}
function fc({ id: t, label: e, icon: n, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: a }) {
  const { chain: l, setChain: c, morph: u, keyboardOpened: d, setKeyboardOpened: f } = Hn(ea), h = l.includes(t), m = a ?? "replace", g = nt && m === "accordion", x = nt && m === "replace", v = l[l.length - 1] === t;
  Xs();
  const y = Yf(), w = Dr(), k = Fi();
  _i((w == null ? void 0 : w.ownerDocument) ?? k);
  const S = N(null), C = N(null), D = N(null), M = N(null), T = N(0), A = N(0), E = N(null), F = N(null), [H, q] = oe(h), [V, U] = oe(!1), G = !h && H;
  fe(() => {
    h && q(!0);
  }, [h]), fe(() => () => {
    F.current != null && window.clearTimeout(F.current), F.current = null;
  }, []);
  const K = () => c((j) => {
    const J = j.indexOf(t);
    return J >= 0 ? j.slice(0, J) : j;
  }), pe = (j, J) => {
    var Ge;
    const be = (Ge = S.current) == null ? void 0 : Ge.ownerDocument;
    if (!be) return;
    let se = 0;
    const ue = () => {
      be.removeEventListener("click", ke, !0), be.removeEventListener("pointerdown", Je, !0), se && window.clearTimeout(se);
    }, ke = (qe) => {
      if (Math.hypot(qe.clientX - j, qe.clientY - J) > 14) {
        ue();
        return;
      }
      const B = qe.target;
      if (B != null && B.closest('[role="menuitem"]')) {
        ue();
        return;
      }
      qe.preventDefault(), qe.stopImmediatePropagation(), ue();
    }, Je = () => ue();
    be.addEventListener("click", ke, !0), be.addEventListener("pointerdown", Je, !0), se = window.setTimeout(ue, 600);
  }, ie = () => {
    if (x && Ur(u)) {
      const j = C.current, J = M.current;
      if (j && J && j.isConnected && J.isConnected) {
        const be = j.getBoundingClientRect();
        delete J.dataset.submenuOpen, delete J.dataset.submenuInert, j.style.visibility = "hidden", Mo(A, J, be);
      }
    }
    K();
  }, ye = jo(), I = ta(), ze = N(I);
  ze.current = I;
  const _e = N(null);
  fe(() => {
    var J;
    const j = {
      label: e,
      activate: () => {
        f(t), c((be) => be.includes(t) ? be : [...be, t]);
      },
      submenu: !0
    };
    return _e.current = j, (J = ze.current) == null ? void 0 : J.register(j);
  }, []);
  const Se = I && _e.current ? I.items.indexOf(_e.current) : -1, he = Se >= 0 && Se === I.highlightedIndex, me = te(() => {
    const j = S.current;
    if (!j || !j.isConnected) return null;
    const J = j.getBoundingClientRect();
    return { left: J.left, top: J.top, width: J.width, height: J.height };
  }, []), we = Ki({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: u && !x,
    anchor: me,
    onClosed: () => q(!1)
  }), Me = N(() => {
  }), de = N(() => {
  }), le = N(() => {
  });
  na(h && v, ye, Me, {
    onCloseSub: () => {
      ie(), I && Se >= 0 && I.setHighlighted(Se, "keyboard");
    }
  });
  const Ae = N(d);
  Ae.current = d, fe(() => {
    h && (Ae.current === t ? (ye.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var j;
      return (j = C.current) == null ? void 0 : j.focus();
    }), f(null)) : ye.setHighlighted(-1, "keyboard"));
  }, [h]), ia(h, de), ra(h, ye, Me, C, !v, le), fe(() => {
    if (!g || !h) return;
    const j = S.current, J = (j == null ? void 0 : j.closest("[data-submenu-panel]")) ?? (j == null ? void 0 : j.closest('[role="menu"]'));
    if (J)
      return J.dataset.submenuOpen = "accordion", () => {
        delete J.dataset.submenuOpen;
      };
  }, [g, h]);
  const [ce, We] = oe(null);
  lt(() => {
    const j = C.current;
    if (!j) return;
    const J = () => {
      const ue = D.current;
      if (!ue) {
        j.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ke = getComputedStyle(ue), Je = (parseFloat(ke.top) || 0) + ue.getBoundingClientRect().height + (parseFloat(ke.marginBottom) || 0);
      j.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, Je)}px`);
    };
    J();
    const be = D.current;
    if (!be) return () => {
      j.style.removeProperty("--ui-submenu-sticky-top");
    };
    const se = new ResizeObserver(J);
    return se.observe(be), () => {
      se.disconnect(), j.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, ce, V]), fe(() => {
    if (!h || !V) return;
    const j = C.current;
    if (j)
      return Vs(j);
  }, [h, V, ce]), lt(() => {
    if (!h || !nt || g) {
      We(null);
      return;
    }
    const j = S.current, J = j == null ? void 0 : j.closest('[role="menu"]');
    if (!j || !J) return;
    M.current = J;
    const be = j.getBoundingClientRect(), se = J.getBoundingClientRect(), ue = parseInt(getComputedStyle(J).zIndex, 10) || 0;
    We({
      presentation: "replace",
      sideOffset: se.left - be.right,
      alignOffset: se.top - be.top,
      width: se.width,
      childZ: ue + 2
    }), J.dataset.submenuOpen = "replace", C.current && Ur(u) && (C.current.style.visibility = "hidden");
    const ke = window.setTimeout(() => {
      J.isConnected && (J.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ke), delete J.dataset.submenuOpen, delete J.dataset.submenuInert, M.current === J && (M.current = null);
    };
  }, [h, m]), lt(() => {
    if (!h || !x || !ce || !V || !Ur(u)) return;
    const j = C.current, J = M.current;
    if (!j || !J) return;
    j.style.visibility = "hidden";
    let be = 0, se = 0;
    return be = requestAnimationFrame(() => {
      se = requestAnimationFrame(() => {
        if (!j.isConnected || !J.isConnected) return;
        const ue = J.getBoundingClientRect();
        !ue.width || !ue.height || (j.style.visibility = "visible", Mo(T, j, ue));
      });
    }), () => {
      cancelAnimationFrame(be), cancelAnimationFrame(se);
    };
  }, [h, x, ce, V]), At.useLayoutEffect(() => {
    var J;
    if (!h || ye.highlightedIndex < 0 || ye.pointerDriven) return;
    const j = (J = C.current) == null ? void 0 : J.querySelector(`[data-ei="${ye.highlightedIndex}"]`);
    Zn(j, "nearest", C.current);
  }, [h, ye.highlightedIndex, ye.pointerDriven]);
  const Oe = N(null), W = te((j) => {
    var J;
    if (j) {
      j.addEventListener("keydown", Me.current, { capture: !0 }), j.addEventListener("wheel", de.current, { passive: !1 });
      const be = j.ownerDocument;
      Oe.current = be, be.addEventListener("keydown", le.current, { capture: !0 });
    } else
      (J = Oe.current) == null || J.removeEventListener("keydown", le.current, { capture: !0 }), Oe.current = null;
    C.current = j, U(!!j), we(j);
  }, [we]), R = Mt(), X = { padding: `${ne(8, 12, R)}px ${ne(12, 16, R)}px`, fontSize: ne(12, 14, R) }, Y = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${he ? " ui-item-highlighted" : ""}${G ? " ui-sub-closing" : ""}`, xe = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ $(yt.Sub, { open: h || H, onOpenChange: (j) => c((J) => {
    if (!j) {
      const be = J.indexOf(t);
      return be >= 0 ? J.slice(0, be) : J;
    }
    return J.includes(t) ? J : [...J, t];
  }), children: [
    /* @__PURE__ */ $(
      yt.SubTrigger,
      {
        ref: S,
        "data-ei": Se >= 0 ? Se : void 0,
        "data-submenu-header": nt ? "true" : void 0,
        style: X,
        className: Y,
        onTouchStart: () => {
        },
        onPointerMove: (j) => {
          const J = Wo(j.nativeEvent);
          I && Se >= 0 && J && I.setHighlighted(Se, "pointer"), J && j.defaultPrevented && j.pointerType !== "touch" && !h && !g && F.current == null && (F.current = window.setTimeout(() => {
            F.current = null, f(null), c((be) => be.includes(t) ? be : [...be, t]);
          }, 100));
        },
        onPointerLeave: () => {
          F.current != null && (window.clearTimeout(F.current), F.current = null);
        },
        onPointerDown: (j) => {
          j.pointerType === "pen" ? (j.preventDefault(), c((J) => h ? J.slice(0, J.indexOf(t)) : [...J, t])) : x && j.pointerType === "touch" && (E.current = { x: j.clientX, y: j.clientY });
        },
        onPointerUp: (j) => {
          if (!x || j.pointerType !== "touch") return;
          const J = E.current;
          E.current = null, !(!J || h) && (Math.hypot(j.clientX - J.x, j.clientY - J.y) > 8 || (f(null), pe(j.clientX, j.clientY), c((be) => be.includes(t) ? be : [...be, t])));
        },
        onPointerCancel: () => {
          E.current = null;
        },
        onClick: (j) => {
          if (Vl(j.currentTarget, j)) {
            j.preventDefault();
            return;
          }
          !g || !h || (j.preventDefault(), j.stopPropagation(), ie());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(ko, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ $("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: n }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(ko, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !g && /* @__PURE__ */ p(yt.Portal, { container: w ?? void 0, children: /* @__PURE__ */ p(
      yt.SubContent,
      {
        ref: W,
        ...y,
        onPointerMoveCapture: Js,
        "data-submenu-content": !0,
        "data-submenu-presentation": ce == null ? void 0 : ce.presentation,
        className: xe,
        align: ce ? "start" : void 0,
        sideOffset: ce ? ce.sideOffset : 8,
        alignOffset: ce ? ce.alignOffset : -4,
        collisionPadding: 8,
        style: ce ? { width: ce.width, zIndex: ce.childZ } : void 0,
        onPointerLeave: ye.pointerLeave,
        onFocusOutside: (j) => {
          const J = j.target, be = C.current;
          if (!J || !be) return;
          const se = J.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!se) return;
          if (be.contains(J) || be.contains(se)) {
            j.preventDefault();
            return;
          }
          const ue = se.getAttribute("aria-labelledby"), ke = ue ? J.ownerDocument.getElementById(ue) : null;
          ke && be.contains(ke) && j.preventDefault();
        },
        children: /* @__PURE__ */ $(ji.Provider, { value: ye, children: [
          ce && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              ref: D,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                jr,
                {
                  keepOpen: !0,
                  onClick: ie,
                  icon: /* @__PURE__ */ p(Rl, { className: "h-3.5 w-3.5 shrink-0" }),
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
const Or = 8, ub = ({ open: t, x: e, y: n, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: a, morph: l = !0 }) => {
  const c = cn(), u = a ? { theme: a, attrs: { "data-theme": a } } : c ? Gl(void 0, c) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = u, f = Mt(), h = ne(12, 14, f), m = N(null), g = Ko(), [x, v] = oe(!1), [y, w] = oe([]), [k, S] = oe(null), C = jo();
  _i((g == null ? void 0 : g.document) ?? null, t ? { x: e, y: n } : null), fe(() => {
    if (t)
      return C.setHighlighted(-1, "keyboard"), Ul(r);
  }, [t, r]);
  const D = N({ left: e, top: n });
  t && (D.current = { left: e, top: n });
  const M = te(() => ({ left: D.current.left, top: D.current.top, width: 0, height: 0 }), []), T = Ki({
    visible: !0,
    morph: l,
    anchor: M,
    cloneOnUnmount: !0
  }), A = N(() => {
  }), E = N(() => {
  }), F = N(() => {
  });
  na(t, C, A), lt(() => {
    if (!t || C.highlightedIndex < 0 || C.pointerDriven) return;
    const G = m.current;
    Zn(
      G == null ? void 0 : G.querySelector(`[data-ei="${C.highlightedIndex}"]`),
      "nearest",
      G
    );
  }, [t, C.highlightedIndex, C.pointerDriven]), ia(t, E), ra(t, C, A, m, y.length > 0, F);
  const H = N(null), q = te((G) => {
    var K;
    if (G) {
      G.addEventListener("keydown", A.current, { capture: !0 }), G.addEventListener("wheel", E.current, { passive: !1 });
      const pe = G.ownerDocument;
      H.current = pe, pe.addEventListener("keydown", F.current, { capture: !0 });
    } else
      (K = H.current) == null || K.removeEventListener("keydown", F.current, { capture: !0 }), H.current = null;
    m.current = G, v(!!G), T(G);
  }, [T]), [V, U] = oe(null);
  return lt(() => {
    var de;
    if (!t || !x || !m.current) return;
    const G = m.current, K = G.offsetWidth, pe = G.offsetHeight, ie = g ?? null, I = (ie ? Tr(ie) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, ze = (de = o == null ? void 0 : o.current) == null ? void 0 : de.getBoundingClientRect(), _e = ze ? Math.min(ze.right, I.x + I.width) : I.x + I.width, Se = ze ? Math.min(ze.bottom, I.y + I.height) : I.y + I.height, he = ze ? Math.max(ze.left, I.x) : I.x, me = ze ? Math.max(ze.top, I.y) : I.y;
    let we = Math.max(me + Or, D.current.top), Me = Math.max(he + Or, D.current.left);
    Me + K > _e && (Me = Math.max(he + Or, _e - K - Or)), we + pe > Se && (we = Math.max(me + Or, Se - pe - Or)), U({ left: Me, top: we });
  }, [t, x, e, n, o]), t ? /* @__PURE__ */ $(yt.Root, { open: t, onOpenChange: (G) => {
    G || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(yt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(yt.Portal, { children: /* @__PURE__ */ p(Gs.Provider, { value: d, children: /* @__PURE__ */ p(Qs.Provider, { value: u.attrs, children: /* @__PURE__ */ p(ea.Provider, { value: { chain: y, setChain: w, morph: l, keyboardOpened: k, setKeyboardOpened: S }, children: /* @__PURE__ */ p(ji.Provider, { value: C, children: /* @__PURE__ */ p(
      yt.Content,
      {
        ref: q,
        onPointerMoveCapture: Js,
        ...u.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (V == null ? void 0 : V.left) ?? D.current.left,
          top: (V == null ? void 0 : V.top) ?? D.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: C.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, db = ({ onClick: t, variant: e = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const a = Mt(), l = { padding: `${ne(8, 12, a)}px ${ne(12, 16, a)}px`, fontSize: ne(12, 14, a) }, c = ta(), u = N(c);
  u.current = c;
  const d = N(null), f = Yl();
  fe(() => {
    var x;
    const g = { label: lc(s), activate: () => {
      r || t();
    } };
    return d.current = g, (x = u.current) == null ? void 0 : x.register(g);
  }, []);
  const h = c && d.current ? c.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === c.highlightedIndex;
  return /* @__PURE__ */ $(
    yt.Item,
    {
      "data-ei": h >= 0 ? h : void 0,
      onClick: (g) => {
        if (!r) {
          if (f.takeGhost()) {
            g.preventDefault();
            return;
          }
          t();
        }
      },
      onPointerMove: (g) => {
        !r && c && h >= 0 && Wo(g.nativeEvent) && c.setHighlighted(h, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: l,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : e === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: s }),
        o && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, fb = () => /* @__PURE__ */ p(yt.Separator, { className: "ui-sep my-1" }), hb = (t) => /* @__PURE__ */ p(fc, { ...t, width: t.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), gt = 8, hc = "[data-modal-stack]", vo = 0.94;
function za({
  iconSize: t,
  boxSize: e,
  marginY: n,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    yr.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: n, marginBottom: n, marginRight: r },
      className: "ui-focus-fill cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] focus-visible:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ p($r, { "aria-hidden": "true", style: { width: t, height: t } })
    }
  );
}
function Fr() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function rr(t) {
  if (!t) return { top: 0, height: 0, bottom: 0 };
  const e = t.visualViewport, n = e ? e.offsetTop : 0, r = e ? e.height : t.innerHeight;
  return { top: n, height: r, bottom: n + r };
}
function nh(t, e, n) {
  const r = ++t.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${vo})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === r && (e.style.transition = `transform ${an}ms ${fr}`, e.style.transform = "none", window.setTimeout(() => {
        t.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", n());
      }, an + 60));
    });
  });
}
function Oa(t, e, n) {
  const r = ++t.current, i = e.getBoundingClientRect(), o = 1 - vo, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * vo, height: i.height * vo };
  e.style.transition = `transform ${an}ms ${fr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Kl(i, s), e.style.opacity = "0", window.setTimeout(() => {
    t.current === r && (e.style.visibility = "hidden", n(), requestAnimationFrame(() => {
      t.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, an + 60);
}
function ns(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => kn(n) && n !== t && n.matches(hc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function ro(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => kn(n) && n !== t && n.matches(hc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function Eo({
  open: t,
  onClose: e,
  title: n,
  icon: r,
  width: i,
  footer: o,
  children: s,
  onReset: a,
  morph: l = !0,
  flat: c = !1,
  fit: u,
  closable: d = !0,
  dismissOnBackdrop: f = !0,
  theme: h,
  surface: m,
  accent: g
}) {
  const x = cn(), v = js(
    { mode: h, accent: g, surface: m, context: "surface" },
    x
  ), y = v.mode, w = v.surface, k = v.accent, S = N(null), C = N(null), D = N(null), M = Mt(), T = ne(20, 24, M), A = ne(10, 12, M), E = ne(12, 14, M), F = ne(14, 16, M), H = ne(20, 24, M), q = ne(20, 24, M), V = ne(20, 24, M), U = ne(14, 16, M), G = ne(16, 20, M), K = ne(36, 44, M), pe = -(K - Math.round(E * 1.42)) / 2, ie = -(K - Math.round(F * 1.42)) / 2, ye = -(K - U) / 2, I = -(K - G) / 2, ze = ne(10, 12, M), _e = ne(12, 14, M), Se = ne(8, 10, M), he = ne(4, 6, M), me = { padding: `${A}px ${T}px` }, we = { fontSize: E }, Me = { padding: `${q}px ${H}px 16px ${H}px` }, de = { fontSize: F }, le = { padding: `0 ${H}px 16px` }, Ae = { padding: `${V}px ${H}px` }, ce = { fontSize: ze, padding: `${he}px ${Se}px` }, [We, Oe] = oe(!1), W = N(null), R = te((O) => {
    S.current = O, O && (W.current = O), Oe(O !== null);
  }, []), X = Dr(), Y = Ko(), xe = N(Y);
  xe.current = Y;
  const j = N(null), J = N(!1), [be, se] = oe(null), ue = N(null), ke = N(!1), Je = N(!1), Ge = N(0), qe = N({ w: 0, h: 0 }), B = N(!1), [ae, Le] = oe(!1), [Be, Fe] = oe(!1), tn = N(0), pt = N(!1), [nn, zt] = oe(!1), Ot = N(l);
  Ot.current = l;
  const ot = N(!1), Rt = N(!1), wt = () => {
    Rt.current = !0, Le(!0);
  }, kt = () => {
    Rt.current = !1, Le(!1);
  };
  fe(() => {
    t || (se(null), B.current = !1, ke.current = !1, Fe(!1));
  }, [t]), lt(() => {
    if (t && !J.current) {
      const O = xe.current ?? (typeof window < "u" ? window : null), Ce = (O == null ? void 0 : O.document) ?? (typeof document < "u" ? document : null);
      Ce && (W.current = null, j.current = Gd(Ce, S.current));
    }
    J.current = t;
  }, [t]);
  const hn = te((O) => {
    O.preventDefault();
    const Ce = j.current;
    if (!Ce) return;
    const Ee = W.current;
    Ee && (Ee.isConnected || (j.current = null, Xd(Ce, Ee)));
  }, []);
  lt(() => {
    if (!t || B.current || !We || !S.current) return;
    B.current = !0;
    const O = S.current.getBoundingClientRect(), Ce = xe.current ?? null, Ee = (Ce == null ? void 0 : Ce.innerWidth) ?? 0, Ne = rr(Ce);
    se({
      left: Math.max(gt, Math.min((Ee - O.width) / 2, Ee - O.width - gt)),
      top: Math.max(Ne.top + gt, Math.min(Ne.top + (Ne.height - O.height) / 2, Ne.bottom - O.height - gt))
    });
  }, [t, We]), lt(() => {
    if (!t || !We || !l || Fr() || !S.current) return;
    const O = S.current, Ce = ns(O), Ee = Ce[Ce.length - 1];
    wt(), Ee ? Mo(tn, O, Ee.getBoundingClientRect(), kt) : nh(tn, O, kt);
  }, [t, We]);
  const ft = te(() => {
    if (!d || pt.current) return;
    const O = S.current, Ce = !!O && ns(O).length > 0;
    if (!O || !l || Fr() || Ce) {
      e();
      return;
    }
    pt.current = !0, zt(!0), ot.current = !0, wt(), Oa(tn, O, () => {
      pt.current = !1, zt(!1), kt(), e();
    });
  }, [l, e, d]), Qt = te(() => {
    const O = S.current;
    if (!O || ot.current || !Ot.current || Fr() || ns(O).length > 0) return;
    const Ce = O.ownerDocument, Ee = O.cloneNode(!0);
    Ee.removeAttribute("data-modal-stack"), Ee.removeAttribute("data-state"), Ee.removeAttribute("role"), Ee.removeAttribute("data-aria-hidden"), Ee.removeAttribute("tabindex"), Ee.setAttribute("aria-hidden", "true"), Ee.style.pointerEvents = "none", Ce.body.appendChild(Ee), Oa({ current: 0 }, Ee, () => {
      Ee.isConnected && Ee.remove();
    });
  }, []);
  lt(() => () => Qt(), [Qt]);
  const qt = N(t);
  lt(() => {
    const O = qt.current;
    qt.current = t, O && !t && Qt();
  }, [t, We, Qt]), fe(() => {
    if (!t || !We || !l || !S.current) return;
    const O = S.current, Ce = O.parentNode;
    if (!Ce) return;
    let Ee = 0, Ne = null, Ue = !1;
    const ct = () => {
      Ee = 0;
      const Qe = ro(O);
      if (Qe.length > 0)
        O.style.opacity = "", O.style.pointerEvents = "", Ne = Qe[Qe.length - 1].getBoundingClientRect(), Ue = !0, Ee = requestAnimationFrame(ct);
      else if (Ue) {
        Ue = !1, Ne && !Fr() && (wt(), Mo(tn, O, Ne, kt)), Ne = null;
        const Ze = xe.current ?? null;
        Ze == null || Ze.setTimeout(() => {
          !O || !O.isConnected || getComputedStyle(O).opacity !== "1" && (O.style.opacity = "1", O.style.pointerEvents = "");
        }, 240);
      }
    }, ht = new MutationObserver(() => {
      !Ee && ro(O).length > 0 && (Ee = requestAnimationFrame(ct));
    });
    return ht.observe(Ce, { childList: !0 }), () => {
      ht.disconnect(), Ee && cancelAnimationFrame(Ee);
    };
  }, [t, We]), fe(() => {
    if (!We || !l || Fr() || !S.current) return;
    const O = S.current;
    let Ce = Math.round(O.getBoundingClientRect().height), Ee = !1;
    const Ne = new ResizeObserver(() => {
      if (!O.isConnected) return;
      const Ue = Math.round(O.getBoundingClientRect().height);
      if (!Ee) {
        Ee = !0, Ce = Ue;
        return;
      }
      if (Math.abs(Ue - Ce) < 1) return;
      if (ue.current || pt.current || ro(O).length > 0) {
        Ce = Ue;
        return;
      }
      if (Rt.current) return;
      const ct = Ce;
      Ce = Ue, wt();
      const ht = O.getBoundingClientRect(), Qe = rr(xe.current ?? null), Ze = !ke.current && !Je.current, $t = Ze ? Qe.top + (Qe.height - ct) / 2 : ht.top, _ = Ze ? Qe.top + (Qe.height - Ue) / 2 : ht.top;
      O.style.transition = "none", O.style.height = `${ct}px`, Ze && (O.style.top = `${$t}px`), C.current && (C.current.style.overflow = "hidden"), O.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          O.style.height === `${ct}px` && (O.style.transition = `height ${an}ms ${fr}${Ze ? `, top ${an}ms ${fr}` : ""}`, O.style.height = `${Ue}px`, Ze && (O.style.top = `${_}px`), window.setTimeout(() => {
            O.style.height === `${Ue}px` && (O.style.transition = "", O.style.height = "", C.current && (C.current.style.overflow = ""), Ze && se({ left: ht.left, top: _ }), kt());
          }, an + 60));
        });
      });
    });
    return Ne.observe(O), () => Ne.disconnect();
  }, [We]), fe(() => {
    if (!We || !S.current || l && !Fr()) return;
    const O = S.current, Ce = new ResizeObserver(() => {
      if (!O.isConnected || ue.current || pt.current || Je.current || ro(O).length > 0) return;
      const Ee = xe.current ?? null, Ne = rr(Ee), Ue = (Ee == null ? void 0 : Ee.innerWidth) ?? 0, ct = O.getBoundingClientRect(), ht = Math.max(Ne.top + gt, Math.min(ct.top, Ne.bottom - ct.height - gt)), Qe = Math.max(gt, Math.min(ct.left, Ue - ct.width - gt));
      (Math.abs(ht - ct.top) > 0.5 || Math.abs(Qe - ct.left) > 0.5) && se({ left: Qe, top: ht });
    });
    return Ce.observe(O), () => Ce.disconnect();
  }, [We, l]);
  const Gt = te(() => {
    const O = S.current;
    if (!O) return null;
    const Ce = O.getBoundingClientRect();
    return { left: Ce.left, top: Ce.top, width: Ce.width, height: Ce.height };
  }, []), z = te((O, Ce) => {
    const Ee = xe.current ?? null, Ne = (Ee == null ? void 0 : Ee.innerWidth) ?? 0, Ue = rr(Ee), ct = Gt(), ht = ct ? ct.width : Math.min(Ne - gt * 2, 576), Qe = ct ? ct.height : Math.min(Ue.height - gt * 2, 400);
    return {
      left: Math.max(gt, Math.min(O, Ne - ht - gt)),
      top: Math.max(Ue.top + gt, Math.min(Ce, Ue.bottom - Qe - gt))
    };
  }, [Gt]);
  fe(() => {
    if (!t) return;
    const O = xe.current ?? null, Ce = (O == null ? void 0 : O.visualViewport) ?? null;
    if (!O || !Ce) return;
    const Ee = 120;
    Je.current = !1, qe.current = { w: O.innerWidth, h: O.innerHeight };
    let Ne = 0;
    const Ue = () => {
      if (pt.current || ue.current) return;
      const ht = (O == null ? void 0 : O.innerHeight) ?? 0, Qe = (O == null ? void 0 : O.innerWidth) ?? 0, $t = rr(O).height < ht - Ee, _ = ht < qe.current.h - Ee && Qe === qe.current.w;
      $t || _ ? (Je.current = !0, Ge.current && (clearTimeout(Ge.current), Ge.current = 0)) : Ge.current || (Ge.current = (O == null ? void 0 : O.setTimeout(() => {
        Je.current = !1, Ge.current = 0, Fe(!1);
      }, 600)) ?? 0), Fe(Je.current), !Ne && (Ne = requestAnimationFrame(() => {
        var Ye;
        Ne = 0;
        const Re = S.current;
        if (!Re) return;
        const He = rr(xe.current ?? null), st = Re.getBoundingClientRect(), et = ((Ye = xe.current) == null ? void 0 : Ye.innerWidth) ?? 0, tt = (O == null ? void 0 : O.innerHeight) ?? 0, Ht = He.height < tt - Ee || tt < qe.current.h - Ee && (O == null ? void 0 : O.innerWidth) === qe.current.w;
        qe.current = { w: (O == null ? void 0 : O.innerWidth) ?? 0, h: tt };
        const vt = st.top >= He.top + gt && st.bottom <= He.bottom - gt, Zt = () => {
          se({
            left: Math.max(gt, Math.min((et - st.width) / 2, et - st.width - gt)),
            top: Math.max(He.top + gt, Math.min(He.top + (He.height - st.height) / 2, He.bottom - st.height - gt))
          });
        };
        if (Ht && !nt) {
          if (ke.current) {
            vt || se(z(st.left, st.top));
            return;
          }
          if (vt) return;
          Zt();
          return;
        }
        if (!Je.current) {
          if (ke.current) {
            vt || se(z(st.left, st.top));
            return;
          }
          vt || Zt();
        }
      }));
    };
    Ce.addEventListener("resize", Ue), Ce.addEventListener("scroll", Ue);
    const ct = () => {
      pt.current || ue.current || Ne || (Ne = requestAnimationFrame(() => {
        Ne = 0;
        const ht = S.current;
        if (!ht) return;
        const Qe = xe.current ?? null, Ze = rr(Qe), $t = (Qe == null ? void 0 : Qe.innerWidth) ?? 0, _ = ht.getBoundingClientRect();
        if (ke.current) {
          se(z(_.left, _.top));
          return;
        }
        se({
          left: Math.max(gt, Math.min(($t - _.width) / 2, $t - _.width - gt)),
          top: Math.max(Ze.top + gt, Math.min(Ze.top + (Ze.height - _.height) / 2, Ze.bottom - _.height - gt))
        });
      }));
    };
    return O.addEventListener("orientationchange", ct), () => {
      Ce.removeEventListener("resize", Ue), Ce.removeEventListener("scroll", Ue), O.removeEventListener("orientationchange", ct), Ne && cancelAnimationFrame(Ne), Ge.current && clearTimeout(Ge.current);
    };
  }, [t, z]);
  const ee = te((O) => {
    if (O.target.closest("button")) return;
    ke.current = !0;
    const Ce = Gt();
    Ce && (se(z(Ce.left, Ce.top)), ue.current = { startX: O.clientX, startY: O.clientY, posX: Ce.left, posY: Ce.top }, O.target.setPointerCapture(O.pointerId));
  }, [Gt, z]), $e = te((O) => {
    const Ce = ue.current;
    Ce && (O.preventDefault(), se(z(Ce.posX + O.clientX - Ce.startX, Ce.posY + O.clientY - Ce.startY)));
  }, [z]), rt = te(() => {
    ue.current = null;
  }, []), St = ue.current !== null, Ke = te(() => {
    ke.current = !1;
    const O = xe.current ?? null, Ce = rr(O), Ee = (O == null ? void 0 : O.innerWidth) ?? 0, Ne = S.current, Ue = Ne ? Ne.getBoundingClientRect() : { width: 0, height: 0 };
    se({
      left: Math.max(gt, Math.min((Ee - Ue.width) / 2, Ee - Ue.width - gt)),
      top: Math.max(Ce.top + gt, Math.min(Ce.top + (Ce.height - Ue.height) / 2, Ce.bottom - Ue.height - gt))
    });
  }, []), Ve = N(0), it = te(() => {
    const O = Date.now();
    O - Ve.current < 300 ? (Ve.current = 0, Ke()) : Ve.current = O;
  }, [Ke]), It = be !== null, Ft = It ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", Vt = `${i ? `${i} w-full` : "max-w-xl w-full"}`, [mt, Xt] = oe(null);
  fe(() => {
    if (!t || u !== "visible-if-needed") {
      Xt(null);
      return;
    }
    const O = xe.current ?? null;
    if (O)
      return jl(O, (Ce) => {
        Xt((Ee) => {
          const Ne = Math.max(0, Math.floor(Ce.usable.height - gt * 2));
          return Ee === Ne ? Ee : Ne;
        });
      });
  }, [t, u]);
  const On = u === "visible-if-needed", Dn = On ? mt ?? (() => {
    const O = xe.current ?? null;
    return O ? Math.max(0, Math.floor(Tr(O).usable.height - gt * 2)) : 0;
  })() : null, jn = {
    ...It ? { left: be.left, top: be.top } : {},
    width: `min(100%, calc(100dvw - ${gt * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...On ? { maxHeight: `${Dn}px`, overflowY: "auto" } : Be ? {} : { maxHeight: `calc(100dvh - ${gt * 2}px)` }
  }, yn = te((O) => {
    if (O.key !== "Enter" || O.shiftKey || O.metaKey || O.ctrlKey || O.altKey) return;
    const Ce = O.target, Ee = D.current;
    if (!(!!Ce.closest("[data-modal-close]") || !!Ee && Ee.contains(Ce) && !!Ce.closest('button, a, [role="button"]')) && Ce.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !Ee) return;
    const Ue = Array.from(Ee.querySelectorAll("button[data-modal-confirm]")), ct = Ue.length > 0 ? Ue : Array.from(Ee.querySelectorAll("button")), ht = ct[ct.length - 1];
    !ht || ht.disabled || (O.preventDefault(), ht.click());
  }, []);
  return /* @__PURE__ */ p(qs, { theme: v, children: /* @__PURE__ */ p(yr.Root, { open: t, onOpenChange: (O) => {
    O || ft();
  }, children: /* @__PURE__ */ $(yr.Portal, { container: X ?? void 0, children: [
    /* @__PURE__ */ p(
      yr.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${nn ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (O) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (O.preventDefault(), f && ft());
        }
      }
    ),
    /* @__PURE__ */ $(
      yr.Content,
      {
        ref: R,
        "aria-modal": "true",
        onCloseAutoFocus: hn,
        onKeyDown: yn,
        onInteractOutside: (O) => {
          f || O.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": On ? "visible-if-needed" : void 0,
        "data-mode": y,
        "data-accent": k,
        "data-surface": w,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${Ft} ${Vt}`,
        style: { touchAction: "manipulation", colorScheme: y, ...Object.keys(jn).length > 0 ? jn : {} },
        children: [
          c ? /* @__PURE__ */ $(
            "div",
            {
              style: Me,
              className: `flex items-center justify-between ${St ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (O) => {
                ae || ee(O);
              },
              onPointerMove: $e,
              onPointerUp: rt,
              onClick: it,
              children: [
                /* @__PURE__ */ p(yr.Title, { style: de, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n }),
                d && /* @__PURE__ */ p(
                  za,
                  {
                    iconSize: G,
                    boxSize: K,
                    marginY: ie,
                    marginRight: I
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ $(
            "div",
            {
              style: me,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${St ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (O) => {
                ae || ee(O);
              },
              onPointerMove: $e,
              onPointerUp: rt,
              onClick: it,
              children: [
                /* @__PURE__ */ $("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(yr.Title, { style: we, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n })
                ] }),
                /* @__PURE__ */ $("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ $("button", { onClick: a, style: ce, className: "ui-focus-fill cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] focus-visible:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] focus-visible:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(ei, { style: { width: _e, height: _e } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ p(
                    za,
                    {
                      iconSize: U,
                      boxSize: K,
                      marginY: pe,
                      marginRight: ye
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: C, "data-testid": "modal-body", style: c ? le : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: D, style: c ? Ae : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function bs({ children: t }) {
  const e = Mt(), n = ne(20, 24, e), r = ne(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${n}px` }, children: t });
}
const rh = "ui-focus-fill inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", ih = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] focus-visible:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] focus-visible:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] focus-visible:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] focus-visible:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, oh = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] focus-visible:bg-[var(--ui-footer-ghost-hover-bg)] focus-visible:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] focus-visible:bg-[var(--ui-danger-hover-bg)] focus-visible:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] focus-visible:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function ar({
  variant: t = "hero",
  tone: e = "zinc",
  className: n = "",
  type: r = "button",
  ...i
}) {
  const o = ur({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${rh} ${t === "hero" ? ih[e] : oh[t]} ${n}`,
      ...i
    }
  );
}
function Xn(t = "md") {
  const e = nt && Hs() > 0;
  return t === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const sh = "max(16px, 1rem)";
function pc(t = "md") {
  const e = t === "sm" ? ur({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : ur({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return nt ? { ...e, fontSize: sh } : e;
}
const mc = _n(null);
function pb() {
  const t = Hn(mc);
  if (!t) throw new Error("useDialog must be used within DialogProvider");
  return t;
}
function mb({ children: t, theme: e, accent: n, surface: r }) {
  const [i, o] = oe(null), [s, a] = oe(!1), l = N(null), c = Mt(), u = ne(16, 20, c), d = ne(12, 14, c), f = pc(), h = N(i);
  h.current = i;
  const m = te(() => {
    const S = h.current;
    S && (S.kind === "confirm" ? S.resolve(!1) : S.kind === "prompt" ? S.resolve(null) : S.resolve());
  }, []), g = te((S) => {
    if (S.suppressKey) {
      const C = localStorage.getItem(S.suppressKey);
      if (C && Date.now() < parseInt(C, 10))
        return Promise.resolve(!0);
    }
    return new Promise((C) => {
      m(), a(!1), o({ kind: "confirm", options: S, resolve: C });
    });
  }, [m]), x = te((S) => new Promise((C) => {
    m(), o({ kind: "prompt", options: S, resolve: C });
  }), [m]), v = te((S) => new Promise((C) => {
    m(), o({ kind: "alert", options: S, resolve: C });
  }), [m]);
  fe(() => {
    if (i) {
      const S = setTimeout(() => {
        var C;
        return (C = l.current) == null ? void 0 : C.focus();
      }, 50);
      return () => clearTimeout(S);
    }
  }, [i]);
  const y = te(() => {
    var S, C;
    if (i) {
      if (i.kind === "confirm") {
        const D = i.options;
        D.suppressKey && s && localStorage.setItem(D.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((C = (S = l.current) == null ? void 0 : S.value) == null ? void 0 : C.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), w = i !== null;
  fe(() => {
    if (!w) return;
    const S = (C) => {
      C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey || (C.preventDefault(), C.stopImmediatePropagation(), !ln(C) && y());
    };
    return document.addEventListener("keydown", S, !0), () => document.removeEventListener("keydown", S, !0);
  }, [w, y]);
  const k = te(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ $(mc.Provider, { value: { confirm: g, prompt: x, alert: v }, children: [
    t,
    w && /* @__PURE__ */ p(
      Eo,
      {
        open: !0,
        onClose: k,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ $(Nt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(ar, { variant: "ghost", onClick: k, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(ar, { onClick: y, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            ar,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: y,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(ar, { "data-modal-confirm": !0, onClick: y, children: "Save" })
        ] }),
        children: /* @__PURE__ */ $("div", { className: "flex flex-col", style: { gap: u }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            nc,
            {
              block: !0,
              checked: s,
              onChange: a,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (i == null ? void 0 : i.kind) === "prompt" && /* @__PURE__ */ p(
            "input",
            {
              ref: l,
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
const ah = 500, lh = 250, ch = 5, En = 88, Fa = 4;
function uh(t, e) {
  const n = t.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  n.style.strokeDasharray = String(r), n.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const a = s - i, l = Math.min(a / e, 1);
    n.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function dh({ x: t, y: e, ms: n }) {
  const r = N(null), i = Dr();
  return fe(() => {
    r.current && uh(r.current, n);
  }, [n]), zi(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: t - En / 2,
          top: e - En / 2,
          width: En,
          height: En,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ $("svg", { ref: r, width: En, height: En, viewBox: `0 0 ${En} ${En}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: En / 2,
              cy: En / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: Fa + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: En / 2,
              cy: En / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: Fa,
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
function gb() {
  return { "data-no-longpress": "true" };
}
function fh(t) {
  const e = t.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || t.isContentEditable || t.closest("[data-no-longpress]") || t.closest("button, input, select, textarea"));
}
function yb({
  children: t,
  showRing: e = !0,
  longPressMs: n = ah,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, a] = oe(null), l = Fi(), c = N(null), u = N(null), d = N({ x: 0, y: 0, target: null }), f = N(!1), h = Math.min(lh, n * 0.5), m = N(i);
  m.current = i;
  const g = N(o);
  return g.current = o, fe(() => {
    if (!nt || !l) return;
    const x = (k) => {
      if (!gs(k.pointerType) || k.button !== 0) return;
      const S = k.target;
      if (!S.closest(r) || (m.current ? !m.current(S) : fh(S))) return;
      const C = k.clientX, D = k.clientY;
      d.current = { x: C, y: D, target: k.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: C, y: D }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const M = d.current.target;
        if (!M) return;
        const T = g.current;
        if (T) {
          T(M, C, D);
          return;
        }
        const A = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: C,
          clientY: D,
          button: 2,
          view: window
        });
        M.dispatchEvent(A);
      }, n);
    }, v = (k) => {
      if (!f.current || c.current === null) return;
      const S = k.clientX - d.current.x, C = k.clientY - d.current.y;
      Math.sqrt(S * S + C * C) > ch && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, y = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, w = (k) => {
      gs(k.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", x), l.addEventListener("pointermove", v), l.addEventListener("pointerup", y), l.addEventListener("pointercancel", y), l.addEventListener("pointerleave", w), () => {
      l.removeEventListener("pointerdown", x), l.removeEventListener("pointermove", v), l.removeEventListener("pointerup", y), l == null || l.removeEventListener("pointercancel", y), l == null || l.removeEventListener("pointerleave", w), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, n, h, r]), /* @__PURE__ */ $(Nt, { children: [
    t,
    e && s && /* @__PURE__ */ p(dh, { x: s.x, y: s.y, ms: n - h })
  ] });
}
function vb() {
  const t = tf();
  return ef ? t === null || gs(t) : !1;
}
const hh = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, ph = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, mh = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function bb({
  active: t = !1,
  warn: e = !1,
  style: n,
  className: r = "",
  type: i = "button",
  children: o,
  ...s
}) {
  return /* @__PURE__ */ p(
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
        ...e ? mh : t ? ph : hh,
        ...n
      },
      ...s,
      children: o
    }
  );
}
const An = 1900, Rn = 2100;
function Er(t, e) {
  return new Date(t, e + 1, 0).getDate();
}
function Kn(t, e, n) {
  return `${t}-${String(e + 1).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
}
function Sr(t) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!e) return null;
  const n = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > Er(n, r) ? null : { year: n, month: r, day: i };
}
function gc(t, e, n) {
  const r = t * 12 + e + n;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < An && (i = An, o = 0), i > Rn && (i = Rn, o = 11), { year: i, month: o };
}
function vr(t, e) {
  const n = new Date(t.year, t.month, t.day + e), r = { year: n.getFullYear(), month: n.getMonth(), day: n.getDate() };
  return r.year < An || r.year > Rn ? null : r;
}
function xs(t, e) {
  const n = gc(t.year, t.month, e);
  if (n.year < An || n.year > Rn) return null;
  const r = Math.min(t.day, Er(n.year, n.month));
  return { year: n.year, month: n.month, day: r };
}
function gh(t) {
  return t === "ArrowLeft" || t === "ArrowRight" || t === "ArrowUp" || t === "ArrowDown" || t === "Home" || t === "End" || t === "PageUp" || t === "PageDown";
}
function yh(t, e, n = {}) {
  const r = Sr(t);
  if (!r) return t;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = vr(r, -1);
      break;
    case "ArrowRight":
      i = vr(r, 1);
      break;
    case "ArrowUp":
      i = vr(r, -7);
      break;
    case "ArrowDown":
      i = vr(r, 7);
      break;
    case "Home":
      i = vr(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = vr(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = xs(r, n.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = xs(r, n.shiftKey ? 12 : 1);
      break;
  }
  return i ? Kn(i.year, i.month, i.day) : t;
}
const vh = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function yc(t, e, n, r) {
  return new Date(t, e, n).toLocaleDateString(r, vh);
}
function bh(t, e) {
  const n = Sr(t);
  return n ? yc(n.year, n.month, n.day, e) : t;
}
function gi(t, e, n) {
  return new Date(t, e, 1).toLocaleDateString(n, { month: "long", year: "numeric" });
}
function xh(t) {
  try {
    return new Intl.RelativeTimeFormat(t, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function wh(t, e, n, r = {}) {
  const i = yc(t, e, n, r.locale);
  return r.today ? `${i}, ${xh(r.locale)}` : i;
}
const kh = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Sh = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function xb({ selected: t, onChange: e, theme: n, showChips: r = !0, className: i = "", initialView: o }) {
  const s = cn(), a = n ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!o) return l;
    const B = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(B.getTime()) ? l : B;
  })(), u = Kn(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = oe(c.getFullYear()), [h, m] = oe(c.getMonth()), [g, x] = oe("days"), [v, y] = oe(null), [w, k] = oe(() => Kn(c.getFullYear(), c.getMonth(), c.getDate())), S = N(/* @__PURE__ */ new Map()), C = N(/* @__PURE__ */ new Map()), D = N(/* @__PURE__ */ new Map()), M = N(null), T = N(null), A = N(null), E = je(() => new Set(t), [t]), F = (B) => {
    E.has(B) ? e(t.filter((ae) => ae !== B)) : e([...t, B]);
  }, H = (B) => {
    const ae = t.indexOf(B);
    A.current = { index: Math.max(ae, 0), removedKey: B }, F(B);
  }, q = je(() => {
    const B = Er(d, h), ae = new Date(d, h, 1).getDay(), Le = [];
    for (let Be = 0; Be < ae; Be++) Le.push({ key: `pad-${Be}`, day: 0, empty: !0 });
    for (let Be = 1; Be <= B; Be++) Le.push({ key: Kn(d, h, Be), day: Be, empty: !1 });
    return Le;
  }, [d, h]), V = `${d}-${String(h + 1).padStart(2, "0")}-`, U = (B) => B.startsWith(V), G = t.find(U), K = U(w) ? w : U(u) ? u : G ?? Kn(d, h, 1), pe = (B) => {
    const ae = S.current.get(B);
    return ae ? (ae.focus(), !0) : !1;
  };
  fe(() => {
    if (g !== "days") return;
    const B = M.current;
    if (!B) return;
    const ae = S.current.get(B);
    ae && (M.current = null, ae.focus());
  }, [g, d, h, q]), fe(() => {
    if (g !== "months") return;
    const B = T.current;
    if (B == null) return;
    const ae = C.current.get(B);
    ae && (T.current = null, ae.focus());
  }, [g, d, h]), fe(() => {
    const B = A.current;
    if (!B || t.includes(B.removedKey)) return;
    A.current = null;
    const ae = t[Math.min(B.index, t.length - 1)], Le = ae != null ? D.current.get(ae) : void 0;
    if (Le) {
      Le.focus();
      return;
    }
    if (g === "days") {
      const Be = U(B.removedKey) ? B.removedKey : K;
      Be !== w && k(Be);
      const Fe = S.current.get(Be);
      Fe && Fe.focus();
    } else {
      const Be = C.current.get(h);
      Be && Be.focus();
    }
  }, [t, g, d, h, w, K]);
  const ie = (B) => f((ae) => Math.max(An, Math.min(Rn, ae + B))), ye = (B) => {
    const ae = gc(d, h, B);
    if (ae.year === d && ae.month === h) return;
    const Le = Sr(K), Be = Math.min((Le == null ? void 0 : Le.day) ?? 1, Er(ae.year, ae.month));
    f(ae.year), m(ae.month), k(Kn(ae.year, ae.month, Be));
  }, I = () => {
    if (v === null) return;
    const B = parseInt(v, 10);
    !isNaN(B) && B >= An && B <= Rn && f(B), y(null);
  }, ze = () => {
    T.current = h, x("months");
  }, _e = (B) => {
    m(B), x("days");
    const ae = `${d}-${String(B + 1).padStart(2, "0")}-`;
    let Be = t.find((Fe) => Fe.startsWith(ae)) ?? (d === l.getFullYear() && B === l.getMonth() ? u : Kn(d, B, 1));
    Sr(Be) || (Be = Kn(d, B, 1)), k(Be), M.current = Be;
  }, Se = () => {
    f(l.getFullYear()), m(l.getMonth()), x("days"), k(u), M.current = u;
  }, he = (B) => {
    const ae = Sr(B);
    ae && (k(B), ae.year !== d || ae.month !== h ? (M.current = B, f(ae.year), m(ae.month)) : pe(B));
  }, me = (B, ae) => {
    if (B.altKey || B.ctrlKey || B.metaKey || !gh(B.key)) return;
    B.preventDefault();
    const Le = yh(ae, B.key, { shiftKey: B.shiftKey });
    Le !== ae && he(Le);
  }, we = (B) => t.some((ae) => ae.startsWith(`${d}-${String(B + 1).padStart(2, "0")}`)), Me = Mt(), de = ne(4, 8, Me), le = ne(16, 20, Me), Ae = ne(10, 11, Me), ce = ne(6, 8, Me), We = ne(12, 14, Me), Oe = ne(6, 10, Me), W = ne(12, 14, Me), R = ne(8, 12, Me), X = ne(10, 12, Me), Y = ne(6, 10, Me), xe = ne(2, 6, Me), j = ne(64, 80, Me), J = { padding: de }, be = { width: le, height: le }, se = { fontSize: Ae, paddingTop: ce, paddingBottom: ce }, ue = { fontSize: We, paddingTop: Oe, paddingBottom: Oe }, ke = { fontSize: W, paddingTop: R, paddingBottom: R }, Je = { fontSize: X, padding: `${xe}px ${Y}px` }, Ge = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", qe = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ $("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ $("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ie(-1) : ye(-1),
          style: J,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(Rl, { style: be })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: ze,
          "aria-label": `${gi(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: gi(d, h)
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: v ?? String(d),
          onChange: (B) => y(B.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (B) => B.target.select(),
          onBlur: I,
          onKeyDown: (B) => {
            B.key === "Enter" && (B.preventDefault(), I()), B.key === "Escape" && y(null);
          },
          style: { width: j },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ie(1) : ye(1),
          style: J,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(ko, { style: be })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: gi(d, h) }),
    g === "months" ? /* @__PURE__ */ $("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Sh.map((B, ae) => /* @__PURE__ */ $(
        "button",
        {
          ref: (Le) => {
            Le ? C.current.set(ae, Le) : C.current.delete(ae);
          },
          type: "button",
          onClick: () => _e(ae),
          "aria-label": gi(d, ae),
          "aria-current": ae === h ? "true" : void 0,
          style: ke,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${ae === h ? Ge : qe}`,
          children: [
            B,
            we(ae) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${ae === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        B
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Se,
          style: { paddingTop: Oe, paddingBottom: Oe, fontSize: We },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ $(
      "div",
      {
        role: "group",
        "aria-label": gi(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          kh.map((B) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: se, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: B }, B)),
          q.map((B) => B.empty ? /* @__PURE__ */ p("div", {}, B.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (ae) => {
                ae ? S.current.set(B.key, ae) : S.current.delete(B.key);
              },
              type: "button",
              onClick: () => F(B.key),
              onFocus: () => k(B.key),
              onKeyDown: (ae) => me(ae, B.key),
              tabIndex: B.key === K ? 0 : -1,
              "aria-pressed": E.has(B.key),
              "aria-current": B.key === u ? "date" : void 0,
              "aria-label": wh(d, h, B.day, { today: B.key === u }),
              style: ue,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${E.has(B.key) ? Ge : qe}`,
              children: B.day
            },
            B.key
          ))
        ]
      }
    ),
    r && t.length > 0 && /* @__PURE__ */ $("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ $("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        t.length,
        " date",
        t.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: t.map((B) => {
        const ae = /* @__PURE__ */ new Date(B + "T00:00:00"), Le = ae.getFullYear() === l.getFullYear() ? ae.toLocaleString("default", { month: "short", day: "numeric" }) : ae.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ $(
          "button",
          {
            ref: (Be) => {
              Be ? D.current.set(B, Be) : D.current.delete(B);
            },
            type: "button",
            onClick: () => H(B),
            "aria-label": `Remove ${Le} — ${bh(B)}`,
            style: Je,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              Le,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          B
        );
      }) })
    ] })
  ] });
}
function wb({
  items: t,
  selected: e,
  onToggle: n,
  title: r,
  onToggleAll: i,
  allSelected: o = !1,
  toggleAllLabel: s,
  emptyHint: a = "Nothing here",
  maxHeight: l,
  disabled: c = !1,
  checkPosition: u = "leading",
  theme: d,
  className: f = ""
}) {
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), m = Mt(), g = ne(12, 16, m), x = ne(8, 12, m), v = ne(12, 14, m), y = ne(16, 20, m), w = r != null || i != null;
  return /* @__PURE__ */ $("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    w && /* @__PURE__ */ $("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: c, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ $(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          t.map((k) => {
            const S = h(k.id), C = /* @__PURE__ */ p(Ys, { checked: S, size: y });
            return /* @__PURE__ */ $(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => n(k.id),
                "aria-pressed": S,
                className: `ui-checklist-item ${S ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${x}px ${g}px`, fontSize: v },
                ...k.dataProps,
                children: [
                  u === "leading" && C,
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  u === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: C })
                ]
              },
              k.id
            );
          }),
          t.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: a })
        ]
      }
    )
  ] });
}
function kb({
  items: t,
  value: e,
  onChange: n,
  title: r,
  "aria-label": i,
  "aria-labelledby": o,
  emptyHint: s = "Nothing here",
  maxHeight: a,
  compact: l = !1,
  disabled: c = !1,
  theme: u,
  className: d = ""
}) {
  const f = Mt(), h = l ? 10 : ne(12, 16, f), m = l ? 6 : ne(8, 12, f), g = l ? 12 : ne(12, 14, f), x = l ? 14 : ne(16, 20, f), v = Mr(), y = Mr(), w = o ?? (r != null ? y : void 0);
  return /* @__PURE__ */ $("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: y, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ $(
      "div",
      {
        role: "radiogroup",
        "aria-label": w ? void 0 : i,
        "aria-labelledby": w,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          t.map((k) => {
            const S = e === k.id;
            return /* @__PURE__ */ $(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${S ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${h}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ p(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: v,
                      value: String(k.id),
                      checked: S,
                      disabled: c,
                      onChange: () => n(k.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: x, height: x }, "aria-hidden": !0, children: S && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary })
                ]
              },
              k.id
            );
          }),
          t.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const Sb = ({
  className: t,
  children: e,
  reference: n,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Ko(), { refs: a, floatingStyles: l } = Sd({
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
        fn: (c) => {
          var y;
          if (i !== "visible") return {};
          const u = (y = c.elements.floating.ownerDocument) == null ? void 0 : y.defaultView;
          if (!u) return {};
          const d = c.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), m = Math.min(d.x + d.width, u.innerWidth), g = Math.min(d.y + d.height, u.innerHeight);
          if (m <= f || g <= h) return {};
          const x = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, v = r === "top" ? h - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + x, y: c.y + v };
        }
      },
      zs(o),
      Os({ padding: 8 }),
      Fs({ padding: 8 }),
      // Final hard clamp into the viewport. Floating UI's shift measures the
      // panel's *current* DOM rect (one update behind), so a large scroll jump
      // can leave it off-screen next to a scrolled-out reference — this clamp
      // uses the freshly computed coords + measured size and always wins.
      {
        name: "viewportClamp",
        fn: (c) => {
          var g;
          const u = (g = c.elements.floating.ownerDocument) == null ? void 0 : g.defaultView;
          if (!u) return {};
          const d = c.rects.floating.width, f = c.rects.floating.height, h = Math.max(8, Math.min(c.x, u.innerWidth - d - 8)), m = Math.max(8, Math.min(c.y, u.innerHeight - f - 8));
          return { x: h, y: m };
        }
      }
    ],
    whileElementsMounted: Ll
  });
  return lt(() => {
    n && a.setReference(n);
  }, [n, a]), /* @__PURE__ */ $(Nt, { children: [
    !n && /* @__PURE__ */ p("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && zi(
      /* @__PURE__ */ p(
        "div",
        {
          ref: a.setFloating,
          className: `ui-chrome ${t}`,
          style: l,
          onMouseDown: (c) => c.stopPropagation(),
          onClick: (c) => c.stopPropagation(),
          onDragStart: (c) => c.preventDefault(),
          children: e
        }
      ),
      s.document.body
    )
  ] });
}, Ch = 250;
function Nh(t, e, n) {
  const [r, i] = At.useState(null), [o, s] = At.useState(!1), a = At.useRef(null), l = At.useRef(n);
  l.current = n;
  const c = At.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  At.useLayoutEffect(() => {
    c();
  }, [n, c]), At.useLayoutEffect(() => {
    const d = t.current;
    if (!d) return;
    const f = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), Ch), c();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [t, e, c]);
  const u = At.useMemo(
    () => {
      var d;
      return typeof window < "u" && !!((d = window.matchMedia) != null && d.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: u || o ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function qo() {
  const t = Mt(), e = nt, n = e ? ne(28, 40, t) : 28, r = e ? ne(28, 40, t) : 28, i = e ? ne(10, 14, t) : 10, o = e ? ne(10, 14, t) : 10, s = e ? ne(8, 10, t) : 8;
  return {
    toggle: { width: n, height: n },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: nt ? "max(16px, 1rem)" : o }
  };
}
const Cb = nt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Mh = nt ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", io = nt ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Th = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Nb = nt ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Mb = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Tb = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Eh = nt ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Eb = nt ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", vc = nt ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Ah = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Rh = nt ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", oo = ({ onClick: t, disabled: e, title: n, className: r = Mh, children: i }) => {
  const o = qo();
  return /* @__PURE__ */ p(sr, { content: n, children: /* @__PURE__ */ p("button", { onClick: t, disabled: e, "aria-label": n, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, so = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Ab = ({ value: t, options: e, onChange: n, disabled: r, active: i, stretch: o, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = cn(), m = l ?? bf(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", x = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, v = qo(), y = Mt(), w = s && !nt ? 24 : v.control.height, k = ur({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), S = nt ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, C = (E) => i ? i(E) : t === E, D = At.useRef(null), M = At.useRef([]), T = Math.max(0, e.findIndex((E) => C(E.v))), A = Nh(D, M, T);
  return a === "track" ? /* @__PURE__ */ $(
    "div",
    {
      ref: D,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...x,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${nt ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${so.wrap}`,
      children: [
        A.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${so.pill} ${A.motionClass}`,
            style: { ...A.style, top: 2, bottom: 2 }
          }
        ),
        e.map((E, F) => {
          const H = C(E.v), q = u && !!E.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (V) => {
                M.current[F] = V;
              },
              ...E.dataProps,
              type: "button",
              disabled: r,
              onClick: () => n(E.v),
              title: E.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? H : void 0,
              "aria-pressed": c ? void 0 : H,
              "aria-label": E.ariaLabel ?? (E.l ? void 0 : E.title),
              style: S,
              className: `ui-focus-fill relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${q ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${H ? so.active : `${so.idle} focus-visible:bg-[var(--ui-accent-hover-bg)]`}`,
              children: /* @__PURE__ */ p(
                rc,
                {
                  icon: E.icon,
                  collapse: q,
                  iconWithLabel: d,
                  active: H,
                  gap: ne(6, 8, y),
                  children: E.l
                }
              )
            },
            E.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ $("div", { ref: D, ...x, className: `relative ${Ah} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      A.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${A.motionClass}`,
          style: { ...A.style, top: 0, bottom: 0 }
        }
      ),
      e.map((E, F) => {
        const H = C(E.v);
        return /* @__PURE__ */ $(
          "button",
          {
            ref: (q) => {
              M.current[F] = q;
            },
            ...E.dataProps,
            disabled: r,
            onClick: () => n(E.v),
            title: E.title,
            style: { ...v.control, height: w },
            className: `ui-focus-fill relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${H ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)] focus-visible:bg-[var(--ui-accent-hover-bg)]"} ${E.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              E.icon,
              E.l
            ]
          },
          E.v
        );
      })
    ] })
  );
}, Rb = ({ children: t }) => /* @__PURE__ */ $("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: nt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: t }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Ih = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", $h = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Ib = ({ label: t, children: e, tall: n }) => /* @__PURE__ */ $("div", { className: n ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  t && /* @__PURE__ */ p("span", { className: n ? Ih : $h, children: t }),
  e
] }), $b = ({ leading: t, trailing: e, className: n = "" }) => /* @__PURE__ */ $("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${n}`, children: [
  t,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Db = ({ readOnly: t, onDuplicate: e, onRemove: n, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ $("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(oo, { onClick: () => r(-1), disabled: t, title: "Move up", className: io, children: /* @__PURE__ */ p(ad, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(oo, { onClick: () => r(1), disabled: t, title: "Move down", className: io, children: /* @__PURE__ */ p(ld, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(oo, { onClick: e, disabled: t, title: "Duplicate", className: io, children: /* @__PURE__ */ p(Al, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: vc }),
    /* @__PURE__ */ p(oo, { onClick: n, disabled: t, title: "Delete", className: `${io} ${Th}`, children: /* @__PURE__ */ p(ps, { className: "w-2.5 h-2.5" }) })
  ] })
);
var Ba = Object.defineProperty, Dh = (t, e) => {
  let n = {};
  for (var r in t) Ba(n, r, {
    get: t[r],
    enumerable: !0
  });
  return Ba(n, Symbol.toStringTag, { value: "Module" }), n;
};
function on(t) {
  this.content = t;
}
on.prototype = {
  constructor: on,
  find: function(t) {
    for (var e = 0; e < this.content.length; e += 2)
      if (this.content[e] === t) return e;
    return -1;
  },
  // :: (string) → ?any
  // Retrieve the value stored under `key`, or return undefined when
  // no such key exists.
  get: function(t) {
    var e = this.find(t);
    return e == -1 ? void 0 : this.content[e + 1];
  },
  // :: (string, any, ?string) → OrderedMap
  // Create a new map by replacing the value of `key` with a new
  // value, or adding a binding to the end of the map. If `newKey` is
  // given, the key of the binding will be replaced with that key.
  update: function(t, e, n) {
    var r = n && n != t ? this.remove(n) : this, i = r.find(t), o = r.content.slice();
    return i == -1 ? o.push(n || t, e) : (o[i + 1] = e, n && (o[i] = n)), new on(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(t) {
    var e = this.find(t);
    if (e == -1) return this;
    var n = this.content.slice();
    return n.splice(e, 2), new on(n);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(t, e) {
    return new on([t, e].concat(this.remove(t).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(t, e) {
    var n = this.remove(t).content.slice();
    return n.push(t, e), new on(n);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(t, e, n) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(t);
    return i.splice(o == -1 ? i.length : o, 0, e, n), new on(i);
  },
  // :: ((key: string, value: any))
  // Call the given function for each key/value pair in the map, in
  // order.
  forEach: function(t) {
    for (var e = 0; e < this.content.length; e += 2)
      t(this.content[e], this.content[e + 1]);
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by prepending the keys in this map that don't
  // appear in `map` before the keys in `map`.
  prepend: function(t) {
    return t = on.from(t), t.size ? new on(t.content.concat(this.subtract(t).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(t) {
    return t = on.from(t), t.size ? new on(this.subtract(t).content.concat(t.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(t) {
    var e = this;
    t = on.from(t);
    for (var n = 0; n < t.content.length; n += 2)
      e = e.remove(t.content[n]);
    return e;
  },
  // :: () → Object
  // Turn ordered map into a plain object.
  toObject: function() {
    var t = {};
    return this.forEach(function(e, n) {
      t[e] = n;
    }), t;
  },
  // :: number
  // The amount of keys in this map.
  get size() {
    return this.content.length >> 1;
  }
};
on.from = function(t) {
  if (t instanceof on) return t;
  var e = [];
  if (t) for (var n in t) e.push(n, t[n]);
  return new on(e);
};
function bc(t, e, n) {
  for (let r = 0; ; r++) {
    if (r == t.childCount || r == e.childCount)
      return t.childCount == e.childCount ? null : n;
    let i = t.child(r), o = e.child(r);
    if (i == o) {
      n += i.nodeSize;
      continue;
    }
    if (!i.sameMarkup(o))
      return n;
    if (i.isText && i.text != o.text) {
      let s = i.text, a = o.text, l = 0;
      for (; s[l] == a[l]; l++)
        n++;
      return l && l < s.length && l < a.length && kc(s.charCodeAt(l - 1)) && wc(s.charCodeAt(l)) && n--, n;
    }
    if (i.content.size || o.content.size) {
      let s = bc(i.content, o.content, n + 1);
      if (s != null)
        return s;
    }
    n += i.nodeSize;
  }
}
function xc(t, e, n, r) {
  for (let i = t.childCount, o = e.childCount; ; ) {
    if (i == 0 || o == 0)
      return i == o ? null : { a: n, b: r };
    let s = t.child(--i), a = e.child(--o), l = s.nodeSize;
    if (s == a) {
      n -= l, r -= l;
      continue;
    }
    if (!s.sameMarkup(a))
      return { a: n, b: r };
    if (s.isText && s.text != a.text) {
      let c = s.text, u = a.text, d = c.length, f = u.length;
      for (; d > 0 && f > 0 && c[d - 1] == u[f - 1]; )
        d--, f--, n--, r--;
      return d && f && d < c.length && kc(c.charCodeAt(d - 1)) && wc(c.charCodeAt(d)) && (n++, r++), { a: n, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = xc(s.content, a.content, n - 1, r - 1);
      if (c)
        return c;
    }
    n -= l, r -= l;
  }
}
function wc(t) {
  return t >= 56320 && t < 57344;
}
function kc(t) {
  return t >= 55296 && t < 56320;
}
class ge {
  /**
  @internal
  */
  constructor(e, n) {
    if (this.content = e, this.size = n || 0, n == null)
      for (let r = 0; r < e.length; r++)
        this.size += e[r].nodeSize;
  }
  /**
  Invoke a callback for all descendant nodes between the given two
  positions (relative to start of this fragment). Doesn't descend
  into a node when the callback returns `false`.
  */
  nodesBetween(e, n, r, i = 0, o) {
    for (let s = 0, a = 0; a < n; s++) {
      let l = this.content[s], c = a + l.nodeSize;
      if (c > e && r(l, i + a, o || null, s) !== !1 && l.content.size) {
        let u = a + 1;
        l.nodesBetween(Math.max(0, e - u), Math.min(l.content.size, n - u), r, i + u);
      }
      a = c;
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
  textBetween(e, n, r, i) {
    let o = "", s = !0;
    return this.nodesBetween(e, n, (a, l) => {
      let c = a.isText ? a.text.slice(Math.max(e, l) - l, n - l) : a.isLeaf ? i ? typeof i == "function" ? i(a) : i : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
      a.isBlock && (a.isLeaf && c || a.isTextblock) && r && (s ? s = !1 : o += r), o += c;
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
    let n = this.lastChild, r = e.firstChild, i = this.content.slice(), o = 0;
    for (n.isText && n.sameMarkup(r) && (i[i.length - 1] = n.withText(n.text + r.text), o = 1); o < e.content.length; o++)
      i.push(e.content[o]);
    return new ge(i, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, n = this.size) {
    if (e == 0 && n == this.size)
      return this;
    let r = [], i = 0;
    if (n > e)
      for (let o = 0, s = 0; s < n; o++) {
        let a = this.content[o], l = s + a.nodeSize;
        l > e && ((s < e || l > n) && (a.isText ? a = a.cut(Math.max(0, e - s), Math.min(a.text.length, n - s)) : a = a.cut(Math.max(0, e - s - 1), Math.min(a.content.size, n - s - 1))), r.push(a), i += a.nodeSize), s = l;
      }
    return new ge(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, n) {
    return e == n ? ge.empty : e == 0 && n == this.content.length ? this : new ge(this.content.slice(e, n));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(e, n) {
    let r = this.content[e];
    if (r == n)
      return this;
    let i = this.content.slice(), o = this.size + n.nodeSize - r.nodeSize;
    return i[e] = n, new ge(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new ge([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new ge(this.content.concat(e), this.size + e.nodeSize);
  }
  /**
  Compare this fragment to another one.
  */
  eq(e) {
    if (this.content.length != e.content.length)
      return !1;
    for (let n = 0; n < this.content.length; n++)
      if (!this.content[n].eq(e.content[n]))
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
    let n = this.content[e];
    if (!n)
      throw new RangeError("Index " + e + " out of range for " + this);
    return n;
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
    for (let n = 0, r = 0; n < this.content.length; n++) {
      let i = this.content[n];
      e(i, r, n), r += i.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, n = 0) {
    return bc(this, e, n);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, n = this.size, r = e.size) {
    return xc(this, e, n, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return ao(0, e);
    if (e == this.size)
      return ao(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let n = 0, r = 0; ; n++) {
      let i = this.child(n), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? ao(n + 1, o) : ao(n, r);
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
  static fromJSON(e, n) {
    if (!n)
      return ge.empty;
    if (!Array.isArray(n))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return ge.fromArray(n.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return ge.empty;
    let n, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (n || (n = e.slice(0, i)), n[n.length - 1] = o.withText(n[n.length - 1].text + o.text)) : n && n.push(o);
    }
    return new ge(n || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return ge.empty;
    if (e instanceof ge)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new ge([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
ge.empty = new ge([], 0);
const rs = { index: 0, offset: 0 };
function ao(t, e) {
  return rs.index = t, rs.offset = e, rs;
}
function Ao(t, e) {
  if (t === e)
    return !0;
  if (!(t && typeof t == "object") || !(e && typeof e == "object"))
    return !1;
  let n = Array.isArray(t);
  if (Array.isArray(e) != n)
    return !1;
  if (n) {
    if (t.length != e.length)
      return !1;
    for (let r = 0; r < t.length; r++)
      if (!Ao(t[r], e[r]))
        return !1;
  } else {
    for (let r in t)
      if (!(r in e) || !Ao(t[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in t))
        return !1;
  }
  return !0;
}
let Lt = class ws {
  /**
  @internal
  */
  constructor(e, n) {
    this.type = e, this.attrs = n;
  }
  /**
  Given a set of marks, create a new set which contains this one as
  well, in the right position. If this mark is already in the set,
  the set itself is returned. If any marks that are set to be
  [exclusive](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) with this mark are present,
  those are replaced by this one.
  */
  addToSet(e) {
    let n, r = !1;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      if (this.eq(o))
        return e;
      if (this.type.excludes(o.type))
        n || (n = e.slice(0, i));
      else {
        if (o.type.excludes(this.type))
          return e;
        !r && o.type.rank > this.type.rank && (n || (n = e.slice(0, i)), n.push(this), r = !0), n && n.push(o);
      }
    }
    return n || (n = e.slice()), r || n.push(this), n;
  }
  /**
  Remove this mark from the given set, returning a new set. If this
  mark is not in the set, the set itself is returned.
  */
  removeFromSet(e) {
    for (let n = 0; n < e.length; n++)
      if (this.eq(e[n]))
        return e.slice(0, n).concat(e.slice(n + 1));
    return e;
  }
  /**
  Test whether this mark is in the given set of marks.
  */
  isInSet(e) {
    for (let n = 0; n < e.length; n++)
      if (this.eq(e[n]))
        return !0;
    return !1;
  }
  /**
  Test whether this mark has the same type and attributes as
  another mark.
  */
  eq(e) {
    return this == e || this.type == e.type && Ao(this.attrs, e.attrs);
  }
  /**
  Convert this mark to a JSON-serializeable representation.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let n in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  /**
  Deserialize a mark from JSON.
  */
  static fromJSON(e, n) {
    if (!n)
      throw new RangeError("Invalid input for Mark.fromJSON");
    let r = e.marks[n.type];
    if (!r)
      throw new RangeError(`There is no mark type ${n.type} in this schema`);
    return r.create(n.attrs);
  }
  /**
  Test whether two sets of marks are identical.
  */
  static sameSet(e, n) {
    if (e == n)
      return !0;
    if (e.length != n.length)
      return !1;
    for (let r = 0; r < e.length; r++)
      if (!e[r].eq(n[r]))
        return !1;
    return !0;
  }
  /**
  Create a properly sorted mark set from null, a single mark, or an
  unsorted array of marks.
  */
  static setFrom(e) {
    if (!e || Array.isArray(e) && e.length == 0)
      return ws.none;
    if (e instanceof ws)
      return [e];
    let n = e.slice();
    return n.sort((r, i) => r.type.rank - i.type.rank), n;
  }
};
Lt.none = [];
class Ei extends Error {
}
class Ie {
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
  constructor(e, n, r) {
    this.content = e, this.openStart = n, this.openEnd = r;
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
  insertAt(e, n) {
    let r = Cc(this.content, e + this.openStart, n, this.openStart + 1, this.openEnd + 1);
    return r && new Ie(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, n) {
    return new Ie(Sc(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd);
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
  static fromJSON(e, n) {
    if (!n)
      return Ie.empty;
    let r = n.openStart || 0, i = n.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new Ie(ge.fromJSON(e, n.content), r, i);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, n = !0) {
    let r = 0, i = 0;
    for (let o = e.firstChild; o && !o.isLeaf && (n || !o.type.spec.isolating); o = o.firstChild)
      r++;
    for (let o = e.lastChild; o && !o.isLeaf && (n || !o.type.spec.isolating); o = o.lastChild)
      i++;
    return new Ie(e, r, i);
  }
}
Ie.empty = new Ie(ge.empty, 0, 0);
function Sc(t, e, n) {
  let { index: r, offset: i } = t.findIndex(e), o = t.maybeChild(r), { index: s, offset: a } = t.findIndex(n);
  if (i == e || o.isText) {
    if (a != n && !t.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return t.cut(0, e).append(t.cut(n));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return t.replaceChild(r, o.copy(Sc(o.content, e - i - 1, n - i - 1)));
}
function Cc(t, e, n, r, i, o) {
  let { index: s, offset: a } = t.findIndex(e), l = t.maybeChild(s);
  if (a == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, n) ? null : t.cut(0, e).append(n).append(t.cut(e));
  let c = Cc(l.content, e - a - 1, n, s == 0 ? r - 1 : 0, s == t.childCount - 1 ? i - 1 : 0, l);
  return c && t.replaceChild(s, l.copy(c));
}
function Lh(t, e, n) {
  if (n.openStart > t.depth)
    throw new Ei("Inserted content deeper than insertion position");
  if (t.depth - n.openStart != e.depth - n.openEnd)
    throw new Ei("Inconsistent open depths");
  return Nc(t, e, n, 0);
}
function Nc(t, e, n, r) {
  let i = t.index(r), o = t.node(r);
  if (i == e.index(r) && r < t.depth - n.openStart) {
    let s = Nc(t, e, n, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (n.content.size)
    if (!n.openStart && !n.openEnd && t.depth == r && e.depth == r) {
      let s = t.parent, a = s.content;
      return Nr(s, a.cut(0, t.parentOffset).append(n.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Ph(n, t);
      return Nr(o, Tc(t, s, a, e, r));
    }
  else return Nr(o, Ro(t, e, r));
}
function Mc(t, e) {
  if (!e.type.compatibleContent(t.type))
    throw new Ei("Cannot join " + e.type.name + " onto " + t.type.name);
}
function ks(t, e, n) {
  let r = t.node(n);
  return Mc(r, e.node(n)), r;
}
function Cr(t, e) {
  let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t);
}
function Si(t, e, n, r) {
  let i = (e || t).node(n), o = 0, s = e ? e.index(n) : i.childCount;
  t && (o = t.index(n), t.depth > n ? o++ : t.textOffset && (Cr(t.nodeAfter, r), o++));
  for (let a = o; a < s; a++)
    Cr(i.child(a), r);
  e && e.depth == n && e.textOffset && Cr(e.nodeBefore, r);
}
function Nr(t, e) {
  if (!t.type.validContent(e))
    throw new Ei("Invalid content for node " + t.type.name);
  return t.copy(e);
}
function Tc(t, e, n, r, i) {
  let o = t.depth > i && ks(t, e, i + 1), s = r.depth > i && ks(n, r, i + 1), a = [];
  return Si(null, t, i, a), o && s && e.index(i) == n.index(i) ? (Mc(o, s), Cr(Nr(o, Tc(t, e, n, r, i + 1)), a)) : (o && Cr(Nr(o, Ro(t, e, i + 1)), a), Si(e, n, i, a), s && Cr(Nr(s, Ro(n, r, i + 1)), a)), Si(r, null, i, a), new ge(a);
}
function Ro(t, e, n) {
  let r = [];
  if (Si(null, t, n, r), t.depth > n) {
    let i = ks(t, e, n + 1);
    Cr(Nr(i, Ro(t, e, n + 1)), r);
  }
  return Si(e, null, n, r), new ge(r);
}
function Ph(t, e) {
  let n = e.depth - t.openStart, i = e.node(n).copy(t.content);
  for (let o = n - 1; o >= 0; o--)
    i = e.node(o).copy(ge.from(i));
  return {
    start: i.resolveNoCache(t.openStart + n),
    end: i.resolveNoCache(i.content.size - t.openEnd - n)
  };
}
class Ai {
  /**
  @internal
  */
  constructor(e, n, r) {
    this.pos = e, this.path = n, this.parentOffset = r, this.depth = n.length / 3 - 1;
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
    let e = this.parent, n = this.index(this.depth);
    if (n == e.childCount)
      return null;
    let r = this.pos - this.path[this.path.length - 1], i = e.child(n);
    return r ? e.child(n).cut(r) : i;
  }
  /**
  Get the node directly before the position, if any. If the
  position points into a text node, only the part of that node
  before the position is returned.
  */
  get nodeBefore() {
    let e = this.index(this.depth), n = this.pos - this.path[this.path.length - 1];
    return n ? this.parent.child(e).cut(0, n) : e == 0 ? null : this.parent.child(e - 1);
  }
  /**
  Get the position at the given index in the parent node at the
  given depth (which defaults to `this.depth`).
  */
  posAtIndex(e, n) {
    n = this.resolveDepth(n);
    let r = this.path[n * 3], i = n == 0 ? 0 : this.path[n * 3 - 1] + 1;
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
    let e = this.parent, n = this.index();
    if (e.content.size == 0)
      return Lt.none;
    if (this.textOffset)
      return e.child(n).marks;
    let r = e.maybeChild(n - 1), i = e.maybeChild(n);
    if (!r) {
      let a = r;
      r = i, i = a;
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
    let n = this.parent.maybeChild(this.index());
    if (!n || !n.isInline)
      return null;
    let r = n.marks, i = e.parent.maybeChild(e.index());
    for (var o = 0; o < r.length; o++)
      r[o].type.spec.inclusive === !1 && (!i || !r[o].isInSet(i.marks)) && (r = r[o--].removeFromSet(r));
    return r;
  }
  /**
  The depth up to which this position and the given (non-resolved)
  position share the same parent nodes.
  */
  sharedDepth(e) {
    for (let n = this.depth; n > 0; n--)
      if (this.start(n) <= e && this.end(n) >= e)
        return n;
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
  blockRange(e = this, n) {
    if (e.pos < this.pos)
      return e.blockRange(this);
    for (let r = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); r >= 0; r--)
      if (e.pos <= this.end(r) && (!n || n(this.node(r))))
        return new Io(this, e, r);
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
    for (let n = 1; n <= this.depth; n++)
      e += (e ? "/" : "") + this.node(n).type.name + "_" + this.index(n - 1);
    return e + ":" + this.parentOffset;
  }
  /**
  @internal
  */
  static resolve(e, n) {
    if (!(n >= 0 && n <= e.content.size))
      throw new RangeError("Position " + n + " out of range");
    let r = [], i = 0, o = n;
    for (let s = e; ; ) {
      let { index: a, offset: l } = s.content.findIndex(o), c = o - l;
      if (r.push(s, a, i + l), !c || (s = s.child(a), s.isText))
        break;
      o = c - 1, i += l + 1;
    }
    return new Ai(n, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, n) {
    let r = Ka.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == n)
          return s;
      }
    else
      Ka.set(e, r = new zh());
    let i = r.elts[r.i] = Ai.resolve(e, n);
    return r.i = (r.i + 1) % Oh, i;
  }
}
class zh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Oh = 12, Ka = /* @__PURE__ */ new WeakMap();
class Io {
  /**
  Construct a node range. `$from` and `$to` should point into the
  same node until at least the given `depth`, since a node range
  denotes an adjacent set of nodes in a single parent node.
  */
  constructor(e, n, r) {
    this.$from = e, this.$to = n, this.depth = r;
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
const Fh = /* @__PURE__ */ Object.create(null);
let Jr = class Ss {
  /**
  @internal
  */
  constructor(e, n, r, i = Lt.none) {
    this.type = e, this.attrs = n, this.marks = i, this.content = r || ge.empty;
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
  nodesBetween(e, n, r, i = 0) {
    this.content.nodesBetween(e, n, r, i, this);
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
  textBetween(e, n, r, i) {
    return this.content.textBetween(e, n, r, i);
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
  hasMarkup(e, n, r) {
    return this.type == e && Ao(this.attrs, n || e.defaultAttrs || Fh) && Lt.sameSet(this.marks, r || Lt.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Ss(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Ss(this.type, this.attrs, this.content, e);
  }
  /**
  Create a copy of this node with only the content between the
  given positions. If `to` is not given, it defaults to the end of
  the node.
  */
  cut(e, n = this.content.size) {
    return e == 0 && n == this.content.size ? this : this.copy(this.content.cut(e, n));
  }
  /**
  Cut out the part of the document between the given positions, and
  return it as a `Slice` object.
  */
  slice(e, n = this.content.size, r = !1) {
    if (e == n)
      return Ie.empty;
    let i = this.resolve(e), o = this.resolve(n), s = r ? 0 : i.sharedDepth(n), a = i.start(s), c = i.node(s).content.cut(i.pos - a, o.pos - a);
    return new Ie(c, i.depth - s, o.depth - s);
  }
  /**
  Replace the part of the document between the given positions with
  the given slice. The slice must 'fit', meaning its open sides
  must be able to connect to the surrounding content, and its
  content nodes must be valid children for the node they are placed
  into. If any of this is violated, an error of type
  [`ReplaceError`](https://prosemirror.net/docs/ref/#model.ReplaceError) is thrown.
  */
  replace(e, n, r) {
    return Lh(this.resolve(e), this.resolve(n), r);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let n = this; ; ) {
      let { index: r, offset: i } = n.content.findIndex(e);
      if (n = n.maybeChild(r), !n)
        return null;
      if (i == e || n.isText)
        return n;
      e -= i + 1;
    }
  }
  /**
  Find the (direct) child node after the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childAfter(e) {
    let { index: n, offset: r } = this.content.findIndex(e);
    return { node: this.content.maybeChild(n), index: n, offset: r };
  }
  /**
  Find the (direct) child node before the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childBefore(e) {
    if (e == 0)
      return { node: null, index: 0, offset: 0 };
    let { index: n, offset: r } = this.content.findIndex(e);
    if (r < e)
      return { node: this.content.child(n), index: n, offset: r };
    let i = this.content.child(n - 1);
    return { node: i, index: n - 1, offset: r - i.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return Ai.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Ai.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, n, r) {
    let i = !1;
    return n > e && this.nodesBetween(e, n, (o) => (r.isInSet(o.marks) && (i = !0), !i)), i;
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Ec(this.marks, e);
  }
  /**
  Get the content match in this node at the given index.
  */
  contentMatchAt(e) {
    let n = this.type.contentMatch.matchFragment(this.content, 0, e);
    if (!n)
      throw new Error("Called contentMatchAt on a node with invalid content");
    return n;
  }
  /**
  Test whether replacing the range between `from` and `to` (by
  child index) with the given replacement fragment (which defaults
  to the empty fragment) would leave the node's content valid. You
  can optionally pass `start` and `end` indices into the
  replacement fragment.
  */
  canReplace(e, n, r = ge.empty, i = 0, o = r.childCount) {
    let s = this.contentMatchAt(e).matchFragment(r, i, o), a = s && s.matchFragment(this.content, n);
    if (!a || !a.validEnd)
      return !1;
    for (let l = i; l < o; l++)
      if (!this.type.allowsMarks(r.child(l).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(e, n, r, i) {
    if (i && !this.type.allowsMarks(i))
      return !1;
    let o = this.contentMatchAt(e).matchType(r), s = o && o.matchFragment(this.content, n);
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
    this.type.checkContent(this.content), Ha(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Lt.none;
    for (let n = 0; n < this.marks.length; n++) {
      let r = this.marks[n];
      Ha(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!Lt.sameSet(e, this.marks))
      throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((n) => n.type.name)}`);
    this.content.forEach((n) => n.check());
  }
  /**
  Return a JSON-serializeable representation of this node.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let n in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((n) => n.toJSON())), e;
  }
  /**
  Deserialize a node from its JSON representation.
  */
  static fromJSON(e, n) {
    if (!n)
      throw new RangeError("Invalid input for Node.fromJSON");
    let r;
    if (n.marks) {
      if (!Array.isArray(n.marks))
        throw new RangeError("Invalid mark data for Node.fromJSON");
      r = n.marks.map(e.markFromJSON);
    }
    if (n.type == "text") {
      if (typeof n.text != "string")
        throw new RangeError("Invalid text node in JSON");
      return e.text(n.text, r);
    }
    let i = ge.fromJSON(e, n.content);
    return e.nodeType(n.type).create(n.attrs, i, r);
  }
};
Jr.prototype.text = void 0;
class $o extends Jr {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    if (super(e, n, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Ec(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(e, n) {
    return this.text.slice(e, n);
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(e) {
    return e == this.marks ? this : new $o(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new $o(this.type, this.attrs, e, this.marks);
  }
  cut(e = 0, n = this.text.length) {
    return e == 0 && n == this.text.length ? this : this.withText(this.text.slice(e, n));
  }
  eq(e) {
    return this.sameMarkup(e) && this.text == e.text;
  }
  toJSON() {
    let e = super.toJSON();
    return e.text = this.text, e;
  }
}
function Ec(t, e) {
  for (let n = t.length - 1; n >= 0; n--)
    e = t[n].type.name + "(" + e + ")";
  return e;
}
function Ha(t, e, n, r) {
  for (let i in e)
    if (!(i in t))
      throw new RangeError(`Unsupported attribute ${i} for ${n} of type ${r}`);
  for (let i in t)
    t[i].validate && t[i].validate(e[i]);
}
class Ar {
  /**
  @internal
  */
  constructor(e) {
    this.validEnd = e, this.next = [], this.wrapCache = [];
  }
  /**
  @internal
  */
  static parse(e, n) {
    let r = new Bh(e, n);
    if (r.next == null)
      return Ar.empty;
    let i = Ac(r);
    r.next && r.err("Unexpected trailing text");
    let o = Vh(qh(i));
    return Yh(o, r), o;
  }
  /**
  Match a node type, returning a match after that node if
  successful.
  */
  matchType(e) {
    for (let n = 0; n < this.next.length; n++)
      if (this.next[n].type == e)
        return this.next[n].next;
    return null;
  }
  /**
  Try to match a fragment. Returns the resulting match when
  successful.
  */
  matchFragment(e, n = 0, r = e.childCount) {
    let i = this;
    for (let o = n; i && o < r; o++)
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
      let { type: n } = this.next[e];
      if (!(n.isText || n.hasRequiredAttrs()))
        return n;
    }
    return null;
  }
  /**
  @internal
  */
  compatible(e) {
    for (let n = 0; n < this.next.length; n++)
      for (let r = 0; r < e.next.length; r++)
        if (this.next[n].type == e.next[r].type)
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
  fillBefore(e, n = !1, r = 0) {
    let i = [this];
    function o(s, a) {
      let l = s.matchFragment(e, r);
      if (l && (!n || l.validEnd))
        return ge.from(a.map((c) => c.createAndFill()));
      for (let c = 0; c < s.next.length; c++) {
        let { type: u, next: d } = s.next[c];
        if (!(u.isText || u.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let f = o(d, a.concat(u));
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
    let n = this.computeWrapping(e);
    return this.wrapCache.push(e, n), n;
  }
  /**
  @internal
  */
  computeWrapping(e) {
    let n = /* @__PURE__ */ Object.create(null), r = [{ match: this, type: null, via: null }];
    for (; r.length; ) {
      let i = r.shift(), o = i.match;
      if (o.matchType(e)) {
        let s = [];
        for (let a = i; a.type; a = a.via)
          s.push(a.type);
        return s.reverse();
      }
      for (let s = 0; s < o.next.length; s++) {
        let { type: a, next: l } = o.next[s];
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in n) && (!i.type || l.validEnd) && (r.push({ match: a.contentMatch, type: a, via: i }), n[a.name] = !0);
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
    function n(r) {
      e.push(r);
      for (let i = 0; i < r.next.length; i++)
        e.indexOf(r.next[i].next) == -1 && n(r.next[i].next);
    }
    return n(this), e.map((r, i) => {
      let o = i + (r.validEnd ? "*" : " ") + " ";
      for (let s = 0; s < r.next.length; s++)
        o += (s ? ", " : "") + r.next[s].type.name + "->" + e.indexOf(r.next[s].next);
      return o;
    }).join(`
`);
  }
}
Ar.empty = new Ar(!0);
class Bh {
  constructor(e, n) {
    this.string = e, this.nodeTypes = n, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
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
function Ac(t) {
  let e = [];
  do
    e.push(Kh(t));
  while (t.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Kh(t) {
  let e = [];
  do
    e.push(Hh(t));
  while (t.next && t.next != ")" && t.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Hh(t) {
  let e = jh(t);
  for (; ; )
    if (t.eat("+"))
      e = { type: "plus", expr: e };
    else if (t.eat("*"))
      e = { type: "star", expr: e };
    else if (t.eat("?"))
      e = { type: "opt", expr: e };
    else if (t.eat("{"))
      e = _h(t, e);
    else
      break;
  return e;
}
function _a(t) {
  /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
  let e = Number(t.next);
  return t.pos++, e;
}
function _h(t, e) {
  let n = _a(t), r = n;
  return t.eat(",") && (t.next != "}" ? r = _a(t) : r = -1), t.eat("}") || t.err("Unclosed braced range"), { type: "range", min: n, max: r, expr: e };
}
function Wh(t, e) {
  let n = t.nodeTypes, r = n[e];
  if (r)
    return [r];
  let i = [];
  for (let o in n) {
    let s = n[o];
    s.isInGroup(e) && i.push(s);
  }
  return i.length == 0 && t.err("No node type or group '" + e + "' found"), i;
}
function jh(t) {
  if (t.eat("(")) {
    let e = Ac(t);
    return t.eat(")") || t.err("Missing closing paren"), e;
  } else if (/\W/.test(t.next))
    t.err("Unexpected token '" + t.next + "'");
  else {
    let e = Wh(t, t.next).map((n) => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), { type: "name", value: n }));
    return t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function qh(t) {
  let e = [[]];
  return i(o(t, 0), n()), e;
  function n() {
    return e.push([]) - 1;
  }
  function r(s, a, l) {
    let c = { term: l, to: a };
    return e[s].push(c), c;
  }
  function i(s, a) {
    s.forEach((l) => l.to = a);
  }
  function o(s, a) {
    if (s.type == "choice")
      return s.exprs.reduce((l, c) => l.concat(o(c, a)), []);
    if (s.type == "seq")
      for (let l = 0; ; l++) {
        let c = o(s.exprs[l], a);
        if (l == s.exprs.length - 1)
          return c;
        i(c, a = n());
      }
    else if (s.type == "star") {
      let l = n();
      return r(a, l), i(o(s.expr, l), l), [r(l)];
    } else if (s.type == "plus") {
      let l = n();
      return i(o(s.expr, a), l), i(o(s.expr, l), l), [r(l)];
    } else {
      if (s.type == "opt")
        return [r(a)].concat(o(s.expr, a));
      if (s.type == "range") {
        let l = a;
        for (let c = 0; c < s.min; c++) {
          let u = n();
          i(o(s.expr, l), u), l = u;
        }
        if (s.max == -1)
          i(o(s.expr, l), l);
        else
          for (let c = s.min; c < s.max; c++) {
            let u = n();
            r(l, u), i(o(s.expr, l), u), l = u;
          }
        return [r(l)];
      } else {
        if (s.type == "name")
          return [r(a, void 0, s.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function Rc(t, e) {
  return e - t;
}
function Wa(t, e) {
  let n = [];
  return r(e), n.sort(Rc);
  function r(i) {
    let o = t[i];
    if (o.length == 1 && !o[0].term)
      return r(o[0].to);
    n.push(i);
    for (let s = 0; s < o.length; s++) {
      let { term: a, to: l } = o[s];
      !a && n.indexOf(l) == -1 && r(l);
    }
  }
}
function Vh(t) {
  let e = /* @__PURE__ */ Object.create(null);
  return n(Wa(t, 0));
  function n(r) {
    let i = [];
    r.forEach((s) => {
      t[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < i.length; u++)
          i[u][0] == a && (c = i[u][1]);
        Wa(t, l).forEach((u) => {
          c || i.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let o = e[r.join(",")] = new Ar(r.indexOf(t.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let a = i[s][1].sort(Rc);
      o.next.push({ type: i[s][0], next: e[a.join(",")] || n(a) });
    }
    return o;
  }
}
function Yh(t, e) {
  for (let n = 0, r = [t]; n < r.length; n++) {
    let i = r[n], o = !i.validEnd, s = [];
    for (let a = 0; a < i.next.length; a++) {
      let { type: l, next: c } = i.next[a];
      s.push(l.name), o && !(l.isText || l.hasRequiredAttrs()) && (o = !1), r.indexOf(c) == -1 && r.push(c);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ic(t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let n in t) {
    let r = t[n];
    if (!r.hasDefault)
      return null;
    e[n] = r.default;
  }
  return e;
}
function $c(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  for (let r in t) {
    let i = t[r], o = e && e[r];
    if (o === void 0)
      if (i.hasDefault)
        o = i.default;
      else
        throw new RangeError("No value supplied for attribute " + r);
    else i.validate && i.validate(o);
    n[r] = o;
  }
  return n;
}
function Dc(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      n[r] = new Jh(t, r, e[r]);
  return n;
}
class Do {
  /**
  @internal
  */
  constructor(e, n, r) {
    this.name = e, this.schema = n, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Dc(e, r.attrs), this.defaultAttrs = Ic(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == Ar.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : $c(this.attrs, e);
  }
  /**
  Create a `Node` of this type. The given attributes are
  checked and defaulted (you can pass `null` to use the type's
  defaults entirely, if no required attributes exist). `content`
  may be a `Fragment`, a node, an array of nodes, or
  `null`. Similarly `marks` may be `null` to default to the empty
  set of marks.
  */
  create(e = null, n, r) {
    if (this.isText)
      throw new Error("NodeType.create can't construct text nodes");
    return new Jr(this, this.computeAttrs(e), ge.from(n), Lt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, n, r) {
    return n = ge.from(n), this.checkContent(n), new Jr(this, this.computeAttrs(e), n, Lt.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but see if it is
  necessary to add nodes to the start or end of the given fragment
  to make it fit the node. If no fitting wrapping can be found,
  return null. Note that, due to the fact that required nodes can
  always be created, this will always succeed if you pass null or
  `Fragment.empty` as content.
  */
  createAndFill(e = null, n, r) {
    if (e = this.computeAttrs(e), n = ge.from(n), n.size) {
      let s = this.contentMatch.fillBefore(n);
      if (!s)
        return null;
      n = s.append(n);
    }
    let i = this.contentMatch.matchFragment(n), o = i && i.fillBefore(ge.empty, !0);
    return o ? new Jr(this, e, n.append(o), Lt.setFrom(r)) : null;
  }
  /**
  Returns true if the given fragment is valid content for this node
  type.
  */
  validContent(e) {
    let n = this.contentMatch.matchFragment(e);
    if (!n || !n.validEnd)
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
    for (let n = 0; n < e.length; n++)
      if (!this.allowsMarkType(e[n].type))
        return !1;
    return !0;
  }
  /**
  Removes the marks that are not allowed in this node from the given set.
  */
  allowedMarks(e) {
    if (this.markSet == null)
      return e;
    let n;
    for (let r = 0; r < e.length; r++)
      this.allowsMarkType(e[r].type) ? n && n.push(e[r]) : n || (n = e.slice(0, r));
    return n ? n.length ? n : Lt.none : e;
  }
  /**
  @internal
  */
  static compile(e, n) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new Do(o, n, s));
    let i = n.spec.topNode || "doc";
    if (!r[i])
      throw new RangeError("Schema is missing its top node type ('" + i + "')");
    if (!r.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let o in r.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return r;
  }
}
function Uh(t, e, n) {
  let r = n.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${t}, got ${o}`);
  };
}
class Jh {
  constructor(e, n, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Uh(e, n, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Vo {
  /**
  @internal
  */
  constructor(e, n, r, i) {
    this.name = e, this.rank = n, this.schema = r, this.spec = i, this.attrs = Dc(e, i.attrs), this.excluded = null;
    let o = Ic(this.attrs);
    this.instance = o ? new Lt(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Lt(this, $c(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, n) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Vo(o, i++, n, s)), r;
  }
  /**
  When there is a mark of this type in the given set, a new set
  without it is returned. Otherwise, the input set is returned.
  */
  removeFromSet(e) {
    for (var n = 0; n < e.length; n++)
      e[n].type == this && (e = e.slice(0, n).concat(e.slice(n + 1)), n--);
    return e;
  }
  /**
  Tests whether there is a mark of this type in the given set.
  */
  isInSet(e) {
    for (let n = 0; n < e.length; n++)
      if (e[n].type == this)
        return e[n];
  }
  /**
  Queries whether a given mark type is
  [excluded](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) by this one.
  */
  excludes(e) {
    return this.excluded.indexOf(e) > -1;
  }
}
class Gh {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let n = this.spec = {};
    for (let i in e)
      n[i] = e[i];
    n.nodes = on.from(e.nodes), n.marks = on.from(e.marks || {}), this.nodes = Do.compile(this.spec.nodes, this), this.marks = Vo.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", a = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = Ar.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = a == "_" ? null : a ? ja(this, a.split(" ")) : a == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : ja(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => Jr.fromJSON(this, i), this.markFromJSON = (i) => Lt.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, n = null, r, i) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof Do) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(n, r, i);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, n) {
    let r = this.nodes.text;
    return new $o(r, r.defaultAttrs, e, Lt.setFrom(n));
  }
  /**
  Create a mark with the given type and attributes.
  */
  mark(e, n) {
    return typeof e == "string" && (e = this.marks[e]), e.create(n);
  }
  /**
  @internal
  */
  nodeType(e) {
    let n = this.nodes[e];
    if (!n)
      throw new RangeError("Unknown node type: " + e);
    return n;
  }
}
function ja(t, e) {
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], o = t.marks[i], s = o;
    if (o)
      n.push(o);
    else
      for (let a in t.marks) {
        let l = t.marks[a];
        (i == "_" || l.spec.group && l.spec.group.split(" ").indexOf(i) > -1) && n.push(s = l);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return n;
}
function Xh(t) {
  return t.tag != null;
}
function Qh(t) {
  return t.style != null;
}
class Gr {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, n) {
    this.schema = e, this.rules = n, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    n.forEach((i) => {
      if (Xh(i))
        this.tags.push(i);
      else if (Qh(i)) {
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
  parse(e, n = {}) {
    let r = new Va(this, n, !1);
    return r.addAll(e, Lt.none, n.from, n.to), r.finish();
  }
  /**
  Parses the content of the given DOM node, like
  [`parse`](https://prosemirror.net/docs/ref/#model.DOMParser.parse), and takes the same set of
  options. But unlike that method, which produces a whole node,
  this one returns a slice that is open at the sides, meaning that
  the schema constraints aren't applied to the start of nodes to
  the left of the input and the end of nodes at the end.
  */
  parseSlice(e, n = {}) {
    let r = new Va(this, n, !0);
    return r.addAll(e, Lt.none, n.from, n.to), Ie.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, n, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (tp(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || n.matchesContext(o.context))) {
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
  matchStyle(e, n, r, i) {
    for (let o = i ? this.styles.indexOf(i) + 1 : 0; o < this.styles.length; o++) {
      let s = this.styles[o], a = s.style;
      if (!(a.indexOf(e) != 0 || s.context && !r.matchesContext(s.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      a.length > e.length && (a.charCodeAt(e.length) != 61 || a.slice(e.length + 1) != n))) {
        if (s.getAttrs) {
          let l = s.getAttrs(n);
          if (l === !1)
            continue;
          s.attrs = l || void 0;
        }
        return s;
      }
    }
  }
  /**
  @internal
  */
  static schemaRules(e) {
    let n = [];
    function r(i) {
      let o = i.priority == null ? 50 : i.priority, s = 0;
      for (; s < n.length; s++) {
        let a = n[s];
        if ((a.priority == null ? 50 : a.priority) < o)
          break;
      }
      n.splice(s, 0, i);
    }
    for (let i in e.marks) {
      let o = e.marks[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Ya(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Ya(s)), s.node || s.ignore || s.mark || (s.node = i);
      });
    }
    return n;
  }
  /**
  Construct a DOM parser using the parsing rules listed in a
  schema's [node specs](https://prosemirror.net/docs/ref/#model.NodeSpec.parseDOM), reordered by
  [priority](https://prosemirror.net/docs/ref/#model.GenericParseRule.priority).
  */
  static fromSchema(e) {
    return e.cached.domParser || (e.cached.domParser = new Gr(e, Gr.schemaRules(e)));
  }
}
const Lc = {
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
}, Zh = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Pc = { ol: !0, ul: !0 }, Ri = 1, Cs = 2, Ci = 4;
function qa(t, e, n) {
  return e != null ? (e ? Ri : 0) | (e === "full" ? Cs : 0) : t && t.whitespace == "pre" ? Ri | Cs : n & ~Ci;
}
class lo {
  constructor(e, n, r, i, o, s) {
    this.type = e, this.attrs = n, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = Lt.none, this.match = o || (s & Ci ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let n = this.type.contentMatch.fillBefore(ge.from(e));
      if (n)
        this.match = this.type.contentMatch.matchFragment(n);
      else {
        let r = this.type.contentMatch, i;
        return (i = r.findWrapping(e.type)) ? (this.match = r, i) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & Ri)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let n = ge.from(this.content);
    return !e && this.match && (n = n.append(this.match.fillBefore(ge.empty, !0))), this.type ? this.type.create(this.attrs, n, this.marks) : n;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Lc.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Va {
  constructor(e, n, r) {
    this.parser = e, this.options = n, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = n.topNode, o, s = qa(null, n.preserveWhitespace, 0) | (r ? Ci : 0);
    i ? o = new lo(i.type, i.attrs, Lt.none, !0, n.topMatch || i.type.contentMatch, s) : r ? o = new lo(null, null, Lt.none, !0, null, s) : o = new lo(e.schema.topNodeType, null, Lt.none, !0, null, s), this.nodes = [o], this.find = n.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  // Add a DOM node to the content. Text is inserted as text node,
  // otherwise, the node is passed to `addElement` or, if it has a
  // `style` attribute, `addElementWithStyles`.
  addDOM(e, n) {
    e.nodeType == 3 ? this.addTextNode(e, n) : e.nodeType == 1 && this.addElement(e, n);
  }
  addTextNode(e, n) {
    let r = e.nodeValue, i = this.top, o = i.options & Cs ? "full" : this.localPreserveWS || (i.options & Ri) > 0, { schema: s } = this.parser;
    if (o === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (o)
        if (o === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (s.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(s.linebreakReplacement.create())) {
          let a = r.split(/\r?\n|\r/);
          for (let l = 0; l < a.length; l++)
            l && this.insertNode(s.linebreakReplacement.create(), n, !0), a[l] && this.insertNode(s.text(a[l]), n, !/\S/.test(a[l]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let a = i.content[i.content.length - 1], l = e.previousSibling;
        (!a || l && l.nodeName == "BR" || a.isText && /[ \t\r\n\u000c]$/.test(a.text)) && (r = r.slice(1));
      }
      r && this.insertNode(s.text(r), n, !/\S/.test(r)), this.findInText(e);
    } else
      this.findInside(e);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, n, r) {
    let i = this.localPreserveWS, o = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let s = e.nodeName.toLowerCase(), a;
    Pc.hasOwnProperty(s) && this.parser.normalizeLists && ep(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : Zh.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, n);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (Lc.hasOwnProperty(s))
        o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), c = !0, o.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, n);
        break e;
      }
      let d = l && l.skip ? n : this.readStyles(e, n);
      d && this.addAll(e, d), c && this.sync(o), this.needsBlock = u;
    } else {
      let c = this.readStyles(e, n);
      c && this.addElementByRule(e, l, c, l.consuming === !1 ? a : void 0);
    }
    this.localPreserveWS = i;
  }
  // Called for leaf DOM nodes that would otherwise be ignored
  leafFallback(e, n) {
    e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), n);
  }
  // Called for ignored nodes
  ignoreFallback(e, n) {
    e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), n, !0);
  }
  // Run any style parser associated with the node's styles. Either
  // return an updated array of marks, or null to indicate some of the
  // styles had a rule with `ignore` set.
  readStyles(e, n) {
    let r = e.style;
    if (r && r.length)
      for (let i = 0; i < this.parser.matchedStyles.length; i++) {
        let o = this.parser.matchedStyles[i], s = r.getPropertyValue(o);
        if (s)
          for (let a = void 0; ; ) {
            let l = this.parser.matchStyle(o, s, this, a);
            if (!l)
              break;
            if (l.ignore)
              return null;
            if (l.clearMark ? n = n.filter((c) => !l.clearMark(c)) : n = n.concat(this.parser.schema.marks[l.mark].create(l.attrs)), l.consuming === !1)
              a = l;
            else
              break;
          }
      }
    return n;
  }
  // Look up a handler for the given node. If none are found, return
  // false. Otherwise, apply it, use its return value to drive the way
  // the node's content is wrapped, and return true.
  addElementByRule(e, n, r, i) {
    let o, s;
    if (n.node)
      if (s = this.parser.schema.nodes[n.node], s.isLeaf)
        this.insertNode(s.create(n.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else {
        let l = this.enter(s, n.attrs || null, r, n.preserveWhitespace);
        l && (o = !0, r = l);
      }
    else {
      let l = this.parser.schema.marks[n.mark];
      r = r.concat(l.create(n.attrs));
    }
    let a = this.top;
    if (s && s.isLeaf)
      this.findInside(e);
    else if (i)
      this.addElement(e, r, i);
    else if (n.getContent)
      this.findInside(e), n.getContent(e, this.parser.schema).forEach((l) => this.insertNode(l, r, !1));
    else {
      let l = e;
      typeof n.contentElement == "string" ? l = e.querySelector(n.contentElement) : typeof n.contentElement == "function" ? l = n.contentElement(e) : n.contentElement && (l = n.contentElement), this.findAround(e, l, !0), this.addAll(l, r), this.findAround(e, l, !1);
    }
    o && this.sync(a) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, n, r, i) {
    let o = r || 0;
    for (let s = r ? e.childNodes[r] : e.firstChild, a = i == null ? null : e.childNodes[i]; s != a; s = s.nextSibling, ++o)
      this.findAtPoint(e, o), this.addDOM(s, n);
    this.findAtPoint(e, o);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, n, r) {
    let i, o;
    for (let s = this.open, a = 0; s >= 0; s--) {
      let l = this.nodes[s], c = l.findWrapping(e);
      if (c && (!i || i.length > c.length + a) && (i = c, o = l, !c.length))
        break;
      if (l.solid) {
        if (r)
          break;
        a += 2;
      }
    }
    if (!i)
      return null;
    this.sync(o);
    for (let s = 0; s < i.length; s++)
      n = this.enterInner(i[s], null, n, !1);
    return n;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(e, n, r) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let o = this.textblockFromContext();
      o && (n = this.enterInner(o, null, n));
    }
    let i = this.findPlace(e, n, r);
    if (i) {
      this.closeExtra();
      let o = this.top;
      o.match && (o.match = o.match.matchType(e.type));
      let s = Lt.none;
      for (let a of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(a.type) : Ua(a.type, e.type)) && (s = a.addToSet(s));
      return o.content.push(e.mark(s)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, n, r, i) {
    let o = this.findPlace(e.create(n), r, !1);
    return o && (o = this.enterInner(e, n, r, !0, i)), o;
  }
  // Open a node of the given type
  enterInner(e, n, r, i = !1, o) {
    this.closeExtra();
    let s = this.top;
    s.match = s.match && s.match.matchType(e);
    let a = qa(e, o, s.options);
    s.options & Ci && s.content.length == 0 && (a |= Ci);
    let l = Lt.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : Ua(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new lo(e, n, l, i, null, a)), this.open++, r;
  }
  // Make sure all nodes above this.open are finished and added to
  // their parents
  closeExtra(e = !1) {
    let n = this.nodes.length - 1;
    if (n > this.open) {
      for (; n > this.open; n--)
        this.nodes[n - 1].content.push(this.nodes[n].finish(e));
      this.nodes.length = this.open + 1;
    }
  }
  finish() {
    return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
  }
  sync(e) {
    for (let n = this.open; n >= 0; n--) {
      if (this.nodes[n] == e)
        return this.open = n, !0;
      this.localPreserveWS && (this.nodes[n].options |= Ri);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let n = this.open; n >= 0; n--) {
      let r = this.nodes[n].content;
      for (let i = r.length - 1; i >= 0; i--)
        e += r[i].nodeSize;
      n && e++;
    }
    return e;
  }
  findAtPoint(e, n) {
    if (this.find)
      for (let r = 0; r < this.find.length; r++)
        this.find[r].node == e && this.find[r].offset == n && (this.find[r].pos = this.currentPos);
  }
  findInside(e) {
    if (this.find)
      for (let n = 0; n < this.find.length; n++)
        this.find[n].pos == null && e.nodeType == 1 && e.contains(this.find[n].node) && (this.find[n].pos = this.currentPos);
  }
  findAround(e, n, r) {
    if (e != n && this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].pos == null && e.nodeType == 1 && e.contains(this.find[i].node) && n.compareDocumentPosition(this.find[i].node) & (r ? 2 : 4) && (this.find[i].pos = this.currentPos);
  }
  findInText(e) {
    if (this.find)
      for (let n = 0; n < this.find.length; n++)
        this.find[n].node == e && (this.find[n].pos = this.currentPos - (e.nodeValue.length - this.find[n].offset));
  }
  // Determines whether the given context string matches this context.
  matchesContext(e) {
    if (e.indexOf("|") > -1)
      return e.split(/\s*\|\s*/).some(this.matchesContext, this);
    let n = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), o = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), s = (a, l) => {
      for (; a >= 0; a--) {
        let c = n[a];
        if (c == "") {
          if (a == n.length - 1 || a == 0)
            continue;
          for (; l >= o; l--)
            if (s(a - 1, l))
              return !0;
          return !1;
        } else {
          let u = l > 0 || l == 0 && i ? this.nodes[l].type : r && l >= o ? r.node(l - o).type : null;
          if (!u || u.name != c && !u.isInGroup(c))
            return !1;
          l--;
        }
      }
      return !0;
    };
    return s(n.length - 1, this.open);
  }
  textblockFromContext() {
    let e = this.options.context;
    if (e)
      for (let n = e.depth; n >= 0; n--) {
        let r = e.node(n).contentMatchAt(e.indexAfter(n)).defaultType;
        if (r && r.isTextblock && r.defaultAttrs)
          return r;
      }
    for (let n in this.parser.schema.nodes) {
      let r = this.parser.schema.nodes[n];
      if (r.isTextblock && r.defaultAttrs)
        return r;
    }
  }
}
function ep(t) {
  for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Pc.hasOwnProperty(r) && n ? (n.appendChild(e), e = n) : r == "li" ? n = e : r && (n = null);
  }
}
function tp(t, e) {
  return (t.matches || t.msMatchesSelector || t.webkitMatchesSelector || t.mozMatchesSelector).call(t, e);
}
function Ya(t) {
  let e = {};
  for (let n in t)
    e[n] = t[n];
  return e;
}
function Ua(t, e) {
  let n = e.schema.nodes;
  for (let r in n) {
    let i = n[r];
    if (!i.allowsMarkType(t))
      continue;
    let o = [], s = (a) => {
      o.push(a);
      for (let l = 0; l < a.edgeCount; l++) {
        let { type: c, next: u } = a.edge(l);
        if (c == e || o.indexOf(u) < 0 && s(u))
          return !0;
      }
    };
    if (s(i.contentMatch))
      return !0;
  }
}
const zc = 65535, Oc = Math.pow(2, 16);
function np(t, e) {
  return t + e * Oc;
}
function Ja(t) {
  return t & zc;
}
function rp(t) {
  return (t - (t & zc)) / Oc;
}
const Fc = 1, Bc = 2, bo = 4, Kc = 8;
class Ns {
  /**
  @internal
  */
  constructor(e, n, r) {
    this.pos = e, this.delInfo = n, this.recover = r;
  }
  /**
  Tells you whether the position was deleted, that is, whether the
  step removed the token on the side queried (via the `assoc`)
  argument from the document.
  */
  get deleted() {
    return (this.delInfo & Kc) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Fc | bo)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Bc | bo)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & bo) > 0;
  }
}
class Cn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, n = !1) {
    if (this.ranges = e, this.inverted = n, !e.length && Cn.empty)
      return Cn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let n = 0, r = Ja(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        n += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + n + rp(e);
  }
  mapResult(e, n = 1) {
    return this._map(e, n, !1);
  }
  map(e, n = 1) {
    return this._map(e, n, !0);
  }
  /**
  @internal
  */
  _map(e, n, r) {
    let i = 0, o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? i : 0);
      if (l > e)
        break;
      let c = this.ranges[a + o], u = this.ranges[a + s], d = l + c;
      if (e <= d) {
        let f = c ? e == l ? -1 : e == d ? 1 : n : n, h = l + i + (f < 0 ? 0 : u);
        if (r)
          return h;
        let m = e == (n < 0 ? l : d) ? null : np(a / 3, e - l), g = e == l ? Bc : e == d ? Fc : bo;
        return (n < 0 ? e != l : e != d) && (g |= Kc), new Ns(h, g, m);
      }
      i += u - c;
    }
    return r ? e + i : new Ns(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, n) {
    let r = 0, i = Ja(n), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? r : 0);
      if (l > e)
        break;
      let c = this.ranges[a + o], u = l + c;
      if (e <= u && a == i * 3)
        return !0;
      r += this.ranges[a + s] - c;
    }
    return !1;
  }
  /**
  Calls the given function on each of the changed ranges included in
  this map.
  */
  forEach(e) {
    let n = this.inverted ? 2 : 1, r = this.inverted ? 1 : 2;
    for (let i = 0, o = 0; i < this.ranges.length; i += 3) {
      let s = this.ranges[i], a = s - (this.inverted ? o : 0), l = s + (this.inverted ? 0 : o), c = this.ranges[i + n], u = this.ranges[i + r];
      e(a, a + c, l, l + u), o += u - c;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new Cn(this.ranges, !this.inverted);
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
    return e == 0 ? Cn.empty : new Cn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Cn.empty = new Cn([]);
class Lo {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, n, r = 0, i = e ? e.length : 0) {
    this.mirror = n, this.from = r, this.to = i, this._maps = e || [], this.ownData = !(e || n);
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
  slice(e = 0, n = this.maps.length) {
    return new Lo(this._maps, this.mirror, e, n);
  }
  /**
  Add a step map to the end of this mapping. If `mirrors` is
  given, it should be the index of the step map that is the mirror
  image of this one.
  */
  appendMap(e, n) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), n != null && this.setMirror(this._maps.length - 1, n);
  }
  /**
  Add all the step maps in a given mapping to this one (preserving
  mirroring information).
  */
  appendMapping(e) {
    for (let n = 0, r = this._maps.length; n < e._maps.length; n++) {
      let i = e.getMirror(n);
      this.appendMap(e._maps[n], i != null && i < n ? r + i : void 0);
    }
  }
  /**
  Finds the offset of the step map that mirrors the map at the
  given offset, in this mapping (as per the second argument to
  `appendMap`).
  */
  getMirror(e) {
    if (this.mirror) {
      for (let n = 0; n < this.mirror.length; n++)
        if (this.mirror[n] == e)
          return this.mirror[n + (n % 2 ? -1 : 1)];
    }
  }
  /**
  @internal
  */
  setMirror(e, n) {
    this.mirror || (this.mirror = []), this.mirror.push(e, n);
  }
  /**
  Append the inverse of the given mapping to this one.
  */
  appendMappingInverted(e) {
    for (let n = e.maps.length - 1, r = this._maps.length + e._maps.length; n >= 0; n--) {
      let i = e.getMirror(n);
      this.appendMap(e._maps[n].invert(), i != null && i > n ? r - i - 1 : void 0);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new Lo();
    return e.appendMappingInverted(this), e;
  }
  /**
  Map a position through this mapping.
  */
  map(e, n = 1) {
    if (this.mirror)
      return this._map(e, n, !0);
    for (let r = this.from; r < this.to; r++)
      e = this._maps[r].map(e, n);
    return e;
  }
  /**
  Map a position through this mapping, returning a mapping
  result.
  */
  mapResult(e, n = 1) {
    return this._map(e, n, !1);
  }
  /**
  @internal
  */
  _map(e, n, r) {
    let i = 0;
    for (let o = this.from; o < this.to; o++) {
      let s = this._maps[o], a = s.mapResult(e, n);
      if (a.recover != null) {
        let l = this.getMirror(o);
        if (l != null && l > o && l < this.to) {
          o = l, e = this._maps[l].recover(a.recover);
          continue;
        }
      }
      i |= a.delInfo, e = a.pos;
    }
    return r ? e : new Ns(e, i, null);
  }
}
const is = /* @__PURE__ */ Object.create(null);
class fn {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Cn.empty;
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
  static fromJSON(e, n) {
    if (!n || !n.stepType)
      throw new RangeError("Invalid input for Step.fromJSON");
    let r = is[n.stepType];
    if (!r)
      throw new RangeError(`No step type ${n.stepType} defined`);
    return r.fromJSON(e, n);
  }
  /**
  To be able to serialize steps to JSON, each step needs a string
  ID to attach to its JSON representation. Use this method to
  register an ID for your step classes. Try to pick something
  that's unlikely to clash with steps from other modules.
  */
  static jsonID(e, n) {
    if (e in is)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return is[e] = n, n.prototype.jsonID = e, n;
  }
}
class Jt {
  /**
  @internal
  */
  constructor(e, n) {
    this.doc = e, this.failed = n;
  }
  /**
  Create a successful step result.
  */
  static ok(e) {
    return new Jt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new Jt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, n, r, i) {
    try {
      return Jt.ok(e.replace(n, r, i));
    } catch (o) {
      if (o instanceof Ei)
        return Jt.fail(o.message);
      throw o;
    }
  }
}
function oa(t, e, n) {
  let r = [];
  for (let i = 0; i < t.childCount; i++) {
    let o = t.child(i);
    o.content.size && (o = o.copy(oa(o.content, e, o))), o.isInline && (o = e(o, n, i)), r.push(o);
  }
  return ge.fromArray(r);
}
class lr extends fn {
  /**
  Create a mark step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new Ie(oa(n.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), n.openStart, n.openEnd);
    return Jt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new Ln(this.from, this.to, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return n.deleted && r.deleted || n.pos >= r.pos ? null : new lr(n.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof lr && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new lr(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number")
      throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new lr(n.from, n.to, e.markFromJSON(n.mark));
  }
}
fn.jsonID("addMark", lr);
class Ln extends fn {
  /**
  Create a mark-removing step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = new Ie(oa(n.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), n.openStart, n.openEnd);
    return Jt.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new lr(this.from, this.to, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return n.deleted && r.deleted || n.pos >= r.pos ? null : new Ln(n.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Ln && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Ln(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number")
      throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new Ln(n.from, n.to, e.markFromJSON(n.mark));
  }
}
fn.jsonID("removeMark", Ln);
class cr extends fn {
  /**
  Create a node mark step.
  */
  constructor(e, n) {
    super(), this.pos = e, this.mark = n;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return Jt.fail("No node at mark step's position");
    let r = n.type.create(n.attrs, null, this.mark.addToSet(n.marks));
    return Jt.fromReplace(e, this.pos, this.pos + 1, new Ie(ge.from(r), 0, n.isLeaf ? 0 : 1));
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    if (n) {
      let r = this.mark.addToSet(n.marks);
      if (r.length == n.marks.length) {
        for (let i = 0; i < n.marks.length; i++)
          if (!n.marks[i].isInSet(r))
            return new cr(this.pos, n.marks[i]);
        return new cr(this.pos, this.mark);
      }
    }
    return new Rr(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new cr(n.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.pos != "number")
      throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new cr(n.pos, e.markFromJSON(n.mark));
  }
}
fn.jsonID("addNodeMark", cr);
class Rr extends fn {
  /**
  Create a mark-removing step.
  */
  constructor(e, n) {
    super(), this.pos = e, this.mark = n;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return Jt.fail("No node at mark step's position");
    let r = n.type.create(n.attrs, null, this.mark.removeFromSet(n.marks));
    return Jt.fromReplace(e, this.pos, this.pos + 1, new Ie(ge.from(r), 0, n.isLeaf ? 0 : 1));
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    return !n || !this.mark.isInSet(n.marks) ? this : new cr(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new Rr(n.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.pos != "number")
      throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new Rr(n.pos, e.markFromJSON(n.mark));
  }
}
fn.jsonID("removeNodeMark", Rr);
class Ut extends fn {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(e, n, r, i = !1) {
    super(), this.from = e, this.to = n, this.slice = r, this.structure = i;
  }
  apply(e) {
    return this.structure && Ms(e, this.from, this.to) ? Jt.fail("Structure replace would overwrite content") : Jt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Cn([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Ut(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let n = e.mapResult(this.to, -1), r = this.from == this.to && Ut.MAP_BIAS < 0 ? n : e.mapResult(this.from, 1);
    return r.deletedAcross && n.deletedAcross ? null : new Ut(r.pos, Math.max(r.pos, n.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Ut) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let n = this.slice.size + e.slice.size == 0 ? Ie.empty : new Ie(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Ut(this.from, this.to + (e.to - e.from), n, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let n = this.slice.size + e.slice.size == 0 ? Ie.empty : new Ie(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Ut(e.from, this.to, n, this.structure);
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
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number")
      throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new Ut(n.from, n.to, Ie.fromJSON(e, n.slice), !!n.structure);
  }
}
Ut.MAP_BIAS = 1;
fn.jsonID("replace", Ut);
class en extends fn {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, n, r, i, o, s, a = !1) {
    super(), this.from = e, this.to = n, this.gapFrom = r, this.gapTo = i, this.slice = o, this.insert = s, this.structure = a;
  }
  apply(e) {
    if (this.structure && (Ms(e, this.from, this.gapFrom) || Ms(e, this.gapTo, this.to)))
      return Jt.fail("Structure gap-replace would overwrite content");
    let n = e.slice(this.gapFrom, this.gapTo);
    if (n.openStart || n.openEnd)
      return Jt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, n.content);
    return r ? Jt.fromReplace(e, this.from, this.to, r) : Jt.fail("Content does not fit in gap");
  }
  getMap() {
    return new Cn([
      this.from,
      this.gapFrom - this.from,
      this.insert,
      this.gapTo,
      this.to - this.gapTo,
      this.slice.size - this.insert
    ]);
  }
  invert(e) {
    let n = this.gapTo - this.gapFrom;
    return new en(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return n.deletedAcross && r.deletedAcross || i < n.pos || o > r.pos ? null : new en(n.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number" || typeof n.gapFrom != "number" || typeof n.gapTo != "number" || typeof n.insert != "number")
      throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new en(n.from, n.to, n.gapFrom, n.gapTo, Ie.fromJSON(e, n.slice), n.insert, !!n.structure);
  }
}
fn.jsonID("replaceAround", en);
function Ms(t, e, n) {
  let r = t.resolve(e), i = n - e, o = r.depth;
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
function ip(t, e, n, r) {
  let i = [], o = [], s, a;
  t.doc.nodesBetween(e, n, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, n), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : i.push(s = new Ln(f, h, d[g])));
      a && a.to == f ? a.to = h : o.push(a = new lr(f, h, r));
    }
  }), i.forEach((l) => t.step(l)), o.forEach((l) => t.step(l));
}
function op(t, e, n, r) {
  let i = [], o = 0;
  t.doc.nodesBetween(e, n, (s, a) => {
    if (!s.isInline)
      return;
    o++;
    let l = null;
    if (r instanceof Vo) {
      let c = s.marks, u;
      for (; u = r.isInSet(c); )
        (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let c = Math.min(a + s.nodeSize, n);
      for (let u = 0; u < l.length; u++) {
        let d = l[u], f;
        for (let h = 0; h < i.length; h++) {
          let m = i[h];
          m.step == o - 1 && d.eq(i[h].style) && (f = m);
        }
        f ? (f.to = c, f.step = o) : i.push({ style: d, from: Math.max(a, e), to: c, step: o });
      }
    }
  }), i.forEach((s) => t.step(new Ln(s.from, s.to, s.style)));
}
function sa(t, e, n, r = n.contentMatch, i = !0) {
  let o = t.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < o.childCount; l++) {
    let c = o.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new Ut(a, u, Ie.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        n.allowsMarkType(c.marks[f].type) || t.step(new Ln(a, u, c.marks[f]));
      if (i && c.isText && n.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(c.text); )
          m || (m = new Ie(ge.from(n.schema.text(" ", n.allowedMarks(c.marks))), 0, 0)), s.push(new Ut(a + f.index, a + f.index + f[0].length, m));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(ge.empty, !0);
    t.replace(a, a, new Ie(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    t.step(s[l]);
}
function sp(t, e, n) {
  return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n));
}
function ci(t) {
  let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
  for (let r = t.depth, i = 0, o = 0; ; --r) {
    let s = t.$from.node(r), a = t.$from.index(r) + i, l = t.$to.indexAfter(r) - o;
    if (r < t.depth && s.canReplace(a, l, n))
      return r;
    if (r == 0 || s.type.spec.isolating || !sp(s, a, l))
      break;
    a && (i = 1), l < s.childCount && (o = 1);
  }
  return null;
}
function ap(t, e, n) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), a = i.after(o + 1), l = s, c = a, u = ge.empty, d = 0;
  for (let m = o, g = !1; m > n; m--)
    g || r.index(m) > 0 ? (g = !0, u = ge.from(r.node(m).copy(u)), d++) : l--;
  let f = ge.empty, h = 0;
  for (let m = o, g = !1; m > n; m--)
    g || i.after(m + 1) < i.end(m) ? (g = !0, f = ge.from(i.node(m).copy(f)), h++) : c++;
  t.step(new en(l, c, s, a, new Ie(u.append(f), d, h), u.size - d, !0));
}
function Hc(t, e, n = null, r = t) {
  let i = lp(t, e), o = i && cp(r, e);
  return o ? i.map(Ga).concat({ type: e, attrs: n }).concat(o.map(Ga)) : null;
}
function Ga(t) {
  return { type: t, attrs: null };
}
function lp(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return n.canReplaceWith(r, i, s) ? o : null;
}
function cp(t, e) {
  let { parent: n, startIndex: r, endIndex: i } = t, o = n.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < i; c++)
    l = l.matchType(n.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function up(t, e, n) {
  let r = ge.empty;
  for (let s = n.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = n[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = ge.from(n[s].type.create(n[s].attrs, r));
  }
  let i = e.start, o = e.end;
  t.step(new en(i, o, i, o, new Ie(r, 0, 0), n.length, !0));
}
function dp(t, e, n, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = t.steps.length;
  t.doc.nodesBetween(e, n, (s, a) => {
    let l = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, l) && fp(t.doc, t.mapping.slice(o).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? c = !1 : !h && m && (c = !0);
      }
      c === !1 && Wc(t, s, a, o), sa(t, t.mapping.slice(o).map(a, 1), r, void 0, c === null);
      let u = t.mapping.slice(o), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return t.step(new en(d, f, d + 1, f - 1, new Ie(ge.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && _c(t, s, a, o), !1;
    }
  });
}
function _c(t, e, n, r) {
  e.forEach((i, o) => {
    if (i.isText) {
      let s, a = /\r?\n|\r/g;
      for (; s = a.exec(i.text); ) {
        let l = t.mapping.slice(r).map(n + 1 + o + s.index);
        t.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Wc(t, e, n, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = t.mapping.slice(r).map(n + 1 + o);
      t.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function fp(t, e, n) {
  let r = t.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, n);
}
function hp(t, e, n, r, i) {
  let o = t.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  n || (n = o.type);
  let s = n.create(r, null, i || o.marks);
  if (o.isLeaf)
    return t.replaceWith(e, e + o.nodeSize, s);
  if (!n.validContent(o.content))
    throw new RangeError("Invalid content for node type " + n.name);
  t.step(new en(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new Ie(ge.from(s), 0, 0), 1, !0));
}
function Qn(t, e, n = 1, r) {
  let i = t.resolve(e), o = i.depth - n, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let c = i.depth - 1, u = n - 2; c > o; c--, u--) {
    let d = i.node(c), f = i.index(c);
    if (d.type.spec.isolating)
      return !1;
    let h = d.content.cutByIndex(f, d.childCount), m = r && r[u + 1];
    m && (h = h.replaceChild(0, m.type.create(m.attrs)));
    let g = r && r[u] || d;
    if (!d.canReplace(f + 1, d.childCount) || !g.type.validContent(h))
      return !1;
  }
  let a = i.indexAfter(o), l = r && r[0];
  return i.node(o).canReplaceWith(a, a, l ? l.type : i.node(o + 1).type);
}
function pp(t, e, n = 1, r) {
  let i = t.doc.resolve(e), o = ge.empty, s = ge.empty;
  for (let a = i.depth, l = i.depth - n, c = n - 1; a > l; a--, c--) {
    o = ge.from(i.node(a).copy(o));
    let u = r && r[c];
    s = ge.from(u ? u.type.create(u.attrs, s) : i.node(a).copy(s));
  }
  t.step(new Ut(e, e, new Ie(o.append(s), n, n), !0));
}
function Lr(t, e) {
  let n = t.resolve(e), r = n.index();
  return jc(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
}
function mp(t, e) {
  e.content.size || t.type.compatibleContent(e.type);
  let n = t.contentMatchAt(t.childCount), { linebreakReplacement: r } = t.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? t.type.schema.nodes.text : o.type;
    if (n = n.matchType(s), !n || !t.type.allowsMarks(o.marks))
      return !1;
  }
  return n.validEnd;
}
function jc(t, e) {
  return !!(t && e && !t.isLeaf && mp(t, e));
}
function Yo(t, e, n = -1) {
  let r = t.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, a = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : n > 0 ? (o = r.node(i + 1), a++, s = r.node(i).maybeChild(a)) : (o = r.node(i).maybeChild(a - 1), s = r.node(i + 1)), o && !o.isTextblock && jc(o, s) && r.node(i).canReplace(a, a + 1))
      return e;
    if (i == 0)
      break;
    e = n < 0 ? r.before(i) : r.after(i);
  }
}
function gp(t, e, n) {
  let r = null, { linebreakReplacement: i } = t.doc.type.schema, o = t.doc.resolve(e - n), s = o.node().type;
  if (i && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = t.steps.length;
  if (r === !1) {
    let u = t.doc.resolve(e + n);
    Wc(t, u.node(), u.before(), a);
  }
  s.inlineContent && sa(t, e + n - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = t.mapping.slice(a), c = l.map(e - n);
  if (t.step(new Ut(c, l.map(e + n, -1), Ie.empty, !0)), r === !0) {
    let u = t.doc.resolve(c);
    _c(t, u.node(), u.before(), t.steps.length);
  }
  return t;
}
function yp(t, e, n) {
  let r = t.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), n))
    return e;
  if (r.parentOffset == 0)
    for (let i = r.depth - 1; i >= 0; i--) {
      let o = r.index(i);
      if (r.node(i).canReplaceWith(o, o, n))
        return r.before(i + 1);
      if (o > 0)
        return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let i = r.depth - 1; i >= 0; i--) {
      let o = r.indexAfter(i);
      if (r.node(i).canReplaceWith(o, o, n))
        return r.after(i + 1);
      if (o < r.node(i).childCount)
        return null;
    }
  return null;
}
function Uo(t, e, n = e, r = Ie.empty) {
  if (e == n && !r.size)
    return null;
  let i = t.resolve(e), o = t.resolve(n);
  return qc(i, o, r) ? new Ut(e, n, r) : new vp(i, o, r).fit();
}
function qc(t, e, n) {
  return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content);
}
class vp {
  constructor(e, n, r) {
    this.$from = e, this.$to = n, this.unplaced = r, this.frontier = [], this.placed = ge.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = ge.from(e.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), n = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!i)
      return null;
    let o = this.placed, s = r.depth, a = i.depth;
    for (; s && a && o.childCount == 1; )
      o = o.firstChild.content, s--, a--;
    let l = new Ie(o, s, a);
    return e > -1 ? new en(r.pos, e, this.$to.pos, this.$to.end(), l, n) : l.size || r.pos != this.$to.pos ? new Ut(r.pos, i.pos, l) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let e = this.unplaced.openStart;
    for (let n = this.unplaced.content, r = 0, i = this.unplaced.openEnd; r < e; r++) {
      let o = n.firstChild;
      if (n.childCount > 1 && (i = 0), o.type.spec.isolating && i <= r) {
        e = r;
        break;
      }
      n = o.content;
    }
    for (let n = 1; n <= 2; n++)
      for (let r = n == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let i, o = null;
        r ? (o = ss(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (n == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(ge.from(s), !1)) : o && l.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, inject: d };
          if (n == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, wrap: u };
          if (o && c.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = ss(e, n);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new Ie(e, n + 1, Math.max(r, i.size + n >= e.size - r ? n + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, i = ss(e, n);
    if (i.childCount <= 1 && n > 0) {
      let o = e.size - n <= n + i.size;
      this.unplaced = new Ie(bi(e, n - 1, 1), n - 1, o ? n - 1 : r);
    } else
      this.unplaced = new Ie(bi(e, n, 1), n, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: n, parent: r, inject: i, wrap: o }) {
    for (; this.depth > n; )
      this.closeFrontierNode();
    if (o)
      for (let g = 0; g < o.length; g++)
        this.openFrontierNode(o[g]);
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: d, type: f } = this.frontier[n];
    if (i) {
      for (let g = 0; g < i.childCount; g++)
        u.push(i.child(g));
      d = d.matchFragment(i);
    }
    let h = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let g = a.child(c), x = d.matchType(g.type);
      if (!x)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = x, u.push(Vc(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let m = c == a.childCount;
    m || (h = -1), this.placed = xi(this.placed, n, ge.from(u)), this.frontier[n].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, x = a; g < h; g++) {
      let v = x.lastChild;
      this.frontier.push({ type: v.type, match: v.contentMatchAt(v.childCount) }), x = v.content;
    }
    this.unplaced = m ? e == 0 ? Ie.empty : new Ie(bi(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new Ie(bi(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], n;
    if (!e.type.isTextblock || !as(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (n = this.findCloseLevel(this.$to)) && n.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) {
      let { match: r, type: i } = this.frontier[n], o = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)), s = as(e, n, i, r, o);
      if (s) {
        for (let a = n - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = as(e, a, c, l, !0);
          if (!u || u.childCount)
            continue e;
        }
        return { depth: n, fit: s, move: o ? e.doc.resolve(e.after(n + 1)) : e };
      }
    }
  }
  close(e) {
    let n = this.findCloseLevel(e);
    if (!n)
      return null;
    for (; this.depth > n.depth; )
      this.closeFrontierNode();
    n.fit.childCount && (this.placed = xi(this.placed, n.depth, n.fit)), e = n.move;
    for (let r = n.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, n = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = xi(this.placed, this.depth, ge.from(e.create(n, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let n = this.frontier.pop().match.fillBefore(ge.empty, !0);
    n.childCount && (this.placed = xi(this.placed, this.frontier.length, n));
  }
}
function bi(t, e, n) {
  return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(bi(t.firstChild.content, e - 1, n)));
}
function xi(t, e, n) {
  return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(xi(t.lastChild.content, e - 1, n)));
}
function ss(t, e) {
  for (let n = 0; n < e; n++)
    t = t.firstChild.content;
  return t;
}
function Vc(t, e, n) {
  if (e <= 0)
    return t;
  let r = t.content;
  return e > 1 && (r = r.replaceChild(0, Vc(r.firstChild, e - 1, r.childCount == 1 ? n - 1 : 0))), e > 0 && (r = t.type.contentMatch.fillBefore(r).append(r), n <= 0 && (r = r.append(t.type.contentMatch.matchFragment(r).fillBefore(ge.empty, !0)))), t.copy(r);
}
function as(t, e, n, r, i) {
  let o = t.node(e), s = i ? t.indexAfter(e) : t.index(e);
  if (s == o.childCount && !n.compatibleContent(o.type))
    return null;
  let a = r.fillBefore(o.content, !0, s);
  return a && !bp(n, o.content, s) ? a : null;
}
function bp(t, e, n) {
  for (let r = n; r < e.childCount; r++)
    if (!t.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function xp(t) {
  return t.spec.defining || t.spec.definingForContent;
}
function wp(t, e, n, r) {
  if (!r.size)
    return t.deleteRange(e, n);
  let i = t.doc.resolve(e), o = t.doc.resolve(n);
  if (qc(i, o, r))
    return t.step(new Ut(e, n, r));
  let s = Uc(i, o);
  s[s.length - 1] == 0 && s.pop();
  let a = -(i.depth + 1);
  s.unshift(a);
  for (let f = i.depth, h = i.pos - 1; f > 0; f--, h--) {
    let m = i.node(f).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(f) > -1 ? a = f : i.before(f) == h && s.splice(1, 0, -f);
  }
  let l = s.indexOf(a), c = [], u = r.openStart;
  for (let f = r.content, h = 0; ; h++) {
    let m = f.firstChild;
    if (c.push(m), h == r.openStart)
      break;
    f = m.content;
  }
  for (let f = u - 1; f >= 0; f--) {
    let h = c[f], m = xp(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(a) - 1)))
      u = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + u + 1) % (r.openStart + 1), m = c[h];
    if (m)
      for (let g = 0; g < s.length; g++) {
        let x = s[(g + l) % s.length], v = !0;
        x < 0 && (v = !1, x = -x);
        let y = i.node(x - 1), w = i.index(x - 1);
        if (y.canReplaceWith(w, w, m.type, m.marks))
          return t.replace(i.before(x), v ? o.after(x) : n, new Ie(Yc(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = t.steps.length;
  for (let f = s.length - 1; f >= 0 && (t.replace(e, n, r), !(t.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), n = o.after(h));
  }
}
function Yc(t, e, n, r, i) {
  if (e < n) {
    let o = t.firstChild;
    t = t.replaceChild(0, o.copy(Yc(o.content, e + 1, n, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(t).append(t);
    t = s.append(o.matchFragment(s).fillBefore(ge.empty, !0));
  }
  return t;
}
function kp(t, e, n, r) {
  if (!r.isInline && e == n && t.doc.resolve(e).parent.content.size) {
    let i = yp(t.doc, e, r.type);
    i != null && (e = n = i);
  }
  t.replaceRange(e, n, new Ie(ge.from(r), 0, 0));
}
function Sp(t, e, n) {
  let r = t.doc.resolve(e), i = t.doc.resolve(n);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let s = r.sharedDepth(n), a = !1;
    for (let l = r.depth; l > s; l--)
      r.node(l).type.spec.isolating && (a = !0);
    for (let l = i.depth; l > s; l--)
      i.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = r.depth; l > 0 && e == r.start(l); l--)
        e = r.before(l);
      for (let l = i.depth; l > 0 && n == i.start(l); l--)
        n = i.before(l);
      r = t.doc.resolve(e), i = t.doc.resolve(n);
    }
  }
  let o = Uc(r, i);
  for (let s = 0; s < o.length; s++) {
    let a = o[s], l = s == o.length - 1;
    if (l && a == 0 || r.node(a).type.contentMatch.validEnd)
      return t.delete(r.start(a), i.end(a));
    if (a > 0 && (l || r.node(a - 1).canReplace(r.index(a - 1), i.indexAfter(a - 1))))
      return t.delete(r.before(a), i.after(a));
  }
  for (let s = 1; s <= r.depth && s <= i.depth; s++)
    if (e - r.start(s) == r.depth - s && n > r.end(s) && i.end(s) - n != i.depth - s && r.start(s - 1) == i.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), i.index(s - 1)))
      return t.delete(r.before(s), n);
  t.delete(e, n);
}
function Uc(t, e) {
  let n = [], r = Math.min(t.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = t.start(i);
    if (o < t.pos - (t.depth - i) || e.end(i) > e.pos + (e.depth - i) || t.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == t.depth && i == e.depth && t.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && n.push(i);
  }
  return n;
}
class Xr extends fn {
  /**
  Construct an attribute step.
  */
  constructor(e, n, r) {
    super(), this.pos = e, this.attr = n, this.value = r;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return Jt.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in n.attrs)
      r[o] = n.attrs[o];
    r[this.attr] = this.value;
    let i = n.type.create(r, null, n.marks);
    return Jt.fromReplace(e, this.pos, this.pos + 1, new Ie(ge.from(i), 0, n.isLeaf ? 0 : 1));
  }
  getMap() {
    return Cn.empty;
  }
  invert(e) {
    return new Xr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new Xr(n.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, n) {
    if (typeof n.pos != "number" || typeof n.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Xr(n.pos, n.attr, n.value);
  }
}
fn.jsonID("attr", Xr);
class Ii extends fn {
  /**
  Construct an attribute step.
  */
  constructor(e, n) {
    super(), this.attr = e, this.value = n;
  }
  apply(e) {
    let n = /* @__PURE__ */ Object.create(null);
    for (let i in e.attrs)
      n[i] = e.attrs[i];
    n[this.attr] = this.value;
    let r = e.type.create(n, e.content, e.marks);
    return Jt.ok(r);
  }
  getMap() {
    return Cn.empty;
  }
  invert(e) {
    return new Ii(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, n) {
    if (typeof n.attr != "string")
      throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new Ii(n.attr, n.value);
  }
}
fn.jsonID("docAttr", Ii);
let ni = class extends Error {
};
ni = function t(e) {
  let n = Error.call(this, e);
  return n.__proto__ = t.prototype, n;
};
ni.prototype = Object.create(Error.prototype);
ni.prototype.constructor = ni;
ni.prototype.name = "TransformError";
class Cp {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Lo();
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
    let n = this.maybeStep(e);
    if (n.failed)
      throw new ni(n.failed);
    return this;
  }
  /**
  Try to apply a step in this transformation, ignoring it if it
  fails. Returns the step result.
  */
  maybeStep(e) {
    let n = e.apply(this.doc);
    return n.failed || this.addStep(e, n.doc), n;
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
    let e = 1e9, n = -1e9;
    for (let r = 0; r < this.mapping.maps.length; r++) {
      let i = this.mapping.maps[r];
      r && (e = i.map(e, 1), n = i.map(n, -1)), i.forEach((o, s, a, l) => {
        e = Math.min(e, a), n = Math.max(n, l);
      });
    }
    return e == 1e9 ? null : { from: e, to: n };
  }
  /**
  @internal
  */
  addStep(e, n) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = n;
  }
  /**
  Replace the part of the document between `from` and `to` with the
  given `slice`.
  */
  replace(e, n = e, r = Ie.empty) {
    let i = Uo(this.doc, e, n, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, n, r) {
    return this.replace(e, n, new Ie(ge.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, n) {
    return this.replace(e, n, Ie.empty);
  }
  /**
  Insert the given content at the given position.
  */
  insert(e, n) {
    return this.replaceWith(e, e, n);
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
  replaceRange(e, n, r) {
    return wp(this, e, n, r), this;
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
  replaceRangeWith(e, n, r) {
    return kp(this, e, n, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, n) {
    return Sp(this, e, n), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, n) {
    return ap(this, e, n), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, n = 1) {
    return gp(this, e, n), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, n) {
    return up(this, e, n), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, n = e, r, i = null) {
    return dp(this, e, n, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, n, r = null, i) {
    return hp(this, e, n, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, n, r) {
    return this.step(new Xr(e, n, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, n) {
    return this.step(new Ii(e, n)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, n) {
    return this.step(new cr(e, n)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, n) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (n instanceof Lt)
      n.isInSet(r.marks) && this.step(new Rr(e, n));
    else {
      let i = r.marks, o, s = [];
      for (; o = n.isInSet(i); )
        s.push(new Rr(e, o)), i = o.removeFromSet(i);
      for (let a = s.length - 1; a >= 0; a--)
        this.step(s[a]);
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
  split(e, n = 1, r) {
    return pp(this, e, n, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, n, r) {
    return ip(this, e, n, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, n, r) {
    return op(this, e, n, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, n, r) {
    return sa(this, e, n, r), this;
  }
}
const ls = /* @__PURE__ */ Object.create(null);
class Bt {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, n, r) {
    this.$anchor = e, this.$head = n, this.ranges = r || [new Np(e.min(n), e.max(n))];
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
    for (let n = 0; n < e.length; n++)
      if (e[n].$from.pos != e[n].$to.pos)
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
  replace(e, n = Ie.empty) {
    let r = n.content.lastChild, i = null;
    for (let a = 0; a < n.openEnd; a++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(o);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? Ie.empty : n), a == 0 && Za(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, n) {
    let r = e.steps.length, i = this.ranges;
    for (let o = 0; o < i.length; o++) {
      let { $from: s, $to: a } = i[o], l = e.mapping.slice(r), c = l.map(s.pos), u = l.map(a.pos);
      o ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, n), Za(e, r, n.isInline ? -1 : 1));
    }
  }
  /**
  Find a valid cursor or leaf node selection starting at the given
  position and searching back if `dir` is negative, and forward if
  positive. When `textOnly` is true, only consider cursor
  selections. Will return null when no valid selection position is
  found.
  */
  static findFrom(e, n, r = !1) {
    let i = e.parent.inlineContent ? new wn(e) : Kr(e.node(0), e.parent, e.pos, e.index(), n, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = n < 0 ? Kr(e.node(0), e.node(o), e.before(o + 1), e.index(o), n, r) : Kr(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, n, r);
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
  static near(e, n = 1) {
    return this.findFrom(e, n) || this.findFrom(e, -n) || new zn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Kr(e, e, 0, 0, 1) || new zn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Kr(e, e, e.content.size, e.childCount, -1) || new zn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, n) {
    if (!n || !n.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = ls[n.type];
    if (!r)
      throw new RangeError(`No selection type ${n.type} defined`);
    return r.fromJSON(e, n);
  }
  /**
  To be able to deserialize selections from JSON, custom selection
  classes must register themselves with an ID string, so that they
  can be disambiguated. Try to pick something that's unlikely to
  clash with classes from other modules.
  */
  static jsonID(e, n) {
    if (e in ls)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return ls[e] = n, n.prototype.jsonID = e, n;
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
    return wn.between(this.$anchor, this.$head).getBookmark();
  }
}
Bt.prototype.visible = !0;
class Np {
  /**
  Create a range.
  */
  constructor(e, n) {
    this.$from = e, this.$to = n;
  }
}
let Xa = !1;
function Qa(t) {
  !Xa && !t.parent.inlineContent && (Xa = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + t.parent.type.name + ")"));
}
class wn extends Bt {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, n = e) {
    Qa(e), Qa(n), super(e, n);
  }
  /**
  Returns a resolved position if this is a cursor selection (an
  empty text selection), and null otherwise.
  */
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, n) {
    let r = e.resolve(n.map(this.head));
    if (!r.parent.inlineContent)
      return Bt.near(r);
    let i = e.resolve(n.map(this.anchor));
    return new wn(i.parent.inlineContent ? i : r, r);
  }
  replace(e, n = Ie.empty) {
    if (super.replace(e, n), n == Ie.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof wn && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Jo(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.anchor != "number" || typeof n.head != "number")
      throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new wn(e.resolve(n.anchor), e.resolve(n.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(e, n, r = n) {
    let i = e.resolve(n);
    return new this(i, r == n ? i : e.resolve(r));
  }
  /**
  Return a text selection that spans the given positions or, if
  they aren't text positions, find a text selection near them.
  `bias` determines whether the method searches forward (default)
  or backwards (negative number) first. Will fall back to calling
  [`Selection.near`](https://prosemirror.net/docs/ref/#state.Selection^near) when the document
  doesn't contain a valid text position.
  */
  static between(e, n, r) {
    let i = e.pos - n.pos;
    if ((!r || i) && (r = i >= 0 ? 1 : -1), !n.parent.inlineContent) {
      let o = Bt.findFrom(n, r, !0) || Bt.findFrom(n, -r, !0);
      if (o)
        n = o.$head;
      else
        return Bt.near(n, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = n : (e = (Bt.findFrom(e, -r, !0) || Bt.findFrom(e, r, !0)).$anchor, e.pos < n.pos != i < 0 && (e = n))), new wn(e, n);
  }
}
Bt.jsonID("text", wn);
class Jo {
  constructor(e, n) {
    this.anchor = e, this.head = n;
  }
  map(e) {
    return new Jo(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return wn.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class Pt extends Bt {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor(e) {
    let n = e.nodeAfter, r = e.node(0).resolve(e.pos + n.nodeSize);
    super(e, r), this.node = n;
  }
  map(e, n) {
    let { deleted: r, pos: i } = n.mapResult(this.anchor), o = e.resolve(i);
    return r ? Bt.near(o) : new Pt(o);
  }
  content() {
    return new Ie(ge.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof Pt && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new aa(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new Pt(e.resolve(n.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, n) {
    return new Pt(e.resolve(n));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
Pt.prototype.visible = !1;
Bt.jsonID("node", Pt);
class aa {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: n, pos: r } = e.mapResult(this.anchor);
    return n ? new Jo(r, r) : new aa(r);
  }
  resolve(e) {
    let n = e.resolve(this.anchor), r = n.nodeAfter;
    return r && Pt.isSelectable(r) ? new Pt(n) : Bt.near(n);
  }
}
class zn extends Bt {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, n = Ie.empty) {
    if (n == Ie.empty) {
      e.delete(0, e.doc.content.size);
      let r = Bt.atStart(e.doc);
      r.eq(e.selection) || e.setSelection(r);
    } else
      super.replace(e, n);
  }
  toJSON() {
    return { type: "all" };
  }
  /**
  @internal
  */
  static fromJSON(e) {
    return new zn(e);
  }
  map(e) {
    return new zn(e);
  }
  eq(e) {
    return e instanceof zn;
  }
  getBookmark() {
    return Mp;
  }
}
Bt.jsonID("all", zn);
const Mp = {
  map() {
    return this;
  },
  resolve(t) {
    return new zn(t);
  }
};
function Kr(t, e, n, r, i, o = !1) {
  if (e.inlineContent)
    return wn.create(t, n);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!o && Pt.isSelectable(a))
        return Pt.create(t, n - (i < 0 ? a.nodeSize : 0));
    } else {
      let l = Kr(t, a, n + i, i < 0 ? a.childCount : 0, i, o);
      if (l)
        return l;
    }
    n += a.nodeSize * i;
  }
  return null;
}
function Za(t, e, n) {
  let r = t.steps.length - 1;
  if (r < e)
    return;
  let i = t.steps[r];
  if (!(i instanceof Ut || i instanceof en))
    return;
  let o = t.mapping.maps[r], s;
  o.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), t.setSelection(Bt.near(t.doc.resolve(s), n));
}
function el(t, e) {
  return !e || !t ? t : t.bind(e);
}
class co {
  constructor(e, n, r) {
    this.name = e, this.init = el(n.init, r), this.apply = el(n.apply, r);
  }
}
new co("doc", {
  init(t) {
    return t.doc || t.schema.topNodeType.createAndFill();
  },
  apply(t) {
    return t.doc;
  }
}), new co("selection", {
  init(t, e) {
    return t.selection || Bt.atStart(e.doc);
  },
  apply(t) {
    return t.selection;
  }
}), new co("storedMarks", {
  init(t) {
    return t.storedMarks || null;
  },
  apply(t, e, n, r) {
    return r.selection.$cursor ? t.storedMarks : null;
  }
}), new co("scrollToSelection", {
  init() {
    return 0;
  },
  apply(t, e) {
    return t.scrolledIntoView ? e + 1 : e;
  }
});
const Jc = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);
function Gc(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n;
}
const Xc = (t, e, n) => {
  let r = Gc(t, n);
  if (!r)
    return !1;
  let i = la(r);
  if (!i) {
    let s = r.blockRange(), a = s && ci(s);
    return a == null ? !1 : (e && e(t.tr.lift(s, a).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (su(t, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ri(o, "end") || Pt.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let a = Uo(t.doc, r.before(s), r.after(s), Ie.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = t.tr.step(a);
          l.setSelection(ri(o, "end") ? Bt.findFrom(l.doc.resolve(l.mapping.map(i.pos, -1)), -1) : Pt.create(l.doc, i.pos - o.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Tp = (t, e, n) => {
  let r = Gc(t, n);
  if (!r)
    return !1;
  let i = la(r);
  return i ? Qc(t, i, e) : !1;
}, Ep = (t, e, n) => {
  let r = eu(t, n);
  if (!r)
    return !1;
  let i = ca(r);
  return i ? Qc(t, i, e) : !1;
};
function Qc(t, e, n) {
  let r = e.nodeBefore, i = r, o = e.pos - 1;
  for (; !i.isTextblock; o--) {
    if (i.type.spec.isolating)
      return !1;
    let u = i.lastChild;
    if (!u)
      return !1;
    i = u;
  }
  let s = e.nodeAfter, a = s, l = e.pos + 1;
  for (; !a.isTextblock; l++) {
    if (a.type.spec.isolating)
      return !1;
    let u = a.firstChild;
    if (!u)
      return !1;
    a = u;
  }
  let c = Uo(t.doc, o, l, Ie.empty);
  if (!c || c.from != o || c instanceof Ut && c.slice.size >= l - o)
    return !1;
  if (n) {
    let u = t.tr.step(c);
    u.setSelection(wn.create(u.doc, o)), n(u.scrollIntoView());
  }
  return !0;
}
function ri(t, e, n = !1) {
  for (let r = t; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (n && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Zc = (t, e, n) => {
  let { $head: r, empty: i } = t.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("backward", t) : r.parentOffset > 0)
      return !1;
    o = la(r);
  }
  let s = o && o.nodeBefore;
  return !s || !Pt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Pt.create(t.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function la(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      if (t.index(e) > 0)
        return t.doc.resolve(t.before(e + 1));
      if (t.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function eu(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n;
}
const tu = (t, e, n) => {
  let r = eu(t, n);
  if (!r)
    return !1;
  let i = ca(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (su(t, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ri(o, "start") || Pt.isSelectable(o))) {
    let s = Uo(t.doc, r.before(), r.after(), Ie.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = t.tr.step(s);
        a.setSelection(ri(o, "start") ? Bt.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : Pt.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(t.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, nu = (t, e, n) => {
  let { $head: r, empty: i } = t.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("forward", t) : r.parentOffset < r.parent.content.size)
      return !1;
    o = ca(r);
  }
  let s = o && o.nodeAfter;
  return !s || !Pt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Pt.create(t.doc, o.pos)).scrollIntoView()), !0);
};
function ca(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      let n = t.node(e);
      if (t.index(e) + 1 < n.childCount)
        return t.doc.resolve(t.after(e + 1));
      if (n.type.spec.isolating)
        break;
    }
  return null;
}
const Ap = (t, e) => {
  let n = t.selection, r = n instanceof Pt, i;
  if (r) {
    if (n.node.isTextblock || !Lr(t.doc, n.from))
      return !1;
    i = n.from;
  } else if (i = Yo(t.doc, n.from, -1), i == null)
    return !1;
  if (e) {
    let o = t.tr.join(i);
    r && o.setSelection(Pt.create(o.doc, i - t.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, Rp = (t, e) => {
  let n = t.selection, r;
  if (n instanceof Pt) {
    if (n.node.isTextblock || !Lr(t.doc, n.to))
      return !1;
    r = n.to;
  } else if (r = Yo(t.doc, n.to, 1), r == null)
    return !1;
  return e && e(t.tr.join(r).scrollIntoView()), !0;
}, Ip = (t, e) => {
  let { $from: n, $to: r } = t.selection, i = n.blockRange(r), o = i && ci(i);
  return o == null ? !1 : (e && e(t.tr.lift(i, o).scrollIntoView()), !0);
}, ru = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  return !n.parent.type.spec.code || !n.sameParent(r) ? !1 : (e && e(t.tr.insertText(`
`).scrollIntoView()), !0);
};
function ua(t) {
  for (let e = 0; e < t.edgeCount; e++) {
    let { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs())
      return n;
  }
  return null;
}
const $p = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  if (!n.parent.type.spec.code || !n.sameParent(r))
    return !1;
  let i = n.node(-1), o = n.indexAfter(-1), s = ua(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let a = n.after(), l = t.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Bt.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, iu = (t, e) => {
  let n = t.selection, { $from: r, $to: i } = n;
  if (n instanceof zn || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = ua(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, a = t.tr.insert(s, o.createAndFill());
    a.setSelection(wn.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, ou = (t, e) => {
  let { $cursor: n } = t.selection;
  if (!n || n.parent.content.size)
    return !1;
  if (n.depth > 1 && n.after() != n.end(-1)) {
    let o = n.before();
    if (Qn(t.doc, o))
      return e && e(t.tr.split(o).scrollIntoView()), !0;
  }
  let r = n.blockRange(), i = r && ci(r);
  return i == null ? !1 : (e && e(t.tr.lift(r, i).scrollIntoView()), !0);
};
function Dp(t) {
  return (e, n) => {
    if (e.selection instanceof Pt && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !Qn(e.doc, h.pos) ? !1 : (n && n(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof wn || e.selection instanceof zn) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        c = i.end(h) == i.pos + (i.depth - h), u = i.start(h) == i.pos - (i.depth - h), l = ua(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = Qn(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = Qn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !c && u && i.node(a).type != l) {
      let h = r.mapping.slice(o), m = h.map(i.before(a)), g = r.doc.resolve(m);
      l && i.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(i.before(a)), l);
    }
    return n && n(r.scrollIntoView()), !0;
  };
}
const Lp = Dp(), Pp = (t, e) => {
  let { $from: n, to: r } = t.selection, i, o = n.sharedDepth(r);
  return o == 0 ? !1 : (i = n.before(o), e && e(t.tr.setSelection(Pt.create(t.doc, i))), !0);
};
function zp(t, e, n) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (n && n(t.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Lr(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
}
function su(t, e, n, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, a, l = i.type.spec.isolating || o.type.spec.isolating;
  if (!l && zp(t, e, n))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && a.matchType(s[0] || o.type).validEnd) {
    if (n) {
      let h = e.pos + o.nodeSize, m = ge.empty;
      for (let v = s.length - 1; v >= 0; v--)
        m = ge.from(s[v].create(null, m));
      m = ge.from(i.copy(m));
      let g = t.tr.step(new en(e.pos - 1, h, e.pos, h, new Ie(m, 1, 0), s.length, !0)), x = g.doc.resolve(h + 2 * s.length);
      x.nodeAfter && x.nodeAfter.type == i.type && Lr(g.doc, x.pos) && g.join(x.pos), n(g.scrollIntoView());
    }
    return !0;
  }
  let u = o.type.spec.isolating || r > 0 && l ? null : Bt.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && ci(d);
  if (f != null && f >= e.depth)
    return n && n(t.tr.lift(d, f).scrollIntoView()), !0;
  if (c && ri(o, "start", !0) && ri(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = o, x = 1;
    for (; !g.isTextblock; g = g.firstChild)
      x++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (n) {
        let v = ge.empty;
        for (let w = m.length - 1; w >= 0; w--)
          v = ge.from(m[w].copy(v));
        let y = t.tr.step(new en(e.pos - m.length, e.pos + o.nodeSize, e.pos + x, e.pos + o.nodeSize - x, new Ie(v, m.length, 0), 0, !0));
        n(y.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function au(t) {
  return function(e, n) {
    let r = e.selection, i = t < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (n && n(e.tr.setSelection(wn.create(e.doc, t < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const Op = au(-1), Fp = au(1);
function Bp(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o), a = s && Hc(s, t, e);
    return a ? (r && r(n.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function tl(t, e = null) {
  return function(n, r) {
    let i = !1;
    for (let o = 0; o < n.selection.ranges.length && !i; o++) {
      let { $from: { pos: s }, $to: { pos: a } } = n.selection.ranges[o];
      n.doc.nodesBetween(s, a, (l, c) => {
        if (i)
          return !1;
        if (!(!l.isTextblock || l.hasMarkup(t, e)))
          if (l.type == t)
            i = !0;
          else {
            let u = n.doc.resolve(c), d = u.index();
            i = u.parent.canReplaceWith(d, d + 1, t);
          }
      });
    }
    if (!i)
      return !1;
    if (r) {
      let o = n.tr;
      for (let s = 0; s < n.selection.ranges.length; s++) {
        let { $from: { pos: a }, $to: { pos: l } } = n.selection.ranges[s];
        o.setBlockType(a, l, t, e);
      }
      r(o.scrollIntoView());
    }
    return !0;
  };
}
function da(...t) {
  return function(e, n, r) {
    for (let i = 0; i < t.length; i++)
      if (t[i](e, n, r))
        return !0;
    return !1;
  };
}
da(Jc, Xc, Zc);
da(Jc, tu, nu);
da(ru, iu, ou, Lp);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Kp(t, e = null) {
  return function(n, r) {
    let { $from: i, $to: o } = n.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let a = r ? n.tr : null;
    return Hp(a, s, t, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function Hp(t, e, n, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(n) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    o = new Io(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Io(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = Hc(o, n, r, e);
  return a ? (t && _p(t, e, a, i, n), !0) : !1;
}
function _p(t, e, n, r, i) {
  let o = ge.empty;
  for (let u = n.length - 1; u >= 0; u--)
    o = ge.from(n[u].type.create(n[u].attrs, o));
  t.step(new en(e.start - (r ? 2 : 0), e.end, e.start, e.end, new Ie(o, 0, 0), n.length, !0));
  let s = 0;
  for (let u = 0; u < n.length; u++)
    n[u].type == i && (s = u + 1);
  let a = n.length - s, l = e.start + n.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && Qn(t.doc, l, a) && (t.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return t;
}
function Wp(t) {
  return function(e, n) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == t);
    return o ? n ? r.node(o.depth - 1).type == t ? jp(e, n, t, o) : qp(e, n, o) : !0 : !1;
  };
}
function jp(t, e, n, r) {
  let i = t.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new en(o - 1, s, o, s, new Ie(ge.from(n.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Io(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const a = ci(r);
  if (a == null)
    return !1;
  i.lift(r, a);
  let l = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Lr(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function qp(t, e, n) {
  let r = t.tr, i = n.parent;
  for (let h = n.end, m = n.endIndex - 1, g = n.startIndex; m > g; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(n.start), s = o.nodeAfter;
  if (r.mapping.map(n.end) != n.start + o.nodeAfter.nodeSize)
    return !1;
  let a = n.startIndex == 0, l = n.endIndex == i.childCount, c = o.node(-1), u = o.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? ge.empty : ge.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new en(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new Ie((a ? ge.empty : ge.from(i.copy(ge.empty))).append(l ? ge.empty : ge.from(i.copy(ge.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Vp(t) {
  return function(e, n) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (c) => c.childCount > 0 && c.firstChild.type == t);
    if (!o)
      return !1;
    let s = o.startIndex;
    if (s == 0)
      return !1;
    let a = o.parent, l = a.child(s - 1);
    if (l.type != t)
      return !1;
    if (n) {
      let c = l.lastChild && l.lastChild.type == a.type, u = ge.from(c ? t.create() : null), d = new Ie(ge.from(t.create(null, ge.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = o.start, h = o.end;
      n(e.tr.step(new en(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function lu(t) {
  const { state: e, transaction: n } = t;
  let { selection: r } = n, { doc: i } = n, { storedMarks: o } = n;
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
      return r = n.selection, i = n.doc, o = n.storedMarks, n;
    }
  };
}
var Yp = class cu {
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
    const { rawCommands: e, editor: n, state: r } = this, { view: i } = n, { tr: o } = r, s = this.buildProps(o);
    return Object.fromEntries(Object.entries(e).map(([a, l]) => [a, (...u) => {
      const d = l(...u)(s);
      return !o.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(o), d;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, n = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, a = [], l = !!e, c = e || o.tr, u = () => (!l && n && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), a.every((f) => f === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([f, h]) => [f, (...g) => {
        const x = this.buildProps(c, n), v = h(...g)(x);
        return a.push(v), d;
      }])),
      run: u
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
    const e = new Proxy({}, { get: (n, r) => {
      if (r !== "then")
        return r === "run" ? () => !1 : () => e;
    } });
    return e;
  }
  createCan(e) {
    const { rawCommands: n, state: r } = this, i = !1, o = e || r.tr, s = this.buildProps(o, i);
    return {
      ...Object.fromEntries(Object.entries(n).map(([a, l]) => [a, (...c) => l(...c)({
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
    const e = cu.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (n, r) => {
      if (r !== "then")
        return r === "chain" ? n.chain : () => !1;
    } });
  }
  buildProps(e, n = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, a = {
      tr: e,
      editor: i,
      view: s,
      state: lu({
        state: o,
        transaction: e
      }),
      dispatch: n ? () => {
      } : void 0,
      chain: () => this.createChain(e, n),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(r).map(([l, c]) => [l, (...u) => c(...u)(a)]));
      }
    };
    return a;
  }
};
const Up = () => ({ editor: t, view: e }) => (requestAnimationFrame(() => {
  if (!t.isDestroyed) {
    var n;
    e.dom.blur(), (n = window) === null || n === void 0 || (n = n.getSelection()) === null || n === void 0 || n.removeAllRanges();
  }
}), !0), Jp = (t = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: t }), Gp = () => ({ state: t, tr: e, dispatch: n }) => {
  const { selection: r } = e, { ranges: i } = r;
  return n && i.forEach(({ $from: o, $to: s }) => {
    t.doc.nodesBetween(o.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), f = c.resolve(u.map(l + a.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = ci(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, Xp = (t) => (e) => t(e), Qp = () => ({ state: t, dispatch: e }) => iu(t, e), Zp = (t, e) => ({ editor: n, tr: r }) => {
  const { state: i } = n, o = i.doc.slice(t.from, t.to);
  r.deleteRange(t.from, t.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new sn(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, em = () => ({ tr: t, dispatch: e }) => {
  const { selection: n } = t, r = n.$anchor.node();
  if (r.content.size > 0) return !1;
  const i = t.selection.$anchor;
  for (let o = i.depth; o > 0; o -= 1) if (i.node(o).type === r.type) {
    if (e) {
      const s = i.before(o), a = i.after(o);
      t.delete(s, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function dn(t, e) {
  if (typeof t == "string") {
    if (!e.nodes[t]) throw Error(`There is no node type named '${t}'. Maybe you forgot to add the extension?`);
    return e.nodes[t];
  }
  return t;
}
const tm = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const i = dn(t, n.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const a = o.before(s), l = o.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, nm = (t) => ({ tr: e, dispatch: n }) => {
  const { from: r, to: i } = t;
  return n && e.delete(r, i), !0;
}, rm = (t) => t.content ? /^text(\*|\+)/.test(t.content) : !1, nl = (t, e, n) => {
  if (!t.parent.isInline || n === "left" && t.pos > t.start() || n === "right" && t.pos < t.end()) return t.pos;
  const r = e.nodes[t.parent.type.name].spec;
  return rm(r) ? n === "left" ? t.start() - 1 : t.end() + 1 : t.pos;
}, im = (t, e, n) => ({
  from: nl(t, n, "left"),
  to: nl(e, n, "right")
}), om = () => ({ state: t, dispatch: e }) => {
  if (t.selection.empty) return !1;
  if (e) {
    const n = t.tr, { ranges: r } = t.selection, i = n.steps.length;
    r.forEach((o) => {
      const s = n.mapping.slice(i), a = n.doc.resolve(s.map(o.$from.pos)), l = n.doc.resolve(s.map(o.$to.pos)), { from: c, to: u } = im(a, l, t.schema);
      n.deleteRange(c, u);
    }), n.selection.empty || n.setSelection(sn.near(n.doc.resolve(n.selection.from))), n.scrollIntoView(), e(n);
  }
  return !0;
}, sm = () => ({ commands: t }) => t.keyboardShortcut("Enter"), am = () => ({ state: t, dispatch: e }) => $p(t, e);
function lm(t) {
  return Object.prototype.toString.call(t) === "[object RegExp]";
}
function Po(t, e, n = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => n.strict ? e[i] === t[i] : lm(e[i]) ? e[i].test(t[i]) : e[i] === t[i]) : !0;
}
function uu(t, e, n = {}) {
  return t.find((r) => r.type === e && Po(Object.fromEntries(Object.keys(n).map((i) => [i, r.attrs[i]])), n));
}
function rl(t, e, n = {}) {
  return !!uu(t, e, n);
}
function du(t, e, n) {
  if (!t || !e) return;
  let r = t.parent.childAfter(t.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = t.parent.childBefore(t.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!n) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (n = l.attrs);
  }
  if (!uu([...r.node.marks], e, n)) return;
  let i = r.index, o = t.start() + r.offset, s = i + 1, a = o + r.node.nodeSize;
  for (; i > 0 && rl([...t.parent.child(i - 1).marks], e, n); )
    i -= 1, o -= t.parent.child(i).nodeSize;
  for (; s < t.parent.childCount && rl([...t.parent.child(s).marks], e, n); )
    a += t.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: a
  };
}
function pr(t, e) {
  if (typeof t == "string") {
    if (!e.marks[t]) throw Error(`There is no mark type named '${t}'. Maybe you forgot to add the extension?`);
    return e.marks[t];
  }
  return t;
}
const cm = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const o = pr(t, r.schema), { doc: s, selection: a } = n, { $from: l, from: c, to: u } = a;
  if (i) {
    const d = du(l, o, e);
    if (d && d.from <= c && d.to >= u) {
      const f = sn.create(s, d.from, d.to);
      n.setSelection(f);
    }
  }
  return !0;
}, um = (t) => (e) => {
  const n = typeof t == "function" ? t(e) : t;
  for (let r = 0; r < n.length; r += 1) if (n[r](e)) return !0;
  return !1;
};
function fu(t) {
  return t instanceof sn;
}
function xr(t = 0, e = 0, n = 0) {
  return Math.min(Math.max(t, e), n);
}
function dm(t, e = null) {
  if (!e) return null;
  const n = Yr.atStart(t), r = Yr.atEnd(t);
  if (e === "start" || e === !0) return n;
  if (e === "end") return r;
  const i = n.from, o = r.to;
  return e === "all" ? sn.create(t, xr(0, i, o), xr(t.content.size, i, o)) : sn.create(t, xr(e, i, o), xr(e, i, o));
}
function il() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function zo() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function fm() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const hm = (t = null, e = {}) => ({ editor: n, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (zo() || il()) && r.dom.focus(), fm() && !zo() && !il() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      n.isDestroyed || (r.focus(), e != null && e.scrollIntoView && n.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && t === null || t === !1) return !0;
  } catch {
    return !1;
  }
  if (o && t === null && !fu(n.state.selection))
    return s(), !0;
  const a = dm(i.doc, t) || n.state.selection, l = n.state.selection.eq(a);
  return o && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, pm = (t, e) => (n) => t.every((r, i) => e(r, {
  ...n,
  index: i
})), mm = (t, e) => ({ tr: n, commands: r }) => r.insertContentAt({
  from: n.selection.from,
  to: n.selection.to
}, t, e), hu = (t) => {
  const e = t.childNodes;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? t.removeChild(r) : r.nodeType === 1 && hu(r);
  }
  return t;
};
function uo(t) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${t}</body>`, n = new window.DOMParser().parseFromString(e, "text/html").body;
  return hu(n);
}
function pu(t) {
  return typeof (t == null ? void 0 : t.nodesBetween) == "function";
}
function ii(t, e, n) {
  if (pu(t)) return t;
  const r = typeof t == "object" && t !== null;
  n = {
    slice: !0,
    parseOptions: {},
    ...n
  };
  const i = typeof t == "string";
  if (r) try {
    if (Array.isArray(t) && t.length > 0) return ge.fromArray(t.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(t);
    return n.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (n.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", t, "Error:", o), ii("", e, n);
  }
  if (i) {
    if (n.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new Gh({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
          content: "inline*",
          group: "block",
          parseDOM: [{
            tag: "*",
            getAttrs: (c) => (s = !0, a = typeof c == "string" ? c : c.outerHTML, null)
          }]
        } })
      });
      if (n.slice ? Gr.fromSchema(l).parseSlice(uo(t), n.parseOptions) : Gr.fromSchema(l).parse(uo(t), n.parseOptions), n.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const o = Gr.fromSchema(e);
    return n.slice ? o.parseSlice(uo(t), n.parseOptions).content : o.parse(uo(t), n.parseOptions);
  }
  return ii("", e, n);
}
function mu(t) {
  return !("type" in t);
}
function gu(t, e, n) {
  const r = t.steps.length - 1;
  if (r < e) return;
  const i = t.steps[r];
  if (!(i instanceof Ut || i instanceof en)) return;
  const o = t.mapping.maps[r];
  let s = 0;
  o.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), t.setSelection(Yr.near(t.doc.resolve(s), n));
}
const gm = (t, e, n) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    n = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...n
    };
    let a;
    const l = (x) => {
      o.emit("contentError", {
        editor: o,
        error: x,
        disableCollaboration: () => {
          "collaboration" in o.storage && typeof o.storage.collaboration == "object" && o.storage.collaboration && (o.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...n.parseOptions
    };
    if (!n.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      ii(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (x) {
      l(x);
    }
    try {
      var s;
      a = ii(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = n.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (x) {
      return l(x), !1;
    }
    let { from: u, to: d } = typeof t == "number" ? {
      from: t,
      to: t
    } : {
      from: t.from,
      to: t.to
    }, f = !0, h = !0;
    const m = mu(a) ? a.content : [a];
    if (m.forEach((x) => {
      x.check(), f = f ? x.isText && x.marks.length === 0 : !1, h = h ? x.isBlock : !1;
    }), u === d && h) {
      const { parent: x } = r.doc.resolve(u);
      x.isTextblock && !x.type.spec.code && !x.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((x) => x.text || "").join("") : pu(e) ? g = m.map((x) => {
        var v;
        return (v = x.text) !== null && v !== void 0 ? v : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = ge.from(m);
      const x = r.doc.resolve(u), v = x.node(), y = x.parentOffset === 0, w = v.isText || v.isTextblock, k = v.content.size > 0;
      y && w && k && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, m);
    }
    n.updateSelection && gu(r, r.steps.length - 1, -1), n.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), n.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function yu(t) {
  for (let e = 0; e < t.edgeCount; e += 1) {
    const { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
const ym = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: a = !0 } = t;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const c = yu(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = ii(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (n && (e.insert(l.pos, f), a && gu(e, e.steps.length - 1, -1)), !0) : !1;
}, vm = () => ({ state: t, dispatch: e }) => Ap(t, e), bm = () => ({ state: t, dispatch: e }) => Rp(t, e), xm = () => ({ state: t, dispatch: e }) => Xc(t, e), wm = () => ({ state: t, dispatch: e }) => tu(t, e), km = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = Yo(t.doc, t.selection.$from.pos, -1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, Sm = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = Yo(t.doc, t.selection.$from.pos, 1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, Cm = () => ({ state: t, dispatch: e }) => Tp(t, e), Nm = () => ({ state: t, dispatch: e }) => Ep(t, e);
function vu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Mm(t) {
  const e = t.split(/-(?!$)/);
  let n = e[e.length - 1];
  n === "Space" && (n = " ");
  let r, i, o, s;
  for (let a = 0; a < e.length - 1; a += 1) {
    const l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) s = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) i = !0;
    else if (/^s(hift)?$/i.test(l)) o = !0;
    else if (/^mod$/i.test(l))
      zo() || vu() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (n = `Alt-${n}`), i && (n = `Ctrl-${n}`), s && (n = `Meta-${n}`), o && (n = `Shift-${n}`), n;
}
const Tm = (t) => ({ editor: e, view: n, tr: r, dispatch: i }) => {
  const o = Mm(t).split(/-(?!$)/), s = o.find((c) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(c)), a = new KeyboardEvent("keydown", {
    key: s === "Space" ? " " : s,
    altKey: o.includes("Alt"),
    ctrlKey: o.includes("Ctrl"),
    metaKey: o.includes("Meta"),
    shiftKey: o.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), l = e.captureTransaction(() => {
    n.someProp("handleKeyDown", (c) => c(n, a));
  });
  return l == null || l.steps.forEach((c) => {
    const u = c.map(r.mapping);
    u && i && r.maybeStep(u);
  }), !0;
};
function fa(t, e, n = {}) {
  const { from: r, to: i, empty: o } = t.selection, s = e ? dn(e, t.schema) : null, a = [];
  t.doc.nodesBetween(r, i, (u, d) => {
    if (u.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + u.nodeSize);
    a.push({
      node: u,
      from: f,
      to: h
    });
  });
  const l = i - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Po(u.node.attrs, n, { strict: !1 }));
  return o ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const Em = (t, e = {}) => ({ state: n, dispatch: r }) => fa(n, dn(t, n.schema), e) ? Ip(n, r) : !1, Am = () => ({ state: t, dispatch: e }) => ou(t, e), Rm = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Wp(r)(e, n);
}, Im = () => ({ state: t, dispatch: e }) => ru(t, e);
function bu(t, e) {
  return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null;
}
function ol(t, e) {
  const n = typeof e == "string" ? [e] : e;
  return Object.keys(t).reduce((r, i) => (n.includes(i) || (r[i] = t[i]), r), {});
}
const $m = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = bu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = dn(t, r.schema)), a === "mark" && (s = pr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      o && o === u.type && (l = !0, i && n.setNodeMarkup(d, void 0, ol(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, i && n.addMark(d, d + u.nodeSize, s.create(ol(f.attrs, e))));
      });
    });
  }), l;
}, Dm = () => ({ tr: t, dispatch: e }) => (e && t.scrollIntoView(), !0), Lm = () => ({ tr: t, dispatch: e }) => {
  if (e) {
    const n = new Rd(t.doc);
    t.setSelection(n);
  }
  return !0;
}, Pm = () => ({ state: t, dispatch: e }) => Zc(t, e), zm = () => ({ state: t, dispatch: e }) => nu(t, e), Om = () => ({ state: t, dispatch: e }) => Pp(t, e), Fm = () => ({ state: t, dispatch: e }) => Fp(t, e), Bm = () => ({ state: t, dispatch: e }) => Op(t, e);
function Km(t, e, n = {}, r = {}) {
  return ii(t, e, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Hm = (t, { errorOnInvalidContent: e, emitUpdate: n = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: a }) => {
  const { doc: l } = o;
  if (r.preserveWhitespace !== "full") {
    const c = Km(t, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const u = mu(c) ? c.content : [c];
      o.replaceWith(0, l.content.size, u).setMeta("preventUpdate", !n);
    }
    return !0;
  }
  return s && o.setMeta("preventUpdate", !n), a.insertContentAt({
    from: 0,
    to: l.content.size
  }, t, {
    parseOptions: r,
    errorOnInvalidContent: e ?? i.options.enableContentCheck
  });
};
function _m(t, e) {
  const n = pr(e, t.schema), { from: r, to: i, empty: o } = t.selection, s = [];
  o ? (t.storedMarks && s.push(...t.storedMarks), s.push(...t.selection.$head.marks())) : t.doc.nodesBetween(r, i, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === n.name);
  return a ? { ...a.attrs } : {};
}
function Wm(t, e) {
  const n = new Cp(t);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      n.step(i);
    });
  }), n;
}
function jm(t, e) {
  for (let n = t.depth; n > 0; n -= 1) {
    const r = t.node(n);
    if (e(r)) return {
      pos: n > 0 ? t.before(n) : 0,
      start: t.start(n),
      depth: n,
      node: r
    };
  }
}
function ha(t) {
  return (e) => jm(e.$from, t);
}
function $i(t, e, n) {
  return t.config[e] === void 0 && t.parent ? $i(t.parent, e, n) : typeof t.config[e] == "function" ? t.config[e].bind({
    ...n,
    parent: t.parent ? $i(t.parent, e, n) : null
  }) : t.config[e];
}
function qm(t) {
  return typeof t == "function";
}
function Ts(t, e = void 0, ...n) {
  return qm(t) ? e ? t.bind(e)(...n) : t(...n) : t;
}
function xu(t) {
  return {
    baseExtensions: t.filter((e) => e.type === "extension"),
    nodeExtensions: t.filter((e) => e.type === "node"),
    markExtensions: t.filter((e) => e.type === "mark")
  };
}
function Vm(t, e, n) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = n || {};
  let a = "";
  return t.nodesBetween(r, i, (l, c, u, d) => {
    l.isBlock && c > r && (a += o);
    const f = s == null ? void 0 : s[l.type.name];
    if (f)
      return u && (a += f({
        node: l,
        pos: c,
        parent: u,
        index: d,
        range: e
      })), !1;
    if (l.isText) {
      var h;
      a += l == null || (h = l.text) === null || h === void 0 ? void 0 : h.slice(Math.max(r, c) - c, i - c);
    }
  }), a;
}
function Ym(t) {
  return Object.fromEntries(Object.entries(t.nodes).filter(([, e]) => e.spec.toText).map(([e, n]) => [e, n.spec.toText]));
}
function Um(t, e = JSON.stringify) {
  const n = {};
  return t.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(n, i) ? !1 : n[i] = !0;
  });
}
function Jm(t) {
  const e = Um(t);
  return e.length === 1 ? e : e.filter((n, r) => !e.filter((i, o) => o !== r).some((i) => n.oldRange.from >= i.oldRange.from && n.oldRange.to <= i.oldRange.to && n.newRange.from >= i.newRange.from && n.newRange.to <= i.newRange.to));
}
function Gm(t) {
  const { mapping: e, steps: n } = t, r = [];
  return e.maps.forEach((i, o) => {
    const s = [];
    if (i.ranges.length)
      i.forEach((a, l) => {
        s.push({
          from: a,
          to: l
        });
      });
    else {
      const { from: a, to: l } = n[o];
      if (a === void 0 || l === void 0) return;
      s.push({
        from: a,
        to: l
      });
    }
    s.forEach(({ from: a, to: l }) => {
      const c = e.slice(o).map(a, -1), u = e.slice(o).map(l), d = e.invert().map(c, -1), f = e.invert().map(u);
      r.push({
        oldRange: {
          from: d,
          to: f
        },
        newRange: {
          from: c,
          to: u
        }
      });
    });
  }), Jm(r);
}
function xo(t, e, n) {
  return Object.fromEntries(Object.entries(n).filter(([r]) => {
    const i = t.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function Xm(t, e, n = {}) {
  const { empty: r, ranges: i } = t.selection, o = e ? pr(e, t.schema) : null;
  if (r) return !!(t.storedMarks || t.selection.$from.marks()).filter((u) => o ? o.name === u.type.name : !0).find((u) => Po(u.attrs, n, { strict: !1 }));
  let s = 0;
  const a = [];
  if (i.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    t.doc.nodesBetween(f, h, (m, g) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const x = Math.max(f, g), v = Math.min(h, g + m.nodeSize), y = v - x;
      s += y, a.push(...m.marks.map((w) => ({
        mark: w,
        from: x,
        to: v
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => o ? o.name === u.mark.type.name : !0).filter((u) => Po(u.mark.attrs, n, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => o ? u.mark.type !== o && u.mark.type.excludes(o) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function cs(t, e) {
  const { nodeExtensions: n } = xu(e), r = n.find((o) => o.name === t);
  if (!r) return !1;
  const i = Ts($i(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function wu(t, { checkChildren: e = !0, ignoreWhitespace: n = !1 } = {}) {
  if (n) {
    if (t.type.name === "hardBreak") return !0;
    if (t.isText) {
      var r;
      return !/\S/.test((r = t.text) !== null && r !== void 0 ? r : "");
    }
  }
  if (t.isText) return !t.text;
  if (t.isAtom || t.isLeaf) return !1;
  if (t.content.childCount === 0) return !0;
  if (e) {
    let i = !0;
    return t.content.forEach((o) => {
      i !== !1 && (wu(o, {
        ignoreWhitespace: n,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Qm(t, e, n) {
  const { selection: r } = e;
  let i = null;
  if (fu(r) && (i = r.$cursor), i) {
    var o;
    const a = (o = t.storedMarks) !== null && o !== void 0 ? o : i.marks();
    return i.parent.type.allowsMarkType(n) && (!!n.isInSet(a) || !a.some((l) => l.type.excludes(n)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: a, $to: l }) => {
    let c = a.depth === 0 ? t.doc.inlineContent && t.doc.type.allowsMarkType(n) : !1;
    return t.doc.nodesBetween(a.pos, l.pos, (u, d, f) => {
      if (c) return !1;
      if (u.isInline) {
        const h = !f || f.type.allowsMarkType(n), m = !!n.isInSet(u.marks) || !u.marks.some((g) => g.type.excludes(n));
        c = h && m;
      }
      return !c;
    }), c;
  });
}
const Zm = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = n, { empty: s, ranges: a } = o, l = pr(t, r.schema);
  if (i)
    if (s) {
      const c = _m(r, l);
      n.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, d = c.$to.pos;
      r.doc.nodesBetween(u, d, (f, h) => {
        const m = Math.max(h, u), g = Math.min(h + f.nodeSize, d);
        f.marks.find((x) => x.type === l) ? f.marks.forEach((x) => {
          l === x.type && n.addMark(m, g, l.create({
            ...x.attrs,
            ...e
          }));
        }) : n.addMark(m, g, l.create(e));
      });
    });
  return Qm(r, n, l);
}, eg = (t, e) => ({ tr: n }) => (n.setMeta(t, e), !0), tg = (t, e = {}) => ({ state: n, dispatch: r, chain: i }) => {
  const o = dn(t, n.schema);
  let s;
  return n.selection.$anchor.sameParent(n.selection.$head) && (s = n.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: a }) => tl(o, {
    ...s,
    ...e
  })(n) ? !0 : a.clearNodes()).command(({ state: a }) => tl(o, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, ng = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, i = xr(t, 0, r.content.size), o = mn.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, rg = (t, e) => ({ tr: n, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = o.from, a = o.to), i && n.doc.nodesBetween(s, a, (l, c) => {
    l.isText || n.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: t
    });
  }), !0;
}, ig = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, { from: i, to: o } = typeof t == "number" ? {
      from: t,
      to: t
    } : t, s = sn.atStart(r).from, a = sn.atEnd(r).to, l = xr(i, s, a), c = xr(o, s, a), u = sn.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, og = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Vp(r)(e, n);
};
function sl(t, e) {
  const n = t.storedMarks || t.selection.$to.parentOffset && t.selection.$from.marks();
  if (n) {
    const r = n.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    t.tr.ensureMarks(r);
  }
}
const sg = ({ keepMarks: t = !0 } = {}) => ({ tr: e, state: n, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: a, $to: l } = o, c = i.extensionManager.attributes, u = xo(c, a.node().type.name, a.node().attrs);
  if (o instanceof mn && o.node.isBlock)
    return !a.parentOffset || !Qn(s, a.pos) ? !1 : (r && (t && sl(n, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : yu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, m = Qn(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !m && Qn(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (m && (o instanceof sn && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), x = e.doc.resolve(g);
      a.node(-1).canReplaceWith(x.index(), x.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    t && sl(n, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, ag = (t, e = {}) => ({ tr: n, state: r, dispatch: i, editor: o }) => {
  const s = dn(t, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let v = ge.empty;
      const y = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let M = a.depth - y; M >= a.depth - 3; M -= 1) v = ge.from(a.node(M).copy(v));
      const w = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, k = {
        ...xo(d, a.node().type.name, a.node().attrs),
        ...e
      }, S = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      v = v.append(ge.from(s.createAndFill(null, S) || void 0));
      const C = a.before(a.depth - (y - 1));
      n.replace(C, a.after(-w), new Ie(v, 4 - y, 0));
      let D = -1;
      n.doc.nodesBetween(C, n.doc.content.size, (M, T) => {
        if (D > -1) return !1;
        M.isTextblock && M.content.size === 0 && (D = T + 1);
      }), D > -1 && n.setSelection(sn.near(n.doc.resolve(D))), n.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = {
    ...xo(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...xo(d, a.node().type.name, a.node().attrs),
    ...e
  };
  n.delete(a.pos, l.pos);
  const x = h ? [{
    type: s,
    attrs: m
  }, {
    type: h,
    attrs: g
  }] : [{
    type: s,
    attrs: m
  }];
  if (!Qn(n.doc, a.pos, 2)) return !1;
  if (i) {
    const { selection: v, storedMarks: y } = r, { splittableMarks: w } = o.extensionManager, k = y || v.$to.parentOffset && v.$from.marks();
    if (n.split(a.pos, 2, x).scrollIntoView(), !k || !i) return !0;
    const S = k.filter((C) => w.includes(C.type.name));
    n.ensureMarks(S);
  }
  return !0;
};
function al(t) {
  return !t || t === "1" ? null : t;
}
function ku(t, e) {
  return al(t) === al(e);
}
const us = (t, e) => {
  const n = ha((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Lr(t.doc, n.pos)) || !ku(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(n.pos), !0;
}, ds = (t, e) => {
  const n = ha((o) => o.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(n.start).after(n.depth);
  if (r === void 0) return !0;
  const i = t.doc.nodeAt(r);
  return !(n.node.type === (i == null ? void 0 : i.type) && Lr(t.doc, r)) || !ku(n.node.attrs.type, i == null ? void 0 : i.attrs.type) || t.join(r), !0;
};
function lg(t) {
  const e = t.doc, n = e.firstChild;
  if (!n) return null;
  const r = e.resolve(1), i = e.resolve(n.nodeSize - 1);
  return sn.between(r, i);
}
const cg = (t, e, n, r = {}) => ({ editor: i, tr: o, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = dn(t, s.schema), m = dn(e, s.schema), { selection: g, storedMarks: x } = s, { $from: v, $to: y } = g, w = v.blockRange(y), k = x || g.$to.parentOffset && g.$from.marks();
  if (!w) return !1;
  const S = ha((H) => cs(H.type.name, d))(g), C = g.from === 0 && g.to === s.doc.content.size, D = s.doc.content.content, M = D.length === 1 ? D[0] : null, T = C && M && cs(M.type.name, d) ? {
    node: M,
    pos: 0
  } : null, A = S ?? T, E = !!S && w.depth >= 1 && w.depth - S.depth <= 1, F = !!T;
  if ((E || F) && A) {
    if (A.node.type === h)
      return C && F ? l().command(({ tr: H, dispatch: q }) => {
        const V = lg(H);
        return V ? (H.setSelection(V), q && q(H), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (cs(A.node.type.name, d) && h.validContent(A.node.content)) return l().command(() => (o.setNodeMarkup(A.pos, h), !0)).command(() => us(o, h)).command(() => ds(o, h)).run();
  }
  return !n || !k || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => us(o, h)).command(() => ds(o, h)).run() : l().command(() => {
    const H = u().wrapInList(h, r), q = k.filter((V) => f.includes(V.type.name));
    return o.ensureMarks(q), H ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => us(o, h)).command(() => ds(o, h)).run();
}, ug = (t, e = {}, n = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = n, s = pr(t, r.schema);
  return Xm(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, dg = (t, e, n = {}) => ({ state: r, commands: i }) => {
  const o = dn(t, r.schema), s = dn(e, r.schema), a = fa(r, o, n);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? i.setNode(s, l) : i.setNode(o, {
    ...l,
    ...n
  });
}, fg = (t, e = {}) => ({ state: n, commands: r }) => {
  const i = dn(t, n.schema);
  return fa(n, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, hg = () => ({ state: t, dispatch: e }) => {
  const n = t.plugins;
  for (let r = 0; r < n.length; r += 1) {
    const i = n[r];
    let o;
    if (i.spec.isInputRules && (o = i.getState(t))) {
      if (e) {
        const s = t.tr, a = o.transform;
        for (let l = a.steps.length - 1; l >= 0; l -= 1) s.step(a.steps[l].invert(a.docs[l]));
        if (o.text) {
          const l = s.doc.resolve(o.from).marks();
          s.replaceWith(o.from, o.to, t.schema.text(o.text, l));
        } else s.delete(o.from, o.to);
      }
      return !0;
    }
  }
  return !1;
}, pg = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { ignoreClearable: i = !1 } = t, { selection: o } = e, { empty: s, ranges: a } = o;
  if (s) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (n) {
    const c = Object.values(r.schema.marks).filter((u) => i || !l.includes(u.name));
    a.forEach((u) => {
      for (const d of c) e.removeMark(u.$from.pos, u.$to.pos, d);
    });
  }
  return !0;
}, mg = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = n, a = pr(t, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!i) return !0;
  if (c && o) {
    var d;
    let { from: f, to: h } = s;
    const m = du(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), n.removeMark(f, h, a);
  } else u.forEach((f) => {
    n.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return n.removeStoredMark(a), !0;
}, gg = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const { selection: i } = n;
  let o, s;
  return typeof t == "number" ? (o = t, s = t) : t && "from" in t && "to" in t ? (o = t.from, s = t.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, yg = (t, e = {}) => ({ tr: n, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = bu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = dn(t, r.schema)), a === "mark" && (s = pr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let f, h, m, g;
    n.selection.empty ? r.doc.nodesBetween(u, d, (x, v) => {
      o && o === x.type && (l = !0, m = Math.max(v, u), g = Math.min(v + x.nodeSize, d), f = v, h = x);
    }) : r.doc.nodesBetween(u, d, (x, v) => {
      v < u && o && o === x.type && (l = !0, m = Math.max(v, u), g = Math.min(v + x.nodeSize, d), f = v, h = x), v >= u && v <= d && (o && o === x.type && (l = !0, i && n.setNodeMarkup(v, void 0, {
        ...x.attrs,
        ...e
      })), s && x.marks.length && x.marks.forEach((y) => {
        if (s === y.type && (l = !0, i)) {
          const w = Math.max(v, u), k = Math.min(v + x.nodeSize, d);
          n.addMark(w, k, s.create({
            ...y.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && i && n.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((x) => {
      s === x.type && i && n.addMark(m, g, s.create({
        ...x.attrs,
        ...e
      }));
    }));
  }), l;
}, vg = new $n("__tiptap_decorations__"), bg = (t) => ({ tr: e, dispatch: n }) => (n && e.setMeta(vg, {
  type: "force",
  name: t
}), !0), xg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = dn(t, n.schema);
  return Bp(i, e)(n, r);
}, wg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const i = dn(t, n.schema);
  return Kp(i, e)(n, r);
};
var kg = /* @__PURE__ */ Dh({
  blur: () => Up,
  clearContent: () => Jp,
  clearNodes: () => Gp,
  command: () => Xp,
  createParagraphNear: () => Qp,
  cut: () => Zp,
  deleteCurrentNode: () => em,
  deleteNode: () => tm,
  deleteRange: () => nm,
  deleteSelection: () => om,
  enter: () => sm,
  exitCode: () => am,
  extendMarkRange: () => cm,
  first: () => um,
  focus: () => hm,
  forEach: () => pm,
  insertContent: () => mm,
  insertContentAt: () => gm,
  insertDefaultBlock: () => ym,
  joinBackward: () => xm,
  joinDown: () => bm,
  joinForward: () => wm,
  joinItemBackward: () => km,
  joinItemForward: () => Sm,
  joinTextblockBackward: () => Cm,
  joinTextblockForward: () => Nm,
  joinUp: () => vm,
  keyboardShortcut: () => Tm,
  lift: () => Em,
  liftEmptyBlock: () => Am,
  liftListItem: () => Rm,
  newlineInCode: () => Im,
  resetAttributes: () => $m,
  scrollIntoView: () => Dm,
  selectAll: () => Lm,
  selectNodeBackward: () => Pm,
  selectNodeForward: () => zm,
  selectParentNode: () => Om,
  selectTextblockEnd: () => Fm,
  selectTextblockStart: () => Bm,
  setContent: () => Hm,
  setMark: () => Zm,
  setMeta: () => eg,
  setNode: () => tg,
  setNodeSelection: () => ng,
  setTextDirection: () => rg,
  setTextSelection: () => ig,
  sinkListItem: () => og,
  splitBlock: () => sg,
  splitListItem: () => ag,
  toggleList: () => cg,
  toggleMark: () => ug,
  toggleNode: () => dg,
  toggleWrap: () => fg,
  undoInputRule: () => hg,
  unsetAllMarks: () => pg,
  unsetMark: () => mg,
  unsetTextDirection: () => gg,
  updateAttributes: () => yg,
  updateDecorations: () => bg,
  wrapIn: () => xg,
  wrapInList: () => wg
});
typeof process < "u" && process.env.NODE_ENV;
function Sg(t) {
  return Object.prototype.toString.call(t).slice(8, -1);
}
function fo(t) {
  return Sg(t) !== "Object" ? !1 : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype;
}
function Su(t, e) {
  const n = { ...t };
  return fo(t) && fo(e) && Object.keys(e).forEach((r) => {
    fo(e[r]) && fo(t[r]) ? n[r] = Su(t[r], e[r]) : n[r] = e[r];
  }), n;
}
var Cu = class {
  constructor(t = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...t
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Ts($i(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Ts($i(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(t = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Su(this.options, t)
    });
    return e.name = this.name, e.parent = this.parent, this.child = null, e;
  }
  extend(t = {}) {
    const e = new this.constructor({
      ...this.config,
      ...t
    });
    return e.parent = this, this.child = e, e.name = "name" in t ? t.name : e.parent.name, e;
  }
}, Cg = class Nu extends Cu {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Nu(n);
  }
  static handleExit({ editor: e, mark: n }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const o = i.marks();
      if (!o.find((a) => (a == null ? void 0 : a.type.name) === n.name)) return !1;
      const s = o.find((a) => (a == null ? void 0 : a.type.name) === n.name);
      return s && r.removeStoredMark(s), r.insertText(" ", i.pos), e.view.dispatch(r), !0;
    }
    return !1;
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const n = typeof e == "function" ? e() : e;
    return super.extend(n);
  }
}, Nn = class Mu extends Cu {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Mu(n);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const n = typeof e == "function" ? e() : e;
    return super.extend(n);
  }
};
Nn.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Wn({
      key: new $n("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: t } = this, { state: e, schema: n } = t, { doc: r, selection: i } = e, o = Ym(n), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => Vm(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
Nn.create({
  name: "commands",
  addCommands() {
    return { ...kg };
  }
});
Nn.create({
  name: "delete",
  onUpdate({ transaction: t, appendedTransactions: e }) {
    var n, r;
    const i = () => {
      var o, s, a;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, t)) !== null && o !== void 0 ? o : t.getMeta("y-sync$")) return;
      const l = Wm(t.before, [t, ...e]);
      Gm(l).forEach((u) => {
        l.mapping.mapResult(u.oldRange.from).deletedAfter && l.mapping.mapResult(u.oldRange.to).deletedBefore && l.before.nodesBetween(u.oldRange.from, u.oldRange.to, (d, f) => {
          const h = f + d.nodeSize - 2, m = u.oldRange.from <= f && h <= u.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: f,
            to: h,
            newFrom: l.mapping.map(f),
            newTo: l.mapping.map(h),
            deletedRange: u.oldRange,
            newRange: u.newRange,
            partial: !m,
            editor: this.editor,
            transaction: t,
            combinedTransform: l
          });
        });
      });
      const c = l.mapping;
      l.steps.forEach((u, d) => {
        if (u instanceof Ln) {
          var f, h;
          const m = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), x = c.invert().map(m, -1), v = c.invert().map(g), y = m > 0 ? (f = l.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(u.mark)) : !1, w = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: x,
              to: v
            },
            newRange: {
              from: m,
              to: g
            },
            partial: !!(w || y),
            editor: this.editor,
            transaction: t,
            combinedTransform: l
          });
        }
      });
    };
    !((n = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && n !== void 0) || n ? setTimeout(i, 0) : i();
  }
});
Nn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new Wn({
      key: new $n("tiptapDrop"),
      props: { handleDrop: (t, e, n, r) => {
        this.editor.emit("drop", {
          editor: this.editor,
          event: e,
          slice: n,
          moved: r
        });
      } }
    })];
  }
});
Nn.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new Wn({
      key: new $n("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Ng = new $n("focusEvents");
Nn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: t } = this;
    return [new Wn({
      key: Ng,
      props: { handleDOMEvents: {
        focus: (e, n) => {
          t.isFocused = !0;
          const r = t.state.tr.setMeta("focus", { event: n }).setMeta("addToHistory", !1);
          return e.dispatch(r), !1;
        },
        blur: (e, n) => {
          t.isFocused = !1;
          const r = t.state.tr.setMeta("blur", { event: n }).setMeta("addToHistory", !1);
          return e.dispatch(r), !1;
        }
      } }
    })];
  }
});
Nn.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const t = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? a.doc.resolve(f - 1) : d, g = m.parent.type.spec.isolating, x = d.pos - d.parentOffset, v = g && m.parent.childCount === 1 ? x === d.pos : Yr.atStart(c).from === f;
        return !u || !h.type.isTextblock || h.textContent.length || !v || v && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
      Backspace: t,
      "Mod-Backspace": t,
      "Shift-Backspace": t,
      Delete: e,
      "Mod-Delete": e,
      "Mod-a": () => this.editor.commands.selectAll()
    }, i = { ...r }, o = {
      ...r,
      "Ctrl-h": t,
      "Alt-Backspace": t,
      "Ctrl-d": e,
      "Ctrl-Alt-Backspace": e,
      "Alt-Delete": e,
      "Alt-d": e,
      "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
      "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
    };
    return zo() || vu() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new Wn({
      key: new $n("clearDocument"),
      appendTransaction: (t, e, n) => {
        if (t.some((h) => h.getMeta("composition"))) return;
        const r = t.some((h) => h.docChanged) && !e.doc.eq(n.doc), i = t.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: a } = e.selection, l = Yr.atStart(e.doc).from, c = Yr.atEnd(e.doc).to;
        if (o || !(s === l && a === c) || !wu(n.doc)) return;
        const u = n.tr, d = lu({
          state: n,
          transaction: u
        }), { commands: f } = new Yp({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
Nn.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new Wn({
      key: new $n("tiptapPaste"),
      props: { handlePaste: (t, e, n) => {
        this.editor.emit("paste", {
          editor: this.editor,
          event: e,
          slice: n
        });
      } }
    })];
  }
});
Nn.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Wn({
      key: new $n("tabindex"),
      props: { attributes: () => {
        var t;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (t = this.options.value) !== null && t !== void 0 ? t : "0" };
      } }
    })];
  }
});
Nn.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: t } = xu(this.extensions);
    return [{
      types: t.filter((e) => e.name !== "text").map((e) => e.name),
      attributes: { dir: {
        default: this.options.direction,
        parseHTML: (e) => {
          const n = e.getAttribute("dir");
          return n && (n === "ltr" || n === "rtl" || n === "auto") ? n : this.options.direction;
        },
        renderHTML: (e) => e.dir ? { dir: e.dir } : {}
      } }
    }];
  },
  addProseMirrorPlugins() {
    return [new Wn({
      key: new $n("textDirection"),
      props: { attributes: () => {
        const t = this.options.direction;
        return t ? { dir: t } : {};
      } }
    })];
  }
});
const Mg = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Tg = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Eg = /^(https?:\/\/|mailto:)/i;
function Ag(t) {
  if (!t) return "";
  const e = [];
  for (const n of t.split(";")) {
    const r = n.indexOf(":");
    if (r < 0) continue;
    const i = n.slice(0, r).trim().toLowerCase(), o = n.slice(r + 1).trim();
    Tg.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Es(t) {
  if (t.nodeType === Node.TEXT_NODE) return t;
  if (t.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = t, n = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Es(l));
    return a;
  };
  if (!Mg.has(n)) return r();
  if (n === "a") {
    const a = e.getAttribute("href") || "";
    if (!Eg.test(a)) return r();
  }
  const i = document.createElement(n), o = e.getAttribute("style"), s = Ag(o || "");
  if (s && i.setAttribute("style", s), n === "span") {
    const a = e.getAttribute("data-text-style");
    a && i.setAttribute("data-text-style", a);
  }
  if (n === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && i.setAttribute("target", a), l && i.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) i.appendChild(Es(a));
  return i;
}
function Tu(t) {
  return t.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Rg(t) {
  const e = Tu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  n.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(n.content.childNodes)) r.appendChild(Es(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Lb(t) {
  const e = Tu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  return n.innerHTML = e, (n.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Pb(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Ig(t) {
  return t.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function ll(t) {
  return t.replace(/\{\{([^{}]+)\}\}/g, (e, n) => `<span data-type="token" data-field="${n}">{{${n}}}</span>`);
}
const $g = { text: "#52525b" }, Dg = ({ node: t, selected: e, extension: n, editor: r, view: i, getPos: o }) => {
  var f;
  const s = t.attrs.field ?? "", a = n.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? $g, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ p(
    Td,
    {
      as: "span",
      "data-type": "token",
      className: `rt-token inline-block ${e ? "rt-token-selected" : ""}`,
      style: {
        background: c.text,
        color: "#fff",
        borderRadius: 10,
        padding: "0 6px",
        margin: "0 2px",
        fontWeight: 600,
        whiteSpace: "nowrap",
        fontSize: "inherit",
        lineHeight: "inherit"
      },
      onMouseDown: (h) => {
        var w, k;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const m = typeof o == "function" ? o() : null;
        if (m == null) return;
        const g = h.currentTarget.getBoundingClientRect();
        if (i.state.selection instanceof mn && i.state.selection.from === m) {
          const S = r.commands.activateTokenPart;
          if (S != null && S(m)) {
            (w = a.onTokenClick) == null || w.call(a, s, g, m);
            return;
          }
        }
        const v = i.state.doc.resolve(m), y = v.nodeAfter;
        y && mn.isSelectable(y) && i.dispatch(i.state.tr.setSelection(new mn(v))), (k = a.onTokenClick) == null || k.call(a, s, g, m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, Lg = Kd.extend({
  name: "token",
  selectable: !0,
  addOptions() {
    var t;
    return {
      ...(t = this.parent) == null ? void 0 : t.call(this),
      resolve: null,
      onTokenClick: null
    };
  },
  addNodeView() {
    return Md(Dg);
  },
  addAttributes() {
    return {
      field: {
        default: null,
        parseHTML: (t) => t.getAttribute("data-field"),
        renderHTML: (t) => t.field ? { "data-field": t.field } : {}
      },
      label: {
        default: null,
        parseHTML: (t) => t.getAttribute("data-label"),
        renderHTML: (t) => t.label ? { "data-label": t.label } : {}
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
  renderHTML({ node: t, HTMLAttributes: e }) {
    return ["span", Nd({ "data-type": "token" }, e), `{{${t.attrs.field ?? ""}}}`];
  },
  renderText({ node: t }) {
    return `{{${t.attrs.field ?? ""}}}`;
  }
});
function Kt(t) {
  var e;
  return !!t && ((e = t.type) == null ? void 0 : e.name) === "token";
}
function Di(t) {
  var e;
  return Kt(t) ? String(((e = t.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function Pg(t, e) {
  const n = t.resolve(e);
  if (!Kt(n.nodeAfter)) return null;
  const r = n.parent;
  let i = n.parentOffset, o = 0;
  for (; o < r.childCount && i !== 0; ) {
    const a = r.child(o);
    if (i < a.nodeSize) return null;
    i -= a.nodeSize, o++;
  }
  if (i !== 0) return null;
  const s = r.maybeChild(o);
  return Kt(s) ? { parent: r, index: o, node: s } : null;
}
function Ir(t, e, n) {
  return Kt(t) && Kt(e) && n(Di(t), Di(e));
}
function Gn(t, e, n) {
  const r = Pg(t, e);
  if (!r) return null;
  const { parent: i, index: o } = r;
  let s = o, a = o;
  for (; s > 0; ) {
    const h = i.maybeChild(s - 1), m = i.maybeChild(s);
    if (!Ir(h, m, n)) break;
    s--;
  }
  for (; a + 1 < i.childCount; ) {
    const h = i.maybeChild(a), m = i.maybeChild(a + 1);
    if (!Ir(h, m, n)) break;
    a++;
  }
  let l = e;
  for (let h = o - 1; h >= s; h--) l -= i.child(h).nodeSize;
  let c = e + i.child(o).nodeSize;
  for (let h = o + 1; h <= a; h++) c += i.child(h).nodeSize;
  const u = [], d = [];
  let f = l;
  for (let h = s; h <= a; h++)
    u.push(f), d.push(Di(i.child(h))), f += i.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function qr(t, e, n) {
  const r = t.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : Ir(r.nodeBefore, r.nodeAfter, n);
}
function Vr(t, e, n) {
  const r = t.resolve(e), i = r.nodeBefore, o = r.nodeAfter;
  return Ir(i, o, n) ? Gn(t, e - i.nodeSize, n) : Kt(o) ? Gn(t, e, n) : Kt(i) ? Gn(t, e - i.nodeSize, n) : null;
}
function As(t, e, n) {
  const r = t.resolve(e), i = r.nodeAfter, o = r.nodeBefore;
  return !Kt(i) || !Ir(o, i, n) ? null : Di(o);
}
function zg(t, e) {
  const n = /* @__PURE__ */ new Map();
  return t.descendants((r, i, o, s) => {
    if (r.type.name !== "token") return;
    const a = o == null ? void 0 : o.maybeChild(s - 1), l = o == null ? void 0 : o.maybeChild(s + 1);
    return n.set(i, {
      linkedPrev: Ir(a, r, e),
      linkedNext: Ir(r, l, e)
    }), !1;
  }), n;
}
function Og(t, e, n, r) {
  if (e == null || !n || !r || n.left === 0 && n.right === 0 && r.left === 0 && r.right === 0) return t.start;
  const i = Math.min(n.left, r.left), o = Math.max(n.right, r.right);
  return e < (i + o) / 2 ? t.start : t.end;
}
function Fg(t, e, n, r, i) {
  var l, c, u, d;
  if (e.kind === "node") {
    const f = t.nodeAt(e.pos);
    if (!Kt(f)) return null;
    const h = Gn(t, e.pos, i);
    if (!h || h.positions.length <= 1) return null;
    const m = h.positions.indexOf(e.pos);
    return m < 0 ? null : r ? n === "ArrowLeft" ? { kind: "text", anchor: e.pos + f.nodeSize, head: h.start } : { kind: "text", anchor: e.pos, head: h.end } : n === "ArrowLeft" ? m > 0 ? { kind: "node", pos: h.positions[m - 1] } : { kind: "text", anchor: h.start, head: h.start } : m < h.positions.length - 1 ? { kind: "node", pos: h.positions[m + 1] } : { kind: "text", anchor: h.end, head: h.end };
  }
  const { anchor: o, head: s } = e;
  if (!r) {
    if (!e.empty) return null;
    const f = e.from;
    let h = null;
    if (n === "ArrowLeft")
      if (qr(t, f, i))
        h = ((l = Vr(t, f, i)) == null ? void 0 : l.start) ?? null;
      else {
        const m = t.resolve(f).nodeBefore;
        if (Kt(m)) {
          const g = Gn(t, f - m.nodeSize, i);
          g && g.positions.length > 1 && g.end === f && (h = g.start);
        }
      }
    else if (qr(t, f, i))
      h = ((c = Vr(t, f, i)) == null ? void 0 : c.end) ?? null;
    else {
      const m = t.resolve(f).nodeAfter;
      if (Kt(m)) {
        const g = Gn(t, f, i);
        g && g.positions.length > 1 && g.start === f && (h = g.end);
      }
    }
    return h == null ? null : { kind: "text", anchor: h, head: h };
  }
  let a = null;
  if (n === "ArrowLeft")
    if (qr(t, s, i))
      a = ((u = Vr(t, s, i)) == null ? void 0 : u.start) ?? null;
    else {
      const f = t.resolve(s).nodeBefore;
      if (Kt(f)) {
        const h = Gn(t, s - f.nodeSize, i);
        h && h.positions.length > 1 && h.end === s && (a = h.start);
      }
    }
  else if (qr(t, s, i))
    a = ((d = Vr(t, s, i)) == null ? void 0 : d.end) ?? null;
  else {
    const f = t.resolve(s).nodeAfter;
    if (Kt(f)) {
      const h = Gn(t, s, i);
      h && h.positions.length > 1 && h.start === s && (a = h.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: o, head: a };
}
function cl(t, e, n) {
  if (e.kind === "node") {
    const a = t.nodeAt(e.pos);
    return Kt(a) && As(t, e.pos, n) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: i } = e;
  if (r >= i) return null;
  const o = t.nodeAt(r);
  if (!Kt(o)) return null;
  if (r + o.nodeSize === i)
    return As(t, r, n) != null ? r : null;
  const s = Gn(t, r, n);
  return s && s.start === r && s.end === i && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Bg(t, e, n = !0) {
  if (!n || !e) return [];
  const r = /* @__PURE__ */ new Map(), i = (o, s) => r.set(`${o}:${s}`, { from: o, to: s });
  return t.descendants((o, s) => {
    var c;
    if (((c = o.type) == null ? void 0 : c.name) !== "token") return;
    const a = s + o.nodeSize;
    let l = !1;
    if (e.kind === "node" ? l = e.pos === s : e.empty ? l = e.from === s || e.from === a : l = e.from === s || e.to === s || e.from === a || e.to === a || e.from <= s && e.to >= a, l) {
      const u = t.resolve(s).nodeBefore;
      u != null && u.isText && String(u.text ?? "").endsWith(" ") && i(s - 1, s);
      const d = t.resolve(a).nodeAfter;
      d != null && d.isText && String(d.text ?? "").startsWith(" ") && i(a, a + 1);
    }
    return !1;
  }), [...r.values()];
}
const ir = new $n("tokenCompounds"), fs = { activePos: null, savedSelection: null, savedDoc: null };
function ul() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function Rs(t) {
  var n, r;
  const e = t;
  return !e || e.nodeType !== 1 ? null : (n = e.classList) != null && n.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function ho(t) {
  return t instanceof mn && Kt(t.node) ? { kind: "node", pos: t.from } : t instanceof sn ? {
    kind: "text",
    anchor: t.anchor,
    head: t.head,
    from: t.from,
    to: t.to,
    empty: t.empty
  } : null;
}
function dl(t, e, n) {
  const r = t.nodeAt(e);
  if (!Kt(r)) return null;
  const i = As(t, e, n);
  return i == null ? null : { key: Di(r), parentKey: i };
}
function Kg(t, e) {
  const n = zg(t.state.doc, e);
  for (const [r, i] of n) {
    const o = Rs(t.nodeDOM(r));
    o && (i.linkedPrev ? o.dataset.linkedPrev = "true" : delete o.dataset.linkedPrev, i.linkedNext ? o.dataset.linkedNext = "true" : delete o.dataset.linkedNext);
  }
}
const Hg = Nn.create({
  name: "tokenCompounds",
  addOptions() {
    return {
      related: null,
      onActivate: null,
      onCancel: null,
      spaceMarkers: null
    };
  },
  addCommands() {
    const t = this.editor, e = this.options, n = (i, o) => {
      var s;
      return ((s = e.related) == null ? void 0 : s.call(e, i, o)) ?? !1;
    }, r = (i, o, s) => {
      var l;
      const a = Rs(t.view.nodeDOM(i));
      (l = e.onActivate) == null || l.call(e, {
        pos: i,
        key: o,
        parentKey: s,
        anchor: a,
        rect: (a == null ? void 0 : a.getBoundingClientRect()) ?? null
      });
    };
    return {
      activateTokenPart: (i) => ({ state: o, tr: s, dispatch: a }) => {
        let l = i ?? null;
        if (l == null) {
          const u = ho(o.selection);
          l = u ? cl(o.doc, u, n) : null;
        }
        if (l == null) return !1;
        const c = dl(o.doc, l, n);
        return c ? (a && (s.setMeta(ir, {
          type: "activate",
          pos: l,
          selection: o.selection,
          doc: o.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: i, tr: o, dispatch: s }) => {
        var l;
        const a = ir.getState(i);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === i.doc && a.savedSelection)
            o.setSelection(a.savedSelection);
          else {
            const c = i.doc.nodeAt(a.activePos);
            Kt(c) && mn.isSelectable(c) && o.setSelection(mn.create(i.doc, a.activePos));
          }
          o.setMeta(ir, { type: "cancel" }), s(o), t.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (i, o) => ({ state: s, tr: a, dispatch: l }) => {
        var f, h;
        const c = ((f = ir.getState(s)) == null ? void 0 : f.activePos) ?? null;
        let u = o ?? c;
        if (u == null && s.selection instanceof mn && Kt(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Kt(d)) return !1;
        if (String(((h = d.attrs) == null ? void 0 : h.field) ?? "") !== i) {
          a.setNodeMarkup(u, void 0, { ...d.attrs, field: i });
          const m = a.doc.resolve(u);
          Kt(m.nodeAfter) && mn.isSelectable(m.nodeAfter) && a.setSelection(mn.create(a.doc, u));
        }
        return a.setMeta(ir, { type: "clear" }), l && l(a), !0;
      }
    };
  },
  addProseMirrorPlugins() {
    const t = this.options, e = (c, u) => {
      var d;
      return ((d = t.related) == null ? void 0 : d.call(t, c, u)) ?? !1;
    };
    let n = null, r = null;
    const i = (c) => {
      const u = c, d = c.target;
      !n || typeof u.clientX != "number" || !(d instanceof Node) || !n.dom.contains(d) || (r = { x: u.clientX, at: ul() });
    }, o = () => r && ul() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const f = s(c.nodeDOM(u.positions[0])), h = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return Og(u, d, f, h);
    }, l = (c, u) => {
      var h;
      const d = dl(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(ir, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const f = Rs(c.nodeDOM(u));
      return (h = t.onActivate) == null || h.call(t, {
        pos: u,
        key: d.key,
        parentKey: d.parentKey,
        anchor: f,
        rect: (f == null ? void 0 : f.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new Wn({
        key: ir,
        state: {
          init: () => fs,
          apply(c, u) {
            const d = c.getMeta(ir);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return fs;
            if (u.activePos != null && c.docChanged) {
              const f = c.mapping.mapResult(u.activePos, 1);
              return f.deleted ? fs : { ...u, activePos: f.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof t.spaceMarkers == "function" ? t.spaceMarkers() === !0 : t.spaceMarkers === !0;
            if (!u) return null;
            const d = ho(c.selection), f = Bg(c.doc, d, u);
            return f.length === 0 ? null : yi.create(
              c.doc,
              f.map((h) => Pl.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || ln(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = ho(c.state.selection);
              if (!d) return !1;
              const f = Fg(
                c.state.doc,
                d,
                u.key,
                u.shiftKey,
                e
              );
              if (!f) return !1;
              const h = c.state.tr;
              if (f.kind === "node") {
                const m = c.state.doc.nodeAt(f.pos);
                if (!Kt(m) || !mn.isSelectable(m)) return !1;
                h.setSelection(mn.create(c.state.doc, f.pos));
              } else
                h.setSelection(sn.create(c.state.doc, f.anchor, f.head));
              return c.dispatch(h), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = ho(c.state.selection);
              if (!d) return !1;
              const f = cl(c.state.doc, d, e);
              return f == null ? !1 : l(c, f);
            }
            return !1;
          },
          handleDOMEvents: {
            pointerdown(c, u) {
              return i(u), !1;
            },
            mousedown(c, u) {
              if (i(u), !c.editable) return !1;
              const d = u;
              if (d.button !== 0 || d.metaKey || d.ctrlKey || d.altKey) return !1;
              const f = d.target instanceof Element ? d.target : null;
              if (!f || !c.dom.contains(f) || f.closest(".rt-token")) return !1;
              const h = c.posAtCoords({ left: d.clientX, top: d.clientY });
              if (!h || !qr(c.state.doc, h.pos, e)) return !1;
              const m = Vr(c.state.doc, h.pos, e);
              if (!m) return !1;
              d.preventDefault(), d.stopPropagation();
              const g = a(c, m, d.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(sn.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, d) {
          if (!n || n.composing || !n.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const f = d.selection;
          if (!(f instanceof sn) || !f.empty || !qr(d.doc, f.from, e)) return null;
          const h = Vr(d.doc, f.from, e);
          if (!h) return null;
          const m = a(n, h, o());
          return m === f.from ? null : d.tr.setSelection(sn.create(d.doc, m, m));
        },
        view(c) {
          n = c;
          let u = !1, d = null;
          const f = () => {
            u || c.isDestroyed || Kg(c, e);
          };
          return typeof MutationObserver < "u" && (d = new MutationObserver(f), d.observe(c.dom, { childList: !0, subtree: !0 })), queueMicrotask(f), {
            update(h) {
              n = h, f();
            },
            destroy() {
              u = !0, d == null || d.disconnect(), d = null, n === c && (n = null);
            }
          };
        }
      })
    ];
  }
}), _g = 240, Wg = 280, jg = ({ props: t, onApi: e }) => {
  const n = jo();
  _i(typeof document < "u" ? document : null);
  const r = N(e);
  r.current = e, fe(() => {
    r.current(n);
  }, [n]);
  const i = N(null);
  fe(() => {
    var s;
    n.pointerDriven || Zn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [n.highlightedIndex, n.pointerDriven]), fe(() => {
    t.items.length > 0 && n.highlightedIndex === -1 && n.setHighlighted(0, "keyboard");
  }, [t.items.length, n.highlightedIndex, n]);
  const o = Wi();
  return /* @__PURE__ */ p(ji.Provider, { value: n, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Wg, maxHeight: _g },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: t.items.map((s) => /* @__PURE__ */ p(
        qg,
        {
          item: s,
          d: o,
          command: () => t.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, qg = ({ item: t, d: e, command: n }) => {
  const { highlighted: r, pointerMove: i } = dc({
    label: () => t.label,
    activate: n
  }), o = Mt(), s = { padding: `${ne(8, 12, o)}px ${ne(12, 16, o)}px`, fontSize: ne(12, 14, o) };
  return /* @__PURE__ */ $(
    "div",
    {
      role: "option",
      "aria-selected": r,
      style: s,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${r ? "ui-item-highlighted" : ""}`,
      onPointerMove: i,
      onClick: n,
      children: [
        /* @__PURE__ */ p("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ p("span", { className: "block w-2 h-2 rounded-full", style: { background: t.color.text } }) }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: t.label }),
        t.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: t.color.text }, children: t.group })
      ]
    }
  );
}, fl = () => {
  let t = null;
  const e = (r) => {
    t && (t.props = r, t.holder.style.display = r.items.length > 0 ? "" : "none", t.root.render(
      /* @__PURE__ */ p(jg, { props: r, onApi: (i) => {
        t.api = i;
      } })
    ));
  }, n = () => {
    var r;
    t != null && t.props && ((r = t.unmount) == null || r.call(t), t.unmount = t.props.mount(t.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: i, y: o, placement: s, strategy: a }) => {
        var u, d;
        if (!t) return;
        const l = (d = (u = t.props) == null ? void 0 : u.clientRect) == null ? void 0 : d.call(u), c = l && !s.endsWith("-end") ? l.width : 0;
        t.holder.style.position = a, t.holder.style.left = `${i + c}px`, t.holder.style.top = `${o}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const i = document.createElement("div");
      i.style.zIndex = "10002";
      const o = Hd(i);
      t = { holder: i, root: o, unmount: null, props: r, api: null }, n(), e(r);
    },
    onUpdate(r) {
      t && (e(r), n());
    },
    onKeyDown({ event: r }) {
      if (!(t != null && t.props) || !t.api) return !1;
      const { items: i, command: o } = t.props;
      if (i.length === 0) return !1;
      const s = t.api, a = r.key;
      if (a === "ArrowDown" || a === "ArrowUp") {
        r.preventDefault();
        const l = s.highlightedIndex, c = a === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((l + c + i.length) % i.length, "keyboard"), !0;
      }
      if (a === "Enter" || a === "Tab") {
        if (a === "Enter" && ln(r)) return !1;
        r.preventDefault();
        const l = s.highlightedIndex, c = l >= 0 ? l : 0, u = s.items[c];
        return u ? u.activate() : i[c] && o({ field: i[c].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      t && ((r = t.unmount) == null || r.call(t), t.root.unmount(), t.holder.remove(), t = null);
    }
  };
}, Vg = Cg.create({
  name: "reportTextStyle",
  priority: 102,
  addAttributes() {
    return {
      styleId: {
        default: null,
        parseHTML: (t) => t.getAttribute("data-text-style"),
        renderHTML: (t) => t.styleId ? { "data-text-style": t.styleId } : {}
      }
    };
  },
  parseHTML() {
    return [{ tag: "span[data-text-style]" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["span", t, 0];
  }
}), wo = new $n("retainedSelectionHighlight"), Yg = Nn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new Wn({
        key: wo,
        state: {
          init: () => ({ held: !1, decorations: yi.empty }),
          apply(t, e) {
            const n = t.getMeta(wo), r = n ? n.held : e.held;
            if (!r) return { held: !1, decorations: yi.empty };
            const { from: i, to: o, empty: s } = t.selection;
            return {
              held: r,
              decorations: s ? yi.empty : yi.create(t.doc, [Pl.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(t) {
            var e;
            return (e = wo.getState(t)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), zb = {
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
function Eu(t, e) {
  const n = t.state.doc.resolve(e).nodeBefore;
  return n && n.type.name === "token" ? n.attrs.field ?? "" : null;
}
function Ug(t) {
  const e = t.state.selection.$from, n = e.nodeBefore;
  if (!(n != null && n.isText)) return null;
  const r = n.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Eu(t, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const Jg = At.forwardRef(({
  value: t,
  onChange: e,
  placeholder: n,
  disabled: r,
  className: i,
  label: o,
  labelledBy: s,
  onStateChange: a,
  resolveToken: l,
  suggestionItems: c,
  attributeItems: u,
  onTokenClick: d,
  onSelectionChange: f,
  tokenRelationship: h,
  onTokenPartActivate: m,
  onTokenPartCancel: g,
  markBoundarySpaces: x
}, v) => {
  const y = cn(), w = (y == null ? void 0 : y.mode) ?? "dark", k = (y == null ? void 0 : y.accent) ?? "zinc", S = N(l);
  S.current = l;
  const C = N(c);
  C.current = c;
  const D = N(u);
  D.current = u;
  const M = N(d);
  M.current = d;
  const T = N(f);
  T.current = f;
  const A = N(h);
  A.current = h;
  const E = N(m);
  E.current = m;
  const F = N(g);
  F.current = g;
  const H = N(x);
  H.current = x;
  const q = N(null), V = N(null), U = N(e);
  U.current = e;
  const G = N(r);
  G.current = r;
  const K = N(a);
  K.current = a;
  const pe = N(null), ie = (me) => {
    var X;
    const we = me.getAttributes("textStyle"), Me = me.getAttributes("reportTextStyle"), { from: de, to: le, empty: Ae } = me.state.selection;
    let ce = !1, We = !1, Oe = !1;
    if (!Ae) {
      const Y = /* @__PURE__ */ new Set(), xe = /* @__PURE__ */ new Set(), j = /* @__PURE__ */ new Set();
      me.state.doc.nodesBetween(de, le, (J) => {
        if (!J.isText) return;
        const be = J.marks.find((ue) => ue.type.name === "textStyle");
        Y.add((be == null ? void 0 : be.attrs.fontFamily) || ""), xe.add((be == null ? void 0 : be.attrs.fontSize) || "");
        const se = J.marks.find((ue) => ue.type.name === "reportTextStyle");
        j.add((se == null ? void 0 : se.attrs.styleId) || "");
      }), ce = Y.size > 1, We = xe.size > 1, Oe = j.size > 1;
    }
    const W = {
      bold: me.isActive("bold"),
      italic: me.isActive("italic"),
      underline: me.isActive("underline"),
      strike: me.isActive("strike"),
      link: me.isActive("link"),
      color: we.color || "",
      fontFamily: we.fontFamily || "",
      fontSize: we.fontSize || "",
      textStyle: Me.styleId || "",
      hasSelection: !Ae,
      fontFamilyMixed: ce,
      fontSizeMixed: We,
      textStyleMixed: Oe
    }, R = pe.current;
    R && R.bold === W.bold && R.italic === W.italic && R.underline === W.underline && R.strike === W.strike && R.link === W.link && R.color === W.color && R.fontFamily === W.fontFamily && R.fontSize === W.fontSize && R.textStyle === W.textStyle && R.hasSelection === W.hasSelection && R.fontFamilyMixed === W.fontFamilyMixed && R.fontSizeMixed === W.fontSizeMixed && R.textStyleMixed === W.textStyleMixed || (pe.current = W, (X = K.current) == null || X.call(K, W));
  }, ye = (me) => {
    var Ae;
    const we = me.state.selection;
    let Me = null;
    we instanceof mn && we.node.type.name === "token" ? (Me = { key: we.node.attrs.field ?? "", pos: we.from }, q.current = we.from) : q.current != null && (q.current = me.state.tr.mapping.map(q.current));
    const de = V.current, le = de && Me && de.key === Me.key && de.pos === Me.pos;
    !de && !Me || le || (V.current = Me, (Ae = T.current) == null || Ae.call(T, Me));
  }, I = (me) => {
    const we = Rg(Ig(me));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(we) ? "" : we;
  }, ze = At.useMemo(() => {
    const me = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: le }) => {
        var Ae;
        return ((Ae = C.current) == null ? void 0 : Ae.call(C, le)) ?? [];
      },
      command: ({ editor: le, range: Ae, props: ce }) => {
        le.chain().focus().insertContentAt(Ae, { type: "token", attrs: { field: ce.field } }).run();
      },
      render: fl
    }, we = Lg.configure({
      resolve: S.current ?? null,
      suggestion: me,
      onTokenClick: (le, Ae, ce) => {
        var We;
        q.current = ce, (We = M.current) == null || We.call(M, le, Ae, ce);
      }
    }), Me = Nn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Bd({
            pluginKey: new $n("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: le, range: Ae }) => Eu(le, Ae.from) != null,
            items: ({ editor: le, query: Ae }) => {
              var We;
              const ce = Ug(le);
              return ce ? ((We = D.current) == null ? void 0 : We.call(D, ce.chipKey, Ae)) ?? [] : [];
            },
            command: ({ editor: le, range: Ae, props: ce }) => {
              le.chain().focus().insertContentAt(Ae, { type: "token", attrs: { field: ce.field } }).run();
            },
            render: fl
          })
        ];
      }
    }), de = Hg.configure({
      related: (le, Ae) => {
        var ce;
        return ((ce = A.current) == null ? void 0 : ce.call(A, le, Ae)) ?? !1;
      },
      onActivate: (le) => {
        var Ae;
        return (Ae = E.current) == null ? void 0 : Ae.call(E, le);
      },
      onCancel: () => {
        var le;
        return (le = F.current) == null ? void 0 : le.call(F);
      },
      spaceMarkers: () => H.current === !0
    });
    return [we, Me, de];
  }, []), _e = At.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), Se = At.useMemo(
    () => _e ? { attributes: _e } : void 0,
    [_e]
  ), he = Ed({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Se ? { editorProps: Se } : {},
    extensions: [
      Id,
      $d.configure({ placeholder: n }),
      Dd,
      Ld,
      Pd,
      Vg,
      Yg,
      zd,
      Fd,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Od.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...ze
    ],
    content: ll(t || ""),
    editable: !r,
    onUpdate: ({ editor: me }) => {
      U.current(I(me.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: me }) => {
      ie(me), ye(me);
    }
  });
  return fe(() => {
    if (!he || he.isFocused) return;
    I(he.getHTML()) !== t && (pe.current = null, he.commands.setContent(ll(t || ""), { emitUpdate: !1 }), ie(he));
  }, [t, he]), fe(() => {
    he && he.setEditable(!r);
  }, [r, he]), fe(() => {
    he && (pe.current = null, ie(he), ye(he));
  }, [he]), Ps(v, () => ({
    exec: (me, we, Me) => {
      if (!he || G.current) return;
      const de = he.chain(), le = (Me == null ? void 0 : Me.focus) === !1 ? de : de.focus();
      switch (me) {
        case "bold":
          le.toggleBold().run();
          break;
        case "italic":
          le.toggleItalic().run();
          break;
        case "underline":
          le.toggleUnderline().run();
          break;
        case "strikeThrough":
          le.toggleStrike().run();
          break;
        case "foreColor":
          we && le.setColor(we).run();
          break;
        case "unsetColor":
          le.unsetColor().run();
          break;
        case "fontFamily":
          we && le.setFontFamily(we).run();
          break;
        case "unsetFontFamily":
          le.unsetFontFamily().run();
          break;
        case "fontSize":
          we && le.setFontSize(we).run();
          break;
        case "unsetFontSize":
          le.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          we && le.setMark("reportTextStyle", { styleId: we }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          le.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          le.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          we && le.extendMarkRange("link").setLink({ href: we }).run();
          break;
        case "unlink":
          le.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (me) => he == null ? void 0 : he.commands.focus(me),
    insertToken: (me) => {
      !he || G.current || he.chain().focus().insertContent({ type: "token", attrs: { field: me } }).run();
    },
    replaceToken: (me) => {
      if (!he || G.current) return;
      const we = q.current;
      we != null && he.commands.command(({ tr: Me }) => {
        const de = Me.doc.nodeAt(we);
        if (!de || de.type.name !== "token") return !1;
        Me.setNodeMarkup(we, void 0, { field: me });
        const le = Me.doc.resolve(we);
        return le.nodeAfter && le.nodeAfter.type.name === "token" && Me.setSelection(new mn(le)), !0;
      });
    },
    holdSelectionHighlight: (me) => {
      !he || he.isDestroyed || he.view.dispatch(he.state.tr.setMeta(wo, { held: me }));
    },
    activateTokenPart: (me) => !he || he.isDestroyed || G.current ? !1 : he.commands.activateTokenPart(me),
    cancelTokenActivation: () => {
      !he || he.isDestroyed || G.current || he.commands.cancelTokenActivation();
    },
    replaceTokenPart: (me, we) => !he || he.isDestroyed || G.current ? !1 : he.commands.replaceTokenPart(me, we)
  }), [he]), /* @__PURE__ */ p("div", { "data-mode": w, "data-accent": k, className: "contents", children: /* @__PURE__ */ p(Ad, { editor: he, className: `richtext-editor ${i || ""}` }) });
});
Jg.displayName = "RichTextEditor";
const Gg = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Xg = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], hl = ({ className: t = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${t} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Qg = ({ value: t, disabled: e, onChange: n, mixed: r }) => {
  const [i, o] = oe(!1), s = cn();
  s == null || s.mode;
  const a = Hi(s);
  return /* @__PURE__ */ p(
    qi,
    {
      open: i,
      onOpenChange: o,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ $("button", { type: "button", disabled: e, className: `${Rh} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: t || "Helvetica" }, children: t || "Helvetica" }),
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: Gg.map((l) => /* @__PURE__ */ p(jr, { onClick: () => {
        n(l), o(!1);
      }, icon: !r && l === t ? /* @__PURE__ */ p(hr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, Zg = ({ editorRef: t, disabled: e, active: n }) => {
  const [r, i] = oe(!1), o = qo(), s = cn(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Hi(s), [c, u] = oe(""), d = () => {
    var h;
    const f = c.trim();
    f && ((h = t.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    qi,
    {
      open: r,
      onOpenChange: i,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        jt,
        {
          theme: a,
          active: n,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(fd, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ $("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ p(
          "input",
          {
            value: c,
            onChange: (f) => u(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), ln(f)) return;
                d();
              }
            },
            style: o.input,
            className: Eh + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ $("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(jt, { theme: a, onClick: d, style: o.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            jt,
            {
              theme: a,
              onClick: () => {
                var f;
                (f = t.current) == null || f.exec("unlink"), i(!1);
              },
              style: o.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, Ob = ({ editorRef: t, disabled: e, active: n, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = oe(!1), d = (w, k) => {
    var S;
    return (S = t.current) == null ? void 0 : S.exec(w, k);
  }, f = qo(), h = cn(), m = (h == null ? void 0 : h.mode) ?? "dark", g = Hi(h), x = (w) => !!(r != null && r[w]), v = "flex items-center gap-1 shrink-0", y = l ? /* @__PURE__ */ p("div", { className: vc }) : null;
  return /* @__PURE__ */ $("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ $("div", { className: v, children: [
      /* @__PURE__ */ p(sr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(jt, { theme: m, "aria-label": "Bold", active: ((n == null ? void 0 : n.bold) ?? !1) || x("bold"), disabled: e || x("bold"), onMouseDown: (w) => w.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(sr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(jt, { theme: m, "aria-label": "Italic", active: ((n == null ? void 0 : n.italic) ?? !1) || x("italic"), disabled: e || x("italic"), onMouseDown: (w) => w.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(sr, { content: "Underline", children: /* @__PURE__ */ p(jt, { theme: m, "aria-label": "Underline", active: (n == null ? void 0 : n.underline) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(cd, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(sr, { content: "Strikethrough", children: /* @__PURE__ */ p(jt, { theme: m, "aria-label": "Strikethrough", active: (n == null ? void 0 : n.strike) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(ud, { className: "w-3 h-3" }) }) })
    ] }),
    y,
    /* @__PURE__ */ p("div", { className: v, children: /* @__PURE__ */ p(Zg, { editorRef: t, disabled: e, active: (n == null ? void 0 : n.link) ?? !1 }) }),
    y,
    /* @__PURE__ */ p("div", { className: v, children: /* @__PURE__ */ p(
      qi,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ $(jt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          n != null && n.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: n.color } }) : /* @__PURE__ */ p(hl, {}),
          /* @__PURE__ */ p(Pn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ $("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("unsetColor"), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${n != null && n.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ p(hl, { className: "w-3.5 h-3.5" })
            }
          ),
          Xg.map((w) => /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("foreColor", w), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${w === (n == null ? void 0 : n.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: w },
              title: w
            },
            w
          ))
        ] })
      }
    ) }),
    (o || s || a) && /* @__PURE__ */ $(Nt, { children: [
      y,
      /* @__PURE__ */ $("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(Qg, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ $("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ p(sr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            jt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (w) => w.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(dd, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ $(Nt, { children: [
      y,
      /* @__PURE__ */ p("div", { className: v, children: i })
    ] })
  ] });
};
function pa(t, e, n) {
  return Math.max(e, Math.min(n, t));
}
function ey(t, e, n, r, i) {
  return pa(t + e * i, n, r);
}
const ty = 2;
function ny(t, e, n, r, i) {
  return pa(t + Math.trunc(e / ty) * i, n, r);
}
const ry = 3;
function Fb({
  value: t,
  min: e,
  max: n,
  fallback: r,
  onCommit: i,
  step: o = 1,
  readOnly: s,
  disabled: a,
  ariaLabel: l,
  className: c,
  title: u,
  placeholder: d,
  theme: f
}) {
  const [h, m] = oe(null), [g, x] = oe(!1), v = N(!1), y = N(null), w = N(null), k = N(null), S = Mt(), C = pc(), D = c === void 0;
  fe(() => () => {
    var K;
    return (K = y.current) == null ? void 0 : K.call(y);
  }, []), lt(() => {
    const K = k.current, pe = w.current;
    !D && K && pe && (pe.style.color = getComputedStyle(K).color);
  }, [D, c]), fe(() => {
    v.current || m(null);
  }, [t]);
  const M = t ?? r, T = h !== null ? h : t != null ? String(t) : d ? "" : String(r), A = (K) => pa(K, e, n), E = (K) => {
    const pe = ey(M, K, e, n, o);
    pe !== M && (v.current && m(String(pe)), i(pe));
  }, F = (K) => {
    if (a || s || K.pointerType !== "mouse" || K.button !== 0) return;
    const pe = K.currentTarget, ie = K.clientY, ye = M;
    let I = ye, ze = !1;
    const _e = (he) => {
      const me = ie - he.clientY;
      if (!ze) {
        if (Math.abs(me) < ry) return;
        ze = !0, pe.blur(), pe.style.userSelect = "none";
      }
      const we = ny(ye, me, e, n, o);
      we !== I && (I = we, i(we));
    }, Se = () => {
      y.current = null, window.removeEventListener("pointermove", _e), window.removeEventListener("pointerup", Se), window.removeEventListener("pointercancel", Se), pe.style.userSelect = "", ze && pe.blur();
    };
    y.current = Se, window.addEventListener("pointermove", _e), window.addEventListener("pointerup", Se), window.addEventListener("pointercancel", Se);
  }, H = (K) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": K === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (K === 1 ? M >= n : M <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (pe) => pe.preventDefault(),
    onClick: () => E(K)
  }), q = D ? ne(22, 30, S) : ne(16, 22, S), V = D ? ne(14, 18, S) : ne(11, 15, S), U = Math.max(0, Math.ceil((24 - (q - 2)) / 2)), G = Math.round(ne(11, 5, S));
  return /* @__PURE__ */ $(
    "span",
    {
      ref: w,
      className: `ui-number ${D ? "ui-number-box" : ""}`,
      ...f ? { "data-theme": f } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            ref: k,
            type: "number",
            "aria-label": l,
            title: u,
            placeholder: d,
            value: T,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...D ? { ...C, minHeight: ne(28, 36, S) } : {},
              paddingRight: q + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              v.current = !0, x(!0);
            },
            onChange: (K) => {
              const pe = K.target.value;
              m(pe);
              const ie = parseInt(pe, 10);
              pe !== "" && !Number.isNaN(ie) && i(A(ie));
            },
            onBlur: () => {
              if (v.current = !1, x(!1), h === null) return;
              const K = parseInt(h, 10);
              Number.isNaN(K) || i(A(K)), m(null);
            },
            onKeyDown: (K) => {
              if (K.key === "Enter") {
                if (ln(K)) return;
                K.target.blur();
              }
              K.key === "Escape" && (m(null), K.target.blur()), !s && !a && (K.key === "ArrowUp" || K.key === "ArrowDown") && (K.preventDefault(), E(K.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: F
          }
        ),
        /* @__PURE__ */ $(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: q,
              "--ui-number-step-hit-x": `${U}px`,
              "--ui-number-step-overhang": `${G}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...H(1), className: "ui-number-step", children: /* @__PURE__ */ p(hd, { style: { width: V, height: V } }) }),
              /* @__PURE__ */ p("button", { ...H(-1), className: "ui-number-step", children: /* @__PURE__ */ p(Pn, { style: { width: V, height: V } }) })
            ]
          }
        )
      ]
    }
  );
}
function Bb({ title: t, icon: e, count: n, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = Mt(), f = ur({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = ne(14, 16, d), m = { width: h, height: h }, g = ne(10, 12, d);
  return /* @__PURE__ */ $("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ $(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(ko, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(Pn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ p("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: t }),
            n && /* @__PURE__ */ p("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: n })
          ]
        }
      ),
      s && /* @__PURE__ */ p("div", { className: "shrink-0", children: s })
    ] }),
    !i && u && /* @__PURE__ */ p("div", { className: a || "ui-card-band border-t p-1.5 space-y-1", children: u })
  ] });
}
function iy({
  label: t,
  disabled: e = !1,
  title: n = "Drag to reorder",
  className: r = "",
  style: i,
  ref: o,
  ...s
}) {
  return /* @__PURE__ */ p(
    "button",
    {
      ...s,
      ref: o,
      type: "button",
      disabled: e,
      "aria-label": `Drag ${t} to reorder`,
      "aria-keyshortcuts": e ? void 0 : "ArrowUp ArrowDown",
      title: n,
      "data-drag-grip": "",
      style: { touchAction: "none", ...i },
      className: `flex shrink-0 mx-auto p-1 rounded text-[color:var(--ui-text-faint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${e ? "cursor-not-allowed opacity-40" : "cursor-grab active:cursor-grabbing hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]"} ${r}`,
      children: /* @__PURE__ */ p(pd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Au = 4;
function oy(t, e, n = Au) {
  return Math.hypot(t, e) >= n;
}
function pl(t, e, n) {
  const r = t.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let i = null, o = 1 / 0;
  for (const s of t) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const a = s.top + s.height / 2, l = Math.abs(a - n);
    l < o && (o = l, i = s.key);
  }
  return i;
}
function sy(t, e, n, r, i) {
  const o = /* @__PURE__ */ new Map(), s = t.find((u) => u.key === e);
  if (!s || !s.draggable) return o;
  o.set(e, { translateY: r, kind: "active" });
  const a = t.filter((u) => u.draggable && u.zone === s.zone).map((u) => u.key), l = a.indexOf(e), c = a.indexOf(n);
  if (l < 0 || c < 0 || l === c) return o;
  if (l < c)
    for (let u = l + 1; u <= c; u++) o.set(a[u], { translateY: -i, kind: "shifted" });
  else
    for (let u = c; u < l; u++) o.set(a[u], { translateY: i, kind: "shifted" });
  return o;
}
function ay({
  rows: t,
  rowElement: e,
  onReorder: n
}) {
  const r = N(t);
  r.current = t;
  const i = N(e);
  i.current = e;
  const o = N(n);
  o.current = n;
  const s = N(null), [a, l] = oe(null), c = te((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  fe(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = te((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const m = r.current.find((w) => w.key === f);
      if (!m || m.draggable === !1) return;
      const g = h.currentTarget, x = g.ownerDocument, v = x.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const y = {
        pointerId: h.pointerId,
        key: f,
        grip: g,
        startX: h.clientX,
        startY: h.clientY,
        rows: r.current,
        activated: !1,
        geometry: null,
        doc: null,
        prevUserSelect: ""
      };
      y.onMove = (w) => {
        if (s.current !== y || w.pointerId !== y.pointerId) return;
        const k = w.clientX - y.startX, S = w.clientY - y.startY;
        if (!y.activated) {
          if (!oy(k, S, Au)) return;
          const A = y.rows.map((F) => {
            var V;
            if (!(F.draggable !== !1)) return { key: F.key, zone: F.zone, draggable: !1, top: 0, height: 0 };
            const q = (V = i.current(F.key)) == null ? void 0 : V.getBoundingClientRect();
            return {
              key: F.key,
              zone: F.zone,
              draggable: !0,
              top: (q == null ? void 0 : q.top) ?? 0,
              height: (q == null ? void 0 : q.height) ?? 0
            };
          }), E = A.find((F) => F.key === y.key);
          if (!E || E.height <= 0) {
            c(y);
            return;
          }
          y.activated = !0, y.geometry = A, y.doc = x, y.prevUserSelect = x.body.style.userSelect, x.body.style.userSelect = "none";
        }
        w.preventDefault();
        const C = y.geometry, D = C.find((A) => A.key === y.key), M = D.top + D.height / 2 + (w.clientY - y.startY), T = pl(C, y.key, M) ?? y.key;
        l({ key: y.key, overKey: T, deltaY: w.clientY - y.startY, geometry: C });
      }, y.onUp = (w) => {
        if (s.current !== y || w.pointerId !== y.pointerId) return;
        if (!y.activated) {
          c(y);
          return;
        }
        w.preventDefault();
        const k = y.geometry, S = k.find((M) => M.key === y.key), C = S ? pl(k, y.key, S.top + S.height / 2 + (w.clientY - y.startY)) ?? y.key : y.key, D = y.key;
        c(y), C !== D && o.current(D, C);
      }, y.onCancel = (w) => {
        s.current !== y || w.pointerId !== y.pointerId || c(y);
      }, y.onKey = (w) => {
        w.key !== "Escape" || s.current !== y || (w.preventDefault(), w.stopPropagation(), w.stopImmediatePropagation(), c(y));
      }, y.onLost = () => {
        s.current === y && c(y);
      }, s.current = y, v.addEventListener("pointermove", y.onMove, !0), v.addEventListener("pointerup", y.onUp, !0), v.addEventListener("pointercancel", y.onCancel, !0), v.addEventListener("keydown", y.onKey, !0), g.addEventListener("lostpointercapture", y.onLost);
      try {
        g.setPointerCapture(h.pointerId);
      } catch {
      }
    }
  }), [c]), d = te((f) => {
    if (!a) return;
    const h = a.geometry.find((x) => x.key === a.key);
    if (!h) return;
    if (f === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = sy(
      a.geometry,
      a.key,
      a.overKey,
      a.deltaY,
      h.height
    ).get(f);
    if (!(!g || g.kind !== "shifted"))
      return {
        transform: `translateY(${Math.round(g.translateY)}px)`,
        transition: "transform 160ms ease",
        position: "relative",
        zIndex: 1
      };
  }, [a]);
  return {
    draggingKey: (a == null ? void 0 : a.key) ?? null,
    overKey: (a == null ? void 0 : a.overKey) ?? null,
    gripProps: u,
    rowStyle: d
  };
}
const ly = "a[href], area[href], button, input, select, textarea, [tabindex]";
function ml(t) {
  const e = t.ownerDocument.defaultView;
  if (!e || !(t instanceof e.HTMLElement) || t.matches(":disabled") || t.getAttribute("aria-disabled") === "true" || t.closest("[inert]") || t.hidden) return !1;
  const n = t.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = e.getComputedStyle(t);
  return r.display === "none" || r.visibility === "hidden" ? !1 : t.getClientRects().length > 0;
}
function Ru(t) {
  if (!t) return !0;
  const e = t.ownerDocument, n = e.activeElement;
  return !n || n === e.body || n === e.documentElement ? !0 : t.contains(n);
}
function Iu(t, e) {
  if (e && ml(e)) {
    e.focus();
    return;
  }
  const n = t == null ? void 0 : t.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(ly))
      if (ml(r)) {
        r.focus();
        return;
      }
  }
}
function ma({
  expanded: t,
  collapsedWidth: e,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: s = !1,
  stretch: a = !1,
  className: l = "",
  style: c,
  ...u
}) {
  const d = N(null), f = N(null), [h, m] = oe(null), g = (C) => {
    d.current = C, typeof o == "function" ? o(C) : o && (o.current = C);
  };
  lt(() => {
    if (t) return;
    const C = d.current;
    if (!C || (f.current = C.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const D = new ResizeObserver(() => {
      f.current = C.getBoundingClientRect().width;
    });
    return D.observe(C), () => D.disconnect();
  }, [t]), lt(() => {
    if (!t || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const C = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(C);
  }, [t, e]);
  const [x, v] = oe(!1), [y, w] = oe(null), k = N(!1);
  lt(() => {
    if (t) {
      k.current = !0, v(!1), w(null);
      return;
    }
    if (!k.current || e !== "auto") return;
    k.current = !1, v(!0);
    let C = 0, D = 0;
    return (() => {
      var E;
      const T = (E = d.current) == null ? void 0 : E.firstElementChild, A = (T == null ? void 0 : T.getBoundingClientRect().width) ?? 0;
      A > 0 ? (C = requestAnimationFrame(() => w(A)), D = window.setTimeout(() => {
        v(!1), w(null);
      }, an + 30)) : v(!1);
    })(), () => {
      cancelAnimationFrame(C), window.clearTimeout(D);
    };
  }, [t, e]);
  const S = t ? h ?? n : x ? y ?? n : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ $(
    "div",
    {
      ...u,
      ref: g,
      className: `relative ${a ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${l}`,
      style: {
        ...c,
        width: a ? "100%" : S,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ p(
          "div",
          {
            className: `${a ? "w-full" : e === "auto" ? "w-auto" : "w-full"} origin-left ${t ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
            style: {
              transform: t ? "scaleX(0.98)" : "scaleX(1)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": t,
            inert: t,
            children: r
          }
        ),
        /* @__PURE__ */ p(
          "div",
          {
            className: `absolute inset-0 origin-left ${t ? "opacity-100" : "opacity-0 pointer-events-none"} motion-reduce:transition-none`,
            style: {
              transform: t ? "scaleX(1)" : "scaleX(0.96)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": !t,
            inert: !t,
            children: i
          }
        )
      ]
    }
  );
}
function cy({
  value: t,
  onChange: e,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: o = 88,
  expandedWidth: s = 200,
  variant: a = "subtle",
  triggerCollapse: l = !1,
  iconWithLabel: c = !0,
  triggerReveal: u = !1,
  theme: d,
  active: f = !1,
  autoFocus: h = !1,
  onExpandedChange: m,
  stretch: g = !1,
  actions: x,
  leadingIcon: v,
  showClear: y = !0,
  onSubmit: w,
  onCancel: k,
  cancelOnEscape: S = !1,
  cancelOnOutside: C = !1,
  className: D = "",
  "aria-label": M
}) {
  const [T, A] = oe(h), E = N(T);
  E.current = T;
  const F = N(null), H = N(null), q = N(null), V = Bi(), U = Mt(), G = ne(9, 13, U), K = te((de) => {
    E.current !== de && (E.current = de, A(de), m == null || m(de));
  }, [m]), pe = te((de = !1) => {
    var le;
    K(!1), (le = H.current) == null || le.blur(), de && requestAnimationFrame(() => {
      var Ae;
      return (Ae = q.current) == null ? void 0 : Ae.focus();
    });
  }, [K]), ie = te(() => {
    const de = H.current;
    if (!de) return;
    de.focus({ preventScroll: !0 });
    const le = de.value.length;
    de.setSelectionRange(le, le);
  }, []), ye = te(() => {
    E.current || Cd(() => K(!0)), ie();
  }, [K, ie]);
  fe(() => {
    h && !E.current && K(!0);
  }, [h, K]), lt(() => {
    h && T && ie();
  }, [h, T, ie]), fe(() => {
    var Ae;
    if (!T) return;
    const de = ((Ae = F.current) == null ? void 0 : Ae.ownerDocument) ?? document, le = (ce) => {
      var Oe;
      const We = ce.target;
      We && ((Oe = F.current) != null && Oe.contains(We) || (C && (k == null || k()), pe()));
    };
    return de.addEventListener("pointerdown", le, !0), () => de.removeEventListener("pointerdown", le, !0);
  }, [T, pe, C, k]);
  const I = te((de) => {
    var Ae;
    if (!T) return;
    const le = de.relatedTarget;
    le && ((Ae = F.current) != null && Ae.contains(le)) || (C && (k == null || k()), pe());
  }, [T, pe, C, k]), ze = te((de) => {
    if (de.key === "Enter") {
      if (de.preventDefault(), ln(de)) return;
      w == null || w(t), pe(!0);
      return;
    }
    de.key === "Escape" && (de.preventDefault(), de.stopPropagation(), S ? k == null || k() : e(""), pe(!0));
  }, [e, pe, S, k, w, t]), _e = r === void 0 ? /* @__PURE__ */ p(Ni, { className: "w-3.5 h-3.5" }) : r, Se = v === void 0 ? _e : v, we = 8 + (((x == null ? void 0 : x.length) || 0) + (y && t ? 1 : 0)) * (V.box + 2), Me = (de) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: V.icon, height: V.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: de
    }
  );
  return /* @__PURE__ */ p(
    ma,
    {
      expanded: T,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: F,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": T ? "true" : "false",
      className: D,
      onBlur: I,
      trigger: /* @__PURE__ */ p(
        jt,
        {
          ref: q,
          type: "button",
          variant: a,
          size: "minimal",
          theme: d,
          icon: _e,
          collapse: l,
          iconWithLabel: c,
          revealOnHover: u,
          active: f,
          keepLabelOnActive: !0,
          onClick: ye,
          className: `${l ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${T ? "pointer-events-none" : ""}`,
          tabIndex: T ? -1 : 0,
          "aria-expanded": T,
          "aria-label": M || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ $(Nt, { children: [
        Se && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: G, width: V.icon, height: V.icon },
            children: Me(Se)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: H,
            value: t,
            onChange: (de) => e(de.target.value),
            onKeyDown: ze,
            placeholder: i,
            "aria-label": M || i,
            tabIndex: T ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Se ? G + V.icon + 6 : 10, paddingRight: we },
            className: `${Xn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ $("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          x == null ? void 0 : x.map((de) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": de.label,
              title: de.label,
              tabIndex: T ? 0 : -1,
              onMouseDown: (le) => le.preventDefault(),
              onClick: () => {
                de.onClick(t, { close: () => pe(!0) }), de.keepOpen || pe(!0);
              },
              style: { width: V.box, height: V.box },
              className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
              "data-morph-search-action": de.key,
              children: Me(de.icon)
            },
            de.key
          )),
          y && t && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: T ? 0 : -1,
              onClick: () => {
                var de;
                e(""), (de = H.current) == null || de.focus({ preventScroll: !0 });
              },
              style: { width: V.box, height: V.box },
              className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p($r, { size: V.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Kb({
  triggerLabel: t,
  triggerIcon: e = /* @__PURE__ */ p(Bo, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: s = !0,
  clearOnCancel: a = !0,
  onChange: l,
  value: c,
  variant: u = "primary",
  triggerCollapse: d = !1,
  iconWithLabel: f = !0,
  ...h
}) {
  const m = (v) => {
    i == null || i(v), s && l("");
  }, g = () => {
    o == null || o(), a && l("");
  }, x = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(hr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p($r, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ p(
    cy,
    {
      ...h,
      value: c,
      onChange: l,
      triggerLabel: t,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
      leadingIcon: n,
      actions: x,
      showClear: !1,
      variant: u,
      onSubmit: i ? m : void 0,
      onCancel: o ? g : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function uy(t) {
  return !(t.disabled || t.tone === "create" || t.checkable === !1);
}
function dy(t, e) {
  if (e)
    try {
      const n = e(t);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function fy(t, e, n = !1) {
  const r = e.trim();
  return r ? t ? t.endsWith(", ") ? `${t}${r}` : t.endsWith(",") ? `${t} ${r}` : `${t}${n ? ", " : ""}${r}` : r : t;
}
function hy(t) {
  return t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function py(t, e, n) {
  if (n.length === 0) return { matched: !1 };
  const r = t.label.toLowerCase(), i = (t.detail || "").toLowerCase(), o = ((e == null ? void 0 : e.label) || "").toLowerCase(), s = t.fields || [], a = [
    r,
    i,
    o,
    t.keywords || "",
    ...s.map((l) => l.value.toLowerCase())
  ].join(`
`);
  if (!n.every((l) => a.includes(l))) return { matched: !1 };
  if (n.every((l) => r.includes(l) || o.includes(l))) return { matched: !0 };
  for (const l of n) {
    const c = s.find((u) => u.value.toLowerCase().includes(l));
    if (c) {
      const u = c.value.trim();
      return { matched: !0, detail: `${c.label}: ${u.length > 48 ? `${u.slice(0, 47)}…` : u}` };
    }
    if (i.includes(l)) return { matched: !0, detail: t.detail };
  }
  return { matched: !0 };
}
function $u(t, e, n) {
  const r = hy(n), i = r.length > 0, o = new Map(e.map((c) => [c.key, c])), s = [];
  for (const c of t) {
    const { matched: u, detail: d } = py(c, c.group ? o.get(c.group) : void 0, r);
    u && s.push({ item: c, detail: d });
  }
  const a = new Set(s.map((c) => c.item.group).filter(Boolean)), l = i ? e.filter((c) => a.has(c.key) || c.label.toLowerCase().includes(n.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: i };
}
function my(t) {
  var u;
  const { hits: e, visibleGroups: n, hasQuery: r } = $u(t.items, t.groups, t.query), i = [];
  t.query.trim();
  const o = t.items.filter((d) => d.pinned), s = t.items.filter((d) => !d.pinned), a = e.filter((d) => d.item.pinned), l = e.filter((d) => !d.item.pinned);
  if (!r) {
    for (const d of o) i.push({ kind: "item", hit: { item: d } });
    if (t.browseAll) {
      for (const d of s) i.push({ kind: "item", hit: { item: d } });
      return i;
    }
    if (t.browseGroups !== !1)
      for (const d of n) {
        i.push({ kind: "group", group: d });
        const f = ((u = t.expandedGroups) == null ? void 0 : u.has(d.key)) ?? !1;
        if (t.includeGroupItems)
          for (const h of s)
            h.group === d.key && i.push({ kind: "item", hit: { item: h }, hidden: !f });
        else if (f)
          for (const h of s)
            h.group === d.key && i.push({ kind: "item", hit: { item: h } });
      }
    return i;
  }
  for (const d of a) i.push({ kind: "item", hit: d });
  const c = /* @__PURE__ */ new Set();
  for (const d of n) {
    i.push({ kind: "group", group: d }), c.add(d.key);
    for (const f of l)
      f.item.group === d.key && i.push({ kind: "item", hit: f });
  }
  for (const d of l)
    (!d.item.group || !c.has(d.item.group)) && i.push({ kind: "item", hit: d });
  return i.length === 0 && (i.push({ kind: "empty" }), (t.emptyActionLabels || []).forEach((d, f) => {
    i.push({ kind: "action", label: d, actionIndex: f });
  })), i;
}
const gy = At.forwardRef(function({ itemId: e, label: n, box: r, iconSize: i, tabIndex: o, style: s, buttonRef: a, onActivate: l, onEscape: c, onTab: u }, d) {
  const f = _o(() => {
  }, !1), h = te((m) => {
    a == null || a(m), typeof d == "function" ? d(m) : d && (d.current = m);
  }, [a, d]);
  return /* @__PURE__ */ p(
    "button",
    {
      ref: h,
      type: "button",
      tabIndex: o,
      "data-search-edit": e,
      "aria-label": n,
      title: n,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Alt+Enter",
      className: "ui-press pointer-events-auto flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
      style: { width: r, height: r, ...s },
      onMouseDown: (m) => {
        m.preventDefault(), m.stopPropagation();
      },
      onPointerDown: (m) => {
        m.stopPropagation(), f.onPointerDown(m);
      },
      onPointerUp: (m) => {
        m.stopPropagation(), f.onPointerUp(m);
      },
      onPointerCancel: (m) => {
        m.stopPropagation(), f.onPointerCancel();
      },
      onClick: (m) => {
        m.preventDefault(), m.stopPropagation(), f.onClick(m), !f.takeGhost() && l();
      },
      onKeyDown: (m) => {
        m.key === "Escape" ? (m.preventDefault(), m.stopPropagation(), c()) : m.key === "Tab" && (m.preventDefault(), m.stopPropagation(), u(m.shiftKey));
      },
      children: /* @__PURE__ */ p(md, { size: i, "aria-hidden": "true" })
    }
  );
});
function Du({
  items: t,
  groups: e = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: o,
  triggerVariant: s = "primary",
  triggerClassName: a,
  placeholder: l = "Search…",
  query: c,
  onQueryChange: u,
  onSelect: d,
  onSelectGroup: f,
  onClose: h,
  closeOnSelect: m = !0,
  openOnFocus: g = !0,
  expandableGroups: x = !1,
  browseExpanded: v = !1,
  groupExpandMode: y = "multiple",
  browseAll: w = !1,
  selectedId: k,
  autoFocus: S = !0,
  collapsedWidth: C = 128,
  expandedWidth: D = 288,
  panelWidth: M,
  panelMinWidth: T,
  keepAllRows: A = !1,
  maxMenuHeight: E = 420,
  theme: F = "light",
  morph: H = !0,
  emptyTitle: q,
  emptyHint: V,
  renderEmpty: U,
  emptyActions: G,
  leadingActions: K,
  hideLeadingOnEmpty: pe = !1,
  footerActions: ie,
  fieldActions: ye,
  multiple: I,
  open: ze,
  onOpenChange: _e,
  hideTrigger: Se = !1,
  anchorRef: he,
  portalTarget: me,
  renderTrigger: we,
  renderItem: Me,
  editRecord: de,
  onEditPendingChange: le,
  onEditExitTab: Ae,
  highlightOnOpen: ce = !0,
  ref: We
}) {
  const Oe = c !== void 0, W = Mr(), [R, X] = oe(""), Y = Oe ? c : R, xe = te((b) => {
    Oe || X(b), u == null || u(b);
  }, [Oe, u]), j = ze !== void 0, [J, be] = oe(!1), se = j ? ze : J, ue = te((b) => {
    j || be(b), _e == null || _e(b);
  }, [j, _e]), [ke, Je] = oe(n === "inline"), Ge = je(() => e.map((b) => b.key).join("\0"), [e]), qe = je(() => new Set(Ge ? Ge.split("\0") : []), [Ge]), [B, ae] = oe(() => v ? qe : /* @__PURE__ */ new Set()), [Le, Be] = oe(!1), [Fe, tn] = oe(0), pt = N(0), nn = N(!1), zt = N(null), Ot = N(null), ot = te((b, L = "keyboard") => {
    const Q = L === "pointer";
    pt.current === b && nn.current === Q || (pt.current = b, nn.current = Q, tn(b));
  }, []), Rt = te((b, L) => {
    Wo(L.nativeEvent) && ot(b, "pointer");
  }, [ot]), wt = N(null), kt = N(null), hn = N(null), ft = N(null), Qt = N(null), qt = N(0), Gt = Fi();
  _i(Gt);
  const z = Dr(), ee = Wi(), $e = Zs(), rt = Uf(), St = ac(), Ke = Bi(), Ve = Mt(), it = nt ? Math.max(32, ne(32, 44, Ve)) : 20, It = nt ? Math.max(16, ne(16, 20, Ve)) : 14, Vt = 8 + (((ye == null ? void 0 : ye.length) || 0) + (Y ? 1 : 0)) * (Ke.box + 2), [mt, Xt] = oe({ top: 0, left: 0, maxH: 288, ready: !1 }), [On, Dn] = oe(0), jn = Se && M == null;
  Ws({
    anchorRef: he ?? wt,
    panelRef: ft,
    open: se && (!jn || On > 0),
    maxHeight: E,
    anchorRectRef: Qt,
    onPosition: (b) => Xt({ top: b.top, left: b.left, maxH: b.maxH, ready: b.ready })
  }), lt(() => {
    const b = (he == null ? void 0 : he.current) ?? wt.current;
    !se || !b || Dn(b.getBoundingClientRect().width);
  }, [se, ke, he]);
  const [yn, O] = oe(!1);
  fe(() => {
    se && O(!0);
  }, [se]);
  const Ce = Ki({
    visible: se,
    morph: H,
    anchor: () => {
      const b = (he == null ? void 0 : he.current) ?? wt.current;
      if (!b || !b.isConnected) return null;
      const L = b.getBoundingClientRect();
      return { left: L.left, top: L.top, width: L.width, height: L.height };
    },
    ref: ft,
    cloneOnUnmount: !0,
    onClosed: () => O(!1)
  });
  fe(() => {
    var L;
    if (!yn) return;
    const b = (L = ft.current) == null ? void 0 : L.querySelector("[data-search-scroller]");
    if (b)
      return Vs(b);
  }, [yn]);
  const Ee = (G || []).map(
    (b) => typeof b.label == "function" ? b.label(Y) : b.label
  ), Ne = je(
    () => my({
      items: t,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: A ? "" : Y,
      browseGroups: g || v || x,
      browseAll: w,
      expandedGroups: B,
      emptyActionLabels: Ee
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, e, Y, A, g, v, x, w, B, Ee.join("\0")]
  ), Ue = je(
    () => (K || []).map((b, L) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(Y) : b.label,
      actionIndex: L,
      source: "leading"
    })),
    [K, Y]
  ), ct = je(
    () => (ie || []).map((b, L) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(Y) : b.label,
      actionIndex: L,
      source: "footer"
    })),
    [ie, Y]
  ), ht = Ne.some((b) => b.kind === "empty"), Qe = Ue.length > 0 && !(pe && ht), Ze = Qe ? Ue.length : 0, $t = je(
    () => [...Qe ? Ue : [], ...Ne, ...ct],
    [Qe, Ue, Ne, ct]
  ), _ = !!f || x && !Y.trim(), Re = je(
    () => $t.map((b, L) => ({ row: b, index: L })).filter((b) => !(b.row.kind === "empty" || b.row.kind === "item" && b.row.hidden || b.row.kind === "group" && !_)),
    [$t, _]
  ), He = (x || v) && !Y.trim(), st = se && Fe >= 0 && Re.some((b) => b.index === Fe) ? `${W}-opt-${Fe}` : void 0, et = !!I, tt = je(
    () => t.filter((b) => b.checkable !== !1).map((b) => b.id),
    [t]
  ), Ht = je(() => Y.trim() ? $u(t, e, Y).hits.filter((b) => b.item.checkable !== !1).map((b) => b.item.id) : tt, [t, e, Y, tt]), vt = je(() => new Set(Ht), [Ht]), Zt = je(() => {
    const b = new Set((I == null ? void 0 : I.disabledIds) ?? []);
    for (const L of t) L.disabled && b.add(L.id);
    return Array.from(b);
  }, [t, I == null ? void 0 : I.disabledIds]), Ye = Zl({
    mode: (I == null ? void 0 : I.mode) ?? "draft",
    selectedIds: (I == null ? void 0 : I.selectedIds) ?? tc,
    itemIds: tt,
    visibleIds: Ht,
    max: I == null ? void 0 : I.max,
    disabledIds: Zt,
    indicator: I == null ? void 0 : I.indicator,
    onCommit: I == null ? void 0 : I.onCommit,
    onDraftChange: I == null ? void 0 : I.onDraftChange,
    onToggle: I == null ? void 0 : I.onToggle
  }), er = N(Ye.reset);
  er.current = Ye.reset;
  const ui = typeof (I == null ? void 0 : I.commitLabel) == "function" ? I.commitLabel(Ye.count) : (I == null ? void 0 : I.commitLabel) ?? `Select ${Ye.count}`, [rn, Ji] = oe(null), un = N(null), di = N(!0), Mn = N(le);
  Mn.current = le, fe(() => (di.current = !0, () => {
    var b;
    di.current = !1, un.current && (un.current = null, (b = Mn.current) == null || b.call(Mn, !1));
  }), []);
  const fi = N(/* @__PURE__ */ new Map()), Gi = N(null), [hi, pn] = oe({}), [Fn, pi] = oe(null), Pr = je(
    () => new Set((I == null ? void 0 : I.disabledIds) ?? []),
    [I == null ? void 0 : I.disabledIds]
  ), qn = te((b) => !!b.disabled || et && Pr.has(b.id), [et, Pr]), vn = te((b) => {
    if (!b || b.kind !== "item" || b.hidden) return null;
    const L = b.hit.item;
    if (!uy(L) || qn(L)) return null;
    const Q = dy(L, de);
    return Q ? { item: L, action: Q } : null;
  }, [de, qn]), tr = je(() => {
    if (!de || rn) return [];
    const b = [];
    return Ne.forEach((L, Q) => {
      const re = vn(L);
      re && b.push({ item: re.item, rowIndex: Ze + Q, action: re.action });
    }), b;
  }, [de, rn, Ne, Ze, vn]), mi = je(
    () => nt ? tr : tr.filter((b) => b.rowIndex === Fe),
    [tr, Fe]
  ), nr = te(() => {
    const b = ft.current;
    if (!b) return;
    const L = b.getBoundingClientRect(), Q = b.querySelector("[data-search-scroller]"), re = (Q == null ? void 0 : Q.getBoundingClientRect()) ?? L;
    let ve = re.top;
    for (const xt of b.querySelectorAll("[data-sticky-header]"))
      for (const Et of Array.from(xt.children)) {
        const Wt = Et.getBoundingClientRect();
        Wt.height > 0 && Wt.top <= re.top + 1 && Wt.bottom > ve && Wt.bottom < re.bottom && (ve = Math.min(Wt.bottom, re.bottom));
      }
    const De = {
      top: Math.round(Math.max(0, ve - L.top)),
      right: Math.round(Math.max(0, L.right - re.right)),
      bottom: Math.round(Math.max(0, L.bottom - re.bottom)),
      left: Math.round(Math.max(0, re.left - L.left))
    };
    pi((xt) => JSON.stringify(xt) === JSON.stringify(De) ? xt : De);
    const bt = new Set(mi.map((xt) => xt.item.id)), dt = {};
    for (const xt of tr) {
      if (!bt.has(xt.item.id)) continue;
      const Et = b.querySelector(`[data-search-row="${xt.rowIndex}"]`);
      if (!Et) continue;
      const Wt = Et.querySelector("[data-search-edit-slot]"), Yt = Et.getBoundingClientRect(), Un = Wt ? Wt.getBoundingClientRect() : null, Tn = Un ?? {
        top: Yt.top + (Yt.height - it) / 2,
        bottom: Yt.top + (Yt.height + it) / 2,
        left: Yt.right - it - 4,
        width: it,
        height: it
      };
      Tn.bottom <= ve || Tn.top >= re.bottom || (dt[xt.item.id] = {
        top: Math.round(Tn.top - L.top),
        left: Math.round(Tn.left - L.left),
        width: Math.round(Un ? Tn.width : it),
        height: Math.round(Un ? Tn.height : it)
      });
    }
    pn((xt) => JSON.stringify(xt) === JSON.stringify(dt) ? xt : dt);
  }, [tr, mi, it]);
  lt(() => {
    !se || rn || !de || nr();
  }, [se, rn, de, nr, Ne, B, Fe, Y, mt.ready, mt.left, mt.top, t, Ye.count]), fe(() => {
    var ve, De;
    if (!se || rn || !de) return;
    const b = (ve = ft.current) == null ? void 0 : ve.querySelector("[data-search-scroller]");
    if (!b) return;
    let L = 0;
    const Q = () => {
      L || (L = requestAnimationFrame(() => {
        L = 0, nr();
      }));
    };
    b.addEventListener("scroll", Q, { passive: !0 }), window.addEventListener("resize", Q);
    let re = null;
    if (typeof ResizeObserver < "u") {
      re = new ResizeObserver(Q), re.observe(b);
      for (const bt of ((De = ft.current) == null ? void 0 : De.querySelectorAll("[data-search-group-items]")) ?? [])
        re.observe(bt);
    }
    return () => {
      b.removeEventListener("scroll", Q), window.removeEventListener("resize", Q), re == null || re.disconnect(), L && cancelAnimationFrame(L);
    };
  }, [se, rn, de, nr, B]);
  const mr = te(() => {
    const b = (he == null ? void 0 : he.current) ?? wt.current;
    if (!b) return null;
    const L = [];
    kt.current && L.push(kt.current), L.push(...Array.from(b.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const Q of L) {
      if (!Q.isConnected || Q.getAttribute("tabindex") === "-1" || Q.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const re = Q.ownerDocument.defaultView;
      if (re) {
        const ve = re.getComputedStyle(Q);
        if (ve.display === "none" || ve.visibility === "hidden") continue;
      }
      return Q;
    }
    return null;
  }, [he]), Vn = te(() => {
    var b;
    (b = mr()) == null || b.focus({ preventScroll: !0 });
  }, [mr]), P = te((b) => {
    var bt;
    if (un.current) return;
    const L = Ne.find((dt) => dt.kind === "item" && !dt.hidden && dt.hit.item.id === b), Q = vn(L);
    if (!Q) return;
    const { item: re, action: ve } = Q;
    un.current = b, Ji(b), (bt = Mn.current) == null || bt.call(Mn, !0);
    let De;
    try {
      De = Promise.resolve(ve.open());
    } catch {
      De = Promise.resolve("unavailable");
    }
    De.catch(() => "unavailable").then(() => {
      var Yt, Un, Tn;
      if (!di.current) return;
      un.current = null, Ji(null), (Yt = Mn.current) == null || Yt.call(Mn, !1);
      const dt = ((Un = (he == null ? void 0 : he.current) ?? wt.current) == null ? void 0 : Un.ownerDocument) ?? document, xt = dt.activeElement, Et = xt instanceof Element ? xt : null;
      (!Et || Et === dt.body || Et === dt.documentElement || !!((Tn = Et.closest) != null && Tn.call(Et, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Vn();
    });
  }, [Ne, vn, Vn, he]), Z = te((b) => {
    const L = fi.current.get(b);
    return !L || !L.isConnected ? !1 : (L.focus({ preventScroll: !0 }), !0);
  }, []), Te = te(() => {
    Vn();
  }, [Vn]), Xe = te((b) => {
    if (Ae) {
      Ae(b);
      return;
    }
    const L = mr();
    if (L) {
      const Q = Mi(L), re = b ? Q.prev[0] : Q.next[0];
      re ? re.focus() : L.blur();
    }
  }, [Ae, mr]), Pe = te((b = !0) => {
    var L;
    un.current || (ue(!1), n === "expandable" && ((L = kt.current) == null || L.blur(), Je(!1), b && requestAnimationFrame(() => {
      Ru(wt.current) && Iu(wt.current, hn.current);
    })), j || xe(""), ot(0), ae(v ? qe : /* @__PURE__ */ new Set()), h == null || h());
  }, [n, h, xe, v, qe, j, ue]);
  fe(() => {
    if (Y.trim() || !v) {
      ae((b) => b.size ? /* @__PURE__ */ new Set() : b);
      return;
    }
    ae((b) => b.size === qe.size && [...qe].every((L) => b.has(L)) ? b : qe);
  }, [Y, v, qe]);
  const at = N(!1), Tt = N(!1);
  lt(() => {
    if (!se) {
      at.current = !1, Tt.current = !1, Be(!1), v || ae((ve) => ve.size ? /* @__PURE__ */ new Set() : ve);
      return;
    }
    if (at.current || !x || Y.trim()) return;
    const b = k ? [k] : [...(I == null ? void 0 : I.selectedIds) ?? []], L = new Set(b), Q = L.size ? e.filter((ve) => t.some((De) => De.group === ve.key && L.has(De.id))).map((ve) => ve.key) : [];
    if (Q.length === 0) {
      at.current = !0;
      return;
    }
    const re = y === "single" ? Q.slice(0, 1) : Q;
    if (!re.every((ve) => B.has(ve))) {
      Tt.current = !0, Be(!0), ae(new Set(re));
      return;
    }
    if (ce && k) {
      const ve = $t.findIndex((De) => De.kind === "item" && De.hit.item.id === k);
      ve >= 0 && ot(ve);
    }
    at.current = !0;
  }, [se, x, Y, e, t, k, I == null ? void 0 : I.selectedIds, y, B, $t, ce, ot, v]);
  const ut = te((b) => {
    ae((L) => {
      const Q = new Set(L);
      return Q.has(b) ? Q.delete(b) : (y === "single" && Q.clear(), Q.add(b)), Q;
    });
  }, [y]), _t = te(() => {
    var L;
    if (se) {
      (L = kt.current) == null || L.focus();
      return;
    }
    if (er.current(), n === "expandable" && !ke) {
      const Q = wt.current;
      if (Q) {
        const re = Q.style.transition, ve = Q.style.width;
        Q.style.transition = "none", Q.style.width = `${D}px`;
        const De = Q.getBoundingClientRect();
        Qt.current = { left: De.left, top: De.top, width: De.width, height: De.height }, Q.style.width = ve, Q.offsetWidth, Q.style.transition = re, window.clearTimeout(qt.current), qt.current = window.setTimeout(() => {
          Qt.current = null;
        }, an + 80);
      }
    }
    Je(!0), ue(!0);
    const b = k ? Ne.findIndex((Q) => Q.kind === "item" && Q.hit.item.id === k) : -1;
    ot(b >= 0 ? Ze + b : ce ? Ze : -1);
  }, [se, n, ke, D, Ze, Ne, k, ce]);
  fe(() => () => {
    window.clearTimeout(qt.current), Qt.current = null;
  }, []), fe(() => {
    se || (zt.current = null), Ot.current = null;
  }, [se, Y]), lt(() => {
    var b;
    n !== "expandable" || !ke || !se || !S || (b = kt.current) == null || b.focus({ preventScroll: !0 });
  }, [n, ke, se, S]);
  const bn = N(Pe);
  bn.current = Pe;
  const Sn = se && !Se && (n === "inline" || ke);
  fe(() => {
    var re;
    if (!Sn) return;
    const b = ((re = wt.current) == null ? void 0 : re.ownerDocument) ?? document, L = b.defaultView;
    if (!L) return;
    const Q = (ve) => {
      if (ve.key !== "Escape" || ve.defaultPrevented || un.current) return;
      const De = ve.target, bt = b.activeElement, dt = (Et) => {
        var Wt, Yt;
        return !!Et && (Et instanceof Element || Et.nodeType === 1) && (((Wt = Et.closest) == null ? void 0 : Wt.call(Et, "[data-search-edit]")) || ((Yt = Gi.current) == null ? void 0 : Yt.contains(Et)));
      };
      if (dt(bt) || dt(De)) return;
      const xt = (Et) => {
        var Wt, Yt;
        return !!Et && (((Wt = wt.current) == null ? void 0 : Wt.contains(Et)) || ((Yt = ft.current) == null ? void 0 : Yt.contains(Et)));
      };
      !xt(bt) && !xt(De) || (ve.preventDefault(), ve.stopImmediatePropagation(), bn.current());
    };
    return L.addEventListener("keydown", Q, !0), () => L.removeEventListener("keydown", Q, !0);
  }, [Sn]), fe(() => {
    var Q;
    if (!se) return;
    const b = ((Q = wt.current) == null ? void 0 : Q.ownerDocument) ?? Gt;
    if (!b) return;
    const L = (re) => {
      var De, bt, dt, xt;
      if (un.current) return;
      const ve = ((De = re.composedPath) == null ? void 0 : De.call(re)[0]) ?? re.target;
      !ve || typeof ve.nodeType != "number" || (bt = wt.current) != null && bt.contains(ve) || (dt = ft.current) != null && dt.contains(ve) || (xt = he == null ? void 0 : he.current) != null && xt.contains(ve) || Pe(!1);
    };
    return b.addEventListener("pointerdown", L, !0), () => b.removeEventListener("pointerdown", L, !0);
  }, [se, Pe, Gt, he]);
  const Bn = te((b) => {
    var L;
    if (!un.current && !(b.kind === "item" && qn(b.hit.item))) {
      if (b.kind === "item" ? zt.current = b.hit.item.id : (b.kind === "group" || b.kind === "action") && (zt.current = null), b.kind === "group") {
        if (et) {
          const Q = (L = I == null ? void 0 : I.groupToken) == null ? void 0 : L.call(I, b.group.key);
          if (Q) {
            Ye.canToggle(Q) && Ye.toggle(Q);
            return;
          }
          const re = t.filter((ve) => ve.group === b.group.key && ve.checkable !== !1 && vt.has(ve.id) && !Ye.isDisabled(ve.id)).map((ve) => ve.id);
          re.length && Ye.toggleGroup(re);
          return;
        }
        f ? (f(b.group), m && Pe()) : _ && ut(b.group.key);
        return;
      }
      if (b.kind === "item") {
        if (et) {
          if (Ye.canToggle(b.hit.item.id)) {
            const Q = Re.findIndex((ve) => ve.row === b), re = (ve) => {
              const De = Re[ve];
              return (De == null ? void 0 : De.row.kind) === "item" ? De.row.hit.item.id : null;
            };
            Ot.current = Q < 0 ? null : { up: re(Q - 1), down: re(Q + 1) }, Ye.toggle(b.hit.item.id), ot(-1, "keyboard");
          }
          return;
        }
        d(b.hit.item), m && Pe();
        return;
      }
      if (b.kind === "action") {
        const Q = b.source === "leading" ? K : b.source === "footer" ? ie : G, re = Q == null ? void 0 : Q[b.actionIndex];
        re && re.onClick(Y), m && Pe();
      }
    }
  }, [Pe, m, G, ie, _, qn, t, K, I, et, Re, d, f, Y, Ye, ot, ut, vt]), Yn = (b) => {
    if (Re.length === 0) return;
    const L = Ot.current, Q = b === 1 ? L == null ? void 0 : L.down : L == null ? void 0 : L.up;
    if (Q != null) {
      const bt = Re.find(
        (dt) => dt.row.kind === "item" && dt.row.hit.item.id === Q
      );
      if (bt) {
        Ot.current = null, ot(bt.index);
        return;
      }
    }
    let re = Fe;
    if (re < 0 && zt.current) {
      const bt = Re.find(
        (dt) => dt.row.kind === "item" && dt.row.hit.item.id === zt.current
      );
      bt && (re = bt.index);
    }
    const ve = Re.findIndex((bt) => bt.index === re), De = ve < 0 ? 0 : (ve + b + Re.length) % Re.length;
    ot(Re[De].index);
  };
  Ps(We, () => ({
    moveHighlight: Yn,
    activateHighlighted: () => {
      if (nn.current) return !1;
      const b = Fe >= 0 ? $t[Fe] : void 0;
      return b ? (Bn(b), ot(-1, "keyboard"), !0) : !1;
    },
    close: Pe,
    selectAll: () => {
      et && Ye.setAll(!0);
    },
    setSelection: (b) => {
      Ye.reset(b);
    },
    editHighlighted: () => {
      if (un.current) return !1;
      const b = vn(Fe >= 0 ? $t[Fe] : void 0);
      return b ? (P(b.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const b = vn(Fe >= 0 ? $t[Fe] : void 0);
      return b ? Z(b.item.id) : !1;
    },
    isEditing: () => !!un.current
  }), [$t, Fe, Bn, Pe, vn, P, Z]);
  const Xi = (b) => {
    if (!un.current) {
      if (de && b.key === "F2" && se) {
        if (ln(b)) return;
        b.preventDefault(), b.stopPropagation();
        const L = vn(Fe >= 0 ? $t[Fe] : void 0);
        L && Z(L.item.id);
        return;
      }
      if (de && b.key === "Enter" && b.altKey && se) {
        if (ln(b)) return;
        b.preventDefault(), b.stopPropagation();
        const L = vn(Fe >= 0 ? $t[Fe] : void 0);
        L && P(L.item.id);
        return;
      }
      if (et && (b.metaKey || b.ctrlKey) && b.key.toLowerCase() === "a") {
        b.preventDefault(), b.stopPropagation(), Ye.setAll(!0);
        return;
      }
      if (b.key === "ArrowDown")
        b.preventDefault(), se ? Yn(1) : _t();
      else if (b.key === "ArrowUp")
        b.preventDefault(), Yn(-1);
      else if ((b.key === "ArrowRight" || b.key === "ArrowLeft") && x && se && !Y.trim()) {
        const L = $t[Fe];
        if ((L == null ? void 0 : L.kind) === "group") {
          const Q = B.has(L.group.key);
          (b.key === "ArrowRight" || Q) && (b.preventDefault(), ut(L.group.key));
        } else if ((L == null ? void 0 : L.kind) === "item" && b.key === "ArrowLeft" && L.hit.item.group) {
          b.preventDefault();
          const Q = L.hit.item.group;
          B.has(Q) && ut(Q);
          const re = $t.findIndex((ve) => ve.kind === "group" && ve.group.key === Q);
          re >= 0 && ot(re);
        }
      } else if (b.key === "Enter") {
        if (b.preventDefault(), ln(b)) return;
        const L = $t[Fe] ?? $t[0];
        L && Bn(L);
      } else b.key === "Escape" && (b.preventDefault(), Pe());
    }
  }, wa = (b) => {
    un.current || n === "expandable" && !ke || (xe(b), se || ue(!0));
  };
  fe(() => {
    if (A) {
      const L = Y.trim().toLowerCase();
      if (!L) {
        const re = k ? Ne.findIndex((ve) => ve.kind === "item" && ve.hit.item.id === k) : -1;
        ot(re >= 0 ? Ze + re : -1);
        return;
      }
      const Q = Ne.findIndex((re) => re.kind === "item" && re.hit.item.label.toLowerCase().includes(L));
      ot(Q >= 0 ? Ze + Q : -1);
      return;
    }
    if (j) {
      const L = Y.trim().toLowerCase();
      if (!!L && t.some((ve) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (ve.tone !== "create" || !et) && (ve.id.toLowerCase() === L || ve.label.toLowerCase() === L)
      ))) {
        ot(-1);
        return;
      }
      const re = Ne.findIndex((ve) => ve.kind === "item" && ve.hit.item.tone !== "create");
      if (re >= 0) {
        ot(Ze + re);
        return;
      }
    }
    const b = Ne.findIndex((L) => L.kind === "item");
    ot(b >= 0 ? Ze + b : Ze);
  }, [Y]), fe(() => {
    if (!se || Y.trim()) return;
    const b = k ? Ne.findIndex((L) => L.kind === "item" && L.hit.item.id === k) : -1;
    ot(b >= 0 ? Ze + b : ce ? Ze : -1);
  }, [se]), lt(() => {
    se && er.current();
  }, [se]);
  const ka = (b) => /* @__PURE__ */ $("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ye == null ? void 0 : ye.map((L) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": L.label,
        title: L.label,
        tabIndex: ke ? 0 : -1,
        onMouseDown: (Q) => Q.preventDefault(),
        onClick: () => {
          L.onClick(Y, { close: Pe }), L.keepOpen || Pe();
        },
        style: { width: Ke.box, height: Ke.box },
        className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
        "data-search-field-action": L.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: Ke.icon, height: Ke.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: L.icon
          }
        )
      },
      L.key
    )),
    Y && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: ke ? 0 : -1,
        onMouseDown: (L) => L.preventDefault(),
        onClick: b,
        style: { width: Ke.box, height: Ke.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p($r, { size: Ke.icon })
      }
    )
  ] }), Sa = i === void 0 ? /* @__PURE__ */ p(Ni, { className: "w-3.5 h-3.5" }) : i, Ca = o === void 0 ? Sa : o, Qi = Ca ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Ke.icon, height: Ke.icon },
      children: Ca
    }
  ) : null, Xu = /* @__PURE__ */ $("div", { className: "relative w-full", children: [
    Qi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: kt,
        value: Y,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": se && !rn,
        "aria-controls": `${W}-listbox`,
        "aria-activedescendant": rn ? void 0 : st,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": de ? "Alt+Enter F2" : void 0,
        onChange: (b) => wa(b.target.value),
        onFocus: () => {
          g && _t();
        },
        onClick: () => {
          g && _t();
        },
        onKeyDown: Xi,
        placeholder: l,
        style: { paddingRight: Vt },
        className: `${Xn("sm")} w-full ${Qi ? "pl-8" : ""}`
      }
    ),
    ka(() => {
      xe(""), se || _t();
    })
  ] }), Qu = /* @__PURE__ */ $("div", { className: "absolute inset-0", children: [
    Qi,
    /* @__PURE__ */ p(
      "input",
      {
        ref: kt,
        value: Y,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": se && !rn,
        "aria-controls": `${W}-listbox`,
        "aria-activedescendant": rn ? void 0 : st,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": de ? "Alt+Enter F2" : void 0,
        onChange: (b) => wa(b.target.value),
        onFocus: () => {
          g && ke && _t();
        },
        onClick: () => {
          g && ke && _t();
        },
        onKeyDown: Xi,
        placeholder: l,
        tabIndex: ke ? 0 : -1,
        style: { paddingRight: Vt },
        className: `${Xn("sm")} h-full w-full ${Qi ? "pl-8" : ""}`
      }
    ),
    ka(() => {
      xe(""), !se && ke && _t();
    })
  ] });
  fe(() => {
    if (!se || nn.current) return;
    const b = ft.current;
    Zn(
      b == null ? void 0 : b.querySelector(`[data-search-row="${Fe}"]`),
      "nearest",
      (b == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null
    );
  }, [se, Fe]);
  const Go = N(Ne);
  Go.current = Ne;
  const Na = N(k);
  Na.current = k;
  const Ma = N(I == null ? void 0 : I.selectedIds);
  Ma.current = I == null ? void 0 : I.selectedIds, lt(() => {
    if (!se || !Tt.current || !Le) return;
    const b = ft.current;
    if (!b) return;
    const L = k ? [k] : [...(I == null ? void 0 : I.selectedIds) ?? []];
    if (!L.length) {
      Tt.current = !1;
      return;
    }
    const Q = new Set(L), re = Ne.findIndex((De) => De.kind === "item" && Q.has(De.hit.item.id));
    if (re < 0) {
      Tt.current = !1;
      return;
    }
    const ve = b.querySelector(`[data-search-row="${Ze + re}"]`);
    ve && (Zn(ve, "center", b.querySelector("[data-search-scroller]") ?? null), Tt.current = !1);
  }, [se, B, Ne, k, I == null ? void 0 : I.selectedIds, Le, Ze]), lt(() => {
    Le && Be(!1);
  }, [Le]);
  const Ta = Xl({
    open: se,
    block: "center",
    ready: mt.ready,
    scroller: () => {
      var b;
      return ((b = ft.current) == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var Q;
      let b = -1;
      const L = Na.current;
      if (L)
        b = Go.current.findIndex((re) => re.kind === "item" && re.hit.item.id === L);
      else {
        const re = Ma.current;
        if (re && re.length) {
          const ve = new Set(re);
          b = Go.current.findIndex((De) => De.kind === "item" && ve.has(De.hit.item.id));
        }
      }
      return b < 0 ? null : ((Q = ft.current) == null ? void 0 : Q.querySelector(`[data-search-row="${b}"]`)) ?? null;
    }
  }), Xo = (b, L, Q = !1) => {
    const re = Fe === L, ve = !et && k !== void 0 && b.hit.item.id === k, De = et ? Ye.isSelected(b.hit.item.id) : ve, bt = qn(b.hit.item), dt = et && !Ye.canToggle(b.hit.item.id), xt = b.hit.item.tone === "create" ? F === "light" ? { background: re ? "#d1fae5" : "#ecfdf5", color: re ? "#065f46" : "#047857" } : { background: re ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: re ? "#d1fae5" : "#6ee7b7" } : void 0, Wt = !!de && b.hit.item.tone !== "create" && b.hit.item.checkable !== !1 && !bt ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: it, height: it }
      }
    ) : void 0;
    return /* @__PURE__ */ $(
      "button",
      {
        type: "button",
        role: "option",
        id: `${W}-opt-${L}`,
        "aria-selected": De,
        "aria-disabled": bt || dt ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": b.hit.item.id,
        "data-search-row": L,
        "data-search-create": b.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Yt) => Yt.preventDefault(),
        onPointerMove: (Yt) => Rt(L, Yt),
        onClick: () => Bn(b),
        style: { ...$e, ...Q ? rt : null, ...b.hit.item.rowStyle, ...xt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${ee.itemDefault} ${b.hit.item.rowClassName ?? ""} ${ve ? "ui-item-selected" : ""} ${re ? "ui-item-highlighted" : ""} ${bt ? "opacity-30 pointer-events-none" : dt ? "opacity-50" : ""}`,
        children: [
          et && b.hit.item.checkable !== !1 && /* @__PURE__ */ p(To, { checked: De, disabled: bt || dt, indicator: I == null ? void 0 : I.indicator }),
          Me ? /* @__PURE__ */ $(Nt, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Me(b.hit.item, { checked: De, disabled: bt }) }),
            Wt
          ] }) : /* @__PURE__ */ $(Nt, { children: [
            b.hit.item.icon && /* @__PURE__ */ p("span", { className: `${ee.icon} shrink-0`, children: b.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.hit.item.label }),
            Wt,
            (b.hit.detail || b.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: b.hit.detail || b.hit.item.detail }),
            ve && /* @__PURE__ */ p(hr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${b.hit.item.id}`
    );
  }, Zu = (b, L) => {
    var Ea;
    const Q = B.has(b.group.key), re = x && !Y.trim(), ve = _, De = ve && Fe === L, bt = et ? t.filter((Dt) => Dt.group === b.group.key && vt.has(Dt.id) && Dt.checkable !== !1) : [], dt = bt.filter((Dt) => !Ye.isDisabled(Dt.id)).map((Dt) => Dt.id), xt = et ? (Ea = I == null ? void 0 : I.groupToken) == null ? void 0 : Ea.call(I, b.group.key) : void 0, Et = !!xt && Ye.isSelected(xt), Wt = Et ? "all" : dt.length > 0 ? Ye.groupState(dt) : "none", Yt = Et ? bt.length : bt.reduce((Dt, nd) => Dt + (Ye.isSelected(nd.id) ? 1 : 0), 0), Un = et && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${b.group.label}`,
        onMouseDown: (Dt) => Dt.preventDefault(),
        onClick: (Dt) => {
          Dt.stopPropagation(), xt ? Ye.toggle(xt) : dt.length && Ye.toggleGroup(dt);
        },
        className: `shrink-0 flex items-center justify-center rounded ${xt || dt.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          To,
          {
            checked: Wt === "all",
            indeterminate: Wt === "some",
            disabled: !xt && dt.length === 0,
            indicator: I == null ? void 0 : I.indicator
          }
        )
      }
    ), Tn = et ? /* @__PURE__ */ $("span", { className: `shrink-0 tabular-nums text-[10px] ${ve ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Yt,
      "/",
      bt.length
    ] }) : b.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${ve ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: b.group.count });
    return ve ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ $(
      "div",
      {
        role: "option",
        id: `${W}-opt-${L}`,
        "aria-selected": !1,
        "aria-expanded": re ? Q : void 0,
        "data-search-group": b.group.key,
        "data-search-row": L,
        onMouseDown: (Dt) => Dt.preventDefault(),
        onPointerMove: (Dt) => Rt(L, Dt),
        onClick: () => {
          re && ut(b.group.key);
        },
        style: $e,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${ee.itemDefault} ${De ? "ui-item-highlighted" : ""}`,
        children: [
          Un,
          /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Dt) => Dt.preventDefault(),
              onClick: (Dt) => {
                Dt.stopPropagation(), Bn(b);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                b.group.icon && /* @__PURE__ */ p("span", { className: `${ee.icon} shrink-0`, children: b.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: b.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          Tn,
          re && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${Q ? "Collapse" : "Expand"} ${b.group.label}`,
              "aria-expanded": Q,
              onMouseDown: (Dt) => Dt.preventDefault(),
              onClick: (Dt) => {
                Dt.stopPropagation(), ut(b.group.key);
              },
              style: { width: Ke.box, height: Ke.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                Pn,
                {
                  size: Ke.icon,
                  className: `transition-transform duration-200 ${Q ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${b.group.key}`) : /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ $(
      "div",
      {
        role: "presentation",
        "data-search-group": b.group.key,
        "data-search-row": L,
        style: St,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Un,
          b.group.icon && /* @__PURE__ */ p("span", { className: `${ee.icon} shrink-0`, children: b.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.group.label }),
          Tn
        ]
      }
    ) }, `group:${b.group.key}`);
  }, Qo = (b, L) => {
    var ve;
    const Q = Fe === L, re = b.source === "leading" ? K : b.source === "footer" ? ie : G;
    return /* @__PURE__ */ $(
      "button",
      {
        type: "button",
        role: "option",
        id: `${W}-opt-${L}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": b.source || "empty",
        "data-search-row": L,
        onMouseDown: (De) => De.preventDefault(),
        onPointerMove: (De) => Rt(L, De),
        onClick: () => Bn(b),
        style: $e,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${ee.itemDefault} ${Q ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${ee.icon} shrink-0`, children: ((ve = re == null ? void 0 : re[b.actionIndex]) == null ? void 0 : ve.icon) || /* @__PURE__ */ p(Bo, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.label })
        ]
      },
      `${b.source || "empty"}:${b.actionIndex}`
    );
  }, ed = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: U ? U({ query: Y, close: Pe }) : /* @__PURE__ */ $(Nt, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Ni, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: q || `No matches for “${Y.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: V || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Zi = [];
  for (let b = 0; b < Ne.length; b++) {
    const L = Ne[b];
    if (L.kind === "group") {
      const Q = [];
      let re = b + 1;
      for (; re < Ne.length && Ne[re].kind === "item" && Ne[re].hit.item.group === L.group.key; )
        Q.push({ row: Ne[re], index: re }), re++;
      Zi.push({ group: L, index: b, items: Q }), b = re - 1;
    } else L.kind === "item" ? Zi.push({ row: L, index: b }) : Zi.push({ row: L, index: b });
  }
  const td = de && !rn && tr.length > 0, Zo = se || yn ? zi(
    /* @__PURE__ */ $(
      "div",
      {
        ref: Ce,
        id: `${W}-panel`,
        "data-search-panel": !0,
        "data-theme": F,
        "data-search-editing": rn ? "" : void 0,
        "aria-hidden": rn ? !0 : void 0,
        inert: rn ? !0 : void 0,
        onPointerEnter: Ta.engage,
        onPointerDown: (b) => {
          b.stopPropagation(), Ta.engage();
        },
        onMouseDown: (b) => b.stopPropagation(),
        onClick: (b) => b.stopPropagation(),
        onTransitionEnd: (b) => {
          b.target instanceof Element && b.target.matches("[data-search-group-items]") && nr();
        },
        onPointerLeave: () => {
          nn.current && ot(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: mt.left,
          top: mt.top,
          width: M ?? (n === "expandable" ? D : On || void 0),
          minWidth: T,
          maxHeight: mt.maxH,
          visibility: mt.ready && !rn ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ $(
            "div",
            {
              id: `${W}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": et ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Qe && /* @__PURE__ */ $("div", { className: "shrink-0 pb-1", children: [
                  Ue.map((b, L) => Qo(b, L)),
                  Ne.length > 0 && /* @__PURE__ */ p("div", { className: ee.separator })
                ] }),
                /* @__PURE__ */ $("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ne.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: U ? U({ query: Y, close: Pe }) : /* @__PURE__ */ p(Nt, { children: "Type to search…" }) }),
                  Zi.map((b) => {
                    if (b.group) {
                      const re = B.has(b.group.group.key), ve = b.items || [];
                      return /* @__PURE__ */ $(At.Fragment, { children: [
                        Zu(b.group, Ze + b.index),
                        He && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": b.group.group.key,
                            "aria-hidden": !re,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: re ? "1fr" : "0fr",
                              opacity: re ? 1 : 0,
                              transition: Le ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: ve.map((De) => Xo(De.row, Ze + De.index, !0)) })
                          }
                        ),
                        !He && ve.map((De) => Xo(De.row, Ze + De.index, !0))
                      ] }, `group:${b.group.group.key}`);
                    }
                    const L = b.row, Q = Ze + b.index;
                    return L.kind === "empty" ? ed() : L.kind === "action" ? Qo(L, Q) : L.kind === "item" ? Xo(L, Q) : null;
                  })
                ] }),
                ct.length > 0 && /* @__PURE__ */ $("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: ee.separator }),
                  ct.map((b, L) => Qo(b, Ze + Ne.length + L))
                ] }),
                et && (I == null ? void 0 : I.footer) !== !1 && /* @__PURE__ */ p(
                  ic,
                  {
                    count: Ye.count,
                    max: I == null ? void 0 : I.max,
                    hiddenCount: (I == null ? void 0 : I.hiddenNote) === !1 ? 0 : Ye.hiddenCount,
                    clear: (I == null ? void 0 : I.clear) !== !1,
                    theme: F,
                    onClear: Ye.clear,
                    hero: (I == null ? void 0 : I.mode) === "live" ? void 0 : {
                      label: ui,
                      onClick: () => {
                        Ye.commit(), Pe();
                      },
                      disabled: Ye.count === 0
                    }
                  }
                )
              ]
            }
          ),
          td && /* @__PURE__ */ p(
            "div",
            {
              ref: Gi,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Fn ? { clipPath: `inset(${Fn.top}px ${Fn.right}px ${Fn.bottom}px ${Fn.left}px)` } : void 0,
              children: mi.map(({ item: b, action: L }) => {
                const Q = hi[b.id];
                return Q ? /* @__PURE__ */ p(
                  gy,
                  {
                    itemId: b.id,
                    label: L.label,
                    box: it,
                    iconSize: It,
                    tabIndex: nt ? 0 : -1,
                    buttonRef: (re) => {
                      re ? fi.current.set(b.id, re) : fi.current.delete(b.id);
                    },
                    style: { position: "absolute", top: Q.top, left: Q.left, width: Math.max(Q.width, it), height: Math.max(Q.height, it) },
                    onActivate: () => P(b.id),
                    onEscape: Te,
                    onTab: Xe
                  },
                  b.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    me ?? z ?? (Gt == null ? void 0 : Gt.body) ?? document.body
  ) : null;
  return Se ? /* @__PURE__ */ $(Nt, { children: [
    /* @__PURE__ */ p("div", { ref: wt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Zo
  ] }) : n === "inline" ? /* @__PURE__ */ $("div", { ref: wt, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    Xu,
    Zo
  ] }) : /* @__PURE__ */ p(
    ma,
    {
      expanded: ke,
      collapsedWidth: C,
      expandedWidth: D,
      rootRef: wt,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: we ? we({ open: se, expanded: ke, toggle: _t }) : /* @__PURE__ */ p(
        jt,
        {
          ref: hn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: F === "dark" ? "dark" : "light",
          icon: Sa,
          onClick: _t,
          className: `w-full justify-start ${ke ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: ke ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ $(Nt, { children: [
        Qu,
        Zo
      ] })
    }
  );
}
function dr(t, e = "id") {
  return e === "label" ? t.label : t.id;
}
function Lu(t, e, n = "id") {
  const r = e.find((i) => dr(i, n) === t);
  return (r == null ? void 0 : r.label) || t;
}
function yy(t) {
  return t.split(",").map((e) => e.trim()).filter(Boolean);
}
function Is(t) {
  const e = t.split(",");
  return (e[e.length - 1] || "").trim();
}
function br(t, e, n = "id") {
  const r = t.trim();
  if (!r) return "";
  const i = e.find((a) => dr(a, n) === r);
  if (i) return dr(i, n);
  const o = r.toLowerCase(), s = e.find((a) => a.label.toLowerCase() === o);
  return s ? dr(s, n) : r;
}
function gl(t, e, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of yy(t)) {
    const s = br(o, e, n);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function vy(t, e, n, r, i) {
  if (i) return gl(t, e, n);
  const o = new Set(e.map((a) => dr(a, n))), s = gl(t, e, n).filter((a) => o.has(a));
  return s.length === 0 && t.trim() !== "" ? [...r] : s;
}
function by(t, e, n = "id") {
  const r = t.split(",").map((a) => a.trim()).filter(Boolean), i = t.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const a of i) {
    const l = br(a, e, n);
    !l || o.has(l) || (o.add(l), s.push(l));
  }
  return s;
}
function xy(t, e, n, r) {
  const i = e.split(",").map((f) => f.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Is(t), usable: !1 };
  const s = t.split(",").map((f) => f.trim()), a = t.trimEnd().endsWith(",");
  let l = -1;
  for (let f = 0; f < s.length; f += 1)
    s[f] && (l = f);
  const c = [], u = /* @__PURE__ */ new Set();
  let d = "";
  for (let f = 0; f < s.length; f += 1) {
    const h = s[f];
    if (!h) continue;
    const m = f === l && !a, g = f < i.length && i[f] === h && f < n.length;
    if (m && !g) {
      d = h;
      continue;
    }
    const x = g ? n[f] : r(h);
    x && !u.has(x) && (u.add(x), c.push(x));
  }
  return { keys: c, query: d, usable: !0 };
}
function wy(t, e, n = "id") {
  const r = t.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => dr(o, n).toLowerCase() === i || o.label.toLowerCase() === i);
}
function ky(t, e, n = "id") {
  const r = new Set(e.map((i) => dr(i, n)));
  return t.filter((i) => !r.has(i));
}
function yl(t, e, n, r, i) {
  return i ? i([...t], [...e]) : r === "count" ? t.length ? `${t.length} selected` : "" : r === "chips" ? "" : t.map((o) => Lu(o, e, n)).join(", ");
}
const Sy = () => {
};
function Hb({
  values: t,
  onChange: e,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: o = "multiple",
  appearance: s = "inline",
  display: a = "names",
  formatDisplay: l,
  formatEditing: c,
  renderTrigger: u,
  renderItem: d,
  editRecord: f,
  badge: h,
  trailing: m,
  anchoredKeys: g,
  anchoredLabel: x = "Element link anchor",
  placeholder: v = "Select…",
  readOnly: y = !1,
  inputReadOnly: w = !1,
  disabled: k = !1,
  autoFocus: S = !1,
  defaultOpen: C = !1,
  selectAllOnOpen: D = !0,
  uppercase: M = !1,
  allowFreeText: T = !0,
  theme: A,
  className: E = "",
  style: F,
  panelWidth: H,
  panelMinWidth: q,
  initialQuery: V,
  keepAllRows: U = !1,
  maxMenuHeight: G,
  portalTarget: K,
  autoGrow: pe = !1,
  skipComma: ie = !1,
  collapsedWidth: ye = 140,
  expandedWidth: I = 280,
  createLabel: ze,
  onCreateItem: _e,
  onExit: Se,
  onEscape: he,
  onTabExit: me,
  loadItems: we,
  emptyTitle: Me,
  emptyHint: de,
  sortItems: le,
  max: Ae,
  disabledIds: ce,
  indicator: We,
  browse: Oe,
  groupToken: W
}) {
  const R = cn(), X = A ?? (R == null ? void 0 : R.mode) ?? "light", Y = Mt(), xe = te((P) => dr(P, i), [i]), j = je(() => n.map(xe), [n, xe]), J = je(() => new Map(n.map((P) => [xe(P), P])), [n, xe]), be = te((P) => Lu(P, n, i), [n, i]), se = je(() => new Set([...g ?? []].map((P) => P.toLowerCase())), [g]), [ue, ke] = oe(!1), [Je, Ge] = oe(""), [qe, B] = oe(() => V ?? ""), [ae, Le] = oe(qe), [Be, Fe] = oe(() => [...t]), [tn, pt] = oe(null), [nn, zt] = oe(!1), Ot = N(null), ot = N(null), Rt = N(null), wt = N(null), kt = te((P) => {
    if (Ot.current = P, !pe) return;
    const Z = P == null ? void 0 : P.closest(".gdg-pad");
    if (wt.current = Z ?? (P == null ? void 0 : P.closest("[data-picker-field]")) ?? null, Z && P) {
      const Te = Z.getBoundingClientRect().left, Xe = P.getBoundingClientRect().left - Te;
      P.style.maxWidth = `min(400px, calc(100vw - ${Te + 2 * Xe + 8}px))`;
    }
  }, [pe]), hn = N(null), ft = N(null), Qt = N(t.join("\0")), qt = N(!1), Gt = N(/* @__PURE__ */ new Set()), z = N(!1), ee = N(!1), $e = N(!1), rt = N(!1), St = N(0), Ke = N(""), Ve = N([...t]), it = t.join("\0"), It = N(!1), Ft = N(null), Vt = N(null), mt = N(null), Xt = N(""), [On, Dn] = oe(0), [jn, yn] = oe(!1), O = N(n);
  O.current = n;
  const Ce = N(ae);
  Ce.current = ae;
  const Ee = !!f && i === "id", Ne = je(() => /* @__PURE__ */ new Set([
    ...ce ?? [],
    ...n.filter((P) => P.disabled).map((P) => xe(P))
  ]), [ce, n, xe]), Ue = te((P, Z) => {
    const Te = new Set(Z), Xe = [], Pe = /* @__PURE__ */ new Set();
    for (const ut of P)
      !ut || Pe.has(ut) || (Pe.add(ut), Xe.push(ut));
    let at = Ae === void 0 ? 1 / 0 : Math.max(0, Ae - Xe.filter((ut) => Te.has(ut)).length);
    const Tt = [];
    for (const ut of Xe) {
      if (Te.has(ut)) {
        Tt.push(ut);
        continue;
      }
      Ne.has(ut) || at <= 0 || (at -= 1, Tt.push(ut));
    }
    return Tt;
  }, [Ae, Ne]), ct = te((P) => P ? t.includes(P) ? !0 : !(Ne.has(P) || Ae !== void 0 && t.length >= Ae) : !1, [t, Ne, Ae]), ht = je(
    () => yl(t, n, i, a, l),
    [t, n, i, a, l]
  ), Qe = te((P) => {
    if (c) return c([...P], n);
    if (o === "single") return P[0] ? be(P[0]) : "";
    const Z = P.map(be).join(", ");
    return ie ? Z : P.length ? `${Z}, ` : "";
  }, [c, n, o, be, ie]), Ze = te((P) => {
    if (P) {
      It.current = !0;
      const Z = Ke.current;
      let Te = "";
      if (o === "multiple") {
        if (Vt.current === Z && mt.current)
          Te = Xt.current.trim();
        else if (Z.trim() && !Z.trimEnd().endsWith(",")) {
          const Pe = Is(Z), at = br(Pe, O.current, i);
          Ve.current.includes(at) || (Te = Pe);
        }
      }
      const Xe = o === "single" && Ve.current[0] ? Qe([Ve.current[0]]) : null;
      Ft.current = {
        liveQuery: Te,
        previousText: Z,
        previousSingleDisplay: Xe,
        previousSingleQuery: o === "single" ? Ce.current : ""
      };
    } else
      It.current = !1, yn(!1), Dn((Z) => Z + 1);
    P && yn(!0);
  }, [o, i, Qe]), $t = je(
    () => n.map((P) => `${xe(P)}${P.label}`).join("\0"),
    [n, xe]
  );
  fe(() => {
    const P = Ft.current;
    if (!(!P || It.current || !ue))
      if (o === "multiple") {
        const Z = xn(Ve.current, j), Te = Z.length ? Qe(Z) : "", Xe = fy(Te, P.liveQuery, ie);
        Xe !== Ke.current && (Ke.current = Xe, Ge(Xe)), Xe === Ke.current && (Vt.current = Xe, mt.current = Z, Xt.current = P.liveQuery), Xe !== P.previousText && (Ft.current = null);
      } else {
        const Z = Ve.current[0];
        if (!Z || P.previousSingleDisplay === null) return;
        const Te = Qe([Z]);
        Ke.current === P.previousSingleDisplay && (Te !== Ke.current && (Ke.current = Te, Ge(Te), P.previousSingleQuery.trim() && Le(Te), Ft.current = null), Vt.current = Te, mt.current = [Z], Xt.current = "");
      }
  }, [$t, On, ue, o, j, Qe, ie]), fe(() => {
    ue || (Fe([...t]), Ve.current = [...t], Qt.current = it);
  }, [it, ue]);
  const _ = te(() => {
    if (ue || y || k) return;
    qt.current = !1, Ft.current = null, z.current = !0;
    const P = Qe(t);
    Ke.current = P, Ve.current = [...t], Fe([...t]), Ge(P), Vt.current = P, mt.current = [...t], Xt.current = "", Le(qe), B(""), ke(!0);
  }, [ue, y, k, t, Qe, qe]);
  lt(() => {
    if (!ue) return;
    const P = Ot.current ?? ot.current;
    P && (P.focus(), (P instanceof HTMLInputElement || P instanceof HTMLTextAreaElement) && (o === "single" && D ? P.setSelectionRange(0, P.value.length) : P.setSelectionRange(P.value.length, P.value.length)));
  }, [ue]), lt(() => {
    if (!rt.current) return;
    rt.current = !1;
    const P = Ot.current;
    P && (P.focus(), P.setSelectionRange(P.value.length, P.value.length));
  }, [Je]), lt(() => {
    if (ue) {
      $e.current = !1;
      return;
    }
    $e.current && ($e.current = !1, s === "morph" && Ru(Rt.current) && Iu(Rt.current, ot.current));
  }, [ue, s]), fe(() => {
    (C || S) && _();
  }, []);
  const Re = o === "single" ? ae : Is(Je), He = we ? tn ?? [] : n, st = je(
    () => le ? le(He, Be) : He,
    [He, le, Be]
  ), et = M ? Re.trim().toUpperCase() : Re.trim(), tt = !!_e && T && !nn && !!et && !wy(et, He, i);
  fe(() => {
    if (!we || !ue) return;
    const P = Re.trim();
    if (!P) {
      pt(null), zt(!1);
      return;
    }
    zt(!0);
    const Z = ++St.current, Te = setTimeout(() => {
      we(P).then((Xe) => {
        St.current === Z && (pt(Xe), zt(!1));
      }).catch(() => {
        St.current === Z && (pt([]), zt(!1));
      });
    }, 400);
    return () => clearTimeout(Te);
  }, [we, ue, Re]);
  const Ht = je(() => {
    const P = st.filter((Z) => !Z.hidden).map((Z) => ({
      id: xe(Z),
      label: Z.label,
      group: Z.group,
      detail: Z.detail,
      icon: Z.icon,
      disabled: !!Z.disabled || !!(ce != null && ce.includes(xe(Z))),
      fields: Z.fields,
      keywords: Z.keywords,
      rowClassName: Z.rowClassName,
      rowStyle: Z.rowStyle
    }));
    return tt && P.unshift({
      id: et,
      label: ze ? ze(et) : `Add “${et}”…`,
      keywords: et,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), P;
  }, [st, xe, ce, tt, et, ze]), vt = te((P) => {
    const Z = P.join("\0");
    if (Z !== Qt.current) {
      if (or(P, t)) {
        Qt.current = Z;
        return;
      }
      if (Qt.current = Z, e(P), _e)
        for (const Te of ky(P, n, i))
          Gt.current.has(Te) || (Gt.current.add(Te), _e(Te));
    }
  }, [t, e, _e, n, i]), Zt = te((P, Z) => {
    !Z || !_e || !T || n.some((Te) => xe(Te) === P) || Gt.current.has(P) || (Gt.current.add(P), _e(P));
  }, [_e, T, n, xe]), Ye = te((P = !0, Z = !1) => {
    if (It.current || !z.current || (Ft.current = null, Z && s === "morph" && ($e.current = !0), z.current = !1, y || k)) return;
    if (qt.current) {
      qt.current = !1;
      return;
    }
    const Te = Ke.current, Xe = M ? Te.toUpperCase() : Te, Pe = new Set(j), at = Vt.current === Te && !!mt.current, Tt = o === "single" ? (() => {
      if (at && mt.current) {
        const bn = mt.current[0] ?? "";
        return bn ? !T && !Pe.has(bn) || !ct(bn) ? t : [bn] : T ? [] : t;
      }
      const ut = Xe.trim();
      if (!ut) return T ? [] : t;
      const _t = br(ut, n, i);
      return !T && !Pe.has(_t) || !ct(_t) ? t : [_t];
    })() : (() => {
      if (at && mt.current) {
        const ut = mt.current, _t = [...ut], bn = Xt.current.trim();
        if (bn) {
          const Yn = br(bn, n, i);
          Yn && _t.push(Yn);
        }
        const Sn = Array.from(new Set(_t.filter(Boolean)));
        let Bn = xn(Sn, j);
        if (!T) {
          const Yn = Bn.filter((Xi) => Pe.has(Xi));
          if (Yn.length === 0 && Xe.trim() !== "" && Sn.length > 0) return [...t];
          Bn = Yn;
        }
        return Ue(Bn, ut);
      }
      return Ue(
        xn(
          vy(Xe, n, i, t, T),
          j
        ),
        t
      );
    })();
    Vt.current = null, mt.current = null, Xt.current = "", Ve.current = Tt, Fe(Tt), Le(""), ke(!1), vt(Tt), P && !ee.current && (Se == null || Se());
  }, [y, k, o, n, i, j, T, t, vt, Se, s, Ue, ct, M]), er = te((P) => {
    It.current || (ke(P), P || Ye());
  }, [Ye]), ui = te(() => {
    if (It.current) return;
    Ft.current = null, s === "morph" && ue && ($e.current = !0), qt.current = !0, z.current = !1;
    const P = Qe(t);
    Ke.current = P, Ve.current = [...t], Fe([...t]), Ge(P), Vt.current = P, mt.current = [...t], Xt.current = "", Le(""), ke(!1), he == null || he();
  }, [t, Qe, he, s, ue]);
  fe(() => {
    var Xe;
    if (!ue) return;
    const P = ((Xe = Rt.current) == null ? void 0 : Xe.ownerDocument) ?? document, Z = P.defaultView;
    if (!Z) return;
    const Te = (Pe) => {
      var ut, _t;
      if (Pe.key !== "Escape" || It.current) return;
      const at = P.activeElement, Tt = Pe.target;
      (ut = at == null ? void 0 : at.closest) != null && ut.call(at, "[data-search-edit]") || (_t = Tt == null ? void 0 : Tt.closest) != null && _t.call(Tt, "[data-search-edit]") || (Pe.preventDefault(), Pe.stopImmediatePropagation(), ui());
    };
    return Z.addEventListener("keydown", Te, !0), () => Z.removeEventListener("keydown", Te, !0);
  }, [ue, ui]);
  const rn = te((P) => {
    Ft.current = null;
    const Z = xn(P, j), Te = Qe(Z);
    Ve.current = Z, Ke.current = Te, Vt.current = Te, mt.current = Z, Xt.current = "", Fe(Z), rt.current = !0, Ge(Te);
  }, [j, Qe]), Ji = te((P) => {
    if (It.current) return;
    Ft.current = null;
    const Z = P.id;
    s === "morph" && ($e.current = !0), z.current = !1;
    const Te = be(Z);
    Ve.current = [Z], Ke.current = Te, Vt.current = Te, mt.current = [Z], Xt.current = "", Fe([Z]), Ge(Te), Le(""), ke(!1), vt([Z]), ee.current || Se == null || Se();
  }, [be, vt, Se, s]), un = (P) => {
    var Z, Te, Xe, Pe, at, Tt;
    if (!It.current) {
      if (P.key === "Escape") {
        P.preventDefault(), ui();
        return;
      }
      if (P.key === "Tab") {
        if (me) {
          if (P.preventDefault(), o === "single" && ue) {
            ee.current = !0;
            const ut = (Z = ft.current) == null ? void 0 : Z.activateHighlighted();
            if (ee.current = !1, ut) {
              me(Ot.current ?? void 0);
              return;
            }
          }
          ue && Ye(!1, !0), me(Ot.current ?? void 0);
          return;
        }
        if (o === "single" && ue) {
          ee.current = !0;
          const ut = (Te = ft.current) == null ? void 0 : Te.activateHighlighted();
          if (ee.current = !1, ut) {
            Se == null || Se();
            return;
          }
        }
        ue && Ye(!1, !0), Se == null || Se();
        return;
      }
      if (Ee && P.key === "F2" && ue) {
        P.preventDefault(), P.stopPropagation(), (Xe = ft.current) == null || Xe.focusEditHighlighted();
        return;
      }
      if (Ee && P.key === "Enter" && P.altKey) {
        if (ln(P)) {
          P.preventDefault();
          return;
        }
        if (ue) {
          P.preventDefault(), P.stopPropagation(), (Pe = ft.current) == null || Pe.editHighlighted();
          return;
        }
      }
      if (P.key === "ArrowDown" || P.key === "ArrowUp") {
        if (P.preventDefault(), !ue) {
          _();
          return;
        }
        (at = ft.current) == null || at.moveHighlight(P.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (P.key === "Enter") {
        if (P.preventDefault(), P.stopPropagation(), ln(P) || ue && ((Tt = ft.current) != null && Tt.activateHighlighted())) return;
        Ye(!0, !0);
        return;
      }
    }
  }, di = (P) => {
    var Xe, Pe;
    if (It.current) return;
    Ft.current = null;
    const Z = P.target.value, Te = Ke.current;
    if (o === "multiple" && mt.current && Vt.current === Te) {
      const at = mt.current, Tt = Qe(at), ut = M ? Tt.toUpperCase() : Tt, _t = M ? Z.toUpperCase() : Z, bn = xy(_t, ut, at, (Sn) => br(Sn, n, i));
      if (bn.usable) {
        const Sn = Ue(bn.keys, at);
        Ke.current = Z, Ge(Z), Vt.current = Z, mt.current = Sn, Xt.current = bn.query, ue || (z.current = !0, qt.current = !1, ke(!0)), or(Sn, Ve.current) || (Ve.current = Sn, Fe(Sn), (Xe = ft.current) == null || Xe.setSelection(Sn));
        return;
      }
    }
    if (Vt.current = null, mt.current = null, Xt.current = "", Ke.current = Z, Ge(Z), o === "single" && Le(Z), ue || (z.current = !0, qt.current = !1, ke(!0)), o === "multiple") {
      const at = Ue(
        xn(by(M ? Z.toUpperCase() : Z, n, i), j),
        t
      );
      Ve.current = at, Fe(at), (Pe = ft.current) == null || Pe.setSelection(at);
    }
  }, Mn = (P) => {
    var Te, Xe;
    if (It.current) return;
    const Z = P == null ? void 0 : P.relatedTarget;
    if (!((Te = Z == null ? void 0 : Z.closest) != null && Te.call(Z, "[data-search-edit]") || (Xe = Z == null ? void 0 : Z.closest) != null && Xe.call(Z, "[data-search-edit-layer]")) && z.current) {
      if (qt.current) {
        qt.current = !1;
        return;
      }
      Ye();
    }
  }, fi = te((P) => {
    const Z = Ot.current ?? ot.current, Te = Z ? Mi(Z) : { next: [], prev: [] }, Xe = () => {
      var at;
      if (o === "single" && ue) {
        ee.current = !0;
        const Tt = (at = ft.current) == null ? void 0 : at.activateHighlighted();
        return ee.current = !1, !!Tt;
      }
      return !1;
    };
    if (me) {
      if (Xe()) {
        me(Z ?? void 0);
        return;
      }
      ue && Ye(!1, !0), me(Z ?? void 0);
      return;
    }
    if (Xe()) {
      Se == null || Se();
      const at = P ? Te.prev[0] : Te.next[0];
      at == null || at.focus();
      return;
    }
    ue && Ye(!1, !0), Se == null || Se();
    const Pe = P ? Te.prev[0] : Te.next[0];
    Pe == null || Pe.focus();
  }, [o, ue, me, Ye, Se]), Gi = te((P, Z) => {
    const Te = J.get(P.id);
    if (!Te)
      return /* @__PURE__ */ $(Nt, { children: [
        /* @__PURE__ */ p(Bo, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: P.label })
      ] });
    const Xe = !!g && (i === "label" ? se.has(Te.label.toLowerCase()) : g.has(xe(Te))), Pe = (h == null ? void 0 : h(Te)) ?? Te.badge ?? null;
    return /* @__PURE__ */ $(Nt, { children: [
      d ? /* @__PURE__ */ p(Nt, { children: d(Te, Z.checked) }) : /* @__PURE__ */ $(Nt, { children: [
        Te.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Te.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Te.label }),
        Pe && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Pe }),
        m == null ? void 0 : m(Te)
      ] }),
      Xe && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: x, "aria-label": x, children: /* @__PURE__ */ p(gd, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [J, g, se, i, xe, h, d, m, x]), hi = /* @__PURE__ */ p(
    Du,
    {
      ref: ft,
      mode: "inline",
      hideTrigger: !0,
      open: ue,
      onOpenChange: er,
      anchorRef: s === "morph" ? hn : pe ? wt : Rt,
      items: Ht,
      groups: r,
      query: Re,
      onSelect: Ji,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Be[0] !== void 0 ? br(Be[0], n, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Be,
        mode: "live",
        onDraftChange: rn,
        onToggle: Zt,
        onCommit: Sy,
        max: Ae,
        disabledIds: ce,
        indicator: We,
        groupToken: W
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Oe ?? "open") === "open",
      expandableGroups: r.length > 0 && Oe === "accordion",
      groupExpandMode: "single",
      renderItem: Gi,
      editRecord: Ee ? (P) => {
        const Z = J.get(P.id);
        return Z ? f(Z) : void 0;
      } : void 0,
      onEditPendingChange: Ze,
      onEditExitTab: fi,
      emptyTitle: nn ? "Searching…" : Me,
      emptyHint: nn ? "Fetching matching records." : de,
      theme: X,
      panelWidth: H,
      panelMinWidth: q,
      keepAllRows: U,
      maxMenuHeight: G,
      portalTarget: K
    }
  ), pn = s === "chip", Fn = s === "wrap", pi = !pn && !Fn && pe, Pr = !ue && !ht, qn = ue ? Je : ht, vn = {
    ref: kt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ue ? Je : pn ? t.join(", ") : ht,
    disabled: k,
    readOnly: w,
    placeholder: "",
    onFocus: _,
    onClick: _,
    onChange: di,
    onBlur: Mn,
    onKeyDown: un,
    autoComplete: "off",
    spellCheck: !1,
    ...Ee ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, tr = ne(5, 7, Y), mi = ne(9, 12, Y), nr = ne(12, 14, Y);
  if (s === "button") {
    const P = (Pe) => un(Pe), Z = ue ? Be : t, Te = yl(Z, n, i, a, l), Xe = !Te;
    return /* @__PURE__ */ $(
      "div",
      {
        ref: Rt,
        "data-picker-field": !0,
        className: `relative ${E}`,
        style: F,
        onMouseDown: (Pe) => Pe.stopPropagation(),
        onContextMenu: (Pe) => {
          Pe.preventDefault(), Pe.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...Z], items: n, display: Te, open: ue, toggle: _ }) }) : /* @__PURE__ */ $(
            jt,
            {
              ref: ot,
              variant: "outline",
              theme: X === "dark" ? "dark" : "light",
              disabled: k,
              onClick: y ? void 0 : () => ue ? Ye() : _(),
              onKeyDown: P,
              "data-search-trigger": !0,
              "data-state": ue ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ue && !jn,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && Z.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: Z.map((Pe) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: be(Pe)
                  },
                  Pe
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Xe ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Te || v }),
                /* @__PURE__ */ p(Pn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          hi
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      ma,
      {
        expanded: ue,
        collapsedWidth: ye,
        expandedWidth: I,
        rootRef: Rt,
        "data-picker-field": !0,
        className: E,
        style: F,
        trigger: u ? u({ values: [...t], items: n, display: ht, open: ue, toggle: _ }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              disabled: k,
              tabIndex: ue ? -1 : 0,
              onClick: _,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${tr}px ${mi}px`, fontSize: nr },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: ht || v }),
                /* @__PURE__ */ p(Pn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ $("div", { ref: hn, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...vn,
              tabIndex: ue ? 0 : -1,
              className: `${Xn("sm")} h-full w-full`
            }
          ),
          hi
        ] })
      }
    );
  const mr = pn ? ne(5, 7, Y) : 0, Vn = pn ? ne(9, 12, Y) : 0;
  return y ? /* @__PURE__ */ p(
    "div",
    {
      ref: Rt,
      "data-picker-field": !0,
      className: `relative ${pn ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Fn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${E}`,
      style: pn ? { padding: `${mr}px ${Vn}px`, fontSize: ne(12, 14, Y), ...F } : F,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: ht,
          className: pn ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ $(
    "div",
    {
      ref: Rt,
      "data-picker-field": !0,
      className: `relative ${pn ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Fn ? "flex min-h-[1lh] w-full" : pi ? "w-max max-w-[400px]" : "h-[1lh] w-full"} ${E}`,
      style: pn ? { padding: `${mr}px ${Vn}px`, fontSize: nr, ...F } : pi ? { minWidth: "100%", ...F } : F,
      onMouseDown: (P) => P.stopPropagation(),
      onContextMenu: (P) => {
        P.preventDefault(), P.stopPropagation();
      },
      onAuxClick: _,
      children: [
        pn && u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...t], items: n, display: ht, open: ue, toggle: _ }) }) : Fn ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ $("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ p("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${qn || v}​` }),
            /* @__PURE__ */ p(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: qn || v
              }
            ),
            /* @__PURE__ */ p(
              "textarea",
              {
                ...vn,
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
        ) : pi ? /* @__PURE__ */ p(
          "input",
          {
            ...vn,
            placeholder: v,
            className: "block max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", minWidth: "100%", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ $(Nt, { children: [
          a === "chips" && !ue ? /* @__PURE__ */ $("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            t.map((P) => /* @__PURE__ */ p(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: be(P)
              },
              P
            )),
            t.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
          ] }) : /* @__PURE__ */ p(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${pn ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: qn || v
            }
          ),
          /* @__PURE__ */ p(
            "input",
            {
              ...vn,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: pn ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Vn, paddingRight: Vn + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        pn && /* @__PURE__ */ p(Pn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        hi
      ]
    }
  );
}
const gn = "all", oi = "All columns", ga = 1, Cy = "glide-column-view:v1";
function ya(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const r of t) {
    if (!r || typeof r.key != "string") continue;
    const i = r.key.trim();
    !i || e.has(i) || (e.add(i), n.push({
      ...r,
      key: i,
      label: r.label && r.label.trim() ? r.label : i
    }));
  }
  return n;
}
function si(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return;
  const e = {};
  let n = !1;
  for (const [r, i] of Object.entries(t)) {
    if (!r || typeof i != "number" || !Number.isFinite(i)) continue;
    const o = Math.max(40, Math.round(i));
    e[r] = o, n = !0;
  }
  return n ? e : void 0;
}
function Oo(t) {
  return {
    mode: t.mode,
    order: [...t.order],
    visible: t.visible ? [...t.visible] : null,
    frozen: [...t.frozen],
    ...t.widths ? { widths: { ...t.widths } } : {}
  };
}
function vl(t) {
  const e = ya(t);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function In(t, e, n) {
  const r = ya(t), i = new Map(r.map((T) => [T.key, T])), o = r.map((T) => T.key), s = new Set(o), a = r.filter((T) => T.locked).map((T) => T.key), l = new Set(a), c = new Set(r.filter((T) => T.identity && !T.locked).map((T) => T.key)), u = e ?? (n == null ? void 0 : n.defaultLayout) ?? vl(r), d = (T, A, E, F, H) => {
    const q = o.filter((pe) => !l.has(pe)), V = q.filter((pe) => F.includes(pe) && c.has(pe)), U = q.filter((pe) => !V.includes(pe)), G = [...a, ...V, ...U], K = [...G];
    return bl(
      r,
      i,
      a,
      c,
      K,
      G,
      V,
      { mode: T, order: [], visible: null, frozen: V, ...H ? { widths: H } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const T = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((E) => typeof E == "string") : [], A = si(u == null ? void 0 : u.widths);
    return d("all", [], null, T, A);
  }
  const f = Array.isArray(u.order) ? u.order.filter((T) => typeof T == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((T) => typeof T == "string") : [], m = Array.isArray(u.frozen) ? u.frozen.filter((T) => typeof T == "string") : [], g = si(u.widths), x = /* @__PURE__ */ new Set([...f, ...h]), v = [], y = /* @__PURE__ */ new Set();
  for (const T of f)
    s.has(T) && !y.has(T) && (v.push(T), y.add(T));
  for (const T of h)
    s.has(T) && !y.has(T) && (v.push(T), y.add(T));
  for (const T of o)
    y.has(T) || (v.push(T), y.add(T), x.has(T) || x.add(T));
  const w = /* @__PURE__ */ new Set();
  for (const T of h) s.has(T) && w.add(T);
  for (const T of a) w.add(T);
  if (w.size === 0)
    return In(r, vl(r));
  const k = /* @__PURE__ */ new Set();
  for (const T of m)
    c.has(T) && w.has(T) && k.add(T);
  const S = Ny(v, a, w, k, c), C = S.filter((T) => w.has(T)), D = S.filter((T) => k.has(T) && w.has(T) && !l.has(T)), M = S;
  return bl(
    r,
    i,
    a,
    c,
    C,
    M,
    D,
    {
      mode: "custom",
      order: M,
      visible: C,
      frozen: D,
      ...g ? { widths: g } : {}
    }
  );
}
function Ny(t, e, n, r, i) {
  const o = e.filter((d) => n.has(d)), s = new Set(o), a = t.filter((d) => r.has(d) && i.has(d) && n.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    i.has(d) && n.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...o, ...a]), u = t.filter((d) => !c.has(d));
  return [...o, ...a, ...u];
}
function bl(t, e, n, r, i, o, s, a) {
  const l = new Set(i), c = new Set(s), u = new Set(n), d = o.map((v, y) => {
    const w = e.get(v);
    return w ? {
      spec: w,
      visible: l.has(v),
      frozen: c.has(v) && !u.has(v),
      orderIndex: y
    } : null;
  }).filter((v) => v != null), f = d.filter((v) => v.visible), h = d.filter((v) => !v.visible), m = n.filter((v) => l.has(v)), g = s.filter((v) => l.has(v)), x = [...m, ...g];
  return {
    specs: t,
    ordered: d,
    visible: f,
    visibleKeys: f.map((v) => v.spec.key),
    hidden: h,
    hiddenKeys: h.map((v) => v.spec.key),
    hiddenCount: h.length,
    lockedKeys: m,
    frozenKeys: g,
    pinnedKeys: x,
    pinnedCount: x.length,
    layout: a
  };
}
function _b(t, e) {
  const n = si(e);
  return {
    mode: "custom",
    order: t.layout.mode === "custom" && t.layout.order.length > 0 ? [...t.layout.order] : t.ordered.map((r) => r.spec.key),
    visible: [...t.visibleKeys],
    frozen: [...t.frozenKeys],
    ...n ? { widths: n } : {}
  };
}
function Vi(t, e, n, r, i) {
  return In(t, {
    mode: "custom",
    order: e,
    visible: n,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function Yi(t) {
  return t.layout.mode === "custom" && t.layout.order.length > 0 ? [...t.layout.order] : t.ordered.map((e) => e.spec.key);
}
function Wb(t, e, n, r) {
  const i = In(e, t), o = i.ordered.find((u) => u.spec.key === n);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return t ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return t ?? i.layout;
  const a = new Set(i.visibleKeys);
  s ? a.add(n) : a.delete(n);
  const l = Yi(i), c = l.filter((u) => a.has(u));
  return Vi(e, l, c, i.frozenKeys, t == null ? void 0 : t.widths);
}
function jb(t, e, n) {
  const r = In(e, t), i = new Set(n), o = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && i.has(c.spec.key) && (o.add(c.spec.key), s = !0);
  if (!s) return t ?? r.layout;
  const a = Yi(r), l = a.filter((c) => o.has(c));
  return Vi(e, a, l, r.frozenKeys, t == null ? void 0 : t.widths);
}
function My(t, e) {
  const n = In(e, t);
  return In(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...n.frozenKeys],
    ...t != null && t.widths ? { widths: t.widths } : {}
  }).layout;
}
function Ty(t) {
  const e = new Set(t.lockedKeys), n = new Set(t.frozenKeys), r = [], i = [], o = [];
  for (const a of t.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : n.has(l) ? i.push(a) : o.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function Li(t, e) {
  return t.ordered.find((r) => r.spec.key === e) ? t.lockedKeys.includes(e) ? "locked" : t.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function ai(t, e) {
  const n = Li(t, e);
  if (!n) return [];
  if (n === "locked") return [...t.lockedKeys];
  const r = new Set(t.lockedKeys), i = new Set(t.frozenKeys), o = Yi(t);
  return n === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function Ey(t, e, n) {
  if (!e || !n || e === n) return -1;
  const r = Li(t, e), i = Li(t, n);
  if (!r || r !== i || r === "locked") return -1;
  const o = ai(t, e), s = o.indexOf(e), a = o.indexOf(n);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function Ay(t, e, n) {
  const r = ai(t, e), i = r.indexOf(e);
  return i < 0 || n < 0 || n >= r.length || i === n ? 0 : n > i ? 1 : -1;
}
function Ry(t, e, n, r) {
  const i = In(e, t);
  if (!n || !r || n === r) return t ?? i.layout;
  const o = Li(i, n), s = Li(i, r);
  if (!o || o !== s || o === "locked") return t ?? i.layout;
  const a = ai(i, n), l = a.indexOf(n), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return t ?? i.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, n);
  const d = new Set(i.lockedKeys), f = new Set(i.frozenKeys);
  let h = 0;
  const m = Yi(i).map((v) => (o === "frozen" ? f.has(v) : !d.has(v) && !f.has(v)) ? u[h++] : v), g = new Set(i.visibleKeys), x = m.filter((v) => g.has(v));
  return Vi(e, m, x, i.frozenKeys, t == null ? void 0 : t.widths);
}
function qb(t, e, n, r) {
  const i = In(e, t), o = i.ordered.find((c) => c.spec.key === n);
  if (!o || o.spec.locked) return t ?? i.layout;
  const s = ai(i, n), a = s.indexOf(n), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? t ?? i.layout : Ry(t, e, n, s[l]);
}
function Vb(t, e, n, r) {
  const i = In(e, t), o = i.ordered.find((l) => l.spec.key === n);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return t ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(n) : s.delete(n);
  const a = Yi(i);
  return Vi(e, a, i.visibleKeys, [...s], t == null ? void 0 : t.widths);
}
function Yb(t, e) {
  const n = In(e, t), r = ya(e).map((s) => s.key), i = new Set(n.visibleKeys), o = r.filter((s) => i.has(s));
  return Vi(e, r, o, n.frozenKeys, t == null ? void 0 : t.widths);
}
function Iy() {
  return {
    id: gn,
    name: oi,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function $y(t) {
  return [Iy(), ...t.presets.map((e) => ({ ...e, layout: Oo(e.layout) }))];
}
function Dy(t) {
  return $y({ presets: [...t] });
}
let xl = 0;
function Ly(t) {
  const e = new Set(t.presets.map((r) => r.id));
  let n;
  do
    xl += 1, n = `preset-${Date.now().toString(36)}-${xl.toString(36)}`;
  while (e.has(n));
  return n;
}
function Py(t, e, n = {}) {
  const r = t.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === oi.toLowerCase())
    return `“${oi}” is reserved for the built-in view.`;
  if (!n.allowExistingUpdate) {
    const o = e.find((s) => s.id !== n.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function Ub(t, e, n, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === oi.toLowerCase())
    return { store: t, preset: null };
  const o = i.toLowerCase(), s = t.presets.find((u) => u.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== gn && !t.presets.some((u) => u.id === r) ? r : Ly(t)),
    name: i,
    layout: Oo(n)
  }, c = s ? t.presets.map((u) => u.id === s.id ? l : u) : [...t.presets, l];
  return { store: { ...t, presets: c }, preset: l };
}
function Jb(t, e, n) {
  const r = n.trim();
  if (!r || e === gn || r.toLowerCase() === oi.toLowerCase()) return t;
  const i = t.presets.find((s) => s.id === e);
  if (!i) return t;
  const o = r.toLowerCase();
  return t.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? t : { ...t, presets: t.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Gb(t, e) {
  return e === gn || !t.presets.some((n) => n.id === e) ? t : {
    ...t,
    presets: t.presets.filter((n) => n.id !== e),
    activePresetId: t.activePresetId === e ? null : t.activePresetId
  };
}
function Xb(t, e, n) {
  if (e === gn) {
    const o = My(t.layout, n);
    return { ...t, layout: wl(o), activePresetId: gn };
  }
  const r = t.presets.find((o) => o.id === e);
  if (!r) return t;
  const i = In(n, r.layout).layout;
  return { ...t, layout: wl(i), activePresetId: e };
}
function wl(t) {
  const { widths: e, ...n } = t;
  return n;
}
function zy(t) {
  if (!t || t.builtin) return;
  const e = si(t.layout.widths);
  return e ? { ...e } : void 0;
}
function Oy(t, e) {
  if (!t && !e) return !0;
  if (!t || !e) return !1;
  const n = Object.keys(t), r = Object.keys(e);
  if (n.length !== r.length) return !1;
  for (const i of n) if (t[i] !== e[i]) return !1;
  return !0;
}
function kl(t) {
  return JSON.stringify({
    mode: t.mode,
    order: t.mode === "all" ? [] : t.order,
    visible: t.mode === "all" ? null : t.visible,
    frozen: t.frozen
  });
}
function Qb(t, e, n, r) {
  const i = t.layout;
  if (i.mode === "all") return gn;
  const o = kl(i), s = si(r);
  for (const a of e) {
    if (a.builtin || a.id === gn) continue;
    const l = In(n, a.layout).layout;
    if (l.mode === "custom" && kl(l) === o && Oy(zy(a), s))
      return a.id;
  }
  return null;
}
function Fy(t, e) {
  const n = e.trim().toLowerCase();
  return n ? t.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(n)) : [...t];
}
function Zb(t) {
  var r;
  const e = [], n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = n.get(o);
    s || (s = { group: o, columns: [] }, n.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const $s = () => ({
  version: ga,
  layout: null,
  activePresetId: null,
  presets: []
});
function ex() {
  return $s();
}
function Sl(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t, n = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!n) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], i = n === "all" ? [] : r(e.order), o = n === "all" ? null : r(e.visible), s = r(e.frozen), a = si(e.widths);
  return n === "custom" && !Array.isArray(e.visible) ? null : {
    mode: n,
    order: i,
    visible: o,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function tx(t) {
  let e = t;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch {
      return $s();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return $s();
  const n = e, r = Sl(n.layout), i = [], o = /* @__PURE__ */ new Set([gn]);
  if (Array.isArray(n.presets))
    for (const l of n.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || o.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === oi.toLowerCase()) continue;
      const u = Sl(c.layout);
      u && (o.add(c.id), i.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = n.activePresetId, a = typeof s == "string" && (s === gn || i.some((l) => l.id === s)) ? s : null;
  return { version: ga, layout: r, activePresetId: a, presets: i };
}
function nx(t) {
  const e = {
    version: ga,
    layout: t.layout ? Oo(t.layout) : null,
    activePresetId: t.activePresetId ?? null,
    presets: t.presets.map((n) => ({ id: n.id, name: n.name, layout: Oo(n.layout) }))
  };
  return JSON.stringify(e);
}
function rx(t) {
  var o, s;
  const e = (a) => encodeURIComponent(a || ""), n = e(((o = t.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = t.projectId) == null ? void 0 : s.trim()) || "none"), i = e(t.gridKey.trim());
  return `${Cy}:${n}:${r}:${i}`;
}
function ix(t, e, n) {
  if (!t || e.length === 0 || n.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(t[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(t[1]))), o = Math.min(r, i), s = Math.max(r, i), a = new Set(e.slice(o, s + 1)), l = [];
  if (n.forEach((d, f) => {
    a.has(d) && l.push(f);
  }), l.length === 0) return;
  const c = l[0], u = l[l.length - 1];
  if (u - c + 1 === l.length) {
    for (let d = c; d <= u; d++)
      if (!a.has(n[d])) return;
    return [c, u];
  }
}
function ox(t) {
  return (t == null ? void 0 : t.selectable) !== !1;
}
function sx(t, e) {
  return { ...t, selectable: e };
}
function By({
  model: t,
  query: e,
  onQueryChange: n
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = t, s = N(null), a = je(() => new Set(r.lockedKeys), [r.lockedKeys]), l = je(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = je(() => Ty(r), [r]), f = je(() => {
    if (!e.trim()) return d;
    const T = new Set(
      Fy(r.ordered.map((A) => A.spec), e).map((A) => A.key)
    );
    return d.map((A) => ({ ...A, columns: A.columns.filter((E) => T.has(E.spec.key)) })).filter((A) => A.columns.length > 0);
  }, [d, r.ordered, e]), h = te((M, T) => {
    if (a.has(M)) return !1;
    const A = ai(r, M), E = A.indexOf(M), F = E + T;
    return E >= 0 && F >= 0 && F < A.length;
  }, [a, r]), m = N(/* @__PURE__ */ new Map()), g = N(/* @__PURE__ */ new Map()), x = te((M) => m.current.get(M) ?? null, []), [v, y] = oe(null), w = te((M, T) => {
    if (o) {
      o(M, T);
      return;
    }
    const A = Ey(r, M, T);
    A < 0 || y({ key: M, targetIndex: A, lastLayout: null, lastIndex: null });
  }, [o, r]);
  fe(() => {
    if (!v || v.lastLayout === r.layout) return;
    const T = ai(r, v.key).indexOf(v.key);
    if (T < 0) {
      y(null);
      return;
    }
    if (v.lastIndex !== null && T === v.lastIndex) {
      y(null);
      return;
    }
    const A = Ay(r, v.key, v.targetIndex);
    if (A === 0) {
      y(null);
      return;
    }
    y({ ...v, lastLayout: r.layout, lastIndex: T }), i(v.key, A);
  }, [v, r, i]);
  const [k, S] = oe(null);
  fe(() => {
    if (!k) return;
    const M = g.current.get(k);
    if (!M) {
      S(null);
      return;
    }
    M.focus({ preventScroll: !0 }), S(null);
  }, [k, r.visibleKeys]);
  const C = je(() => f.flatMap(
    (M) => M.columns.map((T) => ({
      key: T.spec.key,
      zone: M.zone,
      draggable: !a.has(T.spec.key)
    }))
  ), [f, a]), D = ay({
    rows: C,
    rowElement: x,
    onReorder: w
  });
  return /* @__PURE__ */ $("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ $("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(Ni, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ p(
          "input",
          {
            ref: s,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (M) => n(M.target.value),
            placeholder: "Search columns, groups…",
            "aria-label": "Search columns",
            className: `w-full pl-8 pr-8 ${Xn("sm")}`,
            "data-glide-column-search": !0
          }
        ),
        e && /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            "aria-label": "Clear column search",
            title: "Clear search",
            onClick: () => {
              var M;
              n(""), (M = s.current) == null || M.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ p($r, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          jt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          jt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.resetOrder(),
            icon: /* @__PURE__ */ p(ei, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        t.canResetWidths && /* @__PURE__ */ p(
          jt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.resetWidths(),
            icon: /* @__PURE__ */ p(ei, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset widths"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ p(
      "div",
      {
        className: "max-h-[min(46vh,440px)] overflow-y-auto rounded-[var(--ui-radius-input)] border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]",
        "data-glide-column-list": !0,
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((M) => /* @__PURE__ */ $(At.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": M.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: M.label
            }
          ),
          M.columns.map((T) => {
            const A = T.spec.key, E = T.spec.label, F = T.visible, H = a.has(A), q = l.has(A), V = F && c <= 1, U = D.draggingKey === A;
            return /* @__PURE__ */ $(
              "div",
              {
                ref: (G) => {
                  G ? m.current.set(A, G) : m.current.delete(A);
                },
                "data-glide-order-row": A,
                "data-glide-column-row": A,
                "data-column-zone": M.zone,
                "data-column-visible": F ? "true" : "false",
                "data-dragging": U ? "true" : void 0,
                "data-drop-target": D.draggingKey && D.overKey === A ? "true" : void 0,
                style: D.rowStyle(A),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${U ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : F ? "" : "opacity-60"}`,
                children: [
                  H ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    iy,
                    {
                      ref: (G) => {
                        G ? g.current.set(A, G) : g.current.delete(A);
                      },
                      label: E,
                      ...D.gripProps(A),
                      onKeyDown: (G) => {
                        if (G.key !== "ArrowUp" && G.key !== "ArrowDown") return;
                        G.preventDefault(), G.stopPropagation();
                        const K = G.key === "ArrowUp" ? -1 : 1;
                        h(A, K) && (i(A, K), S(A));
                      }
                    }
                  ),
                  H ? /* @__PURE__ */ $("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: E, children: E }),
                    T.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: T.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    nc,
                    {
                      variant: "plain",
                      checked: F,
                      disabled: V,
                      onChange: (G) => t.toggleColumn(A, G),
                      label: /* @__PURE__ */ $("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${F ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: E, children: E }),
                        T.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: T.spec.group }),
                        !F && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  H ? /* @__PURE__ */ $("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(yd, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : T.spec.identity && /* @__PURE__ */ p(
                    jt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: q,
                      disabled: !F,
                      onClick: () => t.setFrozen(A, !q),
                      "aria-label": q ? `Unfreeze ${E}` : `Freeze ${E}`,
                      title: q ? `Unfreeze ${E}` : `Freeze ${E}`,
                      children: q ? /* @__PURE__ */ p(vd, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(bd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              A
            );
          })
        ] }, M.zone))
      }
    )
  ] });
}
function Pu(t) {
  const e = Dy(t.presets), n = t.resolved.layout;
  let r = t.activePresetId ?? null;
  r === gn && n.mode !== "all" && (r = null), r === null && n.mode === "all" && (r = gn);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Ky(t, e, n) {
  const r = t.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== gn ? `“${o.name}” is reserved for the built-in view.` : Py(r, e, { excludeId: n });
}
function Hy({ open: t, onClose: e, model: n, theme: r }) {
  const i = cn(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = n, [d, f] = oe(""), [h, m] = oe(!1), g = N(null), x = N(0), v = je(
    () => Pu(n),
    [n.resolved, n.presets, n.activePresetId]
  ), y = a.hiddenCount, w = a.visibleKeys.length, k = je(
    () => v.presets.map((F) => ({
      id: F.id,
      name: F.name,
      builtin: !!F.builtin
    })),
    [v.presets]
  );
  fe(() => {
    t && (f(""), m(!1), g.current = null);
  }, [t]);
  const S = te((F) => {
    m(F), F || (g.current = null);
  }, []), C = te((F) => {
    n.applyPreset(F);
  }, [n]), D = te(() => {
    x.current += 1;
    const F = `draft-view-${Date.now().toString(36)}-${x.current}`;
    return g.current = F, F;
  }, []), M = te((F, H) => {
    const q = v.presets.find((G) => G.id === F);
    if (q && (q.builtin || q.id === gn))
      return "Built-in views cannot be renamed.";
    const V = F === g.current && !q, U = Ky(H, v.presets, V ? null : F);
    if (U) return U;
    V ? (g.current = null, n.savePreset(H.trim())) : n.renamePreset(F, H.trim());
  }, [v.presets, n]), T = te((F) => {
    const H = v.presets.find((q) => q.id === F);
    !H || H.builtin || F === gn || n.deletePreset(F);
  }, [v.presets, n]), A = /* @__PURE__ */ $(bs, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": y,
        children: y > 0 ? `${y} hidden · ${w} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(ar, { variant: "hero", onClick: e, children: "Done" })
  ] }), E = /* @__PURE__ */ $(
    jt,
    {
      variant: "subtle",
      size: "minimal",
      theme: o,
      "data-glide-current-view-trigger": !0,
      "data-glide-current-view": v.activeId ?? "custom",
      "aria-label": `Current view: ${v.label}`,
      title: "Column views",
      children: [
        /* @__PURE__ */ p("span", { className: "max-w-[220px] truncate", children: v.label }),
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ p(
    Eo,
    {
      open: t,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(Il, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: A,
      children: /* @__PURE__ */ $("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            th,
            {
              open: h,
              onClose: S,
              items: k,
              activeId: v.activeId ?? "",
              onSelect: C,
              onRename: M,
              onDelete: T,
              onCreate: D,
              closeOnSelect: !0,
              theme: o,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: E
            }
          )
        ] }),
        /* @__PURE__ */ p(
          By,
          {
            model: n,
            query: d,
            onQueryChange: f
          }
        )
      ] })
    }
  );
}
function Cl() {
  const t = Wi(Xs());
  return /* @__PURE__ */ p(yt.Separator, { className: t.separator });
}
function ax({
  model: t,
  extraItems: e,
  reveal: n = !1,
  compact: r = !1,
  theme: i,
  align: o = "left",
  presenceAnchor: s,
  className: a = "",
  label: l = "View columns",
  testId: c
}) {
  const u = cn(), d = i ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = oe(!1), [g, x] = oe(!1), v = N(null), { resolved: y, canResetWidths: w } = t, k = y.hiddenCount, S = je(
    () => Pu(t),
    [t.resolved, t.presets, t.activePresetId]
  ), C = S.presets, D = S.activeId, M = k > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, T = k > 0 ? `${l} — ${k} hidden` : l, A = te(() => {
    m(!1), x(!0);
  }, []), E = te(() => {
    var q;
    const H = (q = v.current) == null ? void 0 : q.querySelector('button, [role="button"]');
    H == null || H.focus(), A();
  }, [A]), F = n ? /* @__PURE__ */ $(
    jt,
    {
      theme: f,
      variant: "subtle",
      title: T,
      "aria-label": T,
      icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        M,
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ $(
    jt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: T,
      "aria-label": T,
      icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        M,
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ $("span", { ref: v, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ $(
      qi,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: o,
        trigger: F,
        children: [
          /* @__PURE__ */ p(
            jr,
            {
              onClick: E,
              icon: /* @__PURE__ */ p(Il, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ $("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ p(
            jr,
            {
              onClick: () => {
                t.showAll(), m(!1);
              },
              disabled: k === 0 && y.layout.mode === "all",
              icon: /* @__PURE__ */ p(yo, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            jr,
            {
              onClick: () => {
                t.resetOrder(), w && t.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(ei, { className: "w-3.5 h-3.5 shrink-0" }),
              children: w ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(Cl, {}),
          /* @__PURE__ */ p(fc, { id: "glide-column-views", label: "Column views", width: "w-64", children: C.map((H) => {
            const q = D === H.id;
            return /* @__PURE__ */ p(
              jr,
              {
                selected: q,
                onClick: () => {
                  t.applyPreset(H.id), m(!1);
                },
                trailing: q ? /* @__PURE__ */ p(hr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: H.name
              },
              H.id
            );
          }) }),
          e ? /* @__PURE__ */ $(Nt, { children: [
            /* @__PURE__ */ p(Cl, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      Hy,
      {
        open: g,
        onClose: () => x(!1),
        model: t,
        theme: f
      }
    )
  ] });
}
function Pi(t) {
  return `${t.rowKey}\0${t.colKey}`;
}
function Ds(t) {
  const e = /* @__PURE__ */ new Map(), n = [...t.rowKeys], r = t.columns.map((a) => ({ ...a })), i = t.locked, o = new Set(n), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: t.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(a, l) {
      const c = Pi({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = o.has(a) && s.has(l) ? t.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function Hr(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = Pi(n);
    e.has(r) && e.delete(r), e.set(r, n);
  }
  return [...e.values()];
}
function zu(t, e) {
  const n = (c, u, d) => ({
    rowKey: c.rowKey,
    colKey: c.colKey,
    rawValue: u,
    provenance: d
  });
  if (t.kind === "edit")
    return [n(t, t.rawValue, "edit")];
  if (t.kind === "clear")
    return Hr(t.cells.map((c) => n(c, "", "clear")));
  if (t.kind === "cut")
    return Hr(t.cells.map((c) => n(c, "", "cut")));
  if (t.kind === "fill")
    return Hr(t.cells.map((c) => n(c, t.rawValue, "fill")));
  if (t.kind === "relative")
    return Hr(t.entries.map((c) => n(c, c.rawValue, "relative")));
  if (t.values.length === 0) return [];
  const r = e.rowKeys.indexOf(t.start.rowKey), i = e.columns.findIndex((c) => c.key === t.start.colKey);
  if (r < 0 || i < 0) return [];
  const o = Math.max(...t.values.map((c) => c.length)), s = t.rows !== void 0 ? Math.max(0, Math.trunc(t.rows)) : t.values.length, a = t.cols !== void 0 ? Math.max(0, Math.trunc(t.cols)) : o;
  if (s === 0 || a === 0) return [];
  const l = [];
  for (let c = 0; c < s; c++) {
    const u = r + c;
    if (u >= e.rowKeys.length) continue;
    const d = t.values[c % t.values.length] ?? [], f = d.length || 1;
    for (let h = 0; h < a; h++) {
      const m = i + h, g = e.columns[m];
      g && l.push({
        rowKey: e.rowKeys[u],
        colKey: g.key,
        rawValue: d[h % f] ?? "",
        provenance: "paste"
      });
    }
  }
  return Hr(l);
}
function _y(t) {
  const e = t.drafts.map((s) => s.target), n = e.filter((s) => s.status === "valid"), r = e.filter((s) => s.status === "invalid"), i = e.filter((s) => s.status === "protected"), o = t.batchError === null && r.length === 0 && n.length > 0;
  return {
    kind: t.kind,
    revision: t.revision,
    targets: e,
    validTargets: n,
    invalidTargets: r,
    protectedTargets: i,
    diagnostics: t.diagnostics,
    batchError: t.batchError,
    ok: o
  };
}
function Ou(t, e, n, r, i = (o) => e.readValue(o.rowKey, o.colKey)) {
  const o = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = Hr(t);
  for (const f of l) {
    const h = Pi(f), m = i(f), g = s.get(f.colKey), x = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      key: h,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: m,
      status: "valid"
    };
    if (!o.has(f.rowKey) || !g) {
      const w = "Cell is no longer present.";
      a.drafts.push({
        target: { ...x, status: "invalid", code: "missing-target", message: w }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: "missing-target", message: w, rawValue: f.rawValue });
      continue;
    }
    if (e.locked) {
      a.drafts.push({
        target: { ...x, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (g.editable === !1) {
      a.drafts.push({
        target: { ...x, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (n.canEdit) {
      let w;
      try {
        w = n.canEdit(f, e);
      } catch {
        w = !1;
      }
      if (!(typeof w == "boolean" ? w : w.allowed)) {
        const S = typeof w == "boolean" ? "protected" : w.code ?? "protected", C = typeof w == "boolean" ? "This cell is protected." : w.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...x, status: "protected", code: S, message: C } });
        continue;
      }
    }
    const v = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: m,
      snapshot: e
    }, y = n.parse ? n.parse(f.rawValue, v) : { ok: !0, value: f.rawValue };
    if (!y.ok) {
      const w = y.code ?? "invalid-value";
      a.drafts.push({
        target: { ...x, status: "invalid", code: w, message: y.error }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: w, message: y.error, rawValue: f.rawValue });
      continue;
    }
    a.drafts.push({
      target: { ...x, status: "valid", value: y.value },
      parsedEntry: { ...v, value: y.value }
    });
  }
  const c = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  if (n.validateBatch && c.length > 0) {
    let f;
    try {
      f = n.validateBatch(c, { snapshot: e, kind: r });
    } catch (h) {
      f = { ok: !1, message: h instanceof Error ? h.message : String(h) };
    }
    if (f && !f.ok) {
      const h = f.issues ?? [];
      let m = !1;
      for (const g of h) {
        const x = g.rowKey ?? null, v = g.colKey ?? null, y = x !== null && v !== null ? a.drafts.find((w) => w.parsedEntry && w.target.rowKey === x && w.target.colKey === v) : void 0;
        if (y && y.parsedEntry) {
          m = !0;
          const w = g.code ?? "rejected";
          y.target.status = "invalid", y.target.code = w, y.target.message = g.message, y.parsedEntry = void 0, a.diagnostics.push({
            rowKey: y.target.rowKey,
            colKey: y.target.colKey,
            code: w,
            message: g.message,
            rawValue: y.target.rawValue
          });
        } else
          a.batchError = f.message ?? g.message;
      }
      !m && !f.message && h.length === 0 ? a.batchError = "Edit operation rejected." : !m && f.message && (a.batchError = f.message);
    }
  }
  const u = _y(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return n.preview && d.length > 0 && u.batchError === null && (u.preview = n.preview(u, d)), u;
}
function Wy(t, e, n = {}) {
  const r = Ds(e), i = zu(t, r);
  return Ou(i, r, n, t.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function Fu(t) {
  return {
    revision: t.revision,
    kind: t.kind,
    protectedSkipped: t.protectedTargets.length,
    entries: t.validTargets.map((e) => ({
      rowKey: e.rowKey,
      colKey: e.colKey,
      rawValue: e.rawValue,
      value: e.value,
      baseline: e.baseline,
      provenance: e.provenance
    }))
  };
}
function lx(t, e, n) {
  var i;
  const r = Wy(t, e, n);
  return r.ok ? (n.commit(Fu(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function hs(t, e) {
  return {
    kind: e,
    revision: t,
    targets: [],
    validTargets: [],
    invalidTargets: [],
    protectedTargets: [],
    diagnostics: [],
    batchError: null,
    ok: !1
  };
}
function jy(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function cx(t, e) {
  let n = Ds(t);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? hs(n.revision, o ?? "edit") : Ou(
    [...r.values()],
    n,
    e,
    o ?? "edit",
    (x) => n.readValue(x.rowKey, x.colKey)
  ), u = (x) => {
    const v = [];
    for (const y of x.targets)
      y.status !== "protected" && v.push(y.key);
    return v;
  }, d = (x) => {
    var y;
    const v = u(x);
    return jy(v, s) ? s : (s = v, (y = e.onDirtyChange) == null || y.call(e, [...v]), v);
  }, f = () => {
    for (const x of [...i]) x();
  }, h = (x) => {
    l = { ...l, ...x };
  }, m = (x = l.status, v = l.conflict) => {
    const y = c(), w = d(y);
    return h({ plan: y, status: x, conflict: v, revision: n.revision, dirtyKeys: [...w] }), f(), y;
  };
  l = {
    status: "editing",
    revision: n.revision,
    plan: hs(n.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const g = (x) => ({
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
      const v = zu(x, n);
      for (const y of v) {
        const w = Pi(y);
        r.has(w) && r.delete(w), r.set(w, y);
      }
      return o = o === null || o === x.kind ? x.kind : "mixed", m();
    },
    remove(x) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Pi(x)) ? !1 : (m(), !0);
    },
    refresh(x) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (n = Ds(x), m("editing", null));
    },
    confirm(x) {
      var H, q;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const v = l.plan;
      if (v.invalidTargets.length > 0 || v.batchError !== null) return g("invalid");
      if (v.validTargets.length === 0) return g("empty");
      const y = v.validTargets.map((V) => ({ rowKey: V.rowKey, colKey: V.colKey })), w = (V, U, G = y, K) => ({
        kind: V,
        message: U,
        targets: G,
        expectedRevision: n.revision,
        ...K !== void 0 ? { actualRevision: K } : {}
      });
      let k, S = !1;
      try {
        k = x ?? ((H = e.getSnapshot) == null ? void 0 : H.call(e));
      } catch {
        S = !0;
      }
      if (!k) {
        const V = w(
          "unavailable",
          S ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), U = l.status === "stale" && l.conflict ? l.conflict : V;
        return l = { ...l, status: "stale", conflict: U }, f(), { ok: !1, reason: "conflict", conflict: U, plan: v };
      }
      const C = new Set(k.rowKeys), D = new Map(k.columns.map((V) => [V.key, V]));
      if (k.locked) {
        const V = w("locked", "This version is locked.", y, k.revision);
        return l = { ...l, status: "stale", conflict: V }, f(), { ok: !1, reason: "conflict", conflict: V, plan: v };
      }
      const M = [], T = [], A = [];
      for (const V of v.validTargets) {
        const U = { rowKey: V.rowKey, colKey: V.colKey }, G = D.get(V.colKey);
        if (!C.has(V.rowKey) || !G) {
          M.push(U);
          continue;
        }
        if (G.editable === !1) {
          T.push(U);
          continue;
        }
        if (e.canEdit) {
          let pe;
          try {
            pe = e.canEdit(U, k);
          } catch {
            pe = !1;
          }
          if (!(typeof pe == "boolean" ? pe : pe.allowed)) {
            T.push(U);
            continue;
          }
        }
        const K = k.readValue(V.rowKey, V.colKey);
        Object.is(K, V.baseline) || A.push(U);
      }
      let E = null;
      if (M.length > 0 ? E = w("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", M, k.revision) : T.length > 0 ? E = w("permission", "Some target cells are no longer editable.", T, k.revision) : A.length > 0 ? E = w("baseline", "The underlying values changed since this edit began.", A, k.revision) : k.revision !== n.revision && (E = w("revision", "The grid changed since this edit began. Review the refreshed draft.", y, k.revision)), E)
        return l = { ...l, status: "stale", conflict: E }, f(), { ok: !1, reason: "conflict", conflict: E, plan: v };
      const F = Fu(v);
      a = !0;
      try {
        e.commit(F);
      } catch (V) {
        a = !1;
        const U = V instanceof Error ? V.message : String(V);
        return l = { ...l, error: U }, f(), { ok: !1, reason: "commit-failed", error: U, plan: v };
      }
      return a = !1, s = [], (q = e.onDirtyChange) == null || q.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: F, plan: v };
    },
    cancel() {
      var v;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), o = null;
      const x = s.length > 0;
      s = [], x && ((v = e.onDirtyChange) == null || v.call(e, [])), l = {
        status: "cancelled",
        revision: n.revision,
        plan: hs(n.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, f();
    }
  };
}
const qy = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Vy(t) {
  return !!t && typeof t == "object" && typeof t.has == "function";
}
function po(t, e) {
  const n = [];
  if (!Vy(t)) {
    if (Array.isArray(t))
      for (const r of t)
        Number.isInteger(r) && r >= 0 && r < e && n.push(r);
    return n;
  }
  for (const r of t)
    Number.isInteger(r) && r >= 0 && r < e && n.push(r);
  return n;
}
function mo(t, e, n, r) {
  const i = [...new Set(t)].sort((a, l) => a - l), o = [];
  let s = 0;
  for (; s < i.length; ) {
    let a = s;
    for (; a + 1 < i.length && i[a + 1] === i[a] + 1; ) a++;
    const l = i[s], c = i[a] - i[s] + 1;
    e === "rows" ? o.push({ x: 0, y: l, width: r, height: c }) : o.push({ x: l, y: 0, width: c, height: n }), s = a + 1;
  }
  return o;
}
function Yy(t, e, n) {
  if (!t || e <= 0 || n <= 0) return [];
  const r = [];
  if ("ranges" in t) {
    for (const o of t.ranges ?? []) r.push(o);
    r.push(...mo(po(t.rows, e), "rows", e, n)), r.push(...mo(po(t.columns, n), "columns", e, n));
  } else {
    const o = t, s = o.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...mo(po(o.rows, e), "rows", e, n)), r.push(...mo(po(o.columns, n), "columns", e, n));
  }
  const i = [];
  for (const o of r) {
    const s = Math.max(0, Math.trunc(o.x)), a = Math.max(0, Math.trunc(o.y)), l = Math.min(n, Math.trunc(o.x) + Math.trunc(o.width)) - s, c = Math.min(e, Math.trunc(o.y) + Math.trunc(o.height)) - a;
    l > 0 && c > 0 && i.push({ x: s, y: a, width: l, height: c });
  }
  return i;
}
function* Bu(t, e) {
  const n = e.rowKeys.length, r = e.columns.length, i = Yy(t, n, r);
  if (i.length === 0) return;
  const o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  for (const a of e.merged ?? []) {
    const l = Math.max(0, Math.trunc(a.x)), c = Math.max(0, Math.trunc(a.y)), u = Math.trunc(a.width), d = Math.trunc(a.height);
    if (u <= 0 || d <= 0 || l >= r || c >= n) continue;
    const f = c * r + l;
    for (let h = c; h < Math.min(n, c + d); h++)
      for (let m = l; m < Math.min(r, l + u); m++) {
        if (h === c && m === l) continue;
        const g = h * r + m;
        s.has(g) || s.set(g, f);
      }
  }
  for (const a of i) {
    const l = Math.min(n, a.y + a.height), c = Math.min(r, a.x + a.width);
    for (let u = a.y; u < l; u++)
      for (let d = a.x; d < c; d++) {
        const f = u * r + d;
        o.has(f) || (o.add(f), yield { rowIndex: u, colIndex: d, mergedCovered: s.has(f) });
      }
  }
}
function Uy(t, e) {
  if (!t || t.excluded) return null;
  const n = t.blank === !0 || !t.error && (t.value === null || t.value === void 0);
  return {
    key: e,
    value: t.value,
    ...t.kind !== void 0 ? { kind: t.kind } : {},
    ...t.unit !== void 0 ? { unit: t.unit } : {},
    ...t.role !== void 0 ? { role: t.role } : {},
    ...t.identity !== void 0 ? { identity: t.identity } : {},
    ...t.error !== void 0 ? { error: t.error } : {},
    blank: n
  };
}
function Ku(t, e) {
  const { bounds: n, revision: r, readCell: i, reducers: o } = t, s = n.hiddenRows instanceof Set ? n.hiddenRows : new Set(n.hiddenRows ?? []), a = new Set(e.excludedRoles ?? qy), l = o.map((x) => x.init()), c = new Array(o.length).fill(0), u = new Array(o.length).fill(0);
  let d = 0, f = 0, h = 0, m = 0, g = null;
  return {
    addCell(x) {
      d++;
      const v = n.columns[x.colIndex];
      if (s.has(x.rowIndex) || !n.includeHiddenColumns && (v == null ? void 0 : v.hidden) === !0 || x.mergedCovered)
        return f++, { ok: !0 };
      const w = {
        rowKey: n.rowKeys[x.rowIndex],
        colKey: v.key,
        rowIndex: x.rowIndex,
        colIndex: x.colIndex
      };
      let k;
      try {
        k = i(w);
      } catch (C) {
        return g = C instanceof Error ? C.message : String(C), { ok: !1, error: g };
      }
      const S = Uy(k, w);
      if (!S || S.role !== void 0 && a.has(S.role))
        return f++, { ok: !0 };
      h++, S.error !== void 0 && m++;
      for (let C = 0; C < o.length; C++) {
        const D = o[C];
        let M = !1;
        try {
          M = D.accepts(S);
        } catch {
          M = !1;
        }
        if (!M) {
          u[C]++;
          continue;
        }
        c[C]++;
        try {
          l[C] = D.add(l[C], S);
        } catch {
        }
      }
      return { ok: !0 };
    },
    cancelled() {
      return {
        revision: r,
        status: "cancelled",
        cancelled: !0,
        selectedCells: 0,
        eligibleCells: 0,
        skippedCells: 0,
        errorCells: 0,
        stats: []
      };
    },
    result() {
      if (g !== null)
        return {
          revision: r,
          status: "error",
          selectedCells: d,
          eligibleCells: 0,
          skippedCells: 0,
          errorCells: 0,
          stats: [],
          error: g
        };
      const x = o.map((v, y) => {
        const w = v.id;
        try {
          const k = v.finish(l[y]), S = c[y], C = k.status ?? (k.value === null ? S === 0 ? "empty" : "error" : "ok");
          return {
            id: w,
            value: k.value,
            ...k.unit !== void 0 ? { unit: k.unit } : {},
            contributing: S,
            skipped: u[y],
            status: C,
            ...k.error !== void 0 ? { error: k.error } : {}
          };
        } catch (k) {
          return {
            id: w,
            value: null,
            contributing: c[y],
            skipped: u[y],
            status: "error",
            error: k instanceof Error ? k.message : String(k)
          };
        }
      });
      return {
        revision: r,
        status: h === 0 ? "empty" : "ready",
        selectedCells: d,
        eligibleCells: h,
        skippedCells: f,
        errorCells: m,
        stats: x
      };
    }
  };
}
function Jy(t, e = {}) {
  var a, l;
  const { selection: n, bounds: r } = t, i = Math.max(1, Math.trunc(e.checkEvery ?? 512)), o = Ku(t, e);
  let s = 0;
  for (const c of Bu(n, r)) {
    if (s++, s % i === 0 && ((a = e.shouldCancel) != null && a.call(e))) return o.cancelled();
    if (!o.addCell(c).ok) return o.result();
    if (s % i === 0 && ((l = e.shouldCancel) != null && l.call(e))) return o.cancelled();
  }
  return o.result();
}
function Ui(t, e) {
  return t.error !== void 0 || t.blank === !0 || typeof t.value != "number" || !Number.isFinite(t.value) || e.kind !== void 0 && t.kind !== e.kind || e.unit !== void 0 && t.unit !== e.unit ? !1 : e.accepts ? e.accepts(t) : !0;
}
function Hu() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function _u(t, e) {
  const n = e.unit ?? "";
  let r = t.mixed, i = t.unitKey, o = t.unit;
  return i === null ? (i = n, o = e.unit) : i !== n && (r = !0), {
    sum: t.sum + e.value,
    count: t.count + 1,
    unitKey: i,
    ...o !== void 0 ? { unit: o } : {},
    mixed: r
  };
}
function Gy(t = {}) {
  const e = t.accepts ?? ((n) => n.error === void 0 && n.blank !== !0 && n.value !== null && n.value !== void 0);
  return {
    id: t.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (n) => n + 1,
    finish: (n) => ({ value: n, status: n === 0 ? "empty" : "ok" })
  };
}
function Xy(t = {}) {
  return {
    id: t.id ?? "sum",
    accepts: (e) => Ui(e, t),
    init: Hu,
    add: _u,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function Qy(t = {}) {
  return {
    id: t.id ?? "mean",
    accepts: (e) => Ui(e, t),
    init: Hu,
    add: _u,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function Wu(t, e) {
  return {
    id: e.id ?? t,
    accepts: (n) => Ui(n, e),
    init: () => ({ value: null, count: 0, unitKey: null, mixed: !1 }),
    add(n, r) {
      const i = r.value, o = r.unit ?? "";
      let s = n.unitKey, a = n.unit, l = n.mixed;
      return s === null ? (s = o, a = r.unit) : s !== o && (l = !0), {
        value: n.value === null ? i : t === "min" ? Math.min(n.value, i) : Math.max(n.value, i),
        count: n.count + 1,
        unitKey: s,
        ...a !== void 0 ? { unit: a } : {},
        mixed: l
      };
    },
    finish(n) {
      return n.mixed ? { value: null, status: "mixed" } : n.count === 0 || n.value === null ? { value: null, status: "empty" } : { value: n.value, ...n.unit !== void 0 ? { unit: n.unit } : {} };
    }
  };
}
function Zy(t = {}) {
  return Wu("min", t);
}
function ev(t = {}) {
  return Wu("max", t);
}
function tv(t = {}) {
  return {
    id: t.id ?? "range",
    accepts: (e) => Ui(e, t),
    init: () => ({ min: null, max: null, count: 0, unitKey: null, mixed: !1 }),
    add(e, n) {
      const r = n.value, i = n.unit ?? "";
      let o = e.unitKey, s = e.unit, a = e.mixed;
      return o === null ? (o = i, s = n.unit) : o !== i && (a = !0), {
        min: e.min === null ? r : Math.min(e.min, r),
        max: e.max === null ? r : Math.max(e.max, r),
        count: e.count + 1,
        unitKey: o,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(e) {
      return e.mixed ? { value: null, status: "mixed" } : e.count === 0 || e.min === null || e.max === null ? { value: null, status: "empty" } : { value: e.max - e.min, ...e.unit !== void 0 ? { unit: e.unit } : {} };
    }
  };
}
function ux(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxValues ?? 1e5));
  return {
    id: t.id ?? "median",
    accepts: (n) => Ui(n, t),
    init: () => ({ values: [], count: 0, overflow: !1, limit: e, unitKey: null, mixed: !1 }),
    add(n, r) {
      const i = r.unit ?? "";
      let o = n.unitKey, s = n.unit, a = n.mixed;
      o === null ? (o = i, s = r.unit) : o !== i && (a = !0);
      const l = n.overflow || n.values.length >= e;
      return {
        ...n,
        values: l ? n.values : [...n.values, r.value],
        count: n.count + 1,
        overflow: l,
        unitKey: o,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(n) {
      if (n.mixed) return { value: null, status: "mixed" };
      if (n.overflow)
        return { value: null, status: "error", error: `Too many values for median (limit ${n.limit}).` };
      if (n.count === 0) return { value: null, status: "empty" };
      const r = [...n.values].sort((s, a) => s - a), i = Math.floor(r.length / 2);
      return { value: r.length % 2 === 1 ? r[i] : (r[i - 1] + r[i]) / 2, ...n.unit !== void 0 ? { unit: n.unit } : {} };
    }
  };
}
function Nl(t) {
  if (t === null) return "null";
  if (t === void 0) return "undefined";
  if (typeof t == "object")
    try {
      return `object:${JSON.stringify(t)}`;
    } catch {
      return "object:[unserializable]";
    }
  return `${typeof t}:${String(t)}`;
}
function dx(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxDistinct ?? 5e4)), n = t.accepts ?? ((i) => i.error === void 0 && i.blank !== !0 && i.value !== null && i.value !== void 0), r = t.keyOf ?? ((i) => Nl(i.value));
  return {
    id: t.id ?? "unique",
    accepts: n,
    init: () => ({ keys: /* @__PURE__ */ new Set(), count: 0, overflow: !1, limit: e }),
    add(i, o) {
      if (i.overflow) return { ...i, count: i.count + 1 };
      let s;
      try {
        s = r(o);
      } catch {
        s = void 0;
      }
      const a = typeof s == "string" ? s : Nl(s);
      if (i.keys.has(a)) return { ...i, count: i.count + 1 };
      if (i.keys.size >= i.limit) return { ...i, count: i.count + 1, overflow: !0 };
      const l = new Set(i.keys);
      return l.add(a), { ...i, keys: l, count: i.count + 1, overflow: !1 };
    },
    finish(i) {
      return i.overflow ? { value: null, status: "error", error: `Too many distinct values (limit ${i.limit}).` } : { value: i.keys.size, status: i.count === 0 ? "empty" : "ok" };
    }
  };
}
function fx(t = {}) {
  const e = [], n = (r, i) => r ?? i;
  return n(t.count, !0) && e.push(Gy()), n(t.sum, !0) && e.push(Xy()), n(t.mean, !0) && e.push(Qy()), n(t.min, !0) && e.push(Zy()), n(t.max, !0) && e.push(ev()), n(t.range, !0) && e.push(tv()), e;
}
function nv(t, e = {}) {
  const n = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let i = !1;
  const o = () => {
    var l;
    return i || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = Ku(t, e);
  return {
    promise: new Promise((l) => {
      if (o()) {
        l(s.cancelled());
        return;
      }
      const c = Bu(t.selection, t.bounds), u = () => {
        var h, m;
        if (o()) {
          l(s.cancelled());
          return;
        }
        const d = Date.now();
        let f = 0;
        for (; f < n; ) {
          const g = c.next();
          if (g.done) {
            const v = s.result();
            if (o()) {
              l(s.cancelled());
              return;
            }
            (h = e.onDone) == null || h.call(e, v), l(v);
            return;
          }
          if (f++, !s.addCell(g.value).ok) {
            const v = s.result();
            o() || (m = e.onDone) == null || m.call(e, v), l(v);
            return;
          }
          if (Date.now() - d > 12) break;
        }
        r(u);
      };
      r(u);
    }),
    cancel() {
      i = !0;
    }
  };
}
function Ml(t) {
  return t.status === "cancelled" ? { status: "idle", result: null } : {
    status: t.status === "error" ? "error" : t.status === "empty" ? "empty" : "ready",
    result: t,
    ...t.error !== void 0 ? { error: t.error } : {}
  };
}
function hx(t, e = {}) {
  const n = e.enabled ?? !0, r = e.chunked ?? !0, i = e.chunkSize, [o, s] = oe({ status: "idle", result: null });
  return fe(() => {
    if (!n || !t) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = Jy(t);
      return s(Ml(c)), () => {
        a = !1;
      };
    }
    const l = nv(t, {
      ...i !== void 0 ? { chunkSize: i } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(Ml(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [t, n, r, i]), o;
}
function rv(t) {
  if (t.status === "mixed")
    return { text: "Mixed units", copyable: !1, ariaLabel: `${t.id}: mixed units` };
  if (t.status === "error" || t.value === null) {
    const r = t.error ?? "Unavailable";
    return { text: r, copyable: !1, ariaLabel: `${t.id}: ${r}` };
  }
  let e;
  if (typeof t.value == "number") e = String(t.value);
  else if (typeof t.value == "object")
    try {
      e = JSON.stringify(t.value);
    } catch {
      e = String(t.value);
    }
  else e = String(t.value);
  return { text: t.unit ? `${e} ${t.unit}` : e };
}
const go = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function px({
  state: t,
  format: e = rv,
  ariaLabel: n = "Selection summary",
  emptyLabel: r = "No values selected",
  pendingLabel: i = "Calculating…",
  errorLabel: o = "Summary unavailable",
  copyLabel: s,
  onCopy: a,
  hideCopy: l = !1,
  className: c = "",
  testId: u
}) {
  var k;
  const { icon: d, box: f } = Bi(), [h, m] = oe(null), g = N(null);
  if (fe(() => () => {
    g.current && clearTimeout(g.current);
  }, []), t.status === "idle") return null;
  const x = u ? { "data-testid": u } : {};
  if (t.status === "pending")
    return /* @__PURE__ */ p(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": n,
        "aria-busy": "true",
        "data-stats-status": "pending",
        className: `${go} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: i })
      }
    );
  if (t.status === "error" || !t.result) {
    const S = t.error ?? ((k = t.result) == null ? void 0 : k.error) ?? o;
    return /* @__PURE__ */ p(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": n,
        "data-stats-status": "error",
        className: `${go} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: S })
      }
    );
  }
  const v = t.result, y = t.status === "empty" ? [] : v.stats.filter((S) => S.status !== "empty" && S.contributing > 0).map((S) => {
    const C = e(S, v);
    return { stat: S, view: typeof C == "string" ? { text: C } : C };
  }).filter((S) => S.view.text.trim().length > 0);
  if (y.length === 0)
    return /* @__PURE__ */ p(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": n,
        "data-stats-status": "empty",
        className: `${go} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const w = (S, C) => {
    var M;
    const D = C.copyText ?? C.text;
    try {
      a ? a(D, S) : (M = navigator.clipboard) == null || M.writeText(D).catch(() => {
      });
    } catch {
    }
    m(S.id), g.current && clearTimeout(g.current), g.current = setTimeout(() => {
      g.current = null, m(null);
    }, 1200);
  };
  return /* @__PURE__ */ p(
    "div",
    {
      ...x,
      role: "status",
      "aria-label": n,
      "data-stats-status": "ready",
      className: `${go} flex-wrap ${c}`,
      children: y.map(({ stat: S, view: C }) => {
        const D = !l && C.copyable !== !1 && (C.copyText ?? C.text).length > 0, M = h === S.id;
        return /* @__PURE__ */ $(
          "span",
          {
            "data-stat-id": S.id,
            "data-stat-status": S.status,
            className: "inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ p(
                "span",
                {
                  "aria-label": C.ariaLabel,
                  className: S.status === "error" ? "tabular-nums text-red-600 dark:text-red-400" : S.status === "mixed" ? "tabular-nums text-amber-700 dark:text-amber-400" : "tabular-nums text-[color:var(--ui-text)]",
                  children: C.text
                }
              ),
              D && /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  "aria-label": M ? "Copied" : s ? s(S) : `Copy ${S.id}`,
                  title: M ? "Copied" : "Copy value",
                  "data-copy-stat": S.id,
                  onMouseDown: (T) => T.preventDefault(),
                  onClick: () => w(S, C),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: M ? /* @__PURE__ */ p(hr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ p($l, { size: d, strokeWidth: 2, "aria-hidden": !0 })
                }
              )
            ]
          },
          S.id
        );
      })
    }
  );
}
function iv(t) {
  var o, s;
  const e = (o = t.rawOverride) == null ? void 0 : o.trim(), n = (s = t.explanation) == null ? void 0 : s.trim(), r = t.origin, i = t.canReset ?? (r === "explicit" || r === "relative");
  return {
    value: t.value,
    origin: r,
    ...e ? { rawOverride: e } : {},
    ...n ? { explanation: n } : {},
    canReset: i,
    ...t.resetLabel ? { resetLabel: t.resetLabel } : {},
    ...t.sourceKey ? { sourceKey: t.sourceKey } : {}
  };
}
function mx(t) {
  const e = t.origin ?? (t.relative ? "relative" : t.overridden ? "explicit" : t.inherited ? "inherited" : "computed"), n = e === "explicit" || e === "relative", r = t.canReset ?? (t.overridden !== void 0 || t.relative !== void 0 ? t.overridden === !0 || t.relative === !0 : n);
  return iv({
    value: t.value,
    origin: e,
    ...t.rawOverride !== void 0 ? { rawOverride: t.rawOverride } : {},
    ...t.explanation !== void 0 ? { explanation: t.explanation } : {},
    canReset: r,
    ...t.resetLabel !== void 0 ? { resetLabel: t.resetLabel } : {},
    ...t.sourceKey !== void 0 ? { sourceKey: t.sourceKey } : {}
  });
}
const ju = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function gx(t) {
  return ju[t];
}
function ov(t) {
  var a, l;
  const e = t.origin === "computed" || t.origin === "inherited" || t.origin === "default", n = t.origin === "relative", r = ju[t.origin], i = (a = t.explanation) == null ? void 0 : a.trim(), o = (l = t.rawOverride) == null ? void 0 : l.trim();
  let s = i || r;
  if (o) {
    const c = n ? "expression" : "override";
    s.includes(o) || (s = `${s} · ${c}: ${o}`);
  }
  return {
    tone: e ? "muted" : "normal",
    showExpression: n,
    originLabel: r,
    sourceText: s
  };
}
function sv(t) {
  return t.canReset === !0;
}
function av(t) {
  var e;
  return ((e = t.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function lv(t) {
  return t == null ? "" : String(t);
}
function yx({
  ghost: t,
  format: e = lv,
  onReset: n,
  resetLabel: r,
  expressionIndicator: i = "±",
  ariaLabel: o,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Bi(), u = ov(t), d = e(t.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!n && sv(t), m = r || av(t), g = /* @__PURE__ */ $(
    "span",
    {
      tabIndex: 0,
      "data-ghost-origin": t.origin,
      "data-ghost-tone": u.tone,
      "data-ghost-relative": u.showExpression ? "true" : void 0,
      ...o ? { "aria-label": o } : {},
      title: u.sourceText,
      className: `inline-flex items-center gap-1 rounded-[var(--ui-radius-btn)] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-focus)] ${f}`,
      children: [
        /* @__PURE__ */ p("span", { className: "tabular-nums", children: d }),
        u.showExpression && i !== !1 && /* @__PURE__ */ p(
          "span",
          {
            "data-ghost-indicator": !0,
            "aria-hidden": "true",
            className: "text-[0.7em] leading-none text-[color:var(--ui-text-muted)]",
            children: i
          }
        )
      ]
    }
  );
  return /* @__PURE__ */ $(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": t.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ p(sr, { content: u.sourceText, children: g }) : g,
        h && /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            "aria-label": m,
            title: m,
            "data-ghost-reset": !0,
            onMouseDown: (x) => x.preventDefault(),
            onClick: () => n == null ? void 0 : n(t),
            className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
            style: { width: c, height: c },
            children: /* @__PURE__ */ p(ei, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const va = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function Ct(t, e) {
  return { status: "invalid", code: t, message: e };
}
function Tl(t, e, n) {
  return t < An || t > Rn ? Ct("out-of-range", `Date must be between ${An} and ${Rn}.`) : e < 0 || e > 11 || n < 1 || n > Er(t, e) ? Ct("invalid", "Enter a valid date.") : { status: "valid", value: Kn(t, e, n) };
}
function cv(t, e = {}) {
  const n = String(t ?? "").trim();
  if (!n) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (r) {
    const u = Number(r[1]), d = Number(r[2]) - 1, f = Number(r[3]);
    return d < 0 || d > 11 || f < 1 || f > Er(u, d) ? Ct("invalid", "Enter a valid date.") : Tl(u, d, f);
  }
  const i = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(n);
  if (!i) return Ct("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return Ct("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const o = Number(i[1]), s = Number(i[2]), a = Number(i[3]), l = e.order === "dmy" ? o : s, c = e.order === "dmy" ? s - 1 : o - 1;
  return c < 0 || c > 11 || l < 1 || l > Er(a, c) ? Ct("invalid", "Enter a valid date.") : Tl(a, c, l);
}
function vx(t, e = "iso") {
  const n = Sr(t);
  if (!n) return t;
  const r = String(n.year), i = String(n.month + 1).padStart(2, "0"), o = String(n.day).padStart(2, "0");
  switch (e) {
    case "dmy":
      return `${o}/${i}/${r}`;
    case "mdy":
      return `${i}/${o}/${r}`;
    default:
      return `${r}-${i}-${o}`;
  }
}
function uv(t) {
  const e = String(t ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (/^\s*[+-]/.test(e)) return Ct("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return Ct("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const n = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let i = 0, o = 0, s = 0, a = 0, l;
  for (; (l = r.exec(n)) !== null; ) {
    if (n.slice(a, l.index).trim() !== "")
      return Ct("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return Ct("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    switch (l[2]) {
      case "mo":
        i += c;
        break;
      case "y":
        i += c * 12;
        break;
      case "w":
        o += c * 7;
        break;
      case "d":
        o += c;
        break;
    }
    a = l.index + l[0].length;
  }
  return s === 0 || n.slice(a).trim() !== "" ? Ct("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(i) || !Number.isSafeInteger(o) ? Ct("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: i, days: o } };
}
function qu(t, e) {
  const n = Sr(t);
  if (!n) return Ct("invalid", "Enter a valid ISO date.");
  if (n.year < An || n.year > Rn)
    return Ct("out-of-range", `Date must be between ${An} and ${Rn}.`);
  let r = n;
  if (e.months !== 0) {
    const i = xs(r, e.months);
    if (!i) return Ct("out-of-range", `Date must be between ${An} and ${Rn}.`);
    r = i;
  }
  if (e.days !== 0) {
    const i = vr(r, e.days);
    if (!i) return Ct("out-of-range", `Date must be between ${An} and ${Rn}.`);
    r = i;
  }
  return { status: "valid", value: Kn(r.year, r.month, r.day) };
}
const dv = /^([01]\d|2[0-3]):([0-5]\d)$/;
function fv(t) {
  const e = String(t ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return Ct("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const n = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!n) return Ct("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(n[1]);
  const i = n[2] !== void 0 ? Number(n[2]) : 0;
  if (!Number.isInteger(r) || i > 59)
    return Ct("invalid-clock", "Enter a valid clock time.");
  const o = n[3];
  if (o) {
    if (r < 1 || r > 12) return Ct("invalid-clock", "AM/PM clock hours run 1–12.");
    o.startsWith("p") && r !== 12 && (r += 12), o.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return Ct("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}` };
}
function Vu(t) {
  const e = dv.exec(String(t ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function hv(t, e = "24h") {
  const n = Vu(t);
  if (n === null) return String(t ?? "");
  const r = Math.floor(n / 60), i = n % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(i).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}
function pv(t, e) {
  const n = Vu(t);
  if (n === null || !Number.isFinite(e)) return null;
  const r = n + e, i = Math.floor(r / 1440), o = (r % 1440 + 1440) % 1440, s = Math.floor(o / 60), a = o % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: i,
    totalMinutes: r
  };
}
function ba(t, e = {}) {
  let n = String(t ?? "").trim().toLowerCase();
  if (!n) return { status: "empty" };
  let r = 1;
  if (n.startsWith("-") || n.startsWith("+")) {
    if (!e.allowNegative) return Ct("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
    if (r = n.startsWith("-") ? -1 : 1, n = n.slice(1).trim(), !n) return Ct("invalid-duration", "Enter an elapsed duration.");
  }
  if (e.allowElapsedColon) {
    const a = /^(\d+):([0-5]\d)$/.exec(n);
    if (a) {
      const l = Number(a[1]) * 60 + Number(a[2]);
      return { status: "valid", value: r * l };
    }
  }
  if (/\d\s*(?:mo|[dwy])/.test(n))
    return Ct("invalid-duration", "Use hours (h) and minutes (m) for elapsed durations.");
  const i = n.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(i)) {
    const a = Number(i);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : Ct("invalid-duration", "Duration is too large.");
  }
  const o = /^(\d+)\s*m$/.exec(i);
  if (o) {
    const a = Number(o[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : Ct("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(i);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return Ct("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : Ct("invalid-duration", "Duration is too large.");
  }
  return Ct("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
}
function mv(t, e = {}) {
  if (!Number.isFinite(t)) return "";
  const n = t < 0, r = Math.round(Math.abs(t)), i = Math.floor(r / 60), o = r % 60, s = n ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${i}:${String(o).padStart(2, "0")}` : a === "compact" ? i > 0 && o > 0 ? `${s}${i}h${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m` : i > 0 && o > 0 ? `${s}${i}h ${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m`;
}
function gv(t) {
  return t === "×" ? "*" : t === "÷" ? "/" : t === "+" || t === "-" || t === "*" || t === "/" ? t : null;
}
function yv(t) {
  const e = String(t ?? "").trimStart();
  if (!e) return { status: "empty" };
  const n = gv(e[0]);
  if (!n)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: n, operand: r } : { status: "incomplete", operator: n };
}
function vv(t) {
  return t === "*" ? "×" : t === "/" ? "÷" : t;
}
function bv(t) {
  const e = String(t ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const n = Number(e);
  return Number.isFinite(n) ? { ok: !0, value: n } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function xv(t, e, n, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const i = uv(n);
  if (i.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (i.status === "invalid")
    return i.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: i.message } : { ok: !1, code: "unsupported-operand", message: i.message };
  const o = i.value, s = e === "-" ? { months: -o.months, days: -o.days } : o, l = (r ?? qu)(t, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function wv(t, e, n) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = ba(n);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const i = e === "-" ? -r.value : r.value, o = pv(t, i);
  return o ? { ok: !0, value: o.time, dayCarry: o.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function kv(t, e, n, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = ba(n);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? t + l.value : t - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const i = bv(n);
  if (!i.ok) return i;
  if (e === "/" && i.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const o = e === "*" ? t * i.value : t / i.value;
  if (!Number.isFinite(o)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(o);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function Sv(t, e, n) {
  const r = yv(n);
  if (r.status === "empty") return { status: "empty" };
  if (r.status === "incomplete" || r.status === "invalid") return r;
  const { operator: i, operand: o } = r;
  if (!t.supportedOperators.includes(i)) {
    const u = t.kind === "clock" ? "Clocks cannot be multiplied or divided." : t.kind === "date" ? "Dates accept only + or - calendar offsets." : "This adjustment is not supported.";
    return { status: "invalid", operator: i, code: "unsupported-operator", message: u };
  }
  const s = t.adjust(e, i, o);
  if (!s.ok)
    return { status: "invalid", operator: i, code: s.code, message: s.message };
  const a = t.format(e), l = t.format(s.value), c = vv(i);
  return {
    status: "valid",
    operator: i,
    operandRaw: o,
    value: s.value,
    ...s.dayCarry !== void 0 ? { dayCarry: s.dayCarry } : {},
    display: {
      left: a,
      operator: i,
      right: o,
      result: l,
      text: `${a} ${c} ${o} → ${l}`
    }
  };
}
function bx(t = {}) {
  const e = t.shift ?? qu;
  return {
    kind: "date",
    supportedOperators: va.date,
    parse: t.parse ?? ((n) => cv(n, { ...t.order ? { order: t.order } : {} })),
    format: t.format ?? ((n) => n),
    adjust: t.adjust ?? ((n, r, i) => xv(n, r, i, e)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function xx(t = {}) {
  const e = t.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: va.clock,
    parse: t.parse ?? fv,
    format: t.format ?? ((n) => hv(n, e)),
    adjust: t.adjust ?? wv,
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function wx(t = {}) {
  const e = t.style ?? "h-m", n = { ...t.round ? { round: t.round } : {} };
  return {
    kind: "duration",
    supportedOperators: va.duration,
    parse: t.parse ?? ba,
    format: t.format ?? ((r) => mv(r, { style: e })),
    adjust: t.adjust ?? ((r, i, o) => kv(r, i, o, n)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function kx(t, e, n, r = {}) {
  const i = String(n ?? "").trim(), o = t.parse(i);
  return o.status === "empty" ? r.emptyMeansClear ?? !0 ? {
    ok: !0,
    status: "empty",
    raw: i,
    value: null,
    targets: e.map((a) => ({ key: a.key, value: null }))
  } : { ok: !1, status: "empty", raw: i, value: null, targets: [] } : o.status === "invalid" ? {
    ok: !1,
    status: "invalid",
    raw: i,
    value: null,
    error: { code: o.code, message: o.message },
    targets: []
  } : {
    ok: !0,
    status: "valid",
    raw: i,
    value: o.value,
    targets: e.map((s) => ({ key: s.key, value: o.value }))
  };
}
function Sx(t, e) {
  let n = 0;
  const r = e.map((i) => {
    const o = t.parse(String(i.raw ?? "").trim());
    return o.status === "valid" ? { key: i.key, value: o.value, blank: !1 } : o.status === "empty" ? { key: i.key, value: null, blank: !0 } : (n++, {
      key: i.key,
      value: null,
      blank: !1,
      error: { code: o.code, message: o.message }
    });
  });
  return { ok: n === 0, cells: r, errors: n };
}
function Yu(t, e) {
  const n = String(e ?? "");
  if (t.length === 0)
    return {
      ok: !1,
      status: "empty",
      targets: [],
      updates: {}
    };
  if (new Set(t.map((h) => h.adapter.kind)).size > 1) {
    const h = {
      code: "incompatible-kind",
      message: "Select cells of one date/time kind before adjusting."
    };
    return {
      ok: !1,
      status: "invalid",
      error: h,
      targets: t.map((m) => ({ key: m.key, base: m.value, error: h })),
      updates: {}
    };
  }
  const i = [], o = {};
  let s, a, l, c = !1, u = !1, d = !1;
  for (const h of t) {
    const m = Sv(h.adapter, h.value, n);
    if (m.status === "empty") {
      d = !0, i.push({ key: h.key, base: h.value });
      continue;
    }
    if (m.status === "incomplete") {
      c = !0, a = m.operator, i.push({ key: h.key, base: h.value });
      continue;
    }
    if (m.status === "invalid") {
      u = !0, a = m.operator;
      const g = { code: m.code, message: m.message };
      s || (s = g), i.push({ key: h.key, base: h.value, error: g });
      continue;
    }
    a = m.operator, l = m.operandRaw, o[h.key] = m.value, i.push({
      key: h.key,
      base: h.value,
      value: m.value,
      preview: m.display,
      ...m.dayCarry !== void 0 ? { dayCarry: m.dayCarry } : {}
    });
  }
  if (u)
    return {
      ok: !1,
      status: "invalid",
      ...a ? { operator: a } : {},
      ...l !== void 0 ? { operandRaw: l } : {},
      ...s ? { error: s } : {},
      targets: i,
      updates: {}
    };
  if (c)
    return {
      ok: !1,
      status: "incomplete",
      ...a ? { operator: a } : {},
      ...l !== void 0 ? { operandRaw: l } : {},
      targets: i,
      updates: {}
    };
  if (d)
    return { ok: !1, status: "empty", targets: i, updates: {} };
  if (!i.every((h) => h.error === void 0 && h.value !== void 0)) {
    const h = { code: "unsupported-operand", message: "All selected targets must accept the same adjustment." };
    return {
      ok: !1,
      status: "invalid",
      error: h,
      targets: i.map((m) => ({ ...m, error: h })),
      updates: {}
    };
  }
  return {
    ok: !0,
    status: "valid",
    ...a ? { operator: a } : {},
    ...l !== void 0 ? { operandRaw: l } : {},
    targets: i,
    updates: o
  };
}
function Cx(t, e, n) {
  const r = e.map((i) => ({
    key: i.key,
    value: i.value,
    adapter: t
  }));
  return Yu(r, n);
}
function Nx(t, e) {
  return Yu(t, e);
}
function wr(t) {
  return String(t ?? "").trim().replace(/^=/, "").trim();
}
function Mx(t) {
  const e = String(t ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: wr(e),
    raw: e
  };
}
function Qr(t, e) {
  return Number.isFinite(t) ? Math.max(0, Math.min(Math.trunc(t), e)) : e;
}
function Uu(t, e) {
  const n = String(t ?? ""), r = Qr(e, n.length), i = n.slice(0, r), o = /[A-Za-z_][A-Za-z0-9_]*$/.exec(i), s = o ? o[0] : "";
  return { start: i.length - s.length, end: r, text: s };
}
function Cv(t, e, n, r) {
  const i = String(t ?? ""), o = Qr(e, i.length);
  let s, a;
  return r ? (s = Qr(r.start, i.length), a = Math.max(s, Qr(r.end, i.length))) : (s = Uu(i, o).start, a = o), { next: i.slice(0, s) + n + i.slice(a), caret: s + n.length };
}
function Nv(t, e, n = {}) {
  const r = String(t ?? "");
  if (!r) return [];
  const i = n.valid !== !1, o = [];
  if (i && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: Qr(d.start, l),
      end: Qr(d.end, l)
    })).filter((d) => d.end > d.start).sort((d, f) => d.start - f.start || f.end - d.end);
    let u = 0;
    for (const d of c)
      d.start < u || (o.push({ ...d.decoration, start: d.start, end: d.end }), u = d.end);
  }
  const s = [];
  let a = 0;
  for (const l of o)
    l.start > a && s.push({
      kind: "text",
      text: r.slice(a, l.start),
      start: a,
      end: l.start
    }), s.push({
      kind: "reference",
      text: r.slice(l.start, l.end),
      start: l.start,
      end: l.end,
      decoration: l
    }), a = l.end;
  return a < r.length && s.push({ kind: "text", text: r.slice(a), start: a, end: r.length }), s;
}
function Zr(t) {
  return t.category ?? t.kind;
}
function Ju(t, e) {
  const n = String(e ?? "").split(/[\s,]+/).map((r) => r.trim().toLowerCase()).filter(Boolean);
  return n.length === 0 ? [...t] : t.filter((r) => {
    var o;
    const i = [
      r.key,
      r.label,
      r.kind,
      r.category ?? "",
      r.detail ?? "",
      r.example ?? "",
      r.keywords ?? "",
      r.insert ?? "",
      r.summary ?? "",
      ((o = r.result) == null ? void 0 : o.text) ?? ""
    ].join(`
`).toLowerCase();
    return n.every((s) => i.includes(s));
  });
}
function Mv(t, e = {}) {
  if (t.disabled) return "none";
  const n = t.action ?? "insert";
  return n === "none" ? "none" : e.showInsert !== !1 ? n === "copy" ? "none" : n === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function Ls(t, e = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const o = Zr(i), s = n.get(o);
    s ? s.push(i) : n.set(o, [i]);
  }
  const r = [];
  for (const i of e.order ?? [])
    n.has(i) && r.push(i);
  for (const i of n.keys())
    r.includes(i) || r.push(i);
  return r.map((i) => {
    var o;
    return {
      key: i,
      label: ((o = e.labels) == null ? void 0 : o[i]) ?? i,
      entries: n.get(i) ?? []
    };
  });
}
function Tx(t, e = {}) {
  return (n) => {
    if (e.enabled && !e.enabled(n)) return null;
    const r = (e.query ? e.query(n) : n.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const i = r ? Ju(t, r) : [...t];
    if (i.length === 0) return null;
    const o = Ls(i, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(t.map(Zr)).size > 1 && o.length > 0, c = o.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: i.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: Zr(d) } : {},
        insert: d.insert ?? d.key,
        ...d.disabled ? { disabled: !0 } : {},
        ...d.keywords ? { keywords: d.keywords } : {},
        kind: d.kind
      })),
      ...l ? { groups: c } : {},
      query: "",
      browseAll: !l,
      browseExpanded: l,
      highlightOnOpen: r.length > 0
    };
  };
}
function Tv(t) {
  return {
    id: t.id,
    label: t.label,
    ...t.detail ? { detail: t.detail } : {},
    ...t.group ? { group: t.group } : {},
    ...t.disabled ? { disabled: !0 } : {},
    ...t.keywords ? { keywords: t.keywords } : {}
  };
}
function Fo(t) {
  const e = t.selectionStart ?? t.value.length, n = t.selectionEnd ?? e;
  return { start: e, end: n };
}
function xa(t) {
  return t === "forward" || t === "backward" ? t : "none";
}
function wi(t, e) {
  const n = Math.max(0, Math.min(Math.trunc(t.start) || 0, e)), r = Math.max(n, Math.min(Math.trunc(t.end) || 0, e));
  return { start: n, end: r };
}
function Ev({
  initial: t,
  value: e,
  readOnly: n,
  onCommit: r,
  onDraftChange: i,
  onSelectionChange: o,
  cancelRef: s,
  clearDismissedDraft: a,
  preserveEntryPrefix: l = !1
}) {
  const [c, u] = oe(t), [d, f] = oe(t.length), h = N(null), m = N(c);
  m.current = c;
  const g = N(d);
  g.current = d;
  const x = N({ start: t.length, end: t.length }), v = N("none"), y = N(t.length), w = N(null), k = te((A, E) => {
    x.current = A, g.current = A.start, f(A.start), o == null || o({ start: A.start, end: A.end, draft: E });
  }, [o]), S = () => {
    const A = h.current;
    if (!A) return;
    const E = Fo(A);
    v.current = xa(A.selectionDirection), x.current = E, g.current = E.start, f(E.start), o == null || o({ ...E, draft: m.current });
  }, C = te((A, E, F = "none") => {
    const H = m.current.length, q = wi({ start: A, end: E ?? A }, H);
    y.current = q.end;
    const V = () => {
      const U = h.current;
      if (!U) return;
      const G = wi(q, U.value.length);
      U.focus(), F === "none" ? U.setSelectionRange(G.start, G.end) : U.setSelectionRange(G.start, G.end, F), v.current = F, k(G, m.current);
    };
    V(), requestAnimationFrame(V);
  }, [k]), D = te((A, E, F = "none") => {
    if (n) return m.current;
    const H = h.current, q = H ? Fo(H) : { start: g.current, end: g.current }, U = wi(E ?? q, A.length);
    return m.current = A, x.current = U, v.current = F, g.current = U.start, y.current = U.end, u(A), f(U.start), a(), w.current = null, i == null || i(A), o == null || o({ start: U.start, end: U.end, draft: A }), requestAnimationFrame(() => {
      const G = h.current;
      if (!G) return;
      G.focus();
      const K = wi(U, G.value.length);
      F === "none" ? G.setSelectionRange(K.start, K.end) : G.setSelectionRange(K.start, K.end, F), k(K, m.current);
    }), A;
  }, [a, k, i, o, n]), M = te(() => {
    const A = l ? String(e ?? "").trim() : wr(e);
    m.current = A, g.current = A.length, x.current = { start: A.length, end: A.length }, v.current = "none", u(A), f(A.length), a(), w.current = null, i == null || i(A), o == null || o({ start: A.length, end: A.length, draft: A }), requestAnimationFrame(() => {
      const E = h.current;
      !E || E.ownerDocument.activeElement !== E || E.setSelectionRange(A.length, A.length);
    });
  }, [a, i, o, l, e]), T = te((A = "stay") => {
    if (s.current) return;
    const E = l ? m.current.trim() : wr(m.current), F = E !== e;
    w.current = m.current, F && (m.current = E, u(E), i == null || i(E)), r(E, { changed: F, movement: A });
  }, [s, r, i, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: d,
    setCaret: f,
    draftRef: m,
    caretRef: g,
    selectionRef: x,
    selectionDirRef: v,
    savedBrowserCaretRef: y,
    lastCommittedDraftRef: w,
    inputRef: h,
    emitSelection: k,
    syncCaret: S,
    focusAt: C,
    applyDraft: D,
    resetDraft: M,
    commitDraft: T
  };
}
function Gu({ preview: t, errorId: e, errorIsResult: n, placement: r }) {
  const i = t.error;
  return /* @__PURE__ */ $(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": i ? "true" : "false",
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 text-xs leading-snug",
      children: [
        t.equation && /* @__PURE__ */ $("span", { className: "tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
          t.equation.left,
          " ",
          t.equation.right,
          " → ",
          t.equation.result
        ] }),
        /* @__PURE__ */ p(
          "span",
          {
            "data-formula-result": !0,
            ...n ? { id: e, role: "alert" } : {},
            className: i ? "font-semibold text-[color:var(--ui-danger-text)]" : "font-semibold text-[color:var(--ui-text-strong)]",
            children: t.result
          }
        ),
        i && !n && /* @__PURE__ */ p("span", { id: e, role: "alert", className: "text-[color:var(--ui-danger-text)]", children: i }),
        t.detail && /* @__PURE__ */ p("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: t.detail })
      ]
    }
  );
}
function Av({ open: t, anchorRef: e, preview: n, errorId: r, errorIsResult: i }) {
  const [o, s] = oe(null), a = N(null), l = Fi(), u = Dr() ?? (l == null ? void 0 : l.body) ?? null, d = cn();
  fe(() => {
    t || s(null);
  }, [t]), Ws({
    anchorRef: e,
    panelRef: a,
    open: t,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const f = Ki({
    visible: t,
    anchor: () => {
      const h = e.current;
      if (!h || !h.isConnected) return null;
      const m = h.getBoundingClientRect();
      return { left: m.left, top: m.top, width: m.width, height: m.height };
    },
    ref: a,
    cloneOnUnmount: !1
  });
  return !t || !n || !u ? null : zi(
    /* @__PURE__ */ p(
      "div",
      {
        ref: f,
        "data-mode": n.error ? d == null ? void 0 : d.mode : "dark",
        "data-accent": n.error ? d == null ? void 0 : d.accent : "zinc",
        "data-surface": n.error ? d == null ? void 0 : d.surface : void 0,
        "data-context": d == null ? void 0 : d.context,
        style: {
          position: "fixed",
          top: (o == null ? void 0 : o.top) ?? 0,
          left: Math.max(8, (o == null ? void 0 : o.left) ?? 8),
          width: "max-content",
          maxWidth: "min(320px, calc(100vw - 16px))",
          maxHeight: (o == null ? void 0 : o.maxH) ?? 220,
          zIndex: 10001,
          pointerEvents: "auto",
          visibility: o != null && o.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore overflow-y-auto scrollbar-custom rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] shadow-2xl",
        "data-formula-popover": !0,
        onPointerDown: (h) => h.stopPropagation(),
        onMouseDown: (h) => {
          h.preventDefault(), h.stopPropagation();
        },
        onClick: (h) => h.stopPropagation(),
        children: /* @__PURE__ */ p(Gu, { preview: n, errorId: r, errorIsResult: i, placement: "popover" })
      }
    ),
    u
  );
}
function Rv({
  segments: t,
  boxRef: e,
  innerRef: n,
  boxClassName: r,
  boxStyle: i,
  innerStyle: o
}) {
  return /* @__PURE__ */ p(
    "div",
    {
      ref: e,
      "aria-hidden": "true",
      "data-formula-decorations": !0,
      className: r,
      style: i,
      children: /* @__PURE__ */ p("div", { ref: n, style: o, children: t.map((s) => s.kind === "reference" && s.decoration ? /* @__PURE__ */ p(
        "span",
        {
          "data-formula-reference": s.decoration.id ?? "",
          className: s.decoration.className,
          title: s.decoration.title,
          style: {
            ...s.decoration.color ? { color: s.decoration.color } : {},
            ...s.decoration.backgroundColor ? { backgroundColor: s.decoration.backgroundColor } : {},
            borderRadius: 2,
            boxDecorationBreak: "clone",
            WebkitBoxDecorationBreak: "clone"
          },
          children: s.text
        },
        `${s.start}:${s.end}`
      ) : /* @__PURE__ */ p("span", { children: s.text }, `${s.start}:${s.end}`)) })
    }
  );
}
function Iv({
  anchorRef: t,
  fieldBoxRef: e,
  leading: n,
  useTextarea: r,
  bare: i,
  fieldChrome: o,
  inputClassName: s,
  fieldInlineStyle: a,
  mirror: l,
  input: c,
  setInputNode: u,
  icon: d,
  showBookButton: f,
  readOnly: h,
  onBookClick: m
}) {
  const g = {
    role: "combobox",
    "aria-label": c.ariaLabel,
    "aria-expanded": c.suggestionsOpen,
    "aria-autocomplete": "list",
    "aria-invalid": c.previewError ? !0 : void 0,
    "aria-describedby": c.previewDescribesError ? c.errorId : void 0,
    value: c.value,
    readOnly: c.readOnly,
    placeholder: c.placeholder,
    spellCheck: !1,
    autoComplete: "off",
    onChange: c.onChange,
    onKeyDown: c.onKeyDown,
    onKeyUp: c.onKeyUp,
    onClick: c.onClick,
    onSelect: c.onSelect,
    onScroll: c.onScroll,
    onCompositionStart: c.onCompositionStart,
    onCompositionEnd: c.onCompositionEnd,
    onFocus: c.onFocus,
    onBlur: c.onBlur
  };
  return /* @__PURE__ */ $("div", { ref: t, className: "relative inline-flex w-full items-center gap-1", children: [
    n,
    /* @__PURE__ */ $("div", { ref: e, className: `relative min-w-0 ${n ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ p(
        Rv,
        {
          segments: l.segments,
          boxRef: l.boxRef,
          innerRef: l.innerRef,
          boxClassName: l.boxClassName,
          boxStyle: l.boxStyle,
          innerStyle: l.innerStyle
        }
      ),
      r ? /* @__PURE__ */ p(
        "textarea",
        {
          ...g,
          ref: u,
          rows: 1,
          wrap: "soft",
          "data-formula-inline": i ? "" : void 0,
          className: `${o} relative z-[1] block w-full resize-none overflow-hidden ${s}`,
          style: a
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          ...g,
          ref: u,
          type: "text",
          "data-formula-inline": i ? "" : void 0,
          className: `${o} relative z-[1] w-full ${s}`,
          style: a
        }
      ),
      f && /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          disabled: h,
          "aria-label": "Formula browser",
          title: "Formula browser (F1)",
          "aria-keyshortcuts": "F1",
          "data-formula-book": !0,
          onMouseDown: (x) => {
            h || (x.preventDefault(), x.stopPropagation());
          },
          onClick: (x) => {
            h || (x.preventDefault(), x.stopPropagation(), m());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: d.box, height: d.box },
          children: /* @__PURE__ */ p(xd, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function $v({
  wrap: t,
  maxLines: e,
  draft: n,
  inputRef: r,
  fieldBoxRef: i,
  focusedRef: o,
  selectionRef: s,
  selectionDirRef: a,
  inputClassName: l,
  bare: c,
  hasBrowserButton: u,
  syncMirrorScroll: d
}) {
  const [f, h] = oe(!1), [m, g] = oe(0), x = N(!1), v = N(null), y = t && f;
  return lt(() => {
    if (!t) return;
    const w = i.current;
    if (!w || typeof ResizeObserver > "u") return;
    let k = w.getBoundingClientRect().width;
    const S = new ResizeObserver((C) => {
      var M;
      const D = ((M = C[0]) == null ? void 0 : M.contentRect.width) ?? w.getBoundingClientRect().width;
      Math.abs(D - k) <= 0.5 || (k = D, g((T) => T + 1));
    });
    return S.observe(w), () => S.disconnect();
  }, [t, i]), lt(() => {
    if (!t) return;
    const w = r.current;
    if (!w) return;
    const k = () => {
      s.current = Fo(w), a.current = xa(w.selectionDirection);
    };
    if (w instanceof HTMLTextAreaElement) {
      const S = getComputedStyle(w), C = parseFloat(S.lineHeight) || 16, D = (parseFloat(S.paddingTop) || 0) + (parseFloat(S.paddingBottom) || 0), M = w.style.height, T = w.style.overflowY;
      w.style.height = "auto";
      const A = w.scrollHeight;
      w.style.height = M, w.style.overflowY = T, A <= C + D + 1 && (k(), x.current = !0, h(!1));
    } else w.scrollWidth > w.clientWidth + 1 && (k(), x.current = !0, h(!0));
  }, [t, n, y, m, e, l, c, u, r, s, a]), lt(() => {
    if (!t) return;
    const w = r.current;
    if (!(w instanceof HTMLTextAreaElement)) return;
    w.style.height = "auto";
    const k = getComputedStyle(w), S = parseFloat(k.lineHeight) || 16, C = (parseFloat(k.paddingTop) || 0) + (parseFloat(k.paddingBottom) || 0), D = S * Math.max(1, e) + C, M = w.scrollHeight, T = Math.min(D, Math.max(S + C, M));
    w.style.height = `${T}px`, w.style.overflowY = M > D ? "auto" : "hidden", d();
    const A = requestAnimationFrame(d);
    return () => cancelAnimationFrame(A);
  }, [t, y, n, e, l, c, u, d, r]), lt(() => {
    const w = r.current, k = w instanceof HTMLTextAreaElement ? "textarea" : "input", S = v.current;
    if (v.current = k, !t) {
      x.current = !1;
      return;
    }
    if (S === k) return;
    const C = x.current;
    if (x.current = !1, !C || !w || !o.current) return;
    const D = wi(s.current, w.value.length);
    w.focus();
    const M = a.current;
    M === "none" ? w.setSelectionRange(D.start, D.end) : w.setSelectionRange(D.start, D.end, M);
  }, [t, y, n, r, o, s, a]), {
    useTextarea: y,
    isSwapping: () => x.current
  };
}
function Dv({
  menuKey: t,
  menuRef: e,
  anchorRef: n,
  suggestionResult: r,
  searchItems: i,
  searchGroups: o,
  panelWidth: s,
  menuMaxHeight: a,
  renderSuggestion: l,
  onSelectSuggestion: c,
  onDismiss: u
}) {
  const d = r.query ?? "", f = Hi(cn());
  return /* @__PURE__ */ p(
    Du,
    {
      ref: e,
      mode: "inline",
      theme: f,
      hideTrigger: !0,
      morph: !1,
      open: !0,
      anchorRef: n,
      placeholder: "Formula suggestions",
      items: i,
      groups: o,
      browseAll: r.browseAll ?? o.length === 0,
      browseExpanded: r.browseExpanded ?? (o.length > 0 && !r.query),
      expandableGroups: r.expandableGroups ?? !1,
      groupExpandMode: r.groupExpandMode ?? "single",
      highlightOnOpen: r.highlightOnOpen ?? d.trim().length > 0,
      selectedId: r.selectedId,
      query: d,
      panelWidth: r.panelWidth ?? s,
      maxMenuHeight: r.maxMenuHeight ?? a,
      onOpenChange: (h) => {
        h || u();
      },
      onSelect: (h) => {
        const m = r.items.find((g) => g.id === h.id);
        m && c(m);
      },
      renderItem: l ? (h) => {
        const m = r.items.find((g) => g.id === h.id);
        return m ? l(m, {
          checked: r.selectedId === m.id,
          disabled: m.disabled === !0
        }) : h.label;
      } : void 0
    },
    t
  );
}
function Ex({
  ref: t,
  value: e,
  onCommit: n,
  onDraftChange: r,
  onCancel: i,
  onEntryTrigger: o,
  onOpenBrowser: s,
  browserOpen: a,
  suggestions: l,
  onSuggestionApplied: c,
  renderSuggestion: u,
  preview: d,
  decorate: f,
  showPreview: h = !0,
  previewPlacement: m = "below",
  clearDecorationsOnBlur: g = !0,
  blockCommitOnError: x = !0,
  commitOnTab: v = !1,
  containEscape: y = !1,
  wrap: w = !1,
  maxLines: k = 6,
  bare: S = !1,
  leading: C,
  inputStyle: D,
  readOnly: M = !1,
  preserveEntryPrefix: T = !1,
  ariaLabel: A,
  placeholder: E,
  autoFocus: F = !1,
  className: H = "",
  inputClassName: q = "",
  panelWidth: V = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: U = 280,
  onKeyDown: G,
  onSelectionChange: K,
  onEditingDraftChange: pe,
  testId: ie
}) {
  const ye = T ? String(e ?? "").trim() : wr(e), [I, ze] = oe(!1), [_e, Se] = oe(!1), [he, me] = oe(null), [, we] = oe(0), Me = te(() => me(null), []), de = N(null), le = N(null), Ae = N(null), ce = N(null), We = N(null), Oe = N(!1), W = N(a === !0), R = N(!1), X = N(a === !0), Y = N("stay"), xe = N(!1);
  xe.current = I;
  const j = N(!1), J = N(null), be = N(pe);
  be.current = pe;
  const se = Mr(), ue = Bi(), {
    draft: ke,
    setDraft: Je,
    caret: Ge,
    setCaret: qe,
    draftRef: B,
    caretRef: ae,
    selectionRef: Le,
    selectionDirRef: Be,
    savedBrowserCaretRef: Fe,
    lastCommittedDraftRef: tn,
    inputRef: pt,
    emitSelection: nn,
    syncCaret: zt,
    focusAt: Ot,
    applyDraft: ot,
    resetDraft: Rt,
    commitDraft: wt
  } = Ev({
    initial: ye,
    value: e,
    readOnly: M,
    onCommit: n,
    onDraftChange: r,
    onSelectionChange: K,
    cancelRef: Oe,
    clearDismissedDraft: Me,
    preserveEntryPrefix: T
  }), kt = te((_) => {
    pt.current = _;
  }, [pt]);
  fe(() => {
    if (!I && !a) {
      const _ = T ? String(e ?? "").trim() : wr(e);
      Je(_), qe(_.length), Le.current = { start: _.length, end: _.length }, Be.current = "none";
    }
  }, [e, I, T]), fe(() => {
    if (M) {
      ze(!1), xe.current = !1;
      const _ = T ? String(e ?? "").trim() : wr(e);
      Je(_), qe(_.length), Le.current = { start: _.length, end: _.length }, Be.current = "none";
    }
  }, [M, T]), fe(() => {
    if (F && !M) {
      const _ = pt.current;
      if (!_) return;
      _.focus(), _.setSelectionRange(ke.length, ke.length);
    }
  }, []), fe(() => {
    const _ = a === !0;
    W.current = _, X.current && !_ && (me(null), ze(!0), we((Re) => Re + 1)), X.current && !_ && R.current && (R.current = !1, requestAnimationFrame(() => {
      const Re = pt.current;
      if (!Re || !Re.isConnected) return;
      Re.focus();
      const He = Math.min(Fe.current, Re.value.length);
      Re.setSelectionRange(He, He), Le.current = { start: He, end: He }, Be.current = "none", ae.current = He, qe(He), K == null || K({ start: He, end: He, draft: B.current });
    })), X.current = _;
  }, [a]), fe(() => {
    var Re;
    const _ = !M && I ? ke : null;
    J.current !== _ && (J.current = _, (Re = be.current) == null || Re.call(be, _));
  }, [ke, I, M]), fe(() => () => {
    var _;
    J.current !== null && (J.current = null, (_ = be.current) == null || _.call(be, null));
  }, []);
  const hn = te(() => {
    M || !s || (Fe.current = ae.current, W.current = !0, R.current = !0, s());
  }, [s, M]), ft = te((_, Re) => {
    if (M) return B.current;
    const He = B.current, st = pt.current, et = st && st.ownerDocument.activeElement === st ? st.selectionStart ?? ae.current : ae.current, tt = Cv(He, et, _, Re ?? null);
    return B.current = tt.next, ae.current = tt.caret, Le.current = { start: tt.caret, end: tt.caret }, Be.current = "none", Fe.current = tt.caret, Je(tt.next), qe(tt.caret), me(null), tn.current = null, r == null || r(tt.next), K == null || K({ start: tt.caret, end: tt.caret, draft: tt.next }), requestAnimationFrame(() => {
      const Ht = pt.current;
      if (!Ht) return;
      Ht.focus();
      const vt = Math.min(tt.caret, Ht.value.length);
      Ht.setSelectionRange(vt, vt), nn({ start: vt, end: vt }, tt.next);
    }), tt.next;
  }, [nn, r, K, M]);
  Ps(t, () => ({
    insert(_, Re) {
      ft(_, Re ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const _ = pt.current;
        if (!_ || !_.isConnected) return;
        _.focus();
        const Re = Math.min(ae.current, _.value.length);
        _.setSelectionRange(Re, Re);
      });
    },
    getDraft: () => B.current,
    getCaret: () => ae.current,
    getSelection: () => ({ ...Le.current }),
    setDraft(_, Re, He) {
      ot(_, Re, He ?? "none");
    },
    focusAt(_, Re, He) {
      Ot(_, Re, He ?? "none");
    },
    dismissSuggestions() {
      me(B.current);
    },
    moveHighlight(_) {
      var Re;
      (Re = We.current) == null || Re.moveHighlight(_);
    },
    activateHighlighted() {
      var _;
      return ((_ = We.current) == null ? void 0 : _.activateHighlighted()) ?? !1;
    }
  }), [ot, ft, Ot]);
  const Qt = (_) => {
    if (M) return;
    const Re = ft(_.insert, _.replaceRange ?? null);
    c == null || c(_, Re);
  }, qt = Uu(ke, Ge), z = !M && I && !a && !W.current && !_e && he !== ke && l ? l({ draft: ke, caret: Ge, fragment: qt, empty: ke.length === 0 }) : null, ee = je(
    () => ((z == null ? void 0 : z.items) ?? []).map(Tv),
    [z]
  ), $e = je(
    () => ((z == null ? void 0 : z.groups) ?? []).map((_) => ({
      key: _.key,
      label: _.label,
      ..._.count !== void 0 ? { count: _.count } : {}
    })),
    [z]
  ), rt = !!z && ee.length > 0, St = (z == null ? void 0 : z.query) ?? "", Ke = `${(z == null ? void 0 : z.key) ?? ""}:${St}:${ee.map((_) => _.id).join("|")}`, Ve = !M && (I || a) && d ? d(ke) : null, it = Ve == null ? void 0 : Ve.error, It = je(() => !f || M || it || !ke ? [] : g && !I && !a ? [] : Nv(ke, f(ke), { valid: !0 }), [a, g, f, ke, I, it, M]), Ft = It.some((_) => _.kind === "reference"), Vt = !!(Ve != null && Ve.error) && Ve.error === Ve.result, mt = !!Ve && (h || !!Ve.error), Xt = m === "popover" && mt && !rt && !a, On = !!it && (m === "below" ? mt : Xt), Dn = te(() => {
    const _ = pt.current, Re = ce.current, He = Ae.current;
    if (!_ || !Re || !He) return;
    const st = _.scrollLeft || 0, et = _.scrollTop || 0;
    if (Re.style.transform = `translate(${-st}px, ${-et}px)`, _ instanceof HTMLTextAreaElement) {
      const tt = getComputedStyle(He), Ht = (parseFloat(tt.paddingLeft) || 0) + (parseFloat(tt.paddingRight) || 0), vt = Math.max(0, _.clientWidth - Ht);
      vt > 0 && (Re.style.width = `${vt}px`);
    }
  }, []), jn = $v({
    wrap: w,
    maxLines: k,
    draft: ke,
    inputRef: pt,
    fieldBoxRef: le,
    focusedRef: xe,
    selectionRef: Le,
    selectionDirRef: Be,
    inputClassName: q,
    bare: S,
    hasBrowserButton: !!s,
    syncMirrorScroll: Dn
  }), yn = jn.useTextarea;
  lt(() => {
    if (!Ft) return;
    Dn();
    const _ = requestAnimationFrame(Dn);
    return () => cancelAnimationFrame(_);
  }, [Ft, ke, yn, w, I, Dn]);
  const O = (_) => {
    if (M) return;
    const Re = _.target, He = w ? Re.value.replace(/[\r\n]+/g, " ") : Re.value, st = Math.min(Re.selectionStart ?? He.length, He.length), et = Math.min(Re.selectionEnd ?? st, He.length);
    let tt = st;
    if (me(null), tn.current = null, !T && He.startsWith("=")) {
      const vt = He.slice(1), Zt = Math.max(0, Math.min(vt.length, tt - 1));
      B.current = vt, ae.current = Zt, Le.current = { start: Zt, end: Zt }, Be.current = "none", Je(vt), qe(Zt), r == null || r(vt), K == null || K({ start: Zt, end: Zt, draft: vt }), o == null || o(), requestAnimationFrame(() => {
        const Ye = pt.current;
        if (!Ye) return;
        const er = Math.min(Zt, Ye.value.length);
        Ye.setSelectionRange(er, er);
      });
      return;
    }
    tt = Math.max(0, Math.min(He.length, tt));
    const Ht = Math.max(tt, Math.min(He.length, et));
    B.current = He, ae.current = tt, Le.current = { start: tt, end: Ht }, Be.current = xa(Re.selectionDirection), Je(He), qe(tt), r == null || r(He), K == null || K({ start: tt, end: Ht, draft: He });
  }, Ce = (_) => {
    var Re, He, st;
    if (M) {
      _.key === "Escape" && y && _.stopPropagation();
      return;
    }
    if (!(ln(_.nativeEvent) || _e || j.current)) {
      if (G) {
        const et = Fo(_.currentTarget), tt = {
          draft: B.current,
          selection: et,
          suggestionsOpen: rt,
          setDraft: (Ht, vt, Zt) => {
            ot(Ht, vt, Zt ?? "none");
          },
          focusAt: (Ht, vt, Zt) => {
            Ot(Ht, vt, Zt ?? "none");
          },
          dismissSuggestions: () => {
            me(B.current);
          }
        };
        if (G(_, tt) === !0) return;
      }
      if (_.key === "F1" && s) {
        _.preventDefault(), _.stopPropagation(), hn();
        return;
      }
      if (rt) {
        if (_.key === "ArrowDown" || _.key === "ArrowUp") {
          _.preventDefault(), _.stopPropagation(), (Re = We.current) == null || Re.moveHighlight(_.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((_.key === "Enter" || _.key === "Tab") && !_.shiftKey && (He = We.current) != null && He.activateHighlighted()) {
          _.preventDefault(), _.stopPropagation();
          return;
        }
        if (_.key === "Escape") {
          _.preventDefault(), _.stopPropagation(), me(ke);
          return;
        }
      }
      if (_.key === "Enter") {
        if (w && _.shiftKey) {
          _.preventDefault();
          return;
        }
        if (_.preventDefault(), _.stopPropagation(), it && x) return;
        wt("stay");
        return;
      }
      if (_.key === "Tab") {
        const et = _.shiftKey ? "shift-tab" : "tab";
        if (it && x) {
          _.preventDefault();
          return;
        }
        v ? (_.preventDefault(), _.stopPropagation(), wt(et)) : Y.current = et;
        return;
      }
      _.key === "Escape" && (_.preventDefault(), y && _.stopPropagation(), Oe.current = !0, tn.current = null, Rt(), i == null || i(), (st = pt.current) == null || st.blur());
    }
  }, Ee = () => {
    if (jn.isSwapping() || W.current || a === !0) return;
    if (xe.current = !1, ze(!1), me(null), M) {
      Rt();
      return;
    }
    if (Oe.current) {
      Oe.current = !1;
      const st = T ? String(e ?? "").trim() : wr(e);
      B.current = st, ae.current = st.length, Le.current = { start: st.length, end: st.length }, Be.current = "none", Je(st), qe(st.length);
      return;
    }
    if (tn.current === B.current) return;
    const Re = Y.current;
    Y.current = "stay";
    const He = d ? d(B.current) : null;
    He != null && He.error && x || wt(Re);
  }, Ne = S ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Xn("md"), Ue = s ? { paddingRight: `${ue.box + 8}px` } : {}, ct = Ft ? {
    color: "transparent",
    caretColor: (D == null ? void 0 : D.caretColor) ?? (D == null ? void 0 : D.color) ?? "var(--ui-input-text)"
  } : {}, ht = {
    ...D,
    ...Ue,
    ...ct,
    ...yn ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, Qe = {
    ...D,
    ...Ue,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, Ze = yn ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, $t = Ft ? {
    segments: It,
    boxRef: Ae,
    innerRef: ce,
    boxClassName: `${Ne} ${q} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${yn ? "whitespace-pre-wrap" : ""}`,
    boxStyle: Qe,
    innerStyle: Ze
  } : null;
  return /* @__PURE__ */ $(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...ie ? { "data-testid": ie } : {},
      className: `relative inline-flex flex-col gap-1 ${H}`,
      onMouseDown: (_) => {
        _.target !== pt.current && _.preventDefault();
      },
      children: [
        /* @__PURE__ */ p(
          Iv,
          {
            anchorRef: de,
            fieldBoxRef: le,
            leading: C,
            useTextarea: yn,
            bare: S,
            fieldChrome: Ne,
            inputClassName: q,
            fieldInlineStyle: ht,
            mirror: $t,
            input: {
              value: ke,
              readOnly: M,
              ariaLabel: A,
              placeholder: E,
              suggestionsOpen: rt,
              previewError: it,
              previewDescribesError: On,
              errorId: se,
              onChange: O,
              onKeyDown: Ce,
              onKeyUp: zt,
              onClick: zt,
              onSelect: zt,
              onScroll: Dn,
              onCompositionStart: () => {
                j.current = !0, Se(!0), me(null);
              },
              onCompositionEnd: () => {
                j.current = !1, Se(!1), zt();
              },
              onFocus: () => {
                M || (xe.current = !0, ze(!0), me(null), tn.current = null, Oe.current = !1, a !== !0 && (W.current = !1), zt());
              },
              onBlur: Ee
            },
            setInputNode: kt,
            icon: ue,
            showBookButton: !!s,
            readOnly: M,
            onBookClick: hn
          }
        ),
        m === "below" && mt && Ve && /* @__PURE__ */ p(
          Gu,
          {
            preview: Ve,
            errorId: se,
            errorIsResult: Vt,
            placement: "below"
          }
        ),
        /* @__PURE__ */ p(
          Av,
          {
            open: Xt,
            anchorRef: de,
            preview: Ve,
            errorId: se,
            errorIsResult: Vt
          }
        ),
        rt && z && /* @__PURE__ */ p(
          Dv,
          {
            menuKey: Ke,
            menuRef: We,
            anchorRef: de,
            suggestionResult: z,
            searchItems: ee,
            searchGroups: $e,
            panelWidth: V,
            menuMaxHeight: U,
            renderSuggestion: u,
            onSelectSuggestion: Qt,
            onDismiss: () => me(ke)
          }
        )
      ]
    }
  );
}
function Lv(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function Pv(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Ax({
  open: t,
  onClose: e,
  entries: n,
  onInsert: r,
  closeOnInsert: i = !0,
  title: o = "Formula browser",
  icon: s,
  searchPlaceholder: a = "Search functions, references and values…",
  emptyLabel: l = "No matching entries",
  categoryLabels: c,
  categoryOrder: u,
  width: d = "max-w-2xl",
  variant: f = "simple",
  allCategoryLabel: h = "All",
  showInsert: m = !0,
  onReferenceLine: g,
  onCopy: x,
  entryAction: v,
  readOnly: y = !1
}) {
  const [w, k] = oe(""), [S, C] = oe("all"), [D, M] = oe(null), [T, A] = oe(null), E = N(null), F = N(null), H = N(null), q = Mr().replace(/[^a-zA-Z0-9_-]/g, ""), V = je(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), U = je(() => Ju(n, w), [n, w]), G = je(() => Ls(U, V), [V, U]), K = je(() => Ls(n, V), [n, V]), pe = je(
    () => [
      { key: "all", label: h },
      ...K.map((R) => ({ key: R.key, label: R.label }))
    ],
    [K, h]
  ), ie = je(() => {
    const R = { all: U.length };
    for (const X of U) {
      const Y = Zr(X);
      R[Y] = (R[Y] ?? 0) + 1;
    }
    return R;
  }, [U]), ye = je(
    () => S === "all" ? U : U.filter((R) => Zr(R) === S),
    [S, U]
  ), I = je(
    () => ye.find((R) => R.key === D) ?? ye[0] ?? null,
    [D, ye]
  ), ze = I ? ye.findIndex((R) => R.key === I.key) : -1, _e = m && !!g;
  if (fe(() => {
    t && (k(""), C("all"), M(null), A(null));
  }, [t]), fe(() => {
    f === "book" && (!D && ye.length > 0 || D && ye.length > 0 && !ye.some((R) => R.key === D)) && M(ye[0].key);
  }, [D, f, ye]), fe(() => {
    var X, Y;
    if (f !== "book" || ze < 0) return;
    const R = (X = F.current) == null ? void 0 : X.querySelector(`[data-formula-browser-index="${ze}"]`);
    (Y = R == null ? void 0 : R.scrollIntoView) == null || Y.call(R, { block: "nearest" });
  }, [S, w, ze, f]), fe(() => () => {
    H.current && window.clearTimeout(H.current);
  }, []), !t) return null;
  const Se = (R) => {
    R.disabled || r(R) === !1 || i && e();
  };
  if (f === "simple")
    return /* @__PURE__ */ p(
      Eo,
      {
        open: !0,
        onClose: e,
        title: o,
        icon: s,
        width: d,
        footer: /* @__PURE__ */ p(bs, { children: /* @__PURE__ */ p(ar, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ $("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ p(
            "input",
            {
              type: "text",
              value: w,
              onChange: (R) => k(R.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              className: `w-full ${Xn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          G.length === 0 ? /* @__PURE__ */ p("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ p("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: G.map((R) => /* @__PURE__ */ $("section", { "data-formula-browser-group": R.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ p("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: R.label }),
            /* @__PURE__ */ p("ul", { role: "list", className: "flex flex-col gap-0.5", children: R.entries.map((X) => /* @__PURE__ */ p("li", { children: /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                disabled: X.disabled,
                "data-formula-browser-entry": X.key,
                onClick: () => Se(X),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ $("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ p("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: X.label }),
                  X.detail && /* @__PURE__ */ p("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: X.detail }),
                  X.example && /* @__PURE__ */ p("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: X.example })
                ] })
              }
            ) }, X.key)) })
          ] }, R.key)) })
        ] })
      }
    );
  const he = (R) => v ? R.disabled ? "none" : v(R) : Mv(R, { showInsert: m, canReferenceLine: _e }), me = (R) => {
    if (!R) return null;
    const X = he(R);
    if (X === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ p(Aa, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (X === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ p(Aa, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (X === "copy") {
      const Y = T === R.key;
      return {
        kind: "copy",
        label: Y ? "Copied" : "Copy syntax",
        icon: Y ? /* @__PURE__ */ p(hr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ p($l, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, we = (R, X = me(R)) => {
    var Y;
    if (!(!R || !X)) {
      if (X.kind === "insert") {
        if (y || r(R) === !1) return;
        i && e();
        return;
      }
      if (X.kind === "reference") {
        if (y) return;
        g == null || g(), i && e();
        return;
      }
      if (X.kind === "copy") {
        const xe = R.copyText ?? R.insert ?? R.key;
        x ? x(xe, R) : typeof navigator < "u" && ((Y = navigator.clipboard) != null && Y.writeText) && navigator.clipboard.writeText(xe).catch(() => {
        }), A(R.key), H.current && window.clearTimeout(H.current), H.current = window.setTimeout(() => A(null), 1500);
      }
    }
  }, Me = () => {
    var R;
    (R = E.current) == null || R.focus();
  }, de = (R) => {
    M(R.key), Me();
  }, le = (R) => {
    if (ye.length === 0) return;
    const X = ze >= 0 ? ze : 0, Y = Math.max(0, Math.min(ye.length - 1, X + R));
    M(ye[Y].key);
  }, Ae = (R) => {
    if (!ln(R)) {
      if (R.key === "ArrowDown") {
        R.preventDefault(), le(1);
        return;
      }
      if (R.key === "ArrowUp") {
        R.preventDefault(), le(-1);
        return;
      }
      if (R.key === "Home" && R.target === E.current) {
        R.preventDefault(), ye.length > 0 && M(ye[0].key);
        return;
      }
      if (R.key === "End" && R.target === E.current) {
        R.preventDefault(), ye.length > 0 && M(ye[ye.length - 1].key);
        return;
      }
      if (R.key === "Enter") {
        if (R.target.tagName === "BUTTON") return;
        R.preventDefault(), we(I);
      }
    }
  }, ce = (R) => `${q}-row-${R}`, We = (R) => {
    var Y;
    const X = Zr(R);
    return ((Y = pe.find((xe) => xe.key === X)) == null ? void 0 : Y.label) ?? X;
  }, Oe = me(I), W = I ? /* @__PURE__ */ $(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ p("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: We(I) }),
        /* @__PURE__ */ p("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: I.label }),
        I.result && /* @__PURE__ */ p(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${Pv(I.result.tone)}`,
            "data-formula-browser-result": !0,
            children: I.result.text
          }
        ),
        I.detail && /* @__PURE__ */ p("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: I.detail }),
        I.example && /* @__PURE__ */ $(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ p("div", { className: "text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ p("code", { className: "mt-1 block whitespace-pre-wrap break-words font-mono text-[11.5px] leading-snug text-[color:var(--ui-text-strong)]", children: I.example })
            ]
          }
        )
      ]
    }
  ) : /* @__PURE__ */ p(
    "div",
    {
      className: "flex min-h-0 flex-col items-center justify-center overflow-y-auto border-t border-[color:var(--ui-border)] p-4 text-center md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: /* @__PURE__ */ p("p", { className: "text-[11.5px] text-[color:var(--ui-text-faint)]", children: "Select an entry to see details." })
    }
  );
  return /* @__PURE__ */ p(
    Eo,
    {
      open: !0,
      onClose: e,
      title: o,
      icon: s,
      width: d,
      footer: /* @__PURE__ */ p(bs, { children: /* @__PURE__ */ $("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ $("div", { className: "hidden min-w-0 flex-1 items-center gap-3 text-[10.5px] text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ $("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ $("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↵" }),
            " ",
            m ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ $("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ $("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ p(ar, { variant: "ghost", onClick: e, children: "Close" }),
          Oe && /* @__PURE__ */ $(
            ar,
            {
              variant: "hero",
              onClick: () => we(I, Oe),
              disabled: y && Oe.kind !== "copy",
              "data-formula-browser-action": Oe.kind,
              children: [
                Oe.icon,
                " ",
                Oe.label
              ]
            }
          )
        ] })
      ] }) }),
      children: /* @__PURE__ */ $(
        "div",
        {
          className: "flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none",
          "data-formula-browser": !0,
          "data-formula-browser-variant": "book",
          onKeyDown: Ae,
          children: [
            /* @__PURE__ */ $("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ p(
                "input",
                {
                  ref: E,
                  className: `${Xn("md")} w-full`,
                  value: w,
                  onChange: (R) => {
                    k(R.target.value), C("all"), M(null), A(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${q}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": ze >= 0 ? ce(ze) : void 0,
                  autoFocus: !0,
                  spellCheck: !1,
                  "data-formula-browser-search": !0
                }
              ),
              /* @__PURE__ */ p("div", { className: "mt-2 md:hidden", children: /* @__PURE__ */ p(
                "select",
                {
                  value: S,
                  onChange: (R) => C(R.target.value),
                  "aria-label": "Formula browser category",
                  className: `${Xn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: pe.map((R) => /* @__PURE__ */ $("option", { value: R.key, children: [
                    R.label,
                    " (",
                    ie[R.key] ?? 0,
                    ")"
                  ] }, R.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ $("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              ye.length,
              " ",
              ye.length === 1 ? "result" : "results",
              w.trim() ? ` for ${w.trim()}` : ""
            ] }),
            /* @__PURE__ */ $("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ p(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: pe.map((R) => {
                    const X = S === R.key;
                    return /* @__PURE__ */ $(
                      "button",
                      {
                        type: "button",
                        onClick: () => C(R.key),
                        "aria-pressed": X,
                        "data-formula-browser-category": R.key,
                        className: `flex h-8 shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${X ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ p("span", { className: "truncate", children: R.label }),
                          /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: ie[R.key] ?? 0 })
                        ]
                      },
                      R.key
                    );
                  })
                }
              ),
              /* @__PURE__ */ p(
                "div",
                {
                  ref: F,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${q}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: ye.length === 0 ? /* @__PURE__ */ $("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ p("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: w.trim() ? `No matches for “${w.trim()}”.` : l }),
                    w.trim() && /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          k(""), C("all"), M(null), A(null), Me();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : ye.map((R, X) => {
                    var J, be;
                    const Y = (I == null ? void 0 : I.key) === R.key, xe = R.summary ?? ((J = R.result) == null ? void 0 : J.text) ?? "", j = R.summaryTone ?? ((be = R.result) == null ? void 0 : be.tone) ?? "normal";
                    return /* @__PURE__ */ $(
                      "button",
                      {
                        type: "button",
                        id: ce(X),
                        role: "option",
                        "aria-selected": Y,
                        disabled: R.disabled,
                        "data-formula-browser-row": R.key,
                        "data-formula-browser-index": X,
                        "data-formula-browser-entry": R.key,
                        onClick: () => de(R),
                        onDoubleClick: () => we(R),
                        className: `flex h-[34px] w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${Y ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
                        children: [
                          /* @__PURE__ */ p(
                            "span",
                            {
                              className: "min-w-0 flex-1 truncate font-mono text-[12px] text-[color:var(--ui-text-strong)]",
                              title: R.label,
                              children: R.label
                            }
                          ),
                          xe && /* @__PURE__ */ p(
                            "span",
                            {
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${Lv(j)}`,
                              title: xe,
                              children: xe
                            }
                          )
                        ]
                      },
                      R.key
                    );
                  })
                }
              ),
              W
            ] })
          ]
        }
      )
    }
  );
}
export {
  gn as ALL_COLUMNS_PRESET_ID,
  oi as ALL_COLUMNS_PRESET_NAME,
  jt as Button,
  Bb as CardSection,
  Ys as CheckMark,
  nc as Checkbox,
  wb as Checklist,
  $b as ChromeHeader,
  Ib as ContentRow,
  ub as ContextMenu,
  fb as ContextMenuDivider,
  db as ContextMenuItem,
  hb as ContextMenuSub,
  va as DATE_TIME_SUPPORTED_OPERATORS,
  qy as DEFAULT_STAT_EXCLUDED_ROLES,
  Au as DRAG_ACTIVATION_DISTANCE,
  mf as DROPDOWN_MAX_HEIGHT,
  xb as DatePicker,
  mb as DialogProvider,
  iy as DragGrip,
  jr as DropdownItem,
  qi as DropdownMenu,
  fc as DropdownSubmenu,
  Gs as DropdownThemeContext,
  Gg as FONTS,
  Sb as FloatingChrome,
  bb as FloatingToggle,
  Qg as FontMenu,
  Ob as FormatToolbar,
  Ax as FormulaBrowserDialog,
  Ex as FormulaInput,
  Cy as GLIDE_COLUMN_STORE_PREFIX,
  ga as GLIDE_COLUMN_STORE_VERSION,
  yx as GhostValueText,
  Hy as GlideColumnManagerDialog,
  ax as GlideViewMenu,
  nt as IS_COARSE,
  ef as IS_TOUCH_CAPABLE,
  th as ItemManagerDropdown,
  yb as LongPressMenuProvider,
  fr as MORPH_EASE,
  an as MORPH_MS,
  _s as MORPH_OPACITY_MS,
  ji as MenuHighlightContext,
  cc as MenuSearchContext,
  Eo as Modal,
  bs as ModalFooter,
  ar as ModalFooterButton,
  Kb as MorphActionField,
  cy as MorphSearchField,
  tc as NO_SELECTION_IDS,
  Fb as NumberInput,
  Hb as PickerField,
  eb as PopoutWindowContext,
  zb as RICH_TEXT_STATE_IDLE,
  kb as RadioList,
  Jg as RichTextEditor,
  ty as SCRUB_PX_PER_STEP,
  Du as SearchMenu,
  Rb as SectionHeader,
  Ab as Seg,
  To as SelectionCheck,
  ec as SelectionContext,
  ic as SelectionFooter,
  px as SelectionStatsBar,
  Db as StructureControls,
  ea as SubmenuContext,
  cb as TAB_PILL,
  Mh as TB_BTN,
  io as TB_BTN_ICON,
  Th as TB_DANGER,
  vc as TB_DIVIDER,
  Eh as TB_INPUT,
  Eb as TB_NUM,
  Rh as TB_PICKER,
  Cb as TB_ROW_LABEL,
  Ah as TB_SEG,
  Nb as TB_TOGGLE,
  Tb as TB_TOGGLE_OFF,
  Mb as TB_TOGGLE_ON,
  rc as TabFace,
  ab as ThemeProvider,
  lb as ThemeScope,
  Lg as Token,
  Dg as TokenChipView,
  Hg as TokenCompounds,
  oo as ToolButton,
  sr as Tooltip,
  kr as ZOOM_FROM,
  Qb as activeGlideColumnPresetId,
  pv as addClockMinutes,
  qu as applyCalendarOffset,
  Xb as applyGlideColumnPreset,
  Fu as buildEditCommitBatch,
  my as buildSearchMenuRows,
  Iy as builtInAllColumnsPreset,
  xf as buttonCloudOf,
  uy as canEditRecordItem,
  pa as clampNumber,
  Vu as clockMinutes,
  cf as cloneOverlayClose,
  ne as coarsePx,
  lx as commitEditOperation,
  fy as composeEditedMultiText,
  Jy as computeSelectionStats,
  nv as computeSelectionStatsChunked,
  Ef as countHidden,
  Gy as countReducer,
  Tx as createCatalogSuggestionProvider,
  xx as createClockAdapter,
  bx as createDateAdapter,
  wx as createDurationAdapter,
  cx as createEditSession,
  vl as defaultGlideColumnLayout,
  fx as defaultSelectionStatReducers,
  rv as defaultSelectionStatView,
  Gb as deleteGlideColumnPreset,
  Pi as editCellKey,
  ex as emptyGlideColumnStore,
  cl as enterTarget,
  Pb as escapeHtml,
  hv as formatClockTime,
  vv as formatDateTimeOperator,
  vx as formatDateValue,
  mv as formatDurationValue,
  yl as formatPickerValues,
  Zr as formulaCatalogCategory,
  Ls as formulaCatalogGroups,
  Nv as formulaDecorationSegments,
  Uu as formulaFragmentAt,
  ff as frameFromParts,
  Hs as getCoarseScale,
  Wi as getDropdownClasses,
  ob as getHardwareKeyboard,
  ib as getLastPointerType,
  sv as ghostCanReset,
  gx as ghostOriginLabel,
  ov as ghostPresentation,
  av as ghostResetLabel,
  iv as ghostValue,
  mx as ghostValueFromLayer,
  $y as glideColumnPresetList,
  Ey as glideColumnReorderTargetIndex,
  rx as glideColumnStoreKey,
  ai as glideColumnZoneKeys,
  Li as glideColumnZoneOfKey,
  Ty as glideColumnZones,
  Py as glidePresetNameError,
  zy as glidePresetWidths,
  Zb as groupGlideColumns,
  $a as groupSelectionState,
  wy as hasPickerMatch,
  Xn as inputCls,
  Cv as insertFormulaText,
  oy as isDragActivated,
  ox as isGlideCellSelectable,
  ln as isImeConfirm,
  fh as isInteractiveElement,
  qr as isLinkedBoundary,
  tb as isPhoneViewport,
  gs as isTouchLike,
  Bu as iterateSelectionCells,
  Is as lastPickerSegment,
  As as linkedParentOf,
  py as matchSearchItem,
  ev as maxReducer,
  Qy as meanReducer,
  ux as medianReducer,
  Gl as menuAttributesOf,
  Hi as menuThemeOf,
  Zy as minReducer,
  qb as moveGlideColumn,
  Og as nearestChainEdge,
  pl as nearestDragTarget,
  Hl as nearestOverlayOrigin,
  Ay as nextGlideColumnMove,
  zu as normalizeEditOperation,
  ya as normalizeGlideColumnSpecs,
  Tu as normalizeSpaces,
  jl as observeFrame,
  xn as orderByCatalogue,
  Ur as overlayMorphEnabled,
  uv as parseCalendarOffset,
  fv as parseClockInput,
  cv as parseDateInput,
  ba as parseDurationInput,
  tx as parseGlideColumnStore,
  hy as parseSearchTags,
  yv as parseTypedMathInput,
  by as pickerCommittedKeys,
  dr as pickerItemKey,
  Lu as pickerItemLabel,
  yy as pickerSegments,
  kx as planDateTimeEntry,
  Cx as planDateTimeMath,
  Nx as planDateTimeMathAcrossTargets,
  Sx as planDateTimePaste,
  Wy as planEditOperation,
  lf as playOverlayClose,
  af as playOverlayOpen,
  ll as preprocessTokenHtml,
  Dy as presetListFor,
  Sv as previewTypedMath,
  tv as rangeReducer,
  Tr as readFrame,
  ix as remapGlideSpan,
  Jb as renameGlideColumnPreset,
  Ry as reorderGlideColumn,
  Yb as resetGlideColumnOrder,
  Fg as resolveCompoundArrow,
  Mv as resolveFormulaBrowserAction,
  In as resolveGlideColumns,
  br as resolvePickerSegment,
  gl as resolvePickerText,
  dy as resolveRecordEdit,
  jb as revealGlideColumns,
  Zn as revealRowInScroller,
  df as safeAreaInsets,
  or as sameSelection,
  Rg as sanitizeRichText,
  Ub as saveGlideColumnPreset,
  ny as scrubbedValue,
  Ju as searchFormulaCatalog,
  Fy as searchGlideColumns,
  $u as searchMenuContent,
  bf as segModeOf,
  Yy as selectionStatsRanges,
  nx as serializeGlideColumnStore,
  nb as setCoarseScale,
  Vb as setGlideColumnFrozen,
  Ia as setSelected,
  My as showAllGlideColumns,
  _b as snapshotGlideColumnLayout,
  Mx as splitFormulaEntry,
  ey as steppedValue,
  wr as stripFormulaEntryPrefix,
  Lb as stripRichText,
  Ig as stripTokenWrappers,
  Xy as sumReducer,
  Wb as toggleGlideColumn,
  Tf as toggleSelected,
  Gn as tokenChainAt,
  Vr as tokenChainAtBoundary,
  Pg as tokenIndexAt,
  Di as tokenKey,
  zg as tokenLinkFlags,
  Bg as tokenSpaceMarkerRanges,
  dx as uniqueCountReducer,
  ky as unknownPickerValues,
  rb as useCoarse,
  _o as useCoarseItemTap,
  Mt as useCoarseScale,
  ur as useCoarseSize,
  Fi as useCurrentDocument,
  Ko as useCurrentWindow,
  pb as useDialog,
  Ws as useDropdownPosition,
  Xs as useDropdownTheme,
  hx as useGlideSelectionStats,
  sb as useHardwareKeyboard,
  pc as useInputSize,
  Zs as useItemSize,
  cn as useKitTheme,
  tf as useLastPointerType,
  gb as useLongPressOptOut,
  ta as useMenuHighlight,
  Xf as useMenuSearch,
  Ki as useOverlayMorph,
  Ks as usePopoutWindow,
  Dr as usePortalTarget,
  Xl as useRevealRowOnOpen,
  Zl as useSelection,
  Af as useSelectionContext,
  Nh as useSlidingPill,
  vb as useTouchMode,
  ay as useVerticalDragReorder,
  sy as verticalDragTransforms,
  uf as visualViewportBox,
  sx as withGlideCellSelectable
};
