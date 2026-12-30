"use client";
var go = Object.defineProperty;
var vo = (e, t, n) => t in e ? go(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var nr = (e, t, n) => vo(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as l, jsxs as j, Fragment as st } from "react/jsx-runtime";
import Jt, { useState as le, useEffect as fe, useRef as D, useContext as Zt, createContext as en, useCallback as ee, useLayoutEffect as Xe, useMemo as Be, useId as Ei, useImperativeHandle as yo } from "react";
import * as Ve from "@radix-ui/react-dropdown-menu";
import { Minus as bo, Check as dr, Search as or, X as jn, Pencil as wo, CopyPlus as xo, Trash2 as di, RotateCcw as ko, Plus as fr, ChevronRight as Pr, ChevronLeft as So, ChevronDown as Hn, Info as $o, Anchor as Eo } from "lucide-react";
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
  return fe(() => {
    const t = () => e((n) => n + 1);
    return _n.add(t), () => {
      _n.delete(t);
    };
  }, []), it && hr > 0;
}
function mt() {
  const [, e] = le(0);
  return fe(() => {
    const t = () => e((n) => n + 1);
    return _n.add(t), () => {
      _n.delete(t);
    };
  }, []), hr;
}
function me(e, t, n) {
  return it ? Math.round(e + (t - e) * n) : e;
}
function On(e, t) {
  const n = mt();
  return it && n > 0 ? {
    padding: `${me(e.py, t.py, n)}px ${me(e.px, t.px, n)}px`,
    fontSize: `${me(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
function Kr() {
  const e = mt(), t = it && e > 0;
  return {
    box: t ? me(28, 36, e) : 20,
    icon: t ? me(16, 20, e) : 14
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
  const [, e] = le(0), t = D($n);
  return fe(() => {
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
    const d = c.target;
    if (!d || !d.isConnected) return;
    if (d instanceof HTMLInputElement && o.has(d.type)) {
      try {
        d.showPicker();
      } catch {
      }
      return;
    }
    const v = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    v[i] = !0, r = { x: c.clientX, y: c.clientY, time: Date.now() }, d.dispatchEvent(v);
  }, !0), window.addEventListener("click", (c) => {
    c[i] || r && Date.now() - r.time < 1e3 && Math.hypot(c.clientX - r.x, c.clientY - r.y) < 12 && (c.preventDefault(), c.stopPropagation());
  }, !0);
}
function Hc() {
  return sr;
}
function Oc() {
  const [, e] = le(0);
  return fe(() => {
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
    const d = Oo(u.target);
    t.pointer = d ? n(d) : null;
  }, i = (u) => {
    const d = u.target;
    Ht(d) && d !== e.body && (t.lastRestore = null, t.focused = n(d));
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
  const n = Wn(e), r = (p) => Ht(p) && Ht(t) && t.contains(p), i = Ht(e.activeElement) && !r(e.activeElement) ? e.activeElement : null, o = i && Qt(i) ? i : null, c = i ? ((g = n.focused) == null ? void 0 : g.el) === i ? n.focused.seq : ((a = n.pointer) == null ? void 0 : a.el) === i ? n.pointer.seq : 0 : 0, u = [n.pointer, n.focused].filter((p) => !!p && !r(p.el)).sort((p, h) => h.seq - p.seq)[0];
  let d = null, v = [], f = [];
  return u && u.seq > c ? Qt(u.el) ? (d = u.el, { next: v, prev: f } = Bn(d)) : (v = u.next, f = u.prev) : o ? (d = o, { next: v, prev: f } = Bn(d)) : u && (v = u.next, f = u.prev), { doc: e, opener: d, next: v, prev: f, openSeq: ++n.openSeq };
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
  const d = Array.from(n.querySelectorAll(Ao)).filter((a) => Ht(a) && a.getAttribute("data-state") === "open" && !!a.ownerDocument && a.ownerDocument === n), v = d[d.length - 1] ?? null;
  if (v) {
    const a = Array.from(v.querySelectorAll(Lr)).find(Qt) ?? null;
    if (pn(a, n)) return u(a);
    if (Qt(v) && pn(v, n)) return u(v);
  }
  const f = n.querySelector('main, [role="main"]');
  if (Ht(f) && Qt(f)) {
    if (pn(f, n)) return u(f);
    const a = f.hasAttribute("tabindex");
    a || f.setAttribute("tabindex", "-1");
    let p = !1;
    try {
      f.focus(), p = n.activeElement === f;
    } catch {
      p = !1;
    }
    if (p)
      return a || f.addEventListener("blur", () => f.removeAttribute("tabindex"), { once: !0 }), u(f);
    a || f.removeAttribute("tabindex");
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
  const t = D(null), [n, r] = le(!1), i = D(null), o = D(0), c = ee((h) => {
    if (e.ref && (e.ref.current = h), h) {
      o.current = 0, t.current = h;
      const S = h.getBoundingClientRect();
      (S.width > 0 || S.height > 0) && (i.current = { left: S.left, top: S.top, width: S.width, height: S.height }), r(!0);
      return;
    }
    const w = t.current, b = ++o.current;
    queueMicrotask(() => {
      b === o.current && t.current === w && (t.current = null, r(!1), !(!w || !e.cloneOnUnmount || !d.current) && w.style.visibility !== "hidden" && En(a.current) && Yo(w, f.current, i.current));
    });
  }, []), u = ee(() => {
    const h = t.current;
    if (!h || getComputedStyle(h).transform !== "none") return;
    const w = h.getBoundingClientRect();
    (w.width > 0 || w.height > 0) && (i.current = { left: w.left, top: w.top, width: w.width, height: w.height });
  }, []), d = D(e.visible);
  d.current = e.visible;
  const v = D(e.visible), f = D(e.anchor ?? null);
  f.current = e.anchor ?? null;
  const g = D(e.onClosed);
  g.current = e.onClosed;
  const a = D(e.morph !== !1);
  a.current = e.morph !== !1;
  const p = D(0);
  return Xe(() => {
    if (!n || !d.current || !En(a.current)) return;
    const h = t.current;
    h && Wo(p, h, f.current);
  }, [n, e.visible]), fe(() => {
    if (!n || !d.current) return;
    let h = 0;
    const w = () => {
      h = 0, u(), h = requestAnimationFrame(w);
    };
    return h = requestAnimationFrame(w), () => {
      h && cancelAnimationFrame(h);
    };
  }, [n, u]), Xe(() => {
    var b;
    const h = v.current;
    if (v.current = e.visible, e.visible || !h) return;
    const w = t.current;
    if (!w || !En(a.current)) {
      (b = g.current) == null || b.call(g);
      return;
    }
    Go(p, w, f.current, () => {
      var S;
      return (S = g.current) == null ? void 0 : S.call(g);
    });
  }, [e.visible]), fe(() => {
    if (!n || !d.current) return;
    const h = (w) => {
      const b = t.current;
      b && b.contains(w.target) && w.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", h, { capture: !0 }), () => document.removeEventListener("wheel", h, { capture: !0 });
  }, [n]), fe(() => {
    if (!n || !d.current) return;
    const h = (w) => {
      const b = t.current;
      b && b.contains(w.target) && w.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", h, { capture: !0 }), () => document.removeEventListener("touchmove", h, { capture: !0 });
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
  }, o = Math.max(e.x, i.x), c = Math.max(e.y, i.y), u = Math.min(e.x + e.width, i.x + i.width), d = Math.min(e.y + e.height, i.y + i.height), v = {
    x: o,
    y: c,
    width: Math.max(0, u - o),
    height: Math.max(0, d - c)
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
    const u = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (d) => setTimeout(() => d(Date.now()), 0);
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
  minHeight: d = 32,
  onPosition: v
}) {
  const f = Pi(), g = D(f);
  g.current = f;
  const a = D(v);
  a.current = v, Xe(() => {
    if (!n) return;
    let p = 0, h = !1;
    const w = () => {
      p || (p = requestAnimationFrame(b));
    }, b = () => {
      if (p = 0, h) return;
      const se = g.current, y = e.current, m = t.current;
      if (!se || !y || !m || !m.isConnected) return;
      const T = (r == null ? void 0 : r.current) ?? m, E = Dn(se).usable, I = u ?? Number.POSITIVE_INFINITY, G = Math.min(d, I), te = Math.max(0, m.offsetHeight - T.offsetHeight), O = Math.max(G, Math.ceil(T.scrollHeight + te)), Y = Math.min(O, I);
      m.style.maxHeight = `${Y}px`;
      let U = Y;
      const X = i == null ? void 0 : i.current;
      To(X ? {
        getBoundingClientRect: () => ({
          left: X.left,
          top: X.top,
          width: X.width,
          height: X.height,
          right: X.left + X.width,
          bottom: X.top + X.height,
          x: X.left,
          y: X.top,
          toJSON: () => {
          }
        })
      } : y, m, {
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
            apply({ availableHeight: V }) {
              U = Math.max(G, Math.floor(Math.min(I, V))), m.style.maxHeight = `${U}px`;
            }
          })
        ]
      }).then(({ x: V, y: ye, placement: N }) => {
        h || !Number.isFinite(V) || !Number.isFinite(ye) || a.current({
          top: Math.round(ye),
          left: Math.round(V),
          maxH: U,
          side: N.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    b();
    const S = g.current, $ = (S == null ? void 0 : S.document) ?? null, H = (se) => {
      const y = se ?? (S ? Dn(S) : null);
      y && y.scale > 1 || w();
    }, M = (se) => {
      var m, T;
      const y = se.target;
      y && ((m = t.current) != null && m.contains(y) || (T = r == null ? void 0 : r.current) != null && T.contains(y)) || w();
    }, oe = S ? es(S, H) : () => {
    };
    $ == null || $.addEventListener("scroll", M, { capture: !0, passive: !0 });
    let z = null;
    return typeof ResizeObserver < "u" && (z = new ResizeObserver(() => w()), e.current && z.observe(e.current), t.current && z.observe(t.current), r != null && r.current && z.observe(r.current)), () => {
      h = !0, p && cancelAnimationFrame(p), oe(), $ == null || $.removeEventListener("scroll", M, { capture: !0 }), z == null || z.disconnect();
    };
  }, [n, e, t, r, i, o, c, u, d]);
}
const ns = 14, rs = 900, Ai = 1e3;
let kn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  kn = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const is = 12;
function Ki(e, t) {
  const n = Date.now() - kn.at < Ai, r = Math.hypot(t.clientX - kn.x, t.clientY - kn.y) <= is, i = !!kn.target && e.contains(kn.target);
  return it && n && r && !i;
}
function zi() {
  const e = D(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    e.current = !!i && Ki(i, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function vr(e, t = !1) {
  const n = zi(), r = D(null), i = D(0), o = (f, g, a) => {
    let p = 0;
    const h = () => {
      f.removeEventListener("click", w, !0), f.removeEventListener("pointerdown", b, !0), p && window.clearTimeout(p);
    }, w = (S) => {
      if (Math.hypot(S.clientX - g, S.clientY - a) > 14) {
        h();
        return;
      }
      S.preventDefault(), S.stopImmediatePropagation(), h();
    }, b = () => h();
    f.addEventListener("click", w, !0), f.addEventListener("pointerdown", b, !0), p = window.setTimeout(h, 600);
  }, c = (f) => {
    !it || t || f.pointerType !== "touch" || (r.current = { x: f.clientX, y: f.clientY, t: Date.now(), doc: f.currentTarget.ownerDocument });
  }, u = (f) => {
    if (!it || t || f.pointerType !== "touch") return;
    const g = r.current;
    if (r.current = null, !g) return;
    if (Math.hypot(f.clientX - g.x, f.clientY - g.y) > ns) {
      o(g.doc, f.clientX, f.clientY);
      return;
    }
    if (Date.now() - g.t > rs) return;
    i.current = Date.now();
    const a = f.currentTarget;
    e(), a.click(), o(g.doc, f.clientX, f.clientY);
  }, d = () => {
    r.current = null;
  }, v = () => Date.now() - i.current < Ai;
  return {
    onPointerDown: c,
    onPointerUp: u,
    onPointerCancel: d,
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
  const u = gn(), d = Oi({ mode: e, accent: t, surface: n, context: r }, u);
  return /* @__PURE__ */ l(Fi, { theme: d, children: /* @__PURE__ */ l(
    "div",
    {
      "data-mode": d.mode,
      "data-accent": d.accent,
      "data-surface": d.surface,
      "data-context": d.context,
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
  var b;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((b = r.visualViewport) == null ? void 0 : b.scale) == "number" && r.visualViewport.scale > 1) return;
  const i = n ?? us(e);
  if (!i || !i.contains(e)) return;
  const o = cs(i), c = ls(e, i), u = () => c ? o.top : as(i, o.top, o.bottom, e);
  if (t === "center") {
    const S = e.getBoundingClientRect();
    i.scrollTop += S.top + S.height / 2 - (o.top + (o.bottom - o.top) / 2);
    for (let $ = 0; $ < 3; $++) {
      const H = e.getBoundingClientRect(), M = u();
      if (H.top < M - 0.5) i.scrollTop -= M - H.top;
      else if (H.bottom > o.bottom + 0.5) i.scrollTop += H.bottom - o.bottom;
      else break;
    }
    return;
  }
  const d = getComputedStyle(e), v = parseFloat(d.scrollMarginBlockStart || d.scrollMarginTop || "0") || 0, f = parseFloat(d.scrollMarginBlockEnd || d.scrollMarginBottom || "0") || 0, g = () => ({ r: e.getBoundingClientRect(), occluded: u() }), { r: a, occluded: p } = g(), h = !!c && a.top <= o.top + 1 && a.bottom > o.top;
  let w = 0;
  if (!h && a.top - v < p)
    w = a.top - (p + v);
  else if (a.bottom + f > o.bottom) {
    w = a.bottom + f - o.bottom;
    const S = a.height + v + f <= o.bottom - p, $ = p + (S ? v : 0);
    a.top - w < $ && (w = a.top - $);
  }
  if (w !== 0) {
    i.scrollTop += w;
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
  const o = D(!1), c = D(!1), u = D(!1), d = D({ row: t, scroller: r, block: n });
  d.current = { row: t, scroller: r, block: n };
  const v = ee(() => {
    o.current = !0;
  }, []);
  return Xe(() => {
    if (!e) {
      c.current = !1, u.current = !1, o.current = !1;
      return;
    }
    if (c.current) return;
    c.current = !0;
    const { row: f, scroller: g, block: a } = d.current, p = f();
    p && (un(p, a, (g == null ? void 0 : g()) ?? null), u.current = !0);
  }, [e]), fe(() => {
    if (!e || i !== !0 || !u.current) return;
    const f = requestAnimationFrame(() => {
      if (!u.current || (u.current = !1, o.current)) return;
      const { row: g, scroller: a } = d.current;
      un(g(), "nearest", (a == null ? void 0 : a()) ?? null);
    });
    return () => cancelAnimationFrame(f);
  }, [e, i]), { engagedRef: o, engage: v };
}
const Vi = "[data-sticky-header]";
function ds(e) {
  const t = e.querySelectorAll(Vi);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), i = e.scrollTop > 0;
  let o = null;
  for (const c of t) {
    const u = getComputedStyle(c), d = r + (parseFloat(u.top) || 0), v = c.getBoundingClientRect();
    i && u.position === "sticky" && v.width > 0 && v.height > 0 && v.top <= d + 1 ? (o && o.removeAttribute("data-stuck"), o = c) : c.removeAttribute("data-stuck");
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
  const u = new Set(r), d = new Set(i.disabledIds ?? []), v = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), f = Pt([...c], r).filter((g) => u.has(g) && !o.includes(g) && !d.has(g)).slice(0, v);
  return f.length === 0 ? o : Pt([...o, ...f], r);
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
    onChange: d,
    onCommit: v,
    onToggle: f,
    onDraftChange: g
  } = e, [a, p] = le(() => Pt(n, r)), h = Be(() => new Set(c ?? []), [c]), w = Be(() => new Set(a), [a]), b = o !== void 0 && a.length >= o, S = !an(a, n), $ = ee((T) => {
    if (h.has(T)) return;
    const E = w.has(T), I = hs(a, T, r, { max: o, disabledIds: c });
    an(I, a) || (p(I), g == null || g(I), f == null || f(T, !E));
  }, [a, w, h, r, o, c, f, g]), H = ee((T) => {
    const E = T.filter((te) => !h.has(te)), I = mi(a, E), G = pi(a, E, I !== "all", r, { max: o, disabledIds: c });
    an(G, a) || (p(G), g == null || g(G));
  }, [a, h, r, o, c, g]), M = ee((T, E = i ?? r) => {
    const I = pi(a, E, T, r, { max: o, disabledIds: c });
    an(I, a) || (p(I), g == null || g(I));
  }, [a, i, r, o, c, g]), oe = ee(() => {
    a.length !== 0 && (p([]), g == null || g([]));
  }, [a, g]), z = ee((T) => {
    p(Pt(T ?? n, r));
  }, [n, r]), se = ee(() => !v || an(a, n) ? !1 : (v(Pt(a, r)), !0), [v, a, n, r]), y = ee(() => !d || an(a, n) ? !1 : (d(Pt(a, r)), !0), [d, a, n, r]), m = ee((T) => mi(a, T), [a]);
  return {
    mode: t,
    indicator: u,
    draft: a,
    count: a.length,
    max: o,
    atMax: b,
    dirty: S,
    hiddenCount: ps(a, r, i),
    isSelected: (T) => w.has(T),
    isDisabled: (T) => h.has(T),
    canToggle: (T) => !h.has(T) && (w.has(T) || !b),
    toggle: $,
    toggleGroup: H,
    setAll: M,
    clear: oe,
    reset: z,
    commit: se,
    flush: y,
    cancel: z,
    groupState: m
  };
}
const ji = en(null), ms = () => Zt(ji), Wi = fs;
function Gi({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ l(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ j("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ l("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ l("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ j("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ l("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ l("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ l("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ l("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function Wc({ checked: e, onChange: t, disabled: n = !1, label: r, id: i, className: o = "", labelClassName: c = "", theme: u, variant: d = "pill", tone: v = "accent", block: f = !1 }) {
  const g = d !== "plain", a = mt(), p = me(16, 20, a), h = me(12, 14, a), w = me(12, 14, a), b = me(12, 16, a), S = me(10, 12, a), $ = me(8, 10, a);
  return /* @__PURE__ */ j(
    "label",
    {
      className: `ui-press ui-checkbox ${g ? "ui-checkbox-pill rounded-lg" : ""} ${v === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${o}`,
      style: { display: f ? "flex" : "inline-flex", alignItems: "center", gap: $, padding: g ? `${S}px ${b}px` : void 0 },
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
        g ? /* @__PURE__ */ l(Gi, { checked: e, size: p, tone: v }) : /* @__PURE__ */ l("span", { className: "ui-checkbox-box", style: { width: p, height: p }, "aria-hidden": !0, children: e && /* @__PURE__ */ l("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: h, height: h }, "aria-hidden": !0, children: /* @__PURE__ */ l("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ l("span", { className: `ui-checkbox-label ${c}`, style: { fontSize: w }, children: r })
      ]
    }
  );
}
const gi = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", gs = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", vs = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", ys = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", bs = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", ws = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", xs = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function ks(e) {
  if (!Jt.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Ss({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: i = 6, reserve: o, roll: c = "up", coarseReveal: u = !1, children: d }) {
  const v = !!e, f = u && it, g = f ? " delay-200" : "", a = f ? bs : gs, p = f ? ws : vs, h = f ? xs : ys, w = v && !n, b = !!t, S = r || !b, $ = !w || b && !r, H = ks(e), [M, oe] = le({ sig: H, node: e }), [z, se] = le(null);
  H !== M.sig && (oe({ sig: H, node: e }), se(M.node)), fe(() => {
    if (z == null) return;
    const m = window.setTimeout(() => se(null), 200);
    return () => window.clearTimeout(m);
  }, [z]);
  const y = z == null ? e : /* @__PURE__ */ j("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ l("span", { "aria-hidden": !0, className: `ui-icon-roll-out${c === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: z }, `out:${M.sig}`),
    /* @__PURE__ */ l("span", { className: `ui-icon-roll-in${c === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${H}`)
  ] });
  return v ? /* @__PURE__ */ j(st, { children: [
    w ? /* @__PURE__ */ l("span", { "data-kit-icon": !0, className: `grid min-w-0 ${gi}${g} ${$ ? `grid-cols-[1fr] ${p}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ l("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: y }) }) : /* @__PURE__ */ l("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: y }),
    /* @__PURE__ */ l("span", { "data-kit-label": !0, className: `grid min-w-0 ${gi}${g} ${S ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${a}`}`, children: /* @__PURE__ */ l("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ l(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${S ? "opacity-100" : `opacity-0 ${h}`} ${w ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${f ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${S ? "pl-0!" : ""}` : ""}`,
        style: w ? { "--kit-collapse-gap": `${i}px` } : { paddingLeft: i },
        children: o ? /* @__PURE__ */ j("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ l("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: o }),
          /* @__PURE__ */ l("span", { className: "col-start-1 row-start-1", children: d })
        ] }) : d
      }
    ) }) })
  ] }) : /* @__PURE__ */ l(st, { children: d });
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
  keepLabelOnActive: d = !1,
  reserveLabel: v,
  iconRoll: f = "up",
  icon: g,
  collapse: a = !1,
  iconWithLabel: p = !0,
  touchReveal: h = !0,
  className: w = "",
  type: b = "button",
  children: S,
  onClick: $,
  onPointerDown: H,
  onPointerUp: M,
  onPointerCancel: oe,
  disabled: z,
  ...se
}) {
  const y = gn(), m = t ?? (y == null ? void 0 : y.mode) ?? "light", T = n ?? ss(y), E = On({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), I = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), G = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), te = "", O = "", Y = `${u ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, U = "rounded", X = "rounded-[var(--ui-radius-btn)]", Q = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, V = {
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
  }, ye = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, N = {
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
  }, Pe = { base: `${O} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ne = {
    light: {
      subtle: { base: `${te} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${O} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${te} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${te} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${te} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${O} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Pe,
      outline: {
        base: `${te} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${te} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, he = se["data-state"] === "open", be = Ne[m][e], qe = e === "primary" || e === "solid" ? I : e.startsWith("tab") ? G : E, et = it ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Qe = me(6, 8, mt()), P = me(28, 40, mt()), re = T === "emerald" ? "emerald" : T ? "blue" : null, _ = n === "emerald" ? "emerald" : n ? "blue" : (y == null ? void 0 : y.identityAccent) ?? "zinc", ae = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", pe = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Me;
  if (e === "tab") {
    const ne = Q[m];
    Me = `${U} ${r ? re ? V[re].active : ne.active : re ? V[re][m === "light" ? "inactiveLight" : "inactiveDark"] : ne.inactive}`;
  } else if (e === "tab-header") {
    const ne = re ? r ? N[re].active : N[re].inactive : r ? ye.active : ye.inactive;
    Me = `${U} ${ne} ${he ? re ? N[re].open : ye.open : ""}`;
  } else
    Me = `${X} ${be.base} ${he ? be.open : ""}`, r && (Me = `${Me} ${i === "neutral" ? ae : pe[i]}`);
  const ve = !!g && !o, lt = o ? { width: P, height: P, padding: 0, gap: 0 } : c === "minimal" ? { ...et, gap: ve ? 0 : Qe } : { ...qe, gap: ve ? 0 : Qe }, Ke = vr(() => {
  }, z);
  return /* @__PURE__ */ l(
    "button",
    {
      type: b,
      "data-mode": m,
      "data-accent": y == null ? void 0 : y.accent,
      "data-surface": y == null ? void 0 : y.surface,
      "data-identity-accent": _,
      className: `${Y} ${o ? "justify-center" : ""} ${ve ? "group" : ""} ${Me} ${w}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: lt,
      disabled: z,
      onPointerDown: (ne) => {
        Ke.onPointerDown(ne), H == null || H(ne);
      },
      onPointerUp: (ne) => {
        Ke.onPointerUp(ne), M == null || M(ne);
      },
      onPointerCancel: (ne) => {
        Ke.onPointerCancel(), oe == null || oe(ne);
      },
      onClick: (ne) => $ == null ? void 0 : $(ne),
      ...se,
      children: o ? S : /* @__PURE__ */ l(
        Ss,
        {
          icon: g,
          collapse: a,
          iconWithLabel: p,
          coarseReveal: h,
          active: r && (e.startsWith("tab") || d),
          gap: Qe,
          reserve: v,
          roll: f,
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
  const c = mt(), u = i ?? me(14, 18, c);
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
  const d = mt(), v = me(10, 14, d), f = me(6, 9, d), g = me(11, 13, d), a = c === "light" ? "light" : "dark", p = c === "emerald" ? "emerald" : c === "blue" ? !0 : void 0, h = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ j(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${u}`,
      style: {
        padding: `${f}px ${v}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ j(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: g },
            children: [
              h,
              n > 0 && /* @__PURE__ */ j("span", { className: "text-[color:var(--ui-text-faint)]", children: [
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
            cloud: p,
            onMouseDown: (w) => w.preventDefault(),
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
            cloud: p,
            onMouseDown: (w) => w.preventDefault(),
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
  fe(() => {
    if (e)
      return Ds(e), () => Ts(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  fe(() => {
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
    padding: `${me(8, 12, e)}px ${me(12, 16, e)}px`,
    fontSize: `${me(12, 14, e)}px`,
    lineHeight: `${me(18, 22, e)}px`
  };
}
function Ms() {
  const e = mt();
  return {
    paddingLeft: `${me(12, 16, e) + me(10, 14, e)}px`
  };
}
function Ji() {
  const e = mt();
  return {
    padding: `${me(6, 9, e)}px ${me(12, 16, e)}px ${me(2, 3, e)}px`,
    fontSize: `${me(10, 11, e)}px`,
    lineHeight: `${me(14, 16, e)}px`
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
  const t = D([]), [n, r] = le(-1), [i, o] = le(!1), [c, u] = le(0), d = ee((h) => (t.current = [...t.current, h], u((w) => w + 1), () => {
    t.current = t.current.filter((w) => w !== h), u((w) => w + 1);
  }), []), v = D(-1), f = D(!1), g = ee((h, w) => {
    const b = w === "pointer";
    v.current === h && f.current === b || (v.current = h, f.current = b, r(h), o(b));
  }, []), a = ee(() => {
    f.current && (f.current = !1, v.current = -1, o(!1), r(-1));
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
    register: d,
    setHighlighted: g,
    pointerLeave: a
  }), [n, i, c, d, g, a, e]);
}
function zs(e) {
  const t = Xr(), n = D(t);
  n.current = t;
  const r = D(null);
  fe(() => {
    var v, f;
    const d = { label: e.label(), activate: e.activate, group: ((v = e.group) == null ? void 0 : v.trim()) || void 0, itemId: e.itemId };
    return r.current = d, (f = n.current) == null ? void 0 : f.register(d);
  }, []);
  const i = t && r.current ? t.items.indexOf(r.current) : -1, o = !!t && !e.disabled && i >= 0 && i === t.highlightedIndex;
  return { api: t, myIndex: i, highlighted: o, setPointer: (d) => {
    !e.disabled && t && d >= 0 && t.setHighlighted(d, "pointer");
  }, pointerMove: (d) => {
    !e.disabled && t && i >= 0 && br(d.nativeEvent) && t.setHighlighted(i, "pointer");
  } };
}
function Jr(e, t, n, r) {
  const i = D(-1);
  i.current = t.highlightedIndex;
  const o = D(t);
  o.current = t;
  const c = D(e);
  c.current = e;
  const u = D(r);
  u.current = r;
  const d = D({ text: "", time: 0 }), v = D(!1);
  v.current || (v.current = !0, n.current = (f) => {
    var w, b, S, $, H, M;
    if (!c.current) return;
    const g = (w = u.current) == null ? void 0 : w.onSelectAll;
    if (g && (f.metaKey || f.ctrlKey) && f.key.toLowerCase() === "a") {
      f.preventDefault(), f.stopImmediatePropagation(), g();
      return;
    }
    const a = f.target;
    if (!!a && !!a.closest("input, textarea, [contenteditable]") && (f.key.length === 1 || f.key === "Enter" || f.key === "Escape")) {
      const oe = (S = (b = u.current) == null ? void 0 : b.onFieldKey) == null ? void 0 : S.call(b, f);
      (!!(($ = u.current) != null && $.onFieldKey) || o.current.items.length > 0) && (f.stopImmediatePropagation(), oe && f.preventDefault());
      return;
    }
    const h = o.current.items;
    if (h.length !== 0) {
      if (f.key === "ArrowDown" || f.key === "ArrowUp") {
        f.preventDefault(), f.stopImmediatePropagation();
        const oe = f.key === "ArrowDown" ? 1 : -1, z = (i.current + oe + h.length) % h.length;
        o.current.setHighlighted(z, "keyboard");
      } else if (f.key === "ArrowRight") {
        f.preventDefault(), f.stopImmediatePropagation();
        const oe = i.current;
        oe >= 0 && oe < h.length && h[oe].submenu && h[oe].activate();
      } else if (f.key === "ArrowLeft")
        f.preventDefault(), f.stopImmediatePropagation(), (M = (H = u.current) == null ? void 0 : H.onCloseSub) == null || M.call(H);
      else if (f.key === "Enter" || f.key === " ") {
        f.preventDefault(), f.stopImmediatePropagation();
        const oe = i.current;
        oe >= 0 && oe < h.length && h[oe].activate();
      } else if (f.key.length === 1 && !f.ctrlKey && !f.metaKey && !f.altKey) {
        f.preventDefault(), f.stopImmediatePropagation();
        const oe = Date.now(), z = (oe - d.current.time > 500 ? "" : d.current.text) + f.key.toLowerCase();
        if (d.current = { text: z, time: oe }, !z) return;
        const se = i.current + 1;
        for (let y = 0; y < h.length; y++) {
          const m = (se + y) % h.length;
          if (h[m].label.toLowerCase().startsWith(z)) {
            o.current.setHighlighted(m, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Zr(e, t, n, r, i, o, c) {
  const u = D(t);
  u.current = t;
  const d = D(e);
  d.current = e;
  const v = D(i);
  v.current = i;
  const f = D(c == null ? void 0 : c.ignoreFields);
  f.current = c == null ? void 0 : c.ignoreFields;
  const g = D(c == null ? void 0 : c.selectAll);
  g.current = c == null ? void 0 : c.selectAll;
  const a = D(!1);
  a.current || (a.current = !0, o.current = (p) => {
    if (!d.current || v.current) return;
    const h = r.current;
    if (h && h.contains(p.target)) return;
    if (g.current && (p.metaKey || p.ctrlKey) && p.key.toLowerCase() === "a") {
      p.preventDefault(), p.stopImmediatePropagation(), n.current(p);
      return;
    }
    if (f.current) {
      const b = p.target;
      if (b && b.closest("input, textarea, [contenteditable]")) return;
    }
    u.current.items.length === 0 || !(p.key === "ArrowDown" || p.key === "ArrowUp" || p.key === "ArrowLeft" || p.key === "ArrowRight" || p.key === "Enter" || p.key === " " || p.key.length === 1 && !p.ctrlKey && !p.metaKey && !p.altKey) || (p.preventDefault(), p.stopImmediatePropagation(), n.current(p));
  });
}
function ei(e, t) {
  const n = D(e);
  n.current = e;
  const r = D(!1);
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
  morph: d = !0,
  contentClassName: v,
  maxMenuHeight: f,
  initialHighlightIndex: g,
  searchable: a = !1,
  searchPlaceholder: p,
  searchIcon: h,
  searchFilter: w,
  searchValue: b,
  onSearchValueChange: S,
  multiple: $
}) {
  const H = gn(), M = _i(c, H), oe = M.theme, [z, se] = le([]), [y, m] = le(null), T = pr(), E = mr();
  yr(E);
  const I = D(null), G = D(null), te = D(e);
  te.current = e;
  const [O, Y] = le(e), [U, X] = le(""), Q = a && b !== void 0, V = Q ? b : U, ye = Q ? S ?? (() => {
  }) : X, N = D(b ?? "");
  fe(() => {
    e || (N.current = b ?? "");
  }, [e, b]);
  const Pe = Q && V === N.current ? "" : V, Ne = Ei(), he = D(null), be = mt(), qe = {
    padding: `${me(8, 12, be)}px ${me(12, 16, be)}px`,
    fontSize: `${me(12, 14, be)}px`
  }, [et, Qe] = le(0), P = a && !Q;
  fe(() => {
    var Ee;
    if (!P || !e) return;
    const C = (Ee = G.current) == null ? void 0 : Ee.querySelector("[data-menu-items]");
    if (!C) return;
    const F = () => Qe(C.offsetWidth - C.clientWidth);
    F();
    const ie = new ResizeObserver(F);
    return ie.observe(C), () => ie.disconnect();
  }, [e, P, V]);
  const re = Be(() => {
    if (!a) return;
    const C = Pe.trim().toLowerCase();
    return C ? (F) => {
      var ie;
      return w ? w(C, F.label, F.group) : F.label.toLowerCase().includes(C) || (((ie = F.group) == null ? void 0 : ie.toLowerCase().includes(C)) ?? !1);
    } : Ks;
  }, [Pe, a, w]), _ = Qr(re), ae = a && Pe.trim() !== "" && _.items.length === 0, pe = !!$, Me = P || pe, ve = _.allItems.map((C) => C.itemId).filter((C) => !!C), lt = _.items.map((C) => C.itemId).filter((C) => !!C), Ke = qi({
    mode: "draft",
    selectedIds: ($ == null ? void 0 : $.selectedIds) ?? Wi,
    itemIds: ve,
    visibleIds: lt,
    max: $ == null ? void 0 : $.max,
    disabledIds: $ == null ? void 0 : $.disabledIds,
    indicator: $ == null ? void 0 : $.indicator,
    onCommit: $ == null ? void 0 : $.onCommit
  }), ne = D(Ke.reset);
  ne.current = Ke.reset;
  const ze = typeof ($ == null ? void 0 : $.commitLabel) == "function" ? $.commitLabel(Ke.count) : ($ == null ? void 0 : $.commitLabel) ?? `Select ${Ke.count}`;
  fe(() => {
    if (e)
      return Y(!0), Q || X(""), _.setHighlighted(g ?? -1, "keyboard"), ne.current(), Li(() => {
        n == null || n(!1), t == null || t();
      });
    se([]);
  }, [e, g, n, t]), fe(() => {
    if (!e || !E) return;
    const C = (F) => {
      if (F.pointerType !== "touch") return;
      const ie = F.target;
      ie && (G.current && G.current.contains(ie) || I.current && I.current.contains(ie) || ie instanceof Element && ie.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), t == null || t()));
    };
    return E.addEventListener("pointerdown", C, { capture: !0 }), () => E.removeEventListener("pointerdown", C, { capture: !0 });
  }, [e, E, n, t]);
  const L = ee(() => {
    const C = I.current;
    if (!C) return null;
    const F = C.getBoundingClientRect();
    return { left: F.left, top: F.top, width: F.width, height: F.height };
  }, []), B = Gn({
    visible: e,
    morph: d,
    anchor: L,
    onClosed: () => Y(!1)
  }), ce = D(() => {
  }), J = D(() => {
  }), W = D(() => {
  }), ge = ee((C) => {
    if (C.key === "Enter") {
      if (Vt(C)) return !0;
      const F = _.highlightedIndex, ie = _.items[F >= 0 ? F : 0];
      return ie == null || ie.activate(), !0;
    }
    return C.key === "Escape" ? (n == null || n(!1), t == null || t(), !0) : !1;
  }, [_, n, t]);
  Jr(e && z.length === 0, _, ce, {
    onFieldKey: ge,
    onSelectAll: pe ? () => Ke.setAll(!0) : void 0
  }), ei(e, J), Zr(e, _, ce, G, z.length > 0, W, {
    ignoreFields: Q,
    selectAll: pe
  });
  const ct = D(null), ut = ee((C) => {
    var F;
    if (C) {
      C.addEventListener("keydown", ce.current, { capture: !0 }), C.addEventListener("wheel", J.current, { passive: !1 });
      const ie = C.ownerDocument;
      ct.current = ie, ie.addEventListener("keydown", W.current, { capture: !0 }), Se(!0);
    } else
      (F = ct.current) == null || F.removeEventListener("keydown", W.current, { capture: !0 }), ct.current = null, Se(!1);
    G.current = C, B(C);
  }, [B]), [He, at] = le({ top: 0, left: 0, maxH: ts, side: "bottom", ready: !1 }), [Lt, St] = le(0), [gt, Se] = le(!1);
  fe(() => {
    e && I.current && St(I.current.getBoundingClientRect().width);
  }, [e]), _r({
    anchorRef: I,
    panelRef: G,
    open: e && gt,
    maxHeight: f,
    onPosition: at
  });
  const [tn, jt] = le({ top: !1, bottom: !1 });
  fe(() => {
    if (!e || !gt) {
      jt((Oe) => Oe.top || Oe.bottom ? { top: !1, bottom: !1 } : Oe);
      return;
    }
    const C = G.current;
    if (!C) return;
    const F = Me ? C.querySelector("[data-menu-items]") : C;
    if (!F) return;
    const ie = (Oe, Ze) => {
      jt((dt) => dt.top === Oe && dt.bottom === Ze ? dt : { top: Oe, bottom: Ze });
    }, Ee = () => {
      ie(
        F.scrollTop > 1,
        F.scrollTop + F.clientHeight < F.scrollHeight - 1
      );
    };
    Ee(), F.addEventListener("scroll", Ee, { passive: !0 });
    const Ue = typeof ResizeObserver < "u" ? new ResizeObserver(Ee) : null;
    Ue == null || Ue.observe(F);
    const Je = typeof MutationObserver < "u" ? new MutationObserver(Ee) : null;
    Je == null || Je.observe(F, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const xe = F.ownerDocument.defaultView;
    return xe == null || xe.addEventListener("resize", Ee), () => {
      F.removeEventListener("scroll", Ee), Ue == null || Ue.disconnect(), Je == null || Je.disconnect(), xe == null || xe.removeEventListener("resize", Ee);
    };
  }, [e, gt, Me, He.maxH, He.ready, He.top, He.left, U]), fe(() => {
    var C;
    if (He.ready && e) {
      if (a) {
        (C = he.current ?? I.current) == null || C.focus();
        return;
      }
      const F = G.current;
      F && F.ownerDocument.activeElement !== F && !F.contains(F.ownerDocument.activeElement) && F.focus();
    }
  }, [He.ready, e, a]), fe(() => {
    if (!e || !a) return;
    if (_.items.length === 0) {
      _.highlightedIndex !== -1 && _.setHighlighted(-1, "keyboard");
      return;
    }
    const C = _.highlightedIndex;
    (C < 0 || C >= _.items.length) && _.setHighlighted(0, "keyboard");
  }, [e, V, a, _.items.length]), Xe(() => {
    var F;
    if (!e || _.highlightedIndex < 0 || _.pointerDriven) return;
    const C = (F = G.current) == null ? void 0 : F.querySelector(`[data-ei="${_.highlightedIndex}"]`);
    un(C, "nearest");
  }, [e, _.highlightedIndex, _.pointerDriven]);
  const Rt = ee((C) => {
    if (!(!C && !te.current)) {
      if (!C && vt.current) {
        if (Q) return;
        Re.current = !0;
      }
      n ? n(C) : C || t == null || t();
    }
  }, [n, t]), $t = D(O);
  $t.current = O;
  const vt = D(!1), Re = D(!1), Et = ee(() => {
    if (!te.current && $t.current) {
      if (Re.current) {
        Re.current = !1, vt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), Ae = Jt.isValidElement(r) ? r : null, Dt = D(!1), nn = ee(() => {
    const C = I.current;
    C && (Dt.current = !0, C.focus(), setTimeout(() => {
      Dt.current = !1;
    }, 0));
  }, []), Ge = Ae ? Jt.cloneElement(Ae, {
    ref: (C) => {
      I.current = C;
      const F = Ae.props.ref;
      typeof F == "function" ? F(C) : F && (F.current = C);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...Q ? { type: Ae.props.type ?? "text" } : {},
    ...Q ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": e ? `${Ne}-content` : void 0,
      "aria-activedescendant": e && _.highlightedIndex >= 0 ? `${Ne}-opt-${_.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (C) => {
      var F, ie;
      (ie = (F = Ae.props).onPointerDownCapture) == null || ie.call(F, C), vt.current = !0, Re.current = !1, setTimeout(() => {
        vt.current = !1;
      }, 0);
    },
    onPointerDown: (C) => {
      var F, ie, Ee;
      if ((ie = (F = Ae.props).onPointerDown) == null || ie.call(F, C), Xi(((Ee = C.currentTarget) == null ? void 0 : Ee.ownerDocument) ?? E, C), Q) {
        C.preventDefault();
        const Ue = te.current;
        Ue || n == null || n(!0);
        const Je = I.current;
        Je == null || Je.focus(), !Ue && Je instanceof HTMLInputElement && Je.select();
      } else !te.current && $t.current && !Re.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (C) => {
      var F, ie;
      (ie = (F = Ae.props).onKeyDownCapture) == null || ie.call(F, C), Q && C.key === " " && C.stopPropagation();
    },
    onClick: (C) => {
      var F, ie;
      (ie = (F = Ae.props).onClick) == null || ie.call(F, C), Et();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (C) => {
      var F, ie;
      if (Dt.current) {
        Dt.current = !1;
        return;
      }
      (ie = (F = Ae.props).onFocus) == null || ie.call(F, C);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (C) => {
      var ie, Ee, Ue, Je;
      if ((Ee = (ie = Ae.props).onBlur) == null || Ee.call(ie, C), !Q || !te.current) return;
      const F = C.relatedTarget;
      F && ((Ue = G.current) != null && Ue.contains(F) || (Je = I.current) != null && Je.contains(F)) || setTimeout(() => {
        var Ze;
        const xe = I.current;
        if (!xe || !te.current) return;
        const Oe = xe.ownerDocument.activeElement;
        Oe && (xe.contains(Oe) || (Ze = G.current) != null && Ze.contains(Oe)) || (n == null || n(!1), t == null || t());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (C) => {
      var F, ie;
      if ((ie = (F = Ae.props).onKeyDown) == null || ie.call(F, C), !(!Q || !te.current)) {
        if (C.key === "ArrowDown" || C.key === "ArrowUp") {
          C.preventDefault();
          const Ee = _.items;
          if (Ee.length === 0) return;
          const Ue = C.key === "ArrowDown" ? 1 : -1, Je = (_.highlightedIndex + Ue + Ee.length) % Ee.length;
          _.setHighlighted(Je, "keyboard");
        } else if (C.key === "Enter") {
          if (C.preventDefault(), Vt(C)) return;
          const Ee = _.highlightedIndex, Ue = _.items[Ee >= 0 ? Ee : 0];
          Ue == null || Ue.activate();
        }
      }
    }
  }) : r, At = /* @__PURE__ */ j("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ j("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Pe.trim(),
      "”"
    ] }),
    /* @__PURE__ */ l("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Tt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Me ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return fe(() => {
    if (!e || !gt) return;
    const C = G.current;
    if (!C) return;
    const F = C.querySelector("[data-menu-items]") ?? C;
    return Br(F);
  }, [e, gt, Me]), /* @__PURE__ */ j(Ve.Root, { open: e || O, onOpenChange: Rt, modal: !1, children: [
    /* @__PURE__ */ l(Ve.Trigger, { asChild: !0, children: Ge }),
    /* @__PURE__ */ l(Ve.Portal, { container: T ?? void 0, children: /* @__PURE__ */ l(jr.Provider, { value: oe, children: /* @__PURE__ */ l(Wr.Provider, { value: M.attrs, children: /* @__PURE__ */ l(Ur.Provider, { value: { chain: z, setChain: se, morph: d, keyboardOpened: y, setKeyboardOpened: m }, children: /* @__PURE__ */ l(wr.Provider, { value: _, children: /* @__PURE__ */ l(eo.Provider, { value: { query: V, setQuery: ye }, children: /* @__PURE__ */ l(ji.Provider, { value: pe ? Ke : null, children: /* @__PURE__ */ l(to.Provider, { value: Ne, children: /* @__PURE__ */ j(
      Ve.Content,
      {
        id: `${Ne}-content`,
        ref: ut,
        onPointerMoveCapture: qr,
        tabIndex: Q ? void 0 : -1,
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
        onPointerLeave: _.pointerLeave,
        onPointerDownOutside: (C) => {
          const F = C.target;
          F != null && F.closest('[role="menu"], [data-radix-menu-content]') && C.preventDefault(), F && I.current && I.current.contains(F) && C.preventDefault();
        },
        onInteractOutside: (C) => {
          C.type === "dismissableLayer.focusOutside" && z.length > 0 && C.preventDefault();
        },
        onFocusCapture: Q ? (C) => {
          C.target === C.currentTarget && (C.stopPropagation(), nn());
        } : void 0,
        onFocusOutside: Q ? (C) => {
          var ie;
          const F = C.target;
          F && (F === I.current || (ie = I.current) != null && ie.contains(F)) && C.preventDefault();
        } : void 0,
        onCloseAutoFocus: Q ? (C) => {
          C.preventDefault(), nn();
        } : void 0,
        children: [
          P && /* @__PURE__ */ l("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: et }, children: /* @__PURE__ */ j("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: qe, children: [
            h !== null && /* @__PURE__ */ l("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: h === void 0 ? /* @__PURE__ */ l(or, {}) : h }),
            /* @__PURE__ */ l(
              "input",
              {
                ref: he,
                value: V,
                onChange: (C) => ye(C.target.value),
                placeholder: p ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            V ? /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (C) => C.stopPropagation(),
                onClick: () => {
                  var C;
                  ye(""), (C = he.current) == null || C.focus();
                },
                children: /* @__PURE__ */ l(jn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ l("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Me ? /* @__PURE__ */ j("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ l(ir, { edge: "top", show: tn.top }),
            u,
            ae && At,
            /* @__PURE__ */ l(ir, { edge: "bottom", show: tn.bottom })
          ] }) : /* @__PURE__ */ j(st, { children: [
            /* @__PURE__ */ l(ir, { edge: "top", show: tn.top }),
            u,
            ae && At,
            /* @__PURE__ */ l(ir, { edge: "bottom", show: tn.bottom })
          ] }),
          pe && ($ == null ? void 0 : $.footer) !== !1 && /* @__PURE__ */ l(
            Yi,
            {
              count: Ke.count,
              max: $ == null ? void 0 : $.max,
              hiddenCount: ($ == null ? void 0 : $.hiddenNote) === !1 ? 0 : Ke.hiddenCount,
              clear: ($ == null ? void 0 : $.clear) !== !1,
              theme: oe,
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
      onSelect: (d) => {
        if (u.takeGhost()) {
          d.preventDefault();
          return;
        }
        if (u.suppressSelect()) {
          i || d.preventDefault();
          return;
        }
        i || d.preventDefault(), o(e.id);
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
  onCreate: d,
  onImport: v,
  onExport: f,
  onReset: g,
  onTrash: a,
  closeOnSelect: p,
  readOnly: h = !1,
  theme: w,
  align: b,
  label: S,
  header: $,
  itemLabel: H,
  trigger: M,
  minItems: oe = 1,
  itemRender: z,
  morph: se = !0,
  contentClassName: y
}) {
  const m = Yr(), T = Gr(), [E, I] = le(null), [G, te] = le(""), [O, Y] = le(null), U = D(G);
  U.current = G;
  const X = D(null), Q = D(null), [V, ye] = le(null), N = ee((P) => {
    Q.current = P, ye(P);
  }, []), Pe = Bi({
    open: e,
    scroller: () => Q.current,
    row: () => {
      var P;
      return ((P = Q.current) == null ? void 0 : P.querySelector('[data-active="1"]')) ?? null;
    }
  });
  fe(() => {
    if (!e) return;
    const P = (_) => {
      var ne, ze;
      const ae = _.target;
      if (ae && ae.closest("input, textarea, [contenteditable]")) {
        if (E && ae === X.current)
          if (_.key === "Enter") {
            if (_.preventDefault(), _.stopImmediatePropagation(), Vt(_)) return;
            he();
          } else _.key === "Escape" && (_.preventDefault(), _.stopImmediatePropagation(), be());
        return;
      }
      const pe = (ne = Q.current) == null ? void 0 : ne.closest(".ui-menu");
      if (!pe || !pe.contains(_.target)) return;
      const Me = pe.ownerDocument, ve = [...pe.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], lt = [...pe.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Ke = [...ve, ...lt];
      if (_.key === "ArrowDown" || _.key === "ArrowUp") {
        _.preventDefault(), _.stopImmediatePropagation();
        const L = Me.activeElement;
        let B = L ? Ke.indexOf(L) : -1;
        if (B < 0 && L) {
          const ge = L.closest("[data-im-row]"), ct = ge == null ? void 0 : ge.querySelector('[role="menuitem"]:first-child');
          ct && (B = ve.indexOf(ct));
        }
        const ce = _.key === "ArrowDown" ? 1 : -1, J = B < 0 ? ce === 1 ? 0 : Ke.length - 1 : (B + ce + Ke.length) % Ke.length, W = Ke[J];
        W == null || W.focus({ preventScroll: !0 }), un((W == null ? void 0 : W.closest("[data-im-row]")) ?? W, "nearest", Q.current);
        return;
      }
      if (_.key === "ArrowLeft" || _.key === "ArrowRight") {
        const L = Me.activeElement, B = L == null ? void 0 : L.closest("[data-im-row]");
        if (!B) return;
        _.preventDefault(), _.stopImmediatePropagation();
        const ce = [...B.querySelectorAll('[role="menuitem"]')].slice(1);
        if (ce.length === 0) return;
        const J = L && B.contains(L) ? ce.indexOf(L) : -1, W = _.key === "ArrowRight" ? 1 : -1, ge = J < 0 ? 0 : (J + W + ce.length) % ce.length;
        (ze = ce[ge]) == null || ze.focus({ preventScroll: !0 });
        return;
      }
    }, re = (V == null ? void 0 : V.ownerDocument) ?? null;
    return re == null || re.addEventListener("keydown", P, { capture: !0 }), () => re == null ? void 0 : re.removeEventListener("keydown", P, { capture: !0 });
  }, [e, E, V]), fe(() => {
    if (!E) return;
    const P = n.find((pe) => pe.id === E);
    P && !G && te(P.name);
    const re = requestAnimationFrame(() => {
      const pe = X.current;
      pe && (pe.focus(), pe.select());
    });
    let _ = 0;
    const ae = window.setInterval(() => {
      const pe = X.current;
      if (_++, !pe || _ > 12) {
        clearInterval(ae);
        return;
      }
      pe.ownerDocument.activeElement !== pe && (pe.focus(), pe.select());
    }, 50);
    return () => {
      cancelAnimationFrame(re), clearInterval(ae);
    };
  }, [E]), fe(() => {
    if (E) {
      const P = n.find((re) => re.id === E);
      P && !G && te(P.name);
    }
  }, [E, n]);
  const Ne = (P, re) => {
    Y(null), I(P), te(re);
  }, he = () => {
    if (!E) return;
    const P = U.current.trim(), re = n.some((ae) => ae.id === E);
    if (!P) {
      if (!re) {
        const ae = o(E, P);
        if (typeof ae == "string" && ae) {
          Y(ae);
          return;
        }
      }
      I(null), te(""), Y(null);
      return;
    }
    const _ = o(E, P);
    if (typeof _ == "string" && _) {
      Y(_);
      return;
    }
    Y(null), I(null), te("");
  }, be = () => {
    I(null), te(""), Y(null);
  }, qe = H || $.replace(/S$/, "").replace(/s$/, ""), Qe = !!E && !n.some((P) => P.id === E) && E ? [...n, { id: E, name: "" }] : n;
  return /* @__PURE__ */ j(Hs, { open: e, onOpenChange: (P) => {
    if (P)
      I(null), te(""), Y(null);
    else {
      const re = !!E && n.some((_) => _.id === E);
      E && re && G.trim() && o(E, G.trim()), I(null), te(""), Y(null);
    }
    (!P || !h) && t(P);
  }, width: "w-80", theme: w, align: b, trigger: M, morph: se, contentClassName: y, children: [
    /* @__PURE__ */ l("div", { className: `shrink-0 ${m.headerText}`, children: $ }),
    /* @__PURE__ */ l("div", { ref: N, "data-im-list": !0, onPointerEnter: Pe.engage, onPointerDown: Pe.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Qe.map((P) => {
      const re = P.id === r, _ = E === P.id, ae = _ && !n.some((ve) => ve.id === P.id), pe = P.name.trim() || (ae ? `new ${qe}` : "item"), Me = !!P.builtin;
      return /* @__PURE__ */ j(Jt.Fragment, { children: [
        /* @__PURE__ */ l("div", { "data-im-row": P.id, "data-active": re ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${re || _ ? m.rowActiveBg : m.rowHoverBg} ${E && !_ ? "opacity-40 pointer-events-none" : ""}`, children: _ ? /* @__PURE__ */ j(st, { children: [
          /* @__PURE__ */ l("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ l(
            "input",
            {
              ref: X,
              autoFocus: !0,
              value: G,
              "aria-label": ae ? `Name new ${qe}` : `Rename ${pe}`,
              onChange: (ve) => {
                te(ve.target.value), O && Y(null);
              },
              onKeyDown: (ve) => {
                if (ve.key === "Enter") {
                  if (ve.preventDefault(), ve.stopPropagation(), Vt(ve)) return;
                  he();
                }
                ve.key === "Escape" && (ve.preventDefault(), ve.stopPropagation(), be());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: it ? { ...T, fontSize: "max(16px, 1rem)" } : T
            }
          ) }),
          /* @__PURE__ */ l(
            Ve.Item,
            {
              "aria-label": ae ? `Create ${qe}` : `Confirm rename ${pe}`,
              title: ae ? `Create ${qe}` : `Confirm rename ${pe}`,
              className: `shrink-0 ${m.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${m.editConfirm}`,
              onSelect: (ve) => {
                ve.preventDefault(), he();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ l(dr, { className: m.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ l(
            Ve.Item,
            {
              "aria-label": ae ? `Cancel new ${qe}` : `Cancel rename ${pe}`,
              title: ae ? `Cancel new ${qe}` : `Cancel rename ${pe}`,
              className: `shrink-0 ${m.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${m.editCancel}`,
              onSelect: (ve) => {
                ve.preventDefault(), be();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ l(jn, { className: m.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ j(st, { children: [
          /* @__PURE__ */ l(
            Os,
            {
              item: P,
              isActive: re,
              itemSize: T,
              itemRender: z,
              closeOnSelect: p,
              onSelect: i,
              d: m
            }
          ),
          !Me && /* @__PURE__ */ j(st, { children: [
            /* @__PURE__ */ l(
              Ve.Item,
              {
                "aria-label": `Rename ${pe}`,
                title: `Rename ${pe}`,
                className: `shrink-0 ${m.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${re ? m.btnActive : m.btnBase}`,
                onSelect: (ve) => {
                  ve.preventDefault(), Ne(P.id, P.name);
                },
                onTouchStart: () => {
                },
                disabled: h,
                children: /* @__PURE__ */ l(wo, { className: m.btnIcon, "aria-hidden": !0 })
              }
            ),
            c && /* @__PURE__ */ l(
              Ve.Item,
              {
                "aria-label": `Duplicate ${pe}`,
                title: `Duplicate ${pe}`,
                className: `shrink-0 ${m.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${re ? m.btnActive : m.btnBase}`,
                onSelect: (ve) => {
                  ve.preventDefault();
                  const lt = c(P.id);
                  lt && Ne(lt, `${P.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: h,
                children: /* @__PURE__ */ l(xo, { className: m.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ l(
              Ve.Item,
              {
                "aria-label": `Delete ${pe}`,
                title: `Delete ${pe}`,
                className: `shrink-0 ${m.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= oe ? m.btnDisabled : re ? m.btnDangerActive : m.btnDanger}`,
                onSelect: (ve) => {
                  ve.preventDefault(), u(P.id);
                },
                onTouchStart: () => {
                },
                disabled: h || n.length <= oe,
                children: /* @__PURE__ */ l(di, { className: m.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        _ && O && /* @__PURE__ */ l(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: O
          }
        )
      ] }, P.id);
    }) }),
    /* @__PURE__ */ j("div", { className: `shrink-0 ${E ? "opacity-40 pointer-events-none" : ""}`, children: [
      g && /* @__PURE__ */ j(st, { children: [
        /* @__PURE__ */ l(Ve.Separator, { className: m.separator }),
        /* @__PURE__ */ j(
          Ve.Item,
          {
            className: `w-full text-left ${m.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${m.itemDefault} ui-row`,
            onSelect: (P) => {
              P.preventDefault(), g();
            },
            onTouchStart: () => {
            },
            disabled: h,
            children: [
              /* @__PURE__ */ l(ko, { className: `${m.btnIcon} ${m.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (d || v || f || a) && /* @__PURE__ */ l(Ve.Separator, { className: m.separator }),
      d && /* @__PURE__ */ j(
        Ve.Item,
        {
          className: `w-full text-left ${m.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${m.itemDefault} ui-row`,
          onSelect: (P) => {
            P.preventDefault();
            const re = d();
            re && Ne(re, "");
          },
          onTouchStart: () => {
          },
          disabled: h,
          children: [
            /* @__PURE__ */ l(fr, { className: `${m.btnIcon} ${m.icon}` }),
            "New ",
            qe
          ]
        }
      ),
      v && /* @__PURE__ */ j(
        Ve.Item,
        {
          className: `w-full text-left ${m.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${m.itemDefault} ui-row`,
          onSelect: (P) => {
            P.preventDefault(), v();
          },
          onTouchStart: () => {
          },
          disabled: h,
          children: [
            /* @__PURE__ */ j("svg", { className: `${m.btnIcon} ${m.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ l("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ l("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ l("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      f && /* @__PURE__ */ j(
        Ve.Item,
        {
          className: `w-full text-left ${m.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${m.itemDefault} ui-row`,
          onSelect: (P) => {
            P.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: h,
          children: [
            /* @__PURE__ */ j("svg", { className: `${m.btnIcon} ${m.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ l("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ l("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ l("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      a && /* @__PURE__ */ j(
        Ve.Item,
        {
          className: `w-full text-left ${m.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${m.itemDefault} ui-row`,
          onSelect: (P) => {
            P.preventDefault(), a();
          },
          onTouchStart: () => {
          },
          disabled: h,
          children: [
            /* @__PURE__ */ l(di, { className: `${m.btnIcon} ${m.icon}` }),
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
  rightAction: d,
  trailing: v,
  group: f,
  itemId: g
}) {
  var Q;
  Qi();
  const a = Yr(), p = Gr(), h = Ji(), w = D(!1), b = D(null), S = ms(), $ = !!S && g !== void 0, H = S && g !== void 0 ? S.isSelected(g) : u, M = n || (S && g !== void 0 ? !S.canToggle(g) : !1), oe = () => {
    M || (S && g !== void 0 ? S.toggle(g) : e());
  }, z = vr(oe, M), { myIndex: se, highlighted: y, pointerMove: m, api: T } = zs({
    label: () => Zi(o),
    activate: oe,
    disabled: M,
    group: f,
    itemId: g
  }), { query: E } = Rs(), I = E.trim() !== "" && se < 0, G = As(), te = f == null ? void 0 : f.trim(), O = !!te && se >= 0 && (se === 0 || ((Q = T == null ? void 0 : T.items[se - 1]) == null ? void 0 : Q.group) !== te), Y = te && S ? ((T == null ? void 0 : T.items) ?? []).filter((V) => V.group === te && V.itemId).map((V) => V.itemId).filter((V) => !S.isDisabled(V)) : [], U = S && Y.length > 0 ? S.groupState(Y) : "none", X = r === "danger" ? a.itemDanger : a.itemDefault;
  return /* @__PURE__ */ j(st, { children: [
    O && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ l("div", { "data-sticky-header": !0, children: /* @__PURE__ */ l(
      "div",
      {
        "data-menu-group": te,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${S && Y.length > 0 ? "" : "pointer-events-none"}`,
        style: h,
        children: S && Y.length > 0 ? /* @__PURE__ */ j("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${te}`,
              onMouseDown: (V) => V.preventDefault(),
              onClick: () => S.toggleGroup(Y),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ l(
                lr,
                {
                  checked: U === "all",
                  indeterminate: U === "some",
                  indicator: S.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: te })
        ] }) : te
      }
    ) }),
    /* @__PURE__ */ j(
      Ve.Item,
      {
        ref: b,
        id: G && se >= 0 ? `${G}-opt-${se}` : void 0,
        "data-ei": se >= 0 ? se : void 0,
        ...$ ? { role: "menuitemcheckbox", "aria-checked": H } : {},
        style: { ...p, display: I ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${X} ${$ ? "" : u ? "ui-item-selected" : ""} ${y ? "ui-item-highlighted" : ""} ${M ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (V) => {
          if (w.current) {
            w.current = !1;
            return;
          }
          if (z.takeGhost()) {
            V.preventDefault();
            return;
          }
          if (z.suppressSelect()) {
            (c || $) && V.preventDefault();
            return;
          }
          if ($) {
            V.preventDefault(), S && g !== void 0 && S.toggle(g);
            return;
          }
          c && V.preventDefault(), e();
        },
        onClick: z.onClick,
        onPointerDown: z.onPointerDown,
        onPointerUp: z.onPointerUp,
        onPointerCancel: z.onPointerCancel,
        onPointerMove: m,
        onTouchStart: () => {
        },
        disabled: M,
        children: [
          $ && /* @__PURE__ */ l(lr, { checked: H, disabled: M, indicator: S.indicator }),
          t && /* @__PURE__ */ l("span", { className: `${a.icon} shrink-0`, children: t }),
          /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: o }),
          v && /* @__PURE__ */ l("span", { className: "shrink-0 ml-1 flex items-center", children: v }),
          d && /* @__PURE__ */ l(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${a.rightAction}`,
              title: d.title,
              onPointerDown: (V) => {
                V.stopPropagation(), V.preventDefault(), w.current = !0, d.onClick();
              },
              onPointerUp: (V) => V.stopPropagation(),
              onClick: (V) => {
                V.stopPropagation(), V.preventDefault();
              },
              children: d.icon
            }
          )
        ]
      }
    )
  ] });
}
function _s({ id: e, label: t, icon: n, width: r, side: i = "right", children: o, contentClassName: c, touchPresentation: u }) {
  const { chain: d, setChain: v, morph: f, keyboardOpened: g, setKeyboardOpened: a } = Zt(Ur), p = d.includes(e), h = u ?? "replace", w = it && h === "accordion", b = it && h === "replace", S = d[d.length - 1] === e;
  Qi();
  const $ = Ps(), H = pr(), M = mr();
  yr((H == null ? void 0 : H.ownerDocument) ?? M);
  const oe = D(null), z = D(null), se = D(null), y = D(null), m = D(0), T = D(0), E = D(null), I = D(null), [G, te] = le(p), [O, Y] = le(!1), U = !p && G;
  fe(() => {
    p && te(!0);
  }, [p]), fe(() => () => {
    I.current != null && window.clearTimeout(I.current), I.current = null;
  }, []);
  const X = () => v((L) => {
    const B = L.indexOf(e);
    return B >= 0 ? L.slice(0, B) : L;
  }), Q = (L, B) => {
    var ut;
    const ce = (ut = oe.current) == null ? void 0 : ut.ownerDocument;
    if (!ce) return;
    let J = 0;
    const W = () => {
      ce.removeEventListener("click", ge, !0), ce.removeEventListener("pointerdown", ct, !0), J && window.clearTimeout(J);
    }, ge = (He) => {
      if (Math.hypot(He.clientX - L, He.clientY - B) > 14) {
        W();
        return;
      }
      const at = He.target;
      if (at != null && at.closest('[role="menuitem"]')) {
        W();
        return;
      }
      He.preventDefault(), He.stopImmediatePropagation(), W();
    }, ct = () => W();
    ce.addEventListener("click", ge, !0), ce.addEventListener("pointerdown", ct, !0), J = window.setTimeout(W, 600);
  }, V = () => {
    if (b && En(f)) {
      const L = z.current, B = y.current;
      if (L && B && L.isConnected && B.isConnected) {
        const ce = L.getBoundingClientRect();
        delete B.dataset.submenuOpen, delete B.dataset.submenuInert, L.style.visibility = "hidden", hi(T, B, ce);
      }
    }
    X();
  }, ye = Qr(), N = Xr(), Pe = D(N);
  Pe.current = N;
  const Ne = D(null);
  fe(() => {
    var B;
    const L = {
      label: t,
      activate: () => {
        a(e), v((ce) => ce.includes(e) ? ce : [...ce, e]);
      },
      submenu: !0
    };
    return Ne.current = L, (B = Pe.current) == null ? void 0 : B.register(L);
  }, []);
  const he = N && Ne.current ? N.items.indexOf(Ne.current) : -1, be = he >= 0 && he === N.highlightedIndex, qe = ee(() => {
    const L = oe.current;
    if (!L) return null;
    const B = L.getBoundingClientRect();
    return { left: B.left, top: B.top, width: B.width, height: B.height };
  }, []), et = Gn({
    visible: p,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: f && !b,
    anchor: qe,
    onClosed: () => te(!1)
  }), Qe = D(() => {
  }), P = D(() => {
  }), re = D(() => {
  });
  Jr(p && S, ye, Qe, {
    onCloseSub: () => {
      V(), N && he >= 0 && N.setHighlighted(he, "keyboard");
    }
  });
  const _ = D(g);
  _.current = g, fe(() => {
    p && (_.current === e ? (ye.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var L;
      return (L = z.current) == null ? void 0 : L.focus();
    }), a(null)) : ye.setHighlighted(-1, "keyboard"));
  }, [p]), ei(p, P), Zr(p, ye, Qe, z, !S, re), fe(() => {
    if (!w || !p) return;
    const L = oe.current, B = (L == null ? void 0 : L.closest("[data-submenu-panel]")) ?? (L == null ? void 0 : L.closest('[role="menu"]'));
    if (B)
      return B.dataset.submenuOpen = "accordion", () => {
        delete B.dataset.submenuOpen;
      };
  }, [w, p]);
  const [ae, pe] = le(null);
  Xe(() => {
    const L = z.current;
    if (!L) return;
    const B = () => {
      const W = se.current;
      if (!W) {
        L.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const ge = getComputedStyle(W), ct = (parseFloat(ge.top) || 0) + W.getBoundingClientRect().height + (parseFloat(ge.marginBottom) || 0);
      L.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, ct)}px`);
    };
    B();
    const ce = se.current;
    if (!ce) return () => {
      L.style.removeProperty("--ui-submenu-sticky-top");
    };
    const J = new ResizeObserver(B);
    return J.observe(ce), () => {
      J.disconnect(), L.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [p, ae, O]), fe(() => {
    if (!p || !O) return;
    const L = z.current;
    if (L)
      return Br(L);
  }, [p, O, ae]), Xe(() => {
    if (!p || !it || w) {
      pe(null);
      return;
    }
    const L = oe.current, B = L == null ? void 0 : L.closest('[role="menu"]');
    if (!L || !B) return;
    y.current = B;
    const ce = L.getBoundingClientRect(), J = B.getBoundingClientRect(), W = parseInt(getComputedStyle(B).zIndex, 10) || 0;
    pe({
      presentation: "replace",
      sideOffset: J.left - ce.right,
      alignOffset: J.top - ce.top,
      width: J.width,
      childZ: W + 2
    }), B.dataset.submenuOpen = "replace", z.current && En(f) && (z.current.style.visibility = "hidden");
    const ge = window.setTimeout(() => {
      B.isConnected && (B.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(ge), delete B.dataset.submenuOpen, delete B.dataset.submenuInert, y.current === B && (y.current = null);
    };
  }, [p, h]), Xe(() => {
    if (!p || !b || !ae || !O || !En(f)) return;
    const L = z.current, B = y.current;
    if (!L || !B) return;
    L.style.visibility = "hidden";
    let ce = 0, J = 0;
    return ce = requestAnimationFrame(() => {
      J = requestAnimationFrame(() => {
        if (!L.isConnected || !B.isConnected) return;
        const W = B.getBoundingClientRect();
        !W.width || !W.height || (L.style.visibility = "visible", hi(m, L, W));
      });
    }), () => {
      cancelAnimationFrame(ce), cancelAnimationFrame(J);
    };
  }, [p, b, ae, O]), Jt.useLayoutEffect(() => {
    var B;
    if (!p || ye.highlightedIndex < 0 || ye.pointerDriven) return;
    const L = (B = z.current) == null ? void 0 : B.querySelector(`[data-ei="${ye.highlightedIndex}"]`);
    un(L, "nearest", z.current);
  }, [p, ye.highlightedIndex, ye.pointerDriven]);
  const Me = D(null), ve = ee((L) => {
    var B;
    if (L) {
      L.addEventListener("keydown", Qe.current, { capture: !0 }), L.addEventListener("wheel", P.current, { passive: !1 });
      const ce = L.ownerDocument;
      Me.current = ce, ce.addEventListener("keydown", re.current, { capture: !0 });
    } else
      (B = Me.current) == null || B.removeEventListener("keydown", re.current, { capture: !0 }), Me.current = null;
    z.current = L, Y(!!L), et(L);
  }, [et]), lt = mt(), Ke = { padding: `${me(8, 12, lt)}px ${me(12, 16, lt)}px`, fontSize: me(12, 14, lt) }, ne = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${be ? " ui-item-highlighted" : ""}${U ? " ui-sub-closing" : ""}`, ze = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${c || ""}`;
  return /* @__PURE__ */ j(Ve.Sub, { open: p || G, onOpenChange: (L) => v((B) => {
    if (!L) {
      const ce = B.indexOf(e);
      return ce >= 0 ? B.slice(0, ce) : B;
    }
    return B.includes(e) ? B : [...B, e];
  }), children: [
    /* @__PURE__ */ j(
      Ve.SubTrigger,
      {
        ref: oe,
        "data-ei": he >= 0 ? he : void 0,
        "data-submenu-header": it ? "true" : void 0,
        style: Ke,
        className: ne,
        onTouchStart: () => {
        },
        onPointerMove: (L) => {
          const B = br(L.nativeEvent);
          N && he >= 0 && B && N.setHighlighted(he, "pointer"), B && L.defaultPrevented && L.pointerType !== "touch" && !p && !w && I.current == null && (I.current = window.setTimeout(() => {
            I.current = null, a(null), v((ce) => ce.includes(e) ? ce : [...ce, e]);
          }, 100));
        },
        onPointerLeave: () => {
          I.current != null && (window.clearTimeout(I.current), I.current = null);
        },
        onPointerDown: (L) => {
          L.pointerType === "pen" ? (L.preventDefault(), v((B) => p ? B.slice(0, B.indexOf(e)) : [...B, e])) : b && L.pointerType === "touch" && (E.current = { x: L.clientX, y: L.clientY });
        },
        onPointerUp: (L) => {
          if (!b || L.pointerType !== "touch") return;
          const B = E.current;
          E.current = null, !(!B || p) && (Math.hypot(L.clientX - B.x, L.clientY - B.y) > 8 || (a(null), Q(L.clientX, L.clientY), v((ce) => ce.includes(e) ? ce : [...ce, e])));
        },
        onPointerCancel: () => {
          E.current = null;
        },
        onClick: (L) => {
          if (Ki(L.currentTarget, L)) {
            L.preventDefault();
            return;
          }
          !w || !p || (L.preventDefault(), L.stopPropagation(), V());
        },
        children: [
          i === "left" && /* @__PURE__ */ l(Pr, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ j("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ l("span", { className: "ui-icon shrink-0", children: n }),
            t
          ] }),
          i === "right" && /* @__PURE__ */ l(Pr, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    w && p && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ l("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !w && /* @__PURE__ */ l(Ve.Portal, { container: H ?? void 0, children: /* @__PURE__ */ l(
      Ve.SubContent,
      {
        ref: ve,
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
        onPointerLeave: ye.pointerLeave,
        onFocusOutside: (L) => {
          const B = L.target, ce = z.current;
          if (!B || !ce) return;
          const J = B.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!J) return;
          if (ce.contains(B) || ce.contains(J)) {
            L.preventDefault();
            return;
          }
          const W = J.getAttribute("aria-labelledby"), ge = W ? B.ownerDocument.getElementById(W) : null;
          ge && ce.contains(ge) && L.preventDefault();
        },
        children: /* @__PURE__ */ j(wr.Provider, { value: ye, children: [
          ae && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ l(
            "div",
            {
              ref: se,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ l(
                Fs,
                {
                  keepOpen: !0,
                  onClick: V,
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
const xn = 8, Uc = ({ open: e, x: t, y: n, onClose: r, children: i, containerRef: o, label: c = "Context menu", theme: u, morph: d = !0 }) => {
  const v = gn(), f = u ? { theme: u, attrs: { "data-theme": u } } : v ? _i(void 0, v) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: g } = f, a = mt(), p = me(12, 14, a), h = D(null), w = Pi(), [b, S] = le(!1), [$, H] = le([]), [M, oe] = le(null), z = Qr();
  yr((w == null ? void 0 : w.document) ?? null, e ? { x: t, y: n } : null), fe(() => {
    if (e)
      return z.setHighlighted(-1, "keyboard"), Li(r);
  }, [e, r]);
  const se = D({ left: t, top: n });
  e && (se.current = { left: t, top: n });
  const y = ee(() => ({ left: se.current.left, top: se.current.top, width: 0, height: 0 }), []), m = Gn({
    visible: !0,
    morph: d,
    anchor: y,
    cloneOnUnmount: !0
  }), T = D(() => {
  }), E = D(() => {
  }), I = D(() => {
  });
  Jr(e, z, T), Xe(() => {
    if (!e || z.highlightedIndex < 0 || z.pointerDriven) return;
    const U = h.current;
    un(
      U == null ? void 0 : U.querySelector(`[data-ei="${z.highlightedIndex}"]`),
      "nearest",
      U
    );
  }, [e, z.highlightedIndex, z.pointerDriven]), ei(e, E), Zr(e, z, T, h, $.length > 0, I);
  const G = D(null), te = ee((U) => {
    var X;
    if (U) {
      U.addEventListener("keydown", T.current, { capture: !0 }), U.addEventListener("wheel", E.current, { passive: !1 });
      const Q = U.ownerDocument;
      G.current = Q, Q.addEventListener("keydown", I.current, { capture: !0 });
    } else
      (X = G.current) == null || X.removeEventListener("keydown", I.current, { capture: !0 }), G.current = null;
    h.current = U, S(!!U), m(U);
  }, [m]), [O, Y] = le(null);
  return Xe(() => {
    var P;
    if (!e || !b || !h.current) return;
    const U = h.current, X = U.offsetWidth, Q = U.offsetHeight, V = w ?? null, N = (V ? Dn(V) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Pe = (P = o == null ? void 0 : o.current) == null ? void 0 : P.getBoundingClientRect(), Ne = Pe ? Math.min(Pe.right, N.x + N.width) : N.x + N.width, he = Pe ? Math.min(Pe.bottom, N.y + N.height) : N.y + N.height, be = Pe ? Math.max(Pe.left, N.x) : N.x, qe = Pe ? Math.max(Pe.top, N.y) : N.y;
    let et = Math.max(qe + xn, se.current.top), Qe = Math.max(be + xn, se.current.left);
    Qe + X > Ne && (Qe = Math.max(be + xn, Ne - X - xn)), et + Q > he && (et = Math.max(qe + xn, he - Q - xn)), Y({ left: Qe, top: et });
  }, [e, b, t, n, o]), e ? /* @__PURE__ */ j(Ve.Root, { open: e, onOpenChange: (U) => {
    U || r();
  }, modal: !1, children: [
    /* @__PURE__ */ l(Ve.Trigger, { asChild: !0, children: /* @__PURE__ */ l("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ l(Ve.Portal, { children: /* @__PURE__ */ l(jr.Provider, { value: g, children: /* @__PURE__ */ l(Wr.Provider, { value: f.attrs, children: /* @__PURE__ */ l(Ur.Provider, { value: { chain: $, setChain: H, morph: d, keyboardOpened: M, setKeyboardOpened: oe }, children: /* @__PURE__ */ l(wr.Provider, { value: z, children: /* @__PURE__ */ l(
      Ve.Content,
      {
        ref: te,
        onPointerMoveCapture: qr,
        ...f.attrs,
        "aria-label": c,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: p,
          left: (O == null ? void 0 : O.left) ?? se.current.left,
          top: (O == null ? void 0 : O.top) ?? se.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: z.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Xc = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: i = !1, trailing: o, children: c }) => {
  const u = mt(), d = { padding: `${me(8, 12, u)}px ${me(12, 16, u)}px`, fontSize: me(12, 14, u) }, v = Xr(), f = D(v);
  f.current = v;
  const g = D(null), a = zi();
  fe(() => {
    var b;
    const w = { label: Zi(c), activate: () => {
      r || e();
    } };
    return g.current = w, (b = f.current) == null ? void 0 : b.register(w);
  }, []);
  const p = v && g.current ? v.items.indexOf(g.current) : -1, h = !r && p >= 0 && p === v.highlightedIndex;
  return /* @__PURE__ */ j(
    Ve.Item,
    {
      "data-ei": p >= 0 ? p : void 0,
      onClick: (w) => {
        if (!r) {
          if (a.takeGhost()) {
            w.preventDefault();
            return;
          }
          e();
        }
      },
      onPointerMove: (w) => {
        !r && v && p >= 0 && br(w.nativeEvent) && v.setHighlighted(p, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: d,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${i ? "ui-item-selected" : ""} ${h ? "ui-item-highlighted" : ""}`,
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
  for (const p of e ?? []) {
    if (!p) continue;
    const h = String(p.label ?? "").trim(), w = no(p.count);
    if (!h || w <= 0) continue;
    const b = Bs.includes(p.kind) ? p.kind : "note", S = Gs({ kind: b, severity: p.severity }), $ = p.detail == null ? void 0 : String(p.detail).trim() || void 0, H = `${b}\0${S}\0${h}\0${$ ?? ""}`, M = n.get(H);
    if (M !== void 0) {
      t[M] = { ...t[M], count: t[M].count + w };
      continue;
    }
    n.set(H, t.length), t.push({ kind: b, severity: S, label: h, count: w, ...$ ? { detail: $ } : {} });
  }
  t.sort((p, h) => yi[h.severity] - yi[p.severity] || bi[h.kind] - bi[p.kind] || p.label.localeCompare(h.label));
  let r = 0, i = 0, o = 0, c = 0;
  for (const p of t)
    c += p.count, p.severity === "error" ? r += p.count : p.severity === "warning" ? i += p.count : o += p.count;
  const u = t[0] ?? null, d = [];
  r > 0 && d.push(`${r} ${r === 1 ? "error" : "errors"}`), i > 0 && d.push(`${i} ${i === 1 ? "warning" : "warnings"}`), o > 0 && d.push(`${o} ${o === 1 ? "note" : "notes"}`);
  const v = t.map((p) => {
    const h = p.count > 1 ? ` (×${p.count})` : "", w = p.detail ? ` — ${p.detail}` : "";
    return `${p.label}${h}${w}`;
  }).join("; "), f = d.length > 0 ? `${d.join(", ")}${v ? ` · ${v}` : ""}` : "", g = u ? `${u.label}${u.count > 1 ? ` ×${u.count}` : ""}` : "", a = t.length > 1 ? ` +${t.length - 1} more` : "";
  return {
    items: t,
    primary: u,
    errorCount: r,
    warningCount: i,
    infoCount: o,
    totalCount: c,
    hasErrors: r > 0,
    text: f,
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
  const n = Math.max(0, e.width), r = Math.max(0, e.height), i = Math.min(n, Math.max(0, t)), o = Math.min(js, Math.max(0, r * 0.35)), c = Math.max(0, r - o), u = Math.max(8, Math.min(12, c - 4)), v = i >= u + 11 ? n - i + 2 : n - i + Math.max(0, (i - u) / 2), f = Math.max(0, (c - u) / 2);
  return {
    laneX: n - i,
    laneWidth: i,
    markerX: v,
    markerY: f,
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
  const d = Xs(i.severity, r), v = o.x + u.laneX, f = o.x + u.markerX, g = o.y + u.markerY, a = u.markerSize, p = !!t.highlighted || (t.hoverAmount ?? 0) > 0.05;
  e.save(), e.globalAlpha = 1, p && (e.fillStyle = d, e.globalAlpha = 0.13, wi(e, v + 1, o.y + 2, u.laneWidth - 2, o.height - u.bottomGuard - 4, 4), e.fill(), e.globalAlpha = 1), e.strokeStyle = d, e.fillStyle = d, e.lineWidth = 1.25, e.lineCap = "round", e.lineJoin = "round";
  const h = f + a / 2, w = g + a / 2, b = a * 0.42;
  if (i.kind === "validation" ? (i.severity === "error" ? (e.beginPath(), e.arc(h, w, b, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), e.moveTo(h, w - b), e.lineTo(h + b, w + b * 0.86), e.lineTo(h - b, w + b * 0.86), e.closePath(), e.stroke()), e.beginPath(), e.moveTo(h, w - b * 0.46), e.lineTo(h, w + b * 0.12), e.stroke(), e.beginPath(), e.arc(h, w + b * 0.52, 0.75, 0, Math.PI * 2), e.fill()) : i.kind === "override" ? (e.beginPath(), e.moveTo(h, w - b), e.lineTo(h + b, w), e.lineTo(h, w + b), e.lineTo(h - b, w), e.closePath(), e.stroke(), e.beginPath(), e.arc(h, w, 1.25, 0, Math.PI * 2), e.fill()) : i.kind === "link" ? (e.beginPath(), e.arc(h - b * 0.38, w, b * 0.56, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(h + b * 0.38, w, b * 0.56, 0, Math.PI * 2), e.stroke()) : (e.beginPath(), wi(e, h - b, w - b * 0.86, b * 2, b * 1.72, 2), e.stroke(), e.beginPath(), e.moveTo(h - b * 0.48, w - b * 0.34), e.lineTo(h + b * 0.48, w - b * 0.34), e.moveTo(h - b * 0.48, w + b * 0.16), e.lineTo(h + b * 0.22, w + b * 0.16), e.stroke()), i.count > 1) {
    const S = Us(i.count);
    e.font = `600 9px ${c.fontFamily}`, e.textAlign = "left", e.textBaseline = "middle", e.fillText(S, f + u.markerSize + 1, w + 0.5);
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
  return e === "validation" ? /* @__PURE__ */ j("svg", { ...r, children: [
    t === "error" ? /* @__PURE__ */ l("circle", { cx: "12", cy: "12", r: "8.5" }) : /* @__PURE__ */ l("path", { d: "M12 4 20.5 19H3.5Z" }),
    /* @__PURE__ */ l("path", { d: "M12 8.2v4.4" }),
    /* @__PURE__ */ l("path", { d: "M12 15.7h.01" })
  ] }) : e === "override" ? /* @__PURE__ */ j("svg", { ...r, children: [
    /* @__PURE__ */ l("path", { d: "M12 3.5 20.5 12 12 20.5 3.5 12Z" }),
    /* @__PURE__ */ l("path", { d: "M12 12h.01" })
  ] }) : e === "link" ? /* @__PURE__ */ j("svg", { ...r, children: [
    /* @__PURE__ */ l("circle", { cx: "9", cy: "12", r: "4.2" }),
    /* @__PURE__ */ l("circle", { cx: "15", cy: "12", r: "4.2" })
  ] }) : /* @__PURE__ */ j("svg", { ...r, children: [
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
      children: o.items.map((c, u) => /* @__PURE__ */ j(
        "li",
        {
          "data-annotation-kind": c.kind,
          "data-annotation-severity": c.severity,
          className: "flex min-w-0 items-start gap-1.5",
          children: [
            /* @__PURE__ */ l("span", { className: `mt-[1px] shrink-0 ${ec(c.severity)}`, children: /* @__PURE__ */ l(tc, { kind: c.kind, severity: c.severity, size: n ? 13 : 14 }) }),
            /* @__PURE__ */ j("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ j("span", { className: `flex flex-wrap items-baseline gap-x-1.5 gap-y-0 ${n ? "text-[11px]" : "text-xs"}`, children: [
                /* @__PURE__ */ l("span", { className: "shrink-0 text-[10px] font-medium uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: Zs[c.kind] ?? c.kind }),
                /* @__PURE__ */ l("span", { className: "min-w-0 break-words font-medium leading-snug text-[color:var(--ui-text-strong)]", children: c.label }),
                c.count > 1 && /* @__PURE__ */ j(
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
  panelRef: d,
  role: v,
  testId: f,
  mode: g
}) {
  const [a, p] = le(null), h = D(null), w = d ?? h, b = D(null), S = mr(), H = pr() ?? (S == null ? void 0 : S.body) ?? null, M = gn(), oe = t ? `${t.left},${t.top},${t.width},${t.height}` : "", z = Be(
    () => ({ current: t }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [oe]
  );
  z.current = t, fe(() => {
    e || p(null);
  }, [e]), _r({
    anchorRef: n,
    panelRef: w,
    open: e,
    anchorRectRef: z,
    gap: 6,
    maxHeight: 320,
    minHeight: 40,
    onPosition: p
  });
  const se = Gn({
    visible: e,
    anchor: () => t,
    ref: w,
    cloneOnUnmount: !1
  });
  if (fe(() => {
    if (!e || !i) return;
    const T = requestAnimationFrame(() => {
      var E;
      return (E = b.current) == null ? void 0 : E.focus();
    });
    return () => cancelAnimationFrame(T);
  }, [e, i]), !e || !t || !H) return null;
  const y = v ?? (i ? "region" : "tooltip"), m = Math.min(360, Math.max(180, t.width));
  return Di(
    /* @__PURE__ */ j(
      "div",
      {
        ref: se,
        "data-mode": g ?? (M == null ? void 0 : M.mode),
        "data-accent": M == null ? void 0 : M.accent,
        "data-surface": M == null ? void 0 : M.surface,
        "data-context": M == null ? void 0 : M.context,
        "data-testid": f,
        [u]: "",
        role: y,
        "aria-label": r,
        style: {
          position: "fixed",
          top: (a == null ? void 0 : a.top) ?? 0,
          left: Math.max(8, (a == null ? void 0 : a.left) ?? 8),
          width: "max-content",
          minWidth: Math.min(m, 320),
          maxWidth: "min(360px, calc(100vw - 16px))",
          maxHeight: (a == null ? void 0 : a.maxH) ?? 320,
          zIndex: 10001,
          pointerEvents: i ? "auto" : "none",
          visibility: a != null && a.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore flex flex-col overflow-hidden rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] text-[color:var(--ui-text)] shadow-2xl",
        onPointerDown: (T) => T.stopPropagation(),
        onMouseDown: (T) => {
          i && T.preventDefault(), T.stopPropagation();
        },
        onClick: (T) => T.stopPropagation(),
        children: [
          i && /* @__PURE__ */ j("div", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--ui-border)] px-2.5 py-1.5", children: [
            /* @__PURE__ */ l("span", { className: "min-w-0 truncate text-[11px] font-semibold text-[color:var(--ui-text-strong)]", children: r }),
            /* @__PURE__ */ l(
              "button",
              {
                ref: b,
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
    H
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
function xi(e) {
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
  if (t && xi(t)) {
    t.focus();
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(rc))
      if (xi(r)) {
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
  className: d = "",
  style: v,
  ...f
}) {
  const g = D(null), a = D(null), [p, h] = le(null), w = (z) => {
    g.current = z, typeof o == "function" ? o(z) : o && (o.current = z);
  };
  Xe(() => {
    if (e) return;
    const z = g.current;
    if (!z || (a.current = z.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const se = new ResizeObserver(() => {
      a.current = z.getBoundingClientRect().width;
    });
    return se.observe(z), () => se.disconnect();
  }, [e]), Xe(() => {
    if (!e || t !== "auto") {
      h(null);
      return;
    }
    h(a.current);
    const z = requestAnimationFrame(() => h(null));
    return () => cancelAnimationFrame(z);
  }, [e, t]);
  const [b, S] = le(!1), [$, H] = le(null), M = D(!1);
  Xe(() => {
    if (e) {
      M.current = !0, S(!1), H(null);
      return;
    }
    if (!M.current || t !== "auto") return;
    M.current = !1, S(!0);
    let z = 0, se = 0;
    return (() => {
      var E;
      const m = (E = g.current) == null ? void 0 : E.firstElementChild, T = (m == null ? void 0 : m.getBoundingClientRect().width) ?? 0;
      T > 0 ? (z = requestAnimationFrame(() => H(T)), se = window.setTimeout(() => {
        S(!1), H(null);
      }, qt + 30)) : S(!1);
    })(), () => {
      cancelAnimationFrame(z), window.clearTimeout(se);
    };
  }, [e, t]);
  const oe = e ? p ?? n : b ? $ ?? n : t === "auto" ? "auto" : t;
  return /* @__PURE__ */ j(
    "div",
    {
      ...f,
      ref: w,
      className: `relative ${u ? "flex" : "inline-flex"} ${c ? "shrink-0" : ""} ${d}`,
      style: {
        ...v,
        width: u ? "100%" : oe,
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
    ...c.map((d) => d.value.toLowerCase())
  ].join(`
`);
  if (!n.every((d) => u.includes(d))) return { matched: !1 };
  if (n.every((d) => r.includes(d) || o.includes(d))) return { matched: !0 };
  for (const d of n) {
    const v = c.find((f) => f.value.toLowerCase().includes(d));
    if (v) {
      const f = v.value.trim();
      return { matched: !0, detail: `${v.label}: ${f.length > 48 ? `${f.slice(0, 47)}…` : f}` };
    }
    if (i.includes(d)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function oo(e, t, n) {
  const r = cc(n), i = r.length > 0, o = new Map(t.map((v) => [v.key, v])), c = [];
  for (const v of e) {
    const { matched: f, detail: g } = ac(v, v.group ? o.get(v.group) : void 0, r);
    f && c.push({ item: v, detail: g });
  }
  const u = new Set(c.map((v) => v.item.group).filter(Boolean)), d = i ? t.filter((v) => u.has(v.key) || v.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: c, visibleGroups: d, hasQuery: i };
}
function lc(e) {
  var f;
  const { hits: t, visibleGroups: n, hasQuery: r } = oo(e.items, e.groups, e.query), i = [];
  e.query.trim();
  const o = e.items.filter((g) => g.pinned), c = e.items.filter((g) => !g.pinned), u = t.filter((g) => g.item.pinned), d = t.filter((g) => !g.item.pinned);
  if (!r) {
    for (const g of o) i.push({ kind: "item", hit: { item: g } });
    if (e.browseAll) {
      for (const g of c) i.push({ kind: "item", hit: { item: g } });
      return i;
    }
    if (e.browseGroups !== !1)
      for (const g of n) {
        i.push({ kind: "group", group: g });
        const a = ((f = e.expandedGroups) == null ? void 0 : f.has(g.key)) ?? !1;
        if (e.includeGroupItems)
          for (const p of c)
            p.group === g.key && i.push({ kind: "item", hit: { item: p }, hidden: !a });
        else if (a)
          for (const p of c)
            p.group === g.key && i.push({ kind: "item", hit: { item: p } });
      }
    return i;
  }
  for (const g of u) i.push({ kind: "item", hit: g });
  const v = /* @__PURE__ */ new Set();
  for (const g of n) {
    i.push({ kind: "group", group: g }), v.add(g.key);
    for (const a of d)
      a.item.group === g.key && i.push({ kind: "item", hit: a });
  }
  for (const g of d)
    (!g.item.group || !v.has(g.item.group)) && i.push({ kind: "item", hit: g });
  return i.length === 0 && (i.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((g, a) => {
    i.push({ kind: "action", label: g, actionIndex: a });
  })), i;
}
const uc = Jt.forwardRef(function({ itemId: t, label: n, box: r, iconSize: i, tabIndex: o, style: c, buttonRef: u, onActivate: d, onEscape: v, onTab: f }, g) {
  const a = vr(() => {
  }, !1), p = ee((h) => {
    u == null || u(h), typeof g == "function" ? g(h) : g && (g.current = h);
  }, [u, g]);
  return /* @__PURE__ */ l(
    "button",
    {
      ref: p,
      type: "button",
      tabIndex: o,
      "data-search-edit": t,
      "aria-label": n,
      title: n,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Alt+Enter",
      className: "ui-press pointer-events-auto flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
      style: { width: r, height: r, ...c },
      onMouseDown: (h) => {
        h.preventDefault(), h.stopPropagation();
      },
      onPointerDown: (h) => {
        h.stopPropagation(), a.onPointerDown(h);
      },
      onPointerUp: (h) => {
        h.stopPropagation(), a.onPointerUp(h);
      },
      onPointerCancel: (h) => {
        h.stopPropagation(), a.onPointerCancel();
      },
      onClick: (h) => {
        h.preventDefault(), h.stopPropagation(), a.onClick(h), !a.takeGhost() && d();
      },
      onKeyDown: (h) => {
        h.key === "Escape" ? (h.preventDefault(), h.stopPropagation(), v()) : h.key === "Tab" && (h.preventDefault(), h.stopPropagation(), f(h.shiftKey));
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
  placeholder: d = "Search…",
  query: v,
  onQueryChange: f,
  onSelect: g,
  onSelectGroup: a,
  onClose: p,
  closeOnSelect: h = !0,
  openOnFocus: w = !0,
  expandableGroups: b = !1,
  browseExpanded: S = !1,
  groupExpandMode: $ = "multiple",
  browseAll: H = !1,
  selectedId: M,
  autoFocus: oe = !0,
  collapsedWidth: z = 128,
  expandedWidth: se = 288,
  panelWidth: y,
  panelMinWidth: m,
  keepAllRows: T = !1,
  maxMenuHeight: E = 420,
  theme: I = "light",
  morph: G = !0,
  emptyTitle: te,
  emptyHint: O,
  renderEmpty: Y,
  emptyActions: U,
  leadingActions: X,
  hideLeadingOnEmpty: Q = !1,
  footerActions: V,
  fieldActions: ye,
  multiple: N,
  open: Pe,
  onOpenChange: Ne,
  hideTrigger: he = !1,
  anchorRef: be,
  portalTarget: qe,
  renderTrigger: et,
  renderItem: Qe,
  editRecord: P,
  onEditPendingChange: re,
  onEditExitTab: _,
  highlightOnOpen: ae = !0,
  ref: pe
}) {
  const Me = v !== void 0, ve = Ei(), [lt, Ke] = le(""), ne = Me ? v : lt, ze = ee((s) => {
    Me || Ke(s), f == null || f(s);
  }, [Me, f]), L = Pe !== void 0, [B, ce] = le(!1), J = L ? Pe : B, W = ee((s) => {
    L || ce(s), Ne == null || Ne(s);
  }, [L, Ne]), [ge, ct] = le(n === "inline"), ut = Be(() => t.map((s) => s.key).join("\0"), [t]), He = Be(() => new Set(ut ? ut.split("\0") : []), [ut]), [at, Lt] = le(() => S ? He : /* @__PURE__ */ new Set()), [St, gt] = le(!1), [Se, tn] = le(0), jt = D(0), Rt = D(!1), $t = D(null), vt = D(null), Re = ee((s, x = "keyboard") => {
    const R = x === "pointer";
    jt.current === s && Rt.current === R || (jt.current = s, Rt.current = R, tn(s));
  }, []), Et = ee((s, x) => {
    br(x.nativeEvent) && Re(s, "pointer");
  }, [Re]), Ae = D(null), Dt = D(null), nn = D(null), Ge = D(null), At = D(null), Tt = D(0), C = mr();
  yr(C);
  const F = pr(), ie = Yr(), Ee = Gr(), Ue = Ms(), Je = Ji(), xe = Kr(), Oe = mt(), Ze = it ? Math.max(32, me(32, 44, Oe)) : 20, dt = it ? Math.max(16, me(16, 20, Oe)) : 14, xt = 8 + (((ye == null ? void 0 : ye.length) || 0) + (ne ? 1 : 0)) * (xe.box + 2), [je, Mt] = le({ top: 0, left: 0, maxH: 288, ready: !1 }), [Yn, xr] = le(0), kr = he && y == null;
  _r({
    anchorRef: be ?? Ae,
    panelRef: Ge,
    open: J && (!kr || Yn > 0),
    maxHeight: E,
    anchorRectRef: At,
    onPosition: (s) => Mt({ top: s.top, left: s.left, maxH: s.maxH, ready: s.ready })
  }), Xe(() => {
    const s = (be == null ? void 0 : be.current) ?? Ae.current;
    !J || !s || xr(s.getBoundingClientRect().width);
  }, [J, ge, be]);
  const [vn, Cn] = le(!1);
  fe(() => {
    J && Cn(!0);
  }, [J]);
  const Un = Gn({
    visible: J,
    morph: G,
    anchor: () => {
      var s;
      return ((s = (be == null ? void 0 : be.current) ?? Ae.current) == null ? void 0 : s.getBoundingClientRect()) ?? null;
    },
    ref: Ge,
    cloneOnUnmount: !0,
    onClosed: () => Cn(!1)
  });
  fe(() => {
    var x;
    if (!vn) return;
    const s = (x = Ge.current) == null ? void 0 : x.querySelector("[data-search-scroller]");
    if (s)
      return Br(s);
  }, [vn]);
  const dn = (U || []).map(
    (s) => typeof s.label == "function" ? s.label(ne) : s.label
  ), Ce = Be(
    () => lc({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: T ? "" : ne,
      browseGroups: w || S || b,
      browseAll: H,
      expandedGroups: at,
      emptyActionLabels: dn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, ne, T, w, S, b, H, at, dn.join("\0")]
  ), Ft = Be(
    () => (X || []).map((s, x) => ({
      kind: "action",
      label: typeof s.label == "function" ? s.label(ne) : s.label,
      actionIndex: x,
      source: "leading"
    })),
    [X, ne]
  ), rn = Be(
    () => (V || []).map((s, x) => ({
      kind: "action",
      label: typeof s.label == "function" ? s.label(ne) : s.label,
      actionIndex: x,
      source: "footer"
    })),
    [V, ne]
  ), Wt = Ce.some((s) => s.kind === "empty"), ft = Ft.length > 0 && !(Q && Wt), tt = ft ? Ft.length : 0, yt = Be(
    () => [...ft ? Ft : [], ...Ce, ...rn],
    [ft, Ft, Ce, rn]
  ), bt = !!a || b && !ne.trim(), ht = Be(
    () => yt.map((s, x) => ({ row: s, index: x })).filter((s) => !(s.row.kind === "empty" || s.row.kind === "item" && s.row.hidden || s.row.kind === "group" && !bt)),
    [yt, bt]
  ), fn = (b || S) && !ne.trim(), Pn = J && Se >= 0 && ht.some((s) => s.index === Se) ? `${ve}-opt-${Se}` : void 0, We = !!N, yn = Be(
    () => e.filter((s) => s.checkable !== !1).map((s) => s.id),
    [e]
  ), Mn = Be(() => ne.trim() ? oo(e, t, ne).hits.filter((s) => s.item.checkable !== !1).map((s) => s.item.id) : yn, [e, t, ne, yn]), on = Be(() => new Set(Mn), [Mn]), Sr = Be(() => {
    const s = new Set((N == null ? void 0 : N.disabledIds) ?? []);
    for (const x of e) x.disabled && s.add(x.id);
    return Array.from(s);
  }, [e, N == null ? void 0 : N.disabledIds]), ke = qi({
    mode: (N == null ? void 0 : N.mode) ?? "draft",
    selectedIds: (N == null ? void 0 : N.selectedIds) ?? Wi,
    itemIds: yn,
    visibleIds: Mn,
    max: N == null ? void 0 : N.max,
    disabledIds: Sr,
    indicator: N == null ? void 0 : N.indicator,
    onCommit: N == null ? void 0 : N.onCommit,
    onDraftChange: N == null ? void 0 : N.onDraftChange,
    onToggle: N == null ? void 0 : N.onToggle
  }), In = D(ke.reset);
  In.current = ke.reset;
  const Ln = typeof (N == null ? void 0 : N.commitLabel) == "function" ? N.commitLabel(ke.count) : (N == null ? void 0 : N.commitLabel) ?? `Select ${ke.count}`, [pt, Xn] = le(null), wt = D(null), Rn = D(!0), Kt = D(re);
  Kt.current = re, fe(() => (Rn.current = !0, () => {
    var s;
    Rn.current = !1, wt.current && (wt.current = null, (s = Kt.current) == null || s.call(Kt, !1));
  }), []);
  const An = D(/* @__PURE__ */ new Map()), Qn = D(null), [Kn, kt] = le({}), [_t, Jn] = le(null), bn = Be(
    () => new Set((N == null ? void 0 : N.disabledIds) ?? []),
    [N == null ? void 0 : N.disabledIds]
  ), Gt = ee((s) => !!s.disabled || We && bn.has(s.id), [We, bn]), Nt = ee((s) => {
    if (!s || s.kind !== "item" || s.hidden) return null;
    const x = s.hit.item;
    if (!ic(x) || Gt(x)) return null;
    const R = oc(x, P);
    return R ? { item: x, action: R } : null;
  }, [P, Gt]), sn = Be(() => {
    if (!P || pt) return [];
    const s = [];
    return Ce.forEach((x, R) => {
      const K = Nt(x);
      K && s.push({ item: K.item, rowIndex: tt + R, action: K.action });
    }), s;
  }, [P, pt, Ce, tt, Nt]), zn = Be(
    () => it ? sn : sn.filter((s) => s.rowIndex === Se),
    [sn, Se]
  ), cn = ee(() => {
    const s = Ge.current;
    if (!s) return;
    const x = s.getBoundingClientRect(), R = s.querySelector("[data-search-scroller]"), K = (R == null ? void 0 : R.getBoundingClientRect()) ?? x;
    let q = K.top;
    for (const Le of s.querySelectorAll("[data-sticky-header]"))
      for (const _e of Array.from(Le.children)) {
        const rt = _e.getBoundingClientRect();
        rt.height > 0 && rt.top <= K.top + 1 && rt.bottom > q && rt.bottom < K.bottom && (q = Math.min(rt.bottom, K.bottom));
      }
    const ue = {
      top: Math.round(Math.max(0, q - x.top)),
      right: Math.round(Math.max(0, x.right - K.right)),
      bottom: Math.round(Math.max(0, x.bottom - K.bottom)),
      left: Math.round(Math.max(0, K.left - x.left))
    };
    Jn((Le) => JSON.stringify(Le) === JSON.stringify(ue) ? Le : ue);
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
      zt.bottom <= q || zt.top >= K.bottom || (Te[Le.item.id] = {
        top: Math.round(zt.top - x.top),
        left: Math.round(zt.left - x.left),
        width: Math.round(Xt ? zt.width : Ze),
        height: Math.round(Xt ? zt.height : Ze)
      });
    }
    kt((Le) => JSON.stringify(Le) === JSON.stringify(Te) ? Le : Te);
  }, [sn, zn, Ze]);
  Xe(() => {
    !J || pt || !P || cn();
  }, [J, pt, P, cn, Ce, at, Se, ne, je.ready, je.left, je.top, e, ke.count]), fe(() => {
    var q, ue;
    if (!J || pt || !P) return;
    const s = (q = Ge.current) == null ? void 0 : q.querySelector("[data-search-scroller]");
    if (!s) return;
    let x = 0;
    const R = () => {
      x || (x = requestAnimationFrame(() => {
        x = 0, cn();
      }));
    };
    s.addEventListener("scroll", R, { passive: !0 }), window.addEventListener("resize", R);
    let K = null;
    if (typeof ResizeObserver < "u") {
      K = new ResizeObserver(R), K.observe(s);
      for (const Ie of ((ue = Ge.current) == null ? void 0 : ue.querySelectorAll("[data-search-group-items]")) ?? [])
        K.observe(Ie);
    }
    return () => {
      s.removeEventListener("scroll", R), window.removeEventListener("resize", R), K == null || K.disconnect(), x && cancelAnimationFrame(x);
    };
  }, [J, pt, P, cn, at]);
  const hn = ee(() => {
    const s = (be == null ? void 0 : be.current) ?? Ae.current;
    if (!s) return null;
    const x = [];
    Dt.current && x.push(Dt.current), x.push(...Array.from(s.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const R of x) {
      if (!R.isConnected || R.getAttribute("tabindex") === "-1" || R.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const K = R.ownerDocument.defaultView;
      if (K) {
        const q = K.getComputedStyle(R);
        if (q.display === "none" || q.visibility === "hidden") continue;
      }
      return R;
    }
    return null;
  }, [be]), Yt = ee(() => {
    var s;
    (s = hn()) == null || s.focus({ preventScroll: !0 });
  }, [hn]), k = ee((s) => {
    var Ie;
    if (wt.current) return;
    const x = Ce.find((Te) => Te.kind === "item" && !Te.hidden && Te.hit.item.id === s), R = Nt(x);
    if (!R) return;
    const { item: K, action: q } = R;
    wt.current = s, Xn(s), (Ie = Kt.current) == null || Ie.call(Kt, !0);
    let ue;
    try {
      ue = Promise.resolve(q.open());
    } catch {
      ue = Promise.resolve("unavailable");
    }
    ue.catch(() => "unavailable").then(() => {
      var ot, Xt, zt;
      if (!Rn.current) return;
      wt.current = null, Xn(null), (ot = Kt.current) == null || ot.call(Kt, !1);
      const Te = ((Xt = (be == null ? void 0 : be.current) ?? Ae.current) == null ? void 0 : Xt.ownerDocument) ?? document, Le = Te.activeElement, _e = Le instanceof Element ? Le : null;
      (!_e || _e === Te.body || _e === Te.documentElement || !!((zt = _e.closest) != null && zt.call(_e, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Yt();
    });
  }, [Ce, Nt, Yt, be]), A = ee((s) => {
    const x = An.current.get(s);
    return !x || !x.isConnected ? !1 : (x.focus({ preventScroll: !0 }), !0);
  }, []), Z = ee(() => {
    Yt();
  }, [Yt]), we = ee((s) => {
    if (_) {
      _(s);
      return;
    }
    const x = hn();
    if (x) {
      const R = Bn(x), K = s ? R.prev[0] : R.next[0];
      K ? K.focus() : x.blur();
    }
  }, [_, hn]), de = ee((s = !0) => {
    var x;
    wt.current || (W(!1), n === "expandable" && ((x = Dt.current) == null || x.blur(), ct(!1), s && requestAnimationFrame(() => {
      ro(Ae.current) && io(Ae.current, nn.current);
    })), L || ze(""), Re(0), Lt(S ? He : /* @__PURE__ */ new Set()), p == null || p());
  }, [n, p, ze, S, He, L, W]);
  fe(() => {
    if (ne.trim() || !S) {
      Lt((s) => s.size ? /* @__PURE__ */ new Set() : s);
      return;
    }
    Lt((s) => s.size === He.size && [...He].every((x) => s.has(x)) ? s : He);
  }, [ne, S, He]);
  const $e = D(!1), Fe = D(!1);
  Xe(() => {
    if (!J) {
      $e.current = !1, Fe.current = !1, gt(!1), S || Lt((q) => q.size ? /* @__PURE__ */ new Set() : q);
      return;
    }
    if ($e.current || !b || ne.trim()) return;
    const s = M ? [M] : [...(N == null ? void 0 : N.selectedIds) ?? []], x = new Set(s), R = x.size ? t.filter((q) => e.some((ue) => ue.group === q.key && x.has(ue.id))).map((q) => q.key) : [];
    if (R.length === 0) {
      $e.current = !0;
      return;
    }
    const K = $ === "single" ? R.slice(0, 1) : R;
    if (!K.every((q) => at.has(q))) {
      Fe.current = !0, gt(!0), Lt(new Set(K));
      return;
    }
    if (ae && M) {
      const q = yt.findIndex((ue) => ue.kind === "item" && ue.hit.item.id === M);
      q >= 0 && Re(q);
    }
    $e.current = !0;
  }, [J, b, ne, t, e, M, N == null ? void 0 : N.selectedIds, $, at, yt, ae, Re, S]);
  const De = ee((s) => {
    Lt((x) => {
      const R = new Set(x);
      return R.has(s) ? R.delete(s) : ($ === "single" && R.clear(), R.add(s)), R;
    });
  }, [$]), nt = ee(() => {
    var x;
    if (J) {
      (x = Dt.current) == null || x.focus();
      return;
    }
    if (In.current(), n === "expandable" && !ge) {
      const R = Ae.current;
      if (R) {
        const K = R.style.transition, q = R.style.width;
        R.style.transition = "none", R.style.width = `${se}px`;
        const ue = R.getBoundingClientRect();
        At.current = { left: ue.left, top: ue.top, width: ue.width, height: ue.height }, R.style.width = q, R.offsetWidth, R.style.transition = K, window.clearTimeout(Tt.current), Tt.current = window.setTimeout(() => {
          At.current = null;
        }, qt + 80);
      }
    }
    ct(!0), W(!0);
    const s = M ? Ce.findIndex((R) => R.kind === "item" && R.hit.item.id === M) : -1;
    Re(s >= 0 ? tt + s : ae ? tt : -1);
  }, [J, n, ge, se, tt, Ce, M, ae]);
  fe(() => () => {
    window.clearTimeout(Tt.current), At.current = null;
  }, []), fe(() => {
    J || ($t.current = null), vt.current = null;
  }, [J, ne]), Xe(() => {
    var s;
    n !== "expandable" || !ge || !J || !oe || (s = Dt.current) == null || s.focus({ preventScroll: !0 });
  }, [n, ge, J, oe]);
  const Ct = D(de);
  Ct.current = de;
  const It = J && !he && (n === "inline" || ge);
  fe(() => {
    var K;
    if (!It) return;
    const s = ((K = Ae.current) == null ? void 0 : K.ownerDocument) ?? document, x = s.defaultView;
    if (!x) return;
    const R = (q) => {
      if (q.key !== "Escape" || q.defaultPrevented || wt.current) return;
      const ue = q.target, Ie = s.activeElement, Te = (_e) => {
        var rt, ot;
        return !!_e && (_e instanceof Element || _e.nodeType === 1) && (((rt = _e.closest) == null ? void 0 : rt.call(_e, "[data-search-edit]")) || ((ot = Qn.current) == null ? void 0 : ot.contains(_e)));
      };
      if (Te(Ie) || Te(ue)) return;
      const Le = (_e) => {
        var rt, ot;
        return !!_e && (((rt = Ae.current) == null ? void 0 : rt.contains(_e)) || ((ot = Ge.current) == null ? void 0 : ot.contains(_e)));
      };
      !Le(Ie) && !Le(ue) || (q.preventDefault(), q.stopImmediatePropagation(), Ct.current());
    };
    return x.addEventListener("keydown", R, !0), () => x.removeEventListener("keydown", R, !0);
  }, [It]), fe(() => {
    var R;
    if (!J) return;
    const s = ((R = Ae.current) == null ? void 0 : R.ownerDocument) ?? C;
    if (!s) return;
    const x = (K) => {
      var ue, Ie, Te, Le;
      if (wt.current) return;
      const q = ((ue = K.composedPath) == null ? void 0 : ue.call(K)[0]) ?? K.target;
      !q || typeof q.nodeType != "number" || (Ie = Ae.current) != null && Ie.contains(q) || (Te = Ge.current) != null && Te.contains(q) || (Le = be == null ? void 0 : be.current) != null && Le.contains(q) || de(!1);
    };
    return s.addEventListener("pointerdown", x, !0), () => s.removeEventListener("pointerdown", x, !0);
  }, [J, de, C, be]);
  const Bt = ee((s) => {
    var x;
    if (!wt.current && !(s.kind === "item" && Gt(s.hit.item))) {
      if (s.kind === "item" ? $t.current = s.hit.item.id : (s.kind === "group" || s.kind === "action") && ($t.current = null), s.kind === "group") {
        if (We) {
          const R = (x = N == null ? void 0 : N.groupToken) == null ? void 0 : x.call(N, s.group.key);
          if (R) {
            ke.canToggle(R) && ke.toggle(R);
            return;
          }
          const K = e.filter((q) => q.group === s.group.key && q.checkable !== !1 && on.has(q.id) && !ke.isDisabled(q.id)).map((q) => q.id);
          K.length && ke.toggleGroup(K);
          return;
        }
        a ? (a(s.group), h && de()) : bt && De(s.group.key);
        return;
      }
      if (s.kind === "item") {
        if (We) {
          if (ke.canToggle(s.hit.item.id)) {
            const R = ht.findIndex((q) => q.row === s), K = (q) => {
              const ue = ht[q];
              return (ue == null ? void 0 : ue.row.kind) === "item" ? ue.row.hit.item.id : null;
            };
            vt.current = R < 0 ? null : { up: K(R - 1), down: K(R + 1) }, ke.toggle(s.hit.item.id), Re(-1, "keyboard");
          }
          return;
        }
        g(s.hit.item), h && de();
        return;
      }
      if (s.kind === "action") {
        const R = s.source === "leading" ? X : s.source === "footer" ? V : U, K = R == null ? void 0 : R[s.actionIndex];
        K && K.onClick(ne), h && de();
      }
    }
  }, [de, h, U, V, bt, Gt, e, X, N, We, ht, g, a, ne, ke, Re, De, on]), Ut = (s) => {
    if (ht.length === 0) return;
    const x = vt.current, R = s === 1 ? x == null ? void 0 : x.down : x == null ? void 0 : x.up;
    if (R != null) {
      const Ie = ht.find(
        (Te) => Te.row.kind === "item" && Te.row.hit.item.id === R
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
    const q = ht.findIndex((Ie) => Ie.index === K), ue = q < 0 ? 0 : (q + s + ht.length) % ht.length;
    Re(ht[ue].index);
  };
  yo(pe, () => ({
    moveHighlight: Ut,
    activateHighlighted: () => {
      if (Rt.current) return !1;
      const s = Se >= 0 ? yt[Se] : void 0;
      return s ? (Bt(s), Re(-1, "keyboard"), !0) : !1;
    },
    close: de,
    selectAll: () => {
      We && ke.setAll(!0);
    },
    setSelection: (s) => {
      ke.reset(s);
    },
    editHighlighted: () => {
      if (wt.current) return !1;
      const s = Nt(Se >= 0 ? yt[Se] : void 0);
      return s ? (k(s.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const s = Nt(Se >= 0 ? yt[Se] : void 0);
      return s ? A(s.item.id) : !1;
    },
    isEditing: () => !!wt.current
  }), [yt, Se, Bt, de, Nt, k, A]);
  const Zn = (s) => {
    if (!wt.current) {
      if (P && s.key === "F2" && J) {
        if (Vt(s)) return;
        s.preventDefault(), s.stopPropagation();
        const x = Nt(Se >= 0 ? yt[Se] : void 0);
        x && A(x.item.id);
        return;
      }
      if (P && s.key === "Enter" && s.altKey && J) {
        if (Vt(s)) return;
        s.preventDefault(), s.stopPropagation();
        const x = Nt(Se >= 0 ? yt[Se] : void 0);
        x && k(x.item.id);
        return;
      }
      if (We && (s.metaKey || s.ctrlKey) && s.key.toLowerCase() === "a") {
        s.preventDefault(), s.stopPropagation(), ke.setAll(!0);
        return;
      }
      if (s.key === "ArrowDown")
        s.preventDefault(), J ? Ut(1) : nt();
      else if (s.key === "ArrowUp")
        s.preventDefault(), Ut(-1);
      else if ((s.key === "ArrowRight" || s.key === "ArrowLeft") && b && J && !ne.trim()) {
        const x = yt[Se];
        if ((x == null ? void 0 : x.kind) === "group") {
          const R = at.has(x.group.key);
          (s.key === "ArrowRight" || R) && (s.preventDefault(), De(x.group.key));
        } else if ((x == null ? void 0 : x.kind) === "item" && s.key === "ArrowLeft" && x.hit.item.group) {
          s.preventDefault();
          const R = x.hit.item.group;
          at.has(R) && De(R);
          const K = yt.findIndex((q) => q.kind === "group" && q.group.key === R);
          K >= 0 && Re(K);
        }
      } else if (s.key === "Enter") {
        if (s.preventDefault(), Vt(s)) return;
        const x = yt[Se] ?? yt[0];
        x && Bt(x);
      } else s.key === "Escape" && (s.preventDefault(), de());
    }
  }, ni = (s) => {
    wt.current || n === "expandable" && !ge || (ze(s), J || W(!0));
  };
  fe(() => {
    if (T) {
      const x = ne.trim().toLowerCase();
      if (!x) {
        const K = M ? Ce.findIndex((q) => q.kind === "item" && q.hit.item.id === M) : -1;
        Re(K >= 0 ? tt + K : -1);
        return;
      }
      const R = Ce.findIndex((K) => K.kind === "item" && K.hit.item.label.toLowerCase().includes(x));
      Re(R >= 0 ? tt + R : -1);
      return;
    }
    if (L) {
      const x = ne.trim().toLowerCase();
      if (!!x && e.some((q) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (q.tone !== "create" || !We) && (q.id.toLowerCase() === x || q.label.toLowerCase() === x)
      ))) {
        Re(-1);
        return;
      }
      const K = Ce.findIndex((q) => q.kind === "item" && q.hit.item.tone !== "create");
      if (K >= 0) {
        Re(tt + K);
        return;
      }
    }
    const s = Ce.findIndex((x) => x.kind === "item");
    Re(s >= 0 ? tt + s : tt);
  }, [ne]), fe(() => {
    if (!J || ne.trim()) return;
    const s = M ? Ce.findIndex((x) => x.kind === "item" && x.hit.item.id === M) : -1;
    Re(s >= 0 ? tt + s : ae ? tt : -1);
  }, [J]), Xe(() => {
    J && In.current();
  }, [J]);
  const ri = (s) => /* @__PURE__ */ j("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    ye == null ? void 0 : ye.map((x) => /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        "aria-label": x.label,
        title: x.label,
        tabIndex: ge ? 0 : -1,
        onMouseDown: (R) => R.preventDefault(),
        onClick: () => {
          x.onClick(ne, { close: de }), x.keepOpen || de();
        },
        style: { width: xe.box, height: xe.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": x.key,
        children: /* @__PURE__ */ l(
          "span",
          {
            style: { width: xe.icon, height: xe.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: x.icon
          }
        )
      },
      x.key
    )),
    ne && /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: ge ? 0 : -1,
        onMouseDown: (x) => x.preventDefault(),
        onClick: s,
        style: { width: xe.box, height: xe.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ l(jn, { size: xe.icon })
      }
    )
  ] }), ii = i === void 0 ? /* @__PURE__ */ l(or, { className: "w-3.5 h-3.5" }) : i, oi = o === void 0 ? ii : o, er = oi ? /* @__PURE__ */ l(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: xe.icon, height: xe.icon },
      children: oi
    }
  ) : null, uo = /* @__PURE__ */ j("div", { className: "relative w-full", children: [
    er,
    /* @__PURE__ */ l(
      "input",
      {
        ref: Dt,
        value: ne,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": J && !pt,
        "aria-controls": `${ve}-listbox`,
        "aria-activedescendant": pt ? void 0 : Pn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": P ? "Alt+Enter F2" : void 0,
        onChange: (s) => ni(s.target.value),
        onFocus: () => {
          w && nt();
        },
        onClick: () => {
          w && nt();
        },
        onKeyDown: Zn,
        placeholder: d,
        style: { paddingRight: xt },
        className: `${ur("sm")} w-full ${er ? "pl-8" : ""}`
      }
    ),
    ri(() => {
      ze(""), J || nt();
    })
  ] }), fo = /* @__PURE__ */ j("div", { className: "absolute inset-0", children: [
    er,
    /* @__PURE__ */ l(
      "input",
      {
        ref: Dt,
        value: ne,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": J && !pt,
        "aria-controls": `${ve}-listbox`,
        "aria-activedescendant": pt ? void 0 : Pn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": P ? "Alt+Enter F2" : void 0,
        onChange: (s) => ni(s.target.value),
        onFocus: () => {
          w && ge && nt();
        },
        onClick: () => {
          w && ge && nt();
        },
        onKeyDown: Zn,
        placeholder: d,
        tabIndex: ge ? 0 : -1,
        style: { paddingRight: xt },
        className: `${ur("sm")} h-full w-full ${er ? "pl-8" : ""}`
      }
    ),
    ri(() => {
      ze(""), !J && ge && nt();
    })
  ] });
  fe(() => {
    if (!J || Rt.current) return;
    const s = Ge.current;
    un(
      s == null ? void 0 : s.querySelector(`[data-search-row="${Se}"]`),
      "nearest",
      (s == null ? void 0 : s.querySelector("[data-search-scroller]")) ?? null
    );
  }, [J, Se]);
  const $r = D(Ce);
  $r.current = Ce;
  const si = D(M);
  si.current = M;
  const ci = D(N == null ? void 0 : N.selectedIds);
  ci.current = N == null ? void 0 : N.selectedIds, Xe(() => {
    if (!J || !Fe.current || !St) return;
    const s = Ge.current;
    if (!s) return;
    const x = M ? [M] : [...(N == null ? void 0 : N.selectedIds) ?? []];
    if (!x.length) {
      Fe.current = !1;
      return;
    }
    const R = new Set(x), K = Ce.findIndex((ue) => ue.kind === "item" && R.has(ue.hit.item.id));
    if (K < 0) {
      Fe.current = !1;
      return;
    }
    const q = s.querySelector(`[data-search-row="${tt + K}"]`);
    q && (un(q, "center", s.querySelector("[data-search-scroller]") ?? null), Fe.current = !1);
  }, [J, at, Ce, M, N == null ? void 0 : N.selectedIds, St, tt]), Xe(() => {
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
      var R;
      let s = -1;
      const x = si.current;
      if (x)
        s = $r.current.findIndex((K) => K.kind === "item" && K.hit.item.id === x);
      else {
        const K = ci.current;
        if (K && K.length) {
          const q = new Set(K);
          s = $r.current.findIndex((ue) => ue.kind === "item" && q.has(ue.hit.item.id));
        }
      }
      return s < 0 ? null : ((R = Ge.current) == null ? void 0 : R.querySelector(`[data-search-row="${s}"]`)) ?? null;
    }
  }), Er = (s, x, R = !1) => {
    const K = Se === x, q = !We && M !== void 0 && s.hit.item.id === M, ue = We ? ke.isSelected(s.hit.item.id) : q, Ie = Gt(s.hit.item), Te = We && !ke.canToggle(s.hit.item.id), Le = s.hit.item.tone === "create" ? I === "light" ? { background: K ? "#d1fae5" : "#ecfdf5", color: K ? "#065f46" : "#047857" } : { background: K ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: K ? "#d1fae5" : "#6ee7b7" } : void 0, rt = !!P && s.hit.item.tone !== "create" && s.hit.item.checkable !== !1 && !Ie ? /* @__PURE__ */ l(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Ze, height: Ze }
      }
    ) : void 0;
    return /* @__PURE__ */ j(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ve}-opt-${x}`,
        "aria-selected": ue,
        "aria-disabled": Ie || Te ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": s.hit.item.id,
        "data-search-row": x,
        "data-search-create": s.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (ot) => ot.preventDefault(),
        onPointerMove: (ot) => Et(x, ot),
        onClick: () => Bt(s),
        style: { ...Ee, ...R ? Ue : null, ...s.hit.item.rowStyle, ...Le },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${ie.itemDefault} ${s.hit.item.rowClassName ?? ""} ${q ? "ui-item-selected" : ""} ${K ? "ui-item-highlighted" : ""} ${Ie ? "opacity-30 pointer-events-none" : Te ? "opacity-50" : ""}`,
        children: [
          We && s.hit.item.checkable !== !1 && /* @__PURE__ */ l(lr, { checked: ue, disabled: Ie || Te, indicator: N == null ? void 0 : N.indicator }),
          Qe ? /* @__PURE__ */ j(st, { children: [
            /* @__PURE__ */ l("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Qe(s.hit.item, { checked: ue, disabled: Ie }) }),
            rt
          ] }) : /* @__PURE__ */ j(st, { children: [
            s.hit.item.icon && /* @__PURE__ */ l("span", { className: `${ie.icon} shrink-0`, children: s.hit.item.icon }),
            /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: s.hit.item.label }),
            rt,
            (s.hit.detail || s.hit.item.detail) && /* @__PURE__ */ l("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: s.hit.detail || s.hit.item.detail }),
            q && /* @__PURE__ */ l(dr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${s.hit.item.id}`
    );
  }, ho = (s, x) => {
    var ui;
    const R = at.has(s.group.key), K = b && !ne.trim(), q = bt, ue = q && Se === x, Ie = We ? e.filter((Ye) => Ye.group === s.group.key && on.has(Ye.id) && Ye.checkable !== !1) : [], Te = Ie.filter((Ye) => !ke.isDisabled(Ye.id)).map((Ye) => Ye.id), Le = We ? (ui = N == null ? void 0 : N.groupToken) == null ? void 0 : ui.call(N, s.group.key) : void 0, _e = !!Le && ke.isSelected(Le), rt = _e ? "all" : Te.length > 0 ? ke.groupState(Te) : "none", ot = _e ? Ie.length : Ie.reduce((Ye, mo) => Ye + (ke.isSelected(mo.id) ? 1 : 0), 0), Xt = We && /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${s.group.label}`,
        onMouseDown: (Ye) => Ye.preventDefault(),
        onClick: (Ye) => {
          Ye.stopPropagation(), Le ? ke.toggle(Le) : Te.length && ke.toggleGroup(Te);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Le || Te.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ l(
          lr,
          {
            checked: rt === "all",
            indeterminate: rt === "some",
            disabled: !Le && Te.length === 0,
            indicator: N == null ? void 0 : N.indicator
          }
        )
      }
    ), zt = We ? /* @__PURE__ */ j("span", { className: `shrink-0 tabular-nums text-[10px] ${q ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      ot,
      "/",
      Ie.length
    ] }) : s.group.count !== void 0 && /* @__PURE__ */ l("span", { className: `shrink-0 tabular-nums ${q ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: s.group.count });
    return q ? /* @__PURE__ */ l("div", { "data-sticky-header": !0, children: /* @__PURE__ */ j(
      "div",
      {
        role: "option",
        id: `${ve}-opt-${x}`,
        "aria-selected": !1,
        "aria-expanded": K ? R : void 0,
        "data-search-group": s.group.key,
        "data-search-row": x,
        onMouseDown: (Ye) => Ye.preventDefault(),
        onPointerMove: (Ye) => Et(x, Ye),
        onClick: () => {
          K && De(s.group.key);
        },
        style: Ee,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${ie.itemDefault} ${ue ? "ui-item-highlighted" : ""}`,
        children: [
          Xt,
          /* @__PURE__ */ j(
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
                s.group.icon && /* @__PURE__ */ l("span", { className: `${ie.icon} shrink-0`, children: s.group.icon }),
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
              "aria-label": `${R ? "Collapse" : "Expand"} ${s.group.label}`,
              "aria-expanded": R,
              onMouseDown: (Ye) => Ye.preventDefault(),
              onClick: (Ye) => {
                Ye.stopPropagation(), De(s.group.key);
              },
              style: { width: xe.box, height: xe.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ l(
                Hn,
                {
                  size: xe.icon,
                  className: `transition-transform duration-200 ${R ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${s.group.key}`) : /* @__PURE__ */ l("div", { "data-sticky-header": !0, children: /* @__PURE__ */ j(
      "div",
      {
        role: "presentation",
        "data-search-group": s.group.key,
        "data-search-row": x,
        style: Je,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Xt,
          s.group.icon && /* @__PURE__ */ l("span", { className: `${ie.icon} shrink-0`, children: s.group.icon }),
          /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: s.group.label }),
          zt
        ]
      }
    ) }, `group:${s.group.key}`);
  }, Dr = (s, x) => {
    var q;
    const R = Se === x, K = s.source === "leading" ? X : s.source === "footer" ? V : U;
    return /* @__PURE__ */ j(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ve}-opt-${x}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": s.source || "empty",
        "data-search-row": x,
        onMouseDown: (ue) => ue.preventDefault(),
        onPointerMove: (ue) => Et(x, ue),
        onClick: () => Bt(s),
        style: Ee,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${ie.itemDefault} ${R ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ l("span", { className: `${ie.icon} shrink-0`, children: ((q = K == null ? void 0 : K[s.actionIndex]) == null ? void 0 : q.icon) || /* @__PURE__ */ l(fr, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: s.label })
        ]
      },
      `${s.source || "empty"}:${s.actionIndex}`
    );
  }, po = () => /* @__PURE__ */ l("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: Y ? Y({ query: ne, close: de }) : /* @__PURE__ */ j(st, { children: [
    /* @__PURE__ */ l("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ l(or, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ l("div", { className: "text-xs font-medium text-zinc-500", children: te || `No matches for “${ne.trim()}”` }),
    /* @__PURE__ */ l("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: O || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), tr = [];
  for (let s = 0; s < Ce.length; s++) {
    const x = Ce[s];
    if (x.kind === "group") {
      const R = [];
      let K = s + 1;
      for (; K < Ce.length && Ce[K].kind === "item" && Ce[K].hit.item.group === x.group.key; )
        R.push({ row: Ce[K], index: K }), K++;
      tr.push({ group: x, index: s, items: R }), s = K - 1;
    } else x.kind === "item" ? tr.push({ row: x, index: s }) : tr.push({ row: x, index: s });
  }
  const li = P && !pt && sn.length > 0, Tr = J || vn ? Di(
    /* @__PURE__ */ j(
      "div",
      {
        ref: Un,
        id: `${ve}-panel`,
        "data-search-panel": !0,
        "data-theme": I,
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
          width: y ?? (n === "expandable" ? se : Yn || void 0),
          minWidth: m,
          maxHeight: je.maxH,
          visibility: je.ready && !pt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ j(
            "div",
            {
              id: `${ve}-listbox`,
              role: "listbox",
              "aria-label": d,
              "aria-multiselectable": We ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                ft && /* @__PURE__ */ j("div", { className: "shrink-0 pb-1", children: [
                  Ft.map((s, x) => Dr(s, x)),
                  Ce.length > 0 && /* @__PURE__ */ l("div", { className: ie.separator })
                ] }),
                /* @__PURE__ */ j("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Ce.length === 0 && /* @__PURE__ */ l("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: Y ? Y({ query: ne, close: de }) : /* @__PURE__ */ l(st, { children: "Type to search…" }) }),
                  tr.map((s) => {
                    if (s.group) {
                      const K = at.has(s.group.group.key), q = s.items || [];
                      return /* @__PURE__ */ j(Jt.Fragment, { children: [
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
                            children: /* @__PURE__ */ l("div", { className: "overflow-hidden flex flex-col", children: q.map((ue) => Er(ue.row, tt + ue.index, !0)) })
                          }
                        ),
                        !fn && q.map((ue) => Er(ue.row, tt + ue.index, !0))
                      ] }, `group:${s.group.group.key}`);
                    }
                    const x = s.row, R = tt + s.index;
                    return x.kind === "empty" ? po() : x.kind === "action" ? Dr(x, R) : x.kind === "item" ? Er(x, R) : null;
                  })
                ] }),
                rn.length > 0 && /* @__PURE__ */ j("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ l("div", { className: ie.separator }),
                  rn.map((s, x) => Dr(s, tt + Ce.length + x))
                ] }),
                We && (N == null ? void 0 : N.footer) !== !1 && /* @__PURE__ */ l(
                  Yi,
                  {
                    count: ke.count,
                    max: N == null ? void 0 : N.max,
                    hiddenCount: (N == null ? void 0 : N.hiddenNote) === !1 ? 0 : ke.hiddenCount,
                    clear: (N == null ? void 0 : N.clear) !== !1,
                    theme: I,
                    onClear: ke.clear,
                    hero: (N == null ? void 0 : N.mode) === "live" ? void 0 : {
                      label: Ln,
                      onClick: () => {
                        ke.commit(), de();
                      },
                      disabled: ke.count === 0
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
              children: zn.map(({ item: s, action: x }) => {
                const R = Kn[s.id];
                return R ? /* @__PURE__ */ l(
                  uc,
                  {
                    itemId: s.id,
                    label: x.label,
                    box: Ze,
                    iconSize: dt,
                    tabIndex: it ? 0 : -1,
                    buttonRef: (K) => {
                      K ? An.current.set(s.id, K) : An.current.delete(s.id);
                    },
                    style: { position: "absolute", top: R.top, left: R.left, width: Math.max(R.width, Ze), height: Math.max(R.height, Ze) },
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
    qe ?? F ?? (C == null ? void 0 : C.body) ?? document.body
  ) : null;
  return he ? /* @__PURE__ */ j(st, { children: [
    /* @__PURE__ */ l("div", { ref: Ae, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Tr
  ] }) : n === "inline" ? /* @__PURE__ */ j("div", { ref: Ae, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    uo,
    Tr
  ] }) : /* @__PURE__ */ l(
    ti,
    {
      expanded: ge,
      collapsedWidth: z,
      expandedWidth: se,
      rootRef: Ae,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: et ? et({ open: J, expanded: ge, toggle: nt }) : /* @__PURE__ */ l(
        Vn,
        {
          ref: nn,
          type: "button",
          variant: c,
          size: "minimal",
          theme: I === "dark" ? "dark" : "light",
          icon: ii,
          onClick: nt,
          className: `w-full justify-start ${ge ? "pointer-events-none" : ""} ${u ?? ""}`,
          tabIndex: ge ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ l("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ j(st, { children: [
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
function ki(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of fc(e)) {
    const c = mn(o, t, n);
    !c || r.has(c) || (r.add(c), i.push(c));
  }
  return i;
}
function hc(e, t, n, r, i) {
  if (i) return ki(e, t, n);
  const o = new Set(t.map((u) => ln(u, n))), c = ki(e, t, n).filter((u) => o.has(u));
  return c.length === 0 && e.trim() !== "" ? [...r] : c;
}
function pc(e, t, n = "id") {
  const r = e.split(",").map((u) => u.trim()).filter(Boolean), i = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), c = [];
  for (const u of i) {
    const d = mn(u, t, n);
    !d || o.has(d) || (o.add(d), c.push(d));
  }
  return c;
}
function mc(e, t, n, r) {
  const i = t.split(",").map((a) => a.trim());
  if (i.filter(Boolean).length !== n.length)
    return { keys: [], query: Rr(e), usable: !1 };
  const c = e.split(",").map((a) => a.trim()), u = e.trimEnd().endsWith(",");
  let d = -1;
  for (let a = 0; a < c.length; a += 1)
    c[a] && (d = a);
  const v = [], f = /* @__PURE__ */ new Set();
  let g = "";
  for (let a = 0; a < c.length; a += 1) {
    const p = c[a];
    if (!p) continue;
    const h = a === d && !u, w = a < i.length && i[a] === p && a < n.length;
    if (h && !w) {
      g = p;
      continue;
    }
    const b = w ? n[a] : r(p);
    b && !f.has(b) && (f.add(b), v.push(b));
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
  formatDisplay: d,
  formatEditing: v,
  renderTrigger: f,
  renderItem: g,
  editRecord: a,
  badge: p,
  trailing: h,
  anchoredKeys: w,
  anchoredLabel: b = "Element link anchor",
  placeholder: S = "Select…",
  readOnly: $ = !1,
  inputReadOnly: H = !1,
  disabled: M = !1,
  autoFocus: oe = !1,
  defaultOpen: z = !1,
  selectAllOnOpen: se = !0,
  uppercase: y = !1,
  allowFreeText: m = !0,
  theme: T,
  className: E = "",
  style: I,
  panelWidth: G,
  panelMinWidth: te,
  initialQuery: O,
  keepAllRows: Y = !1,
  maxMenuHeight: U,
  portalTarget: X,
  autoGrow: Q = !1,
  skipComma: V = !1,
  collapsedWidth: ye = 140,
  expandedWidth: N = 280,
  createLabel: Pe,
  onCreateItem: Ne,
  onExit: he,
  onEscape: be,
  onTabExit: qe,
  loadItems: et,
  emptyTitle: Qe,
  emptyHint: P,
  sortItems: re,
  max: _,
  disabledIds: ae,
  indicator: pe,
  browse: Me,
  groupToken: ve
}) {
  const lt = gn(), Ke = T ?? (lt == null ? void 0 : lt.mode) ?? "light", ne = mt(), ze = ee((k) => ln(k, i), [i]), L = Be(() => n.map(ze), [n, ze]), B = Be(() => new Map(n.map((k) => [ze(k), k])), [n, ze]), ce = ee((k) => so(k, n, i), [n, i]), J = Be(() => new Set([...w ?? []].map((k) => k.toLowerCase())), [w]), [W, ge] = le(!1), [ct, ut] = le(""), [He, at] = le(() => O ?? ""), [Lt, St] = le(He), [gt, Se] = le(() => [...e]), [tn, jt] = le(null), [Rt, $t] = le(!1), vt = D(null), Re = D(null), Et = D(null), Ae = D(null), Dt = ee((k) => {
    if (vt.current = k, !Q) return;
    const A = k == null ? void 0 : k.closest(".gdg-pad");
    if (Ae.current = A ?? (k == null ? void 0 : k.closest("[data-picker-field]")) ?? null, A && k) {
      const Z = A.getBoundingClientRect().left, we = k.getBoundingClientRect().left - Z;
      k.style.maxWidth = `min(400px, calc(100vw - ${Z + 2 * we + 8}px))`;
    }
  }, [Q]), nn = D(null), Ge = D(null), At = D(e.join("\0")), Tt = D(!1), C = D(/* @__PURE__ */ new Set()), F = D(!1), ie = D(!1), Ee = D(!1), Ue = D(!1), Je = D(0), xe = D(""), Oe = D([...e]), Ze = e.join("\0"), dt = D(!1), Ot = D(null), xt = D(null), je = D(null), Mt = D(""), [Yn, xr] = le(0), [kr, vn] = le(!1), Cn = D(n);
  Cn.current = n;
  const Un = D(Lt);
  Un.current = Lt;
  const dn = !!a && i === "id", Ce = Be(() => /* @__PURE__ */ new Set([
    ...ae ?? [],
    ...n.filter((k) => k.disabled).map((k) => ze(k))
  ]), [ae, n, ze]), Ft = ee((k, A) => {
    const Z = new Set(A), we = [], de = /* @__PURE__ */ new Set();
    for (const De of k)
      !De || de.has(De) || (de.add(De), we.push(De));
    let $e = _ === void 0 ? 1 / 0 : Math.max(0, _ - we.filter((De) => Z.has(De)).length);
    const Fe = [];
    for (const De of we) {
      if (Z.has(De)) {
        Fe.push(De);
        continue;
      }
      Ce.has(De) || $e <= 0 || ($e -= 1, Fe.push(De));
    }
    return Fe;
  }, [_, Ce]), rn = ee((k) => k ? e.includes(k) ? !0 : !(Ce.has(k) || _ !== void 0 && e.length >= _) : !1, [e, Ce, _]), Wt = Be(
    () => Si(e, n, i, u, d),
    [e, n, i, u, d]
  ), ft = ee((k) => {
    if (v) return v([...k], n);
    if (o === "single") return k[0] ? ce(k[0]) : "";
    const A = k.map(ce).join(", ");
    return V ? A : k.length ? `${A}, ` : "";
  }, [v, n, o, ce, V]), tt = ee((k) => {
    if (k) {
      dt.current = !0;
      const A = xe.current;
      let Z = "";
      if (o === "multiple") {
        if (xt.current === A && je.current)
          Z = Mt.current.trim();
        else if (A.trim() && !A.trimEnd().endsWith(",")) {
          const de = Rr(A), $e = mn(de, Cn.current, i);
          Oe.current.includes($e) || (Z = de);
        }
      }
      const we = o === "single" && Oe.current[0] ? ft([Oe.current[0]]) : null;
      Ot.current = {
        liveQuery: Z,
        previousText: A,
        previousSingleDisplay: we,
        previousSingleQuery: o === "single" ? Un.current : ""
      };
    } else
      dt.current = !1, vn(!1), xr((A) => A + 1);
    k && vn(!0);
  }, [o, i, ft]), yt = Be(
    () => n.map((k) => `${ze(k)}${k.label}`).join("\0"),
    [n, ze]
  );
  fe(() => {
    const k = Ot.current;
    if (!(!k || dt.current || !W))
      if (o === "multiple") {
        const A = Pt(Oe.current, L), Z = A.length ? ft(A) : "", we = sc(Z, k.liveQuery, V);
        we !== xe.current && (xe.current = we, ut(we)), we === xe.current && (xt.current = we, je.current = A, Mt.current = k.liveQuery), we !== k.previousText && (Ot.current = null);
      } else {
        const A = Oe.current[0];
        if (!A || k.previousSingleDisplay === null) return;
        const Z = ft([A]);
        xe.current === k.previousSingleDisplay && (Z !== xe.current && (xe.current = Z, ut(Z), k.previousSingleQuery.trim() && St(Z), Ot.current = null), xt.current = Z, je.current = [A], Mt.current = "");
      }
  }, [yt, Yn, W, o, L, ft, V]), fe(() => {
    W || (Se([...e]), Oe.current = [...e], At.current = Ze);
  }, [Ze, W]);
  const bt = ee(() => {
    if (W || $ || M) return;
    Tt.current = !1, Ot.current = null, F.current = !0;
    const k = ft(e);
    xe.current = k, Oe.current = [...e], Se([...e]), ut(k), xt.current = k, je.current = [...e], Mt.current = "", St(He), at(""), ge(!0);
  }, [W, $, M, e, ft, He]);
  Xe(() => {
    if (!W) return;
    const k = vt.current ?? Re.current;
    k && (k.focus(), (k instanceof HTMLInputElement || k instanceof HTMLTextAreaElement) && (o === "single" && se ? k.setSelectionRange(0, k.value.length) : k.setSelectionRange(k.value.length, k.value.length)));
  }, [W]), Xe(() => {
    if (!Ue.current) return;
    Ue.current = !1;
    const k = vt.current;
    k && (k.focus(), k.setSelectionRange(k.value.length, k.value.length));
  }, [ct]), Xe(() => {
    if (W) {
      Ee.current = !1;
      return;
    }
    Ee.current && (Ee.current = !1, c === "morph" && ro(Et.current) && io(Et.current, Re.current));
  }, [W, c]), fe(() => {
    (z || oe) && bt();
  }, []);
  const ht = o === "single" ? Lt : Rr(ct), fn = et ? tn ?? [] : n, Pn = Be(
    () => re ? re(fn, gt) : fn,
    [fn, re, gt]
  ), We = y ? ht.trim().toUpperCase() : ht.trim(), yn = !!Ne && m && !Rt && !!We && !gc(We, fn, i);
  fe(() => {
    if (!et || !W) return;
    const k = ht.trim();
    if (!k) {
      jt(null), $t(!1);
      return;
    }
    $t(!0);
    const A = ++Je.current, Z = setTimeout(() => {
      et(k).then((we) => {
        Je.current === A && (jt(we), $t(!1));
      }).catch(() => {
        Je.current === A && (jt([]), $t(!1));
      });
    }, 400);
    return () => clearTimeout(Z);
  }, [et, W, ht]);
  const Mn = Be(() => {
    const k = Pn.filter((A) => !A.hidden).map((A) => ({
      id: ze(A),
      label: A.label,
      group: A.group,
      detail: A.detail,
      icon: A.icon,
      disabled: !!A.disabled || !!(ae != null && ae.includes(ze(A))),
      fields: A.fields,
      keywords: A.keywords,
      rowClassName: A.rowClassName,
      rowStyle: A.rowStyle
    }));
    return yn && k.unshift({
      id: We,
      label: Pe ? Pe(We) : `Add “${We}”…`,
      keywords: We,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), k;
  }, [Pn, ze, ae, yn, We, Pe]), on = ee((k) => {
    const A = k.join("\0");
    if (A !== At.current) {
      if (an(k, e)) {
        At.current = A;
        return;
      }
      if (At.current = A, t(k), Ne)
        for (const Z of vc(k, n, i))
          C.current.has(Z) || (C.current.add(Z), Ne(Z));
    }
  }, [e, t, Ne, n, i]), Sr = ee((k, A) => {
    !A || !Ne || !m || n.some((Z) => ze(Z) === k) || C.current.has(k) || (C.current.add(k), Ne(k));
  }, [Ne, m, n, ze]), ke = ee((k = !0, A = !1) => {
    if (dt.current || !F.current || (Ot.current = null, A && c === "morph" && (Ee.current = !0), F.current = !1, $ || M)) return;
    if (Tt.current) {
      Tt.current = !1;
      return;
    }
    const Z = xe.current, we = y ? Z.toUpperCase() : Z, de = new Set(L), $e = xt.current === Z && !!je.current, Fe = o === "single" ? (() => {
      if ($e && je.current) {
        const Ct = je.current[0] ?? "";
        return Ct ? !m && !de.has(Ct) || !rn(Ct) ? e : [Ct] : m ? [] : e;
      }
      const De = we.trim();
      if (!De) return m ? [] : e;
      const nt = mn(De, n, i);
      return !m && !de.has(nt) || !rn(nt) ? e : [nt];
    })() : (() => {
      if ($e && je.current) {
        const De = je.current, nt = [...De], Ct = Mt.current.trim();
        if (Ct) {
          const Ut = mn(Ct, n, i);
          Ut && nt.push(Ut);
        }
        const It = Array.from(new Set(nt.filter(Boolean)));
        let Bt = Pt(It, L);
        if (!m) {
          const Ut = Bt.filter((Zn) => de.has(Zn));
          if (Ut.length === 0 && we.trim() !== "" && It.length > 0) return [...e];
          Bt = Ut;
        }
        return Ft(Bt, De);
      }
      return Ft(
        Pt(
          hc(we, n, i, e, m),
          L
        ),
        e
      );
    })();
    xt.current = null, je.current = null, Mt.current = "", Oe.current = Fe, Se(Fe), St(""), ge(!1), on(Fe), k && !ie.current && (he == null || he());
  }, [$, M, o, n, i, L, m, e, on, he, c, Ft, rn, y]), In = ee((k) => {
    dt.current || (ge(k), k || ke());
  }, [ke]), Ln = ee(() => {
    if (dt.current) return;
    Ot.current = null, c === "morph" && W && (Ee.current = !0), Tt.current = !0, F.current = !1;
    const k = ft(e);
    xe.current = k, Oe.current = [...e], Se([...e]), ut(k), xt.current = k, je.current = [...e], Mt.current = "", St(""), ge(!1), be == null || be();
  }, [e, ft, be, c, W]);
  fe(() => {
    var we;
    if (!W) return;
    const k = ((we = Et.current) == null ? void 0 : we.ownerDocument) ?? document, A = k.defaultView;
    if (!A) return;
    const Z = (de) => {
      var De, nt;
      if (de.key !== "Escape" || dt.current) return;
      const $e = k.activeElement, Fe = de.target;
      (De = $e == null ? void 0 : $e.closest) != null && De.call($e, "[data-search-edit]") || (nt = Fe == null ? void 0 : Fe.closest) != null && nt.call(Fe, "[data-search-edit]") || (de.preventDefault(), de.stopImmediatePropagation(), Ln());
    };
    return A.addEventListener("keydown", Z, !0), () => A.removeEventListener("keydown", Z, !0);
  }, [W, Ln]);
  const pt = ee((k) => {
    Ot.current = null;
    const A = Pt(k, L), Z = ft(A);
    Oe.current = A, xe.current = Z, xt.current = Z, je.current = A, Mt.current = "", Se(A), Ue.current = !0, ut(Z);
  }, [L, ft]), Xn = ee((k) => {
    if (dt.current) return;
    Ot.current = null;
    const A = k.id;
    c === "morph" && (Ee.current = !0), F.current = !1;
    const Z = ce(A);
    Oe.current = [A], xe.current = Z, xt.current = Z, je.current = [A], Mt.current = "", Se([A]), ut(Z), St(""), ge(!1), on([A]), ie.current || he == null || he();
  }, [ce, on, he, c]), wt = (k) => {
    var A, Z, we, de, $e, Fe;
    if (!dt.current) {
      if (k.key === "Escape") {
        k.preventDefault(), Ln();
        return;
      }
      if (k.key === "Tab") {
        if (qe) {
          if (k.preventDefault(), o === "single" && W) {
            ie.current = !0;
            const De = (A = Ge.current) == null ? void 0 : A.activateHighlighted();
            if (ie.current = !1, De) {
              qe(vt.current ?? void 0);
              return;
            }
          }
          W && ke(!1, !0), qe(vt.current ?? void 0);
          return;
        }
        if (o === "single" && W) {
          ie.current = !0;
          const De = (Z = Ge.current) == null ? void 0 : Z.activateHighlighted();
          if (ie.current = !1, De) {
            he == null || he();
            return;
          }
        }
        W && ke(!1, !0), he == null || he();
        return;
      }
      if (dn && k.key === "F2" && W) {
        k.preventDefault(), k.stopPropagation(), (we = Ge.current) == null || we.focusEditHighlighted();
        return;
      }
      if (dn && k.key === "Enter" && k.altKey) {
        if (Vt(k)) {
          k.preventDefault();
          return;
        }
        if (W) {
          k.preventDefault(), k.stopPropagation(), (de = Ge.current) == null || de.editHighlighted();
          return;
        }
      }
      if (k.key === "ArrowDown" || k.key === "ArrowUp") {
        if (k.preventDefault(), !W) {
          bt();
          return;
        }
        ($e = Ge.current) == null || $e.moveHighlight(k.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (k.key === "Enter") {
        if (k.preventDefault(), k.stopPropagation(), Vt(k) || W && ((Fe = Ge.current) != null && Fe.activateHighlighted())) return;
        ke(!0, !0);
        return;
      }
    }
  }, Rn = (k) => {
    var we, de;
    if (dt.current) return;
    Ot.current = null;
    const A = k.target.value, Z = xe.current;
    if (o === "multiple" && je.current && xt.current === Z) {
      const $e = je.current, Fe = ft($e), De = y ? Fe.toUpperCase() : Fe, nt = y ? A.toUpperCase() : A, Ct = mc(nt, De, $e, (It) => mn(It, n, i));
      if (Ct.usable) {
        const It = Ft(Ct.keys, $e);
        xe.current = A, ut(A), xt.current = A, je.current = It, Mt.current = Ct.query, W || (F.current = !0, Tt.current = !1, ge(!0)), an(It, Oe.current) || (Oe.current = It, Se(It), (we = Ge.current) == null || we.setSelection(It));
        return;
      }
    }
    if (xt.current = null, je.current = null, Mt.current = "", xe.current = A, ut(A), o === "single" && St(A), W || (F.current = !0, Tt.current = !1, ge(!0)), o === "multiple") {
      const $e = Ft(
        Pt(pc(y ? A.toUpperCase() : A, n, i), L),
        e
      );
      Oe.current = $e, Se($e), (de = Ge.current) == null || de.setSelection($e);
    }
  }, Kt = (k) => {
    var Z, we;
    if (dt.current) return;
    const A = k == null ? void 0 : k.relatedTarget;
    if (!((Z = A == null ? void 0 : A.closest) != null && Z.call(A, "[data-search-edit]") || (we = A == null ? void 0 : A.closest) != null && we.call(A, "[data-search-edit-layer]")) && F.current) {
      if (Tt.current) {
        Tt.current = !1;
        return;
      }
      ke();
    }
  }, An = ee((k) => {
    const A = vt.current ?? Re.current, Z = A ? Bn(A) : { next: [], prev: [] }, we = () => {
      var $e;
      if (o === "single" && W) {
        ie.current = !0;
        const Fe = ($e = Ge.current) == null ? void 0 : $e.activateHighlighted();
        return ie.current = !1, !!Fe;
      }
      return !1;
    };
    if (qe) {
      if (we()) {
        qe(A ?? void 0);
        return;
      }
      W && ke(!1, !0), qe(A ?? void 0);
      return;
    }
    if (we()) {
      he == null || he();
      const $e = k ? Z.prev[0] : Z.next[0];
      $e == null || $e.focus();
      return;
    }
    W && ke(!1, !0), he == null || he();
    const de = k ? Z.prev[0] : Z.next[0];
    de == null || de.focus();
  }, [o, W, qe, ke, he]), Qn = ee((k, A) => {
    const Z = B.get(k.id);
    if (!Z)
      return /* @__PURE__ */ j(st, { children: [
        /* @__PURE__ */ l(fr, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: k.label })
      ] });
    const we = !!w && (i === "label" ? J.has(Z.label.toLowerCase()) : w.has(ze(Z))), de = (p == null ? void 0 : p(Z)) ?? Z.badge ?? null;
    return /* @__PURE__ */ j(st, { children: [
      g ? /* @__PURE__ */ l(st, { children: g(Z, A.checked) }) : /* @__PURE__ */ j(st, { children: [
        Z.icon && /* @__PURE__ */ l("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Z.icon }),
        /* @__PURE__ */ l("span", { className: "flex-1 truncate", children: Z.label }),
        de && /* @__PURE__ */ l("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: de }),
        h == null ? void 0 : h(Z)
      ] }),
      we && /* @__PURE__ */ l("span", { className: "shrink-0 inline-flex", title: b, "aria-label": b, children: /* @__PURE__ */ l(Eo, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [B, w, J, i, ze, p, g, h, b]), Kn = /* @__PURE__ */ l(
    dc,
    {
      ref: Ge,
      mode: "inline",
      hideTrigger: !0,
      open: W,
      onOpenChange: In,
      anchorRef: c === "morph" ? nn : Q ? Ae : Et,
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
        max: _,
        disabledIds: ae,
        indicator: pe,
        groupToken: ve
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
        const A = B.get(k.id);
        return A ? a(A) : void 0;
      } : void 0,
      onEditPendingChange: tt,
      onEditExitTab: An,
      emptyTitle: Rt ? "Searching…" : Qe,
      emptyHint: Rt ? "Fetching matching records." : P,
      theme: Ke,
      panelWidth: G,
      panelMinWidth: te,
      keepAllRows: Y,
      maxMenuHeight: U,
      portalTarget: X
    }
  ), kt = c === "chip", _t = c === "wrap", Jn = !kt && !_t && Q, bn = !W && !Wt, Gt = W ? ct : Wt, Nt = {
    ref: Dt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: W ? ct : kt ? e.join(", ") : Wt,
    disabled: M,
    readOnly: H,
    placeholder: "",
    onFocus: bt,
    onClick: bt,
    onChange: Rn,
    onBlur: Kt,
    onKeyDown: wt,
    autoComplete: "off",
    spellCheck: !1,
    ...dn ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, sn = me(5, 7, ne), zn = me(9, 12, ne), cn = me(12, 14, ne);
  if (c === "button") {
    const k = (de) => wt(de), A = W ? gt : e, Z = Si(A, n, i, u, d), we = !Z;
    return /* @__PURE__ */ j(
      "div",
      {
        ref: Et,
        "data-picker-field": !0,
        className: `relative ${E}`,
        style: I,
        onMouseDown: (de) => de.stopPropagation(),
        onContextMenu: (de) => {
          de.preventDefault(), de.stopPropagation();
        },
        children: [
          f ? /* @__PURE__ */ l("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: f({ values: [...A], items: n, display: Z, open: W, toggle: bt }) }) : /* @__PURE__ */ j(
            Vn,
            {
              ref: Re,
              variant: "outline",
              theme: Ke === "dark" ? "dark" : "light",
              disabled: M,
              onClick: $ ? void 0 : () => W ? ke() : bt(),
              onKeyDown: k,
              "data-search-trigger": !0,
              "data-state": W ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": W && !kr,
              className: "w-full justify-between gap-2",
              children: [
                u === "chips" && A.length > 0 ? /* @__PURE__ */ l("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: A.map((de) => /* @__PURE__ */ l(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: ce(de)
                  },
                  de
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
        expanded: W,
        collapsedWidth: ye,
        expandedWidth: N,
        rootRef: Et,
        "data-picker-field": !0,
        className: E,
        style: I,
        trigger: f ? f({ values: [...e], items: n, display: Wt, open: W, toggle: bt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ j(
            "button",
            {
              type: "button",
              disabled: M,
              tabIndex: W ? -1 : 0,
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
        field: /* @__PURE__ */ j("div", { ref: nn, className: "relative h-full", children: [
          /* @__PURE__ */ l(
            "input",
            {
              ...Nt,
              tabIndex: W ? 0 : -1,
              className: `${ur("sm")} h-full w-full`
            }
          ),
          Kn
        ] })
      }
    );
  const hn = kt ? me(5, 7, ne) : 0, Yt = kt ? me(9, 12, ne) : 0;
  return $ ? /* @__PURE__ */ l(
    "div",
    {
      ref: Et,
      "data-picker-field": !0,
      className: `relative ${kt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : _t ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${E}`,
      style: kt ? { padding: `${hn}px ${Yt}px`, fontSize: me(12, 14, ne), ...I } : I,
      children: /* @__PURE__ */ l(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Wt,
          className: kt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ j(
    "div",
    {
      ref: Et,
      "data-picker-field": !0,
      className: `relative ${kt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : _t ? "flex min-h-[1lh] w-full" : Jn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${E}`,
      style: kt ? { padding: `${hn}px ${Yt}px`, fontSize: cn, ...I } : I,
      onMouseDown: (k) => k.stopPropagation(),
      onContextMenu: (k) => {
        k.preventDefault(), k.stopPropagation();
      },
      onAuxClick: bt,
      children: [
        kt && f ? /* @__PURE__ */ l("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: f({ values: [...e], items: n, display: Wt, open: W, toggle: bt }) }) : _t ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ j("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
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
        ) : /* @__PURE__ */ j(st, { children: [
          u === "chips" && !W ? /* @__PURE__ */ j("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((k) => /* @__PURE__ */ l(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: ce(k)
              },
              k
            )),
            e.length === 0 && /* @__PURE__ */ l("span", { className: "italic text-[color:var(--ui-text-muted)]", children: S })
          ] }) : /* @__PURE__ */ l(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${kt ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${bn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Gt || S
            }
          ),
          /* @__PURE__ */ l(
            "input",
            {
              ...Nt,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: kt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Yt, paddingRight: Yt + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        kt && /* @__PURE__ */ l(Hn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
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
  triggerCollapse: d = !1,
  iconWithLabel: v = !0,
  triggerReveal: f = !1,
  theme: g,
  active: a = !1,
  autoFocus: p = !1,
  onExpandedChange: h,
  stretch: w = !1,
  actions: b,
  leadingIcon: S,
  showClear: $ = !0,
  onSubmit: H,
  onCancel: M,
  cancelOnEscape: oe = !1,
  cancelOnOutside: z = !1,
  className: se = "",
  "aria-label": y
}) {
  const [m, T] = le(p), E = D(m);
  E.current = m;
  const I = D(null), G = D(null), te = D(null), O = Kr(), Y = mt(), U = me(9, 13, Y), X = ee((P) => {
    E.current !== P && (E.current = P, T(P), h == null || h(P));
  }, [h]), Q = ee((P = !1) => {
    var re;
    X(!1), (re = G.current) == null || re.blur(), P && requestAnimationFrame(() => {
      var _;
      return (_ = te.current) == null ? void 0 : _.focus();
    });
  }, [X]), V = ee(() => {
    const P = G.current;
    if (!P) return;
    P.focus({ preventScroll: !0 });
    const re = P.value.length;
    P.setSelectionRange(re, re);
  }, []), ye = ee(() => {
    E.current || Do(() => X(!0)), V();
  }, [X, V]);
  fe(() => {
    p && !E.current && X(!0);
  }, [p, X]), Xe(() => {
    p && m && V();
  }, [p, m, V]), fe(() => {
    var _;
    if (!m) return;
    const P = ((_ = I.current) == null ? void 0 : _.ownerDocument) ?? document, re = (ae) => {
      var Me;
      const pe = ae.target;
      pe && ((Me = I.current) != null && Me.contains(pe) || (z && (M == null || M()), Q()));
    };
    return P.addEventListener("pointerdown", re, !0), () => P.removeEventListener("pointerdown", re, !0);
  }, [m, Q, z, M]);
  const N = ee((P) => {
    var _;
    if (!m) return;
    const re = P.relatedTarget;
    re && ((_ = I.current) != null && _.contains(re)) || (z && (M == null || M()), Q());
  }, [m, Q, z, M]), Pe = ee((P) => {
    if (P.key === "Enter") {
      if (P.preventDefault(), Vt(P)) return;
      H == null || H(e), Q(!0);
      return;
    }
    P.key === "Escape" && (P.preventDefault(), P.stopPropagation(), oe ? M == null || M() : t(""), Q(!0));
  }, [t, Q, oe, M, H, e]), Ne = r === void 0 ? /* @__PURE__ */ l(or, { className: "w-3.5 h-3.5" }) : r, he = S === void 0 ? Ne : S, et = 8 + (((b == null ? void 0 : b.length) || 0) + ($ && e ? 1 : 0)) * (O.box + 2), Qe = (P) => /* @__PURE__ */ l(
    "span",
    {
      style: { width: O.icon, height: O.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: P
    }
  );
  return /* @__PURE__ */ l(
    ti,
    {
      expanded: m,
      collapsedWidth: o,
      expandedWidth: c,
      rootRef: I,
      shrink: !0,
      stretch: w,
      "data-morph-search": !0,
      "data-theme": g,
      "data-expanded": m ? "true" : "false",
      className: se,
      onBlur: N,
      trigger: /* @__PURE__ */ l(
        Vn,
        {
          ref: te,
          type: "button",
          variant: u,
          size: "minimal",
          theme: g,
          icon: Ne,
          collapse: d,
          iconWithLabel: v,
          revealOnHover: f,
          active: a,
          keepLabelOnActive: !0,
          onClick: ye,
          className: `${d ? "w-auto" : "w-full"} ${w ? "justify-center" : "justify-start"} ${m ? "pointer-events-none" : ""}`,
          tabIndex: m ? -1 : 0,
          "aria-expanded": m,
          "aria-label": y || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ l("span", { className: `min-w-0 ${d ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ j(st, { children: [
        he && /* @__PURE__ */ l(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: U, width: O.icon, height: O.icon },
            children: Qe(he)
          }
        ),
        /* @__PURE__ */ l(
          "input",
          {
            ref: G,
            value: e,
            onChange: (P) => t(P.target.value),
            onKeyDown: Pe,
            placeholder: i,
            "aria-label": y || i,
            tabIndex: m ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: he ? U + O.icon + 6 : 10, paddingRight: et },
            className: `${ur("sm")} w-full`
          }
        ),
        /* @__PURE__ */ j("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          b == null ? void 0 : b.map((P) => /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              "aria-label": P.label,
              title: P.label,
              tabIndex: m ? 0 : -1,
              onMouseDown: (re) => re.preventDefault(),
              onClick: () => {
                P.onClick(e, { close: () => Q(!0) }), P.keepOpen || Q(!0);
              },
              style: { width: O.box, height: O.box },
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
              tabIndex: m ? 0 : -1,
              onClick: () => {
                var P;
                t(""), (P = G.current) == null || P.focus({ preventScroll: !0 });
              },
              style: { width: O.box, height: O.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ l(jn, { size: O.icon })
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
  onChange: d,
  value: v,
  variant: f = "primary",
  triggerCollapse: g = !1,
  iconWithLabel: a = !0,
  ...p
}) {
  const h = (S) => {
    i == null || i(S), c && d("");
  }, w = () => {
    o == null || o(), u && d("");
  }, b = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ l(dr, { className: "w-3.5 h-3.5" }),
      onClick: h
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ l(jn, { className: "w-3.5 h-3.5" }),
      onClick: w
    }] : []
  ];
  return /* @__PURE__ */ l(
    bc,
    {
      ...p,
      value: v,
      onChange: d,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: g,
      iconWithLabel: a,
      leadingIcon: n,
      actions: b,
      showClear: !1,
      variant: f,
      onSubmit: i ? h : void 0,
      onCancel: o ? w : void 0,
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
    readValue(u, d) {
      const v = qn({ rowKey: u, colKey: d });
      if (t.has(v)) return t.get(v);
      const f = o.has(u) && c.has(d) ? e.readValue(u, d) : void 0;
      return t.set(v, f), f;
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
  const n = (v, f, g) => ({
    rowKey: v.rowKey,
    colKey: v.colKey,
    rawValue: f,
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
  const d = [];
  for (let v = 0; v < c; v++) {
    const f = r + v;
    if (f >= t.rowKeys.length) continue;
    const g = e.values[v % e.values.length] ?? [], a = g.length || 1;
    for (let p = 0; p < u; p++) {
      const h = i + p, w = t.columns[h];
      w && d.push({
        rowKey: t.rowKeys[f],
        colKey: w.key,
        rawValue: g[p % a] ?? "",
        provenance: "paste"
      });
    }
  }
  return Sn(d);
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
  const o = new Set(t.rowKeys), c = new Map(t.columns.map((a) => [a.key, a])), u = { kind: r, revision: t.revision, drafts: [], batchError: null, diagnostics: [] }, d = Sn(e);
  for (const a of d) {
    const p = qn(a), h = i(a), w = c.get(a.colKey), b = {
      rowKey: a.rowKey,
      colKey: a.colKey,
      key: p,
      rawValue: a.rawValue,
      provenance: a.provenance,
      baseline: h,
      status: "valid"
    };
    if (!o.has(a.rowKey) || !w) {
      const H = "Cell is no longer present.";
      u.drafts.push({
        target: { ...b, status: "invalid", code: "missing-target", message: H }
      }), u.diagnostics.push({ rowKey: a.rowKey, colKey: a.colKey, code: "missing-target", message: H, rawValue: a.rawValue });
      continue;
    }
    if (t.locked) {
      u.drafts.push({
        target: { ...b, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (w.editable === !1) {
      u.drafts.push({
        target: { ...b, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (n.canEdit) {
      let H;
      try {
        H = n.canEdit(a, t);
      } catch {
        H = !1;
      }
      if (!(typeof H == "boolean" ? H : H.allowed)) {
        const oe = typeof H == "boolean" ? "protected" : H.code ?? "protected", z = typeof H == "boolean" ? "This cell is protected." : H.message ?? "This cell is protected.";
        u.drafts.push({ target: { ...b, status: "protected", code: oe, message: z } });
        continue;
      }
    }
    const S = {
      rowKey: a.rowKey,
      colKey: a.colKey,
      rawValue: a.rawValue,
      provenance: a.provenance,
      baseline: h,
      snapshot: t
    }, $ = n.parse ? n.parse(a.rawValue, S) : { ok: !0, value: a.rawValue };
    if (!$.ok) {
      const H = $.code ?? "invalid-value";
      u.drafts.push({
        target: { ...b, status: "invalid", code: H, message: $.error }
      }), u.diagnostics.push({ rowKey: a.rowKey, colKey: a.colKey, code: H, message: $.error, rawValue: a.rawValue });
      continue;
    }
    u.drafts.push({
      target: { ...b, status: "valid", value: $.value },
      parsedEntry: { ...S, value: $.value }
    });
  }
  const v = u.drafts.flatMap((a) => a.parsedEntry ? [a.parsedEntry] : []);
  if (n.validateBatch && v.length > 0) {
    let a;
    try {
      a = n.validateBatch(v, { snapshot: t, kind: r });
    } catch (p) {
      a = { ok: !1, message: p instanceof Error ? p.message : String(p) };
    }
    if (a && !a.ok) {
      const p = a.issues ?? [];
      let h = !1;
      for (const w of p) {
        const b = w.rowKey ?? null, S = w.colKey ?? null, $ = b !== null && S !== null ? u.drafts.find((H) => H.parsedEntry && H.target.rowKey === b && H.target.colKey === S) : void 0;
        if ($ && $.parsedEntry) {
          h = !0;
          const H = w.code ?? "rejected";
          $.target.status = "invalid", $.target.code = H, $.target.message = w.message, $.parsedEntry = void 0, u.diagnostics.push({
            rowKey: $.target.rowKey,
            colKey: $.target.colKey,
            code: H,
            message: w.message,
            rawValue: $.target.rawValue
          });
        } else
          u.batchError = a.message ?? w.message;
      }
      !h && !a.message && p.length === 0 ? u.batchError = "Edit operation rejected." : !h && a.message && (u.batchError = a.message);
    }
  }
  const f = wc(u), g = u.drafts.flatMap((a) => a.parsedEntry ? [a.parsedEntry] : []);
  return n.preview && g.length > 0 && f.batchError === null && (f.preview = n.preview(f, g)), f;
}
function xc(e, t, n = {}) {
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
  const r = xc(e, t, n);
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
function kc(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function Sc(e, t) {
  let n = Ar(e);
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  let o = null, c = [], u = !1, d;
  const v = () => r.size === 0 ? Cr(n.revision, o ?? "edit") : ao(
    [...r.values()],
    n,
    t,
    o ?? "edit",
    (b) => n.readValue(b.rowKey, b.colKey)
  ), f = (b) => {
    const S = [];
    for (const $ of b.targets)
      $.status !== "protected" && S.push($.key);
    return S;
  }, g = (b) => {
    var $;
    const S = f(b);
    return kc(S, c) ? c : (c = S, ($ = t.onDirtyChange) == null || $.call(t, [...S]), S);
  }, a = () => {
    for (const b of [...i]) b();
  }, p = (b) => {
    d = { ...d, ...b };
  }, h = (b = d.status, S = d.conflict) => {
    const $ = v(), H = g($);
    return p({ plan: $, status: b, conflict: S, revision: n.revision, dirtyKeys: [...H] }), a(), $;
  };
  d = {
    status: "editing",
    revision: n.revision,
    plan: Cr(n.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const w = (b) => ({
    ok: !1,
    reason: b,
    plan: d.plan,
    ...d.plan.batchError ? { error: d.plan.batchError } : {}
  });
  return {
    getState: () => d,
    subscribe(b) {
      return i.add(b), () => {
        i.delete(b);
      };
    },
    stage(b) {
      if (d.status === "committed" || d.status === "cancelled")
        throw new Error("Edit session is finished.");
      const S = co(b, n);
      for (const $ of S) {
        const H = qn($);
        r.has(H) && r.delete(H), r.set(H, $);
      }
      return o = o === null || o === b.kind ? b.kind : "mixed", h();
    },
    remove(b) {
      return d.status === "committed" || d.status === "cancelled" || !r.delete(qn(b)) ? !1 : (h(), !0);
    },
    refresh(b) {
      return d.status === "committed" || d.status === "cancelled" ? d.plan : (n = Ar(b), h("editing", null));
    },
    confirm(b) {
      var G, te;
      if (u)
        return { ok: !1, reason: "busy", plan: d.plan };
      if (d.status === "committed")
        return { ok: !1, reason: "duplicate", plan: d.plan };
      if (d.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: d.plan };
      const S = d.plan;
      if (S.invalidTargets.length > 0 || S.batchError !== null) return w("invalid");
      if (S.validTargets.length === 0) return w("empty");
      const $ = S.validTargets.map((O) => ({ rowKey: O.rowKey, colKey: O.colKey })), H = (O, Y, U = $, X) => ({
        kind: O,
        message: Y,
        targets: U,
        expectedRevision: n.revision,
        ...X !== void 0 ? { actualRevision: X } : {}
      });
      let M, oe = !1;
      try {
        M = b ?? ((G = t.getSnapshot) == null ? void 0 : G.call(t));
      } catch {
        oe = !0;
      }
      if (!M) {
        const O = H(
          "unavailable",
          oe ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), Y = d.status === "stale" && d.conflict ? d.conflict : O;
        return d = { ...d, status: "stale", conflict: Y }, a(), { ok: !1, reason: "conflict", conflict: Y, plan: S };
      }
      const z = new Set(M.rowKeys), se = new Map(M.columns.map((O) => [O.key, O]));
      if (M.locked) {
        const O = H("locked", "This version is locked.", $, M.revision);
        return d = { ...d, status: "stale", conflict: O }, a(), { ok: !1, reason: "conflict", conflict: O, plan: S };
      }
      const y = [], m = [], T = [];
      for (const O of S.validTargets) {
        const Y = { rowKey: O.rowKey, colKey: O.colKey }, U = se.get(O.colKey);
        if (!z.has(O.rowKey) || !U) {
          y.push(Y);
          continue;
        }
        if (U.editable === !1) {
          m.push(Y);
          continue;
        }
        if (t.canEdit) {
          let Q;
          try {
            Q = t.canEdit(Y, M);
          } catch {
            Q = !1;
          }
          if (!(typeof Q == "boolean" ? Q : Q.allowed)) {
            m.push(Y);
            continue;
          }
        }
        const X = M.readValue(O.rowKey, O.colKey);
        Object.is(X, O.baseline) || T.push(Y);
      }
      let E = null;
      if (y.length > 0 ? E = H("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", y, M.revision) : m.length > 0 ? E = H("permission", "Some target cells are no longer editable.", m, M.revision) : T.length > 0 ? E = H("baseline", "The underlying values changed since this edit began.", T, M.revision) : M.revision !== n.revision && (E = H("revision", "The grid changed since this edit began. Review the refreshed draft.", $, M.revision)), E)
        return d = { ...d, status: "stale", conflict: E }, a(), { ok: !1, reason: "conflict", conflict: E, plan: S };
      const I = lo(S);
      u = !0;
      try {
        t.commit(I);
      } catch (O) {
        u = !1;
        const Y = O instanceof Error ? O.message : String(O);
        return d = { ...d, error: Y }, a(), { ok: !1, reason: "commit-failed", error: Y, plan: S };
      }
      return u = !1, c = [], (te = t.onDirtyChange) == null || te.call(t, []), d = {
        ...d,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, a(), { ok: !0, batch: I, plan: S };
    },
    cancel() {
      var S;
      if (d.status === "committed" || d.status === "cancelled") return;
      r.clear(), o = null;
      const b = c.length > 0;
      c = [], b && ((S = t.onDirtyChange) == null || S.call(t, [])), d = {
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
  const t = e.columns.map((y) => ({ ...y })), n = new Map(t.map((y) => [y.key, y])), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
  let d = 0, v = !1;
  const f = (y, m) => {
    var T;
    return ((T = e.getRowKey) == null ? void 0 : T.call(e, y, m)) ?? y.key ?? String(m);
  }, g = () => {
    var m;
    const y = e.getRows();
    return {
      rows: y,
      rowKeys: y.map((T, E) => f(T, E)),
      columns: t,
      locked: !!((m = e.isLocked) != null && m.call(e))
    };
  }, a = () => {
    var y;
    if (!v) {
      for (const m of [...c]) m();
      (y = e.onChange) == null || y.call(e);
    }
  }, p = () => {
    if (!e.onDirtyChange) return;
    const y = [];
    for (const m of u.values()) y.push(...m);
    e.onDirtyChange(y);
  }, h = (y, m) => e.validate ? Ro(e.validate(y, m), y) : { ok: !0, errors: {}, messages: [], value: y }, w = (y, m, T) => {
    const E = n.get(y);
    if (!E || E.editable === !1) return !1;
    if (!e.cellAccess) return !0;
    const I = e.cellAccess({ colKey: y, values: m }, T);
    return typeof I == "boolean" ? I : I.allowed;
  }, b = (y, m) => t.filter((T) => T.editable !== !1 && w(T.key, y, m)).map((T) => T.key), S = (y, m) => {
    var I;
    if (e.draftLabel) return e.draftLabel(y, m);
    const T = (I = t[0]) == null ? void 0 : I.key;
    return (T ? String(y[T] ?? "").trim() : "") || `Draft ${m + 1}`;
  }, $ = (y) => {
    var O;
    const m = g(), T = m.rows.map((Y, U) => ({
      key: m.rowKeys[U],
      row: Y
    })), E = /* @__PURE__ */ new Map();
    for (const Y of T) E.set(Y.key, Y.row);
    E.set(y.key, y.baselineValues);
    const I = [...T.map((Y) => Y.key), y.key], G = t.map((Y) => ({ key: Y.key, editable: Y.editable !== !1 }));
    return {
      revision: ((O = e.getRevision) == null ? void 0 : O.call(e, m, y.key, y.baselineValues)) ?? (() => {
        const Y = [`locked:${m.locked ? "1" : "0"}`];
        for (const U of G) Y.push(`c:${U.key}:${U.editable ? "1" : "0"}`);
        for (const U of I) {
          Y.push(`r:${U}`);
          const X = E.get(U);
          for (const Q of G) Y.push(`${(X == null ? void 0 : X[Q.key]) ?? ""}`);
        }
        return Lo(Y);
      })(),
      rowKeys: I,
      columns: G,
      locked: m.locked,
      readValue(Y, U) {
        var X;
        return (X = E.get(Y)) == null ? void 0 : X[U];
      }
    };
  }, H = (y, m) => {
    const T = { ...y };
    for (const E of m)
      T[E.colKey] = typeof E.value == "string" ? E.value : String(E.rawValue ?? "");
    return T;
  }, M = (y, m, T) => {
    var te;
    const E = ((te = e.createValues) == null ? void 0 : te.call(e, { columns: t })) ?? Object.fromEntries(t.map((O) => [O.key, ""])), I = {
      key: y,
      sequence: m,
      baselineValues: { ...E },
      currentValues: { ...E },
      insertAfterKey: T,
      touched: /* @__PURE__ */ new Set(),
      attempted: !1,
      session: null,
      createdKey: null
    }, G = Sc($(I), {
      getSnapshot: () => $(I),
      canEdit(O, Y) {
        if (O.rowKey !== I.key) return { allowed: !1, code: "missing-target", message: "Draft row is no longer present." };
        if (Y.locked) return { allowed: !1, code: "version-locked", message: "This version is locked." };
        const U = n.get(O.colKey);
        if (!U || U.editable === !1) return { allowed: !1, code: "column-readonly", message: "This column is protected." };
        if (!e.cellAccess) return !0;
        const X = g(), Q = e.cellAccess({ colKey: O.colKey, values: I.currentValues }, X);
        return Q;
      },
      validateBatch(O) {
        const Y = g(), U = H(I.baselineValues, O), X = h(U, Y);
        if (X.ok) return { ok: !0 };
        const Q = Object.entries(X.errors).map(([V, ye]) => ({
          rowKey: I.key,
          colKey: V,
          code: "pending-draft-invalid",
          message: ye
        }));
        return {
          ok: !1,
          message: X.messages[0],
          ...Q.length > 0 ? { issues: Q } : {}
        };
      },
      commit(O) {
        const Y = { ...I.baselineValues };
        for (const V of O.entries) {
          if (V.rowKey !== I.key) continue;
          const ye = V.rawValue;
          Y[V.colKey] = typeof ye == "string" ? ye : String(ye ?? "");
        }
        const U = g(), X = h(Y, U);
        if (!X.ok || X.value === void 0)
          throw new Error(X.messages[0] || "Enter the draft row details.");
        const Q = e.commit({
          draftKey: I.key,
          values: { ...Y },
          value: X.value,
          insertAfterKey: I.insertAfterKey
        });
        I.createdKey = typeof Q == "string" ? Q : null, I.committedValue = X.value, I.committedValues = { ...Y }, I.committedBatch = O, i.set(I.key, I.createdKey), o.set(I.key, {
          value: X.value,
          values: { ...Y },
          batch: O
        });
      },
      onDirtyChange(O) {
        u.set(I.key, O), p(), a();
      }
    });
    return I.session = G, I;
  }, oe = (y, m) => {
    const T = g(), E = { ...y.currentValues }, I = h(E, T), G = y.session.getState(), te = {};
    for (const [U, X] of Object.entries(I.errors))
      (y.attempted || y.touched.has(U)) && (te[U] = X);
    const O = b(E, T), Y = y.touched.size > 0 || Object.keys(E).some((U) => E[U] !== y.baselineValues[U]);
    return {
      key: y.key,
      values: E,
      baselineValues: { ...y.baselineValues },
      insertAfterKey: y.insertAfterKey,
      touched: [...y.touched],
      attempted: y.attempted,
      validation: I,
      visibleErrors: te,
      conflict: G.conflict,
      error: G.error,
      status: G.status,
      dirty: Y,
      label: S(E, m),
      editableColKeys: O,
      firstEditableColKey: O[0] ?? null
    };
  }, z = (y) => r.get(y);
  return {
    columns: t,
    createDraft(y) {
      var G;
      if (v || g().locked) return null;
      if (!e.allowMultiple && r.size > 0) return r.keys().next().value ?? null;
      d += 1;
      const m = ((G = e.createDraftKey) == null ? void 0 : G.call(e, d)) ?? `draft:row:${d}`;
      let T = m, E = 1;
      for (; r.has(T) || i.has(T); )
        E += 1, T = `${m}:${E}`;
      const I = M(T, d, (y == null ? void 0 : y.insertAfterKey) ?? null);
      return r.set(T, I), a(), T;
    },
    stageEdit(y, m, T) {
      const E = z(y);
      if (!E || !n.has(m)) return null;
      const I = E.session.getState().status;
      if (I === "committed" || I === "cancelled") return null;
      const G = g();
      !G.locked && w(m, E.currentValues, G) && (E.currentValues[m] = T, E.touched.add(m));
      const te = E.session.stage({ kind: "edit", rowKey: y, colKey: m, rawValue: T });
      return a(), te;
    },
    stageEdits(y, m, T = "paste") {
      var Q;
      const E = z(y);
      if (!E) return null;
      const I = E.session.getState().status;
      if (I === "committed" || I === "cancelled") return null;
      const G = [], te = g();
      for (const V of m)
        n.has(V.colKey) && (!te.locked && w(V.colKey, E.currentValues, te) && (E.currentValues[V.colKey] = V.rawValue, E.touched.add(V.colKey)), G.push({ rowKey: y, colKey: V.colKey, rawValue: V.rawValue }));
      if (G.length === 0) return E.session.getState().plan;
      const O = ((Q = G[0]) == null ? void 0 : Q.rawValue) ?? "", Y = G.every((V) => V.rawValue === O), U = T === "fill" && Y ? { kind: "fill", cells: G.map((V) => ({ rowKey: V.rowKey, colKey: V.colKey })), rawValue: O } : { kind: "relative", entries: G }, X = E.session.stage(U);
      return a(), X;
    },
    removeEdit(y, m) {
      const T = z(y);
      return !T || !T.session.remove({ rowKey: y, colKey: m }) ? !1 : (Object.prototype.hasOwnProperty.call(T.baselineValues, m) ? T.currentValues[m] = T.baselineValues[m] : delete T.currentValues[m], T.touched.delete(m), a(), !0);
    },
    confirm(y) {
      const m = z(y);
      if (!m)
        return {
          ok: !1,
          draftKey: y,
          reason: "missing-draft",
          plan: { kind: "edit", revision: "", targets: [], validTargets: [], invalidTargets: [], protectedTargets: [], diagnostics: [], batchError: null, ok: !1 }
        };
      const T = m.session.confirm();
      if (!T.ok) {
        m.attempted = !0, a();
        const G = T;
        return {
          ok: !1,
          draftKey: y,
          reason: G.reason,
          plan: G.plan,
          ...G.conflict ? { conflict: G.conflict } : {},
          ...G.error ? { error: G.error } : {}
        };
      }
      const E = o.get(y), I = m.createdKey;
      return r.delete(y), u.delete(y), p(), a(), {
        ok: !0,
        draftKey: y,
        rowKey: I,
        value: (E == null ? void 0 : E.value) ?? void 0,
        values: (E == null ? void 0 : E.values) ?? { ...m.currentValues },
        batch: (E == null ? void 0 : E.batch) ?? T.batch,
        plan: T.plan
      };
    },
    refresh(y) {
      const m = z(y);
      if (!m) return null;
      const T = m.session.refresh($(m));
      return m.attempted = !1, a(), T;
    },
    discard(y) {
      const m = z(y);
      return m ? (m.session.cancel(), r.delete(y), u.delete(y), p(), a(), !0) : !1;
    },
    discardAll() {
      for (const y of r.values()) y.session.cancel();
      r.clear(), u.clear(), p(), a();
    },
    getDrafts() {
      return [...r.values()].map((y, m) => oe(y, m));
    },
    getDraft(y) {
      const m = z(y);
      if (!m) return null;
      const T = [...r.keys()].indexOf(y);
      return oe(m, T);
    },
    getDisplayRows(y) {
      const m = y ?? e.getRows();
      return Io({
        rows: m,
        ...e.getRowKey ? { getRowKey: e.getRowKey } : {},
        drafts: [...r.values()].map((T) => ({
          key: T.key,
          values: { ...T.currentValues },
          insertAfterKey: T.insertAfterKey
        }))
      });
    },
    hasDirtyDrafts() {
      return [...r.values()].some((y) => y.touched.size > 0 || Object.keys(y.currentValues).some((T) => y.currentValues[T] !== y.baselineValues[T]) || y.session.getState().dirtyKeys.length > 0);
    },
    getDirtyKeys() {
      const y = [];
      for (const m of r.values()) y.push(...m.session.getState().dirtyKeys);
      return y;
    },
    getCreatedKey(y) {
      return i.get(y) ?? null;
    },
    isDraftKey(y) {
      return r.has(y);
    },
    subscribe(y) {
      return c.add(y), () => {
        c.delete(y);
      };
    },
    dispose() {
      if (!v) {
        for (const y of r.values()) y.session.cancel();
        r.clear(), u.clear(), c.clear(), v = !0, p();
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
  const { box: d, icon: v } = Kr();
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
      onClick: (f) => {
        f.stopPropagation(), r();
      },
      style: { width: d, height: d },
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
  me as J,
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
  xc as a$,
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
  ki as b3,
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
