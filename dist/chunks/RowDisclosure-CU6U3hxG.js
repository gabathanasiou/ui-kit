"use client";
var ro = Object.defineProperty;
var io = (e, t, n) => t in e ? ro(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Zn = (e, t, n) => io(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as a, jsxs as F, Fragment as st } from "react/jsx-runtime";
import Jt, { useState as ee, useEffect as ce, useRef as y, useContext as Zt, createContext as en, useCallback as j, useLayoutEffect as Ge, useMemo as Ye, useId as vi, useImperativeHandle as oo } from "react";
import * as Be from "@radix-ui/react-dropdown-menu";
import { Minus as so, Check as ar, Search as nr, X as Kn, Pencil as co, CopyPlus as ao, Trash2 as si, RotateCcw as uo, Plus as ur, ChevronRight as Dr, ChevronLeft as lo, ChevronDown as Hn, Info as fo, Anchor as ho } from "lucide-react";
import { createPortal as po, flushSync as mo } from "react-dom";
import { computePosition as go, offset as vo, flip as bo, shift as yo, size as wo } from "@floating-ui/react-dom";
const Nn = typeof window < "u", it = Nn && window.matchMedia("(pointer: coarse)").matches, Js = Nn && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function Zs() {
  return Nn && window.matchMedia("(max-width: 600px)").matches;
}
let lr = 0.5;
const _n = /* @__PURE__ */ new Set();
function ec(e) {
  lr = Math.max(0, Math.min(1, e)), _n.forEach((t) => t());
}
function bi() {
  return lr;
}
function tc() {
  const [, e] = ee(0);
  return ce(() => {
    const t = () => e((n) => n + 1);
    return _n.add(t), () => {
      _n.delete(t);
    };
  }, []), it && lr > 0;
}
function mt() {
  const [, e] = ee(0);
  return ce(() => {
    const t = () => e((n) => n + 1);
    return _n.add(t), () => {
      _n.delete(t);
    };
  }, []), lr;
}
function de(e, t, n) {
  return it ? Math.round(e + (t - e) * n) : e;
}
function On(e, t) {
  const n = mt();
  return it && n > 0 ? {
    padding: `${de(e.py, t.py, n)}px ${de(e.px, t.px, n)}px`,
    fontSize: `${de(e.fs, t.fs, n)}px`
  } : { padding: `${e.py}px ${e.px}px`, fontSize: `${e.fs}px` };
}
function Ir() {
  const e = mt(), t = it && e > 0;
  return {
    box: t ? de(28, 36, e) : 20,
    icon: t ? de(16, 20, e) : 14
  };
}
function nc(e) {
  return e === "touch" || e === "pen";
}
let kn = null;
const Nr = /* @__PURE__ */ new Set();
Nn && window.addEventListener("pointerdown", (e) => {
  kn = e.pointerType, Nr.forEach((t) => t());
}, !0);
function rc() {
  return kn;
}
function ic() {
  const [, e] = ee(0), t = y(kn);
  return ce(() => {
    const n = () => {
      t.current !== kn && (t.current = kn, e((r) => r + 1));
    };
    return Nr.add(n), () => {
      Nr.delete(n);
    };
  }, []), kn;
}
const yi = ["(any-hover: hover)", "(any-pointer: fine)"];
function wi() {
  return Nn ? yi.some((e) => window.matchMedia(e).matches) : !1;
}
let rr = wi();
const Er = /* @__PURE__ */ new Set();
function ci(e) {
  rr !== e && (rr = e, Er.forEach((t) => t()));
}
var gi;
if (Nn) {
  const e = () => ci(wi());
  for (const c of yi) {
    const d = window.matchMedia(c);
    (gi = d.addEventListener) == null || gi.call(d, "change", e);
  }
  window.addEventListener("focus", e), document.addEventListener("visibilitychange", e);
  const t = window.setInterval(() => {
    document.visibilityState === "visible" && e();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(t)), window.addEventListener("keydown", (c) => {
    c.isComposing || c.keyCode !== 229 && (c.key === "Enter" || c.key === "Backspace" || c.key === "Process" || c.key === "Unidentified" || ci(!0));
  });
  let n = null, r = null;
  const o = "__penClick", s = /* @__PURE__ */ new Set(["color", "file", "date", "datetime-local", "month", "time", "week"]);
  window.addEventListener("pointerdown", (c) => {
    c.pointerType !== "pen" || c.button !== 0 || (n = { x: c.clientX, y: c.clientY });
  }, !0), window.addEventListener("pointerup", (c) => {
    if (c.pointerType !== "pen") return;
    const d = n;
    if (n = null, !d || Math.hypot(c.clientX - d.x, c.clientY - d.y) > 8) return;
    const h = c.target;
    if (!h || !h.isConnected) return;
    if (h instanceof HTMLInputElement && s.has(h.type)) {
      try {
        h.showPicker();
      } catch {
      }
      return;
    }
    const b = new MouseEvent("click", { bubbles: !0, cancelable: !0, view: window });
    b[o] = !0, r = { x: c.clientX, y: c.clientY, time: Date.now() }, h.dispatchEvent(b);
  }, !0), window.addEventListener("click", (c) => {
    c[o] || r && Date.now() - r.time < 1e3 && Math.hypot(c.clientX - r.x, c.clientY - r.y) < 12 && (c.preventDefault(), c.stopPropagation());
  }, !0);
}
function oc() {
  return rr;
}
function sc() {
  const [, e] = ee(0);
  return ce(() => {
    const t = () => e((n) => n + 1);
    return Er.add(t), () => {
      Er.delete(t);
    };
  }, []), rr;
}
const xo = "[data-modal-stack]", ko = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]', Cr = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]', So = 2, $o = 4, ir = /* @__PURE__ */ new WeakMap();
function or(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.nodeType === 1 && typeof t.closest == "function" && typeof t.querySelectorAll == "function" && !!t.ownerDocument;
}
function Ot(e) {
  if (!or(e)) return !1;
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
  if (!Ot(e) || !e.isConnected) return !1;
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
function qn(e) {
  if (!Ot(e) || !e.isConnected) return { next: [], prev: [] };
  const t = e.ownerDocument, n = Array.from(t.querySelectorAll(Cr)).filter((s) => Ot(s) && s !== e && !e.contains(s) && Qt(s)), r = [], o = [];
  for (const s of n) {
    const c = e.compareDocumentPosition(s);
    c & $o ? r.push(s) : c & So && o.unshift(s);
  }
  return { next: r, prev: o };
}
function Do(e) {
  let t = null;
  if (or(e))
    t = e;
  else if (e && typeof e == "object") {
    const r = e.parentElement;
    or(r) && (t = r);
  }
  if (!t) return null;
  const n = t.closest(ko);
  return Ot(n) ? n : Ot(t) ? t : null;
}
function No(e) {
  return ir.get(e);
}
function Eo() {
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
function jn(e) {
  let t = e ? No(e) : void 0;
  if (t || (t = Eo(), e && ir.set(e, t)), !e || typeof e.addEventListener != "function" || t.installed) return t;
  t.installed = !0;
  const n = (d) => ({
    el: d,
    seq: ++t.seq,
    ...qn(d)
  }), r = (d) => {
    t.lastRestore = null;
    const h = Do(d.target);
    t.pointer = h ? n(h) : null;
  }, o = (d) => {
    const h = d.target;
    Ot(h) && h !== e.body && (t.lastRestore = null, t.focused = n(h));
  }, s = () => Co(e);
  e.addEventListener("pointerdown", r, !0), e.addEventListener("click", r, !0), e.addEventListener("focusin", o, !0);
  const c = e.defaultView;
  return c == null || c.addEventListener("pagehide", s), c == null || c.addEventListener("beforeunload", s), t.cleanup = () => {
    e.removeEventListener("pointerdown", r, !0), e.removeEventListener("click", r, !0), e.removeEventListener("focusin", o, !0), c == null || c.removeEventListener("pagehide", s), c == null || c.removeEventListener("beforeunload", s);
  }, t;
}
function Co(e) {
  var n;
  if (!e) return;
  const t = ir.get(e);
  if (t)
    try {
      (n = t.cleanup) == null || n.call(t);
    } finally {
      t.cleanup = null, t.installed = !1, t.pointer = null, t.focused = null, t.lastRestore = null, ir.delete(e);
    }
}
typeof document < "u" && jn(document);
function cc(e, t) {
  var p, u;
  const n = jn(e), r = (v) => Ot(v) && Ot(t) && t.contains(v), o = Ot(e.activeElement) && !r(e.activeElement) ? e.activeElement : null, s = o && Qt(o) ? o : null, c = o ? ((p = n.focused) == null ? void 0 : p.el) === o ? n.focused.seq : ((u = n.pointer) == null ? void 0 : u.el) === o ? n.pointer.seq : 0 : 0, d = [n.pointer, n.focused].filter((v) => !!v && !r(v.el)).sort((v, m) => m.seq - v.seq)[0];
  let h = null, b = [], l = [];
  return d && d.seq > c ? Qt(d.el) ? (h = d.el, { next: b, prev: l } = qn(h)) : (b = d.next, l = d.prev) : s ? (h = s, { next: b, prev: l } = qn(h)) : d && (b = d.next, l = d.prev), { doc: e, opener: h, next: b, prev: l, openSeq: ++n.openSeq };
}
function ac(e, t) {
  const n = e.doc, r = jn(n), o = Ot(n.activeElement) ? n.activeElement : null, s = !!o && or(t) && t.contains(o), c = o && !s && Qt(o) ? o : null;
  if (c) {
    const u = r.lastRestore;
    if (!(!!u && u.el === c && e.openSeq < u.openSeq)) return "kept";
  }
  const d = (u) => (r.lastRestore = { el: u, openSeq: e.openSeq }, "restored");
  if (pn(e.opener, n)) return d(e.opener);
  for (const u of e.next)
    if (pn(u, n)) return d(u);
  for (const u of e.prev)
    if (pn(u, n)) return d(u);
  const h = Array.from(n.querySelectorAll(xo)).filter((u) => Ot(u) && u.getAttribute("data-state") === "open" && !!u.ownerDocument && u.ownerDocument === n), b = h[h.length - 1] ?? null;
  if (b) {
    const u = Array.from(b.querySelectorAll(Cr)).find(Qt) ?? null;
    if (pn(u, n)) return d(u);
    if (Qt(b) && pn(b, n)) return d(b);
  }
  const l = n.querySelector('main, [role="main"]');
  if (Ot(l) && Qt(l)) {
    if (pn(l, n)) return d(l);
    const u = l.hasAttribute("tabindex");
    u || l.setAttribute("tabindex", "-1");
    let v = !1;
    try {
      l.focus(), v = n.activeElement === l;
    } catch {
      v = !1;
    }
    if (v)
      return u || l.addEventListener("blur", () => l.removeAttribute("tabindex"), { once: !0 }), d(l);
    u || l.removeAttribute("tabindex");
  }
  const p = Array.from(n.querySelectorAll(Cr)).find(Qt) ?? null;
  return pn(p, n) ? d(p) : "none";
}
const Lr = en(null), To = Lr.Provider;
function Io({ value: e, children: t }) {
  return e != null && e.document && jn(e.document), /* @__PURE__ */ a(To, { value: e, children: t });
}
const uc = Object.assign(Lr, {
  Provider: Io
});
function Pr() {
  const e = Zt(Lr);
  return e != null && e.document && jn(e.document), e;
}
function Rr() {
  const e = Pr();
  return e ? e.document.body : null;
}
function Mr() {
  const e = Pr();
  return e ? e.document : typeof document < "u" ? document : null;
}
function xi() {
  return Pr() ?? (typeof window < "u" ? window : null);
}
const jt = 220, dr = "cubic-bezier(0.32, 0.72, 0, 1)", Ar = 170, zr = 0.94;
function Lo(e, t) {
  return `translate(${t.left - e.left}px, ${t.top - e.top}px) scale(${t.width / e.width}, ${t.height / e.height})`;
}
function Sn(e) {
  return e === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ai(e, t, n, r) {
  const o = ++e.current, s = t.getBoundingClientRect();
  t.style.transition = "none", t.style.transform = Lo(s, n), t.style.transformOrigin = "0 0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      e.current === o && (t.style.transition = `transform ${jt}ms ${dr}, opacity 180ms ease`, t.style.transform = "none", window.setTimeout(() => {
        e.current === o && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", r == null || r());
      }, jt + 80));
    });
  });
}
function ki(e, t) {
  const n = t.left + t.width / 2, r = t.top + t.height / 2;
  return {
    x: n < e.left ? 0 : n > e.left + e.width ? 1 : 0.5,
    y: r < e.top ? 0 : r > e.top + e.height ? 1 : 0.5
  };
}
function Si(e, t) {
  const n = (t == null ? void 0 : t()) ?? null;
  if (!n) return { x: 0.5, y: 0.5 };
  const r = e.getBoundingClientRect();
  return ki({ left: r.left, top: r.top, width: r.width, height: r.height }, n);
}
function Po(e, t, n, r) {
  const o = ++e.current;
  t.style.visibility = "", t.style.pointerEvents = "", t.style.transition = "none", t.style.transformOrigin = "50% 50%", t.style.transform = `scale(${zr})`, t.style.opacity = "0", t.getBoundingClientRect(), requestAnimationFrame(() => {
    e.current === o && requestAnimationFrame(() => {
      if (e.current !== o) return;
      const s = Si(t, n);
      t.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, t.style.transition = `transform ${jt}ms ${dr}, opacity ${Ar}ms ease`, t.style.transform = "none", t.style.opacity = "", window.setTimeout(() => {
        e.current === o && (t.style.transition = "", t.style.transform = "", t.style.transformOrigin = "", t.style.opacity = "", r == null || r());
      }, jt + 60);
    });
  });
}
function Ro(e, t, n, r) {
  const o = ++e.current, s = { transition: t.style.transition, transform: t.style.transform, transformOrigin: t.style.transformOrigin, opacity: t.style.opacity, pointerEvents: t.style.pointerEvents, visibility: t.style.visibility }, c = Si(t, n);
  t.style.transition = `transform ${jt}ms ${dr}, opacity ${Ar}ms ease`, t.style.transformOrigin = `${c.x * 100}% ${c.y * 100}%`, t.style.transform = `scale(${zr})`, t.style.opacity = "0", t.style.pointerEvents = "none", window.setTimeout(() => {
    e.current === o && (t.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      e.current !== o || t.isConnected || (t.style.transition = s.transition, t.style.transform = s.transform, t.style.transformOrigin = s.transformOrigin, t.style.opacity = s.opacity, t.style.pointerEvents = s.pointerEvents, t.style.visibility = s.visibility);
    }));
  }, jt + 60);
}
function Mo(e, t, n) {
  const r = e.cloneNode(!0), o = e.getBoundingClientRect(), s = o.width > 0 || o.height > 0 ? o : n ?? o;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${s.left}px`, r.style.top = `${s.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const c = (t == null ? void 0 : t()) ?? null, d = c ? ki({ left: s.left, top: s.top, width: s.width, height: s.height }, c) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${d.x * 100}% ${d.y * 100}%`, e.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${jt}ms ${dr}, opacity ${Ar}ms ease`, r.style.transform = `scale(${zr})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, jt + 60));
    });
  });
}
function fr(e) {
  const t = y(null), [n, r] = ee(!1), o = y(null), s = y(0), c = j((m) => {
    if (e.ref && (e.ref.current = m), m) {
      s.current = 0, t.current = m;
      const T = m.getBoundingClientRect();
      (T.width > 0 || T.height > 0) && (o.current = { left: T.left, top: T.top, width: T.width, height: T.height }), r(!0);
      return;
    }
    const k = t.current, L = ++s.current;
    queueMicrotask(() => {
      L === s.current && t.current === k && (t.current = null, r(!1), !(!k || !e.cloneOnUnmount || !h.current) && k.style.visibility !== "hidden" && Sn(u.current) && Mo(k, l.current, o.current));
    });
  }, []), d = j(() => {
    const m = t.current;
    if (!m || getComputedStyle(m).transform !== "none") return;
    const k = m.getBoundingClientRect();
    (k.width > 0 || k.height > 0) && (o.current = { left: k.left, top: k.top, width: k.width, height: k.height });
  }, []), h = y(e.visible);
  h.current = e.visible;
  const b = y(e.visible), l = y(e.anchor ?? null);
  l.current = e.anchor ?? null;
  const p = y(e.onClosed);
  p.current = e.onClosed;
  const u = y(e.morph !== !1);
  u.current = e.morph !== !1;
  const v = y(0);
  return Ge(() => {
    if (!n || !h.current || !Sn(u.current)) return;
    const m = t.current;
    m && Po(v, m, l.current);
  }, [n, e.visible]), ce(() => {
    if (!n || !h.current) return;
    let m = 0;
    const k = () => {
      m = 0, d(), m = requestAnimationFrame(k);
    };
    return m = requestAnimationFrame(k), () => {
      m && cancelAnimationFrame(m);
    };
  }, [n, d]), Ge(() => {
    var L;
    const m = b.current;
    if (b.current = e.visible, e.visible || !m) return;
    const k = t.current;
    if (!k || !Sn(u.current)) {
      (L = p.current) == null || L.call(p);
      return;
    }
    Ro(v, k, l.current, () => {
      var T;
      return (T = p.current) == null ? void 0 : T.call(p);
    });
  }, [e.visible]), ce(() => {
    if (!n || !h.current) return;
    const m = (k) => {
      const L = t.current;
      L && L.contains(k.target) && k.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [n]), ce(() => {
    if (!n || !h.current) return;
    const m = (k) => {
      const L = t.current;
      L && L.contains(k.target) && k.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [n]), c;
}
let yn = null;
function $i(e) {
  return yn == null || yn(), yn = e, () => {
    yn === e && (yn = null);
  };
}
function Ao(e) {
  const t = e.visualViewport;
  return t ? { x: t.offsetLeft, y: t.offsetTop, width: t.width, height: t.height } : { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight };
}
function er(e, t) {
  const n = getComputedStyle(e.documentElement).getPropertyValue(t).trim(), r = Number.parseFloat(n);
  return Number.isFinite(r) ? r : 0;
}
function zo(e) {
  return e ? {
    left: er(e, "--ui-safe-area-left"),
    right: er(e, "--ui-safe-area-right"),
    top: er(e, "--ui-safe-area-top"),
    bottom: er(e, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
function Ho(e, t, n, r = 1) {
  const o = {
    x: n.left,
    y: n.top,
    width: Math.max(0, t.width - n.left - n.right),
    height: Math.max(0, t.height - n.top - n.bottom)
  }, s = Math.max(e.x, o.x), c = Math.max(e.y, o.y), d = Math.min(e.x + e.width, o.x + o.width), h = Math.min(e.y + e.height, o.y + o.height), b = {
    x: s,
    y: c,
    width: Math.max(0, d - s),
    height: Math.max(0, h - c)
  };
  return { visual: e, layout: t, safe: n, usable: b, scale: r > 0 ? r : 1 };
}
function $n(e) {
  var s;
  const t = Ao(e), n = { x: 0, y: 0, width: e.innerWidth, height: e.innerHeight }, r = zo(e.document), o = typeof ((s = e.visualViewport) == null ? void 0 : s.scale) == "number" && e.visualViewport.scale > 0 ? e.visualViewport.scale : 1;
  return Ho(t, n, r, o);
}
function Di(e) {
  const t = (d) => Math.round(d), n = (d) => Math.round(d * 100) / 100, { visual: r, layout: o, safe: s, usable: c } = e;
  return [
    t(r.x),
    t(r.y),
    t(r.width),
    t(r.height),
    t(o.width),
    t(o.height),
    t(s.left),
    t(s.right),
    t(s.top),
    t(s.bottom),
    t(c.x),
    t(c.y),
    t(c.width),
    t(c.height),
    n(e.scale)
  ].join("|");
}
const Fn = /* @__PURE__ */ new WeakMap();
function Oo(e, t) {
  const n = Fn.get(e);
  if (!n) return;
  n.raf = 0;
  const r = $n(e), o = Di(r);
  if (o !== n.lastKey) {
    n.lastKey = o;
    for (const s of [...t]) s(r);
  }
}
function Fo(e) {
  const t = /* @__PURE__ */ new Set(), n = $n(e), r = {
    refs: 0,
    callbacks: t,
    lastKey: Di(n),
    raf: 0,
    cleanup: () => {
    }
  }, o = () => {
    if (r.raf) return;
    const d = typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame.bind(e) : (h) => setTimeout(() => h(Date.now()), 0);
    r.raf = d(() => Oo(e, t));
  }, s = e.visualViewport, c = e.document;
  return s == null || s.addEventListener("resize", o), s == null || s.addEventListener("scroll", o), e.addEventListener("resize", o), e.addEventListener("orientationchange", o), e.addEventListener("pageshow", o), c == null || c.addEventListener("focusin", o, !0), c == null || c.addEventListener("focusout", o, !0), r.cleanup = () => {
    s == null || s.removeEventListener("resize", o), s == null || s.removeEventListener("scroll", o), e.removeEventListener("resize", o), e.removeEventListener("orientationchange", o), e.removeEventListener("pageshow", o), c == null || c.removeEventListener("focusin", o, !0), c == null || c.removeEventListener("focusout", o, !0), r.raf && (typeof e.cancelAnimationFrame == "function" ? e.cancelAnimationFrame(r.raf) : clearTimeout(r.raf));
  }, Fn.set(e, r), r;
}
function _o(e, t) {
  let n = Fn.get(e);
  return n || (n = Fo(e)), n.refs += 1, n.callbacks.add(t), t($n(e)), () => {
    const r = Fn.get(e);
    r && (r.callbacks.delete(t), r.refs = Math.max(0, r.refs - 1), !(r.refs > 0) && (r.cleanup(), Fn.delete(e)));
  };
}
const qo = 384;
function Ni({
  anchorRef: e,
  panelRef: t,
  open: n,
  contentRef: r,
  anchorRectRef: o,
  gap: s = 4,
  padding: c = 8,
  maxHeight: d,
  minHeight: h = 32,
  onPosition: b
}) {
  const l = xi(), p = y(l);
  p.current = l;
  const u = y(b);
  u.current = b, Ge(() => {
    if (!n) return;
    let v = 0, m = !1;
    const k = () => {
      v || (v = requestAnimationFrame(L));
    }, L = () => {
      if (v = 0, m) return;
      const J = p.current, G = e.current, N = t.current;
      if (!J || !G || !N || !N.isConnected) return;
      const Q = (r == null ? void 0 : r.current) ?? N, K = $n(J).usable, _ = d ?? Number.POSITIVE_INFINITY, ue = Math.min(h, _), ae = Math.max(0, N.offsetHeight - Q.offsetHeight), pe = Math.max(ue, Math.ceil(Q.scrollHeight + ae)), ke = Math.min(pe, _);
      N.style.maxHeight = `${ke}px`;
      let he = ke;
      const fe = o == null ? void 0 : o.current;
      go(fe ? {
        getBoundingClientRect: () => ({
          left: fe.left,
          top: fe.top,
          width: fe.width,
          height: fe.height,
          right: fe.left + fe.width,
          bottom: fe.top + fe.height,
          x: fe.left,
          y: fe.top,
          toJSON: () => {
          }
        })
      } : G, N, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          vo(s),
          // Flip vertically only. Horizontal overflow should move the panel
          // just enough to fit, without switching to end alignment.
          bo({ boundary: K, padding: c, crossAxis: !1, flipAlignment: !1, fallbackStrategy: "bestFit" }),
          yo({ boundary: K, padding: c }),
          wo({
            boundary: K,
            padding: c,
            apply({ availableHeight: W }) {
              he = Math.max(ue, Math.floor(Math.min(_, W))), N.style.maxHeight = `${he}px`;
            }
          })
        ]
      }).then(({ x: W, y: Se, placement: w }) => {
        m || !Number.isFinite(W) || !Number.isFinite(Se) || u.current({
          top: Math.round(Se),
          left: Math.round(W),
          maxH: he,
          side: w.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    L();
    const T = p.current, I = (T == null ? void 0 : T.document) ?? null, ie = (J) => {
      const G = J ?? (T ? $n(T) : null);
      G && G.scale > 1 || k();
    }, H = (J) => {
      var N, Q;
      const G = J.target;
      G && ((N = t.current) != null && N.contains(G) || (Q = r == null ? void 0 : r.current) != null && Q.contains(G)) || k();
    }, oe = T ? _o(T, ie) : () => {
    };
    I == null || I.addEventListener("scroll", H, { capture: !0, passive: !0 });
    let A = null;
    return typeof ResizeObserver < "u" && (A = new ResizeObserver(() => k()), e.current && A.observe(e.current), t.current && A.observe(t.current), r != null && r.current && A.observe(r.current)), () => {
      m = !0, v && cancelAnimationFrame(v), oe(), I == null || I.removeEventListener("scroll", H, { capture: !0 }), A == null || A.disconnect();
    };
  }, [n, e, t, r, o, s, c, d, h]);
}
const Bo = 14, Ko = 900, Ei = 1e3;
let xn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (e) => {
  xn = { at: Date.now(), target: e.target, x: e.clientX, y: e.clientY };
}, !0);
const jo = 12;
function Ci(e, t) {
  const n = Date.now() - xn.at < Ei, r = Math.hypot(t.clientX - xn.x, t.clientY - xn.y) <= jo, o = !!xn.target && e.contains(xn.target);
  return it && n && r && !o;
}
function Ti() {
  const e = y(!1);
  return { onClick: (r) => {
    const o = r.currentTarget;
    e.current = !!o && Ci(o, r);
  }, takeGhost: () => {
    const r = e.current;
    return e.current = !1, r;
  } };
}
function hr(e, t = !1) {
  const n = Ti(), r = y(null), o = y(0), s = (l, p, u) => {
    let v = 0;
    const m = () => {
      l.removeEventListener("click", k, !0), l.removeEventListener("pointerdown", L, !0), v && window.clearTimeout(v);
    }, k = (T) => {
      if (Math.hypot(T.clientX - p, T.clientY - u) > 14) {
        m();
        return;
      }
      T.preventDefault(), T.stopImmediatePropagation(), m();
    }, L = () => m();
    l.addEventListener("click", k, !0), l.addEventListener("pointerdown", L, !0), v = window.setTimeout(m, 600);
  }, c = (l) => {
    !it || t || l.pointerType !== "touch" || (r.current = { x: l.clientX, y: l.clientY, t: Date.now(), doc: l.currentTarget.ownerDocument });
  }, d = (l) => {
    if (!it || t || l.pointerType !== "touch") return;
    const p = r.current;
    if (r.current = null, !p) return;
    if (Math.hypot(l.clientX - p.x, l.clientY - p.y) > Bo) {
      s(p.doc, l.clientX, l.clientY);
      return;
    }
    if (Date.now() - p.t > Ko) return;
    o.current = Date.now();
    const u = l.currentTarget;
    e(), u.click(), s(p.doc, l.clientX, l.clientY);
  }, h = () => {
    r.current = null;
  }, b = () => Date.now() - o.current < Ei;
  return {
    onPointerDown: c,
    onPointerUp: d,
    onPointerCancel: h,
    onClick: n.onClick,
    takeGhost: n.takeGhost,
    suppressSelect: b
  };
}
const Ii = en(null);
function Li(e, t) {
  const n = e.mode ?? (t == null ? void 0 : t.mode) ?? "dark", r = e.surface ?? (t == null ? void 0 : t.surface) ?? "neutral", o = e.context ?? (t == null ? void 0 : t.context) ?? "surface", s = e.accent ?? (t == null ? void 0 : t.identityAccent) ?? "zinc", c = e.accent !== void 0 && e.surface === void 0 && e.context === void 0;
  return { mode: n, accent: o === "chrome" || r === "accent" || c ? s : "zinc", identityAccent: s, surface: r, context: o };
}
function Pi({ theme: e, children: t }) {
  return /* @__PURE__ */ a(Ii.Provider, { value: e, children: t });
}
function lc({ mode: e, accent: t, surface: n, context: r, children: o }) {
  const s = En();
  return /* @__PURE__ */ a(Pi, { theme: Li({ mode: e, accent: t, surface: n, context: r }, s), children: o });
}
function dc({ mode: e, accent: t, surface: n, context: r, children: o, className: s, style: c }) {
  const d = En(), h = Li({ mode: e, accent: t, surface: n, context: r }, d);
  return /* @__PURE__ */ a(Pi, { theme: h, children: /* @__PURE__ */ a(
    "div",
    {
      "data-mode": h.mode,
      "data-accent": h.accent,
      "data-surface": h.surface,
      "data-context": h.context,
      className: s,
      style: c,
      children: o
    }
  ) });
}
function En() {
  return Zt(Ii);
}
function Wo(e, t = "dark") {
  return e ? e.context === "surface" ? e.mode : e.mode === "light" ? "light" : e.accent === "emerald" ? "emerald" : e.accent === "blue" ? "blue" : "dark" : t;
}
function Ri(e, t) {
  if (e)
    return (e === "light" || e === "dark") && t ? {
      theme: e,
      attrs: { "data-theme": e, "data-mode": e, "data-accent": t.accent }
    } : { theme: e, attrs: { "data-theme": e } };
  if (!t) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (t.context === "chrome") {
    const n = Wo(t);
    return { theme: n, attrs: { "data-theme": n } };
  }
  return { theme: t.mode, attrs: { "data-mode": t.mode, "data-accent": t.accent } };
}
function fc(e, t = "light") {
  return (e == null ? void 0 : e.mode) ?? t;
}
function Yo(e) {
  return !e || e.context !== "chrome" && e.surface !== "accent" ? !1 : e.accent === "emerald" ? "emerald" : e.accent === "blue";
}
function Uo(e) {
  const n = e.getBoundingClientRect().top + e.clientTop;
  return { top: n, bottom: n + e.clientHeight };
}
function Xo(e, t, n, r) {
  let o = t;
  const s = e.querySelectorAll("[data-sticky-header], [data-submenu-back]");
  for (const c of s) {
    if (c === r || c.contains(r) || r.contains(c) || getComputedStyle(c).position !== "sticky") continue;
    const d = c.getBoundingClientRect();
    d.width <= 0 || d.height <= 0 || d.top <= t + 1 && d.bottom > t && (o = Math.max(o, Math.min(d.bottom, n)));
  }
  return o;
}
function Vo(e, t) {
  const n = e.closest("[data-sticky-header]");
  return !n || !t.contains(n) ? null : getComputedStyle(n).position === "sticky" ? n : null;
}
function Go(e) {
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
  var L;
  if (!e) return;
  const r = e.ownerDocument.defaultView;
  if (r && typeof ((L = r.visualViewport) == null ? void 0 : L.scale) == "number" && r.visualViewport.scale > 1) return;
  const o = n ?? Go(e);
  if (!o || !o.contains(e)) return;
  const s = Uo(o), c = Vo(e, o), d = () => c ? s.top : Xo(o, s.top, s.bottom, e);
  if (t === "center") {
    const T = e.getBoundingClientRect();
    o.scrollTop += T.top + T.height / 2 - (s.top + (s.bottom - s.top) / 2);
    for (let I = 0; I < 3; I++) {
      const ie = e.getBoundingClientRect(), H = d();
      if (ie.top < H - 0.5) o.scrollTop -= H - ie.top;
      else if (ie.bottom > s.bottom + 0.5) o.scrollTop += ie.bottom - s.bottom;
      else break;
    }
    return;
  }
  const h = getComputedStyle(e), b = parseFloat(h.scrollMarginBlockStart || h.scrollMarginTop || "0") || 0, l = parseFloat(h.scrollMarginBlockEnd || h.scrollMarginBottom || "0") || 0, p = () => ({ r: e.getBoundingClientRect(), occluded: d() }), { r: u, occluded: v } = p(), m = !!c && u.top <= s.top + 1 && u.bottom > s.top;
  let k = 0;
  if (!m && u.top - b < v)
    k = u.top - (v + b);
  else if (u.bottom + l > s.bottom) {
    k = u.bottom + l - s.bottom;
    const T = u.height + b + l <= s.bottom - v, I = v + (T ? b : 0);
    u.top - k < I && (k = u.top - I);
  }
  if (k !== 0) {
    o.scrollTop += k;
    for (let T = 0; T < 2; T++) {
      const I = p();
      if (!(!!c && I.r.top <= s.top + 1 && I.r.bottom > s.top) && I.r.top < I.occluded - 0.5)
        o.scrollTop += I.r.top - I.occluded;
      else break;
    }
  }
}
function Mi({
  open: e,
  row: t,
  block: n = "nearest",
  scroller: r,
  ready: o
}) {
  const s = y(!1), c = y(!1), d = y(!1), h = y({ row: t, scroller: r, block: n });
  h.current = { row: t, scroller: r, block: n };
  const b = j(() => {
    s.current = !0;
  }, []);
  return Ge(() => {
    if (!e) {
      c.current = !1, d.current = !1, s.current = !1;
      return;
    }
    if (c.current) return;
    c.current = !0;
    const { row: l, scroller: p, block: u } = h.current, v = l();
    v && (ln(v, u, (p == null ? void 0 : p()) ?? null), d.current = !0);
  }, [e]), ce(() => {
    if (!e || o !== !0 || !d.current) return;
    const l = requestAnimationFrame(() => {
      if (!d.current || (d.current = !1, s.current)) return;
      const { row: p, scroller: u } = h.current;
      ln(p(), "nearest", (u == null ? void 0 : u()) ?? null);
    });
    return () => cancelAnimationFrame(l);
  }, [e, o]), { engagedRef: s, engage: b };
}
const Ai = "[data-sticky-header]";
function Qo(e) {
  const t = e.querySelectorAll(Ai);
  if (t.length === 0) return;
  const n = getComputedStyle(e), r = e.getBoundingClientRect().top + e.clientTop + (parseFloat(n.paddingTop) || 0), o = e.scrollTop > 0;
  let s = null;
  for (const c of t) {
    const d = getComputedStyle(c), h = r + (parseFloat(d.top) || 0), b = c.getBoundingClientRect();
    o && d.position === "sticky" && b.width > 0 && b.height > 0 && b.top <= h + 1 ? (s && s.removeAttribute("data-stuck"), s = c) : c.removeAttribute("data-stuck");
  }
  s && s.setAttribute("data-stuck", "");
}
function Hr(e) {
  const t = () => Qo(e);
  t(), e.addEventListener("scroll", t, { passive: !0 });
  let n = 0;
  const r = () => {
    n || (n = requestAnimationFrame(() => {
      n = 0, t();
    }));
  }, o = typeof ResizeObserver < "u" ? new ResizeObserver(r) : null;
  o == null || o.observe(e);
  const s = typeof MutationObserver < "u" ? new MutationObserver(r) : null;
  return s == null || s.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }), r(), () => {
    e.removeEventListener("scroll", t), n && cancelAnimationFrame(n), o == null || o.disconnect(), s == null || s.disconnect();
    for (const c of e.querySelectorAll(`${Ai}[data-stuck]`))
      c.removeAttribute("data-stuck");
  };
}
const Jo = [];
function It(e, t) {
  const n = /* @__PURE__ */ new Map();
  t.forEach((c, d) => n.set(c, d));
  const r = [], o = [], s = /* @__PURE__ */ new Set();
  for (const c of e)
    s.has(c) || (s.add(c), n.has(c) ? r.push(c) : o.push(c));
  return r.sort((c, d) => n.get(c) - n.get(d)), [...r, ...o];
}
function an(e, t) {
  if (e.length !== t.length) return !1;
  const n = new Set(e);
  return t.every((r) => n.has(r));
}
function Zo(e, t, n, r = {}) {
  var s;
  const o = It(e, n);
  return (s = r.disabledIds) != null && s.includes(t) ? o : o.includes(t) ? o.filter((c) => c !== t) : r.max !== void 0 && o.length >= r.max ? o : It([...o, t], n);
}
function ui(e, t, n, r, o = {}) {
  const s = It(e, r), c = new Set(t);
  if (!n) return s.filter((p) => !c.has(p));
  const d = new Set(r), h = new Set(o.disabledIds ?? []), b = o.max === void 0 ? 1 / 0 : Math.max(0, o.max - s.length), l = It([...c], r).filter((p) => d.has(p) && !s.includes(p) && !h.has(p)).slice(0, b);
  return l.length === 0 ? s : It([...s, ...l], r);
}
function li(e, t) {
  if (t.length === 0) return "none";
  const n = new Set(e), r = t.reduce((o, s) => o + (n.has(s) ? 1 : 0), 0);
  return r === 0 ? "none" : r === t.length ? "all" : "some";
}
function es(e, t, n) {
  if (!n) return 0;
  const r = new Set(t), o = new Set(n);
  return e.reduce((s, c) => s + (r.has(c) && !o.has(c) ? 1 : 0), 0);
}
function zi(e) {
  const {
    mode: t = "draft",
    selectedIds: n,
    itemIds: r,
    visibleIds: o,
    max: s,
    disabledIds: c,
    indicator: d = "box",
    onChange: h,
    onCommit: b,
    onToggle: l,
    onDraftChange: p
  } = e, [u, v] = ee(() => It(n, r)), m = Ye(() => new Set(c ?? []), [c]), k = Ye(() => new Set(u), [u]), L = s !== void 0 && u.length >= s, T = !an(u, n), I = j((Q) => {
    if (m.has(Q)) return;
    const K = k.has(Q), _ = Zo(u, Q, r, { max: s, disabledIds: c });
    an(_, u) || (v(_), p == null || p(_), l == null || l(Q, !K));
  }, [u, k, m, r, s, c, l, p]), ie = j((Q) => {
    const K = Q.filter((ae) => !m.has(ae)), _ = li(u, K), ue = ui(u, K, _ !== "all", r, { max: s, disabledIds: c });
    an(ue, u) || (v(ue), p == null || p(ue));
  }, [u, m, r, s, c, p]), H = j((Q, K = o ?? r) => {
    const _ = ui(u, K, Q, r, { max: s, disabledIds: c });
    an(_, u) || (v(_), p == null || p(_));
  }, [u, o, r, s, c, p]), oe = j(() => {
    u.length !== 0 && (v([]), p == null || p([]));
  }, [u, p]), A = j((Q) => {
    v(It(Q ?? n, r));
  }, [n, r]), J = j(() => !b || an(u, n) ? !1 : (b(It(u, r)), !0), [b, u, n, r]), G = j(() => !h || an(u, n) ? !1 : (h(It(u, r)), !0), [h, u, n, r]), N = j((Q) => li(u, Q), [u]);
  return {
    mode: t,
    indicator: d,
    draft: u,
    count: u.length,
    max: s,
    atMax: L,
    dirty: T,
    hiddenCount: es(u, r, o),
    isSelected: (Q) => k.has(Q),
    isDisabled: (Q) => m.has(Q),
    canToggle: (Q) => !m.has(Q) && (k.has(Q) || !L),
    toggle: I,
    toggleGroup: ie,
    setAll: H,
    clear: oe,
    reset: A,
    commit: J,
    flush: G,
    cancel: A,
    groupState: N
  };
}
const Hi = en(null), ts = () => Zt(Hi), Oi = Jo;
function Fi({ checked: e, size: t, tone: n = "accent", indeterminate: r = !1 }) {
  return /* @__PURE__ */ a(
    "span",
    {
      className: `ui-check-indicator ${e || r ? "ui-check-indicator-checked" : ""} ${n === "danger" ? "ui-check-tone-danger" : ""}`,
      "aria-hidden": !0,
      children: r ? /* @__PURE__ */ F("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ a("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ a("path", { d: "M4.5 8 H11.5", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", fill: "none" })
      ] }) : e ? /* @__PURE__ */ F("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: [
        /* @__PURE__ */ a("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "currentColor", stroke: "var(--ui-check-ring)", strokeWidth: 1 }),
        /* @__PURE__ */ a("path", { d: "M4.5 8.2 L7 10.7 L11.5 5.8", stroke: "var(--ui-check-check)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
      ] }) : /* @__PURE__ */ a("svg", { viewBox: "0 0 16 16", style: { width: t, height: t }, "aria-hidden": !0, children: /* @__PURE__ */ a("rect", { x: "1", y: "1", width: "14", height: "14", rx: "3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5 }) })
    }
  );
}
function hc({ checked: e, onChange: t, disabled: n = !1, label: r, id: o, className: s = "", labelClassName: c = "", theme: d, variant: h = "pill", tone: b = "accent", block: l = !1 }) {
  const p = h !== "plain", u = mt(), v = de(16, 20, u), m = de(12, 14, u), k = de(12, 14, u), L = de(12, 16, u), T = de(10, 12, u), I = de(8, 10, u);
  return /* @__PURE__ */ F(
    "label",
    {
      className: `ui-press ui-checkbox ${p ? "ui-checkbox-pill rounded-lg" : ""} ${b === "danger" ? "ui-checkbox-tone-danger" : ""} ${n ? "ui-disabled" : ""} ${s}`,
      style: { display: l ? "flex" : "inline-flex", alignItems: "center", gap: I, padding: p ? `${T}px ${L}px` : void 0 },
      onClick: (H) => H.stopPropagation(),
      ...d ? { "data-theme": d } : {},
      children: [
        /* @__PURE__ */ a(
          "input",
          {
            type: "checkbox",
            id: o,
            checked: e,
            disabled: n,
            onChange: (H) => t(H.target.checked),
            className: "sr-only"
          }
        ),
        p ? /* @__PURE__ */ a(Fi, { checked: e, size: v, tone: b }) : /* @__PURE__ */ a("span", { className: "ui-checkbox-box", style: { width: v, height: v }, "aria-hidden": !0, children: e && /* @__PURE__ */ a("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ a("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ a("span", { className: `ui-checkbox-label ${c}`, style: { fontSize: k }, children: r })
      ]
    }
  );
}
const di = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", ns = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", rs = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", is = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", os = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", ss = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", cs = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function as(e) {
  if (!Jt.isValidElement(e)) return String(e ?? "");
  const t = e.type, n = typeof t == "string" ? t : t.displayName || t.name || "icon", r = e.props;
  return `${n}|${r.className ?? ""}|${r.size ?? ""}`;
}
function us({ icon: e, collapse: t = !1, iconWithLabel: n = !0, active: r = !1, gap: o = 6, reserve: s, roll: c = "up", coarseReveal: d = !1, children: h }) {
  const b = !!e, l = d && it, p = l ? " delay-200" : "", u = l ? os : ns, v = l ? ss : rs, m = l ? cs : is, k = b && !n, L = !!t, T = r || !L, I = !k || L && !r, ie = as(e), [H, oe] = ee({ sig: ie, node: e }), [A, J] = ee(null);
  ie !== H.sig && (oe({ sig: ie, node: e }), J(H.node)), ce(() => {
    if (A == null) return;
    const N = window.setTimeout(() => J(null), 200);
    return () => window.clearTimeout(N);
  }, [A]);
  const G = A == null ? e : /* @__PURE__ */ F("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ a("span", { "aria-hidden": !0, className: `ui-icon-roll-out${c === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: A }, `out:${H.sig}`),
    /* @__PURE__ */ a("span", { className: `ui-icon-roll-in${c === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: e }, `in:${ie}`)
  ] });
  return b ? /* @__PURE__ */ F(st, { children: [
    k ? /* @__PURE__ */ a("span", { "data-kit-icon": !0, className: `grid min-w-0 ${di}${p} ${I ? `grid-cols-[1fr] ${v}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ a("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: G }) }) : /* @__PURE__ */ a("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: G }),
    /* @__PURE__ */ a("span", { "data-kit-label": !0, className: `grid min-w-0 ${di}${p} ${T ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${u}`}`, children: /* @__PURE__ */ a("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ a(
      "span",
      {
        className: `flex min-w-0 items-center whitespace-nowrap transition-[opacity,padding-left] duration-100 group-hover:duration-150 motion-reduce:transition-none ${T ? "opacity-100" : `opacity-0 ${m}`} ${k ? `pl-[var(--kit-collapse-gap)] group-focus-visible:pl-0! group-data-[state=open]:pl-0! ${l ? "group-hover:pl-0! group-active:pl-0!" : "fine:group-hover:pl-0! fine:group-active:pl-0!"} ${T ? "pl-0!" : ""}` : ""}`,
        style: k ? { "--kit-collapse-gap": `${o}px` } : { paddingLeft: o },
        children: s ? /* @__PURE__ */ F("span", { className: "inline-grid min-w-0", children: [
          /* @__PURE__ */ a("span", { "aria-hidden": !0, className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: s }),
          /* @__PURE__ */ a("span", { className: "col-start-1 row-start-1", children: h })
        ] }) : h
      }
    ) }) })
  ] }) : /* @__PURE__ */ a(st, { children: h });
}
const pc = {
  light: { plain: "bg-zinc-950", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" },
  dark: { plain: "bg-white", blue: "bg-[var(--ui-tab-pill-accent)]", emerald: "bg-[var(--ui-tab-pill-accent)]" }
};
function Bn({
  variant: e = "subtle",
  theme: t,
  cloud: n,
  active: r = !1,
  activeTone: o = "neutral",
  iconOnly: s = !1,
  size: c = "default",
  revealOnHover: d = !1,
  keepLabelOnActive: h = !1,
  reserveLabel: b,
  iconRoll: l = "up",
  icon: p,
  collapse: u = !1,
  iconWithLabel: v = !0,
  touchReveal: m = !0,
  className: k = "",
  type: L = "button",
  children: T,
  onClick: I,
  onPointerDown: ie,
  onPointerUp: H,
  onPointerCancel: oe,
  disabled: A,
  ...J
}) {
  const G = En(), N = t ?? (G == null ? void 0 : G.mode) ?? "light", Q = n ?? Yo(G), K = On({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), _ = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), ue = On({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), ae = "", pe = "", ke = `${d ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, he = "rounded", fe = "rounded-[var(--ui-radius-btn)]", ne = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, W = {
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
  }, Se = {
    active: "text-zinc-900",
    inactive: "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800",
    open: "bg-zinc-800! text-white"
  }, w = {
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
  }, Ie = { base: `${pe} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, Ce = {
    light: {
      subtle: { base: `${ae} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${pe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Ie,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${ae} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${ae} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${ae} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${pe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: Ie,
      outline: {
        base: `${ae} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${ae} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, se = J["data-state"] === "open", ve = Ce[N][e], Ke = e === "primary" || e === "solid" ? _ : e.startsWith("tab") ? ue : K, et = it ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, Qe = de(6, 8, mt()), S = de(28, 40, mt()), U = Q === "emerald" ? "emerald" : Q ? "blue" : null, R = n === "emerald" ? "emerald" : n ? "blue" : (G == null ? void 0 : G.identityAccent) ?? "zinc", Z = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", le = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Le;
  if (e === "tab") {
    const Y = ne[N];
    Le = `${he} ${r ? U ? W[U].active : Y.active : U ? W[U][N === "light" ? "inactiveLight" : "inactiveDark"] : Y.inactive}`;
  } else if (e === "tab-header") {
    const Y = U ? r ? w[U].active : w[U].inactive : r ? Se.active : Se.inactive;
    Le = `${he} ${Y} ${se ? U ? w[U].open : Se.open : ""}`;
  } else
    Le = `${fe} ${ve.base} ${se ? ve.open : ""}`, r && (Le = `${Le} ${o === "neutral" ? Z : le[o]}`);
  const ge = !!p && !s, ut = s ? { width: S, height: S, padding: 0, gap: 0 } : c === "minimal" ? { ...et, gap: ge ? 0 : Qe } : { ...Ke, gap: ge ? 0 : Qe }, ze = hr(() => {
  }, A);
  return /* @__PURE__ */ a(
    "button",
    {
      type: L,
      "data-mode": N,
      "data-accent": G == null ? void 0 : G.accent,
      "data-surface": G == null ? void 0 : G.surface,
      "data-identity-accent": R,
      className: `${ke} ${s ? "justify-center" : ""} ${ge ? "group" : ""} ${Le} ${k}`,
      "aria-pressed": r && !e.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: ut,
      disabled: A,
      onPointerDown: (Y) => {
        ze.onPointerDown(Y), ie == null || ie(Y);
      },
      onPointerUp: (Y) => {
        ze.onPointerUp(Y), H == null || H(Y);
      },
      onPointerCancel: (Y) => {
        ze.onPointerCancel(), oe == null || oe(Y);
      },
      onClick: (Y) => I == null ? void 0 : I(Y),
      ...J,
      children: s ? T : /* @__PURE__ */ a(
        us,
        {
          icon: p,
          collapse: u,
          iconWithLabel: v,
          coarseReveal: m,
          active: r && (e.startsWith("tab") || h),
          gap: Qe,
          reserve: b,
          roll: l,
          children: T
        }
      )
    }
  );
}
function sr({
  checked: e,
  indeterminate: t = !1,
  disabled: n = !1,
  indicator: r = "box",
  size: o,
  className: s = ""
}) {
  const c = mt(), d = o ?? de(14, 18, c);
  return r === "check" ? /* @__PURE__ */ a(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      style: { width: d, height: d },
      "aria-hidden": !0,
      children: t ? /* @__PURE__ */ a(so, { size: d, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : e ? /* @__PURE__ */ a(ar, { size: d, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ a(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${n ? "opacity-40" : ""} ${s}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ a(Fi, { checked: e, indeterminate: t, size: d })
    }
  );
}
function _i({
  count: e,
  max: t,
  hiddenCount: n = 0,
  onClear: r,
  hero: o,
  clear: s = !0,
  theme: c,
  className: d = ""
}) {
  const h = mt(), b = de(10, 14, h), l = de(6, 9, h), p = de(11, 13, h), u = c === "light" ? "light" : "dark", v = c === "emerald" ? "emerald" : c === "blue" ? !0 : void 0, m = t !== void 0 ? `${e} of ${t} selected` : `${e} selected`;
  return /* @__PURE__ */ F(
    "div",
    {
      "data-selection-footer": !0,
      className: `shrink-0 flex items-center gap-2 border-t border-[color:var(--ui-menu-border)] ${d}`,
      style: {
        padding: `${l}px ${b}px`,
        background: "var(--ui-menu-bg)",
        backdropFilter: "blur(8px)"
      },
      children: [
        /* @__PURE__ */ F(
          "span",
          {
            "data-selection-count": !0,
            className: "min-w-0 flex-1 truncate tabular-nums text-[color:var(--ui-text-muted)]",
            style: { fontSize: p },
            children: [
              m,
              n > 0 && /* @__PURE__ */ F("span", { className: "text-[color:var(--ui-text-faint)]", children: [
                " · ",
                n,
                " hidden by filter"
              ] })
            ]
          }
        ),
        s && /* @__PURE__ */ a(
          Bn,
          {
            variant: "subtle",
            size: "minimal",
            theme: u,
            cloud: v,
            onMouseDown: (k) => k.preventDefault(),
            onClick: r,
            disabled: e === 0,
            "data-selection-clear": !0,
            children: "Clear"
          }
        ),
        o && /* @__PURE__ */ a(
          Bn,
          {
            variant: "primary",
            size: "minimal",
            theme: u,
            cloud: v,
            onMouseDown: (k) => k.preventDefault(),
            onClick: o.onClick,
            disabled: o.disabled ?? e === 0,
            "data-selection-hero": !0,
            children: o.label
          }
        )
      ]
    }
  );
}
function Kt(e) {
  return !!e.isComposing || e.keyCode === 229;
}
function $r(e) {
  return typeof e.pointerId == "number" ? e.pointerId : 0;
}
function qi(e) {
  return e.pointerType !== "touch";
}
class ls {
  constructor() {
    Zn(this, "coords", /* @__PURE__ */ new Map());
    Zn(this, "seed", null);
    Zn(this, "decisions", /* @__PURE__ */ new WeakMap());
  }
  /** Seed the baseline with the point of a deliberate trigger/context open. */
  seedAt(t) {
    this.seed = { x: t.x, y: t.y, pointerId: t.pointerId };
  }
  /** Record a pointerdown coordinate (a deliberate press, never a hover). */
  handleDown(t) {
    this.coords.set($r(t), { x: t.clientX, y: t.clientY });
  }
  /** Forget a cancelled pointer's baseline. */
  handleCancel(t) {
    this.coords.delete($r(t));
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
    if (!qi(t)) return !1;
    const n = $r(t), r = { x: t.clientX, y: t.clientY }, o = this.coords.get(n) ?? (this.seed && (this.seed.pointerId === void 0 || this.seed.pointerId === n) ? this.seed : void 0);
    if (this.coords.set(n, r), o) return o.x !== r.x || o.y !== r.y;
    const s = typeof t.movementX == "number" ? t.movementX : 0, c = typeof t.movementY == "number" ? t.movementY : 0;
    return s !== 0 || c !== 0;
  }
}
const Dn = /* @__PURE__ */ new WeakMap(), Or = /* @__PURE__ */ new WeakMap();
function ds(e) {
  const t = new ls(), n = Or.get(e);
  n && t.seedAt(n);
  const r = (c) => {
    t.handleMove(c);
  }, o = (c) => {
    t.handleDown(c);
  }, s = (c) => {
    t.handleCancel(c);
  };
  return e.addEventListener("pointermove", r, { capture: !0, passive: !0 }), e.addEventListener("pointerdown", o, { capture: !0, passive: !0 }), e.addEventListener("pointercancel", s, { capture: !0, passive: !0 }), {
    refs: 1,
    guard: t,
    cleanup: () => {
      e.removeEventListener("pointermove", r, { capture: !0 }), e.removeEventListener("pointerdown", o, { capture: !0 }), e.removeEventListener("pointercancel", s, { capture: !0 });
    }
  };
}
function fs(e) {
  const t = Dn.get(e);
  if (t)
    return t.refs += 1, t;
  const n = ds(e);
  return Dn.set(e, n), n;
}
function hs(e) {
  const t = Dn.get(e);
  t && (t.refs -= 1, !(t.refs > 0) && (t.cleanup(), Dn.delete(e), Or.delete(e)));
}
function Bi(e, t) {
  if (!e) return;
  const n = {
    x: t.clientX,
    y: t.clientY,
    ...typeof t.pointerId == "number" ? { pointerId: t.pointerId } : {}
  };
  Or.set(e, n);
  const r = Dn.get(e);
  r && r.guard.seedAt(n);
}
function pr(e, t) {
  ce(() => {
    if (e)
      return fs(e), () => hs(e);
  }, [e]);
  const n = t == null ? void 0 : t.x, r = t == null ? void 0 : t.y;
  ce(() => {
    !e || n === void 0 || r === void 0 || Bi(e, { clientX: n, clientY: r });
  }, [e, n, r]);
}
function mr(e) {
  const t = e, n = e.target, r = (n == null ? void 0 : n.ownerDocument) ?? (typeof document < "u" ? document : null);
  if (!r || !qi(t)) return !1;
  const o = Dn.get(r);
  if (o) return o.guard.acceptsMove(e);
  const s = typeof t.movementX == "number" ? t.movementX : 0, c = typeof t.movementY == "number" ? t.movementY : 0;
  return s !== 0 || c !== 0;
}
function ps(e) {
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
function ms(e) {
  const t = ps(e);
  if (!t) return !1;
  const r = t.getBoundingClientRect().top + t.clientTop, o = r + t.clientHeight, s = e.getBoundingClientRect();
  return s.top < r - 0.5 || s.bottom > o + 0.5;
}
function Fr(e) {
  var r;
  if (e.pointerType === "touch") return;
  const t = e.target, n = (r = t == null ? void 0 : t.closest) == null ? void 0 : r.call(t, '[role="menuitem"]');
  n && ms(n) && e.preventDefault();
}
const _r = en("dark"), Ki = () => Zt(_r), qr = en({ "data-theme": "dark" }), gs = () => Zt(qr);
function Br() {
  const e = mt();
  return {
    padding: `${de(8, 12, e)}px ${de(12, 16, e)}px`,
    fontSize: `${de(12, 14, e)}px`,
    lineHeight: `${de(18, 22, e)}px`
  };
}
function vs() {
  const e = mt();
  return {
    paddingLeft: `${de(12, 16, e) + de(10, 14, e)}px`
  };
}
function ji() {
  const e = mt();
  return {
    padding: `${de(6, 9, e)}px ${de(12, 16, e)}px ${de(2, 3, e)}px`,
    fontSize: `${de(10, 11, e)}px`,
    lineHeight: `${de(14, 16, e)}px`
  };
}
const bs = (e) => e ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", fi = (e) => e ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", ys = (e) => e ? "text-xs" : "text-[10px]";
function Kr(e) {
  const t = it && bi() > 0;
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
    headerPad: fi(t),
    headerText: `${fi(t)} font-semibold uppercase tracking-wider ${ys(t)} ui-label`,
    // Item padding
    itemPad: bs(t),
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
function Wi(e) {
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
const jr = en({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), gr = en(null), Wr = () => Zt(gr), Yi = en({ query: "", setQuery: () => {
} }), ws = () => Zt(Yi), Ui = en(null), xs = () => Zt(Ui), ks = () => !0;
function Yr(e) {
  const t = y([]), [n, r] = ee(-1), [o, s] = ee(!1), [c, d] = ee(0), h = j((m) => (t.current = [...t.current, m], d((k) => k + 1), () => {
    t.current = t.current.filter((k) => k !== m), d((k) => k + 1);
  }), []), b = y(-1), l = y(!1), p = j((m, k) => {
    const L = k === "pointer";
    b.current === m && l.current === L || (b.current = m, l.current = L, r(m), s(L));
  }, []), u = j(() => {
    l.current && (l.current = !1, b.current = -1, s(!1), r(-1));
  }, []);
  return Ye(() => ({
    /* A `filter` (the searchable query) narrows the exposed items — hidden
       rows drop out of indexing entirely, so the single highlight, the
       arrows and the typeahead all operate on the VISIBLE set only. */
    items: e ? t.current.filter(e) : t.current,
    /* The unfiltered registration order — multi-select commits in catalogue
       order even when the query hides some selected rows. */
    allItems: t.current,
    highlightedIndex: n,
    pointerDriven: o,
    register: h,
    setHighlighted: p,
    pointerLeave: u
  }), [n, o, c, h, p, u, e]);
}
function Ss(e) {
  const t = Wr(), n = y(t);
  n.current = t;
  const r = y(null);
  ce(() => {
    var b, l;
    const h = { label: e.label(), activate: e.activate, group: ((b = e.group) == null ? void 0 : b.trim()) || void 0, itemId: e.itemId };
    return r.current = h, (l = n.current) == null ? void 0 : l.register(h);
  }, []);
  const o = t && r.current ? t.items.indexOf(r.current) : -1, s = !!t && !e.disabled && o >= 0 && o === t.highlightedIndex;
  return { api: t, myIndex: o, highlighted: s, setPointer: (h) => {
    !e.disabled && t && h >= 0 && t.setHighlighted(h, "pointer");
  }, pointerMove: (h) => {
    !e.disabled && t && o >= 0 && mr(h.nativeEvent) && t.setHighlighted(o, "pointer");
  } };
}
function Ur(e, t, n, r) {
  const o = y(-1);
  o.current = t.highlightedIndex;
  const s = y(t);
  s.current = t;
  const c = y(e);
  c.current = e;
  const d = y(r);
  d.current = r;
  const h = y({ text: "", time: 0 }), b = y(!1);
  b.current || (b.current = !0, n.current = (l) => {
    var k, L, T, I, ie, H;
    if (!c.current) return;
    const p = (k = d.current) == null ? void 0 : k.onSelectAll;
    if (p && (l.metaKey || l.ctrlKey) && l.key.toLowerCase() === "a") {
      l.preventDefault(), l.stopImmediatePropagation(), p();
      return;
    }
    const u = l.target;
    if (!!u && !!u.closest("input, textarea, [contenteditable]") && (l.key.length === 1 || l.key === "Enter" || l.key === "Escape")) {
      const oe = (T = (L = d.current) == null ? void 0 : L.onFieldKey) == null ? void 0 : T.call(L, l);
      (!!((I = d.current) != null && I.onFieldKey) || s.current.items.length > 0) && (l.stopImmediatePropagation(), oe && l.preventDefault());
      return;
    }
    const m = s.current.items;
    if (m.length !== 0) {
      if (l.key === "ArrowDown" || l.key === "ArrowUp") {
        l.preventDefault(), l.stopImmediatePropagation();
        const oe = l.key === "ArrowDown" ? 1 : -1, A = (o.current + oe + m.length) % m.length;
        s.current.setHighlighted(A, "keyboard");
      } else if (l.key === "ArrowRight") {
        l.preventDefault(), l.stopImmediatePropagation();
        const oe = o.current;
        oe >= 0 && oe < m.length && m[oe].submenu && m[oe].activate();
      } else if (l.key === "ArrowLeft")
        l.preventDefault(), l.stopImmediatePropagation(), (H = (ie = d.current) == null ? void 0 : ie.onCloseSub) == null || H.call(ie);
      else if (l.key === "Enter" || l.key === " ") {
        l.preventDefault(), l.stopImmediatePropagation();
        const oe = o.current;
        oe >= 0 && oe < m.length && m[oe].activate();
      } else if (l.key.length === 1 && !l.ctrlKey && !l.metaKey && !l.altKey) {
        l.preventDefault(), l.stopImmediatePropagation();
        const oe = Date.now(), A = (oe - h.current.time > 500 ? "" : h.current.text) + l.key.toLowerCase();
        if (h.current = { text: A, time: oe }, !A) return;
        const J = o.current + 1;
        for (let G = 0; G < m.length; G++) {
          const N = (J + G) % m.length;
          if (m[N].label.toLowerCase().startsWith(A)) {
            s.current.setHighlighted(N, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Xr(e, t, n, r, o, s, c) {
  const d = y(t);
  d.current = t;
  const h = y(e);
  h.current = e;
  const b = y(o);
  b.current = o;
  const l = y(c == null ? void 0 : c.ignoreFields);
  l.current = c == null ? void 0 : c.ignoreFields;
  const p = y(c == null ? void 0 : c.selectAll);
  p.current = c == null ? void 0 : c.selectAll;
  const u = y(!1);
  u.current || (u.current = !0, s.current = (v) => {
    if (!h.current || b.current) return;
    const m = r.current;
    if (m && m.contains(v.target)) return;
    if (p.current && (v.metaKey || v.ctrlKey) && v.key.toLowerCase() === "a") {
      v.preventDefault(), v.stopImmediatePropagation(), n.current(v);
      return;
    }
    if (l.current) {
      const L = v.target;
      if (L && L.closest("input, textarea, [contenteditable]")) return;
    }
    d.current.items.length === 0 || !(v.key === "ArrowDown" || v.key === "ArrowUp" || v.key === "ArrowLeft" || v.key === "ArrowRight" || v.key === "Enter" || v.key === " " || v.key.length === 1 && !v.ctrlKey && !v.metaKey && !v.altKey) || (v.preventDefault(), v.stopImmediatePropagation(), n.current(v));
  });
}
function Vr(e, t) {
  const n = y(e);
  n.current = e;
  const r = y(!1);
  r.current || (r.current = !0, t.current = (o) => {
    if (!n.current) return;
    const s = o.currentTarget, c = s.querySelector("[data-menu-items]") ?? s;
    c.scrollHeight > c.clientHeight && (o.preventDefault(), c.scrollTop += o.deltaY);
  });
}
function tr({ edge: e, show: t }) {
  return /* @__PURE__ */ a(
    "div",
    {
      "data-menu-scroll-cue": e,
      "data-show": t ? "true" : "false",
      className: `ui-menu-scroll-cue${e === "top" ? " ui-menu-scroll-cue--top" : ""}`,
      "aria-hidden": !0
    }
  );
}
function $s({
  open: e,
  onClose: t,
  onOpenChange: n,
  trigger: r,
  align: o = "left",
  width: s,
  theme: c,
  children: d,
  morph: h = !0,
  contentClassName: b,
  maxMenuHeight: l,
  initialHighlightIndex: p,
  searchable: u = !1,
  searchPlaceholder: v,
  searchIcon: m,
  searchFilter: k,
  searchValue: L,
  onSearchValueChange: T,
  multiple: I
}) {
  const ie = En(), H = Ri(c, ie), oe = H.theme, [A, J] = ee([]), [G, N] = ee(null), Q = Rr(), K = Mr();
  pr(K);
  const _ = y(null), ue = y(null), ae = y(e);
  ae.current = e;
  const [pe, ke] = ee(e), [he, fe] = ee(""), ne = u && L !== void 0, W = ne ? L : he, Se = ne ? T ?? (() => {
  }) : fe, w = y(L ?? "");
  ce(() => {
    e || (w.current = L ?? "");
  }, [e, L]);
  const Ie = ne && W === w.current ? "" : W, Ce = vi(), se = y(null), ve = mt(), Ke = {
    padding: `${de(8, 12, ve)}px ${de(12, 16, ve)}px`,
    fontSize: `${de(12, 14, ve)}px`
  }, [et, Qe] = ee(0), S = u && !ne;
  ce(() => {
    var De;
    if (!S || !e) return;
    const x = (De = ue.current) == null ? void 0 : De.querySelector("[data-menu-items]");
    if (!x) return;
    const P = () => Qe(x.offsetWidth - x.clientWidth);
    P();
    const X = new ResizeObserver(P);
    return X.observe(x), () => X.disconnect();
  }, [e, S, W]);
  const U = Ye(() => {
    if (!u) return;
    const x = Ie.trim().toLowerCase();
    return x ? (P) => {
      var X;
      return k ? k(x, P.label, P.group) : P.label.toLowerCase().includes(x) || (((X = P.group) == null ? void 0 : X.toLowerCase().includes(x)) ?? !1);
    } : ks;
  }, [Ie, u, k]), R = Yr(U), Z = u && Ie.trim() !== "" && R.items.length === 0, le = !!I, Le = S || le, ge = R.allItems.map((x) => x.itemId).filter((x) => !!x), ut = R.items.map((x) => x.itemId).filter((x) => !!x), ze = zi({
    mode: "draft",
    selectedIds: (I == null ? void 0 : I.selectedIds) ?? Oi,
    itemIds: ge,
    visibleIds: ut,
    max: I == null ? void 0 : I.max,
    disabledIds: I == null ? void 0 : I.disabledIds,
    indicator: I == null ? void 0 : I.indicator,
    onCommit: I == null ? void 0 : I.onCommit
  }), Y = y(ze.reset);
  Y.current = ze.reset;
  const He = typeof (I == null ? void 0 : I.commitLabel) == "function" ? I.commitLabel(ze.count) : (I == null ? void 0 : I.commitLabel) ?? `Select ${ze.count}`;
  ce(() => {
    if (e)
      return ke(!0), ne || fe(""), R.setHighlighted(p ?? -1, "keyboard"), Y.current(), $i(() => {
        n == null || n(!1), t == null || t();
      });
    J([]);
  }, [e, p, n, t]), ce(() => {
    if (!e || !K) return;
    const x = (P) => {
      if (P.pointerType !== "touch") return;
      const X = P.target;
      X && (ue.current && ue.current.contains(X) || _.current && _.current.contains(X) || X instanceof Element && X.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (n == null || n(!1), t == null || t()));
    };
    return K.addEventListener("pointerdown", x, { capture: !0 }), () => K.removeEventListener("pointerdown", x, { capture: !0 });
  }, [e, K, n, t]);
  const $ = j(() => {
    const x = _.current;
    if (!x) return null;
    const P = x.getBoundingClientRect();
    return { left: P.left, top: P.top, width: P.width, height: P.height };
  }, []), M = fr({
    visible: e,
    morph: h,
    anchor: $,
    onClosed: () => ke(!1)
  }), V = y(() => {
  }), q = y(() => {
  }), O = y(() => {
  }), me = j((x) => {
    if (x.key === "Enter") {
      if (Kt(x)) return !0;
      const P = R.highlightedIndex, X = R.items[P >= 0 ? P : 0];
      return X == null || X.activate(), !0;
    }
    return x.key === "Escape" ? (n == null || n(!1), t == null || t(), !0) : !1;
  }, [R, n, t]);
  Ur(e && A.length === 0, R, V, {
    onFieldKey: me,
    onSelectAll: le ? () => ze.setAll(!0) : void 0
  }), Vr(e, q), Xr(e, R, V, ue, A.length > 0, O, {
    ignoreFields: ne,
    selectAll: le
  });
  const ct = y(null), lt = j((x) => {
    var P;
    if (x) {
      x.addEventListener("keydown", V.current, { capture: !0 }), x.addEventListener("wheel", q.current, { passive: !1 });
      const X = x.ownerDocument;
      ct.current = X, X.addEventListener("keydown", O.current, { capture: !0 }), xe(!0);
    } else
      (P = ct.current) == null || P.removeEventListener("keydown", O.current, { capture: !0 }), ct.current = null, xe(!1);
    ue.current = x, M(x);
  }, [M]), [Oe, at] = ee({ top: 0, left: 0, maxH: qo, side: "bottom", ready: !1 }), [Rt, St] = ee(0), [gt, xe] = ee(!1);
  ce(() => {
    e && _.current && St(_.current.getBoundingClientRect().width);
  }, [e]), Ni({
    anchorRef: _,
    panelRef: ue,
    open: e && gt,
    maxHeight: l,
    onPosition: at
  });
  const [tn, Wt] = ee({ top: !1, bottom: !1 });
  ce(() => {
    if (!e || !gt) {
      Wt((Fe) => Fe.top || Fe.bottom ? { top: !1, bottom: !1 } : Fe);
      return;
    }
    const x = ue.current;
    if (!x) return;
    const P = Le ? x.querySelector("[data-menu-items]") : x;
    if (!P) return;
    const X = (Fe, Ze) => {
      Wt((dt) => dt.top === Fe && dt.bottom === Ze ? dt : { top: Fe, bottom: Ze });
    }, De = () => {
      X(
        P.scrollTop > 1,
        P.scrollTop + P.clientHeight < P.scrollHeight - 1
      );
    };
    De(), P.addEventListener("scroll", De, { passive: !0 });
    const Ve = typeof ResizeObserver < "u" ? new ResizeObserver(De) : null;
    Ve == null || Ve.observe(P);
    const Je = typeof MutationObserver < "u" ? new MutationObserver(De) : null;
    Je == null || Je.observe(P, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style", "hidden"] });
    const ye = P.ownerDocument.defaultView;
    return ye == null || ye.addEventListener("resize", De), () => {
      P.removeEventListener("scroll", De), Ve == null || Ve.disconnect(), Je == null || Je.disconnect(), ye == null || ye.removeEventListener("resize", De);
    };
  }, [e, gt, Le, Oe.maxH, Oe.ready, Oe.top, Oe.left, he]), ce(() => {
    var x;
    if (Oe.ready && e) {
      if (u) {
        (x = se.current ?? _.current) == null || x.focus();
        return;
      }
      const P = ue.current;
      P && P.ownerDocument.activeElement !== P && !P.contains(P.ownerDocument.activeElement) && P.focus();
    }
  }, [Oe.ready, e, u]), ce(() => {
    if (!e || !u) return;
    if (R.items.length === 0) {
      R.highlightedIndex !== -1 && R.setHighlighted(-1, "keyboard");
      return;
    }
    const x = R.highlightedIndex;
    (x < 0 || x >= R.items.length) && R.setHighlighted(0, "keyboard");
  }, [e, W, u, R.items.length]), Ge(() => {
    var P;
    if (!e || R.highlightedIndex < 0 || R.pointerDriven) return;
    const x = (P = ue.current) == null ? void 0 : P.querySelector(`[data-ei="${R.highlightedIndex}"]`);
    ln(x, "nearest");
  }, [e, R.highlightedIndex, R.pointerDriven]);
  const Mt = j((x) => {
    if (!(!x && !ae.current)) {
      if (!x && vt.current) {
        if (ne) return;
        Me.current = !0;
      }
      n ? n(x) : x || t == null || t();
    }
  }, [n, t]), $t = y(pe);
  $t.current = pe;
  const vt = y(!1), Me = y(!1), Dt = j(() => {
    if (!ae.current && $t.current) {
      if (Me.current) {
        Me.current = !1, vt.current = !1;
        return;
      }
      n == null || n(!0);
    }
  }, [n]), Ae = Jt.isValidElement(r) ? r : null, Nt = y(!1), nn = j(() => {
    const x = _.current;
    x && (Nt.current = !0, x.focus(), setTimeout(() => {
      Nt.current = !1;
    }, 0));
  }, []), Ue = Ae ? Jt.cloneElement(Ae, {
    ref: (x) => {
      _.current = x;
      const P = Ae.props.ref;
      typeof P == "function" ? P(x) : P && (P.current = x);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...ne ? { type: Ae.props.type ?? "text" } : {},
    ...ne ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": e ? `${Ce}-content` : void 0,
      "aria-activedescendant": e && R.highlightedIndex >= 0 ? `${Ce}-opt-${R.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (x) => {
      var P, X;
      (X = (P = Ae.props).onPointerDownCapture) == null || X.call(P, x), vt.current = !0, Me.current = !1, setTimeout(() => {
        vt.current = !1;
      }, 0);
    },
    onPointerDown: (x) => {
      var P, X, De;
      if ((X = (P = Ae.props).onPointerDown) == null || X.call(P, x), Bi(((De = x.currentTarget) == null ? void 0 : De.ownerDocument) ?? K, x), ne) {
        x.preventDefault();
        const Ve = ae.current;
        Ve || n == null || n(!0);
        const Je = _.current;
        Je == null || Je.focus(), !Ve && Je instanceof HTMLInputElement && Je.select();
      } else !ae.current && $t.current && !Me.current && (n == null || n(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (x) => {
      var P, X;
      (X = (P = Ae.props).onKeyDownCapture) == null || X.call(P, x), ne && x.key === " " && x.stopPropagation();
    },
    onClick: (x) => {
      var P, X;
      (X = (P = Ae.props).onClick) == null || X.call(P, x), Dt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (x) => {
      var P, X;
      if (Nt.current) {
        Nt.current = !1;
        return;
      }
      (X = (P = Ae.props).onFocus) == null || X.call(P, x);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (x) => {
      var X, De, Ve, Je;
      if ((De = (X = Ae.props).onBlur) == null || De.call(X, x), !ne || !ae.current) return;
      const P = x.relatedTarget;
      P && ((Ve = ue.current) != null && Ve.contains(P) || (Je = _.current) != null && Je.contains(P)) || setTimeout(() => {
        var Ze;
        const ye = _.current;
        if (!ye || !ae.current) return;
        const Fe = ye.ownerDocument.activeElement;
        Fe && (ye.contains(Fe) || (Ze = ue.current) != null && Ze.contains(Fe)) || (n == null || n(!1), t == null || t());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (x) => {
      var P, X;
      if ((X = (P = Ae.props).onKeyDown) == null || X.call(P, x), !(!ne || !ae.current)) {
        if (x.key === "ArrowDown" || x.key === "ArrowUp") {
          x.preventDefault();
          const De = R.items;
          if (De.length === 0) return;
          const Ve = x.key === "ArrowDown" ? 1 : -1, Je = (R.highlightedIndex + Ve + De.length) % De.length;
          R.setHighlighted(Je, "keyboard");
        } else if (x.key === "Enter") {
          if (x.preventDefault(), Kt(x)) return;
          const De = R.highlightedIndex, Ve = R.items[De >= 0 ? De : 0];
          Ve == null || Ve.activate();
        }
      }
    }
  }) : r, At = /* @__PURE__ */ F("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ F("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      Ie.trim(),
      "”"
    ] }),
    /* @__PURE__ */ a("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), Et = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[calc(100dvh-16px)] min-w-0 ${Le ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return ce(() => {
    if (!e || !gt) return;
    const x = ue.current;
    if (!x) return;
    const P = x.querySelector("[data-menu-items]") ?? x;
    return Hr(P);
  }, [e, gt, Le]), /* @__PURE__ */ F(Be.Root, { open: e || pe, onOpenChange: Mt, modal: !1, children: [
    /* @__PURE__ */ a(Be.Trigger, { asChild: !0, children: Ue }),
    /* @__PURE__ */ a(Be.Portal, { container: Q ?? void 0, children: /* @__PURE__ */ a(_r.Provider, { value: oe, children: /* @__PURE__ */ a(qr.Provider, { value: H.attrs, children: /* @__PURE__ */ a(jr.Provider, { value: { chain: A, setChain: J, morph: h, keyboardOpened: G, setKeyboardOpened: N }, children: /* @__PURE__ */ a(gr.Provider, { value: R, children: /* @__PURE__ */ a(Yi.Provider, { value: { query: W, setQuery: Se }, children: /* @__PURE__ */ a(Hi.Provider, { value: le ? ze : null, children: /* @__PURE__ */ a(Ui.Provider, { value: Ce, children: /* @__PURE__ */ F(
      Be.Content,
      {
        id: `${Ce}-content`,
        ref: lt,
        onPointerMoveCapture: Fr,
        tabIndex: ne ? void 0 : -1,
        ...H.attrs,
        "data-ui-fixed": !0,
        className: `${Et} ${s || ""} ${b || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: Oe.left,
          top: Oe.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: s ? void 0 : Rt || void 0,
          maxHeight: Oe.maxH,
          visibility: Oe.ready ? "visible" : "hidden"
        },
        onPointerLeave: R.pointerLeave,
        onPointerDownOutside: (x) => {
          const P = x.target;
          P != null && P.closest('[role="menu"], [data-radix-menu-content]') && x.preventDefault(), P && _.current && _.current.contains(P) && x.preventDefault();
        },
        onInteractOutside: (x) => {
          x.type === "dismissableLayer.focusOutside" && A.length > 0 && x.preventDefault();
        },
        onFocusCapture: ne ? (x) => {
          x.target === x.currentTarget && (x.stopPropagation(), nn());
        } : void 0,
        onFocusOutside: ne ? (x) => {
          var X;
          const P = x.target;
          P && (P === _.current || (X = _.current) != null && X.contains(P)) && x.preventDefault();
        } : void 0,
        onCloseAutoFocus: ne ? (x) => {
          x.preventDefault(), nn();
        } : void 0,
        children: [
          S && /* @__PURE__ */ a("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: et }, children: /* @__PURE__ */ F("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: Ke, children: [
            m !== null && /* @__PURE__ */ a("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ a(nr, {}) : m }),
            /* @__PURE__ */ a(
              "input",
              {
                ref: se,
                value: W,
                onChange: (x) => Se(x.target.value),
                placeholder: v ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text ui-touch-editable"
              }
            ),
            W ? /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (x) => x.stopPropagation(),
                onClick: () => {
                  var x;
                  Se(""), (x = se.current) == null || x.focus();
                },
                children: /* @__PURE__ */ a(Kn, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ a("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          Le ? /* @__PURE__ */ F("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            /* @__PURE__ */ a(tr, { edge: "top", show: tn.top }),
            d,
            Z && At,
            /* @__PURE__ */ a(tr, { edge: "bottom", show: tn.bottom })
          ] }) : /* @__PURE__ */ F(st, { children: [
            /* @__PURE__ */ a(tr, { edge: "top", show: tn.top }),
            d,
            Z && At,
            /* @__PURE__ */ a(tr, { edge: "bottom", show: tn.bottom })
          ] }),
          le && (I == null ? void 0 : I.footer) !== !1 && /* @__PURE__ */ a(
            _i,
            {
              count: ze.count,
              max: I == null ? void 0 : I.max,
              hiddenCount: (I == null ? void 0 : I.hiddenNote) === !1 ? 0 : ze.hiddenCount,
              clear: (I == null ? void 0 : I.clear) !== !1,
              theme: oe,
              onClear: ze.clear,
              hero: {
                label: He,
                onClick: () => {
                  ze.commit(), Mt(!1);
                },
                disabled: ze.count === 0
              }
            }
          )
        ]
      }
    ) }) }) }) }) }) }) }) })
  ] });
}
function Ds({
  item: e,
  isActive: t,
  itemSize: n,
  itemRender: r,
  closeOnSelect: o,
  onSelect: s,
  d: c
}) {
  const d = hr(() => s(e.id));
  return /* @__PURE__ */ a(
    Be.Item,
    {
      style: n,
      className: `flex-1 min-w-0 rounded outline-none cursor-pointer flex items-center ${c.rowText} ${t ? "" : c.rowTextHover}`,
      onSelect: (h) => {
        if (d.takeGhost()) {
          h.preventDefault();
          return;
        }
        if (d.suppressSelect()) {
          o || h.preventDefault();
          return;
        }
        o || h.preventDefault(), s(e.id);
      },
      onClick: d.onClick,
      onPointerDown: d.onPointerDown,
      onPointerUp: d.onPointerUp,
      onPointerCancel: d.onPointerCancel,
      onTouchStart: () => {
      },
      children: /* @__PURE__ */ a("span", { className: `truncate ${t ? c.rowActiveText : ""}`, children: r ? r(e) : e.name })
    }
  );
}
function mc({
  open: e,
  onClose: t,
  items: n,
  activeId: r,
  onSelect: o,
  onRename: s,
  onDuplicate: c,
  onDelete: d,
  onCreate: h,
  onImport: b,
  onExport: l,
  onReset: p,
  onTrash: u,
  closeOnSelect: v,
  readOnly: m = !1,
  theme: k,
  align: L,
  label: T,
  header: I,
  itemLabel: ie,
  trigger: H,
  minItems: oe = 1,
  itemRender: A,
  morph: J = !0,
  contentClassName: G
}) {
  const N = Kr(), Q = Br(), [K, _] = ee(null), [ue, ae] = ee(""), [pe, ke] = ee(null), he = y(ue);
  he.current = ue;
  const fe = y(null), ne = y(null), [W, Se] = ee(null), w = j((S) => {
    ne.current = S, Se(S);
  }, []), Ie = Mi({
    open: e,
    scroller: () => ne.current,
    row: () => {
      var S;
      return ((S = ne.current) == null ? void 0 : S.querySelector('[data-active="1"]')) ?? null;
    }
  });
  ce(() => {
    if (!e) return;
    const S = (R) => {
      var Y, He;
      const Z = R.target;
      if (Z && Z.closest("input, textarea, [contenteditable]")) {
        if (K && Z === fe.current)
          if (R.key === "Enter") {
            if (R.preventDefault(), R.stopImmediatePropagation(), Kt(R)) return;
            se();
          } else R.key === "Escape" && (R.preventDefault(), R.stopImmediatePropagation(), ve());
        return;
      }
      const le = (Y = ne.current) == null ? void 0 : Y.closest(".ui-menu");
      if (!le || !le.contains(R.target)) return;
      const Le = le.ownerDocument, ge = [...le.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], ut = [...le.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], ze = [...ge, ...ut];
      if (R.key === "ArrowDown" || R.key === "ArrowUp") {
        R.preventDefault(), R.stopImmediatePropagation();
        const $ = Le.activeElement;
        let M = $ ? ze.indexOf($) : -1;
        if (M < 0 && $) {
          const me = $.closest("[data-im-row]"), ct = me == null ? void 0 : me.querySelector('[role="menuitem"]:first-child');
          ct && (M = ge.indexOf(ct));
        }
        const V = R.key === "ArrowDown" ? 1 : -1, q = M < 0 ? V === 1 ? 0 : ze.length - 1 : (M + V + ze.length) % ze.length, O = ze[q];
        O == null || O.focus({ preventScroll: !0 }), ln((O == null ? void 0 : O.closest("[data-im-row]")) ?? O, "nearest", ne.current);
        return;
      }
      if (R.key === "ArrowLeft" || R.key === "ArrowRight") {
        const $ = Le.activeElement, M = $ == null ? void 0 : $.closest("[data-im-row]");
        if (!M) return;
        R.preventDefault(), R.stopImmediatePropagation();
        const V = [...M.querySelectorAll('[role="menuitem"]')].slice(1);
        if (V.length === 0) return;
        const q = $ && M.contains($) ? V.indexOf($) : -1, O = R.key === "ArrowRight" ? 1 : -1, me = q < 0 ? 0 : (q + O + V.length) % V.length;
        (He = V[me]) == null || He.focus({ preventScroll: !0 });
        return;
      }
    }, U = (W == null ? void 0 : W.ownerDocument) ?? null;
    return U == null || U.addEventListener("keydown", S, { capture: !0 }), () => U == null ? void 0 : U.removeEventListener("keydown", S, { capture: !0 });
  }, [e, K, W]), ce(() => {
    if (!K) return;
    const S = n.find((le) => le.id === K);
    S && !ue && ae(S.name);
    const U = requestAnimationFrame(() => {
      const le = fe.current;
      le && (le.focus(), le.select());
    });
    let R = 0;
    const Z = window.setInterval(() => {
      const le = fe.current;
      if (R++, !le || R > 12) {
        clearInterval(Z);
        return;
      }
      le.ownerDocument.activeElement !== le && (le.focus(), le.select());
    }, 50);
    return () => {
      cancelAnimationFrame(U), clearInterval(Z);
    };
  }, [K]), ce(() => {
    if (K) {
      const S = n.find((U) => U.id === K);
      S && !ue && ae(S.name);
    }
  }, [K, n]);
  const Ce = (S, U) => {
    ke(null), _(S), ae(U);
  }, se = () => {
    if (!K) return;
    const S = he.current.trim(), U = n.some((Z) => Z.id === K);
    if (!S) {
      if (!U) {
        const Z = s(K, S);
        if (typeof Z == "string" && Z) {
          ke(Z);
          return;
        }
      }
      _(null), ae(""), ke(null);
      return;
    }
    const R = s(K, S);
    if (typeof R == "string" && R) {
      ke(R);
      return;
    }
    ke(null), _(null), ae("");
  }, ve = () => {
    _(null), ae(""), ke(null);
  }, Ke = ie || I.replace(/S$/, "").replace(/s$/, ""), Qe = !!K && !n.some((S) => S.id === K) && K ? [...n, { id: K, name: "" }] : n;
  return /* @__PURE__ */ F($s, { open: e, onOpenChange: (S) => {
    if (S)
      _(null), ae(""), ke(null);
    else {
      const U = !!K && n.some((R) => R.id === K);
      K && U && ue.trim() && s(K, ue.trim()), _(null), ae(""), ke(null);
    }
    (!S || !m) && t(S);
  }, width: "w-80", theme: k, align: L, trigger: H, morph: J, contentClassName: G, children: [
    /* @__PURE__ */ a("div", { className: `shrink-0 ${N.headerText}`, children: I }),
    /* @__PURE__ */ a("div", { ref: w, "data-im-list": !0, onPointerEnter: Ie.engage, onPointerDown: Ie.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: Qe.map((S) => {
      const U = S.id === r, R = K === S.id, Z = R && !n.some((ge) => ge.id === S.id), le = S.name.trim() || (Z ? `new ${Ke}` : "item"), Le = !!S.builtin;
      return /* @__PURE__ */ F(Jt.Fragment, { children: [
        /* @__PURE__ */ a("div", { "data-im-row": S.id, "data-active": U ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${U || R ? N.rowActiveBg : N.rowHoverBg} ${K && !R ? "opacity-40 pointer-events-none" : ""}`, children: R ? /* @__PURE__ */ F(st, { children: [
          /* @__PURE__ */ a("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ a(
            "input",
            {
              ref: fe,
              autoFocus: !0,
              value: ue,
              "aria-label": Z ? `Name new ${Ke}` : `Rename ${le}`,
              onChange: (ge) => {
                ae(ge.target.value), pe && ke(null);
              },
              onKeyDown: (ge) => {
                if (ge.key === "Enter") {
                  if (ge.preventDefault(), ge.stopPropagation(), Kt(ge)) return;
                  se();
                }
                ge.key === "Escape" && (ge.preventDefault(), ge.stopPropagation(), ve());
              },
              className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50 ui-touch-editable",
              style: it ? { ...Q, fontSize: "max(16px, 1rem)" } : Q
            }
          ) }),
          /* @__PURE__ */ a(
            Be.Item,
            {
              "aria-label": Z ? `Create ${Ke}` : `Confirm rename ${le}`,
              title: Z ? `Create ${Ke}` : `Confirm rename ${le}`,
              className: `shrink-0 ${N.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${N.editConfirm}`,
              onSelect: (ge) => {
                ge.preventDefault(), se();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ a(ar, { className: N.btnIcon, "aria-hidden": !0 })
            }
          ),
          /* @__PURE__ */ a(
            Be.Item,
            {
              "aria-label": Z ? `Cancel new ${Ke}` : `Cancel rename ${le}`,
              title: Z ? `Cancel new ${Ke}` : `Cancel rename ${le}`,
              className: `shrink-0 ${N.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${N.editCancel}`,
              onSelect: (ge) => {
                ge.preventDefault(), ve();
              },
              onTouchStart: () => {
              },
              children: /* @__PURE__ */ a(Kn, { className: N.btnIcon, "aria-hidden": !0 })
            }
          )
        ] }) : /* @__PURE__ */ F(st, { children: [
          /* @__PURE__ */ a(
            Ds,
            {
              item: S,
              isActive: U,
              itemSize: Q,
              itemRender: A,
              closeOnSelect: v,
              onSelect: o,
              d: N
            }
          ),
          !Le && /* @__PURE__ */ F(st, { children: [
            /* @__PURE__ */ a(
              Be.Item,
              {
                "aria-label": `Rename ${le}`,
                title: `Rename ${le}`,
                className: `shrink-0 ${N.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? N.btnActive : N.btnBase}`,
                onSelect: (ge) => {
                  ge.preventDefault(), Ce(S.id, S.name);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ a(co, { className: N.btnIcon, "aria-hidden": !0 })
              }
            ),
            c && /* @__PURE__ */ a(
              Be.Item,
              {
                "aria-label": `Duplicate ${le}`,
                title: `Duplicate ${le}`,
                className: `shrink-0 ${N.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${U ? N.btnActive : N.btnBase}`,
                onSelect: (ge) => {
                  ge.preventDefault();
                  const ut = c(S.id);
                  ut && Ce(ut, `${S.name} Copy`);
                },
                onTouchStart: () => {
                },
                disabled: m,
                children: /* @__PURE__ */ a(ao, { className: N.btnIcon, "aria-hidden": !0 })
              }
            ),
            /* @__PURE__ */ a(
              Be.Item,
              {
                "aria-label": `Delete ${le}`,
                title: `Delete ${le}`,
                className: `shrink-0 ${N.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${n.length <= oe ? N.btnDisabled : U ? N.btnDangerActive : N.btnDanger}`,
                onSelect: (ge) => {
                  ge.preventDefault(), d(S.id);
                },
                onTouchStart: () => {
                },
                disabled: m || n.length <= oe,
                children: /* @__PURE__ */ a(si, { className: N.btnIcon, "aria-hidden": !0 })
              }
            )
          ] })
        ] }) }),
        R && pe && /* @__PURE__ */ a(
          "p",
          {
            role: "alert",
            "data-im-error": !0,
            className: "px-3 pb-1 text-[10px] leading-tight text-[color:var(--ui-danger-text)]",
            children: pe
          }
        )
      ] }, S.id);
    }) }),
    /* @__PURE__ */ F("div", { className: `shrink-0 ${K ? "opacity-40 pointer-events-none" : ""}`, children: [
      p && /* @__PURE__ */ F(st, { children: [
        /* @__PURE__ */ a(Be.Separator, { className: N.separator }),
        /* @__PURE__ */ F(
          Be.Item,
          {
            className: `w-full text-left ${N.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${N.itemDefault} ui-row`,
            onSelect: (S) => {
              S.preventDefault(), p();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ a(uo, { className: `${N.btnIcon} ${N.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (h || b || l || u) && /* @__PURE__ */ a(Be.Separator, { className: N.separator }),
      h && /* @__PURE__ */ F(
        Be.Item,
        {
          className: `w-full text-left ${N.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${N.itemDefault} ui-row`,
          onSelect: (S) => {
            S.preventDefault();
            const U = h();
            U && Ce(U, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ a(ur, { className: `${N.btnIcon} ${N.icon}` }),
            "New ",
            Ke
          ]
        }
      ),
      b && /* @__PURE__ */ F(
        Be.Item,
        {
          className: `w-full text-left ${N.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${N.itemDefault} ui-row`,
          onSelect: (S) => {
            S.preventDefault(), b();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ F("svg", { className: `${N.btnIcon} ${N.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ a("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ a("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ a("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      l && /* @__PURE__ */ F(
        Be.Item,
        {
          className: `w-full text-left ${N.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${N.itemDefault} ui-row`,
          onSelect: (S) => {
            S.preventDefault(), l();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ F("svg", { className: `${N.btnIcon} ${N.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ a("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ a("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ a("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      u && /* @__PURE__ */ F(
        Be.Item,
        {
          className: `w-full text-left ${N.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${N.itemDefault} ui-row`,
          onSelect: (S) => {
            S.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ a(si, { className: `${N.btnIcon} ${N.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Ns({
  onClick: e,
  icon: t,
  disabled: n = !1,
  variant: r = "default",
  className: o = "",
  children: s,
  keepOpen: c = !1,
  selected: d = !1,
  rightAction: h,
  trailing: b,
  group: l,
  itemId: p
}) {
  var ne;
  Ki();
  const u = Kr(), v = Br(), m = ji(), k = y(!1), L = y(null), T = ts(), I = !!T && p !== void 0, ie = T && p !== void 0 ? T.isSelected(p) : d, H = n || (T && p !== void 0 ? !T.canToggle(p) : !1), oe = () => {
    H || (T && p !== void 0 ? T.toggle(p) : e());
  }, A = hr(oe, H), { myIndex: J, highlighted: G, pointerMove: N, api: Q } = Ss({
    label: () => Wi(s),
    activate: oe,
    disabled: H,
    group: l,
    itemId: p
  }), { query: K } = ws(), _ = K.trim() !== "" && J < 0, ue = xs(), ae = l == null ? void 0 : l.trim(), pe = !!ae && J >= 0 && (J === 0 || ((ne = Q == null ? void 0 : Q.items[J - 1]) == null ? void 0 : ne.group) !== ae), ke = ae && T ? ((Q == null ? void 0 : Q.items) ?? []).filter((W) => W.group === ae && W.itemId).map((W) => W.itemId).filter((W) => !T.isDisabled(W)) : [], he = T && ke.length > 0 ? T.groupState(ke) : "none", fe = r === "danger" ? u.itemDanger : u.itemDefault;
  return /* @__PURE__ */ F(st, { children: [
    pe && /* Sticky wrapper: visual only — header keeps its exact look/hover and
    the Radix Item stays its sibling (keyboard order untouched). */
    /* @__PURE__ */ a("div", { "data-sticky-header": !0, children: /* @__PURE__ */ a(
      "div",
      {
        "data-menu-group": ae,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${T && ke.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: T && ke.length > 0 ? /* @__PURE__ */ F("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${ae}`,
              onMouseDown: (W) => W.preventDefault(),
              onClick: () => T.toggleGroup(ke),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ a(
                sr,
                {
                  checked: he === "all",
                  indeterminate: he === "some",
                  indicator: T.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: ae })
        ] }) : ae
      }
    ) }),
    /* @__PURE__ */ F(
      Be.Item,
      {
        ref: L,
        id: ue && J >= 0 ? `${ue}-opt-${J}` : void 0,
        "data-ei": J >= 0 ? J : void 0,
        ...I ? { role: "menuitemcheckbox", "aria-checked": ie } : {},
        style: { ...v, display: _ ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${fe} ${I ? "" : d ? "ui-item-selected" : ""} ${G ? "ui-item-highlighted" : ""} ${H ? "opacity-30 pointer-events-none" : ""} ${o}`,
        onSelect: (W) => {
          if (k.current) {
            k.current = !1;
            return;
          }
          if (A.takeGhost()) {
            W.preventDefault();
            return;
          }
          if (A.suppressSelect()) {
            (c || I) && W.preventDefault();
            return;
          }
          if (I) {
            W.preventDefault(), T && p !== void 0 && T.toggle(p);
            return;
          }
          c && W.preventDefault(), e();
        },
        onClick: A.onClick,
        onPointerDown: A.onPointerDown,
        onPointerUp: A.onPointerUp,
        onPointerCancel: A.onPointerCancel,
        onPointerMove: N,
        onTouchStart: () => {
        },
        disabled: H,
        children: [
          I && /* @__PURE__ */ a(sr, { checked: ie, disabled: H, indicator: T.indicator }),
          t && /* @__PURE__ */ a("span", { className: `${u.icon} shrink-0`, children: t }),
          /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: s }),
          b && /* @__PURE__ */ a("span", { className: "shrink-0 ml-1 flex items-center", children: b }),
          h && /* @__PURE__ */ a(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${u.rightAction}`,
              title: h.title,
              onPointerDown: (W) => {
                W.stopPropagation(), W.preventDefault(), k.current = !0, h.onClick();
              },
              onPointerUp: (W) => W.stopPropagation(),
              onClick: (W) => {
                W.stopPropagation(), W.preventDefault();
              },
              children: h.icon
            }
          )
        ]
      }
    )
  ] });
}
function Es({ id: e, label: t, icon: n, width: r, side: o = "right", children: s, contentClassName: c, touchPresentation: d }) {
  const { chain: h, setChain: b, morph: l, keyboardOpened: p, setKeyboardOpened: u } = Zt(jr), v = h.includes(e), m = d ?? "replace", k = it && m === "accordion", L = it && m === "replace", T = h[h.length - 1] === e;
  Ki();
  const I = gs(), ie = Rr(), H = Mr();
  pr((ie == null ? void 0 : ie.ownerDocument) ?? H);
  const oe = y(null), A = y(null), J = y(null), G = y(null), N = y(0), Q = y(0), K = y(null), _ = y(null), [ue, ae] = ee(v), [pe, ke] = ee(!1), he = !v && ue;
  ce(() => {
    v && ae(!0);
  }, [v]), ce(() => () => {
    _.current != null && window.clearTimeout(_.current), _.current = null;
  }, []);
  const fe = () => b(($) => {
    const M = $.indexOf(e);
    return M >= 0 ? $.slice(0, M) : $;
  }), ne = ($, M) => {
    var lt;
    const V = (lt = oe.current) == null ? void 0 : lt.ownerDocument;
    if (!V) return;
    let q = 0;
    const O = () => {
      V.removeEventListener("click", me, !0), V.removeEventListener("pointerdown", ct, !0), q && window.clearTimeout(q);
    }, me = (Oe) => {
      if (Math.hypot(Oe.clientX - $, Oe.clientY - M) > 14) {
        O();
        return;
      }
      const at = Oe.target;
      if (at != null && at.closest('[role="menuitem"]')) {
        O();
        return;
      }
      Oe.preventDefault(), Oe.stopImmediatePropagation(), O();
    }, ct = () => O();
    V.addEventListener("click", me, !0), V.addEventListener("pointerdown", ct, !0), q = window.setTimeout(O, 600);
  }, W = () => {
    if (L && Sn(l)) {
      const $ = A.current, M = G.current;
      if ($ && M && $.isConnected && M.isConnected) {
        const V = $.getBoundingClientRect();
        delete M.dataset.submenuOpen, delete M.dataset.submenuInert, $.style.visibility = "hidden", ai(Q, M, V);
      }
    }
    fe();
  }, Se = Yr(), w = Wr(), Ie = y(w);
  Ie.current = w;
  const Ce = y(null);
  ce(() => {
    var M;
    const $ = {
      label: t,
      activate: () => {
        u(e), b((V) => V.includes(e) ? V : [...V, e]);
      },
      submenu: !0
    };
    return Ce.current = $, (M = Ie.current) == null ? void 0 : M.register($);
  }, []);
  const se = w && Ce.current ? w.items.indexOf(Ce.current) : -1, ve = se >= 0 && se === w.highlightedIndex, Ke = j(() => {
    const $ = oe.current;
    if (!$) return null;
    const M = $.getBoundingClientRect();
    return { left: M.left, top: M.top, width: M.width, height: M.height };
  }, []), et = fr({
    visible: v,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: l && !L,
    anchor: Ke,
    onClosed: () => ae(!1)
  }), Qe = y(() => {
  }), S = y(() => {
  }), U = y(() => {
  });
  Ur(v && T, Se, Qe, {
    onCloseSub: () => {
      W(), w && se >= 0 && w.setHighlighted(se, "keyboard");
    }
  });
  const R = y(p);
  R.current = p, ce(() => {
    v && (R.current === e ? (Se.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var $;
      return ($ = A.current) == null ? void 0 : $.focus();
    }), u(null)) : Se.setHighlighted(-1, "keyboard"));
  }, [v]), Vr(v, S), Xr(v, Se, Qe, A, !T, U), ce(() => {
    if (!k || !v) return;
    const $ = oe.current, M = ($ == null ? void 0 : $.closest("[data-submenu-panel]")) ?? ($ == null ? void 0 : $.closest('[role="menu"]'));
    if (M)
      return M.dataset.submenuOpen = "accordion", () => {
        delete M.dataset.submenuOpen;
      };
  }, [k, v]);
  const [Z, le] = ee(null);
  Ge(() => {
    const $ = A.current;
    if (!$) return;
    const M = () => {
      const O = J.current;
      if (!O) {
        $.style.removeProperty("--ui-submenu-sticky-top");
        return;
      }
      const me = getComputedStyle(O), ct = (parseFloat(me.top) || 0) + O.getBoundingClientRect().height + (parseFloat(me.marginBottom) || 0);
      $.style.setProperty("--ui-submenu-sticky-top", `${Math.max(0, ct)}px`);
    };
    M();
    const V = J.current;
    if (!V) return () => {
      $.style.removeProperty("--ui-submenu-sticky-top");
    };
    const q = new ResizeObserver(M);
    return q.observe(V), () => {
      q.disconnect(), $.style.removeProperty("--ui-submenu-sticky-top");
    };
  }, [v, Z, pe]), ce(() => {
    if (!v || !pe) return;
    const $ = A.current;
    if ($)
      return Hr($);
  }, [v, pe, Z]), Ge(() => {
    if (!v || !it || k) {
      le(null);
      return;
    }
    const $ = oe.current, M = $ == null ? void 0 : $.closest('[role="menu"]');
    if (!$ || !M) return;
    G.current = M;
    const V = $.getBoundingClientRect(), q = M.getBoundingClientRect(), O = parseInt(getComputedStyle(M).zIndex, 10) || 0;
    le({
      presentation: "replace",
      sideOffset: q.left - V.right,
      alignOffset: q.top - V.top,
      width: q.width,
      childZ: O + 2
    }), M.dataset.submenuOpen = "replace", A.current && Sn(l) && (A.current.style.visibility = "hidden");
    const me = window.setTimeout(() => {
      M.isConnected && (M.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout(me), delete M.dataset.submenuOpen, delete M.dataset.submenuInert, G.current === M && (G.current = null);
    };
  }, [v, m]), Ge(() => {
    if (!v || !L || !Z || !pe || !Sn(l)) return;
    const $ = A.current, M = G.current;
    if (!$ || !M) return;
    $.style.visibility = "hidden";
    let V = 0, q = 0;
    return V = requestAnimationFrame(() => {
      q = requestAnimationFrame(() => {
        if (!$.isConnected || !M.isConnected) return;
        const O = M.getBoundingClientRect();
        !O.width || !O.height || ($.style.visibility = "visible", ai(N, $, O));
      });
    }), () => {
      cancelAnimationFrame(V), cancelAnimationFrame(q);
    };
  }, [v, L, Z, pe]), Jt.useLayoutEffect(() => {
    var M;
    if (!v || Se.highlightedIndex < 0 || Se.pointerDriven) return;
    const $ = (M = A.current) == null ? void 0 : M.querySelector(`[data-ei="${Se.highlightedIndex}"]`);
    ln($, "nearest", A.current);
  }, [v, Se.highlightedIndex, Se.pointerDriven]);
  const Le = y(null), ge = j(($) => {
    var M;
    if ($) {
      $.addEventListener("keydown", Qe.current, { capture: !0 }), $.addEventListener("wheel", S.current, { passive: !1 });
      const V = $.ownerDocument;
      Le.current = V, V.addEventListener("keydown", U.current, { capture: !0 });
    } else
      (M = Le.current) == null || M.removeEventListener("keydown", U.current, { capture: !0 }), Le.current = null;
    A.current = $, ke(!!$), et($);
  }, [et]), ut = mt(), ze = { padding: `${de(8, 12, ut)}px ${de(12, 16, ut)}px`, fontSize: de(12, 14, ut) }, Y = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${ve ? " ui-item-highlighted" : ""}${he ? " ui-sub-closing" : ""}`, He = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(85vh,calc(100dvh-16px))] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${c || ""}`;
  return /* @__PURE__ */ F(Be.Sub, { open: v || ue, onOpenChange: ($) => b((M) => {
    if (!$) {
      const V = M.indexOf(e);
      return V >= 0 ? M.slice(0, V) : M;
    }
    return M.includes(e) ? M : [...M, e];
  }), children: [
    /* @__PURE__ */ F(
      Be.SubTrigger,
      {
        ref: oe,
        "data-ei": se >= 0 ? se : void 0,
        "data-submenu-header": it ? "true" : void 0,
        style: ze,
        className: Y,
        onTouchStart: () => {
        },
        onPointerMove: ($) => {
          const M = mr($.nativeEvent);
          w && se >= 0 && M && w.setHighlighted(se, "pointer"), M && $.defaultPrevented && $.pointerType !== "touch" && !v && !k && _.current == null && (_.current = window.setTimeout(() => {
            _.current = null, u(null), b((V) => V.includes(e) ? V : [...V, e]);
          }, 100));
        },
        onPointerLeave: () => {
          _.current != null && (window.clearTimeout(_.current), _.current = null);
        },
        onPointerDown: ($) => {
          $.pointerType === "pen" ? ($.preventDefault(), b((M) => v ? M.slice(0, M.indexOf(e)) : [...M, e])) : L && $.pointerType === "touch" && (K.current = { x: $.clientX, y: $.clientY });
        },
        onPointerUp: ($) => {
          if (!L || $.pointerType !== "touch") return;
          const M = K.current;
          K.current = null, !(!M || v) && (Math.hypot($.clientX - M.x, $.clientY - M.y) > 8 || (u(null), ne($.clientX, $.clientY), b((V) => V.includes(e) ? V : [...V, e])));
        },
        onPointerCancel: () => {
          K.current = null;
        },
        onClick: ($) => {
          if (Ci($.currentTarget, $)) {
            $.preventDefault();
            return;
          }
          !k || !v || ($.preventDefault(), $.stopPropagation(), W());
        },
        children: [
          o === "left" && /* @__PURE__ */ a(Dr, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ F("span", { className: "flex items-center gap-2", children: [
            n && /* @__PURE__ */ a("span", { className: "ui-icon shrink-0", children: n }),
            t
          ] }),
          o === "right" && /* @__PURE__ */ a(Dr, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    k && v && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ a("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: s }),
    !k && /* @__PURE__ */ a(Be.Portal, { container: ie ?? void 0, children: /* @__PURE__ */ a(
      Be.SubContent,
      {
        ref: ge,
        ...I,
        onPointerMoveCapture: Fr,
        "data-submenu-content": !0,
        "data-submenu-presentation": Z == null ? void 0 : Z.presentation,
        className: He,
        align: Z ? "start" : void 0,
        sideOffset: Z ? Z.sideOffset : 8,
        alignOffset: Z ? Z.alignOffset : -4,
        collisionPadding: 8,
        style: Z ? { width: Z.width, zIndex: Z.childZ } : void 0,
        onPointerLeave: Se.pointerLeave,
        onFocusOutside: ($) => {
          const M = $.target, V = A.current;
          if (!M || !V) return;
          const q = M.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!q) return;
          if (V.contains(M) || V.contains(q)) {
            $.preventDefault();
            return;
          }
          const O = q.getAttribute("aria-labelledby"), me = O ? M.ownerDocument.getElementById(O) : null;
          me && V.contains(me) && $.preventDefault();
        },
        children: /* @__PURE__ */ F(gr.Provider, { value: Se, children: [
          Z && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ a(
            "div",
            {
              ref: J,
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ a(
                Ns,
                {
                  keepOpen: !0,
                  onClick: W,
                  icon: /* @__PURE__ */ a(lo, { className: "h-3.5 w-3.5 shrink-0" }),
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
const wn = 8, gc = ({ open: e, x: t, y: n, onClose: r, children: o, containerRef: s, label: c = "Context menu", theme: d, morph: h = !0 }) => {
  const b = En(), l = d ? { theme: d, attrs: { "data-theme": d } } : b ? Ri(void 0, b) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: p } = l, u = mt(), v = de(12, 14, u), m = y(null), k = xi(), [L, T] = ee(!1), [I, ie] = ee([]), [H, oe] = ee(null), A = Yr();
  pr((k == null ? void 0 : k.document) ?? null, e ? { x: t, y: n } : null), ce(() => {
    if (e)
      return A.setHighlighted(-1, "keyboard"), $i(r);
  }, [e, r]);
  const J = y({ left: t, top: n });
  e && (J.current = { left: t, top: n });
  const G = j(() => ({ left: J.current.left, top: J.current.top, width: 0, height: 0 }), []), N = fr({
    visible: !0,
    morph: h,
    anchor: G,
    cloneOnUnmount: !0
  }), Q = y(() => {
  }), K = y(() => {
  }), _ = y(() => {
  });
  Ur(e, A, Q), Ge(() => {
    if (!e || A.highlightedIndex < 0 || A.pointerDriven) return;
    const he = m.current;
    ln(
      he == null ? void 0 : he.querySelector(`[data-ei="${A.highlightedIndex}"]`),
      "nearest",
      he
    );
  }, [e, A.highlightedIndex, A.pointerDriven]), Vr(e, K), Xr(e, A, Q, m, I.length > 0, _);
  const ue = y(null), ae = j((he) => {
    var fe;
    if (he) {
      he.addEventListener("keydown", Q.current, { capture: !0 }), he.addEventListener("wheel", K.current, { passive: !1 });
      const ne = he.ownerDocument;
      ue.current = ne, ne.addEventListener("keydown", _.current, { capture: !0 });
    } else
      (fe = ue.current) == null || fe.removeEventListener("keydown", _.current, { capture: !0 }), ue.current = null;
    m.current = he, T(!!he), N(he);
  }, [N]), [pe, ke] = ee(null);
  return Ge(() => {
    var S;
    if (!e || !L || !m.current) return;
    const he = m.current, fe = he.offsetWidth, ne = he.offsetHeight, W = k ?? null, w = (W ? $n(W) : { usable: { x: 0, y: 0, width: 0, height: 0 } }).usable, Ie = (S = s == null ? void 0 : s.current) == null ? void 0 : S.getBoundingClientRect(), Ce = Ie ? Math.min(Ie.right, w.x + w.width) : w.x + w.width, se = Ie ? Math.min(Ie.bottom, w.y + w.height) : w.y + w.height, ve = Ie ? Math.max(Ie.left, w.x) : w.x, Ke = Ie ? Math.max(Ie.top, w.y) : w.y;
    let et = Math.max(Ke + wn, J.current.top), Qe = Math.max(ve + wn, J.current.left);
    Qe + fe > Ce && (Qe = Math.max(ve + wn, Ce - fe - wn)), et + ne > se && (et = Math.max(Ke + wn, se - ne - wn)), ke({ left: Qe, top: et });
  }, [e, L, t, n, s]), e ? /* @__PURE__ */ F(Be.Root, { open: e, onOpenChange: (he) => {
    he || r();
  }, modal: !1, children: [
    /* @__PURE__ */ a(Be.Trigger, { asChild: !0, children: /* @__PURE__ */ a("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ a(Be.Portal, { children: /* @__PURE__ */ a(_r.Provider, { value: p, children: /* @__PURE__ */ a(qr.Provider, { value: l.attrs, children: /* @__PURE__ */ a(jr.Provider, { value: { chain: I, setChain: ie, morph: h, keyboardOpened: H, setKeyboardOpened: oe }, children: /* @__PURE__ */ a(gr.Provider, { value: A, children: /* @__PURE__ */ a(
      Be.Content,
      {
        ref: ae,
        onPointerMoveCapture: Fr,
        ...l.attrs,
        "aria-label": c,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: v,
          left: (pe == null ? void 0 : pe.left) ?? J.current.left,
          top: (pe == null ? void 0 : pe.top) ?? J.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: A.pointerLeave,
        children: o
      }
    ) }) }) }) }) })
  ] }) : null;
}, vc = ({ onClick: e, variant: t = "default", icon: n, disabled: r = !1, selected: o = !1, trailing: s, children: c }) => {
  const d = mt(), h = { padding: `${de(8, 12, d)}px ${de(12, 16, d)}px`, fontSize: de(12, 14, d) }, b = Wr(), l = y(b);
  l.current = b;
  const p = y(null), u = Ti();
  ce(() => {
    var L;
    const k = { label: Wi(c), activate: () => {
      r || e();
    } };
    return p.current = k, (L = l.current) == null ? void 0 : L.register(k);
  }, []);
  const v = b && p.current ? b.items.indexOf(p.current) : -1, m = !r && v >= 0 && v === b.highlightedIndex;
  return /* @__PURE__ */ F(
    Be.Item,
    {
      "data-ei": v >= 0 ? v : void 0,
      onClick: (k) => {
        if (!r) {
          if (u.takeGhost()) {
            k.preventDefault();
            return;
          }
          e();
        }
      },
      onPointerMove: (k) => {
        !r && b && v >= 0 && mr(k.nativeEvent) && b.setHighlighted(v, "pointer");
      },
      onTouchStart: () => {
      },
      disabled: r,
      style: h,
      className: `w-full text-left flex items-center gap-2 rounded cursor-pointer ${r ? "opacity-40 cursor-default" : t === "danger" ? "ui-item ui-item-danger" : "ui-item"} ${o ? "ui-item-selected" : ""} ${m ? "ui-item-highlighted" : ""}`,
      children: [
        n,
        /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: c }),
        s && /* @__PURE__ */ a("span", { className: "shrink-0 ml-1 flex items-center", children: s })
      ]
    }
  );
}, bc = () => /* @__PURE__ */ a(Be.Separator, { className: "ui-sep my-1" }), yc = (e) => /* @__PURE__ */ a(Es, { ...e, width: e.width || "min-w-[180px]!", contentClassName: "z-[10000]" });
function cr(e = "md") {
  const t = it && bi() > 0;
  return e === "sm" ? `${t ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input ui-touch-editable` : `${t ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input ui-touch-editable`;
}
const Cs = "max(16px, 1rem)";
function wc(e = "md") {
  const t = e === "sm" ? On({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : On({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
  return it ? { ...t, fontSize: Cs } : t;
}
const Ts = "a[href], area[href], button, input, select, textarea, [tabindex]";
function hi(e) {
  const t = e.ownerDocument.defaultView;
  if (!t || !(e instanceof t.HTMLElement) || e.matches(":disabled") || e.getAttribute("aria-disabled") === "true" || e.closest("[inert]") || e.hidden) return !1;
  const n = e.getAttribute("tabindex");
  if (n !== null && Number(n) < 0) return !1;
  const r = t.getComputedStyle(e);
  return r.display === "none" || r.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function Xi(e) {
  if (!e) return !0;
  const t = e.ownerDocument, n = t.activeElement;
  return !n || n === t.body || n === t.documentElement ? !0 : e.contains(n);
}
function Vi(e, t) {
  if (t && hi(t)) {
    t.focus();
    return;
  }
  const n = e == null ? void 0 : e.firstElementChild;
  if (n) {
    for (const r of n.querySelectorAll(Ts))
      if (hi(r)) {
        r.focus();
        return;
      }
  }
}
function Gr({
  expanded: e,
  collapsedWidth: t,
  expandedWidth: n,
  trigger: r,
  field: o,
  rootRef: s,
  shrink: c = !1,
  stretch: d = !1,
  className: h = "",
  style: b,
  ...l
}) {
  const p = y(null), u = y(null), [v, m] = ee(null), k = (A) => {
    p.current = A, typeof s == "function" ? s(A) : s && (s.current = A);
  };
  Ge(() => {
    if (e) return;
    const A = p.current;
    if (!A || (u.current = A.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const J = new ResizeObserver(() => {
      u.current = A.getBoundingClientRect().width;
    });
    return J.observe(A), () => J.disconnect();
  }, [e]), Ge(() => {
    if (!e || t !== "auto") {
      m(null);
      return;
    }
    m(u.current);
    const A = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(A);
  }, [e, t]);
  const [L, T] = ee(!1), [I, ie] = ee(null), H = y(!1);
  Ge(() => {
    if (e) {
      H.current = !0, T(!1), ie(null);
      return;
    }
    if (!H.current || t !== "auto") return;
    H.current = !1, T(!0);
    let A = 0, J = 0;
    return (() => {
      var K;
      const N = (K = p.current) == null ? void 0 : K.firstElementChild, Q = (N == null ? void 0 : N.getBoundingClientRect().width) ?? 0;
      Q > 0 ? (A = requestAnimationFrame(() => ie(Q)), J = window.setTimeout(() => {
        T(!1), ie(null);
      }, jt + 30)) : T(!1);
    })(), () => {
      cancelAnimationFrame(A), window.clearTimeout(J);
    };
  }, [e, t]);
  const oe = e ? v ?? n : L ? I ?? n : t === "auto" ? "auto" : t;
  return /* @__PURE__ */ F(
    "div",
    {
      ...l,
      ref: k,
      className: `relative ${d ? "flex" : "inline-flex"} ${c ? "shrink-0" : ""} ${h}`,
      style: {
        ...b,
        width: d ? "100%" : oe,
        transition: "width 220ms cubic-bezier(0.32, 0.72, 0, 1)"
      },
      children: [
        /* @__PURE__ */ a(
          "div",
          {
            className: `${d ? "w-full" : t === "auto" ? "w-auto" : "w-full"} origin-left ${e ? "opacity-0 pointer-events-none" : "opacity-100"} motion-reduce:transition-none`,
            style: {
              transform: e ? "scaleX(0.98)" : "scaleX(1)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": e,
            inert: e,
            children: r
          }
        ),
        /* @__PURE__ */ a(
          "div",
          {
            className: `absolute inset-0 origin-left ${e ? "opacity-100" : "opacity-0 pointer-events-none"} motion-reduce:transition-none`,
            style: {
              transform: e ? "scaleX(1)" : "scaleX(0.96)",
              transition: "opacity 150ms ease, transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
            },
            "aria-hidden": !e,
            inert: !e,
            children: o
          }
        )
      ]
    }
  );
}
function Is(e) {
  return !(e.disabled || e.tone === "create" || e.checkable === !1);
}
function Ls(e, t) {
  if (t)
    try {
      const n = t(e);
      return !n || typeof n.label != "string" || !n.label.trim() || typeof n.open != "function" ? void 0 : n;
    } catch {
      return;
    }
}
function Ps(e, t, n = !1) {
  const r = t.trim();
  return r ? e ? e.endsWith(", ") ? `${e}${r}` : e.endsWith(",") ? `${e} ${r}` : `${e}${n ? ", " : ""}${r}` : r : e;
}
function Rs(e) {
  return e.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
}
function Ms(e, t, n) {
  if (n.length === 0) return { matched: !1 };
  const r = e.label.toLowerCase(), o = (e.detail || "").toLowerCase(), s = ((t == null ? void 0 : t.label) || "").toLowerCase(), c = e.fields || [], d = [
    r,
    o,
    s,
    e.keywords || "",
    ...c.map((h) => h.value.toLowerCase())
  ].join(`
`);
  if (!n.every((h) => d.includes(h))) return { matched: !1 };
  if (n.every((h) => r.includes(h) || s.includes(h))) return { matched: !0 };
  for (const h of n) {
    const b = c.find((l) => l.value.toLowerCase().includes(h));
    if (b) {
      const l = b.value.trim();
      return { matched: !0, detail: `${b.label}: ${l.length > 48 ? `${l.slice(0, 47)}…` : l}` };
    }
    if (o.includes(h)) return { matched: !0, detail: e.detail };
  }
  return { matched: !0 };
}
function Gi(e, t, n) {
  const r = Rs(n), o = r.length > 0, s = new Map(t.map((b) => [b.key, b])), c = [];
  for (const b of e) {
    const { matched: l, detail: p } = Ms(b, b.group ? s.get(b.group) : void 0, r);
    l && c.push({ item: b, detail: p });
  }
  const d = new Set(c.map((b) => b.item.group).filter(Boolean)), h = o ? t.filter((b) => d.has(b.key) || b.label.toLowerCase().includes(n.trim().toLowerCase())) : t;
  return { hits: c, visibleGroups: h, hasQuery: o };
}
function As(e) {
  var l;
  const { hits: t, visibleGroups: n, hasQuery: r } = Gi(e.items, e.groups, e.query), o = [];
  e.query.trim();
  const s = e.items.filter((p) => p.pinned), c = e.items.filter((p) => !p.pinned), d = t.filter((p) => p.item.pinned), h = t.filter((p) => !p.item.pinned);
  if (!r) {
    for (const p of s) o.push({ kind: "item", hit: { item: p } });
    if (e.browseAll) {
      for (const p of c) o.push({ kind: "item", hit: { item: p } });
      return o;
    }
    if (e.browseGroups !== !1)
      for (const p of n) {
        o.push({ kind: "group", group: p });
        const u = ((l = e.expandedGroups) == null ? void 0 : l.has(p.key)) ?? !1;
        if (e.includeGroupItems)
          for (const v of c)
            v.group === p.key && o.push({ kind: "item", hit: { item: v }, hidden: !u });
        else if (u)
          for (const v of c)
            v.group === p.key && o.push({ kind: "item", hit: { item: v } });
      }
    return o;
  }
  for (const p of d) o.push({ kind: "item", hit: p });
  const b = /* @__PURE__ */ new Set();
  for (const p of n) {
    o.push({ kind: "group", group: p }), b.add(p.key);
    for (const u of h)
      u.item.group === p.key && o.push({ kind: "item", hit: u });
  }
  for (const p of h)
    (!p.item.group || !b.has(p.item.group)) && o.push({ kind: "item", hit: p });
  return o.length === 0 && (o.push({ kind: "empty" }), (e.emptyActionLabels || []).forEach((p, u) => {
    o.push({ kind: "action", label: p, actionIndex: u });
  })), o;
}
const zs = Jt.forwardRef(function({ itemId: t, label: n, box: r, iconSize: o, tabIndex: s, style: c, buttonRef: d, onActivate: h, onEscape: b, onTab: l }, p) {
  const u = hr(() => {
  }, !1), v = j((m) => {
    d == null || d(m), typeof p == "function" ? p(m) : p && (p.current = m);
  }, [d, p]);
  return /* @__PURE__ */ a(
    "button",
    {
      ref: v,
      type: "button",
      tabIndex: s,
      "data-search-edit": t,
      "aria-label": n,
      title: n,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Alt+Enter",
      className: "ui-press pointer-events-auto flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
      style: { width: r, height: r, ...c },
      onMouseDown: (m) => {
        m.preventDefault(), m.stopPropagation();
      },
      onPointerDown: (m) => {
        m.stopPropagation(), u.onPointerDown(m);
      },
      onPointerUp: (m) => {
        m.stopPropagation(), u.onPointerUp(m);
      },
      onPointerCancel: (m) => {
        m.stopPropagation(), u.onPointerCancel();
      },
      onClick: (m) => {
        m.preventDefault(), m.stopPropagation(), u.onClick(m), !u.takeGhost() && h();
      },
      onKeyDown: (m) => {
        m.key === "Escape" ? (m.preventDefault(), m.stopPropagation(), b()) : m.key === "Tab" && (m.preventDefault(), m.stopPropagation(), l(m.shiftKey));
      },
      children: /* @__PURE__ */ a(fo, { size: o, "aria-hidden": "true" })
    }
  );
});
function Hs({
  items: e,
  groups: t = [],
  mode: n = "expandable",
  triggerLabel: r = "Search",
  triggerIcon: o,
  leadingIcon: s,
  triggerVariant: c = "primary",
  triggerClassName: d,
  placeholder: h = "Search…",
  query: b,
  onQueryChange: l,
  onSelect: p,
  onSelectGroup: u,
  onClose: v,
  closeOnSelect: m = !0,
  openOnFocus: k = !0,
  expandableGroups: L = !1,
  browseExpanded: T = !1,
  groupExpandMode: I = "multiple",
  browseAll: ie = !1,
  selectedId: H,
  autoFocus: oe = !0,
  collapsedWidth: A = 128,
  expandedWidth: J = 288,
  panelWidth: G,
  panelMinWidth: N,
  keepAllRows: Q = !1,
  maxMenuHeight: K = 420,
  theme: _ = "light",
  morph: ue = !0,
  emptyTitle: ae,
  emptyHint: pe,
  renderEmpty: ke,
  emptyActions: he,
  leadingActions: fe,
  hideLeadingOnEmpty: ne = !1,
  footerActions: W,
  fieldActions: Se,
  multiple: w,
  open: Ie,
  onOpenChange: Ce,
  hideTrigger: se = !1,
  anchorRef: ve,
  portalTarget: Ke,
  renderTrigger: et,
  renderItem: Qe,
  editRecord: S,
  onEditPendingChange: U,
  onEditExitTab: R,
  highlightOnOpen: Z = !0,
  ref: le
}) {
  const Le = b !== void 0, ge = vi(), [ut, ze] = ee(""), Y = Le ? b : ut, He = j((i) => {
    Le || ze(i), l == null || l(i);
  }, [Le, l]), $ = Ie !== void 0, [M, V] = ee(!1), q = $ ? Ie : M, O = j((i) => {
    $ || V(i), Ce == null || Ce(i);
  }, [$, Ce]), [me, ct] = ee(n === "inline"), lt = Ye(() => t.map((i) => i.key).join("\0"), [t]), Oe = Ye(() => new Set(lt ? lt.split("\0") : []), [lt]), [at, Rt] = ee(() => T ? Oe : /* @__PURE__ */ new Set()), [St, gt] = ee(!1), [xe, tn] = ee(0), Wt = y(0), Mt = y(!1), $t = y(null), vt = y(null), Me = j((i, f = "keyboard") => {
    const D = f === "pointer";
    Wt.current === i && Mt.current === D || (Wt.current = i, Mt.current = D, tn(i));
  }, []), Dt = j((i, f) => {
    mr(f.nativeEvent) && Me(i, "pointer");
  }, [Me]), Ae = y(null), Nt = y(null), nn = y(null), Ue = y(null), At = y(null), Et = y(0), x = Mr();
  pr(x);
  const P = Rr(), X = Kr(), De = Br(), Ve = vs(), Je = ji(), ye = Ir(), Fe = mt(), Ze = it ? Math.max(32, de(32, 44, Fe)) : 20, dt = it ? Math.max(16, de(16, 20, Fe)) : 14, xt = 8 + (((Se == null ? void 0 : Se.length) || 0) + (Y ? 1 : 0)) * (ye.box + 2), [je, Lt] = ee({ top: 0, left: 0, maxH: 288, ready: !1 }), [Wn, vr] = ee(0), br = se && G == null;
  Ni({
    anchorRef: ve ?? Ae,
    panelRef: Ue,
    open: q && (!br || Wn > 0),
    maxHeight: K,
    anchorRectRef: At,
    onPosition: (i) => Lt({ top: i.top, left: i.left, maxH: i.maxH, ready: i.ready })
  }), Ge(() => {
    const i = (ve == null ? void 0 : ve.current) ?? Ae.current;
    !q || !i || vr(i.getBoundingClientRect().width);
  }, [q, me, ve]);
  const [gn, Cn] = ee(!1);
  ce(() => {
    q && Cn(!0);
  }, [q]);
  const Yn = fr({
    visible: q,
    morph: ue,
    anchor: () => {
      var i;
      return ((i = (ve == null ? void 0 : ve.current) ?? Ae.current) == null ? void 0 : i.getBoundingClientRect()) ?? null;
    },
    ref: Ue,
    cloneOnUnmount: !0,
    onClosed: () => Cn(!1)
  });
  ce(() => {
    var f;
    if (!gn) return;
    const i = (f = Ue.current) == null ? void 0 : f.querySelector("[data-search-scroller]");
    if (i)
      return Hr(i);
  }, [gn]);
  const dn = (he || []).map(
    (i) => typeof i.label == "function" ? i.label(Y) : i.label
  ), Te = Ye(
    () => As({
      items: e,
      groups: t,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: Q ? "" : Y,
      browseGroups: k || T || L,
      browseAll: ie,
      expandedGroups: at,
      emptyActionLabels: dn
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, t, Y, Q, k, T, L, ie, at, dn.join("\0")]
  ), _t = Ye(
    () => (fe || []).map((i, f) => ({
      kind: "action",
      label: typeof i.label == "function" ? i.label(Y) : i.label,
      actionIndex: f,
      source: "leading"
    })),
    [fe, Y]
  ), rn = Ye(
    () => (W || []).map((i, f) => ({
      kind: "action",
      label: typeof i.label == "function" ? i.label(Y) : i.label,
      actionIndex: f,
      source: "footer"
    })),
    [W, Y]
  ), Yt = Te.some((i) => i.kind === "empty"), ft = _t.length > 0 && !(ne && Yt), tt = ft ? _t.length : 0, bt = Ye(
    () => [...ft ? _t : [], ...Te, ...rn],
    [ft, _t, Te, rn]
  ), yt = !!u || L && !Y.trim(), ht = Ye(
    () => bt.map((i, f) => ({ row: i, index: f })).filter((i) => !(i.row.kind === "empty" || i.row.kind === "item" && i.row.hidden || i.row.kind === "group" && !yt)),
    [bt, yt]
  ), fn = (L || T) && !Y.trim(), Tn = q && xe >= 0 && ht.some((i) => i.index === xe) ? `${ge}-opt-${xe}` : void 0, We = !!w, vn = Ye(
    () => e.filter((i) => i.checkable !== !1).map((i) => i.id),
    [e]
  ), In = Ye(() => Y.trim() ? Gi(e, t, Y).hits.filter((i) => i.item.checkable !== !1).map((i) => i.item.id) : vn, [e, t, Y, vn]), on = Ye(() => new Set(In), [In]), yr = Ye(() => {
    const i = new Set((w == null ? void 0 : w.disabledIds) ?? []);
    for (const f of e) f.disabled && i.add(f.id);
    return Array.from(i);
  }, [e, w == null ? void 0 : w.disabledIds]), we = zi({
    mode: (w == null ? void 0 : w.mode) ?? "draft",
    selectedIds: (w == null ? void 0 : w.selectedIds) ?? Oi,
    itemIds: vn,
    visibleIds: In,
    max: w == null ? void 0 : w.max,
    disabledIds: yr,
    indicator: w == null ? void 0 : w.indicator,
    onCommit: w == null ? void 0 : w.onCommit,
    onDraftChange: w == null ? void 0 : w.onDraftChange,
    onToggle: w == null ? void 0 : w.onToggle
  }), Ln = y(we.reset);
  Ln.current = we.reset;
  const Pn = typeof (w == null ? void 0 : w.commitLabel) == "function" ? w.commitLabel(we.count) : (w == null ? void 0 : w.commitLabel) ?? `Select ${we.count}`, [pt, Un] = ee(null), wt = y(null), Rn = y(!0), zt = y(U);
  zt.current = U, ce(() => (Rn.current = !0, () => {
    var i;
    Rn.current = !1, wt.current && (wt.current = null, (i = zt.current) == null || i.call(zt, !1));
  }), []);
  const Mn = y(/* @__PURE__ */ new Map()), Xn = y(null), [An, kt] = ee({}), [qt, Vn] = ee(null), bn = Ye(
    () => new Set((w == null ? void 0 : w.disabledIds) ?? []),
    [w == null ? void 0 : w.disabledIds]
  ), Ut = j((i) => !!i.disabled || We && bn.has(i.id), [We, bn]), Ct = j((i) => {
    if (!i || i.kind !== "item" || i.hidden) return null;
    const f = i.hit.item;
    if (!Is(f) || Ut(f)) return null;
    const D = Ls(f, S);
    return D ? { item: f, action: D } : null;
  }, [S, Ut]), sn = Ye(() => {
    if (!S || pt) return [];
    const i = [];
    return Te.forEach((f, D) => {
      const C = Ct(f);
      C && i.push({ item: C.item, rowIndex: tt + D, action: C.action });
    }), i;
  }, [S, pt, Te, tt, Ct]), zn = Ye(
    () => it ? sn : sn.filter((i) => i.rowIndex === xe),
    [sn, xe]
  ), cn = j(() => {
    const i = Ue.current;
    if (!i) return;
    const f = i.getBoundingClientRect(), D = i.querySelector("[data-search-scroller]"), C = (D == null ? void 0 : D.getBoundingClientRect()) ?? f;
    let z = C.top;
    for (const Re of i.querySelectorAll("[data-sticky-header]"))
      for (const qe of Array.from(Re.children)) {
        const rt = qe.getBoundingClientRect();
        rt.height > 0 && rt.top <= C.top + 1 && rt.bottom > z && rt.bottom < C.bottom && (z = Math.min(rt.bottom, C.bottom));
      }
    const te = {
      top: Math.round(Math.max(0, z - f.top)),
      right: Math.round(Math.max(0, f.right - C.right)),
      bottom: Math.round(Math.max(0, f.bottom - C.bottom)),
      left: Math.round(Math.max(0, C.left - f.left))
    };
    Vn((Re) => JSON.stringify(Re) === JSON.stringify(te) ? Re : te);
    const Pe = new Set(zn.map((Re) => Re.item.id)), Ee = {};
    for (const Re of sn) {
      if (!Pe.has(Re.item.id)) continue;
      const qe = i.querySelector(`[data-search-row="${Re.rowIndex}"]`);
      if (!qe) continue;
      const rt = qe.querySelector("[data-search-edit-slot]"), ot = qe.getBoundingClientRect(), Gt = rt ? rt.getBoundingClientRect() : null, Ht = Gt ?? {
        top: ot.top + (ot.height - Ze) / 2,
        bottom: ot.top + (ot.height + Ze) / 2,
        left: ot.right - Ze - 4,
        width: Ze,
        height: Ze
      };
      Ht.bottom <= z || Ht.top >= C.bottom || (Ee[Re.item.id] = {
        top: Math.round(Ht.top - f.top),
        left: Math.round(Ht.left - f.left),
        width: Math.round(Gt ? Ht.width : Ze),
        height: Math.round(Gt ? Ht.height : Ze)
      });
    }
    kt((Re) => JSON.stringify(Re) === JSON.stringify(Ee) ? Re : Ee);
  }, [sn, zn, Ze]);
  Ge(() => {
    !q || pt || !S || cn();
  }, [q, pt, S, cn, Te, at, xe, Y, je.ready, je.left, je.top, e, we.count]), ce(() => {
    var z, te;
    if (!q || pt || !S) return;
    const i = (z = Ue.current) == null ? void 0 : z.querySelector("[data-search-scroller]");
    if (!i) return;
    let f = 0;
    const D = () => {
      f || (f = requestAnimationFrame(() => {
        f = 0, cn();
      }));
    };
    i.addEventListener("scroll", D, { passive: !0 }), window.addEventListener("resize", D);
    let C = null;
    if (typeof ResizeObserver < "u") {
      C = new ResizeObserver(D), C.observe(i);
      for (const Pe of ((te = Ue.current) == null ? void 0 : te.querySelectorAll("[data-search-group-items]")) ?? [])
        C.observe(Pe);
    }
    return () => {
      i.removeEventListener("scroll", D), window.removeEventListener("resize", D), C == null || C.disconnect(), f && cancelAnimationFrame(f);
    };
  }, [q, pt, S, cn, at]);
  const hn = j(() => {
    const i = (ve == null ? void 0 : ve.current) ?? Ae.current;
    if (!i) return null;
    const f = [];
    Nt.current && f.push(Nt.current), f.push(...Array.from(i.querySelectorAll("[data-search-input], input, textarea, [data-search-trigger]")));
    for (const D of f) {
      if (!D.isConnected || D.getAttribute("tabindex") === "-1" || D.closest('[inert], [hidden], [aria-hidden="true"]')) continue;
      const C = D.ownerDocument.defaultView;
      if (C) {
        const z = C.getComputedStyle(D);
        if (z.display === "none" || z.visibility === "hidden") continue;
      }
      return D;
    }
    return null;
  }, [ve]), Xt = j(() => {
    var i;
    (i = hn()) == null || i.focus({ preventScroll: !0 });
  }, [hn]), g = j((i) => {
    var Pe;
    if (wt.current) return;
    const f = Te.find((Ee) => Ee.kind === "item" && !Ee.hidden && Ee.hit.item.id === i), D = Ct(f);
    if (!D) return;
    const { item: C, action: z } = D;
    wt.current = i, Un(i), (Pe = zt.current) == null || Pe.call(zt, !0);
    let te;
    try {
      te = Promise.resolve(z.open());
    } catch {
      te = Promise.resolve("unavailable");
    }
    te.catch(() => "unavailable").then(() => {
      var ot, Gt, Ht;
      if (!Rn.current) return;
      wt.current = null, Un(null), (ot = zt.current) == null || ot.call(zt, !1);
      const Ee = ((Gt = (ve == null ? void 0 : ve.current) ?? Ae.current) == null ? void 0 : Gt.ownerDocument) ?? document, Re = Ee.activeElement, qe = Re instanceof Element ? Re : null;
      (!qe || qe === Ee.body || qe === Ee.documentElement || !!((Ht = qe.closest) != null && Ht.call(qe, '[role="dialog"], [data-search-panel], [data-search-edit-layer]'))) && Xt();
    });
  }, [Te, Ct, Xt, ve]), E = j((i) => {
    const f = Mn.current.get(i);
    return !f || !f.isConnected ? !1 : (f.focus({ preventScroll: !0 }), !0);
  }, []), B = j(() => {
    Xt();
  }, [Xt]), be = j((i) => {
    if (R) {
      R(i);
      return;
    }
    const f = hn();
    if (f) {
      const D = qn(f), C = i ? D.prev[0] : D.next[0];
      C ? C.focus() : f.blur();
    }
  }, [R, hn]), re = j((i = !0) => {
    var f;
    wt.current || (O(!1), n === "expandable" && ((f = Nt.current) == null || f.blur(), ct(!1), i && requestAnimationFrame(() => {
      Xi(Ae.current) && Vi(Ae.current, nn.current);
    })), $ || He(""), Me(0), Rt(T ? Oe : /* @__PURE__ */ new Set()), v == null || v());
  }, [n, v, He, T, Oe, $, O]);
  ce(() => {
    if (Y.trim() || !T) {
      Rt((i) => i.size ? /* @__PURE__ */ new Set() : i);
      return;
    }
    Rt((i) => i.size === Oe.size && [...Oe].every((f) => i.has(f)) ? i : Oe);
  }, [Y, T, Oe]);
  const $e = y(!1), _e = y(!1);
  Ge(() => {
    if (!q) {
      $e.current = !1, _e.current = !1, gt(!1), T || Rt((z) => z.size ? /* @__PURE__ */ new Set() : z);
      return;
    }
    if ($e.current || !L || Y.trim()) return;
    const i = H ? [H] : [...(w == null ? void 0 : w.selectedIds) ?? []], f = new Set(i), D = f.size ? t.filter((z) => e.some((te) => te.group === z.key && f.has(te.id))).map((z) => z.key) : [];
    if (D.length === 0) {
      $e.current = !0;
      return;
    }
    const C = I === "single" ? D.slice(0, 1) : D;
    if (!C.every((z) => at.has(z))) {
      _e.current = !0, gt(!0), Rt(new Set(C));
      return;
    }
    if (Z && H) {
      const z = bt.findIndex((te) => te.kind === "item" && te.hit.item.id === H);
      z >= 0 && Me(z);
    }
    $e.current = !0;
  }, [q, L, Y, t, e, H, w == null ? void 0 : w.selectedIds, I, at, bt, Z, Me, T]);
  const Ne = j((i) => {
    Rt((f) => {
      const D = new Set(f);
      return D.has(i) ? D.delete(i) : (I === "single" && D.clear(), D.add(i)), D;
    });
  }, [I]), nt = j(() => {
    var f;
    if (q) {
      (f = Nt.current) == null || f.focus();
      return;
    }
    if (Ln.current(), n === "expandable" && !me) {
      const D = Ae.current;
      if (D) {
        const C = D.style.transition, z = D.style.width;
        D.style.transition = "none", D.style.width = `${J}px`;
        const te = D.getBoundingClientRect();
        At.current = { left: te.left, top: te.top, width: te.width, height: te.height }, D.style.width = z, D.offsetWidth, D.style.transition = C, window.clearTimeout(Et.current), Et.current = window.setTimeout(() => {
          At.current = null;
        }, jt + 80);
      }
    }
    ct(!0), O(!0);
    const i = H ? Te.findIndex((D) => D.kind === "item" && D.hit.item.id === H) : -1;
    Me(i >= 0 ? tt + i : Z ? tt : -1);
  }, [q, n, me, J, tt, Te, H, Z]);
  ce(() => () => {
    window.clearTimeout(Et.current), At.current = null;
  }, []), ce(() => {
    q || ($t.current = null), vt.current = null;
  }, [q, Y]), Ge(() => {
    var i;
    n !== "expandable" || !me || !q || !oe || (i = Nt.current) == null || i.focus({ preventScroll: !0 });
  }, [n, me, q, oe]);
  const Tt = y(re);
  Tt.current = re;
  const Pt = q && !se && (n === "inline" || me);
  ce(() => {
    var C;
    if (!Pt) return;
    const i = ((C = Ae.current) == null ? void 0 : C.ownerDocument) ?? document, f = i.defaultView;
    if (!f) return;
    const D = (z) => {
      if (z.key !== "Escape" || z.defaultPrevented || wt.current) return;
      const te = z.target, Pe = i.activeElement, Ee = (qe) => {
        var rt, ot;
        return !!qe && (qe instanceof Element || qe.nodeType === 1) && (((rt = qe.closest) == null ? void 0 : rt.call(qe, "[data-search-edit]")) || ((ot = Xn.current) == null ? void 0 : ot.contains(qe)));
      };
      if (Ee(Pe) || Ee(te)) return;
      const Re = (qe) => {
        var rt, ot;
        return !!qe && (((rt = Ae.current) == null ? void 0 : rt.contains(qe)) || ((ot = Ue.current) == null ? void 0 : ot.contains(qe)));
      };
      !Re(Pe) && !Re(te) || (z.preventDefault(), z.stopImmediatePropagation(), Tt.current());
    };
    return f.addEventListener("keydown", D, !0), () => f.removeEventListener("keydown", D, !0);
  }, [Pt]), ce(() => {
    var D;
    if (!q) return;
    const i = ((D = Ae.current) == null ? void 0 : D.ownerDocument) ?? x;
    if (!i) return;
    const f = (C) => {
      var te, Pe, Ee, Re;
      if (wt.current) return;
      const z = ((te = C.composedPath) == null ? void 0 : te.call(C)[0]) ?? C.target;
      !z || typeof z.nodeType != "number" || (Pe = Ae.current) != null && Pe.contains(z) || (Ee = Ue.current) != null && Ee.contains(z) || (Re = ve == null ? void 0 : ve.current) != null && Re.contains(z) || re(!1);
    };
    return i.addEventListener("pointerdown", f, !0), () => i.removeEventListener("pointerdown", f, !0);
  }, [q, re, x, ve]);
  const Bt = j((i) => {
    var f;
    if (!wt.current && !(i.kind === "item" && Ut(i.hit.item))) {
      if (i.kind === "item" ? $t.current = i.hit.item.id : (i.kind === "group" || i.kind === "action") && ($t.current = null), i.kind === "group") {
        if (We) {
          const D = (f = w == null ? void 0 : w.groupToken) == null ? void 0 : f.call(w, i.group.key);
          if (D) {
            we.canToggle(D) && we.toggle(D);
            return;
          }
          const C = e.filter((z) => z.group === i.group.key && z.checkable !== !1 && on.has(z.id) && !we.isDisabled(z.id)).map((z) => z.id);
          C.length && we.toggleGroup(C);
          return;
        }
        u ? (u(i.group), m && re()) : yt && Ne(i.group.key);
        return;
      }
      if (i.kind === "item") {
        if (We) {
          if (we.canToggle(i.hit.item.id)) {
            const D = ht.findIndex((z) => z.row === i), C = (z) => {
              const te = ht[z];
              return (te == null ? void 0 : te.row.kind) === "item" ? te.row.hit.item.id : null;
            };
            vt.current = D < 0 ? null : { up: C(D - 1), down: C(D + 1) }, we.toggle(i.hit.item.id), Me(-1, "keyboard");
          }
          return;
        }
        p(i.hit.item), m && re();
        return;
      }
      if (i.kind === "action") {
        const D = i.source === "leading" ? fe : i.source === "footer" ? W : he, C = D == null ? void 0 : D[i.actionIndex];
        C && C.onClick(Y), m && re();
      }
    }
  }, [re, m, he, W, yt, Ut, e, fe, w, We, ht, p, u, Y, we, Me, Ne, on]), Vt = (i) => {
    if (ht.length === 0) return;
    const f = vt.current, D = i === 1 ? f == null ? void 0 : f.down : f == null ? void 0 : f.up;
    if (D != null) {
      const Pe = ht.find(
        (Ee) => Ee.row.kind === "item" && Ee.row.hit.item.id === D
      );
      if (Pe) {
        vt.current = null, Me(Pe.index);
        return;
      }
    }
    let C = xe;
    if (C < 0 && $t.current) {
      const Pe = ht.find(
        (Ee) => Ee.row.kind === "item" && Ee.row.hit.item.id === $t.current
      );
      Pe && (C = Pe.index);
    }
    const z = ht.findIndex((Pe) => Pe.index === C), te = z < 0 ? 0 : (z + i + ht.length) % ht.length;
    Me(ht[te].index);
  };
  oo(le, () => ({
    moveHighlight: Vt,
    activateHighlighted: () => {
      if (Mt.current) return !1;
      const i = xe >= 0 ? bt[xe] : void 0;
      return i ? (Bt(i), Me(-1, "keyboard"), !0) : !1;
    },
    close: re,
    selectAll: () => {
      We && we.setAll(!0);
    },
    setSelection: (i) => {
      we.reset(i);
    },
    editHighlighted: () => {
      if (wt.current) return !1;
      const i = Ct(xe >= 0 ? bt[xe] : void 0);
      return i ? (g(i.item.id), !0) : !1;
    },
    focusEditHighlighted: () => {
      const i = Ct(xe >= 0 ? bt[xe] : void 0);
      return i ? E(i.item.id) : !1;
    },
    isEditing: () => !!wt.current
  }), [bt, xe, Bt, re, Ct, g, E]);
  const Gn = (i) => {
    if (!wt.current) {
      if (S && i.key === "F2" && q) {
        if (Kt(i)) return;
        i.preventDefault(), i.stopPropagation();
        const f = Ct(xe >= 0 ? bt[xe] : void 0);
        f && E(f.item.id);
        return;
      }
      if (S && i.key === "Enter" && i.altKey && q) {
        if (Kt(i)) return;
        i.preventDefault(), i.stopPropagation();
        const f = Ct(xe >= 0 ? bt[xe] : void 0);
        f && g(f.item.id);
        return;
      }
      if (We && (i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "a") {
        i.preventDefault(), i.stopPropagation(), we.setAll(!0);
        return;
      }
      if (i.key === "ArrowDown")
        i.preventDefault(), q ? Vt(1) : nt();
      else if (i.key === "ArrowUp")
        i.preventDefault(), Vt(-1);
      else if ((i.key === "ArrowRight" || i.key === "ArrowLeft") && L && q && !Y.trim()) {
        const f = bt[xe];
        if ((f == null ? void 0 : f.kind) === "group") {
          const D = at.has(f.group.key);
          (i.key === "ArrowRight" || D) && (i.preventDefault(), Ne(f.group.key));
        } else if ((f == null ? void 0 : f.kind) === "item" && i.key === "ArrowLeft" && f.hit.item.group) {
          i.preventDefault();
          const D = f.hit.item.group;
          at.has(D) && Ne(D);
          const C = bt.findIndex((z) => z.kind === "group" && z.group.key === D);
          C >= 0 && Me(C);
        }
      } else if (i.key === "Enter") {
        if (i.preventDefault(), Kt(i)) return;
        const f = bt[xe] ?? bt[0];
        f && Bt(f);
      } else i.key === "Escape" && (i.preventDefault(), re());
    }
  }, Qr = (i) => {
    wt.current || n === "expandable" && !me || (He(i), q || O(!0));
  };
  ce(() => {
    if (Q) {
      const f = Y.trim().toLowerCase();
      if (!f) {
        const C = H ? Te.findIndex((z) => z.kind === "item" && z.hit.item.id === H) : -1;
        Me(C >= 0 ? tt + C : -1);
        return;
      }
      const D = Te.findIndex((C) => C.kind === "item" && C.hit.item.label.toLowerCase().includes(f));
      Me(D >= 0 ? tt + D : -1);
      return;
    }
    if ($) {
      const f = Y.trim().toLowerCase();
      if (!!f && e.some((z) => (
        // Multi pickers ignore the synthetic create row so a typed prefix
        // lights the first real record; single free-text fields keep the
        // create row as the exact "commit what I typed" match.
        (z.tone !== "create" || !We) && (z.id.toLowerCase() === f || z.label.toLowerCase() === f)
      ))) {
        Me(-1);
        return;
      }
      const C = Te.findIndex((z) => z.kind === "item" && z.hit.item.tone !== "create");
      if (C >= 0) {
        Me(tt + C);
        return;
      }
    }
    const i = Te.findIndex((f) => f.kind === "item");
    Me(i >= 0 ? tt + i : tt);
  }, [Y]), ce(() => {
    if (!q || Y.trim()) return;
    const i = H ? Te.findIndex((f) => f.kind === "item" && f.hit.item.id === H) : -1;
    Me(i >= 0 ? tt + i : Z ? tt : -1);
  }, [q]), Ge(() => {
    q && Ln.current();
  }, [q]);
  const Jr = (i) => /* @__PURE__ */ F("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    Se == null ? void 0 : Se.map((f) => /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-label": f.label,
        title: f.label,
        tabIndex: me ? 0 : -1,
        onMouseDown: (D) => D.preventDefault(),
        onClick: () => {
          f.onClick(Y, { close: re }), f.keepOpen || re();
        },
        style: { width: ye.box, height: ye.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": f.key,
        children: /* @__PURE__ */ a(
          "span",
          {
            style: { width: ye.icon, height: ye.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: f.icon
          }
        )
      },
      f.key
    )),
    Y && /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: me ? 0 : -1,
        onMouseDown: (f) => f.preventDefault(),
        onClick: i,
        style: { width: ye.box, height: ye.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ a(Kn, { size: ye.icon })
      }
    )
  ] }), Zr = o === void 0 ? /* @__PURE__ */ a(nr, { className: "w-3.5 h-3.5" }) : o, ei = s === void 0 ? Zr : s, Qn = ei ? /* @__PURE__ */ a(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: ye.icon, height: ye.icon },
      children: ei
    }
  ) : null, Ji = /* @__PURE__ */ F("div", { className: "relative w-full", children: [
    Qn,
    /* @__PURE__ */ a(
      "input",
      {
        ref: Nt,
        value: Y,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": q && !pt,
        "aria-controls": `${ge}-listbox`,
        "aria-activedescendant": pt ? void 0 : Tn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": S ? "Alt+Enter F2" : void 0,
        onChange: (i) => Qr(i.target.value),
        onFocus: () => {
          k && nt();
        },
        onClick: () => {
          k && nt();
        },
        onKeyDown: Gn,
        placeholder: h,
        style: { paddingRight: xt },
        className: `${cr("sm")} w-full ${Qn ? "pl-8" : ""}`
      }
    ),
    Jr(() => {
      He(""), q || nt();
    })
  ] }), Zi = /* @__PURE__ */ F("div", { className: "absolute inset-0", children: [
    Qn,
    /* @__PURE__ */ a(
      "input",
      {
        ref: Nt,
        value: Y,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": q && !pt,
        "aria-controls": `${ge}-listbox`,
        "aria-activedescendant": pt ? void 0 : Tn,
        "aria-autocomplete": "list",
        "aria-keyshortcuts": S ? "Alt+Enter F2" : void 0,
        onChange: (i) => Qr(i.target.value),
        onFocus: () => {
          k && me && nt();
        },
        onClick: () => {
          k && me && nt();
        },
        onKeyDown: Gn,
        placeholder: h,
        tabIndex: me ? 0 : -1,
        style: { paddingRight: xt },
        className: `${cr("sm")} h-full w-full ${Qn ? "pl-8" : ""}`
      }
    ),
    Jr(() => {
      He(""), !q && me && nt();
    })
  ] });
  ce(() => {
    if (!q || Mt.current) return;
    const i = Ue.current;
    ln(
      i == null ? void 0 : i.querySelector(`[data-search-row="${xe}"]`),
      "nearest",
      (i == null ? void 0 : i.querySelector("[data-search-scroller]")) ?? null
    );
  }, [q, xe]);
  const wr = y(Te);
  wr.current = Te;
  const ti = y(H);
  ti.current = H;
  const ni = y(w == null ? void 0 : w.selectedIds);
  ni.current = w == null ? void 0 : w.selectedIds, Ge(() => {
    if (!q || !_e.current || !St) return;
    const i = Ue.current;
    if (!i) return;
    const f = H ? [H] : [...(w == null ? void 0 : w.selectedIds) ?? []];
    if (!f.length) {
      _e.current = !1;
      return;
    }
    const D = new Set(f), C = Te.findIndex((te) => te.kind === "item" && D.has(te.hit.item.id));
    if (C < 0) {
      _e.current = !1;
      return;
    }
    const z = i.querySelector(`[data-search-row="${tt + C}"]`);
    z && (ln(z, "center", i.querySelector("[data-search-scroller]") ?? null), _e.current = !1);
  }, [q, at, Te, H, w == null ? void 0 : w.selectedIds, St, tt]), Ge(() => {
    St && gt(!1);
  }, [St]);
  const ri = Mi({
    open: q,
    block: "center",
    ready: je.ready,
    scroller: () => {
      var i;
      return ((i = Ue.current) == null ? void 0 : i.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var D;
      let i = -1;
      const f = ti.current;
      if (f)
        i = wr.current.findIndex((C) => C.kind === "item" && C.hit.item.id === f);
      else {
        const C = ni.current;
        if (C && C.length) {
          const z = new Set(C);
          i = wr.current.findIndex((te) => te.kind === "item" && z.has(te.hit.item.id));
        }
      }
      return i < 0 ? null : ((D = Ue.current) == null ? void 0 : D.querySelector(`[data-search-row="${i}"]`)) ?? null;
    }
  }), xr = (i, f, D = !1) => {
    const C = xe === f, z = !We && H !== void 0 && i.hit.item.id === H, te = We ? we.isSelected(i.hit.item.id) : z, Pe = Ut(i.hit.item), Ee = We && !we.canToggle(i.hit.item.id), Re = i.hit.item.tone === "create" ? _ === "light" ? { background: C ? "#d1fae5" : "#ecfdf5", color: C ? "#065f46" : "#047857" } : { background: C ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: C ? "#d1fae5" : "#6ee7b7" } : void 0, rt = !!S && i.hit.item.tone !== "create" && i.hit.item.checkable !== !1 && !Pe ? /* @__PURE__ */ a(
      "span",
      {
        "data-search-edit-slot": !0,
        "aria-hidden": "true",
        className: "pointer-events-none inline-flex shrink-0",
        style: { width: Ze, height: Ze }
      }
    ) : void 0;
    return /* @__PURE__ */ F(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ge}-opt-${f}`,
        "aria-selected": te,
        "aria-disabled": Pe || Ee ? !0 : void 0,
        tabIndex: -1,
        "data-search-item": i.hit.item.id,
        "data-search-row": f,
        "data-search-create": i.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (ot) => ot.preventDefault(),
        onPointerMove: (ot) => Dt(f, ot),
        onClick: () => Bt(i),
        style: { ...De, ...D ? Ve : null, ...i.hit.item.rowStyle, ...Re },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${X.itemDefault} ${i.hit.item.rowClassName ?? ""} ${z ? "ui-item-selected" : ""} ${C ? "ui-item-highlighted" : ""} ${Pe ? "opacity-30 pointer-events-none" : Ee ? "opacity-50" : ""}`,
        children: [
          We && i.hit.item.checkable !== !1 && /* @__PURE__ */ a(sr, { checked: te, disabled: Pe || Ee, indicator: w == null ? void 0 : w.indicator }),
          Qe ? /* @__PURE__ */ F(st, { children: [
            /* @__PURE__ */ a("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: Qe(i.hit.item, { checked: te, disabled: Pe }) }),
            rt
          ] }) : /* @__PURE__ */ F(st, { children: [
            i.hit.item.icon && /* @__PURE__ */ a("span", { className: `${X.icon} shrink-0`, children: i.hit.item.icon }),
            /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: i.hit.item.label }),
            rt,
            (i.hit.detail || i.hit.item.detail) && /* @__PURE__ */ a("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: i.hit.detail || i.hit.item.detail }),
            z && /* @__PURE__ */ a(ar, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${i.hit.item.id}`
    );
  }, eo = (i, f) => {
    var oi;
    const D = at.has(i.group.key), C = L && !Y.trim(), z = yt, te = z && xe === f, Pe = We ? e.filter((Xe) => Xe.group === i.group.key && on.has(Xe.id) && Xe.checkable !== !1) : [], Ee = Pe.filter((Xe) => !we.isDisabled(Xe.id)).map((Xe) => Xe.id), Re = We ? (oi = w == null ? void 0 : w.groupToken) == null ? void 0 : oi.call(w, i.group.key) : void 0, qe = !!Re && we.isSelected(Re), rt = qe ? "all" : Ee.length > 0 ? we.groupState(Ee) : "none", ot = qe ? Pe.length : Pe.reduce((Xe, no) => Xe + (we.isSelected(no.id) ? 1 : 0), 0), Gt = We && /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${i.group.label}`,
        onMouseDown: (Xe) => Xe.preventDefault(),
        onClick: (Xe) => {
          Xe.stopPropagation(), Re ? we.toggle(Re) : Ee.length && we.toggleGroup(Ee);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Re || Ee.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ a(
          sr,
          {
            checked: rt === "all",
            indeterminate: rt === "some",
            disabled: !Re && Ee.length === 0,
            indicator: w == null ? void 0 : w.indicator
          }
        )
      }
    ), Ht = We ? /* @__PURE__ */ F("span", { className: `shrink-0 tabular-nums text-[10px] ${z ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      ot,
      "/",
      Pe.length
    ] }) : i.group.count !== void 0 && /* @__PURE__ */ a("span", { className: `shrink-0 tabular-nums ${z ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: i.group.count });
    return z ? /* @__PURE__ */ a("div", { "data-sticky-header": !0, children: /* @__PURE__ */ F(
      "div",
      {
        role: "option",
        id: `${ge}-opt-${f}`,
        "aria-selected": !1,
        "aria-expanded": C ? D : void 0,
        "data-search-group": i.group.key,
        "data-search-row": f,
        onMouseDown: (Xe) => Xe.preventDefault(),
        onPointerMove: (Xe) => Dt(f, Xe),
        onClick: () => {
          C && Ne(i.group.key);
        },
        style: De,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${X.itemDefault} ${te ? "ui-item-highlighted" : ""}`,
        children: [
          Gt,
          /* @__PURE__ */ F(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (Xe) => Xe.preventDefault(),
              onClick: (Xe) => {
                Xe.stopPropagation(), Bt(i);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                i.group.icon && /* @__PURE__ */ a("span", { className: `${X.icon} shrink-0`, children: i.group.icon }),
                /* @__PURE__ */ a("span", { className: "truncate", children: i.group.label })
              ]
            }
          ),
          /* @__PURE__ */ a("span", { className: "min-w-0 flex-1" }),
          Ht,
          C && /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${D ? "Collapse" : "Expand"} ${i.group.label}`,
              "aria-expanded": D,
              onMouseDown: (Xe) => Xe.preventDefault(),
              onClick: (Xe) => {
                Xe.stopPropagation(), Ne(i.group.key);
              },
              style: { width: ye.box, height: ye.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ a(
                Hn,
                {
                  size: ye.icon,
                  className: `transition-transform duration-200 ${D ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      }
    ) }, `group:${i.group.key}`) : /* @__PURE__ */ a("div", { "data-sticky-header": !0, children: /* @__PURE__ */ F(
      "div",
      {
        role: "presentation",
        "data-search-group": i.group.key,
        "data-search-row": f,
        style: Je,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          Gt,
          i.group.icon && /* @__PURE__ */ a("span", { className: `${X.icon} shrink-0`, children: i.group.icon }),
          /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: i.group.label }),
          Ht
        ]
      }
    ) }, `group:${i.group.key}`);
  }, kr = (i, f) => {
    var z;
    const D = xe === f, C = i.source === "leading" ? fe : i.source === "footer" ? W : he;
    return /* @__PURE__ */ F(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ge}-opt-${f}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": i.source || "empty",
        "data-search-row": f,
        onMouseDown: (te) => te.preventDefault(),
        onPointerMove: (te) => Dt(f, te),
        onClick: () => Bt(i),
        style: De,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${X.itemDefault} ${D ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ a("span", { className: `${X.icon} shrink-0`, children: ((z = C == null ? void 0 : C[i.actionIndex]) == null ? void 0 : z.icon) || /* @__PURE__ */ a(ur, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: i.label })
        ]
      },
      `${i.source || "empty"}:${i.actionIndex}`
    );
  }, to = () => /* @__PURE__ */ a("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: ke ? ke({ query: Y, close: re }) : /* @__PURE__ */ F(st, { children: [
    /* @__PURE__ */ a("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ a(nr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ a("div", { className: "text-xs font-medium text-zinc-500", children: ae || `No matches for “${Y.trim()}”` }),
    /* @__PURE__ */ a("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: pe || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), Jn = [];
  for (let i = 0; i < Te.length; i++) {
    const f = Te[i];
    if (f.kind === "group") {
      const D = [];
      let C = i + 1;
      for (; C < Te.length && Te[C].kind === "item" && Te[C].hit.item.group === f.group.key; )
        D.push({ row: Te[C], index: C }), C++;
      Jn.push({ group: f, index: i, items: D }), i = C - 1;
    } else f.kind === "item" ? Jn.push({ row: f, index: i }) : Jn.push({ row: f, index: i });
  }
  const ii = S && !pt && sn.length > 0, Sr = q || gn ? po(
    /* @__PURE__ */ F(
      "div",
      {
        ref: Yn,
        id: `${ge}-panel`,
        "data-search-panel": !0,
        "data-theme": _,
        "data-search-editing": pt ? "" : void 0,
        "aria-hidden": pt ? !0 : void 0,
        inert: pt ? !0 : void 0,
        onPointerEnter: ri.engage,
        onPointerDown: (i) => {
          i.stopPropagation(), ri.engage();
        },
        onMouseDown: (i) => i.stopPropagation(),
        onClick: (i) => i.stopPropagation(),
        onTransitionEnd: (i) => {
          i.target instanceof Element && i.target.matches("[data-search-group-items]") && cn();
        },
        onPointerLeave: () => {
          Mt.current && Me(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: je.left,
          top: je.top,
          width: G ?? (n === "expandable" ? J : Wn || void 0),
          minWidth: N,
          maxHeight: je.maxH,
          visibility: je.ready && !pt ? "visible" : "hidden"
        },
        children: [
          /* @__PURE__ */ F(
            "div",
            {
              id: `${ge}-listbox`,
              role: "listbox",
              "aria-label": h,
              "aria-multiselectable": We ? !0 : void 0,
              className: "flex min-h-0 flex-1 flex-col overflow-hidden",
              children: [
                ft && /* @__PURE__ */ F("div", { className: "shrink-0 pb-1", children: [
                  _t.map((i, f) => kr(i, f)),
                  Te.length > 0 && /* @__PURE__ */ a("div", { className: X.separator })
                ] }),
                /* @__PURE__ */ F("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
                  Te.length === 0 && /* @__PURE__ */ a("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: ke ? ke({ query: Y, close: re }) : /* @__PURE__ */ a(st, { children: "Type to search…" }) }),
                  Jn.map((i) => {
                    if (i.group) {
                      const C = at.has(i.group.group.key), z = i.items || [];
                      return /* @__PURE__ */ F(Jt.Fragment, { children: [
                        eo(i.group, tt + i.index),
                        fn && /* @__PURE__ */ a(
                          "div",
                          {
                            "data-search-group-items": i.group.group.key,
                            "aria-hidden": !C,
                            className: "motion-reduce:transition-none",
                            style: {
                              display: "grid",
                              gridTemplateRows: C ? "1fr" : "0fr",
                              opacity: C ? 1 : 0,
                              transition: St ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                            },
                            children: /* @__PURE__ */ a("div", { className: "overflow-hidden flex flex-col", children: z.map((te) => xr(te.row, tt + te.index, !0)) })
                          }
                        ),
                        !fn && z.map((te) => xr(te.row, tt + te.index, !0))
                      ] }, `group:${i.group.group.key}`);
                    }
                    const f = i.row, D = tt + i.index;
                    return f.kind === "empty" ? to() : f.kind === "action" ? kr(f, D) : f.kind === "item" ? xr(f, D) : null;
                  })
                ] }),
                rn.length > 0 && /* @__PURE__ */ F("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ a("div", { className: X.separator }),
                  rn.map((i, f) => kr(i, tt + Te.length + f))
                ] }),
                We && (w == null ? void 0 : w.footer) !== !1 && /* @__PURE__ */ a(
                  _i,
                  {
                    count: we.count,
                    max: w == null ? void 0 : w.max,
                    hiddenCount: (w == null ? void 0 : w.hiddenNote) === !1 ? 0 : we.hiddenCount,
                    clear: (w == null ? void 0 : w.clear) !== !1,
                    theme: _,
                    onClear: we.clear,
                    hero: (w == null ? void 0 : w.mode) === "live" ? void 0 : {
                      label: Pn,
                      onClick: () => {
                        we.commit(), re();
                      },
                      disabled: we.count === 0
                    }
                  }
                )
              ]
            }
          ),
          ii && /* @__PURE__ */ a(
            "div",
            {
              "data-search-edit-hint": !0,
              className: "shrink-0 border-t border-[color:var(--ui-border)] px-2 pt-1 pb-0.5 text-[10px] text-[color:var(--ui-text-muted)]",
              children: "Alt+Enter edit · F2 actions"
            }
          ),
          ii && /* @__PURE__ */ a(
            "div",
            {
              ref: Xn,
              "data-search-edit-layer": !0,
              className: "pointer-events-none absolute inset-0 z-10",
              style: qt ? { clipPath: `inset(${qt.top}px ${qt.right}px ${qt.bottom}px ${qt.left}px)` } : void 0,
              children: zn.map(({ item: i, action: f }) => {
                const D = An[i.id];
                return D ? /* @__PURE__ */ a(
                  zs,
                  {
                    itemId: i.id,
                    label: f.label,
                    box: Ze,
                    iconSize: dt,
                    tabIndex: it ? 0 : -1,
                    buttonRef: (C) => {
                      C ? Mn.current.set(i.id, C) : Mn.current.delete(i.id);
                    },
                    style: { position: "absolute", top: D.top, left: D.left, width: Math.max(D.width, Ze), height: Math.max(D.height, Ze) },
                    onActivate: () => g(i.id),
                    onEscape: B,
                    onTab: be
                  },
                  i.id
                ) : null;
              })
            }
          )
        ]
      }
    ),
    Ke ?? P ?? (x == null ? void 0 : x.body) ?? document.body
  ) : null;
  return se ? /* @__PURE__ */ F(st, { children: [
    /* @__PURE__ */ a("div", { ref: Ae, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    Sr
  ] }) : n === "inline" ? /* @__PURE__ */ F("div", { ref: Ae, "data-search-menu": !0, "data-mode": n, className: "relative inline-flex", style: { width: "100%" }, children: [
    Ji,
    Sr
  ] }) : /* @__PURE__ */ a(
    Gr,
    {
      expanded: me,
      collapsedWidth: A,
      expandedWidth: J,
      rootRef: Ae,
      "data-search-menu": !0,
      "data-mode": n,
      trigger: et ? et({ open: q, expanded: me, toggle: nt }) : /* @__PURE__ */ a(
        Bn,
        {
          ref: nn,
          type: "button",
          variant: c,
          size: "minimal",
          theme: _ === "dark" ? "dark" : "light",
          icon: Zr,
          onClick: nt,
          className: `w-full justify-start ${me ? "pointer-events-none" : ""} ${d ?? ""}`,
          tabIndex: me ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ a("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ F(st, { children: [
        Zi,
        Sr
      ] })
    }
  );
}
function un(e, t = "id") {
  return t === "label" ? e.label : e.id;
}
function Qi(e, t, n = "id") {
  const r = t.find((o) => un(o, n) === e);
  return (r == null ? void 0 : r.label) || e;
}
function Os(e) {
  return e.split(",").map((t) => t.trim()).filter(Boolean);
}
function Tr(e) {
  const t = e.split(",");
  return (t[t.length - 1] || "").trim();
}
function mn(e, t, n = "id") {
  const r = e.trim();
  if (!r) return "";
  const o = t.find((d) => un(d, n) === r);
  if (o) return un(o, n);
  const s = r.toLowerCase(), c = t.find((d) => d.label.toLowerCase() === s);
  return c ? un(c, n) : r;
}
function pi(e, t, n = "id") {
  const r = /* @__PURE__ */ new Set(), o = [];
  for (const s of Os(e)) {
    const c = mn(s, t, n);
    !c || r.has(c) || (r.add(c), o.push(c));
  }
  return o;
}
function Fs(e, t, n, r, o) {
  if (o) return pi(e, t, n);
  const s = new Set(t.map((d) => un(d, n))), c = pi(e, t, n).filter((d) => s.has(d));
  return c.length === 0 && e.trim() !== "" ? [...r] : c;
}
function _s(e, t, n = "id") {
  const r = e.split(",").map((d) => d.trim()).filter(Boolean), o = e.trimEnd().endsWith(",") ? r : r.slice(0, -1), s = /* @__PURE__ */ new Set(), c = [];
  for (const d of o) {
    const h = mn(d, t, n);
    !h || s.has(h) || (s.add(h), c.push(h));
  }
  return c;
}
function qs(e, t, n, r) {
  const o = t.split(",").map((u) => u.trim());
  if (o.filter(Boolean).length !== n.length)
    return { keys: [], query: Tr(e), usable: !1 };
  const c = e.split(",").map((u) => u.trim()), d = e.trimEnd().endsWith(",");
  let h = -1;
  for (let u = 0; u < c.length; u += 1)
    c[u] && (h = u);
  const b = [], l = /* @__PURE__ */ new Set();
  let p = "";
  for (let u = 0; u < c.length; u += 1) {
    const v = c[u];
    if (!v) continue;
    const m = u === h && !d, k = u < o.length && o[u] === v && u < n.length;
    if (m && !k) {
      p = v;
      continue;
    }
    const L = k ? n[u] : r(v);
    L && !l.has(L) && (l.add(L), b.push(L));
  }
  return { keys: b, query: p, usable: !0 };
}
function Bs(e, t, n = "id") {
  const r = e.trim();
  if (!r) return !0;
  const o = r.toLowerCase();
  return t.some((s) => un(s, n).toLowerCase() === o || s.label.toLowerCase() === o);
}
function Ks(e, t, n = "id") {
  const r = new Set(t.map((o) => un(o, n)));
  return e.filter((o) => !r.has(o));
}
function mi(e, t, n, r, o) {
  return o ? o([...e], [...t]) : r === "count" ? e.length ? `${e.length} selected` : "" : r === "chips" ? "" : e.map((s) => Qi(s, t, n)).join(", ");
}
const js = () => {
};
function xc({
  values: e,
  onChange: t,
  items: n,
  groups: r = [],
  resolveBy: o = "id",
  mode: s = "multiple",
  appearance: c = "inline",
  display: d = "names",
  formatDisplay: h,
  formatEditing: b,
  renderTrigger: l,
  renderItem: p,
  editRecord: u,
  badge: v,
  trailing: m,
  anchoredKeys: k,
  anchoredLabel: L = "Element link anchor",
  placeholder: T = "Select…",
  readOnly: I = !1,
  inputReadOnly: ie = !1,
  disabled: H = !1,
  autoFocus: oe = !1,
  defaultOpen: A = !1,
  selectAllOnOpen: J = !0,
  uppercase: G = !1,
  allowFreeText: N = !0,
  theme: Q,
  className: K = "",
  style: _,
  panelWidth: ue,
  panelMinWidth: ae,
  initialQuery: pe,
  keepAllRows: ke = !1,
  maxMenuHeight: he,
  portalTarget: fe,
  autoGrow: ne = !1,
  skipComma: W = !1,
  collapsedWidth: Se = 140,
  expandedWidth: w = 280,
  createLabel: Ie,
  onCreateItem: Ce,
  onExit: se,
  onEscape: ve,
  onTabExit: Ke,
  loadItems: et,
  emptyTitle: Qe,
  emptyHint: S,
  sortItems: U,
  max: R,
  disabledIds: Z,
  indicator: le,
  browse: Le,
  groupToken: ge
}) {
  const ut = En(), ze = Q ?? (ut == null ? void 0 : ut.mode) ?? "light", Y = mt(), He = j((g) => un(g, o), [o]), $ = Ye(() => n.map(He), [n, He]), M = Ye(() => new Map(n.map((g) => [He(g), g])), [n, He]), V = j((g) => Qi(g, n, o), [n, o]), q = Ye(() => new Set([...k ?? []].map((g) => g.toLowerCase())), [k]), [O, me] = ee(!1), [ct, lt] = ee(""), [Oe, at] = ee(() => pe ?? ""), [Rt, St] = ee(Oe), [gt, xe] = ee(() => [...e]), [tn, Wt] = ee(null), [Mt, $t] = ee(!1), vt = y(null), Me = y(null), Dt = y(null), Ae = y(null), Nt = j((g) => {
    if (vt.current = g, !ne) return;
    const E = g == null ? void 0 : g.closest(".gdg-pad");
    if (Ae.current = E ?? (g == null ? void 0 : g.closest("[data-picker-field]")) ?? null, E && g) {
      const B = E.getBoundingClientRect().left, be = g.getBoundingClientRect().left - B;
      g.style.maxWidth = `min(400px, calc(100vw - ${B + 2 * be + 8}px))`;
    }
  }, [ne]), nn = y(null), Ue = y(null), At = y(e.join("\0")), Et = y(!1), x = y(/* @__PURE__ */ new Set()), P = y(!1), X = y(!1), De = y(!1), Ve = y(!1), Je = y(0), ye = y(""), Fe = y([...e]), Ze = e.join("\0"), dt = y(!1), Ft = y(null), xt = y(null), je = y(null), Lt = y(""), [Wn, vr] = ee(0), [br, gn] = ee(!1), Cn = y(n);
  Cn.current = n;
  const Yn = y(Rt);
  Yn.current = Rt;
  const dn = !!u && o === "id", Te = Ye(() => /* @__PURE__ */ new Set([
    ...Z ?? [],
    ...n.filter((g) => g.disabled).map((g) => He(g))
  ]), [Z, n, He]), _t = j((g, E) => {
    const B = new Set(E), be = [], re = /* @__PURE__ */ new Set();
    for (const Ne of g)
      !Ne || re.has(Ne) || (re.add(Ne), be.push(Ne));
    let $e = R === void 0 ? 1 / 0 : Math.max(0, R - be.filter((Ne) => B.has(Ne)).length);
    const _e = [];
    for (const Ne of be) {
      if (B.has(Ne)) {
        _e.push(Ne);
        continue;
      }
      Te.has(Ne) || $e <= 0 || ($e -= 1, _e.push(Ne));
    }
    return _e;
  }, [R, Te]), rn = j((g) => g ? e.includes(g) ? !0 : !(Te.has(g) || R !== void 0 && e.length >= R) : !1, [e, Te, R]), Yt = Ye(
    () => mi(e, n, o, d, h),
    [e, n, o, d, h]
  ), ft = j((g) => {
    if (b) return b([...g], n);
    if (s === "single") return g[0] ? V(g[0]) : "";
    const E = g.map(V).join(", ");
    return W ? E : g.length ? `${E}, ` : "";
  }, [b, n, s, V, W]), tt = j((g) => {
    if (g) {
      dt.current = !0;
      const E = ye.current;
      let B = "";
      if (s === "multiple") {
        if (xt.current === E && je.current)
          B = Lt.current.trim();
        else if (E.trim() && !E.trimEnd().endsWith(",")) {
          const re = Tr(E), $e = mn(re, Cn.current, o);
          Fe.current.includes($e) || (B = re);
        }
      }
      const be = s === "single" && Fe.current[0] ? ft([Fe.current[0]]) : null;
      Ft.current = {
        liveQuery: B,
        previousText: E,
        previousSingleDisplay: be,
        previousSingleQuery: s === "single" ? Yn.current : ""
      };
    } else
      dt.current = !1, gn(!1), vr((E) => E + 1);
    g && gn(!0);
  }, [s, o, ft]), bt = Ye(
    () => n.map((g) => `${He(g)}${g.label}`).join("\0"),
    [n, He]
  );
  ce(() => {
    const g = Ft.current;
    if (!(!g || dt.current || !O))
      if (s === "multiple") {
        const E = It(Fe.current, $), B = E.length ? ft(E) : "", be = Ps(B, g.liveQuery, W);
        be !== ye.current && (ye.current = be, lt(be)), be === ye.current && (xt.current = be, je.current = E, Lt.current = g.liveQuery), be !== g.previousText && (Ft.current = null);
      } else {
        const E = Fe.current[0];
        if (!E || g.previousSingleDisplay === null) return;
        const B = ft([E]);
        ye.current === g.previousSingleDisplay && (B !== ye.current && (ye.current = B, lt(B), g.previousSingleQuery.trim() && St(B), Ft.current = null), xt.current = B, je.current = [E], Lt.current = "");
      }
  }, [bt, Wn, O, s, $, ft, W]), ce(() => {
    O || (xe([...e]), Fe.current = [...e], At.current = Ze);
  }, [Ze, O]);
  const yt = j(() => {
    if (O || I || H) return;
    Et.current = !1, Ft.current = null, P.current = !0;
    const g = ft(e);
    ye.current = g, Fe.current = [...e], xe([...e]), lt(g), xt.current = g, je.current = [...e], Lt.current = "", St(Oe), at(""), me(!0);
  }, [O, I, H, e, ft, Oe]);
  Ge(() => {
    if (!O) return;
    const g = vt.current ?? Me.current;
    g && (g.focus(), (g instanceof HTMLInputElement || g instanceof HTMLTextAreaElement) && (s === "single" && J ? g.setSelectionRange(0, g.value.length) : g.setSelectionRange(g.value.length, g.value.length)));
  }, [O]), Ge(() => {
    if (!Ve.current) return;
    Ve.current = !1;
    const g = vt.current;
    g && (g.focus(), g.setSelectionRange(g.value.length, g.value.length));
  }, [ct]), Ge(() => {
    if (O) {
      De.current = !1;
      return;
    }
    De.current && (De.current = !1, c === "morph" && Xi(Dt.current) && Vi(Dt.current, Me.current));
  }, [O, c]), ce(() => {
    (A || oe) && yt();
  }, []);
  const ht = s === "single" ? Rt : Tr(ct), fn = et ? tn ?? [] : n, Tn = Ye(
    () => U ? U(fn, gt) : fn,
    [fn, U, gt]
  ), We = G ? ht.trim().toUpperCase() : ht.trim(), vn = !!Ce && N && !Mt && !!We && !Bs(We, fn, o);
  ce(() => {
    if (!et || !O) return;
    const g = ht.trim();
    if (!g) {
      Wt(null), $t(!1);
      return;
    }
    $t(!0);
    const E = ++Je.current, B = setTimeout(() => {
      et(g).then((be) => {
        Je.current === E && (Wt(be), $t(!1));
      }).catch(() => {
        Je.current === E && (Wt([]), $t(!1));
      });
    }, 400);
    return () => clearTimeout(B);
  }, [et, O, ht]);
  const In = Ye(() => {
    const g = Tn.filter((E) => !E.hidden).map((E) => ({
      id: He(E),
      label: E.label,
      group: E.group,
      detail: E.detail,
      icon: E.icon,
      disabled: !!E.disabled || !!(Z != null && Z.includes(He(E))),
      fields: E.fields,
      keywords: E.keywords,
      rowClassName: E.rowClassName,
      rowStyle: E.rowStyle
    }));
    return vn && g.unshift({
      id: We,
      label: Ie ? Ie(We) : `Add “${We}”…`,
      keywords: We,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), g;
  }, [Tn, He, Z, vn, We, Ie]), on = j((g) => {
    const E = g.join("\0");
    if (E !== At.current) {
      if (an(g, e)) {
        At.current = E;
        return;
      }
      if (At.current = E, t(g), Ce)
        for (const B of Ks(g, n, o))
          x.current.has(B) || (x.current.add(B), Ce(B));
    }
  }, [e, t, Ce, n, o]), yr = j((g, E) => {
    !E || !Ce || !N || n.some((B) => He(B) === g) || x.current.has(g) || (x.current.add(g), Ce(g));
  }, [Ce, N, n, He]), we = j((g = !0, E = !1) => {
    if (dt.current || !P.current || (Ft.current = null, E && c === "morph" && (De.current = !0), P.current = !1, I || H)) return;
    if (Et.current) {
      Et.current = !1;
      return;
    }
    const B = ye.current, be = G ? B.toUpperCase() : B, re = new Set($), $e = xt.current === B && !!je.current, _e = s === "single" ? (() => {
      if ($e && je.current) {
        const Tt = je.current[0] ?? "";
        return Tt ? !N && !re.has(Tt) || !rn(Tt) ? e : [Tt] : N ? [] : e;
      }
      const Ne = be.trim();
      if (!Ne) return N ? [] : e;
      const nt = mn(Ne, n, o);
      return !N && !re.has(nt) || !rn(nt) ? e : [nt];
    })() : (() => {
      if ($e && je.current) {
        const Ne = je.current, nt = [...Ne], Tt = Lt.current.trim();
        if (Tt) {
          const Vt = mn(Tt, n, o);
          Vt && nt.push(Vt);
        }
        const Pt = Array.from(new Set(nt.filter(Boolean)));
        let Bt = It(Pt, $);
        if (!N) {
          const Vt = Bt.filter((Gn) => re.has(Gn));
          if (Vt.length === 0 && be.trim() !== "" && Pt.length > 0) return [...e];
          Bt = Vt;
        }
        return _t(Bt, Ne);
      }
      return _t(
        It(
          Fs(be, n, o, e, N),
          $
        ),
        e
      );
    })();
    xt.current = null, je.current = null, Lt.current = "", Fe.current = _e, xe(_e), St(""), me(!1), on(_e), g && !X.current && (se == null || se());
  }, [I, H, s, n, o, $, N, e, on, se, c, _t, rn, G]), Ln = j((g) => {
    dt.current || (me(g), g || we());
  }, [we]), Pn = j(() => {
    if (dt.current) return;
    Ft.current = null, c === "morph" && O && (De.current = !0), Et.current = !0, P.current = !1;
    const g = ft(e);
    ye.current = g, Fe.current = [...e], xe([...e]), lt(g), xt.current = g, je.current = [...e], Lt.current = "", St(""), me(!1), ve == null || ve();
  }, [e, ft, ve, c, O]);
  ce(() => {
    var be;
    if (!O) return;
    const g = ((be = Dt.current) == null ? void 0 : be.ownerDocument) ?? document, E = g.defaultView;
    if (!E) return;
    const B = (re) => {
      var Ne, nt;
      if (re.key !== "Escape" || dt.current) return;
      const $e = g.activeElement, _e = re.target;
      (Ne = $e == null ? void 0 : $e.closest) != null && Ne.call($e, "[data-search-edit]") || (nt = _e == null ? void 0 : _e.closest) != null && nt.call(_e, "[data-search-edit]") || (re.preventDefault(), re.stopImmediatePropagation(), Pn());
    };
    return E.addEventListener("keydown", B, !0), () => E.removeEventListener("keydown", B, !0);
  }, [O, Pn]);
  const pt = j((g) => {
    Ft.current = null;
    const E = It(g, $), B = ft(E);
    Fe.current = E, ye.current = B, xt.current = B, je.current = E, Lt.current = "", xe(E), Ve.current = !0, lt(B);
  }, [$, ft]), Un = j((g) => {
    if (dt.current) return;
    Ft.current = null;
    const E = g.id;
    c === "morph" && (De.current = !0), P.current = !1;
    const B = V(E);
    Fe.current = [E], ye.current = B, xt.current = B, je.current = [E], Lt.current = "", xe([E]), lt(B), St(""), me(!1), on([E]), X.current || se == null || se();
  }, [V, on, se, c]), wt = (g) => {
    var E, B, be, re, $e, _e;
    if (!dt.current) {
      if (g.key === "Escape") {
        g.preventDefault(), Pn();
        return;
      }
      if (g.key === "Tab") {
        if (Ke) {
          if (g.preventDefault(), s === "single" && O) {
            X.current = !0;
            const Ne = (E = Ue.current) == null ? void 0 : E.activateHighlighted();
            if (X.current = !1, Ne) {
              Ke(vt.current ?? void 0);
              return;
            }
          }
          O && we(!1, !0), Ke(vt.current ?? void 0);
          return;
        }
        if (s === "single" && O) {
          X.current = !0;
          const Ne = (B = Ue.current) == null ? void 0 : B.activateHighlighted();
          if (X.current = !1, Ne) {
            se == null || se();
            return;
          }
        }
        O && we(!1, !0), se == null || se();
        return;
      }
      if (dn && g.key === "F2" && O) {
        g.preventDefault(), g.stopPropagation(), (be = Ue.current) == null || be.focusEditHighlighted();
        return;
      }
      if (dn && g.key === "Enter" && g.altKey) {
        if (Kt(g)) {
          g.preventDefault();
          return;
        }
        if (O) {
          g.preventDefault(), g.stopPropagation(), (re = Ue.current) == null || re.editHighlighted();
          return;
        }
      }
      if (g.key === "ArrowDown" || g.key === "ArrowUp") {
        if (g.preventDefault(), !O) {
          yt();
          return;
        }
        ($e = Ue.current) == null || $e.moveHighlight(g.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (g.key === "Enter") {
        if (g.preventDefault(), g.stopPropagation(), Kt(g) || O && ((_e = Ue.current) != null && _e.activateHighlighted())) return;
        we(!0, !0);
        return;
      }
    }
  }, Rn = (g) => {
    var be, re;
    if (dt.current) return;
    Ft.current = null;
    const E = g.target.value, B = ye.current;
    if (s === "multiple" && je.current && xt.current === B) {
      const $e = je.current, _e = ft($e), Ne = G ? _e.toUpperCase() : _e, nt = G ? E.toUpperCase() : E, Tt = qs(nt, Ne, $e, (Pt) => mn(Pt, n, o));
      if (Tt.usable) {
        const Pt = _t(Tt.keys, $e);
        ye.current = E, lt(E), xt.current = E, je.current = Pt, Lt.current = Tt.query, O || (P.current = !0, Et.current = !1, me(!0)), an(Pt, Fe.current) || (Fe.current = Pt, xe(Pt), (be = Ue.current) == null || be.setSelection(Pt));
        return;
      }
    }
    if (xt.current = null, je.current = null, Lt.current = "", ye.current = E, lt(E), s === "single" && St(E), O || (P.current = !0, Et.current = !1, me(!0)), s === "multiple") {
      const $e = _t(
        It(_s(G ? E.toUpperCase() : E, n, o), $),
        e
      );
      Fe.current = $e, xe($e), (re = Ue.current) == null || re.setSelection($e);
    }
  }, zt = (g) => {
    var B, be;
    if (dt.current) return;
    const E = g == null ? void 0 : g.relatedTarget;
    if (!((B = E == null ? void 0 : E.closest) != null && B.call(E, "[data-search-edit]") || (be = E == null ? void 0 : E.closest) != null && be.call(E, "[data-search-edit-layer]")) && P.current) {
      if (Et.current) {
        Et.current = !1;
        return;
      }
      we();
    }
  }, Mn = j((g) => {
    const E = vt.current ?? Me.current, B = E ? qn(E) : { next: [], prev: [] }, be = () => {
      var $e;
      if (s === "single" && O) {
        X.current = !0;
        const _e = ($e = Ue.current) == null ? void 0 : $e.activateHighlighted();
        return X.current = !1, !!_e;
      }
      return !1;
    };
    if (Ke) {
      if (be()) {
        Ke(E ?? void 0);
        return;
      }
      O && we(!1, !0), Ke(E ?? void 0);
      return;
    }
    if (be()) {
      se == null || se();
      const $e = g ? B.prev[0] : B.next[0];
      $e == null || $e.focus();
      return;
    }
    O && we(!1, !0), se == null || se();
    const re = g ? B.prev[0] : B.next[0];
    re == null || re.focus();
  }, [s, O, Ke, we, se]), Xn = j((g, E) => {
    const B = M.get(g.id);
    if (!B)
      return /* @__PURE__ */ F(st, { children: [
        /* @__PURE__ */ a(ur, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: g.label })
      ] });
    const be = !!k && (o === "label" ? q.has(B.label.toLowerCase()) : k.has(He(B))), re = (v == null ? void 0 : v(B)) ?? B.badge ?? null;
    return /* @__PURE__ */ F(st, { children: [
      p ? /* @__PURE__ */ a(st, { children: p(B, E.checked) }) : /* @__PURE__ */ F(st, { children: [
        B.icon && /* @__PURE__ */ a("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: B.icon }),
        /* @__PURE__ */ a("span", { className: "flex-1 truncate", children: B.label }),
        re && /* @__PURE__ */ a("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: re }),
        m == null ? void 0 : m(B)
      ] }),
      be && /* @__PURE__ */ a("span", { className: "shrink-0 inline-flex", title: L, "aria-label": L, children: /* @__PURE__ */ a(ho, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [M, k, q, o, He, v, p, m, L]), An = /* @__PURE__ */ a(
    Hs,
    {
      ref: Ue,
      mode: "inline",
      hideTrigger: !0,
      open: O,
      onOpenChange: Ln,
      anchorRef: c === "morph" ? nn : ne ? Ae : Dt,
      items: In,
      groups: r,
      query: ht,
      onSelect: Un,
      closeOnSelect: s === "single",
      selectedId: s === "single" && gt[0] !== void 0 ? mn(gt[0], n, o) : void 0,
      multiple: s === "multiple" ? {
        selectedIds: gt,
        mode: "live",
        onDraftChange: pt,
        onToggle: yr,
        onCommit: js,
        max: R,
        disabledIds: Z,
        indicator: le,
        groupToken: ge
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: s === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Le ?? "open") === "open",
      expandableGroups: r.length > 0 && Le === "accordion",
      groupExpandMode: "single",
      renderItem: Xn,
      editRecord: dn ? (g) => {
        const E = M.get(g.id);
        return E ? u(E) : void 0;
      } : void 0,
      onEditPendingChange: tt,
      onEditExitTab: Mn,
      emptyTitle: Mt ? "Searching…" : Qe,
      emptyHint: Mt ? "Fetching matching records." : S,
      theme: ze,
      panelWidth: ue,
      panelMinWidth: ae,
      keepAllRows: ke,
      maxMenuHeight: he,
      portalTarget: fe
    }
  ), kt = c === "chip", qt = c === "wrap", Vn = !kt && !qt && ne, bn = !O && !Yt, Ut = O ? ct : Yt, Ct = {
    ref: Nt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: O ? ct : kt ? e.join(", ") : Yt,
    disabled: H,
    readOnly: ie,
    placeholder: "",
    onFocus: yt,
    onClick: yt,
    onChange: Rn,
    onBlur: zt,
    onKeyDown: wt,
    autoComplete: "off",
    spellCheck: !1,
    ...dn ? { "aria-keyshortcuts": "Alt+Enter F2" } : {}
  }, sn = de(5, 7, Y), zn = de(9, 12, Y), cn = de(12, 14, Y);
  if (c === "button") {
    const g = (re) => wt(re), E = O ? gt : e, B = mi(E, n, o, d, h), be = !B;
    return /* @__PURE__ */ F(
      "div",
      {
        ref: Dt,
        "data-picker-field": !0,
        className: `relative ${K}`,
        style: _,
        onMouseDown: (re) => re.stopPropagation(),
        onContextMenu: (re) => {
          re.preventDefault(), re.stopPropagation();
        },
        children: [
          l ? /* @__PURE__ */ a("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: l({ values: [...E], items: n, display: B, open: O, toggle: yt }) }) : /* @__PURE__ */ F(
            Bn,
            {
              ref: Me,
              variant: "outline",
              theme: ze === "dark" ? "dark" : "light",
              disabled: H,
              onClick: I ? void 0 : () => O ? we() : yt(),
              onKeyDown: g,
              "data-search-trigger": !0,
              "data-state": O ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": O && !br,
              className: "w-full justify-between gap-2",
              children: [
                d === "chips" && E.length > 0 ? /* @__PURE__ */ a("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: E.map((re) => /* @__PURE__ */ a(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: V(re)
                  },
                  re
                )) }) : /* @__PURE__ */ a("span", { className: `min-w-0 flex-1 truncate text-left ${be ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: B || T }),
                /* @__PURE__ */ a(Hn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          An
        ]
      }
    );
  }
  if (c === "morph")
    return /* @__PURE__ */ a(
      Gr,
      {
        expanded: O,
        collapsedWidth: Se,
        expandedWidth: w,
        rootRef: Dt,
        "data-picker-field": !0,
        className: K,
        style: _,
        trigger: l ? l({ values: [...e], items: n, display: Yt, open: O, toggle: yt }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ F(
            "button",
            {
              type: "button",
              disabled: H,
              tabIndex: O ? -1 : 0,
              onClick: yt,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${sn}px ${zn}px`, fontSize: cn },
              children: [
                /* @__PURE__ */ a("span", { className: `min-w-0 flex-1 truncate ${bn ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: Yt || T }),
                /* @__PURE__ */ a(Hn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ F("div", { ref: nn, className: "relative h-full", children: [
          /* @__PURE__ */ a(
            "input",
            {
              ...Ct,
              tabIndex: O ? 0 : -1,
              className: `${cr("sm")} h-full w-full`
            }
          ),
          An
        ] })
      }
    );
  const hn = kt ? de(5, 7, Y) : 0, Xt = kt ? de(9, 12, Y) : 0;
  return I ? /* @__PURE__ */ a(
    "div",
    {
      ref: Dt,
      "data-picker-field": !0,
      className: `relative ${kt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : qt ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${K}`,
      style: kt ? { padding: `${hn}px ${Xt}px`, fontSize: de(12, 14, Y), ..._ } : _,
      children: /* @__PURE__ */ a(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: Yt,
          className: kt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ F(
    "div",
    {
      ref: Dt,
      "data-picker-field": !0,
      className: `relative ${kt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : qt ? "flex min-h-[1lh] w-full" : Vn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${K}`,
      style: kt ? { padding: `${hn}px ${Xt}px`, fontSize: cn, ..._ } : _,
      onMouseDown: (g) => g.stopPropagation(),
      onContextMenu: (g) => {
        g.preventDefault(), g.stopPropagation();
      },
      onAuxClick: yt,
      children: [
        kt && l ? /* @__PURE__ */ a("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: l({ values: [...e], items: n, display: Yt, open: O, toggle: yt }) }) : qt ? (
          /* Wrapped cell editor (RM-454): the visible text, hidden sizing mirror
             and transparent textarea share ONE grid cell / content box, font,
             line-height, padding and wrapping. The old absolute textarea used the
             root's padding box with default textarea metrics, so the painted
             text and caret sat in different boxes and clicked lines missed. */
          /* @__PURE__ */ F("span", { className: "relative grid min-h-[1lh] w-full flex-1 ui-touch-editable leading-relaxed", children: [
            /* @__PURE__ */ a("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh]", children: `${Ut || T}​` }),
            /* @__PURE__ */ a(
              "span",
              {
                className: `pointer-events-none col-start-1 row-start-1 block whitespace-pre-wrap break-words pb-[1lh] ${bn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
                children: Ut || T
              }
            ),
            /* @__PURE__ */ a(
              "textarea",
              {
                ...Ct,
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
        ) : Vn ? /* @__PURE__ */ a(
          "input",
          {
            ...Ct,
            placeholder: T,
            className: "block min-w-[72px] max-w-[400px] bg-transparent outline-none ui-touch-editable",
            style: { fieldSizing: "content", width: "auto", caretColor: "#2563eb" }
          }
        ) : /* @__PURE__ */ F(st, { children: [
          d === "chips" && !O ? /* @__PURE__ */ F("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
            e.map((g) => /* @__PURE__ */ a(
              "span",
              {
                className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                children: V(g)
              },
              g
            )),
            e.length === 0 && /* @__PURE__ */ a("span", { className: "italic text-[color:var(--ui-text-muted)]", children: T })
          ] }) : /* @__PURE__ */ a(
            "span",
            {
              className: `pointer-events-none text-left ui-touch-editable ${kt ? "min-w-0 flex-1 truncate" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${bn ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
              children: Ut || T
            }
          ),
          /* @__PURE__ */ a(
            "input",
            {
              ...Ct,
              className: "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none ui-touch-editable",
              style: kt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: Xt, paddingRight: Xt + 16 } : { caretColor: "#2563eb", color: "transparent" }
            }
          )
        ] }),
        kt && /* @__PURE__ */ a(Hn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        An
      ]
    }
  );
}
function Ws({
  value: e,
  onChange: t,
  triggerLabel: n = "Filter",
  triggerIcon: r,
  placeholder: o = "Filter…",
  collapsedWidth: s = 88,
  expandedWidth: c = 200,
  variant: d = "subtle",
  triggerCollapse: h = !1,
  iconWithLabel: b = !0,
  triggerReveal: l = !1,
  theme: p,
  active: u = !1,
  autoFocus: v = !1,
  onExpandedChange: m,
  stretch: k = !1,
  actions: L,
  leadingIcon: T,
  showClear: I = !0,
  onSubmit: ie,
  onCancel: H,
  cancelOnEscape: oe = !1,
  cancelOnOutside: A = !1,
  className: J = "",
  "aria-label": G
}) {
  const [N, Q] = ee(v), K = y(N);
  K.current = N;
  const _ = y(null), ue = y(null), ae = y(null), pe = Ir(), ke = mt(), he = de(9, 13, ke), fe = j((S) => {
    K.current !== S && (K.current = S, Q(S), m == null || m(S));
  }, [m]), ne = j((S = !1) => {
    var U;
    fe(!1), (U = ue.current) == null || U.blur(), S && requestAnimationFrame(() => {
      var R;
      return (R = ae.current) == null ? void 0 : R.focus();
    });
  }, [fe]), W = j(() => {
    const S = ue.current;
    if (!S) return;
    S.focus({ preventScroll: !0 });
    const U = S.value.length;
    S.setSelectionRange(U, U);
  }, []), Se = j(() => {
    K.current || mo(() => fe(!0)), W();
  }, [fe, W]);
  ce(() => {
    v && !K.current && fe(!0);
  }, [v, fe]), Ge(() => {
    v && N && W();
  }, [v, N, W]), ce(() => {
    var R;
    if (!N) return;
    const S = ((R = _.current) == null ? void 0 : R.ownerDocument) ?? document, U = (Z) => {
      var Le;
      const le = Z.target;
      le && ((Le = _.current) != null && Le.contains(le) || (A && (H == null || H()), ne()));
    };
    return S.addEventListener("pointerdown", U, !0), () => S.removeEventListener("pointerdown", U, !0);
  }, [N, ne, A, H]);
  const w = j((S) => {
    var R;
    if (!N) return;
    const U = S.relatedTarget;
    U && ((R = _.current) != null && R.contains(U)) || (A && (H == null || H()), ne());
  }, [N, ne, A, H]), Ie = j((S) => {
    if (S.key === "Enter") {
      if (S.preventDefault(), Kt(S)) return;
      ie == null || ie(e), ne(!0);
      return;
    }
    S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), oe ? H == null || H() : t(""), ne(!0));
  }, [t, ne, oe, H, ie, e]), Ce = r === void 0 ? /* @__PURE__ */ a(nr, { className: "w-3.5 h-3.5" }) : r, se = T === void 0 ? Ce : T, et = 8 + (((L == null ? void 0 : L.length) || 0) + (I && e ? 1 : 0)) * (pe.box + 2), Qe = (S) => /* @__PURE__ */ a(
    "span",
    {
      style: { width: pe.icon, height: pe.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: S
    }
  );
  return /* @__PURE__ */ a(
    Gr,
    {
      expanded: N,
      collapsedWidth: s,
      expandedWidth: c,
      rootRef: _,
      shrink: !0,
      stretch: k,
      "data-morph-search": !0,
      "data-theme": p,
      "data-expanded": N ? "true" : "false",
      className: J,
      onBlur: w,
      trigger: /* @__PURE__ */ a(
        Bn,
        {
          ref: ae,
          type: "button",
          variant: d,
          size: "minimal",
          theme: p,
          icon: Ce,
          collapse: h,
          iconWithLabel: b,
          revealOnHover: l,
          active: u,
          keepLabelOnActive: !0,
          onClick: Se,
          className: `${h ? "w-auto" : "w-full"} ${k ? "justify-center" : "justify-start"} ${N ? "pointer-events-none" : ""}`,
          tabIndex: N ? -1 : 0,
          "aria-expanded": N,
          "aria-label": G || n,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ a("span", { className: `min-w-0 ${h ? "" : "truncate"}`, children: n })
        }
      ),
      field: /* @__PURE__ */ F(st, { children: [
        se && /* @__PURE__ */ a(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: he, width: pe.icon, height: pe.icon },
            children: Qe(se)
          }
        ),
        /* @__PURE__ */ a(
          "input",
          {
            ref: ue,
            value: e,
            onChange: (S) => t(S.target.value),
            onKeyDown: Ie,
            placeholder: o,
            "aria-label": G || o,
            tabIndex: N ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: se ? he + pe.icon + 6 : 10, paddingRight: et },
            className: `${cr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ F("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          L == null ? void 0 : L.map((S) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              "aria-label": S.label,
              title: S.label,
              tabIndex: N ? 0 : -1,
              onMouseDown: (U) => U.preventDefault(),
              onClick: () => {
                S.onClick(e, { close: () => ne(!0) }), S.keepOpen || ne(!0);
              },
              style: { width: pe.box, height: pe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": S.key,
              children: Qe(S.icon)
            },
            S.key
          )),
          I && e && /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: N ? 0 : -1,
              onClick: () => {
                var S;
                t(""), (S = ue.current) == null || S.focus({ preventScroll: !0 });
              },
              style: { width: pe.box, height: pe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ a(Kn, { size: pe.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function kc({
  triggerLabel: e,
  triggerIcon: t = /* @__PURE__ */ a(ur, { className: "w-3.5 h-3.5" }),
  fieldIcon: n = null,
  actions: r = [],
  onSubmit: o,
  onCancel: s,
  clearOnSubmit: c = !0,
  clearOnCancel: d = !0,
  onChange: h,
  value: b,
  variant: l = "primary",
  triggerCollapse: p = !1,
  iconWithLabel: u = !0,
  ...v
}) {
  const m = (T) => {
    o == null || o(T), c && h("");
  }, k = () => {
    s == null || s(), d && h("");
  }, L = [
    ...r,
    ...o ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ a(ar, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...s ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ a(Kn, { className: "w-3.5 h-3.5" }),
      onClick: k
    }] : []
  ];
  return /* @__PURE__ */ a(
    Ws,
    {
      ...v,
      value: b,
      onChange: h,
      triggerLabel: e,
      triggerIcon: t,
      triggerCollapse: p,
      iconWithLabel: u,
      leadingIcon: n,
      actions: L,
      showClear: !1,
      variant: l,
      onSubmit: o ? m : void 0,
      onCancel: s ? k : void 0,
      cancelOnEscape: !!s,
      cancelOnOutside: !!s
    }
  );
}
const Sc = ({
  expanded: e,
  controlsId: t,
  label: n,
  onToggle: r,
  testId: o,
  id: s,
  buttonRef: c,
  className: d = ""
}) => {
  const { box: h, icon: b } = Ir();
  return /* @__PURE__ */ a(
    "button",
    {
      ref: c,
      id: s,
      type: "button",
      "aria-expanded": e,
      "aria-controls": e ? t : void 0,
      "aria-label": `${e ? "Collapse" : "Expand"} ${n}`,
      "data-row-disclosure": "",
      "data-testid": o,
      onClick: (l) => {
        l.stopPropagation(), r();
      },
      style: { width: h, height: h },
      className: `pointer-events-auto inline-flex shrink-0 items-center justify-center rounded text-[color:var(--ui-text-muted)] transition-colors hover:bg-[var(--ui-card-hover)] hover:text-[color:var(--ui-text-strong)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)] ${d}`,
      children: e ? /* @__PURE__ */ a(Hn, { width: b, height: b, "aria-hidden": "true" }) : /* @__PURE__ */ a(Dr, { width: b, height: b, "aria-hidden": "true" })
    }
  );
};
export {
  yc as $,
  On as A,
  wc as B,
  gc as C,
  hc as D,
  nc as E,
  ic as F,
  Js as G,
  Fi as H,
  it as I,
  fc as J,
  Yr as K,
  pr as L,
  Ws as M,
  ln as N,
  gr as O,
  xc as P,
  Ss as Q,
  Sc as R,
  Hs as S,
  us as T,
  Kr as U,
  $s as V,
  Ns as W,
  Bn as X,
  mc as Y,
  Es as Z,
  Ki as _,
  Mr as a,
  qo as a0,
  _r as a1,
  Ar as a2,
  Yi as a3,
  Oi as a4,
  uc as a5,
  sr as a6,
  Hi as a7,
  _i as a8,
  jr as a9,
  un as aA,
  Qi as aB,
  Os as aC,
  Ro as aD,
  Po as aE,
  mn as aF,
  pi as aG,
  Ls as aH,
  zo as aI,
  an as aJ,
  Gi as aK,
  ec as aL,
  ui as aM,
  Zo as aN,
  Ks as aO,
  tc as aP,
  hr as aQ,
  sc as aR,
  Br as aS,
  Wr as aT,
  ws as aU,
  Pr as aV,
  Mi as aW,
  zi as aX,
  ts as aY,
  Ao as aZ,
  pc as aa,
  lc as ab,
  dc as ac,
  zr as ad,
  As as ae,
  Yo as af,
  Is as ag,
  Mo as ah,
  Ps as ai,
  es as aj,
  mi as ak,
  Ho as al,
  bi as am,
  oc as an,
  rc as ao,
  li as ap,
  Bs as aq,
  Zs as ar,
  Tr as as,
  Ms as at,
  Ri as au,
  ki as av,
  It as aw,
  Sn as ax,
  Rs as ay,
  _s as az,
  kc as b,
  Rr as c,
  vc as d,
  bc as e,
  Ir as f,
  mt as g,
  xi as h,
  de as i,
  Ni as j,
  fr as k,
  Kt as l,
  Wo as m,
  cr as n,
  cc as o,
  ac as p,
  ai as q,
  Li as r,
  jt as s,
  dr as t,
  En as u,
  _o as v,
  $n as w,
  Pi as x,
  Ot as y,
  Lo as z
};
