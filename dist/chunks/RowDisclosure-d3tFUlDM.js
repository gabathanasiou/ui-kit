"use client";
var go = Object.defineProperty;
var vo = (e, t, n) => t in e ? go(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var nr = (e, t, n) => vo(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as l, jsxs as Y, Fragment as st } from "react/jsx-runtime";
import Jt, { useState as le, useEffect as he, useRef as T, useContext as Zt, createContext as en, useCallback as ne, useLayoutEffect as Xe, useMemo as Be, useId as Ei, useImperativeHandle as yo } from "react";
import * as Ve from "@radix-ui/react-dropdown-menu";
import { Minus as bo, Check as dr, Search as or, X as jn, Pencil as wo, CopyPlus as ko, Trash2 as di, RotateCcw as xo, Plus as fr, ChevronRight as Pr, ChevronLeft as So, ChevronDown as Hn, Info as $o, Anchor as Eo } from "lucide-react";
import { createPortal as Di, flushSync as Do } from "react-dom";
import { computePosition as To, offset as No, flip as Co, shift as Po, size as Mo } from "@floating-ui/react-dom";
import { o as Io, v as Lo, s as Ro } from "./roles-D7gkMzdR.js";
const Nn = typeof window < "u", it = Nn && window.matchMedia("(pointer: coarse)").matches, Mc = Nn && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Ic() {
  return Nn && window.matchMedia("(max-width: 600px)").matches;
}
let hr = 0.5;
const _n = /* @__PURE__ */ new Set();
function Lc(e) {
  hr = Math.max(0, Math.min(1, e)), _n.forEach((t) => t());
}
function Ti() {
  return hr;
}
function Rc() {
  const [, e] = le(0);
  return he(() => {
    const t = () => e((n) => n + 1);
    return _n.add(t), () => {
      _n.delete(t);
    };
  }, []), it && hr > 0;
}
function mt() {
  const [, e] = le(0);
  return he(() => {
    const t = () => e((n) => n + 1);
    return _n.add(t), () => {
      _n.delete(t);
    };
  }, []), hr;
}
function ge(e, t, n) {
  return it ? Math.round(e + (t - e) * n) : e;
}
function On(e, t) {
  const n = mt();
  return it && n > 0 ? {
    padding: `${ge(e.py, t.py, n)}px ${ge(e.px, t.px, n)}px`,
    fontSize: `${ge(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
function Kr() {
  const e = mt(), t = it && e > 0;
  return {
    box: t ? ge(28, 36, e) : 20,
    icon: t ? ge(16, 20, e) : 14
  };
}
function Ac(e) {
  return e === "touch" || e === "pen";
}
let $n = null;
const Mr = /* @__PURE__ */ new Set();
Nn && window.addEventListener("pointerdown", (e) => {
  $n = e.pointerType, Mr.forEach((t) => t());
}, !0);
function Kc() {
  return $n;
}
function zc() {
  const [, e] = le(0), t = T($n);
  return he(() => {
    const n = () => {
      t.current !== $n && (t.current = $n, e((r) => r + 1));
    };
    return Mr.add(n), () => {
      Mr.delete(n);
    };
  }, []), $n;
}
const Ni = ["(any-hover: hover)", "(any-pointer: fine)"];
function Ci() {
  return Nn ? Ni.some((e) => window.matchMedia(e).matches) : !1;
}
let sr = Ci();
const Ir = /* @__PURE__ */ new Set();
function fi(e) {
  sr !== e && (sr = e, Ir.forEach((t) => t()));
}
var $i;
if (Nn) {
  const e = () => fi(Ci());
  for (const c of Ni) {
    const u = window.matchMedia(c);
    ($i = u.addEventListener) == null || $i.call(u, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (c) => {
    c.isComposing || c.keyCode !== 229 && (c.key === "Enter" || c.key === "Backspace" || c.key === "Process" || c.key === "Unidentified" || fi(!0));
  });
  let n = null, r = null;
  const i = "__penClick", o = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (c) => {
    c.pointerType !== "pen" || c.button !== 0 || (n = { x: c.clientX, y: c.clientY });
  }, !0), window.addEventListener("pointerup", (c) => {
    if (c.pointerType !== "pen") return;
    const u = n;
    if (n = null, !u || Math.hypot(c.clientX - u.x, c.clientY - u.y) > 8) return;
    const f = c.target;
    if (!f || !f.isConnected) return;
    if (f instanceof HTMLInputElement && o.has(f.type)) {
      try {
        f.showPicker();
      } catch {
      }
      return;
    }
    const v = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    v[i] = !0, r = { x: c.clientX, y: c.clientY, time: Date.now() }, f.dispatchEvent(v);
  }, !0), window.addEventListener("click", (c) => {
    c[i] || r && Date.now() - r.time < 1e3 && Math.hypot(c.clientX - r.x, c.clientY - r.y) < 12 && (c.preventDefault(), c.stopPropagation());
  }, !0);
}
function Hc() {
  return sr;
}
function Oc() {
  const [, e] = le(0);
  return he(() => {
    const t = () => e((n) => n + 1);
    return Ir.add(t), () => {
      Ir.delete(t);
    };
  }, []), sr;
}
const Ao = "[data-modal-stack]", Ko = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Lr = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', zo = 2, Ho = 4, cr = /* @__PURE__ */ new WeakMap();
function ar(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Ht(e) {
  if (!ar(e)) return !1;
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
function Qt(e) {
  var r;
  if (!Ht(e) || !e.isConnected) return !1;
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
function pn(e, t) {
  if (!Qt(e)) return !1;
  try {
    e.focus();
  } catch {
    return !1;
  }
  return t.activeElement === e;
}
function Bn(e) {
  if (!Ht(e) || !e.isConnected) return { next: [], prev: [] };
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(Lr)).filter((o) => Ht(o) && o !== e && !e.contains(o) && Qt(o)), r = [], i = [];
  for (const o of n) {
    const c = e.compareDocumentPosition(o);
    c & Ho ? r.push(o) : c & zo && i.unshift(o);
  }
  return { next: r, prev: i };
}
function Oo(e) {
  let t = null;
  if (ar(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    ar(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(Ko);
  return Ht(n) ? n : Ht(t) ? t : null;
}
function Fo(e) {
  return cr.get(e);
}
function _o() {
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
function Wn(e) {
  let t = e ? Fo(e) : void 0;
  if (t || (t = _o(), e && cr.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (u) => ({
    el: u,
    seq: ++t.seq,
    ...Bn(u)
  }), r = (u) => {
    t.lastRestore = null;
    const f = Oo(u.target);
    t.pointer = f ? n(f) : null;
  }, i = (u) => {
    const f = u.target;
    Ht(f) && f !== e.body && (t.lastRestore = null, t.focused = n(f));
  }, o = () => Bo(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", i, !0);
  const c = e.defaultView;
  return c == null || c.addEventListener("pagehide", o), c == null || c.addEventListener("beforeunload", o), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", i, !0), c == null || c.removeEventListener("pagehide", o), c == null || c.removeEventListener("beforeunload", o);
  }, t;
}
function Bo(e) {
  var n;
  if (!e) return;
  const t = cr.get(e);
  if (t)
    try {
      (n = t.cleanup) == null || n.call(t);
    } finally {
      t.cleanup = null, t.installed = !1, t.pointer = null, t.focused = null, t.lastRestore = null, cr.delete(e);
    }
}
typeof document < "u" && Wn(document);
function Fc(e, t) {
  var g, a;
  const n = Wn(e), r = (m) => Ht(m) && Ht(t) && t.contains(m), i = Ht(e.activeElement) && !r(e.activeElement) ? e.activeElement : null, o = i && Qt(i) ? i : null, c = i ? ((g = n.focused) == null ? void 0 : g.el) === i ? n.focused.seq : ((a = n.pointer) == null ? void 0 : a.el) === i ? n.pointer.seq : 0 : 0, u = [n.pointer, n.focused].filter((m) => !!m && !r(m.el)).sort((m, p) => p.seq - m.seq)[0];
  let f = null, v = [], h = [];
  return u && u.seq > c ? Qt(u.el) ? (f = u.el, { next: v, prev: h } = Bn(f)) : (v = u.next, h = u.prev) : o ? (f = o, { next: v, prev: h } = Bn(f)) : u && (v = u.next, h = u.prev), { doc: e, opener: f, next: v, prev: h, openSeq: ++n.openSeq };
}
function _c(e, t) {
  const n = e.doc, r = Wn(n), i = Ht(n.activeElement) ? n.activeElement : null, o = !!i && ar(t) && t.contains(i), c = i && !o && Qt(i) ? i : null;
  if (c) {
    const a = r.lastRestore;
    if (!(!!a && a.el === c && e.openSeq < a.openSeq)) return "kept";
  }
  const u = (a) => (r.lastRestore = { el: a, openSeq: e.openSeq }, "restored");
  if (pn(e.opener, n)) return u(e.opener);
  for (const a of e.next)
    if (pn(a, n)) return u(a);
  for (const a of e.prev)
    if (pn(a, n)) return u(a);
  const f = Array.from(n.querySelectorAll(Ao)).filter((a) => Ht(a) && a.getAttribute("data-state") === "open" && !!a.ownerDocument && a.ownerDocument === n), v = f[f.length - 1] ?? null;
  if (v) {
    const a = Array.from(v.querySelectorAll(Lr)).find(Qt) ?? null;
    if (pn(a, n)) return u(a);
    if (Qt(v) && pn(v, n)) return u(v);
  }
  const h = n.querySelector('main, [role="main"]');
  if (Ht(h) && Qt(h)) {
    if (pn(h, n)) return u(h);
    const a = h.hasAttribute("tabindex");
    a || h.setAttribute("tabindex", "-1");
    let m = !1;
    try {
      h.focus(), m = n.activeElement === h;
    } catch {
      m = !1;
    }
    if (m)
      return a || h.addEventListener("blur", () => h.removeAttribute("tabindex"), { once: !0 }), u(h);
    a || h.removeAttribute("tabindex");
  }
  const g = Array.from(n.querySelectorAll(Lr)).find(Qt) ?? null;
  return pn(g, n) ? u(g) : "none";
}
const zr = en(null), Vo = zr.Provider;
function qo({ value: e, children: t }) {
  return e != null && e.document && Wn(e.document), /* @__PURE__ */ l(Vo, { value: e, children: t });
}
const Bc = Object.assign(zr, {
  Provider: qo
});
function Hr() {
  const e = Zt(zr);
  return e != null && e.document && Wn(e.document), e;
}
function pr() {
  const e = Hr();
  return e ? e.document.body : null;
}
function mr() {
  const e = Hr();
  return e ? e.document : typeof document < "u" ? document : null;
}
function Pi() {
  return Hr() ?? (typeof window < "u" ? window : null);
}
const qt = 220, gr = "cubic-bezier(0.32, 0.72, 0, 1)", Or = 170, Fr = 0.94;
function jo(e, t) {
  return `translate(${t.left - e.left}px, ${t.top - e.top}px) scale(${t.width / e.width}, ${t.height / e.height})`;
}
function En(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function hi(e, t, n, r) {
  const i = ++e.current, o = t.getBoundingClientRect();
  t.style.transition = "none", t.style.transform = jo(o, n), t.style.transformOrigin = "0 0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      e.current === i && (t.style.transition = `transform ${qt}ms ${gr}, opacity 180ms ease`, t.style.transform = "none", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", r == null || r());
      }, qt + 80));
    });
  });
}
function Mi(e, t) {
  const n = t.left + t.width / 2, r = t.top + t.height / 2;
  return {
    x: n < e.left ? 0 : n > e.left + e.width ? 1 : 0.5,
    y: r < e.top ? 0 : r > e.top + e.height ? 1 : 0.5
  };
}
function Ii(e, t) {
  const n = (t == null ? void 0 : t()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = e.getBoundingClientRect();
  return Mi({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function Wo(e, t, n, r) {
  const i = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${Fr})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === i && requestAnimationFrame(() => {
      if (e.current !== i) return;
      const o = Ii(t, n);
      t.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, t.style.transition = `transform ${qt}ms ${gr}, opacity ${Or}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === i && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "", r == null || r());
      }, qt + 60);
    });
  });
}
function Go(e, t, n, r) {
  const i = ++e.current, o = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, c = Ii(t, n);
  t.style.transition = `transform ${qt}ms ${gr}, opacity ${Or}ms ease`, t.style.transformOrigin = `${c.x * 100}% ${c.y * 100}%`, t.style.transform = `scale(${Fr})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === i && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== i || t.isConnected || (t.style.transition = o.transition, t.style.transform = o.transform, t.style.transformOrigin = o.transformOrigin, t.style.opacity = o.opacity, t.style.pointerEvents = o.pointerEvents, t.style.visibility = o.visibility);
    }));
  }, qt + 60);
}
function Yo(e, t, n) {
  const r = e.cloneNode(!0), i = e.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : n ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const c = (t == null ? void 0 : t()) ?? null, u = c ? Mi({ left: o.left, top: o.top, width: o.width, height: o.height }, c) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${u.x * 100}% ${u.y * 100}%`, e.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${qt}ms ${gr}, opacity ${Or}ms ease`, r.style.transform = `scale(${Fr})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, qt + 60));
    });
  });
}
function Gn(e) {
  const t = T(null), [n, r] = le(!1), i = T(null), o = T(0), c = ne((p) => {
    if (e.ref && (e.ref.current = p), p) {
      o.current = 0, t.current = p;
      const S = p.getBoundingClientRect();
      (S.width > 0 || S.height > 0) && (i.current = { left: S.left, top: S.top, width: S.width, height: S.height }), r(!0);
      return;
    }
    const b = t.current, y = ++o.current;
    queueMicrotask(() => {
      y === o.current && t.current === b && (t.current = null, r(!1), !(!b || !e.cloneOnUnmount || !f.current) && b.style.visibility !== "hidden" && En(a.current) && Yo(b, h.current, i.current));
    });
  }, []), u = ne(() => {
    const p = t.current;
    if (!p || getComputedStyle(p).transform !== "none") return;
    const b = p.getBoundingClientRect();
    (b.width > 0 || b.height > 0) && (i.current = { left: b.left, top: b.top, width: b.width, height: b.height });
  }, []), f = T(e.visible);
  f.current = e.visible;
  const v = T(e.visible), h = T(e.anchor ?? null);
  h.current = e.anchor ?? null;
  const g = T(e.onClosed);
  g.current = e.onClosed;
  const a = T(e.morph !== !1);
  a.current = e.morph !== !1;
  const m = T(0);
  return Xe(() => {
    if (!n || !f.current || !En(a.current)) return;
    const p = t.current;
    p && Wo(m, p, h.current);
  }, [n, e.visible]), he(() => {
    if (!n || !f.current) return;
    let p = 0;
    const b = () => {
      p = 0, u(), p = requestAnimationFrame(b);
    };
    return p = requestAnimationFrame(b), () => {
      p && cancelAnimationFrame(p);
    };
  }, [n, u]), Xe(() => {
    var y;
    const p = v.current;
    if (v.current = e.visible, e.visible || !p) return;
    const b = t.current;
    if (!b || !En(a.current)) {
      (y = g.current) == null || y.call(g);
      return;
    }
    Go(m, b, h.current, () => {
      var S;
      return (S = g.current) == null ? void 0 : S.call(g);
    });
  }, [e.visible]), he(() => {
    if (!n || !f.current) return;
    const p = (b) => {
      const y = t.current;
      y && y.contains(b.target) && b.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", p, { capture: !0 }), () => document.removeEventListener("wheel", p, { capture: !0 });
  }, [n]), he(() => {
    if (!n || !f.current) return;
    const p = (b) => {
      const y = t.current;
      y && y.contains(b.target) && b.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", p, { capture: !0 }), () => document.removeEventListener("touchmove", p, { capture: !0 });
  }, [n]), c;
}
let wn = null;
function Li(e) {
  return wn == null || wn(), wn = e, () => {
    wn === e && (wn = null);
  };
}
function Uo(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function rr(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function Xo(e) {
  return e ? {
    left: rr(e, "--ui-safe-area-left"),
    right: rr(e, "--ui-safe-area-right"),
    top: rr(e, "--ui-safe-area-top"),
    bottom: rr(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function Qo(e, t, n, r = 1) {
  const i = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, o = Math.max(e.x, i.x), c = Math.max(e.y, i.y), u = Math.min(e.x + e.width, i.x + i.width), f = Math.min(e.y + e.height, i.y + i.height), v = {
    x: o,
    y: c,
    width: Math.max(0, u - o),
    height: Math.max(0, f - c)
  };
  return { visual: e, layout: t, safe: n, usable: v, scale: r > 0 ? r : 1 };
}
function Dn(e) {
  var o;
  const t = Uo(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = Xo(e.document), i = typeof ((o = e.visualViewport) == null ? void 0 : o.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return Qo(t, n, r, i);
}
function Ri(e) {
  const t = (u) => Math.round(u), n = (u) => Math.round(u * 100) / 100, { visual: r, layout: i, safe: o, usable: c } = e;
  return [
    t(r.x),
    t(r.y),
    t(r.width),
    t(r.height),
    t(i.width),
    t(i.height),
    t(o.left),
    t(o.right),
    t(o.top),
    t(o.bottom),
    t(c.x),
    t(c.y),
    t(c.width),
    t(c.height),
    n(e.scale)
  ].join("|");
}
const Fn = /* @__PURE__ */ new WeakMap();
function Jo(e, t) {
  const n = Fn.get(e);
  if (!n) return;
  n.raf = 0;
  const r = Dn(e), i = Ri(r);
  if (i !== n.lastKey) {
    n.lastKey = i;
    for (const o of [...t]) o(r);
  }
}
function Zo(e) {
  const t = /* @__PURE__ */ new Set(), n = Dn(e), r = {
    refs: 0,
    callbacks: t,
    lastKey: Ri(n),
    raf: 0,
    cleanup: () => {
    }
  }, i = () => {
    if (r.raf) return;
    const u = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (f) => setTimeout(() => f(Date.now()), 0);
    r.raf = u(() => Jo(e, t));
  }, o = e.visualViewport, c = e.document;
  return o == null || o.addEventListener("resize", i), o == null || o.addEventListener("scroll", i), e.addEventListener("resize", i), e.addEventListener("orientationchange", i), e.addEventListener("pageshow", i), c == null || c.addEventListener("focusin", i, !0), c == null || c.addEventListener("focusout", i, !0), r.cleanup = () => {
    o == null || o.removeEventListener("resize", i), o == null || o.removeEventListener("scroll", i), e.removeEventListener("resize", i), e.removeEventListener("orientationchange", i), e.removeEventListener("pageshow", i), c == null || c.removeEventListener("focusin", i, !0), c == null || c.removeEventListener("focusout", i, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, Fn.set(e, r), r;
}
function es(e, t) {
  let n = Fn.get(e);
  return n || (n = Zo(e)), n.refs += 1, n.callbacks.add(t), t(Dn(e)), () => {
    const r = Fn.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), Fn.delete(e)));
  };
}
const ts = 384;
function _r({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: i,
  gap: o = 4,
  padding: c = 8,
  maxHeight: u,
  minHeight: f = 32,
  onPosition: v
}) {
  const h = Pi(), g = T(h);
  g.current = h;
  const a = T(v);
  a.current = v, Xe(() => {
    if (!n) return;
    let m = 0, p = !1;
    const b = () => {
      m || (m = requestAnimationFrame(y));
    }, y = () => {
      if (m = 0, p) return;
      const ee = g.current, te = e.current, d = t.current;
      if (!ee || !te || !d || !d.isConnected) return;
      const x = (r == null ? void 0 : r.current) ?? d, E = Dn(ee).usable, N = u ?? Number.POSITIVE_INFINITY, A = Math.min(f, N), B = Math.max(0, d.offsetHeight - x.offsetHeight), V = Math.max(A, Math.ceil(x.scrollHeight + B)), q = Math.min(V, N);
      d.style.maxHeight = `${q}px`;
      let W = q;
      const Q = i == null ? void 0 : i.current;
      To(Q ? {
        getBoundingClientRect: () => ({
          left: Q.left,
          top: Q.top,
          width: Q.width,
          height: Q.height,
          right: Q.left + Q.width,
          bottom: Q.top + Q.height,
          x: Q.left,
          y: Q.top,
          toJSON: () => {
          }
        })
      } : te, d, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          No(o),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          Co({ boundary: E, padding: c, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          Po({ boundary: E, padding: c }),
          Mo({
            boundary: E,
            padding: c,
            apply({ availableHeight: X }) {
              W = Math.max(A, Math.floor(Math.min(N, X))), d.style.maxHeight = `${W}px`;
            }
          })
        ]
      }).then(({ x: X, y: ue, placement: D }) => {
        p || !Number.isFinite(X) || !Number.isFinite(ue) || a.current({
          top: Math.round(ue),
          left: Math.round(X),
          maxH: W,
          side: D.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    y();
    const S = g.current, $ = (S == null ? void 0 : S.document) ?? null, z = (ee) => {
      const te = ee ?? (S ? Dn(S) : null);
      te && te.scale > 1 || b();
    }, M = (ee) => {
      var d, x;
      const te = ee.target;
      te && ((d = t.current) != null && d.contains(te) || (x = r == null ? void 0 : r.current) != null && x.contains(te)) || b();
    }, ce = S ? es(S, z) : () => {
    };
    $ == null || $.addEventListener("scroll", M, { capture: !0, passive: !0 });
    let H = null;
    return typeof ResizeObserver < "u" && (H = new ResizeObserver(() => b()), e.current && H.observe(e.current), t.current && H.observe(t.current), r != null && r.current && H.observe(r.current)), () => {
      p = !0, m && cancelAnimationFrame(m), ce(), $ == null || $.removeEventListener("scroll", M, { capture: !0 }), H == null || H.disconnect();
    };
  }, [n, e, t, r, i, o, c, u, f]);
}
const ns = 14, rs = 900, Ai = 1e3;
let xn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  xn = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const is = 12;
function Ki(e, t) {
  const n = Date.now() - xn.at < Ai, r = Math.hypot(t.clientX - xn.x, t.clientY - xn.y) <= is, i = !!xn.target && e.contains(xn.target);
  return it && n && r && !i;
}
function zi() {
  const e = T(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && Ki(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function vr(e, t = !1) {
  const n = zi(), r = T(null), i = T(0), o = (h, g, a) => {
    let m = 0;
    const p = () => {
      h.removeEventListener("click", b, !0), h.removeEventListener("pointerdown", y, !0), m && window.clearTimeout(m);
    }, b = (S) => {
      if (Math.hypot(S.clientX - g, S.clientY - a) > 14) {
        p();
        return;
      }
      S.preventDefault(), S.stopImmediatePropagation(), p();
    }, y = () => p();
    h.addEventListener("click", b, !0), h.addEventListener("pointerdown", y, !0), m = window.setTimeout(p, 600);
  }, c = (h) => {
    !it || t || h.pointerType !== "touch" || (r.current = { x: h.clientX, y: h.clientY, t: Date.now(), doc: h.currentTarget.ownerDocument });
  }, u = (h) => {
    if (!it || t || h.pointerType !== "touch") return;
    const g = r.current;
    if (r.current = null, !g) return;
    if (Math.hypot(h.clientX - g.x, h.clientY - g.y) > ns) {
      o(g.doc, h.clientX, h.clientY);
      return;
    }
    if (Date.now() - g.t > rs) return;
    i.current = Date.now();
    const a = h.currentTarget;
    e(), a.click(), o(g.doc, h.clientX, h.clientY);
  }, f = () => {
    r.current = null;
  }, v = () => Date.now() - i.current < Ai;
  return {
    onPointerDown: c,
    onPointerUp: u,
    onPointerCancel: f,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: v
  };
}
const Hi = en(null);
function Oi(e, t) {
  const n = e.mode ?? (t == null ? void 0 : t.mode) ?? "dark", r = e.surface ?? (t == null ? void 0 : t.surface) ?? "neutral", i = e.context ?? (t == null ? void 0 : t.context) ?? "surface", o = e.accent ?? (t == null ? void 0 : t.identityAccent) ?? "zinc", c = e.accent !== void 0 && e.surface === void 0 && e.context === void 0;
  return { mode: n, accent: i === "chrome" || r === "accent" || c ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function Fi({ theme: e, children: t }) {
  return /* @__PURE__ */ l(Hi.Provider, { value: e, children: t });
}
function Vc({ mode: e, accent: t, surface: n, context: r, children: i }) {
  const o = gn();
  return /* @__PURE__ */ l(Fi, { theme: Oi({ mode: e, accent: t, surface: n, context: r }, o), children: i });
}
function qc({ mode: e, accent: t, surface: n, context: r, children: i, className: o, style: c }) {
  const u = gn(), f = Oi({ mode: e, accent: t, surface: n, context: r }, u);
  return /* @__PURE__ */ l(Fi, { theme: f, children: /* @__PURE__ */ l(
    "div",
    {
      "data-mode": f.mode,
      "data-accent": f.accent,
      "data-surface": f.surface,
      "data-context": f.context,
      className: o,
      style: c,
      children: i
    }
  ) });
}
function gn() {
  return Zt(Hi);
}
function os(e, t = "dark") {
  return e ? e.context === "surface" ? e.mode : e.mode === "light" ? "light" : e.accent === "emerald" ? "emerald" : e.accent === "blue" ? "blue" : "dark" : t;
}
function _i(e, t) {
  if (e)
    return (e === "light" || e === "dark") && t ? {
      theme: e,
      attrs: { "data-theme": e, "data-mode": e, "data-accent": t.accent }
    } : { theme: e, attrs: { "data-theme": e } };
  if (!t) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (t.context === "chrome") {
    const n = os(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function jc(e, t = "light") {
  return (e == null ? void 0 : e.mode) ?? t;
}
function ss(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function cs(e) {
  const n = e.getBoundingClientRect().top + e.clientTop;
  return { top: n, bottom: n + e.clientHeight };
}
function as(e, t, n, r) {
  let i = t;
  const o = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const c of o) {
    if (c === r || c.contains(r) || r.contains(c) || getComputedStyle(c).position !== "sticky") continue;
    const u = c.getBoundingClientRect();
    u.width <= 0 || u.height <= 0 || u.top <= t + 1 && u.bottom > t && (i = Math.max(i, Math.min(u.bottom, n)));
  }
  return i;
}
function ls(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function us(e) {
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
function un(e, t = "nearest", n) {
  var y;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((y = r.visualViewport) == null ? void 0 : y.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? us(e);
  if (!i || !i.contains(e)) return;
  const o = cs(i), c = ls(e, i), u = () => c ? o.top : as(i, o.top, o.bottom, e);
  if (t === "center") {
    const S = e.getBoundingClientRect();
    i.scrollTop += S.top + S.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let $ = 0; $ < 3; $++) {
      const z = e.getBoundingClientRect(), M = u();
      if (z.top < M - 0.5) i.scrollTop -= M - z.top;
      else if (z.bottom > o.bottom + 0.5) i.scrollTop += z.bottom - o.bottom;
      else break;
    }
    return;
  }
  const f = getComputedStyle(e), v = parseFloat(f.scrollMarginBlockStart || f.scrollMarginTop || "0") || 0, h = parseFloat(f.scrollMarginBlockEnd || f.scrollMarginBottom || "0") || 0, g = () => ({ r: e.getBoundingClientRect(), occluded: u() }), { r: a, occluded: m } = g(), p = !!c && a.top <= o.top + 1 && a.bottom > o.top;
  let b = 0;
  if (!p && a.top - v < m)
    b = a.top - (m + v);
  else if (a.bottom + h > o.bottom) {
    b = a.bottom + h - o.bottom;
    const S = a.height + v + h <= o.bottom - m, $ = m + (S ? v : 0);
    a.top - b < $ && (b = a.top - $);
  }
  if (b !== 0) {
    i.scrollTop += b;
    for (let S = 0; S < 2; S++) {
      const $ = g();
      if (!(!!c && $.r.top <= o.top + 1 && $.r.bottom > o.top) && $.r.top < $.occluded - 0.5)
        i.scrollTop += $.r.top - $.occluded;
      else break;
    }
  }
}
function Bi({
  open: e,
  row: t,
  block: n = "nearest",
  scroller: r,
  ready: i
}) {
  const o = T(!1), c = T(!1), u = T(!1), f = T({ row: t, scroller: r, block: n });
  f.current = { row: t, scroller: r, block: n };
  const v = ne(() => {
    o.current = !0;
  }, []);
  return Xe(() => {
    if (!e) {
      c.current = !1, u.current = !1, o.current = !1;
      return;
    }
    if (c.current) return;
    c.current = !0;
    const { row: h, scroller: g, block: a } = f.current, m = h();
    m && (un(m, a, (g == null ? void 0 : g()) ?? null), u.current = !0);
  }, [e]), he(() => {
    if (!e || i !== !0 || !u.current) return;
    const h = requestAnimationFrame(() => {
      if (!u.current || (u.current = !1, o.current)) return;
      const { row: g, scroller: a } = f.current;
      un(g(), "nearest", (a == null ? void 0 : a()) ?? null);
    });
    return () => cancelAnimationFrame(h);
  }, [e, i]), { engagedRef: o, engage: v };
}
const Vi = "[data-sticky-header]";
function ds(e) {
  const t = e.querySelectorAll(Vi);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let o = null;
  for (const c of t) {
    const u = getComputedStyle(c), f = r + (parseFloat(u.top) || 0), v = c.getBoundingClientRect();
    i && u.position === "sticky" && v.width > 0 && v.height > 0 && v.top <= f + 1 ? (o && o.removeAttribute("data-stuck"), o = c) : c.removeAttribute("data-stuck");
  }
  o && o.setAttribute("data-stuck", "");
}
function Br(e) {
  const t = () => ds(e);
  t(), e.addEventListener("scroll", t, { passive: !0 });
  let n = 0;
  const r = () => {
    n || (n = requestAnimationFrame(() => {
      n = 0, t();
    }));
  }, i = typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
  i == null || i.observe(e);
  const o = typeof MutationObserver < "u" ? new MutationObserver(r) : null;
  return o == null || o.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }), r(), () => {
    e.removeEventListener("scroll", t), n && cancelAnimationFrame(n), i == null || i.disconnect(), o == null || o.disconnect();
    for (const c of e.querySelectorAll(`${Vi}[data-stuck]`))
      c.removeAttribute("data-stuck");
  };
}
const fs = [];
function Pt(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((c, u) => n.set(c, u));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const c of e)
    o.has(c) || (o.add(c), n.has(c) ? r.push(c) : i.push(c));
  return r.sort((c, u) => n.get(c) - n.get(u)), [...r, ...i];
}
function an(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function hs(e, t, n, r = {}) {
  var o;
  const i = Pt(e, n);
  return (o = r.disabledIds) != null && o.includes(t) ? i : i.includes(t) ? i.filter((c) => c !== t) : r.max !== void 0 && i.length >= r.max ? i : Pt([...i, t], n);
}
function pi(e, t, n, r, i = {}) {
  const o = Pt(e, r), c = new Set(t);
  if (!n) return o.filter((g) => !c.has(g));
  const u = new Set(r), f = new Set(i.disabledIds ?? []), v = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), h = Pt([...c], r).filter((g) => u.has(g) && !o.includes(g) && !f.has(g)).slice(0, v);
  return h.length === 0 ? o : Pt([...o, ...h], r);
}
function mi(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((i, o) => i + (n.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function ps(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), i = new Set(n);
  return e.reduce((o, c) => o + (r.has(c) && !i.has(c) ? 1 : 0), 0);
}
function qi(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: i,
    max: o,
    disabledIds: c,
    indicator: u = "box",
    onChange: f,
    onCommit: v,
    onToggle: h,
    onDraftChange: g
  } = e, [a, m] = le(() => Pt(n, r)), p = Be(() => new Set(c ?? []), [c]), b = Be(() => new Set(a), [a]), y = o !== void 0 && a.length >= o, S = !an(a, n), $ = ne((x) => {
    if (p.has(x)) return;
    const E = b.has(x), N = hs(a, x, r, { max: o, disabledIds: c });
    an(N, a) || (m(N), g == null || g(N), h == null || h(x, !E));
  }, [a, b, p, r, o, c, h, g]), z = ne((x) => {
    const E = x.filter((B) => !p.has(B)), N = mi(a, E), A = pi(a, E, N !== "all", r, { max: o, disabledIds: c });
    an(A, a) || (m(A), g == null || g(A));
  }, [a, p, r, o, c, g]), M = ne((x, E = i ?? r) => {
    const N = pi(a, E, x, r, { max: o, disabledIds: c });
    an(N, a) || (m(N), g == null || g(N));
  }, [a, i, r, o, c, g]), ce = ne(() => {
    a.length !== 0 && (m([]), g == null || g([]));
  }, [a, g]), H = ne((x) => {
    m(Pt(x ?? n, r));
  }, [n, r]), ee = ne(() => !v || an(a, n) ? !1 : (v(Pt(a, r)), !0), [v, a, n, r]), te = ne(() => !f || an(a, n) ? !1 : (f(Pt(a, r)), !0), [f, a, n, r]), d = ne((x) => mi(a, x), [a]);
  return {
    mode: t,
    indicator: u,
    draft: a,
    count: a.length,
    max: o,
    atMax: y,
    dirty: S,
    hiddenCount: ps(a, r, i),
    isSelected: (x) => b.has(x),
    isDisabled: (x) => p.has(x),
    canToggle: (x) => !p.has(x) && (b.has(x) || !y),
    toggle: $,
    toggleGroup: z,
    setAll: M,
    clear: ce,
    reset: H,
    commit: ee,
    flush: te,
    cancel: H,
    groupState: d
  };
}
const ji = en(null), ms = () => Zt(ji), Wi = fs;
function Gi({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ l(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ Y("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ l("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ l("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ Y("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ l("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ l("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ l("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ l("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function Wc({ checked: e, onChange: t, disabled: n = !1, label: r, id: i, className: o = "", labelClassName: c = "", theme: u, variant: f = "pill", tone: v = "accent", block: h = !1 }) {
  const g = f !== "plain", a = mt(), m = ge(16, 20, a), p = ge(12, 14, a), b = ge(12, 14, a), y = ge(12, 16, a), S = ge(10, 12, a), $ = ge(8, 10, a);
  return /* @__PURE__ */ Y(
    "label",
    {
      className: `ui-press ui-checkbox ${g ? "ui-checkbox-pill rounded-lg" : ""} ${v === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${o}`,
      style: { display: h ? "flex" : "inline-flex", alignItems: "center", gap: $, padding: g ? `${S}px ${y}px` : void 0 },
      onClick: (M) => M.stopPropagation(),
      ...u ? { "data-theme": u } : {},
      children: [
        /* @__PURE__ */ l(
          "input",
          {
            type: "checkbox",
            id: i,
            checked: e,
            disabled: n,
            onChange: (M) => t(M.target.checked),
            className: "sr-only"
          }
        ),
        g ? /* @__PURE__ */ l(Gi, { checked: e, size: m, tone: v }) : /* @__PURE__ */ l("span", { className: "ui-checkbox-box", style: { width: m, height: m }, "aria-hidden": !0, children: e && /* @__PURE__ */ l("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: p, height: p }, "aria-hidden": !0, children: /* @__PURE__ */ l("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ l("span", { className: `ui-checkbox-label ${c}`, style: { fontSize: b }, children: r })
      ]
    }
  );
}
const gi = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", gs = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", vs = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", ys = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", bs = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", ws = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", ks = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function xs(e) {
  if (!Jt.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Ss({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: o, roll: c = "up", coarseReveal: u = !1, children: f }) {
  const v = !!e, h = u && it, g = h ? " delay-200" : "", a = h ? bs : gs, m = h ? ws : vs, p = h ? ks : ys, b = v && !n, y = !!t, S = r || !y, $ = !b || y && !r, z = xs(e), [M, ce] = le({ sig: z, node: e }), [H, ee] = le(null);
  z !== M.sig && (ce({ sig: z, node: e }), ee(M.node)), he(() => {
    if (H == null) return;
    const d = window.setTimeout(() => ee(null), 200);
    return () => window.clearTimeout(d);
  }, [H]);
  const te = H == null ? e : /* @__PURE__ */ Y("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ l("span", { "aria-hidden": !0, className: `ui-icon-roll-out${c === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: H }, `out:${M.sig}`),
    /* @__PURE__ */ l("span", { className: `ui-icon-roll-in${c === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${z}`)
  ] });
  return v ? /* @__PURE__ */ Y(st, { children: [
    b ? /* @__PURE__ */ l("span", { "data-kit-icon": !0, className: `grid min-w-0 ${gi}${g} ${$ ? `grid-cols-[1fr] ${m}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ l("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: te }) }) : /* @__PURE__ */ l("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: te }),
    /* @__PURE__ */ l("span", { "data-kit-label": !0, className: `grid min-w-0 ${gi}${g} ${S ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${a}`}`, children: /* @__PURE__ */ l("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ l(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${S ? "opacity-100" : `opacity-0 ${p}`} ${b ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${h ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${S ? "pl-0!" : ""}` : ""}`,
        style: b ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ Y("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ l("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ l("span", { className: "col-start-1 row-start-1", children: f })
        ] }) : f
      }
    ) }) })
  ] }) : /* @__PURE__ */ l(st, { children: f });
}
const Gc = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Vn({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: i = "neutral",
  iconOnly: o = !1,
  size: c = "default",
  revealOnHover: u = !1,
  keepLabelOnActive: f = !1,
  reserveLabel: v,
  iconRoll: h = "up",
  icon: g,
  collapse: a = !1,
  iconWithLabel: m = !0,
  touchReveal: p = !0,
  className: b = "",
  type: y = "button",
  children: S,
  onClick: $,
  onPointerDown: z,
  onPointerUp: M,
  onPointerCancel: ce,
  disabled: H,
  ...ee
}) {
  const te = gn(), d = t ?? (te == null ? void 0 : te.mode) ?? "light", x = n ?? ss(te), E = On({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), N = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), A = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), B = "", V = "", q = `${u ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, W = "rounded", Q = "rounded-[var(--ui-radius-btn)]", G = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, X = {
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
  }, D = {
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
  }, Pe = { base: `${V} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ne = {
    light: {
      subtle: { base: `${B} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${V} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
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
      primary: { base: `${V} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
      outline: {
        base: `${B} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${B} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, pe = ee["data-state"] === "open", be = Ne[d][e], qe = e === "primary" || e === "solid" ? N : e.startsWith("tab") ? A : E, et = it ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Qe = ge(6, 8, mt()), P = ge(28, 40, mt()), ie = x === "emerald" ? "emerald" : x ? "blue" : null, F = n === "emerald" ? "emerald" : n ? "blue" : (te == null ? void 0 : te.identityAccent) ?? "zinc", ae = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", me = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Me;
  if (e === "tab") {
    const re = G[d];
    Me = `${W} ${r ? ie ? X[ie].active : re.active : ie ? X[ie][d === "light" ? "inactiveLight" : "inactiveDark"] : re.inactive}`;
  } else if (e === "tab-header") {
    const re = ie ? r ? D[ie].active : D[ie].inactive : r ? ue.active : ue.inactive;
    Me = `${W} ${re} ${pe ? ie ? D[ie].open : ue.open : ""}`;
  } else
    Me = `${Q} ${be.base} ${pe ? be.open : ""}`, r && (Me = `${Me} ${i === "neutral" ? ae : me[i]}`);
  const ye = !!g && !o, lt = o ? { width: P, height: P, padding: 0, gap: 0 } : c === "minimal" ? { ...et, gap: ye ? 0 : Qe } : { ...qe, gap: ye ? 0 : Qe }, Ke = vr(() => {
  }, H);
  return /* @__PURE__ */ l(
    "button",
    {
      type: y,
      "data-mode": d,
      "data-accent": te == null ? void 0 : te.accent,
      "data-surface": te == null ? void 0 : te.surface,
      "data-identity-accent": F,
      className: `${q} ${o ? "justify-center" : ""} ${ye ? "group" : ""} ${Me} ${b}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: lt,
      disabled: H,
      onPointerDown: (re) => {
        Ke.onPointerDown(re), z == null || z(re);
      },
      onPointerUp: (re) => {
        Ke.onPointerUp(re), M == null || M(re);
      },
      onPointerCancel: (re) => {
        Ke.onPointerCancel(), ce == null || ce(re);
      },
      onClick: (re) => $ == null ? void 0 : $(re),
      ...ee,
      children: o ? S : /* @__PURE__ */ l(
        Ss,
        {
          icon: g,
          collapse: a,
          iconWithLabel: m,
          coarseReveal: p,
          active: r && (e.startsWith("tab") || f),
          gap: Qe,
          reserve: v,
          roll: h,
          children: S
        }
      )
    }
  );
}
function lr({
  checked: e,
  indeterminate: t = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const c = mt(), u = i ?? ge(14, 18, c);
  return r === "check" ? /* @__PURE__ */ l(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      style: { width: u, height: u },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ l(bo, { size: u, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ l(dr, { size: u, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ l(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ l(Gi, { checked: e, indeterminate: t, size: u })
    }
  );
}
function Yi({
  count: e,
  max: t,
  hiddenCount: n = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: c,
  className: u = ""
}) {
  const f = mt(), v = ge(10, 14, f), h = ge(6, 9, f), g = ge(11, 13, f), a = c === "light" ? "light" : "dark", m = c === "emerald" ? "emerald" : c === "blue" ? !0 : void 0, p = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ Y(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${u}`,
      style: {
        padding: `${h}px ${v}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ Y(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: g },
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
        o && /* @__PURE__ */ l(
          Vn,
          {
            variant: "subtle",
            size: "minimal",
            theme: a,
            cloud: m,
            onMouseDown: (b) => b.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        i && /* @__PURE__ */ l(
          Vn,
          {
            variant: "primary",
            size: "minimal",
            theme: a,
            cloud: m,
            onMouseDown: (b) => b.preventDefault(),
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
function Vt(e) {
  return !!e.isComposing || e.keyCode === 229;
}
function Nr(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function Ui(e) {
  return e.pointerType !== "touch";
}
class $s {
  constructor() {
    nr(this, "coords", /* @__PURE__ */ new Map());
    nr(this, "seed", null);
    nr(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(t) {
    this.seed = { x: t.x, y: t.y, pointerId: t.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(t) {
    this.coords.set(Nr(t), { x: t.clientX, y: t.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(t) {
    this.coords.delete(Nr(t));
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
    if (!Ui(t)) return !1;
    const n = Nr(t), r = { x: t.clientX, y: t.clientY }, i = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), i) return i.x !== r.x || i.y !== r.y;
    const o = typeof t.movementX == "number" ? t.movementX : 0, c = typeof t.movementY == "number" ? t.movementY : 0;
    return o !== 0 || c !== 0;
  }
}
const Tn = /* @__PURE__ */ new WeakMap(), Vr = /* @__PURE__ */ new WeakMap();
function Es(e) {
  const t = new $s(), n = Vr.get(e);
  n && t.seedAt(n);
  const r = (c) => {
    t.handleMove(c);
  }, i = (c) => {
    t.handleDown(c);
  }, o = (c) => {
    t.handleCancel(c);
  };
  return e.addEventListener("pointermove", r, { capture: !0, passive: !0 }), e.addEventListener("pointerdown", i, { capture: !0, passive: !0 }), e.addEventListener("pointercancel", o, { capture: !0, passive: !0 }), {
    refs: 1,
    guard: t,
    cleanup: () => {
      e.removeEventListener("pointermove", r, { capture: !0 }), e.removeEventListener("pointerdown", i, { capture: !0 }), e.removeEventListener("pointercancel", o, { capture: !0 });
    }
  };
}
function Ds(e) {
  const t = Tn.get(e);
  if (t)
    return t.refs += 1, t;
  const n = Es(e);
  return Tn.set(e, n), n;
}
function Ts(e) {
  const t = Tn.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), Tn.delete(e), Vr.delete(e)));
}
function Xi(e, t) {
  if (!e) return;
  const n = {
    x: t.clientX,
    y: t.clientY,
    ...typeof t.pointerId == "number" ? { pointerId: t.pointerId } : {}
  };
  Vr.set(e, n);
  const r = Tn.get(e);
  r && r.guard.seedAt(n);
}
function yr(e, t) {
  he(() => {
    if (e)
      return Ds(e), () => Ts(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  he(() => {
    !e || n === void 0 || r === void 0 || Xi(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function br(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !Ui(t)) return !1;
  const i = Tn.get(r);
  if (i) return i.guard.acceptsMove(e);
  const o = typeof t.movementX == "number" ? t.movementX : 0, c = typeof t.movementY == "number" ? t.movementY : 0;
  return o !== 0 || c !== 0;
}
function Ns(e) {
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
function Cs(e) {
  const t = Ns(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, i = r + t.clientHeight, o = e.getBoundingClientRect();
  return o.top < r - 0.5 || o.bottom > i + 0.5;
}
function qr(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && Cs(n) && e.preventDefault();
}
const jr = en("dark"), Qi = () => Zt(jr), Wr = en({ "data-theme": "dark" }), Ps = () => Zt(Wr);
function Gr() {
  const e = mt();
  return {
    padding: `${ge(8, 12, e)}px ${ge(12, 16, e)}px`,
    fontSize: `${ge(12, 14, e)}px`,
    lineHeight: `${ge(18, 22, e)}px`
  };
}
function Ms() {
  const e = mt();
  return {
    paddingLeft: `${ge(12, 16, e) + ge(10, 14, e)}px`
  };
}
function Ji() {
  const e = mt();
  return {
    padding: `${ge(6, 9, e)}px ${ge(12, 16, e)}px ${ge(2, 3, e)}px`,
    fontSize: `${ge(10, 11, e)}px`,
    lineHeight: `${ge(14, 16, e)}px`
  };
}
const Is = (e) => e ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", vi = (e) => e ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", Ls = (e) => e ? "text-xs" : "text-[10px]";
function Yr(e) {
  const t = it && Ti() > 0;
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
    headerPad: vi(t),
    headerText: `${vi(t)} font-semibold uppercase tracking-wider ${Ls(t)} ui-label`,
    // Item padding
    itemPad: Is(t),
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
function Zi(e) {
  const t = [];
  return Jt.Children.forEach(e, (n) => {
    if (typeof n == "string" || typeof n == "number")
      t.push(String(n));
    else if (Jt.isValidElement(n)) {
      const r = n.props.children;
      (typeof r == "string" || typeof r == "number") && t.push(String(r));
    }
  }), t.join(" ").trim();
}
const Ur = en({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), wr = en(null), Xr = () => Zt(wr), eo = en({ query: "", setQuery: () => {
} }), Rs = () => Zt(eo), to = en(null), As = () => Zt(to), Ks = () => !0;
function Qr(e) {
  const t = T([]), [n, r] = le(-1), [i, o] = le(!1), [c, u] = le(0), f = ne((p) => (t.current = [...t.current, p], u((b) => b + 1), () => {
    t.current = t.current.filter((b) => b !== p), u((b) => b + 1);
  }), []), v = T(-1), h = T(!1), g = ne((p, b) => {
    const y = b === "pointer";
    v.current === p && h.current === y || (v.current = p, h.current = y, r(p), o(y));
  }, []), a = ne(() => {
    h.current && (h.current = !1, v.current = -1, o(!1), r(-1));
  }, []);
  return Be(() => ({
    /* A `filter` (the searchable query) narrows the exposed items — hidden
       rows drop out of indexing entirely, so the single highlight, the
       arrows and the typeahead all operate on the VISIBLE set only. */
    items: e ? t.current.filter(e) : t.current,
    /* The unfiltered registration order — multi-select commits in catalogue
       order even when the query hides some selected rows. */
    allItems: t.current,
    highlightedIndex: n,
    pointerDriven: i,
    register: f,
    setHighlighted: g,
    pointerLeave: a
  }), [n, i, c, f, g, a, e]);
}
function zs(e) {
  const t = Xr(), n = T(t);
  n.current = t;
  const r = T(null);
  he(() => {
    var v, h;
    const f = { label: e.label(), activate: e.activate, group: ((v = e.group) == null ? void 0 : v.trim()) || void 0, itemId: e.itemId };
    return r.current = f, (h = n.current) == null ? void 0 : h.register(f);
  }, []);
  const i = t && r.current ? t.items.indexOf(r.current) : -1, o = !!t && !e.disabled && i >= 0 && i === t.highlightedIndex;
  return { api: t, myIndex: i, highlighted: o, setPointer: (f) => {
    !e.disabled && t && f >= 0 && t.setHighlighted(f, "pointer");
  }, pointerMove: (f) => {
    !e.disabled && t && i >= 0 && br(f.nativeEvent) && t.setHighlighted(i, "pointer");
  } };
}
function Jr(e, t, n, r) {
  const i = T(-1);
  i.current = t.highlightedIndex;
  const o = T(t);
  o.current = t;
  const c = T(e);
  c.current = e;
  const u = T(r);
  u.current = r;
  const f = T({ text: "", time: 0 }), v = T(!1);
  v.current || (v.current = !0, n.current = (h) => {
    var b, y, S, $, z, M;
    if (!c.current) return;
    const g = (b = u.current) == null ? void 0 : b.onSelectAll;
    if (g && (h.metaKey || h.ctrlKey) && h.key.toLowerCase() === "a") {
      h.preventDefault(), h.stopImmediatePropagation(), g();
      return;
    }
    const a = h.target;
    if (!!a && !!a.closest("input, textarea, [contenteditable]") && (h.key.length === 1 || h.key === "Enter" || h.key === "Escape")) {
      const ce = (S = (y = u.current) == null ? void 0 : y.onFieldKey) == null ? void 0 : S.call(y, h);
      (!!(($ = u.current) != null && $.onFieldKey) || o.current.items.length > 0) && (h.stopImmediatePropagation(), ce && h.preventDefault());
      return;
    }
    const p = o.current.items;
    if (p.length !== 0) {
      if (h.key === "ArrowDown" || h.key === "ArrowUp") {
        h.preventDefault(), h.stopImmediatePropagation();
        const ce = h.key === "ArrowDown" ? 1 : -1, H = (i.current + ce + p.length) % p.length;
        o.current.setHighlighted(H, "keyboard");
      } else if (h.key === "ArrowRight") {
        h.preventDefault(), h.stopImmediatePropagation();
        const ce = i.current;
        ce >= 0 && ce < p.length && p[ce].submenu && p[ce].activate();
      } else if (h.key === "ArrowLeft")
        h.preventDefault(), h.stopImmediatePropagation(), (M = (z = u.current) == null ? void 0 : z.onCloseSub) == null || M.call(z);
      else if (h.key === "Enter" || h.key === " ") {
        h.preventDefault(), h.stopImmediatePropagation();
        const ce = i.current;
        ce >= 0 && ce < p.length && p[ce].activate();
      } else if (h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) {
        h.preventDefault(), h.stopImmediatePropagation();
        const ce = Date.now(), H = (ce - f.current.time > 500 ? "" : f.current.text) + h.key.toLowerCase();
        if (f.current = { text: H, time: ce }, !H) return;
        const ee = i.current + 1;
        for (let te = 0; te < p.length; te++) {
          const d = (ee + te) % p.length;
          if (p[d].label.toLowerCase().startsWith(H)) {
            o.current.setHighlighted(d, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Zr(e, t, n, r, i, o, c) {
  const u = T(t);
  u.current = t;
  const f = T(e);
  f.current = e;
  const v = T(i);
  v.current = i;
  const h = T(c == null ? void 0 : c.ignoreFields);
  h.current = c == null ? void 0 : c.ignoreFields;
  const g = T(c == null ? void 0 : c.selectAll);
  g.current = c == null ? void 0 : c.selectAll;
  const a = T(!1);
  a.current || (a.current = !0, o.current = (m) => {
    if (!f.current || v.current) return;
    const p = r.current;
    if (p && p.contains(m.target)) return;
    if (g.current && (m.metaKey || m.ctrlKey) && m.key.toLowerCase() === "a") {
      m.preventDefault(), m.stopImmediatePropagation(), n.current(m);
      return;
    }
    if (h.current) {
      const y = m.target;
      if (y && y.closest("input, textarea, [contenteditable]")) return;
    }
    u.current.items.length === 0 || !(m.key === "ArrowDown" || m.key === "ArrowUp" || m.key === "ArrowLeft" || m.key === "ArrowRight" || m.key === "Enter" || m.key === " " || m.key.length === 1 && !m.ctrlKey && !m.metaKey && !m.altKey) || (m.preventDefault(), m.stopImmediatePropagation(), n.current(m));
  });
}
function ei(e, t) {
  const n = T(e);
  n.current = e;
  const r = T(!1);
  r.current || (r.current = !0, t.current = (i) => {
    if (!n.current) return;
    const o = i.currentTarget, c = o.querySelector("[data-menu-items]") ?? o;
    c.scrollHeight > c.clientHeight && (i.preventDefault(), c.scrollTop += i.deltaY);
  });
}
function ir({ edge: e, show: t }) {
  return /* @__PURE__ */ l(
    "div",
    {
      "data-menu-scroll-cue": e,
      "data-show": t ? "true" : "false",
      className: `ui-menu-scroll-cue${e === "top" ? " ui-menu-scroll-cue--top" : ""}`,
      "aria-hidden": !0
    }
  );
}
function Hs({
  open: e,
  onClose: t,
  onOpenChange: n,
  trigger: r,
  align: i = "left",
  width: o,
  theme: c,
  children: u,
  morph: f = !0,
  contentClassName: v,
  maxMenuHeight: h,
  initialHighlightIndex: g,
  searchable: a = !1,
  searchPlaceholder: m,
  searchIcon: p,
  searchFilter: b,
  searchValue: y,
  onSearchValueChange: S,
  multiple: $
}) {
  const z = gn(), M = _i(c, z), ce = M.theme, [H, ee] = le([]), [te, d] = le(null), x = pr(), E = mr();
  yr(E);
  const N = T(null), A = T(null), B = T(e);
  B.current = e;
  const [V, q] = le(e), [W, Q] = le(""), G = a && y !== void 0, X = G ? y : W, ue = G ? S ?? (() => {
  }) : Q, D = T(y ?? "");
  he(() => {
    e || (D.current = y ?? "");
  }, [e, y]);
  const Pe = G && X === D.current ? "" : X, Ne = Ei(), pe = T(null), be = mt(), qe = {
    padding: `${ge(8, 12, be)}px ${ge(12, 16, be)}px`,
    fontSize: `${ge(12, 14, be)}px`
  }, [et, Qe] = le(0), P = a && !G;
  he(() => {
    var Ee;
    if (!P || !e) return;
    const C = (Ee = A.current) == null ? void 0 : Ee.querySelector("[data-menu-items]");
    if (!C) return;
    const O = () => Qe(C.offsetWidth - C.clientWidth);
    O();
    const oe = new ResizeObserver(O);
    return oe.observe(C), () => oe.disconnect();
  }, [e, P, X]);
  const ie = Be(() => {
    if (!a) return;
    const C = Pe.trim().toLowerCase();
    return C ? (O) => {
      var oe;
      return b ? b(C, O.label, O.group) : O.label.toLowerCase().includes(C) || (((oe = O.group) == null ? void 0 : oe.toLowerCase().includes(C)) ?? !1);
    } : Ks;
  }, [Pe, a, b]), F = Qr(ie), ae = a && Pe.trim() !== "" && F.items.length === 0, me = !!$, Me = P || me, ye = F.allItems.map((C) => C.itemId).filter((C) => !!C), lt = F.items.map((C) => C.itemId).filter((C) => !!C), Ke = qi({
    mode: "draft",
    selectedIds: ($ == null ? void 0 : $.selectedIds) ?? Wi,
    itemIds: ye,
    visibleIds: lt,
    max: $ == null ? void 0 : $.max,
    disabledIds: $ == null ? void 0 : $.disabledIds,
    indicator: $ == null ? void 0 : $.indicator,
    onCommit: $ == null ? void 0 : $.onCommit
  }), re = T(Ke.reset);
  re.current = Ke.reset;
  const ze = typeof ($ == null ? void 0 : $.commitLabel) == "function" ? $.commitLabel(Ke.count) : ($ == null ? void 0 : $.commitLabel) ?? `Select ${Ke.count}`;
  he(() => {
    if (e)
      return q(!0), G || Q(""), F.setHighlighted(g ?? -1, "keyboard"), re.current(), Li(() => {
        n == null || n(!1), t == null || t();
      });
    ee([]);
  }, [e, g, n, t]), he(() => {
    if (!e || !E) return;
    const C = (O) => {
      if (O.pointerType !== "touch") return;
      const oe = O.target;
      oe && (A.current && A.current.contains(oe) || N.current && N.current.contains(oe) || oe instanceof Element && oe.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), t == null || t()));
    };
    return E.addEventListener("pointerdown", C, { capture: !0 }), () => E.removeEventListener("pointerdown", C, { capture: !0 });
  }, [e, E, n, t]);
  const I = ne(() => {
    const C = N.current;
    if (!C) return null;
    const O = C.getBoundingClientRect();
    return { left: O.left, top: O.top, width: O.width, height: O.height };
  }, []), _ = Gn({
    visible: e,
    morph: f,
    anchor: I,
    onClosed: () => q(!1)
  }), se = T(() => {
  }), J = T(() => {
  }), U = T(() => {
  }), ve = ne((C) => {
    if (C.key === "Enter") {
      if (Vt(C)) return !0;
      const O = F.highlightedIndex, oe = F.items[O >= 0 ? O : 0];
      return oe == null || oe.activate(), !0;
    }
    return C.key === "Escape" ? (n == null || n(!1), t == null || t(), !0) : !1;
  }, [F, n, t]);
  Jr(e && H.length === 0, F, se, {
    onFieldKey: ve,
    onSelectAll: me ? () => Ke.setAll(!0) : void 0
  }), ei(e, J), Zr(e, F, se, A, H.length > 0, U, {
    ignoreFields: G,
    selectAll: me
  });
  const ct = T(null), ut = ne((C) => {
    var O;
    if (C) {
      C.addEventListener("keydown", se.current, { capture: !0 }), C.addEventListener("wheel", J.current, { passive: !1 });
      const oe = C.ownerDocument;
      ct.current = oe, oe.addEventListener("keydown", U.current, { capture: !0 }), Se(!0);
    } else
      (O = ct.current) == null || O.removeEventListener("keydown", U.current, { capture: !0 }), ct.current = null, Se(!1);
    A.current = C, _(C);
  }, [_]), [He, at] = le({ top: 0, left: 0, maxH: ts, side: "bottom", ready: !1 }), [Lt, St] = le(0), [gt, Se] = le(!1);
  he(() => {
    e && N.current && St(N.current.getBoundingClientRect().width);
  }, [e]), _r({
    anchorRef: N,
    panelRef: A,
    open: e && gt,
    maxHeight: h,
    onPosition: at
  });
  const [tn, jt] = le({ top: !1, bottom: !1 });
  he(() => {
    if (!e || !gt) {
      jt((Oe) => Oe.top || Oe.bottom ? { top: !1, bottom: !1 } : Oe);
      return;
    }
    const C = A.current;
    if (!C) return;
    const O = Me ? C.querySelector("[data-menu-items]") : C;
    if (!O) return;
    const oe = (Oe, Ze) => {
      jt((dt) => dt.top === Oe && dt.bottom === Ze ? dt : { top: Oe, bottom: Ze });
    }, Ee = () => {
      oe(
        O.scrollTop > 1,
        O.scrollTop + O.clientHeight < O.scrollHeight - 1
      );
    };
    Ee(), O.addEventListener("scroll", Ee, { passive: !0 });
    const Ue = typeof ResizeObserver < "u" ? new ResizeObserver(Ee) : null;
    Ue == null || Ue.observe(O);
    const Je = typeof MutationObserver < "u" ? new MutationObserver(Ee) : null;
    Je == null || Je.observe(O, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const ke = O.ownerDocument.defaultView;
    return ke == null || ke.addEventListener("resize", Ee), () => {
      O.removeEventListener("scroll", Ee), Ue == null || Ue.disconnect(), Je == null || Je.disconnect(), ke == null || ke.removeEventListener("resize", Ee);
    };
  }, [e, gt, Me, He.maxH, He.ready, He.top, He.left, W]), he(() => {
    var C;
    if (He.ready && e) {
      if (a) {
        (C = pe.current ?? N.current) == null || C.focus();
        return;
      }
      const O = A.current;
      O && O.ownerDocument.activeElement !== O && !O.contains(O.ownerDocument.activeElement) && O.focus();
    }
  }, [He.ready, e, a]), he(() => {
    if (!e || !a) return;
    if (F.items.length === 0) {
      F.highlightedIndex !== -1 && F.setHighlighted(-1, "keyboard");
      return;
    }
    const C = F.highlightedIndex;
    (C < 0 || C >= F.items.length) && F.setHighlighted(0, "keyboard");
  }, [e, X, a, F.items.length]), Xe(() => {
    var O;
    if (!e || F.highlightedIndex < 0 || F.pointerDriven) return;
    const C = (O = A.current) == null ? void 0 : O.querySelector(`[data-ei="${F.highlightedIndex}"]`);
    un(C, "nearest");
  }, [e, F.highlightedIndex, F.pointerDriven]);
  const Rt = ne((C) => {
    if (!(!C && !B.current)) {
      if (!C && vt.current) {
        if (G) return;
        Re.current = !0;
      }
      n ? n(C) : C || t == null || t();
    }
  }, [n, t]), $t = T(V);
  $t.current = V;
  const vt = T(!1), Re = T(!1), Et = ne(() => {
    if (!B.current && $t.current) {
      if (Re.current) {
        Re.current = !1, vt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), Ae = Jt.isValidElement(r) ? r : null, Dt = T(!1), nn = ne(() => {
    const C = N.current;
    C && (Dt.current = !0, C.focus(), setTimeout(() => {
      Dt.current = !1;
    }, 0));
  }, []), Ge = Ae ? Jt.cloneElement(Ae, {
    ref: (C) => {
      N.current = C;
      const O = Ae.props.ref;
      typeof O == "function" ? O(C) : O && (O.current = C);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...G ? { type: Ae.props.type ?? "text" } : {},
    ...G ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": e ? `${Ne}-content` : void 0,
      "aria-activedescendant": e && F.highlightedIndex >= 0 ? `${Ne}-opt-${F.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (C) => {
      var O, oe;
      (oe = (O = Ae.props).onPointerDownCapture) == null || oe.call(O, C), vt.current = !0, Re.current = !1, setTimeout(() => {
        vt.current = !1;
      }, 0);
    },
    onPointerDown: (C) => {
      var O, oe, Ee;
      if ((oe = (O = Ae.props).onPointerDown) == null || oe.call(O, C), Xi(((Ee = C.currentTarget) == null ? void 0 : Ee.ownerDocument) ?? E, C), G) {
        C.preventDefault();
        const Ue = B.current;
        Ue || n == null || n(!0);
        const Je = N.current;
        Je == null || Je.focus(), !Ue && Je instanceof HTMLInputElement && Je.select();
      } else !B.current && $t.current && !Re.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (C) => {
      var O, oe;
      (oe = (O = Ae.props).onKeyDownCapture) == null || oe.call(O, C), G && C.key === " " && C.stopPropagation();
    },
    onClick: (C) => {
      var O, oe;
      (oe = (O = Ae.props).onClick) == null || oe.call(O, C), Et();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (C) => {
      var O, oe;
      if (Dt.current) {
        Dt.current = !1;
        return;
      }
      (oe = (O = Ae.props).onFocus) == null || oe.call(O, C);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (C) => {
      var oe, Ee, Ue, Je;
      if ((Ee = (oe = Ae.props).onBlur) == null || Ee.call(oe, C), !G || !B.current) return;
      const O = C.relatedTarget;
      O && ((Ue = A.current) != null && Ue.contains(O) || (Je = N.current) != null && Je.contains(O)) || setTimeout(() => {
        var Ze;
        const ke = N.current;
        if (!ke || !B.current) return;
        const Oe = ke.ownerDocument.activeElement;
        Oe && (ke.contains(Oe) || (Ze = A.current) != null && Ze.contains(Oe)) || (n == null || n(!1), t == null || t());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (C) => {
      var O, oe;
      if ((oe = (O = Ae.props).onKeyDown) == null || oe.call(O, C), !(!G || !B.current)) {
        if (C.key === "ArrowDown" || C.key === "ArrowUp") {
          C.preventDefault();
          const Ee = F.items;
          if (Ee.length === 0) return;
          const Ue = C.key === "ArrowDown" ? 1 : -1, Je = (F.highlightedIndex + Ue + Ee.length) % Ee.length;
          F.setHighlighted(Je, "keyboard");
        } else if (C.key === "Enter") {
          if (C.preventDefault(), Vt(C)) return;
          const Ee = F.highlightedIndex, Ue = F.items[Ee >= 0 ? Ee : 0];
          Ue == null || Ue.activate();
        }
      }
    }
  }) : r, At = /* @__PURE__ */ Y("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ Y("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Pe.trim(),
      "”"
    ] }),
    /* @__PURE__ */ l("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Tt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Me ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return he(() => {
    if (!e || !gt) return;
    const C = A.current;
    if (!C) return;
    const O = C.querySelector("[data-menu-items]") ?? C;
    return Br(O);
  }, [e, gt, Me]), /* @__PURE__ */ Y(Ve.Root, { open: e || V, onOpenChange: Rt, modal: !1, children: [
    /* @__PURE__ */ l(Ve.Trigger, { asChild: !0, children: Ge }),
    /* @__PURE__ */ l(Ve.Portal, { container: x ?? void 0, children: /* @__PURE__ */ l(jr.Provider, { value: ce, children: /* @__PURE__ */ l(Wr.Provider, { value: M.attrs, children: /* @__PURE__ */ l(Ur.Provider, { value: { chain: H, setChain: ee, morph: f, keyboardOpened: te, setKeyboardOpened: d }, children: /* @__PURE__ */ l(wr.Provider, { value: F, children: /* @__PURE__ */ l(eo.Provider, { value: { query: X, setQuery: ue }, children: /* @__PURE__ */ l(ji.Provider, { value: me ? Ke : null, children: /* @__PURE__ */ l(to.Provider, { value: Ne, children: /* @__PURE__ */ Y(
      Ve.Content,
      {
        id: `${Ne}-content`,
        ref: ut,
        onPointerMoveCapture: qr,
        tabIndex: G ? void 0 : -1,
        ...M.attrs,
        "data-ui-fixed": !0,
        className: `${Tt} ${o || ""} ${v || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: He.left,
          top: He.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : Lt || void 0,
          maxHeight: He.maxH,
          visibility: He.ready ? "visible" : "hidden"
        },
        onPointerLeave: F.pointerLeave,
        onPointerDownOutside: (C) => {
          const O = C.target;
          O != null && O.closest('[role="menu"], [data-radix-menu-content]') && C.preventDefault(), O && N.current && N.current.contains(O) && C.preventDefault();
        },
        onInteractOutside: (C) => {
          C.type === "dismissableLayer.focusOutside" && H.length > 0 && C.preventDefault();
        },
        onFocusCapture: G ? (C) => {
          C.target === C.currentTarget && (C.stopPropagation(), nn());
        } : void 0,
        onFocusOutside: G ? (C) => {
          var oe;
          const O = C.target;
          O && (O === N.current || (oe = N.current) != null && oe.contains(O)) && C.preventDefault();
        } : void 0,
        onCloseAutoFocus: G ? (C) => {
          C.preventDefault(), nn();
        } : void 0,
        children: [
          P && /* @__PURE__ */ l("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: et }, children: /* @__PURE__ */ Y("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: qe, children: [
            p !== null && /* @__PURE__ */ l("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: p === void 0 ? /* @__PURE__ */ l(or, {}) : p }),
            /* @__PURE__ */ l(
              "input",
              {
                ref: pe,
                value: X,
                onChange: (C) => ue(C.target.value),
                placeholder: m ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            X ? /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (C) => C.stopPropagation(),
                onClick: () => {
                  var C;
                  ue(""), (C = pe.current) == null || C.focus();
                },
                children: /* @__PURE__ */ l(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ l("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Me ? /* @__PURE__ */ Y("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ l(ir, { edge: "top", show: tn.top }),
            u,
            ae && At,
            /* @__PURE__ */ l(ir, { edge: "bottom", show: tn.bottom })
          ] }) : /* @__PURE__ */ Y(st, { children: [
            /* @__PURE__ */ l(ir, { edge: "top", show: tn.top }),
            u,
            ae && At,
            /* @__PURE__ */ l(ir, { edge: "bottom", show: tn.bottom })
          ] }),
          me && ($ == null ? void 0 : $.footer) !== !1 && /* @__PURE__ */ l(
            Yi,
            {
              count: Ke.count,
              max: $ == null ? void 0 : $.max,
              hiddenCount: ($ == null ? void 0 : $.hiddenNote) === !1 ? 0 : Ke.hiddenCount,
              clear: ($ == null ? void 0 : $.clear) !== !1,
              theme: ce,
              onClear: Ke.clear,
              hero: {
                label: ze,
                onClick: () => {
                  Ke.commit(), Rt(!1);
                },
                disabled: Ke.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Os({
  item: e,
  isActive: t,
  itemSize: n,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: c
}) {
  const u = vr(() => o(e.id));
  return /* @__PURE__ */ l(
    Ve.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${c.rowText} ${t ? "" : c.rowTextHover}`,
      onSelect: (f) => {
        if (u.takeGhost()) {
          f.preventDefault();
          return;
        }
        if (u.suppressSelect()) {
          i || f.preventDefault();
          return;
        }
        i || f.preventDefault(), o(e.id);
      },
      onClick: u.onClick,
      onPointerDown: u.onPointerDown,
      onPointerUp: u.onPointerUp,
      onPointerCancel: u.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ l("span", { className: `truncate ${t ? c.rowActiveText : ""}`, children: r ? r(e) : e.name })
    }
  );
}
function Yc({
  open: e,
  onClose: t,
  items: n,
  activeId: r,
  onSelect: i,
  onRename: o,
  onDuplicate: c,
  onDelete: u,
  onCreate: f,
  onImport: v,
  onExport: h,
  onReset: g,
  onTrash: a,
  closeOnSelect: m,
  readOnly: p = !1,
  theme: b,
  align: y,
  label: S,
  header: $,
  itemLabel: z,
  trigger: M,
  minItems: ce = 1,
  itemRender: H,
  morph: ee = !0,
  contentClassName: te
}) {
  const d = Yr(), x = Gr(), [E, N] = le(null), [A, B] = le(""), [V, q] = le(null), W = T(A);
  W.current = A;
  const Q = T(null), G = T(null), [X, ue] = le(null), D = ne((P) => {
    G.current = P, ue(P);
  }, []), Pe = Bi({
    open: e,
    scroller: () => G.current,
    row: () => {
      var P;
      return ((P = G.current) == null ? void 0 : P.querySelector('[data-active="1"]')) ?? null;
    }
  });
  he(() => {
    if (!e) return;
    const P = (F) => {
      var re, ze;
      const ae = F.target;
      if (ae && ae.closest("input, textarea, [contenteditable]")) {
        if (E && ae === Q.current)
          if (F.key === "Enter") {
            if (F.preventDefault(), F.stopImmediatePropagation(), Vt(F)) return;
            pe();
          } else F.key === "Escape" && (F.preventDefault(), F.stopImmediatePropagation(), be());
        return;
      }
      const me = (re = G.current) == null ? void 0 : re.closest(".ui-menu");
      if (!me || !me.contains(F.target)) return;
      const Me = me.ownerDocument, ye = [...me.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], lt = [...me.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Ke = [...ye, ...lt];
      if (F.key === "ArrowDown" || F.key === "ArrowUp") {
        F.preventDefault(), F.stopImmediatePropagation();
        const I = Me.activeElement;
        let _ = I ? Ke.indexOf(I) : -1;
        if (_ < 0 && I) {
          const ve = I.closest("[data-im-row]"), ct = ve == null ? void 0 : ve.querySelector('[role="menuitem"]:first-child');
          ct && (_ = ye.indexOf(ct));
        }
        const se = F.key === "ArrowDown" ? 1 : -1, J = _ < 0 ? se === 1 ? 0 : Ke.length - 1 : (_ + se + Ke.length) % Ke.length, U = Ke[J];
        U == null || U.focus({ preventScroll: !0 }), un((U == null ? void 0 : U.closest("[data-im-row]")) ?? U, "nearest", G.current);
        return;
      }
      if (F.key === "ArrowLeft" || F.key === "ArrowRight") {
        const I = Me.activeElement, _ = I == null ? void 0 : I.closest("[data-im-row]");
        if (!_) return;
        F.preventDefault(), F.stopImmediatePropagation();
        const se = [..._.querySelectorAll('[role="menuitem"]')].slice(1);
        if (se.length === 0) return;
        const J = I && _.contains(I) ? se.indexOf(I) : -1, U = F.key === "ArrowRight" ? 1 : -1, ve = J < 0 ? 0 : (J + U + se.length) % se.length;
        (ze = se[ve]) == null || ze.focus({ preventScroll: !0 });
        return;
      }
    }, ie = (X == null ? void 0 : X.ownerDocument) ?? null;
    return ie == null || ie.addEventListener("keydown", P, { capture: !0 }), () => ie == null ? void 0 : ie.removeEventListener("keydown", P, { capture: !0 });
  }, [e, E, X]), he(() => {
    if (!E) return;
    const P = n.find((me) => me.id === E);
    P && !A && B(P.name);
    const ie = requestAnimationFrame(() => {
      const me = Q.current;
      me && (me.focus(), me.select());
    });
    let F = 0;
    const ae = window.setInterval(() => {
      const me = Q.current;
      if (F++, !me || F > 12) {
        clearInterval(ae);
        return;
      }
      me.ownerDocument.activeElement !== me && (me.focus(), me.select());
    }, 50);
    return () => {
      cancelAnimationFrame(ie), clearInterval(ae);
    };
  }, [E]), he(() => {
    if (E) {
      const P = n.find((ie) => ie.id === E);
      P && !A && B(P.name);
    }
  }, [E, n]);
  const Ne = (P, ie) => {
    q(null), N(P), B(ie);
  }, pe = () => {
    if (!E) return;
    const P = W.current.trim(), ie = n.some((ae) => ae.id === E);
    if (!P) {
      if (!ie) {
        const ae = o(E, P);
        if (typeof ae == "string" && ae) {
          q(ae);
          return;
        }
      }
      N(null), B(""), q(null);
      return;
    }
    const F = o(E, P);
    if (typeof F == "string" && F) {
      q(F);
      return;
    }
    q(null), N(null), B("");
  }, be = () => {
    N(null), B(""), q(null);
  }, qe = z || $.replace(/S$/, "").replace(/s$/, ""), Qe = !!E && !n.some((P) => P.id === E) && E ? [...n, { id: E, name: "" }] : n;
  return /* @__PURE__ */ Y(Hs, { open: e, onOpenChange: (P) => {
    if (P)
      N(null), B(""), q(null);
    else {
      const ie = !!E && n.some((F) => F.id === E);
      E && ie && A.trim() && o(E, A.trim()), N(null), B(""), q(null);
    }
    (!P || !p) && t(P);
  }, width: "w-80", theme: b, align: y, trigger: M, morph: ee, contentClassName: te, children: [
    /* @__PURE__ */ l("div", { className: `shrink-0 ${d.headerText}`, children: $ }),
    /* @__PURE__ */ l("div", { ref: D, "data-im-list": !0, onPointerEnter: Pe.engage, onPointerDown: Pe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Qe.map((P) => {
      const ie = P.id === r, F = E === P.id, ae = F && !n.some((ye) => ye.id === P.id), me = P.name.trim() || (ae ? `new ${qe}` : "item"), Me = !!P.builtin;
      return /* @__PURE__ */ Y(Jt.Fragment, { children: [
        /* @__PURE__ */ l("div", { "data-im-row": P.id, "data-active": ie ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${ie || F ? d.rowActiveBg : d.rowHoverBg} ${E && !F ? "opacity-40 pointer-events-none" : ""}`, children: F ? /* @__PURE__ */ Y(st, { children: [
          /* @__PURE__ */ l("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ l(
            "input",
            {
              ref: Q,
              autoFocus: !0,
              value: A,
              "aria-label": ae ? `Name new ${qe}` : `Rename ${me}`,
              onChange: (ye) => {
                B(ye.target.value), V && q(null);
              },
              onKeyDown: (ye) => {
                if (ye.key === "Enter") {
                  if (ye.preventDefault(), ye.stopPropagation(), Vt(ye)) return;
                  pe();
                }
                ye.key === "Escape" && (ye.preventDefault(), ye.stopPropagation(), be());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: it ? { ...x, fontSize: "max(16px, 1rem)" } : x
            }
          ) }),
          /* @__PURE__ */ l(
            Ve.Item,
            {
              "aria-label": ae ? `Create ${qe}` : `Confirm rename ${me}`,
              title: ae ? `Create ${qe}` : `Confirm rename ${me}`,
              className: `shrink-0 ${d.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${d.editConfirm}`,
              onSelect: (ye) => {
                ye.preventDefault(), pe();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ l(dr, { className: d.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ l(
            Ve.Item,
            {
              "aria-label": ae ? `Cancel new ${qe}` : `Cancel rename ${me}`,
              title: ae ? `Cancel new ${qe}` : `Cancel rename ${me}`,
              className: `shrink-0 ${d.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${d.editCancel}`,
              onSelect: (ye) => {
                ye.preventDefault(), be();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ l(jn, { className: d.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ Y(st, { children: [
          /* @__PURE__ */ l(
            Os,
            {
              item: P,
              isActive: ie,
              itemSize: x,
              itemRender: H,
              closeOnSelect: m,
              onSelect: i,
              d
            }
          ),
          !Me && /* @__PURE__ */ Y(st, { children: [
            /* @__PURE__ */ l(
              Ve.Item,
              {
                "aria-label": `Rename ${me}`,
                title: `Rename ${me}`,
                className: `shrink-0 ${d.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ie ? d.btnActive : d.btnBase}`,
                onSelect: (ye) => {
                  ye.preventDefault(), Ne(P.id, P.name);
                },
                onTouchStart: () => {
                },
                disabled: p,
                children: /* @__PURE__ */ l(wo, { className: d.btnIcon, "aria-hidden": !0 })
              }
            ),
            c && /* @__PURE__ */ l(
              Ve.Item,
              {
                "aria-label": `Duplicate ${me}`,
                title: `Duplicate ${me}`,
                className: `shrink-0 ${d.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${ie ? d.btnActive : d.btnBase}`,
                onSelect: (ye) => {
                  ye.preventDefault();
                  const lt = c(P.id);
                  lt && Ne(lt, `${P.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: p,
                children: /* @__PURE__ */ l(ko, { className: d.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ l(
              Ve.Item,
              {
                "aria-label": `Delete ${me}`,
                title: `Delete ${me}`,
                className: `shrink-0 ${d.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= ce ? d.btnDisabled : ie ? d.btnDangerActive : d.btnDanger}`,
                onSelect: (ye) => {
                  ye.preventDefault(), u(P.id);
                },
                onTouchStart: () => {
                },
                disabled: p || n.length <= ce,
                children: /* @__PURE__ */ l(di, { className: d.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        F && V && /* @__PURE__ */ l(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: V
          }
        )
      ] }, P.id);
    }) }),
    /* @__PURE__ */ Y("div", { className: `shrink-0 ${E ? "opacity-40 pointer-events-none" : ""}`, children: [
      g && /* @__PURE__ */ Y(st, { children: [
        /* @__PURE__ */ l(Ve.Separator, { className: d.separator }),
        /* @__PURE__ */ Y(
          Ve.Item,
          {
            className: `w-full text-left ${d.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`,
            onSelect: (P) => {
              P.preventDefault(), g();
            },
            onTouchStart: () => {
            },
            disabled: p,
            children: [
              /* @__PURE__ */ l(xo, { className: `${d.btnIcon} ${d.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (f || v || h || a) && /* @__PURE__ */ l(Ve.Separator, { className: d.separator }),
      f && /* @__PURE__ */ Y(
        Ve.Item,
        {
          className: `w-full text-left ${d.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`,
          onSelect: (P) => {
            P.preventDefault();
            const ie = f();
            ie && Ne(ie, "");
          },
          onTouchStart: () => {
          },
          disabled: p,
          children: [
            /* @__PURE__ */ l(fr, { className: `${d.btnIcon} ${d.icon}` }),
            "New ",
            qe
          ]
        }
      ),
      v && /* @__PURE__ */ Y(
        Ve.Item,
        {
          className: `w-full text-left ${d.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`,
          onSelect: (P) => {
            P.preventDefault(), v();
          },
          onTouchStart: () => {
          },
          disabled: p,
          children: [
            /* @__PURE__ */ Y("svg", { className: `${d.btnIcon} ${d.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ l("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ l("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ l("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      h && /* @__PURE__ */ Y(
        Ve.Item,
        {
          className: `w-full text-left ${d.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`,
          onSelect: (P) => {
            P.preventDefault(), h();
          },
          onTouchStart: () => {
          },
          disabled: p,
          children: [
            /* @__PURE__ */ Y("svg", { className: `${d.btnIcon} ${d.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ l("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ l("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ l("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      a && /* @__PURE__ */ Y(
        Ve.Item,
        {
          className: `w-full text-left ${d.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${d.itemDefault} ui-row`,
          onSelect: (P) => {
            P.preventDefault(), a();
          },
          onTouchStart: () => {
          },
          disabled: p,
          children: [
            /* @__PURE__ */ l(di, { className: `${d.btnIcon} ${d.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Fs({
  onClick: e,
  icon: t,
  disabled: n = !1,
  variant: r = "default",
  className: i = "",
  children: o,
  keepOpen: c = !1,
  selected: u = !1,
  rightAction: f,
  trailing: v,
  group: h,
  itemId: g
}) {
  var G;
  Qi();
  const a = Yr(), m = Gr(), p = Ji(), b = T(!1), y = T(null), S = ms(), $ = !!S && g !== void 0, z = S && g !== void 0 ? S.isSelected(g) : u, M = n || (S && g !== void 0 ? !S.canToggle(g) : !1), ce = () => {
    M || (S && g !== void 0 ? S.toggle(g) : e());
  }, H = vr(ce, M), { myIndex: ee, highlighted: te, pointerMove: d, api: x } = zs({
    label: () => Zi(o),
    activate: ce,
    disabled: M,
    group: h,
    itemId: g
  }), { query: E } = Rs(), N = E.trim() !== "" && ee < 0, A = As(), B = h == null ? void 0 : h.trim(), V = !!B && ee >= 0 && (ee === 0 || ((G = x == null ? void 0 : x.items[ee - 1]) == null ? void 0 : G.group) !== B), q = B && S ? ((x == null ? void 0 : x.items) ?? []).filter((X) => X.group === B && X.itemId).map((X) => X.itemId).filter((X) => !S.isDisabled(X)) : [], W = S && q.length > 0 ? S.groupState(q) : "none", Q = r === "danger" ? a.itemDanger : a.itemDefault;
  return /* @__PURE__ */ Y(st, { children: [
    V && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ l("div", { "data-sticky-header": !0, children: /* @__PURE__ */ l(
      "div",
      {
        "data-menu-group": B,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${S && q.length > 0 ? "" : "pointer-events-none"}`,
        style: p,
        children: S && q.length > 0 ? /* @__PURE__ */ Y("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${B}`,
              onMouseDown: (X) => X.preventDefault(),
              onClick: () => S.toggleGroup(q),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ l(
                lr,
                {
                  checked: W === "all",
                  indeterminate: W === "some",
                  indicator: S.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: B })
        ] }) : B
      }
    ) }),
    /* @__PURE__ */ Y(
      Ve.Item,
      {
        ref: y,
        id: A && ee >= 0 ? `${A}-opt-${ee}` : void 0,
        "data-ei": ee >= 0 ? ee : void 0,
        ...$ ? { role: "menuitemcheckbox", "aria-checked": z } : {},
        style: { ...m, display: N ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${Q} ${$ ? "" : u ? "ui-item-selected" : ""} ${te ? "ui-item-highlighted" : ""} ${M ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (X) => {
          if (b.current) {
            b.current = !1;
            return;
          }
          if (H.takeGhost()) {
            X.preventDefault();
            return;
          }
          if (H.suppressSelect()) {
            (c || $) && X.preventDefault();
            return;
          }
          if ($) {
            X.preventDefault(), S && g !== void 0 && S.toggle(g);
            return;
          }
          c && X.preventDefault(), e();
        },
        onClick: H.onClick,
        onPointerDown: H.onPointerDown,
        onPointerUp: H.onPointerUp,
        onPointerCancel: H.onPointerCancel,
        onPointerMove: d,
        onTouchStart: () => {
        },
        disabled: M,
        children: [
          $ && /* @__PURE__ */ l(lr, { checked: z, disabled: M, indicator: S.indicator }),
          t && /* @__PURE__ */ l("span", { className: `${a.icon} shrink-0`, children: t }),
          /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: o }),
          v && /* @__PURE__ */ l("span", { className: "shrink-0 ml-1 flex items-center", children: v }),
          f && /* @__PURE__ */ l(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${a.rightAction}`,
              title: f.title,
              onPointerDown: (X) => {
                X.stopPropagation(), X.preventDefault(), b.current = !0, f.onClick();
              },
              onPointerUp: (X) => X.stopPropagation(),
              onClick: (X) => {
                X.stopPropagation(), X.preventDefault();
              },
              children: f.icon
            }
          )
        ]
      }
    )
  ] });
}
function _s({ id: e, label: t, icon: n, width: r, side: i = "right", children: o, contentClassName: c, touchPresentation: u }) {
  const { chain: f, setChain: v, morph: h, keyboardOpened: g, setKeyboardOpened: a } = Zt(Ur), m = f.includes(e), p = u ?? "replace", b = it && p === "accordion", y = it && p === "replace", S = f[f.length - 1] === e;
  Qi();
  const $ = Ps(), z = pr(), M = mr();
  yr((z == null ? void 0 : z.ownerDocument) ?? M);
  const ce = T(null), H = T(null), ee = T(null), te = T(null), d = T(0), x = T(0), E = T(null), N = T(null), [A, B] = le(m), [V, q] = le(!1), W = !m && A;
  he(() => {
    m && B(!0);
  }, [m]), he(() => () => {
    N.current != null && window.clearTimeout(N.current), N.current = null;
  }, []);
  const Q = () => v((I) => {
    const _ = I.indexOf(e);
    return _ >= 0 ? I.slice(0, _) : I;
  }), G = (I, _) => {
    var ut;
    const se = (ut = ce.current) == null ? void 0 : ut.ownerDocument;
    if (!se) return;
    let J = 0;
    const U = () => {
      se.removeEventListener("click", ve, !0), se.removeEventListener("pointerdown", ct, !0), J && window.clearTimeout(J);
    }, ve = (He) => {
      if (Math.hypot(He.clientX - I, He.clientY - _) > 14) {
        U();
        return;
      }
      const at = He.target;
      if (at != null && at.closest('[role="menuitem"]')) {
        U();
        return;
      }
      He.preventDefault(), He.stopImmediatePropagation(), U();
    }, ct = () => U();
    se.addEventListener("click", ve, !0), se.addEventListener("pointerdown", ct, !0), J = window.setTimeout(U, 600);
  }, X = () => {
    if (y && En(h)) {
      const I = H.current, _ = te.current;
      if (I && _ && I.isConnected && _.isConnected) {
        const se = I.getBoundingClientRect();
        delete _.dataset.submenuOpen, delete _.dataset.submenuInert, I.style.visibility = "hidden", hi(x, _, se);
      }
    }
    Q();
  }, ue = Qr(), D = Xr(), Pe = T(D);
  Pe.current = D;
  const Ne = T(null);
  he(() => {
    var _;
    const I = {
      label: t,
      activate: () => {
        a(e), v((se) => se.includes(e) ? se : [...se, e]);
      },
      submenu: !0
    };
    return Ne.current = I, (_ = Pe.current) == null ? void 0 : _.register(I);
  }, []);
  const pe = D && Ne.current ? D.items.indexOf(Ne.current) : -1, be = pe >= 0 && pe === D.highlightedIndex, qe = ne(() => {
    const I = ce.current;
    if (!I) return null;
    const _ = I.getBoundingClientRect();
    return { left: _.left, top: _.top, width: _.width, height: _.height };
  }, []), et = Gn({
    visible: m,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: h && !y,
    anchor: qe,
    onClosed: () => B(!1)
  }), Qe = T(() => {
  }), P = T(() => {
  }), ie = T(() => {
  });
  Jr(m && S, ue, Qe, {
    onCloseSub: () => {
      X(), D && pe >= 0 && D.setHighlighted(pe, "keyboard");
    }
  });
  const F = T(g);
  F.current = g, he(() => {
    m && (F.current === e ? (ue.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var I;
      return (I = H.current) == null ? void 0 : I.focus();
    }), a(null)) : ue.setHighlighted(-1, "keyboard"));
  }, [m]), ei(m, P), Zr(m, ue, Qe, H, !S, ie), he(() => {
    if (!b || !m) return;
    const I = ce.current, _ = (I == null ? void 0 : I.closest("[data-submenu-panel]")) ?? (I == null ? void 0 : I.closest('[role="menu"]'));
    if (_)
      return _.dataset.submenuOpen = "accordion", () => {
        delete _.dataset.submenuOpen;
      };
  }, [b, m]);
  const [ae, me] = le(null);
  Xe(() => {
    const I = H.current;
    if (!I) return;
    const _ = () => {
      const U = ee.current;
      if (!U) {
        I.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ve = getComputedStyle(U), ct = (parseFloat(ve.top) || 0) + U.getBoundingClientRect().height + (parseFloat(ve.marginBottom) || 0);
      I.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, ct)}px`);
    };
    _();
    const se = ee.current;
    if (!se) return () => {
      I.style.removeProperty("--ui-submenu-sticky-top");
    };
    const J = new ResizeObserver(_);
    return J.observe(se), () => {
      J.disconnect(), I.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [m, ae, V]), he(() => {
    if (!m || !V) return;
    const I = H.current;
    if (I)
      return Br(I);
  }, [m, V, ae]), Xe(() => {
    if (!m || !it || b) {
      me(null);
      return;
    }
    const I = ce.current, _ = I == null ? void 0 : I.closest('[role="menu"]');
    if (!I || !_) return;
    te.current = _;
    const se = I.getBoundingClientRect(), J = _.getBoundingClientRect(), U = parseInt(getComputedStyle(_).zIndex, 10) || 0;
    me({
      presentation: "replace",
      sideOffset: J.left - se.right,
      alignOffset: J.top - se.top,
      width: J.width,
      childZ: U + 2
    }), _.dataset.submenuOpen = "replace", H.current && En(h) && (H.current.style.visibility = "hidden");
    const ve = window.setTimeout(() => {
      _.isConnected && (_.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ve), delete _.dataset.submenuOpen, delete _.dataset.submenuInert, te.current === _ && (te.current = null);
    };
  }, [m, p]), Xe(() => {
    if (!m || !y || !ae || !V || !En(h)) return;
    const I = H.current, _ = te.current;
    if (!I || !_) return;
    I.style.visibility = "hidden";
    let se = 0, J = 0;
    return se = requestAnimationFrame(() => {
      J = requestAnimationFrame(() => {
        if (!I.isConnected || !_.isConnected) return;
        const U = _.getBoundingClientRect();
        !U.width || !U.height || (I.style.visibility = "visible", hi(d, I, U));
      });
    }), () => {
      cancelAnimationFrame(se), cancelAnimationFrame(J);
    };
  }, [m, y, ae, V]), Jt.useLayoutEffect(() => {
    var _;
    if (!m || ue.highlightedIndex < 0 || ue.pointerDriven) return;
    const I = (_ = H.current) == null ? void 0 : _.querySelector(`[data-ei="${ue.highlightedIndex}"]`);
    un(I, "nearest", H.current);
  }, [m, ue.highlightedIndex, ue.pointerDriven]);
  const Me = T(null), ye = ne((I) => {
    var _;
    if (I) {
      I.addEventListener("keydown", Qe.current, { capture: !0 }), I.addEventListener("wheel", P.current, { passive: !1 });
      const se = I.ownerDocument;
      Me.current = se, se.addEventListener("keydown", ie.current, { capture: !0 });
    } else
      (_ = Me.current) == null || _.removeEventListener("keydown", ie.current, { capture: !0 }), Me.current = null;
    H.current = I, q(!!I), et(I);
  }, [et]), lt = mt(), Ke = { padding: `${ge(8, 12, lt)}px ${ge(12, 16, lt)}px`, fontSize: ge(12, 14, lt) }, re = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${be ? " ui-item-highlighted" : ""}${W ? " ui-sub-closing" : ""}`, ze = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${c || ""}`;
  return /* @__PURE__ */ Y(Ve.Sub, { open: m || A, onOpenChange: (I) => v((_) => {
    if (!I) {
      const se = _.indexOf(e);
      return se >= 0 ? _.slice(0, se) : _;
    }
    return _.includes(e) ? _ : [..._, e];
  }), children: [
    /* @__PURE__ */ Y(
      Ve.SubTrigger,
      {
        ref: ce,
        "data-ei": pe >= 0 ? pe : void 0,
        "data-submenu-header": it ? "true" : void 0,
        style: Ke,
        className: re,
        onTouchStart: () => {
        },
        onPointerMove: (I) => {
          const _ = br(I.nativeEvent);
          D && pe >= 0 && _ && D.setHighlighted(pe, "pointer"), _ && I.defaultPrevented && I.pointerType !== "touch" && !m && !b && N.current == null && (N.current = window.setTimeout(() => {
            N.current = null, a(null), v((se) => se.includes(e) ? se : [...se, e]);
          }, 100));
        },
        onPointerLeave: () => {
          N.current != null && (window.clearTimeout(N.current), N.current = null);
        },
        onPointerDown: (I) => {
          I.pointerType === "pen" ? (I.preventDefault(), v((_) => m ? _.slice(0, _.indexOf(e)) : [..._, e])) : y && I.pointerType === "touch" && (E.current = { x: I.clientX, y: I.clientY });
        },
        onPointerUp: (I) => {
          if (!y || I.pointerType !== "touch") return;
          const _ = E.current;
          E.current = null, !(!_ || m) && (Math.hypot(I.clientX - _.x, I.clientY - _.y) > 8 || (a(null), G(I.clientX, I.clientY), v((se) => se.includes(e) ? se : [...se, e])));
        },
        onPointerCancel: () => {
          E.current = null;
        },
        onClick: (I) => {
          if (Ki(I.currentTarget, I)) {
            I.preventDefault();
            return;
          }
          !b || !m || (I.preventDefault(), I.stopPropagation(), X());
        },
        children: [
          i === "left" && /* @__PURE__ */ l(Pr, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ Y("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ l("span", { className: "ui-icon shrink-0", children: n }),
            t
          ] }),
          i === "right" && /* @__PURE__ */ l(Pr, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    b && m && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ l("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !b && /* @__PURE__ */ l(Ve.Portal, { container: z ?? void 0, children: /* @__PURE__ */ l(
      Ve.SubContent,
      {
        ref: ye,
        ...$,
        onPointerMoveCapture: qr,
        "data-submenu-content": !0,
        "data-submenu-presentation": ae == null ? void 0 : ae.presentation,
        className: ze,
        align: ae ? "start" : void 0,
        sideOffset: ae ? ae.sideOffset : 8,
        alignOffset: ae ? ae.alignOffset : -4,
        collisionPadding: 8,
        style: ae ? { width: ae.width, zIndex: ae.childZ } : void 0,
        onPointerLeave: ue.pointerLeave,
        onFocusOutside: (I) => {
          const _ = I.target, se = H.current;
          if (!_ || !se) return;
          const J = _.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!J) return;
          if (se.contains(_) || se.contains(J)) {
            I.preventDefault();
            return;
          }
          const U = J.getAttribute("aria-labelledby"), ve = U ? _.ownerDocument.getElementById(U) : null;
          ve && se.contains(ve) && I.preventDefault();
        },
        children: /* @__PURE__ */ Y(wr.Provider, { value: ue, children: [
          ae && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ l(
            "div",
            {
              ref: ee,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ l(
                Fs,
                {
                  keepOpen: !0,
                  onClick: X,
                  icon: /* @__PURE__ */ l(So, { className: "h-3.5 w-3.5 shrink-0" }),
                  children: t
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
const kn = 8, Uc = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: o, label: c = "Context menu", theme: u, morph: f = !0 }) => {
  const v = gn(), h = u ? { theme: u, attrs: { "data-theme": u } } : v ? _i(void 0, v) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: g } = h, a = mt(), m = ge(12, 14, a), p = T(null), b = Pi(), [y, S] = le(!1), [$, z] = le([]), [M, ce] = le(null), H = Qr();
  yr((b == null ? void 0 : b.document) ?? null, e ? { x: t, y: n } : null), he(() => {
    if (e)
      return H.setHighlighted(-1, "keyboard"), Li(r);
  }, [e, r]);
  const ee = T({ left: t, top: n });
  e && (ee.current = { left: t, top: n });
  const te = ne(() => ({ left: ee.current.left, top: ee.current.top, width: 0, height: 0 }), []), d = Gn({
    visible: !0,
    morph: f,
    anchor: te,
    cloneOnUnmount: !0
  }), x = T(() => {
  }), E = T(() => {
  }), N = T(() => {
  });
  Jr(e, H, x), Xe(() => {
    if (!e || H.highlightedIndex < 0 || H.pointerDriven) return;
    const W = p.current;
    un(
      W == null ? void 0 : W.querySelector(`[data-ei="${H.highlightedIndex}"]`),
      "nearest",
      W
    );
  }, [e, H.highlightedIndex, H.pointerDriven]), ei(e, E), Zr(e, H, x, p, $.length > 0, N);
  const A = T(null), B = ne((W) => {
    var Q;
    if (W) {
      W.addEventListener("keydown", x.current, { capture: !0 }), W.addEventListener("wheel", E.current, { passive: !1 });
      const G = W.ownerDocument;
      A.current = G, G.addEventListener("keydown", N.current, { capture: !0 });
    } else
      (Q = A.current) == null || Q.removeEventListener("keydown", N.current, { capture: !0 }), A.current = null;
    p.current = W, S(!!W), d(W);
  }, [d]), [V, q] = le(null);
  return Xe(() => {
    var P;
    if (!e || !y || !p.current) return;
    const W = p.current, Q = W.offsetWidth, G = W.offsetHeight, X = b ?? null, D = (X ? Dn(X) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Pe = (P = o == null ? void 0 : o.current) == null ? void 0 : P.getBoundingClientRect(), Ne = Pe ? Math.min(Pe.right, D.x + D.width) : D.x + D.width, pe = Pe ? Math.min(Pe.bottom, D.y + D.height) : D.y + D.height, be = Pe ? Math.max(Pe.left, D.x) : D.x, qe = Pe ? Math.max(Pe.top, D.y) : D.y;
    let et = Math.max(qe + kn, ee.current.top), Qe = Math.max(be + kn, ee.current.left);
    Qe + Q > Ne && (Qe = Math.max(be + kn, Ne - Q - kn)), et + G > pe && (et = Math.max(qe + kn, pe - G - kn)), q({ left: Qe, top: et });
  }, [e, y, t, n, o]), e ? /* @__PURE__ */ Y(Ve.Root, { open: e, onOpenChange: (W) => {
    W || r();
  }, modal: !1, children: [
    /* @__PURE__ */ l(Ve.Trigger, { asChild: !0, children: /* @__PURE__ */ l("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ l(Ve.Portal, { children: /* @__PURE__ */ l(jr.Provider, { value: g, children: /* @__PURE__ */ l(Wr.Provider, { value: h.attrs, children: /* @__PURE__ */ l(Ur.Provider, { value: { chain: $, setChain: z, morph: f, keyboardOpened: M, setKeyboardOpened: ce }, children: /* @__PURE__ */ l(wr.Provider, { value: H, children: /* @__PURE__ */ l(
      Ve.Content,
      {
        ref: B,
        onPointerMoveCapture: qr,
        ...h.attrs,
        "aria-label": c,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: m,
          left: (V == null ? void 0 : V.left) ?? ee.current.left,
          top: (V == null ? void 0 : V.top) ?? ee.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: H.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Xc = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: c }) => {
  const u = mt(), f = { padding: `${ge(8, 12, u)}px ${ge(12, 16, u)}px`, fontSize: ge(12, 14, u) }, v = Xr(), h = T(v);
  h.current = v;
  const g = T(null), a = zi();
  he(() => {
    var y;
    const b = { label: Zi(c), activate: () => {
      r || e();
    } };
    return g.current = b, (y = h.current) == null ? void 0 : y.register(b);
  }, []);
  const m = v && g.current ? v.items.indexOf(g.current) : -1, p = !r && m >= 0 && m === v.highlightedIndex;
  return /* @__PURE__ */ Y(
    Ve.Item,
    {
      "data-ei": m >= 0 ? m : void 0,
      onClick: (b) => {
        if (!r) {
          if (a.takeGhost()) {
            b.preventDefault();
            return;
          }
          e();
        }
      },
      onPointerMove: (b) => {
        !r && v && m >= 0 && br(b.nativeEvent) && v.setHighlighted(m, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: f,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${p ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: c }),
        o && /* @__PURE__ */ l("span", { className: "shrink-0 ml-1 flex items-center", children: o })
      ]
    }
  );
}, Qc = () => /* @__PURE__ */ l(Ve.Separator, { className: "ui-sep my-1" }), Jc = (e) => /* @__PURE__ */ l(_s, { ...e, width: e.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), Bs = ["validation", "override", "link", "note"], Vs = ["error", "warning", "info"], qs = 26, js = 8, Ws = {
  validation: "error",
  override: "warning",
  link: "info",
  note: "info"
}, yi = { error: 3, warning: 2, info: 1 }, bi = { validation: 4, override: 3, link: 2, note: 1 };
function Gs(e) {
  return e.severity && Vs.includes(e.severity) ? e.severity : Ws[e.kind] ?? "info";
}
function no(e) {
  if (e == null || !Number.isFinite(e)) return 1;
  const t = Math.floor(e);
  return t <= 0 ? 0 : t;
}
function Ys(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  for (const m of e ?? []) {
    if (!m) continue;
    const p = String(m.label ?? "").trim(), b = no(m.count);
    if (!p || b <= 0) continue;
    const y = Bs.includes(m.kind) ? m.kind : "note", S = Gs({ kind: y, severity: m.severity }), $ = m.detail == null ? void 0 : String(m.detail).trim() || void 0, z = `${y}\0${S}\0${p}\0${$ ?? ""}`, M = n.get(z);
    if (M !== void 0) {
      t[M] = { ...t[M], count: t[M].count + b };
      continue;
    }
    n.set(z, t.length), t.push({ kind: y, severity: S, label: p, count: b, ...$ ? { detail: $ } : {} });
  }
  t.sort((m, p) => yi[p.severity] - yi[m.severity] || bi[p.kind] - bi[m.kind] || m.label.localeCompare(p.label));
  let r = 0, i = 0, o = 0, c = 0;
  for (const m of t)
    c += m.count, m.severity === "error" ? r += m.count : m.severity === "warning" ? i += m.count : o += m.count;
  const u = t[0] ?? null, f = [];
  r > 0 && f.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && f.push(`${i} ${i === 1 ? "warning" : "warnings"}`), o > 0 && f.push(`${o} ${o === 1 ? "note" : "notes"}`);
  const v = t.map((m) => {
    const p = m.count > 1 ? ` (×${m.count})` : "", b = m.detail ? ` — ${m.detail}` : "";
    return `${m.label}${p}${b}`;
  }).join("; "), h = f.length > 0 ? `${f.join(", ")}${v ? ` · ${v}` : ""}` : "", g = u ? `${u.label}${u.count > 1 ? ` ×${u.count}` : ""}` : "", a = t.length > 1 ? ` +${t.length - 1} more` : "";
  return {
    items: t,
    primary: u,
    errorCount: r,
    warningCount: i,
    infoCount: o,
    totalCount: c,
    hasErrors: r > 0,
    text: h,
    shortText: `${g}${a}`.trim()
  };
}
function Us(e) {
  const t = no(e);
  return t > 9 ? "9+" : String(t);
}
function Xs(e, t = "light") {
  return e === "error" ? t === "dark" ? "#fca5a5" : "#b91c1c" : e === "warning" ? t === "dark" ? "#fbbf24" : "#b45309" : t === "dark" ? "#93c5fd" : "#1d4ed8";
}
function Qs(e, t = qs) {
  const n = Math.max(0, e.width), r = Math.max(0, e.height), i = Math.min(n, Math.max(0, t)), o = Math.min(js, Math.max(0, r * 0.35)), c = Math.max(0, r - o), u = Math.max(8, Math.min(12, c - 4)), v = i >= u + 11 ? n - i + 2 : n - i + Math.max(0, (i - u) / 2), h = Math.max(0, (c - u) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: v,
    markerY: h,
    markerSize: u,
    bottomGuard: o
  };
}
function wi(e, t, n, r, i, o) {
  const c = Math.min(o, r / 2, i / 2);
  e.beginPath(), e.moveTo(t + c, n), e.lineTo(t + r - c, n), e.quadraticCurveTo(t + r, n, t + r, n + c), e.lineTo(t + r, n + i - c), e.quadraticCurveTo(t + r, n + i, t + r - c, n + i), e.lineTo(t + c, n + i), e.quadraticCurveTo(t, n + i, t, n + i - c), e.lineTo(t, n + c), e.quadraticCurveTo(t, n, t + c, n), e.closePath();
}
function Zc(e, t, n, r = "light") {
  const i = n.primary;
  if (!i) return;
  const { rect: o, theme: c } = t, u = Qs(o);
  if (u.laneWidth < 12) return;
  const f = Xs(i.severity, r), v = o.x + u.laneX, h = o.x + u.markerX, g = o.y + u.markerY, a = u.markerSize, m = !!t.highlighted || (t.hoverAmount ?? 0) > 0.05;
  e.save(), e.globalAlpha = 1, m && (e.fillStyle = f, e.globalAlpha = 0.13, wi(e, v + 1, o.y + 2, u.laneWidth - 2, o.height - u.bottomGuard - 4, 4), e.fill(), e.globalAlpha = 1), e.strokeStyle = f, e.fillStyle = f, e.lineWidth = 1.25, e.lineCap = "round", e.lineJoin = "round";
  const p = h + a / 2, b = g + a / 2, y = a * 0.42;
  if (i.kind === "validation" ? (i.severity === "error" ? (e.beginPath(), e.arc(p, b, y, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), e.moveTo(p, b - y), e.lineTo(p + y, b + y * 0.86), e.lineTo(p - y, b + y * 0.86), e.closePath(), e.stroke()), e.beginPath(), e.moveTo(p, b - y * 0.46), e.lineTo(p, b + y * 0.12), e.stroke(), e.beginPath(), e.arc(p, b + y * 0.52, 0.75, 0, Math.PI * 2), e.fill()) : i.kind === "override" ? (e.beginPath(), e.moveTo(p, b - y), e.lineTo(p + y, b), e.lineTo(p, b + y), e.lineTo(p - y, b), e.closePath(), e.stroke(), e.beginPath(), e.arc(p, b, 1.25, 0, Math.PI * 2), e.fill()) : i.kind === "link" ? (e.beginPath(), e.arc(p - y * 0.38, b, y * 0.56, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(p + y * 0.38, b, y * 0.56, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), wi(e, p - y, b - y * 0.86, y * 2, y * 1.72, 2), e.stroke(), e.beginPath(), e.moveTo(p - y * 0.48, b - y * 0.34), e.lineTo(p + y * 0.48, b - y * 0.34), e.moveTo(p - y * 0.48, b + y * 0.16), e.lineTo(p + y * 0.22, b + y * 0.16), e.stroke()), i.count > 1) {
    const S = Us(i.count);
    e.font = `600 9px ${c.fontFamily}`, e.textAlign = "left", e.textBaseline = "middle", e.fillText(S, h + u.markerSize + 1, b + 0.5);
  }
  e.restore();
}
const Js = {
  light: "rgba(24, 24, 27, 0.03)",
  dark: "rgba(0, 0, 0, 0.22)"
};
function ea(e, t) {
  return e !== void 0 ? e ?? null : t ?? null;
}
function ta(e) {
  return !(!e.focusMode || e.focusRow == null || e.row === e.focusRow || e.highlighted || e.priority);
}
function na(e = "light") {
  return Js[e];
}
const Zs = {
  validation: "Validation",
  override: "Override",
  link: "Link",
  note: "Note"
};
function ec(e) {
  return e === "error" ? "text-[color:var(--ui-danger-text)]" : e === "warning" ? "text-[color:var(--ui-warning-text,var(--ui-text-strong))]" : "text-[color:var(--ui-text-muted)]";
}
function tc({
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
    t === "error" ? /* @__PURE__ */ l("circle", { cx: "12", cy: "12", r: "8.5" }) : /* @__PURE__ */ l("path", { d: "M12 4 20.5 19H3.5Z" }),
    /* @__PURE__ */ l("path", { d: "M12 8.2v4.4" }),
    /* @__PURE__ */ l("path", { d: "M12 15.7h.01" })
  ] }) : e === "override" ? /* @__PURE__ */ Y("svg", { ...r, children: [
    /* @__PURE__ */ l("path", { d: "M12 3.5 20.5 12 12 20.5 3.5 12Z" }),
    /* @__PURE__ */ l("path", { d: "M12 12h.01" })
  ] }) : e === "link" ? /* @__PURE__ */ Y("svg", { ...r, children: [
    /* @__PURE__ */ l("circle", { cx: "9", cy: "12", r: "4.2" }),
    /* @__PURE__ */ l("circle", { cx: "15", cy: "12", r: "4.2" })
  ] }) : /* @__PURE__ */ Y("svg", { ...r, children: [
    /* @__PURE__ */ l("rect", { x: "4", y: "5", width: "16", height: "12", rx: "2" }),
    /* @__PURE__ */ l("path", { d: "M7.5 9h9M7.5 12.5h6" })
  ] });
}
function ra({
  annotations: e,
  summary: t,
  compact: n = !1,
  className: r = "",
  testId: i
}) {
  const o = Be(() => t ?? Ys(e), [t, e]);
  return o.items.length === 0 ? null : /* @__PURE__ */ l(
    "ul",
    {
      "data-glide-annotation-summary": "",
      "data-testid": i,
      "aria-label": o.text,
      className: `flex min-w-0 flex-col ${n ? "gap-1" : "gap-1.5"} ${r}`,
      children: o.items.map((c, u) => /* @__PURE__ */ Y(
        "li",
        {
          "data-annotation-kind": c.kind,
          "data-annotation-severity": c.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ l("span", { className: `mt-[1px] shrink-0 ${ec(c.severity)}`, children: /* @__PURE__ */ l(tc, { kind: c.kind, severity: c.severity, size: n ? 13 : 14 }) }),
            /* @__PURE__ */ Y("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ Y("span", { className: `flex flex-wrap items-baseline gap-x-1.5 gap-y-0 ${n ? "text-[11px]" : "text-xs"}`, children: [
                /* @__PURE__ */ l("span", { className: "shrink-0 text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: Zs[c.kind] ?? c.kind }),
                /* @__PURE__ */ l("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: c.label }),
                c.count > 1 && /* @__PURE__ */ Y(
                  "span",
                  {
                    "data-annotation-count": c.count,
                    className: "shrink-0 rounded bg-[var(--ui-card-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-muted)]",
                    children: [
                      "×",
                      c.count
                    ]
                  }
                )
              ] }),
              c.detail && /* @__PURE__ */ l("span", { className: "mt-0.5 block break-words text-[11px] leading-4 text-[color:var(--ui-text-muted)]", children: c.detail })
            ] })
          ]
        },
        `${c.kind}:${c.severity}:${c.label}:${u}`
      ))
    }
  );
}
function ia({
  open: e,
  anchorRect: t,
  anchorRef: n,
  label: r,
  interactive: i = !1,
  onClose: o,
  children: c,
  dataAttr: u = "data-glide-peek",
  panelRef: f,
  role: v,
  testId: h,
  mode: g
}) {
  const [a, m] = le(null), p = T(null), b = f ?? p, y = T(null), S = mr(), z = pr() ?? (S == null ? void 0 : S.body) ?? null, M = gn(), ce = t ? `${t.left},${t.top},${t.width},${t.height}` : "", H = Be(
    () => ({ current: t }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ce]
  );
  H.current = t, he(() => {
    e || m(null);
  }, [e]), _r({
    anchorRef: n,
    panelRef: b,
    open: e,
    anchorRectRef: H,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: m
  });
  const ee = Gn({
    visible: e,
    anchor: () => t,
    ref: b,
    cloneOnUnmount: !1
  });
  if (he(() => {
    if (!e || !i) return;
    const x = requestAnimationFrame(() => {
      var E;
      return (E = y.current) == null ? void 0 : E.focus();
    });
    return () => cancelAnimationFrame(x);
  }, [e, i]), !e || !t || !z) return null;
  const te = v ?? (i ? "region" : "tooltip"), d = Math.min(360, Math.max(180, t.width));
  return Di(
    /* @__PURE__ */ Y(
      "div",
      {
        ref: ee,
        "data-mode": g ?? (M == null ? void 0 : M.mode),
        "data-accent": M == null ? void 0 : M.accent,
        "data-surface": M == null ? void 0 : M.surface,
        "data-context": M == null ? void 0 : M.context,
        "data-testid": h,
        [u]: "",
        role: te,
        "aria-label": r,
        style: {
          position: "fixed",
          top: (a == null ? void 0 : a.top) ?? 0,
          left: Math.max(8, (a == null ? void 0 : a.left) ?? 8),
          width: "max-content",
          minWidth: Math.min(d, 320),
          maxWidth: "min(360px, calc(100vw - 16px))",
          maxHeight: (a == null ? void 0 : a.maxH) ?? 320,
          zIndex: 10001,
          pointerEvents: i ? "auto" : "none",
          visibility: a != null && a.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore flex flex-col overflow-hidden rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] text-[color:var(--ui-text)] shadow-2xl",
        onPointerDown: (x) => x.stopPropagation(),
        onMouseDown: (x) => {
          i && x.preventDefault(), x.stopPropagation();
        },
        onClick: (x) => x.stopPropagation(),
        children: [
          i && /* @__PURE__ */ Y("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
            /* @__PURE__ */ l("span", { className: "min-w-0 truncate text-[11px] font-semibold text-[color:var(--ui-text-strong)]", children: r }),
            /* @__PURE__ */ l(
              "button",
              {
                ref: y,
                type: "button",
                "aria-label": "Close preview",
                "data-glide-peek-close": "",
                onClick: () => o == null ? void 0 : o(),
                className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
                children: /* @__PURE__ */ l("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ l("path", { d: "M6 6l12 12M18 6 6 18" }) })
              }
            )
          ] }),
          /* @__PURE__ */ l("div", { className: "scrollbar-custom min-h-0 flex-1 overflow-y-auto px-2.5 py-2", children: c })
        ]
      }
    ),
    z
  );
}
function ur(e = "md") {
  const t = it && Ti() > 0;
  return e === "sm" ? `${t ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${t ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const nc = "max(16px, 1rem)";
function oa(e = "md") {
  const t = e === "sm" ? On({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : On({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return it ? { ...t, fontSize: nc } : t;
}
const rc = "a[href], area[href], button, input, select, textarea, [tabindex]";
function ki(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function ro(e) {
  if (!e) return !0;
  const t = e.ownerDocument, n = t.activeElement;
  return !n || n === t.body || n === t.documentElement ? !0 : e.contains(n);
}
function io(e, t) {
  if (t && ki(t)) {
    t.focus();
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(rc))
      if (ki(r)) {
        r.focus();
        return;
      }
  }
}
function ti({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: i,
  rootRef: o,
  shrink: c = !1,
  stretch: u = !1,
  className: f = "",
  style: v,
  ...h
}) {
  const g = T(null), a = T(null), [m, p] = le(null), b = (H) => {
    g.current = H, typeof o == "function" ? o(H) : o && (o.current = H);
  };
  Xe(() => {
    if (e) return;
    const H = g.current;
    if (!H || (a.current = H.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const ee = new ResizeObserver(() => {
      a.current = H.getBoundingClientRect().width;
    });
    return ee.observe(H), () => ee.disconnect();
  }, [e]), Xe(() => {
    if (!e || t !== "auto") {
      p(null);
      return;
    }
    p(a.current);
    const H = requestAnimationFrame(() => p(null));
    return () => cancelAnimationFrame(H);
  }, [e, t]);
  const [y, S] = le(!1), [$, z] = le(null), M = T(!1);
  Xe(() => {
    if (e) {
      M.current = !0, S(!1), z(null);
      return;
    }
    if (!M.current || t !== "auto") return;
    M.current = !1, S(!0);
    let H = 0, ee = 0;
    return (() => {
      var E;
      const d = (E = g.current) == null ? void 0 : E.firstElementChild, x = (d == null ? void 0 : d.getBoundingClientRect().width) ?? 0;
      x > 0 ? (H = requestAnimationFrame(() => z(x)), ee = window.setTimeout(() => {
        S(!1), z(null);
      }, qt + 30)) : S(!1);
    })(), () => {
      cancelAnimationFrame(H), window.clearTimeout(ee);
    };
  }, [e, t]);
  const ce = e ? m ?? n : y ? $ ?? n : t === "auto" ? "auto" : t;
  return /* @__PURE__ */ Y(
    "div",
    {
      ...h,
      ref: b,
      className: `relative ${u ? "flex" : "inline-flex"} ${c ? "shrink-0" : ""} ${f}`,
      style: {
        ...v,
        width: u ? "100%" : ce,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ l(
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
        /* @__PURE__ */ l(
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
function ic(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function oc(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function sc(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function cc(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function ac(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), i = (e.detail || "").toLowerCase(), o = ((t == null ? void 0 : t.label) || "").toLowerCase(), c = e.fields || [], u = [
    r,
    i,
    o,
    e.keywords || "",
    ...c.map((f) => f.value.toLowerCase())
  ].join(`
`);
  if (!n.every((f) => u.includes(f))) return { matched: !1 };
  if (n.every((f) => r.includes(f) || o.includes(f))) return { matched: !0 };
  for (const f of n) {
    const v = c.find((h) => h.value.toLowerCase().includes(f));
    if (v) {
      const h = v.value.trim();
      return { matched: !0, detail: `${v.label}: ${h.length > 48 ? `${h.slice(0, 47)}…` : h}` };
    }
    if (i.includes(f)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function oo(e, t, n) {
  const r = cc(n), i = r.length > 0, o = new Map(t.map((v) => [v.key, v])), c = [];
  for (const v of e) {
    const { matched: h, detail: g } = ac(v, v.group ? o.get(v.group) : void 0, r);
    h && c.push({ item: v, detail: g });
  }
  const u = new Set(c.map((v) => v.item.group).filter(Boolean)), f = i ? t.filter((v) => u.has(v.key) || v.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: c, visibleGroups: f, hasQuery: i };
}
function lc(e) {
  var h;
  const { hits: t, visibleGroups: n, hasQuery: r } = oo(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const o = e.items.filter((g) => g.pinned), c = e.items.filter((g) => !g.pinned), u = t.filter((g) => g.item.pinned), f = t.filter((g) => !g.item.pinned);
  if (!r) {
    for (const g of o) i.push({ kind: "item", hit: { item: g } });
    if (e.browseAll) {
      for (const g of c) i.push({ kind: "item", hit: { item: g } });
      return i;
    }
    if (e.browseGroups !== !1)
      for (const g of n) {
        i.push({ kind: "group", group: g });
        const a = ((h = e.expandedGroups) == null ? void 0 : h.has(g.key)) ?? !1;
        if (e.includeGroupItems)
          for (const m of c)
            m.group === g.key && i.push({ kind: "item", hit: { item: m }, hidden: !a });
        else if (a)
          for (const m of c)
            m.group === g.key && i.push({ kind: "item", hit: { item: m } });
      }
    return i;
  }
  for (const g of u) i.push({ kind: "item", hit: g });
  const v = /* @__PURE__ */ new Set();
  for (const g of n) {
    i.push({ kind: "group", group: g }), v.add(g.key);
    for (const a of f)
      a.item.group === g.key && i.push({ kind: "item", hit: a });
  }
  for (const g of f)
    (!g.item.group || !v.has(g.item.group)) && i.push({ kind: "item", hit: g });
  return i.length === 0 && (i.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((g, a) => {
    i.push({ kind: "action", label: g, actionIndex: a });
  })), i;
}
const uc = Jt.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: o, style: c, buttonRef: u, onActivate: f, onEscape: v, onTab: h }, g) {
  const a = vr(() => {
  }, !1), m = ne((p) => {
    u == null || u(p), typeof g == "function" ? g(p) : g && (g.current = p);
  }, [u, g]);
  return /* @__PURE__ */ l(
    "button",
    {
      ref: m,
      type: "button",
      tabIndex: o,
      "data-search-edit": t,
      "aria-label": n,
      title: n,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Alt+Enter",
      className: "ui-press pointer-events-auto flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
      style: { width: r, height: r, ...c },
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
        p.preventDefault(), p.stopPropagation(), a.onClick(p), !a.takeGhost() && f();
      },
      onKeyDown: (p) => {
        p.key === "Escape" ? (p.preventDefault(), p.stopPropagation(), v()) : p.key === "Tab" && (p.preventDefault(), p.stopPropagation(), h(p.shiftKey));
      },
      children: /* @__PURE__ */ l($o, { size: i, "aria-hidden": "true" })
    }
  );
});
function dc({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: i,
  leadingIcon: o,
  triggerVariant: c = "primary",
  triggerClassName: u,
  placeholder: f = "Search…",
  query: v,
  onQueryChange: h,
  onSelect: g,
  onSelectGroup: a,
  onClose: m,
  closeOnSelect: p = !0,
  openOnFocus: b = !0,
  expandableGroups: y = !1,
  browseExpanded: S = !1,
  groupExpandMode: $ = "multiple",
  browseAll: z = !1,
  selectedId: M,
  autoFocus: ce = !0,
  collapsedWidth: H = 128,
  expandedWidth: ee = 288,
  panelWidth: te,
  panelMinWidth: d,
  keepAllRows: x = !1,
  maxMenuHeight: E = 420,
  theme: N = "light",
  morph: A = !0,
  emptyTitle: B,
  emptyHint: V,
  renderEmpty: q,
  emptyActions: W,
  leadingActions: Q,
  hideLeadingOnEmpty: G = !1,
  footerActions: X,
  fieldActions: ue,
  multiple: D,
  open: Pe,
  onOpenChange: Ne,
  hideTrigger: pe = !1,
  anchorRef: be,
  portalTarget: qe,
  renderTrigger: et,
  renderItem: Qe,
  editRecord: P,
  onEditPendingChange: ie,
  onEditExitTab: F,
  highlightOnOpen: ae = !0,
  ref: me
}) {
  const Me = v !== void 0, ye = Ei(), [lt, Ke] = le(""), re = Me ? v : lt, ze = ne((s) => {
    Me || Ke(s), h == null || h(s);
  }, [Me, h]), I = Pe !== void 0, [_, se] = le(!1), J = I ? Pe : _, U = ne((s) => {
    I || se(s), Ne == null || Ne(s);
  }, [I, Ne]), [ve, ct] = le(n === "inline"), ut = Be(() => t.map((s) => s.key).join("\0"), [t]), He = Be(() => new Set(ut ? ut.split("\0") : []), [ut]), [at, Lt] = le(() => S ? He : /* @__PURE__ */ new Set()), [St, gt] = le(!1), [Se, tn] = le(0), jt = T(0), Rt = T(!1), $t = T(null), vt = T(null), Re = ne((s, w = "keyboard") => {
    const L = w === "pointer";
    jt.current === s && Rt.current === L || (jt.current = s, Rt.current = L, tn(s));
  }, []), Et = ne((s, w) => {
    br(w.nativeEvent) && Re(s, "pointer");
  }, [Re]), Ae = T(null), Dt = T(null), nn = T(null), Ge = T(null), At = T(null), Tt = T(0), C = mr();
  yr(C);
  const O = pr(), oe = Yr(), Ee = Gr(), Ue = Ms(), Je = Ji(), ke = Kr(), Oe = mt(), Ze = it ? Math.max(32, ge(32, 44, Oe)) : 20, dt = it ? Math.max(16, ge(16, 20, Oe)) : 14, kt = 8 + (((ue == null ? void 0 : ue.length) || 0) + (re ? 1 : 0)) * (ke.box + 2), [je, Mt] = le({ top: 0, left: 0, maxH: 288, ready: !1 }), [Yn, kr] = le(0), xr = pe && te == null;
  _r({
    anchorRef: be ?? Ae,
    panelRef: Ge,
    open: J && (!xr || Yn > 0),
    maxHeight: E,
    anchorRectRef: At,
    onPosition: (s) => Mt({ top: s.top, left: s.left, maxH: s.maxH, ready: s.ready })
  }), Xe(() => {
    const s = (be == null ? void 0 : be.current) ?? Ae.current;
    !J || !s || kr(s.getBoundingClientRect().width);
  }, [J, ve, be]);
  const [vn, Cn] = le(!1);
  he(() => {
    J && Cn(!0);
  }, [J]);
  const Un = Gn({
    visible: J,
    morph: A,
    anchor: () => {
      var s;
      return ((s = (be == null ? void 0 : be.current) ?? Ae.current) == null ? void 0 : s.getBoundingClientRect()) ?? null;
    },
    ref: Ge,
    cloneOnUnmount: !0,
    onClosed: () => Cn(!1)
  });
  he(() => {
    var w;
    if (!vn) return;
    const s = (w = Ge.current) == null ? void 0 : w.querySelector("[data-search-scroller]");
    if (s)
      return Br(s);
  }, [vn]);
  const dn = (W || []).map(
    (s) => typeof s.label == "function" ? s.label(re) : s.label
  ), Ce = Be(
    () => lc({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: x ? "" : re,
      browseGroups: b || S || y,
      browseAll: z,
      expandedGroups: at,
      emptyActionLabels: dn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, re, x, b, S, y, z, at, dn.join("\0")]
  ), Ft = Be(
    () => (Q || []).map((s, w) => ({
      kind: "action",
      label: typeof s.label == "function" ? s.label(re) : s.label,
      actionIndex: w,
      source: "leading"
    })),
    [Q, re]
  ), rn = Be(
    () => (X || []).map((s, w) => ({
      kind: "action",
      label: typeof s.label == "function" ? s.label(re) : s.label,
      actionIndex: w,
      source: "footer"
    })),
    [X, re]
  ), Wt = Ce.some((s) => s.kind === "empty"), ft = Ft.length > 0 && !(G && Wt), tt = ft ? Ft.length : 0, yt = Be(
    () => [...ft ? Ft : [], ...Ce, ...rn],
    [ft, Ft, Ce, rn]
  ), bt = !!a || y && !re.trim(), ht = Be(
    () => yt.map((s, w) => ({ row: s, index: w })).filter((s) => !(s.row.kind === "empty" || s.row.kind === "item" && s.row.hidden || s.row.kind === "group" && !bt)),
    [yt, bt]
  ), fn = (y || S) && !re.trim(), Pn = J && Se >= 0 && ht.some((s) => s.index === Se) ? `${ye}-opt-${Se}` : void 0, We = !!D, yn = Be(
    () => e.filter((s) => s.checkable !== !1).map((s) => s.id),
    [e]
  ), Mn = Be(() => re.trim() ? oo(e, t, re).hits.filter((s) => s.item.checkable !== !1).map((s) => s.item.id) : yn, [e, t, re, yn]), on = Be(() => new Set(Mn), [Mn]), Sr = Be(() => {
    const s = new Set((D == null ? void 0 : D.disabledIds) ?? []);
    for (const w of e) w.disabled && s.add(w.id);
    return Array.from(s);
  }, [e, D == null ? void 0 : D.disabledIds]), xe = qi({
    mode: (D == null ? void 0 : D.mode) ?? "draft",
    selectedIds: (D == null ? void 0 : D.selectedIds) ?? Wi,
    itemIds: yn,
    visibleIds: Mn,
    max: D == null ? void 0 : D.max,
    disabledIds: Sr,
    indicator: D == null ? void 0 : D.indicator,
    onCommit: D == null ? void 0 : D.onCommit,
    onDraftChange: D == null ? void 0 : D.onDraftChange,
    onToggle: D == null ? void 0 : D.onToggle
  }), In = T(xe.reset);
  In.current = xe.reset;
  const Ln = typeof (D == null ? void 0 : D.commitLabel) == "function" ? D.commitLabel(xe.count) : (D == null ? void 0 : D.commitLabel) ?? `Select ${xe.count}`, [pt, Xn] = le(null), wt = T(null), Rn = T(!0), Kt = T(ie);
  Kt.current = ie, he(() => (Rn.current = !0, () => {
    var s;
    Rn.current = !1, wt.current && (wt.current = null, (s = Kt.current) == null || s.call(Kt, !1));
  }), []);
  const An = T(/* @__PURE__ */ new Map()), Qn = T(null), [Kn, xt] = le({}), [_t, Jn] = le(null), bn = Be(
    () => new Set((D == null ? void 0 : D.disabledIds) ?? []),
    [D == null ? void 0 : D.disabledIds]
  ), Gt = ne((s) => !!s.disabled || We && bn.has(s.id), [We, bn]), Nt = ne((s) => {
    if (!s || s.kind !== "item" || s.hidden) return null;
    const w = s.hit.item;
    if (!ic(w) || Gt(w)) return null;
    const L = oc(w, P);
    return L ? { item: w, action: L } : null;
  }, [P, Gt]), sn = Be(() => {
    if (!P || pt) return [];
    const s = [];
    return Ce.forEach((w, L) => {
      const K = Nt(w);
      K && s.push({ item: K.item, rowIndex: tt + L, action: K.action });
    }), s;
  }, [P, pt, Ce, tt, Nt]), zn = Be(
    () => it ? sn : sn.filter((s) => s.rowIndex === Se),
    [sn, Se]
  ), cn = ne(() => {
    const s = Ge.current;
    if (!s) return;
    const w = s.getBoundingClientRect(), L = s.querySelector("[data-search-scroller]"), K = (L == null ? void 0 : L.getBoundingClientRect()) ?? w;
    let j = K.top;
    for (const Le of s.querySelectorAll("[data-sticky-header]"))
      for (const _e of Array.from(Le.children)) {
        const rt = _e.getBoundingClientRect();
        rt.height > 0 && rt.top <= K.top + 1 && rt.bottom > j && rt.bottom < K.bottom && (j = Math.min(rt.bottom, K.bottom));
      }
    const de = {
      top: Math.round(Math.max(0, j - w.top)),
      right: Math.round(Math.max(0, w.right - K.right)),
      bottom: Math.round(Math.max(0, w.bottom - K.bottom)),
      left: Math.round(Math.max(0, K.left - w.left))
    };
    Jn((Le) => JSON.stringify(Le) === JSON.stringify(de) ? Le : de);
    const Ie = new Set(zn.map((Le) => Le.item.id)), Te = {};
    for (const Le of sn) {
      if (!Ie.has(Le.item.id)) continue;
      const _e = s.querySelector(`[data-search-row="${Le.rowIndex}"]`);
      if (!_e) continue;
      const rt = _e.querySelector("[data-search-edit-slot]"), ot = _e.getBoundingClientRect(), Xt = rt ? rt.getBoundingClientRect() : null, zt = Xt ?? {
        top: ot.top + (ot.height - Ze) / 2,
        bottom: ot.top + (ot.height + Ze) / 2,
        left: ot.right - Ze - 4,
        width: Ze,
        height: Ze
      };
      zt.bottom <= j || zt.top >= K.bottom || (Te[Le.item.id] = {
        top: Math.round(zt.top - w.top),
        left: Math.round(zt.left - w.left),
        width: Math.round(Xt ? zt.width : Ze),
        height: Math.round(Xt ? zt.height : Ze)
      });
    }
    xt((Le) => JSON.stringify(Le) === JSON.stringify(Te) ? Le : Te);
  }, [sn, zn, Ze]);
  Xe(() => {
    !J || pt || !P || cn();
  }, [J, pt, P, cn, Ce, at, Se, re, je.ready, je.left, je.top, e, xe.count]), he(() => {
    var j, de;
    if (!J || pt || !P) return;
    const s = (j = Ge.current) == null ? void 0 : j.querySelector("[data-search-scroller]");
    if (!s) return;
    let w = 0;
    const L = () => {
      w || (w = requestAnimationFrame(() => {
        w = 0, cn();
      }));
    };
    s.addEventListener("scroll", L, { passive: !0 }), window.addEventListener("resize", L);
    let K = null;
    if (typeof ResizeObserver < "u") {
      K = new ResizeObserver(L), K.observe(s);
      for (const Ie of ((de = Ge.current) == null ? void 0 : de.querySelectorAll("[data-search-group-items]")) ?? [])
        K.observe(Ie);
    }
    return () => {
      s.removeEventListener("scroll", L), window.removeEventListener("resize", L), K == null || K.disconnect(), w && cancelAnimationFrame(w);
    };
  }, [J, pt, P, cn, at]);
  const hn = ne(() => {
    const s = (be == null ? void 0 : be.current) ?? Ae.current;
    if (!s) return null;
    const w = [];
    Dt.current && w.push(Dt.current), w.push(...Array.from(s.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const L of w) {
      if (!L.isConnected || L.getAttribute("tabindex") === "-1" || L.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const K = L.ownerDocument.defaultView;
      if (K) {
        const j = K.getComputedStyle(L);
        if (j.display === "none" || j.visibility === "hidden") continue;
      }
      return L;
    }
    return null;
  }, [be]), Yt = ne(() => {
    var s;
    (s = hn()) == null || s.focus({ preventScroll: !0 });
  }, [hn]), k = ne((s) => {
    var Ie;
    if (wt.current) return;
    const w = Ce.find((Te) => Te.kind === "item" && !Te.hidden && Te.hit.item.id === s), L = Nt(w);
    if (!L) return;
    const { item: K, action: j } = L;
    wt.current = s, Xn(s), (Ie = Kt.current) == null || Ie.call(Kt, !0);
    let de;
    try {
      de = Promise.resolve(j.open());
    } catch {
      de = Promise.resolve("unavailable");
    }
    de.catch(() => "unavailable").then(() => {
      var ot, Xt, zt;
      if (!Rn.current) return;
      wt.current = null, Xn(null), (ot = Kt.current) == null || ot.call(Kt, !1);
      const Te = ((Xt = (be == null ? void 0 : be.current) ?? Ae.current) == null ? void 0 : Xt.ownerDocument) ?? document, Le = Te.activeElement, _e = Le instanceof Element ? Le : null;
      (!_e || _e === Te.body || _e === Te.documentElement || !!((zt = _e.closest) != null && zt.call(_e, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Yt();
    });
  }, [Ce, Nt, Yt, be]), R = ne((s) => {
    const w = An.current.get(s);
    return !w || !w.isConnected ? !1 : (w.focus({ preventScroll: !0 }), !0);
  }, []), Z = ne(() => {
    Yt();
  }, [Yt]), we = ne((s) => {
    if (F) {
      F(s);
      return;
    }
    const w = hn();
    if (w) {
      const L = Bn(w), K = s ? L.prev[0] : L.next[0];
      K ? K.focus() : w.blur();
    }
  }, [F, hn]), fe = ne((s = !0) => {
    var w;
    wt.current || (U(!1), n === "expandable" && ((w = Dt.current) == null || w.blur(), ct(!1), s && requestAnimationFrame(() => {
      ro(Ae.current) && io(Ae.current, nn.current);
    })), I || ze(""), Re(0), Lt(S ? He : /* @__PURE__ */ new Set()), m == null || m());
  }, [n, m, ze, S, He, I, U]);
  he(() => {
    if (re.trim() || !S) {
      Lt((s) => s.size ? /* @__PURE__ */ new Set() : s);
      return;
    }
    Lt((s) => s.size === He.size && [...He].every((w) => s.has(w)) ? s : He);
  }, [re, S, He]);
  const $e = T(!1), Fe = T(!1);
  Xe(() => {
    if (!J) {
      $e.current = !1, Fe.current = !1, gt(!1), S || Lt((j) => j.size ? /* @__PURE__ */ new Set() : j);
      return;
    }
    if ($e.current || !y || re.trim()) return;
    const s = M ? [M] : [...(D == null ? void 0 : D.selectedIds) ?? []], w = new Set(s), L = w.size ? t.filter((j) => e.some((de) => de.group === j.key && w.has(de.id))).map((j) => j.key) : [];
    if (L.length === 0) {
      $e.current = !0;
      return;
    }
    const K = $ === "single" ? L.slice(0, 1) : L;
    if (!K.every((j) => at.has(j))) {
      Fe.current = !0, gt(!0), Lt(new Set(K));
      return;
    }
    if (ae && M) {
      const j = yt.findIndex((de) => de.kind === "item" && de.hit.item.id === M);
      j >= 0 && Re(j);
    }
    $e.current = !0;
  }, [J, y, re, t, e, M, D == null ? void 0 : D.selectedIds, $, at, yt, ae, Re, S]);
  const De = ne((s) => {
    Lt((w) => {
      const L = new Set(w);
      return L.has(s) ? L.delete(s) : ($ === "single" && L.clear(), L.add(s)), L;
    });
  }, [$]), nt = ne(() => {
    var w;
    if (J) {
      (w = Dt.current) == null || w.focus();
      return;
    }
    if (In.current(), n === "expandable" && !ve) {
      const L = Ae.current;
      if (L) {
        const K = L.style.transition, j = L.style.width;
        L.style.transition = "none", L.style.width = `${ee}px`;
        const de = L.getBoundingClientRect();
        At.current = { left: de.left, top: de.top, width: de.width, height: de.height }, L.style.width = j, L.offsetWidth, L.style.transition = K, window.clearTimeout(Tt.current), Tt.current = window.setTimeout(() => {
          At.current = null;
        }, qt + 80);
      }
    }
    ct(!0), U(!0);
    const s = M ? Ce.findIndex((L) => L.kind === "item" && L.hit.item.id === M) : -1;
    Re(s >= 0 ? tt + s : ae ? tt : -1);
  }, [J, n, ve, ee, tt, Ce, M, ae]);
  he(() => () => {
    window.clearTimeout(Tt.current), At.current = null;
  }, []), he(() => {
    J || ($t.current = null), vt.current = null;
  }, [J, re]), Xe(() => {
    var s;
    n !== "expandable" || !ve || !J || !ce || (s = Dt.current) == null || s.focus({ preventScroll: !0 });
  }, [n, ve, J, ce]);
  const Ct = T(fe);
  Ct.current = fe;
  const It = J && !pe && (n === "inline" || ve);
  he(() => {
    var K;
    if (!It) return;
    const s = ((K = Ae.current) == null ? void 0 : K.ownerDocument) ?? document, w = s.defaultView;
    if (!w) return;
    const L = (j) => {
      if (j.key !== "Escape" || j.defaultPrevented || wt.current) return;
      const de = j.target, Ie = s.activeElement, Te = (_e) => {
        var rt, ot;
        return !!_e && (_e instanceof Element || _e.nodeType === 1) && (((rt = _e.closest) == null ? void 0 : rt.call(_e, "[data-search-edit]")) || ((ot = Qn.current) == null ? void 0 : ot.contains(_e)));
      };
      if (Te(Ie) || Te(de)) return;
      const Le = (_e) => {
        var rt, ot;
        return !!_e && (((rt = Ae.current) == null ? void 0 : rt.contains(_e)) || ((ot = Ge.current) == null ? void 0 : ot.contains(_e)));
      };
      !Le(Ie) && !Le(de) || (j.preventDefault(), j.stopImmediatePropagation(), Ct.current());
    };
    return w.addEventListener("keydown", L, !0), () => w.removeEventListener("keydown", L, !0);
  }, [It]), he(() => {
    var L;
    if (!J) return;
    const s = ((L = Ae.current) == null ? void 0 : L.ownerDocument) ?? C;
    if (!s) return;
    const w = (K) => {
      var de, Ie, Te, Le;
      if (wt.current) return;
      const j = ((de = K.composedPath) == null ? void 0 : de.call(K)[0]) ?? K.target;
      !j || typeof j.nodeType != "number" || (Ie = Ae.current) != null && Ie.contains(j) || (Te = Ge.current) != null && Te.contains(j) || (Le = be == null ? void 0 : be.current) != null && Le.contains(j) || fe(!1);
    };
    return s.addEventListener("pointerdown", w, !0), () => s.removeEventListener("pointerdown", w, !0);
  }, [J, fe, C, be]);
  const Bt = ne((s) => {
    var w;
    if (!wt.current && !(s.kind === "item" && Gt(s.hit.item))) {
      if (s.kind === "item" ? $t.current = s.hit.item.id : (s.kind === "group" || s.kind === "action") && ($t.current = null), s.kind === "group") {
        if (We) {
          const L = (w = D == null ? void 0 : D.groupToken) == null ? void 0 : w.call(D, s.group.key);
          if (L) {
            xe.canToggle(L) && xe.toggle(L);
            return;
          }
          const K = e.filter((j) => j.group === s.group.key && j.checkable !== !1 && on.has(j.id) && !xe.isDisabled(j.id)).map((j) => j.id);
          K.length && xe.toggleGroup(K);
          return;
        }
        a ? (a(s.group), p && fe()) : bt && De(s.group.key);
        return;
      }
      if (s.kind === "item") {
        if (We) {
          if (xe.canToggle(s.hit.item.id)) {
            const L = ht.findIndex((j) => j.row === s), K = (j) => {
              const de = ht[j];
              return (de == null ? void 0 : de.row.kind) === "item" ? de.row.hit.item.id : null;
            };
            vt.current = L < 0 ? null : { up: K(L - 1), down: K(L + 1) }, xe.toggle(s.hit.item.id), Re(-1, "keyboard");
          }
          return;
        }
        g(s.hit.item), p && fe();
        return;
      }
      if (s.kind === "action") {
        const L = s.source === "leading" ? Q : s.source === "footer" ? X : W, K = L == null ? void 0 : L[s.actionIndex];
        K && K.onClick(re), p && fe();
      }
    }
  }, [fe, p, W, X, bt, Gt, e, Q, D, We, ht, g, a, re, xe, Re, De, on]), Ut = (s) => {
    if (ht.length === 0) return;
    const w = vt.current, L = s === 1 ? w == null ? void 0 : w.down : w == null ? void 0 : w.up;
    if (L != null) {
      const Ie = ht.find(
        (Te) => Te.row.kind === "item" && Te.row.hit.item.id === L
      );
      if (Ie) {
        vt.current = null, Re(Ie.index);
        return;
      }
    }
    let K = Se;
    if (K < 0 && $t.current) {
      const Ie = ht.find(
        (Te) => Te.row.kind === "item" && Te.row.hit.item.id === $t.current
      );
      Ie && (K = Ie.index);
    }
    const j = ht.findIndex((Ie) => Ie.index === K), de = j < 0 ? 0 : (j + s + ht.length) % ht.length;
    Re(ht[de].index);
  };
  yo(me, () => ({
    moveHighlight: Ut,
    activateHighlighted: () => {
      if (Rt.current) return !1;
      const s = Se >= 0 ? yt[Se] : void 0;
      return s ? (Bt(s), Re(-1, "keyboard"), !0) : !1;
    },
    close: fe,
    selectAll: () => {
      We && xe.setAll(!0);
    },
    setSelection: (s) => {
      xe.reset(s);
    },
    editHighlighted: () => {
      if (wt.current) return !1;
      const s = Nt(Se >= 0 ? yt[Se] : void 0);
      return s ? (k(s.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const s = Nt(Se >= 0 ? yt[Se] : void 0);
      return s ? R(s.item.id) : !1;
    },
    isEditing: () => !!wt.current
  }), [yt, Se, Bt, fe, Nt, k, R]);
  const Zn = (s) => {
    if (!wt.current) {
      if (P && s.key === "F2" && J) {
        if (Vt(s)) return;
        s.preventDefault(), s.stopPropagation();
        const w = Nt(Se >= 0 ? yt[Se] : void 0);
        w && R(w.item.id);
        return;
      }
      if (P && s.key === "Enter" && s.altKey && J) {
        if (Vt(s)) return;
        s.preventDefault(), s.stopPropagation();
        const w = Nt(Se >= 0 ? yt[Se] : void 0);
        w && k(w.item.id);
        return;
      }
      if (We && (s.metaKey || s.ctrlKey) && s.key.toLowerCase() === "a") {
        s.preventDefault(), s.stopPropagation(), xe.setAll(!0);
        return;
      }
      if (s.key === "ArrowDown")
        s.preventDefault(), J ? Ut(1) : nt();
      else if (s.key === "ArrowUp")
        s.preventDefault(), Ut(-1);
      else if ((s.key === "ArrowRight" || s.key === "ArrowLeft") && y && J && !re.trim()) {
        const w = yt[Se];
        if ((w == null ? void 0 : w.kind) === "group") {
          const L = at.has(w.group.key);
          (s.key === "ArrowRight" || L) && (s.preventDefault(), De(w.group.key));
        } else if ((w == null ? void 0 : w.kind) === "item" && s.key === "ArrowLeft" && w.hit.item.group) {
          s.preventDefault();
          const L = w.hit.item.group;
          at.has(L) && De(L);
          const K = yt.findIndex((j) => j.kind === "group" && j.group.key === L);
          K >= 0 && Re(K);
        }
      } else if (s.key === "Enter") {
        if (s.preventDefault(), Vt(s)) return;
        const w = yt[Se] ?? yt[0];
        w && Bt(w);
      } else s.key === "Escape" && (s.preventDefault(), fe());
    }
  }, ni = (s) => {
    wt.current || n === "expandable" && !ve || (ze(s), J || U(!0));
  };
  he(() => {
    if (x) {
      const w = re.trim().toLowerCase();
      if (!w) {
        const K = M ? Ce.findIndex((j) => j.kind === "item" && j.hit.item.id === M) : -1;
        Re(K >= 0 ? tt + K : -1);
        return;
      }
      const L = Ce.findIndex((K) => K.kind === "item" && K.hit.item.label.toLowerCase().includes(w));
      Re(L >= 0 ? tt + L : -1);
      return;
    }
    if (I) {
      const w = re.trim().toLowerCase();
      if (!!w && e.some((j) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (j.tone !== "create" || !We) && (j.id.toLowerCase() === w || j.label.toLowerCase() === w)
      ))) {
        Re(-1);
        return;
      }
      const K = Ce.findIndex((j) => j.kind === "item" && j.hit.item.tone !== "create");
      if (K >= 0) {
        Re(tt + K);
        return;
      }
    }
    const s = Ce.findIndex((w) => w.kind === "item");
    Re(s >= 0 ? tt + s : tt);
  }, [re]), he(() => {
    if (!J || re.trim()) return;
    const s = M ? Ce.findIndex((w) => w.kind === "item" && w.hit.item.id === M) : -1;
    Re(s >= 0 ? tt + s : ae ? tt : -1);
  }, [J]), Xe(() => {
    J && In.current();
  }, [J]);
  const ri = (s) => /* @__PURE__ */ Y("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ue == null ? void 0 : ue.map((w) => /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        "aria-label": w.label,
        title: w.label,
        tabIndex: ve ? 0 : -1,
        onMouseDown: (L) => L.preventDefault(),
        onClick: () => {
          w.onClick(re, { close: fe }), w.keepOpen || fe();
        },
        style: { width: ke.box, height: ke.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": w.key,
        children: /* @__PURE__ */ l(
          "span",
          {
            style: { width: ke.icon, height: ke.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: w.icon
          }
        )
      },
      w.key
    )),
    re && /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: ve ? 0 : -1,
        onMouseDown: (w) => w.preventDefault(),
        onClick: s,
        style: { width: ke.box, height: ke.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ l(jn, { size: ke.icon })
      }
    )
  ] }), ii = i === void 0 ? /* @__PURE__ */ l(or, { className: "w-3.5 h-3.5" }) : i, oi = o === void 0 ? ii : o, er = oi ? /* @__PURE__ */ l(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: ke.icon, height: ke.icon },
      children: oi
    }
  ) : null, uo = /* @__PURE__ */ Y("div", { className: "relative w-full", children: [
    er,
    /* @__PURE__ */ l(
      "input",
      {
        ref: Dt,
        value: re,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": J && !pt,
        "aria-controls": `${ye}-listbox`,
        "aria-activedescendant": pt ? void 0 : Pn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": P ? "Alt+Enter F2" : void 0,
        onChange: (s) => ni(s.target.value),
        onFocus: () => {
          b && nt();
        },
        onClick: () => {
          b && nt();
        },
        onKeyDown: Zn,
        placeholder: f,
        style: { paddingRight: kt },
        className: `${ur("sm")} w-full ${er ? "pl-8" : ""}`
      }
    ),
    ri(() => {
      ze(""), J || nt();
    })
  ] }), fo = /* @__PURE__ */ Y("div", { className: "absolute inset-0", children: [
    er,
    /* @__PURE__ */ l(
      "input",
      {
        ref: Dt,
        value: re,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": J && !pt,
        "aria-controls": `${ye}-listbox`,
        "aria-activedescendant": pt ? void 0 : Pn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": P ? "Alt+Enter F2" : void 0,
        onChange: (s) => ni(s.target.value),
        onFocus: () => {
          b && ve && nt();
        },
        onClick: () => {
          b && ve && nt();
        },
        onKeyDown: Zn,
        placeholder: f,
        tabIndex: ve ? 0 : -1,
        style: { paddingRight: kt },
        className: `${ur("sm")} h-full w-full ${er ? "pl-8" : ""}`
      }
    ),
    ri(() => {
      ze(""), !J && ve && nt();
    })
  ] });
  he(() => {
    if (!J || Rt.current) return;
    const s = Ge.current;
    un(
      s == null ? void 0 : s.querySelector(`[data-search-row="${Se}"]`),
      "nearest",
      (s == null ? void 0 : s.querySelector("[data-search-scroller]")) ?? null
    );
  }, [J, Se]);
  const $r = T(Ce);
  $r.current = Ce;
  const si = T(M);
  si.current = M;
  const ci = T(D == null ? void 0 : D.selectedIds);
  ci.current = D == null ? void 0 : D.selectedIds, Xe(() => {
    if (!J || !Fe.current || !St) return;
    const s = Ge.current;
    if (!s) return;
    const w = M ? [M] : [...(D == null ? void 0 : D.selectedIds) ?? []];
    if (!w.length) {
      Fe.current = !1;
      return;
    }
    const L = new Set(w), K = Ce.findIndex((de) => de.kind === "item" && L.has(de.hit.item.id));
    if (K < 0) {
      Fe.current = !1;
      return;
    }
    const j = s.querySelector(`[data-search-row="${tt + K}"]`);
    j && (un(j, "center", s.querySelector("[data-search-scroller]") ?? null), Fe.current = !1);
  }, [J, at, Ce, M, D == null ? void 0 : D.selectedIds, St, tt]), Xe(() => {
    St && gt(!1);
  }, [St]);
  const ai = Bi({
    open: J,
    block: "center",
    ready: je.ready,
    scroller: () => {
      var s;
      return ((s = Ge.current) == null ? void 0 : s.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var L;
      let s = -1;
      const w = si.current;
      if (w)
        s = $r.current.findIndex((K) => K.kind === "item" && K.hit.item.id === w);
      else {
        const K = ci.current;
        if (K && K.length) {
          const j = new Set(K);
          s = $r.current.findIndex((de) => de.kind === "item" && j.has(de.hit.item.id));
        }
      }
      return s < 0 ? null : ((L = Ge.current) == null ? void 0 : L.querySelector(`[data-search-row="${s}"]`)) ?? null;
    }
  }), Er = (s, w, L = !1) => {
    const K = Se === w, j = !We && M !== void 0 && s.hit.item.id === M, de = We ? xe.isSelected(s.hit.item.id) : j, Ie = Gt(s.hit.item), Te = We && !xe.canToggle(s.hit.item.id), Le = s.hit.item.tone === "create" ? N === "light" ? { background: K ? "#d1fae5" : "#ecfdf5", color: K ? "#065f46" : "#047857" } : { background: K ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: K ? "#d1fae5" : "#6ee7b7" } : void 0, rt = !!P && s.hit.item.tone !== "create" && s.hit.item.checkable !== !1 && !Ie ? /* @__PURE__ */ l(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Ze, height: Ze }
      }
    ) : void 0;
    return /* @__PURE__ */ Y(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ye}-opt-${w}`,
        "aria-selected": de,
        "aria-disabled": Ie || Te ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": s.hit.item.id,
        "data-search-row": w,
        "data-search-create": s.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (ot) => ot.preventDefault(),
        onPointerMove: (ot) => Et(w, ot),
        onClick: () => Bt(s),
        style: { ...Ee, ...L ? Ue : null, ...s.hit.item.rowStyle, ...Le },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${oe.itemDefault} ${s.hit.item.rowClassName ?? ""} ${j ? "ui-item-selected" : ""} ${K ? "ui-item-highlighted" : ""} ${Ie ? "opacity-30 pointer-events-none" : Te ? "opacity-50" : ""}`,
        children: [
          We && s.hit.item.checkable !== !1 && /* @__PURE__ */ l(lr, { checked: de, disabled: Ie || Te, indicator: D == null ? void 0 : D.indicator }),
          Qe ? /* @__PURE__ */ Y(st, { children: [
            /* @__PURE__ */ l("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Qe(s.hit.item, { checked: de, disabled: Ie }) }),
            rt
          ] }) : /* @__PURE__ */ Y(st, { children: [
            s.hit.item.icon && /* @__PURE__ */ l("span", { className: `${oe.icon} shrink-0`, children: s.hit.item.icon }),
            /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: s.hit.item.label }),
            rt,
            (s.hit.detail || s.hit.item.detail) && /* @__PURE__ */ l("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: s.hit.detail || s.hit.item.detail }),
            j && /* @__PURE__ */ l(dr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${s.hit.item.id}`
    );
  }, ho = (s, w) => {
    var ui;
    const L = at.has(s.group.key), K = y && !re.trim(), j = bt, de = j && Se === w, Ie = We ? e.filter((Ye) => Ye.group === s.group.key && on.has(Ye.id) && Ye.checkable !== !1) : [], Te = Ie.filter((Ye) => !xe.isDisabled(Ye.id)).map((Ye) => Ye.id), Le = We ? (ui = D == null ? void 0 : D.groupToken) == null ? void 0 : ui.call(D, s.group.key) : void 0, _e = !!Le && xe.isSelected(Le), rt = _e ? "all" : Te.length > 0 ? xe.groupState(Te) : "none", ot = _e ? Ie.length : Ie.reduce((Ye, mo) => Ye + (xe.isSelected(mo.id) ? 1 : 0), 0), Xt = We && /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${s.group.label}`,
        onMouseDown: (Ye) => Ye.preventDefault(),
        onClick: (Ye) => {
          Ye.stopPropagation(), Le ? xe.toggle(Le) : Te.length && xe.toggleGroup(Te);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Le || Te.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ l(
          lr,
          {
            checked: rt === "all",
            indeterminate: rt === "some",
            disabled: !Le && Te.length === 0,
            indicator: D == null ? void 0 : D.indicator
          }
        )
      }
    ), zt = We ? /* @__PURE__ */ Y("span", { className: `shrink-0 tabular-nums text-[10px] ${j ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      ot,
      "/",
      Ie.length
    ] }) : s.group.count !== void 0 && /* @__PURE__ */ l("span", { className: `shrink-0 tabular-nums ${j ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: s.group.count });
    return j ? /* @__PURE__ */ l("div", { "data-sticky-header": !0, children: /* @__PURE__ */ Y(
      "div",
      {
        role: "option",
        id: `${ye}-opt-${w}`,
        "aria-selected": !1,
        "aria-expanded": K ? L : void 0,
        "data-search-group": s.group.key,
        "data-search-row": w,
        onMouseDown: (Ye) => Ye.preventDefault(),
        onPointerMove: (Ye) => Et(w, Ye),
        onClick: () => {
          K && De(s.group.key);
        },
        style: Ee,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${oe.itemDefault} ${de ? "ui-item-highlighted" : ""}`,
        children: [
          Xt,
          /* @__PURE__ */ Y(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Ye) => Ye.preventDefault(),
              onClick: (Ye) => {
                Ye.stopPropagation(), Bt(s);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                s.group.icon && /* @__PURE__ */ l("span", { className: `${oe.icon} shrink-0`, children: s.group.icon }),
                /* @__PURE__ */ l("span", { className: "truncate", children: s.group.label })
              ]
            }
          ),
          /* @__PURE__ */ l("span", { className: "min-w-0 flex-1" }),
          zt,
          K && /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${L ? "Collapse" : "Expand"} ${s.group.label}`,
              "aria-expanded": L,
              onMouseDown: (Ye) => Ye.preventDefault(),
              onClick: (Ye) => {
                Ye.stopPropagation(), De(s.group.key);
              },
              style: { width: ke.box, height: ke.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ l(
                Hn,
                {
                  size: ke.icon,
                  className: `transition-transform duration-200 ${L ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${s.group.key}`) : /* @__PURE__ */ l("div", { "data-sticky-header": !0, children: /* @__PURE__ */ Y(
      "div",
      {
        role: "presentation",
        "data-search-group": s.group.key,
        "data-search-row": w,
        style: Je,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Xt,
          s.group.icon && /* @__PURE__ */ l("span", { className: `${oe.icon} shrink-0`, children: s.group.icon }),
          /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: s.group.label }),
          zt
        ]
      }
    ) }, `group:${s.group.key}`);
  }, Dr = (s, w) => {
    var j;
    const L = Se === w, K = s.source === "leading" ? Q : s.source === "footer" ? X : W;
    return /* @__PURE__ */ Y(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ye}-opt-${w}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": s.source || "empty",
        "data-search-row": w,
        onMouseDown: (de) => de.preventDefault(),
        onPointerMove: (de) => Et(w, de),
        onClick: () => Bt(s),
        style: Ee,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${oe.itemDefault} ${L ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ l("span", { className: `${oe.icon} shrink-0`, children: ((j = K == null ? void 0 : K[s.actionIndex]) == null ? void 0 : j.icon) || /* @__PURE__ */ l(fr, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: s.label })
        ]
      },
      `${s.source || "empty"}:${s.actionIndex}`
    );
  }, po = () => /* @__PURE__ */ l("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: q ? q({ query: re, close: fe }) : /* @__PURE__ */ Y(st, { children: [
    /* @__PURE__ */ l("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ l(or, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ l("div", { className: "text-xs font-medium text-zinc-500", children: B || `No matches for “${re.trim()}”` }),
    /* @__PURE__ */ l("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: V || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), tr = [];
  for (let s = 0; s < Ce.length; s++) {
    const w = Ce[s];
    if (w.kind === "group") {
      const L = [];
      let K = s + 1;
      for (; K < Ce.length && Ce[K].kind === "item" && Ce[K].hit.item.group === w.group.key; )
        L.push({ row: Ce[K], index: K }), K++;
      tr.push({ group: w, index: s, items: L }), s = K - 1;
    } else w.kind === "item" ? tr.push({ row: w, index: s }) : tr.push({ row: w, index: s });
  }
  const li = P && !pt && sn.length > 0, Tr = J || vn ? Di(
    /* @__PURE__ */ Y(
      "div",
      {
        ref: Un,
        id: `${ye}-panel`,
        "data-search-panel": !0,
        "data-theme": N,
        "data-search-editing": pt ? "" : void 0,
        "aria-hidden": pt ? !0 : void 0,
        inert: pt ? !0 : void 0,
        onPointerEnter: ai.engage,
        onPointerDown: (s) => {
          s.stopPropagation(), ai.engage();
        },
        onMouseDown: (s) => s.stopPropagation(),
        onClick: (s) => s.stopPropagation(),
        onTransitionEnd: (s) => {
          s.target instanceof Element && s.target.matches("[data-search-group-items]") && cn();
        },
        onPointerLeave: () => {
          Rt.current && Re(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: je.left,
          top: je.top,
          width: te ?? (n === "expandable" ? ee : Yn || void 0),
          minWidth: d,
          maxHeight: je.maxH,
          visibility: je.ready && !pt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ Y(
            "div",
            {
              id: `${ye}-listbox`,
              role: "listbox",
              "aria-label": f,
              "aria-multiselectable": We ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                ft && /* @__PURE__ */ Y("div", { className: "shrink-0 pb-1", children: [
                  Ft.map((s, w) => Dr(s, w)),
                  Ce.length > 0 && /* @__PURE__ */ l("div", { className: oe.separator })
                ] }),
                /* @__PURE__ */ Y("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ce.length === 0 && /* @__PURE__ */ l("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: q ? q({ query: re, close: fe }) : /* @__PURE__ */ l(st, { children: "Type to search…" }) }),
                  tr.map((s) => {
                    if (s.group) {
                      const K = at.has(s.group.group.key), j = s.items || [];
                      return /* @__PURE__ */ Y(Jt.Fragment, { children: [
                        ho(s.group, tt + s.index),
                        fn && /* @__PURE__ */ l(
                          "div",
                          {
                            "data-search-group-items": s.group.group.key,
                            "aria-hidden": !K,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: K ? "1fr" : "0fr",
                              opacity: K ? 1 : 0,
                              transition: St ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ l("div", { className: "overflow-hidden flex flex-col", children: j.map((de) => Er(de.row, tt + de.index, !0)) })
                          }
                        ),
                        !fn && j.map((de) => Er(de.row, tt + de.index, !0))
                      ] }, `group:${s.group.group.key}`);
                    }
                    const w = s.row, L = tt + s.index;
                    return w.kind === "empty" ? po() : w.kind === "action" ? Dr(w, L) : w.kind === "item" ? Er(w, L) : null;
                  })
                ] }),
                rn.length > 0 && /* @__PURE__ */ Y("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ l("div", { className: oe.separator }),
                  rn.map((s, w) => Dr(s, tt + Ce.length + w))
                ] }),
                We && (D == null ? void 0 : D.footer) !== !1 && /* @__PURE__ */ l(
                  Yi,
                  {
                    count: xe.count,
                    max: D == null ? void 0 : D.max,
                    hiddenCount: (D == null ? void 0 : D.hiddenNote) === !1 ? 0 : xe.hiddenCount,
                    clear: (D == null ? void 0 : D.clear) !== !1,
                    theme: N,
                    onClear: xe.clear,
                    hero: (D == null ? void 0 : D.mode) === "live" ? void 0 : {
                      label: Ln,
                      onClick: () => {
                        xe.commit(), fe();
                      },
                      disabled: xe.count === 0
                    }
                  }
                )
              ]
            }
          ),
          li && /* @__PURE__ */ l(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          li && /* @__PURE__ */ l(
            "div",
            {
              ref: Qn,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: _t ? { clipPath: `inset(${_t.top}px ${_t.right}px ${_t.bottom}px ${_t.left}px)` } : void 0,
              children: zn.map(({ item: s, action: w }) => {
                const L = Kn[s.id];
                return L ? /* @__PURE__ */ l(
                  uc,
                  {
                    itemId: s.id,
                    label: w.label,
                    box: Ze,
                    iconSize: dt,
                    tabIndex: it ? 0 : -1,
                    buttonRef: (K) => {
                      K ? An.current.set(s.id, K) : An.current.delete(s.id);
                    },
                    style: { position: "absolute", top: L.top, left: L.left, width: Math.max(L.width, Ze), height: Math.max(L.height, Ze) },
                    onActivate: () => k(s.id),
                    onEscape: Z,
                    onTab: we
                  },
                  s.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    qe ?? O ?? (C == null ? void 0 : C.body) ?? document.body
  ) : null;
  return pe ? /* @__PURE__ */ Y(st, { children: [
    /* @__PURE__ */ l("div", { ref: Ae, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Tr
  ] }) : n === "inline" ? /* @__PURE__ */ Y("div", { ref: Ae, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    uo,
    Tr
  ] }) : /* @__PURE__ */ l(
    ti,
    {
      expanded: ve,
      collapsedWidth: H,
      expandedWidth: ee,
      rootRef: Ae,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: et ? et({ open: J, expanded: ve, toggle: nt }) : /* @__PURE__ */ l(
        Vn,
        {
          ref: nn,
          type: "button",
          variant: c,
          size: "minimal",
          theme: N === "dark" ? "dark" : "light",
          icon: ii,
          onClick: nt,
          className: `w-full justify-start ${ve ? "pointer-events-none" : ""} ${u ?? ""}`,
          tabIndex: ve ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ l("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ Y(st, { children: [
        fo,
        Tr
      ] })
    }
  );
}
function ln(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function so(e, t, n = "id") {
  const r = t.find((i) => ln(i, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function fc(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function Rr(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function mn(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const i = t.find((u) => ln(u, n) === r);
  if (i) return ln(i, n);
  const o = r.toLowerCase(), c = t.find((u) => u.label.toLowerCase() === o);
  return c ? ln(c, n) : r;
}
function xi(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of fc(e)) {
    const c = mn(o, t, n);
    !c || r.has(c) || (r.add(c), i.push(c));
  }
  return i;
}
function hc(e, t, n, r, i) {
  if (i) return xi(e, t, n);
  const o = new Set(t.map((u) => ln(u, n))), c = xi(e, t, n).filter((u) => o.has(u));
  return c.length === 0 && e.trim() !== "" ? [...r] : c;
}
function pc(e, t, n = "id") {
  const r = e.split(",").map((u) => u.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), c = [];
  for (const u of i) {
    const f = mn(u, t, n);
    !f || o.has(f) || (o.add(f), c.push(f));
  }
  return c;
}
function mc(e, t, n, r) {
  const i = t.split(",").map((a) => a.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Rr(e), usable: !1 };
  const c = e.split(",").map((a) => a.trim()), u = e.trimEnd().endsWith(",");
  let f = -1;
  for (let a = 0; a < c.length; a += 1)
    c[a] && (f = a);
  const v = [], h = /* @__PURE__ */ new Set();
  let g = "";
  for (let a = 0; a < c.length; a += 1) {
    const m = c[a];
    if (!m) continue;
    const p = a === f && !u, b = a < i.length && i[a] === m && a < n.length;
    if (p && !b) {
      g = m;
      continue;
    }
    const y = b ? n[a] : r(m);
    y && !h.has(y) && (h.add(y), v.push(y));
  }
  return { keys: v, query: g, usable: !0 };
}
function gc(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return t.some((o) => ln(o, n).toLowerCase() === i || o.label.toLowerCase() === i);
}
function vc(e, t, n = "id") {
  const r = new Set(t.map((i) => ln(i, n)));
  return e.filter((i) => !r.has(i));
}
function Si(e, t, n, r, i) {
  return i ? i([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((o) => so(o, t, n)).join(", ");
}
const yc = () => {
};
function sa({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: i = "id",
  mode: o = "multiple",
  appearance: c = "inline",
  display: u = "names",
  formatDisplay: f,
  formatEditing: v,
  renderTrigger: h,
  renderItem: g,
  editRecord: a,
  badge: m,
  trailing: p,
  anchoredKeys: b,
  anchoredLabel: y = "Element link anchor",
  placeholder: S = "Select…",
  readOnly: $ = !1,
  inputReadOnly: z = !1,
  disabled: M = !1,
  autoFocus: ce = !1,
  defaultOpen: H = !1,
  selectAllOnOpen: ee = !0,
  uppercase: te = !1,
  allowFreeText: d = !0,
  theme: x,
  className: E = "",
  style: N,
  panelWidth: A,
  panelMinWidth: B,
  initialQuery: V,
  keepAllRows: q = !1,
  maxMenuHeight: W,
  portalTarget: Q,
  autoGrow: G = !1,
  skipComma: X = !1,
  collapsedWidth: ue = 140,
  expandedWidth: D = 280,
  createLabel: Pe,
  onCreateItem: Ne,
  onExit: pe,
  onEscape: be,
  onTabExit: qe,
  loadItems: et,
  emptyTitle: Qe,
  emptyHint: P,
  sortItems: ie,
  max: F,
  disabledIds: ae,
  indicator: me,
  browse: Me,
  groupToken: ye
}) {
  const lt = gn(), Ke = x ?? (lt == null ? void 0 : lt.mode) ?? "light", re = mt(), ze = ne((k) => ln(k, i), [i]), I = Be(() => n.map(ze), [n, ze]), _ = Be(() => new Map(n.map((k) => [ze(k), k])), [n, ze]), se = ne((k) => so(k, n, i), [n, i]), J = Be(() => new Set([...b ?? []].map((k) => k.toLowerCase())), [b]), [U, ve] = le(!1), [ct, ut] = le(""), [He, at] = le(() => V ?? ""), [Lt, St] = le(He), [gt, Se] = le(() => [...e]), [tn, jt] = le(null), [Rt, $t] = le(!1), vt = T(null), Re = T(null), Et = T(null), Ae = T(null), Dt = ne((k) => {
    if (vt.current = k, !G) return;
    const R = k == null ? void 0 : k.closest(".gdg-pad");
    if (Ae.current = R ?? (k == null ? void 0 : k.closest("[data-picker-field]")) ?? null, R && k) {
      const Z = R.getBoundingClientRect().left, we = k.getBoundingClientRect().left - Z;
      k.style.maxWidth = `min(400px, calc(100vw - ${Z + 2 * we + 8}px))`;
    }
  }, [G]), nn = T(null), Ge = T(null), At = T(e.join("\0")), Tt = T(!1), C = T(/* @__PURE__ */ new Set()), O = T(!1), oe = T(!1), Ee = T(!1), Ue = T(!1), Je = T(0), ke = T(""), Oe = T([...e]), Ze = e.join("\0"), dt = T(!1), Ot = T(null), kt = T(null), je = T(null), Mt = T(""), [Yn, kr] = le(0), [xr, vn] = le(!1), Cn = T(n);
  Cn.current = n;
  const Un = T(Lt);
  Un.current = Lt;
  const dn = !!a && i === "id", Ce = Be(() => /* @__PURE__ */ new Set([
    ...ae ?? [],
    ...n.filter((k) => k.disabled).map((k) => ze(k))
  ]), [ae, n, ze]), Ft = ne((k, R) => {
    const Z = new Set(R), we = [], fe = /* @__PURE__ */ new Set();
    for (const De of k)
      !De || fe.has(De) || (fe.add(De), we.push(De));
    let $e = F === void 0 ? 1 / 0 : Math.max(0, F - we.filter((De) => Z.has(De)).length);
    const Fe = [];
    for (const De of we) {
      if (Z.has(De)) {
        Fe.push(De);
        continue;
      }
      Ce.has(De) || $e <= 0 || ($e -= 1, Fe.push(De));
    }
    return Fe;
  }, [F, Ce]), rn = ne((k) => k ? e.includes(k) ? !0 : !(Ce.has(k) || F !== void 0 && e.length >= F) : !1, [e, Ce, F]), Wt = Be(
    () => Si(e, n, i, u, f),
    [e, n, i, u, f]
  ), ft = ne((k) => {
    if (v) return v([...k], n);
    if (o === "single") return k[0] ? se(k[0]) : "";
    const R = k.map(se).join(", ");
    return X ? R : k.length ? `${R}, ` : "";
  }, [v, n, o, se, X]), tt = ne((k) => {
    if (k) {
      dt.current = !0;
      const R = ke.current;
      let Z = "";
      if (o === "multiple") {
        if (kt.current === R && je.current)
          Z = Mt.current.trim();
        else if (R.trim() && !R.trimEnd().endsWith(",")) {
          const fe = Rr(R), $e = mn(fe, Cn.current, i);
          Oe.current.includes($e) || (Z = fe);
        }
      }
      const we = o === "single" && Oe.current[0] ? ft([Oe.current[0]]) : null;
      Ot.current = {
        liveQuery: Z,
        previousText: R,
        previousSingleDisplay: we,
        previousSingleQuery: o === "single" ? Un.current : ""
      };
    } else
      dt.current = !1, vn(!1), kr((R) => R + 1);
    k && vn(!0);
  }, [o, i, ft]), yt = Be(
    () => n.map((k) => `${ze(k)}${k.label}`).join("\0"),
    [n, ze]
  );
  he(() => {
    const k = Ot.current;
    if (!(!k || dt.current || !U))
      if (o === "multiple") {
        const R = Pt(Oe.current, I), Z = R.length ? ft(R) : "", we = sc(Z, k.liveQuery, X);
        we !== ke.current && (ke.current = we, ut(we)), we === ke.current && (kt.current = we, je.current = R, Mt.current = k.liveQuery), we !== k.previousText && (Ot.current = null);
      } else {
        const R = Oe.current[0];
        if (!R || k.previousSingleDisplay === null) return;
        const Z = ft([R]);
        ke.current === k.previousSingleDisplay && (Z !== ke.current && (ke.current = Z, ut(Z), k.previousSingleQuery.trim() && St(Z), Ot.current = null), kt.current = Z, je.current = [R], Mt.current = "");
      }
  }, [yt, Yn, U, o, I, ft, X]), he(() => {
    U || (Se([...e]), Oe.current = [...e], At.current = Ze);
  }, [Ze, U]);
  const bt = ne(() => {
    if (U || $ || M) return;
    Tt.current = !1, Ot.current = null, O.current = !0;
    const k = ft(e);
    ke.current = k, Oe.current = [...e], Se([...e]), ut(k), kt.current = k, je.current = [...e], Mt.current = "", St(He), at(""), ve(!0);
  }, [U, $, M, e, ft, He]);
  Xe(() => {
    if (!U) return;
    const k = vt.current ?? Re.current;
    k && (k.focus(), (k instanceof HTMLInputElement || k instanceof HTMLTextAreaElement) && (o === "single" && ee ? k.setSelectionRange(0, k.value.length) : k.setSelectionRange(k.value.length, k.value.length)));
  }, [U]), Xe(() => {
    if (!Ue.current) return;
    Ue.current = !1;
    const k = vt.current;
    k && (k.focus(), k.setSelectionRange(k.value.length, k.value.length));
  }, [ct]), Xe(() => {
    if (U) {
      Ee.current = !1;
      return;
    }
    Ee.current && (Ee.current = !1, c === "morph" && ro(Et.current) && io(Et.current, Re.current));
  }, [U, c]), he(() => {
    (H || ce) && bt();
  }, []);
  const ht = o === "single" ? Lt : Rr(ct), fn = et ? tn ?? [] : n, Pn = Be(
    () => ie ? ie(fn, gt) : fn,
    [fn, ie, gt]
  ), We = te ? ht.trim().toUpperCase() : ht.trim(), yn = !!Ne && d && !Rt && !!We && !gc(We, fn, i);
  he(() => {
    if (!et || !U) return;
    const k = ht.trim();
    if (!k) {
      jt(null), $t(!1);
      return;
    }
    $t(!0);
    const R = ++Je.current, Z = setTimeout(() => {
      et(k).then((we) => {
        Je.current === R && (jt(we), $t(!1));
      }).catch(() => {
        Je.current === R && (jt([]), $t(!1));
      });
    }, 400);
    return () => clearTimeout(Z);
  }, [et, U, ht]);
  const Mn = Be(() => {
    const k = Pn.filter((R) => !R.hidden).map((R) => ({
      id: ze(R),
      label: R.label,
      group: R.group,
      detail: R.detail,
      icon: R.icon,
      disabled: !!R.disabled || !!(ae != null && ae.includes(ze(R))),
      fields: R.fields,
      keywords: R.keywords,
      rowClassName: R.rowClassName,
      rowStyle: R.rowStyle
    }));
    return yn && k.unshift({
      id: We,
      label: Pe ? Pe(We) : `Add “${We}”…`,
      keywords: We,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), k;
  }, [Pn, ze, ae, yn, We, Pe]), on = ne((k) => {
    const R = k.join("\0");
    if (R !== At.current) {
      if (an(k, e)) {
        At.current = R;
        return;
      }
      if (At.current = R, t(k), Ne)
        for (const Z of vc(k, n, i))
          C.current.has(Z) || (C.current.add(Z), Ne(Z));
    }
  }, [e, t, Ne, n, i]), Sr = ne((k, R) => {
    !R || !Ne || !d || n.some((Z) => ze(Z) === k) || C.current.has(k) || (C.current.add(k), Ne(k));
  }, [Ne, d, n, ze]), xe = ne((k = !0, R = !1) => {
    if (dt.current || !O.current || (Ot.current = null, R && c === "morph" && (Ee.current = !0), O.current = !1, $ || M)) return;
    if (Tt.current) {
      Tt.current = !1;
      return;
    }
    const Z = ke.current, we = te ? Z.toUpperCase() : Z, fe = new Set(I), $e = kt.current === Z && !!je.current, Fe = o === "single" ? (() => {
      if ($e && je.current) {
        const Ct = je.current[0] ?? "";
        return Ct ? !d && !fe.has(Ct) || !rn(Ct) ? e : [Ct] : d ? [] : e;
      }
      const De = we.trim();
      if (!De) return d ? [] : e;
      const nt = mn(De, n, i);
      return !d && !fe.has(nt) || !rn(nt) ? e : [nt];
    })() : (() => {
      if ($e && je.current) {
        const De = je.current, nt = [...De], Ct = Mt.current.trim();
        if (Ct) {
          const Ut = mn(Ct, n, i);
          Ut && nt.push(Ut);
        }
        const It = Array.from(new Set(nt.filter(Boolean)));
        let Bt = Pt(It, I);
        if (!d) {
          const Ut = Bt.filter((Zn) => fe.has(Zn));
          if (Ut.length === 0 && we.trim() !== "" && It.length > 0) return [...e];
          Bt = Ut;
        }
        return Ft(Bt, De);
      }
      return Ft(
        Pt(
          hc(we, n, i, e, d),
          I
        ),
        e
      );
    })();
    kt.current = null, je.current = null, Mt.current = "", Oe.current = Fe, Se(Fe), St(""), ve(!1), on(Fe), k && !oe.current && (pe == null || pe());
  }, [$, M, o, n, i, I, d, e, on, pe, c, Ft, rn, te]), In = ne((k) => {
    dt.current || (ve(k), k || xe());
  }, [xe]), Ln = ne(() => {
    if (dt.current) return;
    Ot.current = null, c === "morph" && U && (Ee.current = !0), Tt.current = !0, O.current = !1;
    const k = ft(e);
    ke.current = k, Oe.current = [...e], Se([...e]), ut(k), kt.current = k, je.current = [...e], Mt.current = "", St(""), ve(!1), be == null || be();
  }, [e, ft, be, c, U]);
  he(() => {
    var we;
    if (!U) return;
    const k = ((we = Et.current) == null ? void 0 : we.ownerDocument) ?? document, R = k.defaultView;
    if (!R) return;
    const Z = (fe) => {
      var De, nt;
      if (fe.key !== "Escape" || dt.current) return;
      const $e = k.activeElement, Fe = fe.target;
      (De = $e == null ? void 0 : $e.closest) != null && De.call($e, "[data-search-edit]") || (nt = Fe == null ? void 0 : Fe.closest) != null && nt.call(Fe, "[data-search-edit]") || (fe.preventDefault(), fe.stopImmediatePropagation(), Ln());
    };
    return R.addEventListener("keydown", Z, !0), () => R.removeEventListener("keydown", Z, !0);
  }, [U, Ln]);
  const pt = ne((k) => {
    Ot.current = null;
    const R = Pt(k, I), Z = ft(R);
    Oe.current = R, ke.current = Z, kt.current = Z, je.current = R, Mt.current = "", Se(R), Ue.current = !0, ut(Z);
  }, [I, ft]), Xn = ne((k) => {
    if (dt.current) return;
    Ot.current = null;
    const R = k.id;
    c === "morph" && (Ee.current = !0), O.current = !1;
    const Z = se(R);
    Oe.current = [R], ke.current = Z, kt.current = Z, je.current = [R], Mt.current = "", Se([R]), ut(Z), St(""), ve(!1), on([R]), oe.current || pe == null || pe();
  }, [se, on, pe, c]), wt = (k) => {
    var R, Z, we, fe, $e, Fe;
    if (!dt.current) {
      if (k.key === "Escape") {
        k.preventDefault(), Ln();
        return;
      }
      if (k.key === "Tab") {
        if (qe) {
          if (k.preventDefault(), o === "single" && U) {
            oe.current = !0;
            const De = (R = Ge.current) == null ? void 0 : R.activateHighlighted();
            if (oe.current = !1, De) {
              qe(vt.current ?? void 0);
              return;
            }
          }
          U && xe(!1, !0), qe(vt.current ?? void 0);
          return;
        }
        if (o === "single" && U) {
          oe.current = !0;
          const De = (Z = Ge.current) == null ? void 0 : Z.activateHighlighted();
          if (oe.current = !1, De) {
            pe == null || pe();
            return;
          }
        }
        U && xe(!1, !0), pe == null || pe();
        return;
      }
      if (dn && k.key === "F2" && U) {
        k.preventDefault(), k.stopPropagation(), (we = Ge.current) == null || we.focusEditHighlighted();
        return;
      }
      if (dn && k.key === "Enter" && k.altKey) {
        if (Vt(k)) {
          k.preventDefault();
          return;
        }
        if (U) {
          k.preventDefault(), k.stopPropagation(), (fe = Ge.current) == null || fe.editHighlighted();
          return;
        }
      }
      if (k.key === "ArrowDown" || k.key === "ArrowUp") {
        if (k.preventDefault(), !U) {
          bt();
          return;
        }
        ($e = Ge.current) == null || $e.moveHighlight(k.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (k.key === "Enter") {
        if (k.preventDefault(), k.stopPropagation(), Vt(k) || U && ((Fe = Ge.current) != null && Fe.activateHighlighted())) return;
        xe(!0, !0);
        return;
      }
    }
  }, Rn = (k) => {
    var we, fe;
    if (dt.current) return;
    Ot.current = null;
    const R = k.target.value, Z = ke.current;
    if (o === "multiple" && je.current && kt.current === Z) {
      const $e = je.current, Fe = ft($e), De = te ? Fe.toUpperCase() : Fe, nt = te ? R.toUpperCase() : R, Ct = mc(nt, De, $e, (It) => mn(It, n, i));
      if (Ct.usable) {
        const It = Ft(Ct.keys, $e);
        ke.current = R, ut(R), kt.current = R, je.current = It, Mt.current = Ct.query, U || (O.current = !0, Tt.current = !1, ve(!0)), an(It, Oe.current) || (Oe.current = It, Se(It), (we = Ge.current) == null || we.setSelection(It));
        return;
      }
    }
    if (kt.current = null, je.current = null, Mt.current = "", ke.current = R, ut(R), o === "single" && St(R), U || (O.current = !0, Tt.current = !1, ve(!0)), o === "multiple") {
      const $e = Ft(
        Pt(pc(te ? R.toUpperCase() : R, n, i), I),
        e
      );
      Oe.current = $e, Se($e), (fe = Ge.current) == null || fe.setSelection($e);
    }
  }, Kt = (k) => {
    var Z, we;
    if (dt.current) return;
    const R = k == null ? void 0 : k.relatedTarget;
    if (!((Z = R == null ? void 0 : R.closest) != null && Z.call(R, "[data-search-edit]") || (we = R == null ? void 0 : R.closest) != null && we.call(R, "[data-search-edit-layer]")) && O.current) {
      if (Tt.current) {
        Tt.current = !1;
        return;
      }
      xe();
    }
  }, An = ne((k) => {
    const R = vt.current ?? Re.current, Z = R ? Bn(R) : { next: [], prev: [] }, we = () => {
      var $e;
      if (o === "single" && U) {
        oe.current = !0;
        const Fe = ($e = Ge.current) == null ? void 0 : $e.activateHighlighted();
        return oe.current = !1, !!Fe;
      }
      return !1;
    };
    if (qe) {
      if (we()) {
        qe(R ?? void 0);
        return;
      }
      U && xe(!1, !0), qe(R ?? void 0);
      return;
    }
    if (we()) {
      pe == null || pe();
      const $e = k ? Z.prev[0] : Z.next[0];
      $e == null || $e.focus();
      return;
    }
    U && xe(!1, !0), pe == null || pe();
    const fe = k ? Z.prev[0] : Z.next[0];
    fe == null || fe.focus();
  }, [o, U, qe, xe, pe]), Qn = ne((k, R) => {
    const Z = _.get(k.id);
    if (!Z)
      return /* @__PURE__ */ Y(st, { children: [
        /* @__PURE__ */ l(fr, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: k.label })
      ] });
    const we = !!b && (i === "label" ? J.has(Z.label.toLowerCase()) : b.has(ze(Z))), fe = (m == null ? void 0 : m(Z)) ?? Z.badge ?? null;
    return /* @__PURE__ */ Y(st, { children: [
      g ? /* @__PURE__ */ l(st, { children: g(Z, R.checked) }) : /* @__PURE__ */ Y(st, { children: [
        Z.icon && /* @__PURE__ */ l("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Z.icon }),
        /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: Z.label }),
        fe && /* @__PURE__ */ l("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: fe }),
        p == null ? void 0 : p(Z)
      ] }),
      we && /* @__PURE__ */ l("span", { className: "shrink-0 inline-flex", title: y, "aria-label": y, children: /* @__PURE__ */ l(Eo, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [_, b, J, i, ze, m, g, p, y]), Kn = /* @__PURE__ */ l(
    dc,
    {
      ref: Ge,
      mode: "inline",
      hideTrigger: !0,
      open: U,
      onOpenChange: In,
      anchorRef: c === "morph" ? nn : G ? Ae : Et,
      items: Mn,
      groups: r,
      query: ht,
      onSelect: Xn,
      closeOnSelect: o === "single",
      selectedId: o === "single" && gt[0] !== void 0 ? mn(gt[0], n, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: gt,
        mode: "live",
        onDraftChange: pt,
        onToggle: Sr,
        onCommit: yc,
        max: F,
        disabledIds: ae,
        indicator: me,
        groupToken: ye
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Me ?? "open") === "open",
      expandableGroups: r.length > 0 && Me === "accordion",
      groupExpandMode: "single",
      renderItem: Qn,
      editRecord: dn ? (k) => {
        const R = _.get(k.id);
        return R ? a(R) : void 0;
      } : void 0,
      onEditPendingChange: tt,
      onEditExitTab: An,
      emptyTitle: Rt ? "Searching…" : Qe,
      emptyHint: Rt ? "Fetching matching records." : P,
      theme: Ke,
      panelWidth: A,
      panelMinWidth: B,
      keepAllRows: q,
      maxMenuHeight: W,
      portalTarget: Q
    }
  ), xt = c === "chip", _t = c === "wrap", Jn = !xt && !_t && G, bn = !U && !Wt, Gt = U ? ct : Wt, Nt = {
    ref: Dt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: U ? ct : xt ? e.join(", ") : Wt,
    disabled: M,
    readOnly: z,
    placeholder: "",
    onFocus: bt,
    onClick: bt,
    onChange: Rn,
    onBlur: Kt,
    onKeyDown: wt,
    autoComplete: "off",
    spellCheck: !1,
    ...dn ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, sn = ge(5, 7, re), zn = ge(9, 12, re), cn = ge(12, 14, re);
  if (c === "button") {
    const k = (fe) => wt(fe), R = U ? gt : e, Z = Si(R, n, i, u, f), we = !Z;
    return /* @__PURE__ */ Y(
      "div",
      {
        ref: Et,
        "data-picker-field": !0,
        className: `relative ${E}`,
        style: N,
        onMouseDown: (fe) => fe.stopPropagation(),
        onContextMenu: (fe) => {
          fe.preventDefault(), fe.stopPropagation();
        },
        children: [
          h ? /* @__PURE__ */ l("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: h({ values: [...R], items: n, display: Z, open: U, toggle: bt }) }) : /* @__PURE__ */ Y(
            Vn,
            {
              ref: Re,
              variant: "outline",
              theme: Ke === "dark" ? "dark" : "light",
              disabled: M,
              onClick: $ ? void 0 : () => U ? xe() : bt(),
              onKeyDown: k,
              "data-search-trigger": !0,
              "data-state": U ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": U && !xr,
              className: "w-full justify-between gap-2",
              children: [
                u === "chips" && R.length > 0 ? /* @__PURE__ */ l("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: R.map((fe) => /* @__PURE__ */ l(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: se(fe)
                  },
                  fe
                )) }) : /* @__PURE__ */ l("span", { className: `min-w-0 flex-1 truncate text-left ${we ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Z || S }),
                /* @__PURE__ */ l(Hn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Kn
        ]
      }
    );
  }
  if (c === "morph")
    return /* @__PURE__ */ l(
      ti,
      {
        expanded: U,
        collapsedWidth: ue,
        expandedWidth: D,
        rootRef: Et,
        "data-picker-field": !0,
        className: E,
        style: N,
        trigger: h ? h({ values: [...e], items: n, display: Wt, open: U, toggle: bt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ Y(
            "button",
            {
              type: "button",
              disabled: M,
              tabIndex: U ? -1 : 0,
              onClick: bt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${sn}px ${zn}px`, fontSize: cn },
              children: [
                /* @__PURE__ */ l("span", { className: `min-w-0 flex-1 truncate ${bn ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Wt || S }),
                /* @__PURE__ */ l(Hn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ Y("div", { ref: nn, className: "relative h-full", children: [
          /* @__PURE__ */ l(
            "input",
            {
              ...Nt,
              tabIndex: U ? 0 : -1,
              className: `${ur("sm")} h-full w-full`
            }
          ),
          Kn
        ] })
      }
    );
  const hn = xt ? ge(5, 7, re) : 0, Yt = xt ? ge(9, 12, re) : 0;
  return $ ? /* @__PURE__ */ l(
    "div",
    {
      ref: Et,
      "data-picker-field": !0,
      className: `relative ${xt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : _t ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${E}`,
      style: xt ? { padding: `${hn}px ${Yt}px`, fontSize: ge(12, 14, re), ...N } : N,
      children: /* @__PURE__ */ l(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Wt,
          className: xt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ Y(
    "div",
    {
      ref: Et,
      "data-picker-field": !0,
      className: `relative ${xt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : _t ? "flex min-h-[1lh] w-full" : Jn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${E}`,
      style: xt ? { padding: `${hn}px ${Yt}px`, fontSize: cn, ...N } : N,
      onMouseDown: (k) => k.stopPropagation(),
      onContextMenu: (k) => {
        k.preventDefault(), k.stopPropagation();
      },
      onAuxClick: bt,
      children: [
        xt && h ? /* @__PURE__ */ l("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: h({ values: [...e], items: n, display: Wt, open: U, toggle: bt }) }) : _t ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ Y("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ l("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Gt || S}​` }),
            /* @__PURE__ */ l(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${bn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Gt || S
              }
            ),
            /* @__PURE__ */ l(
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
        ) : Jn ? /* @__PURE__ */ l(
          "input",
          {
            ...Nt,
            placeholder: S,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ Y(st, { children: [
          u === "chips" && !U ? /* @__PURE__ */ Y("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((k) => /* @__PURE__ */ l(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: se(k)
              },
              k
            )),
            e.length === 0 && /* @__PURE__ */ l("span", { className: "italic text-[color:var(--ui-text-muted)]", children: S })
          ] }) : /* @__PURE__ */ l(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${xt ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${bn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Gt || S
            }
          ),
          /* @__PURE__ */ l(
            "input",
            {
              ...Nt,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: xt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Yt, paddingRight: Yt + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        xt && /* @__PURE__ */ l(Hn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Kn
      ]
    }
  );
}
function bc({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: i = "Filter…",
  collapsedWidth: o = 88,
  expandedWidth: c = 200,
  variant: u = "subtle",
  triggerCollapse: f = !1,
  iconWithLabel: v = !0,
  triggerReveal: h = !1,
  theme: g,
  active: a = !1,
  autoFocus: m = !1,
  onExpandedChange: p,
  stretch: b = !1,
  actions: y,
  leadingIcon: S,
  showClear: $ = !0,
  onSubmit: z,
  onCancel: M,
  cancelOnEscape: ce = !1,
  cancelOnOutside: H = !1,
  className: ee = "",
  "aria-label": te
}) {
  const [d, x] = le(m), E = T(d);
  E.current = d;
  const N = T(null), A = T(null), B = T(null), V = Kr(), q = mt(), W = ge(9, 13, q), Q = ne((P) => {
    E.current !== P && (E.current = P, x(P), p == null || p(P));
  }, [p]), G = ne((P = !1) => {
    var ie;
    Q(!1), (ie = A.current) == null || ie.blur(), P && requestAnimationFrame(() => {
      var F;
      return (F = B.current) == null ? void 0 : F.focus();
    });
  }, [Q]), X = ne(() => {
    const P = A.current;
    if (!P) return;
    P.focus({ preventScroll: !0 });
    const ie = P.value.length;
    P.setSelectionRange(ie, ie);
  }, []), ue = ne(() => {
    E.current || Do(() => Q(!0)), X();
  }, [Q, X]);
  he(() => {
    m && !E.current && Q(!0);
  }, [m, Q]), Xe(() => {
    m && d && X();
  }, [m, d, X]), he(() => {
    var F;
    if (!d) return;
    const P = ((F = N.current) == null ? void 0 : F.ownerDocument) ?? document, ie = (ae) => {
      var Me;
      const me = ae.target;
      me && ((Me = N.current) != null && Me.contains(me) || (H && (M == null || M()), G()));
    };
    return P.addEventListener("pointerdown", ie, !0), () => P.removeEventListener("pointerdown", ie, !0);
  }, [d, G, H, M]);
  const D = ne((P) => {
    var F;
    if (!d) return;
    const ie = P.relatedTarget;
    ie && ((F = N.current) != null && F.contains(ie)) || (H && (M == null || M()), G());
  }, [d, G, H, M]), Pe = ne((P) => {
    if (P.key === "Enter") {
      if (P.preventDefault(), Vt(P)) return;
      z == null || z(e), G(!0);
      return;
    }
    P.key === "Escape" && (P.preventDefault(), P.stopPropagation(), ce ? M == null || M() : t(""), G(!0));
  }, [t, G, ce, M, z, e]), Ne = r === void 0 ? /* @__PURE__ */ l(or, { className: "w-3.5 h-3.5" }) : r, pe = S === void 0 ? Ne : S, et = 8 + (((y == null ? void 0 : y.length) || 0) + ($ && e ? 1 : 0)) * (V.box + 2), Qe = (P) => /* @__PURE__ */ l(
    "span",
    {
      style: { width: V.icon, height: V.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: P
    }
  );
  return /* @__PURE__ */ l(
    ti,
    {
      expanded: d,
      collapsedWidth: o,
      expandedWidth: c,
      rootRef: N,
      shrink: !0,
      stretch: b,
      "data-morph-search": !0,
      "data-theme": g,
      "data-expanded": d ? "true" : "false",
      className: ee,
      onBlur: D,
      trigger: /* @__PURE__ */ l(
        Vn,
        {
          ref: B,
          type: "button",
          variant: u,
          size: "minimal",
          theme: g,
          icon: Ne,
          collapse: f,
          iconWithLabel: v,
          revealOnHover: h,
          active: a,
          keepLabelOnActive: !0,
          onClick: ue,
          className: `${f ? "w-auto" : "w-full"} ${b ? "justify-center" : "justify-start"} ${d ? "pointer-events-none" : ""}`,
          tabIndex: d ? -1 : 0,
          "aria-expanded": d,
          "aria-label": te || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ l("span", { className: `min-w-0 ${f ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ Y(st, { children: [
        pe && /* @__PURE__ */ l(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: W, width: V.icon, height: V.icon },
            children: Qe(pe)
          }
        ),
        /* @__PURE__ */ l(
          "input",
          {
            ref: A,
            value: e,
            onChange: (P) => t(P.target.value),
            onKeyDown: Pe,
            placeholder: i,
            "aria-label": te || i,
            tabIndex: d ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: pe ? W + V.icon + 6 : 10, paddingRight: et },
            className: `${ur("sm")} w-full`
          }
        ),
        /* @__PURE__ */ Y("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          y == null ? void 0 : y.map((P) => /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              "aria-label": P.label,
              title: P.label,
              tabIndex: d ? 0 : -1,
              onMouseDown: (ie) => ie.preventDefault(),
              onClick: () => {
                P.onClick(e, { close: () => G(!0) }), P.keepOpen || G(!0);
              },
              style: { width: V.box, height: V.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": P.key,
              children: Qe(P.icon)
            },
            P.key
          )),
          $ && e && /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: d ? 0 : -1,
              onClick: () => {
                var P;
                t(""), (P = A.current) == null || P.focus({ preventScroll: !0 });
              },
              style: { width: V.box, height: V.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ l(jn, { size: V.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function ca({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ l(fr, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: i,
  onCancel: o,
  clearOnSubmit: c = !0,
  clearOnCancel: u = !0,
  onChange: f,
  value: v,
  variant: h = "primary",
  triggerCollapse: g = !1,
  iconWithLabel: a = !0,
  ...m
}) {
  const p = (S) => {
    i == null || i(S), c && f("");
  }, b = () => {
    o == null || o(), u && f("");
  }, y = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ l(dr, { className: "w-3.5 h-3.5" }),
      onClick: p
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ l(jn, { className: "w-3.5 h-3.5" }),
      onClick: b
    }] : []
  ];
  return /* @__PURE__ */ l(
    bc,
    {
      ...m,
      value: v,
      onChange: f,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: g,
      iconWithLabel: a,
      leadingIcon: n,
      actions: y,
      showClear: !1,
      variant: h,
      onSubmit: i ? p : void 0,
      onCancel: o ? b : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function qn(e) {
  return `${e.rowKey}\0${e.colKey}`;
}
function Ar(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e.rowKeys], r = e.columns.map((u) => ({ ...u })), i = e.locked, o = new Set(n), c = new Map(r.map((u) => [u.key, u]));
  return {
    revision: e.revision,
    rowKeys: n,
    columns: r,
    ...i !== void 0 ? { locked: i } : {},
    readValue(u, f) {
      const v = qn({ rowKey: u, colKey: f });
      if (t.has(v)) return t.get(v);
      const h = o.has(u) && c.has(f) ? e.readValue(u, f) : void 0;
      return t.set(v, h), h;
    }
  };
}
function Sn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = qn(n);
    t.has(r) && t.delete(r), t.set(r, n);
  }
  return [...t.values()];
}
function co(e, t) {
  const n = (v, h, g) => ({
    rowKey: v.rowKey,
    colKey: v.colKey,
    rawValue: h,
    provenance: g
  });
  if (e.kind === "edit")
    return [n(e, e.rawValue, "edit")];
  if (e.kind === "clear")
    return Sn(e.cells.map((v) => n(v, "", "clear")));
  if (e.kind === "cut")
    return Sn(e.cells.map((v) => n(v, "", "cut")));
  if (e.kind === "fill")
    return Sn(e.cells.map((v) => n(v, e.rawValue, "fill")));
  if (e.kind === "relative")
    return Sn(e.entries.map((v) => n(v, v.rawValue, "relative")));
  if (e.values.length === 0) return [];
  const r = t.rowKeys.indexOf(e.start.rowKey), i = t.columns.findIndex((v) => v.key === e.start.colKey);
  if (r < 0 || i < 0) return [];
  const o = Math.max(...e.values.map((v) => v.length)), c = e.rows !== void 0 ? Math.max(0, Math.trunc(e.rows)) : e.values.length, u = e.cols !== void 0 ? Math.max(0, Math.trunc(e.cols)) : o;
  if (c === 0 || u === 0) return [];
  const f = [];
  for (let v = 0; v < c; v++) {
    const h = r + v;
    if (h >= t.rowKeys.length) continue;
    const g = e.values[v % e.values.length] ?? [], a = g.length || 1;
    for (let m = 0; m < u; m++) {
      const p = i + m, b = t.columns[p];
      b && f.push({
        rowKey: t.rowKeys[h],
        colKey: b.key,
        rawValue: g[m % a] ?? "",
        provenance: "paste"
      });
    }
  }
  return Sn(f);
}
function wc(e) {
  const t = e.drafts.map((c) => c.target), n = t.filter((c) => c.status === "valid"), r = t.filter((c) => c.status === "invalid"), i = t.filter((c) => c.status === "protected"), o = e.batchError === null && r.length === 0 && n.length > 0;
  return {
    kind: e.kind,
    revision: e.revision,
    targets: t,
    validTargets: n,
    invalidTargets: r,
    protectedTargets: i,
    diagnostics: e.diagnostics,
    batchError: e.batchError,
    ok: o
  };
}
function ao(e, t, n, r, i = (o) => t.readValue(o.rowKey, o.colKey)) {
  const o = new Set(t.rowKeys), c = new Map(t.columns.map((a) => [a.key, a])), u = { kind: r, revision: t.revision, drafts: [], batchError: null, diagnostics: [] }, f = Sn(e);
  for (const a of f) {
    const m = qn(a), p = i(a), b = c.get(a.colKey), y = {
      rowKey: a.rowKey,
      colKey: a.colKey,
      key: m,
      rawValue: a.rawValue,
      provenance: a.provenance,
      baseline: p,
      status: "valid"
    };
    if (!o.has(a.rowKey) || !b) {
      const z = "Cell is no longer present.";
      u.drafts.push({
        target: { ...y, status: "invalid", code: "missing-target", message: z }
      }), u.diagnostics.push({ rowKey: a.rowKey, colKey: a.colKey, code: "missing-target", message: z, rawValue: a.rawValue });
      continue;
    }
    if (t.locked) {
      u.drafts.push({
        target: { ...y, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (b.editable === !1) {
      u.drafts.push({
        target: { ...y, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (n.canEdit) {
      let z;
      try {
        z = n.canEdit(a, t);
      } catch {
        z = !1;
      }
      if (!(typeof z == "boolean" ? z : z.allowed)) {
        const ce = typeof z == "boolean" ? "protected" : z.code ?? "protected", H = typeof z == "boolean" ? "This cell is protected." : z.message ?? "This cell is protected.";
        u.drafts.push({ target: { ...y, status: "protected", code: ce, message: H } });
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
    }, $ = n.parse ? n.parse(a.rawValue, S) : { ok: !0, value: a.rawValue };
    if (!$.ok) {
      const z = $.code ?? "invalid-value";
      u.drafts.push({
        target: { ...y, status: "invalid", code: z, message: $.error }
      }), u.diagnostics.push({ rowKey: a.rowKey, colKey: a.colKey, code: z, message: $.error, rawValue: a.rawValue });
      continue;
    }
    u.drafts.push({
      target: { ...y, status: "valid", value: $.value },
      parsedEntry: { ...S, value: $.value }
    });
  }
  const v = u.drafts.flatMap((a) => a.parsedEntry ? [a.parsedEntry] : []);
  if (n.validateBatch && v.length > 0) {
    let a;
    try {
      a = n.validateBatch(v, { snapshot: t, kind: r });
    } catch (m) {
      a = { ok: !1, message: m instanceof Error ? m.message : String(m) };
    }
    if (a && !a.ok) {
      const m = a.issues ?? [];
      let p = !1;
      for (const b of m) {
        const y = b.rowKey ?? null, S = b.colKey ?? null, $ = y !== null && S !== null ? u.drafts.find((z) => z.parsedEntry && z.target.rowKey === y && z.target.colKey === S) : void 0;
        if ($ && $.parsedEntry) {
          p = !0;
          const z = b.code ?? "rejected";
          $.target.status = "invalid", $.target.code = z, $.target.message = b.message, $.parsedEntry = void 0, u.diagnostics.push({
            rowKey: $.target.rowKey,
            colKey: $.target.colKey,
            code: z,
            message: b.message,
            rawValue: $.target.rawValue
          });
        } else
          u.batchError = a.message ?? b.message;
      }
      !p && !a.message && m.length === 0 ? u.batchError = "Edit operation rejected." : !p && a.message && (u.batchError = a.message);
    }
  }
  const h = wc(u), g = u.drafts.flatMap((a) => a.parsedEntry ? [a.parsedEntry] : []);
  return n.preview && g.length > 0 && h.batchError === null && (h.preview = n.preview(h, g)), h;
}
function kc(e, t, n = {}) {
  const r = Ar(t), i = co(e, r);
  return ao(i, r, n, e.kind, (o) => r.readValue(o.rowKey, o.colKey));
}
function lo(e) {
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
function aa(e, t, n) {
  var i;
  const r = kc(e, t, n);
  return r.ok ? (n.commit(lo(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((i = r.diagnostics[0]) == null ? void 0 : i.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function Cr(e, t) {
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
function xc(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function Sc(e, t) {
  let n = Ar(e);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, c = [], u = !1, f;
  const v = () => r.size === 0 ? Cr(n.revision, o ?? "edit") : ao(
    [...r.values()],
    n,
    t,
    o ?? "edit",
    (y) => n.readValue(y.rowKey, y.colKey)
  ), h = (y) => {
    const S = [];
    for (const $ of y.targets)
      $.status !== "protected" && S.push($.key);
    return S;
  }, g = (y) => {
    var $;
    const S = h(y);
    return xc(S, c) ? c : (c = S, ($ = t.onDirtyChange) == null || $.call(t, [...S]), S);
  }, a = () => {
    for (const y of [...i]) y();
  }, m = (y) => {
    f = { ...f, ...y };
  }, p = (y = f.status, S = f.conflict) => {
    const $ = v(), z = g($);
    return m({ plan: $, status: y, conflict: S, revision: n.revision, dirtyKeys: [...z] }), a(), $;
  };
  f = {
    status: "editing",
    revision: n.revision,
    plan: Cr(n.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const b = (y) => ({
    ok: !1,
    reason: y,
    plan: f.plan,
    ...f.plan.batchError ? { error: f.plan.batchError } : {}
  });
  return {
    getState: () => f,
    subscribe(y) {
      return i.add(y), () => {
        i.delete(y);
      };
    },
    stage(y) {
      if (f.status === "committed" || f.status === "cancelled")
        throw new Error("Edit session is finished.");
      const S = co(y, n);
      for (const $ of S) {
        const z = qn($);
        r.has(z) && r.delete(z), r.set(z, $);
      }
      return o = o === null || o === y.kind ? y.kind : "mixed", p();
    },
    remove(y) {
      return f.status === "committed" || f.status === "cancelled" || !r.delete(qn(y)) ? !1 : (p(), !0);
    },
    refresh(y) {
      return f.status === "committed" || f.status === "cancelled" ? f.plan : (n = Ar(y), p("editing", null));
    },
    confirm(y) {
      var A, B;
      if (u)
        return { ok: !1, reason: "busy", plan: f.plan };
      if (f.status === "committed")
        return { ok: !1, reason: "duplicate", plan: f.plan };
      if (f.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: f.plan };
      const S = f.plan;
      if (S.invalidTargets.length > 0 || S.batchError !== null) return b("invalid");
      if (S.validTargets.length === 0) return b("empty");
      const $ = S.validTargets.map((V) => ({ rowKey: V.rowKey, colKey: V.colKey })), z = (V, q, W = $, Q) => ({
        kind: V,
        message: q,
        targets: W,
        expectedRevision: n.revision,
        ...Q !== void 0 ? { actualRevision: Q } : {}
      });
      let M, ce = !1;
      try {
        M = y ?? ((A = t.getSnapshot) == null ? void 0 : A.call(t));
      } catch {
        ce = !0;
      }
      if (!M) {
        const V = z(
          "unavailable",
          ce ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), q = f.status === "stale" && f.conflict ? f.conflict : V;
        return f = { ...f, status: "stale", conflict: q }, a(), { ok: !1, reason: "conflict", conflict: q, plan: S };
      }
      const H = new Set(M.rowKeys), ee = new Map(M.columns.map((V) => [V.key, V]));
      if (M.locked) {
        const V = z("locked", "This version is locked.", $, M.revision);
        return f = { ...f, status: "stale", conflict: V }, a(), { ok: !1, reason: "conflict", conflict: V, plan: S };
      }
      const te = [], d = [], x = [];
      for (const V of S.validTargets) {
        const q = { rowKey: V.rowKey, colKey: V.colKey }, W = ee.get(V.colKey);
        if (!H.has(V.rowKey) || !W) {
          te.push(q);
          continue;
        }
        if (W.editable === !1) {
          d.push(q);
          continue;
        }
        if (t.canEdit) {
          let G;
          try {
            G = t.canEdit(q, M);
          } catch {
            G = !1;
          }
          if (!(typeof G == "boolean" ? G : G.allowed)) {
            d.push(q);
            continue;
          }
        }
        const Q = M.readValue(V.rowKey, V.colKey);
        Object.is(Q, V.baseline) || x.push(q);
      }
      let E = null;
      if (te.length > 0 ? E = z("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", te, M.revision) : d.length > 0 ? E = z("permission", "Some target cells are no longer editable.", d, M.revision) : x.length > 0 ? E = z("baseline", "The underlying values changed since this edit began.", x, M.revision) : M.revision !== n.revision && (E = z("revision", "The grid changed since this edit began. Review the refreshed draft.", $, M.revision)), E)
        return f = { ...f, status: "stale", conflict: E }, a(), { ok: !1, reason: "conflict", conflict: E, plan: S };
      const N = lo(S);
      u = !0;
      try {
        t.commit(N);
      } catch (V) {
        u = !1;
        const q = V instanceof Error ? V.message : String(V);
        return f = { ...f, error: q }, a(), { ok: !1, reason: "commit-failed", error: q, plan: S };
      }
      return u = !1, c = [], (B = t.onDirtyChange) == null || B.call(t, []), f = {
        ...f,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, a(), { ok: !0, batch: N, plan: S };
    },
    cancel() {
      var S;
      if (f.status === "committed" || f.status === "cancelled") return;
      r.clear(), o = null;
      const y = c.length > 0;
      c = [], y && ((S = t.onDirtyChange) == null || S.call(t, [])), f = {
        status: "cancelled",
        revision: n.revision,
        plan: Cr(n.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, a();
    }
  };
}
function la(e) {
  const t = e.columns.map((d) => ({ ...d })), n = new Map(t.map((d) => [d.key, d])), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
  let f = 0, v = !1;
  const h = (d, x) => {
    var E;
    return ((E = e.getRowKey) == null ? void 0 : E.call(e, d, x)) ?? d.key ?? String(x);
  }, g = () => {
    var x;
    const d = e.getRows();
    return {
      rows: d,
      rowKeys: d.map((E, N) => h(E, N)),
      columns: t,
      locked: !!((x = e.isLocked) != null && x.call(e))
    };
  }, a = () => {
    var d;
    if (!v) {
      for (const x of [...c]) x();
      (d = e.onChange) == null || d.call(e);
    }
  }, m = () => {
    if (!e.onDirtyChange) return;
    const d = [];
    for (const x of u.values()) d.push(...x);
    e.onDirtyChange(d);
  }, p = (d, x) => e.validate ? Ro(e.validate(d, x), d) : { ok: !0, errors: {}, messages: [], value: d }, b = (d, x, E) => {
    const N = n.get(d);
    if (!N || N.editable === !1) return !1;
    if (!e.cellAccess) return !0;
    const A = e.cellAccess({ colKey: d, values: x }, E);
    return typeof A == "boolean" ? A : A.allowed;
  }, y = (d, x) => t.filter((E) => E.editable !== !1 && b(E.key, d, x)).map((E) => E.key), S = (d, x) => {
    var A;
    if (e.draftLabel) return e.draftLabel(d, x);
    const E = (A = t[0]) == null ? void 0 : A.key;
    return (E ? String(d[E] ?? "").trim() : "") || `Draft ${x + 1}`;
  }, $ = (d, x = g()) => {
    var q;
    const E = x.rows.map((W, Q) => ({
      key: x.rowKeys[Q],
      row: W
    })), N = /* @__PURE__ */ new Map(), A = [];
    for (const W of E)
      W.key !== d.key && (N.set(W.key, W.row), A.push(W.key));
    N.set(d.key, d.baselineValues), A.push(d.key);
    const B = t.map((W) => ({ key: W.key, editable: W.editable !== !1 }));
    return {
      revision: ((q = e.getRevision) == null ? void 0 : q.call(e, x, d.key, d.baselineValues)) ?? (() => {
        const W = [`locked:${x.locked ? "1" : "0"}`];
        for (const Q of B) W.push(`c:${Q.key}:${Q.editable ? "1" : "0"}`);
        for (const Q of A) {
          W.push(`r:${Q}`);
          const G = N.get(Q);
          for (const X of B) W.push(`${(G == null ? void 0 : G[X.key]) ?? ""}`);
        }
        return Lo(W);
      })(),
      rowKeys: A,
      columns: B,
      locked: x.locked,
      readValue(W, Q) {
        var G;
        return (G = N.get(W)) == null ? void 0 : G[Q];
      }
    };
  }, z = (d, x = g()) => {
    if (!x.rowKeys.includes(d.key)) return null;
    const E = d.session.getState();
    return {
      kind: "revision",
      message: "A live row now uses this draft key. Discard this draft and create a new one.",
      targets: E.plan.targets.map((N) => ({ rowKey: N.rowKey, colKey: N.colKey })),
      expectedRevision: E.revision
    };
  }, M = (d, x) => {
    const E = { ...d };
    for (const N of x)
      E[N.colKey] = typeof N.value == "string" ? N.value : String(N.rawValue ?? "");
    return E;
  }, ce = (d, x, E) => {
    var V;
    const N = ((V = e.createValues) == null ? void 0 : V.call(e, { columns: t })) ?? Object.fromEntries(t.map((q) => [q.key, ""])), A = {
      key: d,
      sequence: x,
      baselineValues: { ...N },
      currentValues: { ...N },
      insertAfterKey: E,
      touched: /* @__PURE__ */ new Set(),
      attempted: !1,
      session: null,
      createdKey: null
    }, B = Sc($(A), {
      getSnapshot: () => $(A),
      canEdit(q, W) {
        if (q.rowKey !== A.key) return { allowed: !1, code: "missing-target", message: "Draft row is no longer present." };
        if (W.locked) return { allowed: !1, code: "version-locked", message: "This version is locked." };
        const Q = n.get(q.colKey);
        if (!Q || Q.editable === !1) return { allowed: !1, code: "column-readonly", message: "This column is protected." };
        if (!e.cellAccess) return !0;
        const G = g(), X = e.cellAccess({ colKey: q.colKey, values: A.currentValues }, G);
        return X;
      },
      validateBatch(q) {
        const W = g(), Q = M(A.baselineValues, q), G = p(Q, W);
        if (G.ok) return { ok: !0 };
        const X = Object.entries(G.errors).map(([ue, D]) => ({
          rowKey: A.key,
          colKey: ue,
          code: "pending-draft-invalid",
          message: D
        }));
        return {
          ok: !1,
          message: G.messages[0],
          ...X.length > 0 ? { issues: X } : {}
        };
      },
      commit(q) {
        const W = { ...A.baselineValues };
        for (const ue of q.entries) {
          if (ue.rowKey !== A.key) continue;
          const D = ue.rawValue;
          W[ue.colKey] = typeof D == "string" ? D : String(D ?? "");
        }
        const Q = g(), G = p(W, Q);
        if (!G.ok || G.value === void 0)
          throw new Error(G.messages[0] || "Enter the draft row details.");
        const X = e.commit({
          draftKey: A.key,
          values: { ...W },
          value: G.value,
          insertAfterKey: A.insertAfterKey
        });
        A.createdKey = typeof X == "string" ? X : null, A.committedValue = G.value, A.committedValues = { ...W }, A.committedBatch = q, i.set(A.key, A.createdKey), o.set(A.key, {
          value: G.value,
          values: { ...W },
          batch: q
        });
      },
      onDirtyChange(q) {
        u.set(A.key, q), m(), a();
      }
    });
    return A.session = B, A;
  }, H = (d, x) => {
    const E = g(), N = { ...d.currentValues }, A = p(N, E), B = d.session.getState(), V = {};
    for (const [Q, G] of Object.entries(A.errors))
      (d.attempted || d.touched.has(Q)) && (V[Q] = G);
    const q = y(N, E), W = d.touched.size > 0 || Object.keys(N).some((Q) => N[Q] !== d.baselineValues[Q]);
    return {
      key: d.key,
      values: N,
      baselineValues: { ...d.baselineValues },
      insertAfterKey: d.insertAfterKey,
      touched: [...d.touched],
      attempted: d.attempted,
      validation: A,
      visibleErrors: V,
      conflict: z(d, E) ?? B.conflict,
      error: B.error,
      status: B.status,
      dirty: W,
      label: S(N, x),
      editableColKeys: q,
      firstEditableColKey: q[0] ?? null
    };
  }, ee = (d) => r.get(d);
  return {
    columns: t,
    createDraft(d) {
      var q;
      if (v || g().locked) return null;
      if (!e.allowMultiple && r.size > 0) return r.keys().next().value ?? null;
      f += 1;
      const x = ((q = e.createDraftKey) == null ? void 0 : q.call(e, f)) ?? `draft:row:${f}`, E = g(), N = /* @__PURE__ */ new Set([
        ...E.rowKeys,
        ...r.keys(),
        ...i.keys()
      ]);
      for (const W of i.values()) W && N.add(W);
      let A = x, B = 1;
      for (; N.has(A); )
        B += 1, A = `${x}:${B}`;
      const V = ce(A, f, (d == null ? void 0 : d.insertAfterKey) ?? null);
      return r.set(A, V), a(), A;
    },
    stageEdit(d, x, E) {
      const N = ee(d);
      if (!N || !n.has(x)) return null;
      const A = N.session.getState().status;
      if (A === "committed" || A === "cancelled") return null;
      const B = g();
      !B.locked && b(x, N.currentValues, B) && (N.currentValues[x] = E, N.touched.add(x));
      const V = N.session.stage({ kind: "edit", rowKey: d, colKey: x, rawValue: E });
      return a(), V;
    },
    stageEdits(d, x, E = "paste") {
      var X;
      const N = ee(d);
      if (!N) return null;
      const A = N.session.getState().status;
      if (A === "committed" || A === "cancelled") return null;
      const B = [], V = g();
      for (const ue of x)
        n.has(ue.colKey) && (!V.locked && b(ue.colKey, N.currentValues, V) && (N.currentValues[ue.colKey] = ue.rawValue, N.touched.add(ue.colKey)), B.push({ rowKey: d, colKey: ue.colKey, rawValue: ue.rawValue }));
      if (B.length === 0) return N.session.getState().plan;
      const q = ((X = B[0]) == null ? void 0 : X.rawValue) ?? "", W = B.every((ue) => ue.rawValue === q), Q = E === "fill" && W ? { kind: "fill", cells: B.map((ue) => ({ rowKey: ue.rowKey, colKey: ue.colKey })), rawValue: q } : { kind: "relative", entries: B }, G = N.session.stage(Q);
      return a(), G;
    },
    removeEdit(d, x) {
      const E = ee(d);
      return !E || !E.session.remove({ rowKey: d, colKey: x }) ? !1 : (Object.prototype.hasOwnProperty.call(E.baselineValues, x) ? E.currentValues[x] = E.baselineValues[x] : delete E.currentValues[x], E.touched.delete(x), a(), !0);
    },
    confirm(d) {
      const x = ee(d);
      if (!x)
        return {
          ok: !1,
          draftKey: d,
          reason: "missing-draft",
          plan: { kind: "edit", revision: "", targets: [], validTargets: [], invalidTargets: [], protectedTargets: [], diagnostics: [], batchError: null, ok: !1 }
        };
      const E = g(), N = z(x, E);
      if (N) {
        x.attempted = !0;
        const q = x.session.getState();
        return a(), {
          ok: !1,
          draftKey: d,
          reason: "conflict",
          plan: q.plan,
          conflict: N
        };
      }
      const A = x.session.confirm($(x, E));
      if (!A.ok) {
        x.attempted = !0, a();
        const q = A;
        return {
          ok: !1,
          draftKey: d,
          reason: q.reason,
          plan: q.plan,
          ...q.conflict ? { conflict: q.conflict } : {},
          ...q.error ? { error: q.error } : {}
        };
      }
      const B = o.get(d), V = x.createdKey;
      return r.delete(d), u.delete(d), m(), a(), {
        ok: !0,
        draftKey: d,
        rowKey: V,
        value: (B == null ? void 0 : B.value) ?? void 0,
        values: (B == null ? void 0 : B.values) ?? { ...x.currentValues },
        batch: (B == null ? void 0 : B.batch) ?? A.batch,
        plan: A.plan
      };
    },
    refresh(d) {
      const x = ee(d);
      if (!x) return null;
      const E = x.session.refresh($(x));
      return x.attempted = !1, a(), E;
    },
    discard(d) {
      const x = ee(d);
      return x ? (x.session.cancel(), r.delete(d), u.delete(d), m(), a(), !0) : !1;
    },
    discardAll() {
      for (const d of r.values()) d.session.cancel();
      r.clear(), u.clear(), m(), a();
    },
    getDrafts() {
      return [...r.values()].map((d, x) => H(d, x));
    },
    getDraft(d) {
      const x = ee(d);
      if (!x) return null;
      const E = [...r.keys()].indexOf(d);
      return H(x, E);
    },
    getDisplayRows(d) {
      const x = d ?? e.getRows();
      return Io({
        rows: x,
        ...e.getRowKey ? { getRowKey: e.getRowKey } : {},
        drafts: [...r.values()].map((E) => ({
          key: E.key,
          values: { ...E.currentValues },
          insertAfterKey: E.insertAfterKey
        }))
      });
    },
    hasDirtyDrafts() {
      return [...r.values()].some((d) => d.touched.size > 0 || Object.keys(d.currentValues).some((E) => d.currentValues[E] !== d.baselineValues[E]) || d.session.getState().dirtyKeys.length > 0);
    },
    getDirtyKeys() {
      const d = [];
      for (const x of r.values()) d.push(...x.session.getState().dirtyKeys);
      return d;
    },
    getCreatedKey(d) {
      return i.get(d) ?? null;
    },
    isDraftKey(d) {
      return r.has(d);
    },
    subscribe(d) {
      return c.add(d), () => {
        c.delete(d);
      };
    },
    dispose() {
      if (!v) {
        for (const d of r.values()) d.session.cancel();
        r.clear(), u.clear(), c.clear(), v = !0, m();
      }
    }
  };
}
const ua = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: i,
  id: o,
  buttonRef: c,
  className: u = ""
}) => {
  const { box: f, icon: v } = Kr();
  return /* @__PURE__ */ l(
    "button",
    {
      ref: c,
      id: o,
      type: "button",
      "aria-expanded": e,
      "aria-controls": e ? t : void 0,
      "aria-label": `${e ? "Collapse" : "Expand"} ${n}`,
      "data-row-disclosure": "",
      "data-testid": i,
      onClick: (h) => {
        h.stopPropagation(), r();
      },
      style: { width: f, height: f },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${u}`,
      children: e ? /* @__PURE__ */ l(Hn, { width: v, height: v, "aria-hidden": "true" }) : /* @__PURE__ */ l(Pr, { width: v, height: v, "aria-hidden": "true" })
    }
  );
};
export {
  On as $,
  Gn as A,
  Vt as B,
  Uc as C,
  it as D,
  Kr as E,
  mt as F,
  qs as G,
  Pi as H,
  Mc as I,
  ge as J,
  ur as K,
  os as L,
  bc as M,
  Oi as N,
  Fc as O,
  sa as P,
  _c as Q,
  ua as R,
  dc as S,
  hi as T,
  qt as U,
  gr as V,
  es as W,
  Dn as X,
  Fi as Y,
  Ht as Z,
  jo as _,
  mr as a,
  kc as a$,
  oa as a0,
  Wc as a1,
  Ac as a2,
  zc as a3,
  Gi as a4,
  jc as a5,
  Ss as a6,
  Qr as a7,
  yr as a8,
  un as a9,
  ss as aA,
  ic as aB,
  Yo as aC,
  aa as aD,
  sc as aE,
  ps as aF,
  Sc as aG,
  qn as aH,
  Si as aI,
  Qo as aJ,
  Ti as aK,
  Hc as aL,
  mi as aM,
  gc as aN,
  Ic as aO,
  Rr as aP,
  ac as aQ,
  _i as aR,
  Mi as aS,
  co as aT,
  Pt as aU,
  En as aV,
  cc as aW,
  pc as aX,
  ln as aY,
  so as aZ,
  fc as a_,
  wr as aa,
  zs as ab,
  Yr as ac,
  Hs as ad,
  Fs as ae,
  Vn as af,
  Yc as ag,
  _s as ah,
  Qi as ai,
  Jc as aj,
  ts as ak,
  jr as al,
  Or as am,
  eo as an,
  Wi as ao,
  Bc as ap,
  lr as aq,
  ji as ar,
  Yi as as,
  Ur as at,
  Gc as au,
  Vc as av,
  qc as aw,
  Fr as ax,
  lo as ay,
  lc as az,
  ca as b,
  Go as b0,
  Wo as b1,
  mn as b2,
  xi as b3,
  oc as b4,
  Xo as b5,
  an as b6,
  oo as b7,
  Lc as b8,
  pi as b9,
  hs as ba,
  vc as bb,
  Rc as bc,
  vr as bd,
  Oc as be,
  Gr as bf,
  Xr as bg,
  Rs as bh,
  Hr as bi,
  Bi as bj,
  qi as bk,
  ms as bl,
  Uo as bm,
  pr as c,
  Zc as d,
  ia as e,
  ra as f,
  na as g,
  Xc as h,
  ta as i,
  Qc as j,
  Kc as k,
  js as l,
  Bs as m,
  Vs as n,
  Js as o,
  tc as p,
  la as q,
  ea as r,
  Ys as s,
  Us as t,
  gn as u,
  Xs as v,
  Qs as w,
  Gs as x,
  no as y,
  _r as z
};
