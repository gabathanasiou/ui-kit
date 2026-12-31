"use client";
var To = Object.defineProperty;
var Do = (e, t, n) => t in e ? To(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var sr = (e, t, n) => Do(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as d, jsxs as Y, Fragment as nt } from "react/jsx-runtime";
import Lt, { useState as ae, useEffect as ue, useRef as T, useContext as en, createContext as tn, useCallback as se, useLayoutEffect as tt, useMemo as We, useId as Hr, useImperativeHandle as No } from "react";
import * as Ie from "@radix-ui/react-dropdown-menu";
import { Minus as Co, Check as mr, Search as lr, X as Xn, Pencil as Ao, CopyPlus as Mo, Trash2 as gi, RotateCcw as Po, Plus as gr, ChevronRight as Ir, ChevronLeft as Ro, ChevronDown as Bn, Info as Io, Anchor as Lo } from "lucide-react";
import { createPortal as _r, flushSync as Ko } from "react-dom";
import { computePosition as Mi, offset as Pi, flip as Ri, shift as Ii, size as zo, autoUpdate as Oo, arrow as Fo } from "@floating-ui/react-dom";
import { o as Ho, v as _o, s as Bo } from "./roles-D7gkMzdR.js";
const An = typeof window < "u", rt = An && window.matchMedia("(pointer: coarse)").matches, Gc = An && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Xc() {
  return An && window.matchMedia("(max-width: 600px)").matches;
}
let vr = 0.5;
const jn = /* @__PURE__ */ new Set();
function Uc(e) {
  vr = Math.max(0, Math.min(1, e)), jn.forEach((t) => t());
}
function Br() {
  return vr;
}
function Qc() {
  const [, e] = ae(0);
  return ue(() => {
    const t = () => e((n) => n + 1);
    return jn.add(t), () => {
      jn.delete(t);
    };
  }, []), rt && vr > 0;
}
function mt() {
  const [, e] = ae(0);
  return ue(() => {
    const t = () => e((n) => n + 1);
    return jn.add(t), () => {
      jn.delete(t);
    };
  }, []), vr;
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
function qr() {
  const e = mt(), t = rt && e > 0;
  return {
    box: t ? ge(28, 36, e) : 20,
    icon: t ? ge(16, 20, e) : 14
  };
}
function Jc(e) {
  return e === "touch" || e === "pen";
}
let En = null;
const Lr = /* @__PURE__ */ new Set();
An && window.addEventListener("pointerdown", (e) => {
  En = e.pointerType, Lr.forEach((t) => t());
}, !0);
function Zc() {
  return En;
}
function ea() {
  const [, e] = ae(0), t = T(En);
  return ue(() => {
    const n = () => {
      t.current !== En && (t.current = En, e((r) => r + 1));
    };
    return Lr.add(n), () => {
      Lr.delete(n);
    };
  }, []), En;
}
const Li = ["(any-hover: hover)", "(any-pointer: fine)"];
function Ki() {
  return An ? Li.some((e) => window.matchMedia(e).matches) : !1;
}
let ur = Ki();
const Kr = /* @__PURE__ */ new Set();
function vi(e) {
  ur !== e && (ur = e, Kr.forEach((t) => t()));
}
var Ai;
if (An) {
  const e = () => vi(Ki());
  for (const o of Li) {
    const l = window.matchMedia(o);
    (Ai = l.addEventListener) == null || Ai.call(l, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (o) => {
    o.isComposing || o.keyCode !== 229 && (o.key === "Enter" || o.key === "Backspace" || o.key === "Process" || o.key === "Unidentified" || vi(!0));
  });
  let n = null, r = null;
  const i = "__penClick", s = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (o) => {
    o.pointerType !== "pen" || o.button !== 0 || (n = { x: o.clientX, y: o.clientY });
  }, !0), window.addEventListener("pointerup", (o) => {
    if (o.pointerType !== "pen") return;
    const l = n;
    if (n = null, !l || Math.hypot(o.clientX - l.x, o.clientY - l.y) > 8) return;
    const u = o.target;
    if (!u || !u.isConnected) return;
    if (u instanceof HTMLInputElement && s.has(u.type)) {
      try {
        u.showPicker();
      } catch {
      }
      return;
    }
    const g = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    g[i] = !0, r = { x: o.clientX, y: o.clientY, time: Date.now() }, u.dispatchEvent(g);
  }, !0), window.addEventListener("click", (o) => {
    o[i] || r && Date.now() - r.time < 1e3 && Math.hypot(o.clientX - r.x, o.clientY - r.y) < 12 && (o.preventDefault(), o.stopPropagation());
  }, !0);
}
function ta() {
  return ur;
}
function na() {
  const [, e] = ae(0);
  return ue(() => {
    const t = () => e((n) => n + 1);
    return Kr.add(t), () => {
      Kr.delete(t);
    };
  }, []), ur;
}
const qo = "[data-modal-stack]", Vo = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', zr = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', jo = 2, Wo = 4, dr = /* @__PURE__ */ new WeakMap();
function fr(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Ft(e) {
  if (!fr(e)) return !1;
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
function Zt(e) {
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
  if (!Zt(e)) return !1;
  try {
    e.focus();
  } catch {
    return !1;
  }
  return t.activeElement === e;
}
function Wn(e) {
  if (!Ft(e) || !e.isConnected) return { next: [], prev: [] };
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(zr)).filter((s) => Ft(s) && s !== e && !e.contains(s) && Zt(s)), r = [], i = [];
  for (const s of n) {
    const o = e.compareDocumentPosition(s);
    o & Wo ? r.push(s) : o & jo && i.unshift(s);
  }
  return { next: r, prev: i };
}
function Yo(e) {
  let t = null;
  if (fr(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    fr(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(Vo);
  return Ft(n) ? n : Ft(t) ? t : null;
}
function Go(e) {
  return dr.get(e);
}
function Xo() {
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
function Un(e) {
  let t = e ? Go(e) : void 0;
  if (t || (t = Xo(), e && dr.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (l) => ({
    el: l,
    seq: ++t.seq,
    ...Wn(l)
  }), r = (l) => {
    t.lastRestore = null;
    const u = Yo(l.target);
    t.pointer = u ? n(u) : null;
  }, i = (l) => {
    const u = l.target;
    Ft(u) && u !== e.body && (t.lastRestore = null, t.focused = n(u));
  }, s = () => Uo(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", i, !0);
  const o = e.defaultView;
  return o == null || o.addEventListener("pagehide", s), o == null || o.addEventListener("beforeunload", s), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("pagehide", s), o == null || o.removeEventListener("beforeunload", s);
  }, t;
}
function Uo(e) {
  var n;
  if (!e) return;
  const t = dr.get(e);
  if (t)
    try {
      (n = t.cleanup) == null || n.call(t);
    } finally {
      t.cleanup = null, t.installed = !1, t.pointer = null, t.focused = null, t.lastRestore = null, dr.delete(e);
    }
}
typeof document < "u" && Un(document);
function ra(e, t) {
  var m, a;
  const n = Un(e), r = (h) => Ft(h) && Ft(t) && t.contains(h), i = Ft(e.activeElement) && !r(e.activeElement) ? e.activeElement : null, s = i && Zt(i) ? i : null, o = i ? ((m = n.focused) == null ? void 0 : m.el) === i ? n.focused.seq : ((a = n.pointer) == null ? void 0 : a.el) === i ? n.pointer.seq : 0 : 0, l = [n.pointer, n.focused].filter((h) => !!h && !r(h.el)).sort((h, p) => p.seq - h.seq)[0];
  let u = null, g = [], f = [];
  return l && l.seq > o ? Zt(l.el) ? (u = l.el, { next: g, prev: f } = Wn(u)) : (g = l.next, f = l.prev) : s ? (u = s, { next: g, prev: f } = Wn(u)) : l && (g = l.next, f = l.prev), { doc: e, opener: u, next: g, prev: f, openSeq: ++n.openSeq };
}
function ia(e, t) {
  const n = e.doc, r = Un(n), i = Ft(n.activeElement) ? n.activeElement : null, s = !!i && fr(t) && t.contains(i), o = i && !s && Zt(i) ? i : null;
  if (o) {
    const a = r.lastRestore;
    if (!(!!a && a.el === o && e.openSeq < a.openSeq)) return "kept";
  }
  const l = (a) => (r.lastRestore = { el: a, openSeq: e.openSeq }, "restored");
  if (hn(e.opener, n)) return l(e.opener);
  for (const a of e.next)
    if (hn(a, n)) return l(a);
  for (const a of e.prev)
    if (hn(a, n)) return l(a);
  const u = Array.from(n.querySelectorAll(qo)).filter((a) => Ft(a) && a.getAttribute("data-state") === "open" && !!a.ownerDocument && a.ownerDocument === n), g = u[u.length - 1] ?? null;
  if (g) {
    const a = Array.from(g.querySelectorAll(zr)).find(Zt) ?? null;
    if (hn(a, n)) return l(a);
    if (Zt(g) && hn(g, n)) return l(g);
  }
  const f = n.querySelector('main, [role="main"]');
  if (Ft(f) && Zt(f)) {
    if (hn(f, n)) return l(f);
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
      }, { once: !0 }), l(f);
    h && (f.removeAttribute("tabindex"), f.removeAttribute("data-focus-fallback"));
  }
  const m = Array.from(n.querySelectorAll(zr)).find(Zt) ?? null;
  return hn(m, n) ? l(m) : "none";
}
const Vr = tn(null), Qo = Vr.Provider;
function Jo({ value: e, children: t }) {
  return e != null && e.document && Un(e.document), /* @__PURE__ */ d(Qo, { value: e, children: t });
}
const oa = Object.assign(Vr, {
  Provider: Jo
});
function jr() {
  const e = en(Vr);
  return e != null && e.document && Un(e.document), e;
}
function Qn() {
  const e = jr();
  return e ? e.document.body : null;
}
function br() {
  const e = jr();
  return e ? e.document : typeof document < "u" ? document : null;
}
function zi() {
  return jr() ?? (typeof window < "u" ? window : null);
}
const Yt = 220, yr = "cubic-bezier(0.32, 0.72, 0, 1)", Wr = 170, mn = 0.94, Zo = ["data-theme", "data-mode", "data-accent", "data-surface", "data-context"];
function Oi(e) {
  if (!e || e === "none") return [1, 0, 0, 1, 0, 0];
  const t = e.match(/^matrix\(([^)]+)\)$/);
  if (!t) return [1, 0, 0, 1, 0, 0];
  const n = t[1].split(",").map(Number);
  return n.length !== 6 || n.some((r) => !Number.isFinite(r)) ? [1, 0, 0, 1, 0, 0] : n;
}
function Fi(e) {
  if (!e || e === "none") return !0;
  const [t, n, r, i, s, o] = Oi(e);
  return Math.abs(t - 1) < 5e-4 && Math.abs(n) < 5e-4 && Math.abs(r) < 5e-4 && Math.abs(i - 1) < 5e-4 && Math.abs(s) < 5e-4 && Math.abs(o) < 5e-4;
}
function _n(e) {
  if (!e) return null;
  try {
    const t = e();
    return t ? { left: t.left, top: t.top, width: t.width, height: t.height } : null;
  } catch {
    return null;
  }
}
function es(e) {
  const t = e.offsetWidth, n = e.offsetHeight;
  if (t <= 0 && n <= 0) return null;
  const r = getComputedStyle(e);
  if (r.visibility === "hidden") return null;
  const i = e.getBoundingClientRect();
  if (i.width <= 0 && i.height <= 0) return null;
  const [s, o, l, u, g, f] = Oi(r.transform), m = r.transformOrigin.split(" ").map(parseFloat), a = Number.isFinite(m[0]) ? m[0] : 0, h = Number.isFinite(m[1]) ? m[1] : 0, p = a - (s * a + l * h) + g, k = h - (o * a + u * h) + f;
  return {
    left: i.left - p,
    top: i.top - k,
    width: t,
    height: n
  };
}
function ts(e) {
  const t = e.parentElement, n = {};
  let r = t;
  for (; r && r !== e.ownerDocument.documentElement; ) {
    for (const i of Zo)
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
  const n = es(e);
  if (!n) return null;
  const r = getComputedStyle(e), i = parseFloat(r.opacity), s = Array.from(e.querySelectorAll("input, textarea")).map((l, u) => {
    const g = l, f = l.tagName === "INPUT" && (g.type === "checkbox" || g.type === "radio");
    return {
      index: u,
      value: l.value,
      ...f ? { checked: g.checked } : {}
    };
  }), o = ts(e);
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
function ns(e, t, n) {
  if (n.size === 0) return t;
  const r = Array.from(e.querySelectorAll("*")), i = [];
  for (const [s, o] of n) {
    if (!o.top && !o.left) continue;
    const l = s === e ? -1 : r.indexOf(s);
    (l >= 0 || s === e) && i.push({ index: l, top: o.top, left: o.left });
  }
  return i.length ? { ...t, scroll: i } : t;
}
function rs(e, t) {
  return `translate(${t.left - e.left}px, ${t.top - e.top}px) scale(${t.width / e.width}, ${t.height / e.height})`;
}
function Dn(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function bi(e, t, n, r) {
  const i = ++e.current, s = t.getBoundingClientRect();
  t.style.transition = "none", t.style.transform = rs(s, n), t.style.transformOrigin = "0 0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      e.current === i && (t.style.transition = `transform ${Yt}ms ${yr}, opacity 180ms ease`, t.style.transform = "none", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", r == null || r());
      }, Yt + 80));
    });
  });
}
function Hi(e, t) {
  const n = t.left + t.width / 2, r = t.top + t.height / 2;
  return {
    x: n < e.left ? 0 : n > e.left + e.width ? 1 : 0.5,
    y: r < e.top ? 0 : r > e.top + e.height ? 1 : 0.5
  };
}
function _i(e, t) {
  const n = (t == null ? void 0 : t()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = e.getBoundingClientRect();
  return Hi({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function is(e, t, n, r) {
  const i = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${mn})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === i && requestAnimationFrame(() => {
      if (e.current !== i) return;
      const s = _i(t, n);
      t.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, t.style.transition = `transform ${Yt}ms ${yr}, opacity ${Wr}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "", r == null || r());
      }, Yt + 60);
    });
  });
}
function os(e, t, n, r) {
  const i = ++e.current, s = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, o = getComputedStyle(t), l = parseFloat(o.opacity), u = !Fi(o.transform) || Number.isFinite(l) && l < 0.999, g = _i(t, n);
  t.style.transition = `transform ${Yt}ms ${yr}, opacity ${Wr}ms ease`, u || (t.style.transformOrigin = `${g.x * 100}% ${g.y * 100}%`), t.style.transform = u ? `matrix(${mn}, 0, 0, ${mn}, 0, 0)` : `scale(${mn})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === i && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== i || t.isConnected || (t.style.transition = s.transition, t.style.transform = s.transform, t.style.transformOrigin = s.transformOrigin, t.style.opacity = s.opacity, t.style.pointerEvents = s.pointerEvents, t.style.visibility = s.visibility);
    }));
  }, Yt + 60);
}
function ss(e, t, n, r) {
  const i = e.cloneNode(!0), s = e.getBoundingClientRect(), o = r ?? null, l = o ? o.rect : s.width > 0 || s.height > 0 ? s : n ?? s, u = { left: l.left, top: l.top, width: l.width, height: l.height };
  let g = (o == null ? void 0 : o.anchor) ?? null;
  !g && (!o || e.isConnected) && (g = _n(t));
  const f = g ? Hi({ left: u.left, top: u.top, width: u.width, height: u.height }, g) : { x: 0.5, y: 0.5 }, m = o ? o.opacity : 1, a = o ? !Fi(o.transform) || Number.isFinite(m) && m < 0.999 : !1;
  i.setAttribute("data-morph-clone", ""), i.setAttribute("aria-hidden", "true"), i.style.pointerEvents = "none", i.style.position = "fixed", i.style.left = `${u.left}px`, i.style.top = `${u.top}px`, i.style.margin = "0", i.style.visibility = "visible", i.style.transition = "none", o && (i.style.width = `${u.width}px`, i.style.height = `${u.height}px`, i.style.boxSizing = "border-box"), o && a ? (i.style.transformOrigin = o.transformOrigin, i.style.transform = o.transform, i.style.opacity = String(Number.isFinite(m) ? m : 1)) : (i.style.transformOrigin = `${f.x * 100}% ${f.y * 100}%`, i.style.transform = "none", i.style.opacity = o ? String(Number.isFinite(m) ? m : 1) : "");
  const h = e.ownerDocument, p = h.createElement("div");
  if (p.setAttribute("data-morph-clone-shell", ""), p.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;", o != null && o.ancestorClass && p.setAttribute("class", o.ancestorClass), o != null && o.ancestorAttrs)
    for (const [k, y] of Object.entries(o.ancestorAttrs)) p.setAttribute(k, y);
  if (p.appendChild(i), h.body.appendChild(p), o) {
    const k = Array.from(i.querySelectorAll("*"));
    for (const S of o.scroll) {
      const b = S.index === -1 ? i : k[S.index];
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
      i.isConnected && (i.style.transition = `transform ${Yt}ms ${yr}, opacity ${Wr}ms ease`, i.style.transform = a ? `matrix(${mn}, 0, 0, ${mn}, 0, 0)` : `scale(${mn})`, i.style.opacity = "0", window.setTimeout(() => {
        i.isConnected && i.remove(), p.isConnected && p.remove();
      }, Yt + 60));
    });
  });
}
function Jn(e) {
  const t = T(null), [n, r] = ae(!1), i = T(null), s = T(null), o = T(null), l = T(/* @__PURE__ */ new Map()), u = T(!1), g = T(0), f = se((b) => {
    if (e.ref && (e.ref.current = b), b) {
      g.current = 0, t.current = b, u.current = !1, s.current = null, l.current.clear();
      const U = _n(p.current);
      U && (o.current = U);
      const R = b.getBoundingClientRect();
      (R.width > 0 || R.height > 0) && (i.current = { left: R.left, top: R.top, width: R.width, height: R.height });
      const Q = Mr(b, o.current);
      Q && (s.current = Q), r(!0);
      return;
    }
    const C = t.current, N = ++g.current;
    queueMicrotask(() => {
      if (N !== g.current || t.current !== C || (t.current = null, r(!1), !C || !e.cloneOnUnmount) || C.style.visibility === "hidden" || !Dn(y.current) || !a.current && !u.current) return;
      const U = s.current;
      u.current = !1, U && ss(
        C,
        p.current,
        i.current,
        ns(C, U, l.current)
      );
    });
  }, []), m = se(() => {
    const b = t.current;
    if (!b || !b.isConnected) return;
    const C = _n(p.current);
    C && (o.current = C);
    const N = Mr(b, o.current);
    if (N && (s.current = N), getComputedStyle(b).transform === "none") {
      const R = b.getBoundingClientRect();
      (R.width > 0 || R.height > 0) && (i.current = { left: R.left, top: R.top, width: R.width, height: R.height });
    }
  }, []), a = T(e.visible);
  a.current = e.visible;
  const h = T(e.visible), p = T(e.anchor ?? null);
  p.current = e.anchor ?? null;
  const k = T(e.onClosed);
  k.current = e.onClosed;
  const y = T(e.morph !== !1);
  y.current = e.morph !== !1;
  const S = T(0);
  return tt(() => {
    if (!n || !a.current || !Dn(y.current)) return;
    const b = t.current;
    b && (u.current = !1, is(S, b, p.current));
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
      const U = N.target;
      if (!U || U.nodeType !== 1) return;
      const R = U;
      l.current.set(R, { top: R.scrollTop, left: R.scrollLeft });
    };
    return b.addEventListener("scroll", C, !0), () => b.removeEventListener("scroll", C, !0);
  }, [n]), tt(() => {
    var Q;
    const b = h.current;
    if (h.current = e.visible, e.visible || !b) return;
    const C = t.current;
    if (!C || !Dn(y.current)) {
      u.current = !1, (Q = k.current) == null || Q.call(k);
      return;
    }
    u.current = !0;
    const N = _n(p.current);
    N && (o.current = N);
    const U = Mr(C, o.current);
    U && (s.current = U), os(S, C, () => o.current ?? _n(p.current), () => {
      var J;
      u.current = !1, (J = k.current) == null || J.call(k);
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
function Bi(e) {
  return xn == null || xn(), xn = e, () => {
    xn === e && (xn = null);
  };
}
function cs(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function cr(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function as(e) {
  return e ? {
    left: cr(e, "--ui-safe-area-left"),
    right: cr(e, "--ui-safe-area-right"),
    top: cr(e, "--ui-safe-area-top"),
    bottom: cr(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function ls(e, t, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, s = Math.max(e.x, i.x), o = Math.max(e.y, i.y), l = Math.min(e.x + e.width, i.x + i.width), u = Math.min(e.y + e.height, i.y + i.height), g = {
    x: s,
    y: o,
    width: Math.max(0, l - s),
    height: Math.max(0, u - o)
  };
  return { visual: e, layout: t, safe: n, usable: g, scale: r > 0 ? r : 1 };
}
function Nn(e) {
  var s;
  const t = cs(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = as(e.document), i = typeof ((s = e.visualViewport) == null ? void 0 : s.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return ls(t, n, r, i);
}
function qi(e) {
  const t = (l) => Math.round(l), n = (l) => Math.round(l * 100) / 100, { visual: r, layout: i, safe: s, usable: o } = e;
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
function us(e, t) {
  const n = Vn.get(e);
  if (!n) return;
  n.raf = 0;
  const r = Nn(e), i = qi(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const s of [...t]) s(r);
  }
}
function ds(e) {
  const t = /* @__PURE__ */ new Set(), n = Nn(e), r = {
    refs: 0,
    callbacks: t,
    lastKey: qi(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const l = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (u) => setTimeout(() => u(Date.now()), 0);
    r.raf = l(() => us(e, t));
  }, s = e.visualViewport, o = e.document;
  return s == null || s.addEventListener("resize", i), s == null || s.addEventListener("scroll", i), e.addEventListener("resize", i), e.addEventListener("orientationchange", i), e.addEventListener("pageshow", i), o == null || o.addEventListener("focusin", i, !0), o == null || o.addEventListener("focusout", i, !0), r.cleanup = () => {
    s == null || s.removeEventListener("resize", i), s == null || s.removeEventListener("scroll", i), e.removeEventListener("resize", i), e.removeEventListener("orientationchange", i), e.removeEventListener("pageshow", i), o == null || o.removeEventListener("focusin", i, !0), o == null || o.removeEventListener("focusout", i, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, Vn.set(e, r), r;
}
function fs(e, t) {
  let n = Vn.get(e);
  return n || (n = ds(e)), n.refs += 1, n.callbacks.add(t), t(Nn(e)), () => {
    const r = Vn.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), Vn.delete(e)));
  };
}
const hs = 384;
function Yr({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: s = 4,
  padding: o = 8,
  maxHeight: l,
  minHeight: u = 32,
  onPosition: g
}) {
  const f = zi(), m = T(f);
  m.current = f;
  const a = T(g);
  a.current = g, tt(() => {
    if (!n) return;
    let h = 0, p = !1;
    const k = () => {
      h || (h = requestAnimationFrame(y));
    }, y = () => {
      if (h = 0, p) return;
      const Q = m.current, J = e.current, v = t.current;
      if (!Q || !J || !v || !v.isConnected) return;
      const $ = (r == null ? void 0 : r.current) ?? v, x = Nn(Q).usable, P = l ?? Number.POSITIVE_INFINITY, A = Math.min(u, P), W = Math.max(0, v.offsetHeight - $.offsetHeight), B = Math.max(A, Math.ceil($.scrollHeight + W)), z = Math.min(B, P);
      v.style.maxHeight = `${z}px`;
      let V = z;
      const G = i == null ? void 0 : i.current;
      Mi(G ? {
        getBoundingClientRect: () => ({
          left: G.left,
          top: G.top,
          width: G.width,
          height: G.height,
          right: G.left + G.width,
          bottom: G.top + G.height,
          x: G.left,
          y: G.top,
          toJSON: () => {
          }
        })
      } : J, v, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          Pi(s),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Ri({ boundary: x, padding: o, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          Ii({ boundary: x, padding: o }),
          zo({
            boundary: x,
            padding: o,
            apply({ availableHeight: _ }) {
              V = Math.max(A, Math.floor(Math.min(P, _))), v.style.maxHeight = `${V}px`;
            }
          })
        ]
      }).then(({ x: _, y: ie, placement: D }) => {
        p || !Number.isFinite(_) || !Number.isFinite(ie) || a.current({
          top: Math.round(ie),
          left: Math.round(_),
          maxH: V,
          side: D.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    y();
    const S = m.current, b = (S == null ? void 0 : S.document) ?? null, C = (Q) => {
      const J = Q ?? (S ? Nn(S) : null);
      J && J.scale > 1 || k();
    }, N = (Q) => {
      var v, $;
      const J = Q.target;
      J && ((v = t.current) != null && v.contains(J) || ($ = r == null ? void 0 : r.current) != null && $.contains(J)) || k();
    }, U = S ? fs(S, C) : () => {
    };
    b == null || b.addEventListener("scroll", N, { capture: !0, passive: !0 });
    let R = null;
    return typeof ResizeObserver < "u" && (R = new ResizeObserver(() => k()), e.current && R.observe(e.current), t.current && R.observe(t.current), r != null && r.current && R.observe(r.current)), () => {
      p = !0, h && cancelAnimationFrame(h), U(), b == null || b.removeEventListener("scroll", N, { capture: !0 }), R == null || R.disconnect();
    };
  }, [n, e, t, r, i, s, o, l, u]);
}
const ps = 14, ms = 900, Vi = 1e3;
let Sn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  Sn = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const gs = 12;
function ji(e, t) {
  const n = Date.now() - Sn.at < Vi, r = Math.hypot(t.clientX - Sn.x, t.clientY - Sn.y) <= gs, i = !!Sn.target && e.contains(Sn.target);
  return rt && n && r && !i;
}
function Wi() {
  const e = T(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && ji(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function wr(e, t = !1) {
  const n = Wi(), r = T(null), i = T(0), s = (f, m, a) => {
    let h = 0;
    const p = () => {
      f.removeEventListener("click", k, !0), f.removeEventListener("pointerdown", y, !0), h && window.clearTimeout(h);
    }, k = (S) => {
      if (Math.hypot(S.clientX - m, S.clientY - a) > 14) {
        p();
        return;
      }
      S.preventDefault(), S.stopImmediatePropagation(), p();
    }, y = () => p();
    f.addEventListener("click", k, !0), f.addEventListener("pointerdown", y, !0), h = window.setTimeout(p, 600);
  }, o = (f) => {
    !rt || t || f.pointerType !== "touch" || (r.current = { x: f.clientX, y: f.clientY, t: Date.now(), doc: f.currentTarget.ownerDocument });
  }, l = (f) => {
    if (!rt || t || f.pointerType !== "touch") return;
    const m = r.current;
    if (r.current = null, !m) return;
    if (Math.hypot(f.clientX - m.x, f.clientY - m.y) > ps) {
      s(m.doc, f.clientX, f.clientY);
      return;
    }
    if (Date.now() - m.t > ms) return;
    i.current = Date.now();
    const a = f.currentTarget;
    e(), a.click(), s(m.doc, f.clientX, f.clientY);
  }, u = () => {
    r.current = null;
  }, g = () => Date.now() - i.current < Vi;
  return {
    onPointerDown: o,
    onPointerUp: l,
    onPointerCancel: u,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: g
  };
}
const Yi = tn(null);
function Gi(e, t) {
  const n = e.mode ?? (t == null ? void 0 : t.mode) ?? "dark", r = e.surface ?? (t == null ? void 0 : t.surface) ?? "neutral", i = e.context ?? (t == null ? void 0 : t.context) ?? "surface", s = e.accent ?? (t == null ? void 0 : t.identityAccent) ?? "zinc", o = e.accent !== void 0 && e.surface === void 0 && e.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || o ? s : "zinc", identityAccent: s, surface: r, context: i };
}
function Xi({ theme: e, children: t }) {
  return /* @__PURE__ */ d(Yi.Provider, { value: e, children: t });
}
function sa({ mode: e, accent: t, surface: n, context: r, children: i }) {
  const s = gn();
  return /* @__PURE__ */ d(Xi, { theme: Gi({ mode: e, accent: t, surface: n, context: r }, s), children: i });
}
function ca({ mode: e, accent: t, surface: n, context: r, children: i, className: s, style: o }) {
  const l = gn(), u = Gi({ mode: e, accent: t, surface: n, context: r }, l);
  return /* @__PURE__ */ d(Xi, { theme: u, children: /* @__PURE__ */ d(
    "div",
    {
      "data-mode": u.mode,
      "data-accent": u.accent,
      "data-surface": u.surface,
      "data-context": u.context,
      className: s,
      style: o,
      children: i
    }
  ) });
}
function gn() {
  return en(Yi);
}
function vs(e, t = "dark") {
  return e ? e.context === "surface" ? e.mode : e.mode === "light" ? "light" : e.accent === "emerald" ? "emerald" : e.accent === "blue" ? "blue" : "dark" : t;
}
function Ui(e, t) {
  if (e)
    return (e === "light" || e === "dark") && t ? {
      theme: e,
      attrs: { "data-theme": e, "data-mode": e, "data-accent": t.accent }
    } : { theme: e, attrs: { "data-theme": e } };
  if (!t) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (t.context === "chrome") {
    const n = vs(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function aa(e, t = "light") {
  return (e == null ? void 0 : e.mode) ?? t;
}
function bs(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function ys(e) {
  const n = e.getBoundingClientRect().top + e.clientTop;
  return { top: n, bottom: n + e.clientHeight };
}
function ws(e, t, n, r) {
  let i = t;
  const s = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const o of s) {
    if (o === r || o.contains(r) || r.contains(o) || getComputedStyle(o).position !== "sticky") continue;
    const l = o.getBoundingClientRect();
    l.width <= 0 || l.height <= 0 || l.top <= t + 1 && l.bottom > t && (i = Math.max(i, Math.min(l.bottom, n)));
  }
  return i;
}
function xs(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function ks(e) {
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
  const i = n ?? ks(e);
  if (!i || !i.contains(e)) return;
  const s = ys(i), o = xs(e, i), l = () => o ? s.top : ws(i, s.top, s.bottom, e);
  if (t === "center") {
    const S = e.getBoundingClientRect();
    i.scrollTop += S.top + S.height / 2 - (s.top + (s.bottom - s.top) / 2);
    for (let b = 0; b < 3; b++) {
      const C = e.getBoundingClientRect(), N = l();
      if (C.top < N - 0.5) i.scrollTop -= N - C.top;
      else if (C.bottom > s.bottom + 0.5) i.scrollTop += C.bottom - s.bottom;
      else break;
    }
    return;
  }
  const u = getComputedStyle(e), g = parseFloat(u.scrollMarginBlockStart || u.scrollMarginTop || "0") || 0, f = parseFloat(u.scrollMarginBlockEnd || u.scrollMarginBottom || "0") || 0, m = () => ({ r: e.getBoundingClientRect(), occluded: l() }), { r: a, occluded: h } = m(), p = !!o && a.top <= s.top + 1 && a.bottom > s.top;
  let k = 0;
  if (!p && a.top - g < h)
    k = a.top - (h + g);
  else if (a.bottom + f > s.bottom) {
    k = a.bottom + f - s.bottom;
    const S = a.height + g + f <= s.bottom - h, b = h + (S ? g : 0);
    a.top - k < b && (k = a.top - b);
  }
  if (k !== 0) {
    i.scrollTop += k;
    for (let S = 0; S < 2; S++) {
      const b = m();
      if (!(!!o && b.r.top <= s.top + 1 && b.r.bottom > s.top) && b.r.top < b.occluded - 0.5)
        i.scrollTop += b.r.top - b.occluded;
      else break;
    }
  }
}
function Qi({
  open: e,
  row: t,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const s = T(!1), o = T(!1), l = T(!1), u = T({ row: t, scroller: r, block: n });
  u.current = { row: t, scroller: r, block: n };
  const g = se(() => {
    s.current = !0;
  }, []);
  return tt(() => {
    if (!e) {
      o.current = !1, l.current = !1, s.current = !1;
      return;
    }
    if (o.current) return;
    o.current = !0;
    const { row: f, scroller: m, block: a } = u.current, h = f();
    h && (ln(h, a, (m == null ? void 0 : m()) ?? null), l.current = !0);
  }, [e]), ue(() => {
    if (!e || i !== !0 || !l.current) return;
    const f = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, s.current)) return;
      const { row: m, scroller: a } = u.current;
      ln(m(), "nearest", (a == null ? void 0 : a()) ?? null);
    });
    return () => cancelAnimationFrame(f);
  }, [e, i]), { engagedRef: s, engage: g };
}
const Ji = "[data-sticky-header]";
function Ss(e) {
  const t = e.querySelectorAll(Ji);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let s = null;
  for (const o of t) {
    const l = getComputedStyle(o), u = r + (parseFloat(l.top) || 0), g = o.getBoundingClientRect();
    i && l.position === "sticky" && g.width > 0 && g.height > 0 && g.top <= u + 1 ? (s && s.removeAttribute("data-stuck"), s = o) : o.removeAttribute("data-stuck");
  }
  s && s.setAttribute("data-stuck", "");
}
function Gr(e) {
  const t = () => Ss(e);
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
    for (const o of e.querySelectorAll(`${Ji}[data-stuck]`))
      o.removeAttribute("data-stuck");
  };
}
const $s = [];
function At(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((o, l) => n.set(o, l));
  const r = [], i = [], s = /* @__PURE__ */ new Set();
  for (const o of e)
    s.has(o) || (s.add(o), n.has(o) ? r.push(o) : i.push(o));
  return r.sort((o, l) => n.get(o) - n.get(l)), [...r, ...i];
}
function cn(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function Es(e, t, n, r = {}) {
  var s;
  const i = At(e, n);
  return (s = r.disabledIds) != null && s.includes(t) ? i : i.includes(t) ? i.filter((o) => o !== t) : r.max !== void 0 && i.length >= r.max ? i : At([...i, t], n);
}
function yi(e, t, n, r, i = {}) {
  const s = At(e, r), o = new Set(t);
  if (!n) return s.filter((m) => !o.has(m));
  const l = new Set(r), u = new Set(i.disabledIds ?? []), g = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - s.length), f = At([...o], r).filter((m) => l.has(m) && !s.includes(m) && !u.has(m)).slice(0, g);
  return f.length === 0 ? s : At([...s, ...f], r);
}
function wi(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((i, s) => i + (n.has(s) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function Ts(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), i = new Set(n);
  return e.reduce((s, o) => s + (r.has(o) && !i.has(o) ? 1 : 0), 0);
}
function Zi(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: s,
    disabledIds: o,
    indicator: l = "box",
    onChange: u,
    onCommit: g,
    onToggle: f,
    onDraftChange: m
  } = e, [a, h] = ae(() => At(n, r)), p = We(() => new Set(o ?? []), [o]), k = We(() => new Set(a), [a]), y = s !== void 0 && a.length >= s, S = !cn(a, n), b = se(($) => {
    if (p.has($)) return;
    const x = k.has($), P = Es(a, $, r, { max: s, disabledIds: o });
    cn(P, a) || (h(P), m == null || m(P), f == null || f($, !x));
  }, [a, k, p, r, s, o, f, m]), C = se(($) => {
    const x = $.filter((W) => !p.has(W)), P = wi(a, x), A = yi(a, x, P !== "all", r, { max: s, disabledIds: o });
    cn(A, a) || (h(A), m == null || m(A));
  }, [a, p, r, s, o, m]), N = se(($, x = i ?? r) => {
    const P = yi(a, x, $, r, { max: s, disabledIds: o });
    cn(P, a) || (h(P), m == null || m(P));
  }, [a, i, r, s, o, m]), U = se(() => {
    a.length !== 0 && (h([]), m == null || m([]));
  }, [a, m]), R = se(($) => {
    h(At($ ?? n, r));
  }, [n, r]), Q = se(() => !g || cn(a, n) ? !1 : (g(At(a, r)), !0), [g, a, n, r]), J = se(() => !u || cn(a, n) ? !1 : (u(At(a, r)), !0), [u, a, n, r]), v = se(($) => wi(a, $), [a]);
  return {
    mode: t,
    indicator: l,
    draft: a,
    count: a.length,
    max: s,
    atMax: y,
    dirty: S,
    hiddenCount: Ts(a, r, i),
    isSelected: ($) => k.has($),
    isDisabled: ($) => p.has($),
    canToggle: ($) => !p.has($) && (k.has($) || !y),
    toggle: b,
    toggleGroup: C,
    setAll: N,
    clear: U,
    reset: R,
    commit: Q,
    flush: J,
    cancel: R,
    groupState: v
  };
}
const eo = tn(null), Ds = () => en(eo), to = $s;
function no({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ d(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ Y("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ d("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ d("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ Y("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ d("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ d("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ d("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ d("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function la({ checked: e, onChange: t, disabled: n = !1, label: r, id: i, className: s = "", labelClassName: o = "", theme: l, variant: u = "pill", tone: g = "accent", block: f = !1 }) {
  const m = u !== "plain", a = mt(), h = ge(16, 20, a), p = ge(12, 14, a), k = ge(12, 14, a), y = ge(12, 16, a), S = ge(10, 12, a), b = ge(8, 10, a);
  return /* @__PURE__ */ Y(
    "label",
    {
      className: `ui-press ui-checkbox ${m ? "ui-checkbox-pill rounded-lg" : ""} ${g === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${s}`,
      style: { display: f ? "flex" : "inline-flex", alignItems: "center", gap: b, padding: m ? `${S}px ${y}px` : void 0 },
      onClick: (N) => N.stopPropagation(),
      ...l ? { "data-theme": l } : {},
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
        m ? /* @__PURE__ */ d(no, { checked: e, size: h, tone: g }) : /* @__PURE__ */ d("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: e && /* @__PURE__ */ d("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: p, height: p }, "aria-hidden": !0, children: /* @__PURE__ */ d("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ d("span", { className: `ui-checkbox-label ${o}`, style: { fontSize: k }, children: r })
      ]
    }
  );
}
const xi = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", Ns = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", Cs = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", As = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", Ms = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", Ps = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", Rs = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function Is(e) {
  if (!Lt.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Ls({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: s, roll: o = "up", coarseReveal: l = !1, children: u }) {
  const g = !!e, f = l && rt, m = f ? " delay-200" : "", a = f ? Ms : Ns, h = f ? Ps : Cs, p = f ? Rs : As, k = g && !n, y = !!t, S = r || !y, b = !k || y && !r, C = Is(e), [N, U] = ae({ sig: C, node: e }), [R, Q] = ae(null);
  C !== N.sig && (U({ sig: C, node: e }), Q(N.node)), ue(() => {
    if (R == null) return;
    const v = window.setTimeout(() => Q(null), 200);
    return () => window.clearTimeout(v);
  }, [R]);
  const J = R == null ? e : /* @__PURE__ */ Y("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ d("span", { "aria-hidden": !0, className: `ui-icon-roll-out${o === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: R }, `out:${N.sig}`),
    /* @__PURE__ */ d("span", { className: `ui-icon-roll-in${o === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${C}`)
  ] });
  return g ? /* @__PURE__ */ Y(nt, { children: [
    k ? /* @__PURE__ */ d("span", { "data-kit-icon": !0, className: `grid min-w-0 ${xi}${m} ${b ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ d("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: J }) }) : /* @__PURE__ */ d("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: J }),
    /* @__PURE__ */ d("span", { "data-kit-label": !0, className: `grid min-w-0 ${xi}${m} ${S ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${a}`}`, children: /* @__PURE__ */ d("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ d(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${S ? "opacity-100" : `opacity-0 ${p}`} ${k ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${f ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${S ? "pl-0!" : ""}` : ""}`,
        style: k ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: s ? /* @__PURE__ */ Y("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ d("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: s }),
          /* @__PURE__ */ d("span", { className: "col-start-1 row-start-1", children: u })
        ] }) : u
      }
    ) }) })
  ] }) : /* @__PURE__ */ d(nt, { children: u });
}
const ua = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Yn({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: s = !1,
  size: o = "default",
  revealOnHover: l = !1,
  keepLabelOnActive: u = !1,
  reserveLabel: g,
  iconRoll: f = "up",
  icon: m,
  collapse: a = !1,
  iconWithLabel: h = !0,
  touchReveal: p = !0,
  className: k = "",
  type: y = "button",
  children: S,
  onClick: b,
  onPointerDown: C,
  onPointerUp: N,
  onPointerCancel: U,
  disabled: R,
  ...Q
}) {
  const J = gn(), v = t ?? (J == null ? void 0 : J.mode) ?? "light", $ = n ?? bs(J), x = qn({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), P = qn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), A = qn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), W = "", B = "", z = `${l ? "ui-reveal " : ""}ui-press ui-focus-fill inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, V = "rounded", G = "rounded-[var(--ui-radius-btn)]", te = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900 focus-visible:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200 focus-visible:text-zinc-200"
    }
  }, _ = {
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
  }, Le = { base: `${B} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] focus-visible:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] focus-visible:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ne = {
    light: {
      subtle: { base: `${W} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${B} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Le,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${W} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${W} text-rose-600 hover:bg-rose-50 focus-visible:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${W} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-200 focus-visible:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${B} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] focus-visible:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Le,
      outline: {
        base: `${W} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100 focus-visible:bg-[var(--ui-btn-hover-bg)] focus-visible:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${W} text-red-400 hover:bg-rose-950/40 focus-visible:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, de = Q["data-state"] === "open", we = Ne[v][e], He = e === "primary" || e === "solid" ? P : e.startsWith("tab") ? A : x, Ye = rt ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, ze = ge(6, 8, mt()), re = ge(28, 40, mt()), xe = $ === "emerald" ? "emerald" : $ ? "blue" : null, Me = n === "emerald" ? "emerald" : n ? "blue" : (J == null ? void 0 : J.identityAccent) ?? "zinc", oe = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", ht = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Ke;
  if (e === "tab") {
    const j = te[v];
    Ke = `${V} ${r ? xe ? _[xe].active : j.active : xe ? _[xe][v === "light" ? "inactiveLight" : "inactiveDark"] : j.inactive}`;
  } else if (e === "tab-header") {
    const j = xe ? r ? D[xe].active : D[xe].inactive : r ? ie.active : ie.inactive;
    Ke = `${V} ${j} ${de ? xe ? D[xe].open : ie.open : ""}`;
  } else
    Ke = `${G} ${we.base} ${de ? we.open : ""}`, r && (Ke = `${Ke} ${i === "neutral" ? oe : ht[i]}`);
  const F = !!m && !s, me = s ? { width: re, height: re, padding: 0, gap: 0 } : o === "minimal" ? { ...Ye, gap: F ? 0 : ze } : { ...He, gap: F ? 0 : ze }, ce = wr(() => {
  }, R);
  return /* @__PURE__ */ d(
    "button",
    {
      type: y,
      "data-mode": v,
      "data-accent": J == null ? void 0 : J.accent,
      "data-surface": J == null ? void 0 : J.surface,
      "data-identity-accent": Me,
      className: `${z} ${s ? "justify-center" : ""} ${F ? "group" : ""} ${Ke} ${k}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: me,
      disabled: R,
      onPointerDown: (j) => {
        ce.onPointerDown(j), C == null || C(j);
      },
      onPointerUp: (j) => {
        ce.onPointerUp(j), N == null || N(j);
      },
      onPointerCancel: (j) => {
        ce.onPointerCancel(), U == null || U(j);
      },
      onClick: (j) => b == null ? void 0 : b(j),
      ...Q,
      children: s ? S : /* @__PURE__ */ d(
        Ls,
        {
          icon: m,
          collapse: a,
          iconWithLabel: h,
          coarseReveal: p,
          active: r && (e.startsWith("tab") || u),
          gap: ze,
          reserve: g,
          roll: f,
          children: S
        }
      )
    }
  );
}
function hr({
  checked: e,
  indeterminate: t = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: s = ""
}) {
  const o = mt(), l = i ?? ge(14, 18, o);
  return r === "check" ? /* @__PURE__ */ d(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ d(Co, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ d(mr, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ d(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ d(no, { checked: e, indeterminate: t, size: l })
    }
  );
}
function ro({
  count: e,
  max: t,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: s = !0,
  theme: o,
  className: l = ""
}) {
  const u = mt(), g = ge(10, 14, u), f = ge(6, 9, u), m = ge(11, 13, u), a = o === "light" ? "light" : "dark", h = o === "emerald" ? "emerald" : o === "blue" ? !0 : void 0, p = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ Y(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${l}`,
      style: {
        padding: `${f}px ${g}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ Y(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: m },
            children: [
              p,
              n > 0 && /* @__PURE__ */ Y("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        s && /* @__PURE__ */ d(
          Yn,
          {
            variant: "subtle",
            size: "minimal",
            theme: a,
            cloud: h,
            onMouseDown: (k) => k.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ d(
          Yn,
          {
            variant: "primary",
            size: "minimal",
            theme: a,
            cloud: h,
            onMouseDown: (k) => k.preventDefault(),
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
function Pr(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function io(e) {
  return e.pointerType !== "touch";
}
class Ks {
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
    this.coords.set(Pr(t), { x: t.clientX, y: t.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(t) {
    this.coords.delete(Pr(t));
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
    if (!io(t)) return !1;
    const n = Pr(t), r = { x: t.clientX, y: t.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
    return s !== 0 || o !== 0;
  }
}
const Cn = /* @__PURE__ */ new WeakMap(), Xr = /* @__PURE__ */ new WeakMap();
function zs(e) {
  const t = new Ks(), n = Xr.get(e);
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
  const n = zs(e);
  return Cn.set(e, n), n;
}
function Fs(e) {
  const t = Cn.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), Cn.delete(e), Xr.delete(e)));
}
function oo(e, t) {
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
function xr(e, t) {
  ue(() => {
    if (e)
      return Os(e), () => Fs(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  ue(() => {
    !e || n === void 0 || r === void 0 || oo(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function kr(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !io(t)) return !1;
  const i = Cn.get(r);
  if (i) return i.guard.acceptsMove(e);
  const s = typeof t.movementX == "number" ? t.movementX : 0, o = typeof t.movementY == "number" ? t.movementY : 0;
  return s !== 0 || o !== 0;
}
function Hs(e) {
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
function _s(e) {
  const t = Hs(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, i = r + t.clientHeight, s = e.getBoundingClientRect();
  return s.top < r - 0.5 || s.bottom > i + 0.5;
}
function Ur(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && _s(n) && e.preventDefault();
}
const Bs = 100;
let Tn = null;
function qs(e) {
  Tn && Tn !== e && Tn(), Tn = e;
}
function ki(e) {
  Tn === e && (Tn = null);
}
function Vs(e, t) {
  if (!t || !Lt.isValidElement(e)) return {};
  const n = e.props;
  if (n["aria-label"] || n.title) return {};
  const r = n.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((o) => typeof o == "string" && o.trim().length > 0) : !1) return {};
  const s = t.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return s ? { "aria-label": s } : {};
}
const js = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left"
}, Ws = ({
  content: e,
  children: t,
  placement: n = "top"
}) => {
  const r = mt(), i = ge(10, 12, r), s = ge(6, 6, r), o = ge(10, 12, r), l = { padding: `${s}px ${i}px`, fontSize: o }, u = Qn(), g = Hr(), [f, m] = ae(!1), [a, h] = ae(null), [p, k] = ae(!1), y = T(null), S = T(null), b = T(null), C = T(null), N = T(!1), U = T(!1);
  ue(() => {
    k(!0);
  }, []);
  const R = () => {
    C.current && (clearTimeout(C.current), C.current = null);
  }, Q = T(null);
  Q.current || (Q.current = () => {
    R(), N.current = !1, U.current = !1, m(!1), h(null), ki(Q.current);
  });
  const J = Q.current, v = () => {
    R(), m(!0), qs(J);
  }, $ = () => {
    R(), C.current = setTimeout(() => {
      C.current = null, !N.current && !U.current && J();
    }, Bs);
  };
  ue(() => () => {
    C.current && clearTimeout(C.current), ki(J);
  }, [J]), ue(() => {
    const z = y.current, V = S.current, G = b.current;
    if (!f || !z || !V || !G) return;
    let te = 0;
    const _ = Oo(z, V, () => {
      const ie = ++te;
      Mi(z, V, {
        strategy: "fixed",
        placement: n,
        middleware: [
          Pi(8),
          Ri({ padding: 8, fallbackPlacements: [js[n]] }),
          Ii({ padding: 8 }),
          Fo({ element: G, padding: 4 })
        ]
      }).then(({ x: D, y: Le, placement: Ne, middlewareData: de }) => {
        var He, Ye;
        if (ie !== te) return;
        const we = Ne.split("-")[0];
        h({ x: D, y: Le, side: we, arrowX: (He = de.arrow) == null ? void 0 : He.x, arrowY: (Ye = de.arrow) == null ? void 0 : Ye.y });
      });
    });
    return () => {
      te++, _();
    };
  }, [f, p, u, n]);
  const x = a ? a.side === "top" ? { top: "100%", left: a.arrowX, borderTopColor: "var(--ui-tooltip-bg)" } : a.side === "bottom" ? { bottom: "100%", left: a.arrowX, borderBottomColor: "var(--ui-tooltip-bg)" } : a.side === "left" ? { left: "100%", top: a.arrowY, borderLeftColor: "var(--ui-tooltip-bg)" } : { right: "100%", top: a.arrowY, borderRightColor: "var(--ui-tooltip-bg)" } : {};
  ue(() => {
    var G;
    if (!f) return;
    const z = ((G = y.current) == null ? void 0 : G.ownerDocument) ?? document, V = (te) => {
      var ie, D;
      const _ = te.target;
      _ && ((ie = y.current) != null && ie.contains(_) || (D = S.current) != null && D.contains(_) || J());
    };
    return z.addEventListener("pointerdown", V, !0), () => z.removeEventListener("pointerdown", V, !0);
  }, [f, J]);
  const P = Vs(t, e), A = Lt.isValidElement(t) ? t.props : null, W = e && Object.keys(P).length === 0 && !(A != null && A["aria-describedby"]) ? { "aria-describedby": g } : {}, B = Lt.isValidElement(t) ? Lt.cloneElement(t, { ...P, ...W }) : t;
  return /* @__PURE__ */ Y(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        N.current = !0, v();
      },
      onMouseLeave: () => {
        N.current = !1, U.current = !1, $();
      },
      onFocusCapture: (z) => {
        z.target !== z.currentTarget && (U.current = !0, v());
      },
      onBlurCapture: (z) => {
        z.relatedTarget && z.currentTarget.contains(z.relatedTarget) || (U.current = !1, $());
      },
      onKeyDown: (z) => {
        z.key !== "Escape" || z.defaultPrevented || J();
      },
      children: [
        B,
        p && _r(
          /* @__PURE__ */ Y(
            "div",
            {
              ref: S,
              id: g,
              role: "tooltip",
              hidden: !f,
              "data-mode": "dark",
              className: "ui-tooltip fixed rounded shadow-xl leading-relaxed border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: {
                ...l,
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
                /* @__PURE__ */ d("div", { ref: b, className: "absolute border-4 border-transparent", style: x })
              ]
            }
          ),
          u ?? document.body
        )
      ]
    }
  );
}, Qr = tn("dark"), so = () => en(Qr), Jr = tn({ "data-theme": "dark" }), Ys = () => en(Jr);
function Zr() {
  const e = mt();
  return {
    padding: `${ge(8, 12, e)}px ${ge(12, 16, e)}px`,
    fontSize: `${ge(12, 14, e)}px`,
    lineHeight: `${ge(18, 22, e)}px`
  };
}
function Gs() {
  const e = mt();
  return {
    paddingLeft: `${ge(12, 16, e) + ge(10, 14, e)}px`
  };
}
function co() {
  const e = mt();
  return {
    padding: `${ge(6, 9, e)}px ${ge(12, 16, e)}px ${ge(2, 3, e)}px`,
    fontSize: `${ge(10, 11, e)}px`,
    lineHeight: `${ge(14, 16, e)}px`
  };
}
const Xs = (e) => e ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", Si = (e) => e ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Us = (e) => e ? "text-xs" : "text-[10px]";
function ei(e) {
  const t = rt && Br() > 0;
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
    headerPad: Si(t),
    headerText: `${Si(t)} font-semibold uppercase tracking-wider ${Us(t)} ui-label`,
    // Item padding
    itemPad: Xs(t),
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
function ao(e) {
  const t = [];
  return Lt.Children.forEach(e, (n) => {
    if (typeof n == "string" || typeof n == "number")
      t.push(String(n));
    else if (Lt.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && t.push(String(r));
    }
  }), t.join(" ").trim();
}
const ti = tn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), Sr = tn(null), ni = () => en(Sr), lo = tn({ query: "", setQuery: () => {
} }), Qs = () => en(lo), uo = tn(null), Js = () => en(uo), Zs = () => !0;
function ri(e) {
  const t = T([]), [n, r] = ae(-1), [i, s] = ae(!1), [o, l] = ae(0), u = se((p) => (t.current = [...t.current, p], l((k) => k + 1), () => {
    t.current = t.current.filter((k) => k !== p), l((k) => k + 1);
  }), []), g = T(-1), f = T(!1), m = se((p, k) => {
    const y = k === "pointer";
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
    register: u,
    setHighlighted: m,
    pointerLeave: a
  }), [n, i, o, u, m, a, e]);
}
function ec(e) {
  const t = ni(), n = T(t);
  n.current = t;
  const r = T(null);
  ue(() => {
    var g, f;
    const u = { label: e.label(), activate: e.activate, group: ((g = e.group) == null ? void 0 : g.trim()) || void 0, itemId: e.itemId };
    return r.current = u, (f = n.current) == null ? void 0 : f.register(u);
  }, []);
  const i = t && r.current ? t.items.indexOf(r.current) : -1, s = !!t && !e.disabled && i >= 0 && i === t.highlightedIndex;
  return { api: t, myIndex: i, highlighted: s, setPointer: (u) => {
    !e.disabled && t && u >= 0 && t.setHighlighted(u, "pointer");
  }, pointerMove: (u) => {
    !e.disabled && t && i >= 0 && kr(u.nativeEvent) && t.setHighlighted(i, "pointer");
  } };
}
function ii(e, t, n, r) {
  const i = T(-1);
  i.current = t.highlightedIndex;
  const s = T(t);
  s.current = t;
  const o = T(e);
  o.current = e;
  const l = T(r);
  l.current = r;
  const u = T({ text: "", time: 0 }), g = T(!1);
  g.current || (g.current = !0, n.current = (f) => {
    var k, y, S, b, C, N;
    if (!o.current) return;
    const m = (k = l.current) == null ? void 0 : k.onSelectAll;
    if (m && (f.metaKey || f.ctrlKey) && f.key.toLowerCase() === "a") {
      f.preventDefault(), f.stopImmediatePropagation(), m();
      return;
    }
    const a = f.target;
    if (!!a && !!a.closest("input, textarea, [contenteditable]") && (f.key.length === 1 || f.key === "Enter" || f.key === "Escape")) {
      const U = (S = (y = l.current) == null ? void 0 : y.onFieldKey) == null ? void 0 : S.call(y, f);
      (!!((b = l.current) != null && b.onFieldKey) || s.current.items.length > 0) && (f.stopImmediatePropagation(), U && f.preventDefault());
      return;
    }
    const p = s.current.items;
    if (p.length !== 0) {
      if (f.key === "ArrowDown" || f.key === "ArrowUp") {
        f.preventDefault(), f.stopImmediatePropagation();
        const U = f.key === "ArrowDown" ? 1 : -1, R = (i.current + U + p.length) % p.length;
        s.current.setHighlighted(R, "keyboard");
      } else if (f.key === "ArrowRight") {
        f.preventDefault(), f.stopImmediatePropagation();
        const U = i.current;
        U >= 0 && U < p.length && p[U].submenu && p[U].activate();
      } else if (f.key === "ArrowLeft")
        f.preventDefault(), f.stopImmediatePropagation(), (N = (C = l.current) == null ? void 0 : C.onCloseSub) == null || N.call(C);
      else if (f.key === "Enter" || f.key === " ") {
        f.preventDefault(), f.stopImmediatePropagation();
        const U = i.current;
        U >= 0 && U < p.length && p[U].activate();
      } else if (f.key.length === 1 && !f.ctrlKey && !f.metaKey && !f.altKey) {
        f.preventDefault(), f.stopImmediatePropagation();
        const U = Date.now(), R = (U - u.current.time > 500 ? "" : u.current.text) + f.key.toLowerCase();
        if (u.current = { text: R, time: U }, !R) return;
        const Q = i.current + 1;
        for (let J = 0; J < p.length; J++) {
          const v = (Q + J) % p.length;
          if (p[v].label.toLowerCase().startsWith(R)) {
            s.current.setHighlighted(v, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function oi(e, t, n, r, i, s, o) {
  const l = T(t);
  l.current = t;
  const u = T(e);
  u.current = e;
  const g = T(i);
  g.current = i;
  const f = T(o == null ? void 0 : o.ignoreFields);
  f.current = o == null ? void 0 : o.ignoreFields;
  const m = T(o == null ? void 0 : o.selectAll);
  m.current = o == null ? void 0 : o.selectAll;
  const a = T(!1);
  a.current || (a.current = !0, s.current = (h) => {
    if (!u.current || g.current) return;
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
    l.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), n.current(h));
  });
}
function si(e, t) {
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
function tc({
  open: e,
  onClose: t,
  onOpenChange: n,
  trigger: r,
  align: i = "left",
  width: s,
  theme: o,
  children: l,
  morph: u = !0,
  contentClassName: g,
  maxMenuHeight: f,
  initialHighlightIndex: m,
  searchable: a = !1,
  searchPlaceholder: h,
  searchIcon: p,
  searchFilter: k,
  searchValue: y,
  onSearchValueChange: S,
  multiple: b,
  onEscapeKeyDown: C
}) {
  const N = gn(), U = Ui(o, N), R = U.theme, [Q, J] = ae([]), [v, $] = ae(null), x = Qn(), P = br();
  xr(P);
  const A = T(null), W = T(null), B = T(e);
  B.current = e;
  const [z, V] = ae(e), [G, te] = ae(""), _ = a && y !== void 0, ie = _ ? y : G, D = _ ? S ?? (() => {
  }) : te, Le = T(y ?? "");
  ue(() => {
    e || (Le.current = y ?? "");
  }, [e, y]);
  const Ne = _ && ie === Le.current ? "" : ie, de = Hr(), we = T(null), He = mt(), Ye = {
    padding: `${ge(8, 12, He)}px ${ge(12, 16, He)}px`,
    fontSize: `${ge(12, 14, He)}px`
  }, [ze, re] = ae(0), xe = a && !_;
  ue(() => {
    var Fe;
    if (!xe || !e) return;
    const M = (Fe = W.current) == null ? void 0 : Fe.querySelector("[data-menu-items]");
    if (!M) return;
    const H = () => re(M.offsetWidth - M.clientWidth);
    H();
    const fe = new ResizeObserver(H);
    return fe.observe(M), () => fe.disconnect();
  }, [e, xe, ie]);
  const Me = We(() => {
    if (!a) return;
    const M = Ne.trim().toLowerCase();
    return M ? (H) => {
      var fe;
      return k ? k(M, H.label, H.group) : H.label.toLowerCase().includes(M) || (((fe = H.group) == null ? void 0 : fe.toLowerCase().includes(M)) ?? !1);
    } : Zs;
  }, [Ne, a, k]), oe = ri(Me), ht = a && Ne.trim() !== "" && oe.items.length === 0, Ke = !!b, F = xe || Ke, me = oe.allItems.map((M) => M.itemId).filter((M) => !!M), ce = oe.items.map((M) => M.itemId).filter((M) => !!M), j = Zi({
    mode: "draft",
    selectedIds: (b == null ? void 0 : b.selectedIds) ?? to,
    itemIds: me,
    visibleIds: ce,
    max: b == null ? void 0 : b.max,
    disabledIds: b == null ? void 0 : b.disabledIds,
    indicator: b == null ? void 0 : b.indicator,
    onCommit: b == null ? void 0 : b.onCommit
  }), ve = T(j.reset);
  ve.current = j.reset;
  const L = typeof (b == null ? void 0 : b.commitLabel) == "function" ? b.commitLabel(j.count) : (b == null ? void 0 : b.commitLabel) ?? `Select ${j.count}`;
  ue(() => {
    if (e)
      return V(!0), _ || te(""), oe.setHighlighted(m ?? -1, "keyboard"), ve.current(), Bi(() => {
        n == null || n(!1), t == null || t();
      });
    J([]);
  }, [e, m, n, t]), ue(() => {
    if (!e || !P) return;
    const M = (H) => {
      if (H.pointerType !== "touch") return;
      const fe = H.target;
      fe && (W.current && W.current.contains(fe) || A.current && A.current.contains(fe) || fe instanceof Element && fe.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), t == null || t()));
    };
    return P.addEventListener("pointerdown", M, { capture: !0 }), () => P.removeEventListener("pointerdown", M, { capture: !0 });
  }, [e, P, n, t]);
  const q = se(() => {
    const M = A.current;
    if (!M || !M.isConnected) return null;
    const H = M.getBoundingClientRect();
    return { left: H.left, top: H.top, width: H.width, height: H.height };
  }, []), le = Jn({
    visible: e,
    morph: u,
    anchor: q,
    onClosed: () => V(!1)
  }), Z = T(() => {
  }), ee = T(() => {
  }), ye = T(() => {
  }), Xe = se((M) => {
    if (M.key === "Enter") {
      if (Wt(M)) return !0;
      const H = oe.highlightedIndex, fe = oe.items[H >= 0 ? H : 0];
      return fe == null || fe.activate(), !0;
    }
    return M.key === "Escape" ? (n == null || n(!1), t == null || t(), !0) : !1;
  }, [oe, n, t]);
  ii(e && Q.length === 0, oe, Z, {
    onFieldKey: Xe,
    onSelectAll: Ke ? () => j.setAll(!0) : void 0
  }), si(e, ee), oi(e, oe, Z, W, Q.length > 0, ye, {
    ignoreFields: _,
    selectAll: Ke
  });
  const _e = T(null), Be = se((M) => {
    var H;
    if (M) {
      M.addEventListener("keydown", Z.current, { capture: !0 }), M.addEventListener("wheel", ee.current, { passive: !1 });
      const fe = M.ownerDocument;
      _e.current = fe, fe.addEventListener("keydown", ye.current, { capture: !0 }), vn(!0);
    } else
      (H = _e.current) == null || H.removeEventListener("keydown", ye.current, { capture: !0 }), _e.current = null, vn(!1);
    W.current = M, le(M);
  }, [le]), [Ce, it] = ae({ top: 0, left: 0, maxH: hs, side: "bottom", ready: !1 }), [lt, kt] = ae(0), [Se, vn] = ae(!1);
  ue(() => {
    e && A.current && kt(A.current.getBoundingClientRect().width);
  }, [e]), Yr({
    anchorRef: A,
    panelRef: W,
    open: e && Se,
    maxHeight: f,
    onPosition: it
  });
  const [Ht, Kt] = ae({ top: !1, bottom: !1 });
  ue(() => {
    if (!e || !Se) {
      Kt((Ge) => Ge.top || Ge.bottom ? { top: !1, bottom: !1 } : Ge);
      return;
    }
    const M = W.current;
    if (!M) return;
    const H = F ? M.querySelector("[data-menu-items]") : M;
    if (!H) return;
    const fe = (Ge, ft) => {
      Kt((Et) => Et.top === Ge && Et.bottom === ft ? Et : { top: Ge, bottom: ft });
    }, Fe = () => {
      fe(
        H.scrollTop > 1,
        H.scrollTop + H.clientHeight < H.scrollHeight - 1
      );
    };
    Fe(), H.addEventListener("scroll", Fe, { passive: !0 });
    const et = typeof ResizeObserver < "u" ? new ResizeObserver(Fe) : null;
    et == null || et.observe(H);
    const be = typeof MutationObserver < "u" ? new MutationObserver(Fe) : null;
    be == null || be.observe(H, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const qe = H.ownerDocument.defaultView;
    return qe == null || qe.addEventListener("resize", Fe), () => {
      H.removeEventListener("scroll", Fe), et == null || et.disconnect(), be == null || be.disconnect(), qe == null || qe.removeEventListener("resize", Fe);
    };
  }, [e, Se, F, Ce.maxH, Ce.ready, Ce.top, Ce.left, G]), ue(() => {
    var M;
    if (Ce.ready && e) {
      if (a) {
        (M = we.current ?? A.current) == null || M.focus();
        return;
      }
      const H = W.current;
      H && H.ownerDocument.activeElement !== H && !H.contains(H.ownerDocument.activeElement) && H.focus();
    }
  }, [Ce.ready, e, a]), ue(() => {
    if (!e || !a) return;
    if (oe.items.length === 0) {
      oe.highlightedIndex !== -1 && oe.setHighlighted(-1, "keyboard");
      return;
    }
    const M = oe.highlightedIndex;
    (M < 0 || M >= oe.items.length) && oe.setHighlighted(0, "keyboard");
  }, [e, ie, a, oe.items.length]), tt(() => {
    var H;
    if (!e || oe.highlightedIndex < 0 || oe.pointerDriven) return;
    const M = (H = W.current) == null ? void 0 : H.querySelector(`[data-ei="${oe.highlightedIndex}"]`);
    ln(M, "nearest");
  }, [e, oe.highlightedIndex, oe.pointerDriven]);
  const Mt = se((M) => {
    if (!(!M && !B.current)) {
      if (!M && Oe.current) {
        if (_) return;
        pt.current = !0;
      }
      n ? n(M) : M || t == null || t();
    }
  }, [n, t]), St = T(z);
  St.current = z;
  const Oe = T(!1), pt = T(!1), ut = se(() => {
    if (!B.current && St.current) {
      if (pt.current) {
        pt.current = !1, Oe.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), ot = Lt.isValidElement(r) ? r : null, qt = T(!1), Ue = se(() => {
    const M = A.current;
    M && (qt.current = !0, M.focus(), setTimeout(() => {
      qt.current = !1;
    }, 0));
  }, []), _t = ot ? Lt.cloneElement(ot, {
    ref: (M) => {
      A.current = M;
      const H = ot.props.ref;
      typeof H == "function" ? H(M) : H && (H.current = M);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ..._ ? { type: ot.props.type ?? "text" } : {},
    ..._ ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": e ? `${de}-content` : void 0,
      "aria-activedescendant": e && oe.highlightedIndex >= 0 ? `${de}-opt-${oe.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (M) => {
      var H, fe;
      (fe = (H = ot.props).onPointerDownCapture) == null || fe.call(H, M), Oe.current = !0, pt.current = !1, setTimeout(() => {
        Oe.current = !1;
      }, 0);
    },
    onPointerDown: (M) => {
      var H, fe, Fe;
      if ((fe = (H = ot.props).onPointerDown) == null || fe.call(H, M), oo(((Fe = M.currentTarget) == null ? void 0 : Fe.ownerDocument) ?? P, M), _) {
        M.preventDefault();
        const et = B.current;
        et || n == null || n(!0);
        const be = A.current;
        be == null || be.focus(), !et && be instanceof HTMLInputElement && be.select();
      } else !B.current && St.current && !pt.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (M) => {
      var H, fe;
      (fe = (H = ot.props).onKeyDownCapture) == null || fe.call(H, M), _ && M.key === " " && M.stopPropagation();
    },
    onClick: (M) => {
      var H, fe;
      (fe = (H = ot.props).onClick) == null || fe.call(H, M), ut();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (M) => {
      var H, fe;
      if (qt.current) {
        qt.current = !1;
        return;
      }
      (fe = (H = ot.props).onFocus) == null || fe.call(H, M);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (M) => {
      var fe, Fe, et, be;
      if ((Fe = (fe = ot.props).onBlur) == null || Fe.call(fe, M), !_ || !B.current) return;
      const H = M.relatedTarget;
      H && ((et = W.current) != null && et.contains(H) || (be = A.current) != null && be.contains(H)) || setTimeout(() => {
        var ft;
        const qe = A.current;
        if (!qe || !B.current) return;
        const Ge = qe.ownerDocument.activeElement;
        Ge && (qe.contains(Ge) || (ft = W.current) != null && ft.contains(Ge)) || (n == null || n(!1), t == null || t());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (M) => {
      var H, fe;
      if ((fe = (H = ot.props).onKeyDown) == null || fe.call(H, M), !(!_ || !B.current)) {
        if (M.key === "ArrowDown" || M.key === "ArrowUp") {
          M.preventDefault();
          const Fe = oe.items;
          if (Fe.length === 0) return;
          const et = M.key === "ArrowDown" ? 1 : -1, be = (oe.highlightedIndex + et + Fe.length) % Fe.length;
          oe.setHighlighted(be, "keyboard");
        } else if (M.key === "Enter") {
          if (M.preventDefault(), Wt(M)) return;
          const Fe = oe.highlightedIndex, et = oe.items[Fe >= 0 ? Fe : 0];
          et == null || et.activate();
        }
      }
    }
  }) : r, $t = /* @__PURE__ */ Y("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ Y("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Ne.trim(),
      "”"
    ] }),
    /* @__PURE__ */ d("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Pt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${F ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return ue(() => {
    if (!e || !Se) return;
    const M = W.current;
    if (!M) return;
    const H = M.querySelector("[data-menu-items]") ?? M;
    return Gr(H);
  }, [e, Se, F]), /* @__PURE__ */ Y(Ie.Root, { open: e || z, onOpenChange: Mt, modal: !1, children: [
    /* @__PURE__ */ d(Ie.Trigger, { asChild: !0, children: _t }),
    /* @__PURE__ */ d(Ie.Portal, { container: x ?? void 0, children: /* @__PURE__ */ d(Qr.Provider, { value: R, children: /* @__PURE__ */ d(Jr.Provider, { value: U.attrs, children: /* @__PURE__ */ d(ti.Provider, { value: { chain: Q, setChain: J, morph: u, keyboardOpened: v, setKeyboardOpened: $ }, children: /* @__PURE__ */ d(Sr.Provider, { value: oe, children: /* @__PURE__ */ d(lo.Provider, { value: { query: ie, setQuery: D }, children: /* @__PURE__ */ d(eo.Provider, { value: Ke ? j : null, children: /* @__PURE__ */ d(uo.Provider, { value: de, children: /* @__PURE__ */ Y(
      Ie.Content,
      {
        id: `${de}-content`,
        ref: Be,
        onEscapeKeyDown: C,
        onPointerMoveCapture: Ur,
        tabIndex: _ ? void 0 : -1,
        ...U.attrs,
        "data-ui-fixed": !0,
        className: `${Pt} ${s || ""} ${g || ""}`,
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
        onPointerDownOutside: (M) => {
          const H = M.target;
          H != null && H.closest('[role="menu"], [data-radix-menu-content]') && M.preventDefault(), H && A.current && A.current.contains(H) && M.preventDefault();
        },
        onInteractOutside: (M) => {
          M.type === "dismissableLayer.focusOutside" && Q.length > 0 && M.preventDefault();
        },
        onFocusCapture: _ ? (M) => {
          M.target === M.currentTarget && (M.stopPropagation(), Ue());
        } : void 0,
        onFocusOutside: _ ? (M) => {
          var fe;
          const H = M.target;
          H && (H === A.current || (fe = A.current) != null && fe.contains(H)) && M.preventDefault();
        } : void 0,
        onCloseAutoFocus: _ ? (M) => {
          M.preventDefault(), Ue();
        } : void 0,
        children: [
          xe && /* @__PURE__ */ d("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: ze }, children: /* @__PURE__ */ Y("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Ye, children: [
            p !== null && /* @__PURE__ */ d("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: p === void 0 ? /* @__PURE__ */ d(lr, {}) : p }),
            /* @__PURE__ */ d(
              "input",
              {
                ref: we,
                value: ie,
                onChange: (M) => D(M.target.value),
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
                onPointerDown: (M) => M.stopPropagation(),
                onClick: () => {
                  var M;
                  D(""), (M = we.current) == null || M.focus();
                },
                children: /* @__PURE__ */ d(Xn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ d("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          F ? /* @__PURE__ */ Y("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ d(ar, { edge: "top", show: Ht.top }),
            l,
            ht && $t,
            /* @__PURE__ */ d(ar, { edge: "bottom", show: Ht.bottom })
          ] }) : /* @__PURE__ */ Y(nt, { children: [
            /* @__PURE__ */ d(ar, { edge: "top", show: Ht.top }),
            l,
            ht && $t,
            /* @__PURE__ */ d(ar, { edge: "bottom", show: Ht.bottom })
          ] }),
          Ke && (b == null ? void 0 : b.footer) !== !1 && /* @__PURE__ */ d(
            ro,
            {
              count: j.count,
              max: b == null ? void 0 : b.max,
              hiddenCount: (b == null ? void 0 : b.hiddenNote) === !1 ? 0 : j.hiddenCount,
              clear: (b == null ? void 0 : b.clear) !== !1,
              theme: R,
              onClear: j.clear,
              hero: {
                label: L,
                onClick: () => {
                  j.commit(), Mt(!1);
                },
                disabled: j.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function nc({
  item: e,
  isActive: t,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: s,
  d: o
}) {
  const l = wr(() => s(e.id));
  return /* @__PURE__ */ d(
    Ie.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${o.rowText} ${t ? "" : o.rowTextHover}`,
      onSelect: (u) => {
        if (l.takeGhost()) {
          u.preventDefault();
          return;
        }
        if (l.suppressSelect()) {
          i || u.preventDefault();
          return;
        }
        i || u.preventDefault(), s(e.id);
      },
      onClick: l.onClick,
      onPointerDown: l.onPointerDown,
      onPointerUp: l.onPointerUp,
      onPointerCancel: l.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ d("span", { className: `truncate ${t ? o.rowActiveText : ""}`, children: r ? r(e) : e.name })
    }
  );
}
function da({
  open: e,
  onClose: t,
  items: n,
  activeId: r,
  onSelect: i,
  onRename: s,
  onDuplicate: o,
  onDelete: l,
  onCreate: u,
  onImport: g,
  onExport: f,
  onReset: m,
  onTrash: a,
  closeOnSelect: h,
  readOnly: p = !1,
  theme: k,
  align: y,
  label: S,
  header: b,
  itemLabel: C,
  trigger: N,
  minItems: U = 1,
  itemRender: R,
  morph: Q = !0,
  contentClassName: J,
  itemActions: v,
  footerActions: $
}) {
  const x = ei(), P = Zr(), [A, W] = ae(null), [B, z] = ae(""), [V, G] = ae(null), te = T(B);
  te.current = B;
  const _ = T(null), ie = T(null), [D, Le] = ae(null), Ne = se((F) => {
    ie.current = F, Le(F);
  }, []), de = Qi({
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
      const j = ce.target;
      if (j && j.closest("input, textarea, [contenteditable]")) {
        if (A && j === _.current)
          if (ce.key === "Enter") {
            if (ce.preventDefault(), ce.stopImmediatePropagation(), Wt(ce)) return;
            He();
          } else ce.key === "Escape" && (ce.preventDefault(), ce.stopImmediatePropagation(), Ye());
        return;
      }
      const ve = (ee = ie.current) == null ? void 0 : ee.closest(".ui-menu");
      if (!ve || !ve.contains(ce.target)) return;
      const L = ve.ownerDocument, q = [...ve.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], le = [...ve.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Z = [...q, ...le];
      if (ce.key === "ArrowDown" || ce.key === "ArrowUp") {
        ce.preventDefault(), ce.stopImmediatePropagation();
        const Xe = L.activeElement;
        let _e = Xe ? Z.indexOf(Xe) : -1;
        if (_e < 0 && Xe) {
          const lt = Xe.closest("[data-im-row]"), kt = lt == null ? void 0 : lt.querySelector('[role="menuitem"]:first-child');
          kt && (_e = q.indexOf(kt));
        }
        const Be = ce.key === "ArrowDown" ? 1 : -1, Ce = _e < 0 ? Be === 1 ? 0 : Z.length - 1 : (_e + Be + Z.length) % Z.length, it = Z[Ce];
        it == null || it.focus({ preventScroll: !0 }), ln((it == null ? void 0 : it.closest("[data-im-row]")) ?? it, "nearest", ie.current);
        return;
      }
      if (ce.key === "ArrowLeft" || ce.key === "ArrowRight") {
        const Xe = L.activeElement, _e = Xe == null ? void 0 : Xe.closest("[data-im-row]");
        if (!_e) return;
        ce.preventDefault(), ce.stopImmediatePropagation();
        const Be = [..._e.querySelectorAll('[role="menuitem"]')].slice(1);
        if (Be.length === 0) return;
        const Ce = Xe && _e.contains(Xe) ? Be.indexOf(Xe) : -1, it = ce.key === "ArrowRight" ? 1 : -1, lt = Ce < 0 ? 0 : (Ce + it + Be.length) % Be.length;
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
      const ve = _.current;
      ve && (ve.focus(), ve.select());
    });
    let ce = 0;
    const j = window.setInterval(() => {
      const ve = _.current;
      if (ce++, !ve || ce > 12) {
        clearInterval(j);
        return;
      }
      ve.ownerDocument.activeElement !== ve && (ve.focus(), ve.select());
    }, 50);
    return () => {
      cancelAnimationFrame(me), clearInterval(j);
    };
  }, [A]), ue(() => {
    if (A) {
      const F = n.find((me) => me.id === A);
      F && !B && z(F.name);
    }
  }, [A, n]);
  const we = (F, me) => {
    G(null), W(F), z(me);
  }, He = () => {
    if (!A) return;
    const F = te.current.trim(), me = n.some((j) => j.id === A);
    if (!F) {
      if (!me) {
        const j = s(A, F);
        if (typeof j == "string" && j) {
          G(j);
          return;
        }
      }
      W(null), z(""), G(null);
      return;
    }
    const ce = s(A, F);
    if (typeof ce == "string" && ce) {
      G(ce);
      return;
    }
    G(null), W(null), z("");
  }, Ye = () => {
    W(null), z(""), G(null);
  }, ze = C || b.replace(/S$/, "").replace(/s$/, ""), re = () => {
    W(null), z(""), G(null), t(!1);
  }, xe = () => {
    if (!u) return;
    const F = u();
    if (!F) return;
    const me = typeof F == "string" ? F : F.id, ce = typeof F == "string" ? "" : F.name ?? "";
    me && we(me, ce);
  }, Me = !!A && !n.some((F) => F.id === A), oe = `new ${ze}`, ht = (F, me) => /* @__PURE__ */ Y(nt, { children: [
    /* @__PURE__ */ d("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ d(
      "input",
      {
        ref: _,
        autoFocus: !0,
        value: B,
        "aria-label": F ? `Name new ${ze}` : `Rename ${me}`,
        onChange: (ce) => {
          z(ce.target.value), V && G(null);
        },
        onKeyDown: (ce) => {
          if (ce.key === "Enter") {
            if (ce.preventDefault(), ce.stopPropagation(), Wt(ce)) return;
            He();
          }
          ce.key === "Escape" && (ce.preventDefault(), ce.stopPropagation(), Ye());
        },
        className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
        style: F ? {
          ...P,
          lineHeight: rt && Br() > 0 ? "20px" : "16px",
          ...rt ? { fontSize: "max(16px, 1rem)" } : {}
        } : rt ? { ...P, fontSize: "max(16px, 1rem)" } : P
      }
    ) }),
    /* @__PURE__ */ d(
      Ie.Item,
      {
        "aria-label": F ? `Create ${ze}` : `Confirm rename ${me}`,
        title: F ? `Create ${ze}` : `Confirm rename ${me}`,
        className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${x.editConfirm}`,
        onSelect: (ce) => {
          ce.preventDefault(), He();
        },
        onTouchStart: () => {
        },
        children: /* @__PURE__ */ d(mr, { className: x.btnIcon, "aria-hidden": !0 })
      }
    ),
    /* @__PURE__ */ d(
      Ie.Item,
      {
        "aria-label": F ? `Cancel new ${ze}` : `Cancel rename ${me}`,
        title: F ? `Cancel new ${ze}` : `Cancel rename ${me}`,
        className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${x.editCancel}`,
        onSelect: (ce) => {
          ce.preventDefault(), Ye();
        },
        onTouchStart: () => {
        },
        children: /* @__PURE__ */ d(Xn, { className: x.btnIcon, "aria-hidden": !0 })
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
  return /* @__PURE__ */ Y(
    tc,
    {
      open: e,
      onOpenChange: (F) => {
        if (F)
          W(null), z(""), G(null);
        else {
          const me = !!A && n.some((ce) => ce.id === A);
          A && me && B.trim() && s(A, B.trim()), W(null), z(""), G(null);
        }
        (!F || !p) && t(F);
      },
      width: "w-80",
      theme: k,
      align: y,
      trigger: N,
      morph: Q,
      contentClassName: J,
      onEscapeKeyDown: (F) => {
        const me = F.target;
        A && me && me.closest("input, textarea, [contenteditable]") && F.preventDefault();
      },
      children: [
        /* @__PURE__ */ d("div", { className: `shrink-0 ${x.headerText}`, children: b }),
        /* @__PURE__ */ d("div", { ref: Ne, "data-im-list": !0, onPointerEnter: de.engage, onPointerDown: de.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: n.map((F) => {
          const me = F.id === r, ce = A === F.id, j = F.name.trim() || "item", ve = !!F.builtin, L = (v == null ? void 0 : v(F)) ?? [];
          return /* @__PURE__ */ Y(Lt.Fragment, { children: [
            /* @__PURE__ */ d("div", { "data-im-row": F.id, "data-active": me ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${me || ce ? x.rowActiveBg : x.rowHoverBg} ${A && !ce ? "opacity-40 pointer-events-none" : ""}`, children: ce ? ht(!1, j) : /* @__PURE__ */ Y(nt, { children: [
              /* @__PURE__ */ d(
                nc,
                {
                  item: F,
                  isActive: me,
                  itemSize: P,
                  itemRender: R,
                  closeOnSelect: h,
                  onSelect: i,
                  d: x
                }
              ),
              L.map((q, le) => {
                const Z = p || !!q.disabled, ee = ve && le === L.length - 1;
                return /* @__PURE__ */ d("span", { className: "shrink-0 inline-flex", children: /* @__PURE__ */ d(Ws, { content: q.tooltip ?? q.label, children: /* @__PURE__ */ d(
                  Ie.Item,
                  {
                    "aria-label": q.label,
                    "data-im-action": q.id,
                    className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${me ? x.btnActive : x.btnBase}${ee ? " mr-1" : ""}${Z ? ` ${x.btnDisabled}` : ""}`,
                    onSelect: (ye) => {
                      ye.preventDefault(), !Z && (q.onSelect(F), q.closeOnSelect !== !1 && re());
                    },
                    onTouchStart: () => {
                    },
                    disabled: Z,
                    children: q.icon
                  }
                ) }) }, q.id);
              }),
              !ve && /* @__PURE__ */ Y(nt, { children: [
                /* @__PURE__ */ d(
                  Ie.Item,
                  {
                    "aria-label": `Rename ${j}`,
                    title: `Rename ${j}`,
                    className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${me ? x.btnActive : x.btnBase}`,
                    onSelect: (q) => {
                      q.preventDefault(), we(F.id, F.name);
                    },
                    onTouchStart: () => {
                    },
                    disabled: p,
                    children: /* @__PURE__ */ d(Ao, { className: x.btnIcon, "aria-hidden": !0 })
                  }
                ),
                o && /* @__PURE__ */ d(
                  Ie.Item,
                  {
                    "aria-label": `Duplicate ${j}`,
                    title: `Duplicate ${j}`,
                    className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${me ? x.btnActive : x.btnBase}`,
                    onSelect: (q) => {
                      q.preventDefault();
                      const le = o(F.id);
                      le && we(le, `${F.name} Copy`);
                    },
                    onTouchStart: () => {
                    },
                    disabled: p,
                    children: /* @__PURE__ */ d(Mo, { className: x.btnIcon, "aria-hidden": !0 })
                  }
                ),
                /* @__PURE__ */ d(
                  Ie.Item,
                  {
                    "aria-label": `Delete ${j}`,
                    title: `Delete ${j}`,
                    className: `shrink-0 ${x.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= U ? x.btnDisabled : me ? x.btnDangerActive : x.btnDanger}`,
                    onSelect: (q) => {
                      q.preventDefault(), l(F.id);
                    },
                    onTouchStart: () => {
                    },
                    disabled: p || n.length <= U,
                    children: /* @__PURE__ */ d(gi, { className: x.btnIcon, "aria-hidden": !0 })
                  }
                )
              ] })
            ] }) }),
            ce && Ke
          ] }, F.id);
        }) }),
        /* @__PURE__ */ Y("div", { className: "shrink-0", children: [
          m && /* @__PURE__ */ Y(nt, { children: [
            /* @__PURE__ */ d(Ie.Separator, { className: x.separator }),
            /* @__PURE__ */ Y(
              Ie.Item,
              {
                className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
                onSelect: (F) => {
                  F.preventDefault(), m();
                },
                onTouchStart: () => {
                },
                disabled: p,
                children: [
                  /* @__PURE__ */ d(Po, { className: `${x.btnIcon} ${x.icon}` }),
                  "Reset to Default"
                ]
              }
            )
          ] }),
          (u || g || f || a || Me && !u) && /* @__PURE__ */ d(Ie.Separator, { className: x.separator }),
          Me && !u && /* @__PURE__ */ Y(nt, { children: [
            /* @__PURE__ */ d("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: ht(!0, oe) }),
            Ke
          ] }),
          u && (Me ? /* @__PURE__ */ Y(nt, { children: [
            /* @__PURE__ */ d("div", { "data-im-draft-row": !0, className: "scroll-my-4 flex items-center gap-1 rounded", children: ht(!0, oe) }),
            Ke
          ] }) : /* @__PURE__ */ Y(
            Ie.Item,
            {
              className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
              onSelect: (F) => {
                F.preventDefault(), xe();
              },
              onTouchStart: () => {
              },
              disabled: p,
              children: [
                /* @__PURE__ */ d(gr, { className: `${x.btnIcon} ${x.icon}` }),
                "New ",
                ze
              ]
            }
          )),
          g && /* @__PURE__ */ Y(
            Ie.Item,
            {
              className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
              onSelect: (F) => {
                F.preventDefault(), g();
              },
              onTouchStart: () => {
              },
              disabled: p,
              children: [
                /* @__PURE__ */ Y("svg", { className: `${x.btnIcon} ${x.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ d("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ d("polyline", { points: "7 10 12 15 17 10" }),
                  /* @__PURE__ */ d("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
                ] }),
                "Import"
              ]
            }
          ),
          f && /* @__PURE__ */ Y(
            Ie.Item,
            {
              className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
              onSelect: (F) => {
                F.preventDefault(), f();
              },
              onTouchStart: () => {
              },
              disabled: p,
              children: [
                /* @__PURE__ */ Y("svg", { className: `${x.btnIcon} ${x.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ d("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                  /* @__PURE__ */ d("polyline", { points: "17 8 12 3 7 8" }),
                  /* @__PURE__ */ d("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
                ] }),
                "Export"
              ]
            }
          ),
          a && /* @__PURE__ */ Y(
            Ie.Item,
            {
              className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${x.itemDefault} ui-row`,
              onSelect: (F) => {
                F.preventDefault(), a();
              },
              onTouchStart: () => {
              },
              disabled: p,
              children: [
                /* @__PURE__ */ d(gi, { className: `${x.btnIcon} ${x.icon}` }),
                "Trash"
              ]
            }
          ),
          $ && $.length > 0 && /* @__PURE__ */ Y(nt, { children: [
            /* @__PURE__ */ d(Ie.Separator, { className: x.separator }),
            $.map((F) => {
              const me = p || !!F.disabled;
              return /* @__PURE__ */ Y(
                Ie.Item,
                {
                  "data-im-footer-action": F.id,
                  className: `w-full text-left ${x.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${F.danger ? x.itemDanger : x.itemDefault} ui-row`,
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
function rc({
  onClick: e,
  icon: t,
  disabled: n = !1,
  variant: r = "default",
  className: i = "",
  children: s,
  keepOpen: o = !1,
  selected: l = !1,
  rightAction: u,
  trailing: g,
  group: f,
  itemId: m
}) {
  var te;
  so();
  const a = ei(), h = Zr(), p = co(), k = T(!1), y = T(null), S = Ds(), b = !!S && m !== void 0, C = S && m !== void 0 ? S.isSelected(m) : l, N = n || (S && m !== void 0 ? !S.canToggle(m) : !1), U = () => {
    N || (S && m !== void 0 ? S.toggle(m) : e());
  }, R = wr(U, N), { myIndex: Q, highlighted: J, pointerMove: v, api: $ } = ec({
    label: () => ao(s),
    activate: U,
    disabled: N,
    group: f,
    itemId: m
  }), { query: x } = Qs(), P = x.trim() !== "" && Q < 0, A = Js(), W = f == null ? void 0 : f.trim(), B = !!W && Q >= 0 && (Q === 0 || ((te = $ == null ? void 0 : $.items[Q - 1]) == null ? void 0 : te.group) !== W), z = W && S ? (($ == null ? void 0 : $.items) ?? []).filter((_) => _.group === W && _.itemId).map((_) => _.itemId).filter((_) => !S.isDisabled(_)) : [], V = S && z.length > 0 ? S.groupState(z) : "none", G = r === "danger" ? a.itemDanger : a.itemDefault;
  return /* @__PURE__ */ Y(nt, { children: [
    B && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ d("div", { "data-sticky-header": !0, children: /* @__PURE__ */ d(
      "div",
      {
        "data-menu-group": W,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${S && z.length > 0 ? "" : "pointer-events-none"}`,
        style: p,
        children: S && z.length > 0 ? /* @__PURE__ */ Y("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${W}`,
              onMouseDown: (_) => _.preventDefault(),
              onClick: () => S.toggleGroup(z),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ d(
                hr,
                {
                  checked: V === "all",
                  indeterminate: V === "some",
                  indicator: S.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: W })
        ] }) : W
      }
    ) }),
    /* @__PURE__ */ Y(
      Ie.Item,
      {
        ref: y,
        id: A && Q >= 0 ? `${A}-opt-${Q}` : void 0,
        "data-ei": Q >= 0 ? Q : void 0,
        ...b ? { role: "menuitemcheckbox", "aria-checked": C } : {},
        style: { ...h, display: P ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${G} ${b ? "" : l ? "ui-item-selected" : ""} ${J ? "ui-item-highlighted" : ""} ${N ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (_) => {
          if (k.current) {
            k.current = !1;
            return;
          }
          if (R.takeGhost()) {
            _.preventDefault();
            return;
          }
          if (R.suppressSelect()) {
            (o || b) && _.preventDefault();
            return;
          }
          if (b) {
            _.preventDefault(), S && m !== void 0 && S.toggle(m);
            return;
          }
          o && _.preventDefault(), e();
        },
        onClick: R.onClick,
        onPointerDown: R.onPointerDown,
        onPointerUp: R.onPointerUp,
        onPointerCancel: R.onPointerCancel,
        onPointerMove: v,
        onTouchStart: () => {
        },
        disabled: N,
        children: [
          b && /* @__PURE__ */ d(hr, { checked: C, disabled: N, indicator: S.indicator }),
          t && /* @__PURE__ */ d("span", { className: `${a.icon} shrink-0`, children: t }),
          /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: s }),
          g && /* @__PURE__ */ d("span", { className: "shrink-0 ml-1 flex items-center", children: g }),
          u && /* @__PURE__ */ d(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${a.rightAction}`,
              title: u.title,
              onPointerDown: (_) => {
                _.stopPropagation(), _.preventDefault(), k.current = !0, u.onClick();
              },
              onPointerUp: (_) => _.stopPropagation(),
              onClick: (_) => {
                _.stopPropagation(), _.preventDefault();
              },
              children: u.icon
            }
          )
        ]
      }
    )
  ] });
}
function ic({ id: e, label: t, icon: n, width: r, side: i = "right", children: s, contentClassName: o, touchPresentation: l }) {
  const { chain: u, setChain: g, morph: f, keyboardOpened: m, setKeyboardOpened: a } = en(ti), h = u.includes(e), p = l ?? "replace", k = rt && p === "accordion", y = rt && p === "replace", S = u[u.length - 1] === e;
  so();
  const b = Ys(), C = Qn(), N = br();
  xr((C == null ? void 0 : C.ownerDocument) ?? N);
  const U = T(null), R = T(null), Q = T(null), J = T(null), v = T(0), $ = T(0), x = T(null), P = T(null), [A, W] = ae(h), [B, z] = ae(!1), V = !h && A;
  ue(() => {
    h && W(!0);
  }, [h]), ue(() => () => {
    P.current != null && window.clearTimeout(P.current), P.current = null;
  }, []);
  const G = () => g((L) => {
    const q = L.indexOf(e);
    return q >= 0 ? L.slice(0, q) : L;
  }), te = (L, q) => {
    var _e;
    const le = (_e = U.current) == null ? void 0 : _e.ownerDocument;
    if (!le) return;
    let Z = 0;
    const ee = () => {
      le.removeEventListener("click", ye, !0), le.removeEventListener("pointerdown", Xe, !0), Z && window.clearTimeout(Z);
    }, ye = (Be) => {
      if (Math.hypot(Be.clientX - L, Be.clientY - q) > 14) {
        ee();
        return;
      }
      const Ce = Be.target;
      if (Ce != null && Ce.closest('[role="menuitem"]')) {
        ee();
        return;
      }
      Be.preventDefault(), Be.stopImmediatePropagation(), ee();
    }, Xe = () => ee();
    le.addEventListener("click", ye, !0), le.addEventListener("pointerdown", Xe, !0), Z = window.setTimeout(ee, 600);
  }, _ = () => {
    if (y && Dn(f)) {
      const L = R.current, q = J.current;
      if (L && q && L.isConnected && q.isConnected) {
        const le = L.getBoundingClientRect();
        delete q.dataset.submenuOpen, delete q.dataset.submenuInert, L.style.visibility = "hidden", bi($, q, le);
      }
    }
    G();
  }, ie = ri(), D = ni(), Le = T(D);
  Le.current = D;
  const Ne = T(null);
  ue(() => {
    var q;
    const L = {
      label: t,
      activate: () => {
        a(e), g((le) => le.includes(e) ? le : [...le, e]);
      },
      submenu: !0
    };
    return Ne.current = L, (q = Le.current) == null ? void 0 : q.register(L);
  }, []);
  const de = D && Ne.current ? D.items.indexOf(Ne.current) : -1, we = de >= 0 && de === D.highlightedIndex, He = se(() => {
    const L = U.current;
    if (!L || !L.isConnected) return null;
    const q = L.getBoundingClientRect();
    return { left: q.left, top: q.top, width: q.width, height: q.height };
  }, []), Ye = Jn({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: f && !y,
    anchor: He,
    onClosed: () => W(!1)
  }), ze = T(() => {
  }), re = T(() => {
  }), xe = T(() => {
  });
  ii(h && S, ie, ze, {
    onCloseSub: () => {
      _(), D && de >= 0 && D.setHighlighted(de, "keyboard");
    }
  });
  const Me = T(m);
  Me.current = m, ue(() => {
    h && (Me.current === e ? (ie.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var L;
      return (L = R.current) == null ? void 0 : L.focus();
    }), a(null)) : ie.setHighlighted(-1, "keyboard"));
  }, [h]), si(h, re), oi(h, ie, ze, R, !S, xe), ue(() => {
    if (!k || !h) return;
    const L = U.current, q = (L == null ? void 0 : L.closest("[data-submenu-panel]")) ?? (L == null ? void 0 : L.closest('[role="menu"]'));
    if (q)
      return q.dataset.submenuOpen = "accordion", () => {
        delete q.dataset.submenuOpen;
      };
  }, [k, h]);
  const [oe, ht] = ae(null);
  tt(() => {
    const L = R.current;
    if (!L) return;
    const q = () => {
      const ee = Q.current;
      if (!ee) {
        L.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ye = getComputedStyle(ee), Xe = (parseFloat(ye.top) || 0) + ee.getBoundingClientRect().height + (parseFloat(ye.marginBottom) || 0);
      L.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, Xe)}px`);
    };
    q();
    const le = Q.current;
    if (!le) return () => {
      L.style.removeProperty("--ui-submenu-sticky-top");
    };
    const Z = new ResizeObserver(q);
    return Z.observe(le), () => {
      Z.disconnect(), L.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [h, oe, B]), ue(() => {
    if (!h || !B) return;
    const L = R.current;
    if (L)
      return Gr(L);
  }, [h, B, oe]), tt(() => {
    if (!h || !rt || k) {
      ht(null);
      return;
    }
    const L = U.current, q = L == null ? void 0 : L.closest('[role="menu"]');
    if (!L || !q) return;
    J.current = q;
    const le = L.getBoundingClientRect(), Z = q.getBoundingClientRect(), ee = parseInt(getComputedStyle(q).zIndex, 10) || 0;
    ht({
      presentation: "replace",
      sideOffset: Z.left - le.right,
      alignOffset: Z.top - le.top,
      width: Z.width,
      childZ: ee + 2
    }), q.dataset.submenuOpen = "replace", R.current && Dn(f) && (R.current.style.visibility = "hidden");
    const ye = window.setTimeout(() => {
      q.isConnected && (q.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ye), delete q.dataset.submenuOpen, delete q.dataset.submenuInert, J.current === q && (J.current = null);
    };
  }, [h, p]), tt(() => {
    if (!h || !y || !oe || !B || !Dn(f)) return;
    const L = R.current, q = J.current;
    if (!L || !q) return;
    L.style.visibility = "hidden";
    let le = 0, Z = 0;
    return le = requestAnimationFrame(() => {
      Z = requestAnimationFrame(() => {
        if (!L.isConnected || !q.isConnected) return;
        const ee = q.getBoundingClientRect();
        !ee.width || !ee.height || (L.style.visibility = "visible", bi(v, L, ee));
      });
    }), () => {
      cancelAnimationFrame(le), cancelAnimationFrame(Z);
    };
  }, [h, y, oe, B]), Lt.useLayoutEffect(() => {
    var q;
    if (!h || ie.highlightedIndex < 0 || ie.pointerDriven) return;
    const L = (q = R.current) == null ? void 0 : q.querySelector(`[data-ei="${ie.highlightedIndex}"]`);
    ln(L, "nearest", R.current);
  }, [h, ie.highlightedIndex, ie.pointerDriven]);
  const Ke = T(null), F = se((L) => {
    var q;
    if (L) {
      L.addEventListener("keydown", ze.current, { capture: !0 }), L.addEventListener("wheel", re.current, { passive: !1 });
      const le = L.ownerDocument;
      Ke.current = le, le.addEventListener("keydown", xe.current, { capture: !0 });
    } else
      (q = Ke.current) == null || q.removeEventListener("keydown", xe.current, { capture: !0 }), Ke.current = null;
    R.current = L, z(!!L), Ye(L);
  }, [Ye]), me = mt(), ce = { padding: `${ge(8, 12, me)}px ${ge(12, 16, me)}px`, fontSize: ge(12, 14, me) }, j = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${we ? " ui-item-highlighted" : ""}${V ? " ui-sub-closing" : ""}`, ve = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${o || ""}`;
  return /* @__PURE__ */ Y(Ie.Sub, { open: h || A, onOpenChange: (L) => g((q) => {
    if (!L) {
      const le = q.indexOf(e);
      return le >= 0 ? q.slice(0, le) : q;
    }
    return q.includes(e) ? q : [...q, e];
  }), children: [
    /* @__PURE__ */ Y(
      Ie.SubTrigger,
      {
        ref: U,
        "data-ei": de >= 0 ? de : void 0,
        "data-submenu-header": rt ? "true" : void 0,
        style: ce,
        className: j,
        onTouchStart: () => {
        },
        onPointerMove: (L) => {
          const q = kr(L.nativeEvent);
          D && de >= 0 && q && D.setHighlighted(de, "pointer"), q && L.defaultPrevented && L.pointerType !== "touch" && !h && !k && P.current == null && (P.current = window.setTimeout(() => {
            P.current = null, a(null), g((le) => le.includes(e) ? le : [...le, e]);
          }, 100));
        },
        onPointerLeave: () => {
          P.current != null && (window.clearTimeout(P.current), P.current = null);
        },
        onPointerDown: (L) => {
          L.pointerType === "pen" ? (L.preventDefault(), g((q) => h ? q.slice(0, q.indexOf(e)) : [...q, e])) : y && L.pointerType === "touch" && (x.current = { x: L.clientX, y: L.clientY });
        },
        onPointerUp: (L) => {
          if (!y || L.pointerType !== "touch") return;
          const q = x.current;
          x.current = null, !(!q || h) && (Math.hypot(L.clientX - q.x, L.clientY - q.y) > 8 || (a(null), te(L.clientX, L.clientY), g((le) => le.includes(e) ? le : [...le, e])));
        },
        onPointerCancel: () => {
          x.current = null;
        },
        onClick: (L) => {
          if (ji(L.currentTarget, L)) {
            L.preventDefault();
            return;
          }
          !k || !h || (L.preventDefault(), L.stopPropagation(), _());
        },
        children: [
          i === "left" && /* @__PURE__ */ d(Ir, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ Y("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ d("span", { className: "ui-icon shrink-0", children: n }),
            t
          ] }),
          i === "right" && /* @__PURE__ */ d(Ir, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    k && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ d("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: s }),
    !k && /* @__PURE__ */ d(Ie.Portal, { container: C ?? void 0, children: /* @__PURE__ */ d(
      Ie.SubContent,
      {
        ref: F,
        ...b,
        onPointerMoveCapture: Ur,
        "data-submenu-content": !0,
        "data-submenu-presentation": oe == null ? void 0 : oe.presentation,
        className: ve,
        align: oe ? "start" : void 0,
        sideOffset: oe ? oe.sideOffset : 8,
        alignOffset: oe ? oe.alignOffset : -4,
        collisionPadding: 8,
        style: oe ? { width: oe.width, zIndex: oe.childZ } : void 0,
        onPointerLeave: ie.pointerLeave,
        onFocusOutside: (L) => {
          const q = L.target, le = R.current;
          if (!q || !le) return;
          const Z = q.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!Z) return;
          if (le.contains(q) || le.contains(Z)) {
            L.preventDefault();
            return;
          }
          const ee = Z.getAttribute("aria-labelledby"), ye = ee ? q.ownerDocument.getElementById(ee) : null;
          ye && le.contains(ye) && L.preventDefault();
        },
        children: /* @__PURE__ */ Y(Sr.Provider, { value: ie, children: [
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
                rc,
                {
                  keepOpen: !0,
                  onClick: _,
                  icon: /* @__PURE__ */ d(Ro, { className: "h-3.5 w-3.5 shrink-0" }),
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
const kn = 8, fa = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: s, label: o = "Context menu", theme: l, morph: u = !0 }) => {
  const g = gn(), f = l ? { theme: l, attrs: { "data-theme": l } } : g ? Ui(void 0, g) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: m } = f, a = mt(), h = ge(12, 14, a), p = T(null), k = zi(), [y, S] = ae(!1), [b, C] = ae([]), [N, U] = ae(null), R = ri();
  xr((k == null ? void 0 : k.document) ?? null, e ? { x: t, y: n } : null), ue(() => {
    if (e)
      return R.setHighlighted(-1, "keyboard"), Bi(r);
  }, [e, r]);
  const Q = T({ left: t, top: n });
  e && (Q.current = { left: t, top: n });
  const J = se(() => ({ left: Q.current.left, top: Q.current.top, width: 0, height: 0 }), []), v = Jn({
    visible: !0,
    morph: u,
    anchor: J,
    cloneOnUnmount: !0
  }), $ = T(() => {
  }), x = T(() => {
  }), P = T(() => {
  });
  ii(e, R, $), tt(() => {
    if (!e || R.highlightedIndex < 0 || R.pointerDriven) return;
    const V = p.current;
    ln(
      V == null ? void 0 : V.querySelector(`[data-ei="${R.highlightedIndex}"]`),
      "nearest",
      V
    );
  }, [e, R.highlightedIndex, R.pointerDriven]), si(e, x), oi(e, R, $, p, b.length > 0, P);
  const A = T(null), W = se((V) => {
    var G;
    if (V) {
      V.addEventListener("keydown", $.current, { capture: !0 }), V.addEventListener("wheel", x.current, { passive: !1 });
      const te = V.ownerDocument;
      A.current = te, te.addEventListener("keydown", P.current, { capture: !0 });
    } else
      (G = A.current) == null || G.removeEventListener("keydown", P.current, { capture: !0 }), A.current = null;
    p.current = V, S(!!V), v(V);
  }, [v]), [B, z] = ae(null);
  return tt(() => {
    var re;
    if (!e || !y || !p.current) return;
    const V = p.current, G = V.offsetWidth, te = V.offsetHeight, _ = k ?? null, D = (_ ? Nn(_) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Le = (re = s == null ? void 0 : s.current) == null ? void 0 : re.getBoundingClientRect(), Ne = Le ? Math.min(Le.right, D.x + D.width) : D.x + D.width, de = Le ? Math.min(Le.bottom, D.y + D.height) : D.y + D.height, we = Le ? Math.max(Le.left, D.x) : D.x, He = Le ? Math.max(Le.top, D.y) : D.y;
    let Ye = Math.max(He + kn, Q.current.top), ze = Math.max(we + kn, Q.current.left);
    ze + G > Ne && (ze = Math.max(we + kn, Ne - G - kn)), Ye + te > de && (Ye = Math.max(He + kn, de - te - kn)), z({ left: ze, top: Ye });
  }, [e, y, t, n, s]), e ? /* @__PURE__ */ Y(Ie.Root, { open: e, onOpenChange: (V) => {
    V || r();
  }, modal: !1, children: [
    /* @__PURE__ */ d(Ie.Trigger, { asChild: !0, children: /* @__PURE__ */ d("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ d(Ie.Portal, { children: /* @__PURE__ */ d(Qr.Provider, { value: m, children: /* @__PURE__ */ d(Jr.Provider, { value: f.attrs, children: /* @__PURE__ */ d(ti.Provider, { value: { chain: b, setChain: C, morph: u, keyboardOpened: N, setKeyboardOpened: U }, children: /* @__PURE__ */ d(Sr.Provider, { value: R, children: /* @__PURE__ */ d(
      Ie.Content,
      {
        ref: W,
        onPointerMoveCapture: Ur,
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
        onPointerLeave: R.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, ha = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: s, children: o }) => {
  const l = mt(), u = { padding: `${ge(8, 12, l)}px ${ge(12, 16, l)}px`, fontSize: ge(12, 14, l) }, g = ni(), f = T(g);
  f.current = g;
  const m = T(null), a = Wi();
  ue(() => {
    var y;
    const k = { label: ao(o), activate: () => {
      r || e();
    } };
    return m.current = k, (y = f.current) == null ? void 0 : y.register(k);
  }, []);
  const h = g && m.current ? g.items.indexOf(m.current) : -1, p = !r && h >= 0 && h === g.highlightedIndex;
  return /* @__PURE__ */ Y(
    Ie.Item,
    {
      "data-ei": h >= 0 ? h : void 0,
      onClick: (k) => {
        if (!r) {
          if (a.takeGhost()) {
            k.preventDefault();
            return;
          }
          e();
        }
      },
      onPointerMove: (k) => {
        !r && g && h >= 0 && kr(k.nativeEvent) && g.setHighlighted(h, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: u,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${p ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: o }),
        s && /* @__PURE__ */ d("span", { className: "shrink-0 ml-1 flex items-center", children: s })
      ]
    }
  );
}, pa = () => /* @__PURE__ */ d(Ie.Separator, { className: "ui-sep my-1" }), ma = (e) => /* @__PURE__ */ d(ic, { ...e, width: e.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), oc = ["validation", "override", "link", "note"], sc = ["error", "warning", "info"], cc = 26, ac = 8, lc = {
  validation: "error",
  override: "warning",
  link: "info",
  note: "info"
}, $i = { error: 3, warning: 2, info: 1 }, Ei = { validation: 4, override: 3, link: 2, note: 1 };
function uc(e) {
  return e.severity && sc.includes(e.severity) ? e.severity : lc[e.kind] ?? "info";
}
function fo(e) {
  if (e == null || !Number.isFinite(e)) return 1;
  const t = Math.floor(e);
  return t <= 0 ? 0 : t;
}
function dc(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  for (const h of e ?? []) {
    if (!h) continue;
    const p = String(h.label ?? "").trim(), k = fo(h.count);
    if (!p || k <= 0) continue;
    const y = oc.includes(h.kind) ? h.kind : "note", S = uc({ kind: y, severity: h.severity }), b = h.detail == null ? void 0 : String(h.detail).trim() || void 0, C = `${y}\0${S}\0${p}\0${b ?? ""}`, N = n.get(C);
    if (N !== void 0) {
      t[N] = { ...t[N], count: t[N].count + k };
      continue;
    }
    n.set(C, t.length), t.push({ kind: y, severity: S, label: p, count: k, ...b ? { detail: b } : {} });
  }
  t.sort((h, p) => $i[p.severity] - $i[h.severity] || Ei[p.kind] - Ei[h.kind] || h.label.localeCompare(p.label));
  let r = 0, i = 0, s = 0, o = 0;
  for (const h of t)
    o += h.count, h.severity === "error" ? r += h.count : h.severity === "warning" ? i += h.count : s += h.count;
  const l = t[0] ?? null, u = [];
  r > 0 && u.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && u.push(`${i} ${i === 1 ? "warning" : "warnings"}`), s > 0 && u.push(`${s} ${s === 1 ? "note" : "notes"}`);
  const g = t.map((h) => {
    const p = h.count > 1 ? ` (×${h.count})` : "", k = h.detail ? ` — ${h.detail}` : "";
    return `${h.label}${p}${k}`;
  }).join("; "), f = u.length > 0 ? `${u.join(", ")}${g ? ` · ${g}` : ""}` : "", m = l ? `${l.label}${l.count > 1 ? ` ×${l.count}` : ""}` : "", a = t.length > 1 ? ` +${t.length - 1} more` : "";
  return {
    items: t,
    primary: l,
    errorCount: r,
    warningCount: i,
    infoCount: s,
    totalCount: o,
    hasErrors: r > 0,
    text: f,
    shortText: `${m}${a}`.trim()
  };
}
function fc(e) {
  const t = fo(e);
  return t > 9 ? "9+" : String(t);
}
function hc(e, t = "light") {
  return e === "error" ? t === "dark" ? "#fca5a5" : "#b91c1c" : e === "warning" ? t === "dark" ? "#fbbf24" : "#b45309" : t === "dark" ? "#93c5fd" : "#1d4ed8";
}
function pc(e, t = cc) {
  const n = Math.max(0, e.width), r = Math.max(0, e.height), i = Math.min(n, Math.max(0, t)), s = Math.min(ac, Math.max(0, r * 0.35)), o = Math.max(0, r - s), l = Math.max(8, Math.min(12, o - 4)), g = i >= l + 11 ? n - i + 2 : n - i + Math.max(0, (i - l) / 2), f = Math.max(0, (o - l) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: g,
    markerY: f,
    markerSize: l,
    bottomGuard: s
  };
}
function Ti(e, t, n, r, i, s) {
  const o = Math.min(s, r / 2, i / 2);
  e.beginPath(), e.moveTo(t + o, n), e.lineTo(t + r - o, n), e.quadraticCurveTo(t + r, n, t + r, n + o), e.lineTo(t + r, n + i - o), e.quadraticCurveTo(t + r, n + i, t + r - o, n + i), e.lineTo(t + o, n + i), e.quadraticCurveTo(t, n + i, t, n + i - o), e.lineTo(t, n + o), e.quadraticCurveTo(t, n, t + o, n), e.closePath();
}
function ga(e, t, n, r = "light") {
  const i = n.primary;
  if (!i) return;
  const { rect: s, theme: o } = t, l = pc(s);
  if (l.laneWidth < 12) return;
  const u = hc(i.severity, r), g = s.x + l.laneX, f = s.x + l.markerX, m = s.y + l.markerY, a = l.markerSize, h = !!t.highlighted || (t.hoverAmount ?? 0) > 0.05;
  e.save(), e.globalAlpha = 1, h && (e.fillStyle = u, e.globalAlpha = 0.13, Ti(e, g + 1, s.y + 2, l.laneWidth - 2, s.height - l.bottomGuard - 4, 4), e.fill(), e.globalAlpha = 1), e.strokeStyle = u, e.fillStyle = u, e.lineWidth = 1.25, e.lineCap = "round", e.lineJoin = "round";
  const p = f + a / 2, k = m + a / 2, y = a * 0.42;
  if (i.kind === "validation" ? (i.severity === "error" ? (e.beginPath(), e.arc(p, k, y, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), e.moveTo(p, k - y), e.lineTo(p + y, k + y * 0.86), e.lineTo(p - y, k + y * 0.86), e.closePath(), e.stroke()), e.beginPath(), e.moveTo(p, k - y * 0.46), e.lineTo(p, k + y * 0.12), e.stroke(), e.beginPath(), e.arc(p, k + y * 0.52, 0.75, 0, Math.PI * 2), e.fill()) : i.kind === "override" ? (e.beginPath(), e.moveTo(p, k - y), e.lineTo(p + y, k), e.lineTo(p, k + y), e.lineTo(p - y, k), e.closePath(), e.stroke(), e.beginPath(), e.arc(p, k, 1.25, 0, Math.PI * 2), e.fill()) : i.kind === "link" ? (e.beginPath(), e.arc(p - y * 0.38, k, y * 0.56, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(p + y * 0.38, k, y * 0.56, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), Ti(e, p - y, k - y * 0.86, y * 2, y * 1.72, 2), e.stroke(), e.beginPath(), e.moveTo(p - y * 0.48, k - y * 0.34), e.lineTo(p + y * 0.48, k - y * 0.34), e.moveTo(p - y * 0.48, k + y * 0.16), e.lineTo(p + y * 0.22, k + y * 0.16), e.stroke()), i.count > 1) {
    const S = fc(i.count);
    e.font = `600 9px ${o.fontFamily}`, e.textAlign = "left", e.textBaseline = "middle", e.fillText(S, f + l.markerSize + 1, k + 0.5);
  }
  e.restore();
}
const mc = {
  light: "rgba(24, 24, 27, 0.03)",
  dark: "rgba(0, 0, 0, 0.22)"
};
function va(e, t) {
  return e !== void 0 ? e ?? null : t ?? null;
}
function ba(e) {
  return !(!e.focusMode || e.focusRow == null || e.row === e.focusRow || e.highlighted || e.priority);
}
function ya(e = "light") {
  return mc[e];
}
const gc = {
  validation: "Validation",
  override: "Override",
  link: "Link",
  note: "Note"
};
function vc(e) {
  return e === "error" ? "text-[color:var(--ui-danger-text)]" : e === "warning" ? "text-[color:var(--ui-warning-text,var(--ui-text-strong))]" : "text-[color:var(--ui-text-muted)]";
}
function bc({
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
  return e === "validation" ? /* @__PURE__ */ Y("svg", { ...r, children: [
    t === "error" ? /* @__PURE__ */ d("circle", { cx: "12", cy: "12", r: "8.5" }) : /* @__PURE__ */ d("path", { d: "M12 4 20.5 19H3.5Z" }),
    /* @__PURE__ */ d("path", { d: "M12 8.2v4.4" }),
    /* @__PURE__ */ d("path", { d: "M12 15.7h.01" })
  ] }) : e === "override" ? /* @__PURE__ */ Y("svg", { ...r, children: [
    /* @__PURE__ */ d("path", { d: "M12 3.5 20.5 12 12 20.5 3.5 12Z" }),
    /* @__PURE__ */ d("path", { d: "M12 12h.01" })
  ] }) : e === "link" ? /* @__PURE__ */ Y("svg", { ...r, children: [
    /* @__PURE__ */ d("circle", { cx: "9", cy: "12", r: "4.2" }),
    /* @__PURE__ */ d("circle", { cx: "15", cy: "12", r: "4.2" })
  ] }) : /* @__PURE__ */ Y("svg", { ...r, children: [
    /* @__PURE__ */ d("rect", { x: "4", y: "5", width: "16", height: "12", rx: "2" }),
    /* @__PURE__ */ d("path", { d: "M7.5 9h9M7.5 12.5h6" })
  ] });
}
function wa({
  annotations: e,
  summary: t,
  compact: n = !1,
  className: r = "",
  testId: i
}) {
  const s = We(() => t ?? dc(e), [t, e]);
  return s.items.length === 0 ? null : /* @__PURE__ */ d(
    "ul",
    {
      "data-glide-annotation-summary": "",
      "data-testid": i,
      "aria-label": s.text,
      className: `flex min-w-0 flex-col ${n ? "gap-1" : "gap-1.5"} ${r}`,
      children: s.items.map((o, l) => /* @__PURE__ */ Y(
        "li",
        {
          "data-annotation-kind": o.kind,
          "data-annotation-severity": o.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ d("span", { className: `mt-[1px] shrink-0 ${vc(o.severity)}`, children: /* @__PURE__ */ d(bc, { kind: o.kind, severity: o.severity, size: n ? 13 : 14 }) }),
            /* @__PURE__ */ Y("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ Y("span", { className: `flex flex-wrap items-baseline gap-x-1.5 gap-y-0 ${n ? "text-[11px]" : "text-xs"}`, children: [
                /* @__PURE__ */ d("span", { className: "shrink-0 text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: gc[o.kind] ?? o.kind }),
                /* @__PURE__ */ d("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: o.label }),
                o.count > 1 && /* @__PURE__ */ Y(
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
        `${o.kind}:${o.severity}:${o.label}:${l}`
      ))
    }
  );
}
function xa({
  open: e,
  anchorRect: t,
  anchorRef: n,
  label: r,
  interactive: i = !1,
  onClose: s,
  children: o,
  dataAttr: l = "data-glide-peek",
  panelRef: u,
  role: g,
  testId: f,
  mode: m
}) {
  const [a, h] = ae(null), p = T(null), k = u ?? p, y = T(null), S = br(), C = Qn() ?? (S == null ? void 0 : S.body) ?? null, N = gn(), U = t ? `${t.left},${t.top},${t.width},${t.height}` : "", R = We(
    () => ({ current: t }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [U]
  );
  R.current = t, ue(() => {
    e || h(null);
  }, [e]), Yr({
    anchorRef: n,
    panelRef: k,
    open: e,
    anchorRectRef: R,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: h
  });
  const Q = Jn({
    visible: e,
    anchor: () => t,
    ref: k,
    cloneOnUnmount: !1
  });
  if (ue(() => {
    if (!e || !i) return;
    const $ = requestAnimationFrame(() => {
      var x;
      return (x = y.current) == null ? void 0 : x.focus();
    });
    return () => cancelAnimationFrame($);
  }, [e, i]), !e || !t || !C) return null;
  const J = g ?? (i ? "region" : "tooltip"), v = Math.min(360, Math.max(180, t.width));
  return _r(
    /* @__PURE__ */ Y(
      "div",
      {
        ref: Q,
        "data-mode": m ?? (N == null ? void 0 : N.mode),
        "data-accent": N == null ? void 0 : N.accent,
        "data-surface": N == null ? void 0 : N.surface,
        "data-context": N == null ? void 0 : N.context,
        "data-testid": f,
        [l]: "",
        role: J,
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
          i && /* @__PURE__ */ Y("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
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
function pr(e = "md") {
  const t = rt && Br() > 0;
  return e === "sm" ? `${t ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${t ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const yc = "max(16px, 1rem)";
function ka(e = "md") {
  const t = e === "sm" ? qn({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : qn({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return rt ? { ...t, fontSize: yc } : t;
}
const wc = "a[href], area[href], button, input, select, textarea, [tabindex]";
function Di(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function ho(e) {
  if (!e) return !0;
  const t = e.ownerDocument, n = t.activeElement;
  return !n || n === t.body || n === t.documentElement ? !0 : e.contains(n);
}
function po(e, t) {
  if (t && Di(t)) {
    t.focus();
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(wc))
      if (Di(r)) {
        r.focus();
        return;
      }
  }
}
function ci({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: s,
  shrink: o = !1,
  stretch: l = !1,
  className: u = "",
  style: g,
  ...f
}) {
  const m = T(null), a = T(null), [h, p] = ae(null), k = (R) => {
    m.current = R, typeof s == "function" ? s(R) : s && (s.current = R);
  };
  tt(() => {
    if (e) return;
    const R = m.current;
    if (!R || (a.current = R.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const Q = new ResizeObserver(() => {
      a.current = R.getBoundingClientRect().width;
    });
    return Q.observe(R), () => Q.disconnect();
  }, [e]), tt(() => {
    if (!e || t !== "auto") {
      p(null);
      return;
    }
    p(a.current);
    const R = requestAnimationFrame(() => p(null));
    return () => cancelAnimationFrame(R);
  }, [e, t]);
  const [y, S] = ae(!1), [b, C] = ae(null), N = T(!1);
  tt(() => {
    if (e) {
      N.current = !0, S(!1), C(null);
      return;
    }
    if (!N.current || t !== "auto") return;
    N.current = !1, S(!0);
    let R = 0, Q = 0;
    return (() => {
      var x;
      const v = (x = m.current) == null ? void 0 : x.firstElementChild, $ = (v == null ? void 0 : v.getBoundingClientRect().width) ?? 0;
      $ > 0 ? (R = requestAnimationFrame(() => C($)), Q = window.setTimeout(() => {
        S(!1), C(null);
      }, Yt + 30)) : S(!1);
    })(), () => {
      cancelAnimationFrame(R), window.clearTimeout(Q);
    };
  }, [e, t]);
  const U = e ? h ?? n : y ? b ?? n : t === "auto" ? "auto" : t;
  return /* @__PURE__ */ Y(
    "div",
    {
      ...f,
      ref: k,
      className: `relative ${l ? "flex" : "inline-flex"} ${o ? "shrink-0" : ""} ${u}`,
      style: {
        ...g,
        width: l ? "100%" : U,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ d(
          "div",
          {
            className: `${l ? "w-full" : t === "auto" ? "w-auto" : "w-full"} origin-left ${e ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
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
function xc(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function kc(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function Sc(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function $c(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function Ec(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), i = (e.detail || "").toLowerCase(), s = ((t == null ? void 0 : t.label) || "").toLowerCase(), o = e.fields || [], l = [
    r,
    i,
    s,
    e.keywords || "",
    ...o.map((u) => u.value.toLowerCase())
  ].join(`
`);
  if (!n.every((u) => l.includes(u))) return { matched: !1 };
  if (n.every((u) => r.includes(u) || s.includes(u))) return { matched: !0 };
  for (const u of n) {
    const g = o.find((f) => f.value.toLowerCase().includes(u));
    if (g) {
      const f = g.value.trim();
      return { matched: !0, detail: `${g.label}: ${f.length > 48 ? `${f.slice(0, 47)}…` : f}` };
    }
    if (i.includes(u)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function mo(e, t, n) {
  const r = $c(n), i = r.length > 0, s = new Map(t.map((g) => [g.key, g])), o = [];
  for (const g of e) {
    const { matched: f, detail: m } = Ec(g, g.group ? s.get(g.group) : void 0, r);
    f && o.push({ item: g, detail: m });
  }
  const l = new Set(o.map((g) => g.item.group).filter(Boolean)), u = i ? t.filter((g) => l.has(g.key) || g.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: o, visibleGroups: u, hasQuery: i };
}
function Tc(e) {
  var f;
  const { hits: t, visibleGroups: n, hasQuery: r } = mo(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const s = e.items.filter((m) => m.pinned), o = e.items.filter((m) => !m.pinned), l = t.filter((m) => m.item.pinned), u = t.filter((m) => !m.item.pinned);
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
  for (const m of l) i.push({ kind: "item", hit: m });
  const g = /* @__PURE__ */ new Set();
  for (const m of n) {
    i.push({ kind: "group", group: m }), g.add(m.key);
    for (const a of u)
      a.item.group === m.key && i.push({ kind: "item", hit: a });
  }
  for (const m of u)
    (!m.item.group || !g.has(m.item.group)) && i.push({ kind: "item", hit: m });
  return i.length === 0 && (i.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((m, a) => {
    i.push({ kind: "action", label: m, actionIndex: a });
  })), i;
}
const Dc = Lt.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: s, style: o, buttonRef: l, onActivate: u, onEscape: g, onTab: f }, m) {
  const a = wr(() => {
  }, !1), h = se((p) => {
    l == null || l(p), typeof m == "function" ? m(p) : m && (m.current = p);
  }, [l, m]);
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
        p.preventDefault(), p.stopPropagation(), a.onClick(p), !a.takeGhost() && u();
      },
      onKeyDown: (p) => {
        p.key === "Escape" ? (p.preventDefault(), p.stopPropagation(), g()) : p.key === "Tab" && (p.preventDefault(), p.stopPropagation(), f(p.shiftKey));
      },
      children: /* @__PURE__ */ d(Io, { size: i, "aria-hidden": "true" })
    }
  );
});
function Nc({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: s,
  triggerVariant: o = "primary",
  triggerClassName: l,
  placeholder: u = "Search…",
  query: g,
  onQueryChange: f,
  onSelect: m,
  onSelectGroup: a,
  onClose: h,
  closeOnSelect: p = !0,
  openOnFocus: k = !0,
  expandableGroups: y = !1,
  browseExpanded: S = !1,
  groupExpandMode: b = "multiple",
  browseAll: C = !1,
  selectedId: N,
  autoFocus: U = !0,
  collapsedWidth: R = 128,
  expandedWidth: Q = 288,
  panelWidth: J,
  panelMinWidth: v,
  keepAllRows: $ = !1,
  maxMenuHeight: x = 420,
  theme: P = "light",
  morph: A = !0,
  emptyTitle: W,
  emptyHint: B,
  renderEmpty: z,
  emptyActions: V,
  leadingActions: G,
  hideLeadingOnEmpty: te = !1,
  footerActions: _,
  fieldActions: ie,
  multiple: D,
  open: Le,
  onOpenChange: Ne,
  hideTrigger: de = !1,
  anchorRef: we,
  portalTarget: He,
  renderTrigger: Ye,
  renderItem: ze,
  editRecord: re,
  onEditPendingChange: xe,
  onEditExitTab: Me,
  highlightOnOpen: oe = !0,
  ref: ht
}) {
  const Ke = g !== void 0, F = Hr(), [me, ce] = ae(""), j = Ke ? g : me, ve = se((c) => {
    Ke || ce(c), f == null || f(c);
  }, [Ke, f]), L = Le !== void 0, [q, le] = ae(!1), Z = L ? Le : q, ee = se((c) => {
    L || le(c), Ne == null || Ne(c);
  }, [L, Ne]), [ye, Xe] = ae(n === "inline"), _e = We(() => t.map((c) => c.key).join("\0"), [t]), Be = We(() => new Set(_e ? _e.split("\0") : []), [_e]), [Ce, it] = ae(() => S ? Be : /* @__PURE__ */ new Set()), [lt, kt] = ae(!1), [Se, vn] = ae(0), Ht = T(0), Kt = T(!1), Mt = T(null), St = T(null), Oe = se((c, w = "keyboard") => {
    const I = w === "pointer";
    Ht.current === c && Kt.current === I || (Ht.current = c, Kt.current = I, vn(c));
  }, []), pt = se((c, w) => {
    kr(w.nativeEvent) && Oe(c, "pointer");
  }, [Oe]), ut = T(null), ot = T(null), qt = T(null), Ue = T(null), _t = T(null), $t = T(0), Pt = br();
  xr(Pt);
  const M = Qn(), H = ei(), fe = Zr(), Fe = Gs(), et = co(), be = qr(), qe = mt(), Ge = rt ? Math.max(32, ge(32, 44, qe)) : 20, ft = rt ? Math.max(16, ge(16, 20, qe)) : 14, Tt = 8 + (((ie == null ? void 0 : ie.length) || 0) + (j ? 1 : 0)) * (be.box + 2), [Qe, Rt] = ae({ top: 0, left: 0, maxH: 288, ready: !1 }), [Zn, $r] = ae(0), Er = de && J == null;
  Yr({
    anchorRef: we ?? ut,
    panelRef: Ue,
    open: Z && (!Er || Zn > 0),
    maxHeight: x,
    anchorRectRef: _t,
    onPosition: (c) => Rt({ top: c.top, left: c.left, maxH: c.maxH, ready: c.ready })
  }), tt(() => {
    const c = (we == null ? void 0 : we.current) ?? ut.current;
    !Z || !c || $r(c.getBoundingClientRect().width);
  }, [Z, ye, we]);
  const [bn, Mn] = ae(!1);
  ue(() => {
    Z && Mn(!0);
  }, [Z]);
  const er = Jn({
    visible: Z,
    morph: A,
    anchor: () => {
      const c = (we == null ? void 0 : we.current) ?? ut.current;
      if (!c || !c.isConnected) return null;
      const w = c.getBoundingClientRect();
      return { left: w.left, top: w.top, width: w.width, height: w.height };
    },
    ref: Ue,
    cloneOnUnmount: !0,
    onClosed: () => Mn(!1)
  });
  ue(() => {
    var w;
    if (!bn) return;
    const c = (w = Ue.current) == null ? void 0 : w.querySelector("[data-search-scroller]");
    if (c)
      return Gr(c);
  }, [bn]);
  const un = (V || []).map(
    (c) => typeof c.label == "function" ? c.label(j) : c.label
  ), Ae = We(
    () => Tc({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: $ ? "" : j,
      browseGroups: k || S || y,
      browseAll: C,
      expandedGroups: Ce,
      emptyActionLabels: un
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, j, $, k, S, y, C, Ce, un.join("\0")]
  ), Bt = We(
    () => (G || []).map((c, w) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(j) : c.label,
      actionIndex: w,
      source: "leading"
    })),
    [G, j]
  ), nn = We(
    () => (_ || []).map((c, w) => ({
      kind: "action",
      label: typeof c.label == "function" ? c.label(j) : c.label,
      actionIndex: w,
      source: "footer"
    })),
    [_, j]
  ), Gt = Ae.some((c) => c.kind === "empty"), gt = Bt.length > 0 && !(te && Gt), st = gt ? Bt.length : 0, yt = We(
    () => [...gt ? Bt : [], ...Ae, ...nn],
    [gt, Bt, Ae, nn]
  ), wt = !!a || y && !j.trim(), vt = We(
    () => yt.map((c, w) => ({ row: c, index: w })).filter((c) => !(c.row.kind === "empty" || c.row.kind === "item" && c.row.hidden || c.row.kind === "group" && !wt)),
    [yt, wt]
  ), dn = (y || S) && !j.trim(), Pn = Z && Se >= 0 && vt.some((c) => c.index === Se) ? `${F}-opt-${Se}` : void 0, Je = !!D, yn = We(
    () => e.filter((c) => c.checkable !== !1).map((c) => c.id),
    [e]
  ), Rn = We(() => j.trim() ? mo(e, t, j).hits.filter((c) => c.item.checkable !== !1).map((c) => c.item.id) : yn, [e, t, j, yn]), rn = We(() => new Set(Rn), [Rn]), Tr = We(() => {
    const c = new Set((D == null ? void 0 : D.disabledIds) ?? []);
    for (const w of e) w.disabled && c.add(w.id);
    return Array.from(c);
  }, [e, D == null ? void 0 : D.disabledIds]), $e = Zi({
    mode: (D == null ? void 0 : D.mode) ?? "draft",
    selectedIds: (D == null ? void 0 : D.selectedIds) ?? to,
    itemIds: yn,
    visibleIds: Rn,
    max: D == null ? void 0 : D.max,
    disabledIds: Tr,
    indicator: D == null ? void 0 : D.indicator,
    onCommit: D == null ? void 0 : D.onCommit,
    onDraftChange: D == null ? void 0 : D.onDraftChange,
    onToggle: D == null ? void 0 : D.onToggle
  }), In = T($e.reset);
  In.current = $e.reset;
  const Ln = typeof (D == null ? void 0 : D.commitLabel) == "function" ? D.commitLabel($e.count) : (D == null ? void 0 : D.commitLabel) ?? `Select ${$e.count}`, [bt, tr] = ae(null), xt = T(null), Kn = T(!0), zt = T(xe);
  zt.current = xe, ue(() => (Kn.current = !0, () => {
    var c;
    Kn.current = !1, xt.current && (xt.current = null, (c = zt.current) == null || c.call(zt, !1));
  }), []);
  const zn = T(/* @__PURE__ */ new Map()), nr = T(null), [On, Dt] = ae({}), [Vt, Fn] = ae(null), wn = We(
    () => new Set((D == null ? void 0 : D.disabledIds) ?? []),
    [D == null ? void 0 : D.disabledIds]
  ), Xt = se((c) => !!c.disabled || Je && wn.has(c.id), [Je, wn]), Nt = se((c) => {
    if (!c || c.kind !== "item" || c.hidden) return null;
    const w = c.hit.item;
    if (!xc(w) || Xt(w)) return null;
    const I = kc(w, re);
    return I ? { item: w, action: I } : null;
  }, [re, Xt]), on = We(() => {
    if (!re || bt) return [];
    const c = [];
    return Ae.forEach((w, I) => {
      const O = Nt(w);
      O && c.push({ item: O.item, rowIndex: st + I, action: O.action });
    }), c;
  }, [re, bt, Ae, st, Nt]), Hn = We(
    () => rt ? on : on.filter((c) => c.rowIndex === Se),
    [on, Se]
  ), sn = se(() => {
    const c = Ue.current;
    if (!c) return;
    const w = c.getBoundingClientRect(), I = c.querySelector("[data-search-scroller]"), O = (I == null ? void 0 : I.getBoundingClientRect()) ?? w;
    let X = O.top;
    for (const Re of c.querySelectorAll("[data-sticky-header]"))
      for (const je of Array.from(Re.children)) {
        const at = je.getBoundingClientRect();
        at.height > 0 && at.top <= O.top + 1 && at.bottom > X && at.bottom < O.bottom && (X = Math.min(at.bottom, O.bottom));
      }
    const he = {
      top: Math.round(Math.max(0, X - w.top)),
      right: Math.round(Math.max(0, w.right - O.right)),
      bottom: Math.round(Math.max(0, w.bottom - O.bottom)),
      left: Math.round(Math.max(0, O.left - w.left))
    };
    Fn((Re) => JSON.stringify(Re) === JSON.stringify(he) ? Re : he);
    const Pe = new Set(Hn.map((Re) => Re.item.id)), De = {};
    for (const Re of on) {
      if (!Pe.has(Re.item.id)) continue;
      const je = c.querySelector(`[data-search-row="${Re.rowIndex}"]`);
      if (!je) continue;
      const at = je.querySelector("[data-search-edit-slot]"), dt = je.getBoundingClientRect(), Jt = at ? at.getBoundingClientRect() : null, Ot = Jt ?? {
        top: dt.top + (dt.height - Ge) / 2,
        bottom: dt.top + (dt.height + Ge) / 2,
        left: dt.right - Ge - 4,
        width: Ge,
        height: Ge
      };
      Ot.bottom <= X || Ot.top >= O.bottom || (De[Re.item.id] = {
        top: Math.round(Ot.top - w.top),
        left: Math.round(Ot.left - w.left),
        width: Math.round(Jt ? Ot.width : Ge),
        height: Math.round(Jt ? Ot.height : Ge)
      });
    }
    Dt((Re) => JSON.stringify(Re) === JSON.stringify(De) ? Re : De);
  }, [on, Hn, Ge]);
  tt(() => {
    !Z || bt || !re || sn();
  }, [Z, bt, re, sn, Ae, Ce, Se, j, Qe.ready, Qe.left, Qe.top, e, $e.count]), ue(() => {
    var X, he;
    if (!Z || bt || !re) return;
    const c = (X = Ue.current) == null ? void 0 : X.querySelector("[data-search-scroller]");
    if (!c) return;
    let w = 0;
    const I = () => {
      w || (w = requestAnimationFrame(() => {
        w = 0, sn();
      }));
    };
    c.addEventListener("scroll", I, { passive: !0 }), window.addEventListener("resize", I);
    let O = null;
    if (typeof ResizeObserver < "u") {
      O = new ResizeObserver(I), O.observe(c);
      for (const Pe of ((he = Ue.current) == null ? void 0 : he.querySelectorAll("[data-search-group-items]")) ?? [])
        O.observe(Pe);
    }
    return () => {
      c.removeEventListener("scroll", I), window.removeEventListener("resize", I), O == null || O.disconnect(), w && cancelAnimationFrame(w);
    };
  }, [Z, bt, re, sn, Ce]);
  const fn = se(() => {
    const c = (we == null ? void 0 : we.current) ?? ut.current;
    if (!c) return null;
    const w = [];
    ot.current && w.push(ot.current), w.push(...Array.from(c.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const I of w) {
      if (!I.isConnected || I.getAttribute("tabindex") === "-1" || I.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const O = I.ownerDocument.defaultView;
      if (O) {
        const X = O.getComputedStyle(I);
        if (X.display === "none" || X.visibility === "hidden") continue;
      }
      return I;
    }
    return null;
  }, [we]), Ut = se(() => {
    var c;
    (c = fn()) == null || c.focus({ preventScroll: !0 });
  }, [fn]), E = se((c) => {
    var Pe;
    if (xt.current) return;
    const w = Ae.find((De) => De.kind === "item" && !De.hidden && De.hit.item.id === c), I = Nt(w);
    if (!I) return;
    const { item: O, action: X } = I;
    xt.current = c, tr(c), (Pe = zt.current) == null || Pe.call(zt, !0);
    let he;
    try {
      he = Promise.resolve(X.open());
    } catch {
      he = Promise.resolve("unavailable");
    }
    he.catch(() => "unavailable").then(() => {
      var dt, Jt, Ot;
      if (!Kn.current) return;
      xt.current = null, tr(null), (dt = zt.current) == null || dt.call(zt, !1);
      const De = ((Jt = (we == null ? void 0 : we.current) ?? ut.current) == null ? void 0 : Jt.ownerDocument) ?? document, Re = De.activeElement, je = Re instanceof Element ? Re : null;
      (!je || je === De.body || je === De.documentElement || !!((Ot = je.closest) != null && Ot.call(je, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Ut();
    });
  }, [Ae, Nt, Ut, we]), K = se((c) => {
    const w = zn.current.get(c);
    return !w || !w.isConnected ? !1 : (w.focus({ preventScroll: !0 }), !0);
  }, []), ne = se(() => {
    Ut();
  }, [Ut]), ke = se((c) => {
    if (Me) {
      Me(c);
      return;
    }
    const w = fn();
    if (w) {
      const I = Wn(w), O = c ? I.prev[0] : I.next[0];
      O ? O.focus() : w.blur();
    }
  }, [Me, fn]), pe = se((c = !0) => {
    var w;
    xt.current || (ee(!1), n === "expandable" && ((w = ot.current) == null || w.blur(), Xe(!1), c && requestAnimationFrame(() => {
      ho(ut.current) && po(ut.current, qt.current);
    })), L || ve(""), Oe(0), it(S ? Be : /* @__PURE__ */ new Set()), h == null || h());
  }, [n, h, ve, S, Be, L, ee]);
  ue(() => {
    if (j.trim() || !S) {
      it((c) => c.size ? /* @__PURE__ */ new Set() : c);
      return;
    }
    it((c) => c.size === Be.size && [...Be].every((w) => c.has(w)) ? c : Be);
  }, [j, S, Be]);
  const Ee = T(!1), Ve = T(!1);
  tt(() => {
    if (!Z) {
      Ee.current = !1, Ve.current = !1, kt(!1), S || it((X) => X.size ? /* @__PURE__ */ new Set() : X);
      return;
    }
    if (Ee.current || !y || j.trim()) return;
    const c = N ? [N] : [...(D == null ? void 0 : D.selectedIds) ?? []], w = new Set(c), I = w.size ? t.filter((X) => e.some((he) => he.group === X.key && w.has(he.id))).map((X) => X.key) : [];
    if (I.length === 0) {
      Ee.current = !0;
      return;
    }
    const O = b === "single" ? I.slice(0, 1) : I;
    if (!O.every((X) => Ce.has(X))) {
      Ve.current = !0, kt(!0), it(new Set(O));
      return;
    }
    if (oe && N) {
      const X = yt.findIndex((he) => he.kind === "item" && he.hit.item.id === N);
      X >= 0 && Oe(X);
    }
    Ee.current = !0;
  }, [Z, y, j, t, e, N, D == null ? void 0 : D.selectedIds, b, Ce, yt, oe, Oe, S]);
  const Te = se((c) => {
    it((w) => {
      const I = new Set(w);
      return I.has(c) ? I.delete(c) : (b === "single" && I.clear(), I.add(c)), I;
    });
  }, [b]), ct = se(() => {
    var w;
    if (Z) {
      (w = ot.current) == null || w.focus();
      return;
    }
    if (In.current(), n === "expandable" && !ye) {
      const I = ut.current;
      if (I) {
        const O = I.style.transition, X = I.style.width;
        I.style.transition = "none", I.style.width = `${Q}px`;
        const he = I.getBoundingClientRect();
        _t.current = { left: he.left, top: he.top, width: he.width, height: he.height }, I.style.width = X, I.offsetWidth, I.style.transition = O, window.clearTimeout($t.current), $t.current = window.setTimeout(() => {
          _t.current = null;
        }, Yt + 80);
      }
    }
    Xe(!0), ee(!0);
    const c = N ? Ae.findIndex((I) => I.kind === "item" && I.hit.item.id === N) : -1;
    Oe(c >= 0 ? st + c : oe ? st : -1);
  }, [Z, n, ye, Q, st, Ae, N, oe]);
  ue(() => () => {
    window.clearTimeout($t.current), _t.current = null;
  }, []), ue(() => {
    Z || (Mt.current = null), St.current = null;
  }, [Z, j]), tt(() => {
    var c;
    n !== "expandable" || !ye || !Z || !U || (c = ot.current) == null || c.focus({ preventScroll: !0 });
  }, [n, ye, Z, U]);
  const Ct = T(pe);
  Ct.current = pe;
  const It = Z && !de && (n === "inline" || ye);
  ue(() => {
    var O;
    if (!It) return;
    const c = ((O = ut.current) == null ? void 0 : O.ownerDocument) ?? document, w = c.defaultView;
    if (!w) return;
    const I = (X) => {
      if (X.key !== "Escape" || X.defaultPrevented || xt.current) return;
      const he = X.target, Pe = c.activeElement, De = (je) => {
        var at, dt;
        return !!je && (je instanceof Element || je.nodeType === 1) && (((at = je.closest) == null ? void 0 : at.call(je, "[data-search-edit]")) || ((dt = nr.current) == null ? void 0 : dt.contains(je)));
      };
      if (De(Pe) || De(he)) return;
      const Re = (je) => {
        var at, dt;
        return !!je && (((at = ut.current) == null ? void 0 : at.contains(je)) || ((dt = Ue.current) == null ? void 0 : dt.contains(je)));
      };
      !Re(Pe) && !Re(he) || (X.preventDefault(), X.stopImmediatePropagation(), Ct.current());
    };
    return w.addEventListener("keydown", I, !0), () => w.removeEventListener("keydown", I, !0);
  }, [It]), ue(() => {
    var I;
    if (!Z) return;
    const c = ((I = ut.current) == null ? void 0 : I.ownerDocument) ?? Pt;
    if (!c) return;
    const w = (O) => {
      var he, Pe, De, Re;
      if (xt.current) return;
      const X = ((he = O.composedPath) == null ? void 0 : he.call(O)[0]) ?? O.target;
      !X || typeof X.nodeType != "number" || (Pe = ut.current) != null && Pe.contains(X) || (De = Ue.current) != null && De.contains(X) || (Re = we == null ? void 0 : we.current) != null && Re.contains(X) || pe(!1);
    };
    return c.addEventListener("pointerdown", w, !0), () => c.removeEventListener("pointerdown", w, !0);
  }, [Z, pe, Pt, we]);
  const jt = se((c) => {
    var w;
    if (!xt.current && !(c.kind === "item" && Xt(c.hit.item))) {
      if (c.kind === "item" ? Mt.current = c.hit.item.id : (c.kind === "group" || c.kind === "action") && (Mt.current = null), c.kind === "group") {
        if (Je) {
          const I = (w = D == null ? void 0 : D.groupToken) == null ? void 0 : w.call(D, c.group.key);
          if (I) {
            $e.canToggle(I) && $e.toggle(I);
            return;
          }
          const O = e.filter((X) => X.group === c.group.key && X.checkable !== !1 && rn.has(X.id) && !$e.isDisabled(X.id)).map((X) => X.id);
          O.length && $e.toggleGroup(O);
          return;
        }
        a ? (a(c.group), p && pe()) : wt && Te(c.group.key);
        return;
      }
      if (c.kind === "item") {
        if (Je) {
          if ($e.canToggle(c.hit.item.id)) {
            const I = vt.findIndex((X) => X.row === c), O = (X) => {
              const he = vt[X];
              return (he == null ? void 0 : he.row.kind) === "item" ? he.row.hit.item.id : null;
            };
            St.current = I < 0 ? null : { up: O(I - 1), down: O(I + 1) }, $e.toggle(c.hit.item.id), Oe(-1, "keyboard");
          }
          return;
        }
        m(c.hit.item), p && pe();
        return;
      }
      if (c.kind === "action") {
        const I = c.source === "leading" ? G : c.source === "footer" ? _ : V, O = I == null ? void 0 : I[c.actionIndex];
        O && O.onClick(j), p && pe();
      }
    }
  }, [pe, p, V, _, wt, Xt, e, G, D, Je, vt, m, a, j, $e, Oe, Te, rn]), Qt = (c) => {
    if (vt.length === 0) return;
    const w = St.current, I = c === 1 ? w == null ? void 0 : w.down : w == null ? void 0 : w.up;
    if (I != null) {
      const Pe = vt.find(
        (De) => De.row.kind === "item" && De.row.hit.item.id === I
      );
      if (Pe) {
        St.current = null, Oe(Pe.index);
        return;
      }
    }
    let O = Se;
    if (O < 0 && Mt.current) {
      const Pe = vt.find(
        (De) => De.row.kind === "item" && De.row.hit.item.id === Mt.current
      );
      Pe && (O = Pe.index);
    }
    const X = vt.findIndex((Pe) => Pe.index === O), he = X < 0 ? 0 : (X + c + vt.length) % vt.length;
    Oe(vt[he].index);
  };
  No(ht, () => ({
    moveHighlight: Qt,
    activateHighlighted: () => {
      if (Kt.current) return !1;
      const c = Se >= 0 ? yt[Se] : void 0;
      return c ? (jt(c), Oe(-1, "keyboard"), !0) : !1;
    },
    close: pe,
    selectAll: () => {
      Je && $e.setAll(!0);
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
      if (re && c.key === "F2" && Z) {
        if (Wt(c)) return;
        c.preventDefault(), c.stopPropagation();
        const w = Nt(Se >= 0 ? yt[Se] : void 0);
        w && K(w.item.id);
        return;
      }
      if (re && c.key === "Enter" && c.altKey && Z) {
        if (Wt(c)) return;
        c.preventDefault(), c.stopPropagation();
        const w = Nt(Se >= 0 ? yt[Se] : void 0);
        w && E(w.item.id);
        return;
      }
      if (Je && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
        c.preventDefault(), c.stopPropagation(), $e.setAll(!0);
        return;
      }
      if (c.key === "ArrowDown")
        c.preventDefault(), Z ? Qt(1) : ct();
      else if (c.key === "ArrowUp")
        c.preventDefault(), Qt(-1);
      else if ((c.key === "ArrowRight" || c.key === "ArrowLeft") && y && Z && !j.trim()) {
        const w = yt[Se];
        if ((w == null ? void 0 : w.kind) === "group") {
          const I = Ce.has(w.group.key);
          (c.key === "ArrowRight" || I) && (c.preventDefault(), Te(w.group.key));
        } else if ((w == null ? void 0 : w.kind) === "item" && c.key === "ArrowLeft" && w.hit.item.group) {
          c.preventDefault();
          const I = w.hit.item.group;
          Ce.has(I) && Te(I);
          const O = yt.findIndex((X) => X.kind === "group" && X.group.key === I);
          O >= 0 && Oe(O);
        }
      } else if (c.key === "Enter") {
        if (c.preventDefault(), Wt(c)) return;
        const w = yt[Se] ?? yt[0];
        w && jt(w);
      } else c.key === "Escape" && (c.preventDefault(), pe());
    }
  }, ai = (c) => {
    xt.current || n === "expandable" && !ye || (ve(c), Z || ee(!0));
  };
  ue(() => {
    if ($) {
      const w = j.trim().toLowerCase();
      if (!w) {
        const O = N ? Ae.findIndex((X) => X.kind === "item" && X.hit.item.id === N) : -1;
        Oe(O >= 0 ? st + O : -1);
        return;
      }
      const I = Ae.findIndex((O) => O.kind === "item" && O.hit.item.label.toLowerCase().includes(w));
      Oe(I >= 0 ? st + I : -1);
      return;
    }
    if (L) {
      const w = j.trim().toLowerCase();
      if (!!w && e.some((X) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (X.tone !== "create" || !Je) && (X.id.toLowerCase() === w || X.label.toLowerCase() === w)
      ))) {
        Oe(-1);
        return;
      }
      const O = Ae.findIndex((X) => X.kind === "item" && X.hit.item.tone !== "create");
      if (O >= 0) {
        Oe(st + O);
        return;
      }
    }
    const c = Ae.findIndex((w) => w.kind === "item");
    Oe(c >= 0 ? st + c : st);
  }, [j]), ue(() => {
    if (!Z || j.trim()) return;
    const c = N ? Ae.findIndex((w) => w.kind === "item" && w.hit.item.id === N) : -1;
    Oe(c >= 0 ? st + c : oe ? st : -1);
  }, [Z]), tt(() => {
    Z && In.current();
  }, [Z]);
  const li = (c) => /* @__PURE__ */ Y("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ie == null ? void 0 : ie.map((w) => /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        "aria-label": w.label,
        title: w.label,
        tabIndex: ye ? 0 : -1,
        onMouseDown: (I) => I.preventDefault(),
        onClick: () => {
          w.onClick(j, { close: pe }), w.keepOpen || pe();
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
    j && /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: ye ? 0 : -1,
        onMouseDown: (w) => w.preventDefault(),
        onClick: c,
        style: { width: be.box, height: be.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ d(Xn, { size: be.icon })
      }
    )
  ] }), ui = i === void 0 ? /* @__PURE__ */ d(lr, { className: "w-3.5 h-3.5" }) : i, di = s === void 0 ? ui : s, ir = di ? /* @__PURE__ */ d(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: be.icon, height: be.icon },
      children: di
    }
  ) : null, wo = /* @__PURE__ */ Y("div", { className: "relative w-full", children: [
    ir,
    /* @__PURE__ */ d(
      "input",
      {
        ref: ot,
        value: j,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": Z && !bt,
        "aria-controls": `${F}-listbox`,
        "aria-activedescendant": bt ? void 0 : Pn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": re ? "Alt+Enter F2" : void 0,
        onChange: (c) => ai(c.target.value),
        onFocus: () => {
          k && ct();
        },
        onClick: () => {
          k && ct();
        },
        onKeyDown: rr,
        placeholder: u,
        style: { paddingRight: Tt },
        className: `${pr("sm")} w-full ${ir ? "pl-8" : ""}`
      }
    ),
    li(() => {
      ve(""), Z || ct();
    })
  ] }), xo = /* @__PURE__ */ Y("div", { className: "absolute inset-0", children: [
    ir,
    /* @__PURE__ */ d(
      "input",
      {
        ref: ot,
        value: j,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": Z && !bt,
        "aria-controls": `${F}-listbox`,
        "aria-activedescendant": bt ? void 0 : Pn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": re ? "Alt+Enter F2" : void 0,
        onChange: (c) => ai(c.target.value),
        onFocus: () => {
          k && ye && ct();
        },
        onClick: () => {
          k && ye && ct();
        },
        onKeyDown: rr,
        placeholder: u,
        tabIndex: ye ? 0 : -1,
        style: { paddingRight: Tt },
        className: `${pr("sm")} h-full w-full ${ir ? "pl-8" : ""}`
      }
    ),
    li(() => {
      ve(""), !Z && ye && ct();
    })
  ] });
  ue(() => {
    if (!Z || Kt.current) return;
    const c = Ue.current;
    ln(
      c == null ? void 0 : c.querySelector(`[data-search-row="${Se}"]`),
      "nearest",
      (c == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null
    );
  }, [Z, Se]);
  const Dr = T(Ae);
  Dr.current = Ae;
  const fi = T(N);
  fi.current = N;
  const hi = T(D == null ? void 0 : D.selectedIds);
  hi.current = D == null ? void 0 : D.selectedIds, tt(() => {
    if (!Z || !Ve.current || !lt) return;
    const c = Ue.current;
    if (!c) return;
    const w = N ? [N] : [...(D == null ? void 0 : D.selectedIds) ?? []];
    if (!w.length) {
      Ve.current = !1;
      return;
    }
    const I = new Set(w), O = Ae.findIndex((he) => he.kind === "item" && I.has(he.hit.item.id));
    if (O < 0) {
      Ve.current = !1;
      return;
    }
    const X = c.querySelector(`[data-search-row="${st + O}"]`);
    X && (ln(X, "center", c.querySelector("[data-search-scroller]") ?? null), Ve.current = !1);
  }, [Z, Ce, Ae, N, D == null ? void 0 : D.selectedIds, lt, st]), tt(() => {
    lt && kt(!1);
  }, [lt]);
  const pi = Qi({
    open: Z,
    block: "center",
    ready: Qe.ready,
    scroller: () => {
      var c;
      return ((c = Ue.current) == null ? void 0 : c.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var I;
      let c = -1;
      const w = fi.current;
      if (w)
        c = Dr.current.findIndex((O) => O.kind === "item" && O.hit.item.id === w);
      else {
        const O = hi.current;
        if (O && O.length) {
          const X = new Set(O);
          c = Dr.current.findIndex((he) => he.kind === "item" && X.has(he.hit.item.id));
        }
      }
      return c < 0 ? null : ((I = Ue.current) == null ? void 0 : I.querySelector(`[data-search-row="${c}"]`)) ?? null;
    }
  }), Nr = (c, w, I = !1) => {
    const O = Se === w, X = !Je && N !== void 0 && c.hit.item.id === N, he = Je ? $e.isSelected(c.hit.item.id) : X, Pe = Xt(c.hit.item), De = Je && !$e.canToggle(c.hit.item.id), Re = c.hit.item.tone === "create" ? P === "light" ? { background: O ? "#d1fae5" : "#ecfdf5", color: O ? "#065f46" : "#047857" } : { background: O ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: O ? "#d1fae5" : "#6ee7b7" } : void 0, at = !!re && c.hit.item.tone !== "create" && c.hit.item.checkable !== !1 && !Pe ? /* @__PURE__ */ d(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Ge, height: Ge }
      }
    ) : void 0;
    return /* @__PURE__ */ Y(
      "button",
      {
        type: "button",
        role: "option",
        id: `${F}-opt-${w}`,
        "aria-selected": he,
        "aria-disabled": Pe || De ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": c.hit.item.id,
        "data-search-row": w,
        "data-search-create": c.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (dt) => dt.preventDefault(),
        onPointerMove: (dt) => pt(w, dt),
        onClick: () => jt(c),
        style: { ...fe, ...I ? Fe : null, ...c.hit.item.rowStyle, ...Re },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${H.itemDefault} ${c.hit.item.rowClassName ?? ""} ${X ? "ui-item-selected" : ""} ${O ? "ui-item-highlighted" : ""} ${Pe ? "opacity-30 pointer-events-none" : De ? "opacity-50" : ""}`,
        children: [
          Je && c.hit.item.checkable !== !1 && /* @__PURE__ */ d(hr, { checked: he, disabled: Pe || De, indicator: D == null ? void 0 : D.indicator }),
          ze ? /* @__PURE__ */ Y(nt, { children: [
            /* @__PURE__ */ d("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: ze(c.hit.item, { checked: he, disabled: Pe }) }),
            at
          ] }) : /* @__PURE__ */ Y(nt, { children: [
            c.hit.item.icon && /* @__PURE__ */ d("span", { className: `${H.icon} shrink-0`, children: c.hit.item.icon }),
            /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: c.hit.item.label }),
            at,
            (c.hit.detail || c.hit.item.detail) && /* @__PURE__ */ d("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: c.hit.detail || c.hit.item.detail }),
            X && /* @__PURE__ */ d(mr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${c.hit.item.id}`
    );
  }, ko = (c, w) => {
    var mi;
    const I = Ce.has(c.group.key), O = y && !j.trim(), X = wt, he = X && Se === w, Pe = Je ? e.filter((Ze) => Ze.group === c.group.key && rn.has(Ze.id) && Ze.checkable !== !1) : [], De = Pe.filter((Ze) => !$e.isDisabled(Ze.id)).map((Ze) => Ze.id), Re = Je ? (mi = D == null ? void 0 : D.groupToken) == null ? void 0 : mi.call(D, c.group.key) : void 0, je = !!Re && $e.isSelected(Re), at = je ? "all" : De.length > 0 ? $e.groupState(De) : "none", dt = je ? Pe.length : Pe.reduce((Ze, Eo) => Ze + ($e.isSelected(Eo.id) ? 1 : 0), 0), Jt = Je && /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${c.group.label}`,
        onMouseDown: (Ze) => Ze.preventDefault(),
        onClick: (Ze) => {
          Ze.stopPropagation(), Re ? $e.toggle(Re) : De.length && $e.toggleGroup(De);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Re || De.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ d(
          hr,
          {
            checked: at === "all",
            indeterminate: at === "some",
            disabled: !Re && De.length === 0,
            indicator: D == null ? void 0 : D.indicator
          }
        )
      }
    ), Ot = Je ? /* @__PURE__ */ Y("span", { className: `shrink-0 tabular-nums text-[10px] ${X ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      dt,
      "/",
      Pe.length
    ] }) : c.group.count !== void 0 && /* @__PURE__ */ d("span", { className: `shrink-0 tabular-nums ${X ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: c.group.count });
    return X ? /* @__PURE__ */ d("div", { "data-sticky-header": !0, children: /* @__PURE__ */ Y(
      "div",
      {
        role: "option",
        id: `${F}-opt-${w}`,
        "aria-selected": !1,
        "aria-expanded": O ? I : void 0,
        "data-search-group": c.group.key,
        "data-search-row": w,
        onMouseDown: (Ze) => Ze.preventDefault(),
        onPointerMove: (Ze) => pt(w, Ze),
        onClick: () => {
          O && Te(c.group.key);
        },
        style: fe,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${H.itemDefault} ${he ? "ui-item-highlighted" : ""}`,
        children: [
          Jt,
          /* @__PURE__ */ Y(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Ze) => Ze.preventDefault(),
              onClick: (Ze) => {
                Ze.stopPropagation(), jt(c);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                c.group.icon && /* @__PURE__ */ d("span", { className: `${H.icon} shrink-0`, children: c.group.icon }),
                /* @__PURE__ */ d("span", { className: "truncate", children: c.group.label })
              ]
            }
          ),
          /* @__PURE__ */ d("span", { className: "min-w-0 flex-1" }),
          Ot,
          O && /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${I ? "Collapse" : "Expand"} ${c.group.label}`,
              "aria-expanded": I,
              onMouseDown: (Ze) => Ze.preventDefault(),
              onClick: (Ze) => {
                Ze.stopPropagation(), Te(c.group.key);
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
    ) }, `group:${c.group.key}`) : /* @__PURE__ */ d("div", { "data-sticky-header": !0, children: /* @__PURE__ */ Y(
      "div",
      {
        role: "presentation",
        "data-search-group": c.group.key,
        "data-search-row": w,
        style: et,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Jt,
          c.group.icon && /* @__PURE__ */ d("span", { className: `${H.icon} shrink-0`, children: c.group.icon }),
          /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: c.group.label }),
          Ot
        ]
      }
    ) }, `group:${c.group.key}`);
  }, Cr = (c, w) => {
    var X;
    const I = Se === w, O = c.source === "leading" ? G : c.source === "footer" ? _ : V;
    return /* @__PURE__ */ Y(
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
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${H.itemDefault} ${I ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ d("span", { className: `${H.icon} shrink-0`, children: ((X = O == null ? void 0 : O[c.actionIndex]) == null ? void 0 : X.icon) || /* @__PURE__ */ d(gr, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: c.label })
        ]
      },
      `${c.source || "empty"}:${c.actionIndex}`
    );
  }, So = () => /* @__PURE__ */ d("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: z ? z({ query: j, close: pe }) : /* @__PURE__ */ Y(nt, { children: [
    /* @__PURE__ */ d("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ d(lr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ d("div", { className: "text-xs font-medium text-zinc-500", children: W || `No matches for “${j.trim()}”` }),
    /* @__PURE__ */ d("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: B || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), or = [];
  for (let c = 0; c < Ae.length; c++) {
    const w = Ae[c];
    if (w.kind === "group") {
      const I = [];
      let O = c + 1;
      for (; O < Ae.length && Ae[O].kind === "item" && Ae[O].hit.item.group === w.group.key; )
        I.push({ row: Ae[O], index: O }), O++;
      or.push({ group: w, index: c, items: I }), c = O - 1;
    } else w.kind === "item" ? or.push({ row: w, index: c }) : or.push({ row: w, index: c });
  }
  const $o = re && !bt && on.length > 0, Ar = Z || bn ? _r(
    /* @__PURE__ */ Y(
      "div",
      {
        ref: er,
        id: `${F}-panel`,
        "data-search-panel": !0,
        "data-theme": P,
        "data-search-editing": bt ? "" : void 0,
        "aria-hidden": bt ? !0 : void 0,
        inert: bt ? !0 : void 0,
        onPointerEnter: pi.engage,
        onPointerDown: (c) => {
          c.stopPropagation(), pi.engage();
        },
        onMouseDown: (c) => c.stopPropagation(),
        onClick: (c) => c.stopPropagation(),
        onTransitionEnd: (c) => {
          c.target instanceof Element && c.target.matches("[data-search-group-items]") && sn();
        },
        onPointerLeave: () => {
          Kt.current && Oe(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: Qe.left,
          top: Qe.top,
          width: J ?? (n === "expandable" ? Q : Zn || void 0),
          minWidth: v,
          maxHeight: Qe.maxH,
          visibility: Qe.ready && !bt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ Y(
            "div",
            {
              id: `${F}-listbox`,
              role: "listbox",
              "aria-label": u,
              "aria-multiselectable": Je ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                gt && /* @__PURE__ */ Y("div", { className: "shrink-0 pb-1", children: [
                  Bt.map((c, w) => Cr(c, w)),
                  Ae.length > 0 && /* @__PURE__ */ d("div", { className: H.separator })
                ] }),
                /* @__PURE__ */ Y("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ae.length === 0 && /* @__PURE__ */ d("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: z ? z({ query: j, close: pe }) : /* @__PURE__ */ d(nt, { children: "Type to search…" }) }),
                  or.map((c) => {
                    if (c.group) {
                      const O = Ce.has(c.group.group.key), X = c.items || [];
                      return /* @__PURE__ */ Y(Lt.Fragment, { children: [
                        ko(c.group, st + c.index),
                        dn && /* @__PURE__ */ d(
                          "div",
                          {
                            "data-search-group-items": c.group.group.key,
                            "aria-hidden": !O,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: O ? "1fr" : "0fr",
                              opacity: O ? 1 : 0,
                              transition: lt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ d("div", { className: "overflow-hidden flex flex-col", children: X.map((he) => Nr(he.row, st + he.index, !0)) })
                          }
                        ),
                        !dn && X.map((he) => Nr(he.row, st + he.index, !0))
                      ] }, `group:${c.group.group.key}`);
                    }
                    const w = c.row, I = st + c.index;
                    return w.kind === "empty" ? So() : w.kind === "action" ? Cr(w, I) : w.kind === "item" ? Nr(w, I) : null;
                  })
                ] }),
                nn.length > 0 && /* @__PURE__ */ Y("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ d("div", { className: H.separator }),
                  nn.map((c, w) => Cr(c, st + Ae.length + w))
                ] }),
                Je && (D == null ? void 0 : D.footer) !== !1 && /* @__PURE__ */ d(
                  ro,
                  {
                    count: $e.count,
                    max: D == null ? void 0 : D.max,
                    hiddenCount: (D == null ? void 0 : D.hiddenNote) === !1 ? 0 : $e.hiddenCount,
                    clear: (D == null ? void 0 : D.clear) !== !1,
                    theme: P,
                    onClear: $e.clear,
                    hero: (D == null ? void 0 : D.mode) === "live" ? void 0 : {
                      label: Ln,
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
          $o && /* @__PURE__ */ d(
            "div",
            {
              ref: nr,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: Vt ? { clipPath: `inset(${Vt.top}px ${Vt.right}px ${Vt.bottom}px ${Vt.left}px)` } : void 0,
              children: Hn.map(({ item: c, action: w }) => {
                const I = On[c.id];
                return I ? /* @__PURE__ */ d(
                  Dc,
                  {
                    itemId: c.id,
                    label: w.label,
                    box: Ge,
                    iconSize: ft,
                    tabIndex: rt ? 0 : -1,
                    buttonRef: (O) => {
                      O ? zn.current.set(c.id, O) : zn.current.delete(c.id);
                    },
                    style: { position: "absolute", top: I.top, left: I.left, width: Math.max(I.width, Ge), height: Math.max(I.height, Ge) },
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
    He ?? M ?? (Pt == null ? void 0 : Pt.body) ?? document.body
  ) : null;
  return de ? /* @__PURE__ */ Y(nt, { children: [
    /* @__PURE__ */ d("div", { ref: ut, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Ar
  ] }) : n === "inline" ? /* @__PURE__ */ Y("div", { ref: ut, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    wo,
    Ar
  ] }) : /* @__PURE__ */ d(
    ci,
    {
      expanded: ye,
      collapsedWidth: R,
      expandedWidth: Q,
      rootRef: ut,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: Ye ? Ye({ open: Z, expanded: ye, toggle: ct }) : /* @__PURE__ */ d(
        Yn,
        {
          ref: qt,
          type: "button",
          variant: o,
          size: "minimal",
          theme: P === "dark" ? "dark" : "light",
          icon: ui,
          onClick: ct,
          className: `w-full justify-start ${ye ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: ye ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ d("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ Y(nt, { children: [
        xo,
        Ar
      ] })
    }
  );
}
function an(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function go(e, t, n = "id") {
  const r = t.find((i) => an(i, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function Cc(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function Or(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function pn(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const i = t.find((l) => an(l, n) === r);
  if (i) return an(i, n);
  const s = r.toLowerCase(), o = t.find((l) => l.label.toLowerCase() === s);
  return o ? an(o, n) : r;
}
function Ni(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const s of Cc(e)) {
    const o = pn(s, t, n);
    !o || r.has(o) || (r.add(o), i.push(o));
  }
  return i;
}
function Ac(e, t, n, r, i) {
  if (i) return Ni(e, t, n);
  const s = new Set(t.map((l) => an(l, n))), o = Ni(e, t, n).filter((l) => s.has(l));
  return o.length === 0 && e.trim() !== "" ? [...r] : o;
}
function Mc(e, t, n = "id") {
  const r = e.split(",").map((l) => l.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), s = /* @__PURE__ */ new Set(), o = [];
  for (const l of i) {
    const u = pn(l, t, n);
    !u || s.has(u) || (s.add(u), o.push(u));
  }
  return o;
}
function Pc(e, t, n, r) {
  const i = t.split(",").map((a) => a.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Or(e), usable: !1 };
  const o = e.split(",").map((a) => a.trim()), l = e.trimEnd().endsWith(",");
  let u = -1;
  for (let a = 0; a < o.length; a += 1)
    o[a] && (u = a);
  const g = [], f = /* @__PURE__ */ new Set();
  let m = "";
  for (let a = 0; a < o.length; a += 1) {
    const h = o[a];
    if (!h) continue;
    const p = a === u && !l, k = a < i.length && i[a] === h && a < n.length;
    if (p && !k) {
      m = h;
      continue;
    }
    const y = k ? n[a] : r(h);
    y && !f.has(y) && (f.add(y), g.push(y));
  }
  return { keys: g, query: m, usable: !0 };
}
function Rc(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return t.some((s) => an(s, n).toLowerCase() === i || s.label.toLowerCase() === i);
}
function Ic(e, t, n = "id") {
  const r = new Set(t.map((i) => an(i, n)));
  return e.filter((i) => !r.has(i));
}
function Ci(e, t, n, r, i) {
  return i ? i([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((s) => go(s, t, n)).join(", ");
}
const Lc = () => {
};
function Sa({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: s = "multiple",
  appearance: o = "inline",
  display: l = "names",
  formatDisplay: u,
  formatEditing: g,
  renderTrigger: f,
  renderItem: m,
  editRecord: a,
  badge: h,
  trailing: p,
  anchoredKeys: k,
  anchoredLabel: y = "Element link anchor",
  placeholder: S = "Select…",
  readOnly: b = !1,
  inputReadOnly: C = !1,
  disabled: N = !1,
  autoFocus: U = !1,
  defaultOpen: R = !1,
  selectAllOnOpen: Q = !0,
  uppercase: J = !1,
  allowFreeText: v = !0,
  theme: $,
  className: x = "",
  style: P,
  panelWidth: A,
  panelMinWidth: W,
  initialQuery: B,
  keepAllRows: z = !1,
  maxMenuHeight: V,
  portalTarget: G,
  autoGrow: te = !1,
  skipComma: _ = !1,
  collapsedWidth: ie = 140,
  expandedWidth: D = 280,
  createLabel: Le,
  onCreateItem: Ne,
  onExit: de,
  onEscape: we,
  onTabExit: He,
  loadItems: Ye,
  emptyTitle: ze,
  emptyHint: re,
  sortItems: xe,
  max: Me,
  disabledIds: oe,
  indicator: ht,
  browse: Ke,
  groupToken: F
}) {
  const me = gn(), ce = $ ?? (me == null ? void 0 : me.mode) ?? "light", j = mt(), ve = se((E) => an(E, i), [i]), L = We(() => n.map(ve), [n, ve]), q = We(() => new Map(n.map((E) => [ve(E), E])), [n, ve]), le = se((E) => go(E, n, i), [n, i]), Z = We(() => new Set([...k ?? []].map((E) => E.toLowerCase())), [k]), [ee, ye] = ae(!1), [Xe, _e] = ae(""), [Be, Ce] = ae(() => B ?? ""), [it, lt] = ae(Be), [kt, Se] = ae(() => [...e]), [vn, Ht] = ae(null), [Kt, Mt] = ae(!1), St = T(null), Oe = T(null), pt = T(null), ut = T(null), ot = se((E) => {
    if (St.current = E, !te) return;
    const K = E == null ? void 0 : E.closest(".gdg-pad");
    if (ut.current = K ?? (E == null ? void 0 : E.closest("[data-picker-field]")) ?? null, K && E) {
      const ne = K.getBoundingClientRect().left, ke = E.getBoundingClientRect().left - ne;
      E.style.maxWidth = `min(400px, calc(100vw - ${ne + 2 * ke + 8}px))`;
    }
  }, [te]), qt = T(null), Ue = T(null), _t = T(e.join("\0")), $t = T(!1), Pt = T(/* @__PURE__ */ new Set()), M = T(!1), H = T(!1), fe = T(!1), Fe = T(!1), et = T(0), be = T(""), qe = T([...e]), Ge = e.join("\0"), ft = T(!1), Et = T(null), Tt = T(null), Qe = T(null), Rt = T(""), [Zn, $r] = ae(0), [Er, bn] = ae(!1), Mn = T(n);
  Mn.current = n;
  const er = T(it);
  er.current = it;
  const un = !!a && i === "id", Ae = We(() => /* @__PURE__ */ new Set([
    ...oe ?? [],
    ...n.filter((E) => E.disabled).map((E) => ve(E))
  ]), [oe, n, ve]), Bt = se((E, K) => {
    const ne = new Set(K), ke = [], pe = /* @__PURE__ */ new Set();
    for (const Te of E)
      !Te || pe.has(Te) || (pe.add(Te), ke.push(Te));
    let Ee = Me === void 0 ? 1 / 0 : Math.max(0, Me - ke.filter((Te) => ne.has(Te)).length);
    const Ve = [];
    for (const Te of ke) {
      if (ne.has(Te)) {
        Ve.push(Te);
        continue;
      }
      Ae.has(Te) || Ee <= 0 || (Ee -= 1, Ve.push(Te));
    }
    return Ve;
  }, [Me, Ae]), nn = se((E) => E ? e.includes(E) ? !0 : !(Ae.has(E) || Me !== void 0 && e.length >= Me) : !1, [e, Ae, Me]), Gt = We(
    () => Ci(e, n, i, l, u),
    [e, n, i, l, u]
  ), gt = se((E) => {
    if (g) return g([...E], n);
    if (s === "single") return E[0] ? le(E[0]) : "";
    const K = E.map(le).join(", ");
    return _ ? K : E.length ? `${K}, ` : "";
  }, [g, n, s, le, _]), st = se((E) => {
    if (E) {
      ft.current = !0;
      const K = be.current;
      let ne = "";
      if (s === "multiple") {
        if (Tt.current === K && Qe.current)
          ne = Rt.current.trim();
        else if (K.trim() && !K.trimEnd().endsWith(",")) {
          const pe = Or(K), Ee = pn(pe, Mn.current, i);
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
      ft.current = !1, bn(!1), $r((K) => K + 1);
    E && bn(!0);
  }, [s, i, gt]), yt = We(
    () => n.map((E) => `${ve(E)}${E.label}`).join("\0"),
    [n, ve]
  );
  ue(() => {
    const E = Et.current;
    if (!(!E || ft.current || !ee))
      if (s === "multiple") {
        const K = At(qe.current, L), ne = K.length ? gt(K) : "", ke = Sc(ne, E.liveQuery, _);
        ke !== be.current && (be.current = ke, _e(ke)), ke === be.current && (Tt.current = ke, Qe.current = K, Rt.current = E.liveQuery), ke !== E.previousText && (Et.current = null);
      } else {
        const K = qe.current[0];
        if (!K || E.previousSingleDisplay === null) return;
        const ne = gt([K]);
        be.current === E.previousSingleDisplay && (ne !== be.current && (be.current = ne, _e(ne), E.previousSingleQuery.trim() && lt(ne), Et.current = null), Tt.current = ne, Qe.current = [K], Rt.current = "");
      }
  }, [yt, Zn, ee, s, L, gt, _]), ue(() => {
    ee || (Se([...e]), qe.current = [...e], _t.current = Ge);
  }, [Ge, ee]);
  const wt = se(() => {
    if (ee || b || N) return;
    $t.current = !1, Et.current = null, M.current = !0;
    const E = gt(e);
    be.current = E, qe.current = [...e], Se([...e]), _e(E), Tt.current = E, Qe.current = [...e], Rt.current = "", lt(Be), Ce(""), ye(!0);
  }, [ee, b, N, e, gt, Be]);
  tt(() => {
    if (!ee) return;
    const E = St.current ?? Oe.current;
    E && (E.focus(), (E instanceof HTMLInputElement || E instanceof HTMLTextAreaElement) && (s === "single" && Q ? E.setSelectionRange(0, E.value.length) : E.setSelectionRange(E.value.length, E.value.length)));
  }, [ee]), tt(() => {
    if (!Fe.current) return;
    Fe.current = !1;
    const E = St.current;
    E && (E.focus(), E.setSelectionRange(E.value.length, E.value.length));
  }, [Xe]), tt(() => {
    if (ee) {
      fe.current = !1;
      return;
    }
    fe.current && (fe.current = !1, o === "morph" && ho(pt.current) && po(pt.current, Oe.current));
  }, [ee, o]), ue(() => {
    (R || U) && wt();
  }, []);
  const vt = s === "single" ? it : Or(Xe), dn = Ye ? vn ?? [] : n, Pn = We(
    () => xe ? xe(dn, kt) : dn,
    [dn, xe, kt]
  ), Je = J ? vt.trim().toUpperCase() : vt.trim(), yn = !!Ne && v && !Kt && !!Je && !Rc(Je, dn, i);
  ue(() => {
    if (!Ye || !ee) return;
    const E = vt.trim();
    if (!E) {
      Ht(null), Mt(!1);
      return;
    }
    Mt(!0);
    const K = ++et.current, ne = setTimeout(() => {
      Ye(E).then((ke) => {
        et.current === K && (Ht(ke), Mt(!1));
      }).catch(() => {
        et.current === K && (Ht([]), Mt(!1));
      });
    }, 400);
    return () => clearTimeout(ne);
  }, [Ye, ee, vt]);
  const Rn = We(() => {
    const E = Pn.filter((K) => !K.hidden).map((K) => ({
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
      id: Je,
      label: Le ? Le(Je) : `Add “${Je}”…`,
      keywords: Je,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), E;
  }, [Pn, ve, oe, yn, Je, Le]), rn = se((E) => {
    const K = E.join("\0");
    if (K !== _t.current) {
      if (cn(E, e)) {
        _t.current = K;
        return;
      }
      if (_t.current = K, t(E), Ne)
        for (const ne of Ic(E, n, i))
          Pt.current.has(ne) || (Pt.current.add(ne), Ne(ne));
    }
  }, [e, t, Ne, n, i]), Tr = se((E, K) => {
    !K || !Ne || !v || n.some((ne) => ve(ne) === E) || Pt.current.has(E) || (Pt.current.add(E), Ne(E));
  }, [Ne, v, n, ve]), $e = se((E = !0, K = !1) => {
    if (ft.current || !M.current || (Et.current = null, K && o === "morph" && (fe.current = !0), M.current = !1, b || N)) return;
    if ($t.current) {
      $t.current = !1;
      return;
    }
    const ne = be.current, ke = J ? ne.toUpperCase() : ne, pe = new Set(L), Ee = Tt.current === ne && !!Qe.current, Ve = s === "single" ? (() => {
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
        const Te = Qe.current, ct = [...Te], Ct = Rt.current.trim();
        if (Ct) {
          const Qt = pn(Ct, n, i);
          Qt && ct.push(Qt);
        }
        const It = Array.from(new Set(ct.filter(Boolean)));
        let jt = At(It, L);
        if (!v) {
          const Qt = jt.filter((rr) => pe.has(rr));
          if (Qt.length === 0 && ke.trim() !== "" && It.length > 0) return [...e];
          jt = Qt;
        }
        return Bt(jt, Te);
      }
      return Bt(
        At(
          Ac(ke, n, i, e, v),
          L
        ),
        e
      );
    })();
    Tt.current = null, Qe.current = null, Rt.current = "", qe.current = Ve, Se(Ve), lt(""), ye(!1), rn(Ve), E && !H.current && (de == null || de());
  }, [b, N, s, n, i, L, v, e, rn, de, o, Bt, nn, J]), In = se((E) => {
    ft.current || (ye(E), E || $e());
  }, [$e]), Ln = se(() => {
    if (ft.current) return;
    Et.current = null, o === "morph" && ee && (fe.current = !0), $t.current = !0, M.current = !1;
    const E = gt(e);
    be.current = E, qe.current = [...e], Se([...e]), _e(E), Tt.current = E, Qe.current = [...e], Rt.current = "", lt(""), ye(!1), we == null || we();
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
      (Te = Ee == null ? void 0 : Ee.closest) != null && Te.call(Ee, "[data-search-edit]") || (ct = Ve == null ? void 0 : Ve.closest) != null && ct.call(Ve, "[data-search-edit]") || (pe.preventDefault(), pe.stopImmediatePropagation(), Ln());
    };
    return K.addEventListener("keydown", ne, !0), () => K.removeEventListener("keydown", ne, !0);
  }, [ee, Ln]);
  const bt = se((E) => {
    Et.current = null;
    const K = At(E, L), ne = gt(K);
    qe.current = K, be.current = ne, Tt.current = ne, Qe.current = K, Rt.current = "", Se(K), Fe.current = !0, _e(ne);
  }, [L, gt]), tr = se((E) => {
    if (ft.current) return;
    Et.current = null;
    const K = E.id;
    o === "morph" && (fe.current = !0), M.current = !1;
    const ne = le(K);
    qe.current = [K], be.current = ne, Tt.current = ne, Qe.current = [K], Rt.current = "", Se([K]), _e(ne), lt(""), ye(!1), rn([K]), H.current || de == null || de();
  }, [le, rn, de, o]), xt = (E) => {
    var K, ne, ke, pe, Ee, Ve;
    if (!ft.current) {
      if (E.key === "Escape") {
        E.preventDefault(), Ln();
        return;
      }
      if (E.key === "Tab") {
        if (He) {
          if (E.preventDefault(), s === "single" && ee) {
            H.current = !0;
            const Te = (K = Ue.current) == null ? void 0 : K.activateHighlighted();
            if (H.current = !1, Te) {
              He(St.current ?? void 0);
              return;
            }
          }
          ee && $e(!1, !0), He(St.current ?? void 0);
          return;
        }
        if (s === "single" && ee) {
          H.current = !0;
          const Te = (ne = Ue.current) == null ? void 0 : ne.activateHighlighted();
          if (H.current = !1, Te) {
            de == null || de();
            return;
          }
        }
        ee && $e(!1, !0), de == null || de();
        return;
      }
      if (un && E.key === "F2" && ee) {
        E.preventDefault(), E.stopPropagation(), (ke = Ue.current) == null || ke.focusEditHighlighted();
        return;
      }
      if (un && E.key === "Enter" && E.altKey) {
        if (Wt(E)) {
          E.preventDefault();
          return;
        }
        if (ee) {
          E.preventDefault(), E.stopPropagation(), (pe = Ue.current) == null || pe.editHighlighted();
          return;
        }
      }
      if (E.key === "ArrowDown" || E.key === "ArrowUp") {
        if (E.preventDefault(), !ee) {
          wt();
          return;
        }
        (Ee = Ue.current) == null || Ee.moveHighlight(E.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (E.key === "Enter") {
        if (E.preventDefault(), E.stopPropagation(), Wt(E) || ee && ((Ve = Ue.current) != null && Ve.activateHighlighted())) return;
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
      const Ee = Qe.current, Ve = gt(Ee), Te = J ? Ve.toUpperCase() : Ve, ct = J ? K.toUpperCase() : K, Ct = Pc(ct, Te, Ee, (It) => pn(It, n, i));
      if (Ct.usable) {
        const It = Bt(Ct.keys, Ee);
        be.current = K, _e(K), Tt.current = K, Qe.current = It, Rt.current = Ct.query, ee || (M.current = !0, $t.current = !1, ye(!0)), cn(It, qe.current) || (qe.current = It, Se(It), (ke = Ue.current) == null || ke.setSelection(It));
        return;
      }
    }
    if (Tt.current = null, Qe.current = null, Rt.current = "", be.current = K, _e(K), s === "single" && lt(K), ee || (M.current = !0, $t.current = !1, ye(!0)), s === "multiple") {
      const Ee = Bt(
        At(Mc(J ? K.toUpperCase() : K, n, i), L),
        e
      );
      qe.current = Ee, Se(Ee), (pe = Ue.current) == null || pe.setSelection(Ee);
    }
  }, zt = (E) => {
    var ne, ke;
    if (ft.current) return;
    const K = E == null ? void 0 : E.relatedTarget;
    if (!((ne = K == null ? void 0 : K.closest) != null && ne.call(K, "[data-search-edit]") || (ke = K == null ? void 0 : K.closest) != null && ke.call(K, "[data-search-edit-layer]")) && M.current) {
      if ($t.current) {
        $t.current = !1;
        return;
      }
      $e();
    }
  }, zn = se((E) => {
    const K = St.current ?? Oe.current, ne = K ? Wn(K) : { next: [], prev: [] }, ke = () => {
      var Ee;
      if (s === "single" && ee) {
        H.current = !0;
        const Ve = (Ee = Ue.current) == null ? void 0 : Ee.activateHighlighted();
        return H.current = !1, !!Ve;
      }
      return !1;
    };
    if (He) {
      if (ke()) {
        He(K ?? void 0);
        return;
      }
      ee && $e(!1, !0), He(K ?? void 0);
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
  }, [s, ee, He, $e, de]), nr = se((E, K) => {
    const ne = q.get(E.id);
    if (!ne)
      return /* @__PURE__ */ Y(nt, { children: [
        /* @__PURE__ */ d(gr, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: E.label })
      ] });
    const ke = !!k && (i === "label" ? Z.has(ne.label.toLowerCase()) : k.has(ve(ne))), pe = (h == null ? void 0 : h(ne)) ?? ne.badge ?? null;
    return /* @__PURE__ */ Y(nt, { children: [
      m ? /* @__PURE__ */ d(nt, { children: m(ne, K.checked) }) : /* @__PURE__ */ Y(nt, { children: [
        ne.icon && /* @__PURE__ */ d("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: ne.icon }),
        /* @__PURE__ */ d("span", { className: "flex-1 truncate", children: ne.label }),
        pe && /* @__PURE__ */ d("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: pe }),
        p == null ? void 0 : p(ne)
      ] }),
      ke && /* @__PURE__ */ d("span", { className: "shrink-0 inline-flex", title: y, "aria-label": y, children: /* @__PURE__ */ d(Lo, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [q, k, Z, i, ve, h, m, p, y]), On = /* @__PURE__ */ d(
    Nc,
    {
      ref: Ue,
      mode: "inline",
      hideTrigger: !0,
      open: ee,
      onOpenChange: In,
      anchorRef: o === "morph" ? qt : te ? ut : pt,
      items: Rn,
      groups: r,
      query: vt,
      onSelect: tr,
      closeOnSelect: s === "single",
      selectedId: s === "single" && kt[0] !== void 0 ? pn(kt[0], n, i) : void 0,
      multiple: s === "multiple" ? {
        selectedIds: kt,
        mode: "live",
        onDraftChange: bt,
        onToggle: Tr,
        onCommit: Lc,
        max: Me,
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
      panelMinWidth: W,
      keepAllRows: z,
      maxMenuHeight: V,
      portalTarget: G
    }
  ), Dt = o === "chip", Vt = o === "wrap", Fn = !Dt && !Vt && te, wn = !ee && !Gt, Xt = ee ? Xe : Gt, Nt = {
    ref: ot,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: ee ? Xe : Dt ? e.join(", ") : Gt,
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
  }, on = ge(5, 7, j), Hn = ge(9, 12, j), sn = ge(12, 14, j);
  if (o === "button") {
    const E = (pe) => xt(pe), K = ee ? kt : e, ne = Ci(K, n, i, l, u), ke = !ne;
    return /* @__PURE__ */ Y(
      "div",
      {
        ref: pt,
        "data-picker-field": !0,
        className: `relative ${x}`,
        style: P,
        onMouseDown: (pe) => pe.stopPropagation(),
        onContextMenu: (pe) => {
          pe.preventDefault(), pe.stopPropagation();
        },
        children: [
          f ? /* @__PURE__ */ d("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: f({ values: [...K], items: n, display: ne, open: ee, toggle: wt }) }) : /* @__PURE__ */ Y(
            Yn,
            {
              ref: Oe,
              variant: "outline",
              theme: ce === "dark" ? "dark" : "light",
              disabled: N,
              onClick: b ? void 0 : () => ee ? $e() : wt(),
              onKeyDown: E,
              "data-search-trigger": !0,
              "data-state": ee ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": ee && !Er,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && K.length > 0 ? /* @__PURE__ */ d("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: K.map((pe) => /* @__PURE__ */ d(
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
          On
        ]
      }
    );
  }
  if (o === "morph")
    return /* @__PURE__ */ d(
      ci,
      {
        expanded: ee,
        collapsedWidth: ie,
        expandedWidth: D,
        rootRef: pt,
        "data-picker-field": !0,
        className: x,
        style: P,
        trigger: f ? f({ values: [...e], items: n, display: Gt, open: ee, toggle: wt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ Y(
            "button",
            {
              type: "button",
              disabled: N,
              tabIndex: ee ? -1 : 0,
              onClick: wt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${on}px ${Hn}px`, fontSize: sn },
              children: [
                /* @__PURE__ */ d("span", { className: `min-w-0 flex-1 truncate ${wn ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Gt || S }),
                /* @__PURE__ */ d(Bn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ Y("div", { ref: qt, className: "relative h-full", children: [
          /* @__PURE__ */ d(
            "input",
            {
              ...Nt,
              tabIndex: ee ? 0 : -1,
              className: `${pr("sm")} h-full w-full`
            }
          ),
          On
        ] })
      }
    );
  const fn = Dt ? ge(5, 7, j) : 0, Ut = Dt ? ge(9, 12, j) : 0;
  return b ? /* @__PURE__ */ d(
    "div",
    {
      ref: pt,
      "data-picker-field": !0,
      className: `relative ${Dt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Vt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${x}`,
      style: Dt ? { padding: `${fn}px ${Ut}px`, fontSize: ge(12, 14, j), ...P } : P,
      children: /* @__PURE__ */ d(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Gt,
          className: Dt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ Y(
    "div",
    {
      ref: pt,
      "data-picker-field": !0,
      className: `relative ${Dt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Vt ? "flex min-h-[1lh] w-full" : Fn ? "w-max max-w-[400px]" : "h-[1lh] w-full"} ${x}`,
      style: Dt ? { padding: `${fn}px ${Ut}px`, fontSize: sn, ...P } : Fn ? { minWidth: "100%", ...P } : P,
      onMouseDown: (E) => E.stopPropagation(),
      onContextMenu: (E) => {
        E.preventDefault(), E.stopPropagation();
      },
      onAuxClick: wt,
      children: [
        Dt && f ? /* @__PURE__ */ d("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: f({ values: [...e], items: n, display: Gt, open: ee, toggle: wt }) }) : Vt ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ Y("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ d("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Xt || S}​` }),
            /* @__PURE__ */ d(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${wn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Xt || S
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
        ) : /* @__PURE__ */ Y(nt, { children: [
          l === "chips" && !ee ? /* @__PURE__ */ Y("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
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
              children: Xt || S
            }
          ),
          /* @__PURE__ */ d(
            "input",
            {
              ...Nt,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: Dt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Ut, paddingRight: Ut + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        Dt && /* @__PURE__ */ d(Bn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        On
      ]
    }
  );
}
function Kc({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: s = 88,
  expandedWidth: o = 200,
  variant: l = "subtle",
  triggerCollapse: u = !1,
  iconWithLabel: g = !0,
  triggerReveal: f = !1,
  theme: m,
  active: a = !1,
  autoFocus: h = !1,
  onExpandedChange: p,
  stretch: k = !1,
  actions: y,
  leadingIcon: S,
  showClear: b = !0,
  onSubmit: C,
  onCancel: N,
  cancelOnEscape: U = !1,
  cancelOnOutside: R = !1,
  className: Q = "",
  "aria-label": J
}) {
  const [v, $] = ae(h), x = T(v);
  x.current = v;
  const P = T(null), A = T(null), W = T(null), B = qr(), z = mt(), V = ge(9, 13, z), G = se((re) => {
    x.current !== re && (x.current = re, $(re), p == null || p(re));
  }, [p]), te = se((re = !1) => {
    var xe;
    G(!1), (xe = A.current) == null || xe.blur(), re && requestAnimationFrame(() => {
      var Me;
      return (Me = W.current) == null ? void 0 : Me.focus();
    });
  }, [G]), _ = se(() => {
    const re = A.current;
    if (!re) return;
    re.focus({ preventScroll: !0 });
    const xe = re.value.length;
    re.setSelectionRange(xe, xe);
  }, []), ie = se(() => {
    x.current || Ko(() => G(!0)), _();
  }, [G, _]);
  ue(() => {
    h && !x.current && G(!0);
  }, [h, G]), tt(() => {
    h && v && _();
  }, [h, v, _]), ue(() => {
    var Me;
    if (!v) return;
    const re = ((Me = P.current) == null ? void 0 : Me.ownerDocument) ?? document, xe = (oe) => {
      var Ke;
      const ht = oe.target;
      ht && ((Ke = P.current) != null && Ke.contains(ht) || (R && (N == null || N()), te()));
    };
    return re.addEventListener("pointerdown", xe, !0), () => re.removeEventListener("pointerdown", xe, !0);
  }, [v, te, R, N]);
  const D = se((re) => {
    var Me;
    if (!v) return;
    const xe = re.relatedTarget;
    xe && ((Me = P.current) != null && Me.contains(xe)) || (R && (N == null || N()), te());
  }, [v, te, R, N]), Le = se((re) => {
    if (re.key === "Enter") {
      if (re.preventDefault(), Wt(re)) return;
      C == null || C(e), te(!0);
      return;
    }
    re.key === "Escape" && (re.preventDefault(), re.stopPropagation(), U ? N == null || N() : t(""), te(!0));
  }, [t, te, U, N, C, e]), Ne = r === void 0 ? /* @__PURE__ */ d(lr, { className: "w-3.5 h-3.5" }) : r, de = S === void 0 ? Ne : S, Ye = 8 + (((y == null ? void 0 : y.length) || 0) + (b && e ? 1 : 0)) * (B.box + 2), ze = (re) => /* @__PURE__ */ d(
    "span",
    {
      style: { width: B.icon, height: B.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: re
    }
  );
  return /* @__PURE__ */ d(
    ci,
    {
      expanded: v,
      collapsedWidth: s,
      expandedWidth: o,
      rootRef: P,
      shrink: !0,
      stretch: k,
      "data-morph-search": !0,
      "data-theme": m,
      "data-expanded": v ? "true" : "false",
      className: Q,
      onBlur: D,
      trigger: /* @__PURE__ */ d(
        Yn,
        {
          ref: W,
          type: "button",
          variant: l,
          size: "minimal",
          theme: m,
          icon: Ne,
          collapse: u,
          iconWithLabel: g,
          revealOnHover: f,
          active: a,
          keepLabelOnActive: !0,
          onClick: ie,
          className: `${u ? "w-auto" : "w-full"} ${k ? "justify-center" : "justify-start"} ${v ? "pointer-events-none" : ""}`,
          tabIndex: v ? -1 : 0,
          "aria-expanded": v,
          "aria-label": J || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ d("span", { className: `min-w-0 ${u ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ Y(nt, { children: [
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
            onKeyDown: Le,
            placeholder: i,
            "aria-label": J || i,
            tabIndex: v ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: de ? V + B.icon + 6 : 10, paddingRight: Ye },
            className: `${pr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ Y("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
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
              children: /* @__PURE__ */ d(Xn, { size: B.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function $a({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ d(gr, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: s,
  clearOnSubmit: o = !0,
  clearOnCancel: l = !0,
  onChange: u,
  value: g,
  variant: f = "primary",
  triggerCollapse: m = !1,
  iconWithLabel: a = !0,
  ...h
}) {
  const p = (S) => {
    i == null || i(S), o && u("");
  }, k = () => {
    s == null || s(), l && u("");
  }, y = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ d(mr, { className: "w-3.5 h-3.5" }),
      onClick: p
    }] : [],
    ...s ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ d(Xn, { className: "w-3.5 h-3.5" }),
      onClick: k
    }] : []
  ];
  return /* @__PURE__ */ d(
    Kc,
    {
      ...h,
      value: g,
      onChange: u,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: m,
      iconWithLabel: a,
      leadingIcon: n,
      actions: y,
      showClear: !1,
      variant: f,
      onSubmit: i ? p : void 0,
      onCancel: s ? k : void 0,
      cancelOnEscape: !!s,
      cancelOnOutside: !!s
    }
  );
}
function Gn(e) {
  return `${e.rowKey}\0${e.colKey}`;
}
function Fr(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e.rowKeys], r = e.columns.map((l) => ({ ...l })), i = e.locked, s = new Set(n), o = new Map(r.map((l) => [l.key, l]));
  return {
    revision: e.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(l, u) {
      const g = Gn({ rowKey: l, colKey: u });
      if (t.has(g)) return t.get(g);
      const f = s.has(l) && o.has(u) ? e.readValue(l, u) : void 0;
      return t.set(g, f), f;
    }
  };
}
function $n(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = Gn(n);
    t.has(r) && t.delete(r), t.set(r, n);
  }
  return [...t.values()];
}
function vo(e, t) {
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
  const s = Math.max(...e.values.map((g) => g.length)), o = e.rows !== void 0 ? Math.max(0, Math.trunc(e.rows)) : e.values.length, l = e.cols !== void 0 ? Math.max(0, Math.trunc(e.cols)) : s;
  if (o === 0 || l === 0) return [];
  const u = [];
  for (let g = 0; g < o; g++) {
    const f = r + g;
    if (f >= t.rowKeys.length) continue;
    const m = e.values[g % e.values.length] ?? [], a = m.length || 1;
    for (let h = 0; h < l; h++) {
      const p = i + h, k = t.columns[p];
      k && u.push({
        rowKey: t.rowKeys[f],
        colKey: k.key,
        rawValue: m[h % a] ?? "",
        provenance: "paste"
      });
    }
  }
  return $n(u);
}
function zc(e) {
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
function bo(e, t, n, r, i = (s) => t.readValue(s.rowKey, s.colKey)) {
  const s = new Set(t.rowKeys), o = new Map(t.columns.map((a) => [a.key, a])), l = { kind: r, revision: t.revision, drafts: [], batchError: null, diagnostics: [] }, u = $n(e);
  for (const a of u) {
    const h = Gn(a), p = i(a), k = o.get(a.colKey), y = {
      rowKey: a.rowKey,
      colKey: a.colKey,
      key: h,
      rawValue: a.rawValue,
      provenance: a.provenance,
      baseline: p,
      status: "valid"
    };
    if (!s.has(a.rowKey) || !k) {
      const C = "Cell is no longer present.";
      l.drafts.push({
        target: { ...y, status: "invalid", code: "missing-target", message: C }
      }), l.diagnostics.push({ rowKey: a.rowKey, colKey: a.colKey, code: "missing-target", message: C, rawValue: a.rawValue });
      continue;
    }
    if (t.locked) {
      l.drafts.push({
        target: { ...y, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (k.editable === !1) {
      l.drafts.push({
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
        const U = typeof C == "boolean" ? "protected" : C.code ?? "protected", R = typeof C == "boolean" ? "This cell is protected." : C.message ?? "This cell is protected.";
        l.drafts.push({ target: { ...y, status: "protected", code: U, message: R } });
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
      l.drafts.push({
        target: { ...y, status: "invalid", code: C, message: b.error }
      }), l.diagnostics.push({ rowKey: a.rowKey, colKey: a.colKey, code: C, message: b.error, rawValue: a.rawValue });
      continue;
    }
    l.drafts.push({
      target: { ...y, status: "valid", value: b.value },
      parsedEntry: { ...S, value: b.value }
    });
  }
  const g = l.drafts.flatMap((a) => a.parsedEntry ? [a.parsedEntry] : []);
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
      for (const k of h) {
        const y = k.rowKey ?? null, S = k.colKey ?? null, b = y !== null && S !== null ? l.drafts.find((C) => C.parsedEntry && C.target.rowKey === y && C.target.colKey === S) : void 0;
        if (b && b.parsedEntry) {
          p = !0;
          const C = k.code ?? "rejected";
          b.target.status = "invalid", b.target.code = C, b.target.message = k.message, b.parsedEntry = void 0, l.diagnostics.push({
            rowKey: b.target.rowKey,
            colKey: b.target.colKey,
            code: C,
            message: k.message,
            rawValue: b.target.rawValue
          });
        } else
          l.batchError = a.message ?? k.message;
      }
      !p && !a.message && h.length === 0 ? l.batchError = "Edit operation rejected." : !p && a.message && (l.batchError = a.message);
    }
  }
  const f = zc(l), m = l.drafts.flatMap((a) => a.parsedEntry ? [a.parsedEntry] : []);
  return n.preview && m.length > 0 && f.batchError === null && (f.preview = n.preview(f, m)), f;
}
function Oc(e, t, n = {}) {
  const r = Fr(t), i = vo(e, r);
  return bo(i, r, n, e.kind, (s) => r.readValue(s.rowKey, s.colKey));
}
function yo(e) {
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
function Ea(e, t, n) {
  var i;
  const r = Oc(e, t, n);
  return r.ok ? (n.commit(yo(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function Rr(e, t) {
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
function Fc(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function Hc(e, t) {
  let n = Fr(e);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let s = null, o = [], l = !1, u;
  const g = () => r.size === 0 ? Rr(n.revision, s ?? "edit") : bo(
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
    return Fc(S, o) ? o : (o = S, (b = t.onDirtyChange) == null || b.call(t, [...S]), S);
  }, a = () => {
    for (const y of [...i]) y();
  }, h = (y) => {
    u = { ...u, ...y };
  }, p = (y = u.status, S = u.conflict) => {
    const b = g(), C = m(b);
    return h({ plan: b, status: y, conflict: S, revision: n.revision, dirtyKeys: [...C] }), a(), b;
  };
  u = {
    status: "editing",
    revision: n.revision,
    plan: Rr(n.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const k = (y) => ({
    ok: !1,
    reason: y,
    plan: u.plan,
    ...u.plan.batchError ? { error: u.plan.batchError } : {}
  });
  return {
    getState: () => u,
    subscribe(y) {
      return i.add(y), () => {
        i.delete(y);
      };
    },
    stage(y) {
      if (u.status === "committed" || u.status === "cancelled")
        throw new Error("Edit session is finished.");
      const S = vo(y, n);
      for (const b of S) {
        const C = Gn(b);
        r.has(C) && r.delete(C), r.set(C, b);
      }
      return s = s === null || s === y.kind ? y.kind : "mixed", p();
    },
    remove(y) {
      return u.status === "committed" || u.status === "cancelled" || !r.delete(Gn(y)) ? !1 : (p(), !0);
    },
    refresh(y) {
      return u.status === "committed" || u.status === "cancelled" ? u.plan : (n = Fr(y), p("editing", null));
    },
    confirm(y) {
      var A, W;
      if (l)
        return { ok: !1, reason: "busy", plan: u.plan };
      if (u.status === "committed")
        return { ok: !1, reason: "duplicate", plan: u.plan };
      if (u.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: u.plan };
      const S = u.plan;
      if (S.invalidTargets.length > 0 || S.batchError !== null) return k("invalid");
      if (S.validTargets.length === 0) return k("empty");
      const b = S.validTargets.map((B) => ({ rowKey: B.rowKey, colKey: B.colKey })), C = (B, z, V = b, G) => ({
        kind: B,
        message: z,
        targets: V,
        expectedRevision: n.revision,
        ...G !== void 0 ? { actualRevision: G } : {}
      });
      let N, U = !1;
      try {
        N = y ?? ((A = t.getSnapshot) == null ? void 0 : A.call(t));
      } catch {
        U = !0;
      }
      if (!N) {
        const B = C(
          "unavailable",
          U ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), z = u.status === "stale" && u.conflict ? u.conflict : B;
        return u = { ...u, status: "stale", conflict: z }, a(), { ok: !1, reason: "conflict", conflict: z, plan: S };
      }
      const R = new Set(N.rowKeys), Q = new Map(N.columns.map((B) => [B.key, B]));
      if (N.locked) {
        const B = C("locked", "This version is locked.", b, N.revision);
        return u = { ...u, status: "stale", conflict: B }, a(), { ok: !1, reason: "conflict", conflict: B, plan: S };
      }
      const J = [], v = [], $ = [];
      for (const B of S.validTargets) {
        const z = { rowKey: B.rowKey, colKey: B.colKey }, V = Q.get(B.colKey);
        if (!R.has(B.rowKey) || !V) {
          J.push(z);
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
        const G = N.readValue(B.rowKey, B.colKey);
        Object.is(G, B.baseline) || $.push(z);
      }
      let x = null;
      if (J.length > 0 ? x = C("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", J, N.revision) : v.length > 0 ? x = C("permission", "Some target cells are no longer editable.", v, N.revision) : $.length > 0 ? x = C("baseline", "The underlying values changed since this edit began.", $, N.revision) : N.revision !== n.revision && (x = C("revision", "The grid changed since this edit began. Review the refreshed draft.", b, N.revision)), x)
        return u = { ...u, status: "stale", conflict: x }, a(), { ok: !1, reason: "conflict", conflict: x, plan: S };
      const P = yo(S);
      l = !0;
      try {
        t.commit(P);
      } catch (B) {
        l = !1;
        const z = B instanceof Error ? B.message : String(B);
        return u = { ...u, error: z }, a(), { ok: !1, reason: "commit-failed", error: z, plan: S };
      }
      return l = !1, o = [], (W = t.onDirtyChange) == null || W.call(t, []), u = {
        ...u,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, a(), { ok: !0, batch: P, plan: S };
    },
    cancel() {
      var S;
      if (u.status === "committed" || u.status === "cancelled") return;
      r.clear(), s = null;
      const y = o.length > 0;
      o = [], y && ((S = t.onDirtyChange) == null || S.call(t, [])), u = {
        status: "cancelled",
        revision: n.revision,
        plan: Rr(n.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, a();
    }
  };
}
function Ta(e) {
  const t = e.columns.map((v) => ({ ...v })), n = new Map(t.map((v) => [v.key, v])), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  let u = 0, g = !1;
  const f = (v, $) => {
    var x;
    return ((x = e.getRowKey) == null ? void 0 : x.call(e, v, $)) ?? v.key ?? String($);
  }, m = () => {
    var $;
    const v = e.getRows();
    return {
      rows: v,
      rowKeys: v.map((x, P) => f(x, P)),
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
    for (const $ of l.values()) v.push(...$);
    e.onDirtyChange(v);
  }, p = (v, $) => e.validate ? Bo(e.validate(v, $), v) : { ok: !0, errors: {}, messages: [], value: v }, k = (v, $, x) => {
    const P = n.get(v);
    if (!P || P.editable === !1) return !1;
    if (!e.cellAccess) return !0;
    const A = e.cellAccess({ colKey: v, values: $ }, x);
    return typeof A == "boolean" ? A : A.allowed;
  }, y = (v, $) => t.filter((x) => x.editable !== !1 && k(x.key, v, $)).map((x) => x.key), S = (v, $) => {
    var A;
    if (e.draftLabel) return e.draftLabel(v, $);
    const x = (A = t[0]) == null ? void 0 : A.key;
    return (x ? String(v[x] ?? "").trim() : "") || `Draft ${$ + 1}`;
  }, b = (v, $ = m()) => {
    var z;
    const x = $.rows.map((V, G) => ({
      key: $.rowKeys[G],
      row: V
    })), P = /* @__PURE__ */ new Map(), A = [];
    for (const V of x)
      V.key !== v.key && (P.set(V.key, V.row), A.push(V.key));
    P.set(v.key, v.baselineValues), A.push(v.key);
    const W = t.map((V) => ({ key: V.key, editable: V.editable !== !1 }));
    return {
      revision: ((z = e.getRevision) == null ? void 0 : z.call(e, $, v.key, v.baselineValues)) ?? (() => {
        const V = [`locked:${$.locked ? "1" : "0"}`];
        for (const G of W) V.push(`c:${G.key}:${G.editable ? "1" : "0"}`);
        for (const G of A) {
          V.push(`r:${G}`);
          const te = P.get(G);
          for (const _ of W) V.push(`${(te == null ? void 0 : te[_.key]) ?? ""}`);
        }
        return _o(V);
      })(),
      rowKeys: A,
      columns: W,
      locked: $.locked,
      readValue(V, G) {
        var te;
        return (te = P.get(V)) == null ? void 0 : te[G];
      }
    };
  }, C = (v, $ = m()) => {
    if (!$.rowKeys.includes(v.key)) return null;
    const x = v.session.getState();
    return {
      kind: "revision",
      message: "A live row now uses this draft key. Discard this draft and create a new one.",
      targets: x.plan.targets.map((P) => ({ rowKey: P.rowKey, colKey: P.colKey })),
      expectedRevision: x.revision
    };
  }, N = (v, $) => {
    const x = { ...v };
    for (const P of $)
      x[P.colKey] = typeof P.value == "string" ? P.value : String(P.rawValue ?? "");
    return x;
  }, U = (v, $, x) => {
    var B;
    const P = ((B = e.createValues) == null ? void 0 : B.call(e, { columns: t })) ?? Object.fromEntries(t.map((z) => [z.key, ""])), A = {
      key: v,
      sequence: $,
      baselineValues: { ...P },
      currentValues: { ...P },
      insertAfterKey: x,
      touched: /* @__PURE__ */ new Set(),
      attempted: !1,
      session: null,
      createdKey: null
    }, W = Hc(b(A), {
      getSnapshot: () => b(A),
      canEdit(z, V) {
        if (z.rowKey !== A.key) return { allowed: !1, code: "missing-target", message: "Draft row is no longer present." };
        if (V.locked) return { allowed: !1, code: "version-locked", message: "This version is locked." };
        const G = n.get(z.colKey);
        if (!G || G.editable === !1) return { allowed: !1, code: "column-readonly", message: "This column is protected." };
        if (!e.cellAccess) return !0;
        const te = m(), _ = e.cellAccess({ colKey: z.colKey, values: A.currentValues }, te);
        return _;
      },
      validateBatch(z) {
        const V = m(), G = N(A.baselineValues, z), te = p(G, V);
        if (te.ok) return { ok: !0 };
        const _ = Object.entries(te.errors).map(([ie, D]) => ({
          rowKey: A.key,
          colKey: ie,
          code: "pending-draft-invalid",
          message: D
        }));
        return {
          ok: !1,
          message: te.messages[0],
          ..._.length > 0 ? { issues: _ } : {}
        };
      },
      commit(z) {
        const V = { ...A.baselineValues };
        for (const ie of z.entries) {
          if (ie.rowKey !== A.key) continue;
          const D = ie.rawValue;
          V[ie.colKey] = typeof D == "string" ? D : String(D ?? "");
        }
        const G = m(), te = p(V, G);
        if (!te.ok || te.value === void 0)
          throw new Error(te.messages[0] || "Enter the draft row details.");
        const _ = e.commit({
          draftKey: A.key,
          values: { ...V },
          value: te.value,
          insertAfterKey: A.insertAfterKey
        });
        A.createdKey = typeof _ == "string" ? _ : null, A.committedValue = te.value, A.committedValues = { ...V }, A.committedBatch = z, i.set(A.key, A.createdKey), s.set(A.key, {
          value: te.value,
          values: { ...V },
          batch: z
        });
      },
      onDirtyChange(z) {
        l.set(A.key, z), h(), a();
      }
    });
    return A.session = W, A;
  }, R = (v, $) => {
    const x = m(), P = { ...v.currentValues }, A = p(P, x), W = v.session.getState(), B = {};
    for (const [G, te] of Object.entries(A.errors))
      (v.attempted || v.touched.has(G)) && (B[G] = te);
    const z = y(P, x), V = v.touched.size > 0 || Object.keys(P).some((G) => P[G] !== v.baselineValues[G]);
    return {
      key: v.key,
      values: P,
      baselineValues: { ...v.baselineValues },
      insertAfterKey: v.insertAfterKey,
      touched: [...v.touched],
      attempted: v.attempted,
      validation: A,
      visibleErrors: B,
      conflict: C(v, x) ?? W.conflict,
      error: W.error,
      status: W.status,
      dirty: V,
      label: S(P, $),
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
      u += 1;
      const $ = ((z = e.createDraftKey) == null ? void 0 : z.call(e, u)) ?? `draft:row:${u}`, x = m(), P = /* @__PURE__ */ new Set([
        ...x.rowKeys,
        ...r.keys(),
        ...i.keys()
      ]);
      for (const V of i.values()) V && P.add(V);
      let A = $, W = 1;
      for (; P.has(A); )
        W += 1, A = `${$}:${W}`;
      const B = U(A, u, (v == null ? void 0 : v.insertAfterKey) ?? null);
      return r.set(A, B), a(), A;
    },
    stageEdit(v, $, x) {
      const P = Q(v);
      if (!P || !n.has($)) return null;
      const A = P.session.getState().status;
      if (A === "committed" || A === "cancelled") return null;
      const W = m();
      !W.locked && k($, P.currentValues, W) && (P.currentValues[$] = x, P.touched.add($));
      const B = P.session.stage({ kind: "edit", rowKey: v, colKey: $, rawValue: x });
      return a(), B;
    },
    stageEdits(v, $, x = "paste") {
      var _;
      const P = Q(v);
      if (!P) return null;
      const A = P.session.getState().status;
      if (A === "committed" || A === "cancelled") return null;
      const W = [], B = m();
      for (const ie of $)
        n.has(ie.colKey) && (!B.locked && k(ie.colKey, P.currentValues, B) && (P.currentValues[ie.colKey] = ie.rawValue, P.touched.add(ie.colKey)), W.push({ rowKey: v, colKey: ie.colKey, rawValue: ie.rawValue }));
      if (W.length === 0) return P.session.getState().plan;
      const z = ((_ = W[0]) == null ? void 0 : _.rawValue) ?? "", V = W.every((ie) => ie.rawValue === z), G = x === "fill" && V ? { kind: "fill", cells: W.map((ie) => ({ rowKey: ie.rowKey, colKey: ie.colKey })), rawValue: z } : { kind: "relative", entries: W }, te = P.session.stage(G);
      return a(), te;
    },
    removeEdit(v, $) {
      const x = Q(v);
      return !x || !x.session.remove({ rowKey: v, colKey: $ }) ? !1 : (Object.prototype.hasOwnProperty.call(x.baselineValues, $) ? x.currentValues[$] = x.baselineValues[$] : delete x.currentValues[$], x.touched.delete($), a(), !0);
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
      const x = m(), P = C($, x);
      if (P) {
        $.attempted = !0;
        const z = $.session.getState();
        return a(), {
          ok: !1,
          draftKey: v,
          reason: "conflict",
          plan: z.plan,
          conflict: P
        };
      }
      const A = $.session.confirm(b($, x));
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
      const W = s.get(v), B = $.createdKey;
      return r.delete(v), l.delete(v), h(), a(), {
        ok: !0,
        draftKey: v,
        rowKey: B,
        value: (W == null ? void 0 : W.value) ?? void 0,
        values: (W == null ? void 0 : W.values) ?? { ...$.currentValues },
        batch: (W == null ? void 0 : W.batch) ?? A.batch,
        plan: A.plan
      };
    },
    refresh(v) {
      const $ = Q(v);
      if (!$) return null;
      const x = $.session.refresh(b($));
      return $.attempted = !1, a(), x;
    },
    discard(v) {
      const $ = Q(v);
      return $ ? ($.session.cancel(), r.delete(v), l.delete(v), h(), a(), !0) : !1;
    },
    discardAll() {
      for (const v of r.values()) v.session.cancel();
      r.clear(), l.clear(), h(), a();
    },
    getDrafts() {
      return [...r.values()].map((v, $) => R(v, $));
    },
    getDraft(v) {
      const $ = Q(v);
      if (!$) return null;
      const x = [...r.keys()].indexOf(v);
      return R($, x);
    },
    getDisplayRows(v) {
      const $ = v ?? e.getRows();
      return Ho({
        rows: $,
        ...e.getRowKey ? { getRowKey: e.getRowKey } : {},
        drafts: [...r.values()].map((x) => ({
          key: x.key,
          values: { ...x.currentValues },
          insertAfterKey: x.insertAfterKey
        }))
      });
    },
    hasDirtyDrafts() {
      return [...r.values()].some((v) => v.touched.size > 0 || Object.keys(v.currentValues).some((x) => v.currentValues[x] !== v.baselineValues[x]) || v.session.getState().dirtyKeys.length > 0);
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
        r.clear(), l.clear(), o.clear(), g = !0, h();
      }
    }
  };
}
const Da = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: i,
  id: s,
  buttonRef: o,
  className: l = ""
}) => {
  const { box: u, icon: g } = qr();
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
      style: { width: u, height: u },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${l}`,
      children: e ? /* @__PURE__ */ d(Bn, { width: g, height: g, "aria-hidden": "true" }) : /* @__PURE__ */ d(Ir, { width: g, height: g, "aria-hidden": "true" })
    }
  );
};
export {
  rs as $,
  Jn as A,
  Wt as B,
  fa as C,
  rt as D,
  qr as E,
  pr as F,
  cc as G,
  vs as H,
  Gc as I,
  Gi as J,
  mt as K,
  zi as L,
  Kc as M,
  ra as N,
  ia as O,
  Sa as P,
  bi as Q,
  Da as R,
  Nc as S,
  Ws as T,
  Yt as U,
  yr as V,
  fs as W,
  Nn as X,
  Xi as Y,
  ge as Z,
  Ft as _,
  br as a,
  Cc as a$,
  qn as a0,
  ka as a1,
  la as a2,
  Jc as a3,
  ea as a4,
  no as a5,
  aa as a6,
  Ls as a7,
  ri as a8,
  xr as a9,
  Tc as aA,
  bs as aB,
  xc as aC,
  ss as aD,
  Ea as aE,
  Sc as aF,
  Ts as aG,
  Hc as aH,
  Gn as aI,
  Ci as aJ,
  ls as aK,
  Br as aL,
  ta as aM,
  wi as aN,
  Rc as aO,
  Xc as aP,
  Or as aQ,
  Ec as aR,
  Ui as aS,
  Hi as aT,
  vo as aU,
  At as aV,
  Dn as aW,
  $c as aX,
  Mc as aY,
  an as aZ,
  go as a_,
  ln as aa,
  Sr as ab,
  ec as ac,
  ei as ad,
  tc as ae,
  rc as af,
  Yn as ag,
  da as ah,
  ic as ai,
  so as aj,
  ma as ak,
  hs as al,
  Qr as am,
  Wr as an,
  lo as ao,
  to as ap,
  oa as aq,
  hr as ar,
  eo as as,
  ro as at,
  ti as au,
  ua as av,
  sa as aw,
  ca as ax,
  mn as ay,
  yo as az,
  $a as b,
  Oc as b0,
  os as b1,
  is as b2,
  pn as b3,
  Ni as b4,
  kc as b5,
  as as b6,
  cn as b7,
  mo as b8,
  Uc as b9,
  yi as ba,
  Es as bb,
  Ic as bc,
  Qc as bd,
  wr as be,
  na as bf,
  Zr as bg,
  ni as bh,
  Qs as bi,
  jr as bj,
  Qi as bk,
  Zi as bl,
  Ds as bm,
  cs as bn,
  Qn as c,
  ga as d,
  xa as e,
  wa as f,
  ya as g,
  ha as h,
  ba as i,
  pa as j,
  Zc as k,
  ac as l,
  oc as m,
  sc as n,
  mc as o,
  bc as p,
  Ta as q,
  va as r,
  dc as s,
  fc as t,
  gn as u,
  hc as v,
  pc as w,
  uc as x,
  fo as y,
  Yr as z
};
