"use client";
var td = Object.defineProperty;
var nd = (t, e, n) => e in t ? td(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var ni = (t, e, n) => nd(t, typeof e != "symbol" ? e + "" : e, n);
import { jsx as p, jsxs as R, Fragment as At } from "react/jsx-runtime";
import Tt, { useContext as Hn, createContext as _n, useState as se, useEffect as ce, useRef as M, useCallback as ee, useLayoutEffect as at, useMemo as je, useId as Mr, useImperativeHandle as Ps } from "react";
import * as kt from "@radix-ui/react-dropdown-menu";
import { Minus as rd, Check as fr, Search as No, X as $r, Pencil as od, CopyPlus as Ml, Trash2 as ps, RotateCcw as eo, Plus as Ki, ChevronRight as Si, ChevronLeft as El, ArrowUp as id, ArrowDown as sd, ChevronDown as Pn, Underline as ad, Strikethrough as ld, RemoveFormatting as cd, Link as ud, ChevronUp as dd, GripVertical as fd, Info as hd, Anchor as pd, Eye as vi, Lock as md, PinOff as gd, Pin as yd, Columns3 as Tl, Copy as Al, BookOpen as vd, CornerDownLeft as Ma } from "lucide-react";
import { computePosition as bd, offset as Rl, flip as Il, shift as $l, size as xd, useFloating as wd, autoUpdate as kd } from "@floating-ui/react-dom";
import * as gr from "@radix-ui/react-dialog";
import { createPortal as zo, flushSync as Sd } from "react-dom";
import { mergeAttributes as Cd, ReactNodeViewRenderer as Nd, NodeViewWrapper as Md, useEditor as Ed, EditorContent as Td } from "@tiptap/react";
import { PluginKey as $n, Plugin as jn, Selection as Yr, TextSelection as an, NodeSelection as pn, AllSelection as Ad } from "@tiptap/pm/state";
import { DecorationSet as yo, Decoration as Dl } from "@tiptap/pm/view";
import Rd from "@tiptap/starter-kit";
import Id from "@tiptap/extension-placeholder";
import { TextStyle as $d, FontFamily as Dd, FontSize as Ld } from "@tiptap/extension-text-style";
import Pd from "@tiptap/extension-color";
import zd from "@tiptap/extension-link";
import Od from "@tiptap/extension-underline";
import Fd from "@tiptap/suggestion";
import { Mention as Bd } from "@tiptap/extension-mention";
import { createRoot as Kd } from "react-dom/client";
const Hd = "[data-modal-stack]", _d = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', ms = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', jd = 2, Wd = 4, Ci = /* @__PURE__ */ new WeakMap();
function Ni(t) {
  if (!t || typeof t != "object") return !1;
  const e = t;
  return e.nodeType === 1 && typeof e.closest == "function" && typeof e.querySelectorAll == "function" && !!e.ownerDocument;
}
function wn(t) {
  if (!Ni(t)) return !1;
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
  if (!wn(t) || !t.isConnected) return !1;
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
function mr(t, e) {
  if (!Jn(t)) return !1;
  try {
    t.focus();
  } catch {
    return !1;
  }
  return e.activeElement === t;
}
function Mo(t) {
  if (!wn(t) || !t.isConnected) return { next: [], prev: [] };
  const e = t.ownerDocument, n = Array.from(e.querySelectorAll(ms)).filter((i) => wn(i) && i !== t && !t.contains(i) && Jn(i)), r = [], o = [];
  for (const i of n) {
    const s = t.compareDocumentPosition(i);
    s & Wd ? r.push(i) : s & jd && o.unshift(i);
  }
  return { next: r, prev: o };
}
function qd(t) {
  let e = null;
  if (Ni(t))
    e = t;
  else if (t && typeof t == "object") {
    const r = t.parentElement;
    Ni(r) && (e = r);
  }
  if (!e) return null;
  const n = e.closest(_d);
  return wn(n) ? n : wn(e) ? e : null;
}
function Vd(t) {
  return Ci.get(t);
}
function Yd() {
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
function Oo(t) {
  let e = t ? Vd(t) : void 0;
  if (e || (e = Yd(), t && Ci.set(t, e)), !t || typeof t.addEventListener != "function" || e.installed) return e;
  e.installed = !0;
  const n = (a) => ({
    el: a,
    seq: ++e.seq,
    ...Mo(a)
  }), r = (a) => {
    e.lastRestore = null;
    const l = qd(a.target);
    e.pointer = l ? n(l) : null;
  }, o = (a) => {
    const l = a.target;
    wn(l) && l !== t.body && (e.lastRestore = null, e.focused = n(l));
  }, i = () => Ud(t);
  t.addEventListener("pointerdown", r, !0), t.addEventListener("click", r, !0), t.addEventListener("focusin", o, !0);
  const s = t.defaultView;
  return s == null || s.addEventListener("pagehide", i), s == null || s.addEventListener("beforeunload", i), e.cleanup = () => {
    t.removeEventListener("pointerdown", r, !0), t.removeEventListener("click", r, !0), t.removeEventListener("focusin", o, !0), s == null || s.removeEventListener("pagehide", i), s == null || s.removeEventListener("beforeunload", i);
  }, e;
}
function Ud(t) {
  var n;
  if (!t) return;
  const e = Ci.get(t);
  if (e)
    try {
      (n = e.cleanup) == null || n.call(e);
    } finally {
      e.cleanup = null, e.installed = !1, e.pointer = null, e.focused = null, e.lastRestore = null, Ci.delete(t);
    }
}
typeof document < "u" && Oo(document);
function Jd(t, e) {
  var d, f;
  const n = Oo(t), r = (h) => wn(h) && wn(e) && e.contains(h), o = wn(t.activeElement) && !r(t.activeElement) ? t.activeElement : null, i = o && Jn(o) ? o : null, s = o ? ((d = n.focused) == null ? void 0 : d.el) === o ? n.focused.seq : ((f = n.pointer) == null ? void 0 : f.el) === o ? n.pointer.seq : 0 : 0, a = [n.pointer, n.focused].filter((h) => !!h && !r(h.el)).sort((h, m) => m.seq - h.seq)[0];
  let l = null, c = [], u = [];
  return a && a.seq > s ? Jn(a.el) ? (l = a.el, { next: c, prev: u } = Mo(l)) : (c = a.next, u = a.prev) : i ? (l = i, { next: c, prev: u } = Mo(l)) : a && (c = a.next, u = a.prev), { doc: t, opener: l, next: c, prev: u, openSeq: ++n.openSeq };
}
function Gd(t, e) {
  const n = t.doc, r = Oo(n), o = wn(n.activeElement) ? n.activeElement : null, i = !!o && Ni(e) && e.contains(o), s = o && !i && Jn(o) ? o : null;
  if (s) {
    const f = r.lastRestore;
    if (!(!!f && f.el === s && t.openSeq < f.openSeq)) return "kept";
  }
  const a = (f) => (r.lastRestore = { el: f, openSeq: t.openSeq }, "restored");
  if (mr(t.opener, n)) return a(t.opener);
  for (const f of t.next)
    if (mr(f, n)) return a(f);
  for (const f of t.prev)
    if (mr(f, n)) return a(f);
  const l = Array.from(n.querySelectorAll(Hd)).filter((f) => wn(f) && f.getAttribute("data-state") === "open" && !!f.ownerDocument && f.ownerDocument === n), c = l[l.length - 1] ?? null;
  if (c) {
    const f = Array.from(c.querySelectorAll(ms)).find(Jn) ?? null;
    if (mr(f, n)) return a(f);
    if (Jn(c) && mr(c, n)) return a(c);
  }
  const u = n.querySelector('main, [role="main"]');
  if (wn(u) && Jn(u)) {
    if (mr(u, n)) return a(u);
    const f = u.hasAttribute("tabindex");
    f || u.setAttribute("tabindex", "-1");
    let h = !1;
    try {
      u.focus(), h = n.activeElement === u;
    } catch {
      h = !1;
    }
    if (h)
      return f || u.addEventListener("blur", () => u.removeAttribute("tabindex"), { once: !0 }), a(u);
    f || u.removeAttribute("tabindex");
  }
  const d = Array.from(n.querySelectorAll(ms)).find(Jn) ?? null;
  return mr(d, n) ? a(d) : "none";
}
const zs = _n(null), Xd = zs.Provider;
function Qd({ value: t, children: e }) {
  return t != null && t.document && Oo(t.document), /* @__PURE__ */ p(Xd, { value: t, children: e });
}
const Qv = Object.assign(zs, {
  Provider: Qd
});
function Os() {
  const t = Hn(zs);
  return t != null && t.document && Oo(t.document), t;
}
function Dr() {
  const t = Os();
  return t ? t.document.body : null;
}
function Fo() {
  const t = Os();
  return t ? t.document : typeof document < "u" ? document : null;
}
function Bo() {
  return Os() ?? (typeof window < "u" ? window : null);
}
const lo = typeof window < "u", rt = lo && window.matchMedia("(pointer: coarse)").matches, Zd = lo && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Zv() {
  return lo && window.matchMedia("(max-width: 600px)").matches;
}
let Hi = 0.5;
const Eo = /* @__PURE__ */ new Set();
function eb(t) {
  Hi = Math.max(0, Math.min(1, t)), Eo.forEach((e) => e());
}
function Ll() {
  return Hi;
}
function tb() {
  const [, t] = se(0);
  return ce(() => {
    const e = () => t((n) => n + 1);
    return Eo.add(e), () => {
      Eo.delete(e);
    };
  }, []), rt && Hi > 0;
}
function Ct() {
  const [, t] = se(0);
  return ce(() => {
    const e = () => t((n) => n + 1);
    return Eo.add(e), () => {
      Eo.delete(e);
    };
  }, []), Hi;
}
function ne(t, e, n) {
  return rt ? Math.round(t + (e - t) * n) : t;
}
function cr(t, e) {
  const n = Ct();
  return rt && n > 0 ? {
    padding: `${ne(t.py, e.py, n)}px ${ne(t.px, e.px, n)}px`,
    fontSize: `${ne(t.fs, e.fs, n)}px`
  } : { padding: `${t.py}px ${t.px}px`, fontSize: `${t.fs}px` };
}
function Ko() {
  const t = Ct(), e = rt && t > 0;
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
lo && window.addEventListener("pointerdown", (t) => {
  _r = t.pointerType, ys.forEach((e) => e());
}, !0);
function nb() {
  return _r;
}
function ef() {
  const [, t] = se(0), e = M(_r);
  return ce(() => {
    const n = () => {
      e.current !== _r && (e.current = _r, t((r) => r + 1));
    };
    return ys.add(n), () => {
      ys.delete(n);
    };
  }, []), _r;
}
const Pl = ["(any-hover: hover)", "(any-pointer: fine)"];
function zl() {
  return lo ? Pl.some((t) => window.matchMedia(t).matches) : !1;
}
let Mi = zl();
const vs = /* @__PURE__ */ new Set();
function Ea(t) {
  Mi !== t && (Mi = t, vs.forEach((e) => e()));
}
var Nl;
if (lo) {
  const t = () => Ea(zl());
  for (const s of Pl) {
    const a = window.matchMedia(s);
    (Nl = a.addEventListener) == null || Nl.call(a, "change", t);
  }
  window.addEventListener("focus", t), document.addEventListener("visibilitychange", t);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && t();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || Ea(!0));
  });
  let n = null, r = null;
  const o = "__penClick", i = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (s) => {
    s.pointerType !== "pen" || s.button !== 0 || (n = { x: s.clientX, y: s.clientY });
  }, !0), window.addEventListener("pointerup", (s) => {
    if (s.pointerType !== "pen") return;
    const a = n;
    if (n = null, !a || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 8) return;
    const l = s.target;
    if (!l || !l.isConnected) return;
    if (l instanceof HTMLInputElement && i.has(l.type)) {
      try {
        l.showPicker();
      } catch {
      }
      return;
    }
    const c = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    c[o] = !0, r = { x: s.clientX, y: s.clientY, time: Date.now() }, l.dispatchEvent(c);
  }, !0), window.addEventListener("click", (s) => {
    s[o] || r && Date.now() - r.time < 1e3 && Math.hypot(s.clientX - r.x, s.clientY - r.y) < 12 && (s.preventDefault(), s.stopPropagation());
  }, !0);
}
function rb() {
  return Mi;
}
function ob() {
  const [, t] = se(0);
  return ce(() => {
    const e = () => t((n) => n + 1);
    return vs.add(e), () => {
      vs.delete(e);
    };
  }, []), Mi;
}
const ln = 220, dr = "cubic-bezier(0.32, 0.72, 0, 1)", Fs = 170, kr = 0.94, tf = ["data-theme", "data-mode", "data-accent", "data-surface", "data-context"];
function Ol(t) {
  if (!t || t === "none") return [1, 0, 0, 1, 0, 0];
  const e = t.match(/^matrix\(([^)]+)\)$/);
  if (!e) return [1, 0, 0, 1, 0, 0];
  const n = e[1].split(",").map(Number);
  return n.length !== 6 || n.some((r) => !Number.isFinite(r)) ? [1, 0, 0, 1, 0, 0] : n;
}
function Fl(t) {
  if (!t || t === "none") return !0;
  const [e, n, r, o, i, s] = Ol(t);
  return Math.abs(e - 1) < 5e-4 && Math.abs(n) < 5e-4 && Math.abs(r) < 5e-4 && Math.abs(o - 1) < 5e-4 && Math.abs(i) < 5e-4 && Math.abs(s) < 5e-4;
}
function vo(t) {
  if (!t) return null;
  try {
    const e = t();
    return e ? { left: e.left, top: e.top, width: e.width, height: e.height } : null;
  } catch {
    return null;
  }
}
function nf(t) {
  const e = t.offsetWidth, n = t.offsetHeight;
  if (e <= 0 && n <= 0) return null;
  const r = getComputedStyle(t);
  if (r.visibility === "hidden") return null;
  const o = t.getBoundingClientRect();
  if (o.width <= 0 && o.height <= 0) return null;
  const [i, s, a, l, c, u] = Ol(r.transform), d = r.transformOrigin.split(" ").map(parseFloat), f = Number.isFinite(d[0]) ? d[0] : 0, h = Number.isFinite(d[1]) ? d[1] : 0, m = f - (i * f + a * h) + c, g = h - (s * f + l * h) + u;
  return {
    left: o.left - m,
    top: o.top - g,
    width: e,
    height: n
  };
}
function rf(t) {
  const e = t.parentElement, n = {};
  let r = e;
  for (; r && r !== t.ownerDocument.documentElement; ) {
    for (const o of tf)
      !(o in n) && r.hasAttribute(o) && (n[o] = r.getAttribute(o) ?? "");
    r = r.parentElement;
  }
  return {
    ancestorClass: (e == null ? void 0 : e.getAttribute("class")) ?? "",
    ancestorAttrs: n
  };
}
function es(t, e) {
  if (!t.isConnected) return null;
  const n = nf(t);
  if (!n) return null;
  const r = getComputedStyle(t), o = parseFloat(r.opacity), i = Array.from(t.querySelectorAll("input, textarea")).map((a, l) => {
    const c = a, u = a.tagName === "INPUT" && (c.type === "checkbox" || c.type === "radio");
    return {
      index: l,
      value: a.value,
      ...u ? { checked: c.checked } : {}
    };
  }), s = rf(t);
  return {
    rect: n,
    transform: r.transform || "none",
    opacity: Number.isFinite(o) ? o : 1,
    transformOrigin: r.transformOrigin,
    anchor: e,
    ancestorClass: s.ancestorClass,
    ancestorAttrs: s.ancestorAttrs,
    fields: i,
    scroll: []
  };
}
function of(t, e, n) {
  if (n.size === 0) return e;
  const r = Array.from(t.querySelectorAll("*")), o = [];
  for (const [i, s] of n) {
    if (!s.top && !s.left) continue;
    const a = i === t ? -1 : r.indexOf(i);
    (a >= 0 || i === t) && o.push({ index: a, top: s.top, left: s.left });
  }
  return o.length ? { ...e, scroll: o } : e;
}
function Bl(t, e) {
  return `translate(${e.left - t.left}px, ${e.top - t.top}px) scale(${e.width / t.width}, ${e.height / t.height})`;
}
function Ur(t) {
  return t === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ei(t, e, n, r) {
  const o = ++t.current, i = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = Bl(i, n), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === o && (e.style.transition = `transform ${ln}ms ${dr}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        t.current === o && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, ln + 80));
    });
  });
}
function Kl(t, e) {
  const n = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: n < t.left ? 0 : n > t.left + t.width ? 1 : 0.5,
    y: r < t.top ? 0 : r > t.top + t.height ? 1 : 0.5
  };
}
function Hl(t, e) {
  const n = (e == null ? void 0 : e()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = t.getBoundingClientRect();
  return Kl({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function sf(t, e, n, r) {
  const o = ++t.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${kr})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    t.current === o && requestAnimationFrame(() => {
      if (t.current !== o) return;
      const i = Hl(e, n);
      e.style.transformOrigin = `${i.x * 100}% ${i.y * 100}%`, e.style.transition = `transform ${ln}ms ${dr}, opacity ${Fs}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        t.current === o && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, ln + 60);
    });
  });
}
function af(t, e, n, r) {
  const o = ++t.current, i = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = getComputedStyle(e), a = parseFloat(s.opacity), l = !Fl(s.transform) || Number.isFinite(a) && a < 0.999, c = Hl(e, n);
  e.style.transition = `transform ${ln}ms ${dr}, opacity ${Fs}ms ease`, l || (e.style.transformOrigin = `${c.x * 100}% ${c.y * 100}%`), e.style.transform = l ? `matrix(${kr}, 0, 0, ${kr}, 0, 0)` : `scale(${kr})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    t.current === o && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      t.current !== o || e.isConnected || (e.style.transition = i.transition, e.style.transform = i.transform, e.style.transformOrigin = i.transformOrigin, e.style.opacity = i.opacity, e.style.pointerEvents = i.pointerEvents, e.style.visibility = i.visibility);
    }));
  }, ln + 60);
}
function lf(t, e, n, r) {
  const o = t.cloneNode(!0), i = t.getBoundingClientRect(), s = r ?? null, a = s ? s.rect : i.width > 0 || i.height > 0 ? i : n ?? i, l = { left: a.left, top: a.top, width: a.width, height: a.height };
  let c = (s == null ? void 0 : s.anchor) ?? null;
  !c && (!s || t.isConnected) && (c = vo(e));
  const u = c ? Kl({ left: l.left, top: l.top, width: l.width, height: l.height }, c) : { x: 0.5, y: 0.5 }, d = s ? s.opacity : 1, f = s ? !Fl(s.transform) || Number.isFinite(d) && d < 0.999 : !1;
  o.setAttribute("data-morph-clone", ""), o.setAttribute("aria-hidden", "true"), o.style.pointerEvents = "none", o.style.position = "fixed", o.style.left = `${l.left}px`, o.style.top = `${l.top}px`, o.style.margin = "0", o.style.visibility = "visible", o.style.transition = "none", s && (o.style.width = `${l.width}px`, o.style.height = `${l.height}px`, o.style.boxSizing = "border-box"), s && f ? (o.style.transformOrigin = s.transformOrigin, o.style.transform = s.transform, o.style.opacity = String(Number.isFinite(d) ? d : 1)) : (o.style.transformOrigin = `${u.x * 100}% ${u.y * 100}%`, o.style.transform = "none", o.style.opacity = s ? String(Number.isFinite(d) ? d : 1) : "");
  const h = t.ownerDocument, m = h.createElement("div");
  if (m.setAttribute("data-morph-clone-shell", ""), m.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;", s != null && s.ancestorClass && m.setAttribute("class", s.ancestorClass), s != null && s.ancestorAttrs)
    for (const [g, x] of Object.entries(s.ancestorAttrs)) m.setAttribute(g, x);
  if (m.appendChild(o), h.body.appendChild(m), s) {
    const g = Array.from(o.querySelectorAll("*"));
    for (const v of s.scroll) {
      const y = v.index === -1 ? o : g[v.index];
      y && (y.scrollTop = v.top, y.scrollLeft = v.left);
    }
    const x = o.querySelectorAll("input, textarea");
    for (const v of s.fields) {
      const y = x[v.index];
      y && (v.checked !== void 0 ? y.checked = v.checked : y.value = v.value);
    }
  }
  o.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      o.isConnected && (o.style.transition = `transform ${ln}ms ${dr}, opacity ${Fs}ms ease`, o.style.transform = f ? `matrix(${kr}, 0, 0, ${kr}, 0, 0)` : `scale(${kr})`, o.style.opacity = "0", window.setTimeout(() => {
        o.isConnected && o.remove(), m.isConnected && m.remove();
      }, ln + 60));
    });
  });
}
function Ho(t) {
  const e = M(null), [n, r] = se(!1), o = M(null), i = M(null), s = M(null), a = M(/* @__PURE__ */ new Map()), l = M(!1), c = M(0), u = ee((y) => {
    if (t.ref && (t.ref.current = y), y) {
      c.current = 0, e.current = y, l.current = !1, i.current = null, a.current.clear();
      const C = vo(m.current);
      C && (s.current = C);
      const N = y.getBoundingClientRect();
      (N.width > 0 || N.height > 0) && (o.current = { left: N.left, top: N.top, width: N.width, height: N.height });
      const D = es(y, s.current);
      D && (i.current = D), r(!0);
      return;
    }
    const w = e.current, k = ++c.current;
    queueMicrotask(() => {
      if (k !== c.current || e.current !== w || (e.current = null, r(!1), !w || !t.cloneOnUnmount) || w.style.visibility === "hidden" || !Ur(x.current) || !f.current && !l.current) return;
      const C = i.current;
      l.current = !1, C && lf(
        w,
        m.current,
        o.current,
        of(w, C, a.current)
      );
    });
  }, []), d = ee(() => {
    const y = e.current;
    if (!y || !y.isConnected) return;
    const w = vo(m.current);
    w && (s.current = w);
    const k = es(y, s.current);
    if (k && (i.current = k), getComputedStyle(y).transform === "none") {
      const N = y.getBoundingClientRect();
      (N.width > 0 || N.height > 0) && (o.current = { left: N.left, top: N.top, width: N.width, height: N.height });
    }
  }, []), f = M(t.visible);
  f.current = t.visible;
  const h = M(t.visible), m = M(t.anchor ?? null);
  m.current = t.anchor ?? null;
  const g = M(t.onClosed);
  g.current = t.onClosed;
  const x = M(t.morph !== !1);
  x.current = t.morph !== !1;
  const v = M(0);
  return at(() => {
    if (!n || !f.current || !Ur(x.current)) return;
    const y = e.current;
    y && (l.current = !1, sf(v, y, m.current));
  }, [n, t.visible]), ce(() => {
    if (!n) return;
    let y = 0;
    const w = () => {
      y = 0, d(), y = requestAnimationFrame(w);
    };
    return y = requestAnimationFrame(w), () => {
      y && cancelAnimationFrame(y);
    };
  }, [n, d]), ce(() => {
    if (!n) return;
    const y = e.current;
    if (!y) return;
    const w = (k) => {
      const C = k.target;
      if (!C || C.nodeType !== 1) return;
      const N = C;
      a.current.set(N, { top: N.scrollTop, left: N.scrollLeft });
    };
    return y.addEventListener("scroll", w, !0), () => y.removeEventListener("scroll", w, !0);
  }, [n]), at(() => {
    var D;
    const y = h.current;
    if (h.current = t.visible, t.visible || !y) return;
    const w = e.current;
    if (!w || !Ur(x.current)) {
      l.current = !1, (D = g.current) == null || D.call(g);
      return;
    }
    l.current = !0;
    const k = vo(m.current);
    k && (s.current = k);
    const C = es(w, s.current);
    C && (i.current = C), af(v, w, () => s.current ?? vo(m.current), () => {
      var E;
      l.current = !1, (E = g.current) == null || E.call(g);
    });
  }, [t.visible]), ce(() => {
    if (!n || !f.current) return;
    const y = (w) => {
      const k = e.current;
      k && k.contains(w.target) && w.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", y, { capture: !0 }), () => document.removeEventListener("wheel", y, { capture: !0 });
  }, [n]), ce(() => {
    if (!n || !f.current) return;
    const y = (w) => {
      const k = e.current;
      k && k.contains(w.target) && w.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", y, { capture: !0 }), () => document.removeEventListener("touchmove", y, { capture: !0 });
  }, [n]), u;
}
function cf(t) {
  const e = t.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight };
}
function ri(t, e) {
  const n = getComputedStyle(t.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function uf(t) {
  return t ? {
    left: ri(t, "--ui-safe-area-left"),
    right: ri(t, "--ui-safe-area-right"),
    top: ri(t, "--ui-safe-area-top"),
    bottom: ri(t, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function df(t, e, n, r = 1) {
  const o = {
    x: n.left,
    y: n.top,
    width: Math.max(0, e.width - n.left - n.right),
    height: Math.max(0, e.height - n.top - n.bottom)
  }, i = Math.max(t.x, o.x), s = Math.max(t.y, o.y), a = Math.min(t.x + t.width, o.x + o.width), l = Math.min(t.y + t.height, o.y + o.height), c = {
    x: i,
    y: s,
    width: Math.max(0, a - i),
    height: Math.max(0, l - s)
  };
  return { visual: t, layout: e, safe: n, usable: c, scale: r > 0 ? r : 1 };
}
function Er(t) {
  var i;
  const e = cf(t), n = { x: 0, y: 0, width: t.innerWidth, height: t.innerHeight }, r = uf(t.document), o = typeof ((i = t.visualViewport) == null ? void 0 : i.scale) == "number" && t.visualViewport.scale > 0 ? t.visualViewport.scale : 1;
  return df(e, n, r, o);
}
function _l(t) {
  const e = (a) => Math.round(a), n = (a) => Math.round(a * 100) / 100, { visual: r, layout: o, safe: i, usable: s } = t;
  return [
    e(r.x),
    e(r.y),
    e(r.width),
    e(r.height),
    e(o.width),
    e(o.height),
    e(i.left),
    e(i.right),
    e(i.top),
    e(i.bottom),
    e(s.x),
    e(s.y),
    e(s.width),
    e(s.height),
    n(t.scale)
  ].join("|");
}
const ko = /* @__PURE__ */ new WeakMap();
function ff(t, e) {
  const n = ko.get(t);
  if (!n) return;
  n.raf = 0;
  const r = Er(t), o = _l(r);
  if (o !== n.lastKey) {
    n.lastKey = o;
    for (const i of [...e]) i(r);
  }
}
function hf(t) {
  const e = /* @__PURE__ */ new Set(), n = Er(t), r = {
    refs: 0,
    callbacks: e,
    lastKey: _l(n),
    raf: 0,
    cleanup: () => {
    }
  }, o = () => {
    if (r.raf) return;
    const a = typeof t.requestAnimationFrame == "function" ? t.requestAnimationFrame.bind(t) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = a(() => ff(t, e));
  }, i = t.visualViewport, s = t.document;
  return i == null || i.addEventListener("resize", o), i == null || i.addEventListener("scroll", o), t.addEventListener("resize", o), t.addEventListener("orientationchange", o), t.addEventListener("pageshow", o), s == null || s.addEventListener("focusin", o, !0), s == null || s.addEventListener("focusout", o, !0), r.cleanup = () => {
    i == null || i.removeEventListener("resize", o), i == null || i.removeEventListener("scroll", o), t.removeEventListener("resize", o), t.removeEventListener("orientationchange", o), t.removeEventListener("pageshow", o), s == null || s.removeEventListener("focusin", o, !0), s == null || s.removeEventListener("focusout", o, !0), r.raf && (typeof t.cancelAnimationFrame == "function" ? t.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, ko.set(t, r), r;
}
function jl(t, e) {
  let n = ko.get(t);
  return n || (n = hf(t)), n.refs += 1, n.callbacks.add(e), e(Er(t)), () => {
    const r = ko.get(t);
    r && (r.callbacks.delete(e), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), ko.delete(t)));
  };
}
const pf = 384;
function Bs({
  anchorRef: t,
  panelRef: e,
  open: n,
  contentRef: r,
  anchorRectRef: o,
  gap: i = 4,
  padding: s = 8,
  maxHeight: a,
  minHeight: l = 32,
  onPosition: c
}) {
  const u = Bo(), d = M(u);
  d.current = u;
  const f = M(c);
  f.current = c, at(() => {
    if (!n) return;
    let h = 0, m = !1;
    const g = () => {
      h || (h = requestAnimationFrame(x));
    }, x = () => {
      if (h = 0, m) return;
      const D = d.current, E = t.current, S = e.current;
      if (!D || !E || !S || !S.isConnected) return;
      const T = (r == null ? void 0 : r.current) ?? S, A = Er(D).usable, L = a ?? Number.POSITIVE_INFINITY, V = Math.min(l, L), q = Math.max(0, S.offsetHeight - T.offsetHeight), G = Math.max(V, Math.ceil(T.scrollHeight + q)), J = Math.min(G, L);
      S.style.maxHeight = `${J}px`;
      let Q = J;
      const K = o == null ? void 0 : o.current;
      bd(K ? {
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
      } : E, S, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Rl(i),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Il({ boundary: A, padding: s, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          $l({ boundary: A, padding: s }),
          xd({
            boundary: A,
            padding: s,
            apply({ availableHeight: ue }) {
              Q = Math.max(V, Math.floor(Math.min(L, ue))), S.style.maxHeight = `${Q}px`;
            }
          })
        ]
      }).then(({ x: ue, y: xe, placement: I }) => {
        m || !Number.isFinite(ue) || !Number.isFinite(xe) || f.current({
          top: Math.round(xe),
          left: Math.round(ue),
          maxH: Q,
          side: I.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    x();
    const v = d.current, y = (v == null ? void 0 : v.document) ?? null, w = (D) => {
      const E = D ?? (v ? Er(v) : null);
      E && E.scale > 1 || g();
    }, k = (D) => {
      var S, T;
      const E = D.target;
      E && ((S = e.current) != null && S.contains(E) || (T = r == null ? void 0 : r.current) != null && T.contains(E)) || g();
    }, C = v ? jl(v, w) : () => {
    };
    y == null || y.addEventListener("scroll", k, { capture: !0, passive: !0 });
    let N = null;
    return typeof ResizeObserver < "u" && (N = new ResizeObserver(() => g()), t.current && N.observe(t.current), e.current && N.observe(e.current), r != null && r.current && N.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), C(), y == null || y.removeEventListener("scroll", k, { capture: !0 }), N == null || N.disconnect();
    };
  }, [n, t, e, r, o, i, s, a, l]);
}
const mf = 14, gf = 900, Wl = 1e3;
let Br = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (t) => {
  Br = { at: Date.now(), target: t.target, x: t.clientX, y: t.clientY };
}, !0);
const yf = 12;
function ql(t, e) {
  const n = Date.now() - Br.at < Wl, r = Math.hypot(e.clientX - Br.x, e.clientY - Br.y) <= yf, o = !!Br.target && t.contains(Br.target);
  return rt && n && r && !o;
}
function Vl() {
  const t = M(!1);
  return { onClick: (r) => {
    const o = r.currentTarget;
    t.current = !!o && ql(o, r);
  }, takeGhost: () => {
    const r = t.current;
    return t.current = !1, r;
  } };
}
function _i(t, e = !1) {
  const n = Vl(), r = M(null), o = M(0), i = (u, d, f) => {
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
    !rt || e || u.pointerType !== "touch" || (r.current = { x: u.clientX, y: u.clientY, t: Date.now(), doc: u.currentTarget.ownerDocument });
  }, a = (u) => {
    if (!rt || e || u.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(u.clientX - d.x, u.clientY - d.y) > mf) {
      i(d.doc, u.clientX, u.clientY);
      return;
    }
    if (Date.now() - d.t > gf) return;
    o.current = Date.now();
    const f = u.currentTarget;
    t(), f.click(), i(d.doc, u.clientX, u.clientY);
  }, l = () => {
    r.current = null;
  }, c = () => Date.now() - o.current < Wl;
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
function Yl(t) {
  return zr == null || zr(), zr = t, () => {
    zr === t && (zr = null);
  };
}
const Ul = _n(null);
function Ks(t, e) {
  const n = t.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = t.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", o = t.context ?? (e == null ? void 0 : e.context) ?? "surface", i = t.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = t.accent !== void 0 && t.surface === void 0 && t.context === void 0;
  return { mode: n, accent: o === "chrome" || r === "accent" || s ? i : "zinc", identityAccent: i, surface: r, context: o };
}
function Hs({ theme: t, children: e }) {
  return /* @__PURE__ */ p(Ul.Provider, { value: t, children: e });
}
function ib({ mode: t, accent: e, surface: n, context: r, children: o }) {
  const i = nn();
  return /* @__PURE__ */ p(Hs, { theme: Ks({ mode: t, accent: e, surface: n, context: r }, i), children: o });
}
function sb({ mode: t, accent: e, surface: n, context: r, children: o, className: i, style: s }) {
  const a = nn(), l = Ks({ mode: t, accent: e, surface: n, context: r }, a);
  return /* @__PURE__ */ p(Hs, { theme: l, children: /* @__PURE__ */ p(
    "div",
    {
      "data-mode": l.mode,
      "data-accent": l.accent,
      "data-surface": l.surface,
      "data-context": l.context,
      className: i,
      style: s,
      children: o
    }
  ) });
}
function nn() {
  return Hn(Ul);
}
function _o(t, e = "dark") {
  return t ? t.context === "surface" ? t.mode : t.mode === "light" ? "light" : t.accent === "emerald" ? "emerald" : t.accent === "blue" ? "blue" : "dark" : e;
}
function Jl(t, e) {
  if (t)
    return (t === "light" || t === "dark") && e ? {
      theme: t,
      attrs: { "data-theme": t, "data-mode": t, "data-accent": e.accent }
    } : { theme: t, attrs: { "data-theme": t } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const n = _o(e);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function vf(t, e = "light") {
  return (t == null ? void 0 : t.mode) ?? e;
}
function bf(t) {
  return !t || t.context !== "chrome" && t.surface !== "accent" ? !1 : t.accent === "emerald" ? "emerald" : t.accent === "blue";
}
function xf(t) {
  const n = t.getBoundingClientRect().top + t.clientTop;
  return { top: n, bottom: n + t.clientHeight };
}
function wf(t, e, n, r) {
  let o = e;
  const i = t.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const s of i) {
    if (s === r || s.contains(r) || r.contains(s) || getComputedStyle(s).position !== "sticky") continue;
    const a = s.getBoundingClientRect();
    a.width <= 0 || a.height <= 0 || a.top <= e + 1 && a.bottom > e && (o = Math.max(o, Math.min(a.bottom, n)));
  }
  return o;
}
function kf(t, e) {
  const n = t.closest("[data-sticky-header]");
  return !n || !e.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function Sf(t) {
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
  const o = n ?? Sf(t);
  if (!o || !o.contains(t)) return;
  const i = xf(o), s = kf(t, o), a = () => s ? i.top : wf(o, i.top, i.bottom, t);
  if (e === "center") {
    const v = t.getBoundingClientRect();
    o.scrollTop += v.top + v.height / 2 - (i.top + (i.bottom - i.top) / 2);
    for (let y = 0; y < 3; y++) {
      const w = t.getBoundingClientRect(), k = a();
      if (w.top < k - 0.5) o.scrollTop -= k - w.top;
      else if (w.bottom > i.bottom + 0.5) o.scrollTop += w.bottom - i.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(t), c = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, u = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, d = () => ({ r: t.getBoundingClientRect(), occluded: a() }), { r: f, occluded: h } = d(), m = !!s && f.top <= i.top + 1 && f.bottom > i.top;
  let g = 0;
  if (!m && f.top - c < h)
    g = f.top - (h + c);
  else if (f.bottom + u > i.bottom) {
    g = f.bottom + u - i.bottom;
    const v = f.height + c + u <= i.bottom - h, y = h + (v ? c : 0);
    f.top - g < y && (g = f.top - y);
  }
  if (g !== 0) {
    o.scrollTop += g;
    for (let v = 0; v < 2; v++) {
      const y = d();
      if (!(!!s && y.r.top <= i.top + 1 && y.r.bottom > i.top) && y.r.top < y.occluded - 0.5)
        o.scrollTop += y.r.top - y.occluded;
      else break;
    }
  }
}
function Gl({
  open: t,
  row: e,
  block: n = "nearest",
  scroller: r,
  ready: o
}) {
  const i = M(!1), s = M(!1), a = M(!1), l = M({ row: e, scroller: r, block: n });
  l.current = { row: e, scroller: r, block: n };
  const c = ee(() => {
    i.current = !0;
  }, []);
  return at(() => {
    if (!t) {
      s.current = !1, a.current = !1, i.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: u, scroller: d, block: f } = l.current, h = u();
    h && (Zn(h, f, (d == null ? void 0 : d()) ?? null), a.current = !0);
  }, [t]), ce(() => {
    if (!t || o !== !0 || !a.current) return;
    const u = requestAnimationFrame(() => {
      if (!a.current || (a.current = !1, i.current)) return;
      const { row: d, scroller: f } = l.current;
      Zn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(u);
  }, [t, o]), { engagedRef: i, engage: c };
}
const Xl = "[data-sticky-header]";
function Cf(t) {
  const e = t.querySelectorAll(Xl);
  if (e.length === 0) return;
  const n = getComputedStyle(t), r = t.getBoundingClientRect().top + t.clientTop + (parseFloat(n.paddingTop) || 0), o = t.scrollTop > 0;
  let i = null;
  for (const s of e) {
    const a = getComputedStyle(s), l = r + (parseFloat(a.top) || 0), c = s.getBoundingClientRect();
    o && a.position === "sticky" && c.width > 0 && c.height > 0 && c.top <= l + 1 ? (i && i.removeAttribute("data-stuck"), i = s) : s.removeAttribute("data-stuck");
  }
  i && i.setAttribute("data-stuck", "");
}
function _s(t) {
  const e = () => Cf(t);
  e(), t.addEventListener("scroll", e, { passive: !0 });
  let n = 0;
  const r = () => {
    n || (n = requestAnimationFrame(() => {
      n = 0, e();
    }));
  }, o = typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
  o == null || o.observe(t);
  const i = typeof MutationObserver < "u" ? new MutationObserver(r) : null;
  return i == null || i.observe(t, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }), r(), () => {
    t.removeEventListener("scroll", e), n && cancelAnimationFrame(n), o == null || o.disconnect(), i == null || i.disconnect();
    for (const s of t.querySelectorAll(`${Xl}[data-stuck]`))
      s.removeAttribute("data-stuck");
  };
}
const Nf = [];
function bn(t, e) {
  const n = /* @__PURE__ */ new Map();
  e.forEach((s, a) => n.set(s, a));
  const r = [], o = [], i = /* @__PURE__ */ new Set();
  for (const s of t)
    i.has(s) || (i.add(s), n.has(s) ? r.push(s) : o.push(s));
  return r.sort((s, a) => n.get(s) - n.get(a)), [...r, ...o];
}
function ir(t, e) {
  if (t.length !== e.length) return !1;
  const n = new Set(t);
  return e.every((r) => n.has(r));
}
function Mf(t, e, n, r = {}) {
  var i;
  const o = bn(t, n);
  return (i = r.disabledIds) != null && i.includes(e) ? o : o.includes(e) ? o.filter((s) => s !== e) : r.max !== void 0 && o.length >= r.max ? o : bn([...o, e], n);
}
function Ta(t, e, n, r, o = {}) {
  const i = bn(t, r), s = new Set(e);
  if (!n) return i.filter((d) => !s.has(d));
  const a = new Set(r), l = new Set(o.disabledIds ?? []), c = o.max === void 0 ? 1 / 0 : Math.max(0, o.max - i.length), u = bn([...s], r).filter((d) => a.has(d) && !i.includes(d) && !l.has(d)).slice(0, c);
  return u.length === 0 ? i : bn([...i, ...u], r);
}
function Aa(t, e) {
  if (e.length === 0) return "none";
  const n = new Set(t), r = e.reduce((o, i) => o + (n.has(i) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function Ef(t, e, n) {
  if (!n) return 0;
  const r = new Set(e), o = new Set(n);
  return t.reduce((i, s) => i + (r.has(s) && !o.has(s) ? 1 : 0), 0);
}
function Ql(t) {
  const {
    mode: e = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: o,
    max: i,
    disabledIds: s,
    indicator: a = "box",
    onChange: l,
    onCommit: c,
    onToggle: u,
    onDraftChange: d
  } = t, [f, h] = se(() => bn(n, r)), m = je(() => new Set(s ?? []), [s]), g = je(() => new Set(f), [f]), x = i !== void 0 && f.length >= i, v = !ir(f, n), y = ee((T) => {
    if (m.has(T)) return;
    const A = g.has(T), L = Mf(f, T, r, { max: i, disabledIds: s });
    ir(L, f) || (h(L), d == null || d(L), u == null || u(T, !A));
  }, [f, g, m, r, i, s, u, d]), w = ee((T) => {
    const A = T.filter((q) => !m.has(q)), L = Aa(f, A), V = Ta(f, A, L !== "all", r, { max: i, disabledIds: s });
    ir(V, f) || (h(V), d == null || d(V));
  }, [f, m, r, i, s, d]), k = ee((T, A = o ?? r) => {
    const L = Ta(f, A, T, r, { max: i, disabledIds: s });
    ir(L, f) || (h(L), d == null || d(L));
  }, [f, o, r, i, s, d]), C = ee(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), N = ee((T) => {
    h(bn(T ?? n, r));
  }, [n, r]), D = ee(() => !c || ir(f, n) ? !1 : (c(bn(f, r)), !0), [c, f, n, r]), E = ee(() => !l || ir(f, n) ? !1 : (l(bn(f, r)), !0), [l, f, n, r]), S = ee((T) => Aa(f, T), [f]);
  return {
    mode: e,
    indicator: a,
    draft: f,
    count: f.length,
    max: i,
    atMax: x,
    dirty: v,
    hiddenCount: Ef(f, r, o),
    isSelected: (T) => g.has(T),
    isDisabled: (T) => m.has(T),
    canToggle: (T) => !m.has(T) && (g.has(T) || !x),
    toggle: y,
    toggleGroup: w,
    setAll: k,
    clear: C,
    reset: N,
    commit: D,
    flush: E,
    cancel: N,
    groupState: S
  };
}
const Zl = _n(null), Tf = () => Hn(Zl), ec = Nf;
function js({ checked: t, size: e, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ p(
    "span",
    {
      className: `ui-check-indicator ${t || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ R("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : t ? /* @__PURE__ */ R("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: [
        /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ p("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ p("svg", { viewBox: "0 0 16 16", style: { width: e, height: e }, "aria-hidden": !0, children: /* @__PURE__ */ p("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function tc({ checked: t, onChange: e, disabled: n = !1, label: r, id: o, className: i = "", labelClassName: s = "", theme: a, variant: l = "pill", tone: c = "accent", block: u = !1 }) {
  const d = l !== "plain", f = Ct(), h = ne(16, 20, f), m = ne(12, 14, f), g = ne(12, 14, f), x = ne(12, 16, f), v = ne(10, 12, f), y = ne(8, 10, f);
  return /* @__PURE__ */ R(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${c === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${i}`,
      style: { display: u ? "flex" : "inline-flex", alignItems: "center", gap: y, padding: d ? `${v}px ${x}px` : void 0 },
      onClick: (k) => k.stopPropagation(),
      ...a ? { "data-theme": a } : {},
      children: [
        /* @__PURE__ */ p(
          "input",
          {
            type: "checkbox",
            id: o,
            checked: t,
            disabled: n,
            onChange: (k) => e(k.target.checked),
            className: "sr-only"
          }
        ),
        d ? /* @__PURE__ */ p(js, { checked: t, size: h, tone: c }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: t && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: g }, children: r })
      ]
    }
  );
}
const Ra = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Af = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Rf = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", If = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", $f = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Df = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Lf = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function Pf(t) {
  if (!Tt.isValidElement(t)) return String(t ?? "");
  const e = t.type, n = typeof e == "string" ? e : e.displayName || e.name || "icon", r = t.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function nc({ icon: t, collapse: e = !1, iconWithLabel: n = !0, active: r = !1, gap: o = 6, reserve: i, roll: s = "up", coarseReveal: a = !1, children: l }) {
  const c = !!t, u = a && rt, d = u ? " delay-200" : "", f = u ? $f : Af, h = u ? Df : Rf, m = u ? Lf : If, g = c && !n, x = !!e, v = r || !x, y = !g || x && !r, w = Pf(t), [k, C] = se({ sig: w, node: t }), [N, D] = se(null);
  w !== k.sig && (C({ sig: w, node: t }), D(k.node)), ce(() => {
    if (N == null) return;
    const S = window.setTimeout(() => D(null), 200);
    return () => window.clearTimeout(S);
  }, [N]);
  const E = N == null ? t : /* @__PURE__ */ R("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: N }, `out:${k.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: t }, `in:${w}`)
  ] });
  return c ? /* @__PURE__ */ R(At, { children: [
    g ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${Ra}${d} ${y ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: E }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: E }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${Ra}${d} ${v ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${v ? "opacity-100" : `opacity-0 ${m}`} ${g ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${u ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${v ? "pl-0!" : ""}` : ""}`,
        style: g ? { "--kit-collapse-gap": `${o}px` } : { paddingLeft: o },
        children: i ? /* @__PURE__ */ R("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ p("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: i }),
          /* @__PURE__ */ p("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ p(At, { children: l });
}
const ab = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Wt({
  variant: t = "subtle",
  theme: e,
  cloud: n,
  active: r = !1,
  activeTone: o = "neutral",
  iconOnly: i = !1,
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
  onPointerCancel: C,
  disabled: N,
  ...D
}) {
  const E = nn(), S = e ?? (E == null ? void 0 : E.mode) ?? "light", T = n ?? bf(E), A = cr({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), L = cr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), V = cr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), q = "", G = "", J = `${a ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, Q = "rounded", K = "rounded-[var(--ui-radius-btn)]", re = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, ue = {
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
  }, xe = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, I = {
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
  }, Pe = { base: `${G} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ke = {
    light: {
      subtle: { base: `${q} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${G} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${q} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${q} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${q} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${G} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
      outline: {
        base: `${q} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${q} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ne = D["data-state"] === "open", de = Ke[S][t], he = t === "primary" || t === "solid" ? L : t.startsWith("tab") ? V : A, Te = rt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Re = ne(6, 8, Ct()), F = ne(28, 40, Ct()), U = T === "emerald" ? "emerald" : T ? "blue" : null, W = n === "emerald" ? "emerald" : n ? "blue" : (E == null ? void 0 : E.identityAccent) ?? "zinc", ye = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", ve = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let ze;
  if (t === "tab") {
    const ae = re[S];
    ze = `${Q} ${r ? U ? ue[U].active : ae.active : U ? ue[U][S === "light" ? "inactiveLight" : "inactiveDark"] : ae.inactive}`;
  } else if (t === "tab-header") {
    const ae = U ? r ? I[U].active : I[U].inactive : r ? xe.active : xe.inactive;
    ze = `${Q} ${ae} ${Ne ? U ? I[U].open : xe.open : ""}`;
  } else
    ze = `${K} ${de.base} ${Ne ? de.open : ""}`, r && (ze = `${ze} ${o === "neutral" ? ye : ve[o]}`);
  const we = !!d && !i, O = i ? { width: F, height: F, padding: 0, gap: 0 } : s === "minimal" ? { ...Te, gap: we ? 0 : Re } : { ...he, gap: we ? 0 : Re }, be = _i(() => {
  }, N);
  return /* @__PURE__ */ p(
    "button",
    {
      type: x,
      "data-mode": S,
      "data-accent": E == null ? void 0 : E.accent,
      "data-surface": E == null ? void 0 : E.surface,
      "data-identity-accent": W,
      className: `${J} ${i ? "justify-center" : ""} ${we ? "group" : ""} ${ze} ${g}`,
      "aria-pressed": r && !t.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: O,
      disabled: N,
      onPointerDown: (ae) => {
        be.onPointerDown(ae), w == null || w(ae);
      },
      onPointerUp: (ae) => {
        be.onPointerUp(ae), k == null || k(ae);
      },
      onPointerCancel: (ae) => {
        be.onPointerCancel(), C == null || C(ae);
      },
      onClick: (ae) => y == null ? void 0 : y(ae),
      ...D,
      children: i ? v : /* @__PURE__ */ p(
        nc,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (t.startsWith("tab") || l),
          gap: Re,
          reserve: c,
          roll: u,
          children: v
        }
      )
    }
  );
}
function Ti({
  checked: t,
  indeterminate: e = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: o,
  className: i = ""
}) {
  const s = Ct(), a = o ?? ne(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${i}`,
      style: { width: a, height: a },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(rd, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : t ? /* @__PURE__ */ p(fr, { size: a, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${i}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(js, { checked: t, indeterminate: e, size: a })
    }
  );
}
function rc({
  count: t,
  max: e,
  hiddenCount: n = 0,
  onClear: r,
  hero: o,
  clear: i = !0,
  theme: s,
  className: a = ""
}) {
  const l = Ct(), c = ne(10, 14, l), u = ne(6, 9, l), d = ne(11, 13, l), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${t} of ${e} selected` : `${t} selected`;
  return /* @__PURE__ */ R(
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
        /* @__PURE__ */ R(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: d },
            children: [
              m,
              n > 0 && /* @__PURE__ */ R("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        i && /* @__PURE__ */ p(
          Wt,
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
        o && /* @__PURE__ */ p(
          Wt,
          {
            variant: "primary",
            size: "minimal",
            theme: f,
            cloud: h,
            onMouseDown: (g) => g.preventDefault(),
            onClick: o.onClick,
            disabled: o.disabled ?? t === 0,
            "data-selection-hero": !0,
            children: o.label
          }
        )
      ]
    }
  );
}
function cn(t) {
  return !!t.isComposing || t.keyCode === 229;
}
function ts(t) {
  return typeof t.pointerId == "number" ? t.pointerId : 0;
}
function oc(t) {
  return t.pointerType !== "touch";
}
class zf {
  constructor() {
    ni(this, "coords", /* @__PURE__ */ new Map());
    ni(this, "seed", null);
    ni(this, "decisions", /* @__PURE__ */ new WeakMap());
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
    const n = ts(e), r = { x: e.clientX, y: e.clientY }, o = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), o) return o.x !== r.x || o.y !== r.y;
    const i = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
    return i !== 0 || s !== 0;
  }
}
const to = /* @__PURE__ */ new WeakMap(), Ws = /* @__PURE__ */ new WeakMap();
function Of(t) {
  const e = new zf(), n = Ws.get(t);
  n && e.seedAt(n);
  const r = (s) => {
    e.handleMove(s);
  }, o = (s) => {
    e.handleDown(s);
  }, i = (s) => {
    e.handleCancel(s);
  };
  return t.addEventListener("pointermove", r, { capture: !0, passive: !0 }), t.addEventListener("pointerdown", o, { capture: !0, passive: !0 }), t.addEventListener("pointercancel", i, { capture: !0, passive: !0 }), {
    refs: 1,
    guard: e,
    cleanup: () => {
      t.removeEventListener("pointermove", r, { capture: !0 }), t.removeEventListener("pointerdown", o, { capture: !0 }), t.removeEventListener("pointercancel", i, { capture: !0 });
    }
  };
}
function Ff(t) {
  const e = to.get(t);
  if (e)
    return e.refs += 1, e;
  const n = Of(t);
  return to.set(t, n), n;
}
function Bf(t) {
  const e = to.get(t);
  e && (e.refs -= 1, !(e.refs > 0) && (e.cleanup(), to.delete(t), Ws.delete(t)));
}
function ic(t, e) {
  if (!t) return;
  const n = {
    x: e.clientX,
    y: e.clientY,
    ...typeof e.pointerId == "number" ? { pointerId: e.pointerId } : {}
  };
  Ws.set(t, n);
  const r = to.get(t);
  r && r.guard.seedAt(n);
}
function jo(t, e) {
  ce(() => {
    if (t)
      return Ff(t), () => Bf(t);
  }, [t]);
  const n = e == null ? void 0 : e.x, r = e == null ? void 0 : e.y;
  ce(() => {
    !t || n === void 0 || r === void 0 || ic(t, { clientX: n, clientY: r });
  }, [t, n, r]);
}
function ji(t) {
  const e = t, n = t.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !oc(e)) return !1;
  const o = to.get(r);
  if (o) return o.guard.acceptsMove(t);
  const i = typeof e.movementX == "number" ? e.movementX : 0, s = typeof e.movementY == "number" ? e.movementY : 0;
  return i !== 0 || s !== 0;
}
function Kf(t) {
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
function Hf(t) {
  const e = Kf(t);
  if (!e) return !1;
  const r = e.getBoundingClientRect().top + e.clientTop, o = r + e.clientHeight, i = t.getBoundingClientRect();
  return i.top < r - 0.5 || i.bottom > o + 0.5;
}
function qs(t) {
  var r;
  if (t.pointerType === "touch") return;
  const e = t.target, n = (r = e == null ? void 0 : e.closest) == null ? void 0 : r.call(e, '[role="menuitem"]');
  n && Hf(n) && t.preventDefault();
}
const Vs = _n("dark"), Ys = () => Hn(Vs), Us = _n({ "data-theme": "dark" }), _f = () => Hn(Us);
function Js() {
  const t = Ct();
  return {
    padding: `${ne(8, 12, t)}px ${ne(12, 16, t)}px`,
    fontSize: `${ne(12, 14, t)}px`,
    lineHeight: `${ne(18, 22, t)}px`
  };
}
function jf() {
  const t = Ct();
  return {
    paddingLeft: `${ne(12, 16, t) + ne(10, 14, t)}px`
  };
}
function sc() {
  const t = Ct();
  return {
    padding: `${ne(6, 9, t)}px ${ne(12, 16, t)}px ${ne(2, 3, t)}px`,
    fontSize: `${ne(10, 11, t)}px`,
    lineHeight: `${ne(14, 16, t)}px`
  };
}
const Wf = (t) => t ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Ia = (t) => t ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", qf = (t) => t ? "text-xs" : "text-[10px]";
function Wo(t) {
  const e = rt && Ll() > 0;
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
    headerPad: Ia(e),
    headerText: `${Ia(e)} font-semibold uppercase tracking-wider ${qf(e)} ui-label`,
    // Item padding
    itemPad: Wf(e),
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
function ac(t) {
  const e = [];
  return Tt.Children.forEach(t, (n) => {
    if (typeof n == "string" || typeof n == "number")
      e.push(String(n));
    else if (Tt.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const Gs = _n({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), qo = _n(null), Xs = () => Hn(qo), lc = _n({ query: "", setQuery: () => {
} }), Vf = () => Hn(lc), cc = _n(null), Yf = () => Hn(cc), Uf = () => !0;
function Wi(t) {
  const e = M([]), [n, r] = se(-1), [o, i] = se(!1), [s, a] = se(0), l = ee((m) => (e.current = [...e.current, m], a((g) => g + 1), () => {
    e.current = e.current.filter((g) => g !== m), a((g) => g + 1);
  }), []), c = M(-1), u = M(!1), d = ee((m, g) => {
    const x = g === "pointer";
    c.current === m && u.current === x || (c.current = m, u.current = x, r(m), i(x));
  }, []), f = ee(() => {
    u.current && (u.current = !1, c.current = -1, i(!1), r(-1));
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
    pointerDriven: o,
    register: l,
    setHighlighted: d,
    pointerLeave: f
  }), [n, o, s, l, d, f, t]);
}
function uc(t) {
  const e = Xs(), n = M(e);
  n.current = e;
  const r = M(null);
  ce(() => {
    var c, u;
    const l = { label: t.label(), activate: t.activate, group: ((c = t.group) == null ? void 0 : c.trim()) || void 0, itemId: t.itemId };
    return r.current = l, (u = n.current) == null ? void 0 : u.register(l);
  }, []);
  const o = e && r.current ? e.items.indexOf(r.current) : -1, i = !!e && !t.disabled && o >= 0 && o === e.highlightedIndex;
  return { api: e, myIndex: o, highlighted: i, setPointer: (l) => {
    !t.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !t.disabled && e && o >= 0 && ji(l.nativeEvent) && e.setHighlighted(o, "pointer");
  } };
}
function Qs(t, e, n, r) {
  const o = M(-1);
  o.current = e.highlightedIndex;
  const i = M(e);
  i.current = e;
  const s = M(t);
  s.current = t;
  const a = M(r);
  a.current = r;
  const l = M({ text: "", time: 0 }), c = M(!1);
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
      const C = (v = (x = a.current) == null ? void 0 : x.onFieldKey) == null ? void 0 : v.call(x, u);
      (!!((y = a.current) != null && y.onFieldKey) || i.current.items.length > 0) && (u.stopImmediatePropagation(), C && u.preventDefault());
      return;
    }
    const m = i.current.items;
    if (m.length !== 0) {
      if (u.key === "ArrowDown" || u.key === "ArrowUp") {
        u.preventDefault(), u.stopImmediatePropagation();
        const C = u.key === "ArrowDown" ? 1 : -1, N = (o.current + C + m.length) % m.length;
        i.current.setHighlighted(N, "keyboard");
      } else if (u.key === "ArrowRight") {
        u.preventDefault(), u.stopImmediatePropagation();
        const C = o.current;
        C >= 0 && C < m.length && m[C].submenu && m[C].activate();
      } else if (u.key === "ArrowLeft")
        u.preventDefault(), u.stopImmediatePropagation(), (k = (w = a.current) == null ? void 0 : w.onCloseSub) == null || k.call(w);
      else if (u.key === "Enter" || u.key === " ") {
        u.preventDefault(), u.stopImmediatePropagation();
        const C = o.current;
        C >= 0 && C < m.length && m[C].activate();
      } else if (u.key.length === 1 && !u.ctrlKey && !u.metaKey && !u.altKey) {
        u.preventDefault(), u.stopImmediatePropagation();
        const C = Date.now(), N = (C - l.current.time > 500 ? "" : l.current.text) + u.key.toLowerCase();
        if (l.current = { text: N, time: C }, !N) return;
        const D = o.current + 1;
        for (let E = 0; E < m.length; E++) {
          const S = (D + E) % m.length;
          if (m[S].label.toLowerCase().startsWith(N)) {
            i.current.setHighlighted(S, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Zs(t, e, n, r, o, i, s) {
  const a = M(e);
  a.current = e;
  const l = M(t);
  l.current = t;
  const c = M(o);
  c.current = o;
  const u = M(s == null ? void 0 : s.ignoreFields);
  u.current = s == null ? void 0 : s.ignoreFields;
  const d = M(s == null ? void 0 : s.selectAll);
  d.current = s == null ? void 0 : s.selectAll;
  const f = M(!1);
  f.current || (f.current = !0, i.current = (h) => {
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
function ea(t, e) {
  const n = M(t);
  n.current = t;
  const r = M(!1);
  r.current || (r.current = !0, e.current = (o) => {
    if (!n.current) return;
    const i = o.currentTarget, s = i.querySelector("[data-menu-items]") ?? i;
    s.scrollHeight > s.clientHeight && (o.preventDefault(), s.scrollTop += o.deltaY);
  });
}
function oi({ edge: t, show: e }) {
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
function Vo({
  open: t,
  onClose: e,
  onOpenChange: n,
  trigger: r,
  align: o = "left",
  width: i,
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
  multiple: y
}) {
  const w = nn(), k = Jl(s, w), C = k.theme, [N, D] = se([]), [E, S] = se(null), T = Dr(), A = Fo();
  jo(A);
  const L = M(null), V = M(null), q = M(t);
  q.current = t;
  const [G, J] = se(t), [Q, K] = se(""), re = f && x !== void 0, ue = re ? x : Q, xe = re ? v ?? (() => {
  }) : K, I = M(x ?? "");
  ce(() => {
    t || (I.current = x ?? "");
  }, [t, x]);
  const Pe = re && ue === I.current ? "" : ue, Ke = Mr(), Ne = M(null), de = Ct(), he = {
    padding: `${ne(8, 12, de)}px ${ne(12, 16, de)}px`,
    fontSize: `${ne(12, 14, de)}px`
  }, [Te, Re] = se(0), F = f && !re;
  ce(() => {
    var et;
    if (!F || !t) return;
    const j = (et = V.current) == null ? void 0 : et.querySelector("[data-menu-items]");
    if (!j) return;
    const Y = () => Re(j.offsetWidth - j.clientWidth);
    Y();
    const Me = new ResizeObserver(Y);
    return Me.observe(j), () => Me.disconnect();
  }, [t, F, ue]);
  const U = je(() => {
    if (!f) return;
    const j = Pe.trim().toLowerCase();
    return j ? (Y) => {
      var Me;
      return g ? g(j, Y.label, Y.group) : Y.label.toLowerCase().includes(j) || (((Me = Y.group) == null ? void 0 : Me.toLowerCase().includes(j)) ?? !1);
    } : Uf;
  }, [Pe, f, g]), W = Wi(U), ye = f && Pe.trim() !== "" && W.items.length === 0, ve = !!y, ze = F || ve, we = W.allItems.map((j) => j.itemId).filter((j) => !!j), O = W.items.map((j) => j.itemId).filter((j) => !!j), be = Ql({
    mode: "draft",
    selectedIds: (y == null ? void 0 : y.selectedIds) ?? ec,
    itemIds: we,
    visibleIds: O,
    max: y == null ? void 0 : y.max,
    disabledIds: y == null ? void 0 : y.disabledIds,
    indicator: y == null ? void 0 : y.indicator,
    onCommit: y == null ? void 0 : y.onCommit
  }), ae = M(be.reset);
  ae.current = be.reset;
  const Ie = typeof (y == null ? void 0 : y.commitLabel) == "function" ? y.commitLabel(be.count) : (y == null ? void 0 : y.commitLabel) ?? `Select ${be.count}`;
  ce(() => {
    if (t)
      return J(!0), re || K(""), W.setHighlighted(d ?? -1, "keyboard"), ae.current(), Yl(() => {
        n == null || n(!1), e == null || e();
      });
    D([]);
  }, [t, d, n, e]), ce(() => {
    if (!t || !A) return;
    const j = (Y) => {
      if (Y.pointerType !== "touch") return;
      const Me = Y.target;
      Me && (V.current && V.current.contains(Me) || L.current && L.current.contains(Me) || Me instanceof Element && Me.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), e == null || e()));
    };
    return A.addEventListener("pointerdown", j, { capture: !0 }), () => A.removeEventListener("pointerdown", j, { capture: !0 });
  }, [t, A, n, e]);
  const _ = ee(() => {
    const j = L.current;
    if (!j || !j.isConnected) return null;
    const Y = j.getBoundingClientRect();
    return { left: Y.left, top: Y.top, width: Y.width, height: Y.height };
  }, []), te = Ho({
    visible: t,
    morph: l,
    anchor: _,
    onClosed: () => J(!1)
  }), fe = M(() => {
  }), le = M(() => {
  }), ie = M(() => {
  }), ke = ee((j) => {
    if (j.key === "Enter") {
      if (cn(j)) return !0;
      const Y = W.highlightedIndex, Me = W.items[Y >= 0 ? Y : 0];
      return Me == null || Me.activate(), !0;
    }
    return j.key === "Escape" ? (n == null || n(!1), e == null || e(), !0) : !1;
  }, [W, n, e]);
  Qs(t && N.length === 0, W, fe, {
    onFieldKey: ke,
    onSelectAll: ve ? () => be.setAll(!0) : void 0
  }), ea(t, le), Zs(t, W, fe, V, N.length > 0, ie, {
    ignoreFields: re,
    selectAll: ve
  });
  const ot = M(null), ht = ee((j) => {
    var Y;
    if (j) {
      j.addEventListener("keydown", fe.current, { capture: !0 }), j.addEventListener("wheel", le.current, { passive: !1 });
      const Me = j.ownerDocument;
      ot.current = Me, Me.addEventListener("keydown", ie.current, { capture: !0 }), He(!0);
    } else
      (Y = ot.current) == null || Y.removeEventListener("keydown", ie.current, { capture: !0 }), ot.current = null, He(!1);
    V.current = j, te(j);
  }, [te]), [We, H] = se({ top: 0, left: 0, maxH: pf, side: "bottom", ready: !1 }), [pe, _e] = se(0), [Fe, He] = se(!1);
  ce(() => {
    t && L.current && _e(L.current.getBoundingClientRect().width);
  }, [t]), Bs({
    anchorRef: L,
    panelRef: V,
    open: t && Fe,
    maxHeight: u,
    onPosition: H
  });
  const [Jt, wt] = se({ top: !1, bottom: !1 });
  ce(() => {
    if (!t || !Fe) {
      wt((qe) => qe.top || qe.bottom ? { top: !1, bottom: !1 } : qe);
      return;
    }
    const j = V.current;
    if (!j) return;
    const Y = ze ? j.querySelector("[data-menu-items]") : j;
    if (!Y) return;
    const Me = (qe, mt) => {
      wt((zt) => zt.top === qe && zt.bottom === mt ? zt : { top: qe, bottom: mt });
    }, et = () => {
      Me(
        Y.scrollTop > 1,
        Y.scrollTop + Y.clientHeight < Y.scrollHeight - 1
      );
    };
    et(), Y.addEventListener("scroll", et, { passive: !0 });
    const dt = typeof ResizeObserver < "u" ? new ResizeObserver(et) : null;
    dt == null || dt.observe(Y);
    const Nt = typeof MutationObserver < "u" ? new MutationObserver(et) : null;
    Nt == null || Nt.observe(Y, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const Ye = Y.ownerDocument.defaultView;
    return Ye == null || Ye.addEventListener("resize", et), () => {
      Y.removeEventListener("scroll", et), dt == null || dt.disconnect(), Nt == null || Nt.disconnect(), Ye == null || Ye.removeEventListener("resize", et);
    };
  }, [t, Fe, ze, We.maxH, We.ready, We.top, We.left, Q]), ce(() => {
    var j;
    if (We.ready && t) {
      if (f) {
        (j = Ne.current ?? L.current) == null || j.focus();
        return;
      }
      const Y = V.current;
      Y && Y.ownerDocument.activeElement !== Y && !Y.contains(Y.ownerDocument.activeElement) && Y.focus();
    }
  }, [We.ready, t, f]), ce(() => {
    if (!t || !f) return;
    if (W.items.length === 0) {
      W.highlightedIndex !== -1 && W.setHighlighted(-1, "keyboard");
      return;
    }
    const j = W.highlightedIndex;
    (j < 0 || j >= W.items.length) && W.setHighlighted(0, "keyboard");
  }, [t, ue, f, W.items.length]), at(() => {
    var Y;
    if (!t || W.highlightedIndex < 0 || W.pointerDriven) return;
    const j = (Y = V.current) == null ? void 0 : Y.querySelector(`[data-ei="${W.highlightedIndex}"]`);
    Zn(j, "nearest");
  }, [t, W.highlightedIndex, W.pointerDriven]);
  const rn = ee((j) => {
    if (!(!j && !q.current)) {
      if (!j && Pt.current) {
        if (re) return;
        nt.current = !0;
      }
      n ? n(j) : j || e == null || e();
    }
  }, [n, e]), Lt = M(G);
  Lt.current = G;
  const Pt = M(!1), nt = M(!1), Kt = ee(() => {
    if (!q.current && Lt.current) {
      if (nt.current) {
        nt.current = !1, Pt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), Ze = Tt.isValidElement(r) ? r : null, Ot = M(!1), kn = ee(() => {
    const j = L.current;
    j && (Ot.current = !0, j.focus(), setTimeout(() => {
      Ot.current = !1;
    }, 0));
  }, []), pt = Ze ? Tt.cloneElement(Ze, {
    ref: (j) => {
      L.current = j;
      const Y = Ze.props.ref;
      typeof Y == "function" ? Y(j) : Y && (Y.current = j);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...re ? { type: Ze.props.type ?? "text" } : {},
    ...re ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": t ? `${Ke}-content` : void 0,
      "aria-activedescendant": t && W.highlightedIndex >= 0 ? `${Ke}-opt-${W.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (j) => {
      var Y, Me;
      (Me = (Y = Ze.props).onPointerDownCapture) == null || Me.call(Y, j), Pt.current = !0, nt.current = !1, setTimeout(() => {
        Pt.current = !1;
      }, 0);
    },
    onPointerDown: (j) => {
      var Y, Me, et;
      if ((Me = (Y = Ze.props).onPointerDown) == null || Me.call(Y, j), ic(((et = j.currentTarget) == null ? void 0 : et.ownerDocument) ?? A, j), re) {
        j.preventDefault();
        const dt = q.current;
        dt || n == null || n(!0);
        const Nt = L.current;
        Nt == null || Nt.focus(), !dt && Nt instanceof HTMLInputElement && Nt.select();
      } else !q.current && Lt.current && !nt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (j) => {
      var Y, Me;
      (Me = (Y = Ze.props).onKeyDownCapture) == null || Me.call(Y, j), re && j.key === " " && j.stopPropagation();
    },
    onClick: (j) => {
      var Y, Me;
      (Me = (Y = Ze.props).onClick) == null || Me.call(Y, j), Kt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (j) => {
      var Y, Me;
      if (Ot.current) {
        Ot.current = !1;
        return;
      }
      (Me = (Y = Ze.props).onFocus) == null || Me.call(Y, j);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (j) => {
      var Me, et, dt, Nt;
      if ((et = (Me = Ze.props).onBlur) == null || et.call(Me, j), !re || !q.current) return;
      const Y = j.relatedTarget;
      Y && ((dt = V.current) != null && dt.contains(Y) || (Nt = L.current) != null && Nt.contains(Y)) || setTimeout(() => {
        var mt;
        const Ye = L.current;
        if (!Ye || !q.current) return;
        const qe = Ye.ownerDocument.activeElement;
        qe && (Ye.contains(qe) || (mt = V.current) != null && mt.contains(qe)) || (n == null || n(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (j) => {
      var Y, Me;
      if ((Me = (Y = Ze.props).onKeyDown) == null || Me.call(Y, j), !(!re || !q.current)) {
        if (j.key === "ArrowDown" || j.key === "ArrowUp") {
          j.preventDefault();
          const et = W.items;
          if (et.length === 0) return;
          const dt = j.key === "ArrowDown" ? 1 : -1, Nt = (W.highlightedIndex + dt + et.length) % et.length;
          W.setHighlighted(Nt, "keyboard");
        } else if (j.key === "Enter") {
          if (j.preventDefault(), cn(j)) return;
          const et = W.highlightedIndex, dt = W.items[et >= 0 ? et : 0];
          dt == null || dt.activate();
        }
      }
    }
  }) : r, Gt = /* @__PURE__ */ R("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ R("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Pe.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Xt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${ze ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return ce(() => {
    if (!t || !Fe) return;
    const j = V.current;
    if (!j) return;
    const Y = j.querySelector("[data-menu-items]") ?? j;
    return _s(Y);
  }, [t, Fe, ze]), /* @__PURE__ */ R(kt.Root, { open: t || G, onOpenChange: rn, modal: !1, children: [
    /* @__PURE__ */ p(kt.Trigger, { asChild: !0, children: pt }),
    /* @__PURE__ */ p(kt.Portal, { container: T ?? void 0, children: /* @__PURE__ */ p(Vs.Provider, { value: C, children: /* @__PURE__ */ p(Us.Provider, { value: k.attrs, children: /* @__PURE__ */ p(Gs.Provider, { value: { chain: N, setChain: D, morph: l, keyboardOpened: E, setKeyboardOpened: S }, children: /* @__PURE__ */ p(qo.Provider, { value: W, children: /* @__PURE__ */ p(lc.Provider, { value: { query: ue, setQuery: xe }, children: /* @__PURE__ */ p(Zl.Provider, { value: ve ? be : null, children: /* @__PURE__ */ p(cc.Provider, { value: Ke, children: /* @__PURE__ */ R(
      kt.Content,
      {
        id: `${Ke}-content`,
        ref: ht,
        onPointerMoveCapture: qs,
        tabIndex: re ? void 0 : -1,
        ...k.attrs,
        "data-ui-fixed": !0,
        className: `${Xt} ${i || ""} ${c || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: We.left,
          top: We.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: i ? void 0 : pe || void 0,
          maxHeight: We.maxH,
          visibility: We.ready ? "visible" : "hidden"
        },
        onPointerLeave: W.pointerLeave,
        onPointerDownOutside: (j) => {
          const Y = j.target;
          Y != null && Y.closest('[role="menu"], [data-radix-menu-content]') && j.preventDefault(), Y && L.current && L.current.contains(Y) && j.preventDefault();
        },
        onInteractOutside: (j) => {
          j.type === "dismissableLayer.focusOutside" && N.length > 0 && j.preventDefault();
        },
        onFocusCapture: re ? (j) => {
          j.target === j.currentTarget && (j.stopPropagation(), kn());
        } : void 0,
        onFocusOutside: re ? (j) => {
          var Me;
          const Y = j.target;
          Y && (Y === L.current || (Me = L.current) != null && Me.contains(Y)) && j.preventDefault();
        } : void 0,
        onCloseAutoFocus: re ? (j) => {
          j.preventDefault(), kn();
        } : void 0,
        children: [
          F && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: Te }, children: /* @__PURE__ */ R("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: he, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(No, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: Ne,
                value: ue,
                onChange: (j) => xe(j.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            ue ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (j) => j.stopPropagation(),
                onClick: () => {
                  var j;
                  xe(""), (j = Ne.current) == null || j.focus();
                },
                children: /* @__PURE__ */ p($r, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          ze ? /* @__PURE__ */ R("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ p(oi, { edge: "top", show: Jt.top }),
            a,
            ye && Gt,
            /* @__PURE__ */ p(oi, { edge: "bottom", show: Jt.bottom })
          ] }) : /* @__PURE__ */ R(At, { children: [
            /* @__PURE__ */ p(oi, { edge: "top", show: Jt.top }),
            a,
            ye && Gt,
            /* @__PURE__ */ p(oi, { edge: "bottom", show: Jt.bottom })
          ] }),
          ve && (y == null ? void 0 : y.footer) !== !1 && /* @__PURE__ */ p(
            rc,
            {
              count: be.count,
              max: y == null ? void 0 : y.max,
              hiddenCount: (y == null ? void 0 : y.hiddenNote) === !1 ? 0 : be.hiddenCount,
              clear: (y == null ? void 0 : y.clear) !== !1,
              theme: C,
              onClear: be.clear,
              hero: {
                label: Ie,
                onClick: () => {
                  be.commit(), rn(!1);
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
function Jf({
  item: t,
  isActive: e,
  itemSize: n,
  itemRender: r,
  closeOnSelect: o,
  onSelect: i,
  d: s
}) {
  const a = _i(() => i(t.id));
  return /* @__PURE__ */ p(
    kt.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${s.rowText} ${e ? "" : s.rowTextHover}`,
      onSelect: (l) => {
        if (a.takeGhost()) {
          l.preventDefault();
          return;
        }
        if (a.suppressSelect()) {
          o || l.preventDefault();
          return;
        }
        o || l.preventDefault(), i(t.id);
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
function Gf({
  open: t,
  onClose: e,
  items: n,
  activeId: r,
  onSelect: o,
  onRename: i,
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
  minItems: C = 1,
  itemRender: N,
  morph: D = !0,
  contentClassName: E
}) {
  const S = Wo(), T = Js(), [A, L] = se(null), [V, q] = se(""), [G, J] = se(null), Q = M(V);
  Q.current = V;
  const K = M(null), re = M(null), [ue, xe] = se(null), I = ee((F) => {
    re.current = F, xe(F);
  }, []), Pe = Gl({
    open: t,
    scroller: () => re.current,
    row: () => {
      var F;
      return ((F = re.current) == null ? void 0 : F.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ce(() => {
    if (!t) return;
    const F = (W) => {
      var ae, Ie;
      const ye = W.target;
      if (ye && ye.closest("input, textarea, [contenteditable]")) {
        if (A && ye === K.current)
          if (W.key === "Enter") {
            if (W.preventDefault(), W.stopImmediatePropagation(), cn(W)) return;
            Ne();
          } else W.key === "Escape" && (W.preventDefault(), W.stopImmediatePropagation(), de());
        return;
      }
      const ve = (ae = re.current) == null ? void 0 : ae.closest(".ui-menu");
      if (!ve || !ve.contains(W.target)) return;
      const ze = ve.ownerDocument, we = [...ve.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], O = [...ve.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], be = [...we, ...O];
      if (W.key === "ArrowDown" || W.key === "ArrowUp") {
        W.preventDefault(), W.stopImmediatePropagation();
        const _ = ze.activeElement;
        let te = _ ? be.indexOf(_) : -1;
        if (te < 0 && _) {
          const ke = _.closest("[data-im-row]"), ot = ke == null ? void 0 : ke.querySelector('[role="menuitem"]:first-child');
          ot && (te = we.indexOf(ot));
        }
        const fe = W.key === "ArrowDown" ? 1 : -1, le = te < 0 ? fe === 1 ? 0 : be.length - 1 : (te + fe + be.length) % be.length, ie = be[le];
        ie == null || ie.focus({ preventScroll: !0 }), Zn((ie == null ? void 0 : ie.closest("[data-im-row]")) ?? ie, "nearest", re.current);
        return;
      }
      if (W.key === "ArrowLeft" || W.key === "ArrowRight") {
        const _ = ze.activeElement, te = _ == null ? void 0 : _.closest("[data-im-row]");
        if (!te) return;
        W.preventDefault(), W.stopImmediatePropagation();
        const fe = [...te.querySelectorAll('[role="menuitem"]')].slice(1);
        if (fe.length === 0) return;
        const le = _ && te.contains(_) ? fe.indexOf(_) : -1, ie = W.key === "ArrowRight" ? 1 : -1, ke = le < 0 ? 0 : (le + ie + fe.length) % fe.length;
        (Ie = fe[ke]) == null || Ie.focus({ preventScroll: !0 });
        return;
      }
    }, U = (ue == null ? void 0 : ue.ownerDocument) ?? null;
    return U == null || U.addEventListener("keydown", F, { capture: !0 }), () => U == null ? void 0 : U.removeEventListener("keydown", F, { capture: !0 });
  }, [t, A, ue]), ce(() => {
    if (!A) return;
    const F = n.find((ve) => ve.id === A);
    F && !V && q(F.name);
    const U = requestAnimationFrame(() => {
      const ve = K.current;
      ve && (ve.focus(), ve.select());
    });
    let W = 0;
    const ye = window.setInterval(() => {
      const ve = K.current;
      if (W++, !ve || W > 12) {
        clearInterval(ye);
        return;
      }
      ve.ownerDocument.activeElement !== ve && (ve.focus(), ve.select());
    }, 50);
    return () => {
      cancelAnimationFrame(U), clearInterval(ye);
    };
  }, [A]), ce(() => {
    if (A) {
      const F = n.find((U) => U.id === A);
      F && !V && q(F.name);
    }
  }, [A, n]);
  const Ke = (F, U) => {
    J(null), L(F), q(U);
  }, Ne = () => {
    if (!A) return;
    const F = Q.current.trim(), U = n.some((ye) => ye.id === A);
    if (!F) {
      if (!U) {
        const ye = i(A, F);
        if (typeof ye == "string" && ye) {
          J(ye);
          return;
        }
      }
      L(null), q(""), J(null);
      return;
    }
    const W = i(A, F);
    if (typeof W == "string" && W) {
      J(W);
      return;
    }
    J(null), L(null), q("");
  }, de = () => {
    L(null), q(""), J(null);
  }, he = w || y.replace(/S$/, "").replace(/s$/, ""), Re = !!A && !n.some((F) => F.id === A) && A ? [...n, { id: A, name: "" }] : n;
  return /* @__PURE__ */ R(Vo, { open: t, onOpenChange: (F) => {
    if (F)
      L(null), q(""), J(null);
    else {
      const U = !!A && n.some((W) => W.id === A);
      A && U && V.trim() && i(A, V.trim()), L(null), q(""), J(null);
    }
    (!F || !m) && e(F);
  }, width: "w-80", theme: g, align: x, trigger: k, morph: D, contentClassName: E, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${S.headerText}`, children: y }),
    /* @__PURE__ */ p("div", { ref: I, "data-im-list": !0, onPointerEnter: Pe.engage, onPointerDown: Pe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Re.map((F) => {
      const U = F.id === r, W = A === F.id, ye = W && !n.some((we) => we.id === F.id), ve = F.name.trim() || (ye ? `new ${he}` : "item"), ze = !!F.builtin;
      return /* @__PURE__ */ R(Tt.Fragment, { children: [
        /* @__PURE__ */ p("div", { "data-im-row": F.id, "data-active": U ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${U || W ? S.rowActiveBg : S.rowHoverBg} ${A && !W ? "opacity-40 pointer-events-none" : ""}`, children: W ? /* @__PURE__ */ R(At, { children: [
          /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
            "input",
            {
              ref: K,
              autoFocus: !0,
              value: V,
              "aria-label": ye ? `Name new ${he}` : `Rename ${ve}`,
              onChange: (we) => {
                q(we.target.value), G && J(null);
              },
              onKeyDown: (we) => {
                if (we.key === "Enter") {
                  if (we.preventDefault(), we.stopPropagation(), cn(we)) return;
                  Ne();
                }
                we.key === "Escape" && (we.preventDefault(), we.stopPropagation(), de());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: rt ? { ...T, fontSize: "max(16px, 1rem)" } : T
            }
          ) }),
          /* @__PURE__ */ p(
            kt.Item,
            {
              "aria-label": ye ? `Create ${he}` : `Confirm rename ${ve}`,
              title: ye ? `Create ${he}` : `Confirm rename ${ve}`,
              className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${S.editConfirm}`,
              onSelect: (we) => {
                we.preventDefault(), Ne();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p(fr, { className: S.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ p(
            kt.Item,
            {
              "aria-label": ye ? `Cancel new ${he}` : `Cancel rename ${ve}`,
              title: ye ? `Cancel new ${he}` : `Cancel rename ${ve}`,
              className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${S.editCancel}`,
              onSelect: (we) => {
                we.preventDefault(), de();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ p($r, { className: S.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ R(At, { children: [
          /* @__PURE__ */ p(
            Jf,
            {
              item: F,
              isActive: U,
              itemSize: T,
              itemRender: N,
              closeOnSelect: h,
              onSelect: o,
              d: S
            }
          ),
          !ze && /* @__PURE__ */ R(At, { children: [
            /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Rename ${ve}`,
                title: `Rename ${ve}`,
                className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? S.btnActive : S.btnBase}`,
                onSelect: (we) => {
                  we.preventDefault(), Ke(F.id, F.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(od, { className: S.btnIcon, "aria-hidden": !0 })
              }
            ),
            s && /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Duplicate ${ve}`,
                title: `Duplicate ${ve}`,
                className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? S.btnActive : S.btnBase}`,
                onSelect: (we) => {
                  we.preventDefault();
                  const O = s(F.id);
                  O && Ke(O, `${F.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ p(Ml, { className: S.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ p(
              kt.Item,
              {
                "aria-label": `Delete ${ve}`,
                title: `Delete ${ve}`,
                className: `shrink-0 ${S.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= C ? S.btnDisabled : U ? S.btnDangerActive : S.btnDanger}`,
                onSelect: (we) => {
                  we.preventDefault(), a(F.id);
                },
                onTouchStart: () => {
                },
                disabled: m || n.length <= C,
                children: /* @__PURE__ */ p(ps, { className: S.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        W && G && /* @__PURE__ */ p(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: G
          }
        )
      ] }, F.id);
    }) }),
    /* @__PURE__ */ R("div", { className: `shrink-0 ${A ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ R(At, { children: [
        /* @__PURE__ */ p(kt.Separator, { className: S.separator }),
        /* @__PURE__ */ R(
          kt.Item,
          {
            className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
            onSelect: (F) => {
              F.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(eo, { className: `${S.btnIcon} ${S.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (l || c || u || f) && /* @__PURE__ */ p(kt.Separator, { className: S.separator }),
      l && /* @__PURE__ */ R(
        kt.Item,
        {
          className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault();
            const U = l();
            U && Ke(U, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Ki, { className: `${S.btnIcon} ${S.icon}` }),
            "New ",
            he
          ]
        }
      ),
      c && /* @__PURE__ */ R(
        kt.Item,
        {
          className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ R("svg", { className: `${S.btnIcon} ${S.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      u && /* @__PURE__ */ R(
        kt.Item,
        {
          className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ R("svg", { className: `${S.btnIcon} ${S.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ R(
        kt.Item,
        {
          className: `w-full text-left ${S.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${S.itemDefault} ui-row`,
          onSelect: (F) => {
            F.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(ps, { className: `${S.btnIcon} ${S.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function jr({
  onClick: t,
  icon: e,
  disabled: n = !1,
  variant: r = "default",
  className: o = "",
  children: i,
  keepOpen: s = !1,
  selected: a = !1,
  rightAction: l,
  trailing: c,
  group: u,
  itemId: d
}) {
  var re;
  Ys();
  const f = Wo(), h = Js(), m = sc(), g = M(!1), x = M(null), v = Tf(), y = !!v && d !== void 0, w = v && d !== void 0 ? v.isSelected(d) : a, k = n || (v && d !== void 0 ? !v.canToggle(d) : !1), C = () => {
    k || (v && d !== void 0 ? v.toggle(d) : t());
  }, N = _i(C, k), { myIndex: D, highlighted: E, pointerMove: S, api: T } = uc({
    label: () => ac(i),
    activate: C,
    disabled: k,
    group: u,
    itemId: d
  }), { query: A } = Vf(), L = A.trim() !== "" && D < 0, V = Yf(), q = u == null ? void 0 : u.trim(), G = !!q && D >= 0 && (D === 0 || ((re = T == null ? void 0 : T.items[D - 1]) == null ? void 0 : re.group) !== q), J = q && v ? ((T == null ? void 0 : T.items) ?? []).filter((ue) => ue.group === q && ue.itemId).map((ue) => ue.itemId).filter((ue) => !v.isDisabled(ue)) : [], Q = v && J.length > 0 ? v.groupState(J) : "none", K = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ R(At, { children: [
    G && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": q,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${v && J.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: v && J.length > 0 ? /* @__PURE__ */ R("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${q}`,
              onMouseDown: (ue) => ue.preventDefault(),
              onClick: () => v.toggleGroup(J),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                Ti,
                {
                  checked: Q === "all",
                  indeterminate: Q === "some",
                  indicator: v.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: q })
        ] }) : q
      }
    ) }),
    /* @__PURE__ */ R(
      kt.Item,
      {
        ref: x,
        id: V && D >= 0 ? `${V}-opt-${D}` : void 0,
        "data-ei": D >= 0 ? D : void 0,
        ...y ? { role: "menuitemcheckbox", "aria-checked": w } : {},
        style: { ...h, display: L ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${K} ${y ? "" : a ? "ui-item-selected" : ""} ${E ? "ui-item-highlighted" : ""} ${k ? "opacity-30 pointer-events-none" : ""} ${o}`,
        onSelect: (ue) => {
          if (g.current) {
            g.current = !1;
            return;
          }
          if (N.takeGhost()) {
            ue.preventDefault();
            return;
          }
          if (N.suppressSelect()) {
            (s || y) && ue.preventDefault();
            return;
          }
          if (y) {
            ue.preventDefault(), v && d !== void 0 && v.toggle(d);
            return;
          }
          s && ue.preventDefault(), t();
        },
        onClick: N.onClick,
        onPointerDown: N.onPointerDown,
        onPointerUp: N.onPointerUp,
        onPointerCancel: N.onPointerCancel,
        onPointerMove: S,
        onTouchStart: () => {
        },
        disabled: k,
        children: [
          y && /* @__PURE__ */ p(Ti, { checked: w, disabled: k, indicator: v.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: i }),
          c && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: c }),
          l && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: l.title,
              onPointerDown: (ue) => {
                ue.stopPropagation(), ue.preventDefault(), g.current = !0, l.onClick();
              },
              onPointerUp: (ue) => ue.stopPropagation(),
              onClick: (ue) => {
                ue.stopPropagation(), ue.preventDefault();
              },
              children: l.icon
            }
          )
        ]
      }
    )
  ] });
}
function dc({ id: t, label: e, icon: n, width: r, side: o = "right", children: i, contentClassName: s, touchPresentation: a }) {
  const { chain: l, setChain: c, morph: u, keyboardOpened: d, setKeyboardOpened: f } = Hn(Gs), h = l.includes(t), m = a ?? "replace", g = rt && m === "accordion", x = rt && m === "replace", v = l[l.length - 1] === t;
  Ys();
  const y = _f(), w = Dr(), k = Fo();
  jo((w == null ? void 0 : w.ownerDocument) ?? k);
  const C = M(null), N = M(null), D = M(null), E = M(null), S = M(0), T = M(0), A = M(null), L = M(null), [V, q] = se(h), [G, J] = se(!1), Q = !h && V;
  ce(() => {
    h && q(!0);
  }, [h]), ce(() => () => {
    L.current != null && window.clearTimeout(L.current), L.current = null;
  }, []);
  const K = () => c((_) => {
    const te = _.indexOf(t);
    return te >= 0 ? _.slice(0, te) : _;
  }), re = (_, te) => {
    var ht;
    const fe = (ht = C.current) == null ? void 0 : ht.ownerDocument;
    if (!fe) return;
    let le = 0;
    const ie = () => {
      fe.removeEventListener("click", ke, !0), fe.removeEventListener("pointerdown", ot, !0), le && window.clearTimeout(le);
    }, ke = (We) => {
      if (Math.hypot(We.clientX - _, We.clientY - te) > 14) {
        ie();
        return;
      }
      const H = We.target;
      if (H != null && H.closest('[role="menuitem"]')) {
        ie();
        return;
      }
      We.preventDefault(), We.stopImmediatePropagation(), ie();
    }, ot = () => ie();
    fe.addEventListener("click", ke, !0), fe.addEventListener("pointerdown", ot, !0), le = window.setTimeout(ie, 600);
  }, ue = () => {
    if (x && Ur(u)) {
      const _ = N.current, te = E.current;
      if (_ && te && _.isConnected && te.isConnected) {
        const fe = _.getBoundingClientRect();
        delete te.dataset.submenuOpen, delete te.dataset.submenuInert, _.style.visibility = "hidden", Ei(T, te, fe);
      }
    }
    K();
  }, xe = Wi(), I = Xs(), Pe = M(I);
  Pe.current = I;
  const Ke = M(null);
  ce(() => {
    var te;
    const _ = {
      label: e,
      activate: () => {
        f(t), c((fe) => fe.includes(t) ? fe : [...fe, t]);
      },
      submenu: !0
    };
    return Ke.current = _, (te = Pe.current) == null ? void 0 : te.register(_);
  }, []);
  const Ne = I && Ke.current ? I.items.indexOf(Ke.current) : -1, de = Ne >= 0 && Ne === I.highlightedIndex, he = ee(() => {
    const _ = C.current;
    if (!_ || !_.isConnected) return null;
    const te = _.getBoundingClientRect();
    return { left: te.left, top: te.top, width: te.width, height: te.height };
  }, []), Te = Ho({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: u && !x,
    anchor: he,
    onClosed: () => q(!1)
  }), Re = M(() => {
  }), F = M(() => {
  }), U = M(() => {
  });
  Qs(h && v, xe, Re, {
    onCloseSub: () => {
      ue(), I && Ne >= 0 && I.setHighlighted(Ne, "keyboard");
    }
  });
  const W = M(d);
  W.current = d, ce(() => {
    h && (W.current === t ? (xe.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var _;
      return (_ = N.current) == null ? void 0 : _.focus();
    }), f(null)) : xe.setHighlighted(-1, "keyboard"));
  }, [h]), ea(h, F), Zs(h, xe, Re, N, !v, U), ce(() => {
    if (!g || !h) return;
    const _ = C.current, te = (_ == null ? void 0 : _.closest("[data-submenu-panel]")) ?? (_ == null ? void 0 : _.closest('[role="menu"]'));
    if (te)
      return te.dataset.submenuOpen = "accordion", () => {
        delete te.dataset.submenuOpen;
      };
  }, [g, h]);
  const [ye, ve] = se(null);
  at(() => {
    const _ = N.current;
    if (!_) return;
    const te = () => {
      const ie = D.current;
      if (!ie) {
        _.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ke = getComputedStyle(ie), ot = (parseFloat(ke.top) || 0) + ie.getBoundingClientRect().height + (parseFloat(ke.marginBottom) || 0);
      _.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, ot)}px`);
    };
    te();
    const fe = D.current;
    if (!fe) return () => {
      _.style.removeProperty("--ui-submenu-sticky-top");
    };
    const le = new ResizeObserver(te);
    return le.observe(fe), () => {
      le.disconnect(), _.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, ye, G]), ce(() => {
    if (!h || !G) return;
    const _ = N.current;
    if (_)
      return _s(_);
  }, [h, G, ye]), at(() => {
    if (!h || !rt || g) {
      ve(null);
      return;
    }
    const _ = C.current, te = _ == null ? void 0 : _.closest('[role="menu"]');
    if (!_ || !te) return;
    E.current = te;
    const fe = _.getBoundingClientRect(), le = te.getBoundingClientRect(), ie = parseInt(getComputedStyle(te).zIndex, 10) || 0;
    ve({
      presentation: "replace",
      sideOffset: le.left - fe.right,
      alignOffset: le.top - fe.top,
      width: le.width,
      childZ: ie + 2
    }), te.dataset.submenuOpen = "replace", N.current && Ur(u) && (N.current.style.visibility = "hidden");
    const ke = window.setTimeout(() => {
      te.isConnected && (te.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ke), delete te.dataset.submenuOpen, delete te.dataset.submenuInert, E.current === te && (E.current = null);
    };
  }, [h, m]), at(() => {
    if (!h || !x || !ye || !G || !Ur(u)) return;
    const _ = N.current, te = E.current;
    if (!_ || !te) return;
    _.style.visibility = "hidden";
    let fe = 0, le = 0;
    return fe = requestAnimationFrame(() => {
      le = requestAnimationFrame(() => {
        if (!_.isConnected || !te.isConnected) return;
        const ie = te.getBoundingClientRect();
        !ie.width || !ie.height || (_.style.visibility = "visible", Ei(S, _, ie));
      });
    }), () => {
      cancelAnimationFrame(fe), cancelAnimationFrame(le);
    };
  }, [h, x, ye, G]), Tt.useLayoutEffect(() => {
    var te;
    if (!h || xe.highlightedIndex < 0 || xe.pointerDriven) return;
    const _ = (te = N.current) == null ? void 0 : te.querySelector(`[data-ei="${xe.highlightedIndex}"]`);
    Zn(_, "nearest", N.current);
  }, [h, xe.highlightedIndex, xe.pointerDriven]);
  const ze = M(null), we = ee((_) => {
    var te;
    if (_) {
      _.addEventListener("keydown", Re.current, { capture: !0 }), _.addEventListener("wheel", F.current, { passive: !1 });
      const fe = _.ownerDocument;
      ze.current = fe, fe.addEventListener("keydown", U.current, { capture: !0 });
    } else
      (te = ze.current) == null || te.removeEventListener("keydown", U.current, { capture: !0 }), ze.current = null;
    N.current = _, J(!!_), Te(_);
  }, [Te]), O = Ct(), be = { padding: `${ne(8, 12, O)}px ${ne(12, 16, O)}px`, fontSize: ne(12, 14, O) }, ae = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${de ? " ui-item-highlighted" : ""}${Q ? " ui-sub-closing" : ""}`, Ie = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ R(kt.Sub, { open: h || V, onOpenChange: (_) => c((te) => {
    if (!_) {
      const fe = te.indexOf(t);
      return fe >= 0 ? te.slice(0, fe) : te;
    }
    return te.includes(t) ? te : [...te, t];
  }), children: [
    /* @__PURE__ */ R(
      kt.SubTrigger,
      {
        ref: C,
        "data-ei": Ne >= 0 ? Ne : void 0,
        "data-submenu-header": rt ? "true" : void 0,
        style: be,
        className: ae,
        onTouchStart: () => {
        },
        onPointerMove: (_) => {
          const te = ji(_.nativeEvent);
          I && Ne >= 0 && te && I.setHighlighted(Ne, "pointer"), te && _.defaultPrevented && _.pointerType !== "touch" && !h && !g && L.current == null && (L.current = window.setTimeout(() => {
            L.current = null, f(null), c((fe) => fe.includes(t) ? fe : [...fe, t]);
          }, 100));
        },
        onPointerLeave: () => {
          L.current != null && (window.clearTimeout(L.current), L.current = null);
        },
        onPointerDown: (_) => {
          _.pointerType === "pen" ? (_.preventDefault(), c((te) => h ? te.slice(0, te.indexOf(t)) : [...te, t])) : x && _.pointerType === "touch" && (A.current = { x: _.clientX, y: _.clientY });
        },
        onPointerUp: (_) => {
          if (!x || _.pointerType !== "touch") return;
          const te = A.current;
          A.current = null, !(!te || h) && (Math.hypot(_.clientX - te.x, _.clientY - te.y) > 8 || (f(null), re(_.clientX, _.clientY), c((fe) => fe.includes(t) ? fe : [...fe, t])));
        },
        onPointerCancel: () => {
          A.current = null;
        },
        onClick: (_) => {
          if (ql(_.currentTarget, _)) {
            _.preventDefault();
            return;
          }
          !g || !h || (_.preventDefault(), _.stopPropagation(), ue());
        },
        children: [
          o === "left" && /* @__PURE__ */ p(Si, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ R("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: n }),
            e
          ] }),
          o === "right" && /* @__PURE__ */ p(Si, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    g && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: i }),
    !g && /* @__PURE__ */ p(kt.Portal, { container: w ?? void 0, children: /* @__PURE__ */ p(
      kt.SubContent,
      {
        ref: we,
        ...y,
        onPointerMoveCapture: qs,
        "data-submenu-content": !0,
        "data-submenu-presentation": ye == null ? void 0 : ye.presentation,
        className: Ie,
        align: ye ? "start" : void 0,
        sideOffset: ye ? ye.sideOffset : 8,
        alignOffset: ye ? ye.alignOffset : -4,
        collisionPadding: 8,
        style: ye ? { width: ye.width, zIndex: ye.childZ } : void 0,
        onPointerLeave: xe.pointerLeave,
        onFocusOutside: (_) => {
          const te = _.target, fe = N.current;
          if (!te || !fe) return;
          const le = te.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!le) return;
          if (fe.contains(te) || fe.contains(le)) {
            _.preventDefault();
            return;
          }
          const ie = le.getAttribute("aria-labelledby"), ke = ie ? te.ownerDocument.getElementById(ie) : null;
          ke && fe.contains(ke) && _.preventDefault();
        },
        children: /* @__PURE__ */ R(qo.Provider, { value: xe, children: [
          ye && /* Back is a NORMAL menu item (same row height/padding as every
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
                  onClick: ue,
                  icon: /* @__PURE__ */ p(El, { className: "h-3.5 w-3.5 shrink-0" }),
                  children: e
                }
              )
            }
          ),
          i
        ] })
      }
    ) })
  ] });
}
const Or = 8, lb = ({ open: t, x: e, y: n, onClose: r, children: o, containerRef: i, label: s = "Context menu", theme: a, morph: l = !0 }) => {
  const c = nn(), u = a ? { theme: a, attrs: { "data-theme": a } } : c ? Jl(void 0, c) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = u, f = Ct(), h = ne(12, 14, f), m = M(null), g = Bo(), [x, v] = se(!1), [y, w] = se([]), [k, C] = se(null), N = Wi();
  jo((g == null ? void 0 : g.document) ?? null, t ? { x: e, y: n } : null), ce(() => {
    if (t)
      return N.setHighlighted(-1, "keyboard"), Yl(r);
  }, [t, r]);
  const D = M({ left: e, top: n });
  t && (D.current = { left: e, top: n });
  const E = ee(() => ({ left: D.current.left, top: D.current.top, width: 0, height: 0 }), []), S = Ho({
    visible: !0,
    morph: l,
    anchor: E,
    cloneOnUnmount: !0
  }), T = M(() => {
  }), A = M(() => {
  }), L = M(() => {
  });
  Qs(t, N, T), at(() => {
    if (!t || N.highlightedIndex < 0 || N.pointerDriven) return;
    const Q = m.current;
    Zn(
      Q == null ? void 0 : Q.querySelector(`[data-ei="${N.highlightedIndex}"]`),
      "nearest",
      Q
    );
  }, [t, N.highlightedIndex, N.pointerDriven]), ea(t, A), Zs(t, N, T, m, y.length > 0, L);
  const V = M(null), q = ee((Q) => {
    var K;
    if (Q) {
      Q.addEventListener("keydown", T.current, { capture: !0 }), Q.addEventListener("wheel", A.current, { passive: !1 });
      const re = Q.ownerDocument;
      V.current = re, re.addEventListener("keydown", L.current, { capture: !0 });
    } else
      (K = V.current) == null || K.removeEventListener("keydown", L.current, { capture: !0 }), V.current = null;
    m.current = Q, v(!!Q), S(Q);
  }, [S]), [G, J] = se(null);
  return at(() => {
    var F;
    if (!t || !x || !m.current) return;
    const Q = m.current, K = Q.offsetWidth, re = Q.offsetHeight, ue = g ?? null, I = (ue ? Er(ue) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Pe = (F = i == null ? void 0 : i.current) == null ? void 0 : F.getBoundingClientRect(), Ke = Pe ? Math.min(Pe.right, I.x + I.width) : I.x + I.width, Ne = Pe ? Math.min(Pe.bottom, I.y + I.height) : I.y + I.height, de = Pe ? Math.max(Pe.left, I.x) : I.x, he = Pe ? Math.max(Pe.top, I.y) : I.y;
    let Te = Math.max(he + Or, D.current.top), Re = Math.max(de + Or, D.current.left);
    Re + K > Ke && (Re = Math.max(de + Or, Ke - K - Or)), Te + re > Ne && (Te = Math.max(he + Or, Ne - re - Or)), J({ left: Re, top: Te });
  }, [t, x, e, n, i]), t ? /* @__PURE__ */ R(kt.Root, { open: t, onOpenChange: (Q) => {
    Q || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(kt.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(kt.Portal, { children: /* @__PURE__ */ p(Vs.Provider, { value: d, children: /* @__PURE__ */ p(Us.Provider, { value: u.attrs, children: /* @__PURE__ */ p(Gs.Provider, { value: { chain: y, setChain: w, morph: l, keyboardOpened: k, setKeyboardOpened: C }, children: /* @__PURE__ */ p(qo.Provider, { value: N, children: /* @__PURE__ */ p(
      kt.Content,
      {
        ref: q,
        onPointerMoveCapture: qs,
        ...u.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (G == null ? void 0 : G.left) ?? D.current.left,
          top: (G == null ? void 0 : G.top) ?? D.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: N.pointerLeave,
        children: o
      }
    ) }) }) }) }) })
  ] }) : null;
}, cb = ({ onClick: t, variant: e = "default", icon: n, disabled: r = !1, selected: o = !1, trailing: i, children: s }) => {
  const a = Ct(), l = { padding: `${ne(8, 12, a)}px ${ne(12, 16, a)}px`, fontSize: ne(12, 14, a) }, c = Xs(), u = M(c);
  u.current = c;
  const d = M(null), f = Vl();
  ce(() => {
    var x;
    const g = { label: ac(s), activate: () => {
      r || t();
    } };
    return d.current = g, (x = u.current) == null ? void 0 : x.register(g);
  }, []);
  const h = c && d.current ? c.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === c.highlightedIndex;
  return /* @__PURE__ */ R(
    kt.Item,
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
        !r && c && h >= 0 && ji(g.nativeEvent) && c.setHighlighted(h, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: l,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : e === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${o ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: s }),
        i && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: i })
      ]
    }
  );
}, ub = () => /* @__PURE__ */ p(kt.Separator, { className: "ui-sep my-1" }), db = (t) => /* @__PURE__ */ p(dc, { ...t, width: t.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), yt = 8, fc = "[data-modal-stack]", bi = 0.94;
function $a({
  iconSize: t,
  boxSize: e,
  marginY: n,
  marginRight: r
}) {
  return /* @__PURE__ */ p(
    gr.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: n, marginBottom: n, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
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
function Xf(t, e, n) {
  const r = ++t.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${bi})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t.current === r && (e.style.transition = `transform ${ln}ms ${dr}`, e.style.transform = "none", window.setTimeout(() => {
        t.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", n());
      }, ln + 60));
    });
  });
}
function Da(t, e, n) {
  const r = ++t.current, o = e.getBoundingClientRect(), i = 1 - bi, s = { left: o.left + o.width * i / 2, top: o.top + o.height * i / 2, width: o.width * bi, height: o.height * bi };
  e.style.transition = `transform ${ln}ms ${dr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Bl(o, s), e.style.opacity = "0", window.setTimeout(() => {
    t.current === r && (e.style.visibility = "hidden", n(), requestAnimationFrame(() => {
      t.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, ln + 60);
}
function ns(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => wn(n) && n !== t && n.matches(fc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function ii(t) {
  const e = t.parentNode;
  return e ? Array.from(e.children).filter((n) => wn(n) && n !== t && n.matches(fc) && (n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((n) => n.getAttribute("data-state") === "open") : [];
}
function Ai({
  open: t,
  onClose: e,
  title: n,
  icon: r,
  width: o,
  footer: i,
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
  const x = nn(), v = Ks(
    { mode: h, accent: g, surface: m, context: "surface" },
    x
  ), y = v.mode, w = v.surface, k = v.accent, C = M(null), N = M(null), D = M(null), E = Ct(), S = ne(20, 24, E), T = ne(10, 12, E), A = ne(12, 14, E), L = ne(14, 16, E), V = ne(20, 24, E), q = ne(20, 24, E), G = ne(20, 24, E), J = ne(14, 16, E), Q = ne(16, 20, E), K = ne(36, 44, E), re = -(K - Math.round(A * 1.42)) / 2, ue = -(K - Math.round(L * 1.42)) / 2, xe = -(K - J) / 2, I = -(K - Q) / 2, Pe = ne(10, 12, E), Ke = ne(12, 14, E), Ne = ne(8, 10, E), de = ne(4, 6, E), he = { padding: `${T}px ${S}px` }, Te = { fontSize: A }, Re = { padding: `${q}px ${V}px 16px ${V}px` }, F = { fontSize: L }, U = { padding: `0 ${V}px 16px` }, W = { padding: `${G}px ${V}px` }, ye = { fontSize: Pe, padding: `${de}px ${Ne}px` }, [ve, ze] = se(!1), we = M(null), O = ee((z) => {
    C.current = z, z && (we.current = z), ze(z !== null);
  }, []), be = Dr(), ae = Bo(), Ie = M(ae);
  Ie.current = ae;
  const _ = M(null), te = M(!1), [fe, le] = se(null), ie = M(null), ke = M(!1), ot = M(!1), ht = M(0), We = M({ w: 0, h: 0 }), H = M(!1), [pe, _e] = se(!1), [Fe, He] = se(!1), Jt = M(0), wt = M(!1), [rn, Lt] = se(!1), Pt = M(l);
  Pt.current = l;
  const nt = M(!1), Kt = M(!1), Ze = () => {
    Kt.current = !0, _e(!0);
  }, Ot = () => {
    Kt.current = !1, _e(!1);
  };
  ce(() => {
    t || (le(null), H.current = !1, ke.current = !1, He(!1));
  }, [t]), at(() => {
    if (t && !te.current) {
      const z = Ie.current ?? (typeof window < "u" ? window : null), Se = (z == null ? void 0 : z.document) ?? (typeof document < "u" ? document : null);
      Se && (we.current = null, _.current = Jd(Se, C.current));
    }
    te.current = t;
  }, [t]);
  const kn = ee((z) => {
    z.preventDefault();
    const Se = _.current;
    if (!Se) return;
    const Ae = we.current;
    Ae && (Ae.isConnected || (_.current = null, Gd(Se, Ae)));
  }, []);
  at(() => {
    if (!t || H.current || !ve || !C.current) return;
    H.current = !0;
    const z = C.current.getBoundingClientRect(), Se = Ie.current ?? null, Ae = (Se == null ? void 0 : Se.innerWidth) ?? 0, Ce = rr(Se);
    le({
      left: Math.max(yt, Math.min((Ae - z.width) / 2, Ae - z.width - yt)),
      top: Math.max(Ce.top + yt, Math.min(Ce.top + (Ce.height - z.height) / 2, Ce.bottom - z.height - yt))
    });
  }, [t, ve]), at(() => {
    if (!t || !ve || !l || Fr() || !C.current) return;
    const z = C.current, Se = ns(z), Ae = Se[Se.length - 1];
    Ze(), Ae ? Ei(Jt, z, Ae.getBoundingClientRect(), Ot) : Xf(Jt, z, Ot);
  }, [t, ve]);
  const pt = ee(() => {
    if (!d || wt.current) return;
    const z = C.current, Se = !!z && ns(z).length > 0;
    if (!z || !l || Fr() || Se) {
      e();
      return;
    }
    wt.current = !0, Lt(!0), nt.current = !0, Ze(), Da(Jt, z, () => {
      wt.current = !1, Lt(!1), Ot(), e();
    });
  }, [l, e, d]), Gt = ee(() => {
    const z = C.current;
    if (!z || nt.current || !Pt.current || Fr() || ns(z).length > 0) return;
    const Se = z.ownerDocument, Ae = z.cloneNode(!0);
    Ae.removeAttribute("data-modal-stack"), Ae.removeAttribute("data-state"), Ae.removeAttribute("role"), Ae.removeAttribute("data-aria-hidden"), Ae.removeAttribute("tabindex"), Ae.setAttribute("aria-hidden", "true"), Ae.style.pointerEvents = "none", Se.body.appendChild(Ae), Da({ current: 0 }, Ae, () => {
      Ae.isConnected && Ae.remove();
    });
  }, []);
  at(() => () => Gt(), [Gt]);
  const Xt = M(t);
  at(() => {
    const z = Xt.current;
    Xt.current = t, z && !t && Gt();
  }, [t, ve, Gt]), ce(() => {
    if (!t || !ve || !l || !C.current) return;
    const z = C.current, Se = z.parentNode;
    if (!Se) return;
    let Ae = 0, Ce = null, Ue = !1;
    const lt = () => {
      Ae = 0;
      const Ge = ii(z);
      if (Ge.length > 0)
        z.style.opacity = "", z.style.pointerEvents = "", Ce = Ge[Ge.length - 1].getBoundingClientRect(), Ue = !0, Ae = requestAnimationFrame(lt);
      else if (Ue) {
        Ue = !1, Ce && !Fr() && (Ze(), Ei(Jt, z, Ce, Ot)), Ce = null;
        const Xe = Ie.current ?? null;
        Xe == null || Xe.setTimeout(() => {
          !z || !z.isConnected || getComputedStyle(z).opacity !== "1" && (z.style.opacity = "1", z.style.pointerEvents = "");
        }, 240);
      }
    }, ft = new MutationObserver(() => {
      !Ae && ii(z).length > 0 && (Ae = requestAnimationFrame(lt));
    });
    return ft.observe(Se, { childList: !0 }), () => {
      ft.disconnect(), Ae && cancelAnimationFrame(Ae);
    };
  }, [t, ve]), ce(() => {
    if (!ve || !l || Fr() || !C.current) return;
    const z = C.current;
    let Se = Math.round(z.getBoundingClientRect().height), Ae = !1;
    const Ce = new ResizeObserver(() => {
      if (!z.isConnected) return;
      const Ue = Math.round(z.getBoundingClientRect().height);
      if (!Ae) {
        Ae = !0, Se = Ue;
        return;
      }
      if (Math.abs(Ue - Se) < 1) return;
      if (ie.current || wt.current || ii(z).length > 0) {
        Se = Ue;
        return;
      }
      if (Kt.current) return;
      const lt = Se;
      Se = Ue, Ze();
      const ft = z.getBoundingClientRect(), Ge = rr(Ie.current ?? null), Xe = !ke.current && !ot.current, Rt = Xe ? Ge.top + (Ge.height - lt) / 2 : ft.top, B = Xe ? Ge.top + (Ge.height - Ue) / 2 : ft.top;
      z.style.transition = "none", z.style.height = `${lt}px`, Xe && (z.style.top = `${Rt}px`), N.current && (N.current.style.overflow = "hidden"), z.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          z.style.height === `${lt}px` && (z.style.transition = `height ${ln}ms ${dr}${Xe ? `, top ${ln}ms ${dr}` : ""}`, z.style.height = `${Ue}px`, Xe && (z.style.top = `${B}px`), window.setTimeout(() => {
            z.style.height === `${Ue}px` && (z.style.transition = "", z.style.height = "", N.current && (N.current.style.overflow = ""), Xe && le({ left: ft.left, top: B }), Ot());
          }, ln + 60));
        });
      });
    });
    return Ce.observe(z), () => Ce.disconnect();
  }, [ve]), ce(() => {
    if (!ve || !C.current || l && !Fr()) return;
    const z = C.current, Se = new ResizeObserver(() => {
      if (!z.isConnected || ie.current || wt.current || ot.current || ii(z).length > 0) return;
      const Ae = Ie.current ?? null, Ce = rr(Ae), Ue = (Ae == null ? void 0 : Ae.innerWidth) ?? 0, lt = z.getBoundingClientRect(), ft = Math.max(Ce.top + yt, Math.min(lt.top, Ce.bottom - lt.height - yt)), Ge = Math.max(yt, Math.min(lt.left, Ue - lt.width - yt));
      (Math.abs(ft - lt.top) > 0.5 || Math.abs(Ge - lt.left) > 0.5) && le({ left: Ge, top: ft });
    });
    return Se.observe(z), () => Se.disconnect();
  }, [ve, l]);
  const j = ee(() => {
    const z = C.current;
    if (!z) return null;
    const Se = z.getBoundingClientRect();
    return { left: Se.left, top: Se.top, width: Se.width, height: Se.height };
  }, []), Y = ee((z, Se) => {
    const Ae = Ie.current ?? null, Ce = (Ae == null ? void 0 : Ae.innerWidth) ?? 0, Ue = rr(Ae), lt = j(), ft = lt ? lt.width : Math.min(Ce - yt * 2, 576), Ge = lt ? lt.height : Math.min(Ue.height - yt * 2, 400);
    return {
      left: Math.max(yt, Math.min(z, Ce - ft - yt)),
      top: Math.max(Ue.top + yt, Math.min(Se, Ue.bottom - Ge - yt))
    };
  }, [j]);
  ce(() => {
    if (!t) return;
    const z = Ie.current ?? null, Se = (z == null ? void 0 : z.visualViewport) ?? null;
    if (!z || !Se) return;
    const Ae = 120;
    ot.current = !1, We.current = { w: z.innerWidth, h: z.innerHeight };
    let Ce = 0;
    const Ue = () => {
      if (wt.current || ie.current) return;
      const ft = (z == null ? void 0 : z.innerHeight) ?? 0, Ge = (z == null ? void 0 : z.innerWidth) ?? 0, Rt = rr(z).height < ft - Ae, B = ft < We.current.h - Ae && Ge === We.current.w;
      Rt || B ? (ot.current = !0, ht.current && (clearTimeout(ht.current), ht.current = 0)) : ht.current || (ht.current = (z == null ? void 0 : z.setTimeout(() => {
        ot.current = !1, ht.current = 0, He(!1);
      }, 600)) ?? 0), He(ot.current), !Ce && (Ce = requestAnimationFrame(() => {
        var Ve;
        Ce = 0;
        const $e = C.current;
        if (!$e) return;
        const Be = rr(Ie.current ?? null), it = $e.getBoundingClientRect(), Qe = ((Ve = Ie.current) == null ? void 0 : Ve.innerWidth) ?? 0, tt = (z == null ? void 0 : z.innerHeight) ?? 0, Ht = Be.height < tt - Ae || tt < We.current.h - Ae && (z == null ? void 0 : z.innerWidth) === We.current.w;
        We.current = { w: (z == null ? void 0 : z.innerWidth) ?? 0, h: tt };
        const vt = it.top >= Be.top + yt && it.bottom <= Be.bottom - yt, en = () => {
          le({
            left: Math.max(yt, Math.min((Qe - it.width) / 2, Qe - it.width - yt)),
            top: Math.max(Be.top + yt, Math.min(Be.top + (Be.height - it.height) / 2, Be.bottom - it.height - yt))
          });
        };
        if (Ht && !rt) {
          if (ke.current) {
            vt || le(Y(it.left, it.top));
            return;
          }
          if (vt) return;
          en();
          return;
        }
        if (!ot.current) {
          if (ke.current) {
            vt || le(Y(it.left, it.top));
            return;
          }
          vt || en();
        }
      }));
    };
    Se.addEventListener("resize", Ue), Se.addEventListener("scroll", Ue);
    const lt = () => {
      wt.current || ie.current || Ce || (Ce = requestAnimationFrame(() => {
        Ce = 0;
        const ft = C.current;
        if (!ft) return;
        const Ge = Ie.current ?? null, Xe = rr(Ge), Rt = (Ge == null ? void 0 : Ge.innerWidth) ?? 0, B = ft.getBoundingClientRect();
        if (ke.current) {
          le(Y(B.left, B.top));
          return;
        }
        le({
          left: Math.max(yt, Math.min((Rt - B.width) / 2, Rt - B.width - yt)),
          top: Math.max(Xe.top + yt, Math.min(Xe.top + (Xe.height - B.height) / 2, Xe.bottom - B.height - yt))
        });
      }));
    };
    return z.addEventListener("orientationchange", lt), () => {
      Se.removeEventListener("resize", Ue), Se.removeEventListener("scroll", Ue), z.removeEventListener("orientationchange", lt), Ce && cancelAnimationFrame(Ce), ht.current && clearTimeout(ht.current);
    };
  }, [t, Y]);
  const Me = ee((z) => {
    if (z.target.closest("button")) return;
    ke.current = !0;
    const Se = j();
    Se && (le(Y(Se.left, Se.top)), ie.current = { startX: z.clientX, startY: z.clientY, posX: Se.left, posY: Se.top }, z.target.setPointerCapture(z.pointerId));
  }, [j, Y]), et = ee((z) => {
    const Se = ie.current;
    Se && (z.preventDefault(), le(Y(Se.posX + z.clientX - Se.startX, Se.posY + z.clientY - Se.startY)));
  }, [Y]), dt = ee(() => {
    ie.current = null;
  }, []), Nt = ie.current !== null, Ye = ee(() => {
    ke.current = !1;
    const z = Ie.current ?? null, Se = rr(z), Ae = (z == null ? void 0 : z.innerWidth) ?? 0, Ce = C.current, Ue = Ce ? Ce.getBoundingClientRect() : { width: 0, height: 0 };
    le({
      left: Math.max(yt, Math.min((Ae - Ue.width) / 2, Ae - Ue.width - yt)),
      top: Math.max(Se.top + yt, Math.min(Se.top + (Se.height - Ue.height) / 2, Se.bottom - Ue.height - yt))
    });
  }, []), qe = M(0), mt = ee(() => {
    const z = Date.now();
    z - qe.current < 300 ? (qe.current = 0, Ye()) : qe.current = z;
  }, [Ye]), zt = fe !== null, Zt = zt ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", qt = `${o ? `${o} w-full` : "max-w-xl w-full"}`, [gt, Qt] = se(null);
  ce(() => {
    if (!t || u !== "visible-if-needed") {
      Qt(null);
      return;
    }
    const z = Ie.current ?? null;
    if (z)
      return jl(z, (Se) => {
        Qt((Ae) => {
          const Ce = Math.max(0, Math.floor(Se.usable.height - yt * 2));
          return Ae === Ce ? Ae : Ce;
        });
      });
  }, [t, u]);
  const On = u === "visible-if-needed", Dn = On ? gt ?? (() => {
    const z = Ie.current ?? null;
    return z ? Math.max(0, Math.floor(Er(z).usable.height - yt * 2)) : 0;
  })() : null, Wn = {
    ...zt ? { left: fe.left, top: fe.top } : {},
    width: `min(100%, calc(100dvw - ${yt * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...On ? { maxHeight: `${Dn}px`, overflowY: "auto" } : Fe ? {} : { maxHeight: `calc(100dvh - ${yt * 2}px)` }
  }, gn = ee((z) => {
    if (z.key !== "Enter" || z.shiftKey || z.metaKey || z.ctrlKey || z.altKey) return;
    const Se = z.target, Ae = D.current;
    if (!(!!Se.closest("[data-modal-close]") || !!Ae && Ae.contains(Se) && !!Se.closest('button, a, [role="button"]')) && Se.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !Ae) return;
    const Ue = Array.from(Ae.querySelectorAll("button[data-modal-confirm]")), lt = Ue.length > 0 ? Ue : Array.from(Ae.querySelectorAll("button")), ft = lt[lt.length - 1];
    !ft || ft.disabled || (z.preventDefault(), ft.click());
  }, []);
  return /* @__PURE__ */ p(Hs, { theme: v, children: /* @__PURE__ */ p(gr.Root, { open: t, onOpenChange: (z) => {
    z || pt();
  }, children: /* @__PURE__ */ R(gr.Portal, { container: be ?? void 0, children: [
    /* @__PURE__ */ p(
      gr.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${rn ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (z) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (z.preventDefault(), f && pt());
        }
      }
    ),
    /* @__PURE__ */ R(
      gr.Content,
      {
        ref: O,
        "aria-modal": "true",
        onCloseAutoFocus: kn,
        onKeyDown: gn,
        onInteractOutside: (z) => {
          f || z.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": On ? "visible-if-needed" : void 0,
        "data-mode": y,
        "data-accent": k,
        "data-surface": w,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${Zt} ${qt}`,
        style: { touchAction: "manipulation", colorScheme: y, ...Object.keys(Wn).length > 0 ? Wn : {} },
        children: [
          c ? /* @__PURE__ */ R(
            "div",
            {
              style: Re,
              className: `flex items-center justify-between ${Nt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                pe || Me(z);
              },
              onPointerMove: et,
              onPointerUp: dt,
              onClick: mt,
              children: [
                /* @__PURE__ */ p(gr.Title, { style: F, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n }),
                d && /* @__PURE__ */ p(
                  $a,
                  {
                    iconSize: Q,
                    boxSize: K,
                    marginY: ue,
                    marginRight: I
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ R(
            "div",
            {
              style: he,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Nt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (z) => {
                pe || Me(z);
              },
              onPointerMove: et,
              onPointerUp: dt,
              onClick: mt,
              children: [
                /* @__PURE__ */ R("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(gr.Title, { style: Te, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: n })
                ] }),
                /* @__PURE__ */ R("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ R("button", { onClick: a, style: ye, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(eo, { style: { width: Ke, height: Ke } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ p(
                    $a,
                    {
                      iconSize: J,
                      boxSize: K,
                      marginY: re,
                      marginRight: xe
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: N, "data-testid": "modal-body", style: c ? U : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          i && /* @__PURE__ */ p("div", { ref: D, style: c ? W : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: i }) : i })
        ]
      }
    )
  ] }) }) });
}
function bs({ children: t }) {
  const e = Ct(), n = ne(20, 24, e), r = ne(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${n}px` }, children: t });
}
const Qf = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Zf = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, eh = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function sr({
  variant: t = "hero",
  tone: e = "zinc",
  className: n = "",
  type: r = "button",
  ...o
}) {
  const i = cr({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: i,
      className: `${Qf} ${t === "hero" ? Zf[e] : eh[t]} ${n}`,
      ...o
    }
  );
}
function Xn(t = "md") {
  const e = rt && Ll() > 0;
  return t === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const th = "max(16px, 1rem)";
function hc(t = "md") {
  const e = t === "sm" ? cr({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : cr({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return rt ? { ...e, fontSize: th } : e;
}
const pc = _n(null);
function fb() {
  const t = Hn(pc);
  if (!t) throw new Error("useDialog must be used within DialogProvider");
  return t;
}
function hb({ children: t, theme: e, accent: n, surface: r }) {
  const [o, i] = se(null), [s, a] = se(!1), l = M(null), c = Ct(), u = ne(16, 20, c), d = ne(12, 14, c), f = hc(), h = M(o);
  h.current = o;
  const m = ee(() => {
    const C = h.current;
    C && (C.kind === "confirm" ? C.resolve(!1) : C.kind === "prompt" ? C.resolve(null) : C.resolve());
  }, []), g = ee((C) => {
    if (C.suppressKey) {
      const N = localStorage.getItem(C.suppressKey);
      if (N && Date.now() < parseInt(N, 10))
        return Promise.resolve(!0);
    }
    return new Promise((N) => {
      m(), a(!1), i({ kind: "confirm", options: C, resolve: N });
    });
  }, [m]), x = ee((C) => new Promise((N) => {
    m(), i({ kind: "prompt", options: C, resolve: N });
  }), [m]), v = ee((C) => new Promise((N) => {
    m(), i({ kind: "alert", options: C, resolve: N });
  }), [m]);
  ce(() => {
    if (o) {
      const C = setTimeout(() => {
        var N;
        return (N = l.current) == null ? void 0 : N.focus();
      }, 50);
      return () => clearTimeout(C);
    }
  }, [o]);
  const y = ee(() => {
    var C, N;
    if (o) {
      if (o.kind === "confirm") {
        const D = o.options;
        D.suppressKey && s && localStorage.setItem(D.suppressKey, String(Date.now() + 864e5)), o.resolve(!0);
      } else o.kind === "prompt" ? o.resolve(((N = (C = l.current) == null ? void 0 : C.value) == null ? void 0 : N.trim()) || null) : o.resolve();
      i(null);
    }
  }, [o, s]), w = o !== null;
  ce(() => {
    if (!w) return;
    const C = (N) => {
      N.key !== "Enter" || N.shiftKey || N.metaKey || N.ctrlKey || N.altKey || (N.preventDefault(), N.stopImmediatePropagation(), !cn(N) && y());
    };
    return document.addEventListener("keydown", C, !0), () => document.removeEventListener("keydown", C, !0);
  }, [w, y]);
  const k = ee(() => {
    o && (o.kind === "confirm" ? o.resolve(!1) : o.kind === "prompt" ? o.resolve(null) : o.resolve(), i(null));
  }, [o]);
  return /* @__PURE__ */ R(pc.Provider, { value: { confirm: g, prompt: x, alert: v }, children: [
    t,
    w && /* @__PURE__ */ p(
      Ai,
      {
        open: !0,
        onClose: k,
        closable: (o == null ? void 0 : o.kind) !== "alert",
        dismissOnBackdrop: (o == null ? void 0 : o.kind) !== "alert",
        title: (o == null ? void 0 : o.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: o && /* @__PURE__ */ R(At, { children: [
          o.kind !== "alert" && /* @__PURE__ */ p(sr, { variant: "ghost", onClick: k, children: "Cancel" }),
          o.kind === "alert" ? /* @__PURE__ */ p(sr, { onClick: y, children: "OK" }) : o.kind === "confirm" ? /* @__PURE__ */ p(
            sr,
            {
              "data-modal-confirm": !0,
              variant: o.options.danger ? "danger-solid" : "hero",
              onClick: y,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(sr, { "data-modal-confirm": !0, onClick: y, children: "Save" })
        ] }),
        children: /* @__PURE__ */ R("div", { className: "flex flex-col", style: { gap: u }, children: [
          (o == null ? void 0 : o.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: o.options.message }),
          (o == null ? void 0 : o.kind) === "confirm" && o.options.suppressKey && /* @__PURE__ */ p(
            tc,
            {
              block: !0,
              checked: s,
              onChange: a,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (o == null ? void 0 : o.kind) === "prompt" && /* @__PURE__ */ p(
            "input",
            {
              ref: l,
              type: "text",
              defaultValue: o.options.defaultValue || "",
              placeholder: o.options.placeholder,
              style: f,
              className: "w-full ui-input"
            }
          )
        ] })
      }
    )
  ] });
}
const nh = 500, rh = 250, oh = 5, Tn = 88, La = 4;
function ih(t, e) {
  const n = t.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  n.style.strokeDasharray = String(r), n.style.strokeDashoffset = String(r);
  const o = performance.now(), i = (s) => {
    const a = s - o, l = Math.min(a / e, 1);
    n.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(i);
  };
  requestAnimationFrame(i);
}
function sh({ x: t, y: e, ms: n }) {
  const r = M(null), o = Dr();
  return ce(() => {
    r.current && ih(r.current, n);
  }, [n]), zo(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: t - Tn / 2,
          top: e - Tn / 2,
          width: Tn,
          height: Tn,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ R("svg", { ref: r, width: Tn, height: Tn, viewBox: `0 0 ${Tn} ${Tn}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: Tn / 2,
              cy: Tn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: La + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: Tn / 2,
              cy: Tn / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: La,
              strokeLinecap: "round",
              style: { transform: "rotate(-90deg)", transformOrigin: "center" }
            }
          )
        ] })
      }
    ),
    o ?? document.body
  );
}
function pb() {
  return { "data-no-longpress": "true" };
}
function ah(t) {
  const e = t.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || t.isContentEditable || t.closest("[data-no-longpress]") || t.closest("button, input, select, textarea"));
}
function mb({
  children: t,
  showRing: e = !0,
  longPressMs: n = nh,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: o,
  onLongPress: i
}) {
  const [s, a] = se(null), l = Fo(), c = M(null), u = M(null), d = M({ x: 0, y: 0, target: null }), f = M(!1), h = Math.min(rh, n * 0.5), m = M(o);
  m.current = o;
  const g = M(i);
  return g.current = i, ce(() => {
    if (!rt || !l) return;
    const x = (k) => {
      if (!gs(k.pointerType) || k.button !== 0) return;
      const C = k.target;
      if (!C.closest(r) || (m.current ? !m.current(C) : ah(C))) return;
      const N = k.clientX, D = k.clientY;
      d.current = { x: N, y: D, target: k.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: N, y: D }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const E = d.current.target;
        if (!E) return;
        const S = g.current;
        if (S) {
          S(E, N, D);
          return;
        }
        const T = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: N,
          clientY: D,
          button: 2,
          view: window
        });
        E.dispatchEvent(T);
      }, n);
    }, v = (k) => {
      if (!f.current || c.current === null) return;
      const C = k.clientX - d.current.x, N = k.clientY - d.current.y;
      Math.sqrt(C * C + N * N) > oh && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, y = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, w = (k) => {
      gs(k.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", x), l.addEventListener("pointermove", v), l.addEventListener("pointerup", y), l.addEventListener("pointercancel", y), l.addEventListener("pointerleave", w), () => {
      l.removeEventListener("pointerdown", x), l.removeEventListener("pointermove", v), l.removeEventListener("pointerup", y), l == null || l.removeEventListener("pointercancel", y), l == null || l.removeEventListener("pointerleave", w), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, n, h, r]), /* @__PURE__ */ R(At, { children: [
    t,
    e && s && /* @__PURE__ */ p(sh, { x: s.x, y: s.y, ms: n - h })
  ] });
}
function gb() {
  const t = ef();
  return Zd ? t === null || gs(t) : !1;
}
const lh = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, ch = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, uh = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function yb({
  active: t = !1,
  warn: e = !1,
  style: n,
  className: r = "",
  type: o = "button",
  children: i,
  ...s
}) {
  return /* @__PURE__ */ p(
    "button",
    {
      type: o,
      className: `fixed z-[100] flex cursor-pointer items-center justify-center ${r}`,
      style: {
        width: 48,
        height: 48,
        borderRadius: 24,
        touchAction: "manipulation",
        backdropFilter: "blur(8px)",
        ...e ? uh : t ? ch : lh,
        ...n
      },
      ...s,
      children: i
    }
  );
}
const An = 1900, Rn = 2100;
function Tr(t, e) {
  return new Date(t, e + 1, 0).getDate();
}
function Kn(t, e, n) {
  return `${t}-${String(e + 1).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
}
function Sr(t) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!e) return null;
  const n = Number(e[1]), r = Number(e[2]) - 1, o = Number(e[3]);
  return r < 0 || r > 11 || o < 1 || o > Tr(n, r) ? null : { year: n, month: r, day: o };
}
function mc(t, e, n) {
  const r = t * 12 + e + n;
  let o = Math.floor(r / 12), i = (r % 12 + 12) % 12;
  return o < An && (o = An, i = 0), o > Rn && (o = Rn, i = 11), { year: o, month: i };
}
function yr(t, e) {
  const n = new Date(t.year, t.month, t.day + e), r = { year: n.getFullYear(), month: n.getMonth(), day: n.getDate() };
  return r.year < An || r.year > Rn ? null : r;
}
function xs(t, e) {
  const n = mc(t.year, t.month, e);
  if (n.year < An || n.year > Rn) return null;
  const r = Math.min(t.day, Tr(n.year, n.month));
  return { year: n.year, month: n.month, day: r };
}
function dh(t) {
  return t === "ArrowLeft" || t === "ArrowRight" || t === "ArrowUp" || t === "ArrowDown" || t === "Home" || t === "End" || t === "PageUp" || t === "PageDown";
}
function fh(t, e, n = {}) {
  const r = Sr(t);
  if (!r) return t;
  let o = r;
  switch (e) {
    case "ArrowLeft":
      o = yr(r, -1);
      break;
    case "ArrowRight":
      o = yr(r, 1);
      break;
    case "ArrowUp":
      o = yr(r, -7);
      break;
    case "ArrowDown":
      o = yr(r, 7);
      break;
    case "Home":
      o = yr(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      o = yr(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      o = xs(r, n.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      o = xs(r, n.shiftKey ? 12 : 1);
      break;
  }
  return o ? Kn(o.year, o.month, o.day) : t;
}
const hh = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function gc(t, e, n, r) {
  return new Date(t, e, n).toLocaleDateString(r, hh);
}
function ph(t, e) {
  const n = Sr(t);
  return n ? gc(n.year, n.month, n.day, e) : t;
}
function go(t, e, n) {
  return new Date(t, e, 1).toLocaleDateString(n, { month: "long", year: "numeric" });
}
function mh(t) {
  try {
    return new Intl.RelativeTimeFormat(t, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function gh(t, e, n, r = {}) {
  const o = gc(t, e, n, r.locale);
  return r.today ? `${o}, ${mh(r.locale)}` : o;
}
const yh = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], vh = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function vb({ selected: t, onChange: e, theme: n, showChips: r = !0, className: o = "", initialView: i }) {
  const s = nn(), a = n ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!i) return l;
    const H = /* @__PURE__ */ new Date(i + "T00:00:00");
    return isNaN(H.getTime()) ? l : H;
  })(), u = Kn(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = se(c.getFullYear()), [h, m] = se(c.getMonth()), [g, x] = se("days"), [v, y] = se(null), [w, k] = se(() => Kn(c.getFullYear(), c.getMonth(), c.getDate())), C = M(/* @__PURE__ */ new Map()), N = M(/* @__PURE__ */ new Map()), D = M(/* @__PURE__ */ new Map()), E = M(null), S = M(null), T = M(null), A = je(() => new Set(t), [t]), L = (H) => {
    A.has(H) ? e(t.filter((pe) => pe !== H)) : e([...t, H]);
  }, V = (H) => {
    const pe = t.indexOf(H);
    T.current = { index: Math.max(pe, 0), removedKey: H }, L(H);
  }, q = je(() => {
    const H = Tr(d, h), pe = new Date(d, h, 1).getDay(), _e = [];
    for (let Fe = 0; Fe < pe; Fe++) _e.push({ key: `pad-${Fe}`, day: 0, empty: !0 });
    for (let Fe = 1; Fe <= H; Fe++) _e.push({ key: Kn(d, h, Fe), day: Fe, empty: !1 });
    return _e;
  }, [d, h]), G = `${d}-${String(h + 1).padStart(2, "0")}-`, J = (H) => H.startsWith(G), Q = t.find(J), K = J(w) ? w : J(u) ? u : Q ?? Kn(d, h, 1), re = (H) => {
    const pe = C.current.get(H);
    return pe ? (pe.focus(), !0) : !1;
  };
  ce(() => {
    if (g !== "days") return;
    const H = E.current;
    if (!H) return;
    const pe = C.current.get(H);
    pe && (E.current = null, pe.focus());
  }, [g, d, h, q]), ce(() => {
    if (g !== "months") return;
    const H = S.current;
    if (H == null) return;
    const pe = N.current.get(H);
    pe && (S.current = null, pe.focus());
  }, [g, d, h]), ce(() => {
    const H = T.current;
    if (!H || t.includes(H.removedKey)) return;
    T.current = null;
    const pe = t[Math.min(H.index, t.length - 1)], _e = pe != null ? D.current.get(pe) : void 0;
    if (_e) {
      _e.focus();
      return;
    }
    if (g === "days") {
      const Fe = J(H.removedKey) ? H.removedKey : K;
      Fe !== w && k(Fe);
      const He = C.current.get(Fe);
      He && He.focus();
    } else {
      const Fe = N.current.get(h);
      Fe && Fe.focus();
    }
  }, [t, g, d, h, w, K]);
  const ue = (H) => f((pe) => Math.max(An, Math.min(Rn, pe + H))), xe = (H) => {
    const pe = mc(d, h, H);
    if (pe.year === d && pe.month === h) return;
    const _e = Sr(K), Fe = Math.min((_e == null ? void 0 : _e.day) ?? 1, Tr(pe.year, pe.month));
    f(pe.year), m(pe.month), k(Kn(pe.year, pe.month, Fe));
  }, I = () => {
    if (v === null) return;
    const H = parseInt(v, 10);
    !isNaN(H) && H >= An && H <= Rn && f(H), y(null);
  }, Pe = () => {
    S.current = h, x("months");
  }, Ke = (H) => {
    m(H), x("days");
    const pe = `${d}-${String(H + 1).padStart(2, "0")}-`;
    let Fe = t.find((He) => He.startsWith(pe)) ?? (d === l.getFullYear() && H === l.getMonth() ? u : Kn(d, H, 1));
    Sr(Fe) || (Fe = Kn(d, H, 1)), k(Fe), E.current = Fe;
  }, Ne = () => {
    f(l.getFullYear()), m(l.getMonth()), x("days"), k(u), E.current = u;
  }, de = (H) => {
    const pe = Sr(H);
    pe && (k(H), pe.year !== d || pe.month !== h ? (E.current = H, f(pe.year), m(pe.month)) : re(H));
  }, he = (H, pe) => {
    if (H.altKey || H.ctrlKey || H.metaKey || !dh(H.key)) return;
    H.preventDefault();
    const _e = fh(pe, H.key, { shiftKey: H.shiftKey });
    _e !== pe && de(_e);
  }, Te = (H) => t.some((pe) => pe.startsWith(`${d}-${String(H + 1).padStart(2, "0")}`)), Re = Ct(), F = ne(4, 8, Re), U = ne(16, 20, Re), W = ne(10, 11, Re), ye = ne(6, 8, Re), ve = ne(12, 14, Re), ze = ne(6, 10, Re), we = ne(12, 14, Re), O = ne(8, 12, Re), be = ne(10, 12, Re), ae = ne(6, 10, Re), Ie = ne(2, 6, Re), _ = ne(64, 80, Re), te = { padding: F }, fe = { width: U, height: U }, le = { fontSize: W, paddingTop: ye, paddingBottom: ye }, ie = { fontSize: ve, paddingTop: ze, paddingBottom: ze }, ke = { fontSize: we, paddingTop: O, paddingBottom: O }, ot = { fontSize: be, padding: `${Ie}px ${ae}px` }, ht = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", We = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ R("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${o}`, children: [
    /* @__PURE__ */ R("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ue(-1) : xe(-1),
          style: te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(El, { style: fe })
        }
      ),
      g === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Pe,
          "aria-label": `${go(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: go(d, h)
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: v ?? String(d),
          onChange: (H) => y(H.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (H) => H.target.select(),
          onBlur: I,
          onKeyDown: (H) => {
            H.key === "Enter" && (H.preventDefault(), I()), H.key === "Escape" && y(null);
          },
          style: { width: _ },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ue(1) : xe(1),
          style: te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(Si, { style: fe })
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: go(d, h) }),
    g === "months" ? /* @__PURE__ */ R("div", { children: [
      /* @__PURE__ */ p("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: vh.map((H, pe) => /* @__PURE__ */ R(
        "button",
        {
          ref: (_e) => {
            _e ? N.current.set(pe, _e) : N.current.delete(pe);
          },
          type: "button",
          onClick: () => Ke(pe),
          "aria-label": go(d, pe),
          "aria-current": pe === h ? "true" : void 0,
          style: ke,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${pe === h ? ht : We}`,
          children: [
            H,
            Te(pe) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${pe === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        H
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: Ne,
          style: { paddingTop: ze, paddingBottom: ze, fontSize: ve },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ R(
      "div",
      {
        role: "group",
        "aria-label": go(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          yh.map((H) => /* @__PURE__ */ p("div", { "aria-hidden": "true", style: le, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: H }, H)),
          q.map((H) => H.empty ? /* @__PURE__ */ p("div", {}, H.key) : /* @__PURE__ */ p(
            "button",
            {
              ref: (pe) => {
                pe ? C.current.set(H.key, pe) : C.current.delete(H.key);
              },
              type: "button",
              onClick: () => L(H.key),
              onFocus: () => k(H.key),
              onKeyDown: (pe) => he(pe, H.key),
              tabIndex: H.key === K ? 0 : -1,
              "aria-pressed": A.has(H.key),
              "aria-current": H.key === u ? "date" : void 0,
              "aria-label": gh(d, h, H.day, { today: H.key === u }),
              style: ie,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${A.has(H.key) ? ht : We}`,
              children: H.day
            },
            H.key
          ))
        ]
      }
    ),
    r && t.length > 0 && /* @__PURE__ */ R("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ R("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        t.length,
        " date",
        t.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: t.map((H) => {
        const pe = /* @__PURE__ */ new Date(H + "T00:00:00"), _e = pe.getFullYear() === l.getFullYear() ? pe.toLocaleString("default", { month: "short", day: "numeric" }) : pe.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ R(
          "button",
          {
            ref: (Fe) => {
              Fe ? D.current.set(H, Fe) : D.current.delete(H);
            },
            type: "button",
            onClick: () => V(H),
            "aria-label": `Remove ${_e} — ${ph(H)}`,
            style: ot,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              _e,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          H
        );
      }) })
    ] })
  ] });
}
function bb({
  items: t,
  selected: e,
  onToggle: n,
  title: r,
  onToggleAll: o,
  allSelected: i = !1,
  toggleAllLabel: s,
  emptyHint: a = "Nothing here",
  maxHeight: l,
  disabled: c = !1,
  checkPosition: u = "leading",
  theme: d,
  className: f = ""
}) {
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), m = Ct(), g = ne(12, 16, m), x = ne(8, 12, m), v = ne(12, 14, m), y = ne(16, 20, m), w = r != null || o != null;
  return /* @__PURE__ */ R("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    w && /* @__PURE__ */ R("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      o != null && /* @__PURE__ */ p("button", { type: "button", disabled: c, onClick: o, className: "ui-checklist-toggleall", children: s ?? (i ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ R(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          t.map((k) => {
            const C = h(k.id), N = /* @__PURE__ */ p(js, { checked: C, size: y });
            return /* @__PURE__ */ R(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => n(k.id),
                "aria-pressed": C,
                className: `ui-checklist-item ${C ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${x}px ${g}px`, fontSize: v },
                ...k.dataProps,
                children: [
                  u === "leading" && N,
                  k.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  u === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: N })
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
function xb({
  items: t,
  value: e,
  onChange: n,
  title: r,
  "aria-label": o,
  "aria-labelledby": i,
  emptyHint: s = "Nothing here",
  maxHeight: a,
  compact: l = !1,
  disabled: c = !1,
  theme: u,
  className: d = ""
}) {
  const f = Ct(), h = l ? 10 : ne(12, 16, f), m = l ? 6 : ne(8, 12, f), g = l ? 12 : ne(12, 14, f), x = l ? 14 : ne(16, 20, f), v = Mr(), y = Mr(), w = i ?? (r != null ? y : void 0);
  return /* @__PURE__ */ R("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { id: y, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ R(
      "div",
      {
        role: "radiogroup",
        "aria-label": w ? void 0 : o,
        "aria-labelledby": w,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          t.map((k) => {
            const C = e === k.id;
            return /* @__PURE__ */ R(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${C ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${m}px ${h}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ p(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: v,
                      value: String(k.id),
                      checked: C,
                      disabled: c,
                      onChange: () => n(k.id)
                    }
                  ),
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: x, height: x }, "aria-hidden": !0, children: C && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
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
const wb = ({
  className: t,
  children: e,
  reference: n,
  placement: r = "top",
  anchorMode: o = "visible",
  offset: i = 8
}) => {
  const s = Bo(), { refs: a, floatingStyles: l } = wd({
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
          if (o !== "visible") return {};
          const u = (y = c.elements.floating.ownerDocument) == null ? void 0 : y.defaultView;
          if (!u) return {};
          const d = c.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), m = Math.min(d.x + d.width, u.innerWidth), g = Math.min(d.y + d.height, u.innerHeight);
          if (m <= f || g <= h) return {};
          const x = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, v = r === "top" ? h - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + x, y: c.y + v };
        }
      },
      Rl(i),
      Il({ padding: 8 }),
      $l({ padding: 8 }),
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
    whileElementsMounted: kd
  });
  return at(() => {
    n && a.setReference(n);
  }, [n, a]), /* @__PURE__ */ R(At, { children: [
    !n && /* @__PURE__ */ p("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && zo(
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
}, bh = 100;
let Wr = null;
function xh(t) {
  Wr && Wr !== t && Wr(), Wr = t;
}
function Pa(t) {
  Wr === t && (Wr = null);
}
function wh(t, e) {
  if (!e || !Tt.isValidElement(t)) return {};
  const n = t.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const i = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return i ? { "aria-label": i } : {};
}
const vr = ({ content: t, children: e }) => {
  const n = nn(), r = Ct(), o = ne(10, 12, r), i = ne(6, 6, r), s = ne(10, 12, r), a = { padding: `${i}px ${o}px`, fontSize: s }, l = Dr(), c = Bo(), u = Mr(), [d, f] = se(!1), [h, m] = se({ x: 0, y: 0 }), [g, x] = se(!1), v = M(null), y = M(null), w = M(null), k = M(!1), C = M(!1);
  ce(() => {
    x(!0);
  }, []);
  const N = () => {
    if (!v.current) return;
    const J = v.current.getBoundingClientRect();
    m({ x: J.left + J.width / 2, y: J.top });
  }, D = () => {
    w.current && (clearTimeout(w.current), w.current = null);
  }, E = M(null);
  E.current || (E.current = () => {
    D(), k.current = !1, C.current = !1, f(!1), Pa(E.current);
  });
  const S = E.current, T = () => {
    D(), N(), f(!0), xh(S);
  }, A = () => {
    D(), w.current = setTimeout(() => {
      w.current = null, !k.current && !C.current && S();
    }, bh);
  };
  ce(() => () => {
    w.current && clearTimeout(w.current), Pa(S);
  }, [S]), ce(() => (d && c && (N(), c.addEventListener("scroll", N, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", N, !0)), [d]), ce(() => {
    var K;
    if (!d) return;
    const J = ((K = v.current) == null ? void 0 : K.ownerDocument) ?? document, Q = (re) => {
      var xe, I;
      const ue = re.target;
      ue && ((xe = v.current) != null && xe.contains(ue) || (I = y.current) != null && I.contains(ue) || S());
    };
    return J.addEventListener("pointerdown", Q, !0), () => J.removeEventListener("pointerdown", Q, !0);
  }, [d, S]);
  const L = wh(e, t), V = Tt.isValidElement(e) ? e.props : null, q = t && Object.keys(L).length === 0 && !(V != null && V["aria-describedby"]) ? { "aria-describedby": u } : {}, G = Tt.isValidElement(e) ? Tt.cloneElement(e, { ...L, ...q }) : e;
  return /* @__PURE__ */ R(
    "div",
    {
      ref: v,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, T();
      },
      onMouseLeave: () => {
        k.current = !1, C.current = !1, A();
      },
      onFocusCapture: (J) => {
        J.target !== J.currentTarget && (C.current = !0, T());
      },
      onBlurCapture: (J) => {
        J.relatedTarget && J.currentTarget.contains(J.relatedTarget) || (C.current = !1, A());
      },
      onKeyDown: (J) => {
        J.key !== "Escape" || J.defaultPrevented || S();
      },
      children: [
        G,
        g && zo(
          /* @__PURE__ */ R(
            "div",
            {
              ref: y,
              id: u,
              role: "tooltip",
              hidden: !d,
              "data-mode": n == null ? void 0 : n.mode,
              "data-accent": n == null ? void 0 : n.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...a, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                t.split(`
• `).map((J, Q) => /* @__PURE__ */ p("div", { className: Q > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: J }, Q)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
}, kh = 250;
function Sh(t, e, n) {
  const [r, o] = Tt.useState(null), [i, s] = Tt.useState(!1), a = Tt.useRef(null), l = Tt.useRef(n);
  l.current = n;
  const c = Tt.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && o({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  Tt.useLayoutEffect(() => {
    c();
  }, [n, c]), Tt.useLayoutEffect(() => {
    const d = t.current;
    if (!d) return;
    const f = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), kh), c();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [t, e, c]);
  const u = Tt.useMemo(
    () => {
      var d;
      return typeof window < "u" && !!((d = window.matchMedia) != null && d.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: u || i ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function qi() {
  const t = Ct(), e = rt, n = e ? ne(28, 40, t) : 28, r = e ? ne(28, 40, t) : 28, o = e ? ne(10, 14, t) : 10, i = e ? ne(10, 14, t) : 10, s = e ? ne(8, 10, t) : 8;
  return {
    toggle: { width: n, height: n },
    control: { height: r, padding: `0 ${o}px`, fontSize: i },
    input: { height: r, padding: `0 ${s}px`, fontSize: rt ? "max(16px, 1rem)" : i }
  };
}
const kb = rt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Ch = rt ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", si = rt ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Nh = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Sb = rt ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Cb = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Nb = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Mh = rt ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Mb = rt ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", yc = rt ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Eh = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Th = rt ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", ai = ({ onClick: t, disabled: e, title: n, className: r = Ch, children: o }) => {
  const i = qi();
  return /* @__PURE__ */ p(vr, { content: n, children: /* @__PURE__ */ p("button", { onClick: t, disabled: e, "aria-label": n, style: i.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: o }) });
}, li = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Eb = ({ value: t, options: e, onChange: n, disabled: r, active: o, stretch: i, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = nn(), m = l ?? vf(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", x = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": g }, v = qi(), y = Ct(), w = s && !rt ? 24 : v.control.height, k = cr({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), C = rt ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, N = (A) => o ? o(A) : t === A, D = Tt.useRef(null), E = Tt.useRef([]), S = Math.max(0, e.findIndex((A) => N(A.v))), T = Sh(D, E, S);
  return a === "track" ? /* @__PURE__ */ R(
    "div",
    {
      ref: D,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...x,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${rt ? "" : s ? "h-[26px]" : "h-[30px]"} ${i ? "w-full" : ""} ${li.wrap}`,
      children: [
        T.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${li.pill} ${T.motionClass}`,
            style: { ...T.style, top: 2, bottom: 2 }
          }
        ),
        e.map((A, L) => {
          const V = N(A.v), q = u && !!A.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (G) => {
                E.current[L] = G;
              },
              ...A.dataProps,
              type: "button",
              disabled: r,
              onClick: () => n(A.v),
              title: A.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? V : void 0,
              "aria-pressed": c ? void 0 : V,
              "aria-label": A.ariaLabel ?? (A.l ? void 0 : A.title),
              style: C,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${q ? "group gap-0" : "gap-1.5"} ${i ? "flex-1" : ""} ${V ? li.active : li.idle}`,
              children: /* @__PURE__ */ p(
                nc,
                {
                  icon: A.icon,
                  collapse: q,
                  iconWithLabel: d,
                  active: V,
                  gap: ne(6, 8, y),
                  children: A.l
                }
              )
            },
            A.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ R("div", { ref: D, ...x, className: `relative ${Eh} bg-[var(--ui-seg-track-bg)]${i ? " w-full" : ""}`, children: [
      T.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${T.motionClass}`,
          style: { ...T.style, top: 0, bottom: 0 }
        }
      ),
      e.map((A, L) => {
        const V = N(A.v);
        return /* @__PURE__ */ R(
          "button",
          {
            ref: (q) => {
              E.current[L] = q;
            },
            ...A.dataProps,
            disabled: r,
            onClick: () => n(A.v),
            title: A.title,
            style: { ...v.control, height: w },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${i ? "flex-1" : ""} ${V ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${A.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              A.icon,
              A.l
            ]
          },
          A.v
        );
      })
    ] })
  );
}, Tb = ({ children: t }) => /* @__PURE__ */ R("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: rt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: t }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Ah = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", Rh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Ab = ({ label: t, children: e, tall: n }) => /* @__PURE__ */ R("div", { className: n ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  t && /* @__PURE__ */ p("span", { className: n ? Ah : Rh, children: t }),
  e
] }), Rb = ({ leading: t, trailing: e, className: n = "" }) => /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${n}`, children: [
  t,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Ib = ({ readOnly: t, onDuplicate: e, onRemove: n, onMove: r, compact: o }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ R("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(ai, { onClick: () => r(-1), disabled: t, title: "Move up", className: si, children: /* @__PURE__ */ p(id, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(ai, { onClick: () => r(1), disabled: t, title: "Move down", className: si, children: /* @__PURE__ */ p(sd, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(ai, { onClick: e, disabled: t, title: "Duplicate", className: si, children: /* @__PURE__ */ p(Ml, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: yc }),
    /* @__PURE__ */ p(ai, { onClick: n, disabled: t, title: "Delete", className: `${si} ${Nh}`, children: /* @__PURE__ */ p(ps, { className: "w-2.5 h-2.5" }) })
  ] })
);
var za = Object.defineProperty, Ih = (t, e) => {
  let n = {};
  for (var r in t) za(n, r, {
    get: t[r],
    enumerable: !0
  });
  return za(n, Symbol.toStringTag, { value: "Module" }), n;
};
function sn(t) {
  this.content = t;
}
sn.prototype = {
  constructor: sn,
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
    var r = n && n != t ? this.remove(n) : this, o = r.find(t), i = r.content.slice();
    return o == -1 ? i.push(n || t, e) : (i[o + 1] = e, n && (i[o] = n)), new sn(i);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(t) {
    var e = this.find(t);
    if (e == -1) return this;
    var n = this.content.slice();
    return n.splice(e, 2), new sn(n);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(t, e) {
    return new sn([t, e].concat(this.remove(t).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(t, e) {
    var n = this.remove(t).content.slice();
    return n.push(t, e), new sn(n);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(t, e, n) {
    var r = this.remove(e), o = r.content.slice(), i = r.find(t);
    return o.splice(i == -1 ? o.length : i, 0, e, n), new sn(o);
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
    return t = sn.from(t), t.size ? new sn(t.content.concat(this.subtract(t).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(t) {
    return t = sn.from(t), t.size ? new sn(this.subtract(t).content.concat(t.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(t) {
    var e = this;
    t = sn.from(t);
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
sn.from = function(t) {
  if (t instanceof sn) return t;
  var e = [];
  if (t) for (var n in t) e.push(n, t[n]);
  return new sn(e);
};
function vc(t, e, n) {
  for (let r = 0; ; r++) {
    if (r == t.childCount || r == e.childCount)
      return t.childCount == e.childCount ? null : n;
    let o = t.child(r), i = e.child(r);
    if (o == i) {
      n += o.nodeSize;
      continue;
    }
    if (!o.sameMarkup(i))
      return n;
    if (o.isText && o.text != i.text) {
      let s = o.text, a = i.text, l = 0;
      for (; s[l] == a[l]; l++)
        n++;
      return l && l < s.length && l < a.length && wc(s.charCodeAt(l - 1)) && xc(s.charCodeAt(l)) && n--, n;
    }
    if (o.content.size || i.content.size) {
      let s = vc(o.content, i.content, n + 1);
      if (s != null)
        return s;
    }
    n += o.nodeSize;
  }
}
function bc(t, e, n, r) {
  for (let o = t.childCount, i = e.childCount; ; ) {
    if (o == 0 || i == 0)
      return o == i ? null : { a: n, b: r };
    let s = t.child(--o), a = e.child(--i), l = s.nodeSize;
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
      return d && f && d < c.length && wc(c.charCodeAt(d - 1)) && xc(c.charCodeAt(d)) && (n++, r++), { a: n, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = bc(s.content, a.content, n - 1, r - 1);
      if (c)
        return c;
    }
    n -= l, r -= l;
  }
}
function xc(t) {
  return t >= 56320 && t < 57344;
}
function wc(t) {
  return t >= 55296 && t < 56320;
}
class me {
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
  nodesBetween(e, n, r, o = 0, i) {
    for (let s = 0, a = 0; a < n; s++) {
      let l = this.content[s], c = a + l.nodeSize;
      if (c > e && r(l, o + a, i || null, s) !== !1 && l.content.size) {
        let u = a + 1;
        l.nodesBetween(Math.max(0, e - u), Math.min(l.content.size, n - u), r, o + u);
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
  textBetween(e, n, r, o) {
    let i = "", s = !0;
    return this.nodesBetween(e, n, (a, l) => {
      let c = a.isText ? a.text.slice(Math.max(e, l) - l, n - l) : a.isLeaf ? o ? typeof o == "function" ? o(a) : o : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
      a.isBlock && (a.isLeaf && c || a.isTextblock) && r && (s ? s = !1 : i += r), i += c;
    }, 0), i;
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
    let n = this.lastChild, r = e.firstChild, o = this.content.slice(), i = 0;
    for (n.isText && n.sameMarkup(r) && (o[o.length - 1] = n.withText(n.text + r.text), i = 1); i < e.content.length; i++)
      o.push(e.content[i]);
    return new me(o, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, n = this.size) {
    if (e == 0 && n == this.size)
      return this;
    let r = [], o = 0;
    if (n > e)
      for (let i = 0, s = 0; s < n; i++) {
        let a = this.content[i], l = s + a.nodeSize;
        l > e && ((s < e || l > n) && (a.isText ? a = a.cut(Math.max(0, e - s), Math.min(a.text.length, n - s)) : a = a.cut(Math.max(0, e - s - 1), Math.min(a.content.size, n - s - 1))), r.push(a), o += a.nodeSize), s = l;
      }
    return new me(r, o);
  }
  /**
  @internal
  */
  cutByIndex(e, n) {
    return e == n ? me.empty : e == 0 && n == this.content.length ? this : new me(this.content.slice(e, n));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(e, n) {
    let r = this.content[e];
    if (r == n)
      return this;
    let o = this.content.slice(), i = this.size + n.nodeSize - r.nodeSize;
    return o[e] = n, new me(o, i);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new me([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new me(this.content.concat(e), this.size + e.nodeSize);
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
      let o = this.content[n];
      e(o, r, n), r += o.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, n = 0) {
    return vc(this, e, n);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, n = this.size, r = e.size) {
    return bc(this, e, n, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return ci(0, e);
    if (e == this.size)
      return ci(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let n = 0, r = 0; ; n++) {
      let o = this.child(n), i = r + o.nodeSize;
      if (i >= e)
        return i == e ? ci(n + 1, i) : ci(n, r);
      r = i;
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
      return me.empty;
    if (!Array.isArray(n))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return me.fromArray(n.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return me.empty;
    let n, r = 0;
    for (let o = 0; o < e.length; o++) {
      let i = e[o];
      r += i.nodeSize, o && i.isText && e[o - 1].sameMarkup(i) ? (n || (n = e.slice(0, o)), n[n.length - 1] = i.withText(n[n.length - 1].text + i.text)) : n && n.push(i);
    }
    return new me(n || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return me.empty;
    if (e instanceof me)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new me([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
me.empty = new me([], 0);
const rs = { index: 0, offset: 0 };
function ci(t, e) {
  return rs.index = t, rs.offset = e, rs;
}
function Ri(t, e) {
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
      if (!Ri(t[r], e[r]))
        return !1;
  } else {
    for (let r in t)
      if (!(r in e) || !Ri(t[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in t))
        return !1;
  }
  return !0;
}
let $t = class ws {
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
    for (let o = 0; o < e.length; o++) {
      let i = e[o];
      if (this.eq(i))
        return e;
      if (this.type.excludes(i.type))
        n || (n = e.slice(0, o));
      else {
        if (i.type.excludes(this.type))
          return e;
        !r && i.type.rank > this.type.rank && (n || (n = e.slice(0, o)), n.push(this), r = !0), n && n.push(i);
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
    return this == e || this.type == e.type && Ri(this.attrs, e.attrs);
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
    return n.sort((r, o) => r.type.rank - o.type.rank), n;
  }
};
$t.none = [];
class To extends Error {
}
class De {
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
    let r = Sc(this.content, e + this.openStart, n, this.openStart + 1, this.openEnd + 1);
    return r && new De(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, n) {
    return new De(kc(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd);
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
      return De.empty;
    let r = n.openStart || 0, o = n.openEnd || 0;
    if (typeof r != "number" || typeof o != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new De(me.fromJSON(e, n.content), r, o);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, n = !0) {
    let r = 0, o = 0;
    for (let i = e.firstChild; i && !i.isLeaf && (n || !i.type.spec.isolating); i = i.firstChild)
      r++;
    for (let i = e.lastChild; i && !i.isLeaf && (n || !i.type.spec.isolating); i = i.lastChild)
      o++;
    return new De(e, r, o);
  }
}
De.empty = new De(me.empty, 0, 0);
function kc(t, e, n) {
  let { index: r, offset: o } = t.findIndex(e), i = t.maybeChild(r), { index: s, offset: a } = t.findIndex(n);
  if (o == e || i.isText) {
    if (a != n && !t.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return t.cut(0, e).append(t.cut(n));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return t.replaceChild(r, i.copy(kc(i.content, e - o - 1, n - o - 1)));
}
function Sc(t, e, n, r, o, i) {
  let { index: s, offset: a } = t.findIndex(e), l = t.maybeChild(s);
  if (a == e || l.isText)
    return i && r <= 0 && o <= 0 && !i.canReplace(s, s, n) ? null : t.cut(0, e).append(n).append(t.cut(e));
  let c = Sc(l.content, e - a - 1, n, s == 0 ? r - 1 : 0, s == t.childCount - 1 ? o - 1 : 0, l);
  return c && t.replaceChild(s, l.copy(c));
}
function $h(t, e, n) {
  if (n.openStart > t.depth)
    throw new To("Inserted content deeper than insertion position");
  if (t.depth - n.openStart != e.depth - n.openEnd)
    throw new To("Inconsistent open depths");
  return Cc(t, e, n, 0);
}
function Cc(t, e, n, r) {
  let o = t.index(r), i = t.node(r);
  if (o == e.index(r) && r < t.depth - n.openStart) {
    let s = Cc(t, e, n, r + 1);
    return i.copy(i.content.replaceChild(o, s));
  } else if (n.content.size)
    if (!n.openStart && !n.openEnd && t.depth == r && e.depth == r) {
      let s = t.parent, a = s.content;
      return Nr(s, a.cut(0, t.parentOffset).append(n.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Dh(n, t);
      return Nr(i, Mc(t, s, a, e, r));
    }
  else return Nr(i, Ii(t, e, r));
}
function Nc(t, e) {
  if (!e.type.compatibleContent(t.type))
    throw new To("Cannot join " + e.type.name + " onto " + t.type.name);
}
function ks(t, e, n) {
  let r = t.node(n);
  return Nc(r, e.node(n)), r;
}
function Cr(t, e) {
  let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t);
}
function So(t, e, n, r) {
  let o = (e || t).node(n), i = 0, s = e ? e.index(n) : o.childCount;
  t && (i = t.index(n), t.depth > n ? i++ : t.textOffset && (Cr(t.nodeAfter, r), i++));
  for (let a = i; a < s; a++)
    Cr(o.child(a), r);
  e && e.depth == n && e.textOffset && Cr(e.nodeBefore, r);
}
function Nr(t, e) {
  if (!t.type.validContent(e))
    throw new To("Invalid content for node " + t.type.name);
  return t.copy(e);
}
function Mc(t, e, n, r, o) {
  let i = t.depth > o && ks(t, e, o + 1), s = r.depth > o && ks(n, r, o + 1), a = [];
  return So(null, t, o, a), i && s && e.index(o) == n.index(o) ? (Nc(i, s), Cr(Nr(i, Mc(t, e, n, r, o + 1)), a)) : (i && Cr(Nr(i, Ii(t, e, o + 1)), a), So(e, n, o, a), s && Cr(Nr(s, Ii(n, r, o + 1)), a)), So(r, null, o, a), new me(a);
}
function Ii(t, e, n) {
  let r = [];
  if (So(null, t, n, r), t.depth > n) {
    let o = ks(t, e, n + 1);
    Cr(Nr(o, Ii(t, e, n + 1)), r);
  }
  return So(e, null, n, r), new me(r);
}
function Dh(t, e) {
  let n = e.depth - t.openStart, o = e.node(n).copy(t.content);
  for (let i = n - 1; i >= 0; i--)
    o = e.node(i).copy(me.from(o));
  return {
    start: o.resolveNoCache(t.openStart + n),
    end: o.resolveNoCache(o.content.size - t.openEnd - n)
  };
}
class Ao {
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
    let r = this.pos - this.path[this.path.length - 1], o = e.child(n);
    return r ? e.child(n).cut(r) : o;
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
    let r = this.path[n * 3], o = n == 0 ? 0 : this.path[n * 3 - 1] + 1;
    for (let i = 0; i < e; i++)
      o += r.child(i).nodeSize;
    return o;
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
      return $t.none;
    if (this.textOffset)
      return e.child(n).marks;
    let r = e.maybeChild(n - 1), o = e.maybeChild(n);
    if (!r) {
      let a = r;
      r = o, o = a;
    }
    let i = r.marks;
    for (var s = 0; s < i.length; s++)
      i[s].type.spec.inclusive === !1 && (!o || !i[s].isInSet(o.marks)) && (i = i[s--].removeFromSet(i));
    return i;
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
    let r = n.marks, o = e.parent.maybeChild(e.index());
    for (var i = 0; i < r.length; i++)
      r[i].type.spec.inclusive === !1 && (!o || !r[i].isInSet(o.marks)) && (r = r[i--].removeFromSet(r));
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
        return new $i(this, e, r);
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
    let r = [], o = 0, i = n;
    for (let s = e; ; ) {
      let { index: a, offset: l } = s.content.findIndex(i), c = i - l;
      if (r.push(s, a, o + l), !c || (s = s.child(a), s.isText))
        break;
      i = c - 1, o += l + 1;
    }
    return new Ao(n, r, i);
  }
  /**
  @internal
  */
  static resolveCached(e, n) {
    let r = Oa.get(e);
    if (r)
      for (let i = 0; i < r.elts.length; i++) {
        let s = r.elts[i];
        if (s.pos == n)
          return s;
      }
    else
      Oa.set(e, r = new Lh());
    let o = r.elts[r.i] = Ao.resolve(e, n);
    return r.i = (r.i + 1) % Ph, o;
  }
}
class Lh {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Ph = 12, Oa = /* @__PURE__ */ new WeakMap();
class $i {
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
const zh = /* @__PURE__ */ Object.create(null);
let Jr = class Ss {
  /**
  @internal
  */
  constructor(e, n, r, o = $t.none) {
    this.type = e, this.attrs = n, this.marks = o, this.content = r || me.empty;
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
  nodesBetween(e, n, r, o = 0) {
    this.content.nodesBetween(e, n, r, o, this);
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
  textBetween(e, n, r, o) {
    return this.content.textBetween(e, n, r, o);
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
    return this.type == e && Ri(this.attrs, n || e.defaultAttrs || zh) && $t.sameSet(this.marks, r || $t.none);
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
      return De.empty;
    let o = this.resolve(e), i = this.resolve(n), s = r ? 0 : o.sharedDepth(n), a = o.start(s), c = o.node(s).content.cut(o.pos - a, i.pos - a);
    return new De(c, o.depth - s, i.depth - s);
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
    return $h(this.resolve(e), this.resolve(n), r);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let n = this; ; ) {
      let { index: r, offset: o } = n.content.findIndex(e);
      if (n = n.maybeChild(r), !n)
        return null;
      if (o == e || n.isText)
        return n;
      e -= o + 1;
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
    let o = this.content.child(n - 1);
    return { node: o, index: n - 1, offset: r - o.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return Ao.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Ao.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, n, r) {
    let o = !1;
    return n > e && this.nodesBetween(e, n, (i) => (r.isInSet(i.marks) && (o = !0), !o)), o;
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
  canReplace(e, n, r = me.empty, o = 0, i = r.childCount) {
    let s = this.contentMatchAt(e).matchFragment(r, o, i), a = s && s.matchFragment(this.content, n);
    if (!a || !a.validEnd)
      return !1;
    for (let l = o; l < i; l++)
      if (!this.type.allowsMarks(r.child(l).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(e, n, r, o) {
    if (o && !this.type.allowsMarks(o))
      return !1;
    let i = this.contentMatchAt(e).matchType(r), s = i && i.matchFragment(this.content, n);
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
    this.type.checkContent(this.content), Fa(this.type.attrs, this.attrs, "node", this.type.name);
    let e = $t.none;
    for (let n = 0; n < this.marks.length; n++) {
      let r = this.marks[n];
      Fa(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!$t.sameSet(e, this.marks))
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
    let o = me.fromJSON(e, n.content);
    return e.nodeType(n.type).create(n.attrs, o, r);
  }
};
Jr.prototype.text = void 0;
class Di extends Jr {
  /**
  @internal
  */
  constructor(e, n, r, o) {
    if (super(e, n, null, o), !r)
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
    return e == this.marks ? this : new Di(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Di(this.type, this.attrs, e, this.marks);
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
function Fa(t, e, n, r) {
  for (let o in e)
    if (!(o in t))
      throw new RangeError(`Unsupported attribute ${o} for ${n} of type ${r}`);
  for (let o in t)
    t[o].validate && t[o].validate(e[o]);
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
    let r = new Oh(e, n);
    if (r.next == null)
      return Ar.empty;
    let o = Tc(r);
    r.next && r.err("Unexpected trailing text");
    let i = Wh(jh(o));
    return qh(i, r), i;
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
    let o = this;
    for (let i = n; o && i < r; i++)
      o = o.matchType(e.child(i).type);
    return o;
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
    let o = [this];
    function i(s, a) {
      let l = s.matchFragment(e, r);
      if (l && (!n || l.validEnd))
        return me.from(a.map((c) => c.createAndFill()));
      for (let c = 0; c < s.next.length; c++) {
        let { type: u, next: d } = s.next[c];
        if (!(u.isText || u.hasRequiredAttrs()) && o.indexOf(d) == -1) {
          o.push(d);
          let f = i(d, a.concat(u));
          if (f)
            return f;
        }
      }
      return null;
    }
    return i(this, []);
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
      let o = r.shift(), i = o.match;
      if (i.matchType(e)) {
        let s = [];
        for (let a = o; a.type; a = a.via)
          s.push(a.type);
        return s.reverse();
      }
      for (let s = 0; s < i.next.length; s++) {
        let { type: a, next: l } = i.next[s];
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in n) && (!o.type || l.validEnd) && (r.push({ match: a.contentMatch, type: a, via: o }), n[a.name] = !0);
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
      for (let o = 0; o < r.next.length; o++)
        e.indexOf(r.next[o].next) == -1 && n(r.next[o].next);
    }
    return n(this), e.map((r, o) => {
      let i = o + (r.validEnd ? "*" : " ") + " ";
      for (let s = 0; s < r.next.length; s++)
        i += (s ? ", " : "") + r.next[s].type.name + "->" + e.indexOf(r.next[s].next);
      return i;
    }).join(`
`);
  }
}
Ar.empty = new Ar(!0);
class Oh {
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
function Tc(t) {
  let e = [];
  do
    e.push(Fh(t));
  while (t.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Fh(t) {
  let e = [];
  do
    e.push(Bh(t));
  while (t.next && t.next != ")" && t.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Bh(t) {
  let e = _h(t);
  for (; ; )
    if (t.eat("+"))
      e = { type: "plus", expr: e };
    else if (t.eat("*"))
      e = { type: "star", expr: e };
    else if (t.eat("?"))
      e = { type: "opt", expr: e };
    else if (t.eat("{"))
      e = Kh(t, e);
    else
      break;
  return e;
}
function Ba(t) {
  /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
  let e = Number(t.next);
  return t.pos++, e;
}
function Kh(t, e) {
  let n = Ba(t), r = n;
  return t.eat(",") && (t.next != "}" ? r = Ba(t) : r = -1), t.eat("}") || t.err("Unclosed braced range"), { type: "range", min: n, max: r, expr: e };
}
function Hh(t, e) {
  let n = t.nodeTypes, r = n[e];
  if (r)
    return [r];
  let o = [];
  for (let i in n) {
    let s = n[i];
    s.isInGroup(e) && o.push(s);
  }
  return o.length == 0 && t.err("No node type or group '" + e + "' found"), o;
}
function _h(t) {
  if (t.eat("(")) {
    let e = Tc(t);
    return t.eat(")") || t.err("Missing closing paren"), e;
  } else if (/\W/.test(t.next))
    t.err("Unexpected token '" + t.next + "'");
  else {
    let e = Hh(t, t.next).map((n) => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), { type: "name", value: n }));
    return t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function jh(t) {
  let e = [[]];
  return o(i(t, 0), n()), e;
  function n() {
    return e.push([]) - 1;
  }
  function r(s, a, l) {
    let c = { term: l, to: a };
    return e[s].push(c), c;
  }
  function o(s, a) {
    s.forEach((l) => l.to = a);
  }
  function i(s, a) {
    if (s.type == "choice")
      return s.exprs.reduce((l, c) => l.concat(i(c, a)), []);
    if (s.type == "seq")
      for (let l = 0; ; l++) {
        let c = i(s.exprs[l], a);
        if (l == s.exprs.length - 1)
          return c;
        o(c, a = n());
      }
    else if (s.type == "star") {
      let l = n();
      return r(a, l), o(i(s.expr, l), l), [r(l)];
    } else if (s.type == "plus") {
      let l = n();
      return o(i(s.expr, a), l), o(i(s.expr, l), l), [r(l)];
    } else {
      if (s.type == "opt")
        return [r(a)].concat(i(s.expr, a));
      if (s.type == "range") {
        let l = a;
        for (let c = 0; c < s.min; c++) {
          let u = n();
          o(i(s.expr, l), u), l = u;
        }
        if (s.max == -1)
          o(i(s.expr, l), l);
        else
          for (let c = s.min; c < s.max; c++) {
            let u = n();
            r(l, u), o(i(s.expr, l), u), l = u;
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
function Ac(t, e) {
  return e - t;
}
function Ka(t, e) {
  let n = [];
  return r(e), n.sort(Ac);
  function r(o) {
    let i = t[o];
    if (i.length == 1 && !i[0].term)
      return r(i[0].to);
    n.push(o);
    for (let s = 0; s < i.length; s++) {
      let { term: a, to: l } = i[s];
      !a && n.indexOf(l) == -1 && r(l);
    }
  }
}
function Wh(t) {
  let e = /* @__PURE__ */ Object.create(null);
  return n(Ka(t, 0));
  function n(r) {
    let o = [];
    r.forEach((s) => {
      t[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < o.length; u++)
          o[u][0] == a && (c = o[u][1]);
        Ka(t, l).forEach((u) => {
          c || o.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let i = e[r.join(",")] = new Ar(r.indexOf(t.length - 1) > -1);
    for (let s = 0; s < o.length; s++) {
      let a = o[s][1].sort(Ac);
      i.next.push({ type: o[s][0], next: e[a.join(",")] || n(a) });
    }
    return i;
  }
}
function qh(t, e) {
  for (let n = 0, r = [t]; n < r.length; n++) {
    let o = r[n], i = !o.validEnd, s = [];
    for (let a = 0; a < o.next.length; a++) {
      let { type: l, next: c } = o.next[a];
      s.push(l.name), i && !(l.isText || l.hasRequiredAttrs()) && (i = !1), r.indexOf(c) == -1 && r.push(c);
    }
    i && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Rc(t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let n in t) {
    let r = t[n];
    if (!r.hasDefault)
      return null;
    e[n] = r.default;
  }
  return e;
}
function Ic(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  for (let r in t) {
    let o = t[r], i = e && e[r];
    if (i === void 0)
      if (o.hasDefault)
        i = o.default;
      else
        throw new RangeError("No value supplied for attribute " + r);
    else o.validate && o.validate(i);
    n[r] = i;
  }
  return n;
}
function $c(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      n[r] = new Yh(t, r, e[r]);
  return n;
}
class Li {
  /**
  @internal
  */
  constructor(e, n, r) {
    this.name = e, this.schema = n, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = $c(e, r.attrs), this.defaultAttrs = Rc(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Ic(this.attrs, e);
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
    return new Jr(this, this.computeAttrs(e), me.from(n), $t.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, n, r) {
    return n = me.from(n), this.checkContent(n), new Jr(this, this.computeAttrs(e), n, $t.setFrom(r));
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
    if (e = this.computeAttrs(e), n = me.from(n), n.size) {
      let s = this.contentMatch.fillBefore(n);
      if (!s)
        return null;
      n = s.append(n);
    }
    let o = this.contentMatch.matchFragment(n), i = o && o.fillBefore(me.empty, !0);
    return i ? new Jr(this, e, n.append(i), $t.setFrom(r)) : null;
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
    return n ? n.length ? n : $t.none : e;
  }
  /**
  @internal
  */
  static compile(e, n) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((i, s) => r[i] = new Li(i, n, s));
    let o = n.spec.topNode || "doc";
    if (!r[o])
      throw new RangeError("Schema is missing its top node type ('" + o + "')");
    if (!r.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let i in r.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return r;
  }
}
function Vh(t, e, n) {
  let r = n.split("|");
  return (o) => {
    let i = o === null ? "null" : typeof o;
    if (r.indexOf(i) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${t}, got ${i}`);
  };
}
class Yh {
  constructor(e, n, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Vh(e, n, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Vi {
  /**
  @internal
  */
  constructor(e, n, r, o) {
    this.name = e, this.rank = n, this.schema = r, this.spec = o, this.attrs = $c(e, o.attrs), this.excluded = null;
    let i = Rc(this.attrs);
    this.instance = i ? new $t(this, i) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new $t(this, Ic(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, n) {
    let r = /* @__PURE__ */ Object.create(null), o = 0;
    return e.forEach((i, s) => r[i] = new Vi(i, o++, n, s)), r;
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
class Uh {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let n = this.spec = {};
    for (let o in e)
      n[o] = e[o];
    n.nodes = sn.from(e.nodes), n.marks = sn.from(e.marks || {}), this.nodes = Li.compile(this.spec.nodes, this), this.marks = Vi.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in this.nodes) {
      if (o in this.marks)
        throw new RangeError(o + " can not be both a node and a mark");
      let i = this.nodes[o], s = i.spec.content || "", a = i.spec.marks;
      if (i.contentMatch = r[s] || (r[s] = Ar.parse(s, this.nodes)), i.inlineContent = i.contentMatch.inlineContent, i.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!i.isInline || !i.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = i;
      }
      i.markSet = a == "_" ? null : a ? Ha(this, a.split(" ")) : a == "" || !i.inlineContent ? [] : null;
    }
    for (let o in this.marks) {
      let i = this.marks[o], s = i.spec.excludes;
      i.excluded = s == null ? [i] : s == "" ? [] : Ha(this, s.split(" "));
    }
    this.nodeFromJSON = (o) => Jr.fromJSON(this, o), this.markFromJSON = (o) => $t.fromJSON(this, o), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, n = null, r, o) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof Li) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(n, r, o);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, n) {
    let r = this.nodes.text;
    return new Di(r, r.defaultAttrs, e, $t.setFrom(n));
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
function Ha(t, e) {
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let o = e[r], i = t.marks[o], s = i;
    if (i)
      n.push(i);
    else
      for (let a in t.marks) {
        let l = t.marks[a];
        (o == "_" || l.spec.group && l.spec.group.split(" ").indexOf(o) > -1) && n.push(s = l);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return n;
}
function Jh(t) {
  return t.tag != null;
}
function Gh(t) {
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
    n.forEach((o) => {
      if (Jh(o))
        this.tags.push(o);
      else if (Gh(o)) {
        let i = /[^=]*/.exec(o.style)[0];
        r.indexOf(i) < 0 && r.push(i), this.styles.push(o);
      }
    }), this.normalizeLists = !this.tags.some((o) => {
      if (!/^(ul|ol)\b/.test(o.tag) || !o.node)
        return !1;
      let i = e.nodes[o.node];
      return i.contentMatch.matchType(i);
    });
  }
  /**
  Parse a document from the content of a DOM node.
  */
  parse(e, n = {}) {
    let r = new ja(this, n, !1);
    return r.addAll(e, $t.none, n.from, n.to), r.finish();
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
    let r = new ja(this, n, !0);
    return r.addAll(e, $t.none, n.from, n.to), De.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, n, r) {
    for (let o = r ? this.tags.indexOf(r) + 1 : 0; o < this.tags.length; o++) {
      let i = this.tags[o];
      if (Zh(e, i.tag) && (i.namespace === void 0 || e.namespaceURI == i.namespace) && (!i.context || n.matchesContext(i.context))) {
        if (i.getAttrs) {
          let s = i.getAttrs(e);
          if (s === !1)
            continue;
          i.attrs = s || void 0;
        }
        return i;
      }
    }
  }
  /**
  @internal
  */
  matchStyle(e, n, r, o) {
    for (let i = o ? this.styles.indexOf(o) + 1 : 0; i < this.styles.length; i++) {
      let s = this.styles[i], a = s.style;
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
    function r(o) {
      let i = o.priority == null ? 50 : o.priority, s = 0;
      for (; s < n.length; s++) {
        let a = n[s];
        if ((a.priority == null ? 50 : a.priority) < i)
          break;
      }
      n.splice(s, 0, o);
    }
    for (let o in e.marks) {
      let i = e.marks[o].spec.parseDOM;
      i && i.forEach((s) => {
        r(s = Wa(s)), s.mark || s.ignore || s.clearMark || (s.mark = o);
      });
    }
    for (let o in e.nodes) {
      let i = e.nodes[o].spec.parseDOM;
      i && i.forEach((s) => {
        r(s = Wa(s)), s.node || s.ignore || s.mark || (s.node = o);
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
const Dc = {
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
}, Xh = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Lc = { ol: !0, ul: !0 }, Ro = 1, Cs = 2, Co = 4;
function _a(t, e, n) {
  return e != null ? (e ? Ro : 0) | (e === "full" ? Cs : 0) : t && t.whitespace == "pre" ? Ro | Cs : n & ~Co;
}
class ui {
  constructor(e, n, r, o, i, s) {
    this.type = e, this.attrs = n, this.marks = r, this.solid = o, this.options = s, this.content = [], this.activeMarks = $t.none, this.match = i || (s & Co ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let n = this.type.contentMatch.fillBefore(me.from(e));
      if (n)
        this.match = this.type.contentMatch.matchFragment(n);
      else {
        let r = this.type.contentMatch, o;
        return (o = r.findWrapping(e.type)) ? (this.match = r, o) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & Ro)) {
      let r = this.content[this.content.length - 1], o;
      if (r && r.isText && (o = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let i = r;
        r.text.length == o[0].length ? this.content.pop() : this.content[this.content.length - 1] = i.withText(i.text.slice(0, i.text.length - o[0].length));
      }
    }
    let n = me.from(this.content);
    return !e && this.match && (n = n.append(this.match.fillBefore(me.empty, !0))), this.type ? this.type.create(this.attrs, n, this.marks) : n;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Dc.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ja {
  constructor(e, n, r) {
    this.parser = e, this.options = n, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let o = n.topNode, i, s = _a(null, n.preserveWhitespace, 0) | (r ? Co : 0);
    o ? i = new ui(o.type, o.attrs, $t.none, !0, n.topMatch || o.type.contentMatch, s) : r ? i = new ui(null, null, $t.none, !0, null, s) : i = new ui(e.schema.topNodeType, null, $t.none, !0, null, s), this.nodes = [i], this.find = n.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, o = this.top, i = o.options & Cs ? "full" : this.localPreserveWS || (o.options & Ro) > 0, { schema: s } = this.parser;
    if (i === "full" || o.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (i)
        if (i === "full")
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
        let a = o.content[o.content.length - 1], l = e.previousSibling;
        (!a || l && l.nodeName == "BR" || a.isText && /[ \t\r\n\u000c]$/.test(a.text)) && (r = r.slice(1));
      }
      r && this.insertNode(s.text(r), n, !/\S/.test(r)), this.findInText(e);
    } else
      this.findInside(e);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, n, r) {
    let o = this.localPreserveWS, i = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let s = e.nodeName.toLowerCase(), a;
    Lc.hasOwnProperty(s) && this.parser.normalizeLists && Qh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : Xh.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, n);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (Dc.hasOwnProperty(s))
        i.content.length && i.content[0].isInline && this.open && (this.open--, i = this.top), c = !0, i.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, n);
        break e;
      }
      let d = l && l.skip ? n : this.readStyles(e, n);
      d && this.addAll(e, d), c && this.sync(i), this.needsBlock = u;
    } else {
      let c = this.readStyles(e, n);
      c && this.addElementByRule(e, l, c, l.consuming === !1 ? a : void 0);
    }
    this.localPreserveWS = o;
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
      for (let o = 0; o < this.parser.matchedStyles.length; o++) {
        let i = this.parser.matchedStyles[o], s = r.getPropertyValue(i);
        if (s)
          for (let a = void 0; ; ) {
            let l = this.parser.matchStyle(i, s, this, a);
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
  addElementByRule(e, n, r, o) {
    let i, s;
    if (n.node)
      if (s = this.parser.schema.nodes[n.node], s.isLeaf)
        this.insertNode(s.create(n.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else {
        let l = this.enter(s, n.attrs || null, r, n.preserveWhitespace);
        l && (i = !0, r = l);
      }
    else {
      let l = this.parser.schema.marks[n.mark];
      r = r.concat(l.create(n.attrs));
    }
    let a = this.top;
    if (s && s.isLeaf)
      this.findInside(e);
    else if (o)
      this.addElement(e, r, o);
    else if (n.getContent)
      this.findInside(e), n.getContent(e, this.parser.schema).forEach((l) => this.insertNode(l, r, !1));
    else {
      let l = e;
      typeof n.contentElement == "string" ? l = e.querySelector(n.contentElement) : typeof n.contentElement == "function" ? l = n.contentElement(e) : n.contentElement && (l = n.contentElement), this.findAround(e, l, !0), this.addAll(l, r), this.findAround(e, l, !1);
    }
    i && this.sync(a) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, n, r, o) {
    let i = r || 0;
    for (let s = r ? e.childNodes[r] : e.firstChild, a = o == null ? null : e.childNodes[o]; s != a; s = s.nextSibling, ++i)
      this.findAtPoint(e, i), this.addDOM(s, n);
    this.findAtPoint(e, i);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, n, r) {
    let o, i;
    for (let s = this.open, a = 0; s >= 0; s--) {
      let l = this.nodes[s], c = l.findWrapping(e);
      if (c && (!o || o.length > c.length + a) && (o = c, i = l, !c.length))
        break;
      if (l.solid) {
        if (r)
          break;
        a += 2;
      }
    }
    if (!o)
      return null;
    this.sync(i);
    for (let s = 0; s < o.length; s++)
      n = this.enterInner(o[s], null, n, !1);
    return n;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(e, n, r) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let i = this.textblockFromContext();
      i && (n = this.enterInner(i, null, n));
    }
    let o = this.findPlace(e, n, r);
    if (o) {
      this.closeExtra();
      let i = this.top;
      i.match && (i.match = i.match.matchType(e.type));
      let s = $t.none;
      for (let a of o.concat(e.marks))
        (i.type ? i.type.allowsMarkType(a.type) : qa(a.type, e.type)) && (s = a.addToSet(s));
      return i.content.push(e.mark(s)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, n, r, o) {
    let i = this.findPlace(e.create(n), r, !1);
    return i && (i = this.enterInner(e, n, r, !0, o)), i;
  }
  // Open a node of the given type
  enterInner(e, n, r, o = !1, i) {
    this.closeExtra();
    let s = this.top;
    s.match = s.match && s.match.matchType(e);
    let a = _a(e, i, s.options);
    s.options & Co && s.content.length == 0 && (a |= Co);
    let l = $t.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : qa(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new ui(e, n, l, o, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[n].options |= Ro);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let n = this.open; n >= 0; n--) {
      let r = this.nodes[n].content;
      for (let o = r.length - 1; o >= 0; o--)
        e += r[o].nodeSize;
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
      for (let o = 0; o < this.find.length; o++)
        this.find[o].pos == null && e.nodeType == 1 && e.contains(this.find[o].node) && n.compareDocumentPosition(this.find[o].node) & (r ? 2 : 4) && (this.find[o].pos = this.currentPos);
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
    let n = e.split("/"), r = this.options.context, o = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), i = -(r ? r.depth + 1 : 0) + (o ? 0 : 1), s = (a, l) => {
      for (; a >= 0; a--) {
        let c = n[a];
        if (c == "") {
          if (a == n.length - 1 || a == 0)
            continue;
          for (; l >= i; l--)
            if (s(a - 1, l))
              return !0;
          return !1;
        } else {
          let u = l > 0 || l == 0 && o ? this.nodes[l].type : r && l >= i ? r.node(l - i).type : null;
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
function Qh(t) {
  for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Lc.hasOwnProperty(r) && n ? (n.appendChild(e), e = n) : r == "li" ? n = e : r && (n = null);
  }
}
function Zh(t, e) {
  return (t.matches || t.msMatchesSelector || t.webkitMatchesSelector || t.mozMatchesSelector).call(t, e);
}
function Wa(t) {
  let e = {};
  for (let n in t)
    e[n] = t[n];
  return e;
}
function qa(t, e) {
  let n = e.schema.nodes;
  for (let r in n) {
    let o = n[r];
    if (!o.allowsMarkType(t))
      continue;
    let i = [], s = (a) => {
      i.push(a);
      for (let l = 0; l < a.edgeCount; l++) {
        let { type: c, next: u } = a.edge(l);
        if (c == e || i.indexOf(u) < 0 && s(u))
          return !0;
      }
    };
    if (s(o.contentMatch))
      return !0;
  }
}
const Pc = 65535, zc = Math.pow(2, 16);
function ep(t, e) {
  return t + e * zc;
}
function Va(t) {
  return t & Pc;
}
function tp(t) {
  return (t - (t & Pc)) / zc;
}
const Oc = 1, Fc = 2, xi = 4, Bc = 8;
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
    return (this.delInfo & Bc) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Oc | xi)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Fc | xi)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & xi) > 0;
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
    let n = 0, r = Va(e);
    if (!this.inverted)
      for (let o = 0; o < r; o++)
        n += this.ranges[o * 3 + 2] - this.ranges[o * 3 + 1];
    return this.ranges[r * 3] + n + tp(e);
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
    let o = 0, i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? o : 0);
      if (l > e)
        break;
      let c = this.ranges[a + i], u = this.ranges[a + s], d = l + c;
      if (e <= d) {
        let f = c ? e == l ? -1 : e == d ? 1 : n : n, h = l + o + (f < 0 ? 0 : u);
        if (r)
          return h;
        let m = e == (n < 0 ? l : d) ? null : ep(a / 3, e - l), g = e == l ? Fc : e == d ? Oc : xi;
        return (n < 0 ? e != l : e != d) && (g |= Bc), new Ns(h, g, m);
      }
      o += u - c;
    }
    return r ? e + o : new Ns(e + o, 0, null);
  }
  /**
  @internal
  */
  touches(e, n) {
    let r = 0, o = Va(n), i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? r : 0);
      if (l > e)
        break;
      let c = this.ranges[a + i], u = l + c;
      if (e <= u && a == o * 3)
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
    for (let o = 0, i = 0; o < this.ranges.length; o += 3) {
      let s = this.ranges[o], a = s - (this.inverted ? i : 0), l = s + (this.inverted ? 0 : i), c = this.ranges[o + n], u = this.ranges[o + r];
      e(a, a + c, l, l + u), i += u - c;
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
class Pi {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, n, r = 0, o = e ? e.length : 0) {
    this.mirror = n, this.from = r, this.to = o, this._maps = e || [], this.ownData = !(e || n);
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
    return new Pi(this._maps, this.mirror, e, n);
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
      let o = e.getMirror(n);
      this.appendMap(e._maps[n], o != null && o < n ? r + o : void 0);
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
      let o = e.getMirror(n);
      this.appendMap(e._maps[n].invert(), o != null && o > n ? r - o - 1 : void 0);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new Pi();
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
    let o = 0;
    for (let i = this.from; i < this.to; i++) {
      let s = this._maps[i], a = s.mapResult(e, n);
      if (a.recover != null) {
        let l = this.getMirror(i);
        if (l != null && l > i && l < this.to) {
          i = l, e = this._maps[l].recover(a.recover);
          continue;
        }
      }
      o |= a.delInfo, e = a.pos;
    }
    return r ? e : new Ns(e, o, null);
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
class Ut {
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
    return new Ut(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new Ut(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, n, r, o) {
    try {
      return Ut.ok(e.replace(n, r, o));
    } catch (i) {
      if (i instanceof To)
        return Ut.fail(i.message);
      throw i;
    }
  }
}
function ta(t, e, n) {
  let r = [];
  for (let o = 0; o < t.childCount; o++) {
    let i = t.child(o);
    i.content.size && (i = i.copy(ta(i.content, e, i))), i.isInline && (i = e(i, n, o)), r.push(i);
  }
  return me.fromArray(r);
}
class ar extends fn {
  /**
  Create a mark step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = e.resolve(this.from), o = r.node(r.sharedDepth(this.to)), i = new De(ta(n.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), o), n.openStart, n.openEnd);
    return Ut.fromReplace(e, this.from, this.to, i);
  }
  invert() {
    return new Ln(this.from, this.to, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return n.deleted && r.deleted || n.pos >= r.pos ? null : new ar(n.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof ar && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new ar(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new ar(n.from, n.to, e.markFromJSON(n.mark));
  }
}
fn.jsonID("addMark", ar);
class Ln extends fn {
  /**
  Create a mark-removing step.
  */
  constructor(e, n, r) {
    super(), this.from = e, this.to = n, this.mark = r;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), r = new De(ta(n.content, (o) => o.mark(this.mark.removeFromSet(o.marks)), e), n.openStart, n.openEnd);
    return Ut.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new ar(this.from, this.to, this.mark);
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
class lr extends fn {
  /**
  Create a node mark step.
  */
  constructor(e, n) {
    super(), this.pos = e, this.mark = n;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return Ut.fail("No node at mark step's position");
    let r = n.type.create(n.attrs, null, this.mark.addToSet(n.marks));
    return Ut.fromReplace(e, this.pos, this.pos + 1, new De(me.from(r), 0, n.isLeaf ? 0 : 1));
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    if (n) {
      let r = this.mark.addToSet(n.marks);
      if (r.length == n.marks.length) {
        for (let o = 0; o < n.marks.length; o++)
          if (!n.marks[o].isInSet(r))
            return new lr(this.pos, n.marks[o]);
        return new lr(this.pos, this.mark);
      }
    }
    return new Rr(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new lr(n.pos, this.mark);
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
    return new lr(n.pos, e.markFromJSON(n.mark));
  }
}
fn.jsonID("addNodeMark", lr);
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
      return Ut.fail("No node at mark step's position");
    let r = n.type.create(n.attrs, null, this.mark.removeFromSet(n.marks));
    return Ut.fromReplace(e, this.pos, this.pos + 1, new De(me.from(r), 0, n.isLeaf ? 0 : 1));
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    return !n || !this.mark.isInSet(n.marks) ? this : new lr(this.pos, this.mark);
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
class Yt extends fn {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(e, n, r, o = !1) {
    super(), this.from = e, this.to = n, this.slice = r, this.structure = o;
  }
  apply(e) {
    return this.structure && Ms(e, this.from, this.to) ? Ut.fail("Structure replace would overwrite content") : Ut.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Cn([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Yt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let n = e.mapResult(this.to, -1), r = this.from == this.to && Yt.MAP_BIAS < 0 ? n : e.mapResult(this.from, 1);
    return r.deletedAcross && n.deletedAcross ? null : new Yt(r.pos, Math.max(r.pos, n.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Yt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let n = this.slice.size + e.slice.size == 0 ? De.empty : new De(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Yt(this.from, this.to + (e.to - e.from), n, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let n = this.slice.size + e.slice.size == 0 ? De.empty : new De(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Yt(e.from, this.to, n, this.structure);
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
    return new Yt(n.from, n.to, De.fromJSON(e, n.slice), !!n.structure);
  }
}
Yt.MAP_BIAS = 1;
fn.jsonID("replace", Yt);
class tn extends fn {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, n, r, o, i, s, a = !1) {
    super(), this.from = e, this.to = n, this.gapFrom = r, this.gapTo = o, this.slice = i, this.insert = s, this.structure = a;
  }
  apply(e) {
    if (this.structure && (Ms(e, this.from, this.gapFrom) || Ms(e, this.gapTo, this.to)))
      return Ut.fail("Structure gap-replace would overwrite content");
    let n = e.slice(this.gapFrom, this.gapTo);
    if (n.openStart || n.openEnd)
      return Ut.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, n.content);
    return r ? Ut.fromReplace(e, this.from, this.to, r) : Ut.fail("Content does not fit in gap");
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
    return new tn(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), o = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1), i = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return n.deletedAcross && r.deletedAcross || o < n.pos || i > r.pos ? null : new tn(n.pos, r.pos, o, i, this.slice, this.insert, this.structure);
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
    return new tn(n.from, n.to, n.gapFrom, n.gapTo, De.fromJSON(e, n.slice), n.insert, !!n.structure);
  }
}
fn.jsonID("replaceAround", tn);
function Ms(t, e, n) {
  let r = t.resolve(e), o = n - e, i = r.depth;
  for (; o > 0 && i > 0 && r.indexAfter(i) == r.node(i).childCount; )
    i--, o--;
  if (o > 0) {
    let s = r.node(i).maybeChild(r.indexAfter(i));
    for (; o > 0; ) {
      if (!s || s.isLeaf)
        return !0;
      s = s.firstChild, o--;
    }
  }
  return !1;
}
function np(t, e, n, r) {
  let o = [], i = [], s, a;
  t.doc.nodesBetween(e, n, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, n), m = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(m) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : o.push(s = new Ln(f, h, d[g])));
      a && a.to == f ? a.to = h : i.push(a = new ar(f, h, r));
    }
  }), o.forEach((l) => t.step(l)), i.forEach((l) => t.step(l));
}
function rp(t, e, n, r) {
  let o = [], i = 0;
  t.doc.nodesBetween(e, n, (s, a) => {
    if (!s.isInline)
      return;
    i++;
    let l = null;
    if (r instanceof Vi) {
      let c = s.marks, u;
      for (; u = r.isInSet(c); )
        (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let c = Math.min(a + s.nodeSize, n);
      for (let u = 0; u < l.length; u++) {
        let d = l[u], f;
        for (let h = 0; h < o.length; h++) {
          let m = o[h];
          m.step == i - 1 && d.eq(o[h].style) && (f = m);
        }
        f ? (f.to = c, f.step = i) : o.push({ style: d, from: Math.max(a, e), to: c, step: i });
      }
    }
  }), o.forEach((s) => t.step(new Ln(s.from, s.to, s.style)));
}
function na(t, e, n, r = n.contentMatch, o = !0) {
  let i = t.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < i.childCount; l++) {
    let c = i.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new Yt(a, u, De.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        n.allowsMarkType(c.marks[f].type) || t.step(new Ln(a, u, c.marks[f]));
      if (o && c.isText && n.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(c.text); )
          m || (m = new De(me.from(n.schema.text(" ", n.allowedMarks(c.marks))), 0, 0)), s.push(new Yt(a + f.index, a + f.index + f[0].length, m));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(me.empty, !0);
    t.replace(a, a, new De(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    t.step(s[l]);
}
function op(t, e, n) {
  return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n));
}
function co(t) {
  let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
  for (let r = t.depth, o = 0, i = 0; ; --r) {
    let s = t.$from.node(r), a = t.$from.index(r) + o, l = t.$to.indexAfter(r) - i;
    if (r < t.depth && s.canReplace(a, l, n))
      return r;
    if (r == 0 || s.type.spec.isolating || !op(s, a, l))
      break;
    a && (o = 1), l < s.childCount && (i = 1);
  }
  return null;
}
function ip(t, e, n) {
  let { $from: r, $to: o, depth: i } = e, s = r.before(i + 1), a = o.after(i + 1), l = s, c = a, u = me.empty, d = 0;
  for (let m = i, g = !1; m > n; m--)
    g || r.index(m) > 0 ? (g = !0, u = me.from(r.node(m).copy(u)), d++) : l--;
  let f = me.empty, h = 0;
  for (let m = i, g = !1; m > n; m--)
    g || o.after(m + 1) < o.end(m) ? (g = !0, f = me.from(o.node(m).copy(f)), h++) : c++;
  t.step(new tn(l, c, s, a, new De(u.append(f), d, h), u.size - d, !0));
}
function Kc(t, e, n = null, r = t) {
  let o = sp(t, e), i = o && ap(r, e);
  return i ? o.map(Ya).concat({ type: e, attrs: n }).concat(i.map(Ya)) : null;
}
function Ya(t) {
  return { type: t, attrs: null };
}
function sp(t, e) {
  let { parent: n, startIndex: r, endIndex: o } = t, i = n.contentMatchAt(r).findWrapping(e);
  if (!i)
    return null;
  let s = i.length ? i[0] : e;
  return n.canReplaceWith(r, o, s) ? i : null;
}
function ap(t, e) {
  let { parent: n, startIndex: r, endIndex: o } = t, i = n.child(r), s = e.contentMatch.findWrapping(i.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < o; c++)
    l = l.matchType(n.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function lp(t, e, n) {
  let r = me.empty;
  for (let s = n.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = n[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = me.from(n[s].type.create(n[s].attrs, r));
  }
  let o = e.start, i = e.end;
  t.step(new tn(o, i, o, i, new De(r, 0, 0), n.length, !0));
}
function cp(t, e, n, r, o) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let i = t.steps.length;
  t.doc.nodesBetween(e, n, (s, a) => {
    let l = typeof o == "function" ? o(s) : o;
    if (s.isTextblock && !s.hasMarkup(r, l) && up(t.doc, t.mapping.slice(i).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? c = !1 : !h && m && (c = !0);
      }
      c === !1 && _c(t, s, a, i), na(t, t.mapping.slice(i).map(a, 1), r, void 0, c === null);
      let u = t.mapping.slice(i), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return t.step(new tn(d, f, d + 1, f - 1, new De(me.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && Hc(t, s, a, i), !1;
    }
  });
}
function Hc(t, e, n, r) {
  e.forEach((o, i) => {
    if (o.isText) {
      let s, a = /\r?\n|\r/g;
      for (; s = a.exec(o.text); ) {
        let l = t.mapping.slice(r).map(n + 1 + i + s.index);
        t.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function _c(t, e, n, r) {
  e.forEach((o, i) => {
    if (o.type == o.type.schema.linebreakReplacement) {
      let s = t.mapping.slice(r).map(n + 1 + i);
      t.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function up(t, e, n) {
  let r = t.resolve(e), o = r.index();
  return r.parent.canReplaceWith(o, o + 1, n);
}
function dp(t, e, n, r, o) {
  let i = t.doc.nodeAt(e);
  if (!i)
    throw new RangeError("No node at given position");
  n || (n = i.type);
  let s = n.create(r, null, o || i.marks);
  if (i.isLeaf)
    return t.replaceWith(e, e + i.nodeSize, s);
  if (!n.validContent(i.content))
    throw new RangeError("Invalid content for node type " + n.name);
  t.step(new tn(e, e + i.nodeSize, e + 1, e + i.nodeSize - 1, new De(me.from(s), 0, 0), 1, !0));
}
function Qn(t, e, n = 1, r) {
  let o = t.resolve(e), i = o.depth - n, s = r && r[r.length - 1] || o.parent;
  if (i < 0 || o.parent.type.spec.isolating || !o.parent.canReplace(o.index(), o.parent.childCount) || !s.type.validContent(o.parent.content.cutByIndex(o.index(), o.parent.childCount)))
    return !1;
  for (let c = o.depth - 1, u = n - 2; c > i; c--, u--) {
    let d = o.node(c), f = o.index(c);
    if (d.type.spec.isolating)
      return !1;
    let h = d.content.cutByIndex(f, d.childCount), m = r && r[u + 1];
    m && (h = h.replaceChild(0, m.type.create(m.attrs)));
    let g = r && r[u] || d;
    if (!d.canReplace(f + 1, d.childCount) || !g.type.validContent(h))
      return !1;
  }
  let a = o.indexAfter(i), l = r && r[0];
  return o.node(i).canReplaceWith(a, a, l ? l.type : o.node(i + 1).type);
}
function fp(t, e, n = 1, r) {
  let o = t.doc.resolve(e), i = me.empty, s = me.empty;
  for (let a = o.depth, l = o.depth - n, c = n - 1; a > l; a--, c--) {
    i = me.from(o.node(a).copy(i));
    let u = r && r[c];
    s = me.from(u ? u.type.create(u.attrs, s) : o.node(a).copy(s));
  }
  t.step(new Yt(e, e, new De(i.append(s), n, n), !0));
}
function Lr(t, e) {
  let n = t.resolve(e), r = n.index();
  return jc(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
}
function hp(t, e) {
  e.content.size || t.type.compatibleContent(e.type);
  let n = t.contentMatchAt(t.childCount), { linebreakReplacement: r } = t.type.schema;
  for (let o = 0; o < e.childCount; o++) {
    let i = e.child(o), s = i.type == r ? t.type.schema.nodes.text : i.type;
    if (n = n.matchType(s), !n || !t.type.allowsMarks(i.marks))
      return !1;
  }
  return n.validEnd;
}
function jc(t, e) {
  return !!(t && e && !t.isLeaf && hp(t, e));
}
function Yi(t, e, n = -1) {
  let r = t.resolve(e);
  for (let o = r.depth; ; o--) {
    let i, s, a = r.index(o);
    if (o == r.depth ? (i = r.nodeBefore, s = r.nodeAfter) : n > 0 ? (i = r.node(o + 1), a++, s = r.node(o).maybeChild(a)) : (i = r.node(o).maybeChild(a - 1), s = r.node(o + 1)), i && !i.isTextblock && jc(i, s) && r.node(o).canReplace(a, a + 1))
      return e;
    if (o == 0)
      break;
    e = n < 0 ? r.before(o) : r.after(o);
  }
}
function pp(t, e, n) {
  let r = null, { linebreakReplacement: o } = t.doc.type.schema, i = t.doc.resolve(e - n), s = i.node().type;
  if (o && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(o);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = t.steps.length;
  if (r === !1) {
    let u = t.doc.resolve(e + n);
    _c(t, u.node(), u.before(), a);
  }
  s.inlineContent && na(t, e + n - 1, s, i.node().contentMatchAt(i.index()), r == null);
  let l = t.mapping.slice(a), c = l.map(e - n);
  if (t.step(new Yt(c, l.map(e + n, -1), De.empty, !0)), r === !0) {
    let u = t.doc.resolve(c);
    Hc(t, u.node(), u.before(), t.steps.length);
  }
  return t;
}
function mp(t, e, n) {
  let r = t.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), n))
    return e;
  if (r.parentOffset == 0)
    for (let o = r.depth - 1; o >= 0; o--) {
      let i = r.index(o);
      if (r.node(o).canReplaceWith(i, i, n))
        return r.before(o + 1);
      if (i > 0)
        return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let o = r.depth - 1; o >= 0; o--) {
      let i = r.indexAfter(o);
      if (r.node(o).canReplaceWith(i, i, n))
        return r.after(o + 1);
      if (i < r.node(o).childCount)
        return null;
    }
  return null;
}
function Ui(t, e, n = e, r = De.empty) {
  if (e == n && !r.size)
    return null;
  let o = t.resolve(e), i = t.resolve(n);
  return Wc(o, i, r) ? new Yt(e, n, r) : new gp(o, i, r).fit();
}
function Wc(t, e, n) {
  return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content);
}
class gp {
  constructor(e, n, r) {
    this.$from = e, this.$to = n, this.unplaced = r, this.frontier = [], this.placed = me.empty;
    for (let o = 0; o <= e.depth; o++) {
      let i = e.node(o);
      this.frontier.push({
        type: i.type,
        match: i.contentMatchAt(e.indexAfter(o))
      });
    }
    for (let o = e.depth; o > 0; o--)
      this.placed = me.from(e.node(o).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), n = this.placed.size - this.depth - this.$from.depth, r = this.$from, o = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!o)
      return null;
    let i = this.placed, s = r.depth, a = o.depth;
    for (; s && a && i.childCount == 1; )
      i = i.firstChild.content, s--, a--;
    let l = new De(i, s, a);
    return e > -1 ? new tn(r.pos, e, this.$to.pos, this.$to.end(), l, n) : l.size || r.pos != this.$to.pos ? new Yt(r.pos, o.pos, l) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let e = this.unplaced.openStart;
    for (let n = this.unplaced.content, r = 0, o = this.unplaced.openEnd; r < e; r++) {
      let i = n.firstChild;
      if (n.childCount > 1 && (o = 0), i.type.spec.isolating && o <= r) {
        e = r;
        break;
      }
      n = i.content;
    }
    for (let n = 1; n <= 2; n++)
      for (let r = n == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let o, i = null;
        r ? (i = ss(this.unplaced.content, r - 1).firstChild, o = i.content) : o = this.unplaced.content;
        let s = o.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (n == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(me.from(s), !1)) : i && l.compatibleContent(i.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, inject: d };
          if (n == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, wrap: u };
          if (i && c.matchType(i.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, o = ss(e, n);
    return !o.childCount || o.firstChild.isLeaf ? !1 : (this.unplaced = new De(e, n + 1, Math.max(r, o.size + n >= e.size - r ? n + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced, o = ss(e, n);
    if (o.childCount <= 1 && n > 0) {
      let i = e.size - n <= n + o.size;
      this.unplaced = new De(bo(e, n - 1, 1), n - 1, i ? n - 1 : r);
    } else
      this.unplaced = new De(bo(e, n, 1), n, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: n, parent: r, inject: o, wrap: i }) {
    for (; this.depth > n; )
      this.closeFrontierNode();
    if (i)
      for (let g = 0; g < i.length; g++)
        this.openFrontierNode(i[g]);
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: d, type: f } = this.frontier[n];
    if (o) {
      for (let g = 0; g < o.childCount; g++)
        u.push(o.child(g));
      d = d.matchFragment(o);
    }
    let h = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let g = a.child(c), x = d.matchType(g.type);
      if (!x)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = x, u.push(qc(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let m = c == a.childCount;
    m || (h = -1), this.placed = xo(this.placed, n, me.from(u)), this.frontier[n].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, x = a; g < h; g++) {
      let v = x.lastChild;
      this.frontier.push({ type: v.type, match: v.contentMatchAt(v.childCount) }), x = v.content;
    }
    this.unplaced = m ? e == 0 ? De.empty : new De(bo(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new De(bo(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], n;
    if (!e.type.isTextblock || !as(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (n = this.findCloseLevel(this.$to)) && n.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, o = this.$to.after(r);
    for (; r > 1 && o == this.$to.end(--r); )
      ++o;
    return o;
  }
  findCloseLevel(e) {
    e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) {
      let { match: r, type: o } = this.frontier[n], i = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)), s = as(e, n, o, r, i);
      if (s) {
        for (let a = n - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = as(e, a, c, l, !0);
          if (!u || u.childCount)
            continue e;
        }
        return { depth: n, fit: s, move: i ? e.doc.resolve(e.after(n + 1)) : e };
      }
    }
  }
  close(e) {
    let n = this.findCloseLevel(e);
    if (!n)
      return null;
    for (; this.depth > n.depth; )
      this.closeFrontierNode();
    n.fit.childCount && (this.placed = xo(this.placed, n.depth, n.fit)), e = n.move;
    for (let r = n.depth + 1; r <= e.depth; r++) {
      let o = e.node(r), i = o.type.contentMatch.fillBefore(o.content, !0, e.index(r));
      this.openFrontierNode(o.type, o.attrs, i);
    }
    return e;
  }
  openFrontierNode(e, n = null, r) {
    let o = this.frontier[this.depth];
    o.match = o.match.matchType(e), this.placed = xo(this.placed, this.depth, me.from(e.create(n, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let n = this.frontier.pop().match.fillBefore(me.empty, !0);
    n.childCount && (this.placed = xo(this.placed, this.frontier.length, n));
  }
}
function bo(t, e, n) {
  return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(bo(t.firstChild.content, e - 1, n)));
}
function xo(t, e, n) {
  return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(xo(t.lastChild.content, e - 1, n)));
}
function ss(t, e) {
  for (let n = 0; n < e; n++)
    t = t.firstChild.content;
  return t;
}
function qc(t, e, n) {
  if (e <= 0)
    return t;
  let r = t.content;
  return e > 1 && (r = r.replaceChild(0, qc(r.firstChild, e - 1, r.childCount == 1 ? n - 1 : 0))), e > 0 && (r = t.type.contentMatch.fillBefore(r).append(r), n <= 0 && (r = r.append(t.type.contentMatch.matchFragment(r).fillBefore(me.empty, !0)))), t.copy(r);
}
function as(t, e, n, r, o) {
  let i = t.node(e), s = o ? t.indexAfter(e) : t.index(e);
  if (s == i.childCount && !n.compatibleContent(i.type))
    return null;
  let a = r.fillBefore(i.content, !0, s);
  return a && !yp(n, i.content, s) ? a : null;
}
function yp(t, e, n) {
  for (let r = n; r < e.childCount; r++)
    if (!t.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function vp(t) {
  return t.spec.defining || t.spec.definingForContent;
}
function bp(t, e, n, r) {
  if (!r.size)
    return t.deleteRange(e, n);
  let o = t.doc.resolve(e), i = t.doc.resolve(n);
  if (Wc(o, i, r))
    return t.step(new Yt(e, n, r));
  let s = Yc(o, i);
  s[s.length - 1] == 0 && s.pop();
  let a = -(o.depth + 1);
  s.unshift(a);
  for (let f = o.depth, h = o.pos - 1; f > 0; f--, h--) {
    let m = o.node(f).type.spec;
    if (m.defining || m.definingAsContext || m.isolating)
      break;
    s.indexOf(f) > -1 ? a = f : o.before(f) == h && s.splice(1, 0, -f);
  }
  let l = s.indexOf(a), c = [], u = r.openStart;
  for (let f = r.content, h = 0; ; h++) {
    let m = f.firstChild;
    if (c.push(m), h == r.openStart)
      break;
    f = m.content;
  }
  for (let f = u - 1; f >= 0; f--) {
    let h = c[f], m = vp(h.type);
    if (m && !h.sameMarkup(o.node(Math.abs(a) - 1)))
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
        let y = o.node(x - 1), w = o.index(x - 1);
        if (y.canReplaceWith(w, w, m.type, m.marks))
          return t.replace(o.before(x), v ? i.after(x) : n, new De(Vc(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = t.steps.length;
  for (let f = s.length - 1; f >= 0 && (t.replace(e, n, r), !(t.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = o.before(h), n = i.after(h));
  }
}
function Vc(t, e, n, r, o) {
  if (e < n) {
    let i = t.firstChild;
    t = t.replaceChild(0, i.copy(Vc(i.content, e + 1, n, r, i)));
  }
  if (e > r) {
    let i = o.contentMatchAt(0), s = i.fillBefore(t).append(t);
    t = s.append(i.matchFragment(s).fillBefore(me.empty, !0));
  }
  return t;
}
function xp(t, e, n, r) {
  if (!r.isInline && e == n && t.doc.resolve(e).parent.content.size) {
    let o = mp(t.doc, e, r.type);
    o != null && (e = n = o);
  }
  t.replaceRange(e, n, new De(me.from(r), 0, 0));
}
function wp(t, e, n) {
  let r = t.doc.resolve(e), o = t.doc.resolve(n);
  if (r.parent.isTextblock && o.parent.isTextblock && r.start() != o.start() && r.parentOffset == 0 && o.parentOffset == 0) {
    let s = r.sharedDepth(n), a = !1;
    for (let l = r.depth; l > s; l--)
      r.node(l).type.spec.isolating && (a = !0);
    for (let l = o.depth; l > s; l--)
      o.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = r.depth; l > 0 && e == r.start(l); l--)
        e = r.before(l);
      for (let l = o.depth; l > 0 && n == o.start(l); l--)
        n = o.before(l);
      r = t.doc.resolve(e), o = t.doc.resolve(n);
    }
  }
  let i = Yc(r, o);
  for (let s = 0; s < i.length; s++) {
    let a = i[s], l = s == i.length - 1;
    if (l && a == 0 || r.node(a).type.contentMatch.validEnd)
      return t.delete(r.start(a), o.end(a));
    if (a > 0 && (l || r.node(a - 1).canReplace(r.index(a - 1), o.indexAfter(a - 1))))
      return t.delete(r.before(a), o.after(a));
  }
  for (let s = 1; s <= r.depth && s <= o.depth; s++)
    if (e - r.start(s) == r.depth - s && n > r.end(s) && o.end(s) - n != o.depth - s && r.start(s - 1) == o.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), o.index(s - 1)))
      return t.delete(r.before(s), n);
  t.delete(e, n);
}
function Yc(t, e) {
  let n = [], r = Math.min(t.depth, e.depth);
  for (let o = r; o >= 0; o--) {
    let i = t.start(o);
    if (i < t.pos - (t.depth - o) || e.end(o) > e.pos + (e.depth - o) || t.node(o).type.spec.isolating || e.node(o).type.spec.isolating)
      break;
    (i == e.start(o) || o == t.depth && o == e.depth && t.parent.inlineContent && e.parent.inlineContent && o && e.start(o - 1) == i - 1) && n.push(o);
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
      return Ut.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in n.attrs)
      r[i] = n.attrs[i];
    r[this.attr] = this.value;
    let o = n.type.create(r, null, n.marks);
    return Ut.fromReplace(e, this.pos, this.pos + 1, new De(me.from(o), 0, n.isLeaf ? 0 : 1));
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
class Io extends fn {
  /**
  Construct an attribute step.
  */
  constructor(e, n) {
    super(), this.attr = e, this.value = n;
  }
  apply(e) {
    let n = /* @__PURE__ */ Object.create(null);
    for (let o in e.attrs)
      n[o] = e.attrs[o];
    n[this.attr] = this.value;
    let r = e.type.create(n, e.content, e.marks);
    return Ut.ok(r);
  }
  getMap() {
    return Cn.empty;
  }
  invert(e) {
    return new Io(this.attr, e.attrs[this.attr]);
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
    return new Io(n.attr, n.value);
  }
}
fn.jsonID("docAttr", Io);
let no = class extends Error {
};
no = function t(e) {
  let n = Error.call(this, e);
  return n.__proto__ = t.prototype, n;
};
no.prototype = Object.create(Error.prototype);
no.prototype.constructor = no;
no.prototype.name = "TransformError";
class kp {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Pi();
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
      throw new no(n.failed);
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
      let o = this.mapping.maps[r];
      r && (e = o.map(e, 1), n = o.map(n, -1)), o.forEach((i, s, a, l) => {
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
  replace(e, n = e, r = De.empty) {
    let o = Ui(this.doc, e, n, r);
    return o && this.step(o), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, n, r) {
    return this.replace(e, n, new De(me.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, n) {
    return this.replace(e, n, De.empty);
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
    return bp(this, e, n, r), this;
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
    return xp(this, e, n, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, n) {
    return wp(this, e, n), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, n) {
    return ip(this, e, n), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, n = 1) {
    return pp(this, e, n), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, n) {
    return lp(this, e, n), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, n = e, r, o = null) {
    return cp(this, e, n, r, o), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, n, r = null, o) {
    return dp(this, e, n, r, o), this;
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
    return this.step(new Io(e, n)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, n) {
    return this.step(new lr(e, n)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, n) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (n instanceof $t)
      n.isInSet(r.marks) && this.step(new Rr(e, n));
    else {
      let o = r.marks, i, s = [];
      for (; i = n.isInSet(o); )
        s.push(new Rr(e, i)), o = i.removeFromSet(o);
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
    return fp(this, e, n, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, n, r) {
    return np(this, e, n, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, n, r) {
    return rp(this, e, n, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, n, r) {
    return na(this, e, n, r), this;
  }
}
const ls = /* @__PURE__ */ Object.create(null);
class Ft {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, n, r) {
    this.$anchor = e, this.$head = n, this.ranges = r || [new Sp(e.min(n), e.max(n))];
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
  replace(e, n = De.empty) {
    let r = n.content.lastChild, o = null;
    for (let a = 0; a < n.openEnd; a++)
      o = r, r = r.lastChild;
    let i = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(i);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? De.empty : n), a == 0 && Ga(e, i, (r ? r.isInline : o && o.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, n) {
    let r = e.steps.length, o = this.ranges;
    for (let i = 0; i < o.length; i++) {
      let { $from: s, $to: a } = o[i], l = e.mapping.slice(r), c = l.map(s.pos), u = l.map(a.pos);
      i ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, n), Ga(e, r, n.isInline ? -1 : 1));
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
    let o = e.parent.inlineContent ? new xn(e) : Kr(e.node(0), e.parent, e.pos, e.index(), n, r);
    if (o)
      return o;
    for (let i = e.depth - 1; i >= 0; i--) {
      let s = n < 0 ? Kr(e.node(0), e.node(i), e.before(i + 1), e.index(i), n, r) : Kr(e.node(0), e.node(i), e.after(i + 1), e.index(i) + 1, n, r);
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
    return xn.between(this.$anchor, this.$head).getBookmark();
  }
}
Ft.prototype.visible = !0;
class Sp {
  /**
  Create a range.
  */
  constructor(e, n) {
    this.$from = e, this.$to = n;
  }
}
let Ua = !1;
function Ja(t) {
  !Ua && !t.parent.inlineContent && (Ua = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + t.parent.type.name + ")"));
}
class xn extends Ft {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, n = e) {
    Ja(e), Ja(n), super(e, n);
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
      return Ft.near(r);
    let o = e.resolve(n.map(this.anchor));
    return new xn(o.parent.inlineContent ? o : r, r);
  }
  replace(e, n = De.empty) {
    if (super.replace(e, n), n == De.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof xn && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Ji(this.anchor, this.head);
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
    return new xn(e.resolve(n.anchor), e.resolve(n.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(e, n, r = n) {
    let o = e.resolve(n);
    return new this(o, r == n ? o : e.resolve(r));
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
    let o = e.pos - n.pos;
    if ((!r || o) && (r = o >= 0 ? 1 : -1), !n.parent.inlineContent) {
      let i = Ft.findFrom(n, r, !0) || Ft.findFrom(n, -r, !0);
      if (i)
        n = i.$head;
      else
        return Ft.near(n, r);
    }
    return e.parent.inlineContent || (o == 0 ? e = n : (e = (Ft.findFrom(e, -r, !0) || Ft.findFrom(e, r, !0)).$anchor, e.pos < n.pos != o < 0 && (e = n))), new xn(e, n);
  }
}
Ft.jsonID("text", xn);
class Ji {
  constructor(e, n) {
    this.anchor = e, this.head = n;
  }
  map(e) {
    return new Ji(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return xn.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class Dt extends Ft {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor(e) {
    let n = e.nodeAfter, r = e.node(0).resolve(e.pos + n.nodeSize);
    super(e, r), this.node = n;
  }
  map(e, n) {
    let { deleted: r, pos: o } = n.mapResult(this.anchor), i = e.resolve(o);
    return r ? Ft.near(i) : new Dt(i);
  }
  content() {
    return new De(me.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof Dt && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new ra(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new Dt(e.resolve(n.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, n) {
    return new Dt(e.resolve(n));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
Dt.prototype.visible = !1;
Ft.jsonID("node", Dt);
class ra {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: n, pos: r } = e.mapResult(this.anchor);
    return n ? new Ji(r, r) : new ra(r);
  }
  resolve(e) {
    let n = e.resolve(this.anchor), r = n.nodeAfter;
    return r && Dt.isSelectable(r) ? new Dt(n) : Ft.near(n);
  }
}
class zn extends Ft {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, n = De.empty) {
    if (n == De.empty) {
      e.delete(0, e.doc.content.size);
      let r = Ft.atStart(e.doc);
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
    return Cp;
  }
}
Ft.jsonID("all", zn);
const Cp = {
  map() {
    return this;
  },
  resolve(t) {
    return new zn(t);
  }
};
function Kr(t, e, n, r, o, i = !1) {
  if (e.inlineContent)
    return xn.create(t, n);
  for (let s = r - (o > 0 ? 0 : 1); o > 0 ? s < e.childCount : s >= 0; s += o) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!i && Dt.isSelectable(a))
        return Dt.create(t, n - (o < 0 ? a.nodeSize : 0));
    } else {
      let l = Kr(t, a, n + o, o < 0 ? a.childCount : 0, o, i);
      if (l)
        return l;
    }
    n += a.nodeSize * o;
  }
  return null;
}
function Ga(t, e, n) {
  let r = t.steps.length - 1;
  if (r < e)
    return;
  let o = t.steps[r];
  if (!(o instanceof Yt || o instanceof tn))
    return;
  let i = t.mapping.maps[r], s;
  i.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), t.setSelection(Ft.near(t.doc.resolve(s), n));
}
function Xa(t, e) {
  return !e || !t ? t : t.bind(e);
}
class di {
  constructor(e, n, r) {
    this.name = e, this.init = Xa(n.init, r), this.apply = Xa(n.apply, r);
  }
}
new di("doc", {
  init(t) {
    return t.doc || t.schema.topNodeType.createAndFill();
  },
  apply(t) {
    return t.doc;
  }
}), new di("selection", {
  init(t, e) {
    return t.selection || Ft.atStart(e.doc);
  },
  apply(t) {
    return t.selection;
  }
}), new di("storedMarks", {
  init(t) {
    return t.storedMarks || null;
  },
  apply(t, e, n, r) {
    return r.selection.$cursor ? t.storedMarks : null;
  }
}), new di("scrollToSelection", {
  init() {
    return 0;
  },
  apply(t, e) {
    return t.scrolledIntoView ? e + 1 : e;
  }
});
const Uc = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);
function Jc(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n;
}
const Gc = (t, e, n) => {
  let r = Jc(t, n);
  if (!r)
    return !1;
  let o = oa(r);
  if (!o) {
    let s = r.blockRange(), a = s && co(s);
    return a == null ? !1 : (e && e(t.tr.lift(s, a).scrollIntoView()), !0);
  }
  let i = o.nodeBefore;
  if (iu(t, o, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (ro(i, "end") || Dt.isSelectable(i)))
    for (let s = r.depth; ; s--) {
      let a = Ui(t.doc, r.before(s), r.after(s), De.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = t.tr.step(a);
          l.setSelection(ro(i, "end") ? Ft.findFrom(l.doc.resolve(l.mapping.map(o.pos, -1)), -1) : Dt.create(l.doc, o.pos - i.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(t.tr.delete(o.pos - i.nodeSize, o.pos).scrollIntoView()), !0) : !1;
}, Np = (t, e, n) => {
  let r = Jc(t, n);
  if (!r)
    return !1;
  let o = oa(r);
  return o ? Xc(t, o, e) : !1;
}, Mp = (t, e, n) => {
  let r = Zc(t, n);
  if (!r)
    return !1;
  let o = ia(r);
  return o ? Xc(t, o, e) : !1;
};
function Xc(t, e, n) {
  let r = e.nodeBefore, o = r, i = e.pos - 1;
  for (; !o.isTextblock; i--) {
    if (o.type.spec.isolating)
      return !1;
    let u = o.lastChild;
    if (!u)
      return !1;
    o = u;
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
  let c = Ui(t.doc, i, l, De.empty);
  if (!c || c.from != i || c instanceof Yt && c.slice.size >= l - i)
    return !1;
  if (n) {
    let u = t.tr.step(c);
    u.setSelection(xn.create(u.doc, i)), n(u.scrollIntoView());
  }
  return !0;
}
function ro(t, e, n = !1) {
  for (let r = t; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (n && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Qc = (t, e, n) => {
  let { $head: r, empty: o } = t.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("backward", t) : r.parentOffset > 0)
      return !1;
    i = oa(r);
  }
  let s = i && i.nodeBefore;
  return !s || !Dt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Dt.create(t.doc, i.pos - s.nodeSize)).scrollIntoView()), !0);
};
function oa(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      if (t.index(e) > 0)
        return t.doc.resolve(t.before(e + 1));
      if (t.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Zc(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n;
}
const eu = (t, e, n) => {
  let r = Zc(t, n);
  if (!r)
    return !1;
  let o = ia(r);
  if (!o)
    return !1;
  let i = o.nodeAfter;
  if (iu(t, o, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (ro(i, "start") || Dt.isSelectable(i))) {
    let s = Ui(t.doc, r.before(), r.after(), De.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = t.tr.step(s);
        a.setSelection(ro(i, "start") ? Ft.findFrom(a.doc.resolve(a.mapping.map(o.pos)), 1) : Dt.create(a.doc, a.mapping.map(o.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(t.tr.delete(o.pos, o.pos + i.nodeSize).scrollIntoView()), !0) : !1;
}, tu = (t, e, n) => {
  let { $head: r, empty: o } = t.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("forward", t) : r.parentOffset < r.parent.content.size)
      return !1;
    i = ia(r);
  }
  let s = i && i.nodeAfter;
  return !s || !Dt.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(Dt.create(t.doc, i.pos)).scrollIntoView()), !0);
};
function ia(t) {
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
const Ep = (t, e) => {
  let n = t.selection, r = n instanceof Dt, o;
  if (r) {
    if (n.node.isTextblock || !Lr(t.doc, n.from))
      return !1;
    o = n.from;
  } else if (o = Yi(t.doc, n.from, -1), o == null)
    return !1;
  if (e) {
    let i = t.tr.join(o);
    r && i.setSelection(Dt.create(i.doc, o - t.doc.resolve(o).nodeBefore.nodeSize)), e(i.scrollIntoView());
  }
  return !0;
}, Tp = (t, e) => {
  let n = t.selection, r;
  if (n instanceof Dt) {
    if (n.node.isTextblock || !Lr(t.doc, n.to))
      return !1;
    r = n.to;
  } else if (r = Yi(t.doc, n.to, 1), r == null)
    return !1;
  return e && e(t.tr.join(r).scrollIntoView()), !0;
}, Ap = (t, e) => {
  let { $from: n, $to: r } = t.selection, o = n.blockRange(r), i = o && co(o);
  return i == null ? !1 : (e && e(t.tr.lift(o, i).scrollIntoView()), !0);
}, nu = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  return !n.parent.type.spec.code || !n.sameParent(r) ? !1 : (e && e(t.tr.insertText(`
`).scrollIntoView()), !0);
};
function sa(t) {
  for (let e = 0; e < t.edgeCount; e++) {
    let { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs())
      return n;
  }
  return null;
}
const Rp = (t, e) => {
  let { $head: n, $anchor: r } = t.selection;
  if (!n.parent.type.spec.code || !n.sameParent(r))
    return !1;
  let o = n.node(-1), i = n.indexAfter(-1), s = sa(o.contentMatchAt(i));
  if (!s || !o.canReplaceWith(i, i, s))
    return !1;
  if (e) {
    let a = n.after(), l = t.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Ft.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, ru = (t, e) => {
  let n = t.selection, { $from: r, $to: o } = n;
  if (n instanceof zn || r.parent.inlineContent || o.parent.inlineContent)
    return !1;
  let i = sa(o.parent.contentMatchAt(o.indexAfter()));
  if (!i || !i.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && o.index() < o.parent.childCount ? r : o).pos, a = t.tr.insert(s, i.createAndFill());
    a.setSelection(xn.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, ou = (t, e) => {
  let { $cursor: n } = t.selection;
  if (!n || n.parent.content.size)
    return !1;
  if (n.depth > 1 && n.after() != n.end(-1)) {
    let i = n.before();
    if (Qn(t.doc, i))
      return e && e(t.tr.split(i).scrollIntoView()), !0;
  }
  let r = n.blockRange(), o = r && co(r);
  return o == null ? !1 : (e && e(t.tr.lift(r, o).scrollIntoView()), !0);
};
function Ip(t) {
  return (e, n) => {
    if (e.selection instanceof Dt && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !Qn(e.doc, h.pos) ? !1 : (n && n(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof xn || e.selection instanceof zn) && r.deleteSelection();
    let { $from: o } = r.selection, i = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let h = o.depth; ; h--)
      if (o.node(h).isBlock) {
        c = o.end(h) == o.pos + (o.depth - h), u = o.start(h) == o.pos - (o.depth - h), l = sa(o.node(h - 1).contentMatchAt(o.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = o.pos, f = Qn(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = Qn(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !c && u && o.node(a).type != l) {
      let h = r.mapping.slice(i), m = h.map(o.before(a)), g = r.doc.resolve(m);
      l && o.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(o.before(a)), l);
    }
    return n && n(r.scrollIntoView()), !0;
  };
}
const $p = Ip(), Dp = (t, e) => {
  let { $from: n, to: r } = t.selection, o, i = n.sharedDepth(r);
  return i == 0 ? !1 : (o = n.before(i), e && e(t.tr.setSelection(Dt.create(t.doc, o))), !0);
};
function Lp(t, e, n) {
  let r = e.nodeBefore, o = e.nodeAfter, i = e.index();
  return !r || !o || !r.type.compatibleContent(o.type) ? !1 : !r.content.size && e.parent.canReplace(i - 1, i) ? (n && n(t.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(i, i + 1) || !(o.isTextblock || Lr(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
}
function iu(t, e, n, r) {
  let o = e.nodeBefore, i = e.nodeAfter, s, a, l = o.type.spec.isolating || i.type.spec.isolating;
  if (!l && Lp(t, e, n))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = o.contentMatchAt(o.childCount)).findWrapping(i.type)) && a.matchType(s[0] || i.type).validEnd) {
    if (n) {
      let h = e.pos + i.nodeSize, m = me.empty;
      for (let v = s.length - 1; v >= 0; v--)
        m = me.from(s[v].create(null, m));
      m = me.from(o.copy(m));
      let g = t.tr.step(new tn(e.pos - 1, h, e.pos, h, new De(m, 1, 0), s.length, !0)), x = g.doc.resolve(h + 2 * s.length);
      x.nodeAfter && x.nodeAfter.type == o.type && Lr(g.doc, x.pos) && g.join(x.pos), n(g.scrollIntoView());
    }
    return !0;
  }
  let u = i.type.spec.isolating || r > 0 && l ? null : Ft.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && co(d);
  if (f != null && f >= e.depth)
    return n && n(t.tr.lift(d, f).scrollIntoView()), !0;
  if (c && ro(i, "start", !0) && ro(o, "end")) {
    let h = o, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = i, x = 1;
    for (; !g.isTextblock; g = g.firstChild)
      x++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (n) {
        let v = me.empty;
        for (let w = m.length - 1; w >= 0; w--)
          v = me.from(m[w].copy(v));
        let y = t.tr.step(new tn(e.pos - m.length, e.pos + i.nodeSize, e.pos + x, e.pos + i.nodeSize - x, new De(v, m.length, 0), 0, !0));
        n(y.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function su(t) {
  return function(e, n) {
    let r = e.selection, o = t < 0 ? r.$from : r.$to, i = o.depth;
    for (; o.node(i).isInline; ) {
      if (!i)
        return !1;
      i--;
    }
    return o.node(i).isTextblock ? (n && n(e.tr.setSelection(xn.create(e.doc, t < 0 ? o.start(i) : o.end(i)))), !0) : !1;
  };
}
const Pp = su(-1), zp = su(1);
function Op(t, e = null) {
  return function(n, r) {
    let { $from: o, $to: i } = n.selection, s = o.blockRange(i), a = s && Kc(s, t, e);
    return a ? (r && r(n.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function Qa(t, e = null) {
  return function(n, r) {
    let o = !1;
    for (let i = 0; i < n.selection.ranges.length && !o; i++) {
      let { $from: { pos: s }, $to: { pos: a } } = n.selection.ranges[i];
      n.doc.nodesBetween(s, a, (l, c) => {
        if (o)
          return !1;
        if (!(!l.isTextblock || l.hasMarkup(t, e)))
          if (l.type == t)
            o = !0;
          else {
            let u = n.doc.resolve(c), d = u.index();
            o = u.parent.canReplaceWith(d, d + 1, t);
          }
      });
    }
    if (!o)
      return !1;
    if (r) {
      let i = n.tr;
      for (let s = 0; s < n.selection.ranges.length; s++) {
        let { $from: { pos: a }, $to: { pos: l } } = n.selection.ranges[s];
        i.setBlockType(a, l, t, e);
      }
      r(i.scrollIntoView());
    }
    return !0;
  };
}
function aa(...t) {
  return function(e, n, r) {
    for (let o = 0; o < t.length; o++)
      if (t[o](e, n, r))
        return !0;
    return !1;
  };
}
aa(Uc, Gc, Qc);
aa(Uc, eu, tu);
aa(nu, ru, ou, $p);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Fp(t, e = null) {
  return function(n, r) {
    let { $from: o, $to: i } = n.selection, s = o.blockRange(i);
    if (!s)
      return !1;
    let a = r ? n.tr : null;
    return Bp(a, s, t, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function Bp(t, e, n, r = null) {
  let o = !1, i = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(n) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    i = new $i(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new $i(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), o = !0;
  }
  let a = Kc(i, n, r, e);
  return a ? (t && Kp(t, e, a, o, n), !0) : !1;
}
function Kp(t, e, n, r, o) {
  let i = me.empty;
  for (let u = n.length - 1; u >= 0; u--)
    i = me.from(n[u].type.create(n[u].attrs, i));
  t.step(new tn(e.start - (r ? 2 : 0), e.end, e.start, e.end, new De(i, 0, 0), n.length, !0));
  let s = 0;
  for (let u = 0; u < n.length; u++)
    n[u].type == o && (s = u + 1);
  let a = n.length - s, l = e.start + n.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && Qn(t.doc, l, a) && (t.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return t;
}
function Hp(t) {
  return function(e, n) {
    let { $from: r, $to: o } = e.selection, i = r.blockRange(o, (s) => s.childCount > 0 && s.firstChild.type == t);
    return i ? n ? r.node(i.depth - 1).type == t ? _p(e, n, t, i) : jp(e, n, i) : !0 : !1;
  };
}
function _p(t, e, n, r) {
  let o = t.tr, i = r.end, s = r.$to.end(r.depth);
  i < s && (o.step(new tn(i - 1, s, i, s, new De(me.from(n.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new $i(o.doc.resolve(r.$from.pos), o.doc.resolve(s), r.depth));
  const a = co(r);
  if (a == null)
    return !1;
  o.lift(r, a);
  let l = o.doc.resolve(o.mapping.map(i, -1) - 1);
  return Lr(o.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && o.join(l.pos), e(o.scrollIntoView()), !0;
}
function jp(t, e, n) {
  let r = t.tr, o = n.parent;
  for (let h = n.end, m = n.endIndex - 1, g = n.startIndex; m > g; m--)
    h -= o.child(m).nodeSize, r.delete(h - 1, h + 1);
  let i = r.doc.resolve(n.start), s = i.nodeAfter;
  if (r.mapping.map(n.end) != n.start + i.nodeAfter.nodeSize)
    return !1;
  let a = n.startIndex == 0, l = n.endIndex == o.childCount, c = i.node(-1), u = i.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? me.empty : me.from(o))))
    return !1;
  let d = i.pos, f = d + s.nodeSize;
  return r.step(new tn(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new De((a ? me.empty : me.from(o.copy(me.empty))).append(l ? me.empty : me.from(o.copy(me.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Wp(t) {
  return function(e, n) {
    let { $from: r, $to: o } = e.selection, i = r.blockRange(o, (c) => c.childCount > 0 && c.firstChild.type == t);
    if (!i)
      return !1;
    let s = i.startIndex;
    if (s == 0)
      return !1;
    let a = i.parent, l = a.child(s - 1);
    if (l.type != t)
      return !1;
    if (n) {
      let c = l.lastChild && l.lastChild.type == a.type, u = me.from(c ? t.create() : null), d = new De(me.from(t.create(null, me.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = i.start, h = i.end;
      n(e.tr.step(new tn(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function au(t) {
  const { state: e, transaction: n } = t;
  let { selection: r } = n, { doc: o } = n, { storedMarks: i } = n;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return i;
    },
    get selection() {
      return r;
    },
    get doc() {
      return o;
    },
    get tr() {
      return r = n.selection, o = n.doc, i = n.storedMarks, n;
    }
  };
}
var qp = class lu {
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
    const { rawCommands: e, editor: n, state: r } = this, { view: o } = n, { tr: i } = r, s = this.buildProps(i);
    return Object.fromEntries(Object.entries(e).map(([a, l]) => [a, (...u) => {
      const d = l(...u)(s);
      return !i.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(i), d;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, n = !0) {
    const { rawCommands: r, editor: o, state: i } = this, { view: s } = o, a = [], l = !!e, c = e || i.tr, u = () => (!l && n && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), a.every((f) => f === !0)), d = {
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
    const { rawCommands: n, state: r } = this, o = !1, i = e || r.tr, s = this.buildProps(i, o);
    return {
      ...Object.fromEntries(Object.entries(n).map(([a, l]) => [a, (...c) => l(...c)({
        ...s,
        dispatch: void 0
      })])),
      chain: () => this.createChain(i, o)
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
    const e = lu.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (n, r) => {
      if (r !== "then")
        return r === "chain" ? n.chain : () => !1;
    } });
  }
  buildProps(e, n = !0) {
    const { rawCommands: r, editor: o, state: i } = this, { view: s } = o, a = {
      tr: e,
      editor: o,
      view: s,
      state: au({
        state: i,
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
const Vp = () => ({ editor: t, view: e }) => (requestAnimationFrame(() => {
  if (!t.isDestroyed) {
    var n;
    e.dom.blur(), (n = window) === null || n === void 0 || (n = n.getSelection()) === null || n === void 0 || n.removeAllRanges();
  }
}), !0), Yp = (t = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: t }), Up = () => ({ state: t, tr: e, dispatch: n }) => {
  const { selection: r } = e, { ranges: o } = r;
  return n && o.forEach(({ $from: i, $to: s }) => {
    t.doc.nodesBetween(i.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), f = c.resolve(u.map(l + a.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = co(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, Jp = (t) => (e) => t(e), Gp = () => ({ state: t, dispatch: e }) => ru(t, e), Xp = (t, e) => ({ editor: n, tr: r }) => {
  const { state: o } = n, i = o.doc.slice(t.from, t.to);
  r.deleteRange(t.from, t.to);
  const s = r.mapping.map(e);
  return r.insert(s, i.content), r.setSelection(new an(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Qp = () => ({ tr: t, dispatch: e }) => {
  const { selection: n } = t, r = n.$anchor.node();
  if (r.content.size > 0) return !1;
  const o = t.selection.$anchor;
  for (let i = o.depth; i > 0; i -= 1) if (o.node(i).type === r.type) {
    if (e) {
      const s = o.before(i), a = o.after(i);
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
const Zp = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const o = dn(t, n.schema), i = e.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1) if (i.node(s).type === o) {
    if (r) {
      const a = i.before(s), l = i.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, em = (t) => ({ tr: e, dispatch: n }) => {
  const { from: r, to: o } = t;
  return n && e.delete(r, o), !0;
}, tm = (t) => t.content ? /^text(\*|\+)/.test(t.content) : !1, Za = (t, e, n) => {
  if (!t.parent.isInline || n === "left" && t.pos > t.start() || n === "right" && t.pos < t.end()) return t.pos;
  const r = e.nodes[t.parent.type.name].spec;
  return tm(r) ? n === "left" ? t.start() - 1 : t.end() + 1 : t.pos;
}, nm = (t, e, n) => ({
  from: Za(t, n, "left"),
  to: Za(e, n, "right")
}), rm = () => ({ state: t, dispatch: e }) => {
  if (t.selection.empty) return !1;
  if (e) {
    const n = t.tr, { ranges: r } = t.selection, o = n.steps.length;
    r.forEach((i) => {
      const s = n.mapping.slice(o), a = n.doc.resolve(s.map(i.$from.pos)), l = n.doc.resolve(s.map(i.$to.pos)), { from: c, to: u } = nm(a, l, t.schema);
      n.deleteRange(c, u);
    }), n.selection.empty || n.setSelection(an.near(n.doc.resolve(n.selection.from))), n.scrollIntoView(), e(n);
  }
  return !0;
}, om = () => ({ commands: t }) => t.keyboardShortcut("Enter"), im = () => ({ state: t, dispatch: e }) => Rp(t, e);
function sm(t) {
  return Object.prototype.toString.call(t) === "[object RegExp]";
}
function zi(t, e, n = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((o) => n.strict ? e[o] === t[o] : sm(e[o]) ? e[o].test(t[o]) : e[o] === t[o]) : !0;
}
function cu(t, e, n = {}) {
  return t.find((r) => r.type === e && zi(Object.fromEntries(Object.keys(n).map((o) => [o, r.attrs[o]])), n));
}
function el(t, e, n = {}) {
  return !!cu(t, e, n);
}
function uu(t, e, n) {
  if (!t || !e) return;
  let r = t.parent.childAfter(t.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = t.parent.childBefore(t.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!n) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (n = l.attrs);
  }
  if (!cu([...r.node.marks], e, n)) return;
  let o = r.index, i = t.start() + r.offset, s = o + 1, a = i + r.node.nodeSize;
  for (; o > 0 && el([...t.parent.child(o - 1).marks], e, n); )
    o -= 1, i -= t.parent.child(o).nodeSize;
  for (; s < t.parent.childCount && el([...t.parent.child(s).marks], e, n); )
    a += t.parent.child(s).nodeSize, s += 1;
  return {
    from: i,
    to: a
  };
}
function hr(t, e) {
  if (typeof t == "string") {
    if (!e.marks[t]) throw Error(`There is no mark type named '${t}'. Maybe you forgot to add the extension?`);
    return e.marks[t];
  }
  return t;
}
const am = (t, e) => ({ tr: n, state: r, dispatch: o }) => {
  const i = hr(t, r.schema), { doc: s, selection: a } = n, { $from: l, from: c, to: u } = a;
  if (o) {
    const d = uu(l, i, e);
    if (d && d.from <= c && d.to >= u) {
      const f = an.create(s, d.from, d.to);
      n.setSelection(f);
    }
  }
  return !0;
}, lm = (t) => (e) => {
  const n = typeof t == "function" ? t(e) : t;
  for (let r = 0; r < n.length; r += 1) if (n[r](e)) return !0;
  return !1;
};
function du(t) {
  return t instanceof an;
}
function xr(t = 0, e = 0, n = 0) {
  return Math.min(Math.max(t, e), n);
}
function cm(t, e = null) {
  if (!e) return null;
  const n = Yr.atStart(t), r = Yr.atEnd(t);
  if (e === "start" || e === !0) return n;
  if (e === "end") return r;
  const o = n.from, i = r.to;
  return e === "all" ? an.create(t, xr(0, o, i), xr(t.content.size, o, i)) : an.create(t, xr(e, o, i), xr(e, o, i));
}
function tl() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Oi() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function um() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const dm = (t = null, e = {}) => ({ editor: n, view: r, tr: o, dispatch: i }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Oi() || tl()) && r.dom.focus(), um() && !Oi() && !tl() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      n.isDestroyed || (r.focus(), e != null && e.scrollIntoView && n.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && t === null || t === !1) return !0;
  } catch {
    return !1;
  }
  if (i && t === null && !du(n.state.selection))
    return s(), !0;
  const a = cm(o.doc, t) || n.state.selection, l = n.state.selection.eq(a);
  return i && (l || o.setSelection(a), l && o.storedMarks && o.setStoredMarks(o.storedMarks), s()), !0;
}, fm = (t, e) => (n) => t.every((r, o) => e(r, {
  ...n,
  index: o
})), hm = (t, e) => ({ tr: n, commands: r }) => r.insertContentAt({
  from: n.selection.from,
  to: n.selection.to
}, t, e), fu = (t) => {
  const e = t.childNodes;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? t.removeChild(r) : r.nodeType === 1 && fu(r);
  }
  return t;
};
function fi(t) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${t}</body>`, n = new window.DOMParser().parseFromString(e, "text/html").body;
  return fu(n);
}
function hu(t) {
  return typeof (t == null ? void 0 : t.nodesBetween) == "function";
}
function oo(t, e, n) {
  if (hu(t)) return t;
  const r = typeof t == "object" && t !== null;
  n = {
    slice: !0,
    parseOptions: {},
    ...n
  };
  const o = typeof t == "string";
  if (r) try {
    if (Array.isArray(t) && t.length > 0) return me.fromArray(t.map((s) => e.nodeFromJSON(s)));
    const i = e.nodeFromJSON(t);
    return n.errorOnInvalidContent && i.check(), i;
  } catch (i) {
    if (n.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: i });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", t, "Error:", i), oo("", e, n);
  }
  if (o) {
    if (n.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new Uh({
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
      if (n.slice ? Gr.fromSchema(l).parseSlice(fi(t), n.parseOptions) : Gr.fromSchema(l).parse(fi(t), n.parseOptions), n.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const i = Gr.fromSchema(e);
    return n.slice ? i.parseSlice(fi(t), n.parseOptions).content : i.parse(fi(t), n.parseOptions);
  }
  return oo("", e, n);
}
function pu(t) {
  return !("type" in t);
}
function mu(t, e, n) {
  const r = t.steps.length - 1;
  if (r < e) return;
  const o = t.steps[r];
  if (!(o instanceof Yt || o instanceof tn)) return;
  const i = t.mapping.maps[r];
  let s = 0;
  i.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), t.setSelection(Yr.near(t.doc.resolve(s), n));
}
const pm = (t, e, n) => ({ tr: r, dispatch: o, editor: i }) => {
  if (o) {
    n = {
      parseOptions: i.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...n
    };
    let a;
    const l = (x) => {
      i.emit("contentError", {
        editor: i,
        error: x,
        disableCollaboration: () => {
          "collaboration" in i.storage && typeof i.storage.collaboration == "object" && i.storage.collaboration && (i.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...n.parseOptions
    };
    if (!n.errorOnInvalidContent && !i.options.enableContentCheck && i.options.emitContentError) try {
      oo(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (x) {
      l(x);
    }
    try {
      var s;
      a = oo(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = n.errorOnInvalidContent) !== null && s !== void 0 ? s : i.options.enableContentCheck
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
    const m = pu(a) ? a.content : [a];
    if (m.forEach((x) => {
      x.check(), f = f ? x.isText && x.marks.length === 0 : !1, h = h ? x.isBlock : !1;
    }), u === d && h) {
      const { parent: x } = r.doc.resolve(u);
      x.isTextblock && !x.type.spec.code && !x.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((x) => x.text || "").join("") : hu(e) ? g = m.map((x) => {
        var v;
        return (v = x.text) !== null && v !== void 0 ? v : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = me.from(m);
      const x = r.doc.resolve(u), v = x.node(), y = x.parentOffset === 0, w = v.isText || v.isTextblock, k = v.content.size > 0;
      y && w && k && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, m);
    }
    n.updateSelection && mu(r, r.steps.length - 1, -1), n.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), n.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function gu(t) {
  for (let e = 0; e < t.edgeCount; e += 1) {
    const { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
const mm = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { pos: o, attrs: i, content: s, updateSelection: a = !0 } = t;
  let l;
  typeof o == "number" ? l = e.doc.resolve(o) : o ? l = o : l = e.selection.$from;
  const c = gu(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = i ? Object.fromEntries(Object.entries(i).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = oo(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (n && (e.insert(l.pos, f), a && mu(e, e.steps.length - 1, -1)), !0) : !1;
}, gm = () => ({ state: t, dispatch: e }) => Ep(t, e), ym = () => ({ state: t, dispatch: e }) => Tp(t, e), vm = () => ({ state: t, dispatch: e }) => Gc(t, e), bm = () => ({ state: t, dispatch: e }) => eu(t, e), xm = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = Yi(t.doc, t.selection.$from.pos, -1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, wm = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const r = Yi(t.doc, t.selection.$from.pos, 1);
    return r == null ? !1 : (n.join(r, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, km = () => ({ state: t, dispatch: e }) => Np(t, e), Sm = () => ({ state: t, dispatch: e }) => Mp(t, e);
function yu() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Cm(t) {
  const e = t.split(/-(?!$)/);
  let n = e[e.length - 1];
  n === "Space" && (n = " ");
  let r, o, i, s;
  for (let a = 0; a < e.length - 1; a += 1) {
    const l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) s = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) o = !0;
    else if (/^s(hift)?$/i.test(l)) i = !0;
    else if (/^mod$/i.test(l))
      Oi() || yu() ? s = !0 : o = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (n = `Alt-${n}`), o && (n = `Ctrl-${n}`), s && (n = `Meta-${n}`), i && (n = `Shift-${n}`), n;
}
const Nm = (t) => ({ editor: e, view: n, tr: r, dispatch: o }) => {
  const i = Cm(t).split(/-(?!$)/), s = i.find((c) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(c)), a = new KeyboardEvent("keydown", {
    key: s === "Space" ? " " : s,
    altKey: i.includes("Alt"),
    ctrlKey: i.includes("Ctrl"),
    metaKey: i.includes("Meta"),
    shiftKey: i.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), l = e.captureTransaction(() => {
    n.someProp("handleKeyDown", (c) => c(n, a));
  });
  return l == null || l.steps.forEach((c) => {
    const u = c.map(r.mapping);
    u && o && r.maybeStep(u);
  }), !0;
};
function la(t, e, n = {}) {
  const { from: r, to: o, empty: i } = t.selection, s = e ? dn(e, t.schema) : null, a = [];
  t.doc.nodesBetween(r, o, (u, d) => {
    if (u.isText) return;
    const f = Math.max(r, d), h = Math.min(o, d + u.nodeSize);
    a.push({
      node: u,
      from: f,
      to: h
    });
  });
  const l = o - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => zi(u.node.attrs, n, { strict: !1 }));
  return i ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const Mm = (t, e = {}) => ({ state: n, dispatch: r }) => la(n, dn(t, n.schema), e) ? Ap(n, r) : !1, Em = () => ({ state: t, dispatch: e }) => ou(t, e), Tm = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Hp(r)(e, n);
}, Am = () => ({ state: t, dispatch: e }) => nu(t, e);
function vu(t, e) {
  return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null;
}
function nl(t, e) {
  const n = typeof e == "string" ? [e] : e;
  return Object.keys(t).reduce((r, o) => (n.includes(o) || (r[o] = t[o]), r), {});
}
const Rm = (t, e) => ({ tr: n, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = vu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = dn(t, r.schema)), a === "mark" && (s = hr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      i && i === u.type && (l = !0, o && n.setNodeMarkup(d, void 0, nl(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, o && n.addMark(d, d + u.nodeSize, s.create(nl(f.attrs, e))));
      });
    });
  }), l;
}, Im = () => ({ tr: t, dispatch: e }) => (e && t.scrollIntoView(), !0), $m = () => ({ tr: t, dispatch: e }) => {
  if (e) {
    const n = new Ad(t.doc);
    t.setSelection(n);
  }
  return !0;
}, Dm = () => ({ state: t, dispatch: e }) => Qc(t, e), Lm = () => ({ state: t, dispatch: e }) => tu(t, e), Pm = () => ({ state: t, dispatch: e }) => Dp(t, e), zm = () => ({ state: t, dispatch: e }) => zp(t, e), Om = () => ({ state: t, dispatch: e }) => Pp(t, e);
function Fm(t, e, n = {}, r = {}) {
  return oo(t, e, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Bm = (t, { errorOnInvalidContent: e, emitUpdate: n = !0, parseOptions: r = {} } = {}) => ({ editor: o, tr: i, dispatch: s, commands: a }) => {
  const { doc: l } = i;
  if (r.preserveWhitespace !== "full") {
    const c = Fm(t, o.schema, r, { errorOnInvalidContent: e ?? o.options.enableContentCheck });
    if (s) {
      const u = pu(c) ? c.content : [c];
      i.replaceWith(0, l.content.size, u).setMeta("preventUpdate", !n);
    }
    return !0;
  }
  return s && i.setMeta("preventUpdate", !n), a.insertContentAt({
    from: 0,
    to: l.content.size
  }, t, {
    parseOptions: r,
    errorOnInvalidContent: e ?? o.options.enableContentCheck
  });
};
function Km(t, e) {
  const n = hr(e, t.schema), { from: r, to: o, empty: i } = t.selection, s = [];
  i ? (t.storedMarks && s.push(...t.storedMarks), s.push(...t.selection.$head.marks())) : t.doc.nodesBetween(r, o, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === n.name);
  return a ? { ...a.attrs } : {};
}
function Hm(t, e) {
  const n = new kp(t);
  return e.forEach((r) => {
    r.steps.forEach((o) => {
      n.step(o);
    });
  }), n;
}
function _m(t, e) {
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
function ca(t) {
  return (e) => _m(e.$from, t);
}
function $o(t, e, n) {
  return t.config[e] === void 0 && t.parent ? $o(t.parent, e, n) : typeof t.config[e] == "function" ? t.config[e].bind({
    ...n,
    parent: t.parent ? $o(t.parent, e, n) : null
  }) : t.config[e];
}
function jm(t) {
  return typeof t == "function";
}
function Es(t, e = void 0, ...n) {
  return jm(t) ? e ? t.bind(e)(...n) : t(...n) : t;
}
function bu(t) {
  return {
    baseExtensions: t.filter((e) => e.type === "extension"),
    nodeExtensions: t.filter((e) => e.type === "node"),
    markExtensions: t.filter((e) => e.type === "mark")
  };
}
function Wm(t, e, n) {
  const { from: r, to: o } = e, { blockSeparator: i = `

`, textSerializers: s = {} } = n || {};
  let a = "";
  return t.nodesBetween(r, o, (l, c, u, d) => {
    l.isBlock && c > r && (a += i);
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
      a += l == null || (h = l.text) === null || h === void 0 ? void 0 : h.slice(Math.max(r, c) - c, o - c);
    }
  }), a;
}
function qm(t) {
  return Object.fromEntries(Object.entries(t.nodes).filter(([, e]) => e.spec.toText).map(([e, n]) => [e, n.spec.toText]));
}
function Vm(t, e = JSON.stringify) {
  const n = {};
  return t.filter((r) => {
    const o = e(r);
    return Object.prototype.hasOwnProperty.call(n, o) ? !1 : n[o] = !0;
  });
}
function Ym(t) {
  const e = Vm(t);
  return e.length === 1 ? e : e.filter((n, r) => !e.filter((o, i) => i !== r).some((o) => n.oldRange.from >= o.oldRange.from && n.oldRange.to <= o.oldRange.to && n.newRange.from >= o.newRange.from && n.newRange.to <= o.newRange.to));
}
function Um(t) {
  const { mapping: e, steps: n } = t, r = [];
  return e.maps.forEach((o, i) => {
    const s = [];
    if (o.ranges.length)
      o.forEach((a, l) => {
        s.push({
          from: a,
          to: l
        });
      });
    else {
      const { from: a, to: l } = n[i];
      if (a === void 0 || l === void 0) return;
      s.push({
        from: a,
        to: l
      });
    }
    s.forEach(({ from: a, to: l }) => {
      const c = e.slice(i).map(a, -1), u = e.slice(i).map(l), d = e.invert().map(c, -1), f = e.invert().map(u);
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
  }), Ym(r);
}
function wi(t, e, n) {
  return Object.fromEntries(Object.entries(n).filter(([r]) => {
    const o = t.find((i) => i.type === e && i.name === r);
    return o ? o.attribute.keepOnSplit : !1;
  }));
}
function Jm(t, e, n = {}) {
  const { empty: r, ranges: o } = t.selection, i = e ? hr(e, t.schema) : null;
  if (r) return !!(t.storedMarks || t.selection.$from.marks()).filter((u) => i ? i.name === u.type.name : !0).find((u) => zi(u.attrs, n, { strict: !1 }));
  let s = 0;
  const a = [];
  if (o.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    t.doc.nodesBetween(f, h, (m, g) => {
      if (i && m.inlineContent && !m.type.allowsMarkType(i)) return !1;
      if (!m.isText && !m.marks.length) return;
      const x = Math.max(f, g), v = Math.min(h, g + m.nodeSize), y = v - x;
      s += y, a.push(...m.marks.map((w) => ({
        mark: w,
        from: x,
        to: v
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => i ? i.name === u.mark.type.name : !0).filter((u) => zi(u.mark.attrs, n, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => i ? u.mark.type !== i && u.mark.type.excludes(i) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function cs(t, e) {
  const { nodeExtensions: n } = bu(e), r = n.find((i) => i.name === t);
  if (!r) return !1;
  const o = Es($o(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof o != "string" ? !1 : o.split(" ").includes("list");
}
function xu(t, { checkChildren: e = !0, ignoreWhitespace: n = !1 } = {}) {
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
    let o = !0;
    return t.content.forEach((i) => {
      o !== !1 && (xu(i, {
        ignoreWhitespace: n,
        checkChildren: e
      }) || (o = !1));
    }), o;
  }
  return !1;
}
function Gm(t, e, n) {
  const { selection: r } = e;
  let o = null;
  if (du(r) && (o = r.$cursor), o) {
    var i;
    const a = (i = t.storedMarks) !== null && i !== void 0 ? i : o.marks();
    return o.parent.type.allowsMarkType(n) && (!!n.isInSet(a) || !a.some((l) => l.type.excludes(n)));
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
const Xm = (t, e = {}) => ({ tr: n, state: r, dispatch: o }) => {
  const { selection: i } = n, { empty: s, ranges: a } = i, l = hr(t, r.schema);
  if (o)
    if (s) {
      const c = Km(r, l);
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
  return Gm(r, n, l);
}, Qm = (t, e) => ({ tr: n }) => (n.setMeta(t, e), !0), Zm = (t, e = {}) => ({ state: n, dispatch: r, chain: o }) => {
  const i = dn(t, n.schema);
  let s;
  return n.selection.$anchor.sameParent(n.selection.$head) && (s = n.selection.$anchor.parent.attrs), i.isTextblock ? o().command(({ commands: a }) => Qa(i, {
    ...s,
    ...e
  })(n) ? !0 : a.clearNodes()).command(({ state: a }) => Qa(i, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, eg = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, o = xr(t, 0, r.content.size), i = pn.create(r, o);
    e.setSelection(i);
  }
  return !0;
}, tg = (t, e) => ({ tr: n, state: r, dispatch: o }) => {
  const { selection: i } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = i.from, a = i.to), o && n.doc.nodesBetween(s, a, (l, c) => {
    l.isText || n.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: t
    });
  }), !0;
}, ng = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: r } = e, { from: o, to: i } = typeof t == "number" ? {
      from: t,
      to: t
    } : t, s = an.atStart(r).from, a = an.atEnd(r).to, l = xr(o, s, a), c = xr(i, s, a), u = an.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, rg = (t) => ({ state: e, dispatch: n }) => {
  const r = dn(t, e.schema);
  return Wp(r)(e, n);
};
function rl(t, e) {
  const n = t.storedMarks || t.selection.$to.parentOffset && t.selection.$from.marks();
  if (n) {
    const r = n.filter((o) => e == null ? void 0 : e.includes(o.type.name));
    t.tr.ensureMarks(r);
  }
}
const og = ({ keepMarks: t = !0 } = {}) => ({ tr: e, state: n, dispatch: r, editor: o }) => {
  const { selection: i, doc: s } = e, { $from: a, $to: l } = i, c = o.extensionManager.attributes, u = wi(c, a.node().type.name, a.node().attrs);
  if (i instanceof pn && i.node.isBlock)
    return !a.parentOffset || !Qn(s, a.pos) ? !1 : (r && (t && rl(n, o.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : gu(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, m = Qn(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !m && Qn(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (m && (i instanceof an && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), x = e.doc.resolve(g);
      a.node(-1).canReplaceWith(x.index(), x.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    t && rl(n, o.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, ig = (t, e = {}) => ({ tr: n, state: r, dispatch: o, editor: i }) => {
  const s = dn(t, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = i.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (o) {
      var f;
      let v = me.empty;
      const y = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let E = a.depth - y; E >= a.depth - 3; E -= 1) v = me.from(a.node(E).copy(v));
      const w = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, k = {
        ...wi(d, a.node().type.name, a.node().attrs),
        ...e
      }, C = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      v = v.append(me.from(s.createAndFill(null, C) || void 0));
      const N = a.before(a.depth - (y - 1));
      n.replace(N, a.after(-w), new De(v, 4 - y, 0));
      let D = -1;
      n.doc.nodesBetween(N, n.doc.content.size, (E, S) => {
        if (D > -1) return !1;
        E.isTextblock && E.content.size === 0 && (D = S + 1);
      }), D > -1 && n.setSelection(an.near(n.doc.resolve(D))), n.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, m = {
    ...wi(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...wi(d, a.node().type.name, a.node().attrs),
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
  if (o) {
    const { selection: v, storedMarks: y } = r, { splittableMarks: w } = i.extensionManager, k = y || v.$to.parentOffset && v.$from.marks();
    if (n.split(a.pos, 2, x).scrollIntoView(), !k || !o) return !0;
    const C = k.filter((N) => w.includes(N.type.name));
    n.ensureMarks(C);
  }
  return !0;
};
function ol(t) {
  return !t || t === "1" ? null : t;
}
function wu(t, e) {
  return ol(t) === ol(e);
}
const us = (t, e) => {
  const n = ca((i) => i.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
  if (r === void 0) return !0;
  const o = t.doc.nodeAt(r);
  return !(n.node.type === (o == null ? void 0 : o.type) && Lr(t.doc, n.pos)) || !wu(n.node.attrs.type, o == null ? void 0 : o.attrs.type) || t.join(n.pos), !0;
}, ds = (t, e) => {
  const n = ca((i) => i.type === e)(t.selection);
  if (!n) return !0;
  const r = t.doc.resolve(n.start).after(n.depth);
  if (r === void 0) return !0;
  const o = t.doc.nodeAt(r);
  return !(n.node.type === (o == null ? void 0 : o.type) && Lr(t.doc, r)) || !wu(n.node.attrs.type, o == null ? void 0 : o.attrs.type) || t.join(r), !0;
};
function sg(t) {
  const e = t.doc, n = e.firstChild;
  if (!n) return null;
  const r = e.resolve(1), o = e.resolve(n.nodeSize - 1);
  return an.between(r, o);
}
const ag = (t, e, n, r = {}) => ({ editor: o, tr: i, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = o.extensionManager, h = dn(t, s.schema), m = dn(e, s.schema), { selection: g, storedMarks: x } = s, { $from: v, $to: y } = g, w = v.blockRange(y), k = x || g.$to.parentOffset && g.$from.marks();
  if (!w) return !1;
  const C = ca((V) => cs(V.type.name, d))(g), N = g.from === 0 && g.to === s.doc.content.size, D = s.doc.content.content, E = D.length === 1 ? D[0] : null, S = N && E && cs(E.type.name, d) ? {
    node: E,
    pos: 0
  } : null, T = C ?? S, A = !!C && w.depth >= 1 && w.depth - C.depth <= 1, L = !!S;
  if ((A || L) && T) {
    if (T.node.type === h)
      return N && L ? l().command(({ tr: V, dispatch: q }) => {
        const G = sg(V);
        return G ? (V.setSelection(G), q && q(V), !0) : !1;
      }).liftListItem(m).run() : c.liftListItem(m);
    if (cs(T.node.type.name, d) && h.validContent(T.node.content)) return l().command(() => (i.setNodeMarkup(T.pos, h), !0)).command(() => us(i, h)).command(() => ds(i, h)).run();
  }
  return !n || !k || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => us(i, h)).command(() => ds(i, h)).run() : l().command(() => {
    const V = u().wrapInList(h, r), q = k.filter((G) => f.includes(G.type.name));
    return i.ensureMarks(q), V ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => us(i, h)).command(() => ds(i, h)).run();
}, lg = (t, e = {}, n = {}) => ({ state: r, commands: o }) => {
  const { extendEmptyMarkRange: i = !1 } = n, s = hr(t, r.schema);
  return Jm(r, s, e) ? o.unsetMark(s, { extendEmptyMarkRange: i }) : o.setMark(s, e);
}, cg = (t, e, n = {}) => ({ state: r, commands: o }) => {
  const i = dn(t, r.schema), s = dn(e, r.schema), a = la(r, i, n);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? o.setNode(s, l) : o.setNode(i, {
    ...l,
    ...n
  });
}, ug = (t, e = {}) => ({ state: n, commands: r }) => {
  const o = dn(t, n.schema);
  return la(n, o, e) ? r.lift(o) : r.wrapIn(o, e);
}, dg = () => ({ state: t, dispatch: e }) => {
  const n = t.plugins;
  for (let r = 0; r < n.length; r += 1) {
    const o = n[r];
    let i;
    if (o.spec.isInputRules && (i = o.getState(t))) {
      if (e) {
        const s = t.tr, a = i.transform;
        for (let l = a.steps.length - 1; l >= 0; l -= 1) s.step(a.steps[l].invert(a.docs[l]));
        if (i.text) {
          const l = s.doc.resolve(i.from).marks();
          s.replaceWith(i.from, i.to, t.schema.text(i.text, l));
        } else s.delete(i.from, i.to);
      }
      return !0;
    }
  }
  return !1;
}, fg = (t = {}) => ({ tr: e, dispatch: n, editor: r }) => {
  const { ignoreClearable: o = !1 } = t, { selection: i } = e, { empty: s, ranges: a } = i;
  if (s) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (n) {
    const c = Object.values(r.schema.marks).filter((u) => o || !l.includes(u.name));
    a.forEach((u) => {
      for (const d of c) e.removeMark(u.$from.pos, u.$to.pos, d);
    });
  }
  return !0;
}, hg = (t, e = {}) => ({ tr: n, state: r, dispatch: o }) => {
  const { extendEmptyMarkRange: i = !1 } = e, { selection: s } = n, a = hr(t, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!o) return !0;
  if (c && i) {
    var d;
    let { from: f, to: h } = s;
    const m = uu(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), n.removeMark(f, h, a);
  } else u.forEach((f) => {
    n.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return n.removeStoredMark(a), !0;
}, pg = (t) => ({ tr: e, state: n, dispatch: r }) => {
  const { selection: o } = n;
  let i, s;
  return typeof t == "number" ? (i = t, s = t) : t && "from" in t && "to" in t ? (i = t.from, s = t.to) : (i = o.from, s = o.to), r && e.doc.nodesBetween(i, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, mg = (t, e = {}) => ({ tr: n, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = vu(typeof t == "string" ? t : t.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = dn(t, r.schema)), a === "mark" && (s = hr(t, r.schema));
  let l = !1;
  return n.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let f, h, m, g;
    n.selection.empty ? r.doc.nodesBetween(u, d, (x, v) => {
      i && i === x.type && (l = !0, m = Math.max(v, u), g = Math.min(v + x.nodeSize, d), f = v, h = x);
    }) : r.doc.nodesBetween(u, d, (x, v) => {
      v < u && i && i === x.type && (l = !0, m = Math.max(v, u), g = Math.min(v + x.nodeSize, d), f = v, h = x), v >= u && v <= d && (i && i === x.type && (l = !0, o && n.setNodeMarkup(v, void 0, {
        ...x.attrs,
        ...e
      })), s && x.marks.length && x.marks.forEach((y) => {
        if (s === y.type && (l = !0, o)) {
          const w = Math.max(v, u), k = Math.min(v + x.nodeSize, d);
          n.addMark(w, k, s.create({
            ...y.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && o && n.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((x) => {
      s === x.type && o && n.addMark(m, g, s.create({
        ...x.attrs,
        ...e
      }));
    }));
  }), l;
}, gg = new $n("__tiptap_decorations__"), yg = (t) => ({ tr: e, dispatch: n }) => (n && e.setMeta(gg, {
  type: "force",
  name: t
}), !0), vg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const o = dn(t, n.schema);
  return Op(o, e)(n, r);
}, bg = (t, e = {}) => ({ state: n, dispatch: r }) => {
  const o = dn(t, n.schema);
  return Fp(o, e)(n, r);
};
var xg = /* @__PURE__ */ Ih({
  blur: () => Vp,
  clearContent: () => Yp,
  clearNodes: () => Up,
  command: () => Jp,
  createParagraphNear: () => Gp,
  cut: () => Xp,
  deleteCurrentNode: () => Qp,
  deleteNode: () => Zp,
  deleteRange: () => em,
  deleteSelection: () => rm,
  enter: () => om,
  exitCode: () => im,
  extendMarkRange: () => am,
  first: () => lm,
  focus: () => dm,
  forEach: () => fm,
  insertContent: () => hm,
  insertContentAt: () => pm,
  insertDefaultBlock: () => mm,
  joinBackward: () => vm,
  joinDown: () => ym,
  joinForward: () => bm,
  joinItemBackward: () => xm,
  joinItemForward: () => wm,
  joinTextblockBackward: () => km,
  joinTextblockForward: () => Sm,
  joinUp: () => gm,
  keyboardShortcut: () => Nm,
  lift: () => Mm,
  liftEmptyBlock: () => Em,
  liftListItem: () => Tm,
  newlineInCode: () => Am,
  resetAttributes: () => Rm,
  scrollIntoView: () => Im,
  selectAll: () => $m,
  selectNodeBackward: () => Dm,
  selectNodeForward: () => Lm,
  selectParentNode: () => Pm,
  selectTextblockEnd: () => zm,
  selectTextblockStart: () => Om,
  setContent: () => Bm,
  setMark: () => Xm,
  setMeta: () => Qm,
  setNode: () => Zm,
  setNodeSelection: () => eg,
  setTextDirection: () => tg,
  setTextSelection: () => ng,
  sinkListItem: () => rg,
  splitBlock: () => og,
  splitListItem: () => ig,
  toggleList: () => ag,
  toggleMark: () => lg,
  toggleNode: () => cg,
  toggleWrap: () => ug,
  undoInputRule: () => dg,
  unsetAllMarks: () => fg,
  unsetMark: () => hg,
  unsetTextDirection: () => pg,
  updateAttributes: () => mg,
  updateDecorations: () => yg,
  wrapIn: () => vg,
  wrapInList: () => bg
});
typeof process < "u" && process.env.NODE_ENV;
function wg(t) {
  return Object.prototype.toString.call(t).slice(8, -1);
}
function hi(t) {
  return wg(t) !== "Object" ? !1 : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype;
}
function ku(t, e) {
  const n = { ...t };
  return hi(t) && hi(e) && Object.keys(e).forEach((r) => {
    hi(e[r]) && hi(t[r]) ? n[r] = ku(t[r], e[r]) : n[r] = e[r];
  }), n;
}
var Su = class {
  constructor(t = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...t
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Es($o(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Es($o(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(t = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => ku(this.options, t)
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
}, kg = class Cu extends Su {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Cu(n);
  }
  static handleExit({ editor: e, mark: n }) {
    const { tr: r } = e.state, o = e.state.selection.$from;
    if (o.pos === o.end()) {
      const i = o.marks();
      if (!i.find((a) => (a == null ? void 0 : a.type.name) === n.name)) return !1;
      const s = i.find((a) => (a == null ? void 0 : a.type.name) === n.name);
      return s && r.removeStoredMark(s), r.insertText(" ", o.pos), e.view.dispatch(r), !0;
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
}, Nn = class Nu extends Su {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Nu(n);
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
    return [new jn({
      key: new $n("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: t } = this, { state: e, schema: n } = t, { doc: r, selection: o } = e, i = qm(n), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: i
        };
        return [...o.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => Wm(r, {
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
    return { ...xg };
  }
});
Nn.create({
  name: "delete",
  onUpdate({ transaction: t, appendedTransactions: e }) {
    var n, r;
    const o = () => {
      var i, s, a;
      if ((i = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, t)) !== null && i !== void 0 ? i : t.getMeta("y-sync$")) return;
      const l = Hm(t.before, [t, ...e]);
      Um(l).forEach((u) => {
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
    !((n = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && n !== void 0) || n ? setTimeout(o, 0) : o();
  }
});
Nn.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new jn({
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
    return [new jn({
      key: new $n("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Sg = new $n("focusEvents");
Nn.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: t } = this;
    return [new jn({
      key: Sg,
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
    }, o = { ...r }, i = {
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
    return Oi() || yu() ? i : o;
  },
  addProseMirrorPlugins() {
    return [new jn({
      key: new $n("clearDocument"),
      appendTransaction: (t, e, n) => {
        if (t.some((h) => h.getMeta("composition"))) return;
        const r = t.some((h) => h.docChanged) && !e.doc.eq(n.doc), o = t.some((h) => h.getMeta("preventClearDocument"));
        if (!r || o) return;
        const { empty: i, from: s, to: a } = e.selection, l = Yr.atStart(e.doc).from, c = Yr.atEnd(e.doc).to;
        if (i || !(s === l && a === c) || !xu(n.doc)) return;
        const u = n.tr, d = au({
          state: n,
          transaction: u
        }), { commands: f } = new qp({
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
    return [new jn({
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
    return [new jn({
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
    const { nodeExtensions: t } = bu(this.extensions);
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
    return [new jn({
      key: new $n("textDirection"),
      props: { attributes: () => {
        const t = this.options.direction;
        return t ? { dir: t } : {};
      } }
    })];
  }
});
const Cg = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Ng = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Mg = /^(https?:\/\/|mailto:)/i;
function Eg(t) {
  if (!t) return "";
  const e = [];
  for (const n of t.split(";")) {
    const r = n.indexOf(":");
    if (r < 0) continue;
    const o = n.slice(0, r).trim().toLowerCase(), i = n.slice(r + 1).trim();
    Ng.has(o) && i && e.push(`${o}: ${i}`);
  }
  return e.join("; ");
}
function Ts(t) {
  if (t.nodeType === Node.TEXT_NODE) return t;
  if (t.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = t, n = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Ts(l));
    return a;
  };
  if (!Cg.has(n)) return r();
  if (n === "a") {
    const a = e.getAttribute("href") || "";
    if (!Mg.test(a)) return r();
  }
  const o = document.createElement(n), i = e.getAttribute("style"), s = Eg(i || "");
  if (s && o.setAttribute("style", s), n === "span") {
    const a = e.getAttribute("data-text-style");
    a && o.setAttribute("data-text-style", a);
  }
  if (n === "a") {
    o.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && o.setAttribute("target", a), l && o.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) o.appendChild(Ts(a));
  return o;
}
function Mu(t) {
  return t.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Tg(t) {
  const e = Mu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  n.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(n.content.childNodes)) r.appendChild(Ts(s));
  const o = document.createElement("div");
  return o.appendChild(r), o.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function $b(t) {
  const e = Mu(t);
  if (!e || !e.includes("<")) return e;
  const n = document.createElement("template");
  return n.innerHTML = e, (n.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Db(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Ag(t) {
  return t.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function il(t) {
  return t.replace(/\{\{([^{}]+)\}\}/g, (e, n) => `<span data-type="token" data-field="${n}">{{${n}}}</span>`);
}
const Rg = { text: "#52525b" }, Ig = ({ node: t, selected: e, extension: n, editor: r, view: o, getPos: i }) => {
  var f;
  const s = t.attrs.field ?? "", a = n.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? Rg, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ p(
    Md,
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
        const m = typeof i == "function" ? i() : null;
        if (m == null) return;
        const g = h.currentTarget.getBoundingClientRect();
        if (o.state.selection instanceof pn && o.state.selection.from === m) {
          const C = r.commands.activateTokenPart;
          if (C != null && C(m)) {
            (w = a.onTokenClick) == null || w.call(a, s, g, m);
            return;
          }
        }
        const v = o.state.doc.resolve(m), y = v.nodeAfter;
        y && pn.isSelectable(y) && o.dispatch(o.state.tr.setSelection(new pn(v))), (k = a.onTokenClick) == null || k.call(a, s, g, m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, $g = Bd.extend({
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
    return Nd(Ig);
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
    return ["span", Cd({ "data-type": "token" }, e), `{{${t.attrs.field ?? ""}}}`];
  },
  renderText({ node: t }) {
    return `{{${t.attrs.field ?? ""}}}`;
  }
});
function Bt(t) {
  var e;
  return !!t && ((e = t.type) == null ? void 0 : e.name) === "token";
}
function Do(t) {
  var e;
  return Bt(t) ? String(((e = t.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function Dg(t, e) {
  const n = t.resolve(e);
  if (!Bt(n.nodeAfter)) return null;
  const r = n.parent;
  let o = n.parentOffset, i = 0;
  for (; i < r.childCount && o !== 0; ) {
    const a = r.child(i);
    if (o < a.nodeSize) return null;
    o -= a.nodeSize, i++;
  }
  if (o !== 0) return null;
  const s = r.maybeChild(i);
  return Bt(s) ? { parent: r, index: i, node: s } : null;
}
function Ir(t, e, n) {
  return Bt(t) && Bt(e) && n(Do(t), Do(e));
}
function Gn(t, e, n) {
  const r = Dg(t, e);
  if (!r) return null;
  const { parent: o, index: i } = r;
  let s = i, a = i;
  for (; s > 0; ) {
    const h = o.maybeChild(s - 1), m = o.maybeChild(s);
    if (!Ir(h, m, n)) break;
    s--;
  }
  for (; a + 1 < o.childCount; ) {
    const h = o.maybeChild(a), m = o.maybeChild(a + 1);
    if (!Ir(h, m, n)) break;
    a++;
  }
  let l = e;
  for (let h = i - 1; h >= s; h--) l -= o.child(h).nodeSize;
  let c = e + o.child(i).nodeSize;
  for (let h = i + 1; h <= a; h++) c += o.child(h).nodeSize;
  const u = [], d = [];
  let f = l;
  for (let h = s; h <= a; h++)
    u.push(f), d.push(Do(o.child(h))), f += o.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function qr(t, e, n) {
  const r = t.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : Ir(r.nodeBefore, r.nodeAfter, n);
}
function Vr(t, e, n) {
  const r = t.resolve(e), o = r.nodeBefore, i = r.nodeAfter;
  return Ir(o, i, n) ? Gn(t, e - o.nodeSize, n) : Bt(i) ? Gn(t, e, n) : Bt(o) ? Gn(t, e - o.nodeSize, n) : null;
}
function As(t, e, n) {
  const r = t.resolve(e), o = r.nodeAfter, i = r.nodeBefore;
  return !Bt(o) || !Ir(i, o, n) ? null : Do(i);
}
function Lg(t, e) {
  const n = /* @__PURE__ */ new Map();
  return t.descendants((r, o, i, s) => {
    if (r.type.name !== "token") return;
    const a = i == null ? void 0 : i.maybeChild(s - 1), l = i == null ? void 0 : i.maybeChild(s + 1);
    return n.set(o, {
      linkedPrev: Ir(a, r, e),
      linkedNext: Ir(r, l, e)
    }), !1;
  }), n;
}
function Pg(t, e, n, r) {
  if (e == null || !n || !r || n.left === 0 && n.right === 0 && r.left === 0 && r.right === 0) return t.start;
  const o = Math.min(n.left, r.left), i = Math.max(n.right, r.right);
  return e < (o + i) / 2 ? t.start : t.end;
}
function zg(t, e, n, r, o) {
  var l, c, u, d;
  if (e.kind === "node") {
    const f = t.nodeAt(e.pos);
    if (!Bt(f)) return null;
    const h = Gn(t, e.pos, o);
    if (!h || h.positions.length <= 1) return null;
    const m = h.positions.indexOf(e.pos);
    return m < 0 ? null : r ? n === "ArrowLeft" ? { kind: "text", anchor: e.pos + f.nodeSize, head: h.start } : { kind: "text", anchor: e.pos, head: h.end } : n === "ArrowLeft" ? m > 0 ? { kind: "node", pos: h.positions[m - 1] } : { kind: "text", anchor: h.start, head: h.start } : m < h.positions.length - 1 ? { kind: "node", pos: h.positions[m + 1] } : { kind: "text", anchor: h.end, head: h.end };
  }
  const { anchor: i, head: s } = e;
  if (!r) {
    if (!e.empty) return null;
    const f = e.from;
    let h = null;
    if (n === "ArrowLeft")
      if (qr(t, f, o))
        h = ((l = Vr(t, f, o)) == null ? void 0 : l.start) ?? null;
      else {
        const m = t.resolve(f).nodeBefore;
        if (Bt(m)) {
          const g = Gn(t, f - m.nodeSize, o);
          g && g.positions.length > 1 && g.end === f && (h = g.start);
        }
      }
    else if (qr(t, f, o))
      h = ((c = Vr(t, f, o)) == null ? void 0 : c.end) ?? null;
    else {
      const m = t.resolve(f).nodeAfter;
      if (Bt(m)) {
        const g = Gn(t, f, o);
        g && g.positions.length > 1 && g.start === f && (h = g.end);
      }
    }
    return h == null ? null : { kind: "text", anchor: h, head: h };
  }
  let a = null;
  if (n === "ArrowLeft")
    if (qr(t, s, o))
      a = ((u = Vr(t, s, o)) == null ? void 0 : u.start) ?? null;
    else {
      const f = t.resolve(s).nodeBefore;
      if (Bt(f)) {
        const h = Gn(t, s - f.nodeSize, o);
        h && h.positions.length > 1 && h.end === s && (a = h.start);
      }
    }
  else if (qr(t, s, o))
    a = ((d = Vr(t, s, o)) == null ? void 0 : d.end) ?? null;
  else {
    const f = t.resolve(s).nodeAfter;
    if (Bt(f)) {
      const h = Gn(t, s, o);
      h && h.positions.length > 1 && h.start === s && (a = h.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: i, head: a };
}
function sl(t, e, n) {
  if (e.kind === "node") {
    const a = t.nodeAt(e.pos);
    return Bt(a) && As(t, e.pos, n) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: o } = e;
  if (r >= o) return null;
  const i = t.nodeAt(r);
  if (!Bt(i)) return null;
  if (r + i.nodeSize === o)
    return As(t, r, n) != null ? r : null;
  const s = Gn(t, r, n);
  return s && s.start === r && s.end === o && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Og(t, e, n = !0) {
  if (!n || !e) return [];
  const r = /* @__PURE__ */ new Map(), o = (i, s) => r.set(`${i}:${s}`, { from: i, to: s });
  return t.descendants((i, s) => {
    var c;
    if (((c = i.type) == null ? void 0 : c.name) !== "token") return;
    const a = s + i.nodeSize;
    let l = !1;
    if (e.kind === "node" ? l = e.pos === s : e.empty ? l = e.from === s || e.from === a : l = e.from === s || e.to === s || e.from === a || e.to === a || e.from <= s && e.to >= a, l) {
      const u = t.resolve(s).nodeBefore;
      u != null && u.isText && String(u.text ?? "").endsWith(" ") && o(s - 1, s);
      const d = t.resolve(a).nodeAfter;
      d != null && d.isText && String(d.text ?? "").startsWith(" ") && o(a, a + 1);
    }
    return !1;
  }), [...r.values()];
}
const or = new $n("tokenCompounds"), fs = { activePos: null, savedSelection: null, savedDoc: null };
function al() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function Rs(t) {
  var n, r;
  const e = t;
  return !e || e.nodeType !== 1 ? null : (n = e.classList) != null && n.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function pi(t) {
  return t instanceof pn && Bt(t.node) ? { kind: "node", pos: t.from } : t instanceof an ? {
    kind: "text",
    anchor: t.anchor,
    head: t.head,
    from: t.from,
    to: t.to,
    empty: t.empty
  } : null;
}
function ll(t, e, n) {
  const r = t.nodeAt(e);
  if (!Bt(r)) return null;
  const o = As(t, e, n);
  return o == null ? null : { key: Do(r), parentKey: o };
}
function Fg(t, e) {
  const n = Lg(t.state.doc, e);
  for (const [r, o] of n) {
    const i = Rs(t.nodeDOM(r));
    i && (o.linkedPrev ? i.dataset.linkedPrev = "true" : delete i.dataset.linkedPrev, o.linkedNext ? i.dataset.linkedNext = "true" : delete i.dataset.linkedNext);
  }
}
const Bg = Nn.create({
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
    const t = this.editor, e = this.options, n = (o, i) => {
      var s;
      return ((s = e.related) == null ? void 0 : s.call(e, o, i)) ?? !1;
    }, r = (o, i, s) => {
      var l;
      const a = Rs(t.view.nodeDOM(o));
      (l = e.onActivate) == null || l.call(e, {
        pos: o,
        key: i,
        parentKey: s,
        anchor: a,
        rect: (a == null ? void 0 : a.getBoundingClientRect()) ?? null
      });
    };
    return {
      activateTokenPart: (o) => ({ state: i, tr: s, dispatch: a }) => {
        let l = o ?? null;
        if (l == null) {
          const u = pi(i.selection);
          l = u ? sl(i.doc, u, n) : null;
        }
        if (l == null) return !1;
        const c = ll(i.doc, l, n);
        return c ? (a && (s.setMeta(or, {
          type: "activate",
          pos: l,
          selection: i.selection,
          doc: i.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: o, tr: i, dispatch: s }) => {
        var l;
        const a = or.getState(o);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === o.doc && a.savedSelection)
            i.setSelection(a.savedSelection);
          else {
            const c = o.doc.nodeAt(a.activePos);
            Bt(c) && pn.isSelectable(c) && i.setSelection(pn.create(o.doc, a.activePos));
          }
          i.setMeta(or, { type: "cancel" }), s(i), t.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (o, i) => ({ state: s, tr: a, dispatch: l }) => {
        var f, h;
        const c = ((f = or.getState(s)) == null ? void 0 : f.activePos) ?? null;
        let u = i ?? c;
        if (u == null && s.selection instanceof pn && Bt(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Bt(d)) return !1;
        if (String(((h = d.attrs) == null ? void 0 : h.field) ?? "") !== o) {
          a.setNodeMarkup(u, void 0, { ...d.attrs, field: o });
          const m = a.doc.resolve(u);
          Bt(m.nodeAfter) && pn.isSelectable(m.nodeAfter) && a.setSelection(pn.create(a.doc, u));
        }
        return a.setMeta(or, { type: "clear" }), l && l(a), !0;
      }
    };
  },
  addProseMirrorPlugins() {
    const t = this.options, e = (c, u) => {
      var d;
      return ((d = t.related) == null ? void 0 : d.call(t, c, u)) ?? !1;
    };
    let n = null, r = null;
    const o = (c) => {
      const u = c, d = c.target;
      !n || typeof u.clientX != "number" || !(d instanceof Node) || !n.dom.contains(d) || (r = { x: u.clientX, at: al() });
    }, i = () => r && al() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const f = s(c.nodeDOM(u.positions[0])), h = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return Pg(u, d, f, h);
    }, l = (c, u) => {
      var h;
      const d = ll(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(or, {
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
      new jn({
        key: or,
        state: {
          init: () => fs,
          apply(c, u) {
            const d = c.getMeta(or);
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
            const d = pi(c.selection), f = Og(c.doc, d, u);
            return f.length === 0 ? null : yo.create(
              c.doc,
              f.map((h) => Dl.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || cn(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = pi(c.state.selection);
              if (!d) return !1;
              const f = zg(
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
                if (!Bt(m) || !pn.isSelectable(m)) return !1;
                h.setSelection(pn.create(c.state.doc, f.pos));
              } else
                h.setSelection(an.create(c.state.doc, f.anchor, f.head));
              return c.dispatch(h), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = pi(c.state.selection);
              if (!d) return !1;
              const f = sl(c.state.doc, d, e);
              return f == null ? !1 : l(c, f);
            }
            return !1;
          },
          handleDOMEvents: {
            pointerdown(c, u) {
              return o(u), !1;
            },
            mousedown(c, u) {
              if (o(u), !c.editable) return !1;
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
                c.state.tr.setSelection(an.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, d) {
          if (!n || n.composing || !n.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const f = d.selection;
          if (!(f instanceof an) || !f.empty || !qr(d.doc, f.from, e)) return null;
          const h = Vr(d.doc, f.from, e);
          if (!h) return null;
          const m = a(n, h, i());
          return m === f.from ? null : d.tr.setSelection(an.create(d.doc, m, m));
        },
        view(c) {
          n = c;
          let u = !1, d = null;
          const f = () => {
            u || c.isDestroyed || Fg(c, e);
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
}), Kg = 240, Hg = 280, _g = ({ props: t, onApi: e }) => {
  const n = Wi();
  jo(typeof document < "u" ? document : null);
  const r = M(e);
  r.current = e, ce(() => {
    r.current(n);
  }, [n]);
  const o = M(null);
  ce(() => {
    var s;
    n.pointerDriven || Zn((s = o.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [n.highlightedIndex, n.pointerDriven]), ce(() => {
    t.items.length > 0 && n.highlightedIndex === -1 && n.setHighlighted(0, "keyboard");
  }, [t.items.length, n.highlightedIndex, n]);
  const i = Wo();
  return /* @__PURE__ */ p(qo.Provider, { value: n, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Hg, maxHeight: Kg },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: o, children: t.items.map((s) => /* @__PURE__ */ p(
        jg,
        {
          item: s,
          d: i,
          command: () => t.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, jg = ({ item: t, d: e, command: n }) => {
  const { highlighted: r, pointerMove: o } = uc({
    label: () => t.label,
    activate: n
  }), i = Ct(), s = { padding: `${ne(8, 12, i)}px ${ne(12, 16, i)}px`, fontSize: ne(12, 14, i) };
  return /* @__PURE__ */ R(
    "div",
    {
      role: "option",
      "aria-selected": r,
      style: s,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${r ? "ui-item-highlighted" : ""}`,
      onPointerMove: o,
      onClick: n,
      children: [
        /* @__PURE__ */ p("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ p("span", { className: "block w-2 h-2 rounded-full", style: { background: t.color.text } }) }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: t.label }),
        t.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: t.color.text }, children: t.group })
      ]
    }
  );
}, cl = () => {
  let t = null;
  const e = (r) => {
    t && (t.props = r, t.holder.style.display = r.items.length > 0 ? "" : "none", t.root.render(
      /* @__PURE__ */ p(_g, { props: r, onApi: (o) => {
        t.api = o;
      } })
    ));
  }, n = () => {
    var r;
    t != null && t.props && ((r = t.unmount) == null || r.call(t), t.unmount = t.props.mount(t.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: o, y: i, placement: s, strategy: a }) => {
        var u, d;
        if (!t) return;
        const l = (d = (u = t.props) == null ? void 0 : u.clientRect) == null ? void 0 : d.call(u), c = l && !s.endsWith("-end") ? l.width : 0;
        t.holder.style.position = a, t.holder.style.left = `${o + c}px`, t.holder.style.top = `${i}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const o = document.createElement("div");
      o.style.zIndex = "10002";
      const i = Kd(o);
      t = { holder: o, root: i, unmount: null, props: r, api: null }, n(), e(r);
    },
    onUpdate(r) {
      t && (e(r), n());
    },
    onKeyDown({ event: r }) {
      if (!(t != null && t.props) || !t.api) return !1;
      const { items: o, command: i } = t.props;
      if (o.length === 0) return !1;
      const s = t.api, a = r.key;
      if (a === "ArrowDown" || a === "ArrowUp") {
        r.preventDefault();
        const l = s.highlightedIndex, c = a === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((l + c + o.length) % o.length, "keyboard"), !0;
      }
      if (a === "Enter" || a === "Tab") {
        if (a === "Enter" && cn(r)) return !1;
        r.preventDefault();
        const l = s.highlightedIndex, c = l >= 0 ? l : 0, u = s.items[c];
        return u ? u.activate() : o[c] && i({ field: o[c].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      t && ((r = t.unmount) == null || r.call(t), t.root.unmount(), t.holder.remove(), t = null);
    }
  };
}, Wg = kg.create({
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
}), ki = new $n("retainedSelectionHighlight"), qg = Nn.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new jn({
        key: ki,
        state: {
          init: () => ({ held: !1, decorations: yo.empty }),
          apply(t, e) {
            const n = t.getMeta(ki), r = n ? n.held : e.held;
            if (!r) return { held: !1, decorations: yo.empty };
            const { from: o, to: i, empty: s } = t.selection;
            return {
              held: r,
              decorations: s ? yo.empty : yo.create(t.doc, [Dl.inline(o, i, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(t) {
            var e;
            return (e = ki.getState(t)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Lb = {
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
function Vg(t) {
  const e = t.state.selection.$from, n = e.nodeBefore;
  if (!(n != null && n.isText)) return null;
  const r = n.text || "", o = r.lastIndexOf(".");
  if (o < 0) return null;
  const i = e.pos - r.length + o, s = Eu(t, i);
  return s == null ? null : { chipKey: s, dotPos: i };
}
const Yg = Tt.forwardRef(({
  value: t,
  onChange: e,
  placeholder: n,
  disabled: r,
  className: o,
  label: i,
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
  const y = nn(), w = (y == null ? void 0 : y.mode) ?? "dark", k = (y == null ? void 0 : y.accent) ?? "zinc", C = M(l);
  C.current = l;
  const N = M(c);
  N.current = c;
  const D = M(u);
  D.current = u;
  const E = M(d);
  E.current = d;
  const S = M(f);
  S.current = f;
  const T = M(h);
  T.current = h;
  const A = M(m);
  A.current = m;
  const L = M(g);
  L.current = g;
  const V = M(x);
  V.current = x;
  const q = M(null), G = M(null), J = M(e);
  J.current = e;
  const Q = M(r);
  Q.current = r;
  const K = M(a);
  K.current = a;
  const re = M(null), ue = (he) => {
    var be;
    const Te = he.getAttributes("textStyle"), Re = he.getAttributes("reportTextStyle"), { from: F, to: U, empty: W } = he.state.selection;
    let ye = !1, ve = !1, ze = !1;
    if (!W) {
      const ae = /* @__PURE__ */ new Set(), Ie = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
      he.state.doc.nodesBetween(F, U, (te) => {
        if (!te.isText) return;
        const fe = te.marks.find((ie) => ie.type.name === "textStyle");
        ae.add((fe == null ? void 0 : fe.attrs.fontFamily) || ""), Ie.add((fe == null ? void 0 : fe.attrs.fontSize) || "");
        const le = te.marks.find((ie) => ie.type.name === "reportTextStyle");
        _.add((le == null ? void 0 : le.attrs.styleId) || "");
      }), ye = ae.size > 1, ve = Ie.size > 1, ze = _.size > 1;
    }
    const we = {
      bold: he.isActive("bold"),
      italic: he.isActive("italic"),
      underline: he.isActive("underline"),
      strike: he.isActive("strike"),
      link: he.isActive("link"),
      color: Te.color || "",
      fontFamily: Te.fontFamily || "",
      fontSize: Te.fontSize || "",
      textStyle: Re.styleId || "",
      hasSelection: !W,
      fontFamilyMixed: ye,
      fontSizeMixed: ve,
      textStyleMixed: ze
    }, O = re.current;
    O && O.bold === we.bold && O.italic === we.italic && O.underline === we.underline && O.strike === we.strike && O.link === we.link && O.color === we.color && O.fontFamily === we.fontFamily && O.fontSize === we.fontSize && O.textStyle === we.textStyle && O.hasSelection === we.hasSelection && O.fontFamilyMixed === we.fontFamilyMixed && O.fontSizeMixed === we.fontSizeMixed && O.textStyleMixed === we.textStyleMixed || (re.current = we, (be = K.current) == null || be.call(K, we));
  }, xe = (he) => {
    var W;
    const Te = he.state.selection;
    let Re = null;
    Te instanceof pn && Te.node.type.name === "token" ? (Re = { key: Te.node.attrs.field ?? "", pos: Te.from }, q.current = Te.from) : q.current != null && (q.current = he.state.tr.mapping.map(q.current));
    const F = G.current, U = F && Re && F.key === Re.key && F.pos === Re.pos;
    !F && !Re || U || (G.current = Re, (W = S.current) == null || W.call(S, Re));
  }, I = (he) => {
    const Te = Tg(Ag(he));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(Te) ? "" : Te;
  }, Pe = Tt.useMemo(() => {
    const he = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: U }) => {
        var W;
        return ((W = N.current) == null ? void 0 : W.call(N, U)) ?? [];
      },
      command: ({ editor: U, range: W, props: ye }) => {
        U.chain().focus().insertContentAt(W, { type: "token", attrs: { field: ye.field } }).run();
      },
      render: cl
    }, Te = $g.configure({
      resolve: C.current ?? null,
      suggestion: he,
      onTokenClick: (U, W, ye) => {
        var ve;
        q.current = ye, (ve = E.current) == null || ve.call(E, U, W, ye);
      }
    }), Re = Nn.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Fd({
            pluginKey: new $n("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: U, range: W }) => Eu(U, W.from) != null,
            items: ({ editor: U, query: W }) => {
              var ve;
              const ye = Vg(U);
              return ye ? ((ve = D.current) == null ? void 0 : ve.call(D, ye.chipKey, W)) ?? [] : [];
            },
            command: ({ editor: U, range: W, props: ye }) => {
              U.chain().focus().insertContentAt(W, { type: "token", attrs: { field: ye.field } }).run();
            },
            render: cl
          })
        ];
      }
    }), F = Bg.configure({
      related: (U, W) => {
        var ye;
        return ((ye = T.current) == null ? void 0 : ye.call(T, U, W)) ?? !1;
      },
      onActivate: (U) => {
        var W;
        return (W = A.current) == null ? void 0 : W.call(A, U);
      },
      onCancel: () => {
        var U;
        return (U = L.current) == null ? void 0 : U.call(L);
      },
      spaceMarkers: () => V.current === !0
    });
    return [Te, Re, F];
  }, []), Ke = Tt.useMemo(() => {
    if (!(!i && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": i ?? "" }
      };
  }, [i, s]), Ne = Tt.useMemo(
    () => Ke ? { attributes: Ke } : void 0,
    [Ke]
  ), de = Ed({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Ne ? { editorProps: Ne } : {},
    extensions: [
      Rd,
      Id.configure({ placeholder: n }),
      $d,
      Dd,
      Ld,
      Wg,
      qg,
      Pd,
      Od,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      zd.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Pe
    ],
    content: il(t || ""),
    editable: !r,
    onUpdate: ({ editor: he }) => {
      J.current(I(he.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: he }) => {
      ue(he), xe(he);
    }
  });
  return ce(() => {
    if (!de || de.isFocused) return;
    I(de.getHTML()) !== t && (re.current = null, de.commands.setContent(il(t || ""), { emitUpdate: !1 }), ue(de));
  }, [t, de]), ce(() => {
    de && de.setEditable(!r);
  }, [r, de]), ce(() => {
    de && (re.current = null, ue(de), xe(de));
  }, [de]), Ps(v, () => ({
    exec: (he, Te, Re) => {
      if (!de || Q.current) return;
      const F = de.chain(), U = (Re == null ? void 0 : Re.focus) === !1 ? F : F.focus();
      switch (he) {
        case "bold":
          U.toggleBold().run();
          break;
        case "italic":
          U.toggleItalic().run();
          break;
        case "underline":
          U.toggleUnderline().run();
          break;
        case "strikeThrough":
          U.toggleStrike().run();
          break;
        case "foreColor":
          Te && U.setColor(Te).run();
          break;
        case "unsetColor":
          U.unsetColor().run();
          break;
        case "fontFamily":
          Te && U.setFontFamily(Te).run();
          break;
        case "unsetFontFamily":
          U.unsetFontFamily().run();
          break;
        case "fontSize":
          Te && U.setFontSize(Te).run();
          break;
        case "unsetFontSize":
          U.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          Te && U.setMark("reportTextStyle", { styleId: Te }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          U.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          U.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          Te && U.extendMarkRange("link").setLink({ href: Te }).run();
          break;
        case "unlink":
          U.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (he) => de == null ? void 0 : de.commands.focus(he),
    insertToken: (he) => {
      !de || Q.current || de.chain().focus().insertContent({ type: "token", attrs: { field: he } }).run();
    },
    replaceToken: (he) => {
      if (!de || Q.current) return;
      const Te = q.current;
      Te != null && de.commands.command(({ tr: Re }) => {
        const F = Re.doc.nodeAt(Te);
        if (!F || F.type.name !== "token") return !1;
        Re.setNodeMarkup(Te, void 0, { field: he });
        const U = Re.doc.resolve(Te);
        return U.nodeAfter && U.nodeAfter.type.name === "token" && Re.setSelection(new pn(U)), !0;
      });
    },
    holdSelectionHighlight: (he) => {
      !de || de.isDestroyed || de.view.dispatch(de.state.tr.setMeta(ki, { held: he }));
    },
    activateTokenPart: (he) => !de || de.isDestroyed || Q.current ? !1 : de.commands.activateTokenPart(he),
    cancelTokenActivation: () => {
      !de || de.isDestroyed || Q.current || de.commands.cancelTokenActivation();
    },
    replaceTokenPart: (he, Te) => !de || de.isDestroyed || Q.current ? !1 : de.commands.replaceTokenPart(he, Te)
  }), [de]), /* @__PURE__ */ p("div", { "data-mode": w, "data-accent": k, className: "contents", children: /* @__PURE__ */ p(Td, { editor: de, className: `richtext-editor ${o || ""}` }) });
});
Yg.displayName = "RichTextEditor";
const Ug = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Jg = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], ul = ({ className: t = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${t} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Gg = ({ value: t, disabled: e, onChange: n, mixed: r }) => {
  const [o, i] = se(!1), s = nn();
  s == null || s.mode;
  const a = _o(s);
  return /* @__PURE__ */ p(
    Vo,
    {
      open: o,
      onOpenChange: i,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ R("button", { type: "button", disabled: e, className: `${Th} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: t || "Helvetica" }, children: t || "Helvetica" }),
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: Ug.map((l) => /* @__PURE__ */ p(jr, { onClick: () => {
        n(l), i(!1);
      }, icon: !r && l === t ? /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, Xg = ({ editorRef: t, disabled: e, active: n }) => {
  const [r, o] = se(!1), i = qi(), s = nn(), a = (s == null ? void 0 : s.mode) ?? "dark", l = _o(s), [c, u] = se(""), d = () => {
    var h;
    const f = c.trim();
    f && ((h = t.current) == null || h.exec("link", f), o(!1));
  };
  return /* @__PURE__ */ p(
    Vo,
    {
      open: r,
      onOpenChange: o,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        Wt,
        {
          theme: a,
          active: n,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...i.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(ud, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ R("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ p(
          "input",
          {
            value: c,
            onChange: (f) => u(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), cn(f)) return;
                d();
              }
            },
            style: i.input,
            className: Mh + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ R("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(Wt, { theme: a, onClick: d, style: i.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            Wt,
            {
              theme: a,
              onClick: () => {
                var f;
                (f = t.current) == null || f.exec("unlink"), o(!1);
              },
              style: i.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, Pb = ({ editorRef: t, disabled: e, active: n, lockedFormatting: r, trailing: o, font: i, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = se(!1), d = (w, k) => {
    var C;
    return (C = t.current) == null ? void 0 : C.exec(w, k);
  }, f = qi(), h = nn(), m = (h == null ? void 0 : h.mode) ?? "dark", g = _o(h), x = (w) => !!(r != null && r[w]), v = "flex items-center gap-1 shrink-0", y = l ? /* @__PURE__ */ p("div", { className: yc }) : null;
  return /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ R("div", { className: v, children: [
      /* @__PURE__ */ p(vr, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Bold", active: ((n == null ? void 0 : n.bold) ?? !1) || x("bold"), disabled: e || x("bold"), onMouseDown: (w) => w.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(vr, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Italic", active: ((n == null ? void 0 : n.italic) ?? !1) || x("italic"), disabled: e || x("italic"), onMouseDown: (w) => w.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(vr, { content: "Underline", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Underline", active: (n == null ? void 0 : n.underline) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(ad, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(vr, { content: "Strikethrough", children: /* @__PURE__ */ p(Wt, { theme: m, "aria-label": "Strikethrough", active: (n == null ? void 0 : n.strike) ?? !1, disabled: e, onMouseDown: (w) => w.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(ld, { className: "w-3 h-3" }) }) })
    ] }),
    y,
    /* @__PURE__ */ p("div", { className: v, children: /* @__PURE__ */ p(Xg, { editorRef: t, disabled: e, active: (n == null ? void 0 : n.link) ?? !1 }) }),
    y,
    /* @__PURE__ */ p("div", { className: v, children: /* @__PURE__ */ p(
      Vo,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ R(Wt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          n != null && n.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: n.color } }) : /* @__PURE__ */ p(ul, {}),
          /* @__PURE__ */ p(Pn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ R("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              onClick: () => {
                d("unsetColor"), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${n != null && n.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ p(ul, { className: "w-3.5 h-3.5" })
            }
          ),
          Jg.map((w) => /* @__PURE__ */ p(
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
    (i || s || a) && /* @__PURE__ */ R(At, { children: [
      y,
      /* @__PURE__ */ R("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        i && /* @__PURE__ */ p(Gg, { value: i.value || "Helvetica", mixed: i.mixed, disabled: e, onChange: i.onChange }),
        /* @__PURE__ */ R("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ p(vr, { content: "Clear formatting", children: /* @__PURE__ */ p(
            Wt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (w) => w.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(cd, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    o && /* @__PURE__ */ R(At, { children: [
      y,
      /* @__PURE__ */ p("div", { className: v, children: o })
    ] })
  ] });
};
function ua(t, e, n) {
  return Math.max(e, Math.min(n, t));
}
function Qg(t, e, n, r, o) {
  return ua(t + e * o, n, r);
}
const Zg = 2;
function ey(t, e, n, r, o) {
  return ua(t + Math.trunc(e / Zg) * o, n, r);
}
const ty = 3;
function zb({
  value: t,
  min: e,
  max: n,
  fallback: r,
  onCommit: o,
  step: i = 1,
  readOnly: s,
  disabled: a,
  ariaLabel: l,
  className: c,
  title: u,
  placeholder: d,
  theme: f
}) {
  const [h, m] = se(null), [g, x] = se(!1), v = M(!1), y = M(null), w = M(null), k = M(null), C = Ct(), N = hc(), D = c === void 0;
  ce(() => () => {
    var K;
    return (K = y.current) == null ? void 0 : K.call(y);
  }, []), at(() => {
    const K = k.current, re = w.current;
    !D && K && re && (re.style.color = getComputedStyle(K).color);
  }, [D, c]), ce(() => {
    v.current || m(null);
  }, [t]);
  const E = t ?? r, S = h !== null ? h : t != null ? String(t) : d ? "" : String(r), T = (K) => ua(K, e, n), A = (K) => {
    const re = Qg(E, K, e, n, i);
    re !== E && (v.current && m(String(re)), o(re));
  }, L = (K) => {
    if (a || s || K.pointerType !== "mouse" || K.button !== 0) return;
    const re = K.currentTarget, ue = K.clientY, xe = E;
    let I = xe, Pe = !1;
    const Ke = (de) => {
      const he = ue - de.clientY;
      if (!Pe) {
        if (Math.abs(he) < ty) return;
        Pe = !0, re.blur(), re.style.userSelect = "none";
      }
      const Te = ey(xe, he, e, n, i);
      Te !== I && (I = Te, o(Te));
    }, Ne = () => {
      y.current = null, window.removeEventListener("pointermove", Ke), window.removeEventListener("pointerup", Ne), window.removeEventListener("pointercancel", Ne), re.style.userSelect = "", Pe && re.blur();
    };
    y.current = Ne, window.addEventListener("pointermove", Ke), window.addEventListener("pointerup", Ne), window.addEventListener("pointercancel", Ne);
  }, V = (K) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": K === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (K === 1 ? E >= n : E <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (re) => re.preventDefault(),
    onClick: () => A(K)
  }), q = D ? ne(22, 30, C) : ne(16, 22, C), G = D ? ne(14, 18, C) : ne(11, 15, C), J = Math.max(0, Math.ceil((24 - (q - 2)) / 2)), Q = Math.round(ne(11, 5, C));
  return /* @__PURE__ */ R(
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
            value: S,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...D ? { ...N, minHeight: ne(28, 36, C) } : {},
              paddingRight: q + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              v.current = !0, x(!0);
            },
            onChange: (K) => {
              const re = K.target.value;
              m(re);
              const ue = parseInt(re, 10);
              re !== "" && !Number.isNaN(ue) && o(T(ue));
            },
            onBlur: () => {
              if (v.current = !1, x(!1), h === null) return;
              const K = parseInt(h, 10);
              Number.isNaN(K) || o(T(K)), m(null);
            },
            onKeyDown: (K) => {
              if (K.key === "Enter") {
                if (cn(K)) return;
                K.target.blur();
              }
              K.key === "Escape" && (m(null), K.target.blur()), !s && !a && (K.key === "ArrowUp" || K.key === "ArrowDown") && (K.preventDefault(), A(K.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: L
          }
        ),
        /* @__PURE__ */ R(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: q,
              "--ui-number-step-hit-x": `${J}px`,
              "--ui-number-step-overhang": `${Q}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...V(1), className: "ui-number-step", children: /* @__PURE__ */ p(dd, { style: { width: G, height: G } }) }),
              /* @__PURE__ */ p("button", { ...V(-1), className: "ui-number-step", children: /* @__PURE__ */ p(Pn, { style: { width: G, height: G } }) })
            ]
          }
        )
      ]
    }
  );
}
function Ob({ title: t, icon: e, count: n, tone: r = "default", collapsed: o, onToggle: i, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = Ct(), f = cr({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = ne(14, 16, d), m = { width: h, height: h }, g = ne(10, 12, d);
  return /* @__PURE__ */ R("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ R(
        "button",
        {
          type: "button",
          onClick: i,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            o ? /* @__PURE__ */ p(Si, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(Pn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
            e && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ p("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: t }),
            n && /* @__PURE__ */ p("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: n })
          ]
        }
      ),
      s && /* @__PURE__ */ p("div", { className: "shrink-0", children: s })
    ] }),
    !o && u && /* @__PURE__ */ p("div", { className: a || "ui-card-band border-t p-1.5 space-y-1", children: u })
  ] });
}
function ny({
  label: t,
  disabled: e = !1,
  title: n = "Drag to reorder",
  className: r = "",
  style: o,
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ p(
    "button",
    {
      ...s,
      ref: i,
      type: "button",
      disabled: e,
      "aria-label": `Drag ${t} to reorder`,
      "aria-keyshortcuts": e ? void 0 : "ArrowUp ArrowDown",
      title: n,
      "data-drag-grip": "",
      style: { touchAction: "none", ...o },
      className: `flex shrink-0 mx-auto p-1 rounded text-[color:var(--ui-text-faint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${e ? "cursor-not-allowed opacity-40" : "cursor-grab active:cursor-grabbing hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]"} ${r}`,
      children: /* @__PURE__ */ p(fd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Tu = 4;
function ry(t, e, n = Tu) {
  return Math.hypot(t, e) >= n;
}
function dl(t, e, n) {
  const r = t.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let o = null, i = 1 / 0;
  for (const s of t) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const a = s.top + s.height / 2, l = Math.abs(a - n);
    l < i && (i = l, o = s.key);
  }
  return o;
}
function oy(t, e, n, r, o) {
  const i = /* @__PURE__ */ new Map(), s = t.find((u) => u.key === e);
  if (!s || !s.draggable) return i;
  i.set(e, { translateY: r, kind: "active" });
  const a = t.filter((u) => u.draggable && u.zone === s.zone).map((u) => u.key), l = a.indexOf(e), c = a.indexOf(n);
  if (l < 0 || c < 0 || l === c) return i;
  if (l < c)
    for (let u = l + 1; u <= c; u++) i.set(a[u], { translateY: -o, kind: "shifted" });
  else
    for (let u = c; u < l; u++) i.set(a[u], { translateY: o, kind: "shifted" });
  return i;
}
function iy({
  rows: t,
  rowElement: e,
  onReorder: n
}) {
  const r = M(t);
  r.current = t;
  const o = M(e);
  o.current = e;
  const i = M(n);
  i.current = n;
  const s = M(null), [a, l] = se(null), c = ee((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  ce(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = ee((f) => ({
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
        const k = w.clientX - y.startX, C = w.clientY - y.startY;
        if (!y.activated) {
          if (!ry(k, C, Tu)) return;
          const T = y.rows.map((L) => {
            var G;
            if (!(L.draggable !== !1)) return { key: L.key, zone: L.zone, draggable: !1, top: 0, height: 0 };
            const q = (G = o.current(L.key)) == null ? void 0 : G.getBoundingClientRect();
            return {
              key: L.key,
              zone: L.zone,
              draggable: !0,
              top: (q == null ? void 0 : q.top) ?? 0,
              height: (q == null ? void 0 : q.height) ?? 0
            };
          }), A = T.find((L) => L.key === y.key);
          if (!A || A.height <= 0) {
            c(y);
            return;
          }
          y.activated = !0, y.geometry = T, y.doc = x, y.prevUserSelect = x.body.style.userSelect, x.body.style.userSelect = "none";
        }
        w.preventDefault();
        const N = y.geometry, D = N.find((T) => T.key === y.key), E = D.top + D.height / 2 + (w.clientY - y.startY), S = dl(N, y.key, E) ?? y.key;
        l({ key: y.key, overKey: S, deltaY: w.clientY - y.startY, geometry: N });
      }, y.onUp = (w) => {
        if (s.current !== y || w.pointerId !== y.pointerId) return;
        if (!y.activated) {
          c(y);
          return;
        }
        w.preventDefault();
        const k = y.geometry, C = k.find((E) => E.key === y.key), N = C ? dl(k, y.key, C.top + C.height / 2 + (w.clientY - y.startY)) ?? y.key : y.key, D = y.key;
        c(y), N !== D && i.current(D, N);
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
  }), [c]), d = ee((f) => {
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
    const g = oy(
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
const sy = "a[href], area[href], button, input, select, textarea, [tabindex]";
function fl(t) {
  const e = t.ownerDocument.defaultView;
  if (!e || !(t instanceof e.HTMLElement) || t.matches(":disabled") || t.getAttribute("aria-disabled") === "true" || t.closest("[inert]") || t.hidden) return !1;
  const n = t.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = e.getComputedStyle(t);
  return r.display === "none" || r.visibility === "hidden" ? !1 : t.getClientRects().length > 0;
}
function Au(t) {
  if (!t) return !0;
  const e = t.ownerDocument, n = e.activeElement;
  return !n || n === e.body || n === e.documentElement ? !0 : t.contains(n);
}
function Ru(t, e) {
  if (e && fl(e)) {
    e.focus();
    return;
  }
  const n = t == null ? void 0 : t.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(sy))
      if (fl(r)) {
        r.focus();
        return;
      }
  }
}
function da({
  expanded: t,
  collapsedWidth: e,
  expandedWidth: n,
  trigger: r,
  field: o,
  rootRef: i,
  shrink: s = !1,
  stretch: a = !1,
  className: l = "",
  style: c,
  ...u
}) {
  const d = M(null), f = M(null), [h, m] = se(null), g = (N) => {
    d.current = N, typeof i == "function" ? i(N) : i && (i.current = N);
  };
  at(() => {
    if (t) return;
    const N = d.current;
    if (!N || (f.current = N.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const D = new ResizeObserver(() => {
      f.current = N.getBoundingClientRect().width;
    });
    return D.observe(N), () => D.disconnect();
  }, [t]), at(() => {
    if (!t || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const N = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(N);
  }, [t, e]);
  const [x, v] = se(!1), [y, w] = se(null), k = M(!1);
  at(() => {
    if (t) {
      k.current = !0, v(!1), w(null);
      return;
    }
    if (!k.current || e !== "auto") return;
    k.current = !1, v(!0);
    let N = 0, D = 0;
    return (() => {
      var A;
      const S = (A = d.current) == null ? void 0 : A.firstElementChild, T = (S == null ? void 0 : S.getBoundingClientRect().width) ?? 0;
      T > 0 ? (N = requestAnimationFrame(() => w(T)), D = window.setTimeout(() => {
        v(!1), w(null);
      }, ln + 30)) : v(!1);
    })(), () => {
      cancelAnimationFrame(N), window.clearTimeout(D);
    };
  }, [t, e]);
  const C = t ? h ?? n : x ? y ?? n : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ R(
    "div",
    {
      ...u,
      ref: g,
      className: `relative ${a ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${l}`,
      style: {
        ...c,
        width: a ? "100%" : C,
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
            children: o
          }
        )
      ]
    }
  );
}
function ay({
  value: t,
  onChange: e,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: o = "Filter…",
  collapsedWidth: i = 88,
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
  cancelOnEscape: C = !1,
  cancelOnOutside: N = !1,
  className: D = "",
  "aria-label": E
}) {
  const [S, T] = se(h), A = M(S);
  A.current = S;
  const L = M(null), V = M(null), q = M(null), G = Ko(), J = Ct(), Q = ne(9, 13, J), K = ee((F) => {
    A.current !== F && (A.current = F, T(F), m == null || m(F));
  }, [m]), re = ee((F = !1) => {
    var U;
    K(!1), (U = V.current) == null || U.blur(), F && requestAnimationFrame(() => {
      var W;
      return (W = q.current) == null ? void 0 : W.focus();
    });
  }, [K]), ue = ee(() => {
    const F = V.current;
    if (!F) return;
    F.focus({ preventScroll: !0 });
    const U = F.value.length;
    F.setSelectionRange(U, U);
  }, []), xe = ee(() => {
    A.current || Sd(() => K(!0)), ue();
  }, [K, ue]);
  ce(() => {
    h && !A.current && K(!0);
  }, [h, K]), at(() => {
    h && S && ue();
  }, [h, S, ue]), ce(() => {
    var W;
    if (!S) return;
    const F = ((W = L.current) == null ? void 0 : W.ownerDocument) ?? document, U = (ye) => {
      var ze;
      const ve = ye.target;
      ve && ((ze = L.current) != null && ze.contains(ve) || (N && (k == null || k()), re()));
    };
    return F.addEventListener("pointerdown", U, !0), () => F.removeEventListener("pointerdown", U, !0);
  }, [S, re, N, k]);
  const I = ee((F) => {
    var W;
    if (!S) return;
    const U = F.relatedTarget;
    U && ((W = L.current) != null && W.contains(U)) || (N && (k == null || k()), re());
  }, [S, re, N, k]), Pe = ee((F) => {
    if (F.key === "Enter") {
      if (F.preventDefault(), cn(F)) return;
      w == null || w(t), re(!0);
      return;
    }
    F.key === "Escape" && (F.preventDefault(), F.stopPropagation(), C ? k == null || k() : e(""), re(!0));
  }, [e, re, C, k, w, t]), Ke = r === void 0 ? /* @__PURE__ */ p(No, { className: "w-3.5 h-3.5" }) : r, Ne = v === void 0 ? Ke : v, Te = 8 + (((x == null ? void 0 : x.length) || 0) + (y && t ? 1 : 0)) * (G.box + 2), Re = (F) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: G.icon, height: G.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: F
    }
  );
  return /* @__PURE__ */ p(
    da,
    {
      expanded: S,
      collapsedWidth: i,
      expandedWidth: s,
      rootRef: L,
      shrink: !0,
      stretch: g,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": S ? "true" : "false",
      className: D,
      onBlur: I,
      trigger: /* @__PURE__ */ p(
        Wt,
        {
          ref: q,
          type: "button",
          variant: a,
          size: "minimal",
          theme: d,
          icon: Ke,
          collapse: l,
          iconWithLabel: c,
          revealOnHover: u,
          active: f,
          keepLabelOnActive: !0,
          onClick: xe,
          className: `${l ? "w-auto" : "w-full"} ${g ? "justify-center" : "justify-start"} ${S ? "pointer-events-none" : ""}`,
          tabIndex: S ? -1 : 0,
          "aria-expanded": S,
          "aria-label": E || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ R(At, { children: [
        Ne && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: Q, width: G.icon, height: G.icon },
            children: Re(Ne)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: V,
            value: t,
            onChange: (F) => e(F.target.value),
            onKeyDown: Pe,
            placeholder: o,
            "aria-label": E || o,
            tabIndex: S ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: Ne ? Q + G.icon + 6 : 10, paddingRight: Te },
            className: `${Xn("sm")} w-full`
          }
        ),
        /* @__PURE__ */ R("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          x == null ? void 0 : x.map((F) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": F.label,
              title: F.label,
              tabIndex: S ? 0 : -1,
              onMouseDown: (U) => U.preventDefault(),
              onClick: () => {
                F.onClick(t, { close: () => re(!0) }), F.keepOpen || re(!0);
              },
              style: { width: G.box, height: G.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": F.key,
              children: Re(F.icon)
            },
            F.key
          )),
          y && t && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: S ? 0 : -1,
              onClick: () => {
                var F;
                e(""), (F = V.current) == null || F.focus({ preventScroll: !0 });
              },
              style: { width: G.box, height: G.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p($r, { size: G.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Fb({
  triggerLabel: t,
  triggerIcon: e = /* @__PURE__ */ p(Ki, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: o,
  onCancel: i,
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
    o == null || o(v), s && l("");
  }, g = () => {
    i == null || i(), a && l("");
  }, x = [
    ...r,
    ...o ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...i ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p($r, { className: "w-3.5 h-3.5" }),
      onClick: g
    }] : []
  ];
  return /* @__PURE__ */ p(
    ay,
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
      onSubmit: o ? m : void 0,
      onCancel: i ? g : void 0,
      cancelOnEscape: !!i,
      cancelOnOutside: !!i
    }
  );
}
function ly(t) {
  return !(t.disabled || t.tone === "create" || t.checkable === !1);
}
function cy(t, e) {
  if (e)
    try {
      const n = e(t);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function uy(t, e, n = !1) {
  const r = e.trim();
  return r ? t ? t.endsWith(", ") ? `${t}${r}` : t.endsWith(",") ? `${t} ${r}` : `${t}${n ? ", " : ""}${r}` : r : t;
}
function dy(t) {
  return t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function fy(t, e, n) {
  if (n.length === 0) return { matched: !1 };
  const r = t.label.toLowerCase(), o = (t.detail || "").toLowerCase(), i = ((e == null ? void 0 : e.label) || "").toLowerCase(), s = t.fields || [], a = [
    r,
    o,
    i,
    t.keywords || "",
    ...s.map((l) => l.value.toLowerCase())
  ].join(`
`);
  if (!n.every((l) => a.includes(l))) return { matched: !1 };
  if (n.every((l) => r.includes(l) || i.includes(l))) return { matched: !0 };
  for (const l of n) {
    const c = s.find((u) => u.value.toLowerCase().includes(l));
    if (c) {
      const u = c.value.trim();
      return { matched: !0, detail: `${c.label}: ${u.length > 48 ? `${u.slice(0, 47)}…` : u}` };
    }
    if (o.includes(l)) return { matched: !0, detail: t.detail };
  }
  return { matched: !0 };
}
function Iu(t, e, n) {
  const r = dy(n), o = r.length > 0, i = new Map(e.map((c) => [c.key, c])), s = [];
  for (const c of t) {
    const { matched: u, detail: d } = fy(c, c.group ? i.get(c.group) : void 0, r);
    u && s.push({ item: c, detail: d });
  }
  const a = new Set(s.map((c) => c.item.group).filter(Boolean)), l = o ? e.filter((c) => a.has(c.key) || c.label.toLowerCase().includes(n.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: l, hasQuery: o };
}
function hy(t) {
  var u;
  const { hits: e, visibleGroups: n, hasQuery: r } = Iu(t.items, t.groups, t.query), o = [];
  t.query.trim();
  const i = t.items.filter((d) => d.pinned), s = t.items.filter((d) => !d.pinned), a = e.filter((d) => d.item.pinned), l = e.filter((d) => !d.item.pinned);
  if (!r) {
    for (const d of i) o.push({ kind: "item", hit: { item: d } });
    if (t.browseAll) {
      for (const d of s) o.push({ kind: "item", hit: { item: d } });
      return o;
    }
    if (t.browseGroups !== !1)
      for (const d of n) {
        o.push({ kind: "group", group: d });
        const f = ((u = t.expandedGroups) == null ? void 0 : u.has(d.key)) ?? !1;
        if (t.includeGroupItems)
          for (const h of s)
            h.group === d.key && o.push({ kind: "item", hit: { item: h }, hidden: !f });
        else if (f)
          for (const h of s)
            h.group === d.key && o.push({ kind: "item", hit: { item: h } });
      }
    return o;
  }
  for (const d of a) o.push({ kind: "item", hit: d });
  const c = /* @__PURE__ */ new Set();
  for (const d of n) {
    o.push({ kind: "group", group: d }), c.add(d.key);
    for (const f of l)
      f.item.group === d.key && o.push({ kind: "item", hit: f });
  }
  for (const d of l)
    (!d.item.group || !c.has(d.item.group)) && o.push({ kind: "item", hit: d });
  return o.length === 0 && (o.push({ kind: "empty" }), (t.emptyActionLabels || []).forEach((d, f) => {
    o.push({ kind: "action", label: d, actionIndex: f });
  })), o;
}
const py = Tt.forwardRef(function({ itemId: e, label: n, box: r, iconSize: o, tabIndex: i, style: s, buttonRef: a, onActivate: l, onEscape: c, onTab: u }, d) {
  const f = _i(() => {
  }, !1), h = ee((m) => {
    a == null || a(m), typeof d == "function" ? d(m) : d && (d.current = m);
  }, [a, d]);
  return /* @__PURE__ */ p(
    "button",
    {
      ref: h,
      type: "button",
      tabIndex: i,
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
      children: /* @__PURE__ */ p(hd, { size: o, "aria-hidden": "true" })
    }
  );
});
function $u({
  items: t,
  groups: e = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: o,
  leadingIcon: i,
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
  autoFocus: C = !0,
  collapsedWidth: N = 128,
  expandedWidth: D = 288,
  panelWidth: E,
  panelMinWidth: S,
  keepAllRows: T = !1,
  maxMenuHeight: A = 420,
  theme: L = "light",
  morph: V = !0,
  emptyTitle: q,
  emptyHint: G,
  renderEmpty: J,
  emptyActions: Q,
  leadingActions: K,
  hideLeadingOnEmpty: re = !1,
  footerActions: ue,
  fieldActions: xe,
  multiple: I,
  open: Pe,
  onOpenChange: Ke,
  hideTrigger: Ne = !1,
  anchorRef: de,
  portalTarget: he,
  renderTrigger: Te,
  renderItem: Re,
  editRecord: F,
  onEditPendingChange: U,
  onEditExitTab: W,
  highlightOnOpen: ye = !0,
  ref: ve
}) {
  const ze = c !== void 0, we = Mr(), [O, be] = se(""), ae = ze ? c : O, Ie = ee((b) => {
    ze || be(b), u == null || u(b);
  }, [ze, u]), _ = Pe !== void 0, [te, fe] = se(!1), le = _ ? Pe : te, ie = ee((b) => {
    _ || fe(b), Ke == null || Ke(b);
  }, [_, Ke]), [ke, ot] = se(n === "inline"), ht = je(() => e.map((b) => b.key).join("\0"), [e]), We = je(() => new Set(ht ? ht.split("\0") : []), [ht]), [H, pe] = se(() => v ? We : /* @__PURE__ */ new Set()), [_e, Fe] = se(!1), [He, Jt] = se(0), wt = M(0), rn = M(!1), Lt = M(null), Pt = M(null), nt = ee((b, $ = "keyboard") => {
    const X = $ === "pointer";
    wt.current === b && rn.current === X || (wt.current = b, rn.current = X, Jt(b));
  }, []), Kt = ee((b, $) => {
    ji($.nativeEvent) && nt(b, "pointer");
  }, [nt]), Ze = M(null), Ot = M(null), kn = M(null), pt = M(null), Gt = M(null), Xt = M(0), j = Fo();
  jo(j);
  const Y = Dr(), Me = Wo(), et = Js(), dt = jf(), Nt = sc(), Ye = Ko(), qe = Ct(), mt = rt ? Math.max(32, ne(32, 44, qe)) : 20, zt = rt ? Math.max(16, ne(16, 20, qe)) : 14, qt = 8 + (((xe == null ? void 0 : xe.length) || 0) + (ae ? 1 : 0)) * (Ye.box + 2), [gt, Qt] = se({ top: 0, left: 0, maxH: 288, ready: !1 }), [On, Dn] = se(0), Wn = Ne && E == null;
  Bs({
    anchorRef: de ?? Ze,
    panelRef: pt,
    open: le && (!Wn || On > 0),
    maxHeight: A,
    anchorRectRef: Gt,
    onPosition: (b) => Qt({ top: b.top, left: b.left, maxH: b.maxH, ready: b.ready })
  }), at(() => {
    const b = (de == null ? void 0 : de.current) ?? Ze.current;
    !le || !b || Dn(b.getBoundingClientRect().width);
  }, [le, ke, de]);
  const [gn, z] = se(!1);
  ce(() => {
    le && z(!0);
  }, [le]);
  const Se = Ho({
    visible: le,
    morph: V,
    anchor: () => {
      const b = (de == null ? void 0 : de.current) ?? Ze.current;
      if (!b || !b.isConnected) return null;
      const $ = b.getBoundingClientRect();
      return { left: $.left, top: $.top, width: $.width, height: $.height };
    },
    ref: pt,
    cloneOnUnmount: !0,
    onClosed: () => z(!1)
  });
  ce(() => {
    var $;
    if (!gn) return;
    const b = ($ = pt.current) == null ? void 0 : $.querySelector("[data-search-scroller]");
    if (b)
      return _s(b);
  }, [gn]);
  const Ae = (Q || []).map(
    (b) => typeof b.label == "function" ? b.label(ae) : b.label
  ), Ce = je(
    () => hy({
      items: t,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: T ? "" : ae,
      browseGroups: g || v || x,
      browseAll: w,
      expandedGroups: H,
      emptyActionLabels: Ae
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, e, ae, T, g, v, x, w, H, Ae.join("\0")]
  ), Ue = je(
    () => (K || []).map((b, $) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(ae) : b.label,
      actionIndex: $,
      source: "leading"
    })),
    [K, ae]
  ), lt = je(
    () => (ue || []).map((b, $) => ({
      kind: "action",
      label: typeof b.label == "function" ? b.label(ae) : b.label,
      actionIndex: $,
      source: "footer"
    })),
    [ue, ae]
  ), ft = Ce.some((b) => b.kind === "empty"), Ge = Ue.length > 0 && !(re && ft), Xe = Ge ? Ue.length : 0, Rt = je(
    () => [...Ge ? Ue : [], ...Ce, ...lt],
    [Ge, Ue, Ce, lt]
  ), B = !!f || x && !ae.trim(), $e = je(
    () => Rt.map((b, $) => ({ row: b, index: $ })).filter((b) => !(b.row.kind === "empty" || b.row.kind === "item" && b.row.hidden || b.row.kind === "group" && !B)),
    [Rt, B]
  ), Be = (x || v) && !ae.trim(), it = le && He >= 0 && $e.some((b) => b.index === He) ? `${we}-opt-${He}` : void 0, Qe = !!I, tt = je(
    () => t.filter((b) => b.checkable !== !1).map((b) => b.id),
    [t]
  ), Ht = je(() => ae.trim() ? Iu(t, e, ae).hits.filter((b) => b.item.checkable !== !1).map((b) => b.item.id) : tt, [t, e, ae, tt]), vt = je(() => new Set(Ht), [Ht]), en = je(() => {
    const b = new Set((I == null ? void 0 : I.disabledIds) ?? []);
    for (const $ of t) $.disabled && b.add($.id);
    return Array.from(b);
  }, [t, I == null ? void 0 : I.disabledIds]), Ve = Ql({
    mode: (I == null ? void 0 : I.mode) ?? "draft",
    selectedIds: (I == null ? void 0 : I.selectedIds) ?? ec,
    itemIds: tt,
    visibleIds: Ht,
    max: I == null ? void 0 : I.max,
    disabledIds: en,
    indicator: I == null ? void 0 : I.indicator,
    onCommit: I == null ? void 0 : I.onCommit,
    onDraftChange: I == null ? void 0 : I.onDraftChange,
    onToggle: I == null ? void 0 : I.onToggle
  }), er = M(Ve.reset);
  er.current = Ve.reset;
  const uo = typeof (I == null ? void 0 : I.commitLabel) == "function" ? I.commitLabel(Ve.count) : (I == null ? void 0 : I.commitLabel) ?? `Select ${Ve.count}`, [on, Go] = se(null), un = M(null), fo = M(!0), Mn = M(U);
  Mn.current = U, ce(() => (fo.current = !0, () => {
    var b;
    fo.current = !1, un.current && (un.current = null, (b = Mn.current) == null || b.call(Mn, !1));
  }), []);
  const ho = M(/* @__PURE__ */ new Map()), Xo = M(null), [po, hn] = se({}), [Fn, Qo] = se(null), Pr = je(
    () => new Set((I == null ? void 0 : I.disabledIds) ?? []),
    [I == null ? void 0 : I.disabledIds]
  ), qn = ee((b) => !!b.disabled || Qe && Pr.has(b.id), [Qe, Pr]), yn = ee((b) => {
    if (!b || b.kind !== "item" || b.hidden) return null;
    const $ = b.hit.item;
    if (!ly($) || qn($)) return null;
    const X = cy($, F);
    return X ? { item: $, action: X } : null;
  }, [F, qn]), tr = je(() => {
    if (!F || on) return [];
    const b = [];
    return Ce.forEach(($, X) => {
      const oe = yn($);
      oe && b.push({ item: oe.item, rowIndex: Xe + X, action: oe.action });
    }), b;
  }, [F, on, Ce, Xe, yn]), mo = je(
    () => rt ? tr : tr.filter((b) => b.rowIndex === He),
    [tr, He]
  ), nr = ee(() => {
    const b = pt.current;
    if (!b) return;
    const $ = b.getBoundingClientRect(), X = b.querySelector("[data-search-scroller]"), oe = (X == null ? void 0 : X.getBoundingClientRect()) ?? $;
    let ge = oe.top;
    for (const xt of b.querySelectorAll("[data-sticky-header]"))
      for (const Et of Array.from(xt.children)) {
        const jt = Et.getBoundingClientRect();
        jt.height > 0 && jt.top <= oe.top + 1 && jt.bottom > ge && jt.bottom < oe.bottom && (ge = Math.min(jt.bottom, oe.bottom));
      }
    const Le = {
      top: Math.round(Math.max(0, ge - $.top)),
      right: Math.round(Math.max(0, $.right - oe.right)),
      bottom: Math.round(Math.max(0, $.bottom - oe.bottom)),
      left: Math.round(Math.max(0, oe.left - $.left))
    };
    Qo((xt) => JSON.stringify(xt) === JSON.stringify(Le) ? xt : Le);
    const bt = new Set(mo.map((xt) => xt.item.id)), ut = {};
    for (const xt of tr) {
      if (!bt.has(xt.item.id)) continue;
      const Et = b.querySelector(`[data-search-row="${xt.rowIndex}"]`);
      if (!Et) continue;
      const jt = Et.querySelector("[data-search-edit-slot]"), Vt = Et.getBoundingClientRect(), Un = jt ? jt.getBoundingClientRect() : null, En = Un ?? {
        top: Vt.top + (Vt.height - mt) / 2,
        bottom: Vt.top + (Vt.height + mt) / 2,
        left: Vt.right - mt - 4,
        width: mt,
        height: mt
      };
      En.bottom <= ge || En.top >= oe.bottom || (ut[xt.item.id] = {
        top: Math.round(En.top - $.top),
        left: Math.round(En.left - $.left),
        width: Math.round(Un ? En.width : mt),
        height: Math.round(Un ? En.height : mt)
      });
    }
    hn((xt) => JSON.stringify(xt) === JSON.stringify(ut) ? xt : ut);
  }, [tr, mo, mt]);
  at(() => {
    !le || on || !F || nr();
  }, [le, on, F, nr, Ce, H, He, ae, gt.ready, gt.left, gt.top, t, Ve.count]), ce(() => {
    var ge, Le;
    if (!le || on || !F) return;
    const b = (ge = pt.current) == null ? void 0 : ge.querySelector("[data-search-scroller]");
    if (!b) return;
    let $ = 0;
    const X = () => {
      $ || ($ = requestAnimationFrame(() => {
        $ = 0, nr();
      }));
    };
    b.addEventListener("scroll", X, { passive: !0 }), window.addEventListener("resize", X);
    let oe = null;
    if (typeof ResizeObserver < "u") {
      oe = new ResizeObserver(X), oe.observe(b);
      for (const bt of ((Le = pt.current) == null ? void 0 : Le.querySelectorAll("[data-search-group-items]")) ?? [])
        oe.observe(bt);
    }
    return () => {
      b.removeEventListener("scroll", X), window.removeEventListener("resize", X), oe == null || oe.disconnect(), $ && cancelAnimationFrame($);
    };
  }, [le, on, F, nr, H]);
  const pr = ee(() => {
    const b = (de == null ? void 0 : de.current) ?? Ze.current;
    if (!b) return null;
    const $ = [];
    Ot.current && $.push(Ot.current), $.push(...Array.from(b.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const X of $) {
      if (!X.isConnected || X.getAttribute("tabindex") === "-1" || X.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const oe = X.ownerDocument.defaultView;
      if (oe) {
        const ge = oe.getComputedStyle(X);
        if (ge.display === "none" || ge.visibility === "hidden") continue;
      }
      return X;
    }
    return null;
  }, [de]), Vn = ee(() => {
    var b;
    (b = pr()) == null || b.focus({ preventScroll: !0 });
  }, [pr]), P = ee((b) => {
    var bt;
    if (un.current) return;
    const $ = Ce.find((ut) => ut.kind === "item" && !ut.hidden && ut.hit.item.id === b), X = yn($);
    if (!X) return;
    const { item: oe, action: ge } = X;
    un.current = b, Go(b), (bt = Mn.current) == null || bt.call(Mn, !0);
    let Le;
    try {
      Le = Promise.resolve(ge.open());
    } catch {
      Le = Promise.resolve("unavailable");
    }
    Le.catch(() => "unavailable").then(() => {
      var Vt, Un, En;
      if (!fo.current) return;
      un.current = null, Go(null), (Vt = Mn.current) == null || Vt.call(Mn, !1);
      const ut = ((Un = (de == null ? void 0 : de.current) ?? Ze.current) == null ? void 0 : Un.ownerDocument) ?? document, xt = ut.activeElement, Et = xt instanceof Element ? xt : null;
      (!Et || Et === ut.body || Et === ut.documentElement || !!((En = Et.closest) != null && En.call(Et, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Vn();
    });
  }, [Ce, yn, Vn, de]), Z = ee((b) => {
    const $ = ho.current.get(b);
    return !$ || !$.isConnected ? !1 : ($.focus({ preventScroll: !0 }), !0);
  }, []), Ee = ee(() => {
    Vn();
  }, [Vn]), Je = ee((b) => {
    if (W) {
      W(b);
      return;
    }
    const $ = pr();
    if ($) {
      const X = Mo($), oe = b ? X.prev[0] : X.next[0];
      oe ? oe.focus() : $.blur();
    }
  }, [W, pr]), Oe = ee((b = !0) => {
    var $;
    un.current || (ie(!1), n === "expandable" && (($ = Ot.current) == null || $.blur(), ot(!1), b && requestAnimationFrame(() => {
      Au(Ze.current) && Ru(Ze.current, kn.current);
    })), _ || Ie(""), nt(0), pe(v ? We : /* @__PURE__ */ new Set()), h == null || h());
  }, [n, h, Ie, v, We, _, ie]);
  ce(() => {
    if (ae.trim() || !v) {
      pe((b) => b.size ? /* @__PURE__ */ new Set() : b);
      return;
    }
    pe((b) => b.size === We.size && [...We].every(($) => b.has($)) ? b : We);
  }, [ae, v, We]);
  const st = M(!1), Mt = M(!1);
  at(() => {
    if (!le) {
      st.current = !1, Mt.current = !1, Fe(!1), v || pe((ge) => ge.size ? /* @__PURE__ */ new Set() : ge);
      return;
    }
    if (st.current || !x || ae.trim()) return;
    const b = k ? [k] : [...(I == null ? void 0 : I.selectedIds) ?? []], $ = new Set(b), X = $.size ? e.filter((ge) => t.some((Le) => Le.group === ge.key && $.has(Le.id))).map((ge) => ge.key) : [];
    if (X.length === 0) {
      st.current = !0;
      return;
    }
    const oe = y === "single" ? X.slice(0, 1) : X;
    if (!oe.every((ge) => H.has(ge))) {
      Mt.current = !0, Fe(!0), pe(new Set(oe));
      return;
    }
    if (ye && k) {
      const ge = Rt.findIndex((Le) => Le.kind === "item" && Le.hit.item.id === k);
      ge >= 0 && nt(ge);
    }
    st.current = !0;
  }, [le, x, ae, e, t, k, I == null ? void 0 : I.selectedIds, y, H, Rt, ye, nt, v]);
  const ct = ee((b) => {
    pe(($) => {
      const X = new Set($);
      return X.has(b) ? X.delete(b) : (y === "single" && X.clear(), X.add(b)), X;
    });
  }, [y]), _t = ee(() => {
    var $;
    if (le) {
      ($ = Ot.current) == null || $.focus();
      return;
    }
    if (er.current(), n === "expandable" && !ke) {
      const X = Ze.current;
      if (X) {
        const oe = X.style.transition, ge = X.style.width;
        X.style.transition = "none", X.style.width = `${D}px`;
        const Le = X.getBoundingClientRect();
        Gt.current = { left: Le.left, top: Le.top, width: Le.width, height: Le.height }, X.style.width = ge, X.offsetWidth, X.style.transition = oe, window.clearTimeout(Xt.current), Xt.current = window.setTimeout(() => {
          Gt.current = null;
        }, ln + 80);
      }
    }
    ot(!0), ie(!0);
    const b = k ? Ce.findIndex((X) => X.kind === "item" && X.hit.item.id === k) : -1;
    nt(b >= 0 ? Xe + b : ye ? Xe : -1);
  }, [le, n, ke, D, Xe, Ce, k, ye]);
  ce(() => () => {
    window.clearTimeout(Xt.current), Gt.current = null;
  }, []), ce(() => {
    le || (Lt.current = null), Pt.current = null;
  }, [le, ae]), at(() => {
    var b;
    n !== "expandable" || !ke || !le || !C || (b = Ot.current) == null || b.focus({ preventScroll: !0 });
  }, [n, ke, le, C]);
  const vn = M(Oe);
  vn.current = Oe;
  const Sn = le && !Ne && (n === "inline" || ke);
  ce(() => {
    var oe;
    if (!Sn) return;
    const b = ((oe = Ze.current) == null ? void 0 : oe.ownerDocument) ?? document, $ = b.defaultView;
    if (!$) return;
    const X = (ge) => {
      if (ge.key !== "Escape" || ge.defaultPrevented || un.current) return;
      const Le = ge.target, bt = b.activeElement, ut = (Et) => {
        var jt, Vt;
        return !!Et && (Et instanceof Element || Et.nodeType === 1) && (((jt = Et.closest) == null ? void 0 : jt.call(Et, "[data-search-edit]")) || ((Vt = Xo.current) == null ? void 0 : Vt.contains(Et)));
      };
      if (ut(bt) || ut(Le)) return;
      const xt = (Et) => {
        var jt, Vt;
        return !!Et && (((jt = Ze.current) == null ? void 0 : jt.contains(Et)) || ((Vt = pt.current) == null ? void 0 : Vt.contains(Et)));
      };
      !xt(bt) && !xt(Le) || (ge.preventDefault(), ge.stopImmediatePropagation(), vn.current());
    };
    return $.addEventListener("keydown", X, !0), () => $.removeEventListener("keydown", X, !0);
  }, [Sn]), ce(() => {
    var X;
    if (!le) return;
    const b = ((X = Ze.current) == null ? void 0 : X.ownerDocument) ?? j;
    if (!b) return;
    const $ = (oe) => {
      var Le, bt, ut, xt;
      if (un.current) return;
      const ge = ((Le = oe.composedPath) == null ? void 0 : Le.call(oe)[0]) ?? oe.target;
      !ge || typeof ge.nodeType != "number" || (bt = Ze.current) != null && bt.contains(ge) || (ut = pt.current) != null && ut.contains(ge) || (xt = de == null ? void 0 : de.current) != null && xt.contains(ge) || Oe(!1);
    };
    return b.addEventListener("pointerdown", $, !0), () => b.removeEventListener("pointerdown", $, !0);
  }, [le, Oe, j, de]);
  const Bn = ee((b) => {
    var $;
    if (!un.current && !(b.kind === "item" && qn(b.hit.item))) {
      if (b.kind === "item" ? Lt.current = b.hit.item.id : (b.kind === "group" || b.kind === "action") && (Lt.current = null), b.kind === "group") {
        if (Qe) {
          const X = ($ = I == null ? void 0 : I.groupToken) == null ? void 0 : $.call(I, b.group.key);
          if (X) {
            Ve.canToggle(X) && Ve.toggle(X);
            return;
          }
          const oe = t.filter((ge) => ge.group === b.group.key && ge.checkable !== !1 && vt.has(ge.id) && !Ve.isDisabled(ge.id)).map((ge) => ge.id);
          oe.length && Ve.toggleGroup(oe);
          return;
        }
        f ? (f(b.group), m && Oe()) : B && ct(b.group.key);
        return;
      }
      if (b.kind === "item") {
        if (Qe) {
          if (Ve.canToggle(b.hit.item.id)) {
            const X = $e.findIndex((ge) => ge.row === b), oe = (ge) => {
              const Le = $e[ge];
              return (Le == null ? void 0 : Le.row.kind) === "item" ? Le.row.hit.item.id : null;
            };
            Pt.current = X < 0 ? null : { up: oe(X - 1), down: oe(X + 1) }, Ve.toggle(b.hit.item.id), nt(-1, "keyboard");
          }
          return;
        }
        d(b.hit.item), m && Oe();
        return;
      }
      if (b.kind === "action") {
        const X = b.source === "leading" ? K : b.source === "footer" ? ue : Q, oe = X == null ? void 0 : X[b.actionIndex];
        oe && oe.onClick(ae), m && Oe();
      }
    }
  }, [Oe, m, Q, ue, B, qn, t, K, I, Qe, $e, d, f, ae, Ve, nt, ct, vt]), Yn = (b) => {
    if ($e.length === 0) return;
    const $ = Pt.current, X = b === 1 ? $ == null ? void 0 : $.down : $ == null ? void 0 : $.up;
    if (X != null) {
      const bt = $e.find(
        (ut) => ut.row.kind === "item" && ut.row.hit.item.id === X
      );
      if (bt) {
        Pt.current = null, nt(bt.index);
        return;
      }
    }
    let oe = He;
    if (oe < 0 && Lt.current) {
      const bt = $e.find(
        (ut) => ut.row.kind === "item" && ut.row.hit.item.id === Lt.current
      );
      bt && (oe = bt.index);
    }
    const ge = $e.findIndex((bt) => bt.index === oe), Le = ge < 0 ? 0 : (ge + b + $e.length) % $e.length;
    nt($e[Le].index);
  };
  Ps(ve, () => ({
    moveHighlight: Yn,
    activateHighlighted: () => {
      if (rn.current) return !1;
      const b = He >= 0 ? Rt[He] : void 0;
      return b ? (Bn(b), nt(-1, "keyboard"), !0) : !1;
    },
    close: Oe,
    selectAll: () => {
      Qe && Ve.setAll(!0);
    },
    setSelection: (b) => {
      Ve.reset(b);
    },
    editHighlighted: () => {
      if (un.current) return !1;
      const b = yn(He >= 0 ? Rt[He] : void 0);
      return b ? (P(b.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const b = yn(He >= 0 ? Rt[He] : void 0);
      return b ? Z(b.item.id) : !1;
    },
    isEditing: () => !!un.current
  }), [Rt, He, Bn, Oe, yn, P, Z]);
  const Zo = (b) => {
    if (!un.current) {
      if (F && b.key === "F2" && le) {
        if (cn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const $ = yn(He >= 0 ? Rt[He] : void 0);
        $ && Z($.item.id);
        return;
      }
      if (F && b.key === "Enter" && b.altKey && le) {
        if (cn(b)) return;
        b.preventDefault(), b.stopPropagation();
        const $ = yn(He >= 0 ? Rt[He] : void 0);
        $ && P($.item.id);
        return;
      }
      if (Qe && (b.metaKey || b.ctrlKey) && b.key.toLowerCase() === "a") {
        b.preventDefault(), b.stopPropagation(), Ve.setAll(!0);
        return;
      }
      if (b.key === "ArrowDown")
        b.preventDefault(), le ? Yn(1) : _t();
      else if (b.key === "ArrowUp")
        b.preventDefault(), Yn(-1);
      else if ((b.key === "ArrowRight" || b.key === "ArrowLeft") && x && le && !ae.trim()) {
        const $ = Rt[He];
        if (($ == null ? void 0 : $.kind) === "group") {
          const X = H.has($.group.key);
          (b.key === "ArrowRight" || X) && (b.preventDefault(), ct($.group.key));
        } else if (($ == null ? void 0 : $.kind) === "item" && b.key === "ArrowLeft" && $.hit.item.group) {
          b.preventDefault();
          const X = $.hit.item.group;
          H.has(X) && ct(X);
          const oe = Rt.findIndex((ge) => ge.kind === "group" && ge.group.key === X);
          oe >= 0 && nt(oe);
        }
      } else if (b.key === "Enter") {
        if (b.preventDefault(), cn(b)) return;
        const $ = Rt[He] ?? Rt[0];
        $ && Bn($);
      } else b.key === "Escape" && (b.preventDefault(), Oe());
    }
  }, ya = (b) => {
    un.current || n === "expandable" && !ke || (Ie(b), le || ie(!0));
  };
  ce(() => {
    if (T) {
      const $ = ae.trim().toLowerCase();
      if (!$) {
        const oe = k ? Ce.findIndex((ge) => ge.kind === "item" && ge.hit.item.id === k) : -1;
        nt(oe >= 0 ? Xe + oe : -1);
        return;
      }
      const X = Ce.findIndex((oe) => oe.kind === "item" && oe.hit.item.label.toLowerCase().includes($));
      nt(X >= 0 ? Xe + X : -1);
      return;
    }
    if (_) {
      const $ = ae.trim().toLowerCase();
      if (!!$ && t.some((ge) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (ge.tone !== "create" || !Qe) && (ge.id.toLowerCase() === $ || ge.label.toLowerCase() === $)
      ))) {
        nt(-1);
        return;
      }
      const oe = Ce.findIndex((ge) => ge.kind === "item" && ge.hit.item.tone !== "create");
      if (oe >= 0) {
        nt(Xe + oe);
        return;
      }
    }
    const b = Ce.findIndex(($) => $.kind === "item");
    nt(b >= 0 ? Xe + b : Xe);
  }, [ae]), ce(() => {
    if (!le || ae.trim()) return;
    const b = k ? Ce.findIndex(($) => $.kind === "item" && $.hit.item.id === k) : -1;
    nt(b >= 0 ? Xe + b : ye ? Xe : -1);
  }, [le]), at(() => {
    le && er.current();
  }, [le]);
  const va = (b) => /* @__PURE__ */ R("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    xe == null ? void 0 : xe.map(($) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": $.label,
        title: $.label,
        tabIndex: ke ? 0 : -1,
        onMouseDown: (X) => X.preventDefault(),
        onClick: () => {
          $.onClick(ae, { close: Oe }), $.keepOpen || Oe();
        },
        style: { width: Ye.box, height: Ye.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": $.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: Ye.icon, height: Ye.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: $.icon
          }
        )
      },
      $.key
    )),
    ae && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: ke ? 0 : -1,
        onMouseDown: ($) => $.preventDefault(),
        onClick: b,
        style: { width: Ye.box, height: Ye.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p($r, { size: Ye.icon })
      }
    )
  ] }), ba = o === void 0 ? /* @__PURE__ */ p(No, { className: "w-3.5 h-3.5" }) : o, xa = i === void 0 ? ba : i, ei = xa ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: Ye.icon, height: Ye.icon },
      children: xa
    }
  ) : null, Gu = /* @__PURE__ */ R("div", { className: "relative w-full", children: [
    ei,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ot,
        value: ae,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": le && !on,
        "aria-controls": `${we}-listbox`,
        "aria-activedescendant": on ? void 0 : it,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (b) => ya(b.target.value),
        onFocus: () => {
          g && _t();
        },
        onClick: () => {
          g && _t();
        },
        onKeyDown: Zo,
        placeholder: l,
        style: { paddingRight: qt },
        className: `${Xn("sm")} w-full ${ei ? "pl-8" : ""}`
      }
    ),
    va(() => {
      Ie(""), le || _t();
    })
  ] }), Xu = /* @__PURE__ */ R("div", { className: "absolute inset-0", children: [
    ei,
    /* @__PURE__ */ p(
      "input",
      {
        ref: Ot,
        value: ae,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": le && !on,
        "aria-controls": `${we}-listbox`,
        "aria-activedescendant": on ? void 0 : it,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": F ? "Alt+Enter F2" : void 0,
        onChange: (b) => ya(b.target.value),
        onFocus: () => {
          g && ke && _t();
        },
        onClick: () => {
          g && ke && _t();
        },
        onKeyDown: Zo,
        placeholder: l,
        tabIndex: ke ? 0 : -1,
        style: { paddingRight: qt },
        className: `${Xn("sm")} h-full w-full ${ei ? "pl-8" : ""}`
      }
    ),
    va(() => {
      Ie(""), !le && ke && _t();
    })
  ] });
  ce(() => {
    if (!le || rn.current) return;
    const b = pt.current;
    Zn(
      b == null ? void 0 : b.querySelector(`[data-search-row="${He}"]`),
      "nearest",
      (b == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null
    );
  }, [le, He]);
  const Gi = M(Ce);
  Gi.current = Ce;
  const wa = M(k);
  wa.current = k;
  const ka = M(I == null ? void 0 : I.selectedIds);
  ka.current = I == null ? void 0 : I.selectedIds, at(() => {
    if (!le || !Mt.current || !_e) return;
    const b = pt.current;
    if (!b) return;
    const $ = k ? [k] : [...(I == null ? void 0 : I.selectedIds) ?? []];
    if (!$.length) {
      Mt.current = !1;
      return;
    }
    const X = new Set($), oe = Ce.findIndex((Le) => Le.kind === "item" && X.has(Le.hit.item.id));
    if (oe < 0) {
      Mt.current = !1;
      return;
    }
    const ge = b.querySelector(`[data-search-row="${Xe + oe}"]`);
    ge && (Zn(ge, "center", b.querySelector("[data-search-scroller]") ?? null), Mt.current = !1);
  }, [le, H, Ce, k, I == null ? void 0 : I.selectedIds, _e, Xe]), at(() => {
    _e && Fe(!1);
  }, [_e]);
  const Sa = Gl({
    open: le,
    block: "center",
    ready: gt.ready,
    scroller: () => {
      var b;
      return ((b = pt.current) == null ? void 0 : b.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var X;
      let b = -1;
      const $ = wa.current;
      if ($)
        b = Gi.current.findIndex((oe) => oe.kind === "item" && oe.hit.item.id === $);
      else {
        const oe = ka.current;
        if (oe && oe.length) {
          const ge = new Set(oe);
          b = Gi.current.findIndex((Le) => Le.kind === "item" && ge.has(Le.hit.item.id));
        }
      }
      return b < 0 ? null : ((X = pt.current) == null ? void 0 : X.querySelector(`[data-search-row="${b}"]`)) ?? null;
    }
  }), Xi = (b, $, X = !1) => {
    const oe = He === $, ge = !Qe && k !== void 0 && b.hit.item.id === k, Le = Qe ? Ve.isSelected(b.hit.item.id) : ge, bt = qn(b.hit.item), ut = Qe && !Ve.canToggle(b.hit.item.id), xt = b.hit.item.tone === "create" ? L === "light" ? { background: oe ? "#d1fae5" : "#ecfdf5", color: oe ? "#065f46" : "#047857" } : { background: oe ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: oe ? "#d1fae5" : "#6ee7b7" } : void 0, jt = !!F && b.hit.item.tone !== "create" && b.hit.item.checkable !== !1 && !bt ? /* @__PURE__ */ p(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: mt, height: mt }
      }
    ) : void 0;
    return /* @__PURE__ */ R(
      "button",
      {
        type: "button",
        role: "option",
        id: `${we}-opt-${$}`,
        "aria-selected": Le,
        "aria-disabled": bt || ut ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": b.hit.item.id,
        "data-search-row": $,
        "data-search-create": b.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Vt) => Vt.preventDefault(),
        onPointerMove: (Vt) => Kt($, Vt),
        onClick: () => Bn(b),
        style: { ...et, ...X ? dt : null, ...b.hit.item.rowStyle, ...xt },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Me.itemDefault} ${b.hit.item.rowClassName ?? ""} ${ge ? "ui-item-selected" : ""} ${oe ? "ui-item-highlighted" : ""} ${bt ? "opacity-30 pointer-events-none" : ut ? "opacity-50" : ""}`,
        children: [
          Qe && b.hit.item.checkable !== !1 && /* @__PURE__ */ p(Ti, { checked: Le, disabled: bt || ut, indicator: I == null ? void 0 : I.indicator }),
          Re ? /* @__PURE__ */ R(At, { children: [
            /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Re(b.hit.item, { checked: Le, disabled: bt }) }),
            jt
          ] }) : /* @__PURE__ */ R(At, { children: [
            b.hit.item.icon && /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: b.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.hit.item.label }),
            jt,
            (b.hit.detail || b.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: b.hit.detail || b.hit.item.detail }),
            ge && /* @__PURE__ */ p(fr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${b.hit.item.id}`
    );
  }, Qu = (b, $) => {
    var Na;
    const X = H.has(b.group.key), oe = x && !ae.trim(), ge = B, Le = ge && He === $, bt = Qe ? t.filter((It) => It.group === b.group.key && vt.has(It.id) && It.checkable !== !1) : [], ut = bt.filter((It) => !Ve.isDisabled(It.id)).map((It) => It.id), xt = Qe ? (Na = I == null ? void 0 : I.groupToken) == null ? void 0 : Na.call(I, b.group.key) : void 0, Et = !!xt && Ve.isSelected(xt), jt = Et ? "all" : ut.length > 0 ? Ve.groupState(ut) : "none", Vt = Et ? bt.length : bt.reduce((It, ed) => It + (Ve.isSelected(ed.id) ? 1 : 0), 0), Un = Qe && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${b.group.label}`,
        onMouseDown: (It) => It.preventDefault(),
        onClick: (It) => {
          It.stopPropagation(), xt ? Ve.toggle(xt) : ut.length && Ve.toggleGroup(ut);
        },
        className: `shrink-0 flex items-center justify-center rounded ${xt || ut.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          Ti,
          {
            checked: jt === "all",
            indeterminate: jt === "some",
            disabled: !xt && ut.length === 0,
            indicator: I == null ? void 0 : I.indicator
          }
        )
      }
    ), En = Qe ? /* @__PURE__ */ R("span", { className: `shrink-0 tabular-nums text-[10px] ${ge ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      Vt,
      "/",
      bt.length
    ] }) : b.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${ge ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: b.group.count });
    return ge ? /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ R(
      "div",
      {
        role: "option",
        id: `${we}-opt-${$}`,
        "aria-selected": !1,
        "aria-expanded": oe ? X : void 0,
        "data-search-group": b.group.key,
        "data-search-row": $,
        onMouseDown: (It) => It.preventDefault(),
        onPointerMove: (It) => Kt($, It),
        onClick: () => {
          oe && ct(b.group.key);
        },
        style: et,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${Me.itemDefault} ${Le ? "ui-item-highlighted" : ""}`,
        children: [
          Un,
          /* @__PURE__ */ R(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (It) => It.preventDefault(),
              onClick: (It) => {
                It.stopPropagation(), Bn(b);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                b.group.icon && /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: b.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: b.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          En,
          oe && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${X ? "Collapse" : "Expand"} ${b.group.label}`,
              "aria-expanded": X,
              onMouseDown: (It) => It.preventDefault(),
              onClick: (It) => {
                It.stopPropagation(), ct(b.group.key);
              },
              style: { width: Ye.box, height: Ye.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                Pn,
                {
                  size: Ye.icon,
                  className: `transition-transform duration-200 ${X ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${b.group.key}`) : /* @__PURE__ */ p("div", { "data-sticky-header": !0, children: /* @__PURE__ */ R(
      "div",
      {
        role: "presentation",
        "data-search-group": b.group.key,
        "data-search-row": $,
        style: Nt,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Un,
          b.group.icon && /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: b.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.group.label }),
          En
        ]
      }
    ) }, `group:${b.group.key}`);
  }, Qi = (b, $) => {
    var ge;
    const X = He === $, oe = b.source === "leading" ? K : b.source === "footer" ? ue : Q;
    return /* @__PURE__ */ R(
      "button",
      {
        type: "button",
        role: "option",
        id: `${we}-opt-${$}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": b.source || "empty",
        "data-search-row": $,
        onMouseDown: (Le) => Le.preventDefault(),
        onPointerMove: (Le) => Kt($, Le),
        onClick: () => Bn(b),
        style: et,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Me.itemDefault} ${X ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${Me.icon} shrink-0`, children: ((ge = oe == null ? void 0 : oe[b.actionIndex]) == null ? void 0 : ge.icon) || /* @__PURE__ */ p(Ki, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: b.label })
        ]
      },
      `${b.source || "empty"}:${b.actionIndex}`
    );
  }, Zu = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: J ? J({ query: ae, close: Oe }) : /* @__PURE__ */ R(At, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(No, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: q || `No matches for “${ae.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: G || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), ti = [];
  for (let b = 0; b < Ce.length; b++) {
    const $ = Ce[b];
    if ($.kind === "group") {
      const X = [];
      let oe = b + 1;
      for (; oe < Ce.length && Ce[oe].kind === "item" && Ce[oe].hit.item.group === $.group.key; )
        X.push({ row: Ce[oe], index: oe }), oe++;
      ti.push({ group: $, index: b, items: X }), b = oe - 1;
    } else $.kind === "item" ? ti.push({ row: $, index: b }) : ti.push({ row: $, index: b });
  }
  const Ca = F && !on && tr.length > 0, Zi = le || gn ? zo(
    /* @__PURE__ */ R(
      "div",
      {
        ref: Se,
        id: `${we}-panel`,
        "data-search-panel": !0,
        "data-theme": L,
        "data-search-editing": on ? "" : void 0,
        "aria-hidden": on ? !0 : void 0,
        inert: on ? !0 : void 0,
        onPointerEnter: Sa.engage,
        onPointerDown: (b) => {
          b.stopPropagation(), Sa.engage();
        },
        onMouseDown: (b) => b.stopPropagation(),
        onClick: (b) => b.stopPropagation(),
        onTransitionEnd: (b) => {
          b.target instanceof Element && b.target.matches("[data-search-group-items]") && nr();
        },
        onPointerLeave: () => {
          rn.current && nt(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: gt.left,
          top: gt.top,
          width: E ?? (n === "expandable" ? D : On || void 0),
          minWidth: S,
          maxHeight: gt.maxH,
          visibility: gt.ready && !on ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ R(
            "div",
            {
              id: `${we}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": Qe ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                Ge && /* @__PURE__ */ R("div", { className: "shrink-0 pb-1", children: [
                  Ue.map((b, $) => Qi(b, $)),
                  Ce.length > 0 && /* @__PURE__ */ p("div", { className: Me.separator })
                ] }),
                /* @__PURE__ */ R("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ce.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: J ? J({ query: ae, close: Oe }) : /* @__PURE__ */ p(At, { children: "Type to search…" }) }),
                  ti.map((b) => {
                    if (b.group) {
                      const oe = H.has(b.group.group.key), ge = b.items || [];
                      return /* @__PURE__ */ R(Tt.Fragment, { children: [
                        Qu(b.group, Xe + b.index),
                        Be && /* @__PURE__ */ p(
                          "div",
                          {
                            "data-search-group-items": b.group.group.key,
                            "aria-hidden": !oe,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: oe ? "1fr" : "0fr",
                              opacity: oe ? 1 : 0,
                              transition: _e ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: ge.map((Le) => Xi(Le.row, Xe + Le.index, !0)) })
                          }
                        ),
                        !Be && ge.map((Le) => Xi(Le.row, Xe + Le.index, !0))
                      ] }, `group:${b.group.group.key}`);
                    }
                    const $ = b.row, X = Xe + b.index;
                    return $.kind === "empty" ? Zu() : $.kind === "action" ? Qi($, X) : $.kind === "item" ? Xi($, X) : null;
                  })
                ] }),
                lt.length > 0 && /* @__PURE__ */ R("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ p("div", { className: Me.separator }),
                  lt.map((b, $) => Qi(b, Xe + Ce.length + $))
                ] }),
                Qe && (I == null ? void 0 : I.footer) !== !1 && /* @__PURE__ */ p(
                  rc,
                  {
                    count: Ve.count,
                    max: I == null ? void 0 : I.max,
                    hiddenCount: (I == null ? void 0 : I.hiddenNote) === !1 ? 0 : Ve.hiddenCount,
                    clear: (I == null ? void 0 : I.clear) !== !1,
                    theme: L,
                    onClear: Ve.clear,
                    hero: (I == null ? void 0 : I.mode) === "live" ? void 0 : {
                      label: uo,
                      onClick: () => {
                        Ve.commit(), Oe();
                      },
                      disabled: Ve.count === 0
                    }
                  }
                )
              ]
            }
          ),
          Ca && /* @__PURE__ */ p(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          Ca && /* @__PURE__ */ p(
            "div",
            {
              ref: Xo,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Fn ? { clipPath: `inset(${Fn.top}px ${Fn.right}px ${Fn.bottom}px ${Fn.left}px)` } : void 0,
              children: mo.map(({ item: b, action: $ }) => {
                const X = po[b.id];
                return X ? /* @__PURE__ */ p(
                  py,
                  {
                    itemId: b.id,
                    label: $.label,
                    box: mt,
                    iconSize: zt,
                    tabIndex: rt ? 0 : -1,
                    buttonRef: (oe) => {
                      oe ? ho.current.set(b.id, oe) : ho.current.delete(b.id);
                    },
                    style: { position: "absolute", top: X.top, left: X.left, width: Math.max(X.width, mt), height: Math.max(X.height, mt) },
                    onActivate: () => P(b.id),
                    onEscape: Ee,
                    onTab: Je
                  },
                  b.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    he ?? Y ?? (j == null ? void 0 : j.body) ?? document.body
  ) : null;
  return Ne ? /* @__PURE__ */ R(At, { children: [
    /* @__PURE__ */ p("div", { ref: Ze, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Zi
  ] }) : n === "inline" ? /* @__PURE__ */ R("div", { ref: Ze, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    Gu,
    Zi
  ] }) : /* @__PURE__ */ p(
    da,
    {
      expanded: ke,
      collapsedWidth: N,
      expandedWidth: D,
      rootRef: Ze,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Te ? Te({ open: le, expanded: ke, toggle: _t }) : /* @__PURE__ */ p(
        Wt,
        {
          ref: kn,
          type: "button",
          variant: s,
          size: "minimal",
          theme: L === "dark" ? "dark" : "light",
          icon: ba,
          onClick: _t,
          className: `w-full justify-start ${ke ? "pointer-events-none" : ""} ${a ?? ""}`,
          tabIndex: ke ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ R(At, { children: [
        Xu,
        Zi
      ] })
    }
  );
}
function ur(t, e = "id") {
  return e === "label" ? t.label : t.id;
}
function Du(t, e, n = "id") {
  const r = e.find((o) => ur(o, n) === t);
  return (r == null ? void 0 : r.label) || t;
}
function my(t) {
  return t.split(",").map((e) => e.trim()).filter(Boolean);
}
function Is(t) {
  const e = t.split(",");
  return (e[e.length - 1] || "").trim();
}
function br(t, e, n = "id") {
  const r = t.trim();
  if (!r) return "";
  const o = e.find((a) => ur(a, n) === r);
  if (o) return ur(o, n);
  const i = r.toLowerCase(), s = e.find((a) => a.label.toLowerCase() === i);
  return s ? ur(s, n) : r;
}
function hl(t, e, n = "id") {
  const r = /* @__PURE__ */ new Set(), o = [];
  for (const i of my(t)) {
    const s = br(i, e, n);
    !s || r.has(s) || (r.add(s), o.push(s));
  }
  return o;
}
function gy(t, e, n, r, o) {
  if (o) return hl(t, e, n);
  const i = new Set(e.map((a) => ur(a, n))), s = hl(t, e, n).filter((a) => i.has(a));
  return s.length === 0 && t.trim() !== "" ? [...r] : s;
}
function yy(t, e, n = "id") {
  const r = t.split(",").map((a) => a.trim()).filter(Boolean), o = t.trimEnd().endsWith(",") ? r : r.slice(0, -1), i = /* @__PURE__ */ new Set(), s = [];
  for (const a of o) {
    const l = br(a, e, n);
    !l || i.has(l) || (i.add(l), s.push(l));
  }
  return s;
}
function vy(t, e, n, r) {
  const o = e.split(",").map((f) => f.trim());
  if (o.filter(Boolean).length !== n.length)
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
    const m = f === l && !a, g = f < o.length && o[f] === h && f < n.length;
    if (m && !g) {
      d = h;
      continue;
    }
    const x = g ? n[f] : r(h);
    x && !u.has(x) && (u.add(x), c.push(x));
  }
  return { keys: c, query: d, usable: !0 };
}
function by(t, e, n = "id") {
  const r = t.trim();
  if (!r) return !0;
  const o = r.toLowerCase();
  return e.some((i) => ur(i, n).toLowerCase() === o || i.label.toLowerCase() === o);
}
function xy(t, e, n = "id") {
  const r = new Set(e.map((o) => ur(o, n)));
  return t.filter((o) => !r.has(o));
}
function pl(t, e, n, r, o) {
  return o ? o([...t], [...e]) : r === "count" ? t.length ? `${t.length} selected` : "" : r === "chips" ? "" : t.map((i) => Du(i, e, n)).join(", ");
}
const wy = () => {
};
function Bb({
  values: t,
  onChange: e,
  items: n,
  groups: r = [],
  resolveBy: o = "id",
  mode: i = "multiple",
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
  autoFocus: C = !1,
  defaultOpen: N = !1,
  selectAllOnOpen: D = !0,
  uppercase: E = !1,
  allowFreeText: S = !0,
  theme: T,
  className: A = "",
  style: L,
  panelWidth: V,
  panelMinWidth: q,
  initialQuery: G,
  keepAllRows: J = !1,
  maxMenuHeight: Q,
  portalTarget: K,
  autoGrow: re = !1,
  skipComma: ue = !1,
  collapsedWidth: xe = 140,
  expandedWidth: I = 280,
  createLabel: Pe,
  onCreateItem: Ke,
  onExit: Ne,
  onEscape: de,
  onTabExit: he,
  loadItems: Te,
  emptyTitle: Re,
  emptyHint: F,
  sortItems: U,
  max: W,
  disabledIds: ye,
  indicator: ve,
  browse: ze,
  groupToken: we
}) {
  const O = nn(), be = T ?? (O == null ? void 0 : O.mode) ?? "light", ae = Ct(), Ie = ee((P) => ur(P, o), [o]), _ = je(() => n.map(Ie), [n, Ie]), te = je(() => new Map(n.map((P) => [Ie(P), P])), [n, Ie]), fe = ee((P) => Du(P, n, o), [n, o]), le = je(() => new Set([...g ?? []].map((P) => P.toLowerCase())), [g]), [ie, ke] = se(!1), [ot, ht] = se(""), [We, H] = se(() => G ?? ""), [pe, _e] = se(We), [Fe, He] = se(() => [...t]), [Jt, wt] = se(null), [rn, Lt] = se(!1), Pt = M(null), nt = M(null), Kt = M(null), Ze = M(null), Ot = ee((P) => {
    if (Pt.current = P, !re) return;
    const Z = P == null ? void 0 : P.closest(".gdg-pad");
    if (Ze.current = Z ?? (P == null ? void 0 : P.closest("[data-picker-field]")) ?? null, Z && P) {
      const Ee = Z.getBoundingClientRect().left, Je = P.getBoundingClientRect().left - Ee;
      P.style.maxWidth = `min(400px, calc(100vw - ${Ee + 2 * Je + 8}px))`;
    }
  }, [re]), kn = M(null), pt = M(null), Gt = M(t.join("\0")), Xt = M(!1), j = M(/* @__PURE__ */ new Set()), Y = M(!1), Me = M(!1), et = M(!1), dt = M(!1), Nt = M(0), Ye = M(""), qe = M([...t]), mt = t.join("\0"), zt = M(!1), Zt = M(null), qt = M(null), gt = M(null), Qt = M(""), [On, Dn] = se(0), [Wn, gn] = se(!1), z = M(n);
  z.current = n;
  const Se = M(pe);
  Se.current = pe;
  const Ae = !!f && o === "id", Ce = je(() => /* @__PURE__ */ new Set([
    ...ye ?? [],
    ...n.filter((P) => P.disabled).map((P) => Ie(P))
  ]), [ye, n, Ie]), Ue = ee((P, Z) => {
    const Ee = new Set(Z), Je = [], Oe = /* @__PURE__ */ new Set();
    for (const ct of P)
      !ct || Oe.has(ct) || (Oe.add(ct), Je.push(ct));
    let st = W === void 0 ? 1 / 0 : Math.max(0, W - Je.filter((ct) => Ee.has(ct)).length);
    const Mt = [];
    for (const ct of Je) {
      if (Ee.has(ct)) {
        Mt.push(ct);
        continue;
      }
      Ce.has(ct) || st <= 0 || (st -= 1, Mt.push(ct));
    }
    return Mt;
  }, [W, Ce]), lt = ee((P) => P ? t.includes(P) ? !0 : !(Ce.has(P) || W !== void 0 && t.length >= W) : !1, [t, Ce, W]), ft = je(
    () => pl(t, n, o, a, l),
    [t, n, o, a, l]
  ), Ge = ee((P) => {
    if (c) return c([...P], n);
    if (i === "single") return P[0] ? fe(P[0]) : "";
    const Z = P.map(fe).join(", ");
    return ue ? Z : P.length ? `${Z}, ` : "";
  }, [c, n, i, fe, ue]), Xe = ee((P) => {
    if (P) {
      zt.current = !0;
      const Z = Ye.current;
      let Ee = "";
      if (i === "multiple") {
        if (qt.current === Z && gt.current)
          Ee = Qt.current.trim();
        else if (Z.trim() && !Z.trimEnd().endsWith(",")) {
          const Oe = Is(Z), st = br(Oe, z.current, o);
          qe.current.includes(st) || (Ee = Oe);
        }
      }
      const Je = i === "single" && qe.current[0] ? Ge([qe.current[0]]) : null;
      Zt.current = {
        liveQuery: Ee,
        previousText: Z,
        previousSingleDisplay: Je,
        previousSingleQuery: i === "single" ? Se.current : ""
      };
    } else
      zt.current = !1, gn(!1), Dn((Z) => Z + 1);
    P && gn(!0);
  }, [i, o, Ge]), Rt = je(
    () => n.map((P) => `${Ie(P)}${P.label}`).join("\0"),
    [n, Ie]
  );
  ce(() => {
    const P = Zt.current;
    if (!(!P || zt.current || !ie))
      if (i === "multiple") {
        const Z = bn(qe.current, _), Ee = Z.length ? Ge(Z) : "", Je = uy(Ee, P.liveQuery, ue);
        Je !== Ye.current && (Ye.current = Je, ht(Je)), Je === Ye.current && (qt.current = Je, gt.current = Z, Qt.current = P.liveQuery), Je !== P.previousText && (Zt.current = null);
      } else {
        const Z = qe.current[0];
        if (!Z || P.previousSingleDisplay === null) return;
        const Ee = Ge([Z]);
        Ye.current === P.previousSingleDisplay && (Ee !== Ye.current && (Ye.current = Ee, ht(Ee), P.previousSingleQuery.trim() && _e(Ee), Zt.current = null), qt.current = Ee, gt.current = [Z], Qt.current = "");
      }
  }, [Rt, On, ie, i, _, Ge, ue]), ce(() => {
    ie || (He([...t]), qe.current = [...t], Gt.current = mt);
  }, [mt, ie]);
  const B = ee(() => {
    if (ie || y || k) return;
    Xt.current = !1, Zt.current = null, Y.current = !0;
    const P = Ge(t);
    Ye.current = P, qe.current = [...t], He([...t]), ht(P), qt.current = P, gt.current = [...t], Qt.current = "", _e(We), H(""), ke(!0);
  }, [ie, y, k, t, Ge, We]);
  at(() => {
    if (!ie) return;
    const P = Pt.current ?? nt.current;
    P && (P.focus(), (P instanceof HTMLInputElement || P instanceof HTMLTextAreaElement) && (i === "single" && D ? P.setSelectionRange(0, P.value.length) : P.setSelectionRange(P.value.length, P.value.length)));
  }, [ie]), at(() => {
    if (!dt.current) return;
    dt.current = !1;
    const P = Pt.current;
    P && (P.focus(), P.setSelectionRange(P.value.length, P.value.length));
  }, [ot]), at(() => {
    if (ie) {
      et.current = !1;
      return;
    }
    et.current && (et.current = !1, s === "morph" && Au(Kt.current) && Ru(Kt.current, nt.current));
  }, [ie, s]), ce(() => {
    (N || C) && B();
  }, []);
  const $e = i === "single" ? pe : Is(ot), Be = Te ? Jt ?? [] : n, it = je(
    () => U ? U(Be, Fe) : Be,
    [Be, U, Fe]
  ), Qe = E ? $e.trim().toUpperCase() : $e.trim(), tt = !!Ke && S && !rn && !!Qe && !by(Qe, Be, o);
  ce(() => {
    if (!Te || !ie) return;
    const P = $e.trim();
    if (!P) {
      wt(null), Lt(!1);
      return;
    }
    Lt(!0);
    const Z = ++Nt.current, Ee = setTimeout(() => {
      Te(P).then((Je) => {
        Nt.current === Z && (wt(Je), Lt(!1));
      }).catch(() => {
        Nt.current === Z && (wt([]), Lt(!1));
      });
    }, 400);
    return () => clearTimeout(Ee);
  }, [Te, ie, $e]);
  const Ht = je(() => {
    const P = it.filter((Z) => !Z.hidden).map((Z) => ({
      id: Ie(Z),
      label: Z.label,
      group: Z.group,
      detail: Z.detail,
      icon: Z.icon,
      disabled: !!Z.disabled || !!(ye != null && ye.includes(Ie(Z))),
      fields: Z.fields,
      keywords: Z.keywords,
      rowClassName: Z.rowClassName,
      rowStyle: Z.rowStyle
    }));
    return tt && P.unshift({
      id: Qe,
      label: Pe ? Pe(Qe) : `Add “${Qe}”…`,
      keywords: Qe,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), P;
  }, [it, Ie, ye, tt, Qe, Pe]), vt = ee((P) => {
    const Z = P.join("\0");
    if (Z !== Gt.current) {
      if (ir(P, t)) {
        Gt.current = Z;
        return;
      }
      if (Gt.current = Z, e(P), Ke)
        for (const Ee of xy(P, n, o))
          j.current.has(Ee) || (j.current.add(Ee), Ke(Ee));
    }
  }, [t, e, Ke, n, o]), en = ee((P, Z) => {
    !Z || !Ke || !S || n.some((Ee) => Ie(Ee) === P) || j.current.has(P) || (j.current.add(P), Ke(P));
  }, [Ke, S, n, Ie]), Ve = ee((P = !0, Z = !1) => {
    if (zt.current || !Y.current || (Zt.current = null, Z && s === "morph" && (et.current = !0), Y.current = !1, y || k)) return;
    if (Xt.current) {
      Xt.current = !1;
      return;
    }
    const Ee = Ye.current, Je = E ? Ee.toUpperCase() : Ee, Oe = new Set(_), st = qt.current === Ee && !!gt.current, Mt = i === "single" ? (() => {
      if (st && gt.current) {
        const vn = gt.current[0] ?? "";
        return vn ? !S && !Oe.has(vn) || !lt(vn) ? t : [vn] : S ? [] : t;
      }
      const ct = Je.trim();
      if (!ct) return S ? [] : t;
      const _t = br(ct, n, o);
      return !S && !Oe.has(_t) || !lt(_t) ? t : [_t];
    })() : (() => {
      if (st && gt.current) {
        const ct = gt.current, _t = [...ct], vn = Qt.current.trim();
        if (vn) {
          const Yn = br(vn, n, o);
          Yn && _t.push(Yn);
        }
        const Sn = Array.from(new Set(_t.filter(Boolean)));
        let Bn = bn(Sn, _);
        if (!S) {
          const Yn = Bn.filter((Zo) => Oe.has(Zo));
          if (Yn.length === 0 && Je.trim() !== "" && Sn.length > 0) return [...t];
          Bn = Yn;
        }
        return Ue(Bn, ct);
      }
      return Ue(
        bn(
          gy(Je, n, o, t, S),
          _
        ),
        t
      );
    })();
    qt.current = null, gt.current = null, Qt.current = "", qe.current = Mt, He(Mt), _e(""), ke(!1), vt(Mt), P && !Me.current && (Ne == null || Ne());
  }, [y, k, i, n, o, _, S, t, vt, Ne, s, Ue, lt, E]), er = ee((P) => {
    zt.current || (ke(P), P || Ve());
  }, [Ve]), uo = ee(() => {
    if (zt.current) return;
    Zt.current = null, s === "morph" && ie && (et.current = !0), Xt.current = !0, Y.current = !1;
    const P = Ge(t);
    Ye.current = P, qe.current = [...t], He([...t]), ht(P), qt.current = P, gt.current = [...t], Qt.current = "", _e(""), ke(!1), de == null || de();
  }, [t, Ge, de, s, ie]);
  ce(() => {
    var Je;
    if (!ie) return;
    const P = ((Je = Kt.current) == null ? void 0 : Je.ownerDocument) ?? document, Z = P.defaultView;
    if (!Z) return;
    const Ee = (Oe) => {
      var ct, _t;
      if (Oe.key !== "Escape" || zt.current) return;
      const st = P.activeElement, Mt = Oe.target;
      (ct = st == null ? void 0 : st.closest) != null && ct.call(st, "[data-search-edit]") || (_t = Mt == null ? void 0 : Mt.closest) != null && _t.call(Mt, "[data-search-edit]") || (Oe.preventDefault(), Oe.stopImmediatePropagation(), uo());
    };
    return Z.addEventListener("keydown", Ee, !0), () => Z.removeEventListener("keydown", Ee, !0);
  }, [ie, uo]);
  const on = ee((P) => {
    Zt.current = null;
    const Z = bn(P, _), Ee = Ge(Z);
    qe.current = Z, Ye.current = Ee, qt.current = Ee, gt.current = Z, Qt.current = "", He(Z), dt.current = !0, ht(Ee);
  }, [_, Ge]), Go = ee((P) => {
    if (zt.current) return;
    Zt.current = null;
    const Z = P.id;
    s === "morph" && (et.current = !0), Y.current = !1;
    const Ee = fe(Z);
    qe.current = [Z], Ye.current = Ee, qt.current = Ee, gt.current = [Z], Qt.current = "", He([Z]), ht(Ee), _e(""), ke(!1), vt([Z]), Me.current || Ne == null || Ne();
  }, [fe, vt, Ne, s]), un = (P) => {
    var Z, Ee, Je, Oe, st, Mt;
    if (!zt.current) {
      if (P.key === "Escape") {
        P.preventDefault(), uo();
        return;
      }
      if (P.key === "Tab") {
        if (he) {
          if (P.preventDefault(), i === "single" && ie) {
            Me.current = !0;
            const ct = (Z = pt.current) == null ? void 0 : Z.activateHighlighted();
            if (Me.current = !1, ct) {
              he(Pt.current ?? void 0);
              return;
            }
          }
          ie && Ve(!1, !0), he(Pt.current ?? void 0);
          return;
        }
        if (i === "single" && ie) {
          Me.current = !0;
          const ct = (Ee = pt.current) == null ? void 0 : Ee.activateHighlighted();
          if (Me.current = !1, ct) {
            Ne == null || Ne();
            return;
          }
        }
        ie && Ve(!1, !0), Ne == null || Ne();
        return;
      }
      if (Ae && P.key === "F2" && ie) {
        P.preventDefault(), P.stopPropagation(), (Je = pt.current) == null || Je.focusEditHighlighted();
        return;
      }
      if (Ae && P.key === "Enter" && P.altKey) {
        if (cn(P)) {
          P.preventDefault();
          return;
        }
        if (ie) {
          P.preventDefault(), P.stopPropagation(), (Oe = pt.current) == null || Oe.editHighlighted();
          return;
        }
      }
      if (P.key === "ArrowDown" || P.key === "ArrowUp") {
        if (P.preventDefault(), !ie) {
          B();
          return;
        }
        (st = pt.current) == null || st.moveHighlight(P.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (P.key === "Enter") {
        if (P.preventDefault(), P.stopPropagation(), cn(P) || ie && ((Mt = pt.current) != null && Mt.activateHighlighted())) return;
        Ve(!0, !0);
        return;
      }
    }
  }, fo = (P) => {
    var Je, Oe;
    if (zt.current) return;
    Zt.current = null;
    const Z = P.target.value, Ee = Ye.current;
    if (i === "multiple" && gt.current && qt.current === Ee) {
      const st = gt.current, Mt = Ge(st), ct = E ? Mt.toUpperCase() : Mt, _t = E ? Z.toUpperCase() : Z, vn = vy(_t, ct, st, (Sn) => br(Sn, n, o));
      if (vn.usable) {
        const Sn = Ue(vn.keys, st);
        Ye.current = Z, ht(Z), qt.current = Z, gt.current = Sn, Qt.current = vn.query, ie || (Y.current = !0, Xt.current = !1, ke(!0)), ir(Sn, qe.current) || (qe.current = Sn, He(Sn), (Je = pt.current) == null || Je.setSelection(Sn));
        return;
      }
    }
    if (qt.current = null, gt.current = null, Qt.current = "", Ye.current = Z, ht(Z), i === "single" && _e(Z), ie || (Y.current = !0, Xt.current = !1, ke(!0)), i === "multiple") {
      const st = Ue(
        bn(yy(E ? Z.toUpperCase() : Z, n, o), _),
        t
      );
      qe.current = st, He(st), (Oe = pt.current) == null || Oe.setSelection(st);
    }
  }, Mn = (P) => {
    var Ee, Je;
    if (zt.current) return;
    const Z = P == null ? void 0 : P.relatedTarget;
    if (!((Ee = Z == null ? void 0 : Z.closest) != null && Ee.call(Z, "[data-search-edit]") || (Je = Z == null ? void 0 : Z.closest) != null && Je.call(Z, "[data-search-edit-layer]")) && Y.current) {
      if (Xt.current) {
        Xt.current = !1;
        return;
      }
      Ve();
    }
  }, ho = ee((P) => {
    const Z = Pt.current ?? nt.current, Ee = Z ? Mo(Z) : { next: [], prev: [] }, Je = () => {
      var st;
      if (i === "single" && ie) {
        Me.current = !0;
        const Mt = (st = pt.current) == null ? void 0 : st.activateHighlighted();
        return Me.current = !1, !!Mt;
      }
      return !1;
    };
    if (he) {
      if (Je()) {
        he(Z ?? void 0);
        return;
      }
      ie && Ve(!1, !0), he(Z ?? void 0);
      return;
    }
    if (Je()) {
      Ne == null || Ne();
      const st = P ? Ee.prev[0] : Ee.next[0];
      st == null || st.focus();
      return;
    }
    ie && Ve(!1, !0), Ne == null || Ne();
    const Oe = P ? Ee.prev[0] : Ee.next[0];
    Oe == null || Oe.focus();
  }, [i, ie, he, Ve, Ne]), Xo = ee((P, Z) => {
    const Ee = te.get(P.id);
    if (!Ee)
      return /* @__PURE__ */ R(At, { children: [
        /* @__PURE__ */ p(Ki, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: P.label })
      ] });
    const Je = !!g && (o === "label" ? le.has(Ee.label.toLowerCase()) : g.has(Ie(Ee))), Oe = (h == null ? void 0 : h(Ee)) ?? Ee.badge ?? null;
    return /* @__PURE__ */ R(At, { children: [
      d ? /* @__PURE__ */ p(At, { children: d(Ee, Z.checked) }) : /* @__PURE__ */ R(At, { children: [
        Ee.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Ee.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Ee.label }),
        Oe && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Oe }),
        m == null ? void 0 : m(Ee)
      ] }),
      Je && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: x, "aria-label": x, children: /* @__PURE__ */ p(pd, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [te, g, le, o, Ie, h, d, m, x]), po = /* @__PURE__ */ p(
    $u,
    {
      ref: pt,
      mode: "inline",
      hideTrigger: !0,
      open: ie,
      onOpenChange: er,
      anchorRef: s === "morph" ? kn : re ? Ze : Kt,
      items: Ht,
      groups: r,
      query: $e,
      onSelect: Go,
      closeOnSelect: i === "single",
      selectedId: i === "single" && Fe[0] !== void 0 ? br(Fe[0], n, o) : void 0,
      multiple: i === "multiple" ? {
        selectedIds: Fe,
        mode: "live",
        onDraftChange: on,
        onToggle: en,
        onCommit: wy,
        max: W,
        disabledIds: ye,
        indicator: ve,
        groupToken: we
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: i === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (ze ?? "open") === "open",
      expandableGroups: r.length > 0 && ze === "accordion",
      groupExpandMode: "single",
      renderItem: Xo,
      editRecord: Ae ? (P) => {
        const Z = te.get(P.id);
        return Z ? f(Z) : void 0;
      } : void 0,
      onEditPendingChange: Xe,
      onEditExitTab: ho,
      emptyTitle: rn ? "Searching…" : Re,
      emptyHint: rn ? "Fetching matching records." : F,
      theme: be,
      panelWidth: V,
      panelMinWidth: q,
      keepAllRows: J,
      maxMenuHeight: Q,
      portalTarget: K
    }
  ), hn = s === "chip", Fn = s === "wrap", Qo = !hn && !Fn && re, Pr = !ie && !ft, qn = ie ? ot : ft, yn = {
    ref: Ot,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ie ? ot : hn ? t.join(", ") : ft,
    disabled: k,
    readOnly: w,
    placeholder: "",
    onFocus: B,
    onClick: B,
    onChange: fo,
    onBlur: Mn,
    onKeyDown: un,
    autoComplete: "off",
    spellCheck: !1,
    ...Ae ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, tr = ne(5, 7, ae), mo = ne(9, 12, ae), nr = ne(12, 14, ae);
  if (s === "button") {
    const P = (Oe) => un(Oe), Z = ie ? Fe : t, Ee = pl(Z, n, o, a, l), Je = !Ee;
    return /* @__PURE__ */ R(
      "div",
      {
        ref: Kt,
        "data-picker-field": !0,
        className: `relative ${A}`,
        style: L,
        onMouseDown: (Oe) => Oe.stopPropagation(),
        onContextMenu: (Oe) => {
          Oe.preventDefault(), Oe.stopPropagation();
        },
        children: [
          u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: u({ values: [...Z], items: n, display: Ee, open: ie, toggle: B }) }) : /* @__PURE__ */ R(
            Wt,
            {
              ref: nt,
              variant: "outline",
              theme: be === "dark" ? "dark" : "light",
              disabled: k,
              onClick: y ? void 0 : () => ie ? Ve() : B(),
              onKeyDown: P,
              "data-search-trigger": !0,
              "data-state": ie ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ie && !Wn,
              className: "w-full justify-between gap-2",
              children: [
                a === "chips" && Z.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: Z.map((Oe) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: fe(Oe)
                  },
                  Oe
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${Je ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Ee || v }),
                /* @__PURE__ */ p(Pn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          po
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      da,
      {
        expanded: ie,
        collapsedWidth: xe,
        expandedWidth: I,
        rootRef: Kt,
        "data-picker-field": !0,
        className: A,
        style: L,
        trigger: u ? u({ values: [...t], items: n, display: ft, open: ie, toggle: B }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ R(
            "button",
            {
              type: "button",
              disabled: k,
              tabIndex: ie ? -1 : 0,
              onClick: B,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${tr}px ${mo}px`, fontSize: nr },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: ft || v }),
                /* @__PURE__ */ p(Pn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ R("div", { ref: kn, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...yn,
              tabIndex: ie ? 0 : -1,
              className: `${Xn("sm")} h-full w-full`
            }
          ),
          po
        ] })
      }
    );
  const pr = hn ? ne(5, 7, ae) : 0, Vn = hn ? ne(9, 12, ae) : 0;
  return y ? /* @__PURE__ */ p(
    "div",
    {
      ref: Kt,
      "data-picker-field": !0,
      className: `relative ${hn ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Fn ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${A}`,
      style: hn ? { padding: `${pr}px ${Vn}px`, fontSize: ne(12, 14, ae), ...L } : L,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: ft,
          className: hn ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ R(
    "div",
    {
      ref: Kt,
      "data-picker-field": !0,
      className: `relative ${hn ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Fn ? "flex min-h-[1lh] w-full" : Qo ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${A}`,
      style: hn ? { padding: `${pr}px ${Vn}px`, fontSize: nr, ...L } : L,
      onMouseDown: (P) => P.stopPropagation(),
      onContextMenu: (P) => {
        P.preventDefault(), P.stopPropagation();
      },
      onAuxClick: B,
      children: [
        hn && u ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: u({ values: [...t], items: n, display: ft, open: ie, toggle: B }) }) : Fn ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ R("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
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
                ...yn,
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
        ) : Qo ? /* @__PURE__ */ p(
          "input",
          {
            ...yn,
            placeholder: v,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ R(At, { children: [
          a === "chips" && !ie ? /* @__PURE__ */ R("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            t.map((P) => /* @__PURE__ */ p(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: fe(P)
              },
              P
            )),
            t.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: v })
          ] }) : /* @__PURE__ */ p(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${hn ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${Pr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: qn || v
            }
          ),
          /* @__PURE__ */ p(
            "input",
            {
              ...yn,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: hn ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Vn, paddingRight: Vn + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        hn && /* @__PURE__ */ p(Pn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        po
      ]
    }
  );
}
const mn = "all", io = "All columns", fa = 1, ky = "glide-column-view:v1";
function ha(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const r of t) {
    if (!r || typeof r.key != "string") continue;
    const o = r.key.trim();
    !o || e.has(o) || (e.add(o), n.push({
      ...r,
      key: o,
      label: r.label && r.label.trim() ? r.label : o
    }));
  }
  return n;
}
function so(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return;
  const e = {};
  let n = !1;
  for (const [r, o] of Object.entries(t)) {
    if (!r || typeof o != "number" || !Number.isFinite(o)) continue;
    const i = Math.max(40, Math.round(o));
    e[r] = i, n = !0;
  }
  return n ? e : void 0;
}
function Fi(t) {
  return {
    mode: t.mode,
    order: [...t.order],
    visible: t.visible ? [...t.visible] : null,
    frozen: [...t.frozen],
    ...t.widths ? { widths: { ...t.widths } } : {}
  };
}
function ml(t) {
  const e = ha(t);
  if (!e.some((o) => o.defaultVisible === !1 && !o.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((o) => o.locked || o.defaultVisible !== !1).map((o) => o.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((o) => o.key), visible: r, frozen: [] };
}
function In(t, e, n) {
  const r = ha(t), o = new Map(r.map((S) => [S.key, S])), i = r.map((S) => S.key), s = new Set(i), a = r.filter((S) => S.locked).map((S) => S.key), l = new Set(a), c = new Set(r.filter((S) => S.identity && !S.locked).map((S) => S.key)), u = e ?? (n == null ? void 0 : n.defaultLayout) ?? ml(r), d = (S, T, A, L, V) => {
    const q = i.filter((re) => !l.has(re)), G = q.filter((re) => L.includes(re) && c.has(re)), J = q.filter((re) => !G.includes(re)), Q = [...a, ...G, ...J], K = [...Q];
    return gl(
      r,
      o,
      a,
      c,
      K,
      Q,
      G,
      { mode: S, order: [], visible: null, frozen: G, ...V ? { widths: V } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const S = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((A) => typeof A == "string") : [], T = so(u == null ? void 0 : u.widths);
    return d("all", [], null, S, T);
  }
  const f = Array.isArray(u.order) ? u.order.filter((S) => typeof S == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((S) => typeof S == "string") : [], m = Array.isArray(u.frozen) ? u.frozen.filter((S) => typeof S == "string") : [], g = so(u.widths), x = /* @__PURE__ */ new Set([...f, ...h]), v = [], y = /* @__PURE__ */ new Set();
  for (const S of f)
    s.has(S) && !y.has(S) && (v.push(S), y.add(S));
  for (const S of h)
    s.has(S) && !y.has(S) && (v.push(S), y.add(S));
  for (const S of i)
    y.has(S) || (v.push(S), y.add(S), x.has(S) || x.add(S));
  const w = /* @__PURE__ */ new Set();
  for (const S of h) s.has(S) && w.add(S);
  for (const S of a) w.add(S);
  if (w.size === 0)
    return In(r, ml(r));
  const k = /* @__PURE__ */ new Set();
  for (const S of m)
    c.has(S) && w.has(S) && k.add(S);
  const C = Sy(v, a, w, k, c), N = C.filter((S) => w.has(S)), D = C.filter((S) => k.has(S) && w.has(S) && !l.has(S)), E = C;
  return gl(
    r,
    o,
    a,
    c,
    N,
    E,
    D,
    {
      mode: "custom",
      order: E,
      visible: N,
      frozen: D,
      ...g ? { widths: g } : {}
    }
  );
}
function Sy(t, e, n, r, o) {
  const i = e.filter((d) => n.has(d)), s = new Set(i), a = t.filter((d) => r.has(d) && o.has(d) && n.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    o.has(d) && n.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...i, ...a]), u = t.filter((d) => !c.has(d));
  return [...i, ...a, ...u];
}
function gl(t, e, n, r, o, i, s, a) {
  const l = new Set(o), c = new Set(s), u = new Set(n), d = i.map((v, y) => {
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
function Kb(t, e) {
  const n = so(e);
  return {
    mode: "custom",
    order: t.layout.mode === "custom" && t.layout.order.length > 0 ? [...t.layout.order] : t.ordered.map((r) => r.spec.key),
    visible: [...t.visibleKeys],
    frozen: [...t.frozenKeys],
    ...n ? { widths: n } : {}
  };
}
function Yo(t, e, n, r, o) {
  return In(t, {
    mode: "custom",
    order: e,
    visible: n,
    frozen: r,
    ...o ? { widths: o } : {}
  }).layout;
}
function Uo(t) {
  return t.layout.mode === "custom" && t.layout.order.length > 0 ? [...t.layout.order] : t.ordered.map((e) => e.spec.key);
}
function Hb(t, e, n, r) {
  const o = In(e, t), i = o.ordered.find((u) => u.spec.key === n);
  if (!i) return o.layout;
  if (i.spec.locked && r !== !0) return t ?? o.layout;
  const s = r ?? !i.visible;
  if (s === i.visible || !s && o.visibleKeys.length <= 1) return t ?? o.layout;
  const a = new Set(o.visibleKeys);
  s ? a.add(n) : a.delete(n);
  const l = Uo(o), c = l.filter((u) => a.has(u));
  return Yo(e, l, c, o.frozenKeys, t == null ? void 0 : t.widths);
}
function _b(t, e, n) {
  const r = In(e, t), o = new Set(n), i = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && o.has(c.spec.key) && (i.add(c.spec.key), s = !0);
  if (!s) return t ?? r.layout;
  const a = Uo(r), l = a.filter((c) => i.has(c));
  return Yo(e, a, l, r.frozenKeys, t == null ? void 0 : t.widths);
}
function Cy(t, e) {
  const n = In(e, t);
  return In(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...n.frozenKeys],
    ...t != null && t.widths ? { widths: t.widths } : {}
  }).layout;
}
function Ny(t) {
  const e = new Set(t.lockedKeys), n = new Set(t.frozenKeys), r = [], o = [], i = [];
  for (const a of t.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : n.has(l) ? o.push(a) : i.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), o.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: o }), i.length > 0 && s.push({ zone: "rest", label: "Columns", columns: i }), s;
}
function Lo(t, e) {
  return t.ordered.find((r) => r.spec.key === e) ? t.lockedKeys.includes(e) ? "locked" : t.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function ao(t, e) {
  const n = Lo(t, e);
  if (!n) return [];
  if (n === "locked") return [...t.lockedKeys];
  const r = new Set(t.lockedKeys), o = new Set(t.frozenKeys), i = Uo(t);
  return n === "frozen" ? i.filter((s) => o.has(s)) : i.filter((s) => !r.has(s) && !o.has(s));
}
function My(t, e, n) {
  if (!e || !n || e === n) return -1;
  const r = Lo(t, e), o = Lo(t, n);
  if (!r || r !== o || r === "locked") return -1;
  const i = ao(t, e), s = i.indexOf(e), a = i.indexOf(n);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function Ey(t, e, n) {
  const r = ao(t, e), o = r.indexOf(e);
  return o < 0 || n < 0 || n >= r.length || o === n ? 0 : n > o ? 1 : -1;
}
function Ty(t, e, n, r) {
  const o = In(e, t);
  if (!n || !r || n === r) return t ?? o.layout;
  const i = Lo(o, n), s = Lo(o, r);
  if (!i || i !== s || i === "locked") return t ?? o.layout;
  const a = ao(o, n), l = a.indexOf(n), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return t ?? o.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, n);
  const d = new Set(o.lockedKeys), f = new Set(o.frozenKeys);
  let h = 0;
  const m = Uo(o).map((v) => (i === "frozen" ? f.has(v) : !d.has(v) && !f.has(v)) ? u[h++] : v), g = new Set(o.visibleKeys), x = m.filter((v) => g.has(v));
  return Yo(e, m, x, o.frozenKeys, t == null ? void 0 : t.widths);
}
function jb(t, e, n, r) {
  const o = In(e, t), i = o.ordered.find((c) => c.spec.key === n);
  if (!i || i.spec.locked) return t ?? o.layout;
  const s = ao(o, n), a = s.indexOf(n), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? t ?? o.layout : Ty(t, e, n, s[l]);
}
function Wb(t, e, n, r) {
  const o = In(e, t), i = o.ordered.find((l) => l.spec.key === n);
  if (!i || !i.spec.identity || i.spec.locked || !i.visible || i.frozen === r) return t ?? o.layout;
  const s = new Set(o.frozenKeys);
  r ? s.add(n) : s.delete(n);
  const a = Uo(o);
  return Yo(e, a, o.visibleKeys, [...s], t == null ? void 0 : t.widths);
}
function qb(t, e) {
  const n = In(e, t), r = ha(e).map((s) => s.key), o = new Set(n.visibleKeys), i = r.filter((s) => o.has(s));
  return Yo(e, r, i, n.frozenKeys, t == null ? void 0 : t.widths);
}
function Ay() {
  return {
    id: mn,
    name: io,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Ry(t) {
  return [Ay(), ...t.presets.map((e) => ({ ...e, layout: Fi(e.layout) }))];
}
function Iy(t) {
  return Ry({ presets: [...t] });
}
let yl = 0;
function $y(t) {
  const e = new Set(t.presets.map((r) => r.id));
  let n;
  do
    yl += 1, n = `preset-${Date.now().toString(36)}-${yl.toString(36)}`;
  while (e.has(n));
  return n;
}
function Dy(t, e, n = {}) {
  const r = t.trim();
  if (!r) return "Enter a preset name.";
  const o = r.toLowerCase();
  if (o === io.toLowerCase())
    return `“${io}” is reserved for the built-in view.`;
  if (!n.allowExistingUpdate) {
    const i = e.find((s) => s.id !== n.excludeId && s.name.trim().toLowerCase() === o);
    if (i) return `A preset named “${i.name}” already exists.`;
  }
  return null;
}
function Vb(t, e, n, r) {
  const o = e.trim();
  if (!o || o.toLowerCase() === io.toLowerCase())
    return { store: t, preset: null };
  const i = o.toLowerCase(), s = t.presets.find((u) => u.name.trim().toLowerCase() === i), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== mn && !t.presets.some((u) => u.id === r) ? r : $y(t)),
    name: o,
    layout: Fi(n)
  }, c = s ? t.presets.map((u) => u.id === s.id ? l : u) : [...t.presets, l];
  return { store: { ...t, presets: c }, preset: l };
}
function Yb(t, e, n) {
  const r = n.trim();
  if (!r || e === mn || r.toLowerCase() === io.toLowerCase()) return t;
  const o = t.presets.find((s) => s.id === e);
  if (!o) return t;
  const i = r.toLowerCase();
  return t.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === i) || o.name === r ? t : { ...t, presets: t.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Ub(t, e) {
  return e === mn || !t.presets.some((n) => n.id === e) ? t : {
    ...t,
    presets: t.presets.filter((n) => n.id !== e),
    activePresetId: t.activePresetId === e ? null : t.activePresetId
  };
}
function Jb(t, e, n) {
  if (e === mn) {
    const i = Cy(t.layout, n);
    return { ...t, layout: vl(i), activePresetId: mn };
  }
  const r = t.presets.find((i) => i.id === e);
  if (!r) return t;
  const o = In(n, r.layout).layout;
  return { ...t, layout: vl(o), activePresetId: e };
}
function vl(t) {
  const { widths: e, ...n } = t;
  return n;
}
function Ly(t) {
  if (!t || t.builtin) return;
  const e = so(t.layout.widths);
  return e ? { ...e } : void 0;
}
function Py(t, e) {
  if (!t && !e) return !0;
  if (!t || !e) return !1;
  const n = Object.keys(t), r = Object.keys(e);
  if (n.length !== r.length) return !1;
  for (const o of n) if (t[o] !== e[o]) return !1;
  return !0;
}
function bl(t) {
  return JSON.stringify({
    mode: t.mode,
    order: t.mode === "all" ? [] : t.order,
    visible: t.mode === "all" ? null : t.visible,
    frozen: t.frozen
  });
}
function Gb(t, e, n, r) {
  const o = t.layout;
  if (o.mode === "all") return mn;
  const i = bl(o), s = so(r);
  for (const a of e) {
    if (a.builtin || a.id === mn) continue;
    const l = In(n, a.layout).layout;
    if (l.mode === "custom" && bl(l) === i && Py(Ly(a), s))
      return a.id;
  }
  return null;
}
function zy(t, e) {
  const n = e.trim().toLowerCase();
  return n ? t.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(n)) : [...t];
}
function Xb(t) {
  var r;
  const e = [], n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const i = ((r = o.group) == null ? void 0 : r.trim()) || "Columns";
    let s = n.get(i);
    s || (s = { group: i, columns: [] }, n.set(i, s), e.push(s)), s.columns.push(o);
  }
  return e;
}
const $s = () => ({
  version: fa,
  layout: null,
  activePresetId: null,
  presets: []
});
function Qb() {
  return $s();
}
function xl(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t, n = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!n) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], o = n === "all" ? [] : r(e.order), i = n === "all" ? null : r(e.visible), s = r(e.frozen), a = so(e.widths);
  return n === "custom" && !Array.isArray(e.visible) ? null : {
    mode: n,
    order: o,
    visible: i,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function Zb(t) {
  let e = t;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch {
      return $s();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return $s();
  const n = e, r = xl(n.layout), o = [], i = /* @__PURE__ */ new Set([mn]);
  if (Array.isArray(n.presets))
    for (const l of n.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || i.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === io.toLowerCase()) continue;
      const u = xl(c.layout);
      u && (i.add(c.id), o.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = n.activePresetId, a = typeof s == "string" && (s === mn || o.some((l) => l.id === s)) ? s : null;
  return { version: fa, layout: r, activePresetId: a, presets: o };
}
function ex(t) {
  const e = {
    version: fa,
    layout: t.layout ? Fi(t.layout) : null,
    activePresetId: t.activePresetId ?? null,
    presets: t.presets.map((n) => ({ id: n.id, name: n.name, layout: Fi(n.layout) }))
  };
  return JSON.stringify(e);
}
function tx(t) {
  var i, s;
  const e = (a) => encodeURIComponent(a || ""), n = e(((i = t.userId) == null ? void 0 : i.trim()) || "local"), r = e(((s = t.projectId) == null ? void 0 : s.trim()) || "none"), o = e(t.gridKey.trim());
  return `${ky}:${n}:${r}:${o}`;
}
function nx(t, e, n) {
  if (!t || e.length === 0 || n.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(t[0]))), o = Math.max(0, Math.min(e.length - 1, Math.trunc(t[1]))), i = Math.min(r, o), s = Math.max(r, o), a = new Set(e.slice(i, s + 1)), l = [];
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
function rx(t) {
  return (t == null ? void 0 : t.selectable) !== !1;
}
function ox(t, e) {
  return { ...t, selectable: e };
}
function Oy({
  model: t,
  query: e,
  onQueryChange: n
}) {
  const { resolved: r, moveColumn: o, reorderColumn: i } = t, s = M(null), a = je(() => new Set(r.lockedKeys), [r.lockedKeys]), l = je(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = je(() => Ny(r), [r]), f = je(() => {
    if (!e.trim()) return d;
    const S = new Set(
      zy(r.ordered.map((T) => T.spec), e).map((T) => T.key)
    );
    return d.map((T) => ({ ...T, columns: T.columns.filter((A) => S.has(A.spec.key)) })).filter((T) => T.columns.length > 0);
  }, [d, r.ordered, e]), h = ee((E, S) => {
    if (a.has(E)) return !1;
    const T = ao(r, E), A = T.indexOf(E), L = A + S;
    return A >= 0 && L >= 0 && L < T.length;
  }, [a, r]), m = M(/* @__PURE__ */ new Map()), g = M(/* @__PURE__ */ new Map()), x = ee((E) => m.current.get(E) ?? null, []), [v, y] = se(null), w = ee((E, S) => {
    if (i) {
      i(E, S);
      return;
    }
    const T = My(r, E, S);
    T < 0 || y({ key: E, targetIndex: T, lastLayout: null, lastIndex: null });
  }, [i, r]);
  ce(() => {
    if (!v || v.lastLayout === r.layout) return;
    const S = ao(r, v.key).indexOf(v.key);
    if (S < 0) {
      y(null);
      return;
    }
    if (v.lastIndex !== null && S === v.lastIndex) {
      y(null);
      return;
    }
    const T = Ey(r, v.key, v.targetIndex);
    if (T === 0) {
      y(null);
      return;
    }
    y({ ...v, lastLayout: r.layout, lastIndex: S }), o(v.key, T);
  }, [v, r, o]);
  const [k, C] = se(null);
  ce(() => {
    if (!k) return;
    const E = g.current.get(k);
    if (!E) {
      C(null);
      return;
    }
    E.focus({ preventScroll: !0 }), C(null);
  }, [k, r.visibleKeys]);
  const N = je(() => f.flatMap(
    (E) => E.columns.map((S) => ({
      key: S.spec.key,
      zone: E.zone,
      draggable: !a.has(S.spec.key)
    }))
  ), [f, a]), D = iy({
    rows: N,
    rowElement: x,
    onReorder: w
  });
  return /* @__PURE__ */ R("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ R("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ p(No, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ p(
          "input",
          {
            ref: s,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (E) => n(E.target.value),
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
              var E;
              n(""), (E = s.current) == null || E.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ p($r, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ p(
          Wt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ p(vi, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ p(
          Wt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.resetOrder(),
            icon: /* @__PURE__ */ p(eo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        t.canResetWidths && /* @__PURE__ */ p(
          Wt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => t.resetWidths(),
            icon: /* @__PURE__ */ p(eo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: f.length === 0 ? /* @__PURE__ */ p("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((E) => /* @__PURE__ */ R(Tt.Fragment, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              "data-glide-zone": E.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: E.label
            }
          ),
          E.columns.map((S) => {
            const T = S.spec.key, A = S.spec.label, L = S.visible, V = a.has(T), q = l.has(T), G = L && c <= 1, J = D.draggingKey === T;
            return /* @__PURE__ */ R(
              "div",
              {
                ref: (Q) => {
                  Q ? m.current.set(T, Q) : m.current.delete(T);
                },
                "data-glide-order-row": T,
                "data-glide-column-row": T,
                "data-column-zone": E.zone,
                "data-column-visible": L ? "true" : "false",
                "data-dragging": J ? "true" : void 0,
                "data-drop-target": D.draggingKey && D.overKey === T ? "true" : void 0,
                style: D.rowStyle(T),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${J ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : L ? "" : "opacity-60"}`,
                children: [
                  V ? /* @__PURE__ */ p("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ p(
                    ny,
                    {
                      ref: (Q) => {
                        Q ? g.current.set(T, Q) : g.current.delete(T);
                      },
                      label: A,
                      ...D.gripProps(T),
                      onKeyDown: (Q) => {
                        if (Q.key !== "ArrowUp" && Q.key !== "ArrowDown") return;
                        Q.preventDefault(), Q.stopPropagation();
                        const K = Q.key === "ArrowUp" ? -1 : 1;
                        h(T, K) && (o(T, K), C(T));
                      }
                    }
                  ),
                  V ? /* @__PURE__ */ R("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ p("span", { className: "truncate", title: A, children: A }),
                    S.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: S.spec.group })
                  ] }) : /* @__PURE__ */ p(
                    tc,
                    {
                      variant: "plain",
                      checked: L,
                      disabled: G,
                      onChange: (Q) => t.toggleColumn(T, Q),
                      label: /* @__PURE__ */ R("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ p("span", { className: `truncate ${L ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: A, children: A }),
                        S.spec.group && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: S.spec.group }),
                        !L && /* @__PURE__ */ p("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  V ? /* @__PURE__ */ R("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ p(md, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : S.spec.identity && /* @__PURE__ */ p(
                    Wt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: q,
                      disabled: !L,
                      onClick: () => t.setFrozen(T, !q),
                      "aria-label": q ? `Unfreeze ${A}` : `Freeze ${A}`,
                      title: q ? `Unfreeze ${A}` : `Freeze ${A}`,
                      children: q ? /* @__PURE__ */ p(gd, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ p(yd, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              T
            );
          })
        ] }, E.zone))
      }
    )
  ] });
}
function Lu(t) {
  const e = Iy(t.presets), n = t.resolved.layout;
  let r = t.activePresetId ?? null;
  r === mn && n.mode !== "all" && (r = null), r === null && n.mode === "all" && (r = mn);
  const o = r ? e.find((i) => i.id === r) ?? null : null;
  return o ? { presets: e, activeId: o.id, label: o.name } : { presets: e, activeId: null, label: "Custom" };
}
function Fy(t, e, n) {
  const r = t.trim(), o = r.toLowerCase(), i = e.find((s) => s.builtin && s.name.trim().toLowerCase() === o);
  return i && i.id !== mn ? `“${i.name}” is reserved for the built-in view.` : Dy(r, e, { excludeId: n });
}
function By({ open: t, onClose: e, model: n, theme: r }) {
  const o = nn(), i = r ?? (o == null ? void 0 : o.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = n, [d, f] = se(""), [h, m] = se(!1), g = M(null), x = M(0), v = je(
    () => Lu(n),
    [n.resolved, n.presets, n.activePresetId]
  ), y = a.hiddenCount, w = a.visibleKeys.length, k = je(
    () => v.presets.map((L) => ({
      id: L.id,
      name: L.name,
      builtin: !!L.builtin
    })),
    [v.presets]
  );
  ce(() => {
    t && (f(""), m(!1), g.current = null);
  }, [t]);
  const C = ee((L) => {
    m(L), L || (g.current = null);
  }, []), N = ee((L) => {
    n.applyPreset(L);
  }, [n]), D = ee(() => {
    x.current += 1;
    const L = `draft-view-${Date.now().toString(36)}-${x.current}`;
    return g.current = L, L;
  }, []), E = ee((L, V) => {
    const q = v.presets.find((Q) => Q.id === L);
    if (q && (q.builtin || q.id === mn))
      return "Built-in views cannot be renamed.";
    const G = L === g.current && !q, J = Fy(V, v.presets, G ? null : L);
    if (J) return J;
    G ? (g.current = null, n.savePreset(V.trim())) : n.renamePreset(L, V.trim());
  }, [v.presets, n]), S = ee((L) => {
    const V = v.presets.find((q) => q.id === L);
    !V || V.builtin || L === mn || n.deletePreset(L);
  }, [v.presets, n]), T = /* @__PURE__ */ R(bs, { children: [
    /* @__PURE__ */ p(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": y,
        children: y > 0 ? `${y} hidden · ${w} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ p(sr, { variant: "hero", onClick: e, children: "Done" })
  ] }), A = /* @__PURE__ */ R(
    Wt,
    {
      variant: "subtle",
      size: "minimal",
      theme: i,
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
    Ai,
    {
      open: t,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ p(Tl, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: T,
      children: /* @__PURE__ */ R("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ p("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ p(
            Gf,
            {
              open: h,
              onClose: C,
              items: k,
              activeId: v.activeId ?? "",
              onSelect: N,
              onRename: E,
              onDelete: S,
              onCreate: D,
              closeOnSelect: !0,
              theme: i,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: A
            }
          )
        ] }),
        /* @__PURE__ */ p(
          Oy,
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
function wl() {
  const t = Wo(Ys());
  return /* @__PURE__ */ p(kt.Separator, { className: t.separator });
}
function ix({
  model: t,
  extraItems: e,
  reveal: n = !1,
  compact: r = !1,
  theme: o,
  align: i = "left",
  presenceAnchor: s,
  className: a = "",
  label: l = "View columns",
  testId: c
}) {
  const u = nn(), d = o ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, m] = se(!1), [g, x] = se(!1), v = M(null), { resolved: y, canResetWidths: w } = t, k = y.hiddenCount, C = je(
    () => Lu(t),
    [t.resolved, t.presets, t.activePresetId]
  ), N = C.presets, D = C.activeId, E = k > 0 ? /* @__PURE__ */ p(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, S = k > 0 ? `${l} — ${k} hidden` : l, T = ee(() => {
    m(!1), x(!0);
  }, []), A = ee(() => {
    var q;
    const V = (q = v.current) == null ? void 0 : q.querySelector('button, [role="button"]');
    V == null || V.focus(), T();
  }, [T]), L = n ? /* @__PURE__ */ R(
    Wt,
    {
      theme: f,
      variant: "subtle",
      title: S,
      "aria-label": S,
      icon: /* @__PURE__ */ p(vi, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ R(
    Wt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: S,
      "aria-label": S,
      icon: /* @__PURE__ */ p(vi, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        E,
        /* @__PURE__ */ p(Pn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ R("span", { ref: v, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ R(
      Vo,
      {
        open: h,
        onOpenChange: m,
        width: "w-64",
        theme: d,
        align: i,
        trigger: L,
        children: [
          /* @__PURE__ */ p(
            jr,
            {
              onClick: A,
              icon: /* @__PURE__ */ p(Tl, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ R("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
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
              icon: /* @__PURE__ */ p(vi, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ p(
            jr,
            {
              onClick: () => {
                t.resetOrder(), w && t.resetWidths(), m(!1);
              },
              icon: /* @__PURE__ */ p(eo, { className: "w-3.5 h-3.5 shrink-0" }),
              children: w ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ p(wl, {}),
          /* @__PURE__ */ p(dc, { id: "glide-column-views", label: "Column views", width: "w-64", children: N.map((V) => {
            const q = D === V.id;
            return /* @__PURE__ */ p(
              jr,
              {
                selected: q,
                onClick: () => {
                  t.applyPreset(V.id), m(!1);
                },
                trailing: q ? /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: V.name
              },
              V.id
            );
          }) }),
          e ? /* @__PURE__ */ R(At, { children: [
            /* @__PURE__ */ p(wl, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ p(
      By,
      {
        open: g,
        onClose: () => x(!1),
        model: t,
        theme: f
      }
    )
  ] });
}
function Po(t) {
  return `${t.rowKey}\0${t.colKey}`;
}
function Ds(t) {
  const e = /* @__PURE__ */ new Map(), n = [...t.rowKeys], r = t.columns.map((a) => ({ ...a })), o = t.locked, i = new Set(n), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: t.revision,
    rowKeys: n,
    columns: r,
    ...o !== void 0 ? { locked: o } : {},
    readValue(a, l) {
      const c = Po({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = i.has(a) && s.has(l) ? t.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function Hr(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = Po(n);
    e.has(r) && e.delete(r), e.set(r, n);
  }
  return [...e.values()];
}
function Pu(t, e) {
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
  const r = e.rowKeys.indexOf(t.start.rowKey), o = e.columns.findIndex((c) => c.key === t.start.colKey);
  if (r < 0 || o < 0) return [];
  const i = Math.max(...t.values.map((c) => c.length)), s = t.rows !== void 0 ? Math.max(0, Math.trunc(t.rows)) : t.values.length, a = t.cols !== void 0 ? Math.max(0, Math.trunc(t.cols)) : i;
  if (s === 0 || a === 0) return [];
  const l = [];
  for (let c = 0; c < s; c++) {
    const u = r + c;
    if (u >= e.rowKeys.length) continue;
    const d = t.values[c % t.values.length] ?? [], f = d.length || 1;
    for (let h = 0; h < a; h++) {
      const m = o + h, g = e.columns[m];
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
function Ky(t) {
  const e = t.drafts.map((s) => s.target), n = e.filter((s) => s.status === "valid"), r = e.filter((s) => s.status === "invalid"), o = e.filter((s) => s.status === "protected"), i = t.batchError === null && r.length === 0 && n.length > 0;
  return {
    kind: t.kind,
    revision: t.revision,
    targets: e,
    validTargets: n,
    invalidTargets: r,
    protectedTargets: o,
    diagnostics: t.diagnostics,
    batchError: t.batchError,
    ok: i
  };
}
function zu(t, e, n, r, o = (i) => e.readValue(i.rowKey, i.colKey)) {
  const i = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = Hr(t);
  for (const f of l) {
    const h = Po(f), m = o(f), g = s.get(f.colKey), x = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      key: h,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: m,
      status: "valid"
    };
    if (!i.has(f.rowKey) || !g) {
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
        const C = typeof w == "boolean" ? "protected" : w.code ?? "protected", N = typeof w == "boolean" ? "This cell is protected." : w.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...x, status: "protected", code: C, message: N } });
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
  const u = Ky(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return n.preview && d.length > 0 && u.batchError === null && (u.preview = n.preview(u, d)), u;
}
function Hy(t, e, n = {}) {
  const r = Ds(e), o = Pu(t, r);
  return zu(o, r, n, t.kind, (i) => r.readValue(i.rowKey, i.colKey));
}
function Ou(t) {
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
function sx(t, e, n) {
  var o;
  const r = Hy(t, e, n);
  return r.ok ? (n.commit(Ou(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((o = r.diagnostics[0]) == null ? void 0 : o.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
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
function _y(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function ax(t, e) {
  let n = Ds(t);
  const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? hs(n.revision, i ?? "edit") : zu(
    [...r.values()],
    n,
    e,
    i ?? "edit",
    (x) => n.readValue(x.rowKey, x.colKey)
  ), u = (x) => {
    const v = [];
    for (const y of x.targets)
      y.status !== "protected" && v.push(y.key);
    return v;
  }, d = (x) => {
    var y;
    const v = u(x);
    return _y(v, s) ? s : (s = v, (y = e.onDirtyChange) == null || y.call(e, [...v]), v);
  }, f = () => {
    for (const x of [...o]) x();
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
      return o.add(x), () => {
        o.delete(x);
      };
    },
    stage(x) {
      if (l.status === "committed" || l.status === "cancelled")
        throw new Error("Edit session is finished.");
      const v = Pu(x, n);
      for (const y of v) {
        const w = Po(y);
        r.has(w) && r.delete(w), r.set(w, y);
      }
      return i = i === null || i === x.kind ? x.kind : "mixed", m();
    },
    remove(x) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Po(x)) ? !1 : (m(), !0);
    },
    refresh(x) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (n = Ds(x), m("editing", null));
    },
    confirm(x) {
      var V, q;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const v = l.plan;
      if (v.invalidTargets.length > 0 || v.batchError !== null) return g("invalid");
      if (v.validTargets.length === 0) return g("empty");
      const y = v.validTargets.map((G) => ({ rowKey: G.rowKey, colKey: G.colKey })), w = (G, J, Q = y, K) => ({
        kind: G,
        message: J,
        targets: Q,
        expectedRevision: n.revision,
        ...K !== void 0 ? { actualRevision: K } : {}
      });
      let k, C = !1;
      try {
        k = x ?? ((V = e.getSnapshot) == null ? void 0 : V.call(e));
      } catch {
        C = !0;
      }
      if (!k) {
        const G = w(
          "unavailable",
          C ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), J = l.status === "stale" && l.conflict ? l.conflict : G;
        return l = { ...l, status: "stale", conflict: J }, f(), { ok: !1, reason: "conflict", conflict: J, plan: v };
      }
      const N = new Set(k.rowKeys), D = new Map(k.columns.map((G) => [G.key, G]));
      if (k.locked) {
        const G = w("locked", "This version is locked.", y, k.revision);
        return l = { ...l, status: "stale", conflict: G }, f(), { ok: !1, reason: "conflict", conflict: G, plan: v };
      }
      const E = [], S = [], T = [];
      for (const G of v.validTargets) {
        const J = { rowKey: G.rowKey, colKey: G.colKey }, Q = D.get(G.colKey);
        if (!N.has(G.rowKey) || !Q) {
          E.push(J);
          continue;
        }
        if (Q.editable === !1) {
          S.push(J);
          continue;
        }
        if (e.canEdit) {
          let re;
          try {
            re = e.canEdit(J, k);
          } catch {
            re = !1;
          }
          if (!(typeof re == "boolean" ? re : re.allowed)) {
            S.push(J);
            continue;
          }
        }
        const K = k.readValue(G.rowKey, G.colKey);
        Object.is(K, G.baseline) || T.push(J);
      }
      let A = null;
      if (E.length > 0 ? A = w("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", E, k.revision) : S.length > 0 ? A = w("permission", "Some target cells are no longer editable.", S, k.revision) : T.length > 0 ? A = w("baseline", "The underlying values changed since this edit began.", T, k.revision) : k.revision !== n.revision && (A = w("revision", "The grid changed since this edit began. Review the refreshed draft.", y, k.revision)), A)
        return l = { ...l, status: "stale", conflict: A }, f(), { ok: !1, reason: "conflict", conflict: A, plan: v };
      const L = Ou(v);
      a = !0;
      try {
        e.commit(L);
      } catch (G) {
        a = !1;
        const J = G instanceof Error ? G.message : String(G);
        return l = { ...l, error: J }, f(), { ok: !1, reason: "commit-failed", error: J, plan: v };
      }
      return a = !1, s = [], (q = e.onDirtyChange) == null || q.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: L, plan: v };
    },
    cancel() {
      var v;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), i = null;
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
const jy = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Wy(t) {
  return !!t && typeof t == "object" && typeof t.has == "function";
}
function mi(t, e) {
  const n = [];
  if (!Wy(t)) {
    if (Array.isArray(t))
      for (const r of t)
        Number.isInteger(r) && r >= 0 && r < e && n.push(r);
    return n;
  }
  for (const r of t)
    Number.isInteger(r) && r >= 0 && r < e && n.push(r);
  return n;
}
function gi(t, e, n, r) {
  const o = [...new Set(t)].sort((a, l) => a - l), i = [];
  let s = 0;
  for (; s < o.length; ) {
    let a = s;
    for (; a + 1 < o.length && o[a + 1] === o[a] + 1; ) a++;
    const l = o[s], c = o[a] - o[s] + 1;
    e === "rows" ? i.push({ x: 0, y: l, width: r, height: c }) : i.push({ x: l, y: 0, width: c, height: n }), s = a + 1;
  }
  return i;
}
function qy(t, e, n) {
  if (!t || e <= 0 || n <= 0) return [];
  const r = [];
  if ("ranges" in t) {
    for (const i of t.ranges ?? []) r.push(i);
    r.push(...gi(mi(t.rows, e), "rows", e, n)), r.push(...gi(mi(t.columns, n), "columns", e, n));
  } else {
    const i = t, s = i.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...gi(mi(i.rows, e), "rows", e, n)), r.push(...gi(mi(i.columns, n), "columns", e, n));
  }
  const o = [];
  for (const i of r) {
    const s = Math.max(0, Math.trunc(i.x)), a = Math.max(0, Math.trunc(i.y)), l = Math.min(n, Math.trunc(i.x) + Math.trunc(i.width)) - s, c = Math.min(e, Math.trunc(i.y) + Math.trunc(i.height)) - a;
    l > 0 && c > 0 && o.push({ x: s, y: a, width: l, height: c });
  }
  return o;
}
function* Fu(t, e) {
  const n = e.rowKeys.length, r = e.columns.length, o = qy(t, n, r);
  if (o.length === 0) return;
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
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
  for (const a of o) {
    const l = Math.min(n, a.y + a.height), c = Math.min(r, a.x + a.width);
    for (let u = a.y; u < l; u++)
      for (let d = a.x; d < c; d++) {
        const f = u * r + d;
        i.has(f) || (i.add(f), yield { rowIndex: u, colIndex: d, mergedCovered: s.has(f) });
      }
  }
}
function Vy(t, e) {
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
function Bu(t, e) {
  const { bounds: n, revision: r, readCell: o, reducers: i } = t, s = n.hiddenRows instanceof Set ? n.hiddenRows : new Set(n.hiddenRows ?? []), a = new Set(e.excludedRoles ?? jy), l = i.map((x) => x.init()), c = new Array(i.length).fill(0), u = new Array(i.length).fill(0);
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
        k = o(w);
      } catch (N) {
        return g = N instanceof Error ? N.message : String(N), { ok: !1, error: g };
      }
      const C = Vy(k, w);
      if (!C || C.role !== void 0 && a.has(C.role))
        return f++, { ok: !0 };
      h++, C.error !== void 0 && m++;
      for (let N = 0; N < i.length; N++) {
        const D = i[N];
        let E = !1;
        try {
          E = D.accepts(C);
        } catch {
          E = !1;
        }
        if (!E) {
          u[N]++;
          continue;
        }
        c[N]++;
        try {
          l[N] = D.add(l[N], C);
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
      const x = i.map((v, y) => {
        const w = v.id;
        try {
          const k = v.finish(l[y]), C = c[y], N = k.status ?? (k.value === null ? C === 0 ? "empty" : "error" : "ok");
          return {
            id: w,
            value: k.value,
            ...k.unit !== void 0 ? { unit: k.unit } : {},
            contributing: C,
            skipped: u[y],
            status: N,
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
function Yy(t, e = {}) {
  var a, l;
  const { selection: n, bounds: r } = t, o = Math.max(1, Math.trunc(e.checkEvery ?? 512)), i = Bu(t, e);
  let s = 0;
  for (const c of Fu(n, r)) {
    if (s++, s % o === 0 && ((a = e.shouldCancel) != null && a.call(e))) return i.cancelled();
    if (!i.addCell(c).ok) return i.result();
    if (s % o === 0 && ((l = e.shouldCancel) != null && l.call(e))) return i.cancelled();
  }
  return i.result();
}
function Jo(t, e) {
  return t.error !== void 0 || t.blank === !0 || typeof t.value != "number" || !Number.isFinite(t.value) || e.kind !== void 0 && t.kind !== e.kind || e.unit !== void 0 && t.unit !== e.unit ? !1 : e.accepts ? e.accepts(t) : !0;
}
function Ku() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function Hu(t, e) {
  const n = e.unit ?? "";
  let r = t.mixed, o = t.unitKey, i = t.unit;
  return o === null ? (o = n, i = e.unit) : o !== n && (r = !0), {
    sum: t.sum + e.value,
    count: t.count + 1,
    unitKey: o,
    ...i !== void 0 ? { unit: i } : {},
    mixed: r
  };
}
function Uy(t = {}) {
  const e = t.accepts ?? ((n) => n.error === void 0 && n.blank !== !0 && n.value !== null && n.value !== void 0);
  return {
    id: t.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (n) => n + 1,
    finish: (n) => ({ value: n, status: n === 0 ? "empty" : "ok" })
  };
}
function Jy(t = {}) {
  return {
    id: t.id ?? "sum",
    accepts: (e) => Jo(e, t),
    init: Ku,
    add: Hu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function Gy(t = {}) {
  return {
    id: t.id ?? "mean",
    accepts: (e) => Jo(e, t),
    init: Ku,
    add: Hu,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function _u(t, e) {
  return {
    id: e.id ?? t,
    accepts: (n) => Jo(n, e),
    init: () => ({ value: null, count: 0, unitKey: null, mixed: !1 }),
    add(n, r) {
      const o = r.value, i = r.unit ?? "";
      let s = n.unitKey, a = n.unit, l = n.mixed;
      return s === null ? (s = i, a = r.unit) : s !== i && (l = !0), {
        value: n.value === null ? o : t === "min" ? Math.min(n.value, o) : Math.max(n.value, o),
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
function Xy(t = {}) {
  return _u("min", t);
}
function Qy(t = {}) {
  return _u("max", t);
}
function Zy(t = {}) {
  return {
    id: t.id ?? "range",
    accepts: (e) => Jo(e, t),
    init: () => ({ min: null, max: null, count: 0, unitKey: null, mixed: !1 }),
    add(e, n) {
      const r = n.value, o = n.unit ?? "";
      let i = e.unitKey, s = e.unit, a = e.mixed;
      return i === null ? (i = o, s = n.unit) : i !== o && (a = !0), {
        min: e.min === null ? r : Math.min(e.min, r),
        max: e.max === null ? r : Math.max(e.max, r),
        count: e.count + 1,
        unitKey: i,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(e) {
      return e.mixed ? { value: null, status: "mixed" } : e.count === 0 || e.min === null || e.max === null ? { value: null, status: "empty" } : { value: e.max - e.min, ...e.unit !== void 0 ? { unit: e.unit } : {} };
    }
  };
}
function lx(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxValues ?? 1e5));
  return {
    id: t.id ?? "median",
    accepts: (n) => Jo(n, t),
    init: () => ({ values: [], count: 0, overflow: !1, limit: e, unitKey: null, mixed: !1 }),
    add(n, r) {
      const o = r.unit ?? "";
      let i = n.unitKey, s = n.unit, a = n.mixed;
      i === null ? (i = o, s = r.unit) : i !== o && (a = !0);
      const l = n.overflow || n.values.length >= e;
      return {
        ...n,
        values: l ? n.values : [...n.values, r.value],
        count: n.count + 1,
        overflow: l,
        unitKey: i,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(n) {
      if (n.mixed) return { value: null, status: "mixed" };
      if (n.overflow)
        return { value: null, status: "error", error: `Too many values for median (limit ${n.limit}).` };
      if (n.count === 0) return { value: null, status: "empty" };
      const r = [...n.values].sort((s, a) => s - a), o = Math.floor(r.length / 2);
      return { value: r.length % 2 === 1 ? r[o] : (r[o - 1] + r[o]) / 2, ...n.unit !== void 0 ? { unit: n.unit } : {} };
    }
  };
}
function kl(t) {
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
function cx(t = {}) {
  const e = Math.max(1, Math.trunc(t.maxDistinct ?? 5e4)), n = t.accepts ?? ((o) => o.error === void 0 && o.blank !== !0 && o.value !== null && o.value !== void 0), r = t.keyOf ?? ((o) => kl(o.value));
  return {
    id: t.id ?? "unique",
    accepts: n,
    init: () => ({ keys: /* @__PURE__ */ new Set(), count: 0, overflow: !1, limit: e }),
    add(o, i) {
      if (o.overflow) return { ...o, count: o.count + 1 };
      let s;
      try {
        s = r(i);
      } catch {
        s = void 0;
      }
      const a = typeof s == "string" ? s : kl(s);
      if (o.keys.has(a)) return { ...o, count: o.count + 1 };
      if (o.keys.size >= o.limit) return { ...o, count: o.count + 1, overflow: !0 };
      const l = new Set(o.keys);
      return l.add(a), { ...o, keys: l, count: o.count + 1, overflow: !1 };
    },
    finish(o) {
      return o.overflow ? { value: null, status: "error", error: `Too many distinct values (limit ${o.limit}).` } : { value: o.keys.size, status: o.count === 0 ? "empty" : "ok" };
    }
  };
}
function ux(t = {}) {
  const e = [], n = (r, o) => r ?? o;
  return n(t.count, !0) && e.push(Uy()), n(t.sum, !0) && e.push(Jy()), n(t.mean, !0) && e.push(Gy()), n(t.min, !0) && e.push(Xy()), n(t.max, !0) && e.push(Qy()), n(t.range, !0) && e.push(Zy()), e;
}
function ev(t, e = {}) {
  const n = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let o = !1;
  const i = () => {
    var l;
    return o || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = Bu(t, e);
  return {
    promise: new Promise((l) => {
      if (i()) {
        l(s.cancelled());
        return;
      }
      const c = Fu(t.selection, t.bounds), u = () => {
        var h, m;
        if (i()) {
          l(s.cancelled());
          return;
        }
        const d = Date.now();
        let f = 0;
        for (; f < n; ) {
          const g = c.next();
          if (g.done) {
            const v = s.result();
            if (i()) {
              l(s.cancelled());
              return;
            }
            (h = e.onDone) == null || h.call(e, v), l(v);
            return;
          }
          if (f++, !s.addCell(g.value).ok) {
            const v = s.result();
            i() || (m = e.onDone) == null || m.call(e, v), l(v);
            return;
          }
          if (Date.now() - d > 12) break;
        }
        r(u);
      };
      r(u);
    }),
    cancel() {
      o = !0;
    }
  };
}
function Sl(t) {
  return t.status === "cancelled" ? { status: "idle", result: null } : {
    status: t.status === "error" ? "error" : t.status === "empty" ? "empty" : "ready",
    result: t,
    ...t.error !== void 0 ? { error: t.error } : {}
  };
}
function dx(t, e = {}) {
  const n = e.enabled ?? !0, r = e.chunked ?? !0, o = e.chunkSize, [i, s] = se({ status: "idle", result: null });
  return ce(() => {
    if (!n || !t) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = Yy(t);
      return s(Sl(c)), () => {
        a = !1;
      };
    }
    const l = ev(t, {
      ...o !== void 0 ? { chunkSize: o } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(Sl(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [t, n, r, o]), i;
}
function tv(t) {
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
const yi = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function fx({
  state: t,
  format: e = tv,
  ariaLabel: n = "Selection summary",
  emptyLabel: r = "No values selected",
  pendingLabel: o = "Calculating…",
  errorLabel: i = "Summary unavailable",
  copyLabel: s,
  onCopy: a,
  hideCopy: l = !1,
  className: c = "",
  testId: u
}) {
  var k;
  const { icon: d, box: f } = Ko(), [h, m] = se(null), g = M(null);
  if (ce(() => () => {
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
        className: `${yi} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: o })
      }
    );
  if (t.status === "error" || !t.result) {
    const C = t.error ?? ((k = t.result) == null ? void 0 : k.error) ?? i;
    return /* @__PURE__ */ p(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": n,
        "data-stats-status": "error",
        className: `${yi} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: C })
      }
    );
  }
  const v = t.result, y = t.status === "empty" ? [] : v.stats.filter((C) => C.status !== "empty" && C.contributing > 0).map((C) => {
    const N = e(C, v);
    return { stat: C, view: typeof N == "string" ? { text: N } : N };
  }).filter((C) => C.view.text.trim().length > 0);
  if (y.length === 0)
    return /* @__PURE__ */ p(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": n,
        "data-stats-status": "empty",
        className: `${yi} ${c}`,
        children: /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const w = (C, N) => {
    var E;
    const D = N.copyText ?? N.text;
    try {
      a ? a(D, C) : (E = navigator.clipboard) == null || E.writeText(D).catch(() => {
      });
    } catch {
    }
    m(C.id), g.current && clearTimeout(g.current), g.current = setTimeout(() => {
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
      className: `${yi} flex-wrap ${c}`,
      children: y.map(({ stat: C, view: N }) => {
        const D = !l && N.copyable !== !1 && (N.copyText ?? N.text).length > 0, E = h === C.id;
        return /* @__PURE__ */ R(
          "span",
          {
            "data-stat-id": C.id,
            "data-stat-status": C.status,
            className: "inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ p(
                "span",
                {
                  "aria-label": N.ariaLabel,
                  className: C.status === "error" ? "tabular-nums text-red-600 dark:text-red-400" : C.status === "mixed" ? "tabular-nums text-amber-700 dark:text-amber-400" : "tabular-nums text-[color:var(--ui-text)]",
                  children: N.text
                }
              ),
              D && /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  "aria-label": E ? "Copied" : s ? s(C) : `Copy ${C.id}`,
                  title: E ? "Copied" : "Copy value",
                  "data-copy-stat": C.id,
                  onMouseDown: (S) => S.preventDefault(),
                  onClick: () => w(C, N),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: E ? /* @__PURE__ */ p(fr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ p(Al, { size: d, strokeWidth: 2, "aria-hidden": !0 })
                }
              )
            ]
          },
          C.id
        );
      })
    }
  );
}
function nv(t) {
  var i, s;
  const e = (i = t.rawOverride) == null ? void 0 : i.trim(), n = (s = t.explanation) == null ? void 0 : s.trim(), r = t.origin, o = t.canReset ?? (r === "explicit" || r === "relative");
  return {
    value: t.value,
    origin: r,
    ...e ? { rawOverride: e } : {},
    ...n ? { explanation: n } : {},
    canReset: o,
    ...t.resetLabel ? { resetLabel: t.resetLabel } : {},
    ...t.sourceKey ? { sourceKey: t.sourceKey } : {}
  };
}
function hx(t) {
  const e = t.origin ?? (t.relative ? "relative" : t.overridden ? "explicit" : t.inherited ? "inherited" : "computed"), n = e === "explicit" || e === "relative", r = t.canReset ?? (t.overridden !== void 0 || t.relative !== void 0 ? t.overridden === !0 || t.relative === !0 : n);
  return nv({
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
function px(t) {
  return ju[t];
}
function rv(t) {
  var a, l;
  const e = t.origin === "computed" || t.origin === "inherited" || t.origin === "default", n = t.origin === "relative", r = ju[t.origin], o = (a = t.explanation) == null ? void 0 : a.trim(), i = (l = t.rawOverride) == null ? void 0 : l.trim();
  let s = o || r;
  if (i) {
    const c = n ? "expression" : "override";
    s.includes(i) || (s = `${s} · ${c}: ${i}`);
  }
  return {
    tone: e ? "muted" : "normal",
    showExpression: n,
    originLabel: r,
    sourceText: s
  };
}
function ov(t) {
  return t.canReset === !0;
}
function iv(t) {
  var e;
  return ((e = t.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function sv(t) {
  return t == null ? "" : String(t);
}
function mx({
  ghost: t,
  format: e = sv,
  onReset: n,
  resetLabel: r,
  expressionIndicator: o = "±",
  ariaLabel: i,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Ko(), u = rv(t), d = e(t.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!n && ov(t), m = r || iv(t), g = /* @__PURE__ */ R(
    "span",
    {
      tabIndex: 0,
      "data-ghost-origin": t.origin,
      "data-ghost-tone": u.tone,
      "data-ghost-relative": u.showExpression ? "true" : void 0,
      ...i ? { "aria-label": i } : {},
      title: u.sourceText,
      className: `inline-flex items-center gap-1 rounded-[var(--ui-radius-btn)] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-focus)] ${f}`,
      children: [
        /* @__PURE__ */ p("span", { className: "tabular-nums", children: d }),
        u.showExpression && o !== !1 && /* @__PURE__ */ p(
          "span",
          {
            "data-ghost-indicator": !0,
            "aria-hidden": "true",
            className: "text-[0.7em] leading-none text-[color:var(--ui-text-muted)]",
            children: o
          }
        )
      ]
    }
  );
  return /* @__PURE__ */ R(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": t.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ p(vr, { content: u.sourceText, children: g }) : g,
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
            children: /* @__PURE__ */ p(eo, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const pa = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function St(t, e) {
  return { status: "invalid", code: t, message: e };
}
function Cl(t, e, n) {
  return t < An || t > Rn ? St("out-of-range", `Date must be between ${An} and ${Rn}.`) : e < 0 || e > 11 || n < 1 || n > Tr(t, e) ? St("invalid", "Enter a valid date.") : { status: "valid", value: Kn(t, e, n) };
}
function av(t, e = {}) {
  const n = String(t ?? "").trim();
  if (!n) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (r) {
    const u = Number(r[1]), d = Number(r[2]) - 1, f = Number(r[3]);
    return d < 0 || d > 11 || f < 1 || f > Tr(u, d) ? St("invalid", "Enter a valid date.") : Cl(u, d, f);
  }
  const o = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(n);
  if (!o) return St("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return St("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const i = Number(o[1]), s = Number(o[2]), a = Number(o[3]), l = e.order === "dmy" ? i : s, c = e.order === "dmy" ? s - 1 : i - 1;
  return c < 0 || c > 11 || l < 1 || l > Tr(a, c) ? St("invalid", "Enter a valid date.") : Cl(a, c, l);
}
function gx(t, e = "iso") {
  const n = Sr(t);
  if (!n) return t;
  const r = String(n.year), o = String(n.month + 1).padStart(2, "0"), i = String(n.day).padStart(2, "0");
  switch (e) {
    case "dmy":
      return `${i}/${o}/${r}`;
    case "mdy":
      return `${o}/${i}/${r}`;
    default:
      return `${r}-${o}-${i}`;
  }
}
function lv(t) {
  const e = String(t ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (/^\s*[+-]/.test(e)) return St("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return St("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const n = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let o = 0, i = 0, s = 0, a = 0, l;
  for (; (l = r.exec(n)) !== null; ) {
    if (n.slice(a, l.index).trim() !== "")
      return St("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return St("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    switch (l[2]) {
      case "mo":
        o += c;
        break;
      case "y":
        o += c * 12;
        break;
      case "w":
        i += c * 7;
        break;
      case "d":
        i += c;
        break;
    }
    a = l.index + l[0].length;
  }
  return s === 0 || n.slice(a).trim() !== "" ? St("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(o) || !Number.isSafeInteger(i) ? St("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: o, days: i } };
}
function Wu(t, e) {
  const n = Sr(t);
  if (!n) return St("invalid", "Enter a valid ISO date.");
  if (n.year < An || n.year > Rn)
    return St("out-of-range", `Date must be between ${An} and ${Rn}.`);
  let r = n;
  if (e.months !== 0) {
    const o = xs(r, e.months);
    if (!o) return St("out-of-range", `Date must be between ${An} and ${Rn}.`);
    r = o;
  }
  if (e.days !== 0) {
    const o = yr(r, e.days);
    if (!o) return St("out-of-range", `Date must be between ${An} and ${Rn}.`);
    r = o;
  }
  return { status: "valid", value: Kn(r.year, r.month, r.day) };
}
const cv = /^([01]\d|2[0-3]):([0-5]\d)$/;
function uv(t) {
  const e = String(t ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return St("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const n = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!n) return St("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(n[1]);
  const o = n[2] !== void 0 ? Number(n[2]) : 0;
  if (!Number.isInteger(r) || o > 59)
    return St("invalid-clock", "Enter a valid clock time.");
  const i = n[3];
  if (i) {
    if (r < 1 || r > 12) return St("invalid-clock", "AM/PM clock hours run 1–12.");
    i.startsWith("p") && r !== 12 && (r += 12), i.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return St("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}` };
}
function qu(t) {
  const e = cv.exec(String(t ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function dv(t, e = "24h") {
  const n = qu(t);
  if (n === null) return String(t ?? "");
  const r = Math.floor(n / 60), o = n % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(o).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}`;
}
function fv(t, e) {
  const n = qu(t);
  if (n === null || !Number.isFinite(e)) return null;
  const r = n + e, o = Math.floor(r / 1440), i = (r % 1440 + 1440) % 1440, s = Math.floor(i / 60), a = i % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: o,
    totalMinutes: r
  };
}
function ma(t, e = {}) {
  let n = String(t ?? "").trim().toLowerCase();
  if (!n) return { status: "empty" };
  let r = 1;
  if (n.startsWith("-") || n.startsWith("+")) {
    if (!e.allowNegative) return St("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
    if (r = n.startsWith("-") ? -1 : 1, n = n.slice(1).trim(), !n) return St("invalid-duration", "Enter an elapsed duration.");
  }
  if (e.allowElapsedColon) {
    const a = /^(\d+):([0-5]\d)$/.exec(n);
    if (a) {
      const l = Number(a[1]) * 60 + Number(a[2]);
      return { status: "valid", value: r * l };
    }
  }
  if (/\d\s*(?:mo|[dwy])/.test(n))
    return St("invalid-duration", "Use hours (h) and minutes (m) for elapsed durations.");
  const o = n.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(o)) {
    const a = Number(o);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : St("invalid-duration", "Duration is too large.");
  }
  const i = /^(\d+)\s*m$/.exec(o);
  if (i) {
    const a = Number(i[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : St("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(o);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return St("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : St("invalid-duration", "Duration is too large.");
  }
  return St("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
}
function hv(t, e = {}) {
  if (!Number.isFinite(t)) return "";
  const n = t < 0, r = Math.round(Math.abs(t)), o = Math.floor(r / 60), i = r % 60, s = n ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${o}:${String(i).padStart(2, "0")}` : a === "compact" ? o > 0 && i > 0 ? `${s}${o}h${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m` : o > 0 && i > 0 ? `${s}${o}h ${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m`;
}
function pv(t) {
  return t === "×" ? "*" : t === "÷" ? "/" : t === "+" || t === "-" || t === "*" || t === "/" ? t : null;
}
function mv(t) {
  const e = String(t ?? "").trimStart();
  if (!e) return { status: "empty" };
  const n = pv(e[0]);
  if (!n)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: n, operand: r } : { status: "incomplete", operator: n };
}
function gv(t) {
  return t === "*" ? "×" : t === "/" ? "÷" : t;
}
function yv(t) {
  const e = String(t ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const n = Number(e);
  return Number.isFinite(n) ? { ok: !0, value: n } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function vv(t, e, n, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const o = lv(n);
  if (o.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (o.status === "invalid")
    return o.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: o.message } : { ok: !1, code: "unsupported-operand", message: o.message };
  const i = o.value, s = e === "-" ? { months: -i.months, days: -i.days } : i, l = (r ?? Wu)(t, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function bv(t, e, n) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = ma(n);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const o = e === "-" ? -r.value : r.value, i = fv(t, o);
  return i ? { ok: !0, value: i.time, dayCarry: i.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function xv(t, e, n, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(n.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = ma(n);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? t + l.value : t - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const o = yv(n);
  if (!o.ok) return o;
  if (e === "/" && o.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const i = e === "*" ? t * o.value : t / o.value;
  if (!Number.isFinite(i)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(i);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function wv(t, e, n) {
  const r = mv(n);
  if (r.status === "empty") return { status: "empty" };
  if (r.status === "incomplete" || r.status === "invalid") return r;
  const { operator: o, operand: i } = r;
  if (!t.supportedOperators.includes(o)) {
    const u = t.kind === "clock" ? "Clocks cannot be multiplied or divided." : t.kind === "date" ? "Dates accept only + or - calendar offsets." : "This adjustment is not supported.";
    return { status: "invalid", operator: o, code: "unsupported-operator", message: u };
  }
  const s = t.adjust(e, o, i);
  if (!s.ok)
    return { status: "invalid", operator: o, code: s.code, message: s.message };
  const a = t.format(e), l = t.format(s.value), c = gv(o);
  return {
    status: "valid",
    operator: o,
    operandRaw: i,
    value: s.value,
    ...s.dayCarry !== void 0 ? { dayCarry: s.dayCarry } : {},
    display: {
      left: a,
      operator: o,
      right: i,
      result: l,
      text: `${a} ${c} ${i} → ${l}`
    }
  };
}
function yx(t = {}) {
  const e = t.shift ?? Wu;
  return {
    kind: "date",
    supportedOperators: pa.date,
    parse: t.parse ?? ((n) => av(n, { ...t.order ? { order: t.order } : {} })),
    format: t.format ?? ((n) => n),
    adjust: t.adjust ?? ((n, r, o) => vv(n, r, o, e)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function vx(t = {}) {
  const e = t.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: pa.clock,
    parse: t.parse ?? uv,
    format: t.format ?? ((n) => dv(n, e)),
    adjust: t.adjust ?? bv,
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function bx(t = {}) {
  const e = t.style ?? "h-m", n = { ...t.round ? { round: t.round } : {} };
  return {
    kind: "duration",
    supportedOperators: pa.duration,
    parse: t.parse ?? ma,
    format: t.format ?? ((r) => hv(r, { style: e })),
    adjust: t.adjust ?? ((r, o, i) => xv(r, o, i, n)),
    ...t.anchor ? { anchor: t.anchor } : {}
  };
}
function xx(t, e, n, r = {}) {
  const o = String(n ?? "").trim(), i = t.parse(o);
  return i.status === "empty" ? r.emptyMeansClear ?? !0 ? {
    ok: !0,
    status: "empty",
    raw: o,
    value: null,
    targets: e.map((a) => ({ key: a.key, value: null }))
  } : { ok: !1, status: "empty", raw: o, value: null, targets: [] } : i.status === "invalid" ? {
    ok: !1,
    status: "invalid",
    raw: o,
    value: null,
    error: { code: i.code, message: i.message },
    targets: []
  } : {
    ok: !0,
    status: "valid",
    raw: o,
    value: i.value,
    targets: e.map((s) => ({ key: s.key, value: i.value }))
  };
}
function wx(t, e) {
  let n = 0;
  const r = e.map((o) => {
    const i = t.parse(String(o.raw ?? "").trim());
    return i.status === "valid" ? { key: o.key, value: i.value, blank: !1 } : i.status === "empty" ? { key: o.key, value: null, blank: !0 } : (n++, {
      key: o.key,
      value: null,
      blank: !1,
      error: { code: i.code, message: i.message }
    });
  });
  return { ok: n === 0, cells: r, errors: n };
}
function Vu(t, e) {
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
  const o = [], i = {};
  let s, a, l, c = !1, u = !1, d = !1;
  for (const h of t) {
    const m = wv(h.adapter, h.value, n);
    if (m.status === "empty") {
      d = !0, o.push({ key: h.key, base: h.value });
      continue;
    }
    if (m.status === "incomplete") {
      c = !0, a = m.operator, o.push({ key: h.key, base: h.value });
      continue;
    }
    if (m.status === "invalid") {
      u = !0, a = m.operator;
      const g = { code: m.code, message: m.message };
      s || (s = g), o.push({ key: h.key, base: h.value, error: g });
      continue;
    }
    a = m.operator, l = m.operandRaw, i[h.key] = m.value, o.push({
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
      targets: o,
      updates: {}
    };
  if (c)
    return {
      ok: !1,
      status: "incomplete",
      ...a ? { operator: a } : {},
      ...l !== void 0 ? { operandRaw: l } : {},
      targets: o,
      updates: {}
    };
  if (d)
    return { ok: !1, status: "empty", targets: o, updates: {} };
  if (!o.every((h) => h.error === void 0 && h.value !== void 0)) {
    const h = { code: "unsupported-operand", message: "All selected targets must accept the same adjustment." };
    return {
      ok: !1,
      status: "invalid",
      error: h,
      targets: o.map((m) => ({ ...m, error: h })),
      updates: {}
    };
  }
  return {
    ok: !0,
    status: "valid",
    ...a ? { operator: a } : {},
    ...l !== void 0 ? { operandRaw: l } : {},
    targets: o,
    updates: i
  };
}
function kx(t, e, n) {
  const r = e.map((o) => ({
    key: o.key,
    value: o.value,
    adapter: t
  }));
  return Vu(r, n);
}
function Sx(t, e) {
  return Vu(t, e);
}
function wr(t) {
  return String(t ?? "").trim().replace(/^=/, "").trim();
}
function Cx(t) {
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
function Yu(t, e) {
  const n = String(t ?? ""), r = Qr(e, n.length), o = n.slice(0, r), i = /[A-Za-z_][A-Za-z0-9_]*$/.exec(o), s = i ? i[0] : "";
  return { start: o.length - s.length, end: r, text: s };
}
function kv(t, e, n, r) {
  const o = String(t ?? ""), i = Qr(e, o.length);
  let s, a;
  return r ? (s = Qr(r.start, o.length), a = Math.max(s, Qr(r.end, o.length))) : (s = Yu(o, i).start, a = i), { next: o.slice(0, s) + n + o.slice(a), caret: s + n.length };
}
function Sv(t, e, n = {}) {
  const r = String(t ?? "");
  if (!r) return [];
  const o = n.valid !== !1, i = [];
  if (o && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: Qr(d.start, l),
      end: Qr(d.end, l)
    })).filter((d) => d.end > d.start).sort((d, f) => d.start - f.start || f.end - d.end);
    let u = 0;
    for (const d of c)
      d.start < u || (i.push({ ...d.decoration, start: d.start, end: d.end }), u = d.end);
  }
  const s = [];
  let a = 0;
  for (const l of i)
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
function Uu(t, e) {
  const n = String(e ?? "").split(/[\s,]+/).map((r) => r.trim().toLowerCase()).filter(Boolean);
  return n.length === 0 ? [...t] : t.filter((r) => {
    var i;
    const o = [
      r.key,
      r.label,
      r.kind,
      r.category ?? "",
      r.detail ?? "",
      r.example ?? "",
      r.keywords ?? "",
      r.insert ?? "",
      r.summary ?? "",
      ((i = r.result) == null ? void 0 : i.text) ?? ""
    ].join(`
`).toLowerCase();
    return n.every((s) => o.includes(s));
  });
}
function Cv(t, e = {}) {
  if (t.disabled) return "none";
  const n = t.action ?? "insert";
  return n === "none" ? "none" : e.showInsert !== !1 ? n === "copy" ? "none" : n === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function Ls(t, e = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const i = Zr(o), s = n.get(i);
    s ? s.push(o) : n.set(i, [o]);
  }
  const r = [];
  for (const o of e.order ?? [])
    n.has(o) && r.push(o);
  for (const o of n.keys())
    r.includes(o) || r.push(o);
  return r.map((o) => {
    var i;
    return {
      key: o,
      label: ((i = e.labels) == null ? void 0 : i[o]) ?? o,
      entries: n.get(o) ?? []
    };
  });
}
function Nx(t, e = {}) {
  return (n) => {
    if (e.enabled && !e.enabled(n)) return null;
    const r = (e.query ? e.query(n) : n.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const o = r ? Uu(t, r) : [...t];
    if (o.length === 0) return null;
    const i = Ls(o, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(t.map(Zr)).size > 1 && i.length > 0, c = i.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: o.map((d) => ({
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
function Nv(t) {
  return {
    id: t.id,
    label: t.label,
    ...t.detail ? { detail: t.detail } : {},
    ...t.group ? { group: t.group } : {},
    ...t.disabled ? { disabled: !0 } : {},
    ...t.keywords ? { keywords: t.keywords } : {}
  };
}
function Bi(t) {
  const e = t.selectionStart ?? t.value.length, n = t.selectionEnd ?? e;
  return { start: e, end: n };
}
function ga(t) {
  return t === "forward" || t === "backward" ? t : "none";
}
function wo(t, e) {
  const n = Math.max(0, Math.min(Math.trunc(t.start) || 0, e)), r = Math.max(n, Math.min(Math.trunc(t.end) || 0, e));
  return { start: n, end: r };
}
function Mv({
  initial: t,
  value: e,
  readOnly: n,
  onCommit: r,
  onDraftChange: o,
  onSelectionChange: i,
  cancelRef: s,
  clearDismissedDraft: a,
  preserveEntryPrefix: l = !1
}) {
  const [c, u] = se(t), [d, f] = se(t.length), h = M(null), m = M(c);
  m.current = c;
  const g = M(d);
  g.current = d;
  const x = M({ start: t.length, end: t.length }), v = M("none"), y = M(t.length), w = M(null), k = ee((T, A) => {
    x.current = T, g.current = T.start, f(T.start), i == null || i({ start: T.start, end: T.end, draft: A });
  }, [i]), C = () => {
    const T = h.current;
    if (!T) return;
    const A = Bi(T);
    v.current = ga(T.selectionDirection), x.current = A, g.current = A.start, f(A.start), i == null || i({ ...A, draft: m.current });
  }, N = ee((T, A, L = "none") => {
    const V = m.current.length, q = wo({ start: T, end: A ?? T }, V);
    y.current = q.end;
    const G = () => {
      const J = h.current;
      if (!J) return;
      const Q = wo(q, J.value.length);
      J.focus(), L === "none" ? J.setSelectionRange(Q.start, Q.end) : J.setSelectionRange(Q.start, Q.end, L), v.current = L, k(Q, m.current);
    };
    G(), requestAnimationFrame(G);
  }, [k]), D = ee((T, A, L = "none") => {
    if (n) return m.current;
    const V = h.current, q = V ? Bi(V) : { start: g.current, end: g.current }, J = wo(A ?? q, T.length);
    return m.current = T, x.current = J, v.current = L, g.current = J.start, y.current = J.end, u(T), f(J.start), a(), w.current = null, o == null || o(T), i == null || i({ start: J.start, end: J.end, draft: T }), requestAnimationFrame(() => {
      const Q = h.current;
      if (!Q) return;
      Q.focus();
      const K = wo(J, Q.value.length);
      L === "none" ? Q.setSelectionRange(K.start, K.end) : Q.setSelectionRange(K.start, K.end, L), k(K, m.current);
    }), T;
  }, [a, k, o, i, n]), E = ee(() => {
    const T = l ? String(e ?? "").trim() : wr(e);
    m.current = T, g.current = T.length, x.current = { start: T.length, end: T.length }, v.current = "none", u(T), f(T.length), a(), w.current = null, o == null || o(T), i == null || i({ start: T.length, end: T.length, draft: T }), requestAnimationFrame(() => {
      const A = h.current;
      !A || A.ownerDocument.activeElement !== A || A.setSelectionRange(T.length, T.length);
    });
  }, [a, o, i, l, e]), S = ee((T = "stay") => {
    if (s.current) return;
    const A = l ? m.current.trim() : wr(m.current), L = A !== e;
    w.current = m.current, L && (m.current = A, u(A), o == null || o(A)), r(A, { changed: L, movement: T });
  }, [s, r, o, l, e]);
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
    syncCaret: C,
    focusAt: N,
    applyDraft: D,
    resetDraft: E,
    commitDraft: S
  };
}
function Ju({ preview: t, errorId: e, errorIsResult: n, placement: r }) {
  const o = t.error;
  return /* @__PURE__ */ R(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": o ? "true" : "false",
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 text-xs leading-snug",
      children: [
        t.equation && /* @__PURE__ */ R("span", { className: "tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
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
            className: o ? "font-semibold text-[color:var(--ui-danger-text)]" : "font-semibold text-[color:var(--ui-text-strong)]",
            children: t.result
          }
        ),
        o && !n && /* @__PURE__ */ p("span", { id: e, role: "alert", className: "text-[color:var(--ui-danger-text)]", children: o }),
        t.detail && /* @__PURE__ */ p("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: t.detail })
      ]
    }
  );
}
function Ev({ open: t, anchorRef: e, preview: n, errorId: r, errorIsResult: o }) {
  const [i, s] = se(null), a = M(null), l = Fo(), u = Dr() ?? (l == null ? void 0 : l.body) ?? null, d = nn();
  ce(() => {
    t || s(null);
  }, [t]), Bs({
    anchorRef: e,
    panelRef: a,
    open: t,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const f = Ho({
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
  return !t || !n || !u ? null : zo(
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
          top: (i == null ? void 0 : i.top) ?? 0,
          left: Math.max(8, (i == null ? void 0 : i.left) ?? 8),
          width: "max-content",
          maxWidth: "min(320px, calc(100vw - 16px))",
          maxHeight: (i == null ? void 0 : i.maxH) ?? 220,
          zIndex: 10001,
          pointerEvents: "auto",
          visibility: i != null && i.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore overflow-y-auto scrollbar-custom rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] shadow-2xl",
        "data-formula-popover": !0,
        onPointerDown: (h) => h.stopPropagation(),
        onMouseDown: (h) => {
          h.preventDefault(), h.stopPropagation();
        },
        onClick: (h) => h.stopPropagation(),
        children: /* @__PURE__ */ p(Ju, { preview: n, errorId: r, errorIsResult: o, placement: "popover" })
      }
    ),
    u
  );
}
function Tv({
  segments: t,
  boxRef: e,
  innerRef: n,
  boxClassName: r,
  boxStyle: o,
  innerStyle: i
}) {
  return /* @__PURE__ */ p(
    "div",
    {
      ref: e,
      "aria-hidden": "true",
      "data-formula-decorations": !0,
      className: r,
      style: o,
      children: /* @__PURE__ */ p("div", { ref: n, style: i, children: t.map((s) => s.kind === "reference" && s.decoration ? /* @__PURE__ */ p(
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
function Av({
  anchorRef: t,
  fieldBoxRef: e,
  leading: n,
  useTextarea: r,
  bare: o,
  fieldChrome: i,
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
  return /* @__PURE__ */ R("div", { ref: t, className: "relative inline-flex w-full items-center gap-1", children: [
    n,
    /* @__PURE__ */ R("div", { ref: e, className: `relative min-w-0 ${n ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ p(
        Tv,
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
          "data-formula-inline": o ? "" : void 0,
          className: `${i} relative z-[1] block w-full resize-none overflow-hidden ${s}`,
          style: a
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          ...g,
          ref: u,
          type: "text",
          "data-formula-inline": o ? "" : void 0,
          className: `${i} relative z-[1] w-full ${s}`,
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
          children: /* @__PURE__ */ p(vd, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function Rv({
  wrap: t,
  maxLines: e,
  draft: n,
  inputRef: r,
  fieldBoxRef: o,
  focusedRef: i,
  selectionRef: s,
  selectionDirRef: a,
  inputClassName: l,
  bare: c,
  hasBrowserButton: u,
  syncMirrorScroll: d
}) {
  const [f, h] = se(!1), [m, g] = se(0), x = M(!1), v = M(null), y = t && f;
  return at(() => {
    if (!t) return;
    const w = o.current;
    if (!w || typeof ResizeObserver > "u") return;
    let k = w.getBoundingClientRect().width;
    const C = new ResizeObserver((N) => {
      var E;
      const D = ((E = N[0]) == null ? void 0 : E.contentRect.width) ?? w.getBoundingClientRect().width;
      Math.abs(D - k) <= 0.5 || (k = D, g((S) => S + 1));
    });
    return C.observe(w), () => C.disconnect();
  }, [t, o]), at(() => {
    if (!t) return;
    const w = r.current;
    if (!w) return;
    const k = () => {
      s.current = Bi(w), a.current = ga(w.selectionDirection);
    };
    if (w instanceof HTMLTextAreaElement) {
      const C = getComputedStyle(w), N = parseFloat(C.lineHeight) || 16, D = (parseFloat(C.paddingTop) || 0) + (parseFloat(C.paddingBottom) || 0), E = w.style.height, S = w.style.overflowY;
      w.style.height = "auto";
      const T = w.scrollHeight;
      w.style.height = E, w.style.overflowY = S, T <= N + D + 1 && (k(), x.current = !0, h(!1));
    } else w.scrollWidth > w.clientWidth + 1 && (k(), x.current = !0, h(!0));
  }, [t, n, y, m, e, l, c, u, r, s, a]), at(() => {
    if (!t) return;
    const w = r.current;
    if (!(w instanceof HTMLTextAreaElement)) return;
    w.style.height = "auto";
    const k = getComputedStyle(w), C = parseFloat(k.lineHeight) || 16, N = (parseFloat(k.paddingTop) || 0) + (parseFloat(k.paddingBottom) || 0), D = C * Math.max(1, e) + N, E = w.scrollHeight, S = Math.min(D, Math.max(C + N, E));
    w.style.height = `${S}px`, w.style.overflowY = E > D ? "auto" : "hidden", d();
    const T = requestAnimationFrame(d);
    return () => cancelAnimationFrame(T);
  }, [t, y, n, e, l, c, u, d, r]), at(() => {
    const w = r.current, k = w instanceof HTMLTextAreaElement ? "textarea" : "input", C = v.current;
    if (v.current = k, !t) {
      x.current = !1;
      return;
    }
    if (C === k) return;
    const N = x.current;
    if (x.current = !1, !N || !w || !i.current) return;
    const D = wo(s.current, w.value.length);
    w.focus();
    const E = a.current;
    E === "none" ? w.setSelectionRange(D.start, D.end) : w.setSelectionRange(D.start, D.end, E);
  }, [t, y, n, r, i, s, a]), {
    useTextarea: y,
    isSwapping: () => x.current
  };
}
function Iv({
  menuKey: t,
  menuRef: e,
  anchorRef: n,
  suggestionResult: r,
  searchItems: o,
  searchGroups: i,
  panelWidth: s,
  menuMaxHeight: a,
  renderSuggestion: l,
  onSelectSuggestion: c,
  onDismiss: u
}) {
  const d = r.query ?? "", f = _o(nn());
  return /* @__PURE__ */ p(
    $u,
    {
      ref: e,
      mode: "inline",
      theme: f,
      hideTrigger: !0,
      morph: !1,
      open: !0,
      anchorRef: n,
      placeholder: "Formula suggestions",
      items: o,
      groups: i,
      browseAll: r.browseAll ?? i.length === 0,
      browseExpanded: r.browseExpanded ?? (i.length > 0 && !r.query),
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
function Mx({
  ref: t,
  value: e,
  onCommit: n,
  onDraftChange: r,
  onCancel: o,
  onEntryTrigger: i,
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
  bare: C = !1,
  leading: N,
  inputStyle: D,
  readOnly: E = !1,
  preserveEntryPrefix: S = !1,
  ariaLabel: T,
  placeholder: A,
  autoFocus: L = !1,
  className: V = "",
  inputClassName: q = "",
  panelWidth: G = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: J = 280,
  onKeyDown: Q,
  onSelectionChange: K,
  onEditingDraftChange: re,
  testId: ue
}) {
  const xe = S ? String(e ?? "").trim() : wr(e), [I, Pe] = se(!1), [Ke, Ne] = se(!1), [de, he] = se(null), [, Te] = se(0), Re = ee(() => he(null), []), F = M(null), U = M(null), W = M(null), ye = M(null), ve = M(null), ze = M(!1), we = M(a === !0), O = M(!1), be = M(a === !0), ae = M("stay"), Ie = M(!1);
  Ie.current = I;
  const _ = M(!1), te = M(null), fe = M(re);
  fe.current = re;
  const le = Mr(), ie = Ko(), {
    draft: ke,
    setDraft: ot,
    caret: ht,
    setCaret: We,
    draftRef: H,
    caretRef: pe,
    selectionRef: _e,
    selectionDirRef: Fe,
    savedBrowserCaretRef: He,
    lastCommittedDraftRef: Jt,
    inputRef: wt,
    emitSelection: rn,
    syncCaret: Lt,
    focusAt: Pt,
    applyDraft: nt,
    resetDraft: Kt,
    commitDraft: Ze
  } = Mv({
    initial: xe,
    value: e,
    readOnly: E,
    onCommit: n,
    onDraftChange: r,
    onSelectionChange: K,
    cancelRef: ze,
    clearDismissedDraft: Re,
    preserveEntryPrefix: S
  }), Ot = ee((B) => {
    wt.current = B;
  }, [wt]);
  ce(() => {
    if (!I && !a) {
      const B = S ? String(e ?? "").trim() : wr(e);
      ot(B), We(B.length), _e.current = { start: B.length, end: B.length }, Fe.current = "none";
    }
  }, [e, I, S]), ce(() => {
    if (E) {
      Pe(!1), Ie.current = !1;
      const B = S ? String(e ?? "").trim() : wr(e);
      ot(B), We(B.length), _e.current = { start: B.length, end: B.length }, Fe.current = "none";
    }
  }, [E, S]), ce(() => {
    if (L && !E) {
      const B = wt.current;
      if (!B) return;
      B.focus(), B.setSelectionRange(ke.length, ke.length);
    }
  }, []), ce(() => {
    const B = a === !0;
    we.current = B, be.current && !B && (he(null), Pe(!0), Te(($e) => $e + 1)), be.current && !B && O.current && (O.current = !1, requestAnimationFrame(() => {
      const $e = wt.current;
      if (!$e || !$e.isConnected) return;
      $e.focus();
      const Be = Math.min(He.current, $e.value.length);
      $e.setSelectionRange(Be, Be), _e.current = { start: Be, end: Be }, Fe.current = "none", pe.current = Be, We(Be), K == null || K({ start: Be, end: Be, draft: H.current });
    })), be.current = B;
  }, [a]), ce(() => {
    var $e;
    const B = !E && I ? ke : null;
    te.current !== B && (te.current = B, ($e = fe.current) == null || $e.call(fe, B));
  }, [ke, I, E]), ce(() => () => {
    var B;
    te.current !== null && (te.current = null, (B = fe.current) == null || B.call(fe, null));
  }, []);
  const kn = ee(() => {
    E || !s || (He.current = pe.current, we.current = !0, O.current = !0, s());
  }, [s, E]), pt = ee((B, $e) => {
    if (E) return H.current;
    const Be = H.current, it = wt.current, Qe = it && it.ownerDocument.activeElement === it ? it.selectionStart ?? pe.current : pe.current, tt = kv(Be, Qe, B, $e ?? null);
    return H.current = tt.next, pe.current = tt.caret, _e.current = { start: tt.caret, end: tt.caret }, Fe.current = "none", He.current = tt.caret, ot(tt.next), We(tt.caret), he(null), Jt.current = null, r == null || r(tt.next), K == null || K({ start: tt.caret, end: tt.caret, draft: tt.next }), requestAnimationFrame(() => {
      const Ht = wt.current;
      if (!Ht) return;
      Ht.focus();
      const vt = Math.min(tt.caret, Ht.value.length);
      Ht.setSelectionRange(vt, vt), rn({ start: vt, end: vt }, tt.next);
    }), tt.next;
  }, [rn, r, K, E]);
  Ps(t, () => ({
    insert(B, $e) {
      pt(B, $e ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const B = wt.current;
        if (!B || !B.isConnected) return;
        B.focus();
        const $e = Math.min(pe.current, B.value.length);
        B.setSelectionRange($e, $e);
      });
    },
    getDraft: () => H.current,
    getCaret: () => pe.current,
    getSelection: () => ({ ..._e.current }),
    setDraft(B, $e, Be) {
      nt(B, $e, Be ?? "none");
    },
    focusAt(B, $e, Be) {
      Pt(B, $e, Be ?? "none");
    },
    dismissSuggestions() {
      he(H.current);
    },
    moveHighlight(B) {
      var $e;
      ($e = ve.current) == null || $e.moveHighlight(B);
    },
    activateHighlighted() {
      var B;
      return ((B = ve.current) == null ? void 0 : B.activateHighlighted()) ?? !1;
    }
  }), [nt, pt, Pt]);
  const Gt = (B) => {
    if (E) return;
    const $e = pt(B.insert, B.replaceRange ?? null);
    c == null || c(B, $e);
  }, Xt = Yu(ke, ht), Y = !E && I && !a && !we.current && !Ke && de !== ke && l ? l({ draft: ke, caret: ht, fragment: Xt, empty: ke.length === 0 }) : null, Me = je(
    () => ((Y == null ? void 0 : Y.items) ?? []).map(Nv),
    [Y]
  ), et = je(
    () => ((Y == null ? void 0 : Y.groups) ?? []).map((B) => ({
      key: B.key,
      label: B.label,
      ...B.count !== void 0 ? { count: B.count } : {}
    })),
    [Y]
  ), dt = !!Y && Me.length > 0, Nt = (Y == null ? void 0 : Y.query) ?? "", Ye = `${(Y == null ? void 0 : Y.key) ?? ""}:${Nt}:${Me.map((B) => B.id).join("|")}`, qe = !E && (I || a) && d ? d(ke) : null, mt = qe == null ? void 0 : qe.error, zt = je(() => !f || E || mt || !ke ? [] : g && !I && !a ? [] : Sv(ke, f(ke), { valid: !0 }), [a, g, f, ke, I, mt, E]), Zt = zt.some((B) => B.kind === "reference"), qt = !!(qe != null && qe.error) && qe.error === qe.result, gt = !!qe && (h || !!qe.error), Qt = m === "popover" && gt && !dt && !a, On = !!mt && (m === "below" ? gt : Qt), Dn = ee(() => {
    const B = wt.current, $e = ye.current, Be = W.current;
    if (!B || !$e || !Be) return;
    const it = B.scrollLeft || 0, Qe = B.scrollTop || 0;
    if ($e.style.transform = `translate(${-it}px, ${-Qe}px)`, B instanceof HTMLTextAreaElement) {
      const tt = getComputedStyle(Be), Ht = (parseFloat(tt.paddingLeft) || 0) + (parseFloat(tt.paddingRight) || 0), vt = Math.max(0, B.clientWidth - Ht);
      vt > 0 && ($e.style.width = `${vt}px`);
    }
  }, []), Wn = Rv({
    wrap: w,
    maxLines: k,
    draft: ke,
    inputRef: wt,
    fieldBoxRef: U,
    focusedRef: Ie,
    selectionRef: _e,
    selectionDirRef: Fe,
    inputClassName: q,
    bare: C,
    hasBrowserButton: !!s,
    syncMirrorScroll: Dn
  }), gn = Wn.useTextarea;
  at(() => {
    if (!Zt) return;
    Dn();
    const B = requestAnimationFrame(Dn);
    return () => cancelAnimationFrame(B);
  }, [Zt, ke, gn, w, I, Dn]);
  const z = (B) => {
    if (E) return;
    const $e = B.target, Be = w ? $e.value.replace(/[\r\n]+/g, " ") : $e.value, it = Math.min($e.selectionStart ?? Be.length, Be.length), Qe = Math.min($e.selectionEnd ?? it, Be.length);
    let tt = it;
    if (he(null), Jt.current = null, !S && Be.startsWith("=")) {
      const vt = Be.slice(1), en = Math.max(0, Math.min(vt.length, tt - 1));
      H.current = vt, pe.current = en, _e.current = { start: en, end: en }, Fe.current = "none", ot(vt), We(en), r == null || r(vt), K == null || K({ start: en, end: en, draft: vt }), i == null || i(), requestAnimationFrame(() => {
        const Ve = wt.current;
        if (!Ve) return;
        const er = Math.min(en, Ve.value.length);
        Ve.setSelectionRange(er, er);
      });
      return;
    }
    tt = Math.max(0, Math.min(Be.length, tt));
    const Ht = Math.max(tt, Math.min(Be.length, Qe));
    H.current = Be, pe.current = tt, _e.current = { start: tt, end: Ht }, Fe.current = ga($e.selectionDirection), ot(Be), We(tt), r == null || r(Be), K == null || K({ start: tt, end: Ht, draft: Be });
  }, Se = (B) => {
    var $e, Be, it;
    if (E) {
      B.key === "Escape" && y && B.stopPropagation();
      return;
    }
    if (!(cn(B.nativeEvent) || Ke || _.current)) {
      if (Q) {
        const Qe = Bi(B.currentTarget), tt = {
          draft: H.current,
          selection: Qe,
          suggestionsOpen: dt,
          setDraft: (Ht, vt, en) => {
            nt(Ht, vt, en ?? "none");
          },
          focusAt: (Ht, vt, en) => {
            Pt(Ht, vt, en ?? "none");
          },
          dismissSuggestions: () => {
            he(H.current);
          }
        };
        if (Q(B, tt) === !0) return;
      }
      if (B.key === "F1" && s) {
        B.preventDefault(), B.stopPropagation(), kn();
        return;
      }
      if (dt) {
        if (B.key === "ArrowDown" || B.key === "ArrowUp") {
          B.preventDefault(), B.stopPropagation(), ($e = ve.current) == null || $e.moveHighlight(B.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((B.key === "Enter" || B.key === "Tab") && !B.shiftKey && (Be = ve.current) != null && Be.activateHighlighted()) {
          B.preventDefault(), B.stopPropagation();
          return;
        }
        if (B.key === "Escape") {
          B.preventDefault(), B.stopPropagation(), he(ke);
          return;
        }
      }
      if (B.key === "Enter") {
        if (w && B.shiftKey) {
          B.preventDefault();
          return;
        }
        if (B.preventDefault(), B.stopPropagation(), mt && x) return;
        Ze("stay");
        return;
      }
      if (B.key === "Tab") {
        const Qe = B.shiftKey ? "shift-tab" : "tab";
        if (mt && x) {
          B.preventDefault();
          return;
        }
        v ? (B.preventDefault(), B.stopPropagation(), Ze(Qe)) : ae.current = Qe;
        return;
      }
      B.key === "Escape" && (B.preventDefault(), y && B.stopPropagation(), ze.current = !0, Jt.current = null, Kt(), o == null || o(), (it = wt.current) == null || it.blur());
    }
  }, Ae = () => {
    if (Wn.isSwapping() || we.current || a === !0) return;
    if (Ie.current = !1, Pe(!1), he(null), E) {
      Kt();
      return;
    }
    if (ze.current) {
      ze.current = !1;
      const it = S ? String(e ?? "").trim() : wr(e);
      H.current = it, pe.current = it.length, _e.current = { start: it.length, end: it.length }, Fe.current = "none", ot(it), We(it.length);
      return;
    }
    if (Jt.current === H.current) return;
    const $e = ae.current;
    ae.current = "stay";
    const Be = d ? d(H.current) : null;
    Be != null && Be.error && x || Ze($e);
  }, Ce = C ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Xn("md"), Ue = s ? { paddingRight: `${ie.box + 8}px` } : {}, lt = Zt ? {
    color: "transparent",
    caretColor: (D == null ? void 0 : D.caretColor) ?? (D == null ? void 0 : D.color) ?? "var(--ui-input-text)"
  } : {}, ft = {
    ...D,
    ...Ue,
    ...lt,
    ...gn ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, Ge = {
    ...D,
    ...Ue,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, Xe = gn ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, Rt = Zt ? {
    segments: zt,
    boxRef: W,
    innerRef: ye,
    boxClassName: `${Ce} ${q} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${gn ? "whitespace-pre-wrap" : ""}`,
    boxStyle: Ge,
    innerStyle: Xe
  } : null;
  return /* @__PURE__ */ R(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...ue ? { "data-testid": ue } : {},
      className: `relative inline-flex flex-col gap-1 ${V}`,
      onMouseDown: (B) => {
        B.target !== wt.current && B.preventDefault();
      },
      children: [
        /* @__PURE__ */ p(
          Av,
          {
            anchorRef: F,
            fieldBoxRef: U,
            leading: N,
            useTextarea: gn,
            bare: C,
            fieldChrome: Ce,
            inputClassName: q,
            fieldInlineStyle: ft,
            mirror: Rt,
            input: {
              value: ke,
              readOnly: E,
              ariaLabel: T,
              placeholder: A,
              suggestionsOpen: dt,
              previewError: mt,
              previewDescribesError: On,
              errorId: le,
              onChange: z,
              onKeyDown: Se,
              onKeyUp: Lt,
              onClick: Lt,
              onSelect: Lt,
              onScroll: Dn,
              onCompositionStart: () => {
                _.current = !0, Ne(!0), he(null);
              },
              onCompositionEnd: () => {
                _.current = !1, Ne(!1), Lt();
              },
              onFocus: () => {
                E || (Ie.current = !0, Pe(!0), he(null), Jt.current = null, ze.current = !1, a !== !0 && (we.current = !1), Lt());
              },
              onBlur: Ae
            },
            setInputNode: Ot,
            icon: ie,
            showBookButton: !!s,
            readOnly: E,
            onBookClick: kn
          }
        ),
        m === "below" && gt && qe && /* @__PURE__ */ p(
          Ju,
          {
            preview: qe,
            errorId: le,
            errorIsResult: qt,
            placement: "below"
          }
        ),
        /* @__PURE__ */ p(
          Ev,
          {
            open: Qt,
            anchorRef: F,
            preview: qe,
            errorId: le,
            errorIsResult: qt
          }
        ),
        dt && Y && /* @__PURE__ */ p(
          Iv,
          {
            menuKey: Ye,
            menuRef: ve,
            anchorRef: F,
            suggestionResult: Y,
            searchItems: Me,
            searchGroups: et,
            panelWidth: G,
            menuMaxHeight: J,
            renderSuggestion: u,
            onSelectSuggestion: Gt,
            onDismiss: () => he(ke)
          }
        )
      ]
    }
  );
}
function $v(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function Dv(t) {
  return t === "error" ? "text-rose-500" : t === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Ex({
  open: t,
  onClose: e,
  entries: n,
  onInsert: r,
  closeOnInsert: o = !0,
  title: i = "Formula browser",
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
  const [w, k] = se(""), [C, N] = se("all"), [D, E] = se(null), [S, T] = se(null), A = M(null), L = M(null), V = M(null), q = Mr().replace(/[^a-zA-Z0-9_-]/g, ""), G = je(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), J = je(() => Uu(n, w), [n, w]), Q = je(() => Ls(J, G), [G, J]), K = je(() => Ls(n, G), [n, G]), re = je(
    () => [
      { key: "all", label: h },
      ...K.map((O) => ({ key: O.key, label: O.label }))
    ],
    [K, h]
  ), ue = je(() => {
    const O = { all: J.length };
    for (const be of J) {
      const ae = Zr(be);
      O[ae] = (O[ae] ?? 0) + 1;
    }
    return O;
  }, [J]), xe = je(
    () => C === "all" ? J : J.filter((O) => Zr(O) === C),
    [C, J]
  ), I = je(
    () => xe.find((O) => O.key === D) ?? xe[0] ?? null,
    [D, xe]
  ), Pe = I ? xe.findIndex((O) => O.key === I.key) : -1, Ke = m && !!g;
  if (ce(() => {
    t && (k(""), N("all"), E(null), T(null));
  }, [t]), ce(() => {
    f === "book" && (!D && xe.length > 0 || D && xe.length > 0 && !xe.some((O) => O.key === D)) && E(xe[0].key);
  }, [D, f, xe]), ce(() => {
    var be, ae;
    if (f !== "book" || Pe < 0) return;
    const O = (be = L.current) == null ? void 0 : be.querySelector(`[data-formula-browser-index="${Pe}"]`);
    (ae = O == null ? void 0 : O.scrollIntoView) == null || ae.call(O, { block: "nearest" });
  }, [C, w, Pe, f]), ce(() => () => {
    V.current && window.clearTimeout(V.current);
  }, []), !t) return null;
  const Ne = (O) => {
    O.disabled || r(O) === !1 || o && e();
  };
  if (f === "simple")
    return /* @__PURE__ */ p(
      Ai,
      {
        open: !0,
        onClose: e,
        title: i,
        icon: s,
        width: d,
        footer: /* @__PURE__ */ p(bs, { children: /* @__PURE__ */ p(sr, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ R("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ p(
            "input",
            {
              type: "text",
              value: w,
              onChange: (O) => k(O.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              className: `w-full ${Xn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          Q.length === 0 ? /* @__PURE__ */ p("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ p("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: Q.map((O) => /* @__PURE__ */ R("section", { "data-formula-browser-group": O.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ p("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: O.label }),
            /* @__PURE__ */ p("ul", { role: "list", className: "flex flex-col gap-0.5", children: O.entries.map((be) => /* @__PURE__ */ p("li", { children: /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                disabled: be.disabled,
                "data-formula-browser-entry": be.key,
                onClick: () => Ne(be),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ R("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ p("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: be.label }),
                  be.detail && /* @__PURE__ */ p("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: be.detail }),
                  be.example && /* @__PURE__ */ p("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: be.example })
                ] })
              }
            ) }, be.key)) })
          ] }, O.key)) })
        ] })
      }
    );
  const de = (O) => v ? O.disabled ? "none" : v(O) : Cv(O, { showInsert: m, canReferenceLine: Ke }), he = (O) => {
    if (!O) return null;
    const be = de(O);
    if (be === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ p(Ma, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (be === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ p(Ma, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (be === "copy") {
      const ae = S === O.key;
      return {
        kind: "copy",
        label: ae ? "Copied" : "Copy syntax",
        icon: ae ? /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ p(Al, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, Te = (O, be = he(O)) => {
    var ae;
    if (!(!O || !be)) {
      if (be.kind === "insert") {
        if (y || r(O) === !1) return;
        o && e();
        return;
      }
      if (be.kind === "reference") {
        if (y) return;
        g == null || g(), o && e();
        return;
      }
      if (be.kind === "copy") {
        const Ie = O.copyText ?? O.insert ?? O.key;
        x ? x(Ie, O) : typeof navigator < "u" && ((ae = navigator.clipboard) != null && ae.writeText) && navigator.clipboard.writeText(Ie).catch(() => {
        }), T(O.key), V.current && window.clearTimeout(V.current), V.current = window.setTimeout(() => T(null), 1500);
      }
    }
  }, Re = () => {
    var O;
    (O = A.current) == null || O.focus();
  }, F = (O) => {
    E(O.key), Re();
  }, U = (O) => {
    if (xe.length === 0) return;
    const be = Pe >= 0 ? Pe : 0, ae = Math.max(0, Math.min(xe.length - 1, be + O));
    E(xe[ae].key);
  }, W = (O) => {
    if (!cn(O)) {
      if (O.key === "ArrowDown") {
        O.preventDefault(), U(1);
        return;
      }
      if (O.key === "ArrowUp") {
        O.preventDefault(), U(-1);
        return;
      }
      if (O.key === "Home" && O.target === A.current) {
        O.preventDefault(), xe.length > 0 && E(xe[0].key);
        return;
      }
      if (O.key === "End" && O.target === A.current) {
        O.preventDefault(), xe.length > 0 && E(xe[xe.length - 1].key);
        return;
      }
      if (O.key === "Enter") {
        if (O.target.tagName === "BUTTON") return;
        O.preventDefault(), Te(I);
      }
    }
  }, ye = (O) => `${q}-row-${O}`, ve = (O) => {
    var ae;
    const be = Zr(O);
    return ((ae = re.find((Ie) => Ie.key === be)) == null ? void 0 : ae.label) ?? be;
  }, ze = he(I), we = I ? /* @__PURE__ */ R(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ p("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: ve(I) }),
        /* @__PURE__ */ p("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: I.label }),
        I.result && /* @__PURE__ */ p(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${Dv(I.result.tone)}`,
            "data-formula-browser-result": !0,
            children: I.result.text
          }
        ),
        I.detail && /* @__PURE__ */ p("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: I.detail }),
        I.example && /* @__PURE__ */ R(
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
    Ai,
    {
      open: !0,
      onClose: e,
      title: i,
      icon: s,
      width: d,
      footer: /* @__PURE__ */ p(bs, { children: /* @__PURE__ */ R("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ R("div", { className: "hidden min-w-0 flex-1 items-center gap-3 text-[10.5px] text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ R("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ R("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "↵" }),
            " ",
            m ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ R("span", { children: [
            /* @__PURE__ */ p("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ R("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ p(sr, { variant: "ghost", onClick: e, children: "Close" }),
          ze && /* @__PURE__ */ R(
            sr,
            {
              variant: "hero",
              onClick: () => Te(I, ze),
              disabled: y && ze.kind !== "copy",
              "data-formula-browser-action": ze.kind,
              children: [
                ze.icon,
                " ",
                ze.label
              ]
            }
          )
        ] })
      ] }) }),
      children: /* @__PURE__ */ R(
        "div",
        {
          className: "flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none",
          "data-formula-browser": !0,
          "data-formula-browser-variant": "book",
          onKeyDown: W,
          children: [
            /* @__PURE__ */ R("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ p(
                "input",
                {
                  ref: A,
                  className: `${Xn("md")} w-full`,
                  value: w,
                  onChange: (O) => {
                    k(O.target.value), N("all"), E(null), T(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${q}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": Pe >= 0 ? ye(Pe) : void 0,
                  autoFocus: !0,
                  spellCheck: !1,
                  "data-formula-browser-search": !0
                }
              ),
              /* @__PURE__ */ p("div", { className: "mt-2 md:hidden", children: /* @__PURE__ */ p(
                "select",
                {
                  value: C,
                  onChange: (O) => N(O.target.value),
                  "aria-label": "Formula browser category",
                  className: `${Xn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: re.map((O) => /* @__PURE__ */ R("option", { value: O.key, children: [
                    O.label,
                    " (",
                    ue[O.key] ?? 0,
                    ")"
                  ] }, O.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ R("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              xe.length,
              " ",
              xe.length === 1 ? "result" : "results",
              w.trim() ? ` for ${w.trim()}` : ""
            ] }),
            /* @__PURE__ */ R("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ p(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: re.map((O) => {
                    const be = C === O.key;
                    return /* @__PURE__ */ R(
                      "button",
                      {
                        type: "button",
                        onClick: () => N(O.key),
                        "aria-pressed": be,
                        "data-formula-browser-category": O.key,
                        className: `flex h-8 shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${be ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ p("span", { className: "truncate", children: O.label }),
                          /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: ue[O.key] ?? 0 })
                        ]
                      },
                      O.key
                    );
                  })
                }
              ),
              /* @__PURE__ */ p(
                "div",
                {
                  ref: L,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${q}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: xe.length === 0 ? /* @__PURE__ */ R("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ p("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: w.trim() ? `No matches for “${w.trim()}”.` : l }),
                    w.trim() && /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          k(""), N("all"), E(null), T(null), Re();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : xe.map((O, be) => {
                    var te, fe;
                    const ae = (I == null ? void 0 : I.key) === O.key, Ie = O.summary ?? ((te = O.result) == null ? void 0 : te.text) ?? "", _ = O.summaryTone ?? ((fe = O.result) == null ? void 0 : fe.tone) ?? "normal";
                    return /* @__PURE__ */ R(
                      "button",
                      {
                        type: "button",
                        id: ye(be),
                        role: "option",
                        "aria-selected": ae,
                        disabled: O.disabled,
                        "data-formula-browser-row": O.key,
                        "data-formula-browser-index": be,
                        "data-formula-browser-entry": O.key,
                        onClick: () => F(O),
                        onDoubleClick: () => Te(O),
                        className: `flex h-[34px] w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${ae ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
                        children: [
                          /* @__PURE__ */ p(
                            "span",
                            {
                              className: "min-w-0 flex-1 truncate font-mono text-[12px] text-[color:var(--ui-text-strong)]",
                              title: O.label,
                              children: O.label
                            }
                          ),
                          Ie && /* @__PURE__ */ p(
                            "span",
                            {
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${$v(_)}`,
                              title: Ie,
                              children: Ie
                            }
                          )
                        ]
                      },
                      O.key
                    );
                  })
                }
              ),
              we
            ] })
          ]
        }
      )
    }
  );
}
export {
  mn as ALL_COLUMNS_PRESET_ID,
  io as ALL_COLUMNS_PRESET_NAME,
  Wt as Button,
  Ob as CardSection,
  js as CheckMark,
  tc as Checkbox,
  bb as Checklist,
  Rb as ChromeHeader,
  Ab as ContentRow,
  lb as ContextMenu,
  ub as ContextMenuDivider,
  cb as ContextMenuItem,
  db as ContextMenuSub,
  pa as DATE_TIME_SUPPORTED_OPERATORS,
  jy as DEFAULT_STAT_EXCLUDED_ROLES,
  Tu as DRAG_ACTIVATION_DISTANCE,
  pf as DROPDOWN_MAX_HEIGHT,
  vb as DatePicker,
  hb as DialogProvider,
  ny as DragGrip,
  jr as DropdownItem,
  Vo as DropdownMenu,
  dc as DropdownSubmenu,
  Vs as DropdownThemeContext,
  Ug as FONTS,
  wb as FloatingChrome,
  yb as FloatingToggle,
  Gg as FontMenu,
  Pb as FormatToolbar,
  Ex as FormulaBrowserDialog,
  Mx as FormulaInput,
  ky as GLIDE_COLUMN_STORE_PREFIX,
  fa as GLIDE_COLUMN_STORE_VERSION,
  mx as GhostValueText,
  By as GlideColumnManagerDialog,
  ix as GlideViewMenu,
  rt as IS_COARSE,
  Zd as IS_TOUCH_CAPABLE,
  Gf as ItemManagerDropdown,
  mb as LongPressMenuProvider,
  dr as MORPH_EASE,
  ln as MORPH_MS,
  Fs as MORPH_OPACITY_MS,
  qo as MenuHighlightContext,
  lc as MenuSearchContext,
  Ai as Modal,
  bs as ModalFooter,
  sr as ModalFooterButton,
  Fb as MorphActionField,
  ay as MorphSearchField,
  ec as NO_SELECTION_IDS,
  zb as NumberInput,
  Bb as PickerField,
  Qv as PopoutWindowContext,
  Lb as RICH_TEXT_STATE_IDLE,
  xb as RadioList,
  Yg as RichTextEditor,
  Zg as SCRUB_PX_PER_STEP,
  $u as SearchMenu,
  Tb as SectionHeader,
  Eb as Seg,
  Ti as SelectionCheck,
  Zl as SelectionContext,
  rc as SelectionFooter,
  fx as SelectionStatsBar,
  Ib as StructureControls,
  Gs as SubmenuContext,
  ab as TAB_PILL,
  Ch as TB_BTN,
  si as TB_BTN_ICON,
  Nh as TB_DANGER,
  yc as TB_DIVIDER,
  Mh as TB_INPUT,
  Mb as TB_NUM,
  Th as TB_PICKER,
  kb as TB_ROW_LABEL,
  Eh as TB_SEG,
  Sb as TB_TOGGLE,
  Nb as TB_TOGGLE_OFF,
  Cb as TB_TOGGLE_ON,
  nc as TabFace,
  ib as ThemeProvider,
  sb as ThemeScope,
  $g as Token,
  Ig as TokenChipView,
  Bg as TokenCompounds,
  ai as ToolButton,
  vr as Tooltip,
  kr as ZOOM_FROM,
  Gb as activeGlideColumnPresetId,
  fv as addClockMinutes,
  Wu as applyCalendarOffset,
  Jb as applyGlideColumnPreset,
  Ou as buildEditCommitBatch,
  hy as buildSearchMenuRows,
  Ay as builtInAllColumnsPreset,
  bf as buttonCloudOf,
  ly as canEditRecordItem,
  ua as clampNumber,
  qu as clockMinutes,
  lf as cloneOverlayClose,
  ne as coarsePx,
  sx as commitEditOperation,
  uy as composeEditedMultiText,
  Yy as computeSelectionStats,
  ev as computeSelectionStatsChunked,
  Ef as countHidden,
  Uy as countReducer,
  Nx as createCatalogSuggestionProvider,
  vx as createClockAdapter,
  yx as createDateAdapter,
  bx as createDurationAdapter,
  ax as createEditSession,
  ml as defaultGlideColumnLayout,
  ux as defaultSelectionStatReducers,
  tv as defaultSelectionStatView,
  Ub as deleteGlideColumnPreset,
  Po as editCellKey,
  Qb as emptyGlideColumnStore,
  sl as enterTarget,
  Db as escapeHtml,
  dv as formatClockTime,
  gv as formatDateTimeOperator,
  gx as formatDateValue,
  hv as formatDurationValue,
  pl as formatPickerValues,
  Zr as formulaCatalogCategory,
  Ls as formulaCatalogGroups,
  Sv as formulaDecorationSegments,
  Yu as formulaFragmentAt,
  df as frameFromParts,
  Ll as getCoarseScale,
  Wo as getDropdownClasses,
  rb as getHardwareKeyboard,
  nb as getLastPointerType,
  ov as ghostCanReset,
  px as ghostOriginLabel,
  rv as ghostPresentation,
  iv as ghostResetLabel,
  nv as ghostValue,
  hx as ghostValueFromLayer,
  Ry as glideColumnPresetList,
  My as glideColumnReorderTargetIndex,
  tx as glideColumnStoreKey,
  ao as glideColumnZoneKeys,
  Lo as glideColumnZoneOfKey,
  Ny as glideColumnZones,
  Dy as glidePresetNameError,
  Ly as glidePresetWidths,
  Xb as groupGlideColumns,
  Aa as groupSelectionState,
  by as hasPickerMatch,
  Xn as inputCls,
  kv as insertFormulaText,
  ry as isDragActivated,
  rx as isGlideCellSelectable,
  cn as isImeConfirm,
  ah as isInteractiveElement,
  qr as isLinkedBoundary,
  Zv as isPhoneViewport,
  gs as isTouchLike,
  Fu as iterateSelectionCells,
  Is as lastPickerSegment,
  As as linkedParentOf,
  fy as matchSearchItem,
  Qy as maxReducer,
  Gy as meanReducer,
  lx as medianReducer,
  Jl as menuAttributesOf,
  _o as menuThemeOf,
  Xy as minReducer,
  jb as moveGlideColumn,
  Pg as nearestChainEdge,
  dl as nearestDragTarget,
  Kl as nearestOverlayOrigin,
  Ey as nextGlideColumnMove,
  Pu as normalizeEditOperation,
  ha as normalizeGlideColumnSpecs,
  Mu as normalizeSpaces,
  jl as observeFrame,
  bn as orderByCatalogue,
  Ur as overlayMorphEnabled,
  lv as parseCalendarOffset,
  uv as parseClockInput,
  av as parseDateInput,
  ma as parseDurationInput,
  Zb as parseGlideColumnStore,
  dy as parseSearchTags,
  mv as parseTypedMathInput,
  yy as pickerCommittedKeys,
  ur as pickerItemKey,
  Du as pickerItemLabel,
  my as pickerSegments,
  xx as planDateTimeEntry,
  kx as planDateTimeMath,
  Sx as planDateTimeMathAcrossTargets,
  wx as planDateTimePaste,
  Hy as planEditOperation,
  af as playOverlayClose,
  sf as playOverlayOpen,
  il as preprocessTokenHtml,
  Iy as presetListFor,
  wv as previewTypedMath,
  Zy as rangeReducer,
  Er as readFrame,
  nx as remapGlideSpan,
  Yb as renameGlideColumnPreset,
  Ty as reorderGlideColumn,
  qb as resetGlideColumnOrder,
  zg as resolveCompoundArrow,
  Cv as resolveFormulaBrowserAction,
  In as resolveGlideColumns,
  br as resolvePickerSegment,
  hl as resolvePickerText,
  cy as resolveRecordEdit,
  _b as revealGlideColumns,
  Zn as revealRowInScroller,
  uf as safeAreaInsets,
  ir as sameSelection,
  Tg as sanitizeRichText,
  Vb as saveGlideColumnPreset,
  ey as scrubbedValue,
  Uu as searchFormulaCatalog,
  zy as searchGlideColumns,
  Iu as searchMenuContent,
  vf as segModeOf,
  qy as selectionStatsRanges,
  ex as serializeGlideColumnStore,
  eb as setCoarseScale,
  Wb as setGlideColumnFrozen,
  Ta as setSelected,
  Cy as showAllGlideColumns,
  Kb as snapshotGlideColumnLayout,
  Cx as splitFormulaEntry,
  Qg as steppedValue,
  wr as stripFormulaEntryPrefix,
  $b as stripRichText,
  Ag as stripTokenWrappers,
  Jy as sumReducer,
  Hb as toggleGlideColumn,
  Mf as toggleSelected,
  Gn as tokenChainAt,
  Vr as tokenChainAtBoundary,
  Dg as tokenIndexAt,
  Do as tokenKey,
  Lg as tokenLinkFlags,
  Og as tokenSpaceMarkerRanges,
  cx as uniqueCountReducer,
  xy as unknownPickerValues,
  tb as useCoarse,
  _i as useCoarseItemTap,
  Ct as useCoarseScale,
  cr as useCoarseSize,
  Fo as useCurrentDocument,
  Bo as useCurrentWindow,
  fb as useDialog,
  Bs as useDropdownPosition,
  Ys as useDropdownTheme,
  dx as useGlideSelectionStats,
  ob as useHardwareKeyboard,
  hc as useInputSize,
  Js as useItemSize,
  nn as useKitTheme,
  ef as useLastPointerType,
  pb as useLongPressOptOut,
  Xs as useMenuHighlight,
  Vf as useMenuSearch,
  Ho as useOverlayMorph,
  Os as usePopoutWindow,
  Dr as usePortalTarget,
  Gl as useRevealRowOnOpen,
  Ql as useSelection,
  Tf as useSelectionContext,
  Sh as useSlidingPill,
  gb as useTouchMode,
  iy as useVerticalDragReorder,
  oy as verticalDragTransforms,
  cf as visualViewportBox,
  ox as withGlideCellSelectable
};
