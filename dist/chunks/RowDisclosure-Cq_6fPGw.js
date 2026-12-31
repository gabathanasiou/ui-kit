"use client";
var Co = Object.defineProperty;
var Ao = (e, t, n) => t in e ? Co(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var sr = (e, t, n) => Ao(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as d, jsxs as j, Fragment as nt } from "react/jsx-runtime";
import Pt, { useState as ae, useEffect as ue, useRef as T, useContext as en, createContext as tn, useCallback as se, useLayoutEffect as et, useMemo as We, useId as Or, useImperativeHandle as Ro } from "react";
import * as Ie from "@radix-ui/react-dropdown-menu";
import { Minus as Mo, Check as gr, Search as ur, X as Un, Pencil as Lo, CopyPlus as Io, Trash2 as vi, RotateCcw as Po, Plus as vr, ChevronRight as Pr, ChevronLeft as Ko, ChevronDown as Bn, Info as zo, Anchor as Ho } from "lucide-react";
import { createPortal as Br, flushSync as Fo } from "react-dom";
import { computePosition as Ii, offset as Pi, flip as Ki, shift as zi, size as _o, autoUpdate as Oo, arrow as Bo } from "@floating-ui/react-dom";
import { o as qo, v as Vo, s as jo } from "./roles-D7gkMzdR.js";
const An = typeof window < "u", rt = An && window.matchMedia("(pointer: coarse)").matches, na = An && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function ra() {
  return An && window.matchMedia("(max-width: 600px)").matches;
}
let br = 0.5;
const jn = /* @__PURE__ */ new Set();
function ia(e) {
  br = Math.max(0, Math.min(1, e)), jn.forEach((t) => t());
}
function qr() {
  return br;
}
function oa() {
  const [, e] = ae(0);
  return ue(() => {
    const t = () => e((n) => n + 1);
    return jn.add(t), () => {
      jn.delete(t);
    };
  }, []), rt && br > 0;
}
function mt() {
  const [, e] = ae(0);
  return ue(() => {
    const t = () => e((n) => n + 1);
    return jn.add(t), () => {
      jn.delete(t);
    };
  }, []), br;
}
function ge(e, t, n) {
  return rt ? Math.round(e + (t - e) * n) : e;
}
function qn(e, t) {
  const n = mt();
  return rt && n > 0 ? {
    padding: `${ge(e.py, t.py, n)}px ${ge(e.px, t.px, n)}px`,
    fontSize: `${ge(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
function Vr() {
  const e = mt(), t = rt && e > 0;
  return {
    box: t ? ge(28, 36, e) : 20,
    icon: t ? ge(16, 20, e) : 14
  };
}
function sa(e) {
  return e === "touch" || e === "pen";
}
let En = null;
const Kr = /* @__PURE__ */ new Set();
An && window.addEventListener("pointerdown", (e) => {
  En = e.pointerType, Kr.forEach((t) => t());
}, !0);
function ca() {
  return En;
}
function aa() {
  const [, e] = ae(0), t = T(En);
  return ue(() => {
    const n = () => {
      t.current !== En && (t.current = En, e((r) => r + 1));
    };
    return Kr.add(n), () => {
      Kr.delete(n);
    };
  }, []), En;
}
const Hi = ["(any-hover: hover)", "(any-pointer: fine)"];
function Fi() {
  return An ? Hi.some((e) => window.matchMedia(e).matches) : !1;
}
let dr = Fi();
const zr = /* @__PURE__ */ new Set();
function bi(e) {
  dr !== e && (dr = e, zr.forEach((t) => t()));
}
var Li;
if (An) {
  const e = () => bi(Fi());
  for (const o of Hi) {
    const u = window.matchMedia(o);
    (Li = u.addEventListener) == null || Li.call(u, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (o) => {
    o.isComposing || o.keyCode !== 229 && (o.key === "Enter" || o.key === "Backspace" || o.key === "Process" || o.key === "Unidentified" || bi(!0));
  });
  let n = null, r = null;
  const i = "__penClick", s = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (o) => {
    o.pointerType !== "pen" || o.button !== 0 || (n = { x: o.clientX, y: o.clientY });
  }, !0), window.addEventListener("pointerup", (o) => {
    if (o.pointerType !== "pen") return;
    const u = n;
    if (n = null, !u || Math.hypot(o.clientX - u.x, o.clientY - u.y) > 8) return;
    const l = o.target;
    if (!l || !l.isConnected) return;
    if (l instanceof HTMLInputElement && s.has(l.type)) {
      try {
        l.showPicker();
      } catch {
      }
      return;
    }
    const g = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    g[i] = !0, r = { x: o.clientX, y: o.clientY, time: Date.now() }, l.dispatchEvent(g);
  }, !0), window.addEventListener("click", (o) => {
    o[i] || r && Date.now() - r.time < 1e3 && Math.hypot(o.clientX - r.x, o.clientY - r.y) < 12 && (o.preventDefault(), o.stopPropagation());
  }, !0);
}
function la() {
  return dr;
}
function ua() {
  const [, e] = ae(0);
  return ue(() => {
    const t = () => e((n) => n + 1);
    return zr.add(t), () => {
      zr.delete(t);
    };
  }, []), dr;
}
const Wo = "[data-modal-stack]", Go = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Hr = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', Yo = 2, Uo = 4, fr = /* @__PURE__ */ new WeakMap();
function hr(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Ft(e) {
  if (!hr(e)) return !1;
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
function Jt(e) {
  var r;
  if (!Ft(e) || !e.isConnected) return !1;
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
function hn(e, t) {
  if (!Jt(e)) return !1;
  try {
    e.focus();
  } catch {
    return !1;
  }
  return t.activeElement === e;
}
function Wn(e) {
  if (!Ft(e) || !e.isConnected) return { next: [], prev: [] };
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(Hr)).filter((s) => Ft(s) && s !== e && !e.contains(s) && Jt(s)), r = [], i = [];
  for (const s of n) {
    const o = e.compareDocumentPosition(s);
    o & Uo ? r.push(s) : o & Yo && i.unshift(s);
  }
  return { next: r, prev: i };
}
function Xo(e) {
  let t = null;
  if (hr(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    hr(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(Go);
  return Ft(n) ? n : Ft(t) ? t : null;
}
function Qo(e) {
  return fr.get(e);
}
function Zo() {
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
function Xn(e) {
  let t = e ? Qo(e) : void 0;
  if (t || (t = Zo(), e && fr.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (u) => ({
    el: u,
    seq: ++t.seq,
    ...Wn(u)
  }), r = (u) => {
    t.lastRestore = null;
    const l = Xo(u.target);
    t.pointer = l ? n(l) : null;
  }, i = (u) => {
    const l = u.target;
    Ft(l) && l !== e.body && (t.lastRestore = null, t.focused = n(l));
  }, s = () => Jo(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", i, !0);
  const o = e.defaultView;
  return o == null || o.addEventListener("pagehide", s), o == null || o.addEventListener("beforeunload", s), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("pagehide", s), o == null || o.removeEventListener("beforeunload", s);
  }, t;
}
function Jo(e) {
  var n;
  if (!e) return;
  const t = fr.get(e);
  if (t)
    try {
      (n = t.cleanup) == null || n.call(t);
    } finally {
      t.cleanup = null, t.installed = !1, t.pointer = null, t.focused = null, t.lastRestore = null, fr.delete(e);
    }
}
typeof document < "u" && Xn(document);
function da(e, t) {
  var m, a;
  const n = Xn(e), r = (h) => Ft(h) && Ft(t) && t.contains(h), i = Ft(e.activeElement) && !r(e.activeElement) ? e.activeElement : null, s = i && Jt(i) ? i : null, o = i ? ((m = n.focused) == null ? void 0 : m.el) === i ? n.focused.seq : ((a = n.pointer) == null ? void 0 : a.el) === i ? n.pointer.seq : 0 : 0, u = [n.pointer, n.focused].filter((h) => !!h && !r(h.el)).sort((h, p) => p.seq - h.seq)[0];
  let l = null, g = [], f = [];
  return u && u.seq > o ? Jt(u.el) ? (l = u.el, { next: g, prev: f } = Wn(l)) : (g = u.next, f = u.prev) : s ? (l = s, { next: g, prev: f } = Wn(l)) : u && (g = u.next, f = u.prev), { doc: e, opener: l, next: g, prev: f, openSeq: ++n.openSeq };
}
function fa(e, t) {
  const n = e.doc, r = Xn(n), i = Ft(n.activeElement) ? n.activeElement : null, s = !!i && hr(t) && t.contains(i), o = i && !s && Jt(i) ? i : null;
  if (o) {
    const a = r.lastRestore;
    if (!(!!a && a.el === o && e.openSeq < a.openSeq)) return "kept";
  }
  const u = (a) => (r.lastRestore = { el: a, openSeq: e.openSeq }, "restored");
  if (hn(e.opener, n)) return u(e.opener);
  for (const a of e.next)
    if (hn(a, n)) return u(a);
  for (const a of e.prev)
    if (hn(a, n)) return u(a);
  const l = Array.from(n.querySelectorAll(Wo)).filter((a) => Ft(a) && a.getAttribute("data-state") === "open" && !!a.ownerDocument && a.ownerDocument === n), g = l[l.length - 1] ?? null;
  if (g) {
    const a = Array.from(g.querySelectorAll(Hr)).find(Jt) ?? null;
    if (hn(a, n)) return u(a);
    if (Jt(g) && hn(g, n)) return u(g);
  }
  const f = n.querySelector('main, [role="main"]');
  if (Ft(f) && Jt(f)) {
    if (hn(f, n)) return u(f);
    const h = !f.hasAttribute("tabindex");
    h && (f.setAttribute("tabindex", "-1"), f.setAttribute("data-focus-fallback", ""));
    let p = !1;
    try {
      f.focus(), p = n.activeElement === f;
    } catch {
      p = !1;
    }
    if (p)
      return h && f.addEventListener("blur", () => {
        f.removeAttribute("tabindex"), f.removeAttribute("data-focus-fallback");
      }, { once: !0 }), u(f);
    h && (f.removeAttribute("tabindex"), f.removeAttribute("data-focus-fallback"));
  }
  const m = Array.from(n.querySelectorAll(Hr)).find(Jt) ?? null;
  return hn(m, n) ? u(m) : "none";
}
const jr = tn(null), es = jr.Provider;
function ts({ value: e, children: t }) {
  return e != null && e.document && Xn(e.document), /* @__PURE__ */ d(es, { value: e, children: t });
}
const ha = Object.assign(jr, {
  Provider: ts
});
function Wr() {
  const e = en(jr);
  return e != null && e.document && Xn(e.document), e;
}
function Qn() {
  const e = Wr();
  return e ? e.document.body : null;
}
function yr() {
  const e = Wr();
  return e ? e.document : typeof document < "u" ? document : null;
}
function _i() {
  return Wr() ?? (typeof window < "u" ? window : null);
}
const Gt = 220, wr = "cubic-bezier(0.32, 0.72, 0, 1)", Gr = 170, mn = 0.94, ns = ["data-theme", "data-mode", "data-accent", "data-surface", "data-context"];
function Oi(e) {
  if (!e || e === "none") return [1, 0, 0, 1, 0, 0];
  const t = e.match(/^matrix\(([^)]+)\)$/);
  if (!t) return [1, 0, 0, 1, 0, 0];
  const n = t[1].split(",").map(Number);
  return n.length !== 6 || n.some((r) => !Number.isFinite(r)) ? [1, 0, 0, 1, 0, 0] : n;
}
function Bi(e) {
  if (!e || e === "none") return !0;
  const [t, n, r, i, s, o] = Oi(e);
  return Math.abs(t - 1) < 5e-4 && Math.abs(n) < 5e-4 && Math.abs(r) < 5e-4 && Math.abs(i - 1) < 5e-4 && Math.abs(s) < 5e-4 && Math.abs(o) < 5e-4;
}
function On(e) {
  if (!e) return null;
  try {
    const t = e();
    return t ? { left: t.left, top: t.top, width: t.width, height: t.height } : null;
  } catch {
    return null;
  }
}
function rs(e) {
  const t = e.offsetWidth, n = e.offsetHeight;
  if (t <= 0 && n <= 0) return null;
  const r = getComputedStyle(e);
  if (r.visibility === "hidden") return null;
  const i = e.getBoundingClientRect();
  if (i.width <= 0 && i.height <= 0) return null;
  const [s, o, u, l, g, f] = Oi(r.transform), m = r.transformOrigin.split(" ").map(parseFloat), a = Number.isFinite(m[0]) ? m[0] : 0, h = Number.isFinite(m[1]) ? m[1] : 0, p = a - (s * a + u * h) + g, x = h - (o * a + l * h) + f;
  return {
    left: i.left - p,
    top: i.top - x,
    width: t,
    height: n
  };
}
function is(e) {
  const t = e.parentElement, n = {};
  let r = t;
  for (; r && r !== e.ownerDocument.documentElement; ) {
    for (const i of ns)
      !(i in n) && r.hasAttribute(i) && (n[i] = r.getAttribute(i) ?? "");
    r = r.parentElement;
  }
  return {
    ancestorClass: (t == null ? void 0 : t.getAttribute("class")) ?? "",
    ancestorAttrs: n
  };
}
function Mr(e, t) {
  if (!e.isConnected) return null;
  const n = rs(e);
  if (!n) return null;
  const r = getComputedStyle(e), i = parseFloat(r.opacity), s = Array.from(e.querySelectorAll("input, textarea")).map((u, l) => {
    const g = u, f = u.tagName === "INPUT" && (g.type === "checkbox" || g.type === "radio");
    return {
      index: l,
      value: u.value,
      ...f ? { checked: g.checked } : {}
    };
  }), o = is(e);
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
function os(e, t, n) {
  if (n.size === 0) return t;
  const r = Array.from(e.querySelectorAll("*")), i = [];
  for (const [s, o] of n) {
    if (!o.top && !o.left) continue;
    const u = s === e ? -1 : r.indexOf(s);
    (u >= 0 || s === e) && i.push({ index: u, top: o.top, left: o.left });
  }
  return i.length ? { ...t, scroll: i } : t;
}
function ss(e, t) {
  return `translate(${t.left - e.left}px, ${t.top - e.top}px) scale(${t.width / e.width}, ${t.height / e.height})`;
}
function Dn(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function yi(e, t, n, r) {
  const i = ++e.current, s = t.getBoundingClientRect();
  t.style.transition = "none", t.style.transform = ss(s, n), t.style.transformOrigin = "0 0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      e.current === i && (t.style.transition = `transform ${Gt}ms ${wr}, opacity 180ms ease`, t.style.transform = "none", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", r == null || r());
      }, Gt + 80));
    });
  });
}
function qi(e, t) {
  const n = t.left + t.width / 2, r = t.top + t.height / 2;
  return {
    x: n < e.left ? 0 : n > e.left + e.width ? 1 : 0.5,
    y: r < e.top ? 0 : r > e.top + e.height ? 1 : 0.5
  };
}
function Vi(e, t) {
  const n = (t == null ? void 0 : t()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = e.getBoundingClientRect();
  return qi({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function cs(e, t, n, r) {
  const i = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${mn})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === i && requestAnimationFrame(() => {
      if (e.current !== i) return;
      const s = Vi(t, n);
      t.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, t.style.transition = `transform ${Gt}ms ${wr}, opacity ${Gr}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "", r == null || r());
      }, Gt + 60);
    });
  });
}
function as(e, t, n, r) {
  const i = ++e.current, s = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, o = getComputedStyle(t), u = parseFloat(o.opacity), l = !Bi(o.transform) || Number.isFinite(u) && u < 0.999, g = Vi(t, n);
  t.style.transition = `transform ${Gt}ms ${wr}, opacity ${Gr}ms ease`, l || (t.style.transformOrigin = `${g.x * 100}% ${g.y * 100}%`), t.style.transform = l ? `matrix(${mn}, 0, 0, ${mn}, 0, 0)` : `scale(${mn})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === i && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== i || t.isConnected || (t.style.transition = s.transition, t.style.transform = s.transform, t.style.transformOrigin = s.transformOrigin, t.style.opacity = s.opacity, t.style.pointerEvents = s.pointerEvents, t.style.visibility = s.visibility);
    }));
  }, Gt + 60);
}
function ls(e, t, n, r) {
  const i = e.cloneNode(!0), s = e.getBoundingClientRect(), o = r ?? null, u = o ? o.rect : s.width > 0 || s.height > 0 ? s : n ?? s, l = { left: u.left, top: u.top, width: u.width, height: u.height };
  let g = (o == null ? void 0 : o.anchor) ?? null;
  !g && (!o || e.isConnected) && (g = On(t));
  const f = g ? qi({ left: l.left, top: l.top, width: l.width, height: l.height }, g) : { x: 0.5, y: 0.5 }, m = o ? o.opacity : 1, a = o ? !Bi(o.transform) || Number.isFinite(m) && m < 0.999 : !1;
  i.setAttribute("data-morph-clone", ""), i.setAttribute("aria-hidden", "true"), i.style.pointerEvents = "none", i.style.position = "fixed", i.style.left = `${l.left}px`, i.style.top = `${l.top}px`, i.style.margin = "0", i.style.visibility = "visible", i.style.transition = "none", o && (i.style.width = `${l.width}px`, i.style.height = `${l.height}px`, i.style.boxSizing = "border-box"), o && a ? (i.style.transformOrigin = o.transformOrigin, i.style.transform = o.transform, i.style.opacity = String(Number.isFinite(m) ? m : 1)) : (i.style.transformOrigin = `${f.x * 100}% ${f.y * 100}%`, i.style.transform = "none", i.style.opacity = o ? String(Number.isFinite(m) ? m : 1) : "");
  const h = e.ownerDocument, p = h.createElement("div");
  if (p.setAttribute("data-morph-clone-shell", ""), p.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;", o != null && o.ancestorClass && p.setAttribute("class", o.ancestorClass), o != null && o.ancestorAttrs)
    for (const [x, y] of Object.entries(o.ancestorAttrs)) p.setAttribute(x, y);
  if (p.appendChild(i), h.body.appendChild(p), o) {
    const x = Array.from(i.querySelectorAll("*"));
    for (const S of o.scroll) {
      const b = S.index === -1 ? i : x[S.index];
      b && (b.scrollTop = S.top, b.scrollLeft = S.left);
    }
    const y = i.querySelectorAll("input, textarea");
    for (const S of o.fields) {
      const b = y[S.index];
      b && (S.checked !== void 0 ? b.checked = S.checked : b.value = S.value);
    }
  }
  i.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      i.isConnected && (i.style.transition = `transform ${Gt}ms ${wr}, opacity ${Gr}ms ease`, i.style.transform = a ? `matrix(${mn}, 0, 0, ${mn}, 0, 0)` : `scale(${mn})`, i.style.opacity = "0", window.setTimeout(() => {
        i.isConnected && i.remove(), p.isConnected && p.remove();
      }, Gt + 60));
    });
  });
}
function Zn(e) {
  const t = T(null), [n, r] = ae(!1), i = T(null), s = T(null), o = T(null), u = T(/* @__PURE__ */ new Map()), l = T(!1), g = T(0), f = se((b) => {
    if (e.ref && (e.ref.current = b), b) {
      g.current = 0, t.current = b, l.current = !1, s.current = null, u.current.clear();
      const X = On(p.current);
      X && (o.current = X);
      const L = b.getBoundingClientRect();
      (L.width > 0 || L.height > 0) && (i.current = { left: L.left, top: L.top, width: L.width, height: L.height });
      const Q = Mr(b, o.current);
      Q && (s.current = Q), r(!0);
      return;
    }
    const C = t.current, N = ++g.current;
    queueMicrotask(() => {
      if (N !== g.current || t.current !== C || (t.current = null, r(!1), !C || !e.cloneOnUnmount) || C.style.visibility === "hidden" || !Dn(y.current) || !a.current && !l.current) return;
      const X = s.current;
      l.current = !1, X && ls(
        C,
        p.current,
        i.current,
        os(C, X, u.current)
      );
    });
  }, []), m = se(() => {
    const b = t.current;
    if (!b || !b.isConnected) return;
    const C = On(p.current);
    C && (o.current = C);
    const N = Mr(b, o.current);
    if (N && (s.current = N), getComputedStyle(b).transform === "none") {
      const L = b.getBoundingClientRect();
      (L.width > 0 || L.height > 0) && (i.current = { left: L.left, top: L.top, width: L.width, height: L.height });
    }
  }, []), a = T(e.visible);
  a.current = e.visible;
  const h = T(e.visible), p = T(e.anchor ?? null);
  p.current = e.anchor ?? null;
  const x = T(e.onClosed);
  x.current = e.onClosed;
  const y = T(e.morph !== !1);
  y.current = e.morph !== !1;
  const S = T(0);
  return et(() => {
    if (!n || !a.current || !Dn(y.current)) return;
    const b = t.current;
    b && (l.current = !1, cs(S, b, p.current));
  }, [n, e.visible]), ue(() => {
    if (!n) return;
    let b = 0;
    const C = () => {
      b = 0, m(), b = requestAnimationFrame(C);
    };
    return b = requestAnimationFrame(C), () => {
      b && cancelAnimationFrame(b);
    };
  }, [n, m]), ue(() => {
    if (!n) return;
    const b = t.current;
    if (!b) return;
    const C = (N) => {
      const X = N.target;
      if (!X || X.nodeType !== 1) return;
      const L = X;
      u.current.set(L, { top: L.scrollTop, left: L.scrollLeft });
    };
    return b.addEventListener("scroll", C, !0), () => b.removeEventListener("scroll", C, !0);
  }, [n]), et(() => {
    var Q;
    const b = h.current;
    if (h.current = e.visible, e.visible || !b) return;
    const C = t.current;
    if (!C || !Dn(y.current)) {
      l.current = !1, (Q = x.current) == null || Q.call(x);
      return;
    }
    l.current = !0;
    const N = On(p.current);
    N && (o.current = N);
    const X = Mr(C, o.current);
    X && (s.current = X), as(S, C, () => o.current ?? On(p.current), () => {
      var Z;
      l.current = !1, (Z = x.current) == null || Z.call(x);
    });
  }, [e.visible]), ue(() => {
    if (!n || !a.current) return;
    const b = (C) => {
      const N = t.current;
      N && N.contains(C.target) && C.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", b, { capture: !0 }), () => document.removeEventListener("wheel", b, { capture: !0 });
  }, [n]), ue(() => {
    if (!n || !a.current) return;
    const b = (C) => {
      const N = t.current;
      N && N.contains(C.target) && C.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", b, { capture: !0 }), () => document.removeEventListener("touchmove", b, { capture: !0 });
  }, [n]), f;
}
let xn = null;
function ji(e) {
  return xn == null || xn(), xn = e, () => {
    xn === e && (xn = null);
  };
}
function us(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function cr(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function ds(e) {
  return e ? {
    left: cr(e, "--ui-safe-area-left"),
    right: cr(e, "--ui-safe-area-right"),
    top: cr(e, "--ui-safe-area-top"),
    bottom: cr(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function fs(e, t, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, s = Math.max(e.x, i.x), o = Math.max(e.y, i.y), u = Math.min(e.x + e.width, i.x + i.width), l = Math.min(e.y + e.height, i.y + i.height), g = {
    x: s,
    y: o,
    width: Math.max(0, u - s),
    height: Math.max(0, l - o)
  };
  return { visual: e, layout: t, safe: n, usable: g, scale: r > 0 ? r : 1 };
}
function Nn(e) {
  var s;
  const t = us(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = ds(e.document), i = typeof ((s = e.visualViewport) == null ? void 0 : s.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return fs(t, n, r, i);
}
function Wi(e) {
  const t = (u) => Math.round(u), n = (u) => Math.round(u * 100) / 100, { visual: r, layout: i, safe: s, usable: o } = e;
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
const Vn = /* @__PURE__ */ new WeakMap();
function hs(e, t) {
  const n = Vn.get(e);
  if (!n) return;
  n.raf = 0;
  const r = Nn(e), i = Wi(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const s of [...t]) s(r);
  }
}
function ps(e) {
  const t = /* @__PURE__ */ new Set(), n = Nn(e), r = {
    refs: 0,
    callbacks: t,
    lastKey: Wi(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const u = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (l) => setTimeout(() => l(Date.now()), 0);
    r.raf = u(() => hs(e, t));
  }, s = e.visualViewport, o = e.document;
  return s == null || s.addEventListener("resize", i), s == null || s.addEventListener("scroll", i), e.addEventListener("resize", i), e.addEventListener("orientationchange", i), e.addEventListener("pageshow", i), o == null || o.addEventListener("focusin", i, !0), o == null || o.addEventListener("focusout", i, !0), r.cleanup = () => {
    s == null || s.removeEventListener("resize", i), s == null || s.removeEventListener("scroll", i), e.removeEventListener("resize", i), e.removeEventListener("orientationchange", i), e.removeEventListener("pageshow", i), o == null || o.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("focusout", i, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, Vn.set(e, r), r;
}
function ms(e, t) {
  let n = Vn.get(e);
  return n || (n = ps(e)), n.refs += 1, n.callbacks.add(t), t(Nn(e)), () => {
    const r = Vn.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), Vn.delete(e)));
  };
}
const gs = 384;
function Yr({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: s = 4,
  padding: o = 8,
  maxHeight: u,
  minHeight: l = 32,
  onPosition: g
}) {
  const f = _i(), m = T(f);
  m.current = f;
  const a = T(g);
  a.current = g, et(() => {
    if (!n) return;
    let h = 0, p = !1;
    const x = () => {
      h || (h = requestAnimationFrame(y));
    }, y = () => {
      if (h = 0, p) return;
      const Q = m.current, Z = e.current, v = t.current;
      if (!Q || !Z || !v || !v.isConnected) return;
      const $ = (r == null ? void 0 : r.current) ?? v, k = Nn(Q).usable, M = u ?? Number.POSITIVE_INFINITY, A = Math.min(l, M), G = Math.max(0, v.offsetHeight - $.offsetHeight), B = Math.max(A, Math.ceil($.scrollHeight + G)), z = Math.min(B, M);
      v.style.maxHeight = `${z}px`;
      let V = z;
      const Y = i == null ? void 0 : i.current;
      Ii(Y ? {
        getBoundingClientRect: () => ({
          left: Y.left,
          top: Y.top,
          width: Y.width,
          height: Y.height,
          right: Y.left + Y.width,
          bottom: Y.top + Y.height,
          x: Y.left,
          y: Y.top,
          toJSON: () => {
          }
        })
      } : Z, v, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Pi(s),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Ki({ boundary: k, padding: o, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          zi({ boundary: k, padding: o }),
          _o({
            boundary: k,
            padding: o,
            apply({ availableHeight: O }) {
              V = Math.max(A, Math.floor(Math.min(M, O))), v.style.maxHeight = `${V}px`;
            }
          })
        ]
      }).then(({ x: O, y: ie, placement: D }) => {
        p || !Number.isFinite(O) || !Number.isFinite(ie) || a.current({
          top: Math.round(ie),
          left: Math.round(O),
          maxH: V,
          side: D.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    y();
    const S = m.current, b = (S == null ? void 0 : S.document) ?? null, C = (Q) => {
      const Z = Q ?? (S ? Nn(S) : null);
      Z && Z.scale > 1 || x();
    }, N = (Q) => {
      var v, $;
      const Z = Q.target;
      Z && ((v = t.current) != null && v.contains(Z) || ($ = r == null ? void 0 : r.current) != null && $.contains(Z)) || x();
    }, X = S ? ms(S, C) : () => {
    };
    b == null || b.addEventListener("scroll", N, { capture: !0, passive: !0 });
    let L = null;
    return typeof ResizeObserver < "u" && (L = new ResizeObserver(() => x()), e.current && L.observe(e.current), t.current && L.observe(t.current), r != null && r.current && L.observe(r.current)), () => {
      p = !0, h && cancelAnimationFrame(h), X(), b == null || b.removeEventListener("scroll", N, { capture: !0 }), L == null || L.disconnect();
    };
  }, [n, e, t, r, i, s, o, u, l]);
}
const vs = 14, bs = 900, Gi = 1e3;
let Sn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  Sn = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const ys = 12;
function Yi(e, t) {
  const n = Date.now() - Sn.at < Gi, r = Math.hypot(t.clientX - Sn.x, t.clientY - Sn.y) <= ys, i = !!Sn.target && e.contains(Sn.target);
  return rt && n && r && !i;
}
function Ui() {
  const e = T(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && Yi(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function xr(e, t = !1) {
  const n = Ui(), r = T(null), i = T(0), s = (f, m, a) => {
    let h = 0;
    const p = () => {
      f.removeEventListener("click", x, !0), f.removeEventListener("pointerdown", y, !0), h && window.clearTimeout(h);
    }, x = (S) => {
      if (Math.hypot(S.clientX - m, S.clientY - a) > 14) {
        p();
        return;
      }
      S.preventDefault(), S.stopImmediatePropagation(), p();
    }, y = () => p();
    f.addEventListener("click", x, !0), f.addEventListener("pointerdown", y, !0), h = window.setTimeout(p, 600);
  }, o = (f) => {
    !rt || t || f.pointerType !== "touch" || (r.current = { x: f.clientX, y: f.clientY, t: Date.now(), doc: f.currentTarget.ownerDocument });
  }, u = (f) => {
    if (!rt || t || f.pointerType !== "touch") return;
    const m = r.current;
    if (r.current = null, !m) return;
    if (Math.hypot(f.clientX - m.x, f.clientY - m.y) > vs) {
      s(m.doc, f.clientX, f.clientY);
      return;
    }
    if (Date.now() - m.t > bs) return;
    i.current = Date.now();
    const a = f.currentTarget;
    e(), a.click(), s(m.doc, f.clientX, f.clientY);
  }, l = () => {
    r.current = null;
  }, g = () => Date.now() - i.current < Gi;
  return {
    onPointerDown: o,
    onPointerUp: u,
    onPointerCancel: l,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: g
  };
}
const Xi = tn(null);
function Qi(e, t) {
  const n = e.mode ?? (t == null ? void 0 : t.mode) ?? "dark", r = e.surface ?? (t == null ? void 0 : t.surface) ?? "neutral", i = e.context ?? (t == null ? void 0 : t.context) ?? "surface", s = e.accent ?? (t == null ? void 0 : t.identityAccent) ?? "zinc", o = e.accent !== void 0 && e.surface === void 0 && e.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || o ? s : "zinc", identityAccent: s, surface: r, context: i };
}
function Zi({ theme: e, children: t }) {
  return /* @__PURE__ */ d(Xi.Provider, { value: e, children: t });
}
function pa({ mode: e, accent: t, surface: n, context: r, children: i }) {
  const s = gn();
  return /* @__PURE__ */ d(Zi, { theme: Qi({ mode: e, accent: t, surface: n, context: r }, s), children: i });
}
function ma({ mode: e, accent: t, surface: n, context: r, children: i, className: s, style: o }) {
  const u = gn(), l = Qi({ mode: e, accent: t, surface: n, context: r }, u);
  return /* @__PURE__ */ d(Zi, { theme: l, children: /* @__PURE__ */ d(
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
function gn() {
  return en(Xi);
}
function ws(e, t = "dark") {
  return e ? e.context === "surface" ? e.mode : e.mode === "light" ? "light" : e.accent === "emerald" ? "emerald" : e.accent === "blue" ? "blue" : "dark" : t;
}
function Ji(e, t) {
  if (e)
    return (e === "light" || e === "dark") && t ? {
      theme: e,
      attrs: { "data-theme": e, "data-mode": e, "data-accent": t.accent }
    } : { theme: e, attrs: { "data-theme": e } };
  if (!t) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (t.context === "chrome") {
    const n = ws(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function ga(e, t = "light") {
  return (e == null ? void 0 : e.mode) ?? t;
}
function xs(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function ks(e) {
  const n = e.getBoundingClientRect().top + e.clientTop;
  return { top: n, bottom: n + e.clientHeight };
}
function Ss(e, t, n, r) {
  let i = t;
  const s = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const o of s) {
    if (o === r || o.contains(r) || r.contains(o) || getComputedStyle(o).position !== "sticky") continue;
    const u = o.getBoundingClientRect();
    u.width <= 0 || u.height <= 0 || u.top <= t + 1 && u.bottom > t && (i = Math.max(i, Math.min(u.bottom, n)));
  }
  return i;
}
function $s(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function Es(e) {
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
function ln(e, t = "nearest", n) {
  var y;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((y = r.visualViewport) == null ? void 0 : y.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? Es(e);
  if (!i || !i.contains(e)) return;
  const s = ks(i), o = $s(e, i), u = () => o ? s.top : Ss(i, s.top, s.bottom, e);
  if (t === "center") {
    const S = e.getBoundingClientRect();
    i.scrollTop += S.top + S.height / 2 - (s.top + (s.bottom - s.top) / 2);
    for (let b = 0; b < 3; b++) {
      const C = e.getBoundingClientRect(), N = u();
      if (C.top < N - 0.5) i.scrollTop -= N - C.top;
      else if (C.bottom > s.bottom + 0.5) i.scrollTop += C.bottom - s.bottom;
      else break;
    }
    return;
  }
  const l = getComputedStyle(e), g = parseFloat(l.scrollMarginBlockStart || l.scrollMarginTop || "0") || 0, f = parseFloat(l.scrollMarginBlockEnd || l.scrollMarginBottom || "0") || 0, m = () => ({ r: e.getBoundingClientRect(), occluded: u() }), { r: a, occluded: h } = m(), p = !!o && a.top <= s.top + 1 && a.bottom > s.top;
  let x = 0;
  if (!p && a.top - g < h)
    x = a.top - (h + g);
  else if (a.bottom + f > s.bottom) {
    x = a.bottom + f - s.bottom;
    const S = a.height + g + f <= s.bottom - h, b = h + (S ? g : 0);
    a.top - x < b && (x = a.top - b);
  }
  if (x !== 0) {
    i.scrollTop += x;
    for (let S = 0; S < 2; S++) {
      const b = m();
      if (!(!!o && b.r.top <= s.top + 1 && b.r.bottom > s.top) && b.r.top < b.occluded - 0.5)
        i.scrollTop += b.r.top - b.occluded;
      else break;
    }
  }
}
function eo({
  open: e,
  row: t,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const s = T(!1), o = T(!1), u = T(!1), l = T({ row: t, scroller: r, block: n });
  l.current = { row: t, scroller: r, block: n };
  const g = se(() => {
    s.current = !0;
  }, []);
  return et(() => {
    if (!e) {
      o.current = !1, u.current = !1, s.current = !1;
      return;
    }
    if (o.current) return;
    o.current = !0;
    const { row: f, scroller: m, block: a } = l.current, h = f();
    h && (ln(h, a, (m == null ? void 0 : m()) ?? null), u.current = !0);
  }, [e]), ue(() => {
    if (!e || i !== !0 || !u.current) return;
    const f = requestAnimationFrame(() => {
      if (!u.current || (u.current = !1, s.current)) return;
      const { row: m, scroller: a } = l.current;
      ln(m(), "nearest", (a == null ? void 0 : a()) ?? null);
    });
    return () => cancelAnimationFrame(f);
  }, [e, i]), { engagedRef: s, engage: g };
}
const to = "[data-sticky-header]";
function Ts(e) {
  const t = e.querySelectorAll(to);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let s = null;
  for (const o of t) {
    const u = getComputedStyle(o), l = r + (parseFloat(u.top) || 0), g = o.getBoundingClientRect();
    i && u.position === "sticky" && g.width > 0 && g.height > 0 && g.top <= l + 1 ? (s && s.removeAttribute("data-stuck"), s = o) : o.removeAttribute("data-stuck");
  }
  s && s.setAttribute("data-stuck", "");
}
function Ur(e) {
  const t = () => Ts(e);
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
    for (const o of e.querySelectorAll(`${to}[data-stuck]`))
      o.removeAttribute("data-stuck");
  };
}
const Ds = [];
function At(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((o, u) => n.set(o, u));
  const r = [], i = [], s = /* @__PURE__ */ new Set();
  for (const o of e)
    s.has(o) || (s.add(o), n.has(o) ? r.push(o) : i.push(o));
  return r.sort((o, u) => n.get(o) - n.get(u)), [...r, ...i];
}
function cn(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function Ns(e, t, n, r = {}) {
  var s;
  const i = At(e, n);
  return (s = r.disabledIds) != null && s.includes(t) ? i : i.includes(t) ? i.filter((o) => o !== t) : r.max !== void 0 && i.length >= r.max ? i : At([...i, t], n);
}
function wi(e, t, n, r, i = {}) {
  const s = At(e, r), o = new Set(t);
  if (!n) return s.filter((m) => !o.has(m));
  const u = new Set(r), l = new Set(i.disabledIds ?? []), g = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - s.length), f = At([...o], r).filter((m) => u.has(m) && !s.includes(m) && !l.has(m)).slice(0, g);
  return f.length === 0 ? s : At([...s, ...f], r);
}
function xi(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((i, s) => i + (n.has(s) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function Cs(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), i = new Set(n);
  return e.reduce((s, o) => s + (r.has(o) && !i.has(o) ? 1 : 0), 0);
}
function no(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: s,
    disabledIds: o,
    indicator: u = "box",
    onChange: l,
    onCommit: g,
    onToggle: f,
    onDraftChange: m
  } = e, [a, h] = ae(() => At(n, r)), p = We(() => new Set(o ?? []), [o]), x = We(() => new Set(a), [a]), y = s !== void 0 && a.length >= s, S = !cn(a, n), b = se(($) => {
    if (p.has($)) return;
    const k = x.has($), M = Ns(a, $, r, { max: s, disabledIds: o });
    cn(M, a) || (h(M), m == null || m(M), f == null || f($, !k));
  }, [a, x, p, r, s, o, f, m]), C = se(($) => {
    const k = $.filter((G) => !p.has(G)), M = xi(a, k), A = wi(a, k, M !== "all", r, { max: s, disabledIds: o });
    cn(A, a) || (h(A), m == null || m(A));
  }, [a, p, r, s, o, m]), N = se(($, k = i ?? r) => {
    const M = wi(a, k, $, r, { max: s, disabledIds: o });
    cn(M, a) || (h(M), m == null || m(M));
  }, [a, i, r, s, o, m]), X = se(() => {
    a.length !== 0 && (h([]), m == null || m([]));
  }, [a, m]), L = se(($) => {
    h(At($ ?? n, r));
  }, [n, r]), Q = se(() => !g || cn(a, n) ? !1 : (g(At(a, r)), !0), [g, a, n, r]), Z = se(() => !l || cn(a, n) ? !1 : (l(At(a, r)), !0), [l, a, n, r]), v = se(($) => xi(a, $), [a]);
  return {
    mode: t,
    indicator: u,
    draft: a,
    count: a.length,
    max: s,
    atMax: y,
    dirty: S,
    hiddenCount: Cs(a, r, i),
    isSelected: ($) => x.has($),
    isDisabled: ($) => p.has($),
    canToggle: ($) => !p.has($) && (x.has($) || !y),
    toggle: b,
    toggleGroup: C,
    setAll: N,
    clear: X,
    reset: L,
    commit: Q,
    flush: Z,
    cancel: L,
    groupState: v
  };
}
const ro = tn(null), As = () => en(ro), io = Ds;
function oo({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ d(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ j("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ d("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ d("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ j("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ d("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ d("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ d("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ d("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function va({ checked: e, onChange: t, disabled: n = !1, label: r, id: i, className: s = "", labelClassName: o = "", theme: u, variant: l = "pill", tone: g = "accent", block: f = !1 }) {
  const m = l !== "plain", a = mt(), h = ge(16, 20, a), p = ge(12, 14, a), x = ge(12, 14, a), y = ge(12, 16, a), S = ge(10, 12, a), b = ge(8, 10, a);
  return /* @__PURE__ */ j(
    "label",
    {
      className: `ui-press ui-checkbox ${m ? "ui-checkbox-pill rounded-lg" : ""} ${g === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${s}`,
      style: { display: f ? "flex" : "inline-flex", alignItems: "center", gap: b, padding: m ? `${S}px ${y}px` : void 0 },
      onClick: (N) => N.stopPropagation(),
      ...u ? { "data-theme": u } : {},
      children: [
        /* @__PURE__ */ d(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: e,
            disabled: n,
            onChange: (N) => t(N.target.checked),
            className: "sr-only"
          }
        ),
        m ? /* @__PURE__ */ d(oo, { checked: e, size: h, tone: g }) : /* @__PURE__ */ d("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: e && /* @__PURE__ */ d("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: p, height: p }, "aria-hidden": !0, children: /* @__PURE__ */ d("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ d("span", { className: `ui-checkbox-label ${o}`, style: { fontSize: x }, children: r })
      ]
    }
  );
}
const ki = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Rs = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Ms = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", Ls = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Is = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Ps = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Ks = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function zs(e) {
  if (!Pt.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Hs({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: s, roll: o = "up", coarseReveal: u = !1, children: l }) {
  const g = !!e, f = u && rt, m = f ? " delay-200" : "", a = f ? Is : Rs, h = f ? Ps : Ms, p = f ? Ks : Ls, x = g && !n, y = !!t, S = r || !y, b = !x || y && !r, C = zs(e), [N, X] = ae({ sig: C, node: e }), [L, Q] = ae(null);
  C !== N.sig && (X({ sig: C, node: e }), Q(N.node)), ue(() => {
    if (L == null) return;
    const v = window.setTimeout(() => Q(null), 200);
    return () => window.clearTimeout(v);
  }, [L]);
  const Z = L == null ? e : /* @__PURE__ */ j("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ d("span", { "aria-hidden": !0, className: `ui-icon-roll-out${o === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: L }, `out:${N.sig}`),
    /* @__PURE__ */ d("span", { className: `ui-icon-roll-in${o === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${C}`)
  ] });
  return g ? /* @__PURE__ */ j(nt, { children: [
    x ? /* @__PURE__ */ d("span", { "data-kit-icon": !0, className: `grid min-w-0 ${ki}${m} ${b ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ d("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: Z }) }) : /* @__PURE__ */ d("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: Z }),
    /* @__PURE__ */ d("span", { "data-kit-label": !0, className: `grid min-w-0 ${ki}${m} ${S ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${a}`}`, children: /* @__PURE__ */ d("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ d(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${S ? "opacity-100" : `opacity-0 ${p}`} ${x ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${f ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${S ? "pl-0!" : ""}` : ""}`,
        style: x ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: s ? /* @__PURE__ */ j("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ d("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: s }),
          /* @__PURE__ */ d("span", { className: "col-start-1 row-start-1", children: l })
        ] }) : l
      }
    ) }) })
  ] }) : /* @__PURE__ */ d(nt, { children: l });
}
const ba = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Gn({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: s = !1,
  size: o = "default",
  revealOnHover: u = !1,
  keepLabelOnActive: l = !1,
  reserveLabel: g,
  iconRoll: f = "up",
  icon: m,
  collapse: a = !1,
  iconWithLabel: h = !0,
  touchReveal: p = !0,
  className: x = "",
  type: y = "button",
  children: S,
  onClick: b,
  onPointerDown: C,
  onPointerUp: N,
  onPointerCancel: X,
  disabled: L,
  ...Q
}) {
  const Z = gn(), v = t ?? (Z == null ? void 0 : Z.mode) ?? "light", $ = n ?? xs(Z), k = qn({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), M = qn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), A = qn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), G = "", B = "", z = `${u ? "ui-reveal " : ""}ui-press ui-focus-fill inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, V = "rounded", Y = "rounded-[var(--ui-radius-btn)]", te = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900 focus-visible:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200 focus-visible:text-zinc-200"
    }
  }, O = {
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
  }, D = {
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
  }, Pe = { base: `${B} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] focus-visible:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] focus-visible:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ne = {
    light: {
      subtle: { base: `${G} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${B} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${G} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${G} text-rose-600 hover:bg-rose-50 focus-visible:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${G} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-200 focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${B} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
      outline: {
        base: `${G} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${G} text-red-400 hover:bg-rose-950/40 focus-visible:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, de = Q["data-state"] === "open", we = Ne[v][e], _e = e === "primary" || e === "solid" ? M : e.startsWith("tab") ? A : k, Ge = rt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, ze = ge(6, 8, mt()), re = ge(28, 40, mt()), xe = $ === "emerald" ? "emerald" : $ ? "blue" : null, Re = n === "emerald" ? "emerald" : n ? "blue" : (Z == null ? void 0 : Z.identityAccent) ?? "zinc", oe = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", ht = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Ke;
  if (e === "tab") {
    const W = te[v];
    Ke = `${V} ${r ? xe ? O[xe].active : W.active : xe ? O[xe][v === "light" ? "inactiveLight" : "inactiveDark"] : W.inactive}`;
  } else if (e === "tab-header") {
    const W = xe ? r ? D[xe].active : D[xe].inactive : r ? ie.active : ie.inactive;
    Ke = `${V} ${W} ${de ? xe ? D[xe].open : ie.open : ""}`;
  } else
    Ke = `${Y} ${we.base} ${de ? we.open : ""}`, r && (Ke = `${Ke} ${i === "neutral" ? oe : ht[i]}`);
  const F = !!m && !s, me = s ? { width: re, height: re, padding: 0, gap: 0 } : o === "minimal" ? { ...Ge, gap: F ? 0 : ze } : { ..._e, gap: F ? 0 : ze }, ce = xr(() => {
  }, L);
  return /* @__PURE__ */ d(
    "button",
    {
      type: y,
      "data-mode": v,
      "data-accent": Z == null ? void 0 : Z.accent,
      "data-surface": Z == null ? void 0 : Z.surface,
      "data-identity-accent": Re,
      className: `${z} ${s ? "justify-center" : ""} ${F ? "group" : ""} ${Ke} ${x}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: me,
      disabled: L,
      onPointerDown: (W) => {
        ce.onPointerDown(W), C == null || C(W);
      },
      onPointerUp: (W) => {
        ce.onPointerUp(W), N == null || N(W);
      },
      onPointerCancel: (W) => {
        ce.onPointerCancel(), X == null || X(W);
      },
      onClick: (W) => b == null ? void 0 : b(W),
      ...Q,
      children: s ? S : /* @__PURE__ */ d(
        Hs,
        {
          icon: m,
          collapse: a,
          iconWithLabel: h,
          coarseReveal: p,
          active: r && (e.startsWith("tab") || l),
          gap: ze,
          reserve: g,
          roll: f,
          children: S
        }
      )
    }
  );
}
function pr({
  checked: e,
  indeterminate: t = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: s = ""
}) {
  const o = mt(), u = i ?? ge(14, 18, o);
  return r === "check" ? /* @__PURE__ */ d(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      style: { width: u, height: u },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ d(Mo, { size: u, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ d(gr, { size: u, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ d(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ d(oo, { checked: e, indeterminate: t, size: u })
    }
  );
}
function so({
  count: e,
  max: t,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: s = !0,
  theme: o,
  className: u = ""
}) {
  const l = mt(), g = ge(10, 14, l), f = ge(6, 9, l), m = ge(11, 13, l), a = o === "light" ? "light" : "dark", h = o === "emerald" ? "emerald" : o === "blue" ? !0 : void 0, p = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ j(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${u}`,
      style: {
        padding: `${f}px ${g}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ j(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: m },
            children: [
              p,
              n > 0 && /* @__PURE__ */ j("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        s && /* @__PURE__ */ d(
          Gn,
          {
            variant: "subtle",
            size: "minimal",
            theme: a,
            cloud: h,
            onMouseDown: (x) => x.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ d(
          Gn,
          {
            variant: "primary",
            size: "minimal",
            theme: a,
            cloud: h,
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
function Wt(e) {
  return !!e.isComposing || e.keyCode === 229;
}
function Lr(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function co(e) {
  return e.pointerType !== "touch";
}
class Fs {
  constructor() {
    sr(this, "coords", /* @__PURE__ */ new Map());
    sr(this, "seed", null);
    sr(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(t) {
    this.seed = { x: t.x, y: t.y, pointerId: t.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(t) {
    this.coords.set(Lr(t), { x: t.clientX, y: t.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(t) {
    this.coords.delete(Lr(t));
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
    if (!co(t)) return !1;
    const n = Lr(t), r = { x: t.clientX, y: t.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
    return s !== 0 || o !== 0;
  }
}
const Cn = /* @__PURE__ */ new WeakMap(), Xr = /* @__PURE__ */ new WeakMap();
function _s(e) {
  const t = new Fs(), n = Xr.get(e);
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
function Os(e) {
  const t = Cn.get(e);
  if (t)
    return t.refs += 1, t;
  const n = _s(e);
  return Cn.set(e, n), n;
}
function Bs(e) {
  const t = Cn.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), Cn.delete(e), Xr.delete(e)));
}
function ao(e, t) {
  if (!e) return;
  const n = {
    x: t.clientX,
    y: t.clientY,
    ...typeof t.pointerId == "number" ? { pointerId: t.pointerId } : {}
  };
  Xr.set(e, n);
  const r = Cn.get(e);
  r && r.guard.seedAt(n);
}
function kr(e, t) {
  ue(() => {
    if (e)
      return Os(e), () => Bs(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  ue(() => {
    !e || n === void 0 || r === void 0 || ao(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function Sr(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !co(t)) return !1;
  const i = Cn.get(r);
  if (i) return i.guard.acceptsMove(e);
  const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
  return s !== 0 || o !== 0;
}
function qs(e) {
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
function Vs(e) {
  const t = qs(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, i = r + t.clientHeight, s = e.getBoundingClientRect();
  return s.top < r - 0.5 || s.bottom > i + 0.5;
}
function Qr(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && Vs(n) && e.preventDefault();
}
const js = 100;
let Tn = null;
function Ws(e) {
  Tn && Tn !== e && Tn(), Tn = e;
}
function Si(e) {
  Tn === e && (Tn = null);
}
function Gs(e, t) {
  if (!t || !Pt.isValidElement(e)) return {};
  const n = e.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((o) => typeof o == "string" && o.trim().length > 0) : !1) return {};
  const s = t.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return s ? { "aria-label": s } : {};
}
const Ys = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, Us = ({
  content: e,
  children: t,
  placement: n = "top"
}) => {
  const r = mt(), i = ge(10, 12, r), s = ge(6, 6, r), o = ge(10, 12, r), u = { padding: `${s}px ${i}px`, fontSize: o }, l = Qn(), g = Or(), [f, m] = ae(!1), [a, h] = ae(null), [p, x] = ae(!1), y = T(null), S = T(null), b = T(null), C = T(null), N = T(!1), X = T(!1);
  ue(() => {
    x(!0);
  }, []);
  const L = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, Q = T(null);
  Q.current || (Q.current = () => {
    L(), N.current = !1, X.current = !1, m(!1), h(null), Si(Q.current);
  });
  const Z = Q.current, v = () => {
    L(), m(!0), Ws(Z);
  }, $ = () => {
    L(), C.current = setTimeout(() => {
      C.current = null, !N.current && !X.current && Z();
    }, js);
  };
  ue(() => () => {
    C.current && clearTimeout(C.current), Si(Z);
  }, [Z]), ue(() => {
    const z = y.current, V = S.current, Y = b.current;
    if (!f || !z || !V || !Y) return;
    let te = 0;
    const O = Oo(z, V, () => {
      const ie = ++te;
      Ii(z, V, {
        strategy: "fixed",
        placement: n,
        middleware: [
          Pi(8),
          Ki({ padding: 8, fallbackPlacements: [Ys[n]] }),
          zi({ padding: 8 }),
          Bo({ element: Y, padding: 4 })
        ]
      }).then(({ x: D, y: Pe, placement: Ne, middlewareData: de }) => {
        var _e, Ge;
        if (ie !== te) return;
        const we = Ne.split("-")[0];
        h({ x: D, y: Pe, side: we, arrowX: (_e = de.arrow) == null ? void 0 : _e.x, arrowY: (Ge = de.arrow) == null ? void 0 : Ge.y });
      });
    });
    return () => {
      te++, O();
    };
  }, [f, p, l, n]);
  const k = a ? a.side === "top" ? { top: "100%", left: a.arrowX, borderTopColor: "var(--ui-tooltip-bg)" } : a.side === "bottom" ? { bottom: "100%", left: a.arrowX, borderBottomColor: "var(--ui-tooltip-bg)" } : a.side === "left" ? { left: "100%", top: a.arrowY, borderLeftColor: "var(--ui-tooltip-bg)" } : { right: "100%", top: a.arrowY, borderRightColor: "var(--ui-tooltip-bg)" } : {};
  ue(() => {
    var Y;
    if (!f) return;
    const z = ((Y = y.current) == null ? void 0 : Y.ownerDocument) ?? document, V = (te) => {
      var ie, D;
      const O = te.target;
      O && ((ie = y.current) != null && ie.contains(O) || (D = S.current) != null && D.contains(O) || Z());
    };
    return z.addEventListener("pointerdown", V, !0), () => z.removeEventListener("pointerdown", V, !0);
  }, [f, Z]);
  const M = Gs(t, e), A = Pt.isValidElement(t) ? t.props : null, G = e && Object.keys(M).length === 0 && !(A != null && A["aria-describedby"]) ? { "aria-describedby": g } : {}, B = Pt.isValidElement(t) ? Pt.cloneElement(t, { ...M, ...G }) : t;
  return /* @__PURE__ */ j(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        N.current = !0, v();
      },
      onMouseLeave: () => {
        N.current = !1, X.current = !1, $();
      },
      onFocusCapture: (z) => {
        z.target !== z.currentTarget && (X.current = !0, v());
      },
      onBlurCapture: (z) => {
        z.relatedTarget && z.currentTarget.contains(z.relatedTarget) || (X.current = !1, $());
      },
      onKeyDown: (z) => {
        z.key !== "Escape" || z.defaultPrevented || Z();
      },
      children: [
        B,
        p && Br(
          /* @__PURE__ */ j(
            "div",
            {
              ref: S,
              id: g,
              role: "tooltip",
              hidden: !f,
              "data-mode": "dark",
              className: "ui-tooltip fixed rounded shadow-xl leading-relaxed border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: {
                ...u,
                left: (a == null ? void 0 : a.x) ?? 0,
                top: (a == null ? void 0 : a.y) ?? 0,
                visibility: a ? "visible" : "hidden",
                width: "max-content",
                maxWidth: "min(20rem, 100vw - 16px)",
                whiteSpace: "normal",
                overflowWrap: "anywhere",
                zIndex: 99999
              },
              children: [
                e.split(`
• `).map((z, V) => /* @__PURE__ */ d("div", { className: V > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: z }, V)),
                /* @__PURE__ */ d("div", { ref: b, className: "absolute border-4 border-transparent", style: k })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
}, Zr = tn("dark"), lo = () => en(Zr), Jr = tn({ "data-theme": "dark" }), Xs = () => en(Jr);
function ei() {
  const e = mt();
  return {
    padding: `${ge(8, 12, e)}px ${ge(12, 16, e)}px`,
    fontSize: `${ge(12, 14, e)}px`,
    lineHeight: `${ge(18, 22, e)}px`
  };
}
function Qs() {
  const e = mt();
  return {
    paddingLeft: `${ge(12, 16, e) + ge(10, 14, e)}px`
  };
}
function uo() {
  const e = mt();
  return {
    padding: `${ge(6, 9, e)}px ${ge(12, 16, e)}px ${ge(2, 3, e)}px`,
    fontSize: `${ge(10, 11, e)}px`,
    lineHeight: `${ge(14, 16, e)}px`
  };
}
const Zs = (e) => e ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", $i = (e) => e ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Js = (e) => e ? "text-xs" : "text-[10px]";
function ti(e) {
  const t = rt && qr() > 0;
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
    headerPad: $i(t),
    headerText: `${$i(t)} font-semibold uppercase tracking-wider ${Js(t)} ui-label`,
    // Item padding
    itemPad: Zs(t),
    // Input
    input: t ? "px-3 py-2 text-sm ui-input" : "px-1.5 py-0.5 text-xs ui-input",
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
    btnSize: t ? "w-8 h-8" : "w-6 h-6",
    btnIcon: "w-3.5 h-3.5"
  };
}
function fo(e) {
  const t = [];
  return Pt.Children.forEach(e, (n) => {
    if (typeof n == "string" || typeof n == "number")
      t.push(String(n));
    else if (Pt.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && t.push(String(r));
    }
  }), t.join(" ").trim();
}
const ni = tn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), $r = tn(null), ri = () => en($r), ho = tn({ query: "", setQuery: () => {
} }), ec = () => en(ho), po = tn(null), tc = () => en(po), nc = () => !0;
function ii(e) {
  const t = T([]), [n, r] = ae(-1), [i, s] = ae(!1), [o, u] = ae(0), l = se((p) => (t.current = [...t.current, p], u((x) => x + 1), () => {
    t.current = t.current.filter((x) => x !== p), u((x) => x + 1);
  }), []), g = T(-1), f = T(!1), m = se((p, x) => {
    const y = x === "pointer";
    g.current === p && f.current === y || (g.current = p, f.current = y, r(p), s(y));
  }, []), a = se(() => {
    f.current && (f.current = !1, g.current = -1, s(!1), r(-1));
  }, []);
  return We(() => ({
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
    setHighlighted: m,
    pointerLeave: a
  }), [n, i, o, l, m, a, e]);
}
function rc(e) {
  const t = ri(), n = T(t);
  n.current = t;
  const r = T(null);
  ue(() => {
    var g, f;
    const l = { label: e.label(), activate: e.activate, group: ((g = e.group) == null ? void 0 : g.trim()) || void 0, itemId: e.itemId };
    return r.current = l, (f = n.current) == null ? void 0 : f.register(l);
  }, []);
  const i = t && r.current ? t.items.indexOf(r.current) : -1, s = !!t && !e.disabled && i >= 0 && i === t.highlightedIndex;
  return { api: t, myIndex: i, highlighted: s, setPointer: (l) => {
    !e.disabled && t && l >= 0 && t.setHighlighted(l, "pointer");
  }, pointerMove: (l) => {
    !e.disabled && t && i >= 0 && Sr(l.nativeEvent) && t.setHighlighted(i, "pointer");
  } };
}
function oi(e, t, n, r) {
  const i = T(-1);
  i.current = t.highlightedIndex;
  const s = T(t);
  s.current = t;
  const o = T(e);
  o.current = e;
  const u = T(r);
  u.current = r;
  const l = T({ text: "", time: 0 }), g = T(!1);
  g.current || (g.current = !0, n.current = (f) => {
    var x, y, S, b, C, N;
    if (!o.current) return;
    const m = (x = u.current) == null ? void 0 : x.onSelectAll;
    if (m && (f.metaKey || f.ctrlKey) && f.key.toLowerCase() === "a") {
      f.preventDefault(), f.stopImmediatePropagation(), m();
      return;
    }
    const a = f.target;
    if (!!a && !!a.closest("input, textarea, [contenteditable]") && (f.key.length === 1 || f.key === "Enter" || f.key === "Escape")) {
      const X = (S = (y = u.current) == null ? void 0 : y.onFieldKey) == null ? void 0 : S.call(y, f);
      (!!((b = u.current) != null && b.onFieldKey) || s.current.items.length > 0) && (f.stopImmediatePropagation(), X && f.preventDefault());
      return;
    }
    const p = s.current.items;
    if (p.length !== 0) {
      if (f.key === "ArrowDown" || f.key === "ArrowUp") {
        f.preventDefault(), f.stopImmediatePropagation();
        const X = f.key === "ArrowDown" ? 1 : -1, L = (i.current + X + p.length) % p.length;
        s.current.setHighlighted(L, "keyboard");
      } else if (f.key === "ArrowRight") {
        f.preventDefault(), f.stopImmediatePropagation();
        const X = i.current;
        X >= 0 && X < p.length && p[X].submenu && p[X].activate();
      } else if (f.key === "ArrowLeft")
        f.preventDefault(), f.stopImmediatePropagation(), (N = (C = u.current) == null ? void 0 : C.onCloseSub) == null || N.call(C);
      else if (f.key === "Enter" || f.key === " ") {
        f.preventDefault(), f.stopImmediatePropagation();
        const X = i.current;
        X >= 0 && X < p.length && p[X].activate();
      } else if (f.key.length === 1 && !f.ctrlKey && !f.metaKey && !f.altKey) {
        f.preventDefault(), f.stopImmediatePropagation();
        const X = Date.now(), L = (X - l.current.time > 500 ? "" : l.current.text) + f.key.toLowerCase();
        if (l.current = { text: L, time: X }, !L) return;
        const Q = i.current + 1;
        for (let Z = 0; Z < p.length; Z++) {
          const v = (Q + Z) % p.length;
          if (p[v].label.toLowerCase().startsWith(L)) {
            s.current.setHighlighted(v, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function si(e, t, n, r, i, s, o) {
  const u = T(t);
  u.current = t;
  const l = T(e);
  l.current = e;
  const g = T(i);
  g.current = i;
  const f = T(o == null ? void 0 : o.ignoreFields);
  f.current = o == null ? void 0 : o.ignoreFields;
  const m = T(o == null ? void 0 : o.selectAll);
  m.current = o == null ? void 0 : o.selectAll;
  const a = T(!1);
  a.current || (a.current = !0, s.current = (h) => {
    if (!l.current || g.current) return;
    const p = r.current;
    if (p && p.contains(h.target)) return;
    if (m.current && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), n.current(h);
      return;
    }
    if (f.current) {
      const y = h.target;
      if (y && y.closest("input, textarea, [contenteditable]")) return;
    }
    u.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), n.current(h));
  });
}
function ci(e, t) {
  const n = T(e);
  n.current = e;
  const r = T(!1);
  r.current || (r.current = !0, t.current = (i) => {
    if (!n.current) return;
    const s = i.currentTarget, o = s.querySelector("[data-menu-items]") ?? s;
    o.scrollHeight > o.clientHeight && (i.preventDefault(), o.scrollTop += i.deltaY);
  });
}
function ar({ edge: e, show: t }) {
  return /* @__PURE__ */ d(
    "div",
    {
      "data-menu-scroll-cue": e,
      "data-show": t ? "true" : "false",
      className: `ui-menu-scroll-cue${e === "top" ? " ui-menu-scroll-cue--top" : ""}`,
      "aria-hidden": !0
    }
  );
}
function ic({
  open: e,
  onClose: t,
  onOpenChange: n,
  trigger: r,
  align: i = "left",
  width: s,
  theme: o,
  children: u,
  morph: l = !0,
  contentClassName: g,
  maxMenuHeight: f,
  initialHighlightIndex: m,
  searchable: a = !1,
  searchPlaceholder: h,
  searchIcon: p,
  searchFilter: x,
  searchValue: y,
  onSearchValueChange: S,
  multiple: b,
  onEscapeKeyDown: C
}) {
  const N = gn(), X = Ji(o, N), L = X.theme, [Q, Z] = ae([]), [v, $] = ae(null), k = Qn(), M = yr();
  kr(M);
  const A = T(null), G = T(null), B = T(e);
  B.current = e;
  const [z, V] = ae(e), [Y, te] = ae(""), O = a && y !== void 0, ie = O ? y : Y, D = O ? S ?? (() => {
  }) : te, Pe = T(y ?? "");
  ue(() => {
    e || (Pe.current = y ?? "");
  }, [e, y]);
  const Ne = O && ie === Pe.current ? "" : ie, de = Or(), we = T(null), _e = mt(), Ge = {
    padding: `${ge(8, 12, _e)}px ${ge(12, 16, _e)}px`,
    fontSize: `${ge(12, 14, _e)}px`
  }, [ze, re] = ae(0), xe = a && !O;
  ue(() => {
    var Fe;
    if (!xe || !e) return;
    const R = (Fe = G.current) == null ? void 0 : Fe.querySelector("[data-menu-items]");
    if (!R) return;
    const _ = () => re(R.offsetWidth - R.clientWidth);
    _();
    const fe = new ResizeObserver(_);
    return fe.observe(R), () => fe.disconnect();
  }, [e, xe, ie]);
  const Re = We(() => {
    if (!a) return;
    const R = Ne.trim().toLowerCase();
    return R ? (_) => {
      var fe;
      return x ? x(R, _.label, _.group) : _.label.toLowerCase().includes(R) || (((fe = _.group) == null ? void 0 : fe.toLowerCase().includes(R)) ?? !1);
    } : nc;
  }, [Ne, a, x]), oe = ii(Re), ht = a && Ne.trim() !== "" && oe.items.length === 0, Ke = !!b, F = xe || Ke, me = oe.allItems.map((R) => R.itemId).filter((R) => !!R), ce = oe.items.map((R) => R.itemId).filter((R) => !!R), W = no({
    mode: "draft",
    selectedIds: (b == null ? void 0 : b.selectedIds) ?? io,
    itemIds: me,
    visibleIds: ce,
    max: b == null ? void 0 : b.max,
    disabledIds: b == null ? void 0 : b.disabledIds,
    indicator: b == null ? void 0 : b.indicator,
    onCommit: b == null ? void 0 : b.onCommit
  }), ve = T(W.reset);
  ve.current = W.reset;
  const P = typeof (b == null ? void 0 : b.commitLabel) == "function" ? b.commitLabel(W.count) : (b == null ? void 0 : b.commitLabel) ?? `Select ${W.count}`;
  ue(() => {
    if (e)
      return V(!0), O || te(""), oe.setHighlighted(m ?? -1, "keyboard"), ve.current(), ji(() => {
        n == null || n(!1), t == null || t();
      });
    Z([]);
  }, [e, m, n, t]), ue(() => {
    if (!e || !M) return;
    const R = (_) => {
      if (_.pointerType !== "touch") return;
      const fe = _.target;
      fe && (G.current && G.current.contains(fe) || A.current && A.current.contains(fe) || fe instanceof Element && fe.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), t == null || t()));
    };
    return M.addEventListener("pointerdown", R, { capture: !0 }), () => M.removeEventListener("pointerdown", R, { capture: !0 });
  }, [e, M, n, t]);
  const q = se(() => {
    const R = A.current;
    if (!R || !R.isConnected) return null;
    const _ = R.getBoundingClientRect();
    return { left: _.left, top: _.top, width: _.width, height: _.height };
  }, []), le = Zn({
    visible: e,
    morph: l,
    anchor: q,
    onClosed: () => V(!1)
  }), J = T(() => {
  }), ee = T(() => {
  }), ye = T(() => {
  }), Ue = se((R) => {
    if (R.key === "Enter") {
      if (Wt(R)) return !0;
      const _ = oe.highlightedIndex, fe = oe.items[_ >= 0 ? _ : 0];
      return fe == null || fe.activate(), !0;
    }
    return R.key === "Escape" ? (n == null || n(!1), t == null || t(), !0) : !1;
  }, [oe, n, t]);
  oi(e && Q.length === 0, oe, J, {
    onFieldKey: Ue,
    onSelectAll: Ke ? () => W.setAll(!0) : void 0
  }), ci(e, ee), si(e, oe, J, G, Q.length > 0, ye, {
    ignoreFields: O,
    selectAll: Ke
  });
  const Oe = T(null), Be = se((R) => {
    var _;
    if (R) {
      R.addEventListener("keydown", J.current, { capture: !0 }), R.addEventListener("wheel", ee.current, { passive: !1 });
      const fe = R.ownerDocument;
      Oe.current = fe, fe.addEventListener("keydown", ye.current, { capture: !0 }), vn(!0);
    } else
      (_ = Oe.current) == null || _.removeEventListener("keydown", ye.current, { capture: !0 }), Oe.current = null, vn(!1);
    G.current = R, le(R);
  }, [le]), [Ce, it] = ae({ top: 0, left: 0, maxH: gs, side: "bottom", ready: !1 }), [lt, kt] = ae(0), [Se, vn] = ae(!1);
  ue(() => {
    e && A.current && kt(A.current.getBoundingClientRect().width);
  }, [e]), Yr({
    anchorRef: A,
    panelRef: G,
    open: e && Se,
    maxHeight: f,
    onPosition: it
  });
  const [_t, Kt] = ae({ top: !1, bottom: !1 });
  ue(() => {
    if (!e || !Se) {
      Kt((Ye) => Ye.top || Ye.bottom ? { top: !1, bottom: !1 } : Ye);
      return;
    }
    const R = G.current;
    if (!R) return;
    const _ = F ? R.querySelector("[data-menu-items]") : R;
    if (!_) return;
    const fe = (Ye, ft) => {
      Kt((Et) => Et.top === Ye && Et.bottom === ft ? Et : { top: Ye, bottom: ft });
    }, Fe = () => {
      fe(
        _.scrollTop > 1,
        _.scrollTop + _.clientHeight < _.scrollHeight - 1
      );
    };
    Fe(), _.addEventListener("scroll", Fe, { passive: !0 });
    const tt = typeof ResizeObserver < "u" ? new ResizeObserver(Fe) : null;
    tt == null || tt.observe(_);
    const be = typeof MutationObserver < "u" ? new MutationObserver(Fe) : null;
    be == null || be.observe(_, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const qe = _.ownerDocument.defaultView;
    return qe == null || qe.addEventListener("resize", Fe), () => {
      _.removeEventListener("scroll", Fe), tt == null || tt.disconnect(), be == null || be.disconnect(), qe == null || qe.removeEventListener("resize", Fe);
    };
  }, [e, Se, F, Ce.maxH, Ce.ready, Ce.top, Ce.left, Y]), ue(() => {
    var R;
    if (Ce.ready && e) {
      if (a) {
        (R = we.current ?? A.current) == null || R.focus();
        return;
      }
      const _ = G.current;
      _ && _.ownerDocument.activeElement !== _ && !_.contains(_.ownerDocument.activeElement) && _.focus();
    }
  }, [Ce.ready, e, a]), ue(() => {
    if (!e || !a) return;
    if (oe.items.length === 0) {
      oe.highlightedIndex !== -1 && oe.setHighlighted(-1, "keyboard");
      return;
    }
    const R = oe.highlightedIndex;
    (R < 0 || R >= oe.items.length) && oe.setHighlighted(0, "keyboard");
  }, [e, ie, a, oe.items.length]), et(() => {
    var _;
    if (!e || oe.highlightedIndex < 0 || oe.pointerDriven) return;
    const R = (_ = G.current) == null ? void 0 : _.querySelector(`[data-ei="${oe.highlightedIndex}"]`);
    ln(R, "nearest");
  }, [e, oe.highlightedIndex, oe.pointerDriven]);
  const Rt = se((R) => {
    if (!(!R && !B.current)) {
      if (!R && He.current) {
        if (O) return;
        pt.current = !0;
      }
      n ? n(R) : R || t == null || t();
    }
  }, [n, t]), St = T(z);
  St.current = z;
  const He = T(!1), pt = T(!1), ut = se(() => {
    if (!B.current && St.current) {
      if (pt.current) {
        pt.current = !1, He.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), ot = Pt.isValidElement(r) ? r : null, qt = T(!1), Xe = se(() => {
    const R = A.current;
    R && (qt.current = !0, R.focus(), setTimeout(() => {
      qt.current = !1;
    }, 0));
  }, []), Ot = ot ? Pt.cloneElement(ot, {
    ref: (R) => {
      A.current = R;
      const _ = ot.props.ref;
      typeof _ == "function" ? _(R) : _ && (_.current = R);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...O ? { type: ot.props.type ?? "text" } : {},
    ...O ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": e ? `${de}-content` : void 0,
      "aria-activedescendant": e && oe.highlightedIndex >= 0 ? `${de}-opt-${oe.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (R) => {
      var _, fe;
      (fe = (_ = ot.props).onPointerDownCapture) == null || fe.call(_, R), He.current = !0, pt.current = !1, setTimeout(() => {
        He.current = !1;
      }, 0);
    },
    onPointerDown: (R) => {
      var _, fe, Fe;
      if ((fe = (_ = ot.props).onPointerDown) == null || fe.call(_, R), ao(((Fe = R.currentTarget) == null ? void 0 : Fe.ownerDocument) ?? M, R), O) {
        R.preventDefault();
        const tt = B.current;
        tt || n == null || n(!0);
        const be = A.current;
        be == null || be.focus(), !tt && be instanceof HTMLInputElement && be.select();
      } else !B.current && St.current && !pt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (R) => {
      var _, fe;
      (fe = (_ = ot.props).onKeyDownCapture) == null || fe.call(_, R), O && R.key === " " && R.stopPropagation();
    },
    onClick: (R) => {
      var _, fe;
      (fe = (_ = ot.props).onClick) == null || fe.call(_, R), ut();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (R) => {
      var _, fe;
      if (qt.current) {
        qt.current = !1;
        return;
      }
      (fe = (_ = ot.props).onFocus) == null || fe.call(_, R);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (R) => {
      var fe, Fe, tt, be;
      if ((Fe = (fe = ot.props).onBlur) == null || Fe.call(fe, R), !O || !B.current) return;
      const _ = R.relatedTarget;
      _ && ((tt = G.current) != null && tt.contains(_) || (be = A.current) != null && be.contains(_)) || setTimeout(() => {
        var ft;
        const qe = A.current;
        if (!qe || !B.current) return;
        const Ye = qe.ownerDocument.activeElement;
        Ye && (qe.contains(Ye) || (ft = G.current) != null && ft.contains(Ye)) || (n == null || n(!1), t == null || t());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (R) => {
      var _, fe;
      if ((fe = (_ = ot.props).onKeyDown) == null || fe.call(_, R), !(!O || !B.current)) {
        if (R.key === "ArrowDown" || R.key === "ArrowUp") {
          R.preventDefault();
          const Fe = oe.items;
          if (Fe.length === 0) return;
          const tt = R.key === "ArrowDown" ? 1 : -1, be = (oe.highlightedIndex + tt + Fe.length) % Fe.length;
          oe.setHighlighted(be, "keyboard");
        } else if (R.key === "Enter") {
          if (R.preventDefault(), Wt(R)) return;
          const Fe = oe.highlightedIndex, tt = oe.items[Fe >= 0 ? Fe : 0];
          tt == null || tt.activate();
        }
      }
    }
  }) : r, $t = /* @__PURE__ */ j("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ j("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Ne.trim(),
      "”"
    ] }),
    /* @__PURE__ */ d("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Mt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${F ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return ue(() => {
    if (!e || !Se) return;
    const R = G.current;
    if (!R) return;
    const _ = R.querySelector("[data-menu-items]") ?? R;
    return Ur(_);
  }, [e, Se, F]), /* @__PURE__ */ j(Ie.Root, { open: e || z, onOpenChange: Rt, modal: !1, children: [
    /* @__PURE__ */ d(Ie.Trigger, { asChild: !0, children: Ot }),
    /* @__PURE__ */ d(Ie.Portal, { container: k ?? void 0, children: /* @__PURE__ */ d(Zr.Provider, { value: L, children: /* @__PURE__ */ d(Jr.Provider, { value: X.attrs, children: /* @__PURE__ */ d(ni.Provider, { value: { chain: Q, setChain: Z, morph: l, keyboardOpened: v, setKeyboardOpened: $ }, children: /* @__PURE__ */ d($r.Provider, { value: oe, children: /* @__PURE__ */ d(ho.Provider, { value: { query: ie, setQuery: D }, children: /* @__PURE__ */ d(ro.Provider, { value: Ke ? W : null, children: /* @__PURE__ */ d(po.Provider, { value: de, children: /* @__PURE__ */ j(
      Ie.Content,
      {
        id: `${de}-content`,
        ref: Be,
        onEscapeKeyDown: C,
        onPointerMoveCapture: Qr,
        tabIndex: O ? void 0 : -1,
        ...X.attrs,
        "data-ui-fixed": !0,
        className: `${Mt} ${s || ""} ${g || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: Ce.left,
          top: Ce.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: s ? void 0 : lt || void 0,
          maxHeight: Ce.maxH,
          visibility: Ce.ready ? "visible" : "hidden"
        },
        onPointerLeave: oe.pointerLeave,
        onPointerDownOutside: (R) => {
          const _ = R.target;
          _ != null && _.closest('[role="menu"], [data-radix-menu-content]') && R.preventDefault(), _ && A.current && A.current.contains(_) && R.preventDefault();
        },
        onInteractOutside: (R) => {
          R.type === "dismissableLayer.focusOutside" && Q.length > 0 && R.preventDefault();
        },
        onFocusCapture: O ? (R) => {
          R.target === R.currentTarget && (R.stopPropagation(), Xe());
        } : void 0,
        onFocusOutside: O ? (R) => {
          var fe;
          const _ = R.target;
          _ && (_ === A.current || (fe = A.current) != null && fe.contains(_)) && R.preventDefault();
        } : void 0,
        onCloseAutoFocus: O ? (R) => {
          R.preventDefault(), Xe();
        } : void 0,
        children: [
          xe && /* @__PURE__ */ d("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: ze }, children: /* @__PURE__ */ j("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Ge, children: [
            p !== null && /* @__PURE__ */ d("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: p === void 0 ? /* @__PURE__ */ d(ur, {}) : p }),
            /* @__PURE__ */ d(
              "input",
              {
                ref: we,
                value: ie,
                onChange: (R) => D(R.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            ie ? /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (R) => R.stopPropagation(),
                onClick: () => {
                  var R;
                  D(""), (R = we.current) == null || R.focus();
                },
                children: /* @__PURE__ */ d(Un, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ d("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          F ? /* @__PURE__ */ j("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ d(ar, { edge: "top", show: _t.top }),
            u,
            ht && $t,
            /* @__PURE__ */ d(ar, { edge: "bottom", show: _t.bottom })
          ] }) : /* @__PURE__ */ j(nt, { children: [
            /* @__PURE__ */ d(ar, { edge: "top", show: _t.top }),
            u,
            ht && $t,
            /* @__PURE__ */ d(ar, { edge: "bottom", show: _t.bottom })
          ] }),
          Ke && (b == null ? void 0 : b.footer) !== !1 && /* @__PURE__ */ d(
            so,
            {
              count: W.count,
              max: b == null ? void 0 : b.max,
              hiddenCount: (b == null ? void 0 : b.hiddenNote) === !1 ? 0 : W.hiddenCount,
              clear: (b == null ? void 0 : b.clear) !== !1,
              theme: L,
              onClear: W.clear,
              hero: {
                label: P,
                onClick: () => {
                  W.commit(), Rt(!1);
                },
                disabled: W.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function oc({
  item: e,
  isActive: t,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: s,
  d: o
}) {
  const u = xr(() => s(e.id));
  return /* @__PURE__ */ d(
    Ie.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${o.rowText} ${t ? "" : o.rowTextHover}`,
      onSelect: (l) => {
        if (u.takeGhost()) {
          l.preventDefault();
          return;
        }
        if (u.suppressSelect()) {
          i || l.preventDefault();
          return;
        }
        i || l.preventDefault(), s(e.id);
      },
      onClick: u.onClick,
      onPointerDown: u.onPointerDown,
      onPointerUp: u.onPointerUp,
      onPointerCancel: u.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ d("span", { className: `truncate ${t ? o.rowActiveText : ""}`, children: r ? r(e) : e.name })
    }
  );
}
function ya({
  open: e,
  onClose: t,
  items: n,
  activeId: r,
  onSelect: i,
  onRename: s,
  onDuplicate: o,
  onDelete: u,
  onCreate: l,
  onImport: g,
  onExport: f,
  onReset: m,
  onTrash: a,
  closeOnSelect: h,
  readOnly: p = !1,
  theme: x,
  align: y,
  label: S,
  header: b,
  itemLabel: C,
  trigger: N,
  minItems: X = 1,
  itemRender: L,
  morph: Q = !0,
  contentClassName: Z,
  itemActions: v,
  footerActions: $
}) {
  const k = ti(), M = ei(), [A, G] = ae(null), [B, z] = ae(""), [V, Y] = ae(null), te = T(B);
  te.current = B;
  const O = T(null), ie = T(null), [D, Pe] = ae(null), Ne = se((F) => {
    ie.current = F, Pe(F);
  }, []), de = eo({
    open: e,
    scroller: () => ie.current,
    row: () => {
      var F;
      return ((F = ie.current) == null ? void 0 : F.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ue(() => {
    if (!e) return;
    const F = (ce) => {
      var ee, ye;
      const W = ce.target;
      if (W && W.closest("input, textarea, [contenteditable]")) {
        if (A && W === O.current)
          if (ce.key === "Enter") {
            if (ce.preventDefault(), ce.stopImmediatePropagation(), Wt(ce)) return;
            _e();
          } else ce.key === "Escape" && (ce.preventDefault(), ce.stopImmediatePropagation(), Ge());
        return;
      }
      const ve = (ee = ie.current) == null ? void 0 : ee.closest(".ui-menu");
      if (!ve || !ve.contains(ce.target)) return;
      const P = ve.ownerDocument, q = [...ve.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], le = [...ve.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], J = [...q, ...le];
      if (ce.key === "ArrowDown" || ce.key === "ArrowUp") {
        ce.preventDefault(), ce.stopImmediatePropagation();
        const Ue = P.activeElement;
        let Oe = Ue ? J.indexOf(Ue) : -1;
        if (Oe < 0 && Ue) {
          const lt = Ue.closest("[data-im-row]"), kt = lt == null ? void 0 : lt.querySelector('[role="menuitem"]:first-child');
          kt && (Oe = q.indexOf(kt));
        }
        const Be = ce.key === "ArrowDown" ? 1 : -1, Ce = Oe < 0 ? Be === 1 ? 0 : J.length - 1 : (Oe + Be + J.length) % J.length, it = J[Ce];
        it == null || it.focus({ preventScroll: !0 }), ln((it == null ? void 0 : it.closest("[data-im-row]")) ?? it, "nearest", ie.current);
        return;
      }
      if (ce.key === "ArrowLeft" || ce.key === "ArrowRight") {
        const Ue = P.activeElement, Oe = Ue == null ? void 0 : Ue.closest("[data-im-row]");
        if (!Oe) return;
        ce.preventDefault(), ce.stopImmediatePropagation();
        const Be = [...Oe.querySelectorAll('[role="menuitem"]')].slice(1);
        if (Be.length === 0) return;
        const Ce = Ue && Oe.contains(Ue) ? Be.indexOf(Ue) : -1, it = ce.key === "ArrowRight" ? 1 : -1, lt = Ce < 0 ? 0 : (Ce + it + Be.length) % Be.length;
        (ye = Be[lt]) == null || ye.focus({ preventScroll: !0 });
        return;
      }
    }, me = (D == null ? void 0 : D.ownerDocument) ?? null;
    return me == null || me.addEventListener("keydown", F, { capture: !0 }), () => me == null ? void 0 : me.removeEventListener("keydown", F, { capture: !0 });
  }, [e, A, D]), ue(() => {
    if (!A) return;
    const F = n.find((ve) => ve.id === A);
    F && !B && z(F.name);
    const me = requestAnimationFrame(() => {
      const ve = O.current;
      ve && (ve.focus(), ve.select());
    });
    let ce = 0;
    const W = window.setInterval(() => {
      const ve = O.current;
      if (ce++, !ve || ce > 12) {
        clearInterval(W);
        return;
      }
      ve.ownerDocument.activeElement !== ve && (ve.focus(), ve.select());
    }, 50);
    return () => {
      cancelAnimationFrame(me), clearInterval(W);
    };
  }, [A]), ue(() => {
    if (A) {
      const F = n.find((me) => me.id === A);
      F && !B && z(F.name);
    }
  }, [A, n]);
  const we = (F, me) => {
    Y(null), G(F), z(me);
  }, _e = () => {
    if (!A) return;
    const F = te.current.trim(), me = n.some((W) => W.id === A);
    if (!F) {
      if (!me) {
        const W = s(A, F);
        if (typeof W == "string" && W) {
          Y(W);
          return;
        }
      }
      G(null), z(""), Y(null);
      return;
    }
    const ce = s(A, F);
    if (typeof ce == "string" && ce) {
      Y(ce);
      return;
    }
    Y(null), G(null), z("");
  }, Ge = () => {
    G(null), z(""), Y(null);
  }, ze = C || b.replace(/S$/, "").replace(/s$/, ""), re = () => {
    G(null), z(""), Y(null), t(!1);
  }, xe = () => {
    if (!l) return;
    const F = l();
    if (!F) return;
    const me = typeof F == "string" ? F : F.id, ce = typeof F == "string" ? "" : F.name ?? "";
    me && we(me, ce);
  }, Re = !!A && !n.some((F) => F.id === A), oe = `new ${ze}`, ht = (F, me) => /* @__PURE__ */ j(nt, { children: [
    /* @__PURE__ */ d("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ d(
      "input",
      {
        ref: O,
        autoFocus: !0,
        value: B,
        "aria-label": F ? `Name new ${ze}` : `Rename ${me}`,
        onChange: (ce) => {
          z(ce.target.value), V && Y(null);
        },
        onKeyDown: (ce) => {
          if (ce.key === "Enter") {
            if (ce.preventDefault(), ce.stopPropagation(), Wt(ce)) return;
            _e();
          }
          ce.key === "Escape" && (ce.preventDefault(), ce.stopPropagation(), Ge());
        },
        className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
        style: F ? {
          ...M,
          lineHeight: rt && qr() > 0 ? "20px" : "16px",
          ...rt ? { fontSize: "max(16px, 1rem)" } : {}
        } : rt ? { ...M, fontSize: "max(16px, 1rem)" } : M
      }
    ) }),
    /* @__PURE__ */ d(
      Ie.Item,
      {
        "aria-label": F ? `Create ${ze}` : `Confirm rename ${me}`,
        title: F ? `Create ${ze}` : `Confirm rename ${me}`,
        className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${k.editConfirm}`,
        onSelect: (ce) => {
          ce.preventDefault(), _e();
        },
        onTouchStart: () => {
        },
        children: /* @__PURE__ */ d(gr, { className: k.btnIcon, "aria-hidden": !0 })
      }
    ),
    /* @__PURE__ */ d(
      Ie.Item,
      {
        "aria-label": F ? `Cancel new ${ze}` : `Cancel rename ${me}`,
        title: F ? `Cancel new ${ze}` : `Cancel rename ${me}`,
        className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${k.editCancel}`,
        onSelect: (ce) => {
          ce.preventDefault(), Ge();
        },
        onTouchStart: () => {
        },
        children: /* @__PURE__ */ d(Un, { className: k.btnIcon, "aria-hidden": !0 })
      }
    )
  ] }), Ke = V ? /* @__PURE__ */ d(
    "p",
    {
      role: "alert",
      "data-im-error": !0,
      className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
      children: V
    }
  ) : null;
  return /* @__PURE__ */ j(
    ic,
    {
      open: e,
      onOpenChange: (F) => {
        if (F)
          G(null), z(""), Y(null);
        else {
          const me = !!A && n.some((ce) => ce.id === A);
          A && me && B.trim() && s(A, B.trim()), G(null), z(""), Y(null);
        }
        (!F || !p) && t(F);
      },
      width: "w-80",
      theme: x,
      align: y,
      trigger: N,
      morph: Q,
      contentClassName: Z,
      onEscapeKeyDown: (F) => {
        const me = F.target;
        A && me && me.closest("input, textarea, [contenteditable]") && F.preventDefault();
      },
      children: [
        /* @__PURE__ */ d("div", { className: `shrink-0 ${k.headerText}`, children: b }),
        /* @__PURE__ */ d("div", { ref: Ne, "data-im-list": !0, onPointerEnter: de.engage, onPointerDown: de.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: n.map((F) => {
          const me = F.id === r, ce = A === F.id, W = F.name.trim() || "item", ve = !!F.builtin, P = (v == null ? void 0 : v(F)) ?? [];
          return /* @__PURE__ */ j(Pt.Fragment, { children: [
            /* @__PURE__ */ d("div", { "data-im-row": F.id, "data-active": me ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${me || ce ? k.rowActiveBg : k.rowHoverBg} ${A && !ce ? "opacity-40 pointer-events-none" : ""}`, children: ce ? ht(!1, W) : /* @__PURE__ */ j(nt, { children: [
              /* @__PURE__ */ d(
                oc,
                {
                  item: F,
                  isActive: me,
                  itemSize: M,
                  itemRender: L,
                  closeOnSelect: h,
                  onSelect: i,
                  d: k
                }
              ),
              P.map((q, le) => {
                const J = p || !!q.disabled, ee = ve && le === P.length - 1;
                return /* @__PURE__ */ d("span", { className: "shrink-0 inline-flex", children: /* @__PURE__ */ d(Us, { content: q.tooltip ?? q.label, children: /* @__PURE__ */ d(
                  Ie.Item,
                  {
                    "aria-label": q.label,
                    "data-im-action": q.id,
                    className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${me ? k.btnActive : k.btnBase}${ee ? " mr-1" : ""}${J ? ` ${k.btnDisabled}` : ""}`,
                    onSelect: (ye) => {
                      ye.preventDefault(), !J && (q.onSelect(F), q.closeOnSelect !== !1 && re());
                    },
                    onTouchStart: () => {
                    },
                    disabled: J,
                    children: q.icon
                  }
                ) }) }, q.id);
              }),
              !ve && /* @__PURE__ */ j(nt, { children: [
                /* @__PURE__ */ d(
                  Ie.Item,
                  {
                    "aria-label": `Rename ${W}`,
                    title: `Rename ${W}`,
                    className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${me ? k.btnActive : k.btnBase}`,
                    onSelect: (q) => {
                      q.preventDefault(), we(F.id, F.name);
                    },
                    onTouchStart: () => {
                    },
                    disabled: p,
                    children: /* @__PURE__ */ d(Lo, { className: k.btnIcon, "aria-hidden": !0 })
                  }
                ),
                o && /* @__PURE__ */ d(
                  Ie.Item,
                  {
                    "aria-label": `Duplicate ${W}`,
                    title: `Duplicate ${W}`,
                    className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${me ? k.btnActive : k.btnBase}`,
                    onSelect: (q) => {
                      q.preventDefault();
                      const le = o(F.id);
                      le && we(le, `${F.name} Copy`);
                    },
                    onTouchStart: () => {
                    },
                    disabled: p,
                    children: /* @__PURE__ */ d(Io, { className: k.btnIcon, "aria-hidden": !0 })
                  }
                ),
                /* @__PURE__ */ d(
                  Ie.Item,
                  {
                    "aria-label": `Delete ${W}`,
                    title: `Delete ${W}`,
                    className: `shrink-0 ${k.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= X ? k.btnDisabled : me ? k.btnDangerActive : k.btnDanger}`,
                    onSelect: (q) => {
                      q.preventDefault(), u(F.id);
                    },
                    onTouchStart: () => {
                    },
                    disabled: p || n.length <= X,
                    children: /* @__PURE__ */ d(vi, { className: k.btnIcon, "aria-hidden": !0 })
                  }
                )
              ] })
            ] }) }),
            ce && Ke
          ] }, F.id);
        }) }),
        /* @__PURE__ */ j("div", { className: "shrink-0", children: [
          m && /* @__PURE__ */ j(nt, { children: [
            /* @__PURE__ */ d(Ie.Separator, { className: k.separator }),
            /* @__PURE__ */ j(
              Ie.Item,
              {
                className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
                onSelect: (F) => {
                  F.preventDefault(), m();
                },
                onTouchStart: () => {
                },
                disabled: p,
                children: [
                  /* @__PURE__ */ d(Po, { className: `${k.btnIcon} ${k.icon}` }),
                  "Reset to Default"
                ]
              }
            )
          ] }),
          (l || g || f || a || Re && !l) && /* @__PURE__ */ d(Ie.Separator, { className: k.separator }),
          Re && !l && /* @__PURE__ */ j(nt, { children: [
            /* @__PURE__ */ d("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: ht(!0, oe) }),
            Ke
          ] }),
          l && (Re ? /* @__PURE__ */ j(nt, { children: [
            /* @__PURE__ */ d("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: ht(!0, oe) }),
            Ke
          ] }) : /* @__PURE__ */ j(
            Ie.Item,
            {
              className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
              onSelect: (F) => {
                F.preventDefault(), xe();
              },
              onTouchStart: () => {
              },
              disabled: p,
              children: [
                /* @__PURE__ */ d(vr, { className: `${k.btnIcon} ${k.icon}` }),
                "New ",
                ze
              ]
            }
          )),
          g && /* @__PURE__ */ j(
            Ie.Item,
            {
              className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
              onSelect: (F) => {
                F.preventDefault(), g();
              },
              onTouchStart: () => {
              },
              disabled: p,
              children: [
                /* @__PURE__ */ j("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ d("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ d("polyline", { points: "7 10 12 15 17 10" }),
                  /* @__PURE__ */ d("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
                ] }),
                "Import"
              ]
            }
          ),
          f && /* @__PURE__ */ j(
            Ie.Item,
            {
              className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
              onSelect: (F) => {
                F.preventDefault(), f();
              },
              onTouchStart: () => {
              },
              disabled: p,
              children: [
                /* @__PURE__ */ j("svg", { className: `${k.btnIcon} ${k.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ d("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ d("polyline", { points: "17 8 12 3 7 8" }),
                  /* @__PURE__ */ d("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
                ] }),
                "Export"
              ]
            }
          ),
          a && /* @__PURE__ */ j(
            Ie.Item,
            {
              className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${k.itemDefault} ui-row`,
              onSelect: (F) => {
                F.preventDefault(), a();
              },
              onTouchStart: () => {
              },
              disabled: p,
              children: [
                /* @__PURE__ */ d(vi, { className: `${k.btnIcon} ${k.icon}` }),
                "Trash"
              ]
            }
          ),
          $ && $.length > 0 && /* @__PURE__ */ j(nt, { children: [
            /* @__PURE__ */ d(Ie.Separator, { className: k.separator }),
            $.map((F) => {
              const me = p || !!F.disabled;
              return /* @__PURE__ */ j(
                Ie.Item,
                {
                  "data-im-footer-action": F.id,
                  className: `w-full text-left ${k.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${F.danger ? k.itemDanger : k.itemDefault} ui-row`,
                  onSelect: (ce) => {
                    ce.preventDefault(), !me && (F.onSelect(), F.closeOnSelect !== !1 && re());
                  },
                  onTouchStart: () => {
                  },
                  disabled: me,
                  children: [
                    F.icon,
                    F.label
                  ]
                },
                F.id
              );
            })
          ] })
        ] })
      ]
    }
  );
}
function sc({
  onClick: e,
  icon: t,
  disabled: n = !1,
  variant: r = "default",
  className: i = "",
  children: s,
  keepOpen: o = !1,
  selected: u = !1,
  rightAction: l,
  trailing: g,
  group: f,
  itemId: m
}) {
  var te;
  lo();
  const a = ti(), h = ei(), p = uo(), x = T(!1), y = T(null), S = As(), b = !!S && m !== void 0, C = S && m !== void 0 ? S.isSelected(m) : u, N = n || (S && m !== void 0 ? !S.canToggle(m) : !1), X = () => {
    N || (S && m !== void 0 ? S.toggle(m) : e());
  }, L = xr(X, N), { myIndex: Q, highlighted: Z, pointerMove: v, api: $ } = rc({
    label: () => fo(s),
    activate: X,
    disabled: N,
    group: f,
    itemId: m
  }), { query: k } = ec(), M = k.trim() !== "" && Q < 0, A = tc(), G = f == null ? void 0 : f.trim(), B = !!G && Q >= 0 && (Q === 0 || ((te = $ == null ? void 0 : $.items[Q - 1]) == null ? void 0 : te.group) !== G), z = G && S ? (($ == null ? void 0 : $.items) ?? []).filter((O) => O.group === G && O.itemId).map((O) => O.itemId).filter((O) => !S.isDisabled(O)) : [], V = S && z.length > 0 ? S.groupState(z) : "none", Y = r === "danger" ? a.itemDanger : a.itemDefault;
  return /* @__PURE__ */ j(nt, { children: [
    B && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ d("div", { "data-sticky-header": !0, children: /* @__PURE__ */ d(
      "div",
      {
        "data-menu-group": G,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${S && z.length > 0 ? "" : "pointer-events-none"}`,
        style: p,
        children: S && z.length > 0 ? /* @__PURE__ */ j("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${G}`,
              onMouseDown: (O) => O.preventDefault(),
              onClick: () => S.toggleGroup(z),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ d(
                pr,
                {
                  checked: V === "all",
                  indeterminate: V === "some",
                  indicator: S.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: G })
        ] }) : G
      }
    ) }),
    /* @__PURE__ */ j(
      Ie.Item,
      {
        ref: y,
        id: A && Q >= 0 ? `${A}-opt-${Q}` : void 0,
        "data-ei": Q >= 0 ? Q : void 0,
        ...b ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...h, display: M ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Y} ${b ? "" : u ? "ui-item-selected" : ""} ${Z ? "ui-item-highlighted" : ""} ${N ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (O) => {
          if (x.current) {
            x.current = !1;
            return;
          }
          if (L.takeGhost()) {
            O.preventDefault();
            return;
          }
          if (L.suppressSelect()) {
            (o || b) && O.preventDefault();
            return;
          }
          if (b) {
            O.preventDefault(), S && m !== void 0 && S.toggle(m);
            return;
          }
          o && O.preventDefault(), e();
        },
        onClick: L.onClick,
        onPointerDown: L.onPointerDown,
        onPointerUp: L.onPointerUp,
        onPointerCancel: L.onPointerCancel,
        onPointerMove: v,
        onTouchStart: () => {
        },
        disabled: N,
        children: [
          b && /* @__PURE__ */ d(pr, { checked: C, disabled: N, indicator: S.indicator }),
          t && /* @__PURE__ */ d("span", { className: `${a.icon} shrink-0`, children: t }),
          /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: s }),
          g && /* @__PURE__ */ d("span", { className: "shrink-0 ml-1 flex items-center", children: g }),
          l && /* @__PURE__ */ d(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${a.rightAction}`,
              title: l.title,
              onPointerDown: (O) => {
                O.stopPropagation(), O.preventDefault(), x.current = !0, l.onClick();
              },
              onPointerUp: (O) => O.stopPropagation(),
              onClick: (O) => {
                O.stopPropagation(), O.preventDefault();
              },
              children: l.icon
            }
          )
        ]
      }
    )
  ] });
}
function cc({ id: e, label: t, icon: n, width: r, side: i = "right", children: s, contentClassName: o, touchPresentation: u }) {
  const { chain: l, setChain: g, morph: f, keyboardOpened: m, setKeyboardOpened: a } = en(ni), h = l.includes(e), p = u ?? "replace", x = rt && p === "accordion", y = rt && p === "replace", S = l[l.length - 1] === e;
  lo();
  const b = Xs(), C = Qn(), N = yr();
  kr((C == null ? void 0 : C.ownerDocument) ?? N);
  const X = T(null), L = T(null), Q = T(null), Z = T(null), v = T(0), $ = T(0), k = T(null), M = T(null), [A, G] = ae(h), [B, z] = ae(!1), V = !h && A;
  ue(() => {
    h && G(!0);
  }, [h]), ue(() => () => {
    M.current != null && window.clearTimeout(M.current), M.current = null;
  }, []);
  const Y = () => g((P) => {
    const q = P.indexOf(e);
    return q >= 0 ? P.slice(0, q) : P;
  }), te = (P, q) => {
    var Oe;
    const le = (Oe = X.current) == null ? void 0 : Oe.ownerDocument;
    if (!le) return;
    let J = 0;
    const ee = () => {
      le.removeEventListener("click", ye, !0), le.removeEventListener("pointerdown", Ue, !0), J && window.clearTimeout(J);
    }, ye = (Be) => {
      if (Math.hypot(Be.clientX - P, Be.clientY - q) > 14) {
        ee();
        return;
      }
      const Ce = Be.target;
      if (Ce != null && Ce.closest('[role="menuitem"]')) {
        ee();
        return;
      }
      Be.preventDefault(), Be.stopImmediatePropagation(), ee();
    }, Ue = () => ee();
    le.addEventListener("click", ye, !0), le.addEventListener("pointerdown", Ue, !0), J = window.setTimeout(ee, 600);
  }, O = () => {
    if (y && Dn(f)) {
      const P = L.current, q = Z.current;
      if (P && q && P.isConnected && q.isConnected) {
        const le = P.getBoundingClientRect();
        delete q.dataset.submenuOpen, delete q.dataset.submenuInert, P.style.visibility = "hidden", yi($, q, le);
      }
    }
    Y();
  }, ie = ii(), D = ri(), Pe = T(D);
  Pe.current = D;
  const Ne = T(null);
  ue(() => {
    var q;
    const P = {
      label: t,
      activate: () => {
        a(e), g((le) => le.includes(e) ? le : [...le, e]);
      },
      submenu: !0
    };
    return Ne.current = P, (q = Pe.current) == null ? void 0 : q.register(P);
  }, []);
  const de = D && Ne.current ? D.items.indexOf(Ne.current) : -1, we = de >= 0 && de === D.highlightedIndex, _e = se(() => {
    const P = X.current;
    if (!P || !P.isConnected) return null;
    const q = P.getBoundingClientRect();
    return { left: q.left, top: q.top, width: q.width, height: q.height };
  }, []), Ge = Zn({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: f && !y,
    anchor: _e,
    onClosed: () => G(!1)
  }), ze = T(() => {
  }), re = T(() => {
  }), xe = T(() => {
  });
  oi(h && S, ie, ze, {
    onCloseSub: () => {
      O(), D && de >= 0 && D.setHighlighted(de, "keyboard");
    }
  });
  const Re = T(m);
  Re.current = m, ue(() => {
    h && (Re.current === e ? (ie.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var P;
      return (P = L.current) == null ? void 0 : P.focus();
    }), a(null)) : ie.setHighlighted(-1, "keyboard"));
  }, [h]), ci(h, re), si(h, ie, ze, L, !S, xe), ue(() => {
    if (!x || !h) return;
    const P = X.current, q = (P == null ? void 0 : P.closest("[data-submenu-panel]")) ?? (P == null ? void 0 : P.closest('[role="menu"]'));
    if (q)
      return q.dataset.submenuOpen = "accordion", () => {
        delete q.dataset.submenuOpen;
      };
  }, [x, h]);
  const [oe, ht] = ae(null);
  et(() => {
    const P = L.current;
    if (!P) return;
    const q = () => {
      const ee = Q.current;
      if (!ee) {
        P.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ye = getComputedStyle(ee), Ue = (parseFloat(ye.top) || 0) + ee.getBoundingClientRect().height + (parseFloat(ye.marginBottom) || 0);
      P.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, Ue)}px`);
    };
    q();
    const le = Q.current;
    if (!le) return () => {
      P.style.removeProperty("--ui-submenu-sticky-top");
    };
    const J = new ResizeObserver(q);
    return J.observe(le), () => {
      J.disconnect(), P.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, oe, B]), ue(() => {
    if (!h || !B) return;
    const P = L.current;
    if (P)
      return Ur(P);
  }, [h, B, oe]), et(() => {
    if (!h || !rt || x) {
      ht(null);
      return;
    }
    const P = X.current, q = P == null ? void 0 : P.closest('[role="menu"]');
    if (!P || !q) return;
    Z.current = q;
    const le = P.getBoundingClientRect(), J = q.getBoundingClientRect(), ee = parseInt(getComputedStyle(q).zIndex, 10) || 0;
    ht({
      presentation: "replace",
      sideOffset: J.left - le.right,
      alignOffset: J.top - le.top,
      width: J.width,
      childZ: ee + 2
    }), q.dataset.submenuOpen = "replace", L.current && Dn(f) && (L.current.style.visibility = "hidden");
    const ye = window.setTimeout(() => {
      q.isConnected && (q.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ye), delete q.dataset.submenuOpen, delete q.dataset.submenuInert, Z.current === q && (Z.current = null);
    };
  }, [h, p]), et(() => {
    if (!h || !y || !oe || !B || !Dn(f)) return;
    const P = L.current, q = Z.current;
    if (!P || !q) return;
    P.style.visibility = "hidden";
    let le = 0, J = 0;
    return le = requestAnimationFrame(() => {
      J = requestAnimationFrame(() => {
        if (!P.isConnected || !q.isConnected) return;
        const ee = q.getBoundingClientRect();
        !ee.width || !ee.height || (P.style.visibility = "visible", yi(v, P, ee));
      });
    }), () => {
      cancelAnimationFrame(le), cancelAnimationFrame(J);
    };
  }, [h, y, oe, B]), Pt.useLayoutEffect(() => {
    var q;
    if (!h || ie.highlightedIndex < 0 || ie.pointerDriven) return;
    const P = (q = L.current) == null ? void 0 : q.querySelector(`[data-ei="${ie.highlightedIndex}"]`);
    ln(P, "nearest", L.current);
  }, [h, ie.highlightedIndex, ie.pointerDriven]);
  const Ke = T(null), F = se((P) => {
    var q;
    if (P) {
      P.addEventListener("keydown", ze.current, { capture: !0 }), P.addEventListener("wheel", re.current, { passive: !1 });
      const le = P.ownerDocument;
      Ke.current = le, le.addEventListener("keydown", xe.current, { capture: !0 });
    } else
      (q = Ke.current) == null || q.removeEventListener("keydown", xe.current, { capture: !0 }), Ke.current = null;
    L.current = P, z(!!P), Ge(P);
  }, [Ge]), me = mt(), ce = { padding: `${ge(8, 12, me)}px ${ge(12, 16, me)}px`, fontSize: ge(12, 14, me) }, W = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${we ? " ui-item-highlighted" : ""}${V ? " ui-sub-closing" : ""}`, ve = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${o || ""}`;
  return /* @__PURE__ */ j(Ie.Sub, { open: h || A, onOpenChange: (P) => g((q) => {
    if (!P) {
      const le = q.indexOf(e);
      return le >= 0 ? q.slice(0, le) : q;
    }
    return q.includes(e) ? q : [...q, e];
  }), children: [
    /* @__PURE__ */ j(
      Ie.SubTrigger,
      {
        ref: X,
        "data-ei": de >= 0 ? de : void 0,
        "data-submenu-header": rt ? "true" : void 0,
        style: ce,
        className: W,
        onTouchStart: () => {
        },
        onPointerMove: (P) => {
          const q = Sr(P.nativeEvent);
          D && de >= 0 && q && D.setHighlighted(de, "pointer"), q && P.defaultPrevented && P.pointerType !== "touch" && !h && !x && M.current == null && (M.current = window.setTimeout(() => {
            M.current = null, a(null), g((le) => le.includes(e) ? le : [...le, e]);
          }, 100));
        },
        onPointerLeave: () => {
          M.current != null && (window.clearTimeout(M.current), M.current = null);
        },
        onPointerDown: (P) => {
          P.pointerType === "pen" ? (P.preventDefault(), g((q) => h ? q.slice(0, q.indexOf(e)) : [...q, e])) : y && P.pointerType === "touch" && (k.current = { x: P.clientX, y: P.clientY });
        },
        onPointerUp: (P) => {
          if (!y || P.pointerType !== "touch") return;
          const q = k.current;
          k.current = null, !(!q || h) && (Math.hypot(P.clientX - q.x, P.clientY - q.y) > 8 || (a(null), te(P.clientX, P.clientY), g((le) => le.includes(e) ? le : [...le, e])));
        },
        onPointerCancel: () => {
          k.current = null;
        },
        onClick: (P) => {
          if (Yi(P.currentTarget, P)) {
            P.preventDefault();
            return;
          }
          !x || !h || (P.preventDefault(), P.stopPropagation(), O());
        },
        children: [
          i === "left" && /* @__PURE__ */ d(Pr, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ j("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ d("span", { className: "ui-icon shrink-0", children: n }),
            t
          ] }),
          i === "right" && /* @__PURE__ */ d(Pr, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    x && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ d("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: s }),
    !x && /* @__PURE__ */ d(Ie.Portal, { container: C ?? void 0, children: /* @__PURE__ */ d(
      Ie.SubContent,
      {
        ref: F,
        ...b,
        onPointerMoveCapture: Qr,
        "data-submenu-content": !0,
        "data-submenu-presentation": oe == null ? void 0 : oe.presentation,
        className: ve,
        align: oe ? "start" : void 0,
        sideOffset: oe ? oe.sideOffset : 8,
        alignOffset: oe ? oe.alignOffset : -4,
        collisionPadding: 8,
        style: oe ? { width: oe.width, zIndex: oe.childZ } : void 0,
        onPointerLeave: ie.pointerLeave,
        onFocusOutside: (P) => {
          const q = P.target, le = L.current;
          if (!q || !le) return;
          const J = q.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!J) return;
          if (le.contains(q) || le.contains(J)) {
            P.preventDefault();
            return;
          }
          const ee = J.getAttribute("aria-labelledby"), ye = ee ? q.ownerDocument.getElementById(ee) : null;
          ye && le.contains(ye) && P.preventDefault();
        },
        children: /* @__PURE__ */ j($r.Provider, { value: ie, children: [
          oe && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ d(
            "div",
            {
              ref: Q,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ d(
                sc,
                {
                  keepOpen: !0,
                  onClick: O,
                  icon: /* @__PURE__ */ d(Ko, { className: "h-3.5 w-3.5 shrink-0" }),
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
const kn = 8, wa = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: s, label: o = "Context menu", theme: u, morph: l = !0 }) => {
  const g = gn(), f = u ? { theme: u, attrs: { "data-theme": u } } : g ? Ji(void 0, g) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: m } = f, a = mt(), h = ge(12, 14, a), p = T(null), x = _i(), [y, S] = ae(!1), [b, C] = ae([]), [N, X] = ae(null), L = ii();
  kr((x == null ? void 0 : x.document) ?? null, e ? { x: t, y: n } : null), ue(() => {
    if (e)
      return L.setHighlighted(-1, "keyboard"), ji(r);
  }, [e, r]);
  const Q = T({ left: t, top: n });
  e && (Q.current = { left: t, top: n });
  const Z = se(() => ({ left: Q.current.left, top: Q.current.top, width: 0, height: 0 }), []), v = Zn({
    visible: !0,
    morph: l,
    anchor: Z,
    cloneOnUnmount: !0
  }), $ = T(() => {
  }), k = T(() => {
  }), M = T(() => {
  });
  oi(e, L, $), et(() => {
    if (!e || L.highlightedIndex < 0 || L.pointerDriven) return;
    const V = p.current;
    ln(
      V == null ? void 0 : V.querySelector(`[data-ei="${L.highlightedIndex}"]`),
      "nearest",
      V
    );
  }, [e, L.highlightedIndex, L.pointerDriven]), ci(e, k), si(e, L, $, p, b.length > 0, M);
  const A = T(null), G = se((V) => {
    var Y;
    if (V) {
      V.addEventListener("keydown", $.current, { capture: !0 }), V.addEventListener("wheel", k.current, { passive: !1 });
      const te = V.ownerDocument;
      A.current = te, te.addEventListener("keydown", M.current, { capture: !0 });
    } else
      (Y = A.current) == null || Y.removeEventListener("keydown", M.current, { capture: !0 }), A.current = null;
    p.current = V, S(!!V), v(V);
  }, [v]), [B, z] = ae(null);
  return et(() => {
    var re;
    if (!e || !y || !p.current) return;
    const V = p.current, Y = V.offsetWidth, te = V.offsetHeight, O = x ?? null, D = (O ? Nn(O) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Pe = (re = s == null ? void 0 : s.current) == null ? void 0 : re.getBoundingClientRect(), Ne = Pe ? Math.min(Pe.right, D.x + D.width) : D.x + D.width, de = Pe ? Math.min(Pe.bottom, D.y + D.height) : D.y + D.height, we = Pe ? Math.max(Pe.left, D.x) : D.x, _e = Pe ? Math.max(Pe.top, D.y) : D.y;
    let Ge = Math.max(_e + kn, Q.current.top), ze = Math.max(we + kn, Q.current.left);
    ze + Y > Ne && (ze = Math.max(we + kn, Ne - Y - kn)), Ge + te > de && (Ge = Math.max(_e + kn, de - te - kn)), z({ left: ze, top: Ge });
  }, [e, y, t, n, s]), e ? /* @__PURE__ */ j(Ie.Root, { open: e, onOpenChange: (V) => {
    V || r();
  }, modal: !1, children: [
    /* @__PURE__ */ d(Ie.Trigger, { asChild: !0, children: /* @__PURE__ */ d("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ d(Ie.Portal, { children: /* @__PURE__ */ d(Zr.Provider, { value: m, children: /* @__PURE__ */ d(Jr.Provider, { value: f.attrs, children: /* @__PURE__ */ d(ni.Provider, { value: { chain: b, setChain: C, morph: l, keyboardOpened: N, setKeyboardOpened: X }, children: /* @__PURE__ */ d($r.Provider, { value: L, children: /* @__PURE__ */ d(
      Ie.Content,
      {
        ref: G,
        onPointerMoveCapture: Qr,
        ...f.attrs,
        "aria-label": o,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (B == null ? void 0 : B.left) ?? Q.current.left,
          top: (B == null ? void 0 : B.top) ?? Q.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: L.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, xa = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: s, children: o }) => {
  const u = mt(), l = { padding: `${ge(8, 12, u)}px ${ge(12, 16, u)}px`, fontSize: ge(12, 14, u) }, g = ri(), f = T(g);
  f.current = g;
  const m = T(null), a = Ui();
  ue(() => {
    var y;
    const x = { label: fo(o), activate: () => {
      r || e();
    } };
    return m.current = x, (y = f.current) == null ? void 0 : y.register(x);
  }, []);
  const h = g && m.current ? g.items.indexOf(m.current) : -1, p = !r && h >= 0 && h === g.highlightedIndex;
  return /* @__PURE__ */ j(
    Ie.Item,
    {
      "data-ei": h >= 0 ? h : void 0,
      onClick: (x) => {
        if (!r) {
          if (a.takeGhost()) {
            x.preventDefault();
            return;
          }
          e();
        }
      },
      onPointerMove: (x) => {
        !r && g && h >= 0 && Sr(x.nativeEvent) && g.setHighlighted(h, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: l,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${p ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: o }),
        s && /* @__PURE__ */ d("span", { className: "shrink-0 ml-1 flex items-center", children: s })
      ]
    }
  );
}, ka = () => /* @__PURE__ */ d(Ie.Separator, { className: "ui-sep my-1" }), Sa = (e) => /* @__PURE__ */ d(cc, { ...e, width: e.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), ac = ["validation", "override", "link", "note"], lc = ["error", "warning", "info"], uc = 26, dc = 8, fc = {
  validation: "error",
  override: "warning",
  link: "info",
  note: "info"
}, Ei = { error: 3, warning: 2, info: 1 }, Ti = { validation: 4, override: 3, link: 2, note: 1 };
function hc(e) {
  return e.severity && lc.includes(e.severity) ? e.severity : fc[e.kind] ?? "info";
}
function mo(e) {
  if (e == null || !Number.isFinite(e)) return 1;
  const t = Math.floor(e);
  return t <= 0 ? 0 : t;
}
function pc(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  for (const h of e ?? []) {
    if (!h) continue;
    const p = String(h.label ?? "").trim(), x = mo(h.count);
    if (!p || x <= 0) continue;
    const y = ac.includes(h.kind) ? h.kind : "note", S = hc({ kind: y, severity: h.severity }), b = h.detail == null ? void 0 : String(h.detail).trim() || void 0, C = `${y}\0${S}\0${p}\0${b ?? ""}`, N = n.get(C);
    if (N !== void 0) {
      t[N] = { ...t[N], count: t[N].count + x };
      continue;
    }
    n.set(C, t.length), t.push({ kind: y, severity: S, label: p, count: x, ...b ? { detail: b } : {} });
  }
  t.sort((h, p) => Ei[p.severity] - Ei[h.severity] || Ti[p.kind] - Ti[h.kind] || h.label.localeCompare(p.label));
  let r = 0, i = 0, s = 0, o = 0;
  for (const h of t)
    o += h.count, h.severity === "error" ? r += h.count : h.severity === "warning" ? i += h.count : s += h.count;
  const u = t[0] ?? null, l = [];
  r > 0 && l.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && l.push(`${i} ${i === 1 ? "warning" : "warnings"}`), s > 0 && l.push(`${s} ${s === 1 ? "note" : "notes"}`);
  const g = t.map((h) => {
    const p = h.count > 1 ? ` (×${h.count})` : "", x = h.detail ? ` — ${h.detail}` : "";
    return `${h.label}${p}${x}`;
  }).join("; "), f = l.length > 0 ? `${l.join(", ")}${g ? ` · ${g}` : ""}` : "", m = u ? `${u.label}${u.count > 1 ? ` ×${u.count}` : ""}` : "", a = t.length > 1 ? ` +${t.length - 1} more` : "";
  return {
    items: t,
    primary: u,
    errorCount: r,
    warningCount: i,
    infoCount: s,
    totalCount: o,
    hasErrors: r > 0,
    text: f,
    shortText: `${m}${a}`.trim()
  };
}
function mc(e) {
  const t = mo(e);
  return t > 9 ? "9+" : String(t);
}
function gc(e, t = "light") {
  return e === "error" ? t === "dark" ? "#fca5a5" : "#b91c1c" : e === "warning" ? t === "dark" ? "#fbbf24" : "#b45309" : t === "dark" ? "#93c5fd" : "#1d4ed8";
}
function vc(e, t = uc) {
  const n = Math.max(0, e.width), r = Math.max(0, e.height), i = Math.min(n, Math.max(0, t)), s = Math.min(dc, Math.max(0, r * 0.35)), o = Math.max(0, r - s), u = Math.max(8, Math.min(12, o - 4)), g = i >= u + 11 ? n - i + 2 : n - i + Math.max(0, (i - u) / 2), f = Math.max(0, (o - u) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: g,
    markerY: f,
    markerSize: u,
    bottomGuard: s
  };
}
function Di(e, t, n, r, i, s) {
  const o = Math.min(s, r / 2, i / 2);
  e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + r - o, n), e.quadraticCurveTo(t + r, n, t + r, n + o), e.lineTo(t + r, n + i - o), e.quadraticCurveTo(t + r, n + i, t + r - o, n + i), e.lineTo(t + o, n + i), e.quadraticCurveTo(t, n + i, t, n + i - o), e.lineTo(t, n + o), e.quadraticCurveTo(t, n, t + o, n), e.closePath();
}
function $a(e, t, n, r = "light") {
  const i = n.primary;
  if (!i) return;
  const { rect: s, theme: o } = t, u = vc(s);
  if (u.laneWidth < 12) return;
  const l = gc(i.severity, r), g = s.x + u.laneX, f = s.x + u.markerX, m = s.y + u.markerY, a = u.markerSize, h = !!t.highlighted || (t.hoverAmount ?? 0) > 0.05;
  e.save(), e.globalAlpha = 1, h && (e.fillStyle = l, e.globalAlpha = 0.13, Di(e, g + 1, s.y + 2, u.laneWidth - 2, s.height - u.bottomGuard - 4, 4), e.fill(), e.globalAlpha = 1), e.strokeStyle = l, e.fillStyle = l, e.lineWidth = 1.25, e.lineCap = "round", e.lineJoin = "round";
  const p = f + a / 2, x = m + a / 2, y = a * 0.42;
  if (i.kind === "validation" ? (i.severity === "error" ? (e.beginPath(), e.arc(p, x, y, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), e.moveTo(p, x - y), e.lineTo(p + y, x + y * 0.86), e.lineTo(p - y, x + y * 0.86), e.closePath(), e.stroke()), e.beginPath(), e.moveTo(p, x - y * 0.46), e.lineTo(p, x + y * 0.12), e.stroke(), e.beginPath(), e.arc(p, x + y * 0.52, 0.75, 0, Math.PI * 2), e.fill()) : i.kind === "override" ? (e.beginPath(), e.moveTo(p, x - y), e.lineTo(p + y, x), e.lineTo(p, x + y), e.lineTo(p - y, x), e.closePath(), e.stroke(), e.beginPath(), e.arc(p, x, 1.25, 0, Math.PI * 2), e.fill()) : i.kind === "link" ? (e.beginPath(), e.arc(p - y * 0.38, x, y * 0.56, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(p + y * 0.38, x, y * 0.56, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), Di(e, p - y, x - y * 0.86, y * 2, y * 1.72, 2), e.stroke(), e.beginPath(), e.moveTo(p - y * 0.48, x - y * 0.34), e.lineTo(p + y * 0.48, x - y * 0.34), e.moveTo(p - y * 0.48, x + y * 0.16), e.lineTo(p + y * 0.22, x + y * 0.16), e.stroke()), i.count > 1) {
    const S = mc(i.count);
    e.font = `600 9px ${o.fontFamily}`, e.textAlign = "left", e.textBaseline = "middle", e.fillText(S, f + u.markerSize + 1, x + 0.5);
  }
  e.restore();
}
const bc = {
  light: "rgba(24, 24, 27, 0.03)",
  dark: "rgba(0, 0, 0, 0.22)"
};
function Ea(e, t) {
  return e !== void 0 ? e ?? null : t ?? null;
}
function Ta(e) {
  return !(!e.focusMode || e.focusRow == null || e.row === e.focusRow || e.highlighted || e.priority);
}
function Da(e = "light") {
  return bc[e];
}
const yc = {
  validation: "Validation",
  override: "Override",
  link: "Link",
  note: "Note"
};
function wc(e) {
  return e === "error" ? "text-[color:var(--ui-danger-text)]" : e === "warning" ? "text-[color:var(--ui-warning-text,var(--ui-text-strong))]" : "text-[color:var(--ui-text-muted)]";
}
function xc({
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
  return e === "validation" ? /* @__PURE__ */ j("svg", { ...r, children: [
    t === "error" ? /* @__PURE__ */ d("circle", { cx: "12", cy: "12", r: "8.5" }) : /* @__PURE__ */ d("path", { d: "M12 4 20.5 19H3.5Z" }),
    /* @__PURE__ */ d("path", { d: "M12 8.2v4.4" }),
    /* @__PURE__ */ d("path", { d: "M12 15.7h.01" })
  ] }) : e === "override" ? /* @__PURE__ */ j("svg", { ...r, children: [
    /* @__PURE__ */ d("path", { d: "M12 3.5 20.5 12 12 20.5 3.5 12Z" }),
    /* @__PURE__ */ d("path", { d: "M12 12h.01" })
  ] }) : e === "link" ? /* @__PURE__ */ j("svg", { ...r, children: [
    /* @__PURE__ */ d("circle", { cx: "9", cy: "12", r: "4.2" }),
    /* @__PURE__ */ d("circle", { cx: "15", cy: "12", r: "4.2" })
  ] }) : /* @__PURE__ */ j("svg", { ...r, children: [
    /* @__PURE__ */ d("rect", { x: "4", y: "5", width: "16", height: "12", rx: "2" }),
    /* @__PURE__ */ d("path", { d: "M7.5 9h9M7.5 12.5h6" })
  ] });
}
function Na({
  annotations: e,
  summary: t,
  compact: n = !1,
  className: r = "",
  testId: i
}) {
  const s = We(() => t ?? pc(e), [t, e]);
  return s.items.length === 0 ? null : /* @__PURE__ */ d(
    "ul",
    {
      "data-glide-annotation-summary": "",
      "data-testid": i,
      "aria-label": s.text,
      className: `flex min-w-0 flex-col ${n ? "gap-1" : "gap-1.5"} ${r}`,
      children: s.items.map((o, u) => /* @__PURE__ */ j(
        "li",
        {
          "data-annotation-kind": o.kind,
          "data-annotation-severity": o.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ d("span", { className: `mt-[1px] shrink-0 ${wc(o.severity)}`, children: /* @__PURE__ */ d(xc, { kind: o.kind, severity: o.severity, size: n ? 13 : 14 }) }),
            /* @__PURE__ */ j("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ j("span", { className: `flex flex-wrap items-baseline gap-x-1.5 gap-y-0 ${n ? "text-[11px]" : "text-xs"}`, children: [
                /* @__PURE__ */ d("span", { className: "shrink-0 text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: yc[o.kind] ?? o.kind }),
                /* @__PURE__ */ d("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: o.label }),
                o.count > 1 && /* @__PURE__ */ j(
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
              o.detail && /* @__PURE__ */ d("span", { className: "mt-0.5 block break-words text-[11px] leading-4 text-[color:var(--ui-text-muted)]", children: o.detail })
            ] })
          ]
        },
        `${o.kind}:${o.severity}:${o.label}:${u}`
      ))
    }
  );
}
function Ca({
  open: e,
  anchorRect: t,
  anchorRef: n,
  label: r,
  interactive: i = !1,
  onClose: s,
  children: o,
  dataAttr: u = "data-glide-peek",
  panelRef: l,
  role: g,
  testId: f,
  mode: m
}) {
  const [a, h] = ae(null), p = T(null), x = l ?? p, y = T(null), S = yr(), C = Qn() ?? (S == null ? void 0 : S.body) ?? null, N = gn(), X = t ? `${t.left},${t.top},${t.width},${t.height}` : "", L = We(
    () => ({ current: t }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [X]
  );
  L.current = t, ue(() => {
    e || h(null);
  }, [e]), Yr({
    anchorRef: n,
    panelRef: x,
    open: e,
    anchorRectRef: L,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: h
  });
  const Q = Zn({
    visible: e,
    anchor: () => t,
    ref: x,
    cloneOnUnmount: !1
  });
  if (ue(() => {
    if (!e || !i) return;
    const $ = requestAnimationFrame(() => {
      var k;
      return (k = y.current) == null ? void 0 : k.focus();
    });
    return () => cancelAnimationFrame($);
  }, [e, i]), !e || !t || !C) return null;
  const Z = g ?? (i ? "region" : "tooltip"), v = Math.min(360, Math.max(180, t.width));
  return Br(
    /* @__PURE__ */ j(
      "div",
      {
        ref: Q,
        "data-mode": m ?? (N == null ? void 0 : N.mode),
        "data-accent": N == null ? void 0 : N.accent,
        "data-surface": N == null ? void 0 : N.surface,
        "data-context": N == null ? void 0 : N.context,
        "data-testid": f,
        [u]: "",
        role: Z,
        "aria-label": r,
        style: {
          position: "fixed",
          top: (a == null ? void 0 : a.top) ?? 0,
          left: Math.max(8, (a == null ? void 0 : a.left) ?? 8),
          width: "max-content",
          minWidth: Math.min(v, 320),
          maxWidth: "min(360px, calc(100vw - 16px))",
          maxHeight: (a == null ? void 0 : a.maxH) ?? 320,
          zIndex: 10001,
          pointerEvents: i ? "auto" : "none",
          visibility: a != null && a.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore flex flex-col overflow-hidden rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] text-[color:var(--ui-text)] shadow-2xl",
        onPointerDown: ($) => $.stopPropagation(),
        onMouseDown: ($) => {
          i && $.preventDefault(), $.stopPropagation();
        },
        onClick: ($) => $.stopPropagation(),
        children: [
          i && /* @__PURE__ */ j("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
            /* @__PURE__ */ d("span", { className: "min-w-0 truncate text-[11px] font-semibold text-[color:var(--ui-text-strong)]", children: r }),
            /* @__PURE__ */ d(
              "button",
              {
                ref: y,
                type: "button",
                "aria-label": "Close preview",
                "data-glide-peek-close": "",
                onClick: () => s == null ? void 0 : s(),
                className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
                children: /* @__PURE__ */ d("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ d("path", { d: "M6 6l12 12M18 6 6 18" }) })
              }
            )
          ] }),
          /* @__PURE__ */ d("div", { className: "scrollbar-custom min-h-0 flex-1 overflow-y-auto px-2.5 py-2", children: o })
        ]
      }
    ),
    C
  );
}
function mr(e = "md") {
  const t = rt && qr() > 0;
  return e === "sm" ? `${t ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${t ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const kc = "max(16px, 1rem)";
function Aa(e = "md") {
  const t = e === "sm" ? qn({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : qn({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return rt ? { ...t, fontSize: kc } : t;
}
const Sc = "a[href], area[href], button, input, select, textarea, [tabindex]";
function Ni(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function go(e) {
  if (!e) return !0;
  const t = e.ownerDocument, n = t.activeElement;
  return !n || n === t.body || n === t.documentElement ? !0 : e.contains(n);
}
function vo(e, t) {
  if (t && Ni(t)) {
    t.focus();
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(Sc))
      if (Ni(r)) {
        r.focus();
        return;
      }
  }
}
function ai({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: s,
  shrink: o = !1,
  stretch: u = !1,
  className: l = "",
  style: g,
  ...f
}) {
  const m = T(null), a = T(null), [h, p] = ae(null), x = (L) => {
    m.current = L, typeof s == "function" ? s(L) : s && (s.current = L);
  };
  et(() => {
    if (e) return;
    const L = m.current;
    if (!L || (a.current = L.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const Q = new ResizeObserver(() => {
      a.current = L.getBoundingClientRect().width;
    });
    return Q.observe(L), () => Q.disconnect();
  }, [e]), et(() => {
    if (!e || t !== "auto") {
      p(null);
      return;
    }
    p(a.current);
    const L = requestAnimationFrame(() => p(null));
    return () => cancelAnimationFrame(L);
  }, [e, t]);
  const [y, S] = ae(!1), [b, C] = ae(null), N = T(!1);
  et(() => {
    if (e) {
      N.current = !0, S(!1), C(null);
      return;
    }
    if (!N.current || t !== "auto") return;
    N.current = !1, S(!0);
    let L = 0, Q = 0;
    return (() => {
      var k;
      const v = (k = m.current) == null ? void 0 : k.firstElementChild, $ = (v == null ? void 0 : v.getBoundingClientRect().width) ?? 0;
      $ > 0 ? (L = requestAnimationFrame(() => C($)), Q = window.setTimeout(() => {
        S(!1), C(null);
      }, Gt + 30)) : S(!1);
    })(), () => {
      cancelAnimationFrame(L), window.clearTimeout(Q);
    };
  }, [e, t]);
  const X = e ? h ?? n : y ? b ?? n : t === "auto" ? "auto" : t;
  return /* @__PURE__ */ j(
    "div",
    {
      ...f,
      ref: x,
      className: `relative ${u ? "flex" : "inline-flex"} ${o ? "shrink-0" : ""} ${l}`,
      style: {
        ...g,
        width: u ? "100%" : X,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ d(
          "div",
          {
            className: `${u ? "w-full" : t === "auto" ? "w-auto" : "w-full"} origin-left ${e ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
            style: {
              transform: e ? "scaleX(0.98)" : "scaleX(1)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": e,
            inert: e,
            children: r
          }
        ),
        /* @__PURE__ */ d(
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
function $c(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function Ec(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function Tc(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function Dc(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function Nc(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), i = (e.detail || "").toLowerCase(), s = ((t == null ? void 0 : t.label) || "").toLowerCase(), o = e.fields || [], u = [
    r,
    i,
    s,
    e.keywords || "",
    ...o.map((l) => l.value.toLowerCase())
  ].join(`
`);
  if (!n.every((l) => u.includes(l))) return { matched: !1 };
  if (n.every((l) => r.includes(l) || s.includes(l))) return { matched: !0 };
  for (const l of n) {
    const g = o.find((f) => f.value.toLowerCase().includes(l));
    if (g) {
      const f = g.value.trim();
      return { matched: !0, detail: `${g.label}: ${f.length > 48 ? `${f.slice(0, 47)}…` : f}` };
    }
    if (i.includes(l)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function bo(e, t, n) {
  const r = Dc(n), i = r.length > 0, s = new Map(t.map((g) => [g.key, g])), o = [];
  for (const g of e) {
    const { matched: f, detail: m } = Nc(g, g.group ? s.get(g.group) : void 0, r);
    f && o.push({ item: g, detail: m });
  }
  const u = new Set(o.map((g) => g.item.group).filter(Boolean)), l = i ? t.filter((g) => u.has(g.key) || g.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: o, visibleGroups: l, hasQuery: i };
}
function Cc(e) {
  var f;
  const { hits: t, visibleGroups: n, hasQuery: r } = bo(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const s = e.items.filter((m) => m.pinned), o = e.items.filter((m) => !m.pinned), u = t.filter((m) => m.item.pinned), l = t.filter((m) => !m.item.pinned);
  if (!r) {
    for (const m of s) i.push({ kind: "item", hit: { item: m } });
    if (e.browseAll) {
      for (const m of o) i.push({ kind: "item", hit: { item: m } });
      return i;
    }
    if (e.browseGroups !== !1)
      for (const m of n) {
        i.push({ kind: "group", group: m });
        const a = ((f = e.expandedGroups) == null ? void 0 : f.has(m.key)) ?? !1;
        if (e.includeGroupItems)
          for (const h of o)
            h.group === m.key && i.push({ kind: "item", hit: { item: h }, hidden: !a });
        else if (a)
          for (const h of o)
            h.group === m.key && i.push({ kind: "item", hit: { item: h } });
      }
    return i;
  }
  for (const m of u) i.push({ kind: "item", hit: m });
  const g = /* @__PURE__ */ new Set();
  for (const m of n) {
    i.push({ kind: "group", group: m }), g.add(m.key);
    for (const a of l)
      a.item.group === m.key && i.push({ kind: "item", hit: a });
  }
  for (const m of l)
    (!m.item.group || !g.has(m.item.group)) && i.push({ kind: "item", hit: m });
  return i.length === 0 && (i.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((m, a) => {
    i.push({ kind: "action", label: m, actionIndex: a });
  })), i;
}
const Ac = Pt.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: s, style: o, buttonRef: u, onActivate: l, onEscape: g, onTab: f }, m) {
  const a = xr(() => {
  }, !1), h = se((p) => {
    u == null || u(p), typeof m == "function" ? m(p) : m && (m.current = p);
  }, [u, m]);
  return /* @__PURE__ */ d(
    "button",
    {
      ref: h,
      type: "button",
      tabIndex: s,
      "data-search-edit": t,
      "aria-label": n,
      title: n,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Alt+Enter",
      className: "ui-press pointer-events-auto flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
      style: { width: r, height: r, ...o },
      onMouseDown: (p) => {
        p.preventDefault(), p.stopPropagation();
      },
      onPointerDown: (p) => {
        p.stopPropagation(), a.onPointerDown(p);
      },
      onPointerUp: (p) => {
        p.stopPropagation(), a.onPointerUp(p);
      },
      onPointerCancel: (p) => {
        p.stopPropagation(), a.onPointerCancel();
      },
      onClick: (p) => {
        p.preventDefault(), p.stopPropagation(), a.onClick(p), !a.takeGhost() && l();
      },
      onKeyDown: (p) => {
        p.key === "Escape" ? (p.preventDefault(), p.stopPropagation(), g()) : p.key === "Tab" && (p.preventDefault(), p.stopPropagation(), f(p.shiftKey));
      },
      children: /* @__PURE__ */ d(zo, { size: i, "aria-hidden": "true" })
    }
  );
});
function Rc({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: s,
  triggerVariant: o = "primary",
  triggerClassName: u,
  placeholder: l = "Search…",
  query: g,
  onQueryChange: f,
  onSelect: m,
  onSelectGroup: a,
  onClose: h,
  closeOnSelect: p = !0,
  openOnFocus: x = !0,
  expandableGroups: y = !1,
  browseExpanded: S = !1,
  groupExpandMode: b = "multiple",
  browseAll: C = !1,
  selectedId: N,
  autoFocus: X = !0,
  collapsedWidth: L = 128,
  expandedWidth: Q = 288,
  panelWidth: Z,
  panelMinWidth: v,
  keepAllRows: $ = !1,
  maxMenuHeight: k = 420,
  theme: M = "light",
  morph: A = !0,
  emptyTitle: G,
  emptyHint: B,
  renderEmpty: z,
  emptyActions: V,
  leadingActions: Y,
  hideLeadingOnEmpty: te = !1,
  footerActions: O,
  fieldActions: ie,
  multiple: D,
  open: Pe,
  onOpenChange: Ne,
  hideTrigger: de = !1,
  anchorRef: we,
  portalTarget: _e,
  renderTrigger: Ge,
  renderItem: ze,
  editRecord: re,
  onEditPendingChange: xe,
  onEditExitTab: Re,
  highlightOnOpen: oe = !0,
  ref: ht
}) {
  const Ke = g !== void 0, F = Or(), [me, ce] = ae(""), W = Ke ? g : me, ve = se((c) => {
    Ke || ce(c), f == null || f(c);
  }, [Ke, f]), P = Pe !== void 0, [q, le] = ae(!1), J = P ? Pe : q, ee = se((c) => {
    P || le(c), Ne == null || Ne(c);
  }, [P, Ne]), [ye, Ue] = ae(n === "inline"), Oe = We(() => t.map((c) => c.key).join("\0"), [t]), Be = We(() => new Set(Oe ? Oe.split("\0") : []), [Oe]), [Ce, it] = ae(() => S ? Be : /* @__PURE__ */ new Set()), [lt, kt] = ae(!1), [Se, vn] = ae(0), _t = T(0), Kt = T(!1), Rt = T(null), St = T(null), He = se((c, w = "keyboard") => {
    const I = w === "pointer";
    _t.current === c && Kt.current === I || (_t.current = c, Kt.current = I, vn(c));
  }, []), pt = se((c, w) => {
    Sr(w.nativeEvent) && He(c, "pointer");
  }, [He]), ut = T(null), ot = T(null), qt = T(null), Xe = T(null), Ot = T(null), $t = T(0), Mt = yr();
  kr(Mt);
  const R = Qn(), _ = ti(), fe = ei(), Fe = Qs(), tt = uo(), be = Vr(), qe = mt(), Ye = rt ? Math.max(32, ge(32, 44, qe)) : 20, ft = rt ? Math.max(16, ge(16, 20, qe)) : 14, Tt = 8 + (((ie == null ? void 0 : ie.length) || 0) + (W ? 1 : 0)) * (be.box + 2), [Qe, Lt] = ae({ top: 0, left: 0, maxH: 288, ready: !1 }), [Jn, Er] = ae(0), Tr = de && Z == null;
  Yr({
    anchorRef: we ?? ut,
    panelRef: Xe,
    open: J && (!Tr || Jn > 0),
    maxHeight: k,
    anchorRectRef: Ot,
    onPosition: (c) => Lt({ top: c.top, left: c.left, maxH: c.maxH, ready: c.ready })
  }), et(() => {
    const c = (we == null ? void 0 : we.current) ?? ut.current;
    !J || !c || Er(c.getBoundingClientRect().width);
  }, [J, ye, we]);
  const [bn, Rn] = ae(!1);
  ue(() => {
    J && Rn(!0);
  }, [J]);
  const er = Zn({
    visible: J,
    morph: A,
    anchor: () => {
      const c = (we == null ? void 0 : we.current) ?? ut.current;
      if (!c || !c.isConnected) return null;
      const w = c.getBoundingClientRect();
      return { left: w.left, top: w.top, width: w.width, height: w.height };
    },
    ref: Xe,
    cloneOnUnmount: !0,
    onClosed: () => Rn(!1)
  });
  ue(() => {
    var w;
    if (!bn) return;
    const c = (w = Xe.current) == null ? void 0 : w.querySelector("[data-search-scroller]");
    if (c)
      return Ur(c);
  }, [bn]);
  const un = (V || []).map(
    (c) => typeof c.label == "function" ? c.label(W) : c.label
  ), Ae = We(
    () => Cc({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: $ ? "" : W,
      browseGroups: x || S || y,
      browseAll: C,
      expandedGroups: Ce,
      emptyActionLabels: un
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, W, $, x, S, y, C, Ce, un.join("\0")]
  ), Bt = We(
    () => (Y || []).map((c, w) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(W) : c.label,
      actionIndex: w,
      source: "leading"
    })),
    [Y, W]
  ), nn = We(
    () => (O || []).map((c, w) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(W) : c.label,
      actionIndex: w,
      source: "footer"
    })),
    [O, W]
  ), Yt = Ae.some((c) => c.kind === "empty"), gt = Bt.length > 0 && !(te && Yt), st = gt ? Bt.length : 0, yt = We(
    () => [...gt ? Bt : [], ...Ae, ...nn],
    [gt, Bt, Ae, nn]
  ), wt = !!a || y && !W.trim(), vt = We(
    () => yt.map((c, w) => ({ row: c, index: w })).filter((c) => !(c.row.kind === "empty" || c.row.kind === "item" && c.row.hidden || c.row.kind === "group" && !wt)),
    [yt, wt]
  ), dn = (y || S) && !W.trim(), Mn = J && Se >= 0 && vt.some((c) => c.index === Se) ? `${F}-opt-${Se}` : void 0, Ze = !!D, yn = We(
    () => e.filter((c) => c.checkable !== !1).map((c) => c.id),
    [e]
  ), Ln = We(() => W.trim() ? bo(e, t, W).hits.filter((c) => c.item.checkable !== !1).map((c) => c.item.id) : yn, [e, t, W, yn]), rn = We(() => new Set(Ln), [Ln]), Dr = We(() => {
    const c = new Set((D == null ? void 0 : D.disabledIds) ?? []);
    for (const w of e) w.disabled && c.add(w.id);
    return Array.from(c);
  }, [e, D == null ? void 0 : D.disabledIds]), $e = no({
    mode: (D == null ? void 0 : D.mode) ?? "draft",
    selectedIds: (D == null ? void 0 : D.selectedIds) ?? io,
    itemIds: yn,
    visibleIds: Ln,
    max: D == null ? void 0 : D.max,
    disabledIds: Dr,
    indicator: D == null ? void 0 : D.indicator,
    onCommit: D == null ? void 0 : D.onCommit,
    onDraftChange: D == null ? void 0 : D.onDraftChange,
    onToggle: D == null ? void 0 : D.onToggle
  }), In = T($e.reset);
  In.current = $e.reset;
  const Pn = typeof (D == null ? void 0 : D.commitLabel) == "function" ? D.commitLabel($e.count) : (D == null ? void 0 : D.commitLabel) ?? `Select ${$e.count}`, [bt, tr] = ae(null), xt = T(null), Kn = T(!0), zt = T(xe);
  zt.current = xe, ue(() => (Kn.current = !0, () => {
    var c;
    Kn.current = !1, xt.current && (xt.current = null, (c = zt.current) == null || c.call(zt, !1));
  }), []);
  const zn = T(/* @__PURE__ */ new Map()), nr = T(null), [Hn, Dt] = ae({}), [Vt, Fn] = ae(null), wn = We(
    () => new Set((D == null ? void 0 : D.disabledIds) ?? []),
    [D == null ? void 0 : D.disabledIds]
  ), Ut = se((c) => !!c.disabled || Ze && wn.has(c.id), [Ze, wn]), Nt = se((c) => {
    if (!c || c.kind !== "item" || c.hidden) return null;
    const w = c.hit.item;
    if (!$c(w) || Ut(w)) return null;
    const I = Ec(w, re);
    return I ? { item: w, action: I } : null;
  }, [re, Ut]), on = We(() => {
    if (!re || bt) return [];
    const c = [];
    return Ae.forEach((w, I) => {
      const H = Nt(w);
      H && c.push({ item: H.item, rowIndex: st + I, action: H.action });
    }), c;
  }, [re, bt, Ae, st, Nt]), _n = We(
    () => rt ? on : on.filter((c) => c.rowIndex === Se),
    [on, Se]
  ), sn = se(() => {
    const c = Xe.current;
    if (!c) return;
    const w = c.getBoundingClientRect(), I = c.querySelector("[data-search-scroller]"), H = (I == null ? void 0 : I.getBoundingClientRect()) ?? w;
    let U = H.top;
    for (const Le of c.querySelectorAll("[data-sticky-header]"))
      for (const je of Array.from(Le.children)) {
        const at = je.getBoundingClientRect();
        at.height > 0 && at.top <= H.top + 1 && at.bottom > U && at.bottom < H.bottom && (U = Math.min(at.bottom, H.bottom));
      }
    const he = {
      top: Math.round(Math.max(0, U - w.top)),
      right: Math.round(Math.max(0, w.right - H.right)),
      bottom: Math.round(Math.max(0, w.bottom - H.bottom)),
      left: Math.round(Math.max(0, H.left - w.left))
    };
    Fn((Le) => JSON.stringify(Le) === JSON.stringify(he) ? Le : he);
    const Me = new Set(_n.map((Le) => Le.item.id)), De = {};
    for (const Le of on) {
      if (!Me.has(Le.item.id)) continue;
      const je = c.querySelector(`[data-search-row="${Le.rowIndex}"]`);
      if (!je) continue;
      const at = je.querySelector("[data-search-edit-slot]"), dt = je.getBoundingClientRect(), Zt = at ? at.getBoundingClientRect() : null, Ht = Zt ?? {
        top: dt.top + (dt.height - Ye) / 2,
        bottom: dt.top + (dt.height + Ye) / 2,
        left: dt.right - Ye - 4,
        width: Ye,
        height: Ye
      };
      Ht.bottom <= U || Ht.top >= H.bottom || (De[Le.item.id] = {
        top: Math.round(Ht.top - w.top),
        left: Math.round(Ht.left - w.left),
        width: Math.round(Zt ? Ht.width : Ye),
        height: Math.round(Zt ? Ht.height : Ye)
      });
    }
    Dt((Le) => JSON.stringify(Le) === JSON.stringify(De) ? Le : De);
  }, [on, _n, Ye]);
  et(() => {
    !J || bt || !re || sn();
  }, [J, bt, re, sn, Ae, Ce, Se, W, Qe.ready, Qe.left, Qe.top, e, $e.count]), ue(() => {
    var U, he;
    if (!J || bt || !re) return;
    const c = (U = Xe.current) == null ? void 0 : U.querySelector("[data-search-scroller]");
    if (!c) return;
    let w = 0;
    const I = () => {
      w || (w = requestAnimationFrame(() => {
        w = 0, sn();
      }));
    };
    c.addEventListener("scroll", I, { passive: !0 }), window.addEventListener("resize", I);
    let H = null;
    if (typeof ResizeObserver < "u") {
      H = new ResizeObserver(I), H.observe(c);
      for (const Me of ((he = Xe.current) == null ? void 0 : he.querySelectorAll("[data-search-group-items]")) ?? [])
        H.observe(Me);
    }
    return () => {
      c.removeEventListener("scroll", I), window.removeEventListener("resize", I), H == null || H.disconnect(), w && cancelAnimationFrame(w);
    };
  }, [J, bt, re, sn, Ce]);
  const fn = se(() => {
    const c = (we == null ? void 0 : we.current) ?? ut.current;
    if (!c) return null;
    const w = [];
    ot.current && w.push(ot.current), w.push(...Array.from(c.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const I of w) {
      if (!I.isConnected || I.getAttribute("tabindex") === "-1" || I.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const H = I.ownerDocument.defaultView;
      if (H) {
        const U = H.getComputedStyle(I);
        if (U.display === "none" || U.visibility === "hidden") continue;
      }
      return I;
    }
    return null;
  }, [we]), Xt = se(() => {
    var c;
    (c = fn()) == null || c.focus({ preventScroll: !0 });
  }, [fn]), E = se((c) => {
    var Me;
    if (xt.current) return;
    const w = Ae.find((De) => De.kind === "item" && !De.hidden && De.hit.item.id === c), I = Nt(w);
    if (!I) return;
    const { item: H, action: U } = I;
    xt.current = c, tr(c), (Me = zt.current) == null || Me.call(zt, !0);
    let he;
    try {
      he = Promise.resolve(U.open());
    } catch {
      he = Promise.resolve("unavailable");
    }
    he.catch(() => "unavailable").then(() => {
      var dt, Zt, Ht;
      if (!Kn.current) return;
      xt.current = null, tr(null), (dt = zt.current) == null || dt.call(zt, !1);
      const De = ((Zt = (we == null ? void 0 : we.current) ?? ut.current) == null ? void 0 : Zt.ownerDocument) ?? document, Le = De.activeElement, je = Le instanceof Element ? Le : null;
      (!je || je === De.body || je === De.documentElement || !!((Ht = je.closest) != null && Ht.call(je, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Xt();
    });
  }, [Ae, Nt, Xt, we]), K = se((c) => {
    const w = zn.current.get(c);
    return !w || !w.isConnected ? !1 : (w.focus({ preventScroll: !0 }), !0);
  }, []), ne = se(() => {
    Xt();
  }, [Xt]), ke = se((c) => {
    if (Re) {
      Re(c);
      return;
    }
    const w = fn();
    if (w) {
      const I = Wn(w), H = c ? I.prev[0] : I.next[0];
      H ? H.focus() : w.blur();
    }
  }, [Re, fn]), pe = se((c = !0) => {
    var w;
    xt.current || (ee(!1), n === "expandable" && ((w = ot.current) == null || w.blur(), Ue(!1), c && requestAnimationFrame(() => {
      go(ut.current) && vo(ut.current, qt.current);
    })), P || ve(""), He(0), it(S ? Be : /* @__PURE__ */ new Set()), h == null || h());
  }, [n, h, ve, S, Be, P, ee]);
  ue(() => {
    if (W.trim() || !S) {
      it((c) => c.size ? /* @__PURE__ */ new Set() : c);
      return;
    }
    it((c) => c.size === Be.size && [...Be].every((w) => c.has(w)) ? c : Be);
  }, [W, S, Be]);
  const Ee = T(!1), Ve = T(!1);
  et(() => {
    if (!J) {
      Ee.current = !1, Ve.current = !1, kt(!1), S || it((U) => U.size ? /* @__PURE__ */ new Set() : U);
      return;
    }
    if (Ee.current || !y || W.trim()) return;
    const c = N ? [N] : [...(D == null ? void 0 : D.selectedIds) ?? []], w = new Set(c), I = w.size ? t.filter((U) => e.some((he) => he.group === U.key && w.has(he.id))).map((U) => U.key) : [];
    if (I.length === 0) {
      Ee.current = !0;
      return;
    }
    const H = b === "single" ? I.slice(0, 1) : I;
    if (!H.every((U) => Ce.has(U))) {
      Ve.current = !0, kt(!0), it(new Set(H));
      return;
    }
    if (oe && N) {
      const U = yt.findIndex((he) => he.kind === "item" && he.hit.item.id === N);
      U >= 0 && He(U);
    }
    Ee.current = !0;
  }, [J, y, W, t, e, N, D == null ? void 0 : D.selectedIds, b, Ce, yt, oe, He, S]);
  const Te = se((c) => {
    it((w) => {
      const I = new Set(w);
      return I.has(c) ? I.delete(c) : (b === "single" && I.clear(), I.add(c)), I;
    });
  }, [b]), ct = se(() => {
    var w;
    if (J) {
      (w = ot.current) == null || w.focus();
      return;
    }
    if (In.current(), n === "expandable" && !ye) {
      const I = ut.current;
      if (I) {
        const H = I.style.transition, U = I.style.width;
        I.style.transition = "none", I.style.width = `${Q}px`;
        const he = I.getBoundingClientRect();
        Ot.current = { left: he.left, top: he.top, width: he.width, height: he.height }, I.style.width = U, I.offsetWidth, I.style.transition = H, window.clearTimeout($t.current), $t.current = window.setTimeout(() => {
          Ot.current = null;
        }, Gt + 80);
      }
    }
    Ue(!0), ee(!0);
    const c = N ? Ae.findIndex((I) => I.kind === "item" && I.hit.item.id === N) : -1;
    He(c >= 0 ? st + c : oe ? st : -1);
  }, [J, n, ye, Q, st, Ae, N, oe]);
  ue(() => () => {
    window.clearTimeout($t.current), Ot.current = null;
  }, []), ue(() => {
    J || (Rt.current = null), St.current = null;
  }, [J, W]), et(() => {
    var c;
    n !== "expandable" || !ye || !J || !X || (c = ot.current) == null || c.focus({ preventScroll: !0 });
  }, [n, ye, J, X]);
  const Ct = T(pe);
  Ct.current = pe;
  const It = J && !de && (n === "inline" || ye);
  ue(() => {
    var H;
    if (!It) return;
    const c = ((H = ut.current) == null ? void 0 : H.ownerDocument) ?? document, w = c.defaultView;
    if (!w) return;
    const I = (U) => {
      if (U.key !== "Escape" || U.defaultPrevented || xt.current) return;
      const he = U.target, Me = c.activeElement, De = (je) => {
        var at, dt;
        return !!je && (je instanceof Element || je.nodeType === 1) && (((at = je.closest) == null ? void 0 : at.call(je, "[data-search-edit]")) || ((dt = nr.current) == null ? void 0 : dt.contains(je)));
      };
      if (De(Me) || De(he)) return;
      const Le = (je) => {
        var at, dt;
        return !!je && (((at = ut.current) == null ? void 0 : at.contains(je)) || ((dt = Xe.current) == null ? void 0 : dt.contains(je)));
      };
      !Le(Me) && !Le(he) || (U.preventDefault(), U.stopImmediatePropagation(), Ct.current());
    };
    return w.addEventListener("keydown", I, !0), () => w.removeEventListener("keydown", I, !0);
  }, [It]), ue(() => {
    var I;
    if (!J) return;
    const c = ((I = ut.current) == null ? void 0 : I.ownerDocument) ?? Mt;
    if (!c) return;
    const w = (H) => {
      var he, Me, De, Le;
      if (xt.current) return;
      const U = ((he = H.composedPath) == null ? void 0 : he.call(H)[0]) ?? H.target;
      !U || typeof U.nodeType != "number" || (Me = ut.current) != null && Me.contains(U) || (De = Xe.current) != null && De.contains(U) || (Le = we == null ? void 0 : we.current) != null && Le.contains(U) || pe(!1);
    };
    return c.addEventListener("pointerdown", w, !0), () => c.removeEventListener("pointerdown", w, !0);
  }, [J, pe, Mt, we]);
  const jt = se((c) => {
    var w;
    if (!xt.current && !(c.kind === "item" && Ut(c.hit.item))) {
      if (c.kind === "item" ? Rt.current = c.hit.item.id : (c.kind === "group" || c.kind === "action") && (Rt.current = null), c.kind === "group") {
        if (Ze) {
          const I = (w = D == null ? void 0 : D.groupToken) == null ? void 0 : w.call(D, c.group.key);
          if (I) {
            $e.canToggle(I) && $e.toggle(I);
            return;
          }
          const H = e.filter((U) => U.group === c.group.key && U.checkable !== !1 && rn.has(U.id) && !$e.isDisabled(U.id)).map((U) => U.id);
          H.length && $e.toggleGroup(H);
          return;
        }
        a ? (a(c.group), p && pe()) : wt && Te(c.group.key);
        return;
      }
      if (c.kind === "item") {
        if (Ze) {
          if ($e.canToggle(c.hit.item.id)) {
            const I = vt.findIndex((U) => U.row === c), H = (U) => {
              const he = vt[U];
              return (he == null ? void 0 : he.row.kind) === "item" ? he.row.hit.item.id : null;
            };
            St.current = I < 0 ? null : { up: H(I - 1), down: H(I + 1) }, $e.toggle(c.hit.item.id), He(-1, "keyboard");
          }
          return;
        }
        m(c.hit.item), p && pe();
        return;
      }
      if (c.kind === "action") {
        const I = c.source === "leading" ? Y : c.source === "footer" ? O : V, H = I == null ? void 0 : I[c.actionIndex];
        H && H.onClick(W), p && pe();
      }
    }
  }, [pe, p, V, O, wt, Ut, e, Y, D, Ze, vt, m, a, W, $e, He, Te, rn]), Qt = (c) => {
    if (vt.length === 0) return;
    const w = St.current, I = c === 1 ? w == null ? void 0 : w.down : w == null ? void 0 : w.up;
    if (I != null) {
      const Me = vt.find(
        (De) => De.row.kind === "item" && De.row.hit.item.id === I
      );
      if (Me) {
        St.current = null, He(Me.index);
        return;
      }
    }
    let H = Se;
    if (H < 0 && Rt.current) {
      const Me = vt.find(
        (De) => De.row.kind === "item" && De.row.hit.item.id === Rt.current
      );
      Me && (H = Me.index);
    }
    const U = vt.findIndex((Me) => Me.index === H), he = U < 0 ? 0 : (U + c + vt.length) % vt.length;
    He(vt[he].index);
  };
  Ro(ht, () => ({
    moveHighlight: Qt,
    activateHighlighted: () => {
      if (Kt.current) return !1;
      const c = Se >= 0 ? yt[Se] : void 0;
      return c ? (jt(c), He(-1, "keyboard"), !0) : !1;
    },
    close: pe,
    selectAll: () => {
      Ze && $e.setAll(!0);
    },
    setSelection: (c) => {
      $e.reset(c);
    },
    editHighlighted: () => {
      if (xt.current) return !1;
      const c = Nt(Se >= 0 ? yt[Se] : void 0);
      return c ? (E(c.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const c = Nt(Se >= 0 ? yt[Se] : void 0);
      return c ? K(c.item.id) : !1;
    },
    isEditing: () => !!xt.current
  }), [yt, Se, jt, pe, Nt, E, K]);
  const rr = (c) => {
    if (!xt.current) {
      if (re && c.key === "F2" && J) {
        if (Wt(c)) return;
        c.preventDefault(), c.stopPropagation();
        const w = Nt(Se >= 0 ? yt[Se] : void 0);
        w && K(w.item.id);
        return;
      }
      if (re && c.key === "Enter" && c.altKey && J) {
        if (Wt(c)) return;
        c.preventDefault(), c.stopPropagation();
        const w = Nt(Se >= 0 ? yt[Se] : void 0);
        w && E(w.item.id);
        return;
      }
      if (Ze && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
        c.preventDefault(), c.stopPropagation(), $e.setAll(!0);
        return;
      }
      if (c.key === "ArrowDown")
        c.preventDefault(), J ? Qt(1) : ct();
      else if (c.key === "ArrowUp")
        c.preventDefault(), Qt(-1);
      else if ((c.key === "ArrowRight" || c.key === "ArrowLeft") && y && J && !W.trim()) {
        const w = yt[Se];
        if ((w == null ? void 0 : w.kind) === "group") {
          const I = Ce.has(w.group.key);
          (c.key === "ArrowRight" || I) && (c.preventDefault(), Te(w.group.key));
        } else if ((w == null ? void 0 : w.kind) === "item" && c.key === "ArrowLeft" && w.hit.item.group) {
          c.preventDefault();
          const I = w.hit.item.group;
          Ce.has(I) && Te(I);
          const H = yt.findIndex((U) => U.kind === "group" && U.group.key === I);
          H >= 0 && He(H);
        }
      } else if (c.key === "Enter") {
        if (c.preventDefault(), Wt(c)) return;
        const w = yt[Se] ?? yt[0];
        w && jt(w);
      } else c.key === "Escape" && (c.preventDefault(), pe());
    }
  }, li = (c) => {
    xt.current || n === "expandable" && !ye || (ve(c), J || ee(!0));
  };
  ue(() => {
    if ($) {
      const w = W.trim().toLowerCase();
      if (!w) {
        const H = N ? Ae.findIndex((U) => U.kind === "item" && U.hit.item.id === N) : -1;
        He(H >= 0 ? st + H : -1);
        return;
      }
      const I = Ae.findIndex((H) => H.kind === "item" && H.hit.item.label.toLowerCase().includes(w));
      He(I >= 0 ? st + I : -1);
      return;
    }
    if (P) {
      const w = W.trim().toLowerCase();
      if (!!w && e.some((U) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (U.tone !== "create" || !Ze) && (U.id.toLowerCase() === w || U.label.toLowerCase() === w)
      ))) {
        He(-1);
        return;
      }
      const H = Ae.findIndex((U) => U.kind === "item" && U.hit.item.tone !== "create");
      if (H >= 0) {
        He(st + H);
        return;
      }
    }
    const c = Ae.findIndex((w) => w.kind === "item");
    He(c >= 0 ? st + c : st);
  }, [W]), ue(() => {
    if (!J || W.trim()) return;
    const c = N ? Ae.findIndex((w) => w.kind === "item" && w.hit.item.id === N) : -1;
    He(c >= 0 ? st + c : oe ? st : -1);
  }, [J]), et(() => {
    J && In.current();
  }, [J]);
  const ui = (c) => /* @__PURE__ */ j("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ie == null ? void 0 : ie.map((w) => /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        "aria-label": w.label,
        title: w.label,
        tabIndex: ye ? 0 : -1,
        onMouseDown: (I) => I.preventDefault(),
        onClick: () => {
          w.onClick(W, { close: pe }), w.keepOpen || pe();
        },
        style: { width: be.box, height: be.box },
        className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
        "data-search-field-action": w.key,
        children: /* @__PURE__ */ d(
          "span",
          {
            style: { width: be.icon, height: be.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: w.icon
          }
        )
      },
      w.key
    )),
    W && /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: ye ? 0 : -1,
        onMouseDown: (w) => w.preventDefault(),
        onClick: c,
        style: { width: be.box, height: be.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ d(Un, { size: be.icon })
      }
    )
  ] }), di = i === void 0 ? /* @__PURE__ */ d(ur, { className: "w-3.5 h-3.5" }) : i, fi = s === void 0 ? di : s, ir = fi ? /* @__PURE__ */ d(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: be.icon, height: be.icon },
      children: fi
    }
  ) : null, So = /* @__PURE__ */ j("div", { className: "relative w-full", children: [
    ir,
    /* @__PURE__ */ d(
      "input",
      {
        ref: ot,
        value: W,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": J && !bt,
        "aria-controls": `${F}-listbox`,
        "aria-activedescendant": bt ? void 0 : Mn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": re ? "Alt+Enter F2" : void 0,
        onChange: (c) => li(c.target.value),
        onFocus: () => {
          x && ct();
        },
        onClick: () => {
          x && ct();
        },
        onKeyDown: rr,
        placeholder: l,
        style: { paddingRight: Tt },
        className: `${mr("sm")} w-full ${ir ? "pl-8" : ""}`
      }
    ),
    ui(() => {
      ve(""), J || ct();
    })
  ] }), $o = /* @__PURE__ */ j("div", { className: "absolute inset-0", children: [
    ir,
    /* @__PURE__ */ d(
      "input",
      {
        ref: ot,
        value: W,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": J && !bt,
        "aria-controls": `${F}-listbox`,
        "aria-activedescendant": bt ? void 0 : Mn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": re ? "Alt+Enter F2" : void 0,
        onChange: (c) => li(c.target.value),
        onFocus: () => {
          x && ye && ct();
        },
        onClick: () => {
          x && ye && ct();
        },
        onKeyDown: rr,
        placeholder: l,
        tabIndex: ye ? 0 : -1,
        style: { paddingRight: Tt },
        className: `${mr("sm")} h-full w-full ${ir ? "pl-8" : ""}`
      }
    ),
    ui(() => {
      ve(""), !J && ye && ct();
    })
  ] });
  ue(() => {
    if (!J || Kt.current) return;
    const c = Xe.current;
    ln(
      c == null ? void 0 : c.querySelector(`[data-search-row="${Se}"]`),
      "nearest",
      (c == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null
    );
  }, [J, Se]);
  const Nr = T(Ae);
  Nr.current = Ae;
  const hi = T(N);
  hi.current = N;
  const pi = T(D == null ? void 0 : D.selectedIds);
  pi.current = D == null ? void 0 : D.selectedIds, et(() => {
    if (!J || !Ve.current || !lt) return;
    const c = Xe.current;
    if (!c) return;
    const w = N ? [N] : [...(D == null ? void 0 : D.selectedIds) ?? []];
    if (!w.length) {
      Ve.current = !1;
      return;
    }
    const I = new Set(w), H = Ae.findIndex((he) => he.kind === "item" && I.has(he.hit.item.id));
    if (H < 0) {
      Ve.current = !1;
      return;
    }
    const U = c.querySelector(`[data-search-row="${st + H}"]`);
    U && (ln(U, "center", c.querySelector("[data-search-scroller]") ?? null), Ve.current = !1);
  }, [J, Ce, Ae, N, D == null ? void 0 : D.selectedIds, lt, st]), et(() => {
    lt && kt(!1);
  }, [lt]);
  const mi = eo({
    open: J,
    block: "center",
    ready: Qe.ready,
    scroller: () => {
      var c;
      return ((c = Xe.current) == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var I;
      let c = -1;
      const w = hi.current;
      if (w)
        c = Nr.current.findIndex((H) => H.kind === "item" && H.hit.item.id === w);
      else {
        const H = pi.current;
        if (H && H.length) {
          const U = new Set(H);
          c = Nr.current.findIndex((he) => he.kind === "item" && U.has(he.hit.item.id));
        }
      }
      return c < 0 ? null : ((I = Xe.current) == null ? void 0 : I.querySelector(`[data-search-row="${c}"]`)) ?? null;
    }
  }), Cr = (c, w, I = !1) => {
    const H = Se === w, U = !Ze && N !== void 0 && c.hit.item.id === N, he = Ze ? $e.isSelected(c.hit.item.id) : U, Me = Ut(c.hit.item), De = Ze && !$e.canToggle(c.hit.item.id), Le = c.hit.item.tone === "create" ? M === "light" ? { background: H ? "#d1fae5" : "#ecfdf5", color: H ? "#065f46" : "#047857" } : { background: H ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: H ? "#d1fae5" : "#6ee7b7" } : void 0, at = !!re && c.hit.item.tone !== "create" && c.hit.item.checkable !== !1 && !Me ? /* @__PURE__ */ d(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Ye, height: Ye }
      }
    ) : void 0;
    return /* @__PURE__ */ j(
      "button",
      {
        type: "button",
        role: "option",
        id: `${F}-opt-${w}`,
        "aria-selected": he,
        "aria-disabled": Me || De ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": c.hit.item.id,
        "data-search-row": w,
        "data-search-create": c.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (dt) => dt.preventDefault(),
        onPointerMove: (dt) => pt(w, dt),
        onClick: () => jt(c),
        style: { ...fe, ...I ? Fe : null, ...c.hit.item.rowStyle, ...Le },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${_.itemDefault} ${c.hit.item.rowClassName ?? ""} ${U ? "ui-item-selected" : ""} ${H ? "ui-item-highlighted" : ""} ${Me ? "opacity-30 pointer-events-none" : De ? "opacity-50" : ""}`,
        children: [
          Ze && c.hit.item.checkable !== !1 && /* @__PURE__ */ d(pr, { checked: he, disabled: Me || De, indicator: D == null ? void 0 : D.indicator }),
          ze ? /* @__PURE__ */ j(nt, { children: [
            /* @__PURE__ */ d("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: ze(c.hit.item, { checked: he, disabled: Me }) }),
            at
          ] }) : /* @__PURE__ */ j(nt, { children: [
            c.hit.item.icon && /* @__PURE__ */ d("span", { className: `${_.icon} shrink-0`, children: c.hit.item.icon }),
            /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: c.hit.item.label }),
            at,
            (c.hit.detail || c.hit.item.detail) && /* @__PURE__ */ d("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: c.hit.detail || c.hit.item.detail }),
            U && /* @__PURE__ */ d(gr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${c.hit.item.id}`
    );
  }, Eo = (c, w) => {
    var gi;
    const I = Ce.has(c.group.key), H = y && !W.trim(), U = wt, he = U && Se === w, Me = Ze ? e.filter((Je) => Je.group === c.group.key && rn.has(Je.id) && Je.checkable !== !1) : [], De = Me.filter((Je) => !$e.isDisabled(Je.id)).map((Je) => Je.id), Le = Ze ? (gi = D == null ? void 0 : D.groupToken) == null ? void 0 : gi.call(D, c.group.key) : void 0, je = !!Le && $e.isSelected(Le), at = je ? "all" : De.length > 0 ? $e.groupState(De) : "none", dt = je ? Me.length : Me.reduce((Je, No) => Je + ($e.isSelected(No.id) ? 1 : 0), 0), Zt = Ze && /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${c.group.label}`,
        onMouseDown: (Je) => Je.preventDefault(),
        onClick: (Je) => {
          Je.stopPropagation(), Le ? $e.toggle(Le) : De.length && $e.toggleGroup(De);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Le || De.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ d(
          pr,
          {
            checked: at === "all",
            indeterminate: at === "some",
            disabled: !Le && De.length === 0,
            indicator: D == null ? void 0 : D.indicator
          }
        )
      }
    ), Ht = Ze ? /* @__PURE__ */ j("span", { className: `shrink-0 tabular-nums text-[10px] ${U ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      dt,
      "/",
      Me.length
    ] }) : c.group.count !== void 0 && /* @__PURE__ */ d("span", { className: `shrink-0 tabular-nums ${U ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: c.group.count });
    return U ? /* @__PURE__ */ d("div", { "data-sticky-header": !0, children: /* @__PURE__ */ j(
      "div",
      {
        role: "option",
        id: `${F}-opt-${w}`,
        "aria-selected": !1,
        "aria-expanded": H ? I : void 0,
        "data-search-group": c.group.key,
        "data-search-row": w,
        onMouseDown: (Je) => Je.preventDefault(),
        onPointerMove: (Je) => pt(w, Je),
        onClick: () => {
          H && Te(c.group.key);
        },
        style: fe,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${_.itemDefault} ${he ? "ui-item-highlighted" : ""}`,
        children: [
          Zt,
          /* @__PURE__ */ j(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Je) => Je.preventDefault(),
              onClick: (Je) => {
                Je.stopPropagation(), jt(c);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                c.group.icon && /* @__PURE__ */ d("span", { className: `${_.icon} shrink-0`, children: c.group.icon }),
                /* @__PURE__ */ d("span", { className: "truncate", children: c.group.label })
              ]
            }
          ),
          /* @__PURE__ */ d("span", { className: "min-w-0 flex-1" }),
          Ht,
          H && /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${I ? "Collapse" : "Expand"} ${c.group.label}`,
              "aria-expanded": I,
              onMouseDown: (Je) => Je.preventDefault(),
              onClick: (Je) => {
                Je.stopPropagation(), Te(c.group.key);
              },
              style: { width: be.box, height: be.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ d(
                Bn,
                {
                  size: be.icon,
                  className: `transition-transform duration-200 ${I ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${c.group.key}`) : /* @__PURE__ */ d("div", { "data-sticky-header": !0, children: /* @__PURE__ */ j(
      "div",
      {
        role: "presentation",
        "data-search-group": c.group.key,
        "data-search-row": w,
        style: tt,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Zt,
          c.group.icon && /* @__PURE__ */ d("span", { className: `${_.icon} shrink-0`, children: c.group.icon }),
          /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: c.group.label }),
          Ht
        ]
      }
    ) }, `group:${c.group.key}`);
  }, Ar = (c, w) => {
    var U;
    const I = Se === w, H = c.source === "leading" ? Y : c.source === "footer" ? O : V;
    return /* @__PURE__ */ j(
      "button",
      {
        type: "button",
        role: "option",
        id: `${F}-opt-${w}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": c.source || "empty",
        "data-search-row": w,
        onMouseDown: (he) => he.preventDefault(),
        onPointerMove: (he) => pt(w, he),
        onClick: () => jt(c),
        style: fe,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${_.itemDefault} ${I ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ d("span", { className: `${_.icon} shrink-0`, children: ((U = H == null ? void 0 : H[c.actionIndex]) == null ? void 0 : U.icon) || /* @__PURE__ */ d(vr, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: c.label })
        ]
      },
      `${c.source || "empty"}:${c.actionIndex}`
    );
  }, To = () => /* @__PURE__ */ d("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: z ? z({ query: W, close: pe }) : /* @__PURE__ */ j(nt, { children: [
    /* @__PURE__ */ d("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ d(ur, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ d("div", { className: "text-xs font-medium text-zinc-500", children: G || `No matches for “${W.trim()}”` }),
    /* @__PURE__ */ d("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: B || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), or = [];
  for (let c = 0; c < Ae.length; c++) {
    const w = Ae[c];
    if (w.kind === "group") {
      const I = [];
      let H = c + 1;
      for (; H < Ae.length && Ae[H].kind === "item" && Ae[H].hit.item.group === w.group.key; )
        I.push({ row: Ae[H], index: H }), H++;
      or.push({ group: w, index: c, items: I }), c = H - 1;
    } else w.kind === "item" ? or.push({ row: w, index: c }) : or.push({ row: w, index: c });
  }
  const Do = re && !bt && on.length > 0, Rr = J || bn ? Br(
    /* @__PURE__ */ j(
      "div",
      {
        ref: er,
        id: `${F}-panel`,
        "data-search-panel": !0,
        "data-theme": M,
        "data-search-editing": bt ? "" : void 0,
        "aria-hidden": bt ? !0 : void 0,
        inert: bt ? !0 : void 0,
        onPointerEnter: mi.engage,
        onPointerDown: (c) => {
          c.stopPropagation(), mi.engage();
        },
        onMouseDown: (c) => c.stopPropagation(),
        onClick: (c) => c.stopPropagation(),
        onTransitionEnd: (c) => {
          c.target instanceof Element && c.target.matches("[data-search-group-items]") && sn();
        },
        onPointerLeave: () => {
          Kt.current && He(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: Qe.left,
          top: Qe.top,
          width: Z ?? (n === "expandable" ? Q : Jn || void 0),
          minWidth: v,
          maxHeight: Qe.maxH,
          visibility: Qe.ready && !bt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ j(
            "div",
            {
              id: `${F}-listbox`,
              role: "listbox",
              "aria-label": l,
              "aria-multiselectable": Ze ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                gt && /* @__PURE__ */ j("div", { className: "shrink-0 pb-1", children: [
                  Bt.map((c, w) => Ar(c, w)),
                  Ae.length > 0 && /* @__PURE__ */ d("div", { className: _.separator })
                ] }),
                /* @__PURE__ */ j("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ae.length === 0 && /* @__PURE__ */ d("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: z ? z({ query: W, close: pe }) : /* @__PURE__ */ d(nt, { children: "Type to search…" }) }),
                  or.map((c) => {
                    if (c.group) {
                      const H = Ce.has(c.group.group.key), U = c.items || [];
                      return /* @__PURE__ */ j(Pt.Fragment, { children: [
                        Eo(c.group, st + c.index),
                        dn && /* @__PURE__ */ d(
                          "div",
                          {
                            "data-search-group-items": c.group.group.key,
                            "aria-hidden": !H,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: H ? "1fr" : "0fr",
                              opacity: H ? 1 : 0,
                              transition: lt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ d("div", { className: "overflow-hidden flex flex-col", children: U.map((he) => Cr(he.row, st + he.index, !0)) })
                          }
                        ),
                        !dn && U.map((he) => Cr(he.row, st + he.index, !0))
                      ] }, `group:${c.group.group.key}`);
                    }
                    const w = c.row, I = st + c.index;
                    return w.kind === "empty" ? To() : w.kind === "action" ? Ar(w, I) : w.kind === "item" ? Cr(w, I) : null;
                  })
                ] }),
                nn.length > 0 && /* @__PURE__ */ j("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ d("div", { className: _.separator }),
                  nn.map((c, w) => Ar(c, st + Ae.length + w))
                ] }),
                Ze && (D == null ? void 0 : D.footer) !== !1 && /* @__PURE__ */ d(
                  so,
                  {
                    count: $e.count,
                    max: D == null ? void 0 : D.max,
                    hiddenCount: (D == null ? void 0 : D.hiddenNote) === !1 ? 0 : $e.hiddenCount,
                    clear: (D == null ? void 0 : D.clear) !== !1,
                    theme: M,
                    onClear: $e.clear,
                    hero: (D == null ? void 0 : D.mode) === "live" ? void 0 : {
                      label: Pn,
                      onClick: () => {
                        $e.commit(), pe();
                      },
                      disabled: $e.count === 0
                    }
                  }
                )
              ]
            }
          ),
          Do && /* @__PURE__ */ d(
            "div",
            {
              ref: nr,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Vt ? { clipPath: `inset(${Vt.top}px ${Vt.right}px ${Vt.bottom}px ${Vt.left}px)` } : void 0,
              children: _n.map(({ item: c, action: w }) => {
                const I = Hn[c.id];
                return I ? /* @__PURE__ */ d(
                  Ac,
                  {
                    itemId: c.id,
                    label: w.label,
                    box: Ye,
                    iconSize: ft,
                    tabIndex: rt ? 0 : -1,
                    buttonRef: (H) => {
                      H ? zn.current.set(c.id, H) : zn.current.delete(c.id);
                    },
                    style: { position: "absolute", top: I.top, left: I.left, width: Math.max(I.width, Ye), height: Math.max(I.height, Ye) },
                    onActivate: () => E(c.id),
                    onEscape: ne,
                    onTab: ke
                  },
                  c.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    _e ?? R ?? (Mt == null ? void 0 : Mt.body) ?? document.body
  ) : null;
  return de ? /* @__PURE__ */ j(nt, { children: [
    /* @__PURE__ */ d("div", { ref: ut, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Rr
  ] }) : n === "inline" ? /* @__PURE__ */ j("div", { ref: ut, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    So,
    Rr
  ] }) : /* @__PURE__ */ d(
    ai,
    {
      expanded: ye,
      collapsedWidth: L,
      expandedWidth: Q,
      rootRef: ut,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Ge ? Ge({ open: J, expanded: ye, toggle: ct }) : /* @__PURE__ */ d(
        Gn,
        {
          ref: qt,
          type: "button",
          variant: o,
          size: "minimal",
          theme: M === "dark" ? "dark" : "light",
          icon: di,
          onClick: ct,
          className: `w-full justify-start ${ye ? "pointer-events-none" : ""} ${u ?? ""}`,
          tabIndex: ye ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ d("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ j(nt, { children: [
        $o,
        Rr
      ] })
    }
  );
}
function an(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function yo(e, t, n = "id") {
  const r = t.find((i) => an(i, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function Mc(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function Fr(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function pn(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const i = t.find((u) => an(u, n) === r);
  if (i) return an(i, n);
  const s = r.toLowerCase(), o = t.find((u) => u.label.toLowerCase() === s);
  return o ? an(o, n) : r;
}
function Ci(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const s of Mc(e)) {
    const o = pn(s, t, n);
    !o || r.has(o) || (r.add(o), i.push(o));
  }
  return i;
}
function Lc(e, t, n, r, i) {
  if (i) return Ci(e, t, n);
  const s = new Set(t.map((u) => an(u, n))), o = Ci(e, t, n).filter((u) => s.has(u));
  return o.length === 0 && e.trim() !== "" ? [...r] : o;
}
function Ic(e, t, n = "id") {
  const r = e.split(",").map((u) => u.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), s = /* @__PURE__ */ new Set(), o = [];
  for (const u of i) {
    const l = pn(u, t, n);
    !l || s.has(l) || (s.add(l), o.push(l));
  }
  return o;
}
function Pc(e, t, n, r) {
  const i = t.split(",").map((a) => a.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Fr(e), usable: !1 };
  const o = e.split(",").map((a) => a.trim()), u = e.trimEnd().endsWith(",");
  let l = -1;
  for (let a = 0; a < o.length; a += 1)
    o[a] && (l = a);
  const g = [], f = /* @__PURE__ */ new Set();
  let m = "";
  for (let a = 0; a < o.length; a += 1) {
    const h = o[a];
    if (!h) continue;
    const p = a === l && !u, x = a < i.length && i[a] === h && a < n.length;
    if (p && !x) {
      m = h;
      continue;
    }
    const y = x ? n[a] : r(h);
    y && !f.has(y) && (f.add(y), g.push(y));
  }
  return { keys: g, query: m, usable: !0 };
}
function Kc(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return t.some((s) => an(s, n).toLowerCase() === i || s.label.toLowerCase() === i);
}
function zc(e, t, n = "id") {
  const r = new Set(t.map((i) => an(i, n)));
  return e.filter((i) => !r.has(i));
}
function Ai(e, t, n, r, i) {
  return i ? i([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((s) => yo(s, t, n)).join(", ");
}
const Hc = () => {
};
function Ra({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: s = "multiple",
  appearance: o = "inline",
  display: u = "names",
  formatDisplay: l,
  formatEditing: g,
  renderTrigger: f,
  renderItem: m,
  editRecord: a,
  badge: h,
  trailing: p,
  anchoredKeys: x,
  anchoredLabel: y = "Element link anchor",
  placeholder: S = "Select…",
  readOnly: b = !1,
  inputReadOnly: C = !1,
  disabled: N = !1,
  autoFocus: X = !1,
  defaultOpen: L = !1,
  selectAllOnOpen: Q = !0,
  uppercase: Z = !1,
  allowFreeText: v = !0,
  theme: $,
  className: k = "",
  style: M,
  panelWidth: A,
  panelMinWidth: G,
  initialQuery: B,
  keepAllRows: z = !1,
  maxMenuHeight: V,
  portalTarget: Y,
  autoGrow: te = !1,
  skipComma: O = !1,
  collapsedWidth: ie = 140,
  expandedWidth: D = 280,
  createLabel: Pe,
  onCreateItem: Ne,
  onExit: de,
  onEscape: we,
  onTabExit: _e,
  loadItems: Ge,
  emptyTitle: ze,
  emptyHint: re,
  sortItems: xe,
  max: Re,
  disabledIds: oe,
  indicator: ht,
  browse: Ke,
  groupToken: F
}) {
  const me = gn(), ce = $ ?? (me == null ? void 0 : me.mode) ?? "light", W = mt(), ve = se((E) => an(E, i), [i]), P = We(() => n.map(ve), [n, ve]), q = We(() => new Map(n.map((E) => [ve(E), E])), [n, ve]), le = se((E) => yo(E, n, i), [n, i]), J = We(() => new Set([...x ?? []].map((E) => E.toLowerCase())), [x]), [ee, ye] = ae(!1), [Ue, Oe] = ae(""), [Be, Ce] = ae(() => B ?? ""), [it, lt] = ae(Be), [kt, Se] = ae(() => [...e]), [vn, _t] = ae(null), [Kt, Rt] = ae(!1), St = T(null), He = T(null), pt = T(null), ut = T(null), ot = se((E) => {
    if (St.current = E, !te) return;
    const K = E == null ? void 0 : E.closest(".gdg-pad");
    if (ut.current = K ?? (E == null ? void 0 : E.closest("[data-picker-field]")) ?? null, K && E) {
      const ne = K.getBoundingClientRect().left, ke = E.getBoundingClientRect().left - ne;
      E.style.maxWidth = `min(400px, calc(100vw - ${ne + 2 * ke + 8}px))`;
    }
  }, [te]), qt = T(null), Xe = T(null), Ot = T(e.join("\0")), $t = T(!1), Mt = T(/* @__PURE__ */ new Set()), R = T(!1), _ = T(!1), fe = T(!1), Fe = T(!1), tt = T(0), be = T(""), qe = T([...e]), Ye = e.join("\0"), ft = T(!1), Et = T(null), Tt = T(null), Qe = T(null), Lt = T(""), [Jn, Er] = ae(0), [Tr, bn] = ae(!1), Rn = T(n);
  Rn.current = n;
  const er = T(it);
  er.current = it;
  const un = !!a && i === "id", Ae = We(() => /* @__PURE__ */ new Set([
    ...oe ?? [],
    ...n.filter((E) => E.disabled).map((E) => ve(E))
  ]), [oe, n, ve]), Bt = se((E, K) => {
    const ne = new Set(K), ke = [], pe = /* @__PURE__ */ new Set();
    for (const Te of E)
      !Te || pe.has(Te) || (pe.add(Te), ke.push(Te));
    let Ee = Re === void 0 ? 1 / 0 : Math.max(0, Re - ke.filter((Te) => ne.has(Te)).length);
    const Ve = [];
    for (const Te of ke) {
      if (ne.has(Te)) {
        Ve.push(Te);
        continue;
      }
      Ae.has(Te) || Ee <= 0 || (Ee -= 1, Ve.push(Te));
    }
    return Ve;
  }, [Re, Ae]), nn = se((E) => E ? e.includes(E) ? !0 : !(Ae.has(E) || Re !== void 0 && e.length >= Re) : !1, [e, Ae, Re]), Yt = We(
    () => Ai(e, n, i, u, l),
    [e, n, i, u, l]
  ), gt = se((E) => {
    if (g) return g([...E], n);
    if (s === "single") return E[0] ? le(E[0]) : "";
    const K = E.map(le).join(", ");
    return O ? K : E.length ? `${K}, ` : "";
  }, [g, n, s, le, O]), st = se((E) => {
    if (E) {
      ft.current = !0;
      const K = be.current;
      let ne = "";
      if (s === "multiple") {
        if (Tt.current === K && Qe.current)
          ne = Lt.current.trim();
        else if (K.trim() && !K.trimEnd().endsWith(",")) {
          const pe = Fr(K), Ee = pn(pe, Rn.current, i);
          qe.current.includes(Ee) || (ne = pe);
        }
      }
      const ke = s === "single" && qe.current[0] ? gt([qe.current[0]]) : null;
      Et.current = {
        liveQuery: ne,
        previousText: K,
        previousSingleDisplay: ke,
        previousSingleQuery: s === "single" ? er.current : ""
      };
    } else
      ft.current = !1, bn(!1), Er((K) => K + 1);
    E && bn(!0);
  }, [s, i, gt]), yt = We(
    () => n.map((E) => `${ve(E)}${E.label}`).join("\0"),
    [n, ve]
  );
  ue(() => {
    const E = Et.current;
    if (!(!E || ft.current || !ee))
      if (s === "multiple") {
        const K = At(qe.current, P), ne = K.length ? gt(K) : "", ke = Tc(ne, E.liveQuery, O);
        ke !== be.current && (be.current = ke, Oe(ke)), ke === be.current && (Tt.current = ke, Qe.current = K, Lt.current = E.liveQuery), ke !== E.previousText && (Et.current = null);
      } else {
        const K = qe.current[0];
        if (!K || E.previousSingleDisplay === null) return;
        const ne = gt([K]);
        be.current === E.previousSingleDisplay && (ne !== be.current && (be.current = ne, Oe(ne), E.previousSingleQuery.trim() && lt(ne), Et.current = null), Tt.current = ne, Qe.current = [K], Lt.current = "");
      }
  }, [yt, Jn, ee, s, P, gt, O]), ue(() => {
    ee || (Se([...e]), qe.current = [...e], Ot.current = Ye);
  }, [Ye, ee]);
  const wt = se(() => {
    if (ee || b || N) return;
    $t.current = !1, Et.current = null, R.current = !0;
    const E = gt(e);
    be.current = E, qe.current = [...e], Se([...e]), Oe(E), Tt.current = E, Qe.current = [...e], Lt.current = "", lt(Be), Ce(""), ye(!0);
  }, [ee, b, N, e, gt, Be]);
  et(() => {
    if (!ee) return;
    const E = St.current ?? He.current;
    E && (E.focus(), (E instanceof HTMLInputElement || E instanceof HTMLTextAreaElement) && (s === "single" && Q ? E.setSelectionRange(0, E.value.length) : E.setSelectionRange(E.value.length, E.value.length)));
  }, [ee]), et(() => {
    if (!Fe.current) return;
    Fe.current = !1;
    const E = St.current;
    E && (E.focus(), E.setSelectionRange(E.value.length, E.value.length));
  }, [Ue]), et(() => {
    if (ee) {
      fe.current = !1;
      return;
    }
    fe.current && (fe.current = !1, o === "morph" && go(pt.current) && vo(pt.current, He.current));
  }, [ee, o]), ue(() => {
    (L || X) && wt();
  }, []);
  const vt = s === "single" ? it : Fr(Ue), dn = Ge ? vn ?? [] : n, Mn = We(
    () => xe ? xe(dn, kt) : dn,
    [dn, xe, kt]
  ), Ze = Z ? vt.trim().toUpperCase() : vt.trim(), yn = !!Ne && v && !Kt && !!Ze && !Kc(Ze, dn, i);
  ue(() => {
    if (!Ge || !ee) return;
    const E = vt.trim();
    if (!E) {
      _t(null), Rt(!1);
      return;
    }
    Rt(!0);
    const K = ++tt.current, ne = setTimeout(() => {
      Ge(E).then((ke) => {
        tt.current === K && (_t(ke), Rt(!1));
      }).catch(() => {
        tt.current === K && (_t([]), Rt(!1));
      });
    }, 400);
    return () => clearTimeout(ne);
  }, [Ge, ee, vt]);
  const Ln = We(() => {
    const E = Mn.filter((K) => !K.hidden).map((K) => ({
      id: ve(K),
      label: K.label,
      group: K.group,
      detail: K.detail,
      icon: K.icon,
      disabled: !!K.disabled || !!(oe != null && oe.includes(ve(K))),
      fields: K.fields,
      keywords: K.keywords,
      rowClassName: K.rowClassName,
      rowStyle: K.rowStyle
    }));
    return yn && E.unshift({
      id: Ze,
      label: Pe ? Pe(Ze) : `Add “${Ze}”…`,
      keywords: Ze,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), E;
  }, [Mn, ve, oe, yn, Ze, Pe]), rn = se((E) => {
    const K = E.join("\0");
    if (K !== Ot.current) {
      if (cn(E, e)) {
        Ot.current = K;
        return;
      }
      if (Ot.current = K, t(E), Ne)
        for (const ne of zc(E, n, i))
          Mt.current.has(ne) || (Mt.current.add(ne), Ne(ne));
    }
  }, [e, t, Ne, n, i]), Dr = se((E, K) => {
    !K || !Ne || !v || n.some((ne) => ve(ne) === E) || Mt.current.has(E) || (Mt.current.add(E), Ne(E));
  }, [Ne, v, n, ve]), $e = se((E = !0, K = !1) => {
    if (ft.current || !R.current || (Et.current = null, K && o === "morph" && (fe.current = !0), R.current = !1, b || N)) return;
    if ($t.current) {
      $t.current = !1;
      return;
    }
    const ne = be.current, ke = Z ? ne.toUpperCase() : ne, pe = new Set(P), Ee = Tt.current === ne && !!Qe.current, Ve = s === "single" ? (() => {
      if (Ee && Qe.current) {
        const Ct = Qe.current[0] ?? "";
        return Ct ? !v && !pe.has(Ct) || !nn(Ct) ? e : [Ct] : v ? [] : e;
      }
      const Te = ke.trim();
      if (!Te) return v ? [] : e;
      const ct = pn(Te, n, i);
      return !v && !pe.has(ct) || !nn(ct) ? e : [ct];
    })() : (() => {
      if (Ee && Qe.current) {
        const Te = Qe.current, ct = [...Te], Ct = Lt.current.trim();
        if (Ct) {
          const Qt = pn(Ct, n, i);
          Qt && ct.push(Qt);
        }
        const It = Array.from(new Set(ct.filter(Boolean)));
        let jt = At(It, P);
        if (!v) {
          const Qt = jt.filter((rr) => pe.has(rr));
          if (Qt.length === 0 && ke.trim() !== "" && It.length > 0) return [...e];
          jt = Qt;
        }
        return Bt(jt, Te);
      }
      return Bt(
        At(
          Lc(ke, n, i, e, v),
          P
        ),
        e
      );
    })();
    Tt.current = null, Qe.current = null, Lt.current = "", qe.current = Ve, Se(Ve), lt(""), ye(!1), rn(Ve), E && !_.current && (de == null || de());
  }, [b, N, s, n, i, P, v, e, rn, de, o, Bt, nn, Z]), In = se((E) => {
    ft.current || (ye(E), E || $e());
  }, [$e]), Pn = se(() => {
    if (ft.current) return;
    Et.current = null, o === "morph" && ee && (fe.current = !0), $t.current = !0, R.current = !1;
    const E = gt(e);
    be.current = E, qe.current = [...e], Se([...e]), Oe(E), Tt.current = E, Qe.current = [...e], Lt.current = "", lt(""), ye(!1), we == null || we();
  }, [e, gt, we, o, ee]);
  ue(() => {
    var ke;
    if (!ee) return;
    const E = ((ke = pt.current) == null ? void 0 : ke.ownerDocument) ?? document, K = E.defaultView;
    if (!K) return;
    const ne = (pe) => {
      var Te, ct;
      if (pe.key !== "Escape" || ft.current) return;
      const Ee = E.activeElement, Ve = pe.target;
      (Te = Ee == null ? void 0 : Ee.closest) != null && Te.call(Ee, "[data-search-edit]") || (ct = Ve == null ? void 0 : Ve.closest) != null && ct.call(Ve, "[data-search-edit]") || (pe.preventDefault(), pe.stopImmediatePropagation(), Pn());
    };
    return K.addEventListener("keydown", ne, !0), () => K.removeEventListener("keydown", ne, !0);
  }, [ee, Pn]);
  const bt = se((E) => {
    Et.current = null;
    const K = At(E, P), ne = gt(K);
    qe.current = K, be.current = ne, Tt.current = ne, Qe.current = K, Lt.current = "", Se(K), Fe.current = !0, Oe(ne);
  }, [P, gt]), tr = se((E) => {
    if (ft.current) return;
    Et.current = null;
    const K = E.id;
    o === "morph" && (fe.current = !0), R.current = !1;
    const ne = le(K);
    qe.current = [K], be.current = ne, Tt.current = ne, Qe.current = [K], Lt.current = "", Se([K]), Oe(ne), lt(""), ye(!1), rn([K]), _.current || de == null || de();
  }, [le, rn, de, o]), xt = (E) => {
    var K, ne, ke, pe, Ee, Ve;
    if (!ft.current) {
      if (E.key === "Escape") {
        E.preventDefault(), Pn();
        return;
      }
      if (E.key === "Tab") {
        if (_e) {
          if (E.preventDefault(), s === "single" && ee) {
            _.current = !0;
            const Te = (K = Xe.current) == null ? void 0 : K.activateHighlighted();
            if (_.current = !1, Te) {
              _e(St.current ?? void 0);
              return;
            }
          }
          ee && $e(!1, !0), _e(St.current ?? void 0);
          return;
        }
        if (s === "single" && ee) {
          _.current = !0;
          const Te = (ne = Xe.current) == null ? void 0 : ne.activateHighlighted();
          if (_.current = !1, Te) {
            de == null || de();
            return;
          }
        }
        ee && $e(!1, !0), de == null || de();
        return;
      }
      if (un && E.key === "F2" && ee) {
        E.preventDefault(), E.stopPropagation(), (ke = Xe.current) == null || ke.focusEditHighlighted();
        return;
      }
      if (un && E.key === "Enter" && E.altKey) {
        if (Wt(E)) {
          E.preventDefault();
          return;
        }
        if (ee) {
          E.preventDefault(), E.stopPropagation(), (pe = Xe.current) == null || pe.editHighlighted();
          return;
        }
      }
      if (E.key === "ArrowDown" || E.key === "ArrowUp") {
        if (E.preventDefault(), !ee) {
          wt();
          return;
        }
        (Ee = Xe.current) == null || Ee.moveHighlight(E.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (E.key === "Enter") {
        if (E.preventDefault(), E.stopPropagation(), Wt(E) || ee && ((Ve = Xe.current) != null && Ve.activateHighlighted())) return;
        $e(!0, !0);
        return;
      }
    }
  }, Kn = (E) => {
    var ke, pe;
    if (ft.current) return;
    Et.current = null;
    const K = E.target.value, ne = be.current;
    if (s === "multiple" && Qe.current && Tt.current === ne) {
      const Ee = Qe.current, Ve = gt(Ee), Te = Z ? Ve.toUpperCase() : Ve, ct = Z ? K.toUpperCase() : K, Ct = Pc(ct, Te, Ee, (It) => pn(It, n, i));
      if (Ct.usable) {
        const It = Bt(Ct.keys, Ee);
        be.current = K, Oe(K), Tt.current = K, Qe.current = It, Lt.current = Ct.query, ee || (R.current = !0, $t.current = !1, ye(!0)), cn(It, qe.current) || (qe.current = It, Se(It), (ke = Xe.current) == null || ke.setSelection(It));
        return;
      }
    }
    if (Tt.current = null, Qe.current = null, Lt.current = "", be.current = K, Oe(K), s === "single" && lt(K), ee || (R.current = !0, $t.current = !1, ye(!0)), s === "multiple") {
      const Ee = Bt(
        At(Ic(Z ? K.toUpperCase() : K, n, i), P),
        e
      );
      qe.current = Ee, Se(Ee), (pe = Xe.current) == null || pe.setSelection(Ee);
    }
  }, zt = (E) => {
    var ne, ke;
    if (ft.current) return;
    const K = E == null ? void 0 : E.relatedTarget;
    if (!((ne = K == null ? void 0 : K.closest) != null && ne.call(K, "[data-search-edit]") || (ke = K == null ? void 0 : K.closest) != null && ke.call(K, "[data-search-edit-layer]")) && R.current) {
      if ($t.current) {
        $t.current = !1;
        return;
      }
      $e();
    }
  }, zn = se((E) => {
    const K = St.current ?? He.current, ne = K ? Wn(K) : { next: [], prev: [] }, ke = () => {
      var Ee;
      if (s === "single" && ee) {
        _.current = !0;
        const Ve = (Ee = Xe.current) == null ? void 0 : Ee.activateHighlighted();
        return _.current = !1, !!Ve;
      }
      return !1;
    };
    if (_e) {
      if (ke()) {
        _e(K ?? void 0);
        return;
      }
      ee && $e(!1, !0), _e(K ?? void 0);
      return;
    }
    if (ke()) {
      de == null || de();
      const Ee = E ? ne.prev[0] : ne.next[0];
      Ee == null || Ee.focus();
      return;
    }
    ee && $e(!1, !0), de == null || de();
    const pe = E ? ne.prev[0] : ne.next[0];
    pe == null || pe.focus();
  }, [s, ee, _e, $e, de]), nr = se((E, K) => {
    const ne = q.get(E.id);
    if (!ne)
      return /* @__PURE__ */ j(nt, { children: [
        /* @__PURE__ */ d(vr, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: E.label })
      ] });
    const ke = !!x && (i === "label" ? J.has(ne.label.toLowerCase()) : x.has(ve(ne))), pe = (h == null ? void 0 : h(ne)) ?? ne.badge ?? null;
    return /* @__PURE__ */ j(nt, { children: [
      m ? /* @__PURE__ */ d(nt, { children: m(ne, K.checked) }) : /* @__PURE__ */ j(nt, { children: [
        ne.icon && /* @__PURE__ */ d("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: ne.icon }),
        /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: ne.label }),
        pe && /* @__PURE__ */ d("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: pe }),
        p == null ? void 0 : p(ne)
      ] }),
      ke && /* @__PURE__ */ d("span", { className: "shrink-0 inline-flex", title: y, "aria-label": y, children: /* @__PURE__ */ d(Ho, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [q, x, J, i, ve, h, m, p, y]), Hn = /* @__PURE__ */ d(
    Rc,
    {
      ref: Xe,
      mode: "inline",
      hideTrigger: !0,
      open: ee,
      onOpenChange: In,
      anchorRef: o === "morph" ? qt : te ? ut : pt,
      items: Ln,
      groups: r,
      query: vt,
      onSelect: tr,
      closeOnSelect: s === "single",
      selectedId: s === "single" && kt[0] !== void 0 ? pn(kt[0], n, i) : void 0,
      multiple: s === "multiple" ? {
        selectedIds: kt,
        mode: "live",
        onDraftChange: bt,
        onToggle: Dr,
        onCommit: Hc,
        max: Re,
        disabledIds: oe,
        indicator: ht,
        groupToken: F
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: s === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Ke ?? "open") === "open",
      expandableGroups: r.length > 0 && Ke === "accordion",
      groupExpandMode: "single",
      renderItem: nr,
      editRecord: un ? (E) => {
        const K = q.get(E.id);
        return K ? a(K) : void 0;
      } : void 0,
      onEditPendingChange: st,
      onEditExitTab: zn,
      emptyTitle: Kt ? "Searching…" : ze,
      emptyHint: Kt ? "Fetching matching records." : re,
      theme: ce,
      panelWidth: A,
      panelMinWidth: G,
      keepAllRows: z,
      maxMenuHeight: V,
      portalTarget: Y
    }
  ), Dt = o === "chip", Vt = o === "wrap", Fn = !Dt && !Vt && te, wn = !ee && !Yt, Ut = ee ? Ue : Yt, Nt = {
    ref: ot,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ee ? Ue : Dt ? e.join(", ") : Yt,
    disabled: N,
    readOnly: C,
    placeholder: "",
    onFocus: wt,
    onClick: wt,
    onChange: Kn,
    onBlur: zt,
    onKeyDown: xt,
    autoComplete: "off",
    spellCheck: !1,
    ...un ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, on = ge(5, 7, W), _n = ge(9, 12, W), sn = ge(12, 14, W);
  if (o === "button") {
    const E = (pe) => xt(pe), K = ee ? kt : e, ne = Ai(K, n, i, u, l), ke = !ne;
    return /* @__PURE__ */ j(
      "div",
      {
        ref: pt,
        "data-picker-field": !0,
        className: `relative ${k}`,
        style: M,
        onMouseDown: (pe) => pe.stopPropagation(),
        onContextMenu: (pe) => {
          pe.preventDefault(), pe.stopPropagation();
        },
        children: [
          f ? /* @__PURE__ */ d("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: f({ values: [...K], items: n, display: ne, open: ee, toggle: wt }) }) : /* @__PURE__ */ j(
            Gn,
            {
              ref: He,
              variant: "outline",
              theme: ce === "dark" ? "dark" : "light",
              disabled: N,
              onClick: b ? void 0 : () => ee ? $e() : wt(),
              onKeyDown: E,
              "data-search-trigger": !0,
              "data-state": ee ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ee && !Tr,
              className: "w-full justify-between gap-2",
              children: [
                u === "chips" && K.length > 0 ? /* @__PURE__ */ d("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: K.map((pe) => /* @__PURE__ */ d(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: le(pe)
                  },
                  pe
                )) }) : /* @__PURE__ */ d("span", { className: `min-w-0 flex-1 truncate text-left ${ke ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: ne || S }),
                /* @__PURE__ */ d(Bn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Hn
        ]
      }
    );
  }
  if (o === "morph")
    return /* @__PURE__ */ d(
      ai,
      {
        expanded: ee,
        collapsedWidth: ie,
        expandedWidth: D,
        rootRef: pt,
        "data-picker-field": !0,
        className: k,
        style: M,
        trigger: f ? f({ values: [...e], items: n, display: Yt, open: ee, toggle: wt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ j(
            "button",
            {
              type: "button",
              disabled: N,
              tabIndex: ee ? -1 : 0,
              onClick: wt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${on}px ${_n}px`, fontSize: sn },
              children: [
                /* @__PURE__ */ d("span", { className: `min-w-0 flex-1 truncate ${wn ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Yt || S }),
                /* @__PURE__ */ d(Bn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ j("div", { ref: qt, className: "relative h-full", children: [
          /* @__PURE__ */ d(
            "input",
            {
              ...Nt,
              tabIndex: ee ? 0 : -1,
              className: `${mr("sm")} h-full w-full`
            }
          ),
          Hn
        ] })
      }
    );
  const fn = Dt ? ge(5, 7, W) : 0, Xt = Dt ? ge(9, 12, W) : 0;
  return b ? /* @__PURE__ */ d(
    "div",
    {
      ref: pt,
      "data-picker-field": !0,
      className: `relative ${Dt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Vt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${k}`,
      style: Dt ? { padding: `${fn}px ${Xt}px`, fontSize: ge(12, 14, W), ...M } : M,
      children: /* @__PURE__ */ d(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Yt,
          className: Dt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ j(
    "div",
    {
      ref: pt,
      "data-picker-field": !0,
      className: `relative ${Dt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Vt ? "flex min-h-[1lh] w-full" : Fn ? "w-max max-w-[400px]" : "h-[1lh] w-full"} ${k}`,
      style: Dt ? { padding: `${fn}px ${Xt}px`, fontSize: sn, ...M } : Fn ? { minWidth: "100%", ...M } : M,
      onMouseDown: (E) => E.stopPropagation(),
      onContextMenu: (E) => {
        E.preventDefault(), E.stopPropagation();
      },
      onAuxClick: wt,
      children: [
        Dt && f ? /* @__PURE__ */ d("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: f({ values: [...e], items: n, display: Yt, open: ee, toggle: wt }) }) : Vt ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ j("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ d("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Ut || S}​` }),
            /* @__PURE__ */ d(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${wn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Ut || S
              }
            ),
            /* @__PURE__ */ d(
              "textarea",
              {
                ...Nt,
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
        ) : Fn ? /* @__PURE__ */ d(
          "input",
          {
            ...Nt,
            placeholder: S,
            className: "block max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", minWidth: "100%", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ j(nt, { children: [
          u === "chips" && !ee ? /* @__PURE__ */ j("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((E) => /* @__PURE__ */ d(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: le(E)
              },
              E
            )),
            e.length === 0 && /* @__PURE__ */ d("span", { className: "italic text-[color:var(--ui-text-muted)]", children: S })
          ] }) : /* @__PURE__ */ d(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${Dt ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${wn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Ut || S
            }
          ),
          /* @__PURE__ */ d(
            "input",
            {
              ...Nt,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: Dt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Xt, paddingRight: Xt + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        Dt && /* @__PURE__ */ d(Bn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Hn
      ]
    }
  );
}
function Fc({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: s = 88,
  expandedWidth: o = 200,
  variant: u = "subtle",
  triggerCollapse: l = !1,
  iconWithLabel: g = !0,
  triggerReveal: f = !1,
  theme: m,
  active: a = !1,
  autoFocus: h = !1,
  onExpandedChange: p,
  stretch: x = !1,
  actions: y,
  leadingIcon: S,
  showClear: b = !0,
  onSubmit: C,
  onCancel: N,
  cancelOnEscape: X = !1,
  cancelOnOutside: L = !1,
  className: Q = "",
  "aria-label": Z
}) {
  const [v, $] = ae(h), k = T(v);
  k.current = v;
  const M = T(null), A = T(null), G = T(null), B = Vr(), z = mt(), V = ge(9, 13, z), Y = se((re) => {
    k.current !== re && (k.current = re, $(re), p == null || p(re));
  }, [p]), te = se((re = !1) => {
    var xe;
    Y(!1), (xe = A.current) == null || xe.blur(), re && requestAnimationFrame(() => {
      var Re;
      return (Re = G.current) == null ? void 0 : Re.focus();
    });
  }, [Y]), O = se(() => {
    const re = A.current;
    if (!re) return;
    re.focus({ preventScroll: !0 });
    const xe = re.value.length;
    re.setSelectionRange(xe, xe);
  }, []), ie = se(() => {
    k.current || Fo(() => Y(!0)), O();
  }, [Y, O]);
  ue(() => {
    h && !k.current && Y(!0);
  }, [h, Y]), et(() => {
    h && v && O();
  }, [h, v, O]), ue(() => {
    var Re;
    if (!v) return;
    const re = ((Re = M.current) == null ? void 0 : Re.ownerDocument) ?? document, xe = (oe) => {
      var Ke;
      const ht = oe.target;
      ht && ((Ke = M.current) != null && Ke.contains(ht) || (L && (N == null || N()), te()));
    };
    return re.addEventListener("pointerdown", xe, !0), () => re.removeEventListener("pointerdown", xe, !0);
  }, [v, te, L, N]);
  const D = se((re) => {
    var Re;
    if (!v) return;
    const xe = re.relatedTarget;
    xe && ((Re = M.current) != null && Re.contains(xe)) || (L && (N == null || N()), te());
  }, [v, te, L, N]), Pe = se((re) => {
    if (re.key === "Enter") {
      if (re.preventDefault(), Wt(re)) return;
      C == null || C(e), te(!0);
      return;
    }
    re.key === "Escape" && (re.preventDefault(), re.stopPropagation(), X ? N == null || N() : t(""), te(!0));
  }, [t, te, X, N, C, e]), Ne = r === void 0 ? /* @__PURE__ */ d(ur, { className: "w-3.5 h-3.5" }) : r, de = S === void 0 ? Ne : S, Ge = 8 + (((y == null ? void 0 : y.length) || 0) + (b && e ? 1 : 0)) * (B.box + 2), ze = (re) => /* @__PURE__ */ d(
    "span",
    {
      style: { width: B.icon, height: B.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: re
    }
  );
  return /* @__PURE__ */ d(
    ai,
    {
      expanded: v,
      collapsedWidth: s,
      expandedWidth: o,
      rootRef: M,
      shrink: !0,
      stretch: x,
      "data-morph-search": !0,
      "data-theme": m,
      "data-expanded": v ? "true" : "false",
      className: Q,
      onBlur: D,
      trigger: /* @__PURE__ */ d(
        Gn,
        {
          ref: G,
          type: "button",
          variant: u,
          size: "minimal",
          theme: m,
          icon: Ne,
          collapse: l,
          iconWithLabel: g,
          revealOnHover: f,
          active: a,
          keepLabelOnActive: !0,
          onClick: ie,
          className: `${l ? "w-auto" : "w-full"} ${x ? "justify-center" : "justify-start"} ${v ? "pointer-events-none" : ""}`,
          tabIndex: v ? -1 : 0,
          "aria-expanded": v,
          "aria-label": Z || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ d("span", { className: `min-w-0 ${l ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ j(nt, { children: [
        de && /* @__PURE__ */ d(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: V, width: B.icon, height: B.icon },
            children: ze(de)
          }
        ),
        /* @__PURE__ */ d(
          "input",
          {
            ref: A,
            value: e,
            onChange: (re) => t(re.target.value),
            onKeyDown: Pe,
            placeholder: i,
            "aria-label": Z || i,
            tabIndex: v ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: de ? V + B.icon + 6 : 10, paddingRight: Ge },
            className: `${mr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ j("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          y == null ? void 0 : y.map((re) => /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              "aria-label": re.label,
              title: re.label,
              tabIndex: v ? 0 : -1,
              onMouseDown: (xe) => xe.preventDefault(),
              onClick: () => {
                re.onClick(e, { close: () => te(!0) }), re.keepOpen || te(!0);
              },
              style: { width: B.box, height: B.box },
              className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
              "data-morph-search-action": re.key,
              children: ze(re.icon)
            },
            re.key
          )),
          b && e && /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: v ? 0 : -1,
              onClick: () => {
                var re;
                t(""), (re = A.current) == null || re.focus({ preventScroll: !0 });
              },
              style: { width: B.box, height: B.box },
              className: "ui-focus-fill flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700 focus-visible:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ d(Un, { size: B.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Ma({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ d(vr, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: s,
  clearOnSubmit: o = !0,
  clearOnCancel: u = !0,
  onChange: l,
  value: g,
  variant: f = "primary",
  triggerCollapse: m = !1,
  iconWithLabel: a = !0,
  ...h
}) {
  const p = (S) => {
    i == null || i(S), o && l("");
  }, x = () => {
    s == null || s(), u && l("");
  }, y = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ d(gr, { className: "w-3.5 h-3.5" }),
      onClick: p
    }] : [],
    ...s ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ d(Un, { className: "w-3.5 h-3.5" }),
      onClick: x
    }] : []
  ];
  return /* @__PURE__ */ d(
    Fc,
    {
      ...h,
      value: g,
      onChange: l,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: m,
      iconWithLabel: a,
      leadingIcon: n,
      actions: y,
      showClear: !1,
      variant: f,
      onSubmit: i ? p : void 0,
      onCancel: s ? x : void 0,
      cancelOnEscape: !!s,
      cancelOnOutside: !!s
    }
  );
}
const _c = 28, Oc = 30, Bc = 12;
function La({
  baseRowHeight: e = _c,
  baseHeaderHeight: t = Oc,
  fontSize: n = Bc,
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
function Yn(e) {
  return `${e.rowKey}\0${e.colKey}`;
}
function _r(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e.rowKeys], r = e.columns.map((u) => ({ ...u })), i = e.locked, s = new Set(n), o = new Map(r.map((u) => [u.key, u]));
  return {
    revision: e.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(u, l) {
      const g = Yn({ rowKey: u, colKey: l });
      if (t.has(g)) return t.get(g);
      const f = s.has(u) && o.has(l) ? e.readValue(u, l) : void 0;
      return t.set(g, f), f;
    }
  };
}
function $n(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = Yn(n);
    t.has(r) && t.delete(r), t.set(r, n);
  }
  return [...t.values()];
}
function wo(e, t) {
  const n = (g, f, m) => ({
    rowKey: g.rowKey,
    colKey: g.colKey,
    rawValue: f,
    provenance: m
  });
  if (e.kind === "edit")
    return [n(e, e.rawValue, "edit")];
  if (e.kind === "clear")
    return $n(e.cells.map((g) => n(g, "", "clear")));
  if (e.kind === "cut")
    return $n(e.cells.map((g) => n(g, "", "cut")));
  if (e.kind === "fill")
    return $n(e.cells.map((g) => n(g, e.rawValue, "fill")));
  if (e.kind === "relative")
    return $n(e.entries.map((g) => n(g, g.rawValue, "relative")));
  if (e.values.length === 0) return [];
  const r = t.rowKeys.indexOf(e.start.rowKey), i = t.columns.findIndex((g) => g.key === e.start.colKey);
  if (r < 0 || i < 0) return [];
  const s = Math.max(...e.values.map((g) => g.length)), o = e.rows !== void 0 ? Math.max(0, Math.trunc(e.rows)) : e.values.length, u = e.cols !== void 0 ? Math.max(0, Math.trunc(e.cols)) : s;
  if (o === 0 || u === 0) return [];
  const l = [];
  for (let g = 0; g < o; g++) {
    const f = r + g;
    if (f >= t.rowKeys.length) continue;
    const m = e.values[g % e.values.length] ?? [], a = m.length || 1;
    for (let h = 0; h < u; h++) {
      const p = i + h, x = t.columns[p];
      x && l.push({
        rowKey: t.rowKeys[f],
        colKey: x.key,
        rawValue: m[h % a] ?? "",
        provenance: "paste"
      });
    }
  }
  return $n(l);
}
function qc(e) {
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
function xo(e, t, n, r, i = (s) => t.readValue(s.rowKey, s.colKey)) {
  const s = new Set(t.rowKeys), o = new Map(t.columns.map((a) => [a.key, a])), u = { kind: r, revision: t.revision, drafts: [], batchError: null, diagnostics: [] }, l = $n(e);
  for (const a of l) {
    const h = Yn(a), p = i(a), x = o.get(a.colKey), y = {
      rowKey: a.rowKey,
      colKey: a.colKey,
      key: h,
      rawValue: a.rawValue,
      provenance: a.provenance,
      baseline: p,
      status: "valid"
    };
    if (!s.has(a.rowKey) || !x) {
      const C = "Cell is no longer present.";
      u.drafts.push({
        target: { ...y, status: "invalid", code: "missing-target", message: C }
      }), u.diagnostics.push({ rowKey: a.rowKey, colKey: a.colKey, code: "missing-target", message: C, rawValue: a.rawValue });
      continue;
    }
    if (t.locked) {
      u.drafts.push({
        target: { ...y, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (x.editable === !1) {
      u.drafts.push({
        target: { ...y, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (n.canEdit) {
      let C;
      try {
        C = n.canEdit(a, t);
      } catch {
        C = !1;
      }
      if (!(typeof C == "boolean" ? C : C.allowed)) {
        const X = typeof C == "boolean" ? "protected" : C.code ?? "protected", L = typeof C == "boolean" ? "This cell is protected." : C.message ?? "This cell is protected.";
        u.drafts.push({ target: { ...y, status: "protected", code: X, message: L } });
        continue;
      }
    }
    const S = {
      rowKey: a.rowKey,
      colKey: a.colKey,
      rawValue: a.rawValue,
      provenance: a.provenance,
      baseline: p,
      snapshot: t
    }, b = n.parse ? n.parse(a.rawValue, S) : { ok: !0, value: a.rawValue };
    if (!b.ok) {
      const C = b.code ?? "invalid-value";
      u.drafts.push({
        target: { ...y, status: "invalid", code: C, message: b.error }
      }), u.diagnostics.push({ rowKey: a.rowKey, colKey: a.colKey, code: C, message: b.error, rawValue: a.rawValue });
      continue;
    }
    u.drafts.push({
      target: { ...y, status: "valid", value: b.value },
      parsedEntry: { ...S, value: b.value }
    });
  }
  const g = u.drafts.flatMap((a) => a.parsedEntry ? [a.parsedEntry] : []);
  if (n.validateBatch && g.length > 0) {
    let a;
    try {
      a = n.validateBatch(g, { snapshot: t, kind: r });
    } catch (h) {
      a = { ok: !1, message: h instanceof Error ? h.message : String(h) };
    }
    if (a && !a.ok) {
      const h = a.issues ?? [];
      let p = !1;
      for (const x of h) {
        const y = x.rowKey ?? null, S = x.colKey ?? null, b = y !== null && S !== null ? u.drafts.find((C) => C.parsedEntry && C.target.rowKey === y && C.target.colKey === S) : void 0;
        if (b && b.parsedEntry) {
          p = !0;
          const C = x.code ?? "rejected";
          b.target.status = "invalid", b.target.code = C, b.target.message = x.message, b.parsedEntry = void 0, u.diagnostics.push({
            rowKey: b.target.rowKey,
            colKey: b.target.colKey,
            code: C,
            message: x.message,
            rawValue: b.target.rawValue
          });
        } else
          u.batchError = a.message ?? x.message;
      }
      !p && !a.message && h.length === 0 ? u.batchError = "Edit operation rejected." : !p && a.message && (u.batchError = a.message);
    }
  }
  const f = qc(u), m = u.drafts.flatMap((a) => a.parsedEntry ? [a.parsedEntry] : []);
  return n.preview && m.length > 0 && f.batchError === null && (f.preview = n.preview(f, m)), f;
}
function Vc(e, t, n = {}) {
  const r = _r(t), i = wo(e, r);
  return xo(i, r, n, e.kind, (s) => r.readValue(s.rowKey, s.colKey));
}
function ko(e) {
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
function Ia(e, t, n) {
  var i;
  const r = Vc(e, t, n);
  return r.ok ? (n.commit(ko(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function Ir(e, t) {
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
function jc(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function Wc(e, t) {
  let n = _r(e);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let s = null, o = [], u = !1, l;
  const g = () => r.size === 0 ? Ir(n.revision, s ?? "edit") : xo(
    [...r.values()],
    n,
    t,
    s ?? "edit",
    (y) => n.readValue(y.rowKey, y.colKey)
  ), f = (y) => {
    const S = [];
    for (const b of y.targets)
      b.status !== "protected" && S.push(b.key);
    return S;
  }, m = (y) => {
    var b;
    const S = f(y);
    return jc(S, o) ? o : (o = S, (b = t.onDirtyChange) == null || b.call(t, [...S]), S);
  }, a = () => {
    for (const y of [...i]) y();
  }, h = (y) => {
    l = { ...l, ...y };
  }, p = (y = l.status, S = l.conflict) => {
    const b = g(), C = m(b);
    return h({ plan: b, status: y, conflict: S, revision: n.revision, dirtyKeys: [...C] }), a(), b;
  };
  l = {
    status: "editing",
    revision: n.revision,
    plan: Ir(n.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const x = (y) => ({
    ok: !1,
    reason: y,
    plan: l.plan,
    ...l.plan.batchError ? { error: l.plan.batchError } : {}
  });
  return {
    getState: () => l,
    subscribe(y) {
      return i.add(y), () => {
        i.delete(y);
      };
    },
    stage(y) {
      if (l.status === "committed" || l.status === "cancelled")
        throw new Error("Edit session is finished.");
      const S = wo(y, n);
      for (const b of S) {
        const C = Yn(b);
        r.has(C) && r.delete(C), r.set(C, b);
      }
      return s = s === null || s === y.kind ? y.kind : "mixed", p();
    },
    remove(y) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Yn(y)) ? !1 : (p(), !0);
    },
    refresh(y) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (n = _r(y), p("editing", null));
    },
    confirm(y) {
      var A, G;
      if (u)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const S = l.plan;
      if (S.invalidTargets.length > 0 || S.batchError !== null) return x("invalid");
      if (S.validTargets.length === 0) return x("empty");
      const b = S.validTargets.map((B) => ({ rowKey: B.rowKey, colKey: B.colKey })), C = (B, z, V = b, Y) => ({
        kind: B,
        message: z,
        targets: V,
        expectedRevision: n.revision,
        ...Y !== void 0 ? { actualRevision: Y } : {}
      });
      let N, X = !1;
      try {
        N = y ?? ((A = t.getSnapshot) == null ? void 0 : A.call(t));
      } catch {
        X = !0;
      }
      if (!N) {
        const B = C(
          "unavailable",
          X ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), z = l.status === "stale" && l.conflict ? l.conflict : B;
        return l = { ...l, status: "stale", conflict: z }, a(), { ok: !1, reason: "conflict", conflict: z, plan: S };
      }
      const L = new Set(N.rowKeys), Q = new Map(N.columns.map((B) => [B.key, B]));
      if (N.locked) {
        const B = C("locked", "This version is locked.", b, N.revision);
        return l = { ...l, status: "stale", conflict: B }, a(), { ok: !1, reason: "conflict", conflict: B, plan: S };
      }
      const Z = [], v = [], $ = [];
      for (const B of S.validTargets) {
        const z = { rowKey: B.rowKey, colKey: B.colKey }, V = Q.get(B.colKey);
        if (!L.has(B.rowKey) || !V) {
          Z.push(z);
          continue;
        }
        if (V.editable === !1) {
          v.push(z);
          continue;
        }
        if (t.canEdit) {
          let te;
          try {
            te = t.canEdit(z, N);
          } catch {
            te = !1;
          }
          if (!(typeof te == "boolean" ? te : te.allowed)) {
            v.push(z);
            continue;
          }
        }
        const Y = N.readValue(B.rowKey, B.colKey);
        Object.is(Y, B.baseline) || $.push(z);
      }
      let k = null;
      if (Z.length > 0 ? k = C("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", Z, N.revision) : v.length > 0 ? k = C("permission", "Some target cells are no longer editable.", v, N.revision) : $.length > 0 ? k = C("baseline", "The underlying values changed since this edit began.", $, N.revision) : N.revision !== n.revision && (k = C("revision", "The grid changed since this edit began. Review the refreshed draft.", b, N.revision)), k)
        return l = { ...l, status: "stale", conflict: k }, a(), { ok: !1, reason: "conflict", conflict: k, plan: S };
      const M = ko(S);
      u = !0;
      try {
        t.commit(M);
      } catch (B) {
        u = !1;
        const z = B instanceof Error ? B.message : String(B);
        return l = { ...l, error: z }, a(), { ok: !1, reason: "commit-failed", error: z, plan: S };
      }
      return u = !1, o = [], (G = t.onDirtyChange) == null || G.call(t, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, a(), { ok: !0, batch: M, plan: S };
    },
    cancel() {
      var S;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), s = null;
      const y = o.length > 0;
      o = [], y && ((S = t.onDirtyChange) == null || S.call(t, [])), l = {
        status: "cancelled",
        revision: n.revision,
        plan: Ir(n.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, a();
    }
  };
}
function Pa(e) {
  const t = e.columns.map((v) => ({ ...v })), n = new Map(t.map((v) => [v.key, v])), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
  let l = 0, g = !1;
  const f = (v, $) => {
    var k;
    return ((k = e.getRowKey) == null ? void 0 : k.call(e, v, $)) ?? v.key ?? String($);
  }, m = () => {
    var $;
    const v = e.getRows();
    return {
      rows: v,
      rowKeys: v.map((k, M) => f(k, M)),
      columns: t,
      locked: !!(($ = e.isLocked) != null && $.call(e))
    };
  }, a = () => {
    var v;
    if (!g) {
      for (const $ of [...o]) $();
      (v = e.onChange) == null || v.call(e);
    }
  }, h = () => {
    if (!e.onDirtyChange) return;
    const v = [];
    for (const $ of u.values()) v.push(...$);
    e.onDirtyChange(v);
  }, p = (v, $) => e.validate ? jo(e.validate(v, $), v) : { ok: !0, errors: {}, messages: [], value: v }, x = (v, $, k) => {
    const M = n.get(v);
    if (!M || M.editable === !1) return !1;
    if (!e.cellAccess) return !0;
    const A = e.cellAccess({ colKey: v, values: $ }, k);
    return typeof A == "boolean" ? A : A.allowed;
  }, y = (v, $) => t.filter((k) => k.editable !== !1 && x(k.key, v, $)).map((k) => k.key), S = (v, $) => {
    var A;
    if (e.draftLabel) return e.draftLabel(v, $);
    const k = (A = t[0]) == null ? void 0 : A.key;
    return (k ? String(v[k] ?? "").trim() : "") || `Draft ${$ + 1}`;
  }, b = (v, $ = m()) => {
    var z;
    const k = $.rows.map((V, Y) => ({
      key: $.rowKeys[Y],
      row: V
    })), M = /* @__PURE__ */ new Map(), A = [];
    for (const V of k)
      V.key !== v.key && (M.set(V.key, V.row), A.push(V.key));
    M.set(v.key, v.baselineValues), A.push(v.key);
    const G = t.map((V) => ({ key: V.key, editable: V.editable !== !1 }));
    return {
      revision: ((z = e.getRevision) == null ? void 0 : z.call(e, $, v.key, v.baselineValues)) ?? (() => {
        const V = [`locked:${$.locked ? "1" : "0"}`];
        for (const Y of G) V.push(`c:${Y.key}:${Y.editable ? "1" : "0"}`);
        for (const Y of A) {
          V.push(`r:${Y}`);
          const te = M.get(Y);
          for (const O of G) V.push(`${(te == null ? void 0 : te[O.key]) ?? ""}`);
        }
        return Vo(V);
      })(),
      rowKeys: A,
      columns: G,
      locked: $.locked,
      readValue(V, Y) {
        var te;
        return (te = M.get(V)) == null ? void 0 : te[Y];
      }
    };
  }, C = (v, $ = m()) => {
    if (!$.rowKeys.includes(v.key)) return null;
    const k = v.session.getState();
    return {
      kind: "revision",
      message: "A live row now uses this draft key. Discard this draft and create a new one.",
      targets: k.plan.targets.map((M) => ({ rowKey: M.rowKey, colKey: M.colKey })),
      expectedRevision: k.revision
    };
  }, N = (v, $) => {
    const k = { ...v };
    for (const M of $)
      k[M.colKey] = typeof M.value == "string" ? M.value : String(M.rawValue ?? "");
    return k;
  }, X = (v, $, k) => {
    var B;
    const M = ((B = e.createValues) == null ? void 0 : B.call(e, { columns: t })) ?? Object.fromEntries(t.map((z) => [z.key, ""])), A = {
      key: v,
      sequence: $,
      baselineValues: { ...M },
      currentValues: { ...M },
      insertAfterKey: k,
      touched: /* @__PURE__ */ new Set(),
      attempted: !1,
      session: null,
      createdKey: null
    }, G = Wc(b(A), {
      getSnapshot: () => b(A),
      canEdit(z, V) {
        if (z.rowKey !== A.key) return { allowed: !1, code: "missing-target", message: "Draft row is no longer present." };
        if (V.locked) return { allowed: !1, code: "version-locked", message: "This version is locked." };
        const Y = n.get(z.colKey);
        if (!Y || Y.editable === !1) return { allowed: !1, code: "column-readonly", message: "This column is protected." };
        if (!e.cellAccess) return !0;
        const te = m(), O = e.cellAccess({ colKey: z.colKey, values: A.currentValues }, te);
        return O;
      },
      validateBatch(z) {
        const V = m(), Y = N(A.baselineValues, z), te = p(Y, V);
        if (te.ok) return { ok: !0 };
        const O = Object.entries(te.errors).map(([ie, D]) => ({
          rowKey: A.key,
          colKey: ie,
          code: "pending-draft-invalid",
          message: D
        }));
        return {
          ok: !1,
          message: te.messages[0],
          ...O.length > 0 ? { issues: O } : {}
        };
      },
      commit(z) {
        const V = { ...A.baselineValues };
        for (const ie of z.entries) {
          if (ie.rowKey !== A.key) continue;
          const D = ie.rawValue;
          V[ie.colKey] = typeof D == "string" ? D : String(D ?? "");
        }
        const Y = m(), te = p(V, Y);
        if (!te.ok || te.value === void 0)
          throw new Error(te.messages[0] || "Enter the draft row details.");
        const O = e.commit({
          draftKey: A.key,
          values: { ...V },
          value: te.value,
          insertAfterKey: A.insertAfterKey
        });
        A.createdKey = typeof O == "string" ? O : null, A.committedValue = te.value, A.committedValues = { ...V }, A.committedBatch = z, i.set(A.key, A.createdKey), s.set(A.key, {
          value: te.value,
          values: { ...V },
          batch: z
        });
      },
      onDirtyChange(z) {
        u.set(A.key, z), h(), a();
      }
    });
    return A.session = G, A;
  }, L = (v, $) => {
    const k = m(), M = { ...v.currentValues }, A = p(M, k), G = v.session.getState(), B = {};
    for (const [Y, te] of Object.entries(A.errors))
      (v.attempted || v.touched.has(Y)) && (B[Y] = te);
    const z = y(M, k), V = v.touched.size > 0 || Object.keys(M).some((Y) => M[Y] !== v.baselineValues[Y]);
    return {
      key: v.key,
      values: M,
      baselineValues: { ...v.baselineValues },
      insertAfterKey: v.insertAfterKey,
      touched: [...v.touched],
      attempted: v.attempted,
      validation: A,
      visibleErrors: B,
      conflict: C(v, k) ?? G.conflict,
      error: G.error,
      status: G.status,
      dirty: V,
      label: S(M, $),
      editableColKeys: z,
      firstEditableColKey: z[0] ?? null
    };
  }, Q = (v) => r.get(v);
  return {
    columns: t,
    createDraft(v) {
      var z;
      if (g || m().locked) return null;
      if (!e.allowMultiple && r.size > 0) return r.keys().next().value ?? null;
      l += 1;
      const $ = ((z = e.createDraftKey) == null ? void 0 : z.call(e, l)) ?? `draft:row:${l}`, k = m(), M = /* @__PURE__ */ new Set([
        ...k.rowKeys,
        ...r.keys(),
        ...i.keys()
      ]);
      for (const V of i.values()) V && M.add(V);
      let A = $, G = 1;
      for (; M.has(A); )
        G += 1, A = `${$}:${G}`;
      const B = X(A, l, (v == null ? void 0 : v.insertAfterKey) ?? null);
      return r.set(A, B), a(), A;
    },
    stageEdit(v, $, k) {
      const M = Q(v);
      if (!M || !n.has($)) return null;
      const A = M.session.getState().status;
      if (A === "committed" || A === "cancelled") return null;
      const G = m();
      !G.locked && x($, M.currentValues, G) && (M.currentValues[$] = k, M.touched.add($));
      const B = M.session.stage({ kind: "edit", rowKey: v, colKey: $, rawValue: k });
      return a(), B;
    },
    stageEdits(v, $, k = "paste") {
      var O;
      const M = Q(v);
      if (!M) return null;
      const A = M.session.getState().status;
      if (A === "committed" || A === "cancelled") return null;
      const G = [], B = m();
      for (const ie of $)
        n.has(ie.colKey) && (!B.locked && x(ie.colKey, M.currentValues, B) && (M.currentValues[ie.colKey] = ie.rawValue, M.touched.add(ie.colKey)), G.push({ rowKey: v, colKey: ie.colKey, rawValue: ie.rawValue }));
      if (G.length === 0) return M.session.getState().plan;
      const z = ((O = G[0]) == null ? void 0 : O.rawValue) ?? "", V = G.every((ie) => ie.rawValue === z), Y = k === "fill" && V ? { kind: "fill", cells: G.map((ie) => ({ rowKey: ie.rowKey, colKey: ie.colKey })), rawValue: z } : { kind: "relative", entries: G }, te = M.session.stage(Y);
      return a(), te;
    },
    removeEdit(v, $) {
      const k = Q(v);
      return !k || !k.session.remove({ rowKey: v, colKey: $ }) ? !1 : (Object.prototype.hasOwnProperty.call(k.baselineValues, $) ? k.currentValues[$] = k.baselineValues[$] : delete k.currentValues[$], k.touched.delete($), a(), !0);
    },
    confirm(v) {
      const $ = Q(v);
      if (!$)
        return {
          ok: !1,
          draftKey: v,
          reason: "missing-draft",
          plan: { kind: "edit", revision: "", targets: [], validTargets: [], invalidTargets: [], protectedTargets: [], diagnostics: [], batchError: null, ok: !1 }
        };
      const k = m(), M = C($, k);
      if (M) {
        $.attempted = !0;
        const z = $.session.getState();
        return a(), {
          ok: !1,
          draftKey: v,
          reason: "conflict",
          plan: z.plan,
          conflict: M
        };
      }
      const A = $.session.confirm(b($, k));
      if (!A.ok) {
        $.attempted = !0, a();
        const z = A;
        return {
          ok: !1,
          draftKey: v,
          reason: z.reason,
          plan: z.plan,
          ...z.conflict ? { conflict: z.conflict } : {},
          ...z.error ? { error: z.error } : {}
        };
      }
      const G = s.get(v), B = $.createdKey;
      return r.delete(v), u.delete(v), h(), a(), {
        ok: !0,
        draftKey: v,
        rowKey: B,
        value: (G == null ? void 0 : G.value) ?? void 0,
        values: (G == null ? void 0 : G.values) ?? { ...$.currentValues },
        batch: (G == null ? void 0 : G.batch) ?? A.batch,
        plan: A.plan
      };
    },
    refresh(v) {
      const $ = Q(v);
      if (!$) return null;
      const k = $.session.refresh(b($));
      return $.attempted = !1, a(), k;
    },
    discard(v) {
      const $ = Q(v);
      return $ ? ($.session.cancel(), r.delete(v), u.delete(v), h(), a(), !0) : !1;
    },
    discardAll() {
      for (const v of r.values()) v.session.cancel();
      r.clear(), u.clear(), h(), a();
    },
    getDrafts() {
      return [...r.values()].map((v, $) => L(v, $));
    },
    getDraft(v) {
      const $ = Q(v);
      if (!$) return null;
      const k = [...r.keys()].indexOf(v);
      return L($, k);
    },
    getDisplayRows(v) {
      const $ = v ?? e.getRows();
      return qo({
        rows: $,
        ...e.getRowKey ? { getRowKey: e.getRowKey } : {},
        drafts: [...r.values()].map((k) => ({
          key: k.key,
          values: { ...k.currentValues },
          insertAfterKey: k.insertAfterKey
        }))
      });
    },
    hasDirtyDrafts() {
      return [...r.values()].some((v) => v.touched.size > 0 || Object.keys(v.currentValues).some((k) => v.currentValues[k] !== v.baselineValues[k]) || v.session.getState().dirtyKeys.length > 0);
    },
    getDirtyKeys() {
      const v = [];
      for (const $ of r.values()) v.push(...$.session.getState().dirtyKeys);
      return v;
    },
    getCreatedKey(v) {
      return i.get(v) ?? null;
    },
    isDraftKey(v) {
      return r.has(v);
    },
    subscribe(v) {
      return o.add(v), () => {
        o.delete(v);
      };
    },
    dispose() {
      if (!g) {
        for (const v of r.values()) v.session.cancel();
        r.clear(), u.clear(), o.clear(), g = !0, h();
      }
    }
  };
}
const Gc = 8, Yc = 6, lr = "flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5", Ri = 'button, a[href], input:not([type="hidden"]), select, textarea, [role="button"], [data-picker-field]';
function Mi(e) {
  return e ? Array.from(e.querySelectorAll(Ri)).filter((t) => {
    var r;
    const n = (r = t.parentElement) == null ? void 0 : r.closest(Ri);
    return !n || !e.contains(n);
  }) : [];
}
const Ka = ({
  header: e,
  footer: t,
  tableOutline: n,
  className: r = "",
  testId: i,
  children: s
}) => {
  const o = (e == null ? void 0 : e.start) != null || (e == null ? void 0 : e.end) != null, u = (t == null ? void 0 : t.start) != null || (t == null ? void 0 : t.end) != null, l = n === null ? null : {
    color: (n == null ? void 0 : n.color) ?? "var(--ui-border)",
    width: (n == null ? void 0 : n.width) ?? 1,
    radius: (n == null ? void 0 : n.radius) ?? Gc,
    style: (n == null ? void 0 : n.style) ?? "solid"
  }, g = (l == null ? void 0 : l.radius) ?? 0, f = (l == null ? void 0 : l.width) ?? 0, m = g, a = l ? f + Yc : 0, h = Math.max(0, m - a), p = {
    "--glide-table-radius": `${g}px`,
    "--glide-table-stroke": `${f}px`,
    "--glide-table-outer-radius": `${m}px`,
    "--glide-table-slot-inset": `${a}px`,
    "--glide-table-control-radius": `${h}px`,
    boxSizing: "border-box",
    borderStyle: (l == null ? void 0 : l.style) ?? "solid",
    borderWidth: l ? f : 0,
    borderColor: (l == null ? void 0 : l.color) ?? "transparent",
    borderRadius: g,
    /* Solid frames back the border-box (including rounded AA corners) with
       the stroke tone, so no page/panel seam appears between border + child. */
    backgroundColor: l && l.style === "solid" ? l.color : "var(--ui-panel-bg)"
  }, x = T(null), y = T(null);
  return et(() => {
    const S = Mi(x.current)[0] ?? null, b = Mi(y.current), C = b[b.length - 1] ?? null;
    return S && (S.style.borderBottomLeftRadius = "var(--glide-table-control-radius)"), C && (C.style.borderBottomRightRadius = "var(--glide-table-control-radius)"), () => {
      S && (S.style.borderBottomLeftRadius = ""), C && (C.style.borderBottomRightRadius = "");
    };
  }, [t]), /* @__PURE__ */ j(
    "div",
    {
      className: `relative overflow-hidden bg-[var(--ui-panel-bg)] ${r}`,
      style: p,
      ...i ? { "data-testid": i } : {},
      children: [
        o && /* @__PURE__ */ j("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-1.5", children: [
          (e == null ? void 0 : e.start) != null && /* @__PURE__ */ d("div", { className: lr, children: e.start }),
          (e == null ? void 0 : e.end) != null && /* @__PURE__ */ d("div", { className: `ml-auto justify-end ${lr}`, children: e.end })
        ] }),
        s,
        u && /* @__PURE__ */ j("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] px-1.5 py-1.5", children: [
          (t == null ? void 0 : t.start) != null && /* @__PURE__ */ d("div", { ref: x, className: lr, children: t.start }),
          (t == null ? void 0 : t.end) != null && /* @__PURE__ */ d("div", { ref: y, className: `ml-auto justify-end ${lr}`, children: t.end })
        ] })
      ]
    }
  );
}, za = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: i,
  id: s,
  buttonRef: o,
  className: u = ""
}) => {
  const { box: l, icon: g } = Vr();
  return /* @__PURE__ */ d(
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
      onClick: (f) => {
        f.stopPropagation(), r();
      },
      style: { width: l, height: l },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${u}`,
      children: e ? /* @__PURE__ */ d(Bn, { width: g, height: g, "aria-hidden": "true" }) : /* @__PURE__ */ d(Pr, { width: g, height: g, "aria-hidden": "true" })
    }
  );
};
export {
  ms as $,
  gc as A,
  vc as B,
  wa as C,
  hc as D,
  mo as E,
  Yr as F,
  _c as G,
  Zn as H,
  na as I,
  Wt as J,
  rt as K,
  Vr as L,
  Fc as M,
  mr as N,
  ws as O,
  Ra as P,
  Qi as Q,
  za as R,
  Rc as S,
  Us as T,
  mt as U,
  _i as V,
  da as W,
  fa as X,
  yi as Y,
  Gt as Z,
  wr as _,
  yr as a,
  Dn as a$,
  Nn as a0,
  Zi as a1,
  ge as a2,
  Ft as a3,
  ss as a4,
  qn as a5,
  Aa as a6,
  va as a7,
  sa as a8,
  aa as a9,
  ba as aA,
  pa as aB,
  ma as aC,
  mn as aD,
  ko as aE,
  Cc as aF,
  xs as aG,
  $c as aH,
  ls as aI,
  Ia as aJ,
  Tc as aK,
  Cs as aL,
  Wc as aM,
  Yn as aN,
  Ai as aO,
  fs as aP,
  qr as aQ,
  la as aR,
  xi as aS,
  Kc as aT,
  ra as aU,
  Fr as aV,
  Nc as aW,
  Ji as aX,
  qi as aY,
  wo as aZ,
  At as a_,
  oo as aa,
  ga as ab,
  Hs as ac,
  ii as ad,
  kr as ae,
  ln as af,
  $r as ag,
  rc as ah,
  ti as ai,
  ic as aj,
  sc as ak,
  Gn as al,
  ya as am,
  cc as an,
  lo as ao,
  Sa as ap,
  gs as aq,
  Zr as ar,
  Gr as as,
  ho as at,
  io as au,
  ha as av,
  pr as aw,
  ro as ax,
  so as ay,
  ni as az,
  Ma as b,
  Dc as b0,
  Ic as b1,
  an as b2,
  yo as b3,
  Mc as b4,
  Vc as b5,
  as as b6,
  cs as b7,
  pn as b8,
  Ci as b9,
  Ec as ba,
  ds as bb,
  cn as bc,
  bo as bd,
  ia as be,
  wi as bf,
  Ns as bg,
  zc as bh,
  oa as bi,
  xr as bj,
  ua as bk,
  ei as bl,
  ri as bm,
  ec as bn,
  Wr as bo,
  eo as bp,
  no as bq,
  As as br,
  us as bs,
  Oc as c,
  Bc as d,
  Qn as e,
  Da as f,
  La as g,
  uc as h,
  Ta as i,
  $a as j,
  Ca as k,
  Na as l,
  xa as m,
  ka as n,
  ca as o,
  dc as p,
  ac as q,
  Ea as r,
  pc as s,
  lc as t,
  gn as u,
  bc as v,
  xc as w,
  Ka as x,
  Pa as y,
  mc as z
};
